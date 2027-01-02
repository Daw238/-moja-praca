/* Universal local schedule geometry and cell review. No personal names, shift presets or uploads. */
(function(root,factory){const req=typeof module==='object',api=factory(req?require('./scan128'):root.Scan128,req?require('./scan129'):root.Scan129,req?require('./scan136'):root.Scan136);if(req)module.exports=api;else root.Scan137=api})(typeof window==='undefined'?globalThis:window,(S,N,A)=>{
'use strict';
let aux=null;function load(data){if(aux)return true;try{const dims=[[321,96],[96,48],[48,11]],decode=(s,n,k)=>{const a=atob(s);if(a.length!==2*n)throw Error('length');return Float32Array.from({length:n},(_,i)=>{let v=a.charCodeAt(2*i)|a.charCodeAt(2*i+1)<<8;return (v>32767?v-65536:v)*k})};if(!Array.isArray(data)||data.length!==3)return false;aux=data.map((l,i)=>{const [r,c]=dims[i];if(l.rows!==r||l.cols!==c||!(l.scale>0))throw Error('dimensions');return {r,c,w:decode(l.w,r*c,l.scale),b:decode(l.b,c,l.scale)}});return true}catch{aux=null;return false}}
function auxPredict(m,c,learned){const f=N.features(m,c);if(!f||!aux)return null;let x=f;for(let k=0;k<aux.length;k++){const a=aux[k],out=a.b.slice();for(let i=0;i<a.r;i++)for(let j=0;j<a.c;j++)out[j]+=x[i]*a.w[i*a.c+j];if(k<2)for(let j=0;j<a.c;j++)out[j]=Math.max(out[j],0);x=out}let v=Math.max(...x),p=Array.from(x,n=>Math.exp(n-v)),sum=p.reduce((a,b)=>a+b,0);let q=p.map(n=>n/sum);if(learned?.length){const old=N.predict(m,c,learned);if(old&&old[0].p>.97)q=q.map((p,d)=>p*.30+(old.find(x=>x.d===d)?.p||0)*.70)}return q.map((p,d)=>({p,d})).sort((a,b)=>b.p-a.p)}
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x)),med=a=>{const x=a.slice().sort((a,b)=>a-b);return x.length?x[Math.floor(x.length/2)]:0};
function ink(raw,blue=true){let m=S.ink(raw,{delta:5,dark:12,radius:12});if(blue){for(let i=0;i<m.mask.length;i++){const j=i*4;m.mask[i]=+(m.mask[i]&&raw.data[j+2]-Math.min(raw.data[j],raw.data[j+1])>3)}}return m}
function components(m){return S.components(m,3).filter(c=>c.h>=2&&c.h<m.height*.085&&c.w<m.width*.13&&c.n>=3&&c.n<m.width*m.height*.002)}
function headerGroups(m,y){return N.headerGroups(m,y,.038)}
// Fit an irregular but bounded sequence of row peaks using all columns, even if the
// chosen column is empty. Competing peaks cannot replace a row without spacing cost.
function fitRows(m,cs,headerY,n,x){if(n<2||n>28||cs.length<8)return null;const B=160,hy=headerY,stepMin=Math.max(.018,(1-hy)/n*.48),stepMax=(1-hy)/n*1.72;let best=null;
 for(const slope of [-.055,-.027,0,.027,.055]){const bins=new Float32Array(B),hits=Array.from({length:B},()=>new Set());
  for(const c of cs){const cx=c.cx/m.width,cy=c.cy/m.height-slope*(cx-x);if(cy<hy-.008||cy>.99)continue;const b=Math.round(cy*(B-1));if(b<0||b>=B)continue;const weight=Math.min(c.n,45);bins[b]+=weight;hits[b].add(Math.floor(cx*18))}
  const density=new Float32Array(B);for(let i=0;i<B;i++){for(let j=-3;j<=3;j++)if(i+j>=0&&i+j<B)density[i]+=Math.min(bins[i+j],170)*(1-Math.abs(j)/4)+hits[i+j].size*5*(1-Math.abs(j)/4)}
  const peak=Math.max(...density,1);const reward=Array.from(density,v=>v/peak);
  const lo=Math.max(0,Math.round((hy+.012)*(B-1))),hi=Math.min(B-1,Math.round((hy+Math.min(.18,(1-hy)/n*.90))*(B-1))),minGap=Math.max(3,Math.floor(stepMin*B)),maxGap=Math.max(minGap+1,Math.ceil(stepMax*B));
  // Try a few plausible spacings. The result is a proposal, not a calendar date.
  for(const target of [.82, .93,1.04].map(k=>(1-hy)/n*k*B)){let prev=new Float64Array(B).fill(-Infinity),paths=[];
   for(let j=lo;j<=hi;j++)prev[j]=reward[j]-.22*Math.abs((j/(B-1)-hy)-.04)/Math.max(.04,target/B);
   for(let r=1;r<n;r++){let next=new Float64Array(B).fill(-Infinity),back=new Int16Array(B).fill(-1);for(let j=lo;j<B;j++){for(let k=Math.max(lo,j-maxGap);k<=j-minGap;k++){let v=prev[k]+reward[j]-.40*Math.abs(j-k-target)/target;if(v>next[j]){next[j]=v;back[j]=k}}}prev=next;paths.push(back)}
   for(let j=Math.round(Math.max(hy+.48,.61)*(B-1));j<B;j++){let v=prev[j]-.20*Math.abs(j/(B-1)-.87);if(!Number.isFinite(v)||best&&v<=best.score)continue;let a=[j],k=j;for(let r=paths.length-1;r>=0;r--){k=paths[r][k];a.push(k)}if(a.some(i=>i<0))continue;a.reverse();const supported=a.filter(i=>reward[i]>.13).length;best={score:v,supported,slope,centers:a.map(i=>i/(B-1))}}
  }
 }
 return best&&best.supported>=Math.max(3,Math.ceil(n*.55))?best:null
}
// Require complete straight rules and a separate header before using grid geometry.
function ruled242(raw,n=7){
 const {width:w,height:h,data}=raw;
 if(w<90||h<80)return null;
 const dark=i=>data[4*i+3]>160&&data[4*i]+data[4*i+1]+data[4*i+2]<300;
 function lines(size,cross,step,stride){
  const out=[];let last=-2;
  for(let i=0;i<size;i++){
   let hits=0;
   for(let j=0;j<cross;j+=3)if(dark(i*step+j*stride))hits++;
   if(hits<Math.ceil(cross/3)*.95)continue;
   if(i-last>1)out.push(i);last=i
  }
  if(out.length>=3&&out[0]===0&&Math.abs((size-out.at(-1))-(out.at(-1)-out.at(-2)))<=2)out.push(size);
  if(out[0]>size*.025||out.at(-1)<size*.975)return [];
  return out
 }
 const xs=lines(w,h,1,w),ys=lines(h,w,w,1);
 if(xs.length<4||xs.length>25||ys.length!==n+2||xs.some((v,i)=>i&&v-xs[i-1]<w*.03)||ys.some((v,i)=>i&&v-ys[i-1]<h*.035))return null;
 const columns=xs.slice(1).map((v,i)=>({x:(v+xs[i])/(2*w),y:ys[1]/(2*h)}));
 return {columns,xs,ys}
}
function layout(raw,anchor,n=7){if(!anchor||!Number.isFinite(anchor.x)||!Number.isFinite(anchor.y)||anchor.x<0||anchor.x>1||anchor.y<0||anchor.y>.6)return null;
 const ruled=ruled242(raw,n);
 if(ruled&&anchor.y*raw.height<ruled.ys[1]){
  const {columns,xs,ys}=ruled,i=xs.findIndex(v=>v>anchor.x*raw.width)-1;
  if(i>=0&&Math.abs(columns[i].x-anchor.x)*raw.width<(xs[i+1]-xs[i])*.43){
   const l=xs[i]/raw.width,r=xs[i+1]/raw.width,t=ys[1]/raw.height,b=ys.at(-1)/raw.height;
   return {quad:[[l,t],[r,t],[r,b],[l,b]],bounds:ys.slice(1).map(v=>(v-ys[1])/(ys.at(-1)-ys[1])),header:null,anchor:columns[i],rowLabels:n,universal:true,columns}
  }
 }
 const use=ink(raw,true),gray=ink(raw,false);let m=use,gs=headerGroups(m,anchor.y);if(gs.length<3){const g=headerGroups(gray,anchor.y);if(g.length>gs.length){m=gray;gs=g}}
 const cs=components(m),x0=anchor.x,gaps=gs.slice(1).map((g,i)=>g.x-gs[i].x).filter(v=>v>=.045&&v<=.20),gap=clamp(med(gaps)||.105,.045,.20);
 let nearest=gs.slice().sort((a,b)=>Math.abs(a.x-x0)-Math.abs(b.x-x0))[0];if(nearest&&Math.abs(nearest.x-x0)>gap*.42)nearest=null;
 const x=nearest?.x??x0,y=nearest?.y??anchor.y,left=gs.filter(g=>g.x<x-gap*.25).at(-1),right=gs.find(g=>g.x>x+gap*.25);
 const l=clamp(left&&x-left.x<gap*1.65?(left.x+x)/2:x-gap*.52,0,1),r=clamp(right&&right.x-x<gap*1.65?(x+right.x)/2:x+gap*.56,0,1);
 if(r-l<.025||r-l>.26)return null;
 let fit=fitRows(m,cs,y,n,x);if(!fit)return A.layout(raw,anchor,n);
 let a=fit.centers,top=clamp(a[0]-(a[1]-a[0])*.48,Math.min(.95,y+.005),.98),end=clamp(a.at(-1)+(a.at(-1)-a.at(-2))*.48,top+.02,1);if(nearest&&nearest.b/m.height+.002<a[0]-.004)top=Math.max(top,nearest.b/m.height+.002);if(end-top<.20)return A.layout(raw,anchor,n);
 const dy=fit.slope,edge=(u,v)=>[u,clamp(v+dy*(u-x),0,1)],quad=[edge(l,top),edge(r,top),edge(r,end),edge(l,end)],bounds=[0,...a.slice(1).map((v,i)=>clamp(((a[i]+v)/2-top)/(end-top),.006,.994)),1];
 if(!S.validBounds(bounds,n))return A.layout(raw,anchor,n);
 return {quad,bounds,header:nearest?{sig:nearest.sig,y:nearest.y}:null,anchor:{x,y},rowLabels:fit.supported,universal:true,columns:gs.map(g=>({x:g.x,y:g.y}))}
}
function columns(raw){const ruled=ruled242(raw);if(ruled)return ruled.columns;let best=[];const m=ink(raw,true),gray=ink(raw,false);for(let y of [.04,.07,.10,.14,.18,.23]){let gs=headerGroups(m,y);if(gs.length<3){const g=headerGroups(gray,y);if(g.length>gs.length)gs=g}if(gs.length>best.length)best=gs}
 // A number is simply a candidate spatial slot, not a recognized employee name.
 return best.slice(0,24).map(g=>({x:g.x,y:g.y}))
}
function rotate(raw,dir){const width=raw.height,height=raw.width,data=new Uint8ClampedArray(width*height*4);for(let y=0;y<height;y++)for(let x=0;x<width;x++){const sx=dir>0?y:raw.width-y-1,sy=dir>0?raw.height-x-1:x;data.set(raw.data.subarray((sy*raw.width+sx)*4,(sy*raw.width+sx)*4+4),(y*width+x)*4)}return {width,height,data}}
function orient(raw){if(raw.width>=raw.height)return {raw,changed:false};const a=rotate(raw,1),b=rotate(raw,-1),score=z=>columns(z).length;let sa=score(a),sb=score(b);if(Math.max(sa,sb)<3||Math.abs(sa-sb)<2)return {raw,changed:false};return {raw:sa>sb?a:b,changed:true}}
function pageBounds(raw){const w=120,h=Math.max(50,Math.round(120*raw.height/raw.width)),mask=new Uint8Array(w*h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){let k=(Math.min(raw.height-1,Math.floor((y+.5)*raw.height/h))*raw.width+Math.min(raw.width-1,Math.floor((x+.5)*raw.width/w)))*4,r=raw.data[k],g=raw.data[k+1],b=raw.data[k+2];mask[y*w+x]=+(Math.max(r,g,b)-Math.min(r,g,b)<31&&(r+g+b)/3>125)}
 const c=S.components({width:w,height:h,mask},Math.round(w*h*.25)).sort((a,b)=>b.n-a.n)[0];if(!c||c.n/(w*h)>.92||c.n/(c.w*c.h)<.72||c.w<w*.43||c.h<h*.45)return null;
 const rows=new Map();for(const k of c.points){let y=Math.floor(k/w),x=k%w,a=rows.get(y)||[w,0];a[0]=Math.min(a[0],x);a[1]=Math.max(a[1],x);rows.set(y,a)}
 const sample=(a,b)=>{let rs=[...rows].filter(([y,r])=>y>=a&&y<=b&&r[1]-r[0]>=c.w*.72);return rs.length>=2?[med(rs.map(v=>v[1][0])),med(rs.map(v=>v[1][1]))]:null};
 let t=sample(c.t+c.h*.12,c.t+c.h*.28),b=sample(c.t+c.h*.72,c.t+c.h*.88);if(!t||!b)return null;let top=c.t/h,bottom=(c.b+1)/h;return [[clamp(t[0]/w-.008,0,1),top],[clamp((t[1]+1)/w+.008,0,1),top],[clamp((b[1]+1)/w+.008,0,1),bottom],[clamp(b[0]/w-.008,0,1),bottom]]
}
function dateText(text,year){const m=String(text||'').trim().match(/^(\d{1,2})[.\/-](\d{1,2})(?:[.\/-](\d{4}))?$/);if(!m||!Number.isInteger(year)||year<1900||year>2099)return null;const y=m[3]?+m[3]:year,d=+m[1],mo=+m[2];if(y<1900||y>2099||mo<1||mo>12||d<1||d>31)return null;const z=new Date(Date.UTC(y,mo-1,d)),iso=z.toISOString().slice(0,10);return z.getUTCDate()===d&&z.getUTCMonth()===mo-1?iso:null}
function cropMask(m,cs){if(!cs.length)return m;const l=Math.max(0,Math.min(...cs.map(c=>c.l))-3),t=Math.max(0,Math.min(...cs.map(c=>c.t))-3),r=Math.min(m.width-1,Math.max(...cs.map(c=>c.r))+3),b=Math.min(m.height-1,Math.max(...cs.map(c=>c.b))+3),width=r-l+1,height=b-t+1,mask=new Uint8Array(width*height);for(let y=0;y<height;y++)mask.set(m.mask.subarray((y+t)*m.width+l,(y+t)*m.width+l+width),y*width);return {width,height,mask}}
function bare(m,learned){let cs=N.chars(m,learned);if(cs.length<1||cs.length>2)return null;const orig=S.components(m,4).filter(c=>c.n>=5&&c.h>=3);if(orig.length>2||cs.some(c=>c.h<8||c.p[0].d>9||c.p[0].p<.9||c.p[0].p-c.p[1].p<.35))return null;if(cs.length===2&&Math.min(cs[0].h,cs[1].h)/Math.max(cs[0].h,cs[1].h)<.70)return null;
 let t=cs.map(c=>c.p[0].d).join(''),h=+t;if(h>23)return null;return {kind:'start',a:h*60,source:'bare-hour'}
}
// A single staggered time is not two shifts. Retain all substantive marks;
// only a clean three/four-digit cell can produce a superscript candidate.
function single(m,learned=[]){
 if(!aux)return null;
 let cs=S.components(m,3).filter(c=>c.h>=3&&c.n>=5&&c.t>1&&c.b<m.height-2&&c.l>1&&c.r<m.width-2).sort((a,b)=>a.cx-b.cx);
 if(cs.length!==3&&cs.length!==4)return null;
 const n=cs.length,hh=cs.slice(0,n-2),mm=cs.slice(-2),avg=(a,k)=>a.reduce((s,c)=>s+c[k],0)/a.length,h=avg(hh,'h'),mh=avg(mm,'h');
 if(h<5||mh<h*.22||mh>h*1.35||avg(mm,'cy')>avg(hh,'cy')+h*.45||cs.slice(1).some((c,i)=>c.cx-cs[i].cx>h*1.55)||hh.length===2&&Math.min(...hh.map(c=>c.h))/Math.max(...hh.map(c=>c.h))<.55)return null;
 // Avoid treating unrelated slash/letter/overwriting as a digit.
 if(cs.some(c=>c.w/c.h>1.8))return null;
 const probs=cs.map(c=>auxPredict(m,c,learned));if(probs.some(p=>!p))return null;
 let all=[];function walk(i,d,score){if(i===n){const t=d.join(''),a=+t.slice(0,-2)*60+ +t.slice(-2);if(+t.slice(0,-2)<24&&+t.slice(-2)<60)all.push({d,t,a,score});return}for(const p of probs[i].filter(x=>x.d<10).slice(0,3))if(p.p>.025)walk(i+1,[...d,p.d],score+Math.log(p.p))}
 walk(0,[],0);all.sort((a,b)=>b.score-a.score);if(!all.length)return null;const p=all[0],margin=p.score-(all[1]?.score??p.score-5),ps=p.d.map((d,i)=>probs[i].find(x=>x.d===d).p),glyphs=cs.map(c=>{const f=N.features(m,c);return {sig:Array.from(f.slice(0,320),v=>String(clamp(Math.round(v*3),0,3))).join(''),aspect:f[320]}});
 return {kind:'start',a:p.a,parts:[{a:p.a,text:p.t,score:p.score,probs:ps,margin,chars:cs,glyphs}],confident:ps.every(v=>v>=.72)&&margin>.45&&probs.every((x,i)=>x[0].d===p.d[i]||x[0].p<.65)}
}
function read(raw,learned=[]){
 const base=A.read(raw,learned),m=ink(raw,true),g=ink(raw,false),masks=[m,g,S.ink(raw)],strong=[];
 if(base.value.annotation)return base;
 const candidates=[...masks, A.blue(g,raw,7)].map(z=>single(z,learned)).filter(Boolean);
 const counts=new Map();for(const r of candidates){let v=counts.get(r.a)||{a:r.a,n:0,strong:0,r};v.n++;if(r.confident){v.strong++;v.r=r}counts.set(r.a,v)}const ranked=[...counts.values()].sort((a,b)=>b.strong-a.strong||b.n-a.n);
 const best=ranked[0];if(base.value.kind!=='off'&&base.value.kind!=='work'&&best?.strong>=2&&best.n>=2&&!ranked.slice(1).some(x=>x.strong>0))return {value:{kind:'start',a:best.a,source:'superscript'},ml:best.r,options:[]};
 if(base.value.annotation)return base;
 let any=false;for(const z of masks){let c=S.components(z,3).filter(c=>c.n>=3&&c.h>=2);if(c.length){any=true;const cut=cropMask(z,c),factor=clamp(34/Math.max(7,med(c.map(v=>v.h))),1.5,3);
  if(cut.width*cut.height*factor*factor>300000)continue;const up=A.resize(cut,factor),r=N.read(up,learned);strong.push(r);if(base.value.kind==='unknown'&&S.cross(up))strong.push({kind:'off'});const b=bare(up,learned);if(b)strong.push({...b,bare:true})
 }}
 if(!any)return {...base,value:{kind:'unknown',blank:true},options:[]};
 if(base.value.kind==='off'||base.value.kind==='work'&&Number.isInteger(base.value.a)&&Number.isInteger(base.value.b))return base;
 if(ranked.length>=1&&candidates.length>=2&&base.value.kind==='work'&&(!Number.isInteger(base.value.a)||!Number.isInteger(base.value.b)))return {value:{kind:'unknown'},ml:best.r,options:[ranked.slice(0,3).map(v=>({minute:v.a,support:v.n,confirmed:v.strong}))]};
 if(candidates.length>=2&&base.value.kind==='start'&&best.a!==base.value.a&&best.strong>=1)return {value:{kind:'unknown'},ml:best.r,options:[ranked.slice(0,3).map(v=>({minute:v.a,support:v.n,confirmed:v.strong}))]};
 // More passes for low-resolution superscript minutes. A bare hour is a separate
 // notation; it is only offered if multiple passes agree and there is no split shift.
 const rs=strong.filter(v=>!v.bare),b=strong.filter(v=>v.bare);if(base.ml)rs.unshift(base.ml);
 if(base.value.kind==='unknown'&&rs.filter(v=>v.kind==='off').length>=2&&!rs.some(v=>v.annotation))return {value:{kind:'off',source:'shape'},ml:{kind:'off'},options:[]};
 const merged=A.merge(rs);
 if(merged.value.kind!=='unknown'&&(base.value.kind==='unknown'||base.value.kind===merged.value.kind))return merged;
 if(base.value.kind==='unknown'&&b.length>=2&&b.every(v=>v.a===b[0].a)&&!rs.some(v=>v.kind==='work'||v.kind==='start'))return {value:b[0],ml:null,options:[]};
 return {...base,options:ranked.length&&base.value.kind==='unknown'&&base.ml?.kind!=='work'?[ranked.slice(0,3).map(v=>({minute:v.a,support:v.n,confirmed:v.strong}))]:merged.options.length?merged.options:base.options}
}
return {load,auxPredict,single,layout,columns,fitRows,ink,read,bare,cropMask,rotate,orient,pageBounds,dateText}
});
