/* ScanCore Verify: four-model evidence and safe abstention. Never writes schedule data. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan129'):root.Scan129,req?require('./scan138'):root.Scan138,req?require('./scan140'):root.Scan140,req?require('./scan141'):root.Scan141);if(req)module.exports=api;else root.Scan142=api})(typeof window==='undefined'?globalThis:window,(N,C,F,P)=>{
'use strict';
let layers=null;
function load(data){
 if(layers)return true;if(!Array.isArray(data)||data.length!==3)return false;const dims=[[759,160],[160,80],[80,11]];
 try{
  const decode=(s,n,scale)=>{const a=atob(s);if(a.length!==n)throw Error('model size');return Float32Array.from(a,c=>{const v=c.charCodeAt(0);return(v>127?v-256:v)*scale})};
  layers=data.map((l,i)=>{const [rows,cols]=dims[i];if(l.rows!==rows||l.cols!==cols||!Number.isFinite(l.scale)||l.scale<=0)throw Error('model dimensions');return{rows,cols,w:decode(l.w,rows*cols,l.scale),b:decode(l.b,cols,l.scale)}});return true
 }catch{layers=null;return false}
}
function features(m,c){
 const f=N.features(m,c);if(!f)return null;let x=new Float32Array(759);x.set(f.subarray(0,320));
 for(let y=0;y<20;y++)for(let j=0;j<16;j++){let v=f[y*16+j];x[320+y]+=v/16;x[340+j]+=v/20}
 x[356]=f[320];x[357]=Math.min(c.h,40)/40;x[358]=Math.min(c.w,40)/40;
 const size=Math.max(c.w,c.h),px=Math.floor((size-c.w)/2),py=Math.floor((size-c.h)/2);if(size*size>60000)return null;
 const square=new Uint8Array(size*size);
 for(const k of c.points){let u=k%m.width-c.l+px,v=Math.floor(k/m.width)-c.t+py;if(u>=0&&u<size&&v>=0&&v<size)square[v*size+u]=1}
 for(let y=0;y<20;y++)for(let j=0;j<20;j++){
  const x0=j*size/20,x1=(j+1)*size/20,y0=y*size/20,y1=(y+1)*size/20;let sum=0;
  for(let yy=Math.floor(y0);yy<Math.ceil(y1);yy++)for(let xx=Math.floor(x0);xx<Math.ceil(x1);xx++)if(xx<size&&yy<size&&square[yy*size+xx])sum+=(Math.min(x1,xx+1)-Math.max(x0,xx))*(Math.min(y1,yy+1)-Math.max(y0,yy));
  x[359+y*20+j]=sum/((x1-x0)*(y1-y0))
 }
 return x
}
function glyph(m,c){let x=features(m,c);if(!x||!layers)return null;
 for(let k=0;k<layers.length;k++){let l=layers[k],out=l.b.slice();for(let i=0;i<l.rows;i++){let v=x[i];if(!v)continue;for(let j=0;j<l.cols;j++)out[j]+=v*l.w[i*l.cols+j]}if(k<layers.length-1)for(let j=0;j<l.cols;j++)out[j]=Math.max(0,out[j]);x=out}
 let v=Math.max(...x),p=Array.from(x,n=>Math.exp(n-v)),sum=p.reduce((a,b)=>a+b,0);return p.map(n=>n/sum)
}
function blend(m,c){const a=P.glyph(m,c),b=glyph(m,c);return a&&b?a.map((v,d)=>v/3+2*b[d]/3):null}
const valid=v=>v&&Number.isInteger(v.minute)&&v.minute>=0&&v.minute<1440;
const margin=a=>valid(a[0])?a[0].score-(a[1]?.score||0):0;
const strong=(a,s,t,c,g)=>valid(a[0])&&a[0].support>=s&&a[0].top>=t&&a[0].topConfidence>=c&&margin(a)>=g;
const agrees=(a,b)=>valid(a[0])&&valid(b[0])&&a[0].minute===b[0].minute;
const protectedCell=base=>!['start','unknown'].includes(base.value.kind)||base.value.annotation||base.value.blank||base.ml?.annotation||base.ml?.kind==='work'||base.options?.length>1;
const supported=(rs,m)=>rs.some(v=>v.minute===m&&v.support>=2);
const add=(opts,v)=>valid(v)&&!opts.some(x=>x.minute===v.minute)?[...opts,{minute:v.minute,fusion:true,verifiedModel:true,support:v.support||0}]:opts;
function verified(previous,minute,opts,changed){
 return {...previous,value:{...previous.value,kind:'start',a:minute,source:'verified-model',fusionPrefill:true,verificationPrefill:true},ml:changed?null:previous.ml,options:opts.length?[opts]:[]}
}
function fuse(previous,base,o,p,n){
 if(protectedCell(base)||protectedCell(previous))return previous;
 let old=previous.options?.[0]||[],v=previous.value,a=v.a;
 const legacy=base.value.kind==='start'&&v.kind==='start'&&!v.fusionPrefill;
 if(legacy){
  const dual=agrees(p,n)&&strong(n,4,4,.75,.6)&&strong(p,4,3,.65,.15);
  const triple=agrees(o,p)&&agrees(p,n)&&strong(o,4,4,.60,.5)&&strong(p,4,4,.65,.5)&&strong(n,4,4,.50,.5);
  // Three agreeing, strong image views may be sufficient if the older ensemble
  // also contains the candidate. A single model or a lone confident view never is.
  const limited=agrees(p,n)&&strong(p,3,3,.88,.3)&&strong(n,3,3,.88,.5)&&p[0].support===3&&p[0].top===3&&n[0].support===3&&n[0].top===3&&supported(o,n[0].minute);
  if(dual||triple||limited){
   const minute=n[0].minute;
   return verified(previous,minute,old.filter(x=>minute===a||x.minute!==a),minute!==a)
  }
  // Old unconfirmed reading lacks agreement. Withhold the input value (not a saved
  // shift), keep a supported review choice, and avoid learning a fabricated glyph.
  let opts=old.filter(x=>x.minute!==a||[o,p,n].filter(rs=>supported(rs,a)).length>=2);
  if(strong(n,3,3,.60,.2)&&[o,p].some(rs=>supported(rs,n[0].minute)))opts=add(opts,n[0]);
  if(Number.isInteger(a)&&[o,p,n].filter(rs=>supported(rs,a)).length>=2)opts=add(opts,{minute:a,support:0});
  return {...previous,value:{kind:'unknown',verificationWithheld:true},ml:null,options:opts.length?[opts]:[]}
 }
 if(v.kind!=='unknown'||!valid(n[0]))return previous;
 const known=old.some(x=>x.minute===n[0].minute);
 const dual=agrees(p,n)&&strong(n,4,4,.80,.7)&&strong(p,4,4,.65,.5);
 const triple=agrees(o,p)&&agrees(p,n)&&strong(o,4,4,.60,.5)&&strong(p,4,3,.65,.3)&&strong(n,4,4,.80,.5);
 if(known&&(dual||triple))return verified(previous,n[0].minute,old,true);
 if(!known&&strong(n,4,3,.75,.3)&&[o,p].some(rs=>agrees(rs,n)&&strong(rs,3,3,.65,.15)))return {...previous,options:[add(old,n[0])]};
 return previous
}
function read(raw,learned=[],base=C.read(raw,learned)){
 if(protectedCell(base)||!raw?.data||raw.width*raw.height>250000)return P.read(raw,learned,base);
 // Fail closed only for legacy unconfirmed starts if the additional verifier is
 // unavailable. Stored exact corrections are handled separately by the UI.
 if(!layers||!P.ready()){
  const previous=P.read(raw,learned,base);
  if(base.value.kind==='start'&&previous.value.kind==='start'&&!previous.value.fusionPrefill){
   const opts=add(previous.options?.[0]||[],{minute:previous.value.a,support:0});
   return {...previous,value:{kind:'unknown',verificationWithheld:true},ml:null,options:opts.length?[opts]:[]}
  }
  return previous
 }
 const prepared=F.masks(raw).map(F.groups);
 const o=F.candidates(raw,learned,base,true,null,prepared);
 let previous=F.fuse(base,o);if(previous.value.fusionPrefill)return previous;
 const p=F.candidates(raw,learned,base,true,P.glyph,prepared);
 previous=P.fuse(previous,o,p);if(previous.value.fusionPrefill)return previous;
 const n=F.candidates(raw,learned,base,true,blend,prepared,.75);
 return fuse(previous,base,o,p,n)
}
return {load,glyph,features,fuse,read};
});
