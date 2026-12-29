'use strict';
// Keep the page covered during teardown. The marker contains only a session
// identifier, never authentication credentials, keys or instructions to erase.
window.Logout10=(()=>{
 let login='',marker='',shield,message,retry,pending=false,working=false;
 const T=(pl,en,uk)=>loc312(pl,en,uk);
 const wait=async(fn,ms)=>{
  let timer;
  try{return await Promise.race([Promise.resolve().then(fn),new Promise(resolve=>{timer=setTimeout(()=>resolve(null),ms)})])}
  catch{return null}finally{clearTimeout(timer)}
 };
 function store(action){
  for(const name of ['localStorage','sessionStorage']){
   try{
    const s=window[name];
    if(action==='set'){s.setItem(marker,login);return true}
    if(s.getItem(marker)!==login)continue;
    if(action==='check')return true;
    if(action==='clear')s.removeItem(marker)
   }catch{}
  }
  return false
 }
 function cover(){
  pending=true;exiting=true;stopped=true;
  document.documentElement.classList.add('exiting10');
  document.documentElement.classList.remove('preparing196');
  try{window.Scanner9?.close();window.Startup196?.pause?.();window.Intro13?.targetReady?.()}catch{}
  for(const d of document.querySelectorAll('dialog[open]'))if(d!==shield)d.close();
  if(!shield){
   shield=document.createElement('dialog');shield.id='logoutLock10';
   shield.setAttribute('closedby','none');
   shield.addEventListener('cancel',e=>{e.preventDefault();e.stopImmediatePropagation()},true);
   window.addEventListener('keydown',e=>{
    if(pending&&e.key==='Escape'){e.preventDefault();e.stopImmediatePropagation()}
   },true);
   shield.addEventListener('close',()=>{
    if(pending&&shield.isConnected&&!shield.open)shield.showModal()
   });
   message=document.createElement('p');message.id='logoutStatus10';message.setAttribute('role','status');
   shield.setAttribute('aria-labelledby',message.id);
   retry=document.createElement('button');retry.type='button';retry.id='retryLogout10';
   retry.textContent=T('Dokończ wylogowanie','Finish signing out','Завершити вихід');
   shield.append(message,retry);document.body.append(shield);
  }
  if(!shield.open)shield.showModal();
  retry.hidden=true;
  message.textContent=T('Wylogowuję z tego urządzenia…','Signing out on this device…','Вихід на цьому пристрої…');
 }
 function interrupted(again){
  working=false;
  message.textContent=T('Widok danych jest zablokowany. Nie udało się potwierdzić wylogowania na tym urządzeniu. Sprawdź połączenie i spróbuj ponownie.',
    'Your data is hidden. Sign-out on this device could not be confirmed. Check your connection and try again.',
    'Дані приховано. Не вдалося підтвердити вихід на цьому пристрої. Перевірте з’єднання та повторіть спробу.');
  if(!shield.open)shield.showModal();
  retry.hidden=false;retry.onclick=again;retry.focus();
 }
 function guard(sid){
  login=sid||'current';marker='fajranto:exit10:'+localName+'|'+cfg.url+'|'+ownerId;
  if(!store('check'))return false;
  cover();interrupted(()=>finish({}));return true
 }
 async function finish({erase=false,handle,scope,deleted=false,secure=false}){
  if(working)return;
  working=true;
  cover();store('set');
  const retryNow=()=>finish({erase,handle,scope,deleted,secure});
  const auth=api.auth;
  const before=await wait(()=>auth.getSession(),2200);
  const former=before?.data?.session;
  // Never sign a new user/session out, or wipe its storage, during a retry.
  if(former&&(former.user?.id!==ownerId||(login!=='current'&&sessionIdentity196(former)!==login))){
   store('clear');identityChanged();return
  }
  if((!before||before.error)&&!deleted)return interrupted(retryNow);
  const [,remote]=await Promise.all([
   wait(()=>stopExit31(),2400),
   secure&&former?wait(()=>Access8.end(),3500):true
  ]);
  const result=await wait(()=>auth.signOut({scope:'local'}),5500);
  const after=await wait(()=>auth.getSession(),2300);
  if(!after||after.error||after.data?.session!==null)return interrupted(retryNow);
  const uncertain=!former||!result||result.error||remote!==true;
  if(erase&&!await wipeAccount193(handle,scope).catch(()=>false)){
   alert(T('Wylogowano. Nie udało się potwierdzić usunięcia wszystkich danych tego konta z przeglądarki. Zamknij pozostałe karty Fajranto i sprawdź pamięć witryny.','Signed out. Could not confirm removal of all account data from this browser. Close other Fajranto tabs and check site storage.','Вихід виконано. Не вдалося підтвердити видалення всіх даних з браузера. Закрийте інші вкладки Fajranto та перевірте сховище сайту.'))
  }
  store('clear');
  if(deleted)alert(T('Usunięto konto z chmury. Usuń też osobne kopie i dane na pozostałych urządzeniach.','Cloud account deleted. Remove separate backups and data on other devices too.','Обліковий запис у хмарі видалено. Видаліть також окремі копії й дані на інших пристроях.'));
  else if(uncertain)alert(T('Wylogowano na tym urządzeniu. Serwer nie potwierdził zakończenia sesji. Jeśli korzystasz z zaufanych urządzeń, sprawdź ich listę po odzyskaniu połączenia.','Signed out on this device. The server did not confirm the end of the session. If you use trusted devices, review the list when online.','Вихід на цьому пристрої виконано. Сервер не підтвердив закінчення сеансу. Після підключення перевірте список довірених пристроїв.'));
  // The cached sign-in page may not exist yet on the very first visit.
  // Leave a clear result and retry on reconnect if the old document survives.
  message.textContent=T('Wylogowano na tym urządzeniu.','Signed out on this device.','Вихід на цьому пристрої виконано.');
  const reopen=()=>location.replace(new URL('.',location.href).href);
  if(!navigator.onLine)window.addEventListener('online',reopen,{once:true});
  setTimeout(()=>{
   retry.textContent=T('Wróć do logowania','Return to sign-in','Повернутися до входу');
   retry.onclick=reopen;retry.hidden=false
  },1800);
  identityChanged()
 }
 window.addEventListener('pageshow',e=>{if(e.persisted&&(pending||stopped))location.replace(new URL('.',location.href).href)});
 window.addEventListener('storage',e=>{
  if(!marker||e.key!==marker||working)return;
  if(e.oldValue===login&&e.newValue===null&&pending){identityChanged();return}
  if(pending||e.newValue!==login)return;
  // Another tab is signing out. Release its data file to allow an explicit
  // account wipe, and leave the cover in place until local sign-out completes.
  cover();
  try{db?.close()}catch{}
  interrupted(()=>finish({}))
 });
 // A key check is a separate action. Closing that screen never resumes sign-out.
 function ask({encrypted,canCheck,erase}){
  if(pending||document.getElementById('logout196'))return Promise.resolve(null);
  return new Promise(resolve=>{
   const d=document.createElement('dialog');
   d.id='logout196';
   d.setAttribute('aria-labelledby','logoutTitle196');
   d.setAttribute('aria-describedby','logoutStatus196 logoutNote196');
   function add(tag,id,text){
    const n=document.createElement(tag);n.id=id;n.textContent=text;d.append(n);return n
   }
   function choice(id,text,result){
    const b=add('button',id,text);b.type='button';
    b.onclick=()=>{if(d.open)d.close(result)};
    return b
   }
   const badge=add('div','logoutBadge196',T('Konto i chmura','Account and cloud','Обліковий запис і хмара'));
   const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
   svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');
   path.setAttribute('d',encrypted?'M12 2 4 5v6c0 5 4 9 8 11 4-2 8-6 8-11V5L12 2Zm-3.5 9.5 2.5 2.6 4.7-5':'M10 4H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h5m5-13 5 5-5 5m5-5H9');
   svg.append(path);badge.prepend(svg);
   const title=add('h2','logoutTitle196',T('Wylogować się z tego urządzenia?','Sign out on this device?','Вийти на цьому пристрої?'));
   title.tabIndex=-1;title.autofocus=true;
   add('p','logoutStatus196',encrypted?
    T('Jeśli to Twoje ostatnie zaufane urządzenie, do ponownego otwarcia historii w chmurze będzie potrzebny klucz odzyskiwania.',
      'If this is your last trusted device, you’ll need your recovery key to reopen your cloud history.',
      'Якщо це ваш останній довірений пристрій, для повторного доступу до історії в хмарі знадобиться ключ відновлення.'):
    T('Historia zapisana w chmurze pozostanie na Twoim koncie. Aby znów ją zobaczyć, zaloguj się ponownie.',
      'Your saved cloud history will stay in your account. Sign in again to see it.',
      'Історія, збережена в хмарі, залишиться у вашому обліковому записі. Увійдіть знову, щоб переглянути її.'));
   add('p','logoutNote196',erase?
    T('Wybrano też usunięcie danych tego konta z przeglądarki. Potwierdzisz to osobno.',
      'You also chose to remove this account’s data from the browser. You’ll confirm that separately.',
      'Ви також вибрали видалення даних цього облікового запису з браузера. Ви підтвердите це окремо.'):
    T('Pamięć offline tego konta pozostanie w tej przeglądarce.',
      'This browser will keep this account’s offline data.',
      'Офлайн-дані цього облікового запису залишаться в цьому браузері.'));
   if(canCheck){
    choice('verifyLogout196',T('Sprawdź klucz odzyskiwania','Check recovery key','Перевірити ключ відновлення'),'check').className='primary';
    add('p','logoutHint196',T('Sprawdzenie klucza nie wyloguje Cię.','Checking your key keeps you signed in.','Перевірка ключа не завершить сеанс.'));
   }
   const accept=choice('acceptLogout196',T('Wyloguj się','Sign out','Вийти'),'exit');
   if(!canCheck)accept.className='primary';
   choice('cancelLogout196',T('Anuluj','Cancel','Скасувати'),'cancel');
   d.addEventListener('close',()=>{
    const result=d.returnValue;d.remove();
    resolve(pending?null:result)
   },{once:true});
   document.body.append(d);
   try{d.showModal()}catch{d.remove();resolve(null)}
  })
 }
 return Object.freeze({ask,guard,finish,get pending(){return pending}})
})();
