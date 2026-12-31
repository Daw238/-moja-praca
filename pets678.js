'use strict';
// Foreground and server delivery are mutually exclusive per device.
window.Pets678=(()=>{
 const T=tr21,E=make21,keys=['food','energy','joy','hygiene'],gap=6*3600000,threshold=30;
 const labels={food:'Najedzenie|Fullness|Ситість',energy:'Energia|Energy|Енергія',joy:'Szczęście|Happiness|Щастя',hygiene:'Higiena|Hygiene|Гігієна'};
 const alerts={food:'Twój pupil jest głodny.|Your pet is hungry.|Твій улюбленець голодний.',energy:'Twój pupil potrzebuje odpoczynku.|Your pet needs rest.|Твоєму улюбленцю потрібен відпочинок.',joy:'Twój pupil chciałby się pobawić.|Your pet would like to play.|Твій улюбленець хоче пограти.',hygiene:'Twój pupil potrzebuje kąpieli.|Your pet needs a bath.|Твоєму улюбленцю потрібна купіль.'};
 const timeOK=t=>typeof t==='string'&&/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(t);
 const tokenOK=t=>typeof t==='string'&&/^[a-f0-9]{32}$/.test(t);
 const scope=()=>localName+accountSuffix(),key=s=>s+':pets678:notice';
 const defaults=()=>({version:1,on:false,system:false,types:{food:true,energy:true,joy:true,hygiene:true},quiet:true,from:'22:00',to:'08:00',last:0,token:''});
 function valid(p){
  return !!p&&(Object.keys(p).length===9&&!('background' in p)||Object.keys(p).length===10&&p.background===true&&p.on&&p.system)&&p.version===1&&typeof p.on==='boolean'&&typeof p.system==='boolean'&&typeof p.quiet==='boolean'&&timeOK(p.from)&&timeOK(p.to)&&(!p.quiet||p.from!==p.to)&&Number.isSafeInteger(p.last)&&p.last>=0&&p.last<=8640000000000000&&tokenOK(p.token)&&!!p.types&&Object.keys(p.types).length===4&&keys.every(k=>typeof p.types[k]==='boolean')
 }
 function read(storage,s){
  try{const raw=storage.getItem(key(s));if(raw===null)return {status:'empty',raw,p:defaults()};const p=JSON.parse(raw);return valid(p)?{status:'ok',raw,p}:{status:'invalid',raw}}catch{return {status:'invalid'}}
 }
 function write(storage,s,expected,p){
  if(!valid(p))return false;
  try{if(storage.getItem(key(s))!==expected)return false;const raw=JSON.stringify(p);storage.setItem(key(s),raw);return storage.getItem(key(s))===raw}catch{return false}
 }
 function quiet(p,m){if(!p.quiet)return false;const min=s=>+s.slice(0,2)*60+ +s.slice(3);const a=min(p.from),b=min(p.to);return a<b?m>=a&&m<b:m>=a||m<b}
 function due(p,v,now,minute){
  if(!valid(p)||!p.on||!v||!Number.isSafeInteger(now)||now<1||p.last&&now-p.last<gap||quiet(p,minute))return null;
  const eligible=keys.filter(k=>p.types[k]&&Number.isInteger(v.needs?.[k])&&v.needs[k]>=0&&v.needs[k]<=threshold);
  return eligible.sort((a,b)=>v.needs[a]-v.needs[b])[0]||null
 }
 function button(text,action){const b=E('button','b60 petsButton675',text);b.type='button';b.onclick=action;return b}
 function permission(){return globalThis.Notification?.permission||'unsupported'}
 const entitled=()=>window.GamesGate222?.allowed?.()===true||(!window.GamesGate222&&typeof Window==='undefined');
 function contextOK(){return entitled()&&toolsReady&&!busy&&!exiting&&!stopped&&!document.hidden&&!document.body.classList.contains('guarded')}
 function pet(s){const r=window.Pets675.store(localStorage,s).read();return r.status==='ok'?r.value:null}
 let banner=null,bannerScope='',pending=null,lastCheck=0,checking=false;
 function hide(){banner?.remove();banner=null;bannerScope=''}
 function open(s,token){
  if(!contextOK()||scope()!==s||document.querySelector('dialog[open]'))return false;
  const rec=read(localStorage,s);
  if(rec.status!=='ok'||!rec.p.on||rec.p.token!==token||!pet(s))return false;
  hide();return !!window.Hub60?.openPets()
 }
 function processPending(){
  if(!pending||!contextOK()||document.querySelector('dialog[open]'))return;
  const t=pending;pending=null;open(scope(),t)
 }
 function accept(t){if(!tokenOK(t))return;pending=t;processPending()}
 function toast(s,p,k){
  hide();const b=E('aside','petsToast678'),copy=E('div','petsToastCopy678'),title=E('strong','','Fajranto Pets'),msg=E('span','',T(alerts[k]));
  b.id='petsToast678';b.setAttribute('role','status');copy.append(title,msg);
  const go=button(T('Otwórz|Open|Відкрити'),()=>open(s,p.token)),close=button('×',hide);close.setAttribute('aria-label',T('Zamknij przypomnienie|Dismiss reminder|Закрити нагадування'));
  b.append(copy,go,close);document.body.append(b);banner=b;bannerScope=s
 }
 async function check(force=false){
  if(!contextOK()){hide();return}
  if(banner&&bannerScope!==scope())hide();
  processPending();
  if(document.querySelector('dialog[open]')){hide();return}
  const now=Date.now();if(checking||(!force&&now>=lastCheck&&now-lastCheck<60000))return;
  lastCheck=now;checking=true;
  try{
   const s=scope(),rec=read(localStorage,s);if(rec.status!=='ok'||!rec.p.on||rec.p.background){hide();return}
   const current=pet(s);if(!current){hide();return}
   const v=window.Pets675.advance(current,now),d=new Date(now),minute=d.getHours()*60+d.getMinutes();
   if(banner&&quiet(rec.p,minute))hide();
   const k=due(rec.p,v,now,minute);if(!k)return;
   const p={...rec.p,last:now};
   if(!write(localStorage,s,rec.raw,p))return;
   toast(s,p,k);
   if(p.system&&permission()==='granted'){
    const reg=await navigator.serviceWorker?.getRegistration();
    const latest=read(localStorage,s);
    if(!reg?.active||!contextOK()||scope()!==s||document.querySelector('dialog[open]')||latest.status!=='ok'||latest.p.last!==now||latest.p.token!==p.token||!latest.p.on||!latest.p.system)return;
    const at=new Date();if(quiet(latest.p,at.getHours()*60+at.getMinutes()))return;
    await reg.showNotification('Fajranto Pets',{body:T(alerts[k]),tag:'fajranto-pets-'+p.token,data:{pets678:p.token},icon:new URL('fajranto-192.png',location.href).href})
   }
  }catch{}finally{checking=false}
 }
 function panel(arcade=false,first=false){
  if(!entitled()){const hidden=E('span');hidden.hidden=true;return hidden}
  const s=scope(),wrap=E(arcade?'section':'details','petsNoticePanel678'),summary=arcade?E('h3','','Fajranto Pets'):E('summary','',T('🔔 Przypomnienia o pupilu|🔔 Pet reminders|🔔 Нагадування про улюбленця')),status=E('p','petsStatus675');
  wrap.append(summary);status.setAttribute('role','status');
  if(arcade)wrap.append(E('p','shared683',T('Te same ustawienia znajdziesz w salonie Pets na tym urządzeniu.|These settings are shared with the Pets lounge on this device.|Ці ж налаштування доступні у вітальні Pets на цьому пристрої.')));
  let rec=read(localStorage,s);
  if(rec.status==='invalid'){wrap.append(E('p','petsNotice675',T('Ustawienia przypomnień są niedostępne. Nie zostaną nadpisane.|Reminder settings unavailable. They will not be overwritten.|Налаштування нагадувань недоступні. Їх не буде перезаписано.')));return wrap}
  const p=rec.p,service=window.Pets684;
  first=!!first&&rec.status==='empty';
  if(first){
   wrap.open=true;summary.textContent=T('🔔 Przypominać o potrzebach pupila?|🔔 Remind you about your pet?|🔔 Нагадувати про потреби улюбленця?');
   p.on=true
  }
  function toggle(label,checked){const line=E('label','petsNoticeRow678'),box=E('input');box.type='checkbox';box.checked=checked;line.append(E('span','',T(label)),box);return [line,box]}
  const [main,on]=toggle('Przypomnienia o pupilu|Pet reminders|Нагадування про улюбленця',p.on),[sys,system]=toggle('Powiadomienia na urządzeniu|Device notifications|Сповіщення на пристрої',p.system);
  const [bg,background]=toggle('Także po zamknięciu Fajranto|Also when Fajranto is closed|Також після закриття Fajranto',!!p.background);
  const info=E('small','petsHint684');
  let prepared,started=false,touched=false;
  async function prepare(){
   if(!service||started)return;
   started=true;
   info.textContent=T('Sprawdzam dostępność przypomnień w tle…|Checking background reminders…|Перевіряю доступність фонових нагадувань…');
   prepared=await service.prepare(s);
   if(scope()!==s||!wrap.isConnected)return;
   if(rec.status==='empty'&&prepared&&!touched)system.checked=background.checked=true;
   info.textContent=prepared?T('W tle korzystamy z ostatniego zapisu Pets w chmurze i strefy czasowej z chwili zapisu ustawień.|Background reminders use the latest Pets cloud save and the time zone saved here.|Фонові нагадування використовують останнє збереження Pets у хмарі та збережений часовий пояс.'):service.hint(s);
   refresh()
  }
  const fields=E('div','petsNoticeFields678'),inputs={};
  for(const k of keys){const [row,box]=toggle(labels[k],p.types[k]);inputs[k]=box;fields.append(row)}
  const [silent,quietBox]=toggle('Godziny ciszy|Quiet hours|Години тиші',p.quiet),times=E('div','petsNoticeTimes678');
  function time(label,value){const row=E('label','petsLabel675'),input=E('input','petsTime678');input.type='time';input.value=value;row.append(E('span','',T(label)),input);times.append(row);return input}
  const from=time('Od|From|Від',p.from),to=time('Do|To|До',p.to);
  const refresh=()=>{fields.hidden=!on.checked;sys.hidden=!on.checked;bg.hidden=!on.checked||!(prepared||p.background);info.hidden=!on.checked||!service;silent.hidden=!on.checked;times.hidden=!on.checked||!quietBox.checked};on.onchange=quietBox.onchange=system.onchange=background.onchange=e=>{
   // Only an explicit channel choice overrides defaults while readiness is pending.
   if(e?.target===system||e?.target===background)touched=true;
   if(e?.target===background&&background.checked)system.checked=true;
   if(!system.checked)background.checked=false;
   refresh()
  };refresh();
  if(arcade||first)prepare();else wrap.ontoggle=()=>{if(wrap.open)prepare()};
  const save=button(T(first?'Włącz wybrane przypomnienia|Enable selected reminders|Увімкнути вибрані нагадування':'Zapisz przypomnienia|Save reminders|Зберегти нагадування'),async()=>{
   if(!contextOK()||scope()!==s||!wrap.isConnected)return;
   if(times.hidden){from.value=rec.p.from;to.value=rec.p.to}
   if(!timeOK(from.value)||!timeOK(to.value)||on.checked&&quietBox.checked&&from.value===to.value){status.textContent=T('Ustaw różne, poprawne godziny ciszy.|Choose different, valid quiet times.|Обери різні, коректні години тиші.');return}
   if(on.checked&&!keys.some(k=>inputs[k].checked)){status.textContent=T('Wybierz przynajmniej jedną potrzebę.|Choose at least one need.|Обери хоча б одну потребу.');return}
   touched=true;save.disabled=true;later.disabled=true;
   const controls=[on,system,background,...Object.values(inputs),quietBox,from,to];
   for(const c of controls)c.disabled=true;
   try{
    let sysOK=on.checked&&system.checked;
    if(sysOK&&permission()!=='granted'){
     try{sysOK=permission()==='default'&&await Notification.requestPermission()==='granted'}catch{sysOK=false}
    }
    if(!contextOK()||scope()!==s||!wrap.isConnected)return;
    const token=rec.p.token||crypto.randomUUID().replace(/-/g,'');
    const next={version:1,on:on.checked,system:sysOK,types:Object.fromEntries(keys.map(k=>[k,inputs[k].checked])),quiet:on.checked?quietBox.checked:rec.p.quiet,from:from.value,to:to.value,last:rec.p.last,token};
    if(sysOK&&background.checked)next.background=true;
    if(next.background||rec.p.background){
     if(localStorage.getItem(key(s))!==rec.raw)throw Error('conflict');
     await service.save(s,next,prepared);
     if(scope()!==s||localStorage.getItem(key(s))!==rec.raw)throw Error('conflict')
    }
    if(!write(localStorage,s,rec.raw,next)){
     if(next.background&&!rec.p.background&&prepared?.sub&&scope()===s&&!read(localStorage,s).p?.background)await service.remove(prepared.sub);
     status.textContent=T('Zapis niepotwierdzony. Otwórz ustawienia ponownie.|Save unconfirmed. Reopen settings.|Збереження не підтверджено. Відкрий налаштування знову.');return}
    const denied=on.checked&&system.checked&&!sysOK;system.checked=sysOK;background.checked=!!next.background;rec=read(localStorage,s);hide();refresh();
    if(first){later.hidden=true;save.textContent=T('Zapisz przypomnienia|Save reminders|Зберегти нагадування');summary.textContent=T('🔔 Przypomnienia o pupilu|🔔 Pet reminders|🔔 Нагадування про улюбленця')}
    status.textContent=next.background?T('Włączono przypomnienia w tle. Działają od pierwszego zapisu pupila w chmurze.|Background reminders enabled. They start with the first cloud save.|Фонові нагадування ввімкнено. Вони діють з першого збереження у хмарі.'):denied?T('Zapisano przypomnienia w aplikacji. Brak zgody systemowej.|In-app reminders saved. System permission unavailable.|Нагадування в застосунку збережено. Системний дозвіл відсутній.'):T('Zapisano ustawienia.|Settings saved.|Налаштування збережено.');
    if(!next.on||!next.system){try{const reg=await navigator.serviceWorker?.getRegistration();for(const n of await reg?.getNotifications({tag:'fajranto-pets-'+token})||[])n.close()}catch{}}
   }catch{status.textContent=T('Nie potwierdzono zmiany. Sprawdź połączenie i otwórz ustawienia ponownie.|Change unconfirmed. Check your connection and reopen settings.|Зміну не підтверджено. Перевір з’єднання та відкрий налаштування знову.')}finally{save.disabled=false;later.disabled=false;for(const c of controls)c.disabled=false}
  });
  const later=button(T('Może później|Maybe later|Можливо, пізніше'),()=>{
   if(!contextOK()||scope()!==s)return;
   try{localStorage.setItem(s+':pets684:later','1');wrap.replaceWith(panel())}catch{status.textContent=T('Nie udało się odroczyć.|Could not defer.|Не вдалося відкласти.')}
  });
  const note=E('p','petsNotice675',T('Przy otwartym Fajranto lub w tle po włączeniu tej opcji. Próg 30% lub mniej, najwyżej raz na 6 godzin.|While Fajranto is open or in the background if enabled. At 30% or below, at most once every 6 hours.|Коли Fajranto відкритий або у фоні за згодою. За 30% або менше, не частіше ніж раз на 6 годин.'));
  wrap.append(main,fields,sys,...(service?[bg,info]:[]),silent,times,save,...(first?[later]:[]),status,note);return wrap
 }
 // Ignore stale/deactivated tokens and never bypass app lock.
 const q=new URLSearchParams(location.search);
 if(q.has('petsNotice')){const t=q.get('petsNotice');q.delete('petsNotice');history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);if(tokenOK(t))pending=t}
 window.addEventListener?.('games-gate222',()=>{
  if(entitled())check(true);else{hide();pending=null;lastCheck=0}
 });
 navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='pets678')accept(e.data.token)});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide();else check(true)});
 document.addEventListener('close',()=>check(true),true);
 return {panel,check,valid,due,quiet,read,write,key,defaults,accept}
})();
