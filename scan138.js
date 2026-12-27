/* ScanCore: local neural sequence decoding over full cell ink, competing segmentations,
   legal time grammar and bounded multi-view voting. Every proposal remains review-only. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan128'):root.Scan128,req?require('./scan129'):root.Scan129,req?require('./scan136'):root.Scan136,req?require('./scan137'):root.Scan137);if(req)module.exports=api;else root.Scan138=api})(typeof window==='undefined'?globalThis:window,(S,N,A,U)=>{
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b));
function chroma(raw,threshold=5,radius=9){
 const {width:w,height:h,data}=raw,mask=new Uint8Array(w*h),stride=w+1,sum=new Float32Array(stride*(h+1)),v=new Float32Array(w*h);
 for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){let k=(y*w+x)*4;let c=data[k+2]-(data[k]+data[k+1])/2;v[y*w+x]=c;s+=c;sum[(y+1)*stride+x+1]=sum[y*stride+x+1]+s}}
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){let i=y*w+x,l=Math.max(0,x-radius),r=Math.min(w,x+radius+1),t=Math.max(0,y-radius),b=Math.min(h,y+radius+1),avg=(sum[b*stride+r]-sum[b*stride+l]-sum[t*stride+r]+sum[t*stride+l])/((r-l)*(b-t));mask[i]=+(v[i]>threshold&&v[i]-avg>2.5)}
 return {width:w,height:h,mask}
}
// Upsample color BEFORE thresholding. Small faint minute marks survive the local
// contrast estimation instead of enlarging an already incomplete binary mask.
function enlarge(raw){
 const factor=Math.min(3,240/Math.max(raw.width,raw.height));if(factor<1.25)return raw;
 const width=Math.round(raw.width*factor),height=Math.round(raw.height*factor),data=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){let xx=x*(raw.width-1)/Math.max(1,width-1),yy=y*(raw.height-1)/Math.max(1,height-1),l=Math.floor(xx),t=Math.floor(yy),r=Math.min(raw.width-1,l+1),b=Math.min(raw.height-1,t+1),u=xx-l,v=yy-t,k=(y*width+x)*4;
 for(let c=0;c<3;c++)data[k+c]=raw.data[(t*raw.width+l)*4+c]*(1-u)*(1-v)+raw.data[(t*raw.width+r)*4+c]*u*(1-v)+raw.data[(b*raw.width+l)*4+c]*(1-u)*v+raw.data[(b*raw.width+r)*4+c]*u*v;data[k+3]=255}
 return {width,height,data}
}
function views(raw){let up=enlarge(raw),scale=up.width/raw.width;return [chroma(raw,4),chroma(up,4,Math.round(9*scale)),chroma(up,8,Math.round(9*scale)),U.ink(up,true),U.ink(up,false)]}
function clean(m){
 let cs=S.components(m,3).filter(c=>c.h>=2&&c.n>=3&&c.l>0&&c.t>0&&c.r<m.width-1&&c.b<m.height-1);
 if(!cs.length||cs.length>35)return null;
 const nmax=Math.max(...cs.map(c=>c.n)),hmax=Math.max(...cs.map(c=>c.h));
 cs=cs.filter(c=>c.n>=Math.max(3,nmax*.045)&&c.h>=Math.max(2,hmax*.12));
 if(!cs.length)return null;
 let z=N.submask(m,cs.flatMap(c=>c.points));
 return U.cropMask(z,S.components(z,2))
}
// A directed acyclic graph over possible digit boundaries. Each edge represents a
// classifier on ALL pixels between two cuts; joined and fragmented digits compete.
// We never supply a missing minute from schedule history or a hard-coded shift list.
function decode(mask,learned=[]){
 const m=clean(mask);if(!m||N.annotation(m)||S.cross(m))return [];
 const cs=S.components(m,3),all=cs.flatMap(c=>c.points);if(!all.length||cs.length>19)return [];
 const bb=N.bounds(all,m.width),W=bb.w,H=bb.h;if(W<5||H<5||W/H>5.7||W/H<.38)return [];
 if(bb.n<13)return [];
 // Avoid collapsing a diagonal slash, two separate times or handwriting annotations into one hour.
 if(N.groupsFor(m).length&&cs.length>=6)return [];
 const density=new Uint16Array(W);
 for(const k of all)density[k%m.width-bb.l]++;
 let cuts=[0,W];
 for(let x=1;x<W;x++)if(density[x]===0&&density[x-1]>0||density[x]>0&&density[x-1]===0)cuts.push(x);
 for(let x=2;x<W-2;x++)if(density[x]<=density[x-1]&&density[x]<=density[x+1]&&density[x]<=Math.max(1,H*.15))cuts.push(x);
 for(let i=1;i<12;i++)cuts.push(Math.round(W*i/12));
 cuts=[...new Set(cuts)].sort((a,b)=>a-b);
 if(cuts.length>35)cuts=cuts.filter((x,i)=>i===0||i===cuts.length-1||i%Math.ceil(cuts.length/32)===0);
 let cache=new Map();
 function edge(i,j){
  let key=i+':'+j;if(cache.has(key))return cache.get(key);
  let l=cuts[i]+bb.l,r=cuts[j]+bb.l,pp=all.filter(k=>k%m.width>=l&&k%m.width<r);let c=pp.length>=4?N.bounds(pp,m.width):null;
  if(!c||c.h<Math.max(3,H*.16)||c.w/c.h>1.5||c.n<4||c.w>H*1.25){cache.set(key,null);return null}
  let p=U.auxPredict(m,c,learned),q=N.predict(m,c,learned);if(!p&&!q){cache.set(key,null);return null}
  // Combine two learned digit classifiers; do not normalize away rejection class.
  const prob=Array.from({length:10},(_,d)=>{let a=p?.find(x=>x.d===d)?.p,b=q?.find(x=>x.d===d)?.p;return {d,p:a==null?b:b==null?a:.68*a+.32*b}}).filter(z=>z.p>.045).sort((a,b)=>b.p-a.p).slice(0,3);
  const penalty=(density[cuts[j]]||0)/Math.max(5,H)*1.25;
  const result={c,prob,penalty};cache.set(key,result);return result
 }
 let ranked=[];
 for(const n of [3,4]){
  let states=[{i:0,d:[],cs:[],ps:[],score:0}];
  for(let k=0;k<n;k++){
   let next=[];
   for(const a of states){for(let j=a.i+1;j<cuts.length;j++){
    if(k===n-1&&j!==cuts.length-1||k<n-1&&j===cuts.length-1)continue;
    const e=edge(a.i,j);if(!e)continue;
    for(const z of e.prob){if(k===n-2&&z.d>5||n===4&&k===0&&z.d>2||n===4&&k===1&&a.d[0]===2&&z.d>3)continue;
     let prev=a.cs.at(-1),geom=0;
     if(prev){let ratio=e.c.h/prev.h;if(k!==n-2&&(ratio<.45||ratio>2.2))geom+=.8;if(k===n-2&&(ratio<.18||ratio>1.5))geom+=1.2}
     next.push({i:j,d:[...a.d,z.d],cs:[...a.cs,e.c],ps:[...a.ps,z.p],score:a.score+Math.log(z.p)-e.penalty-geom})
    }
   }}
   // Retain competing paths across all boundary positions, capped for iPhone.
   next.sort((a,b)=>b.score-a.score);let per=new Map();states=next.filter(a=>{let v=per.get(a.i)||0;per.set(a.i,v+1);return v<5}).slice(0,65)
  }
  for(const a of states){let t=a.d.join(''),h=+t.slice(0,-2),mi=+t.slice(-2);if(h>=24||mi>=60)continue;
   const hc=a.cs.slice(0,n-2),mc=a.cs.slice(-2),avg=(g,k)=>g.reduce((s,c)=>s+c[k],0)/g.length;
   let hh=avg(hc,'h'),mh=avg(mc,'h'),ratio=mh/hh; if(ratio<.20||ratio>1.45||avg(mc,'cy')>avg(hc,'cy')+hh*.6)continue;
   let score=a.score/n-(n===3&&cs.length>=4?.12:0);ranked.push({minute:h*60+mi,score,confidence:Math.min(...a.ps),chars:a.cs,ps:a.ps})
  }
 }
 return ranked.sort((a,b)=>b.score-a.score).filter((a,i,r)=>r.findIndex(b=>b.minute===a.minute)===i).slice(0,4)
}
function votes(views){let m=new Map();for(let i=0;i<views.length;i++)for(let j=0;j<views[i].length;j++){let v=views[i][j];if(v.score< -1.05||v.confidence<.15)continue;let a=m.get(v.minute)||{minute:v.minute,support:0,top:0,confirmed:0,score:0};a.support++;a.top+=+(j===0);a.confirmed+=+(j===0&&v.confidence>=.65&&v.score>-.55);a.score+=Math.exp(v.score)/(1+j*.35);m.set(v.minute,a)}return [...m.values()].sort((a,b)=>b.confirmed-a.confirmed||b.top-a.top||b.score-a.score).slice(0,4)}
function read(raw,learned=[],baseline=null){
 const base=baseline||U.read(raw,learned),v=base.value;if(v.annotation||v.kind==='off'||v.kind==='work'||v.kind==='start'||v.blank)return base;
 let masks=views(raw);
 const vs=masks.map(m=>{
 let a=decode(m,learned);let z=clean(m);
 if(z){const u=U.single(z,learned);if(u){const r=u.parts[0];a=[{minute:u.a,score:r.score/r.probs.length,confidence:Math.min(...r.probs)},...a].filter((x,i,rs)=>rs.findIndex(y=>y.minute===x.minute)===i).slice(0,4)}}
 return a
 });let opts=votes(vs);
 // Never introduce alternatives for empty/annotated/multiple-shift cells. Require more than one view.
 if(base.ml?.annotation||base.ml?.kind==='work')return base;
 opts=opts.filter(x=>x.support>=2&&x.top>=2&&x.confirmed>=1);
 let old=base.options?.length===1?base.options[0]:[];
 if(!opts.length||base.options?.length>1)return base;
 // The new engine contributes suggestions only: real-photo validation is still limited.
 const combined=[...old,...opts].filter((x,i,a)=>a.findIndex(y=>y.minute===x.minute)===i).slice(0,4);
 return {...base,options:[combined],scanCore:true}
}

// Compare visual patterns across the current crop set, not a calendar habit.
// No template or fact about another employee is persisted or shared.
function descriptor(m){
 let cs=S.components(m,3).filter(c=>c.h>=3&&c.n>=5&&c.l>1&&c.r<m.width-2&&c.t>1&&c.b<m.height-2);
 if(!cs.length||cs.length>35)return null;
 let maxH=Math.max(...cs.map(c=>c.h)),nmax=Math.max(...cs.map(c=>c.n));
 cs=cs.filter(c=>c.h>=maxH*.23&&c.n>=Math.max(4,nmax*.08));
 if(cs.length<2||cs.length>16)return null;
 const gap=(a,b)=>Math.hypot(Math.max(0,a.l-b.r,b.l-a.r),Math.max(0,a.t-b.b,b.t-a.b));
 let clusters=[];for(const c of cs){let group=[c];for(let i=clusters.length-1;i>=0;i--)if(clusters[i].some(z=>group.some(y=>gap(z,y)<=maxH*.7))){group.push(...clusters[i]);clusters.splice(i,1)}clusters.push(group)}
 clusters.sort((a,b)=>b.reduce((n,c)=>n+c.n,0)-a.reduce((n,c)=>n+c.n,0));
 let g=clusters[0];if(g.length<2)return null;let p=g.flatMap(c=>c.points),bb=N.bounds(p,m.width);
 if(bb.w/bb.h<.45||bb.w/bb.h>4.5||bb.h<6||bb.n<16)return null;
 let pts=new Set();for(const k of p){let x=Math.round((k%m.width-bb.l)/Math.max(1,bb.w-1)*23),y=Math.round((Math.floor(k/m.width)-bb.t)/Math.max(1,bb.h-1)*15);pts.add(y*24+x)}
 return {pts:[...pts].map(k=>[k%24/23,Math.floor(k/24)/15]),aspect:bb.w/bb.h};
}
const distanceCache=new WeakMap();
function distanceMap(d){
 let out=distanceCache.get(d);if(out)return out;
 out=new Float32Array(384);
 for(let y=0;y<16;y++)for(let x=0;x<24;x++){let best=1;for(const [u,v] of d.pts){let z=(x/23-u)**2+(y/15-v)**2;if(z<best)best=z}out[y*24+x]=best}
 distanceCache.set(d,out);return out
}
function distance(a,b){if(!a||!b||Math.abs(Math.log(a.aspect/b.aspect))>.45)return 1;
 const d=(p,q)=>{let sum=0;let map=distanceMap(q);for(const [x,y] of p.pts)sum+=map[Math.round(x*23)+24*Math.round(y*15)];return sum/p.pts.length};
 return Math.sqrt((d(a,b)+d(b,a))/2)+.09*Math.abs(Math.log(a.aspect/b.aspect));
}
const validMinute=a=>Number.isInteger(a)&&a>=0&&a<1440;
function encodeDescriptor(d){return {aspect:Math.round(d.aspect*1000)/1000,p:d.pts.map(([x,y])=>Math.round(x*23)+24*Math.round(y*15))}}
function validExamples(a){
 return Array.isArray(a)?a.filter(e=>e&&validMinute(e.a)&&Array.isArray(e.d)&&e.d.length>=1&&e.d.length<=5&&e.d.every(d=>Number.isFinite(d.aspect)&&d.aspect>=.45&&d.aspect<=4.5&&Array.isArray(d.p)&&d.p.length>=8&&d.p.length<=384&&d.p.every(k=>Number.isInteger(k)&&k>=0&&k<384))).slice(-48):[]
}
function descriptors(raw){return raw?views(raw).map(descriptor).filter(Boolean):[]}
function fromStored(e){return e.d.map(d=>({aspect:d.aspect,pts:d.p.map(k=>[k%24/23,Math.floor(k/24)/15])}))}
function learnExamples(old,e){
 old=validExamples(old);if(!e?.selected||e.kind!=='start'||!validMinute(e.a)||e.annotation||e.blank||!e.raw)return old;
 let d=descriptors(e.raw).map(encodeDescriptor).filter(x=>x.p.length>=8);
 if(!d.length)return old;
 let a={a:e.a,d},key=JSON.stringify(d);
 // Exact duplicate correction replaces the previous label, never increases confidence.
 return [...old.filter(e=>JSON.stringify(e.d)!==key),a].slice(-48)
}
function context(entries,memory=[]){
 const desc=entries.map(e=>descriptors(e.raw));
 const seeds=entries.map((e,i)=>({a:e.a,i,desc:desc[i],verified:!!e.selected})).filter(({a,i})=>entries[i].kind==='start'&&validMinute(a)&&!entries[i].annotation&&!entries[i].blank&&(!entries[i].fusionPrefill||entries[i].selected)&&entries[i].raw);
 const saved=validExamples(memory).map(e=>({a:e.a,i:-1,desc:fromStored(e),verified:true}));
 const allSeeds=[...seeds,...saved];
 return entries.map((e,i)=>{
  if(e.kind!=='unknown'||e.annotation||e.blank||e.ml?.kind==='work'||!e.raw||e.options?.length>1)return e;
  const matches=new Map();for(const seed of allSeeds){
   if(seed.i===i)continue;
   let ds=desc[i].flatMap(a=>seed.desc.map(b=>distance(a,b))).sort((a,b)=>a-b);
   // Approved examples can offer a slightly wider visual match, still review-only.
   if(ds.length<2||ds[0]>(seed.verified?.14:.115)||ds[1]>(seed.verified?.17:.145))continue;
   const a=matches.get(seed.a)||[];a.push({d:ds[0],verified:seed.verified});matches.set(seed.a,a)
  }
  let ranked=[...matches].map(([minute,hits])=>({minute,d:Math.min(...hits.map(x=>x.d)),support:hits.length,verified:hits.some(x=>x.verified),context:true})).sort((a,b)=>b.support-a.support||a.d-b.d);
  if(!ranked.length||ranked[1]&&ranked[1].d<ranked[0].d+.035)return e;
  const v=ranked[0],old=e.options?.[0]||[];
  const present=old.find(x=>x.minute===v.minute);
  if(present){if(!v.verified&&v.support<2&&v.d>.075)return e;return {...e,options:[[ {...present,context:true},...old.filter(x=>x.minute!==v.minute)]],contextSuggestion:true}}
  if(!v.verified||v.d>.025)return e;
  // A nearly identical confirmed visual exemplar can be offered for review.
  // Never auto-select, never silently write and never create a new seed.
  return {...e,options:[[...old.slice(0,3),v]],contextSuggestion:true};
 })
}
return {chroma,enlarge,views,decode,votes,read,clean,descriptor,distance,context,validExamples,learnExamples}
});
