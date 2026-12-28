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
 pinNote:['PIN osłania widok, nie szyfruje danych ani plików. Nie obejmuje widżetu. Nie da się go odzyskać w aplikacji — zapisz najpierw kopię JSON.','The PIN shields the screen, not encrypting data or files. It does not cover the widget. You cannot recover it in the app — save a JSON backup first.','PIN захищає екран, але не шифрує дані чи файли. Не захищає віджет. Його не можна відновити у застосунку — спершу збережіть копію JSON.'],
 visibility:['Widoczność kwot','Amount visibility','Видимість сум'],
 hideAmounts:['Ukrywaj kwoty','Hide amounts','Приховувати суми'],
 maskNote:['To samo ustawienie co ikona oka. Ukrywa kwoty w widokach aplikacji, nie zabezpiecza plików ani nie zastępuje PIN-u.','Same setting as the eye icon. Hides amounts in app views, does not protect files or replace the PIN.','Те саме налаштування, що й значок ока. Приховує суми у вікнах застосунку, не захищає файли та не замінює PIN.'],
 data:['Konto i dane','Account & data','Обліковий запис і дані'],
 storage:['Tryb zapisu','Storage mode','Режим збереження'],
 account:['Konto i chmura','Account & cloud','Обліковий запис і хмара'],
 backup:['Kopie i odzyskiwanie danych','Backups & recovery','Копії та відновлення даних'],
 cloudProtection:['Szyfrowanie danych','Data encryption','Шифрування даних'],
 cloudProtectionState:['Brak E2EE dla bieżącego zapisu','No E2EE for live data','Немає E2EE для поточних даних'],
 cloudProtectionNote:['Administrator z uprawnieniami do bazy może odczytać synchronizowane dane. Możesz już zabezpieczyć osobno pobraną kopię hasłem.','An administrator with database access can read synced data. You can now protect a separately downloaded backup with a passphrase.','Адміністратор із доступом до бази може прочитати синхронізовані дані. Окремо завантажену копію вже можна захистити паролем.'],
 backupNote:['Wybierz szyfrowaną kopię lub dotychczasowy jawny JSON. Hasła kopii nie odzyskasz w aplikacji.','Choose an encrypted backup or the existing readable JSON. Backup passphrases cannot be recovered in the app.','Виберіть зашифровану копію або звичайний відкритий JSON. Пароль копії не можна відновити в застосунку.'],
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
async function exit26(remove=false){
 if(exiting||!ownerId||window.E2EE182?.running)return;
 if(busy||syncing)return alert(loc312("Trwa zapis. Spróbuj za chwilę.","Saving. Try again shortly.","Триває збереження. Спробуйте за мить."));
 const erase=remove||$('wipe26').checked,petScope=localName+accountSuffix();
 if(erase&&(!known||state.token!==state.base||conflictRow||state.base&&$('syncLabel').dataset.ok!=='true'))return alert(loc312("Najpierw potwierdź synchronizację. Zachowaj kopię JSON.","Confirm sync first. Keep a JSON backup.","Спочатку перевірте синхронізацію. Збережіть копію JSON."));
 if(erase&&window.E2EE182?.active&&!confirm(loc312('Usuniesz też klucz tego urządzenia. Czy masz zapisany aktualny kod odzyskiwania?','This also removes the device key. Have you saved the current recovery code?','Ви також видалите ключ пристрою. Ви зберегли поточний код відновлення?')))return;
 if(remove){
 if(!confirm(loc312("Usuniesz konto Fajranto i jego historię ze wszystkich synchronizowanych urządzeń. Usuniesz też zapis pupila w chmurze i na tym urządzeniu. Eksportuj dane pracy przed usunięciem. Kontynuować?","This will delete your Fajranto account and history on all synced devices. Your cloud and local pet saves on this device will also be deleted. Export work data first. Continue?","Обліковий запис Fajranto та історію на всіх синхронізованих пристроях буде видалено. Збереження улюбленця у хмарі та на цьому пристрої також буде видалено. Спершу експортуйте робочі дані. Продовжити?")))return;
 if(prompt(loc312("Wpisz USUŃ, aby trwale usunąć konto i historię z chmury.","Type DELETE to permanently delete your account and cloud history.","Введіть ВИДАЛИТИ, щоб назавжди видалити обліковий запис та історію в хмарі."))!==loc312("USUŃ","DELETE","ВИДАЛИТИ"))return;
 }else if(erase&&!confirm(loc312("Usunąć z tego urządzenia pamięć konta, jego kopie lokalne, zdjęcie, przypomnienia i lokalny zapis pupila? Niezsynchronizowany postęp pupila zostanie utracony. Chmura i osobny tryb lokalny pozostaną.","Erase this account’s offline data, local backups, photo, reminders and local pet save from this device? Unsynced pet progress will be lost. Cloud and separate local mode stay unchanged.","Видалити з цього пристрою локальні дані облікового запису, копії, фото, нагадування й локальне збереження улюбленця? Несинхронізований прогрес улюбленця буде втрачено. Хмара та окремий локальний режим залишаться без змін.")))return;
 else if(!erase&&state.token!==state.base&&!confirm(loc312("Masz niewysłane dane na tym urządzeniu. Wylogować?","Unsynced changes on this device. Sign out anyway?","На пристрої є несинхронізовані зміни. Усе одно вийти?")))return;
 exiting=true;stopped=true;
 let deleted=false;
 try{
 if(remove){
 const {data,error}=await api.rpc('mp26_delete_self',{confirmation:'USUN_MP26'});
 if(error||data!==true){alert(loc312("Nie potwierdzono usunięcia. Sprawdź połączenie, aktywację funkcji SQL i zaloguj się ponownie w ciągu 5 minut przed próbą.","Deletion unconfirmed. Check connection and SQL setup and sign in again within 5 minutes of deleting.","Видалення не підтверджено. Перевірте з’єднання та SQL. Увійдіть повторно й виконайте видалення протягом 5 хвилин."));return}
 deleted=true;
 }
 await stopExit31();
 const result=await api.auth.signOut({scope:'local'});
 if(result.error&&!deleted)throw result.error;
 if(erase){
 if(window.Work30?.eraseSmart116?.(petScope)===false)alert(loc312('Nie potwierdzono usunięcia lokalnej historii Smart.','Local Smart history cleanup was not confirmed.','Не підтверджено очищення локальної історії Smart.'));
 if(window.Pets675?.erase(petScope)===false)alert(loc312('Nie potwierdzono usunięcia lokalnego zapisu pupila.','Local pet save deletion was not confirmed.','Не підтверджено видалення локального збереження улюбленця.'));
 document.body.classList.add('guarded');
 db.close();
 await new Promise(resolve=>{
 const q=indexedDB.deleteDatabase(localName+accountSuffix());
 q.onsuccess=resolve;
 q.onerror=q.onblocked=()=>{alert(loc312("Nie potwierdzono usunięcia danych offline. Zamknij pozostałe karty aplikacji.","Offline cleanup unconfirmed. Close other app tabs.","Очищення локальних даних не підтверджено. Закрийте інші вкладки застосунку."));resolve()};
 });
 }
 if(deleted)alert(loc312("Usunięto konto z chmury. Usuń też osobne kopie i dane na pozostałych urządzeniach.","Cloud account deleted. Remove separate backups and data on other devices too.","Обліковий запис у хмарі видалено. Видаліть також окремі копії й дані на інших пристроях."));
 identityChanged();
 }catch{alert(deleted?loc312("Konto usunięte z chmury. Sprawdź dane lokalne.","Cloud account deleted. Check local data.","Обліковий запис у хмарі видалено. Перевірте локальні дані."):loc312("Nie potwierdzono wylogowania. Sprawdź połączenie.","Sign-out unconfirmed. Check connection.","Вихід не підтверджено. Перевірте з’єднання."));if(deleted)identityChanged()}
 finally{if(!document.body.style.visibility){exiting=false;stopped=false}}
}
$('delete26').onclick=()=>exit26(true);
(async()=>{
 if(localStorage.getItem(lockStore)&&window.Intro13)await window.Intro13.ready;
 const gateReady=start26();
 delete document.body.dataset.wait13;
 await gateReady
})().then(bootCloud).then(init).catch(()=>warning(loc312("Nie można otworzyć pamięci lub sesji. Sprawdź ustawienia przeglądarki.","Cannot open storage or session. Check browser settings.","Не вдається відкрити сховище чи сеанс. Перевірте налаштування браузера.")));
