'use strict';
// A camera link in the wrong browser must not trigger sign-in or a second pairing request.
window.Entry9=(()=>{
 const enabled=window.Secure196?.enabled===true;
 const qr=enabled&&/^#pair8=/.test(location.hash);
 const localKey=()=>'fajranto:local9:'+localName;
 const el=(parent,tag,text='',cls='')=>{const node=document.createElement(tag);node.textContent=text;node.className=cls;parent.append(node);return node};
 const T=(pl,en,uk)=>loc312(pl,en,uk);
 function chooseLocal(on){try{if(on)localStorage.setItem(localKey(),'yes');else localStorage.removeItem(localKey())}catch{}}
 function first(){
  if(qr)return true;
  try{
   if(localStorage.getItem(localKey())==='yes')return false;
   return !localStorage.getItem(localName+':setup20')&&!localStorage.getItem('fajranto:news:'+localName+':0.6.195 Beta')
  }catch{return false}
 }
 async function screen(client){
  window.Startup196?.pause();
  await window.Intro13?.ready;
  const d=el(document.body,'dialog');d.id='entry9';d.setAttribute('aria-labelledby','entryHeading9');d.oncancel=e=>e.preventDefault();
  const bar=el(d,'div','','entryBrand9'),img=el(bar,'img');img.src='fajranto-180.png';img.alt='';img.width=46;img.height=46;
  el(bar,'b','Fajranto');
  const h=el(d,'h2',T('Gdzie zapisywać dane?','Where should we save your data?','Де зберігати дані?'));
  h.id='entryHeading9';h.tabIndex=-1;
  if(qr){
   const note=el(d,'div','','qrTip9');
   el(note,'strong',T('Kod otworzył się w innej przeglądarce?','Did the code open in another browser?','Код відкрився в іншому браузері?'));
   el(note,'p',T('Wróć do Fajranto, w którym widzisz swoje wpisy. Stuknij kłódkę u góry i wybierz „Skanuj kod QR”. Możesz też porównać cyfry w prośbie o dostęp. Tutaj nie musisz się logować.','Go back to the browser where you see your entries. Tap the padlock at the top and choose “Scan QR code”. You can also compare the digits in the access request. You do not need to sign in here.','Поверніться до браузера зі своїми записами. Натисніть замок угорі й виберіть «Сканувати QR-код». Також можна порівняти цифри в запиті на доступ. Тут не потрібно входити.'));
  }
  el(d,'p',T('Zaloguj się przez Google, aby korzystać z historii w chmurze na swoich urządzeniach.','Sign in with Google to access your cloud history across devices.','Увійдіть через Google, щоб бачити історію на своїх пристроях.'));
  el(d,'p',enabled?T('Masz już wpisy? Wybierz to samo konto Google. Zaszyfrowaną historię odblokujesz dodatkowo zaufanym urządzeniem lub kluczem odzyskiwania.','Use the same Google account. For encrypted history you also need a trusted device or your recovery key.','Виберіть той самий обліковий запис Google. Для зашифрованої історії також потрібен довірений пристрій або ключ відновлення.'):T('Masz już wpisy w chmurze? Wybierz to samo konto Google.','Already have cloud entries? Use the same Google account.','Уже маєте записи в хмарі? Виберіть той самий обліковий запис Google.'),'entryNote9');
  const msg=el(d,'p','','entryError9');msg.setAttribute('role','alert');
  const submit=el(d,'button',T('Kontynuuj z Google','Continue with Google','Продовжити з Google'),'primary');
  submit.id='enter9';submit.type='button';
  const split=el(d,'div','','entryOptions9');
  const guest=el(split,'button',T('Kontynuuj bez konta','Continue without an account','Продовжити без облікового запису'));
  guest.type='button';guest.id='guest9';
  el(split,'p',T('Wpisy zostaną tylko tutaj. Po wyczyszczeniu danych strony możesz je stracić. Zalogować się możesz też później.','Local entries can be lost when site data is cleared. You can sign in later.','Дані лише тут. Очищення даних сайту може їх видалити. Увійти можна пізніше.'));
  if(enabled){
   const a=el(d,'a',T('To cudzy komputer · tylko na tę sesję','Shared computer · this session only','Чужий комп’ютер · лише на цей сеанс'));
   a.href='./?session=temporary';
  }
  d.showModal();h.focus({preventScroll:true});
  return new Promise(resolve=>{
   let running=false;
   function busy(b){running=b;submit.disabled=b;guest.disabled=b}
   function retryGoogle(){
    busy(false);
    msg.textContent=T('Logowanie przerwane. Spróbuj ponownie lub kontynuuj bez konta.','Sign-in interrupted. Try again or continue without an account.','Вхід перервано. Спробуйте ще раз або продовжте без облікового запису.');
   }
   // Browser Back can restore this dialog with both actions still disabled.
   function returned(e){if(e.persisted&&running&&d.open)retryGoogle()}
   window.addEventListener('pageshow',returned);
   guest.onclick=()=>{
    if(!d.open||running)return;
    window.removeEventListener('pageshow',returned);
    d.close();d.remove();window.Startup196?.resume();
    chooseLocal(true);resolve(null)
   };
   submit.onclick=async()=>{
    if(!d.open||running)return;
    if(!navigator.onLine){msg.textContent=T('Logowanie wymaga internetu.','Sign-in requires internet access.','Для входу потрібен інтернет.');return}
    busy(true);msg.textContent=T('Logowanie…','Signing in…','Вхід…');
    try{
     const res=await client.auth.signInWithOAuth({provider:'google',options:{redirectTo:new URL('.',location.href).href}});
     if(res.error)throw res.error;
     if(!res.data?.url)retryGoogle();
    }catch(error){
     busy(false);
     msg.textContent=error?.status===429?T('Odczekaj chwilę przed kolejną próbą.','Wait a moment before trying again.','Зачекайте трохи перед наступною спробою.'):T('Nie udało się zalogować. Spróbuj ponownie.','Sign-in failed. Try again.','Не вдалося увійти. Спробуйте ще раз.');
    }
   };
  })
 }
 async function login(client,session,temporary,failed){
  if(session){if(!temporary)chooseLocal(false);return session}
  if(!window.MPconfig?.google||temporary||failed)return null;
  if(!first())return null;
  return screen(client)
 }
 return Object.freeze({login,qr});
})();
