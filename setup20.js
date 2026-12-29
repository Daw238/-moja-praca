'use strict';
window.Setup20=(()=>{
 const T=s=>loc312(...s.split('|')), key=localName+':setup20', launch=location.search;
 const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 const d=el('dialog'),openBtn=button33('✨ '+T('Kreator konfiguracji|Setup wizard|Майстер налаштування'),()=>{open(false)},'setupBtn20');
 $('studioBtn').before(openBtn);
 d.id='wizard20';d.setAttribute('aria-labelledby','title20');document.body.append(d);
 let a40,selected032,frames,step,first,art,initial,u,driver,original,alerts,confirmed,fresh,uiBaseline,appearanceBaseline,payment175;
 let simple211=false;
 const last175=7,notify175=4,home175=5,theme175=6;
 const bar=el('div','wbar'),title=el('h2'),skip=button33('',cancel,'later20'),counter=el('b'),progress=el('div','wprogress'),sample=el('div','wsample'),choices=el('div','wchoices'),nav=el('div','wnav');
 title.id='title20';title.tabIndex=-1;bar.append(counter,skip);
 const back=button33(T('Wstecz|Back|Назад'),()=>{step--;draw()},'back20');
 const next=button33('',()=>{if(simple211){advance211();return}if(step===1&&!validTerms175()||step===2&&!validPayment175())return;if(step<last175){step++;draw()}else commit()},'next20');
 nav.append(back,next);d.append(bar,progress,title,sample,choices,nav);
 const names={cal:T('Kalendarz|Calendar|Календар'),leave:T('Licznik urlopu|Vacation balance|Лічильник відпустки'),driver:T('Tryb kierowcy|Driver mode|Режим водія'),...labels};
 const active=k=>k==='cal'?u.showCalendar19!==false:k==='leave'?u.showLeave19!==false:k==='driver'?driver:u.on.includes(k);
 function boot(existing){
 try{const key40='return40:'+location.pathname;if(sessionStorage.getItem(key40)){sessionStorage.removeItem(key40);Promise.resolve(window.Intro13?.ready).then(()=>open(!existing));return true}}catch{}
 if(ownerId||new URLSearchParams(launch).has('driverDay'))return false;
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
 simple211=fresh&&!ownerId&&!masked;
 if(fresh){a40.profile=1;a40.layout612=1;a40.timer=false;a40.v.on=['summary','cal','plan','latest','goal'];a40.u.on=a40.u.on.filter(k=>k!=='tips');a40.w.hidden=['piece','sales','correct','tax','pdf','history','paid'];Desk40.sync(a40)}
 a40.tips175=u.on.includes('tips')||!!a40.w.delivery50?.on||!!a40.w.card655?.metrics.includes('tips');
 const k=period3(),old=Payroll.config168(a40.w,k);
 payment175={mode:'keep',from:k,day:u.day,first:old?.first??15,second:old?.second??10,share:old?.share??50,next:old?.next??true,anchor:old?.anchor??move(k+'-01',-((date(k+'-01').getDay()+6)%7)),delay:old?.delay??0,count:old?.parts169?.length??3,parts:structuredClone(old?.parts169||[])};
 const f=state.look.fx32||default32;initial=art=f.theme<0?(state.look.art||0):f.theme+26;
 skip.textContent=first?T('Skonfiguruj później|Set up later|Налаштувати пізніше'):T('Anuluj|Cancel|Скасувати');
 d.returnValue='';draw();d.showModal();title.focus()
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
 const l={...state.look,ui:u};
 if(JSON.stringify(frames)!==JSON.stringify(state.look.frames032||{}))l.frames032=frames;
 if(!Desk40.patch(a40,l))return;
 if(!Payroll.valid(a40.w)){alert(T('Nieprawidłowa konfiguracja pracy. Sprawdź warunki.|Invalid work configuration. Review terms.|Некоректна конфігурація роботи. Перевірте умови.'));return}
 if(!layoutChanged){if(u.day===JSON.parse(original).day){if(state.look.ui)l.ui=state.look.ui;else delete l.ui}else l.ui={...JSON.parse(original),day:u.day}}
 if(driver!==!!l.driver15?.on){
 if(!driver&&!Driver15.confirmOff219(l.driver15))return;
 const id='v'+Date.now();
 l.driver15=l.driver15?{...l.driver15,on:driver}:{on:true,active:id,logs:{},cars:[{id,name:T('Mój pojazd|My vehicle|Мій автомобіль'),rates:{km:0,job:0,base:0,pct:0}}]}
 }
 Desk40.driverPay(a40,l);
 if(selected032||art!==initial){
 l.pattern=Fit032.pattern(art);
 l.fx32={...default32,...l.fx32,paper:"auto",theme:art<26?-1:art-26};
 if(art<26)l.art=art;else l.color=themes[art-26][1]
 }
 // Do not create a default work object for an unchanged, manually opened wizard.
 if(!state.look.work30&&JSON.stringify(a40.w)!==JSON.stringify(Work30.work()))l.work30=a40.w;
 // Quick start never requests notification permissions or touches pending push preferences.
 confirmed=simple211?null:selection22();if(!simple211&&!confirmed)return;
 const chosen=confirmed,themeChosen=selected032,wasFirst=first;
 const finish=()=>{try{localStorage.setItem(key,'done');if(wasFirst)localStorage.setItem(seenKey,'ok')}catch{}if(layoutChanged)Desk40.rememberLayout612(a40);Hub60.commitNav(a40);Timer21.apply(a40.timer);if(themeChosen)window.LocalThemes150?.deactivateBuiltIn();if(chosen)finish22(chosen)};
 if(JSON.stringify(l)===JSON.stringify(state.look)){finish();d.close('saved');return}
 save({look:l},d,selected,'',null,null,finish,()=>{confirmed=null})
 }
 const driverKeys=['drvStart','drvEnd','drvMissing'];
 const topicKeys=Object.keys(fields31).filter(k=>k!=='missing');
 const any22=p=>topicKeys.some(k=>p[k])||Object.keys(p.driver||{}).length>0;
 function notifications22(){
 if(!alerts){
 const a=alerts={badge:B01.alertsOn(),dirty:false,loading:true,account:ownerId};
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
 const {data,error}=await api.rpc('f31_options',{ep:sub?.endpoint||''});
 if(error||!data?.key)throw Error();
 return {reg,sub,data}
 };
 a.remote=await Promise.race([get(),new Promise((_,reject)=>setTimeout(reject,6500))])
 }catch{}
 }
 const existing=a.remote?.data.prefs;
 a.pending=draftPush22(!!existing||!!(ownerId&&!a.remote));
 const p=a.p=structuredClone(a.pending?.prefs||existing||{days:[1,2,3,4,5],time:'21:00',missing:true});
 a.schedules={};
 for(const [i,k] of driverKeys.entries())a.schedules[k]={on:!!p.driver?.[k],days:[1,2,3,4,5],time:['07:00','18:00','21:00'][i],...p.driver?.[k]};
 a.loading=false;
 if(a===alerts&&step===notify175&&d.open){choices.replaceChildren();show22(a);next.disabled=false}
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
 const permission=changed&&any22(p)&&a.remote&&Notification.permission==='default'?Notification.requestPermission().catch(()=>'denied'):null;
 return {a,p,permission,changed}
 }
 async function finish22({a,p,permission,changed}){
 if(a.account!==ownerId)return;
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
 if((permission?await permission:Notification.permission)!=='granted'||a.account!==ownerId)throw Error();
 await enablePush613(reg,sub,data,p,a.account)
 }else if(sub&&data.prefs){await register31(sub,null);if(!window.Pets684?.active())await sub.unsubscribe()}
 clearPush22({key,raw});clearPush22(a.pending);R19.dismiss(!enabled)
 }catch{fail()}
 }

 function preview(){
 sample.replaceChildren();
 const hero=el('div','whero'),bg=el('div','wbg'),caption=el('div','wcaption',T('Podgląd · przykład|Preview · example|Приклад екрана'));
 bg.innerHTML=art<26?classicArt33(art):scene(art-26);
 window.Energy41?.queue();
 if(art===9&&state.look.photo)bg.firstChild.style.backgroundImage='url("'+state.look.photo+'")';
 Fit032.apply(bg.firstElementChild,Fit032.canonical(art),frames);hero.append(bg,caption);
 const metrics=['minutes','count','tips'].filter(active);
 if(active('pay'))hero.append(el('strong','','1 280 zł'));
 if(metrics.length)hero.append(el('div','wmetrics',metrics.map(k=>({minutes:'40 h',count:T('5 dni|5 days|5 днів'),tips:names.tips+' 30 zł'})[k]).join('   ·   ')));
 if(!metrics.length&&!active('pay'))hero.append(el('strong','','Fajranto'));
 const list=el('div','wstrip');
 Desk40.summary(a40,list);
 sample.append(hero,list)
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
 function review175(){
  const row=(name,value,i)=>{const box=el('div','review175'),b=button33(T('Zmień|Edit|Змінити'),()=>{step=i;draw()});box.append(el('b','',T(name)),el('p','',value),b);choices.append(box)};
  row('Miejsce pracy|Workplace|Місце роботи',a40.w.name,0);
  const x=a40.terms,contract=T(({job:'Umowa o pracę|Employment|Трудовий договір',civil:'Umowa zlecenie|Mandate|Доручення',task:'Umowa o dzieło|Specific work|Підряд'})[x.contract]);
  const amount=masked||x.mode==='piece'?'':(' · '+money(x.rate)+(x.mode==='sales'?' + '+x.pct/100+'%':''));
  row('Wynagrodzenie|Pay|Оплата',Work30.modes[x.mode]+' · '+contract+' · '+(x.gross?'Brutto':'Netto')+amount+(a40.dirty?T(' · zmiana od | · change from | · зміна з ')+x.day:T(' · bez zmiany warunków| · terms unchanged| · умови без змін')),1);
  row('Harmonogram wypłat|Payment schedule|Графік виплат',T(frequency175[payment175.mode])+(payment175.mode==='keep'?'':' · '+payment175.from),2);
  row('Menu Fajrant!|Fajrant! menu|Меню Fajrant!',T('Sprawdź wybrane skróty|Review selected shortcuts|Перевірте вибрані ярлики'),3);
  row('Ekran główny|Home screen|Головний екран',T('Wybrane kafelki: |Selected cards: |Вибрані картки: ')+a40.v.on.length,5);
  row('Powiadomienia|Notifications|Сповіщення',alerts?.dirty?T('Zmienione|Edited|Змінено'):T('Bez zmian|Unchanged|Без змін'),notify175);
  row('Motyw|Theme|Тема',selected032?titles33[art]:T('Zachowaj obecny|Keep current|Зберегти поточний'),theme175);
  choices.append(el('p','',T('Zapis zmieni tylko wybrane ustawienia. Godziny, wpisy, wypłaty, pozostałe miejsca pracy i własne motywy nie są usuwane.|Saving changes selected preferences only. Hours, records, payments, other workplaces and custom themes are not deleted.|Зміняться лише вибрані налаштування. Години, записи, виплати, інші місця роботи та власні теми не видаляються.')))
 }
 function languages211(){
 const langs=el('div','nav40');for(const b of languageGroup312.querySelectorAll('button')){
 const x=button33(b.textContent,()=>{if(b.lang!==appLang312){try{sessionStorage.setItem('return40:'+location.pathname,'1')}catch{}}b.click()});x.prepend(b.querySelector('svg').cloneNode(true));x.setAttribute('aria-pressed',b.getAttribute('aria-pressed'));langs.append(x)
 }
 choices.append(langs);
 }
 // A shorter route through the same wizard, only for a new local profile.
 // Draft state is shared with the full route. Only commit() writes anything.
 function advance211(){
  if(busy||!d.open||ownerId||masked)return;
  if(step===0){
   if(!a40.dirty)choose211(a40.terms.mode);
   step=1;draw();return
  }
  if(step===1){
   const fields=[...choices.querySelectorAll('[data-number211]')];
   const invalid=fields.find(f=>!f.checkValidity());
   if(invalid){invalid.setAttribute('aria-invalid','true');invalid.focus();invalid.reportValidity();return}
   if(!validTerms175())return;
   a40.label211=choices.querySelector('#setup40_basis175,#setup40_unit175')?.selectedOptions[0]?.textContent;
   step=2;draw();return
  }
  if(step===2)commit()
 }
 function choose211(mode){
  const x=a40.terms;
  if(!a40.dirty||x.mode!==mode){
   x.mode=mode;x.rate=mode==='piece'?0:NaN;x.pct=0;
   delete x.dayBasis167;delete x.payKind167;
   if(mode==='day')x.dayBasis167='start';
   if(mode==='piece')x.payKind167='job';
   a40.dirty=a40.edited=true;
   a40.profile=mode==='fixed'?2:mode==='sales'?4:mode==='hour'?1:5;
   // Reveal the entry action needed by the selected model, without adding home cards.
   a40.w.hidden=['piece','sales','correct','tax','pdf','history','paid'].filter(k=>k!==mode)
  }
 }
 function full211(){
  if(busy)return;
  // The full route uses its own payment plan editor. Transfer only a valid day.
  if(!integer(u.day,31)||u.day<1){
   if(step!==1){step=1;draw()}
   const day=choices.querySelector('#payday211');day.setAttribute('aria-invalid','true');day.focus();day.reportValidity();return
  }
  payment175.day=u.day;
  simple211=false;step=0;draw()
 }
 function draw211(){
  sample.hidden=true;choices.replaceChildren();next.disabled=false;
  title.textContent=T(['Jak zarabiasz?|How are you paid?|Як вам платять?','Warunki pracy|Work details|Умови роботи','Sprawdź ustawienia|Check your settings|Перевірте налаштування'][step]);
  counter.textContent='FAJRANTO   /   '+(step+1)+' '+T('z|of|з')+' 3';
  progress.replaceChildren(...[0,1,2].map(i=>el('i',i<=step?'won':'')));
  back.hidden=!step;next.textContent=T(['Dalej  →|Next  →|Далі  →','Sprawdź  →|Review  →|Перевірити  →','Zapisz i zacznij|Save and start|Зберегти й почати'][step]);
  if(!step){
   languages211();
   const list=el('div','models211'),descriptions={
    hour:'Za każdą godzinę pracy|For each hour worked|За кожну годину роботи',
    fixed:'Stała kwota za miesiąc|A fixed amount per month|Стала сума за місяць',
    day:'Za dzień lub zmianę|For a day or shift|За день або зміну',
    sales:'Procent od sprzedaży, z podstawą lub bez|A percentage of sales, with or without a base|Відсоток від продажів з окладом або без',
    piece:'Za zadanie, sztukę lub projekt|For a task, item or project|За завдання, одиницю або проєкт'
   };
   for(const [mode,description] of Object.entries(descriptions)){
    const b=button33('',()=>{
     choose211(mode);
     for(const c of list.children)c.setAttribute('aria-pressed',String(c===b))
    },'pay211_'+mode);
    b.append(el('b','',Work30.modes[mode]),el('small','',T(description)));
    b.setAttribute('aria-pressed',String(a40.terms.mode===mode));list.append(b)
   }
   choices.append(list)
  }else if(step===1)terms211();
  else review211();
  const more=button33(T('Pełna konfiguracja|Full setup|Повне налаштування'),full211,'full211');
  choices.append(more);if(!step)choices.append(el('p','footer211',T('Kierowca, dostawy, terminy wypłat i wygląd. Możesz do tego wrócić w ustawieniach.|Driver, deliveries, pay schedule and theme. You can also set these up later in Settings.|Водій, доставка, дати виплат і тема. До них можна повернутися в налаштуваннях.')));
  choices.scrollTop=0;d.scrollTop=0;if(d.open)title.focus()
 }
 function terms211(){
  const x=a40.terms;
  // Reuse the contract type, gross/net and tax conditions from the existing editor.
  const source=el('div');
  Desk40.terms(a40,source);
  const control=k=>source.querySelector('#setup40_'+k);
  const rate=control('rate'),pct=control('pct'),gross=control('gross'),contract=control('contract');
  const extra=source.querySelector('.group40');
  const daily=control('basis175'),unit=control('unit175');
  const head=el('div','mode211');head.append(el('b','',Work30.modes[x.mode]),el('span','',monthLabel(x.day.slice(0,7))));choices.append(head);
  const addNumber=(f,key)=>{
   // Polish keyboards often emit a decimal comma. Validate before storing grosze.
   const max=Number(f.max);
   f.type='text';f.required=true;f.dataset.number211='';f.inputMode='decimal';
   if(appLang312!=='en')f.value=f.value.replace('.',',');
   f.oninput=()=>{
    f.removeAttribute('aria-invalid');
    const raw=f.value.trim().replace(',','.');
    const n=/^\d+(?:\.\d{1,2})?$/.test(raw)?Number(raw):NaN;
    x[key]=n<=max?Math.round(n*100):NaN;
    f.setCustomValidity(Number.isFinite(x[key])?'':T('Wpisz liczbę z maksymalnie dwoma miejscami po przecinku. Zakres od 0 do |Enter a number with up to two decimals, from 0 to |Введіть число з не більше ніж двома десятковими знаками, від 0 до ')+max)
   };
   choices.append(f.parentElement)
  };
  if(x.mode!=='piece')addNumber(rate,'rate');
  if(x.mode==='sales')addNumber(pct,'pct');
  if(x.mode==='day')choices.append(daily.parentElement);
  if(x.mode==='piece'){
   choices.append(unit.parentElement,el('p','',T('Kwotę podasz przy dodawaniu zlecenia.|Enter the amount when you add a job.|Суму вкажіть під час додавання замовлення.')))
  }
  choices.append(contract.parentElement,gross.parentElement);
  const taxNote=el('p','',T('Kwoty netto z brutto są szacunkowe. Sprawdź ulgi i składki.|Take-home pay from gross is an estimate. Check reliefs and contributions.|Сума після відрахувань є орієнтовною. Перевірте пільги й внески.'));
  // The quick salary path uses a monthly base. Other cycles are available in full setup.
  const tax=extra.querySelector('#setup40_pit').closest('div');
  extra.replaceChildren(el('summary','',T('Ulgi i składki|Tax reliefs and contributions|Пільги та внески')),tax);
  const visibility=()=>{extra.hidden=taxNote.hidden=!x.gross};
  gross.addEventListener('change',visibility);visibility();choices.append(taxNote,extra);
  const tips=el('label','wopt',T('Otrzymuję napiwki|I receive tips|Отримую чайові')),toggle=el('input');toggle.type='checkbox';toggle.id='tips175';toggle.checked=a40.tips175;
  toggle.onchange=()=>{a40.tips175=toggle.checked;u.on=u.on.filter(k=>k!=='tips');if(toggle.checked)u.on.push('tips')};
  tips.append(toggle);choices.append(tips);
  const label=el('label','field40 payday211',T('Dzień wypłaty w następnym miesiącu|Payday in the following month|День виплати наступного місяця')),day=el('input');
  day.type='number';day.min=1;day.max=31;day.required=true;day.dataset.number211='';day.inputMode='numeric';day.id='payday211';day.value=Number.isFinite(u.day)?u.day:'';
  day.oninput=()=>{u.day=day.valueAsNumber;day.removeAttribute('aria-invalid')};label.append(day);choices.append(label)
 }
 function review211(){
  const x=a40.terms;
  const summary=el('div','recap211');
  const line=(label,value)=>{const row=el('div');row.append(el('span','',T(label)),el('b','',value));summary.append(row)};
  const contract=T(({job:'Umowa o pracę|Employment|Трудовий договір',civil:'Umowa zlecenie|Mandate|Доручення',task:'Umowa o dzieło|Specific work|Підряд'})[x.contract]);
  line('Rozliczenie|Pay model|Вид оплати',Work30.modes[x.mode]);
  if(a40.label211)line('Naliczanie|Basis|Основа',a40.label211);
  line('Umowa|Contract|Договір',contract);
  const value=x.mode==='piece'?T('Przy wpisie|Per entry|У записі'):money(x.rate)+(x.mode==='sales'?' + '+x.pct/100+'%':'');
  line('Stawka|Rate|Ставка',value+' '+(x.gross?T('brutto|gross|брутто'):T('netto|net|нетто')));
  line('Od miesiąca|From|Від місяця',monthLabel(x.day.slice(0,7)));
  line('Napiwki|Tips|Чайові',T(a40.tips175?'Tak|Yes|Так':'Nie|No|Ні'));
  line('Dzień wypłaty|Payday|День виплати',u.day+T('. następnego miesiąca| of the next month| наступного місяця'));
  choices.append(summary,el('p','',T('Wróć, by poprawić dane. Po zapisaniu możesz dodać pierwszą zmianę.|Go back to edit. After saving, you can log your first shift.|Поверніться, щоб виправити дані. Після збереження можна додати першу зміну.')))
 }

 function draw(){
 d.classList.toggle('guided211',simple211);
 if(simple211){draw211();return}
 counter.textContent='FAJRANTO   /   '+(step+1)+' '+T('z|of|з')+' '+(last175+1);
 progress.replaceChildren(...Array.from({length:last175+1},(_,i)=>i).map(i=>el('i',i<=step?'won':'')));
 title.textContent=T(['Profil pracy|Work profile|Профіль роботи','Wynagrodzenie|Pay|Зарплата','Harmonogram wypłat|Payment schedule|Графік виплат','Menu Fajrant!|Fajrant! menu|Меню Fajrant!','Powiadomienia|Notifications|Сповіщення','Ekran główny|Home screen|Головний екран','Wybierz motyw|Choose theme|Виберіть тему','Podsumowanie|Review|Підсумок'][step]);
 sample.hidden=![0,home175,theme175].includes(step);next.disabled=false;choices.replaceChildren();
 const update=()=>{driver=a40.driver;Desk40.sync(a40);if(step===theme175)preview();else if(!sample.hidden){const row=el('div','preview40');Desk40.summary(a40,row);sample.replaceChildren(row)}};
 update();
 if(!step){
 languages211();
 choices.append(el('p','',T('Profil pomaga dobrać podpowiedzi. Nie zmienia dotychczasowych stawek ani zapisów.|Profile helps choose recommendations without changing saved rates or records.|Профіль допомагає підібрати підказки, не змінюючи ставки чи записи.')));
 Desk40.presets40(a40,choices,draw,(a,i)=>{a.profile=i});
 const line=el('label','check40',names.driver),box=el('input');box.type='checkbox';box.checked=driver;
 box.onchange=()=>{a40.driver=box.checked;if(a40.driver&&!a40.v.on.includes('driver'))a40.v.on.push('driver');update()};line.append(box);choices.append(line);
 if(a40.profile===3&&!a40.driver)choices.append(el('p','',T('Polecane: tryb kierowcy.|Recommended: driver mode.|Рекомендовано: режим водія.')));
 const food=el('label','check40',Delivery50.title),foodBox=el('input');foodBox.type='checkbox';foodBox.id='food175';foodBox.checked=!!a40.w.delivery50?.on;foodBox.onchange=()=>{a40.w.delivery50={...Delivery50.defaults(),...a40.w.delivery50,on:foodBox.checked};update()};food.append(foodBox);choices.append(food);if(a40.profile===6&&!foodBox.checked)choices.append(el('p','',T('Polecane: moduł dostaw.|Recommended: food delivery.|Рекомендовано: доставка.')));
 const tip=el('label','check40',T('Otrzymuję napiwki|I receive tips|Отримую чайові')),tipBox=el('input');tipBox.type='checkbox';tipBox.id='tips175';tipBox.checked=a40.tips175;tipBox.onchange=()=>{a40.tips175=tipBox.checked;if(!a40.w.card655){u.on=u.on.filter(k=>k!=='tips');if(tipBox.checked)u.on.push('tips')}update()};tip.append(tipBox);choices.append(tip);
 }else if(step===1){
 const suggested={0:'hour',1:'hour',2:'fixed',3:'fixed',4:'sales',6:'hour'}[a40.profile];
 if(!masked&&suggested&&suggested!==a40.terms.mode)choices.append(button33(T('Wybierz polecany model: |Use recommended model: |Вибрати рекомендовану модель: ')+Work30.modes[suggested],()=>{const f=$('setup40_mode');if(f){f.value=suggested;f.dispatchEvent(new Event('change'));draw()}},'model175'));
 Desk40.terms(a40,choices)
 }else if(step===2){paymentStep175()}
 else if(step===3){recommendations175('quick',update);Desk40.quick(a40,choices,update)}
 else if(step===notify175){notifications22()}
 else if(step===home175){
 recommendations175('home',update);
 Desk40.layoutsUI612(a40,choices,draw);
 Desk40.home(a40,choices,update);
 const sort=el('details','group40');sort.append(el('summary','','↕ '+T('Kolejność i rozmiar|Order and size|Порядок і розмір')));
 const content=el('div');sort.append(content);sort.ontoggle=()=>{if(sort.open){content.replaceChildren();Desk40.reorder(a40,content,update)}};choices.append(sort)
 }else if(step===theme175){
 const grid=el('div','wgrid');
 const pick=el('select');pick.id='pick032';pick.setAttribute('aria-label',T('Motyw|Theme|Тема'));
 const fit=Fit032.controls('wiz032',()=>Fit032.canonical(art),()=>frames,preview);
 function pickArt(n){
 selected032=true;art=n;pick.value=n;for(const x of grid.querySelectorAll('button'))x.setAttribute('aria-pressed',String(x.id==='wart'+n));
 fit.sync();preview()
 }
 const addGroup=(s,list)=>{
 const g=el('optgroup');g.label=s;
 for(const i of list)if(!B01.locked(i)||i===initial)g.append(new Option(titles33[i],i));
 if(g.children.length)pick.append(g)
 };
 pick.add(new Option(titles33[0],0));
 if(initial&&!G31.active(initial)&&initial<50&&!(initial>=18&&initial<=21)&&initial!==26)pick.add(new Option(titles33[initial],initial));
 addGroup('Fajranto',order33.filter(n=>n>=18&&n<=21||n===26||n>=50&&n<=62));
 for(const [s,ids] of G31.categories)addGroup(s,ids);
 addGroup(T('Nagrody|Rewards|Нагороди'),order33.filter(n=>n>=113&&n<=116||n>=63&&n<=75));
 pick.value=art;pick.onchange=()=>pickArt(+pick.value);
 choices.append(pick,fit);

 let section='';
 for(const i of new Set([0,...(initial>=113&&initial<=116||initial>=63&&initial<=75?[initial]:[]),...[initial,18,26,50].filter(n=>n>=18&&n<=21||n===26||n>=50&&n<63),...[initial,27,38,42,76,97,112].filter(n=>G31.active(n)||n===initial&&n>0&&n<18)])){
 const current=i===0?'':i>=113&&i<=116||i>=63&&i<=75?T('Nagrody|Rewards|Нагороди'):i>=18&&i<=21||i===26||i>=50&&i<=62?'Fajranto':T('Galeria|Gallery|Галерея');
 if(current!==section){grid.append(el('h3','group21',current));section=current}
 if(i!==initial&&B01.locked(i))continue;
 const b=button33(titles33[i],()=>pickArt(i),'wart'+i);
 b.setAttribute('aria-pressed',String(art===i));grid.append(b)
 }
 choices.append(grid);
 choices.append(el('p','',T('Więcej motywów i kreator znajdziesz w „Wygląd i dane”.|More themes and this wizard are in Appearance and data.|Інші теми й майстер доступні в розділі «Вигляд і дані».')))
 }else review175();
 back.hidden=!step;next.textContent=step===last175?T('Zapisz ustawienia|Save settings|Зберегти налаштування'):T('Dalej  →|Next  →|Далі  →');
 choices.scrollTop=0;if(d.open)title.focus()
 }
 return {boot,planConfig175,paymentValid175,get starting(){return first===true}}
})();
