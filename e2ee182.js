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
 // Verification is bound to the exact local revision and cloud version of this account.
 // It is never required for existing device access, recovery or rotation.
 let backupReturn193=null,pending193=false;
 function verified193(){
  return !!(toolsReady&&!busy&&!recovering645&&Number.isSafeInteger(state.rev)&&state.rev>=0&&
   settings.checkedRev188===state.rev&&settings.checkedToken193===(state.token??null)&&
   Number.isFinite(settings.checkedAt188)&&settings.checkedAt188>0)
 }
 const copyFirst193=T('Najpierw pobierz szyfrowaną kopię danych i sprawdź zapisany plik. Jeśli już go masz, wystarczy go sprawdzić.|First download an encrypted backup and check the saved file. If you have it, just check it.|Спочатку завантажте зашифровану копію даних і перевірте збережений файл. Якщо він уже є, просто перевірте його.');
 const expired193=T('Dane się zmieniły. Pobierz i sprawdź nową szyfrowaną kopię.|Your data changed. Download and check a new encrypted backup.|Дані змінилися. Завантажте й перевірте нову зашифровану копію.');
 const backToSetup193=T('Wróć do zabezpieczania danych|Back to setup|Назад до захисту даних');
 const pendingText193=T('Zachowaj klucz. Po odzyskaniu połączenia automatycznie sprawdzimy, czy szyfrowanie jest włączone.|Keep your key. We will automatically check whether encryption is on when you reconnect.|Збережіть ключ. Після відновлення зв’язку ми автоматично перевіримо, чи ввімкнено шифрування.');
 const pause194=T('Włączanie szyfrowania zostało wstrzymane. Twoje dane pozostają bez zmian.|Activation is paused. Your data is unchanged.|Увімкнення шифрування призупинено. Ваші дані без змін.');
 function stopSetup194(){
  const keyShown=!!($('key182')||$('recovery182')||$('pending193'));
  dismiss();
  if(unlocked())alert(pause194+(keyShown?' '+T('Klucz z tej próby nie jest aktywny.|The key from this attempt is not active.|Ключ цієї спроби не активний.'):''))
 }
 function backupChecked(){
  refresh190();
  if(mode!=='pilot'||!backupReturn193||!files.open||!verified193())return;
  guide.textContent=T('Kopia jest zgodna. Możesz wrócić i zapisać klucz odzyskiwania.|Backup verified. You can go back and save your recovery key.|Копію перевірено. Поверніться та збережіть ключ відновлення.');
  back.classList.add('primary');back.scrollIntoView({block:'nearest'})
 }
 function openBackup193(){
  if(!valid()||!unlocked()||mode!=='pilot'||!toolsReady)return;
  backupReturn193={epoch:epoch189,account:scope,handle:db};
  return190=null;dismiss();if(privacy.open)privacy.close();
  guide.textContent=settings.checkedAt188?expired193:copyFirst193;
  guide.hidden=false;back.hidden=false;back.textContent=backToSetup193;
  $('status187').after(back);panel('safe');guide.scrollIntoView({block:'nearest'})
 }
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
  const handoff=backupReturn193;backupReturn193=null;
  back.classList.remove('primary');back.textContent=T('Wróć do wyniku|Back to results|Повернутися до результату');
  if(handoff&&handoff.epoch===epoch189&&handoff.account===scope&&handoff.handle===db&&valid()&&mode==='pilot'){
   requested190=true;schedule();return
  }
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
  const waiting=!ready190();
  const synced=!local&&!waiting;
  const checked=verified193();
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
    !checked&&settings.checkedAt188?expired193:!checked?T('Sprawdź plik kopii. Twoje wpisy pozostaną bez zmian.|Check your backup file. Your entries will stay unchanged.|Перевірте файл копії. Ваші записи залишаться без змін.'):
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
 // Test the same round trip for manual readiness and first activation.
 // The scratch key and synthetic payload never leave this browser.
 async function probeDevice195(live){
  const tag=crypto.randomUUID(),code=Vault182.code(),token=crypto.randomUUID();
  const temp=await Vault182.create(tag,code),box=await Vault182.seal(tag,token,{tag},temp);
  const key=await Vault182.unlock(tag,code,box);
  if(!live())return false;
  const recovered=await trial(key);
  return recovered.key.extractable===false&&(await Vault182.open(tag,{token,box},recovered)).tag===tag
 }
 test.onclick=async()=>{
  if(!db||!toolsReady||running||exiting||stopped||test.disabled||document.body.classList.contains('guarded'))return;
  clear188();const id=checkId,account=ownerId,handle=db;
  test.disabled=true;test.textContent=T('Sprawdzam…|Checking…|Перевірка…');
  let ok=false;
  try{
   ok=await probeDevice195(()=>id===checkId&&handle===db&&account===ownerId);
  }catch{}finally{if(id===checkId)test.disabled=false}
  if(id!==checkId)return;
  if(account!==ownerId||handle!==db||document.hidden||exiting||stopped||document.body.classList.contains('guarded'))return clear188();
  sample190={account,handle,ok};refresh190()
 };
 function renderStatus(){
  locked191();
  if(!ownerId)return;
  prep.hidden=mode==='active'||pending193;
  const active=mode==='active',missing=active&&!device,needs=mode==='pilot'||missing;
  disclosure.textContent=active?T('E2EE obejmuje aktualną historię pracy i ustawienia synchronizowane przez to konto. Supabase obsługuje konto, e-mail i metadane. Starsze kopie mogą nadal zawierać dane jawne.|E2EE covers current work history and settings synced by this account. Supabase handles the account, email and metadata. Older backups may still contain readable data.|E2EE охоплює поточну історію роботи й налаштування цього акаунта. Supabase обробляє акаунт, пошту та метадані. Попередні копії можуть містити відкриті дані.'):original;
  if(active)backupNote.textContent=T('Hasło pliku jest niezależne od klucza odzyskiwania E2EE. Zwykła kopia JSON pozostaje jawna.|The file password is separate from the E2EE recovery key. Standard JSON remains readable.|Пароль файлу відрізняється від ключа відновлення E2EE. Звичайний JSON залишається відкритим.');
  $('privacyBtn').classList.toggle('required182',needs);
  button.hidden=!needs&&!active;button.textContent=missing?restore:active?manage:setup;
  if(pending193){
   button.hidden=true;statusNode.textContent=T('Sprawdzamy stan szyfrowania|Checking encryption status|Перевіряємо стан шифрування');
   note.textContent=pendingText193;return
  }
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
   const previous=mode;mode=r.mode;
   pending193=false;
   renderStatus();
   // Explain withdrawal only after the server confirms the old, unencrypted mode.
   // A network error or a completed activation must not invalidate a saved key.
   const paused=previous==='pilot'&&mode==='legacy';
   if(previous==='pilot'&&mode!=='pilot'){
    requested190=awaiting190=false;
    if(backupReturn193&&files.open){
     backupReturn193=null;
     guide.textContent=paused?pause194:T('Szyfrowanie jest już włączone.|Encryption is already on.|Шифрування вже ввімкнено.');
     back.classList.remove('primary');back.textContent=closeLabel
    }
   }
   if(paused&&!running&&d.open)stopSetup194();
   else if(!running&&d.open&&($('pending193')||previous==='pilot'&&mode!=='pilot')){
    dismiss();
    if(mode==='active'&&!device&&unlocked())show()
   }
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
 function dismiss(preserve=false){stopHold();wipe191();if(!preserve)forgetPaused191();session++;if(d.open)d.close();d.replaceChildren()}
 d.addEventListener('close',()=>{if(!d.open){stopHold();wipe191();if(!pending191?.paused)forgetPaused191();d.replaceChildren();schedule()}});
 function snooze(){
  try{const t=new Date();t.setDate(t.getDate()+1);t.setHours(0,0,0,0);localStorage.setItem(reminder(),String(+t))}catch{}
  dismiss();schedule()
 }
 // Wait for the existing sync pipeline. The key prompt must never hold up a download.
 let requested190=false,awaiting190=false;
 const ready190=()=>!pending193&&navigator.onLine&&known&&!awaiting190&&!syncing&&!busy&&!again&&!conflictRow&&!recovering645&&!retryAt158&&
  (state.token??null)===(state.base??null);
 function schedule(){
  clearTimeout(timer);
  if(pending191?.paused){timer=setTimeout(offer,300);return}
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
  if(confirmed||conflictRow||retryAt158||!navigator.onLine)fetching191=false;
  const confirmedPilot=confirmed&&valid()&&mode==='pilot';
  if(confirmedPilot)awaiting190=false;
  locked191();resume191();
  refresh190();
  if(confirmedPilot)schedule()
 }
 function offer(){
  if(resume191())return;
  if(d.open||running||!unlocked()||button.hidden||mode==='active'&&device)return;
  if(!requested190&&!due())return schedule();
  if(document.querySelector('dialog[open]')||mode==='pilot'&&!ready190())return;
  show()
 }
 function waitForSync190(){
  requested190=true;awaiting190=true;
  if(d.open)hide();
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
  const start=()=>{if(held||running||!unlocked())return;holdStart=performance.now();held=setInterval(()=>{if(!unlocked()||!d.open)return stopHold();bar.value=performance.now()-holdStart;if(bar.value>=3000)snooze()},40)};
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
 function manageKey(sid,checked=false){
  add('h2',manage,'title182');
  add('p',T('Sprawdź zapisaną kopię klucza bez zmiany historii. Logowanie i PIN nie zastępują klucza. Szyfrowanie na urządzeniu ustawiasz osobno.|Test your saved key without changing history. Sign-in and PIN cannot replace the key. Device encryption is a separate setting.|Перевірте збережений ключ без зміни історії. Вхід і PIN не замінюють ключ. Шифрування на пристрої налаштовується окремо.'));
  const field=keyField(),msg=add('p','','msg182');msg.setAttribute('role','status');
  paste191(field,msg,sid);
  add('p',T('Możesz przejść do menedżera haseł. Wróć do tej karty w ciągu 2 minut.|You can open your password manager. Return to this tab within 2 minutes.|Можна відкрити менеджер паролів. Поверніться до цієї вкладки протягом 2 хвилин.'));
  const verifiedText=T('Klucz otwiera bieżącą historię w chmurze.|The key opens your current cloud history.|Ключ відкриває поточну історію у хмарі.');
  if(checked)msg.textContent=verifiedText;
  verifiedResult191=()=>msg.textContent===verifiedText&&!field.value;
  async function verify(copy){
   if(running||!unlocked()||sid!==session)return;
   const code=field.value;field.value='';
   if(!navigator.onLine){msg.textContent=offline;return}
   running=true;check.disabled=saveCopy.disabled=true;
   msg.textContent='';sealCheck191=()=>sealInput191(code);
   try{
    const row=await rpc('read'),key=await Vault182.unlock(scope,code,row.box);
    await decode(row,key);
    if(!unlocked()||sid!==session)return;
    if(copy){
     wipe191();d.replaceChildren();
     saveScreen191(++session,false,normalize191(code).match(/.{8}/g).join('-'));
     d.scrollTop=0;$('title182').focus({preventScroll:true});return
    }
    msg.textContent=verifiedText
   }catch{msg.textContent=T('Nie potwierdzono klucza. Sprawdź kod i połączenie.|Key unconfirmed. Check the code and connection.|Ключ не підтверджено. Перевірте код і з’єднання.')}
   finally{
    sealCheck191=null;running=false;check.disabled=saveCopy.disabled=false;
    if(valid()){if(pending191?.existingView)schedule();schedule69(100)}
   }
  }
  const check=action(T('Sprawdź klucz|Check key|Перевірити ключ'),()=>verify(false),'check183');
  const saveCopy=action(T('Sprawdź i zapisz kopię klucza|Verify and save a copy of the key|Перевірити й зберегти копію ключа'),()=>verify(true),'saveCopy191');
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
 // New keys use only a verifier after handoff. Existing keys can resume briefly
 // in the same live tab. No saved draft, automatic paste or server operation.
 let pending191=null,clearSecret191=null,showLocal191=false,fetching191=false;
 const normalize191=s=>s.replace(/[\s-]/g,'').toUpperCase();
 async function proof191(code){
  const bytes=new TextEncoder().encode(normalize191(code));
  try{return new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))}finally{bytes.fill(0)}
 }
 let sealCopy191=null,sealCheck191=null,verifiedResult191=null;
 // Use a fresh, memory-only Web Crypto key for each switch. The small buffer
 // and the CryptoKey are discarded together. This does not protect against
 // a compromised browser or script running inside this page.
 async function sealInput191(value){
  if(!value)return null;
  const bytes=new TextEncoder().encode(value);value='';
  try{
   const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
   const params={name:'AES-GCM',iv:crypto.getRandomValues(new Uint8Array(12))};
   return {key,params,box:await crypto.subtle.encrypt(params,key,bytes)}
  }catch{return null}finally{bytes.fill(0)}
 }
 function pauseActive191(){
  const input=$('recovery182');
  if(mode!=='active'||!valid()||pending191||(running&&!sealCheck191)||(!input&&!sealCopy191))return;
  const epoch=epoch189,connection=db,account=scope,wrap=device?.wrap,privacyOpen=privacy.open;
  const started=Date.now(),scroll=d.scrollTop;
  const copy=!!sealCopy191,guide=copy&&!$('guide191').hidden;
  const platform=copy?d.querySelector('.mode.active')?.dataset.platform:null;
  const paused={paused:true,existingView:true,copy,guide,platform,scroll,
   live:()=>valid()&&epoch189===epoch&&db===connection&&scope===account&&
    mode==='active'&&device?.wrap===wrap&&(!privacyOpen||privacy.open),
   fresh:()=>Date.now()>=started&&Date.now()-started<120000,
   checked:!!verifiedResult191?.(),
   sealed:copy?sealCopy191():sealCheck191?sealCheck191():sealInput191(input.value)};
  paused.expire=setTimeout(()=>{paused.sealed=null},120000);
  pending191=paused
 }
 function forgetPaused191(){
  if(pending191?.existingView){
   clearTimeout(pending191.expire);pending191.sealed=null
  }
  pending191=null
 }
 async function restoreActive191(p){
  if(p.resuming)return;
  p.resuming=true;
  const sid=session;
  const current=()=>pending191===p&&sid===session&&p.live()&&unlocked()&&!running&&!d.open&&
    !document.querySelector('dialog[open]:not(#privacy26)');
  let raw;
  try{
   if(p.fresh()&&p.sealed){
    const sealed=await p.sealed;
    if(current()&&sealed&&p.fresh())raw=new Uint8Array(await crypto.subtle.decrypt(sealed.params,sealed.key,sealed.box))
   }
  }catch{}finally{p.resuming=false}
  try{
   if(!current())return;
   const fresh=p.fresh()&&!!p.sealed;
   const value=fresh&&raw?new TextDecoder().decode(raw):'';
   forgetPaused191();
   show(false,null,{...p,value,expired:!fresh||p.copy&&!value})
  }finally{raw?.fill(0)}
 }
 function wipe191(){
  sealCopy191=sealCheck191=verifiedResult191=null;
  if(clearSecret191)clearSecret191();clearSecret191=null;
  const entry=$('recovery182');if(entry)entry.value='';
 }
 function resume191(){
  const p=pending191;
  if(!p||!p.paused||!unlocked()||running||d.open||document.querySelector('dialog[open]:not(#privacy26)'))return false;
  if(!p.live()){forgetPaused191();return false}
  if(p.existingView){restoreActive191(p);return true}
  if(!p.rotate&&!ready190())return true;
  show(p.rotate?'rotate':true,p);return true
 }
 function node191(parent,tag,txt='',cls=''){
  const n=document.createElement(tag);if(cls)n.className=cls;
  if(txt)n.textContent=txt;parent.append(n);return n
 }
 function btn191(parent,txt,id,cls,fn){
  const b=node191(parent,'button',txt,cls);b.type='button';if(id)b.id=id;b.onclick=fn;return b
 }
 function icon191(name){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
  const shapes={
   shield:'M12 2.3C9.4 4.3 6.2 5.5 3.7 5.8v5c0 5 3.3 9 8.3 11 5-2 8.3-6 8.3-11v-5C17.8 5.5 14.6 4.3 12 2.3z M8.6 11.6l2.4 2.5 4.7-5',
   key:'M14.4 14.5A6.2 6.2 0 1 0 9.5 9.6L2 17v5h5v-3h3v-2z M16.8 6.2a.9.9 0 1 0 .1 0Z',
   lock:'M4 13q0-3 3-3h10q3 0 3 3v6q0 3-3 3H7q-3 0-3-3z M7.2 10V7a4.8 4.8 0 0 1 9.6 0v3M12 15v2',
   eye:'M2 12s3.2-7 10-7 10 7 10 7-3.2 7-10 7S2 12 2 12Z M9 12a3 3 0 1 0 6 0 3 3 0 0 0-6 0',
   copy:'M8 11q0-3 3-3h7q3 0 3 3v7q0 3-3 3h-7q-3 0-3-3z M15.7 5V4.7A2.7 2.7 0 0 0 13 2H5.4A3.4 3.4 0 0 0 2 5.4V13a2.7 2.7 0 0 0 2.7 2.7H5',
   down:'M12 2.5v13m-5-5 5 5 5-5M3 16v2a3 3 0 0 0 3 3h12a3 3 0 0 0 3-3v-2',
   next:'M9 6l6 6-6 6',back:'M5 12h14M11 5l-7 7 7 7',
   ios:'M6 5q0-3 3-3h6q3 0 3 3v14q0 3-3 3H9q-3 0-3-3z M10.5 18.5h3',
   android:'M2 18c.6-5.9 4.9-10 10-10s9.4 4.1 10 10zM7 9 4.8 5m12.2 4 2.2-4 M8 13.5h.2M16 13.5h.2',
   desktop:'M2 5q0-2 2-2h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2z M12 17v4M7 21h10',check:'M4 12l5 5 11-11'
  };
  for(const [k,v] of Object.entries({width:22,height:22,viewBox:'0 0 24 24',fill:'none',stroke:'currentColor','stroke-width':1.85,'stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))svg.setAttribute(k,v);
  p.setAttribute('d',shapes[name]);svg.append(p);return svg
 }
 const secured191=node191($('syncLabel').parentNode,'section');secured191.hidden=true;secured191.id='locked191';
 $('syncLabel').after(secured191);
 const title191=node191(secured191,'h2'),note191=node191(secured191,'p');
 title191.setAttribute('aria-live','polite');
 const open191=btn191(secured191,restore,'unlock191','primary',()=>openRecovery191());
 const local191=btn191(secured191,T('Pokaż dane lokalne|Show local data|Показати локальні дані'),'local191','',()=>{showLocal191=true;locked191()});
 function locked191(){
  const missing=valid()&&mode==='active'&&!device;
  if(!missing)showLocal191=false;
  const waiting=!!(valid()&&fetching191&&!known&&!conflictRow&&navigator.onLine);
  const hideData=!!((missing||waiting)&&!showLocal191);
  secured191.hidden=!hideData;document.body.classList.toggle('locked191',hideData);
  if(!hideData)return;
  title191.textContent=missing?T('Dane zabezpieczone|Your data is protected|Дані захищено'):T('Pobieram historię…|Loading your history…|Завантажую історію…');
  note191.textContent=missing?T('Wpisz klucz odzyskiwania, aby zobaczyć historię z chmury. Bez klucza zmiany zostają na tym urządzeniu.|Enter your recovery key to see your cloud history. Without it, changes stay on this device.|Введіть ключ відновлення для перегляду історії з хмари. Без ключа зміни залишаться на цьому пристрої.'):'';
  open191.hidden=!missing;local191.hidden=!missing
 }
 function openRecovery191(){
  if(!unlocked()||mode!=='active'||device||button.hidden)return false;
  if(!d.open&&!running)show();return true
 }
 function paste191(field,msg,sid){
  field.spellcheck=false;field.setAttribute('autocapitalize','off');field.setAttribute('autocorrect','off');
  const manual=T('Przytrzymaj pole i wybierz „Wklej” lub użyj skrótu wklejania.|Press and hold the field and select Paste, or use your paste shortcut.|Утримуйте поле й виберіть «Вставити» або скористайтеся клавіатурою.');
  const b=action(T('Wklej klucz|Paste key|Вставити ключ'),async()=>{
   if(!unlocked()||sid!==session||running)return;
   const before=field.value;
   try{
    const code=await navigator.clipboard.readText();
    if(sid!==session||!unlocked()||!field.isConnected||running||before!==field.value)return;
    const clean=normalize191(code);
    if(!/^[A-F0-9]{64}$/.test(clean)){msg.textContent=T('W schowku nie ma klucza Fajranto.|No Fajranto key in the clipboard.|У буфері немає ключа Fajranto.');return}
    field.value=clean;msg.textContent=T('Klucz wklejony.|Key pasted.|Ключ вставлено.')
   }catch{if(sid===session&&unlocked()){field.focus();msg.textContent=manual}}
  },'paste191');
  b.className='paste191';field.after(b);
  field.addEventListener('input',()=>{if(!running)msg.textContent=''})
 }
 function saveScreen191(sid,rotating,verified='',resume=null){
  const existing=!!verified;
  let secret=verified||Vault182.code();verified='';
  const proof=existing?null:proof191(secret).catch(()=>null),expires=Date.now()+600000,epoch=epoch189;
  const draft={proof,rotate:rotating,paused:false,live:()=>epoch===epoch189&&valid()&&Date.now()<expires&&
    (rotating?mode==='active'&&!!device:mode==='pilot')};
  pending191=existing?null:draft;
  const live=()=>sid===session&&d.open&&unlocked()&&!running&&(existing?mode==='active'&&!!device:draft===pending191)&&!!secret;
  d.classList.add('save191');
  const start=add('div','','start191'),guide=add('div','','guide191');guide.hidden=true;
  const status=add('p','','msg182');status.setAttribute('role','status');
  function heading(parent,icon,title,sub,id){
   const intro=node191(parent,'div','','intro');
   node191(intro,'div','','emblem').append(icon191(icon));
   node191(intro,'div',existing?T('Klucz sprawdzony|Key verified|Ключ перевірено'):T('Krok 1 z 2|Step 1 of 2|Крок 1 з 2'),'tag');
   const h=node191(parent,'h2',title,'name');h.id=id;h.tabIndex=-1;
   node191(parent,'div',sub,'lead')
  }
  heading(start,'shield',existing?T('Zachowaj kopię klucza|Keep a copy of your key|Збережіть копію ключа'):rotating?T('Zachowaj nowy klucz|Save your new key|Збережіть новий ключ'):T('Zabezpiecz swoje dane|Protect your data|Захистіть свої дані'),
   existing?T('To Twój obecny klucz. Zapisanie kopii nie zmienia klucza ani historii pracy.|This is your current key. Saving a copy leaves the key and work history unchanged.|Це ваш поточний ключ. Збереження копії не змінить ключ та історію роботи.'):rotating?T('Zachowaj też poprzedni klucz do czasu potwierdzenia wymiany.|Keep your old key too until replacement is confirmed.|Збережіть і попередній ключ до підтвердження заміни.'):
   T('Ten klucz pozwoli Ci odzyskać historię pracy na nowym urządzeniu.|Use this key to recover your work history on a new device.|Цей ключ допоможе відновити історію роботи на новому пристрої.'),'title182');
  const box=node191(start,'div','','secret'),row=node191(box,'div','','keyrow');
  node191(row,'b',T('Klucz odzyskiwania|Recovery key|Ключ відновлення'));
  const reveal=btn191(row,'','reveal191','reveal',()=>{if(live())mask(!output.hidden)});
  const dots=node191(box,'div','','mask');dots.setAttribute('aria-hidden','true');
  for(let i=0;i<3;i++){if(i)node191(dots,'span','–');const group=node191(dots,'span','','dots');for(let j=0;j<8;j++)node191(group,'i')}
  const output=node191(box,'code');output.id='key182';
  function mask(hide){
   output.textContent=hide?'':secret;output.hidden=hide;dots.hidden=!hide;
   reveal.replaceChildren(icon191('eye'),hide?T('Pokaż|Show|Показати'):T('Ukryj|Hide|Сховати'));
   reveal.setAttribute('aria-pressed',String(!hide))
  }
  if(existing)sealCopy191=()=>sealInput191(secret);
  mask(true);clearSecret191=()=>{secret='';output.textContent='';output.hidden=true};
  function switchPage(open){
   mask(true);status.textContent='';start.hidden=open;guide.hidden=!open;
   const title=open?'guideTitle191':'title182';d.setAttribute('aria-labelledby',title);
   d.scrollTop=0;$(title).focus({preventScroll:true})
  }
  function tell(txt){
   if(!live())return;status.textContent=txt;status.scrollIntoView({block:'nearest'})
  }
  async function copy(){
   if(!live())return;
   try{
    await navigator.clipboard.writeText(secret);
    tell(T('Skopiowano. Wklej klucz do menedżera haseł i sprawdź zapisany wpis.|Copied. Paste into your password manager and check the saved entry.|Скопійовано. Вставте ключ у менеджер паролів і перевірте запис.'))
   }catch{
    if(!live())return;
    if(start.hidden)switchPage(false);
    tell(T('Schowek niedostępny. Wybierz „Pokaż” i skopiuj klucz ręcznie.|Clipboard unavailable. Select Show and copy the key manually.|Буфер недоступний. Виберіть «Показати» та скопіюйте ключ вручну.'))
   }
  }
  function download(){
   if(!live()||!confirm(T('Plik będzie zawierał jawny klucz. Każdy, kto go otworzy, zobaczy klucz. Zapisz plik w bezpiecznym miejscu poza tym urządzeniem. Pobrać plik?|Anyone who opens this plain text file can read the key. Keep it somewhere secure outside this device. Download it?|Кожен, хто відкриє цей текстовий файл, побачить ключ. Збережіть файл у безпечному місці поза цим пристроєм. Завантажити?'))||!live())return;
   try{
    const url=URL.createObjectURL(new Blob([secret+'\n'],{type:'text/plain;charset=utf-8'}));
    const a=document.createElement('a');a.href=url;a.download='Fajranto-'+T('klucz|key|ключ')+'-'+new Date().toISOString().slice(0,10)+'.txt';
    try{a.click()}finally{a.removeAttribute('href');setTimeout(()=>URL.revokeObjectURL(url),30000)}
    tell(T('Sprawdź, czy plik został zapisany i zawiera klucz.|Check that the file was saved and contains the key.|Перевірте, чи файл збережено і чи містить він ключ.'))
   }catch{tell(T('Nie udało się pobrać pliku. Użyj kopiowania.|Download failed. Try copying the key.|Не вдалося завантажити файл. Скопіюйте ключ.'))}
  }
  btn191(start,T('Zapisz w menedżerze haseł|Save in password manager|Зберегти в менеджері паролів'),'manager191','orange',()=>switchPage(true)).prepend(icon191('key'));
  const pair=node191(start,'div','','pair');
  btn191(pair,T('Kopiuj klucz|Copy key|Копіювати ключ'),'copy191','',copy).prepend(icon191('copy'));
  btn191(pair,T('Zapisz do pliku|Save to file|Зберегти у файл'),'download191','',download).prepend(icon191('down'));
  const info=node191(start,'div','','info');info.append(icon191('lock'));
  node191(info,'span',T('Tylko Ty masz ten klucz. Fajranto nie może go odzyskać za Ciebie.|Only you have this key. Fajranto cannot recover it for you.|Цей ключ є лише у вас. Fajranto не зможе його відновити.'));
  if(!existing)btn191(start,T('Sprawdź zapisany klucz|Verify saved key|Перевірити збережений ключ'),'saved182','go',()=>{
   if(live())show(rotating?'rotate':true,draft)
  }).append(icon191('next'));
  heading(guide,'key',T('Zapisz klucz|Save your key|Збережіть ключ'),
   T('Wybierz urządzenie. Zapisz klucz osobno, bez zastępowania hasła do konta.|Choose a device. Save the key separately without replacing your sign-in password.|Виберіть пристрій. Збережіть ключ окремо, не замінюючи пароль облікового запису.'),'guideTitle191');
  const platforms={
   ios:[T('iPhone lub iPad|iPhone or iPad|iPhone або iPad'),T('Hasła Apple|Apple Passwords|Паролі Apple'),T('W aplikacji Hasła wybierz Wszystkie i stuknij +.|In Passwords, open All and tap +.|У програмі «Паролі» виберіть «Усі» та торкніться +.')],
   android:['Android',T('Menedżer haseł Google|Google Password Manager|Менеджер паролів Google'),T('W Menedżerze haseł Google wybierz „Dodaj hasło”.|Choose Add password in Google Password Manager.|Виберіть «Додати пароль» у Менеджері паролів Google.')],
   desktop:[T('Komputer|Computer|Комп’ютер'),T('Menedżer haseł w przeglądarce|Browser password manager|Менеджер паролів браузера'),T('Otwórz menedżer haseł w przeglądarce i dodaj nowy wpis.|Open the browser password manager and add a new entry.|Відкрийте менеджер паролів браузера та додайте новий запис.')]
  };
  const ua=navigator.userAgent||'';
  const platform=/android/i.test(ua)?'android':(/iPad|iPhone|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'ios':'desktop';
  const holder=node191(guide,'div');
  function select(kind,focus){
   holder.replaceChildren();
   for(const [id,[name,app,how]] of Object.entries(platforms)){
    const selected=id===kind,outer=selected?node191(holder,'div','','guide'):holder;
    const b=btn191(outer,'','','mode'+(selected?' active':''),()=>{if(!selected)select(id,true)});
    b.dataset.platform=id;b.setAttribute('aria-expanded',String(selected));b.append(icon191(id));
    const label=node191(b,'div');node191(label,'b',name);node191(label,'span',app);
    b.append(icon191(selected?'check':'next'));
    if(!selected)continue;
    const list=node191(outer,'div','','steps');
    [T('Wybierz „Skopiuj klucz”.|Select Copy key.|Виберіть «Скопіювати ключ».'),how,
     T('Użyj adresu tej strony i nazwy „Fajranto – odzyskiwanie”. Wklej klucz jako hasło. Zapisz i wróć do tej karty.|Use this site and the name “Fajranto – recovery”. Paste the key as the password, save and return to this tab.|Вкажіть цей сайт і назву «Fajranto – відновлення». Вставте ключ як пароль, збережіть і поверніться до цієї вкладки.')
    ].forEach((line,i)=>{const item=node191(list,'div');node191(item,'i',String(i+1));node191(item,'span',line)});
   }
   if(focus)holder.querySelector('.active').focus()
  }
  select(resume?.platform||platform,false);
  if(resume?.guide)switchPage(true);
  // Only an explicit user action can hand the key to a browser password manager.
  // A separate unique account label avoids updating a login or an older recovery key.
  if(window.top===window&&typeof window.PasswordCredential==='function'&&typeof navigator.credentials?.store==='function'){
   const label='Fajranto '+T('odzyskiwanie|recovery|відновлення')+' '+crypto.randomUUID().slice(0,8);
   const store=btn191(guide,T('Spróbuj zapisać przez przeglądarkę|Try saving with your browser|Спробувати зберегти через браузер'),'store191','',async()=>{
    if(!live()||!confirm(T('Przekazać klucz do menedżera haseł? Może on synchronizować wpis na innych urządzeniach. Sprawdź później osobny wpis|Give the key to your password manager? It may sync the entry to other devices. Afterwards check the separate entry|Передати ключ менеджеру паролів? Він може синхронізувати запис на інших пристроях. Потім перевірте окремий запис')+' „'+label+'”.')||!live())return;
    store.disabled=true;
    try{
     await navigator.credentials.store(new PasswordCredential({id:label,name:label,password:secret}));
     tell(T('Sprawdź w menedżerze, czy klucz jest zapisany jako|Check your manager for the saved key named|Перевірте в менеджері запис')+' „'+label+'”.')
    }catch{tell(T('Zapis niepotwierdzony. Skopiuj klucz i dodaj go ręcznie.|Save unconfirmed. Copy the key and add it manually.|Збереження не підтверджено. Скопіюйте й додайте ключ вручну.'))}
    finally{store.disabled=false}
   })
  }
  btn191(guide,T('Skopiuj klucz|Copy key|Скопіювати ключ'),'copyGuide191','orange',copy).prepend(icon191('copy'));
  btn191(guide,T('Wróć do klucza|Back to key|Назад до ключа'),'managerBack191','go',()=>switchPage(false)).prepend(icon191('back'));
  action(existing?closeLabel:T('Anuluj|Cancel|Скасувати'),()=>{if(!running){if(rotating||existing)dismiss();else show(false)}},'back182')
 }
 // Only first setup goes through this check. Resuming a key screen, recovery
 // and rotation must keep their existing sessions and never issue a second key.
 async function begin195(sid,go,msg){
  const epoch=epoch189,handle=db;
  const live=()=>sid===session&&epoch===epoch189&&db===handle&&d.open&&unlocked()&&mode==='pilot'&&!running;
  if(!live()||go.disabled)return;
  if(!ready190())return waitForSync190();
  if(!verified193())return openBackup193();
  go.disabled=true;
  go.textContent=T('Sprawdzam…|Checking…|Перевірка…');
  let deviceOK=false;
  try{
   deviceOK=await probeDevice195(live);
   if(!live())return;
   if(!deviceOK)throw Error('device');
   // Do not reuse a status request started before the user tapped Continue.
   if(checking)await checking;
   if(!live())return;
   const reply=await status();
   if(!live()||reply.mode!=='pilot')return;
   if(!ready190())return waitForSync190();
   if(!verified193())return openBackup193();
   // Only the revision identifier is needed here. Migrate still checks the payload.
   const {data,error}=await api.from('mp25').select('token').eq('owner',scope).maybeSingle();
   if(!live())return;
   if(error)throw Error('sync');
   if(!ready190()||(data?.token??null)!==(state.token??null))return waitForSync190();
   if(!verified193())return openBackup193();
   show(true)
  }catch{
   if(!live())return;
   msg.textContent=deviceOK?
    T('Nie udało się potwierdzić stanu konta. Sprawdź połączenie i spróbuj ponownie.|Could not confirm your account status. Check your connection and try again.|Не вдалося підтвердити стан облікового запису. Перевірте з’єднання та повторіть спробу.'):
    T('Nie udało się odczytać danych próbnych. Sprawdź, czy przeglądarka może zapisywać dane, i spróbuj ponownie.|Could not read the sample. Check that the browser can save data and try again.|Не вдалося прочитати пробні дані. Перевірте, чи браузер може зберігати дані, і повторіть спробу.')
  }finally{
   if(live()){go.disabled=false;go.textContent=retryLabel}
  }
 }
 function show(step=false,draft=null,resume=null){
  if(!unlocked()||running||button.hidden)return;
  if(mode==='pilot'&&!ready190())return waitForSync190();
  if(mode==='pilot'&&step&&!verified193())return openBackup193();
  requested190=false;clearTimeout(timer);
  const sid=++session,missing=mode==='active'&&!device,rotating=step==='rotate'&&!missing;
  stopHold();wipe191();d.replaceChildren();d.classList.remove('save191');d.setAttribute('aria-labelledby','title182');
  if(pending191?.existingView)forgetPaused191();
  pending191=draft;if(draft)draft.paused=false;
  if(mode==='active'&&device&&!rotating){
   if(resume?.copy&&resume.value)saveScreen191(sid,false,resume.value,resume);
   else manageKey(sid,!!resume?.checked&&!resume.expired)
  }else if(!step&&!missing){
   add('strong',T('Ważne · Bezpieczeństwo|Important · Security|Важливо · Безпека'));
   add('h2',T('Zabezpiecz historię pracy|Protect your work history|Захистіть історію роботи'),'title182');
   add('p',T('Po włączeniu E2EE urządzenie zaszyfruje godziny, stawki, L4 i ustawienia przed wysłaniem. Do tego czasu administrator bazy może je odczytać.|With E2EE your device encrypts hours, rates, sick leave and settings before upload. Until then the database administrator can read them.|З E2EE пристрій шифрує години, ставки, лікарняні й налаштування до надсилання. До цього їх може читати адміністратор бази.'));
   add('p',T('Najpierw zaktualizuj i zsynchronizuj wszystkie urządzenia. Starsze wersje przestaną zapisywać dane w chmurze.|First update and sync every device. Older versions will no longer save to the cloud.|Спочатку оновіть і синхронізуйте всі пристрої. Старі версії більше не зберігатимуть дані в хмарі.'));
   add('p',T('Na nowym urządzeniu potrzebujesz klucza. Jeśli utracisz klucz i wszystkie urządzenia, możesz stracić dostęp do danych. Nie wysyłaj klucza do Lumi.|You need the key on a new device. Losing it and every device can mean losing access. Never send it to Lumi.|На новому пристрої потрібен ключ. Без ключа й усіх пристроїв ви можете втратити доступ. Не надсилайте ключ у Lumi.'));
   add('p',T('To szyfrowanie nie obejmuje danych lokalnych, eksportów, Pets, metadanych konta ani powiadomień.|This encryption excludes local storage, exports, Pets, account metadata and notifications.|Це шифрування не охоплює локальні дані, експорт, Pets, метадані облікового запису та сповіщення.'));
   const ready=verified193();
   const msg=add('p',ready?T('Kopia sprawdzona. Zanim pokażemy klucz, sprawdzimy urządzenie i stan konta.|Backup verified. We’ll check your device and account before showing the key.|Копію перевірено. Перш ніж показати ключ, ми перевіримо пристрій і стан облікового запису.'):copyFirst193,'preflight195');
   msg.setAttribute('role','status');
   const go=action(ready?setup:T('Sprawdź kopię danych|Check backup|Перевірити копію даних'),()=>begin195(sid,go,msg),'begin182');
   go.className='primary';deferButton()
  }else if(!globalThis.isSecureContext||!crypto.subtle){
   add('h2',T('Wymagana bezpieczna przeglądarka z Web Crypto.|Secure browser with Web Crypto required.|Потрібен захищений браузер із Web Crypto.'),'title182');deferButton()
  }else if(!missing&&!draft){
   saveScreen191(sid,rotating)
  }else{
   add('strong',missing?T('Dane zabezpieczone|Protected data|Захищені дані'):T('Krok 2 z 2|Step 2 of 2|Крок 2 з 2'));
   add('h2',missing?restore:T('Sprawdź zapisany klucz|Verify your saved key|Перевірте збережений ключ'),'title182');
   add('p',missing?T('Wklej klucz odzyskiwania zapisany przy włączaniu szyfrowania lub jego ostatniej wymianie. Hasło do konta i PIN tu nie zadziałają.|Paste the recovery key saved when enabling encryption or last replacing the key. Your password and PIN cannot unlock this history.|Вставте ключ відновлення, збережений під час увімкнення шифрування або останньої заміни. Пароль облікового запису та PIN не підійдуть.'):
    T('Otwórz zapisaną kopię i wklej klucz, aby sprawdzić, czy możesz go użyć. Jeśli nie masz kopii, wróć i zacznij od nowa.|Paste the key from your saved copy to make sure it works. If you have no copy, go back and start again.|Вставте ключ зі збереженої копії для перевірки. Якщо її немає, поверніться і почніть спочатку.'));
   if(rotating)add('p',T('Po wymianie pozostałe urządzenia poproszą o nowy klucz.|Other devices will require the new key after replacement.|Після заміни інші пристрої вимагатимуть новий ключ.'));
   const field=keyField(),msg=add('p','','msg182');msg.setAttribute('role','status');
   paste191(field,msg,sid);
   const go=action(rotating?replaceKey:missing?restore:T('Sprawdź i włącz E2EE|Verify and enable E2EE|Перевірити й увімкнути E2EE'),async()=>{
    if(running||!unlocked()||sid!==session)return;
    if(!missing&&!rotating){
     if(mode!=='pilot'||pending193)return;
     if(!ready190())return waitForSync190();
     if(!verified193())return openBackup193()
    }
    if(!navigator.onLine){msg.textContent=offline;return}
    if(missing&&(syncing||busy||recovering645)){
     msg.textContent=T('Trwa synchronizacja. Poczekaj chwilę i ponownie wybierz „Odzyskaj dostęp”.|Sync in progress. Wait a moment and choose “Recover access” again.|Триває синхронізація. Зачекайте й знову натисніть «Відновити доступ».');
     return
    }
    const value=field.value;field.value='';
    if(!missing){
     if(!draft.live()){msg.textContent=T('Sesja wygasła. Wróć i zacznij od nowa.|Session expired. Go back and start again.|Сеанс завершено. Поверніться й почніть спочатку.');return}
     go.disabled=true;
     const expected=await draft.proof,provided=await proof191(value).catch(()=>null);
     go.disabled=false;
     if(!unlocked()||sid!==session||running)return;
     if(!expected||!provided||!draft.live()||!expected.every((byte,i)=>byte===provided[i])){
      msg.textContent=T('Klucz nie pasuje. Sprawdź zapisaną kopię.|Key mismatch. Check your saved copy.|Ключ не підходить. Перевірте збережену копію.');return
     }
    }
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
     guard();fetching191=missing&&!known&&!conflictRow;renderStatus();dismiss();
     if(rotating)alert(T('Klucz wymieniony. Na pozostałych urządzeniach wpisz nowy kod.|Key replaced. Enter the new code on your other devices.|Ключ замінено. Введіть новий код на інших пристроях.'));try{localStorage.removeItem(reminder())}catch{}
    }catch(e){
     if(sid!==session)return;
     if(!missing&&!rotating){
      if(mode==='active'&&!device){
       running=false;show();
       if($('msg182'))$('msg182').textContent=T('Szyfrowanie jest włączone. Wklej zapisany klucz, aby odzyskać dostęp na tym urządzeniu.|Encryption is on. Paste the saved key to restore access on this device.|Шифрування ввімкнено. Вставте збережений ключ, щоб відновити доступ на цьому пристрої.');
       return
      }
      if(pending193){
       wipe191();forgetPaused191();d.replaceChildren();
       add('h2',T('Czekamy na potwierdzenie|Waiting for confirmation|Чекаємо на підтвердження'),'title182');
       add('p',pendingText193,'pending193').setAttribute('role','status');
       action(closeLabel,()=>dismiss(),'close193');return
      }
      if(mode==='legacy'){stopSetup194();return}
      if(mode!=='pilot'){dismiss();return}
      if(!verified193()&&!busy){openBackup193();return}
     }
     if(!missing&&!rotating&&e.message==='changed'){
      go.disabled=true;msg.textContent=T('Dane na tym urządzeniu zmieniły się w innej karcie. Odśwież aplikację i ponownie sprawdź kopię.|Data changed in another tab. Reload the app and check the backup again.|Дані змінилися в іншій вкладці. Оновіть застосунок і перевірте копію ще раз.');return
     }
     go.disabled=rotating;msg.textContent=rotating?T('Wymiana niepotwierdzona. Zachowaj oba kody, zamknij okno i sprawdź klucz po synchronizacji.|Replacement unconfirmed. Keep both codes, close and check the key after syncing.|Заміну не підтверджено. Збережіть обидва коди й перевірте ключ після синхронізації.'):missing?T('Sprawdź klucz i połączenie. Nie zastąpiono lokalnych danych.|Check key and connection. Local data was not replaced.|Перевірте ключ і з’єднання. Локальні дані не замінено.'):T('Nie potwierdzono aktywacji. Sprawdź synchronizację i połączenie. Zachowaj klucz i sprawdź stan w Prywatności.|Activation unconfirmed. Check sync and connection. Keep the key and check Privacy.|Активацію не підтверджено. Перевірте синхронізацію і зв’язок. Збережіть ключ і перевірте статус.')
    }finally{running=false;if(valid()){renderStatus();schedule69(100)}}
   },'confirm182');go.className='primary';
   if(!missing)action(T('Wstecz|Back|Назад'),()=>{if(!running){if(mode==='active')dismiss();else show(false)}},'back182');else{deferButton();action(T('Centrum synchronizacji|Sync center|Центр синхронізації'),()=>{if(!running){dismiss();window.System612?.sync?.()}},'syncLink191')}
  }
  if(resume){
   const input=$('recovery182');
   if(input&&!resume.copy)input.value=resume.value;
   resume.value='';
   if(resume.expired)$('msg182').textContent=T('Po dłuższej przerwie pole zostało wyczyszczone. Wklej klucz ponownie.|The field was cleared after a pause. Paste your key again.|Після перерви поле очищено. Вставте ключ знову.')
  }
  if(!d.open)d.showModal();d.scrollTop=resume&&!resume.expired?resume.scroll:0
 }
 async function migrate(secret,guard){
  const ensure=session189();
  const snapshot=state,base=state.base??null,next=crypto.randomUUID();
  const check=()=>{
   guard();
   if(mode!=='pilot'||!ready190()||state!==snapshot||!verified193()||(state.base??null)!==base||(state.token??null)!==base)throw Error('pending')
  };
  check();
  const {data,error}=await api.from('mp25').select('token,payload').eq('owner',scope).maybeSingle();
  check();if(error||(data?.token??null)!==base)throw Error('stale');
  const plain=pack(snapshot);validate(plain);
  if(data&&!sameSync158(plain,data.payload))throw Error('different');
  const key=await Vault182.create(scope,secret),box=await Vault182.seal(scope,next,plain,key);
  let row;
  try{
   check();await rpc('stage193',base,next,box);
   check();row=await rpc('verify193',base,next)
  }catch(error){
   // A pause can happen before the final commit. Refresh without retrying a write.
   guard();
   if(mode==='pilot'&&navigator.onLine&&error.message!=='pending'){
    try{await status()}catch{}
    guard()
   }
   throw error
  }
  check();const recovered=await Vault182.unlock(scope,secret,row.box);
  if(row.token!==next||!sameSync158((await decode(row,await trial(recovered))).payload,plain))throw Error('verification');
  check();
  // Catch edits committed by another tab while the user was saving the key.
  const storedState=await new Promise((ok,no)=>{
   const tx=db.transaction('data','readonly'),get=tx.objectStore('data').get('all');
   tx.oncomplete=()=>ok(get.result);tx.onabort=()=>no(Error('storage'))
  });
  check();
  if(!storedState?snapshot.rev!==0||base!==null:(storedState.rev!==snapshot.rev||(storedState.token??null)!==base||
    (storedState.base??null)!==base||!sameSync158(exportState(storedState),exportState(snapshot))))throw Error('changed');
  // A dropped reply is ambiguous. Never retry commit or accept another revision.
  pending193=true;
  let confirmed=false;
  try{confirmed=(await rpc('commit193',base,next)).token===next}catch{}
  ensure();
  if(!confirmed){
   const observed=await status();ensure();
   if(observed.mode!=='active'||observed.token!==next)throw Error('unconfirmed')
  }
  pending193=false;mode='active';invalidDevice=true;device=null;renderStatus();
  const remote=await rpc('read');ensure();
  if(remote.token!==next||!sameSync158((await decode(remote,recovered)).payload,plain))throw Error('readback');
  await keep189(remote,recovered,ensure);ensure();renderStatus();
  if(state===snapshot&&!busy&&snapshot.token)await acknowledge({...snapshot},next,plain)
 }
 d.oncancel=e=>e.preventDefault();button.onclick=()=>show();
 function hide(){
  if(!d.open)return;
  pauseActive191();
  const preserve=!!((!running||pending191?.existingView)&&pending191?.live());
  if(preserve)pending191.paused=true;
  dismiss(preserve);schedule()
 }
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else offer()});
 window.addEventListener('pagehide',e=>{hide();if(!e.persisted)forgetPaused191()});
 window.addEventListener('pageshow',schedule);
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
  pending193=false;backupReturn193=null;showLocal191=fetching191=false;
  requested190=awaiting190=false;epoch189++;checking=null;clear188();
  scope='';device=null;invalidDevice=false;mode='unknown';clearTimeout(timer);dismiss();locked191();
  button.hidden=true;button.disabled=true
 }
 return Object.freeze({start,read,write,afterSync,endSession,openRecovery191,backupChecked,get pending(){return pending193},get active(){return mode==='active'},get locked(){return mode==='active'&&!device},get running(){return running},get mode(){return mode}})
})();
