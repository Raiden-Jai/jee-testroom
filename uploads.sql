-- JEE Testroom 3 • Run once in the same Supabase SQL Editor.
-- Adds private paper storage. No changes to accounts or testroom_attempts.
begin;
create table if not exists public.testroom_papers (
 user_id uuid not null references auth.users(id) on delete cascade,
 paper_id text not null check (paper_id ~ '^own-[0-9a-f-]{36}$'),
 meta jsonb not null check (jsonb_typeof(meta)='object' and meta->>'id'=paper_id and octet_length(meta::text)<800000 and jsonb_array_length(meta->'questions') between 1 and 150),
 assets jsonb not null check (jsonb_typeof(assets)='array' and jsonb_array_length(assets)=jsonb_array_length(meta->'questions') and octet_length(assets::text)<17000000),
 version int not null default 1 check (version>0),
 created_at timestamptz not null default now(),
 primary key(user_id,paper_id)
);
alter table public.testroom_papers enable row level security;
revoke all on public.testroom_papers from public,anon,authenticated;
grant select,insert on public.testroom_papers to authenticated;
grant update(meta,version) on public.testroom_papers to authenticated;
drop policy if exists own_paper_select on public.testroom_papers;
drop policy if exists own_paper_insert on public.testroom_papers;
drop policy if exists own_paper_edit on public.testroom_papers;
create policy own_paper_select on public.testroom_papers for select to authenticated using (user_id=(select auth.uid()));
create policy own_paper_insert on public.testroom_papers for insert to authenticated with check (user_id=(select auth.uid()));
create policy own_paper_edit on public.testroom_papers for update to authenticated using (user_id=(select auth.uid())) with check (user_id=(select auth.uid()));

-- Limit uploads to 40 private papers per account. Additional tests can stay local.
create or replace function public.testroom_limit_papers() returns trigger language plpgsql security definer set search_path = '' as $$
begin
 if new.user_id is distinct from auth.uid() then raise exception 'Sign in first'; end if;
 perform pg_advisory_xact_lock(hashtext(new.user_id::text));
 if (select count(*) from public.testroom_papers where user_id=new.user_id)>=40 then raise exception 'Private paper limit reached'; end if;
 return new;
end $$;
revoke execute on function public.testroom_limit_papers() from public,anon,authenticated;
drop trigger if exists limit_paper_count on public.testroom_papers;
create trigger limit_paper_count before insert on public.testroom_papers for each row execute function public.testroom_limit_papers();

-- Private share links. A fresh link replaces the previous one. Only signed-in recipients with a valid token can read the paper.
create table if not exists public.testroom_shares(
 user_id uuid not null, paper_id text not null, token uuid unique not null default gen_random_uuid(), expires_at timestamptz not null,
 primary key(user_id,paper_id),foreign key(user_id,paper_id) references public.testroom_papers(user_id,paper_id) on delete cascade
);
alter table public.testroom_shares enable row level security;
revoke all on public.testroom_shares from public,anon,authenticated;
create or replace function public.testroom_share(pid text, enabled boolean) returns uuid language plpgsql security definer set search_path='' as $$
declare token_id uuid; owner_id uuid:=auth.uid();
begin
 if owner_id is null then raise exception 'Sign in first';end if;
 delete from public.testroom_shares where user_id=owner_id and paper_id=pid;
 if enabled then
 insert into public.testroom_shares(user_id,paper_id,expires_at) values(owner_id,pid,now()+interval '7 days') returning token into token_id;
 end if;
 return token_id;
end $$;
create or replace function public.testroom_open_share(link_id uuid) returns jsonb language sql stable security definer set search_path='' as $$
 select jsonb_build_object('meta',p.meta,'assets',p.assets) from public.testroom_shares l join public.testroom_papers p using(user_id,paper_id)
 where l.token=link_id and l.expires_at>now() and auth.uid() is not null
$$;
revoke execute on function public.testroom_share(text,boolean),public.testroom_open_share(uuid) from public,anon;
grant execute on function public.testroom_share(text,boolean),public.testroom_open_share(uuid) to authenticated;

-- Optional AI budget. Server also checks a verified-email allowlist.
create table if not exists public.testroom_ai_usage (
 user_id uuid primary key references auth.users(id) on delete cascade, day_used date not null, calls int not null
);
alter table public.testroom_ai_usage enable row level security;
revoke all on public.testroom_ai_usage from public,anon,authenticated;
create or replace function public.testroom_reserve_ai() returns boolean language plpgsql security definer set search_path='' as $$
declare n int; uid uuid:=auth.uid(); today date:=(now() at time zone 'UTC')::date;
begin
 if uid is null then return false;end if;
 insert into public.testroom_ai_usage as u values(uid,today,1)
 on conflict (user_id) do update set day_used=today, calls=case when u.day_used=today then u.calls+1 else 1 end
 where u.day_used<>today or u.calls<100 returning calls into n;
 return n is not null;
end $$;
revoke execute on function public.testroom_reserve_ai() from public,anon;
grant execute on function public.testroom_reserve_ai() to authenticated;
commit;
