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
 function mount({room,scene,status,T,complete,greet,allowed,toy}){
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
  let rect;
  function point(e){return {x:(e.clientX-rect.left)/rect.width,y:(e.clientY-rect.top)/rect.height}}
  function hint(k){status.textContent=T(instructions[k])}
  function reduced(){return window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-safe60')||['0','eco'].includes(document.body.dataset.power41)}
  function wake(){clearTimeout(timer);sleeping=false;delete stage.dataset.pose695;if(atlasReady)useAtlas()}
  function wakeFromTap(){
   const wasInBed=stage.dataset.pose695==='sleep';wake();
   status.textContent=T('Pupil się obudził.|Your pet is awake.|Улюбленець прокинувся.');
   if(wasInBed&&!reduced()){stage.dataset.pose695='return';timer=setTimeout(()=>{if(stage.dataset.pose695==='return')wake()},WALK_MS)}
  }
  function reset(){clearTimeout(fxTimer);delete stage.dataset.react695;wake();selected='';gesture=null;delete stage.dataset.tool695;delete stage.dataset.drag695;fill.style.width='0%'}
  function select(k){if(!allowed())return;wake();selected=k;stage.dataset.tool695=k;prop.textContent=k==='joy'?(toy||icons[k]):icons[k];prop.style.left='50%';prop.style.top='90%';hint(k)}
  function setProp(p){prop.style.left=Math.max(0,Math.min(1,p.x))*100+'%';prop.style.top=Math.max(0,Math.min(1,p.y))*100+'%'}
  function begin(e,k,source){
   if(!allowed()||e.button>0||gesture)return;
   if(sleeping&&!k){wakeFromTap();suppress=Date.now()+500;return}
   if(stage.dataset.pose695==='return'&&!k){suppress=Date.now()+500;return}
   if(k)select(k);
   rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;
   const p=point(e);gesture={id:e.pointerId,k:selected||'greet',last:p,start:p,total:0,source};
   stage.dataset.drag695='true';if(selected)setProp(p);
   try{source.setPointerCapture(e.pointerId)}catch{}
  }
  function move(e){if(!gesture||gesture.id!==e.pointerId)return;const p=point(e),g=gesture;
   g.total=accumulate(g.k,g.last,p,g.total);g.last=p;
   if(selected){setProp(p);fill.style.width=Math.min(100,g.total/(threshold[g.k]||1)*100)+'%'}
  }
  function end(e){
   if(!gesture||gesture.id!==e.pointerId)return;
   move(e);const g=gesture,p=g.last;gesture=null;delete stage.dataset.drag695;suppress=Date.now()+550;
   const isFood=g.k==='food'||g.k==='treat';
   const ok=isFood?region(g.k,p):g.total>=(threshold[g.k]||1);
   if(ok){const k=g.k;reset();if(k==='greet')greet();else complete(k)}
   else if(g.k==='greet'){if(region('greet',p)&&Math.hypot(p.x-g.start.x,p.y-g.start.y)<.04)greet()}
   else {hint(g.k);fill.style.width='0%';prop.style.left='50%';prop.style.top='90%'}
  }
  function cancel(e){if(gesture?.id===e.pointerId){gesture=null;delete stage.dataset.drag695;fill.style.width='0%';suppress=Date.now()+550}}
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
   greet()
  }
  function sleep(){reset();sleeping=true;status.textContent += ' · '+T(instructions.energy);
   if(reduced()){stage.dataset.pose695='sleep';return}
   stage.dataset.pose695='walk';timer=setTimeout(()=>{if(sleeping)stage.dataset.pose695='sleep'},WALK_MS)
  }
  function react(k){clearTimeout(fxTimer);delete stage.dataset.react695;stage.dataset.react695=k;fxTimer=setTimeout(()=>delete stage.dataset.react695,850)}
  return {button,click,sleep,reset,select,react}
 }
 const api={mount,region,accumulate,threshold,WALK_MS};if(typeof module!=='undefined')module.exports=api;else root.Pets695=api;
})(typeof window!=='undefined'?window:globalThis);
