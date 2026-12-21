'use strict';
window.Setup20=(()=>{
 const T=s=>loc312(...s.split('|')), key=localName+':setup20', launch=location.search;
 const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 const d=el('dialog'),openBtn=button33('✨ '+T('Kreator konfiguracji|Setup wizard|Майстер налаштування'),()=>{ $('prefs').close();open(false)},'setupBtn20');
 $('studioBtn').before(openBtn);
 d.id='wizard20';d.setAttribute('aria-labelledby','title20');document.body.append(d);
 let selected032,frames,step,first,art,initial,u,driver,original,alerts,confirmed;
 const bar=el('div','wbar'),title=el('h2'),skip=button33('',cancel,'later20'),counter=el('b'),progress=el('div','wprogress'),sample=el('div','wsample'),choices=el('div','wchoices'),nav=el('div','wnav');
 title.id='title20';title.tabIndex=-1;bar.append(counter,skip);
 const back=button33(T('Wstecz|Back|Назад'),()=>{step--;draw()},'back20');
 const next=button33('',()=>{if(step<3){step++;draw()}else commit()},'next20');
 nav.append(back,next);d.append(bar,progress,title,sample,choices,nav);
 const names={cal:T('Kalendarz|Calendar|Календар'),leave:T('Licznik urlopu|Vacation balance|Лічильник відпустки'),driver:T('Tryb kierowcy|Driver mode|Режим водія'),...labels};
 const active=k=>k==='cal'?u.showCalendar19!==false:k==='leave'?u.showLeave19!==false:k==='driver'?driver:u.on.includes(k);
 function boot(existing){
 if(ownerId||new URLSearchParams(launch).has('driverDay'))return false;
 try{
 const status=localStorage.getItem(key);
 if(status==='done'||status==='later'||(existing&&(status!=='pending'||state.rows.length||state.look.ui)))return false;
 localStorage.setItem(key,'pending')
 }catch{if(existing)return false}
 first=true;
 Promise.resolve(window.Intro13?.ready).then(()=>open(true));return true
 }
 function open(auto){
 selected032=false;frames=structuredClone(state.look.frames032||{});first=auto;step=0;alerts=null;confirmed=null;driver=!!state.look.driver15?.on;original=JSON.stringify(ui3());u=JSON.parse(original);
 const f=state.look.fx32||default32;initial=art=f.theme<0?(state.look.art||0):f.theme+26;
 skip.textContent=first?T('Skonfiguruj później|Set up later|Налаштувати пізніше'):T('Anuluj|Cancel|Скасувати');
 d.returnValue='';draw();d.showModal();title.focus()
 }
 function remember(value){try{localStorage.setItem(key,value);if(first)localStorage.setItem(seenKey,'ok')}catch{}}
 function cancel(){if(busy)return;if(first)remember('later');d.close('cancel')}
 d.oncancel=e=>{e.preventDefault();cancel()};
 d.onclose=()=>{if(d.returnValue!=='cancel'){remember('done');if(confirmed)finish22(confirmed)}first=false;sample.replaceChildren()};
 function commit(){
 if(busy)return;
 if(original!==JSON.stringify(ui3())){alert(T('Układ zmienił się na innym urządzeniu. Otwórz kreator ponownie.|Layout changed on another device. Reopen setup.|Макет змінився на іншому пристрої. Відкрийте майстер знову.'));return}
 const l={...state.look,ui:u,frames032:frames};
 if(driver!==!!l.driver15?.on){
 const id='v'+Date.now();
 l.driver15=l.driver15?{...l.driver15,on:driver}:{on:true,active:id,logs:{},cars:[{id,name:T('Mój pojazd|My vehicle|Мій автомобіль'),rates:{km:0,job:0,base:0,pct:0}}]}
 }
 if(selected032||art!==initial||first&&!l.fx32){
 l.pattern=Fit032.pattern(art);
 l.fx32={...default32,...l.fx32,paper:"auto",theme:art<26?-1:art-26};
 if(art<26)l.art=art;else l.color=themes[art-26][1]
 }
 confirmed=selection22();if(!confirmed)return;
 save({look:l},d)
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
 if(a===alerts&&step===3&&d.open){choices.replaceChildren();show22(a);next.disabled=false}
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
 label.append(clock);box.append(label,week);choices.append(box);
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
 const changed=a.dirty||!!a.pending||(!driver&&state.look.driver15?.on&&!!Object.keys(a.p.driver||{}).length);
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
 if(sub&&sub.options?.applicationServerKey&&enc31(sub.options.applicationServerKey)!==data.key){await register31(sub,null);await sub.unsubscribe();sub=null}
 sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:dec31(data.key)});
 if(a.account!==ownerId)throw Error();
 await register31(sub,p)
 }else if(sub&&data.prefs){await register31(sub,null);await sub.unsubscribe()}
 clearPush22({key,raw});clearPush22(a.pending);R19.dismiss(!enabled)
 }catch{fail()}
 }

 function preview(){
 sample.replaceChildren();
 const hero=el('div','whero'),bg=el('div','wbg'),caption=el('div','wcaption',T('Podgląd · przykład|Preview · example|Приклад екрана'));
 bg.innerHTML=art<26?classicArt33(art):scene(art-26);
 if(art===9&&state.look.photo)bg.firstChild.style.backgroundImage='url("'+state.look.photo+'")';
 Fit032.apply(bg.firstElementChild,Fit032.canonical(art),frames);hero.append(bg,caption);
 const metrics=['minutes','count','tips'].filter(active);
 if(active('pay'))hero.append(el('strong','','1 280 zł'));
 if(metrics.length)hero.append(el('div','wmetrics',metrics.map(k=>({minutes:'40 h',count:T('5 dni|5 days|5 днів'),tips:names.tips+' 30 zł'})[k]).join('   ·   ')));
 if(!metrics.length&&!active('pay'))hero.append(el('strong','','Fajranto'));
 const list=el('div','wstrip');
 for(const k of [...u.order.flatMap(k=>k==='calendar'?['cal','driver','leave']:[k]),'stats','goals','math']){
 if(!active(k)||(['goal','hours'].includes(k)&&!active('goals')))continue;
 list.append(el('span','',k==='cal'?'▦ '+names.cal:k==='driver'?'🚚 '+names.driver:names[k]))
 }
 if(!list.children.length)list.append(el('span','','＋ '+$('add').textContent.trim()));
 sample.append(hero,list)
 }
 function group(s){choices.append(el('h3','',T(s)))}
 function toggle(k,text=names[k]){
 const row=el('label','wopt'),box=el('input');box.type='checkbox';box.id='w20_'+k;box.checked=active(k);
 box.onchange=()=>{
 const v=box.checked;
 if(k==='cal')u.showCalendar19=v;
 else if(k==='leave')u.showLeave19=v;
 else if(k==='driver')driver=v;

 else{u.on=u.on.filter(i=>i!==k);if(v)u.on.push(k)}
 if(k==='goals')for(const i of ['goal','hours'])$('w20_'+i).closest('label').hidden=!v;
 preview();
 const strip=sample.lastChild;if(v)for(const child of strip.children)if(child.textContent.endsWith(names[k]))strip.scrollLeft=child.offsetLeft-strip.offsetLeft
 };
 row.append(el('span','',text),box);choices.append(row);
 if(k==='goal'||k==='hours')row.hidden=!active('goals')
 }
 function draw(){
 counter.textContent='FAJRANTO   /   '+(step+1)+' '+T('z|of|з')+' 4';
 progress.replaceChildren(...[0,1,2,3].map(i=>el('i',i<=step?'won':'')));
 title.textContent=T(['Twój dzień pracy|Your workday|Ваш робочий день','Co jeszcze się przyda?|What else do you need?|Що ще знадобиться?','Wybierz motyw|Choose a theme|Виберіть тему','Powiadomienia|Notifications|Сповіщення'][step]);
 sample.hidden=step===3;next.disabled=false;if(step!==3)preview();choices.replaceChildren();
 if(!step){
 group('Organizacja dnia|Daily tools|Організація дня');toggle('cal');toggle('leave');toggle('driver');
 choices.append(el('p','',T('Pojazd i pensję ustawisz później w trybie kierowcy.|Set vehicle and salary later in driver mode.|Авто й зарплату можна вказати пізніше в режимі водія.')));
 group('Podsumowanie miesiąca|Monthly summary|Підсумок місяця');for(const k of ['pay','minutes','count','tips'])toggle(k)
 }else if(step===1){
 group('Zakładki|Tabs|Вкладки');for(const k of ['stats','math','goals'])toggle(k);
 group('Kafelki na ekranie głównym|Home cards|Картки головного екрана');for(const k of ['goal','hours','latest','forecast','average','payday','delta','chart'])toggle(k)
 }else if(step===2){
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
 addGroup(T('Nagrody|Rewards|Нагороди'),order33.filter(n=>n>=63&&n<=75));
 pick.value=art;pick.onchange=()=>pickArt(+pick.value);
 choices.append(pick,fit);

 let section='';
 for(const i of new Set([0,...(initial>=63&&initial<=75?[initial]:[]),...[initial,18,26,50].filter(n=>n>=18&&n<=21||n===26||n>=50&&n<63),...[initial,27,38,42,76,97,112].filter(n=>G31.active(n)||n===initial&&n>0&&n<18)])){
 const current=i===0?'':i>=63&&i<=75?T('Nagrody|Rewards|Нагороди'):i>=18&&i<=21||i===26||i>=50&&i<=62?'Fajranto':T('Galeria|Gallery|Галерея');
 if(current!==section){grid.append(el('h3','group21',current));section=current}
 if(i!==initial&&B01.locked(i))continue;
 const b=button33(titles33[i],()=>pickArt(i),'wart'+i);
 b.setAttribute('aria-pressed',String(art===i));grid.append(b)
 }
 choices.append(grid);
 choices.append(el('p','',T('Więcej motywów i kreator znajdziesz w „Wygląd i dane”.|More themes and this wizard are in Appearance and data.|Інші теми й майстер доступні в розділі «Вигляд і дані».')))
 }else{notifications22()}
 back.hidden=!step;next.textContent=step===3?T('Zapisz ustawienia|Save settings|Зберегти налаштування'):T('Dalej  →|Next  →|Далі  →');
 choices.scrollTop=0;if(d.open)title.focus()
 }
 return {boot,get starting(){return first===true}}
})();
