'use strict';
// Fajranto Pets 0.6.76. Local, account-scoped save, elapsed needs and care.
window.Pets675=(()=>{
 const T=tr21,E=make21;
 const species=[
  {id:'luna',name:'Luna',desc:'Kosmiczny kotek|Cosmic kitten|Космічне кошеня'},
  {id:'pyro',name:'Pyro',desc:'Ognisty lisek|Fire fox|Вогняне лисеня'},
  {id:'aqua',name:'Aqua',desc:'Wodny smok|Water dragon|Водяний дракон'},
  {id:'mossy',name:'Mossy',desc:'Leśny duszek|Forest sprite|Лісовий дух'}
 ];
 const ids=new Set(species.map(x=>x.id)),needs=['food','energy','joy','hygiene'];
 const minute=60000,day=1440*minute,periods={food:10*minute,energy:12*minute,joy:15*minute,hygiene:22*minute};
 const gains={food:50,energy:60,joy:40,hygiene:55};
 const validTime=n=>Number.isSafeInteger(n)&&n>0&&n<=8640000000000000;
 const keyFor675=scope=>scope+':pets675:v1';
 const scope675=()=>localName+accountSuffix();
 const validName675=n=>typeof n==='string'&&n===n.trim()&&n.length>=1&&n.length<=32&&!/[\x00-\x1f\x7f-\x9f\u202a-\u202e\u2066-\u2069]/.test(n);
 const ownKeys=(v,keys)=>!!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length===keys.length&&keys.every(k=>Object.hasOwn(v,k)));
 const bounded=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 function valid675(v){
  return !!v&&((v.version===1&&ownKeys(v,['version','pet','coins','inventory','needs','xp','bond']))||(v.version===2&&ownKeys(v,['version','pet','coins','inventory','needs','xp','bond','clock','refillAt'])&&ownKeys(v.clock,needs)&&Object.values(v.clock).every(validTime)&&validTime(v.refillAt)))&&ownKeys(v.pet,['species','name','adoptedAt'])&&ids.has(v.pet.species)&&validName675(v.pet.name)&&Number.isSafeInteger(v.pet.adoptedAt)&&v.pet.adoptedAt>0&&v.pet.adoptedAt<=8640000000000000&&bounded(v.coins,1000000000)&&ownKeys(v.inventory,['food','toy'])&&Object.values(v.inventory).every(n=>bounded(n,100000))&&ownKeys(v.needs,needs)&&Object.values(v.needs).every(n=>bounded(n,100))&&bounded(v.xp,1000000000)&&bounded(v.bond,100)
 }
 function starter675(id,name,now=Date.now()){
  if(typeof name!=='string')return null;
  const v={version:2,clock:Object.fromEntries(needs.map(k=>[k,now])),refillAt:now,pet:{species:id,name:name.trim(),adoptedAt:now},coins:500,inventory:{food:10,toy:1},needs:{food:100,energy:100,joy:100,hygiene:100},xp:0,bond:0};
  return valid675(v)?v:null
 }
 function advance675(v,now=Date.now()){
  if(!valid675(v)||!validTime(now))return null;
  // Foundation saves start their care clock on first open, never retroactive.
  if(v.version===1)return {...v,version:2,clock:Object.fromEntries(needs.map(k=>[k,now])),refillAt:now};
  const next={...v,needs:{...v.needs},clock:{...v.clock},inventory:{...v.inventory}};
  let changed=false;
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
  return changed?next:v
 }
 function care675(v,k,now=Date.now()){
  const next=advance675(v,now);
  if(!next||!needs.includes(k))return {status:'invalid',value:v};
  if(next.needs[k]>80)return {status:'full',value:next};
  if(k==='food'&&!next.inventory.food)return {status:'noFood',value:next};
  if(k==='joy'&&!next.inventory.toy)return {status:'noToy',value:next};
  const changed={...next,needs:{...next.needs,[k]:Math.min(100,next.needs[k]+gains[k])},
   clock:{...next.clock,[k]:Math.max(now,next.clock[k],...Object.values(next.clock),next.refillAt)},
   inventory:{...next.inventory,food:next.inventory.food-(k==='food'?1:0)}};
  return {status:'ok',value:changed}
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
 function button675(text,fn,cls=''){
  const b=E('button','b60 petsButton675'+(cls?' '+cls:''),text);b.type='button';b.onclick=fn;return b
 }
 function erase675(scope){
  try{localStorage.removeItem(keyFor675(scope));return true}catch{return false}
 }
 function open675(sheet){
  if(busy||exiting||document.body.classList.contains('guarded')||document.getElementById('pets675')?.open)return;
  const scope=scope675();let store;
  try{store=store675(localStorage,scope)}catch{store={read:()=>({status:'unavailable'}),write:()=>({status:'unavailable'})}}
  const dlg=sheet('Fajranto Pets','pets675'),body=E('section','petsBody675'),header=dlg.firstElementChild,back=header?.lastElementChild;
  if(back?.tagName==='BUTTON'){back.textContent='‹';back.setAttribute('aria-label',T('Wróć do Arcade|Back to Arcade|Назад до Arcade'))}
  dlg.append(body);
  const read=()=>store.read(),allowed=()=>dlg.open&&!exiting&&!busy&&!document.body.classList.contains('guarded')&&scope675()===scope;
  let record=read(),choice='luna',chosenName='Luna';
  function message(el,status){
   el.textContent=status==='conflict'?T('Zapis zmienił się w innej karcie. Wczytaj ponownie.|Another tab changed the save. Reload it.|Інша вкладка змінила збереження. Завантаж знову.'):T('Nie udało się zapisać pupila. Sprawdź pamięć urządzenia i spróbuj ponownie.|Could not save your pet. Check device storage and try again.|Не вдалося зберегти улюбленця. Перевір пам’ять пристрою й повтори.')
  }
  function commit(value,status,notice){
   if(!allowed())return;
   const result=store.write(record.raw,value);
   if(result.status==='ok'){record=result;showRoom(notice);return}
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
   else if(record.status==='empty')welcome();
   else blocked()
  }
  function blocked(){
   const msg=record.status==='invalid'?T('Zapis pupila jest nieczytelny. Nie zostanie nadpisany.|Your pet save is unreadable. It will not be overwritten.|Збереження улюбленця нечитабельне. Його не буде перезаписано.'):T('Pamięć urządzenia jest niedostępna. Nie utworzymy pupila bez możliwości zapisu.|Device storage is unavailable. We will not create a pet without saving it.|Пам’ять пристрою недоступна. Ми не створимо улюбленця без можливості збереження.');
   body.replaceChildren(E('p','petsNotice675',msg),button675(T('Spróbuj ponownie|Retry|Спробуй знову'),()=>{if(!allowed())return;record=read();route()}))
  }
  function localNote(){return E('p','petsLocal675',T('Postęp pupila zapisuje się na tym urządzeniu, dla bieżącego konta. Nie jest jeszcze synchronizowany ani objęty kopią danych pracy.|Pet progress is saved on this device for the current account. It is not yet synced or included in work data backups.|Прогрес улюбленця зберігається на цьому пристрої для поточного облікового запису. Він ще не синхронізується і не входить до резервної копії робочих даних.'))}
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
  function showRoom(notice){
   const v=record.value,s=species.find(x=>x.id===v.pet.species),profile=E('div','petsProfile675'),who=E('div','petsWho675'),balance=E('div','petsBalance675');
   who.append(E('strong','',v.pet.name),E('small','',T('Poziom 1 · Salon|Level 1 · Living room|Рівень 1 · Вітальня')));
   balance.append(E('small','','Fajro Coins'),E('b','',v.coins.toLocaleString(appLang312)));profile.append(who,balance);
   const meters=E('div','petsMeters675');
   const labels=[['food','◉','Najedzenie|Fullness|Ситість'],['energy','ϟ','Energia|Energy|Енергія'],['joy','♥','Szczęście|Happiness|Щастя'],['hygiene','◈','Higiena|Hygiene|Гігієна']];
   for(const [k,symbol,label] of labels){
    const tile=E('div','petsMeter675'),bar=E('progress');tile.dataset.need675=k;tile.dataset.low675=String(v.needs[k]<=25);bar.max=100;bar.value=v.needs[k];bar.setAttribute('aria-label',T(label));
    tile.append(E('span','petsMeterIcon675',symbol),E('b','',v.needs[k]+'%'),E('small','',T(label)),bar);meters.append(tile)
   }
   const reaction=E('span','petsReaction675'),status=E('p','petsStatus675',notice||T('Dotknij pupila, żeby się przywitać.|Tap your pet to say hello.|Торкнися улюбленця, щоб привітатися.'));
   reaction.setAttribute('aria-hidden','true');status.setAttribute('role','status');
   const room=button675('',()=>{
    if(!allowed())return;
    reaction.replaceChildren(E('span','petsHeart675','♥'));status.textContent=v.pet.name+' · '+T('Miło Cię widzieć!|Happy to see you!|Раді бачити тебе!')
   },'petsRoom675');room.setAttribute('aria-label',T('Przywitaj pupila: |Greet pet: |Привітай улюбленця: ')+v.pet.name);room.append(art675(s.id,'petsScene675'),reaction);
   const actions=E('div','petsCare675');
   const careLabels=[
    ['food','🍎','Nakarm|Feed|Нагодувати','Pyszności!|Delicious!|Смакота!'],
    ['energy','🌙','Odpoczynek|Rest|Відпочинок','Czas na odpoczynek.|Time to rest.|Час відпочити.'],
    ['joy','🧸','Zabawa|Play|Грати','Ale zabawa!|So much fun!|Як весело!'],
    ['hygiene','🫧','Umyj|Wash|Помити','Czyściutko!|All clean!|Чистенько!']
   ];
   for(const [k,icon,label,success] of careLabels){
    const b=button675('',()=>{
     if(!allowed())return;
     const result=care675(record.value,k);
     const msg=result.status==='ok'?T(success):result.status==='noFood'?T('Brak karmy. Darmowy zapas odnawia się co 24 godziny.|No food. Free supply renews every 24 hours.|Немає корму. Безкоштовний запас оновлюється кожні 24 години.'):result.status==='noToy'?T('Brak zabawki.|No toy.|Немає іграшки.'):T('Ta potrzeba jest już zaspokojona.|This need is already satisfied.|Ця потреба вже задоволена.');
     if(result.value!==record.value){commit(result.value,status,msg)}
     else{status.textContent=msg}
    },'petsCareButton675');
    b.dataset.care675=k;b.append(E('span','petsCareIcon675',icon),E('b','',T(label)),E('small','',v.needs[k]>80?T('Dobrze|Good|Добре'):k==='food'&&!v.inventory.food?T('Brak karmy|No food|Немає корму'):'+'+Math.min(gains[k],100-v.needs[k])+'%'));actions.append(b)
   }
   const refresh=button675(T('Odśwież potrzeby|Refresh needs|Оновити потреби'),()=>{if(!allowed())return;record=read();route()},'petsRefresh675');
   const kit=E('div','petsKit675');kit.append(E('span','','◉ '+v.inventory.food+' '+T('porcji karmy|food portions|порцій корму')),E('span','','✦ '+v.inventory.toy+' '+T('zabawka|toy|іграшка')));
   const rename=E('details','petsRename675'),summary=E('summary','',T('Zmień imię|Rename pet|Змінити ім’я')),name=E('input','petsName675'),label=E('label','petsLabel675'),renameStatus=E('p','petsStatus675');name.type='text';name.maxLength=32;name.value=v.pet.name;renameStatus.setAttribute('role','status');label.append(E('span','',T('Imię pupila|Pet name|Ім’я улюбленця')),name);
   rename.append(summary,label,button675(T('Zapisz imię|Save name|Зберегти ім’я'),()=>{
    if(!allowed())return;
    const value=name.value.trim();if(!validName675(value)){renameStatus.textContent=T('Wpisz poprawne imię (1–32 znaki).|Enter a valid name (1–32 characters).|Введи коректне ім’я (1–32 символи).');return}
    if(value===v.pet.name){rename.open=false;return}
    commit({...record.value,pet:{...record.value.pet,name:value}},renameStatus)
   }),renameStatus);
   const note=E('p','petsNotice675',T('Potrzeby ubywają również poza aplikacją. Pupil nie umiera i zawsze można się nim zaopiekować po przerwie. Co 24 godziny odnawia się do 3 porcji karmy (do 10 w zapasie). Odpoczynek, zabawa i mycie są darmowe.','Needs decrease even outside the app. Your pet never dies and you can always care for it after a break. Up to 3 food portions refill every 24 hours (up to 10 in stock). Rest, play and washing are free.','Потреби знижуються навіть поза застосунком. Улюбленець не помирає, і після перерви про нього завжди можна подбати. Кожні 24 години додається до 3 порцій корму (до 10 у запасі). Відпочинок, гра та миття безкоштовні.'));
   body.replaceChildren(profile,meters,room,status,actions,kit,refresh,rename,note,localNote())
  }
  route()
 }
 return {open:open675,erase:erase675,art:art675,valid:valid675,starter:starter675,store:store675,keyFor:keyFor675,advance:advance675,care:care675}
})();
