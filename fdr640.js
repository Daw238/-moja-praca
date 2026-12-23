/* Fajranto Drag Racing 0.6.40 — original 2.5D gameplay prototype.
 * Physics uses metres, seconds and m/s. No external assets, dependencies or reward writes.
 */
(function(root,factory){const api=factory();if(typeof module==='object'&&module.exports)module.exports=api;else root.FDR640=api})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const LENGTH=402.336,COUNTDOWN=3,LIMIT=60,ratios=[0,3.54,2.14,1.47,1.12,.86,.69],presets={eco:30,balanced:60,ultra:60};
 const clamp=(n,min,max)=>Math.max(min,Math.min(max,n)),lerp=(a,b,t)=>a+(b-a)*t,TAU=Math.PI*2;
 function car(){return {speed:0,distance:0,rpm:900,gear:1,nitro:1,shift:0,finish:null,perfect:0,feedback:'',feedbackTime:0,launch:1}}
 function fresh(){return {phase:'ready',countdown:COUNTDOWN,time:0,player:car(),rival:car(),result:null}}
 function start(s){if(s.phase==='ready'){s.phase='countdown';s.countdown=COUNTDOWN}return s}
 function targetRPM(c){return c.speed/(.326*TAU)*60*ratios[c.gear]*4.1}
 function shift(c,dir){
  if(c.finish!==null||c.shift>0||c.gear+dir<1||c.gear+dir>6)return false;
  const before=c.rpm,good=dir===1&&before>=6250&&before<=7100;
  if(good)c.perfect++;
  c.feedback=dir<0?'down':good?'perfect':before<6250?'early':'late';c.feedbackTime=1.1;
  c.gear+=dir;c.shift=good?.13:dir<0?.29:before<6250?.27:.38;
  c.rpm=clamp(targetRPM(c),900,7400);
  return true
 }
 function rev(c,gas,dt){c.rpm=lerp(c.rpm,gas?6850:950,1-Math.exp(-dt*(gas?4.7:5)))}
 function advance(c,input,dt,time,power=1){
  if(c.finish!==null)return;
  c.shift=Math.max(0,c.shift-dt);c.feedbackTime=Math.max(0,c.feedbackTime-dt);
  const gas=!!input.gas,brake=!!input.brake,boost=!!(input.nitro&&gas&&c.nitro>0&&c.speed>4&&c.shift===0);
  if(boost)c.nitro=Math.max(0,c.nitro-dt/2.7);
  const target=targetRPM(c),slip=c.gear===1&&c.speed<11&&gas?3600*(1-c.speed/11):0;
  c.rpm=lerp(c.rpm,clamp(Math.max(gas?1250:900,target,slip),900,7500),1-Math.exp(-dt*15));
  const torque=clamp(1-Math.abs(c.rpm-5250)/6900,.42,1),limiter=target>7350?.03:1;
  const launch=lerp(c.launch,1,clamp(c.speed/16,0,1));
  const force=gas&&c.shift<=0?9.6*(ratios[c.gear]/ratios[1])*torque*limiter*launch*power+(boost?3.7:0):0;
  const previous=c.distance;
  c.speed=clamp(c.speed+(force-.12-.00135*c.speed*c.speed-(brake?10:0))*dt,0,75);
  c.distance+=c.speed*dt;
  if(c.distance>=LENGTH){
   c.finish=time-dt+dt*clamp((LENGTH-previous)/Math.max(.00001,c.distance-previous),0,1);
   c.distance=LENGTH;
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
    s.player.launch=good?1.12:.64;
    s.player.feedback=good?'launch':'weak';s.player.feedbackTime=1.25;s.rival.launch=.94;
   }
   return s
  }
  s.time+=dt;
  if(input.up)shift(s.player,1);if(input.down)shift(s.player,-1);
  if(s.rival.rpm>=6650)shift(s.rival,1);
  advance(s.player,input,dt,s.time);advance(s.rival,{gas:true,nitro:s.time>6.5&&s.time<8.4},dt,s.time,.96);
  if((s.player.finish!==null&&s.rival.finish!==null)||s.time>=LIMIT){
   s.phase='finished';
   s.result={player:s.player.finish,rival:s.rival.finish,win:s.player.finish!==null&&(s.rival.finish===null||s.player.finish<s.rival.finish-.001),tie:s.player.finish!==null&&s.rival.finish!==null&&Math.abs(s.player.finish-s.rival.finish)<=.001,perfect:s.player.perfect,speed:Math.round(s.player.speed*3.6)};
  }
  return s
 }
 // Original procedural, smooth side silhouettes. Static environmental layers are cached once.
 function shape(ctx,points,fill,stroke){ctx.beginPath();for(const p of points){if(p.length===2)ctx.lineTo(...p);else if(p.length===4)ctx.quadraticCurveTo(...p);else ctx.bezierCurveTo(...p)}ctx.closePath();ctx.fillStyle=fill;ctx.fill();if(stroke){ctx.strokeStyle=stroke;ctx.lineWidth=1.4;ctx.stroke()}}
 function grad(ctx,x,y,x2,y2,stops){const g=ctx.createLinearGradient(x,y,x2,y2);for(const [p,c] of stops)g.addColorStop(p,c);return g}
 function box(ctx,x,y,w,h,fill){ctx.fillStyle=fill;ctx.fillRect(x,y,w,h)}
 function ellipse(ctx,x,y,rx,ry,fill){ctx.beginPath();ctx.ellipse(x,y,rx,ry,0,0,TAU);ctx.fillStyle=fill;ctx.fill()}
 function carArt(ctx,x,y,size,paint,distance,boost,ratio=1){
  ctx.save();ctx.translate(x,y);ctx.scale(size*ratio,size);
  ellipse(ctx,0,7,111,8,'#02040a99');
  const spec=paint==='red'?['#ffb188','#bd3d37','#5d141c']:['#c5fcff','#327eae','#102c52'];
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
   ctx.save();ctx.translate(wx,-8);ctx.rotate(distance/.326);
   for(let i=0;i<5;i++){ctx.rotate(TAU/5);shape(ctx,[[-2,-3],[-4,-13],[1,-15],[3,-12],[3,-3]],'#cbd4df')}
   ellipse(ctx,0,0,5,5,'#b2bcc9');ctx.restore();
  }
  if(boost){shape(ctx,[[-109,-10],[-132,-16],[-148,-8],[-127,-5]],'#71dfff99');shape(ctx,[[-111,-10],[-131,-10],[-138,-7],[-119,-7]],'#dffbff')}
  ctx.restore()
 }
 function renderer(canvas){
  const ctx=canvas.getContext('2d',{alpha:false});if(!ctx)throw Error('CANVAS_UNAVAILABLE');
  const doc=canvas.ownerDocument,layer=doc.createElement('canvas');layer.width=1000;layer.height=400;
  const bg=layer.getContext('2d');
  box(bg,0,0,1000,400,grad(bg,0,0,0,400,[[0,'#0b1329'],[.36,'#54617c'],[.55,'#da9a7a'],[1,'#171d25']]));
  for(let i=0;i<18;i++){let x=i*63-20,h=28+(i*53%88);box(bg,x,143-h,48,h,'#202938');for(let j=0;j<3;j++)for(let k=0;k<Math.floor(h/10);k++)if((i+j+k)%4===0)box(bg,x+6+j*13,148-h+k*10,3,3,'#e8c7a2aa')}
  box(bg,0,141,1000,19,'#222630');box(bg,0,160,1000,240,grad(bg,0,160,0,400,[[0,'#252b33'],[.26,'#333943'],[.62,'#191e28'],[1,'#32343b']]));
  for(let i=0;i<1300;i++){let x=(i*1297)%1000,y=161+(i*953)%239;box(bg,x,y,1+(i%3),1,i%2?'#ffffff08':'#00000018')}
  box(bg,0,169,1000,4,'#afb8c2');box(bg,0,270,1000,3,'#dad3b9');box(bg,0,375,1000,5,'#e0e5e9');
  function render(s,input,preset){
   const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;
   const scale=Math.min(preset==='eco'?1:preset==='ultra'?1.5:1.25,canvas.ownerDocument.defaultView.devicePixelRatio||1,1600/Math.max(w,h));
   const W=Math.max(2,Math.round(w*scale)),H=Math.max(2,Math.round(h*scale));
   if(canvas.width!==W||canvas.height!==H){canvas.width=W;canvas.height=H}
   ctx.setTransform(W/1000,0,0,H/400,0,0);ctx.drawImage(layer,0,0);
   const p=s.player,r=s.rival,cam=p.distance,ratio=clamp(H/W*2.5,.4,1.8),px=7.8*ratio,shiftPx=(cam*px)%200;
   for(let x=-shiftPx-200;x<1200;x+=200){
    box(ctx,x,150,4,19,'#a0aab6');box(ctx,x,171,184,9,'#171e28');box(ctx,x,174,184,2,'#63798b');
    box(ctx,x,268,69,4,'#fff2c6');
    box(ctx,x+45,65,4,88,'#202b39');box(ctx,x+27,62,40,5,'#dfedff');box(ctx,x+24,69,46,3,'#e4faff34');
    shape(ctx,[[x+45,71],[x+2,158],[x+88,158]],'#cfeaff0c')
   }
   const lineX=d=>330+(d-cam)*px;
   for(const [d,finish] of [[0,false],[LENGTH,true]]){
    const x=lineX(d);if(x>-40&&x<1040){
     if(finish){for(let row=0;row<10;row++)for(let col=0;col<2;col++)box(ctx,x+col*13,180+row*19,13,19,(row+col)%2?'#171a20':'#edf1f4')}
     else {box(ctx,x,180,4,190,'#e8d095');box(ctx,x-9,119,5,48,'#32373f');for(let i=0;i<3;i++)ellipse(ctx,x-6,124+i*11,5,5,s.phase==='race'?'#86ff7c':s.phase==='countdown'&&Math.ceil(s.countdown)<=3-i?'#ffc157':'#55452f')}
    }
   }
   const rivalX=lineX(r.distance);if(rivalX>-160&&rivalX<1160)carArt(ctx,rivalX,250,.84,'red',r.distance,s.phase==='race'&&s.time>6.5&&s.time<8.4&&r.nitro>0,ratio);
   carArt(ctx,330,350,1.03,'blue',p.distance,s.phase==='race'&&input.nitro&&p.nitro>0&&input.gas&&p.speed>4,ratio);
  }
  return {render,dispose(){layer.width=layer.height=2;canvas.width=canvas.height=2}}
 }
 function mount({canvas,stage,preset='balanced',isActive=()=>true,onStats=()=>{},onPause=()=>{},onError=()=>{}}){
  const doc=canvas.ownerDocument,env=doc.defaultView,view=renderer(canvas);
  let s=fresh(),quality=presets[preset]?preset:'balanced',raf=0,last=0,next=0,stopped=false,paused=false,blocked=false,frame=0,frameStart=0,fps=0,lastHUD=0;
  const keys=new Set(),pointers=new Map(),edges={up:false,down:false},map={KeyW:'gas',ArrowUp:'gas',KeyS:'brake',ArrowDown:'brake',KeyE:'up',KeyQ:'down',Space:'nitro'};
  function pressed(k){return [...keys].some(x=>map[x]===k)||[...pointers.values()].includes(k)}
  function inputs(){return {gas:pressed('gas'),brake:pressed('brake'),nitro:pressed('nitro'),up:edges.up,down:edges.down}}
  function refreshHeld(){for(const b of stage.querySelectorAll('[data-fdr-key]')){if(pressed(b.dataset.fdrKey))b.setAttribute('data-held','true');else b.removeAttribute('data-held')}}
  function release(){keys.clear();pointers.clear();edges.up=edges.down=false;refreshHeld()}
  function stop(){if(raf)env.cancelAnimationFrame(raf);raf=last=next=frame=frameStart=0}
  function canRun(){return !stopped&&!paused&&!blocked&&!doc.hidden&&isActive()&&stage.isConnected}
  function hud(){onStats(s,{fps,quality})}
  function paint(){view.render(s,inputs(),quality);hud()}
  function schedule(){if(!raf&&canRun()&&s.phase!=='finished'&&s.phase!=='ready')raf=env.requestAnimationFrame(tick)}
  function pause(v){if(stopped)return;paused=!!v;release();stop();onPause(paused);if(!paused)schedule()}
  function tick(t){
   raf=0;if(!canRun()){pause(true);return}
   const interval=1000/presets[quality];if(next&&t+1<next){schedule();return}
   next=next?Math.max(next+interval,t+1):t+interval;
   let dt=last?Math.min(.10,(t-last)/1000):1/60;last=t;
   const inp=inputs();while(dt>1e-6){const step=Math.min(1/120,dt);update(s,inp,step);inp.up=inp.down=false;dt-=step}
   edges.up=edges.down=false;
   try{view.render(s,inp,quality)}catch(e){blocked=true;release();stop();onError(e);return}
   frame++;if(!frameStart)frameStart=t;if(t-frameStart>=1000){fps=Math.round(frame*1000/(t-frameStart));frame=0;frameStart=t}
   if(t-lastHUD>=48||s.phase==='finished'){lastHUD=t;hud()}
   if(s.phase==='finished'){release();stop();return}schedule()
  }
  function edge(k){if(s.phase==='race'&&(k==='up'||k==='down'))edges[k]=true}
  function keydown(e){const k=map[e.code];if(!k||!canRun()||s.phase==='ready'||s.phase==='finished'||/^(INPUT|SELECT|TEXTAREA)$/.test(e.target?.tagName||'')||(e.code==='Space'&&e.target?.tagName==='BUTTON'))return;e.preventDefault();if(!keys.has(e.code))edge(k);keys.add(e.code);refreshHeld()}
  function keyup(e){if(keys.delete(e.code)){e.preventDefault();refreshHeld()}}
  function press(e){const b=e.target.closest('[data-fdr-key]');if(!b||!canRun()||s.phase==='ready'||s.phase==='finished')return;e.preventDefault();const k=b.dataset.fdrKey;pointers.set(e.pointerId,k);edge(k);try{b.setPointerCapture(e.pointerId)}catch{}refreshHeld()}
  function unpress(e){if(pointers.delete(e.pointerId))refreshHeld()}
  function click(e){const b=e.target.closest('[data-fdr-key]');if(b&&e.detail===0&&canRun())edge(b.dataset.fdrKey)}
  function hidden(){if(doc.hidden)pause(true)}
  function blur(){if(s.phase==='race'||s.phase==='countdown')pause(true)}
  function resize(){if(!isActive()||!stage.isConnected){if(s.phase==='race'||s.phase==='countdown')pause(true);return}try{view.render(s,inputs(),quality)}catch(e){onError(e)}}
  const listeners=[[env,'keydown',keydown],[env,'keyup',keyup],[env,'blur',blur],[env,'pagehide',blur],[env,'resize',resize],[doc,'visibilitychange',hidden],[stage,'pointerdown',press],[stage,'pointerup',unpress],[stage,'pointercancel',unpress],[stage,'lostpointercapture',unpress],[stage,'click',click]];
  for(const [el,k,f] of listeners)el.addEventListener(k,f);
  const dlg=stage.closest('dialog'),observer=typeof env.MutationObserver==='function'&&dlg?new env.MutationObserver(()=>{if(!isActive()||!stage.isConnected)pause(true)}):null;
  if(observer)observer.observe(dlg,{attributes:true,attributeFilter:['open'],childList:true});
  try{paint()}catch(e){for(const [el,k,f] of listeners)el.removeEventListener(k,f);observer?.disconnect();view.dispose();throw e}
  return {start(){if(s.phase!=='ready'||!canRun())return;start(s);hud();schedule()},pause,reset(){release();stop();s=fresh();paused=false;fps=0;paint()},setQuality(q){if(presets[q]){quality=q;next=0;resize()}},dispose(){if(stopped)return;stopped=true;release();stop();observer?.disconnect();for(const [el,k,f] of listeners)el.removeEventListener(k,f);view.dispose()},getState(){return s},get running(){return !!raf}};
 }
 return {LENGTH,LIMIT,presets,fresh,start,shift,update,mount};
});
