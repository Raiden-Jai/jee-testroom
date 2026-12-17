
'use strict';
const PaperEngine=(()=>{
const norm=s=>String(s??'').replace(/[\u200b\u00ad]/g,'').replace(/[−–]/g,'-').replace(/\s+/g,' ').trim();
function lines(items){
 const rows=[];
 for(const a of [...items].sort((a,b)=>a.y-b.y||a.x-b.x)){
 const last=rows.at(-1);
 if(!last||a.y-last.y>Math.max(2.8,a.h*.28))rows.push({y:a.y,parts:[a]});
 else last.parts.push(a)
 }
 return rows.map(r=>{
 const sorted=r.parts.sort((a,b)=>a.x-b.x);
 return {x:sorted[0].x,y:r.y,h:Math.max(5,sorted[0].h),s:norm(sorted.map(a=>a.s).join(' ')),parts:sorted}
 })
}
const valuePattern=/^(?:[A-D](?:\s*[,/]\s*[A-D]){0,3}|-?\d{1,14}|DROP(?:PED)?|BONUS)$/i;
function key(s){
 s=norm(s).toUpperCase().replace(/^\(([A-D]|\d+)\)$/,'$1');
 if(!valuePattern.test(s))return '';
 return /DROP|BONUS/.test(s)?'DROP':s.replace(/[ /,]+/g,',')
}
function keyMap(source){
 const rows=Array.isArray(source)?source:String(source).split(/\n/);
 const answers={},conflicts=new Set();
 function add(n,a){n=Number(n);a=key(a);if(!a||n<1||n>999)return;if(answers[n]&&answers[n]!==a)conflicts.add(n);answers[n]=a}
 let numbers=[];
 for(const row of rows){
 const s=norm(row.s??row).replace(/([A-D])\s*,\s*(?=\d+\s*[.:)])/gi,'$1 ');
 if(/^(?:q(?:ue(?:stions?)?)?\.?\s*(?:no\.?)?\s*[:.-]?\s*)?\d+(?:\s+\d+){2,}$/i.test(s)){
 numbers=s.match(/\d+/g);continue
 }
 if(numbers.length){
 const vals=s.replace(/^(?:ans(?:wer)?s?|key)\s*[.:-]?\s*/i,'').split(/\s+/);
 if(vals.length===numbers.length&&vals.every(v=>key(v))){
 numbers.forEach((n,i)=>add(n,vals[i]));numbers=[];continue
 }
 numbers=[]
 }
 for(const m of s.matchAll(/(?:^|[\s,;|])(?:Q(?:uestion)?\.?\s*)?(\d{1,3})(?:\s*[.:)=–-]\s*|\s+)\(?([A-D]|-?\d{1,14}|dropped|drop|bonus)\)?(?=$|[\s,;|])/gi))add(m[1],m[2])
 }
 for(const n of conflicts)delete answers[n];
 return answers
}
const startRX=/^(?:(?:question|ques|que|q)\s*(?:no\.?)?[\s.:#-]*)?(\d{1,3})\s*(?:[.):]|-(?=\s))(?=\s|[A-Za-z(\[\\]|$)/i;
const marker=s=>startRX.exec(s)||/^(?:q|question)\s*(\d{1,3})(?:\s+|$)/i.exec(s);
const answerRX=/^(?:correct\s+(?:option|answer)|ans(?:wer)?\.?)\s*[:=.-]?\s*\(?([A-D](?:\s*[,/]\s*[A-D]){0,3}|-?\d+(?:\.\d+)?|dropped|bonus)\)?(?=$|[\s.])/i;
const label=s=>/^(?:section\s*[-:A-B]+\s*)?(mathematics|maths|physics|chemistry)\b(?:\s*(?:section|part)\b.*)?\s*$/i.exec(s)?.[1];
function detect(pages,layout='auto'){
 const es=pages.some(pg=>pg.items.some(t=>/admin\.esaral\.com|^eSaral$/i.test(t.s)));
 const suspects=pages.flatMap(pg=>pg.items.filter((a,i)=>marker(a.s)||(/^\d{1,3}$/.test(a.s)&&pg.items[i+1]?.s==='.')).map(a=>a.x/pg.width));
 const left=suspects.filter(x=>x<.21),right=suspects.filter(x=>x>.50&&x<.67);
 const dual=layout==='two'||layout==='auto'&&(es||left.length&&right.length>=Math.max(1,left.length*.25));
 const cut=dual&&es&&right.length?Math.min(...right)-.014:.50;
 const blocks=[],keyRows=[];let ended=false;
 for(let page=0;page<pages.length;page++){
 const pg=pages[page],w=pg.width,h=pg.height;
 const title=pg.items.find(a=>/\banswer\s+key\b/i.test(a.s)&&!/^(?:refer|see)\b/i.test(a.s));
 const stop=title?title.y-title.h*1.2:h;
 const all=pg.items.filter(a=>a.s&&a.y>0&&a.y<h);
 if(title||ended)keyRows.push(...lines(all.filter(a=>ended||a.y>=stop)));
 if(ended)continue;
 const top=es?(page===0?88:Math.min(h*.075,59)):0,bottom=Math.min(stop,es?h-28:h);
 for(const [l,r] of dual?[[es?28:0,w*cut],[w*cut,w]]:[[0,w]]){
 const rows=lines(all.filter(t=>t.x>=l-.25&&t.x<r-.25&&t.y>top&&t.y<bottom));
 if(bottom<=top)continue;
 blocks.push({page,l,r,top,bottom,rows,ocr:!!pg.ocr})
 }
 if(title)ended=true
 }
 const cuts=[];let active='',first=0;
 for(const [b,block] of blocks.entries()){
 const {rows,l,r}=block;
 for(const row of rows){
 const {s,x,y,h}=row;
 if(label(s)){active=label(s);if(/math/i.test(active))active='Mathematics';else active=active[0].toUpperCase()+active.slice(1).toLowerCase();continue}
 const m=marker(s),answer=answerRX.exec(s);
 const loc={b,y:Math.max(block.top,y-h*1.17),row};
 if(m&&+m[1]&&x-l<=(es?12:(r-l)*.28)){
 if(es&&Math.abs(x-l-(l===28?3.5:8.4))>2.8)continue;
 const prev=cuts.findLast(a=>a.n);
 if(!es&&prev&&+m[1]!==1&&+m[1]<prev.n&&x>prev.row.x+8)continue;
 cuts.push({...loc,n:+m[1],subject:active});
 }else if(answer||/^(?:solution|soln?|explanation)\s*[.:\-]/i.test(s)){
 const tail=cuts.at(-1);
 if(tail?.n)cuts.push({...loc,answer:key(answer?.[1]),raw:answer?.[1],option:/correct\s+option/i.test(s)});
 else if(tail&&answer&&!tail.answer)tail.answer=key(answer[1])
 }
 }
 }
 function ranges(a,z){
 const out=[];
 for(let b=a.b;b<blocks.length&&(!z||b<=z.b);b++){
 const {l,r,top,bottom,page,rows,ocr}=blocks[b],y=b===a.b?a.y:top,end=b===z?.b?z.y:bottom;
 if(end-y<4)continue;
 const text=rows.filter(t=>t.y>=y&&t.y<end).map(t=>t.s).join('\n');
 out.push({page,x:l,y,w:r-l,h:end-y,text,ocr})
 }
 return out
 }
 const qs=[],keys=keyMap(keyRows);
 for(let i=0;i<cuts.length;i++){
 const a=cuts[i];if(!a.n)continue;
 const next=cuts[i+1],sol=next&&!next.n?next:null;
 const boxes=ranges(a,next),solutions=sol?ranges(sol,cuts[i+2]):[],text=boxes.map(x=>x.text).join('\n');
 if(/placeholder solution|the jm correct option id|place the correct option here/i.test(text))throw Error('This file contains question placeholders. Choose a copy with real questions.');
 const opts=[...'ABCD'].filter(x=>new RegExp('(?:^|\\s)\\(?'+x+'[).:]','im').test(text)).length;
 const nums=[...'1234'].every(n=>text.includes('('+n+')'));
 let k=sol?.answer||keys[a.n]||'';
 const mc=opts>=2||nums||!!sol?.option||/^[A-D](?:,|$)/.test(k);
 if(mc&&/^[1-4]$/.test(k))k='ABCD'[+k-1];
 qs.push({n:a.n,subject:a.subject,boxes,solutions,text,mc,k,opts:nums?4:opts,ocr:boxes.some(x=>x.ocr),
  warning:sol?.raw&&!sol.answer?'Check printed answer':sol?.answer&&keys[a.n]&&sol.answer!==keys[a.n]?'Printed keys disagree':''})
 }
 return {qs,dual,es}
}
return {lines,keyMap,key,detect}
})();
if(typeof module!=='undefined')module.exports=PaperEngine;

