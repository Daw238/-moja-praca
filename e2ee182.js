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
 // Keep an encrypted, device-local transfer copy under an independent,
 // non-exportable key. Never send the recovery string or either local key.
 async function local8(owner,raw,wrap,nonce){
  const card={key:await importKey(raw),wrap,nonce};
  if(typeof window!=='undefined'&&window.Temp8?.enabled)return card;
  const local=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const iv=rand(12);
  const sealed=await crypto.subtle.encrypt(params(owner,'local-link8',wrap,iv),local,raw);
  card.link8={local,iv,sealed};return card
 }
 async function send8(owner,card,pub,ticket,label){
  const {local,iv,sealed}=card.link8;
  const secret=new Uint8Array(await crypto.subtle.decrypt(params(owner,'local-link8',card.wrap,iv),local,sealed));
  const packet=new Uint8Array(64);
  try{
   packet.set(secret);packet.set(ticket,32);
   const encrypted=await crypto.subtle.encrypt({name:'RSA-OAEP',label},pub,packet);
   return b64(encrypted).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'')
  }finally{secret.fill(0);packet.fill(0);ticket.fill(0)}
 }
 async function create(owner,secret){
  const raw=rand(32),iv=rand(12);
  try{
   const wrap=b64(await crypto.subtle.encrypt(params(owner,'key','v1',iv),await recovery(secret),raw));
   return await local8(owner,raw,wrap,b64(iv))
  }finally{raw.fill(0)}
 }
 async function unlock(owner,secret,{wrap,nonce}){
  const raw=new Uint8Array(await crypto.subtle.decrypt(params(owner,'key','v1',bytes(nonce,12)),await recovery(secret),bytes(wrap,48)));
  try{return await local8(owner,raw,wrap,nonce)}finally{raw.fill(0)}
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
 return Object.freeze({code,create,unlock,seal,open,local8,send8})
})();
if(typeof module!=='undefined')module.exports=Vault182;
if(typeof window!=='undefined')window.E2EE182=(()=>{
 const access196=globalThis.Secure196?.enabled===true;
 const T=s=>loc312(...s.split('|')),storeKey='cloud-device-key-v1';
 let rollout202=false,needsSync202=false,firstCheck202=null;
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
 async function rpc(op,base_id=null,next_id=null,box=null,secret){
  if(!valid())throw Error('session');
  const ensure=session189();
  // One transport per build. A failed secure request must never retry as plaintext.
  if(!access196){
   if(!['status','read','write','rotate'].includes(op))throw Error('disabled');
   const res=op==='rotate'?await api.rpc('rotate183',{base_id,next_id,box}):await api.rpc('secure182',{op,base_id,next_id,box});
   ensure();
   if(res.error||!res.data)throw Error('sync');
   if(op==='status'&&res.data.mode==='pilot')return {mode:'legacy'};
   return res.data
  }
  const r=await Access8.rpc(op,base_id,next_id,box,secret);ensure();
  if(op==='status'&&(r.protocol===182||(Temp8.enabled&&r.mode!=='active')))throw Error('session');
  return r
 }
 const statusNode=document.querySelector('[data-privacy179=cloudProtectionState]'),note=document.querySelector('[data-privacy179=cloudProtectionNote]');
 const disclosure=$('privacyInfo179').querySelector('p'),original=disclosure.textContent,backupNote=$('secureBackupNote181');
 const button=document.createElement('button');button.type='button';button.id='openSecure182';button.hidden=true;note.parentNode.after(button);
 const help190=document.createElement('p');
 help190.textContent=T('Sprawdzanie gotowości używa próbnych danych. Samo sprawdzenie nie włącza szyfrowania. Zachowaj kopię poza przeglądarką.|Readiness uses sample data. This check does not enable encryption. Keep a backup outside your browser.|Перевірка використовує зразки даних і не вмикає шифрування. Збережіть копію поза браузером.');
 $('privacyInfo179').append(help190);
 let generation196=1;
 const entryAlias196=(n=generation196)=>access196&&scope?('Fajranto · '+scope.slice(0,8))+(n>1?' · '+n:''):'';
 const phoneHint196=T('Zatwierdź dostęp na zaufanym telefonie. Nie wpisuj tu klucza.|Approve access on your trusted phone. Do not enter your key here.|Підтвердьте доступ на довіреному телефоні. Не вводьте тут ключ.');
 const setup=T('Zabezpiecz moje dane|Protect my data|Захистити мої дані'),restore=T('Odzyskaj dostęp|Recover access|Відновити доступ');
 // A local rehearsal only. Never call the activation RPC or use a real recovery code.
 const node190=tag=>document.createElement(tag),prep=node190('details'),title188=node190('summary'),explain=node190('p'),test=node190('button'),result=node190('div'),backup=node190('button');
 const summary=node190('div'),headline=node190('strong'),hint=node190('p'),nextStep190=node190('button'),updates=node190('div');
 const privacy=$('privacy26'),files=$('backup617');
 // Optional backup receipts are independent from cloud activation.
 let pending193=false;
 const localReady6=()=>toolsReady&&!busy&&!recovering645&&Number.isSafeInteger(state.rev)&&state.rev>=0;
 let receiptTimer6;
 function clearReceipt6(){
  clearTimeout(receiptTimer6);$('cloudProof6')?.remove()
 }
 function receipt6(){
  clearReceipt6();
  const result=node190('div');result.id='cloudProof6';result.setAttribute('role','status');
  $('syncLabel').after(result);
  result.append(icon191('check'),T('Szyfrowanie włączone. Zapis w chmurze sprawdzony.|Encryption is on. Cloud save verified.|Шифрування ввімкнено. Запис у хмарі перевірено.'));
  receiptTimer6=setTimeout(clearReceipt6,14000)
 }
 const pendingText193=T('Zachowaj klucz. Po odzyskaniu połączenia automatycznie sprawdzimy, czy szyfrowanie jest włączone.|Keep your key. We will automatically check whether encryption is on when you reconnect.|Збережіть ключ. Після відновлення зв’язку ми автоматично перевіримо, чи ввімкнено шифрування.');
 const pause194=T('Włączanie szyfrowania zostało wstrzymane. Twoje dane pozostają bez zmian.|Activation is paused. Your data is unchanged.|Увімкнення шифрування призупинено. Ваші дані без змін.');
 function stopSetup194(){
  const keyShown=!!($('key182')||$('recovery182')||$('pending193'));
  dismiss();
  if(unlocked())alert(pause194+(keyShown?' '+T('Klucz z tej próby nie jest aktywny.|The key from this attempt is not active.|Ключ цієї спроби не активний.'):''))
 }
 function backupChecked(){refresh190()}
 const guide=node190('p'),back=node190('button');
 prep.id='prep188';prep.className='privacyDisclosure179';
 title188.textContent=T('Przygotowanie do szyfrowania chmury|Prepare for cloud encryption|Підготовка до шифрування хмари');
 const startLabel=T('Sprawdź gotowość|Check readiness|Перевірити готовність');
 const retryLabel=T('Sprawdź ponownie|Check again|Перевірити ще раз');
 explain.textContent=T('Sprawdzimy urządzenie i synchronizację na próbnych danych. Test nie zmienia historii.|We will check your device and sync using sample data. Your history stays the same.|Перевіримо пристрій і синхронізацію на зразках даних. Історія не зміниться.');
 test.id='check188';test.type=backup.type=nextStep190.type=back.type='button';test.textContent=startLabel;
 result.id='result188';summary.id='summary190';summary.append(headline,hint);
 updates.setAttribute('role','status');updates.setAttribute('aria-atomic','true');updates.append(summary,result);
 backup.id='backup188';backup.textContent=T('Przejdź do kopii zapasowej|Go to backup|До резервної копії');
 nextStep190.id='syncAction190';guide.id='copyGuide190';back.id='copyBack190';
 back.textContent=T('Wróć do wyniku|Back to results|Повернутися до результатів');
 back.onclick=()=>files.close();
 $('secureExport181').before(guide);
 files.addEventListener('close',()=>{
  if(files.open)return;
  guide.hidden=back.hidden=true;
  back.classList.remove('primary');back.textContent=T('Wróć do wyniku|Back to result|Назад до результату');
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
  guide.textContent=T('Sprawdzenie kopii nie zastąpi Twoich wpisów.|Checking a backup will not replace your entries.|Перевірка копії не замінить записи.');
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
  const checked=!!(settings.checkedRev188===state.rev&&settings.checkedToken193===(state.token??null)&&Number.isFinite(settings.checkedAt188)&&settings.checkedAt188>0);
  const complete=x.ok&&synced;
  const count=Number(x.ok)+Number(synced);
  const stateKey=[checked,x.ok,local,offline,conflict,waiting,!!busy,!!again,mode,needsSync202].join('/');
  if(x.key===stateKey)return;
  x.key=stateKey;
  summary.hidden=false;explain.hidden=true;
  summary.dataset.state=complete?'ok':x.ok?'wait':'error';
  headline.textContent=complete?T('Wszystko gotowe|All checks passed|Усе готово'):
    !x.ok?T('Sprawdź urządzenie|Check your device|Перевірте пристрій'):
    T('Gotowe kroki · '+count+' z 2|'+count+' of 2 ready|Готово '+count+' з 2');
  hint.textContent=!x.ok?T('Nie udało się odczytać próbnych danych. Sprawdź dostęp do pamięci przeglądarki i spróbuj ponownie.|Could not read the sample. Check browser storage access and try again.|Не вдалося прочитати пробні дані. Перевірте доступ до пам’яті браузера та повторіть спробу.'):
    local?T('Korzystasz z trybu lokalnego. Do synchronizacji potrzebujesz konta.|You’re using local mode. Sign in if you want to sync.|Ви в локальному режимі. Для синхронізації увійдіть в обліковий запис.'):
    offline?T('Połącz się z internetem i zaczekaj na zapis w chmurze.|Connect to the internet and wait for sync.|Підключіться до інтернету й дочекайтеся синхронізації.'):
    conflict?T('W „Konto i chmura” porównaj oba zapisy przed wyborem wersji.|Compare both copies in Account & cloud before choosing one.|Порівняйте обидві версії даних у розділі облікового запису перед вибором.'):
    waiting?T('Zamknij to okno, poczekaj na zapis w chmurze i sprawdź ponownie.|Close this window, wait for sync, then check again.|Закрийте це вікно, дочекайтеся синхронізації та перевірте ще раз.'):
    needsSync202?firstSave202:
    mode==='pilot'?T('Możesz rozpocząć konfigurację. Fajranto sprawdzi zapis w chmurze.|You can start setup. Fajranto will check the cloud copy.|Можна починати. Fajranto перевірить запис у хмарі.'):
    T('Sprawdzenie zakończone. Szyfrowanie chmury jest nadal wyłączone.|Checks complete. Cloud encryption is still off.|Перевірку завершено. Шифрування хмари все ще вимкнено.');
  const syncText=local?T('Tryb lokalny|Local mode|Локальний режим'):
    offline?T('Brak internetu|Offline|Немає інтернету'):
    conflict?T('Dwie wersje danych|Two versions of your data|Дві версії даних'):
    waiting?T('Zapis niepotwierdzony|Sync not confirmed|Збереження не підтверджено'):
    T('Dane zsynchronizowane|Data synced|Дані синхронізовано');
  result.replaceChildren(
   line190(x.ok?'ok':'error',x.ok?T('Urządzenie gotowe|Device ready|Пристрій готовий'):T('Nieudana próba odczytu|Device check failed|Помилка читання')),
   line190(synced?'ok':'wait',syncText));
  if(checked)result.append(line190('ok',T('Kopia sprawdzona|Backup verified|Копію перевірено')));
  nextStep190.textContent=local?T('Przejdź do konta|Go to account|До облікового запису'):T('Porównaj zapisy|Compare versions|Порівняти версії');
  nextStep190.hidden=!x.ok||(!local&&(offline||!conflict));
  backup.hidden=!x.ok||busy||recovering645;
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
 const firstSave202=T('Szyfrowanie E2EE będzie dostępne po pierwszym zapisie w chmurze. Do włączenia ochrony administrator bazy może odczytać ten zapis.|E2EE will be available after your first cloud save. Until you enable it, a database administrator can read that save.|E2EE стане доступним після першого збереження в хмарі. До ввімкнення захисту адміністратор бази може прочитати цей запис.');
 function renderStatus(){
  locked191();
  if(!ownerId)return;
  prep.hidden=mode==='active'||pending193;
  const active=mode==='active',missing=active&&!device,needs=mode==='pilot'||missing;
  disclosure.textContent=active?T('E2EE obejmuje aktualną historię pracy i ustawienia synchronizowane przez to konto. Supabase obsługuje konto, e-mail i metadane. Starsze kopie mogą nadal zawierać dane jawne.|E2EE covers current work history and settings synced by this account. Supabase handles the account, email and metadata. Older backups may still contain readable data.|E2EE охоплює поточну історію роботи й налаштування цього акаунта. Supabase обробляє акаунт, пошту та метадані. Попередні копії можуть містити відкриті дані.'):original;
  
  if(active)backupNote.textContent=T('Użyj klucza z chwili utworzenia pliku. Zwykła kopia JSON pozostaje jawna.|Use the key from when you made the backup. A plain JSON file remains unencrypted.|Використайте ключ, який діяв під час створення файлу. Звичайний файл JSON не зашифровано.');
  $('privacyBtn').classList.toggle('required182',needs);
  button.hidden=(!needs&&!active)||(window.Temp8?.enabled&&active&&!!device);button.textContent=missing?restore:active?manage:setup;

  if(pending193){
   button.hidden=true;statusNode.textContent=T('Sprawdzamy stan szyfrowania|Checking encryption status|Перевіряємо стан шифрування');
   note.textContent=pendingText193;return
  }
  statusNode.textContent=active?T('E2EE historii pracy w chmurze|Work history in the cloud uses E2EE|Історія роботи у хмарі з E2EE'):mode==='unknown'?T('Sprawdzam ochronę chmury…|Checking cloud protection…|Перевірка захисту хмари…'):T('Synchronizacja bez E2EE|Sync without E2EE|Синхронізація без E2EE');
  note.textContent=needsSync202&&mode==='legacy'?firstSave202:missing&&window.Temp8?.enabled?phoneHint196:active?(missing?T('Wpisz klucz odzyskiwania na tym urządzeniu.|Enter the recovery key on this device.|Введіть ключ відновлення на цьому пристрої.'):T('To urządzenie ma klucz. Zapis lokalny, eksporty i powiadomienia mają osobne zasady ochrony.|This device has a key. Local storage, exports and notifications have separate protection.|Пристрій має ключ. Локальні дані, експорт і сповіщення захищаються окремо.')):T('Przed aktywacją administrator bazy może odczytać synchronizowane dane. Kopię pliku możesz zabezpieczyć osobnym hasłem.|Before activation, the database administrator can read synced data. You can protect your backup file with a separate password.|До активації адміністратор бази може читати синхронізовані дані. Файл копії можна захистити окремим паролем.');
 }
 async function status(){
  if(checking)return checking;
  const ensure=session189(),epoch=epoch189;
  checking=(async()=>{
   if(access196&&!device&&!invalidDevice){
    const local=await stored();ensure();
    if(local?.proof8){window.Access8?.bind(local);device=local}
   }
   const r=await rpc('status');
   if(!['active','legacy','pilot'].includes(r.mode))throw Error('mode');
   ensure();
   if(access196&&r.mode==='active'&&!r.trusted){invalidDevice=true;device=null;window.Access8?.bind(null)}
   if(r.mode==='active'&&(!access196||r.trusted)&&!device&&!invalidDevice){const local=await stored();ensure();device=local;window.Access8?.bind(local)}
   if(r.mode==='active'&&device&&device.checked!==r.token){
    const local=await stored();ensure();
    if(local&&local.wrap!==device.wrap){device=local;window.Access8?.bind(local)}
   }
   if(access196&&device&&r.mode==='active'&&(device.wrap!==r.wrap||device.nonce!==r.nonce)){
    invalidDevice=true;device=null;window.Access8?.bind(null)
   }
   if(!valid())throw Error('session');
   if(r.mode!=='active'&&(mode==='active'||device||invalidDevice))throw Error('downgrade');
   const previous=mode;mode=r.mode;
   rollout202=access196&&!Temp8.enabled&&r.rollout===202&&mode==='pilot';
   needsSync202=access196&&!Temp8.enabled&&r.rollout===202&&mode==='legacy'&&r.needs_sync===true;
   if(!needsSync202)firstCheck202=null;
   if(access196&&Number.isSafeInteger(r.generation)&&r.generation>0)generation196=r.generation;
   pending193=false;
   renderStatus();
   // Explain withdrawal only after the server confirms the old, unencrypted mode.
   // A network error or a completed activation must not invalidate a saved key.
   const paused=previous==='pilot'&&mode==='legacy';
   if(previous==='pilot'&&mode!=='pilot'){
    requested190=awaiting190=false;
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
  if(mode==='pilot'){
   if(!access196||Temp8.enabled)throw Error('disabled');
   if(syncing&&!full)awaiting190=true;
   // The existing history remains canonical until the server confirms the change.
   if(!full&&r.token&&(sent.token===r.token||sent.base===r.token))return {data:{token:r.token}};
   return Access8.legacy()
  }
  if(mode!=='active')return null;
  if(!device){offer();throw Error('locked')}
  if(!full&&r.token&&r.token===device.checked&&(sent.token===r.token||sent.base===r.token))return {data:{token:r.token}};
  const row=await rpc('read');ensure();
  const key=device;let data;
  try{data=await decode(row,key)}catch(e){
   ensure();
   // An unusable local key must not block re-entry of the saved recovery code.
   if(row?.box?.wrap&&device===key){
    invalidDevice=true;device=null;window.Access8?.bind(null);renderStatus();offer()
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
 function dismiss(preserve=false){leaveWizard();stopHold();wipe191();if(!preserve)forgetPaused191();session++;if(d.open)d.close();d.replaceChildren()}
 d.addEventListener('close',()=>{if(!d.open){leaveWizard();stopHold();wipe191();if(!pending191?.paused)forgetPaused191();d.replaceChildren();schedule()}});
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
  // A new cloud account only becomes eligible after the first real save.
  // Recheck once per saved revision, never poll or create a synthetic record.
  if(confirmed&&valid()&&needsSync202&&mode==='legacy'&&state.base&&state.token===state.base&&firstCheck202!==state.base){
   firstCheck202=state.base;schedule69(350)
  }
  const confirmedPilot=confirmed&&valid()&&mode==='pilot';
  if(confirmedPilot)awaiting190=false;
  locked191();resume191();
  refresh190();
  if(confirmedPilot)schedule();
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
  alert(T('Po synchronizacji historii ponownie pokażemy konfigurację szyfrowania.|Encryption setup will reopen after your history syncs.|Після синхронізації історії знову відкриється налаштування шифрування.'))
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
 const keepOldKey=T('Zachowaj poprzedni klucz do starszych kopii awaryjnych.|Keep the previous key for older emergency backups.|Збережіть попередній ключ для старіших аварійних копій.');
 const replaceWarning=T('Najpierw zsynchronizuj zmiany na wszystkich swoich urządzeniach. Niewysłane zmiany mogą przepaść.|Sync all your devices first. You may lose unsent changes.|Спершу синхронізуйте всі свої пристрої. Ненадіслані зміни можна втратити.')+' '+
  (access196?T('Wszystkie inne sesje, także tymczasowe, stracą dostęp do chmury. Może być potrzebne ponowne logowanie.|All other sessions, including temporary ones, will lose cloud access. You may need to sign in again.|Усі інші сеанси, зокрема тимчасові, втратять доступ до хмари. Можливо, доведеться увійти знову.'):
   T('Na pozostałych urządzeniach użyj nowego klucza.|Use the new key on your other devices.|На інших пристроях скористайтеся новим ключем.'));
 const offline=T('Połącz się z internetem. Lokalne zmiany czekają na synchronizację.|Connect to the internet. Local changes are waiting to sync.|Підключіться до інтернету. Локальні зміни чекають на синхронізацію.');
 const closeLabel=T('Zamknij|Close|Закрити');
 function manageKey(sid,checked=false){
  add('h2',manage,'title182');
  add('p',T('Wybierz ostatni zapisany klucz. Sprawdzenie nie zmienia historii ani klucza.|Test your saved key without changing history. Sign-in and PIN cannot replace the key. Device encryption is a separate setting.|Перевірте збережений ключ без зміни історії. Вхід і PIN не замінюють ключ. Шифрування на пристрої налаштовується окремо.'));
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
  add('p',T('Chcesz wymienić klucz?|Replacing your key?|Замінити ключ?')+' '+replaceWarning+' '+keepOldKey);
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
 function keyField(draft=null){
  // Let the system offer passwords for this site and this entry. No remote
  // form action, no named values, no silent reading or automatic submission.
  const label=draft?.entryLabel||entryAlias196();
  const form=add('form','','keyAutofill191');form.method='dialog';form.autocomplete='on';
  form.onsubmit=e=>{e.preventDefault()};
  if(label){
   const line=node191(form,'label',T('Wpis w menedżerze haseł|Password manager entry|Запис у менеджері паролів'),'nameLine191');
   const name=node191(line,'input');name.id='keyName191';name.type='text';
   name.readOnly=true;name.autocomplete='username';name.value=label;name.dir='ltr';
   name.addEventListener('input',()=>{name.value=label})
  }
  const field=node191(form,'input');field.id='recovery182';field.type='password';
  field.autocomplete='current-password';field.maxLength=100;
  field.placeholder=T('Klucz odzyskiwania|Recovery key|Ключ відновлення');field.setAttribute('aria-label',field.placeholder);
  const apple=/iPhone|iPad|iPod/.test(navigator.userAgent)||/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1;
  const tip=node191(form,'p',apple?
   T('Stuknij pole klucza. Nad klawiaturą wybierz Hasła lub ikonę klucza, a następnie właściwy wpis.|Tap the key field. Above the keyboard choose Passwords or the key icon, then select the matching entry.|Торкніться поля ключа. Над клавіатурою виберіть «Паролі» або значок ключа й потрібний запис.'):
   T('Kliknij pole klucza i wybierz zapisany wpis. Jeśli nie ma podpowiedzi, wklej klucz z menedżera haseł.|Select the key field and choose the saved entry. If there is no suggestion, paste the key from your password manager.|Торкніться поля й виберіть збережений запис. Якщо немає підказки, вставте ключ із менеджера паролів.'));
  tip.id='keyTip191';field.setAttribute('aria-describedby',tip.id);
  const pick=btn191(form,apple?T('Wybierz z Haseł|Choose from Passwords|Вибрати з паролів'):T('Wybierz zapisany klucz|Select saved key|Вибрати збережений ключ'),'pickKey191','',()=>{
   if(!unlocked()||!field.isConnected||running)return;
   field.focus();
   if(field.value)field.select()
  });
  pick.prepend(icon191('key'));
  return field
 }
 // Only use a device key after successfully reading the persisted copy.
 async function keep189(row,key,ensure){
  ensure();if(access196)Access8.stamp(key);await stored(key);ensure();
  const local=await stored();ensure();
  if(!local)throw Error('storage');
  await decode(row,local);ensure();
  device=local;invalidDevice=false;window.Access8?.bind(local)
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
  try{await rpc('rotate',base,next,box,secret)}catch{}
  ensure();const remote=await rpc('read');
  if(remote.token!==next||!sameSync158((await decode(remote,recovered)).payload,plain))throw Error('unconfirmed');
  if(!valid())throw Error('session');
  if(access196)generation196++;
  await keep189(remote,recovered,ensure);ensure();
  if(state===snapshot&&!busy)await acknowledge({...snapshot},next,plain)
 }
 // Confirmation always requires a user-supplied key. Fajranto can briefly
 // reopen the save view in the same tab, never populate confirmation from it.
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
   entryLabel:guide?$('guide191')._entryName:null,manual:guide&&!!$('manual191')?.open,
   stage:guide?$('guide191').dataset.stage:null,copied:guide?$('guide191').dataset.copied:null,
   live:()=>valid()&&epoch189===epoch&&db===connection&&scope===account&&
    mode==='active'&&device?.wrap===wrap&&(!privacyOpen||privacy.open),
   fresh:()=>Date.now()>=started&&Date.now()-started<120000,
   checked:!!verifiedResult191?.(),
   sealed:copy?sealCopy191():sealCheck191?sealCheck191():sealInput191(input.value)};
  paused.expire=setTimeout(()=>{paused.sealed=null},120000);
  pending191=paused
 }
 function forgetPaused191(){
  if(pending191?.resumable)dropDraft4(pending191);
  if(pending191?.existingView){
   clearTimeout(pending191.expire);pending191.sealed=null
  }
  pending191=null
 }
 // Only a sealed, memory-only copy survives an app switch. Keep the original
 // proof, account, revision and expiry, including across repeated switches.
 function dropDraft4(p){
  clearTimeout(p.timer4);
  p.sealed4=null;p.until4=0
 }
 function pauseSave4(p,back=false){
  if(!p?.resumable||!sealCopy191||!p.live()||running||!$('key182'))return;
  const guide=$('guide191');
  p.saveView4=!back;
  p.where4={guide:!back&&!guide.hidden,stage:guide.dataset.stage,copied:guide.dataset.copied,manual:!!$('manual191')?.open,
   platform:d.querySelector('.mode.active')?.dataset.platform,scroll:back?0:d.scrollTop};
  dropDraft4(p);
  if(document.body.classList.contains('guarded')||$('gate26').open)return;
  p.since4=Date.now();p.until4=Math.min(p.since4+120000,p.expires4);
  p.sealed4=sealCopy191();
  p.timer4=setTimeout(()=>dropDraft4(p),Math.max(0,p.until4-p.since4))
 }
 async function restoreSave4(p,back=false){
  if(p.resuming)return;
  p.resuming=true;
  const sid=session,box=p.sealed4;
  const current=()=>pending191===p&&sid===session&&p.live()&&unlocked()&&!running&&!$('gate26').open&&
   (back?d.open&&!p.paused:!d.open&&p.paused)&&!document.querySelector('dialog[open]:not(#privacy26):not(#e2ee182)');
  const fresh=()=>box&&p.sealed4===box&&Date.now()>=p.since4&&Date.now()<p.until4;
  let bytes;
  try{
   const sealed=fresh()&&await box;
   if(sealed&&current()&&fresh())bytes=new Uint8Array(await crypto.subtle.decrypt(sealed.params,sealed.key,sealed.box))
  }catch{}finally{p.resuming=false}
  try{
   if(!current())return;
   if(!p.rotate&&!ready190()){if(back)waitForSync190();return}
   const value=bytes&&fresh()?new TextDecoder().decode(bytes):'';
   dropDraft4(p);
   show(p.rotate?'rotate':true,p,{...p.where4,entryLabel:p.entryLabel,draft4:true,value,scroll:value?p.where4?.scroll||0:0})
  }finally{bytes?.fill(0)}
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
 function rotationExpired8(){
  show(false);
  if($('msg182'))$('msg182').textContent=T('Upłynęło 10 minut. Klucz nie został wymieniony. Rozpocznij wymianę ponownie.|The 10 minutes are up. Your key has not changed. Start the replacement again.|Минуло 10 хвилин. Ключ не змінено. Почніть заміну знову.')
 }
 function resume191(){
  const p=pending191;
  if(!p||!p.paused||!unlocked()||running||d.open||document.querySelector('dialog[open]:not(#privacy26)'))return false;
  if(!p.live()){
   const expired=p.firstSetup196&&Date.now()>=p.expires4&&mode==='pilot'&&valid();
   forgetPaused191();
   if(p.rotate&&Date.now()>=p.expires4&&p.sameDevice()){rotationExpired8();return true}
   if(expired&&ready190()){
    show(false);
    if($('preflight195'))$('preflight195').textContent=T('Upłynęło 10 minut. Zacznij nową próbę i zapisz nowy klucz.|The 10 minutes are up. Start again and save the new key.|Минуло 10 хвилин. Почніть знову та збережіть новий ключ.');
    return true
   }
   return false
  }
  if(p.existingView){restoreActive191(p);return true}
  if(!p.rotate&&!ready190())return true;
  if(p.resumable&&p.saveView4){restoreSave4(p);return true}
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
  note191.textContent=missing&&window.Temp8?.enabled?phoneHint196:missing?T('Wpisz klucz odzyskiwania, aby zobaczyć historię z chmury. Bez klucza zmiany zostają na tym urządzeniu.|Enter your recovery key to see your cloud history. Without it, changes stay on this device.|Введіть ключ відновлення для перегляду історії з хмари. Без ключа зміни залишаться на цьому пристрої.'):'';
  open191.hidden=!missing;local191.hidden=true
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
  b.className='paste191';field.closest('form').append(b);
  field.addEventListener('input',()=>{if(!running)msg.textContent=''})
 }
 function saveScreen191(sid,rotating,verified='',resume=null,original=null){
  const existing=!!verified;
  let secret=original?resume.value:verified||Vault182.code();verified='';
  if(resume)resume.value='';
  const firstSetup196=!!(access196&&mode==='pilot'&&!existing&&!rotating);
  const resumable=firstSetup196||rotating;
  const proof=original?original.proof:existing?null:proof191(secret).catch(()=>null);
  const created=Date.now(),expires=created+600000,epoch=epoch189,handle=db,owner=scope,wrap=device?.wrap;
  const sameDevice=()=>epoch===epoch189&&valid()&&scope===owner&&handle===db&&
    (rotating?mode==='active'&&!!device&&device.wrap===wrap:mode==='pilot');
  const draft=original||{proof,rotate:rotating,paused:false,firstSetup196,resumable,expires4:expires,sameDevice,
    live:()=>sameDevice()&&Date.now()>=created&&Date.now()<expires};
  if(resumable)draft.saveView4=true;
  pending191=existing?null:draft;
  const live=()=>sid===session&&d.open&&unlocked()&&!running&&(existing?mode==='active'&&!!device:draft===pending191&&draft.live())&&!!secret;
  d.classList.add('save191');
  const start=add('div','','start191'),guide=add('div','','guide191');guide.hidden=true;
  const status=add('p','','msg182');status.setAttribute('role','status');
  function heading(parent,icon,title,sub,id){
   const intro=node191(parent,'div','','intro');
   node191(intro,'div','','emblem').append(icon191(icon));
   if(existing||rotating)node191(intro,'div',existing?T('Klucz sprawdzony|Key verified|Ключ перевірено'):T('Krok 1 z 2|Step 1 of 2|Крок 1 з 2'),'tag');
   const h=node191(parent,'h2',title,'name');h.id=id;h.tabIndex=-1;
   node191(parent,'div',sub,'lead')
  }
  heading(start,'shield',existing?T('Zachowaj kopię klucza|Keep a copy of your key|Збережіть копію ключа'):rotating?T('Zachowaj nowy klucz|Save your new key|Збережіть новий ключ'):T('Zapisz klucz odzyskiwania|Save your recovery key|Збережіть ключ відновлення'),
   existing?T('To Twój obecny klucz. Zapisanie kopii nie zmienia klucza ani historii pracy.|This is your current key. Saving a copy leaves the key and work history unchanged.|Це ваш поточний ключ. Збереження копії не змінить ключ та історію роботи.'):rotating?keepOldKey:
   T('Zapisz ten klucz w menedżerze haseł. Za chwilę wybierzesz go ponownie, żeby sprawdzić, czy działa.|Save this key in your password manager. Select the saved entry in the next step to verify it.|Збережіть ключ у менеджері паролів. На наступному кроці виберіть збережений запис для перевірки.'),'title182');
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
  if(existing||resumable)sealCopy191=()=>sealInput191(secret);
  const expiry4=resumable?setTimeout(()=>{
   if(sid!==session||draft!==pending191||!d.open)return;
   if(rotating){if(draft.sameDevice())rotationExpired8();else dismiss();return}
   show(false);
   if($('preflight195'))$('preflight195').textContent=T('Próba wygasła. Szyfrowanie nie zostało włączone.|Setup expired. Encryption is still off.|Час налаштування минув. Шифрування не ввімкнено.')
  },Math.max(0,draft.expires4-Date.now())):null;
  mask(true);clearSecret191=()=>{clearTimeout(expiry4);secret='';output.textContent='';output.hidden=true};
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
    if(start.hidden){clearFields();switchPage(false)}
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
  // Only an explicit tap hands the key to a password manager. Its origin comes
  // from the browser. Never encode a key in a URL, a link or form submission.
  const label=resume?.entryLabel||entryAlias196(generation196+(rotating?1:0))||'Fajranto '+T('odzyskiwanie|recovery|відновлення')+' '+crypto.randomUUID().slice(0,8);
  if(!existing)draft.entryLabel=label;
  const domain=location.host;
  const canStore=()=>window.top===window&&window.isSecureContext&&typeof window.PasswordCredential==='function'&&typeof navigator.credentials?.store==='function';
  const warning=T('Menedżer może synchronizować klucz na innych urządzeniach. Zachowaj osobny wpis, bez zmiany hasła do konta.|Your manager may sync the key to other devices. Keep a separate entry without changing your account password.|Менеджер може синхронізувати ключ на інших пристроях. Створіть окремий запис, не змінюючи пароль облікового запису.');
  if(existing)guide._entryName=label;
  const manager=btn191(start,T('Zapisz w menedżerze haseł|Save in password manager|Зберегти в менеджері паролів'),'manager191','orange',requestStore);
  manager.prepend(icon191('key'));
  if(entryAlias196()&&!existing&&!rotating)node191(start,'div',T('Nazwa wpisu w Hasłach|Entry in Passwords|Запис у Паролях')+' · '+label,'recoveryEntry196');
  const consent=node191(start,'p',warning,'managerNote');consent.id='managerNote';manager.setAttribute('aria-describedby',consent.id);
  if(rotating)node191(start,'p',T('Masz 10 minut na wymianę klucza. Po każdym przełączeniu okna wróć do tej karty w ciągu 2 minut.|You have 10 minutes to replace the key. After each switch, return to this tab within 2 minutes.|На заміну ключа є 10 хвилин. Щоразу після перемикання повертайтеся на цю вкладку протягом 2 хвилин.'),'managerNote');
  const pair=node191(start,'div','','pair');
  btn191(pair,T('Kopiuj klucz|Copy key|Копіювати ключ'),'copy191','',copy).prepend(icon191('copy'));
  if(firstSetup196){
   pair.classList.add('single6');
   const more=node191(start,'details','','wizardMore');
   node191(more,'summary',T('Inny sposób zapisu|Other ways to save|Інші способи збереження'));
   btn191(more,T('Zapisz klucz do pliku|Save key to a file|Зберегти ключ у файлі'),'download191','',download).prepend(icon191('down'))
  }else btn191(pair,T('Plik z kluczem|Key file|Файл ключа'),'download191','',download).prepend(icon191('down'));
  const info=node191(start,'div','','info');info.append(icon191('lock'));
  node191(info,'span',T('Tylko Ty masz ten klucz. Fajranto nie może go odzyskać za Ciebie.|Only you have this key. Fajranto cannot recover it for you.|Цей ключ є лише у вас. Fajranto не зможе його відновити.'));
  const verifyLabel=firstSetup196?T('Klucz zapisany · dalej|Key saved · Continue|Ключ збережено · Далі'):T('Sprawdź zapisany klucz|Verify saved key|Перевірити збережений ключ');
  function proceed(){
   if(!live()||existing)return;
   if(rotating){draft.saveView4=false;dropDraft4(draft);show('rotate',draft);return}
   if(!firstSetup196||!ready190()){tell(T('Zaczekaj na połączenie z chmurą i spróbuj ponownie.|Wait for the cloud connection and try again.|Дочекайтеся з’єднання з хмарою та спробуйте ще раз.'));return}
   mask(true);pauseSave4(draft,true);show(true,draft)
  }
  if(!existing)btn191(start,verifyLabel,'saved182',firstSetup196?'orange':'go',proceed).append(icon191('next'));
  const ua=navigator.userAgent||'';
  const platform=/android/i.test(ua)?'android':(/iPad|iPhone|iPod/.test(ua)||/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?'ios':'desktop';
  const apple6=entryAlias196()&&!rotating&&platform==='ios'&&!canStore();
  if(apple6){
   manager.replaceChildren(icon191('copy'),T('Kopiuj klucz i przejdź do zapisu|Copy key and continue|Скопіювати ключ і продовжити'));
   consent.textContent=T('Klucz trafi do schowka. Nazwa i adres są już przygotowane.|The key will be copied to the clipboard. The name and website are ready.|Ключ буде скопійовано до буфера обміну. Назва й адреса вже готові.');
   const more=firstSetup196?start.querySelector('.wizardMore'):node191(start,'details','','wizardMore');
   if(!firstSetup196){node191(more,'summary',T('Inny sposób zapisu|Other ways to save|Інші способи збереження'));pair.before(more)}
   more.append(pair);
   if(firstSetup196){
    start.querySelector('.lead').textContent=T('Zapisz klucz w Hasłach, żeby odzyskać historię na nowym urządzeniu.|Save your key in Passwords to recover your history on a new device.|Збережіть ключ у «Паролях», щоб відновити історію на новому пристрої.');
    const saved=$('saved182');
    saved.className='go';saved.textContent=T('Mam już zapisany klucz|I already saved the key|Ключ уже збережено');
   }
  }
  const platforms={
   ios:[T('iPhone lub iPad|iPhone or iPad|iPhone або iPad'),T('Hasła Apple|Apple Passwords|Паролі Apple'),T('W aplikacji Hasła wybierz Wszystkie i stuknij +.|In Passwords, open All and tap +.|У програмі «Паролі» виберіть «Усі» та торкніться +.')],
   android:['Android',T('Menedżer haseł Google|Google Password Manager|Менеджер паролів Google'),T('W Menedżerze haseł Google wybierz „Dodaj hasło”.|Choose Add password in Google Password Manager.|Виберіть «Додати пароль» у Менеджері паролів Google.')],
   desktop:[T('Komputer|Computer|Комп’ютер'),T('Menedżer haseł w przeglądarce|Browser password manager|Менеджер паролів браузера'),T('Otwórz menedżer haseł w przeglądarce i dodaj nowy wpis.|Open the browser password manager and add a new entry.|Відкрийте менеджер паролів браузера та додайте новий запис.')]
  };
  let busyStore=false,clearFields=()=>{};
  const clearKey=clearSecret191;
  clearSecret191=()=>{clearFields();clearKey()};
  const helpLabel=T('Brak propozycji zapisu? Dodaj ręcznie|No save prompt? Add manually|Немає пропозиції зберегти? Додайте вручну');
  function appleNext6(){
   btn191(guide,existing?T('Gotowe|Done|Готово'):T('Mam klucz w Hasłach · dalej|Saved in Passwords · Continue|Збережено в «Паролях» · Далі'),'savedWizard','orange',existing?()=>{if(live())dismiss()}:proceed)
  }
  function appleGuide4(){
   heading(guide,'key',T('Dodaj wpis ręcznie|Add an entry manually|Додати запис вручну'),T('W Hasłach wybierz „+” i dodaj osobny wpis dla Fajranto. W polu hasła zapisz klucz odzyskiwania.|In Passwords, tap + to create a separate entry for Fajranto. Enter your recovery key as the password.|У «Паролях» натисніть «+», щоб додати окремий запис для Fajranto. У полі пароля введіть ключ відновлення.'),'guideTitle191');
   const list=node191(guide,'div','','copyList4');
   const note=node191(guide,'p',T('Po każdym przełączeniu wróć w ciągu 2 minut. Nie odświeżaj strony.|Return within 2 minutes each time you switch apps. Do not reload the page.|Після кожного переходу повертайтеся протягом 2 хвилин. Не оновлюйте сторінку.'),'copyFeedback4');
   note.setAttribute('role','status');
   function item(id,name,value){
    const b=btn191(list,'',id,'copyItem4',async()=>{
     if(!live())return;
     try{
      await navigator.clipboard.writeText(value||secret);
      if(!live()||!b.isConnected)return;
      guide.dataset.copied=id;
      mark(id);
      note.textContent=value?T('Skopiowano. Wklej w polu „'+name+'” w Hasłach i wróć tutaj.|Copied. Paste into the “'+name+'” field in Passwords, then return here.|Скопійовано. Вставте в поле «'+name+'» у «Паролях» і поверніться сюди.'):T('Skopiowano klucz. Wklej go jako hasło, zapisz wpis i wróć tutaj.|Key copied. Paste it as the password, save the entry and return here.|Ключ скопійовано. Вставте його як пароль, збережіть запис і поверніться сюди.')
     }catch{
      if(!live()||!b.isConnected)return;
      if(value)note.textContent=T('Przytrzymaj tekst i skopiuj go ręcznie.|Press and hold the text to copy it manually.|Натисніть і утримуйте текст, щоб скопіювати його вручну.');
      else{switchPage(false);tell(T('Wybierz „Pokaż” i skopiuj klucz ręcznie.|Select Show and copy the key manually.|Виберіть «Показати» та скопіюйте ключ вручну.'))}
     }
    });
    const caption=node191(b,'span');
    node191(caption,'b',value?name:T('Hasło|Password|Пароль'));
    node191(caption,'span',value||T('Klucz odzyskiwania|Recovery key|Ключ відновлення')).dir='ltr';
    const icon=node191(b,'span','','copyIcon4');icon.append(icon191('copy'));
    b.setAttribute('aria-label',value?T('Kopiuj|Copy|Копіювати')+' · '+name+' · '+value:T('Kopiuj klucz odzyskiwania|Copy recovery key|Скопіювати ключ відновлення'))
   }
   function mark(id){
    for(const b of list.children){
     const active=b.id===id;
     b.classList.toggle('copied4',active);
     b.lastChild.replaceChildren(icon191(active?'check':'copy'))
    }
   }
   item('copySite4',T('Witryna|Website|Вебсайт'),domain);
   item('copyName4',T('Użytkownik|Username|Ім’я користувача'),label);
   item('copyGuide191',T('Hasło|Password|Пароль'),'');
   if(resume?.copied){guide.dataset.copied=resume.copied;mark(resume.copied)}
   appleNext6();
   btn191(guide,T('Wróć do klucza|Back to key|Назад до ключа'),'managerBack191','go',()=>switchPage(false));
   switchPage(true)
  }
  // Safari chooses whether to offer a save after a user-filled form.
  // This is a local key check only. No action URL, named controls or server post.
  function appleSave6(check,resuming){
   const help=check?T('Jeśli iPhone zapyta o zapis, potwierdź go tylko dla wpisu poniżej. Nie zastępuj hasła do innego konta.|If your iPhone offers to save it, confirm only for the entry below. Do not replace another account’s password.|Якщо iPhone запропонує збереження, підтвердьте лише для запису нижче. Не замінюйте пароль іншого облікового запису.'):
    resuming?T('Wklej skopiowany klucz ponownie. Po powrocie pole jest puste dla bezpieczeństwa.|Paste the copied key again. For your security the field is empty when you return.|Вставте скопійований ключ ще раз. З міркувань безпеки після повернення поле буде порожнім.'):
    T('Klucz skopiowany. Przytrzymaj pole klucza, wybierz „Wklej” i stuknij „Sprawdź klucz”. Safari może wtedy zaproponować zapis.|Key copied. Press and hold the key field, select Paste, then tap Verify key. Safari may offer to save it.|Ключ скопійовано. Утримуйте поле ключа, виберіть «Вставити» та натисніть «Перевірити ключ». Safari може запропонувати збереження.');
   heading(guide,'key',check?T('Sprawdź wpis w Hasłach|Check the entry in Passwords|Перевірте запис у «Паролях»'):T('Zapisz w Hasłach|Save in Passwords|Збережіть у «Паролях»'),help,'guideTitle191');
   const site=node191(guide,'div','','managerSite');
   site.append(icon191('lock'));node191(site,'b',domain).dir='ltr';
   if(check){
    node191(guide,'div',label,'entryName');
    node191(guide,'p',existing?T('To Twój obecny klucz. Jeśli przejdziesz do Haseł, wróć w ciągu 2 minut.|This is your current key. If you switch to Passwords, return within 2 minutes.|Це ваш поточний ключ. Якщо відкриєте «Паролі», поверніться протягом 2 хвилин.'):T('W kolejnym kroku wybierzesz zapisany klucz. Jeśli przejdziesz do Haseł, wróć w ciągu 2 minut.|Select the saved key in the next step. If you switch to Passwords, return within 2 minutes.|На наступному кроці виберіть збережений ключ. Якщо відкриєте «Паролі», поверніться протягом 2 хвилин.'),'managerNote');
    appleNext6()
   }else{
    const form=node191(guide,'form','','managerForm');
    form.method='dialog';form.id='managerForm';form.autocomplete='on';
    const user=node191(node191(form,'label',T('Użytkownik|Username|Ім’я користувача')),'input');
    user.id='entryName191';user.type='text';user.autocomplete='username';user.value=label;user.readOnly=true;
    const pass=node191(node191(form,'label',T('Klucz odzyskiwania|Recovery key|Ключ відновлення')),'input');
    pass.id='entryKey191';pass.type='password';pass.autocomplete='current-password';
    pass.placeholder=T('Przytrzymaj i wybierz „Wklej”|Press and hold to paste|Утримуйте й виберіть «Вставити»');pass.maxLength=100;pass.spellcheck=false;
    pass.setAttribute('autocapitalize','off');pass.setAttribute('autocorrect','off');pass.enterKeyHint='done';
    const error=node191(form,'div');error.id='saveHint6';error.setAttribute('role','status');
    pass.setAttribute('aria-describedby',error.id);
    pass.oninput=()=>{error.textContent='';pass.removeAttribute('aria-invalid')};
    const submit=btn191(form,T('Sprawdź klucz|Verify key|Перевірити ключ'),'saveAuto191','orange',null);
    submit.type='submit';submit.prepend(icon191('key'));
    clearFields=()=>{form.remove();pass.value='';user.value='';clearFields=()=>{}};
    form.onsubmit=e=>{
     e.preventDefault();
     if(!live()||!form.isConnected)return;
     if(user.value!==label||!pass.value||normalize191(pass.value)!==normalize191(secret)){
      error.textContent=pass.value?T('Ten wpis nie pasuje. Wklej klucz z tego kroku.|The entry does not match. Paste the key from this step.|Запис не збігається. Вставте ключ із цього кроку.'):T('Najpierw wklej klucz odzyskiwania.|Paste the recovery key first.|Спочатку вставте ключ відновлення.');
      user.value=label;pass.value='';pass.setAttribute('aria-invalid','true');pass.focus();return
     }
     handoff('checked6')
    }
   }
   btn191(guide,check?T('Brak propozycji? Dodaj ręcznie|No prompt? Add manually|Немає пропозиції? Додайте вручну'):T('Dodaj ręcznie|Add manually|Додати вручну'),'manualSave6','go',()=>handoff('apple'));
   btn191(guide,T('Wróć do klucza|Back to key|Назад до ключа'),'managerBack191','go',()=>{clearFields();switchPage(false)});
   switchPage(true)
  }
  function handoff(stage){
   if(!live()&&!(stage==='resume'&&resume?.guide&&(existing||original)&&unlocked()&&sid===session&&secret))return;
   clearFields();guide.replaceChildren();
   const resuming=stage==='resume';
   if(resuming&&(original||apple6))stage=resume.stage||'check';
   if(apple6&&!['paste6','checked6'].includes(stage))stage='apple';
   guide.dataset.stage=stage;
   if(stage==='apple')return appleGuide4();
   if(apple6)return appleSave6(stage==='checked6',resuming);
   const formStep=stage==='form',failed=stage==='failed';
   const headline=formStep?T('Zapisz klucz w Hasłach|Save a separate entry|Збережіть окремий запис'):failed?T('Dodaj klucz ręcznie|Add the key manually|Додайте ключ вручну'):T('Sprawdź wpis w hasłach|Check the saved entry|Перевірте запис у паролях');
   const lead=formStep?T('Przeglądarka może zaproponować zapis dla tej strony. Wybierz „Dalej” i potwierdź zapis, jeśli się pojawi. Nie zmieniaj klucza.|Your browser may offer to save this entry for the current site. Continue and accept the prompt if shown. Keep the key unchanged.|Браузер може запропонувати зберегти запис для цього сайту. Виберіть «Далі» й підтвердьте запит, якщо він з’явиться. Не змінюйте ключ.'):
    failed?T('Przeglądarka nie potwierdziła zapisu. Sprawdź najpierw, czy ten wpis już istnieje.|Your browser didn’t confirm saving. First check whether the entry already exists.|Браузер не підтвердив збереження. Спершу перевірте, чи запис уже існує.'):
    T('Jeśli pojawi się pytanie o zapis, potwierdź. Sprawdź, czy w menedżerze widzisz ten wpis.|Accept the save prompt if shown. Check that you can find this entry in your manager.|Підтвердьте запит на збереження, якщо він з’явиться. Перевірте цей запис у менеджері.');
   heading(guide,'key',headline,lead,'guideTitle191');
   const site=node191(guide,'div','','managerSite');
   site.append(icon191('lock'));node191(site,'b',domain).dir='ltr';
   if(formStep){
    // Local AutoFill fallback. No named controls, navigation, or network action.
    // The browser may not offer to save programmatically filled passwords.
    const form=node191(guide,'form','','managerForm');form.method='dialog';form.id='managerForm';form.autocomplete='on';
    const user=node191(node191(form,'label',T('Nazwa wpisu|Entry name|Назва запису')),'input');
    user.type='text';user.id='entryName191';user.autocomplete='username';user.value=label;user.readOnly=true;
    const pass=node191(node191(form,'label',T('Klucz odzyskiwania|Recovery key|Ключ відновлення')),'input');
    pass.type='password';pass.id='entryKey191';pass.autocomplete='new-password';pass.spellcheck=false;pass.value=secret;
    clearFields=()=>{pass.value='';user.value='';form.remove();clearFields=()=>{}};
    const restoreField=()=>{
     if(!live()||!pass.isConnected)return;
     if(pass.value!==secret||user.value!==label){
      pass.value=secret;user.value=label;
      tell(T('Zachowaj ten klucz. Nie zastępuj go nowym hasłem.|Keep this key. Don’t replace it with a new password.|Залиште цей ключ. Не замінюйте його новим паролем.'))
     }
    };
    pass.addEventListener('input',restoreField);user.addEventListener('input',restoreField);
    const submit=btn191(form,T('Dalej · sprawdź wpis|Continue and check entry|Далі · перевірити запис'),'saveAuto191','orange',null);
    submit.type='submit';submit.prepend(icon191('key'));
    form.onsubmit=e=>{
     e.preventDefault();
     if(!live()||!form.isConnected)return;
     if(pass.value!==secret||user.value!==label){restoreField();return}
     handoff('check')
    }
   }else node191(guide,'div',label,'entryName');
   if(!existing&&!formStep)btn191(guide,verifyLabel,'savedWizard','orange',proceed).append(icon191('next'));
   const manual=node191(guide,'details','','wizardMore');manual.id='manual191';
   node191(manual,'summary',failed?T('Zapis ręczny|Manual save|Збереження вручну'):helpLabel);
   const holder=node191(manual,'div');
   function select(kind,focus){
    holder.replaceChildren();
    for(const [id,[name,app,how]] of Object.entries(platforms)){
     const selected=id===kind,outer=selected?node191(holder,'div','','guide'):holder;
     const b=btn191(outer,'','','mode'+(selected?' active':''),()=>{if(!selected)select(id,true)});
     b.dataset.platform=id;b.setAttribute('aria-expanded',String(selected));b.append(icon191(id));
     const caption=node191(b,'div');node191(caption,'b',name);node191(caption,'span',app);
     b.append(icon191(selected?'check':'next'));
     if(!selected)continue;
     const list=node191(outer,'div','','steps');
     [T('Skopiuj klucz.|Copy the key.|Скопіюйте ключ.'),how,
      T('Jeśli potrzebny jest adres, użyj|If a website is required, use|Якщо потрібна адреса, вкажіть')+' '+domain+'. '+T('Wpisz nazwę|Use the name|Назва')+' „'+label+'”. '+T('Wklej klucz jako hasło. Zapisz i wróć tutaj.|Paste the key as the password. Save and return here.|Вставте ключ як пароль. Збережіть і поверніться сюди.')
     ].forEach((line,i)=>{const item=node191(list,'div');node191(item,'i',String(i+1));node191(item,'span',line)});
     btn191(outer,T('Skopiuj klucz|Copy key|Скопіювати ключ'),'copyGuide191','orange',copy).prepend(icon191('copy'))
    }
    if(focus)holder.querySelector('.active').focus()
   }
   select(resume?.platform||platform,false);manual.open=failed||!!resume?.manual;
   if(formStep)btn191(manual,verifyLabel,'savedWizard','go',proceed).append(icon191('next'));
   btn191(guide,T('Wróć do klucza|Back to key|Назад до ключа'),'managerBack191','go',()=>{clearFields();switchPage(false)}).prepend(icon191('back'));
   switchPage(true)
  }
  async function requestStore(){
   if(!live()||busyStore)return;
   if(!existing&&!draft.live()){
    mask(true);tell(T('Sesja wygasła. Wróć i zacznij od nowa.|Session expired. Go back and start again.|Сеанс завершено. Поверніться й почніть спочатку.'));return
   }
   mask(true);
   if(window.top!==window||!window.isSecureContext)return handoff('failed');
   if(apple6){
    // Only this explicit button can copy. Reopening a view never touches the clipboard.
    manager.disabled=busyStore=true;
    try{
     await navigator.clipboard.writeText(secret);
     if(live()&&!start.hidden)handoff('paste6')
    }catch{
     if(live()&&!start.hidden){
      handoff('apple');
      guide.querySelector('.copyFeedback4').textContent=T('Nie udało się skopiować klucza. Wróć do klucza i wybierz „Pokaż”.|Could not copy the key. Go back to your key and select Show.|Не вдалося скопіювати ключ. Поверніться до ключа й виберіть «Показати».')
     }
    }finally{manager.disabled=busyStore=false}
    return
   }
   if(!canStore())return handoff('form');
   if(!confirm(T('Przekazać klucz do menedżera haseł jako|Send the key to the password manager as|Передати ключ у менеджер паролів як')+' „'+label+'” ('+domain+')? '+warning)||!live())return;
   manager.disabled=busyStore=true;
   try{
    await navigator.credentials.store(new PasswordCredential({id:label,name:label,password:secret}));
    handoff('check')
   }catch{handoff('failed')}
   finally{manager.disabled=busyStore=false}
  }
  // Resuming must never send a second request to a password manager.
  if(resume?.guide)handoff('resume');
  action(existing?closeLabel:T('Anuluj|Cancel|Скасувати'),()=>{if(!running){if(rotating||existing)dismiss();else show(false)}},'back182')
 }
 let interruption6=0;
 function leaveWizard(){d.removeAttribute('data-wizard')}
 function wizardProgress(step){
  d.dataset.wizard=String(step);
  const label=add('div','');label.className='wizardTop';
  label.append(icon191('shield'));
  node191(label,'b',T('Ważne · Bezpieczeństwo|Important · Security|Важливо · Безпека'));
  node191(label,'span',T('Krok '+step+' z 3|Step '+step+' of 3|Крок '+step+' з 3'));
  const line=add('div','');line.className='wizardTrack';line.setAttribute('aria-hidden','true');
  for(let i=1;i<=3;i++)node191(line,'i','',i<=step?'on':'')
 }
 function showSetup(sid){
  wizardProgress(1);
  const h=add('h2',T('Zaszyfruj historię w chmurze|Encrypt your cloud history|Зашифруйте історію у хмарі'),'title182');h.tabIndex=-1;
  add('p',T('Szyfrowanie jest opcjonalne. Możesz nadal dodawać i zmieniać godziny. Wrócisz tu przez ikonę kłódki.|Encryption is optional. You can still add and edit work hours. Use the lock icon to return to setup.|Шифрування необов’язкове. Ви зможете додавати й змінювати години роботи. Щоб повернутися до налаштування, натисніть значок замка.'));
  add('p',T('Najpierw zaktualizuj i zsynchronizuj Fajranto na wszystkich używanych urządzeniach. Sprawdź kopię w sekcji „Kopie i odzyskiwanie danych”.|First update and sync Fajranto on every device you use. Check your backup in Backups & recovery.|Спершу оновіть і синхронізуйте Fajranto на всіх своїх пристроях. Перевірте копію в розділі резервного копіювання й відновлення.'));
  const plan=add('ol','','plan5');
  for(const item of [T('Utwórz klucz odzyskiwania|Create your recovery key|Створіть ключ відновлення'),T('Zapisz go w menedżerze haseł|Save it in your password manager|Збережіть його в менеджері паролів'),T('Potwierdź klucz i włącz szyfrowanie|Confirm the key and enable encryption|Підтвердьте ключ і ввімкніть шифрування')])node191(plan,'li',item);
  add('p',T('Zachowaj klucz w bezpiecznym miejscu. Jeśli stracisz go i wszystkie połączone urządzenia, możesz utracić dostęp do historii.|Keep the key safe. If you lose the key and all linked devices, you may lose access to your history.|Зберігайте ключ у безпечному місці. Якщо втратите ключ і всі підключені пристрої, можете втратити доступ до історії.')).className='wizardNotice';
  const msg=add('p','','preflight195');msg.setAttribute('role','status');
  const actions=add('div','');actions.className='wizardButtons';
  const go=btn191(actions,T('Utwórz klucz|Create key|Створити ключ'),'begin182','primary',()=>begin195(sid,go,msg));
  go.prepend(icon191('key'));
  const more=add('details','');more.className='wizardMore';
  node191(more,'summary',T('Jak to działa?|How does this work?|Як це працює?'));
   node191(more,'p',T('Po włączeniu E2EE urządzenie zaszyfruje godziny, stawki, L4 i ustawienia przed wysłaniem. Do tego czasu administrator bazy może je odczytać.|With E2EE your device encrypts hours, rates, sick leave and settings before upload. Until then the database administrator can read them.|З E2EE пристрій шифрує години, ставки, лікарняні й налаштування до надсилання. До цього їх може читати адміністратор бази.'));
   node191(more,'p',T('Na nowym urządzeniu zaloguj się na to samo konto Google. Użyj klucza odzyskiwania lub zatwierdź dostęp na zaufanym urządzeniu. Starsze wersje aplikacji przestaną zapisywać dane w chmurze.|On a new device, sign in with the same Google account. Use your recovery key or approve access on a trusted device. Older versions of the app will no longer save to the cloud.|На новому пристрої ввійдіть у той самий обліковий запис Google. Скористайтеся ключем відновлення або підтвердьте доступ на довіреному пристрої. Старі версії застосунку більше не зберігатимуть дані в хмарі.'));
   node191(more,'p',T('Sam klucz nie zastąpi logowania do konta. Nie wysyłaj go nikomu, także Lumi.|You still need to sign in to your account. Never send the key to anyone, including Lumi.|Навіть із ключем потрібно увійти в обліковий запис. Нікому не надсилайте ключ, навіть Lumi.'));
   node191(more,'p',T('Fajranto sprawdzi odczyt przed włączeniem szyfrowania i po nim. E2EE historii w chmurze nie obejmuje danych lokalnych, eksportów, Pets, metadanych konta ani powiadomień.|Fajranto verifies the cloud copy before and after activation. Cloud history encryption does not cover local data, exports, Pets, account metadata or notifications.|Fajranto перевірить читання даних до й після активації. Шифрування історії в хмарі не охоплює локальні дані, експорт, Pets, метадані облікового запису й сповіщення.'));
  deferButton();
  if(d.open)h.focus({preventScroll:true})
 }
 // Only first setup goes through this check. Resuming a key screen, recovery
 // and rotation must keep their existing sessions and never issue a second key.
 async function begin195(sid,go,msg){
  const epoch=epoch189,handle=db;
  const live=()=>sid===session&&epoch===epoch189&&db===handle&&d.open&&unlocked()&&mode==='pilot'&&!running;
  if(!live()||go.disabled)return;
  if(!ready190())return waitForSync190();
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
   // Only the revision identifier is needed here. Migrate still checks the payload.
   const data=reply.token?{token:reply.token}:(await Access8.legacy()).data,error=null;
   if(!live())return;
   if(error||!data?.token||!localReady6())throw Error('sync');
   if(!ready190()||(data?.token??null)!==(state.token??null))return waitForSync190();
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
  requested190=false;clearTimeout(timer);
  if(mode==='pilot'&&(!access196||Temp8.enabled))return;
  const sid=++session,missing=mode==='active'&&!device,rotating=step==='rotate'&&!missing;
  leaveWizard();stopHold();wipe191();d.replaceChildren();d.classList.remove('save191');d.setAttribute('aria-labelledby','title182');
  if(pending191&&pending191!==draft)forgetPaused191();
  pending191=draft;if(draft)draft.paused=false;
  if(window.Temp8?.enabled&&!missing){
   add('h2',T('Sesja tymczasowa|Temporary session|Тимчасовий сеанс'),'title182');
   add('p',device?T('W tej sesji nie można zatwierdzać urządzeń ani wymieniać klucza.|You cannot approve devices or replace your key in this session.|У цьому сеансі не можна підтверджувати пристрої або замінювати ключ.'):T('Najpierw skonfiguruj dostęp na swoim telefonie.|Set up access on your phone first.|Спочатку налаштуйте доступ на телефоні.'));
   action(T('Zakończ sesję|End session|Завершити сеанс'),()=>Temp8.end());
   if(device)action(T('Zamknij|Close|Закрити'),()=>dismiss());
  }else if(mode==='active'&&device&&!rotating){
   if(resume?.copy&&resume.value)saveScreen191(sid,false,resume.value,resume);
   else manageKey(sid,!!resume?.checked&&!resume.expired)
  }else if(!step&&!missing){
   showSetup(sid)
  }else if(!globalThis.isSecureContext||!crypto.subtle){
   add('h2',T('Wymagana bezpieczna przeglądarka z Web Crypto.|Secure browser with Web Crypto required.|Потрібен захищений браузер із Web Crypto.'),'title182');deferButton()
  }else if(!missing&&draft?.resumable&&resume?.draft4){
   if(!rotating)wizardProgress(2);
   draft.saveView4=true;
   if(resume.value)saveScreen191(sid,rotating,'',resume,draft);
   else{
    add('h2',T('Zapis klucza wstrzymany|Key saving paused|Збереження ключа призупинено'),'title182');
    add('p',T('Minął czas na powrót lub karta została zablokowana. Klucz zniknął z tego ekranu. Nie utworzyliśmy nowego klucza.|Your return window expired or the tab was locked. The key is hidden. No new key was created.|Час повернення минув або вкладку заблоковано. Ключ приховано. Нового ключа не створено.'));
    add('p',T('Jeśli klucz jest już w Hasłach, możesz go potwierdzić. W przeciwnym razie zacznij ponownie.|If the key is already in your password manager, you can confirm it. Otherwise start again.|Якщо ключ уже збережено в менеджері паролів, підтвердьте його. Інакше почніть знову.'));
    action(T('Mam zapisany klucz|I saved the key|Ключ збережено'),()=>{if(rotating&&!draft.live())return rotationExpired8();draft.saveView4=false;show(rotating?'rotate':true,draft)},'verifySaved4').className='primary';
    action(rotating?T('Wróć do zarządzania kluczem|Back to key management|До керування ключем'):T('Wróć do przygotowania|Back to setup|Назад до налаштування'),()=>show(false),'back182')
   }
  }else if(!missing&&!draft){
   if(!rotating)wizardProgress(2);
   saveScreen191(sid,rotating)
  }else{
   if(!missing&&!rotating)wizardProgress(3);else add('strong',missing?T('Dane zabezpieczone|Protected data|Захищені дані'):T('Krok 2 z 2|Step 2 of 2|Крок 2 з 2'));
   add('h2',missing?restore:!rotating?T('Potwierdź zapisany klucz|Confirm your saved key|Підтвердьте збережений ключ'):T('Sprawdź zapisany klucz|Verify your saved key|Перевірте збережений ключ'),'title182');
   if(missing){
    if(access196){
    add('p',T('Logowanie zakończone. Aby otworzyć zaszyfrowaną historię, zatwierdź dostęp na zaufanym telefonie. Porównaj cyfry na obu ekranach lub pod kłódką wybierz „Skanuj kod QR”.|You’re signed in. To open encrypted history, approve access on your trusted phone. Compare the numbers on both screens or select Scan QR code under the lock icon.|Ви ввійшли. Щоб відкрити зашифровану історію, підтвердьте доступ на довіреному телефоні. Порівняйте цифри на обох екранах або виберіть «Сканувати QR-код» під значком замка.'));
    const link=action(T('Połącz z zaufanym urządzeniem|Link with a trusted device|З’єднатися з довіреним пристроєм'),async()=>{
     if(running||link.disabled)return;
     link.disabled=true;
     try{await Access8.request()}finally{link.disabled=false}
    },'linkDevice8');link.className='primary';
    if(Temp8.enabled){
     add('p',T('Nie wpisuj tu klucza odzyskiwania. Sesja trwa do godziny. Kończy się po zamknięciu lub odświeżeniu karty albo po 90 sekundach bez kontaktu z serwerem, np. gdy karta jest w tle. Niewysłane zmiany przepadną.|Do not enter your recovery key here. This session lasts up to one hour. It ends when you close or reload this tab, or after 90 seconds without server contact, including in the background. Unsynced changes will be lost.|Не вводьте тут ключ відновлення. Сеанс триває до години. Він завершиться після закриття чи оновлення вкладки або через 90 секунд без зв’язку із сервером, зокрема у фоновому режимі. Ненадіслані зміни буде втрачено.'));
     action(T('Zakończ sesję|End session|Завершити сеанс'),()=>Temp8.end(),'exitTmp8');
     if(!d.open)d.showModal();return
    }
   }
   }
   add('p',missing?T('Nie masz telefonu? Użyj klucza odzyskiwania zapisanego dla Fajranto.|No phone? Use the recovery key you saved for Fajranto.|Немає телефону? Скористайтеся ключем відновлення, збереженим для Fajranto.'):
    !rotating?T('Wybierz zapisany wpis „'+entryAlias196()+'”. Pozostań online do zakończenia sprawdzania.|Choose the saved entry “'+entryAlias196()+'”. Stay online until verification is complete.|Виберіть збережений запис «'+entryAlias196()+'». Залишайтеся онлайн до завершення перевірки.'):
    T('Otwórz zapisaną kopię i wklej klucz, aby sprawdzić, czy możesz go użyć. Jeśli nie masz kopii, wróć i zacznij od nowa.|Paste the key from your saved copy to make sure it works. If you have no copy, go back and start again.|Вставте ключ зі збереженої копії для перевірки. Якщо її немає, поверніться і почніть спочатку.'));
   if(rotating)add('p',replaceWarning+' '+keepOldKey);
   const field=keyField(draft),msg=add('p','','msg182');msg.setAttribute('role','status');
   paste191(field,msg,sid);
   const go=action(rotating?replaceKey:missing?restore:T('Włącz szyfrowanie i sprawdź zapis|Enable encryption and verify save|Увімкнути шифрування й перевірити запис'),async()=>{
    if(go.disabled||running||!unlocked()||sid!==session)return;
    if(!missing&&!rotating){
     if(mode!=='pilot'||pending193)return;
     if(!draft.live()){msg.textContent=T('Próba wygasła. Wybierz „Wstecz” i zacznij od nowa.|Setup expired. Select Back and start again.|Час налаштування минув. Виберіть «Назад» і почніть знову.');return}
     if(!ready190()||!localReady6()){msg.textContent=T('Połącz się z internetem i zaczekaj na synchronizację. Zachowaj klucz.|Connect to the internet and wait for sync. Keep the key.|Підключіться до інтернету й дочекайтеся синхронізації. Збережіть ключ.');return}
    }
    if(!navigator.onLine){msg.textContent=offline;return}
    if(missing&&(syncing||busy||recovering645)){
     msg.textContent=T('Trwa synchronizacja. Poczekaj chwilę i ponownie wybierz „Odzyskaj dostęp”.|Sync in progress. Wait a moment and choose “Recover access” again.|Триває синхронізація. Зачекайте й знову натисніть «Відновити доступ».');
     return
    }
    const at6=interruption6,value=field.value;field.value='';
    if(!missing){
     if(!draft.live()){msg.textContent=T('Sesja wygasła. Wróć i zacznij od nowa.|Session expired. Go back and start again.|Сеанс завершено. Поверніться й почніть спочатку.');return}
     go.disabled=true;
     const expected=await draft.proof,provided=await proof191(value).catch(()=>null);
     go.disabled=false;
     if(!unlocked()||sid!==session||running)return;
     if(pending191!==draft||!expected||!provided||!draft.live()||!expected.every((byte,i)=>byte===provided[i])){
      msg.textContent=T('Klucz nie pasuje. Wybierz zapisany klucz z tej próby.|Key does not match. Choose the key you saved during this setup.|Ключ не збігається. Виберіть ключ, збережений під час цього налаштування.');return
     }
     if(!rotating&&(pending191!==draft||interruption6!==at6||!ready190()||!localReady6()||mode!=='pilot')){
      msg.textContent=T('Potwierdzenie przerwane. Po synchronizacji wybierz ten sam klucz ponownie.|Confirmation interrupted. Select the same key again after sync.|Підтвердження перервано. Після синхронізації виберіть той самий ключ.');return
     }
    }
    if(draft?.resumable)dropDraft4(draft);
    running=true;go.disabled=true;msg.textContent=T('Weryfikacja…|Verifying…|Перевірка…');
    const ensure=session189();
    const guard=()=>{ensure();if(sid!==session||!unlocked())throw Error('cancel')};
    const progress=text=>{
     if(sid!==session||!unlocked()||!d.open)return;
     msg.textContent=text;go.textContent=T('Trwa sprawdzanie…|Checking…|Перевірка…')
    };
    try{
     if(syncing||busy||recovering645||(!missing&&conflictRow))throw Error('pending');
     if(missing){
      const rowKey=access196?await Access8.recover(value,guard):{row:await rpc('read')};
      const {row}=rowKey,key=access196?rowKey.key:await Vault182.unlock(scope,value,row.box);
      guard();const verified=await decode(row,await trial(key));guard();
      await keep189(row,key,ensure);ensure();
      // Recovery only unlocks the remote version. Never decide which side wins here.
      if(conflictRow)showConflict158(verified)
     }else if(rotating)await rotate(value,guard);else await migrate(value,guard,draft,progress);
     guard();fetching191=missing&&!known&&!conflictRow;renderStatus();dismiss();
     if(!missing&&!rotating)receipt6();
     if(rotating){
      const done=access196?T('Klucz wymieniony. Wszystkie inne sesje, także tymczasowe, straciły dostęp do chmury. Na swoich urządzeniach zaloguj się ponownie, jeśli to konieczne. Zatwierdź dostęp tutaj lub użyj nowego klucza.|Key replaced. All other sessions, including temporary ones, lost cloud access. Sign in again on your devices if prompted. Approve access here or use your new key.|Ключ замінено. Усі інші сеанси, зокрема тимчасові, втратили доступ до хмари. За потреби знову увійдіть на своїх пристроях. Підтвердьте доступ тут або скористайтеся новим ключем.'):
       T('Klucz wymieniony. Na pozostałych urządzeniach wpisz nowy klucz.|Key replaced. Enter the new key on your other devices.|Ключ замінено. Введіть новий ключ на інших пристроях.');
      alert(done+' '+keepOldKey);
     }
     try{localStorage.removeItem(reminder())}catch{}
    }catch(e){
     if(sid!==session)return;
     if(!missing&&!rotating){
      if(mode==='active'&&!device){
       running=false;show();
       if($('msg182'))$('msg182').textContent=T('Szyfrowanie jest włączone. Nie potwierdziliśmy jeszcze odczytu na tym urządzeniu. Wybierz ten sam klucz, by sprawdzić dostęp.|Encryption is on. We have not verified access on this device yet. Choose the same key to check.|Шифрування ввімкнено. Читання на цьому пристрої ще не підтверджено. Для перевірки виберіть той самий ключ.');
       return
      }
      if(pending193){
       wipe191();forgetPaused191();d.replaceChildren();
       const cut=!navigator.onLine;
       const title=add('h2',cut?T('Przerwa wykryta|Connection interrupted|Зв’язок перервано'):T('Czekamy na potwierdzenie|Waiting for confirmation|Чекаємо на підтвердження'),'title182');
       add('p',cut?T('Zachowaj klucz Fajranto. Zamknij tę kartę, włącz internet i otwórz ponownie Fajranto. Gdy pojawi się „Odzyskaj dostęp”, wybierz ten sam klucz z Haseł.|Keep your Fajranto key. Close this tab, go online and reopen Fajranto. When you see Recover access, choose the same key from your password manager.|Збережіть ключ Fajranto. Закрийте вкладку, підключіться до інтернету й відкрийте Fajranto знову. Коли побачите «Відновити доступ», виберіть той самий ключ із менеджера паролів.'):pendingText193,'pending193').setAttribute('role','status');
       title.tabIndex=-1;d.scrollTop=0;title.focus({preventScroll:true});
       action(closeLabel,()=>dismiss(),'close193');return
      }
      if(mode==='legacy'){stopSetup194();return}
      if(mode!=='pilot'){dismiss();return}
      go.textContent=T('Włącz szyfrowanie i sprawdź zapis|Enable encryption and verify save|Увімкнути шифрування й перевірити запис');
      if(['verification','stale','different','changed','pending'].includes(e.message)){
       go.disabled=e.message==='changed';
       msg.textContent=e.message==='verification'?T('Nie udało się odczytać próbnego zapisu. Szyfrowanie nie zostało włączone. Zachowaj klucz i spróbuj ponownie.|Could not read the trial save. Encryption is still off. Keep the key and try again.|Не вдалося прочитати пробний запис. Шифрування не ввімкнено. Збережіть ключ і спробуйте ще раз.'):
        e.message==='changed'?T('Dane zmieniły się w innej karcie. Odśwież aplikację i ponów konfigurację.|Data changed in another tab. Reload the app and restart setup.|Дані змінилися в іншій вкладці. Оновіть застосунок і повторіть налаштування.'):
        T('Nie potwierdziliśmy zgodności danych. Zaczekaj na synchronizację i spróbuj ponownie.|The data could not be matched. Wait for sync and try again.|Не вдалося підтвердити відповідність даних. Дочекайтеся синхронізації й спробуйте ще раз.');
       return
      }
     }
     go.disabled=rotating;msg.textContent=rotating?T('Wymiana niepotwierdzona. Zachowaj oba klucze, zamknij okno i sprawdź klucz po synchronizacji.|Replacement unconfirmed. Keep both keys, close this window and check the key after syncing.|Заміну не підтверджено. Збережіть обидва ключі, закрийте вікно й перевірте ключ після синхронізації.'):missing?T('Sprawdź klucz i połączenie. Nie zastąpiono lokalnych danych.|Check key and connection. Local data was not replaced.|Перевірте ключ і з’єднання. Локальні дані не замінено.'):T('Nie potwierdzono aktywacji. Sprawdź synchronizację i połączenie. Zachowaj klucz i sprawdź stan w Prywatności.|Activation unconfirmed. Check sync and connection. Keep the key and check Privacy.|Активацію не підтверджено. Перевірте синхронізацію і зв’язок. Збережіть ключ і перевірте статус.')
    }finally{
     running=false;
     if(valid()){
      renderStatus();
      // A failed unlock leaves the prompt open and history locked.
      // No extra background read should race the user's next attempt.
      if(missing&&!device)window.Access8?.clearPending();
      if(!missing||device||sid!==session||!d.open)schedule69(100)
     }
    }
   },'confirm182');go.className='primary';
   if(!missing)action(T('Wstecz|Back|Назад'),()=>{
    if(running)return;
    if(mode==='active')dismiss();
    else if(draft?.firstSetup196&&draft.live())restoreSave4(draft,true);
    else show(false)
   },'back182');else{deferButton();action(T('Centrum synchronizacji|Sync center|Центр синхронізації'),()=>{if(!running){dismiss();window.System612?.sync?.()}},'syncLink191')}
  }
  if(resume){
   const input=$('recovery182');
   if(input&&!resume.copy)input.value=resume.value;
   resume.value='';
   if(resume.expired)$('msg182').textContent=T('Po dłuższej przerwie pole zostało wyczyszczone. Wklej klucz ponownie.|The field was cleared after a pause. Paste your key again.|Після перерви поле очищено. Вставте ключ знову.')
  }
  const wasOpen=d.open;
  if(!d.open)d.showModal();
  if(wasOpen&&d.dataset.wizard&&!resume){const heading=$('title182');heading.tabIndex=-1;heading.focus({preventScroll:true})}
  d.scrollTop=resume&&!resume.expired?resume.scroll:0
 }
 // Fajranto accepts only an explicit key confirmation and a verified cloud round trip.
 // The local file export is optional. Do not mark one as downloaded or checked.
 async function migrate(secret,guard,draft,progress){
  const ensure=session189(),snapshot=state,revision=state.rev,base=state.base,next=crypto.randomUUID();
  const check=()=>{
   guard();
   if(!access196||Temp8.enabled||!entryAlias196()||!base||!draft?.firstSetup196||pending191!==draft||!draft.live()||
    mode!=='pilot'||!ready190()||!localReady6()||state!==snapshot||state.rev!==revision||
    state.base!==base||state.token!==base)throw Error('pending')
  };
  check();progress(T('Porównuję historię na urządzeniu z chmurą…|Comparing your history with the cloud copy…|Порівнюємо історію на пристрої з копією у хмарі…'));
  const plain=structuredClone(pack(snapshot));validate(plain);
  const {data,error}=await Access8.legacy();
  check();if(error||data?.token!==base)throw Error('stale');
  if(!sameSync158(plain,data.payload))throw Error('different');
  const key=await Vault182.create(scope,secret),box=await Vault182.seal(scope,next,plain,key);
  let row,recovered;
  try{
   check();progress(T('Sprawdzam, czy klucz otwiera próbny zapis…|Checking that the key opens the trial save…|Перевіряємо, чи відкриває ключ пробний запис…'));
   const staged=await rpc('stage193',base,next,box,secret);
   check();if(staged?.token!==next)throw Error('verification');
   row=await rpc('verify193',base,next);check();
   if(row?.token!==next||!sameSync158(row.box,box))throw Error('verification');
   // Use the re-entered key and the envelope from the server. Probe a stored
   // device key before permitting the single atomic activation.
   try{
    recovered=await Vault182.unlock(scope,secret,row.box);
    const opened=await decode(row,await trial(recovered));
    if(!sameSync158(opened.payload,plain))throw Error('verification')
   }catch{throw Error('verification')}
  }catch(error){
   guard();
   if(mode==='pilot'&&navigator.onLine&&error.message!=='pending'){
    try{await status()}catch{}
    guard()
   }
   throw error
  }
  check();
  // Catch edits committed by another tab while the user was saving the key.
  const storedState=await new Promise((ok,no)=>{
   const tx=db.transaction('data','readonly'),get=tx.objectStore('data').get('all');
   tx.oncomplete=()=>ok(get.result);tx.onabort=()=>no(Error('storage'))
  });
  check();
  if(!storedState?snapshot.rev!==0||base!==null:(storedState.rev!==snapshot.rev||(storedState.token??null)!==base||
    (storedState.base??null)!==base||!sameSync158(exportState(storedState),exportState(snapshot))))throw Error('changed');
  if(!sameSync158(pack(state),plain))throw Error('changed');
  progress(T('Włączam szyfrowanie historii…|Enabling history encryption…|Вмикаємо шифрування історії…'));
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
  progress(T('Odczytuję zaszyfrowaną historię z chmury…|Reading encrypted history from the cloud…|Читаємо зашифровану історію з хмари…'));
  // Only retry a read. Never retry commit. A transport failure can
  // follow a successful server write, particularly on mobile networks.
  let remote;
  try{remote=await rpc('read')}catch(error){
   ensure();if(!navigator.onLine||error.message!=='sync')throw error;
   remote=await rpc('read')
  }
  ensure();
  if(remote?.token!==next||!sameSync158(remote.box,box))throw Error('readback');
  const readKey=await Vault182.unlock(scope,secret,remote.box);
  const readBack=await decode(remote,readKey);ensure();
  if(!sameSync158(readBack.payload,plain))throw Error('readback');
  await keep189(remote,readKey,ensure);ensure();renderStatus();
  if(state!==snapshot||snapshot.rev!==revision||busy||snapshot.token!==base||snapshot.base!==base)throw Error('changed');
  await acknowledge({...snapshot},next,plain);ensure();
  if(state.base!==next||state.token!==next||!sameSync158(pack(state),plain))throw Error('changed')
 }
 d.oncancel=e=>e.preventDefault();button.onclick=()=>show();
 function hide(){
  if(!d.open)return;
  pauseSave4(pending191);
  pauseActive191();
  const preserve=!!((!running||pending191?.existingView)&&pending191?.live());
  if(preserve)pending191.paused=true;
  dismiss(preserve);schedule()
 }
 // Preserve the prompt, never a populated key field, during a short app switch.
 const keepWizard=()=>d.open&&valid()&&mode==='pilot'&&
  ((!running&&!!$('recovery182'))||(pending193&&!!$('pending193')))&&
  !document.body.classList.contains('guarded')&&!$('gate26').open;
 document.addEventListener('visibilitychange',()=>{
  if(document.hidden){
   interruption6++;clearReceipt6();
   if(keepWizard()){
    if(!$('recovery182'))return;
    $('recovery182').value='';
    if($('confirm182').disabled)$('msg182').textContent=T('Próba przerwana. Wybierz ponownie zapisany klucz.|Setup interrupted. Choose your saved key again.|Спробу перервано. Знову виберіть збережений ключ.')
   }else hide()
  }
  else if(d.open&&!unlocked())hide();
  else offer()
 });
 window.addEventListener('pagehide',e=>{hide();if(!e.persisted)forgetPaused191()});
 window.addEventListener('pageshow',schedule);
 let guarded190=document.body.classList.contains('guarded');
 new MutationObserver(()=>{
  const wasGuarded=guarded190;guarded190=document.body.classList.contains('guarded');
  if(guarded190&&pending191?.resumable)dropDraft4(pending191);
  if(d.open&&!unlocked()&&!keepWizard())hide();
  else if(wasGuarded&&!guarded190)schedule()
 }).observe(document.body,{attributes:true,attributeFilter:['class']});
 async function start(){
  if(!ownerId)return;
  if(scope&&scope!==ownerId)endSession();
  if(!scope)awaiting190=!known;
  scope=ownerId;button.disabled=false;const ensure=session189();
  if(access196)Access8.init({
   current:()=>valid()&&mode==='active'?device:null,
   missing:()=>valid()&&mode==='active'&&!device,
   async accept(row,key,check){
    check();ensure();
    if(running||busy||recovering645||!unlocked())throw Error('busy');
    running=true;
    try{
     const verified=await decode(row,await trial(key));check();ensure();
     await keep189(row,key,()=>{check();ensure()});ensure();
     if(conflictRow)showConflict158(verified);
     fetching191=!known&&!conflictRow;renderStatus();dismiss()
    }finally{running=false;if(valid())schedule69(100)}
   },
   rotate:()=>{if(known&&!busy&&!syncing&&!conflictRow&&state.token&&state.token===state.base)show('rotate');else alert(T('Poczekaj na synchronizację i spróbuj ponownie.|Wait for sync and try again.|Дочекайтеся синхронізації й спробуйте ще раз.'))},
   repair:()=>show()
  });
  renderStatus();
  try{
   if(navigator.onLine)await status();
   else if(!invalidDevice){const local=await stored();ensure();if(local){mode='active';device=local;window.Access8?.bind(local);renderStatus()}}
  }catch{}
  await window.Intro13?.ready;
  try{ensure();offer()}catch{}
 }
 function endSession(){
  clearReceipt6();pending193=false;showLocal191=fetching191=false;
  rollout202=needsSync202=false;firstCheck202=null;
  requested190=awaiting190=false;epoch189++;checking=null;clear188();
  window.Access8?.reset();scope='';generation196=1;device=null;invalidDevice=false;mode='unknown';clearTimeout(timer);dismiss();locked191();
  button.hidden=true;button.disabled=true
 }
 async function verifyExport5(secret){
  const ensure=session189(),saved=device;
  const current=()=>{
   try{ensure();return !!saved&&saved.wrap===device?.wrap&&mode==='active'&&unlocked()&&!running}
   catch{return false}
  };
  if(!current())throw Error('locked');
  await Vault182.unlock(scope,secret,saved);
  if(!current())throw Error('stale');
  return current
 }
 return Object.freeze({start,read,write,entryAlias196,verifyExport5,afterSync,endSession,openRecovery191,backupChecked,get pending(){return pending193},
  get rollout202(){return rollout202&&mode==='pilot'&&!!valid()},
  // Let the key screen reopen before Passport shows a pending daily reward.
  get resumingSetup4(){return !!(pending191?.paused&&(pending191.resumable||pending191.existingView))},
  get deferBackupAward(){return mode==='pilot'&&!!valid()&&(d.open||!!pending191||due())},
  get active(){return mode==='active'},get locked(){return mode==='active'&&!device},get running(){return running},get mode(){return mode}})
})();
