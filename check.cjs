const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements={},handlers={},db=new Map(),document={querySelector(s){
 return elements[s]??=( {style:{setProperty(){}},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},classList:{toggle(){}},click(){},textContent:'',innerHTML:''})
},querySelectorAll(){return []},addEventListener(name,f){handlers[name]=f},createElement(){return {click(){}}},documentElement:{}};
let now=1711111111111;
const env={window:{papers:[],addEventListener(){}},Date:class extends Date {static now(){return now}},console,document,scrollTo(){},ResizeObserver:class {observe(){}disconnect(){}},setInterval(){},setTimeout(){},clearTimeout(){},localStorage:{get length(){return db.size},key(i){return Array.from(db.keys())[i]},getItem(k){return db.get(k)??null},setItem(k,v){db.set(k,v)},removeItem(k){db.delete(k)}},Blob,URL};
const ctx=vm.createContext(env),run=s=>vm.runInContext(s,ctx);
for(const f of ['jan23.js','bank.js','april26.js','app.js'])run(fs.readFileSync(f,'utf8'));
function act(act){handlers.click({target:{closest:()=>({dataset:{act}})}})}
function select(value){handlers.input({target:{name:'answer',value}})}
const root=elements['#app'],dialog=elements['#modal'];
assert.match(root.innerHTML,/Start exam/);
assert.doesNotMatch(root.innerHTML,/Upload PDF|Add answer key|data-lab=/i);
assert.doesNotMatch(fs.readFileSync('index.html','utf8'),/builder[.]js|importer[.]js|vault[.]js|engine[.]js/i);
run("put('score:old',{id:'old',paper:'own-123',total:null});home()");
assert.equal(run('historyList.length'),0);
assert.equal(run("get('score:old').paper"),'own-123');
run("localStorage.removeItem(storeKey+'score:old')");
assert.equal(run('papers[0].questions.length'),75);
act('intro:0');assert.match(dialog.innerHTML,/Begin exam/);act('start:0');
assert.match(root.innerHTML,/03:00:00/);
assert.match(root.innerHTML,/Frequency/);
assert.equal(run("state(item())"),'blank');
select('A');now+=150000;act('next');assert.equal(run('run.items[0].ms'),150000);
select('B');act('mark');act('mark');act('go:4');select('C');act('previous');
assert.equal(run('run.items[4].saved'),'');
assert.equal(run('run.items.slice(0,6).map(state).join()'),'answered,both,mark,blank,blank,unseen');
act('go:20');for(let k of '260')act('key:'+k);act('next');
assert.equal(run('run.items[20].saved'),'260');
act('pause');let ms=run('run.used');now+=3600000;act('home');act('resume:0');assert.equal(run('run.used'),ms);assert.equal(run('viewState'),'exam');
act('sub:1');act('go:37');select('D');act('mark');
act('all');assert.doesNotMatch(dialog.innerHTML,/option correct|class="ok"|Solution|Steps|Accepted |Dropped/);
act('close');act('sub:2');act('go:55');assert.equal(root.innerHTML.split('<img ').length,6);
act('go:74');handlers.input({target:{id:'number',value:'375'}});act('next');assert.match(dialog.innerHTML,/Confirm submission/);act('finish');
assert.equal(run('run.total'),23);assert.equal(run('score(p,run).rows.filter(x=>x.slow).length'),1);
assert.equal(run('score(p,run).wrong'),1);
assert.equal(run('score(p,run).skipped'),68);
act('filter:wrong');assert.match(root.innerHTML,/Attempt report/);assert.match(elements['#review'].innerHTML,/sinusoid/);
assert.equal(run('historyList.length'),1);
const backup=run('JSON.stringify({version:1,attempts:historyList})');db.clear();run('memory={}');act('home');
(async()=>{
await elements['#upload'].onchange({target:{files:[{text:async()=>backup}]}});
assert.equal(run('historyList.length'),1);
act('start:0');now+=11000000;run('tick()');assert.equal(run('run.total'),8);assert.equal(run('run.auto'),true);assert.equal(run('run.used'),10800000);act('home');act('start:0');
for(let i=0;i<75;i++){
 const q=run('current()');assert.ok(q.text&&q.chapter&&q.concept&&q.steps.length>=3);
 assert.equal(q.options.length,i%25<20?4:0);
 assert.doesNotMatch(root.innerHTML,/\{pic\}|undefined|\{table\}|\{matrix\}|\^\{|_\{/);
 if(!q.dropped){
 if(q.options.length)select(q.answer[0]);
 else handlers.input({target:{id:'number',value:q.answer[0]}})
 }
 act('next');
}
act('finish');assert.equal(run('run.total'),300);assert.equal(run('score(p,run).correct'),73);
act('home');act('start:0');select('A');act('next');act('previous');act('clear');assert.equal(run('item().saved'),'');
act('go:37');for (let key of 'ABCD'){select(key);act('next');assert.equal(run('score(p,run).rows[37].marks'),key==='C'?-1:4);act('previous')}
act('pause');act('home');
run('window.scans["212q1"]=true');act('start:1');assert.equal(run('run.index'),0);act('pause');act('home');act('resume:0');assert.equal(run('run.index'),37);
console.log('PASS: 75 rendered questions, all five states, unsaved and cleared responses, incorrect/marked/slow, palette, timer, pause, persistence, backup restore, timeout, dropped and multi-key MCQs, 300/300, second paper isolation');

act('pause');act('home');
assert.equal(run('papers.length'),18);assert.equal(run('Object.keys(window.formulas).length'),86);
assert.equal(run('papers.flatMap(x=>x.questions).filter(q=>q.dropped).length'),10);
assert.equal(document.documentElement.className,'dark');act('theme');assert.equal(document.documentElement.className,'light');act('theme');
for(let index=1;index<18;index++){
 const pp=run(`papers[${index}]`);
 const filename='scans'+pp.code+'.js';assert.equal(pp.questions.length,75);
 document.head={appendChild(el){assert.ok([filename,'fixed'+pp.code+'.js'].includes(el.src));run(fs.readFileSync(el.src,'utf8'));el.onload()}};
 run(`delete window.scans["${pp.code}q1"];localStorage.removeItem(storeKey+activeKey(papers[${index}]))`);
 await run(`launch(${index})`);
 const fixed=env.window.testroomFixes[pp.code];
 assert.ok(Object.keys(fixed).length);
 for(const [id,src] of Object.entries(fixed)){
  assert.ok(pp.questions.some(q=>q.scan===id),id);
  assert.ok(env.window.scans[id]===src,id);
 }
 assert.equal(run('viewState'),'exam');
 act('all');assert.doesNotMatch(dialog.innerHTML,/option correct|class="ok"|Solution|Steps|Accepted |Dropped|data-scan="\d{3}s/);act('close');
 for(let j=0;j<75;j++){
 const q=pp.questions[j];assert.equal(run('run.index'),j);
 assert.equal(q.options.length,j%25<20?4:0);assert.ok(env.window.formulas[q.topic]);
 for(const key of [q.scan,q.solutionScan].filter(Boolean)){
 const img=Buffer.from(env.window.scans[key].split(',')[1],'base64');
 assert.equal(img.toString('ascii',8,12),'WEBP');assert.equal(img.readUInt32LE(4)+8,img.length);
 }
 assert.ok(q.solutionScan||q.steps.length>=3||q.dropped);assert.ok(q.scan||q.options.every(Boolean));
 if(q.scan)assert.ok(root.innerHTML.includes('data-scan="'+q.scan+'"'));
 if(!q.dropped){
 if(q.options.length)select(q.answer.at(-1));else handlers.input({target:{id:'number',value:q.answer.at(-1)}})
 }
 now+=2000;act('next');
 }
 act('finish');assert.equal(run('run.total'),300);
 assert.equal(run('run.used'),150000);act('home');
}
for(const [code,n,values] of Object.entries({
 '422':[50,{'15':4,'60':4,'30':-1}], '441':[36,{'':4,'B':4}], '451':[25,{'':0,'0':4,'12':4,'-1':-1}],
 '452':[57,{B:4,C:-1}], '462':[45,{A:4,C:4,B:-1}], '482':[64,{C:4,B:-1}]
}).map(([c,[n,v]])=>[c,n,v])){
 for(const [saved,expected] of Object.entries(values)){
 const actual=run(`score({questions:[papers.find(x=>x.code==='${code}').questions[${n-1}]]},{items:[{saved:${JSON.stringify(saved)},ms:0}]}).total`);
 assert.equal(actual,expected);
 }
}
act('tab:revision');assert.match(elements['#revision'].innerHTML,/Errors · 1/);act('rev:formula');
assert.match(elements['#revision'].innerHTML,/Formulas · 86/);
const rules=run("Object.values(window.formulas).map(f=>format(f.formula.replaceAll(' • ','~'))).join('')");
assert.equal((rules.match(/class="fr"/g)||[]).length,170);
assert.ok(rules.includes('<span>Σfx</span><span>Σf</span>'));
assert.doesNotMatch(rules.replace(/<[^>]+>/g,''),/[⟦⟧¦/]/);
assert.match(elements['#revision'].innerHTML,/class="fr"/);
const disc=run("stem(papers.find(x=>x.code==='281').questions[32])");
assert.ok(disc.includes('data:image/jpeg')&&disc.includes('rad s⁻²')&&!disc.includes('{pic}'));
console.log('PASS: replacement scans applied, question diagram and 170 fractions across 86 topics');
handlers.input({target:{id:'find',value:'Young'}});assert.match(elements['#revision'].innerHTML,/Young/i);
handlers.input({target:{id:'find',value:''}});act('rev:concepts');
const cmd=elements['#revision'].innerHTML.match(/data-act="(study:[^"]+)"/)[1];
act(cmd);assert.equal(run('viewState'),'report');act('tab:history');
assert.equal(run('historyList.length'),20);
console.log('PASS: 18 complete papers, 1350 slots, WebP headers, score keys, topic index, revision drilldown and theme switching.');
const remote=new Map();env.remote=remote;
run(`client={from(table){return {
 select(){return this},eq(k,id){this.id=id;return this},order(){return this},
 async range(a,b){return {data:[...remote.values()].filter(x=>x.user_id===this.id).slice(a,b+1)}},
 async upsert(rows){for(const row of rows)remote.set(row.user_id+row.attempt_id,row);return {}}
}}}`);
const login=async id=>{run('changeUser("SIGNED_IN",{user:{id:"'+id+'"}})');await run('syncJob?.promise')};
await login('test1');assert.equal(run('historyList.length'),0);assert.equal(remote.size,0);
act('copyguest');await run('syncJob?.promise');assert.equal(remote.size,20);
await login('test2');assert.equal(run('historyList.length'),0);
run('changeUser("SIGNED_OUT",null)');assert.equal(run('historyList.length'),20);
db.clear();await login('test1');assert.equal(run('historyList.length'),20);assert.equal(remote.size,20);
console.log('PASS: simulated sync, explicit guest migration, account isolation, clean local storage restore and deduplication.');

})().catch(e=>{console.error(e);process.exit(1)})
