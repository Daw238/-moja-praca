/* ScanCore Recovery: local fifth model, bounded alternative segmentation. */
(function(root,factory){const req=typeof module==='object',api=factory(...['128','129','137','138','140','141','142'].map(n=>req?require('./scan'+n):root['Scan'+n]));if(req)module.exports=api;else root.Scan143=api})(typeof window==='undefined'?globalThis:window,(S,N,U,C,F,P,V)=>{
'use strict';
let layers=null;
function load(data){
 if(layers)return true;if(!Array.isArray(data)||data.length!==3)return false;const dims=[[759,160],[160,80],[80,11]];
 try{
  const decode=(s,n,scale)=>{const a=atob(s);if(a.length!==n)throw Error('model size');return Float32Array.from(a,c=>{const v=c.charCodeAt(0);return(v>127?v-256:v)*scale})};
  layers=data.map((l,i)=>{const [rows,cols]=dims[i];if(l.rows!==rows||l.cols!==cols||!Number.isFinite(l.scale)||l.scale<=0)throw Error('model dimensions');return{rows,cols,w:decode(l.w,rows*cols,l.scale),b:decode(l.b,cols,l.scale)}});return true
 }catch{layers=null;return false}
}
function glyph(m,c){let x=V.features(m,c);if(!x||!layers)return null;
 for(let k=0;k<layers.length;k++){let l=layers[k],out=l.b.slice();for(let i=0;i<l.rows;i++){let v=x[i];if(!v)continue;for(let j=0;j<l.cols;j++)out[j]+=v*l.w[i*l.cols+j]}if(k<layers.length-1)for(let j=0;j<l.cols;j++)out[j]=Math.max(0,out[j]);x=out}
 let v=Math.max(...x),p=Array.from(x,n=>Math.exp(n-v)),sum=p.reduce((a,b)=>a+b,0);return p.map(n=>n/sum)
}
function blend(m,c){const a=P.glyph(m,c),b=V.glyph(m,c),d=glyph(m,c);return a&&b&&d?a.map((v,i)=>(v+2*b[i]+4*d[i])/7):null}
const avg=(g,k)=>g.reduce((s,c)=>s+c[k],0)/g.length;
function group(m){
 let cs=S.components(m,2).filter(c=>c.h>=2&&c.n>=3&&c.l>1&&c.r<m.width-2&&c.t>1&&c.b<m.height-2);
 if(!cs.length||cs.length>28)return null;
 let maxH=Math.max(...cs.map(c=>c.h)),maxN=Math.max(...cs.map(c=>c.n));cs=cs.filter(c=>c.n>=Math.max(3,maxN*.045)&&c.h>=Math.max(2,maxH*.12));
 if(cs.length<2||cs.length>12)return null;
 const pts=cs.flatMap(c=>c.points),bb=N.bounds(pts,m.width);
 if(bb.h<6||bb.w/bb.h<.28||bb.w/bb.h>5.0||bb.n<14)return null;
 const mm=N.submask(m,pts);if(S.cross(mm)||N.annotation(mm))return null;
 const ambiguous=N.groupsFor(mm).length>0;
 return {m:mm,pts,bb,cs,ambiguous}
}
function paths(z,withNew=true){
 if(!z)return [];const {m,pts,bb,cs,ambiguous}=z,W=bb.w,H=bb.h;let density=new Uint16Array(W);
 for(let k of pts)density[k%m.width-bb.l]++;
 // One representative seam per empty run, plus weak ink valleys and component bounds.
 let seams=new Map();const put=(x,v)=>{if(x>0&&x<W)seams.set(x,Math.max(seams.get(x)??-1,v))};
 for(let x=1;x<W-1;x++){if(density[x]===0&&density[x-1]){let j=x;while(j<W&&!density[j])j++;if(j<W)put(Math.round((x+j)/2),5);x=j-1}else if(density[x]<=density[x-1]&&density[x]<=density[x+1]&&density[x]<=Math.max(2,H*.20))put(x,2-density[x]/H)}
 for(const c of cs){put(c.l-bb.l,3-Math.min(density[c.l-bb.l]||0,H)/H);put(c.r+1-bb.l,3-Math.min(density[c.r-bb.l]||0,H)/H)}
 // Narrow gaps between joined digits can be missing a column minimum; grid hints
 // are only candidates and still pay the ink-cut penalty.
 for(let i=1;i<10;i++){let x=Math.round(W*i/10);if(Math.min(density[x]||0,density[x-1]||0)<=Math.max(2,H*.20))put(x,.5)}
 let chosen=[...seams].sort((a,b)=>b[1]-a[1]);let cuts=[0,W];
 for(let [x,v] of chosen){if(cuts.length>=15)break;if(cuts.some(c=>Math.abs(c-x)<Math.max(1,H*.035)))continue;cuts.push(x)}
 cuts.sort((a,b)=>a-b);if(cuts.length<4)return [];
 const cache=new Map();
 function edge(i,j){
  const key=i+':'+j;if(cache.has(key))return cache.get(key);
  let l=cuts[i]+bb.l,r=cuts[j]+bb.l,pp=pts.filter(k=>k%m.width>=l&&k%m.width<r);let c=pp.length>=4?N.bounds(pp,m.width):null;
  if(!c||c.h<Math.max(3,H*.15)||c.w/c.h>1.45||c.w>H*1.25||c.n<4||c.n/(c.w*c.h)<.1){cache.set(key,null);return null}
  const ink=j===cuts.length-1?0:Math.min(density[cuts[j]]||0,density[cuts[j]-1]||0);
  if(ink>Math.max(2,c.h*.29)){cache.set(key,null);return null}
  let a=V.glyph(m,c),b=withNew?glyph(m,c):null;if(!a||withNew&&!b){cache.set(key,null);return null}
  let p=a.map((v,d)=>b?.length===11?.45*v+.55*b[d]:v);
  const geom=F.shape(m,c);if(geom.linear&&p[1]>.075)p[1]*=2.2;if(geom.centralLoop&&p[0]>.12)p[0]*=1.3;
  const sum=p.reduce((s,v)=>s+v,0);p=p.map(v=>v/sum);
  const prob=p.map((v,d)=>({d,p:v,old:a[d],fresh:b?.[d]??a[d]})).sort((a,b)=>b.p-a.p).filter(v=>v.d<10&&v.p>.09&&v.old>.06&&v.fresh>.06).slice(0,3);
  const result={c,prob,penalty:ink/Math.max(3,c.h)*.9};cache.set(key,result);return result
 }
 let ranked=[];
 for(const n of [3,4]){
  let states=[{i:0,d:[],cs:[],ps:[],score:0}];
  for(let k=0;k<n;k++){
   let next=[];
   for(const a of states)for(let j=a.i+1;j<cuts.length;j++){
    if(k===n-1&&j!==cuts.length-1||k<n-1&&j===cuts.length-1)continue;
    const e=edge(a.i,j);if(!e)continue;
    for(const q of e.prob){
     if(k===n-2&&q.d>5||n===4&&k===0&&q.d>2||n===4&&k===1&&a.d[0]===2&&q.d>3)continue;
     let prev=a.cs.at(-1),geom=0;
     if(prev){let ratio=e.c.h/prev.h;if(k!==n-2&&(ratio<.50||ratio>2))continue;if(k===n-2&&(ratio<.17||ratio>1.5))continue;if(e.c.l-prev.r>H*1.15)continue;if(k!==n-2&&Math.abs(e.c.cy-prev.cy)>Math.max(e.c.h,prev.h)*.40)continue;geom=Math.abs(Math.log(ratio))*.10}
     next.push({i:j,d:[...a.d,q.d],cs:[...a.cs,e.c],ps:[...a.ps,q.p],score:a.score+Math.log(q.p)-e.penalty-geom})
    }
   }
   next.sort((a,b)=>b.score-a.score);let per=new Map();states=next.filter(a=>{let v=per.get(a.i)||0;per.set(a.i,v+1);return v<3}).slice(0,36)
  }
  for(const a of states){let t=a.d.join(''),h=+t.slice(0,-2),mi=+t.slice(-2);if(h>=24||mi>=60)continue;
   const hc=a.cs.slice(0,n-2),mc=a.cs.slice(-2),hh=avg(hc,'h'),mh=avg(mc,'h'),ratio=mh/hh;
   if(ratio<.20||ratio>1.45||avg(mc,'cy')>avg(hc,'cy')+hh*.5)continue;
   if(ambiguous&&(ratio>.80||avg(mc,'cy')>avg(hc,'cy')-hh*.20))continue;
   const score=a.score/n-(n===3&&cs.length>=4?.07:0);ranked.push({minute:h*60+mi,score,confidence:Math.min(...a.ps)})
  }
 }
 return ranked.sort((a,b)=>b.score-a.score).filter((a,i,r)=>r.findIndex(b=>b.minute===a.minute)===i).slice(0,4)
}
function collect(groups,withNew){
 const votes=new Map();
 for(const [i,z] of groups.entries()){
  let rank=paths(z,withNew);
  for(let j=0;j<rank.length;j++){let a=rank[j];if(a.score< -1.15||a.confidence<.15)continue;let v=votes.get(a.minute)||{minute:a.minute,support:0,top:0,confidence:0,topConfidence:0,score:0,views:[]};v.support++;v.top+=+(j===0);v.confidence=Math.max(v.confidence,a.confidence);if(j===0)v.topConfidence=Math.max(v.topConfidence,a.confidence);v.score+=Math.exp(a.score)/(1+j*.7);v.views.push(i);votes.set(a.minute,v)}
 }
 return [...votes.values()].sort((a,b)=>b.score-a.score).slice(0,5)
}
const safe=base=>base.value.kind==='unknown'&&!base.value.annotation&&!base.value.blank&&!base.ml?.annotation&&base.ml?.kind!=='work'&&!(base.options?.length>1);
function candidates(raw,base,prior){
 if(!safe(prior)||!['start','unknown'].includes(base.value.kind)||base.value.annotation||base.value.blank||base.ml?.annotation||base.ml?.kind==='work'||base.options?.length>1)return {component:[],recovery:[],legacy:[]};
 const masks=F.masks(raw),prepared=masks.map(F.groups);
 const component=F.candidates(raw,[],base,true,blend,prepared,.875);
 // Four views: two upscaled, blue native and loose blue; no unbounded search.
 const groups=[masks[0],masks[1],masks[2],masks[5]].map(group);
 const recovery=collect(groups,true);
 return {component,recovery,legacy:[]};
}
// Frozen candidate gate; independent holdout exposed two false promotions.
// Review only: never replace an input value or automatically select a result.
function decide(prior,rank){
 const a=rank.component[0],b=rank.recovery[0];
 if(!safe(prior)||!a||!b||!Number.isInteger(a.minute)||a.minute<0||a.minute>=1440||a.minute!==b.minute||a.top<2||a.topConfidence<.90||a.score-(rank.component[1]?.score||0)<1||b.top<1||b.topConfidence<.90||b.score-(rank.recovery[1]?.score||0)<.65)return prior;
 const old=prior.options?.[0]||[],v={minute:a.minute,fusion:true,recovery:true,support:a.support};
 // A duplicate must not promote or reorder a potentially wrong earlier option.
 if(old.some(q=>q.minute===a.minute))return prior;
 return {...prior,options:[[...old,v]]};
}
function read(raw,learned=[],base=C.read(raw,learned)){
 const prior=V.read(raw,learned,base);
 if(!layers||!P.ready()||!raw?.data||raw.width*raw.height>250000||!safe(prior))return prior;
 return decide(prior,candidates(raw,base,prior));
}
return {load,glyph,read,decide};
});
