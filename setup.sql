-- Run once in the SQL Editor of your own Supabase project.
begin;
create table if not exists public.testroom_attempts (
  user_id uuid not null references auth.users(id) on delete cascade,
  attempt_id text not null check (length(attempt_id) between 3 and 90),
  payload jsonb not null check (jsonb_typeof(payload) = 'object' and octet_length(payload::text) < 80000 and payload->>'id' = attempt_id),
  created_at timestamptz not null default now(),
  primary key (user_id, attempt_id)
);
alter table public.testroom_attempts enable row level security;
revoke all on public.testroom_attempts from public, anon, authenticated;
grant select, insert on public.testroom_attempts to authenticated;
drop policy if exists read_own_attempts on public.testroom_attempts;
drop policy if exists save_own_attempts on public.testroom_attempts;
create policy read_own_attempts on public.testroom_attempts for select to authenticated
  using ((select auth.uid()) = user_id);
create policy save_own_attempts on public.testroom_attempts for insert to authenticated
  with check ((select auth.uid()) = user_id);
commit;
