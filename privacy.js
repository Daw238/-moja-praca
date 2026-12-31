'use strict';
const lockStore='mp26-lock:'+localName;
let lockRecord,lockMode='',firstCode='',verifying=false,opening,exiting=false;
// Privacy Experience 2.0: view only; the existing PIN record, data store and sign-out routes stay authoritative.
const privacyWords179={
 title:['Prywatność i bezpieczeństwo','Privacy & security','Приватність і безпека'],
 screen:['Ochrona ekranu','Screen protection','Захист екрана'],
 localPin:['Blokada na tym urządzeniu','Lock on this device','Блокування на цьому пристрої'],
 bio:['Odblokowanie urządzeniem','Device unlock','Розблокування пристроєм'],
 passkeyNote:['Odłączenie klucza tutaj nie usuwa go z menedżera haseł.','Disconnecting the passkey here does not delete it from your password manager.','Відключення ключа тут не видаляє його з менеджера паролів.'],
 pinNote:['PIN chroni ekran aplikacji na tym urządzeniu. Nie szyfruje danych ani plików i nie obejmuje widżetu. Nie odzyskasz go w aplikacji. Zanim ustawisz PIN, wybierz „Utwórz kopię” i zapisz szyfrowany plik.','Your PIN protects the app screen on this device. It does not encrypt data or files or protect the widget. You cannot recover your PIN in the app. Before setting one, choose “Create backup” and save an encrypted file.','PIN захищає екран застосунку на цьому пристрої. Він не шифрує дані чи файли й не захищає віджет. Відновити PIN у застосунку неможливо. Перш ніж установити PIN, виберіть «Створити копію» та збережіть зашифрований файл.'],
 visibility:['Widoczność kwot','Amount visibility','Видимість сум'],
 hideAmounts:['Ukrywaj kwoty','Hide amounts','Приховувати суми'],
 maskNote:['To samo ustawienie co ikona oka. Ukrywa kwoty w widokach aplikacji, nie zabezpiecza plików ani nie zastępuje PIN-u.','Same setting as the eye icon. Hides amounts in app views, does not protect files or replace the PIN.','Те саме налаштування, що й значок ока. Приховує суми у вікнах застосунку, не захищає файли та не замінює PIN.'],
 data:['Konto i dane','Account & data','Обліковий запис і дані'],
 storage:['Tryb zapisu','Storage mode','Режим збереження'],
 account:['Konto i chmura','Account and cloud','Обліковий запис і хмара'],
 backup:['Kopie i odzyskiwanie danych','Backups & recovery','Копії та відновлення даних'],
 cloudProtection:['Szyfrowanie danych','Data encryption','Шифрування даних'],
 cloudProtectionState:['Brak E2EE dla bieżącego zapisu','No E2EE for live data','Немає E2EE для поточних даних'],
 cloudProtectionNote:['Administrator z uprawnieniami do bazy może odczytać synchronizowane dane. Możesz już zabezpieczyć osobno pobraną kopię hasłem.','An administrator with database access can read synced data. You can now protect a separately downloaded backup with a passphrase.','Адміністратор із доступом до бази може прочитати синхронізовані дані. Окремо завантажену копію вже можна захистити паролем.'],
 backupNote:['W sekcji „Utwórz kopię” wybierz szyfrowany plik. Hasła do kopii nie odzyskasz w aplikacji. JSON bez szyfrowania może przeczytać każdy, kto ma plik.','Choose an encrypted file under “Create backup”. The app cannot recover your backup password. Anyone with an unencrypted JSON file can read it.','У розділі «Створити копію» виберіть зашифрований файл. Відновити пароль копії в застосунку неможливо. Незашифрований JSON може прочитати кожен, хто має файл.'],
 danger:['Usuwanie konta i danych','Account & data deletion','Видалення облікового запису й даних'],
 dangerNote:['Trwałe usunięcie konta i historii z chmury. Najpierw pobierz kopię danych. Oddzielne kopie i dane na innych urządzeniach wymagają osobnego usunięcia.','Permanently delete your account and cloud history. Download a backup first. Separate backups and data on other devices require separate deletion.','Назавжди видалити обліковий запис та історію з хмари. Спершу завантажте копію. Окремі копії та дані на інших пристроях потрібно видаляти окремо.']
};
for(const node of $('privacy26').querySelectorAll('[data-privacy179]'))node.textContent=loc312(...privacyWords179[node.dataset.privacy179]);
let privacySaving179=false;
function refreshPrivacy179(){
 if(!$('privacy26').open)return;
 const ready=!!db&&!$('add').disabled;
 $('privacyMask179').setAttribute('aria-checked',String(masked));
 $('privacyMaskState179').textContent=masked?loc312('Włączone','On','Увімкнено'):loc312('Wyłączone','Off','Вимкнено');
 $('privacyMask179').disabled=!ready||privacySaving179||exiting;
 $('privacyStorage179').textContent=ownerId?loc312('Konto · synchronizacja z chmurą','Account · cloud sync','Обліковий запис · синхронізація з хмарою'):loc312('Tryb lokalny','Local mode','Локальний режим');
 $('privacyAccount179').disabled=!ready;
 $('privacyBackup179').disabled=!toolsReady;
}
window.Privacy179={refresh:refreshPrivacy179};
$('privacyMask179').onclick=()=>{
 if(!db||$('add').disabled||busy||exiting||recovering645||privacySaving179||document.body.classList.contains('guarded'))return;
 privacySaving179=true;refreshPrivacy179();
 const done=()=>{privacySaving179=false;refreshPrivacy179()};
 saveUI({...ui3(),mask:!masked},null,done,done)
};
$('privacyAccount179').onclick=()=>{if(!$('account').open&&!exiting&&!$('add').disabled)$('account').showModal()};
$('privacyBackup179').onclick=()=>{if(toolsReady&&!exiting)panel('safe')};
function refreshLock(){
 lockRecord=JSON.parse(localStorage.getItem(lockStore)||'null');
 $('pinStatus').textContent=lockRecord?loc312("PIN włączony na tym urządzeniu","PIN enabled on this device","PIN увімкнено на цьому пристрої"):loc312("PIN wyłączony","PIN disabled","PIN вимкнено");
 $('removePin').hidden=$('nowLock').hidden=!lockRecord;
 $('setPin').hidden=!!lockRecord;
 $('danger26').hidden=!ownerId;update31();refreshPrivacy179();
}
function gate(mode){
 gateId31++;lockMode=mode;update31();
 const required=mode==='unlock';
 document.body.classList.toggle('guarded',required);
 $('cancel26').hidden=required;$('pinError').textContent='';$('code26').value='';
 $('pinAsk').textContent={enableBio:loc312("Potwierdź PIN i utwórz klucz","Confirm PIN and create a passkey","Підтвердьте PIN і створіть ключ доступу"),disableBio:loc312("Potwierdź PIN, aby odłączyć klucz","Confirm PIN to disconnect the passkey","Підтвердьте PIN для відключення ключа"),unlock:loc312("Wpisz 6-cyfrowy PIN","Enter your 6-digit PIN","Введіть шестизначний PIN"),new:loc312("Wybierz 6-cyfrowy PIN","Choose a 6-digit PIN","Виберіть шестизначний PIN"),confirm:loc312("Powtórz nowy PIN","Repeat new PIN","Повторіть новий PIN"),remove:loc312("Wpisz PIN, aby wyłączyć blokadę","Enter PIN to disable the lock","Введіть PIN, щоб вимкнути блокування")}[mode];
 if(!$('gate26').open)$('gate26').showModal();
 if($('unlock31').hidden)$('code26').focus();else $('unlock31').focus();
}
function dismissGate(){
 gateId31++;lockMode='';firstCode='';$('code26').value='';$('gate26').close();document.body.classList.remove('guarded');
 if(opening){opening();opening=null}
}
async function derive26(pin,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(salt),iterations:600000},key,256))).join('.');
}
$('gate26').oncancel=e=>{e.preventDefault();if(lockMode!=='unlock'&&!verifying)dismissGate()};
$('cancel26').onclick=()=>{if(!verifying&&lockMode!=='unlock')dismissGate()};
$('gateForm').onsubmit=async e=>{
 e.preventDefault();if(verifying||active31)return;
 const code=$('code26').value,mode=lockMode;$('code26').value='';
 if(!/^\d{6}$/.test(code))return;
 verifying=true;
 try{
 refreshLock();
 if(mode==='new'){firstCode=code;gate('confirm');return}
 if(mode==='confirm'){
 if(firstCode!==code){gate('new');$('pinError').textContent=loc312("Kody różniły się. Spróbuj ponownie.","PINs don’t match. Try again.","Коди не збігаються. Повторіть спробу.");return}
 const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
 const hash=await derive26(code,salt);
 if(lockMode!==mode)return;
 localStorage.setItem(lockStore,JSON.stringify({salt,hash,fails:0,until:0}));
 }else{
 if(!lockRecord)return dismissGate();
 const rec=lockRecord;
 if(Date.now()<rec.until){$('pinError').textContent=loc312("Spróbuj za ","Try again in ","Повторіть через ")+Math.ceil((rec.until-Date.now())/1000)+loc312(" s."," s."," с.");return}
 const hash=await derive26(code,rec.salt);
 if(lockMode!==mode||document.hidden)return;
 if(hash!==rec.hash){
 rec.fails++;rec.until=rec.fails>=5?Date.now()+60000:0;
 localStorage.setItem(lockStore,JSON.stringify(rec));$('pinError').textContent=rec.until?loc312("Odczekaj minutę.","Wait one minute.","Зачекайте хвилину."):loc312("Błędny PIN.","Incorrect PIN.","Неправильний PIN.");return;
 }
 if(mode==='enableBio'){await enroll31({...rec,fails:0,until:0});return}
 if(mode==='disableBio')store31(rec,{bio:null,fails:0,until:0});
 else if(mode==='remove')localStorage.removeItem(lockStore);
 else if(rec.fails)localStorage.setItem(lockStore,JSON.stringify({...rec,fails:0,until:0}));
 }
 refreshLock();dismissGate();
 }catch{$('pinError').textContent=loc312("Nie można odczytać lub zapisać ustawień PIN.","Could not read or save PIN settings.","Не вдалося прочитати або зберегти налаштування PIN.")}
 finally{verifying=false}
};
$('privacyBtn').onclick=()=>{
 const d=$('privacy26');if(d.open||document.body.classList.contains('guarded'))return;
 refreshLock();$('danger26').open=false;$('privacyInfo179').open=false;
 d.showModal();d.scrollTop=0;refreshPrivacy179()
};
$('nowLock').onclick=()=>gate('unlock');
$('removePin').onclick=()=>gate('remove');
$('setPin').onclick=()=>gate('new');
function checkGate(){
 refreshLock();
 if(lockRecord&&lockMode!=='unlock')gate('unlock');
}
window.addEventListener('storage',e=>{if(e.key===lockStore&&e.newValue&&!exiting)checkGate()});
function start26(){
 return new Promise(resolve=>{refreshLock();if(!lockRecord)return resolve();opening=resolve;gate('unlock');queueUnlock31()});
}
// Account storage is namespaced by app path, backend and owner. Include the
// delimiter so that a similarly named account cannot match. A guest has no suffix.
function clearPreferences193(storage,scope){
 const prefix=scope+':',keys=[];
 for(let i=0;i<storage.length;i++){
  const k=storage.key(i);if(k?.startsWith(prefix))keys.push(k)
 }
 for(const k of keys)try{storage.removeItem(k)}catch{}
 for(let i=0;i<storage.length;i++)if(storage.key(i)?.startsWith(prefix))return false;
 return true
}
function deleteMain193(handle,scope){
 return new Promise(resolve=>{
  handle.close();
  const q=indexedDB.deleteDatabase(scope);
  q.onsuccess=()=>resolve(true);
  q.onerror=q.onblocked=()=>resolve(false)
 })
}
async function wipeAccount193(handle,petScope){
 if(!ownerId||!exiting||!stopped||petScope!==localName+accountSuffix()||handle?.name!==petScope)return false;
 document.body.classList.add('guarded');
 // Keep module cleanup for in-memory state, then sweep the full account
 // namespace after IndexedDB closes so delayed preference writes are covered.
 try{window.Work30?.eraseSmart116?.(petScope)}catch{}
 try{window.Pets675?.erase(petScope)}catch{}
 let timer;
 const complete=await Promise.race([
  Promise.allSettled([deleteMain193(handle,petScope),window.LocalThemes150?.eraseAccount193?.(petScope)])
   .then(results=>results.every(r=>r.status==='fulfilled'&&r.value===true)),
  new Promise(resolve=>{timer=setTimeout(()=>resolve(false),8000)})
 ]).finally(()=>clearTimeout(timer));
 let clean=complete;
 for(const store of ['localStorage','sessionStorage']){
  try{if(!clearPreferences193(window[store],petScope))clean=false}catch{clean=false}
 }
 if(clean&&window.Secure196?.enabled)clean=await Access8.wipeRetired();
 return clean
}
async function exit26(remove=false){
 if(window.Temp8?.enabled)return Temp8.end();
 if(exiting||stopped||!ownerId||window.E2EE182?.running)return;
 if(busy||syncing)return alert(loc312("Trwa zapis. Spróbuj za chwilę.","Saving. Try again shortly.","Триває збереження. Спробуйте за мить."));
 const erase=remove||$('wipe26').checked,petScope=localName+accountSuffix(),handle=db;
 if(!remove){
  const who=ownerId,encrypted=!!window.E2EE182?.active;
  const canCheck=encrypted&&!E2EE182.locked&&!$('openSecure182')?.hidden;
  const decision=await Logout10.ask({encrypted,canCheck,erase});
  if(!decision||decision==='cancel'||exiting||stopped||!who||who!==ownerId||
   handle!==db||petScope!==localName+accountSuffix()||erase!==$('wipe26').checked||
   document.hidden||document.body.classList.contains('guarded')||window.E2EE182?.running||
   encrypted!==!!window.E2EE182?.active||window.Temp8?.enabled)return;
  if(decision==='check'){
   if(canCheck&&!E2EE182.locked)$('openSecure182')?.click();
   return
  }
  if(decision!=='exit')return;
  if(busy||syncing)return alert(loc312("Trwa zapis. Spróbuj za chwilę.","Saving. Try again shortly.","Триває збереження. Спробуйте за мить."));
 }
 if(window.GamesCloud222?.confirmExit(erase)===false)return;
 if(erase&&window.E2EE182?.pending)return alert(loc312("Zanim usuniesz dane, połącz się z internetem i sprawdź stan szyfrowania w Centrum synchronizacji.","Before erasing data, go online and check the encryption status in Sync Center.","Перед видаленням даних підключіться до інтернету й перевірте стан шифрування в Центрі синхронізації."));
 if(erase&&(!known||state.token!==state.base||conflictRow||state.base&&$('syncLabel').dataset.ok!=='true'))return alert(loc312("Najpierw potwierdź synchronizację. W sekcji „Utwórz kopię” zapisz szyfrowany plik.","Confirm sync first. Save an encrypted file under “Create backup”.","Спочатку перевірте синхронізацію. У розділі «Створити копію» збережіть зашифрований файл."));
 if(remove){
 if(!confirm(loc312("Usuniesz konto Fajranto, historię pracy i zapisy gier z chmury oraz dane tego konta z tej przeglądarki, w tym zdjęcia i własne motywy. Najpierw pobierz kopię danych. Pliki i dane na innych urządzeniach usuń osobno. Kontynuować?","Delete your Fajranto account, work history and game saves from the cloud and this account’s data from this browser, including photos and personal themes? Back up your data first. Remove files and data on other devices separately.","Видалити обліковий запис Fajranto, історію роботи й збереження ігор з хмари та дані цього облікового запису з цього браузера, зокрема фото й власні теми? Спершу збережіть резервну копію. Файли й дані на інших пристроях видаліть окремо.")))return;
 if(prompt(loc312("Wpisz USUŃ, aby trwale usunąć konto i historię z chmury.","Type DELETE to permanently delete your account and cloud history.","Введіть ВИДАЛИТИ, щоб назавжди видалити обліковий запис та історію в хмарі."))!==loc312("USUŃ","DELETE","ВИДАЛИТИ"))return;
 }else if(erase&&!confirm(loc312("Usunąć z tej przeglądarki dane tego konta, w tym historię, kopie lokalne, zdjęcia, motywy, przypomnienia, dane Smart i ScanCore oraz zapisy gier? Niewysłany postęp gier zniknie. Chmura, tryb lokalny, inne konta i pobrane pliki pozostaną.","Erase this account’s data from this browser, including history, local backups, photos, themes, reminders, Smart and ScanCore data and game saves? Unsynced game progress will be lost. Cloud data, local mode, other accounts and downloaded files will remain.","Видалити з цього браузера дані цього облікового запису, зокрема історію, локальні копії, фото, теми, нагадування, дані Smart і ScanCore та збереження ігор? Несинхронізований прогрес ігор зникне. Дані в хмарі, локальний режим, інші облікові записи й завантажені файли залишаться.")))return;
 else if(!erase&&state.token!==state.base&&!confirm(loc312("Masz niewysłane dane na tym urządzeniu. Wylogować?","Unsynced changes on this device. Sign out anyway?","На пристрої є несинхронізовані зміни. Усе одно вийти?")))return;
 if(erase&&(handle?.name!==petScope||handle!==db||petScope!==localName+accountSuffix()))return alert(loc312("Sprawdź konto i odśwież aplikację.","Check the account and reload the app.","Перевірте обліковий запис і оновіть застосунок."));
 exiting=true;stopped=true;
 let deleted=false;
 try{
 if(remove){
 const {data,error}=await api.rpc('mp26_delete_self',{confirmation:'USUN_MP26'});
 if(error||data!==true){alert(loc312("Nie potwierdzono usunięcia. Sprawdź połączenie, aktywację funkcji SQL i zaloguj się ponownie w ciągu 5 minut przed próbą.","Deletion unconfirmed. Check connection and SQL setup and sign in again within 5 minutes of deleting.","Видалення не підтверджено. Перевірте з’єднання та SQL. Увійдіть повторно й виконайте видалення протягом 5 хвилин."));return}
 deleted=true;
 }
 }catch{
  alert(loc312('Nie potwierdzono usunięcia konta. Sprawdź połączenie.','Account deletion was not confirmed. Check your connection.','Видалення облікового запису не підтверджено. Перевірте з’єднання.'));return
 }finally{
  if(remove&&!deleted){exiting=false;stopped=false}
 }
 await Logout10.finish({erase,handle,scope:petScope,deleted,secure:!deleted&&window.Secure196?.enabled&&window.E2EE182?.active});
}
$('delete26').onclick=()=>exit26(true);
(async()=>{
 if(localStorage.getItem(lockStore)&&window.Intro13)await window.Intro13.ready;
 const gateReady=start26();
 delete document.body.dataset.wait13;
 await gateReady
})().then(bootCloud).then(init).catch(()=>warning(loc312("Nie można otworzyć pamięci lub sesji. Sprawdź ustawienia przeglądarki.","Cannot open storage or session. Check browser settings.","Не вдається відкрити сховище чи сеанс. Перевірте налаштування браузера.")));
