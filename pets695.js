// Interactive Luna. Transient gestures never write saves; existing care API owns rewards.
(function(root){
 'use strict';
 const icons={food:'🍎',joy:'🧶',hygiene:'🧽',treat:'🍓'};
 const instructions={
  food:'Przesuń jedzenie do pyszczka.|Drag food to the mouth.|Перетягни їжу до ротика.',
  treat:'Przesuń przysmak do pyszczka.|Drag the treat to the mouth.|Перетягни ласощі до ротика.',
  joy:'Przesuwaj zabawkę po Lunie.|Move the toy over Luna.|Води іграшкою по Луні.',
  hygiene:'Przyłóż gąbkę do Luny i pocieraj futerko.|Place the sponge on Luna and rub her fur.|Приклади губку до Луни й потри шерсть.',
  energy:'Dotknij Luny, aby ją obudzić.|Tap Luna to wake her.|Торкнися Луни, щоб розбудити.',
  cancel:'Spróbuj ponownie.|Try again.|Спробуй ще раз.'
 };
 function region(k,p){
  if(k==='food'||k==='treat')return p.x>=.49&&p.x<=.76&&p.y>=.42&&p.y<=.63;
  return spriteHit(p);
 }
 function accumulate(k,a,b,total){
  return total+contactDistance(a,b,p=>region(k,p));
 }
 const threshold={joy:.65,hygiene:.48,greet:.20};
 const titles701={joy:'Zabawa|Play|Гра',hygiene:'Mycie|Wash|Миття',greet:'Głaskanie|Petting|Погладжування',food:'Karmienie|Feeding|Годування',treat:'Przysmak|Treat|Ласощі'};
 const percentage701=(kind,total)=>Math.floor(Math.max(0,Math.min(100,total/(threshold[kind]||1)*100)));
 const WALK_MS=1000;
 // A room is rebuilt after successful care; retain the atlas readiness across mounts.
 let atlasCached=0;
 const spots={home:{x:.62,b:.14},toy:{x:.29,b:.10},bowl:{x:.72,b:.19},window:{x:.59,b:.29},bed:{x:.34,b:.23}};
 // The floor plane is normalized to the original room artwork.
 const roomSpots704={
  lounge:{...spots},garden:{...spots,home:{x:.59,b:.17},window:{x:.59,b:.27},plants:{x:.38,b:.12}},
  dream:{...spots,home:{x:.54,b:.13},window:{x:.60,b:.27}},
  kitchen:{...spots,home:{x:.63,b:.15},bowl:{x:.70,b:.13},window:{x:.63,b:.27}},
  bath:{...spots,home:{x:.59,b:.12},water:{x:.46,b:.14},window:{x:.60,b:.26}},
  play:{...spots,home:{x:.62,b:.12},toy:{x:.44,b:.09},window:{x:.61,b:.24}}
 };
 const roomHotspot704=(room,p)=>{
  const box=(x,y,w,h)=>p.x>=x&&p.x<=x+w&&p.y>=y&&p.y<=y+h;
  if(room==='kitchen'&&box(.73,.73,.23,.11))return 'food';
  if(room==='bath'&&(box(.04,.44,.36,.19)||box(.71,.71,.24,.13)))return 'hygiene';
  if(room==='play'&&(box(.69,.39,.31,.29)||box(.73,.69,.23,.15)||box(.04,.76,.22,.16)))return 'joy';
  if(room==='dream'&&box(.13,.65,.43,.16))return 'energy';
  if(room==='garden'&&box(.05,.13,.25,.40))return 'plants';
  if(room==='lounge'&&box(.02,.23,.14,.12))return 'window';
  return ''
 };
 const depthScale=b=>Math.max(.66,Math.min(1.13,1-(b-.14)*1.8));
 const depthCuts={bed:.205,bowl:.175,toy:.092,sofa:.29};
 function floorTarget(p,room){
  let x=Math.max(.29,Math.min(.72,p.x)),b=Math.max(.10,Math.min(.29,1-p.y));
  // Keep the walk target outside the bed footprint, and off the sofa.
  if(x<.56&&b>.16)b=.14;
  if(room==='kitchen'&&x<.58&&b>.16)x=.60;
  if(room==='bath'&&x<.56&&b>.15)b=.13;
  if(room==='play'&&x>.64&&b>.20)x=.60;
  if(room==='garden'&&x<.40)b=.12;
  return {x,b}
 }
 // Hit masks sampled from alpha of the existing sitting and sleeping sprites.
 // No canvas reads during interaction. Transparent pixels do not count.
 const masks={sit:{w:24,h:36,ratio:338/500,aw:0.43,ah:0.62,rows:[0x0,0x30000,0x78000,0x7c000,0x7e038,0xffdf8,0xffff8,0xffff8,0x1ffff8,0x3ffff8,0x7ffff0,0x7ffff0,0x7fffe0,0x7fffe0,0x3fffe0,0x3fffc0,0x1fff80,0x1fff00,0x1fff00,0x3fffc0,0x3fffe0,0x3fffe0,0x3ffff0,0x1ffff0,0x1ffff8,0x1ffff8,0x1ffff8,0x3ffff8,0x3ffffc,0x3ffffe,0x3ffffe,0x3fffff,0x3ffffe,0x3ffffe,0x7fffc,0x1fe0]},sleep:{w:30,h:20,ratio:500/339,aw:0.39,ah:0.32,rows:[0x1000,0x3800,0x3c00,0x7e00,0xfe7f00,0x1ffffc0,0x7fffffe,0x7ffffff,0xfffffff,0x1ffffffe,0x1ffffffe,0x1ffffffe,0x3ffffffc,0x3ffffffc,0x3ffffff8,0x1ffffff8,0x1ffffff8,0xffffff0,0x7ffff00,0xffe000]}};
 const occlusion={bed:[[0.13,0.73],[0.132,0.7],[0.15,0.68],[0.19,0.665],[0.26,0.653],[0.34,0.649],[0.43,0.655],[0.5,0.67],[0.54,0.69],[0.555,0.72],[0.56,0.77],[0.546,0.79],[0.49,0.804],[0.4,0.81],[0.29,0.81],[0.19,0.8],[0.135,0.775]],rim:[[0.13,0.71],[0.16,0.73],[0.21,0.74],[0.29,0.7440000000000001],[0.36,0.746],[0.44,0.74],[0.5,0.728],[0.55,0.705],[0.56,0.76],[0.545,0.79],[0.49,0.804],[0.4,0.81],[0.29,0.81],[0.19,0.8],[0.135,0.775]],bowl:[[0.76,0.755],[0.79,0.74],[0.84,0.733],[0.89,0.74],[0.93,0.754],[0.956,0.8109999999999999],[0.946,0.8240000000000001],[0.89,0.833],[0.8,0.835],[0.7440000000000001,0.8240000000000001],[0.73,0.813]],toy:[[0.05,0.7959999999999999],[0.09,0.764],[0.14,0.752],[0.2,0.7609999999999999],[0.24,0.79],[0.25,0.82],[0.245,0.85],[0.27,0.8759999999999999],[0.31,0.884],[0.35,0.885],[0.384,0.897],[0.39299999999999996,0.915],[0.374,0.924],[0.344,0.919],[0.292,0.905],[0.24,0.89],[0.2,0.91],[0.14,0.92],[0.08,0.9079999999999999],[0.045,0.878],[0.035,0.8340000000000001]],sofa:[[1.0,0.395],[0.87,0.4],[0.83,0.42],[0.79,0.428],[0.8,0.48],[0.75,0.494],[0.72,0.523],[0.72,0.605],[0.74,0.66],[0.76,0.68],[0.76,0.71],[0.78,0.72],[0.79,0.69],[0.87,0.7],[0.9,0.72],[1.0,0.725]]};
 // The new room illustrations share the floor plan, but foreground contours
 // were traced independently; the same polygons drive rendering and hit tests.
 const alternateOcclusion703={
  garden:{
   bed:[[.126,.74],[.128,.704],[.149,.681],[.185,.667],[.257,.654],[.35,.648],[.435,.652],[.508,.669],[.542,.688],[.56,.723],[.56,.76],[.547,.786],[.507,.802],[.43,.814],[.34,.815],[.26,.809],[.18,.797],[.132,.778]],
   rim:[[.127,.723],[.15,.74],[.20,.751],[.29,.754],[.37,.754],[.45,.748],[.51,.738],[.558,.71],[.56,.76],[.547,.786],[.507,.802],[.43,.814],[.34,.815],[.26,.809],[.18,.797],[.132,.778]],
   bowl:[[.75,.759],[.78,.743],[.836,.733],[.894,.74],[.934,.756],[.955,.813],[.947,.825],[.89,.836],[.80,.836],[.744,.824],[.73,.812]],
   toy:[[.044,.792],[.085,.765],[.137,.751],[.192,.758],[.237,.785],[.252,.822],[.246,.86],[.274,.88],[.319,.883],[.365,.891],[.388,.908],[.38,.925],[.355,.928],[.34,.915],[.28,.902],[.234,.889],[.205,.9],[.16,.914],[.10,.913],[.055,.884],[.037,.84]],
   sofa:[[1,.396],[.89,.405],[.833,.429],[.82,.474],[.758,.486],[.728,.512],[.714,.555],[.722,.623],[.744,.671],[.76,.713],[.78,.716],[.79,.689],[.87,.69],[.92,.723],[1,.725]]
  },
  dream:{
   bed:[[.128,.74],[.132,.699],[.154,.68],[.203,.662],[.276,.652],[.35,.648],[.433,.654],[.501,.67],[.543,.693],[.56,.729],[.557,.769],[.542,.79],[.492,.805],[.407,.815],[.329,.815],[.244,.81],[.18,.798],[.13,.778]],
   rim:[[.13,.722],[.165,.741],[.216,.753],[.295,.755],[.376,.754],[.452,.748],[.514,.735],[.557,.711],[.557,.769],[.542,.79],[.492,.805],[.407,.815],[.329,.815],[.244,.81],[.18,.798],[.13,.778]],
   bowl:[[.75,.758],[.79,.744],[.84,.735],[.892,.74],[.936,.756],[.957,.81],[.95,.824],[.89,.837],[.80,.835],[.745,.824],[.73,.812]],
   toy:[[.046,.793],[.083,.765],[.14,.752],[.20,.765],[.239,.79],[.255,.829],[.249,.86],[.275,.882],[.324,.883],[.366,.897],[.386,.91],[.379,.926],[.355,.93],[.338,.915],[.279,.903],[.236,.892],[.196,.911],[.145,.92],[.09,.909],[.048,.882],[.037,.838]],
   sofa:[[1,.396],[.897,.401],[.836,.43],[.823,.48],[.761,.487],[.729,.512],[.714,.55],[.719,.61],[.743,.664],[.76,.713],[.78,.717],[.795,.69],[.87,.69],[.92,.72],[1,.729]]
  },
  kitchen:{
   bed:[[.133,.74],[.15,.715],[.19,.70],[.25,.693],[.34,.69],[.43,.694],[.50,.708],[.54,.73],[.543,.76],[.53,.783],[.48,.797],[.37,.80],[.25,.798],[.16,.78]],
   rim:[[.135,.743],[.20,.756],[.29,.761],[.38,.762],[.48,.754],[.54,.735],[.543,.76],[.53,.783],[.48,.797],[.37,.80],[.25,.798],[.16,.78]],
   bowl:[[.732,.809],[.755,.762],[.79,.746],[.83,.734],[.88,.737],[.922,.752],[.947,.79],[.957,.813],[.936,.826],[.85,.836],[.77,.828]],
   toy:[[.038,.836],[.05,.80],[.083,.772],[.13,.758],[.18,.762],[.225,.782],[.246,.828],[.263,.85],[.31,.87],[.37,.897],[.405,.918],[.37,.93],[.27,.915],[.20,.895],[.13,.914],[.07,.90]],
   sofa:[[1,.33],[.92,.337],[.85,.36],[.81,.40],[.805,.476],[.743,.485],[.715,.51],[.71,.56],[.722,.618],[.743,.68],[.76,.704],[.79,.699],[.88,.712],[1,.728]]
  },
  bath:{
   bed:[[.12,.729],[.117,.695],[.15,.669],[.21,.648],[.32,.637],[.42,.64],[.50,.659],[.54,.683],[.55,.719],[.546,.762],[.524,.789],[.47,.805],[.35,.81],[.22,.805],[.135,.776]],
   rim:[[.12,.706],[.16,.728],[.22,.742],[.31,.748],[.40,.747],[.49,.733],[.548,.702],[.546,.762],[.524,.789],[.47,.805],[.35,.81],[.22,.805],[.135,.776]],
   bowl:[[.708,.807],[.735,.763],[.77,.745],[.79,.723],[.83,.715],[.866,.72],[.89,.74],[.92,.752],[.94,.793],[.95,.813],[.92,.827],[.82,.835],[.75,.828]],
   toy:[[.035,.836],[.045,.80],[.075,.766],[.123,.752],[.175,.76],[.217,.788],[.25,.84],[.28,.866],[.34,.893],[.38,.908],[.387,.925],[.36,.931],[.28,.92],[.20,.902],[.14,.912],[.08,.90],[.042,.877]],
   sofa:[[1,.389],[.92,.395],[.87,.42],[.83,.442],[.768,.452],[.733,.467],[.716,.504],[.72,.558],[.735,.605],[.746,.666],[.77,.676],[.785,.657],[.89,.676],[.95,.697],[1,.695]]
  },
  play:{
   bed:[[.13,.736],[.13,.705],[.16,.678],[.21,.658],[.30,.65],[.40,.651],[.48,.663],[.53,.684],[.55,.72],[.555,.763],[.545,.787],[.49,.80],[.40,.815],[.30,.816],[.20,.806],[.14,.78]],
   rim:[[.13,.714],[.17,.739],[.23,.751],[.32,.756],[.42,.753],[.50,.738],[.55,.713],[.555,.763],[.545,.787],[.49,.80],[.40,.815],[.30,.816],[.20,.806],[.14,.78]],
   bowl:[[.73,.807],[.75,.75],[.79,.708],[.82,.72],[.86,.697],[.89,.69],[.925,.701],[.94,.76],[.95,.81],[.936,.826],[.88,.837],[.78,.829]],
   toy:[[.038,.835],[.05,.795],[.09,.77],[.14,.752],[.19,.76],[.235,.789],[.25,.825],[.245,.861],[.27,.88],[.31,.888],[.355,.895],[.382,.913],[.385,.926],[.35,.93],[.32,.916],[.27,.9],[.231,.888],[.18,.91],[.12,.919],[.075,.906],[.04,.874]],
   sofa:[[1,.397],[.91,.392],[.83,.409],[.79,.429],[.76,.461],[.77,.488],[.72,.492],[.686,.52],[.69,.591],[.70,.653],[.73,.674],[.755,.665],[.77,.65],[.86,.66],[.90,.69],[1,.706]]
  }
 };
 const roomOcclusion703=room=>alternateOcclusion703[room]||occlusion;
 const clip703=poly=>'polygon('+poly.map(([x,y])=>(x*100).toFixed(2)+'% '+(y*100).toFixed(2)+'%').join(',')+')';
 function insidePolygon(p,poly){
  let inside=false;
  for(let i=0,j=poly.length-1;i<poly.length;j=i++){
   const [x,y]=poly[i],[a,b]=poly[j];
   if((y>p.y)!=(b>p.y)&&p.x<(a-x)*(p.y-y)/(b-y)+x)inside=!inside;
  }
  return inside
 }
 function spriteHit(p,position=spots.home,aspect=852/1034,pose='sit',front=null,scale=1){
  const mask=masks[pose]||masks.sit;
  if(!Number.isFinite(p.x)||!Number.isFinite(p.y)||!Number.isFinite(aspect)||aspect<=0)return false;
  const w=Math.min(mask.aw,mask.ah*mask.ratio/aspect)*scale;
  const h=w*aspect/mask.ratio;
  const x=(p.x-position.x)/w+.5,y=(p.y-(1-position.b-h))/h;
  if(x<0||x>=1||y<0||y>=1)return false;
  if(!(mask.rows[Math.floor(y*mask.h)]&(1<<Math.floor(x*mask.w))))return false;
  if(front)for(const name of Object.keys(occlusion)){
   const on=name==='rim'?pose==='sleep':name==='bed'?pose!=='sleep'&&front.frontbed699==='true':front['front'+name+'699']==='true';
   if(on&&insidePolygon(p,roomOcclusion703(front.room703)[name]))return false
  }
  return true
 }
 function contactDistance(a,b,hit,scale=1){
  if(!a||!hit(a)||!hit(b))return 0;
  const length=Math.hypot(a.x-b.x,a.y-b.y)/scale;
  if(!Number.isFinite(length)||length===0)return 0;
  // Reject a jump across negative space; do not reward the gap between samples.
  if(length>.20)return 0;
  const n=Math.max(1,Math.ceil(length/.012));
  for(let i=1;i<n;i++)if(!hit({x:a.x+(b.x-a.x)*i/n,y:a.y+(b.y-a.y)*i/n}))return 0;
  return Math.min(.16,length)
 }
 function chooseLife(needs={},last='',random=Math.random,room){
  const options=[['toy',1+(100-(needs.joy??100))/25],['bowl',1+(100-(needs.food??100))/25],['window',2],['home',2],['nap',1+(100-(needs.energy??100))/20],['look',3],['water',room==='bath'?5:0],['plants',room==='garden'?5:0]].filter(([k,w])=>w>0&&k!==last&&(!room||room==='dream'||k!=='nap')&&(!room||k!=='bowl'||room==='kitchen')&&(!room||k!=='toy'||room==='play'));
  let r=random()*options.reduce((sum,o)=>sum+o[1],0);
  return options.find(o=>(r-=o[1])<0)?.[0]||options.at(-1)[0]
 }

 function mount({room,scene,status,T,complete,greet,allowed,toy,life,roomAction}){
  const el=(tag,cls)=>{const n=document.createElement(tag);n.className=cls;return n};
  const stage=el('span','petsStage695'),pet=el('span','petsActor695'),prop=el('span','petsProp695'),meter=el('span','petsGestureMeter695'),fill=el('span','');
  const readout=el('b','petsPercent701'),caption=el('small','petsCaption701'),progressLabel=el('span','petsProgressLabel701');
  progressLabel.append(caption,readout);meter.append(fill,progressLabel);
  stage.setAttribute('aria-hidden','true');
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
  const fx=el('span','petsGestureFX701'),particles=[];
  for(let i=0;i<8;i++){const n=el('span','petsParticle701');particles.push(n);fx.append(n)}
  stage.append(fx);
  let selected='',gesture=null,timer=0,fxTimer=0,sleeping=false,suppress=0;
  let progressKind='',progressTotal=0,fxCursor=0,fxDistance=0,shownPercent=-1,shownCaption='';
  let rect,autoTimer=0,travel=null,autoNap=false,lastLife='',running=false,depthTimers=[];
  const destinations=roomSpots704[life?.room]||spots;
  let pos=life?.initial&&Number.isFinite(life.initial.x)&&Number.isFinite(life.initial.b)?{...life.initial}:{...destinations.home};
  const css=(k,v)=>pet.style.setProperty?pet.style.setProperty(k,v):pet.style[k]=v;
  function depth(b){for(const [name,cut] of Object.entries(depthCuts))stage.dataset['front'+name+'699']=String(b>=cut)}
  function clearDepth(){for(const id of depthTimers)clearTimeout(id);depthTimers=[]}
  function place(p){pos={...p};css('--posX698',pos.x*100+'%');css('--posB698',pos.b*100+'%');css('--scale699',depthScale(pos.b));if(life)depth(pos.b)}

  if(life){
   stage.dataset.life698='true';stage.dataset.room703=['garden','dream','kitchen','bath','play'].includes(life.room)?life.room:'lounge';place(pos);
   const world=el('span','petsWorld698');for(const name of ['light','stars','motes'])world.append(el('span','petsWorld-'+name+'698'));
   stage.append(world);
   const environment=el('span','petsEnvironment703');for(const name of ['window','orb','candle','lantern'])environment.append(el('span','petsEnv-'+name+'703'));stage.append(environment);
   if(['kitchen','bath','play'].includes(stage.dataset.room703)){
    const activity=el('span','petsRoomActivity704');for(let i=0;i<5;i++)activity.append(el('span','petsRoomParticle704'));stage.append(activity)
   }
   for(const name of ['bed','rim','bowl','toy','sofa']){
    const layer=el('span','petsDepth699 petsDepth-'+name+'699');
    if(stage.dataset.room703!=='lounge')layer.style.clipPath=clip703(roomOcclusion703(stage.dataset.room703)[name]);
    stage.append(layer)
   }
   stage.dataset.day698=String(new Date().getHours()>=6&&new Date().getHours()<18)
  }
  function clearEffects(){for(const n of particles)delete n.dataset.kind701;fxCursor=0;fxDistance=0;delete stage.dataset.live701}
  function clearProgress(){progressKind='';progressTotal=0;shownPercent=-1;shownCaption='';delete stage.dataset.progress701;delete stage.dataset.ready701;fill.style.width='0%';readout.textContent='0%';caption.textContent='';clearEffects()}
  function paintProgress(kind,total,on,foodReady=false){
   const isFood=kind==='food'||kind==='treat';
   const pct=isFood?(foodReady?100:0):percentage701(kind,total);
   if(pct!==shownPercent){shownPercent=pct;fill.style.width=pct+'%';readout.textContent=pct+'%'}
   const msg=pct===100?'Puść — gotowe!|Release — ready!|Відпусти — готово!':on?titles701[kind]:'Dotknij Luny|Touch Luna|Торкнися Луни';
   if(msg!==shownCaption){shownCaption=msg;caption.textContent=T(msg)}
   if(pct===100)stage.dataset.ready701='true';else delete stage.dataset.ready701;
   if(selected||on||total>0)stage.dataset.progress701=kind;
  }
  function particle(kind,p,distance){
   if(distance<=0)return;
   fxDistance+=distance;
   if(fxDistance<.025)return;
   fxDistance=0;
   const node=particles[fxCursor++%particles.length];
   node.dataset.kind701=kind;node.dataset.burst701=node.dataset.burst701==='a'?'b':'a';
   node.style.left=p.x*100+'%';node.style.top=p.y*100+'%';
   node.textContent=kind==='joy'?(fxCursor%2?'✦':'✧'):kind==='greet'?'♥':'';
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
   stopTravel();if(!selected&&progressKind==='greet')clearProgress();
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
    const k=chooseLife(life.needs(),lastLife,Math.random,life.room);lastLife=k;
    if(k==='look'){stage.dataset.idle698='look';autoTimer=setTimeout(()=>schedule(),1500);return}
    go(k==='nap'?destinations.bed:destinations[k],()=>{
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
   if(sleeping&&stage.dataset.pose695!=='sleep'){place(destinations.bed);stage.dataset.pose695='sleep'}
   selected='';gesture=null;delete stage.dataset.tool695;delete stage.dataset.drag695;feedback(false);clearProgress()
  }
  function resume(){if(!life||!life.active()||running)return;running=true;stage.dataset.running698='true';schedule(2500)}
  function local(p){const scale=depthScale(pos.b);return life?{x:spots.home.x+(p.x-pos.x)/scale,y:1-spots.home.b+(p.y-(1-pos.b))/scale}:p}

  function contact(p){
   if(!rect?.width||!rect.height)return false;
   const pose=stage.dataset.pose695==='sleep'?'sleep':'sit';
   const position=life?pos:pose==='sleep'?spots.bed:spots.home;
   return spriteHit(p,position,rect.width/rect.height,pose,life?stage.dataset:null,life?depthScale(pos.b):1)
  }
  function feedback(on){if(on)stage.dataset.contact700='true';else delete stage.dataset.contact700}
  function point(e){return {x:(e.clientX-rect.left)/rect.width,y:(e.clientY-rect.top)/rect.height}}
  function hint(k){status.textContent=T(instructions[k])}
  function reduced(){return !!stage.closest?.('[data-lite222]')||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches||document.documentElement.hasAttribute('data-safe60')||['0','eco'].includes(document.body.dataset.power41)}
  function wake(){stopAuto();stopTravel();clearTimeout(timer);sleeping=false;autoNap=false;delete stage.dataset.pose695;if(atlasReady)useAtlas()}
  function wakeFromTap(){
   const wasInBed=stage.dataset.pose695==='sleep';wake();
   status.textContent=T('Pupil się obudził.|Your pet is awake.|Улюбленець прокинувся.');
   if(life){if(wasInBed)go(destinations.home,()=>schedule());else schedule();return}
   if(wasInBed&&!reduced()){stage.dataset.pose695='return';timer=setTimeout(()=>{if(stage.dataset.pose695==='return')wake()},WALK_MS)}
  }
  function reset(){clearTimeout(fxTimer);delete stage.dataset.react695;wake();selected='';gesture=null;delete stage.dataset.tool695;delete stage.dataset.drag695;feedback(false);clearProgress();schedule()}
  function select(k){if(!allowed())return;wake();if(progressKind!==k)clearProgress();selected=k;progressKind=k;stage.dataset.tool695=k;prop.textContent=k==='joy'?(toy||icons[k]):icons[k];prop.style.left='50%';prop.style.top='90%';hint(k);paintProgress(k,progressTotal,false)}
  function setProp(p){prop.style.left=Math.max(0,Math.min(1,p.x))*100+'%';prop.style.top=Math.max(0,Math.min(1,p.y))*100+'%'}
  function begin(e,k,source){
   if(!allowed()||e.button>0||gesture)return;
   if(sleeping&&!k){
    rect=stage.getBoundingClientRect();
    if(contact(point(e)))wakeFromTap();
    suppress=Date.now()+550;return
   }
   if(stage.dataset.pose695==='return'&&!k){suppress=Date.now()+500;return}
   if(life){stopAuto();stopTravel()}
   if(k)select(k);
   rect=stage.getBoundingClientRect();if(!rect.width||!rect.height)return;
   const p=point(e),kind=selected||'greet';
   if(progressKind!==kind){clearProgress();progressKind=kind}
   gesture={id:e.pointerId,k:kind,last:p,start:p,total:progressTotal,source};
   stage.dataset.drag695='true';const on=contact(p);feedback(on);if(selected)setProp(p);
   paintProgress(kind,progressTotal,on,region('food',local(p)));
   try{source.setPointerCapture(e.pointerId)}catch{}
  }
  function move(e){if(!gesture||gesture.id!==e.pointerId)return;const p=point(e),g=gesture;
   const d=contactDistance(g.last,p,contact,life?depthScale(pos.b):1),on=contact(p);
   const continuous=Object.prototype.hasOwnProperty.call(threshold,g.k);
   if(continuous)g.total=Math.min(threshold[g.k],g.total+d);
   g.last=p;feedback(on);
   if(on&&d>0&&continuous){stage.dataset.live701=g.k;particle(g.k,p,d)}else if(!on)delete stage.dataset.live701;
   if(selected)setProp(p);
   paintProgress(g.k,g.total,on,region('food',local(p)))
  }
  function end(e){
   if(!gesture||gesture.id!==e.pointerId)return;
   move(e);const g=gesture,p=g.last;gesture=null;delete stage.dataset.drag695;feedback(false);delete stage.dataset.live701;suppress=Date.now()+550;
   const isFood=g.k==='food'||g.k==='treat';
   const ok=isFood?region(g.k,local(p)):g.total>=(threshold[g.k]||1);
   if(ok){const k=g.k;reset();if(k==='greet')greet();else complete(k)}
   else if(g.k==='greet'){
    progressTotal=g.total;
    if(Math.hypot(p.x-g.start.x,p.y-g.start.y)<.04){
     if(contact(p)&&contact(g.start)&&g.total===0){clearProgress();greet();schedule()}
     else if(life&&roomHotspot704(life.room,p)){
      const action=roomHotspot704(life.room,p);clearProgress();
      if(action==='plants'||action==='window'){go(destinations[action],()=>schedule());return}
      roomAction?.(action);return
     }
     else if(life&&p.y>=.68&&p.y<=.96&&p.x>=.12&&p.x<=.88){
      go(floorTarget(p,life.room),()=>schedule());return
     }
    }
    if(progressTotal>0)paintProgress(g.k,progressTotal,false);else clearProgress();
    schedule()
   }
   else {progressTotal=isFood?0:g.total;hint(g.k);paintProgress(g.k,progressTotal,false);prop.style.left='50%';prop.style.top='90%'}
  }
  function cancel(e){if(gesture?.id===e.pointerId){const k=gesture.k;gesture=null;delete stage.dataset.drag695;feedback(false);clearEffects();suppress=Date.now()+550;if(selected||progressTotal>0)paintProgress(k,progressTotal,false);else clearProgress();schedule()}}
  function bind(node,k){
   node.addEventListener('pointerdown',e=>begin(e,k,node));
   node.addEventListener('pointermove',move);node.addEventListener('pointerup',end);
   node.addEventListener('pointercancel',cancel);node.addEventListener('lostpointercapture',cancel)
  }
  bind(room,'');
  function button(node,k){bind(node,k);node.onclick=e=>{if(e?.detail===0||Date.now()>suppress)select(k)}}
  function click(e){if(!allowed())return;
   if(e?.detail!==0)return; // pointer actions are exclusively handled by pointerup
   if(sleeping){wakeFromTap();return}
   if(stage.dataset.pose695==='return')return;
   if(selected){if(e?.detail===0){const k=selected;reset();complete(k)}return}
   if(life){stopAuto();stopTravel();schedule()}
   greet()
  }
  function sleep(){reset();sleeping=true;status.textContent += ' · '+T(instructions.energy);
   if(life){stopAuto();go(destinations.bed,()=>{stage.dataset.pose695='sleep'});return}
   if(reduced()){stage.dataset.pose695='sleep';return}
   stage.dataset.pose695='walk';timer=setTimeout(()=>{if(sleeping)stage.dataset.pose695='sleep'},WALK_MS)
  }
  function arrive(){if(life&&allowed()&&active()){stopAuto();go(destinations.home,()=>schedule())}}
  function react(k){clearTimeout(fxTimer);delete stage.dataset.react695;stage.dataset.react695=k;fxTimer=setTimeout(()=>delete stage.dataset.react695,850)}
  return {button,click,sleep,reset,select,react,arrive,suspend:life?suspend:reset,resume,position:()=>({...pos})}
 }
 const api={mount,region,accumulate,threshold,WALK_MS,chooseLife,depthScale,floorTarget,spriteHit,contactDistance,percentage701,roomOcclusion703,clip703,roomHotspot704,roomSpots704};if(typeof module!=='undefined')module.exports=api;else root.Pets695=api;
})(typeof window!=='undefined'?window:globalThis);
