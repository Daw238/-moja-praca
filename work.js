'use strict';
window.Work30=(()=>{
const P=Payroll,T=s=>loc312(...s.split('|')),M=()=>selected.slice(0,7),day=()=>iso(new Date()),empty=()=>P.blank(T('Moja praca|My job|Моя робота')),work=()=>state.look.work30||empty(),on=k=>!work().hidden.includes(k);
const el=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const btn=(text,action,id,cls='')=>{const b=button33(text,action,id);b.className=cls;return b};
const titles={payPlan:'Harmonogram wypłat|Payment schedule|Графік виплат',payRules:'Reguły wynagrodzenia|Pay rules|Правила оплати',payScenario:'Symulacje wynagrodzenia|Pay scenarios|Симуляції оплати',audit:'Inteligentna weryfikacja|Data review|Розумна перевірка',finance:'Finanse Pro|Finance Pro|Фінанси Pro',smartplan:'Smart Grafik|Smart Schedule|Smart Grafik',centre:'Centrum Pracy|Work Centre|Центр роботи',scan:'Smart Scan|Smart Scan|Smart Scan',engine:'Czas pracy i urlopy|Working time & leave|Робочий час і відпустки',shift:'Dodaj godziny|Log hours|Записати години',bonus:'Premia lub dodatek|Bonus or allowance|Премія або доплата',minus:'Potrącenie|Deduction|Утримання',advance:'Zaliczka|Advance|Аванс',plan:'Grafik|Schedule|Графік',paid:'Zapisana wypłata|Recorded pay received|Записана виплата',piece:'Zlecenia|Jobs|Замовлення',sales:'Prowizja|Commission|Комісія',correct:'Korekta netto|Net adjustment|Корекція нетто',absence:'Nieobecność|Absence|Відсутність',driver:'Wpis kierowcy|Driver entry|Запис водія',report:'Rozliczenie|Pay statement|Розрахунок',config:'Moja praca|My work|Моя робота',history:'Historia wypłat|Pay history|Історія виплат',tax:'Netto ↔ brutto|Net ↔ gross|Нетто ↔ брутто',pdf:'Raport PDF|PDF report|Звіт PDF',rules:'Stawki i umowa|Rates and contract|Ставки й договір',jobs:'Miejsca pracy|Workplaces|Місця роботи',list:'Wpisy finansowe|Pay entries|Фінансові записи',features:'Widoczne funkcje|Visible features|Видимі функції'};
const icon={payPlan:'▦',payRules:'⚙',payScenario:'⇄',audit:'✓',finance:'≋',smartplan:'▦',centre:'⌂',scan:'▣',shift:'◷',bonus:'＋',minus:'−',advance:'↙',plan:'▦',paid:'✓',piece:'№',sales:'%',correct:'±',absence:'☀',driver:'↗',report:'≡',config:'⚙',history:'↺',tax:'⇄',pdf:'↓',rules:'zł',jobs:'⌂',list:'☷',features:'◉'};
const leaveName121=t=>typeof leaveLabels121!=='undefined'&&leaveLabels121[t]?loc312(...leaveLabels121[t]):T('Urlop|Leave|Відпустка');
const name=k=>T(titles[k]),modes={hour:T('Godzinowa|Hourly|Погодинна'),fixed:T('Pensja miesięczna|Monthly salary|Місячна зарплата'),day:T('Dniówka|Daily rate|Денна ставка'),piece:T('Za zlecenie|Per job|За замовлення'),sales:T('Podstawa + prowizja|Base + commission|Ставка + комісія')};
const types={bonus:['Uznaniowa|Discretionary|Заохочення','Frekwencja|Attendance|Відвідуваність','Wyniki|Performance|Результати','Dodatek nocny|Night premium|Нічні','Święto|Holiday|Святкові','Nadgodziny|Overtime|Понаднормові','Prowizja|Commission|Комісія','Inny dodatek|Other allowance|Інша доплата'],minus:['Ubezpieczenie|Insurance|Страхування','Pakiet medyczny|Healthcare|Медичний пакет','Karta sportowa|Sport pass|Спорт','PPK','Inne|Other|Інше']};
const titleOf=x=>types[x.kind]?.[x.type]?T(types[x.kind][x.type]):name(x.kind);
const dlg=el('dialog');dlg.id='work30';dlg.setAttribute('aria-labelledby','heading30');document.body.append(dlg);
const head=el('div','wh30'),h=el('b'),body=el('div','wb30'),prev=btn('‹',()=>parentView?.(),'prev30'),exit=btn('×',()=>{if(dlg.classList.contains('smartCentre116'))closeSmart125();else dlg.close()},'exit30');
h.id='heading30';prev.setAttribute('aria-label',T('Wstecz|Back|Назад'));exit.setAttribute('aria-label',T('Zamknij|Close|Закрити'));const lumiExpand125=btn('⤢',()=>{const full=dlg.classList.toggle('lumiFull125');lumiExpand125.textContent=full?'⤡':'⤢';lumiExpand125.setAttribute('aria-pressed',String(full))},undefined,'lumiExpand125');lumiExpand125.setAttribute('aria-label',T('Powiększ lub zmniejsz Lumi|Expand or shrink Lumi|Розгорнути або згорнути Lumi'));head.append(prev,h,lumiExpand125,exit);dlg.append(head,body);
let parentView,rev,cache,source,record210=null;
let original219=null;
function capture219(){
 return JSON.stringify([...body.querySelectorAll('input[id^=p30],select[id^=p30],input[type=checkbox]')].map(e=>[e.id,e.type==='checkbox'?e.checked:e.value]))
}
function leave219(e){
 if(!dlg.open||masked||!original219||capture219()===original219||document.body.classList.contains('guarded'))return;
 if(!confirm(T('Odrzucić niezapisane zmiany?|Discard unsaved changes?|Відхилити незбережені зміни?'))){e.preventDefault();e.stopImmediatePropagation()}
}
for(const button of [prev,exit])button.addEventListener('click',leave219,true);
dlg.addEventListener('cancel',leave219,true);
dlg.addEventListener('close',()=>{if(!dlg.open)original219=null});
const book=()=>{const l=state.look,inputs=[l.work30,state.rows,l.driver15,l.l4105,l.marks32];if(!source||inputs.some((v,i)=>v!==source[i])){source=inputs;cache=P.book(work(),state.rows,l.driver15,l.l4105,l.marks32)}return cache};
let leaveSource121,leaveSchedule121,leaveBalances121;
function balance121(w,y,today){if(leaveSource121!==state){leaveSource121=state;leaveSchedule121=Leave120.schedule(w);leaveBalances121=new Map()}const key=y+'|'+today;if(!leaveBalances121.has(key))leaveBalances121.set(key,Leave121.balance(state.look,w,y,today,leaveSchedule121));return leaveBalances121.get(key)}
let vacationSource119,vacationCounts119;
const summary=(k=M())=>{const z=book().get(k);if(typeof Leave119!=='undefined'){if(vacationSource119!==state){vacationSource119=state;vacationCounts119=new Map();for(const [d,v] of Object.entries(state.look.marks32||{}))if(v===2){const m=d.slice(0,7);vacationCounts119.set(m,(vacationCounts119.get(m)||0)+1)}}z.vacation119=vacationCounts119.get(k)||0}return z};
// Neighbouring month preview: use the already indexed actual days, without computing payroll.
function calendarDays660(k){
 const planned=on('plan')?new Set(P.planMonth(work(),k).days):new Set();if(on('plan')&&typeof SmartScan126!=='undefined')for(const p of SmartScan126.relevant(work(),state.rows,state.look.marks32))if(p.kind==='start'&&p.day.startsWith(k))planned.add(p.day);return {worked:new Set((book().partsByMonth.get(k)||[]).map(p=>p.d)),planned}
}
let forecastSource649,forecastMonth649,forecastCache649;
let forecastDay167;
function forecast(){const k=M(),today=day(),now=new Date(),minute=now.getHours()*60+now.getMinutes(),stamp=today+'|'+minute;if(forecastSource649!==state||forecastMonth649!==k||forecastDay167!==stamp){const w=work();forecastCache649=w.plans.length?P.forecast(w,state.rows,state.look.driver15,k,state.look.marks32,state.look.l4105,today,minute):summary(k);forecastSource649=state;forecastMonth649=k;forecastDay167=stamp}return forecastCache649}
let planSource648,month648,planCache648;
function monthPlan(){
 const k=M();
 if(planSource648!==state||month648!==k){
 planCache648=P.planMonth(work(),k);planSource648=state;month648=k
 }
 return planCache648
}
function screen(key,parent=null){
 original219=null; record210=null; delete head.dataset.changed210;
 head.querySelector('.menu205')?.remove();
 smartStopTyping118();dlg.classList.remove('smartCentre116','lumiFull125','lumiClosing125','quickGrid127','quick60');
 if(!dlg.open){rev=state.rev;dlg.showModal()}
 h.textContent=name(key);parentView=parent;prev.hidden=!parent;body.replaceChildren();body.scrollTop=0;
 if(typeof smartVisit134==='function')smartVisit134(key)
}
function bullet(k,text,fn,sub='',id='',target=body){
 const b=btn('',fn,id,'entry30');b.append(el('i','',icon[k]||'•'));const col=el('span','',text);
 if(sub)col.append(el('small','',sub));b.append(col,el('b','','›'));target.append(b);return b
}
const group=t=>body.append(el('h3','',T(t))),note=t=>body.append(el('p','',T(t)));
function pair(k,v,cls='',target=body){const r=el('div','line30 '+cls);r.append(el('span','',k),el('b','',v));target.append(r)}
function toggle(label,value,fn,id){
 const l=el('label','check30',label),i=el('input');i.type='checkbox';i.checked=!!value;i.onchange=()=>fn(i.checked);if(id)i.id=id;l.append(i);body.append(l);return i
}
function field(key,label,val,kind='text'){
 const l=el('label','field30',T(label)),i=el(typeof kind==='object'?'select':'input');i.id='p30'+key;
 if(typeof kind==='object'){for(const [v,t] of Object.entries(kind))i.add(new Option(t,v))}
 else{if(kind==='cash'){i.inputMode='decimal';i.type='text'}else i.type=kind;i.maxLength=160;if(kind==='date'||kind==='month'){i.min=kind==='date'?'1900-01-01':'1900-01';i.max=kind==='date'?'2099-12-31':'2099-12'}}
 i.value=val??'';l.append(i);body.append(l);if(['date','month','time'].includes(kind))window.DateRoll667?.attach(i,['until','until167','salaryFrom168'].includes(key));return i
}
function num(i,max=999999999,mult=100){
 const s=i.value.trim().replace(',','.'),v=Math.round(+s*mult);
 if(!(mult===1?/^\d+$/:/^\d+([.]\d{1,2})?$/).test(s)||!integer(v,max)){const details=i.closest('details');if(details)details.open=true;i.focus();throw Error(T('Sprawdź wartość pola.|Check the value.|Перевірте значення.'))}
 return v
}
const check=(v)=>{if(!v)throw Error(T('Sprawdź daty, kwoty i zakres godzin.|Check dates, amounts and hours.|Перевірте дати, суми й години.'))};
function action(text,fn,id='submit30',cls='primary'){
 const b=btn(T(text),()=>{try{fn()}catch(e){alert(e.message)}},id,cls);body.append(b);return b
}
function persist(w,patch={},d=selected,mode=''){
 if(rev!==state.rev)throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
 save({...patch,look:{...state.look,...patch.look,work30:w}},dlg,d,mode)
}
function update(bucket,idx,x,d=selected){
 const w=structuredClone(work());
 if(idx<0)w[bucket].push(x);else if(!x)w[bucket].splice(idx,1);else w[bucket][idx]=x;
 persist(w,{},d)
}
function remove(bucket,idx){
 if(idx>=0)action('Usuń wpis|Delete entry|Видалити запис',()=>{if(confirm(T('Usunąć ten wpis wraz z jego powtórzeniami?|Delete this entry and its repetitions?|Видалити запис і повтори?')))update(bucket,idx,null)},'delete30','danger30')
}
function nav(fn){
 const line=el('div','month30');
 const jump=n=>{const d=date(M()+'-01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){selected=iso(d);render();fn()}};
 const left=btn('‹',()=>jump(-1),'minusMonth30'),right=btn('›',()=>jump(1),'plusMonth30');
 left.setAttribute('aria-label',T('Poprzedni miesiąc|Previous month|Попередній місяць'));
 right.setAttribute('aria-label',T('Następny miesiąc|Next month|Наступний місяць'));
 left.disabled=M()==='1900-01';right.disabled=M()==='2099-12';
 line.append(left,el('b','',monthLabel(M())),right);body.append(line)
}
const choose=(k,cb,sub='')=>bullet(k,name(k),()=>cb(),sub,'go30'+k);
const workIcons63={
 jobs:'M3 7h18v13H3z M9 7V4h6v3 M3 12h18 M12 11v3',
 rules:'M5 3h10l4 4v14H5z M14 3v5h5 M9 12h6 M9 16h4',
 plan:'M3 6h18v15H3z M7 3v5 M17 3v5 M3 11h18 M7 16h3',
 report:'M4 5h16v16H4z M8 3v4 M16 3v4 M8 11h8 M8 16l2 2 5-5',
 list:'M4 7h16v13H4z M4 7V5l13-2v4 M20 12h-6v4h6',
 history:'M3 5v5h5 M3 10a9 9 0 1 1 2 8 M12 7v5l4 2',
 tax:'M4 7h16l-4-4 M20 17H4l4 4',
 features:'M3 7h4m4 0h10 M3 17h10m4 0h4 M7 5h4v4H7z M13 15h4v4h-4z'
};
// Shared existing destinations used by Work settings and quick-menu search.
function workRoutes165(back=home){
 const out=[],add=(k,cb)=>out.push({k,cb});
 if(typeof WorkCentre130!=='undefined')add('centre',()=>centre130(back));
 add('jobs',()=>jobs(back));
 if(typeof WorkEngine123!=='undefined')add('engine',()=>engineHome123(back));
 if(on('plan')&&typeof SmartSchedule131!=='undefined')add('smartplan',()=>smartSchedule131(back));
 if(typeof SmartScan126!=='undefined')add('scan',()=>scanHome126(back));
 if(typeof DataAudit133!=='undefined')add('audit',()=>audit133(back));
 if(typeof Finance132!=='undefined')add('finance',()=>finance132(back));
 add('rules',()=>rules(-1,back));
 add('payPlan',()=>payPlan168(back));add('payRules',()=>payRules170(back));add('payScenario',()=>scenario171(back));add('list',()=>entries(back));
 return out
}
function featureContext178(w=work(),d=selected,driver=!!state.look.driver15?.on){
 if(masked)return P.features178(P.blank(''),d);
 const k=d.slice(0,7),marks=Object.entries(state.look.marks32||{}).filter(([date])=>date.startsWith(k)).map(([,v])=>v),goal=state.look.goals?.[k];
 return P.features178(w,d,{driver,leave:marks.includes(2),sick:marks.includes(3),goals:!!(goal?.pay||goal?.n)})
}
// Settings uses the same guarded work routes, with the original settings dialog underneath.
function openSettings180(k){
 if(!['rules','payPlan','payRules','engine','features','smart'].includes(k))return;
 if(k==='smart'){smartSettings661(()=>dlg.close());return}
 guard(()=>{
  if(k==='features'){Desk40.edit('quick');return}
  workRoutes165(()=>dlg.close()).find(x=>x.k===k)?.cb()
 })
}
function payContext176(target=body){
 const ctx=P.experience176(work(),selected),line=el('div','payContext176');
 line.dataset.model=ctx.mode;
 const desc=!ctx.active?T('Warunki wygasły|Terms expired|Умови завершилися'):modes[ctx.mode]+(ctx.gross?T(' · brutto| · gross| · брутто'):'');
 line.append(el('b','',work().name),el('small','',dateLabel(selected)+' · '+desc));target.append(line);return ctx
}
// Rebuild the parent from current data. Remember its position and focus only
// in this dialog, without saving searches or old nodes between visits.
body.addEventListener('click',e=>record210?.(e),true);
dlg.addEventListener('close',()=>{if(!dlg.open){record210=parentView=null;dlg.classList.remove('quick60','quickGrid127')}});
function return210(draw){
 let y=0,id='';
 const origin=smartScope117();
 record210=e=>{
  const b=e.target.closest('button');
  if(!b||!body.contains(b))return;
  y=body.scrollTop;id=b.id;
 };
 return ()=>{
  if(!dlg.open||masked||smartBlocked116()||origin!==smartScope117())return;
  draw();
  const target=id&&document.getElementById(id);
  if(target&&body.contains(target)&&!target.hidden)target.focus({preventScroll:true});
  body.scrollTop=y
 }
}
function dayPicker210(draw){
 const line=el('div','day210'),scope=smartScope117();
 const change=(d,id)=>{
  if(!line.isConnected||!dlg.open||masked||smartBlocked116()||scope!==smartScope117()||!validDate(d))return;
  selected=d;render();draw();
  const b=$(id);(!b||b.disabled?$('day210Label'):b)?.focus({preventScroll:true})
 };
 const step=n=>{
  const v=move(selected,n),id=n<0?'day210Prev':'day210Next',label=T(n<0?'Poprzedni dzień|Previous day|Попередній день':'Następny dzień|Next day|Наступний день');
  const b=btn(n<0?'‹':'›',()=>change(v,id),id);
  b.setAttribute('aria-label',label);b.title=label;b.disabled=!validDate(v);return b
 };
 const now=day(),label=el('div','quickContext127'),jump=btn(T('Dzisiaj|Today|Сьогодні'),()=>change(day(),'day210Label'),'day210Today');
 label.id='day210Label';label.tabIndex=-1;label.setAttribute('aria-live','polite');
 const title=el('small','',work().name);title.title=work().name;
 label.append(title,el('strong','',dateLabel(selected)));
 jump.hidden=now===selected;line.append(step(-1),label,jump,step(1));body.append(line)
}
// Swipe only the title bar; never steal calendar drags, text selection or the
// native edge gesture. Ignore extra pointers and cancel interrupted gestures.
function swipe210(zone,allowed,back){
 let drag=null;
 const cancel=()=>{drag=null};
 zone.addEventListener('pointerdown',e=>{
  cancel();
  if(!e.isPrimary||e.button!==0||e.clientX<18||e.target.closest('button,input,select,textarea,a,[role=button]')||!allowed())return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,at:performance.now()};
  try{zone.setPointerCapture(e.pointerId)}catch{}
 });
 zone.addEventListener('pointermove',e=>{if(drag&&(drag.id!==e.pointerId||Math.abs(e.clientY-drag.y)>32||e.clientX<drag.x-12))cancel()});
 zone.addEventListener('pointercancel',cancel);zone.addEventListener('lostpointercapture',cancel);
 zone.addEventListener('pointerup',e=>{
  const g=drag;cancel();
  if(!g||g.id!==e.pointerId||performance.now()-g.at>850||e.clientX-g.x<64||Math.abs(e.clientY-g.y)>30||!allowed())return;
  back()
 })
}
body.addEventListener('input',e=>{if((e.isTrusted||e.target.classList.contains('dateRollNative667'))&&e.target.type!=='search')head.dataset.changed210='yes'});
swipe210(head,()=>dlg.open&&!prev.hidden&&!masked&&!smartBlocked116()&&!dlg.classList.contains('smartCentre116')&&window.Modal616?.top()===dlg,()=>{
 if(original219!==null||!head.dataset.changed210||confirm(T('Wrócić bez zapisywania zmian?|Go back without saving changes?|Повернутися без збереження змін?')))prev.click()
});
const prefsBar210=$('prefs').querySelector(':scope > .row');
swipe210(prefsBar210,()=>window.Modal616?.top()===$('prefs')&&!!$('settingsBack197')&&!$('settingsBack197').hidden&&!smartBlocked116(),()=>$('settingsBack197').click());

function home(parent=null){
 screen('config',typeof parent==='function'?parent:null);const back210=return210(()=>home(parent));const routes=new Map(workRoutes165(back210).map(x=>[x.k,x.cb]));
 const ctx=payContext176();
 let box;
 function section(title){
  group(title);box=el('div','workGroup63');body.append(box)
 }
 function row(k,fn,description){
  const button=choose(k,fn,description),i=button.firstChild;
  if(workIcons63[k]){i.setAttribute('aria-hidden','true');i.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+workIcons63[k]+'"/></svg>';}
  box.append(button)
 }
 section('Wynagrodzenie i wypłaty|Pay and payments|Зарплата й виплати');
 row('rules',()=>rules(-1,back210),ctx.active?modes[ctx.mode]:T('Ustaw nowe warunki|Set new terms|Встановіть нові умови'));
 if(routes.has('finance'))row('finance',routes.get('finance'),T('Wpływy, prognoza i porównania|Receipts, forecast and comparisons|Надходження, прогноз і порівняння'));
 row('report',()=>report(back210),monthLabel(M())+' · '+T('sprawdź wypłatę|check your pay|перевірте виплату'));
 row('list',()=>entries(back210),T('Wpisy i dodatki dopasowane do pracy|Entries and extras matched to work|Записи й доплати за роботою'));
 section('Warunki i narzędzia|Terms and tools|Умови й інструменти');
 const tools=[['payPlan',T('Terminy wypłaty|Payment deadlines|Дати виплат')],['payRules',T('Premie i prowizje|Bonuses and commissions|Премії й комісії')],['payScenario',T('Porównaj warianty bez zapisu|Compare scenarios without saving|Порівняйте варіанти без запису')]];
 const priority178=featureContext178().tools;tools.sort((a,b)=>priority178.indexOf(a[0])-priority178.indexOf(b[0]));
 for(const [k,desc] of tools)row(k,routes.get(k),desc);
 if(on('history'))row('history',()=>history(back210),T('Wypłaty z kolejnych miesięcy|Pay by month|Виплати за місяцями'));
 if(on('tax'))row('tax',()=>calculator(back210),T('Kalkulator wynagrodzenia|Pay calculator|Калькулятор зарплати'));
 if(routes.has('audit'))row('audit',routes.get('audit'),T('Sprawdź dane i możliwe niezgodności|Review data and possible discrepancies|Перевірте дані та можливі розбіжності'));
 section('Zatrudnienie|Employment|Зайнятість');
 row('jobs',routes.get('jobs'),work().name);
 if(routes.has('centre'))row('centre',routes.get('centre'),T('Godziny, grafik, rozliczenie i sprawy do sprawdzenia|Hours, schedule, pay and review items|Години, графік, зарплата і справи'));
 if(routes.has('engine'))box.append(choose('engine',routes.get('engine'),T('Automatyczny podgląd|Automatic overview|Автоматичний огляд')));
 if(on('plan')){row('plan',()=>plan(back210),T('Zaplanowane zmiany|Planned shifts|Заплановані зміни'));if(routes.has('smartplan'))box.append(choose('smartplan',routes.get('smartplan'),T('Propozycje przyszłych zmian|Suggested future shifts|Пропозиції майбутніх змін')))}
 if(routes.has('scan'))box.append(choose('scan',routes.get('scan'),T('Grafik ze zdjęcia|Schedule from photo|Графік з фото')));
 section('Ustawienia|Settings|Налаштування');
 row('features',()=>{dlg.close();Desk40.edit('quick')},T('Polecane i własne skróty, bez zmiany danych|Recommended and custom shortcuts, without changing records|Рекомендовані й власні ярлики, без зміни даних'));
 const smart=btn(T('Fajranto Smart: '+(ui3().smart654===false?'wyłączone|Fajranto Smart: off|Fajranto Smart: вимкнено':'włączone|Fajranto Smart: on|Fajranto Smart: увімкнено'))+' ›',()=>smartSettings661(back210),'smartSetting654');
 box.append(smart)
}
let centreSource130,centreCache130=new Map(),centreProjection130;
function centreModel130(k=M(),now=new Date()){
 const w=work(),today=iso(now),minute=now.getHours()*60+now.getMinutes(),stamp=today+'|'+minute+'|'+k;
 if(centreSource130!==state){centreSource130=state;centreCache130=new Map();centreProjection130=null}
 if(centreCache130.has(stamp))return centreCache130.get(stamp);
 if(centreCache130.size>8)centreCache130.clear();
 const z=summary(k),marks=state.look.marks32||{},pending=SmartScan126.relevant(w,state.rows,marks),pl=k===M()?monthPlan():P.planMonth(w,k),plans=on('plan')?pl.plans:[],at=WorkCentre130.base(today)+minute;
 const projection=P.planProjection(plans),partialOK=d=>!!Leave121.partial?.(w,d)&&!z.pieces.some(p=>p.d===d&&Leave121.overlaps(w,p));
 const daily=WorkCentre130.daily(k,plans,z.pieces,marks,pending,state.rows,at,projection,partialOK);
 if(!centreProjection130)centreProjection130=P.planProjection(w.plans,state.rows);
 const next=WorkCentre130.next(on('plan')?w.plans:[],state.rows,marks,pending,at,centreProjection130.blocked);
 const pred=on('plan')&&plans.length?(k===M()?forecast():P.forecast(w,state.rows,state.look.driver15,k,marks,state.look.l4105)):null;
 const t=engineTime123(k),leave=balance121(w,k.slice(0,4),today),comp=engineComp124(k).filter(x=>!x.validLink&&(!P.term(w,x.day)||P.term(w,x.day).contract==='job')),term=P.term(w,k+'-01');
 const model={k,today,z,daily,next,pred,t,leave,comp,term,profiles:1+(w.others||[]).length,missingL4:!!(z.l4?.pending||z.l4?.blocked||Object.entries(marks).filter(([d,m])=>d.startsWith(k)&&m===3).length>(z.l4?.days||0)),missingLeave:!!(z.absence172?.overlap||z.absence172?.mixedDeduction||z.absence172?.leave.missing||z.vacation?.pending||z.vacation?.blocked||leave.unknown)};
 centreCache130.set(stamp,model);return model
}
let centreReviewSource130,centreReviewKey130,centreReviewCache130;
function centreReview130(k,today,minute){
 const key=k+'|'+today;if(centreReviewSource130===state&&centreReviewKey130===key)return centreReviewCache130;
 const w=work(),marks=state.look.marks32||{},plans=P.planMonth(w,k).plans.filter(p=>p.day<move(today,-2)),pending=SmartScan126.relevant(w,state.rows,marks);
 if(!plans.length){centreReviewSource130=state;centreReviewKey130=key;return centreReviewCache130=null}
 const daily=WorkCentre130.daily(k,plans,book().partsByMonth.get(k)||[],marks,pending,state.rows,WorkCentre130.base(today)+minute,P.planProjection(plans));
 centreReviewSource130=state;centreReviewKey130=key;return centreReviewCache130=daily.missing[0]||null
}
function centreDay130(d,back){
 if(masked)return;selected=d;render();dayMenu();parentView=back;prev.hidden=false
}
function centre130(parent=home){
 if(masked)return guard(()=>{});
 screen('centre',typeof parent==='function'?parent:home);rev=state.rev;nav(()=>centre130(parent));
 const m=centreModel130(),{z,daily,next,pred,t,leave,comp}=m,w=work(),snapshot=state;const openDay=d=>{if(snapshot!==state)return centre130();centreDay130(d,centre130)};
 const box=el('div','workGroup63');body.append(box);
 bullet('jobs',w.name,jobs,T('Aktywne miejsce pracy|Active workplace|Активне місце роботи')+' · '+m.profiles,'centreJobs130',box);
 if(next){const when=dateLabel(next.day)+' · '+clock(next.a)+(next.b===null?' → ?':' – '+clock(next.b)+(next.b<next.a?' (+1)':''));
  bullet('plan',T('Najbliższa lub trwająca zmiana|Next or current shift|Наступна або поточна зміна'),()=>next.source==='scan'?scanHome126(centre130):openDay(next.day),when,'centreNext130',box)}
 group('Wynagrodzenie|Pay|Зарплата');
 pair(T('Zapisane netto bez napiwków|Recorded net excluding tips|Записане нетто без чайових'),(z.estimated?'≈ ':'')+money(z.net),'strong30');
 if(z.tips)pair(T('Napiwki|Tips|Чайові'),money(z.tips));
 if(pred)pair(T('Prognoza z całego zapisanego grafiku|Forecast from full saved schedule|Прогноз за всім збереженим графіком'),'≈ '+money(pred.net));
 if(pred)note('Prognoza uwzględnia niepotwierdzone plany, także zaległe, ale nie godziny bez końca. Nie jest wypłatą otrzymaną.|Forecast includes unconfirmed plans, including past ones, but not starts without an end. It is not pay received.|Прогноз включає непідтверджені плани, навіть минулі, але не зміни без кінця. Це не отримана виплата.');
 pair(T('Otrzymana wypłata|Pay received|Отримана виплата'),money(z.paid));
 pair(T('Saldo przelewu|Transfer balance|Залишок переказу'),(z.estimated?'≈ ':'')+money(z.balance));
 if(z.l4?.days)pair(T('W tym L4|Includes sick leave|У тому числі лікарняні'),(z.l4.estimated?'≈ ':'')+money(z.l4.net||0));
 if(z.vacation?.days)pair(T('W tym wynagrodzenie urlopowe|Includes leave pay|У тому числі оплата відпустки'),(z.vacation.estimated?'≈ ':'')+money(z.vacation.net||0));
 if(on('report'))choose('report',()=>report(centre130));
 if(typeof Finance132!=='undefined')choose('finance',()=>finance132(centre130));
 if(active3('goals')){const g=P.goalGuide652(w,m.k,state.look.goals?.[m.k],z,pred||z,state.rate,m.today);if(g.pay)pair(T('Cel finansowy|Pay goal|Фінансова ціль'),(z.estimated?'≈ ':'')+g.pay.actualPct+'%');if(g.hours)pair(T('Cel godzinowy|Hours goal|Ціль годин'),g.hours.actualPct+'%');}
 group('Czas pracy i grafik|Working time and schedule|Робочий час і графік');
 pair(T('Zapisana praca|Logged work|Записана робота'),duration(z.minutes));
 if(on('plan'))pair(T('Grafik (przed korektami nieobecności)|Schedule (before absence adjustments)|Графік (до корекції відсутностей)'),duration(daily.planned));
 if(!m.term||m.term.contract==='job'){pair(T('Wymiar orientacyjny|Estimated norm|Орієнтовна норма'),duration(t.nominal));if(t.configured&&!t.unknown&&!t.collision)pair(T('Różnica do wymiaru (nie rozliczenie nadgodzin)|Difference to norm (not overtime settlement)|Різниця до норми (не розрахунок понаднормових)'),(t.excess?'+':'−')+duration(t.excess||t.remaining))}
 pair(T('Nadgodziny wg ustawień płacowych|Overtime per pay settings|Понаднормові за налаштуваннями'),duration(z.ot));
 pair(T('Godziny nocne wg ustawień płacowych|Night hours per pay settings|Нічні за налаштуваннями'),duration(z.night));
 choose('engine',engineHome123);
 group('Sprawy do sprawdzenia|Items to review|Справи для перевірки');
 if(typeof DataAudit133!=='undefined')choose('audit',()=>audit133(centre130));
 if(m.missingL4)bullet('absence',T('L4 do sprawdzenia|Sick leave to review|Лікарняний до перевірки'),()=>{dlg.close();window.L4105?.openReview115?.(m.k)});
 if(m.missingLeave)bullet('absence',T('Urlop do sprawdzenia|Leave to review|Відпустка до перевірки'),()=>vacationReview120(centre130));
 if(daily.scan.length)bullet('scan',T('Smart Scan · do uzupełnienia|Smart Scan · to complete|Smart Scan · доповнити'),()=>scanHome126(centre130),String(daily.scan.length));
 for(const d of daily.issues.filter(d=>d.issues.some(x=>x!=='scan')))bullet('plan',dateLabel(d.day),()=>openDay(d.day),d.issues.map(x=>T(({absence:'Kolizja z nieobecnością|Absence overlap|Перетин відсутності',missing:'Brak zapisu po planie|No log after planned shift|Немає запису після плану',compare:'Różnica plan / zapis|Plan / logged difference|Різниця план / запис',scan:'Smart Scan'})[x])).join(' · '));
 if(comp.length)bullet('engine',T('Rekompensata za pracę · do sprawdzenia|Work compensation · to review|Компенсація за роботу · перевірити'),()=>enginePeriod124(),String(comp.length));
 if(!daily.issues.length&&!daily.scan.length&&!m.missingL4&&!m.missingLeave&&!comp.length)note('Brak wykrytych spraw w tym miesiącu.|No detected review items this month.|Не виявлено справ за цей місяць.');
 reportDetails670(T('Porównaj dni z grafikiem|Compare days with schedule|Порівняти дні з графіком'),target=>{if(!daily.days.length)target.append(el('p','',T('Brak wpisów.|No entries.|Немає записів.')));for(const d of daily.days){const status=d.mark===3?'L4':d.mark===2?T('Urlop|Leave|Відпустка'):d.mark===1?T('Wolne|Day off|Вихідний'):'';bullet('plan',dateLabel(d.day)+(status?' · '+status:''),()=>openDay(d.day),T('Praca|Work|Робота')+' '+duration(d.actual)+(on('plan')?' · '+T('Grafik|Plan|Графік')+' '+duration(d.planned):''),undefined,target)}});
 group('Urlopy i nieobecności|Leave and absences|Відпустки та відсутності');
 pair(T('Pozostała pula wg kalendarza|Remaining calendar quota|Залишок за календарем'),leave.hourly?(leave.left<0?'−':'')+duration(Math.abs(leave.left)):String(leave.left)+' '+T('dni|days|днів'));
 if(leave.unknown)note('Saldo niepełne: brakuje godzin.|Incomplete balance: missing hours.|Неповний залишок: бракує годин.');
 choose('absence',()=>{dlg.close();openMark(true)});
 group('Skróty|Shortcuts|Ярлики');if(on('plan')){choose('plan',()=>plan(centre130));if(typeof SmartSchedule131!=='undefined')choose('smartplan',()=>smartSchedule131(centre130))}choose('scan',()=>scanHome126(centre130));choose('rules',rules);choose('jobs',jobs);
}

let engineSource123,engineIndex123,engineTimes123;
function engineTime123(k=M()){
 if(engineSource123!==state){engineSource123=state;engineIndex123=Leave120.schedule(work());engineTimes123=new Map()}
 if(!engineTimes123.has(k))engineTimes123.set(k,WorkEngine123.time(k,work(),state.look,book().partsByMonth.get(k)||[],engineIndex123));
 return engineTimes123.get(k)
}
let engineCompSource124,engineCompCache124;
function engineComp124(k){if(engineCompSource124!==state){engineCompSource124=state;engineCompCache124=new Map()}if(!engineCompCache124.has(k))engineCompCache124.set(k,WorkEngine124.compensation(work(),state.look,state.rows.flatMap(parts),WorkEngine124.period(work(),k),day()));return engineCompCache124.get(k)}
function engineHome123(parent=home){
 screen('engine',typeof parent==='function'?parent:home);nav(()=>engineHome123(parent));
 const w=work(),c=WorkEngine123.config(w),k=M(),y=k.slice(0,4),t=engineTime123(k),b=balance121(w,y,day()),term=P.term(w,k+'-01');
 note('Automatyczny podgląd danych. Szacunki nie zmieniają zapisanych wypłat ani sald.|Automatic overview. Estimates do not change saved payments or balances.|Автоматичний огляд. Оцінки не змінюють збережені виплати чи залишки.');
 group('Czas pracy|Working time|Робочий час');
 pair(T('Zapisana praca|Logged work|Записана робота'),duration(t.actual));
 pair(T('Grafik bez oznaczonych nieobecności|Schedule excluding marked absences|Графік без позначених відсутностей'),duration(t.planned));
 if(!term||term.contract==='job'){
 pair(c?T('Wymiar orientacyjny|Estimated norm|Орієнтовна норма'):T('Wymiar orientacyjny · pełny etat 8 h|Estimated norm · full time 8 h|Орієнтовна норма · повна ставка 8 год'),duration(t.nominal));
 pair(T('Znane godziny nieobecności|Known absence hours|Відомі години відсутності'),duration(t.absence));
 if(!t.unknown&&!t.collision){pair(T('Wymiar po nieobecnościach|Norm after absences|Норма після відсутностей'),duration(t.adjusted));pair(T('Różnica do wymiaru|Difference to norm|Різниця до норми'),(t.excess?'+':'−')+duration(t.excess||t.remaining));}
 if(t.unknown)pair(T('Nieobecności bez godzin|Absences without hours|Відсутності без годин'),String(t.unknown));
 note('Różnica względem normy nie jest rozliczeniem nadgodzin. Potrzebny jest pełny okres rozliczeniowy i rzeczywisty harmonogram.|Difference from norm is not overtime pay. Full settlement period and actual schedule are required.|Різниця до норми не є розрахунком понаднормових. Потрібен повний розрахунковий період та фактичний графік.');
 }
 if(t.holidayWork.length)pair(T('Praca w niedziele lub święta — sprawdź rekompensatę|Sunday or holiday work — review compensation|Робота у неділі чи свята — перевірте компенсацію'),String(t.holidayWork.length));
 if(t.collision)note('Wpisy pracy pokrywają się z nieobecnością. Sprawdź kalendarz; niczego nie usuwam.|Work overlaps absences. Review the calendar; nothing is deleted.|Робота збігається з відсутністю. Перевірте календар; нічого не видаляється.');
 group('Urlopy|Leave|Відпустки');
 pair(T('Pozostało według kalendarza|Remaining in calendar|Залишок за календарем'),b.hourly?(b.left<0?'−':'')+duration(Math.abs(b.left)):String(b.left)+' '+T('dni|days|днів'));
 const interrupted=(w.leaveInterrupted123||[]).filter(x=>x.day.startsWith(y));if(interrupted.length){pair(T('Urlopy przerwane przez L4 — wpisy w historii|Leave interrupted by sick leave — history entries|Відпустки перервані лікарняним — записи історії'),String(interrupted.length));action('Historia przerwanych urlopów|Interrupted leave history|Історія перерваних відпусток',()=>{screen('engine',engineHome123);for(const x of interrupted.slice().reverse()){pair(dateLabel(x.day)+' · '+leaveName121(x.type),x.minutes?duration(x.minutes):'—');if(x.entry)pair(T('Poprzednie rozliczenie (wycofane)|Previous settlement (withdrawn)|Попередній розрахунок (скасовано)'),leaveFormat122(x.entry))}},'engineHistory123','secondary')}
 if(b.unknown)note('Saldo niepełne: brakuje godzin.|Incomplete balance: missing hours.|Неповний залишок: бракує годин.');
 if(b.hourly&&!b.unknown&&b.left>0){const next=[...engineIndex123].filter(([d,v])=>d>=day()&&d.startsWith(y)&&!state.look.marks32?.[d]&&!v.ambiguous).sort((a,b)=>a[0].localeCompare(b[0]))[0];if(next&&b.left<next[1].minutes)note('Pozostała pula jest krótsza od najbliższej zmiany. Użyj opcji Urlop na część zmiany, aby sprawdzić i potwierdzić podział.|Remaining quota is shorter than the next shift. Use Partial shift leave to review and confirm the split.|Залишок менший за найближчу зміну. Скористайтеся частковою відпусткою, щоб перевірити й підтвердити поділ.')}
 if(c&&(!term||term.contract==='job')){
 const p=typeof WorkEngine124!=='undefined'?WorkEngine124.entitlement(w,y,day()):WorkEngine123.entitlement(c,y,day());if(p&&p.minutes!==null){pair(T('Propozycja puli bieżącej|Suggested current quota|Пропозиція поточної квоти'),duration(p.minutes));if(p.first)note('Pierwszy rok zatrudnienia — szacunek narastający po pełnych miesiącach.|First employment year — estimate accrues after full months.|Перший рік роботи — оцінка після повних місяців.');if(!b.hourly||b.base!==p.minutes)action('Ustaw proponowaną pulę|Apply proposed quota|Встановити запропоновану квоту',()=>{
 check(!b.unknown&&(!b.carry||b.hourly));if(!confirm(T('Potwierdzasz pulę bieżącą? Zaległości i wcześniejsze wpisy godzinowe zostają. Sprawdź wymiar z kadrami.|Confirm current quota? Carryover and prior entries remain. Verify with HR.|Підтверджуєте поточну квоту? Залишок і попередні записи збережено. Перевірте з кадрами.')))return;
 const next=structuredClone(w),q=Leave121.cfg(next);next.leave121={...q,years:{...q.years,[y]:{base:p.minutes,carry:b.hourly?b.carry:0}}};check(!Leave121.balance(state.look,next,y,day(),Leave120.schedule(next)).unknown);persist(next)
 },'engineApply123','secondary')}
 for(const l of typeof WorkEngine124!=='undefined'?WorkEngine124.limits(w,b):WorkEngine123.limits(c,b))if(l.max!==null)pair(leaveName121(l.type),(l.mode==='days'?String(l.used)+' / '+l.max:duration(l.used)+' / '+duration(l.max))+(l.unknown?' · ?':l.used>l.max?' · ⚠':''));
 }
 if(typeof WorkEngine124!=='undefined'){
  const ledger=WorkEngine124.carry(w,y,b);if(ledger)for(const x of ledger)pair(T('Zaległy urlop z |Carryover from |Залишок за ')+x.year,duration(x.remaining));
  if(c){const q=WorkEngine124.entitlement(w,y,day());if(q?.review)note('Pierwszy rok z różnym etatem: potwierdź wymiar z kadrami.|First employment year with changing FTE: verify quota with HR.|Перший рік зі зміною ставки: перевірте квоту з кадрами.')}
  action('Urlop na część zmiany|Partial shift leave|Відпустка на частину зміни',enginePartial124,'enginePartial124','secondary');
  action('Okres rozliczeniowy i rekompensaty|Settlement period and compensation|Розрахунковий період і компенсація',enginePeriod124,'enginePeriod124','secondary');
  action('Dane roczne i historia zatrudnienia|Annual data and employment history|Річні дані та історія роботи',engineAdvanced124,'engineAdvancedHome124','secondary');
 }
 action('Urlopy i nieobecności|Leave and absences|Відпустки та відсутності',()=>{dlg.close();openMark(true)},'engineLeave123','secondary');
 action('Rozliczenie miesiąca|Monthly settlement|Розрахунок місяця',()=>report(engineHome123),'enginePay123','secondary');
 if(!term||term.contract==='job'){action('Dane zatrudnienia (opcjonalne)|Employment data (optional)|Дані зайнятості (необов’язково)',engineSettings123,'engineSettings123','secondary');action('Ekwiwalent — kalkulator|Leave equivalent — calculator|Компенсація — калькулятор',engineEquivalent123,'engineEq123','secondary')}
}
function engineSettings123(){
 screen('engine',engineHome123);const w=work(),c=WorkEngine123.config(w),y=+M().slice(0,4),same=c?.limitYear===y,annual=typeof WorkEngine124!=='undefined'?WorkEngine124.yearly(w,String(y)):null;
 note('Tylko dane potwierdzone. Nie wymagamy pełnej historii zatrudnienia. Staż podaj jako łączną liczbę uznanych miesięcy na dzień zatrudnienia, bez nakładających się okresów.|Confirmed data only. Full employment history is not required. Enter recognised seniority in months at employment start, without overlapping periods.|Лише підтверджені дані. Повна історія не потрібна. Вкажіть визнаний стаж у місяцях на початок роботи, без перетинів.');
 const start=field('engineStart','Początek zatrudnienia|Employment start|Початок роботи',c?.start||'','date'),end=field('engineEnd','Koniec zatrudnienia (jeśli znany)|Employment end (if known)|Кінець роботи (якщо відомий)',c?.end||'','date');
 const fte=field('engineFte','Etat (%)|FTE (%)|Ставка (%)',c?c.fte/10:100,'cash'),norm=field('engineNorm','Dobowa norma pełnego etatu (min)|Full-time daily norm (min)|Денна норма повної ставки (хв)',c?.norm||480,'number'),seniority=field('engineSeniority','Uznany staż urlopowy przy zatrudnieniu (mies.)|Recognised leave seniority at start (months)|Визнаний стаж на початок (міс.)',c?.seniority??'','number');
 let first=c?.first||false;toggle(T('Pierwsza umowa o pracę w życiu|First employment contract|Перший трудовий договір'),first,v=>{first=v});
 const opts={unset:T('Nie ustalono|Not set|Не встановлено'),days:T('Dni|Days|Дні'),hours:T('Godziny|Hours|Години')};
 group('Jednostki limitów roku|Annual limit units|Одиниці річних лімітів');
 const force=field('engineForce','Siła wyższa|Force majeure|Форс-мажор',annual?.force??(same?c.force:'unset'),opts),child=field('engineChild','Opieka nad dzieckiem|Childcare|Догляд за дитиною',annual?.child??(same?c.child:'unset'),opts);
 const b=balance121(w,String(y),day());if(force.value!=='unset'&&(b.byType.force.days||annual?.forceUsed))force.disabled=true;if(child.value!=='unset'&&(b.byType.child.days||annual?.childUsed))child.disabled=true;
 note('Zmiany etatu i szczegółowe dane roczne ustaw w historii. Nietypowe normy i uprawnienia potwierdź z kadrami.|Set FTE changes and annual details in History. Verify unusual norms and entitlements with HR.|Зміни ставки та річні дані налаштуйте в історії. Особливі норми й права перевірте з кадрами.');
 action('Zapisz dane|Save data|Зберегти дані',()=>{const v={version:1,start:start.value,end:end.value,fte:Math.round(num(fte,10000)/10),norm:num(norm,480,1),seniority:num(seniority,1200,1),first,force:force.value,child:child.value,limitYear:y};check(WorkEngine123.valid(v));const next={...structuredClone(w),engine123:v};if(next.engine124?.years?.[y])next.engine124.years[y]={...next.engine124.years[y],force:v.force,child:v.child};persist(next)});
 if(typeof WorkEngine124!=='undefined')action('Historia etatu i stażu, limity roku|FTE and seniority history, annual limits|Історія стажу і ставки, річні ліміти',engineAdvanced124,'engineAdvanced124','secondary');
 if(c)action('Usuń opcjonalne dane|Remove optional data|Видалити необов’язкові дані',()=>{if(confirm(T('Usunąć tylko opcjonalne dane? Zapisane salda pozostają.|Remove optional data only? Saved balances remain.|Видалити лише необов’язкові дані? Залишки збережено.'))){const v=structuredClone(w);delete v.engine123;persist(v)}},'engineRemove123','danger30')
}
function engineEquivalent123(){
 screen('engine',engineHome123);const c=WorkEngine123.config(work()),y=+day().slice(0,4);
 note('Szacunek brutto wyłącznie na podstawie potwierdzonej podstawy. Nie dodaje wypłaty. Rok nabycia prawa do ekwiwalentu musi być właściwy.|Gross estimate from confirmed basis only. Does not add pay. Use the year of entitlement to the equivalent.|Оцінка брутто лише з підтвердженої бази. Не додає виплату. Оберіть рік виникнення права.');
 const yr=field('eqYear','Rok nabycia prawa|Entitlement year|Рік виникнення права',y,'number'),base=field('eqBase','Podstawa miesięczna brutto|Monthly gross basis|Місячна база брутто','','cash'),hours=field('eqHours','Niewykorzystany urlop (godziny)|Unused leave (hours)|Невикористана відпустка (години)','','cash'),fte=field('eqFte','Etat (%)|FTE (%)|Ставка (%)',c?c.fte/10:100,'cash'),norm=field('eqNorm','Dobowa norma (min)|Daily norm (min)|Денна норма (хв)',c?.norm||480,'number'),result=el('p');
 action('Oblicz szacunek|Calculate estimate|Розрахувати оцінку',()=>{const coef=WorkEngine123.coefficient(num(yr,2099,1));const v=WorkEngine123.equivalent(num(base),Math.round(num(hours,878400)/100*60),num(norm,480,1),Math.round(num(fte,10000)/10),coef);check(v!==null);result.textContent='≈ '+money(v)+' '+T('brutto|gross|брутто')+' · '+T('współczynnik|coefficient|коефіцієнт')+' '+coef});
 body.append(result)
}

function enginePartial124(){
 screen('engine',engineHome123);const w=work(),d=field('partialDate124','Dzień z grafiku|Scheduled day|День за графіком',selected,'date'),side=field('partialSide124','Urlop w zmianie|Leave within shift|Відпустка у зміні','start',{start:T('Początek|Start|Початок'),end:T('Koniec|End|Кінець')});
 note('Gdy potwierdzone saldo jest mniejsze od jednej zmiany, wyliczam pozostałe godziny urlopu. Tylko jedna jednoznaczna zmiana w dniu; praca i urlop nie mogą się pokrywać.|When confirmed balance is shorter than one shift, I calculate the remaining leave. One unambiguous shift in the day only; work and leave must not overlap.|Коли підтверджений залишок менший за зміну, розраховую решту відпустки. Лише одна однозначна зміна; робота й відпустка не можуть перетинатися.');
 const message=el('p'),saveButton=action('Zapisz urlop częściowy|Save partial leave|Зберегти часткову відпустку',()=>{const p=proposal();check(p);if(!confirm(T('Potwierdzasz podział zmiany? Grafik pozostanie zapisany, urlop i praca będą oddzielnie.|Confirm shift split? Schedule remains, leave and work stay separate.|Підтверджуєте поділ зміни? Графік залишиться, відпустка й робота окремо.')))return;persist(p.work,{look:{marks32:p.marks}},d.value)},'partialSave124');
 const removeButton=action('Usuń urlop częściowy|Remove partial leave|Видалити часткову відпустку',()=>{if(!Leave121.partial(w,d.value)||state.look.marks32?.[d.value]!==2)return;if(!confirm(T('Usunąć urlop i jego rozliczenie? Zapisana praca pozostanie.|Remove leave and its settlement? Logged work remains.|Видалити відпустку та її розрахунок? Робота залишиться.')))return;const marks={...state.look.marks32};delete marks[d.value];persist(Leave121.prune(Leave120.prune(w,marks),marks),{look:{marks32:marks}},d.value)},'partialRemove124','danger30');
 const proposal=()=>Leave121.partialProposal(state.look,w,d.value,state.rows,side.value);
 function refresh(){const old=Leave121.partial(w,d.value),p=proposal();saveButton.disabled=!p;removeButton.hidden=!old;message.textContent=old?T('Zapisany urlop: |Saved leave: |Збережена відпустка: ')+clock(old.a)+'–'+clock(old.b):p?T('Propozycja urlopu: |Suggested leave: |Пропозиція відпустки: ')+clock(p.a)+'–'+clock(p.b)+' · '+duration(p.minutes):T('Brak warunków do podziału: sprawdź saldo godzinowe, grafik i kolizje.|Cannot split: check hourly quota, schedule and overlaps.|Поділ неможливий: перевірте залишок, графік і перетини.')}
 body.insertBefore(message,saveButton);d.onchange=side.onchange=refresh;refresh()
}
function engineAdvanced124(){
 screen('engine',engineHome123);const w=work(),c=WorkEngine124.config(w),y=M().slice(0,4),basic=w.engine123;
 if(!basic){note('Najpierw opcjonalnie ustaw podstawowe dane zatrudnienia.|Set optional basic employment data first.|Спершу встановіть необов’язкові основні дані роботи.');action('Dane zatrudnienia|Employment data|Дані роботи',engineSettings123);return}
 const draft=()=>structuredClone(c),write=v=>{check(WorkEngine124.valid(v));persist({...structuredClone(w),engine124:v})},yearData=()=>({...WorkEngine124.yearly(w,y),carry:{...WorkEngine124.yearly(w,y).carry}});
 group('Zmiany etatu|FTE changes|Зміни ставки');
 note('Dodaj potwierdzone zmiany od początku miesiąca. Zmiany w środku miesiąca wymagają korekty puli z kadr.|Add confirmed changes from the first of a month. Mid-month changes require HR quota correction.|Додавайте підтверджені зміни з початку місяця. Зміни всередині місяця потребують корекції квоти.');
 for(const [i,s] of c.segments.entries())bullet('rules',dateLabel(s.start)+' · '+s.fte/10+'%',()=>{if(confirm(T('Usunąć zmianę etatu? Zapisane saldo pozostanie.|Remove FTE change? Saved balance remains.|Видалити зміну ставки? Залишок збережеться.'))){const v=draft();v.segments.splice(i,1);write(v)}},T('Dotknij, aby usunąć|Tap to remove|Натисніть для видалення'));
 const from=field('fteFrom124','Miesiąc zmiany etatu|FTE change month|Місяць зміни ставки',M(),'month'),fte=field('fte124','Nowy etat (%)|New FTE (%)|Нова ставка (%)',basic.fte/10,'cash');
 action('Dodaj zmianę etatu|Add FTE change|Додати зміну ставки',()=>{const v=draft(),start=from.value+'-01';check(start>basic.start);const s={start,fte:Math.round(num(fte,10000)/10)};if(v.segments.some(x=>x.start===start)&&!confirm(T('Zastąpić zmianę z tego miesiąca?|Replace this month’s change?|Замінити зміну цього місяця?')))return;v.segments=v.segments.filter(x=>x.start!==start).concat(s).sort((a,b)=>a.start.localeCompare(b.start));write(v)},'fteSave124','secondary');
 group('Staż urlopowy|Leave seniority|Стаж відпустки');
 note('Wpisz tylko udokumentowane okresy. Pokrywające się okresy pracy są łączone, a nauka liczona jako najkorzystniejszy wariant. Wynik w miesiącach jest orientacyjny i wymaga potwierdzenia.|Enter documented periods only. Overlapping work is merged; education uses the most favourable option. Months are approximate and must be confirmed.|Вказуйте лише підтверджені періоди. Перетини роботи об’єднуються; навчання враховується найвигіднішим варіантом. Місяці орієнтовні й потребують підтвердження.');
 const labels={work:T('Praca|Employment|Робота'),qualified:T('Inny uznany okres (np. zlecenie)|Other eligible period|Інший визнаний період'),education:T('Ukończona nauka|Completed education|Завершене навчання')};
 for(const [i,x] of c.history.entries())bullet('rules',labels[x.type]+' · '+dateLabel(x.start)+' – '+dateLabel(x.end),()=>{if(confirm(T('Usunąć okres?|Remove period?|Видалити період?'))){const v=draft();v.history.splice(i,1);write(v)}});
 const type=field('senType124','Rodzaj okresu|Period type|Вид періоду','work',labels),a=field('senFrom124','Od|From|Від','','date'),b=field('senTo124','Do|To|До','','date'),credit=field('senCredit124','Uznany okres nauki (mies.)|Recognised education (months)|Визнане навчання (міс.)',96,'number');const refresh=()=>credit.parentElement.hidden=type.value!=='education';type.onchange=refresh;refresh();
 action('Dodaj okres|Add period|Додати період',()=>{const v=draft();v.history.push({type:type.value,start:a.value,end:b.value,credit:type.value==='education'?num(credit,96,1):0});check(b.value<basic.start);write(v)},'senSave124','secondary');
 const sen=WorkEngine124.seniority(w);if(sen){pair(T('Propozycja stażu (mies.)|Suggested seniority (months)|Пропозиція стажу (міс.)'),String(sen.months));if(sen.months<=1200&&sen.months!==basic.seniority)action('Potwierdź i zastosuj staż|Confirm and apply seniority|Підтвердити стаж',()=>{if(confirm(T('Potwierdź uznany staż z dokumentów. Pula urlopu pozostanie do osobnego zatwierdzenia.|Confirm recognised seniority from documents. Leave quota still requires separate confirmation.|Підтвердьте стаж документами. Квота потребує окремого підтвердження.')))persist({...structuredClone(w),engine123:{...basic,seniority:sen.months}})},'senApply124','secondary')}
 group('Dane roku|Annual data|Річні дані');pair(T('Rok|Year|Рік'),y);
 const q=yearData(),bal=balance121(w,y,day()),extra=field('extra124','Potwierdzone dodatkowe godziny urlopu|Confirmed extra leave hours|Підтверджені додаткові години',q.extra/60,'cash'),prior=field('prior124','Potwierdzone pomniejszenie puli od poprzedniego pracodawcy (h)|Confirmed prior-employer quota reduction (h)|Підтверджене зменшення квоти (год)',q.prior/60,'cash');
 const modes={unset:T('Nie ustalono|Not set|Не встановлено'),days:T('Dni|Days|Дні'),hours:T('Godziny|Hours|Години')},force=field('force124','Siła wyższa — jednostka|Force majeure — unit|Форс-мажор — одиниця',q.force,modes),child=field('child124','Opieka nad dzieckiem — jednostka|Childcare — unit|Догляд за дитиною — одиниця',q.child,modes);
 if(q.force!=='unset'&&(bal.byType.force.days||q.forceUsed))force.disabled=true;if(q.child!=='unset'&&(bal.byType.child.days||q.childUsed))child.disabled=true;
 const fu=field('forceUsed124','Wykorzystanie poza tym profilem (dni lub minuty wg jednostki) — siła wyższa|Outside this profile (days or minutes per unit) — force majeure|Поза профілем (дні або хвилини) — форс-мажор',q.forceUsed,'number'),cu=field('childUsed124','Wspólne wykorzystanie poza profilem (dni lub minuty) — opieka|Shared use outside profile (days or minutes) — childcare|Спільне використання поза профілем (дні або хвилини) — догляд',q.childUsed,'number');
 action('Zapisz dane roku|Save annual data|Зберегти дані року',()=>{const v=draft(),r={...q,extra:Math.round(num(extra,878400)/100*60),prior:Math.round(num(prior,878400)/100*60),force:force.value,child:child.value,forceUsed:num(fu,1440,1),childUsed:num(cu,1440,1)};check((r.force!=='unset'||!r.forceUsed)&&(r.child!=='unset'||!r.childUsed));v.years[y]=r;write(v)},'yearSave124','secondary');
 group('Zaległości według lat|Carryover by year|Залишки за роками');
 note('Wpisz potwierdzone źródło zaległości. Sumę porównuję z zapisaną pulą. Najstarsze godziny schodzą pierwsze; nie usuwam ich po 30 września.|Enter confirmed carryover sources. Total is compared with saved quota. Oldest hours are used first; no automatic expiry on 30 September.|Вкажіть підтверджені джерела залишку. Суму порівнюю зі збереженою квотою. Найстаріші години списуються першими; не видаляю їх 30 вересня.');
 for(const [a,n] of Object.entries(q.carry).sort())pair(a,duration(n));
 const suggested=WorkEngine124.carryProposal(state.look,w,y,Leave120.schedule(w));if(suggested&&Object.keys(suggested).length&&JSON.stringify(suggested)!==JSON.stringify(q.carry))action('Podpowiedz źródła z poprzedniego roku|Suggest prior-year sources|Запропонувати джерела минулого року',()=>{if(confirm(T('Zapisać pokazane źródła na podstawie poprzedniego roku? Sama pula zaległości nie zmieni się.|Save suggested sources from the prior year? The carryover quota itself will not change.|Зберегти запропоновані джерела минулого року? Сама квота не зміниться.'))){const v=draft();v.years[y]={...yearData(),carry:suggested};write(v)}},'carrySuggest124','secondary');
 
 const sy=field('carrySource124','Rok źródłowy|Source year|Рік джерела',+y-1,'number'),sh=field('carryHours124','Godziny źródłowe (0 = usuń)|Source hours (0 = remove)|Години джерела (0 = видалити)',0,'cash');
 action('Zapisz źródło zaległości|Save carryover source|Зберегти джерело залишку',()=>{const v=draft(),r=yearData(),a=String(num(sy,2099,1)),n=Math.round(num(sh,878400)/100*60);check(+a<+y);if(n)r.carry[a]=n;else delete r.carry[a];v.years[y]=r;write(v)},'carrySave124','secondary');
 const total=Object.values(q.carry).reduce((a,b)=>a+b,0);if(bal.hourly&&total!==bal.carry)pair(T('Suma źródeł / zapisana zaległość|Source total / saved carryover|Джерела / збережений залишок'),duration(total)+' / '+duration(bal.carry));
}
function enginePeriod124(focus=null){
 screen('engine',engineHome123);const w=work(),c=WorkEngine124.config(w),months=WorkEngine124.period(w,M()),t=months.map(engineTime123),sum=k=>t.reduce((n,x)=>n+x[k],0);
 note('Wynik jest podglądem okresu, nie automatycznym wyliczeniem dodatku. W5 oznacz tylko, gdy był to dzień wolny z pięciodniowego tygodnia, a rekompensatę potwierdź według rzeczywistych danych.|This is a period preview, not automatic overtime pay. Mark W5 only for a five-day-week rest day and confirm actual compensation.|Це огляд періоду, а не автоматичні надбавки. W5 позначайте лише для дня відпочинку п’ятиденного тижня, підтверджуйте фактичну компенсацію.');
 pair(T('Okres|Period|Період'),months[0]+' – '+months.at(-1));pair(T('Wymiar orientacyjny|Estimated norm|Орієнтовна норма'),duration(sum('nominal')));pair(T('Faktyczna praca|Actual work|Фактична робота'),duration(sum('actual')));pair(T('Znane nieobecności|Known absences|Відомі відсутності'),duration(sum('absence')));
 if(!sum('unknown')&&!sum('collision'))pair(T('Różnica po nieobecnościach|Difference after absences|Різниця після відсутностей'),(sum('actual')>=sum('adjusted')?'+':'−')+duration(Math.abs(sum('actual')-sum('adjusted'))));else note('Brak pełnych danych — nie wyznaczam nadgodzin.|Incomplete data — no overtime determination.|Неповні дані — не визначаю понаднормові.');
 const draft=()=>structuredClone(c),write=v=>{check(WorkEngine124.valid(v));persist({...structuredClone(w),engine124:v})};
 const p=field('periodLength124','Długość potwierdzonego okresu (mies.)|Confirmed period length (months)|Тривалість періоду (міс.)',c.period,'number'),offset=field('periodOffset124','Miesiąc początku cyklu (1–12)|Cycle start month (1–12)|Місяць початку циклу (1–12)',c.offset,'number');
 action('Zapisz okres|Save period|Зберегти період',()=>{const v=draft();v.period=num(p,12,1);v.offset=num(offset,12,1);write(v)},'periodSave124','secondary');
 const w5=field('w5Date124','Dzień W5 z zapisaną pracą|W5 rest day with logged work|День W5 із записаною роботою',selected,'date');
 action('Oznacz / usuń W5|Mark / remove W5|Позначити / видалити W5',()=>{const v=draft(),d=w5.value;check(v.w5.includes(d)||state.rows.some(r=>parts(r).some(p=>p.d===d)));v.w5=v.w5.includes(d)?v.w5.filter(x=>x!==d):v.w5.concat(d);write(v)},'w5Save124','secondary');
 const events=engineComp124(M());group('Rekompensaty do sprawdzenia|Compensation review|Перевірка компенсацій');
 for(const e of events){pair(dateLabel(e.day)+' · '+({sunday:T('Niedziela|Sunday|Неділя'),holiday:T('Święto|Holiday|Свято'),w5:'W5'})[e.kind],e.validLink?T('Wpisany dzień wolny|Rest day recorded|Вихідний записано'):T('Sprawdź do |Review by |Перевірте до ')+dateLabel(e.until));if(e.linked)pair(T('Wskazany dzień wolny|Linked rest day|Вказаний вихідний'),dateLabel(e.linked))}
 if(!events.length)note('Brak zapisanej pracy w tych dniach.|No logged work on these days.|Немає записаної роботи в ці дні.');
 const eFrom=field('compFrom124','Dzień pracy do rekompensaty|Worked day to compensate|Робочий день для компенсації',events.find(e=>e.day===focus)?.day||events[0]?.day||selected,'date'),eTo=field('compTo124','Rzeczywiście oddany dzień wolny|Actual compensatory rest day|Фактично наданий вихідний','','date');
 action('Zapisz rekompensatę|Save compensation|Зберегти компенсацію',()=>{const v=draft();check(events.some(e=>e.day===eFrom.value));check(eTo.value&&!state.rows.some(r=>parts(r).some(p=>p.d===eTo.value))&&![2,3].includes(state.look.marks32?.[eTo.value]));v.comp[eFrom.value]=eTo.value;check(WorkEngine124.valid(v));if(confirm(T('Potwierdzasz oddany dzień wolny? Nie naliczam dodatku ani nie zmieniam grafiku.|Confirm compensatory rest day? I do not add a supplement or change schedule.|Підтверджуєте вихідний? Не нараховую доплату й не змінюю графік.')))write(v)},'compSave124','secondary');
 action('Usuń wskazaną rekompensatę|Remove selected compensation|Видалити вибрану компенсацію',()=>{const v=draft();check(v.comp[eFrom.value]);delete v.comp[eFrom.value];write(v)},'compRemove124','secondary')
}

function features(){
 screen('features',home);const w=structuredClone(work());
 group('Menu Fajrant!|Quick menu|Швидке меню');
 for(const k of ['bonus','minus','advance','piece','sales','absence','driver','plan','paid','history','tax','pdf','report']){
 if(k==='history')group('Pozostałe skróty|More shortcuts|Інші ярлики');
 toggle(name(k),on(k),v=>{w.hidden=w.hidden.filter(x=>x!==k);if(!v)w.hidden.push(k)},'vis30'+k)
 }
 note('Ukrycie skrótu zachowuje wpisy i wyliczenia.|Hiding shortcuts keeps entries and totals.|Приховування зберігає записи й підсумки.');
 action('Zapisz|Save|Зберегти',()=>persist(w))
}
function quickOptions146(back=quick){
 const entries=[],tile=(k,cb)=>entries.push({k,cb}),close=fn=>()=>{if(dlg.open)dlg.close();fn()};
 tile('shift',close(()=>openEdit()));if(on('absence'))tile('absence',close(()=>openMark()));
 if(on('plan'))tile('plan',()=>plan(back));
 if(on('driver')&&state.look.driver15?.on)tile('driver',close(()=>Driver15.edit()));
 const ctx=P.experience176(work(),selected);
 for(const k of [...ctx.primary,...ctx.other])if(on(k))tile(k,()=>item(k,-1,back));
 if(on('report'))tile('report',()=>report(back));
 if(ui3().desk40){if(on('history'))tile('history',()=>history(back));if(on('tax'))tile('tax',()=>calculator(back));if(on('pdf'))tile('pdf',()=>pdf(summary()))}
 tile('config',()=>home(back));return entries
}
function quickOpen146(k){
 if(busy||exiting||document.body.classList.contains('guarded')||document.querySelector('dialog[open]'))return false;
 if(masked){if(k==='shift'){openEdit();return true}return false}
 const entry=quickOptions146().find(x=>x.k===k);if(!entry)return false;
 window.Interface146?.noteAction(k);entry.cb();return true
}
function quick(query=''){
 screen('shift');dlg.classList.add('quick60','quickGrid127');

 h.textContent=T('Dodaj wpis|Add entry|Додати запис');dayPicker210(()=>quick(search.value));
 if(typeof live212!=='undefined')live212.quick();
 const grid=el('div','quickTiles127');
 const paths={shift:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2',absence:'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M9 13l6 5 M15 13l-6 5',plan:workIcons63.plan,bonus:'M12 3v18 M3 12h18 M5 5l14 14 M19 5L5 19',minus:'M4 12h16',advance:'M3 7h18v13H3z M16 11h5v5h-5z M3 7l12-4',paid:'M3 5h18v14H3z M3 9h18 M7 15h4',driver:'M3 6h12v10H3z M15 9h4l2 4v3h-6 M6 18a2 2 0 1 0 0 .1 M18 18a2 2 0 1 0 0 .1',correct:'M4 16L16 4l4 4L8 20H4z',piece:'M4 4h16v16H4z M4 9h16 M9 4v16',sales:'M4 20L20 4 M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6',report:workIcons63.report,history:workIcons63.history,tax:workIcons63.tax,pdf:'M5 3h10l4 4v14H5z M12 10v7 M9 14l3 3 3-3',config:workIcons63.jobs};
 const tile=(k,cb,extra=false)=>{const b=btn('',()=>{if(b.hidden||b.disabled||busy||exiting||masked||document.body.classList.contains('guarded'))return;window.Interface146?.noteAction(k);cb()},'go30'+k,'quickTile127');b.dataset.kind=k;if(extra){b.dataset.searchOnly165='true';b.hidden=true}const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[k]||workIcons63[k]||workIcons63.features);svg.append(path);b.append(svg,el('span','',k==='smart'?'Fajranto Lumi':name(k)));grid.append(b)};
 const back=return210(()=>quick(search.value)),available=quickOptions146(back),entries=window.Interface146?.orderActions(available,()=>{
  if(masked||smartBlocked116()||typeof Automation135==='undefined'||ui3().smart654===false||smartPersonal117()?.context===false)return '';
  const m=smartModel654(new Date(),{all:true}),next=m?Automation135.shortcut(m.workflow?.next,selected,m.today):'';
  return available.some(e=>e.k===next)?next:featureContext178().focus.find(k=>available.some(e=>e.k===k))||''
 })||available;
 for(const {k,cb} of entries)tile(k,cb);
 for(const {k,cb} of workRoutes165(back))if(!entries.some(e=>e.k===k))tile(k,cb,true);
 if(!smartBlocked116())tile('smart',()=>openSmartCentre116('inbox'),true);
 const search=el('input','quickSearch146');search.id='quickSearch146';search.type='search';search.placeholder=T('Szukaj akcji…|Find an action…|Знайти дію…');search.setAttribute('aria-label',search.placeholder);
 const empty=el('p','quickEmpty146',T('Brak pasujących akcji.|No matching actions.|Немає відповідних дій.'));empty.hidden=true;
 function filter165(){search.value=search.value.slice(0,120);const q=search.value.trim();let count=0;for(const b of grid.children){b.hidden=!q?b.dataset.searchOnly165==='true':!(window.Interface146?.actionMatch165(q,b.dataset.kind,b.textContent)??b.textContent.toLowerCase().includes(q.toLowerCase()));if(!b.hidden)count++}empty.hidden=!!count}
 search.oninput=filter165;
 search.addEventListener('keydown',e=>{if(e.isComposing)return;if(e.key==='Escape'&&search.value){e.preventDefault();e.stopPropagation();search.value='';filter165()}else if(e.key==='Enter'&&search.value.trim()){const choices=[...grid.children].filter(b=>!b.hidden&&!b.disabled);if(choices.length===1){e.preventDefault();choices[0].click()}}});
 search.value=typeof query==='string'?query:'';body.append(search,empty,grid);filter165()
}
function jobs(parent=home){
 screen('jobs',typeof parent==='function'?parent:home);const w=structuredClone(work());
 const title=field('work','Aktywne miejsce pracy|Active workplace|Активне місце роботи',w.name);
 action('Zmień nazwę|Rename|Перейменувати',()=>{check(title.value.trim());const name=title.value.trim();check(!w.others.some(o=>o.w.name===name));w.scope167=P.scope167(w);w.name=name;persist(w)},'rename30','soft30');
 group('Przełącz miejsce pracy|Switch workplace|Змінити місце роботи');
 note('Każde miejsce ma własny kalendarz, godziny, dodatki i rozliczenia. Powiadomienia z chmury dotyczą aktywnego miejsca. Zdjęcia pojazdów pozostają lokalne.|Each workplace has its own calendar, hours, extras and pay. Cloud reminders use the active workplace. Photos stay local.|Кожне місце має окремі календар, години, доплати й розрахунки. Нагадування стосуються активного місця. Фото залишаються локально.');
 function swap(o,i){
 const old={w:{...w,others:[]},rows:state.rows,rate:state.rate,marks32:state.look.marks32||{},l4105:state.look.l4105,leave119:state.look.leave119,quota32:state.look.quota32??26,goals:state.look.goals||{},driver15:state.look.driver15};
 const others=w.others.filter((_,j)=>i!==j).concat(old);
 persist({...o.w,others},{rows:o.rows,rate:o.rate,look:{marks32:o.marks32||{},l4105:o.l4105,leave119:o.leave119,quota32:o.quota32??26,goals:o.goals||{},driver15:o.driver15}},selected,'restore')
 }
 w.others.forEach((o,i)=>bullet('jobs',o.w.name,()=>swap(o,i),o.rows.length+' × '+T('zmiana|shift|зміна')));
 const n=field('new','Nowe miejsce pracy|New workplace|Нове місце роботи','');
 action('Dodaj i przełącz|Add and switch|Додати й перейти',()=>{const v=n.value.trim();check(v&&v!==w.name&&!w.others.some(o=>o.w.name===v));swap({w:{...P.blank(v),scope167:'id167:'+crypto.randomUUID()},rows:[],rate:0},-1)})
 original219=capture219()
}
function taxFields(t){
 const contract=field('contract','Umowa|Contract|Договір',t.contract,{job:T('Umowa o pracę|Employment|Трудовий'),civil:T('Umowa zlecenie|Mandate|Доручення'),task:T('Umowa o dzieło|Specific work|Підряду')});
 const pit=field('pit','PIT-2 · zł / mies.|PIT-2 · PLN / month|PIT-2 · зл / міс.',t.pit,{0:'0',100:'100',150:'150',300:'300'});
 const opts={};
 for(const [k,s] of Object.entries({young:'Ulga do 26 lat|Under-26 relief|Пільга до 26 років',student:'Uczeń lub student do 26 lat|Student under 26|Студент до 26 років',sick:'Dobrowolne chorobowe|Optional sickness insurance|Добровільне страхування',ppk:'PPK · 2% + 1,5%|PPK · 2% + 1.5%|PPK · 2% + 1,5%'}))opts[k]=toggle(T(s),t[k],()=>{},'tax'+k);
 function redraw(){
 const c=contract.value;
 for(const k in opts)opts[k].parentElement.hidden=c==='task'||['student','sick'].includes(k)&&c!=='civil'||['ppk','sick'].includes(k)&&c==='civil'&&opts.student.checked
 }
 opts.student.onchange=contract.onchange=redraw;redraw();
 return ()=>({contract:contract.value,pit:+pit.value,...Object.fromEntries(Object.entries(opts).map(([k,b])=>[k,!b.parentElement.hidden&&b.checked]))})
}
function estimateLabel(k){
 const year=+k.slice(0,4),cap=P.capYear(year);
 return T('Szacunek|Estimate|Оцінка')+' '+year+' · ZUS '+cap+' · PIT 2026'
}
function disclaimer(k=M(),target=body){
 const note=t=>target.append(el('p','',T(t)));
 const year=+k.slice(0,4);
 target.append(el('p','',estimateLabel(k)+' · '+T('Roczny limit podstawy składek emerytalnych i rentowych|Annual pension contribution base limit|Річний ліміт бази пенсійних внесків')+' '+money(P.pensionCap(year))));
 if(year!==2026)note('Prognoza. Poza limitem składek stosujemy założenia z 2026 r.|Projection. Except for the contribution cap, assumptions are from 2026.|Прогноз. Крім ліміту внесків застосовано припущення 2026 року.');
 note('Szacunek dla jednej umowy. KUP 250 zł lub 20%, próg 120 tys. zł, ulga do 85 528 zł. Bez zbiegu umów, szczególnych kosztów, ryczałtu do 200 zł i rozliczenia rocznego. PPK pracodawcy liczone w tym samym miesiącu. Sprawdź z paskiem płac.|Polish estimate for one contract. Standard costs, same-month PPK. No concurrent contracts, special costs, small-contract flat tax or annual settlement. Check your payslip.|Оцінка для Польщі за одним договором. Стандартні витрати, PPK за цей місяць. Без суміщення, спеціальних витрат і річного перерахунку. Звірте з розрахунковим листом.')
}
function breakdown(y,target=body){
 for(const [k,s] of Object.entries({gross:'Brutto|Gross|Брутто',zus:'ZUS',health:'Zdrowotna|Health insurance|Медичне страхування',pit:'PIT',ppk:'PPK',net:'Netto|Net|Нетто'}))pair(T(s),money(y[k]),k==='net'?'strong30':'',target)
}
function calculator(parent){
 screen('tax',parent);
 body.append(btn(T('Symulacje wynagrodzenia|Pay scenarios|Симуляції оплати'),()=>scenario171(()=>calculator(parent)),'openScenario171','primary'));
 const amt=field('cash','Kwota miesięczna (zł)|Monthly amount (PLN)|Сума на місяць (зл)',6000,'cash');
 const year=field('year','Rok obliczeń|Calculation year|Рік розрахунку',M().slice(0,4),{2026:'2026',2027:'2027',[M().slice(0,4)]:M().slice(0,4)});
 const dir=field('dir','Przelicz|Convert|Перерахунок','gross',{gross:T('Brutto → netto|Gross → net|Брутто → нетто'),net:T('Netto → brutto|Net → gross|Нетто → брутто')});
 const read=taxFields(P.term(work(),selected)||P.defaults);
 const prior=field('prior','Dochód opodatkowany od stycznia przed tym miesiącem (zł)|Taxable income before this month (PLN)|Оподаткований дохід до цього місяця (зл)',0,'cash');
 const zusBase=field('zusBase','Podstawa składek emerytalnych od stycznia przed tym miesiącem (zł)|Prior pension contribution base (PLN)|База пенсійних внесків з початку року до цього місяця (зл)',0,'cash');
 const used=field('used','Wykorzystana ulga dla młodych (zł)|Youth relief already used (PLN)|Використана пільга (зл)',0,'cash');
 const info=el('div');body.append(info);
 function updateYear(){
 body.querySelectorAll('.line30').forEach(e=>e.remove());
 info.replaceChildren();disclaimer(year.value,info)
 }
 updateYear();
 year.onchange=()=>{prior.value=zusBase.value=used.value='0';updateYear()};
 function run(){body.querySelectorAll('.line30').forEach(e=>e.remove());const r=(dir.value==='gross'?P.tax:P.inverse)(num(amt),read(),{year:+year.value,base:Math.round(num(prior)/100),z:num(zusBase),free:num(used)});breakdown(r);body.scrollTop=body.scrollHeight}
 body.append(btn(T('Wczytaj zapisane podstawy od stycznia do poprzedniego miesiąca|Load recorded year-to-date bases before the month|Завантажити записані бази з початку року до місяця'),()=>{if(masked)return guard(()=>{});const z=summary(M()),p=z.prior;year.value=M().slice(0,4);prior.value=p.base;zusBase.value=p.z/100;used.value=p.free/100;updateYear();},'taxPrior171','soft30'));
 note('Wczytanie podstaw dotyczy aktywnego miejsca pracy i wybranego miesiąca w kalendarzu. Nie uwzględnia dochodów z innych umów lub miejsc pracy.|Loaded bases are for the active workplace and calendar month. Other jobs or contracts are not included.|Бази стосуються активного місця роботи та місяця календаря. Інші договори й місця роботи не враховані.');
 action('Oblicz szacunkowo|Estimate|Обчислити',run)
}
function scenario171(parent=home,period=M()){
 if(masked)return guard(()=>{});
 screen('tax',parent);h.textContent=T('Symulacje wynagrodzenia|Pay scenarios|Симуляції оплати');const snapshot=state,w=work();
 note('Testuj warianty bez zapisu. Kwoty netto nie obejmują napiwków. Zmiany dotyczą tylko symulacji aktywnego miejsca pracy.|Test scenarios without saving. Net amounts exclude tips. Changes apply only to the active workplace scenario.|Перевіряйте варіанти без збереження. Нетто без чайових. Зміни лише для сценарію активного місця роботи.');
 const month=field('scMonth171','Miesiąc rozliczenia|Pay month|Місяць розрахунку',period,'month');
 const base=field('scBase171','Punkt odniesienia|Baseline|База порівняння',on('plan')?'plan':'actual',{actual:T('Tylko zapisane dane|Recorded data only|Лише записані дані'),...(on('plan')?{plan:T('Zapisy i pozostały grafik|Records and remaining schedule|Записи та решта графіка')}: {})});
 const info=el('div');body.append(info);
 const rateOn=toggle(T('Zmień stawkę lub podstawę w całym miesiącu|Change rate or base for entire month|Змінити ставку або базу за весь місяць'),false,()=>draw(),'scRateOn171');
 const rate=field('scRate171','Próbna stawka / podstawa (zł)|Trial rate / base (PLN)|Пробна ставка / база (зл)',(P.term(w,period+'-01')?.rate??state.rate)/100,'cash');
 const shiftsOn=toggle(T('Dodaj hipotetyczne zmiany|Add hypothetical shifts|Додати гіпотетичні зміни'),false,()=>draw(),'scShiftsOn171');
 const count=field('scCount171','Liczba kolejnych dni (1–31)|Consecutive days (1–31)|Послідовні дні (1–31)',1,'number');
 const startDay=field('scDay171','Pierwszy dzień|First day|Перший день',period===day().slice(0,7)?day():period+'-01','date');
 const a=field('scStart171','Od godziny|From time|З години','09:00','time'),b=field('scEnd171','Do godziny|Until time|До години','17:00','time');
 const salesOn=toggle(T('Dodaj sprzedaż|Add sales|Додати продажі'),false,()=>draw(),'scSalesOn171');
 const sales=field('scSales171','Dodatkowy obrót (zł)|Additional turnover (PLN)|Додатковий оборот (зл)',0,'cash');
 const method=field('scMethod171','Prowizja|Commission|Комісія','manual',{manual:T('Próbna stawka %|Trial percentage|Пробний відсоток'),auto:T('Według reguł miesięcznych|Monthly rules|За місячними правилами')});
 const salesPct=field('scPct171','Prowizja (%)|Commission (%)|Комісія (%)',0,'cash');
 const salesGross=field('scSalesGross171','Prowizja jako|Commission as|Комісія як',0,{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')});
 const unitsOn=toggle(T('Dodaj jednostki lub zadania|Add units or tasks|Додати одиниці або завдання'),false,()=>draw(),'scUnitsOn171');
 const qty=field('scQty171','Liczba jednostek (do 3 miejsc po przecinku)|Units (up to 3 decimal places)|Кількість одиниць (до 3 знаків)',1,'cash');
 const price=field('scPrice171','Za jednostkę (zł)|Per unit (PLN)|За одиницю (зл)',0,'cash');
 const unitsGross=field('scUnitsGross171','Kwota za jednostkę|Unit amount|Сума за одиницю',0,{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')});
 const bonusOn=toggle(T('Dodaj próbną premię|Add a trial bonus|Додати пробну премію'),false,()=>draw(),'scBonusOn171');
 const bonus=field('scBonus171','Kwota premii (zł)|Bonus amount (PLN)|Сума премії (зл)',0,'cash');
 const bonusGross=field('scBonusGross171','Premia jako|Bonus as|Премія як',0,{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')});
 const result=el('div');result.id='scenarioResult171';result.setAttribute('aria-live','polite');body.append(result);
 function draw(reset=false){
  const k=month.value;if(reset&&validDate(k+'-01')){const t=P.term(w,k+'-01')||P.defaults,c=P.config170(w,k);rate.value=(P.term(w,k+'-01')?.rate??state.rate)/100;startDay.value=k===day().slice(0,7)?day():k+'-01';salesPct.value=t.pct/100;price.value=t.mode==='piece'?t.rate/100:0;salesGross.value=unitsGross.value=bonusGross.value=t.gross?'1':'0';method.value=c?.enabled&&(c.commission!=='none'||c.bonuses.some(x=>x.metric==='sales'))?'auto':'manual';}
  info.replaceChildren();if(validDate(k+'-01')){const t=P.term(w,k+'-01');pair(T('Model wynagrodzenia|Pay model|Модель оплати'),modes[t?.mode||'hour']+' · '+T(t?.gross?'Brutto|Gross|Брутто':'Netto|Net|Нетто'),'',info);if(P.config170(w,k)?.enabled)pair(T('Reguły prowizji i premii|Commission and bonus rules|Правила комісій і премій'),T('Aktywne|Active|Активні'),'',info)}
  const vis=(on,fields)=>fields.forEach(f=>f.parentElement.hidden=!on);vis(rateOn.checked,[rate]);vis(shiftsOn.checked,[count,startDay,a,b]);vis(salesOn.checked,[sales,method]);vis(salesOn.checked&&method.value==='manual',[salesPct,salesGross]);vis(unitsOn.checked,[qty,price,unitsGross]);vis(bonusOn.checked,[bonus,bonusGross]);result.replaceChildren();
 }
 month.onchange=()=>draw(true);for(const f of [base,rate,count,startDay,a,b,sales,method,salesPct,salesGross,qty,price,unitsGross,bonus,bonusGross]){f.addEventListener('change',()=>draw());f.addEventListener('input',()=>result.replaceChildren())}draw(true);
 const reasons={input:'Sprawdź miesiąc i dane.|Check month and inputs.|Перевірте місяць і дані.',shift:'Zmiany muszą mieścić się w wybranym miesiącu.|Shifts must fit within the selected month.|Зміни мають бути в межах місяця.',collision:'Hipotetyczna zmiana nachodzi na wpis lub uwzględniony grafik.|A hypothetical shift overlaps a record or included schedule.|Гіпотетична зміна перетинає запис або врахований графік.',absence:'Wybrany dzień obejmuje urlop lub L4.|Selected day includes leave or sick leave.|Вибраний день містить відпустку або лікарняний.',terms:'Brak aktywnych warunków w dniu zmiany.|No active terms on shift date.|Немає чинних умов на дату зміни.',rate:'Zmiana całej podstawy wymaga jednolitych warunków w miesiącu, bez niestandardowej pensji, nieobecności lub trybu kierowcy.|Full-month base change requires uniform terms without nonstandard salary, absences or driver mode.|Зміна бази за місяць потребує однакових умов без нестандартного окладу, відсутності чи режиму водія.',boundary:'Zmiana stawki przy zmianach przez granicę miesiąca wymaga osobnego sprawdzenia.|Rate changes across month boundaries need review.|Зміна ставки на межі місяців потребує перевірки.',rules:'Brak aktywnych reguł sprzedaży dla miesiąca.|No active sales rules for this month.|Немає активних правил продажів за місяць.',sales:'Sprawdź obrót oraz stawkę prowizji.|Review turnover and commission rate.|Перевірте оборот і ставку комісії.',units:'Sprawdź liczbę jednostek i cenę.|Review units and price.|Перевірте кількість одиниць і ціну.',bonus:'Sprawdź premię.|Review bonus.|Перевірте премію.'};
 const run=()=>{result.replaceChildren();if(snapshot!==state)throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
  const now=new Date(),k=month.value,o={includePlan:base.value==='plan',asOf:iso(now),minute:now.getHours()*60+now.getMinutes(),baseRate:state.rate,shifts:[]};
  if(rateOn.checked)o.rate=num(rate,P.term(w,k+'-01')?.mode==='hour'?9999999:999999999);
  if(shiftsOn.checked){const n=num(count,31,1),from=startDay.value;check(n>0&&validDate(from));const start=minutes(a.id),end=minutes(b.id);o.shifts=Array.from({length:n},(_,i)=>({day:move(from,i),a:start,b:end}))}
  if(salesOn.checked)o.sales={amount:num(sales),method:method.value,...(method.value==='manual'?{rate:num(salesPct,10000),gross:salesGross.value==='1'}:{})};
  if(unitsOn.checked){const raw=qty.value.trim().replace(',','.');check(/^\d+(\.\d{1,3})?$/.test(raw));o.units={qtyMilli:Math.round(Number(raw)*1000),price:num(price),gross:unitsGross.value==='1'}}
  if(bonusOn.checked)o.bonus={amount:num(bonus),gross:bonusGross.value==='1'};
  const r=P.scenario171(w,state.rows,state.look.driver15,k,state.look.marks32||{},state.look.l4105,o);
  if(!r.ok){result.append(el('p','',T(reasons[r.reason]||reasons.input)));return}
  const x=r.baseline,y=r.result,prefix=r.estimated||r.incomplete?'≈ ':'',amt=n=>prefix+money(n),delta=n=>(n>0?'+':'')+amt(n);
  result.append(el('h3','',T('Porównanie · netto bez napiwków|Comparison · net excluding tips|Порівняння · нетто без чайових')));
  pair(T('Punkt odniesienia|Baseline|База порівняння'),amt(x.net),'',result);pair(T('Wynagrodzenie w symulacji|Pay in scenario|Оплата у симуляції'),amt(y.net),'strong30',result);pair(T('Różnica netto|Net difference|Різниця нетто'),delta(r.delta),'',result);
  pair(T('Czas pracy: przed → po|Hours: before → after|Час: до → після'),duration(x.minutes)+' → '+duration(y.minutes),'',result);pair(T('Dni pracy: przed → po|Workdays: before → after|Робочі дні: до → після'),x.days.size+' → '+y.days.size,'',result);
  for(const [label,key] of [['Podstawa|Base|База','base'],['Zlecenia i prowizje|Jobs and commissions|Замовлення й комісії','commission'],['Premie|Bonuses|Премії','premium'],['Nadgodziny i nocne|Overtime and night premiums|Понаднормові й нічні','extra']])if(x[key]||y[key])pair(T(label),amt(x[key])+' → '+amt(y[key]),'',result);
  pair(T('Oczekiwana wypłata w wariancie|Expected pay in scenario|Очікувана виплата у сценарії'),amt(y.due),'',result);
  const goal=state.look.goals?.[k]?.pay;if(goal>0)pair(T('Cel finansowy w wariancie|Pay goal in scenario|Фінансова ціль у сценарії'),Math.floor(y.net*100/goal)+'% · '+(y.net>=goal?T('Osiągnięty|Reached|Досягнуто'):T('Brakuje|Remaining|Залишок')+' '+amt(goal-y.net)),'',result);
  if(r.incomplete)result.append(el('p','',T('Niepełne dane lub rozliczenie nieobecności — porównanie wymaga weryfikacji.|Incomplete data or absence settlement — review the comparison.|Неповні дані або розрахунок відсутності — перевірте порівняння.')));
  if(r.estimated)disclaimer(k,result);
  result.append(el('p','',T('Symulacja nie jest faktyczną wypłatą. Żaden wpis nie został dodany ani zmieniony.|Scenario is not actual pay. No records have been added or changed.|Симуляція не є фактичною виплатою. Записи не додано й не змінено.')));
 };
 action('Porównaj wariant|Compare scenario|Порівняти варіант',run,'runScenario171');body.append(result)
}
function units167(){return Object.fromEntries(Object.entries({job:'Zlecenie|Job|Замовлення',item:'Sztuka|Item|Штука',order:'Dostawa|Delivery|Доставка',km:'Kilometr|Kilometre|Кілометр',task:'Zadanie|Task|Завдання',project:'Projekt|Project|Проєкт',stage:'Etap|Milestone|Етап',manual:'Kwota ręczna|Manual amount|Ручна сума',time:'Tylko ewidencja czasu|Time tracking only|Лише облік часу'}).map(([k,v])=>[k,T(v)]))}
function payPlan168(parent=home){
 screen('finance',parent);const w=work(),k=M(),old=P.config168(w,k),back=()=>payPlan168(parent);
 h.textContent=T('Harmonogram wypłat|Payment schedule|Графік виплат');
 const from=field('payFrom168','Obowiązuje od miesiąca|Effective from month|Діє з місяця',k,'month');
 const mode=field('payMode168','Częstotliwość wypłat|Payment frequency|Частота виплат',old?.parts169?'custom':old?.mode||'legacy',{custom:T('Własne raty (2–6)|Custom instalments (2–6)|Власні частини (2–6)'),legacy:T('Miesięcznie (dotychczasowe)|Monthly (existing)|Щомісяця (попереднє)'),split:T('Dwie części|Two instalments|Дві частини'),weekly:T('Co tydzień|Weekly|Щотижня'),fortnight:T('Co dwa tygodnie|Every two weeks|Кожні два тижні')});
 const first=field('payFirst168','Termin pierwszej części · dzień miesiąca|First instalment · day of month|Перша частина · день місяця',old?.first||15,'number');
 const share=field('payShare168','Pierwsza część (%)|First instalment (%)|Перша частина (%)',old?.share||50,'number');
 const second=field('paySecond168','Termin drugiej części · dzień miesiąca|Second instalment · day of month|Друга частина · день місяця',old?.second||10,'number');
 const next=toggle(T('Druga część w następnym miesiącu|Second instalment next month|Друга частина наступного місяця'),old?.next??true,()=>{},'payNext168');
 const anchor=field('payAnchor168','Początek cyklu (data)|Start of cycle (date)|Початок циклу (дата)',old?.anchor||move(k+'-01',-((date(k+'-01').getDay()+6)%7)),'date');
 const delay=field('payDelay168','Dni po zakończeniu cyklu|Days after cycle end|Днів після кінця циклу',old?.delay??0,'number');
 const count169=field('payCount169','Liczba rat|Number of instalments|Кількість частин',old?.parts169?.length||3,{2:'2',3:'3',4:'4',5:'5',6:'6'});
 const parts169=Array.from({length:6},(_,i)=>{const a=old?.parts169?.[i];return [field('payDay169'+i,T('Rata|Instalment|Частина')+' '+(i+1)+' · '+T('dzień|day|день'),a?.day??[5,15,25,10,20,28][i],'number'),field('payMonth169'+i,'Miesiąc terminu|Deadline month|Місяць дати',a?.next??(i>=3?1:0),{0:T('Rozliczany|Settlement|Розрахунковий'),1:T('Następny|Next|Наступний')}),field('payPct169'+i,'Udział (%)|Share (%)|Частка (%)',a?.share??[30,30,40,10,10,10][i],'number')]});
 const read=()=>{const c={from:from.value,mode:mode.value};if(c.mode==='custom')return {...c,mode:'split',first:15,second:10,share:50,next:true,parts169:parts169.slice(0,+count169.value).map(([d,m,p])=>({day:+d.value,next:+m.value,share:+p.value}))};if(c.mode==='split')Object.assign(c,{first:Number(first.value),second:Number(second.value),share:Number(share.value),next:next.checked});else if(c.mode!=='legacy')Object.assign(c,{anchor:anchor.value,delay:Number(delay.value)});return c};
 const preview=el('div');body.append(preview);
 function draw(){const c=read(),split=c.mode==='split',cycle=['weekly','fortnight'].includes(c.mode);for(const f of [first,share,second,next])f.parentElement.hidden=!split||mode.value==='custom';count169.parentElement.hidden=mode.value!=='custom';parts169.forEach((g,i)=>g.forEach(f=>f.parentElement.hidden=mode.value!=='custom'||i>=+count169.value));for(const f of [anchor,delay])f.parentElement.hidden=!cycle;
 preview.replaceChildren();if(P.validPlan168([c])){for(const p of P.periods168(c.from,c))pair(dateLabel(p.due),split?p.share+'%':dateLabel(p.from)+' – '+dateLabel(p.to),'',preview)}else preview.textContent=T('Sprawdź daty i wartości.|Check dates and values.|Перевірте дати та значення.')}
 for(const f of [mode,from,first,share,second,next,anchor,delay,count169,...parts169.flat()])f.addEventListener('change',draw);draw();
 note('Harmonogram nie zmienia kwot ani zapisów wypłaty. Przy tygodniach kwota jest pokazywana tylko, gdy można przypisać ją do dat; cykl przekraczający miesiąc ma osobne części w obu miesiącach. Dwa terminy w tym samym miesiącu: pierwszy przed 28. dniem, drugi później.|Schedule does not change pay amounts or records. Weekly amounts appear only when attributable to dates; cycles crossing a month have separate parts in both months. For two deadlines in the same month: first before day 28, second later.|Графік не змінює суми чи записи виплат. Тижневі суми показуються лише за наявності дат; цикл через межу місяця має окремі частини. Дві дати в одному місяці: перша до 28-го, друга пізніше.');
 note('Własne raty: suma udziałów 100%, daty nie mogą się pokrywać także w lutym.|Custom instalments: shares must total 100%, dates must remain distinct in February.|Власні частини: сума 100%, дати не збігаються навіть у лютому.');
 action('Zapisz harmonogram|Save schedule|Зберегти графік',()=>{const c=read(),list=[...(w.payPlans168||[]).filter(x=>x.from!==c.from),c].sort((a,b)=>a.from.localeCompare(b.from));check(P.validPlan168(list));if(c.from<=day().slice(0,7)&&!confirm(T('Zmienić harmonogram od wybranego miesiąca? Dotychczasowe wpisy wypłat nie zostaną zmienione.|Change schedule from the selected month? Existing payment records will not change.|Змінити графік з обраного місяця? Записи виплат не зміняться.')))return;persist({...w,payPlans168:list},{},selected)});
 if(w.payPlans168?.length){group('Historia harmonogramów|Schedule history|Історія графіків');for(const c of [...w.payPlans168].sort((a,b)=>b.from.localeCompare(a.from)))bullet('finance',monthLabel(c.from),()=>{from.value=c.from;mode.value=c.parts169?'custom':c.mode;if(c.parts169){count169.value=c.parts169.length;c.parts169.forEach((p,i)=>{parts169[i][0].value=p.day;parts169[i][1].value=p.next;parts169[i][2].value=p.share})}first.value=c.first||15;second.value=c.second||10;share.value=c.share||50;next.checked=c.next??true;anchor.value=c.anchor||c.from+'-01';delay.value=c.delay??0;draw()},mode.options.length?[...mode.options].find(o=>o.value===(c.parts169?'custom':c.mode))?.textContent||'':'')}
}
function payRules170(parent=home){
 screen('finance',parent);const w=work(),k=M(),old=P.config170(w,k),label=(pl,en,ua)=>T(pl+'|'+en+'|'+ua);
 h.textContent=T('Reguły wynagrodzenia|Pay rules|Правила оплати');
 const from=field('rulesFrom170','Obowiązuje od miesiąca|Effective from month|Діє з місяця',k,'month');
 const enabled=field('rulesEnabled170','Reguły automatyczne|Automatic rules|Автоматичні правила',old?.enabled?'on':'off',{off:label('Wyłączone','Off','Вимкнено'),on:label('Włączone','On','Увімкнено')});
 const gross=field('rulesGross170','Kwoty naliczane jako|Calculated amounts|Нараховані суми',old?.gross?'1':'0',{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')});
 const commission=field('rulesCommission170','Model prowizyjny|Commission model|Модель комісії',old?.commission||'none',{none:label('Bez prowizji automatycznej','No automatic commission','Без автоматичної комісії'),progressive:label('Progresywny · od nadwyżki','Progressive · marginal','Прогресивний · понад поріг'),threshold:label('Progowy · od całości','Threshold · entire sales','Пороговий · усі продажі')});
 const tiers=field('rulesTierCount170','Liczba progów|Number of tiers|Кількість порогів',old?.tiers?.length||2,Object.fromEntries([1,2,3,4,5,6].map(n=>[n,String(n)])));
 const ts=Array.from({length:6},(_,i)=>[field('rulesThreshold170'+i,label('Próg sprzedaży','Sales threshold','Поріг продажів')+' '+(i+1)+' (zł)',(old?.tiers?.[i]?.threshold??i*100000)/100,'cash'),field('rulesRate170'+i,label('Prowizja','Commission','Комісія')+' '+(i+1)+' (%)',(old?.tiers?.[i]?.rate??0)/100,'cash')]);ts[0][0].readOnly=true;
 const bonuses=field('rulesBonusCount170','Liczba premii|Number of bonuses|Кількість премій',old?.bonuses?.length||0,Object.fromEntries([0,1,2,3,4].map(n=>[n,String(n)])));
 const bs=Array.from({length:4},(_,i)=>{const b=old?.bonuses?.[i];return [field('rulesMetric170'+i,label('Warunek premii','Bonus condition','Умова премії')+' '+(i+1),b?.metric||'sales',{sales:label('Sprzedaż (zł)','Sales (PLN)','Продажі (зл)'),minutes:label('Godziny pracy','Hours worked','Робочі години'),days:label('Dni pracy','Workdays','Робочі дні')}),field('rulesMin170'+i,'Minimum (zł / h / dni)|Minimum (PLN / h / days)|Мінімум (зл / год / дні)',b?(b.metric==='sales'?b.threshold/100:b.metric==='minutes'?(b.threshold/60).toFixed(2):b.threshold):0,'cash'),field('rulesKind170'+i,'Rodzaj premii|Bonus type|Вид премії',b?.kind||'cash',{cash:label('Kwota (zł)','Amount (PLN)','Сума (зл)'),percent:label('Procent (%)','Percentage (%)','Відсоток (%)')}),field('rulesValue170'+i,'Wartość premii|Bonus value|Значення премії',b?b.value/100:0,'cash')]});
 const preview=el('div');body.append(preview);
 const read=()=>{const c={from:from.value,enabled:enabled.value==='on'};if(!c.enabled)return c;return {...c,gross:gross.value==='1',commission:commission.value,tiers:commission.value==='none'?[]:ts.slice(0,+tiers.value).map(([threshold,rate],i)=>({threshold:i?num(threshold):0,rate:num(rate,10000)})),bonuses:bs.slice(0,+bonuses.value).map(([metric,min,kind,value])=>({metric:metric.value,threshold:metric.value==='minutes'?num(min,44640,60):metric.value==='days'?num(min,31,1):num(min),kind:kind.value,value:num(value,kind.value==='percent'?10000:999999999)}))}};
 function draw(){const on=enabled.value==='on',commissionOn=on&&commission.value!=='none';for(const f of [gross,commission,bonuses])f.parentElement.hidden=!on;tiers.parentElement.hidden=!commissionOn;ts.forEach((g,i)=>g.forEach(f=>f.parentElement.hidden=!commissionOn||i>=+tiers.value));bs.forEach((g,i)=>g.forEach(f=>f.parentElement.hidden=!on||i>=+bonuses.value));preview.replaceChildren();if(!on)return;let c;try{c=read()}catch{}if(!P.validRule170(c)){preview.textContent=label('Uzupełnij rosnące progi oraz wartości premii.','Complete ascending thresholds and bonus values.','Заповніть зростаючі пороги та значення премій.');return}const z=summary(from.value);const sales=z.items.filter(x=>x.saleRule170).reduce((n,x)=>n+x.sales,0);pair(label('Sprzedaż automatyczna wg zapisów','Automatic sales per records','Автоматичні продажі за записами'),money(sales),'',preview);pair(label('Prowizja wg nowych reguł','Commission under new rules','Комісія за новими правилами'),money(P.commission170(sales,c))+T(c.gross?' brutto| gross| брутто':' netto| net| нетто'),'',preview)}
 for(const f of [from,enabled,gross,commission,tiers,bonuses,...ts.flat(),...bs.flat()])f.addEventListener('change',draw);draw();
 note('Progresywna: stawka progu dotyczy tylko nadwyżki. Progowa: najwyższa osiągnięta stawka dotyczy całej sprzedaży automatycznej. Premie sumują się po osiągnięciu własnych warunków; procent sprzedaży liczony od oznaczonej sprzedaży, procent za czas lub dni od podstawy w tej samej jednostce brutto/netto. Zapisuj tylko faktyczną sprzedaż. Ręczne prowizje pozostają osobno. Przy nieobecnościach lub niepełnej podstawie procent od podstawy wymaga sprawdzenia. Reguły nie potwierdzają przelewu.|Progressive: the rate applies only to the marginal band. Threshold: the highest reached rate applies to all automatic sales. Bonuses add up when their own thresholds are reached; sales percentages use enrolled sales, time/day percentages use base pay in the same gross/net basis. Record only actual sales. Manual commissions remain separate. Base percentages require review with absences or incomplete base. Rules do not confirm transfers.|Прогресивна: ставка діє лише на частину понад поріг. Порогова: найвища досягнута ставка діє на всі автоматичні продажі. Премії додаються за власними умовами; відсоток продажів від позначених продажів, за час або дні — від бази у тій же одиниці брутто/нетто. Записуйте фактичні продажі. Ручні комісії окремо. Відсотки від бази потребують перевірки при відсутності чи неповній базі. Правила не підтверджують переказ.');
 action('Zapisz reguły|Save rules|Зберегти правила',()=>{const c=read(),history=[...(w.payRules170||[]).filter(x=>x.from!==c.from),c].sort((a,b)=>a.from.localeCompare(b.from));check(P.validRules170(history));if(c.from<=day().slice(0,7)&&!confirm(T('Przeliczyć reguły od tego miesiąca? Ręczne prowizje i zapisane wypłaty pozostaną bez zmian.|Recalculate rules from this month? Manual commissions and logged payments stay unchanged.|Перерахувати правила з цього місяця? Ручні комісії й записані виплати не зміняться.')))return;persist({...w,payRules170:history},{},selected)});
 if(w.payRules170?.length){group('Historia reguł|Rule history|Історія правил');for(const c of [...w.payRules170].sort((a,b)=>b.from.localeCompare(a.from)))bullet('rules',monthLabel(c.from)+' · '+(c.enabled?label('Aktywne','Active','Активні'):label('Wyłączone','Off','Вимкнено')),()=>{from.value=c.from;enabled.value=c.enabled?'on':'off';gross.value=c.gross?'1':'0';commission.value=c.commission||'none';tiers.value=c.tiers?.length||2;bonuses.value=c.bonuses?.length||0;c.tiers?.forEach((p,i)=>{ts[i][0].value=p.threshold/100;ts[i][1].value=p.rate/100});c.bonuses?.forEach((b,i)=>{bs[i][0].value=b.metric;bs[i][1].value=b.metric==='sales'?b.threshold/100:b.metric==='minutes'?(b.threshold/60).toFixed(2):b.threshold;bs[i][2].value=b.kind;bs[i][3].value=b.value/100});draw()})}
}
function rules(idx=-1,parent=home){
 screen('rules',parent);const w=work(),t=w.terms[idx]||P.term(w,selected)||{...P.defaults,rate:state.rate};
 const mode=field('mode','Sposób rozliczenia|Pay model|Вид оплати',t.mode,modes);
 const hint176=el('p','payHint176');body.append(hint176);
 const until167=field('until167','Obowiązuje do (opcjonalnie)|Effective until (optional)|Діє до (необов’язково)',t.expired167?'':t.end167||'','date');
 const basis167=field('basis167','Naliczanie dniówki|Daily pay basis|Основа денної оплати',t.dayBasis167||(t.mode==='day'?'calendar':'start'),{calendar:T('Dzień kalendarzowy (dotychczasowe)|Calendar day (legacy)|Календарний день (попереднє)'),start:T('Data rozpoczęcia pracy|Shift start date|Дата початку зміни'),shift:T('Każda zmiana|Each shift|Кожна зміна')});
 const unit167=field('unit167','Jednostka rozliczenia|Pay unit|Одиниця оплати',t.payKind167||'job',units167());
 const from=field('from','Obowiązuje od|Effective from|Діє з',idx>=0?t.day:selected,'date');
 const value=field('rate','Stawka lub podstawa (zł)|Rate or base (PLN)|Ставка або оклад (зл)',t.rate/100,'cash');
 const tax=field('unit','Rodzaj kwoty|Amount type|Тип суми',+t.gross,{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')});
 const pct=field('pct','Prowizja od sprzedaży (%)|Sales commission (%)|Комісія (%)',t.pct/100,'cash');
 const norm=field('norm','Godziny w miesiącu do obliczeń|Monthly hours for calculations|Години на місяць',t.norm,'cash');
 const salaryCycle=field('salaryCycle168','Podstawa pensji|Salary period|Період окладу',t.salaryCycle168||'month',{month:T('Miesięcznie|Monthly|Щомісяця'),week:T('Co 7 dni|Every 7 days|Кожні 7 днів'),fortnight:T('Co 14 dni|Every 14 days|Кожні 14 днів')});
 const partial=field('partial168','Niepełny miesiąc pensji|Partial salary month|Неповний місяць окладу',t.partial168||'manual',{manual:T('Sprawdź ręcznie (dotychczasowe)|Review manually (existing)|Перевірити вручну (попереднє)'),calendar:T('Proporcja dni kalendarzowych|Calendar-day proportion|Пропорція календарних днів')});
 const salaryFrom=field('salaryFrom168','Pierwszy dzień naliczania (opcjonalnie)|First accruing day (optional)|Перший день нарахування (необов’язково)',t.salaryFrom168||'','date');
 const salaryNote=el('p','',T('Podstawa co 7/14 dni i proporcja kalendarzowa to wybrana metoda matematyczna, nie ustawowe rozliczenie nieobecności. L4 i urlop wymagają osobnego sprawdzenia.|7/14-day and calendar proportion are selected calculation methods, not statutory absence settlements. Review sick leave and leave separately.|7/14-денна та календарна пропорція — вибрані методи розрахунку, а не законодавчий розрахунок відсутності. Лікарняні й відпустку перевірте окремо.'));body.append(salaryNote);
 const options176=el('div','workGroup63');
 options176.append(btn(T('Harmonogram wypłat|Payment schedule|Графік виплат'),()=>payPlan168(()=>rules(idx,parent)), 'payPlan168','soft30'));
 options176.append(btn(T('Reguły wynagrodzenia|Pay rules|Правила оплати'),()=>payRules170(()=>rules(idx,parent)),'payRules170','soft30'));
 function change(){
 const fields176={
  hour:['Stawka za godzinę (zł)|Hourly rate (PLN)|Ставка за годину (зл)','Godziny × stawka. Zapisane stawki zmian pozostają bez zmian.|Hours × rate. Existing shift rates stay unchanged.|Години × ставка. Збережені ставки не змінюються.'],
  day:['Stawka za dzień (zł)|Daily rate (PLN)|Ставка за день (зл)','Wybierz, kiedy naliczana jest dniówka.|Choose how the daily rate accrues.|Виберіть основу денної оплати.'],
  fixed:['Podstawa pensji (zł)|Salary base (PLN)|Основа окладу (зл)','Ustal okres podstawy; terminy wypłat ustawisz osobno.|Choose the salary period; payment dates are separate.|Оберіть період окладу; дати виплат окремо.'],
  piece:['Stawka za jednostkę (zł)|Unit rate (PLN)|Ставка за одиницю (зл)','Zapisuj jednostki lub zadania we wpisach finansowych.|Record units or tasks in pay entries.|Записуйте одиниці або завдання у фінансових записах.'],
  sales:['Podstawa pensji (zł)|Base salary (PLN)|Основа окладу (зл)','Podstawa + prowizja. Progi i premie można ustawić w regułach.|Base + commission. Set tiers and bonuses in rules.|Оклад + комісія. Пороги й премії у правилах.']
 }[mode.value];
 value.parentElement.firstChild.textContent=T(fields176[0]);hint176.textContent=T(fields176[1]);
 const fixed=['fixed','sales'].includes(mode.value);basis167.parentElement.hidden=mode.value!=='day';unit167.parentElement.hidden=mode.value!=='piece';pct.parentElement.hidden=mode.value!=='sales';norm.parentElement.hidden=!fixed;
 salaryCycle.parentElement.hidden=partial.parentElement.hidden=salaryNote.hidden=!fixed;partial.parentElement.hidden=!fixed||salaryCycle.value!=='month';salaryFrom.parentElement.hidden=!fixed||salaryCycle.value==='month'&&partial.value!=='calendar';if(fixed)from.value=from.value.slice(0,7)+'-01'
 }
 body.insertBefore(from.parentElement,until167.parentElement);
 body.insertBefore(value.parentElement,basis167.parentElement);
 body.insertBefore(tax.parentElement,basis167.parentElement);
 mode.onchange=salaryCycle.onchange=partial.onchange=change;change();
 note('Pensja i podstawa z prowizją obowiązują od pierwszego dnia miesiąca. Stała pensja kierowcy ma pierwszeństwo. Zlecenia i sprzedaż wpisuj przez Fajrant!|Salary and base plus commission start on the first of a month. Fixed driver pay takes priority. Enter jobs and sales via Fajrant!|Оклад діє з першого дня місяця. Оклад водія має пріоритет. Замовлення й продажі додавайте через Fajrant!');
 const premium176=el('details','payDetails176');premium176.id='premiums176';premium176.open=!!(t.ot||t.night);
 premium176.append(el('summary','',T('Dodatki automatyczne · nadgodziny i noc|Automatic extras · overtime and night|Автоматичні доплати · понаднормові й нічні')));body.append(premium176);
 const startPremium176=body.children.length;
 note('0 wyłącza dodatek. Progi dotyczą dnia kalendarzowego. Przy dniówce przyjmujemy 8 h. Wpisz tylko dodatki, których nie uwzględnia już stawka.|0 disables an extra. Calendar-day thresholds, 8 h for daily pay. Avoid premiums already included in the rate.|0 вимикає доплату. Поріг за календарну добу, для денної ставки 8 год. Не дублюйте доплати.');
 note('Przy godzinówce doliczamy samą nadwyżkę ponad 100%, przy pensji i dniówce pełny mnożnik. Za zlecenia nie naliczamy nadgodzin.|Hourly pay adds only the premium. Salary and day pay add the full multiplier. No per-job overtime.|До погодинної оплати додається надбавка, до окладу та денної ставки повний множник. Для замовлень немає понаднормових.');
 const ot=field('ot','Nadgodziny po (h)|Overtime after (h)|Понаднормові після (год)',+(t.ot/60).toFixed(2),'cash');
 const mult=field('mult','Łącznie za nadgodzinę (%)|Total overtime rate (%)|Загальна ставка (%)',t.mult,'cash');
 const night=field('night','Dodatek nocny (zł/h)|Night bonus (PLN/h)|Нічна доплата (зл/год)',t.night/100,'cash');
 const start=field('start','Noc od|Night starts|Ніч від',clock(t.start),'time'),end=field('end','Do|Until|До',clock(t.end),'time');
 for(const node of [...body.children].slice(startPremium176))premium176.append(node);
 const taxStart176=body.children.length;const read=taxFields(t);
 const taxNodes176=[...body.children].slice(taxStart176),contractNode176=taxNodes176.shift();
 body.insertBefore(contractNode176,premium176);
 const taxDetails176=el('details','payDetails176');taxDetails176.id='taxDetails176';taxDetails176.open=!!t.gross;
 taxDetails176.append(el('summary','',T('Podatki dla kwot brutto|Tax on gross amounts|Податки для брутто')),...taxNodes176);body.append(taxDetails176);
 const termsInfo=el('div');taxDetails176.append(termsInfo);
 tax.addEventListener('change',()=>{if(+tax.value)taxDetails176.open=true});
 const refreshTerms=()=>{termsInfo.replaceChildren();disclaimer(from.value||M(),termsInfo)};from.addEventListener('change',refreshTerms);refreshTerms();
 note('Nowa godzinówka nie zmieni stawek zapisanych w zmianach. Zmiana modelu lub netto/brutto przeliczy okres od wskazanej daty.|Saved hourly rates stay fixed. Pay model or gross/net changes recalculate from the selected date.|Збережені ставки не зміняться. Зміна типу оплати або нетто/брутто перерахує період від вказаної дати.');
 action('Zapisz warunki|Save terms|Зберегти умови',()=>{
 const x={...read(),day:from.value,mode:mode.value,rate:num(value,mode.value==='hour'?9999999:999999999),gross:!!+tax.value,pct:num(pct,10000),norm:num(norm,744,1),ot:Math.round(num(ot,2400)*.6),mult:num(mult,1000,1),night:num(night),start:minutes(start.id),end:minutes(end.id)};
 check(validDate(x.day)&&x.norm&&x.mult>=100&&(!x.night||x.start!==x.end));
 x.modern167=true;if(['fixed','sales'].includes(x.mode)){if(salaryCycle.value!=='month')x.salaryCycle168=salaryCycle.value;else if(partial.value==='calendar')x.partial168='calendar';if((x.salaryCycle168||x.partial168)&&salaryFrom.value)x.salaryFrom168=salaryFrom.value}if(until167.value)x.end167=until167.value;if(x.mode==='day')x.dayBasis167=basis167.value;if(x.mode==='piece'){x.payKind167=unit167.value;if(['time','manual'].includes(x.payKind167)){x.rate=0;x.ot=0;x.night=0}}
 check(!x.end167||validDate(x.end167)&&x.end167>=x.day);check(!x.salaryFrom168||validDate(x.salaryFrom168)&&x.salaryFrom168.startsWith(x.day.slice(0,7))&&x.salaryFrom168>=x.day&&(!x.end167||x.salaryFrom168<=x.end167));
 const old=P.term(w,move(x.day,-1));
 if(([old?.mode,x.mode].some(m=>['sales','fixed'].includes(m)))&&!x.day.endsWith('-01'))throw Error(T('Przy zmianie pensji wybierz pierwszy dzień miesiąca.|Choose the first of the month for salary changes.|Для зміни окладу виберіть перше число.'));
 const i=w.terms.findIndex(r=>r.day===x.day);check(i<0||idx<0||idx===i);
 if(i>=0&&idx<0&&!confirm(T('Zastąpić warunki z tej daty?|Replace terms for this date?|Замінити умови на цю дату?')))return;
 if(x.day<day()&&(state.rows.some(r=>r.day>=x.day)||w.items.some(r=>r.month>=x.day.slice(0,7))||P.salaryAdvanced168(x)||P.salaryAdvanced168(t))&&!confirm(T('Przeliczyć zapisane okresy od tej daty?|Recalculate logged periods from this date?|Перерахувати записи з цієї дати?')))return;
 update('terms',idx<0?i:idx,x,x.day)
 });
 remove('terms',idx);
 if(w.terms.length)group('Historia stawek|Rate history|Історія ставок');
 [...w.terms].sort((a,b)=>b.day.localeCompare(a.day)).forEach(x=>bullet('rules',x.day+' · '+modes[x.mode],()=>rules(w.terms.indexOf(x),parent),money(x.rate)+T(x.gross?' brutto| gross| брутто':' netto| net| нетто')));
 group('Powiązane narzędzia|Related tools|Пов’язані інструменти');body.append(options176)
}
function item(k,i=-1,parent=()=>report(home),due168=''){
 screen(k,parent);const w=work(),x=w.items[i],target=M(),t=P.term(w,selected)||P.defaults;
 const opts=types[k],positive=['piece','sales','bonus'].includes(k);
 const kind=opts&&field('kind','Kategoria|Category|Категорія',x?.type||0,opts.map(T));
 const d=field('day','Data|Date|Дата',x?.day||(['paid','advance'].includes(k)?day():selected),'date');
 const m=field('month','Miesiąc rozliczenia|Pay month|Місяць розрахунку',x?.month||target,'month');
 const unit=k==='piece'?field('kind167','Jednostka|Unit|Одиниця',x?.unit167||(['manual','time'].includes(t.payKind167)?'job':t.payKind167)||'job',Object.fromEntries(Object.entries(units167()).filter(([k])=>!['time','manual'].includes(k)))):null;
 const receipt=['paid','advance'].includes(k)?field('receipt167','Sposób wypłaty|Payment method|Спосіб виплати',x?.receipt167||'transfer',{transfer:T('Przelew|Transfer|Переказ'),cash:T('Gotówka|Cash|Готівка'),other:T('Inne|Other|Інше')}):null;
 const due=k==='paid'?field('due168','Powiąż z terminem wypłaty (opcjonalnie)|Link to payment deadline (optional)|Пов’язати з датою виплати (необов’язково)',due168||x?.due168||'',{ '':T('Bez przypisania|Unassigned|Без прив’язки')}):null;
 if(due){const reload=()=>{const prev=due.value||due168||x?.due168,c=P.config168(w,m.value);due.replaceChildren(new Option(T('Bez przypisania|Unassigned|Без прив’язки'),''));if(validDate(m.value+'-01'))for(const p of P.periods168(m.value,c))due.add(new Option(dateLabel(p.due),p.due));if(prev&&![...due.options].some(o=>o.value===prev)&&m.value===x?.month)due.add(new Option(dateLabel(prev)+' · '+T('Poprzedni termin|Previous deadline|Попередня дата'),prev));due.value=[...due.options].some(o=>o.value===prev)?prev:'';due.parentElement.hidden=due.options.length===1};m.addEventListener('change',()=>{due.value='';due168='';reload()});reload()}
 const eligible170=c=>!!c?.enabled&&(c.commission!=='none'||c.bonuses.some(b=>b.metric==='sales'));
 const auto170=k==='sales'?field('salesMode170','Naliczanie prowizji|Commission calculation|Нарахування комісії',x?(x.saleRule170?'auto':'manual'):eligible170(P.config170(w,target))?'auto':'manual',{manual:T('Ręczna stawka|Manual rate|Ручна ставка'),auto:T('Według reguł miesięcznych|Monthly rules|За місячними правилами')}):null;
 const a=field('amount',k==='piece'?'Liczba jednostek|Number of units|Кількість одиниць':k==='sales'?'Sprzedaż (zł)|Sales (PLN)|Продажі (зл)':'Kwota (zł)|Amount (PLN)|Сума (зл)',k==='piece'?x?.qty??1:k==='sales'?x?x.sales/100:'':x?x.amount/100:'','cash');
 const r=k==='piece'?field('price','Za jednostkę (zł)|Per unit (PLN)|За одиницю (зл)',(x?.price??(t.mode==='piece'?t.rate:0))/100,'cash'):k==='sales'?field('price','Prowizja (%)|Commission (%)|Комісія (%)',(x?.price??t.pct)/100,'cash'):null;
 let result;if(r){result=el('b');body.append(result);a.oninput=r.oninput=()=>{const v=+a.value.replace(',','.')*+r.value.replace(',','.');result.textContent=isFinite(v)?money(Math.round(v*(k==='piece'?100:1))):'—'};a.oninput()}
 const tax=positive?field('unit','Kwota|Amount|Сума',+(x?.gross??t.gross),{0:T('Netto|Net|Нетто'),1:T('Brutto|Gross|Брутто')}):null;
 const sign=k==='correct'&&field('sign','Znak|Sign|Знак',+!!x?.negative,{0:'＋',1:'−'});
 const memo=field('note','Opis / za co?|Reason / note|Опис / за що?',x?.note||'');
 let repeat,until,settled;
 if(['bonus','minus'].includes(k)){
 repeat=toggle(T('Co miesiąc|Monthly|Щомісяця'),x?.repeat,v=>until.parentElement.hidden=!v,'repeat30');
 until=field('until','Do miesiąca (opcjonalnie)|Last month (optional)|До місяця (необов’язково)',x?.until||'','month');until.parentElement.hidden=!repeat.checked
 }
 if(positive){
 settled=toggle(T('Już wypłacono osobno|Already paid separately|Вже виплачено окремо'),x?.settled.includes(target),()=>{},'settled30');
 note('Zaznacz tylko wypłatę poza głównym przelewem. Przy serii status dotyczy wyłącznie otwartego miesiąca. Pozostałe zmiany dotyczą całej serii.|Mark only payments outside the main transfer. Status applies to the open month, other edits to the series.|Тільки виплати поза основним переказом. Статус діє на відкритий місяць, інші зміни на серію.')
 }
 if(auto170){const refresh=()=>{const automatic=auto170.value==='auto',c=P.config170(w,m.value);r.parentElement.hidden=tax.parentElement.hidden=settled.parentElement.hidden=automatic;if(!automatic){const v=+a.value.replace(',','.')*+r.value.replace(',','.');result.textContent=isFinite(v)?money(Math.round(v)):'—';return}const input=Number(a.value.replace(',','.')),raw=Math.round(input*100),previous=w.items.filter(it=>it!==x&&it.saleRule170&&it.month===m.value).reduce((n,it)=>n+it.sales,0);result.textContent=eligible170(c)&&integer(raw,999999999)?T('Łączna prowizja automatyczna po zapisie: |Total automatic commission after save: |Загальна автоматична комісія після запису: ')+money(P.commission170(previous+raw,c))+T(c.gross?' brutto| gross| брутто':' netto| net| нетто'):T('Sprawdź reguły wybranego miesiąca.|Review the selected month’s rules.|Перевірте правила обраного місяця.');};a.oninput=r.oninput=refresh;auto170.onchange=m.onchange=refresh;refresh();body.append(btn(T('Reguły wynagrodzenia|Pay rules|Правила оплати'),()=>payRules170(()=>item(k,i,parent)),'salesRules170','soft30'))}
 if(k==='minus')note('Nie wpisuj drugi raz PPK odliczonego w kalkulatorze.|Do not duplicate automatic PPK.|Не дублюйте автоматичне відрахування PPK.');
 if(k==='paid')note('Wpisz faktyczny przelew bez zaliczek i dodatków oznaczonych jako wypłacone osobno.|Enter the transfer excluding advances and separately paid extras.|Вкажіть переказ без авансів і окремо сплачених доплат.');
 action('Zapisz wpis|Save entry|Зберегти запис',()=>{
 const v={kind:k,type:+(kind?.value||0),day:d.value,month:m.value,amount:k==='piece'?0:num(a),note:memo.value.trim(),repeat:!!repeat?.checked,until:repeat?.checked?until.value:'',gross:!!Number(tax?.value),negative:!!Number(sign?.value),settled:[]};
 if(receipt)v.receipt167=receipt.value;if(due?.value)v.due168=due.value;if(unit)v.unit167=unit.value;
 if(auto170?.value==='auto'){check(eligible170(P.config170(w,v.month))||x?.saleRule170);if(x&&!x.saleRule170&&!confirm(T('Zastąpić ręczną prowizję rozliczeniem miesięcznym? Zapisane przelewy pozostaną bez zmian.|Replace manual commission with monthly calculation? Logged transfers stay unchanged.|Замінити ручну комісію місячним розрахунком? Записані перекази не зміняться.')))return;v.sales=v.amount;v.amount=0;v.gross=false;v.saleRule170=true}
 else if(r){if(x?.saleRule170&&!confirm(T('Zastąpić rozliczenie miesięczne ręczną prowizją?|Replace monthly calculation with manual commission?|Замінити місячний розрахунок ручною комісією?')))return;v.formula167=true;v.price=num(r,k==='sales'?10000:999999999);if(k==='piece'){const raw=a.value.trim().replace(',','.');check(/^\d+(\.\d{1,3})?$/.test(raw));const q=Math.round(Number(raw)*1000);check(integer(q,99999999)&&q>0);v.qty=q/1000;if(q%1000){v.qtyMilli168=q;delete v.formula167;v.amount=P.qtyAmount168(q,v.price)}else v.amount=v.qty*v.price}else{v.sales=v.amount;v.amount=Math.round(v.amount*v.price/10000)}}
 const month=v.repeat&&target>=v.month&&(!v.until||target<=v.until)?target:v.month;
 if(positive&&!v.saleRule170){v.settled=v.repeat?(x?.settled||[]).filter(n=>n!==month):[];if(settled.checked)v.settled.push(month)}
 check(validDate(v.day)&&validDate(v.month+'-01')&&(v.saleRule170?P.validSale170(v):v.amount>0)&&integer(v.amount,999999999)&&(!v.until||v.until>=v.month));
 update('items',i,v,month===target?selected:month+'-01')
 });
 remove('items',i);original219=capture219()
}
function itemRows(z,back,target=body){
 const w=work(),snapshot=state;
 for(const x of z.items){
 const paid=x.settled.includes(z.k);
 const label=titleOf(x)+' · '+(x.saleRule170?money(x.sales)+' · '+T('obrót do reguł|sales for rules|оборот для правил'):money(x.amount)+T(x.gross?' brutto| gross| брутто':' netto| net| нетто'));
 const status=x.saleRule170?T('Rozliczane miesięcznie|Calculated monthly|Розраховується щомісяця'):['bonus','piece','sales'].includes(x.kind)?paid?T('Wypłacono osobno|Paid separately|Сплачено окремо'):z.balance<=0&&z.paid?T('Rozliczono|Settled|Сплачено'):T('Oczekująca w przelewie|Pending in pay|Очікує виплати'):'';
 bullet(x.kind,label,()=>{if(snapshot!==state||w.items.indexOf(x)<0){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));back();return}item(x.kind,w.items.indexOf(x),back)},[x.day,x.due168?T('Termin|Deadline|Дата')+': '+dateLabel(x.due168):'',x.unit167?units167()[x.unit167]:'',x.note,x.repeat?'↻':'',status].filter(Boolean).join(' · '),'',target)
 }
}
function entries(parent){
 if(masked)return guard(()=>{});
 const back=()=>entries(parent);screen('list',parent);nav(back);
 const ctx=payContext176();
 group('Dodaj wpis|Add entry|Додати запис');const primary=el('div','workGroup63');primary.id='payEntries176';body.append(primary);
 for(const k of ctx.primary)bullet(k,name(k),()=>item(k,-1,back),'','go30'+k,primary);
 if(ctx.other.length){const more=el('details','payDetails176');more.id='otherPay176';more.append(el('summary','',T('Pozostałe rodzaje wpisów|Other entry types|Інші види записів')));for(const k of ctx.other)bullet(k,name(k),()=>item(k,-1,back),'','go30'+k,more);body.append(more)}
 const z=summary();if(z.items.length){group('Zapisane wpisy|Saved entries|Збережені записи');itemRows(z,back)}
 else note('Brak wpisów finansowych w tym miesiącu.|No pay entries this month.|Немає фінансових записів за місяць.')
}
function templates649(w){
 return w.templates649??[
 {name:T('Poranna|Morning|Ранкова'),a:360,b:840,color:'accent'},
 {name:T('Popołudniowa|Afternoon|Денна'),a:840,b:1320,color:'violet'},
 {name:T('Nocna|Night|Нічна'),a:1320,b:360,color:'blue'}]
}
function planSave649(w,d,after){
 if(rev!==state.rev)throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
 save({look:{...state.look,work30:w}},null,d,'',null,null,()=>{if(dlg.open){rev=state.rev;after()}})
}
let goalSource652,goalMonth652,goalDay652,goalCache652;
function goalModel652(){
 const k=M(),today=day();
 if(goalSource652!==state||goalMonth652!==k||goalDay652!==today){
  goalCache652=P.goalGuide652(work(),k,state.look.goals?.[k],summary(k),forecast(),state.rate,today);
  goalSource652=state;goalMonth652=k;goalDay652=today
 }return goalCache652
}
function editPlannerGoals652(back){
 screen('plan',back);h.textContent=T('Cele miesiąca|Monthly goals|Цілі місяця');
 const k=M(),g=state.look.goals?.[k]||{pay:0,n:0};
 note('Pozostaw pole puste, aby wyłączyć cel.|Leave a field blank to disable that goal.|Залиште поле порожнім, щоб вимкнути ціль.');
 const a=field('goalPay652','Cel netto bez napiwków (zł)|Net pay goal excluding tips (PLN)|Ціль нетто без чайових (зл)',g.pay?String(g.pay/100):'','cash');
 const b=field('goalHours652','Cel godzinowy (h)|Hours goal (h)|Ціль у годинах',g.n?String(Number((g.n/60).toFixed(2))):'','cash');
 action('Zapisz cele|Save goals|Зберегти цілі',()=>{
  if(masked||rev!==state.rev||M()!==k)throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
  const pay=a.value.trim()?num(a,999999900):0,hours=b.value.trim()?num(b,74400):0,n=Math.round(hours*60/100);
  const goals={...state.look.goals,[k]:{pay,n}};
  save({look:{...state.look,goals}},null,selected,'',null,null,()=>{if(dlg.open){rev=state.rev;back()}})
 },'saveGoal652')
}
function goalCard652(mode,back,full=false,resume=null){
 if(masked||!on('plan')||!active3('goals'))return null;
 const g=state.look.goals?.[M()],planner=mode==='planner';
 if(!g?.pay&&!g?.n&&!planner)return null;
 const card=el('section','goalPlanner652'),head=el('div','goalHead652');
 head.append(el('b','',planner?T('Cele miesiąca|Monthly goals|Цілі місяця'):T('Prognoza z grafiku|Schedule forecast|Прогноз за графіком')));
 const edit=btn(planner?(g?.pay||g?.n?T('Edytuj|Edit|Редагувати'):T('Ustaw cele|Set goals|Встановити цілі')):T('Otwórz planer|Open planner|Відкрити планер'),planner?()=>editPlannerGoals652(resume?resume():back):()=>guard(()=>plan()),planner?'editGoal652':'openPlannerGoal652','goalAction652');
 head.append(edit);card.append(head);
 if(!g?.pay&&!g?.n)return card;
 const model=goalModel652();
 const details=planner&&!full?el('details','goalDetails652'):null,metrics=details||card;
 if(details){
  const summary=el('summary','goalSummary652');summary.append(el('b','',T('Szczegóły prognozy|Forecast details|Деталі прогнозу')));
  for(const [m,financial] of [[model.pay,true],[model.hours,false]])if(m){
   const line=el('span','goalCompact652'),approx=financial&&model.estimated?'≈ ':'',unit=financial?money:duration;
   const name=financial?T('Finansowy|Pay|Фінансова'):T('Godzinowy|Hours|У годинах');
   const result=financial&&model.incomplete?T('Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок'):m.gap?T('Brakuje|Remaining|Бракує')+' '+approx+unit(m.gap):m.reached?T('Osiągnięty|Reached|Досягнуто'):T('W zasięgu|Within reach|Досяжна');
   line.append(el('span','',name+' · '+approx+m.forecastPct+'%'),el('b','',result));summary.append(line)
  }
  if(model.extra)summary.append(el('small','goalEstimate652',T('Dodatkowo orientacyjnie|Estimated extra time|Орієнтовно додатково')+' '+duration(model.extra.minutes)));
  details.append(summary);card.append(details)
 }
 const metric=(m,financial)=>{
  if(!m)return;
  const unit=financial?money:duration,approx=financial&&model.estimated?'≈ ':'',actualApprox=financial&&model.actualEstimated?'≈ ':'',section=el('div','goalMetric652');
  const label=financial?T('Finansowy · netto bez napiwków|Pay · net excluding tips|Фінансова · нетто без чайових'):T('Godzinowy|Hours|У годинах');
  const title=el('div','goalLine652');title.append(el('small','',label),el('b','',T('Prognoza|Forecast|Прогноз')+' '+m.forecastPct+'%'));section.append(title);
  const track=el('div','goalTrack652'),f=el('span','goalProjected652'),a=el('span','goalActual652');
  const pct=v=>Math.max(0,Math.min(100,v));
  f.style.width=pct(m.forecastPct)+'%';a.style.width=pct(m.actualPct)+'%';
  track.setAttribute('aria-hidden','true');track.append(f,a);section.append(track);
  const numbers=el('div','goalNumbers652');
  const part=(name,value)=>{const cell=el('div');cell.append(el('small','',T(name)),el('b','',value));numbers.append(cell)};
  part('Zrealizowano|Recorded|Виконано',actualApprox+unit(m.earned));part('Prognoza|Forecast|Прогноз',approx+unit(m.forecast));part('Cel|Goal|Ціль',unit(m.target));section.append(numbers);
  const status=financial&&model.incomplete?T('Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок'):m.gap?T('Z grafiku brakuje|Schedule falls short by|За графіком бракує')+' '+approx+unit(m.gap):m.reached?T('Cel osiągnięty|Goal reached|Цілі досягнуто'):T('Grafik wystarczy do celu|Schedule meets goal|Графіка достатньо для цілі');
  const line=el('p','goalStatus652',status+(m.surplus?' · '+T('Nadwyżka|Surplus|Надлишок')+' '+approx+unit(m.surplus):''));line.dataset.met=String(!m.gap);section.append(line);
  if(!planner)section.append(el('small','goalEstimate652',T('Faktyczny postęp|Actual progress|Фактичний прогрес')+' '+m.actualPct+'%'+(m.reached?' · '+T('Cel osiągnięty|Goal reached|Цілі досягнуто'):' · '+T('Pozostało faktycznie|Actual remaining|Фактично залишилося')+' '+actualApprox+unit(m.target-m.earned))));
  if(financial&&m.gap){
   const text=model.extra?T('Orientacyjnie dodatkowo|Estimated additional time|Орієнтовно додатково')+' '+duration(model.extra.minutes)+' · '+money(model.extra.rate)+T('/h netto|/h net|/год нетто'):model.past?T('Okres zakończony — pokazujemy różnicę, nie dodatkowe godziny.|Period ended — showing the gap, not additional hours.|Період завершено — показано різницю, не додаткові години.'):T('Nie szacujemy dodatkowych godzin przy zmiennej stawce lub innym niż prosty godzinowy sposobie rozliczeń.|No extra-hours estimate for variable rates or more complex pay arrangements.|Не оцінюємо додаткові години за змінної ставки або складнішої оплати.');
   section.append(el('small','goalEstimate652',text));
   if(model.extra)section.append(el('small','goalEstimate652',T('Zakłada stałą stawkę, bez sprawdzania dostępności dni.|Assumes a constant rate without checking available dates.|Припускає сталу ставку без перевірки доступних днів.')))
  }metrics.append(section)
 };
 metric(model.pay,true);metric(model.hours,false);return card
}
function goalHint652(k){
 if(masked||!on('plan')||!active3('goals')||!work().plans.length)return '';
 const g=state.look.goals?.[M()];if(!g?.[k==='goal'?'pay':'n'])return '';
 const model=goalModel652(),m=k==='goal'?model.pay:model.hours;
 if(!m||m.forecast===m.earned)return '';
 return T('Z grafiku|From schedule|За графіком')+': '+(k==='goal'&&model.estimated?'≈ ':'')+m.forecastPct+'% · '+(m.gap?T('Brakuje|Remaining|Бракує')+' '+(k==='goal'&&model.estimated?'≈ ':'')+(k==='goal'?money(m.gap):duration(m.gap)):m.reached?T('Cel osiągnięty|Goal reached|Цілі досягнуто'):T('Cel w zasięgu|Goal within reach|Ціль досяжна'))
}
function plan(parent=null,view='month',focus=selected,ui={summaryOpen:false,pendingOnly:false}){
 const k=M();let chosen=focus.startsWith(k)?focus:selected;
 screen('plan',parent);h.textContent='Fajranto Planner';
 const w=work(),z=summary(),pred=forecast(),month=monthPlan(),plans=month.plans.slice().sort((a,b)=>range(a)[0]-range(b)[0]);
 const projection=month.projection651??=P.planProjection(plans,state.rows),{blocked,confirmed}=projection;
 const indices=new Map(w.plans.map((p,i)=>[p,i])),today=day();
 const hero=el('details','plannerHero649 plannerSummary653');hero.id='plannerSummary653';hero.open=ui.summaryOpen;
 const remember=()=>{ui.summaryOpen=hero.open};
 const back=()=>{remember();plan(parent,view,chosen,ui)};
 // Capture scroll and view before leaving, not in the destination form.
 const resume=()=>{remember();const y=body.scrollTop,origin=k,focusBefore=chosen,active=document.activeElement?.id;return (d=focusBefore)=>{plan(parent,view,d,ui);const target=(active&&$(active))||(view==='month'?$('planner649-'+(d.startsWith(M())?d:selected)):$('plannerPending653'));target?.focus({preventScroll:true});if(M()===origin)body.scrollTop=y}};
 const jump=n=>{remember();const d=date(k+'-01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){selected=iso(d);render();plan(parent,view,selected,ui);if(view==='month')animateCalendar659(body.querySelector('.plannerGrid649'),n);$(n<0?'minusMonth30':'plusMonth30')?.focus({preventScroll:true})}};
 const navLine=el('div','month30 plannerMonth653'),prevMonth=btn('‹',()=>jump(-1),'minusMonth30'),nextMonth=btn('›',()=>jump(1),'plusMonth30');
 prevMonth.disabled=k==='1900-01';nextMonth.disabled=k==='2099-12';
 prevMonth.setAttribute('aria-label',T('Poprzedni miesiąc|Previous month|Попередній місяць'));nextMonth.setAttribute('aria-label',T('Następny miesiąc|Next month|Наступний місяць'));
 navLine.append(prevMonth,el('b','',monthLabel(k)),nextMonth);body.append(navLine);
 const toolbar=el('div','plannerToolbar653'),switches=el('div','plannerSwitch649');
 for(const [v,label] of [['month','Kalendarz|Calendar|Календар'],['list','Lista|List|Список']]){
  const b=btn(T(label),()=>{remember();plan(parent,v,chosen,ui);$('planner649'+v)?.focus({preventScroll:true})},'planner649'+v);b.setAttribute('aria-pressed',String(v===view));switches.append(b)
 }
 const now=btn(T('Dzisiaj|Today|Сьогодні'),()=>{remember();selected=today;render();plan(parent,'month',today,ui);$('planner649-'+today)?.focus({preventScroll:true})},'plannerToday653','soft30');toolbar.append(switches,now);body.append(toolbar);
 // Compact monthly summary stays available without pushing the calendar down.
 const head=el('summary','plannerSummaryHead653'),value=el('span','plannerSummaryValue653');
 value.append(el('small','',T('Prognoza netto bez napiwków|Projected net excluding tips|Прогноз нетто без чайових')),el('strong','',(pred.estimated?'≈ ':'')+money(pred.net)));
 head.append(value,el('span','plannerSummaryChevron653','⌄'));
 const mini=el('span','plannerSummaryMini653');mini.append(el('span','',T('Zarobione|Earned|Зароблено')+' '+(z.estimated?'≈ ':'')+money(z.net)),el('span','',w.name));head.append(mini);
 if(!masked&&active3('goals')&&(state.look.goals?.[k]?.pay||state.look.goals?.[k]?.n)){
  const model=goalModel652(),goal=model.pay||model.hours,financial=!!model.pay,approx=financial&&model.estimated?'≈ ':'';
  let text=T('Cel z grafiku|Goal from schedule|Ціль за графіком')+': '+approx+goal.forecastPct+'%';
  if(financial&&model.incomplete)text+=' · '+T('Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок');else if(goal.gap)text+=' · '+T('Brakuje|Remaining|Бракує')+' '+approx+(financial?money(goal.gap):duration(goal.gap));else text+=' · '+(goal.reached?T('Osiągnięty|Reached|Досягнуто'):T('W zasięgu|Within reach|Досяжна'));
  head.append(el('span','plannerGoalMini653',text))
 }else if(!masked&&active3('goals'))head.append(el('span','plannerGoalMini653',T('Cele miesiąca: ustaw|Monthly goals: set up|Цілі місяця: налаштувати')));
 hero.append(head);
 const figures=el('div','plannerFigures649');
 const stat=(label,value)=>{const box=el('div');box.append(el('small','',T(label)),el('b','',value));figures.append(box)};
 stat('Z planu (różnica)|From schedule (difference)|З плану (різниця)',money(pred.net-z.net));stat('Przepracowano|Worked|Відпрацьовано',duration(z.minutes));stat('Zaplanowano|Scheduled|Заплановано',duration(month.minutes));stat('Prognoza godzin|Projected hours|Прогноз годин',duration(pred.minutes));hero.append(figures);
 const goals=goalCard652('planner',back,true,resume);if(goals)hero.append(goals);
 const info=el('details','plannerInfo649');info.append(el('summary','',T('Jak liczymy prognozę?|How is the forecast calculated?|Як розраховано прогноз?')),el('p','',T('Prognoza pomija zatwierdzone plany oraz całe plany pokrywające się z wpisami pracy. Nakładające się plany liczymy tylko raz. Plany pokrywające się z urlopem nie zwiększają prognozy pracy. Plany nie zwiększają rzeczywistych zarobków ani odznak.|Projection skips confirmed plans and entire plans overlapping logged work. Overlapping planned minutes count once. Plans overlapping leave are excluded from work projections. Plans earn no actual pay or badges.|Прогноз пропускає підтверджені плани та цілі плани, які перетинаються з записами роботи. Хвилини планів рахуються лише раз. Плани, що перетинаються з відпусткою, виключено з прогнозу роботи. Плани не додають реального доходу чи нагород.')));const diff=z.minutes-month.minutes;info.append(el('small','',T('Różnica godzin|Hours difference|Різниця часу')+' · '+(diff>0?'+':diff<0?'−':'')+duration(Math.abs(diff))));hero.append(info);body.append(hero);
 const onDate=new Map();for(const p of plans)for(const part of parts({...p,rate:0,tip:0})){if(part.d.startsWith(k)){const list=onDate.get(part.d)||[];list.push(p);onDate.set(part.d,list)}}
 const cells=new Map();
 const showDay=d=>{const y=body.scrollTop;cells.get(chosen)?.setAttribute('aria-pressed','false');chosen=d;cells.get(d)?.setAttribute('aria-pressed','true');drawRows();body.scrollTop=y;cells.get(d)?.focus({preventScroll:true})};
 if(view==='month'){
 const grid=el('div','plannerGrid649 plannerCalendar653'),first=date(k+'-01');for(const label of T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' '))grid.append(el('span','',label));
 for(let i=0;i<(first.getDay()+6)%7;i++)grid.append(el('span'));
 for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
 const d=k+'-'+pad(i),worked=z.days.has(d),planned=onDate.has(d),startOnly=typeof SmartScan126!=='undefined'&&SmartScan126.data(w).pending.some(p=>p.kind==='start'&&p.day===d)&&!planned&&!worked&&!state.look.marks32?.[d],b=btn(String(i),()=>showDay(d),'planner649-'+d,'plannerDay649');
 const sick=state.look.marks32?.[d]===3;if(sick)b.dataset.l4105='true';
 const done=planned&&onDate.get(d).every(p=>confirmed.has(p));b.dataset.confirmed=String(done);b.dataset.worked=String(worked);b.dataset.planned=String(planned||startOnly);b.dataset.today=String(d===today);if(d===today)b.setAttribute('aria-current','date');b.setAttribute('aria-pressed',String(d===chosen));b.setAttribute('aria-label',dateLabel(d)+(sick?' · L4':'')+(worked?' · '+T('Praca|Worked|Робота'):'')+(planned?' · '+(done?T('Potwierdzony plan|Confirmed plan|Підтверджений план'):T('Plan|Planned|План')):''));
 if(worked||planned||startOnly){const marks=el('span','plannerMarks649');if(startOnly)marks.append(el('i','planned649'));if(worked)marks.append(el('i','worked649'));if(planned)marks.append(done?el('span','confirmedMark651','✓'):el('i','planned649'));b.append(marks)}grid.append(b);cells.set(d,b)
 }body.append(grid);
 const legend=el('div','plannerLegend649');for(const [cls,label] of [['worked649','Przepracowane|Worked|Відпрацьовано'],['planned649','Zaplanowane|Planned|Заплановано'],['confirmedMark651','Zatwierdzone|Confirmed|Підтверджено']]){const e=el('span');e.append(cls==='confirmedMark651'?el('span',cls,'✓'):el('i',cls),el('span','',T(label)));legend.append(e)}body.append(legend);
 }
 const section=el('section','plannerDetails649'),dateHead=el('b','plannerDate653');dateHead.id='plannerDate653';dateHead.setAttribute('aria-live','polite');section.append(dateHead);body.append(section);
 const controls=el('div','plannerControls649 plannerControls653');
 const add=btn(T('+ Zaplanuj zmianę|+ Plan shift|+ Запланувати зміну'),()=>{const ret=resume();planEdit(-1,ret,chosen,ret)},'go30shift','primary');
 const manage=btn(T('Szablony zmian|Shift templates|Шаблони змін'),()=>templateList649(resume()),'templates649','soft30');
 const bulk=btn(T('Wiele dni|Multiple days|Кілька днів'),()=>{const ret=resume();batchPicker650(chosen,ret,ret)},'batch650','soft30');
 controls.append(add,bulk,manage);if(w.plans.length)controls.append(btn(T('Edytuj grafik|Edit schedule|Редагувати графік'),()=>calendar213(chosen,resume()),'editCalendar213','soft30'));if(typeof SmartSchedule131!=='undefined')controls.append(btn(T('Smart Grafik|Smart Schedule|Smart Grafik'),()=>smartSchedule131(resume(),chosen),'smartPlan131','soft30'));if(typeof SmartScan126!=='undefined')controls.append(btn('Smart Scan',()=>scanHome126(resume()),'plannerScan126','soft30'));section.append(controls);
 if(view==='list'){
  const filter=btn(T('Tylko niezatwierdzone|Only unconfirmed|Лише непідтверджені')+' ('+(plans.length-confirmed.size)+')',()=>{ui.pendingOnly=!ui.pendingOnly;filter.setAttribute('aria-pressed',String(ui.pendingOnly));drawRows()},'plannerPending653','soft30 plannerFilter653');filter.setAttribute('aria-pressed',String(ui.pendingOnly));section.append(filter)
 }
 const rowsBox=el('div','plannerRows653');section.append(rowsBox);
 function drawRows(){
  dateHead.textContent=view==='month'?dateLabel(chosen):T('Zmiany w miesiącu|Shifts this month|Зміни за місяць');
  rowsBox.replaceChildren();if(typeof SmartScan126!=='undefined')for(const p of SmartScan126.relevant(w,state.rows,state.look.marks32).filter(p=>view==='month'?p.day===chosen:p.day.startsWith(k)))bullet('scan',dateLabel(p.day)+' · '+scanKinds126()[p.kind],()=>scanHome126(resume()),p.kind==='start'?clock(p.a)+' → ?':'','',rowsBox);
  if(view==='month'&&state.look.marks32?.[chosen]===2)rowsBox.append(el('p','',T('Urlop · grafik zachowany|Leave · schedule preserved|Відпустка · графік збережено')));
  if(view==='month'&&state.look.marks32?.[chosen]===3)rowsBox.append(el('p','','L4 · '+T('Zwolnienie lekarskie|Sick leave|Лікарняний')));
  const list=view==='month'?onDate.get(chosen)||[]:ui.pendingOnly?plans.filter(p=>!confirmed.has(p)):plans;
  if(view==='month'&&z.days.has(chosen)){const minutes=z.pieces.filter(p=>p.d===chosen).reduce((n,p)=>n+p.n,0);rowsBox.append(el('small','',T('Przepracowano|Worked|Відпрацьовано')+' · '+duration(minutes)))}
  if(!list.length)rowsBox.append(el('p','',view==='list'&&ui.pendingOnly?T('Brak niezatwierdzonych zmian.|No unconfirmed shifts.|Немає непідтверджених змін.'):T('Brak zaplanowanych zmian.|No planned shifts.|Немає запланованих змін.')));
  for(const p of list)rowsBox.append(planRow651(p,indices.get(p),back,back,blocked.has(p),confirmed.has(p),view==='list'||p.day!==chosen,resume));
 }
 drawRows()
}
let actualSource651,actualRows651;
function actualFor651(p){if(p.actual651===undefined)return null;if(actualSource651!==state){actualSource651=state;actualRows651=new Map(state.rows.map(r=>[r.id,r]))}return actualRows651.get(p.actual651)||null}
function confirmPlan651(i,p,after){
 if(rev!==state.rev||work().plans[i]!==p){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));return}
 const actual=actualFor651(p),context={rev:state.rev,after:()=>{if(dlg.open){rev=state.rev;after()}}};
 if(!actual&&typeof live212!=='undefined'&&liveMatch219(p)!==null)return live212.review217();
 if(actual)openEdit(actual,context);else openEdit(undefined,{...context,index:i,plan:p,preview:typeof Leave121!=='undefined'&&Leave121.partial?.(work(),p.day)?Leave121.forecastPlan(work(),p,state.look.marks32):null})
}
function planRow651(p,i,back,after,blocked,done,showDate,resume=null){
 const box=el('div','plannerShift651');
 const actual=done?actualFor651(p):null;
 const sick=state.look.marks32?.[p.day]===3||p.b<p.a&&p.b>0&&state.look.marks32?.[move(p.day,1)]===3;
 const vacation=state.look.marks32?.[p.day]===2||p.b<p.a&&p.b>0&&state.look.marks32?.[move(p.day,1)]===2;
 const label=(sick?'L4 · ':vacation?T('Urlop|Leave|Відпустка')+' · ':'')+(done?T('Zatwierdzona|Confirmed|Підтверджено')+(actual?' · '+T('Faktycznie|Actual|Фактично')+' '+(actual.day!==p.day?dateLabel(actual.day)+' · ':'')+(actual.only50?duration(actual.b-actual.a):clock(actual.a)+' – '+clock(actual.b)):''):blocked?T('Pokrywa się z wpisem|Overlaps logged work|Є перетин із записом'):T('Plan|Planned|План'));
 const b=bullet('plan',(showDate?dateLabel(p.day)+' · ':'')+clock(p.a)+' – '+clock(p.b),()=>{const ret=resume?.();planEdit(i,ret||back,p.day,ret||after)},[p.note,label].filter(Boolean).join(' · '));b.id='plannerRow653-'+i;b.dataset.planColor=p.color649||'accent';b.setAttribute('aria-label',T('Edytuj plan|Edit plan|Редагувати план')+' · '+dateLabel(p.day)+' · '+clock(p.a)+' – '+clock(p.b)+' · '+label);box.append(b);
 const liveLabel=!done&&typeof live212!=='undefined'&&liveMatch219(p)!==null?T('Sprawdź Live Work|Review Live Work|Перевірити Live Work'):'';
 const quick=btn(liveLabel||(done?T('Edytuj faktyczny wpis|Edit logged shift|Редагувати запис'):T('✓ Zatwierdź zmianę|✓ Confirm shift|✓ Підтвердити зміну')),()=>{const ret=resume?.();confirmPlan651(i,p,ret||after)},'plannerConfirm653-'+i,done?'soft30 plannerConfirmed651':'primary plannerConfirm651');quick.setAttribute('aria-label',(liveLabel||(done?T('Edytuj faktyczny wpis|Edit logged shift|Редагувати запис'):T('Zatwierdź zmianę|Confirm shift|Підтвердити зміну')))+' · '+dateLabel(p.day)+' · '+clock(p.a)+' – '+clock(p.b));box.append(quick);
 return box
}
function smartSchedule131(parent=home,focus=selected){
 if(masked)return guard(()=>{});if(!on('plan'))return Desk40.edit('planner','enable659');
 screen('smartplan',parent);rev=state.rev;const snapshot=state,w=work(),today=day(),tomorrow=SmartSchedule131.move(today,1);
 note('Przygotuj plan na podstawie powtarzalnych godzin lub poprzedniego pełnego tygodnia. Nic nie zapisuję jako rzeczywistej pracy.|Prepare a plan using repeated hours or the last full week. Nothing is logged as actual work.|Підготуйте план за повторюваними годинами або минулим повним тижнем. Нічого не записується як фактична робота.');
 const start=field('smartDate131','Pierwszy dzień|First day|Перший день',focus>today?focus:tomorrow,'date');start.min=tomorrow;
 const size=field('smartSize131','Zakres|Range|Період','7',{'7':T('7 dni|7 days|7 днів'),'14':T('14 dni|14 days|14 днів'),'28':T('28 dni|28 days|28 днів')});
 const mode=field('smartMode131','Źródło propozycji|Suggestion source|Джерело пропозиції','pattern',{pattern:T('Powtarzalne godziny z historii|Repeated hours from history|Повторювані години з історії'),week:T('Powtórz poprzedni pełny tydzień grafiku|Repeat last full scheduled week|Повторити минулий повний тиждень графіка')});
 const info=el('p','scanProgress126'),results=el('div');body.append(info);
 const pending=()=>SmartScan126.relevant(work(),state.rows,state.look.marks32),marks=()=>state.look.marks32||{};
 const labels={unknown:'Brak pewnego wzorca|No reliable pattern|Немає надійного шаблону',absence:'Oznaczona nieobecność / wolne|Marked absence / day off|Позначена відсутність / вихідний',scan:'Smart Scan do sprawdzenia|Smart Scan needs review|Smart Scan до перевірки',own:'Istniejąca zmiana lub praca|Existing shift or logged work|Наявна зміна або робота',other:'Kolizja z innym miejscem pracy|Overlap with another workplace|Перетин з іншим місцем роботи',date:'Nieprawidłowa lub miniona data|Invalid or past date|Недійсна або минула дата'};
 const validView=()=>!masked&&snapshot===state&&rev===state.rev&&day()===today;
 const stale=()=>{alert(T('Dane się zmieniły. Przygotuj propozycje ponownie.|Data changed. Prepare proposals again.|Дані змінилися. Підготуйте пропозиції знову.'));smartSchedule131(parent,focus)};
 let editors=[],preview=null,proposalSet=false,previewContext=null;
 function selectedEntries(){return editors.filter(e=>e.cb.checked).map(e=>({day:e.day,a:e.a.value?SmartScan126.minute(e.a.value):null,b:e.b.value?SmartScan126.minute(e.b.value):null}))}
 function redraw(){
  if(!validView()){saveBtn.disabled=forecastBtn.disabled=true;return}const picked=selectedEntries(),ctx=previewContext||(previewContext=SmartSchedule131.context(w,state.rows,marks(),pending(),today)),accepted=[];let bad=false;
  for(const e of editors){const p={day:e.day,a:e.a.value?SmartScan126.minute(e.a.value):null,b:e.b.value?SmartScan126.minute(e.b.value):null},why=SmartSchedule131.reason(ctx,p,accepted);e.status.textContent=p.a===null||p.b===null?T('Uzupełnij początek i koniec planu|Complete planned start and end|Заповніть початок і кінець плану'):why?T(labels[why]):duration(SmartSchedule131.length(p))+(p.b<p.a?' (+1)':'');if(e.cb.checked){if(why)bad=true;else accepted.push(p)}}
  status.textContent=picked.length+' '+T('wybrane zmiany|selected shifts|вибрані зміни')+' · '+duration(accepted.reduce((n,p)=>n+SmartSchedule131.length(p),0))+(bad?' · '+T('Sprawdź kolizje|Review overlaps|Перевірте перетини'):''); 
  saveBtn.disabled=!proposalSet||!picked.length||bad||w.plans.length+picked.length>50000;forecastBtn.disabled=saveBtn.disabled;preview.textContent='';
 }
 const prepare=btn(T('Przygotuj propozycje|Prepare suggestions|Підготувати пропозиції'),()=>{
  if(!validView())return stale();results.replaceChildren();editors=[];proposalSet=false;
  const list=SmartSchedule131.suggest(w,state.rows,marks(),pending(),today,start.value,+size.value,mode.value);
  if(!list){info.textContent=T('Wybierz przyszły zakres dat.|Choose future dates.|Виберіть майбутні дати.');redraw();return}
  proposalSet=true;const skipped=[];
  for(const p of list){if(p.reason){skipped.push(p);continue}
   const card=el('section','scanRow126'),title=el('label','check30',dateLabel(p.day)),cb=el('input');cb.type='checkbox';cb.checked=!p.partial;title.append(cb);card.append(title);
   if(p.partial)card.append(el('small','',T('Powtarzalny początek; brak pewnej godziny końca. Uzupełnij plan i zaznacz dzień.|Repeated start; no reliable end time. Enter a planned end and select the day.|Повторюваний початок, немає надійного кінця. Введіть запланований кінець та оберіть день.')));
   card.append(el('small','',p.sourceDay?T('Skopiowane z|Copied from|Скопійовано з')+' '+dateLabel(p.sourceDay):T('Powtarzalność w ostatnich 6 tygodniach|Repeated in the past 6 weeks|Повторення за останні 6 тижнів')+': '+p.count+'/6'));
   const fields=el('div','scanFields126'),time=(label,v)=>{const l=el('label','field30',T(label)),i=el('input');i.type='time';i.value=Number.isInteger(v)?clock(v):'';l.append(i);fields.append(l);return i},a=time('Od|From|З',p.a),b=time('Do|To|До',p.b),line=el('small','scanStatus126');
   card.append(fields,line);results.append(card);window.DateRoll667?.attach(a,true);window.DateRoll667?.attach(b,true);editors.push({day:p.day,cb,a,b,status:line});
   for(const i of [cb,a,b])i.onchange=redraw;
  }
  if(skipped.length){const details=el('details','reportDetails670');details.append(el('summary','',T('Pominięte dni|Skipped dates|Пропущені дні')+' · '+skipped.length));for(const p of skipped)details.append(el('p','',dateLabel(p.day)+' · '+T(labels[p.reason])));results.append(details)}
  info.textContent=editors.length?T('Sprawdź godziny i wybierz zmiany, które chcesz dodać do grafiku.|Review times and select shifts to add to your schedule.|Перевірте години та виберіть зміни для графіка.'):T('Brak bezpiecznych propozycji. Użyj szablonów, wielu dni lub Smart Scan.|No safe suggestions. Use templates, multiple days or Smart Scan.|Немає безпечних пропозицій. Використайте шаблони, кілька днів або Smart Scan.');
  redraw()
 },'smartPrepare131','primary');body.append(prepare,results);const status=el('p','scanProgress126');status.setAttribute('aria-live','polite');body.append(status);preview=el('p','scanProgress126');body.append(preview);
 const forecastBtn=action('Sprawdź prognozę przed zapisem|Preview forecast before saving|Переглянути прогноз до збереження',()=>{if(!validView())return stale();const x=SmartSchedule131.commit(w,state.rows,marks(),pending(),today,selectedEntries(),'00000000-0000-0000-0000-000000000000');if(!x)return redraw();const k=selectedEntries()[0].day.slice(0,7),before=P.forecast(w,state.rows,state.look.driver15,k,marks(),state.look.l4105),after=P.forecast(x,state.rows,state.look.driver15,k,marks(),state.look.l4105);preview.textContent=monthLabel(k)+' · '+T('Prognoza netto bez napiwków|Projected net excluding tips|Прогноз нетто без чайових')+': ≈ '+money(before.net)+' → ≈ '+money(after.net)},'smartForecast131','soft30');
 const saveBtn=action('Zapisz wybrane plany|Save selected plans|Зберегти вибрані плани',()=>{if(!validView())return stale();const entries=selectedEntries(),x=SmartSchedule131.commit(w,state.rows,marks(),pending(),today,entries,crypto.randomUUID());if(!x){alert(T('Sprawdź zaznaczone godziny i kolizje.|Check selected hours and overlaps.|Перевірте вибрані години й перетини.'));redraw();return}
  if(!confirm(T('Zapisać wybrane zmiany wyłącznie w grafiku? Faktyczna praca i wypłata pozostaną bez zmian.|Save selected shifts to the schedule only? Actual work and pay remain unchanged.|Зберегти вибрані зміни тільки в графіку? Фактична робота й виплата не зміняться.')))return;
  planSave649(x,entries[0].day,()=>smartSchedule131(parent,entries[0].day))
 },'smartSave131');saveBtn.disabled=forecastBtn.disabled=true;
 for(const i of [start,size,mode])i.onchange=()=>{editors=[];results.replaceChildren();proposalSet=false;info.textContent=T('Przygotuj nowe propozycje.|Prepare new suggestions.|Підготуйте нові пропозиції.');redraw()};
 if(w.smart131)action('Cofnij ostatnią paczkę Smart Grafik|Undo last Smart Schedule batch|Скасувати останній пакет Smart Grafik',()=>{if(!validView())return stale();const x=SmartSchedule131.undo(work(),state.rows,marks());if(!x){alert(T('Paczka została zmieniona, potwierdzona lub obejmuje nieobecność. Niczego nie usunięto.|Batch was edited, confirmed or overlaps an absence. Nothing was deleted.|Пакет змінено, підтверджено або він охоплює відсутність. Нічого не видалено.'));return}if(confirm(T('Usunąć ostatnią niezmienioną paczkę planów? |Remove the last unchanged batch of plans? |Видалити останній незмінений пакет планів? ')))planSave649(x,selected,()=>smartSchedule131(parent,focus))},'smartUndo131','soft30');
 choose('scan',()=>scanHome126(()=>smartSchedule131(parent,focus)));
 action('Szablony i wiele dni|Templates and multiple days|Шаблони й кілька днів',()=>batchPicker650(focus,()=>smartSchedule131(parent,focus),()=>smartSchedule131(parent,focus)),'smartTemplates131','soft30')
}

// The drag grid only handles planned shifts. The regular calendar retains scrolling and editing.
function calendar213(focus,back){
 const snapshot=state,revision=state.rev,scope=smartScope117(),w=work(),plans=w.plans;
 const stable=()=>!masked&&!smartBlocked116()&&dlg.open&&snapshot===state&&rev===revision&&revision===state.rev&&smartScope117()===scope;
 const reasons={
  stale:'Dane się zmieniły. Otwórz grafik ponownie.|Data changed. Reopen the schedule.|Дані змінилися. Відкрийте графік знову.',
  logged:'Zmiana zatwierdzona lub kolizja z wpisem pracy.|Confirmed shift or overlap with logged work.|Зміну підтверджено або є перетин із записом роботи.',
  time:'Sprawdź godziny i daty zmian.|Check shift times and dates.|Перевірте час і дати змін.',
  overlap:'Godziny zmian nakładają się.|Scheduled shifts overlap.|Заплановані зміни перетинаються.',
  other:'Kolizja z innym miejscem pracy.|Overlap with another workplace.|Перетин зі зміною на іншій роботі.',
  away:'Wolne lub nieobecność w grafiku.|Day off or absence.|Вихідний або відсутність.',
  scan:'Najpierw sprawdź dzień w Smart Scan.|Review this date in Smart Scan first.|Спочатку перевірте цю дату в Smart Scan.',
  same:'Grafik już tak wygląda.|The schedule already matches.|Графік уже такий.',
  empty:'Wybierz zmianę.|Choose a shift.|Виберіть зміну.'
 };
 const byDay=new Map(),picked=new Set();
 plans.forEach((p,i)=>{if(!byDay.has(p.day))byDay.set(p.day,[]);byDay.get(p.day).push(i)});
 for(const ids of byDay.values())ids.sort((i,j)=>plans[i].a-plans[j].a);
 const times=p=>clock(p.a)+' – '+clock(p.b)+(p.b<p.a?' (+1)':'');
 const label=p=>dateLabel(p.day)+' · '+times(p);
 const title=T('Edytuj grafik|Edit schedule|Редагувати графік');
 let month=focus.slice(0,7),groupMode=false;
 function page(name,parent){
  screen('plan',parent);h.textContent=name;h.tabIndex=-1;h.focus({preventScroll:true});h.removeAttribute('tabindex');
 }
 function review(changes,kind,ret){
  const validateEdit=()=>stable()?SmartSchedule131.edit213(w,state.rows,state.look.marks32||{},SmartScan126.relevant(w,state.rows,state.look.marks32||{}),state.look.l4105?.entries||[],changes):{error:'stale'};
  const x=validateEdit();
  page(kind,ret);
  const errors=el('p','error213');errors.role='alert';body.append(errors);
  const showError=result=>{errors.textContent=(result.day&&validDate(result.day)?dateLabel(result.day)+' · ':'')+T(reasons[result.error])};
  if(x.error){showError(x);action('Wróć|Back|Назад',ret,'cancel213','soft30');return}
  note('Sprawdź przed zapisem. Zmieniasz tylko grafik.|Review before saving. Only the schedule will change.|Перевірте перед збереженням. Зміниться лише графік.');
  const summary=el('div','review213');body.append(summary);
  for(const {before,after} of x.diff.sort((a,b)=>a.before.day.localeCompare(b.before.day))){
   const box=el('div','change213');
   if(before.note)box.append(el('b','',before.note));
   box.append(el('small','',label(before)),el('strong','','→ '+label(after)));summary.append(box)
  }
  const saveBtn=action('Zapisz w grafiku|Save schedule|Зберегти графік',()=>{
   if(!saveBtn.isConnected||busy||exiting||recovering645)return;
   const check=validateEdit();
   if(check.error){showError(check);saveBtn.disabled=true;return}
   if(window.Temp8?.enabled&&!navigator.onLine){errors.textContent=T('Do zapisu w sesji tymczasowej potrzebujesz internetu.|Connect to save in this temporary session.|Для збереження в тимчасовому сеансі підключіться до мережі.');return}
   const d=changes[0].day;
   planSave649(check.next,d,()=>{if(saveBtn.isConnected)back(d)})
  },'save213');
  saveBtn.textContent+=' ('+x.diff.length+')';
  action('Anuluj|Cancel|Скасувати',ret,'cancel213','soft30')
 }
 function moveOrSwap(i,d){
  const p=plans[i];
  if(d===p.day){picked.clear();draw();return}
  const targets=byDay.get(d)||[];
  const moveTo=j=>{
   const patch=(i,day)=>({i,day,a:plans[i].a,b:plans[i].b});
   const changes=[patch(i,d)];
   if(j!==undefined)changes.push(patch(j,p.day));
   review(changes,j===undefined?T('Przenieś zmianę|Move shift|Перенести зміну'):T('Zamień zmiany|Swap shifts|Поміняти зміни'),draw)
  };
  if(!targets.length)return moveTo();
  if(targets.length===1)return moveTo(targets[0]);
  chooseOne(d,T('Wybierz zmianę do zamiany|Choose a shift to swap|Виберіть зміну для обміну'),moveTo)
 }
 function chooseOne(d,text,onSelect){
  page(text,draw);body.append(el('p','',dateLabel(d)));
  for(const i of byDay.get(d)){
   const p=plans[i];
   const button=bullet('plan',times(p),()=>onSelect(i),p.note,'shift213-'+i);
   if(picked.has(i))button.prepend(el('b','','✓'))
  }
 }
 function editMany(draft){
  const ids=[...picked],first=plans[ids[0]];
  if(!first)return;
  page(T('Godziny zmian|Shift hours|Час змін'),draw);
  pair(T('Wybrane zmiany|Selected shifts|Вибрані зміни'),String(ids.length));
  const options={set:T('Ustaw wspólne godziny|Set shared times|Задати спільний час'),offset:T('Przesuń o…|Shift by…|Зсунути на…')};
  const mode=field('mode213','Sposób edycji|Edit method|Спосіб редагування',draft?.mode||'set',options);
  const starts=field('start213','Od|Start|Початок',draft?.a||clock(first.a),'time');
  const ends=field('end213','Do|End|Кінець',draft?.b||clock(first.b),'time');
  const deltas={};
  for(const n of [-120,-90,-60,-30,-15,15,30,60,90,120])deltas[(n>0?'+':'')+n]=(n>0?'+':'−')+Math.abs(n)+' '+T('min|min|хв');
  const delta=field('delta213','Przesunięcie|Offset|Зсув',draft?.delta||'+30',deltas);
  const show=()=>{starts.closest('label').hidden=ends.closest('label').hidden=mode.value==='offset';delta.closest('label').hidden=mode.value!=='offset'};
  mode.onchange=show;show();
  action('Sprawdź zmiany|Review shifts|Перевірити зміни',()=>{
   const value={mode:mode.value,a:starts.value,b:ends.value,delta:delta.value};
   const changes=ids.map(i=>{
    const p=plans[i];
    if(mode.value==='set')return {i,day:p.day,a:minutes(starts.id),b:minutes(ends.id)};
    const n=Number(delta.value),day=move(p.day,Math.floor((p.a+n)/1440));
    return {i,day,a:(p.a+n+1440)%1440,b:(p.b+n+1440)%1440}
   });
   review(changes,T('Edycja grupowa|Group edit|Групове редагування'),()=>editMany(value))
  },'preview213');
  for(const i of ids)body.append(el('small','',label(plans[i])))
 }
 function draw(){
  page(title,back);
  if(!stable()){body.append(el('p','',T(reasons.stale)));return}
  const tabs=el('div','plannerSwitch649 mode213');
  for(const [multi,text] of [[false,'Przenieś / zamień|Move / swap|Перенести / обміняти'],[true,'Edycja grupowa|Group edit|Групове редагування']]){
   const tab=btn(T(text),()=>{if(groupMode!==multi){groupMode=multi;picked.clear();draw()}},multi?'group213':'move213');tab.setAttribute('aria-pressed',String(multi===groupMode));tabs.append(tab)
  }
  const monthLine=el('div','month30 plannerMonth653');
  const turn=n=>{const d=date(month+'-01');d.setMonth(d.getMonth()+n);if(!validDate(iso(d)))return;month=iso(d).slice(0,7);draw();$(n<0?'minus213':'plus213').focus({preventScroll:true})};
  const minus=btn('‹',()=>turn(-1),'minus213'),plus=btn('›',()=>turn(1),'plus213');
  minus.disabled=month==='1900-01';plus.disabled=month==='2099-12';
  minus.setAttribute('aria-label',T('Poprzedni miesiąc|Previous month|Попередній місяць'));plus.setAttribute('aria-label',T('Następny miesiąc|Next month|Наступний місяць'));
  monthLine.append(minus,el('b','',monthLabel(month)),plus);
  const hint=el('p','hint213');hint.setAttribute('aria-live','polite');
  const grid=el('div','plannerGrid649 plannerCalendar653 calendar213'),first=date(month+'-01');
  const next=btn('',()=>editMany(),'apply213','primary');next.hidden=!groupMode;
  const clear=btn(T('Wyczyść wybór|Clear selection|Очистити вибір'),()=>{picked.clear();paint()},'clear213','soft30');
  body.append(tabs,monthLine,hint,grid,next,clear);
  const cells=new Map();
  const paint=()=>{
   hint.textContent=groupMode?T('Zaznacz zmiany, aby ustawić lub przesunąć ich godziny.|Select shifts to set or shift their hours.|Виберіть зміни, щоб задати або зсунути час.'):picked.size?label(plans[[...picked][0]])+' · '+T('Wybierz nowy dzień.|Choose a new date.|Виберіть нову дату.'):T('Przeciągnij zmianę lub dotknij dwóch dni. Dwie zmiany zamienią się miejscami.|Drag a shift or tap two dates. Two shifts will swap places.|Перетягніть зміну або торкніться двох дат. Дві зміни поміняються місцями.');
   clear.hidden=!picked.size;next.disabled=!picked.size;
   next.textContent=T('Edytuj godziny|Edit hours|Редагувати час')+' ('+picked.size+')';
   for(const [d,b] of cells)b.setAttribute('aria-pressed',String((byDay.get(d)||[]).some(i=>picked.has(i))))
  };
  const pick=(d,drop=null)=>{
   if(!stable()){hint.textContent=T(reasons.stale);return}
   const ids=byDay.get(d)||[];
   if(!groupMode&&!drop&&picked.size)return moveOrSwap([...picked][0],d);
   if(!ids.length){hint.textContent=T('Wybierz dzień z zaplanowaną zmianą.|Choose a date with a planned shift.|Виберіть день із запланованою зміною.');return}
   const select=i=>{
    if(!groupMode)picked.clear();
    if(picked.has(i))picked.delete(i);else picked.add(i);
    if(drop)return moveOrSwap(i,drop);
    if(ids.length>1)draw();else paint()
   };
   if(ids.length===1)select(ids[0]);else chooseOne(d,T('Wybierz zmianę|Choose a shift|Виберіть зміну'),select)
  };
  for(const label of T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' '))grid.append(el('span','',label));
  for(let i=0;i<(first.getDay()+6)%7;i++)grid.append(el('span'));
  for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
   const d=month+'-'+pad(i),ids=byDay.get(d)||[],p=plans[ids[0]],mark=state.look.marks32?.[d];
   const cell=btn(String(i),()=>pick(d),'day213-'+d,'plannerDay649');
   cell.dataset.date=d;cell.dataset.today=String(d===day());
   const sub=mark?mark===3?'L4':mark===2?T('Urlop|Leave|Відп.'):T('Wolne|Off|Вих.'):ids.length>1?ids.length+'×':p?clock(p.a):'';
   if(sub)cell.append(el('span','',sub));
   cell.setAttribute('aria-label',dateLabel(d)+(mark?' · '+T(reasons.away):'')+ids.map(i=>' · '+times(plans[i])).join(''));
   if(p){cell.classList.add('planned213');if(!groupMode)cell.classList.add('drag213')}
   grid.append(cell);cells.set(d,cell)
  }
  paint();
  if(!groupMode)dragCalendar213(grid,pick)
 }
 draw()
}
function dragCalendar213(grid,pick){
 let drag=null,skip=false;
 const hit=e=>{
  const c=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-date]');
  return c&&grid.contains(c)?c:null
 };
 const clean=()=>{
  if(!drag)return;
  drag.cell.classList.remove('moving213');drag.over?.classList.remove('over213');drag=null
 };
 grid.addEventListener('pointerdown',e=>{
  if(drag){clean();skip=true;return}
  if(!e.isPrimary||e.button!==0)return;
  skip=false;const cell=e.target.closest('.drag213');if(!cell)return;
  try{cell.setPointerCapture(e.pointerId)}catch{return}
  drag={cell,id:e.pointerId,x:e.clientX,y:e.clientY}
 });
 grid.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  if(!skip&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6)return;
  skip=true;drag.cell.classList.add('moving213');
  const over=hit(e);if(drag.over===over)return;
  drag.over?.classList.remove('over213');drag.over=over;over?.classList.add('over213')
 });
 grid.addEventListener('pointerup',e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const source=drag.cell.dataset.date,target=hit(e)?.dataset.date;
  if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>=6)skip=true;
  clean();if(skip&&target&&target!==source)pick(source,target)
 });
 for(const type of ['pointercancel','lostpointercapture'])grid.addEventListener(type,e=>{if(drag?.id===e.pointerId)clean()});
 grid.addEventListener('click',e=>{if(skip&&e.detail){e.preventDefault();e.stopPropagation();skip=false}},true)
}
function batchPicker650(focus,back,after,draft=null){
 if(!draft)draft={mode:'days',month:focus.slice(0,7),days:new Set(),week:new Set(),start:focus,end:focus.slice(0,7)+'-'+pad(new Date(date(focus).getFullYear(),date(focus).getMonth()+1,0).getDate())};
 const reopen=()=>batchPicker650(focus,back,after,draft);
 screen('plan',back);h.textContent=T('Zaplanuj wiele dni|Plan multiple days|Запланувати кілька днів');
 const switches=el('div','plannerSwitch649');
 for(const [mode,label] of [['days','Wybierz dni|Select days|Вибрати дні'],['week','Powtarzaj co tydzień|Repeat weekly|Повторювати щотижня']]){
  const b=btn(T(label),()=>{draft.mode=mode;reopen()},'batchMode650'+mode);b.setAttribute('aria-pressed',String(draft.mode===mode));switches.append(b)
 }body.append(switches);
 const count=el('p','batchCount650');count.id='batchCount650';count.setAttribute('aria-live','polite');
 const next=btn(T('Dalej: godziny zmiany|Next: shift hours|Далі: години зміни'),()=>{const days=chosen();if(days?.length){const y=body.scrollTop;batchEdit650(days,()=>{reopen();body.scrollTop=y},after)}},'batchNext650','primary');
 const chosen=()=>draft.mode==='days'?[...draft.days].sort():P.weekDates650(draft.start,draft.end,draft.week);
 const update=()=>{const ds=chosen();count.textContent=ds===null?T('Wybierz poprawny zakres do 366 dni.|Choose a valid range of up to 366 days.|Виберіть коректний період до 366 днів.'):T('Wybrane dni|Selected days|Вибрані дні')+': '+ds.length;next.disabled=!ds?.length};
 if(draft.mode==='days'){
  note('Dotknij dowolnych dni. Możesz przejść do innego miesiąca bez utraty wyboru.|Tap any dates. You can move to another month without losing your selection.|Торкніться дат. Можна перейти до іншого місяця без втрати вибору.');
  const jump=n=>{const d=date(draft.month+'-01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){const y=body.scrollTop;draft.month=iso(d).slice(0,7);reopen();body.scrollTop=y}};
  const line=el('div','month30'),previous=btn('‹',()=>jump(-1),'batchPrevMonth650'),following=btn('›',()=>jump(1),'batchNextMonth650');
  previous.setAttribute('aria-label',T('Poprzedni miesiąc|Previous month|Попередній місяць'));following.setAttribute('aria-label',T('Następny miesiąc|Next month|Наступний місяць'));
  line.append(previous,el('b','',monthLabel(draft.month)),following);body.append(line);
  const grid=el('div','plannerGrid649'),first=date(draft.month+'-01'),marks=P.planMonth(work(),draft.month).days,worked=summary(draft.month).days;
  for(const name of T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' '))grid.append(el('span','',name));
  for(let i=0;i<(first.getDay()+6)%7;i++)grid.append(el('span'));
  for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
   const d=draft.month+'-'+pad(i),b=btn(String(i),()=>{if(draft.days.has(d))draft.days.delete(d);else if(draft.days.size<366)draft.days.add(d);else return alert(T('Maksymalnie 366 dni na raz.|Maximum 366 days at once.|Максимум 366 днів за раз.'));b.setAttribute('aria-pressed',String(draft.days.has(d)));update()},'batchDay650-'+d,'plannerDay649 batchDay650');
   b.setAttribute('aria-pressed',String(draft.days.has(d)));b.setAttribute('aria-label',dateLabel(d)+(worked.has(d)?' · '+T('Praca|Worked|Робота'):'')+(marks.has(d)?' · '+T('Plan|Planned|План'):''));
   if(worked.has(d)||marks.has(d)){const mark=el('span','plannerMarks649');if(worked.has(d))mark.append(el('i','worked649'));if(marks.has(d))mark.append(el('i','planned649'));b.append(mark)}grid.append(b)
  }body.append(grid);
  const legend=el('div','plannerLegend649');for(const [cls,label] of [['worked649','Przepracowane|Worked|Відпрацьовано'],['planned649','Zaplanowane|Planned|Заплановано']]){const e=el('span');e.append(el('i',cls),el('span','',T(label)));legend.append(e)}body.append(legend);
  body.append(btn(T('Wyczyść wszystkie zaznaczenia|Clear all selections|Очистити весь вибір'),()=>{draft.days.clear();reopen()},'batchClear650','soft30'))
 }else{
  note('Wybierz okres i dni tygodnia. Zapiszemy konkretne zmiany w tym okresie.|Choose a period and weekdays. Shifts will be created for that period.|Виберіть період і дні тижня. Зміни буде створено в цьому періоді.');
  const a=field('batchStart','Od dnia|From date|З дати',draft.start,'date'),b=field('batchEnd','Do dnia (włącznie)|Through date (inclusive)|До дати (включно)',draft.end,'date');
  const grid=el('div','plannerGrid649 batchWeek650');
  const labels=T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' '),long=T('Poniedziałek Wtorek Środa Czwartek Piątek Sobota Niedziela|Monday Tuesday Wednesday Thursday Friday Saturday Sunday|Понеділок Вівторок Середа Четвер П’ятниця Субота Неділя').split(' ');
  for(let i=0;i<7;i++){const e=btn(labels[i],()=>{if(draft.week.has(i))draft.week.delete(i);else draft.week.add(i);refreshWeek()},'batchWeek650-'+i,'plannerDay649 batchDay650');e.setAttribute('aria-label',long[i]);grid.append(e)}
  const refreshWeek=()=>{for(const [i,e] of [...grid.children].entries())e.setAttribute('aria-pressed',String(draft.week.has(i)));update()};
  body.append(grid);
  const quick=el('div','batchQuick650');for(const [label,days] of [['Pn–Pt|Mon–Fri|Пн–Пт',[0,1,2,3,4]],['Weekend|Weekend|Вихідні',[5,6]],['Wszystkie|All|Усі',[0,1,2,3,4,5,6]]])quick.append(btn(T(label),()=>{draft.week=new Set(days);refreshWeek()},'batchQuick650-'+days.length,'soft30'));body.append(quick);
  for(const input of [a,b])input.addEventListener('input',()=>{draft.start=a.value;draft.end=b.value;update()});
  refreshWeek()
 }
 body.append(count,next);update()
}
function batchEdit650(dates,back,after){
 screen('plan',back);h.textContent=T('Ustaw godziny zmian|Set shift hours|Встановити години змін');
 const presets=el('div','plannerPresets649');body.append(presets);
 const a=field('batchA','Od|Start|Від','08:00','time'),b=field('batchB','Do|End|До','16:00','time'),n=field('batchNote','Opis (opcjonalnie)|Note (optional)|Опис (необов’язково)','');n.maxLength=200;
 let color='accent',appliedName='';
 const status=el('section','batchPreview650'),info=el('p','plannerTime649'),result=el('strong'),warning=el('p'),details=el('details','plannerInfo649'),title=el('summary'),accepted=el('p'),rejected=el('p');
 result.setAttribute('aria-live','polite');warning.setAttribute('aria-live','polite');title.textContent=T('Zobacz daty|Show dates|Переглянути дати');details.append(title,accepted,rejected);status.append(info,result,warning,details);body.append(status);
 const compute=()=>P.planBatch650(work(),state.rows,dates,{a:minutes(a.id),b:minutes(b.id),note:n.value,color649:color});
 const submit=btn(T('Zapisz zmiany|Save shifts|Зберегти зміни'),()=>{try{
  const x=compute();if(!a.value||!b.value||!x?.add.length||x.full)return;
  const w=structuredClone(work());w.plans.push(...x.add);planSave649(w,x.add[0].day,()=>after(selected))
 }catch(e){alert(e.message)}},'batchSave650','primary');body.append(submit);
 const refresh=()=>{
  const x=a.value&&b.value?compute():null,y=x?.add.length||0,skips=x?.blocked.length||0;
  info.textContent=x?clock(minutes(a.id))+' – '+clock(minutes(b.id))+(minutes(b.id)<minutes(a.id)?' · '+T('Koniec następnego dnia|Ends next day|Кінець наступного дня'):''):T('Sprawdź godziny zmiany.|Check shift hours.|Перевірте години зміни.');
  result.textContent=T('Nowe zmiany|New shifts|Нові зміни')+': '+y+(x?' · '+duration(y*((minutes(b.id)-minutes(a.id)+1440)%1440)):'');
  warning.textContent=x?.full?T('Osiągnięto limit zapisanych planów.|Saved plan limit reached.|Досягнуто ліміту збережених планів.'):skips?T('Pominięte dni (kolizje lub zakres dat)|Skipped days (overlap or date limit)|Пропущені дні (перетин або межа дат)')+': '+skips+'. '+T('Istniejące wpisy pozostaną bez zmian.|Existing entries stay unchanged.|Наявні записи не зміняться.'):'';
  accepted.textContent=x?.add.length?T('Do zapisania|To save|До збереження')+': '+x.add.map(p=>p.day).join(', '):'';
  rejected.textContent=skips?T('Pominięte|Skipped|Пропущено')+': '+x.blocked.map(p=>p.day).join(', '):'';
  submit.disabled=!y||x.full;submit.textContent=T('Zapisz zmiany|Save shifts|Зберегти зміни')+' ('+y+')'+(skips?' · '+T('Pomiń|Skip|Пропустити')+' '+skips:'')
 };
 for(const t of templates649(work())){const e=btn(t.name,()=>{a.value=clock(t.a);b.value=clock(t.b);window.DateRoll667?.refresh(a);window.DateRoll667?.refresh(b);if(!n.value||n.value===appliedName)n.value=t.name;appliedName=t.name;color=t.color;for(const p of presets.children)p.setAttribute('aria-pressed',String(p===e));refresh()},undefined,'plannerPreset649');e.dataset.planColor=t.color;e.setAttribute('aria-pressed','false');e.append(el('small','',clock(t.a)+' – '+clock(t.b)));presets.append(e)}
 for(const e of [a,b])e.addEventListener('input',()=>{for(const p of presets.children)p.setAttribute('aria-pressed','false');refresh()});refresh()
}
function templateList649(back){
 screen('plan',back);h.textContent=T('Szablony zmian|Shift templates|Шаблони змін');
 for(const [i,t] of templates649(work()).entries()){const b=bullet('plan',t.name,()=>templateEdit649(i,back),clock(t.a)+' – '+clock(t.b)+' · '+duration((t.b-t.a+1440)%1440));b.dataset.planColor=t.color}
 action('+ Nowy szablon|+ New template|+ Новий шаблон',()=>templateEdit649(-1,back),'newTemplate649')
}
function templateEdit649(i,back){
 const list=()=>templateList649(back);screen('plan',list);h.textContent=T('Edytuj szablon|Edit template|Редагувати шаблон');
 const all=templates649(work()),t=all[i]||{name:'',a:480,b:960,color:'accent'};
 const n=field('templateName','Nazwa|Name|Назва',t.name),a=field('templateA','Od|Start|Від',clock(t.a),'time'),b=field('templateB','Do|End|До',clock(t.b),'time');n.maxLength=40;
 const c=field('templateColor','Kolor|Color|Колір',t.color,{accent:T('Kolor motywu|Theme accent|Колір теми'),violet:T('Fioletowy|Purple|Фіолетовий'),blue:T('Niebieski|Blue|Синій'),green:T('Zielony|Green|Зелений')});
 action('Zapisz szablon|Save template|Зберегти шаблон',()=>{const x={name:n.value.trim(),a:minutes(a.id),b:minutes(b.id),color:c.value};check(a.value&&b.value&&P.validTemplate649(x)&&(!all.some((v,j)=>j!==i&&v.name.toLowerCase()===x.name.toLowerCase()))&&(i>=0||all.length<24));const w=structuredClone(work());w.templates649=structuredClone(all);if(i<0)w.templates649.push(x);else w.templates649[i]=x;planSave649(w,selected,list)},'saveTemplate649');
 if(i>=0)action('Usuń szablon|Delete template|Видалити шаблон',()=>{if(!confirm(T('Usunąć szablon? Zapisane plany pozostaną bez zmian.|Delete template? Saved plans stay unchanged.|Видалити шаблон? Збережені плани не зміняться.')))return;const w=structuredClone(work());w.templates649=all.filter((_,j)=>j!==i);planSave649(w,selected,list)},'deleteTemplate649','danger30')
}
function planEdit(i,back,initial=selected,after=null){
 screen('plan',back);h.textContent=i<0?T('Zaplanuj zmianę|Plan shift|Запланувати зміну'):T('Edytuj plan|Edit plan|Редагувати план');const w=work(),p=w.plans[i]||{day:initial,a:480,b:960};let color=p.color649||'accent',appliedName='';
 const presets=el('div','plannerPresets649');body.append(presets);
 const d=field('day','Data|Date|Дата',p.day,'date'),a=field('a','Od|Start|Від',clock(p.a),'time'),b=field('b','Do|End|До',clock(p.b),'time'),n=field('note','Opis (opcjonalnie)|Note (optional)|Опис (необов’язково)',p.note);n.maxLength=200;
 const info=el('p','plannerTime649');body.append(info);
 const showDuration=()=>{const x=minutes(a.id),y=minutes(b.id);info.textContent=a.value&&b.value&&x!==y?duration((y-x+1440)%1440)+(y<x?' · '+T('Koniec następnego dnia|Ends next day|Кінець наступного дня'):''):''};
 for(const t of templates649(w)){const button=btn(t.name,()=>{a.value=clock(t.a);b.value=clock(t.b);window.DateRoll667?.refresh(a);window.DateRoll667?.refresh(b);if(!n.value||n.value===appliedName)n.value=t.name;appliedName=t.name;color=t.color;for(const e of presets.children)e.setAttribute('aria-pressed',String(e===button));showDuration()},undefined,'plannerPreset649');button.dataset.planColor=t.color;button.setAttribute('aria-pressed','false');button.append(el('small','',clock(t.a)+' – '+clock(t.b)));presets.append(button)}
 for(const e of [a,b])e.addEventListener('input',()=>{for(const t of presets.children)t.setAttribute('aria-pressed','false');showDuration()});showDuration();
 function get(){const x={day:d.value,a:minutes(a.id),b:minutes(b.id),note:n.value,color649:color,...(p.actual651!==undefined?{actual651:p.actual651}:{})};check(validDate(x.day)&&integer(x.a,1439)&&integer(x.b,1439)&&x.a!==x.b&&a.value&&b.value&&(!(x.b<x.a&&x.b>0)||validDate(move(x.day,1))));const [s,e]=range(x);if(w.plans.some((q,j)=>{const [l,r]=range(q);return i!==j&&l<e&&r>s}))throw Error(T('Ten plan pokrywa się z inną zmianą.|This plan overlaps another shift.|Цей план перетинається з іншою зміною.'));return x}
 function apply(x){if(!after)return update('plans',i,x,x?.day||selected);const next=structuredClone(work());if(i<0)next.plans.push(x);else if(x)next.plans[i]=x;else next.plans.splice(i,1);planSave649(next,x?.day||selected,()=>after(x?.day))}
 action('Zapisz plan|Save plan|Зберегти план',()=>apply(get()));
 if(i>=0){
 const actual=actualFor651(p);
 if(actual)note('Plan zatwierdzony. Usunięcie planu nie usunie wpisu pracy.|Plan confirmed. Deleting the plan does not delete the logged shift.|План підтверджено. Видалення плану не видаляє запис роботи.');
 action(actual?'Edytuj faktyczny wpis|Edit logged shift|Редагувати запис':'Zatwierdź zapisany plan|Confirm saved plan|Підтвердити збережений план',()=>confirmPlan651(i,p,after||back),'actual30','soft30');
 action('Usuń plan|Delete plan|Видалити план',()=>{if(confirm(T('Usunąć plan? Faktyczny wpis pozostanie bez zmian.|Delete plan? The logged shift stays unchanged.|Видалити план? Фактичний запис не зміниться.')))apply(null)},'delete30','danger30')
 }
}
function rows(z){return reportModel670(z).sections.flatMap(g=>g.rows.map(x=>[x.name,reportFmt670(x),x.strong]))}
// Monthly report: all figures come from the existing payroll result, never recomputed here.
function reportModel670(z){
 const group=(title,rows)=>({title:T(title),rows:rows.map(([name,value,unit='PLN',estimate=false,strong=false])=>({name:T(name),value,unit,estimate,strong}))});
 const est=z.estimated,known=!!(z.absence172?.review||z.days.size||z.items.length||z.net||z.tips||z.paid||z.advance||z.separate||z.l4?.days||z.vacation119);
 const balance=z.balance<0?'Nadwyżka wypłaty|Overpayment|Переплата':'Pozostało do wypłaty|Outstanding|Залишок до виплати';
 return {known,progress:z.due>0?Math.max(0,Math.min(1,z.paid/z.due)):null,status:!known?'empty':z.balance<0?'over':z.balance>0?'due':'done',sections:[
  group('Podsumowanie|Summary|Підсумок',[
   ['Netto bez napiwków|Net excluding tips|Нетто без чайових',z.net,'PLN',est,true],['Czas pracy|Hours worked|Час роботи',z.minutes,'min'],['Dni pracy|Workdays|Робочі дні',z.days.size,'count'],['Napiwki osobno|Tips separately|Чайові окремо',z.tips],['Zarobek z napiwkami|Earnings with tips|Разом з чайовими',z.net+z.tips,'PLN',est],...(z.vacation119?[['Oznaczone dni urlopu|Marked leave days|Позначені дні відпустки',z.vacation119,'count'],['Urlop · dodatkowe netto|Leave · additional net|Відпустка · додаткове нетто',z.vacation?.net||0,'PLN',!!z.vacation?.estimated],['Godziny urlopowe rozliczone|Settled leave hours|Розраховані години відпустки',z.vacation?.minutes||0,'min'],['Dni do rozliczenia|Days awaiting settlement|Дні до розрахунку',z.vacation?.pending||0,'count'],...(z.vacation?.appliedNet||z.vacation?.appliedGross||z.vacation?.blocked?[['Potrącenie urlopu netto|Leave reduction net|Утримання відпустки нетто',z.vacation.appliedNet||0],['Potrącenie urlopu brutto|Leave reduction gross|Утримання відпустки брутто',z.vacation.appliedGross||0],['Potrącenia do sprawdzenia|Reductions to review|Утримання для перевірки',z.vacation.blocked||0,'count']]:[])]:[])]),
  ...(z.absence172?.review?[group('Nieobecności do sprawdzenia|Absences to review|Відсутності для перевірки',[
   ['Dni L4 bez rozliczenia|Sick dates without record|Дні лікарняних без запису',z.absence172.l4.missing,'count'],['Nakładające się dni L4 i urlopu|Overlapping sick and leave days|Перетин лікарняних і відпустки',z.absence172.overlap,'count']
  ])]:[]),
  ...(z.vacation?.types&&Object.keys(z.vacation.types).length?[group('Rodzaje urlopu / nieobecności|Leave types|Види відпустки',Object.entries(z.vacation.types).map(([t,n])=>[typeof leaveLabels121!=='undefined'&&leaveLabels121[t]?leaveLabels121[t].join('|'):'Urlop|Leave|Відпустка',n,'count']))]:[]),
  group('Składniki wynagrodzenia|Pay breakdown|Складові зарплати',[
   ['Podstawa|Base|База',z.base,'PLN',est],['Nadgodziny|Overtime|Понаднормові',z.ot,'min'],['Godziny nocne|Night hours|Нічні години',z.night,'min'],['Dodatek za nadgodziny|Overtime premium|Доплата за понаднормові',z.overtimePay,'PLN',est],['Dodatek nocny|Night premium|Нічна доплата',z.nightPay,'PLN',est],['Premie i dodatki|Bonuses and extras|Премії й доплати',z.premium,'PLN',est],['Zlecenia i prowizje|Jobs and commissions|Замовлення й комісії',z.commission,'PLN',est],...(z.piece167?[['w tym jednostki / zadania|of which units / tasks|з них одиниці / завдання',z.piece167,'PLN',est]]:[]),...(z.sales167?[['w tym prowizje|of which commissions|з них комісії',z.sales167,'PLN',est]]:[]),...(z.delivery167?[['w tym dowozy|of which deliveries|з них доставка',z.delivery167,'PLN',est]]:[]),['Potrącenia|Deductions|Утримання',-z.minus],['Korekta|Adjustment|Корекція',z.correct]]),
  ...(z.rules170?[group('Reguły wynagrodzenia · wliczone w składniki|Pay rules · included in breakdown|Правила оплати · включено до складових',[
    ['Sprzedaż oznaczona do reguł (obrót)|Sales enrolled in rules (turnover)|Продажі за правилами (оборот)',z.rules170.sales],
    [z.rules170.gross?'Prowizja automatyczna brutto|Automatic gross commission|Автоматична комісія брутто':'Prowizja automatyczna netto|Automatic net commission|Автоматична комісія нетто',z.rules170.commission],
    ...z.rules170.bonuses.map((b,i)=>[(z.rules170.gross?'Premia brutto|Gross bonus|Премія брутто':'Premia netto|Net bonus|Премія нетто').split('|').map(x=>x+' '+(i+1)).join('|'),b.value,'PLN',b.blocked])
  ])]:[]),
  group('Rozliczenie wypłaty|Payment statement|Розрахунок виплати',[
   ['Zaliczki|Advances|Аванси',-z.advance],[z.l4?.external?'Poza przelewem pracodawcy|Outside employer transfer|Поза переказом роботодавця':'Wypłacono osobno|Paid separately|Виплачено окремо',-z.separate-(z.l4?.external||0),'PLN',est],['Oczekiwany przelew|Expected transfer|Очікуваний переказ',z.due,'PLN',est],['Otrzymane przelewy|Transfers received|Отримані перекази',z.paid],[balance,Math.abs(z.balance),'PLN',est,true],...(z.received167!==undefined?[['Łącznie otrzymano wg zapisów|Total received per records|Разом отримано за записами',z.received167,'PLN',est]]:[])]),
  ...(z.l4?[group('Zwolnienie L4|Sick leave|Лікарняний',[['Dni L4|Sick days|Дні лікарняних',z.l4.days,'count'],[z.l4.estimated?'Świadczenie netto (szacunek)|Net benefit (estimate)|Виплата нетто (оцінка)':'Świadczenie netto|Net benefit|Виплата нетто',z.l4.net],['Pomniejszenie brutto|Gross reduction|Зменшення брутто',z.l4.appliedGross],['Pomniejszenie netto|Net reduction|Зменшення нетто',z.l4.appliedNet],['Świadczenie wypłacane osobno|Benefit paid separately|Окрема виплата',z.l4.external],['Otrzymano osobno|Received separately|Отримано окремо',z.l4.received],['Saldo osobnego świadczenia|Separate benefit balance|Залишок окремої виплати',z.l4.outstanding],['Nierozliczone okresy|Unsettled periods|Нерозраховані періоди',z.l4.pending,'count'],['Pomniejszenia do sprawdzenia|Reductions to review|Зменшення для перевірки',z.l4.blocked,'count'],...(z.l4.split?[['Dni wynagrodzenia chorobowego|Sick pay days|Дні лікарняної зарплати',z.l4.split.wage,'count'],['Dni zasiłku|Benefit days|Дні допомоги',z.l4.split.benefit,'count'],['Dni bez świadczenia|Unpaid days|Дні без виплати',z.l4.split.unpaid,'count'],['Dni nieustalone|Unclassified days|Невизначені дні',z.l4.days-z.l4.split.confirmed,'count']]:[])])]:[])
 ]}
}
const reportFmt670=x=>(x.estimate?'≈ ':'')+(x.unit==='min'?duration(x.value):x.unit==='count'?String(x.value):money(x.value||0));
function reportDetails670(title,build){
 const snapshot=state;
 const box=el('details','reportDetails670'),header=el('summary','',title),content=el('div','reportBody670');let made=false;
 box.append(header,content);box.addEventListener('toggle',()=>{if(box.open&&!made){if(masked||snapshot!==state){content.replaceChildren(el('p','',T('Dane się zmieniły. Otwórz raport ponownie.|Data changed. Reopen the report.|Дані змінилися. Відкрийте звіт знову.')));return}made=true;build(content)}});body.append(box);return box
}
function reportPeriod670(z,p){return p.r.only50?T('Czas pracy|Duration|Тривалість'):clock(p.a)+' – '+clock(p.b)}
const reportExportLabel670=()=>T('Eksport raportu|Export report|Експорт звіту');
function report(parent=null){
 if(masked)return guard(()=>{});
 screen('report',parent);rev=state.rev;const back=()=>report(parent);h.textContent=T('Raport miesięczny|Monthly report|Місячний звіт');nav(back);
 const z=summary(),m=reportModel670(z),snapshot=state,top=el('div','reportHero670'),main=m.sections[0].rows;
 top.append(el('span','reportWork670',work().name),el('small','',main[0].name),el('strong','',reportFmt670(main[0])));
 const metric=el('div','reportMetrics670');
 for(const x of [main[1],main[2],...(z.tips?[main[3]]:[])]){const card=el('div');card.append(el('small','',x.name),el('b','',reportFmt670(x)));metric.append(card)}
 top.append(metric);if(z.vacation119)top.append(el('small','',T('Urlop · dni / rozliczenie|Leave · dates / settlement|Відпустка · дні / розрахунок')+' · '+z.vacation119+' · '+money(z.vacation?.net||0)));if(z.tips)top.append(el('small','reportTip670',main[4].name+' · '+reportFmt670(main[4])));body.append(top);
 if(z.estimated)note('Kwoty netto są szacunkiem na podstawie zapisanych warunków.|Net amounts are estimated from saved terms.|Нетто оцінено за збереженими умовами.');
 if(z.fixed)note('Podstawa ze stałej pensji kierowcy.|Base from fixed driver salary.|База з окладу водія.');
 const pay=el('div','reportPay670'),pr=m.sections.find(g=>g.title===T('Rozliczenie wypłaty|Payment statement|Розрахунок виплати')).rows,headline=el('div','reportStatus670');headline.dataset.status=m.status;
 const status={empty:'Brak zapisów do rozliczenia|No entries to settle|Немає записів для розрахунку',due:'Do wypłaty|Outstanding|До виплати',over:'Nadwyżka wypłaty|Overpayment|Переплата',done:'Brak pozostałej kwoty|No amount outstanding|Немає залишку'}[m.status];
 headline.append(el('small','',(z.estimated?'≈ ':'')+T(status)),el('strong','',m.status==='empty'?'—':reportFmt670(pr[4])));pay.append(headline);
 const received=el('div','reportPayRows670');for(const x of [pr[2],pr[3]]){const card=el('div');card.append(el('small','',x.name),el('b','',reportFmt670(x)));received.append(card)}pay.append(received);
 if(m.progress!==null){const bar=el('progress');bar.max=1;bar.value=m.progress;bar.setAttribute('aria-label',T('Otrzymana część przelewu|Share of transfer received|Отримана частина переказу'));pay.append(bar)}
 if(z.advance||z.separate||z.l4?.external){for(const x of pr.slice(0,2))if(x.value)pair(x.name,reportFmt670(x),'',pay)}
 if(on('paid'))pay.append(btn(T('＋ Zapisz otrzymaną wypłatę|＋ Log pay received|＋ Записати отриману виплату'),()=>item('paid',-1,back),'go30paid','soft30'));body.append(pay);
 if(typeof Finance132!=='undefined'){const m=financeMonth132(z.k,day());if(m.data)pair(T('Smart · stan rozliczenia|Smart · settlement status|Smart · стан розрахунку'),automationLabel173(m.automation173))}
 settlementPanel168(z,back);
 // Expensive detail lists are mounted only when opened; retain the legacy entry editor.
 if(z.l4){const group=m.sections.find(g=>g.title===T('Zwolnienie L4|Sick leave|Лікарняний'));const l4card=el('div','reportPay670');l4card.append(el('b','',T('Zwolnienie L4|Sick leave|Лікарняний')));for(const x of [group.rows[1],group.rows[4],group.rows[5],group.rows[6]])pair(x.name,reportFmt670(x),'',l4card);body.append(l4card);reportDetails670(group.title,target=>{for(const x of group.rows)pair(x.name,reportFmt670(x),'',target);target.append(btn(T('Otwórz L4|Open sick leave|Відкрити лікарняні'),()=>{dlg.close();window.L4105.showHistory()},'reportL4106','soft30'))});if(z.l4.pending||z.l4.blocked)note('L4 wymaga uzupełnienia kwot lub weryfikacji pomniejszenia. Podsumowanie może być niepełne.|Sick leave needs amounts or reduction review. Summary may be incomplete.|Лікарняний потребує сум або перевірки. Підсумок може бути неповним.')}
 const components=m.sections.find(g=>g.title===T('Składniki wynagrodzenia|Pay breakdown|Складові зарплати'));reportDetails670(components.title,target=>{for(const x of components.rows)pair(x.name,reportFmt670(x),'',target)});
 if(z.estimated)reportDetails670(T('Przeliczenie brutto i założenia|Gross conversion and assumptions|Перерахунок брутто й припущення'),target=>{breakdown(z.tax,target);target.append(el('p','',T('Kwoty netto podane ręcznie pozostają bez zmian. Przy mieszanych stawkach szacujemy brutto podstawy. Podatek według ostatnich warunków miesiąca.|Manual net amounts stay fixed. For mixed rates we estimate gross base. Last monthly terms apply.|Введені нетто зберігаються. Для змішаних ставок оцінюємо базу брутто за останніми умовами місяця.')));disclaimer(z.k,target)});
 reportDetails670(T('Wpisy finansowe|Pay entries|Фінансові записи')+' · '+z.items.length,target=>{if(z.items.length)itemRows(z,back,target);else target.append(el('p','',T('Brak wpisów finansowych.|No pay entries.|Немає фінансових записів.')));bullet('list',name('list'),()=>entries(back),T('Przeglądaj i dodawaj wpisy|Browse and add entries|Переглядайте й додавайте записи'),'go30list',target)});
 reportDetails670(T('Zapisane godziny|Logged hours|Записані години')+' · '+z.pieces.length,target=>{if(!z.pieces.length)target.append(el('p','',T('Brak zapisanych zmian.|No logged shifts.|Немає записаних змін.')));for(const p of z.pieces)pair(p.d+' · '+reportPeriod670(z,p),duration(p.n),'',target)});
 if(typeof Finance132!=='undefined')choose('finance',()=>finance132(back));
 if(typeof DataAudit133!=='undefined')choose('audit',()=>audit133(back));
 const actions=el('div','reportActions670');if(on('plan'))bullet('plan',name('plan'),()=>plan(back),T('Prognoza|Forecast|Прогноз')+' · '+(forecast().estimated?'≈ ':'')+money(forecast().net),'go30plan',actions);
 if(on('history'))bullet('history',name('history'),()=>history(back),'','go30history',actions);body.append(actions);
 const exportBox=el('div','reportExport670');exportBox.append(el('h3','',reportExportLabel670()));
 const addCheck=(text,checked)=>{const label=el('label','check30',T(text)),input=el('input');input.type='checkbox';input.checked=checked;label.append(input);exportBox.append(label);return {label,input}};
 const detail=addCheck('Dołącz wpisy i godziny|Include entries and hours|Додати записи й години',true),notes=addCheck('Dołącz prywatne opisy wpisów|Include private entry notes|Додати приватні описи записів',false);
 detail.input.onchange=()=>{notes.label.hidden=!detail.input.checked};const actionsExport=el('div','reportExportButtons670');
 const exportNow=format=>{if(masked)return guard(()=>{});if(state!==snapshot||M()!==z.k){alert(T('Dane się zmieniły. Odświeżono raport — wybierz eksport ponownie.|Data changed. Report refreshed — choose export again.|Дані змінилися. Звіт оновлено — виберіть експорт знову.'));back();return}const options={detail:detail.input.checked,notes:detail.input.checked&&notes.input.checked};try{if(format==='pdf')pdf(z,options);else csv670(z,options)}catch(e){alert(T('Nie udało się przygotować pliku.|Could not prepare the file.|Не вдалося створити файл.'))}};
 if(on('pdf'))actionsExport.append(btn('PDF',()=>exportNow('pdf'),'go30pdf','primary'));
 actionsExport.append(btn('CSV',()=>exportNow('csv'),'reportCsv670','soft30'));exportBox.append(actionsExport);body.append(exportBox)
}
// Finanse Pro uses the same book as the calendar and reports; no new ledger.
let financeSource132,financeCache132=new Map(),financeMarks132=new Map();
function financeMonth132(k,today=day()){
 if(financeSource132!==state){financeSource132=state;financeCache132=new Map();financeMarks132=new Map();for(const [d,v] of Object.entries(state.look.marks32||{}))if(v===3){const k=d.slice(0,7);financeMarks132.set(k,(financeMarks132.get(k)||0)+1)}}
 const key=k+'|'+today;if(financeCache132.has(key))return financeCache132.get(key);
 if(financeCache132.size>36)financeCache132.clear();
 const z=summary(k);
 const m=Finance132.month(z,today,{missingL4:(financeMarks132.get(k)||0)>(z.l4?.days||0),missingLeave:(z.vacation119||0)>(z.vacation?.days||0)});
 financeCache132.set(key,m);return m
}
function financeHistory132(k,n,today=day()){
 const end=k<today.slice(0,7)?k:Finance132.previous(today.slice(0,7)),rows=[];
 if(end)for(let i=0;i<n;i++){const m=Finance132.previous(end,i);if(m)rows.push(financeMonth132(m,today))}
 return {rows,...Finance132.history(rows)}
}
function financeStatus132(m){
 const labels={empty:'Brak zapisów|No records|Немає записів',incomplete:'Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок',open:'Miesiąc lub termin w toku|Month or payment period still open|Місяць або строк виплати триває',unrecorded:'Brak zapisanego przelewu|No transfer recorded|Переказ не записано',difference:'Różnica w zapisach|Difference in records|Різниця в записах',matched:'Kwoty zgodne w zapisach|Recorded amounts match|Записані суми збігаються'};
 return T(labels[m])
}
function financeTrendRows159(h){return Finance132.trendRows159(Finance132.trend159(h.rows),T,monthLabel,money,duration,v=>v.toLocaleString(appLang312))}
function absenceRows172(a){
 if(!a||!(a.l4.days||a.l4.marked||a.leave.days||a.review))return [];
 const rows=[];
 for(const [x,label] of [[a.l4,'L4'],[a.leave,T('Urlop|Leave|Відпустка')]]){
  if(!(x.days||x.marked||x.missing||x.pending||x.blocked))continue;
  rows.push([label+' · '+T('dni|days|дні'),String(Math.max(x.days,x.marked||0))]);
  if(x.grossDeduction||x.netDeduction)rows.push([label+' · '+T('potrącenia netto / brutto|reductions net / gross|відрахування нетто / брутто'),money(x.netDeduction)+' / '+money(x.grossDeduction)]);
  if(x.unmarked)rows.push([label+' · '+T('Brak oznaczenia w kalendarzu|Missing calendar mark|Немає позначки в календарі'),String(x.unmarked)]);
  if(x.missing||x.unmarked||x.pending||x.blocked)rows.push([label+' · '+T('Status|Status|Статус'),T('Wymaga uzupełnienia lub sprawdzenia|Needs completion or review|Потребує доповнення або перевірки')]);
 }
 rows.push([T('Rozliczenie nieobecności|Absence settlement|Розрахунок відсутностей'),a.review?T('Do sprawdzenia|Needs review|Для перевірки'):T('Według zapisów|Based on records|За записами')]);
 if(a.overlap||a.duplicateSick||a.workOverlap)rows.push([T('Nakładające się nieobecności lub praca|Overlapping absences or work|Перетин відсутностей або роботи'),T('Sprawdź daty|Review dates|Перевірте дати')]);
 if(a.autoConflict||a.mixedDeduction)rows.push([T('Łączenie potrąceń|Combined reductions|Поєднання відрахувань'),T('Sprawdź podstawę i zapisane kwoty|Review basis and recorded amounts|Перевірте базу та записані суми')]);
 return rows
}
function automationLabel173(a){
 const labels={empty:'Brak zapisów|No records|Немає записів',incomplete:'Uzupełnij rozliczenie|Complete settlement|Доповніть розрахунок',allocation:'Sprawdź przypisanie wypłat|Review allocation|Перевірте прив’язку виплат',deadline:'Sprawdź miniony termin|Review past deadline|Перевірте минулу дату',review:'Porównaj zapisane kwoty|Compare recorded amounts|Порівняйте записані суми',estimate:'Kwoty szacunkowe lub nieustalone|Estimated or unknown amounts|Орієнтовні або невідомі суми',matched:'Zgodność zapisanych kwot|Recorded amounts match|Записані суми збігаються',open:'Rozliczenie otwarte|Settlement open|Розрахунок відкритий'};
 return T(labels[a.status]||labels.open)
}
function financeRows132(m){
 const f=(v,estimate=false)=>(estimate?'≈ ':'')+money(v);
 return [
 [T('Netto bez napiwków|Net excluding tips|Нетто без чайових'),f(m.net,m.estimated||m.incomplete)],
 [T('Napiwki|Tips|Чайові'),f(m.tips)],
 ...absenceRows172(m.absence172),
 ...(m.automation173&&m.data?[[T('Smart · stan rozliczenia|Smart · settlement status|Smart · стан розрахунку'),automationLabel173(m.automation173)],...(m.automation173.matches?[[T('Proponowane przypisania|Suggested allocations|Пропоновані прив’язки'),String(m.automation173.matches)]]:[]),...(m.automation173.overdue.length?[[T('Minione terminy do sprawdzenia|Past deadlines to review|Минулі дати для перевірки'),m.automation173.overdue.map(dateLabel).join(', ')]]:[])]:[]),
 ...(m.rules170?[[T('Obrót do reguł (nie zarobek)|Sales for rules (not earnings)|Оборот для правил (не заробіток)'),f(m.rules170.sales)],[T(m.rules170.gross?'Prowizja i premie automatyczne brutto|Automatic gross commission and bonuses|Автоматичні комісії та премії брутто':'Prowizja i premie automatyczne netto|Automatic net commission and bonuses|Автоматичні комісії та премії нетто'),f(m.rules170.commission+m.rules170.bonuses.reduce((n,b)=>n+b.value,0))]]:[]),
 ...(m.deductions?[[T('Zapisane potrącenia netto|Logged net deductions|Записані відрахування нетто'),f(m.deductions)]]:[]),
 [T('Łącznie z napiwkami|Total with tips|Разом із чайовими'),f(m.total,m.estimated||m.incomplete)],
 [T('Oczekiwany przelew wg zapisów|Expected transfer per records|Очікуваний переказ за записами'),f(m.due,m.estimated||m.incomplete)],
 [T('Zarejestrowane przelewy|Logged transfers|Записані перекази'),f(m.paid)],
 [T('Różnica przelewu|Transfer difference|Різниця переказу'),f(m.balance,m.estimated||m.incomplete)],
 ...(m.external||m.received?[[T('L4 osobno · oczekiwane|Separate sick pay · expected|Окремі лікарняні · очікувані'),f(m.external,m.estimated)],[T('L4 osobno · zapisane wpływy|Separate sick pay · logged receipts|Окремі лікарняні · записані надходження'),f(m.received)],[T('L4 osobno · różnica|Separate sick pay · difference|Окремі лікарняні · різниця'),f(m.externalBalance,m.estimated)]]:[])]
}
function target169(due,parent){
 screen('finance',parent);const w=work(),k=M(),current=w.payTargets169?.[k]?.[due];
 const amount=field('target169','Planowana kwota netto (zł)|Expected net amount (PLN)|Планова сума нетто (зл)',current===undefined?'':current/100,'cash');
 note('Termin: '+dateLabel(due)+'. '+T('Puste pole usuwa kwotę ręczną. Nie zapisuje przelewu.|An empty field removes the manual amount. Does not log a transfer.|Порожнє поле видаляє ручну суму. Переказ не записується.'));
 action('Zapisz kwotę planowaną|Save expected amount|Зберегти планову суму',()=>{const targets={...w.payTargets169},month={...targets[k]};if(!amount.value.trim())delete month[due];else month[due]=num(amount);if(Object.keys(month).length)targets[k]=month;else delete targets[k];check(P.validTargets169(targets));persist({...w,payTargets169:targets},{},selected)});
}
function matchPanel173(z,parent,m){
 const w=work(),snapshot=state,k=z.k,scope=P.scope167(w),today=day(),matches=Finance132.matches173(z,today,m.incomplete);
 if(!matches.length||!on('paid'))return;
 group('Proponowane przypisanie wypłat|Suggested payment allocation|Пропонована прив’язка виплат');
 note('Sprawdzono zgodność daty i kwoty zapisanej wypłaty. Wybierz wpisy do przypisania; kwoty i daty przelewów nie zmienią się.|The recorded payment date and amount match. Select entries to allocate; transfer amounts and dates will not change.|Дата й сума записаної виплати збігаються. Виберіть записи для прив’язки; суми й дати переказів не зміняться.');
 const chosen=matches.map((x,i)=>({x,cb:toggle(dateLabel(x.due)+' · '+money(x.entry.amount),true,()=>{},'match173_'+i)}));
 action('Zatwierdź wybrane przypisania|Confirm selected allocations|Підтвердити вибрані прив’язки',()=>{
  if(snapshot!==state||rev!==state.rev||M()!==k||scope!==P.scope167(work())||masked)return parent();
  const picks=chosen.filter(x=>x.cb.checked).map(x=>x.x);check(picks.length);
  const updated=Finance132.applyMatches173(work(),summary(k),day(),picks,financeMonth132(k,day()).incomplete);check(updated&&P.valid(updated));
  if(!confirm(T('Przypisać wyłącznie istniejące zapisane wypłaty do wybranych terminów? Można to zmienić w edycji wpisu.|Link only existing recorded payments to the selected deadlines? You can change this in the entry editor.|Прив’язати лише наявні записані виплати до вибраних дат? Це можна змінити в редакторі запису.')))return;
  persist(updated,{},selected)
 },'confirmMatches173','soft30')
}
function settlementPanel168(z,parent){
 const m=z.settlement168;
 if(!m)return;
 const q=typeof Finance132!=='undefined'?financeMonth132(z.k,day()).reconciliation169:null,snapshot=state;
 group('Terminy wypłat|Payment deadlines|Дати виплат');
 for(const p of q?.rows||m.rows){
 const title=dateLabel(p.due)+(m.mode==='split'?' · '+p.share+'%':' · '+dateLabel(p.from)+' – '+dateLabel(p.to));
 pair(title,p.expected===null?T('Do ustalenia|To be determined|До уточнення'):(m.estimated?'≈ ':'')+money(p.expected));
 pair(T('Zapisano / pozostało|Logged / remaining|Записано / залишок'),money(p.paid)+' / '+(p.balance===null?'—':(m.estimated?'≈ ':'')+money(p.balance)));
 const statuses={unknown:'Do ustalenia|To be determined|До уточнення',estimate:'Szacunek|Estimate|Оцінка',matched:'Zgodne w zapisach|Records match|Записи збігаються',today:'Termin dzisiaj|Due today|Дата сьогодні',future:'Przyszły termin|Future deadline|Майбутня дата',unassigned:'Sprawdź przypisanie|Review allocation|Перевірте прив’язку',over:'Zapisano więcej|More logged|Записано більше',partial:'Częściowy zapis|Partial record|Частковий запис',unrecorded:'Brak zapisu|No record|Немає запису'};
 if(p.status)pair(T('Status terminu|Deadline status|Статус дати'),T(statuses[p.status])+(p.source169==='manual'?' · '+T('Plan ręczny|Manual plan|Ручний план'):''));
 body.append(btn(T('Ustal planowaną kwotę|Set expected amount|Вказати планову суму'),()=>target169(p.due,parent),undefined,'soft30'));
 if(on('paid'))body.append(btn(T('Zapisz wypłatę do tego terminu|Log pay for this deadline|Записати виплату до цієї дати'),()=>item('paid',-1,parent,p.due),undefined,'soft30'))
 }
 if(m.unassigned)pair(T('Wypłaty bez przypisanego terminu|Payments without assigned deadline|Виплати без дати'),money(m.unassigned));
 if(q?.unallocated!=null&&q.unallocated!==0)pair(T('Różnica planu i kwoty miesięcznej|Plan vs monthly amount|Різниця плану й місячної суми'),money(q.unallocated));
 for(const p of q?.orphanTargets||[])bullet('finance',T('Kwota dla starego terminu|Amount for old deadline|Сума для старої дати')+' · '+dateLabel(p.due),()=>target169(p.due,parent),money(p.amount));
 const matches=q&&on('paid')?Finance132.matches173(z,day(),financeMonth132(z.k,day()).incomplete):[];
 for(const x of (q?.suggestions||[]).filter(x=>!matches.some(y=>y.entry===x.entry&&y.due===x.due)).slice(0,5))bullet('paid',T('Dopasuj wpis do terminu|Match entry to deadline|Прив’язати запис')+' · '+dateLabel(x.due),()=>{if(snapshot!==state)return parent();const i=work().items.indexOf(x.entry);if(i>=0)item('paid',i,parent,x.due)},money(x.entry.amount));
 if(q)matchPanel173(z,parent,financeMonth132(z.k,day()));
 if(!m.complete)note('Nie można jednoznacznie rozdzielić części wynagrodzenia. Sprawdź saldo miesięczne i przypisz faktyczne wypłaty; kwoty nie są zgadywane.|Pay cannot be allocated unambiguously. Review the monthly balance and assign actual payments; amounts are not guessed.|Неможливо однозначно розподілити оплату. Перевірте місячний залишок і призначте фактичні виплати; суми не вгадуються.');
 note('Saldo miesięczne pozostaje nadrzędne. Niezapisana wypłata nie oznacza braku przelewu.|Monthly balance remains authoritative. Missing records do not mean missing payments.|Місячний залишок є основним. Відсутність запису не означає відсутність виплати.');
}
const label214=key=>T({
 current:'Miesiąc w toku|Month in progress|Місяць триває',
 empty:'Brak danych|No records|Немає записів',
 future:'Sprawdź przyszłą datę wpływu|Check the future receipt date|Перевірте майбутню дату надходження',
 zero:'Sprawdź stawkę i kwoty|Check rate and amounts|Перевірте ставку й суми',
 incomplete:'Uzupełnij dane|Complete the records|Доповніть дані',
 allocation:'Sprawdź kwoty i przypisanie rat|Check amounts and instalment links|Перевірте суми та розподіл виплат',
 live:'Najpierw zakończ pomiar pracy|Finish the timer first|Спершу завершіть відлік',
 difference:'Porównaj z wpływami|Compare with receipts|Звірте з надходженнями',
 ready:'Gotowy do zamknięcia|Ready to close|Готово до закриття',
 closed:'Zamknięty|Closed|Закрито',changed:'Zmiany po zamknięciu|Changed since closing|Зміни після закриття'
}[key]);
function statement214(m,today){
 const k=m.k,z=summary(k),previous=work().closed214?.[k],snapshot=state,revision=state.rev,scope=smartScope117();
 if(!m.data&&!previous)return;
 const x=Finance132.close214(m,z,previous,live212.inMonth(k),today);
 const approx=x.weak||m.incomplete?'≈ ':'',amt=n=>approx+money(n);
 const diff=n=>n===0?T('Kwoty zgodne|Amounts match|Суми збігаються'):
  amt(Math.abs(n))+' '+T(n>0?'mniej w zapisach|less recorded|менше в записах':'więcej w zapisach|more recorded|більше в записах');
 group('Smart Finance · podsumowanie|Smart Finance · summary|Smart Finance · підсумок');
 const title=el('div');title.id='statement214';title.dataset.state=x.label;body.append(title);
 const line=(a,b,target=title)=>pair(T(a),b,'',target);
 line('Miesiąc|Month|Місяць',label214(x.label));
 if(m.data){
  line('Czas pracy|Time worked|Робочий час',duration(m.minutes));
  line('Netto z napiwkami|Net with tips|Нетто з чайовими',amt(m.total));
  line('Przelew|Transfer|Переказ',m.incomplete?label214('incomplete'):m.due>0&&!m.paid?T('Brak wpisu|No entry|Немає запису'):diff(m.balance));
  if(m.external||m.received)line('L4 osobno|Separate sick pay|Лікарняні окремо',m.incomplete?label214('incomplete'):!m.received?T('Brak wpisu|No entry|Немає запису'):diff(m.externalBalance))
 }
 if(previous){
  line('Zamknięto|Closed on|Закрито',dateLabel(previous.date));
  if(x.label==='changed'){
   const names=['Netto','Napiwki|Tips|Чайові','Czas pracy|Time worked|Робочий час','Zaliczki|Advances|Аванси','Osobno|Separate|Окремо','L4 poza przelewem|Separate sick pay|Лікарняні окремо','Wpływy L4|Sick pay receipts|Надходження лікарняних','Przelewy|Transfers|Перекази','Oczekiwany przelew|Expected transfer|Очікуваний переказ','Potrącenia|Deductions|Відрахування','L4 netto|Net sick pay|Лікарняні нетто','Urlop netto|Net leave pay|Відпустка нетто','Dni L4|Sick days|Дні лікарняного','Dni urlopu|Leave days|Дні відпустки','Szacunek|Estimate|Оцінка','Podstawa|Base|База','Dodatki|Extras|Доплати','Premie|Bonuses|Премії','Prowizje|Commissions|Комісії','Korekty|Adjustments|Коригування'];
   const format=(n,i)=>i===2?duration(n):i===12||i===13?String(n):i===14?T(n?'Tak|Yes|Так':'Nie|No|Ні'):money(n);
   const changes=el('div');changes.id='changes214';body.append(changes);
   changes.append(el('p','',T('Przy zamknięciu → teraz|At closing → now|При закритті → зараз')));
   x.totals.forEach((v,i)=>{if(v!==previous.totals[i])line(names[i],format(previous.totals[i],i)+' → '+format(v,i),changes)});
   if(JSON.stringify(previous.installments)!==JSON.stringify(x.installments))changes.append(el('p','',T('Zmieniły się terminy lub kwoty rat.|Instalment dates or amounts have changed.|Змінилися дати чи суми частин виплати.')));
   if(x.status!=='ready')changes.append(el('p','',label214(x.status)));
   note('Otwórz ponownie i sprawdź nowe kwoty.|Reopen to check the new amounts.|Відкрийте знову та перевірте нові суми.')
  }
 }
 if(m.data)reportDetails670(T('Skąd taka kwota przelewu?|How was the transfer calculated?|Звідки сума переказу?'),box=>{
  const add=(a,n)=>line(a,amt(n),box);
  add('Netto bez napiwków|Net excluding tips|Нетто без чайових',m.net);
  if(m.deductions)box.append(el('p','',T('Potrącenia już uwzględnione w netto|Deductions already included in net|Відрахування вже враховані в нетто')+' · '+money(m.deductions)));
  if(m.advance)add('Zaliczki|Advances|Аванси',-m.advance);
  if(m.separate)add('Rozliczone osobno|Settled separately|Враховано окремо',-m.separate);
  if(m.external)add('L4 poza przelewem|Separate sick pay|Лікарняні окремо',-m.external);
  add('Oczekiwany przelew|Expected transfer|Очікуваний переказ',m.due);
  line('Zapisane przelewy|Recorded transfers|Записані перекази',money(m.paid),box);
  add('Oczekiwane minus zapisane|Expected minus recorded|Очікуване мінус записане',m.balance);
  if(m.tips)line('Napiwki poza przelewem|Tips outside transfer|Чайові поза переказом',money(m.tips),box);
  if(m.balance||m.externalBalance||x.status==='allocation')box.append(el('p','',T('Porównaj wpisy z wyciągiem. Sprawdź miesiąc wypłaty, zaliczki i raty.|Compare entries with your bank statement. Check the pay month, advances and instalments.|Звірте записи з випискою. Перевірте місяць виплати, аванси та частини виплат.')))
 }).id='explain214';
 if(previous||x.status==='ready'){
  if(!previous&&x.weak)note('W rozliczeniu są szacunki. Porównaj je z paskiem wypłaty.|Some amounts are estimates. Check your payslip.|Є приблизні суми. Звірте їх з розрахунковим листом.');
  const valid=()=>!masked&&!smartBlocked116()&&!recovering645&&dlg.open&&$('statement214')===title&&snapshot===state&&revision===state.rev&&scope===smartScope117()&&k===M()&&day()===today&&(previous||!live212.inMonth(k));
  const b=action(previous?'Otwórz miesiąc ponownie|Reopen month|Відкрити місяць знову':'Zamknij miesiąc|Close month|Закрити місяць',()=>{
   const fail=()=>{b.disabled=true;title.append(el('p','',T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.')))};
   if(!valid())return fail();
   if(!confirm(work().name+' · '+monthLabel(k)+'\n'+T(previous?'Usunąć oznaczenie zamknięcia? Wpisy pozostaną.|Remove the closing record? Entries will remain.|Скасувати закриття? Записи залишаться.':'Potwierdzasz sprawdzenie kwot? Zapiszę podsumowanie. Wpisy pozostaną edytowalne.|Have you checked the amounts? The summary will be saved. Entries stay editable.|Суми перевірено? Підсумок буде збережено. Записи можна буде змінювати.')))return;
   if(!valid())return fail();
   const w={...work()},records={...w.closed214};
   if(previous)delete records[k];else records[k]={date:today,totals:x.totals,installments:x.installments};
   if(Object.keys(records).length)w.closed214=records;else delete w.closed214;
   save({look:{...state.look,work30:w}},dlg,selected,'',null,null,null,null,previous?null:live212.checkMonth(k))
  },'close214','soft30')
 }
}

function finance132(parent=home,n=6){
 if(masked)return guard(()=>{});
 screen('finance',parent);rev=state.rev;const back=()=>finance132(parent,n);nav(back);
 const k=M(),today=day(),m=financeMonth132(k,today),snapshot=state;
 const ctx=payContext176();
 statement214(m,today);
 if(!m.data)note('Brak zapisanych danych finansowych w tym miesiącu.|No financial records this month.|Немає фінансових записів цього місяця.');
 else {
 group('Rozliczenie miesiąca|Monthly settlement|Розрахунок місяця');
 for(const [label,value] of financeRows132(m))pair(label,value);
 if(m.l4Days)pair(T('W netto · L4|In net · sick leave|У нетто · лікарняні'),(m.estimated?'≈ ':'')+money(m.l4Net));
 if(m.leaveDays)pair(T('W netto · urlop|In net · leave pay|У нетто · відпустка'),(m.estimated?'≈ ':'')+money(m.leaveNet));
 if(m.advance)pair(T('Zaliczki odjęte od przelewu|Advances deducted from transfer|Аванси віднято з переказу'),money(m.advance));
 if(m.separate)pair(T('Dodatki rozliczone osobno (odjęte)|Separate extras (deducted)|Окремі доплати (віднято)'),(m.estimated?'≈ ':'')+money(m.separate));
 pair(T('Status przelewu|Transfer status|Статус переказу'),financeStatus132(m.transferStatus));
 if(m.external||m.received)pair(T('Status osobnego L4|Separate sick pay status|Статус окремих лікарняних'),financeStatus132(m.externalStatus));
 if(m.incomplete)note('Niepełne dane rozliczenia, L4 lub urlopu. Kwoty mogą się zmienić.|Incomplete payroll, sick leave or leave records. Figures may change.|Неповні дані розрахунку, лікарняних або відпустки. Суми можуть змінитися.');
 if(m.estimated)note('Kwoty netto są szacunkowe.|Net amounts are estimated.|Нетто є орієнтовним.');
 note('Różnica to porównanie zapisów, nie dowód niedopłaty. Brak zapisu nie oznacza braku przelewu.|A difference compares records, not proof of underpayment. A missing record does not mean no transfer.|Різниця порівнює записи, а не доводить недоплату. Відсутність запису не означає відсутність переказу.');
 }

 group('Szybkie rozliczenie|Quick settlement|Швидкий розрахунок');
 const shortcuts176=el('div','workGroup63');shortcuts176.id='financeActions176';body.append(shortcuts176);
 if(on('paid'))bullet('paid',name('paid'),()=>{if(snapshot!==state)return back();item('paid',-1,back)},'','go30paid',shortcuts176);
 if(on('report'))bullet('report',name('report'),()=>report(back),'','go30report',shortcuts176);
 bullet('list',name('list'),()=>entries(back),'','go30list',shortcuts176);
 bullet('rules',name('rules'),()=>rules(-1,back),'','financeTerms176',shortcuts176);

 if(m.absence172?.review||m.absence172?.l4.days||m.absence172?.leave.days){
  group('Sprawdź nieobecności|Review absences|Перевірте відсутності');
  if(m.absence172.l4.days||m.absence172.l4.marked)body.append(btn(T('Otwórz rozliczenie L4|Open sick leave settlement|Відкрити розрахунок лікарняних'),()=>{dlg.close();window.L4105?.openReview115?.(k)},'financeSick172','soft30'));
  if(m.absence172.leave.days)body.append(btn(T('Otwórz rozliczenie urlopu|Open leave settlement|Відкрити розрахунок відпустки'),()=>vacationReview120(back),'financeLeave172','soft30'));
  if(m.absence172.autoConflict)note('Wstrzymano niepewne automatyczne potrącenie L4. Zapisane kwoty pozostają; potwierdź właściwe rozliczenie.|An uncertain automatic sick leave reduction was withheld. Saved amounts remain; confirm the correct settlement.|Невизначене автоматичне відрахування лікарняних призупинено. Записані суми збережено; підтвердіть розрахунок.');
 }
 settlementPanel168(summary(k),back);
 group('Ustawienia rozliczeń|Payment settings|Налаштування виплат');
 const tools176=el('div','workGroup63');body.append(tools176);
 const routes176=[['payPlan',()=>payPlan168(back),'financePayPlan168'],['payRules',()=>payRules170(back),'financeRules170'],['payScenario',()=>scenario171(back),'financeScenario171']];
 if(ctx.mode==='sales'||ctx.salesRule)routes176.splice(0,0,routes176.splice(1,1)[0]);
 for(const [key,fn,id] of routes176)bullet(key,name(key),fn,'',id,tools176);
 if(typeof DataAudit133!=='undefined')bullet('audit',name('audit'),()=>audit133(back),'','go30audit',tools176);
 bullet('jobs',T('Zmień miejsce pracy|Switch workplace|Змінити місце роботи'),()=>jobs(back),'','financeJobs176',tools176);


 if(on('plan')&&k>=today.slice(0,7)&&monthPlan().plans.length){
 const pred=forecast();group('Prognoza|Forecast|Прогноз');pair(T('Netto z zapisów i pozostałego grafiku|Net from logs and remaining schedule|Нетто за записами та рештою графіка'),'≈ '+money(pred.net));
 note('Obejmuje niezakończony grafik, w tym trwające zmiany. Nie przewiduje przyszłej sprzedaży i nie jest otrzymaną wypłatą.|Includes unfinished schedules, including active shifts. Does not predict future sales and is not pay received.|Включає незавершений графік, зокрема поточні зміни. Не прогнозує майбутні продажі та не є отриманою виплатою.');
 choose('plan',()=>plan(back))
 }
 group('Historia zakończonych miesięcy|Past calendar months|Минулі календарні місяці');
 const sel=field('financeWindow132','Okres|Period|Період',n,{3:T('3 miesiące|3 months|3 місяці'),6:T('6 miesięcy|6 months|6 місяців'),12:T('12 miesięcy|12 months|12 місяців')});sel.onchange=()=>finance132(parent,+sel.value);
 const hist=financeHistory132(k,n,today),prefix=hist.estimated||hist.incomplete?'≈ ':'';
 for(const [label,value] of financeTrendRows159(hist))pair(label,value);
 pair(T('Miesiące z zapisami|Months with records|Місяці із записами'),String(hist.count));
 if(hist.count){
 pair(T('Suma netto wg zapisów|Total net per records|Сума нетто за записами'),prefix+money(hist.net));
 pair(T('Średnia netto na miesiąc z zapisami|Average net per recorded month|Середнє нетто за місяць із записами'),prefix+money(hist.average));
 pair(T('Suma napiwków|Total tips|Сума чайових'),money(hist.tips));
 pair(T('Zarejestrowane przelewy|Logged transfers|Записані перекази'),money(hist.paid));
 if(hist.received)pair(T('Zarejestrowane osobne wpływy L4|Logged separate sick pay receipts|Записані окремі надходження лікарняних'),money(hist.received));
 if(hist.incomplete)note('Historia zawiera niepełne rozliczenia.|History includes incomplete settlements.|Історія містить неповні розрахунки.');
 }
 for(const x of hist.rows){bullet('finance',monthLabel(x.k),()=>{if(snapshot!==state)return back();selected=x.k+'-01';render();back()},work().closed214?.[x.k]?label214(Finance132.close214(x,summary(x.k),work().closed214[x.k],live212.inMonth(x.k),today).label)+' · '+(x.estimated||x.incomplete?'≈ ':'')+money(x.net):x.data?(x.estimated||x.incomplete?'≈ ':'')+money(x.net)+' · '+financeStatus132(x.transferStatus):T('Brak zapisów|No records|Немає записів'))}
 const prevMonth=Finance132.previous(k),prev=prevMonth&&financeMonth132(prevMonth,today);
 if(m.closed&&m.data&&prev?.data&&!m.incomplete&&!prev.incomplete)pair(T('Zmiana netto względem poprzedniego miesiąca|Net change versus prior month|Зміна нетто до минулого місяця'),(m.estimated||prev.estimated?'≈ ':'')+money(m.net-prev.net));
 note('Historia korzysta z istniejących zapisów aktywnego miejsca pracy, bez łączenia podatków ani prognoz z wpływami.|History uses records of the active workplace without combining taxes or forecasts with receipts.|Історія використовує записи активної роботи, без об’єднання податків чи прогнозів із надходженнями.')
}
// Shared read-only review; caches invalidated by every saved state replacement.
let auditSource133,auditCache133=new Map(),auditOther133;
function auditModel133(k=M(),now=new Date()){
 if(auditSource133!==state){auditSource133=state;auditCache133=new Map();auditOther133=null}
 const today=iso(now),minute=now.getHours()*60+now.getMinutes(),key=k+'|'+today+'|'+minute;
 if(auditCache133.has(key))return auditCache133.get(key);
 if(auditCache133.size>12)auditCache133.clear();
 const w=work(),z=summary(k),marks=state.look.marks32||{},plans=on('plan')?P.planMonth(w,k).plans:[],pending=SmartScan126.relevant(w,state.rows,marks);
 const daily=WorkCentre130.daily(k,plans,z.pieces,marks,pending,state.rows,WorkCentre130.base(today)+minute,P.planProjection(plans),d=>!!Leave121.partial?.(w,d)&&!z.pieces.some(p=>p.d===d&&Leave121.overlaps(w,p)));
 if(!auditOther133){auditOther133=new Map();for(const o of w.others||[])for(const r of o.rows)for(const p of parts(r)){const m=p.d.slice(0,7);if(!auditOther133.has(m))auditOther133.set(m,[]);auditOther133.get(m).push(p)}}
 const finance=financeMonth132(k,today),comp=w.engine123?engineComp124(k).filter(x=>!x.validLink&&(!P.term(w,x.day)||P.term(w,x.day).contract==='job')):[];
 const m=DataAudit133.checks({k,today,z,daily,finance,missingL4:!!(z.absence172?.l4.unmarked||z.absence172?.l4.missing||z.absence172?.overlap||z.absence172?.duplicateSick||z.absence172?.workOverlap||z.absence172?.mixedDeduction||z.l4?.pending||z.l4?.blocked),missingLeave:!!(z.absence172?.overlap||z.absence172?.mixedDeduction||z.absence172?.leave.missing||z.vacation?.pending||z.vacation?.blocked||(z.vacation119||0)>(z.vacation?.days||0)||balance121(w,k.slice(0,4),today).firstUnknown?.startsWith(k)),comp,otherPieces:auditOther133.get(k)||[],driver:!!z.fixed,delivery:!!w.delivery50?.on});
 auditCache133.set(key,m);return m
}
const auditLabels133={payroll:'Rozliczenie wymaga sprawdzenia|Payroll needs review|Розрахунок потребує перевірки',absence:'Praca pokrywa się z nieobecnością|Work overlaps absence|Робота перетинається з відсутністю',cross:'Godziny w dwóch miejscach pracy pokrywają się|Hours overlap across workplaces|Години в різних місцях роботи перетинаються',duplicate:'Możliwy powtórzony wpis finansowy|Possible duplicate pay entry|Можливий повтор фінансового запису',rate:'Zapisana praca godzinowa ze stawką 0|Hourly work logged at zero rate|Погодинна робота зі ставкою 0',l4:'L4 do rozliczenia lub sprawdzenia|Sick leave to settle or review|Лікарняний до розрахунку або перевірки',leave:'Urlop do rozliczenia lub sprawdzenia|Leave to settle or review|Відпустка до розрахунку або перевірки',scan:'Smart Scan do uzupełnienia|Smart Scan to complete|Smart Scan до доповнення',missing:'Brak zapisu po planie|No log after scheduled shift|Немає запису після плану',compare:'Różnica grafik / zapis|Schedule / log difference|Різниця графіка й запису',comp:'Sprawdź rekompensatę za pracę|Review work compensation|Перевірте компенсацію за роботу',transfer:'Różnica w zapisach przelewów|Recorded transfer difference|Різниця записаних переказів'};
function auditSummary133(m){
 return !m.data?T('Brak danych w tym miesiącu.|No data this month.|Немає даних за місяць.'):!m.issues.length?T('Nie wykryto spraw do sprawdzenia. To nie jest gwarancja kompletności.|No review items detected. This does not guarantee completeness.|Не виявлено справ для перевірки. Це не гарантія повноти.'):T('Sprawy do sprawdzenia|Items to review|Справи для перевірки')+': '+m.issues.length+'\n'+Object.entries(m.counts).map(([k,n])=>T(auditLabels133[k])+': '+n).join('\n')
}
function audit133(parent=home){
 if(masked)return guard(()=>{});
 screen('audit',parent);rev=state.rev;const back=()=>audit133(parent);nav(back);
 const m=auditModel133(),snapshot=state;
 bullet('jobs',work().name,jobs,T('Aktywne miejsce pracy|Active workplace|Активне місце роботи'));
 pair(T('Sprawy do sprawdzenia|Items to review|Справи для перевірки'),String(m.issues.length),'strong30');
 if(!m.issues.length)body.append(el('p','',auditSummary133(m)));
 note('Sprawdzam automatycznie zapisane dane. Sugestie nie zmieniają godzin, stawek ani przelewów; mogą dotyczyć poprawnych wpisów.|Saved records are checked automatically. Suggestions never change hours, rates or transfers and may concern valid records.|Записи перевіряються автоматично. Підказки не змінюють години, ставки або перекази й можуть стосуватися правильних записів.');
 for(const [index,x] of m.issues.entries()){
  const reason167={salaryChange174:'Zmiana modelu lub podstawy pensji w miesiącu · sprawdź rozliczenie|Salary model or base changes within month · review settlement|Зміна моделі або бази зарплати протягом місяця · перевірте розрахунок',shiftTerms174:'Nocna zmiana przecina zmianę warunków|Overnight shift crosses a change in terms|Нічна зміна перетинає зміну умов',mixedBasis174:'Mieszane kwoty netto i brutto · sprawdź podstawę|Mixed net and gross amounts · review basis|Змішані суми нетто і брутто · перевірте базу',rulesMissing170:'Sprzedaż bez aktywnych reguł|Sales without active rules|Продажі без активних правил',rulesBasis170:'Premia procentowa · sprawdź podstawę lub nieobecność|Percentage bonus · review base or absence|Відсоткова премія · перевірте базу або відсутність',salaryAbsence:'Nietypowa pensja i nieobecność – sprawdź zasady ręcznie|Nonstandard salary and absence – review manually|Нестандартний оклад та відсутність – перевірте вручну',salaryEstimate:'Pensja okresowa brutto – szacunek|Periodic gross salary – estimate|Періодичний оклад брутто – оцінка',formula:'Niezgodna kwota i jednostki|Amount does not match units|Сума не відповідає одиницям',contract:'Różne warunki brutto – szacunek|Mixed gross terms – estimate|Різні умови брутто – оцінка',partial:'Niepełny okres pensji|Partial salary period|Неповний період окладу',expired:'Brak aktywnych warunków|No active terms|Немає чинних умов',legacyDay:'Dniówka nocna wg dni kalendarzowych|Overnight daily pay by calendar day|Нічна оплата за календарними днями'};
  const description=x.kind==='payroll'?dateLabel(x.day)+' · '+T(reason167[x.reason]||'Sprawdź warunki|Review terms|Перевірте умови'):x.kind==='duplicate'?dateLabel(x.day)+' · '+name(x.entryKind)+' · '+money(x.amount)+' × '+x.count:x.kind==='compare'?dateLabel(x.day)+' · '+duration(x.planned)+' → '+duration(x.actual):['l4','leave','transfer'].includes(x.kind)?monthLabel(m.k):dateLabel(x.day);
  const b=bullet('audit',T(auditLabels133[x.kind]),()=>{
   if(masked||snapshot!==state||M()!==m.k)return back();
   if(x.kind==='payroll'){if(x.reason==='formula')entries(back);else if(['rulesMissing170','rulesBasis170'].includes(x.reason))payRules170(back);else rules();return}
   if(x.kind==='duplicate')entries(back);
   else if(x.kind==='l4'){dlg.close();window.L4105?.openReview115?.(m.k)}
   else if(x.kind==='leave')vacationReview120(back);
   else if(x.kind==='scan')scanHome126(back);
   else if(x.kind==='comp')enginePeriod124(x.day);
   else if(x.kind==='transfer')finance132(back);
   else centreDay130(x.day,back)
  },description,'auditIssue133-'+index);b.dataset.auditKind=x.kind;
 }
 action('Odśwież weryfikację|Refresh review|Оновити перевірку',back,'auditRefresh133','soft30')
}
function history(parent=home){
 screen('history',typeof parent==='function'?parent:home);const w=work();
 const keys=new Set([M(),...book().partsByMonth.keys(),...w.items.map(x=>x.month),...Object.keys(w.leave120?.entries||{}).filter(d=>state.look.marks32?.[d]===2).map(d=>d.slice(0,7)),...w.terms.map(t=>t.day.slice(0,7)),...Object.keys(w.delivery50?.logs||{}).map(d=>d.slice(0,7)),...Object.keys(state.look.driver15?.salaries||{}),...(state.look.l4105?.entries||[]).flatMap(x=>Object.keys(x.finance?.months||{}))]);
 const min=[...keys].sort()[0];
 for(let k=day().slice(0,7),i=0;i<120&&k>=min;i++,k=move(k+'-01',-1).slice(0,7))keys.add(k);
 for(const k of [...keys].sort().reverse()){
 const z=summary(k);if(!z.net&&!z.paid&&!z.advance&&!z.items.length&&!z.minutes&&!z.tips&&!z.separate&&!z.l4?.days&&k!==M())continue;
 bullet('history',monthLabel(k)+' · '+(z.estimated?'≈ ':'')+money(z.net),()=>{selected=k+'-01';render();report(()=>history(parent))},T('Przelew|Transfer|Переказ')+' '+money(z.paid)+' · '+(z.balance===0?T('Brak pozostałej kwoty|No amount outstanding|Немає залишку'):T('Różnica|Difference|Різниця')+' '+(z.estimated?'≈ ':'')+money(z.balance)))
 }
}
function reportExportRows670(z,options={detail:true,notes:true},workName=work().name){
 const model=reportModel670(z),out=[{section:T('Raport miesięczny|Monthly report|Місячний звіт'),label:workName,value:z.k,unit:'',date:'',description:''}];
 for(const group of model.sections)for(const x of group.rows)out.push({section:group.title,label:x.name,value:x.value,unit:x.unit,date:'',description:x.estimate?T('Szacunek|Estimate|Оцінка'):'',estimate:x.estimate,strong:x.strong});
 if(z.settlement168){const label=T('Terminy wypłat|Payment deadlines|Дати виплат');for(const p of z.settlement168.rows){out.push({section:label,date:p.due,label:T('Oczekiwana część|Expected instalment|Очікувана частина'),value:p.expected??'',unit:'PLN',description:z.settlement168.estimated?T('Szacunek|Estimate|Оцінка'):''},{section:label,date:p.due,label:T('Zapisana część|Logged instalment|Записана частина'),value:p.paid,unit:'PLN',description:''})}}
 if(z.estimated)out.push({section:T('Wyliczenie brutto|Gross conversion|Перерахунок брутто'),label:estimateLabel(z.k),value:'',unit:'',date:'',description:T('Zgodnie z zapisanymi warunkami; porównaj z paskiem płac.|Based on saved terms; compare with payslip.|За збереженими умовами; звірте з розрахунковим листом.')});
 if(options.detail){
  const entries=T('Wpisy finansowe|Pay entries|Фінансові записи'),shifts=T('Zmiany|Shifts|Зміни');
  for(const x of z.items)out.push({section:entries,date:x.day,label:x.saleRule170?T('Obrót do reguł (nie zarobek)|Sales for rules (not earnings)|Оборот для правил (не заробіток)'):titleOf(x),value:x.saleRule170?x.sales:x.amount*(x.negative?-1:1),unit:'PLN',description:[x.saleRule170?T('Prowizja liczona miesięcznie|Commission calculated monthly|Комісія розраховується щомісяця'):x.gross?T('Brutto|Gross|Брутто'):T('Netto|Net|Нетто'),x.settled.includes(z.k)?T('Wypłacono osobno|Paid separately|Виплачено окремо'):'',x.repeat?T('Powtarzalny|Recurring|Повторюваний'):'',x.due168?T('Termin|Deadline|Дата')+': '+x.due168:'',options.notes?x.note:''].filter(Boolean).join(' · ')});
  for(const x of z.pieces){const period=reportPeriod670(z,x);out.push({section:shifts,date:x.d,label:period,value:x.n,unit:'min',description:''});out.push({section:shifts,date:x.d,label:T('Składniki zmiany (nie pełne rozliczenie)|Shift components (not full pay)|Складові зміни (не повний розрахунок)'),value:x.value,unit:'PLN',description:x.gross?T('Brutto|Gross|Брутто'):T('Netto|Net|Нетто')})}
 }
 return out
}
function csvCell670(value){
 // Text from names and notes must never become spreadsheet formulas.
 let s=String(value??'');if(typeof value!=='number'&&/^[\s\uFEFF]*[=+@-]|^[\t\r\n]/.test(s))s="'"+s;
 return '"'+s.replace(/"/g,'""')+'"'
}
function csvText670(z,options,workName){
 const head=['Sekcja|Section|Розділ','Data|Date|Дата','Pozycja|Item|Позиція','Wartość|Value|Значення','Jednostka|Unit|Одиниця','Opis|Description|Опис'].map(T);
 const data=reportExportRows670(z,options,workName).map(x=>{
  const value=typeof x.value==='number'&&x.unit==='PLN'?x.value/100:x.value;
  return [x.section,x.date,x.label,value,x.unit==='count'?'':x.unit,x.description].map(v=>typeof v==='number'&&v===value&&x.unit==='PLN'?'"'+v.toFixed(2).replace('.',T(',|.|,'))+'"':csvCell670(v)).join(';')
 });
 return '\uFEFF'+[head.map(csvCell670).join(';'),...data].join('\r\n')+'\r\n'
}
function downloadReport670(blob,filename){
 const a=el('a');a.download=filename;a.href=URL.createObjectURL(blob);document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)
}
function csv670(z,options){if(masked)return;downloadReport670(new Blob([csvText670(z,options)],{type:'text/csv;charset=utf-8'}),'Fajranto-'+z.k+'.csv')}
function pdf(z,options={detail:true,notes:false}){
 if(masked)return;
 const lines=[];let section='';
 for(const x of reportExportRows670(z,options)){
  if(x.section!==section){section=x.section;lines.push([section,'',1])}
  const label=[x.date,x.label].filter(Boolean).join(' · '),right=typeof x.value==='number'?(x.unit==='min'?duration(x.value):x.unit==='PLN'?(x.estimate?'≈ ':'')+money(x.value):String(x.value)):x.value;
  lines.push([label.slice(0,55),right,x.strong]);for(let i=55;i<label.length;i+=55)lines.push([label.slice(i,i+55),'']);
  for(let i=0;i<x.description.length;i+=72)lines.push([x.description.slice(i,i+72),''])
 }
 const pages=[],c=el('canvas');c.width=1240;c.height=1754;const g=c.getContext('2d');if(!g)throw Error('canvas');
 for(let pos=0;pos<lines.length;pos+=31){
 g.fillStyle='white';g.fillRect(0,0,c.width,c.height);g.fillStyle='#2e163c';g.fillRect(0,0,1240,148);g.fillStyle='#ffc197';g.font='bold 54px sans-serif';g.textAlign='left';g.fillText('Fajranto',66,94);
 g.textAlign='right';g.font='30px sans-serif';g.fillStyle='white';g.fillText(T('Raport miesięczny|Monthly report|Місячний звіт')+'  /  '+z.k,1170,94,620);
 lines.slice(pos,pos+31).forEach(([l,r,b],i)=>{
 const y=188+48*i;
 g.fillStyle=b?'#ffe9df':i%2?'#f7f5fa':'#fff';g.fillRect(52,y-31,1136,47);
 g.fillStyle='#271836';g.font=(b?'bold ':'')+'25px sans-serif';g.textAlign='left';g.fillText(l,68,y,763);g.textAlign='right';g.fillText(r,1170,y,320)
 });
 g.fillStyle='#696177';g.font='23px sans-serif';g.textAlign='right';g.fillText((pages.length+1)+' / '+Math.ceil(lines.length/31),1170,1710);
 pages.push(Uint8Array.from(atob(c.toDataURL('image/jpeg',.86).split(',')[1]),ch=>ch.charCodeAt(0)))
 }
 c.width=c.height=1;const chunks=[],offsets=[0];let size=0;
 const write=x=>{const b=typeof x==='string'?new TextEncoder().encode(x):x;chunks.push(b);size+=b.length};
 const obj=(n,t)=>{offsets[n]=size;write(n+' 0 obj\n'+t+'\n')};
 write('%PDF-1.4\n');obj(1,'<< /Type /Catalog /Pages 2 0 R >>\nendobj');
 obj(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.map((_,i)=>(3+i*3)+' 0 R').join(' ')+'] >>\nendobj');
 pages.forEach((b,i)=>{
 const n=3+i*3,stream='q 595 0 0 842 0 0 cm /A Do Q\n';
 obj(n,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /A '+(n+1)+' 0 R >> >> /Contents '+(n+2)+' 0 R >>\nendobj');
 obj(n+1,'<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+b.length+' >>\nstream');write(b);write('\nendstream\nendobj\n');
 obj(n+2,'<< /Length '+stream.length+' >>\nstream\n'+stream+'endstream\nendobj')
 });
 const xref=size;write('xref\n0 '+offsets.length+'\n0000000000 65535 f \n'+offsets.slice(1).map(n=>String(n).padStart(10,'0')+' 00000 n \n').join('')+'trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+xref+'\n%%EOF');
 downloadReport670(new Blob(chunks,{type:'application/pdf'}),'Fajranto-'+z.k+'.pdf')
}
function setRate(){
 const t=P.term(work(),$('date').value);
 if(!editing)$('rate').value=t?.mode==='hour'?t.rate/100:state.rate/100
}
function dayValue(d){
 const z=summary(d.slice(0,7)),a=z.pieces.filter(p=>p.d===d);
 if(z.fixed||!a.length||a.some(p=>p.mode==='fixed'||p.mode==='sales')||a.some(p=>p.gross!==a[0].gross))return '›';
 return money(a.reduce((n,p)=>n+p.value,0))+(a[0].gross?T(' brutto| gross| брутто'):'')
}
function adjust(){
 const t=P.term(work(),$('date').value)||P.defaults;
 const hide=t.mode!=='hour'||Driver15.fixedDay($('date').value);
 $('rate').closest('label').hidden=!!hide;$('rate').disabled=!!hide;
 $('rate').closest('label').firstChild.textContent=T(t.gross?'Stawka brutto (zł/h)|Gross rate (PLN/h)|Ставка брутто (зл/год)':'Stawka netto (zł/h)|Net rate (PLN/h)|Ставка нетто (зл/год)');
 return hide
}
function calcLabel(r){
 const x=P.term(work(),r.day);if(!x||Driver15.fixedDay(r.day))return;
 $('calc').textContent=duration((r.b-r.a+1440)%1440)+' · '+modes[x.mode]+(x.mode==='hour'?' · '+money(Math.round(r.rate*((r.b-r.a+1440)%1440)/60)):'')+T(x.gross?' brutto| gross| брутто':' netto| net| нетто')
}
function guard(fn){
 if(masked){alert(T('Odkryj kwoty ikoną oka.|Show amounts with the eye icon.|Відкрийте суми значком ока.'));return}
 fn()
}
const hub=btn(name('config'),()=>guard(home),'paySettings30','primary');
$('personal').after(hub);
$('add').onclick=()=>masked?openEdit():quick();
$('date').addEventListener('input',setRate);
const hero=$('hero');
hero.onclick=()=>guard(()=>report());
const payActions656=el('div','payActions656');
const payReport656=btn(name('report')+' ›',e=>{e.stopPropagation();guard(()=>report())},'payReport656');
const payEdit656=btn('',e=>{e.stopPropagation();Desk40.edit('pay')},'payEdit656');
payEdit656.setAttribute('aria-label',T('Personalizuj kartę wynagrodzenia|Customize pay card|Налаштувати картку зарплати'));payEdit656.title=payEdit656.getAttribute('aria-label');
payEdit656.innerHTML='<svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><polygon points="9.17,5.16 10.39,4.78 9.93,2.73 14.07,2.73 13.61,4.78 14.83,5.16 14.83,5.16 15.97,5.75 17.09,3.98 20.02,6.91 18.25,8.03 18.84,9.17 18.84,9.17 19.22,10.39 21.27,9.93 21.27,14.07 19.22,13.61 18.84,14.83 18.84,14.83 18.25,15.97 20.02,17.09 17.09,20.02 15.97,18.25 14.83,18.84 14.83,18.84 13.61,19.22 14.07,21.27 9.93,21.27 10.39,19.22 9.17,18.84 9.17,18.84 8.03,18.25 6.91,20.02 3.98,17.09 5.75,15.97 5.16,14.83 5.16,14.83 4.78,13.61 2.73,14.07 2.73,9.93 4.78,10.39 5.16,9.17 5.16,9.17 5.75,8.03 3.98,6.91 6.91,3.98 8.03,5.75 9.17,5.16"/><circle cx="12" cy="12" r="3"/></svg>';
payActions656.append(payReport656,payEdit656);hero.append(payActions656);

const strip=el('div');strip.id='payNav30';$('calendar26').querySelector('nav').after(strip);
const camera127=btn('',()=>guard(()=>scanHome126()),'calendarScan127','calendarScan127');camera127.setAttribute('aria-label',T('Smart Scan · dodaj grafik ze zdjęcia|Smart Scan · add schedule from photo|Smart Scan · додайте графік із фото'));camera127.title=camera127.getAttribute('aria-label');camera127.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 6h4l2-3h4l2 3h4a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2Z"/><circle cx="12" cy="13" r="4"/></svg>'; $('today').before(camera127);
const plannerCard658=el('div','plannerCard658 plannerEmbedded659');plannerCard658.id='plannerCard658';plannerCard658.hidden=true;
const plannerAdd659=btn(T('＋ Dodaj Planner|＋ Add Planner|＋ Додати планер'),e=>{e.stopPropagation();Desk40.edit('planner','enable659')},'plannerAdd659','plannerAdd659');plannerAdd659.hidden=true;
let plannerOpen660=false,plannerIdentity660='';
const plannerToggle660=btn('',e=>{e.stopPropagation();plannerOpen660=!plannerOpen660;paintPlanner660(true,false);refreshSmart654()},'plannerToggle660','plannerToggle660');
plannerToggle660.setAttribute('aria-controls','plannerDrawer660');plannerToggle660.setAttribute('aria-expanded','false');plannerToggle660.hidden=true;
const plannerDrawer660=el('div','plannerDrawer660'),plannerInner660=el('div','plannerDrawerInner660');plannerDrawer660.id='plannerDrawer660';plannerDrawer660.hidden=true;plannerDrawer660.inert=true;plannerDrawer660.dataset.expanded='false';
plannerInner660.append(plannerCard658);plannerDrawer660.append(plannerInner660);
$('calendarCard').append(plannerToggle660,plannerDrawer660,plannerAdd659);
function plannerShown660(){return plannerOpen660&&!plannerCard658.hidden}
function paintPlanner660(available,calHidden){
 const was=plannerShown660(),identity=accountSuffix()+'|'+work().name;
 if(identity!==plannerIdentity660||!available)plannerOpen660=false;
 plannerIdentity660=identity;plannerCard658.hidden=plannerDrawer660.hidden=!available;plannerToggle660.hidden=!available;plannerAdd659.hidden=calHidden||available;
 const open=available&&plannerOpen660;plannerToggle660.textContent=T(open?'Zwiń Planner|Collapse Planner|Згорнути планер':'Rozwiń Planner|Expand Planner|Розгорнути планер');
 plannerToggle660.setAttribute('aria-expanded',String(open));plannerDrawer660.inert=!open;plannerDrawer660.setAttribute('aria-hidden',String(!open));
 // Populate before the drawer expands; once collapsed, the planner timer stops.
 refreshPlanner658();plannerDrawer660.dataset.expanded=String(open);
 if(was!==open)refreshSmart654()
}
const plannerMetricNames658=Object.fromEntries(Object.entries({remaining:'Pozostałe zmiany|Remaining shifts|Решта змін',hours:'Zaplanowane godziny|Scheduled hours|Заплановані години',confirmed:'Zatwierdzone|Confirmed|Підтверджені',pending:'Niezatwierdzone|Unconfirmed|Непідтверджені'}).map(([k,v])=>[k,T(v)]));
let plannerState658,plannerClock658,plannerCache658,plannerTimer658,plannerSignature658='';
function plannerModel658(now=new Date()){
 const today=iso(now),minute=now.getHours()*60+now.getMinutes(),key=M()+'|'+today+'|'+minute;
 if(plannerState658!==state||plannerClock658!==key){plannerState658=state;plannerClock658=key;plannerCache658=P.plannerDashboard658(work(),state.rows,state.look.marks32,M(),today,minute,monthPlan())}
 return plannerCache658
}
function plannerTile658(root,config=work().planCard658,preview=false){
 const model=masked?null:plannerModel658(),x=model?.suggestion,p=x?.plan,keys=config??['remaining','hours'];
 const title=el('div','plannerHead658');title.append(el('b','','Fajranto Planner'));
 const settings=btn('⚙︎',e=>{e.stopPropagation();Desk40.edit('planner')},preview?undefined:'plannerSettings658','plannerGear658');
 settings.setAttribute('aria-label',T('Personalizuj Planner|Customize Planner|Налаштувати планер'));settings.title=settings.getAttribute('aria-label');title.append(settings);
 const detail=el('div','plannerFocus658');
 if(masked)detail.append(el('b','',T('Dane ukryte|Data hidden|Дані приховано')));
 else if(p){
  const labels={review:'Plan czeka na zatwierdzenie|Shift awaiting review|Зміна очікує підтвердження',active:'Zaplanowana zmiana trwa|Scheduled shift in progress|Запланована зміна триває',upcoming:'Dzisiejsza zmiana|Today’s shift|Сьогоднішня зміна',next:'Najbliższa zmiana|Next scheduled shift|Наступна зміна'};
  const today=day(),d=p.day===today?T('Dzisiaj|Today|Сьогодні'):p.day===move(today,1)?T('Jutro|Tomorrow|Завтра'):dateLabel(p.day);
  detail.append(el('small','',T(labels[x.kind])),el('b','',d+' · '+clock(p.a)+'–'+clock(p.b)+(p.b<p.a?' (+1)':'')),el('small','',duration((p.b-p.a+1440)%1440)))
 }else detail.append(el('b','',model.count?T('Grafik miesiąca|Monthly schedule|Графік місяця'):T('Brak zaplanowanych zmian|No scheduled shifts|Немає запланованих змін')),el('small','',monthLabel(M())));
 const stats=el('div','plannerMetrics658');stats.hidden=!keys.length;
 for(const k of keys){const c=el('div');c.append(el('small','',plannerMetricNames658[k]),el('b','',masked?'•••':k==='hours'?duration(model[k]):String(model[k])));stats.append(c)}
 const action=btn(T(x?.kind==='review'?'Sprawdź godziny|Review hours|Перевірити години':!masked&&!model.count&&!p?'Zaplanuj pracę|Plan work|Запланувати роботу':'Otwórz Planner|Open Planner|Відкрити планер')+' ›',e=>{
  e.stopPropagation();guard(()=>{
   if(x?.kind==='review'){const current=plannerModel658().suggestion;if(current?.kind==='review'&&current.plan===p&&current.index===x.index){if(typeof live212!=='undefined'&&liveMatch219(p)!==null)return live212.review217();openEdit(undefined,{rev:state.rev,index:x.index,plan:p});return}refreshPlanner658();return}
   if(p&&x.kind!=='review'){selected=p.day;render();plan();return}
   if(!model.count)planEdit(-1,()=>plan());else plan()
  })
 },preview?undefined:'plannerAction658','plannerOpen658');
 root.replaceChildren(title,detail,stats,action);
 if(preview){root.inert=true;root.removeAttribute('id')}else root.onclick=null;
 return model
}
function refreshPlanner658(){
 clearTimeout(plannerTimer658);
 if(document.documentElement.hasAttribute('data-safe60')||!plannerOpen660||plannerCard658.hidden||$('calendarCard').hidden||!on('plan')||page3!=='calendar'||document.hidden)return;
 const now=new Date(),model=masked?null:plannerModel658(now),signature=JSON.stringify([M(),masked,work().planCard658,model,state.rev]);
 if(signature!==plannerSignature658){plannerSignature658=signature;plannerTile658(plannerCard658)}
 if(model){const next=new Date(now);if(model.nextMinute===1440)next.setHours(24,0,0,0);else next.setHours(Math.floor(model.nextMinute/60),model.nextMinute%60,0,0);plannerTimer658=setTimeout(refreshPlanner658,Math.max(1000,next-now+100))}
}
document.addEventListener('visibilitychange',refreshPlanner658);window.addEventListener('pageshow',refreshPlanner658);
const smart654=el('section','smart654');smart654.hidden=true;smart654.setAttribute('aria-label','Fajranto Smart');document.body.append(smart654);smart654.setAttribute('role','status');smart654.setAttribute('aria-live','polite');
let smartTimer654,smartKey654='',smartHide116,smartExit116,dismissed654='',smartView116='',smartViewSig116='',smartPending116;
const smartStorage654=()=>localName+accountSuffix()+':smart654';
function smartDismissed654(today){
 const key=smartStorage654();try{return localStorage.getItem(key)===today||dismissed654===key+':'+today}catch{return dismissed654===key+':'+today}
}
const smartLabels661={
 review:'Zakończone zmiany do zatwierdzenia|Completed shifts to review|Завершені зміни для підтвердження',
 shift:'Dzisiejsze zmiany|Today’s shifts|Сьогоднішні зміни',
 tomorrow:'Jutrzejsza zmiana|Tomorrow’s shift|Завтрашня зміна',
 payday:'Termin wypłaty|Payday|Дата виплати',
 report:'Rozliczenie miesiąca|Monthly statement|Місячний розрахунок',
 goal:'Osiągnięte cele|Reached goals|Досягнуті цілі',
 forecast:'Przewidywane osiągnięcie celu|Projected goal achievement|Прогноз досягнення цілі',
 backup:'Kopia zapasowa|Backup|Резервна копія',
 l4:'Nierozliczone L4|Pending sick leave|Нерозрахований лікарняний',leave:'Urlopy Pro|Leave Pro|Відпустки Pro'
};
function smartSettings661(parent=null){
 screen('config',parent);h.textContent='Fajranto Smart';
 const origin=state.rev,u=ui3(),draft=structuredClone(u.smart661||{off:[],lead:3});let enabled=u.smart654!==false;
 note('Podpowiedzi wysuwają się z góry podczas korzystania z aplikacji. Jedna naraz; sprawy pozostają w centrum Smart. To nie są powiadomienia systemowe.|Suggestions slide in from the top while using the app. One at a time; items remain in Smart. These are not system notifications.|Підказки з’являються зверху під час користування застосунком. Одна за раз; справи залишаються у Smart. Це не системні сповіщення.');
 toggle(T('Włącz Fajranto Smart|Enable Fajranto Smart|Увімкнути Fajranto Smart'),enabled,v=>{enabled=v;options.hidden=!v},'smartMaster661');
 const options=el('div','smartOptions661');body.append(options);options.hidden=!enabled;
 for(const k of P.smartKinds661){
  const row=el('label','check30',T(smartLabels661[k])),input=el('input');input.type='checkbox';input.checked=!draft.off.includes(k);input.id='smart661_'+k;
  input.onchange=()=>{draft.off=draft.off.filter(x=>x!==k);if(!input.checked)draft.off.push(k);if(k==='payday')leadRow.hidden=!input.checked};row.append(input);options.append(row)
 }
 const leadRow=el('label','field30',T('Przypomnij przed wypłatą|Remind before payday|Нагадати до виплати')),lead=el('select');lead.id='smartLead661';
 for(const n of [1,3,7])lead.add(new Option(String(n)+' '+T(n===1?'dzień|day|день':'dni|days|днів'),String(n)));
 lead.value=String(draft.lead);lead.onchange=()=>draft.lead=+lead.value;leadRow.append(lead);leadRow.hidden=draft.off.includes('payday');options.append(leadRow);
 options.append(el('p','',T('Częstotliwość kopii ustawisz w Kopie i odzyskiwanie danych. Zamknięcie banera ukrywa tylko to powiadomienie; sprawa nadal jest w centrum.|Set backup frequency in Backups & recovery. Dismissing a banner hides only that notification; the item remains in Smart.|Періодичність копій задається в налаштуваннях резервних копій. Закриття банера приховує тільки це сповіщення; справа залишається в Smart.')));
 action('Zapisz|Save|Зберегти',()=>{
  if(origin!==state.rev||!P.validSmart661(draft))throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
  saveUI({...ui3(),smart654:enabled,smart661:draft},dlg)
 },'saveSmart661')
}
function smartModel654(now,options={}){
 const today=iso(now),minute=now.getHours()*60+now.getMinutes(),u=ui3(),k=today.slice(0,7),all=!!options.all,unified=typeof Automation135!=='undefined',collect=all||unified;
 if(document.hidden||masked||u.smart654===false||(!all&&(page3!=='calendar'||u.showCalendar19===false||M()!==k)))return null;
 if(!all&&smartDismissed654(today))return {today,nextMinute:1440};
 const cfg=u.smart661||{off:[],lead:3},enabled=k=>!cfg.off.includes(k);
 if(cfg.off.length===P.smartKinds661.length)return null;
 const w=work(),plannerVisible=typeof Desk40!=='undefined'&&Desk40.plannerVisible658?.()&&plannerShown660()&&page3==='calendar'&&M()===k;
 const live=unified&&typeof live212!=='undefined'?live212.start217():null;
 const prefer219=Number.isFinite(live)?p=>liveMatch219(p,live,offset(today)+minute)!==null:null;
 const shift=on('plan')&&(collect||!plannerVisible)?P.smartShift654(w,state.rows,state.look.marks32,today,minute,{review:enabled('review'),shift:enabled('shift'),tomorrow:enabled('tomorrow'),all:collect,prefer219}):{nextMinute:1440};
 let suggestions=collect?(shift.suggestions||[]):shift.suggestion?[shift.suggestion]:[];
 if(prefer219)suggestions=suggestions.map(x=>x.plan&&['review','active'].includes(x.kind)&&prefer219(x.plan)?{...x,live217:true}:x);
 if(typeof SmartScan126!=='undefined'&&enabled('review')&&(collect||!suggestions.length)){const pending=SmartScan126.relevant(w,state.rows,state.look.marks32,today).slice().sort((a,b)=>a.day.localeCompare(b.day)).find(p=>p.kind!=='start'||p.day<today);if(pending)suggestions.push({kind:'review',issue:'scan126',focus:pending.day})}
 if(typeof WorkCentre130!=='undefined'&&enabled('review')&&on('plan')&&(collect||!suggestions.length)&&(unified||!suggestions.some(x=>x.kind==='review'))){const old=centreReview130(k,today,minute);if(old)suggestions.push({kind:'review',issue:'centre130',focus:old.day,stamp:String(old.plans.reduce((h,x)=>Math.imul(h^x.p.a^Math.imul(x.p.b,31),16777619)>>>0,2166136261))})}
 if(typeof DataAudit133!=='undefined'&&enabled('review')&&(collect||!suggestions.length)){const previous=Finance132.previous(k),notice=DataAudit133.notice(auditModel133(k,now))||(previous&&DataAudit133.notice(auditModel133(previous,now)));if(notice)suggestions.push(notice)}
 const skipPay173=x=>{if(typeof Finance132==='undefined')return false;const m=financeMonth132(x.focus.slice(0,7),today),q=m.reconciliation169,p=q?.rows.find(r=>r.due===x.due);return !!(p&&p.expected>0&&p.balance===0&&!m.incomplete&&!q.unassigned&&!q.unassignedCount&&(p.source169==='manual'||p.source169==='derived'&&m.closed&&!m.estimated))};
 const pay=enabled('payday')&&(state.rows.length||w.plans.length||w.items.length||w.terms.length||state.look.driver15?.on)&&(on('report')||on('history'))?P.nextPay168(w,today,u.day,cfg.lead,skipPay173):null;
 if(pay){if(!suggestions.length)suggestions.push(pay);else if(suggestions[0].kind==='tomorrow'&&pay.days===0)suggestions.unshift(pay);else if(collect)suggestions.push(pay)}
 if(collect||!suggestions.length){
  const z=summary(k),g=active3('goals')?state.look.goals?.[k]:null;
  const add=x=>{if(collect||!suggestions.length)suggestions.push(x)};
  if(enabled('leave')&&typeof Leave119!=='undefined'){const pro=typeof Leave121!=='undefined'&&typeof Leave120!=='undefined',v=pro?balance121(w,today.slice(0,4),today):Leave119.balance(state.look,today.slice(0,4),today),issue=pro?Leave121.reminders(v,today):'';if(v.left<0)add({kind:'leave'});else if(issue&&issue!=='carry'&&issue!=='hours')add({kind:'leave',issue});else if(state.look.marks32?.[move(today,1)]===2&&state.look.marks32?.[today]!==2)add({kind:'leave',due:move(today,1)});else if(issue==='hours'){const focus=v.firstUnknown;if(typeof Leave122!=='undefined'&&focus&&vacationProposals120(focus.slice(0,7)).some(it=>it.day===focus&&it.entry))add({kind:'leave',settle:true,focus});else add({kind:'leave',issue,focus})}else if(typeof Leave120!=='undefined'&&Leave120.config(w).policy!=='off'&&z.vacation?.pending)add({kind:'leave',settle:true});else if(typeof Leave122!=='undefined'&&Leave120.config(w).policy!=='off'&&leavePendingMonths122().some(m=>m<=k)){add({kind:'leave',settle:true,focus:leavePendingMonths122().find(m=>m<=k)+'-01'})}else if(typeof Leave122!=='undefined'&&z.vacation?.blocked)add({kind:'leave',issue:'deduction',focus:k+'-01',settle:true});else if(typeof Leave122!=='undefined'){const notice=leaveNotice122(k);if(notice)add(notice);else if(issue)add({kind:'leave',issue})}else if(issue)add({kind:'leave',issue})}
  if(typeof WorkEngine123!=='undefined'&&enabled('leave')&&(unified||!suggestions.some(x=>x.kind==='leave'))){const c=WorkEngine123.config(w);if(c&&(typeof WorkEngine124!=='undefined'?WorkEngine124.limits(w,balance121(w,today.slice(0,4),today)):WorkEngine123.limits(c,balance121(w,today.slice(0,4),today))).some(l=>l.max!==null&&!l.unknown&&l.used>l.max))add({kind:'leave',issue:'engineLimit',focus:k+'-01'})}
  if(typeof WorkEngine124!=='undefined'&&w.engine123&&(!P.term(w,k+'-01')||P.term(w,k+'-01').contract==='job')&&enabled('leave')&&(unified||!suggestions.some(x=>x.kind==='leave'))){const b=balance121(w,today.slice(0,4),today),q=WorkEngine124.entitlement(w,b.year,today);if(q&&q.minutes!==null&&b.hourly&&!b.unknown&&b.base!==q.minutes)add({kind:'leave',issue:'engineQuota',focus:k+'-01'})}
  if(enabled('l4')&&typeof window!=='undefined'&&window.L4105?.smartNotice115?.(k))add({kind:'l4'});
  if(typeof WorkEngine123!=='undefined'&&enabled('report')&&on('report')&&(z.minutes>0||w.engine124?.period>1)){
   const t=engineTime123(k),comp=typeof WorkEngine124!=='undefined'&&(t.holidayWork.length||WorkEngine124.config(w).w5.length||w.engine124?.period>1)?engineComp124(k):[];
   if(typeof SmartNotice127!=='undefined'){const partialOK=(d,ps)=>typeof Leave121!=='undefined'&&!!Leave121.partial?.(w,d)&&!ps.some(p=>Leave121.overlaps(w,p));for(const x of SmartNotice127.engineIssues(z.pieces||[],state.look.marks32,partialOK,comp))add(x)}
   else if(t.collision||comp.some(e=>!e.validLink))add({kind:'report',issue:'engine',focus:k+'-01'})
  }
  if(typeof Finance132!=='undefined'&&enabled('report')&&on('report')&&!unified&&!suggestions.some(x=>['report','leave','l4'].includes(x.kind))){const previous=Finance132.previous(k),current=financeMonth132(k,today),notice=current.reconciliation169?.review?Finance132.notice(current):previous&&Finance132.notice(financeMonth132(previous,today));if(notice)add(notice)}
  if(!suggestions.some(x=>x.kind==='report'&&!x.issue)&&enabled('report')&&on('report')&&z.minutes>0&&move(today,3).slice(0,7)!==k)add({kind:'report'});
  if(enabled('goal')&&g?.n>0&&z.minutes>=g.n)add({kind:'hours'});
  if(enabled('goal')&&g?.pay>0&&!z.payrollIncomplete167&&z.net>=g.pay)add({kind:'pay',estimated:z.estimated});
  if((collect||!suggestions.length)&&enabled('forecast')&&g?.pay>0&&z.net<g.pay&&on('plan')&&w.plans.length&&(M()===k?monthPlan():P.planMonth(w,k)).plans.some(p=>range(p)[0]>=offset(today)+minute)){
   const pred=M()===k?forecast():P.forecast(w,state.rows,state.look.driver15,k,state.look.marks32,state.look.l4105,day());if(!pred.payrollIncomplete167&&pred.net>=g.pay)add({kind:'forecast'})
  }
  if(enabled('backup')&&typeof toolsReady!=='undefined'&&toolsReady&&backupDue187(+now)&&backupReady199()){
   if(typeof SmartNotice127!=='undefined'&&SmartNotice127.backup199)add(SmartNotice127.backup199(settings.exported,settings.confirmed,settings.snooze187));
   else add({kind:'backup',issue:settings.exported>(settings.confirmed||0)?'verify187':'create187'})
  }
 }
 if(unified){
  if(enabled('leave')&&typeof Leave120!=='undefined'){
   const due=move(today,1);
   if(state.look.marks32?.[due]===2&&state.look.marks32?.[today]!==2&&!suggestions.some(x=>x.kind==='leave'&&x.due===due))suggestions.push({kind:'leave',due});
   if(Leave120.config(w).policy!=='off'&&typeof Leave122!=='undefined'){
    const pending=leavePendingMonths122().find(m=>m<=k&&!suggestions.some(x=>x.kind==='leave'&&x.settle&&(x.focus?.slice(0,7)||k)===m));
    if(pending)suggestions.push({kind:'leave',settle:true,focus:pending+'-01'});
    const issue=leaveNotice122(k);if(issue&&!suggestions.some(x=>x.kind==='leave'&&x.issue===issue.issue&&x.focus===issue.focus))suggestions.push(issue)
   }
  }
  const previous=typeof Finance132!=='undefined'?Finance132.previous(k):null;
  if(previous){
   if(enabled('review')&&on('plan')&&typeof DataAudit133!=='undefined'){
    const old=auditModel133(previous,now).issues.find(x=>x.kind==='missing');
    if(old&&!suggestions.some(x=>x.issue==='centre130'&&x.focus===old.day))suggestions.push({kind:'review',issue:'centre130',focus:old.day,stamp:String(old.planned)+'-'+String(old.actual)})
   }
   if(enabled('l4')&&typeof window!=='undefined'&&!suggestions.some(x=>x.kind==='l4')&&window.L4105?.smartNotice115?.(previous))suggestions.push({kind:'l4',issue:'l4Older135',focus:previous+'-01'});
  }
  if(enabled('report')&&on('report')&&typeof Finance132!=='undefined')for(const period of [k,previous].filter(Boolean)){
   const m=financeMonth132(period,today),absencePrompt=!!(m.absence172?.review&&suggestions.some(x=>['leave','l4'].includes(x.kind)&&!x.due&&(x.focus?.slice(0,7)||k)===period));
   let receiptReminder=null;
   if(enabled('report')&&enabled('payday')&&period===previous)receiptReminder=Automation135.receipt(m,today,u.day,summary(period).settlement168);
   const auto=Automation135.payroll173(m,today,{receiptReminder:null,absencePrompt,deadlineEnabled:enabled('payday')}),notice=auto||Finance132.notice(m)||receiptReminder;
   if(notice)suggestions.push(notice)
  }
  suggestions=Automation135.queue(suggestions,today,typeof SmartNotice127!=='undefined'?SmartNotice127.identity:undefined);
 }
 let nextMinute=shift.nextMinute;
 if(typeof SmartNotice127!=='undefined'){const rows=noticeRows127(+now);suggestions=suggestions.filter(x=>!SmartNotice127.hidden(rows,x,today,+now));for(const r of rows)if(r.status==='snooze'&&r.until>+now)nextMinute=Math.min(nextMinute,Math.min(1440,minute+Math.max(1,Math.ceil((r.until-+now)/60000))))}
 let popup=unified?Automation135.popup(suggestions,typeof smartPersonal117==='function'?smartPersonal117()?.noticeMode:'all',plannerVisible):(all?(plannerVisible?suggestions.filter(x=>!x.plan):suggestions):suggestions);
 if(unified){
  const rest=!!state.look.marks32?.[today]||state.look.l4105?.entries?.some(e=>e.start<=today&&e.end>=today);
  const timed=Automation135.timing217(popup,minute,Number.isFinite(live),rest);
  popup=timed.allow;nextMinute=Math.min(nextMinute,timed.nextMinute)
 }
 return {today,minute,nextMinute,suggestion:suggestions[0],suggestions,popup,workflow:unified?Automation135.workflow(suggestions):null};
}
function backupReady199(){
 if(typeof window==='undefined')return toolsReady;
 const e=window.E2EE182;
 return toolsReady&&!window.Temp8?.enabled&&!e?.pending&&!e?.running&&!e?.locked&&!conflictRow&&!!window.SmartNews196?.canOpen?.()
}
const smartSignature654=m=>m?.suggestion?JSON.stringify([smartStorage654(),m.today,m.suggestion]):'';
const smartCopy116=x=>x.live217&&x.kind==='review'?['Minął planowany koniec zmiany. Pomiar trwa.|Scheduled end reached. Your timer is still running.|Запланована зміна завершилась. Відлік триває.','Sprawdź Live Work|Review Live Work|Перевірити Live Work']:({
  review:[x.issue==='audit133'?'Sprawdź możliwe niezgodności w danych|Review possible data discrepancies|Перевірте можливі розбіжності':x.issue==='centre130'?'Brakuje zapisu godzin ze starszego grafiku|Older scheduled shift needs review|Бракує запису зі старого графіка':x.issue==='scan126'?'Smart Scan: wpis czeka na uzupełnienie|Smart Scan: entry needs completion|Smart Scan: запис потребує доповнення':'Plan czeka na zatwierdzenie|Planned shift awaiting review|Запланована зміна очікує підтвердження',x.issue==='audit133'?'Sprawdź dane|Review data|Перевірити дані':'Sprawdź godziny|Review hours|Перевірити години'],
  active:['Zaplanowana zmiana trwa|Scheduled shift in progress|Запланована зміна триває','Otwórz grafik|Open schedule|Відкрити графік'],
  upcoming:['Dziś masz zmianę w grafiku|Shift scheduled today|Сьогодні зміна за графіком','Otwórz grafik|Open schedule|Відкрити графік'],
  tomorrow:['Jutro masz zmianę w grafiku|Shift scheduled tomorrow|Завтра зміна за графіком','Otwórz grafik|Open schedule|Відкрити графік'],
  payday:[x.days===0?'Dzisiaj ustawiony dzień wypłaty|Today is your set payday|Сьогодні встановлений день виплати':'Zbliża się ustawiony termin wypłaty|Your set payday is approaching|Наближається встановлений день виплати','Zobacz wypłaty|View pay|Переглянути виплати'],
  forecast:['Według grafiku możesz osiągnąć cel finansowy|Your schedule projects reaching the pay goal|За графіком можна досягти фінансової цілі','Zobacz cele|View goals|Переглянути цілі'],
  backup:x.issue==='verify187'?['Czy pobrany plik da się otworzyć?|Can you open your download?|Чи відкривається завантажений файл?','Sprawdź kopię|Check backup|Перевірити копію']:['Zapisz aktualną kopię danych|Save an up-to-date backup|Збережіть актуальну копію даних','Utwórz kopię|Create backup|Створити копію'],
  leave:[x.issue==='engineQuota'?'Sprawdź aktualną propozycję puli urlopowej|Review updated leave quota suggestion|Перевірте оновлену пропозицію квоти':x.issue==='engineLimit'?'Sprawdź limit siły wyższej lub opieki|Review force majeure or childcare limit|Перевірте ліміт форс-мажору або догляду':x.issue==='deduction'?'Sprawdź potrącenia urlopowe|Review leave deductions|Перевірте утримання відпустки':x.issue==='difference'?'Porównaj zapisany przelew z rozliczeniem urlopu|Compare recorded transfer with leave settlement|Порівняйте переказ з розрахунком відпустки':x.settle?'Urlop czeka na rozliczenie|Leave awaits settlement|Відпустка очікує розрахунку':x.issue==='hours'?'Brakuje godzin do salda urlopu|Leave balance is missing hours|Бракує годин для балансу':x.issue==='carry'?'Sprawdź zaległy urlop i termin z kadrami|Review carryover leave and deadline with HR|Перевірте залишок і термін з кадрами':x.issue==='demand'?'Sprawdź liczbę dni na żądanie|Review on-demand leave days|Перевірте дні на вимогу':x.issue==='care'?'Sprawdź liczbę dni urlopu opiekuńczego|Review carer’s leave days|Перевірте дні догляду':x.due?'Jutro zaczyna się oznaczony urlop|Marked leave starts tomorrow|Позначена відпустка починається завтра':'Przekroczona ustawiona pula urlopu|Configured leave quota exceeded|Перевищено встановлений ліміт відпустки','Sprawdź urlop|Review leave|Перевірити відпустку'],
  l4:[x.issue==='l4Older135'?'L4 z poprzedniego miesiąca do sprawdzenia|Previous month’s sick leave needs review|Лікарняний за минулий місяць до перевірки':'L4 czeka na rozliczenie|Sick leave is awaiting review|Лікарняний очікує розрахунку','Sprawdź L4|Review sick leave|Перевірити лікарняний'],
  report:[x.issue==='receipt135'?'Brak zapisu przelewu za poprzedni miesiąc|No logged transfer for previous month|Немає запису переказу за минулий місяць':x.issue==='finance132'?(x.reason==='incomplete173'?'Uzupełnij dane rozliczenia|Complete payroll records|Доповніть записи розрахунку':x.reason==='deadline173'?'Sprawdź zapis wypłaty po terminie|Review payment record after deadline|Перевірте запис виплати після дати':x.reason==='reconcile169'?'Sprawdź przypisanie wypłat i kwot|Review payment allocations|Перевірте прив’язку виплат':'Różnica kwot w zapisach poprzedniego miesiąca|Amounts differ in last month’s records|Різниця сум у записах минулого місяця'):x.issue==='engineL4'?'Zapisana praca pokrywa się z L4|Logged work overlaps sick leave|Записана робота збігається з лікарняним':x.issue==='engineLeave'?'Zapisana praca pokrywa się z urlopem|Logged work overlaps leave|Записана робота збігається з відпусткою':x.issue==='engineComp'?(x.reason==='sunday'?'Praca w niedzielę · sprawdź dzień wolny|Sunday work · review rest day|Робота в неділю · перевірте вихідний':x.reason==='w5'?'Praca w oznaczonym dniu W5 · sprawdź|Work on marked W5 rest day · review|Робота у позначений день W5 · перевірте':'Praca w święto · sprawdź dzień wolny|Holiday work · review rest day|Робота у свято · перевірте вихідний'):x.issue==='engine'?'Sprawdź pracę w święto lub kolizję nieobecności|Review holiday work or absence overlap|Перевірте святкову роботу або перетин відсутності':'Koniec miesiąca coraz bliżej|Month end is approaching|Наближається кінець місяця',['finance132','receipt135'].includes(x.issue)?'Otwórz Finanse Pro|Open Finance Pro|Відкрити Фінанси Pro':['engineL4','engineLeave'].includes(x.issue)?'Otwórz dzień|Open day|Відкрити день':x.issue==='engineComp'?'Sprawdź dzień wolny|Review rest day|Перевірити вихідний':x.issue==='engine'?'Czas pracy i urlopy|Working time & leave|Робочий час і відпустки':'Sprawdź rozliczenie|Review pay statement|Перевірити розрахунок'],
  hours:['Cel godzinowy osiągnięty|Hours goal reached|Ціль у годинах досягнуто','Zobacz cele|View goals|Переглянути цілі'],
  pay:[x.estimated?'Szacunkowo cel finansowy osiągnięty|Estimated pay goal reached|Орієнтовно фінансової цілі досягнуто':'Cel finansowy osiągnięty|Pay goal reached|Фінансової цілі досягнуто','Zobacz cele|View goals|Переглянути цілі']
 })[x.kind];
// Local, bounded notification metadata; no financial amounts, notes or entries are stored.
const smartScope116=()=>localName+accountSuffix()+':smart116:'+encodeURIComponent(P.scope167(work()));
const smartEvent116=(x,today)=>x.kind==='backup'&&x.stamp?SmartNotice127.identity(x,today):JSON.stringify([today,x.kind,x.due||'',x.plan?.day||'',x.plan?.a??'',x.plan?.b??'',!!x.estimated,...(x.settle?['settle',...(x.focus?[x.focus]:[])]:[]),...(x.issue?[x.issue,x.focus||'',x.reason||'',x.stamp||'']:[])]);
let smartLocal116='',smartMemory116=[];
function smartLog116(){
 const scope=smartScope116();if(smartLocal116!==scope){smartLocal116=scope;smartMemory116=[];try{const a=JSON.parse(localStorage.getItem(scope)||'[]');if(Array.isArray(a))smartMemory116=a.filter(r=>r&&typeof r.id==='string'&&r.id.length<160&&typeof r.kind==='string'&&['shown','dismissed','opened'].includes(r.status)&&Number.isFinite(r.at)&&r.at>0&&r.at<=8640000000000000).slice(0,30)}catch{}}
 return smartMemory116;
}
function smartRemember116(x,today,status){
 const id=smartEvent116(x,today),rows=smartLog116();smartMemory116=[{id,kind:x.kind,status,at:Date.now()},...rows.filter(r=>r.id!==id)].slice(0,30);
 try{localStorage.setItem(smartScope116(),JSON.stringify(smartMemory116))}catch{}
}
const noticeScope127=()=>smartScope116().replace(':smart116:',':smart127:');
let noticeLocal127='',noticeMemory127=[];
function noticeRows127(now=Date.now()){if(typeof SmartNotice127==='undefined')return [];const scope=noticeScope127();if(noticeLocal127!==scope){noticeLocal127=scope;try{noticeMemory127=JSON.parse(localStorage.getItem(scope)||'[]')}catch{noticeMemory127=[]}}noticeMemory127=SmartNotice127.clean(noticeMemory127,now);return noticeMemory127}
function noticeSave127(rows){noticeMemory127=rows;try{localStorage.setItem(noticeScope127(),JSON.stringify(rows))}catch{}}
function noticeChange127(x,today,status,scope,until){if(typeof SmartNotice127==='undefined'||scope!==smartScope116()||masked||smartBlocked116())return;const now=Date.now();noticeSave127(SmartNotice127.remember(noticeRows127(now),x,today,status,now,until));const id=smartEvent116(x,today);smartMemory116=smartLog116().filter(r=>r.id!==id&&!(typeof Automation135!=='undefined'&&Automation135.repeat217(x,today,r)));try{localStorage.setItem(smartScope116(),JSON.stringify(smartMemory116))}catch{}smartKey654='';smartViewSig116='';smartHideBanner116(true);refreshSmart654()}
function noticeRestore127(id,scope){if(scope!==smartScope116()||masked||smartBlocked116())return;noticeSave127(noticeRows127().filter(r=>r.id!==id));smartKey654='';smartViewSig116='';refreshSmart654()}
function noticeHistory127(){if(typeof SmartNotice127==='undefined')return;const scope=smartScope116(),rows=noticeRows127();if(!rows.length)return;group('Pominięte sprawy|Hidden items|Приховані справи');for(const r of rows){const line=el('div','smartHistory116 noticeHistory127'),copy=smartCopy116(r);line.append(el('b','',copy?T(copy[0]):r.kind),el('small','',(r.focus?dateLabel(r.focus)+' · ':'')+T(r.status==='ignore'?'Pominięto|Ignored|Пропущено':'Odłożono do|Snoozed until|Відкладено до')+(r.status==='snooze'?' '+new Date(r.until).toLocaleString():'')),btn(T('Przywróć|Restore|Відновити'),()=>noticeRestore127(r.id,scope)));body.append(line)}}
function eraseSmart116(scope){
 const e=window.Smart117;if(e&&!e.erase(localStorage,scope))return false;if(smartPersonalScope117.startsWith(scope+':smart117:')){smartPersonalScope117='';smartPrefs117=null;smartClearChat117()}
 try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k===scope+':smart654'||k?.startsWith(scope+':smart116:')||k?.startsWith(scope+':scan126:')||k?.startsWith(scope+':smart127:'))localStorage.removeItem(k)}if(dismissed654.startsWith(scope+':smart654:'))dismissed654='';if(smartLocal116.startsWith(scope+':smart116:')){smartLocal116='';smartMemory116=[]}if(noticeLocal127.startsWith(scope+':smart127:')){noticeLocal127='';noticeMemory127=[]}return true}catch{return false}
}
const dock116=el('span','smartDock116'),smartButton116=btn('',()=>openSmartCentre116(),'smartButton116','smartButton116'),smartCount116=el('span','smartCount116','');
smartButton116.append(lumiOrb125('smartIcon116'),smartCount116);smartCount116.hidden=true;
smartButton116.setAttribute('aria-label','Fajranto Lumi');smartButton116.setAttribute('aria-haspopup','dialog');dock116.append(smartButton116);document.querySelector('.tabs26').append(dock116);
const neo205=el('span','neo205');
neo205.setAttribute('aria-hidden','true');
smartButton116.replaceChildren(neo205,smartCount116);
const resetNeo205=(()=>{
 const key='fajranto:lumi-position:205';
 let pos=null,dx=0,dy=0,drag=null,block=false;
 try{const a=JSON.parse(localStorage.getItem(key));if(Array.isArray(a)&&a.length===2&&a.every(x=>Number.isFinite(x)&&x>=0&&x<=1))pos=a}catch{}
 function place(point){
  const r=dock116.getBoundingClientRect(),bar=dock116.parentElement.getBoundingClientRect();
  if(!r.width)return;
  const left=16,top=48,w=Math.max(1,innerWidth-r.width-left-16),h=Math.max(1,Math.min(innerHeight,bar.top)-r.height-top-12);
  if(point)pos=[(point.x-left)/w,(point.y-top)/h].map(v=>Math.max(0,Math.min(1,v)));
  dx=pos?Math.round(left+w*pos[0]-r.left+dx):0;
  dy=pos?Math.round(top+h*pos[1]-r.top+dy):0;
  dock116.style.transform='translate('+dx+'px,'+dy+'px)'
 }
 const b=smartButton116;
 b.addEventListener('pointerdown',e=>{
  if(!e.isPrimary||e.button!==0||drag)return;
  block=false;
  const r=b.getBoundingClientRect();
  drag={at207:e.timeStamp,id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top,old:pos};
  b.setPointerCapture(e.pointerId)
 });
 b.addEventListener('pointermove',e=>{
  if(drag?.id!==e.pointerId)return;
  const x=e.clientX-drag.x,y=e.clientY-drag.y;
  if(!block&&Math.hypot(x,y)<7)return;
  block=true;dock116.classList.add('moving205');place({x:drag.left+x,y:drag.top+y})
 });
 function finish(e){
  if(drag?.id!==e.pointerId)return;
  if(e.type!=='pointerup'){pos=drag.old;place()}
  else if(block)try{localStorage.setItem(key,JSON.stringify(pos))}catch{}
  const hold=e.type==='pointerup'&&!block&&e.timeStamp-drag.at207>=550&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<7;
  drag=null;dock116.classList.remove('moving205');
  if(hold&&!dlg.open&&!masked&&!smartBlocked116()){
   block=true;openSmartCentre116('chat');body.querySelector('.mic207')?.click()
  }
 }
 for(const event of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(event,finish);
 b.addEventListener('click',e=>{if(block&&e.detail){e.preventDefault();e.stopImmediatePropagation()}block=false},true);
 window.addEventListener('resize',()=>place());
 if(typeof ResizeObserver==='function')new ResizeObserver(()=>place()).observe(dock116);
 window.requestAnimationFrame?.(()=>place());
 return ()=>{pos=null;place();try{localStorage.removeItem(key)}catch{}}
})();
function lumiOrb125(cls=''){const orb=el('span',cls+' lumiOrb125'),core=el('span','lumiCore125');core.append(el('i','lumiSun125'),el('i','lumiMark125'),el('i','lumiEyes125'));orb.append(core);orb.setAttribute('aria-hidden','true');return orb}
function smartBlocked116(){return document.hidden||document.body.classList.contains('guarded')||document.body.hasAttribute('data-wait13')||document.documentElement.hasAttribute('data-safe60')||!started||busy||stopped||exiting}
function smartHideBanner116(immediate=false){
 clearTimeout(smartHide116);clearTimeout(smartExit116);
 if(smart654.hidden)return;
 if(immediate){smart654.hidden=true;smart654.classList.remove('smartOut116');return}
 smart654.classList.add('smartOut116');smartExit116=setTimeout(()=>{smart654.hidden=true;smart654.classList.remove('smartOut116')},220)
}
function smartAction116(x,today,scope=smartScope116()){
 if(smartBlocked116()||masked||scope!==smartScope116())return;
 const m=smartModel654(new Date(),{all:true}),id=smartEvent116(x,today),choice=m?.suggestions.find(y=>smartEvent116(y,m.today)===id);
 if(!choice||!!x.live217!==!!choice.live217){refreshSmart654();return}
 smartRemember116(choice,m.today,'opened');smartHideBanner116(true);
 if(dlg.open)dlg.close();
 // Backup actions must never navigate the calendar, download or restore on their own.
 if(smartBlocked116()||masked||scope!==smartScope116())return;
 else if(choice.kind==='backup'){
  if(!backupReady199()||document.querySelector('dialog[open]'))return;
  panel('safe');
  const section=$(choice.issue==='verify187'?'check10':'create10');
  if(section&&$('backup617').open){
   section.open=true;section.querySelector('summary')?.focus({preventScroll:true})
  }
  return
 }
 // Actions always target the month of the current suggestion, not a browsing month.
 if(choice.live217&&choice.kind==='review'){live212.review217();return}
 if(choice.plan)selected=choice.plan.day;else if(['engineL4','engineLeave','engineComp','finance132','audit133','receipt135','l4Older135'].includes(choice.issue)&&choice.focus)selected=choice.focus;else if(choice.issue==='payPlan168'&&choice.focus)selected=choice.focus;else if(M()!==m.today.slice(0,7))selected=m.today;
 if(page3!=='calendar'&&!['hours','pay','forecast'].includes(choice.kind))switch3('calendar');
 render();
 if(['engineL4','engineLeave'].includes(choice.issue))guard(dayMenu);else if(choice.issue==='engineComp')guard(()=>enginePeriod124(choice.focus));else if(['finance132','receipt135'].includes(choice.issue))guard(()=>finance132(home));else if(choice.issue==='audit133')guard(()=>audit133(home));else if(choice.issue==='centre130'){selected=choice.focus;render();guard(()=>centreDay130(choice.focus,centre130))}else if(choice.issue==='scan126')guard(()=>scanHome126(home,choice.focus));else if(choice.kind==='review')openEdit(undefined,{rev:state.rev,index:choice.index,plan:choice.plan});
 else if(choice.plan)guard(()=>plan());
 else if(choice.kind==='leave'){if(choice.due)selected=choice.due;else if(choice.focus)selected=choice.focus;else if(choice.issue)selected=day();render();if(['engineLimit','engineQuota'].includes(choice.issue))guard(engineHome123);else if(choice.settle)vacationReview120();else openMark(true)}else if(choice.kind==='l4')window.L4105?.openReview115?.(M());else if(choice.kind==='report')guard(()=>choice.issue==='engine'?(typeof WorkEngine124!=='undefined'&&!engineTime123(M()).collision?enginePeriod124():engineHome123()):report());else if(choice.kind==='payday')guard(()=>choice.issue==='payPlan168'?finance132(home):on('history')?history():report());else switch3('goals')
}
function smartContent116(x,today,center=false){
 const copy=smartCopy116(x),p=x.plan,scope=smartScope116(),content=el('div','smartBody654');
 if(!center)content.append(el('small','smartApp116','Fajranto Lumi'));
 content.append(el('b','',T(copy[0])));
 if(center&&x.kind==='backup'&&typeof SmartNotice127!=='undefined'&&SmartNotice127.backupHint199){
  const context=smartPersonal117()?.context!==false,cloud=context&&!!ownerId;
  const encrypted=cloud&&!!window.E2EE182?.active;
  const hint=SmartNotice127.backupHint199(x.issue==='verify187',context,cloud,encrypted,encrypted&&window.Access8?.ready?.());
  content.append(el('small','backupHint199',T(hint)))
 }
 if(['finance132','audit133','receipt135','l4Older135'].includes(x.issue)&&x.focus)content.append(el('small','noticeDate127',monthLabel(x.focus.slice(0,7))));
 if(x.focus&&(['engineL4','engineLeave','engineComp','centre130','scan126'].includes(x.issue)||x.kind==='leave'&&!x.settle))content.append(el('small','noticeDate127',dateLabel(x.focus)));
 if(x.kind==='leave'&&x.settle&&x.focus)content.append(el('small','noticeDate127',monthLabel(x.focus.slice(0,7))));
 if(x.due)content.append(el('small','',x.issue==='engineComp'?T('Sprawdź do: |Review by: |Перевірте до: ')+dateLabel(x.due):dateLabel(x.due)));
 if(x.issue==='receipt135')content.append(el('small','',T('Sprawdź, czy przelew został zapisany. Brak zapisu nie oznacza braku wypłaty.|Check whether the transfer was logged. No record does not mean no payment.|Перевірте, чи записано переказ. Відсутність запису не означає відсутність виплати.')));
 if(x.issue==='engineComp')content.append(el('small','',T('Brak potwierdzonego dnia wolnego w zapisach. Jeśli to nie dotyczy Twojej pracy, możesz pominąć sugestię.|No confirmed rest day in your records. If not applicable, ignore the suggestion.|Немає підтвердженого вихідного. Якщо це не стосується роботи, пропустіть підказку.')));
 if(p)content.append(el('small','',dateLabel(p.day)+' · '+clock(p.a)+' – '+clock(p.b)+(p.b<p.a?' (+1)':'')));
 content.append(btn(T(copy[1]),()=>smartAction116(x,today,scope),center?undefined:'smartAction654'));
 if(center&&typeof SmartNotice127!=='undefined'){const actions=el('div','noticeActions127');actions.append(btn(T('Przypomnij za godzinę|Remind in an hour|Нагадати за годину'),()=>noticeChange127(x,today,'snooze',scope)),...(typeof Automation135!=='undefined'?[btn(T('Przypomnij jutro|Remind tomorrow|Нагадати завтра'),()=>noticeChange127(x,today,'snooze',scope,Automation135.tomorrow(Date.now())))]:[]),btn(T('Ignoruj|Ignore|Ігнорувати'),()=>noticeChange127(x,today,'ignore',scope)));content.append(actions)}
 return content
}
function smartShow116(x,today){
 smartHideBanner116(true);smart654.replaceChildren();
 const icon=lumiOrb125('smartLogo116');
 const scope=smartScope116(),hide=()=>{
  if(!masked&&!smartBlocked116()&&scope===smartScope116())smartRemember116(x,today,'dismissed');
  smartHideBanner116()
 };
 const dismiss=btn('×',hide,'smartDismiss654');
 dismiss.setAttribute('aria-label',T('Ukryj to powiadomienie|Dismiss this notification|Приховати це сповіщення'));
 smart654.append(icon,smartContent116(x,today),dismiss);smartRemember116(x,today,'shown');
 smart654.hidden=false;smartHide116=setTimeout(()=>smartHideBanner116(),8500);
 smart654.onfocusin=()=>clearTimeout(smartHide116);smart654.onfocusout=e=>{if(!smart654.contains(e.relatedTarget)){clearTimeout(smartHide116);smartHide116=setTimeout(()=>smartHideBanner116(),8500)}};
 // A vertical swipe on the banner closes it; controls still receive normal taps.
 let y=null;smart654.ontouchstart=e=>{y=e.touches.length===1?e.touches[0].clientY:null};
 smart654.ontouchend=e=>{if(y!==null&&e.changedTouches[0]&&e.changedTouches[0].clientY-y<-35){hide()}y=null};
}
// Personal assistant layer. Preference counters only are persisted; dialogue stays in memory.
let smartPersonalScope117='',smartPrefs117=null,smartChat117=[],smartInput117='',smartQuery117='',smartScenario117=0,smartScenarioMonth117='',smartUndo117=null,smartKnowledgeGroup117='all',smartChatSerial117=0;
// 0.6.118: local answer reveal, one bounded timer, no network or persisted partial text.
let smartTyping118=null,smartTypingTimer118=null;
function smartStopTyping118(){if(smartTypingTimer118!==null)clearTimeout(smartTypingTimer118);smartTypingTimer118=null;smartTyping118=null}
function smartMotion118(){
 const d=document.body.dataset;
 return !document.hidden&&!document.documentElement.hasAttribute('data-safe60')&&d.motion!=='0'&&!['0','eco'].includes(d.power41)&&d.performance69!=='economy'&&!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}
function smartTypingFrame118(parts,elapsed,duration){
 if(elapsed<260)return {waiting:true,count:0,done:false};
 const count=Math.min(parts.length,Math.max(1,Math.floor((elapsed-260)/duration*parts.length)));
 return {waiting:false,count,done:count===parts.length}
}
function smartStartTyping118(message){
 smartStopTyping118();if(!smartMotion118())return;
 // Include trailing whitespace so the completed text is identical, including line breaks.
 const parts=String(message.answer).match(/\S+\s*|^\s+/gu)||[];
 if(!parts.length)return;
 smartTyping118={message,scope:smartScope117(),parts,start:Date.now(),duration:Math.min(2800,Math.max(450,parts.length*54))}
}
function smartFollow118(node,force=false){
 const delta=node.getBoundingClientRect().bottom-body.getBoundingClientRect().bottom+12;
 if(force||delta>0)body.scrollTop+=delta
}
function smartAnswerEnd118(a,m){
 if(m.draft209)showAction209(a,m);
 if(m.rev!==state.rev)a.append(el('small','',T('Odpowiedź z wcześniejszego stanu danych.|Answer from an earlier data state.|Відповідь з попереднього стану даних.')));
 if(m.choices?.length){const wrap=el('div','smartChips117 lumiChoices125'),scope=smartScope117();for(const choice of m.choices)wrap.append(btn(choice.label,()=>{if(scope===smartScope117()&&!masked&&!smartBlocked116())smartAsk117(choice.label,choice.intent,m.period)},undefined,'smartChip117'));a.append(wrap)}
 if(m.action)a.append(smartRouteButton117(smartActionLabel153(m.action),m.action,m.period));if(m.intent?.type==='fact')follow206(a,m)
}
function smartAnimate118(a,m,chat){
 const typing=smartTyping118;if(!typing||typing.message!==m)return;
 if(smartTypingTimer118!==null)clearTimeout(smartTypingTimer118);
 const status=el('div','smartTypingStatus118'),orb=el('span','smartOrb118','✦'),dots=el('span','smartDots118'),label=el('span','',T('Lumi odpowiada|Lumi is answering|Lumi відповідає'));
 orb.setAttribute('aria-hidden','true');dots.setAttribute('aria-hidden','true');for(let i=0;i<3;i++)dots.append(el('i'));
 status.append(orb,label,dots);status.setAttribute('role','status');
 const txt=el('div','smartTypingText118'),skip=btn(T('Pokaż całą odpowiedź|Show full answer|Показати всю відповідь'),()=>finish(),undefined,'smartSkip118');
 a.append(status,txt,skip);a.classList.add('smartWriting118');txt.setAttribute('aria-hidden','true');chat.setAttribute('aria-live','off');
 let count=-1,waiting=true;
 function valid(){return smartTyping118===typing&&a.isConnected&&dlg.open&&dlg.classList.contains('smartCentre116')&&smartView116==='chat'&&typing.scope===smartScope117()&&!masked&&!smartBlocked116()}
 function finish(){
  if(!valid()){if(smartTyping118===typing)smartStopTyping118();return}
  const follow=a.getBoundingClientRect().bottom<=body.getBoundingClientRect().bottom+72;
  smartStopTyping118();a.classList.remove('smartWriting118');chat.setAttribute('aria-live','polite');a.replaceChildren(el('div','',m.answer));smartAnswerEnd118(a,m);
  if(follow)smartFollow118(a)
 }
 function tick(){
  smartTypingTimer118=null;if(!valid()){if(smartTyping118===typing)smartStopTyping118();return}
  if(!smartMotion118())return finish();
  const frame=smartTypingFrame118(typing.parts,Date.now()-typing.start,typing.duration);
  if(frame.done)return finish();
  if(frame.count!==count||frame.waiting!==waiting){
   const follow=a.getBoundingClientRect().bottom<=body.getBoundingClientRect().bottom+72;
   if(!frame.waiting){txt.textContent=typing.parts.slice(0,frame.count).join('');dots.hidden=true;label.textContent=T('Lumi pisze…|Lumi is writing…|Lumi пише…')}
   count=frame.count;waiting=frame.waiting;if(follow)smartFollow118(a)
  }
  smartTypingTimer118=setTimeout(tick,55)
 }
 tick()
}
const smartEngine117=()=>window.Smart117;
let lumiEngine125=null;function lumi125(){return lumiEngine125||(window.Lumi125&&smartEngine117()?lumiEngine125=window.Lumi125.create(smartEngine117()):null)}
function smartScope117(){return localName+accountSuffix()+':smart117:'+encodeURIComponent(P.scope167(work()))}
function smartPersonal117(){
 const e=smartEngine117();if(!e)return null;
 const scope=smartScope117();if(scope!==smartPersonalScope117){undo209=null;
  smartStopTyping118();smartPersonalScope117=scope;smartChat117=[];smartInput117='';smartQuery117='';smartScenario117=0;smartScenarioMonth117='';smartUndo117=null;smartKnowledgeGroup117='all';
  try{smartPrefs117=e.clean(JSON.parse(localStorage.getItem(scope)||'null'))}catch{smartPrefs117=e.defaults()}
 }return smartPrefs117
}
function smartSavePrefs117(p){const e=smartEngine117();if(!e)return;smartPrefs117=e.clean(p);try{localStorage.setItem(smartScope117(),JSON.stringify(smartPrefs117))}catch{}}
function smartLearn117(topic,id){const e=smartEngine117(),p=smartPersonal117();if(e&&p?.learning)smartSavePrefs117(e.learn(p,topic,{day:day(),id}))}
function smartVisit134(key){
 const map={shift:'hours',plan:'planner',smartplan:'planner',scan:'planner',centre:'planner',report:'report',finance:'report',audit:'report',history:'report',list:'report',paid:'report',bonus:'report',minus:'report',advance:'report',piece:'report',sales:'report',correct:'report',rules:'rates',engine:'engine',absence:'leave',tax:'netgross',stats:'statistics',goals:'goals',math:'netgross'};
 const topic=map[key];if(!topic||masked||smartBlocked116())return;
 const e=smartEngine117(),p=smartPersonal117();if(!e||!p?.learning)return;
 const d=day();if(p.signals.some(x=>x.kind==='visit'&&x.topic===topic&&x.day===d))return;
 smartSavePrefs117(e.learn(p,topic,{day:d,kind:'visit'}))
}
function smartClearChat117(){smartStopTyping118();undo209=null;smartChat117=[];smartInput117='';smartQuery117='';smartScenario117=0;smartScenarioMonth117='';smartUndo117=null;smartChatSerial117++}
const smartLang117=()=>typeof appLang312==='string'?appLang312:'pl';
const smartTitle117=(id)=>{const e=smartEngine117();return e?.L(e.topic(id)?.title||'Fajranto Smart',smartLang117())||'Fajranto Smart'};
const smartNickname117=()=>typeof state.look.passport621?.nickname==='string'?state.look.passport621.nickname.trim().slice(0,32):'';
function smartGreeting117(p){
 const nick=p.nickname?smartNickname117():'',now=new Date(),hour=now.getHours();
 const greet=p.tone==='formal'?T('Dzień dobry|Good day|Добрий день'):p.tone==='short'?T('Twój Lumi|Your Lumi|Ваш Lumi'):hour<12?T('Dzień dobry|Good morning|Добрий ранок'):hour<18?T('Cześć|Hello|Привіт'):T('Dobry wieczór|Good evening|Добрий вечір');
 return greet+(nick?', '+nick:'')+'!'
}
function smartContext117(res,q,forcedMonth){
 // Read only. Work book/forecast functions are already used by the app and preserve established calculations.
 const e=smartEngine117(),now=new Date(),today=iso(now),k=forcedMonth||e.months(q,today.slice(0,7),M()),w=work(),id=res.id;
 const c={month:monthLabel(k),workplace:w.name,nickname:(!masked&&(typeof smartPersonal117!=='function'||smartPersonal117()?.nickname!==false))?smartNickname117():'',version:typeof currentVersion!=='undefined'?currentVersion:'0.6.117 Beta'};
 if(res.type!=='fact'){if(id==='faq202'&&Array.isArray(window.fajrantoReleases)){const r=window.fajrantoReleases[0];c.releaseNotes=[...(r?.added||[]),...(r?.changed||[]),...(r?.removed||[])]}if(!masked&&!smartBlocked116()&&res.type==='faq'){const term=P.term(w,k===today.slice(0,7)?today:k+'-01');c.lumiMode=term?.mode;c.lumiGross=term?.gross}return c}
 if(masked||smartBlocked116())return {...c,unavailable:true};
 if(['wrappedMonthValue','wrappedYearValue'].includes(id)&&typeof wrappedLumi160==='function'){const year=id==='wrappedYearValue',requested=year?q.match(/\b(19|20)\d{2}\b/)?.[0]:null;c.wrappedText=wrappedLumi160(requested?requested+'-01':k,year?'year':'month',today)}
 if(id==='auditValue'&&typeof DataAudit133!=='undefined')c.auditSummary=auditSummary133(auditModel133(k,now));
 if(id==='financeValue'&&typeof Finance132!=='undefined'){const m=financeMonth132(k,today);c.financeSummary=m.data?financeRows132(m).map(x=>x.join(': ')).concat(financeStatus132(m.transferStatus),m.incomplete?T('Dane niepełne|Incomplete records|Неповні дані'):'').filter(Boolean).join('\n'):T('Brak zapisów w miesiącu.|No records this month.|Немає записів за місяць.');const schedule=summary(k).settlement168;if(schedule)c.financeSummary+='\n'+T('Terminy wypłat|Payment deadlines|Дати виплат')+': '+schedule.rows.map(p=>dateLabel(p.due)).join(', ');if(m.reconciliation169)c.financeSummary+='\n'+T('Zgodne terminy|Matched deadlines|Узгоджені дати')+': '+m.reconciliation169.matched+'/'+m.reconciliation169.total+' · '+T('Bez przypisania|Unassigned|Без прив’язки')+': '+money(m.reconciliation169.unassigned);}
 if(id==='financeTrendValue'&&typeof Finance132!=='undefined'){const h=financeHistory132(k,6,today);c.financeSummary=h.count?T('Ostatnie 6 zakończonych miesięcy · z zapisami|Last 6 past months · with records|Останні 6 минулих місяців · із записами')+': '+h.count+'\n'+T('Średnia netto wg zapisów|Average net per records|Середнє нетто за записами')+': '+(h.estimated||h.incomplete?'≈ ':'')+money(h.average)+'\n'+T('Zarejestrowane przelewy|Logged transfers|Записані перекази')+': '+money(h.paid):T('Brak zapisów w zakończonych miesiącach.|No records in past months.|Немає записів за минулі місяці.');c.financeSummary+='\n\n'+financeTrendRows159(h).map(x=>x.join(': ')).join('\n');}
 const payIds=['payValue','tipsValue','hoursValue','balance','forecastValue','scenario','goalValue','l4Value','compareValue'];
 let z;
 if(payIds.includes(id)){
  z=summary(k);c.pay=money(z.net);c.tips=money(z.tips);c.total=money(z.net+z.tips);c.hours=duration(z.minutes);c.days=z.days.size;c.paid=money(z.paid);c.balance=money(z.balance);c.estimated=z.estimated;c.leaveMarked=z.vacation119||0;
 }
 if(['forecastValue','scenario','goalValue','planValue'].includes(id)){
  const pl=M()===k?monthPlan():P.planMonth(w,k);c.planHours=duration(pl.minutes);
  const pred=on('plan')&&pl.plans.length?(M()===k?forecast():P.forecast(w,state.rows,state.look.driver15,k,state.look.marks32,state.look.l4105,today,now.getHours()*60+now.getMinutes())):null;
  if(pred){c.forecast=money(pred.net)+(pred.estimated?T(' (szacunek)| (estimate)| (оцінка)'):'');c.forecastNet=pred.net}
  const incomplete=['goalValue','scenario'].includes(id)&&((typeof Finance132!=='undefined'&&financeMonth132(k,today).incomplete)||!!(z?.l4?.pending||z?.l4?.blocked||z?.vacation?.pending||z?.vacation?.blocked||pred?.l4?.pending||pred?.l4?.blocked||pred?.vacation?.pending||pred?.vacation?.blocked));
  if(id==='goalValue'){
   const g=state.look.goals?.[k],pieces=[],guide=P.goalGuide652(w,k,g,z,pred||z,state.rate,today);
   if(guide.pay){pieces.push(T('Cel finansowy: |Pay goal: |Фінансова ціль: ')+money(g.pay)+' · '+guide.pay.actualPct+'% · '+T('brakuje: |remaining: |залишилось: ')+money(Math.max(0,g.pay-z.net)));if(pred)pieces.push(T('Prognoza celu: |Goal forecast: |Прогноз цілі: ')+guide.pay.forecastPct+'%')}
   if(guide.hours){pieces.push(T('Cel godzin: |Hours goal: |Ціль годин: ')+duration(g.n)+' · '+guide.hours.actualPct+'% · '+T('brakuje: |remaining: |залишилось: ')+duration(Math.max(0,g.n-z.minutes)));if(pred)pieces.push(T('Prognoza godzin: |Forecast hours: |Прогноз годин: ')+duration(pred.minutes))}
   if(guide.extra&&!incomplete&&!state.look.driver15?.on&&!w.delivery50?.on)pieces.push(T('Dodatkowe godziny poza zapisanym grafikiem (szacunek): |Extra hours beyond saved schedule (estimate): |Додаткові години понад збережений графік (оцінка): ')+duration(guide.extra.minutes));
   if(pieces.length&&incomplete)pieces.push(T('Niepełne rozliczenie — wyniki mogą się zmienić.|Incomplete settlement — results may change.|Неповний розрахунок — результати можуть змінитися.'));
   c.goalText=pieces.join('. ')||undefined;
  }
  if(id==='scenario'){
   const flat=t=>!t?state.rate:t.mode==='hour'&&!t.gross&&!t.ot&&!t.night?t.rate:0;
   const first=k===today.slice(0,7)?today:k+'-01',rate=flat(P.term(w,first));
   if(!incomplete&&k>=today.slice(0,7)&&!P.config170?.(w,k)?.enabled&&on('plan')&&rate>0&&(!pred||!pred.estimated)&&!z.estimated&&!z.fixed&&!state.look.driver15?.on&&!w.delivery50?.on&&w.terms.every(t=>t.day<=first||!t.day.startsWith(k)||flat(t)===rate)){
    c.scenarioRate=rate;c.forecastNet=pred?.net??z.net;c.scenarioBase=money(c.forecastNet);c.scenarioGoal161=state.look.goals?.[k]?.pay||0
   }
  }
 }
 if(id==='smartPlanValue'&&typeof SmartSchedule131!=='undefined'&&on('plan')){const a=SmartSchedule131.suggest(w,state.rows,state.look.marks32||{},SmartScan126.relevant(w,state.rows,state.look.marks32),today,SmartSchedule131.move(today,1),7,'pattern');c.smartPlanCount=a?.filter(p=>!p.reason&&!p.partial).length??0;c.smartPlanPartial=a?.filter(p=>!p.reason&&p.partial).length??0;c.smartPlanBlocked=a?.filter(p=>p.reason&&p.reason!=='unknown').length??0;}
 if(id==='centreValue'&&typeof WorkCentre130!=='undefined'){const m=centreModel130(k,now);c.centreSummary=[T('Zapisane godziny|Logged hours|Записані години')+': '+duration(m.z.minutes),T('Netto bez napiwków|Net excluding tips|Нетто без чайових')+': '+(m.z.estimated?'≈ ':'')+money(m.z.net),...(m.pred?[T('Prognoza całego zapisanego grafiku|Full saved schedule forecast|Прогноз за всім графіком')+': ≈ '+money(m.pred.net)]:[]),T('Dni bez zapisu po planie|Days without a log after scheduled work|Дні без запису після плану')+': '+m.daily.missing.length,T('Wpisy Smart Scan do uzupełnienia|Smart Scan entries to complete|Записи Smart Scan до доповнення')+': '+m.daily.scan.length,...(m.missingL4?['L4 · '+T('do sprawdzenia|review needed|перевірити')]:[]),...(m.missingLeave?[T('Urlop do sprawdzenia|Leave to review|Відпустка до перевірки')]:[])].join('\n');}
 if(id==='scanValue'&&typeof SmartScan126!=='undefined'){const items=SmartScan126.relevant(w,state.rows,state.look.marks32);c.scanPending=items.length;c.scanImports=SmartScan126.data(w).history.length;c.scanDetail=typeof Scan136!=='undefined'?Scan136.pending(items,today):null;}
 if(id==='engineValue'&&typeof WorkEngine123!=='undefined'){const t=engineTime123(k),term=P.term(w,k+'-01');c.engineActual=duration(t.actual);c.enginePlan=duration(t.planned);if(!term||term.contract==='job'){c.engineNorm=duration(t.nominal);c.engineDefault=!t.configured;c.engineUnknown=t.unknown;c.engineCollision=t.collision;if(!t.unknown&&!t.collision)c.engineAdjusted=duration(t.adjusted)}c.engineHoliday=t.holidayWork.length;if(typeof WorkEngine124!=='undefined'){const ms=WorkEngine124.period(w,k);c.enginePeriod=ms[0]+' – '+ms.at(-1);const q=WorkEngine124.entitlement(w,k.slice(0,4),today);if(q&&q.minutes!==null)c.engineQuota=duration(q.minutes);}}
 if(id==='nextShift'&&typeof WorkCentre130!=='undefined'){const n=centreModel130(k,now).next;if(n)c.next=dateLabel(n.day)+' · '+clock(n.a)+(n.b===null?' → ?':'–'+clock(n.b)+(n.b<n.a?' (+1)':''))}
 else if(id==='nextShift'){
  if(on('plan')){const nowMin=offset(today)+now.getHours()*60+now.getMinutes(),marks=state.look.marks32||{},actualIds=new Set(state.rows.map(r=>r.id));let best=null,first=Infinity;
   for(const p of w.plans){const [a,b]=range(p);if(b<=nowMin||a>=first||marks[p.day]||p.b<p.a&&p.b>0&&marks[move(p.day,1)]||p.actual651!==undefined&&actualIds.has(p.actual651))continue;best=p;first=a}
   if(best)c.next=dateLabel(best.day)+' · '+clock(best.a)+'–'+clock(best.b)+(best.b<best.a?' (+1)':'')
  }
 }
 if(id==='leaveValue'){
  const yr=k.slice(0,4);if(typeof Leave119!=='undefined'){const a=typeof Leave121!=='undefined'&&typeof Leave120!=='undefined'?balance121(w,yr,today):Leave119.balance(state.look,yr,today),fmt=n=>a.hourly?(n<0?'−':'')+duration(Math.abs(n)):n;c.quota=fmt(a.total);c.leaveUsed=fmt(a.used);c.leavePlanned=fmt(a.planned);c.leaveLeft=fmt(a.left);c.leaveBase=fmt(a.base);c.leaveCarry=fmt(a.carry);c.leaveYear=yr;if(a.byType){c.leaveUnknown=a.unknown;c.leaveCarryLeft=fmt(a.carryLeft);c.leaveKinds=Object.entries(a.byType).filter(([t,v])=>v.days).map(([t,v])=>leaveName121(t)+': '+v.days).join(' · ');c.leaveHourly=a.hourly}if(typeof Leave120!=='undefined'){const v=summary(k).vacation;if(v){c.leavePay=money(v.net||0);c.leavePending=v.pending;c.leaveIncluded=v.included;if(typeof Leave122!=='undefined'){const proposals=vacationProposals120(k);c.leaveReady=proposals.filter(x=>x.entry).length;c.leaveMissing=proposals.filter(x=>!x.entry&&!x.saved).length;c.leaveOld=leavePendingMonths122().filter(m=>m<k).length;c.leaveDeduction=money(v.appliedNet||0)+' / '+money(v.appliedGross||0);const cmp=Leave122.compare(summary(k));if(cmp){c.leaveDifference=money(cmp.difference);c.leaveDifferencePending=cmp.pending}}}}}else{let used=0,planned=0;for(const [d,v] of Object.entries(state.look.marks32||{}))if(v===2&&d.startsWith(yr)){if(d<=today)used++;else planned++}
  c.quota=state.look.quota32??26;c.leaveUsed=used;c.leavePlanned=planned;c.leaveLeft=c.quota-used-planned;}
 }
 if(id==='l4Value'){
  const marked=Object.entries(state.look.marks32||{}).filter(([d,v])=>d.startsWith(k)&&v===3).length;c.l4Days=Math.max(marked,z.l4?.days||0);c.l4Pending=marked>(z.l4?.days||0)||!!(z.l4?.pending||z.l4?.blocked);
  if(z.l4?.net||z.l4?.days&&!c.l4Pending){c.l4Net=money(z.l4.net||0);c.l4Estimated=!!z.l4.estimated}
 }
 if(id==='paydayValue'){const next=P.nextPay168(w,today,ui3().day,45);c.payday=ui3().day;if(next?.issue==='payPlan168')c.paydayDate168=dateLabel(next.due);}
 if(id==='xpValue'||id==='badgesValue'){
  const p=typeof B01!=='undefined'?B01.passport():null;if(p){c.level=p.level;c.xp=p.xp;c.nextXP=p.level<p.maxLevel?Math.max(0,p.next-p.xp):0;c.badges=Object.keys(p.won||{}).length;c.badgeTotal=p.total}
 }
 if(id==='compareValue'){if(typeof activeComparison159==='function')c.insightComparison=comparisonText159(activeComparison159(state,summary,k,today),k);else{const d=date(k+'-01');d.setMonth(d.getMonth()-1);const prev=summary(iso(d).slice(0,7));c.prior=money(prev.net)+(prev.estimated?T(' (szacunek)| (estimate)| (оцінка)'):'');c.delta=money(z.net-prev.net)}}
 if(id==='rateValue'){const d=k===today.slice(0,7)?today:k+'-01',t=P.term(w,d);c.rate=t?money(t.rate)+' · '+(modes[t.mode]||'')+' · '+T(t.gross?'brutto|gross|брутто':'netto|net|нетто'):state.rate?money(state.rate)+' / h · netto':T('Brak stawki|No rate|Немає ставки')}
 if(id==='agendaValue'&&typeof Automation135!=='undefined'){const m=smartModel654(now,{all:true}),items=m?.suggestions||[];c.agendaEnabled=ui3().smart654!==false;c.agendaText=agendaText135(items);c.agendaCount=items.length;c.agendaNext=m?.workflow?.next?workflowLabel157(m.workflow.next):'';c.agendaActionable=!!m?.workflow?.actionable}
 if(id==='todayValue'){const m=smartModel654(now,{all:true});if(m?.suggestions?.length)c.todayText=m.suggestions.map(x=>'• '+T(smartCopy116(x)[0])).join('\n')}
 if(id==='syncValue'){c.sync=$('syncLabel')?.textContent||T('Brak informacji|No information|Немає інформації');if(ownerId&&$('syncInfo')?.textContent)c.sync+=' · '+$('syncInfo').textContent}
 if(id==='memoryValue'){const p=smartPersonal117(),top=e.preferred(p,day());c.memoryText=T('Najczęstszy temat: |Preferred topic: |Найчастіша тема: ')+(top==='auto'?T('jeszcze brak|not yet|ще немає'):smartTitle117(top))+'. '+T('Liczba rozpoznanych interakcji: |Recognized interactions: |Розпізнані взаємодії: ')+Object.values(p.counts).reduce((a,b)=>a+b,0)+'. '+T('Uczenie: |Learning: |Навчання: ')+T(p.learning?'włączone|on|увімкнено':'wyłączone|off|вимкнено')+'. '+T('Dopasowanie do bieżących spraw: |Current-item adaptation: |Адаптація до поточних справ: ')+T(p.context?'włączone|on|увімкнено':'wyłączone|off|вимкнено')+'.'}
 return c
}
function smartRoute117(key,period,scope=smartScope117()){
 if(smartBlocked116()||masked||scope!==smartScope117())return;
 if(key==='nextIssue'&&typeof Automation135!=='undefined'){const model=smartModel654(new Date(),{all:true});if(model?.workflow?.next)smartAction116(model.workflow.next,model.today);else{smartView116='inbox';smartViewSig116='';drawSmartCentre116()}return}
 const stay=['knowledge','memory','settings','inbox','scenario'];
 if(stay.includes(key)){
  if(key==='scenario'){smartScenario117=0;smartScenarioMonth117=period||day().slice(0,7)}
  smartView116=key;smartViewSig116='';drawSmartCentre116();return
 }
 const monthActions=['audit','finance','smartplan','centre','calendar','entry','planner','report','payments','goals','stats','l4','leave','leaveReview','rules','engine'];
 if(monthActions.includes(key)&&period&&/^20\d{2}-(0[1-9]|1[0-2])$/.test(period)&&M()!==period)selected=period===day().slice(0,7)?day():period+'-01';
 if(dlg.open)dlg.close();
 const target=()=>{
  switch(key){
   case 'audit':audit133(home);break;case 'payScenario171':scenario171(home,period||M());break;case 'finance':finance132(home);break;case 'smartplan':smartSchedule131(home);break;case 'centre':centre130();break;case 'scan':scanHome126();break;case 'engine':engineHome123();break;case 'work':home();break;case 'jobs':jobs();break;case 'rules':rules();break;case 'calendar':switch3('calendar');render();break;
   case 'entry':openEdit();break;case 'planner':if(on('plan'))plan();else Desk40.edit('planner','enable659');break;
   case 'report':report();break;case 'payments':if(on('history'))history();else report();break;
   case 'goals':switch3('goals');break;case 'stats':switch3('stats');break;case 'math':switch3('math');break;
   case 'l4':window.L4105?.openReview115?.(M());break;case 'leave':openMark(true);break;case 'leaveReview':vacationReview120();break;
   case 'driver':state.look.driver15?.on?Driver15.edit():Desk40.edit('preset');break;
   case 'delivery':state.look.work30?.delivery50?.on?Delivery50.details():Desk40.edit('preset');break;
   case 'passport':$('profileButton621')?.click();break;case 'badges':B01.openAlbum();break;case 'arcade':window.Hub60?.openArcade?.();break;
   case 'localArt':$('localThemeBtn150')?.click();break;case 'homeLayout':window.Direct145?.start();break;case 'appearance':$('studioBtn')?.click();break;case 'layout':$('personal')?.click();break;case 'paycard':Desk40.edit('pay');break;
   case 'navigation':window.Hub60?.editNav?.();break;case 'settingsApp':$('options')?.click();break;
   case 'privacy199':$('privacyBtn')?.click();break;
   case 'cloud199':if(!$('account')?.open)$('account')?.showModal();break;
   case 'lost199':if(window.Devices8?.available)window.Devices8.open(true);else $('privacyBtn')?.click();break;
   case 'sync':$('syncLabel')?.click();break;case 'backup':if(toolsReady)panel('safe');break;case 'alerts':$('bell')?.click();break;
   case 'updates':showNews(true);break;case 'diagnostics':window.Hub60?.diagnose?.();break;
  }
 };
 guard(()=>{if(monthActions.includes(key)&&page3!=='calendar'&&!['goals','stats'].includes(key))switch3('calendar');if(monthActions.includes(key))render();target()})
}
function smartVisiblePeriod161(){
 if(typeof page3!=='undefined'&&page3==='stats'&&typeof mode665!=='undefined'&&(typeof scope665==='undefined'||scope665==='active')){
  const k=mode665==='year'?String(yr26)+'-'+String(focus26+1).padStart(2,'0'):mode665==='compare'?right26:month665;
  if(/^20\d{2}-(0[1-9]|1[0-2])$/.test(k||''))return k
 }
 return M()
}
function smartScenarioAmount161(base,rate,minutes){return base+Math.round(rate*minutes/60)}
function smartScenarioText161(c,sc){
 if(c.unavailable||!c.scenarioRate)return T('Skrót wymaga pełnych danych i stałej godzinówki netto bez reguł premiowych. Otwórz symulację wynagrodzenia i wybierz konkretne dni oraz pozostałe składniki.|This shortcut requires complete data and flat net hourly pay without bonus rules. Open the pay scenario to select actual dates and other components.|Швидкий розрахунок потребує повних даних та сталої погодинної ставки нетто без преміальних правил. Відкрийте симуляцію оплати та виберіть дати й складові.');
 const projected=smartScenarioAmount161(c.forecastNet,c.scenarioRate,sc.minutes);
 const lead=T('Jeżeli te godziny są dodatkowe poza zapisanym grafikiem:|If these hours are additional to the saved schedule:|Якщо ці години додаткові до збереженого графіка:');
 return c.workplace+' · '+c.month+'\n'+lead+' '+duration(sc.minutes)+'\n'+T('Podstawa (zapisane netto lub prognoza grafiku): |Baseline (recorded net or schedule forecast): |Основа (записане нетто або прогноз графіка): ')+money(c.forecastNet)+'\n'+T('Dodatkowo: |Extra: |Додатково: ')+money(projected-c.forecastNet)+'\n'+T('Szacowane netto bez napiwków: |Estimated net excluding tips: |Орієнтовне нетто без чайових: ')+money(projected)+(c.scenarioGoal161>0?'\n'+(projected>=c.scenarioGoal161?T('Cel osiągnięty w symulacji.|Goal reached in scenario.|Ціль досягнуто у сценарії.'):T('Do celu zabraknie: |Remaining to goal: |До цілі залишиться: ')+money(c.scenarioGoal161-projected)):'')+'\n'+T('Symulacja według stałej stawki netto, bez zapisu i bez sprawdzania kolizji grafiku.|Flat net rate estimate, no saving or schedule overlap check.|Оцінка за сталою ставкою нетто, без збереження та перевірки перетинів графіка.')
}
function guardLumi199(field,onInput){
 field.autocomplete='off';field.spellcheck=false;
 const reject=()=>{
  field.value='';onInput();
  field.setCustomValidity(T('Nie wpisuj tutaj kluczy, haseł ani kodów. Opisz problem bez nich.|Keep keys, passwords and codes out of Lumi. Describe the issue without them.|Не вводьте ключі, паролі чи коди в Lumi. Опишіть проблему без них.'));
  field.reportValidity();field.setCustomValidity('')
 };
 for(const name of ['paste','drop'])field.addEventListener(name,ev=>{
  if(window.Lumi125?.secret199?.((ev.clipboardData||ev.dataTransfer)?.getData('text')||'')){ev.preventDefault();reject()}
 });
 field.oninput=()=>{if(window.Lumi125?.secret199?.(field.value))reject();else onInput()}
}
// Local, read-only follow-ups. No command, user text, value, date or account id is added to persistent memory.
const factNames208={
 payValue:'Zarobki|Earnings|Заробіток',
 forecastValue:'Prognoza zarobków|Pay forecast|Прогноз зарплати',
 tipsValue:'Napiwki|Tips|Чайові',
 hoursValue:'Przepracowane godziny|Hours worked|Відпрацьовані години',
 nextShift:'Następna zmiana|Next shift|Наступна зміна',
 planValue:'Godziny w grafiku|Scheduled hours|Години за графіком',
 goalValue:'Postęp celu|Goal progress|Прогрес цілі',
 rateValue:'Stawka|Rate|Ставка',
 compareValue:'Porównanie miesięcy|Compare months|Порівняння місяців',
 balance:'Saldo rozliczenia|Balance|Баланс',
 badgesValue:'Odznaki|Badges|Відзнаки',
 xpValue:'Poziom Passport|Passport level|Рівень Passport'
};
function fact208(lumi,id){
 const item=lumi.entries.find(x=>x.type==='fact'&&x.id===id);
 return item&&{type:'fact',id,topic:item.topic}
}
function recent208(pref,lumi){
 if(!pref.learning||!lumi)return [];
 const choices=[],seen=new Set(),now=Date.parse(day());
 for(const x of pref.signals||[]){
  const age=now-Date.parse(x.day);
  if(x.kind!=='question'||!Object.hasOwn(factNames208,x.id)||seen.has(x.id)||!(age>=0&&age<=30*86400000))continue;
  const intent=fact208(lumi,x.id);
  if(!intent||intent.topic!==x.topic)continue;
  choices.push({intent,label:T(factNames208[x.id])});seen.add(x.id);
  if(choices.length===3)break
 }
 return choices
}
function memory208(pref){
 const scope=smartScope117(),choices=recent208(pref,lumi125());
 if(!choices.length)return;
 const wrap=el('div','smartChips117 lumiRecent208');
 for(const choice of choices)wrap.append(btn(choice.label,()=>{
  if(scope===smartScope117()&&!masked&&!smartBlocked116()&&smartPersonal117()?.learning)smartAsk117(choice.label,choice.intent)
 },undefined,'smartChip117'));
 body.append(el('small','',T('Ostatnie tematy · wybierz, by sprawdzić ponownie|Recent topics · choose to check again|Останні теми · виберіть, щоб перевірити знову')),wrap)
}
// One insertion/deletion, substitution or adjacent transposition on a single word.
// Short words, numbers, commands, negations and unrecognized trailing text are never corrected.
function near208(a,b){
 if(a===b||Math.min(a.length,b.length)<4||Math.abs(a.length-b.length)>1||!/^[\p{L}]+$/u.test(a+b))return false;
 let i=0;while(a[i]===b[i])i++;
 if(a.length!==b.length)return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
 return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
}
const aliases208={
 payValue:['ile zarobilem','ile zarobilam','ile mam na reke','moje zarobki','zarobki','how much did i earn','my earnings','скільки я заробив','скільки я заробила','зарплата'],
 forecastValue:['ile zarobie','ile dostane','prognoza','how much will i earn','forecast','прогноз'],
 tipsValue:['ile mam napiwkow','ile napiwkow','ile z tego napiwkow','ile z tego to napiwki','co z napiwkami','napiwki','napiwki razem','how much in tips','how much did i get in tips','tips','скільки чаиових','чаиові'],
 hoursValue:['ile godzin','ile mam godzin','ile godzin przepracowalem','ile godzin przepracowalam','ile przepracowalem','ile przepracowalam','ile to godzin','godziny','how many hours','how many hours did i work','hours','скільки годин','години'],
 rateValue:['jaka mam stawke','jaka jest moja stawka','ile na godzine','stawka','my rate','hourly rate','ставка'],
 planValue:['grafik','ile godzin w grafiku','ile godzin mam w grafiku','scheduled hours','schedule','години за графіком','графік'],
 nextShift:['kiedy pracuje','kiedy mam zmiane','kiedy ide do pracy','kiedy nastepna zmiana','when do i work','next shift','коли працюю','коли наступна зміна'],
 goalValue:['ile do celu','ile brakuje do celu','co z celem','moj cel','goal progress','прогрес цілі'],
 compareValue:['porownaj z poprzednim miesiacem','porownaj zarobki','compare months','порівняи місяці']
};
function select208(lumi,e,pref,q,opt){
 const n=e.N(q),prev=opt.enabled?opt.previous:null;
 const run=(text,extra)=>lumi.contextual161(text,{...opt,previous:prev,...extra});
 if(opt.forcedIntent||opt.forcedPeriod||window.Lumi125.handles199(q)||!n||n.length>100)return run(q);
 if(/^(o co ostatnio pytal(em|am)|ostatnie pytania|przypomnij moje pytania|recent questions|what did i ask about|останні питання|про що я питав|про що я питала)$/.test(n)){
  const choices=recent208(pref,lumi);
  return {period:opt.enabled?opt.selected:opt.current,intent:{type:'clarify',topic:'memory',choices},recall208:!pref.learning?
   T('Uczenie tematów jest wyłączone. Możesz je włączyć w Pamięci.|Topic learning is off. You can enable it in Memory.|Вивчення тем вимкнено. Увімкніть його в Пам’яті.'):choices.length?
   T('Ostatnie tematy z 30 dni. Wybierz, co sprawdzić ponownie.|Recent topics from the past 30 days. Choose one to check again.|Теми за останні 30 днів. Виберіть, що перевірити знову.'):
   T('Nie mam jeszcze ostatnich tematów dla tej pracy.|No recent topics for this workplace yet.|Ще немає тем для цього місця роботи.')}
 }
 const prior=prev?.intent,period=prev?.period;
 const monthly=prior?.type==='fact'&&['payValue','forecastValue','tipsValue','hoursValue','planValue','rateValue','goalValue','compareValue','balance','financeValue','centreValue','auditValue','wrappedMonthValue','l4Value','leaveValue'].includes(prior.id)&&/^20\d\d-(0[1-9]|1[0-2])$/.test(period);
 const plain=n.replace(/^(?:a |and |а )/,'');
 if(monthly){
  // A named month following a dated question keeps that question's year unless the user supplies one.
  if(plain!==n&&/^(?:w |we |za |in |for |у |в )?(?:stycz\w+|lut(?:y|ego|ym)|mar(?:zec|ca|cu)|kwie\w+|maj(?:a|u)?|czerw\w+|lip\w+|sierp\w+|wrzes\w+|pazdzier\w+|listopad\w*|grudz\w+|january|february|march|april|may|june|july|august|september|october|november|december|(?:січ|лют|берез|квіт|трав|черв|лип|серп|верес|жовт|листопад|груд)\S+)$/.test(plain)){
   const dated=run(q.trim().replace(/[?.!]+$/,'')+' '+period.slice(0,4));
   if(dated.intent.id===prior.id&&dated.period.startsWith(period.slice(0,4)))return dated
  }
  const years=plain.match(/^(?:w |za |in |for |у |в )?(20\d\d)$/);
  const delta=/^(rok temu|rok wczesniej|rok wczesniej w tym samym miesiacu|ten sam miesiac rok temu|a year earlier|year before|рік тому|на рік раніше)$/.test(plain)?-12:/^(rok pozniej|a year later|на рік пізніше)$/.test(plain)?12:/^(dwa miesiace wczesniej|two months earlier|два місяці тому)$/.test(plain)?-2:/^(dwa miesiace pozniej|two months later|два місяці потому)$/.test(plain)?2:0;
  if(delta||years||/^(powtorz|sprawdz ponownie|jeszcze raz|check again|repeat|повтори|ще раз)$/.test(plain)){
   const i=Number(years?.[1]||period.slice(0,4))*12+Number(period.slice(5))-1+delta;
   return i<24000||i>=25200?{period:opt.current,intent:{type:'clarify',topic:prior.topic,reason161:'period'}}:
    {period:Math.floor(i/12)+'-'+String(i%12+1).padStart(2,'0'),intent:prior}
  }
 }
 // Parse the time suffix using Lumi's established calendar and conflict rules.
 const suffix=plain.match(/ (?:w |we |za |in |for |у |в )?(?:stycz\w+|lut(?:y|ego|ym)|mar(?:zec|ca|cu)|kwie\w+|maj(?:a|u)?|czerw\w+|lip\w+|sierp\w+|wrzes\w+|pazdzier\w+|listopad\w*|grudz\w+|january|february|march|april|may|june|july|august|september|october|november|december|(?:січ|лют|берез|квіт|трав|черв|лип|серп|верес|жовт|листопад|груд)\S+|(?:tym|zeszlym|nastepnym|poprzednim) miesiacu|(?:ten|zeszly|nastepny|poprzedni) miesiac|wtedy|then|this month|last month|next month|цьому місяці|минулому місяці|20\d\d (?:0[1-9]|1[0-2]))(?: 20\d\d)?$/);
 const phrase=suffix?plain.slice(0,suffix.index):plain;
 const words=phrase.split(' '),matches=new Set();
 if(words.length>7)return run(q);
 let direct;
 for(const [id,aliases] of Object.entries(aliases208)){
  if(aliases.includes(phrase)){direct=id;break}
  for(const a of aliases){
   const parts=a.split(' ');if(parts.length!==words.length)continue;
   let miss=-1;
   if(parts.every((w,i)=>w===words[i]||(miss===-1&&near208(words[i],w)&&(miss=i)>=0)))matches.add(id)
  }
 }
 const follow=monthly&&plain!==n;
 if(!direct&&matches.size>1){
  const choices=[...matches].map(id=>({label:T(factNames208[id]),intent:fact208(lumi,id)}));
  return {period:suffix?run(q).period:follow?period:opt.enabled?opt.selected:opt.current,intent:{type:'clarify',topic:'app',choices}}
 }
 const id=direct||[...matches][0];
 if(prior?.topic==='l4'&&plain==='ile dostane')return run(q);
 if(!id||(!follow&&direct&&words.length===1&&!suffix))return run(q);
 if(id==='nextShift'&&suffix)return run(q);
 const result=run(q,{forcedIntent:fact208(lumi,id),forcedPeriod:!suffix&&follow&&id!=='nextShift'?period:null});
 if(!direct)result.corrected208=T(factNames208[id]);
 return result
}

// Commands use a closed grammar. No command, including an affirmative transcript,
// may submit an editor or write a record. Only native editors own the save action.
let undo209=null;
function time209(value){
 const t=value.trim().replace(/^godzin(?:y|ie) /,'');
 const digits=/^(\d{1,2})(?:[:. ](\d{2}))?$/.exec(t);
 if(digits)return +digits[1]<24&&+(digits[2]||0)<60?+digits[1]*60+ +(digits[2]||0):-1;
 const words='zero jeden dwa trzy cztery piec szesc siedem osiem dziewiec dziesiec jedenascie dwanascie trzynascie czternascie pietnascie szesnascie siedemnascie osiemnascie dziewietnascie dwadziescia'.split(' ');
 const ordinal='zerow pierws drug trzec czwart piat szost siodm osm dziewiat dziesiat jedenast dwunast trzynast czternast pietnast szesnast siedemnast osiemnast dziewietnast dwudziest'.split(' ');
 const a=t.split(' ');let h=0;
 if(/^(dwadziescia|dwudziestej|dwudziesta)$/.test(a[0])&&a[1]&&/^(jeden|dwa|trzy|pierwsza|pierwszej|druga|drugiej|trzecia|trzeciej)$/.test(a[1])){h=20;a.shift()}
 const hour=a.shift();
 let n=words.indexOf(hour);
 if(n<0)n=ordinal.findIndex((s,i)=>s+(i===1?'za':i===3?'ia':'a')===hour||s+(i===1?'zej':i===2||i===3?'iej':'ej')===hour);
 if(n<0||h+n>23)return -1;
 h+=n;
 if(!a.length)return h*60;
 const tail=a.join(' ');if(/^\d{2}$/.test(tail)&&+tail<60)return h*60+ +tail;
 const tens=['','','dwadziescia','trzydziesci','czterdziesci','piecdziesiat'].indexOf(a[0]);
 if(tens>0){const u=words.indexOf(a[1]);return a.length===1||a.length===2&&u>0&&u<10?h*60+tens*10+(u>0?u:0):-1}
 const m=words.indexOf(tail);return m<0?-1:h*60+m
}
function parseAction209(q){
 const s=q.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,c=>c==='\u0306'||c==='\u0308'?c:'').normalize('NFC')
 .replace(/[,.!?]+$/,'').replace(/,(?!\d)/g,' ').replace(/\s+/g,' ').trim()
 .replace(/^(?:(?:hej|hey|czesc|lumi|prosze|please) )+/,'').replace(/^(ustaw|dodaj|wpisz|zapisz|zaplanuj|dolicz) mi /,'$1 ');
 if(s==='пересунь завтрашню зміну на годину')return {type:'move',day:move(day(),1),delta:60};
 const dayWords={dzis:0,dzisiaj:0,jutro:1,pojutrze:2,wczoraj:-1,przedwczoraj:-2,today:0,tomorrow:1,yesterday:-1,'сьогодні':0,'завтра':1,'вчора':-1};
 const dateOf=t=>t===undefined?day():Object.hasOwn(dayWords,t)?move(day(),dayWords[t]):/^\d{4}-\d{2}-\d{2}$/.test(t)&&validDate(t)?t:null;
 let m=s.match(/^(?:ustaw|zmien|set|встанови) (?:cel(?: finansowy)?|goal|ціль) (?:na |to |на )?(\d{1,7}(?:[.,]\d{1,2})?)(?: zl| zlotych| pln| злотих)?$/);
 if(m)return {type:'goal',day:day(),pay:Math.round(Number(m[1].replace(',','.'))*100)};
 if(/^(?:cofnij(?: ostatnia zmiane| ostatni wpis)?|undo(?: last shift)?|скасуй останню зміну)$/.test(s))return {type:'undo',day:day()};
 if(/^(?:skopiuj wczorajsza zmiane|skopiuj wczorajsze godziny)(?: na (?:dzis|dzisiaj))?$|^copy yesterday.s shift(?: to today)?$|^скопіюй вчорашню зміну на сьогодні$/.test(s))return {type:'copy',day:day()};
 m=s.match(/^(?:ustaw|dodaj|oznacz|set|познач) (?:(\S+) )?(?:wolne|dzien wolny|day off|вихідний)(?: (?:na )?(\S+))?$/);
 if(m)return {type:'off',day:m[1]&&m[2]?null:dateOf(m[1]||m[2])};
 m=s.match(/^(?:przesun (jutrzejsza|dzisiejsza|wczorajsza) zmiane o (\d{1,2} )?(godzin[ae]?|godziny|minut(?:y|e)?)|move (tomorrow.s|today.s) shift (?:by )?(\d{1,2} |an )?(hours?|minutes?))(?: (wczesniej|pozniej|earlier|later))?$/);
 if(m)return {type:'move',day:move(day(),({jutrzejsza:1,dzisiejsza:0,wczorajsza:-1})[m[1]]??(m[4].startsWith('tomorrow')?1:0)),delta:Number(m[2]||m[5]?.replace('an','1')||1)*(/^(g|h)/.test(m[3]||m[6])?60:1)*(['wczesniej','earlier'].includes(m[7])?-1:1)};
 const tip=/(?:^| i | and | і )(?:(?:dodaj|dolicz|add|додай) )?(?:(dzis|dzisiaj|wczoraj|today|yesterday|сьогодні|вчора) )?(\d{1,5}(?:[.,]\d{1,2})?)(?: zl| zlotych| pln| злотих)? (?:napiwk(?:ow|i|u)|tips?|чайових|чайові)$/.exec(s);
 const amount=tip?Math.round(Number(tip[2].replace(',','.'))*100):0;
 if(tip&&tip.index===0&&/^(dodaj|dolicz|add|додай) /.test(s))return {type:'tips',day:dateOf(tip[1]),amount};
 if(tip&&tip[1])return null;
 const text=tip?s.slice(0,tip.index):s;
 m=text.match(/^(ustaw|ustawi|dodaj|wpisz|zapisz|zaplanuj|set|add|log|plan|додай|запиши|заплануй|встанови) (.*?)?(?:od |from |з )(.{1,48}?)(?: do | to | до | ?[–-] ?)(.{1,48})$/);
 if(!m)return null;
 const d=(m[2]||'').trim().split(' ').filter(x=>x&&!['mi','prace','zmiane','godziny','pracy','na','my','hours','work','shift','зміну','години'].includes(x));
 return {type:'hours',day:d.length>1?null:dateOf(d[0]),a:time209(m[3]),b:time209(m[4]),plan:['zaplanuj','plan','заплануй'].includes(m[1]),amount,extra:!!tip}
}
// Compare the local wall-clock timeline used by Live Work, including
// midnight, a running first minute and the 23:59 maximum recordable span.
function liveMatch219(p,start=live212.start217(),current){
 if(!Number.isFinite(start))return null;
 if(current===undefined){const t=new Date();current=offset(iso(t))+t.getHours()*60+t.getMinutes()}
 const [a,b]=p.a===undefined?[offset(p.day),offset(p.day)+1440]:range(p);
 return start<=current&&start<b&&a<=current&&a<start+1439?start:null
}
function timerHint219(){return T('W tym czasie trwa pomiar Live Work. Sprawdź go przed dodaniem wpisu. Nic nie zapisano.|Live Work overlaps this time. Check the timer before adding an entry. Nothing saved.|Цей час збігається з відліком Live Work. Перевірте таймер перед додаванням запису. Нічого не збережено.')}
function draft209(c){
 const invalid=T('Sprawdź datę, różne godziny rozpoczęcia i końca oraz kwotę. Nic nie zapisano.|Check the date, start and end times and amount. Nothing saved.|Перевірте дату, час початку і завершення та суму. Нічого не збережено.');
 const conflict=T('Na ten dzień przypada inny wpis lub oznaczenie. Sprawdź kalendarz. Nic nie zmieniono.|Another record or day mark exists. Check the calendar. No changes made.|У цей день є інший запис або позначка. Перевірте календар. Без змін.');
 const single=T('Potrzebuję jednej zmiany na ten dzień. Otwórz kalendarz i sprawdź wpisy.|I need a single shift on this date. Check your calendar.|Потрібна одна зміна цього дня. Перевірте календар.');
 const d=c.day,scope=smartScope117(),today=day(),w=work(),lines=[w.name+' · '+d];
 const emit=(method,values={})=>({text:lines.join('\n'),draft:{method,scope,today,day:d,...values}});
 if(!d||!validDate(d))return {text:invalid};
 if(c.type==='undo'){
  if(!undo209||undo209.rev!==state.rev||undo209.scope!==scope)return {text:T('Brak ostatniego zapisanego przez Lumi wpisu do cofnięcia w tej sesji.|No recent Lumi shift to undo this session.|У цьому сеансі немає зміни Lumi для скасування.')};
  const u=undo209;
  lines[0]=w.name+' · '+u.now.day;
  lines.push(u.old?T('Przywróć poprzednie godziny i napiwki.|Restore previous hours and tips.|Повернути попередній час і чайові.'):T('Sprawdź wpis i wybierz Usuń, aby go cofnąć.|Review the shift and choose Delete to undo it.|Перевірте зміну й оберіть Видалити.'));
  const p=u.old||u.now;lines.push(clock(p.a)+' – '+clock(p.b)+' · '+money(p.tip));
  return emit('undo',{day:p.day,id:u.now.id,a:p.a,b:p.b,tip:p.tip})
 }
 if(c.type==='goal'){
  if(!integer(c.pay,999999900)||!c.pay)return {text:invalid};
  lines[0]=w.name+' · '+monthLabel(d.slice(0,7));
  lines.push(T('Cel netto bez napiwków|Net goal excluding tips|Ціль нетто без чайових')+' · '+money(c.pay));
  return emit('goal',{pay:c.pay})
 }
 const rows=state.rows.filter(r=>r.day===d),plans=w.plans.filter(p=>p.day===d);
 const hits=r=>r.day===d||(r.b<r.a&&r.b>0&&r.day===move(d,-1));
 if(c.type==='off'){
  const timer=liveMatch219({day:d});
  if(timer!==null)return emit('timer219',{timer});
  if(state.look.marks32?.[d]||state.rows.some(hits)||w.plans.some(hits))return {text:conflict};
  lines.push(T('Dzień wolny|Day off|Вихідний'));return emit('off')
 }
 const plan=!!c.plan||d>today;
 if(plan&&!on('plan'))return {text:T('Włącz grafik w ustawieniach pracy.|Enable the planner in work settings.|Увімкніть графік у налаштуваннях роботи.')};
 const items=plan?plans:rows,old=items[0];
 let {a,b}=c;
 if(items.length>1||old?.only50||old?.actual651!==undefined)return {text:single};
 if(c.type==='copy'){
  const source=state.rows.filter(r=>r.day===move(d,-1));
  if(source.length!==1||source[0].only50)return {text:T('Wczoraj musi być jedna zmiana z godzinami rozpoczęcia i końca.|Yesterday needs one timed shift.|За вчора потрібна одна зміна з часом початку та завершення.')};
  if(old)return {text:conflict};
  ({a,b}=source[0]);lines.push(T('Kopiuję tylko godziny.|Copying only the hours.|Копіюю лише години.'))
 }else if(c.type==='tips'){
  if(!old||plan)return {text:single};
  ({a,b}=old)
 }else if(c.type==='move'){
  if(!old)return {text:single};
  if(!c.delta||Math.abs(c.delta)>=1440)return {text:invalid};
  a=old.a+c.delta;b=(old.b+c.delta+1440)%1440
 }
 const tip=(old?.tip||0)+(c.amount||0);
 if(!integer(a,1439)||!integer(b,1439)||a===b||!integer(tip,9999999)||((c.extra||c.type==='tips')&&(!c.amount||plan)))return {text:invalid};
 const timer=plan?null:liveMatch219({day:d,a,b});
 if(timer!==null)return emit('timer219',{a,b,timer});
 const [start,end]=range({day:d,a,b});
 const overlap=r=>{if(r===old)return false;const [l,h]=range(r);return l<end&&h>start};
 if(state.look.marks32?.[d]||(b<a&&b>0&&state.look.marks32?.[move(d,1)])||state.rows.some(overlap)||w.plans.some(r=>(old?.id===undefined||r.actual651!==old.id)&&overlap(r)))return {text:conflict};
 lines.push((plan?T('Grafik|Plan|Графік'):T('Praca|Work|Робота'))+' · '+clock(a)+' – '+clock(b)+(b<a?' (+1)':'')+' · '+duration((b-a+1440)%1440));
 if(old)lines.push(T('Edycja wpisu|Editing|Редагування')+' '+clock(old.a)+' – '+clock(old.b));
 if(!plan&&tip)lines.push(T('Napiwki łącznie|Total tips|Усього чайових')+' · '+money(tip));
 return emit(plan?'plan':'edit',{a,b,tip,id:old?.id,index:w.plans.indexOf(old)})
}
function showAction209(a,m){
 if(smartChat117.at(-1)!==m)return;
 const x=m.draft209;
 const stale=()=>state.rev!==m.rev||smartScope117()!==x.scope||day()!==x.today||smartChat117.at(-1)!==m||!m.draft209;
 if(stale())return;
 // The timer is device-local. Starting or discarding it does not change state.rev.
 const matching=()=>['edit','off','timer219'].includes(x.method)?liveMatch219(x):null;
 const timer=matching();
 const changed=T('Dane się zmieniły. Powtórz polecenie.|Data changed. Repeat your request.|Дані змінилися. Повторіть запит.');
 if(x.method==='timer219'&&timer!==x.timer){a.append(el('small','',changed));return}
 if(timer!==null&&x.method!=='timer219')a.append(el('small','',timerHint219()));
 const box=el('div','draft209');
 const review=btn(T(timer!==null?'Sprawdź Live Work|Review Live Work|Перевірити Live Work':'Sprawdź i zapisz|Review & save|Перевірити й зберегти'),()=>{
  if(!a.isConnected||!dlg.open||!dlg.classList.contains('smartCentre116')||masked||smartBlocked116())return;
  if(stale()||matching()!==timer){box.textContent=changed;return}
  m.draft209=null;box.remove();smartInput117='';
  if(timer!==null){live212.review217();return}
  const put=(id,v)=>{const f=$(id);f.value=v;window.DateRoll667?.refresh(f);f.dispatchEvent(new Event('input',{bubbles:true}))};
  const back=()=>openSmartCentre116('chat');
  if(x.method==='plan'){
   planEdit(x.index,back,x.day);put('p30a',clock(x.a));put('p30b',clock(x.b));return
  }
  dlg.close();
  if(x.method==='goal'||x.method==='off'){
   selected=x.day;render();
   if(x.method==='off')openMark();
   else{editPlannerGoals652(back);$('p30goalPay652').value=String(x.pay/100)}
   return
  }
  const old=x.id===undefined?undefined:state.rows.find(r=>r.id===x.id);
  if(x.id!==undefined&&!old)return;
  const after=()=>{
   undo209=null;
   if(x.method==='undo'||state.rev!==m.rev+1||masked||smartScope117()!==x.scope)return;
   const now=state.rows.at(-1);
   if(!now||now.day!==x.day||now.a!==x.a||now.b!==x.b||now.tip!==x.tip||now.only50||(old&&now.id!==old.id))return;
   undo209={scope:x.scope,rev:state.rev,now:{...now},old:old?{...old}:null}
  };
  openEdit(old,{rev:m.rev,after});
  if(!old){window.Delivery50?.openTime({});put('date',x.day);setRate()}
  put('start',clock(x.a));put('end',clock(x.b));$('tip').value=String(x.tip/100);preview()
 },undefined,'primary');
 const cancel=btn(T('Anuluj|Cancel|Скасувати'),()=>{m.draft209=null;box.textContent=T('Anulowano.|Cancelled.|Скасовано.')});
 box.append(review,cancel);a.append(box)
}
function smartActions209(q){
 const c=parseAction209(q);
 if(!c)return false;
 const r=draft209(c);
 if(r.draft?.method==='timer219')r.text+='\n'+timerHint219();
 smartStopTyping118();
 smartChat117.push({question:q,answer:r.text,draft209:r.draft,period:c.day?.slice(0,7),intent:{type:'command',topic:'app'},rev:state.rev});
 smartChat117=smartChat117.slice(-16);smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();return true
}
function commandExamples209(quick,ready){
 const group=el('details','examples209');
 group.append(el('summary','',T('Przykłady poleceń|Example commands|Приклади команд')),el('small','',T('Dotknij, aby wstawić tekst. Zapis potwierdzisz w formularzu.|Tap to fill the message. Confirm changes in the form.|Торкніться, щоб вставити текст. Зміни підтверджуються у формі.')));
 for(const text of [
  'Ustaw mi dziś godziny od 11:30 do 22:30|Set hours today from 11:30 to 22:30|Запиши сьогодні з 11:30 до 22:30',
  'Dodaj dziś pracę od 9 do 17 i 45 zł napiwków|Add work today from 9 to 17 and 45 PLN tips|Додай сьогодні з 9 до 17 і 45 злотих чайових',
  'Dolicz 70 zł napiwków|Add 70 PLN tips|Додай 70 злотих чайових',
  'Zaplanuj jutro zmianę od 8 do 16|Plan tomorrow from 8 to 16|Заплануй завтра з 8 до 16',
  'Przesuń jutrzejszą zmianę o godzinę|Move tomorrow’s shift by an hour|Пересунь завтрашню зміну на годину',
  'Skopiuj wczorajszą zmianę na dzisiaj|Copy yesterday’s shift to today|Скопіюй вчорашню зміну на сьогодні',
  'Ustaw jutro wolne|Set tomorrow day off|Познач завтра вихідний',
  'Ustaw cel na 6000 zł|Set goal to 6000 PLN|Встанови ціль 6000 злотих',
  'Cofnij ostatnią zmianę|Undo last shift|Скасуй останню зміну'
 ]){
  const example=T(text);
  group.append(btn(example,()=>{
   if(!ready())return;
   const field=body.querySelector('.smartComposer117 input');
   if(!field)return;
   if(field.value.trim()&&!confirm(T('Zastąpić napisaną wiadomość?|Replace your draft?|Замінити чернетку?')))return;
   if(!ready())return;
   field.value=example;field.dispatchEvent(new Event('input',{bubbles:true}));head.querySelector('.menu205').click();field.focus()
  }))
 }
 quick.prepend(group)
}

function smartAsk117(question,intent=null,forcedPeriod=null){
 const e=smartEngine117();if(!e||smartBlocked116()||masked||!dlg.open||!dlg.classList.contains('smartCentre116'))return;
 if(window.Lumi125?.secret199?.(question)){smartInput117='';return}
 const q=String(question||'').trim().slice(0,300);if(!q&&!intent)return;
 if(!intent&&smartActions209(q))return;
 const pref=smartPersonal117(),lumi=lumi125(),last=smartChat117.at(-1),lang=smartLang117(),current=day().slice(0,7);
 const selection=lumi&&select208(lumi,e,pref,q,{lang,previous:last,current,selected:smartVisiblePeriod161(),enabled:pref.context,forcedIntent:intent,forcedPeriod});
 let period=selection?.period||forcedPeriod||e.months(q,current,M()),res=selection?.intent||intent||lumi?.resolve(q,lang,last)||e.resolve(q);
 if(res.id==='leaveValue'){const yr=q.match(/\b(19|20)\d{2}\b/)?.[0];if(yr)period=yr+'-01'}
 let answer;try{const c=smartContext117(res,q,period);if(selection?.scenario)c.scenarioText161=smartScenarioText161(c,selection.scenario);if(res.type==='faq'&&['faq052','faq053','faq073','faq074'].includes(res.id)){const detail={type:'fact',id:res.topic==='l4'?'l4Value':'leaveValue',topic:res.topic};c.lumiDetail=e.reply(detail,smartContext117(detail,q,period),lang,pref.tone).text}answer=(lumi||e).reply(res,c,lang,pref.tone)}catch{answer={text:T('Nie udało się odczytać danych. Otwórz odpowiedni moduł.|Could not read the data. Open the relevant module.|Не вдалося прочитати дані. Відкрийте відповідний модуль.'),action:'knowledge',topic:'app'}}
 if(selection?.recall208){answer.text=selection.recall208;answer.action='memory'}
 if(selection?.corrected208&&!answer.privateQuestion199)answer.text=T('Rozumiem pytanie jako|Interpreted as|Розумію як')+' „'+selection.corrected208+'”.\n'+answer.text;
 if(!answer.privateQuestion199&&!['unknown','clarify'].includes(res.type))smartLearn117(answer.topic,res.id);
 smartChat117.push({question:answer.privateQuestion199||q||smartTitle117(res.topic),answer:answer.text,action:answer.action,choices:answer.choices||[],period,intent:res,rev:state.rev});
 smartChat117=smartChat117.slice(-16);smartStartTyping118(smartChat117.at(-1));smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();
}
const smartLabels153={"privacy199":"Prywatność i bezpieczeństwo|Privacy and security|Конфіденційність і безпека","cloud199":"Konto i chmura|Account and cloud|Обліковий запис і хмара","lost199":"Zabezpiecz dostęp|Secure access|Захистити доступ","localArt":"Otwórz Smart Art Studio|Open Smart Art Studio|Відкрити Smart Art Studio","homeLayout":"Edytuj ekran główny|Edit home screen|Редагувати головний екран","appearance":"Otwórz Visual Studio|Open Visual Studio|Відкрити Visual Studio","layout":"Otwórz personalizację|Open personalization|Відкрити персоналізацію","entry":"Dodaj wpis|Add entry|Додати запис","calendar":"Otwórz kalendarz|Open calendar|Відкрити календар","planner":"Otwórz grafik|Open schedule|Відкрити графік","scan":"Otwórz Smart Scan|Open Smart Scan|Відкрити Smart Scan","finance":"Otwórz Finanse Pro|Open Finance Pro|Відкрити Фінанси Pro","audit":"Sprawdź dane|Review records|Перевірити дані","smartplan":"Otwórz Smart Grafik|Open Smart Schedule|Відкрити Смарт Графік","centre":"Otwórz Centrum Pracy|Open Work Centre|Відкрити Центр Праці","l4":"Otwórz rozliczenia L4|Open sick leave review|Відкрити лікарняні","leave":"Otwórz oznaczenia dni|Open day marks|Відкрити позначки днів","leaveReview":"Otwórz rozliczenia urlopów|Open leave review|Відкрити розрахунок відпусток","passport":"Otwórz Passport|Open Passport|Відкрити Passport","badges":"Otwórz odznaki|Open badges|Відкрити відзнаки","goals":"Otwórz cele|Open goals|Відкрити цілі","stats":"Otwórz statystyki|Open statistics|Відкрити статистику","report":"Otwórz raport|Open report|Відкрити звіт","settings":"Otwórz Auto|Open Auto|Відкрити Авто","knowledge":"Otwórz Wiedzę|Open Knowledge|Відкрити Знання","memory":"Otwórz pamięć Lumi|Open Lumi memory|Відкрити пам’ять Lumi","inbox":"Otwórz sprawy Lumi|Open Lumi tasks|Відкрити справи Lumi","settingsApp":"Otwórz ustawienia|Open settings|Відкрити налаштування","updates":"Otwórz aktualizacje|Open updates|Відкрити оновлення","navigation":"Edytuj skróty|Edit shortcuts|Редагувати ярлики","paycard":"Dostosuj wynagrodzenie|Customize pay card|Налаштувати оплату","sync":"Sprawdź synchronizację|Check sync|Перевірити синхронізацію","alerts":"Otwórz powiadomienia|Open notifications|Відкрити сповіщення","jobs":"Otwórz miejsca pracy|Open workplaces|Відкрити місця роботи","nextIssue":"Otwórz najbliższą sprawę|Open next task|Відкрити наступну справу"};
function smartActionLabel153(key){return T(smartLabels153[key]||"Otwórz powiązaną funkcję|Open related feature|Відкрити пов’язану функцію")+" ›"}
function smartRouteButton117(label,key,period){const scope=smartScope117();return btn(label,()=>smartRoute117(key,period,scope),undefined,'smartLink117')}
const agendaGroups135={review:'Do sprawdzenia|Needs review|Потребує перевірки',upcoming:'Nadchodzące i bieżące|Upcoming and current|Майбутні й поточні',info:'Informacje|Information|Інформація'};
function workflowLabel157(x){
 const when=x.plan?.day||x.focus||x.due;
 return T(smartCopy116(x)[0])+(when?' · '+(['finance132','receipt135','audit133','l4Older135','engineLimit','engineQuota'].includes(x.issue)||x.settle?monthLabel(when.slice(0,7)):dateLabel(when)):'')
}
function agendaText135(items){
 if(!items.length)return T('Brak aktywnych spraw Smart.|No active Smart items.|Немає активних справ Smart.');
 const groups=Automation135.counts(items);
 return Object.keys(groups).filter(k=>groups[k]).map(k=>T(agendaGroups135[k])+' ('+groups[k]+'):\n'+items.filter(x=>Automation135.group(x)===k).map(x=>'• '+T(smartCopy116(x)[0])+(x.plan?.day?' · '+dateLabel(x.plan.day):x.focus?' · '+( ['finance132','receipt135','audit133','l4Older135'].includes(x.issue)?monthLabel(x.focus.slice(0,7)):dateLabel(x.focus)):x.due?' · '+dateLabel(x.due):'')).join('\n')).join('\n\n')
}
function smartContextRank134(items=[]){
 const boost={};if(masked||smartBlocked116())return boost;
 const add=(id,w)=>boost[id]=Math.max(boost[id]||0,w);
 for(const x of items){if(x.kind==='l4')add('l4Value',85);else if(x.kind==='leave')add('leaveValue',85);else if(['finance132','receipt135'].includes(x.issue)||x.kind==='payday')add('financeValue',80);else if(x.issue==='audit133'||['engineL4','engineLeave','engineComp'].includes(x.issue))add('auditValue',85);else if(x.kind==='review')add(x.issue==='scan126'?'scanValue':'centreValue',85);else if(['active','upcoming','tomorrow'].includes(x.kind))add('nextShift',75);else if(x.kind==='report')add('financeValue',60);else if(['hours','pay','forecast'].includes(x.kind))add('goalValue',65)}
 if(items.length)add('agendaValue',typeof Automation135!=='undefined'&&Automation135.workflow(items).actionable?100:60);
 if(ownerId&&(conflictRow||!syncing&&navigator.onLine&&state.token!==state.base&&fail41>0))add('syncValue',110);
 const w=work(),k=day().slice(0,7),g=state.look.goals?.[k];
 if(active3('goals')&&(g?.pay||g?.n))add('goalValue',18);
 if(on('plan')&&w.plans.length)add('nextShift',24);
 if(state.rows.length||w.items.length)add('financeValue',20);
 if(state.look.driver15?.on||w.delivery50?.on)add('centreValue',12);
 if(on('plan')&&!w.plans.length)add('smartPlanValue',8);
 return boost
}
function hintKey206([topic,,id]){return id||topic}
function hintButton206(row,period=null){
 const [topic,label,id]=row,scope=smartScope117();
 const b=btn(T(label),()=>{
  if(scope!==smartScope117()||!b.isConnected)return;
  smartAsk117(T(label),id?{type:'fact',id,topic}:{type:'help',id:topic,topic},period)
 },undefined,'smartChip117');
 b.dataset.hint206=hintKey206(row);return b
}
function starter206(items){
 const p=smartPersonal117(),ranked=smartQuick117('rows',items);
 const pin=p.pinned206||[],box=el('div','starter206'),row=el('div','title206'),chips=el('div','smartChips117');
 const more=btn(T('↻ Inne podpowiedzi|↻ More ideas|↻ Інші підказки'),()=>paint(),undefined,'more206');
 row.append(el('span','',T('Możesz zapytać…|Try asking…|Запитайте…')),more);
 const pinned=pin.map(key=>ranked.find(r=>hintKey206(r)===key)).filter(Boolean);
 const rest=ranked.filter(r=>!pin.includes(hintKey206(r)));
 let index=0;
 function paint(){
  const list=index===0?[...pinned]:[];
  while(list.length<3)list.push(rest[index++%rest.length]);
  if(index>=rest.length)index=0;
  chips.replaceChildren(...list.map(r=>hintButton206(r)));if(box.isConnected)lumiAnchor125()
 }
 chips.setAttribute('aria-live','polite');box.append(row,chips);paint();return box
}
function catalog206(quick,items){
 const scope=smartScope117(),ready=()=>scope===smartScope117()&&quick.isConnected&&!masked&&!smartBlocked116();
 const controls=el('div','controls206');
 const toggle=btn('',()=>{
  if(!ready())return;const p=smartPersonal117();
  smartSavePrefs117({...p,hideHints206:!p.hideHints206});smartViewSig116='';drawSmartCentre116()
 },undefined,'toggle206');
 toggle.textContent=smartPersonal117().hideHints206?T('Pokaż podpowiedzi w rozmowie|Show chat suggestions|Показувати підказки в чаті'):T('Ukryj podpowiedzi w rozmowie|Hide chat suggestions|Сховати підказки в чаті');
 controls.append(toggle,el('small','',T('★ Przypnij do dwóch pytań na start|★ Pin up to two starter questions|★ Закріпіть до двох запитань')));
 const stars=[];
 function update(){
  const pins=smartPersonal117().pinned206||[];
  for(const [star,key] of stars){
   const on=pins.includes(key);
   star.setAttribute('aria-pressed',String(on));star.textContent=on?'★':'☆';star.disabled=!on&&pins.length>=2
  }
  const old=body.querySelector('.starter206');if(old)old.replaceWith(starter206(items))
 }
 for(const ask of [...quick.children]){
  const key=ask.dataset.hint206,wrap=el('div','question206');
  const star=btn('',()=>{
   if(!ready())return;
   const p=smartPersonal117(),pins=p.pinned206||[];
   smartSavePrefs117({...p,pinned206:pins.includes(key)?pins.filter(k=>k!==key):[...pins,key].slice(0,2)});
   update()
  },undefined,'star206');
  star.setAttribute('aria-label',T('Ulubione|Favorites|Обране')+' · '+ask.textContent);stars.push([star,key]);
  wrap.append(ask,star);quick.append(wrap)
 }
 commandExamples209(quick,ready);quick.prepend(controls);update()
}
function follow206(a,m){
 if(smartChat117.at(-1)!==m||m.rev!==state.rev||!smartPersonal117()?.context||smartPersonal117()?.hideHints206||m.intent?.type!=='fact')return;
 const id=({payValue:'hoursValue',hoursValue:'payValue',nextShift:'forecastValue',forecastValue:'goalValue',goalValue:'forecastValue',tipsValue:'payValue',rateValue:'payValue',xpValue:'badgesValue',badgesValue:'xpValue'})[m.intent.id];
 if(!id)return;
 const row=smartQuick117('entries').find(r=>hintKey206(r)===id);
 if(row){const next=hintButton206(row,m.period);next.classList.add('follow206');a.append(next)}
}
function smartQuick117(target,items=[]){
 const e=smartEngine117(),p=smartPersonal117(),wrap=el('div','smartChips117');
 const entries=[
 ['smart','Co mam dzisiaj do zrobienia?|What should I review today?|Що сьогодні перевірити?','agendaValue'],
 ['planner','Zaproponuj grafik|Suggest a schedule|Запропонуй графік','smartPlanValue'],
 ['planner','Pokaż Centrum Pracy|Show Work Centre|Покажи центр роботи','centreValue'],
 ['report','Sprawdź moje dane|Review my data|Перевір мої дані','auditValue'],
 ['report','Pokaż Finanse Pro|Show Finance Pro|Покажи Фінанси Pro','financeValue'],
 ['planner','Co zostało w Smart Scan?|What remains in Smart Scan?|Що залишилось у Smart Scan?','scanValue'],
 ['hours','Ile mam godzin?|How many hours do I have?|Скільки у мене годин?','hoursValue'],
 ['report','Ile średnio zarabiam?|What is my average pay?|Яка моя середня зарплата?','financeTrendValue'],
 ['report','Ile zarobiłem?|How much have I earned?|Скільки заробив?', 'payValue'],
 ['planner','Kiedy pracuję?|When do I work?|Коли працюю?', 'nextShift'],
 ['goals','Jak idą moje cele?|How are my goals?|Як ідуть мої цілі?', 'goalValue'],
 ['l4','Co z L4?|What about sick leave?|Що з лікарняними?', 'l4Value'],
 ['leave','Ile mam urlopu?|How much leave is left?|Скільки відпустки?', 'leaveValue'],
 ['forecast','Ile jeszcze zarobię?|How much will I earn?|Скільки зароблю?', 'forecastValue'],
 ['xp','Ile mam XP?|How much XP do I have?|Скільки в мене XP?', 'xpValue'],
 ['badges','Ile mam odznak?|How many badges do I have?|Скільки у мене відзнак?','badgesValue'],
 ['rates','Jaka jest moja stawka?|What is my rate?|Яка моя ставка?','rateValue'],
 ['tips','Ile mam napiwków?|How much in tips?|Скільки чайових?','tipsValue'],
 ['engine','Pokaż czas pracy i urlopy|Show working time and leave|Покажи робочий час і відпустки','engineValue'],
 ['sync','Czy dane są zapisane?|Are my records saved?|Чи збережені мої дані?','syncValue'],
 ['statistics','Pokaż statystyki|Show statistics|Покажи статистику',null],
 ['driver','Co z profilem kierowcy?|What about driver profile?|Що з профілем водія?',null],
 ['arcade','Co to jest Arcade?|What is Arcade?|Що таке Arcade?', null]
 ];
 if(target==='entries')return entries;
 const boost=p.context?smartContextRank134(items):{};
 if(target==='rows'){
  const hr=new Date().getHours(),m=day();
  const picks=['payValue','nextShift','hoursValue'];
  if(p.context){
   if(hr<12&&work().plans.length)picks.unshift('nextShift');
   if(Number(m.slice(-2))>=25&&state.rows.length)picks.unshift('forecastValue');
   if(!state.rows.length&&!work().plans.length)picks.push('rateValue');
  }
  picks.forEach((key,i)=>boost[key]=Math.max(boost[key]||0,15-i*2))
 }
 const ranked=e.rank(p,entries,boost,day());
 if(target==='rows'){
  if(!p.context)return ['payValue','nextShift','hoursValue'].map(id=>entries.find(r=>r[2]===id)).concat(ranked.filter(r=>!['payValue','nextShift','hoursValue'].includes(r[2])));
  return ranked
 }
 for(const r of ranked.slice(0,target==='home'?4:ranked.length))wrap.append(hintButton206(r));
 return wrap
}
function smartHero117(items){
 const e=smartEngine117(),p=smartPersonal117(),hero=el('section','smartHero117'),orb=lumiOrb125('smartOrb117'),g=el('b','smartGreeting117',smartGreeting117(p));
 orb.setAttribute('aria-hidden','true');hero.append(orb,g,el('small','',work().name+' · '+T('Asystent lokalny|Local assistant|Локальний асистент')));
 const topic=e.preferred(p),msg=items.length?T('Mam dla Ciebie aktualne sprawy. Sprawdź propozycje poniżej.|I have current items for you. Review the suggestions below.|Маю для вас поточні справи. Перегляньте підказки нижче.'):T('Nie widzę aktywnych spraw Smart. Możesz zapytać o dane lub funkcje aplikacji.|No active Smart items. Ask about data or features.|Немає активних справ Smart. Запитайте про дані чи функції.');
 hero.append(el('p','',msg),topic!=='auto'?el('small','',T('Twój preferowany temat: |Your preferred topic: |Бажана тема: ')+smartTitle117(topic)):el('small','',T('Dopasowuję tematy do Twoich wyborów.|I adapt topics to your choices.|Адаптую теми до ваших виборів.')));
 if(!masked&&!smartBlocked116()){
  const z=summary(day().slice(0,7)),brief=el('div','smartBrief117');
  brief.append(el('small','',monthLabel(day().slice(0,7))),el('b','',money(z.net)+(z.estimated?' ≈':'')),el('small','',T('Netto bez napiwków · |Net excluding tips · |Нетто без чайових · ')+duration(z.minutes)));
  hero.append(brief)
 }
 hero.append(btn(T('Porozmawiaj ze mną|Talk to me|Поговоріть зі мною'),()=>{smartView116='chat';smartViewSig116='';drawSmartCentre116()},undefined,'primary'));body.append(hero,smartQuick117('home',items))
}
// One utterance on explicit request. Only the reviewed form can submit a turn.
function voice207(form,input,send){
 const scope=smartScope117();
 input.placeholder=T('Napisz do Lumi…|Ask Lumi…|Напишіть Lumi…');
 const label=T('Dyktuj wiadomość|Dictate a message|Продиктувати повідомлення');
 const keyboard=T('Użyj mikrofonu klawiatury lub wpisz tekst.|Use your keyboard microphone or type instead.|Скористайтеся мікрофоном клавіатури або введіть текст.');
 const silent=T('Nie rozpoznano mowy. Spróbuj ponownie.|No speech recognised. Please try again.|Мовлення не розпізнано. Спробуйте ще раз.');
 const mic=btn('',open,undefined,'mic207'),help=el('div','voice207'),note=el('span','voiceNote207');
 const start=btn(T('Dyktuj|Dictate|Диктувати'),begin,undefined,'voiceStart207');
 mic.setAttribute('aria-label',label);mic.title=label;mic.setAttribute('aria-expanded','false');
 note.setAttribute('role','status');note.setAttribute('aria-live','polite');
 help.append(note,start);help.hidden=true;form.insertBefore(mic,send);form.append(help);
 let cancel=null;
 function valid(){
  return form.isConnected&&dlg.open&&dlg.classList.contains('smartCentre116')&&!dlg.classList.contains('lumiClosing125')&&
   smartView116==='chat'&&body.querySelector('.smartTabs117')?.hidden&&!masked&&!smartBlocked116()&&
   smartScope117()===scope&&!document.querySelector('dialog[open]:not(#work30)')
 }
 function status(msg='',offer=false){
  note.textContent=msg;help.hidden=!msg;start.hidden=!offer;
  const name=msg?T('Anuluj dyktowanie|Cancel dictation|Скасувати диктування'):label;
  mic.setAttribute('aria-expanded',String(!!msg));mic.setAttribute('aria-label',name);mic.title=name;
  if(form.isConnected&&dlg.open)lumiAnchor125()
 }
 function dismiss(){if(cancel)cancel();else if(!help.hidden)status()}
 input.addEventListener('input',dismiss);
 form.addEventListener('submit',e=>{if(cancel){e.preventDefault();e.stopImmediatePropagation();dismiss()}},true);
 function detector(){return window.SpeechRecognition||window.webkitSpeechRecognition}
 function open(){
  if(!help.hidden)return dismiss();
  if(!valid())return;
  if(typeof detector()!=='function'){status(keyboard);input.focus();return}
  status(T('Przeglądarka może przesłać głos do usługi rozpoznawania mowy. Nie dyktuj haseł ani kodów.|Your browser may send audio to a speech service. Never dictate passwords or codes.|Браузер може передавати аудіо службі розпізнавання мовлення. Не диктуйте паролі чи коди.'),true)
 }
 function begin(){
  if(cancel||start.hidden||!valid())return;
  const draft=input.value;
  let speech,timer;
  const observer=new MutationObserver(check);
  const close=()=>finish();
  function check(){if(!valid()||input.value!==draft)close()}
  function finish(msg='',result=''){
   if(cancel!==close)return;
   cancel=null;clearTimeout(timer);observer.disconnect();
   window.removeEventListener('pagehide',close);
   document.removeEventListener('visibilitychange',close);
   document.removeEventListener('freeze',close);
   dlg.removeEventListener('close',close);
   dlg.removeEventListener('cancel',close);
   if(speech){
    speech.onstart=speech.onresult=speech.onend=speech.onerror=speech.onnomatch=null;
    try{speech.abort()}catch{}
   }
   send.disabled=false;mic.classList.remove('listening207');
   const alive=valid()&&input.value===draft;
   if(alive&&result){
    const text=[draft.trimEnd(),result].filter(Boolean).join(' ');
    const secret=window.Lumi125?.secret199;
    if(!secret||secret(result)||secret(text))msg=T('Pominięto możliwy kod lub hasło.|Skipped a possible code or password.|Пропущено можливий код чи пароль.');
    else if(text.length>input.maxLength)msg=T('Wiadomość jest za długa. Podyktuj krótszą.|Message too long. Dictate a shorter one.|Повідомлення задовге. Продиктуйте коротше.');
    else{
     input.value=text;
     input.dispatchEvent(new Event('input',{bubbles:true}));
     if(input.value===text){
      input.scrollLeft=input.scrollWidth;
      msg=T('Sprawdź tekst przed wysłaniem.|Review the text before sending.|Перевірте текст перед надсиланням.')
     }
    }
   }
   status(alive?msg:'')
  }
  cancel=close;
  observer.observe(dlg,{attributes:true,attributeFilter:['class','open']});
  observer.observe(body,{childList:true});
  observer.observe(body.querySelector('.smartTabs117'),{attributes:true,attributeFilter:['hidden']});
  observer.observe(document.body,{attributes:true,attributeFilter:['class','data-wait13']});
  observer.observe(document.documentElement,{attributes:true,attributeFilter:['data-safe60']});
  document.addEventListener('visibilitychange',close);
  document.addEventListener('freeze',close);
  window.addEventListener('pagehide',close);
  dlg.addEventListener('close',close);
  dlg.addEventListener('cancel',close);
  send.disabled=true;mic.classList.add('listening207');
  status(T('Uruchamiam mikrofon…|Starting microphone…|Запускаю мікрофон…'));
  mic.focus({preventScroll:true});
  timer=setTimeout(()=>finish(silent),20000);
  try{
   const Recognition=detector();speech=new Recognition();
   speech.lang=({pl:'pl-PL',en:'en-GB',uk:'uk-UA'})[smartLang117()]||'pl-PL';
   speech.continuous=false;speech.interimResults=false;speech.maxAlternatives=1;
   speech.onstart=()=>{if(cancel===close&&valid())status(T('Słucham… Dotknij ×, by anulować.|Listening… Tap × to cancel.|Слухаю… Натисніть ×, щоб скасувати.'));else close()};
   speech.onresult=e=>{
    if(cancel!==close)return;
    const final=Array.from(e.results||[]).filter(r=>r.isFinal);
    if(!final.length)return;
    const text=final.map(r=>r[0]?.transcript||'').join(' ').trim();
    finish(text?'':silent,text)
   };
   speech.onerror=e=>finish(e.error==='no-speech'?silent:
    (e.error==='not-allowed'||e.error==='service-not-allowed')?T('Brak dostępu do mikrofonu. |Microphone unavailable. |Немає доступу до мікрофона. ')+keyboard:keyboard);
   speech.onnomatch=speech.onend=()=>finish(silent);
   speech.start()
  }catch{finish(keyboard)}
 }
}
function smartChatView117(items=[]){
 const e=smartEngine117(),p=smartPersonal117(),chat=el('div','smartChat117');chat.setAttribute('aria-live','polite');
 chat.append(el('small','lumiActive125',work().name));
 if(!smartChat117.length&&!p.hideHints206)chat.append(starter206(items));
 let active=null,last=null;
 for(const m of smartChat117){
  const u=el('div','smartBubble117 user',m.question),a=el('div','smartBubble117 bot');last=a;
  if(smartTyping118?.message===m){active={a,m}}else{a.textContent=m.answer;smartAnswerEnd118(a,m)}
  chat.append(u,a)
 }
 body.append(chat);
 const form=el('form','smartComposer117'),input=el('input');input.type='text';input.maxLength=300;input.value=smartInput117;input.placeholder=T('Napisz do Lumi…|Ask Lumi…|Напишіть Lumi…');input.setAttribute('aria-label',input.placeholder);guardLumi199(input,()=>smartInput117=input.value);
 const send=el('button','smartSend117','↑');send.type='submit';send.setAttribute('aria-label',T('Wyślij|Send|Надіслати'));form.append(input,send);form.onsubmit=ev=>{ev.preventDefault();smartAsk117(input.value)};body.append(form);voice207(form,input,send);
 if(smartChat117.length){const clear=btn(T('Wyczyść rozmowę|Clear chat|Очистити розмову'),()=>{smartClearChat117();smartViewSig116='';drawSmartCentre116()},undefined,'smartLink117');body.append(clear);if(active){smartAnimate118(active.a,active.m,chat);smartFollow118(active.a,true)}else if(last)smartFollow118(last,true)}
}
function smartKnowledge117(){
 const e=smartEngine117(),lang=smartLang117(),lumi=lumi125(),input=el('input','smartSearch117');input.type='search';input.maxLength=100;input.placeholder=T('Szukaj pytania lub funkcji…|Search questions or features…|Шукати запитання або функції…');input.value=smartQuery117;input.setAttribute('aria-label',input.placeholder);
 const filters=el('div','smartChips117'),list=el('div','smartKnowledge117');let limit=30;
 const paint=()=>{
  list.replaceChildren();let n=0;const q=e.N(smartQuery117),rows=[];
  for(const t of e.topics){if(smartKnowledgeGroup117!=='all'&&t.group!==smartKnowledgeGroup117)continue;if(q&&![e.N(e.L(t.title,lang)),...t.aliases].some(x=>x.includes(q)))continue;
   rows.push({label:e.L(t.title,lang),sub:e.L(e.groups[t.group],lang),intent:{type:'help',id:t.id,topic:t.id}})
  }
  if(lumi){const l=window.Lumi125.langKey(lang),extra=lumi.search(smartQuery117,lang,smartKnowledgeGroup117).map(t=>({label:t.q[l][0],sub:smartTitle117(t.topic),intent:{type:'faq',id:t.id,topic:t.topic}}));if(q)rows.unshift(...extra);else rows.push(...extra)}
  for(const t of rows.slice(0,limit)){const b=btn('',()=>smartAsk117(t.label,t.intent),undefined,'smartKnowledgeItem117');b.append(el('b','',t.label),el('small','',t.sub),el('span','','›'));list.append(b);n++}
  if(!n)list.append(el('p','',T('Nie znaleziono tematów. Spróbuj prostszego słowa.|No topics found. Try a simpler word.|Тем не знайдено. Спробуйте простіше слово.')));
  if(rows.length>limit)list.append(btn(T('Pokaż więcej|Show more|Показати більше')+' · '+(rows.length-limit),()=>{limit+=30;paint()},undefined,'soft30'));
 };
 for(const [key,text] of [['all','Wszystko|All|Усе'],...Object.entries(e.groups)]){let b=btn(T(text),()=>{smartKnowledgeGroup117=key;limit=30;for(const c of filters.children)c.setAttribute('aria-pressed',String(c===b));paint()},undefined,'smartChip117');b.setAttribute('aria-pressed',String(key===smartKnowledgeGroup117));filters.append(b)}
 guardLumi199(input,()=>{smartQuery117=input.value;limit=30;paint()});body.append(input,filters,list);paint()
}
function smartMemoryView117(){
 const e=smartEngine117(),p=smartPersonal117(),topic=e.preferred(p);
 body.append(el('p','',T('Preferencje są lokalne dla bieżącego konta i miejsca pracy. Rozmowa pozostaje tylko w pamięci sesji. Możesz wyczyścić preferencje.|Preferences are local to the current account and workplace. Chat stays in session memory only. You can clear preferences.|Налаштування локальні для поточного облікового запису й місця роботи. Розмова лише в пам’яті сеансу. Їх можна очистити.')));
 pair(T('Miejsce pracy|Workplace|Місце роботи'),work().name);pair(T('Preferowany temat|Preferred topic|Бажана тема'),topic==='auto'?T('Jeszcze brak|Not yet|Ще немає'):smartTitle117(topic));
 const set=(key,values,label)=>{
  const row=el('label','field30',T(label)),sel=el('select');for(const [v,x] of values)sel.add(new Option(x,v));sel.id='lumi134-'+key;sel.value=String(p[key]);sel.onchange=()=>{const d=structuredClone(smartPersonal117());smartUndo117=structuredClone(d);d[key]=typeof p[key]==='boolean'?sel.value==='true':sel.value;smartSavePrefs117(d);smartViewSig116='';drawSmartCentre116()};row.append(sel);body.append(row)
 };
 set('tone',[['friendly',T('Przyjazny|Friendly|Дружній')],['short',T('Krótki|Brief|Короткий')],['formal',T('Profesjonalny|Formal|Професійний')]],'Styl rozmowy|Conversation tone|Тон розмови');
 set('focus',[['auto',T('Automatyczny|Automatic|Автоматичний')],...e.topics.filter(x=>['report','planner','hours','goals','l4','leave','xp','arcade','forecast','statistics','badges','rates','engine','tips','driver','sync'].includes(x.id)).map(x=>[x.id,smartTitle117(x.id)])],'Priorytet|Priority|Пріоритет');
 set('landing',[['chat',T('Rozmowa|Chat|Розмова')],['inbox',T('Sprawy|Items|Справи')],['knowledge',T('Wiedza|Knowledge|Знання')]],'Ekran po otwarciu Lumi|Open Lumi on|Екран при відкритті Lumi');
 const yesno=[[true,T('Tak|Yes|Так')],[false,T('Nie|No|Ні')]];
 set('learning',yesno,'Ucz się tematów i używanych modułów|Learn topics and used modules|Вивчати теми та використані модулі');
 set('context',yesno,'Kontekst rozmowy i spraw|Conversation and task context|Контекст розмови та справ');
 set('nickname',yesno,'Używaj pseudonimu Passport|Use Passport nickname|Використовувати псевдонім Passport');
 note('Uczenie zapisuje tylko kategorie pytań i odwiedzonych modułów, lokalnie dla tej pracy. Nie zapisuje treści rozmów ani kwot. Wyłączenie uczenia nie wyłącza automatyzacji.|Learning stores question and visited-module categories locally for this job only. It never saves chat text or amounts. Disabling learning does not disable automation.|Навчання зберігає лише категорії запитань і відвіданих модулів локально для цієї роботи, без тексту чату чи сум. Вимкнення навчання не вимикає автоматизацію.');
 memory208(p);
 for(const k of p.recent.slice(0,5))pair(smartTitle117(k),String(p.counts[k]||0));
 body.append(btn(T('Wyczyść wyuczone tematy|Clear learned topics|Очистити вивчені теми'),()=>{smartUndo117=structuredClone(smartPersonal117());smartSavePrefs117(e.clearLearning(smartUndo117));smartViewSig116='';drawSmartCentre116()},'lumi134-clear','soft30'));
 body.append(btn(T('Wyczyść preferencje|Clear preferences|Очистити налаштування'),()=>{if(!confirm(T('Wyczyścić preferencje Smart dla tego miejsca pracy?|Clear Smart preferences for this workplace?|Очистити налаштування Smart цього місця роботи?')))return;smartUndo117=structuredClone(smartPersonal117());smartSavePrefs117(e.defaults());smartViewSig116='';drawSmartCentre116()},undefined,'soft30'));
 if(smartUndo117)body.append(btn(T('Cofnij ostatnią zmianę preferencji|Undo last preference change|Скасувати останню зміну налаштувань'),()=>{smartSavePrefs117(smartUndo117);smartUndo117=null;smartViewSig116='';drawSmartCentre116()},undefined,'soft30'));
 body.append(btn(T('Historia powiadomień|Notification history|Історія сповіщень'),()=>{smartView116='history';smartViewSig116='';drawSmartCentre116()},undefined,'soft30'))
}
function smartScenarioView117(){
 const period=smartScenarioMonth117||day().slice(0,7),c=smartContext117({type:'fact',id:'scenario',topic:'forecast'},'',period);
 body.append(el('h3','',T('Scenariusz dodatkowych godzin|Extra-hours scenario|Сценарій додаткових годин')));
 body.append(el('p','',T('To symulacja, nie zmiana grafiku ani rozliczenia.|This is a simulation, not a schedule or settlement change.|Це симуляція, не зміна графіка чи розрахунку.')),smartRouteButton117(T('Pełna symulacja wynagrodzenia ›|Full pay scenario ›|Повна симуляція оплати ›'),'payScenario171',period));
 if(!c.scenarioRate){body.append(el('p','',T('W tym okresie nie można bezpiecznie użyć skrótu stałej stawki netto. W pełnej symulacji wybierz konkretne dni, obrót i składniki.|A flat net rate shortcut is not safe for this period. Select dates, sales and components in the full scenario.|Швидкий розрахунок за сталою ставкою нетто не підходить. У повній симуляції виберіть дати, продажі та складові.')),smartRouteButton117(T('Planner ›|Planner ›|Планер ›'),'planner',period));return}
 pair(T('Podstawa scenariusza|Scenario baseline|Основа сценарію'),c.scenarioBase);pair(T('Stawka za dodatkową godzinę|Extra hourly rate|Ставка додаткової години'),money(c.scenarioRate));
 const step=el('div','smartStep117'),count=el('b','',smartScenario117+' h'),amount=el('strong','smartAmount117',money(smartScenarioAmount161(c.forecastNet,c.scenarioRate,smartScenario117*60)));
 const adjust=d=>{smartScenario117=Math.max(0,Math.min(80,smartScenario117+d));count.textContent=smartScenario117+' h';amount.textContent=money(smartScenarioAmount161(c.forecastNet,c.scenarioRate,smartScenario117*60))};
 const minus=btn('−',()=>adjust(-1)),plus=btn('+',()=>adjust(1));minus.setAttribute('aria-label',T('Mniej godzin|Fewer hours|Менше годин'));plus.setAttribute('aria-label',T('Więcej godzin|More hours|Більше годин'));step.append(minus,count,plus);body.append(step,amount,smartRouteButton117(T('Otwórz Planner ›|Open Planner ›|Відкрити планер ›'),'planner',period))
}

function closeSmart125(){
 if(!dlg.open||!dlg.classList.contains('smartCentre116'))return;smartStopTyping118();if(!smartMotion118()||!dlg.animate||dlg.classList.contains('lumiFull125')){dlg.close();return}if(dlg.classList.contains('lumiClosing125'))return;dlg.classList.add('lumiClosing125');const anim=dlg.animate([{transform:'scale(1)',opacity:1},{transform:'scale(.10)',opacity:0}],{duration:220,easing:'ease-in',fill:'none'});anim.finished.then(()=>{if(dlg.open&&dlg.classList.contains('lumiClosing125'))dlg.close()},()=>{if(dlg.open&&dlg.classList.contains('lumiClosing125'))dlg.close()})
}
function lumiAnchor125(){
 if(!dlg.open||!dlg.classList.contains('smartCentre116')||dlg.classList.contains('lumiFull125')||!dlg.style?.setProperty)return;
 const r=smartButton116.getBoundingClientRect(),v=window.visualViewport;
 const w=v?.width||innerWidth,h=v?.height||innerHeight;
 const x=r.width?r.left+r.width/2:w-46,y=r.height?r.top+r.height/2:h-110;
 const dx=dlg.offsetWidth,dy=dlg.offsetHeight;
 const clamp=(n,max)=>Math.max(8,Math.min(max-8,n));
 const left=clamp(x-(x<w/2?25:dx-25),w-dx);
 const top=clamp(y-(y<h/2?25:dy-25),h-dy);
 for(const [key,val] of Object.entries({left,top,x:x-left,y:y-top}))dlg.style.setProperty('--neo-'+key,val+'px')
}
if(typeof ResizeObserver==='function')new ResizeObserver(lumiAnchor125).observe(dlg);
window.visualViewport?.addEventListener('resize',lumiAnchor125);
function openSmartCentre116(view){
 if(smartBlocked116())return;if(masked)return guard(()=>{});
 smartHideBanner116(true);screen('config');dlg.classList.add('smartCentre116');h.textContent='Fajranto Lumi';if(typeof lumiExpand125!=='undefined'){lumiExpand125.textContent='⤢';lumiExpand125.setAttribute('aria-pressed','false')}smartView116=smartEngine117()?(view||smartPersonal117()?.landing||'chat'):'inbox';smartViewSig116='';drawSmartCentre116();
}
function drawSmartCentre116(model=undefined){
 if(!dlg.open||!dlg.classList.contains('smartCentre116'))return;
 const engine=smartEngine117(),prefs=engine?smartPersonal117():null;
 const m=model===undefined?smartModel654(new Date(),{all:true}):model,items=m?.suggestions||[],sig=JSON.stringify([smartScope116(),smartView116,ui3().smart654,items.map(x=>[smartEvent116(x,m.today),!!x.live217]),smartView116==='settings'&&[day(),smartDismissed654(day())],smartLog116(),...(typeof SmartNotice127!=='undefined'?[noticeRows127()]:[]),...(engine?[state.rev,prefs,smartChatSerial117,smartScenarioMonth117]:[])]);
 if(sig===smartViewSig116)return;smartViewSig116=sig;
 if(smartView116!=='chat')smartStopTyping118();
 body.replaceChildren();
 const tabs=el('div','smartTabs116');
 for(const [k,label] of (engine?[['inbox','Sprawy|Items|Справи'],['chat','Rozmowa|Chat|Розмова'],['knowledge','Co potrafię?|What can I do?|Що я вмію?'],['memory','Pamięć|Memory|Пам’ять'],['settings','Automatyzacje|Automation|Автоматизація']]:[['inbox','Powiadomienia|Notifications|Сповіщення'],['settings','Automatyzacje|Automation|Автоматизація'],['history','Historia|History|Історія']])){
  const b=btn(T(label),()=>{smartView116=k;smartViewSig116='';drawSmartCentre116();body.scrollTop=0});b.setAttribute('aria-pressed',String(k===smartView116));tabs.append(b)
 }body.append(tabs);if(engine)tabs.classList.add('smartTabs117');
 if(engine){
  h.textContent='Lumi';
  const menu=btn(T('☰  Menu|☰  Menu|☰  Меню'),()=>{
   tabs.hidden=!tabs.hidden;
   if(tabs.hidden){const panel=tabs.querySelector('.smartChips117');if(panel){panel.hidden=true;panel.previousElementSibling.setAttribute('aria-expanded','false')}}
   menu.setAttribute('aria-expanded',String(!tabs.hidden));body.scrollTop=0;lumiAnchor125()
  },undefined,'menu205');
  head.querySelector('.menu205')?.remove();head.insertBefore(menu,exit);
  tabs.hidden=true;menu.setAttribute('aria-expanded','false');
  if(smartView116==='chat'){
   const quick=smartQuick117('chat',items);quick.hidden=true;catalog206(quick,items);
   const show=btn(T('Podpowiedzi|Suggestions|Підказки'),()=>{quick.hidden=!quick.hidden;show.setAttribute('aria-expanded',String(!quick.hidden))});
   show.setAttribute('aria-expanded','false');tabs.append(show,quick)
  }
  tabs.append(btn(T('Rozmiar okna|Window size|Розмір вікна'),()=>{lumiExpand125.click();menu.click()}),
   btn(T('Przywróć pozycję|Reset position|Скинути позицію'),()=>{resetNeo205();menu.click()}),
   btn(T('Zamknij Lumi|Close Lumi|Закрити Lumi'),()=>exit.click()))
 }
 if(engine&&smartView116==='chat')smartChatView117(items);
 else if(engine&&smartView116==='knowledge')smartKnowledge117();
 else if(engine&&smartView116==='memory')smartMemoryView117();
 else if(engine&&smartView116==='scenario')smartScenarioView117();
 else if(smartView116==='settings'){
  note(ui3().smart654===false?'Asystent wyłączony.|Assistant is off.|Асистент вимкнено.':'Asystent aktywny. Włączone kategorie działają automatycznie jako sugestie.|Assistant active. Enabled categories run automatically as suggestions.|Асистент активний. Увімкнені категорії працюють автоматично як підказки.');
  action('Ustawienia Smart|Smart settings|Налаштування Smart',()=>smartSettings661(()=>openSmartCentre116('settings')));
  if(typeof Automation135!=='undefined'){
   const p=smartPersonal117(),row=el('label','field30',T('Banery Lumi|Lumi banners|Банери Lumi')),sel=el('select');sel.id='smartNoticeMode135';
   for(const [v,label] of [['all','Wszystkie sprawy|All items|Усі справи'],['important','Najważniejsze|Most important|Найважливіші'],['inbox','Tylko w centrum Lumi|In Lumi centre only|Лише в центрі Lumi']])sel.add(new Option(T(label),v));
   sel.value=p.noticeMode;sel.onchange=()=>{if(masked||smartBlocked116())return;smartSavePrefs117({...smartPersonal117(),noticeMode:sel.value});smartViewSig116='';refreshSmart654()};row.append(sel);body.append(row);if(ui3().smart654!==false&&p.noticeMode!=='inbox')muteButton217()
  }
  const cfg=ui3().smart661||{off:[],lead:3};for(const k of P.smartKinds661)pair(T(smartLabels661[k]),T(cfg.off.includes(k)||ui3().smart654===false?'Wyłączone|Off|Вимкнено':'Aktywne|Active|Активні'));
  note('Baner dzisiejszej zmiany może się pojawić od 90 minut przed startem, a jutrzejszej od 18:00. Sprawy pozostają w Lumi.|Banners can appear up to 90 minutes before a shift today or from 18:00 for tomorrow. Items stay in Lumi.|Банер на сьогодні може з’явитися за 90 хвилин до зміни, на завтра з 18:00. Справи залишаються в Lumi.');
  note('Powiadomienia systemowe mają osobne ustawienia i zgody. Smart nie potwierdza samodzielnie wypłat ani godzin.|System notifications have separate settings and permissions. Smart never confirms pay or hours on its own.|Системні сповіщення мають окремі налаштування та дозволи. Smart не підтверджує виплати чи години самостійно.');
 }else if(smartView116==='history'){
  note('Historia powiadomień na tym urządzeniu, dla tego miejsca pracy.|Notification history on this device for this workplace.|Історія сповіщень на цьому пристрої для цього місця роботи.');
  const labels={shown:'Wyświetlono|Shown|Показано',dismissed:'Ukryto baner|Banner dismissed|Банер приховано',opened:'Otwarto sprawę|Opened|Відкрито'};
  const rows=smartLog116();if(!rows.length)note('Brak historii.|No history yet.|Історія порожня.');
  for(const r of rows){const k=r.kind==='hours'||r.kind==='pay'?'goal':r.kind==='active'||r.kind==='upcoming'?'shift':r.kind;if(!smartLabels661[k])continue;const line=el('div','smartHistory116');line.append(el('b','',T(smartLabels661[k])),el('small','',T(labels[r.status])+' · '+new Date(r.at).toLocaleString()));body.append(line)}
 }else{
  if(engine)smartHero117(items);
  note(ui3().smart654===false?'Asystent jest wyłączony. Włącz go w Automatyzacjach.|Assistant is off. Enable it in Automation.|Асистент вимкнено. Увімкніть його в Автоматизації.':items.length?'Aktualne sprawy. Rozliczenia wymagają Twojego potwierdzenia.|Current items. Settlements require your confirmation.|Поточні справи. Розрахунки потребують вашого підтвердження.':'Brak spraw do uwagi.|Nothing needs attention.|Немає справ, що потребують уваги.');
  if(typeof Automation135!=='undefined'&&items.length){
   const counts=Automation135.counts(items);
   const next=m.workflow?.next;
   if(next){const scope=smartScope116();body.append(btn(T(m.workflow.actionable?'Najpierw: |First: |Спочатку: ':'Zobacz: |View: |Перегляньте: ')+workflowLabel157(next),()=>smartAction116(next,m.today,scope),'smartNextIssue135','primary'))}
   for(const key of Object.keys(counts))if(counts[key]){group(agendaGroups135[key]+'');for(const x of items.filter(x=>Automation135.group(x)===key)){const row=el('article','smartNotice116');row.dataset.smartGroup=key;row.append(el('span','smartIcon116','✦'),smartContent116(x,m.today,true));body.append(row)}}
  }else for(const x of items){const row=el('article','smartNotice116');row.append(el('span','smartIcon116','✦'),smartContent116(x,m.today,true));body.append(row)}
  noticeHistory127()
 }
 lumiAnchor125()
}
function muteButton217(){
 const key=smartStorage654(),today=day(),muted=smartDismissed654(today);
 const button=btn(T(muted?'Wznów banery Lumi|Resume Lumi banners|Відновити банери Lumi':'Wycisz banery Lumi do końca dnia|Mute Lumi banners for today|Вимкнути банери Lumi до кінця дня'),()=>{
  if(!button.isConnected||!dlg.open||smartBlocked116()||masked||key!==smartStorage654()||day()!==today)return;
  dismissed654=muted?'':key+':'+today;
  try{if(muted)localStorage.removeItem(key);else localStorage.setItem(key,today)}catch{}
  smartViewSig116='';refreshSmart654()
 },'mute217','soft30');
 body.append(button);
 note('Dla wszystkich miejsc pracy tego profilu na tym urządzeniu.|For all workplaces on this device in this profile.|Для всіх місць роботи цього профілю на цьому пристрої.')
}
function popup217(model){
 if(!model)return;
 if(typeof SmartNotice127==='undefined')return model.popup[0];
 const log=smartLog116(),time=Date.now();
 return model.popup.find(x=>!shown199(x,model.today)&&(typeof Automation135==='undefined'||!Automation135.quiet217(x,log,time)))
}
// Synchronize display metadata across open tabs without new storage or polling.
window.addEventListener('storage',e=>{
 if(!e.key||!started||stopped||exiting)return;
 if(e.key===smartStorage654())dismissed654='';
 else if(e.key===smartScope116()){smartLocal116='';smartHideBanner116(true);smartKey654=''}
 else if(e.key===noticeScope127())noticeLocal127='';
 else return;
 smartViewSig116='';refreshSmart654()
});
function shown199(x,today){
 const id=smartEvent116(x,today),log=smartLog116();
 return x.kind==='backup'&&x.stamp?SmartNotice127.backupShown199(log,id,settings.interval,Date.now()):log.some(r=>r.id===id||typeof Automation135!=='undefined'&&Automation135.repeat217(x,today,r))
}
function refreshSmart654(){
 clearTimeout(smartTimer654);clearTimeout(smartPending116);
 if(smartBlocked116()||masked){smartStopTyping118();if(masked||document.body.classList.contains('guarded')){if(smartEngine117())smartClearChat117();
   // A closed work dialog remains mounted. Remove the last conversation or
   // shift preview as well as clearing in-memory chat on lock or privacy mask.
   if(body.querySelector?.('.smartTabs116,#liveReview212')){if(dlg.open)dlg.close();body.replaceChildren()}
  }smartHideBanner116(true);smartKey654='';smart654.replaceChildren();smartCount116.hidden=true;smartCount116.textContent='';smartButton116.setAttribute('aria-label','Fajranto Lumi');if(dlg.open&&dlg.classList.contains('smartCentre116'))dlg.close();return}
 const now=new Date(),m=smartModel654(now,{all:true}),items=m?.suggestions||[];
 smartCount116.hidden=!items.length;smartCount116.textContent=String(items.length);smartButton116.setAttribute('aria-label','Fajranto Lumi'+(items.length?' · '+items.length:''));smartButton116.classList.toggle('smartOff116',ui3().smart654===false);
 drawSmartCentre116(m);
 if(m){
  const start=new Date(now);if(m.nextMinute===1440)start.setHours(24,0,0,0);else start.setHours(Math.floor(m.nextMinute/60),m.nextMinute%60,0,0);
  const delay=start-now;smartTimer654=setTimeout(refreshSmart654,delay>0?delay+100:Math.max(1000,(m.nextMinute-m.minute)*60000))
 }
 if(document.querySelector('dialog[open]')||smartDismissed654(iso(now))||!items.length){smartHideBanner116(true);smartKey654='';return}
 // One banner at a time; additional pending items stay in the centre.
 const x=popup217(m),key=x?smartScope116()+smartEvent116(x,m.today):'';
 if(!key){
  if(!smart654.hidden&&m.popup.some(item=>smartKey654===smartScope116()+smartEvent116(item,m.today)))return;
  smartHideBanner116(true);smartKey654='';return
 }
 if(key===smartKey654)return;
 smartHideBanner116(true);
 if(shown199(x,m.today)){smartHideBanner116(true);smartKey654=key;return}
 smartPending116=setTimeout(()=>{
  if(smartBlocked116()||masked||document.querySelector('dialog[open]'))return;
  const fresh=smartModel654(new Date(),{all:true}),next=popup217(fresh);
  if(!next||smartDismissed654(fresh.today)||key!==smartScope116()+smartEvent116(next,fresh.today))return;
  smartKey654=key;smartShow116(next,fresh.today)
 },320);
}
// Dialog close can reveal a pending banner, without polling or appearing above a modal.
// Ignore the queued close of an earlier screen if the user has reopened the dialog.
dlg.addEventListener('close',()=>{if(dlg.open)return;smartStopTyping118();smartViewSig116='';smartView116='';dlg.classList.remove('smartCentre116','lumiFull125','lumiClosing125');refreshSmart654()});
dlg.addEventListener('cancel',e=>{if(dlg.classList.contains('smartCentre116')){e.preventDefault();closeSmart125()}});
window.addEventListener('resize',()=>{if(dlg.open&&dlg.classList.contains('smartCentre116'))lumiAnchor125()});
document.addEventListener('close',()=>{if(!document.querySelector('dialog[open]'))refreshSmart654()},true);
document.addEventListener('visibilitychange',refreshSmart654);
window.addEventListener('pageshow',refreshSmart654);
const cardNames655=Object.fromEntries(Object.entries({
 commission:'Prowizje netto|Net commissions|Комісії нетто',payday:'Do terminu wypłaty|Until configured payday|До дати виплати',minutes:'Czas pracy|Hours worked|Відпрацьовано',count:'Dni pracy|Workdays|Робочі дні',tips:'Napiwki|Tips|Чайові',
 hourly:'Śr. netto / h|Avg. net / h|Сер. нетто / год',daily:'Śr. netto / dzień|Avg. net / day|Сер. нетто / день',dailyTips:'Śr. dziennie z napiwkami|Avg. day incl. tips|Сер. день з чайовими',
 premium:'Premie netto|Net bonuses|Премії нетто',total:'Łącznie z napiwkami|Total incl. tips|Разом з чайовими',base:'Podstawa netto|Net base|База нетто',
 ot:'Nadgodziny|Overtime|Понаднормові',paid:'Otrzymana wypłata|Pay received|Отримана виплата',forecast:'Prognoza netto|Projected net|Прогноз нетто',goal:'Cel finansowy|Pay goal|Фінансова ціль',l4days:'Dni L4|Sick days|Дні лікарняних',l4net:'L4 netto|Sick leave net|Лікарняні нетто',leaveDays:'Dni urlopu|Leave dates|Дні відпустки',leaveNet:'Urlop netto|Leave net|Відпустка нетто',balance:'Saldo wypłaty|Pay balance|Залишок виплати',due:'Do wypłaty|Expected transfer|Очікуваний переказ',workNet:'Netto bez L4 i dodatku urlopowego|Net excl. sick and extra leave pay|Нетто без лікарняних та доплати відпустки'
}).map(([k,v])=>[k,T(v)]));
// Review only; a suggestion becomes part of payroll after explicit save.
let proposalsSource122,proposalsCache122,pendingMonths122;
function vacationProposals120(k=M()){
 if(typeof Leave120==='undefined')return [];
 if(proposalsSource122!==state){proposalsSource122=state;proposalsCache122=new Map();pendingMonths122=typeof Leave122!=='undefined'?Leave122.pendingMonths(work(),state.look.marks32):[]}
 if(!proposalsCache122.has(k)){const args={w:work(),rows:state.rows,marks:state.look.marks32,k,rate:state.rate,term:P.term,driver:state.look.driver15};proposalsCache122.set(k,typeof Leave122!=='undefined'?Leave122.propose(args):Leave120.propose(args))}return proposalsCache122.get(k)
}
function leavePendingMonths122(){if(typeof Leave122==='undefined')return [];if(proposalsSource122!==state){proposalsSource122=state;proposalsCache122=new Map();pendingMonths122=Leave122.pendingMonths(work(),state.look.marks32)}return pendingMonths122}
let leaveNoticeSource122,leaveNoticeMonth122,leaveNoticeValue122;
function leaveNotice122(k){if(leaveNoticeSource122===state&&leaveNoticeMonth122===k)return leaveNoticeValue122;leaveNoticeSource122=state;leaveNoticeMonth122=k;leaveNoticeValue122=null;const dates=Object.keys(state.look.marks32||{}).filter(d=>state.look.marks32[d]===2),keys=[...new Set(dates.map(d=>d.slice(0,7)))].filter(m=>m<=k).sort().reverse().slice(0,12);for(const m of keys){const z=summary(m);if(z.vacation?.blocked||vacationProposals120(m).some(it=>it.review)){leaveNoticeValue122={kind:'leave',issue:'deduction',focus:m+'-01',settle:true};break}if(m<k){const c=Leave122.compare(z);if(c&&!c.pending&&Math.abs(c.difference)>=100){leaveNoticeValue122={kind:'leave',issue:'difference',focus:m+'-01',settle:true};break}}}return leaveNoticeValue122}
function leaveBasis122(k=M()){
 screen('absence',vacationReview120);h.textContent=T('Dane rozliczeń urlopowych|Leave calculation data|Дані розрахунку відпустки');const w=work(),cfg=Leave122.cfg(w),m=Leave122.month(w,k),t=P.term(w,k+'-01');
 const month=field('leaveBasisMonth122','Miesiąc danych|Data month|Місяць даних',k,'month');month.onchange=()=>{if(Leave122.monthOK(month.value))leaveBasis122(month.value)};
 note('Wymiar godzin na miesiąc pochodzi z grafiku normatywnego lub kadr — nie z liczby zapisanych zmian. Godziny zastępcze stosuj tylko do dni bez grafiku i sprawdź każdy podgląd.|Monthly working hours come from the official work schedule or HR, not the number of logged shifts. Fallback hours apply only to dates without a plan; review each preview.|Місячна норма годин — з офіційного графіка або кадрів, а не кількості записаних змін. Запасні години лише для днів без графіка; перевірте кожен попередній розрахунок.');
 const norm=field('leaveNorm122','Wymiar godzin miesiąca (potwierdzony)|Confirmed monthly working hours|Підтверджена місячна норма годин',m.norm?m.norm/60:'','number');norm.min='0';norm.max='744';norm.step='any';
 if(typeof WorkEngine123!=='undefined'&&(!t||t.contract==='job')){const value=WorkEngine123.nominal(k,typeof WorkEngine124!=='undefined'?WorkEngine124.active(WorkEngine123.config(w),w,k+'-01'):WorkEngine123.config(w));if(value>0)action('Podpowiedz wymiar kalendarzowy (szacunek)|Suggest calendar norm (estimate)|Запропонувати календарну норму (оцінка)',()=>{norm.value=value/60},'suggestEngineNorm123','soft30')}
 const scheduled=[...Leave120.schedule(w)].filter(([d])=>d.startsWith(k));if(scheduled.length&&!scheduled.some(([,v])=>v.ambiguous)){const total=scheduled.reduce((a,[,v])=>a+v.minutes,0);if(total>0&&total<=44640)action('Podpowiedz sumę grafiku (sprawdź pełny wymiar)|Suggest schedule total (check full norm)|Запропонувати суму графіка (перевірте повну норму)',()=>{norm.value=total/60},'suggestNorm122','soft30')}
 const fallback=field('leaveFallback122','Jednakowe godziny dnia bez grafiku (opcjonalnie)|Same hours on dates without a plan (optional)|Однакові години дня без графіка (необов’язково)',m.fallback?m.fallback/60:'','number');fallback.min='0';fallback.max='24';fallback.step='any';
 const allow=toggle(T('Inne potrącenia nie dotyczą tych urlopów|Other deductions do not cover these leave dates|Інші утримання не стосуються цих відпусток'),Leave122.otherAllowed(w,k),()=>{},'leaveAllowOther122');
 action('Zapisz wymiar i godziny zastępcze|Save monthly and fallback hours|Зберегти норму й запасні години',()=>{const v={...m,norm:Math.round(Number(norm.value)*60),fallback:Math.round(Number(fallback.value)*60),allowOther:allow.checked,otherSignature:Leave122.otherSignature(w,k)};check(Leave122.validMonth(v));if(!confirm(T('Potwierdzasz wymiar i godziny bez grafiku dla tego miesiąca? Nie zmieni to zapisanych rozliczeń.|Confirm monthly norm and fallback hours for this month? Existing settlements will not change.|Підтвердити норму й години без графіка? Збережені розрахунки не зміняться.')))return;persist({...w,leave122:{months:{...cfg.months,[k]:v}}})},'saveNorm122','soft30');
 group('Kwalifikowane składniki wypłacone|Eligible paid components|Виплачені відповідні складові');
 note('Przy godzinówce/dniówce/zleceniach wpisz tylko kwalifikowane zmienne wynagrodzenie za pracę. Przy stałej pensji lub podstawie z prowizją wpisz WYŁĄCZNIE wypłacone składniki zmienne, bez stałej pensji. Nie wliczaj napiwków, świadczeń ani niekwalifikowanych nagród. Przejrzyj dane z kadr; zapis w aplikacji nie dowodzi wypłaty.|For hourly/day/piece work enter eligible variable work pay. With a fixed salary or base plus commission enter ONLY paid variable components, not fixed salary. Exclude tips, benefits and ineligible awards. Check HR data; an app entry is not proof of payment.|Для погодинної/денної/відрядної праці введіть відповідні змінні виплати. Для окладу чи ставки з комісією — ЛИШЕ виплачені змінні складові без окладу. Без чайових, допомог і невідповідних премій. Перевірте дані кадрів.');
 const amount=field('leaveQualified122','Kwalifikowane wypłacone składniki (zł)|Eligible paid components (PLN)|Виплачені відповідні складові (зл)',m.basis?m.basis.amount/100:'','number');amount.min='0';amount.step='0.01';
 const hours=field('leaveWorkedBasis122','Faktyczne przepracowane godziny|Actual hours worked|Фактично відпрацьовані години',m.basis?m.basis.minutes/60:'','number');hours.min='0';hours.step='any';
 const gross=field('leaveBasisGross122','Kwota podstawy|Basis amount|Сума бази',String(m.basis?.gross??!!t?.gross),{true:T('Brutto|Gross|Брутто'),false:T('Netto — szacunek|Net — estimate|Нетто — оцінка')});
 const mode=field('leaveBasisMode122','Model wynagrodzenia|Pay model|Модель оплати',m.basis?.mode||t?.mode||'hour',modes);
 const candidate=Leave122.candidate(summary(k),t);if(candidate)action('Wczytaj zapisane składniki i godziny do sprawdzenia|Load logged components and hours for review|Завантажити записані складові й години для перевірки',()=>{if(m.basis&&!confirm(T('Zastąpić pola podglądem zapisanych wpisów? Zapisana podstawa pozostanie do momentu potwierdzenia.|Replace fields with logged preview? Saved basis remains until confirmed.|Замінити поля попередніми даними? Збережена база не зміниться до підтвердження.')))return;amount.value=(candidate.amount/100).toFixed(2);hours.value=candidate.minutes/60;gross.value=String(candidate.gross);mode.value=candidate.mode},'prefillLeave122','soft30');
 action('Potwierdź i zapisz podstawę miesięczną|Confirm and save monthly basis|Підтвердити й зберегти місячну базу',()=>{const v={...m,basis:{amount:Math.round(Number(amount.value)*100),minutes:Math.round(Number(hours.value)*60),gross:gross.value==='true',mode:mode.value}};check(amount.value!==''&&hours.value!==''&&Leave122.validMonth(v));if(!confirm(T('Potwierdzasz kwalifikowane, wypłacone składniki i kompletne faktyczne godziny oraz ich porównywalność z obecnymi warunkami? Propozycje pozostaną szacunkowe.|Confirm eligible paid components, complete actual hours and comparability with current terms? Suggestions remain estimates.|Підтверджуєте відповідні виплачені складові, повні фактичні години і порівнянність з поточними умовами? Пропозиції залишаться оцінками.')))return;persist({...w,leave122:{months:{...cfg.months,[k]:v}}})},'saveBasis122');
 if(m.basis)action('Usuń podstawę miesiąca|Remove monthly basis|Видалити місячну базу',()=>{if(!confirm(T('Usunąć podstawę? Zapisane kwoty urlopowe pozostają bez zmian.|Remove basis? Recorded leave amounts remain unchanged.|Видалити базу? Збережені суми не зміняться.')))return;const v={...m};delete v.basis;persist({...w,leave122:{months:{...cfg.months,[k]:v}}})},'removeBasis122','danger30');
}
function leaveFormat122(e){const a=e.kind==='included'?T('Wliczone w pensję|Included in salary|Включено в оклад'):e.kind==='unpaid'?T('Niepłatny|Unpaid|Неоплачувана'):(e.estimated?'≈ ':'')+money(e.amount)+' '+(e.kind==='gross'?T('brutto|gross|брутто'):T('netto|net|нетто'));return a+(e.deduction?' · −'+money(e.deduction.amount)+' '+(e.deduction.gross?T('brutto|gross|брутто'):T('netto|net|нетто')):'')}
function leaveBasisHistory122(k=M()){
 screen('absence',vacationReview120);h.textContent=T('Podgląd podstaw z historii|Historical basis preview|Перегляд історичної бази');const w=work(),cfg=Leave122.cfg(w),keys=Leave122.basisMonths(w,state.look.marks32,k),ready=[];note('Podgląd obejmuje zapisane godziny i składniki płacowe, nie potwierdza ich faktycznej wypłaty ani kwalifikacji. Zaznacz wyłącznie miesiące, w których wszystkie kwoty i godziny są kompletne i prawidłowe; pozostałe popraw indywidualnie.|Preview includes logged hours and pay components, not proof of actual payment or eligibility. Select only complete and correct months; correct the rest individually.|Перегляд містить записані години й виплати, але не доводить їх виплату чи відповідність. Оберіть лише повні правильні місяці; решту виправте окремо.');
 for(const m of keys.slice(-24)){const old=Leave122.month(w,m),t=P.term(w,m+'-01'),b=Leave122.candidate(summary(m),t);pair(monthLabel(m),old.basis?T('Potwierdzona podstawa|Confirmed basis|Підтверджена база'):b?money(b.amount)+' '+(b.gross?T('brutto|gross|брутто'):T('netto|net|нетто'))+' · '+duration(b.minutes):T('Brak pewnych danych|No reliable data|Немає достовірних даних'));if(!old.basis&&b){const cb=toggle(T('Kompletne i kwalifikowane wypłaty oraz godziny|Complete eligible paid amounts and hours|Повні відповідні виплачені суми й години'),false,()=>{});ready.push({m,b,cb})}bullet('rules',T('Sprawdź lub popraw miesiąc|Review or correct month|Переглянути чи виправити місяць'),()=>leaveBasis122(m))}
 if(keys.length>24)note('Dalsze miesiące można wprowadzić ręcznie.|More months can be entered manually.|Інші місяці можна ввести вручну.');if(!keys.length)note('Brak oczekujących okresów wymagających podstawy.|No pending periods needing a basis.|Немає нерозрахованих періодів, що потребують бази.');
 if(ready.length)action('Zapisz potwierdzone podstawy|Save confirmed bases|Зберегти підтверджені бази',()=>{const months={...cfg.months},chosen=ready.filter(x=>x.cb.checked);check(chosen.length);if(!confirm(T('Potwierdzasz kwalifikowane wypłaty, faktyczne godziny i porównywalność z obecnymi warunkami? Zapisane podstawy nie zostaną nadpisane.|Confirm eligibility, paid amounts, actual hours and comparability with current terms? Saved bases will not be overwritten.|Підтверджуєте відповідність виплат, фактичні години і порівнянність з поточними умовами? Збережені бази не перезапишуться.')))return;for(const {m,b} of chosen){check(!months[m]?.basis);months[m]={...Leave122.month(w,m),basis:b}}persist({...w,leave122:{months}})},'saveHistoryBases122');
}
function leaveBatch122(offset=0){
 offset=Number.isInteger(offset)&&offset>=0?offset:0;
 screen('absence',vacationReview120);h.textContent=T('Zaległe rozliczenia urlopowe|Pending leave settlements|Невиконані розрахунки');const w=work(),cfg=Leave120.config(w),keys=leavePendingMonths122(),ready=[],max=24;note('Wybierz propozycje z kolejnych stron (do 24 miesięcy). Zapisane kwoty nie są zmieniane.|Select proposals from pages of up to 24 months. Saved amounts are not changed.|Оберіть пропозиції зі сторінок до 24 місяців. Збережені суми не змінюються.');
 for(const k of keys.slice(offset,offset+max)){const items=vacationProposals120(k),entries=items.filter(x=>x.entry&&!x.saved);const pending=items.filter(x=>!x.saved).length;const totals=entries.reduce((a,{entry:e})=>{if(e.kind==='gross')a.gross+=e.amount;if(e.kind==='net')a.net+=e.amount;if(e.deduction)a[e.deduction.gross?'dg':'dn']+=e.deduction.amount;return a},{net:0,gross:0,dn:0,dg:0});
  pair(monthLabel(k),entries.length+' / '+pending+' '+T('gotowych|ready|готових'));if(entries.length){pair(T('Propozycje netto / brutto|Net / gross proposals|Пропозиції нетто / брутто'),money(totals.net)+' / '+money(totals.gross));if(totals.dn||totals.dg)pair(T('Potrącenia netto / brutto|Net / gross reductions|Утримання нетто / брутто'),money(totals.dn)+' / '+money(totals.dg));const cb=toggle(T('Wybierz propozycje tego miesiąca|Select proposals for this month|Обрати пропозиції місяця'),cfg.policy==='auto',()=>{});ready.push({cb,entries})}
  bullet('absence',T('Sprawdź dni i dane|Review dates and data|Переглянути дні й дані'),()=>{selected=k+'-01';render();vacationReview120()})
 }
 if(offset>0)action('Poprzednie miesiące|Previous months|Попередні місяці',()=>leaveBatch122(Math.max(0,offset-max)),'prevLeaveBatch122','soft30');if(keys.length>offset+max)action('Następne miesiące|Next months|Наступні місяці',()=>leaveBatch122(offset+max),'nextLeaveBatch122','soft30');if(!keys.length)note('Nie ma nierozliczonych oznaczeń.|No pending marks.|Немає нерозрахованих позначок.');
 if(ready.length)action('Zatwierdź wybrane miesiące|Confirm selected months|Підтвердити вибрані місяці',()=>{const entries={...cfg.entries},chosen=ready.filter(x=>x.cb.checked).flatMap(x=>x.entries);check(chosen.length);if(!confirm(T('Zapisujesz wybrane propozycje (kwoty i potrącenia). Czy sprawdzono ich podstawy i wcześniejsze wpisy?|Save selected amounts and reductions. Have you checked bases and earlier entries?|Зберегти вибрані суми й утримання. Перевірили бази й попередні записи?')))return;for(const it of chosen){check(state.look.marks32?.[it.day]===2&&!entries[it.day]);entries[it.day]=it.entry}persist({...w,leave120:{...cfg,entries}})},'saveLeaveBatch122');
}
function vacationReview120(parent=null){
 guard(()=>{
  screen('absence',typeof parent==='function'?parent:null);h.textContent=T('Rozliczenie urlopu|Leave settlement|Розрахунок відпустки');
  const k=M(),w=work(),cfg=Leave120.config(w),items=vacationProposals120(k),z=summary(k),v=z.vacation;
  note('Kwoty są propozycjami do zatwierdzenia. Netto i historia wpisów to szacunek, nie pasek płac. Pensja stała nie jest doliczana drugi raz.|Amounts are proposals for confirmation. Net and logged history are estimates, not payslips. Fixed salary is not added twice.|Суми є пропозиціями до підтвердження. Нетто та історія записів — оцінка, а не розрахунковий лист. Оклад не додається двічі.');
  pair(monthLabel(k),T('Urlop · |Leave · |Відпустка · ')+(v?.days||0));pair(T('Zapisana dodatkowa kwota netto|Recorded additional net|Записана додаткова сума нетто'),money(v?.net||0));
  if(typeof Leave122!=='undefined'){if(v?.appliedNet||v?.appliedGross)pair(T('Potrącenia urlopu netto / brutto|Leave reductions net / gross|Утримання відпустки нетто / брутто'),money(v.appliedNet)+' / '+money(v.appliedGross));if(v?.blocked)note('Sprawdź nakładające się potrącenia lub zmianę podstawy. Część potrącenia może nie być zastosowana.|Review overlapping reductions or changes in basis. Some reduction may not apply.|Перевірте накладення утримань або зміну бази. Частину утримання може не бути застосовано.');const cmp=Leave122.compare(z);if(cmp){pair(T('Oczekiwany przelew (bez napiwków)|Expected transfer (excl. tips)|Очікуваний переказ (без чайових)'),money(cmp.expected));pair(T('Zapisana otrzymana wypłata|Recorded transfer|Записана виплата'),money(cmp.received));pair(T('Różnica (nie jest dowodem niedopłaty)|Difference (not proof of underpayment)|Різниця (не доказ недоплати)'),money(cmp.difference));if(cmp.pending)note('Porównanie niepełne — są nierozliczone wpisy.|Comparison incomplete — pending entries.|Порівняння неповне — є нерозраховані записи.')}bullet('rules',T('Podstawy, wymiar i godziny zastępcze|Bases, monthly norm and fallback hours|База, норма й запасні години'),()=>leaveBasis122(k));if(Leave122.basisMonths(w,state.look.marks32,k).length)bullet('rules',T('Przygotuj podstawy z historii|Prepare bases from history|Підготувати бази з історії'),()=>leaveBasisHistory122(k));const keys=leavePendingMonths122();if(keys.length)bullet('absence',T('Rozlicz starsze i pozostałe miesiące|Review older and other months|Розрахувати старі й інші місяці'),leaveBatch122,keys.length+' '+T('miesięcy|months|місяців'));}
  if(z.absence172?.overlap||z.absence172?.mixedDeduction||z.absence172?.autoConflict)note('Sprawdź wspólne rozliczenie L4 i urlopu w Finansach Pro; zapisane dane nie są usuwane.|Review combined sick and leave settlement in Finance Pro; saved data is not deleted.|Перевірте спільний розрахунок лікарняних і відпустки у Фінансах Pro; записи не видаляються.');
  const policy=field('leavePolicy120','Tryb propozycji|Suggestion mode|Режим пропозицій',cfg.policy,{auto:T('Auto — podgląd|Auto — preview|Авто — попередній перегляд'),ask:T('Zapytaj|Ask|Запитати'),off:T('Wyłącz|Off|Вимкнути')});
  const months=field('leaveMonths120','Historia (miesiące)|History (months)|Історія (місяці)',cfg.months,{3:'3',12:'12'});
  action('Zapisz ustawienia|Save settings|Зберегти налаштування',()=>{if(+months.value===12&&!confirm(T('12 miesięcy stosuj przy znaczących wahaniach i po sprawdzeniu podstawy. Kontynuować?|Use 12 months for significant fluctuations after checking the basis. Continue?|12 місяців використовуйте при значних коливаннях після перевірки бази. Продовжити?')))return;persist({...w,leave120:{...cfg,policy:policy.value,months:+months.value}})},'saveLeavePolicy120','soft30');
  const labels={saved:'Zapisane|Recorded|Записано',collision:'Kolizja z pracą|Overlaps work|Перетин із роботою',schedule:'Brak pewnych godzin grafiku|Missing reliable schedule hours|Немає достовірних годин графіка',contract:'Sprawdź umowę|Check contract|Перевірте договір',basis:'Brak pewnej podstawy|Missing reliable basis|Немає достовірної бази',off:'Automatyzacja wyłączona|Automation off|Автоматизацію вимкнено',fixed:'Wliczone w pensję|Included in salary|Включено в оклад',history:'Historia (szacunek)|History (estimate)|Історія (оцінка)',rate:'Stawka (szacunek)|Rate (estimate)|Ставка (оцінка)',missing:'Do sprawdzenia|Review required|Потрібна перевірка',type:'Indywidualne rozliczenie rodzaju urlopu|Individual settlement for leave type|Індивідуальний розрахунок виду',unpaid:'Niepłatny (bez dopłaty)|Unpaid (no addition)|Неоплачувана (без доплати)',qualified:'Potwierdzona podstawa (szacunek)|Confirmed basis (estimate)|Підтверджена база (оцінка)',qualifiedMissing:'Brak kwalifikowanej podstawy|Missing eligible basis|Бракує відповідної бази',force:'Siła wyższa (szacunek)|Force majeure (estimate)|Форс-мажор (оцінка)',deduction:'Potrącenie pensji (szacunek)|Salary reduction (estimate)|Утримання окладу (оцінка)',norm:'Potwierdź miesięczny wymiar godzin|Confirm monthly working hours|Підтвердьте місячну норму годин',deductionConflict:'Sprawdź inne potrącenia lub zmianę stawki|Review other reductions or rate changes|Перевірте інші утримання або зміни ставки'};
  const format=leaveFormat122;
  const ready=[];for(const it of items){
   const e=it.saved||it.entry;const title=dateLabel(it.day)+' · '+(typeof Leave121!=='undefined'?leaveName121(Leave121.meta(w,it.day).type)+' · ':'')+(e?duration(e.minutes):it.minutes?duration(it.minutes):T('brak godzin|no hours|немає годин'));
   if(it.entry){const cb=el('input');cb.type='checkbox';cb.checked=cfg.policy==='auto';const row=el('label','check30',title+' · '+format(it.entry)+' · '+T(labels[it.reason])+(it.fallback?' · '+T('godziny zastępcze|fallback hours|запасні години'):''));row.append(cb);body.append(row);ready.push({it,cb})}
   else pair(title,it.saved?format(it.saved)+(it.review?' · '+T('Sprawdź potrącenie pensji|Review salary reduction|Перевірте утримання окладу'):''):T(labels[it.reason]));
   if(it.reason!=='collision')bullet('absence',it.saved?T('Edytuj rozliczenie|Edit settlement|Редагувати розрахунок'):T('Rozlicz ręcznie|Settle manually|Розрахувати вручну'),()=>manualVacation120(it))
  }
  if(!items.length)note('Brak oznaczonych urlopów w tym miesiącu.|No marked leave this month.|Немає позначених відпусток за місяць.');
  if(ready.length)action('Zatwierdź wybrane propozycje|Confirm selected proposals|Підтвердити обрані пропозиції',()=>{
   const entries={...cfg.entries},chosen=ready.filter(x=>x.cb.checked);check(chosen.length);if(!confirm(T('Zapisać wybrane szacunki lub rozliczenia w wynagrodzeniu? Możesz je zmienić później.|Save selected estimates or settlements in pay? You can edit them later.|Зберегти вибрані оцінки чи розрахунки в зарплаті? Можна змінити пізніше.')))return;
   for(const {it} of chosen){check(state.look.marks32?.[it.day]===2&&!entries[it.day]);entries[it.day]=it.entry}persist({...w,leave120:{...cfg,entries}})
  },'confirmLeave120');
 })
}
function manualVacation120(it){
 screen('absence',vacationReview120);h.textContent=dateLabel(it.day);
 const w=work(),cfg=Leave120.config(w),e=it.saved||it.entry,t=P.term(w,it.day),type=typeof Leave121!=='undefined'?Leave121.meta(w,it.day).type:'annual',paidType=!['care','unpaid'].includes(type);
 if(type!=='annual'&&type!=='demand')note('Ten rodzaj rozlicz zgodnie z rzeczywistymi warunkami. Przy pensji stałej potrącenie możesz zapisać tutaj lub we wpisach finansowych — nigdy w obu miejscach.|Settle this type according to actual conditions. For fixed salary, record a reduction here or in financial entries, never both.|Розрахуйте за фактичними умовами. Утримання окладу введіть тут або у фінансових записах, не в обох місцях.');
 const hours=field('leaveHours120','Godziny urlopu|Leave hours|Години відпустки',(e?.minutes||it.minutes||0)/60,'number');hours.min='0.016';hours.max='24';hours.step='any';
 const mode=field('leaveKind120','Rozliczenie|Settlement|Розрахунок',e?.kind||(paidType?'net':'unpaid'),{...(paidType?{net:T('Dodatkowa kwota netto|Additional net amount|Додаткова сума нетто'),...(t?.gross&&t.contract==='job'?{gross:T('Dodatkowa kwota brutto (szacunek netto)|Additional gross (net estimate)|Додаткова сума брутто (оцінка нетто)')}:{}),included:T('Wliczone w pensję|Included in salary|Включено в оклад')}:{}),unpaid:T('Niepłatny|Unpaid|Неоплачувана')});
 const amount=field('leaveAmount120','Kwota dodatkowa za ten dzień|Additional amount for this day|Додаткова сума за цей день',(e?.amount||0)/100,'number');amount.min='0';amount.step='0.01';
 const fixed=['fixed','sales'].includes(t?.mode),deduction=(fixed&&['force','unpaid','care','other'].includes(type)||e?.deduction)?field('leaveDeduct122','Potrącenie pensji za dzień (w jednostce pensji, zł)|Daily salary reduction (salary unit, PLN)|Денне утримання окладу (одиниця окладу, зл)',e?.deduction?.amount?e.deduction.amount/100:'','number'):null;if(deduction){deduction.min='0';deduction.step='0.01'}
 let basisEstimate=false;
 const sync=()=>{amount.disabled=['included','unpaid'].includes(mode.value);basisEstimate=false};mode.onchange=sync;amount.oninput=()=>basisEstimate=false;hours.oninput=()=>basisEstimate=false;sync();
 const basis=field('leaveBasis120','Opcjonalnie: suma kwalifikujących się wypłaconych składników (zł)|Optional: eligible paid components total (PLN)|Необов’язково: сума відповідних виплачених складових (зл)','','cash');
 const basisHours=field('leaveBasisHours120','Faktyczne godziny w okresie podstawy|Actual hours in basis period|Фактичні години за період бази','','cash');
 action('Oblicz kwotę z podstawy|Calculate from basis|Розрахувати із бази',()=>{
  const n=Number(hours.value.replace(',','.')),b=Number(basis.value.replace(',','.')),bh=Number(basisHours.value.replace(',','.'));
  check(!amount.disabled&&n>0&&n<=24&&b>0&&bh>0&&Number.isFinite(b*n/bh)&&b*n/bh<=999999.99);
  if(!confirm(T('Potwierdź, że suma i godziny dotyczą właściwego okresu i kwalifikujących się wypłaconych składników. Netto pozostaje szacunkiem.|Confirm that amount and hours refer to the correct period and eligible paid components. Net remains an estimate.|Підтвердьте, що сума і години стосуються правильного періоду та відповідних виплачених складових. Нетто залишається оцінкою.')))return;
  amount.value=(Math.round(b*n/bh*100)/100).toFixed(2);basisEstimate=true
 },'calcLeaveBasis120','soft30');
 note('Wpisz tylko kwotę, której nie uwzględniono już w pensji, premiach ani innych rozliczeniach. Zachowujemy osobno godziny urlopu i rzeczywistą pracę.|Enter only an amount not already included in salary, bonuses or other settlements. Leave hours and logged work stay separate.|Введіть лише суму, яку ще не включено в оклад, премії чи інші розрахунки. Години відпустки та фактична робота окремо.');
 action('Zapisz rozliczenie|Save settlement|Зберегти розрахунок',()=>{
  const entry={minutes:Math.round(Number(hours.value.replace(',','.'))*60),amount:amount.disabled?0:Math.round(Number(amount.value.replace(',','.'))*100),kind:mode.value,estimated:mode.value==='gross'||basisEstimate||!!(e?.estimated&&e.kind===mode.value&&e.minutes===Math.round(Number(hours.value.replace(',','.'))*60)&&e.amount===Math.round(Number(amount.value.replace(',','.'))*100)),source:basisEstimate?'history':e?.estimated&&e.kind===mode.value&&e.minutes===Math.round(Number(hours.value.replace(',','.'))*60)&&e.amount===Math.round(Number(amount.value.replace(',','.'))*100)?e.source:mode.value==='included'?'fixed':mode.value==='unpaid'?'unpaid':'manual'};
  const explicitMinutes=typeof Leave121!=='undefined'?Leave121.meta(w,it.day).minutes:0;if(explicitMinutes&&entry.minutes!==explicitMinutes)return alert(T('Godziny muszą odpowiadać potwierdzonym godzinom nieobecności. Zmień je najpierw w oznaczeniu urlopu.|Hours must match the confirmed leave hours. Change them in the leave mark first.|Години мають збігатися з підтвердженими годинами відсутності. Змініть їх спочатку в позначці відпустки.'));
  check(paidType||mode.value==='unpaid');if(deduction){const n=Math.round(Number(deduction.value)*100);check(Number.isSafeInteger(n)&&n>=0&&n<=999999999);if(n){check(fixed&&!!t);entry.deduction=e?.deduction?.amount===n&&e.deduction.gross===t.gross?e.deduction:{amount:n,gross:!!t.gross};entry.estimated||=!!t.gross;if(!confirm(T('Potwierdzasz potrącenie i brak jego duplikatu we wpisach finansowych?|Confirm reduction and no duplicate in financial entries?|Підтверджуєте утримання і відсутність дубля у фінансових записах?')))return}else if((!paidType||type==='force'||e?.deduction)&&!confirm(T('Brak potrącenia w tym zapisie. Czy uwzględniono je osobno lub nie jest wymagane?|No reduction in this record. Is it separately included or not required?|У цьому записі немає утримання. Його враховано окремо чи не потрібно?')))return;}
  check((amount.disabled||amount.value.trim()!=='')&&hours.value.trim()!==''&&Leave120.validEntry(entry)&&state.look.marks32?.[it.day]===2&&!(typeof Leave121!=='undefined'&&Leave121.rowConflict?Leave121.rowConflict(w,it.day,state.rows):state.rows.some(r=>parts(r).some(p=>p.d===it.day))));
  if(!confirm(T('Potwierdzasz godziny i rozliczenie urlopu za ten dzień?|Confirm leave hours and settlement for this day?|Підтвердити години та розрахунок відпустки за цей день?')))return;
  persist({...w,leave120:{...cfg,entries:{...cfg.entries,[it.day]:entry}}})
 },'saveLeave120');
 if(it.saved)action('Usuń rozliczenie (zachowaj urlop)|Remove settlement (keep leave)|Видалити розрахунок (зберегти відпустку)',()=>{if(!confirm(T('Usunąć kwotę rozliczenia? Oznaczenie urlopu pozostanie.|Remove the settlement amount? Leave mark will remain.|Видалити суму розрахунку? Позначка відпустки залишиться.')))return;const entries={...cfg.entries};delete entries[it.day];persist({...w,leave120:{...cfg,entries}})},'removeLeave120','danger30')
}
function payModel655(u=ui3(),w=work(),override166=null){
 const c=P.cardConfig655(w,u),z=summary(),k=M(),t=P.term(w,k+'-01'),fixed=!!z.fixed||['fixed','sales'].includes(t?.mode);
 const tipped=!!(z.tips||w.delivery50?.on),days=z.days.size,goal=u.on.includes('goals')?state.look.goals?.[k]?.pay:0;
 const vacation=z.vacation||null,leaveDays=vacation?.days||z.vacation119||0,leavePay=vacation?.net||0,workNet=z.net-(z.l4?.net||0)-leavePay;
 const workEst=z.workEstimated120??z.estimated,fmt=(n,est)=> (est&&!masked?'≈ ':'')+money(n),amt=n=>fmt(n,z.estimated),workAmt=n=>fmt(n,workEst);
 const ratio=(n,d)=>d?workAmt(Math.round(n/d)):'—';
 const sickDays=Math.max(z.l4?.days||0,Object.entries(state.look.marks32||{}).filter(([d,v])=>d.startsWith(k)&&v===3).length);
 const sickPending=sickDays>(z.l4?.days||0)||!!(z.l4?.pending||z.l4?.blocked);
 const autoL4=sickDays&&sickPending&&!masked&&typeof window!=='undefined'?window.L4105?.proposals115?.(k):null;
 const projectedL4=autoL4?.items?.some(i=>i.entry)?autoL4.net:null;
 const sickNet=()=>!sickDays?'—':sickPending&&!z.l4?.net?(projectedL4!==null?'≈ '+money(projectedL4)+' · '+T('do zatwierdzenia|to confirm|до підтвердження'):T('Do rozliczenia|Pending settlement|До розрахунку')):fmt(z.l4?.net||0,z.l4?.estimated)+(projectedL4!==null?' + ≈ '+money(projectedL4)+' · '+T('do zatwierdzenia|to confirm|до підтвердження'):sickPending?' · '+T('częściowo|partial|частково'):'');
 const leavePreview122=vacation?.pending&&!masked&&typeof Leave122!=='undefined'&&typeof vacationProposals120==='function'?vacationProposals120(k).filter(x=>x.entry).map(x=>x.entry):[];
 const leaveSuggestedDeduct122=leavePreview122.reduce((a,e)=>{if(e.deduction)a[e.deduction.gross?'gross':'net']+=e.deduction.amount;return a},{net:0,gross:0});
 const leaveSuggestedNet122=leavePreview122.reduce((n,e)=>n+(e.kind==='net'?e.amount:0),0),leaveSuggestedGross122=leavePreview122.reduce((n,e)=>n+(e.kind==='gross'?e.amount:0),0);
 const leaveNet=()=>!leaveDays?'—':(vacation?.net?fmt(leavePay,vacation.estimated||vacation.gross>0):vacation?.included?T('Wliczone w pensję|Included in salary|Включено в оклад'):vacation?.unpaid?T('Niepłatny|Unpaid|Неоплачувана'):(leaveSuggestedNet122||leaveSuggestedGross122?'≈ '+(leaveSuggestedNet122?money(leaveSuggestedNet122)+' '+T('netto|net|нетто'):'')+(leaveSuggestedNet122&&leaveSuggestedGross122?' + ':'')+(leaveSuggestedGross122?money(leaveSuggestedGross122)+' '+T('brutto|gross|брутто'):'')+' · '+T('do zatwierdzenia|to confirm|до підтвердження'):T('Do rozliczenia|Pending settlement|До розрахунку')))+(vacation?.pending&&(vacation.net||vacation.included||vacation.unpaid)?' · '+T('częściowo|partial|частково'):'');
 const current=day().slice(0,7),hasForecast=w.plans.some(p=>p.day.startsWith(k))&&!w.hidden.includes('plan'),payday=k===current&&u.on.includes('payday')?P.nextPay168(w,day(),u.day,31):null;
 const financial=z.financial166??!!(z.net||z.fixed||z.tips||z.items.length||t?.rate);
 const adapt=P.adaptiveCard166(c,{financial,gross:z.workGross166,closed:k<current,fixed,tipped,goal,commission:z.commission,premium:z.premium,ot:z.ot,forecast:hasForecast,paid:z.paid,payday});
 const mode=override166||adapt.mode,keys=adapt.keys;
 const modes=['net',...(z.workGross166!=null?['gross','both']:[]),...(hasForecast?['forecast']:[]),...(z.tips?['total']:[]),...(financial?['paid','balance']:[]),'time'];
 const headlineLabels={net:fixed?'Pensja · netto|Salary · net|Оклад · нетто':'Wynagrodzenie z pracy · netto|Work earnings · net|Заробіток за роботу · нетто',gross:'Wynagrodzenie z pracy · brutto|Work earnings · gross|Заробіток за роботу · брутто',both:'Netto · brutto: |Net · gross: |Нетто · брутто: ',forecast:'Prognoza miesiąca · netto|Monthly forecast · net|Прогноз місяця · нетто',total:z.tips?'Łącznie netto z napiwkami|Total net incl. tips|Разом нетто з чайовими':'Łącznie · netto|Total · net|Разом · нетто',paid:'Zapisana wypłata|Recorded pay received|Записана виплата',balance:'Saldo wg zapisów|Balance per records|Залишок за записами',time:'Czas pracy|Hours worked|Відпрацьовано'};
 let title=T(headlineLabels[mode]),value=workNet,estimated=workEst;
 if(mode==='gross'){value=z.workGross166;estimated=false}
 if(mode==='both')title+=z.workGross166==null?'—':money(z.workGross166);
 if(mode==='net'&&tipped)title+=' · '+T('bez napiwków|excl. tips|без чайових');
 if(mode==='forecast'){const f=hasForecast?forecast():null;value=f?.net;estimated=!!f?.estimated}
 if(mode==='total'){value=z.net+z.tips;estimated=z.estimated}
 if(mode==='paid'){value=z.paid;estimated=false}
 if(mode==='balance'){value=z.balance;estimated=z.estimated}
 if(mode==='time'){value=z.minutes;estimated=false}
 const amount=value==null?'—':mode==='time'?duration(value):fmt(value,estimated);
 const values={
  commission:()=>amt(z.commission||0),payday:()=>payday?String(payday.days)+' '+T('dni|days|дн.'):'—',minutes:()=>duration(z.minutes),count:()=>String(days),tips:()=>money(z.tips),hourly:()=>ratio(workNet,z.minutes/60),
  daily:()=>ratio(workNet,days),dailyTips:()=>ratio(workNet+z.tips,days),premium:()=>amt(z.premium),total:()=>amt(z.net+z.tips),base:()=>workAmt(z.base),
  ot:()=>duration(z.ot),paid:()=>money(z.paid),forecast:()=>{const f=forecast();return fmt(f.net,f.estimated)},
  goal:()=>goal?(masked?'•••':Math.floor(z.net/goal*100)+'%'):'—',l4days:()=>String(sickDays),l4net:sickNet,leaveDays:()=>String(leaveDays),leaveNet,balance:()=>amt(z.balance),due:()=>amt(z.due),workNet:()=>workAmt(workNet)
 };
 const metric=keys.filter(k=>values[k]&&cardNames655[k]).map(k=>({key:k,label:cardNames655[k],value:values[k](),...(k==='goal'&&goal&&!masked?{progress:Math.max(0,Math.min(100,z.net/goal*100))}:k==='paid'&&z.due>0&&!masked?{progress:Math.max(0,Math.min(100,z.paid/z.due*100))}:{})}));
 const details=[];
 if(c.l4!==false&&sickDays)details.push({key:'l4',label:'L4 · '+sickDays+' '+T('dni|days|дн.'),value:sickNet()});
 if(leaveDays)details.push({key:'leave',label:T('Urlop · |Leave · |Відпустка · ')+leaveDays+' '+T('dni|days|дн.'),value:leaveNet()});
 if(z.tips)details.push({key:'tips',label:cardNames655.tips,value:money(z.tips)});
 if(vacation?.appliedNet||vacation?.appliedGross||vacation?.blocked)details.push({key:'leaveDeduct',label:T('Potrącenie urlopowe|Leave reduction|Утримання відпустки'),value:(vacation.appliedNet?'−'+money(vacation.appliedNet)+' '+T('netto|net|нетто'):'')+(vacation.appliedGross?' −'+money(vacation.appliedGross)+' '+T('brutto|gross|брутто'):'')+(vacation.blocked?' · '+T('Sprawdź|Review|Перевірте'):'')});
 if(leaveSuggestedDeduct122.net||leaveSuggestedDeduct122.gross)details.push({key:'leave',label:T('Proponowane potrącenie|Suggested reduction|Запропоноване утримання'),value:'≈ '+(leaveSuggestedDeduct122.net?'−'+money(leaveSuggestedDeduct122.net)+' '+T('netto|net|нетто'):'')+(leaveSuggestedDeduct122.gross?' −'+money(leaveSuggestedDeduct122.gross)+' '+T('brutto|gross|брутто'):'')+' · '+T('do zatwierdzenia|to confirm|до підтвердження')});
 if(sickDays||leaveDays||z.tips)details.push({key:'total',label:T('Łączne wynagrodzenie|Total earnings|Загальна зарплата')+(z.tips?' · '+T('z napiwkami|incl. tips|з чайовими'):''),value:amt(z.net+z.tips)});
 if(c.pay&&c.style==='extended'&&!masked){
 const comp=typeof activeComparison159==='function'?activeComparison159(state,summary,k,day()):null;
 if(comp&&!comp.incomplete&&!comp.pay.fullPartial&&comp.pay.pct!==null)details.push({key:'insights166',label:T('Netto bez napiwków · porównanie|Net excl. tips · comparison|Нетто без чайових · порівняння')+(comp.pay.samePeriod?' · '+T('dni 1–|days 1–|дні 1–')+comp.cut:''),value:(comp.estimated?'≈ ':'')+(comp.pay.pct>0?'+':'')+comp.pay.pct+'%'});
 if(goal&&!keys.includes('goal'))details.push({label:cardNames655.goal,value:Math.floor(z.net/goal*100)+'%',progress:Math.max(0,Math.min(100,z.net/goal*100))})
 }
 if(c.pay&&k<current&&typeof Finance132!=='undefined'&&typeof financeMonth132==='function'){
  const f=financeMonth132(k,day()),review=Finance132.notice(f),receipt=typeof Automation135!=='undefined'?Automation135.payroll173(f,day(),{receiptReminder:Automation135.receipt(f,day(),u.day,z.settlement168)}):null;
  if(review||receipt)details.push({key:'finance166',label:T('Smart · sprawdź rozliczenie|Smart · review settlement|Smart · перевірте розрахунок'),value:T('Otwórz Finanse Pro|Open Finance Pro|Відкрити Фінанси Pro')});
 }
 if(c.pay&&z.settlement168)details.push({key:'finance166',label:T('Terminy wypłat|Payment deadlines|Дати виплат'),value:T('Otwórz Finanse Pro|Open Finance Pro|Відкрити Фінанси Pro')});
 if(c.pay&&z.payrollIncomplete167)details.push({label:T('Sprawdź rozliczenie|Review payroll|Перевірте розрахунок'),value:T('Niepełne dane – kwoty orientacyjne|Incomplete data – indicative amounts|Неповні дані – орієнтовні суми')});
 if(c.pay&&['paid','balance'].includes(mode))details.push({label:T('Rozliczenie według zapisów|Settlement per records|Розрахунок за записами'),value:T('Brak wpisu nie oznacza braku przelewu|Missing record does not mean missing transfer|Відсутність запису не означає відсутність переказу')});
 if((mode==='gross'||mode==='both')&&z.workGross166==null)details.push({label:T('Brutto|Gross|Брутто'),value:T('Brak pełnych danych brutto|Complete gross data unavailable|Немає повних даних брутто')});
 if(c.pay&&['net','gross','both'].includes(mode)&&(sickDays||leaveDays))details.push({label:T('Kwota z pracy|Work earnings|Заробіток за роботу'),value:T('Bez świadczeń L4 i urlopu|Excludes sick and leave benefits|Без виплат лікарняних і відпустки')});
 const expandedMetric=[...new Set(['minutes','count',...(financial?['hourly','daily','base','due','balance']:[]),...(z.commission?['commission']:[]),...(payday?['payday']:[]),...(tipped?['tips','total']:[]),...(z.premium?['premium']:[]),...(z.ot?['ot']:[]),...(z.paid?['paid']:[]),...(goal?['goal']:[]),...(hasForecast?['forecast']:[]),...(sickDays&&c.l4!==false?['l4days','l4net']:[]),...(leaveDays?['leaveDays','leaveNet']:[])])].filter(key=>!keys.includes(key)&&values[key]&&cardNames655[key]&&!details.some(d=>d.key===key||d.key==='l4'&&key==='l4net'||d.key==='leave'&&key==='leaveNet')).map(key=>({key,label:cardNames655[key],value:values[key](),...(key==='paid'&&z.due>0&&!masked?{progress:Math.max(0,Math.min(100,z.paid/z.due*100))}:{})}));
 return {c,keys,metric,details,expandedMetric,title,amount,net:workNet,estimated,headlineValue166:value,mode166:mode,modes166:modes}
}
let payRAF655=0,payLast655='';
function animatePay655(node,m){
 if(payRAF655)cancelAnimationFrame(payRAF655);payRAF655=0;
 const signature=JSON.stringify([M(),work().name,m.amount]);
 const changed=!!payLast655&&payLast655!==signature;payLast655=signature;
 if(!changed||masked||!m.c.pay||!m.headlineValue166||m.mode166==='time'||page3!=='calendar'||document.hidden||!['1','2'].includes(document.body.dataset.power41)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const begin=performance.now(),final=m.amount;
 function tick(now){
  if(masked||page3!=='calendar'||document.hidden||!['1','2'].includes(document.body.dataset.power41)){node.textContent=masked?money(m.headlineValue166):final;payRAF655=0;return}
  const p=Math.min(1,(now-begin)/180);
  node.textContent=p===1?final:(m.estimated?'≈ ':'')+money(Math.round(m.headlineValue166*(.85+.15*p)));
  payRAF655=p===1?0:requestAnimationFrame(tick)
 }
 payRAF655=requestAnimationFrame(tick)
}
function payCard655(root,u=ui3(),w=work(),animate=false){
 const cfg=P.cardConfig655(w,u),scope166=JSON.stringify([P.scope167(w),M(),cfg.amount166,cfg.switch166]);if(root.payScope166!==scope166){root.payScope166=scope166;root.payOverride166=null}
 const m=payModel655(u,w,animate&&cfg.switch166?root.payOverride166:null),title=root.querySelector('[data-pay655="title"]')||root.querySelector('small'),total=root.querySelector('[data-pay655="total"]')||root.querySelector('#total'),metrics=root.querySelector('[data-pay655="metrics"]')||root.querySelector('#metrics');
 let extra=root.querySelector('.payExtra655');
 if(!extra){extra=el('div','payExtra655');metrics.after(extra)}
 const expandKey=JSON.stringify([w.name,M()]),wasOpen=root.dataset.payExpand120===expandKey&&root.dataset.payOpen127==='true';root.dataset.payExpand120=expandKey;root.dataset.paystyle655=m.c.style;title.textContent=m.title;title.hidden=total.hidden=!m.c.pay;total.textContent=m.amount;metrics.replaceChildren();extra.replaceChildren();
 root.dataset.paylen166=String(m.amount.length>17?2:m.amount.length>13?1:0);
 if(animate&&m.c.switch166&&m.c.pay){
  title.setAttribute('role','button');title.tabIndex=0;title.dataset.switch166='1';title.setAttribute('aria-label',m.title+' · '+T('Zmień główny widok|Switch main view|Змінити головний вигляд'));
  const cycle=e=>{e.stopPropagation();guard(()=>{root.payOverride166=m.modes166[(m.modes166.indexOf(m.mode166)+1)%m.modes166.length];payCard655(root,u,w,true);globalThis.Fit155?.queue()})};
  title.onclick=cycle;title.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();cycle(e)}};
 }else{title.removeAttribute?.('role');title.removeAttribute?.('tabindex');title.removeAttribute?.('aria-label');delete title.dataset.switch166;title.onclick=title.onkeydown=null}
 const addMetric=(x,target)=>{const cell=el('div','payMetric655',x.label);cell.append(el('b','',x.value));if(x.progress!==undefined){const bar=el('progress');bar.max=100;bar.value=x.progress;bar.setAttribute('aria-label',x.label);cell.append(bar)}if(animate&&!masked){
 const route=['paid','balance','due','payday'].includes(x.key)?()=>finance132(home):x.key==='goal'?()=>switch3('goals'):x.key==='forecast'&&on('plan')?()=>plan(home):['l4days','l4net'].includes(x.key)?()=>window.L4105?.openReview115?.(M()):['leaveDays','leaveNet'].includes(x.key)?()=>vacationReview120():()=>report();
 cell.setAttribute('role','button');cell.tabIndex=0;cell.dataset.link166='1';const open=e=>{e.stopPropagation();guard(route)};cell.onclick=open;cell.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();open(e)}}
 }target.append(cell)};for(const x of m.metric.slice(0,3))addMetric(x,metrics)
 const addDetail177=(x,target)=>{const row=el(['l4','leave','finance166','insights166'].includes(x.key)&&animate?'button':'div','payDetail655');if(x.key==='l4'){row.classList?.add('payL4108');if(animate){row.type='button';row.onclick=e=>{e.stopPropagation();guard(()=>window.L4105?.openReview115?window.L4105.openReview115(M()):window.L4105?.showHistory(M().slice(0,4)));};}}if(x.key==='leave'&&animate){row.type='button';row.onclick=e=>{e.stopPropagation();vacationReview120()}}if(animate&&['finance166','insights166'].includes(x.key)){row.type='button';row.onclick=e=>{e.stopPropagation();guard(x.key==='finance166'?()=>finance132(home):()=>switch3('stats'))}}if(x.key==='total')row.classList?.add('payTotal120');row.append(el('span','',x.label),el('b','',x.value));target.append(row);if(x.progress!==undefined){const bar=el('progress');bar.max=100;bar.value=x.progress;bar.setAttribute('aria-label',x.label);target.append(bar)}}
 const rest=[...m.metric.slice(3),...m.expandedMetric],hasExtra=!!m.details.length||rest.length>0;
 // Same model, routes and user-selected metrics; only the presentation is grouped.
 const groupDefs177=[
  ['settlement',T('Rozliczenie wypłat|Payment settlement|Розрахунок виплат'),['paid','balance','due','payday','finance166']],
  ['components',T('Składniki wynagrodzenia|Pay components|Складові зарплати'),['workNet','base','premium','commission','tips','total']],
  ['absence',T('Urlop i L4|Leave and sick leave|Відпустка й лікарняний'),['l4','leave','leaveDeduct','l4days','l4net','leaveDays','leaveNet']],
  ['work',T('Czas i zarobki|Time and earnings|Час і заробіток'),['minutes','count','hourly','daily','dailyTips','ot']],
  ['forecast',T('Cele i prognoza|Goals and forecast|Цілі й прогноз'),['goal','forecast','insights166']]
 ];
 const sections=root.paySections177?.scope===expandKey?root.paySections177:{scope:expandKey,open:{}};
 root.paySections177=sections;
 const usedD=new Set(),usedM=new Set();
 const createGroup177=(key,label,dd,mm)=>{
  if(!dd.length&&!mm.length)return;
  const section=el('details','payGroup177');section.dataset.group177=key;
  const head=el('summary','payGroupTitle177',label),body=el('div','payGroupBody177');
  section.open=sections.open[key]??['settlement','components','absence','review'].includes(key);
  section.ontoggle=()=>{sections.open[key]=section.open};section.onclick=e=>e.stopPropagation();
  section.append(head,body);extra.append(section);
  if(key!=='components')for(const x of dd)addDetail177(x,body);
  if(mm.length){const grid=el('div','payGrid177');for(const x of mm)addMetric(x,grid);body.append(grid)}
  if(key==='components')for(const x of dd)addDetail177(x,body);
 };
 // Highlight recorded balance only if the existing model has a recorded payment,
 // never infer that a missing record means an unpaid transfer.
 const balance=rest.find(x=>x.key==='balance'),paid=rest.find(x=>x.key==='paid');
 if(m.c.pay&&balance&&paid){
  const block=el('div','payBalance177'),heading=el('div','payBalanceTitle177',T('Saldo według zapisów|Balance per records|Залишок за записами'));
  addMetric({...balance,label:T('Według zapisów|Per records|За записами')},block);
  addMetric({...paid,label:T('Zapisane wypłaty|Recorded payments|Записані виплати')},block);
  const due=rest.find(x=>x.key==='due');if(due){addMetric({...due,label:T('Kwota do rozliczenia|Amount to settle|Сума до розрахунку')},block);usedM.add(due)}
  block.prepend(heading);block.append(el('small','payNote177',T('Brak wpisu nie oznacza braku przelewu.|Missing record does not mean missing transfer.|Відсутність запису не означає відсутність переказу.')));
  extra.append(block);usedM.add(balance);usedM.add(paid);
 }
 for(const [key,label,keys] of groupDefs177){
  const dd=m.details.filter(x=>keys.includes(x.key)),mm=rest.filter(x=>!usedM.has(x)&&keys.includes(x.key));
  for(const x of dd)usedD.add(x);for(const x of mm)usedM.add(x);
  createGroup177(key,label,dd,mm)
 }
 createGroup177('review',T('Pozostałe informacje|Other information|Інша інформація'),m.details.filter(x=>!usedD.has(x)),rest.filter(x=>!usedM.has(x)));
 if(animate&&m.c.pay&&hasExtra&&!masked&&rest.some(x=>['paid','balance','due','payday'].includes(x.key))){
  const go=el('button','payFinance177',T('Finanse Pro ›|Finance Pro ›|Фінанси Pro ›'));go.type='button';go.onclick=e=>{e.stopPropagation();guard(()=>finance132(home))};extra.append(go)
 }
 let toggle=root.querySelector('.payToggle127');if(!toggle){toggle=el('button','payToggle127');toggle.type='button';const actions=root.querySelector('.payActions656');if(actions)actions.insertBefore(toggle,actions.lastChild);else metrics.after(toggle)}
 const actions177=root.querySelector('.payActions656');if(actions177&&extra.previousElementSibling!==actions177)actions177.after(extra);
 extra.onclick=e=>e.stopPropagation();
 const setOpen=(open,animateChange=false)=>{
  const from=!animateChange||extra.hidden?0:(extra.getBoundingClientRect?.().height||extra.scrollHeight||0);
  extra.payAnimation127?.cancel();extra.payAnimation127=null;extra.style&&(extra.style.overflow='');
  root.dataset.payOpen127=String(open);toggle.setAttribute('aria-expanded',String(open));toggle.setAttribute('aria-label',T(open?'Zwiń szczegóły wynagrodzenia|Collapse pay details|Згорнути деталі зарплати':'Rozwiń szczegóły wynagrodzenia|Expand pay details|Розгорнути деталі зарплати'));toggle.textContent=open?'⌃':'⌄';extra.inert=!open;extra.setAttribute('aria-hidden',String(!open));
  const motion=animateChange&&extra.animate&&typeof document!=='undefined'&&document.body.dataset.motion!=='0'&&document.body.dataset.power41!=='0'&&!matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!motion){extra.hidden=!open;return}
  extra.hidden=false;const to=open?extra.scrollHeight:0;extra.style.overflow='hidden';const anim=extra.animate([{height:from+'px',opacity:from?1:0},{height:to+'px',opacity:open?1:0}],{duration:210,easing:'cubic-bezier(.2,.8,.2,1)'});extra.payAnimation127=anim;
  anim.onfinish=()=>{if(extra.payAnimation127!==anim)return;extra.payAnimation127=null;extra.style.overflow='';extra.hidden=!open};
 };
 toggle.hidden=!hasExtra;setOpen(hasExtra&&wasOpen);toggle.onclick=e=>{e?.stopPropagation();setOpen(root.dataset.payOpen127!=='true',true)};
 let touch=null;toggle.ontouchstart=e=>{touch=e.touches[0]?.clientY};toggle.ontouchend=e=>{const y=e.changedTouches[0]?.clientY;if(touch!=null&&y!=null&&Math.abs(y-touch)>18){e.preventDefault();setOpen(y>touch,true)}touch=null};
 metrics.hidden=!m.metric.length;root.hidden=!m.c.pay&&!m.metric.length;
 if(animate)animatePay655(total,m);return m
}
function refresh(){
 if(masked&&dlg.open&&body.querySelector('.reportHero670,#statement214,#financeWindow132')){dlg.close();body.replaceChildren()}
 const z=summary(),w=work();payCard655(hero,ui3(),w,true);if(typeof live212!=='undefined')live212.refresh();
 strip.replaceChildren();if(w.others.length)strip.append(btn(w.name,()=>guard(jobs),'switchJob30'));
 for(const cell of $('grid').querySelectorAll('.planned30')){cell.classList.remove('planned30');if(cell.title===name('plan'))cell.removeAttribute('title')}
 if(on('plan')){
 const {plans,days}=monthPlan(),cells=$('grid').querySelectorAll('button');
 for(const d of days){const cell=cells[+d.slice(8)-1];if(cell){cell.classList.add('planned30');cell.title=name('plan');cell.setAttribute('aria-label',(cell.getAttribute('aria-label')||d)+' · '+name('plan'))}}

 }
 strip.hidden=!strip.children.length;refreshSmart654();
 if(state.look.work30){
 const lines=$('items').querySelectorAll('button.item'),pieces=z.pieces.filter(x=>x.d===selected);
 pieces.forEach((p,i)=>{
 if(!lines[i])return;
 lines[i].replaceChildren(el('b','',(p.r.only50?'':clock(p.a)+' – '+clock(p.b)+' · ')+duration(p.n)),el('span','',(p.value?money(p.value)+T(p.gross?' brutto| gross| брутто':' netto| net| нетто')+' · ':'')+labels.tips+' '+money(p.tip)));
 });
 const separate=pieces.some(p=>p.gross)&&pieces.some(p=>!p.gross);
 $('dailyPay').hidden=separate||pieces.length<2||z.fixed>0;
 if(!$('dailyPay').hidden)$('dailyPay').textContent=money(pieces.reduce((a,p)=>a+p.value,0))+T(pieces[0].gross?' brutto| gross| брутто':' netto| net| нетто')+' · '+labels.tips+' '+money(pieces.reduce((a,p)=>a+p.tip,0))
 }
}
function stats(map){
 if(!state.look.work30&&!state.look.driver15?.on)return;
 const w=work(),keys=[...map.keys(),...Object.keys(w.delivery50?.logs||{}).map(d=>d.slice(0,7)),...w.terms.map(x=>x.day.slice(0,7)),...w.items.map(x=>x.month),...Object.keys(state.look.driver15?.salaries||{}),M(),day().slice(0,7)];
 const lo=keys.sort()[0],hi=keys.at(-1);
 const ks=new Set(keys);
 for(let k=hi,i=0;k>=lo&&i<120;i++,k=move(k+'-01',-1).slice(0,7))ks.add(k);
 for(const k of ks){const z=summary(k);if(z.net||z.tips||map.has(k)||z.items.length)map.set(k,{pay:z.net,n:z.minutes,tips:z.tips,days:z.days})}
}
function math(){if(on('tax'))$('math3').prepend(btn(name('tax'),()=>guard(()=>calculator(null)),'taxShortcut30','primary'))}
function dayMenu(){
 screen('shift');h.textContent=dateLabel(selected);
 const close=fn=>()=>{dlg.close();fn()};
 bullet('shift',T('Dodaj godziny|Add hours|Додати години'),close(()=>openEdit()),work().name,'go30shift').classList.add('day31');
 if(!masked&&on('plan')){
 choose('plan',()=>planEdit(-1,dayMenu));
 const w=work(),list=monthPlan().plans.filter(p=>p.day===selected||p.b<p.a&&p.b>0&&move(p.day,1)===selected);
 if(list.length){group('Zaplanowane zmiany|Planned shifts|Заплановані зміни');const {blocked,confirmed}=P.planProjection(list,state.rows);
 for(const p of list)body.append(planRow651(p,w.plans.indexOf(p),dayMenu,dayMenu,blocked.has(p),confirmed.has(p),p.day!==selected))}
 }
 choose('absence',close(()=>openMark()));
 if(!masked&&on('driver')&&state.look.driver15?.on)choose('driver',close(()=>Driver15.edit(selected)));
 if(work().delivery50?.on&&!masked)bullet('shift',Delivery50.title,close(()=>Delivery50.details()),Delivery50.line());
 const list=days[selected]||[];
 if(list.length)group('Zapisane zmiany|Saved shifts|Збережені зміни');
 for(const p of list)bullet('shift',p.r.only50?T('Czas pracy|Duration|Тривалість'):clock(p.a)+' – '+clock(p.b),close(()=>openEdit(p.r)),duration(p.n))
}
function card40(k){
 if(k==='sick'&&window.L4105){window.L4105.showHistory();return}
 guard(()=>{
 if(k==='shifts'||['free','sick','holiday'].includes(k)){
 const back=()=>card40(k);screen(k==='shifts'?'shift':'absence');nav(back);
 if(k==='shifts'){
 choose('shift',()=>{dlg.close();openEdit()});
 for(const p of summary().pieces.slice().reverse())bullet('shift',dateLabel(p.d),()=>{dlg.close();openEdit(p.r)},(p.r.only50?'':clock(p.a)+' – '+clock(p.b)+' · ')+duration(p.n))
 }else{
 const kind={free:1,sick:3,holiday:4}[k];h.textContent=kinds[kind];choose('absence',()=>{dlg.close();openMark()});
 for(const [d,n] of Object.entries(state.look.marks32||{}).sort())if(n===kind&&d.startsWith(M()))bullet('absence',dateLabel(d),()=>{selected=d;dlg.close();render();openMark()})
 }
 return
 }
 if(k==='next'){
 const w=work(),x=P.pending651(w.plans,state.rows).filter(p=>![2,3].includes(state.look.marks32?.[p.day])&&!(p.b<p.a&&p.b>0&&[2,3].includes(state.look.marks32?.[move(p.day,1)]))&&(p.day>day()||p.day===day()&&p.a>new Date().getHours()*60+new Date().getMinutes())).sort((a,b)=>a.day.localeCompare(b.day)||a.a-b.a)[0];
 if(x)return planEdit(w.plans.indexOf(x),()=>plan(home))
 }
 if(k==='plan'||k==='next')return plan(home);
 if(k==='history')return history();
 if(k==='tax')return calculator(home);
 if(k==='pdf')return pdf(summary());
 if(['bonus','advance','minus','paid','piece','sales','correct'].includes(k)){
 const back=()=>card40(k);screen(k);nav(back);const z=summary();
 choose(k,()=>item(k,-1,back),T('Dodaj wpis|Add entry|Додати запис'));
 itemRows({...z,items:z.items.filter(x=>x.kind===k)},back);return
 }
 report()
 })
}
let scanSession126=0,scanScript126;
dlg.addEventListener('close',()=>{if(!dlg.open&&h.textContent==='Smart Scan'){++scanSession126;body.replaceChildren();parentView=null}});
const scanScope126=()=>localName+accountSuffix()+':scan126:'+encodeURIComponent(P.scope167(work()));
function scanMemory126(){try{const x=JSON.parse(localStorage.getItem(scanScope126())||'{}');return {patterns:Array.isArray(x.patterns)?x.patterns.slice(0,100):[],glyphs:Scan128.glyphMemory(x.glyphs),mlGlyphs:Scan129.glyphMemory(x.mlGlyphs),coreExamples:Scan138.validExamples(x.coreExamples),header:Scan129.memoryHeader(x.header),quad:Array.isArray(x.quad)&&x.quad.length===4&&x.quad.every(p=>Array.isArray(p)&&p.length===2&&p.every(n=>Number.isFinite(n)&&n>=0&&n<=1))?x.quad:null,bounds:x.bounds,aspect:x.aspect}}catch{return {patterns:[],glyphs:[],mlGlyphs:[],coreExamples:[],header:null,quad:null,bounds:null}}}
function scanRate126(d){const t=P.term(work(),d);return t&&t.mode!=='hour'?0:Driver15.fixedDay?.(d)?0:(t?.rate||state.rate||null)}
function scanCommit126(result,d,after){
 check(rev===state.rev&&!masked&&!busy&&!smartBlocked116());save({rows:result.rows,look:{...state.look,work30:result.work}},dlg,d,'',null,null,after)
}
const scanKinds126=()=>({unknown:T('Nie udało się odczytać|Unreadable|Не розпізнано'),start:T('Tylko początek|Start only|Лише початок'),plan:T('Planowana zmiana|Planned shift|Запланована зміна'),work:T('Faktyczna praca|Actual work|Фактична робота'),off:T('Wolne (do sprawdzenia)|Day off (review)|Вихідний (перевірити)'),l4:'L4',leave:T('Urlop (do sprawdzenia)|Leave (review)|Відпустка (перевірити)')});
function scanHome126(parent=home,focusDay=null){
 ++scanSession126;screen('scan',parent);const w=work(),s=SmartScan126.data(w);note('ScanCore: lokalna analiza sekwencji godzin i zapisu imienia. Pismo odręczne nadal wymaga potwierdzenia. Najpierw sprawdź wycinki i popraw odczyt. Wzorce będą zapamiętane tylko lokalnie po potwierdzeniu.|ScanCore: local neural time-sequence analysis and visual name matching. Handwriting must still be confirmed. Review the crops and correct readings. Learned patterns are saved locally only after confirmation.|ScanCore: локальний аналіз послідовностей часу та імені. Рукопис потрібно підтвердити. Перевірте фрагменти й виправте розпізнавання. Підтверджені шаблони зберігаються локально.')
 note('Zeskanuj własną kolumnę grafiku. Odczyt jest lokalny; sprawdź każdy dzień przed zapisem. Nie zgadujemy końca zmiany.|Scan your own schedule column. Recognition stays on-device; review each day before saving. We never guess shift end.|Скануйте свою колонку. Розпізнавання локальне; перевірте кожен день. Кінець зміни не вгадуємо.');
 action('Zrób zdjęcie|Take photo|Зробити фото',()=>scanPick126(true,parent),'scanCamera126');
 action('Wybierz zdjęcie|Choose photo|Вибрати фото',()=>scanPick126(false,parent),'scanPhoto126','soft30');
 action('Wpisz tydzień ręcznie|Enter week manually|Ввести тиждень вручну',()=>scanSetup126(null,parent),'scanManual126','soft30');
 const pending=SmartScan126.relevant(w,state.rows,state.look.marks32).slice().sort((a,b)=>Number(b.day===focusDay)-Number(a.day===focusDay)||a.day.localeCompare(b.day));
 if(pending.length){group('Do uzupełnienia|To complete|До заповнення');for(const p of pending.slice(0,60)){bullet('plan',dateLabel(p.day)+' · '+scanKinds126()[p.kind],()=>{if(p.kind==='start')scanReview126([{...p,kind:'work',rate:scanRate126(p.day),selected:true}], 'update',()=>scanHome126(parent),null);else{dlg.close();selected=p.day;render();if(p.kind==='l4')window.L4105?.open?.(p.day,p.day);else openMark(p.kind==='leave')}},p.kind==='start'?clock(p.a)+' → ?':'');body.append(btn(T('Odrzuć propozycję|Dismiss suggestion|Відхилити пропозицію'),()=>{if(confirm(T('Odrzucić propozycję bez zmiany kalendarza?|Dismiss without changing the calendar?|Відхилити без зміни календаря?'))){const r=SmartScan126.dismiss(work(),state.rows,p.day);if(r)scanCommit126(r,p.day)}},undefined,'soft30'));}}
 if(s.history.length){group('Historia importów|Import history|Історія імпорту');for(const x of s.history.slice(0,10))pair(new Date(x.at).toLocaleString(),String(x.changes.length)+' '+T('zmian|changes|змін'));action('Cofnij ostatni import|Undo last import|Скасувати останній імпорт',()=>{const r=SmartScan126.undo(work(),state.rows,state.look.marks32);if(!r){alert(T('Wpisy zostały zmienione. Cofnij ręcznie.|Entries have changed. Undo manually.|Записи змінено. Скасуйте вручну.'));return}if(confirm(T('Cofnąć ostatni import? |Undo last import? |Скасувати останній імпорт? ')))scanCommit126(r,selected)},'scanUndo126','soft30')}
 action('Wyczyść wyuczone wzorce|Forget learned patterns|Очистити вивчені шаблони',()=>{if(confirm(T('Usunąć lokalne wzorce? Godziny pozostaną.|Forget local patterns? Hours stay saved.|Видалити локальні шаблони? Години залишаться.'))){try{localStorage.removeItem(scanScope126())}catch{}scanHome126(parent)}},'scanForget126','soft30');
}
function scanPick126(camera,parent){const i=el('input');i.type='file';i.accept='image/*';if(camera)i.setAttribute('capture','environment');i.onchange=async()=>{const f=i.files?.[0];if(!f)return;const ticket=++scanSession126;const url=URL.createObjectURL(f);try{const img=new Image();img.src=url;await img.decode();if(ticket!==scanSession126||!dlg.open||h.textContent!=='Smart Scan')return;const c=el('canvas'),s=Math.min(1,1800/Math.max(img.naturalWidth,img.naturalHeight));c.width=Math.round(img.naturalWidth*s);c.height=Math.round(img.naturalHeight*s);check(c.width&&c.height);c.getContext('2d').drawImage(img,0,0,c.width,c.height);scanSetup126(c,parent,true)}catch{alert(T('Nie można otworzyć zdjęcia. Spróbuj JPEG lub PNG.|Cannot open photo. Try JPEG or PNG.|Не вдалося відкрити фото. Спробуйте JPEG або PNG.'))}finally{URL.revokeObjectURL(url)}};i.click()}
let scanModelScript129=null;
async function scanLoad129(){if(window.Scan129Model)return Scan129.load(window.Scan129Model);if(!scanModelScript129)scanModelScript129=new Promise((resolve,reject)=>{const a=el('script');a.src=new URL('scan129-model.js',document.baseURI).href;const timer=setTimeout(()=>{a.remove();reject(Error('Local model timeout'))},12000);a.onload=()=>{clearTimeout(timer);resolve()};a.onerror=()=>{clearTimeout(timer);a.remove();reject(Error('Local model unavailable'))};document.head.append(a)});try{await scanModelScript129;return Scan129.load(window.Scan129Model)}catch{scanModelScript129=null;return false}}
let scanModelScript137=null;
async function scanLoad137(){if(window.Scan137Model)return Scan137.load(window.Scan137Model);if(!scanModelScript137)scanModelScript137=new Promise((resolve,reject)=>{const a=el('script');a.src=new URL('scan137-model.js',document.baseURI).href;const timer=setTimeout(()=>{a.remove();reject(Error('Auxiliary model timeout'))},12000);a.onload=()=>{clearTimeout(timer);resolve()};a.onerror=()=>{clearTimeout(timer);a.remove();reject(Error('Auxiliary model unavailable'))};document.head.append(a)});try{await scanModelScript137;return Scan137.load(window.Scan137Model)}catch{scanModelScript137=null;return false}}
let scanModelScript141=null;
async function scanLoad141(){if(window.Scan141Model)return Scan141.load(window.Scan141Model);if(!scanModelScript141)scanModelScript141=new Promise((resolve,reject)=>{const a=el('script');a.src=new URL('scan141-model.js',document.baseURI).href;const timer=setTimeout(()=>{a.remove();reject(Error('Precision model timeout'))},12000);a.onload=()=>{clearTimeout(timer);resolve()};a.onerror=()=>{clearTimeout(timer);a.remove();reject(Error('Precision model unavailable'))};document.head.append(a)});try{await scanModelScript141;return Scan141.load(window.Scan141Model)}catch{scanModelScript141=null;return false}}
let scanModelScript142=null;
async function scanLoad142(){if(window.Scan142Model)return Scan142.load(window.Scan142Model);if(!scanModelScript142)scanModelScript142=new Promise((resolve,reject)=>{const a=el('script');a.src=new URL('scan142-model.js',document.baseURI).href;const timer=setTimeout(()=>{a.remove();reject(Error('Verify model timeout'))},12000);a.onload=()=>{clearTimeout(timer);resolve()};a.onerror=()=>{clearTimeout(timer);a.remove();reject(Error('Verify model unavailable'))};document.head.append(a)});try{await scanModelScript142;return Scan142.load(window.Scan142Model)}catch{scanModelScript142=null;return false}}
let scanModelScript143=null;
async function scanLoad143(){if(window.Scan143Model)return Scan143.load(window.Scan143Model);if(!scanModelScript143)scanModelScript143=new Promise((resolve,reject)=>{const a=el('script');a.src=new URL('scan143-model.js',document.baseURI).href;const timer=setTimeout(()=>{a.remove();reject(Error('Recovery model timeout'))},12000);a.onload=()=>{clearTimeout(timer);resolve()};a.onerror=()=>{clearTimeout(timer);a.remove();reject(Error('Recovery model unavailable'))};document.head.append(a)});try{await scanModelScript143;return Scan143.load(window.Scan143Model)}catch{scanModelScript143=null;return false}}
// ScanCore itself is unchanged: only load its existing engines on entering the scanner editor.
 let scanEngines164=null;
 function loadScan164(){
  if(!scanEngines164)scanEngines164=(async()=>{
   const modules=[128,129,136,137,138,139,140,141,142,143];
   for(const n of modules){
    if(window['Scan'+n])continue;
    await new Promise((resolve,reject)=>{
     const script=el('script');script.src=new URL('scan'+n+'.js',document.baseURI).href;
     const fail=()=>{clearTimeout(timer);script.remove();reject(Error('ScanCore unavailable'))};
     const timer=setTimeout(fail,15000);
     script.onerror=fail;script.onload=()=>{clearTimeout(timer);if(window['Scan'+n])resolve();else fail()};document.head.append(script)
    })
   }
  })().catch(e=>{scanEngines164=null;throw e});
  return scanEngines164
 }
 function scanSetup126(image,parent,orient164=false){
  if(window.Scan143){scanSetupReady164(image,parent,orient164);return}
  screen('scan',()=>scanHome126(parent));
  const ticket=++scanSession126,scope=scanScope126(),loading=el('p','',T('Wczytuję lokalny ScanCore…|Loading local ScanCore…|Завантажую локальний ScanCore…'));body.append(loading);
  const active=()=>ticket===scanSession126&&dlg.open&&loading.isConnected&&scope===scanScope126();
  loadScan164().then(()=>{if(active())scanSetupReady164(image,parent,orient164)}).catch(()=>{if(active()){
   loading.textContent=T('Nie udało się wczytać ScanCore. Spróbuj ponownie.|Could not load ScanCore. Try again.|Не вдалося завантажити ScanCore. Спробуйте ще раз.');
   action('Ponów|Retry|Повторити',()=>scanSetup126(image,parent,orient164),'scanRetry164')
  }});
 }
 function scanSetupReady164(image,parent,orient164=false){
 if(image&&orient164&&image.height>image.width){try{const o=Scan137.orient(image.getContext('2d').getImageData(0,0,image.width,image.height));if(o?.changed)image=scanCanvas128(o.raw)}catch{alert(T('Nie można otworzyć zdjęcia. Spróbuj JPEG lub PNG.|Cannot open photo. Try JPEG or PNG.|Не вдалося відкрити фото. Спробуйте JPEG або PNG.'));scanHome126(parent);return}}
 screen('scan',()=>scanHome126(parent));let src=image,quad=[],view,ctx,bounds=[],redrawBounds=()=>{},centerMode=false,centers=[],sourcePixels=null,dayTap=0,previewCuts=null,nameMode=true,header129=null,anchor129=null,tryHeader129=null;const mem=scanMemory126();
 const first=field('scanDate','Data pierwszego wiersza|First row date|Дата першого рядка',move(selected,-((date(selected).getDay()+6)%7)),'date');
 const count=field('scanCount','Liczba kolejnych dni|Number of consecutive days|Кількість днів','7',{'7':'7','14':'14','21':'21','28':'28'});
 const mode=field('scanMode','Tryb importu|Import mode|Режим імпорту','plan',{plan:T('Grafik na przyszłość|Planned schedule|Майбутній графік'),work:T('Przepracowane godziny|Worked hours|Відпрацьовані години'),update:T('Uzupełnij / aktualizuj import|Complete / update import|Доповнити / оновити імпорт')});
 const resetBounds=()=>{bounds=Array.from({length:+count.value+1},(_,i)=>i/+count.value)};resetBounds();
 const learn=toggle(T('Zapamiętuj moje korekty lokalnie|Remember my corrections locally|Запам’ятовувати мої виправлення локально'),true,()=>{});
 if(src){
  note('Dotknij swojego imienia na zdjęciu. Smart Scan zaproponuje kolumnę i granice dni. Sprawdź każdy wycinek; w razie potrzeby wybierz ręcznie.|Tap your name in the photo. Smart Scan suggests a column and day boundaries. Review each crop and adjust if needed.|Торкніться свого імені на фото. Smart Scan запропонує колонку та межі днів. Перевірте кожен фрагмент і за потреби виправте.');
  view=el('canvas','scanCanvas126');view.setAttribute('aria-label',T('Zaznacz kolumnę|Select column|Позначте колонку'));body.append(view);ctx=view.getContext('2d');
  const draw=()=>{if(previewCuts){previewCuts.hidden=true;previewCuts.replaceChildren()}view.width=src.width;view.height=src.height;ctx.drawImage(src,0,0);ctx.strokeStyle='#ffb865';ctx.fillStyle='#ffb865';ctx.lineWidth=Math.max(2,src.width/250);const pos=p=>[p[0]*view.width,p[1]*view.height];if(quad.length){ctx.beginPath();ctx.moveTo(...pos(quad[0]));for(const p of quad.slice(1))ctx.lineTo(...pos(p));if(quad.length===4)ctx.closePath();ctx.stroke();for(const p of quad){ctx.beginPath();ctx.arc(...pos(p),Math.max(4,src.width/100),0,Math.PI*2);ctx.fill()}if(quad.length===4){for(let j=1;j<+count.value;j++){const v=bounds[j];ctx.beginPath();ctx.moveTo(...pos(quad[0].map((x,i)=>x+(quad[3][i]-x)*v)));ctx.lineTo(...pos(quad[1].map((x,i)=>x+(quad[2][i]-x)*v)));ctx.stroke()}}}};
  const pixels=()=>sourcePixels||(sourcePixels=src.getContext('2d').getImageData(0,0,src.width,src.height));
  const autoBounds=()=>{if(quad.length!==4)return;const m=Scan128.clean(Scan128.ink(Scan128.crop(pixels(),quad,0,1,1600)));const estimated=Scan128.rowBounds(m,+count.value);bounds=Scan128.validBounds(estimated,+count.value)?estimated:bounds;redrawBounds();draw()};
  const applyHeader=(a,automatic=false)=>{const q=Scan137.layout(pixels(),a,+count.value);if(!q){progress.textContent=T('Nie udało się jednoznacznie znaleźć kolumny. Dotknij imienia ponownie lub wybierz cztery rogi.|Could not identify the column. Tap your name again or select four corners.|Не вдалося знайти колонку. Торкніться імені знову або позначте чотири кути.');return false}quad=q.quad;bounds=q.bounds;anchor129=q.anchor;header129=q.header;nameMode=false;centerMode=false;dayTap=0;confirmGrid.checked=false;redrawBounds();draw();progress.textContent=(automatic?T('Dopasowano zapamiętany zapis imienia.|Matched the saved name shape.|Знайдено збережений запис імені.'):T('Zaproponowano kolumnę pod imieniem.|Suggested the column below the name.|Запропоновано колонку під іменем.'))+' '+T('Sprawdź granice i wycinki.|Review boundaries and crops.|Перевірте межі та фрагменти.')+(q.rowLabels?' · '+q.rowLabels+' '+T('wierszy|rows|рядків'):'');return true};
  tryHeader129=()=>{if(!learn.checked||!mem.header)return;const found=Scan136.match(pixels(),mem.header);if(found)applyHeader(found,true);else progress.textContent=T('Nie znaleziono pewnego dopasowania imienia. Dotknij go na zdjęciu.|No reliable name match. Tap your name in the photo.|Немає надійного збігу імені. Торкніться імені на фото.')};
  let original137=src,cols137=null;
  const colBox137=el('div');body.append(colBox137);
  function showColumns137(){colBox137.replaceChildren();let items=Scan137.columns(pixels());cols137=items;if(!items.length){progress.textContent=T('Brak pewnych nagłówków. Wskaż swoją kolumnę ręcznie.|No reliable headers. Select your column manually.|Немає надійних заголовків. Позначте колонку вручну.');return}for(let j=0;j<items.length;j++){let p=items[j];const b=btn(T('Kolumna|Column|Колонка')+' '+(j+1),()=>applyHeader(p),'','soft30');colBox137.append(b)}progress.textContent=T('Wykryte kolumny to propozycje od lewej. Wybierz własną lub dotknij swojego imienia.|Detected columns are suggestions from left to right. Choose yours or tap your name.|Виявлені колонки — пропозиції зліва направо. Оберіть свою або торкніться імені.')}
  action('Wykryj kolumny|Detect columns|Виявити колонки',showColumns137,'scanColumns137','soft30');
  function setPhoto137(c){src=c;sourcePixels=null;quad=[];centers=[];nameMode=true;header129=null;anchor129=null;confirmGrid.checked=false;colBox137.replaceChildren();cols137=null;resetBounds();redrawBounds();draw()}
  action('Wyprostuj kartkę (propozycja)|Straighten page (suggestion)|Вирівняти аркуш (пропозиція)',()=>{let q=Scan137.pageBounds(pixels());if(!q){progress.textContent=T('Nie znaleziono pewnych krawędzi kartki. Użyj zaznaczenia ręcznego.|Page edges are uncertain. Use manual selection.|Межі аркуша непевні. Скористайтеся ручним виділенням.');return}setPhoto137(scanCanvas128(Scan128.crop(pixels(),q,0,1,1800)));progress.textContent=T('Sprawdź wyprostowany obraz lub przywróć oryginał.|Check the straightened image or restore the original.|Перевірте вирівняний образ або відновіть оригінал.')},'scanPage137','soft30');
  action('Przywróć oryginalny obraz|Restore original image|Відновити оригінальний образ',()=>setPhoto137(original137),'scanRestore137','soft30');
  action('Spróbuj odczytać datę|Try reading date|Спробувати розпізнати дату',async()=>{if(running)return;const ticket=scanSession126,scope=scanScope126(),rev0=state.rev;let worker=null,timer;progress.textContent=T('Próba lokalnego odczytu daty…|Trying local date OCR…|Спроба локального розпізнавання дати…');try{let q=Scan137.pageBounds(pixels())||[[0,0],[1,0],[1,1],[0,1]],page=Scan128.crop(pixels(),q,0,1,1500),patch=Scan128.crop(page,[[0,0],[.23,0],[.23,.20],[0,.20]],0,1,500);worker=await scanWorker126();await worker.setParameters({tessedit_char_whitelist:'0123456789./-',tessedit_pageseg_mode:'6'});let r=await Promise.race([worker.recognize(scanCanvas128(patch)),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('OCR timeout')),10000)})]);if(ticket!==scanSession126||scope!==scanScope126()||rev0!==state.rev||!dlg.open||h.textContent!=='Smart Scan'||running)return;const matches=String(r.data.text||'').split(/\s+/).map(v=>Scan137.dateText(v,+first.value.slice(0,4))).filter(Boolean),dates=[...new Set(matches)];if(dates.length===1){const candidate=dates[0];progress.replaceChildren(el('span','',T('Możliwa data (sprawdź rok):|Possible date (verify year):|Можлива дата (перевірте рік):')+' '+candidate+' '),btn(T('Użyj daty|Use date|Використати дату'),()=>{first.value=candidate;first.dispatchEvent(new Event('change'));progress.textContent=T('Sprawdź i potwierdź datę oraz wiersze.|Review and confirm date and rows.|Перевірте й підтвердьте дату та рядки.')},'','soft30'))}else progress.textContent=T('Data nieczytelna lub niejednoznaczna. Wprowadź ją ręcznie.|Date unreadable or ambiguous. Enter it manually.|Дата нечитабельна або неоднозначна. Введіть її вручну.')}catch{if(ticket===scanSession126&&scope===scanScope126()&&dlg.open&&h.textContent==='Smart Scan')progress.textContent=T('Nie udało się odczytać daty. Wprowadź ją ręcznie.|Date OCR failed. Enter it manually.|Не вдалося розпізнати дату. Введіть її вручну.')}finally{clearTimeout(timer);if(worker)try{await worker.terminate()}catch{}}},'scanDate137','soft30');
  action('Wskaż moje imię|Mark my name|Позначити моє ім’я',()=>{nameMode=true;centerMode=false;dayTap=0;quad=[];header129=null;anchor129=null;confirmGrid.checked=false;draw();progress.textContent=T('Dotknij swojego odręcznego imienia nad godzinami.|Tap your handwritten name above the hours.|Торкніться свого рукописного імені над годинами.')},'scanName129','soft30');
  if(mem.header)action('Znajdź moje imię ponownie|Find my name again|Знайти моє ім’я знову',tryHeader129,'scanFindName129','soft30');
  action('Dotknij każdej granicy dnia|Tap each day boundary|Торкніться кожної межі дня',()=>{if(quad.length!==4){alert(T('Najpierw zaznacz kolumnę.|Select your column first.|Спочатку позначте колонку.'));return}dayTap=1;progress.textContent=T('Dotknij linii między pierwszym i drugim dniem.|Tap between the first and second day.|Торкніться між першим і другим днем.')},'scanTapRows128','soft30');
  const centerWidth=field('scanWidth','Szerokość kolumny (% zdjęcia)|Column width (% of photo)|Ширина колонки (% фото)', '10','number');centerWidth.min=3;centerWidth.max=40;centerWidth.step=.5;
  centerWidth.onchange=()=>{if(centerMode&&centers.length===2){quad=Scan128.centerQuad(centers[0],centers[1],Math.max(3,Math.min(40,+centerWidth.value||10))/100,+count.value)||[];autoBounds();confirmGrid.checked=false}};
  action('Wskaż środek pierwszego i ostatniego dnia|Mark first and last day centers|Позначте центр першого й останнього дня',()=>{nameMode=false;header129=null;anchor129=null;centerMode=true;dayTap=0;centers=[];quad=[];confirmGrid.checked=false;draw();progress.textContent=T('Dotknij środka wpisu pierwszego dnia pod swoim imieniem, potem środka ostatniego dnia.|Tap the first entry center below your name, then the last entry center.|Торкніться центру першого запису під своїм ім’ям, потім останнього.')},'scanCenter128','soft30');
  action('Zaznacz cztery rogi ręcznie|Mark four corners manually|Позначте чотири кути вручну',()=>{nameMode=false;header129=null;anchor129=null;centerMode=false;dayTap=0;centers=[];quad=[];confirmGrid.checked=false;draw()},'scanCorners128','soft30');
  view.onclick=e=>{if(running)return;const b=view.getBoundingClientRect(),p=[Math.max(0,Math.min(1,(e.clientX-b.left)/b.width)),Math.max(0,Math.min(1,(e.clientY-b.top)/b.height))];confirmGrid.checked=false;if(nameMode){applyHeader({x:p[0],y:p[1]});return}if(dayTap&&quad.length===4){const a=quad[0].map((x,i)=>(x+quad[1][i])/2),b=quad[3].map((x,i)=>(x+quad[2][i])/2),dx=b[0]-a[0],dy=b[1]-a[1],v=((p[0]-a[0])*dx+(p[1]-a[1])*dy)/(dx*dx+dy*dy);if(v<=bounds[dayTap-1]+.006||v>=1-(+count.value-dayTap)*.006){progress.textContent=T('Wskaż granice od góry do dołu.|Mark boundaries top to bottom.|Позначте межі згори вниз.');return}bounds[dayTap]=v;for(let i=dayTap+1;i<+count.value;i++)bounds[i]=v+(1-v)*(i-dayTap)/(+count.value-dayTap);dayTap++;if(dayTap>=+count.value)dayTap=0;progress.textContent=dayTap?T('Granica po dniu|Boundary after day|Межа після дня')+' '+dayTap:T('Sprawdź i potwierdź wszystkie granice.|Review and confirm all boundaries.|Перевірте і підтвердьте всі межі.');redrawBounds();draw();return}if(centerMode){if(centers.length===2)centers=[];centers.push(p);if(centers.length===2){quad=Scan128.centerQuad(centers[0],centers[1],Math.max(3,Math.min(40,+centerWidth.value||10))/100,+count.value)||[];if(quad.length===4)autoBounds();else progress.textContent=T('Wybierz pierwszy i ostatni dzień od góry do dołu.|Choose first and last day from top to bottom.|Оберіть перший і останній день згори вниз.')}else{progress.textContent=T('Teraz wskaż środek ostatniego dnia.|Now mark the last day center.|Тепер позначте центр останнього дня.');quad=[];draw()}return}if(quad.length===4){progress.textContent=T('Aby zmienić kolumnę, wybierz imię lub cztery rogi.|To change column, select name or four corners.|Щоб змінити колонку, оберіть ім’я або чотири кути.');return}quad.push(p);if(quad.length===4)autoBounds();else draw()};
  count.onchange=()=>{dayTap=0;resetBounds();if(anchor129){applyHeader(anchor129);return}if(centerMode){quad=[];centers=[]}if(quad.length===4)autoBounds();redrawBounds();draw();confirmGrid.checked=false};draw();
  action('Podgląd wycinków przed OCR|Preview crops before OCR|Перегляд фрагментів перед OCR',()=>{if(quad.length!==4){alert(T('Najpierw zaznacz kolumnę.|Select your column first.|Спочатку позначте колонку.'));return}previewCuts.replaceChildren();const source=pixels();for(let j=0;j<+count.value;j++){const row=el('div','scanRow126');row.append(el('small','',dateLabel(move(first.value,j))));const c=scanCanvas128(Scan128.crop(source,quad,bounds[j],bounds[j+1]));c.className='scanCrop126';row.append(c);previewCuts.append(row)}previewCuts.hidden=false},'scanPreview128','soft30');previewCuts=el('div');previewCuts.hidden=true;body.append(previewCuts);
  action('Zaproponuj granice dni ponownie|Suggest row boundaries again|Запропонувати межі днів знову',()=>{autoBounds();confirmGrid.checked=false},'scanAutoRows128','soft30');
  const lines=el('details','scanLines126');lines.append(el('summary','',T('Dopasuj granice wierszy|Adjust row boundaries|Налаштувати межі рядків')));const sliders=el('div');lines.append(sliders);body.append(lines);redrawBounds=()=>{sliders.replaceChildren();for(let j=1;j<bounds.length-1;j++){const l=el('label','field30',T('Granica po dniu|Boundary after day|Межа після дня')+' '+j),i=el('input');i.type='range';i.min=0;i.max=1000;i.step=1;i.value=Math.round(bounds[j]*1000);i.oninput=()=>{bounds[j]=Math.max(bounds[j-1]+.006,Math.min(bounds[j+1]-.006,+i.value/1000));i.value=Math.round(bounds[j]*1000);confirmGrid.checked=false;draw()};l.append(i);sliders.append(l)}};redrawBounds();
  action('Obróć zdjęcie|Rotate photo|Повернути фото',()=>{const c=el('canvas');c.width=src.height;c.height=src.width;const x=c.getContext('2d');x.translate(c.width,0);x.rotate(Math.PI/2);x.drawImage(src,0,0);src=c;sourcePixels=null;quad=[];centers=[];nameMode=true;header129=null;anchor129=null;confirmGrid.checked=false;draw()},'scanRotate126','soft30');
  action('Całe zdjęcie (tylko moja kolumna)|Use full photo (my column only)|Усе фото (лише моя колонка)',()=>{nameMode=false;header129=null;anchor129=null;quad=[[0,0],[1,0],[1,1],[0,1]];confirmGrid.checked=false;autoBounds()},'scanFull126','soft30');
  if(mem.quad)action('Użyj ostatniego zaznaczenia|Reuse last selection|Повторити останнє виділення',()=>{quad=mem.quad.map(p=>p.slice());centerMode=false;nameMode=false;header129=mem.header;anchor129=null;confirmGrid.checked=false;if(Scan128.validBounds(mem.bounds,+count.value)&&Math.abs((mem.aspect||0)-src.width/src.height)<.03){bounds=mem.bounds.slice();redrawBounds();draw()}else autoBounds()},'scanReuse126','soft30');
 }
 const confirmGrid=toggle(T('Data i granice dni są poprawne|Date and row boundaries are correct|Дата й межі рядків правильні'),false,()=>{});
 first.onchange=()=>{confirmGrid.checked=false;if(previewCuts){previewCuts.hidden=true;previewCuts.replaceChildren()}};if(!src)count.onchange=()=>{confirmGrid.checked=false};
 const progress=el('p','scanProgress126');progress.setAttribute('aria-live','polite');body.append(progress);if(src&&tryHeader129)tryHeader129();
 let running=false;const submit=action('Odczytaj i sprawdź|Read and review|Розпізнати й перевірити',async()=>{
  if(running)return;if(!validDate(first.value)||!validDate(move(first.value,+count.value-1))||!confirmGrid.checked||src&&(quad.length!==4||!Scan128.validBounds(bounds,+count.value))){alert(T('Sprawdź datę, zaznaczenie i potwierdź granice.|Check date, selection and confirm boundaries.|Перевірте дату, виділення й підтвердьте межі.'));return}
  if(src){const cross=(a,b,c)=>(b[0]-a[0])*(c[1]-b[1])-(b[1]-a[1])*(c[0]-b[0]);if(quad.some((p,i)=>cross(p,quad[(i+1)%4],quad[(i+2)%4])<=0.0001)){alert(T('Zaznacz rogi w podanej kolejności.|Select corners in the stated order.|Позначте кути в зазначеному порядку.'));return}}
  running=true;const lockedInputs=[...body.querySelectorAll('button,input,select')].map(e=>[e,e.disabled]);for(const [e] of lockedInputs)e.disabled=true;submit.disabled=true;const ticket=++scanSession126,scope=scanScope126(),active=()=>ticket===scanSession126&&dlg.open&&h.textContent==='Smart Scan'&&rev===state.rev&&scope===scanScope126()&&!masked;let worker=null;const entries=[],n=+count.value,md=mode.value,start=first.value,remember=learn.checked,selection=quad.map(p=>p.slice()),rowBounds=bounds.slice();
  try{
   let diagnostic=src?'notStarted':'manual',imageData=src?src.getContext('2d').getImageData(0,0,src.width,src.height):null;const learnedGlyphs=remember?mem.glyphs:[],mlGlyphs=remember?mem.mlGlyphs:[];let mlReady=false;if(src){progress.textContent=T('Ładuję lokalny ScanCore…|Loading local ScanCore…|Завантажую локальний ScanCore…');mlReady=await scanLoad129();if(mlReady){await scanLoad137();await scanLoad141();await scanLoad142();await scanLoad143()}if(!mlReady)progress.textContent=T('Model cyfr niedostępny — próbuję klasycznego OCR.|Digit model unavailable — trying classic OCR.|Модель цифр недоступна — пробую звичайне OCR.')}
   for(let j=0;j<n&&active();j++){
    const d=move(start,j),raw=imageData?Scan128.crop(imageData,selection,rowBounds[j],rowBounds[j+1]):null,crop=raw?scanCanvas128(raw):null,legacySignature=crop?scanSignature126(crop):null,signature=raw?Scan128.signature(Scan128.ink(raw)):null;
    let value={kind:'unknown'},groups=[],reads=[],reason=diagnostic,ml=null,options=[];
    if(raw){const mask=Scan128.ink(raw);const result=mlReady?{kind:'unknown',digits:[]}:Scan128.handwriting(mask,learnedGlyphs);groups=result.digits||[];let ensemble=null;if(mlReady){ensemble=Scan143.read(raw,mlGlyphs,Scan138.read(raw,mlGlyphs));ml=ensemble.ml;options=ensemble.options}const mlValue=ensemble?.value||null;const exact=remember&&signature?SmartScan126.suggest(mem.patterns,signature):null;
     if(exact&&(!ml?.annotation||['off','l4','leave'].includes(exact.kind))){value=exact;reason='learned'}else if(ml?.annotation){value={kind:'unknown',annotation:true};reason='annotation'}else if(mlValue&&mlValue.kind!=='unknown'){value=mlValue;reason='model'}else if(mlReady){reason='uncertain';value=mlValue||{kind:'unknown'}}else if(result.kind==='off')value={kind:'off',source:'shape'};
     else{
      if(diagnostic==='notStarted'){progress.textContent=T('Ładuję lokalny silnik OCR…|Loading local OCR…|Завантажую локальне OCR…');try{worker=await scanWorker126();diagnostic='ready'}catch(e){diagnostic='unavailable';console.warn('Smart Scan: OCR initialization failed',e?.name||'Error')}reason=diagnostic}
      const recognize=async(pic,psm)=>{if(!worker||!pic)return '';try{await worker.setParameters({tessedit_pageseg_mode:String(psm)});let timer;let a;try{a=await Promise.race([worker.recognize(scanCanvas128(pic)),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('OCR timeout')),12000)})])}finally{clearTimeout(timer)}return String(a.data.text||'').trim().slice(0,80)}catch{reason='error';diagnostic='error';const broken=worker;worker=null;if(broken)broken.terminate().catch(()=>{});return ''}};
      if(worker){let all=await recognize(Scan128.raster(Scan128.clean(Scan128.ink(raw))),6);if(all)reads.push(all);value=Scan128.safeRaw(all,Scan128.ink(raw),result,SmartScan126.parse);if(value.kind==='unknown'&&Scan128.components(Scan128.clean(Scan128.ink(raw)),7).length===1){const mark=await recognize(Scan128.raster(Scan128.clean(Scan128.ink(raw))),7);if(mark)reads.push(mark);const v=Scan128.safeRaw(mark,Scan128.ink(raw),result,SmartScan126.parse);if(v.kind==='off')value=v}
       if(value.kind==='unknown'){
       const parts=result.parts||[],values=[];
       for(let i=0;i<parts.length;i++){const learned=Scan128.fromLearned(groups[i]||[],learnedGlyphs);let r=await recognize(Scan128.compose(parts[i],groups[i]),8);if(r)reads.push(r);let m=/^\d{3,4}$/.test(r)&&r.length===groups[i]?.length?SmartScan126.minute(r):null;values.push(learned??m)}
       if(values.length===2&&values.every(x=>x!==null)&&values[0]!==values[1])value={kind:'work',a:values[0],b:values[1],source:'parts'};
       else if(values.length===2&&values.some(x=>x!==null))value={kind:'work',a:values[0],b:values[1],source:'partial'};
       else if(values.length===1&&values[0]!==null)value={kind:'start',a:values[0],source:'parts'};
      }}
      // Corrected glyphs can also provide proposals when the OCR engine is unavailable.
      if(value.kind==='unknown'&&groups.length){const vs=groups.map(g=>Scan128.fromLearned(g,learnedGlyphs));if(vs.length===2&&vs.every(x=>x!==null)&&vs[0]!==vs[1])value={kind:'work',a:vs[0],b:vs[1],learned:true};else if(vs.length===1&&vs[0]!==null)value={kind:'start',a:vs[0],learned:true}}
     }
     if(remember&&signature){const learned=SmartScan126.suggest(mem.patterns,signature)||((value.kind==='unknown'&&legacySignature)?SmartScan126.suggest(mem.patterns,legacySignature):null);if(learned&&(!ml?.annotation||['off','l4','leave'].includes(learned.kind)))value=learned}
    }
    if(value.kind==='work'&&md==='plan')value.kind='plan';
    entries.push({...value,day:d,rate:scanRate126(d),selected:false,crop,signature,groups,reads,reason,ml,raw,options});progress.textContent=T('Odczyt dnia|Reading day|Розпізнавання дня')+' '+(j+1)+' / '+n;await new Promise(r=>setTimeout(r,0))
   }
   if(active())scanReview126(Scan139.context(entries,remember?mem.coreExamples:[]),md,()=>scanSetup126(src,parent),remember?{scope,quad:src?selection:mem.quad,bounds:src?rowBounds:mem.bounds,aspect:src?src.width/src.height:mem.aspect,patterns:mem.patterns,glyphs:mem.glyphs,mlGlyphs:mem.mlGlyphs,coreExamples:mem.coreExamples,header:header129||mem.header}:null)

  }finally{if(worker)try{await worker.terminate()}catch{}running=false;for(const [e,disabled] of lockedInputs)e.disabled=disabled;submit.disabled=false}
 },'scanRead126');
}
function scanCanvas128(pic){const c=el('canvas');c.width=pic.width;c.height=pic.height;const x=c.getContext('2d'),out=x.createImageData(pic.width,pic.height);out.data.set(pic.data);x.putImageData(out,0,0);return c}
async function scanWorker126(){
 const timeout=(promise,ms)=>new Promise((resolve,reject)=>{let id=setTimeout(()=>reject(Error('OCR timeout')),ms);promise.then(v=>{clearTimeout(id);resolve(v)},e=>{clearTimeout(id);reject(e)})});
 if(!window.Tesseract){if(!scanScript126)scanScript126=new Promise((resolve,reject)=>{const s=el('script');s.src=new URL('ocr126/tesseract.min.js',document.baseURI).href;s.onload=resolve;s.onerror=()=>{scanScript126=null;s.remove();reject(Error('OCR'))};document.head.append(s)});try{await timeout(scanScript126,15000)}catch(e){scanScript126=null;throw e}}
 const path=s=>new URL('ocr126/'+s,document.baseURI).href;
 const init=window.Tesseract.createWorker('eng',1,{workerPath:path('worker.min.js'),corePath:path('tesseract-core-lstm.js'),langPath:path(''),workerBlobURL:false,cacheMethod:'none',gzip:true});let w;
 try{w=await timeout(init,35000);await w.setParameters({tessedit_pageseg_mode:'6',tessedit_char_whitelist:'0123456789:./-xXLlUu '});return w}catch(e){if(w)await w.terminate();else init.then(x=>x.terminate()).catch(()=>{});throw e}
}

function scanInk126(c,blue){const o=el('canvas');o.width=c.width;o.height=c.height;const x=o.getContext('2d');x.drawImage(c,0,0);const d=x.getImageData(0,0,o.width,o.height);for(let i=0;i<d.data.length;i+=4){const r=d.data[i],g=d.data[i+1],b=d.data[i+2],v=blue?Math.max(0,255-Math.max(0,b-Math.min(r,g)-7)*12):Math.max(0,Math.min(255,(.3*r+.59*g+.11*b-95)*2.5));d.data[i]=d.data[i+1]=d.data[i+2]=v}x.putImageData(d,0,0);return o}
function scanSignature126(c){const ink=scanInk126(c,true),x=ink.getContext('2d'),d=x.getImageData(0,0,ink.width,ink.height).data;let l=ink.width,r=0,t=ink.height,b=0;for(let y=0;y<ink.height;y++)for(let z=0;z<ink.width;z++)if(d[(y*ink.width+z)*4]<140){l=Math.min(l,z);r=Math.max(r,z);t=Math.min(t,y);b=Math.max(b,y)}if(r-l<6||b-t<5)return null;const small=el('canvas');small.width=16;small.height=12;const s=small.getContext('2d');s.drawImage(ink,l,t,r-l+1,b-t+1,0,0,16,12);const p=s.getImageData(0,0,16,12).data;let h='';for(let i=0;i<192;i+=4){let a=0;for(let j=0;j<4;j++)a=(a<<1)+(p[(i+j)*4]<215?1:0);h+=a.toString(16)}return h}
function scanReview126(entries,mode,back,memory){
 screen('scan',back);note('Sprawdź zdjęcie, rodzaj i godziny każdego dnia. Nieobecności wymagają osobnego zatwierdzenia w odpowiednim module. Nowe wpisy nie obejmują napiwków.|Review photo, type and times for every day. Absences need separate confirmation in their module. New entries exclude tips.|Перевірте фото, тип і час кожного дня. Відсутності підтверджуються окремо. Нові записи без чайових.');
 const recognized=entries.filter(e=>e.kind!=='unknown').length;note(T('Propozycje odczytu|Reading suggestions|Пропозиції розпізнавання')+': '+recognized+'/'+entries.length+'. '+T('Wybierz tylko sprawdzone dni. Puste lub częściowe odczyty możesz uzupełnić ręcznie.|Select only reviewed days. Complete empty or partial readings manually.|Оберіть тільки перевірені дні. Заповніть порожні або часткові записи вручну.'));if(entries.some(e=>e.reason==='unavailable'||e.reason==='error'))note('Silnik OCR niedostępny lub przerwał odczyt. Sprawdź aktualizację aplikacji i połączenie, potem spróbuj ponownie. Wycinki nadal działają.|OCR unavailable or interrupted. Check the update and network, then retry. Crops still work.|OCR недоступне або перерване. Перевірте оновлення та мережу, потім повторіть. Фрагменти фото доступні.');
 const labels=scanKinds126(),statuses={skip:'—',duplicate:T('Już zapisano|Already saved|Вже записано'),added:T('Nowy wpis|New entry|Новий запис'),updated:T('Aktualizacja|Update|Оновлення'),pending:T('Do uzupełnienia|To complete|До заповнення'),invalid:T('Sprawdź godzinę lub stawkę|Check time or rate|Перевірте час або ставку'),future:T('Praca jeszcze się nie skończyła|Work has not ended|Робота ще не завершена'),conflict:T('Kolizja z istniejącymi danymi|Existing data conflict|Конфлікт з даними'),limit:T('Limit kolejki|Queue limit|Ліміт черги')};
 const statusNodes=[],rowEditors=[];
 for(const e of entries){
  const card=el('section','scanRow126'),title=el('label','check30',dateLabel(e.day)),sel=el('input');sel.type='checkbox';sel.checked=e.selected;title.append(sel);card.append(title);if(e.crop){e.crop.className='scanCrop126';card.append(e.crop)}if(e.blank)card.append(el('small','',T('Puste pole — nie oznacza dnia wolnego.|Empty cell — not a day off.|Порожня клітинка — не вихідний.')));if(e.annotation)card.append(el('small','',T('Możliwe oznaczenie nieobecności lub dwie adnotacje — sprawdź zdjęcie.|Possible absence or multiple annotations — check the image.|Можлива відсутність або кілька позначок — перевірте фото.')));if(e.source==='partial'||e.source==='ml-partial')card.append(el('small','',T('Odczyt częściowy — uzupełnij brakującą godzinę|Partial reading — fill the missing time|Часткове розпізнавання — заповніть час')));if(e.reads?.length)card.append(el('small','scanRaw128',T('Surowy odczyt|Raw OCR|Сире OCR')+': '+e.reads.join(' · ')));if(e.learned)card.append(el('small','',T('Podpowiedź z wcześniejszej korekty|Suggestion from earlier correction|Підказка з попереднього виправлення')));
  const prior=(()=>{const w=work(),p=SmartScan126.data(w).pending.find(x=>x.day===e.day&&x.kind==='start'),plans=w.plans.filter(x=>x.day===e.day),actual=state.rows.filter(x=>x.day===e.day);return {p,plans,actual,mark:state.look.marks32?.[e.day]}})();const cmp=el('small','scanRaw128');if(prior.p||prior.plans.length||prior.actual.length||prior.mark){cmp.textContent=[prior.mark===3?'L4':prior.mark===2?T('Zapisany urlop|Saved leave|Збережена відпустка'):prior.mark===1?T('Zapisany dzień wolny|Saved day off|Збережений вихідний'):'',prior.p?T('Oczekujące rozpoczęcie|Pending start|Очікуваний початок')+': '+clock(prior.p.a):'',...prior.plans.map(x=>T('Grafik|Plan|Графік')+': '+clock(x.a)+'–'+clock(x.b)),...prior.actual.map(x=>T('Zapisana praca|Saved work|Збережена робота')+': '+clock(x.a)+'–'+clock(x.b))].filter(Boolean).join(' · ');card.append(cmp)}
  const candidate=el('small','scanRaw128');const showCandidate=()=>{candidate.textContent=e.verificationWithheld?T('Verify: odczyt niepewny — sprawdź zdjęcie|Verify: uncertain reading — check the image|Verify: непевне розпізнавання — перевірте фото'):e.verificationPrefill?T('Verify: sprawdź proponowaną godzinę|Verify: check the suggested time|Verify: перевірте запропонований час'):e.fusionPrefill?T('Fusion: sprawdź proponowaną godzinę|Fusion: check the suggested time|Fusion: перевірте запропонований час'):e.ml?.parts?.length?T('Odczyt modelu do sprawdzenia|Model reading to check|Розпізнавання для перевірки')+': '+e.ml.parts.map(p=>p?p.text:'?').join(' / '):'';candidate.hidden=!candidate.textContent};showCandidate();card.append(candidate);
  const type=el('select');for(const [k,v] of Object.entries(labels))type.add(new Option(v,k));type.value=e.kind;type.setAttribute('aria-label',dateLabel(e.day)+' '+T('Rodzaj|Type|Тип'));card.append(type);
  const fields=el('div','scanFields126');
  const input=(label,value,type)=>{const l=el('label','field30',T(label)),i=el('input');i.type=type;if(type==='text')i.inputMode='decimal';i.value=value;l.append(i);fields.append(l);return [l,i]};
  const [al,a]=input('Od|From|З',Number.isInteger(e.a)?clock(e.a):'','time'),[bl,b]=input('Do|To|До',Number.isInteger(e.b)?clock(e.b):'','time'),[rl,rate]=input('Stawka za godzinę|Hourly rate|Погодинна ставка',e.rate===null?'':(e.rate/100).toFixed(2),'text');card.append(fields);const status=el('small','scanStatus126');statusNodes.push(status);card.append(status);body.append(card);window.DateRoll667?.attach(a,true);window.DateRoll667?.attach(b,true);
  function update(){e.selected=sel.checked;e.kind=type.value;e.a=a.value?SmartScan126.minute(a.value):null;e.b=b.value?SmartScan126.minute(b.value):null;const t=P.term(work(),e.day),fixed=t&&t.mode!=='hour'||Driver15.fixedDay?.(e.day);const raw=rate.value.trim().replace(',','.');e.rate=fixed?0:/^\d+(\.\d{1,2})?$/.test(raw)?Math.round(+raw*100):null;al.hidden=!['start','plan','work'].includes(e.kind);bl.hidden=!['plan','work'].includes(e.kind);rl.hidden=e.kind!=='work'||!!fixed;rate.setAttribute('aria-label',T(t?.gross?'Stawka brutto|Gross rate|Ставка брутто':'Stawka netto|Net rate|Ставка нетто'));if(e.kind==='start')delete e.b}
  const useStart=prior.p?.a??(prior.plans.length===1?prior.plans[0].a:null);if(Number.isInteger(useStart)&&e.kind!=='off'&&e.kind!=='l4'&&e.kind!=='leave'){const x=btn(T('Użyj zapisanego rozpoczęcia|Use saved start|Використати збережений початок'),()=>{type.value=mode==='plan'?'plan':'work';a.value=clock(useStart);sel.checked=true;update();confirmAll.checked=false;preview()},'', 'soft30');card.append(x)}
  const alternatives=el('div','scanRaw128');card.append(alternatives);
  function showAlternatives(){alternatives.replaceChildren();if(e.annotation||!e.options?.length)return;for(let i=0;i<e.options.length;i++){const filled=Number.isInteger(i?e.b:e.a);const list=filled?(i===0&&e.kind==='start'&&!e.selected?e.options[i]?.filter(v=>(v.learning||v.fusion||e.fusionPrefill)&&v.minute!==e.a):[]):e.options[i];if(!list?.length)continue;const line=el('div');line.append(el('small','',i?T('Możliwe zakończenie (sprawdź)|Possible end (verify)|Можливий кінець (перевірте)'):T('Możliwe rozpoczęcie (sprawdź)|Possible start (verify)|Можливий початок (перевірте)')));for(const v of list){const x=btn(clock(v.minute)+(v.recovery?' · Recovery':v.verifiedModel?' · Verify':v.trained?' · Precision':v.fusion?' · Fusion':v.context?' · '+T('podobny zapis|similar writing|подібний запис'):''),()=>{if(type.value==='unknown'||type.value==='start'&&i)type.value=e.options.length===1?'start':mode==='plan'?'plan':'work';(i?b:a).value=clock(v.minute);sel.checked=true;update();confirmAll.checked=false;preview();showAlternatives()},'', 'soft30');x.setAttribute('aria-label',(i?T('Do|To|До'):T('Od|From|З'))+' '+clock(v.minute));line.append(x)}alternatives.append(line)}}
  showAlternatives();
  rowEditors.push({e,apply(v,ml,options){e.fusionPrefill=!!v.fusionPrefill;e.verificationPrefill=!!v.verificationPrefill;e.verificationWithheld=!!v.verificationWithheld;e.ml=ml;e.options=options;Object.assign(e,v);type.value=v.kind;a.value=Number.isInteger(v.a)?clock(v.a):'';b.value=Number.isInteger(v.b)?clock(v.b):'';sel.checked=false;update();showCandidate();showAlternatives()}});
  update();for(const i of [sel,type,a,b,rate])i.onchange=()=>{if(i===type&&type.value!=='unknown'||(i===a||i===b)&&type.value!=='unknown')sel.checked=true;update();confirmAll.checked=false;preview();showAlternatives()}
 }
 const info=el('p','scanProgress126');body.append(info);const confirmAll=toggle(T('Potwierdzam wszystkie wybrane dni, godziny i stawki|I confirm all selected days, hours and rates|Підтверджую всі вибрані дні, години і ставки'),false,()=>preview());
 function model(){const now=new Date();return SmartScan126.propose({work:work(),rows:state.rows,marks:state.look.marks32,today:day(),nowMinute:now.getHours()*60+now.getMinutes()},entries,mode)}
 function preview(){const p=model();p.results.forEach((s,i)=>{const e=entries[i];statusNodes[i].textContent=statuses[s]+(['work','plan'].includes(e.kind)&&Number.isInteger(e.a)&&Number.isInteger(e.b)&&e.a!==e.b?' · '+duration((e.b-e.a+1440)%1440)+(e.b<e.a?' (+1)':''):'');statusNodes[i].dataset.state=s});const mins=kind=>entries.reduce((n,e,i)=>n+(e.selected&&e.kind===kind&&['added','updated'].includes(p.results[i])&&Number.isInteger(e.a)&&Number.isInteger(e.b)?(e.b-e.a+1440)%1440:0),0);info.textContent=entries.filter(e=>e.selected).length+' '+T('wybrane dni|selected days|вибрані дні')+' · '+p.changes.length+' '+T('zmian w danych|data changes|змін у даних')+' · '+T('Nowa praca|New work|Нова робота')+': '+duration(mins('work'))+' · '+T('Plan|Plan|План')+': '+duration(mins('plan'));saveButton.disabled=!confirmAll.checked||!p.ok||!p.changes.length}
 const saveMemory=(results=null)=>{if(!memory||memory.scope!==scanScope126()||!confirmAll.checked)return;let count=0;for(let i=0;i<entries.length;i++){const e=entries[i];if(!e.selected||results&&!['added','updated','pending','duplicate'].includes(results[i])||e.kind==='unknown'||!e.signature)continue;if(['start','work','plan'].includes(e.kind)&&(!Number.isInteger(e.a)||e.kind!=='start'&&(!Number.isInteger(e.b)||e.a===e.b)))continue;count++;memory.patterns=SmartScan126.learn(memory.patterns,e.signature,e);memory.coreExamples=Scan139.learned(memory.coreExamples,e);if(['start','work','plan'].includes(e.kind)){memory.glyphs=Scan128.learnGlyphs(memory.glyphs,e.groups,e.kind==='start'?[e.a]:[e.a,e.b]);memory.mlGlyphs=Scan129.learn(memory.mlGlyphs,e.ml?.parts,e.kind==='start'?[e.a]:[e.a,e.b])}}if(!count)return false;try{localStorage.setItem(memory.scope,JSON.stringify({patterns:memory.patterns,quad:memory.quad,bounds:memory.bounds,aspect:memory.aspect,glyphs:memory.glyphs,mlGlyphs:memory.mlGlyphs,coreExamples:memory.coreExamples,header:memory.header}));return true}catch{return false}};
 const saveButton=action('Zapisz potwierdzone wpisy|Save confirmed entries|Зберегти підтверджені записи',()=>{const p=model();if(!confirmAll.checked||!p.ok||!p.changes.length)return;scanCommit126(p,entries.find(e=>e.selected)?.day||selected,()=>saveMemory(p.results))},'scanSave126');
 if(memory&&entries.some(e=>e.raw))action('Naucz z wybranych dni i ponów pozostałe|Learn selected days and retry the others|Навчити з вибраних днів і повторити інші',async()=>{if(!confirmAll.checked){alert(T('Najpierw potwierdź wybrane korekty.|Confirm selected corrections first.|Спочатку підтвердьте вибрані виправлення.'));return}if(!saveMemory()){alert(T('Brak prawidłowych korekt do nauki.|No valid corrections to learn.|Немає правильних виправлень для навчання.'));return}if(!await scanLoad129())return;await scanLoad137();await scanLoad141();await scanLoad142();await scanLoad143();const scope=memory.scope,ticket=scanSession126,revision=state.rev;for(const row of rowEditors){if(scope!==scanScope126()||ticket!==scanSession126||revision!==state.rev||!dlg.open||h.textContent!=='Smart Scan'||masked)return;if(row.e.selected||!row.e.raw)continue;const next=Scan143.read(row.e.raw,memory.mlGlyphs,Scan138.read(row.e.raw,memory.mlGlyphs)),v=next.value;if(v.kind==='work'&&mode==='plan')v.kind='plan';if(v.kind!=='unknown'||row.e.kind==='unknown'||v.verificationWithheld&&row.e.kind==='start')row.apply(v,next.ml,next.options);await new Promise(r=>setTimeout(r,0))}if(scope!==scanScope126()||ticket!==scanSession126||revision!==state.rev||!dlg.open||h.textContent!=='Smart Scan'||masked)return;const reviewed=Scan139.context(entries,memory.coreExamples);for(let i=0;i<rowEditors.length;i++){const row=rowEditors[i];if(!row.e.selected&&reviewed[i]!==row.e)row.apply(reviewed[i],reviewed[i].ml,reviewed[i].options)}confirmAll.checked=false;preview();alert(T('Ponowiono propozycje. Sprawdź je przed zapisaniem.|Suggestions retried. Review before saving.|Пропозиції повторено. Перевірте перед збереженням.'))},'scanRetry129','soft30');
 if(memory)action('Zapamiętaj korekty bez importu|Learn corrections without importing|Запам’ятати виправлення без імпорту',()=>{if(!confirmAll.checked){alert(T('Najpierw potwierdź wybrane korekty.|Confirm selected corrections first.|Спочатку підтвердьте вибрані виправлення.'));return}if(saveMemory())alert(T('Zapamiętano lokalnie. Dane pracy nie zmieniły się.|Saved locally. Work records unchanged.|Збережено локально. Дані роботи не змінено.'));else alert(T('Nie udało się zapisać wzorców.|Could not save patterns.|Не вдалося зберегти шаблони.'))},'scanLearn128','soft30');
 preview()
}

// Live Work. Civil minutes match the shift editor and payroll, even across midnight.
// A draft belongs to this account's protected local DB and to one workplace.
const live212=(()=>{
 const key='live212',scope=()=>P.scope167(work()),sameStore=handle=>!!handle&&handle===db&&handle.name===localName+accountSuffix();
 const now=()=>{const t=new Date();return offset(iso(t))+60*t.getHours()+t.getMinutes()};
 const dateAt=n=>new Date(n*60000).toISOString().slice(0,10),minute=n=>((n%1440)+1440)%1440;
 const time=n=>clock(minute(n)),when=n=>dateAt(n)+' · '+time(n);
 const pauseLabel=T('Przerwa|Break|Перерва'),resumeLabel=T('Wznów|Resume|Продовжити'),finishLabel=T('Fajrant!|Finish|Завершити');
 const startLabel=T('Rozpocznij pracę|Start work|Почати роботу');
 const changed=T('Pomiar lub dane zmieniły się. Otwórz ponownie.|Timing or data changed. Reopen this view.|Відлік або дані змінилися. Відкрийте знову.');
 const failed=T('Nie udało się odczytać lub zapisać pomiaru na tym urządzeniu. Spróbuj ponownie.|Could not read or save timing on this device. Try again.|Не вдалося прочитати або зберегти відлік на цьому пристрої. Повторіть спробу.');
 const invalid=T('Sprawdź koniec pracy. Zmiana musi już trwać i mieć mniej niż 24 godziny.|Check the end time. The shift must have started and last less than 24 hours.|Перевірте час завершення. Зміна має вже початися й тривати менше 24 годин.');
 const overdue=T('Minęły 24 godziny. Wybierz Fajrant! i podaj koniec w pierwszej dobie zmiany.|24 hours elapsed. Tap Finish and enter a time within the first day of the shift.|Минуло 24 години. Натисніть Завершити й укажіть час у межах першої доби зміни.');
 const noRate=T('Bez stawki · tylko czas|No rate · time only|Без ставки · лише час');
 const absent=(l,w,p)=>!!(l.marks32?.[p.d]&&!(l.marks32[p.d]===2&&window.Leave121?.partial(w,p.d)&&!Leave121.overlaps(w,p))||l.l4105?.entries?.some(e=>e.start<=p.d&&e.end>=p.d));
 const conflict=T('Sprawdź wpisy, grafik i nieobecności w kalendarzu. Pomiar pozostaje aktywny.|Check entries, plans and absences in the calendar. Your timer is still active.|Перевірте записи, графік і відсутності в календарі. Відлік триває.');
 const untilDay=d=>dateAt(d.start),paused=d=>d?.pauses.at(-1)?.[1]===null;
 let active=null,loaded=null,handle=null,readToken=0,pending=false,ready=false,timeout,stale=false;
 let bar,startButton,info,detail,pauseButton,finishButton,lastCalc=null;
 const validSpan=n=>Number.isSafeInteger(n)&&n>=offset('1900-01-01')&&n<offset('2100-01-01');
 function drafts(value){
  if(value===undefined)return [];
  if(!Array.isArray(value)||!value.every(d=>{
   if(!d||typeof d.scope!=='string'||typeof d.id!=='string'||!validSpan(d.start)||!Array.isArray(d.pauses)||d.pauses.length>1440)return false;
   let t=d.start;
   return d.pauses.every(pair=>{
    if(!Array.isArray(pair)||pair.length!==2)return false;
    const [a,b]=pair;if(!validSpan(a)||a<t||b!==null&&(!validSpan(b)||b<a))return false;
    t=b===null?Infinity:b;return true
   })
  })||new Set(value.map(x=>x.scope)).size!==value.length)throw Error(failed);
  // A new installation may not yet have a saved workplace. Its default
  // name changes with the UI language; only reconcile an unambiguous draft.
  const defaults219=['Moja praca','My job','Моя робота'],s=scope();
  if(defaults219.includes(s)&&!value.some(d=>d.scope===s)&&!work().others.some(o=>defaults219.includes(P.scope167(o.w)))){
   const old=value.filter(d=>defaults219.includes(d.scope));
   if(old.length===1)return value.map(d=>d===old[0]?{...d,scope:s}:d)
  }
  return value
 }
 function localChange(store,d,next,abort){
  const k=loaded,ref=handle,req=store.get(key);
  req.onsuccess=()=>{
   try{
    if(!sameStore(ref)||k!==scope()||stopped||exiting)return abort();
    const all=drafts(req.result),old=all.find(x=>x.scope===k)||null;
    if(JSON.stringify(old)!==JSON.stringify(d))return abort();
    const keep=all.filter(x=>x.scope!==k);
    if(next)keep.push(next);
    if(keep.length)store.put(keep,key);else store.delete(key)
   }catch{abort()}
  }
 }
 function restore(){
  if(!sameStore(db)||pending||stopped||exiting)return;
  const ref=db,k=scope(),token=++readToken;
  if(handle!==ref||loaded!==k){active=null;lastCalc=null;ready=false;handle=ref;loaded=k;paint()}
  const current=()=>sameStore(ref)&&token===readToken&&k===scope()&&!pending&&!stopped&&!exiting;
  const fail=()=>{if(current()){stale=true;ready=false;paint()}};
  try{
   const tx=ref.transaction('data'),req=tx.objectStore('data').get(key);
   tx.onabort=fail;
   tx.oncomplete=()=>{
    if(!current())return;
    try{const before217=!!active;active=drafts(req.result).find(x=>x.scope===k)||null;stale=false;ready=true;paint();if(active||before217)refreshSmart654()}catch{fail()}
   }
  }catch{fail()}
 }
 function writable(){
  return !pending&&!masked&&!recovering645&&!smartBlocked116()&&sameStore(handle)&&scope()===loaded&&ready
 }
 function change(d,next){
  if(!writable())return;
  const token=++readToken;pending=true;paint();
  const fail=()=>{pending=false;restore();if(!document.hidden&&!stopped&&!exiting)alert(failed)};
  try{
   const tx=handle.transaction('data','readwrite');
   localChange(tx.objectStore('data'),d,next,()=>tx.abort());
   tx.onabort=fail;
   tx.oncomplete=()=>{
    pending=false;
    if(token!==readToken||scope()!==loaded||!sameStore(handle))return restore();
    active=next;lastCalc=null;paint();if(!d||!next)refreshSmart654()
   }
  }catch{fail()}
 }
 function start(){
  if(stale){restore();alert(failed);return}
  if(!writable())return;
  if(active)return review(active);
  const a=now();
  if(absent(state.look,work(),{d:dateAt(a),a:minute(a),b:minute(a)+1})){
   alert(T('Ten termin pokrywa się z dniem wolnym lub nieobecnością. Sprawdź kalendarz.|This time overlaps a day off or absence. Check your calendar.|Цей час збігається з вихідним чи відсутністю. Перевірте календар.'));return
  }
  if(state.rows.some(r=>{const [l,h]=range(r);return r.only50?r.day===dateAt(a):l<=a&&a<h})){alert(conflict);return}
  change(null,{scope:scope(),id:crypto.randomUUID(),start:a,pauses:[]})
 }
 function pause(){
  const d=active;if(!d||!writable())return;
  const t=now(),n=structuredClone(d);
  if(t<d.start||t-d.start>=1440||t<(d.pauses.at(-1)?.[1]??d.pauses.at(-1)?.[0]??d.start)){alert(invalid);return}
  if(paused(d)){if(n.pauses.at(-1)[0]===t)n.pauses.pop();else n.pauses.at(-1)[1]=t}
  else if(n.pauses.at(-1)?.[1]===t)n.pauses.at(-1)[1]=null;
  else n.pauses.push([t,null]);
  change(d,n)
 }
 function spans(d,end){
  const result=[];let cursor=d.start;
  for(const [a,b] of d.pauses){
   if(a>=end)break;
   if(cursor<a)result.push([cursor,a]);
   cursor=Math.min(b??end,end);if(cursor===end)break
  }
  if(cursor<end)result.push([cursor,end]);return result
 }
 const rateAt=d=>{const t=P.term(work(),d);return t?.mode==='hour'?t.rate:state.rate};
 const perShift=d=>{const t=P.term(work(),d);return t?.mode==='day'&&['shift','start'].includes(t.dayBasis167)};
 function keepPaid(d,end){
  return perShift(untilDay(d))||perShift(dateAt(end-1))
 }
 function calculate(d,end,paid,rate,tip){
  if(!validSpan(end)||end<=d.start||end-d.start>=1440||end>now())throw Error(invalid);
  const w=work(),l=state.look,periods=spans(d,end),worked=periods.reduce((n,[a,b])=>n+b-a,0),rest=end-d.start-worked;
  const chunks=paid?[[d.start,end]]:periods;
  if(!chunks.length)throw Error(T('Brak minut pracy po odjęciu przerw.|No work time after subtracting breaks.|Немає робочого часу після віднімання перерв.'));
  const stamp=Date.now(),rows=chunks.map(([a,b],i)=>({id:stamp+i,day:dateAt(a),a:minute(a),b:minute(b),rate:P.term(w,dateAt(a))?.mode==='hour'?rateAt(dateAt(a)):rate??rateAt(dateAt(a)),tip:i?0:tip}));
  const pieces=rows.flatMap(parts),dates=new Set(pieces.map(p=>p.d));
  if(pieces.some(p=>absent(l,w,p)))throw Error(conflict);
  const matches=r=>{const [a,b]=range(r);return chunks.some(([x,y])=>a<y&&b>x)};
  if(state.rows.some(r=>r.only50?dates.has(r.day):matches(r)))throw Error(conflict);
  const plans=P.pending651(w.plans,state.rows).filter(matches);
  if(plans.length>1)throw Error(conflict);
  let link=null;
  if(plans.length){
   const p=plans[0],[a,b]=range(p),index=w.plans.indexOf(p);
   if(P.planProjection([p],state.rows).blocked.has(p))throw Error(conflict);
   const shift=rows.find((r,i)=>a<chunks[i][1]&&b>chunks[i][0]);
   link=P.linkPlan651(w,state.rows,index,p,shift);
   if(!link)throw Error(conflict)
  }
  const combined=[...state.rows,...rows],ledger=P.book(link||w,combined,l.driver15,l.l4105,l.marks32);
  let net=0;for(const k of new Set([...dates].map(d=>d.slice(0,7))))net+=ledger.get(k).net-summary(k).net;
  return {rows,rest,net,workTime:paid?end-d.start:worked,tip,link,plan:plans[0],change:{rows:combined,...(link?{look:{...l,work30:link}}:{}),...(rate!==null&&!P.term(w,untilDay(d))?{rate}:{})}}
 }
 function missingRate219(m){
  return m.rows.some(r=>!r.rate&&(P.term(work(),r.day)?.mode??'hour')==='hour'&&!Driver15.fixedDay(r.day))
 }
 function showPay(m){
  const tips=m.tip?' + '+money(m.tip)+' '+T('napiwków|tips|чайових'):'';
  const base=T('Szac. netto|Est. net|Нетто ≈')+' '+money(m.net);
  if(missingRate219(m))return !m.net&&!tips?noRate:T('Brak stawki godzinowej|No hourly rate|Немає погодинної ставки')+' · '+base+tips;
  if(!m.net&&m.rows.every(r=>{const t=P.term(work(),r.day);return Driver15.fixedDay(r.day)||t?.mode==='fixed'&&t.rate>0}))return T('W ramach pensji stałej|Covered by fixed salary|У межах фіксованої зарплати')+tips;
  return base+tips
 }
 function tick(){
  clearTimeout(timeout);
  const d=active;
  if(!d||!ready||masked||document.hidden||!sameStore(handle)||scope()!==loaded||stopped||exiting||bar.hidden)return;
  const t=now();
  const durationText=duration(Math.max(0,t-d.start));
  const tag=paused(d)?pauseLabel:T('W pracy|Working|На роботі');
  info.textContent=tag+' · '+time(d.start)+' · '+durationText;
  if(t<d.start||t-d.start>=1440){detail.textContent=t<d.start?invalid:overdue;pauseButton.disabled=true;return}
  if(t===d.start)detail.textContent=showPay({net:0,rows:[{rate:rateAt(untilDay(d)),day:untilDay(d)}]});
  else{
   try{
    if(lastCalc?.state!==state||lastCalc?.minute!==t||lastCalc?.draft!==d){
     const {net,rest,workTime,rows}=calculate(d,t,keepPaid(d,t),null,0);
     lastCalc={state,minute:t,rate:state.rate,draft:d,value:{net,rest,workTime,rows}}
    }
    const m=lastCalc.value;
    info.textContent=tag+' · '+time(d.start)+' · '+duration(m.workTime);
    detail.textContent=showPay(m)+(m.rest?' · '+pauseLabel+' '+duration(m.rest):'')
   }catch(e){detail.textContent=e.message}
  }
  timeout=setTimeout(tick,60050-Date.now()%60000)
 }
 function paint(){
  if(!bar)return;
  clearTimeout(timeout);
  const available=!masked&&sameStore(handle)&&loaded===scope()&&!stopped&&!exiting;
  bar.hidden=!available||!ready||!active;
  startButton.hidden=!available||!bar.hidden;startButton.disabled=pending||!ready&&!stale;
  const q=$('liveQuick212');if(q){q.disabled=startButton.disabled;q.hidden=!available;q.textContent='Live Work · '+(active?finishLabel:startLabel)}
  if(bar.hidden){info.textContent='';detail.textContent='';return}
  pauseButton.textContent=paused(active)?resumeLabel:pauseLabel;
  finishButton.disabled=pauseButton.disabled=pending;
  tick()
 }
 function refresh(){
  if(!bar){
   startButton=btn('▶ '+T('Start|Start|Старт'),e=>{e.stopPropagation();guard(start)},'liveStart212');
   startButton.setAttribute('aria-label',startLabel+' · Live Work');startButton.title=startLabel;
   payActions656.insertBefore(startButton,payEdit656);
   bar=el('div','live212');bar.id='liveCard212';bar.onclick=e=>e.stopPropagation();
   info=el('strong');detail=el('span');
   pauseButton=btn(pauseLabel,pause,'livePause212');
   finishButton=btn(finishLabel,()=>review(active),'liveFinish212','primary');
   bar.append(info,detail,pauseButton,finishButton);payActions656.before(bar);
   document.addEventListener('visibilitychange',()=>{if(document.hidden)clearTimeout(timeout);else restore()});
   window.addEventListener('pageshow',restore);
   window.addEventListener('focus',restore)
  }
  if((masked||loaded!==scope()||handle!==db)&&dlg.open&&body.querySelector('#liveReview212'))dlg.close();
  if(!pending&&(loaded!==scope()||handle!==db))restore();
  if(lastCalc&&(lastCalc.state!==state||lastCalc.minute!==now()||lastCalc.rate!==state.rate))lastCalc=null;
  paint()
 }
 function addQuick(){
  if(masked)return;
  const b=btn('Live Work · '+(active?finishLabel:startLabel),()=>{
   if(!ready||!writable()){if(stale)start();return}
   if(active)return review(active);
   dlg.close();start()
  },'liveQuick212','soft30');
  b.disabled=pending||!ready&&!stale;body.append(b)
 }
 function review(d){
  if(!d||!writable())return;
  screen('shift');h.textContent='Live Work';
  const snapshot=state,dbAtOpen=handle,valid=()=>writable()&&sameStore(dbAtOpen)&&state===snapshot&&d.scope===scope()&&JSON.stringify(active)===JSON.stringify(d);
  const title=el('p','',work().name+' · '+T('Start|Start|Початок')+' '+when(d.start));
  body.append(title);
  const current=now(),end=field('LiveEnd212','Zakończenie pracy|End of shift|Завершення зміни',current-d.start>=1440?'':time(current),'time');
  if(current-d.start>=1440)body.append(el('p','',T('Pomiar trwa ponad dobę. Wpisz koniec zmiany przed |Timer over 24 h. Enter an end time before |Відлік триває понад добу. Вкажіть завершення до ')+when(d.start+1440)));
  const useNow=action('Zakończ teraz|End now|Завершити зараз',()=>{
   end.value=time(now());window.DateRoll667?.refresh(end);draw()
  },'liveNow212','soft30');
  const panel=el('div','live212');panel.id='liveReview212';panel.setAttribute('role','status');body.append(panel);
  const defaultPaid=keepPaid(d,Math.max(d.start+1,Math.min(current,d.start+1439)));
  let paid=null;
  if(d.pauses.length){
   paid=toggle(T('Wlicz przerwy do czasu pracy|Count breaks as paid time|Врахувати перерви як оплачуваний час'),defaultPaid,()=>draw(),'livePaid212');
   if(defaultPaid){
    paid.disabled=true;
    note('Przy dniówce za zmianę lub datę rozpoczęcia przerwy wliczają się do czasu pracy, aby nie naliczyć drugiej dniówki.|For pay per shift or start date, breaks are included to avoid adding a second day rate.|За оплатою за зміну чи дату початку перерви враховано, щоб уникнути повторної денної ставки.')
   }
  }
  const first=untilDay(d),term=P.term(work(),first);
  const rate=!term&&!Driver15.fixedDay(first)?field('LiveRate212','Stawka netto (zł/h)|Net rate (PLN/h)|Ставка нетто (зл/год)',state.rate/100,'cash'):null;
  const tip=field('LiveTip212','Napiwki za zmianę (zł)|Shift tips (PLN)|Чайові за зміну (зл)','0','cash');
  if(rate)rate.oninput=draw;tip.oninput=draw;end.oninput=end.onchange=draw;
  function model(){
   if(!valid())throw Error(changed);
   const v=end.value;if(!/^\d\d:\d\d$/.test(v))throw Error(invalid);
   const [hours,mins]=v.split(':').map(Number),stop=d.start+(hours*60+mins-minute(d.start)+1440)%1440;
   const cash=i=>{const s=i.value.trim().replace(',','.')||'0';if(!/^\d{1,5}([.]\d{1,2})?$/.test(s))throw Error(T('Sprawdź kwotę.|Check the amount.|Перевірте суму.'));return Math.round(Number(s)*100)};
   const m=calculate(d,stop,!!paid?.checked||keepPaid(d,stop),rate?cash(rate):null,cash(tip));
   return {...m,stop}
  }
  const saveButton=action('Zapisz zmianę|Save shift|Зберегти зміну',()=>{
   const m=model();
   if((m.tip>150000||m.rows.some(r=>r.rate>60000))&&!confirm(T('Sprawdź wysoką kwotę. Zapisać?|Check the high amount. Save?|Перевірте велику суму. Зберегти?')))return;
   if(!valid())throw Error(changed);
   if(missingRate219(m)&&!confirm(T('Brakuje stawki godzinowej. Zapisać mimo to?|The hourly rate is missing. Save anyway?|Немає погодинної ставки. Усе одно зберегти?')))return;
   pending=true;saveButton.disabled=true;paint();
   save(m.change,dlg,first,'',null,null,
    ()=>{pending=false;active=null;lastCalc=null;paint();restore()},
    ()=>{pending=false;restore();draw()},
    (store,abort)=>localChange(store,d,null,abort))
  },'liveSave212');
  function draw(){
   panel.replaceChildren();
   try{
    const m=model();
    panel.append(el('strong','',when(m.stop)+' · '+duration(m.stop-d.start)));
    if(d.pauses.length)panel.append(el('span','',pauseLabel+' '+duration(m.rest)+' · '+T('Płatne|Paid|Оплачено')+' '+duration(m.workTime)));
    panel.append(el('span','',showPay(m)));
    if(m.rows.length>1)panel.append(el('small','',T('Po odjęciu przerw zapiszę osobne odcinki pracy.|Breaks excluded. Working periods will be separate entries.|Без перерв робочі періоди будуть окремими записами.')));
    for(const r of m.rows)panel.append(el('small','',r.day+' · '+clock(r.a)+' – '+clock(r.b)+(r.b<r.a?' (+1)':'')));
    if(m.plan)panel.append(el('small','',T('Powiążę z grafikiem|Matches plan|Пов’язати з графіком')+' · '+m.plan.day+' · '+clock(m.plan.a)+' – '+clock(m.plan.b)));
    panel.dataset.invalid='0';saveButton.disabled=false
   }catch(e){panel.dataset.invalid='1';panel.append(el('span','',e.message));saveButton.disabled=true}
   useNow.disabled=now()-d.start>=1440
  }
  if(!hero.hidden)action('Wróć do pomiaru|Return to timer|Назад до таймера',()=>dlg.close(),'liveBack212','soft30');
  else action(paused(d)?'Wznów|Resume|Продовжити':'Przerwa|Break|Перерва',()=>{if(!valid())throw Error(changed);dlg.close();pause()},'livePauseQuick212','soft30');
  note('Pomiar trwa na tym urządzeniu, również po zamknięciu okna. Tylko zapisane godziny trafią do kalendarza.|Timing continues on this device when the panel closes. Only saved hours appear in the calendar.|Відлік триває на цьому пристрої після закриття вікна. У календар потрапляють лише збережені години.');
  action('Porzuć pomiar|Discard timer|Скасувати відлік',()=>{
   if(!valid())throw Error(changed);
   if(confirm(T('Porzucić pomiar bez zapisu?|Discard without saving?|Скасувати відлік без збереження?'))){dlg.close();change(d,null)}
  },'liveDiscard212','danger30');draw()
 }
 const touches=(d,k)=>!!d&&d.scope===scope()&&(untilDay(d).startsWith(k)||dateAt(d.start+1439).startsWith(k));
 return {refresh,quick:addQuick,start217:()=>ready&&loaded===scope()&&sameStore(handle)?active?.start:null,review217:()=>review(active),inMonth:k=>touches(active,k),checkMonth:k=>(store,abort)=>{
  const req=store.get(key);req.onsuccess=()=>{try{if(drafts(req.result).some(d=>touches(d,k)))abort()}catch{abort()}}
 }}
})();

return {openSettings180,featureContext178,quickKeys146:()=>quickOptions146().map(x=>x.k),quickOpen146,learnVisit134:smartVisit134,openCentre130:()=>guard(centre130),openReport127:()=>guard(()=>report()),openScan:()=>guard(()=>scanHome126()),vacationReview120,openSmart661:()=>{if(document.querySelector('dialog[open]')){smartSettings661();return}openSmartCentre116()},eraseSmart116,calendarDays660,paintPlanner660,plannerAdd659,plannerCard658,plannerTile658,plannerMetricNames658,refreshPlanner658,cardNames655,payModel655,payCard655,refreshSmart654,goalCard652,goalHint652,plannerEnabled:()=>on('plan'),openPlanner:()=>guard(()=>plan()),monthPlan,card40,name,modes,dayMenu,summary,forecast,dayValue,refresh,stats,math,adjust,calcLabel,setRate,work,home}
})();
