'use strict';
// This view receives device metadata only. Authorization and keys stay
// in Access8. It never writes to the account snapshot, storage or Lumi memory.
(() => {
 if(globalThis.Secure196?.enabled!==true||!window.Temp8?.ready)return;
 const id = key => document.getElementById(key);
 const access = () => window.Access8;
 const readyUI = () => !document.documentElement.matches('.preparing196,[data-expired8],[data-temp-background8]') &&
  !document.body.matches('.guarded,.locked191,[data-wait13]') && !id('gate26')?.open &&
  !id('tempLogin8')?.open && !window.Startup196 && !id('add')?.disabled &&
  !window.E2EE182?.pending && !window.E2EE182?.running && !window.E2EE182?.locked;
 const available = () => !window.Temp8?.enabled && !!window.E2EE182?.active && !!access()?.ready() && readyUI();
 const allowed = () => !document.hidden && available();
 const current = () => typeof ownerId==='undefined' ? access() : ownerId;
 const contextual = () => window.SmartNews196?.profile()?.ready === true;
 function node(tag,cls='',text=''){
  const n=document.createElement(tag);if(cls)n.className=cls;n.textContent=text;return n;
 }
 function btn(text,fn,key='',cls=''){
  const b=node('button',cls,text);b.type='button';if(key)b.id=key;b.onclick=fn;return b;
 }
 function icon(kind){
  const paths={
   shield:'M12 2 3.5 5v6c0 5 4 9 8.5 11 4.5-2 8.5-6 8.5-11V5L12 2ZM8 12l2.5 2.5L16 9',
   devices:'M12 16H2V4h16v3M5 20h6M8 16v4M15 10h7v11h-7zM18 18.5h1',
   phone:'M8 2h8q2 0 2 2v16q0 2-2 2H8q-2 0-2-2V4q0-2 2-2ZM11 18h2',
   screen:'M4 4h16q2 0 2 2v10H2V6q0-2 2-2ZM12 16v4m-5 0h10',
   clock:'M12 2a10 10 0 1 1-0.01 0M12 7v5l3 2',
   smart:'M9 5Q8 13 1 14q7 1 8 8 1-7 8-8-7-1-8-9Zm9-4q0 5-5 5 5 0 5 5 0-5 5-5-5 0-5-5Z',
   warn:'M12 3 2 21h20L12 3ZM12 10v4m0 3v.2',
   cross:'m6 6 12 12M6 18 18 6', next:'m9 6 6 6-6 6'
  };
  const n=document.createElementNS('http://www.w3.org/2000/svg','svg');
  for(const [k,v] of Object.entries({viewBox:'0 0 24 24',width:'20',height:'20',stroke:'currentColor',fill:'none','stroke-width':'1.8','stroke-linecap':'round','stroke-linejoin':'round','aria-hidden':'true'}))n.setAttribute(k,v);
  const p=document.createElementNS(n.namespaceURI,'path');p.setAttribute('d',paths[kind]);n.append(p);return n;
 }
 const date=val=>{
  const t=new Date(val);
  return Number.isFinite(t.getTime()) ? t.toLocaleString('pl-PL',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'}) : 'Brak daty';
 };
 // Reject accidental pasted keys and login codes before chat or renaming.
 function secret(t){
  const value=String(t).normalize('NFKC').replace(/[\u200b-\u200f\u2060\ufeff]/g,'');
  // Also catch a truncated recovery key in a field with a short maxlength.
  return /(?:[a-f0-9][\s\u2010-\u2015-]*){16}/i.test(value) ||
   /\b[A-HJ-NP-Z2-9]{5}(?:[- ][A-HJ-NP-Z2-9]{5}){3}\b/i.test(value) ||
   /\b[A-HJ-NP-Z2-9]{20}\b/i.test(value) || /(?:#|%23)?pair[89](?:=|%3D)/i.test(value) ||
   /(?:^|\D)\d{3}[ -]?\d{3}(?:\D|$)|^\s*\d{8}\s*$|(?:kod|qr|pin|p[oó]ł[ąa]cz)\D{0,14}(?:\d[ -]?){4,8}/i.test(value);
 }
 const cleanName=t=>typeof t==='string'&&!secret(t)&&t.trim()?t.trim().replace(/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/g,'').slice(0,40):'Urządzenie';
 const label=dev=>cleanName(dev.name);
 const panel=node('dialog');panel.id='devices8';
 panel.setAttribute('aria-labelledby','devicesTitle8');
 const head=node('div','devicesHead8'),title=node('h2'),content=node('div','devicesBody8'),feedback=node('p','devicesFeedback8');
 title.id='devicesTitle8';title.tabIndex=-1;
 const close=btn('',()=>panel.close(),'devicesClose8');
 close.append(icon('cross'));close.setAttribute('aria-label','Zamknij');
 feedback.setAttribute('role','status');
 head.append(icon('shield'),title,close);panel.append(head,feedback,content);
 const privacy=btn('Zaufane urządzenia',()=>open(),'devicesPrivacy8');
 privacy.hidden=true;
 if(!window.Temp8.enabled){
  document.body.append(panel);
  id('privacyAccount179')?.before(privacy);
 }
 let account=null,serial=0,mode='',busy=false,notice='',timer=0,noticeOwner=null,shownTemporary='';
 const valid=token=>token===serial&&panel.open&&allowed()&&account===current();
 function reset(){
  serial++;mode='';busy=false;account=null;content.replaceChildren();feedback.textContent='';
  close.disabled=false;clearTimeout(timer);
 }
 panel.onclose=()=>{if(!panel.open)reset()};
 panel.oncancel=e=>{if(busy)e.preventDefault()};
 function hide(){
  if(panel.open){panel.close();reset()}
 }
 function page(heading,next,help=''){
  const token=++serial;mode=next;clearTimeout(timer);
  busy=false;close.disabled=false;title.textContent=heading;feedback.textContent=help;
  content.replaceChildren();panel.scrollTop=0;title.focus({preventScroll:true});
  return token;
 }
 function note(text,kind=''){
  const n=node('p',kind,text);content.append(n);return n;
 }
 function back(text='Wróć do urządzeń'){
  content.append(btn(text,()=>load(false),'','quiet8'));
 }
 function actionError(){
  feedback.textContent=navigator.onLine?'Nie udało się potwierdzić zmiany. Sprawdź listę urządzeń.':'Brak internetu. Połącz się i sprawdź listę.';
  feedback.scrollIntoView({block:'nearest'});
 }
 // An acknowledgement may arrive after the dialog closed, the app was locked,
 // or a new account took over. Never auto-replay a mutation.
 async function change(op,onDone){
  const token=serial;
  if(busy||!valid(token))return;
  busy=true;close.disabled=true;
  const inputs=[...content.querySelectorAll('button,input')].filter(n=>!n.disabled);
  for(const n of inputs)n.disabled=true;
  feedback.textContent='Czekam na potwierdzenie…';
  let ok=false;
  try{ok=(await op())!==false}catch{}
  if(!valid(token))return;
  busy=false;close.disabled=false;
  if(!ok){actionError();back('Sprawdź listę');return}
  onDone();
 }
 function leaveFor(fn){
  if(!valid(serial)||busy)return;
  hide();
  for(const key of ['privacy26','work30'])if(id(key)?.open)id(key).close();
  try{Promise.resolve(fn()).catch(()=>signal('Sprawdź połączenie i spróbuj ponownie.'))}
  catch{signal('Sprawdź połączenie i spróbuj ponownie.')}
 }
 function deviceBadge(d){
  const stub=node('div','deviceBadge8'),ic=node('div','deviceIcon8'),details=node('div');
  ic.append(icon(d.temporary?'clock':/iphone|ipad|ios|android|telefon|galaxy|samsung/i.test(d.name)?'phone':'screen'));
  details.append(node('b','',label(d)));
  details.append(node('small','',d.current?'To urządzenie':(d.temporary?'Tylko na tę sesję · ':'Ostatnio · ')+date(d.seen)));
  stub.append(ic,details);return stub;
 }
 function rename(d){
  page('Nazwa urządzenia','rename');
  content.append(deviceBadge(d));
  const form=node('form'),field=node('input'),l=node('label','','Nowa nazwa'),submit=btn('Zapisz nazwę',null,'saveName8','primary8');
  field.id='deviceName8';field.value=label(d);field.required=true;field.maxLength=40;
  field.autocomplete='off';field.spellcheck=false;l.htmlFor=field.id;
  const warning='Wpisz krótką nazwę, bez kluczy i kodów.';
  field.onpaste=field.ondrop=e=>{if(secret((e.clipboardData||e.dataTransfer)?.getData('text')||'')){e.preventDefault();feedback.textContent=warning}};
  field.oninput=()=>{if(secret(field.value)){field.value='';feedback.textContent=warning}};
  submit.type='submit';form.append(l,field,node('small','','Ta nazwa będzie widoczna na pozostałych urządzeniach. Nie podawaj prywatnych danych.'),submit);
  form.onsubmit=e=>{
   e.preventDefault();
   const value=field.value.trim();
   if(!value||secret(value)||/[\x00-\x1f\x7f\u202a-\u202e\u2066-\u2069]/.test(value)){
    feedback.textContent=warning;field.focus();return
   }
   change(()=>access().rename(d.id,value),()=>load(false,'Nazwa zapisana.'));
  };
  content.append(form);back('Anuluj');
  field.focus();field.select();
 }
 const revokedNote='Dostęp do chmury odebrany. Odłączenie nie usuwa lokalnych kopii ani plików.';
 function rotatePage(revoked){
  page('Wymień klucz','rotate',revoked?revokedNote:'');
  if(revoked)note('Krok 3 z 3','step8');
  note('Zapisz i potwierdź nowy klucz odzyskiwania. Poprzedni zachowaj do starszych kopii awaryjnych.');
  note('Najpierw zsynchronizuj zmiany na swoich urządzeniach. Po wymianie wszystkie inne sesje, także tymczasowe, stracą dostęp do chmury. Może być potrzebne ponowne logowanie.','warning8');
  content.append(btn('Przejdź do wymiany klucza',()=>leaveFor(()=>access().rotate()),'rotateLost8','primary8'));
  back('Wrócę do tego później');
 }
 function confirmRevoke(d,lost=false){
  if(d?.current)return;
  page(d?'Odebrać dostęp do chmury?':'Odłączyć pozostałe urządzenia?','confirm');
  if(lost)note('Krok 2 z 3','step8');
  if(d)content.append(deviceBadge(d));
  note(d?'To urządzenie straci dostęp do historii w chmurze. Przestanie pobierać i wysyłać zmiany.':'Tylko ta sesja zachowa dostęp do chmury. Wszystkie inne, także tymczasowe, stracą dostęp.');
  note('Odłączenie nie usuwa lokalnych danych ani plików. Niewysłane zmiany mogą przepaść. Najpierw zsynchronizuj urządzenia, które masz w bezpiecznym miejscu.','warning8');
  if(lost)note('Po potwierdzeniu możesz wymienić klucz odzyskiwania.');
  content.append(btn(d?'Odbierz dostęp':'Odłącz pozostałe',()=>change(()=>access().revoke(d?d.id:'others'),()=>{
   if(lost)rotatePage(true);else load(false,revokedNote);
  }),'confirmRevoke8','danger8'));
  back('Anuluj');
 }
 function lostView(peers){
  page('Zgubiony telefon lub komputer','lost');
  if(peers.length){
   note('Krok 1 z 3','step8');
   note('Którego urządzenia nie masz już przy sobie? Sprawdź nazwę i ostatnią aktywność. W kolejnym kroku potwierdzisz odłączenie.');
   for(const d of peers){
    const b=btn('',()=>confirmRevoke(d,true),'','lostPick8');b.append(deviceBadge(d),icon('next'));content.append(b);
   }
   content.append(btn('Zamiast tego odłącz wszystkie pozostałe',()=>confirmRevoke(null,true),'lostOthers9','quiet8'));
  }else{
   note('Tylko to urządzenie jest teraz połączone. Jeśli ktoś mógł zobaczyć Twój klucz, wymień go.');
   content.append(btn('Zobacz, jak wymienić klucz',()=>rotatePage(false),'','primary8'));
  }
  note('Jeśli możesz, zablokuj zgubione urządzenie zdalnie. Zabezpiecz też konto używane do logowania. Odłączenie od chmury nie usuwa plików. Zanim się tu wylogujesz, sprawdź swój klucz.','hint8');
  back();
 }
 const eventLabels={linked:'Połączono urządzenie',recovered:'Odzyskano dostęp',denied:'Odrzucono prośbę',revoked:'Odebrano dostęp',rotated:'Wymieniono klucz',expired:'Prośba wygasła',failed:'Nieudana próba',activated:'Włączono ochronę',renamed:'Zmieniono nazwę'};
 function advice(devices,events){
  if(!contextual())return '';
  const time=Date.now();
  if(events.some(e=>['failed','denied'].includes(e.kind)&&time-Date.parse(e.at)<86400000))
   return 'W ostatniej dobie była nieudana próba lub odrzucona prośba. Sprawdź ostatnie zdarzenia.';
  if(devices.some(d=>!d.current&&time-Date.parse(d.seen)>30*86400000))
   return 'Jedno z urządzeń jest nieaktywne od ponad miesiąca. Odbierz mu dostęp, jeśli już z niego nie korzystasz.';
  if(!devices.some(d=>!d.current&&!d.temporary))
   return 'Masz tylko jedno zaufane urządzenie. Sprawdź klucz lub dodaj drugie urządzenie na wypadek utraty telefonu.';
  return '';
 }
 function draw(info,msg,focusLost=false){
  const {devices,events=[],requests=[]}=info;
  const peers=devices.filter(d=>!d.current);
  if(focusLost){lostView(peers);return}
  page('Zaufane urządzenia','list',msg);
  shownTemporary=devices.filter(d=>d.temporary).map(d=>d.id).sort().join(',');
  const queue=requests.map(r=>({...r,expires:r.expires??(Date.now()+Number(r.ttl)*1000)})).filter(r=>r.expires>Date.now());
  if(queue.length){
   const requestsBox=node('section','requestBox8');requestsBox.id='deviceRequests8';
   requestsBox.append(node('h3','','Prośby o dostęp'),node('p','','Sprawdź kod na własnym ekranie. Odrzuć obcą prośbę.'));
   for(const r of queue){
    const b=btn('Sprawdź · '+label(r)+(r.temporary?' · tymczasowo':''),()=>{
     if(r.expires<=Date.now()){load(false,'Prośba wygasła.');return}
     leaveFor(()=>access().approve(r.id));
    },'','primary8 reviewRequest8');requestsBox.append(b);
   }
   content.append(requestsBox);
   timer=setTimeout(()=>{if(mode==='list'&&allowed())load(false)},Math.max(250,Math.min(...queue.map(r=>r.expires))-Date.now()+100));
  }
  const alert=queue.length?'':notice||advice(devices,events);
  if(alert){
   const card=node('div','smartCard8'),t=node('b','','Fajranto Smart');
   t.prepend(icon('smart'));card.append(t,node('p','',alert));content.append(card);
  }
  if(notice)signal('');
  const list=node('section','deviceList8');
  for(const d of [...devices.filter(d=>d.current),...peers]){
   const row=node('article','deviceRow8'),actions=node('div','deviceActions8');row.dataset.current=String(!!d.current);
   actions.append(btn('Zmień nazwę',()=>rename(d),'','rename8'));
   if(!d.current)actions.append(btn('Odbierz dostęp',()=>confirmRevoke(d),'','revoke8'));
   row.append(deviceBadge(d),actions);list.append(row);
  }
  content.append(list);
  const help=node('details','help8');
  help.append(node('summary','','Jak połączyć nowe urządzenie?'),node('p','','Na drugim urządzeniu zaloguj się na to samo konto i wybierz „Połącz z zaufanym urządzeniem”. Tutaj pod kłódką wybierz „Skanuj kod QR” lub otwórz prośbę na liście urządzeń. Porównaj kody na obu ekranach. Potwierdź wyłącznie własną prośbę.'));
  content.append(help);
  const lost=btn('Zgubiłem telefon lub komputer',()=>lostView(peers),'lost8');
  lost.prepend(icon('warn'));content.append(lost);
  const details=node('details','more8'),summary=node('summary','','Więcej opcji i historia');
  details.append(summary,btn('Sprawdź zapisany klucz',()=>leaveFor(()=>access().repair()),'repair8'),btn('Wymień klucz odzyskiwania',()=>rotatePage(false),'rotate8'));
  if(peers.length)details.append(btn('Odłącz pozostałe urządzenia',()=>confirmRevoke(null),'signOutOthers8'));
  if(events.length){
   details.append(node('h3','','Ostatnie zdarzenia'));
   for(const item of events.slice(0,12)){
    if(!Object.hasOwn(eventLabels,item.kind))continue;
    const event=node('div','history8');
    event.append(node('span','',eventLabels[item.kind]),node('small','',[item.name?label(item):'',date(item.at)].filter(Boolean).join(' · ')));
    details.append(event);
   }
  }
  content.append(details);
  backRefresh();
 }
 function backRefresh(){content.append(btn('Odśwież listę',()=>load(false),'','quiet8'))}
 async function load(lost=false,msg='',quiet=false){
  if(!panel.open||!allowed()||busy)return;
  const token=quiet?++serial:page(lost?'Zgubione urządzenie':'Zaufane urządzenia','loading',msg||'Sprawdzam połączenia…');
  const currentTop=panel.scrollTop,expanded=panel.querySelector('.more8')?.open,how=panel.querySelector('.help8')?.open;
  try{
   if(!navigator.onLine)throw Error();
   const result=await access().list();
   if(!valid(token))return;
   if(!result?.devices?.some(d=>d.current))throw Error();
   draw(result,msg,lost);
   if(quiet){
    if(expanded)panel.querySelector('.more8').open=true;
    if(how)panel.querySelector('.help8').open=true;
    panel.scrollTop=currentTop;
   }
  }catch{
   if(!valid(token))return;
   page('Zaufane urządzenia','error',navigator.onLine?'Nie udało się pobrać listy. Spróbuj ponownie.':'Włącz internet, aby sprawdzić urządzenia.');
   backRefresh();
  }
 }
 function open(lost=false){
  if(!allowed()||busy||panel.open)return;
  account=current();
  panel.showModal();
  load(lost===true);
 }
 function badges(){
  const show=available();
  if(privacy.hidden===show)privacy.hidden=!show;
  if(!access()?.ready()||noticeOwner!==current()){notice='';noticeOwner=null}
  window.Privacy9?.refresh();
  if(!show||account&&account!==current())hide();
  lumiBanner();
 }
 function signal(text){
  noticeOwner=current();
  notice=typeof text==='string'&&!secret(text)?text.trim().slice(0,180):'Sprawdź ostatnie zdarzenia.';
  badges();
  if(notice&&mode==='list')load(false,'',true);
 }
 function refresh(){
  badges();
  if(mode==='list'&&allowed())load(false,'',true);
 }
 function checkTemporary(ids){
  if(mode==='list'&&allowed()&&panel.open&&shownTemporary!==[...ids].sort().join(','))load(false,'',true);
 }
 if(!window.Temp8.enabled)window.Devices8=Object.freeze({open,refresh,signal,checkTemporary,
  get available(){return allowed()},get attention(){return allowed()&&!!notice}
 });
 // Resolve security questions locally before the normal question engine learns
 // from the conversation. Render canned prompts, never the entered text.
 const lumi=id('work30');
 const doNotPaste=['Ochrona klucza','Nie wpisuj tutaj kodu ani klucza. Zachowaj go w menedżerze haseł.'];
 function lumiBanner(){
  const tabs=lumi?.querySelector('.smartTabs116');
  if(!tabs)return;
  const old=lumi.querySelector('#securitySmart8');
  if(!lumi.open||!lumi.classList.contains('smartCentre116')||!allowed()||!notice||
   !tabs.firstElementChild?.matches('[aria-pressed=true]')||!contextual()){
   old?.remove();return;
  }
  const text='Bezpieczeństwo · sprawdź zdarzenia';
  if(old?.textContent===text)return;
  const b=btn(text,()=>{lumi.close();open()},'securitySmart8','smartLink117');
  b.prepend(icon('shield'));if(old)old.replaceWith(b);else tabs.after(b);
 }
 function canChat(){
  if(!readyUI()||document.hidden||!lumi?.open||!lumi.classList.contains('smartCentre116'))return false;
  return !window.SmartNews196?.canOpen||window.SmartNews196.canOpen();
 }
 function answerFor(value){
  if(secret(value))return doNotPaste;
  if(!canChat())return;
  // Share the multilingual offline answers without bypassing the pilot guards.
  if(window.Lumi125?.handles199?.(value))return;
  const q=value.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const device=/telefon|iphone|ipad|tablet|komputer|urzadzen|smartfon|laptop|android|phone|device|computer/.test(q);
  const loss=/zgub|strac|utrac|utrat|ukrad|skrad|zgin|nie mam|kradzie|lost|stolen|bez dostepu|brak dostepu/.test(q);
  const missing=/nie widz|nie ma|brak|znik|pust|podzial|gdzie (sa|jest)|nie pokaz|nie wyswiet|nie ladu|zagin|missing/.test(q);
  const failed=/blad|bled|nie dziala|nie moge|nie udaje|nie udal|niepoprawn|awari|wygasl|nie laczy|nie czyta|odmow|odrzu|nie skanu|error|fail/.test(q);
  const local=typeof ownerId==='undefined'||!ownerId,temp=!!window.Temp8.enabled;
  const login='Zaloguj się na to samo konto.';
  if(/google|gmail/.test(q)&&(loss||failed||/bez google|odzysk|zablok/.test(q))){
   return ['Utrata dostępu do Google','Najpierw spróbuj odzyskać konto Google. '+
    'Zachowaj dostęp na zaufanym urządzeniu. Plik kopii awaryjnej i pasujący klucz pozwolą odtworzyć dane w trybie lokalnym. Sam klucz nie zastąpi logowania do konta.','privacy'];
  }
  if(/kto|widzi|czy (ktos|firma|szef|pracodawca|administrator|google)|prywatn|podejrz|zobacz|odczyt|bezpieczn/.test(q)&&
   /zarob|zarabi|pieni[ae]d|wyplat|kwot|pensj|staw|dochod|dane|danych|finans|wynagrod|godzin/.test(q)&&!missing){
   const status=local?'W trybie lokalnym dane są w tej przeglądarce. Kto ma dostęp do odblokowanego urządzenia, może je zobaczyć.':
    window.E2EE182?.active?'Historia pracy w chmurze jest zaszyfrowana. Kwoty może zobaczyć osoba z dostępem do odblokowanej aplikacji lub jawnego pliku. Serwer nadal widzi dane konta i nazwy urządzeń.':
    window.E2EE182?.mode==='unknown'?'Ochrona chmury nie została jeszcze potwierdzona. Sprawdź stan szyfrowania pod kłódką.':
    'Przed włączeniem szyfrowania administrator bazy może odczytać synchronizowane dane.';
   return ['Kto widzi moje zarobki?',status+' Ikoną oka ukryjesz kwoty na ekranie. PIN nie chroni plików.','privacy'];
  }
  if(missing&&/histor|dany|dane|wpis|zmian|zarob|wyplat|godzin|kwot|dzien|dni|grafik|pieni[ae]d/.test(q)){
   return ['Gdzie są moje wpisy?',(local?'Jesteś w trybie lokalnym. Wpisy z konta są osobno. '+login:
    'Sprawdź, czy to właściwe konto i czy synchronizacja się zakończyła.')+
    ' Wybierz właściwy miesiąc i miejsce pracy. Na nowym urządzeniu potwierdź dostęp do historii. Zachowaj stare dane, aż sprawdzisz wynik.','privacy'];
  }
  if(loss&&device){
   return ['Zgubiony telefon lub komputer',local?
    'Wpisy lokalne pozostają w poprzedniej przeglądarce. Na innym urządzeniu odtworzysz je z wcześniejszej kopii. Jeśli używasz też konta, na zaufanym sprzęcie odbierz dostęp zgubionemu urządzeniu. Zablokuj je zdalnie, jeśli to możliwe.':
    'Pod kłódką otwórz „Zaufane urządzenia” i wybierz „Zgubiłem telefon lub komputer”. Odbierz dostęp do chmury i zabezpiecz konto. Pliki na telefonie pozostaną, więc jeśli możesz, zablokuj go zdalnie. Bez drugiego zaufanego urządzenia po zalogowaniu użyj zapisanego klucza.','lost'];
  }
  if(failed&&/\bqr\b|skan|aparat|kamer|prosb|kod|polacz|parowa|autoryz|potwierdz/.test(q)){
   return ['Kłopot z połączeniem urządzeń','Włącz internet na obu urządzeniach. Sprawdź konto i ważność kodu. Jeśli aparat jest niedostępny, otwórz „Zaufane urządzenia” i wybierz swoją prośbę. Gdy cyfry się różnią, odrzuć ją i rozpocznij od nowa.','devices'];
  }
  if(failed&&/klucz|dostep|logow|szyfr|ochron|synchroniz|odzysk|zabezpiec/.test(q)){
   return ['Nie udało się potwierdzić dostępu','Sprawdź połączenie, konto i stan synchronizacji. Użyj aktualnego klucza tylko na ekranie odzyskiwania. Do starszego pliku może być potrzebny poprzedni klucz. Zachowaj dane na zaufanym urządzeniu i nie wylogowuj się z niego.','privacy'];
  }
  if(device&&/now[eyaim]|zmieni|zmian|przen|wymien|wymian/.test(q)&&!/komputer|laptop/.test(q)){
   return ['Nowy telefon',local?'Jeśli historia jest tylko tutaj, przed zmianą telefonu zapisz zabezpieczoną kopię i odtwórz ją na nowym urządzeniu. Dla historii z chmury użyj tego samego konta i potwierdź dostęp.':
    login+' Na nowym telefonie wybierz „Połącz z zaufanym urządzeniem”. Sprawdź kody na obu ekranach i zatwierdź na starym telefonie. Bez niego użyj zapisanego klucza odzyskiwania.','privacy'];
  }
  if(/\bqr\b|parowan|sparow|autoryz|zaufan|tymczasow/.test(q)||device&&/polac|dodac|potwierdz|zalog|logowan|podlac|akcept|zatwierdz|now[eyaim]/.test(q)){
   return ['Łączenie telefonu i komputera','Na cudzym komputerze przed logowaniem wybierz sesję tymczasową. '+login+' Na komputerze poproś o dostęp. Na zaufanym telefonie pod kłódką wybierz „Skanuj kod QR” lub otwórz prośbę w „Zaufanych urządzeniach”. Porównaj cyfry i zatwierdź tylko własną prośbę.','privacy'];
  }
  if(/kopi.*awaryjn|awaryjn.*kopi|bez google/.test(q)){
   return ['Kopia awaryjna','Na zaufanym urządzeniu wybierz pod kłódką „Kopie i odzyskiwanie danych”, a potem „Kopia awaryjna bez Google”. Przechowuj plik i klucz oddzielnie. Odtworzenie zastąpi zapisy w trybie lokalnym.','privacy'];
  }
  if(/e2ee|klucz|odzysk.*(konto|konta|dostep|dane)|szyfrow|bezpieczenstw/.test(q)||
    device&&/wylog|odlacz|odebra|cofn|zablok|usun|nieznan|nie moj/.test(q)){
   return ['Dostęp do historii',temp?'W sesji tymczasowej nie podawaj klucza. Zarządzaj dostępem na zaufanym urządzeniu.':
    'Na zaufanym urządzeniu pod kłódką sprawdzisz lub wymienisz klucz. Przed wymianą zsynchronizuj zmiany. Pozostałe sesje stracą dostęp do chmury. Zachowaj stary klucz do wcześniejszych kopii awaryjnych. Nie wysyłaj mi klucza.','privacy'];
  }
 }
 function showAnswer(info){
  const chat=lumi?.querySelector('.smartChat117');
  if(!chat||!canChat())return;
  for(const old of chat.querySelectorAll('.answer8'))old.remove();
  const question=node('div','smartBubble117 user answer8',info[0]),answer=node('div','smartBubble117 bot answer8',info[1]);
  if(info[2]&&!window.Temp8.enabled){
   const direct=allowed()&&info[2]!=='privacy',lost=info[2]==='lost',owner=current();
   answer.append(btn(direct?(lost?'Zabezpiecz dostęp':'Zaufane urządzenia'):'Prywatność i bezpieczeństwo',()=>{
    if(!canChat()||owner!==current()||direct&&!allowed())return;
    lumi.close();if(direct)open(lost);else id('privacyBtn')?.click();
   },'lumiDevices8','smartLink117'));
  }
  chat.append(question,answer);answer.scrollIntoView({block:'nearest'});
 }
 if(lumi){
  const activeField=e=>e.target.matches?.('form.smartComposer117 input,input.smartSearch117');
  for(const event of ['paste','drop'])lumi.addEventListener(event,e=>{
   if(activeField(e)&&secret((e.clipboardData||e.dataTransfer)?.getData('text')||'')){
    e.preventDefault();e.stopImmediatePropagation();showAnswer(doNotPaste);
   }
  },true);
  lumi.addEventListener('input',e=>{
   if(activeField(e)&&secret(e.target.value)){e.target.value='';showAnswer(doNotPaste)}
  },true);
  lumi.addEventListener('submit',e=>{
   if(!e.target.matches('form.smartComposer117'))return;
   const field=e.target.querySelector('input'),info=answerFor(field.value);
   if(!info&&canChat())return;
   e.preventDefault();e.stopImmediatePropagation();
   field.value='';field.dispatchEvent(new Event('input',{bubbles:true}));if(info)showAnswer(info);
  },true);
  // Only watch actual tab replacements, not the animated text in the chat.
  const body=lumi.querySelector('.wb30');
  if(body)new MutationObserver(lumiBanner).observe(body,{childList:true});
 }
 new MutationObserver(badges).observe(document.body,{attributes:true,attributeFilter:['class','data-wait13']});
 new MutationObserver(badges).observe(document.documentElement,{attributes:true,attributeFilter:['class']});
 if(id('add'))new MutationObserver(badges).observe(id('add'),{attributes:true,attributeFilter:['disabled']});
 if(id('e2ee182'))new MutationObserver(badges).observe(id('e2ee182'),{attributes:true,attributeFilter:['open']});
 if(id('gate26'))new MutationObserver(badges).observe(id('gate26'),{attributes:true,attributeFilter:['open']});
 if(id('openSecure182'))new MutationObserver(badges).observe(id('openSecure182'),{attributes:true,attributeFilter:['hidden','disabled']});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else badges()});
 window.addEventListener('pagehide',hide);
 window.addEventListener('pageshow',badges);
 badges();
})();
