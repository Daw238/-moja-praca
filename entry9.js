'use strict';
// A camera link in the wrong browser must not trigger sign-in or a second pairing request.
window.Entry9=(()=>{
 let recover273=false;
 function sunset273(){
  const sky=document.createElement('div');sky.className='sunrise273';sky.setAttribute('aria-hidden','true');
  sky.innerHTML='<svg viewBox="0 0 400 245" preserveAspectRatio="xMidYMid slice"><defs><linearGradient id="warm273" x2="0" y2="1"><stop stop-color="#ffda68"/><stop offset="1" stop-color="#ff6956"/></linearGradient></defs><circle cx="200" cy="127" r="95" fill="#ffa36821"/><circle cx="200" cy="127" r="84" fill="url(#warm273)"/><g stroke="#3b122c" stroke-linecap="round">'+Array.from({length:12},(_,i)=>'<path transform="rotate('+30*i+' 200 127)" d="M200 53v9" stroke-width="3"/>').join('')+'<path d="M157 95L200 127L254 79" fill="none" stroke-width="8"/><circle cx="200" cy="127" r="8" fill="#3b122c"/></g><path fill="#b33060" d="M0 94L32 124L84 82L140 145L180 164L232 152L304 94L330 118L352 95L400 137V245H0Z"/><path fill="#70194e" d="M0 114L61 148L86 109L136 176L199 194L255 169L306 115L318 162L365 127L400 151V245H0Z"/><path fill="#401139" d="M0 135L66 169L95 156L154 190L220 202L312 169L348 175L400 143V245H0Z"/><path fill="#210e27" d="M0 156L95 198L207 216L320 194L400 165V245H0Z"/>'+Array.from({length:38},(_,i)=>{const x=i*11,h=11+((i*13)%31)*(Math.abs(x-200)/160);return '<path transform="translate('+x+' '+(217-Math.abs(x-200)*.27)+')" d="M-10 8L0 -'+h+'L10 8Z" fill="#210e27"/>'}).join('')+'</svg>';return sky
 }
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
  el(note,'p',T('Wróć do przeglądarki z wpisami. Otwórz suwaki, potem Prywatność i Skanuj kod QR. Możesz też porównać cyfry w prośbie o dostęp. Tutaj nie musisz się logować.','Return to the browser with your entries. Open the sliders, Privacy and Scan QR code. You can also compare the request digits. No sign-in needed here.','Поверніться до браузера із записами. Відкрийте повзунки, Приватність і Сканувати QR-код. Можна також звірити цифри запиту. Тут вхід не потрібен.'));
  }
  el(d,'p',T('Google pozwala korzystać z tych samych wpisów na kilku urządzeniach.','Sign in with Google to see your entries on multiple devices.','Увійдіть через Google, щоб бачити записи на різних пристроях.'));
  el(d,'p',enabled?T('Wybierz konto z wpisami. Do zaszyfrowanej historii potrzebujesz też klucza lub zaufanego urządzenia.','Choose the account with your entries. Encrypted history also needs a key or trusted device.','Виберіть обліковий запис із даними. Для зашифрованої історії потрібен ключ або довірений пристрій.'):T('Wybierz konto Google z wpisami.','Choose the Google account with your entries.','Виберіть обліковий запис Google із записами.'),'entryNote9');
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
  if(!qr){
   d.classList.add('welcome273');d.prepend(sunset273());
   h.textContent=T('Twoje godziny i zarobki','Your hours and earnings','Ваші години й заробіток');
   const note=d.querySelector('.entryNote9'),desc=h.nextElementSibling;
   const details=el(d,'details'),intro=el(details,'summary',T('Jak zapisywane są dane?','How is data saved?','Як зберігаються дані?'));
   details.append(desc,note);
   guest.textContent=T('Zacznij','Start','Почати');guest.className='primary';submit.className='';submit.textContent=T('Mam konto · Google','Sign in with Google','Маю акаунт Google');
   const restore=el(d,'button',T('Przywróć kopię','Restore backup','Відновити копію'));restore.id='restore273';restore.type='button';
   restore.onclick=()=>{if(!guest.disabled){recover273=true;guest.click()}};
   d.append(guest,split,submit,restore,details);if(d.querySelector('a'))d.append(d.querySelector('a'))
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
     const res=await client.auth.signInWithOAuth({provider:'google',options:{queryParams:{prompt:'select_account'},redirectTo:new URL('.',location.href).href}});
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
 return Object.freeze({login,qr,sunset273,takeRestore(){const yes=recover273;recover273=false;return yes}});
})();
