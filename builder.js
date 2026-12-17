const Builder=(()=>{

'use strict';
const B=(a,t,c='')=>`<button type="button" data-lab="${a}" class="${c}">${t}</button>`;
const subjectsList=['Mathematics','Physics','Chemistry','General'];
const opts=(pairs,v)=>pairs.map(([k,t])=>`<option value="${esc(k)}" ${v===k?'selected':''}>${esc(t)}</option>`).join('');
const input=(name,value,attr='')=>`<input data-field="${name}" value="${esc(value)}" ${attr}>`;
const area=(name,value,placeholder)=>`<textarea rows="3" data-field="${name}" placeholder="${esc(placeholder)}">${esc(value)}</textarea>`;
const keyOf=q=>q.dropped?'DROP':q.answer.join(',');
const pending=pp=>pp.questions.some(q=>!q.dropped&&!q.answer.length);
let state;
function reset(){state?.doc?.destroy().catch(()=>{});state=null}
function shell(title,body){
 viewState='builder';modal.close();observer.disconnect();
 root.innerHTML=`<header><div class="nav">${brand}<div class="grow"></div>${btn('theme',themeIcon(),'plain','Switch colour theme')}${B('exit',icon('x')+' Close','plain')}</div></header>
 <main class="page studio"><div class="label blue">Testroom / ${state.source?'Answer key':'Paper builder'}</div><h1>${title}</h1>
 <div id="notice" role="alert" hidden></div><div id="progress" hidden><div role="status"></div><progress max="1"></progress></div><div id="stage">${body}</div></main>`;
 scrollTo(0,0)
}
function message(txt,error=false){
 const el=$('#notice');if(!el)return;el.hidden=!txt;el.textContent=txt;el.className=error?'bad':'blue';
 if(txt)el.scrollIntoView({block:'nearest'})
}
function progress(t,v=0){
 const el=$('#progress');if(!el)return;
 el.hidden=!t;el.firstElementChild.textContent=t;el.lastElementChild.value=v;
 if(t&&!state.busy){state.busy=true;$('#stage').inert=true;el.scrollIntoView({block:'nearest'})}
 if(!t){state.busy=false;$('#stage').inert=false}
}
function begin(){
 reset();state={index:0,show:false,rows:[],meta:{title:'',minutes:180,plus:4,minus:1}};
 shell('Upload a paper',`<p class="sub">Add a PDF, check the questions, then start a timed test.</p>
 <div class="startgrid">
 <section class="panel pad"><label class="drop" id="drop">${icon('up')}<b id="fileTitle">Choose a PDF or drop it here</b>
 <span id="fileHint">Up to 25 MB · 100 pages · English</span><input type="file" id="paperFile" accept="application/pdf,.pdf"></label>
 <label class="field">Answer key PDF <small>Optional</small><input type="file" id="keyFile" accept="application/pdf,.pdf"></label>
 <p class="sub small">Answers in the question PDF are detected automatically. No key yet? You can submit a timed attempt and score it later.</p>
 <div class="two"><label>Paper layout<select id="layout"><option value="auto">Auto-detect</option><option value="one">One column</option><option value="two">Two columns</option></select></label>
 <label>Reading mode<select id="mode"><option value="auto">Text + scan fallback</option><option value="text">PDF text only</option><option value="ocr">Force OCR on all pages</option></select></label></div>
 <label class="field">Subject order<select id="order">${opts([['auto','Use headings or detect eSaral order'],['MPC','25 Maths → 25 Physics → 25 Chemistry'],['PCM','25 Physics → 25 Chemistry → 25 Maths'],['M','Mathematics only'],['P','Physics only'],['C','Chemistry only'],['G','General / set individually']],'auto')}</select></label>
 ${B('process','Read paper '+icon('arrow'),'primary widebtn')}</section>
 <aside><section class="panel pad"><h2>How it works</h2><ol class="guide"><li><b>Read locally</b><p>Text is read first. Scanned pages use on-device OCR, which may take several minutes.</p></li><li><b>Check the preview</b><p>Review numbering and choices. Fix a crop or add a missing question before saving.</p></li><li><b>Save privately</b><p>${user?'Generated questions and solutions sync to your account if private paper storage is enabled.':'Guest papers stay on this device. Sign in first to use account storage.'} The original PDF stays here.</p></li></ol></section>
 <section class="panel pad"><h3>Already have a Testroom file?</h3><label class="field">Import a shared paper<input type="file" accept=".json" id="sharedFile"></label></section></aside>
 </div>`);
 const zone=$('#drop');
 zone.ondragover=e=>{e.preventDefault();zone.classList.add('over')};
 zone.ondragleave=()=>zone.classList.remove('over');
 zone.ondrop=e=>{e.preventDefault();zone.classList.remove('over');selected(e.dataTransfer.files[0])};
 $('#paperFile').onchange=e=>selected(e.target.files[0]);
 $('#sharedFile').onchange=e=>{if(e.target.files[0])task(()=>importFile(e.target.files[0]))}
}
function selected(f){
 if(!f)return;
 state.file=f;$('#fileTitle').textContent=f.name;$('#fileHint').textContent=`${(f.size/1048576).toFixed(1)} MB · Click to change`;
 message('')
}
async function process(){
 const st=state;if(!st.file)throw Error('Choose your question PDF first.');
 const settings={layout:$('#layout').value,mode:$('#mode').value,order:$('#order').value};
 const extra=$('#keyFile').files[0];
 const update=(s,v)=>{if(st!==state)throw Error('Closed');progress(s,v)};
 update('Opening PDF…',0);
 if(st.doc)await st.doc.destroy();
 st.doc=await Importer.openPDF(st.file);
 if(st!==state){await st.doc.destroy();return}
 const r=await Importer.extract(st.doc,settings,update);
 if(st!==state)return;
 st.rows=r.list;st.meta.title=st.file.name.replace(/\.pdf$/i,'').slice(0,120);
 st.description=`${r.count} page${r.count===1?"":"s"} · ${r.dual?'Two columns':'One column'}`;
 if(extra){
 try{const keys=await Importer.readKey(extra,settings.mode,update);if(st===state)applyKeys(keys,true)}
 catch(e){st.warning='Extra key could not be matched. You can add it later.'}
 }
 if(st!==state)return;
 if(!st.rows.length){st.rows=[blank()];st.warning='No numbered questions detected. Use “Select crop” to mark each question, or try another reading mode.'}
 review()
}
function applyKeys(keys,byNumber){
 let n=0;
 for(const [i,q] of state.rows.entries()){
 let k=keys[byNumber?q.n:i+1];if(!k)continue;
 if(q.mc&&/^[1-4]$/.test(k))k='ABCD'[+k-1];
 if(!valid({...q,k}))continue;
 if(q.k&&q.k!==k)q.flag='Supplied key differs from previous answer';
 q.k=k;q.ai=false;n++
 }
 if(!n)throw Error('No matching keys found. Paste one numbered answer per line, such as 1. A or 2. 35.');
 return n
}
function blank(){return {n:0,subject:'General',topic:'',mc:true,k:'',body:'',steps:'',image:'',solution:'',flag:'New question',page:0}}
function valid(q){
 const k=PaperEngine.key(q.k);return !q.k||!!k&&(k==='DROP'||(q.mc?/^[ABCD](,[ABCD])*$/.test(k):/^-?\d{1,14}$/.test(k)))
}
function summary(){
 const {rows,index,source}=state;
 const alerts=rows.map((q,i)=>[q.flag,q.n&&q.n!==i+1?`Printed Q${q.n}`:'',!valid(q)?'Invalid key':'',!q.image&&!q.body.trim()?'No question':''].filter(Boolean).join(' · '));
 const missing=rows.filter(q=>!q.k).length;
 const bySubject=[...new Set(rows.map(q=>q.subject))].map(sub=>`${sub} ${rows.filter(q=>q.subject===sub).length}`).join(' · ');
 $('#totals').innerHTML=`<div class="between"><h3>${rows.length} questions</h3><b class="${missing?'blue':'ok'}">${rows.length-missing} keyed</b></div><p class="small">${esc(bySubject)}</p>
 <p class="small">${rows.filter(q=>q.mc).length} MCQ · ${rows.filter(q=>!q.mc).length} numerical · ${alerts.filter(Boolean).length} to check</p>`;
 $('#jump').innerHTML=rows.map((q,i)=>B('jump:'+i,i+1,(index===i?'primary':alerts[i]?'warn':q.k?'done':'')+' jump')).join('');
 $('#flags').textContent=alerts[index]||'';
 $('#keyState').textContent=rows[index].ai?'AI suggestion · verify':rows[index].k?'Key present':'No key yet';
 $('#finalMsg').textContent=missing?`${missing} missing answer${missing>1?'s':''}. ${source?'You can save a partial key.':'The timer and responses will work.'} Scores wait for a complete key.`:rows.some(q=>q.ai)?'AI-based marks are provisional. Check the suggestions.':'All keys supplied. Verify them before relying on your marks.'
}
function review(){
 const {source,meta,description,warning}=state;
 shell(source?'Add or correct answers':'Check your paper',`<p class="sub">${esc(description||'Review each question before saving.')}</p>
 ${source?'':`<div class="panel settings pad"><label>Paper name${input('title',meta.title,'maxlength="120"')}</label>
 ${[['minutes','Minutes',1,600],['plus','Correct (+)',1,20],['minus','Wrong (−)',0,20]].map(([id,t,min,max])=>`<label>${t}${input(id,meta[id],`type="number" min="${min}" max="${max}"`)}</label>`).join('')}</div>`}
 <div class="editgrid"><aside><section class="panel pad"><div id="totals"></div><div id="jump"></div><p class="small">Amber = check · Green = answer found</p>
 ${source?'':B('insert','+ Add question after this','widebtn')}</section>
 <section class="panel pad"><h3>Answer key</h3><p class="sub small">Optional. Use the final test order, starting at 1.</p>
 <label class="field">PDF key<input id="lateFile" type="file" accept=".pdf"></label>
 <label class="field">Or paste numbered answers<textarea rows="3" id="keyText" placeholder="1. A&#10;2. 42&#10;3. D"></textarea></label>${B('apply','Match answers','widebtn')}
 ${source?`<div class="ai"><h3>Optional AI</h3><p class="small">Suggest answers and steps for missing keys. Review before saving.</p>${B('batch','Suggest missing answers','widebtn')}</div>`:''}
 </section></aside>
 <section class="panel pad editor"><div id="questionEdit"></div></section></div>
 <div class="bar between wrap"><div class="grow"><p id="finalMsg" class="small"></p><label class="ack"><input type="checkbox" id="checked"> ${source?'Apply this key to all attempts on this paper.':'I checked the question order, choices and crops for visible answers.'}</label></div>${B('generate',source?'Save key & rescore':'Generate test '+icon('arrow'),'primary')}</div>`);
 editor();if(warning)message(warning,true)
}
function editor(){
 const {rows,index:i,source,show:reveal}=state,q=rows[i];
 const photo=q.image?`<img class="scan" alt="Question preview" id="preview">`:'';
 $('#questionEdit').innerHTML=`<div class="between wrap"><h2>Question ${i+1} <small>of ${rows.length}</small></h2><div class="row">${i?B('jump:'+(i-1),icon('back')+' Previous'):''}${i+1<rows.length?B('jump:'+(i+1),'Next '+icon('arrow')):''}</div></div>
 <p class="sub small bad" id="flags"></p>
 <div class="preview">${photo}${source&&q.body?`<p>${format(q.body)}</p>`:''}</div>
 ${source?'':`<div class="row wrap editActions">${state.doc?B('crop','Select crop'):''}${q.image?B('removeImg','Use text only','plain'):''}${i?B('up','Move up','plain'):''}${i+1<rows.length?B('down','Move down','plain'):''}${rows.length>1?B('delete','Remove','plain bad'):''}</div>
 <label class="field">${q.image?'Optional clarification':'Question and all four choices for MCQ'}${area('body',q.body,'Type the question or a correction here. Include A, B, C and D for multiple choice.')}</label>`}
 <div class="two"><label>Subject<select data-field="subject" ${source?'disabled':''}>${opts(subjectsList.map(s=>[s,s]),q.subject)}</select></label>
 <label>Response<select data-field="mc" ${source?'disabled':''}>${opts([['yes','MCQ · A to D'],['no','Numerical · integer']],q.mc?'yes':'no')}</select></label></div>
 <label class="field">Topic<select data-field="topic">${opts([['','Unclassified'],...Object.entries(window.formulas).filter(([,f])=>f.subject===q.subject||q.subject==='General').map(([id,f])=>[id,f.chapter+' · '+f.concept])],q.topic)}</select></label>
 <div class="between wrap keybar"><b id="keyState"></b>${B('reveal',reveal?'Hide answers':'Show / edit answers','blue')}</div>
 ${reveal?`<label class="field">Accepted answer${input('k',q.k,'maxlength="24" placeholder="A, B, C, D or integer"')}</label><p class="small">Leave blank for later. Use A,C for alternatives or DROP for full credit.</p>
 <label class="field">Explanation · one step per line${area('steps',q.steps,'Optional worked solution')}</label>
 ${q.solution?'<img id="solPreview" alt="Printed solution" class="scan">':''}
 ${source?B('suggest','Suggest answer & steps with AI','widebtn'):''}`:''}`;
 if(q.image)$('#preview').src=q.image;if(reveal&&q.solution)$('#solPreview').src=q.solution;
 summary()
}


async function crop(){
 const st=state,q=st.rows[st.index];
 let n=q.page||0,box;
 show('Select a question',`<div class="row wrap">${B('prevPg','Previous')}<span id="pg"></span>${B('nextPg','Next')}</div><p class="sub">Drag a box around the question and its options. Leave the answer out.</p><div class="drawbox"><canvas id="draw"></canvas><div id="cut"></div></div>`,btn('close','Cancel')+B('useCrop','Use selection','primary'),true);
 let rev=0;
 const cv=$('#draw'),cut=$('#cut');
 async function render(){
 const id=++rev;box=null;cut.hidden=true;
 const {canvas}=await Importer.draw(st.doc,n);if(id!==rev||state!==st||!modal.open)return;
 cv.width=canvas.width;cv.height=canvas.height;cv.getContext('2d').drawImage(canvas,0,0);
 $('#pg').textContent=`Page ${n+1} / ${st.doc.numPages}`;box=null;cut.hidden=true
 }
 await render();if(!modal.open)return;
 const pos=e=>{const a=cv.getBoundingClientRect();return [Math.max(0,Math.min(1,(e.clientX-a.left)/a.width)),Math.max(0,Math.min(1,(e.clientY-a.top)/a.height))]};
 let origin;
 cv.onpointerdown=e=>{origin=pos(e);cv.setPointerCapture(e.pointerId)};
 cv.onpointermove=e=>{
 if(!origin)return;
 const [x,y]=pos(e),[a,b]=origin;
 box={x:Math.min(x,a),y:Math.min(y,b),w:Math.abs(x-a),h:Math.abs(y-b)};
 cut.hidden=false;cut.style.cssText=`left:${box.x*100}%;top:${box.y*100}%;width:${box.w*100}%;height:${box.h*100}%`
 };
 cv.onpointerup=cv.onpointercancel=()=>origin=null;
 modal.querySelector('[data-lab="prevPg"]').onclick=()=>{if(n>0){n--;render()}};
 modal.querySelector('[data-lab="nextPg"]').onclick=()=>{if(n+1<st.doc.numPages){n++;render()}};
 modal.querySelector('[data-lab="useCrop"]').onclick=()=>{
 if(!box||box.h<.01||box.w<.05){$('#pg').textContent='Drag a larger box first';return}
 q.image=Importer.join([Importer.crop({canvas:cv,scale:1},{x:box.x*cv.width,y:box.y*cv.height,w:box.w*cv.width,h:box.h*cv.height},false)]);
 q.page=n;q.flag='';modal.close();editor()
 }
}
function openRows(m,media,edit){
 reset();
 state={index:0,show:false,meta:{...m},description:edit?m.title+' · Changes apply to your copy only.':'Imported copy · Check the question order and key.',source:edit?m:null,rows:m.questions.map((q,i)=>({
 n:i+1,k:keyOf(q),body:q.text.replaceAll('~','\n'),subject:q.subject,topic:q.topic,mc:!!q.options.length,chapter:q.chapter,concept:q.concept,steps:q.steps.join('\n'),image:media[i][0],solution:media[i][1],ai:q.ai
 }))};
 review()
}
async function importFile(file){
 if(!file||file.size>18*1048576)throw Error('Choose a Testroom JSON file under 18 MB.');
 const st=state,{meta,assets}=JSON.parse(await file.text());
 const m=Vault.clean(meta);Vault.validMedia(m,assets);
 if(state===st)openRows(m,assets,false)
}
async function generate(){
 const st=state,{rows,source,meta}=st;
 if(!meta.title.trim())throw Error('Give your paper a name.');
 const bad=rows.findIndex(q=>!valid(q)||(!q.image&&!q.body.trim()));
 if(bad>=0){st.index=bad;st.show=!valid(rows[bad]);editor();throw Error(`Check the highlighted issue on Q${bad+1}.`)}
 if(!$('#checked').checked)throw Error('Tick the review box before saving.');
 const questions=rows.map((q,slot)=>{
 const f=window.formulas[q.topic],k=PaperEngine.key(q.k);
 return {slot,text:q.body.trim().replace(/\n/g,'~'),img:!!q.image,sol:!!q.solution,ai:!!q.ai,topic:q.topic,subject:q.subject,chapter:f?.chapter||q.chapter||'Other',concept:f?.concept||q.concept||'Question '+(slot+1),
 options:q.mc?['','','','']:[],dropped:k==='DROP',answer:!k||k==='DROP'?[]:k.split(','),steps:q.steps.split('\n').filter(Boolean)}
 });
 const m={...meta,id:source?.id||'own-'+crypto.randomUUID(),questions};
 progress('Saving your paper…',.9);
 const saved=await Vault.save(m,rows.map(q=>[q.image,q.solution]),source);
 if(state!==st)return;
 const {pp,reason}=saved;reset();
 if(source&&run?.paper===pp.id){run.total=pending(pp)?null:score(pp,run).total;openReport(run)}
 else{tab='papers';home()}
 if(reason)show('Saved on this device',esc(reason),btn('close','OK','primary'));
 else toast(source?'Key updated. History uses the latest key.':pp.title+' saved · '+(pp.status==='cloud'?'Private cloud':'This device'))
}
async function ai(one){
 const st=state;
 const targets=one?[st.index]:st.rows.map((q,i)=>q.k?-1:i).filter(i=>i>=0).slice(0,10);
 if(!targets.length)throw Error('Every question already has a key.');
 if(!user)throw Error('Sign in with an authorised account for optional AI assistance.');
 if(!confirm(`Send ${targets.length} question crop(s) and their clarifications to OpenAI for suggested answers? This uses the site owner’s API budget. Only proceed if the material is yours to share and contains no personal data. Check each answer before saving.`))return;
 const session=(await client.auth.getSession()).data?.session;if(!session)throw Error('Sign in again.');
 let n=0;
 for(const i of targets){
 if(state!==st)return;
 const q=st.rows[i];
 progress(`Getting suggestions · Q${i+1} (${targets.indexOf(i)+1}/${targets.length})`,targets.indexOf(i)/targets.length);
 const res=await fetch('/api/assist',{method:'POST',headers:{Authorization:'Bearer '+session.access_token,'Content-Type':'application/json'},body:JSON.stringify({image:q.image,text:q.body,mc:q.mc}),signal:AbortSignal.timeout(60000)});
 const data=await res.json().catch(()=>({}));
 if(st!==state)return;
 if(!res.ok)throw Error(data.error||'AI is not enabled on this site. You can still use the PDF or paste a key.');
 const k=PaperEngine.key(data.answer);
 if(!k||!valid({...q,k})){q.flag='AI unsure · add a key manually';continue}
 if(q.k&&q.k!==k){q.flag=`AI suggests ${k}. Existing key kept.`;continue}
 q.k=k;q.ai=true;q.steps=data.steps.join('\n');q.chapter=data.chapter;q.concept=data.concept;q.topic='';n++;
 }
 st.show=true;st.index=targets[0];editor();message(`${n} suggestion(s) added. Review before saving. Batches cover up to 10 unanswered keys.`)
}
async function task(fn){
 const old=state;
 try{message('');await fn()}
 catch(e){
 if(old!==state)return;
 if(viewState==='builder'){if(old?.rows.length&&$('#questionEdit'))editor();message(e.message||'Could not read this file.',true)}
 else toast(e.message||'Unable to load paper.')
 }finally{if(old===state&&old)progress('')}
}

function sharedBanner(){
 if(typeof location==='undefined'||!/^#paper=[0-9a-f-]{36}$/i.test(location.hash))return '';
 return `<div class="between wrap pending"><b>A paper has been shared with you</b>${user?B('openShare','Preview shared paper','primary'):btn('account','Sign in to open it','primary')}${B('dismiss','Dismiss','plain')}</div>`
}
function dismiss(){history.replaceState(null,'',location.pathname+location.search)}
async function sharing(cmd,id){
 const epoch=accountEpoch,pp=papers[id];
 if(cmd==='dismiss'){dismiss();home();return}
 if(!user)return;
 if(cmd==='openShare'){
 const {data,error}=await client.rpc('testroom_open_share',{link_id:location.hash.slice(7)});
 if(epoch!==accountEpoch||viewState!=='home')return;
 if(error||!data){toast('The link is unavailable, revoked or expired.');return}
 const m=Vault.clean(data.meta);Vault.validMedia(m,data.assets);dismiss();openRows(m,data.assets,false);return
 }
 if(!pp?.personal||pp.status!=='cloud')return;
 if(cmd==='share'){
 show('Share a practice paper',`<p>Anyone signed in with the link can copy this paper, including its title, answers and solutions, for seven days. Attempts and account details stay private.</p><p>Only share authorised content. Creating a new link invalidates the old one. Revoking a link cannot recall copies.</p>`,B('revoke:'+id,'Revoke link')+B('link:'+id,'Create link','primary'));return
 }
 if(cmd==='copy'){const field=$('#shareUrl');field.select();try{await navigator.clipboard.writeText(field.value);elCopy()}catch{}return}
 const {data,error}=await client.rpc('testroom_share',{pid:pp.id,enabled:cmd==='link'});
 if(epoch!==accountEpoch||viewState!=='home')return;
 if(error){modal.close();toast('Sharing failed. Check your connection and uploads.sql.');return}
 if(cmd==='revoke'){modal.close();toast('Link revoked.');return}
 show('Link ready',`<p>Expires in seven days. Share only with intended recipients.</p><input id="shareUrl" readonly value="${esc(location.origin+location.pathname+'#paper='+data)}">`,btn('close','Done')+B('copy:'+id,'Copy link','primary'))
}
function elCopy(){const b=modal.querySelector('[data-lab^="copy:"]');if(b)b.textContent='Copied'}
window.addEventListener('hashchange',()=>{if(viewState==='home'&&!modal.open)home()})


function card(pp,i,attempted){
 if(!pp.personal)return '';
 return `<div class="extras"><small>${pp.status==='cloud'?'Private cloud':'This device'} · ${pending(pp)?'Awaiting key':pp.questions.some(q=>q.ai)?'AI key · provisional':'Key ready'}</small>
 <div class="row wrap">${B('export:'+i,'Export paper','plain blue')}${user&&pp.status!=='cloud'?B('backup:'+i,'Save to cloud','plain blue'):''}${pp.status==='cloud'?B('share:'+i,'Share','plain blue'):''}${attempted?B('key:'+i,'Edit key','plain blue'):''}</div></div>`
}
function ungraded(pp,r){
 root.innerHTML=header()+`<main class="page">${btn('tab:history','← History','plain blue')}<h1>Attempt saved · Awaiting key</h1><p>${esc(pp.title)} · ${r.items.filter(x=>x.saved).length} of ${r.items.length} answered · ${clock(r.used)}</p>
 <section class="panel pad pending"><h2>Score pending</h2><p class="sub">Your responses and time are saved. Add the missing ${pp.questions.filter(x=>!x.answer.length&&!x.dropped).length} answers to score this attempt. There is no need to retake the test.</p>${B('key:'+papers.indexOf(pp),'Add answer key','primary widebtn')}</section>
 <section class="panel">${r.items.map((x,i)=>`<details><summary>Q${i+1} · ${esc(pp.questions[i].subject)}<span class="grow"></span>${elapsed(x.ms)} · ${esc(x.saved||'Skipped')}${icon('down')}</summary><div class="work">${stem(pp.questions[i])}</div></details>`).join('')}</section></main>`;
 Vault.fill()
}
document.addEventListener('input',e=>{
 const k=e.target.dataset?.field;if(!k||!state)return;
 const q=state.rows[state.index],v=e.target.value;
 if(['title','minutes','plus','minus'].includes(k)){state.meta[k]=k==='title'?v:+v;return}
 q[k]=k==='mc'?v==='yes':k==='k'?v.trim().toUpperCase():v;
 if(k==='k')q.ai=false;
 if(k==='subject'){q.topic='';q.chapter='';q.concept='';editor()}
 if(k==='topic'){q.chapter='';q.concept='';if(q.topic&&q.subject==='General'){q.subject=window.formulas[q.topic].subject;editor()}}
 summary()
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-lab]');if(!el||!el.dataset.lab)return;
 const [cmd,v]=el.dataset.lab.split(':'),id=Number(v);
 if(['share','revoke','link','copy','openShare','dismiss'].includes(cmd)){task(()=>sharing(cmd,id));return}
 if(cmd==='begin'){begin();return}
 if(cmd==='exit'){if(state.rows.length&&!confirm('Close and discard unsaved edits?'))return;reset();tab='papers';home();return}
 if(['nextPg','prevPg','useCrop'].includes(cmd)||state?.busy)return;
 task(async()=>{
 const st=state;
 if(['export','key','backup'].includes(cmd)){
 const pp=papers[id],epoch=accountEpoch;
 if(!pp?.personal)return;
 const media=await Vault.load(pp);if(epoch!==accountEpoch||viewState==='exam')return;
 if(cmd==='key'){openRows(pp,media,true);return}
 if(cmd==='backup'){
 const {reason}=await Vault.save(pp,media,pp);
 home();toast(reason||'Private cloud copy saved.');return
 }
 const blob=new Blob([JSON.stringify({meta:Vault.clean(pp),assets:media})],{type:'application/json'});
 const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='Testroom-'+pp.id+'.json';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),30000);return
 }
 if(!st)return;
 if(cmd==='process')return process();
 if(cmd==='generate')return generate();
 if(cmd==='apply'){
 const f=$('#lateFile').files[0],txt=$('#keyText').value;
 const keys=f?await Importer.readKey(f,'auto',(t,p)=>{if(st!==state)throw Error('Closed');progress(t,p)}):PaperEngine.keyMap(txt);
 if(st!==state)return;
 const n=applyKeys(keys,false);$('#lateFile').value='';$('#keyText').value='';editor();message(`${n} answers matched. Review before saving.`);return
 }
 if(cmd==='batch'||cmd==='suggest')return ai(cmd==='suggest');
 if(cmd==='crop')return crop();
 const i=st.index,rows=st.rows,q=rows[i];
 if(cmd==='reveal')st.show=!st.show;
 if(cmd==='removeImg')q.image='';
 if(cmd==='insert'){if(rows.length>=150)throw Error('Maximum 150 questions.');rows.splice(++st.index,0,{...blank(),page:q.page,subject:q.subject})}
 if(cmd==='delete'&&rows.length>1){if(!confirm('Remove this question from the draft?'))return;rows.splice(i,1);st.index=Math.min(i,rows.length-1)}
 if(cmd==='jump')st.index=id;
 if(['up','down'].includes(cmd)){const to=i+(cmd==='up'?-1:1);[rows[to],rows[i]]=[rows[i],rows[to]];st.index=to}
 editor();
 if(['jump','insert'].includes(cmd))$('.editor').scrollIntoView({block:'start'})
 })
});
return {begin,reset,pending,card,ungraded,B,sharedBanner}


})();
