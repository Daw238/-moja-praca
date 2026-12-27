/* Local multi-pass handwriting review. No photo upload; no inferred work records. */
(function(root,factory){const api=factory(typeof module==='object'?require('./scan128'):root.Scan128,typeof module==='object'?require('./scan129'):root.Scan129);if(typeof module==='object')module.exports=api;else root.Scan136=api})(typeof window==='undefined'?globalThis:window,(S,N)=>{
'use strict';
const valid=x=>Number.isInteger(x)&&x>=0&&x<1440;
function blue(m,raw,t){const mask=m.mask.slice();for(let i=0;i<mask.length;i++)if(mask[i]){const k=i*4;if(raw.data[k+2]-Math.min(raw.data[k],raw.data[k+1])<t)mask[i]=0}return {...m,mask}}
function resize(m,f){const width=Math.round(m.width*f),height=Math.round(m.height*f),mask=new Uint8Array(width*height);for(let y=0;y<height;y++)for(let x=0;x<width;x++)mask[y*width+x]=m.mask[Math.min(m.height-1,Math.floor(y/f))*m.width+Math.min(m.width-1,Math.floor(x/f))];return {width,height,mask}}
function bridge(m){const {width:w,height:h}=m,mask=m.mask.slice();for(let y=1;y<h-1;y++)for(let x=1;x<w-1;x++){const i=y*w+x;if(!mask[i]&&((m.mask[i-1]&&m.mask[i+1])||(m.mask[i-w]&&m.mask[i+w])))mask[i]=1}return {...m,mask}}
function merge(results){
 const base=results[0]||{kind:'unknown'}, bp=N.proposal(base);
 if(base.annotation)return {value:{kind:'unknown',annotation:true},ml:base,options:[]};
 if(bp.kind==='off')return {value:bp,ml:base,options:[]};
 // Only compare like-for-like: split shift vs a single start; never turn
 // an isolated candidate into an end or infer a missing shift from duration.
 const work=base.kind==='work'||results.filter(r=>r.kind==='work').length>=2;
 const kind=work?'work':'start', rows=results.filter(r=>r.kind===kind);
 if(!rows.length)return {value:bp,ml:base,options:[]};
 const parts=[], picked=[],options=[];
 for(let i=0;i<(work?2:1);i++){
  const key=i?'b':'a',votes=new Map();
  for(const r of rows){const p=r.parts?.[i];if(!p||!valid(p.a))continue;let v=votes.get(p.a);if(!v){v={a:p.a,n:0,strong:0,p,score:-Infinity};votes.set(p.a,v)}v.n++;
   const proposal=N.proposal(r);if(proposal.kind===kind&&proposal[key]===p.a)v.strong++;
   const score=p.probs?.length?Math.min(...p.probs):0;if(score>v.score){v.p=p;v.score=score}
  }
  const ranked=[...votes.values()].sort((a,b)=>b.strong-a.strong||b.n-a.n||b.score-a.score);
  const primary=bp.kind===kind&&valid(bp[key])?bp[key]:null;
  const best=ranked[0],rival=ranked[1];let chosen=primary;
  // A new value needs independent passes; contradictory confident readings stay for review.
  if(primary!==null&&ranked.some(v=>v.a!==primary&&v.strong>=2))chosen=null;
  if(primary===null&&best?.strong>=2&&(!rival||rival.strong===0)&&best.n>=2)chosen=best.a;
  picked.push(chosen);
  parts.push((ranked.find(v=>v.a===chosen)||best)?.p||null);
  options.push(ranked.slice(0,3).map(v=>({minute:v.a,support:v.n,confirmed:v.strong})));
 }
 let value={kind:'unknown'};
 if(work&&(valid(picked[0])||valid(picked[1]))&&picked[0]!==picked[1])value={kind:'work',a:picked[0],b:picked[1],source:picked.every(valid)?'ml':'ml-partial'};
 else if(!work&&valid(picked[0]))value={kind:'start',a:picked[0],source:'ml'};
 return {value,ml:{kind,parts,a:picked[0],b:picked[1]},options};
}
function read(raw,learned=[]){
 const m=S.ink(raw),base=N.read(m,learned),p=N.proposal(base);
 if(base.annotation||p.kind==='off'||p.kind==='start'||p.kind==='work'&&valid(p.a)&&valid(p.b))return {value:p,ml:base,options:[]};
 // Keep work bounded on mobile. Dark/blue variants retain only existing adaptive ink.
 const variants=[blue(m,raw,3),blue(m,raw,10),bridge(m),resize(m,1.5),S.ink(raw,{delta:5,dark:12,radius:7}),S.ink(raw,{delta:7,dark:16,radius:13})];
 const rs=[base];for(const v of variants){if(v.mask.length>500000)continue;rs.push(N.read(v,learned))}
 return merge(rs)
}
function layout(raw,anchor,n){return N.proposeLayout(raw,anchor,n)||N.proposeLayout(raw,anchor,n,true)}
function match(raw,header){return N.matchHeader(raw,header)||N.matchHeader(raw,header,true)}
function pending(items,today){const a=items.slice().sort((x,y)=>x.day.localeCompare(y.day));return {starts:a.filter(x=>x.kind==='start').length,absences:a.filter(x=>x.kind!=='start').length,overdue:a.filter(x=>x.day<today).length,next:a[0]?.day||null}}
return {read,merge,layout,match,pending,blue,bridge,resize}
});
