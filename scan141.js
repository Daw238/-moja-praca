/* ScanCore Precision: local third model; first-scan consensus, review only. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan129'):root.Scan129,req?require('./scan138'):root.Scan138,req?require('./scan140'):root.Scan140);if(req)module.exports=api;else root.Scan141=api})(typeof window==='undefined'?globalThis:window,(N,C,F)=>{
'use strict';
let layers=null;
function load(data){
 if(layers)return true;if(!Array.isArray(data)||data.length!==3)return false;const dims=[[359,144],[144,72],[72,11]];
 try{
  const decode=(s,n,scale)=>{const a=atob(s);if(a.length!==n)throw Error('model size');return Float32Array.from(a,c=>{const v=c.charCodeAt(0);return(v>127?v-256:v)*scale})};
  layers=data.map((l,i)=>{const [rows,cols]=dims[i];if(l.rows!==rows||l.cols!==cols||!Number.isFinite(l.scale)||l.scale<=0)throw Error('model dimensions');return{rows,cols,w:decode(l.w,rows*cols,l.scale),b:decode(l.b,cols,l.scale)}});return true
 }catch{layers=null;return false}
}
function glyph(m,c){const f=N.features(m,c);if(!f||!layers)return null;let x=new Float32Array(359);x.set(f.subarray(0,320));for(let y=0;y<20;y++)for(let j=0;j<16;j++){let v=f[y*16+j];x[320+y]+=v/16;x[340+j]+=v/20}x[356]=f[320];x[357]=Math.min(c.h,40)/40;x[358]=Math.min(c.w,40)/40;
 for(let k=0;k<layers.length;k++){let l=layers[k],out=l.b.slice();for(let i=0;i<l.rows;i++){let v=x[i];if(!v)continue;for(let j=0;j<l.cols;j++)out[j]+=v*l.w[i*l.cols+j]}if(k<layers.length-1)for(let j=0;j<l.cols;j++)out[j]=Math.max(0,out[j]);x=out}
 let v=Math.max(...x),p=Array.from(x,n=>Math.exp(n-v)),sum=p.reduce((a,b)=>a+b,0);return p.map(n=>n/sum)
}
function protectedCell(base){const b=base.value;return !['start','unknown'].includes(b.kind)||b.annotation||b.blank||base.ml?.annotation||base.ml?.kind==='work'||base.options?.length>1}
const valid=v=>v&&Number.isInteger(v.minute)&&v.minute>=0&&v.minute<1440;
const margin=a=>a[0]?a[0].score-(a[1]?.score||0):0;
function fuse(base,oldRanks,newRanks){
 if(protectedCell(base))return base;
 const b=base.value,old=base.options?.[0]||[],n=newRanks[0],o=oldRanks[0];
 if(!valid(n))return base;const known=old.some(x=>x.minute===n.minute)||b.a===n.minute;
 // The legacy model, the trained mixture and an existing review choice must
 // agree before promoting an unknown cell. Never overwrite an existing time.
 if(b.kind==='unknown'&&known&&valid(o)&&o.minute===n.minute&&o.support>=3&&o.top>=3&&o.topConfidence>=.50&&margin(oldRanks)>=.7&&n.support>=4&&n.top>=4&&n.topConfidence>=.74&&margin(newRanks)>=.7){
  return {...base,value:{...b,kind:'start',a:n.minute,source:'fusion-trained',fusionPrefill:true,trainedPrefill:true},ml:null,options:base.options||[]}
 }
 // No auto-selection. A new review choice needs four separate image views and
 // a strong winning reading. Keep existing alternatives (also on known starts).
 if(!known&&n.support>=4&&n.top>=3&&n.topConfidence>=.65&&margin(newRanks)>=.15)return {...base,options:[[...old,{minute:n.minute,fusion:true,trained:true,support:n.support}]]};
 return base
}
function read(raw,learned=[],base=C.read(raw,learned)){
 if(!layers||!raw?.data||raw.width*raw.height>250000||protectedCell(base))return F.read(raw,learned,base);
 // Reuse masks and component groups to keep cost bounded. Only uncertain/starting
 // cells are eligible; previously protected results bypass the third model.
 const prepared=F.masks(raw).map(F.groups);
 const oldRanks=F.candidates(raw,learned,base,true,null,prepared);
 const previous=F.fuse(base,oldRanks);
 if(previous.value.fusionPrefill)return previous;
 const newRanks=F.candidates(raw,learned,base,true,glyph,prepared);
 return fuse(previous,oldRanks,newRanks)
}
return {load,glyph,fuse,read,ready:()=>!!layers};
});
