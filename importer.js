
'use strict';
const Importer=(()=>{
const maxMB=25;
let pdfModule;
async function openPDF(file){
 if(!file||file.size>maxMB*1048576)throw Error('Choose a PDF up to 25 MB.');
 pdfModule??=await import('./pdf.min.mjs');
 pdfModule.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.mjs',document.baseURI).href;
 const doc=await pdfModule.getDocument({data:new Uint8Array(await file.arrayBuffer()),isEvalSupported:false,maxImageSize:36000000,enableXfa:false}).promise;
 if(doc.numPages>100){await doc.destroy();throw Error('Split this document into files of at most 100 pages.')}
 return doc
}
async function draw(doc,n,scale=2.35){
 const pg=await doc.getPage(n+1);
 const base=pg.getViewport({scale:1});
 scale=Math.min(scale,2500/Math.max(base.width,base.height));
 const vp=pg.getViewport({scale});
 const canvas=document.createElement('canvas');
 canvas.width=Math.ceil(vp.width);canvas.height=Math.ceil(vp.height);
 const ctx=canvas.getContext('2d',{willReadFrequently:true});
 await pg.render({canvas,canvasContext:ctx,viewport:vp,annotationMode:0,background:'white'}).promise;
 return {canvas,scale}
}
async function worker(){
 if(!window.Tesseract)await new Promise((resolve,reject)=>{
 const tag=document.createElement('script');tag.src='tesseract.min.js';tag.onload=resolve;tag.onerror=()=>reject(Error('Missing OCR files.'));document.head.append(tag)
 });
 const url=f=>new URL(f,document.baseURI).href;
 const w=await Tesseract.createWorker('eng',1,{workerPath:url('worker.min.js'),corePath:url('tesseract-core-lstm.wasm.js'),langPath:url('.'),workerBlobURL:false});
 await w.setParameters({tessedit_pageseg_mode:'11'});
 return w
}
async function pages(doc,mode,status){
 let w;const list=[];
 try{
 for(let i=0;i<doc.numPages;i++){
 status(`Reading page ${i+1} of ${doc.numPages}`,i/doc.numPages);
 const pg=await doc.getPage(i+1),v=pg.getViewport({scale:1});
 const data=await pg.getTextContent();
 let items=data.items.filter(t=>t.str.trim()).map(t=>{
 const [x,y]=v.convertToViewportPoint(t.transform[4],t.transform[5]);
 return {x,y,w:t.width,h:t.height||10,s:t.str}
 });
 const text=items.map(t=>t.s).join(' ');
 const ocr=mode==='ocr'||mode!=='text'&&text.replace(/\s/g,'').length<30&&!/(?:^|\s)(?:q\s*)?1\s*[.)]/i.test(text);
 if(ocr){
 status(`Reading scan ${i+1} of ${doc.numPages} with on-device OCR…`,i/doc.numPages);
 w??=await worker();
 const {canvas,scale}=await draw(doc,i,2.6);
 const {data}=await w.recognize(canvas,{}, {blocks:true,text:true});
 items=[];
 for(const b of data.blocks||[])for(const para of b.paragraphs)for(const line of para.lines){
 const {x0,y0,x1,y1}=line.bbox;
 items.push({x:x0/scale,y:y1/scale,h:(y1-y0)/scale,w:(x1-x0)/scale,s:line.text.trim()})
 }
 canvas.width=0
 }
 list.push({items,width:v.width,height:v.height,ocr});pg.cleanup()
 }
 return list
 }finally{if(w)await w.terminate()}
}
async function readKey(file,mode,status){
 if(!file)return {};
 const doc=await openPDF(file);
 try{
 const data=await pages(doc,mode,status);
 return PaperEngine.keyMap(data.flatMap(p=>PaperEngine.lines(p.items)))
 }finally{await doc.destroy()}
}
function crop(render,box,trim=true){
 const {canvas,scale}=render;
 const a=document.createElement('canvas');
 a.width=Math.max(1,Math.ceil(box.w*scale));a.height=Math.max(1,Math.ceil(box.h*scale));
 const c=a.getContext('2d',{willReadFrequently:true});c.fillStyle='#fff';c.fillRect(0,0,a.width,a.height);
 c.drawImage(canvas,-Math.floor(box.x*scale),-Math.floor(box.y*scale));
 if(!trim)return a;
 const {data}=c.getImageData(0,0,a.width,a.height);
 let top=a.height,last=0;
 for(let y=0;y<a.height;y++){
 let hits=0;
 for(let x=1;x<a.width-1;x++){
 const k=4*(y*a.width+x);
 if(data[k]+data[k+1]+data[k+2]<610&&++hits>=7){top=Math.min(top,y);last=y;break}
 }
 }
 if(last-top<3)return null;
 const clipped=document.createElement('canvas');clipped.width=a.width;clipped.height=last-top+1;
 clipped.getContext('2d').drawImage(a,0,-top);a.width=0;return clipped
}
function join(chunks){
 const parts=chunks.filter(Boolean);
 if(!parts.length)return '';
 const c=document.createElement('canvas');
 c.width=Math.max(...parts.map(a=>a.width))+16;c.height=parts.reduce((y,a)=>y+a.height+12,4);
 if(c.height>12000||c.width*c.height>12500000)throw Error('A question spans too many pages. Try a different column setting or split the PDF.');
 const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,c.width,c.height);
 let y=6;for(const a of parts){g.drawImage(a,8,y);y+=a.height+12;a.width=0}
 const result=c.toDataURL('image/webp',.86);c.width=0;return result
}
function guess(text,subject){
 const words=text.toLowerCase().match(/[a-z]{4,}/g)||[];
 const hits=Object.entries(window.formulas).filter(([,f])=>!subject||f.subject===subject).map(([id,f])=>{
 const name=(f.chapter+' '+f.concept).toLowerCase();
 const weight=Array.from(new Set(words.filter(w=>!['from','time','find','given','then','value','when','which','following','with','correct','statement','that','this','they','about','over','under'].includes(w)))).reduce((v,w)=>v+(name.includes(w)?w.length:0),0);
 return [id,weight]
 }).sort((a,b)=>b[1]-a[1]);return hits[0]?.[1]>=6?hits[0][0]:''
}
async function extract(doc,settings,status){
 const data=await pages(doc,settings.mode,(s,t)=>status(s,t*.34));
 const {qs,dual,es}=PaperEngine.detect(data,settings.layout);
 if(qs.length>150)throw Error('More than 150 questions found. Check the column setting or split the file.');
 const result=[];
 let last=-1,render;
 const order=settings.order==='auto'?(es?'MPC':''):settings.order;
 const map={P:'Physics',C:'Chemistry',M:'Mathematics'};
 const assets=async boxes=>{
 const parts=[];
 for(const b of boxes){
 if(b.page!==last){if(render)render.canvas.width=0;last=b.page;render=await draw(doc,last)}
 parts.push(crop(render,b))
 }
 return join(parts)
 };
 let bytes=0;
 for(const [i,q] of qs.entries()){
 status(`Preparing question ${i+1} of ${qs.length}`,.34+.65*i/qs.length);
 const image=await assets(q.boxes),solution=await assets(q.solutions);
 bytes+=image.length+solution.length;
 if(bytes>15*1024*1024)throw Error('Generated paper exceeds 15 MB. Split the source into shorter tests.');
 const subject=(order.length===3?map[order[Math.floor((q.n-1)/25)]]:map[order])||q.subject||'';
 const topic=guess(q.text,subject);
 result.push({n:q.n,mc:q.mc,k:q.k,body:'',image,solution,subject:subject||window.formulas[topic]?.subject||'General',topic,
 chapter:'',concept:'',steps:'',page:q.boxes[0]?.page||0,flag:[q.warning,q.ocr?'OCR':null,q.mc&&q.opts!==4?'Check four choices':null].filter(Boolean).join(' · '),ai:false})
 }
 if(render)render.canvas.width=0;
 return {list:result,dual,count:data.length}
}
return {openPDF,extract,readKey,draw,crop,join}
})();

