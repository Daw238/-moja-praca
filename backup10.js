'use strict';
// Keep the existing download buttons, settings and local snapshots. A single
// selection starts either a check or a restore, never both.
// system612 moves the legacy controls when the window receives DOMContentLoaded.
window.addEventListener('DOMContentLoaded',()=>{
 const dialog=$('backup617'),safe=$('safe'),T=loc312;
 const encrypted=$('secureExport181'),check=$('check187'),restore=$('secureRestore181'),input=$('file');
 const emergency=$('emergency9'),status=$('status187');
 const guest=()=>!window.Temp8?.enabled&&ownerId===''&&db?.name===localName;
 function node(tag,id,text){
  const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;
  return n
 }
 function icon(path){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
  p.setAttribute('d',path);svg.append(p);return svg
 }
 const tasks=[];
 function section(id,title,description,path){
  const box=node('details',id),heading=node('summary'),label=node('span');
  if(path){
   box.className='task10';heading.append(icon(path));
   label.append(node('b',null,title),node('span',null,description));
   // A click changes the active task. Programmatic opening remains available
   // for the original privacy wizard and accessibility tools.
   heading.addEventListener('click',()=>{
    if(!box.open)for(const other of tasks)if(other!==box)other.open=false
   });
   tasks.push(box)
  }else label.textContent=title;
  heading.append(label);box.append(heading);return box
 }
 const create=section('create10',T('Utwórz kopię','Create backup','Створити копію'),
  T('Zapisz zaszyfrowany plik.','Save an encrypted file.','Збережіть зашифрований файл.'),
  'M12 3v12m-5-5 5 5 5-5M4 15v4a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-4');
 const recover=section('recover10',T('Odzyskaj dane','Recover data','Відновити дані'),
  T('Z pliku lub z historii urządzenia.','From a file or device history.','З файлу або історії пристрою.'),
  'M3 11a9 9 0 1 1 2 7M3 5v6h6m3-4v5l3 2');
 const verify=section('check10',T('Sprawdź kopię','Check backup','Перевірити копію'),
  T('Bez przywracania danych.','Without restoring data.','Без відновлення даних.'),
  'M12 2 4 5v6c0 5 3 8 8 11 5-3 8-6 8-11V5zM8.5 12l2.5 2.5 5-5');
 const badge=node('span','emergencyHint10');
 badge.append(node('span',null,T('Nowość','New','Новинка')),T('Kopia awaryjna bez Google','Emergency backup without Google','Аварійна копія без Google'));
 const saveHint=node('p','saveHint10'),saved=node('p','saved10');
 saved.setAttribute('role','status');
 create.append(saveHint,encrypted,saved);
 if(emergency)create.append(emergency);
 const advanced=section('advanced10',T('Zaawansowane opcje eksportu','Advanced export options','Додаткові параметри експорту'));
 const extra=$('extraBackup5'),custom=$('customBackup5'),plain=$('export2');
 custom.textContent=T('Pobierz z osobnym hasłem','Download with a separate password','Завантажити з окремим паролем');
 plain.textContent=T('Pobierz JSON bez szyfrowania','Download unencrypted JSON','Завантажити JSON без шифрування');
 const warning=T('Każdy, kto ma plik JSON bez szyfrowania, może odczytać wszystkie dane.','Anyone with the unencrypted JSON file can read all your data.','Кожен, хто має незашифрований файл JSON, може прочитати всі дані.');
 plain.addEventListener('click',e=>{
  if(!available()||!confirm(warning+'\n\n'+T('Pobrać plik bez szyfrowania?','Download an unencrypted file?','Завантажити незашифрований файл?'))||!available())e.stopImmediatePropagation()
 },true);
 advanced.append(custom,node('p',null,warning),plain);
 create.append(advanced);
 const history=section('snapshots10',T('Historia na tym urządzeniu','History on this device','Історія на цьому пристрої'));
 history.append(node('p',null,T('Wybierz zapisany stan. Przed zastąpieniem obecnych danych zobaczysz podsumowanie.','Choose a restore point. Review the summary before replacing your data.','Виберіть збережений стан. Перед заміною даних ви побачите підсумок.')),$('history'));
 const restoreStatus=node('p','restoreStatus10');restoreStatus.setAttribute('role','status');
 const localHint=node('p','localHint10',T('Kopię awaryjną otworzysz kluczem z dnia jej utworzenia. Dane pozostaną na tym urządzeniu.','Open an emergency backup with the key you used to create it. The data stays on this device.','Для аварійної копії потрібен ключ, що діяв під час її створення. Дані залишаться на цьому пристрої.'));
 restore.textContent=T('Wybierz plik kopii','Choose backup file','Вибрати файл копії');
 restore.classList.add('primary');
 recover.append(node('p',null,T('Wybierz plik. Rozpoznamy rodzaj kopii i w razie potrzeby poprosimy o klucz lub hasło. Przed zmianą danych zobaczysz podsumowanie.','Choose a file. We will identify the backup and ask for a key or password if needed. Review a summary before replacing data.','Виберіть файл. Ми визначимо тип копії та за потреби попросимо ключ або пароль. Перед заміною даних ви побачите підсумок.')),
  localHint,restore,restoreStatus,history);
 check.textContent=T('Wybierz plik do sprawdzenia','Choose file to check','Вибрати файл для перевірки');
 check.classList.add('primary');check.disabled=false;
 verify.append(node('p',null,T('Sprawdzimy na urządzeniu, czy plik jest czytelny i czy zawiera aktualne dane.','We will check on this device whether the file is readable and matches your current data.','На цьому пристрої перевіримо, чи можна прочитати файл і чи дані в ньому актуальні.')),check,status);
 const settingsBox=section('reminders10',T('Przypomnienia i ostatnie kopie','Reminders and recent backups','Нагадування й останні копії'));
 settingsBox.append($('info'),$('verified'),$('interval').closest('label'),$('later187'));
 // The hidden legacy entry points remain connected for callers elsewhere.
 const legacy=node('div','legacy10');legacy.hidden=true;
 legacy.append(extra,$('restore'),$('secureBackupNote181'),$('copy261'),$('checkFile187'));
 const summary=safe.querySelector('summary');summary.hidden=true;
 const hint=$('hint187');
 new MutationObserver(()=>{
  if(!hint.textContent||!(settings.exported>(settings.confirmed||0)))return;
  const message=T('Sprawdź pobrany plik lub potwierdź jego zapis w sekcji „Przypomnienia i ostatnie kopie”.','Check your download or confirm you saved it under Reminders and recent backups.','Перевірте файл або підтвердьте збереження в розділі «Нагадування й останні копії».');
  if(hint.textContent!==message)hint.textContent=message
 }).observe(hint,{childList:true});
 safe.replaceChildren(summary,$('copyGuide190'),create,recover,verify,$('hint187'),settingsBox,legacy);
 $('restore').onclick=()=>{recover.open=true;restore.click()};
 function refresh(){
  if(!dialog.open)return;
  const one=!!window.E2EE182?.active;
  saveHint.textContent=one?
   T('Tę kopię otworzysz na tym samym koncie kluczem odzyskiwania z dnia utworzenia pliku.','Open this backup on the same account with the recovery key you used to create it.','Відкрийте копію в тому самому обліковому записі за допомогою ключа, що діяв під час її створення.'):
   T('Ustaw osobne hasło do pliku. Przechowuj je z dala od kopii.','Choose a separate password for the file. Keep it separate from the backup.','Установіть окремий пароль для файлу. Зберігайте його окремо від копії.');
  if(!Secure181.available())saveHint.textContent=T('Szyfrowanie jest niedostępne. Użyj bezpiecznego połączenia i zgodnej przeglądarki.','Encryption is unavailable. Use a secure connection and a supported browser.','Шифрування недоступне. Використайте захищене з’єднання та сумісний браузер.');
  custom.hidden=!one;custom.disabled=encrypted.disabled;
  localHint.hidden=!guest();
  badge.hidden=!guest()&&(!emergency||emergency.hidden);
  (guest()?recover:create).querySelector('summary>span').append(badge);
 }
 new MutationObserver(()=>{
  refresh();
  if(dialog.open&&!$('copyGuide190').hidden){
   verify.open=true;
   if($('copyBack190'))verify.after($('copyBack190'))
  }
 }).observe(dialog,{attributes:true,attributeFilter:['open']});
 if(emergency)new MutationObserver(refresh).observe(emergency,{attributes:true,attributeFilter:['hidden']});
 // A download can only be confirmed by the user or a successful file check.
 for(const button of [encrypted,custom,plain])button.addEventListener('click',()=>saved.textContent='');
 dialog.addEventListener('backupdownload',()=>{
  if(dialog.open&&create.open)saved.textContent=T('Pobieranie rozpoczęte. Zapisz plik poza przeglądarką, a potem wybierz „Sprawdź kopię”.','Download started. Save the file outside the browser, then choose Check backup.','Завантаження почалося. Збережіть файл за межами браузера й виберіть «Перевірити копію».')
 });
 function available(){
  return dialog.open&&safe.open&&!document.hidden&&!stopped&&!exiting&&!recovering645&&toolsReady&&!busy&&
   !!db&&!document.body.classList.contains('guarded')&&!$('gate26').open&&
   !(window.E2EE182?.locked||window.E2EE182?.running||window.E2EE182?.pending||conflictRow)
 }
 let epoch=0,picker=null,reading=false;
 function reset(){
  epoch++;picker=null;input.value='';status.textContent=restoreStatus.textContent=saved.textContent=''
 }
 function select(checking){
  const task=checking?verify:recover,feedback=checking?status:restoreStatus;
  if(reading||!task.open)return;
  if(!available()){
   feedback.textContent=T('Poczekaj na zakończenie zapisu i odblokowanie danych.','Wait until saving finishes and your data is unlocked.','Дочекайтеся завершення збереження та розблокування даних.');return
  }
  feedback.textContent='';
  const owner=ownerId,handle=db,rev=state.rev,token=state.token,base237=state.base,gate=gateId31,id=++epoch;
  const current=()=>id===epoch&&available()&&task.open&&owner===ownerId&&handle===db&&gate===gateId31&&state.rev===rev&&state.token===token&&state.base===base237;
  picker={checking,current,feedback};input.click()
 }
 restore.onclick=()=>select(false);check.onclick=()=>select(true);
 input.oncancel=()=>{picker=null};
 // Some mobile pickers deliver change before the tab is visible again.
 // Keep only the browser's file selection until the foreground session is live.
 input.onchange=()=>{
  if(picker&&!document.hidden)readSelection()
 };
 document.addEventListener('visibilitychange',()=>{
  if(!document.hidden&&picker&&input.files.length)readSelection()
 });
 async function readSelection(){
  const selectedFile=input.files[0],job=picker;input.value='';picker=null;
  if(!job||!selectedFile||reading)return;
  const {checking,current,feedback}=job;
  if(!current())return;
  reading=true;
  const invalid=T('Wybierz prawidłowy plik kopii Fajranto do 20 MB danych. Dane pozostają bez zmian.','Choose a valid Fajranto backup containing up to 20 MB of data. Nothing changed.','Виберіть дійсну копію Fajranto обсягом до 20 МБ даних. Нічого не змінено.');
  try{
   if(!selectedFile.size||selectedFile.size>Secure181.MAX_FILE)throw Error('size');
   const file=JSON.parse(await selectedFile.text());
   if(!current())return;
   const emergencyFile=Secure181.emergency.isEnvelope(file),secure=Secure181.isEnvelope(file);
   let data;
   if(emergencyFile){
    if(!guest()){
     feedback.textContent=T('To kopia awaryjna bez Google. Otwórz Fajranto w trybie lokalnym bez logowania i wybierz ten plik ponownie.','This is an emergency backup without Google. Open Fajranto in local mode without signing in and select the file again.','Це аварійна копія без Google. Відкрийте Fajranto в локальному режимі без входу та знову виберіть файл.');return
    }
    data=await SecureBackup181.readEmergency(file,current,checking)
   }else if(secure){
    if(Secure181.forKey(file)&&!ownerId){
     feedback.textContent=T('To kopia konta. Zaloguj się na konto, na którym powstała, lub wybierz kopię awaryjną bez Google.','This is an account backup. Sign in to the original account or choose an emergency backup without Google.','Це копія облікового запису. Увійдіть у вихідний обліковий запис або виберіть аварійну копію без Google.');return
    }
    if(checking){await SecureBackup181.checkEncrypted(file,current);return}
    data=await SecureBackup181.read(file,current)
   }else{
    // Do not reinterpret a malformed or unknown protected envelope as JSON.
    if(!file||selectedFile.size>Secure181.MAX_PLAIN||['format','ciphertext','protection','destination'].some(k=>Object.hasOwn(file,k)))throw Error('format');
    validate(file,true);data=exportState(file)
   }
   if(!data||!current())return;
   if(checking){
    // Emergency and plain files never create an encrypted-backup receipt.
    feedback.textContent=(emergencyFile?T('Kopia awaryjna jest czytelna.','Emergency backup is readable.','Аварійну копію можна прочитати.'):T('Plik JSON jest czytelny i nie jest szyfrowany.','The JSON file is readable and unencrypted.','Файл JSON можна прочитати, його не зашифровано.'))+' '+
     (sameSync158(data,exportState(state))?T('Dane są zgodne.','Data matches.','Дані збігаються.'):T('Dane różnią się od bieżących.','Data differs from your current data.','Дані відрізняються від поточних.'))+' '+
     T('Niczego nie przywrócono.','Nothing restored.','Нічого не відновлено.');return
   }
   const approved=guest()?confirm(compare645(state,data)+'\n\n'+T('Zastąpić wszystkie profile, historię i wygląd w trybie lokalnym? Dane pozostaną na tym urządzeniu. Konto i chmura pozostaną bez zmian.','Replace all local profiles, history and appearance? Your data stays on this device. Your account and cloud will stay unchanged.','Замінити всі профілі, історію та вигляд у локальному режимі? Дані залишаться на цьому пристрої. Обліковий запис і хмара не зміняться.')):confirm645(data);
   if(!approved||!current()||emergencyFile&&!guest())return;
   const {rows,look,rate}=data;
   save({rows,look,rate},dialog,rows.map(r=>r.day).sort().pop()||selected,'restore')
  }catch{if(current())feedback.textContent=invalid}
  finally{reading=false}
 }
 const guard=new MutationObserver(()=>{
  if(!dialog.open||!safe.open||$('gate26').open||document.body.classList.contains('guarded'))reset()
 });
 for(const el of [dialog,safe,$('gate26')])guard.observe(el,{attributes:true,attributeFilter:['open']});
 guard.observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pagehide',reset);
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&!picker)reset()});
 dialog.addEventListener('close',()=>{
  if(dialog.open)return;
  reset();for(const section of safe.querySelectorAll('details'))section.open=false
 })
},{once:true});
