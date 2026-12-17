const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const elements={},handlers={},db=new Map(),document={querySelector(s){
 return elements[s]??=( {style:{setProperty(){}},close(){this.open=false},showModal(){this.open=true},scrollIntoView(){},classList:{toggle(){}},click(){},textContent:'',innerHTML:''})
},querySelectorAll(){return []},addEventListener(name,f){handlers[name]=f},createElement(){return {click(){}}},documentElement:{}};
let now=1711111111111;
const env={window:{papers:[],addEventListener(){}},Date:class extends Date {static now(){return now}},console,document,scrollTo(){},ResizeObserver:class {observe(){}disconnect(){}},setInterval(){},setTimeout(){},clearTimeout(){},localStorage:{get length(){return db.size},key(i){return Array.from(db.keys())[i]},getItem(k){return db.get(k)??null},setItem(k,v){db.set(k,v)},removeItem(k){db.delete(k)}},Blob,URL};
const ctx=vm.createContext(env),run=s=>vm.runInContext(s,ctx);
for(const f of ['jan23.js','app.js'])run(fs.readFileSync(f,'utf8'));
function act(act){handlers.click({target:{closest:()=>({dataset:{act}})}})}
function select(value){handlers.input({target:{name:'answer',value}})}
const root=elements['#app'],dialog=elements['#modal'];
assert.match(root.innerHTML,/Start exam/);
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
run('papers.push({...papers[0],id:"another",title:"New exam"})');act('start:1');assert.equal(run('run.index'),0);act('pause');act('home');act('resume:0');assert.equal(run('run.index'),37);
console.log('PASS: 75 rendered questions, all five states, unsaved and cleared responses, incorrect/marked/slow, palette, timer, pause, persistence, backup restore, timeout, dropped and multi-key MCQs, 300/300, second paper isolation');
})().catch(e=>{console.error(e);process.exit(1)})
