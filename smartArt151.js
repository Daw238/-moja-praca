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
 // Living Art: original procedural overlay motifs, independent of photo/source bytes.
 const catalog163=[
 ['cosmos','meteor','Meteory','Meteors','Метеори'],['cosmos','nebula','Mgławica','Nebula','Туманність'],['cosmos','aurora','Zorza polarna','Aurora','Полярне сяйво'],['cosmos','constellation','Gwiazdozbiory','Constellations','Сузір’я'],['cosmos','stardust','Kosmiczny pył','Stardust','Зоряний пил'],
 ['nature','fireflies','Świetliki','Fireflies','Світлячки'],['nature','leaves','Liście','Leaves','Листя'],['nature','sakura','Sakura','Cherry blossoms','Сакура'],['nature','sunrays','Promienie słońca','Sun rays','Сонячні промені'],['nature','grass','Kołysząca się trawa','Swaying grass','Трава на вітрі'],
 ['magic','phantom','Widmowa aura','Spectral aura','Примарна аура'],['magic','vortex','Wir energii','Energy vortex','Вихор енергії'],['magic','runes','Magiczne runy','Magic runes','Магічні руни'],['magic','shield','Pole energii','Energy field','Енергетичне поле'],['magic','wave','Fale światła','Light waves','Світлові хвилі'],
 ['dynamic','lightning','Błyskawice','Lightning','Блискавки'],['dynamic','neon','Neonowe impulsy','Neon pulses','Неонові імпульси'],['dynamic','embers','Żar i iskry','Glowing embers','Жар та іскри'],['dynamic','glassrain','Deszcz na szybie','Rain on glass','Дощ на склі'],['dynamic','speed','Smugi prędkości','Speed trails','Смуги швидкості'],
 ['premium','holo','Hologram','Hologram','Голограма'],['premium','depth','Głębia światła','Light depth','Глибина світла'],['premium','diamond','Diamentowe refleksy','Diamond glints','Діамантові відблиски'],['premium','foil','Kolorowa folia','Rainbow foil','Кольорова фольга'],['premium','pearl','Perłowy blask','Pearl shimmer','Перламутрове сяйво'],
 ['ambient','snowfall','Śnieżyca','Snowfall','Снігопад'],['ambient','fog','Warstwowa mgła','Layered fog','Шаруватий туман'],['ambient','water','Falująca woda','Water ripples','Водяні хвилі'],['ambient','clouds','Chmury','Clouds','Хмари'],['ambient','shadows','Ruchome cienie','Moving shadows','Рухомі тіні']
 ];
 const legacy163={spark:'fireflies',stars:'constellation',rain:'glassrain',mist:'fog',snow:'snowfall',pollen:'sakura',glow:'pearl',none:null};
 const effectIds163=new Set(catalog163.map(a=>a[1]));
 function autoMotion163(effect){
  return ({spark:['embers','sunrays'],stars:['constellation','meteor','nebula'],rain:['glassrain','neon'],mist:['fog','pearl'],snow:['snowfall','diamond'],pollen:['fireflies','sakura'],glow:['holo','diamond'],none:[]})[effect]||['fog','pearl'];
 }
 function motion163(raw,legacy='spark',auto=false){
  const o=raw&&typeof raw==='object'?raw:{};const ids=Array.isArray(o.ids)?[...new Set(o.ids.filter(x=>effectIds163.has(x)))].slice(0,3):auto?autoMotion163(legacy):legacy163[legacy]?[legacy163[legacy]]:[];
  return {auto:typeof o.auto==='boolean'?o.auto:!!auto,ids,intensity:clamp(Number.isFinite(o.intensity)?o.intensity:65,10,100),speed:clamp(Number.isFinite(o.speed)?o.speed:100,40,160),interactive:o.interactive!==false,tilt:o.tilt===true};
 }
 function budget163(mode,hidden=false,reduced=false,mini=false){
  if(hidden||reduced||mode==='0'||mode==='eco')return {fps:0,size:0,detail:0};
  return mini?{fps:7,size:112,detail:4}:mode==='2'?{fps:30,size:480,detail:12}:{fps:18,size:360,detail:8};
 }
 function drawMotion163(c,w,h,ids,t,accent='#b9ccff',intensity=65,detail=8,pointer={}){
  c.clearRect(0,0,w,h);if(!w||!h||!ids.length)return;
  const W=320,H=200,TAU=Math.PI*2,mod=(a,b)=>((a%b)+b)%b,rand=(i,k=1)=>mod(Math.sin(i*127.1+k*311.7)*43758.5453,1),wave=(x)=>.5+.5*Math.sin(x);
  const a=clamp(intensity/100,0,1)/Math.sqrt(ids.length);
  const px=(Number.isFinite(pointer.x)?pointer.x:0)*12,py=(Number.isFinite(pointer.y)?pointer.y:0)*9;
  const rgba=(hex,v)=>/^#[0-9a-f]{6}$/i.test(hex)?hex+Math.round(clamp(v,0,1)*255).toString(16).padStart(2,'0'):'#b9ccff66';
  const dot=(x,y,r,col)=>{c.fillStyle=col;c.beginPath();c.arc(x,y,r,0,TAU);c.fill()};
  const line=(x,y,X,Y,col,width=1)=>{c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.moveTo(x,y);c.lineTo(X,Y);c.stroke()};
  const glow=(x,y,r,col)=>{const g=c.createRadialGradient(x,y,0,x,y,Math.max(1,r));g.addColorStop(0,col);g.addColorStop(1,'#00000000');c.fillStyle=g;c.fillRect(x-r,y-r,2*r,2*r)};
  const ring=(x,y,r,col,width=1)=>{c.strokeStyle=col;c.lineWidth=width;c.beginPath();c.ellipse(x,y,r,r*.65,0,0,TAU);c.stroke()};
  const star=(x,y,r,col)=>{line(x-r,y,x+r,y,col,1);line(x,y-r,x,y+r,col,1);dot(x,y,1.3,'#ffffffaa')};
  const ribbon=(base,amp,phase,color,width=2)=>{c.beginPath();for(let x=-15;x<=W+15;x+=8){const y=base+Math.sin(x*.027+phase)*amp+Math.sin(x*.056-phase*.5)*amp*.25;x===-15?c.moveTo(x,y):c.lineTo(x,y)}c.strokeStyle=color;c.lineWidth=width;c.stroke()};
  c.save();c.scale(w/W,h/H);c.lineCap='round';
  for(const [j,id] of ids.entries()){
   if(!effectIds163.has(id))continue;c.save();c.globalAlpha=a;c.translate(px*(j+1)/3,py*(j+1)/3);
   switch(id){
    case 'meteor':for(let i=0;i<Math.max(3,detail/2);i++){let p=mod(t*.17+rand(i,2),1),x=rand(i,3)*W+90-220*p,y=rand(i,4)*90+145*p;const g=c.createLinearGradient(x,y,x+65,y-36);g.addColorStop(0,'#fff8df');g.addColorStop(1,'#ffffff00');line(x,y,x+65,y-36,g,1.7);glow(x,y,11,'#ffd3a388')}break;
    case 'nebula':for(let i=0;i<4;i++){let x=160+Math.sin(t*.13+i*2)*100,y=60+Math.cos(t*.17+i)*55;glow(x,y,95,rgba(i%2?accent:'#8b5dff',.38))}break;
    case 'aurora':for(let i=0;i<6;i++)ribbon(34+i*7,19,t*.38+i*.2,rgba(i%2?'#67f6ae':accent,.22),9);break;
    case 'constellation':{let p=[];for(let i=0;i<detail;i++)p.push([rand(i,2)*W,rand(i,3)*H*.8]);for(let i=1;i<p.length;i++){if(Math.hypot(p[i][0]-p[i-1][0],p[i][1]-p[i-1][1])<120)line(...p[i-1],...p[i],rgba(accent,.24));star(...p[i],2+3*wave(t*1.6+i),'#e7eaffbb')}break}
    case 'stardust':for(let i=0;i<detail*2;i++){let r=15+rand(i,3)*120,q=t*.12+rand(i,4)*TAU;dot(180+Math.cos(q)*r,90+Math.sin(q)*r*.58,1+rand(i,5)*1.8,rgba(accent,.38+.55*wave(t+i)))}break;
    case 'fireflies':for(let i=0;i<detail;i++){let x=rand(i,2)*W+12*Math.sin(t*.8+i),y=rand(i,3)*H+8*Math.cos(t*.63+i);glow(x,y,8+8*wave(t+i),'#fff3a788');dot(x,y,1.4,'#fff6bb')}break;
    case 'leaves':case 'sakura':for(let i=0;i<detail;i++){let x=mod(rand(i,2)*W+t*10+12*Math.sin(t+i),W),y=mod(rand(i,3)*H+t*(7+i%3),H);c.save();c.translate(x,y);c.rotate(t*.7+i);c.fillStyle=id==='leaves'?['#e1a34b','#ac714e','#a6cf76'][i%3]:['#ffc3dd','#f8a6c5','#ffe6f4'][i%3];c.beginPath();c.ellipse(0,0,4.4,id==='leaves'?2.1:3.3,0,0,TAU);c.fill();if(id==='leaves')line(-3,0,3,0,'#fff3a888',.7);c.restore()}break;
    case 'sunrays':for(let i=0;i<5;i++){const x=230+(i-2)*23+Math.sin(t*.25+i)*9,g=c.createLinearGradient(x,0,x-95,H);g.addColorStop(0,'#fff2b577');g.addColorStop(1,'#fff2b500');c.fillStyle=g;c.beginPath();c.moveTo(x-7,0);c.lineTo(x+7,0);c.lineTo(x-65,H);c.lineTo(x-130,H);c.fill()}break;
    case 'grass':for(let i=0;i<detail*2;i++){let x=i*W/(detail*2),hh=12+rand(i,2)*28;c.strokeStyle=rgba(i%2?'#8fba68':'#bfd798',.65);c.lineWidth=1.6;c.beginPath();c.moveTo(x,H+1);c.quadraticCurveTo(x,H-hh*.6,x+9*Math.sin(t*.8+i*.55),H-hh);c.stroke()}break;
    case 'phantom':for(let i=0;i<4;i++){let x=190+Math.cos(t*.45+i)*60,y=95+Math.sin(t*.6+i)*40;glow(x,y,45,rgba(i%2?accent:'#b56dff',.43));ribbon(95+i*15,14,t*.5+i,rgba(accent,.22),3)}break;
    case 'vortex':for(let i=0;i<detail*2;i++){let r=mod(i*9+t*12,105),q=i*2.39+t*.75;dot(190+Math.cos(q)*r,92+Math.sin(q)*r*.63,1.2+rand(i)*2,rgba(accent,.8))}break;
    case 'runes':for(let i=0;i<7;i++){let q=i/7*TAU+t*.12,x=185+Math.cos(q)*75,y=100+Math.sin(q)*47;c.save();c.translate(x,y);c.rotate(q);c.strokeStyle=rgba(accent,.72);c.lineWidth=1.4;c.strokeRect(-4,-6,8,12);line(-4,6,4,-6,rgba(accent,.9));line(-4,-3,4,3,rgba(accent,.7));c.restore()}ring(185,100,62,rgba(accent,.33));break;
    case 'shield':for(let i=0;i<4;i++){let r=26+mod(t*13+i*28,112);ring(190,100,r,rgba(accent,(1-r/140)*.8),1.8)}break;
    case 'wave':for(let i=0;i<4;i++)ribbon(60+i*31,12,t*.8+i,rgba(i%2?accent:'#e3f3ff',.57),2.1);break;
    case 'lightning':{let cycle=mod(t,7);if(cycle<.5){let x=220+Math.sin(Math.floor(t/7)*5)*52,y=-4;for(let i=0;i<6;i++){let X=x+Math.sin(i*7+Math.floor(t/7))*24,Y=y+30;line(x,y,X,Y,'#c5dbff99',5);line(x,y,X,Y,'#ffffffdd',1.5);x=X;y=Y}}break}
    case 'neon':for(let i=0;i<4;i++){let y=mod(t*20+i*43,H);line(100,y,315,y,rgba(i%2?accent:'#64efd8',.36),4);line(190,y,315,y,'#ffffff66',1)}break;
    case 'embers':for(let i=0;i<detail;i++){let p=mod(t*.12+rand(i,2),1),x=rand(i,3)*W+Math.sin(p*7+i)*16,y=H-p*H;glow(x,y,6,'#ffb34e99');dot(x,y,1.2,'#fff3a9')}break;
    case 'glassrain':for(let i=0;i<detail;i++){let x=rand(i,2)*W,y=mod(rand(i,3)*H+t*(22+i%4*7),H);line(x,y-13,x-2,y,'#badfff55',1.3);dot(x-2,y,2,'#d7f0ff9a')}break;
    case 'speed':for(let i=0;i<detail;i++){let p=mod(t*.55+rand(i,2),1),y=rand(i,3)*H,x=W-p*W;line(x,y,x+30+40*p,y,rgba(accent,.55),.8+i%2)}break;
    case 'holo':{const g=c.createLinearGradient(0,0,W,H);for(let i=0;i<=6;i++)g.addColorStop(i/6,'hsla('+mod(t*20+i*58,360)+',85%,65%,.21)');c.fillStyle=g;c.fillRect(0,0,W,H);for(let i=0;i<4;i++)line(i*80+mod(t*10,80),0,i*80+mod(t*10,80)-70,H,'#ffffff28',1);break}
    case 'depth':for(let i=0;i<detail;i++){let z=mod(rand(i,2)+t*.05,1),x=rand(i,3)*W+px*z*2,y=rand(i,4)*H+py*z*2;glow(x,y,3+z*13,rgba(accent,.17+z*.25));dot(x,y,.5+z*1.2,'#f3f5ff88')}break;
    case 'diamond':for(let i=0;i<detail;i++){let s=wave(t*1.2+i*2);if(s>.5){let x=rand(i,2)*W,y=rand(i,3)*H;glow(x,y,12*s,rgba(accent,.4));star(x,y,5*s,'#ffffffdd')}}break;
    case 'foil':{const p=mod(t*35,W+200)-150;const g=c.createLinearGradient(p,0,p+110,75);['#ff99d500','#a0eaff55','#ffea9b55','#bba6ff55','#ff99d500'].forEach((v,i)=>g.addColorStop(i/4,v));c.fillStyle=g;c.fillRect(0,0,W,H);break}
    case 'pearl':for(let i=0;i<3;i++){let x=mod(t*17+i*110,W+140)-70;glow(x,75+i*26,74,rgba(i%2?accent:'#fff2da',.25))}break;
    case 'snowfall':for(let i=0;i<detail*2;i++){let x=mod(rand(i,2)*W+Math.sin(t*.5+i)*12,W),y=mod(rand(i,3)*H+t*(6+i%4*5),H),r=1+rand(i,4)*1.8;dot(x,y,r,'#f5faffcc');if(i%6===0)star(x,y,r*1.9,'#ffffff99')}break;
    case 'fog':for(let i=0;i<5;i++){let x=mod(t*(5+i)+i*77,W+180)-90;glow(x,122+i%3*25,96,rgba(i%2?accent:'#d7e5ef',.23))}break;
    case 'water':for(let i=0;i<7;i++)ribbon(108+i*13,3+i*.3,t*.7+i*.6,rgba(i%2?accent:'#b7e7f2',.42),1.5);break;
    case 'clouds':for(let i=0;i<5;i++){let x=mod(t*6+i*83,W+150)-75,y=24+i%3*18;for(let b=0;b<3;b++)glow(x+b*21,y-Math.sin(b*1.4)*10,32,'#dfe5ff44')}break;
    case 'shadows':for(let i=0;i<5;i++)ribbon(30+i*39,19,t*.22+i,'#0c10204d',17);break;
   }
   c.restore();
  }
  if(pointer.ripple>0){const r=(1-pointer.ripple)*50+5;ring(160+(px/12)*160,100+(py/9)*100,r,rgba(accent,pointer.ripple*.45),1.6)}
  c.restore();
 }
 return {full,valid,normalize,infer,pixels,analyze,frameMove162,catalog163,autoMotion163,motion163,budget163,drawMotion163}
});
