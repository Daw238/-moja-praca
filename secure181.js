'use strict';
// Secure Data Foundation: only user-requested backup files. No persistent keys,
// no network calls, and no change to the live store or cloud wire format.
const Secure181=(()=>{
 const FORMAT='fajranto-secure-backup',VERSION=1,ITERATIONS=600000,MAX_PLAIN=20000000;
 const MAX_FILE=4*Math.ceil((MAX_PLAIN+16)/3)+1024;
 const encoder=new TextEncoder(),decoder=new TextDecoder('utf-8',{fatal:true});
 const fixed={format:FORMAT,version:VERSION,kdf:'PBKDF2-SHA256',iterations:ITERATIONS,cipher:'AES-256-GCM'};
 // The authenticated header chooses exactly one protection mode. V1 keeps
 // the original password bytes, including whitespace and letter case.
 const recoveryHeader={...fixed,version:2,protection:'recovery-key'};
 // A separate file type and KDF domain, never a fallback for an owner-bound V2.
 const emergencyHeader={...fixed,format:'fajranto-emergency-backup',protection:'recovery-key',destination:'local-guest'};
 const header=x=>x?.version===2?recoveryHeader:fixed;
 const forKey=x=>header(x)===recoveryHeader;
 function materialFor(spec,password){
  if(spec===fixed)return password;
  checkPassword(password);
  const code=password.replace(/[\s-]/g,'').toUpperCase();
  if(!/^[A-F0-9]{64}$/.test(code))throw Error('recovery');
  return (spec===emergencyHeader?'Fajranto/backup/emergency/v1/':'Fajranto/backup/v2/')+code
 }
 const available=()=>!!(globalThis.isSecureContext&&globalThis.crypto?.subtle&&globalThis.crypto?.getRandomValues);
 const isEmergency=x=>x?.format===emergencyHeader.format;
 const isEnvelope=x=>!!x&&typeof x==='object'&&Object.prototype.hasOwnProperty.call(x,'format')&&(x.format===FORMAT||isEmergency(x));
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
 function inspectFor(x,spec){
  const keys=[...Object.keys(spec),'salt','iv','ciphertext'];
  if(!isEnvelope(x)||Array.isArray(x)||Object.keys(x).length!==keys.length||keys.some(k=>!Object.prototype.hasOwnProperty.call(x,k))||Object.entries(spec).some(([k,v])=>x[k]!==v))throw Error('format');
  const salt=from64(x.salt,16,16),iv=from64(x.iv,12,12),ciphertext=from64(x.ciphertext,MAX_PLAIN+16);
  if(ciphertext.length<16)throw Error('format');
  return {salt,iv,ciphertext}
 }
 // Canonical header and purpose are authenticated, independent of JSON key order.
 const aad=(spec,x)=>encoder.encode(JSON.stringify({...spec,salt:x.salt,iv:x.iv}));
 async function key(password,salt,usage){
  checkPassword(password);const bytes=encoder.encode(password);
  try{
   const material=await crypto.subtle.importKey('raw',bytes,'PBKDF2',false,['deriveKey']);
   return await crypto.subtle.deriveKey({name:'PBKDF2',hash:'SHA-256',salt,iterations:ITERATIONS},material,{name:'AES-GCM',length:256},false,[usage])
  }finally{bytes.fill(0)}
 }
 async function sealFor(spec,data,password){
  if(!available())throw Error('unavailable');checkPassword(password);
  const bytes=encoder.encode(JSON.stringify(data));
  try{
   if(bytes.length>MAX_PLAIN)throw Error('size');
   const salt=crypto.getRandomValues(new Uint8Array(16)),iv=crypto.getRandomValues(new Uint8Array(12));
   const metadata={...spec,salt:base64(salt),iv:base64(iv)};
   const secret=await key(materialFor(spec,password),salt,'encrypt');
   const ciphertext=await crypto.subtle.encrypt({name:'AES-GCM',iv,additionalData:aad(spec,metadata),tagLength:128},secret,bytes);
   return {...metadata,ciphertext:base64(new Uint8Array(ciphertext))}
  }finally{bytes.fill(0)}
 }
 async function unsealFor(spec,x,password){
  if(!available())throw Error('unavailable');
  const {salt,iv,ciphertext}=inspectFor(x,spec),additionalData=aad(spec,x);
  const secret=await key(materialFor(spec,password),salt,'decrypt');
  const plaintext=new Uint8Array(await crypto.subtle.decrypt({name:'AES-GCM',iv,additionalData,tagLength:128},secret,ciphertext));
  try{return JSON.parse(decoder.decode(plaintext))}finally{plaintext.fill(0)}
 }
 const inspect=x=>inspectFor(x,header(x));
 const seal=(data,password,recovery=false)=>sealFor(recovery?recoveryHeader:fixed,data,password);
 const unseal=(x,password)=>unsealFor(header(x),x,password);
 const emergency=Object.freeze({
  isEnvelope:isEmergency,
  inspect:x=>inspectFor(x,emergencyHeader),
  seal:(data,secret)=>sealFor(emergencyHeader,data,secret),
  unseal:(x,secret)=>unsealFor(emergencyHeader,x,secret)
 });
 return Object.freeze({available,isEnvelope,inspect,forKey,seal,unseal,emergency,MAX_FILE,MAX_PLAIN})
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
 const availableSession=()=>!!db&&!stopped&&!exiting&&!document.body.classList.contains('guarded')&&!$('gate26').open;
 const canUse=()=>availableSession()&&!document.hidden;
 const guidedCheck=task=>task?.mode==='check'&&task.flow&&task.owner===ownerId&&availableSession()&&task.flow.current();
 // The file chooser or password manager can briefly hide a mobile tab.
 // Only wait on the current wizard. Detaching it releases any pending listener.
 function foreground(flow){
  if(!flow||!document.hidden||!flow.current())return;
  return new Promise(resolve=>{
   const resume=()=>{
    document.removeEventListener('visibilitychange',wake);
    flow.resume=null;resolve()
   };
   const wake=()=>{if(!document.hidden)resume()};
   flow.resume=resume;
   document.addEventListener('visibilitychange',wake)
  })
 }
 let active=null,processing=false;
 const d=document.createElement('dialog');d.id='secureBackup181';d.setAttribute('aria-labelledby','secureTitle181');
 let form,p,r;
 const make=(tag,id,text)=>{const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;return n};
 const title=make('h2','secureTitle181',t('title')),help=make('p','secureHelp181');
 const backupAlias='Fajranto – kopia';
 function input(label,id,creating){
  const wrap=make('label',null,t(label)),n=make('input',id);
  wrap.htmlFor=id;n.type='password';n.maxLength=1024;n.required=true;
  n.autocomplete=creating?'new-password':'current-password';
  n.spellcheck=false;n.autocapitalize='none';n.setAttribute('autocorrect','off');
  n.setAttribute('aria-describedby','secureHelp181 secureError181');
  wrap.append(n);return [wrap,n]
 }
 // Assemble a distinct form before attaching it, so the system never sees a
 // verification password and a hidden "new password" field in the same form.
 function prepareForm(mode,one){
  const creating=mode==='export';
  form=make('form',creating?'backupCreate181':'backupOpen181');
  form.method='dialog';form.noValidate=true;form.autocomplete='on';
  form.onsubmit=e=>e.currentTarget===form?submitPassword(e):e.preventDefault();
  const entry=make('label',null,loc312('Wpis w menedżerze haseł','Password manager entry','Запис у менеджері паролів'));
  const name=make('input','backupName181');
  name.type='text';name.readOnly=true;name.autocomplete='username';name.value=one?(window.E2EE182?.entryAlias196?.()||'Fajranto'):backupAlias;
  name.dir='ltr';name.tabIndex=-1;entry.htmlFor=name.id;entry.append(name);
  name.oninput=name.onchange=()=>{name.value=one?(window.E2EE182?.entryAlias196?.()||'Fajranto'):backupAlias};
  const [label,pass]=input('password','securePass181',creating);
  const [repeat,confirm]=input('repeat','secureRepeat181',true);
  if(one)label.firstChild.textContent=loc312('Klucz odzyskiwania','Recovery key','Ключ відновлення');
  p=pass;r=confirm;
  p.enterKeyHint=creating?'next':'done';r.enterKeyHint='done';
  // No named form values. Read the field only on an explicit local submit.
  pass.addEventListener('input',refreshError);pass.addEventListener('change',refreshError);
  pass.addEventListener('keydown',e=>{
   if(p===pass&&e.key==='Enter'&&!e.isComposing&&guidedCheck(active))submitPassword(e)
  });
  form.append(title,help,entry,label);
  if(creating)form.append(repeat);
  form.append(error,actions)
 }
 const error=make('p','secureError181');error.setAttribute('role','status');error.setAttribute('aria-live','polite');
 const actions=make('div');actions.className='row';
 const cancel=make('button','secureCancel181',t('cancel')),submit=make('button','secureSubmit181');cancel.type='button';submit.type='submit';submit.className='primary';actions.append(cancel,submit);
 document.body.append(d);
 function finish(value=null){
  const task=active;if(!task)return;
  active=null;p.value=r.value='';error.textContent='';submit.disabled=false;form.removeAttribute('aria-busy');
  // Keep the empty, disabled input out of all forms until the next prompt.
  p.disabled=true;form.remove();d.replaceChildren(p);
  if(task.flow){
   title.hidden=false;submit.onclick=null;submit.type='submit';
   const pending=task.mode==='check';
   task.flow.form(pending);
   if(pending)task.flow.feedback.textContent=loc312('Sprawdzam zgodność kopii…','Checking the backup…','Перевіряємо копію…')
  }else if(d.open)d.close();
  task.resolve(value)
 }
 function request(mode,operation,flow=null,one=false,live=null){
  if(active||processing||!canUse())return Promise.resolve(null);
  if(!Secure181.available()){alert(t('unsupported'));return Promise.resolve(null)}
  return new Promise(resolve=>{
   active={mode,operation,resolve,owner:ownerId,running:false,flow,one,live};
   d.replaceChildren();prepareForm(mode,one);
   const T=loc312;
   const checkTitle=T('Sprawdź kopię','Check backup','Перевірити копію');
   const checkAction=T('Sprawdź plik','Check file','Перевірити файл');
   const saveTitle=T('Pobierz kopię','Download backup','Завантажити копію');
   title.textContent=mode==='check'?checkTitle:one?(mode==='keyExport'?saveTitle:T('Otwórz kopię','Open backup','Відкрити копію')):t('title');
   help.textContent=mode==='check'?T('Wpisz osobne hasło użyte do zapisania tego pliku. Sprawdzimy go bez przywracania.','Enter the password used to save this file. We will check it without restoring data.','Введіть пароль, з яким збережено цей файл. Перевіримо його без відновлення даних.'):t(mode==='export'?'exportHelp':'importHelp');
   submit.textContent=mode==='check'?checkAction:t(mode==='export'?'create':'decrypt');error.textContent='';
   if(one){
    help.textContent=mode==='keyExport'?
     T('Wybierz zapisany klucz odzyskiwania. Sprawdzimy go na urządzeniu przed pobraniem.','Select your recovery key. We will check it on this device before downloading.','Виберіть ключ відновлення. Перед завантаженням перевіримо його на пристрої.'):
     T('Wpisz klucz odzyskiwania z chwili utworzenia pliku.','Enter the recovery key used to create the file.','Введіть ключ відновлення, що діяв під час створення файлу.')+' '+(mode==='check'?
     T('Sprawdzimy plik bez przywracania.','We will check the file without restoring it.','Перевіримо файл без відновлення.'):
     T('Dane zastąpisz dopiero po potwierdzeniu.','You will confirm before replacing data.','Дані буде замінено лише після підтвердження.'));
    if(mode==='keyExport')submit.textContent=saveTitle
   }
   if(mode==='emergencyExport'){
    title.textContent=submit.textContent=T('Pobierz kopię awaryjną','Download emergency backup','Завантажити аварійну копію');
    help.textContent=T('Wybierz bieżący klucz odzyskiwania. Każdy, kto ma ten plik i klucz, odczyta dane bez logowania. Przechowuj je osobno.','Select your current recovery key. Anyone with the file and key can read your data without signing in. Keep them separate.','Виберіть чинний ключ відновлення. Кожен, хто має файл і ключ, може прочитати дані без входу. Зберігайте їх окремо.')
   }else if(mode==='emergencyImport'||mode==='emergencyCheck'){
    const checking=mode==='emergencyCheck';
    title.textContent=checking?T('Sprawdź kopię awaryjną','Check emergency backup','Перевірити аварійну копію'):T('Otwórz kopię awaryjną','Open emergency backup','Відкрити аварійну копію');
    help.textContent=T('Wpisz klucz odzyskiwania z chwili utworzenia pliku.','Enter the recovery key used to create the file.','Введіть ключ відновлення, що діяв під час створення файлу.')+' '+(checking?
     T('Dane lokalne pozostaną bez zmian.','Local data will stay unchanged.','Локальні дані не зміняться.'):
     T('Przed zmianą danych lokalnych zobaczysz podsumowanie.','You will see a summary before replacing local data.','Перед заміною локальних даних ви побачите підсумок.'));
    submit.textContent=checking?checkAction:T('Odszyfruj na urządzeniu','Decrypt on this device','Розшифрувати на пристрої')
   }
   if(flow){
    if(!flow.live())return finish();
    title.hidden=true;
    if(mode==='check')submit.textContent=loc312('Sprawdź plik','Check file','Перевірити файл');
    if(mode==='check'){
     // In the guided check, a tap is a local action. Do not rely on a native
     // password form submission. Keyboard users can still submit with Enter.
     submit.type='button';submit.onclick=submitPassword
    }
    flow.slot.append(form);flow.form(true)
   }else{d.append(form);d.showModal()}
   p.focus()
  })
 }
 function refreshError(event){
  if(!active||active.running||event&&event.target!==p||!p.value||document.hidden||!error.textContent)return;
  error.textContent='';
  if(guidedCheck(active))active.flow.passwordReady()
 }
 function passwordProblem(task){
  error.textContent=task.one?(['keyExport','emergencyExport'].includes(task.mode)?loc312('Nie udało się utworzyć kopii. Sprawdź bieżący klucz i stan synchronizacji.','Could not create the backup. Check your current key and sync status.','Не вдалося створити копію. Перевірте чинний ключ і стан синхронізації.'):loc312('Sprawdź plik i klucz użyty do jego utworzenia. Dane pozostają bez zmian.','Check the file and the key used to create it. Your data is unchanged.','Перевірте файл і ключ, з яким його створено. Дані не змінено.')):t(task.mode==='export'?'encodeError':'decodeError');
  if(guidedCheck(task)){
   task.flow.passwordError();
   error.tabIndex=-1;
   if(canUse())error.focus({preventScroll:true})
  }else if(canUse())p.focus()
 }
 async function submitPassword(e){
  e.preventDefault();const task=active;if(!task||task.running)return;
  if(!canUse()||task.owner!==ownerId||task.flow&&!task.flow.live()||task.live&&!task.live())return finish();
  let pass=p.value;
  if(task.one&&!/^[a-f0-9]{64}$/i.test(pass.replace(/[\s-]/g,''))){passwordProblem(task);return}
  if(Array.from(pass).length<16||!pass.trim()||task.mode==='export'&&r.value!==pass){if(guidedCheck(task))passwordProblem(task);else error.textContent=t(task.mode==='export'?'passwordError':'decodeError');return}
  p.value=r.value='';task.running=true;processing=true;submit.disabled=true;form.setAttribute('aria-busy','true');error.textContent=t('working');
  if(guidedCheck(task)){p.blur();task.flow.verifying()}
  try{
   const work=task.operation(pass);pass='';
   const result=await work;
   if(active===task&&guidedCheck(task))await foreground(task.flow);
   if(active===task)finish(canUse()&&task.owner===ownerId&&(!task.flow||task.flow.live())&&(!task.live||task.live())?result:null)
  }catch{
   if(active===task&&task.live&&!task.live())return finish();
   if(active===task){task.running=false;submit.disabled=false;form.removeAttribute('aria-busy');passwordProblem(task)}
  }finally{pass='';processing=false}
 };
 cancel.onclick=()=>finish();
 d.oncancel=e=>{e.preventDefault();finish()};
 d.addEventListener('close',()=>{if(!d.open&&!active?.flow)finish()});
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden){
   if(guidedCheck(active))refreshError();
   return
  }
  if(!guidedCheck(active))return finish();
  // Never retain an unsubmitted password. An in-flight check only returns
  // a result bound to the current session, not the contents of the file.
  const hadInput=!!p.value;
  if(hadInput)p.value='';
  if(hadInput&&!active.running)error.textContent=loc312('Plik jest wybrany. Wpisz ponownie hasło kopii.','File selected. Enter the backup password again.','Файл вибрано. Введіть пароль копії ще раз.')
 });
 window.addEventListener('pagehide',()=>finish());
 // The lock may appear while crypto is running or before the password is entered.
 new MutationObserver(()=>{if(active&&(!availableSession()||document.hidden&&!guidedCheck(active)))finish()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 const checkSession9=new MutationObserver(()=>{if(active?.live&&!active.live())finish()});
 for(const panel of [$('backup617'),$('gate26')])checkSession9.observe(panel,{subtree:true,attributes:true,attributeFilter:['open']});
 // Account identity is encrypted inside the file. The draft key itself
 // is never serialized or returned from these operations.
 async function openFile5(envelope,secret,account){
  let x=await Secure181.unseal(envelope,secret);
  if(Secure181.forKey(envelope)){
   if(!account||x?.owner!==account)throw Error('account');
   x=x.data
  }
  validate(x,true);
  return x
 }
 async function makeFile5(secret,live,emergency=false){
  const owner=ownerId,handle=db,revision=state.rev,token=state.token??null;
  const check=()=>{if(!owner||owner!==ownerId||db!==handle||!live()||!canUse()||!toolsReady||busy||recovering645||
   state.rev!==revision||(state.token??null)!==token)throw Error('stale')};
  check();const data=exportState(state);validate(data,emergency);
  const envelope=emergency?await Secure181.emergency.seal(data,secret):await Secure181.seal({owner,data},secret,true);
  check();return {envelope,revision}
 }
 window.SecureBackup181=Object.freeze({
  // Both entry points use the same local encryption, limits, and exact comparison.
  // The guided view has no import operation and receives no plaintext or passphrase.
  bindSetup(flow){
   const {create,pick,input,feedback}=flow;
   if(!Secure181.available()){
    if(create)create.disabled=true;
    if(pick)pick.disabled=true;
    feedback.textContent=t('unsupported')
   }
   if(create)create.onclick=async()=>{
    if(!flow.live()||create.disabled)return;
    feedback.textContent='';
    if(!toolsReady||busy||processing){flow.wait();return}
    create.disabled=true;
    try{await exportFile(flow)}catch{if(flow.live())feedback.textContent=t('encodeError')}
    finally{create.disabled=!Secure181.available()}
   };
   if(pick){
    pick.onclick=()=>{
     if(!flow.live()||pick.disabled)return;
     if(!toolsReady||busy||processing){flow.wait();return}
     input.click()
    };
    input.onchange=()=>{
     const file=input.files[0];input.value='';
     if(!file)return;
     if(busy||!toolsReady||processing){flow.wait();return}
     checkFile(file,flow)
    }
   }
   return ()=>{
    flow.resume?.();
    if(active?.flow===flow)finish();
    if(create)create.onclick=null;
    if(pick){pick.onclick=input.onchange=null;input.value=''}
   }
  },
  async read(envelope,current=null){
   if(Secure181.emergency.isEnvelope(envelope)){
    if(canUse())alert(loc312('Kopię awaryjną otworzysz w trybie lokalnym. Wybierz „Odzyskaj dane” w sekcji kopii.','Open an emergency backup in local mode. Select Recover data in Backups.','Відкрийте аварійну копію в локальному режимі. Виберіть «Відновити дані» в розділі копій.'));
    return null
   }
   Secure181.inspect(envelope);
   const owner=ownerId;
   return request('import',async password=>exportState(await openFile5(envelope,password,owner)),null,Secure181.forKey(envelope),current)
  },
  checkEncrypted(envelope,current){return checkFile(null,null,envelope,current)},
  async createEmergency(current){
   const live=()=>current()&&!!ownerId&&!window.Temp8?.enabled&&window.Access8?.ready()&&
    window.E2EE182.active&&!window.E2EE182.locked&&!window.E2EE182.running;
   if(!live())return;
   const result=await request('emergencyExport',async secret=>{
    const verified=await window.E2EE182.verifyExport5(secret);
    const file=await makeFile5(secret,()=>live()&&verified(),true);
    return {...file,verified}
   },null,true,live);
   if(result&&live()&&result.verified()&&result.revision===state.rev&&!busy)
    return downloadFile(result.envelope,result.revision,null,true)
  },
  async readEmergency(envelope,current,checking=false){
   const live=()=>current()&&!ownerId&&!window.Temp8?.enabled&&db?.name===localName;
   if(!live())return null;
   Secure181.emergency.inspect(envelope);
   return request(checking?'emergencyCheck':'emergencyImport',async secret=>{
    const data=await Secure181.emergency.unseal(envelope,secret);
    if(!live())return null;
    if(!data||Array.isArray(data)||Object.keys(data).length!==4||
      !['version','rate','look','rows'].every(k=>Object.hasOwn(data,k)))throw Error('format');
    validate(data,true);
    return exportState(data)
   },null,true,live)
  }
 });
 const exportButton=$('secureExport181'),restoreButton=$('secureRestore181');
 exportButton.textContent=t('create');restoreButton.textContent=t('restore');$('secureBackupNote181').textContent=t('note');
 exportButton.disabled=!Secure181.available();
 if(!Secure181.available())$('secureBackupNote181').textContent=t('unsupported')+' '+t('note');
 restoreButton.onclick=()=>{if(canUse()&&toolsReady)$('file').click()};
 const extra=make('details','extraBackup5'),option=make('button','customBackup5','Pobierz z osobnym hasłem');
 option.type='button';option.onclick=()=>exportFile();
 extra.append(make('summary',null,'Inne opcje zabezpieczenia'),option);extra.hidden=true;exportButton.after(extra);
 function refreshExport5(){
  const one=!!window.E2EE182?.active;
  extra.hidden=!one;
  exportButton.textContent=one?loc312('Pobierz kopię z kluczem','Download with recovery key','Завантажити копію з ключем'):t('create');
  exportButton.disabled=!Secure181.available()||(one&&window.E2EE182.locked);

 }
 new MutationObserver(refreshExport5).observe($('backup617'),{attributes:true,attributeFilter:['open']});
 exportButton.onclick=async()=>{
  if(!window.E2EE182?.active)return exportFile();
  const owner=ownerId,handle=db;
  const live=()=>canUse()&&owner===ownerId&&handle===db&&window.E2EE182.active&&!window.E2EE182.locked&&!window.E2EE182.running;
  if(!live())return;
  const result=await request('keyExport',async secret=>{
   const current=await window.E2EE182.verifyExport5(secret);
   if(!live()||!current())throw Error('stale');
   const file=await makeFile5(secret,()=>live()&&current());
   return {...file,current}
  },null,true);
  if(result&&live()&&result.current()&&result.revision===state.rev&&!busy)downloadFile(result.envelope,result.revision,null,true)
 };
 async function exportFile(flow=null){
  if(!canUse()||!toolsReady||busy)return;
  const scope=ownerId,handle=db;let revision;
  const result=await request('export',password=>{revision=state.rev;const snapshot=exportState(state);validate(snapshot);return Secure181.seal(snapshot,password)},flow);
  if(!result||!canUse()||ownerId!==scope||db!==handle||flow&&!flow.live())return;
  downloadFile(result,revision,flow,false)
 }
 function downloadFile(result,revision,flow,one){
  const a=make('a'),now=new Date();
  const stamp=iso(now)+'-'+[now.getHours(),now.getMinutes(),now.getSeconds()].map(x=>String(x).padStart(2,'0')).join('-');
  const emergency=Secure181.emergency.isEnvelope(result);
  a.download=emergency?'Fajranto-awaryjna-'+stamp+'.emergency.json':one?
   'Fajranto-'+stamp+'.secure.json':'Fajranto-'+stamp+'.secure.json';
  a.href=URL.createObjectURL(new Blob([JSON.stringify(result)],{type:'application/json'}));
  document.body.append(a);a.click();a.remove();
  setTimeout(()=>URL.revokeObjectURL(a.href),60000);
  // Emergency files neither certify a regular backup nor change account progress.
  if(emergency)return a.download;
  if(!flow)$('backup617').dispatchEvent(new Event('backupdownload'));
  meta({exported:Date.now(),exportRev187:revision,snooze187:0});
  if(flow)flow.exported(a.download);else if(!one||!window.E2EE182?.deferBackupAward)B01.event('copy');
  return a.download
 }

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
 picker187.onchange=()=>{
  const file=picker187.files[0];picker187.value='';
  checkFile(file)
 };
 function compareFile(data){
   if(busy){
    return {notice:loc312('Trwa zapis. Po jego zakończeniu sprawdź plik ponownie.','Saving changes. Check the file again when saving finishes.','Триває збереження. Після завершення перевірте файл ще раз.')}
   }
   const live=exportState(state);
   // Compare the entire exported state with the same exact equality as
   // Smart Sync. Object field order can change during a cloud round trip.
   if(!sameSync158(data,live)){
    // The first download can itself earn a Passport achievement. Explain the
    // difference, but only record a verified backup for an exact match.
    const withoutProgress=x=>({...x,look:{...x.look,beta01:undefined}});
    if(sameSync158(withoutProgress(data),withoutProgress(live))){
     return {reason:'passport',notice:loc312(
      'Plik jest czytelny. Dane pracy i rozliczenia są zgodne. Różni się tylko Passport. Pobranie kopii może odblokować osiągnięcie. Aby zachować też bieżący postęp, pobierz i sprawdź nowy plik.',
      'Readable file. Work and pay match. Only Passport differs. Downloading can unlock an achievement. Download and check a new file to include current progress.',
      'Файл читається. Робота й розрахунки збігаються. Відрізняється лише Passport. Завантаження може відкрити досягнення. Завантажте й перевірте новий файл для збереження поточного прогресу.')}
    }
    return {reason:'different',notice:loc312('Plik jest czytelny, ale dane różnią się od bieżących. Wybierz ostatnią kopię z tego konta lub utwórz nową. Niczego nie przywrócono.','Readable file. Data differs from the current data. Nothing restored.','Файл читається. Дані відрізняються від поточних. Нічого не відновлено.')}
   }
   return {revision:state.rev,token:state.token??null}
 }
 async function checkFile(file,flow=null,parsed=null,live=null){
  const scope=ownerId,handle=db,control=flow?.pick||check,feedback=flow?.feedback||status;
  const current=()=>availableSession()&&ownerId===scope&&handle===db&&(!live||live())&&(flow?flow.current():$('backup617').open);
  const ready=()=>current()&&!document.hidden;
  if(!parsed&&!file||!current()||busy||control.disabled)return;
  control.disabled=true;
  const interrupted=loc312('Sprawdzanie przerwane. Wybierz ponownie ten sam plik.','Check interrupted. Select the same file again.','Перевірку перервано. Виберіть той самий файл ще раз.');
  const changed=loc312('Dane się zmieniły. Pobierz i sprawdź nową kopię.','Data changed. Download and check a new backup.','Дані змінилися. Завантажте й перевірте нову копію.');
  let reason='interrupted',saving=false;
  if(flow)flow.reading();
  try{
   if(file&&file.size>Secure181.MAX_FILE)throw Error();
   const envelope=parsed||JSON.parse(await file.text());Secure181.inspect(envelope);
   await foreground(flow);
   if(!ready())return;
   const result=await request('check',async password=>{
    const decrypt=openFile5(envelope,password,scope);password='';
    const x=await decrypt;
    if(!current())return null;
    return compareFile(exportState(x))
   },flow,Secure181.forKey(envelope),live);
   if(!result||!current()){if(flow&&current())feedback.textContent=interrupted;return}
   if(result.notice){reason=result.reason||'busy';feedback.textContent=result.notice;return}
   const {revision,token}=result;
   const matches=()=>toolsReady&&!busy&&state.rev===revision&&(state.token??null)===token;
   if(!ready()||!matches()){reason='stale';feedback.textContent=changed;return}
   saving=true;
   if(flow)feedback.textContent=loc312('Kopia jest zgodna. Zapisuję potwierdzenie…','Backup matches. Saving confirmation…','Копія збігається. Зберігаємо підтвердження…');
   const now=Date.now();
   await new Promise((ok,fail)=>meta({checkedRev188:revision,checkedToken193:token,checkedAt188:now,confirmed:now,confirmedRev187:revision,snooze187:0},ok,fail));
   await foreground(flow);
   if(!ready())return;
   if(!matches()){reason='stale';feedback.textContent=changed;return}
   feedback.textContent=loc312('Plik można odczytać. Dane są zgodne. Niczego nie przywrócono.','Readable file. Data matches. Nothing restored.','Файл читається. Дані збігаються. Нічого не відновлено.');
   window.E2EE182?.backupChecked?.();
   if(flow&&ready()){reason='verified';flow.checked()}
  }catch{
   reason=saving?'storage':'invalid';
   if(current())feedback.textContent=saving?
    loc312('Nie udało się zapisać potwierdzenia na urządzeniu. Sprawdź wolne miejsce i wybierz ten sam plik ponownie.','Could not save confirmation on this device. Check free space and select the same file again.','Не вдалося зберегти підтвердження на пристрої. Перевірте вільне місце й виберіть той самий файл ще раз.'):
    loc312('Wybierz prawidłowy plik szyfrowanej kopii Fajranto.','Select a valid encrypted Fajranto backup.','Виберіть дійсну зашифровану копію Fajranto.')
  }finally{
   control.disabled=false;
   if(flow&&current()&&reason!=='verified')flow.problem(reason,feedback.textContent||interrupted)
  }

 }
}
