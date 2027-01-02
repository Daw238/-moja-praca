/* Smart Scan 2.0: local, review-only image geometry and handwriting candidates. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Scan128=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
function crop(src,q,top=0,bottom=1,max=500){
 const W=src.width,H=src.height,p=q.map(([x,y])=>[x*W,y*H]),d=(a,b)=>Math.hypot(a[0]-b[0],a[1]-b[1]);
 const w0=(d(p[0],p[1])+d(p[2],p[3]))/2,h0=(d(p[0],p[3])+d(p[1],p[2]))/2*(bottom-top),scale=Math.min(1,max/Math.max(w0,h0));
 const width=Math.max(16,Math.round(w0*scale)),height=Math.max(16,Math.round(h0*scale)),data=new Uint8ClampedArray(width*height*4);
 // projective map (rather than an affine/bilinear stretch)
 const [a,b,c,e]=p,dx1=b[0]-c[0],dx2=e[0]-c[0],dy1=b[1]-c[1],dy2=e[1]-c[1],sx=a[0]-b[0]+c[0]-e[0],sy=a[1]-b[1]+c[1]-e[1],den=dx1*dy2-dx2*dy1;
 const g=Math.abs(den)>1e-6?(sx*dy2-dx2*sy)/den:0,h=Math.abs(den)>1e-6?(dx1*sy-sx*dy1)/den:0;
 for(let y=0;y<height;y++)for(let x=0;x<width;x++){const u=(x+.5)/width,v=top+(bottom-top)*(y+.5)/height,z=1+g*u+h*v;const xx=clamp(Math.round((a[0]+(b[0]*(1+g)-a[0])*u+(e[0]*(1+h)-a[0])*v)/z),0,W-1),yy=clamp(Math.round((a[1]+(b[1]*(1+g)-a[1])*u+(e[1]*(1+h)-a[1])*v)/z),0,H-1);const k=(yy*W+xx)*4,i=(y*width+x)*4;data.set(src.data.subarray(k,k+4),i)}
 return {width,height,data}
}
function ink(src,options={}){const {width:w,height:h,data}=src,n=w*h,gray=new Float32Array(n),sum=new Float64Array((w+1)*(h+1)),mask=new Uint8Array(n),stride=w+1;
 for(let y=0;y<h;y++){let s=0;for(let x=0;x<w;x++){let i=y*w+x;gray[i]=(data[i*4]+data[i*4+1]+data[i*4+2])/3;s+=gray[i];sum[(y+1)*stride+x+1]=sum[y*stride+x+1]+s}}
 const r=clamp(Math.round(options.radius||Math.min(w,h)*.07),4,24),deltaMin=options.delta??11;
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=y*w+x,l=Math.max(0,x-r),t=Math.max(0,y-r),rr=Math.min(w,x+r+1),bb=Math.min(h,y+r+1),mean=(sum[bb*stride+rr]-sum[t*stride+rr]-sum[bb*stride+l]+sum[t*stride+l])/((rr-l)*(bb-t)),delta=mean-gray[i],blue=data[i*4+2]-Math.min(data[i*4],data[i*4+1]);mask[i]=+(delta>deltaMin&&(blue>1||delta>(options.dark??25)))}
 return {width:w,height:h,mask}
}
function components(m,min=4){const {width:w,height:h,mask}=m,seen=new Uint8Array(mask.length),out=[];for(let i=0;i<mask.length;i++){if(!mask[i]||seen[i])continue;let q=[i],l=w,t=h,r=0,b=0;seen[i]=1;for(let j=0;j<q.length;j++){let k=q[j],x=k%w,y=Math.floor(k/w);l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y);for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){let X=x+dx,Y=y+dy,v=Y*w+X;if(X>=0&&X<w&&Y>=0&&Y<h&&mask[v]&&!seen[v]){seen[v]=1;q.push(v)}}}if(q.length>=min)out.push({l,t,r,b,w:r-l+1,h:b-t+1,n:q.length,points:q,cx:(l+r)/2,cy:(t+b)/2})}return out}
function clean(m){const mask=new Uint8Array(m.mask.length);for(const c of components(m,Math.max(3,Math.round(Math.min(m.width,m.height)/35))))for(const i of c.points)mask[i]=1;return {...m,mask}}
function line(m){const {width:w,height:h}=m;let best=null;
 const cs=components(m,5).filter(c=>c.h>=Math.max(14,Math.min(w,h)*.20)&&c.w>=Math.max(7,Math.min(w,h)*.10)&&c.h/c.w<4&&c.h/c.w>.55);
 for(const c of cs){let mx=0,my=0;for(const k of c.points){mx+=k%w;my+=Math.floor(k/w)}mx/=c.n;my/=c.n;let xx=0,yy=0,xy=0;for(const k of c.points){const x=k%w-mx,y=Math.floor(k/w)-my;xx+=x*x;yy+=y*y;xy+=x*y}
 let slope=xy/xx,corr=xy/Math.sqrt(xx*yy);if(corr>-.88||slope>-.53||slope<-3.5)continue;const k=my-slope*mx;const residual=c.points.filter(i=>Math.abs(Math.floor(i/w)-slope*(i%w)-k)<3).length/c.n;if(residual<.67)continue;const score=c.h*residual;if(!best||score>best.score)best={slope,k,score,points:c.points,whole:residual>.88}}
 return best
}
function split(m){const s=line(m);if(!s)return null;let left=new Uint8Array(m.mask.length),right=new Uint8Array(m.mask.length);const remove=new Set(s.whole?s.points:[]);for(let y=0;y<m.height;y++)for(let x=0;x<m.width;x++){let i=y*m.width+x,d=y-s.slope*x-s.k;if(m.mask[i]&&!remove.has(i)&&Math.abs(d)>2){(d<0?left:right)[i]=1}}return [clean({...m,mask:left}),clean({...m,mask:right})]}
function group(m){const cs=components(m,5).filter(c=>c.l>0&&c.r<m.width-1&&c.t>0&&c.b<m.height-1);if(!cs.length)return [];const mid=cs.map(c=>c.h).sort((a,b)=>a-b)[Math.floor(cs.length/2)];const sorted=cs.slice().sort((a,b)=>a.t-b.t);let groups=[],end=-Infinity;for(const c of sorted){if(c.t-end>Math.max(6,mid*.47))groups.push([]);groups[groups.length-1].push(c);end=Math.max(end,c.b)}
 return groups.map(g=>{let mask=new Uint8Array(m.mask.length);for(const c of g)for(const i of c.points)mask[i]=1;return {...m,mask}})
}
function raster(m,scale=3,pad=14){let cs=components(m,4);if(!cs.length)return null;const l=Math.min(...cs.map(c=>c.l)),t=Math.min(...cs.map(c=>c.t)),r=Math.max(...cs.map(c=>c.r)),b=Math.max(...cs.map(c=>c.b)),width=(r-l+1)*scale+2*pad,height=(b-t+1)*scale+2*pad,data=new Uint8ClampedArray(width*height*4).fill(255);for(let y=pad;y<height-pad;y++)for(let x=pad;x<width-pad;x++)if(m.mask[(t+Math.floor((y-pad)/scale))*m.width+l+Math.floor((x-pad)/scale)]){let i=(y*width+x)*4;data[i]=data[i+1]=data[i+2]=0}return {width,height,data}}
function cross(m){const cs=components(m,7);if(!cs.length||cs.length>3||cs.reduce((n,c)=>n+c.n,0)>800)return false;const pts=cs.flatMap(c=>c.points.map(k=>[k%m.width,Math.floor(k/m.width)])),l=Math.min(...pts.map(p=>p[0])),r=Math.max(...pts.map(p=>p[0])),t=Math.min(...pts.map(p=>p[1])),b=Math.max(...pts.map(p=>p[1])),w=r-l+1,h=b-t+1;if(w<6||h<6||pts.length>800||w/h<.50||w/h>1.9||pts.length/(w*h)>.53)return false;
 const norm=pts.map(([x,y])=>[(x-l)/(w-1),(y-t)/(h-1)]),lines=[];for(const sign of [-1,1]){let best=null;for(let slope=.25;slope<=3.1;slope+=.12){let m=slope*sign;const candidates=new Set(norm.map(([x,y])=>Math.round((y-m*x)*20)/20));for(let intercept of candidates){const hits=norm.filter(([x,y])=>Math.abs(y-m*x-intercept)/Math.hypot(1,m)<.09);if(hits.length<norm.length*.17)continue;const span=Math.max(...hits.map(x=>x[0]))-Math.min(...hits.map(x=>x[0]));if(span<.48)continue;if(!best||hits.length>best.n)best={m,intercept,n:hits.length}}}if(!best)return false;lines.push(best)}
 const [a,c]=lines,x=(a.intercept-c.intercept)/(c.m-a.m),y=a.m*x+a.intercept;if(x<.16||x>.84||y<.12||y>.88)return false;return norm.filter(([x,y])=>lines.some(z=>Math.abs(y-z.m*x-z.intercept)/Math.hypot(1,z.m)<.11)).length/norm.length>.86
}
function rowBounds(m,n){const p=new Float32Array(m.height),cs=components(m,5);for(const c of cs)for(const i of c.points)p[Math.floor(i/m.width)]++;const result=[0];for(let j=1;j<n;j++){let ideal=j*m.height/n,r=Math.floor(m.height/n*.23),best=ideal,score=Infinity;for(let y=Math.max(1,Math.floor(ideal-r));y<Math.min(m.height-1,ideal+r);y++){let s=(p[y-1]+p[y]+p[y+1])/(m.width||1)+Math.abs(y-ideal)/Math.max(1,r)*.03;if(s<score){score=s;best=y}}result.push(best/m.height)}result.push(1);return result}
// Hand-authored geometric digit prototypes. Distances are proposals, not probabilities.
const glyphs=[
 ['.48,0 .17,.08 0,.42 .06,.82 .37,1 .78,.9 1,.57 .89,.14 .48,0','.5,0 .13,.15 0,.55 .16,.94 .55,1 .88,.76 1,.35 .74,.02 .5,0'],
 ['.52,0 .5,1','0,.23 .3,.13 .6,0 .75,.53 1,1','0,.24 .78,0 .71,1','0,.21 .56,0 .5,1|.08,1 1,1'],
 ['0,.22 .14,.05 .59,0 .92,.12 1,.3 .75,.52 .1,.93 1,1','0,.17 .35,0 .78,.04 1,.22 .84,.37 .03,.88 .36,.98 1,1'],
 ['0,.12 .42,0 .83,.09 .96,.27 .69,.44 .4,.48 .78,.51 1,.76 .81,.93 .39,1 0,.88','.08,.03 .72,0 .93,.16 .56,.39 .37,.45 .83,.49 1,.7 .83,.93 .38,1 .03,.9','0,.15 .43,0 .72,.08 .6,.28 .45,.4 .88,.43 1,.65 .7,.86 0,1'],
 ['.2,0 0,.59 .99,.59|.74,.07 .74,1','0,0 .17,.5 .9,.43 .23,.5 .22,.64|.4,0 .35,1','.3,0 0,.57 1,.55|.75,.0 .75,1','.28,0 .02,.55 .9,.5|.56,0 .56,1'],
 ['1,0 .15,.02 .04,.46 .65,.41 1,.6 .87,.9 .49,1 0,.88','1,0 .15,0 .0,.48 .48,.43 .91,.55 .95,.83 .55,1 .0,.93'],
 ['.89,0 .41,.08 .12,.33 0,.66 .1,.9 .47,1 .86,.9 1,.66 .81,.47 .38,.44 .06,.6'],
 ['0,.05 1,0 .48,.55 .2,1','0,0 1,.05 .31,1|.15,.49 .85,.48'],
 ['.5,.0 .15,.04 0,.24 .24,.43 .77,.61 1,.81 .8,.96 .49,1 .14,.93 0,.77 .2,.57 .76,.38 .94,.18 .75,.03 .5,0'],
 ['.91,.54 .58,.56 .19,.47 0,.25 .12,.07 .53,0 .88,.12 1,.46 .82,.78 .39,1']
];
function normalize(points){let l=Math.min(...points.map(p=>p[0])),r=Math.max(...points.map(p=>p[0])),t=Math.min(...points.map(p=>p[1])),b=Math.max(...points.map(p=>p[1]));return points.map(p=>[(p[0]-l)/Math.max(1e-6,r-l),(p[1]-t)/Math.max(1e-6,b-t)])}
const prototypes=glyphs.flatMap((forms,d)=>forms.map(f=>{let points=[];for(const stroke of f.split('|')){let p=stroke.split(' ').map(v=>v.split(',').map(Number));for(let j=1;j<p.length;j++)for(let k=0;k<=12;k++)points.push(p[j-1].map((x,i)=>x+(p[j][i]-x)*k/12))}return {d,points}}));
function grid(points){let grid=new Float32Array(12*16);for(const [x,y] of points){const i=Math.round(x*11),j=Math.round(y*15);grid[j*12+i]=1}return grid}
function gridDist(a,b){let va=[],vb=[];for(let i=0;i<192;i++){if(a[i])va.push([i%12,Math.floor(i/12)]);if(b[i])vb.push([i%12,Math.floor(i/12)])}if(!va.length||!vb.length)return 100;const directed=(u,v)=>u.reduce((n,[x,y])=>n+Math.min(...v.map(([xx,yy])=>Math.hypot((x-xx)/11,(y-yy)/15))),0)/u.length;return (directed(va,vb)+directed(vb,va))/2}
for(const p of prototypes)p.grid=grid(p.points)
function digit(m,c,learned=[]){
 const pts=c.points.filter((_,i)=>i%Math.max(1,Math.ceil(c.points.length/800))===0).map(k=>[k%m.width,Math.floor(k/m.width)]);
 if(c.w/c.h<.18&&c.h>=5)return {d:1,score:.04,margin:.16,grid:Array.from(grid(normalize(pts))).join('')};
 const g=grid(normalize(pts)),scores=Array(10).fill(10);for(const p of prototypes){let s=gridDist(g,p.grid);if(p.d===1)s+=.06;if(p.d===0&&c.w/c.h<.35)s+=.04;scores[p.d]=Math.min(scores[p.d],s)}
 for(const p of learned||[]){if(!Number.isInteger(p.d)||p.d<0||p.d>9||typeof p.sig!=='string'||p.sig.length!==192)continue;const s=gridDist(g,Array.from(p.sig,Number));scores[p.d]=Math.min(scores[p.d],s*.8)}
 const ordered=scores.map((score,d)=>({d,score})).sort((a,b)=>a.score-b.score);return {...ordered[0],margin:ordered[1].score-ordered[0].score,grid:Array.from(g).join(''),options:ordered.slice(0,3)}
}
function digits(m,learned=[]){let cs=components(m,5).filter(c=>c.h>=5&&c.w>=2&&c.n>=7&&!(c.h>=25&&c.w>=15&&c.n/(c.w*c.h)<.13));
 // Ignore tiny edge fragments; a substantial clipped entry stays ambiguous.
 cs=cs.filter(c=>!(c.l===0||c.r===m.width-1||c.t===0||c.b===m.height-1));
 if(!cs.length||cs.length>40)return [];
 const large=cs.map(c=>c.h).sort((a,b)=>b-a)[0];cs=cs.filter(c=>c.h>=large*.20);
 // A touching pair of round digits may be separated at its narrowest vertical join.
 let expanded=[];for(const c of cs){if(c.w/c.h>1.10&&c.w>13){let best=-1,bn=Infinity;for(let x=c.l+Math.floor(c.w*.38);x<=c.l+Math.floor(c.w*.62);x++){let n=c.points.filter(k=>k%m.width===x).length;if(n<bn){bn=n;best=x}}if(best>=0&&bn<=c.h*.28){for(const side of [0,1]){let points=c.points.filter(k=>side?k%m.width>best:k%m.width<=best);let xx=points.map(k=>k%m.width),yy=points.map(k=>Math.floor(k/m.width));let l=Math.min(...xx),r=Math.max(...xx),t=Math.min(...yy),b=Math.max(...yy);expanded.push({points,l,r,t,b,w:r-l+1,h:b-t+1,n:points.length,cx:(l+r)/2,cy:(t+b)/2})}continue}}expanded.push(c)}
 return expanded.sort((a,b)=>a.cx-b.cx).map(c=>({...digit(m,c,learned),c}))
}
function timeCandidate(m,learned=[]){const ds=digits(m,learned);if(ds.length!==3&&ds.length!==4&&ds.length!==1&&ds.length!==2)return null;let text=ds.map(d=>d.d).join('');let a=ds.length<=2?+text*60:+text.slice(0,-2)*60+ +text.slice(-2);if(ds.length>2&&+text.slice(-2)>=60||a>=1440||ds.some(d=>d.score>.21))return null;return {a,ds,uncertain:ds.some(d=>d.margin<.025||d.score>.13)}}
function parts(m){m=clean(m);let s=split(m);if(s&&s.every(x=>components(x,6).length>=2))return s;let g=group(m);return g.length===2&&g.every(x=>components(x,6).length>=2)?g:[m]}
function handwriting(m,learned=[]){m=clean(m);if(cross(m))return {kind:'off',source:'shape'};const gs=parts(m),ds=gs.map(g=>digits(g,learned)),ts=gs.map(g=>timeCandidate(g,learned));return {kind:'unknown',parts:gs,digits:ds,times:ts}}
function compose(m,ds=digits(m)){if(ds.length!==3&&ds.length!==4)return null;const width=ds.length*42+20,height=65,data=new Uint8ClampedArray(width*height*4).fill(255);for(let n=0;n<ds.length;n++){let c=ds[n].c,mask=new Set(c.points),wid=clamp(Math.round(c.w/c.h*40),7,36);for(let y=0;y<40;y++)for(let x=0;x<wid;x++){let xx=c.l+Math.floor(x/wid*c.w),yy=c.t+Math.floor(y/40*c.h);if(mask.has(yy*m.width+xx)){let k=((y+10)*width+10+n*42+x)*4;data[k]=data[k+1]=data[k+2]=0}}}return {width,height,data}}
function glyphMemory(a){return Array.isArray(a)?a.filter(x=>x&&Number.isInteger(x.d)&&x.d>=0&&x.d<=9&&typeof x.sig==='string'&&/^[01]{192}$/.test(x.sig)).slice(0,160):[]}
function learnGlyphs(old,groups,minutes){let a=glyphMemory(old);if(!Array.isArray(groups)||!Array.isArray(minutes)||groups.length!==minutes.length)return a;for(let i=0;i<groups.length;i++){let v=minutes[i],g=groups[i];if(!Number.isInteger(v)||v<0||v>=1440||!Array.isArray(g))continue;let h=Math.floor(v/60),m=v%60,hh=String(h),mm=String(m).padStart(2,'0'),t=g.length===4?hh.padStart(2,'0')+mm:hh+mm;if(g.length!==t.length||g.length<3||g.length>4)continue;for(let j=0;j<g.length;j++){let sig=g[j].grid;if(typeof sig==='string'&&/^[01]{192}$/.test(sig))a.unshift({d:+t[j],sig})}}return glyphMemory(a.filter((p,i)=>!a.slice(0,i).some(q=>q.d===p.d&&q.sig===p.sig)))}
function fromLearned(ds,learned){if(![3,4].includes(ds.length)||!learned.length)return null;let text='';for(const d of ds){if(!d.grid){if(d.d===1&&d.score===.04){text+='1';continue}return null}let g=Array.from(d.grid,Number),scores=Array(10).fill(10);for(const p of learned)scores[p.d]=Math.min(scores[p.d],gridDist(g,Array.from(p.sig,Number)));let a=scores.map((s,d)=>({s,d})).sort((x,y)=>x.s-y.s);if(a[0].s>.085||a[1].s-a[0].s<.013)return null;text+=a[0].d}const h=+text.slice(0,-2),m=+text.slice(-2);return h<24&&m<60?h*60+m:null}
function signature(m){m=clean(m);const cs=components(m,5);if(!cs.length)return null;const l=Math.min(...cs.map(c=>c.l)),r=Math.max(...cs.map(c=>c.r)),t=Math.min(...cs.map(c=>c.t)),b=Math.max(...cs.map(c=>c.b));if(r-l<5||b-t<5)return null;let cells=new Uint8Array(192);for(let y=0;y<12;y++)for(let x=0;x<16;x++){let hit=0,n=0;for(let yy=Math.floor(t+y*(b-t+1)/12);yy<Math.ceil(t+(y+1)*(b-t+1)/12);yy++)for(let xx=Math.floor(l+x*(r-l+1)/16);xx<Math.ceil(l+(x+1)*(r-l+1)/16);xx++){hit+=m.mask[yy*m.width+xx]||0;n++}cells[y*16+x]=+(hit/Math.max(1,n)>.13)}let hex='';for(let i=0;i<192;i+=4){let a=0;for(let j=0;j<4;j++)a=(a<<1)+cells[i+j];hex+=a.toString(16)}return /^(0+|f+)$/.test(hex)?null:hex}
// A bare hour is a review option only, never a confirmed time or a full shift.
// For OCR only. Preserve the original pixels for preview, learned signatures and corrections.
function withoutRules246(src){
 const {width:w,height:h,data}=src;
 if(w<32||h<24)return src;
 function edge(n,len,start,step,across){
  let cut=0;
  const limit=Math.min(8,Math.floor(n*.10));
  for(let i=0;i<limit;i++){
   let hits=0;
   for(let j=0;j<len;j++){
    const p=(start+i*step+j*across)*4;
    if(data[p+3]>160&&data[p]+data[p+1]+data[p+2]<360)hits++
   }
   if(hits>=len*.9)cut=i+1;
   else if(cut||i>=1)break
  }
  return cut
 }
 const l=edge(w,h,0,1,w),r=edge(w,h,w-1,-1,w),t=edge(h,w,0,w,1),b=edge(h,w,(h-1)*w,-w,1);
 if(!(l||r||t||b))return src;
 const width=w-l-r,height=h-t-b,pixels=new Uint8ClampedArray(width*height*4);
 for(let y=0;y<height;y++){
  const p=((y+t)*w+l)*4;
  pixels.set(data.subarray(p,p+width*4),y*width*4)
 }
 return {width,height,data:pixels}
}
function reviewHour242(raw,m){
 const text=String(raw||'').trim();
 if(!/^(?:[01]?\d|2[0-3])$/.test(text))return null;
 const marks=components(clean(m),7);
 if(marks.length!==text.length||marks.some(c=>c.h<4||c.w>c.h*1.6))return null;
 return Number(text)*60
}
function safeRaw(raw,m,result,parse){const v=parse(raw),s=String(raw).trim();if(v.kind==='off'&&components(clean(m),7).length!==1)return {kind:'unknown'};if(v.kind==='work'&&!/(?:\d{3,4}|\d{1,2}[:. ]\d{2})[\s/–—-]+(?:\d{3,4}|\d{1,2}[:. ]\d{2})/.test(s))return {kind:'unknown'};if(v.kind==='start'&&(result.parts?.length>1||(!/[:.]|\d{3,4}/.test(s)&&(result.digits?.[0]?.length!==2||s.length!==2))))return {kind:'unknown'};return v}
function validBounds(a,n){return Array.isArray(a)&&a.length===n+1&&a[0]===0&&a[n]===1&&a.every((v,i)=>Number.isFinite(v)&&v>=0&&v<=1&&(!i||v-a[i-1]>=.006))}
function centerQuad(a,b,width,n=7){let dx=b[0]-a[0],dy=b[1]-a[1],l=Math.hypot(dx,dy);if(l<.12||dy<=0)return null;let x=width/2,y=dy/(2*Math.max(1,n-1)); // first/last day center, keep borders beyond their centers
 return [[a[0]-x,a[1]-y],[a[0]+x,a[1]-y],[b[0]+x,b[1]+y],[b[0]-x,b[1]+y]].map(p=>p.map(v=>clamp(v,0,1)))}
return {crop,ink,components,clean,split,group,raster,cross,rowBounds,handwriting,digits,timeCandidate,gridDist,parts,compose,glyphMemory,learnGlyphs,fromLearned,validBounds,centerQuad,signature,safeRaw,reviewHour242,withoutRules246}
});
