'use strict';
// Local image geometry only. No OCR model, inference service or image reconstruction.
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.SmartArt151=api})(typeof globalThis==='undefined'?this:globalThis,()=>{
 const clamp=(n,a,b)=>Math.max(a,Math.min(b,n));
 const full=()=>[0,0,1,1];
 const valid=r=>Array.isArray(r)&&r.length===4&&r.every(Number.isFinite)&&r[0]>=0&&r[1]>=0&&r[2]<=1&&r[3]<=1&&r[2]-r[0]>=.15-1e-8&&r[3]-r[1]>=.15-1e-8;
 function normalize(r){if(!Array.isArray(r)||r.length!==4||!r.every(Number.isFinite))return full();let [l,t,bottomX,bottomY]=r.map(n=>clamp(n,0,1));l=clamp(l,0,.85);t=clamp(t,0,.85);return [l,t,Math.min(1,Math.max(l+.15,bottomX)),Math.min(1,Math.max(t+.15,bottomY))]}
 function infer(data,w,h,mode){
  if(mode==='manual'||!Number.isInteger(w)||!Number.isInteger(h)||w<16||h<16||data.length!==w*h*4)return {rect:full(),kind:'whole'};
  const rgb=(x,y)=>{const i=(y*w+x)*4;return [data[i],data[i+1],data[i+2]]};
  const dist=(a,b)=>Math.max(...a.map((v,i)=>Math.abs(v-b[i])));
  const corners=[rgb(0,0),rgb(w-1,0),rgb(0,h-1),rgb(w-1,h-1)];
  const bg=corners[0],uniform=corners.every(x=>dist(x,bg)<35);
  let l=0,r=w,t=0,b=h;
  // Detect light or solid scanner margins, but avoid discarding normal edge detail.
  if(uniform){
   const col=x=>{let match=0;for(let y=0;y<h;y++)if(dist(rgb(x,y),bg)<29)match++;return match/h};
   const row=y=>{let match=0;for(let x=0;x<w;x++)if(dist(rgb(x,y),bg)<29)match++;return match/w};
   while(l<w*.37&&col(l)>.93)l++;
   while(r>w*.63&&col(r-1)>.93)r--;
   while(t<h*.23&&row(t)>.93)t++;
   while(b>h*.77&&row(b-1)>.93)b--;
   // A photograph with a continuous flat sky must not be cropped as a document.
   if((r-l)<w*.23||(b-t)<h*.54||((l+w-r)>w*.08&&(Math.abs(l-(w-r))>w*.24))){l=0;r=w;t=0;b=h}
  }
  const cw=r-l,ch=b-t,ratio=cw/ch;
  // Card-like portrait with a visible surrounding scanned margin or contrasting frame.
  const horizontalContrast=y=>{let n=0;if(y<=0||y>=h)return 0;for(let x=l;x<r;x++)if(dist(rgb(x,y),rgb(x,y-1))>32)n++;return n/cw};
  const lineIn=(a,z)=>{let hit=0;for(let y=Math.max(1,Math.round(t+ch*a));y<Math.min(h,Math.round(t+ch*z));y++)hit=Math.max(hit,horizontalContrast(y));return hit};
  const frameCue=lineIn(.015,.13)>.26&&lineIn(.82,.98)>.18,cardLike=ratio>.58&&ratio<.87&&((l+w-r)>w*.12||frameCue);
  if((mode==='full'||mode==='smart')&&cardLike){
   // Conservative crop within the art region. No text is erased or generated.
   // Look for a strong horizontal text/section boundary; otherwise use a generic card window.
   const yStart=t+Math.round(ch*.48),yEnd=t+Math.round(ch*.66);
   let candidate=-1,best=0;
   for(let y=yStart;y<yEnd;y++){
    let edges=0,light=0,dark=0;
    for(let x=Math.round(l+cw*.06);x<r-cw*.06;x++){
     const a=rgb(x,y),lum=(a[0]+a[1]+a[2])/3;
     if(lum>218)light++;if(lum<62)dark++;
     if(x>l&&dist(a,rgb(x-1,y))>70)edges++;
    }
    const score=(edges/cw)*Math.min(1,(light+dark)/Math.max(1,cw*.25));
    if(score>best){best=score;candidate=y}
   }
   const end=best>.16?clamp((candidate-t)/ch-.018,.45,.606):.61;
   return {rect:normalize([(l+cw*.04)/w,(t+ch*.105)/h,(r-cw*.04)/w,(t+ch*end)/h]),kind:'card'}
  }
  if(mode==='full')return {rect:full(),kind:'whole'};
  return {rect:normalize([l/w,t/h,r/w,b/h]),kind:uniform&&(l||t||r<w||b<h)?'margin':'whole'}
 }
 function pixels(rect,w,h){const [l,t,r,b]=normalize(rect),x=Math.floor(l*w),y=Math.floor(t*h);return [x,y,Math.max(1,Math.min(w-x,Math.ceil(r*w)-x)),Math.max(1,Math.min(h-y,Math.ceil(b*h)-y))]}
 // Deterministic local sample of the selected artwork: palette and visual cues, not semantic AI.
 function analyze(data,w,h){
  const hex=a=>'#'+a.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');
  const bins=new Map();let total=0,light=0,neutral=0,dark=0,blue=0,green=0,warm=0,pink=0,bright=0,edge=0,fx=0,fy=0,weight=0;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
   const i=(y*w+x)*4,r=data[i],g=data[i+1],b=data[i+2];if(data[i+3]<128)continue;
   const max=Math.max(r,g,b),min=Math.min(r,g,b),sat=max-min,l=.2126*r+.7152*g+.0722*b;
   total++;light+=l;neutral+=sat<24;dark+=l<66;bright+=l>205;
   blue+=b>r*1.12&&b>g*.98&&sat>22;green+=g>r*1.12&&g>b*1.05&&sat>25;warm+=r>g*1.08&&r>b*1.2&&sat>25;pink+=r>g*1.18&&b>g*1.08&&sat>30;
   let d=x>0?Math.abs(r-data[i-4])+Math.abs(g-data[i-3])+Math.abs(b-data[i-2]):0;edge+=d>110;
   const z=(sat*.45+Math.min(d,160)*.55+5)*(1-.35*Math.abs(x/(w-1||1)-.5));fx+=z*x;fy+=z*y;weight+=z;
   const key=[r,g,b].map(v=>Math.floor(v/40)).join(',');const bin=bins.get(key)||{score:0,n:0,rgb:[0,0,0]};
   bin.score+=(.25+sat/100)*(l>28&&l<232?1:.22);bin.n++;[r,g,b].forEach((v,j)=>bin.rgb[j]+=v);bins.set(key,bin);
  }
  total=Math.max(1,total);const dominant=[...bins.values()].sort((a,b)=>b.score-a.score)[0];
  const rgb=dominant?dominant.rgb.map(v=>v/dominant.n):[130,170,215],max=Math.max(...rgb),min=Math.min(...rgb),chroma=max-min;
  const accent=hex(rgb.map(v=>chroma<24?Math.max(164,v*.35+145):v*.58+112+(255-max)*.09));
  const base=hex(rgb.map(v=>12+v*.105)),panel=hex(rgb.map(v=>22+v*.145));
  const effect=neutral/total>.77&&bright/total>.28?'snow':neutral/total>.72&&dark/total>.22?'mist':green/total>.28?'pollen':pink/total>.24?'glow':blue/total>.28&&dark/total>.26?'stars':blue/total>.3?'rain':warm/total>.22?'spark':edge/total>.28?'glow':'mist';
  return {accent,base,panel,effect,x:clamp(Math.round(fx/Math.max(1,weight)/Math.max(1,w-1)*100),20,80),y:clamp(Math.round(fy/Math.max(1,weight)/Math.max(1,h-1)*100),20,80),strength:clamp(Math.round(5+10*(1-edge/total)*(.5+dark/total*.5)),5,14)};
 }
 // Same fit geometry as CSS object-fit + percentage transform origin; no stretching.
 function frameMove162(frame,width,height,ratio,dx,dy,scale=1,cover=false){
  const z=clamp(Number(frame.zoom)||100,35,250),next=clamp(z*(Number.isFinite(scale)&&scale>0?scale:1),35,250);
  if(![width,height,ratio,dx,dy].every(Number.isFinite)||width<=0||height<=0||ratio<=0)return {x:clamp(frame.x??50,0,100),y:clamp(frame.y??50,0,100),zoom:next};
  const fit=cover?Math.max(width/ratio,height):Math.min(width/ratio,height);
  const ax=width-fit*ratio*next/100,ay=height-fit*next/100;
  const step=(p,d,a)=>clamp((Number.isFinite(p)?p:50)+(Math.abs(a)>1?100*d/a:0),0,100);
  return {x:step(frame.x,dx,ax),y:step(frame.y,dy,ay),zoom:next}
 }
 return {full,valid,normalize,infer,pixels,analyze,frameMove162}
});
