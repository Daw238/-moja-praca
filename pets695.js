// Interactive Luna. Transient gestures never write saves; existing care API owns rewards.
(function(root){
 'use strict';
 const icons={food:'🍎',joy:'🧶',hygiene:'🧽',treat:'🍓'};
 const instructions={
  food:'Przesuń jedzenie do pyszczka.|Drag food to the mouth.|Перетягни їжу до ротика.',
  treat:'Przesuń przysmak do pyszczka.|Drag the treat to the mouth.|Перетягни ласощі до ротика.',
  joy:'Machaj zabawką przed Luną.|Wave the toy in front of Luna.|Помахай іграшкою перед Луною.',
  hygiene:'Pocieraj gąbką futerko.|Rub the fur with the sponge.|Потри шерсть губкою.',
  energy:'Dotknij Luny, aby ją obudzić.|Tap Luna to wake her.|Торкнися Луни, щоб розбудити.',
  cancel:'Spróbuj ponownie.|Try again.|Спробуй ще раз.'
 };
 function region(k,p){
  if(k==='food'||k==='treat')return p.x>=.49&&p.x<=.76&&p.y>=.42&&p.y<=.63;
  if(k==='hygiene')return p.x>=.40&&p.x<=.82&&p.y>=.43&&p.y<=.86;
  if(k==='joy')return p.x>=.15&&p.x<=.94&&p.y>=.37&&p.y<=.92;
  return p.x>=.40&&p.x<=.81&&p.y>=.35&&p.y<=.81;
 }
 function accumulate(k,a,b,total){
  if(!a||!region(k,a)||!region(k,b))return total;
  return total+Math.min(.16,Math.hypot(a.x-b.x,a.y-b.y));
 }
 const threshold={joy:.65,hygiene:.48,greet:.20};
 const WALK_MS=1000;
 // A room is rebuilt after successful care; retain the atlas readiness across mounts.
 let atlasCached=0;
 const spots={home:{x:.62,b:.14},toy:{x:.29,b:.10},bowl:{x:.72,b:.19},window:{x:.59,b:.29},bed:{x:.34,b:.23}};
 // The floor plane is normalized to the original room artwork.
 const depthScale=b=>Math.max(.66,Math.min(1.13,1-(b-.14)*1.8));
 const depthCuts={bed:.205,bowl:.175,toy:.092,sofa:.29};
 function floorTarget(p){
  let x=Math.max(.29,Math.min(.72,p.x)),b=Math.max(.10,Math.min(.29,1-p.y));
  // Keep the walk target outside the bed footprint, and off the sofa.
  if(x<.56&&b>.16)b=.14;
  return {x,b}
 }
 function chooseLife(needs={},last='',random=Math.random){
  const options=[['toy',1+(100-(needs.joy??100))/25],['bowl',1+(100-(needs.food??100))/25],['window',2],['home',2],['nap',1+(100-(needs.energy??100))/20],['look',3]].filter(([k])=>k!==last);
  let r=random()*options.reduce((sum,o)=>sum+o[1],0);
  return options.find(o=>(r-=o[1])<0)?.[0]||options.at(-1)[0]
 }

 function mount({room,scene,status,T,complete,greet,allowed,toy,life}){
  const el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n};
  const stage=el('span','petsStage695'),pet=el('span','petsActor695'),prop=el('span','petsProp695'),meter=el('span','petsGestureMeter695'),fill=el('span','');
  stage.setAttribute('aria-hidden','true');meter.append(fill);
  for(const name of ['sit','walk1','walk2','sleep']){
   const im=el('img','petsPose695 petsPose-'+name+'695');im.src='pets695-'+name+'.webp';im.alt='';im.draggable=false;pet.append(im);
  }
  // One decoded atlas, one clipped sprite. No per-frame JS, canvas or network requests.
  const walk=el('span','petsWalk696'),atlas=el('img','petsWalkAtlas696');
  atlas.alt='';atlas.draggable=false;
  let atlasFrames=atlasCached===12?12:60,atlasReady=atlasCached===atlasFrames;
  const atlasFile=()=>atlasFrames===60?'pets697-walk.webp':'pets696-walk.webp';
  function useAtlas(){stage.dataset.atlas696='ready';stage.dataset.frames697=String(atlasFrames)}
  atlas.addEventListener('load',()=>{
   atlasReady=true;atlasCached=atlasFrames;
   if(!stage.dataset.pose695)useAtlas()
  });
  atlas.addEventListener('error',()=>{
   atlasReady=false;atlasCached=0;delete stage.dataset.atlas696;delete stage.dataset.frames697;
   if(atlasFrames===60){atlasFrames=12;atlas.src=atlasFile()}
  });
  atlas.decoding='async';atlas.src=atlasFile();
  if(atlas.complete&&atlas.naturalWidth>0){atlasReady=true;atlasCached=atlasFrames}
  if(atlasReady)useAtlas();
  walk.append(atlas);pet.append(walk);
  stage.append(pet,prop,meter);scene.append(stage);room.dataset.interactive695='true';
  let selected='',gesture=null,timer=0,fxTimer=0,sleeping=false,suppress=0;
  let rect,autoTimer=0,travel=null,autoNap=false,lastLife='',running=false,depthTimers=[];
  let pos=life?.initial&&Number.isFinite(life.initial.x)&&Number.isFinite(life.initial.b)?{...life.initial}:{...spots.home};
  const css=(k,v)=>pet.style.setProperty?pet.style.setProperty(k,v):pet.style[k]=v;
  function depth(b){for(const [name,cut] of Object.entries(depthCuts))stage.dataset['front'+name+'699']=String(b>=cut)}
  function clearDepth(){for(const id of depthTimers)clearTimeout(id);depthTimers=[]}
  function place(p){pos={...p};css('--posX698',pos.x*100+'%');css('--posB698',pos.b*100+'%');css('--scale699',depthScale(pos.b));if(life)depth(pos.b)}

  if(life){
   stage.dataset.life698='true';place(pos);
   const world=el('span','petsWorld698');for(const name of ['light','stars','motes'])world.append(el('span','petsWorld-'+name+'698'));
   stage.append(world);
   for(const name of ['bed','rim','bowl','toy','sofa'])stage.append(el('span','petsDepth699 petsDepth-'+name+'699'));
   stage.dataset.day698=String(new Date().getHours()>=6&&new Date().getHours()<18)
  }
  function stopAuto(){clearTimeout(autoTimer);autoTimer=0;delete stage.dataset.idle698}
  function active(){return !!life&&running&&life.active()&&!reduced()}
  function stopTravel(){
   if(!travel)return;
   clearTimeout(timer);clearDepth();
   const t=Math.max(0,Math.min(1,(Date.now()-travel.start)/travel.ms));
   place({x:travel.from.x+(travel.to.x-travel.from.x)*t,b:travel.from.b+(travel.to.b-travel.from.b)*t});
   travel=null;delete stage.dataset.pose695;delete stage.dataset.dir698
  }
  function go(to,done){
   stopTravel();
   const distance=Math.hypot(to.x-pos.x,to.b-pos.b);
   if(reduced()||distance<.025){place(to);done();return}
   const ms=Math.round(Math.max(650,Math.min(2100,distance*4500)));
   travel={from:{...pos},to:{...to},start:Date.now(),ms};
   css('--dx698',(to.x-pos.x)/.53*100+'%');css('--dy698',-(to.b-pos.b)/.49*100+'%');css('--time698',ms+'ms');
   css('--endScale699',depthScale(to.b));
   // Update occlusion only at depth crossings, not on animation frames.
   for(const [name,cut] of Object.entries(depthCuts)){
    if((pos.b>=cut)!==(to.b>=cut)){
     const at=Math.abs((cut-pos.b)/(to.b-pos.b))*ms;
     depthTimers.push(setTimeout(()=>{stage.dataset['front'+name+'699']=String(to.b>=cut)},at))
    }
   }
   stage.dataset.dir698=to.x>pos.x?'right':'left';stage.dataset.pose695='roam';
   timer=setTimeout(()=>{if(!travel)return;clearDepth();place(to);travel=null;delete stage.dataset.pose695;delete stage.dataset.dir698;if(atlasReady)useAtlas();done()},ms)
  }
  function schedule(delay=4000+Math.random()*4500){
   stopAuto();if(!active()||selected||gesture||sleeping||travel)return;
   autoTimer=setTimeout(()=>{autoTimer=0;if(!active()||selected||gesture||sleeping||travel)return;
    const k=chooseLife(life.needs(),lastLife);lastLife=k;
    if(k==='look'){stage.dataset.idle698='look';autoTimer=setTimeout(()=>schedule(),1500);return}
    go(k==='nap'?spots.bed:spots[k],()=>{
     if(k==='nap'){
      sleeping=true;autoNap=true;stage.dataset.pose695='sleep';
      autoTimer=setTimeout(()=>{if(!active())return;wake();schedule(1200)},6500+Math.random()*3500)
     }else{stage.dataset.idle698=k;autoTimer=setTimeout(()=>schedule(),1800)}
    })
   },delay)
  }
  function suspend(){
   running=false;stopAuto();stopTravel();clearTimeout(timer);clearTimeout(fxTimer);
   delete stage.dataset.running698;delete stage.dataset.react695;
   if(autoNap){sleeping=autoNap=false;delete stage.dataset.pose695}
   if(sleeping&&stage.dataset.pose695!=='sleep'){place(spots.bed);stage.dataset.pose695='sleep'}
   selected='';gesture=null;delete stage.dataset.tool695;delete stage.dataset.drag695;fill.style.width='0%'
  }
  function resume(){if(!life||!life.active()||running)return;running=true;stage.dataset.running698='true';schedule(2500)}
  function local(p){const scale=depthScale(pos.b);return life?{x:spots.home.x+(p.x-pos.x)/scale,y:1-spots.home.b+(p.y-(1-pos.b))/scale}:p}

  function point(e){return {x:(e.clientX-rect.left)/rect.width,y:(e.clientY-rect.top)/rect.height}}
  function hint(k){status.textContent=T(instructions[k])}
  function reduced(){return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-safe60')||['0','eco'].includes(document.body.dataset.power41)}
  function wake(){stopAuto();stopTravel();clearTimeout(timer);sleeping=false;autoNap=false;delete stage.dataset.pose695;if(atlasReady)useAtlas()}
  function wakeFromTap(){
   const wasInBed=stage.dataset.pose695==='sleep';wake();
   status.textContent=T('Pupil się obudził.|Your pet is awake.|Улюбленець прокинувся.');
   if(life){if(wasInBed)go(spots.home,()=>schedule());else schedule();return}
   if(wasInBed&&!reduced()){stage.dataset.pose695='return';timer=setTimeout(()=>{if(stage.dataset.pose695==='return')wake()},WALK_MS)}
  }
  function reset(){clearTimeout(fxTimer);delete stage.dataset.react695;wake();selected='';gesture=null;delete stage.dataset.tool695;delete stage.dataset.drag695;fill.style.width='0%';schedule()}
  function select(k){if(!allowed())return;wake();selected=k;stage.dataset.tool695=k;prop.textContent=k==='joy'?(toy||icons[k]):icons[k];prop.style.left='50%';prop.style.top='90%';hint(k)}
  function setProp(p){prop.style.left=Math.max(0,Math.min(1,p.x))*100+'%';prop.style.top=Math.max(0,Math.min(1,p.y))*100+'%'}
  function begin(e,k,source){
   if(!allowed()||e.button>0||gesture)return;
   if(sleeping&&!k){wakeFromTap();suppress=Date.now()+500;return}
   if(stage.dataset.pose695==='return'&&!k){suppress=Date.now()+500;return}
   if(life){stopAuto();stopTravel()}
   if(k)select(k);
   rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;
   const p=point(e);gesture={id:e.pointerId,k:selected||'greet',last:p,start:p,total:0,source};
   stage.dataset.drag695='true';if(selected)setProp(p);
   try{source.setPointerCapture(e.pointerId)}catch{}
  }
  function move(e){if(!gesture||gesture.id!==e.pointerId)return;const p=point(e),g=gesture;
   g.total=accumulate(g.k,local(g.last),local(p),g.total);g.last=p;
   if(selected){setProp(p);fill.style.width=Math.min(100,g.total/(threshold[g.k]||1)*100)+'%'}
  }
  function end(e){
   if(!gesture||gesture.id!==e.pointerId)return;
   move(e);const g=gesture,p=g.last;gesture=null;delete stage.dataset.drag695;suppress=Date.now()+550;
   const isFood=g.k==='food'||g.k==='treat';
   const ok=isFood?region(g.k,local(p)):g.total>=(threshold[g.k]||1);
   if(ok){const k=g.k;reset();if(k==='greet')greet();else complete(k)}
   else if(g.k==='greet'){
    if(Math.hypot(p.x-g.start.x,p.y-g.start.y)<.04){
     if(region('greet',local(p))){greet();schedule()}
     else if(life&&p.y>=.68&&p.y<=.96&&p.x>=.12&&p.x<=.88){
      go(floorTarget(p),()=>schedule());return
     }
    }
    schedule()
   }
   else {hint(g.k);fill.style.width='0%';prop.style.left='50%';prop.style.top='90%'}
  }
  function cancel(e){if(gesture?.id===e.pointerId){gesture=null;delete stage.dataset.drag695;fill.style.width='0%';suppress=Date.now()+550;schedule()}}
  function bind(node,k){
   node.addEventListener('pointerdown',e=>begin(e,k,node));
   node.addEventListener('pointermove',move);node.addEventListener('pointerup',end);
   node.addEventListener('pointercancel',cancel);node.addEventListener('lostpointercapture',cancel)
  }
  bind(room,'');
  function button(node,k){bind(node,k);node.onclick=e=>{if(e?.detail===0||Date.now()>suppress)select(k)}}
  function click(e){if(!allowed())return;
   if(e?.detail!==0&&Date.now()<suppress)return;
   if(sleeping){wakeFromTap();return}
   if(stage.dataset.pose695==='return')return;
   if(selected){if(e?.detail===0){const k=selected;reset();complete(k)}return}
   if(life){stopAuto();stopTravel();schedule()}
   greet()
  }
  function sleep(){reset();sleeping=true;status.textContent += ' · '+T(instructions.energy);
   if(life){stopAuto();go(spots.bed,()=>{stage.dataset.pose695='sleep'});return}
   if(reduced()){stage.dataset.pose695='sleep';return}
   stage.dataset.pose695='walk';timer=setTimeout(()=>{if(sleeping)stage.dataset.pose695='sleep'},WALK_MS)
  }
  function react(k){clearTimeout(fxTimer);delete stage.dataset.react695;stage.dataset.react695=k;fxTimer=setTimeout(()=>delete stage.dataset.react695,850)}
  return {button,click,sleep,reset,select,react,suspend:life?suspend:reset,resume,position:()=>({...pos})}
 }
 const api={mount,region,accumulate,threshold,WALK_MS,chooseLife,depthScale,floorTarget};if(typeof module!=='undefined')module.exports=api;else root.Pets695=api;
})(typeof window!=='undefined'?window:globalThis);
