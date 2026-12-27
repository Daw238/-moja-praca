/* ScanCore Fusion: independent local image views, bounded component hypotheses. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan128'):root.Scan128,req?require('./scan129'):root.Scan129,req?require('./scan137'):root.Scan137,req?require('./scan138'):root.Scan138);if(req)module.exports=api;else root.Scan140=api})(typeof window==='undefined'?globalThis:window,(S,N,U,C)=>{
'use strict';
const top=(a,n)=>a.map((p,d)=>({p,d})).sort((a,b)=>b.p-a.p).slice(0,n);
const avg=(g,k)=>g.reduce((s,c)=>s+c[k],0)/g.length;
function groups(m){
 const cs=S.components(m,3).filter(c=>c.h>=2&&c.n>=3&&c.l>1&&c.r<m.width-2&&c.t>1&&c.b<m.height-2);
 if(!cs.length||cs.length>40)return null;
 let clusters=[];const scale=Math.max(...cs.map(c=>c.h));
 const dist=(a,b)=>Math.hypot(Math.max(0,a.l-b.r,b.l-a.r),Math.max(0,a.t-b.b,b.t-a.b));
 for(const c of cs){let g=[c];for(let j=clusters.length-1;j>=0;j--)if(clusters[j].some(a=>g.some(b=>dist(a,b)<=Math.max(3,scale*.65)))){g.push(...clusters[j]);clusters.splice(j,1)}clusters.push(g)}
 let r=clusters.map(cs=>({cs,n:cs.reduce((s,c)=>s+c.n,0)})).sort((a,b)=>b.n-a.n);
 if(r.length>1&&r[1].n>r[0].n*.22)return null;
 let keep=r[0].cs,largest=Math.max(...keep.map(c=>c.n));keep=keep.filter(c=>c.n>=Math.max(3,largest*.035));
 let pts=keep.flatMap(c=>c.points);if(!pts.length)return null;
 let bb=N.bounds(pts,m.width);
 if(bb.h<7||bb.w/bb.h<.38||bb.w/bb.h>4.5||bb.n<16)return null;
 let mask=N.submask(m,pts);if(S.cross(mask)||N.annotation(mask))return null;
 return {m:mask,pts,bb,ambiguousSplit:N.groupsFor(mask).length>0}
}
// Straight, narrow, vertically oriented strokes supply independent evidence for 1.
// Central hole + no long tail supplies conservative evidence for 0; never infer a
// minute from the schedule distribution or fix a digit solely by time grammar.
function shape(m,c){
 const {w,h,points}=c,aspect=w/h;
 const rows=Array.from({length:h},()=>[]);for(let k of points)rows[Math.floor(k/m.width)-c.t].push(k%m.width-c.l);
 let active=rows.map((r,y)=>r.length?{y,x:r.reduce((a,b)=>a+b,0)/r.length,span:Math.max(...r)-Math.min(...r)+1}:null).filter(Boolean);
 let linear=false;
 if(h>=6&&aspect<=.55&&active.length>=h*.9){
  let mx=avg(active,'x'),my=avg(active,'y'),vy=active.reduce((a,r)=>a+(r.y-my)**2,0),cov=active.reduce((a,r)=>a+(r.y-my)*(r.x-mx),0),a=cov/Math.max(1,vy);
  let residual=Math.sqrt(active.reduce((s,r)=>s+(r.x-(mx+a*(r.y-my)))**2,0)/active.length);
  let spans=active.map(r=>r.span).sort((a,b)=>a-b),med=spans[Math.floor(spans.length/2)];
  linear=residual<=Math.max(.7,h*.045)&&Math.abs(a)<=.55&&spans[Math.floor(spans.length*.90)]<=Math.max(med*2.15,h*.32)
 }
 // Flood-fill exterior white and measure enclosed area on component bounding box.
 let centralLoop=false;if(w>=4&&h>=4&&aspect>=.38&&aspect<=1.55&&w*h<=10000){
  let W=w+2,H=h+2,ink=new Uint8Array(W*H),seen=new Uint8Array(W*H);
  for(let k of points)ink[(Math.floor(k/m.width)-c.t+1)*W+(k%m.width-c.l+1)]=1;
  function flood(start){let q=[start];seen[start]=1;let sx=0,sy=0;
   for(let j=0;j<q.length;j++){let i=q[j],x=i%W,y=Math.floor(i/W);sx+=x;sy+=y;for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){let X=x+dx,Y=y+dy,p=Y*W+X;if(X>=0&&X<W&&Y>=0&&Y<H&&!ink[p]&&!seen[p]){seen[p]=1;q.push(p)}}}return {n:q.length,x:sx/q.length,y:sy/q.length}}
  flood(0);let holes=[];for(let i=0;i<ink.length;i++)if(!ink[i]&&!seen[i]){let z=flood(i);if(z.n>=Math.max(2,w*h*.035))holes.push(z)}
  if(holes.length===1){const z=holes[0],x=(z.x-1)/w,y=(z.y-1)/h;centralLoop=z.n>=w*h*.09&&x>.24&&x<.76&&y>.25&&y<.75}
 }
 return {linear,centralLoop}
}
function probabilities(m,c,learned=[],shapeMode=true,extra=null,weight=.5){
 let a=U.auxPredict(m,c,learned),b=N.predict(m,c,learned);if(!a||!b)return null;
 let p=Array.from({length:11},(_,d)=>.65*(a.find(x=>x.d===d)?.p||0)+.35*(b.find(x=>x.d===d)?.p||0));
 if(extra){const g=extra(m,c);if(g?.length===11)p=p.map((v,d)=>(1-weight)*v+weight*g[d])}
 if(shapeMode){
  const g=shape(m,c);
  if(g.linear&&p[1]>.075)p[1]*=3.0;
  if(g.centralLoop&&p[0]>.12)p[0]*=1.65;
  const sum=p.reduce((a,b)=>a+b,0);p=p.map(x=>x/sum)
 }
 return p
}
function componentParts(z,learned=[],shapeMode=true,extra=null,weight=.5){
 const {m,bb}=z,H=bb.h;let cs=S.components(m,3).filter(c=>c.h>=Math.max(3,H*.17)&&c.n>=4).sort((a,b)=>a.cx-b.cx);
 if(cs.length!==3&&cs.length!==4)return [];
 let variants=[{a:cs,penalty:0}];
 if(cs.length===3)for(let i=0;i<cs.length;i++){
  const c=cs[i];if(c.w/c.h<.38)continue;
  const den=new Uint16Array(c.w);for(let k of c.points)den[k%m.width-c.l]++;
  const seams=[];
  for(let x=c.l+Math.round(c.w*.30);x<=c.l+Math.round(c.w*.70);x++){
   let col=x-c.l;if(col<1||col>=c.w-1)continue;const ink=Math.min(den[col-1],den[col]);
   // Only a genuinely weak seam can split a joined stroke, not scribbles.
   if(ink>Math.max(2,c.h*.22))continue;
   const l=c.points.filter(k=>k%m.width<x),r=c.points.filter(k=>k%m.width>=x);
   if(l.length<5||r.length<5)continue;let a=N.bounds(l,m.width),b=N.bounds(r,m.width);
   if(Math.min(a.h,b.h)/Math.max(a.h,b.h)<.62||Math.abs(a.cy-b.cy)>Math.max(a.h,b.h)*.32||a.w/a.h>1.3||b.w/b.h>1.3)continue;
   seams.push({a:[...cs.slice(0,i),a,b,...cs.slice(i+1)],penalty:.045+ink/c.h*.4})
  }
  seams.sort((a,b)=>a.penalty-b.penalty);variants.push(...seams.slice(0,5))
 }
 let out=[];
 for(const variant of variants){
  const a=variant.a,n=a.length,hc=a.slice(0,n-2),mc=a.slice(-2),hh=avg(hc,'h'),mh=avg(mc,'h'),ratio=mh/hh;
  if(ratio<.20||ratio>1.45||avg(mc,'cy')>avg(hc,'cy')+hh*.5||hc.length===2&&Math.min(...hc.map(c=>c.h))/Math.max(...hc.map(c=>c.h))<.55||Math.min(...mc.map(c=>c.h))/Math.max(...mc.map(c=>c.h))<.55)continue;
  if(z.ambiguousSplit&&(ratio>.80||avg(mc,'cy')>avg(hc,'cy')-hh*.20))continue;
  if(a.some((c,i)=>i&&c.cx-a[i-1].cx>hh*1.6))continue;
  const p=a.map(c=>probabilities(m,c,learned,shapeMode,extra,weight));if(p.some(x=>!x))continue;
  function walk(i,d,score,ps){
   if(i===n){let t=d.join(''),h=+t.slice(0,-2),mi=+t.slice(-2);if(h>=24||mi>=60)return;out.push({minute:h*60+mi,score:score/n-variant.penalty,confidence:Math.min(...ps),split:variant.penalty>0});return}
   for(let v of top(p[i],4))if(v.d<10&&v.p>.025)walk(i+1,[...d,v.d],score+Math.log(v.p),[...ps,v.p]);
  }walk(0,[],0,[])
 }
 return out.sort((a,b)=>b.score-a.score).filter((a,i,r)=>r.findIndex(b=>b.minute===a.minute)===i).slice(0,4)
}
function masks(raw){
 const up=C.enlarge(raw),a=[U.ink(up,true),U.ink(up,false),U.ink(raw,true),U.ink(raw,false)];
 // Slightly stricter and looser contrast, not chroma-only blobs. These views
 // preserve tiny minute holes and narrow spokes.
 for(const opts of [{delta:8,dark:14,radius:12},{delta:3,dark:9,radius:12}]){
  const m=S.ink(up,opts);for(let i=0;i<m.mask.length;i++){let k=i*4;m.mask[i]=+(m.mask[i]&&up.data[k+2]-Math.min(up.data[k],up.data[k+1])>3)}
  a.push(m)
 }
 return a
}
function candidates(raw,learned=[],base=C.read(raw,learned),shapeMode=true,extra=null,prepared=null,weight=.5){
 if(!raw?.data||raw.width*raw.height>250000||base.value.annotation||base.value.blank||base.value.kind==='off'||base.value.kind==='work'||base.ml?.annotation||base.ml?.kind==='work'||base.options?.length>1)return [];
 const votes=new Map();
 for(const [vi,z] of (prepared||masks(raw).map(groups)).entries()){
  if(!z)continue;
  let rank=componentParts(z,learned,shapeMode,extra,weight);
  for(let i=0;i<rank.length;i++){
   let a=rank[i];if(a.score< -1.25)continue;
   let v=votes.get(a.minute)||{minute:a.minute,support:0,top:0,score:0,confidence:0,topConfidence:0,splitOnly:true,views:[]};v.support++;v.top+=+(i===0);v.score+=Math.exp(a.score)/(1+i*.7);v.confidence=Math.max(v.confidence,a.confidence);if(i===0)v.topConfidence=Math.max(v.topConfidence,a.confidence);v.splitOnly&&=a.split;v.views.push(vi);votes.set(a.minute,v)
  }
 }
 return [...votes.values()].sort((a,b)=>b.score-a.score).slice(0,5)
}

function fuse(base,ranks){
 const b=base.value;if(!['unknown','start'].includes(b.kind)||b.annotation||b.blank||base.ml?.annotation||base.ml?.kind==='work'||base.options?.length>1)return base;
 const old=base.options?.[0]||[],v=ranks[0],margin=v?v.score-(ranks[1]?.score||0):0;
 if(!v||!Number.isInteger(v.minute)||v.minute<0||v.minute>=1440)return base;
 const known=old.some(x=>x.minute===v.minute)||b.a===v.minute;
 const prefill=b.kind==='unknown'&&v.support>=5&&v.top>=5&&v.topConfidence>=.65&&margin>=.6&&(!old.length||known);
 if(prefill)return {...base,value:{...b,kind:'start',a:v.minute,source:'fusion',fusionPrefill:true},ml:null,options:base.options||[]};
 if(!known&&v.support>=4&&v.top>=3&&v.topConfidence>=.25&&margin>=.15)return {...base,options:[[...old,{minute:v.minute,fusion:true,support:v.support}]]};
 return base;
}
function read(raw,learned=[],base=C.read(raw,learned)){return fuse(base,candidates(raw,learned,base))}
return {read,fuse,candidates,groups,componentParts,shape,probabilities,masks};
});
