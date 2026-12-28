'use strict';
// Secure Data Foundation: only user-requested backup files. No persistent keys,
// no network calls, and no change to the live store or cloud wire format.
const Secure181=(()=>{
 const FORMAT='fajranto-secure-backup',VERSION=1,ITERATIONS=600000,MAX_PLAIN=20000000;
 const MAX_FILE=4*Math.ceil((MAX_PLAIN+16)/3)+1024;
 const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
 const fixed={format:FORMAT,version:VERSION,kdf:'PBKDF2-SHA256',iterations:ITERATIONS,cipher:'AES-256-GCM'};
 const keys=[...Object.keys(fixed),'salt','iv','ciphertext'];
 const available=()=>!!(globalThis.isSecureContext&&globalThis.crypto?.subtle&&globalThis.crypto?.getRandomValues);
 const isEnvelope=x=>!!x&&typeof x==='object'&&Object.prototype.hasOwnProperty.call(x,'format')&&x.format===FORMAT;
 function base64(bytes){
  let s='';for(let i=0;i<bytes.length;i+=16384)s+=String.fromCharCode(...bytes.subarray(i,i+16384));
  return btoa(s)
 }
 function from64(s,max,exact){
  if(typeof s!=='string'||s.length>4*Math.ceil(max/3)||s.length%4!==0||!/^[A-Za-z0-9+/]*={0,2}$/.test(s))throw Error('format');
  const raw=atob(s);
  if(raw.length>max||exact!==undefined&&raw.length!==exact||btoa(raw)!==s)throw Error('format');
  return Uint8Array.from(raw,c=>c.charCodeAt(0))
 }
 function checkPassword(p){
  if(typeof p!=='string'||p.length>1024||Array.from(p).length<16||!p.trim())throw Error('password')
 }
 function inspect(x){
  if(!isEnvelope(x)||Array.isArray(x)||Object.keys(x).length!==keys.length||keys.some(k=>!Object.prototype.hasOwnProperty.call(x,k))||Object.entries(fixed).some(([k,v])=>x[k]!==v))throw Error('format');
  const salt=from64(x.salt,16,16),iv=from64(x.iv,12,12),ciphertext=from64(x.ciphertext,MAX_PLAIN+16);
  if(ciphertext.length<16)throw Error('format');
  return {salt,iv,ciphertext}
 }
 // Canonical header and purpose are authenticated, independent of JSON key order.
 const aad=x=>encoder.encode(JSON.stringify({...fixed,salt:x.salt,iv:x.iv}));
 async function key(password,salt,usage){
  checkPassword(password);const bytes=encoder.encode(password);
  try{
   const material=await crypto.subtle.importKey('raw',bytes,'PBKDF2',false,['deriveKey']);
   return await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:ITERATIONS},material,{name:'AES-GCM',length:256},false,[usage])
  }finally{bytes.fill(0)}
 }
 async function seal(data,password){
  if(!available())throw Error('unavailable');checkPassword(password);
  const bytes=encoder.encode(JSON.stringify(data));
  try{
   if(bytes.length>MAX_PLAIN)throw Error('size');
   const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
   const header={...fixed,salt:base64(salt),iv:base64(iv)};
   const secret=await key(password,salt,'encrypt');
   const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(header),tagLength:128},secret,bytes);
   return {...header,ciphertext:base64(new Uint8Array(ciphertext))}
  }finally{bytes.fill(0)}
 }
 async function unseal(x,password){
  if(!available())throw Error('unavailable');
  const {salt,iv,ciphertext}=inspect(x);
  const secret=await key(password,salt,'decrypt');
  const plaintext=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData:aad(x),tagLength:128},secret,ciphertext));
  try{return JSON.parse(decoder.decode(plaintext))}finally{plaintext.fill(0)}
 }
 return Object.freeze({available,isEnvelope,inspect,seal,unseal,MAX_FILE,MAX_PLAIN})
})();
if(typeof module!=='undefined'&&module.exports)module.exports=Secure181;
if(typeof window!=='undefined'){
 window.Secure181=Secure181;
 // A dedicated short-lived password prompt; cancellation/background/lock discards the result.
 const words181={
  title:['Szyfrowana kopia zapasowa','Encrypted backup','Зашифрована резервна копія'],
  create:['Pobierz szyfrowaną kopię','Download encrypted backup','Завантажити зашифровану копію'],
  restore:['Wczytaj kopię z pliku','Restore from file','Відновити з файлу'],
  note:['Kopia jest szyfrowana na urządzeniu przed pobraniem. Dane aplikacji i chmura nie są jeszcze szyfrowane end-to-end.','The backup is encrypted on this device before download. App data and cloud sync are not yet end-to-end encrypted.','Копія шифрується на пристрої перед завантаженням. Дані застосунку й хмари ще не мають наскрізного шифрування.'],
  exportHelp:['Użyj długiego, unikalnego hasła (co najmniej 16 znaków, najlepiej kilka losowych słów). Nie używaj PIN-u. Bez tego hasła nie odzyskasz pliku.','Use a long, unique passphrase (at least 16 characters, ideally several random words). Do not use the PIN. Without it the file cannot be recovered.','Використайте довгий унікальний пароль (щонайменше 16 символів, бажано кілька випадкових слів). Не використовуйте PIN. Без пароля файл не відновити.'],
  importHelp:['Wpisz hasło tej kopii. Po odszyfrowaniu potwierdzisz przywrócenie danych.','Enter this backup’s passphrase. You will confirm restoration after decryption.','Введіть пароль цієї копії. Після розшифрування підтвердьте відновлення даних.'],
  password:['Hasło kopii','Backup passphrase','Пароль копії'],
  repeat:['Powtórz hasło','Repeat passphrase','Повторіть пароль'],
  decrypt:['Odszyfruj','Decrypt','Розшифрувати'],
  cancel:['Anuluj','Cancel','Скасувати'],
  working:['Przetwarzanie lokalne…','Processing locally…','Локальна обробка…'],
  passwordError:['Hasło musi mieć co najmniej 16 znaków. Oba hasła muszą być identyczne.','Use at least 16 characters and matching passphrases.','Пароль має містити щонайменше 16 символів. Обидва паролі мають збігатися.'],
  decodeError:['Nie udało się odczytać kopii. Sprawdź hasło i plik. Dane pozostają bez zmian.','Could not read the backup. Check the passphrase and file. Data is unchanged.','Не вдалося прочитати копію. Перевірте пароль і файл. Дані не змінено.'],
  encodeError:['Nie utworzono kopii. Sprawdź dostępne miejsce i limit danych 20 MB.','Backup not created. Check available space and the 20 MB data limit.','Копію не створено. Перевірте вільне місце й ліміт даних 20 МБ.'],
  unsupported:['Szyfrowanie kopii niedostępne w tej przeglądarce lub bez bezpiecznego połączenia.','Backup encryption unavailable in this browser or without a secure connection.','Шифрування копії недоступне в цьому браузері або без безпечного з’єднання.']
 };
 const t=k=>loc312(...words181[k]);
 const canUse=()=>!!db&&!stopped&&!exiting&&!document.hidden&&!document.body.classList.contains('guarded');
 let active=null,processing=false;
 const d=document.createElement('dialog');d.id='secureBackup181';d.setAttribute('aria-labelledby','secureTitle181');
 const form=document.createElement('form');form.noValidate=true;
 const make=(tag,id,text)=>{const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;return n};
 const title=make('h2','secureTitle181',t('title')),help=make('p','secureHelp181');
 function input(label,id){
  const wrap=make('label',null,t(label)),n=make('input',id);n.type='password';n.maxLength=1024;n.autocomplete='off';n.spellcheck=false;n.autocapitalize='none';n.required=true;wrap.append(n);return [wrap,n]
 }
 const [pLabel,p]=input('password','securePass181'),[rLabel,r]=input('repeat','secureRepeat181');
 const error=make('p','secureError181');error.setAttribute('role','status');error.setAttribute('aria-live','polite');
 const actions=make('div');actions.className='row';
 const cancel=make('button','secureCancel181',t('cancel')),submit=make('button','secureSubmit181');cancel.type='button';submit.type='submit';submit.className='primary';actions.append(cancel,submit);
 form.append(title,help,pLabel,rLabel,error,actions);d.append(form);document.body.append(d);
 function finish(value=null){
  const task=active;if(!task)return;
  active=null;p.value=r.value='';error.textContent='';submit.disabled=false;form.removeAttribute('aria-busy');
  if(d.open)d.close();
  task.resolve(value)
 }
 function request(mode,operation){
  if(active||processing||!canUse())return Promise.resolve(null);
  if(!Secure181.available()){alert(t('unsupported'));return Promise.resolve(null)}
  return new Promise(resolve=>{
   active={mode,operation,resolve,owner:ownerId,running:false};
   p.value=r.value='';p.autocomplete=mode==='export'?'new-password':'off';r.autocomplete='new-password';rLabel.hidden=mode!=='export';r.disabled=mode!=='export';
   help.textContent=mode==='check'?loc312('Sprawdzimy plik bez przywracania danych.','We will check the file without restoring data.','Перевіримо файл без відновлення даних.'):t(mode==='export'?'exportHelp':'importHelp');submit.textContent=t(mode==='export'?'create':'decrypt');error.textContent='';
   d.showModal();p.focus()
  })
 }
 form.onsubmit=async e=>{
  e.preventDefault();const task=active;if(!task||task.running)return;
  if(!canUse()||task.owner!==ownerId)return finish();
  let pass=p.value;
  if(Array.from(pass).length<16||!pass.trim()||task.mode==='export'&&r.value!==pass){error.textContent=t(task.mode==='export'?'passwordError':'decodeError');return}
  p.value=r.value='';task.running=true;processing=true;submit.disabled=true;form.setAttribute('aria-busy','true');error.textContent=t('working');
  try{
   const result=await task.operation(pass);
   if(active===task)finish(canUse()&&task.owner===ownerId?result:null)
  }catch{
   if(active===task){task.running=false;submit.disabled=false;form.removeAttribute('aria-busy');error.textContent=t(task.mode==='export'?'encodeError':'decodeError');p.focus()}
  }finally{pass='';processing=false}
 };
 cancel.onclick=()=>finish();
 d.oncancel=e=>{e.preventDefault();finish()};
 d.addEventListener('close',()=>{if(!d.open)finish()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)finish()});
 window.addEventListener('pagehide',()=>finish());
 // The lock may appear while crypto is running or before the password is entered.
 new MutationObserver(()=>{if(active&&(!canUse()||$('gate26').open))finish()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.SecureBackup181=Object.freeze({
  async read(envelope){
   Secure181.inspect(envelope);
   return request('import',async password=>{const x=await Secure181.unseal(envelope,password);validate(x,true);return exportState(x)})
  }
 });
 const exportButton=$('secureExport181'),restoreButton=$('secureRestore181');
 exportButton.textContent=t('create');restoreButton.textContent=t('restore');$('secureBackupNote181').textContent=t('note');
 exportButton.disabled=!Secure181.available();
 if(!Secure181.available())$('secureBackupNote181').textContent=t('unsupported')+' '+t('note');
 restoreButton.onclick=()=>{if(canUse()&&toolsReady)$('file').click()};
 exportButton.onclick=async()=>{
  if(!canUse()||!toolsReady||busy)return;
  const scope=ownerId;let revision;
  const result=await request('export',password=>{revision=state.rev;const snapshot=exportState(state);validate(snapshot);return Secure181.seal(snapshot,password)});
  if(!result||!canUse()||ownerId!==scope)return;
  const a=make('a');a.download='Fajranto-'+iso(new Date())+'.secure.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify(result)],{type:'application/json'}));
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);meta({exported:Date.now(),exportRev187:revision,snooze187:0});B01.event('copy')
 };

 const hint=make('p'),later=make('button'),check=make('button'),picker187=make('input'),status=make('p');
 hint.id='hint187';later.id='later187';check.id='check187';status.id='status187';status.setAttribute('role','status');
 later.type=check.type='button';later.hidden=true;
 later.textContent=loc312('Przypomnij za 24 godziny','Remind me in 24 hours','Нагадати через 24 години');
 later.onclick=()=>{if(canUse()&&toolsReady)meta({snooze187:Date.now()+86400000})};
 check.textContent=loc312('Sprawdź szyfrowaną kopię bez przywracania','Check encrypted backup without restoring','Перевірити зашифровану копію без відновлення');
 picker187.type='file';picker187.hidden=true;picker187.id='checkFile187';picker187.accept='.json,application/json';
 check.disabled=!Secure181.available();
 exportButton.before(hint);exportButton.after(check,picker187,status,later);
 check.onclick=()=>{if(canUse()&&toolsReady&&!busy){status.textContent='';picker187.click()}};
 $('backup617').addEventListener('close',()=>status.textContent='');
 picker187.onchange=async()=>{
  const file=picker187.files[0],scope=ownerId,handle=db;picker187.value='';
  const ready=()=>canUse()&&ownerId===scope&&handle===db&&$('backup617').open;
  if(!file||!ready()||busy||check.disabled)return;
  check.disabled=true;
  try{
   if(file.size>Secure181.MAX_FILE)throw Error();
   const envelope=JSON.parse(await file.text());Secure181.inspect(envelope);
   if(!ready())return;
   const data=await request('check',async password=>{
    const x=await Secure181.unseal(envelope,password);validate(x,true);return exportState(x)
   });
   if(!data||!ready())return;
   if(busy){
    status.textContent=loc312('Trwa zapis. Po jego zakończeniu sprawdź plik ponownie.','Saving changes. Check the file again when saving finishes.','Триває збереження. Після завершення перевірте файл ще раз.');return
   }
   const live=exportState(state);
   if(JSON.stringify(data)!==JSON.stringify(live)){
    // The first download can itself earn a Passport achievement. Explain the
    // difference, but only record a verified backup for an exact match.
    const withoutProgress=x=>JSON.stringify({...x,look:{...x.look,beta01:undefined}});
    if(withoutProgress(data)===withoutProgress(live)){
     status.textContent=loc312('Różni się tylko postęp w Passport. Pierwsze pobranie kopii może dodać osiągnięcie. Pobierz i sprawdź nową kopię, aby potwierdzić pełną zgodność.','Only Passport progress differs. The first download can earn an achievement. Download and check a new backup to confirm a full match.','Відрізняється лише прогрес у Passport. Перше завантаження копії може додати досягнення. Завантажте й перевірте нову копію, щоб підтвердити повний збіг.');return
    }
    status.textContent=loc312('Plik można odczytać. Dane różnią się od bieżących. Niczego nie przywrócono.','Readable file. Data differs from the current data. Nothing restored.','Файл читається. Дані відрізняються від поточних. Нічого не відновлено.');return
   }
   const revision=state.rev,token=state.token??null;
   meta({checkedRev188:revision,checkedToken193:token,checkedAt188:Date.now(),confirmed:Date.now(),confirmedRev187:revision,snooze187:0},()=>{
    if(!ready())return;
    if(state.rev===revision&&(state.token??null)===token&&!busy){
     status.textContent=loc312('Plik można odczytać. Dane są zgodne. Niczego nie przywrócono.','Readable file. Data matches. Nothing restored.','Файл читається. Дані збігаються. Нічого не відновлено.');
     window.E2EE182?.backupChecked?.()
    }else status.textContent=loc312('Dane się zmieniły. Pobierz i sprawdź nową kopię.','Data changed. Download and check a new backup.','Дані змінилися. Завантажте й перевірте нову копію.')
   })
  }catch{if(ready())status.textContent=loc312('Wybierz prawidłowy plik szyfrowanej kopii Fajranto.','Select a valid encrypted Fajranto backup.','Виберіть дійсну зашифровану копію Fajranto.')}
  finally{check.disabled=false}
 }
}
