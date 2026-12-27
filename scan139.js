/* ScanCore Learning: locally confirmed visual examples, independent grayscale
   views, consensus of distinct examples. Suggestions only; no raw image storage,
   account-specific presets, backend, or time/work/finance writes. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan128'):root.Scan128,req?require('./scan137'):root.Scan137,req?require('./scan138'):root.Scan138);if(req)module.exports=api;else root.Scan139=api})(typeof window==='undefined'?globalThis:window,(S,U,C)=>{
'use strict';
const validMinute=a=>Number.isInteger(a)&&a>=0&&a<1440;
const validGray=d=>d&&Number.isFinite(d.aspect)&&d.aspect>=.45&&d.aspect<=4.5&&Array.isArray(d.p)&&d.p.length>=8&&d.p.length<=384&&d.p.every(k=>Number.isInteger(k)&&k>=0&&k<384);
function encode(d){return {aspect:Math.round(d.aspect*1000)/1000,p:d.pts.map(([x,y])=>Math.round(x*23)+24*Math.round(y*15))}}
function decode(d){return {aspect:d.aspect,pts:d.p.map(k=>[k%24/23,Math.floor(k/24)/15])}}
function masks(raw){const up=C.enlarge(raw);return [U.ink(up,true),U.ink(up,false)]}
function visual(raw){if(!raw)return null;const m=masks(raw);if(m.some(x=>S.cross(C.clean(x)||x)))return null;const d=m.map(C.descriptor);return d.every(Boolean)?d:null}
function learned(old,e){
 old=C.validExamples(old);
 const a=C.learnExamples([],e);if(!a.length)return old;
 const rec=a[0],gray=visual(e.raw),key=JSON.stringify(rec.d);
 const next=gray?{...rec,gray:gray.map(encode)}:rec;
 return [...old.filter(v=>JSON.stringify(v.d)!==key),next].slice(-48)
}
function prototypes(old){
 const out=[],seen=new Set();
 for(const e of C.validExamples(old)){
  if(!Array.isArray(e.gray)||e.gray.length!==2||!e.gray.every(validGray))continue;
  const key=JSON.stringify(e.gray),identity=e.a+':'+key;
  if(seen.has(identity))continue;seen.add(identity);
  out.push({minute:e.a,ds:e.gray.map(decode),key})
 }
 return out
}
function match(d,examples){
 if(!d||d.length!==2||examples.length<2)return null;
 const matches=new Map();
 for(const e of examples){
  // Both independent views must have a nearby exemplar view; same stored
  // example and repeated exact descriptor never count as two confirmations.
  const distances=d.map(a=>Math.min(...e.ds.map(b=>C.distance(a,b))));
  const q=(distances[0]+distances[1])/2;
  if(!Number.isFinite(q)||Math.max(...distances)>.13)continue;
  const r=matches.get(e.minute)||new Map();r.set(e.key,Math.min(q,r.get(e.key)??1));matches.set(e.minute,r)
 }
 const ranks=[...matches].map(([minute,v])=>{const a=[...v.values()].sort((a,b)=>a-b);return {minute,d:a[0],d2:a[1]??1,score:(a[0]+(a[1]??1))/2}}).sort((a,b)=>a.score-b.score);
 const first=ranks[0];if(!first||first.d2>.09||ranks.slice(1).some(r=>r.d<first.d2+.015))return null;
 return {minute:first.minute,context:true,learning:true,support:2}
}
function context(entries,memory=[]){
 const clean=entries.map(e=>{
  if(e.selected||!e.options?.some(l=>l.some(v=>v.learning)))return e;
  const options=e.options.map(l=>l.map(v=>v?.learning?v.prior:v).filter(Boolean));
  return {...e,options:options.some(l=>l.length)?options:[],learningSuggestion:false}
 });
 const base=C.context(clean,memory),examples=prototypes(memory);if(examples.length<2)return base;
 return base.map(e=>{
  if(e.selected||!['unknown','start'].includes(e.kind)||e.annotation||e.blank||e.ml?.annotation||e.ml?.kind==='work'||!e.raw||e.options?.length>1)return e;
  const candidate=match(visual(e.raw),examples);if(!candidate||!validMinute(candidate.minute)||candidate.minute===e.a)return e;
  const old=e.options?.[0]||[],present=old.find(x=>x.minute===candidate.minute);
  // A verified pattern is an extra review choice, never applied or selected.
  return {...e,options:[[{...candidate,...(present?{prior:present}:{})},...old.filter(x=>x.minute!==candidate.minute)].slice(0,5)],learningSuggestion:true}
 })
}
return {learned,context,prototypes,match,visual}
});
