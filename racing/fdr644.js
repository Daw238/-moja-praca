/* Fajranto Drag Racing 0.6.44 — original photographic 2.5D assets with a procedural fallback; unchanged physics and audio.
 * Physics uses metres, seconds and m/s. No external dependencies or reward writes.
 */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FDR644=api})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const LENGTH=402.336,COUNTDOWN=3,LIMIT=60,ratios=[0,3.18,2.12,1.53,1.19,.94,.76],presets={eco:30,balanced:60,ultra:60};
 // Fictional prototype: 1450 kg, rated peak torque roughly 550 Nm,
 // 3.8 final drive, 0.335 m effective rolling radius, no real-world brand.
 const SPEC=Object.freeze({mass:1450,peakTorque:550,finalDrive:3.8,wheelRadius:.335,efficiency:.88,drag:.43,rolling:180,maxTraction:.99*9.81,redline:7500});
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
 function car(){return {speed:0,distance:0,rpm:900,gear:1,nitro:1,shift:0,finish:null,perfect:0,feedback:'',feedbackTime:0,launch:1,accel:0,boosting:false,throttle:false,braking:false,zero100:null,shiftSerial:0}}
 function fresh(){return {phase:'ready',countdown:COUNTDOWN,time:0,player:car(),rival:car(),result:null}}
 function start(s){if(s.phase==='ready'){s.phase='countdown';s.countdown=COUNTDOWN}return s}
 function targetRPM(c){return c.speed/(SPEC.wheelRadius*TAU)*60*ratios[c.gear]*SPEC.finalDrive}
 function shift(c,dir){
  if(c.finish!==null||c.shift>0||c.gear+dir<1||c.gear+dir>6)return false;
  const before=c.rpm,good=dir===1&&before>=6250&&before<=7100;
  if(good)c.perfect++;
  c.feedback=dir<0?'down':good?'perfect':before<6250?'early':'late';c.feedbackTime=1.1;
  c.gear+=dir;c.shift=good?.12:dir<0?.24:before<6250?.23:.33;c.shiftSerial++;
  c.rpm=clamp(targetRPM(c),900,7400);
  return true
 }
 function rev(c,gas,dt){c.throttle=!!gas;c.rpm=lerp(c.rpm,gas?6600:950,1-Math.exp(-dt*(gas?4.7:5)))}
 function advance(c,input,dt,time,power=1){
  if(c.finish!==null){c.boosting=false;c.throttle=false;return}
  c.shift=Math.max(0,c.shift-dt);c.feedbackTime=Math.max(0,c.feedbackTime-dt);
  const brake=!!input.brake,gas=!!input.gas&&!brake,boost=!!(input.nitro&&gas&&c.nitro>0&&c.speed>4&&c.shift===0);
  c.boosting=boost;c.throttle=gas;c.braking=brake;
  if(boost)c.nitro=Math.max(0,c.nitro-dt/2.7);
  const target=targetRPM(c);
  // Clutch slip at launch couples the engine to road speed smoothly, not a jump in km/h.
  const clutch=c.gear===1&&c.speed<13&&gas?lerp(c.launch>1?4900:2400,target,clamp(c.speed/13,0,1)):0;
  const rpm=clamp(Math.max(gas?1100:900,target,clutch),900,SPEC.redline);
  c.rpm=lerp(c.rpm,rpm,1-Math.exp(-dt*21));
  const torque=SPEC.peakTorque*clamp(1-Math.abs(c.rpm-5100)/8200,.48,1);
  // Full torque near peak, progressive fuel cut at the redline.
  const limiter=clamp((SPEC.redline-target)/240,0,1);
  const launch=lerp(c.launch,1,clamp(c.speed/14,0,1));
  const wheelForce=torque*ratios[c.gear]*SPEC.finalDrive*SPEC.efficiency/SPEC.wheelRadius;
  const thrust=gas&&c.shift<=0?Math.min(SPEC.maxTraction*SPEC.mass*launch,wheelForce*limiter*power*(boost?1.32:1)):0;
  const resistance=SPEC.rolling+SPEC.drag*c.speed*c.speed;
  const previous=c.distance,oldSpeed=c.speed;
  c.accel=(thrust-resistance)/SPEC.mass-(brake?10:0);
  c.speed=clamp(oldSpeed+c.accel*dt,0,85);
  c.distance+=(oldSpeed+c.speed)*.5*dt;
  if(c.zero100===null&&c.speed>=100/3.6&&oldSpeed<100/3.6)c.zero100=time-dt+dt*((100/3.6-oldSpeed)/(c.speed-oldSpeed));
  if(c.distance>=LENGTH){
   c.finish=time-dt+dt*clamp((LENGTH-previous)/Math.max(.00001,c.distance-previous),0,1);
   c.distance=LENGTH;c.boosting=false;
  }
 }
 function update(s,input={},dt=1/60){
  dt=clamp(Number(dt)||0,0,.05);
  if(s.phase==='ready'||s.phase==='finished')return s;
  if(s.phase==='countdown'){
   rev(s.player,input.gas,dt);rev(s.rival,true,dt);s.countdown-=dt;
   if(s.countdown<=0){
    s.countdown=0;s.phase='race';
    const good=s.player.rpm>=4800&&s.player.rpm<=7100;
    s.player.launch=good?1.10:.57;s.player.rpm=good?4900:2400;s.rival.rpm=4700;
    s.player.feedback=good?'launch':'weak';s.player.feedbackTime=1.25;s.rival.launch=.96;
   }
   return s
  }
  s.time+=dt;
  if(input.up)shift(s.player,1);if(input.down)shift(s.player,-1);
  if(s.rival.rpm>=6950)shift(s.rival,1);
  advance(s.player,input,dt,s.time);advance(s.rival,{gas:true,nitro:s.time>5.5&&s.time<7.2},dt,s.time,.91);
  if((s.player.finish!==null&&s.rival.finish!==null)||s.time>=LIMIT){
   s.phase='finished';
   s.result={player:s.player.finish,rival:s.rival.finish,win:s.player.finish!==null&&(s.rival.finish===null||s.player.finish<s.rival.finish-.001),tie:s.player.finish!==null&&s.rival.finish!==null&&Math.abs(s.player.finish-s.rival.finish)<=.001,perfect:s.player.perfect,speed:Math.round(s.player.speed*3.6),zero100:s.player.zero100};
  }
  return s
 }
 // Original procedural, smooth side silhouettes. Static environmental layers are cached once.
 function shape(ctx,points,fill,stroke){ctx.beginPath();for(const p of points){if(p.length===2)ctx.lineTo(...p);else if(p.length===4)ctx.quadraticCurveTo(...p);else ctx.bezierCurveTo(...p)}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke()}}
 function grad(ctx,x,y,x2,y2,stops){const g=ctx.createLinearGradient(x,y,x2,y2);for(const [p,c] of stops)g.addColorStop(p,c);return g}
 function box(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
 function ellipse(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=fill;ctx.fill()}
 function carArt(ctx,x,y,size,paint,distance,boost,ratio=1,speed=0,accel=0){
  ctx.save();ctx.translate(x,y);ctx.scale(size*ratio,size);
  ellipse(ctx,0,7,111,8,'#02040a99');
  const spec=paint==='red'?['#ffb188','#bd3d37','#5d141c']:['#c5fcff','#327eae','#102c52'];
  const pitch=clamp(accel*.0018,-.012,.020);ctx.translate(0,clamp(accel*.22,-2,2));ctx.rotate(-pitch);
  const body=grad(ctx,0,-65,0,0,[[0,spec[0]],[.32,spec[1]],[.57,spec[1]],[.63,spec[0]],[.71,spec[1]],[1,spec[2]]]);
  shape(ctx,[[-108,-27],[-103,-39,-84,-42],[-58,-43],[-29,-71,7,-73],[44,-73,65,-45],[94,-39,108,-34],[113,-24],[110,-10],[95,-4],[-101,-5],[-114,-13]],body,'#161c29');
  const glass=grad(ctx,0,-70,0,-40,[[0,'#a8c9d7'],[.18,'#304b59'],[.67,'#101d2c'],[1,'#47667a']]);
  shape(ctx,[[-53,-44],[-28,-67,-4,-68],[8,-68],[3,-44]],glass,'#0c1826');
  shape(ctx,[[10,-68],[37,-68,58,-45],[10,-44]],glass,'#0c1826');
  shape(ctx,[[-104,-26],[-56,-32],[50,-33],[96,-31],[105,-27],[81,-24],[-93,-22]],'#ffffff24');
  shape(ctx,[[5,-43],[4,-13],[45,-12],[65,-41],[61,-43]],'#0c172611','#10232e99');
  box(ctx,40,-37,12,2,'#d7e3e8');box(ctx,-96,-36,10,5,'#fc4956');box(ctx,93,-35,12,5,'#e1faff');box(ctx,99,-12,8,2,'#121721');
  box(ctx,-107,-9,207,5,'#171b24');
  for(const wx of [-65,69]){
   ellipse(ctx,wx,-8,24,24,'#1c1d20');ellipse(ctx,wx,-8,21,21,'#06080b');ellipse(ctx,wx,-8,15.8,15.8,'#b9c3cf');ellipse(ctx,wx,-8,13.5,13.5,'#333b48');
   ctx.save();ctx.translate(wx,-8);ctx.rotate(distance/SPEC.wheelRadius);
   if(speed>19){ellipse(ctx,0,0,12.8,12.8,'#94a0ad');ellipse(ctx,0,0,8,8,'#4c5560')}else for(let i=0;i<5;i++){ctx.rotate(TAU/5);shape(ctx,[[-2,-3],[-4,-13],[1,-15],[3,-12],[3,-3]],'#cbd4df')}
   ellipse(ctx,0,0,5,5,'#b2bcc9');ctx.restore();
  }
  if(boost){shape(ctx,[[-109,-10],[-132,-16],[-148,-8],[-127,-5]],'#71dfff99');shape(ctx,[[-111,-10],[-131,-10],[-138,-7],[-119,-7]],'#dffbff')}
  ctx.restore()
 }
 function renderer(canvas){
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('CANVAS_UNAVAILABLE');
  const doc=canvas.ownerDocument,layer=doc.createElement('canvas'),city=doc.createElement('canvas');
  layer.width=city.width=1000;layer.height=city.height=400;
  const bg=layer.getContext('2d'),far=city.getContext('2d');
  box(far,0,0,1000,400,grad(far,0,0,0,400,[[0,'#0b1329'],[.36,'#54617c'],[.55,'#da9a7a'],[1,'#171d25']]));
  for(let i=0;i<19;i++){let x=i*56-25,h=28+(i*53%88);box(far,x,143-h,46,h,'#202938');for(let j=0;j<3;j++)for(let k=0;k<Math.floor(h/10);k++)if((i+j+k)%4===0)box(far,x+6+j*13,148-h+k*10,3,3,'#e8c7a2aa')}
  box(bg,0,141,1000,19,'#222630');box(bg,0,160,1000,240,grad(bg,0,160,0,400,[[0,'#252b33'],[.26,'#333943'],[.62,'#191e28'],[1,'#32343b']]));
  for(let i=0;i<1900;i++){let x=(i*1297)%1000,y=161+(i*953)%239;box(bg,x,y,1+(i%3),1,i%2?'#ffffff0d':'#0000001c')}
  box(bg,0,169,1000,4,'#afb8c2');box(bg,0,270,1000,3,'#dad3b9');box(bg,0,375,1000,5,'#e0e5e9');
  const wrap=(v,m)=>((v%m)+m)%m;
  function render(s,input,preset){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const scale=Math.min(preset==='eco'?1:preset==='ultra'?1.5:1.25,canvas.ownerDocument.defaultView.devicePixelRatio||1,1600/Math.max(w,h));
   const W=Math.max(2,Math.round(w*scale)),H=Math.max(2,Math.round(h*scale));
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   ctx.setTransform(W/1000,0,0,H/400,0,0);
   const p=s.player,r=s.rival,ratio=clamp(H/W*2.5,.4,1.8);
   // A car is ~4.55 m long, not 29 m: derive all track motion from its on-screen width.
   const px=228*1.03*ratio/4.55;
   const roll=c=>c.distance+(c.finish===null?0:Math.min(1.8,Math.max(0,s.time-c.finish))*c.speed*.85);
   const cam=roll(p),anchor=clamp(335-p.speed*.65+p.accel*.9,275,355);
   const skyline=wrap(cam*px*.075,1000),road=wrap(cam*px,1000);
   ctx.drawImage(city,-skyline,0);ctx.drawImage(city,1000-skyline,0);
   ctx.drawImage(layer,-road,0);ctx.drawImage(layer,1000-road,0);
   const spacing=12*px,barOffset=wrap(cam*px*.70,spacing);
   for(let x=-barOffset-spacing;x<1000+spacing;x+=spacing){
    box(ctx,x,150,Math.max(3,px*.06),19,'#a0aab6');box(ctx,x,171,spacing-3,9,'#171e28');box(ctx,x,174,spacing-3,2,'#63798b');
    box(ctx,x+45,65,4,88,'#202b39');box(ctx,x+27,62,40,5,'#dfedff');box(ctx,x+24,69,46,3,'#e4faff34');
    shape(ctx,[[x+45,71],[x+2,158],[x+88,158]],'#cfeaff0c')
   }
   const dashStep=7*px,dashOffset=wrap(cam*px,dashStep);
   for(let x=-dashOffset-dashStep;x<1000+dashStep;x+=dashStep)box(ctx,x,268,2.4*px,4,'#fff2c6');
   const reduced=canvas.ownerDocument.defaultView.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches===true;
   if(p.speed>17&&!reduced){
    const strength=clamp((p.speed-17)/35,0,1);
    ctx.save();ctx.globalAlpha=.22*strength;
    // A few restrained horizontal streaks; no flashes, no full-screen blur.
    for(let i=0;i<(preset==='eco'?12:25);i++){const x=wrap(i*179-cam*px*(1+(i%3)*.035),1140)-70,y=185+(i*47)%192;box(ctx,x,y,6+strength*(25+i%5*11),1+(i%2),'#c4daef')}
    ctx.restore()
   }
   const lineX=d=>anchor+(d-cam)*px;
   for(const [d,finish] of [[0,false],[LENGTH,true]]){
    const x=lineX(d);if(x>-40&&x<1040){
     if(finish){for(let row=0;row<10;row++)for(let col=0;col<2;col++)box(ctx,x+col*13,180+row*19,13,19,(row+col)%2?'#171a20':'#edf1f4')}
     else {box(ctx,x,180,4,190,'#e8d095');box(ctx,x-9,119,5,48,'#32373f');for(let i=0;i<3;i++)ellipse(ctx,x-6,124+i*11,5,5,s.phase==='race'?'#86ff7c':s.phase==='countdown'&&Math.ceil(s.countdown)<=3-i?'#ffc157':'#55452f')}
    }
   }
   const rivalX=lineX(roll(r));if(rivalX>-160&&rivalX<1160)carArt(ctx,rivalX,250,.84,'red',roll(r),r.boosting,ratio,r.speed,r.accel);
   if(!reduced&&s.phase==='race'&&p.throttle&&p.speed<14&&p.finish===null){
    const smoke=clamp(1-p.speed/14,0,1);ctx.save();ctx.globalAlpha=.28*smoke;
    for(let i=0;i<7;i++){const j=wrap(s.time*11+i*.73,5);ellipse(ctx,anchor-75*ratio-j*10,343-j*4,7+j*3,3+j*2,'#c7d2d7')}
    ctx.restore()
   }
   carArt(ctx,anchor,350,1.03,'blue',roll(p),p.boosting,ratio,p.speed,p.accel);
  }
  return {render,dispose(){layer.width=layer.height=city.width=city.height=2;canvas.width=canvas.height=2}}
 }
 // Original 2.5D asset renderer. Textures are decoded only while entering a race.
 // Coordinates below refer to the unscaled source spritesheet (1536 x 1024).
 const VISUAL_FILES=Object.freeze({cars:'./fdr644-cars.webp',track:'./fdr644-track.webp'});
 const CAR_FRAMES=[
  {x:20,y:49,w:1498,h:458,rims:[[326,384,89],[1231,386,89]],color:'#52acff'},
  {x:20,y:530,w:1498,h:462,rims:[[335,862,90],[1223,862,90]],color:'#ff9c51'}
 ];
 function prepareVisuals(env,signal){
  if(signal?.aborted||typeof env.Image!=='function')return Promise.resolve(null);
  function load(src){return new Promise(resolve=>{
   let image=new env.Image(),done=false,timer;
   function finish(ok){
    if(done)return;done=true;env.clearTimeout?.(timer);
    image.onload=image.onerror=null;signal?.removeEventListener('abort',cancel);
    if(!ok)image.removeAttribute?.('src');
    resolve(ok?image:null)
   }
   function cancel(){finish(false)}
   signal?.addEventListener('abort',cancel,{once:true});
   image.onload=()=>finish(image.naturalWidth>0);image.onerror=()=>finish(false);
   timer=env.setTimeout?.(()=>finish(false),7500);image.src=src;
  })}
  return Promise.all([load(VISUAL_FILES.cars),load(VISUAL_FILES.track)]).then(([cars,track])=>cars&&track?{cars,track}:null)
 }
 function photoRenderer(canvas,assets){
  const ctx=canvas.getContext('2d',{alpha:false}),doc=canvas.ownerDocument;
  if(!ctx||!assets?.cars||!assets?.track)throw Error('FDR_TEXTURES');
  const img=assets.cars,track=assets.track,sx=img.width/1536,sy=img.height/1024,owned=[];
  const surface=(w,h)=>{const a=doc.createElement('canvas');a.width=Math.max(2,Math.round(w));a.height=Math.max(2,Math.round(h));owned.push(a);return a};
  // Mirrored pairs guarantee matching edge pixels without needing a giant repeating world.
  function mirrored(y,h){const tile=surface(track.width*2,h),c=tile.getContext('2d');c.drawImage(track,0,y,track.width,h,0,0,track.width,h);c.translate(tile.width,0);c.scale(-1,1);c.drawImage(track,0,y,track.width,h,0,0,track.width,h);return tile}
  const split=Math.round(track.height*525/941);
  const far=mirrored(0,split),road=mirrored(split,track.height-split);
  function art(f){
   const sprite=surface(f.w*sx,f.h*sy),c=sprite.getContext('2d');
   c.drawImage(img,f.x*sx,f.y*sy,f.w*sx,f.h*sy,0,0,sprite.width,sprite.height);
   const reflection=surface(sprite.width,sprite.height),rc=reflection.getContext('2d');
   rc.translate(0,reflection.height);rc.scale(1,-1);rc.drawImage(sprite,0,0);rc.setTransform(1,0,0,1,0,0);
   rc.globalCompositeOperation='destination-in';rc.fillStyle=grad(rc,0,0,0,reflection.height,[[0,'#ffffff8c'],[.47,'#ffffff38'],[1,'#ffffff00']]);rc.fillRect(0,0,reflection.width,reflection.height);
   const rims=f.rims.map(([x,y,r])=>{
    const n=surface(112,112),p=n.getContext('2d');p.beginPath();p.arc(56,56,55.8,0,TAU);p.clip();
    p.drawImage(img,(x-r)*sx,(y-r)*sy,r*2*sx,r*2*sy,0,0,112,112);
    const blur=surface(112,112),b=blur.getContext('2d');
    for(let i=0;i<7;i++){b.save();b.translate(56,56);b.rotate(i*TAU/7);b.globalAlpha=1/(i+1);b.drawImage(n,-56,-56);b.restore()}
    return {x:(x-f.x)/f.w,y:(y-f.y)/f.h,r:r/f.w,normal:n,blur};
   });
   return {sprite,reflection,rims,color:f.color,aspect:f.w/f.h}
  }
  const blue=art(CAR_FRAMES[0]),orange=art(CAR_FRAMES[1]);
  const smoke=surface(64,48),sc=smoke.getContext('2d'),sg=sc.createRadialGradient(32,24,1,32,24,30);
  sg.addColorStop(0,'#c7d0deaa');sg.addColorStop(.55,'#c7d0de55');sg.addColorStop(1,'#c7d0de00');sc.fillStyle=sg;sc.fillRect(0,0,64,48);
  const wrap=(v,m)=>((v%m)+m)%m;
  function stripe(tile,offset,y,h,w,stretch=1){
   const width=tile.width/tile.height*h*stretch,left=-wrap(offset,width);for(let x=left;x<w;x+=width)ctx.drawImage(tile,x,y,width+.5,h);
  }
  function carSprite(a,c,x,y,w,s,reduced,preset){
   const h=w/a.aspect,L=x-w/2;
   // Reflections are baked/faded once, then stretched below the wheel contact patch.
   ctx.save();ctx.globalAlpha=preset==='eco'?.32:.60;ctx.drawImage(a.reflection,L,y-1,w,h*.36);ctx.restore();
   ellipse(ctx,x,y-1,w*.44,Math.max(2,h*.084),'#02040adb');
   const lift=clamp(c.accel*.12,-1.5,1.5),pitch=clamp(c.accel*.0018,-.012,.018);
   ctx.save();ctx.translate(x,y+lift);ctx.rotate(-pitch);ctx.drawImage(a.sprite,-w/2,-h,w,h);
   for(const rim of a.rims){
    const R=rim.r*w,rx=(rim.x-.5)*w,ry=(rim.y-1)*h;
    ctx.save();ctx.translate(rx,ry);ctx.rotate(reduced?0:c.distance/SPEC.wheelRadius);
    ctx.drawImage(c.speed>21?rim.blur:rim.normal,-R,-R,R*2,R*2);ctx.restore()
   }
   if(c.boosting&&!reduced){
    const pulse=.8+.2*Math.sin(s.time*57),length=w*.12*pulse;
    shape(ctx,[[-w*.47,-h*.13],[-w*.52-length,-h*.15],[-w*.55,-h*.06]],'#63c9ff99');
    shape(ctx,[[-w*.47,-h*.13],[-w*.49-length*.6,-h*.12],[-w*.53,-h*.09]],'#e5fbffdd')
   }
   ctx.restore()
  }
  function signal(x,y,h,s){
   const ww=Math.max(9,h*.045),hh=h*.29,r=ww*.23,top=y-hh;
   box(ctx,x-ww*.085,top,ww*.17,hh+h*.10,'#8e98a3');
   ctx.fillStyle=grad(ctx,x-ww/2,top,x+ww/2,top,[[0,'#07090e'],[.5,'#38434e'],[1,'#080c12']]);ctx.fillRect(x-ww*.51,top,ww,hh*.81);
   for(let i=0;i<4;i++){const lit=i===3?s.phase==='race'||s.phase==='finished':s.phase==='countdown'&&Math.ceil(s.countdown)<=3-i;ellipse(ctx,x,top+hh*(.13+i*.19),r,r,lit?(i===3?'#7bff86':'#ffb83d'):'#343d43');if(lit)ellipse(ctx,x,top+hh*(.13+i*.19),r*.48,r*.48,i===3?'#deffe5':'#fff4cd')}
  }
  function render(s,input,preset){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const scale=Math.min(preset==='eco'?1:preset==='ultra'?1.5:1.25,doc.defaultView.devicePixelRatio||1,1600/Math.max(w,h));
   const W=Math.max(2,Math.round(w*scale)),H=Math.max(2,Math.round(h*scale));
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   ctx.setTransform(W/w,0,0,H/h,0,0);
   ctx.imageSmoothingEnabled=true;
   const reduced=doc.defaultView.matchMedia?.('(prefers-reduced-motion: reduce)')?.matches===true;
   const p=s.player,r=s.rival,carW=Math.min(w*.40,h*.35*blue.aspect),px=carW/4.55;
   const roll=c=>c.distance+(c.finish===null?0:Math.min(1.8,Math.max(0,s.time-c.finish))*c.speed*.85);
   const cam=roll(p),anchor=w*.34-clamp(p.speed/80,0,1)*w*.05;
   const border=h*.39,nearY=h*.89,farY=h*.59;
   stripe(far,cam*px*.19,0,border,w,1.65);stripe(road,cam*px,border,h-border,w);
   // Subtle lane-side markings supply clear real-distance motion even with a wet reflective road.
   const spacing=6*px,offset=wrap(cam*px,spacing);
   for(let x=-offset;x<w;x+=spacing)box(ctx,x,h*.965,Math.min(spacing*.20,carW*.25),Math.max(1,h*.009),'#dedfe8ab');
   const lineX=d=>anchor+carW*.47+(d-cam)*px;
   for(const [d,finish] of [[0,false],[LENGTH,true]]){
    const x=lineX(d);if(x<-carW||x>w+carW)continue;
    if(finish){const cell=Math.max(5,h*.045);for(let yy=border,i=0;yy<h;yy+=cell,i++)for(let j=0;j<2;j++)box(ctx,x+cell*j,yy,cell,Math.min(cell,h-yy),(i+j)%2?'#1d2027':'#e6e9e9')}
    else{box(ctx,x,border,Math.max(3,carW*.014),h-border,'#e5d7a2be');signal(x,h*.39,h,s)}
   }
   if(!reduced&&p.speed>22){const strength=clamp((p.speed-22)/42,0,1);ctx.save();ctx.globalAlpha=.12*strength;for(let i=0;i<(preset==='eco'?6:14);i++){const x=wrap(i*179-cam*px*(1+(i%3)*.035),w+80)-40,y=border+((i*47)%100)/100*(h-border);box(ctx,x,y,10+strength*35,1,'#bcd5ef')}ctx.restore()}
   const rivalX=anchor+(roll(r)-cam)*px;
   if(rivalX>-carW*.43&&rivalX<w+carW*.43)carSprite(orange,r,rivalX,farY,carW*.85,s,reduced,preset);
   else{
    // Rival position remains visible when the physically correct gap exceeds the camera field.
    const left=rivalX<0,x=w*(left?.105:.895),y=farY-h*.08,label=(left?'‹ ':'')+Math.round(Math.abs(r.distance-p.distance))+' m'+(left?'':' ›');
    ctx.save();ctx.font='800 '+Math.max(11,Math.min(16,h*.06))+'px system-ui';ctx.textAlign='center';ctx.textBaseline='middle';
    const tw=ctx.measureText(label).width+14;box(ctx,x-tw/2,y-11,tw,22,'#1b100cec');ctx.fillStyle='#ffb46f';ctx.fillText(label,x,y);ctx.restore()
   }
   if(!reduced&&s.phase==='race'&&p.throttle&&p.speed<14&&p.finish===null){
    const strength=clamp(1-p.speed/14,0,1);ctx.save();ctx.globalAlpha=.55*strength;
    for(let i=0;i<(preset==='eco'?4:7);i++){const t=wrap(s.time*2.7+i*.23,1),sz=carW*(.05+t*.15),x=anchor-carW*.30-t*carW*.37,y=nearY-sz*.43-t*carW*.035;ctx.drawImage(smoke,x-sz/2,y-sz*.5,sz,sz*.75)}
    ctx.restore()
   }
   carSprite(blue,p,anchor,nearY,carW,s,reduced,preset)
  }
  return {render,dispose(){for(const a of owned)a.width=a.height=2;canvas.width=canvas.height=2}}
 }
 // Lightweight original sound engine. Web Audio only, no downloaded recordings.
 // V8-like firing harmonics, bank rumble, intake/air noise and transients.
 function soundEngine(env,initial=true){
  let enabled=!!initial,ctx=null,master=null,nodes=null,disposed=false,active=false,suspendTimer=0,previous={phase:'',count:0,shift:0,boost:false},resumeSerial=0;
  const Audio=env.AudioContext||env.webkitAudioContext;
  const ramp=(param,value,k=.05)=>param.setTargetAtTime(value,ctx.currentTime,k);
  function clearTimer(){if(suspendTimer){env.clearTimeout?.(suspendTimer);suspendTimer=0}}
  function init(){
   if(ctx)return !!nodes;if(!Audio||disposed)return false;
   try{
    ctx=new Audio();
    master=ctx.createGain();master.gain.value=0;
    const compressor=ctx.createDynamicsCompressor();compressor.threshold.value=-16;compressor.knee.value=18;compressor.ratio.value=5;compressor.attack.value=.012;compressor.release.value=.15;
    master.connect(compressor);compressor.connect(ctx.destination);
    const exhaust=ctx.createBiquadFilter();exhaust.type='lowpass';exhaust.frequency.value=620;exhaust.Q.value=.7;
    const body=ctx.createBiquadFilter();body.type='peaking';body.frequency.value=155;body.Q.value=1.1;body.gain.value=5;exhaust.connect(body);body.connect(master);
    function oscillator(type,frequency,out){
     const g=ctx.createGain();g.gain.value=0;const osc=ctx.createOscillator();osc.type=type;osc.frequency.value=frequency;osc.connect(g);g.connect(out);osc.start();return {osc,g}
    }
    const fire=oscillator('sawtooth',60,exhaust);
    // Harmonics with damped high end and phase offsets produce a soft exhaust pulse,
    // rather than a plain buzzer. Second bank adds a lower uneven crank tone.
    const real=new Float32Array(19),imag=new Float32Array(19);
    for(let n=1;n<real.length;n++){const a=Math.exp(-n*.12)*Math.sin(Math.PI*n*.21)/n;real[n]=a*Math.cos(n*.48);imag[n]=a*Math.sin(n*.48)}
    fire.osc.setPeriodicWave(ctx.createPeriodicWave(real,imag));
    const rumble=oscillator('triangle',30,exhaust),bank=oscillator('sine',15,exhaust),whistle=oscillator('sine',620,master);
    const noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*1.6),ctx.sampleRate),data=noise.getChannelData(0);let seed=712381,filtered=0;
    for(let i=0;i<data.length;i++){seed=(Math.imul(seed,1664525)+1013904223)|0;const v=(seed>>>0)/2147483648-1;filtered=filtered*.72+v*.28;data[i]=filtered*.7+v*.3}
    const source=ctx.createBufferSource();source.buffer=noise;source.loop=true;
    function noisePath(type,frequency,q,out){const f=ctx.createBiquadFilter();f.type=type;f.frequency.value=frequency;f.Q.value=q;const g=ctx.createGain();g.gain.value=0;source.connect(f);f.connect(g);g.connect(out);return {f,g}}
    const air=noisePath('bandpass',540,.55,master),intake=noisePath('lowpass',850,.7,exhaust),pop=noisePath('bandpass',280,.72,master);
    source.start();nodes={fire,rumble,bank,whistle,exhaust,air,intake,pop,source};
    return true
   }catch(e){try{ctx?.close()?.catch(()=>{})}catch{}ctx=null;master=null;nodes=null;return false}
  }
  function activate(){
   active=true;clearTimer();if(!enabled||disposed||!init())return false;
   try{const serial=++resumeSerial;Promise.resolve(ctx.resume()).catch(()=>{}).finally(()=>{if(serial===resumeSerial&&!disposed&&(!active||!enabled)&&ctx?.state==='running')try{ctx.suspend()?.catch(()=>{})}catch{}});
    ramp(master.gain,.48,.025);return true
   }catch{return false}
  }
  function silence(delay=0){
   active=false;clearTimer();if(!ctx||!master)return;
   try{ramp(master.gain,0,.026)}catch{}
   const suspend=()=>{suspendTimer=0;if(!disposed&&(!active||!enabled)&&ctx?.state==='running')try{ctx.suspend()?.catch(()=>{})}catch{}};
   if(delay&&env.setTimeout)suspendTimer=env.setTimeout(suspend,delay);else suspend()
  }
  function tone(freq,duration,volume=.07){
   if(!ctx||!nodes||!enabled||ctx.state!=='running')return;
   const o=ctx.createOscillator(),g=ctx.createGain(),t=ctx.currentTime;o.type='sine';o.frequency.value=freq;g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+duration);o.connect(g);g.connect(master);o.start(t);o.stop(t+duration+.01);o.onended=()=>{try{o.disconnect();g.disconnect()}catch{}}
  }
  function pop(amount){
   const t=ctx.currentTime,g=nodes.pop.g.gain;g.cancelScheduledValues(t);g.setValueAtTime(amount,t);g.exponentialRampToValueAtTime(.0001,t+.16)
  }
  function update(s,input){
   if(!active||!enabled||!nodes||!ctx||ctx.state!=='running')return;
   const p=s.player,rpm=clamp(p.rpm,900,7600),load=p.finish===null&&(s.phase==='countdown'?!!input.gas:p.throttle)?1:0,boost=p.boosting?1:0,velocity=clamp(p.speed/58,0,1.3);
   try{
    ramp(nodes.fire.osc.frequency,rpm/60*4,.025);ramp(nodes.rumble.osc.frequency,rpm/60*2,.035);ramp(nodes.bank.osc.frequency,rpm/60,.035);
    const cut=p.shift>0?.25:1;
    ramp(nodes.fire.g.gain,(.11+.18*load)*cut,.035);ramp(nodes.rumble.g.gain,(.055+.065*load)*cut,.045);ramp(nodes.bank.g.gain,.034*cut,.04);
    ramp(nodes.exhaust.frequency,390+rpm*.16+load*250,.045);
    ramp(nodes.intake.f.frequency,450+rpm*.11,.05);ramp(nodes.intake.g.gain,(.018+.12*load)*cut,.045);
    ramp(nodes.air.f.frequency,370+velocity*1100,.09);ramp(nodes.air.g.gain,.018+velocity*.13+boost*.075+(p.braking?.065:0),.065);
    ramp(nodes.whistle.osc.frequency,420+rpm*.15+boost*320,.045);ramp(nodes.whistle.g.gain,(load*.025+boost*.053)*cut,.055);
    if(p.shiftSerial!==previous.shift){pop(.13);previous.shift=p.shiftSerial}
    else if(previous.boost&&!boost)pop(.09);
    previous.boost=!!boost;
    const count=Math.ceil(s.countdown);
    if(s.phase==='countdown'&&count!==previous.count){tone(460,.12);previous.count=count}
    if(s.phase==='race'&&previous.phase==='countdown')tone(880,.23,.09);
    previous.phase=s.phase;
   }catch{} // Audio is optional; a WebKit interruption must not stop racing.
  }
  function finish(win){
   if(active&&enabled&&ctx?.state==='running'){try{for(const n of [nodes.fire,nodes.rumble,nodes.bank,nodes.air,nodes.intake,nodes.whistle])ramp(n.g.gain,0,.06);tone(win?880:370,.24,.085)}catch{}active=false;clearTimer();if(env.setTimeout)suspendTimer=env.setTimeout(()=>silence(),300);else silence()}
   else silence()
  }
  return {activate,update,finish,pause(){silence(80)},reset(){silence();previous={phase:'',count:0,shift:0,boost:false}},setEnabled(value){const wasActive=active;enabled=!!value;if(!enabled){silence();active=wasActive}else if(wasActive)activate()},retry(){if(active&&enabled&&(!ctx||ctx.state!=='running'))activate()},dispose(){if(disposed)return;disposed=true;clearTimer();try{if(master)master.gain.value=0;for(const n of [nodes?.fire,nodes?.rumble,nodes?.bank,nodes?.whistle])n?.osc.stop();nodes?.source.stop();ctx?.close()?.catch(()=>{})}catch{}nodes=null;ctx=null;master=null},get enabled(){return enabled},get available(){return !!Audio}};
 }
 function mount({canvas,stage,preset='balanced',sound=true,assets=null,isActive=()=>true,onStats=()=>{},onPause=()=>{},onError=()=>{}}){
  const doc=canvas.ownerDocument,env=doc.defaultView,view=assets?photoRenderer(canvas,assets):renderer(canvas),audio=soundEngine(env,sound);
  let slowFrames222=0;
  let s=fresh(),quality=presets[preset]?preset:'balanced',raf=0,last=0,next=0,stopped=false,paused=false,blocked=false,frame=0,frameStart=0,fps=0,lastHUD=0;
  const keys=new Set(),pointers=new Map(),edges={up:false,down:false},map={KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',KeyE:'up',KeyQ:'down',Space:'nitro'};
  function pressed(k){return [...keys].some(x=>map[x]===k)||[...pointers.values()].includes(k)}
  function inputs(){return {gas:pressed('gas'),brake:pressed('brake'),nitro:pressed('nitro'),up:edges.up,down:edges.down}}
  function refreshHeld(){for(const b of stage.querySelectorAll('[data-fdr-key]')){if(pressed(b.dataset.fdrKey))b.setAttribute('data-held','true');else b.removeAttribute('data-held')}}
  function release(){keys.clear();pointers.clear();edges.up=edges.down=false;refreshHeld()}
  function stop(){if(raf)env.cancelAnimationFrame(raf);raf=last=next=frame=frameStart=slowFrames222=0}
  function canRun(){return !stopped&&!paused&&!blocked&&!doc.hidden&&isActive()&&stage.isConnected}
  function hud(){onStats(s,{fps,quality})}
  function paint(){view.render(s,inputs(),quality);hud()}
  function schedule(){if(!raf&&canRun()&&s.phase!=='finished'&&s.phase!=='ready')raf=env.requestAnimationFrame(tick)}
  function pause(v){if(stopped)return;paused=!!v;release();stop();if(paused)audio.pause();else if(s.phase==='race'||s.phase==='countdown')audio.activate();onPause(paused);if(!paused)schedule()}
  function tick(t){
   raf=0;if(!canRun()){pause(true);return}
   const interval=1000/presets[quality];if(next&&t+1<next){schedule();return}
   next=next?Math.max(next+interval,t+1):t+interval;
   let dt=last?Math.min(.10,(t-last)/1000):1/60;last=t;
   const inp=inputs();while(dt>1e-6){const step=Math.min(1/120,dt);update(s,inp,step);inp.up=inp.down=false;dt-=step}
   edges.up=edges.down=false;
   try{view.render(s,inp,quality)}catch(e){blocked=true;release();stop();audio.pause();onError(e);return}
   audio.update(s,inp);
   frame++;if(!frameStart)frameStart=t;if(t-frameStart>=1000){fps=Math.round(frame*1000/(t-frameStart));frame=0;frameStart=t;
    slowFrames222=fps<38?slowFrames222+1:0;
    if(slowFrames222>=2&&quality!=='eco'){quality=quality==='ultra'?'balanced':'eco';next=0;slowFrames222=0}
   }
   if(t-lastHUD>=48||s.phase==='finished'){lastHUD=t;hud()}
   if(s.phase==='finished'){release();stop();audio.finish(s.result?.win);return}schedule()
  }
  function edge(k){if(s.phase==='race'&&(k==='up'||k==='down'))edges[k]=true}
  function keydown(e){const k=map[e.code];if(!k||!canRun()||s.phase==='ready'||s.phase==='finished'||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName||'')||(e.code==='Space'&&e.target?.tagName==='BUTTON'))return;e.preventDefault();if(!keys.has(e.code)){audio.retry();edge(k)}keys.add(e.code);refreshHeld()}
  function keyup(e){if(keys.delete(e.code)){e.preventDefault();refreshHeld()}}
  function press(e){const b=e.target.closest('[data-fdr-key]');if(!b||!canRun()||s.phase==='ready'||s.phase==='finished')return;e.preventDefault();audio.retry();const k=b.dataset.fdrKey;pointers.set(e.pointerId,k);edge(k);try{b.setPointerCapture(e.pointerId)}catch{}refreshHeld()}
  function unpress(e){if(pointers.delete(e.pointerId))refreshHeld()}
  function click(e){const b=e.target.closest('[data-fdr-key]');if(b&&e.detail===0&&canRun())edge(b.dataset.fdrKey)}
  function hidden(){if(doc.hidden)pause(true)}
  function blur(){if(s.phase==='race'||s.phase==='countdown')pause(true)}
  function resize(){if(!isActive()||!stage.isConnected){if(s.phase==='race'||s.phase==='countdown')pause(true);return}try{view.render(s,inputs(),quality)}catch(e){onError(e)}}
  const listeners=[[env,'keydown',keydown],[env,'keyup',keyup],[env,'blur',blur],[env,'pagehide',blur],[env,'resize',resize],[doc,'visibilitychange',hidden],[stage,'pointerdown',press],[stage,'pointerup',unpress],[stage,'pointercancel',unpress],[stage,'lostpointercapture',unpress],[stage,'click',click]];
  for(const [el,k,f] of listeners)el.addEventListener(k,f);
  const dlg=stage.closest('dialog'),observer=typeof env.MutationObserver==='function'&&dlg?new env.MutationObserver(()=>{if(!isActive()||!stage.isConnected)pause(true)}):null;
  if(observer)observer.observe(dlg,{attributes:true,attributeFilter:['open'],childList:true});
  try{paint()}catch(e){for(const [el,k,f] of listeners)el.removeEventListener(k,f);observer?.disconnect();view.dispose();audio.dispose();throw e}
  return {start(){if(s.phase!=='ready'||!canRun())return;audio.activate();start(s);audio.update(s,inputs());hud();schedule()},pause,reset(){release();stop();audio.reset();s=fresh();paused=false;fps=0;paint()},setQuality(q){if(presets[q]){quality=q;next=0;slowFrames222=0;resize()}},setSound(value){audio.setEnabled(value)},refreshView:resize,dispose(){if(stopped)return;stopped=true;release();stop();audio.dispose();observer?.disconnect();for(const [el,k,f] of listeners)el.removeEventListener(k,f);view.dispose()},getState(){return s},get running(){return !!raf}};
 }
 return {LENGTH,LIMIT,SPEC,presets,fresh,start,shift,update,mount,soundEngine,prepareVisuals,photoRenderer};
});
