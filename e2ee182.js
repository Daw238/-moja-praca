'use strict';
// Cloud document only. Device key is stored in this account's existing IndexedDB.
// The recovery secret is never sent to the server or persisted by the app.
const Vault182=(()=>{
 const enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
 function b64(x){let s='';const b=new Uint8Array(x);for(let i=0;i<b.length;i+=16384)s+=String.fromCharCode(...b.subarray(i,i+16384));return btoa(s)}
 function bytes(s,n){
  if(typeof s!=='string'||s.length>4000000)throw Error('format');
  const raw=atob(s);if((n&&raw.length!==n)||btoa(raw)!==s)throw Error('format');
  const b=new Uint8Array(raw.length);for(let i=0;i<b.length;i++)b[i]=raw.charCodeAt(i);return b
 }
 function params(owner,kind,token,iv){
  if(!owner||!token)throw Error('context');
  return {name:'AES-GCM',iv,additionalData:enc.encode(JSON.stringify(['Fajranto',1,owner,kind,token])),tagLength:128}
 }
 const rand=n=>crypto.getRandomValues(new Uint8Array(n));
 const importKey=b=>crypto.subtle.importKey('raw',b,'AES-GCM',false,['encrypt','decrypt']);
 const code=()=>Array.from(rand(32),v=>v.toString(16).padStart(2,'0')).join('').toUpperCase().match(/.{8}/g).join('-');
 async function recovery(s){
  const hex=s.replace(/[\s-]/g,'');if(!/^[a-f0-9]{64}$/i.test(hex))throw Error('code');
  const raw=Uint8Array.from(hex.match(/../g),v=>parseInt(v,16));try{return await importKey(raw)}finally{raw.fill(0)}
 }
 async function create(owner,secret){
  const raw=rand(32),iv=rand(12);
  try{
   const wrap=b64(await crypto.subtle.encrypt(params(owner,'key','v1',iv),await recovery(secret),raw));
   return {key:await importKey(raw),wrap,nonce:b64(iv)}
  }finally{raw.fill(0)}
 }
 async function unlock(owner,secret,{wrap,nonce}){
  const raw=new Uint8Array(await crypto.subtle.decrypt(params(owner,'key','v1',bytes(nonce,12)),await recovery(secret),bytes(wrap,48)));
  try{return {key:await importKey(raw),wrap,nonce}}finally{raw.fill(0)}
 }
 async function seal(owner,token,data,{key,wrap,nonce}){
  const iv=rand(12),plain=enc.encode(JSON.stringify(data));
  try{
   if(plain.length>2900000)throw Error('size');
   return {v:1,wrap,nonce,iv:b64(iv),ct:b64(await crypto.subtle.encrypt(params(owner,'payload',token,iv),key,plain))}
  }finally{plain.fill(0)}
 }
 async function open(owner,{token,box},device){
  if(!box||box.v!==1||device.wrap!==box.wrap||device.nonce!==box.nonce)throw Error('format');
  const raw=new Uint8Array(await crypto.subtle.decrypt(params(owner,'payload',token,bytes(box.iv,12)),device.key,bytes(box.ct)));
  try{return JSON.parse(dec.decode(raw))}finally{raw.fill(0)}
 }
 return Object.freeze({code,create,unlock,seal,open})
})();
if(typeof module!=='undefined')module.exports=Vault182;
if(typeof window!=='undefined')window.E2EE182=(()=>{
 const T=s=>loc312(...s.split('|')),storeKey='cloud-device-key-v1';
 let invalidDevice=false,mode='unknown',device=null,scope='',running=false,session=0,timer,held,holdStart,checking=null;
 const valid=()=>ownerId&&scope===ownerId&&!exiting&&!stopped;
 // The same account can sign in again while an old request is still in flight.
 let epoch189=0;
 function session189(){
  const epoch=epoch189,owner=scope,handle=db;
  return ()=>{if(epoch!==epoch189||owner!==scope||handle!==db||!valid())throw Error('session')}
 }
 const unlocked=()=>valid()&&!document.hidden&&!document.body.classList.contains('guarded');
 const reminder=()=>localName+accountSuffix()+':security:cloud-v1';
 function due(){try{return Number(localStorage.getItem(reminder())||0)<=Date.now()}catch{return true}}
 function stored(value){
  return new Promise((ok,no)=>{
   const tx=db.transaction('data',value?'readwrite':'readonly'),s=tx.objectStore('data');
   const r=value?s.put(value,storeKey):s.get(storeKey);
   tx.oncomplete=()=>ok(r.result);tx.onabort=()=>no(Error('storage'))
  })
 }
 // Confirm that the browser can persist and reload a non-extractable CryptoKey.
 // Use a single transaction, removing the probe before committing.
 function trial(key){
  return new Promise((ok,no)=>{
   const tx=db.transaction('data','readwrite'),s=tx.objectStore('data'),probe='key-test-'+crypto.randomUUID();
   s.put(key,probe);const r=s.get(probe);s.delete(probe);
   tx.oncomplete=()=>ok(r.result);tx.onabort=()=>no(Error('storage'))
  })
 }
 async function rpc(op,base_id=null,next_id=null,box=null){
  if(!valid())throw Error('session');
  const ensure=session189();
  const r=await api.rpc('secure182',{op,base_id,next_id,box});
  ensure();
  if(!valid()||r.error||!r.data)throw Error('sync');
  return r.data
 }
 const statusNode=document.querySelector('[data-privacy179=cloudProtectionState]'),note=document.querySelector('[data-privacy179=cloudProtectionNote]');
 const disclosure=$('privacyInfo179').querySelector('p'),original=disclosure.textContent,backupNote=$('secureBackupNote181');
 const button=document.createElement('button');button.type='button';button.id='openSecure182';button.hidden=true;note.parentNode.after(button);
 const help190=document.createElement('p');
 help190.textContent=T('Próba szyfrowania używa tylko danych testowych. Zachowaj plik kopii poza przeglądarką. Hasło kopii i klucz odzyskiwania chmury to dwie różne rzeczy.|The encryption test uses sample data only. Keep the backup file outside the browser. The backup password and the cloud recovery key are separate.|Для тесту шифрування використовуються лише пробні дані. Збережіть файл копії поза браузером. Пароль копії та ключ відновлення хмари різні.');
 $('privacyInfo179').append(help190);
 const setup=T('Zabezpiecz moje dane|Protect my data|Захистити мої дані'),restore=T('Odzyskaj dostęp|Recover access|Відновити доступ');
 // A local rehearsal only. Never call the activation RPC or use a real recovery code.
 const node190=tag=>document.createElement(tag),prep=node190('details'),title188=node190('summary'),explain=node190('p'),test=node190('button'),result=node190('div'),backup=node190('button');
 const summary=node190('div'),headline=node190('strong'),hint=node190('p'),nextStep190=node190('button'),updates=node190('div');
 const privacy=$('privacy26'),files=$('backup617');
 const guide=node190('p'),back=node190('button');
 prep.id='prep188';prep.className='privacyDisclosure179';
 title188.textContent=T('Przygotowanie do szyfrowania chmury|Prepare for cloud encryption|Підготовка до шифрування хмари');
 const startLabel=T('Sprawdź gotowość|Check readiness|Перевірити готовність');
 const retryLabel=T('Sprawdź ponownie|Check again|Перевірити ще раз');
 explain.textContent=T('Sprawdzimy urządzenie, synchronizację i kopię. Test nie włącza szyfrowania chmury.|Check your device, sync and backup. This test does not turn on cloud encryption.|Перевіримо пристрій, синхронізацію та копію. Тест не вмикає шифрування хмари.');
 test.id='check188';test.type=backup.type=nextStep190.type=back.type='button';test.textContent=startLabel;
 result.id='result188';summary.id='summary190';summary.append(headline,hint);
 updates.setAttribute('role','status');updates.setAttribute('aria-atomic','true');updates.append(summary,result);
 backup.id='backup188';backup.textContent=T('Przejdź do kopii zapasowej|Go to backups|Перейти до резервних копій');
 nextStep190.id='syncAction190';guide.id='copyGuide190';back.id='copyBack190';
 back.textContent=T('Wróć do wyniku|Back to results|Повернутися до результатів');
 back.onclick=()=>files.close();
 $('secureExport181').before(guide);
 files.addEventListener('close',()=>{
  if(files.open)return;
  guide.hidden=back.hidden=true;
  const previous=return190;return190=null;
  if(!previous||!visible190(previous))return;
  // A file picker can temporarily hide the page. Repeat the device check if needed.
  if(!sample190)test.click();else refresh190();
  title188.focus({preventScroll:true});prep.scrollIntoView({block:'nearest'})
 });
 let checkId=0,sample190=null,return190=null;
 function visible190(x){
  return x.handle===db&&x.account===ownerId&&privacy.open&&prep.open&&!prep.hidden&&mode!=='active'&&
   !document.hidden&&!exiting&&!stopped&&!document.body.classList.contains('guarded')
 }
 backup.onclick=()=>{
  if(!toolsReady||!sample190||!visible190(sample190))return;
  return190=sample190;
  guide.textContent=T('Masz już plik? Wybierz „Sprawdź szyfrowaną kopię bez przywracania”. Jeśli go nie masz, najpierw pobierz kopię i zachowaj hasło osobno.|Already have a file? Choose “Check encrypted backup without restoring”. Otherwise download a copy first and keep its password separately.|Файл уже є? Виберіть «Перевірити зашифровану копію без відновлення». Якщо ні, спершу завантажте копію та збережіть пароль окремо.');
  guide.hidden=false;
  $('status187').after(back);back.hidden=false;
  $('privacyBackup179').click();guide.scrollIntoView({block:'nearest'})
 };
 nextStep190.onclick=()=>{if(sample190&&visible190(sample190))$('privacyAccount179').click()};
 prep.append(title188,explain,updates,nextStep190,backup,test);$('privacyBackup179').before(prep);
 guide.hidden=back.hidden=true;
 function clear188(){
  checkId++;sample190=null;summary.hidden=backup.hidden=nextStep190.hidden=true;
  result.replaceChildren();test.disabled=false;test.textContent=startLabel;explain.hidden=false
 }
 clear188();
 privacy.addEventListener('close',()=>{if(!privacy.open){return190=null;clear188()}});
 prep.addEventListener('toggle',()=>{if(!prep.open){return190=null;clear188()}});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clear188()});
 window.addEventListener('online',refresh190);window.addEventListener('offline',refresh190);
 function line190(state,text){
  const p=node190('p'),icon=node190('span'),label=node190('span');
  p.dataset.state=state;icon.setAttribute('aria-hidden','true');
  icon.textContent=state==='ok'?'✓':state==='error'?'!':'–';
  label.textContent=text;p.append(icon,label);return p
 }
 function refresh190(){
  const x=sample190;if(!x)return;
  if(!visible190(x))return clear188();
  const local=!ownerId,offline=!navigator.onLine,conflict=!!conflictRow;
  const waiting=!known||syncing||busy||recovering645||again||retryAt158>0||(state.base??null)!==(state.token??null);
  const synced=!(local||offline||conflict||waiting);
  const checked=!!(!busy&&!recovering645&&Number.isInteger(state.rev)&&settings.checkedRev188===state.rev&&settings.checkedAt188);
  const complete=x.ok&&synced&&checked;
  const count=Number(x.ok)+Number(synced)+Number(checked);
  const stateKey=[x.ok,local,offline,conflict,waiting,checked,!!busy,!!again].join('/');
  if(x.key===stateKey)return;
  x.key=stateKey;
  summary.hidden=false;explain.hidden=true;
  summary.dataset.state=complete?'ok':x.ok?'wait':'error';
  headline.textContent=complete?T('Wszystko gotowe|All checks passed|Усе готово'):
    !x.ok?T('Sprawdź urządzenie|Check your device|Перевірте пристрій'):
    T('Gotowe kroki · '+count+' z 3|'+count+' of 3 ready|Готово '+count+' з 3');
  hint.textContent=!x.ok?T('Nie udało się odczytać próbnych danych. Sprawdź dostęp do pamięci przeglądarki i spróbuj ponownie.|Could not read the sample. Check browser storage access and try again.|Не вдалося прочитати пробні дані. Перевірте доступ до пам’яті браузера та повторіть спробу.'):
    local?T('Korzystasz z trybu lokalnego. Do synchronizacji potrzebujesz konta.|You’re using local mode. Sign in if you want to sync.|Ви в локальному режимі. Для синхронізації увійдіть в обліковий запис.'):
    offline?T('Połącz się z internetem i zaczekaj na zapis w chmurze.|Connect to the internet and wait for sync.|Підключіться до інтернету й дочекайтеся синхронізації.'):
    conflict?T('W „Konto i chmura” porównaj oba zapisy przed wyborem wersji.|Compare both copies in Account & cloud before choosing one.|Порівняйте обидві версії даних у розділі облікового запису перед вибором.'):
    waiting?T('Zamknij to okno, poczekaj na zapis w chmurze i sprawdź ponownie.|Close this window, wait for sync, then check again.|Закрийте це вікно, дочекайтеся синхронізації та перевірте ще раз.'):
    !checked?T('Sprawdź plik kopii. Twoje wpisy pozostaną bez zmian.|Check your backup file. Your entries will stay unchanged.|Перевірте файл копії. Ваші записи залишаться без змін.'):
    T('Nic więcej nie musisz robić. Szyfrowanie chmury jest nadal wyłączone.|Nothing else to do. Cloud encryption is still off.|Більше нічого робити не потрібно. Шифрування хмари все ще вимкнено.');
  const syncText=local?T('Tryb lokalny|Local mode|Локальний режим'):
    offline?T('Brak internetu|Offline|Немає інтернету'):
    conflict?T('Dwie wersje danych|Two versions of your data|Дві версії даних'):
    waiting?T('Zapis niepotwierdzony|Sync not confirmed|Збереження не підтверджено'):
    T('Dane zsynchronizowane|Data synced|Дані синхронізовано');
  result.replaceChildren(
   line190(x.ok?'ok':'error',x.ok?T('Urządzenie gotowe|Device ready|Пристрій готовий'):T('Nieudana próba odczytu|Device check failed|Помилка читання')),
   line190(synced?'ok':'wait',syncText),
   line190(checked?'ok':'wait',checked?T('Kopia sprawdzona|Backup verified|Копію перевірено'):T('Kopia do sprawdzenia|Check your backup|Копія потребує перевірки')));
  nextStep190.textContent=local?T('Przejdź do konta|Go to account|До облікового запису'):T('Porównaj zapisy|Compare versions|Порівняти версії');
  nextStep190.hidden=!x.ok||(!local&&(offline||!conflict));
  backup.hidden=checked||!x.ok||busy||recovering645;
  test.textContent=retryLabel
 }
 test.onclick=async()=>{
  if(!db||!toolsReady||running||exiting||stopped||test.disabled||document.body.classList.contains('guarded'))return;
  clear188();const id=checkId,account=ownerId,handle=db;
  test.disabled=true;test.textContent=T('Sprawdzam…|Checking…|Перевірка…');
  let ok=false;
  try{
   const tag=crypto.randomUUID(),code=Vault182.code(),token=crypto.randomUUID();
   const temp=await Vault182.create(tag,code),box=await Vault182.seal(tag,token,{tag},temp);
   if(id!==checkId||handle!==db||account!==ownerId)return;
   const recovered=await trial(await Vault182.unlock(tag,code,box));
   ok=recovered.key.extractable===false&&(await Vault182.open(tag,{token,box},recovered)).tag===tag
  }catch{}finally{if(id===checkId)test.disabled=false}
  if(id!==checkId)return;
  if(account!==ownerId||handle!==db||document.hidden||exiting||stopped||document.body.classList.contains('guarded'))return clear188();
  sample190={account,handle,ok};refresh190()
 };
 function renderStatus(){
  if(!ownerId)return;
  prep.hidden=mode==='active';
  const active=mode==='active',missing=active&&!device,needs=mode==='pilot'||missing;
  disclosure.textContent=active?T('E2EE obejmuje aktualną historię pracy i ustawienia synchronizowane przez to konto. Supabase obsługuje konto, e-mail i metadane. Starsze kopie mogą nadal zawierać dane jawne.|E2EE covers current work history and settings synced by this account. Supabase handles the account, email and metadata. Older backups may still contain readable data.|E2EE охоплює поточну історію роботи й налаштування цього акаунта. Supabase обробляє акаунт, пошту та метадані. Попередні копії можуть містити відкриті дані.'):original;
  if(active)backupNote.textContent=T('Hasło pliku jest niezależne od klucza odzyskiwania E2EE. Zwykła kopia JSON pozostaje jawna.|The file password is separate from the E2EE recovery key. Standard JSON remains readable.|Пароль файлу відрізняється від ключа відновлення E2EE. Звичайний JSON залишається відкритим.');
  $('privacyBtn').classList.toggle('required182',needs);
  button.hidden=!needs&&!active;button.textContent=missing?restore:active?manage:setup;
  statusNode.textContent=active?T('E2EE historii pracy w chmurze|Work history in the cloud uses E2EE|Історія роботи у хмарі з E2EE'):mode==='unknown'?T('Sprawdzam ochronę chmury…|Checking cloud protection…|Перевірка захисту хмари…'):T('Synchronizacja bez E2EE|Sync without E2EE|Синхронізація без E2EE');
  note.textContent=active?(missing?T('Wpisz klucz odzyskiwania na tym urządzeniu.|Enter the recovery key on this device.|Введіть ключ відновлення на цьому пристрої.'):T('To urządzenie ma klucz. Zapis lokalny, eksporty i powiadomienia mają osobne zasady ochrony.|This device has a key. Local storage, exports and notifications have separate protection.|Пристрій має ключ. Локальні дані, експорт і сповіщення захищаються окремо.')):T('Przed aktywacją administrator bazy może odczytać synchronizowane dane. Kopię pliku możesz zabezpieczyć osobnym hasłem.|Before activation a database administrator can read synced data. A file backup can use its own passphrase.|До активації адміністратор бази може прочитати синхронізовані дані. Файл копії можна захистити паролем.');
 }
 async function status(){
  if(checking)return checking;
  const ensure=session189(),epoch=epoch189;
  checking=(async()=>{
   const r=await rpc('status');
   if(!['active','legacy','pilot'].includes(r.mode))throw Error('mode');
   ensure();
   if(!device&&!invalidDevice){const local=await stored();ensure();device=local}
   if(r.mode==='active'&&device&&device.checked!==r.token){
    const local=await stored();ensure();
    if(local&&local.wrap!==device.wrap)device=local
   }
   if(!valid())throw Error('session');
   if(r.mode!=='active'&&(mode==='active'||device||invalidDevice))throw Error('downgrade');
   const previous=mode;mode=r.mode;renderStatus();
   if(previous!==mode&&mode==='pilot')schedule();
   return r
  })().finally(()=>{if(epoch===epoch189)checking=null});
  return checking
 }
 async function decode(row,key=device){
  const payload=await Vault182.open(scope,row,key);validate(payload,true);
  return {token:row.token,payload}
 }
 async function read(sent,full=false){
  const ensure=session189(),r=await status();ensure();
  if(mode==='pilot'&&syncing&&!full)awaiting190=true;
  if(mode!=='active')return null;
  if(!device){offer();throw Error('locked')}
  if(!full&&r.token&&r.token===device.checked&&(sent.token===r.token||sent.base===r.token))return {data:{token:r.token}};
  const row=await rpc('read');ensure();
  const key=device;let data;
  try{data=await decode(row,key)}catch(e){
   ensure();
   // An unusable local key must not block re-entry of the saved recovery code.
   if(row?.box?.wrap&&device===key){
    invalidDevice=true;device=null;renderStatus();offer()
   }
   throw e
  }
  ensure();if(!device||device!==key)throw Error('stale');
  device.checked=data.token;
  return {data}
 }
 async function write(body,sent){
  if(mode!=='active'||!device||!sent.base||device.checked!==sent.base)throw Error('locked');
  const ensure=session189(),box=await Vault182.seal(scope,body.token,body.payload,device);ensure();
  if(!valid()||running||!device||device.wrap!==box.wrap)throw Error('session');
  const data=await rpc('write',sent.base,body.token,box);
  return {data}
 }
 const d=document.createElement('dialog');d.id='e2ee182';d.setAttribute('aria-labelledby','title182');document.body.append(d);
 function add(tag,txt,id){const el=document.createElement(tag);el.textContent=txt;if(id)el.id=id;d.append(el);return el}
 function action(label,fn,id){const b=add('button',label,id);b.type='button';b.onclick=fn;return b}
 function stopHold(){clearInterval(held);held=null;const bar=$('holdBar182');if(bar)bar.value=0}
 function dismiss(){stopHold();session++;if(d.open)d.close();d.replaceChildren()}
 d.addEventListener('close',()=>{if(!d.open){stopHold();d.replaceChildren();schedule()}});
 function snooze(){
  try{const t=new Date();t.setDate(t.getDate()+1);t.setHours(0,0,0,0);localStorage.setItem(reminder(),String(+t))}catch{}
  dismiss();schedule()
 }
 // Wait for the existing sync pipeline. The key prompt must never hold up a download.
 let requested190=false,awaiting190=false;
 const ready190=()=>navigator.onLine&&known&&!awaiting190&&!syncing&&!busy&&!again&&!conflictRow&&!recovering645&&!retryAt158&&
  (state.token??null)===(state.base??null);
 function schedule(){
  clearTimeout(timer);
  if(!valid()||d.open||!(mode==='pilot'||mode==='active'&&!device))return;
  // One wake-up for an explicit deferral. Other waits resume on sync, unlock or dialog close.
  let delay=300;
  if(!requested190&&!due()){
   try{delay=Number(localStorage.getItem(reminder()))-Date.now()}catch{return}
   if(!Number.isFinite(delay)||delay>2147483647)return
  }
  timer=setTimeout(offer,Math.max(0,delay))
 }
 function afterSync(confirmed=false){
  refresh190();
  if(!valid())return;
  if(confirmed&&mode==='pilot'){awaiting190=false;schedule()}
 }
 function offer(){
  if(d.open||running||!unlocked()||button.hidden||mode==='active'&&device)return;
  if(!requested190&&!due())return schedule();
  if(document.querySelector('dialog[open]')||mode==='pilot'&&!ready190())return;
  show()
 }
 function waitForSync190(){
  requested190=true;awaiting190=true;
  if(d.open)dismiss();
  if($('privacy26').open)$('privacy26').close();
  if(conflictRow){
   alert(T('Najpierw wybierz wersję danych w oknie „Konto i chmura”. Po synchronizacji wrócimy do zabezpieczania historii.|First choose a version in Account & cloud. We’ll return to setup after sync.|Спочатку виберіть версію в розділі «Обліковий запис і хмара». Після синхронізації повернемося до налаштування.'));
   if(unlocked()&&conflictRow)$('privacyAccount179').click();
   return
  }
  if(!navigator.onLine)return alert(T('Brak internetu. Po ponownym połączeniu i synchronizacji wrócimy do zabezpieczania historii.|You’re offline. Setup will resume after you reconnect and sync.|Немає мережі. Після підключення й синхронізації повернемося до налаштування.'));
  if(!syncing&&!busy&&!recovering645)schedule69(150);
  alert(T('Najpierw dokończymy synchronizację historii. Gdy będzie gotowa, zaproszenie pojawi się ponownie.|We’ll finish syncing your history first. The invitation will return when it’s ready.|Спочатку завершимо синхронізацію історії. Після цього запрошення з’явиться знову.'))
 }
 document.addEventListener('close',e=>{if(e.target!==d&&e.target instanceof HTMLDialogElement)schedule()},true);
 function deferButton(){
  const b=action(T('Odłóż do jutra · przytrzymaj 3 s|Defer until tomorrow · hold 3 s|Відкласти до завтра · тримайте 3 с'),()=>{},'defer182');
  const bar=add('progress','','holdBar182');bar.max=3000;bar.value=0;bar.setAttribute('aria-label',b.textContent);
  const start=()=>{if(held||!unlocked())return;holdStart=performance.now();held=setInterval(()=>{if(!unlocked()||!d.open)return stopHold();bar.value=performance.now()-holdStart;if(bar.value>=3000)snooze()},40)};
  b.onpointerdown=e=>{if(e.isPrimary&&e.button===0){b.setPointerCapture(e.pointerId);start()}};
  b.onpointermove=e=>{const r=b.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)stopHold()};
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=b.onblur=stopHold;
  b.onkeydown=e=>{if([' ','Enter'].includes(e.key)){e.preventDefault();if(!e.repeat)start()}};
  b.onkeyup=stopHold;b.oncontextmenu=e=>e.preventDefault();
  // Accessible two-step alternative for switch control and screen readers.
  b.onclick=e=>{if(e.detail===0&&!held&&!e.pointerType&&confirm(T('Odłożyć zabezpieczenie danych do jutra?|Defer protection until tomorrow?|Відкласти захист до завтра?')))snooze()}
 }
 const manage=T('Sprawdź lub wymień klucz|Check or replace key|Перевірити або замінити ключ');
 const replaceKey=T('Wymień klucz|Replace key|Замінити ключ');
 const offline=T('Połącz się z internetem. Lokalne zmiany czekają na synchronizację.|Connect to the internet. Local changes are waiting to sync.|Підключіться до інтернету. Локальні зміни чекають на синхронізацію.');
 const closeLabel=T('Zamknij|Close|Закрити');
 function manageKey(sid){
  add('h2',manage,'title182');
  add('p',T('Sprawdź zapisaną kopię klucza bez zmiany historii. Logowanie i PIN nie zastępują klucza. Szyfrowanie na urządzeniu ustawiasz osobno.|Test your saved key without changing history. Sign-in and PIN cannot replace the key. Device encryption is a separate setting.|Перевірте збережений ключ без зміни історії. Вхід і PIN не замінюють ключ. Шифрування на пристрої налаштовується окремо.'));
  const field=keyField(),msg=add('p','','msg182');msg.setAttribute('role','status');
  const check=action(T('Sprawdź klucz|Check key|Перевірити ключ'),async()=>{
   if(running||!unlocked()||sid!==session)return;
   const code=field.value;field.value='';
   if(!navigator.onLine){msg.textContent=offline;return}
   running=true;check.disabled=true;
   try{
    const row=await rpc('read'),key=await Vault182.unlock(scope,code,row.box);
    await decode(row,key);
    if(unlocked()&&sid===session)msg.textContent=T('Klucz otwiera bieżącą historię w chmurze.|The key opens your current cloud history.|Ключ відкриває поточну історію у хмарі.')
   }catch{msg.textContent=T('Nie potwierdzono klucza. Sprawdź kod i połączenie.|Key unconfirmed. Check the code and connection.|Ключ не підтверджено. Перевірте код і з’єднання.')}
   finally{running=false;check.disabled=false;if(valid())schedule69(100)}
  },'check183');
  add('p',T('Zgubiony klucz? Wymiana tworzy nowy klucz danych i kod odzyskiwania. Pozostałe urządzenia poproszą o nowy kod. Starsze kopie zachowują poprzednią ochronę.|Lost your key? Replacement creates a new data key and recovery code. Other devices will need the new code. Older copies retain their previous protection.|Втратили ключ? Заміна створить новий ключ даних і код відновлення. Інші пристрої запитають новий код. Попередні копії зберігають старий захист.'));
  action(replaceKey,()=>{
   if(running||sid!==session)return;
   if(!navigator.onLine){msg.textContent=offline;return}
   if(!known||busy||syncing||conflictRow||!state.token||state.token!==state.base){
    msg.textContent=T('Najpierw zakończ synchronizację i rozwiąż konflikty.|Finish syncing and resolve conflicts first.|Спершу завершіть синхронізацію й усуньте конфлікти.');return
   }
   show('rotate')
  },'rotate183');
  action(closeLabel,()=>{if(!running)dismiss()},'close183');
 }
 function keyField(){
  const field=add('input','','recovery182');field.type='password';field.autocomplete='off';field.maxLength=100;field.placeholder=T('Klucz odzyskiwania|Recovery key|Ключ відновлення');field.setAttribute('aria-label',field.placeholder);return field
 }
 // Only use a device key after successfully reading the persisted copy.
 async function keep189(row,key,ensure){
  ensure();await stored(key);ensure();
  const local=await stored();ensure();
  if(!local)throw Error('storage');
  await decode(row,local);ensure();
  device=local;invalidDevice=false
 }
 async function rotate(secret,guard){
  const ensure=session189();
  const snapshot=state,base=state.base,next=crypto.randomUUID();
  const check=()=>{guard();if(!base||!known||busy||syncing||conflictRow||state!==snapshot||state.token!==base||state.base!==base||!device)throw Error('pending')};
  check();
  const old=await rpc('read'),plain=(await decode(old)).payload;
  if(old.token!==base||!sameSync158(pack(snapshot),plain))throw Error('stale');
  const key=await Vault182.create(scope,secret),box=await Vault182.seal(scope,next,plain,key);
  const recovered=await trial(await Vault182.unlock(scope,secret,box));
  if(!sameSync158((await decode({token:next,box},recovered)).payload,plain))throw Error('verification');
  check();
  // Never resend an uncertain rotation. A fresh authenticated read resolves lost responses.
  try{await api.rpc('rotate183',{base_id:base,next_id:next,box})}catch{}
  ensure();const remote=await rpc('read');
  if(remote.token!==next||!sameSync158((await decode(remote,recovered)).payload,plain))throw Error('unconfirmed');
  if(!valid())throw Error('session');
  await keep189(remote,recovered,ensure);ensure();
  if(state===snapshot&&!busy)await acknowledge({...snapshot},next,plain)
 }
 function show(step=false){
  if(!unlocked()||running||button.hidden)return;
  if(mode==='pilot'&&!ready190())return waitForSync190();
  requested190=false;clearTimeout(timer);
  const sid=++session,missing=mode==='active'&&!device,rotating=step==='rotate'&&!missing;stopHold();d.replaceChildren();
  add('strong',T('WAŻNE · BEZPIECZEŃSTWO|IMPORTANT · SECURITY|ВАЖЛИВО · БЕЗПЕКА'));
  if(mode==='active'&&device&&!rotating){manageKey(sid);if(!d.open)d.showModal();d.scrollTop=0;return}
  add('h2',rotating?replaceKey:missing?restore:T('Zabezpiecz historię pracy|Protect your work history|Захистіть історію роботи'),'title182');
  if(!rotating)add('p',missing?T('Historia w chmurze jest zaszyfrowana. Wpisz zapisany klucz. Samo logowanie Google nie wystarczy. Do tego czasu zmiany pozostają lokalne.|Cloud history is encrypted. Enter your saved key. Google sign-in alone cannot unlock it. Until then changes stay local.|Історію в хмарі зашифровано. Введіть збережений ключ. Входу Google недостатньо. Зміни поки залишаються локальними.'):T('Po włączeniu E2EE telefon lub komputer zaszyfruje historię pracy, stawki, L4 i ustawienia przed wysłaniem. Odczyt i zapis będą automatyczne na tym urządzeniu. Przed aktywacją administrator bazy może odczytać dane.|E2EE encrypts work history, rates, sick leave and settings before upload. This device will read and save automatically. Until activation the database administrator can read the data.|E2EE шифрує історію, ставки, лікарняні й налаштування перед надсиланням. Цей пристрій читатиме та зберігатиме автоматично. До активації адміністратор бази може читати дані.'));
  add('p',T('Zapis lokalny, inne eksporty, Pets, metadane konta i powiadomienia są poza zakresem. Po utracie urządzeń i klucza odzyskanie danych może być niemożliwe. Nigdy nie wysyłaj klucza do Lumi.|Local storage, other exports, Pets, account metadata and notifications are separate. Losing all devices and the key can make recovery impossible. Never send the key to Lumi.|Локальні дані, інші експорти, Pets, метадані й сповіщення окремі. Без пристроїв і ключа відновлення може бути неможливим. Не надсилайте ключ у Lumi.'));
  if(!step&&!missing){
   add('p',T('Zaktualizuj aplikację i zsynchronizuj wszystkie urządzenia. Po aktywacji stare wersje nie zapiszą zmian w chmurze. Na nowym urządzeniu lub po wyczyszczeniu pamięci potrzebujesz klucza.|Update and sync every device. Older versions will no longer write to the cloud. A new device or cleared storage requires your key.|Оновіть і синхронізуйте всі пристрої. Старі версії більше не записуватимуть у хмару. На новому пристрої або після очищення потрібен ключ.'));
   action(setup,()=>show(true),'begin182').className='primary';deferButton()
  }else if(!globalThis.isSecureContext||!crypto.subtle){
   add('p',T('Wymagana bezpieczna przeglądarka z Web Crypto.|Secure browser with Web Crypto required.|Потрібен захищений браузер із Web Crypto.'));deferButton()
  }else{
   let secret=missing?'':Vault182.code();
   if(!missing){
    add('p',T('Zapisz ten klucz w menedżerze haseł lub na papierze. Nie udostępniaj go. Potem wpisz go ponownie z zapisanej kopii.|Save this key in a password manager or on paper. Keep it private. Then enter it again from your copy.|Збережіть ключ у менеджері паролів або на папері. Не передавайте його. Потім введіть зі збереженої копії.'));
    const output=add('code',secret,'key182');
    action(T('Klucz zapisany · sprawdź|Key saved · verify|Ключ збережено · перевірити'),e=>{output.remove();e.currentTarget.remove();field.hidden=go.hidden=false;field.focus()},'saved182')
   }
   const field=keyField();
   const msg=add('p','','msg182');msg.setAttribute('role','status');
   const go=action(rotating?replaceKey:missing?restore:T('Sprawdź i włącz E2EE|Verify and enable E2EE|Перевірити й увімкнути E2EE'),async()=>{
    if(running||!unlocked())return;
    if(!missing&&!rotating&&mode==='pilot'&&!ready190())return waitForSync190();
    const value=field.value;field.value='';
    if(!missing&&value.replace(/[\s-]/g,'').toUpperCase()!==secret.replaceAll('-','')){msg.textContent=T('Klucz nie pasuje.|Key does not match.|Ключ не збігається.');return}
    running=true;go.disabled=true;msg.textContent=T('Weryfikacja…|Verifying…|Перевірка…');
    const ensure=session189();
    const guard=()=>{ensure();if(sid!==session||!unlocked())throw Error('cancel')};
    try{
     if(syncing||busy||recovering645||(!missing&&conflictRow))throw Error('pending');
     if(missing){
      const row=await rpc('read'),key=await Vault182.unlock(scope,value,row.box);
      guard();const verified=await decode(row,await trial(key));guard();
      await keep189(row,key,ensure);ensure();
      // Recovery only unlocks the remote version. Never decide which side wins here.
      if(conflictRow)showConflict158(verified)
     }else if(rotating)await rotate(value,guard);else await migrate(value,guard);
     guard();secret='';renderStatus();dismiss();
     if(rotating)alert(T('Klucz wymieniony. Na pozostałych urządzeniach wpisz nowy kod.|Key replaced. Enter the new code on your other devices.|Ключ замінено. Введіть новий код на інших пристроях.'));try{localStorage.removeItem(reminder())}catch{}
    }catch(e){if(sid===session){go.disabled=rotating;msg.textContent=rotating?T('Wymiana niepotwierdzona. Zachowaj oba kody, zamknij okno i sprawdź klucz po synchronizacji.|Replacement unconfirmed. Keep both codes, close and check the key after syncing.|Заміну не підтверджено. Збережіть обидва коди й перевірте ключ після синхронізації.'):missing?T('Sprawdź klucz i połączenie. Nie zastąpiono lokalnych danych.|Check key and connection. Local data was not replaced.|Перевірте ключ і з’єднання. Локальні дані не замінено.'):T('Nie potwierdzono aktywacji. Sprawdź synchronizację i połączenie. Zachowaj klucz i sprawdź stan w Prywatności.|Activation unconfirmed. Check sync and connection. Keep the key and check Privacy.|Активацію не підтверджено. Перевірте синхронізацію і зв’язок. Збережіть ключ і перевірте статус.')}}finally{running=false;if(valid())schedule69(100)}
   },'confirm182');go.className='primary';field.hidden=go.hidden=!missing;
   if(!missing)action(T('Wstecz|Back|Назад'),()=>{if(!running){if(mode==='active')dismiss();else show(false)}},'back182');else deferButton()
  }
  if(!d.open)d.showModal();d.scrollTop=0
 }
 async function migrate(secret,guard){
  const ensure=session189();
  const snapshot=state,base=state.base??null,next=crypto.randomUUID();
  const check=()=>{guard();if(state!==snapshot||busy||syncing||conflictRow||!known||(state.base??null)!==base||(state.token??null)!==base)throw Error('pending')};
  check();
  const {data,error}=await api.from('mp25').select('token,payload').eq('owner',scope).maybeSingle();
  check();if(error||(data?.token??null)!==base)throw Error('stale');
  const plain=pack(snapshot);validate(plain);
  if(data&&!sameSync158(plain,data.payload))throw Error('different');
  const key=await Vault182.create(scope,secret),box=await Vault182.seal(scope,next,plain,key);
  check();await rpc('stage',base,next,box);
  const row=await rpc('verify',base,next),recovered=await Vault182.unlock(scope,secret,row.box);
  if(row.token!==next||!sameSync158((await decode(row,await trial(recovered))).payload,plain))throw Error('verification');
  check();
  // A dropped reply is ambiguous. Never retry commit or accept another revision.
  let confirmed=false;
  try{confirmed=(await rpc('commit',base,next)).token===next}catch{}
  ensure();
  if(!confirmed){
   const observed=await rpc('status');ensure();
   if(observed.mode!=='active'||observed.token!==next)throw Error('unconfirmed')
  }
  mode='active';invalidDevice=true;device=null;renderStatus();
  const remote=await rpc('read');ensure();
  if(remote.token!==next||!sameSync158((await decode(remote,recovered)).payload,plain))throw Error('readback');
  await keep189(remote,recovered,ensure);ensure();renderStatus();
  if(state===snapshot&&!busy&&snapshot.token)await acknowledge({...snapshot},next,plain)
 }
 d.oncancel=e=>e.preventDefault();button.onclick=()=>show();
 function hide(){if(d.open){dismiss();schedule()}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else offer()});
 window.addEventListener('pagehide',hide);
 let guarded190=document.body.classList.contains('guarded');
 new MutationObserver(()=>{
  const wasGuarded=guarded190;guarded190=document.body.classList.contains('guarded');
  if(d.open&&!unlocked())hide();
  else if(wasGuarded&&!guarded190)schedule()
 }).observe(document.body,{attributes:true,attributeFilter:['class']});
 async function start(){
  if(!ownerId)return;
  if(scope&&scope!==ownerId)endSession();
  if(!scope)awaiting190=!known;
  scope=ownerId;button.disabled=false;const ensure=session189();renderStatus();
  try{
   if(navigator.onLine)await status();
   else if(!invalidDevice){const local=await stored();ensure();if(local){mode='active';device=local;renderStatus()}}
  }catch{}
  await window.Intro13?.ready;
  try{ensure();offer()}catch{}
 }
 function endSession(){
  requested190=awaiting190=false;epoch189++;checking=null;clear188();
  scope='';device=null;invalidDevice=false;mode='unknown';clearTimeout(timer);dismiss();
  button.hidden=true;button.disabled=true
 }
 return Object.freeze({start,read,write,afterSync,endSession,get active(){return mode==='active'},get locked(){return mode==='active'&&!device},get running(){return running},get mode(){return mode}})
})();
