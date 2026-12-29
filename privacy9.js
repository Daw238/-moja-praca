'use strict';
// A single entry point in the existing lock dialog. Reuse the live controls
// so their account, PIN, recovery and synchronization checks remain in force.
(() => {
 function install(){
  if(window.Secure196?.enabled!==true||!window.Temp8?.ready||window.Privacy9)return;
  const id=k=>document.getElementById(k),panel=id('privacy26'),lock=id('privacyBtn');
  const key=id('openSecure182'),devices=id('devicesPrivacy8'),account=id('privacyAccount179');
  if(!panel||!key||!lock||!account)return;
  const T=(pl,en,uk)=>typeof loc312==='function'?loc312(pl,en,uk):pl;
  function make(tag,name,text=''){
   const n=document.createElement(tag);n.id=name;n.textContent=text;
   if(tag==='button')n.type='button';
   return n
  }
  function icon(path){
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
   svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
   p.setAttribute('d',path);svg.append(p);return svg
  }
  const section=make('section','security9'),header=make('div','securityHead9');
  const heading=make('h3','securityTitle9'),state=make('span','securityState9'),hint=make('p','securityHint9');
  const attention=make('p','securityNotice9'),actions=make('div','securityActions9');
  section.setAttribute('aria-labelledby',heading.id);attention.setAttribute('role','status');
  header.append(icon('M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5L12 2ZM9 11v-1a3 3 0 0 1 6 0v1m-7 0h8v5H8z'),state,heading);
  const scan=make('button','scanDevice9',T('Skanuj kod QR','Scan QR code','Сканувати QR-код'));
  scan.prepend(icon('M3 8V3h5m8 0h5v5M3 16v5h5m13-5v5h-5M7 7h3v3H7zm7 0h3v3h-3zm-7 7h3v3H7zm7 0h1v3h2m0-3h.1'));
  const help=make('details','securityRecovery9'),lost=make('button','lostPhone9',T('Zgubiłem telefon','I lost my phone','Я загубив телефон'));
  help.append(make('summary','securitySummary9',T('Jak odzyskać dostęp?','How do I recover access?','Як відновити доступ?')),
   make('p','securitySteps9',T(
    'Na nowym urządzeniu zaloguj się na to samo konto. Zatwierdź dostęp na zaufanym urządzeniu lub użyj klucza odzyskiwania. Sam klucz nie zastępuje logowania. PIN chroni tylko ekran.',
    'Sign in to the same account on the new device. Approve access on a trusted device or use your recovery key. You need to sign in even with a key. A PIN only protects the screen.',
    'На новому пристрої увійдіть у той самий обліковий запис. Підтвердьте доступ на довіреному пристрої або скористайтеся ключем відновлення. Навіть із ключем потрібно увійти. PIN захищає лише екран.')),lost);
  scan.hidden=help.hidden=true;
  if(devices)actions.append(scan,devices);
  actions.append(key);
  section.append(header,hint,attention,actions);
  if(devices)section.append(help);
  panel.querySelector('.privacyHead179').after(section);
  // Retain storage and encryption details without repeating them above the fold.
  const storage=id('privacyStorage179').parentElement,protection=panel.querySelector('[data-privacy179="cloudProtectionState"]').parentElement;
  const details=make('details','storageDetails9');
  details.append(make('summary','storageSummary9',T('Zapis i szyfrowanie','Storage and encryption','Зберігання та шифрування')));
  const scope=make('p','cloudScope9',T(
   'E2EE chroni historię pracy i ustawienia wysyłane do chmury. Serwer nadal widzi dane konta i nazwy urządzeń. Ta ochrona nie obejmuje danych lokalnych, eksportów, Pets ani powiadomień. Starsze kopie mogą być jawne.',
   'E2EE protects work history and settings sent to the cloud. The server still sees account details and device names. Local data, exports, Pets and notifications are outside this protection. Older backups may be unencrypted.',
   'Наскрізне шифрування захищає історію роботи й налаштування, які надсилаються в хмару. Сервер бачить дані облікового запису й назви пристроїв. Захист не охоплює локальні дані, експорт, Pets та сповіщення. Старі копії можуть бути незашифровані.'));
  scope.className='privacyHint179';
  storage.before(details);details.append(storage,protection,scope);
  const base=lock.getAttribute('aria-label')||id('privacyTitle179').textContent;
  const signed=()=>typeof ownerId!=='undefined'&&!!ownerId;
  const trusted=()=>signed()&&!window.Temp8.enabled&&!!window.Devices8?.available;
  const actionReady=()=>panel.open&&trusted()&&!document.querySelector('dialog[open]:not(#privacy26)');
  scan.onclick=()=>{if(actionReady()&&!scan.hidden)window.Scanner9?.open()};
  lost.onclick=()=>{if(actionReady())window.Devices8.open(true)};
  function refresh(){
   const secure=window.E2EE182,temp=window.Temp8.enabled,cloud=signed(),ready=trusted();
   const notice=ready&&!!window.Devices8?.attention;
   lock.classList.toggle('hasNotice9',notice);
   lock.setAttribute('aria-label',base+(notice?T(' · sprawdź urządzenia',' · check devices',' · перевірте пристрої'):''));
   scan.hidden=!ready||typeof window.Scanner9?.open!=='function';
   help.hidden=!ready;
   if(!panel.open||!ready)help.open=false;
   if(!panel.open){details.open=false;return}
   protection.hidden=!cloud;
   scope.hidden=!cloud||!secure?.active;
   const status=temp?T('Sesja tymczasowa','Temporary session','Тимчасовий сеанс'):
    !cloud?T('Tryb lokalny','Local mode','Локальний режим'):
    T('Zalogowano','Signed in','Вхід виконано');
   let title,info;
   if(temp){
    title=T('Tylko na tę sesję','This session only','Лише для цього сеансу');
    info=T('Nie wpisuj tu klucza. Po 90 sekundach bez kontaktu z serwerem, także w tle, sesja wygaśnie i stracisz niewysłane zmiany.','Keep your key off this device. After 90 seconds without server contact, even in the background, the session ends and unsent changes are lost.','Не вводьте тут ключ. Через 90 секунд без зв’язку із сервером, навіть у фоновому режимі, сеанс завершиться й ненадіслані зміни зникнуть.');
   }else if(!cloud){
    title=T('Historia w tej przeglądarce','History in this browser','Історія у цьому браузері');
    info=T('Przed zmianą telefonu zapisz szyfrowaną kopię poza urządzeniem.','Save an encrypted backup elsewhere before changing phones.','Перед зміною телефону збережіть зашифровану копію на іншому носії.');
   }else if(secure?.pending||secure?.mode==='unknown'){
    title=T('Sprawdzam ochronę historii','Checking history protection','Перевіряю захист історії');
    info=T('Połącz się z internetem i zaczekaj na potwierdzenie.','Connect to the internet and wait for confirmation.','Підключіться до інтернету й дочекайтеся підтвердження.');
   }else if(secure?.active){
    title=T('Historia w chmurze jest zaszyfrowana','Cloud history is encrypted','Історію в хмарі зашифровано');
    info=secure.locked?T('Potwierdź dostęp na zaufanym urządzeniu lub użyj klucza odzyskiwania.','Approve access on a trusted device or use your recovery key.','Підтвердьте доступ на довіреному пристрої або введіть ключ відновлення.'):
     T('Na nowym urządzeniu po zalogowaniu użyj klucza odzyskiwania lub zatwierdź dostęp tutaj.','After signing in on a new device, use your recovery key or approve access here.','Після входу на новому пристрої скористайтеся ключем відновлення або підтвердьте доступ тут.');
   }else{
    title=T('Historia bez szyfrowania E2EE','History without end-to-end encryption','Історія без наскрізного шифрування');
    info=T('Administrator bazy może odczytać synchronizowane dane. Zapisz osobną, szyfrowaną kopię.','A database administrator can read synced data. Save a separate encrypted backup.','Адміністратор бази може читати синхронізовані дані. Збережіть окрему зашифровану копію.');
   }
   for(const [n,value] of [[state,status],[heading,title],[hint,info],[attention,notice?T('Sprawdź prośby i ostatnie zdarzenia w Zaufanych urządzeniach.','Check requests and recent events in Trusted devices.','Перевірте запити й останні події на довірених пристроях.'):'']]){
    if(n.textContent!==value)n.textContent=value;
   }
  }
  window.Privacy9=Object.freeze({refresh});
  const watch=new MutationObserver(refresh);
  for(const node of [panel,id('e2ee182'),id('gate26')])if(node)watch.observe(node,{attributes:true,attributeFilter:['open']});
  watch.observe(key,{attributes:true,attributeFilter:['hidden','disabled']});
  document.addEventListener('visibilitychange',refresh);
  refresh();
 }
 if(document.readyState==='complete')install();
 else document.addEventListener('DOMContentLoaded',install,{once:true});
})();
