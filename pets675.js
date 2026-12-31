'use strict';
// Fajranto Pets 0.6.80. Local progression, care, bond, economy and shop.
window.Pets675=(()=>{
 const T=tr21,E=make21;
 const entitled=()=>window.GamesGate222?.allowed?.()===true||(!window.GamesGate222&&typeof Window==='undefined');
 const species=[
  {id:'luna',name:'Luna',desc:'Kosmiczny kotek|Cosmic kitten|Космічне кошеня'},
  {id:'pyro',name:'Pyro',desc:'Ognisty lisek|Fire fox|Вогняне лисеня'},
  {id:'aqua',name:'Aqua',desc:'Wodny smok|Water dragon|Водяний дракон'},
  {id:'mossy',name:'Mossy',desc:'Leśny duszek|Forest sprite|Лісовий дух'}
 ];
 const ids=new Set(species.map(x=>x.id)),needs=['food','energy','joy','hygiene'];
 const minute=60000,day=1440*minute,periods={food:10*minute,energy:12*minute,joy:15*minute,hygiene:22*minute};
 const gains={food:50,energy:60,joy:40,hygiene:55},bondLimit=5,greetDelay=6*60*minute;
 const coinLimit=100,coinMax=1000000000,xpLimit=240,maxLevel=20;
 const threshold680=l=>{const n=Math.max(0,Math.min(maxLevel-1,l-1));return 80*n+10*n*(n-1)};
 function level680(xp){let l=1;while(l<maxLevel&&xp>=threshold680(l+1))l++;return l}
 const milestone680={5:'moon',10:'cometToy',15:'aurora',20:'celestial'};
 const stage680=l=>l>=20?4:l>=15?3:l>=10?2:l>=5?1:0;
 const stageNames680=['Maluch|Little one|Малюк','Odkrywca|Explorer|Дослідник','Towarzysz|Companion|Товариш','Mistrz|Master|Майстер','Legenda|Legend|Легенда'];
 const levelReward680=l=>30+5*l;
 const freshProgress680=(now,xp=0)=>({windowAt:now,earned:0,lastAt:0,rewardedThrough:level680(xp)});

 const catalog=[
  {id:'food5',type:'food',qty:5,price:30,icon:'🍎',name:'Karma ×5|Food ×5|Корм ×5',desc:'+50 najedzenia / porcja|+50 fullness / portion|+50 ситості / порція'},
  {id:'treat3',type:'treat',qty:3,price:45,icon:'🍓',name:'Przysmak ×3|Treat ×3|Ласощі ×3',desc:'+75 najedzenia / porcja|+75 fullness / portion|+75 ситості / порція'},
  {id:'ball',type:'toy',price:100,bonus:10,icon:'🎾',name:'Piłka|Ball|М’яч',desc:'Zabawa +50|Play +50|Гра +50'},
  {id:'plush',type:'toy',price:180,bonus:20,icon:'🧸',name:'Pluszak|Plush|Плюшева іграшка',desc:'Zabawa +60|Play +60|Гра +60'},
  {id:'rose',type:'decor',price:150,icon:'🌸',name:'Rose Glow|Rose Glow|Rose Glow',desc:'Różowa oprawa salonu|Rose room frame|Рожева рамка вітальні'},
  {id:'star',type:'decor',price:240,icon:'🌟',name:'Starlight|Starlight|Starlight',desc:'Kosmiczna oprawa salonu|Cosmic room frame|Космічна рамка вітальні'},
  {id:'crown',type:'decor',price:400,icon:'👑',name:'Royal Gold|Royal Gold|Royal Gold',desc:'Złota oprawa salonu|Golden room frame|Золота рамка вітальні'},
  {id:'moon',type:'decor',rewardLevel:5,icon:'🌙',name:'Moonlight|Moonlight|Moonlight',desc:'Perłowa oprawa salonu|Pearl room frame|Перлова рамка вітальні'},
  {id:'cometToy',type:'toy',rewardLevel:10,bonus:30,icon:'☄️',name:'Kometa|Comet|Комета',desc:'Zabawa +70|Play +70|Гра +70'},
  {id:'aurora',type:'decor',rewardLevel:15,icon:'💠',name:'Aurora|Aurora|Aurora',desc:'Oprawa zorzy polarnej|Aurora room frame|Рамка полярного сяйва'},
  {id:'celestial',type:'decor',rewardLevel:20,icon:'💎',name:'Celestial|Celestial|Celestial',desc:'Kryształowa oprawa salonu|Crystal room frame|Кришталева рамка вітальні'}
 ];
 const byId=id=>catalog.find(x=>x.id===id);
 const rooms703=[
  ['lounge','Salon|Lounge|Вітальня','Salon|Lounge|Зала'],
  ['kitchen','Kuchnia|Kitchen|Кухня','Kuchnia|Kitchen|Кухня'],
  ['bath','Łazienka|Bathroom|Ванна','Łazienka|Bath|Ванна'],
  ['dream','Sypialnia|Bedroom|Спальня','Sypialnia|Bedroom|Спальня'],
  ['play','Pokój zabaw|Playroom|Ігрова кімната','Zabawa|Play|Гра'],
  ['garden','Ogród zimowy|Conservatory|Зимовий сад','Ogród|Garden|Сад']
 ];
 const careRoom704={food:'kitchen',treat:'kitchen',energy:'dream',joy:'play',hygiene:'bath'};
 const roomLabel704=id=>rooms703.find(row=>row[0]===id)?.[1]||rooms703[0][1];
 const icons703={food5:0,treat3:1,ball:2,plush:3,rose:4,star:5,crown:6,moon:7,cometToy:8,aurora:9,celestial:10,basic:11,none:12,bond:13,coins:14,chest:15};
 function itemArt703(id,cls=''){const art=E('span','petsItemArt703 '+cls);art.dataset.icon703=String(icons703[id]??15);art.setAttribute('aria-hidden','true');return art}

 const durable=catalog.filter(x=>x.type==='toy'||x.type==='decor').map(x=>x.id);
 const freshShop=now=>({treats:0,owned:[],toy:'basic',decor:'none',windowAt:now,earned:0,lastAt:0});
 const validTime=n=>Number.isSafeInteger(n)&&n>0&&n<=8640000000000000;
 const keyFor675=scope=>scope+':pets675:v1';
 const scope675=()=>localName+accountSuffix();
 const validName675=n=>typeof n==='string'&&n===n.trim()&&n.length>=1&&n.length<=32&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/.test(n);
 const ownKeys=(v,keys)=>!!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k)));
 const bounded=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 function valid675(v){
  const basic=['version','pet','coins','inventory','needs','xp','bond'],timed=[...basic,'clock','refillAt'];
  const timing=()=>ownKeys(v.clock,needs)&&Object.values(v.clock).every(validTime)&&validTime(v.refillAt);
  const relation=()=>ownKeys(v.relation,['windowAt','earned','greetAt'])&&validTime(v.relation.windowAt)&&bounded(v.relation.earned,bondLimit)&&(v.relation.greetAt===0||validTime(v.relation.greetAt));
  const economy=()=>ownKeys(v.shop,['treats','owned','toy','decor','windowAt','earned','lastAt'])&&bounded(v.shop.treats,100000)&&Array.isArray(v.shop.owned)&&v.shop.owned.length<=durable.length&&new Set(v.shop.owned).size===v.shop.owned.length&&[...v.shop.owned].every(id=>durable.includes(id))&&(v.shop.toy==='basic'||v.shop.owned.includes(v.shop.toy)&&byId(v.shop.toy)?.type==='toy')&&(v.shop.decor==='none'||v.shop.owned.includes(v.shop.decor)&&byId(v.shop.decor)?.type==='decor')&&validTime(v.shop.windowAt)&&bounded(v.shop.earned,coinLimit)&&(v.shop.lastAt===0||validTime(v.shop.lastAt));
  const progress=()=>ownKeys(v.progress,['windowAt','earned','lastAt','rewardedThrough'])&&validTime(v.progress.windowAt)&&bounded(v.progress.earned,xpLimit)&&(v.progress.lastAt===0||validTime(v.progress.lastAt))&&v.progress.rewardedThrough===level680(v.xp)&&Object.entries(milestone680).every(([l,id])=>+l>v.progress.rewardedThrough||v.shop.owned.includes(id))&&v.shop.owned.every(id=>!byId(id)?.rewardLevel||byId(id).rewardLevel<=v.progress.rewardedThrough);
  return !!v&&((v.version===1&&ownKeys(v,basic))||(v.version===2&&ownKeys(v,timed)&&timing())||(v.version===3&&ownKeys(v,[...timed,'relation'])&&timing()&&relation())||(v.version===4&&ownKeys(v,[...timed,'relation','shop'])&&timing()&&relation()&&economy()&&v.shop.owned.every(id=>!byId(id)?.rewardLevel))||(v.version===5&&ownKeys(v,[...timed,'relation','shop','progress'])&&timing()&&relation()&&economy()&&progress()))&&ownKeys(v.pet,['species','name','adoptedAt'])&&ids.has(v.pet.species)&&validName675(v.pet.name)&&validTime(v.pet.adoptedAt)&&bounded(v.coins,1000000000)&&ownKeys(v.inventory,['food','toy'])&&Object.values(v.inventory).every(n=>bounded(n,100000))&&ownKeys(v.needs,needs)&&Object.values(v.needs).every(n=>bounded(n,100))&&bounded(v.xp,1000000000)&&bounded(v.bond,100)
 }
 const newRelation=now=>({windowAt:now,earned:0,greetAt:0});
 function starter675(id,name,now=Date.now()){
  if(typeof name!=='string')return null;
  const v={version:5,progress:freshProgress680(now),shop:freshShop(now),relation:newRelation(now),clock:Object.fromEntries(needs.map(k=>[k,now])),refillAt:now,pet:{species:id,name:name.trim(),adoptedAt:now},coins:500,inventory:{food:10,toy:1},needs:{food:100,energy:100,joy:100,hygiene:100},xp:0,bond:0};
  return valid675(v)?v:null
 }
 function advance675(v,now=Date.now()){
  if(!valid675(v)||!validTime(now))return null;
  // Foundation saves start their care clock on first open, never retroactive.
  let migrated=false;
  if(v.version===1){v={...v,version:2,clock:Object.fromEntries(needs.map(k=>[k,now])),refillAt:now};migrated=true}
  if(v.version===2){v={...v,version:3,relation:newRelation(now)};migrated=true}
  if(v.version===3){v={...v,version:4,shop:freshShop(now)};migrated=true}
  if(v.version===4){
   const progress=freshProgress680(now,v.xp),owned=[...v.shop.owned];
   for(const [l,id] of Object.entries(milestone680))if(+l<=progress.rewardedThrough&&!owned.includes(id))owned.push(id);
   v={...v,version:5,progress,shop:{...v.shop,owned}};migrated=true
  }
  const next={...v,needs:{...v.needs},clock:{...v.clock},inventory:{...v.inventory}};
  let changed=migrated;
  for(const k of needs){
   const steps=Math.max(0,Math.floor((now-v.clock[k])/periods[k]));
   if(!steps)continue;
   next.needs[k]=Math.max(0,v.needs[k]-steps);
   next.clock[k]=v.clock[k]+steps*periods[k];changed=true
  }
  const days=Math.max(0,Math.floor((now-v.refillAt)/day));
  if(days){
   next.inventory.food=Math.max(v.inventory.food,Math.min(10,v.inventory.food+3*days));
   next.refillAt=v.refillAt+days*day;changed=true
  }
  const windows=Math.max(0,Math.floor((now-v.relation.windowAt)/day));
  if(windows){next.relation={...v.relation,windowAt:v.relation.windowAt+windows*day,earned:0};changed=true}
  const coinWindows=Math.max(0,Math.floor((now-v.shop.windowAt)/day));
  if(coinWindows){next.shop={...v.shop,windowAt:v.shop.windowAt+coinWindows*day,earned:0};changed=true}
  const xpWindows=Math.max(0,Math.floor((now-v.progress.windowAt)/day));
  if(xpWindows){next.progress={...v.progress,windowAt:v.progress.windowAt+xpWindows*day,earned:0};changed=true}
  return changed?next:v
 }
 function grantXp680(v,restored,now){
  const progress=v.progress;
  const empty={value:v,xpGained:0,levels:[],levelCoins:0,unlocked:[]};
  if(now<progress.windowAt||now<progress.lastAt||now<v.relation.greetAt||now<v.shop.lastAt||now<Math.max(...Object.values(v.clock),v.refillAt))return empty;
  const xpGained=Math.max(0,Math.min(60,restored,xpLimit-progress.earned,threshold680(maxLevel)-v.xp));
  if(!xpGained)return empty;
  const xp=v.xp+xpGained,level=level680(xp),levels=[],unlocked=[],owned=[...v.shop.owned];let reward=0;
  for(let l=progress.rewardedThrough+1;l<=level;l++){
   levels.push(l);reward+=levelReward680(l);
   if(milestone680[l]&&!owned.includes(milestone680[l])){owned.push(milestone680[l]);unlocked.push(milestone680[l])}
  }
  const levelCoins=Math.min(reward,coinMax-v.coins);
  return {value:{...v,xp,coins:v.coins+levelCoins,shop:{...v.shop,owned},progress:{...progress,earned:progress.earned+xpGained,lastAt:now,rewardedThrough:level}},xpGained,levels,levelCoins,unlocked}
 }
 function grantCoins679(v,restored,now){
  if(now<v.shop.windowAt||now<v.shop.lastAt||now<v.relation.greetAt||now<Math.max(...Object.values(v.clock),v.refillAt))return {value:v,coinsGained:0};
  const coinsGained=Math.min(20,Math.ceil(restored/3),coinLimit-v.shop.earned,coinMax-v.coins);
  return coinsGained?{value:{...v,coins:v.coins+coinsGained,shop:{...v.shop,earned:v.shop.earned+coinsGained,lastAt:now}},coinsGained}:{value:v,coinsGained:0}
 }
 function purchase679(v,id,now=Date.now()){
  const next=advance675(v,now),item=byId(id);
  if(!next||!item)return {status:'invalid',value:v};
  if(item.rewardLevel)return {status:'locked',value:next};
  const owned=item.type==='toy'||item.type==='decor';
  if(owned&&next.shop.owned.includes(id))return {status:'owned',value:next};
  if(next.coins<item.price)return {status:'funds',value:next};
  if(item.type==='food'&&next.inventory.food+item.qty>100000||item.type==='treat'&&next.shop.treats+item.qty>100000)return {status:'capacity',value:next};
  const value={...next,coins:next.coins-item.price,shop:{...next.shop},inventory:{...next.inventory}};
  if(item.type==='food')value.inventory.food+=item.qty;
  else if(item.type==='treat')value.shop.treats+=item.qty;
  else value.shop.owned=[...next.shop.owned,id];
  return {status:'ok',value}
 }
 function equip679(v,type,id,now=Date.now()){
  const next=advance675(v,now);
  if(!next||!['toy','decor'].includes(type))return {status:'invalid',value:v};
  const base=(type==='toy'&&id==='basic')||(type==='decor'&&id==='none');
  if(!base&&(!next.shop.owned.includes(id)||byId(id)?.type!==type))return {status:'locked',value:next};
  if(next.shop[type]===id)return {status:'same',value:next};
  return {status:'ok',value:{...next,shop:{...next.shop,[type]:id}}}
 }
 function grantBond675(v,amount,now){
  // Never award when clock is behind the stored reward window or last greeting.
  if(now<v.relation.windowAt||now<v.relation.greetAt||now<Math.max(...Object.values(v.clock),v.refillAt))return {value:v,gained:0};
  const gained=Math.min(amount,bondLimit-v.relation.earned,100-v.bond);
  return gained?{value:{...v,bond:v.bond+gained,relation:{...v.relation,earned:v.relation.earned+gained}},gained}:{value:v,gained:0}
 }
 function greet675(v,now=Date.now()){
  const next=advance675(v,now);if(!next)return {value:v,gained:0};
  if(next.relation.greetAt&&now-next.relation.greetAt<greetDelay)return {value:next,gained:0};
  const result=grantBond675(next,1,now);
  if(result.gained)result.value={...result.value,relation:{...result.value.relation,greetAt:now}};
  return result
 }
 function mood675(v){
  const lowest=needs.reduce((a,b)=>v.needs[b]<v.needs[a]?b:a);
  return v.needs[lowest]<=25?lowest:v.needs[lowest]<=60?'care':v.needs[lowest]>=85?'happy':'calm'
 }
 function bondStage675(n){return n>=100?4:n>=75?3:n>=50?2:n>=25?1:0}
 function care675(v,k,now=Date.now(),premium=false){
  const next=advance675(v,now);
  if(!next||!needs.includes(k))return {status:'invalid',value:v};
  if(next.needs[k]>80)return {status:'full',value:next};
  if(premium&&k!=='food')return {status:'invalid',value:next};
  if(k==='food'&&(premium?!next.shop.treats:!next.inventory.food))return {status:premium?'noTreat':'noFood',value:next};
  if(k==='joy'&&next.shop.toy==='basic'&&!next.inventory.toy)return {status:'noToy',value:next};
  const gain=k==='food'&&premium?75:k==='joy'?gains.joy+(byId(next.shop.toy)?.bonus||0):gains[k];
  const restored=Math.min(gain,100-next.needs[k]);
  const changed={...next,needs:{...next.needs,[k]:next.needs[k]+restored},
   clock:{...next.clock,[k]:Math.max(now,next.clock[k],...Object.values(next.clock),next.refillAt)},
   inventory:{...next.inventory,food:next.inventory.food-(k==='food'&&!premium?1:0)},shop:{...next.shop,treats:next.shop.treats-(k==='food'&&premium?1:0)}};
  const bond=grantBond675(changed,2,now),reward=grantCoins679(bond.value,restored,now);
  const xp=grantXp680(reward.value,restored,now);
  return {status:'ok',gained:bond.gained,coinsGained:reward.coinsGained,...xp}
 }
 function store675(storage,scope){
  const key=keyFor675(scope);
  function read(){
   try{
    const raw=storage.getItem(key);if(raw===null)return {status:'empty',raw:null};
    let value;try{value=JSON.parse(raw)}catch{return {status:'invalid',raw}}
    return valid675(value)?{status:'ok',raw,value}:{status:'invalid',raw}
   }catch{return {status:'unavailable'}}
  }
  function write(expected,next){
   if(!valid675(next))return {status:'invalid'};
   const current=read();if(current.status!=='empty'&&current.status!=='ok')return current;
   if(current.raw!==expected)return {status:'conflict'};
   try{
    const raw=JSON.stringify(next);storage.setItem(key,raw);
    return storage.getItem(key)===raw?{status:'ok',raw,value:next}:{status:'unavailable'}
   }catch{return {status:'unavailable'}}
  }
  return {read,write}
 }
 function art675(id,cls=''){
  const art=E('span','petsArt675'+(cls?' '+cls:''));art.dataset.species675=id;art.setAttribute('aria-hidden','true');return art
 }
 // 0.6.91: cosmetic layers only. The original artwork remains the static fallback.
 function living691(id,mood){
  const scene=art675(id,'petsScene675'),layers=E('span','petsLiving691');
  layers.dataset.mood691=mood;
  layers.setAttribute('aria-hidden','true');
  layers.append(E('span','petsBreath691'),E('span','petsGlow691'),E('span','petsMotes691'),
   E('span','petsEye691 petsEyeLeft691'),E('span','petsEye691 petsEyeRight691'));
  // One reusable effect container. Replacing only the effect nodes restarts
  // a finite animation even if the same care action is repeated.
  const fx=E('span','petsCareFX694');layers.append(fx);
  scene.append(layers);
  const effects={
   greet:['heart','heart','heart'],
   food:['crumb','crumb','crumb','muzzle'],
   energy:['night','sleep','sleep'],
   joy:['toy','trail','trail'],
   hygiene:['bubble','bubble','bubble','bubble']
  };
  let variant=0,run=0;
  function clear(){
   run++;
   fx.replaceChildren();
   delete fx.dataset.action694;
   delete layers.dataset.response691;
   delete layers.dataset.variant691
  }
  return {scene,clear,react(kind){
   if(!Object.prototype.hasOwnProperty.call(effects,kind))return false;
   layers.dataset.response691=kind;
   // Alternating names restart the eye response without timers or layout reads.
   layers.dataset.variant691=String(variant^=1);
   fx.dataset.action694=kind;
   const ticket=++run,parts=effects[kind].map((shape,i)=>
    E('span','petsFX694 petsFX-'+shape+'694 petsFX-slot'+i+'694',shape==='heart'?'♥':shape==='sleep'?'z':''));
   // Only the longest finite effect owns cleanup. Keep the action marker so
   // the already-suppressed fallback sparks do not replay at animation end.
   const last=parts[kind==='energy'||kind==='joy'?0:parts.length-1];
   last.onanimationend=e=>{if(e.target===last&&ticket===run)fx.replaceChildren()};
   fx.replaceChildren(...parts);
   return true
  }}
 }
 function button675(text,fn,cls=''){
  const b=E('button','b60 petsButton675'+(cls?' '+cls:''),text);b.type='button';b.onclick=fn;return b
 }
 function erase675(scope){
  try{localStorage.removeItem(keyFor675(scope));localStorage.removeItem(scope+':pets678:notice');localStorage.removeItem(scope+':pets684:later');localStorage.removeItem(scope+':pets681:sync');localStorage.removeItem(scope+':pets703:prefs');return true}catch{return false}
 }
 // Full viewport game surfaces use the existing dialog stack for focus, lock and back navigation.
 function portrait687(dlg,owner=false){
  const guard=E('div','petsPortrait687');
  guard.append(E('strong','',T('Obróć telefon do pionu|Turn your phone upright|Поверни телефон вертикально')),E('p','',T('Fajranto Pets jest grą w pionie.|Fajranto Pets is played in portrait.|Fajranto Pets працює у вертикальному режимі.')));
  guard.setAttribute('role','status');dlg.append(guard);
  if(!owner||!window.matchMedia?.('(pointer:coarse) and (hover:none)').matches)return;
  const orientation=window.screen?.orientation;
  if(!orientation?.lock)return;
  let closed=false,locked=false;
  const unlock=()=>{try{orientation.unlock?.()}catch{}};
  dlg.addEventListener?.('close',()=>{closed=true;if(locked)unlock()},{once:true});
  // Best effort: platforms that prohibit dynamic locking use the CSS portrait guard.
  try{Promise.resolve(orientation.lock('portrait')).then(()=>{locked=true;if(closed)unlock()}).catch(()=>{})}catch{}
 }
 function open675(sheet){
  if(!entitled()||busy||exiting||document.body.classList.contains('guarded')||document.getElementById('pets675')?.open)return;
  const scope=scope675();let store;
  try{store=store675(localStorage,scope)}catch{store={read:()=>({status:'unavailable'}),write:()=>({status:'unavailable'})}}
  const dlg=sheet('Fajranto Pets','pets675'),body=E('section','petsBody675'),header=dlg.firstElementChild,back=header?.lastElementChild;
  if(back?.tagName==='BUTTON'){back.textContent='‹';back.setAttribute('aria-label',T('Wróć do Fajranto Games|Back to Fajranto Games|Назад до Fajranto Games'))}
  const headerCoins=E('span','petsHeaderCoins686'),settingsButton=button675('⚙',()=>{},'petsSettings687');
  settingsButton.setAttribute('aria-label',T('Ustawienia pupila|Pet settings|Налаштування улюбленця'));
  headerCoins.hidden=settingsButton.hidden=true;
  if(header&&back?.tagName==='BUTTON'){header.prepend(back);header.append(headerCoins,settingsButton)}
  dlg.append(body);portrait687(dlg,true);
  const read=()=>store.read(),allowed=()=>dlg.open&&entitled()&&!exiting&&!busy&&!document.body.classList.contains('guarded')&&scope675()===scope;
  let cloud,record=read(),choice='luna',chosenName='Luna',view686='room',clearRoomFX=()=>{},resumeRoomFX=()=>{},roomPosition698=null,marketRevision702=0,roomRevision704=0;
  const marketFilter702={shop:'all',collection:'all'};
  const prefsKey=scope+':pets703:prefs';let prefs={room:'lounge',sound:true},sound703=null;
  try{const p=JSON.parse(localStorage.getItem(prefsKey)||'{}');if(rooms703.some(([id])=>id===p.room))prefs.room=p.room;if(typeof p.sound==='boolean')prefs.sound=p.sound}catch{}
  function savePrefs703(){try{localStorage.setItem(prefsKey,JSON.stringify(prefs))}catch{}}
  function switchRoom704(id,prepare){
   if(!allowed()||record.status!=='ok'||record.value.pet.species!=='luna'||!window.Pets695||!rooms703.some(([key])=>key===id))return;
   if(view686==='room'&&prefs.room===id&&!prepare)return;
   stopSound703();clearRoomFX();clearRoomFX=()=>{};
   const changed=prefs.room!==id;
   prefs.room=id;savePrefs703();view686='room';
   if(changed)roomPosition698={x:.70,b:.13};
   showRoom(T(roomLabel704(id)),undefined,0,prepare,changed)
  }
  function stopSound703(){
   if(!sound703)return;
   const node=sound703;sound703=null;
   try{node.pause();node.removeAttribute?.('src');node.load?.()}catch{}
  }
  function playSound703(kind){
   if(window.Hub60?.gamesMuted?.()||!prefs.sound||!allowed()||document.hidden||view686!=='room'||record.value?.pet.species!=='luna'||typeof window.Audio!=='function')return;
   const name={greet:'greet',food:'food',hygiene:'hygiene',joy:'joy',energy:'energy'}[kind];if(!name)return;
   stopSound703();try{const a=new window.Audio('pets703-'+name+'.mp3');sound703=a;a.volume=.35;const result=a.play();result?.catch?.(()=>{});}catch{}
  }

  function cancelProbe(){
   if(probe222)window.cancelAnimationFrame?.(probe222);
   probe222=0
  }
  function stopRoom(){cancelProbe();clearRoomFX();stopSound703()}
  const suspendRoomFX=()=>{
   if(!entitled()||document.hidden||document.body.classList.contains('guarded'))stopRoom()
   else if(allowed()){resumeRoomFX();probeRoom222()}
  };
  // Bounded sampling while a live room is visible. No permanent animation loop.
  let probe222=0,stamp222=0,steps222=0,samples222=0,slow222=0;
  function sample222(now){
   probe222=0;
   if(document.hidden||!allowed()||view686!=='room'||dlg.dataset.lite222)return;
   if(stamp222&&now-stamp222>=700){
    slow222=steps222*1000/(now-stamp222)<32?slow222+1:0;
    steps222=0;stamp222=now;samples222++;
    if(slow222>=2){dlg.dataset.lite222='1';return}
   }
   if(!stamp222)stamp222=now;
   steps222++;
   if(samples222<4)probe222=window.requestAnimationFrame(sample222)
  }
  function probeRoom222(){
   if(!allowed()||view686!=='room'||document.hidden||probe222||!window.requestAnimationFrame||dlg.dataset?.lite222)return;
   samples222=steps222=slow222=stamp222=0;probe222=window.requestAnimationFrame(sample222)
  }
  probeRoom222();
  let locked222=document.body.classList.contains('guarded');
  const lockWatch222=typeof MutationObserver==='function'?new MutationObserver(()=>{
   const lock=document.body.classList.contains('guarded');
   if(lock!==locked222){locked222=lock;suspendRoomFX();if(!lock)cloud?.resume?.()}
  }):null;
  lockWatch222?.observe(document.body,{attributes:true,attributeFilter:['class']});
  dlg.addEventListener?.('close',()=>lockWatch222?.disconnect(),{once:true});
  function accessChanged(){
   // The hub may already have closed this parent dialog in the same event.
   if(entitled()&&scope675()===scope)return;
   stopRoom();
   for(const id of ['petsProgress680','petsLevel680'])document.getElementById(id)?.close?.();
   if(dlg.open)dlg.close()
  }
  const lifeHooks=[[document,'visibilitychange',suspendRoomFX],[window,'pagehide',stopRoom],
   [window,'pageshow',suspendRoomFX],[window,'games-gate222',accessChanged]];
  for(const [target,event,fn] of lifeHooks)target.addEventListener?.(event,fn);
  dlg.addEventListener?.('close',()=>{
   stopRoom();clearRoomFX=resumeRoomFX=()=>{};
   for(const [target,event,fn] of lifeHooks)target.removeEventListener?.(event,fn)
  },{once:true});
  function message(el,status){
   el.textContent=status==='conflict'?T('Zapis zmienił się w innej karcie. Wczytaj ponownie.|Another tab changed the save. Reload it.|Інша вкладка змінила збереження. Завантаж знову.'):T('Nie udało się zapisać pupila. Sprawdź pamięć urządzenia i spróbuj ponownie.|Could not save your pet. Check device storage and try again.|Не вдалося зберегти улюбленця. Перевір пам’ять пристрою й повтори.')
  }
  function notePausedSave(){
   if(window.GamesGate222?.allowed?.()&&!window.GamesGate222.cloudAllowed()){
    try{localStorage.setItem(scope+':pets681:queue222','1')}catch{}
   }
  }
  function commit(value,status,notice,effect,levelResult){
   if(!allowed())return;
   const result=store.write(record.raw,value);
   if(result.status==='ok'){const adopted=record.status==='empty';notePausedSave();record=result;showRoom(notice,effect);if(effect)playSound703(effect);cloud?.run(adopted||!!levelResult?.levels?.length);if(levelResult?.levels?.length)showLevelUp(levelResult);return}
   message(status,result.status);
   if(result.status==='conflict')status.append(button675(T('Wczytaj zapis|Reload save|Перезавантаж збереження'),()=>{record=read();route()}))
  }
  function route(){
   if(record.status==='ok'){
    const next=advance675(record.value);
    if(next&&next!==record.value){
     const result=store.write(record.raw,next);
     if(result.status!=='ok'){record={status:result.status};blocked();return}
     record=result
    }
    showRoom()
   }
   else {clearRoomFX();view686='room';delete dlg.dataset.view686;headerCoins.hidden=settingsButton.hidden=true;if(record.status==='empty')welcome();else blocked()}
  }
  function blocked(){
   const msg=record.status==='invalid'?T('Zapis pupila jest nieczytelny. Nie zostanie nadpisany.|Your pet save is unreadable. It will not be overwritten.|Збереження улюбленця нечитабельне. Його не буде перезаписано.'):T('Pamięć urządzenia jest niedostępna. Nie utworzymy pupila bez możliwości zapisu.|Device storage is unavailable. We will not create a pet without saving it.|Пам’ять пристрою недоступна. Ми не створимо улюбленця без можливості збереження.');
   body.replaceChildren(E('p','petsNotice675',msg),button675(T('Spróbuj ponownie|Retry|Спробуй знову'),()=>{if(!allowed())return;record=read();route()}))
  }
  function localNote(){
   if(window.Temp8?.enabled)return E('p','petsLocal675',T('Sesja tymczasowa. Po jej zakończeniu postęp zniknie.|Temporary session. Progress disappears when it ends.|Тимчасовий сеанс. Після завершення прогрес зникне.'));
   const guest=typeof ownerId==='undefined'||!ownerId;
   return E('p','petsLocal675',T(guest?'Tryb lokalny. Pupil jest zapisany tylko na tym urządzeniu, poza kopią danych pracy.|Local mode. Your pet is saved only on this device, outside work backups.|Локальний режим. Улюбленець зберігається лише на цьому пристрої, окремо від резервних копій роботи.':'Kopia danych pracy nie zawiera pupila. Stan synchronizacji sprawdzisz w Fajranto Games Cloud.|Work backups exclude your pet. Check sync status in Fajranto Games Cloud.|Резервна копія роботи не містить улюбленця. Перевір стан синхронізації в Pets Cloud.'))
  }
  function welcome(){
   const heroes=E('div','petsWelcomeArt675');for(const s of species)heroes.append(art675(s.id));
   body.replaceChildren(E('h2','petsTitle675',T('Witaj w Fajranto Pets|Welcome to Fajranto Pets|Вітаємо в Fajranto Pets')),heroes,E('p','petsIntro675',T('Wybierz swojego pierwszego towarzysza. Adopcja jest darmowa.|Choose your first companion. Adoption is free.|Обери першого товариша. Прихистити його можна безкоштовно.')),button675(T('Rozpocznij|Get started|Почати'),choose,'petsPrimary675'),localNote())
  }
  function choose(){
   const grid=E('div','petsChoose675'),name=E('input','petsName675'),label=E('label','petsLabel675'),status=E('p','petsStatus675');
   name.type='text';name.maxLength=32;name.value=chosenName;name.autocomplete='off';status.setAttribute('role','status');
   label.append(E('span','',T('Imię pupila|Pet name|Ім’я улюбленця')),name);const buttons=[];
   for(const s of species){
    const b=button675('',()=>{
     const custom=name.value.trim();if(!custom||custom===species.find(x=>x.id===choice).name)name.value=s.name;
     choice=s.id;chosenName=name.value;status.textContent='';update()
    },'petsChoice675');b.dataset.choice675=s.id;b.append(art675(s.id),E('b','',s.name),E('small','',T(s.desc)));grid.append(b);buttons.push(b)
   }
   function update(){for(const b of buttons)b.setAttribute('aria-pressed',String(b.dataset.choice675===choice))}
   name.oninput=()=>{chosenName=name.value;status.textContent=''};
   const adopt=button675(T('Adoptuj pupila|Adopt pet|Прихистити улюбленця'),()=>{
    if(!allowed())return;
    if(!validName675(name.value.trim())){status.textContent=T('Wpisz poprawne imię (1–32 znaki).|Enter a valid name (1–32 characters).|Введи коректне ім’я (1–32 символи).');return}
    const next=starter675(choice,name.value);if(next)commit(next,status)
   },'petsPrimary675');
   body.replaceChildren(E('h2','petsTitle675',T('Wybierz pupila|Choose your pet|Обери улюбленця')),grid,label,status,adopt,button675(T('Wstecz|Back|Назад'),welcome),localNote());update()
  }
  function renderMarket702(panel,collection,msg){
   if(!allowed()||record.status!=='ok')return;
   const view=collection?'collection':'shop',revision=++marketRevision702;
   const usable=()=>allowed()&&view686===view&&marketRevision702===revision;
   const v=record.value,seen=record.raw,hero=E('div','petsMarketHero702'),copy=E('div','petsMarketCopy702'),status=E('p','petsStatus675 petsMarketStatus702',msg||'');
   hero.dataset.market702=view;
   copy.append(E('h2','',T(collection?'Kolekcja|Collection|Колекція':'Sklep|Shop|Магазин')),
     E('strong','',collection?v.shop.owned.length+' / '+durable.length:v.coins.toLocaleString(appLang312)+' FC'),
     E('small','',collection?T('Zdobyte przedmioty|Items collected|Зібрані предмети'):T('Zdobyte w cyklu 24 h|Earned in 24 h cycle|Зароблено за цикл 24 год')+': '+v.shop.earned+' / '+coinLimit+' FC'));
   hero.append(copy,collection?itemArt703('chest','petsCollectionHero703'):art675(v.pet.species,'petsMarketPortrait702'));
   status.setAttribute('role','status');
   function transact(fn,success){
    if(!usable()||record.raw!==seen)return;
    const r=fn(record.value);
    if(r.status!=='ok'){status.textContent=T(r.status==='funds'?'Za mało FC.|Not enough FC.|Недостатньо FC.':r.status==='capacity'?'Zapas jest pełny.|Stock is full.|Запас повний.':'Nie można wykonać tej akcji.|This action is unavailable.|Дія недоступна.');return}
    const result=store.write(seen,r.value);
    if(result.status!=='ok'){message(status,result.status);if(result.status==='conflict')status.append(button675(T('Wczytaj zapis|Reload save|Перезавантаж збереження'),()=>{if(!usable())return;record=read();route()}));return}
    notePausedSave();record=result;showRoom(success,undefined,panel.scrollTop);cloud?.run()
   }
   const filters=E('div','petsMarketFilters702');
   const groups=[['supplies','Jedzenie|Food|Їжа'],['toy','Zabawki|Toys|Іграшки'],['decor','Oprawy|Frames|Рамки']].filter(([type])=>!collection||type!=='supplies');
   filters.setAttribute('aria-label',T('Kategorie|Categories|Категорії'));
   for(const [key,label] of [['all','Wszystko|All|Усі'],...groups]){
    const b=button675(T(label),()=>{if(!usable())return;marketFilter702[view]=key;renderMarket702(panel,collection);panel.scrollTop=0},'petsFilter702');
    b.dataset.filter702=key;b.setAttribute('aria-pressed',String(marketFilter702[view]===key));filters.append(b)
   }
   const parts=[hero,filters,status];
   function cardArt(card,type,id,icon){
    card.dataset.kind702=type;card.dataset.visual702=id;
    const art=E('div','petsProductArt702');
    if(type==='decor'){art.dataset.frame702=id;art.append(art675(v.pet.species,'petsFramePreview702'));art.dataset.room703=prefs.room}
    art.append(itemArt703(id,'petsProductIllustration703'));card.append(art)
   }
   for(const [type,title] of groups){
    if(marketFilter702[view]!=='all'&&marketFilter702[view]!==type)continue;
    const grid=E('div','petsShopGrid679');parts.push(E('h3','petsShopTitle679',T(title)),grid);
    const items=catalog.filter(x=>type==='supplies'?['food','treat'].includes(x.type):x.type===type);
    if(type!=='supplies'){
     const id=type==='toy'?'basic':'none',card=E('article','petsProduct679'),selected=v.shop[type]===id;
     card.dataset.selected702=String(selected);cardArt(card,type,id,type==='toy'?'🪀':'✧');
     card.append(E('b','',T(type==='toy'?'Podstawowa zabawka|Basic toy|Базова іграшка':'Oryginalny salon|Original room|Оригінальна вітальня')),E('small','',T(type==='toy'?'Zabawa +40|Play +40|Гра +40':'Domyślna oprawa|Default frame|Типова рамка')));
     const b=button675(T(selected?'Używasz|Equipped|Активно':'Wybierz|Equip|Обрати'),()=>transact(x=>equip679(x,type,id),T('Wybrano.|Equipped.|Обрано.')));b.disabled=selected;card.append(b);grid.append(card)
    }
    for(const item of items){
     if(collection&&!v.shop.owned.includes(item.id))continue;
     const card=E('article','petsProduct679'),isDurable=type!=='supplies',owned=isDurable&&v.shop.owned.includes(item.id),selected=owned&&v.shop[type]===item.id;
     card.dataset.item679=item.id;card.dataset.selected702=String(selected);cardArt(card,type,item.id,item.icon);
     card.append(E('b','',T(item.name)),E('small','',T(item.desc)));
     if(!isDurable)card.append(E('small','',T('W zapasie|In stock|У запасі')+': '+(item.type==='food'?v.inventory.food:v.shop.treats)));
     const b=owned?button675(T(selected?'Używasz|Equipped|Активно':'Wybierz|Equip|Обрати'),()=>transact(x=>equip679(x,type,item.id),T('Wybrano.|Equipped.|Обрано.'))):item.rewardLevel?button675('🔒 '+T('Poziom|Level|Рівень')+' '+item.rewardLevel,()=>{}):button675(T('Kup|Buy|Купити')+' · '+item.price+' FC',()=>transact(x=>purchase679(x,item.id),T('Zakupiono: |Purchased: |Придбано: ')+T(item.name)),'petsBuy679');
     b.disabled=selected||!owned&&(!!item.rewardLevel||v.coins<item.price);card.append(b);grid.append(card)
    }
   }
   parts.push(E('p','petsNotice675',T('FC to lokalna waluta gry, bez prawdziwych pieniędzy. Zakupione zabawki i oprawy są wielorazowe.|FC is local game currency, with no real money. Purchased toys and frames are reusable.|FC — локальна ігрова валюта без реальних грошей. Куплені іграшки та рамки багаторазові.')));
   panel.replaceChildren(...parts)
  }
  function levelLabel(l){return T('Poziom|Level|Рівень')+' '+l}
  function showProgress(){
   if(!allowed()||document.getElementById('petsProgress680')?.open)return;
   clearRoomFX();
   const d=sheet(T('Rozwój pupila|Pet progression|Розвиток улюбленця'),'petsProgress680'),wrap=E('section','petsProgressBody680'),v=record.value,l=level680(v.xp);
   const hero=E('div','petsProgressHero680');hero.append(E('strong','',levelLabel(l)+' · '+T(stageNames680[stage680(l)])),E('b','',v.xp.toLocaleString(appLang312)+' XP'),E('small','',v.progress.earned+' / '+xpLimit+' XP · '+T('cykl 24 h|24 h cycle|цикл 24 год')));
   wrap.append(hero,E('h3','petsShopTitle679',T('Etapy rozwoju|Growth stages|Етапи розвитку')));
   for(const n of [1,5,10,15,20]){
    const card=E('div','petsMilestone680'),copy=E('div'),item=byId(milestone680[n]);
    card.dataset.unlocked680=String(l>=n);card.append(E('span','petsMilestoneIcon680',item?.icon||'🐾'));
    copy.append(E('strong','',levelLabel(n)+' · '+T(stageNames680[stage680(n)])),E('small','',threshold680(n)+' XP'+(item?' · '+T(item.name):'')));card.append(copy,E('b','',l>=n?'✓':'🔒'));wrap.append(card)
   }
   wrap.append(E('p','petsNotice675',T('XP za odzyskane punkty potrzeb (do 60 za czynność, 240 w cyklu 24 h). Każdy awans przyznaje FC, a etapy odblokowują przedmioty. Poziom nie spada po przerwie.|XP for restored need points (up to 60 per action, 240 per 24 h cycle). Every level awards FC and milestones unlock items. Levels never decrease after a break.|XP за відновлені потреби (до 60 за дію, 240 за цикл 24 год). Кожний рівень дає FC, а етапи відкривають предмети. Рівень не знижується після перерви.')),button675(T('Wróć do salonu|Back to living room|Назад до вітальні'),()=>d.close()));d.append(wrap);portrait687(d);d.addEventListener?.("close",()=>resumeRoomFX(),{once:true})
  }
  function showLevelUp(result){
   if(!allowed()||document.getElementById('petsLevel680')?.open)return;
   clearRoomFX();
   const d=sheet(T('Awans pupila!|Pet level up!|Новий рівень улюбленця!'),'petsLevel680'),wrap=E('section','petsLevelBody680'),l=level680(record.value.xp);
   wrap.append(E('span','petsLevelMedal680','✦'),E('h2','',levelLabel(l)),E('p','',T(stageNames680[stage680(l)])),E('strong','petsLevelPrize680','+'+result.levelCoins+' FC'));
   for(const id of result.unlocked){const item=byId(id);wrap.append(E('div','petsLevelUnlock680',item.icon+' '+T(item.name)+' · '+T('Odblokowano|Unlocked|Відкрито')))}
   wrap.append(button675(T('Super!|Great!|Чудово!'),()=>d.close(),'petsPrimary675'));d.append(wrap);portrait687(d);d.addEventListener?.("close",()=>resumeRoomFX(),{once:true})
  }
  function showRoom(notice,effect,marketTop=0,prepare704,arrival704=false){
   marketRevision702++;const roomRevision=++roomRevision704;
   clearRoomFX();
   const v=record.value,s=species.find(x=>x.id===v.pet.species),profile=E('div','petsProfile675'),who=E('div','petsWho675'),balance=E('div','petsBalance675');
   const l=level680(v.xp),stage=stage680(l),bar=E('progress','petsXP680');
   profile.dataset.stage680=String(stage);
   const current=threshold680(l),next=threshold680(l+1);
   bar.max=l===maxLevel?1:next-current;bar.value=l===maxLevel?1:v.xp-current;bar.setAttribute('aria-label',T('Postęp poziomu pupila|Pet level progress|Прогрес рівня улюбленця'));
   const petName=E('strong','',v.pet.name);petName.setAttribute('title',v.pet.name);
   who.append(petName,E('small','petsLevelBadge688','LVL '+l),bar,E('small','',l===maxLevel?T('Maksymalny poziom|Maximum level|Максимальний рівень'):(v.xp-current)+' / '+(next-current)+' XP'));
   headerCoins.textContent=v.coins.toLocaleString(appLang312);headerCoins.hidden=settingsButton.hidden=false;
   headerCoins.setAttribute('aria-label','Fajro Coins '+v.coins.toLocaleString(appLang312));
   const avatar=art675(s.id,'petsAvatar686');
   profile.append(avatar,who); // Bond remains available in the separate Profile screen.
   if(!header){balance.append(E('small','','Fajro Coins'),E('b','',v.coins.toLocaleString(appLang312)));profile.append(balance)}
   const bond=E('div','petsBond677'),bondTop=E('div','petsBondTop677'),bondBar=E('progress'),bondStage=['Nowi znajomi|New friends|Нові друзі','Przyjaciele|Friends|Друзі','Bliska więź|Close bond|Близький зв’язок','Nierozłączni|Inseparable|Нерозлучні','Więź na zawsze|Forever bond|Зв’язок назавжди'][bondStage675(v.bond)];
   bond.dataset.stage677=String(bondStage675(v.bond));bondTop.append(itemArt703('bond','petsBondArt703'),E('strong','',T(bondStage)),E('b','',v.bond+' / 100'));bondBar.max=100;bondBar.value=v.bond;bondBar.setAttribute('aria-label',T('Więź z pupilem|Pet bond|Зв’язок з улюбленцем'));
   const bondHint=E('small','',v.bond===100?T('Maksymalna więź|Maximum bond|Максимальний зв’язок'):T('Więź w cyklu 24 h|Bond in 24 h cycle|Зв’язок за цикл 24 год')+': '+v.relation.earned+' / '+bondLimit);bond.append(bondTop,bondBar,bondHint,E('small','',T('Opieka +2 · Powitanie +1 co 6 h (łącznie maks. 5 na cykl).|Care +2 · Greeting +1 every 6 h (max 5 per cycle).|Догляд +2 · Привітання +1 кожні 6 год (до 5 за цикл).')));
   const meters=E('div','petsMeters675');
   const labels=[['food','🍴','Najedzenie|Fullness|Ситість'],['energy','⚡','Energia|Energy|Енергія'],['joy','🎮','Zabawa|Play|Гра'],['hygiene','💧','Higiena|Hygiene|Гігієна']];
   for(const [k,symbol,label] of labels){
    const tile=E('div','petsMeter675'),bar=E('progress');tile.dataset.need675=k;tile.dataset.low675=String(v.needs[k]<=25);bar.max=100;bar.value=v.needs[k];bar.setAttribute('aria-label',T(label));
    tile.append(E('span','petsMeterIcon675',symbol),E('b','',v.needs[k]+'%'),E('small','',T(label)),bar);meters.append(tile)
   }
   const reaction=E('span','petsReaction675'),status=E('p','petsStatus675',notice||T('Dotknij pupila, żeby się przywitać.|Tap your pet to say hello.|Торкнися улюбленця, щоб привітатися.'));
   reaction.setAttribute('aria-hidden','true');status.setAttribute('role','status');
   const moods={food:'🍎 Głodny|🍎 Hungry|🍎 Голодний',energy:'🌙 Śpiący|🌙 Sleepy|🌙 Сонний',joy:'🧸 Chce się bawić|🧸 Wants to play|🧸 Хоче грати',hygiene:'🫧 Potrzebuje kąpieli|🫧 Needs a bath|🫧 Потребує купання',care:'💛 Potrzebuje uwagi|💛 Needs attention|💛 Потребує уваги',happy:'✨ Szczęśliwy|✨ Happy|✨ Щасливий',calm:'☺ Zadowolony|☺ Content|☺ Задоволений'};
   const mood=mood675(v),living=living691(s.id,mood),hasRooms=s.id==='luna'&&!!window.Pets695;
   const roomAllowed=()=>allowed()&&view686==='room'&&roomRevision===roomRevision704;
   let interactive;
   clearRoomFX=()=>{interactive?.suspend();if(interactive)roomPosition698=interactive.position();living.clear();reaction.replaceChildren();delete reaction.dataset.effect677};
   const reactions={greet:['♥','♥','✧'],food:['🍎','✧','♥'],energy:['🌙','Z','Z'],joy:['✨','♥','✦'],hygiene:['🫧','✧','🫧']};
   function animate(kind){
    if(!reactions[kind])return;
    if(interactive)interactive.react(kind);else living.react(kind);
    reaction.dataset.effect677=kind;
    reaction.replaceChildren(...reactions[kind].map((symbol,i)=>E('span','petsSpark677 petsSpark'+i+'677'+(kind==='greet'&&i===0?' petsHeart675':''),symbol)))
   }
   function rewardText(msg,gained,coinsGained,xpGained){return msg+(gained?' · +'+gained+' '+T('więzi|bond|зв’язку'):'')+(coinsGained?' · +'+coinsGained+' FC':'')+(xpGained?' · +'+xpGained+' XP':'')}
   function greetRoom(){
    if(!allowed()||hasRooms&&!roomAllowed())return;
    const result=greet675(record.value),msg=rewardText(record.value.pet.name+' · '+T('Miło Cię widzieć!|Happy to see you!|Раді бачити тебе!'),result.gained);
    if(result.value!==record.value)commit(result.value,status,msg,'greet');
    else{animate('greet');status.textContent=msg;playSound703('greet')}
   }
   const room=button675('',e=>{if(interactive)interactive.click(e);else greetRoom()},'petsRoom675');room.setAttribute('aria-label',T('Przywitaj pupila: |Greet pet: |Привітай улюбленця: ')+v.pet.name);room.dataset.decor679=v.shop.decor;if(hasRooms)room.dataset.room704=prefs.room;room.append(living.scene,reaction);
   if(!notice&&['food','energy','joy','hygiene'].includes(mood))status.textContent=T(moods[mood]);status.dataset.mood677=mood;
   if(v.shop.decor!=='none')room.append(E('span','petsDecor679',byId(v.shop.decor).icon));

   const actions=E('div','petsCare675');
   const careLabels=[
    ['food','🍎','Nakarm|Feed|Нагодувати','Pyszności!|Delicious!|Смакота!'],
    ['energy','🌙','Odpocznij|Rest|Відпочинь','Czas na odpoczynek.|Time to rest.|Час відпочити.'],
    ['joy','🧸','Baw się|Play|Грати','Ale zabawa!|So much fun!|Як весело!'],
    ['hygiene','🫧','Umyj|Wash|Помити','Czyściutko!|All clean!|Чистенько!']
   ];
   if(hasRooms&&prefs.room==='kitchen')careLabels.push(['treat','🍓','Przysmak|Treat|Ласощі','Pyszny przysmak!|Delicious treat!|Смачні ласощі!']);
   function performCare(k){
    if(!allowed()||hasRooms&&(!roomAllowed()||careRoom704[k]!==prefs.room))return;
    const premium=k==='treat',need=premium?'food':k;
    const success=premium?'Pyszny przysmak!|Delicious treat!|Смачні ласощі!':careLabels.find(row=>row[0]===k)?.[3];
    if(!success)return;
    const result=care675(record.value,need,Date.now(),premium);
    const msg=result.status==='ok'?T(success):result.status==='noFood'?T('Brak karmy. Darmowy zapas odnawia się co 24 godziny.|No food. Free supply renews every 24 hours.|Немає корму. Безкоштовний запас оновлюється кожні 24 години.'):result.status==='noTreat'?T('Brak przysmaków.|No treats.|Немає ласощів.'):result.status==='noToy'?T('Brak zabawki.|No toy.|Немає іграшки.'):T('Ta potrzeba jest już zaspokojona.|This need is already satisfied.|Ця потреба вже задоволена.');
    if(result.value!==record.value){commit(result.value,status,rewardText(msg,result.gained,result.coinsGained,result.xpGained),result.status==='ok'||need==='energy'&&result.status==='full'?need:undefined,result)}
    else{status.textContent=msg;if(need==='energy'){interactive?.sleep();playSound703('energy')}}
   }
   function requestCare704(k){
    if(!allowed()||hasRooms&&!roomAllowed())return;
    if(k==='treat'&&(!record.value.shop.treats||record.value.needs.food>80))return;
    if(hasRooms&&careRoom704[k]!==prefs.room){switchRoom704(careRoom704[k],k);return}
    if(interactive&&k!=='energy'){interactive.select?.(k);return}
    performCare(k)
   }
   if(hasRooms){
    interactive=window.Pets695.mount({room,scene:living.scene,status,T,complete:performCare,greet:greetRoom,allowed:roomAllowed,roomAction:requestCare704,toy:byId(v.shop.toy)?.icon,life:{room:prefs.room,initial:roomPosition698,needs:()=>record.value.needs,active:()=>roomAllowed()&&!document.hidden&&!['petsProgress680','petsLevel680'].some(id=>document.getElementById(id)?.open)}});
   }
   resumeRoomFX=()=>interactive?.resume();
   if(effect==='energy'&&interactive)interactive.sleep();else if(effect)animate(effect);
   if(interactive)room.setAttribute('aria-label',T('Pokój pupila. Wybierz narzędzie i przeciągnij je na pupila.|Pet room. Select a tool and drag it to the pet.|Кімната улюбленця. Обери інструмент і перетягни його до улюбленця.'));
   for(const [k,icon,label,success] of careLabels){
    const b=button675('',()=>requestCare704(k),'petsCareButton675');
    const here=!hasRooms||careRoom704[k]===prefs.room,need=k==='treat'?'food':k;
    if(interactive&&here&&k!=='energy'){interactive.button(b,k);b.style.touchAction='none';}
    b.dataset.care675=k;b.dataset.urgent686=String(v.needs[need]<=30);b.dataset.here704=String(here);
    const iconArt=k==='treat'?itemArt703('treat3','petsTreatAction704'):E('span','petsCareIcon675 petsActionArt686');iconArt.setAttribute('aria-hidden','true');
    const detail=!here?'→ '+T(rooms703.find(row=>row[0]===careRoom704[k])[2]):k==='treat'?(v.shop.treats+' · +'+Math.min(75,100-v.needs.food)+'%'):v.needs[need]>80?T('Dobrze|Good|Добре'):k==='food'&&!v.inventory.food?T('Brak karmy|No food|Немає корму'):'+'+Math.min(gains[need]+(k==='joy'?(byId(v.shop.toy)?.bonus||0):0),100-v.needs[need])+'%';
    if(k==='treat')b.disabled=!v.shop.treats||v.needs.food>80;
    b.append(iconArt,E('b','',T(label)),E('small','',detail));actions.append(b)
   }
   if(hasRooms&&prefs.room==='kitchen')actions.dataset.treat704='true';
   const refresh=button675(T('Odśwież potrzeby|Refresh needs|Оновити потреби'),()=>{if(!allowed())return;record=read();route()},'petsRefresh675');
   const kit=E('div','petsKit675');
   for(const [id,count,label] of [['food5',v.inventory.food,'Karma|Food|Корм'],['treat3',v.shop.treats,'Przysmaki|Treats|Ласощі'],[v.shop.toy,null,byId(v.shop.toy)?.name||'Zabawka|Toy|Іграшка']]){
    const tile=E('div','petsInventoryTile703');tile.append(itemArt703(id),E('b','',T(label)),E('small','',count===null?T('Aktywna|Equipped|Активна'):String(count)));kit.append(tile)
   }
   const premium=button675('🍓 '+T('Przysmak|Treat|Ласощі')+' · '+v.shop.treats+' · +75%',()=>{
    if(!allowed())return;
    if(hasRooms){switchRoom704('kitchen','treat');return}
    const r=care675(record.value,'food',Date.now(),true);
    if(r.status==='ok')commit(r.value,status,rewardText(T('Pyszny przysmak!|Delicious treat!|Смачні ласощі!'),r.gained,r.coinsGained,r.xpGained),'food',r);
    else if(r.value!==record.value)commit(r.value,status,T('Nie można teraz użyć przysmaku.|Cannot use a treat right now.|Зараз не можна використати ласощі.'));
    else status.textContent=T('Nie można teraz użyć przysmaku.|Cannot use a treat right now.|Зараз не можна використати ласощі.')
   });premium.disabled=!v.shop.treats||v.needs.food>80;kit.append(premium);
   const wallet=E('div','petsWallet679'),walletCopy=E('div');walletCopy.append(E('strong','','Fajro Coins'),E('small','',v.shop.earned+' / '+coinLimit+' FC · '+T('cykl 24 h|24 h cycle|цикл 24 год')),E('small','',T('Za rzeczywistą opiekę: do 20 FC|For real care: up to 20 FC|За справжній догляд: до 20 FC')));
   wallet.append(itemArt703('coins','petsWalletArt703'),walletCopy);
   const progression=button675('✦ '+T('Rozwój i nagrody|Growth & rewards|Розвиток і нагороди'),showProgress);

   const rename=E('details','petsRename675'),summary=E('summary','',T('Zmień imię|Rename pet|Змінити ім’я')),name=E('input','petsName675'),label=E('label','petsLabel675'),renameStatus=E('p','petsStatus675');name.type='text';name.maxLength=32;name.value=v.pet.name;renameStatus.setAttribute('role','status');label.append(E('span','',T('Imię pupila|Pet name|Ім’я улюбленця')),name);
   rename.append(summary,label,button675(T('Zapisz imię|Save name|Зберегти ім’я'),()=>{
    if(!allowed())return;
    const value=name.value.trim();if(!validName675(value)){renameStatus.textContent=T('Wpisz poprawne imię (1–32 znaki).|Enter a valid name (1–32 characters).|Введи коректне ім’я (1–32 символи).');return}
    if(value===v.pet.name){rename.open=false;return}
    commit({...record.value,pet:{...record.value.pet,name:value}},renameStatus)
   }),renameStatus);
   const note=E('p','petsNotice675',T('Potrzeby ubywają również poza aplikacją. Pupil nie umiera i zawsze można się nim zaopiekować po przerwie. Co 24 godziny odnawia się do 3 porcji karmy (do 10 w zapasie). Odpoczynek, zabawa i mycie są darmowe.','Needs decrease even outside the app. Your pet never dies and you can always care for it after a break. Up to 3 food portions refill every 24 hours (up to 10 in stock). Rest, play and washing are free.','Потреби знижуються навіть поза застосунком. Улюбленець не помирає, і після перерви про нього завжди можна подбати. Кожні 24 години додається до 3 порцій корму (до 10 у запасі). Відпочинок, гра та миття безкоштовні.'));
   const first=window.Pets684?.intro(scope),reminders=window.Pets678?.panel(false,first);
   const home=E('section','petsHome686'),panel=E('section','petsPanel686 petsProfilePage702'),market=E('section','petsPanel686 petsMarketPage702'),nav=E('nav','petsNav686'),tabs={};
   nav.setAttribute('aria-label',T('Menu pupila|Pet navigation|Меню улюбленця'));
   home.append(profile,room,meters,status,actions);
   if(s.id==='luna'&&window.Pets695){
    const picker=E('div','petsRoomPicker703');picker.setAttribute('aria-label',T('Wybierz pokój|Choose room|Обери кімнату'));
    for(const [id,label,short] of rooms703){
     const b=button675('',()=>{if(roomAllowed())switchRoom704(id)},'petsRoomChoice703');
     b.dataset.room703=id;b.setAttribute('aria-label',T(label));b.setAttribute('aria-pressed',String(prefs.room===id));b.append(E('span','petsRoomThumb703'),E('span','',T(short)));picker.append(b)
    }
    home.dataset.rooms703='true';home.dataset.room704=prefs.room;home.append(picker)
   }
   const profileHero=E('div','petsProfileHero702'),profileCopy=E('div','petsProfileCopy702'),profileXP=E('progress');
   profileXP.max=bar.max;profileXP.value=bar.value;profileXP.setAttribute('aria-label',T('Postęp poziomu pupila|Pet level progress|Прогрес рівня улюбленця'));
   profileCopy.append(E('h2','',v.pet.name),E('b','',levelLabel(l)+' · '+T(stageNames680[stage])),profileXP,E('small','',l===maxLevel?T('Maksymalny poziom|Maximum level|Максимальний рівень'):(v.xp-current)+' / '+(next-current)+' XP'));
   profileHero.append(art675(s.id,'petsProfilePortrait702'),profileCopy);
   const inventoryTitle=E('h3','petsSectionTitle702',T('Ekwipunek|Inventory|Інвентар'));
   const soundToggle=button675('',()=>{if(!allowed())return;prefs.sound=!prefs.sound;savePrefs703();stopSound703();updateSound703()},'petsSoundToggle703');
   function updateSound703(){
    if(window.Hub60?.gamesMuted?.()){
     soundToggle.disabled=true;soundToggle.setAttribute('aria-pressed','false');
     soundToggle.textContent=T('Wyciszono w Fajranto Games|Muted in Fajranto Games|Звук вимкнено у Fajranto Games');return
    }
    soundToggle.textContent=T('Dźwięki pupila|Pet sounds|Звуки улюбленця')+' · '+T(prefs.sound?'Włączone|On|Увімкнено':'Wyłączone|Off|Вимкнено');soundToggle.setAttribute('aria-pressed',String(prefs.sound))}
   updateSound703();
   panel.append(profileHero,bond,progression,inventoryTitle,kit,wallet,soundToggle,refresh,...(!first&&reminders?[reminders]:[]),rename,note,localNote());
   function setView(view,scroll){
    if(!allowed())return;
    if(view!=='room')stopRoom();
    marketRevision702++;
    view686=view;dlg.dataset.view686=view;home.hidden=view!=='room';panel.hidden=view!=='profile';market.hidden=view!=='shop'&&view!=='collection';
    for(const key of ['room','shop','collection','profile'])tabs[key]?.setAttribute('aria-pressed',String(key===view));
    if(view==='room'){resumeRoomFX();probeRoom222()}
    if(!market.hidden){renderMarket702(market,view==='collection',scroll?undefined:notice);market.scrollTop=scroll?0:marketTop}
    else market.replaceChildren();
    if(scroll){dlg.scrollTop=0;if(view==='profile')panel.scrollTop=0}
   }
   for(const [key,glyph,label,action] of [
    ['room','⌂','Pokój|Room|Кімната',()=>setView('room',true)],
    ['shop','🛍','Sklep|Shop|Магазин',()=>setView('shop',true)],
    ['collection','✦','Kolekcja|Collection|Колекція',()=>setView('collection',true)],
    ['profile','♙','Profil|Profile|Профіль',()=>setView('profile',true)]
   ]){
    const b=button675('',action,'petsNavButton686');
    const icon=E('span','petsNavIcon686',glyph);icon.setAttribute('aria-hidden','true');
    b.append(icon,E('span','',T(label)));b.dataset.nav686=key;tabs[key]=b;nav.append(b)
   }
   body.replaceChildren(...(first&&reminders?[reminders]:[]),home,panel,market,nav);
   settingsButton.onclick=()=>setView('profile',true);
   setView(view686,false);
   if(prepare704&&roomAllowed()&&interactive){
    if(prepare704==='energy')performCare('energy');else interactive.select?.(prepare704)
   }else if(arrival704&&roomAllowed())interactive?.arrive?.()
  }
  cloud=window.Pets681?.connect(scope,dlg,r=>{
   if(!allowed())return;
   record=r;
   for(const id of ['petsProgress680','petsLevel680']){const d=document.getElementById(id);if(d?.open)d.close()}
   showRoom()
  })
  // Do not invite a second adoption on a fresh device before checking cloud.
  if(!cloud?.beforeOpen)route();
  else cloud.beforeOpen().then(()=>{
   if(!dlg.open||!entitled()||exiting||scope675()!==scope)return;
   record=read();route()
  })
 }
 return {open:open675,erase:erase675,art:art675,valid:valid675,starter:starter675,store:store675,keyFor:keyFor675,advance:advance675,care:care675,greet:greet675,mood:mood675,bondStage:bondStage675,purchase:purchase679,equip:equip679,level:level680,threshold:threshold680}
})();
