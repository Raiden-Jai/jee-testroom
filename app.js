
'use strict';
const $ = s=>document.querySelector(s);
const root=$('#app'), modal=$('#modal'), papers=window.papers;
// Keep an invalid or duplicate addition from corrupting existing attempts.
const ids=new Set();
const packErrors=[];
function validPaper(pp){
 if(!pp || !/^[a-z0-9_-]+$/i.test(pp.id||'') || ids.has(pp.id) || !pp.title || !pp.subtitle ||
    !Number.isFinite(pp.minutes) || pp.minutes<=0 || !Array.isArray(pp.questions) || !pp.questions.length) return false;
 return pp.questions.every(q=>{
  if(!q?.text || !q.subject || !q.chapter || !q.concept || !Array.isArray(q.steps) || !q.steps.length ||
    !Array.isArray(q.options) || ![0,4].includes(q.options.length) || !Array.isArray(q.answer))return false;
  return q.dropped || (q.answer.length && q.answer.every(x=>q.options.length ? /^[ABCD]$/.test(x) : /^-?\d+$/.test(x)));
 });
}
for(let n=0;n<papers.length;n++){
 const pp=papers[n];
 if(!validPaper(pp)){packErrors.push(pp?.title||'Unnamed paper');papers.splice(n--,1)}
 else {ids.add(pp.id);pp.questions.forEach(q=>q.answer=q.answer.map(String))}
}
const esc=x=>String(x).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const paths={
 user:'M16 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M4 21a8 7 0 0 1 16 0',
 clock:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M12 7v5l3 2',
 list:'M9 5h12M9 12h12M9 19h12M3 5h1M3 12h1M3 19h1',
 target:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0 M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0M12 12h.1',
 arrow:'M4 12h16m-6-6 6 6-6 6',back:'M20 12H4m6-6-6 6 6 6',
 pause:'M8 5v14M16 5v14',info:'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 11v5M12 8h.1',
 x:'M6 6l12 12M6 18 18 6',down:'M6 9l6 6 6-6',chev:'M9 6l6 6-6 6',
 grid:'M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',
 history:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l4 2',
 full:'M4 9V4h5M15 4h5v5M4 15v5h5M15 20h5v-5',
 file:'M5 3h9l5 5v13H5zM14 3v6h5M9 13h6M9 17h5',
 flag:'M5 21V4c5-4 9 4 15 0v10c-6 4-10-4-15 0',
 disk:'M3 4h15l3 3v14H3zM8 4v6h8V4M8 21v-6h8v6',
 dl:'M12 3v12m-5-5 5 5 5-5M4 16v5h16v-5',
 up:'M12 16V3m-5 5 5-5 5 5M4 16v5h16v-5',
 check:'M4 12l5 5L20 6',bin:'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15',
 play:'M7 4l13 8-13 8z'
};
const icon=k=>`<svg class="ico" aria-hidden="true" viewBox="0 0 24 24" fill="${k==='play'?'currentColor':'none'}" stroke="currentColor" stroke-width="${k==='pause'?3:1.8}" stroke-linejoin="round" stroke-linecap="round"><path d="${paths[k]}"/></svg>`;
const brand=`<div class="brand"><span class="logo"><svg viewBox="0 0 30 30" fill="white"><path d="M4 6h23l-3 5H1zm7 7h7l-6 12H5zm9 0h5l-6 12h-5z"/></svg></span><span>Testroom</span></div>`;
const btn=(act,label,cls='',title='')=>`<button type="button" data-act="${act}" class="${cls}" ${title?`title="${title}" aria-label="${title}"`:''}>${label}</button>`;
const header=()=>`<header><div class="nav">${brand}<span class="sep"></span><b>JEE Main</b><div class="grow"></div>${btn('help',icon('info')+'<span class="hide-xs">Instructions</span>','plain','Instructions')}<span class="avatar" aria-label="Candidate">${icon('user')}</span></div></header>`;
const pad=x=>String(x).padStart(2,'0');
const clock=ms=>{let t=Math.max(0,Math.ceil(ms/1000));return [Math.floor(t/3600),Math.floor(t/60)%60,t%60].map(pad).join(':')};
const elapsed=ms=>clock(ms).replace(/^00:/,'');
const date=ts=>new Date(ts).toLocaleString('en-IN',{day:'numeric',month:'short',year:'numeric',hour:'numeric',minute:'2-digit'});
const statuses={unseen:'Not visited',blank:'Not answered',answered:'Answered',mark:'Marked for review',both:'Answered & marked for review'};
const storeKey='testroom:v1:';
const get=(key,alt=null)=>{try{return JSON.parse(localStorage.getItem(storeKey+key))??alt}catch{return alt}};
let warning=false,noticeTimeout;
function toast(msg,sticky=false){
 clearTimeout(noticeTimeout);const el=$('#toast');el.textContent=msg;el.hidden=false;
 if(!sticky)noticeTimeout=setTimeout(()=>el.hidden=true,4200);
}
function put(key,value){
 try{localStorage.setItem(storeKey+key,JSON.stringify(value));return true}
 catch{warning=true;toast('Storage unavailable or full. Keep this tab open and export your results.',true);return false}
}
const activeKey=p=>'draft:'+p.id;
const resultKey=id=>'score:'+id;
let memory={}, historyList=[], p, run, viewState='', zoom=1, limit=get('limit',144), filter='all', subjectFilter='All';
function readHistory(){
 const map={...memory};
 try{for(let i=0;i<localStorage.length;i++){
  const k=localStorage.key(i);
  if(k?.startsWith(storeKey+'score:')){const item=get(k.slice(storeKey.length));if(item)map[item.id]=item}
 }}catch{warning=true}
 historyList=Object.values(map).sort((a,b)=>b.finished-a.finished);
}
function show(title,body,foot='',wide=false){
 modal.style.width=wide?'min(850px,95vw)':'';
 modal.innerHTML=`<div class="dhead between"><h2>${title}</h2>${btn('close',icon('x'),'plain','Close')}</div><div class="dbody">${body}</div>${foot?`<div class="dfoot row">${foot}</div>`:''}`;
 if(!modal.open)modal.showModal();modal.scrollTop=0
}
function legend(items){
 return `<div class="legend">${Object.entries(statuses).map(([k,v])=>`<div class="row"><span class="shape ${k}">${items?items.filter(r=>state(r)===k).length:''}</span>${v}</div>`).join('')}</div>`;
}
function instructions(idx){
 const paper=idx==null?null:papers[idx];
 show(paper?esc(paper.title+' · '+paper.subtitle):'Instructions',`
 ${paper?`<p><b>${paper.minutes} min · ${paper.questions.length} questions · ${paper.questions.length*4} marks</b></p>`:''}
 <p>Each subject has Section A (single choice) and Section B (numerical). Choose one option or enter an integer. Use the palette to move between questions.</p>
 <p><b>+4</b> for correct, <b>−1</b> for incorrect, <b>0</b> for unanswered. Dropped MCQs earn everyone +4.</p>
 ${legend()}
 <p><b>Save &amp; Next</b> records your answer. <b>Mark for Review &amp; Next</b> saves any selected answer and flags the question. Answered flags count towards your score.</p>
 <p>Leaving without saving discards the current edit. <b>Clear Response</b> removes an answer immediately. Save again to remove a flag.</p>
 <p>The clock continues across reloads and closed tabs. <b>Pause</b> freezes it and hides the paper. At zero, only saved answers are submitted. Keep one tab open per paper.</p>
 <p class="small">English practice edition · Responses and history stay in this browser on this site.</p>`,paper?btn('close','Cancel')+btn('start:'+idx,'Begin exam '+icon('arrow'),'primary'):btn('close','Got it','primary'));
}
// Parametric wireframe on the paper cover. No external assets or animation.
function drawCover(cv){
 const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;
 const d=Math.min(2,window.devicePixelRatio||1);cv.width=w*d;cv.height=h*d;
 const ctx=cv.getContext('2d');ctx.scale(d,d);
 ctx.fillStyle='#d3eaff55';
 for(let i=8;i<w;i+=21)for(let j=9;j<h;j+=21)ctx.fillRect(i,j,1.25,1.25);
 const s=Math.min(w/410,h/261),tau=Math.PI*2;
 ctx.translate(.535*w,.495*h);ctx.scale(s,s);ctx.rotate(-.43);
 function point(u,v){
 const r=111+47*Math.cos(v),x=r*Math.cos(u),y=r*Math.sin(u),z=47*Math.sin(v);
 return [x,y*.50-z*.866,y*.866+z*.50]}
 const faces=[];
 for(let i=0;i<56;i++)for(let j=0;j<23;j++){
  const pts=[[i,j],[i+1,j],[i+1,j+1],[i,j+1]].map(([a,b])=>point(a*tau/56,b*tau/23));
  faces.push([pts.reduce((t,x)=>t+x[2],0)/4,pts])
 }
 faces.sort((a,b)=>a[0]-b[0]);
 ctx.lineWidth=.8;
 faces.forEach(([z,pts])=>{
  ctx.beginPath();pts.forEach(([x,y])=>ctx.lineTo(x,y));ctx.closePath();
  ctx.fillStyle=`rgb(${50+z*.14},${87+z*.2},${208+z*.22})`;ctx.fill();
  ctx.strokeStyle='rgba(207,239,255,'+(.66+z*.002)+')';ctx.stroke()
 });
 ctx.lineWidth=1.2;ctx.strokeStyle='#c6ecff';
 for(const [x,y] of [[-162,-103],[171,-27],[147,109],[-205,29]]){
 ctx.beginPath();ctx.moveTo(x-5,y);ctx.lineTo(x+5,y);ctx.moveTo(x,y-5);ctx.lineTo(x,y+5);ctx.stroke()}
}
const observer=typeof ResizeObserver==='function'?new ResizeObserver(entries=>entries.forEach(e=>drawCover(e.target))):{observe:drawCover,disconnect(){}};
function home(){
 observer.disconnect();viewState='home';modal.close();run=null;readHistory();
 const cards=papers.map((pp,i)=>{
 const dr=get(activeKey(pp)),n=pp.questions.length;
 return `<article class="hero"><canvas aria-hidden="true"></canvas>
 <div class="label">${icon('file')} JEE Main · Paper 1</div>
 <h2>${esc(pp.title)} <span> / ${esc(pp.subtitle)}</span></h2>
 <div class="meta"><span>${icon('clock')}${pp.minutes} min</span><span>${icon('list')}${n} questions</span><span>${icon('target')}${n*4} marks</span></div>
 <div class="actions row wrap">${dr?btn('resume:'+i,icon('play')+'Resume exam')+btn('reset:'+i,'Restart','glass')+`<small style="color:white">${dr.paused?'Paused':'In progress'} · ${dr.items.filter(r=>r.saved).length} saved</small>`:btn('intro:'+i,'Start exam '+icon('arrow'))+btn('overview:'+i,'Paper details','glass')}</div></article>`;
 }).join('');
 root.innerHTML=header()+`<main class="page"><h1>Practice papers</h1><p>Choose a JEE Main paper to attempt under timed conditions.</p>${packErrors.length?'<p class="bad">Check your paper data or duplicate IDs for '+esc(packErrors.join(', '))+'</p>':''}${cards}
 <div class="between history"><h2>Attempt history</h2>${historyList.length?btn('export',icon('dl')+'Export backup','plain blue'):''}</div>
 <section class="panel">${historyList.map((r,i)=>{
 const pp=papers.find(x=>x.id===r.paper),s=pp?score(pp,r):null;
 return `<div class="histrow"><div><b>${esc(r.title)}</b><small>${date(r.finished)}</small></div><div><b>${s?s.total:r.total} / ${4*r.items.length}</b><small>Score</small></div><div class="hide-sm"><b>${clock(r.used)}</b><small>Time taken</small></div>${pp?btn('report:'+i,'Review '+icon('chev'),'blue'):'Paper unavailable'}</div>`;
 }).join('')||`<div class="empty"><div class="tile">${icon('history')}</div><div><h3>No attempts yet</h3><p class="sub">Your scores, topic analysis and worked solutions will appear here after submission.</p></div></div>`}</section>
 <div class="between foot"><span class="disk">${icon('disk')} ${warning?'Storage unavailable':'Saved in this browser on this site'}</span><div class="row">${btn('import',icon('up')+'Restore backup','plain')}${btn('about','Paper notes','plain')}</div></div></main>`;
 document.querySelectorAll('canvas').forEach(c=>observer.observe(c));scrollTo(0,0)
}


const subjects=pp=>[...new Set(pp.questions.map(q=>q.subject))];
const indices=sub=>p.questions.map((q,i)=>q.subject===sub?i:-1).filter(i=>i>=0);
const isMC=q=>q.options.length>0;
const current=()=>p.questions[run.index];
const item=()=>run.items[run.index];
const state=r=>r.flag?(r.saved?'both':'mark'):r.saved?'answered':r.visited?'blank':'unseen';
function format(str){
 return esc(str).replace(/~+/g,'<br>').replace(/\[([^[\];]+);([^[\];]+)\]/g,'<span class="fr"><span>$1</span><span>$2</span></span>').replace(/\^\{([^}]+)\}/g,'<sup>$1</sup>').replace(/_\{([^}]+)\}/g,'<sub>$1</sub>');
}
function picture(url,desc){
 if(!/^(data:image\/(png|jpeg|webp);base64,|[a-z0-9_-]+\/|\.\/)/i.test(url))return '';
 return `<img src="${esc(url)}" alt="${esc(desc)}">`
}
function stem(q){
 let t=format(q.text);
 if(q.table)t=t.replace('{table}',`<table>${q.table.map(row=>'<tr>'+row.map((v,j)=>j?`<td>${esc(v)}</td>`:`<th>${esc(v)}</th>`).join('')+'</tr>').join('')}</table>`);
 if(q.matrix)t=t.replace('{matrix}',`<span class="matrix">${q.matrix.flat().map(v=>`<span>${esc(v)}</span>`).join('')}</span>`);
 if(q.image)t=t.replace('{pic}',picture(q.image,'Question diagram'));
 return `<div class="stem">${t}</div>`;
}
function choices(q,value,review=false){
 if(!isMC(q)){
 if(review)return '';
 return `<div class="num"><label for="number"><b>Numerical answer</b></label><input id="number" autocomplete="off" type="text" inputmode="numeric" value="${esc(value)}" placeholder="Enter an integer" maxlength="14"><div class="keys">${[1,2,3,4,5,6,7,8,9,'±',0,'⌫'].map(x=>btn('key:'+x,x)).join('')}</div><p class="small sub">Round to the nearest integer.</p></div>`;
 }
 return `<div class="options ${review?'static':''}">${q.options.map((opt,i)=>{
 const key='ABCD'[i],chosen=value===key,good=q.answer.includes(key);
 const cls=review?(good?'correct':chosen&&!q.dropped?'incorrect':''):chosen?'chosen':'';
 const tag=review?'div':'label';
 return `<${tag} class="option ${cls}">${review?'':`<input type="radio" name="answer" value="${key}" ${chosen?'checked':''}>`}<span class="letter">${key}</span><span>${q.optionImages?.[i]?picture(q.optionImages[i],'Structure '+key):format(opt)}</span>${review&&chosen?'<small>Your choice</small>':''}${review&&good?'<b class="ok">'+icon('check')+'</b>':''}</${tag}>`
 }).join('')}</div>`;
}
function palette(){
 const sub=current().subject,ids=indices(sub);
 return `<div class="sidehead between"><h3>Question palette</h3><small>${ids.filter(i=>run.items[i].saved).length} / ${ids.length} saved</small></div>${legend(ids.map(i=>run.items[i]))}`+
 [true,false].map(isA=>{
 const list=ids.filter(i=>isMC(p.questions[i])===isA);
 if(!list.length)return '';
 return `<div class="group">${btn('go:'+list[0],'Section '+(isA?'A':'B'),'plain')}<span>${isA?'MCQ':'Numerical'}</span></div><div class="palette">${list.map(i=>{
 const k=state(run.items[i]);return btn('go:'+i,i+1,'shape '+k+(i===run.index?' current':''),`Q${i+1} · ${statuses[k]}`)}).join('')}</div>`;
 }).join('');
}
function start(idx,resume=false){
 p=papers[idx];const draft=get(activeKey(p));
 if(!resume&&draft)return start(idx,true);
 if(resume&&draft?.paused){draft.paused=false;draft.last=Date.now()}
 run=resume?draft:null;
 if(!run)run={paper:p.id,id:Date.now()+'-'+Math.random().toString(36).slice(2),title:p.title+' · '+p.subtitle,index:0,items:p.questions.map(()=>({saved:'',flag:false,visited:false,ms:0})),draft:'',paused:false,used:0,last:Date.now()};
 if(run.items.length!==p.questions.length){toast('Paper changed. Restart this attempt using the original paper ID.');return}
 observer.disconnect();modal.close();viewState='exam';item().visited=true;
 if(run.paused){pausedView();return}
 if(tick()){saveRun();exam()}
}
function saveRun(){
 put(activeKey(p),run);
}
const left=()=>p.minutes*60000-run.used;
// Account for elapsed wall time, including background throttling and reloads.
function tick(){
 if(viewState!=='exam'||run.paused)return false;
 const now=Date.now(),delta=Math.min(left(),Math.max(0,now-run.last));
 run.used+=delta;item().ms+=delta;run.last=now;
 if(left()<=0){finish(true);return false}
 const t=$('#timer');if(t){t.textContent=clock(left());t.classList.toggle('bad',left()<=300000)}
 return true
}
function exam(){
 viewState='exam';modal.close();
 const q=current(),idx=run.index;
 root.innerHTML=`<div class="exam"><header><div class="nav">${brand}<span class="sep"></span><b class="hide-sm">JEE Main <span class="small hide-md"> / ${esc(run.title)}</span></b><div class="grow"></div>
 <div class="clock row">${icon('clock')}<span class="timer" id="timer">${clock(left())}</span></div>
 ${btn('pause',icon('pause')+'Pause')}${btn('full',icon('full'),'plain hide-sm','Toggle full screen')}${btn('help',icon('info'),'plain','Instructions')}</div></header>
 <div class="tools"><div class="tabs">${subjects(p).map((s,i)=>btn('sub:'+i,esc(s),q.subject===s?'active':'')).join('')}</div>
 <div class="grow"></div>${btn('zoom','A'+(zoom===1?'＋':'−'),'plain hide-xs','Change question text size')}${btn('all',icon('file')+'<span class="hide-md">Question paper</span>','plain hide-sm','Question paper')}
 ${btn('palette',icon('grid')+'<span>Grid</span>','mobile plain blue','Question palette')}</div>
 <div class="desk"><main class="panel question">
 <div class="qhead between"><div class="row"><h2>Question ${idx+1}</h2><span class="pill">${isMC(q)?'A · MCQ':'B · Numerical'}</span></div>
 <div class="row"><span class="pill ok">+4</span><span class="pill bad">−1</span>${btn('submit','Submit','mobile plain blue')}</div></div>
 <div class="qbody" style="--zoom:${zoom}">${stem(q)}${choices(q,run.draft)}
 <div class="small sub" id="saved"></div></div>
 <div class="qfoot border">${btn('previous',icon('back')+'Previous')}${btn('clear','Clear Response','plain')}<div class="grow"></div>
 ${btn('mark',icon('flag')+'Mark for Review &amp; Next','review')}${btn('next','Save &amp; Next '+icon('arrow'),'primary')}</div></main>
 <aside class="panel side"><div class="scroll">${palette()}</div><div class="submit border">${btn('submit','Submit exam','primary')}</div></aside></div></div>`;
 $('[data-act="previous"]').disabled=idx===0;
 updateDraft();if($('.current'))$('.current').scrollIntoView({block:'nearest'});
}
function updateDraft(){
 const dirty=run.draft!==item().saved;
 $('#saved').textContent=dirty?'Unsaved change · Save or mark for review to keep it.':item().flag?(item().saved?'Saved and marked for review':'Marked for review'):item().saved?'Response saved':'';
 document.querySelectorAll('.option input').forEach(el=>el.parentElement.classList.toggle('chosen',el.checked));
 saveRun();
}
function go(i,saving=false,mark=false){
 if(!tick()||i<0||i>=p.questions.length)return;
 if(saving){
 if(run.draft==='-'){toast('Enter an integer or clear the response.');return}
 item().saved=run.draft;item().flag=mark;
 }else if(i===run.index){modal.close();return}
 run.index=i;item().visited=true;run.draft=item().saved;saveRun();exam();
}
function pausedView(){
 viewState='paused';modal.close();
 root.innerHTML=`<main class="paused"><div class="panel"><div class="row" style="justify-content:center">${brand}</div><div class="timer">${clock(left())}</div><h2>Exam paused</h2><p class="sub">${esc(run.title)} · Question ${run.index+1}</p><div class="actions">${btn('continue',icon('play')+'Resume exam','primary')}${btn('home','Back to papers','plain')}</div></div></main>`;
}
function confirmSubmit(){
 const counts=subjects(p).map(s=>{
 const a=indices(s).map(i=>run.items[i]),saved=a.filter(r=>r.saved).length;
 return `<tr><th>${esc(s)}</th><td>${saved}</td><td>${a.length-saved}</td><td>${a.filter(r=>r.flag).length}</td></tr>`
 }).join('');
 const dirty=run.draft!==item().saved;
 show('Submit exam?',`<p>Only saved responses are graded. Flags may include saved and unanswered questions.</p>
 <div style="overflow:auto;margin:16px 0"><table style="width:100%;font-size:14px"><tr><th>Subject</th><th>Saved</th><th>Blank</th><th>Flagged</th></tr>${counts}</table></div>
 ${dirty?'<p class="bad"><b>Question '+(run.index+1)+' has an unsaved change.</b> Return to save it, or submit without the change.</p>':''}<p>Submission ends this attempt. You can review every solution afterwards.</p>`,btn('close','Return to exam')+btn('finish',dirty?'Submit saved only':'Confirm submission','primary'));
}
function finish(auto){
 modal.close();run.finished=Date.now();run.auto=auto;run.total=score(p,run).total;
 memory[run.id]=run;
 if(put(resultKey(run.id),run)){try{localStorage.removeItem(storeKey+activeKey(p))}catch{}}
 readHistory();openReport(run)
}


function score(pp,r){
 const rows=pp.questions.map((q,i)=>{
 const a=r.items[i],ok=isMC(q)?q.answer.includes(a.saved):q.answer.some(x=>Number(x)===Number(a.saved));
 const status=q.dropped?'bonus':!a.saved?'skipped':ok?'correct':'wrong';
 return {...a,i,q,status,marks:({correct:4,wrong:-1,skipped:0,bonus:4})[status],slow:!q.dropped&&a.ms>limit*1000}
 });
 const sum=arr=>arr.reduce((n,x)=>n+x.marks,0);
 const bySubject=subjects(pp).map(s=>{
 const items=rows.filter(x=>x.q.subject===s);
 return {s,items,net:sum(items),time:items.reduce((n,x)=>n+x.ms,0),positive:items.reduce((n,x)=>n+Math.max(x.marks,0),0)}
 });
 const count=k=>rows.filter(x=>x.status===k).length;
 return {rows,bySubject,total:sum(rows),correct:count('correct'),wrong:count('wrong'),skipped:count('skipped'),bonus:count('bonus')}
}
const colors=['#315bd9','#119878','#e99733','#8155c5'];
function openReport(r){
 viewState='report';run=r;p=papers.find(pp=>pp.id===run.paper);filter='all';subjectFilter='All';report();scrollTo(0,0);
}
// Score and review use the same record, including time accumulated across revisits.
function report(){
 const s=score(p,run),negative=s.bySubject.some(x=>x.net<0);
 const weight=x=>negative?x.positive:x.net;
 const total=s.bySubject.reduce((n,x)=>n+weight(x),0);
 let t=0;const slices=s.bySubject.map((x,i)=>{
 const start=t;t+=total?100*weight(x)/total:0;return colors[i%4]+' '+start+'% '+t+'%'
 }).join(',');
 const topics=new Map();
 for(const x of s.rows){
 if(x.status==='bonus')continue;
 const key=x.q.subject+' / '+x.q.chapter;
 if(!topics.has(key))topics.set(key,{sub:x.q.subject,name:x.q.chapter,rows:[],points:0});
 const d=topics.get(key);d.rows.push(x);d.points+=x.status==='wrong'?5:x.status==='skipped'?2:x.slow?1:0;
 }
 const focus=[...topics.values()].filter(d=>d.points).sort((a,b)=>b.points-a.points||a.rows.length-b.rows.length);
 const attempted=s.correct+s.wrong;
 root.innerHTML=header()+`<main class="page">
 <div class="between wrap">${btn('home',icon('back')+'All papers','plain blue')}${btn('export',icon('dl')+'Export backup','plain')}</div>
 <h1 style="margin-top:16px">Attempt report</h1><p>${esc(run.title)} · ${date(run.finished)} · ${run.auto?'Time expired':'Submitted'} · ${clock(run.used)} used</p>
 <div class="summary"><section class="panel"><h2>Subject scores</h2>
 <div class="row breakdown"><div class="ring" role="img" aria-label="Overall score ${s.total} out of ${s.rows.length*4}" style="background:${total?`conic-gradient(${slices})`:'#dfe5f0'}"><div class="hole"><b>${s.total}</b><small>out of ${s.rows.length*4}</small></div></div>
 <div class="grow">${s.bySubject.map((x,i)=>`<div class="between"><div><b><span class="dot" style="background:${colors[i%4]}"></span>${esc(x.s)}</b><small style="display:block;margin-left:18px">${clock(x.time)}</small></div><b>${x.net}<small> / ${x.items.length*4}</small></b></div>`).join('')}</div></div>
 ${negative?'<p class="small">Slices show positive marks before penalties. Scores include deductions.</p>':''}
 <div class="stat border"><div><b class="ok">${s.correct}</b>Correct</div><div><b class="bad">${s.wrong}</b>Wrong</div><div><b>${s.skipped}</b>Skipped</div></div>
 <p class="small sub">${attempted?Math.round(100*s.correct/attempted)+'% accuracy':'No graded answers'}${s.bonus?' · '+s.bonus+' dropped (+'+(4*s.bonus)+' included)':''}</p></section>
 <section class="panel"><h2>Where to focus</h2><p class="small sub">${s.wrong?'Priorities reflect wrong answers, skipped questions and time spent.':s.skipped?'Start with these unanswered topics.':'Review the questions that took longest.'}</p>
 ${focus.slice(0,3).map(d=>{
 const issues=d.rows.filter(x=>x.status!=='correct'||x.slow).sort((a,b)=>['wrong','skipped','correct'].indexOf(a.status)-['wrong','skipped','correct'].indexOf(b.status)),x=issues[0];
 return btn('focus:'+x.i,`<div class="grow"><b>${esc(d.name)}</b><div class="small">${esc(d.sub)} · ${esc(x.q.concept)}</div></div><span class="pill ${x.status==='wrong'?'bad':''}">Q${x.i+1} · ${x.status==='correct'?'slow':x.status}</span>${icon('chev')}`,'topic between')}).join('')||'<p class="ok sub">All graded questions correct and within your time target.</p>'}
 <p class="small sub">Based on this attempt only. Skips indicate topics to check, not necessarily weaknesses.</p></section></div>
 <div class="between wrap"><h2>Question review</h2><div class="row wrap"><select aria-label="Subject" id="subject">${['All',...subjects(p)].map(x=>`<option value="${esc(x)}" ${x===subjectFilter?'selected':''}>${x==='All'?'All subjects':esc(x)}</option>`).join('')}</select>
 <label class="small">Slow over <select id="limit">${[60,90,120,144,180,240,300].map(n=>`<option value="${n}" ${n===limit?'selected':''}>${elapsed(n*1000)}</option>`).join('')}</select></label></div></div>
 <div id="review"></div></main>`;
 reviews();
}
function reviews(){
 const rows=score(p,run).rows.filter(x=>subjectFilter==='All'||x.q.subject===subjectFilter);
 const matches=(x,f)=>f==='all'||(f==='slow'?x.slow:f==='marked'?x.flag:x.status===f);
 const data=rows.filter(x=>matches(x,filter));
 $('#review').innerHTML=`<div class="filters">${Object.entries({all:'All',wrong:'Wrong',skipped:'Skipped',slow:'Slow',correct:'Correct',marked:'Flagged',bonus:'Dropped'}).map(([k,v])=>btn('filter:'+k,v+' · '+rows.filter(x=>matches(x,k)).length,k===filter?'primary':'')).join('')}</div>
 <section class="panel">${data.map(x=>`<details id="r${x.i}"><summary><b>Q${x.i+1}</b><div class="grow"><b>${esc(x.q.concept)}</b><div class="small">${esc(x.q.subject)} · ${esc(x.q.chapter)}</div></div>${x.flag?icon('flag'):''}<span class="small ${x.slow?'bad':''}">${x.slow?'Slow · ':''}${elapsed(x.ms)}</span><span class="pill ${x.status==='correct'?'ok':x.status==='wrong'?'bad':''}">${({wrong:'Wrong −1',skipped:'Skipped',bonus:'Dropped +4',correct:'Correct +4'})[x.status]}</span>${icon('down')}</summary><div class="work">${stem(x.q)}${choices(x.q,x.saved,true)}
 <div class="row wrap response"><span>Your answer <b>${esc(x.saved||'—')}</b></span><span>${x.q.dropped?'Full credit for everyone':'Accepted <b>'+esc(x.q.answer.join(' or '))+'</b>'}</span></div>
 <h3>${esc(x.q.concept)}</h3><ol>${x.q.steps.map(st=>`<li>${format(st)}</li>`).join('')}</ol>
 ${x.slow?`<p class="small">You spent ${elapsed(x.ms)} here. Try solving again within ${elapsed(limit*1000)}, starting with step 1.</p>`:''}
 </div></details>`).join('')||'<div class="empty">No questions match this filter.</div>'}</section>`
}
function exportHistory(){
 readHistory();
 const url=URL.createObjectURL(new Blob([JSON.stringify({version:1,attempts:historyList})],{type:'application/json'}));
 const a=document.createElement('a');a.href=url;a.download='testroom-results.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),30000)
}
$('#upload').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;
 try{
 const json=JSON.parse(await f.text());
 if(json.version!==1||!Array.isArray(json.attempts))throw Error();
 let n=0;
 for(const r of json.attempts){
 const pp=papers.find(pp=>pp.id===r?.paper);
 if(!pp||!Array.isArray(r.items)||r.items.length!==pp.questions.length||!Number.isFinite(r.finished)||!Number.isFinite(r.used)||!/^\d+-[a-z0-9]+$/.test(r.id)||!r.items.every(x=>Number.isFinite(x.ms)&&typeof x.saved==='string'))continue;
 if(!get(resultKey(r.id))&&put(resultKey(r.id),r))n++;
 }
 home();toast(n+' new attempts restored. Existing or unmatched attempts skipped.')
 }catch{toast('Choose a valid Testroom results backup.')}
 e.target.value='';
};


document.addEventListener('input',e=>{
 if(viewState!=='exam')return;
 if(e.target.name==='answer'){run.draft=e.target.value;updateDraft()}
 if(e.target.id==='number'){
 const f=e.target;f.value=f.value.replace(/[^\d-]/g,'').replace(/(?!^)-/g,'').slice(0,14);
 run.draft=f.value;updateDraft()
 }
});
document.addEventListener('change',e=>{
 if(e.target.id==='limit'){limit=+e.target.value;put('limit',limit);report()}
 if(e.target.id==='subject'){subjectFilter=e.target.value;reviews()}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const [cmd,a]=el.dataset.act.split(':'),i=Number(a);
 if(viewState==='exam'&&!tick())return;
 switch(cmd){
 case 'home':home();break;
 case 'close':modal.close();break;
 case 'help':instructions();break;
 case 'intro':instructions(i);break;
 case 'start':start(i);break;
 case 'resume':start(i,true);break;
 case 'reset':show('Restart paper?','This discards the current attempt. Completed scores are kept.',btn('close','Cancel')+btn('discard:'+i,'Discard and restart','primary'));break;
 case 'discard':localStorage.removeItem(storeKey+activeKey(papers[i]));instructions(i);break;
 case 'overview':{
 const pp=papers[i];
 show(esc(pp.title+' · '+pp.subtitle),`<p>${pp.minutes} minutes · English · ${pp.questions.length*4} marks</p><br><table style="width:100%"><tr><th>Subject</th><th>MCQ</th><th>Numerical</th></tr>${subjects(pp).map(s=>{const qs=pp.questions.filter(q=>q.subject===s);return `<tr><td>${esc(s)}</td><td>${qs.filter(isMC).length}</td><td>${qs.filter(q=>!isMC(q)).length}</td></tr>`}).join('')}</table><br><p>+4 correct · −1 incorrect · 0 unanswered</p>`,btn('intro:'+i,'Read instructions','primary'));break}
 case 'about':show('Paper notes',`<p>This is an independent English practice edition. The January 23 Shift 2 paper follows the supplied eSaral PDF order, with retyped questions, condensed wording and original diagrams where needed.</p><p>Scoring uses the supplied solutions with corrections for dropped and multiple-accepted questions from the NTA final key. Full details appear after submission.</p><p>History is local to the browser and site address. Use Export backup before clearing data or switching devices. Keep the same paper IDs when adding new papers.</p>`,btn('close','Done','primary'));break;
 case 'pause':run.paused=true;saveRun();pausedView();break;
 case 'continue':run.last=Date.now();run.paused=false;saveRun();exam();break;
 case 'go':go(i);break;
 case 'sub':go(indices(subjects(p)[i])[0]);break;
 case 'previous':go(run.index-1);break;
 case 'clear':item().saved='';run.draft='';saveRun();exam();break;
 case 'next':case 'mark':{
 const last=run.index===p.questions.length-1;
 go(last?run.index:run.index+1,true,cmd==='mark');
 if(last&&viewState==='exam'&&run.draft!=='-')confirmSubmit();
 break}
 case 'key':{
 let v=run.draft;
 if(a==='⌫')v=v.slice(0,-1);
 else if(a==='±')v=v.startsWith('-')?v.slice(1):'-'+v;
 else v+=a;
 $('#number').value=run.draft=v.slice(0,14);updateDraft();break}
 case 'palette':show('Navigate',`<div class="modalpal">${palette()}</div>`,btn('all','Question paper')+btn('submit','Submit exam','primary'));break;
 case 'all':show('Question paper',p.questions.map((q,j)=>`<section>${btn('go:'+j,'Q'+(j+1)+' · '+esc(q.subject),'plain blue')}${stem(q)}${choices({...q,answer:[]},'',true)}</section><hr>`).join(''),btn('close','Back to exam','primary'),true);break;
 case 'zoom':zoom=zoom===1?1.25:1;$('.qbody').style.setProperty('--zoom',zoom);el.textContent=zoom===1?'A＋':'A−';break;
 case 'full':(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.())?.catch(()=>toast('Full screen is unavailable.'));break;
 case 'submit':confirmSubmit();break;
 case 'finish':finish(false);break;
 case 'report':openReport(historyList[i]);break;
 case 'filter':filter=a;reviews();break;
 case 'focus':filter='all';subjectFilter='All';$('#subject').value='All';reviews();$('#r'+i).open=true;$('#r'+i).scrollIntoView({block:'start'});break;
 case 'export':exportHistory();break;
 case 'import':$('#upload').click();break;
 }
});
window.addEventListener('pageshow',e=>{if(e.persisted)home()});
window.addEventListener('pagehide',()=>{if(tick())saveRun()});
document.addEventListener('visibilitychange',()=>{if(tick())saveRun()});
window.addEventListener('storage',e=>{
 if((viewState==='exam'||viewState==='paused')&&e.key===storeKey+activeKey(p)){
 home();toast('Attempt changed in another tab. Continue there or resume here.')
 }else if(viewState==='home'){home()}
});
setInterval(()=>{if(tick()&&Date.now()-(run.sync||0)>5000){run.sync=Date.now();saveRun()}},250);
home();

