'use strict';
window.Setup20=(()=>{
 const T=s=>loc312(...s.split('|')), key=localName+':setup20', launch=location.search;
 const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 const d=el('dialog'),openBtn=button33('✨ '+T('Kreator konfiguracji|Setup wizard|Майстер налаштування'),()=>{open(false)},'setupBtn20');
 $('studioBtn').before(openBtn);
 d.id='wizard20';d.setAttribute('aria-labelledby','title20');document.body.append(d);
 let a40,selected032,frames,step,first,art,initial,u,driver,original,alerts,confirmed,fresh,uiBaseline,appearanceBaseline,payment175;
 const last175=7,notify175=4,home175=5,theme175=6;
 const bar=el('div','wbar'),title=el('h2'),skip=button33('',cancel,'later20'),counter=el('b'),progress=el('div','wprogress'),sample=el('div','wsample'),choices=el('div','wchoices'),nav=el('div','wnav');
 title.id='title20';title.tabIndex=-1;bar.append(counter,skip);
 const back=button33(T('Wstecz|Back|Назад'),back273,'back20');
 const next=button33('',next273,'next20');
 nav.append(back,next);d.append(bar,progress,title,sample,choices,nav);
 const names={cal:T('Kalendarz|Calendar|Календар'),leave:T('Licznik urlopu|Vacation balance|Лічильник відпустки'),driver:T('Tryb kierowcy|Driver mode|Режим водія'),...labels};
 const active=k=>k==='cal'?u.showCalendar19!==false:k==='leave'?u.showLeave19!==false:k==='driver'?driver:u.on.includes(k);
 function boot(existing){
 if(!ownerId&&window.Entry9?.takeRestore()){
  try{localStorage.setItem(key,'later')}catch{}
  panel('safe');$('recover10').open=true;$('recover10').scrollIntoView({block:'nearest'});return true
 }
 try{const key40='return40:'+location.pathname;if(sessionStorage.getItem(key40)){sessionStorage.removeItem(key40);Promise.resolve(window.Intro13?.ready).then(()=>open(!existing));return true}}catch{}
 if(existing||ownerId||new URLSearchParams(launch).has('driverDay'))return false;
 try{
 const status=localStorage.getItem(key);
 if(status==='done'||status==='later'||(existing&&(status!=='pending'||state.rows.length||state.look.ui)))return false;
 localStorage.setItem(key,'pending')
 }catch{if(existing)return false}
 first=true;
 Promise.resolve(window.Intro13?.ready).then(()=>open(true));return true
 }
 const appearanceStamp175=()=>JSON.stringify([state.look.art,state.look.fx32,state.look.frames032,state.look.pattern,state.look.color]);
 const layoutStamp175=u=>{const x={...u};delete x.day;return JSON.stringify(x)};
 function open(auto){
 selected032=false;frames=structuredClone(state.look.frames032||{});first=auto;step=0;alerts=null;confirmed=null;driver=!!state.look.driver15?.on;original=JSON.stringify(ui3());u=JSON.parse(original);
 a40=Desk40.start(u);Desk40.sync(a40);uiBaseline=layoutStamp175(u);appearanceBaseline=appearanceStamp175();
 fresh=first&&!state.look.ui&&!state.rows.length&&!state.look.work30&&!state.look.driver15;
 if(fresh){a40.profile=1;a40.layout612=1;a40.timer=false;a40.v.on=['summary','cal','plan','latest','goal'];a40.u.on=a40.u.on.filter(k=>k!=='tips');a40.w.hidden=['piece','sales','correct','tax','pdf','history','paid'];Desk40.sync(a40)}
 a40.tips175=u.on.includes('tips')||!!a40.w.delivery50?.on||!!a40.w.card655?.metrics.includes('tips');
 const k=period3(),old=Payroll.config168(a40.w,k);
 payment175={mode:'keep',from:k,day:u.day,first:old?.first??15,second:old?.second??10,share:old?.share??50,next:old?.next??true,anchor:old?.anchor??move(k+'-01',-((date(k+'-01').getDay()+6)%7)),delay:old?.delay??0,count:old?.parts169?.length??3,parts:structuredClone(old?.parts169||[])};
 const f=state.look.fx32||default32;initial=art=f.theme<0?(state.look.art||0):f.theme+26;
 skip.textContent=first?T('Skonfiguruj później|Set up later|Налаштувати пізніше'):T('Anuluj|Cancel|Скасувати');
 begin273();d.returnValue='';draw();d.showModal();title.focus()
 }
 function remember(value){try{localStorage.setItem(key,value);if(first)localStorage.setItem(seenKey,'ok')}catch{}}
 function cancel(){if(busy)return;if(first)remember('later');d.close('cancel')}
 d.oncancel=e=>{e.preventDefault();cancel()};
 // A queued close event may run after the next wizard has already opened.
 d.onclose=()=>{if(d.open)return;first=false;sample.replaceChildren();choices.replaceChildren()};
 function validTerms175(){
  if(!a40.dirty)return true;
  const x={...a40.terms};
  if(!Payroll.valid({...Payroll.blank('draft'),terms:[x]})||x.night&&x.start===x.end){
   alert(T('Sprawdź stawkę, miesiąc i warunki wynagrodzenia. Przy zmianie modelu wpisz nową stawkę (także 0, jeśli dotyczy).|Check rate, month and pay terms. Enter the new rate after changing models (including 0 if applicable).|Перевірте ставку, місяць та умови. Після зміни моделі введіть нову ставку (також 0, якщо потрібно).'));return false
  }
  return true
 }
 function planConfig175(p){
  if(p.mode==='keep')return null;
  const c={from:p.from,mode:p.mode==='custom'?'split':p.mode};
  if(p.mode==='custom')return {...c,first:15,second:10,share:50,next:true,parts169:p.parts.slice(0,p.count).map(x=>({...x}))};
  if(p.mode==='split')Object.assign(c,{first:p.first,second:p.second,share:p.share,next:p.next});
  if(['weekly','fortnight'].includes(p.mode))Object.assign(c,{anchor:p.anchor,delay:p.delay});
  return c
 }
 function paymentValid175(p){
  if(p.mode==='keep')return true;
  const c=planConfig175(p);
  return Payroll.validPlan168([c])&&(p.mode!=='legacy'||integer(p.day,31)&&p.day>0)
 }
 function validPayment175(){
  if(paymentValid175(payment175))return true;
  alert(T('Sprawdź miesiąc, daty, termin i udziały rat (łącznie 100%).|Check month, dates, deadlines and instalment shares (100% total).|Перевірте місяць, дати й частки (разом 100%).'));return false
 }
 function commit(){
 if(busy||!validTerms175()||!validPayment175())return;
 if(original!==JSON.stringify(ui3())||appearanceBaseline!==appearanceStamp175()){alert(T('Ustawienia zmieniły się w trakcie edycji. Otwórz kreator ponownie.|Settings changed while editing. Reopen setup.|Налаштування змінилися. Відкрийте майстер знову.'));return}
 const p=planConfig175(payment175);
 if(p&&(!fresh||a40.w.payPlans168?.length)&&!confirm(T('Zapisać harmonogram od wybranego miesiąca? Dotychczasowe wypłaty i ich przypisania pozostaną bez zmian, ale sprawdź terminy.|Save schedule from the selected month? Existing payments and allocations stay unchanged; review deadlines.|Зберегти графік з вибраного місяця? Виплати та прив’язки залишаються; перевірте дати.')))return;
 const layoutChanged=fresh||layoutStamp175(u)!==uiBaseline;
 if(p?.mode==='legacy')u.day=payment175.day;
 if(p)a40.w.payPlans168=[...(a40.w.payPlans168||[]).filter(x=>x.from!==p.from),p].sort((a,b)=>a.from.localeCompare(b.from));
 if(selected032&&B01.locked(art))return;
 const l={...state.look,ui:u};
 if(JSON.stringify(frames)!==JSON.stringify(state.look.frames032||{}))l.frames032=frames;
 if(!Desk40.patch(a40,l))return;
 if(!Payroll.valid(a40.w)){alert(T('Nieprawidłowa konfiguracja pracy. Sprawdź warunki.|Invalid work configuration. Review terms.|Некоректна конфігурація роботи. Перевірте умови.'));return}
 if(!layoutChanged){if(u.day===JSON.parse(original).day){if(state.look.ui)l.ui=state.look.ui;else delete l.ui}else l.ui={...JSON.parse(original),day:u.day}}
 if(fieldsDirty273)l.work30=a40.w;
 if(driver!==!!l.driver15?.on){
 const id='v'+Date.now();
 l.driver15=l.driver15?{...l.driver15,on:driver}:{on:true,active:id,logs:{},cars:[{id,name:T('Mój pojazd|My vehicle|Мій автомобіль'),rates:{km:0,job:0,base:0,pct:0}}]}
 }
 Desk40.driverPay(a40,l);
 applyArt273(l);
 // Do not create a default work object for an unchanged, manually opened wizard.
 if(!state.look.work30&&JSON.stringify(a40.w)!==JSON.stringify(Work30.work()))l.work30=a40.w;
 if(!fresh&&!workDirty273&&!a40.dirty&&!p&&!advanced273){
 for(const k of ['ui','work30','driver15']){if(k in state.look)l[k]=state.look[k];else delete l[k]}
 }
 confirmed=alerts?selection22():{};if(!confirmed)return;
 const chosenLayout=layout273,changeLayout=chosenLayout!==originalLayout273;
 const chosen=confirmed,themeChosen=selected032,wasFirst=first;
 const finish=()=>{try{localStorage.setItem(key,'done');if(wasFirst)localStorage.setItem(seenKey,'ok')}catch{}if(fresh||advanced273){if(layoutChanged)Desk40.rememberLayout612(a40);Hub60.commitNav(a40);Timer21.apply(a40.timer)}if(themeChosen)window.LocalThemes150?.deactivateBuiltIn();if(chosen.a)finish22(chosen);if(changeLayout)Work30.layouts272.commit(chosenLayout);if(wasFirst&&fresh)setTimeout(welcome273,250)};
 if(JSON.stringify(l)===JSON.stringify(state.look)){finish();d.close('saved');return}
 save({look:l},d,selected,'',null,null,finish,()=>{confirmed=null})
 }
 const driverKeys=['drvStart','drvEnd','drvMissing'];
 const topicKeys=Object.keys(fields31).filter(k=>k!=='missing');
 const any22=p=>topicKeys.some(k=>p[k])||Object.keys(p.driver||{}).length>0;
 function notifications22(){
 if(!alerts){
 const a=alerts={badge:B01.alertsOn(),dirty:false,loading:true,account:ownerId,handle:db};
 queueMicrotask(()=>load22(a))
 }
 if(alerts.loading){choices.append(el('p','',T('Wczytuję ustawienia…|Loading preferences…|Завантажую налаштування…')));next.disabled=true;return}
 show22(alerts)
 }
 async function load22(a){
 const available=!!(navigator.serviceWorker&&window.PushManager&&window.Notification&&(!ios31()||appMode31()));
 a.available=available;
 if(ownerId&&available){
 try{
 const get=async()=>{
 const reg=await navigator.serviceWorker.getRegistration();
 if(!reg?.active)throw Error();
 const sub=await reg.pushManager.getSubscription();
 if(a.account!==ownerId||a.handle!==db||exiting||stopped)throw Error();
 const {data,error}=await pushRpc283('f31_options',{ep:sub?.endpoint||''});
 if(data?.prefs&&(!sub||!validPush283(data.prefs)))throw Error();
 if(error||!data?.key)throw Error();
 return {reg,sub,data}
 };
 a.remote=await pushBound283(get(),6500)
 }catch{}
 }
 if(a!==alerts||a.account!==ownerId||a.handle!==db||stopped||exiting)return;
 const existing=a.remote?.data.prefs;
 a.pending=draftPush22(!!existing||!!(ownerId&&!a.remote));
 const p=a.p=structuredClone(a.pending?.prefs||existing||{days:[1,2,3,4,5],time:'21:00',missing:true});
 a.schedules={};
 for(const [i,k] of driverKeys.entries())a.schedules[k]={on:!!p.driver?.[k],days:[1,2,3,4,5],time:['07:00','18:00','21:00'][i],...p.driver?.[k]};
 a.loading=false;
 if(a===alerts&&step===notify175&&d.open){choices.replaceChildren();show22(a);compactNotice273();next.disabled=false}
 }
 function show22(a){
 const p=a.p;
 const note=txt=>choices.append(el('p','',T(txt)));
 if(!ownerId)note('Wybór zapiszemy na tym urządzeniu. Po zalogowaniu potwierdź go pod dzwonkiem, aby uruchomić powiadomienia.|Choices stay on this device. After signing in, confirm under the bell to start notifications.|Вибір збережеться на пристрої. Після входу підтвердьте його під дзвіночком.');
 if(ios31()&&!appMode31())note('Na iPhonie otwórz Fajranto z ikony na ekranie początkowym.|On iPhone, open Fajranto from the Home Screen.|На iPhone відкрийте Fajranto з початкового екрана.');
 else if(!a.available)note('Web Push jest tu niedostępny. Zapiszesz tylko wybór.|Web Push unavailable. Only choices will be saved.|Web Push недоступний. Збережеться лише вибір.');
 else if(ownerId&&!a.remote)note('Nie udało się pobrać ustawień. Zmiany zapiszesz lokalnie do potwierdzenia pod dzwonkiem.|Could not load preferences. Confirm changes later under the bell.|Не вдалося завантажити налаштування. Підтвердьте зміни під дзвіночком.');
 else if(Notification.permission==='denied')note('Powiadomienia są zablokowane w ustawieniach urządzenia.|Notifications are blocked on this device.|Сповіщення заблоковано на пристрої.');
 else if(a.remote&&!a.remote.data.prefs)note('Po zapisaniu wybranych tematów telefon może poprosić o zgodę.|Your phone may request permission when you save selected topics.|Під час збереження телефон може запитати дозвіл.');
 function row(k,text,on,fn,parent=choices){
 const lab=el('label','wopt'),c=el('input');c.type='checkbox';c.checked=on;c.id='push22_'+k;
 c.onchange=()=>{if(k!=='badge')a.dirty=true;fn(c.checked)};
 lab.append(el('span','',text),c);parent.append(lab)
 }
 function clock22(k,obj,caption){
 const box=el('div','clock22'),label=el('label','',caption),clock=el('input'),week=el('div','week22');
 clock.type='time';clock.id='time22_'+k;clock.value=obj.time;clock.oninput=()=>{obj.time=clock.value;a.dirty=true};
 label.append(clock);box.append(label,week);choices.append(box);window.DateRoll667?.attach(clock);
 T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' ').forEach((txt,i)=>{
 const day=(i+1)%7,b=button33(txt,()=>{a.dirty=true;obj.days=obj.days.includes(day)?obj.days.filter(x=>x!==day):[...obj.days,day];b.setAttribute('aria-pressed',String(obj.days.includes(day)))});
 b.setAttribute('aria-pressed',String(obj.days.includes(day)));week.append(b)
 });
 return {box,week}
 }
 group('Godziny pracy|Work hours|Робочі години');
 const sub=el('div');
 row('daily',fields31.daily,p.daily,v=>{p.daily=v;update()});
 choices.append(sub);row('missing',fields31.missing,p.missing,v=>p.missing=v,sub);
 const time=clock22('daily',p,T('Godzina powiadomień|Notification time|Час сповіщень'));
 function update(){sub.hidden=time.week.hidden=!p.daily;time.box.hidden=!topicKeys.some(k=>p[k])}
 group('Cele i podsumowania|Goals and summaries|Цілі й підсумки');
 for(const k of ['goal','payday','weekly','monthly'])row(k,fields31[k],p[k],v=>{p[k]=v;update()});
 if(driver){
 group('Kierowca|Driver|Водій');
 const items=['Początek dnia|Start of day|Початок дня','Koniec dnia|End of day|Кінець дня','Niepełny wpis|Incomplete entry|Неповний запис'];
 driverKeys.forEach((k,i)=>{
 const obj=a.schedules[k];row(k,T(items[i]),obj.on,v=>{obj.on=v;clock.box.hidden=!v});
 const clock=clock22(k,obj,T('Godzina|Time|Час'));clock.box.hidden=!obj.on
 })
 }
 group('Fajranto|Fajranto|Fajranto');
 row('updates',fields31.updates,p.updates,v=>{p.updates=v;update()});
 row('badge',T('Osiągnięcia w aplikacji|In-app achievements|Досягнення в застосунку'),a.badge,v=>a.badge=v);
 update()
 }
 function selection22(){
 const a=alerts;if(!a||a.loading||a.account!==ownerId)return null;
 const p={days:a.p.days,time:a.p.time,zone:Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Warsaw',driver:{}};
 for(const k of Object.keys(fields31))p[k]=!!a.p[k];
 if(driver)for(const k of driverKeys){const v=a.schedules[k];if(v.on)p.driver[k]={time:v.time,days:v.days}}
 else if(!state.look.driver15?.on)p.driver=a.p.driver||{};
 if(!p.time||p.daily&&!p.days.length||Object.values(p.driver).some(v=>!v.time||!v.days.length)){
 alert(T('Wybierz godzinę i przynajmniej jeden dzień dla każdego przypomnienia.|Choose a time and at least one day for each reminder.|Виберіть час і хоча б один день для кожного нагадування.'));return null
 }
 const changed=a.dirty||(!driver&&state.look.driver15?.on&&!!Object.keys(a.p.driver||{}).length);
 const permission=changed&&any22(p)&&a.remote&&Notification.permission==='default'?pushBound283(Notification.requestPermission(),30000).catch(()=>'denied'):null;
 return {a,p,permission,changed}
 }
 async function finish22({a,p,permission,changed}){
 const live=()=>a.account===ownerId&&a.handle===db&&!exiting&&!stopped;
 if(!live())return;
 if(a.badge!==B01.alertsOn())B01.setAlerts(a.badge);
 if(!changed)return;
 const enabled=any22(p),key=pushKey22(),raw=JSON.stringify(p);
 let stored=false;
 try{if(enabled||ownerId){localStorage.setItem(key,raw);stored=true}else clearPush22(a.pending)}catch{}
 const fail=()=>warning(T(stored?'Powiadomienia wymagają potwierdzenia. Sprawdź ustawienia pod dzwonkiem.|Confirm notifications under the bell.|Підтвердьте сповіщення під дзвіночком.':'Nie zapisano powiadomień. Spróbuj pod dzwonkiem.|Notifications not saved. Retry under the bell.|Сповіщення не збережено. Спробуйте під дзвіночком.'));
 if(!a.remote){if(ownerId||enabled&&!stored)fail();return}
 try{
 const {reg,data}=a.remote;let {sub}=a.remote;
 if(enabled){
 if((permission?await permission:Notification.permission)!=='granted'||!live())throw Error();
 await enablePush613(reg,sub,data,p,a.account,live)
 }else if(sub&&data.prefs){await disablePush283(sub,a.account,live,data)}
 if(!live())return;
 clearPush22({key,raw});clearPush22(a.pending);R19.dismiss(!enabled)
 }catch{if(live())fail()}
 }

 function group(s){choices.append(el('h3','',T(s)))}
 const frequency175={keep:'Zachowaj obecny harmonogram|Keep existing schedule|Зберегти поточний графік',legacy:'Raz w miesiącu|Once a month|Раз на місяць',split:'Dwie części|Two instalments|Дві частини',weekly:'Co tydzień|Weekly|Щотижня',fortnight:'Co dwa tygodnie|Every two weeks|Кожні два тижні',custom:'Własne raty (2–6)|Custom instalments (2–6)|Власні частини (2–6)'};
 function paymentStep175(){
  const p=payment175;
  const fields=el('div'),detail=el('div'),output=el('div','review175');output.setAttribute('aria-live','polite');
  const field=(id,label,value,type,fn,opts=null,parent=fields)=>{
   const l=el('label','field40',T(label)),f=el(opts?'select':'input');f.id='setup175_'+id;if(opts){for(const [v,s] of Object.entries(opts))f.add(new Option(T(s),v))}else f.type=type;
   if(type==='checkbox')f.checked=!!value;else f.value=value;
   const update=()=>{fn(type==='checkbox'?f.checked:type==='number'?Number(f.value):f.value);previewPlan()};
   f.addEventListener('change',update);if(type==='number')f.addEventListener('input',update);l.append(f);parent.append(l);if(['month','date'].includes(type))window.DateRoll667?.attach(f);return f
  };
  function previewPlan(){
   output.replaceChildren();
   if(p.mode==='keep'){const active=Payroll.config168(a40.w,period3());output.textContent=T('Obecnie: |Current: |Зараз: ')+T(frequency175[active?.parts169?'custom':active?.mode||'legacy'])+(active&&active.mode!=='legacy'?'':' · '+u.day);return}
   if(!paymentValid175(p)){output.textContent=T('Uzupełnij poprawne daty i udziały.|Enter valid dates and shares.|Введіть коректні дати й частки.');return}
   const c=planConfig175(p);if(p.mode==='legacy'){output.textContent=T('Dzień wypłaty (następny miesiąc): |Payday (next month): |День виплати (наступний місяць): ')+p.day;return}
   for(const r of Payroll.periods168(p.from,c))output.append(el('div','',dateLabel(r.due)+(r.share?' · '+r.share+'%':'')))
  }
  field('frequency','Jak często otrzymujesz wypłatę?|How often are you paid?|Як часто отримуєте виплату?',p.mode,'',v=>{p.mode=v;drawDetails()},frequency175);
  choices.append(fields,detail,output);
  function drawDetails(){
   detail.replaceChildren();if(p.mode==='keep'){previewPlan();return}
   const add=(...args)=>field(...args.slice(0,5),args[5]||null,detail);
   add('from','Od miesiąca|Effective month|Від місяця',p.from,'month',v=>p.from=v);
   if(p.mode==='legacy'){add('payday','Dzień wypłaty (1–31)|Payday (1–31)|День виплати (1–31)',p.day,'number',v=>p.day=v);detail.append(el('p','',T('Dzień miesięcznej wypłaty jest wspólnym ustawieniem domyślnym.|Monthly payday is a shared default setting.|День виплати — спільне типове налаштування.')))}
   else if(p.mode==='split'){
    add('first','Pierwsza część · dzień|First instalment · day|Перша частина · день',p.first,'number',v=>p.first=v);
    add('share','Udział pierwszej części (%)|First share (%)|Частка першої (%)',p.share,'number',v=>p.share=v);
    add('second','Druga część · dzień|Second instalment · day|Друга частина · день',p.second,'number',v=>p.second=v);
    add('next','Druga część w następnym miesiącu|Second instalment next month|Друга частина наступного місяця',p.next,'checkbox',v=>p.next=v)
   }else if(['weekly','fortnight'].includes(p.mode)){
    add('anchor','Początek cyklu|Cycle start|Початок циклу',p.anchor,'date',v=>p.anchor=v);
    add('delay','Dni po zakończeniu cyklu|Days after cycle end|Днів після кінця циклу',p.delay,'number',v=>p.delay=v)
   }else{
    add('count','Liczba rat|Number of instalments|Кількість частин',p.count,'',v=>{p.count=+v;drawDetails()},Object.fromEntries([2,3,4,5,6].map(n=>[n,String(n)])));
    if(!p.parts.length)p.parts=Array.from({length:p.count},(_,i)=>({day:[5,15,25,5,15,25][i],next:i>=3?1:0,share:Math.floor(100/p.count)+(i===p.count-1?100%p.count:0)}));
    while(p.parts.length<p.count){const i=p.parts.length;p.parts.push({day:[5,15,25,5,15,25][i],next:i>=3?1:0,share:1})}
    for(const [i,r] of p.parts.slice(0,p.count).entries()){const line=el('h3','',T('Rata|Instalment|Частина')+' '+(i+1));detail.append(line);
     add('day'+i,'Dzień|Day|День',r.day,'number',v=>r.day=v);add('month'+i,'Miesiąc|Month|Місяць',r.next,'',v=>r.next=+v,{0:'Rozliczany|Settlement|Розрахунковий',1:'Następny|Next|Наступний'});add('pct'+i,'Udział (%)|Share (%)|Частка (%)',r.share,'number',v=>r.share=v)
    }
   }
   previewPlan()
  }
  drawDetails();choices.append(el('p','',T('To plan terminów, nie potwierdzenie przelewu. Wpisy wypłat oraz ręczne kwoty pozostają bez zmian.|This plans deadlines, not confirmed transfers. Recorded payments and manual amounts stay unchanged.|Це план дат, не підтвердження переказу. Записи виплат і ручні суми залишаються.')))
 }
 function recommendations175(kind,update){
  const r=Desk40.recommend175(a40.terms.mode,a40.terms.contract,a40.terms.gross,a40.driver,a40.w.delivery50?.on,a40.tips175);
  const box=el('div','review175'),keys=kind==='quick'?r.quick:r.home;
  box.append(el('b','',T('Polecane dla Ciebie|Recommended for you|Рекомендовано для вас')),el('p','',keys.map(k=>kind==='quick'?Work30.name(k):Desk40.names[k]).join(' · ')));
  const b=button33(T('Dodaj polecane|Add recommended|Додати рекомендовані'),()=>{Desk40.apply175(a40,kind);draw()},'suggest175_'+kind);
  b.disabled=kind==='quick'?!keys.some(k=>a40.w.hidden.includes(k)):!keys.some(k=>!a40.v.on.includes(k))&&!a40.w.hidden.includes('plan')&&(!r.tips||a40.w.card655||u.on.includes('tips'));
  box.append(b);choices.append(box)
 }
 let layout273,originalLayout273,profile273,workDirty273,fieldsDirty273,advanced273,oldRate273,initialFields273;
 const hub273=8,labels273=['Dostawy|Delivery|Доставка','Biuro|Office|Офіс','Kierowca|Driver|Водій','Inna praca|Other work|Інша робота'];
 const layouts273=()=>Work30.layouts272;
 const changeStep273=k=>{step=k;draw()};
 const row273=(s,value,k,parent=choices)=>{
 const b=button33('',()=>changeStep273(k),'go273_'+k),text=el('span');text.append(el('b','',T(s)),el('small','',value));b.className='row273';b.append(text,el('span','','›'));parent.append(b)
 };
 function begin273(){
  originalLayout273=layout273=layouts273().mode;
  initialFields273=[...MyWork268.fields()];
  profile273=initialFields273.includes('orders')?0:initialFields273.includes('km')?2:[1,3].includes(a40.w.profile273)?a40.w.profile273:initialFields273.length?3:-1;
  workDirty273=fieldsDirty273=advanced273=false;oldRate273=pay273(a40.terms);step=first?0:hub273
 }
 function pay273(x){return Work30.modes[x.mode]+(masked||x.mode==='piece'?'':' · '+money(x.rate)+(x.mode==='hour'?'/h':'')+(x.gross?' brutto':' netto'))}
 function lookName273(m,id){return T(layouts273().names[m])+' · '+titles33[id]}
 function back273(){
  if(step===9)return changeStep273(6);
  if(first)return changeStep273(step===4?6:0);
  changeStep273(hub273)
 }
 function next273(){
  if(busy)return;
  if(step===9)return changeStep273(6);
  if((step===0||step===1||step===hub273)&&!validTerms175()||step===2&&!validPayment175())return;
  if(first){
   if(step===0)return changeStep273(6);
   if(step===6)return changeStep273(4);
   return commit()
  }
  if(step===7)return commit();
  changeStep273(step===hub273?7:hub273)
 }
 function compactNotice273(){
  const groups=[...choices.querySelectorAll('h3')];if(groups.length<2)return;
  const more=el('details','extra273');more.append(el('summary','',T('Pozostałe powiadomienia|Other notifications|Інші сповіщення')));
  let item=groups[1];while(item){const n=item.nextSibling;more.append(item);item=n}choices.append(more)
 }
 function profileUI273(){
  const tiles=el('div','profiles273');choices.append(tiles);
  const paths=['M3 7l9-5 9 5v10l-9 5-9-5zM3 7l9 5 9-5M12 12v10M8 5l9 5','M4 5h16v12H4zM4 17l-3 3h22l-3-3','M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M3 10h18M12 12v10M12 10l-7 7M12 10l7 7','M3 7h18v13H3zM8 7V4h8v3M3 12h18M12 11v3'];
  labels273.forEach((s,i)=>{
   const b=button33('',()=>{
    profile273=i;workDirty273=fieldsDirty273=true;
    const keys=[['trips','orders','tip'],[],['jobs','km','stop','bonus'],[]][i];
    a40.w.profile273=i;
    a40.w.fields268=[...keys];
    if(!state.look.work30?.delivery50&&i!==0)delete a40.w.delivery50;
    if(!state.look.driver15?.on&&i!==2){driver=a40.driver=false;a40.v.on=a40.v.on.filter(k=>k!=='driver')}a40.profile=[6,1,3,5][i];
    if(i===0)a40.w.delivery50={...Delivery50.defaults(),...a40.w.delivery50,on:true};
    if(i===2){driver=a40.driver=true;if(!a40.v.on.includes('driver'))a40.v.on.push('driver')}
    tips273(i===0);draw()
   },'profile273_'+i);
   b.setAttribute('aria-pressed',String(i===profile273));b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="'+paths[i]+'"/></svg>';b.append(T(s));tiles.append(b)
  });
 }
 function tips273(on){
  a40.tips175=on;workDirty273=fieldsDirty273=true;
  const set=new Set(a40.w.fields268??initialFields273);if(on)set.add('tip');else set.delete('tip');a40.w.fields268=[...set];
  u.on=u.on.filter(k=>k!=='tips');if(on)u.on.push('tips')
 }
 function tipsUI273(){
  const l=el('label','wopt',T('Napiwki|Tips|Чайові')),c=el('input');c.type='checkbox';c.id='tips175';c.checked=fieldsDirty273?a40.tips175:initialFields273.includes('tip')||a40.tips175;c.onchange=()=>tips273(c.checked);l.append(c);choices.append(l)
 }
 function payUI273(){
  const form=el('div','pay273');choices.append(form);Desk40.terms(a40,form);if(masked)return;
  const mode=$('setup40_mode'),rate=$('setup40_rate'),gross=$('setup40_gross'),month=$('setup40_month');
  const head=el('div','money273'),buttons=el('div','seg273');
  form.before(head,buttons);
  head.append(mode.parentElement,rate.parentElement);
  gross.parentElement.hidden=true;
  function show(){[...buttons.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===Number(a40.terms.gross))))}
  for(const name of ['Netto','Brutto'])buttons.append(button33(name,()=>{gross.value=String(name==='Brutto');gross.dispatchEvent(new Event('change',{bubbles:true}));show()}));
  show();
  const extra=el('details','extra273');extra.append(el('summary','',T('Umowa i warunki|Contract and terms|Договір та умови')));
  if(!first)form.before(month.closest('label'));
  const pct=$('setup40_pct').closest('label');form.before(pct);
  form.before(extra);extra.append(form);
  if(first)tipsUI273()
 }
 function index273(){
  row273('Moja praca|My work|Моя робота',profile273>=0?T(labels273[profile273]):MyWork268.label(),0);
  row273('Wynagrodzenie|Pay|Зарплата',pay273(a40.terms),1);
  row273('Przypomnienia|Reminders|Нагадування',alerts?.p?.daily?alerts.p.time:T('Godziny i inne powiadomienia|Hours and other alerts|Години та сповіщення'),4);
  row273('Układ i motyw|Layout and theme|Макет і тема',lookName273(layout273,art),6);
  const more=el('details','extra273');more.append(el('summary','',T('Więcej ustawień|More settings|Інші налаштування')));choices.append(more);
  row273('Harmonogram wypłat|Pay schedule|Графік виплат',T(frequency175[payment175.mode]),2,more);
  row273('Menu Fajrant|Fajrant menu|Меню Fajrant','',3,more);
  row273('Kafelki i kolejność|Cards and order|Картки й порядок','',5,more)
 }
 function review273(){
  if(a40.dirty){
   const card=el('div','review273');
   card.append(el('b','',T('Wynagrodzenie|Pay|Зарплата')),el('small','',oldRate273+' →'),el('strong','',pay273(a40.terms)),el('p','',T('Od |From |Від ')+date(a40.terms.day).toLocaleDateString(appLang312,{day:'numeric',month:'long',year:'numeric'})));
   card.append(el('p','',state.rows.some(r=>r.day>=a40.terms.day)?T('Sprawdź rozliczenia od tej daty.|Review pay from this date.|Перевірте оплату від цієї дати.'):T('Wcześniejsze wpisy bez zmian|Earlier entries unchanged|Попередні записи без змін')));choices.append(card)
  }
  if(workDirty273)row273('Moja praca|My work|Моя робота',profile273>=0?T(labels273[profile273]):MyWork268.label(),0);
  if(layout273!==originalLayout273||selected032)row273('Układ i motyw|Layout and theme|Макет і тема',lookName273(originalLayout273,initial)+' → '+lookName273(layout273,art),6);
  if(payment175.mode!=='keep')row273('Harmonogram wypłat|Pay schedule|Графік виплат',T(frequency175[payment175.mode]),2);
  if(alerts?.dirty||alerts&&alerts.badge!==B01.alertsOn())row273('Przypomnienia|Reminders|Нагадування',alerts.p.daily?alerts.p.time:T('Zmienione|Edited|Змінено'),4);
  if(advanced273)choices.append(el('p','',T('Menu i kafelki|Menu and cards|Меню й картки')));
  if(!choices.childElementCount)choices.append(el('p','',T('Nie zmieniono ustawień.|Settings unchanged.|Налаштування не змінено.')))
 }
 function applyArt273(l){
  if(!selected032)return l;
  l.pattern=Fit032.pattern(art);l.fx32={...default32,...l.fx32,paper:'auto',theme:art<26?-1:art-26};
  if(art<26){l.art=art;if(art>=18&&art<=25)l.color=scenes[art-18][1]}else l.color=themes[art-26][1];return l
 }
 function themeBtn273(id){
  const b=button33('',()=>{art=id;selected032=id!==initial;changeStep273(6)});
  b.dataset.art273=id;b.setAttribute('aria-pressed',String(art===id));b.disabled=B01.locked(id);
  const img=el('span','thumb273');img.innerHTML=id<26?classicArt33(id):scene(id-26,'card');b.append(img,el('span','',(b.disabled?'🔒 ':'')+titles33[id].replace(/^Fajranto · /,'')));return b
 }
 function gallery273(){
  const search=el('input');search.type='search';search.placeholder=T('Szukaj motywu|Search themes|Пошук теми');search.setAttribute('aria-label',search.placeholder);
  const grid=el('div','gallery273');choices.append(search,grid);
  const fill=()=>{grid.replaceChildren();for(const id of order33)if(titles33[id].toLowerCase().includes(search.value.trim().toLowerCase()))grid.append(themeBtn273(id));if(!grid.childElementCount)grid.append(el('p','',T('Brak wyników|No results|Немає результатів')))};search.oninput=fill;fill()
 }
 function look273(){
  const modes=Object.keys(layouts273().names),idx=modes.indexOf(layout273),stage=el('div','stage273');choices.append(stage);
  function paint(m,l){
   const host=el('div','view273');host.dataset.mode273=m;stage.append(host);Work30.preview272(host,m,l);
   const css=el('style');css.textContent='main{transform:none!important}.bar{height:10px!important}';host.shadowRoot.append(css);return host
  }
  if(layout273!==originalLayout273||selected032){
   paint(originalLayout273,state.look);const after=paint(layout273,applyArt273({...state.look}));
   const slider=el('input');slider.id='compare273';slider.type='range';slider.min=0;slider.max=100;slider.value=50;
   slider.setAttribute('aria-label',T('Przed i po|Before and after|До і після'));
   const split=()=>{after.style.clipPath='inset(0 0 0 '+slider.value+'%)';stage.style.setProperty('--pos273',slider.value+'%')};
   slider.oninput=split;split();stage.append(el('span','before273',T('Przed|Before|До')),el('span','after273',T('Po|After|Після')),slider,el('i','divider273','‹ ›'))
  }else paint(layout273,state.look);
  const resize=()=>stage.style.setProperty('--ratio273',stage.clientWidth/390);resize();observer273?.disconnect();observer273=new ResizeObserver(resize);observer273.observe(stage);
  const name=el('div','name273',T('Układ|Layout|Макет'));name.append(el('span','',(idx+1)+' / 6'));choices.append(name);
  const selector=el('div','selector273');
  function moveBy(delta){layout273=modes[(idx+delta+6)%6];draw()}
  selector.append(button33('‹',()=>moveBy(-1),'prev273'),el('b','',T(layouts273().names[layout273])),button33('›',()=>moveBy(1),'nextLayout273'));choices.append(selector);
  $('prev273').setAttribute('aria-label',T('Poprzedni układ|Previous layout|Попередній макет'));$('nextLayout273').setAttribute('aria-label',T('Następny układ|Next layout|Наступний макет'));
  let start;
  selector.onpointerdown=e=>{if(e.target.closest('button'))return;start=e.clientX;selector.setPointerCapture(e.pointerId)};
  selector.onpointermove=e=>{if(start!=null)selector.querySelector('b').style.translate=Math.max(-74,Math.min(74,e.clientX-start))+'px 0'};
  selector.onlostpointercapture=selector.onpointercancel=()=>{start=null;selector.querySelector('b').style.translate=''};
  selector.onpointerup=e=>{if(start!=null&&Math.abs(e.clientX-start)>36){const delta=e.clientX<start?1:-1;start=null;moveBy(delta)}else selector.querySelector('b').style.translate='';start=null};
  const header=el('div','name273',T('Motyw|Theme|Тема'));header.append(button33(T('Galeria ›|Gallery ›|Галерея ›'),()=>changeStep273(9),'gallery273'));choices.append(header);
  const grid=el('div','gallery273 short273');choices.append(grid);
  const ids=[18,76,77];if(!ids.includes(art))ids[2]=art;for(const id of ids)grid.append(themeBtn273(id));
  choices.append(el('p','note273',first?T('Wygląd zmienisz później w Ustawieniach.|Change this later in Settings.|Вигляд можна змінити пізніше.'):T('Obecnie · |Current · |Зараз · ')+lookName273(originalLayout273,initial)));
  if(!first){const keep=button33(T('Pomiń i zachowaj obecny wygląd|Skip and keep current appearance|Пропустити й залишити поточний вигляд'),()=>{layout273=originalLayout273;art=initial;selected032=false;changeStep273(hub273)},'keep273');d.append(keep)}
 }
 let observer273;
 d.addEventListener('close',()=>{if(!d.open){observer273?.disconnect();$('keep273')?.remove()}});
 function draw(){
  observer273?.disconnect();$('keep273')?.remove();choices.replaceChildren();sample.hidden=true;
  const titles=['Jak pracujesz?|How do you work?|Як ви працюєте?','Wynagrodzenie|Pay|Зарплата','Harmonogram wypłat|Pay schedule|Графік виплат','Menu Fajrant|Fajrant menu|Меню Fajrant','Przypomnienia|Reminders|Нагадування','Kafelki|Cards|Картки','Układ i motyw|Layout and theme|Макет і тема','Sprawdź zmiany|Review changes|Перевірте зміни','Kreator konfiguracji|Setup wizard|Майстер налаштування','Galeria motywów|Theme gallery|Галерея тем'];
  d.dataset.screen273=step;title.textContent=T(titles[step]);counter.textContent='FAJRANTO'+(first?'   /   '+(step===0?1:step===4?3:2)+' / 3':'');
  progress.hidden=!first;progress.replaceChildren(...[0,6,4].map((k,i)=>el('i',i<=(step===0?0:step===4?2:1)?'won':'')));
  next.disabled=false;next.textContent=T(step===7?'Zapisz zmiany|Save changes|Зберегти зміни':step===hub273?'Sprawdź zmiany|Review changes|Перевірити зміни':first&&step===4?'Zapisz i zacznij|Save and start|Зберегти й почати':step===9?'Wróć|Back|Назад':'Dalej|Next|Далі');
  back.hidden=step===hub273||first&&step===0||step===9;
  if(!d.querySelector('.sunrise273'))d.prepend(Entry9.sunset273());
  const update=()=>{advanced273=true;Desk40.sync(a40)};
  if(step===hub273)index273();
  if(step===0){profileUI273();if(first)payUI273();else tipsUI273();
   const lang=el('details','extra273');lang.append(el('summary','',T('Język|Language|Мова')));
   for(const b of languageGroup312.querySelectorAll('button'))lang.append(button33(b.textContent,()=>{if(b.lang!==appLang312){try{sessionStorage.setItem('return40:'+location.pathname,'1')}catch{}b.click()}}));choices.append(lang)
  }
  if(step===1)payUI273();
  if(step===2)paymentStep175();
  if(step===3){recommendations175('quick',update);Desk40.quick(a40,choices,update)}
  if(step===4){notifications22();if(!alerts.loading)compactNotice273()}
  if(step===5){recommendations175('home',update);Desk40.layoutsUI612(a40,choices,()=>{update();draw()});Desk40.home(a40,choices,update);Desk40.reorder(a40,choices,update)}
  if(step===6)look273();
  if(step===7)review273();
  if(step===9)gallery273();
  choices.scrollTop=0;if(d.open)title.focus({preventScroll:true});
  if(UI274.motion())choices.animate([{opacity:.4,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:215,easing:'ease-out'})
 }
 function welcome273(){
  if(ownerId||state.rows.length||document.querySelector('dialog[open]')||exiting||stopped||document.body.classList.contains('guarded'))return;
  const end=el('dialog');end.id='ready273';end.setAttribute('aria-label','Fajranto Lumi');
  const msg=el('div','greet273');msg.append(el('span','neo205'),el('b','',T('Gotowe! Dodamy pierwszą zmianę?|All set! Add your first shift?|Готово! Додати першу зміну?')));
  end.append(msg,button33(T('Dodaj zmianę|Add shift|Додати зміну'),()=>{end.close();Work30.pick253(true)},'add273'),button33(T('Później|Later|Пізніше'),()=>end.close(),'later273'));
  end.onclose=()=>end.remove();document.body.append(end);end.showModal()
 }
 return {boot,planConfig175,paymentValid175,get starting(){return first===true}}
})();
