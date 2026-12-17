
'use strict';
const Vault=(()=>{
const table='testroom_papers';
let dbPromise,cache=new Map(),downloads=new Map(),loaded=false;
function open(){
 return dbPromise??=new Promise((resolve,reject)=>{
 const req=indexedDB.open('testroom-personal-v3',1);
 req.onupgradeneeded=()=>{for(const s of ['papers','media'])req.result.createObjectStore(s)};
 req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error)
 })
}
async function tx(name,write,action){
 const db=await open();
 return new Promise((resolve,reject)=>{
 const t=db.transaction(name,write?'readwrite':'readonly'),r=action(t.objectStore(name));
 t.oncomplete=()=>resolve(r?.result);t.onabort=()=>reject(t.error);t.onerror=()=>reject(t.error)
 })
}
const prefix=()=> (user?.id||'guest')+':';
const local=(id,data)=>tx('papers',true,s=>s.put(data,id));
const getMedia=id=>tx('media',false,s=>s.get(id));
const putMedia=(id,arr)=>tx('media',true,s=>s.put(arr,id));
const compact=(s,n=120)=>typeof s==='string'?s.trim().slice(0,n):'';
function clean(m){
 if(!/^own-[0-9a-f-]{36}$/.test(m?.id)||!Array.isArray(m.questions)||!m.questions.length||m.questions.length>150||!compact(m.title))throw Error('Invalid paper data.');
 const integer=(n,min,max)=>{if(!Number.isInteger(n)||n<min||n>max)throw Error('Check duration or marks.');return n};
 const questions=m.questions.map((q,i)=>{
 const opts=q.options?.length;
 const k=q.dropped?'DROP':PaperEngine.key(q.answer?.join(','));
 if(![0,4].includes(opts)||!Array.isArray(q.answer)||!Array.isArray(q.steps)||q.answer.length&&!k||k&&k!=='DROP'&&(opts?!/^[A-D](,[A-D])*$/.test(k):!/^[-]?\d+$/.test(k)))throw Error(`Invalid answer for Q${i+1}.`);
 const topic=Object.hasOwn(window.formulas,q.topic)?q.topic:'';
 const text=compact(q.text,4000);
 if(!text&&!q.img)throw Error('Missing question '+(i+1));
 return {slot:i,personal:true,text,img:!!q.img,sol:!!q.sol,ai:!!q.ai,dropped:!!q.dropped,options:opts?['','','','']:[],answer:k&&k!=='DROP'?k.split(','):[],topic,
 subject:compact(q.subject,40)||'General',chapter:compact(q.chapter)||'Other',concept:compact(q.concept)||'Question '+(i+1),steps:q.steps.slice(0,18).map(s=>compact(s,2000)).filter(Boolean)}
 });
 return {personal:true,id:m.id,title:compact(m.title),subtitle:'My paper',minutes:integer(m.minutes,1,600),plus:integer(m.plus,1,20),minus:integer(m.minus,0,20),questions}
}
function validMedia(m,arr){
 const valid=s=>typeof s==='string'&&(!s||/^data:image\/(?:webp|png|jpeg);base64,[a-z0-9+/]+=*$/i.test(s));
 if(!Array.isArray(arr)||arr.length!==m.questions.length||arr.some((pair,i)=>!Array.isArray(pair)||pair.length!==2||!pair.every(valid)||!!pair[0]!==m.questions[i].img||!!pair[1]!==m.questions[i].sol)||JSON.stringify(arr).length>16*1048576)throw Error('Images are missing, invalid or over 16 MB.');
 return arr
}
function attach(m,status,version=1){
 const existing=papers.find(pp=>pp.id===m.id);
 if(existing&&!existing.personal)throw Error('This paper ID is already used.');
 const obj=existing||{};
 Object.assign(obj,m,{status,version});
 if(!existing)papers.push(obj);
 return obj
}
function reset(){
 loaded=false;cache=new Map();downloads=new Map();
 for(let i=papers.length-1;i>=0;i--)if(papers[i].personal)papers.splice(i,1)
}
async function sync(){
 const epoch=accountEpoch,pre=prefix(),uid=user?.id;
 if(!loaded){
 let rows=[];
 try{rows=await tx('papers',false,s=>s.getAll(IDBKeyRange.bound(pre,pre+'\uffff')))}catch{}
 if(epoch!==accountEpoch)return;
 for(const row of rows)try{if(!papers.some(x=>x.id===row.meta.id))attach(clean(row.meta),row.status,row.version)}catch{}
 loaded=true
 }
 if(!uid||!client)return;
 try{
 const {data,error}=await client.from(table).select('paper_id,meta,version').eq('user_id',uid);
 if(error||epoch!==accountEpoch)return;
 for(const row of data){
 if(epoch!==accountEpoch)return;
 try{
 const m=clean(row.meta);
 if(m.id!==row.paper_id)continue;
 const pp=papers.find(x=>x.id===m.id);
 if(pp&&pp.status!=='cloud')continue;
 if(!pp||pp.version<row.version){
 attach(m,'cloud',row.version);
 await local(pre+m.id,{meta:m,status:'cloud',version:row.version}).catch(()=>{})
 }
 }catch{}
 }
 }catch{}
}
async function load(pp){
 if(cache.has(pp.id))return cache.get(pp.id);
 if(downloads.has(pp.id))return downloads.get(pp.id);
 const epoch=accountEpoch,pre=prefix(),uid=user?.id;
 const job=(async()=>{
 let data=await getMedia(pre+pp.id).catch(()=>null);
 if(!data&&uid&&epoch===accountEpoch){
 const result=await client.from(table).select('assets').eq('user_id',uid).eq('paper_id',pp.id).single();
 if(result.error)throw Error('Connect to the internet to download this paper.');
 data=result.data.assets;
 validMedia(pp,data);await putMedia(pre+pp.id,data).catch(()=>{})
 }
 if(epoch!==accountEpoch)throw Error('Account changed.');
 validMedia(pp,data);cache.set(pp.id,data);return data
 })();
 downloads.set(pp.id,job);
 try{return await job}finally{downloads.delete(pp.id)}
}
async function save(raw,assets,previous){
 const m=clean(raw),epoch=accountEpoch,uid=user?.id,pre=prefix();
 validMedia(m,assets);
 if(JSON.stringify(m).length>470000)throw Error('Too much text. Shorten explanations or split the paper.');
 let version=previous?.version||1,status='device',saved=false,reason='';
 if(uid){
 try{
 const q=client.from(table);
 const update=previous?.status==='cloud';
 const result=await (update?q.update({meta:m,version:version+1}).eq('user_id',uid).eq('paper_id',m.id).eq('version',version):q.insert({user_id:uid,paper_id:m.id,meta:m,assets})).select('version').single();
 if(result.error)throw result.error;
 version=result.data.version;status='cloud';saved=true
 }catch(e){
 if(previous?.status==='cloud')throw Error('Cloud save failed. Check the connection or reload if another device edited the key. Your original paper is unchanged.');
 reason='Cloud upload unavailable. Check the upload SQL, storage quota and connection. Use “Save to cloud” on the card to retry.'
 }
 }
 if(epoch!==accountEpoch)throw Error('Account changed.');
 try{
 await putMedia(pre+m.id,assets);
 await local(pre+m.id,{meta:m,status,version});saved=true
 }catch{if(!saved)throw Error('Could not save this paper. Allow browser storage or set up cloud uploads.')}
 if(epoch!==accountEpoch)throw Error('Account changed.');
 cache.set(m.id,assets);const pp=attach(m,status,version);
 return {pp,reason}
}
function image(q,sol=false){
 if(!(sol?q.sol:q.img))return '';
 return `<img class="scan personal-img" loading="lazy" data-slot="${q.slot}" data-kind="${sol?1:0}" alt="${sol?'Solution':'Question'} ${q.slot+1}">`
}
async function fill(){
 if(!p?.personal)return;
 const nodes=document.querySelectorAll('img.personal-img:not([src])');if(!nodes.length)return;
 const pp=p;
 try{
 const media=await load(pp);if(pp!==p)return;
 nodes.forEach(n=>n.src=media[+n.dataset.slot][+n.dataset.kind])
 }catch(e){if(pp===p)toast(e.message)}
}
return {reset,sync,save,load,clean,validMedia,image,fill,ready:id=>cache.has(id)}
})();

