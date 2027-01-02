'use strict';
window.Work30=(()=>{
const P=Payroll,T=s=>loc312(...s.split('|')),M=()=>selected.slice(0,7),day=()=>iso(new Date()),empty=()=>P.blank(T('Moja praca|My job|Моя робота')),work=()=>state.look.work30||empty(),on=k=>!work().hidden.includes(k);
const el=(tag,cls='',txt='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
const btn=(text,action,id,cls='')=>{const b=button33(text,action,id);b.className=cls;return b};
const titles={payPlan:'Harmonogram wypłat|Payment schedule|Графік виплат',payRules:'Reguły wynagrodzenia|Pay rules|Правила оплати',payScenario:'Symulacje wynagrodzenia|Pay scenarios|Симуляції оплати',audit:'Inteligentna weryfikacja|Data review|Розумна перевірка',finance:'Finanse Pro|Finance Pro|Фінанси Pro',smartplan:'Smart Grafik|Smart Schedule|Smart Grafik',centre:'Centrum Pracy|Work Centre|Центр роботи',scan:'Smart Scan|Smart Scan|Smart Scan',engine:'Czas pracy i urlopy|Working time & leave|Робочий час і відпустки',shift:'Dodaj godziny|Log hours|Записати години',bonus:'Premia lub dodatek|Bonus or allowance|Премія або доплата',minus:'Potrącenie|Deduction|Утримання',advance:'Zaliczka|Advance|Аванс',plan:'Grafik|Schedule|Графік',paid:'Zapisana wypłata|Recorded pay received|Записана виплата',piece:'Zlecenia|Jobs|Замовлення',sales:'Prowizja|Commission|Комісія',correct:'Korekta netto|Net adjustment|Корекція нетто',absence:'Nieobecność|Absence|Відсутність',driver:'Wpis kierowcy|Driver entry|Запис водія',report:'Rozliczenie|Pay statement|Розрахунок',config:'Moja praca|My work|Моя робота',history:'Historia wypłat|Pay history|Історія виплат',tax:'Netto ↔ brutto|Net ↔ gross|Нетто ↔ брутто',pdf:'Raport PDF|PDF report|Звіт PDF',rules:'Stawki i umowy|Rates and contracts|Ставки й договори',jobs:'Miejsca pracy|Workplaces|Місця роботи',list:'Wpisy finansowe|Pay entries|Фінансові записи',features:'Widoczne funkcje|Visible features|Видимі функції'};
const icon={payPlan:'▦',payRules:'⚙',payScenario:'⇄',audit:'✓',finance:'≋',smartplan:'▦',centre:'⌂',scan:'▣',shift:'◷',bonus:'＋',minus:'−',advance:'↙',plan:'▦',paid:'✓',piece:'№',sales:'%',correct:'±',absence:'☀',driver:'↗',report:'≡',config:'⚙',history:'↺',tax:'⇄',pdf:'↓',rules:'zł',jobs:'⌂',list:'☷',features:'◉'};
const leaveName121=t=>typeof leaveLabels121!=='undefined'&&leaveLabels121[t]?loc312(...leaveLabels121[t]):T('Urlop|Leave|Відпустка');
const name=k=>T(titles[k]),modes={hour:T('Godzinowa|Hourly|Погодинна'),fixed:T('Pensja miesięczna|Monthly salary|Місячна зарплата'),day:T('Dniówka|Daily rate|Денна ставка'),piece:T('Za zlecenie|Per job|За замовлення'),sales:T('Podstawa + prowizja|Base + commission|Ставка + комісія')};
const types={bonus:['Uznaniowa|Discretionary|Заохочення','Frekwencja|Attendance|Відвідуваність','Wyniki|Performance|Результати','Dodatek nocny|Night premium|Нічні','Święto|Holiday|Святкові','Nadgodziny|Overtime|Понаднормові','Prowizja|Commission|Комісія','Inny dodatek|Other allowance|Інша доплата'],minus:['Ubezpieczenie|Insurance|Страхування','Pakiet medyczny|Healthcare|Медичний пакет','Karta sportowa|Sport pass|Спорт','PPK','Inne|Other|Інше']};
const titleOf=x=>types[x.kind]?.[x.type]?T(types[x.kind][x.type]):name(x.kind);
const dlg=el('dialog');dlg.id='work30';dlg.setAttribute('aria-labelledby','heading30');document.body.append(dlg);
const head=el('div','wh30'),h=el('b'),body=el('div','wb30'),prev=btn('‹',()=>parentView?.(),'prev30'),exit=btn('×',()=>{if(dlg.classList.contains('smartCentre116'))closeSmart125();else dlg.close()},'exit30');
h.id='heading30';prev.setAttribute('aria-label',T('Wstecz|Back|Назад'));exit.setAttribute('aria-label',T('Zamknij|Close|Закрити'));const lumiExpand125=btn('⤢',()=>{const full=dlg.classList.toggle('lumiFull125');lumiExpand125.textContent=full?'⤡':'⤢';lumiExpand125.setAttribute('aria-pressed',String(full))},undefined,'lumiExpand125');lumiExpand125.setAttribute('aria-label',T('Powiększ lub zmniejsz Lumi|Expand or shrink Lumi|Розгорнути або згорнути Lumi'));head.append(prev,h,lumiExpand125,exit);dlg.append(head,body);
let parentView,rev,cache,source;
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
function warning235(z){
 const review=z?.review235;if(!review)return '';
 const g=review.gaps[0];
 return T('Niepełna prognoza. Sprawdź grafik|Incomplete forecast. Review schedule|Неповний прогноз. Перевірте графік')+' · '+g.day+(g.minutes===null?'':' '+clock(g.a)+'–'+clock(g.b))+(review.minutes===null?' · '+T('Brak dokładnych godzin|Exact times unknown|Невідомий точний час'):' · '+T('Pominięto łącznie |Total excluded |Усього пропущено ')+duration(review.minutes))
}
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
 if(body.querySelector('#pay265,#pay267'))dlg.oncancel=null;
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
function num(i,max=999999999,mult=100,quiet=false){
 const s=i.value.trim().replace(',','.'),v=Math.round(+s*mult);
 if(!(mult===1?/^\d+$/:/^\d+([.]\d{1,2})?$/).test(s)||!integer(v,max)){if(quiet)check(false);const details=i.closest('details');if(details)details.open=true;i.focus();throw Error(T('Sprawdź wartość pola.|Check the value.|Перевірте значення.'))}
 return v
}
const check=(v)=>{if(!v)throw Error(T('Sprawdź daty, kwoty i zakres godzin.|Check dates, amounts and hours.|Перевірте дати, суми й години.'))};
function action(text,fn,id='submit30',cls='primary'){
 const b=btn(T(text),()=>{try{fn()}catch(e){alert(e.message)}},id,cls);body.append(b);return b
}
function persist(w,patch={},d=selected,mode='',after=null){
 if(rev!==state.rev)throw Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));
 save({...patch,look:{...state.look,...patch.look,work30:w}},dlg,d,mode,null,null,after)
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
 line.append(btn('‹',()=>jump(-1),'minusMonth30'),el('b','',monthLabel(M())),btn('›',()=>jump(1),'plusMonth30'));body.append(line)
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
 const desc=!ctx.active?T('Warunki wygasły|Terms expired|Умови завершилися'):modes[ctx.mode]+(ctx.gross?' · brutto':'');
 line.append(el('b','',work().name),el('small','',dateLabel(selected)+' · '+desc));target.append(line);return ctx
}
function home(parent=null){
 screen('config',typeof parent==='function'?parent:null);const routes=new Map(workRoutes165().map(x=>[x.k,x.cb]));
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
 row('rules',()=>rules(),ctx.active?modes[ctx.mode]:T('Ustaw nowe warunki|Set new terms|Встановіть нові умови'));
 if(routes.has('finance'))row('finance',routes.get('finance'),T('Wpływy, prognoza i porównania|Receipts, forecast and comparisons|Надходження, прогноз і порівняння'));
 row('report',()=>report(home),monthLabel(M())+' · '+T('sprawdź wypłatę|check your pay|перевірте виплату'));
 row('list',()=>entries(home),T('Wpisy i dodatki dopasowane do pracy|Entries and extras matched to work|Записи й доплати за роботою'));
 section('Warunki i narzędzia|Terms and tools|Умови й інструменти');
 const tools=[['payPlan',T('Terminy wypłaty|Payment deadlines|Дати виплат')],['payRules',T('Premie i prowizje|Bonuses and commissions|Премії й комісії')],['payScenario',T('Porównaj warianty bez zapisu|Compare scenarios without saving|Порівняйте варіанти без запису')]];
 const priority178=featureContext178().tools;tools.sort((a,b)=>priority178.indexOf(a[0])-priority178.indexOf(b[0]));
 for(const [k,desc] of tools)row(k,routes.get(k),desc);
 if(on('history'))row('history',history,T('Wypłaty z kolejnych miesięcy|Pay by month|Виплати за місяцями'));
 if(on('tax'))row('tax',()=>calculator(home),T('Kalkulator wynagrodzenia|Pay calculator|Калькулятор зарплати'));
 if(routes.has('audit'))row('audit',routes.get('audit'),T('Sprawdź dane i możliwe niezgodności|Review data and possible discrepancies|Перевірте дані та можливі розбіжності'));
 section('Zatrudnienie|Employment|Зайнятість');
 row('jobs',routes.get('jobs'),work().name);
 if(routes.has('centre'))row('centre',routes.get('centre'),T('Godziny, grafik, rozliczenie i sprawy do sprawdzenia|Hours, schedule, pay and review items|Години, графік, зарплата і справи'));
 if(routes.has('engine'))box.append(choose('engine',routes.get('engine'),T('Automatyczny podgląd|Automatic overview|Автоматичний огляд')));
 if(on('plan')){row('plan',()=>plan(home),T('Zaplanowane zmiany|Planned shifts|Заплановані зміни'));if(routes.has('smartplan'))box.append(choose('smartplan',routes.get('smartplan'),T('Propozycje przyszłych zmian|Suggested future shifts|Пропозиції майбутніх змін')))}
 if(routes.has('scan'))box.append(choose('scan',routes.get('scan'),T('Grafik ze zdjęcia|Schedule from photo|Графік з фото')));
 section('Ustawienia|Settings|Налаштування');
 row('features',()=>{dlg.close();Desk40.edit('quick')},T('Polecane i własne skróty, bez zmiany danych|Recommended and custom shortcuts, without changing records|Рекомендовані й власні ярлики, без зміни даних'));
 const smart=btn(T('Fajranto Smart: '+(ui3().smart654===false?'wyłączone|Fajranto Smart: off|Fajranto Smart: вимкнено':'włączone|Fajranto Smart: on|Fajranto Smart: увімкнено'))+' ›',()=>smartSettings661(home),'smartSetting654');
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
function absences264(preferLeave){
 const dialog=$('absence'),snapshot=state,scope=accountSuffix(),rev0=state.rev,look=state.look,w=work(),marks=look.marks32||{},today=day(),worked=leaveWorked119(),schedule=Leave120.schedule(w);
 if(dialog.open||busy||exiting)return;
 const sick=L4105.history(marks,look.l4105),startSick=sick.find(x=>x.start<=selected&&x.end>=selected);
 let from=startSick?.start||selected,to=startSick?.end||selected,cursor=selected.slice(0,7),type=marks[selected]||(preferLeave?2:1),anchor=null,drag=null,frame;
 const mount=el('div');mount.id='panel264';dialog.append(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)],css=el('style'),main=el('main');
 css.textContent="*{box-sizing:border-box}\n:host{font:15px I,system-ui,sans-serif;letter-spacing:-.3px;--ink:#fffbff;--dim:#e3d6e8;--edge:#ffffff26;--card:#ffffff0e;--gold:#ffbf69;--mint:#97efd0;--violet:#e4b7f7;--floor:#180b20;color:var(--ink);text-align:left}\n:host(.light){--ink:#30192e;--dim:#633e59;--edge:#53254829;--card:#ffffffa8;--gold:#914007;--mint:#0a7166;--violet:#82439c;--floor:#fff6ee}\nmain{background:linear-gradient(180deg,var(--wash),var(--floor) 85%);position:relative;height:100%;isolation:isolate;overflow:hidden}\nbutton{color:inherit;font:inherit;letter-spacing:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer;touch-action:manipulation;transition:scale .15s}\nbutton:active{scale:.98}button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}\nsvg:not(.land){width:23px;height:23px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\nheader{height:clamp(146px,18.7dvh,180px);color:white;position:relative;overflow:hidden;background:#29132c;box-sizing:content-box;padding-top:env(safe-area-inset-top)}\n.land{position:absolute;width:100%;height:345px;left:0;bottom:-111px;pointer-events:none}\nheader:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1d092b93,transparent 71%),linear-gradient(transparent 78%,var(--wash));pointer-events:none}\n.head{position:relative;z-index:1;padding:2px 17px}\n.row,.split,.brand,.tabbar,.line,.actions,.month,.entry,nav{display:flex;align-items:center;gap:9px}\n.split,.month{justify-content:space-between}\n.brand{font-size:19px;font-weight:730}.brand img{width:30px;border-radius:9px}\n.close,.arrow{font-size:30px;text-align:center;width:42px;height:42px}\nh1{font-size:clamp(23px,7vw,32px);letter-spacing:-1px;margin:6px 0 8px;line-height:1.16}\n.scope{display:inline-flex;align-items:center;padding:6px 12px;border:1px solid #fff6;border-radius:30px;background:#1f102893;max-width:72%;font-size:14px}\n.scope b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.scope svg{margin-left:7px;width:16px}\n.scroll{height:100%;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.scroll::-webkit-scrollbar{display:none}\n.tabbar{position:sticky;z-index:3;top:0;padding:5px;margin:10px 14px 0;background:color-mix(in srgb,var(--floor),var(--ink) 8%);border:1px solid var(--edge);border-radius:16px;gap:0;isolation:isolate}\n.tabbar button{flex:1;text-align:center;font-size:14px;font-weight:650;height:37px}.tabbar button[aria-pressed=true]{color:#241022}\n.indicator{position:absolute;left:5px;top:5px;bottom:5px;width:calc((100% - 10px)/3);background:var(--ac);border-radius:11px;z-index:-1}\n.rail{display:flex;width:100%;align-items:flex-start;touch-action:pan-y}\n.page{width:100%;flex:none;padding:14px 14px calc(110px + env(safe-area-inset-bottom));display:grid;gap:13px;overflow-wrap:anywhere;grid-template-columns:100%}\n.page[inert]{height:0;padding-bottom:0;overflow:visible;pointer-events:none}\nmain .clip{overflow:clip}\n.card,.group,.notice{border:1px solid var(--edge);background:var(--card);border-radius:20px;overflow:hidden}\n.card{padding:16px}\nh2,h3,p{margin:0}h2{font-size:18px;letter-spacing:-.5px}h3{font-size:16px}\nstrong{font-size:clamp(24px,7.6vw,36px);letter-spacing:-1.1px;line-height:1.2}\n.shift strong{display:block;margin:10px 0 14px;font-size:clamp(27px,8.4vw,40px)}\n.shift svg,.actions button:first-child svg,.line svg{color:var(--mint)}\n.cta{border-radius:14px;width:100%;background:var(--ac);color:#251225;min-height:49px;text-align:center;font-weight:730;font-size:18px}\n.metrics{display:grid;grid-template-columns:1fr 1.15fr;margin-top:13px}\n.metrics button{display:grid;gap:4px;padding-left:9px;min-width:0}\n.metrics button+button{border-left:1px solid var(--edge);padding-left:17px}\n.metrics strong{font-size:clamp(21px,6.6vw,32px)}\nsmall,p{font-size:14px;color:var(--dim);line-height:1.38}\n.month{font-weight:680;min-height:33px;font-size:17px}\n.month .arrow{font-size:22px;width:32px;height:33px}\n.notice{color:var(--gold);border-color:color-mix(in srgb,currentColor,transparent 40%);padding:13px;border-radius:15px;display:flex;align-items:center;gap:8px;font-size:14px}\n.notice b{margin-left:auto}.notice span{color:var(--ink)}\n.actions{gap:0;padding:4px 0}\n.actions button{flex:1;font-size:13px;display:grid;justify-items:center;gap:7px;font-weight:630;min-height:52px;text-align:center}\n.actions button+button{border-left:1px solid var(--edge)}.actions svg{color:var(--violet);width:27px;height:27px}\n.line{width:100%;min-height:52px;padding:13px 15px;font-weight:620}.line+.line{border-top:1px solid var(--edge)}\n.line span{margin-left:auto;text-align:right;font-size:14px;font-weight:540}.line svg:last-child{width:17px;color:var(--dim)}\n.group .line:nth-child(even) svg:first-child{color:var(--violet)}\n.timeline{position:relative;padding-left:22px}\n.timeline:before{content:'';position:absolute;left:7px;top:24px;bottom:29px;width:2px;background:var(--edge)}\n.entry{position:relative;padding:11px 9px;width:100%;justify-content:space-between;min-height:64px;border-bottom:1px solid var(--edge)}\n.entry:before{content:'';position:absolute;width:12px;height:12px;left:-20px;top:22px;background:var(--point,var(--dim));border-radius:50%}\n.entry span{display:grid;gap:3px}.entry span:last-child{text-align:right}\n.entry.now{color:var(--gold);background:var(--card);border-radius:14px}\n.entry.warn small{color:var(--gold)}\n.money{display:grid;gap:8px}.money strong{font-size:clamp(32px,9vw,44px)}\nnav{position:absolute;z-index:4;bottom:max(10px,env(safe-area-inset-bottom));left:9px;right:9px;height:65px;gap:0;align-items:stretch;border-radius:40px;border:1px solid var(--edge);background:color-mix(in srgb,var(--floor),var(--ink) 13%);box-shadow:0 12px 0 11px var(--floor),0 0 22px #180e2666}\nnav button{min-width:0;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;padding-bottom:7px;font-size:clamp(8px,2.7vw,12px);white-space:nowrap;text-align:center;overflow:hidden;font-weight:600}\nnav button.central{color:var(--gold);overflow:visible}\nnav .central svg{width:57px;height:57px;padding:4px;background:linear-gradient(#ffca77,#ec555b 60%,#521142);box-shadow:0 0 0 3px #2c122c,0 0 20px #ff744f94;border:1px solid #ffd397;border-radius:50%}\n@media(max-width:365px){.page{padding:10px 10px 115px;gap:10px}.tabbar{margin:7px 10px 0}.tabbar button{font-size:12px}.card{padding:12px}.metrics button{padding-left:0}.metrics button+button{padding-left:10px}.notice{font-size:13px}.actions button{font-size:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.entry.warn,.entry.now{--point:var(--gold)}.entry.done{--point:var(--mint)}.more{text-align:center;padding:8px;color:var(--dim)}\n.scroll{scroll-padding:66px 0 calc(104px + env(safe-area-inset-bottom))}\nsummary.more{cursor:pointer;min-height:42px;text-align:center;padding:11px 0}\ndetails .line{justify-content:flex-start}\nmain{--tone:#91efc7;--dot:#36b88b;--pad:clamp(10px,3.8vw,20px)}\nmain[data-type=\"3\"]{--tone:#d1a7ff;--dot:#9853e1}\nmain[data-type=\"1\"]{--tone:#ffb77d;--dot:#ea7729}\n[hidden]{display:none!important}\nsection,.editor{display:grid;grid-template-columns:100%;gap:clamp(9px,1.55dvh,17px)}\nsection{padding:9px var(--pad) calc(105px + env(safe-area-inset-bottom))}\n.balance,.calendar,.tabs,.records{border:1px solid var(--edge);background:var(--card);border-radius:18px}\n.balance{display:flex;align-items:center;padding:11px 14px;gap:14px}\n.balance strong,.balance small{display:block}\n.balance strong{font-size:clamp(16px,5vw,22px);margin-top:5px}\n.balance small{font-size:14px}\n.ring{display:grid;place-items:center;flex:none;width:56px;aspect-ratio:1;border-radius:50%;background:conic-gradient(var(--mint) var(--pct),var(--edge) 0)}\n.ring b{display:grid;place-items:center;width:calc(100% - 9px);aspect-ratio:1;border-radius:50%;background:var(--wash);font-size:14px}\n.history{color:var(--gold);margin-left:auto;font-weight:650;min-height:44px}\n.tabs{position:relative;display:flex;padding:3px;isolation:isolate;border-radius:15px;touch-action:pan-y}\n.tabs i{position:absolute;inset:3px auto 3px 3px;width:calc((100% - 6px)/3);background:var(--tone);border-radius:12px;transition:transform .26s cubic-bezier(.2,.8,.2,1),background .24s;z-index:-1}\n.tabs button{flex:1;display:flex;align-items:center;justify-content:center;gap:6px;min-height:44px;font-weight:680;transition:color .18s}\n.tabs button[aria-pressed=true]{color:#241022}\n.tabs svg:not(.land){width:20px}\n.calendar{padding:4px 11px 12px;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none}\n.month{justify-content:space-between;font-size:19px;font-weight:670}\n.period{min-height:44px}\n.grid,.week{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;align-items:center}\n.week small{line-height:32px;font-size:13px;font-weight:600}\n.grid{touch-action:none}\n.cell{height:clamp(34px,4.55dvh,47px);display:grid;place-items:center;position:relative;touch-action:none}\n.cell b{font-size:17px;font-weight:570;pointer-events:none}\n.cell:before{content:'';position:absolute;inset:3px 0;z-index:-1;transition:background .16s}\n.cell{isolation:isolate}\n.cell[aria-pressed=true]:before{background:var(--tone)}\n.cell[aria-pressed=true] b{color:#21132a;font-weight:720}\n.cell:nth-child(7n+1):before,.left:before{border-radius:20px 0 0 20px}\n.cell:nth-child(7n):before,.right:before{border-top-right-radius:20px;border-bottom-right-radius:20px}\n.left.right:before,.left:nth-child(7n):before,.right:nth-child(7n+1):before{border-radius:20px}\n.left:after,.right:after{content:'';position:absolute;top:50%;right:0;transform:translate(50%,-50%);background:var(--dot);border:2px solid white;width:8px;height:8px;border-radius:50%;z-index:2}\n.left:after{left:0;right:auto;transform:translate(-50%,-50%)}\n.left.right:after{display:none}\n.cell[aria-pressed=false]:not(.mark0) b:after{content:'';position:absolute;bottom:2px;left:40%;width:20%;height:3px;border-radius:4px;background:var(--gold)}\n.mark2 b:after{background:var(--mint)!important}.mark3 b:after{background:var(--violet)!important}\n.summary{text-align:center;display:grid;gap:4px;line-height:1.26}\n.summary strong{font-size:20px}.summary small{color:var(--gold)}\n.cta:disabled{opacity:.5}\n.extra{display:grid;gap:6px;margin-top:8px}\n.extra button,.more264{color:var(--dim);min-height:42px;text-align:center}\n.extra .remove{color:var(--gold)}\n.items{text-align:center;padding:8px}\n@media(max-width:365px){.balance{gap:9px;padding:8px}.ring{width:46px}.tabs button{font-size:13px;gap:4px}.tabs svg:not(.land){width:17px}.summary strong{font-size:18px}}\n.history{white-space:nowrap}\n.balance strong{font-variant-numeric:tabular-nums;letter-spacing:-.7px}\n.tabs,.tabs button,.month,.month button{touch-action:pan-y;user-select:none;-webkit-user-select:none}\n.left,.right{z-index:1}\n.extra{margin-top:24px}\n@media(min-height:780px){.cell{height:clamp(36px,4.75dvh,48px)}}\n";root.append(css,main);
 const reduce=matchMedia('(prefers-reduced-motion: reduce)'),valid264=()=>mount.isConnected&&dialog.open&&state===snapshot&&state.rev===rev0&&scope===accountSuffix()&&!busy&&!exiting&&!recovering645&&!document.body.classList.contains('guarded');
 const hide264=()=>{dialog.close();clean();if($('prefs').open)$('prefs').close()};
 mount.refresh264=()=>{if(state!==snapshot||state.rev!==rev0||accountSuffix()!==scope||masked!==masked0)hide264()};
 const masked0=masked;
 function clean(){cancelAnimationFrame(frame);mount.remove();dialog.removeEventListener('close',clean)}
 dialog.addEventListener('close',clean);
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const B=(a,v,c='',label='')=>'<button type="button" class="'+c+'" data-a="'+a+'"'+(label?' aria-label="'+esc(label)+'"':'')+'>'+v+'</button>';
 const title=T('Nieobecności|Absences|Відсутності'),labels=['',T('Wolne|Day off|Вихідний'),T('Urlop|Leave|Відпустка'),'L4',T('Święto|Holiday|Свято')],hist=T('Historia|History|Історія'),back=T('Wróć|Back|Назад');
 const paths=['','M3 5h18v16H3zM8 3v4m8-4v4M3 10h18','M2 12a10 9 0 0 1 20 0q-3-3-6 0-4-3-8 0-3-3-6 0M12 11v9q0 3-4 0M12 1v2','M8 2h8v6h6v8h-6v6H8v-6H2V8h6Z'];
 const icon=i=>'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>';
 const short=T('Pn Wt Śr Cz Pt Sb Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' ');
 const fmt=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short'}),rangeText=(a,b)=>a===b?fmt(a):fmt(a)+' – '+fmt(b);
 const compact=n=>n%60===0?n/60+T(' h| h| год'):leaveFormat121(n,true);
 const unit=(n,h)=>h?compact(n):n+' '+(n===1?T('dzień|day|день'):T('dni|days|дн.'));
 const balance=(year,m=marks)=>Leave121.balance({...look,marks32:m},w,year,today,schedule);
 const modes=[2,3,1];
  const light=document.querySelector('main')?.dataset.cards43==='light',own=document.body.dataset.localTheme150==='1',st=document.body.style;
 mount.classList.toggle('light',light);
 const accent=own?st.getPropertyValue('--localAccent150'):classic&&state.look.art!==18?state.look.color:themes[theme]?.[1];
 mount.style.setProperty('--ac','color-mix(in srgb,'+(accent||'#ffae72')+',white 14%)');
 mount.style.setProperty('--wash','color-mix(in srgb,var(--ac) '+(light?11:8)+'%,var(--floor))');

 main.innerHTML='<div class="scroll"><header>'+refresh250.art258()+'<div class="head"><div class="split"><div class="brand"><img alt="" src="fajranto-180.png">Fajranto</div>'+B('close','×','close',T('Zamknij|Close|Закрити'))+'</div><h1>'+title+'</h1>'+B('jobs','<b>'+esc(w.name)+'</b> ⌄','scope')+'</div></header><section><div class="balance"><div class="ring"><b></b></div><div><small>'+T('Saldo urlopu|Leave balance|Залишок відпустки')+'</small><strong></strong></div>'+B('history',hist+' ›','history')+'</div><div class="editor"><div class="tabs"><i></i>'+modes.map(k=>B('type'+k,icon(k)+labels[k])).join('')+'</div><div class="calendar"><div class="month">'+B('prev','‹','arrow',T('Poprzedni miesiąc|Previous month|Попередній місяць'))+B('reset','','period')+B('next','›','arrow',T('Następny miesiąc|Next month|Наступний місяць'))+'</div><div class="week">'+short.map(s=>'<small>'+s+'</small>').join('')+'</div><div class="grid"></div></div><div class="summary" aria-live="polite"></div>'+B('save',T('Zapisz|Save|Зберегти'),'cta')+'<div class="extra"></div></div><div class="records" hidden></div></section></div><nav></nav>';
  const nav=q('nav');
 for(const n of [...document.querySelectorAll('.tabs26>button:not([hidden])')].sort((a,b)=>a.style.order-b.style.order)){
  const center=n.id==='add',b=el('button',center?'central':'');b.type='button';
  const svg=n.querySelector(center?'.brand256 svg':'svg')?.cloneNode(true);if(svg)b.append(svg);
  b.append(center?'Fajrant!':n.getAttribute('aria-label')||n.innerText.trim()||n.title);
  b.onclick=()=>{if(valid264()){hide264();n.click()}};
  if(center){let start;b.style.touchAction='none';b.onpointerdown=e=>{start=e.clientY;b.setPointerCapture(e.pointerId)};b.onpointerup=e=>{if(start-e.clientY>32)b.click();start=null}}
  nav.append(b)
 }

 const grid=q('.grid'),scroll=q('.scroll'),sum=q('.summary'),button=a=>q('[data-a="'+a+'"]');
 const anim=(node,dx=0)=>{if(!reduce.matches)node.animate([{opacity:.48,transform:'translateX('+dx+'px)'},{opacity:1,transform:'none'}],{duration:215,easing:'ease-out'})};
 const warn=T('Wybierz od 1 do 366 dni.|Choose 1 to 366 days.|Виберіть від 1 до 366 днів.'),missing=T('Brakuje godzin|Missing hours|Немає годин'),replace=T('Zastąpić wcześniejsze oznaczenia? Powiązane rozliczenia tych dni zostaną wycofane.|Replace previous marks and clear related settlements?|Замінити позначки та скасувати пов’язані розрахунки?');
 let lastYear='';
 function showBalance(){
  const y=from.slice(0,4);if(lastYear===y)return;lastYear=y;const b=balance(y),pct=b.total&&!b.unknown?Math.min(100,Math.max(0,Math.round(100*b.left/b.total))):null;
  q('.ring b').textContent=pct===null?'—':pct+'%';q('.ring').style.setProperty('--pct',(pct||0)+'%');
  q('.balance strong').textContent=b.unknown?missing:unit(b.left,b.hourly)+T(' z | of | з ')+unit(b.total,b.hourly);
  q('.balance small').textContent=T('Saldo urlopu|Leave balance|Залишок відпустки')+(y===today.slice(0,4)?'':' · '+y)
 }
 function draw(dx=0){
  button('reset').textContent=monthLabel(cursor);button('reset').title=T('Wróć do zaznaczenia|Show selection|До вибору');
  const first=cursor+'-01',offset=(date(first).getDay()+6)%7;
  let html='<span></span>'.repeat(offset);
  for(let i=1;i<=31;i++){
   const d=cursor+'-'+pad(i);if(!validDate(d))break;
   html+=B('day:'+d,'<b>'+i+'</b>','cell mark'+(marks[d]||0),dateLabel(d)+(marks[d]?' · '+labels[marks[d]]:''))
  }
  grid.innerHTML=html;grid.style.setProperty('--weeks',Math.ceil(grid.children.length/7));
  if(dx)anim(grid,dx);
  paint()
 }
 function paint(){
  showBalance();main.dataset.type=type;
  q('.tabs i').style.transform='translateX('+100*modes.indexOf(type)+'%)';
  modes.forEach(k=>button('type'+k).setAttribute('aria-pressed',String(k===type)));
  for(const e of all('.cell')){
   const d=e.dataset.a.slice(4),inRange=d>=from&&d<=to;
   e.setAttribute('aria-pressed',String(inRange));
   e.classList.toggle('left',d===from);e.classList.toggle('right',d===to)
  }
  cancelAnimationFrame(frame);frame=requestAnimationFrame(preview)
 }
 function model(k=type){
  const count=L4105.count(from,to);if(count<1||count>366)return {error:warn};
  const ds=L4105.dates(from,to),overlap=sick.filter(x=>x.start<=to&&x.end>=from);
  if(k===3)return {ds,overlap};
  const p=Leave119.preview({marks,start:from,end:to,kind:k,plans:w.plans,worked});
  if(p.error)return {error:warn};
  return {...p,ds,overlap}
 }
 function preview(){
  if(!mount.isConnected)return;
  const p=model(),span=rangeText(from,to),days=p.ds?.length;
  let primary='',secondary='',tip='',disable=false;
  const existing=p.overlap?.length;
  if(p.error){primary=p.error;disable=true}
  else if(type===3){
   primary=B('l4',T('Rozliczenie L4|Sick pay|Розрахунок L4')+' ›');
   secondary=days===1?T('1 dzień kalendarzowy|1 calendar day|1 календарний день'):days+' '+T('dni kalendarzowych|calendar days|календарних днів');
   tip=T('Przy zmianie umowy lub części etatu sprawdź podstawę z kadrami. Gdy brak szacunku, wpisz kwotę netto od płatnika.|Check the basis with payroll if part-time or changing contracts. If unavailable, enter the net amount from the payer.|За неповної зайнятості чи зміни договору звірте базу з бухгалтерією. Без оцінки введіть нетто від платника.');
   if(!existing&&p.ds.some(d=>marks[d]===2))tip=T('L4 pokrywa się z urlopem|Overlaps leave|Збіг з відпусткою');
   if(existing){tip=T('Istniejące L4 · edytuj w historii|Existing sick leave · edit in history|Лікарняний уже є · змініть в історії');disable=true}
  }else if(type===2){
   const years=[...new Set([from.slice(0,4),to.slice(0,4)])],balances=years.map(y=>balance(y,p.next));
   const hours=p.targets.map(d=>Leave121.hours(w,d,schedule));
   primary=balances.map(b=>(years.length>1?b.year+' · ':'')+(b.unknown?missing:T('Pozostanie |Remaining |Залишиться ')+unit(b.left,b.hourly))).join(' / ');
   secondary=unit(p.targets.length,false)+(hours.length&&hours.every(Boolean)?' · '+compact(hours.reduce((s,n)=>s+n,0)):'');
  }else{
   primary=p.replace.some(d=>marks[d]===2)?T('Zmiana salda urlopu|Leave balance will change|Зміна залишку'):T('Saldo urlopu bez zmian|Leave balance unchanged|Залишок без змін');
   secondary=unit(p.targets.length,false)+T(' wolnego| off| вихідних')
  }
  if(!p.error&&type!==3){
   if(existing){primary=T('Zapisane L4|Saved sick leave|Збережений лікарняний');secondary=span;tip=T('Zakres obejmuje L4. Sprawdź historię.|Includes sick leave. Check history.|Є лікарняний. Перевірте історію.');disable=true}
   else if(p.skipped.length)tip=T('Pominięta praca|Worked dates skipped|Пропущено робочі дати')+' · '+p.skipped.length;
   if(!p.changed.length)disable=true
  }
  if(cursor!==from.slice(0,7)||to.slice(0,7)!==cursor)secondary=span+' · '+secondary;
  sum.innerHTML='<strong>'+primary+'</strong><span>'+secondary+'</span>'+(tip?'<small>'+tip+'</small>':'');
  button('save').disabled=disable;
  q('.extra').innerHTML=(existing?B('sickHistory',T('Historia L4|Sick leave history|Історія L4')+' ›'):'')+B('options',T('Ustawienia i szczegóły urlopu|Leave settings and details|Налаштування відпустки')+' ›')+(p.ds?.some(d=>marks[d]&&marks[d]!==3)?B('remove',T('Usuń oznaczenia|Remove marks|Видалити позначки'),'remove'):'')
 }
 function commit(k){
  if(!valid264())return;
  const p=model(k);if(p.error)return alert(p.error);
  if(p.overlap.length)return alert(T('Edytuj L4 w historii.|Edit sick leave via history.|Редагуйте лікарняний в історії.'));
  let patch;
  if(k===3){
   const transfer=WorkEngine123.interrupt(w,marks,p.ds),next={...transfer.marks};
   for(const d of p.ds){
    if(next[d]===1)delete next[d];
    else if(next[d])return alert(T('Sprawdź istniejącą nieobecność w historii.|Check the existing absence in history.|Перевірте наявну відсутність в історії.'))
   }
   if(p.ds.some(d=>marks[d])&&!confirm(replace))return;
   if(p.ds.some(d=>worked.has(d))&&!confirm(T('Zachować zapisane godziny pracy razem z L4?|Keep logged hours alongside sick leave?|Зберегти години разом із лікарняним?')))return;
   const term=P.term(w,from),pref=look.l4105?.smart113||look.l4105?.defaults||(!term||!term.gross&&term.contract==='job'&&['hour','day'].includes(term.mode)?{mode:'simple',pct:80}:L4105.initial().defaults);
   const defaults={mode:pref.mode,pct:['none','manual'].includes(pref.mode)?0:pref.pct};
   patch=L4105.apply(next,look.l4105,null,{id:crypto.randomUUID(),start:from,end:to,mode:defaults.mode,pct:defaults.pct});
   if(transfer.count)patch.work30=transfer.work
  }else{
   if(!p.changed.length)return;
   if(k===0&&!confirm(T('Usunąć oznaczenia i ich rozliczenia? Grafik i wpisy pracy pozostaną.|Remove marks and their settlements? Schedule and logged shifts stay.|Видалити позначки та розрахунки? Графік і записи залишаться.')))return;
   if(k&&p.replace.length&&!confirm(replace))return;
   if(k===2){
    for(const y of new Set(p.targets.map(d=>d.slice(0,4)))){
     const b=balance(y,p.next);
     if((b.unknown||b.left<0)&&!confirm((b.unknown?missing:T('Przekroczona pula|Quota exceeded|Ліміт перевищено'))+' · '+y+'. '+T('Zapisać mimo to?|Save anyway?|Все одно зберегти?')))return
    }
   }
   if(k&&p.skipped.length&&!confirm(T('Pominąć dni z zapisaną pracą i zapisać pozostałe?|Skip worked days and save the rest?|Пропустити робочі дні та зберегти решту?')))return;
   patch={marks32:p.next}
  }
  if(valid264())save({look:{...look,...patch}},dialog,from)
 }
 function history264(){
  const records=q('.records'),visible=records.hidden;
  q('.editor').hidden=visible;records.hidden=!visible;scroll.scrollTop=0;button('history').textContent=visible?back:hist+' ›';
  if(!visible){draw();return}
  const entries=sick.map(x=>({...x,k:3}));
  for(const k of [1,2,4])for(const x of Leave119.history(Object.keys(marks).filter(d=>marks[d]===k).sort()))entries.push({...x,k});
  entries.sort((a,b)=>b.start.localeCompare(a.start));
  records.innerHTML=B('sickHistory',T('Historia i rozliczenia L4|Sick pay history|Історія L4')+' ›','line')+'<div class="items"></div>';
  if(!entries.length)q('.items').textContent=T('Brak nieobecności|No absences|Немає записів');
  let n=0;function append(){
   q('.more264')?.remove();
   for(const x of entries.slice(n,n+40)){
    const label=x.k===2?loc312(...leaveLabels121[Leave121.meta(w,x.start).type]):labels[x.k];
    q('.items').insertAdjacentHTML('beforeend',B('record:'+x.start+':'+x.end+':'+x.k,label+'<span>'+rangeText(x.start,x.end)+' '+x.end.slice(0,4)+'</span> ›','line'))
   }
   n+=40;if(n<entries.length){const more=el('button','more264',T('Więcej|More|Більше'));more.onclick=append;records.append(more)}
  }append();anim(records)
 }
 function setRange(a,b=a){from=a<b?a:b;to=a<b?b:a;paint()}
 function page(n){
  const d=date(cursor+'-01');d.setMonth(d.getMonth()+n);
  if(validDate(iso(d))){cursor=iso(d).slice(0,7);draw(n*64)}
 }
 function pick(d){
  if(anchor){setRange(anchor,d);anchor=null}
  else{anchor=d;setRange(d)}
 }
 function click(k){
  if(k==='close'){dialog.close();clean();return}
  if(k==='jobs'){hide264();return jobs(null)}
  if(k==='prev'||k==='next')return page(k==='next'?1:-1);
  if(k==='reset'){cursor=from.slice(0,7);return draw()}
  if(k==='history')return history264();
  if(k.startsWith('record:')){
   const [,a,b,t]=k.split(':');
   if(t==='3'){hide264();return L4105.open(a,b)}
   if(t==='4'){hide264();selected=a;render();return advanced264(false)}
   type=+t;from=a;to=b;anchor=null;cursor=a.slice(0,7);return history264()
  }
  if(k.startsWith('type')){type=Number(k.at(-1));paint();anim(sum);return}
  if(k.startsWith('day:'))return pick(k.slice(4));
  if(k==='save'||k==='remove')return commit(k==='remove'?0:type);
  if(k==='l4'||k==='sickHistory'){
   hide264();return k==='l4'?L4105.open(from,to):L4105.showHistory(from.slice(0,4))
  }
  if(k==='options'){
   hide264();selected=from;render();advanced264(true);$('dTo').value=to;window.DateRoll667?.refresh($('dTo'));drawChoices()
  }
 }
 let suppress=false;
 main.onclick=e=>{
  const b=e.target.closest('button[data-a]');if(!b||!valid264()||suppress&&e.detail)return;
  try{click(b.dataset.a)}catch(err){alert(T('Sprawdź dane i zakres dat. Nie zapisano zmian.|Check dates and data. Changes not saved.|Перевірте дати. Зміни не збережено.'))}
 };
 main.onpointerdown=()=>suppress=false;
 const cal=q('.calendar');
 cal.oncontextmenu=e=>e.preventDefault();
 cal.onpointerdown=e=>{
  if(!valid264()||!e.isPrimary||e.button)return;
  let cell=e.target.closest('.cell');
  if(from!==to&&e.target.closest('.grid'))for(const end of all('.left,.right')){
   const r=end.getBoundingClientRect(),x=end.classList.contains('left')?r.left:r.right;
   if(Math.abs(x-e.clientX)<9&&Math.abs((r.top+r.bottom)/2-e.clientY)<r.height/2)cell=end
  }
  const d=cell?.dataset.a.slice(4);
  const edge=d&&(d===from||d===to)&&from!==to;
  drag={x:e.clientX,y:e.clientY,id:e.pointerId,d,base:edge?(d===from?to:from):d,from,to,anchor};
  if(d)cal.setPointerCapture(e.pointerId)
 };
 const hit=(x,y)=>{
  const r=grid.getBoundingClientRect(),row=Math.floor((y-r.top)/(r.height/+grid.style.getPropertyValue('--weeks'))),col=Math.floor((x-r.left)/(r.width/7));
  if(col<0||col>6||row<0)return null;
  return grid.children[row*7+col]?.dataset.a?.slice(4)
 };
 cal.onpointermove=e=>{
  const v=drag;if(!v||v.id!==e.pointerId||!valid264())return;
  const dx=e.clientX-v.x,dy=e.clientY-v.y;
  if(!v.active&&Math.max(Math.abs(dx),Math.abs(dy))<6)return;
  v.active=true;
  if(v.d){
   const d=hit(e.clientX,e.clientY);if(d&&v.last!==d){v.last=d;anchor=null;setRange(v.base,d)}
  }else if(Math.abs(dx)>Math.abs(dy)){cal.setPointerCapture(e.pointerId);grid.style.transform='translateX('+dx+'px)'}
 };
 cal.onpointerup=cal.onpointercancel=e=>{
  const v=drag;if(!v||v.id!==e.pointerId)return;drag=null;grid.style.transform='';
  if(!valid264())return;
  if(e.type==='pointercancel'){anchor=v.anchor;return setRange(v.from,v.to)}
  if(v.d){suppress=true;if(v.active){const end=hit(e.clientX,e.clientY)||v.last;if(end){anchor=null;setRange(v.base,end)}}else pick(v.d)}
  else if(v.active){suppress=true;const dx=e.clientX-v.x;if(Math.abs(dx)>44&&Math.abs(dx)>Math.abs(e.clientY-v.y))page(dx<0?1:-1)}
 };
 const tabs=q('.tabs');
 let slide;
 tabs.onpointerdown=e=>{if(e.isPrimary){slide={id:e.pointerId,x:e.clientX,idx:modes.indexOf(type)};tabs.setPointerCapture(e.pointerId)}};
 tabs.onpointermove=e=>{
  if(!slide||slide.id!==e.pointerId)return;
  const dx=e.clientX-slide.x;if(Math.abs(dx)<6&&!slide.active)return;
  slide.active=true;
  const i=Math.max(0,Math.min(2,slide.idx+3*dx/tabs.clientWidth));slide.pos=i;
  const bar=q('.tabs i');bar.style.transition='none';bar.style.transform='translateX('+100*i+'%)'
 };
 tabs.onpointerup=tabs.onpointercancel=e=>{
  if(!slide||slide.id!==e.pointerId)return;
  const v=slide;slide=null;q('.tabs i').style.transition='';suppress=true;
  if(e.type==='pointercancel'||!valid264())return paint();
  const i=v.active?Math.round(v.pos):Math.floor((e.clientX-tabs.getBoundingClientRect().left)*3/tabs.clientWidth);
  if(modes[i])click('type'+modes[i]);else paint()
 };
 draw();dialog.showModal();scroll.scrollTop=0
}

function centre130(parent=null,index=0,focus=null,start263=null){
 if(masked)return guard(()=>{});
 if(window.Hub60?.safe)return index===1?archive263(parent,'month',focus||selected):legacy262(parent);
 screen('centre',typeof parent==='function'?parent:null);rev=state.rev;
 const mount=el('div');mount.id='centre262';body.append(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s),all=s=>[...root.querySelectorAll(s)];
 const ic=(k)=>'<svg class="ic" viewBox="0 0 24 24"><path d="'+({prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',spark:'M10 3Q9 11 2 12Q9 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2v6m-3-3h6',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2'}[k])+'"/></svg>'
 const css=el('style');css.textContent="*{box-sizing:border-box}\n:host{font:15px I,system-ui,sans-serif;letter-spacing:-.3px;--ink:#fffbff;--dim:#e3d6e8;--edge:#ffffff26;--card:#ffffff0e;--gold:#ffbf69;--mint:#97efd0;--violet:#e4b7f7;--floor:#180b20;color:var(--ink);text-align:left}\n:host(.light){--ink:#30192e;--dim:#633e59;--edge:#53254829;--card:#ffffffa8;--gold:#914007;--mint:#0a7166;--violet:#82439c;--floor:#fff6ee}\nmain{background:linear-gradient(180deg,var(--wash),var(--floor) 85%);position:relative;height:100%;isolation:isolate;overflow:hidden}\nbutton{color:inherit;font:inherit;letter-spacing:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer;touch-action:manipulation;transition:scale .15s}\nbutton:active{scale:.98}button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}\nsvg:not(.land){width:23px;height:23px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\nheader{height:clamp(146px,18.7dvh,180px);color:white;position:relative;overflow:hidden;background:#29132c;box-sizing:content-box;padding-top:env(safe-area-inset-top)}\n.land{position:absolute;width:100%;height:345px;left:0;bottom:-111px;pointer-events:none}\nheader:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1d092b93,transparent 71%),linear-gradient(transparent 78%,var(--wash));pointer-events:none}\n.head{position:relative;z-index:1;padding:2px 17px}\n.row,.split,.brand,.tabbar,.line,.actions,.month,.entry,nav{display:flex;align-items:center;gap:9px}\n.split,.month{justify-content:space-between}\n.brand{font-size:19px;font-weight:730}.brand img{width:30px;border-radius:9px}\n.close,.arrow{font-size:30px;text-align:center;width:42px;height:42px}\nh1{font-size:clamp(23px,7vw,32px);letter-spacing:-1px;margin:6px 0 8px;line-height:1.16}\n.scope{display:inline-flex;align-items:center;padding:6px 12px;border:1px solid #fff6;border-radius:30px;background:#1f102893;max-width:72%;font-size:14px}\n.scope b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.scope svg{margin-left:7px;width:16px}\n.scroll{height:100%;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.scroll::-webkit-scrollbar{display:none}\n.tabbar{position:sticky;z-index:3;top:0;padding:5px;margin:10px 14px 0;background:color-mix(in srgb,var(--floor),var(--ink) 8%);border:1px solid var(--edge);border-radius:16px;gap:0;isolation:isolate}\n.tabbar button{flex:1;text-align:center;font-size:14px;font-weight:650;height:37px}.tabbar button[aria-pressed=true]{color:#241022}\n.indicator{position:absolute;left:5px;top:5px;bottom:5px;width:calc((100% - 10px)/3);background:var(--ac);border-radius:11px;z-index:-1}\n.rail{display:flex;width:100%;align-items:flex-start;touch-action:pan-y}\n.page{width:100%;flex:none;padding:14px 14px calc(110px + env(safe-area-inset-bottom));display:grid;gap:13px;overflow-wrap:anywhere;grid-template-columns:100%}\n.page[inert]{height:0;padding-bottom:0;overflow:visible;pointer-events:none}\nmain .clip{overflow:clip}\n.card,.group,.notice{border:1px solid var(--edge);background:var(--card);border-radius:20px;overflow:hidden}\n.card{padding:16px}\nh2,h3,p{margin:0}h2{font-size:18px;letter-spacing:-.5px}h3{font-size:16px}\nstrong{font-size:clamp(24px,7.6vw,36px);letter-spacing:-1.1px;line-height:1.2}\n.shift strong{display:block;margin:10px 0 14px;font-size:clamp(27px,8.4vw,40px)}\n.shift svg,.actions button:first-child svg,.line svg{color:var(--mint)}\n.cta{border-radius:14px;width:100%;background:var(--ac);color:#251225;min-height:49px;text-align:center;font-weight:730;font-size:18px}\n.metrics{display:grid;grid-template-columns:1fr 1.15fr;margin-top:13px}\n.metrics button{display:grid;gap:4px;padding-left:9px;min-width:0}\n.metrics button+button{border-left:1px solid var(--edge);padding-left:17px}\n.metrics strong{font-size:clamp(21px,6.6vw,32px)}\nsmall,p{font-size:14px;color:var(--dim);line-height:1.38}\n.month{font-weight:680;min-height:33px;font-size:17px}\n.month .arrow{font-size:22px;width:32px;height:33px}\n.notice{color:var(--gold);border-color:color-mix(in srgb,currentColor,transparent 40%);padding:13px;border-radius:15px;display:flex;align-items:center;gap:8px;font-size:14px}\n.notice b{margin-left:auto}.notice span{color:var(--ink)}\n.actions{gap:0;padding:4px 0}\n.actions button{flex:1;font-size:13px;display:grid;justify-items:center;gap:7px;font-weight:630;min-height:52px;text-align:center}\n.actions button+button{border-left:1px solid var(--edge)}.actions svg{color:var(--violet);width:27px;height:27px}\n.line{width:100%;min-height:52px;padding:13px 15px;font-weight:620}.line+.line{border-top:1px solid var(--edge)}\n.line span{margin-left:auto;text-align:right;font-size:14px;font-weight:540}.line svg:last-child{width:17px;color:var(--dim)}\n.group .line:nth-child(even) svg:first-child{color:var(--violet)}\n.timeline{position:relative;padding-left:22px}\n.timeline:before{content:'';position:absolute;left:7px;top:24px;bottom:29px;width:2px;background:var(--edge)}\n.entry{position:relative;padding:11px 9px;width:100%;justify-content:space-between;min-height:64px;border-bottom:1px solid var(--edge)}\n.entry:before{content:'';position:absolute;width:12px;height:12px;left:-20px;top:22px;background:var(--point,var(--dim));border-radius:50%}\n.entry span{display:grid;gap:3px}.entry span:last-child{text-align:right}\n.entry.now{color:var(--gold);background:var(--card);border-radius:14px}\n.entry.warn small{color:var(--gold)}\n.money{display:grid;gap:8px}.money strong{font-size:clamp(32px,9vw,44px)}\nnav{position:absolute;z-index:4;bottom:max(10px,env(safe-area-inset-bottom));left:9px;right:9px;height:65px;gap:0;align-items:stretch;border-radius:40px;border:1px solid var(--edge);background:color-mix(in srgb,var(--floor),var(--ink) 13%);box-shadow:0 12px 0 11px var(--floor),0 0 22px #180e2666}\nnav button{min-width:0;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;padding-bottom:7px;font-size:clamp(8px,2.7vw,12px);white-space:nowrap;text-align:center;overflow:hidden;font-weight:600}\nnav button.central{color:var(--gold);overflow:visible}\nnav .central svg{width:57px;height:57px;padding:4px;background:linear-gradient(#ffca77,#ec555b 60%,#521142);box-shadow:0 0 0 3px #2c122c,0 0 20px #ff744f94;border:1px solid #ffd397;border-radius:50%}\n@media(max-width:365px){.page{padding:10px 10px 115px;gap:10px}.tabbar{margin:7px 10px 0}.tabbar button{font-size:12px}.card{padding:12px}.metrics button{padding-left:0}.metrics button+button{padding-left:10px}.notice{font-size:13px}.actions button{font-size:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.entry.warn,.entry.now{--point:var(--gold)}.entry.done{--point:var(--mint)}.more{text-align:center;padding:8px;color:var(--dim)}\n.scroll{scroll-padding:66px 0 calc(104px + env(safe-area-inset-bottom))}\nsummary.more{cursor:pointer;min-height:42px;text-align:center;padding:11px 0}\ndetails .line{justify-content:flex-start}\n.schedule263{gap:10px;padding-top:8px;font-variant-numeric:tabular-nums}\n.schedule263 button{min-width:0}\n.schedule263 .month{min-height:44px}\n.date263{font-weight:680;justify-content:center;min-height:44px;gap:6px}\n.date263 svg{width:19px}\n.map263{position:relative;padding:0 12px 0 2px;touch-action:pan-y;user-select:none;-webkit-user-select:none;-webkit-touch-callout:none;--side:24%;font-size:clamp(12px,3.55vw,15px)}\n.axis263{display:flex;justify-content:space-between;margin-left:var(--side);height:25px;font-weight:600}\n.axis263 small{width:0;display:grid;justify-content:center;color:var(--dim)}\n.day263{display:flex;border-bottom:1px solid var(--edge);height:clamp(40px,5.25dvh,52px)}\n.label263{width:var(--side);font-weight:660}\n.focus263 .label263,.picked263,.has263{color:var(--gold)}\n.track263{position:relative;flex:1;background:repeating-linear-gradient(90deg,var(--edge) 0 1px,transparent 1px 25%);border-right:1px solid var(--edge)}\n.empty263,.bar263{position:absolute;text-align:center;inset:0;width:100%;touch-action:pan-y}\n.absent263{inset:5px 0;background:color-mix(in srgb,var(--violet) 17%,transparent);border-radius:11px}\n.map263 .bar263{inset:auto;top:50%;transform:translateY(-50%);height:73%;border-radius:10px;background:var(--ac);color:#231226;font-weight:740;min-width:4px;box-shadow:0 0 0 1px #30192e}\n.bar263 span{display:block;overflow:hidden;white-space:nowrap;pointer-events:none}\n.focus263 .bar263{background:#96efc4}\n.map263 .logged263{background:#d7c0eb}\n.bar263 i{position:absolute;top:50%;left:0;transform:translate(-50%,-50%);width:27px;height:40px;display:grid;place-items:center;touch-action:none}\n.bar263 i[data-edge=b]{left:100%}\n.bar263 i:after{content:'';border-radius:100%;width:10px;height:10px;background:#43bd8e;border:2px solid white;box-shadow:0 0 0 1px #27845f}\n.float263{position:absolute;right:5px;background:var(--ink);color:var(--floor);font-weight:700;padding:5px 10px;border-radius:12px;z-index:3;pointer-events:none}\n.pair263,.wheels263{display:grid;grid-template-columns:1fr 1fr;gap:12px}\n.pair263 button,.outline263,.back263{min-height:46px;font-size:16px;text-align:center;justify-content:center;font-weight:660}\n.outline263{border:1px solid var(--dim);border-radius:14px}\n.back263{text-align:left;color:var(--dim)}\n.forecast263{border:1px solid var(--edge);background:var(--card);border-radius:17px;padding:13px 15px}\n.schedule263 summary{list-style:none;cursor:pointer}\n.schedule263 summary::-webkit-details-marker{display:none}\n.forecast263 summary{display:flex;align-items:center;gap:5px;font-weight:650}\n.forecast263 summary b{margin-left:auto;font-size:20px;letter-spacing:-.7px}\n.forecast263 summary svg{width:16px}\n.forecast263[open] svg:last-child{transform:rotate(180deg)}\n.progress263{height:7px;border-radius:7px;background:var(--edge);margin-top:11px;overflow:hidden}\n.progress263 i{display:block;background:var(--ac);height:100%;border-radius:inherit}\n.schedule263 p,.notes263,#live263{font-size:14px;color:var(--dim)}\n.calendar263,.strip263{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;text-align:center;align-items:center;margin:10px 0}\n.calendar263 button,.strip263 button{height:44px;text-align:center;font-size:16px;border-radius:15px;position:relative}\n.strip263 button{height:58px;background:var(--card);border:1px solid var(--edge);font-size:14px}\n.strip263 b{display:block;font-size:17px;margin-top:3px}\n.off263{background:color-mix(in srgb,var(--violet) 24%,transparent)}\n.schedule263 .sel263{color:#241022;background:var(--ac);font-weight:700}\n.has263:after{content:'';width:14px;height:3px;background:currentColor;position:absolute;bottom:3px;left:calc(50% - 7px);border-radius:3px}\n.wheels263{text-align:center;margin:9px 0}\n.wheels263>div{min-width:0;position:relative}\n.wheels263>div+div:before{content:'';position:absolute;left:-7px;top:26px;bottom:2px;width:1px;background:var(--edge)}\n.spin263{height:150px;overflow:hidden;position:relative;display:grid;align-content:center;touch-action:none;user-select:none;-webkit-user-select:none;cursor:ns-resize;margin-top:8px}\n.spin263:before{content:'';position:absolute;top:46px;bottom:46px;left:0;right:0;border-radius:14px;background:var(--card);border:1px solid var(--edge)}\n.spin263 span{display:block;height:46px;line-height:46px;color:var(--dim);opacity:.48;font-size:24px;font-weight:620}\n.spin263 span:nth-child(3){opacity:1;color:var(--ink);font-size:clamp(28px,8vw,36px);height:58px;line-height:58px}\n.spin263 span:first-child,.spin263 span:last-child{opacity:0}\n.spin263 input{position:absolute;pointer-events:none;width:1px;height:1px;left:50%;top:50%;opacity:0}\n.pause263,.total263{border-bottom:1px solid var(--edge)}\n.schedule263 .line{padding:9px 10px;min-height:46px}\n.total263 span{font-size:18px;font-weight:680;color:var(--gold)}\n.pause263 input,.notes263 textarea{max-width:100%;border:1px solid var(--edge);background:var(--card);color:inherit;font:inherit;font-size:16px;border-radius:10px;padding:8px}\n.pause263 input[type=number]{width:75px}\n.notes263 textarea{width:100%}\n.notes263 summary{padding:12px}\n#live263{text-align:center}\n@media(max-width:365px){.date263,.forecast263 summary,.schedule263 .pair263 button{font-size:13px}.forecast263 summary b{font-size:16px}.strip263{gap:2px}.map263{--side:25%;padding-right:7px}.bar263 span{font-size:11px}}\n.axis263 small{white-space:nowrap;overflow-wrap:normal}\n.forecast263 summary{flex-wrap:wrap}\n.forecast263 .progress263{flex-basis:100%;margin-top:5px}\n.bar263.hold263{scale:1.04;box-shadow:0 0 0 3px var(--mint)}\n.map263 .bar263{transition:scale .16s,box-shadow .16s}\n.schedule263 .forecast263+div{margin-top:18px}\n.schedule263 [hidden]{display:none!important}.schedule263 .filter263{accent-color:var(--ac);width:20px;height:20px}\n";
 const main=el('main');root.append(css,main);
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const more={scan:'M3 9V4h5m8 0h5v5M3 15v5h5m8 0h5v-5M7 12h10',leave:'M2 12a10 9 0 0 1 20 0q-3-3-6 0-4-3-8 0-3-3-6 0M12 11v9q0 3-4 0M12 1v2',tools:'M13 8a6 6 0 0 1 7-6l-4 4 2 2 4-4a6 6 0 0 1-7 7L6 21q-4 2-4-3ZM5 18h.1',cal:'M3 5h18v16H3zM8 3v4m8-4v4M3 10h18M8 15h2m4 0h2',warn:'M12 2L1 21h22ZM12 9v5m0 3v.2',pay:'M3 6h17v14H3ZM3 6l13-4v4m5 5h-7v4h7z',bars:'M4 20v-8m8 8V4m8 16V9'};
 const ico=k=>more[k]?'<svg viewBox="0 0 24 24"><path d="'+more[k]+'"/></svg>':ic(k);
 const B=(a,v,c='',label='')=>'<button type="button" class="'+c+'" data-a="'+a+'"'+(label?' aria-label="'+esc(label)+'"':'')+'>'+v+'</button>';
 const line=(a,k,label,v='')=>B(a,ico(k)+label+'<span>'+v+'</span>'+ic('next'),'line');
 const group=v=>'<div class="group">'+v+'</div>';
 const names=[T('Przegląd|Overview|Огляд'),T('Grafik|Schedule|Графік'),T('Rozliczenia|Pay|Розрахунки')];
 const logged=T('Czas pracy|Time worked|Час роботи'),net=T('Netto bez napiwków|Net excluding tips|Нетто без чайових'),add=T('Wpisz godziny|Log hours|Внести години'),leave=T('Nieobecności|Absences|Відсутності'),tools=T('Narzędzia|Tools|Інструменти'),todayLabel=T('Dziś|Today|Сьогодні');
 const msg={missing:T('Brak wpisu|Missing entry|Немає запису'),compare:T('Sprawdź godziny|Check hours|Перевірте години'),absence:T('Kolizja z nieobecnością|Absence overlap|Збіг із відсутністю'),scan:'Smart Scan'};
 const moneyText=n=>fmt26(n,0).replace(/[.,]00(?= )/,''),time=n=>fmt26(n,1),stamp=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short'}),period=p=>clock(p.a)+' – '+(p.b==null?'?':clock(p.b)+(p.b<p.a?' (+1)':''));
 const selectedAtOpen=selected,now=new Date(),today=iso(now),month=M(),snapshot=state,scope=accountSuffix(),w=work(),m=centreModel130(month,now),{z,daily}=m;
 const current=month===today.slice(0,7),marks=state.look.marks32||{},plans=on('plan')?w.plans:[];
 const base=WorkCentre130.base,at=base(today)+now.getHours()*60+now.getMinutes();
 const focusDay=focus||(current?today:selected);
 let monday=move(focusDay,-((date(focusDay).getDay()+6)%7)),tab=index,raf,position=tab,drag,block=false;
 const valid=()=>dlg.open&&mount.isConnected&&state===snapshot&&selected===selectedAtOpen&&!masked&&accountSuffix()===scope&&!busy&&!exiting&&!document.body.classList.contains('guarded');
 const redraw=()=>centre130(parent,tab,tab===1?chosen:selected);
 mount.update262=()=>{if(!saving&&(state!==snapshot||selected!==selectedAtOpen||scope!==accountSuffix()))dlg.close()};
 const hide=()=>{dlg.close();if($('prefs').open)$('prefs').close()};
 const flag=m.missingL4||m.missingLeave||z.payrollIncomplete167;
 const amount=(z.estimated||flag?'≈ ':'')+moneyText(z.net);
 const monthControl=()=>'<div class="month">'+B('prev','‹','arrow',T('Poprzedni miesiąc|Previous month|Попередній місяць'))+esc(monthLabel(month))+B('next','›','arrow',T('Następny miesiąc|Next month|Наступний місяць'))+'</div>';
 function record(d){return centreModel130(d.slice(0,7),now).daily.days.find(v=>v.day===d)}
 function activePlan(){
  return plans.filter(p=>{const [a,b]=WorkCentre130.span(p);return a<=at&&at<b&&!marks[p.day]&&!marks[move(p.day,Math.floor((b-1-base(p.day))/1440))]}).sort((a,b)=>WorkCentre130.span(a)[0]-WorkCentre130.span(b)[0])[0]
 }
 const active=activePlan(),dayKey=active?.day||today;
 const interval=r=>r.only50?time(r.n||0):period(r);let mainAction266;
 function hero(){
  const d=record(dayKey),rows=state.rows.filter(r=>r.day===dayKey),p=plans.filter(r=>r.day===dayKey).sort((a,b)=>a.a-b.a);
  const title=dayKey!==today?stamp(dayKey)+' · '+T('Zmiana nocna|Night shift|Нічна зміна'):T('Dzisiejsza zmiana|Today’s shift|Зміна сьогодні');
  let action='log:'+dayKey,label=add,value='',status=title;
  if(d?.mark){value=[null,T('Wolne|Day off|Вихідний'),T('Urlop|Leave|Відпустка'),'L4'][d.mark];action='day:'+dayKey;label=T('Szczegóły dnia|Day details|Деталі дня')}
  else if(rows.length||d?.actual){value=rows.length===1&&!rows[0].only50?interval(rows[0]):time(d?.actual||0);status=stamp(dayKey)+' · '+T('Zapisano|Recorded|Збережено');action='day:'+dayKey;label=T('Zobacz wpisy|View entries|Переглянути записи')}
  else if(p.length>1){value=p.length+' '+T('zmiany w grafiku|scheduled shifts|зміни в графіку');action='day:'+dayKey;label=T('Wybierz zmianę|Choose shift|Вибрати зміну')}
  else if(p.length)value=period(p[0]);
  else if(d?.scan?.length){value='Smart Scan';label=T('Sprawdź odczyt|Review scan|Перевірити');action='scan'}
  else{value=T('Brak planu|No shift planned|Немає плану')}
  mainAction266=action;return '<div class="card shift"><h2 class="row">'+ico('cal')+status+'</h2><strong>'+value+'</strong>'+B(action,label,'cta')+'</div>'
 }
 function warnings(){
  const a=[];
  for(const d of daily.issues){const k=d.issues.find(v=>v!=='scan');if(k&&!(k==='missing'&&d.day===dayKey))a.push(['day:'+d.day,stamp(d.day)+' · '+msg[k],k==='missing'])}
  if(daily.scan.length&&mainAction266!=='scan')a.push(['scan','Smart Scan · '+daily.scan.length]);
  if(m.missingL4)a.push(['l4',T('Sprawdź L4|Review sick pay|Перевірте лікарняні')]);
  if(m.missingLeave)a.push(['vac',T('Sprawdź urlop|Review leave|Перевірте відпустку')]);
  if(m.comp.length)a.push(['engine',T('Rekompensata|Compensation|Компенсація')]);
  if(!a.length&&flag)a.push(['report',T('Niepełne rozliczenie|Incomplete pay data|Неповні дані')]);
  if(!a.length)return '';
  const [k,v,missing]=a[0];
  return B(k,ico('warn')+'<span>'+v+'</span><b>'+(missing?T('Uzupełnij|Fill in|Додати'):T('Sprawdź|Review|Перевірити'))+'</b>›','notice')+(a.length>1?'<details><summary class="more">'+T('Pozostałe sprawy|More items|Інші справи')+' · '+(a.length-1)+'</summary>'+group(a.slice(1).map(([id,t])=>line(id,'warn',t)).join(''))+'</details>':'')
 }
 css.textContent+='.mine268{display:flex;align-items:center;gap:13px;width:100%;text-align:left;padding:14px 15px;border-radius:17px;border:1px solid #c891ec80;background:#c891ec1c;color:var(--ink);margin:0 0 12px}.mine268 span{flex:1;border-left:1px solid var(--edge);padding-left:12px}.mine268 svg{width:24px;height:24px;stroke:currentColor;fill:none;stroke-width:1.75}.mine268 svg:first-child{color:color-mix(in srgb,#d286ff 68%,var(--ink))}.mine268 b{font-size:18px}.mine268 small{display:block;font-size:13px;color:var(--dim);margin-top:3px}';
 more.mine268='M3 7h18v13H3zM8 7V4h8v3M3 12h18';
 function overview(){
  const metric=(k,v,t)=>B(k,'<strong>'+v+'</strong><small>'+t+'</small>');
  return B('mine268',ico('mine268')+'<span><b>'+MyWork268.title+'</b><small>'+esc(MyWork268.label())+'</small></span>'+ic('next'),'mine268')+hero()+'<div class="card">'+monthControl()+'<div class="metrics">'+metric('tab1',time(z.minutes),logged)+metric('tab2',amount,net)+'</div></div>'+warnings()+
  '<div class="actions">'+B('leave',ico('leave')+leave)+(daily.scan.length||mainAction266==='scan'?'':B('scan',ico('scan')+'Smart Scan'))+B('tools',ico('tools')+tools)+'</div>'
 }
 // Schedule state is local to this instance. Never write a draft to the payroll ledger.
 let chosen=focusDay,mode='map',draft=null,saving=false,chosenDays=new Set(),template=0,copy=null,monthPage='',spanWidth=0,scaleStart=0,press=null,skip=false,timer,initial='',expanded=false;
 const short=T('Pn Wt Śr Cz Pt Sb Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' ');
 const days7=()=>Array.from({length:7},(_,i)=>move(monday,i));
 const monthOf=d=>d.slice(0,7),mod=n=>(n%1440+1440)%1440,forward=T('Dalej|Next|Далі'),backText=T('Wróć|Back|Назад'),saveText=T('Zapisz zmianę|Save shift|Зберегти зміну'),addText=T('Dodaj zmianę|Add shift|Додати зміну'),tplText=T('Szablony|Templates|Шаблони');
 const markName=['',T('Wolne|Day off|Вихідний'),T('Urlop|Leave|Відпустка'),'L4'];
 const weekStart=d=>move(d,-((date(d).getDay()+6)%7)),atDay=(d,n)=>move(d,Math.floor(n/1440));
 const idx=new Map(),byDate=new Map();
 plans.forEach((p,i)=>{
  idx.set(p,i);
  function put(d,a,b){if(b<=a)return;if(!byDate.has(d))byDate.set(d,[]);byDate.get(d).push({p,a,b,i})}
  put(p.day,p.a,p.b<p.a?1440:p.b);
  if(p.b<p.a)put(move(p.day,1),0,p.b)
 });
 const seg=d=>byDate.get(d)||[];
 const backBtn=()=>B('back','‹ '+backText,'back263');
 const row263=(a,b)=>'<div class="pair263">'+a+b+'</div>';
 const dayStrip=multi=>'<div class="strip263">'+days7().map((d,j)=>validDate(d)?B('pick:'+d,short[j]+'<b>'+Number(d.slice(-2))+'</b>',(multi?chosenDays.has(d):chosen===d)?'sel263':'',dateLabel(d)):'<span></span>').join('')+'</div>';
 function newDraft(i,d){
  const p=plans[i];chosen=p?.day||d;monday=weekStart(chosen);
  const recent=plans.reduce((r,x)=>x.day<chosen&&(!r||x.day>r.day)?x:r,null);
  draft={i,day:chosen,a:p?.a??recent?.a??480,b:p?.b??recent?.b??960,note:p?.note||'',color649:p?.color649||'accent',pause:0,mid:mod((p?.a??recent?.a??480)+240)};
  initial=JSON.stringify(draft);mode='edit'
 }
 if(start263&&on('plan'))newDraft(start263.i,chosen);
 function allow263(){return !saving&&(!draft||JSON.stringify(draft)===initial||confirm(T('Porzucić niezapisane zmiany?|Discard unsaved changes?|Відхилити незбережені зміни?')))}
 function focus263(d){chosen=d;monday=weekStart(d)}
 const weekHeader=()=>'<div class="month">'+B('wk-','‹','arrow',T('Poprzedni tydzień|Previous week|Попередній тиждень'))+B('calendar',ico('cal')+stamp(monday)+' – '+stamp(move(monday,6))+' '+move(monday,6).slice(0,4)+ic('down'),'row date263')+B('wk+','›','arrow',T('Następny tydzień|Next week|Наступний тиждень'))+'</div>';
 function grid263(){
  const ds=days7(),items=ds.flatMap(seg);
  scaleStart=Math.max(0,Math.floor(Math.min(480,...items.map(x=>x.a))/120)*120);
  spanWidth=1440-scaleStart;
  const pct=n=>(n-scaleStart)*100/spanWidth;
  let html='<div class="map263"><div class="axis263">'+Array.from({length:5},(_,i)=>'<small>'+clock(scaleStart+i*spanWidth/4).replace(/:00$/,'').replace(/^0(?=\d)/,'')+'</small>').join('')+'</div>';
  for(const [j,d] of ds.entries()){
   const parts=seg(d),mark=markName[marks[d]],activeDay=d===chosen;
   html+='<div class="day263'+(activeDay?' focus263':'')+'">'+B('date:'+d,short[j]+' '+stamp(d),'label263')+'<div class="track263">'+B('blank:'+d,mark?esc(mark):'','empty263'+(mark?' absent263':''),dateLabel(d)+(mark?' '+mark:''));
   for(const {p,a,b,i} of parts){
    const show=n=>n===1440?'24':clock(n).replace(/:00$/,'').replace(/^0(?=\d)/,'');
    const full=period(p),size=pct(b)-pct(a),confirmed=actualFor651(p);
    const label=(confirmed?'✓ ':'')+(mark?'! ':'')+show(a)+' – '+show(b);
    const handles=activeDay&&!confirmed&&size>=18;
    html+='<button type="button" class="bar263'+(confirmed?' logged263':'')+'" data-a="bar:'+i+'" data-i="'+i+'" style="left:'+pct(a)+'%;width:'+size+'%" aria-label="'+esc(dateLabel(p.day)+' '+full+' '+(mark||'')+' '+p.note)+'">'+(handles&&p.day===d?'<i data-edge="a"></i>':'')+'<span>'+(size>=(label.includes(':')?39:23)?label:size>=13?show(a):'')+'</span>'+(handles&&b===p.b?'<i data-edge="b"></i>':'')+'</button>'
   }
   html+='</div></div>'
  }
  return html+'<output class="float263" hidden></output></div>'
 }
 function projection263(next,k){
  return P.forecast(next,state.rows,state.look.driver15,k,marks,state.look.l4105,today,now.getHours()*60+now.getMinutes())
 }
 function forecast263(){
  const k=monthOf(chosen),f=k===month?forecast():projection263(w,k),g=state.look.goals?.[k],goal=g?.pay||g?.n||0,v=g?.pay?f.net:f.minutes;
  const pct=goal?Math.max(0,Math.min(100,v/goal*100)):0;
  return '<details class="forecast263" '+(expanded?'open':'')+'><summary><span>'+T('Prognoza netto|Net forecast|Прогноз нетто')+' · '+esc(date(chosen).toLocaleDateString(appLang312,{month:'short'}))+'</span><b>≈ '+moneyText(f.net)+'</b>'+ic('down')+(goal?'<div class="progress263"><i style="width:'+pct+'%"></i></div>':'')+'</summary><p>'+monthLabel(k)+' · '+time(f.minutes)+'</p>'+(goal?'<p>'+T('Cel|Goal|Ціль')+' '+(g.pay?moneyText(goal):time(goal))+' · '+Math.round(pct)+'%</p>':'')+(f.payrollIncomplete167||f.review235?.length?'<p>'+T('Sprawdź dane prognozy|Check forecast|Перевірте прогноз')+'</p>':'')+line('simulate','bars',T('Symulacja wynagrodzenia|Pay simulation|Симуляція оплати'))+'</details>'
 }
 function month263(){
  const first=monthPage+'-01',start=weekStart(first);
  let html=short.map(k=>'<small>'+k+'</small>').join('');
  for(let i=0;i<42;i++){
   const d=move(start,i);if(i>27&&i%7===0&&monthOf(d)!==monthPage)break;
   html+=monthOf(d)!==monthPage?'<span></span>':B('goto:'+d,Number(d.slice(-2)),[chosen===d?'sel263':'',seg(d).length?'has263':'',marks[d]?'off263':''].join(' '),dateLabel(d))
  }
  return '<div class="month">'+B('mon-','‹','arrow')+monthLabel(monthPage)+B('mon+','›','arrow')+'</div><div class="calendar263">'+html+'</div>'+row263(backBtn(),B('today',todayLabel,'outline263'))
 }
 function templates263(){
  const list=copy?[copy]:templates649(w);
  return backBtn()+'<b>'+T('Wybierz dni|Select days|Виберіть дні')+'</b>'+weekHeader()+dayStrip(true)+group(list.map((p,j)=>B('tpl:'+j,(j===template?'● ':'○ ')+esc(p.name||tplText)+'<span>'+period(p)+'</span>','line'+(template===j?' picked263':''))).join(''))+B('apply',T('Zastosuj|Apply|Застосувати')+' ('+chosenDays.size+')','cta')+group(line('manage','cal',T('Zarządzaj szablonami|Manage templates|Керувати шаблонами'))+line('bulk','cal',T('Wiele dni|Multiple days|Кілька днів'))+line('repeat','cal',T('Powtórz tydzień lub wzorzec|Repeat week or pattern|Повторити тиждень або шаблон')))
 }
 function wheel263(k,t){
  return '<div><b>'+t+'</b><div role="spinbutton" tabindex="0" aria-label="'+t+'" aria-valuemin="0" aria-valuemax="1439" class="spin263" data-spin="'+k+'"><div></div><input type="time" step="60" aria-label="'+t+'"></div></div>'
 }
 function editor263(){
  const p=plans[draft.i],done=p&&actualFor651(p);
  return dayStrip(false)+'<div class="wheels263">'+wheel263('a',T('Od|From|Від'))+wheel263('b',T('Do|To|До'))+'</div>'+
  '<details class="pause263"><summary class="line">'+T('Przerwa|Break|Перерва')+'<span id="pause263"></span> ›</summary><label>'+T('Od|From|Від')+' <input type="time" data-field="mid" value="'+clock(draft.mid)+'"></label> <label>min <input type="number" min="0" max="1439" inputmode="numeric" data-field="pause" value="'+draft.pause+'"></label><p>'+T('Niepłatna przerwa dzieli plan na dwa osobne wpisy.|Unpaid break splits your plan into two shifts.|Неоплачувана перерва розділить план на дві зміни.')+'</p></details>'+
  '<div class="line total263">'+logged+'<span id="time263"></span></div><small id="live263" aria-live="polite"></small>'+B('save',saveText,'cta')+row263(backBtn(),B('startTpl',tplText,'outline263'))+
  '<details class="notes263" '+(draft.note?'open':'')+'><summary>'+T('Opis|Note|Опис')+'</summary><textarea maxlength="200">'+esc(draft.note)+'</textarea></details>'+
  group((p?line('actual','clock',done?T('Edytuj wpis pracy|Edit work entry|Редагувати запис'):T('Zatwierdź przepracowaną zmianę|Confirm worked shift|Підтвердити зміну'))+line('copy','cal',T('Kopiuj zmianę|Copy shift|Копіювати зміну'))+line('delete','warn',T('Usuń plan|Delete plan|Видалити план')):line('scan','scan','Smart Scan'))+line('advanced','tools',T('Więcej opcji|More options|Більше опцій')))
 }
 function week(){
  if(!on('plan'))return B('enable',T('Włącz grafik|Enable schedule|Увімкнути графік'),'cta');
  if(mode==='list'){
   const k=monthOf(chosen);
   const rows=plans.filter(p=>p.day.startsWith(k)).sort((a,b)=>a.day.localeCompare(b.day)||a.a-b.a);
   return row263(backBtn(),B('calendar',monthLabel(k),'outline263'))+'<label class="line"><input type="checkbox" class="filter263">'+T('Tylko niezatwierdzone|Only unconfirmed|Лише непідтверджені')+'</label>'+group(rows.map(p=>B('bar:'+idx.get(p),(actualFor651(p)?'✓ ':'')+stamp(p.day)+'<span>'+period(p)+'</span>'+ic('next'),'line'+(actualFor651(p)?' complete263':''))).join(''))+B('add',addText,'cta')+forecast263()
  }
  if(mode==='calendar')return month263();
  if(mode==='edit')return editor263();
  if(mode==='templates')return templates263();
  return weekHeader()+grid263()+row263(B('templates',ico('cal')+tplText,'outline263 row'),B('add',addText,'cta'))+forecast263()+
   group(line('scan','scan','Smart Scan')+line('leave','leave',leave)+line('list','cal',T('Lista i szczegóły miesiąca|Monthly list and details|Перелік за місяць'))+line('engine','clock',logged))
 }
 function prepare263(){
  const {day:d,a,b,pause,mid,note,color649,i}=draft,old=plans[i];
  const len=mod(b-a),gap=mod(mid-a);
  if(!len||!Number.isInteger(pause)||pause<0||pause&&(!Number.isInteger(mid)||!gap||gap+pause>=len||actualFor651(old||{})))return null;
  const p={day:d,a,b,note,color649,...(old?.actual651!==undefined?{actual651:old.actual651}:{})};
  const add=pause?[{...p,b:mid},{...p,day:atDay(d,a+gap+pause),a:mod(mid+pause)}]:[p];
  if(add.some(x=>!validDate(x.day)||offset233(x)===null||x.b<x.a&&x.b>0&&!validDate(move(x.day,1))))return null;
  return add
 }
 function checked263(add,i=-1){
  const next={...w,plans:w.plans.filter((_,j)=>j!==i)},old=plans[i];
  const rows=old?.actual651!==undefined?state.rows.filter(r=>r.id!==old.actual651):state.rows;
  for(const p of add){
   const b=P.planBatch650(next,rows,[p.day],p);
   if(!b||b.full||b.blocked.length)return null;
   for(const t of parts({...p,rate:0,tip:0})){
    if(marks[t.d]&&!(marks[t.d]===2&&Leave121.partial(w,t.d)&&!Leave121.overlaps(w,t)))return null
   }
   next.plans.push(p)
  }
  if(i>=0&&add.length)next.plans.splice(i,0,...next.plans.splice(-add.length));
  return next
 }
 const conflict263=T('Sprawdź godziny, inne zmiany, wpisy i nieobecności.|Check times, shifts, entries and absences.|Перевірте час, зміни, записи й відсутність.');
 function persist263(next,d){
  if(!next)return alert(conflict263);
  if(!valid()||saving||state.rev!==rev||recovering645)return;
  saving=true;
  save({look:{...state.look,work30:next}},null,d,'',null,null,()=>{
   saving=false;if(mount.isConnected&&dlg.open&&scope===accountSuffix()&&!masked)centre130(parent,1,d)
  },()=>{saving=false})
 }
 function live263(){
  if(!draft||!q('#live263'))return;
  const add=prepare263();
  q('#pause263').textContent=(Number.isFinite(draft.pause)?draft.pause:'—')+' min';
  q('#time263').textContent=add?time(add.reduce((n,x)=>n+planned233(x),0))+(draft.b<draft.a?' (+1)':''):'—';
  const live=q('#live263');
  live.textContent=add?(draft.pause?add.map(period).join(' · '):''):conflict263;
  clearTimeout(timer);
  if(!add)return;
  timer=setTimeout(()=>{
   if(!valid()||!live.isConnected||!draft)return;
   const next=checked263(add,draft.i);
   if(!next){live.textContent=conflict263;return}
   const k=monthOf(draft.day),f=projection263(next,k);
   live.textContent+=(draft.pause?' · ':'')+monthLabel(k)+' ≈ '+moneyText(f.net)
  },180)
 }
 function spin263(e,n,delta=0){
  const k=e.dataset.spin;draft[k]=mod(n);
  const c=e.firstChild;c.innerHTML=[-2,-1,0,1,2].map(j=>'<span>'+clock(mod(n+j))+'</span>').join('');
  c.style.transform='translateY('+delta+'px)';e.setAttribute('aria-valuenow',draft[k]);e.setAttribute('aria-valuetext',clock(draft[k]));e.lastChild.value=clock(draft[k]);live263()
 }
 function setup263(){
  const panel=pages[1];
  dlg.oncancel=ev=>{if(mount.isConnected&&!allow263())ev.preventDefault()};
  panel.onpointerdown=()=>{skip=false;block=false};
  panel.classList.add('schedule263');
  for(const e of all('.spin263')){
   const k=e.dataset.spin,input=e.lastChild;let y,initialY,start,step,first,last;
   spin263(e,draft[k]);
   input.oninput=()=>{if(input.value)spin263(e,toMin(input.value))};
   e.onkeydown=ev=>{if(ev.target===input)return;const v={ArrowUp:1,ArrowDown:-1,PageUp:60,PageDown:-60}[ev.key];if(v){ev.preventDefault();spin263(e,draft[k]+v)}};
   e.onwheel=ev=>{ev.preventDefault();spin263(e,draft[k]+Math.sign(ev.deltaY))};
   e.onpointerdown=ev=>{if(!ev.isPrimary||ev.target===input)return;e.setPointerCapture(ev.pointerId);initialY=y=ev.clientY;start=draft[k];step=0;first=last=ev.timeStamp};
   e.onpointermove=ev=>{
    if(ev.target===input||!e.hasPointerCapture(ev.pointerId))return;
    const dy=y-ev.clientY;y=ev.clientY;
    if(!step&&Math.abs(initialY-y)<5)return;
    const speed=Math.abs(dy)/Math.max(1,ev.timeStamp-last);last=ev.timeStamp;
    step+=dy/(speed>1.3?2:speed>.65?8:42);
    spin263(e,start+Math.round(step),Math.max(-20,Math.min(20,(Math.round(step)-step)*42)))
   };
   e.onpointerup=ev=>{
    if(ev.target===input||!e.hasPointerCapture(ev.pointerId))return;
    if(Math.abs(initialY-ev.clientY)<5&&!step){
     const x=ev.clientY-e.getBoundingClientRect().top-e.clientHeight/2;
     if(Math.abs(x)<25){input.focus();try{input.showPicker()}catch{}return}
     spin263(e,start+Math.sign(x))
    }else spin263(e,draft[k])
   };
   e.onpointercancel=()=>spin263(e,draft[k])
  }
  const toMin=v=>v?Number(v.split(':')[0])*60+Number(v.split(':')[1]):NaN;
  for(const e of all('[data-field]'))e.oninput=()=>{draft[e.dataset.field]=e.type==='time'?toMin(e.value):e.valueAsNumber;live263()};
  const note=q('textarea');if(note)note.oninput=()=>draft.note=note.value;
  const f=q('.forecast263');if(f)f.ontoggle=()=>{expanded=f.open;if(f.open&&f.isConnected&&tab===1)f.scrollIntoView({block:'nearest',behavior:reduced.matches?'instant':'smooth'})};
  const filter=q('.filter263');if(filter)filter.onchange=()=>all('.complete263').forEach(e=>e.hidden=filter.checked);
  const map=q('.map263');if(map)gestures263(map)
 }
 function repaint263(dir=0,origin=null){
  clearTimeout(timer);const panel=pages[1];
  panel.innerHTML=week();setup263();block=false;skip=false;
  scroll.scrollTop=0;
  if(!reduced.matches){
   const y=origin?origin-panel.getBoundingClientRect().top:0;
   panel.animate([{opacity:.55,transform:dir?'translateX('+dir+'px)':'scale(.955)',transformOrigin:'50% '+y+'px'},{opacity:1,transform:'none'}],{duration:245,easing:'cubic-bezier(.2,.8,.2,1)'})
  }
 }
 function advance263(n,dx=0){
  const d=move(chosen,n*7);if(!validDate(d))return;
  focus263(d);repaint263(n*pages[1].clientWidth+dx)
 }
 function copy263(p){
  copy={...p,name:T('Kopia|Copy|Копія')};chosenDays.clear();mode='templates';draft=null;template=0;repaint263()
 }
 function gestures263(map){
  let hold;
  map.oncontextmenu=e=>e.preventDefault();
  map.onpointerdown=e=>{
   if(!e.isPrimary||e.button)return;
   block=false;skip=false;const bar=e.target.closest('.bar263'),edge=e.target.dataset.edge,p=bar&&plans[+bar.dataset.i];
   press={x:e.clientX,y:e.clientY,id:e.pointerId,bar,p,edge,dx:0};
   if(bar&&!edge)hold=setTimeout(()=>{if(press&&valid()&&map.isConnected){press.copy=true;bar.classList.add('hold263');map.setPointerCapture(e.pointerId)}},480)
  };
  map.onpointermove=e=>{
   if(!press||e.pointerId!==press.id)return;
   if(press.copy)return;const r=press,dx=e.clientX-r.x,dy=e.clientY-r.y;
   if(!r.moving){
    if(Math.max(Math.abs(dx),Math.abs(dy))<7)return;
    clearTimeout(hold);
    if(Math.abs(dy)>Math.abs(dx)){press=null;return}
    r.moving=true;map.setPointerCapture(e.pointerId);skip=true
   }
   r.dx=dx;
   if(!r.edge){map.style.transform='translateX('+dx+'px)';return}
   const total=mod(r.p.b-r.p.a),a=r.p.a,b=a+total,x=r.edge==='a';
   const shift=Math.round(dx*spanWidth/r.bar.parentNode.clientWidth);
   r.value=x?Math.max(0,Math.min(1439,b-1,a+shift)):mod(Math.max(a+1,Math.min(a+1439,b+shift)));
   if(x&&b-r.value>=1440)r.value=b-1439;
   const v={...r.p,[r.edge]:r.value},tip=map.querySelector('output');tip.hidden=false;tip.textContent=period(v);tip.style.top=Math.max(0,r.bar.parentNode.offsetTop-30)+'px';
   const start=r.bar.closest('.day263').querySelector('.label263').dataset.a.slice(5)===v.day;
   const left=start?v.a:0,end=start&&v.b<v.a?1440:v.b;
   r.bar.style.left=Math.max(0,(left-scaleStart)*100/spanWidth)+'%';r.bar.style.width=Math.max(0,(end-Math.max(scaleStart,left))*100/spanWidth)+'%'
  };
  map.onpointercancel=map.onpointerup=e=>{
   clearTimeout(hold);const r=press;press=null;
   if(r?.copy){r.bar.classList.remove('hold263');if(e.type==='pointerup'&&valid()){copy263(r.p);skip=true}return}
   if(!r?.moving||!valid())return;
   if(e.type==='pointerup'&&r.edge&&r.value!=null){
    newDraft(idx.get(r.p),r.p.day);draft[r.edge]=r.value;repaint263(0,r.y);return
   }
   if(e.type==='pointerup'&&!r.edge&&Math.abs(r.dx)>45)return advance263(-Math.sign(r.dx),r.dx);
   if(!reduced.matches)map.animate([{transform:map.style.transform},{transform:'none'}],{duration:160});
   map.style.transform='';if(r.edge)repaint263()
  }
 }
 function handle263(k,b){
  if(skip){skip=false;return}
  const [cmd,arg]=k.split(':'),y=b.getBoundingClientRect().top,returnMap=()=>centre130(parent,1,chosen);
  const other=fn=>{if(!allow263())return;if(chosen!==selected){selected=chosen;render()}fn()};
  if(cmd==='enable'){hide();return Desk40.edit('planner','enable659')}
  if(cmd==='wk-'||cmd==='wk+')return advance263(cmd==='wk-'?-1:1);
  if(cmd==='calendar'){monthPage=monthOf(chosen);mode='calendar';chosenDays.clear();copy=null}
  if(cmd==='mon-'||cmd==='mon+'){
   const d=date(monthPage+'-01');d.setMonth(d.getMonth()+(cmd==='mon-'?-1:1));if(!validDate(iso(d)))return;
   monthPage=monthOf(iso(d));return repaint263(cmd==='mon-'?-70:70)
  }
  if(cmd==='today'||cmd==='goto'||cmd==='back'){
   if(!allow263())return;
   if(cmd!=='back')focus263(cmd==='today'?today:arg);
   mode='map';draft=null;copy=null;chosenDays.clear()
  }
  if(cmd==='date'||cmd==='blank'||cmd==='bar'||cmd==='add'){
   if(cmd==='bar')newDraft(+arg,plans[+arg].day);
   else{
    const d=arg||chosen;if(!validDate(d))return;
    if(cmd==='date'){focus263(d);if(!seg(d).length&&!marks[d])newDraft(-1,d);return repaint263(0,y)}
    if(cmd==='blank'&&marks[d]){hide();selected=d;render();return openMark()}
    newDraft(-1,d)
   }
  }
  if(cmd==='pick'){
   if(mode==='templates'){if(chosenDays.has(arg))chosenDays.delete(arg);else chosenDays.add(arg)}
   else{if(!allow263())return;newDraft(seg(arg)[0]?.i??-1,arg)}
  }
  if(cmd==='templates'){mode='templates';template=0;copy=null;chosenDays=new Set(seg(chosen).length||marks[chosen]?[]:[chosen])}
  if(cmd==='startTpl'){
   if(!templates649(w).length)return other(()=>templateList649(returnMap));
   const div=el('div','group');div.innerHTML=templates649(w).map((t,j)=>line('use:'+j,'clock',esc(t.name),period(t))).join('');b.closest('.pair263').after(div);b.disabled=true;return
  }
  if(cmd==='use'){const p=templates649(w)[+arg];Object.assign(draft,{a:p.a,b:p.b,color649:p.color})}
  if(cmd==='tpl')template=+arg;
  if(cmd==='apply'){
   const t=copy||templates649(w)[template],dates=[...chosenDays].sort();if(!t||!dates.length)return alert(T('Wybierz dni i szablon.|Select dates and template.|Виберіть дні та шаблон.'));
   const add=dates.map(day=>({day,a:t.a,b:t.b,note:t.note||'',color649:t.color649||t.color||'accent'}));
   return persist263(checked263(add),dates[0])
  }
  if(cmd==='save'){const add=prepare263();return persist263(add&&checked263(add,draft.i),draft.day)}
  if(cmd==='copy'){if(allow263())copy263(plans[draft.i]);return}
  if(cmd==='delete'){
   if(confirm(T('Usunąć plan? Wpis pracy pozostanie.|Delete plan? Logged work stays.|Видалити план? Запис залишиться.')))persist263(checked263([],draft.i),chosen);return
  }
  if(cmd==='actual'){if(allow263())confirmPlan651(draft.i,plans[draft.i],returnMap);return}
  if(cmd==='advanced')return other(()=>planEdit(draft.i,returnMap,chosen,returnMap));
  if(cmd==='list')mode='list';
  if(cmd==='simulate')return other(()=>scenario171(returnMap,monthOf(chosen)));
  if(cmd==='manage')return other(()=>templateList649(returnMap));
  if(cmd==='repeat')return other(()=>smartSchedule131(returnMap,chosen));
  if(cmd==='bulk')return other(()=>batchPicker650(chosen,returnMap,d=>centre130(parent,1,d||chosen)));
  if(cmd==='scan')return other(()=>scanHome126(returnMap));
  if(cmd==='engine')return other(()=>engineHome123(returnMap));
  if(cmd==='leave'){hide();selected=chosen;render();return openMark(true)}
  repaint263(0,y)
 }
 function pay(){
  const item=(t,v)=>'<div class="line">'+t+'<span>'+v+'</span></div>';
  const status=reportModel670(z).status;
  const review=flag||z.absence172?.review||z.l4?.pending||z.l4?.blocked||z.vacation?.pending||z.vacation?.blocked||(!z.fixed&&z.pieces.some(p=>p.mode==='hour'&&p.n>0&&!p.r.rate));
  const title=review?T('Do sprawdzenia|Review needed|Потрібна перевірка'):T({empty:'Brak wpisów|No entries|Немає записів',over:'Nadpłata|Overpayment|Переплата',done:'Rozliczono|Settled|Виплачено',due:'Do rozliczenia|Balance due|До виплати'}[status]);
  const sum=status==='empty'?'—':(review||z.estimated?'≈ ':'')+moneyText(review?z.balance:Math.abs(z.balance));
  return '<div class="card money">'+monthControl()+'<small>'+title+'</small><strong>'+sum+'</strong><p>'+time(z.minutes)+' · '+logged+'</p></div>'+
  group(item(net,amount)+(z.tips?item(T('Napiwki osobno|Tips separately|Чайові окремо'),moneyText(z.tips)):'')+item(T('Zaliczki|Advances|Аванси'),moneyText(z.advance))+(z.separate?item(T('Wypłacono osobno|Paid separately|Виплачено окремо'),moneyText(z.separate)):'')+item(T('Otrzymane przelewy|Transfers received|Отримані перекази'),moneyText(z.paid))+
  (z.l4?.external?item(T('Odebrane L4|Sick pay received|Отримано лікарняні'),moneyText(z.l4.received||0))+item(T('L4 poza przelewem · saldo|Separate sick pay balance|Лікарняні окремо · залишок'),moneyText(z.l4.outstanding||0)):'') )+
  group(line('entries','pay',T('Wypłaty i dodatki|Payments and extras|Виплати та доплати'))+line('rules','clock',T('Stawki i umowy|Rates and contracts|Ставки й договори'))+line('report','bars',review?T('Sprawdź dane w raporcie|Check report data|Перевірити дані у звіті'):T('Raport miesięczny|Monthly report|Місячний звіт'))+line('finance','case',T('Finanse i prognoza|Finance & forecast|Фінанси та прогноз'))+(on('history')?line('history','cal',T('Historia wypłat|Payment history|Історія виплат')):'')+line('more','tools',T('Kontrola czasu i danych|Hours and data checks|Перевірка часу та даних')))
 }
 const light=document.querySelector('main')?.dataset.cards43==='light',own=document.body.dataset.localTheme150==='1',st=document.body.style;
 mount.classList.toggle('light',light);
 const accent=own?st.getPropertyValue('--localAccent150'):classic&&state.look.art!==18?state.look.color:themes[theme]?.[1];
 mount.style.setProperty('--ac','color-mix(in srgb,'+(accent||'#ffae72')+',white 14%)');
 mount.style.setProperty('--wash','color-mix(in srgb,var(--ac) '+(light?11:8)+'%,var(--floor))');
 main.innerHTML='<div class="scroll"><header>'+refresh250.art258()+'<div class="head"><div class="split"><div class="brand"><img alt="" src="fajranto-180.png">Fajranto</div>'+B('close','×','close',T('Zamknij|Close|Закрити'))+'</div><h1>'+T('Centrum pracy|Work centre|Центр роботи')+'</h1>'+B('jobs','<b>'+esc(w.name)+'</b>'+ic('down'),'scope')+'</div></header><div class="tabbar"><i class="indicator"></i>'+names.map((n,i)=>B('tab'+i,n)).join('')+'</div><div class="clip"><div class="rail">'+[overview(),week(),pay()].map(v=>'<div class="page">'+v+'</div>').join('')+'</div></div></div><nav></nav>';
 const rail=q('.rail'),scroll=q('.scroll'),pages=all('.page'),tabs=all('.tabbar button'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 const nav=q('nav');
 for(const n of [...document.querySelectorAll('.tabs26>button:not([hidden])')].sort((a,b)=>a.style.order-b.style.order)){
  const center=n.id==='add',b=el('button',center?'central':'');b.type='button';
  const svg=n.querySelector(center?'.brand256 svg':'svg')?.cloneNode(true);if(svg)b.append(svg);
  b.append(center?'Fajrant!':n.getAttribute('aria-label')||n.innerText.trim()||n.title);
  b.onclick=()=>{if(valid()&&allow263()){hide();n.click()}};
  if(center){let start;b.style.touchAction='none';b.onpointerdown=e=>{start=e.clientY;b.setPointerCapture(e.pointerId)};b.onpointerup=e=>{if(start-e.clientY>32)b.click();start=null}}
  nav.append(b)
 }
 function display(v){
  position=Math.min(2,Math.max(0,v));rail.style.transform='translate3d('+(-100*position)+'%,0,0)';q('.indicator').style.transform='translateX('+100*position+'%)'
 }
 function go(i){
  cancelAnimationFrame(raf);const from=position,t=performance.now();tab=Math.max(0,Math.min(2,i));
  pages.forEach((p,j)=>{p.inert=tab!==j;tabs[j].setAttribute('aria-pressed',j===tab)});
  scroll.scrollTop=0;
  function step(now){if(!mount.isConnected||!dlg.open)return;const v=reduced.matches||from===tab?1:Math.min(1,Math.max(0,(now-t)/300));display(from+(tab-from)*(1-(1-v)**3));if(v<1)raf=requestAnimationFrame(step)}
  step(t)
 }
 go(tab);
 setup263();
 rail.onpointerdown=e=>{if(!e.target.closest('.map263,.spin263,input,textarea,select')&&e.isPrimary&&!e.button){block=false;drag={x:e.clientX,y:e.clientY,id:e.pointerId,v:position}}};
 rail.onpointermove=e=>{
  if(!drag||drag.id!==e.pointerId)return;
  const dx=drag.x-e.clientX,dy=e.clientY-drag.y;
  if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>7){drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';if(drag.axis==='x'){block=true;cancelAnimationFrame(raf);rail.setPointerCapture(e.pointerId)}}
  if(drag.axis==='x')display(drag.v+dx/rail.clientWidth)
 };
 rail.onpointerup=rail.onpointercancel=e=>{
  if(!drag||drag.id!==e.pointerId)return;const dx=drag.x-e.clientX;
  if(drag.axis==='x')go(e.type==='pointerup'&&Math.abs(dx)>50?tab+Math.sign(dx):tab);drag=null
 };
 root.addEventListener('keydown',e=>{if(e.target.closest('input,textarea,select,.spin263'))return;if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();go(tab+(e.key==='ArrowRight'?1:-1));tabs[tab].focus({preventScroll:true})}});
 main.onclick=e=>{
  const b=e.target.closest('button[data-a]');if(!b||!valid()||block&&e.detail&&rail.contains(b))return;
  const k=b.dataset.a;if(pages[1].contains(b))return handle263(k,b);
  if((k==='close'||k==='jobs')&&!allow263())return;if(k.startsWith('tab'))return go(Number(k.slice(-1)));
  if(k==='prev'||k==='next'){let d=date(month+'-01');d.setMonth(d.getMonth()+(k==='prev'?-1:1));const v=iso(d);if(!validDate(v))return;selected=v;render();return centre130(parent,tab)}
  if(k.startsWith('day:')||k.startsWith('log:')){
   const d=k.split(':')[1];hide();selected=d;render();return pick253()
  }
  const route={mine268:()=>MyWork268.setup(),close:()=>dlg.close(),jobs:()=>jobs(redraw),tools:()=>home(redraw),more:()=>legacy262(redraw),engine:()=>engineHome123(redraw),scan:()=>scanHome126(redraw),entries:()=>entries(redraw),finance:()=>finance132(redraw),history:()=>history(redraw),report:()=>report(redraw),rules:()=>rules(-1,redraw),leave:()=>{hide();openMark(true)},vac:()=>vacationReview120(redraw),l4:()=>{hide();window.L4105?.openReview115?.(month)}};
  route[k]?.()
 };
}
dlg.addEventListener('close',()=>{if(!dlg.open&&body.querySelector('#centre262')){body.replaceChildren();parentView=null}});
function legacy262(parent=home){
 if(masked)return guard(()=>{});
 screen('centre',typeof parent==='function'?parent:home);rev=state.rev;nav(()=>legacy262(parent));
 const m=centreModel130(),{z,daily,t,leave,comp}=m,w=work(),snapshot=state;
 h.textContent=T('Kontrola czasu i danych|Hours and data checks|Перевірка часу та даних');
 const openDay=d=>{if(snapshot!==state)return legacy262(parent);centreDay130(d,()=>legacy262(parent))};
 group('Czas pracy i grafik|Working time and schedule|Робочий час і графік');
 pair(T('Zapisana praca|Logged work|Записана робота'),duration(z.minutes));
 if(on('plan'))pair(T('Grafik (przed korektami nieobecności)|Schedule (before absence adjustments)|Графік (до корекції відсутностей)'),duration(daily.planned));
 if(!m.term||m.term.contract==='job'){pair(T('Wymiar orientacyjny|Estimated norm|Орієнтовна норма'),duration(t.nominal));if(t.configured&&!t.unknown&&!t.collision)pair(T('Różnica do wymiaru (nie rozliczenie nadgodzin)|Difference to norm (not overtime settlement)|Різниця до норми (не розрахунок понаднормових)'),(t.excess?'+':'−')+duration(t.excess||t.remaining))}
 pair(T('Nadgodziny wg ustawień płacowych|Overtime per pay settings|Понаднормові за налаштуваннями'),duration(z.ot));
 pair(T('Godziny nocne wg ustawień płacowych|Night hours per pay settings|Нічні за налаштуваннями'),duration(z.night));
 choose('engine',engineHome123);
 group('Sprawy do sprawdzenia|Items to review|Справи для перевірки');
 if(typeof DataAudit133!=='undefined')choose('audit',()=>audit133(legacy262));
 if(m.missingL4)bullet('absence',T('L4 do sprawdzenia|Sick leave to review|Лікарняний до перевірки'),()=>{dlg.close();window.L4105?.openReview115?.(m.k)});
 if(m.missingLeave)bullet('absence',T('Urlop do sprawdzenia|Leave to review|Відпустка до перевірки'),()=>vacationReview120(legacy262));
 if(daily.scan.length)bullet('scan',T('Smart Scan · do uzupełnienia|Smart Scan · to complete|Smart Scan · доповнити'),()=>scanHome126(legacy262),String(daily.scan.length));
 for(const d of daily.issues.filter(d=>d.issues.some(x=>x!=='scan')))bullet('plan',dateLabel(d.day),()=>openDay(d.day),d.issues.map(x=>T(({absence:'Kolizja z nieobecnością|Absence overlap|Перетин відсутності',missing:'Brak zapisu po planie|No log after planned shift|Немає запису після плану',compare:'Różnica plan / zapis|Plan / logged difference|Різниця план / запис',scan:'Smart Scan'})[x])).join(' · '));
 if(comp.length)bullet('engine',T('Rekompensata za pracę · do sprawdzenia|Work compensation · to review|Компенсація за роботу · перевірити'),()=>enginePeriod124(),String(comp.length));
 if(!daily.issues.length&&!daily.scan.length&&!m.missingL4&&!m.missingLeave&&!comp.length)note('Brak wykrytych spraw w tym miesiącu.|No detected review items this month.|Не виявлено справ за цей місяць.');
 reportDetails670(T('Porównaj dni z grafikiem|Compare days with schedule|Порівняти дні з графіком'),target=>{if(!daily.days.length)target.append(el('p','',T('Brak wpisów.|No entries.|Немає записів.')));for(const d of daily.days){const status=d.mark===3?'L4':d.mark===2?T('Urlop|Leave|Відпустка'):d.mark===1?T('Wolne|Day off|Вихідний'):'';bullet('plan',dateLabel(d.day)+(status?' · '+status:''),()=>openDay(d.day),T('Praca|Work|Робота')+' '+duration(d.actual)+(on('plan')?' · '+T('Grafik|Plan|Графік')+' '+duration(d.planned):''),undefined,target)}});
 group('Urlopy i nieobecności|Leave and absences|Відпустки та відсутності');
 pair(T('Pozostała pula wg kalendarza|Remaining calendar quota|Залишок за календарем'),leave.hourly?(leave.left<0?'−':'')+duration(Math.abs(leave.left)):String(leave.left)+' '+T('dni|days|днів'));
 if(leave.unknown)note('Saldo niepełne: brakuje godzin.|Incomplete balance: missing hours.|Неповний залишок: бракує годин.');
 choose('absence',()=>{dlg.close();openMark(true)});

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
 dlg.addEventListener('close',()=>dlg.classList.remove('quick60','quickGrid127'),{once:true});
 h.textContent=T('Dodaj wpis|Add entry|Додати запис');body.append(el('p','quickContext127',work().name+' · '+dateLabel(selected)));
 const grid=el('div','quickTiles127');
 const paths={shift:'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18 M12 7v5l3 2',absence:'M4 5h16v16H4z M8 3v4 M16 3v4 M4 10h16 M9 13l6 5 M15 13l-6 5',plan:workIcons63.plan,bonus:'M12 3v18 M3 12h18 M5 5l14 14 M19 5L5 19',minus:'M4 12h16',advance:'M3 7h18v13H3z M16 11h5v5h-5z M3 7l12-4',paid:'M3 5h18v14H3z M3 9h18 M7 15h4',driver:'M3 6h12v10H3z M15 9h4l2 4v3h-6 M6 18a2 2 0 1 0 0 .1 M18 18a2 2 0 1 0 0 .1',correct:'M4 16L16 4l4 4L8 20H4z',piece:'M4 4h16v16H4z M4 9h16 M9 4v16',sales:'M4 20L20 4 M7 4a3 3 0 1 0 0 6 3 3 0 0 0 0-6 M17 14a3 3 0 1 0 0 6 3 3 0 0 0 0-6',report:workIcons63.report,history:workIcons63.history,tax:workIcons63.tax,pdf:'M5 3h10l4 4v14H5z M12 10v7 M9 14l3 3 3-3',config:workIcons63.jobs};
 const tile=(k,cb,extra=false)=>{const b=btn('',()=>{if(b.hidden||b.disabled||busy||exiting||masked||document.body.classList.contains('guarded'))return;window.Interface146?.noteAction(k);cb()},'go30'+k,'quickTile127');b.dataset.kind=k;if(extra){b.dataset.searchOnly165='true';b.hidden=true}const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');const path=document.createElementNS(svg.namespaceURI,'path');path.setAttribute('d',paths[k]||workIcons63[k]||workIcons63.features);svg.append(path);b.append(svg,el('span','',k==='smart'?'Fajranto Lumi':name(k)));grid.append(b)};
 const back=()=>quick(search.value),available=quickOptions146(back),entries=window.Interface146?.orderActions(available,()=>{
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
 persist({...o.w,others},{rows:o.rows,rate:o.rate,look:{marks32:o.marks32||{},l4105:o.l4105,leave119:o.leave119,quota32:o.quota32??26,goals:o.goals||{},driver15:o.driver15}},selected,'restore',i<0?()=>{if(!masked&&work().name===o.w.name)rules(-1,home)}:null)
 }
 w.others.forEach((o,i)=>bullet('jobs',o.w.name,()=>swap(o,i),o.rows.length+' × '+T('zmiana|shift|зміна')));
 const n=field('new','Nowe miejsce pracy|New workplace|Нове місце роботи','');
 action('Dodaj i przełącz|Add and switch|Додати й перейти',()=>{const v=n.value.trim();check(v&&v!==w.name&&!w.others.some(o=>o.w.name===v));swap({w:{...P.blank(v),scope167:'id167:'+crypto.randomUUID()},rows:[],rate:0},-1)})
}
function taxFields(t,oneOff=false){
 const contract=field('contract','Umowa|Contract|Договір',t.contract,{job:T('Umowa o pracę|Employment|Трудовий'),civil:T('Umowa zlecenie|Mandate|Доручення'),task:T('Umowa o dzieło|Specific work|Підряду')});
 if(oneOff)contract.add(new Option(T('B2B · faktury i koszty|B2B · invoices and costs|B2B · рахунки й витрати'),'business282'));
 const kup=field('kup236','Koszty pracownicze (zł/mies.)|Employment costs (PLN/month)|Витрати працівника (зл/міс.)',t.kup236??250,{250:T('250 · standardowe|250 · standard|250 · стандартні'),300:T('300 · podwyższone, jeśli przysługują|300 · increased, if eligible|300 · підвищені за наявності права')});
 const pit=field('pit','PIT-2 · zł / mies.|PIT-2 · PLN / month|PIT-2 · зл / міс.',t.pit,{0:'0',100:'100',150:'150',300:'300'});
 const opts={};
 for(const [k,s] of Object.entries({healthOnly282:'Tylko zdrowotna · mam wymagany etat u innego pracodawcy i potwierdzenie płatnika|Health only · qualifying employment elsewhere, confirmed by payer|Лише медичний внесок · відповідна робота в іншого роботодавця, підтверджено платником',highPit282:'Zaliczka 32% na mój wniosek|32% advance at my request|Аванс 32% за моєю заявою',young:'Ulga do 26 lat|Under-26 relief|Пільга до 26 років',student:'Uczeń lub student do 26 lat|Student under 26|Студент до 26 років',sick:'Dobrowolne chorobowe|Optional sickness insurance|Добровільне страхування',ppk:'PPK · 2% + 1,5%|PPK · 2% + 1.5%|PPK · 2% + 1,5%',...(oneOff?{flat282:'Ryczałt 12% · jedna umowa do 200 zł brutto z określoną kwotą, poza własnym pracodawcą|12% flat tax · one fixed contract up to PLN 200 gross, not with my employer|Податок 12% · один договір до 200 зл брутто з фіксованою сумою, не зі своїм роботодавцем'}:{})}))opts[k]=toggle(T(s),!!t[k],()=>{},'tax'+k);
 function redraw(){
  const c=contract.value,student=c==='civil'&&opts.student.checked,healthOnly=c==='civil'&&!student&&opts.healthOnly282.checked;
  const flat=oneOff&&c!=='job'&&opts.flat282.checked;
  kup.parentElement.hidden=c!=='job';pit.parentElement.hidden=flat||c==='business282';
  const show={young:c!=='task'&&!flat,student:c==='civil',sick:c==='civil'&&!student&&!healthOnly,ppk:c!=='task'&&!student&&!healthOnly&&!flat,
   highPit282:c!=='job'&&!flat,healthOnly282:c==='civil'&&!student,flat282:c!=='job'};
  for(const k in opts)opts[k].parentElement.hidden=c==='business282'||!show[k]
 }
 opts.student.onchange=()=>{if(opts.student.checked){opts.young.checked=true;opts.healthOnly282.checked=false}redraw()};
 contract.onchange=()=>{
  pit.value=contract.value===t.contract?String(t.pit):'0';
  for(const [k,b] of Object.entries(opts))b.checked=contract.value===t.contract&&!!t[k];
  redraw()
 };
 opts.healthOnly282.onchange=redraw;if(oneOff)opts.flat282.onchange=redraw;redraw();
 return ()=>({contract:contract.value,...(contract.value==='job'?{kup236:+kup.value}:{}),pit:pit.parentElement.hidden?0:+pit.value,
  ...Object.fromEntries(Object.entries(opts).map(([k,b])=>[k,!b.parentElement.hidden&&b.checked]).filter(([k,on])=>on||!k.endsWith('282')))})
}
function estimateLabel(k){
 const year=+k.slice(0,4),rules=P.rules236(year),cap=rules.capYear;
 return T('Szacunek|Estimate|Оцінка')+' '+year+' · ZUS '+cap+' · PIT '+rules.pitYear
}
function disclaimer(k=M(),target=body){
 const more=el('details','payDetails176'),note=t=>more.append(el('p','',T(t)));
 more.append(el('summary','',T('Jak liczymy składki i PIT?|How contributions and tax are calculated|Як розраховуємо внески й PIT')));
 const year=+k.slice(0,4);
 target.append(el('p','',estimateLabel(k)+' · '+T('Roczny limit podstawy składek emerytalnych i rentowych|Annual pension contribution base limit|Річний ліміт бази пенсійних внесків')+' '+money(P.pensionCap(year))));
 const ref=P.rules236(year);
 if(ref.minimum!==null){
  target.append(el('p','',T('2027 · Minimum brutto na pełnym etacie|2027 · Full-time gross minimum|2027 · Мінімум брутто за повної зайнятості')+' '+money(ref.minimum)+' · '+T('miesięcznie. Zlecenia objęte stawką minimalną|per month. Eligible mandates|на місяць. Договори доручення з мінімальною ставкою')+' '+money(ref.hourly)+'/h.'));
  note('Kwoty informacyjne, bez automatycznego wyrównania. Stawki godzinowej zlecenia nie porównuj ze stawką netto na etacie.|Reference only, no automatic adjustment. Do not compare the mandate rate with net employment pay.|Довідкові суми без автоматичної доплати. Не порівнюйте ставку доручення з нетто за трудовим договором.');
 }
 target.append(more);
 if(year!==ref.capYear)target.append(el('p','',T('Brak odrębnych parametrów dla tego roku. Użyto lat wskazanych powyżej.|No separate parameters for this year. Using the years shown above.|Немає окремих параметрів на цей рік. Використано зазначені вище роки.')));
 note('Etat · 12% do 120 000 zł dochodu u tego płatnika, potem 32% od nadwyżki. Koszty 250 lub 300 zł. Ulga dla młodych do 85 528 zł łącznie, bez dzieła.|Employment · 12% up to PLN 120,000 with this payer, then 32% on the excess. Costs PLN 250 or 300. Combined youth relief up to PLN 85,528, excluding specific work.|Трудовий договір · 12% до 120 000 зл у цього платника, далі 32% від перевищення. Витрати 250 або 300 зл. Пільга для молоді до 85 528 зл сукупно, крім підряду.');
 note('Zlecenie i dzieło · zwykle 12% zaliczki i 20% kosztów. Przy rozliczeniu rocznym może wyjść dopłata. PIT-2 wpisz zgodnie z oświadczeniem. Przy kilku płatnikach łącznie do 300 zł miesięcznie.|Mandate and specific work · normally 12% advance, 20% costs. Annual tax may be higher. Enter declared PIT-2, up to PLN 300 per month across all payers.|Доручення та підряд · зазвичай аванс 12%, витрати 20%. За рік можлива доплата. PIT-2 за заявою до 300 зл на місяць у всіх платників разом.');
 note('Mały etat · szacujemy ograniczenie składki zdrowotnej według zasad z 2021 r. Jeśli dzielisz PIT-2, potwierdź kwotę z kadrami.|Low pay · the health cap is estimated under 2021 rules. Check with payroll if splitting PIT-2.|За малої зарплати ліміт медичного внеску оцінено за правилами 2021 р. Якщо ділите PIT-2, звірте суму з бухгалтерією.');
 note('Szacunek dla jednego miejsca pracy według miesięcy pracy. PPK pracodawcy w tym samym miesiącu. Sprawdź datę wypłaty, limity z innych umów i szczególne koszty na pasku płac.|Estimate by work month at one workplace, including same-month employer PPK. Check payment dates, other contracts and special costs against payroll.|Оцінка за місяцем роботи в одному місці з PPK роботодавця того ж місяця. Звірте дату виплати, інші договори та особливі витрати.')
}
function breakdown(y,target=body){
 const line=(s,v,cls='')=>pair(T(s),money(v),cls,target);
 line('Brutto|Gross|Брутто',y.gross);
 line('ZUS',y.zus);
 line(y.healthOnly282?'Tylko zdrowotna|Health only|Лише медичний внесок':'Zdrowotna|Health insurance|Медичне страхування',y.health);
 if(y.healthLimit282)line('Obniżenie składki już uwzględnione · sprawdź PIT-2|Health reduction included · check PIT-2|Зменшення вже враховано · перевірте PIT-2',y.healthLimit282);
 if(y.employer282)line('PPK pracodawcy w przychodzie|Employer PPK in income|PPK роботодавця в доході',y.employer282);
 if(y.free)line('Ulga dla młodych · zwolniony przychód|Youth relief · exempt revenue|Пільга для молоді · звільнений дохід',y.free);
 line('Koszty uzyskania przychodu|Tax-deductible costs|Витрати для оподаткування',y.costs236);
 if(y.highBase282)line('Podstawa objęta stawką 32%|Base taxed at 32%|База за ставкою 32%',y.highBase282*100);
 line(y.flat282?'PIT · ryczałt 12%|PIT · flat tax 12%|PIT · податок 12%':'Zaliczka PIT|PIT advance|Аванс PIT',y.pit);
 line('PPK',y.ppk);line('Netto|Net|Нетто',y.net,'strong30')
}
function calculator(parent){
 screen('tax',parent);
 body.append(btn(T('Symulacje wynagrodzenia|Pay scenarios|Симуляції оплати'),()=>scenario171(()=>calculator(parent)),'openScenario171','primary'));
 const amt=field('cash','Kwota miesięczna (zł)|Monthly amount (PLN)|Сума на місяць (зл)',6000,'cash');
 const year=field('year','Rok obliczeń|Calculation year|Рік розрахунку',M().slice(0,4),{2026:'2026',2027:'2027',[M().slice(0,4)]:M().slice(0,4)});
 const dir=field('dir','Przelicz|Convert|Перерахунок','gross',{gross:'Brutto → netto',net:'Netto → brutto'});
 const read=taxFields(P.term(work(),selected)||P.defaults,true);
 const prior=field('prior','Dochód z etatu u tego płatnika od stycznia do poprzedniego miesiąca (zł)|Employment income with this payer before this month (PLN)|Дохід за трудовим договором у цього платника до цього місяця (зл)',0,'cash');
 const zusBase=field('zusBase','Podstawa składek emerytalnych od stycznia przed tym miesiącem (zł)|Prior pension contribution base (PLN)|База пенсійних внесків з початку року до цього місяця (зл)',0,'cash');
 const used=field('used','Wykorzystana ulga dla młodych (zł)|Youth relief already used (PLN)|Використана пільга (зл)',0,'cash');
 // Keep invoices in the same selector, but outside payroll and monthly storage.
 const contract=$('p30contract');body.insertBefore(contract.parentElement,amt.parentElement);
 const business=el('div');body.append(business);
 business.append(el('p','',T('Wpisz kwoty za ten sam miesiąc. Podatek i składki przepisz z księgowości. Wpisz 0, jeśli kwota nie występuje. Symulacja nie zmieni wypłat.|Use one month. Enter tax and contributions from your accounts. Enter 0 if not applicable. This simulation does not change payments.|Вкажіть суми за один місяць. Податок і внески візьміть з бухгалтерії. Якщо суми немає, введіть 0. Розрахунок не змінить виплати.')));
 const amounts=[
  ['invoice','Opłacone faktury bez VAT (zł)|Paid invoices excluding VAT (PLN)|Оплачені рахунки без ПДВ (зл)'],
  ['expenses','Koszty bez poniższych składek i podatku (zł)|Costs excluding contributions and tax below (PLN)|Витрати без внесків і податку нижче (зл)'],
  ['social','Składki społeczne i pozostałe bez zdrowotnej (zł)|Social and other contributions excluding health (PLN)|Соціальні й інші внески без медичного (зл)'],
  ['health','Składka zdrowotna (zł)|Health insurance (PLN)|Медичний внесок (зл)'],
  ['incomeTax','Podatek dochodowy z działalności (zł)|Business income tax (PLN)|Податок з підприємницької діяльності (зл)'],
  ['otherNet','Opcjonalnie · netto z innych umów (zł)|Optional · take-home pay from other contracts (PLN)|Додатково · нетто за іншими договорами (зл)']
 ].map(([key,title])=>{const f=field(key+'282',title,'','cash');business.append(f.parentElement);return f});
 const info=el('div');body.append(info);
 function updateYear(){
 body.querySelectorAll('.line30').forEach(e=>e.remove());
 info.replaceChildren();disclaimer(year.value,info)
 }
 updateYear();
 function controls282(){
  const t=read(),b2b=t.contract==='business282';
  business.hidden=!b2b;
  for(const node of [amt.parentElement,dir.parentElement,year.parentElement,info,loadButton,loadInfo])node.hidden=b2b;
  prior.parentElement.hidden=t.contract!=='job';
  zusBase.parentElement.hidden=b2b||t.contract==='task'||t.contract==='civil'&&(t.student||!!t.healthOnly282);
  used.parentElement.hidden=!t.young;
  amt.parentElement.firstChild.textContent=t.flat282?T('Kwota jednej umowy (zł)|Single contract amount (PLN)|Сума одного договору (зл)'):T('Kwota miesięczna (zł)|Monthly amount (PLN)|Сума на місяць (зл)')
 }
 const clearResult236=()=>{body.querySelectorAll('.line30').forEach(e=>e.remove());controls282()};
 for(const e of body.querySelectorAll('input,select'))for(const event of ['input','change'])e.addEventListener(event,clearResult236);
 year.onchange=()=>{prior.value=zusBase.value=used.value='0';updateYear()};
 function run(){
  clearResult236();
  if(contract.value==='business282'){
   const values=amounts.map((f,i)=>i===5&&!f.value.trim()?0:num(f));
   const b=P.business282(...values);check(b);
   pair(T('Łączne wydatki firmy|Total business outgoings|Витрати бізнесу разом'),money(b.spent));
   pair(T('Pozostaje z B2B|Remaining from B2B|Залишок від B2B'),money(b.left),values[5]?'':'strong30');
   if(values[5])pair(T('Razem z innymi umowami|Including other contracts|Разом з іншими договорами'),money(b.combined),'strong30');
   body.scrollTop=body.scrollHeight;return
  }
  const t=read(),n=num(amt),val=f=>f.parentElement.hidden?0:num(f);
  const r=(dir.value==='gross'?P.tax:P.inverse)(n,t,{year:+year.value,base:Math.round(val(prior)/100),z:val(zusBase),free:val(used)});
  if(r.review282||t.flat282&&!n)throw Error(T('Sprawdź kwotę umowy. Ryczałt wymaga jednej określonej należności do 200 zł brutto.|Check the amount. Flat tax requires one fixed contract up to PLN 200 gross.|Перевірте суму. Потрібен один договір із визначеною сумою до 200 зл брутто.'));
  breakdown(r);body.scrollTop=body.scrollHeight
 }
 body.append(btn(T('Wczytaj zapisane podstawy od stycznia do poprzedniego miesiąca|Load recorded year-to-date bases before the month|Завантажити записані бази з початку року до місяця'),()=>{if(masked)return guard(()=>{});const z=summary(M()),p=z.prior;year.value=M().slice(0,4);prior.value=p.base;zusBase.value=p.z/100;used.value=p.free/100;updateYear();},'taxPrior171','soft30'));
 note('Wczytanie podstaw dotyczy aktywnego miejsca pracy i wybranego miesiąca w kalendarzu. Nie uwzględnia dochodów z innych umów lub miejsc pracy.|Loaded bases are for the active workplace and calendar month. Other jobs or contracts are not included.|Бази стосуються активного місця роботи та місяця календаря. Інші договори й місця роботи не враховані.');
 const loadButton=$('taxPrior171'),loadInfo=body.lastElementChild;
 controls282();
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
 const salesGross=field('scSalesGross171','Prowizja jako|Commission as|Комісія як',0,{0:'Netto',1:'Brutto'});
 const unitsOn=toggle(T('Dodaj jednostki lub zadania|Add units or tasks|Додати одиниці або завдання'),false,()=>draw(),'scUnitsOn171');
 const qty=field('scQty171','Liczba jednostek (do 3 miejsc po przecinku)|Units (up to 3 decimal places)|Кількість одиниць (до 3 знаків)',1,'cash');
 const price=field('scPrice171','Za jednostkę (zł)|Per unit (PLN)|За одиницю (зл)',0,'cash');
 const unitsGross=field('scUnitsGross171','Kwota za jednostkę|Unit amount|Сума за одиницю',0,{0:'Netto',1:'Brutto'});
 const bonusOn=toggle(T('Dodaj próbną premię|Add a trial bonus|Додати пробну премію'),false,()=>draw(),'scBonusOn171');
 const bonus=field('scBonus171','Kwota premii (zł)|Bonus amount (PLN)|Сума премії (зл)',0,'cash');
 const bonusGross=field('scBonusGross171','Premia jako|Bonus as|Премія як',0,{0:'Netto',1:'Brutto'});
 const result=el('div');result.id='scenarioResult171';result.setAttribute('aria-live','polite');body.append(result);
 function draw(reset=false){
  const k=month.value;if(reset&&validDate(k+'-01')){const t=P.term(w,k+'-01')||P.defaults,c=P.config170(w,k);rate.value=(P.term(w,k+'-01')?.rate??state.rate)/100;startDay.value=k===day().slice(0,7)?day():k+'-01';salesPct.value=t.pct/100;price.value=t.mode==='piece'?t.rate/100:0;salesGross.value=unitsGross.value=bonusGross.value=t.gross?'1':'0';method.value=c?.enabled&&(c.commission!=='none'||c.bonuses.some(x=>x.metric==='sales'))?'auto':'manual';}
  info.replaceChildren();if(validDate(k+'-01')){const t=P.term(w,k+'-01');pair(T('Model wynagrodzenia|Pay model|Модель оплати'),modes[t?.mode||'hour']+' · '+(t?.gross?'Brutto':'Netto'),'',info);if(P.config170(w,k)?.enabled)pair(T('Reguły prowizji i premii|Commission and bonus rules|Правила комісій і премій'),T('Aktywne|Active|Активні'),'',info)}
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
  if(r.baseline.review235)result.append(el('p','',warning235(r.baseline)));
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
 const gross=field('rulesGross170','Kwoty naliczane jako|Calculated amounts|Нараховані суми',old?.gross?'1':'0',{0:'Netto',1:'Brutto'});
 const commission=field('rulesCommission170','Model prowizyjny|Commission model|Модель комісії',old?.commission||'none',{none:label('Bez prowizji automatycznej','No automatic commission','Без автоматичної комісії'),progressive:label('Progresywny · od nadwyżki','Progressive · marginal','Прогресивний · понад поріг'),threshold:label('Progowy · od całości','Threshold · entire sales','Пороговий · усі продажі')});
 const tiers=field('rulesTierCount170','Liczba progów|Number of tiers|Кількість порогів',old?.tiers?.length||2,Object.fromEntries([1,2,3,4,5,6].map(n=>[n,String(n)])));
 const ts=Array.from({length:6},(_,i)=>[field('rulesThreshold170'+i,label('Próg sprzedaży','Sales threshold','Поріг продажів')+' '+(i+1)+' (zł)',(old?.tiers?.[i]?.threshold??i*100000)/100,'cash'),field('rulesRate170'+i,label('Prowizja','Commission','Комісія')+' '+(i+1)+' (%)',(old?.tiers?.[i]?.rate??0)/100,'cash')]);ts[0][0].readOnly=true;
 const bonuses=field('rulesBonusCount170','Liczba premii|Number of bonuses|Кількість премій',old?.bonuses?.length||0,Object.fromEntries([0,1,2,3,4].map(n=>[n,String(n)])));
 const bs=Array.from({length:4},(_,i)=>{const b=old?.bonuses?.[i];return [field('rulesMetric170'+i,label('Warunek premii','Bonus condition','Умова премії')+' '+(i+1),b?.metric||'sales',{sales:label('Sprzedaż (zł)','Sales (PLN)','Продажі (зл)'),minutes:label('Godziny pracy','Hours worked','Робочі години'),days:label('Dni pracy','Workdays','Робочі дні')}),field('rulesMin170'+i,'Minimum (zł / h / dni)|Minimum (PLN / h / days)|Мінімум (зл / год / дні)',b?(b.metric==='sales'?b.threshold/100:b.metric==='minutes'?(b.threshold/60).toFixed(2):b.threshold):0,'cash'),field('rulesKind170'+i,'Rodzaj premii|Bonus type|Вид премії',b?.kind||'cash',{cash:label('Kwota (zł)','Amount (PLN)','Сума (зл)'),percent:label('Procent (%)','Percentage (%)','Відсоток (%)')}),field('rulesValue170'+i,'Wartość premii|Bonus value|Значення премії',b?b.value/100:0,'cash')]});
 const preview=el('div');body.append(preview);
 const read=()=>{const c={from:from.value,enabled:enabled.value==='on'};if(!c.enabled)return c;return {...c,gross:gross.value==='1',commission:commission.value,tiers:commission.value==='none'?[]:ts.slice(0,+tiers.value).map(([threshold,rate],i)=>({threshold:i?num(threshold):0,rate:num(rate,10000)})),bonuses:bs.slice(0,+bonuses.value).map(([metric,min,kind,value])=>({metric:metric.value,threshold:metric.value==='minutes'?num(min,44640,60):metric.value==='days'?num(min,31,1):num(min),kind:kind.value,value:num(value,kind.value==='percent'?10000:999999999)}))}};
 function draw(){const on=enabled.value==='on',commissionOn=on&&commission.value!=='none';for(const f of [gross,commission,bonuses])f.parentElement.hidden=!on;tiers.parentElement.hidden=!commissionOn;ts.forEach((g,i)=>g.forEach(f=>f.parentElement.hidden=!commissionOn||i>=+tiers.value));bs.forEach((g,i)=>g.forEach(f=>f.parentElement.hidden=!on||i>=+bonuses.value));preview.replaceChildren();if(!on)return;let c;try{c=read()}catch{}if(!P.validRule170(c)){preview.textContent=label('Uzupełnij rosnące progi oraz wartości premii.','Complete ascending thresholds and bonus values.','Заповніть зростаючі пороги та значення премій.');return}const z=summary(from.value);const sales=z.items.filter(x=>x.saleRule170).reduce((n,x)=>n+x.sales,0);pair(label('Sprzedaż automatyczna wg zapisów','Automatic sales per records','Автоматичні продажі за записами'),money(sales),'',preview);pair(label('Prowizja wg nowych reguł','Commission under new rules','Комісія за новими правилами'),money(P.commission170(sales,c))+(c.gross?' brutto':' netto'),'',preview)}
 for(const f of [from,enabled,gross,commission,tiers,bonuses,...ts.flat(),...bs.flat()])f.addEventListener('change',draw);draw();
 note('Progresywna: stawka progu dotyczy tylko nadwyżki. Progowa: najwyższa osiągnięta stawka dotyczy całej sprzedaży automatycznej. Premie sumują się po osiągnięciu własnych warunków; procent sprzedaży liczony od oznaczonej sprzedaży, procent za czas lub dni od podstawy w tej samej jednostce brutto/netto. Zapisuj tylko faktyczną sprzedaż. Ręczne prowizje pozostają osobno. Przy nieobecnościach lub niepełnej podstawie procent od podstawy wymaga sprawdzenia. Reguły nie potwierdzają przelewu.|Progressive: the rate applies only to the marginal band. Threshold: the highest reached rate applies to all automatic sales. Bonuses add up when their own thresholds are reached; sales percentages use enrolled sales, time/day percentages use base pay in the same gross/net basis. Record only actual sales. Manual commissions remain separate. Base percentages require review with absences or incomplete base. Rules do not confirm transfers.|Прогресивна: ставка діє лише на частину понад поріг. Порогова: найвища досягнута ставка діє на всі автоматичні продажі. Премії додаються за власними умовами; відсоток продажів від позначених продажів, за час або дні — від бази у тій же одиниці брутто/нетто. Записуйте фактичні продажі. Ручні комісії окремо. Відсотки від бази потребують перевірки при відсутності чи неповній базі. Правила не підтверджують переказ.');
 action('Zapisz reguły|Save rules|Зберегти правила',()=>{const c=read(),history=[...(w.payRules170||[]).filter(x=>x.from!==c.from),c].sort((a,b)=>a.from.localeCompare(b.from));check(P.validRules170(history));if(c.from<=day().slice(0,7)&&!confirm(T('Przeliczyć reguły od tego miesiąca? Ręczne prowizje i zapisane wypłaty pozostaną bez zmian.|Recalculate rules from this month? Manual commissions and logged payments stay unchanged.|Перерахувати правила з цього місяця? Ручні комісії й записані виплати не зміняться.')))return;persist({...w,payRules170:history},{},selected)});
 if(w.payRules170?.length){group('Historia reguł|Rule history|Історія правил');for(const c of [...w.payRules170].sort((a,b)=>b.from.localeCompare(a.from)))bullet('rules',monthLabel(c.from)+' · '+(c.enabled?label('Aktywne','Active','Активні'):label('Wyłączone','Off','Вимкнено')),()=>{from.value=c.from;enabled.value=c.enabled?'on':'off';gross.value=c.gross?'1':'0';commission.value=c.commission||'none';tiers.value=c.tiers?.length||2;bonuses.value=c.bonuses?.length||0;c.tiers?.forEach((p,i)=>{ts[i][0].value=p.threshold/100;ts[i][1].value=p.rate/100});c.bonuses?.forEach((b,i)=>{bs[i][0].value=b.metric;bs[i][1].value=b.metric==='sales'?b.threshold/100:b.metric==='minutes'?(b.threshold/60).toFixed(2):b.threshold;bs[i][2].value=b.kind;bs[i][3].value=b.value/100});draw()})}
}
dlg.addEventListener('close',()=>{if(!dlg.open&&body.querySelector('#pay265,#pay267')){body.replaceChildren();dlg.oncancel=null;parentView=null}});
function rules(idx=-1,parent=home,stage=null){
 if(masked)return guard(()=>{});
 screen('rules',parent);const w=work(),reference=idx>=0?w.terms[idx].day:stage?.date||day(),prior=P.term(w,reference),t=w.terms[idx]||(!prior?.expired167&&prior)||{...P.defaults,rate:state.rate};
 const date265=idx>=0?t.day:reference;
 rev=state.rev;
 const mode=field('mode','Sposób rozliczenia|Pay model|Вид оплати',t.mode,modes);
 const hint176=el('p','payHint176');body.append(hint176);
 const until167=field('until167','Obowiązuje do (opcjonalnie)|Effective until (optional)|Діє до (необов’язково)',t.end167||'','date');
 const basis167=field('basis167','Naliczanie dniówki|Daily pay basis|Основа денної оплати',t.dayBasis167||(t.mode==='day'?'calendar':'start'),{calendar:T('Dzień kalendarzowy (dotychczasowe)|Calendar day (legacy)|Календарний день (попереднє)'),start:T('Data rozpoczęcia pracy|Shift start date|Дата початку зміни'),shift:T('Każda zmiana|Each shift|Кожна зміна')});
 const unit167=field('unit167','Jednostka rozliczenia|Pay unit|Одиниця оплати',t.payKind167||'job',units167());
 const from=field('from','Obowiązuje od|Effective from|Діє з',date265,'date');
 const value=field('rate','Stawka lub podstawa (zł)|Rate or base (PLN)|Ставка або оклад (зл)',t.rate/100,'cash');
 const tax=field('unit','Rodzaj kwoty|Amount type|Тип суми',+t.gross,{0:'Netto',1:'Brutto'});
 const pct=field('pct','Prowizja od sprzedaży (%)|Sales commission (%)|Комісія (%)',t.pct/100,'cash');
 const norm=field('norm','Godziny w miesiącu do obliczeń|Monthly hours for calculations|Години на місяць',t.norm,'cash');
 const salaryCycle=field('salaryCycle168','Podstawa pensji|Salary period|Період окладу',t.salaryCycle168||'month',{month:T('Miesięcznie|Monthly|Щомісяця'),week:T('Co 7 dni|Every 7 days|Кожні 7 днів'),fortnight:T('Co 14 dni|Every 14 days|Кожні 14 днів')});
 const partial=field('partial168','Niepełny miesiąc pensji|Partial salary month|Неповний місяць окладу',t.partial168||'manual',{manual:T('Sprawdź ręcznie (dotychczasowe)|Review manually (existing)|Перевірити вручну (попереднє)'),calendar:T('Proporcja dni kalendarzowych|Calendar-day proportion|Пропорція календарних днів')});
 const salaryFrom=field('salaryFrom168','Pierwszy dzień naliczania (opcjonalnie)|First accruing day (optional)|Перший день нарахування (необов’язково)',t.salaryFrom168||'','date');
 const salaryNote=el('p','',T('Podstawa co 7/14 dni i proporcja kalendarzowa to wybrana metoda matematyczna, nie ustawowe rozliczenie nieobecności. L4 i urlop wymagają osobnego sprawdzenia.|7/14-day and calendar proportion are selected calculation methods, not statutory absence settlements. Review sick leave and leave separately.|7/14-денна та календарна пропорція — вибрані методи розрахунку, а не законодавчий розрахунок відсутності. Лікарняні й відпустку перевірте окремо.'));body.append(salaryNote);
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
 salaryCycle.parentElement.hidden=partial.parentElement.hidden=salaryNote.hidden=!fixed;partial.parentElement.hidden=!fixed||salaryCycle.value!=='month';salaryFrom.parentElement.hidden=!fixed||salaryCycle.value==='month'&&partial.value!=='calendar';
 }
 body.insertBefore(from.parentElement,until167.parentElement);
 body.insertBefore(value.parentElement,basis167.parentElement);
 body.insertBefore(tax.parentElement,basis167.parentElement);
 mode.onchange=salaryCycle.onchange=partial.onchange=change;change();
 note('Pensja i podstawa z prowizją obowiązują od pierwszego dnia miesiąca. Stała pensja kierowcy ma pierwszeństwo. Zlecenia i sprzedaż wpisuj przez Fajrant!|Salary and base plus commission start on the first of a month. Fixed driver pay takes priority. Enter jobs and sales via Fajrant!|Оклад діє з першого дня місяця. Оклад водія має пріоритет. Замовлення й продажі додавайте через Fajrant!');
 const premium176=el('details','payDetails176');premium176.id='premiums176';premium176.open=!!(t.ot||t.night);
 premium176.append(el('summary','',T('Dodatki automatyczne · nadgodziny i noc|Automatic extras · overtime and night|Автоматичні доплати · понаднормові й нічні')));body.append(premium176);
 const startPremium176=body.children.length;
 const otBasis234=field('otBasis234','Próg nadgodzin|Overtime threshold|Поріг понаднормових',t.otBasis234||'calendar',{start:T('Razem według daty rozpoczęcia|Group by start date|Разом за датою початку'),shift:T('Osobno dla każdej zmiany|Each shift separately|Окремо за кожну зміну'),calendar:T('Dzień kalendarzowy (reset o północy)|Calendar day (reset at midnight)|Календарна доба (скидання опівночі)')});
 note('Według daty rozpoczęcia sumujemy wszystkie zmiany zaczęte tego samego dnia, także po północy. W obu trybach bez resetu próg i mnożnik są z początku zmiany. To szacunek według ustawień.|Start date groups shifts starting on the same day, including hours after midnight. Both continuous modes use the starting threshold and multiplier. This is a settings-based estimate.|За датою початку підсумовуємо зміни, розпочаті в один день, включно з годинами після півночі. Обидва режими без скидання використовують початковий поріг і множник. Це оцінка за налаштуваннями.');
 note('0 wyłącza dodatek. Przy dniówce przyjmujemy 8 h. Wpisz tylko dodatki, których nie uwzględnia już stawka.|0 disables an extra. 8 h for daily pay. Avoid premiums already included in the rate.|0 вимикає доплату. Для денної ставки 8 год. Не дублюйте доплати.');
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
 function read265(){
 const x={...read(),day:from.value,mode:mode.value,rate:num(value,mode.value==='hour'?9999999:999999999),gross:!!+tax.value,pct:num(pct,10000),norm:num(norm,744,1),otBasis234:otBasis234.value,ot:Math.round(num(ot,2400)*.6),mult:num(mult,1000,1),night:num(night),start:minutes(start.id),end:minutes(end.id)};
 check(validDate(x.day)&&x.norm&&x.mult>=100&&(!x.night||x.start!==x.end));
 x.modern167=true;if(['fixed','sales'].includes(x.mode)){if(salaryCycle.value!=='month')x.salaryCycle168=salaryCycle.value;else if(partial.value==='calendar')x.partial168='calendar';if((x.salaryCycle168||x.partial168)&&salaryFrom.value)x.salaryFrom168=salaryFrom.value}if(until167.value)x.end167=until167.value;if(x.mode==='day')x.dayBasis167=basis167.value;if(x.mode==='piece'){x.payKind167=unit167.value;if(['time','manual'].includes(x.payKind167)){x.rate=0;x.ot=0;x.night=0}}
 check(!x.end167||validDate(x.end167)&&x.end167>=x.day);check(!x.salaryFrom168||validDate(x.salaryFrom168)&&x.salaryFrom168.startsWith(x.day.slice(0,7))&&x.salaryFrom168>=x.day&&(!x.end167||x.salaryFrom168<=x.end167));
 const old=P.term(w,move(x.day,-1));
 if(([old?.mode,x.mode].some(m=>['sales','fixed'].includes(m)))&&!x.day.endsWith('-01'))throw Error(T('Przy zmianie pensji wybierz pierwszy dzień miesiąca.|Choose the first of the month for salary changes.|Для зміни окладу виберіть перше число.'));
 const i=w.terms.findIndex(r=>r.day===x.day);check(i<0||idx<0||idx===i);
 return x
 }
 const snapshot=state,scope=accountSuffix(),mount=el('div'),fields=[...body.children],contract=contractNode176.querySelector('select');
 for(const option of mode.options)option.hidden=option.disabled=['hour','fixed'].includes(option.value);
 mount.id='pay265';body.replaceChildren(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s),css=el('style'),main=el('main');
 css.textContent="*{box-sizing:border-box}\n:host{font:15px I,system-ui,sans-serif;letter-spacing:-.3px;--ink:#fffbff;--dim:#e3d6e8;--edge:#ffffff26;--card:#ffffff0e;--gold:#ffbf69;--mint:#97efd0;--violet:#e4b7f7;--floor:#180b20;color:var(--ink);text-align:left}\n:host(.light){--ink:#30192e;--dim:#633e59;--edge:#53254829;--card:#ffffffa8;--gold:#914007;--mint:#0a7166;--violet:#82439c;--floor:#fff6ee}\nmain{background:linear-gradient(180deg,var(--wash),var(--floor) 85%);position:relative;height:100%;isolation:isolate;overflow:hidden}\nbutton{color:inherit;font:inherit;letter-spacing:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer;touch-action:manipulation;transition:scale .15s}\nbutton:active{scale:.98}button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}\nsvg:not(.land){width:23px;height:23px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\nheader{height:clamp(146px,18.7dvh,180px);color:white;position:relative;overflow:hidden;background:#29132c;box-sizing:content-box;padding-top:env(safe-area-inset-top)}\n.land{position:absolute;width:100%;height:345px;left:0;bottom:-111px;pointer-events:none}\nheader:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1d092b93,transparent 71%),linear-gradient(transparent 78%,var(--wash));pointer-events:none}\n.head{position:relative;z-index:1;padding:2px 17px}\n.row,.split,.brand,.tabbar,.line,.actions,.month,.entry,nav{display:flex;align-items:center;gap:9px}\n.split,.month{justify-content:space-between}\n.brand{font-size:19px;font-weight:730}.brand img{width:30px;border-radius:9px}\n.close,.arrow{font-size:30px;text-align:center;width:42px;height:42px}\nh1{font-size:clamp(23px,7vw,32px);letter-spacing:-1px;margin:6px 0 8px;line-height:1.16}\n.scope{display:inline-flex;align-items:center;padding:6px 12px;border:1px solid #fff6;border-radius:30px;background:#1f102893;max-width:72%;font-size:14px}\n.scope b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.scope svg{margin-left:7px;width:16px}\n.scroll{height:100%;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.scroll::-webkit-scrollbar{display:none}\n.tabbar{position:sticky;z-index:3;top:0;padding:5px;margin:10px 14px 0;background:color-mix(in srgb,var(--floor),var(--ink) 8%);border:1px solid var(--edge);border-radius:16px;gap:0;isolation:isolate}\n.tabbar button{flex:1;text-align:center;font-size:14px;font-weight:650;height:37px}.tabbar button[aria-pressed=true]{color:#241022}\n.indicator{position:absolute;left:5px;top:5px;bottom:5px;width:calc((100% - 10px)/3);background:var(--ac);border-radius:11px;z-index:-1}\n.rail{display:flex;width:100%;align-items:flex-start;touch-action:pan-y}\n.page{width:100%;flex:none;padding:14px 14px calc(110px + env(safe-area-inset-bottom));display:grid;gap:13px;overflow-wrap:anywhere;grid-template-columns:100%}\n.page[inert]{height:0;padding-bottom:0;overflow:visible;pointer-events:none}\nmain .clip{overflow:clip}\n.card,.group,.notice{border:1px solid var(--edge);background:var(--card);border-radius:20px;overflow:hidden}\n.card{padding:16px}\nh2,h3,p{margin:0}h2{font-size:18px;letter-spacing:-.5px}h3{font-size:16px}\nstrong{font-size:clamp(24px,7.6vw,36px);letter-spacing:-1.1px;line-height:1.2}\n.shift strong{display:block;margin:10px 0 14px;font-size:clamp(27px,8.4vw,40px)}\n.shift svg,.actions button:first-child svg,.line svg{color:var(--mint)}\n.cta{border-radius:14px;width:100%;background:var(--ac);color:#251225;min-height:49px;text-align:center;font-weight:730;font-size:18px}\n.metrics{display:grid;grid-template-columns:1fr 1.15fr;margin-top:13px}\n.metrics button{display:grid;gap:4px;padding-left:9px;min-width:0}\n.metrics button+button{border-left:1px solid var(--edge);padding-left:17px}\n.metrics strong{font-size:clamp(21px,6.6vw,32px)}\nsmall,p{font-size:14px;color:var(--dim);line-height:1.38}\n.month{font-weight:680;min-height:33px;font-size:17px}\n.month .arrow{font-size:22px;width:32px;height:33px}\n.notice{color:var(--gold);border-color:color-mix(in srgb,currentColor,transparent 40%);padding:13px;border-radius:15px;display:flex;align-items:center;gap:8px;font-size:14px}\n.notice b{margin-left:auto}.notice span{color:var(--ink)}\n.actions{gap:0;padding:4px 0}\n.actions button{flex:1;font-size:13px;display:grid;justify-items:center;gap:7px;font-weight:630;min-height:52px;text-align:center}\n.actions button+button{border-left:1px solid var(--edge)}.actions svg{color:var(--violet);width:27px;height:27px}\n.line{width:100%;min-height:52px;padding:13px 15px;font-weight:620}.line+.line{border-top:1px solid var(--edge)}\n.line span{margin-left:auto;text-align:right;font-size:14px;font-weight:540}.line svg:last-child{width:17px;color:var(--dim)}\n.group .line:nth-child(even) svg:first-child{color:var(--violet)}\n.timeline{position:relative;padding-left:22px}\n.timeline:before{content:'';position:absolute;left:7px;top:24px;bottom:29px;width:2px;background:var(--edge)}\n.entry{position:relative;padding:11px 9px;width:100%;justify-content:space-between;min-height:64px;border-bottom:1px solid var(--edge)}\n.entry:before{content:'';position:absolute;width:12px;height:12px;left:-20px;top:22px;background:var(--point,var(--dim));border-radius:50%}\n.entry span{display:grid;gap:3px}.entry span:last-child{text-align:right}\n.entry.now{color:var(--gold);background:var(--card);border-radius:14px}\n.entry.warn small{color:var(--gold)}\n.money{display:grid;gap:8px}.money strong{font-size:clamp(32px,9vw,44px)}\nnav{position:absolute;z-index:4;bottom:max(10px,env(safe-area-inset-bottom));left:9px;right:9px;height:65px;gap:0;align-items:stretch;border-radius:40px;border:1px solid var(--edge);background:color-mix(in srgb,var(--floor),var(--ink) 13%);box-shadow:0 12px 0 11px var(--floor),0 0 22px #180e2666}\nnav button{min-width:0;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;padding-bottom:7px;font-size:clamp(8px,2.7vw,12px);white-space:nowrap;text-align:center;overflow:hidden;font-weight:600}\nnav button.central{color:var(--gold);overflow:visible}\nnav .central svg{width:57px;height:57px;padding:4px;background:linear-gradient(#ffca77,#ec555b 60%,#521142);box-shadow:0 0 0 3px #2c122c,0 0 20px #ff744f94;border:1px solid #ffd397;border-radius:50%}\n@media(max-width:365px){.page{padding:10px 10px 115px;gap:10px}.tabbar{margin:7px 10px 0}.tabbar button{font-size:12px}.card{padding:12px}.metrics button{padding-left:0}.metrics button+button{padding-left:10px}.notice{font-size:13px}.actions button{font-size:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.entry.warn,.entry.now{--point:var(--gold)}.entry.done{--point:var(--mint)}.more{text-align:center;padding:8px;color:var(--dim)}\n.scroll{scroll-padding:66px 0 calc(104px + env(safe-area-inset-bottom))}\nsummary.more{cursor:pointer;min-height:42px;text-align:center;padding:11px 0}\ndetails .line{justify-content:flex-start}\nsection,.hero265,.card,.fold[open]{display:grid;gap:12px;grid-template-columns:100%;text-align:left}\nsection{padding:9px 15px calc(115px + env(safe-area-inset-bottom))}\nsection [hidden],::slotted([hidden]){display:none!important}\nsmall{font-size:14px;color:var(--dim);line-height:1.35}\nh2{font-size:21px;margin:0;letter-spacing:-.6px}\n.card{padding:16px;background:var(--card);border-radius:18px;border:1px solid var(--edge)}\n.hero265 strong{font-size:clamp(23px,7vw,34px)}\n.hero265 small,.current b,.compare div:last-child strong,.sim strong{color:var(--mint)}\n.past{gap:4px}.past b{font-size:21px}.current{border-color:var(--mint)}\n.progress{display:grid;gap:10px;padding:8px 0}\n.progress div,.pair,.compare,.toggle{display:flex;align-items:center;gap:10px}\n.progress i{height:6px;border-radius:6px;background:var(--edge);flex:1}\n.progress .on{background:var(--ac)}\n.fold{background:var(--card);border:1px solid var(--edge);border-radius:15px;padding:13px;font-size:14px}\nsummary{cursor:pointer}\n.pair button{flex:1;font-size:16px}.pair .cta{flex:1.45}\n.secondary,.link,.danger{min-height:48px;border-radius:14px;border:1px solid var(--edge);background:var(--card);text-align:center;font-weight:650}\n.link{background:none;border:0;text-align:left}\n.danger,.warn265{color:var(--gold)}\n.choices i{border-radius:50%;border:2px solid var(--dim);height:21px;width:21px}\n.choices [aria-pressed=true] i{border-color:var(--mint);background:var(--mint);box-shadow:inset 0 0 0 4px var(--floor)}\n.choices [aria-pressed=true]{color:var(--mint)}\n.amount265{display:grid;grid-template-columns:1fr 44%;align-items:end}\n.amount265.manual{grid-template-columns:100%}\n.toggle{border-radius:14px;border:1px solid var(--edge);gap:0;padding:3px}\n.toggle button{flex:1;min-height:42px;text-align:center;border-radius:11px;font-size:14px;font-weight:650}\n.toggle [aria-pressed=true]{background:#98e9c6;color:#241022}\n.compare{border-top:1px solid var(--edge);padding-top:14px}\n.compare div{flex:1;display:grid;gap:6px}\n.compare strong{font-size:clamp(18px,5.6vw,28px);overflow-wrap:anywhere}\n.sim{text-align:center}.sim b{text-align:left}.sim strong{font-size:30px}\n.sim input{accent-color:var(--ac);flex:1;min-width:0;height:38px;touch-action:pan-y}\n.sim output{padding:9px 14px;border:1px solid var(--edge);border-radius:12px}\n.impact{gap:6px}.impact small{font-size:13px}\n@media(max-width:350px){.amount265{grid-template-columns:100%}.card{padding:12px}}\n.scroll{height:calc(100% - 94px - env(safe-area-inset-bottom));scroll-padding-bottom:72px}\nsection{padding-bottom:10px;gap:10px}\n.pair{position:sticky;bottom:0;z-index:3;padding:6px 0;background:var(--floor);box-shadow:0 0 12px 6px var(--floor);border-radius:16px}\n.card{gap:9px;padding:13px}\n@media(min-height:580px){header{height:144px}}\n";root.append(css,main);
 const valid265=()=>mount.isConnected&&dlg.open&&scope===accountSuffix()&&state===snapshot&&!masked&&!busy&&!exiting&&!recovering645&&!document.body.classList.contains('guarded');
 const hide265=()=>{dlg.close();if($('prefs').open)$('prefs').close()};
 mount.refresh265=()=>{if(masked||scope!==accountSuffix()||snapshot!==state)dlg.close()};
 let step=stage?.step??(idx>=0||!w.terms.length?1:0),dirty=false,proposal=null,box=null,example=160;
 const discard=()=>!dirty||confirm(T('Porzucić niezapisane zmiany?|Discard unsaved changes?|Відхилити зміни?'));
 dlg.oncancel=e=>{if(mount.isConnected&&!discard())e.preventDefault()};
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const B=(a,v,c='',label='')=>'<button type="button" class="'+c+'" data-a="'+a+'"'+(label?' aria-label="'+esc(label)+'"':'')+'>'+v+'</button>';
 const line=(a,text,v='')=>B(a,text+'<span>'+v+'</span> ›','line');
 const textDate=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short',year:'numeric'});
 const money265=n=>(n/100).toLocaleString(appLang312,{minimumFractionDigits:n%100?2:0,maximumFractionDigits:2})+' zł';
 const badge=x=>x.gross?'Brutto':'Netto';
 const modelName=x=>modes[x.mode]+(x.salaryCycle168?' · '+[...salaryCycle.options].find(o=>o.value===x.salaryCycle168)?.textContent:'');
 const desc=x=>!x||x.expired167?'—':money265(x.rate)+(x.mode==='hour'?'/h':x.mode==='sales'?' + '+x.pct/100+'%':'');
 const contractName=x=>([...contract.options].find(o=>o.value===x.contract)?.textContent||'')+(x.gross&&x.healthOnly282?' · '+T('tylko zdrowotna|health only|лише медичний внесок'):'')+(x.gross&&x.highPit282?' · PIT 32%':'');
 const title=T('Stawki i umowy|Rates and contracts|Ставки й договори'),next=T('Dalej|Next|Далі'),back=T('Wstecz|Back|Назад'),historyText=T('Historia stawek|Rate history|Історія ставок'),changeText=T('Zmień warunki|Change terms|Змінити умови'),correct=T('Popraw warunki|Correct terms|Виправити умови');
 const dayNow=day(),active=P.term(w,dayNow),has=active&&!active.expired167;
  const light=document.querySelector('main')?.dataset.cards43==='light',own=document.body.dataset.localTheme150==='1',st=document.body.style;
 mount.classList.toggle('light',light);
 const accent=own?st.getPropertyValue('--localAccent150'):classic&&state.look.art!==18?state.look.color:themes[theme]?.[1];
 mount.style.setProperty('--ac','color-mix(in srgb,'+(accent||'#ffae72')+',white 14%)');
 mount.style.setProperty('--wash','color-mix(in srgb,var(--ac) '+(light?11:8)+'%,var(--floor))');

 main.innerHTML='<div class="scroll"><header>'+refresh250.art258()+'<div class="head"><div class="split"><div class="brand"><img alt="" src="fajranto-180.png">Fajranto</div>'+B('close','×','close',T('Zamknij|Close|Закрити'))+'</div><h1>'+title+'</h1>'+B('jobs','<b>'+esc(w.name)+'</b> ⌄','scope')+'</div></header><section></section></div><nav></nav>';
  const nav=q('nav');
 for(const n of [...document.querySelectorAll('.tabs26>button:not([hidden])')].sort((a,b)=>a.style.order-b.style.order)){
  const center=n.id==='add',b=el('button',center?'central':'');b.type='button';
  const svg=n.querySelector(center?'.brand256 svg':'svg')?.cloneNode(true);if(svg)b.append(svg);
  b.append(center?'Fajrant!':n.getAttribute('aria-label')||n.innerText.trim()||n.title);
  b.onclick=()=>{if(valid265()&&discard()){hide265();n.click()}};
  if(center){let start;b.style.touchAction='none';b.onpointerdown=e=>{start=e.clientY;b.setPointerCapture(e.pointerId)};b.onpointerup=e=>{if(start-e.clientY>32)b.click();start=null}}
  nav.append(b)
 }

 const container=q('section'),scroll=q('.scroll');
 for(const [j,n] of fields.entries()){n.slot='fld'+j;mount.append(n)}
 const slot=node=>'<slot name="'+node.slot+'"></slot>',input=i=>slot(i.parentElement),fold=(txt,v,opened=false)=>'<details class="fold" '+(opened?'open':'')+'><summary>'+txt+'</summary>'+v+'</details>';
 const footer=(a,v)=>'<div class="pair">'+B('back','‹ '+back,'secondary')+B(a,v,'cta')+'</div>';
 const unconfigured=T('Ustaw warunki|Set terms|Налаштувати умови');
 function home265(){
  const upcoming=w.terms.filter(x=>x.day>dayNow).sort((a,b)=>a.day.localeCompare(b.day))[0];
  return '<div class="card hero265">'+(has?'<small>● '+T('Od |From |З ')+textDate(active.day)+(active.end167?' – '+textDate(active.end167):'')+'</small><strong>'+desc(active)+' '+badge(active).toLowerCase()+'</strong>'+contractName(active)+' · '+modelName(active):unconfigured)+'</div>'+
  (upcoming?line('future',T('Od |From |З ')+textDate(upcoming.day),desc(upcoming)):'')+B('new',has?changeText:unconfigured,'cta')+
  '<div class="group">'+line('history',historyText,''+w.terms.length)+line('schedule',T('Termin wypłaty|Pay schedule|Дата виплати'))+line('bonuses',T('Premie i prowizje|Bonuses and commissions|Премії та комісії'))+'</div>'+B('exit','‹ '+back,'link')
 }
 function history265(){
  return '<h2>'+historyText+'</h2>'+[...w.terms].sort((a,b)=>b.day.localeCompare(a.day)).map(x=>B('edit:'+w.terms.indexOf(x),'<small>'+textDate(x.day)+(x.end167?' – '+textDate(x.end167):'')+'</small><b>'+desc(x)+' '+badge(x)+'</b><span>'+modelName(x)+' ›</span>','card past'+(x===active?' current':''))).join('')+B('back','‹ '+back,'link')
 }
 const progress=(pos=step)=>'<div class="progress"><b>'+T('Krok |Step |Крок ')+pos+T(' z 3| of 3| з 3')+'</b><div>'+[1,2,3].map(n=>'<i class="'+(n<=pos?'on':'')+'"></i>').join('')+'</div></div>';
 function first(){
  return progress()+'<h2>'+(idx>=0?correct:has?changeText:unconfigured)+'</h2>'+slot(contractNode176)+input(from)+fold(T('Data zakończenia (opcjonalna)|End date (optional)|Дата закінчення (необов’язково)'),input(until167),!!until167.value)+'<small id="dateHint"></small>'+footer('continue',next)+(idx>=0?B('delete',T('Usuń warunki|Delete terms|Видалити умови'),'danger'):'')
 }
 function second(){
  const selectedMode=mode.value;
  return progress()+line('first',contract.selectedOptions[0].textContent,T('Edytuj|Edit|Змінити'))+'<h2>'+T('Jak masz płacone?|How are you paid?|Як вам платять?')+'</h2><div class="group choices">'+['hour','fixed','more'].map((m,i)=>B('model:'+m,'<i></i>'+[T('Za godzinę|Hourly|За годину'),T('Stała pensja|Salary|Оклад'),T('Inny sposób|Other|Інший спосіб')][i],'line')).join('')+'</div><div id="more">'+input(mode)+'</div><div class="row amount265">'+input(value)+'<div class="toggle">'+B('tax:0','Netto')+B('tax:1','Brutto')+'</div></div>'+
  [basis167,unit167,pct,salaryCycle,partial,salaryFrom,norm].map(input).join('')+slot(salaryNote)+slot(hint176)+slot(premium176)+slot(taxDetails176)+footer('review',T('Podgląd|Review|Перегляд'))
 }
 function sync265(){
  if(step===1){
   const d=from.value,match=w.terms.find(x=>x.day===d);
   q('#dateHint').textContent=idx>=0?T('Korekta istniejącego okresu|Correcting an existing period|Виправлення періоду'):match?T('Ta data ma już warunki. Zapis zastąpi je.|Terms already exist for this date. Saving replaces them.|Умови на цю дату вже є. Збереження замінить їх.'):T('Nowe warunki od wybranej daty.|New terms from the selected date.|Нові умови з вибраної дати.');return
  }
  if(step!==2)return;
  change();
  const extra=!['hour','fixed'].includes(mode.value),manual=mode.value==='piece'&&['manual','time'].includes(unit167.value);
  q('#more').hidden=!extra;
  for(const key of ['hour','fixed','more'])q('[data-a="model:'+key+'"]').setAttribute('aria-pressed',String(key===(extra?'more':mode.value)));
  for(const k of ['0','1'])q('[data-a="tax:'+k+'"]').setAttribute('aria-pressed',String(k===tax.value));
  value.parentElement.hidden=manual;premium176.hidden=manual;taxDetails176.hidden=!+tax.value;
  q('.amount265').classList.toggle('manual',manual)
 }
 function review265(x){
  const before=idx>=0?t:P.term(w,x.day),startDate=idx>=0&&t.day<x.day?t.day:x.day,k=startDate.slice(0,7);
  const target=idx>=0?idx:w.terms.findIndex(v=>v.day===x.day);
  const nextWork={...w,terms:w.terms.slice()};if(target<0)nextWork.terms.push(x);else nextWork.terms[target]=x;
  validate({...state,look:{...state.look,work30:nextWork}});
  const z=summary(k),after=P.book(nextWork,state.rows,state.look.driver15,state.look.l4105,state.look.marks32).get(k);
  const old=before?.expired167?null:before;
  const compare=old?.mode==='hour'&&x.mode==='hour'&&old.gross===x.gross&&old.rate!==x.rate;
  const cell=(label,v)=>'<div><small>'+label+'</small><strong>'+desc(v)+'</strong><small>'+(v?modelName(v)+' · '+badge(v):'')+'</small></div>';
  const changed=target>=0||idx>=0,delta=after.net-z.net;
  proposal={x,target,nextWork,old,compare};
  return progress(3)+'<div class="card"><h2>'+contractName(x)+'</h2><small>'+textDate(x.day)+(x.end167?' – '+textDate(x.end167):'')+'</small><div class="compare">'+cell(T('Przed|Before|До'),old)+'<span>→</span>'+cell(T('Po zmianie|After|Після'),x)+'</div></div>'+
   (x.mode==='hour'?'<div class="card sim"><b>'+T('Przykładowy miesiąc|Example month|Приклад місяця')+' · '+badge(x)+'</b><div class="row"><input type="range" min="1" max="310" value="'+example+'" aria-label="'+logged265+'"><output></output></div><div id="amounts"></div><strong id="diff"></strong><small>'+T('Bez dodatków|Excluding extras|Без доплат')+'</small></div>':'')+
   '<div class="card impact"><b>'+T('Rozliczenie|Settlement|Розрахунок')+' · '+monthLabel(k)+'</b><span>'+T('Netto bez napiwków|Net excluding tips|Нетто без чайових')+' '+(z.estimated||after.estimated?'≈ ':'')+(delta?money265(z.net)+' → ':'')+money265(after.net)+(delta?'':T(' · bez zmian| · unchanged| · без змін'))+'</span>'+
   '<small>'+T('Zapisane godziny zachowają swoje stawki. Nowe warunki mogą wpłynąć też na kolejne miesiące.|Logged hourly rates stay unchanged. Terms can affect later months.|Збережені ставки не зміняться. Умови можуть впливати на наступні місяці.')+'</small></div>'+
   (changed?'<small class="warn265">'+T('Zastąpisz istniejące warunki.|You will replace existing terms.|Ви заміните чинні умови.')+'</small>':'')+
   footer('save',T('Zapisz|Save|Зберегти'))
 }
 const logged265=T('Godziny|Hours|Години');
 function simulate265(){
  const slider=q('input[type=range]');if(!slider)return;
  example=Number(slider.value);const a=proposal.old?.rate*example,b=proposal.x.rate*example;
  q('output').textContent=example+' h';if(!proposal.compare){q('#diff').textContent=money265(b);return}q('#amounts').textContent=money265(a)+' → '+money265(b);q('#diff').textContent=(b>a?'+':'')+money265(b-a)
 }
 function render265(s,dx=1,html=null){
  step=s;container.innerHTML=html??(s===0?home265():s===1?first():s===2?second():history265());
  if(s===1||s===2)sync265();if(s===3)simulate265();scroll.scrollTop=0;
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)container.animate([{opacity:.4,transform:'translateX('+dx*24+'px)'},{opacity:1,transform:'none'}],{duration:225,easing:'ease-out'})
 }
 const return265=()=>rules(-1,parent);
 const exit265=()=>{if(!discard())return;if(typeof parent==='function')parent();else dlg.close()};
 mount.addEventListener('change',()=>{dirty=true;sync265()});
 mount.addEventListener('input',e=>{if(e.target.matches('input,select'))dirty=true});
 main.oninput=e=>{if(e.target.type==='range')simulate265()};
 function act(k){
  if(k==='close'){if(discard())dlg.close();return}
  if(k==='exit')return exit265();
  if(k==='jobs'){if(discard())jobs(return265);return}
  if(k==='history')return render265(4);
  if(k==='future')return rules(w.terms.indexOf(w.terms.filter(x=>x.day>dayNow).sort((a,b)=>a.day.localeCompare(b.day))[0]),parent);
  if(k.startsWith('edit:'))return rules(+k.split(':')[1],parent);
  if(k==='new')return render265(1);
  if(k==='schedule')return payPlan168(return265);
  if(k==='bonuses')return payRules170(return265);
  if(k==='back'){
   if(step===4)return render265(0,-1);
   if(step>1)return render265(step-1,-1);
   if(!w.terms.length)return exit265();
   if(discard())return return265();return
  }
  if(k==='first')return render265(1,-1);
  if(k==='continue'){
   check(validDate(from.value)&&(!until167.value||validDate(until167.value)&&until167.value>=from.value));
   return render265(2)
  }
  if(k.startsWith('model:')){
   const m=k.split(':')[1],v=m==='more'?(['hour','fixed'].includes(mode.value)?'day':mode.value):m;
   if(v!==mode.value){mode.value=v;mode.dispatchEvent(new Event('change',{bubbles:true}))}return
  }
  if(k.startsWith('tax:')){tax.value=k.slice(-1);tax.dispatchEvent(new Event('change',{bubbles:true}));return}
  if(k==='review'){
   const x=read265();return render265(3,1,review265(x))
  }
  if(k==='save'&&step===3&&proposal){
   const x=read265();check(JSON.stringify(x)===JSON.stringify(proposal.x));
   if(proposal.target>=0&&!confirm(T('Zastąpić warunki z tej daty?|Replace existing terms?|Замінити наявні умови?')))return;
   if(x.day<day()&&proposal.target<0&&!confirm(T('Przeliczyć okresy od tej daty?|Recalculate periods from this date?|Перерахувати періоди з цієї дати?')))return;
   persist(proposal.nextWork,{},x.day);return
  }
  if(k==='delete'&&idx>=0&&confirm(T('Usunąć warunki? Może to zmienić rozliczenia od tej daty.|Delete terms? This may affect pay from this date.|Видалити умови? Це може змінити розрахунки.')))update('terms',idx,null)
 }
 main.onclick=e=>{
  const b=e.target.closest('button[data-a]');if(!b||!valid265())return;
  try{act(b.dataset.a)}catch(err){alert(err.message)}
 };
 render265(step)

}
function item(k,i=-1,parent=()=>report(home),due168='',fixed267=false,drafts=new Map()){
 if(masked||busy||exiting)return;
 screen(k,parent);rev=state.rev;const w=work(),x=w.items[i],target=M(),t=P.term(w,selected)||P.defaults;
 fixed267=fixed267||!!(x&&k==='bonus'&&x.type===6);
 const opts=types[k],positive=['piece','sales','bonus'].includes(k);
 const kind=opts&&field('kind','Kategoria|Category|Категорія',x?.type||0,opts.map(T));
 const d=field('day','Data|Date|Дата',x?.day||(['paid','advance'].includes(k)?day():selected),'text');d.type='date';d.min='1900-01-01';d.max='2099-12-31';
 const m=field('month','Miesiąc rozliczenia|Pay month|Місяць розрахунку',x?.month||target,'text');m.type='month';m.min='1900-01';m.max='2099-12';
 const unit=k==='piece'?field('kind167','Jednostka|Unit|Одиниця',x?.unit167||(['manual','time'].includes(t.payKind167)?'job':t.payKind167)||'job',Object.fromEntries(Object.entries(units167()).filter(([k])=>!['time','manual'].includes(k)))):null;
 const receipt=['paid','advance'].includes(k)?field('receipt167','Sposób wypłaty|Payment method|Спосіб виплати',x?.receipt167||'transfer',{transfer:T('Przelew|Transfer|Переказ'),cash:T('Gotówka|Cash|Готівка'),other:T('Inne|Other|Інше')}):null;
 const due=k==='paid'?field('due168','Powiąż z terminem wypłaty (opcjonalnie)|Link to payment deadline (optional)|Пов’язати з датою виплати (необов’язково)',due168||x?.due168||'',{ '':T('Bez przypisania|Unassigned|Без прив’язки')}):null;
 if(due){const reload=()=>{const prev=due.value||due168||x?.due168,c=P.config168(w,m.value);due.replaceChildren(new Option(T('Bez przypisania|Unassigned|Без прив’язки'),''));if(validDate(m.value+'-01'))for(const p of P.periods168(m.value,c))due.add(new Option(dateLabel(p.due),p.due));if(prev&&![...due.options].some(o=>o.value===prev)&&m.value===x?.month)due.add(new Option(dateLabel(prev)+' · '+T('Poprzedni termin|Previous deadline|Попередня дата'),prev));due.value=[...due.options].some(o=>o.value===prev)?prev:'';due.parentElement.hidden=due.options.length===1};m.addEventListener('change',()=>{due.value='';due168='';reload()});reload()}
 const eligible170=c=>!!c?.enabled&&(c.commission!=='none'||c.bonuses.some(b=>b.metric==='sales'));
 const auto170=k==='sales'?field('salesMode170','Naliczanie prowizji|Commission calculation|Нарахування комісії',x?(x.saleRule170?'auto':'manual'):eligible170(P.config170(w,target))?'auto':'manual',{manual:T('Ręczna stawka|Manual rate|Ручна ставка'),auto:T('Według reguł miesięcznych|Monthly rules|За місячними правилами')}):null;
 const a=field('amount',k==='piece'?'Liczba jednostek|Number of units|Кількість одиниць':k==='sales'?'Sprzedaż (zł)|Sales (PLN)|Продажі (зл)':'Kwota (zł)|Amount (PLN)|Сума (зл)',k==='piece'?x?.qty??1:k==='sales'?x?x.sales/100:'':x?x.amount/100:'','cash');
 const r=k==='piece'?field('price','Za jednostkę (zł)|Per unit (PLN)|За одиницю (зл)',(x?.price??(t.mode==='piece'?t.rate:0))/100,'cash'):k==='sales'?field('price','Prowizja (%)|Commission (%)|Комісія (%)',(x?.price??t.pct)/100,'cash'):null;
 let result;if(r){result=el('b');body.append(result);a.oninput=r.oninput=()=>{const v=+a.value.replace(',','.')*+r.value.replace(',','.');result.textContent=isFinite(v)?money(Math.round(v*(k==='piece'?100:1))):'—'};a.oninput()}
 const tax=positive?field('unit','Kwota|Amount|Сума',+(x?.gross??t.gross),{0:'Netto',1:'Brutto'}):null;
 const sign=k==='correct'&&field('sign','Znak|Sign|Знак',+!!x?.negative,{0:'＋',1:'−'});
 const memo=field('note','Opis / za co?|Reason / note|Опис / за що?',x?.note||'');
 let repeat,until,settled;
 if(['bonus','minus'].includes(k)){
 repeat=toggle(T('Co miesiąc|Monthly|Щомісяця'),x?.repeat,v=>until.parentElement.hidden=!v,'repeat30');
 until=field('until','Do miesiąca (opcjonalnie)|Last month (optional)|До місяця (необов’язково)',x?.until||'','text');until.type='month';until.parentElement.hidden=!repeat.checked
 }
 if(positive){
 settled=toggle(T('Już wypłacono osobno|Already paid separately|Вже виплачено окремо'),x?.settled.includes(target),()=>{},'settled30');
 note('Zaznacz tylko wypłatę poza głównym przelewem. Przy serii status dotyczy wyłącznie otwartego miesiąca. Pozostałe zmiany dotyczą całej serii.|Mark only payments outside the main transfer. Status applies to the open month, other edits to the series.|Тільки виплати поза основним переказом. Статус діє на відкритий місяць, інші зміни на серію.')
 }
 if(auto170){const refresh=()=>{const automatic=auto170.value==='auto',c=P.config170(w,m.value);r.parentElement.hidden=tax.parentElement.hidden=settled.parentElement.hidden=automatic;if(!automatic){const v=+a.value.replace(',','.')*+r.value.replace(',','.');result.textContent=isFinite(v)?money(Math.round(v)):'—';return}const input=Number(a.value.replace(',','.')),raw=Math.round(input*100),previous=w.items.filter(it=>it!==x&&it.saleRule170&&it.month===m.value).reduce((n,it)=>n+it.sales,0);result.textContent=eligible170(c)&&integer(raw,999999999)?T('Łączna prowizja automatyczna po zapisie: |Total automatic commission after save: |Загальна автоматична комісія після запису: ')+money(P.commission170(previous+raw,c))+(c.gross?' brutto':' netto'):T('Sprawdź reguły wybranego miesiąca.|Review the selected month’s rules.|Перевірте правила обраного місяця.');};a.oninput=r.oninput=refresh;auto170.onchange=m.onchange=refresh;refresh();body.append(btn(T('Reguły wynagrodzenia|Pay rules|Правила оплати'),()=>{if(valid267()&&discard())payRules170(()=>item(k,i,parent))},'salesRules170','soft30'))}
 if(k==='minus')note('Nie wpisuj drugi raz PPK odliczonego w kalkulatorze.|Do not duplicate automatic PPK.|Не дублюйте автоматичне відрахування PPK.');
 if(k==='paid')note('Wpisz faktyczny przelew bez zaliczek i dodatków oznaczonych jako wypłacone osobno.|Enter the transfer excluding advances and separately paid extras.|Вкажіть переказ без авансів і окремо сплачених доплат.');
 function read267(commit=false){
 const v={kind:k,type:+(kind?.value||0),day:d.value,month:m.value,amount:k==='piece'?0:num(a,999999999,100,!commit),note:memo.value.trim(),repeat:!!repeat?.checked,until:repeat?.checked?until.value:'',gross:!!Number(tax?.value),negative:!!Number(sign?.value),settled:[]};
 if(receipt)v.receipt167=receipt.value;if(due?.value)v.due168=due.value;if(unit)v.unit167=unit.value;
 if(auto170?.value==='auto'){check(eligible170(P.config170(w,v.month))||x?.saleRule170);if(x&&!x.saleRule170&&commit&&!confirm(T('Zastąpić ręczną prowizję rozliczeniem miesięcznym? Zapisane przelewy pozostaną bez zmian.|Replace manual commission with monthly calculation? Logged transfers stay unchanged.|Замінити ручну комісію місячним розрахунком? Записані перекази не зміняться.')))return;v.sales=v.amount;v.amount=0;v.gross=false;v.saleRule170=true}
 else if(r){if(x?.saleRule170&&commit&&!confirm(T('Zastąpić rozliczenie miesięczne ręczną prowizją?|Replace monthly calculation with manual commission?|Замінити місячний розрахунок ручною комісією?')))return;v.formula167=true;v.price=num(r,k==='sales'?10000:999999999,100,!commit);if(k==='piece'){const raw=a.value.trim().replace(',','.');check(/^\d+(\.\d{1,3})?$/.test(raw));const q=Math.round(Number(raw)*1000);check(integer(q,99999999)&&q>0);v.qty=q/1000;if(q%1000){v.qtyMilli168=q;delete v.formula167;v.amount=P.qtyAmount168(q,v.price)}else v.amount=v.qty*v.price}else{v.sales=v.amount;v.amount=Math.round(v.amount*v.price/10000)}}
 const month=v.repeat&&target>=v.month&&(!v.until||target<=v.until)?target:v.month;
 if(positive&&!v.saleRule170){v.settled=v.repeat?(x?.settled||[]).filter(n=>n!==month):[];if(settled.checked)v.settled.push(month)}
 check(validDate(v.day)&&validDate(v.month+'-01')&&(v.saleRule170?P.validSale170(v):v.amount>0)&&integer(v.amount,999999999)&&(!v.until||v.until>=v.month));
 return {v,month}
 }
 const snapshot=state,owner=accountSuffix(),opened=selected,fields=[...body.children],mount=el('div'),css=el('style'),main=el('main');
 mount.id='pay267';body.replaceChildren(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s);
 css.textContent="*{box-sizing:border-box}\n:host{font:15px I,system-ui,sans-serif;letter-spacing:-.3px;--ink:#fffbff;--dim:#e3d6e8;--edge:#ffffff26;--card:#ffffff0e;--gold:#ffbf69;--mint:#97efd0;--violet:#e4b7f7;--floor:#180b20;color:var(--ink);text-align:left}\n:host(.light){--ink:#30192e;--dim:#633e59;--edge:#53254829;--card:#ffffffa8;--gold:#914007;--mint:#0a7166;--violet:#82439c;--floor:#fff6ee}\nmain{background:linear-gradient(180deg,var(--wash),var(--floor) 85%);position:relative;height:100%;isolation:isolate;overflow:hidden}\nbutton{color:inherit;font:inherit;letter-spacing:inherit;background:none;border:0;padding:0;text-align:left;cursor:pointer;touch-action:manipulation;transition:scale .15s}\nbutton:active{scale:.98}button:focus-visible{outline:2px solid currentColor;outline-offset:-3px}\nsvg:not(.land){width:23px;height:23px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\nheader{height:clamp(146px,18.7dvh,180px);color:white;position:relative;overflow:hidden;background:#29132c;box-sizing:content-box;padding-top:env(safe-area-inset-top)}\n.land{position:absolute;width:100%;height:345px;left:0;bottom:-111px;pointer-events:none}\nheader:after{content:'';position:absolute;inset:0;background:linear-gradient(90deg,#1d092b93,transparent 71%),linear-gradient(transparent 78%,var(--wash));pointer-events:none}\n.head{position:relative;z-index:1;padding:2px 17px}\n.row,.split,.brand,.tabbar,.line,.actions,.month,.entry,nav{display:flex;align-items:center;gap:9px}\n.split,.month{justify-content:space-between}\n.brand{font-size:19px;font-weight:730}.brand img{width:30px;border-radius:9px}\n.close,.arrow{font-size:30px;text-align:center;width:42px;height:42px}\nh1{font-size:clamp(23px,7vw,32px);letter-spacing:-1px;margin:6px 0 8px;line-height:1.16}\n.scope{display:inline-flex;align-items:center;padding:6px 12px;border:1px solid #fff6;border-radius:30px;background:#1f102893;max-width:72%;font-size:14px}\n.scope b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.scope svg{margin-left:7px;width:16px}\n.scroll{height:100%;overflow:auto;scrollbar-width:none;overscroll-behavior:contain}\n.scroll::-webkit-scrollbar{display:none}\n.tabbar{position:sticky;z-index:3;top:0;padding:5px;margin:10px 14px 0;background:color-mix(in srgb,var(--floor),var(--ink) 8%);border:1px solid var(--edge);border-radius:16px;gap:0;isolation:isolate}\n.tabbar button{flex:1;text-align:center;font-size:14px;font-weight:650;height:37px}.tabbar button[aria-pressed=true]{color:#241022}\n.indicator{position:absolute;left:5px;top:5px;bottom:5px;width:calc((100% - 10px)/3);background:var(--ac);border-radius:11px;z-index:-1}\n.rail{display:flex;width:100%;align-items:flex-start;touch-action:pan-y}\n.page{width:100%;flex:none;padding:14px 14px calc(110px + env(safe-area-inset-bottom));display:grid;gap:13px;overflow-wrap:anywhere;grid-template-columns:100%}\n.page[inert]{height:0;padding-bottom:0;overflow:visible;pointer-events:none}\nmain .clip{overflow:clip}\n.card,.group,.notice{border:1px solid var(--edge);background:var(--card);border-radius:20px;overflow:hidden}\n.card{padding:16px}\nh2,h3,p{margin:0}h2{font-size:18px;letter-spacing:-.5px}h3{font-size:16px}\nstrong{font-size:clamp(24px,7.6vw,36px);letter-spacing:-1.1px;line-height:1.2}\n.shift strong{display:block;margin:10px 0 14px;font-size:clamp(27px,8.4vw,40px)}\n.shift svg,.actions button:first-child svg,.line svg{color:var(--mint)}\n.cta{border-radius:14px;width:100%;background:var(--ac);color:#251225;min-height:49px;text-align:center;font-weight:730;font-size:18px}\n.metrics{display:grid;grid-template-columns:1fr 1.15fr;margin-top:13px}\n.metrics button{display:grid;gap:4px;padding-left:9px;min-width:0}\n.metrics button+button{border-left:1px solid var(--edge);padding-left:17px}\n.metrics strong{font-size:clamp(21px,6.6vw,32px)}\nsmall,p{font-size:14px;color:var(--dim);line-height:1.38}\n.month{font-weight:680;min-height:33px;font-size:17px}\n.month .arrow{font-size:22px;width:32px;height:33px}\n.notice{color:var(--gold);border-color:color-mix(in srgb,currentColor,transparent 40%);padding:13px;border-radius:15px;display:flex;align-items:center;gap:8px;font-size:14px}\n.notice b{margin-left:auto}.notice span{color:var(--ink)}\n.actions{gap:0;padding:4px 0}\n.actions button{flex:1;font-size:13px;display:grid;justify-items:center;gap:7px;font-weight:630;min-height:52px;text-align:center}\n.actions button+button{border-left:1px solid var(--edge)}.actions svg{color:var(--violet);width:27px;height:27px}\n.line{width:100%;min-height:52px;padding:13px 15px;font-weight:620}.line+.line{border-top:1px solid var(--edge)}\n.line span{margin-left:auto;text-align:right;font-size:14px;font-weight:540}.line svg:last-child{width:17px;color:var(--dim)}\n.group .line:nth-child(even) svg:first-child{color:var(--violet)}\n.timeline{position:relative;padding-left:22px}\n.timeline:before{content:'';position:absolute;left:7px;top:24px;bottom:29px;width:2px;background:var(--edge)}\n.entry{position:relative;padding:11px 9px;width:100%;justify-content:space-between;min-height:64px;border-bottom:1px solid var(--edge)}\n.entry:before{content:'';position:absolute;width:12px;height:12px;left:-20px;top:22px;background:var(--point,var(--dim));border-radius:50%}\n.entry span{display:grid;gap:3px}.entry span:last-child{text-align:right}\n.entry.now{color:var(--gold);background:var(--card);border-radius:14px}\n.entry.warn small{color:var(--gold)}\n.money{display:grid;gap:8px}.money strong{font-size:clamp(32px,9vw,44px)}\nnav{position:absolute;z-index:4;bottom:max(10px,env(safe-area-inset-bottom));left:9px;right:9px;height:65px;gap:0;align-items:stretch;border-radius:40px;border:1px solid var(--edge);background:color-mix(in srgb,var(--floor),var(--ink) 13%);box-shadow:0 12px 0 11px var(--floor),0 0 22px #180e2666}\nnav button{min-width:0;flex:1;display:flex;flex-direction:column;align-items:center;justify-content:flex-end;gap:5px;padding-bottom:7px;font-size:clamp(8px,2.7vw,12px);white-space:nowrap;text-align:center;overflow:hidden;font-weight:600}\nnav button.central{color:var(--gold);overflow:visible}\nnav .central svg{width:57px;height:57px;padding:4px;background:linear-gradient(#ffca77,#ec555b 60%,#521142);box-shadow:0 0 0 3px #2c122c,0 0 20px #ff744f94;border:1px solid #ffd397;border-radius:50%}\n@media(max-width:365px){.page{padding:10px 10px 115px;gap:10px}.tabbar{margin:7px 10px 0}.tabbar button{font-size:12px}.card{padding:12px}.metrics button{padding-left:0}.metrics button+button{padding-left:10px}.notice{font-size:13px}.actions button{font-size:12px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.entry.warn,.entry.now{--point:var(--gold)}.entry.done{--point:var(--mint)}.more{text-align:center;padding:8px;color:var(--dim)}\n.scroll{scroll-padding:66px 0 calc(104px + env(safe-area-inset-bottom))}\nsummary.more{cursor:pointer;min-height:42px;text-align:center;padding:11px 0}\ndetails .line{justify-content:flex-start}\nheader{height:143px}.tabbar{margin:4px 11px 0}.tabbar .indicator{transform:translateX(200%)}\n.scroll{height:calc(100% - 91px - env(safe-area-inset-bottom));scroll-padding:58px 0 24px}\nsection{padding:0 12px 14px;overflow-wrap:anywhere}\n.heading{display:grid;grid-template-columns:42px 1fr 42px;text-align:center;align-items:center;font-size:19px;min-height:44px}\n.tiles{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px}\n.tile,#more button,.fields,.compare,#history{border:1px solid var(--edge);background:var(--card);border-radius:14px}\n.tile{min-height:65px;font-size:clamp(12px,3.55vw,15px);font-weight:640;display:grid;justify-items:center;align-content:center;gap:4px;transition:background .18s,color .18s;text-align:center}\n.tile[data-a=more] path{stroke-width:4}\n#more{display:flex;gap:6px;padding-top:7px}#more button{flex:1;text-align:center;min-height:44px}\n[hidden]{display:none!important}.tile[aria-pressed=true],#more button[aria-pressed=true]{background:var(--ac);color:#20101a}\n#form,.fields,#history{margin-top:9px}\n.fields{overflow:hidden}summary{cursor:pointer;min-height:42px;padding:8px 12px;display:flex;align-items:center;gap:6px;font-weight:600;list-style:none}summary::-webkit-details-marker{display:none}summary:after{content:'\u2304';font-size:18px}details[open] summary:after{transform:rotate(180deg)}summary span{margin-left:auto;color:var(--dim);font-size:13px}\n#extras summary{font-size:14px;border-top:1px solid var(--edge)}\n.compare{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;text-align:center;font-size:23px;margin:9px 0;gap:5px;padding:9px}\n.compare div{font-size:13px;text-align:left;padding-left:9px}.compare b{display:block;font-size:clamp(19px,5.6vw,25px);letter-spacing:-.7px;font-variant-numeric:tabular-nums}#after{color:var(--mint)}\n#history small,#hint:not(:empty){display:block;font-size:13px;margin:4px 0 9px;color:var(--dim)}#hint:empty{display:none}\n.past{border-top:1px solid var(--edge);padding:11px;width:100%;display:flex;gap:8px;align-items:center;justify-content:space-between}.past b{text-align:right}\n.del{color:var(--gold);width:100%;text-align:center;min-height:44px}\n.cta:disabled{opacity:.55}\n@media(max-width:355px){.tabbar button{font-size:12px}.heading{font-size:16px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\nheader{height:133px}.head h1{margin-top:0;font-size:26px;margin-bottom:6px}.tabbar{margin-top:0;padding:4px}.tabbar button{height:34px}.indicator{inset:4px auto 4px 4px;width:calc((100% - 8px)/3)}\n.heading strong{font-size:clamp(17px,5vw,21px);letter-spacing:-.4px}.heading{min-height:39px}.heading .arrow{height:38px}\n#extras summary{min-height:35px;padding:4px 11px}.compare{padding:7px}.cta{min-height:46px}\n#history>small{padding:6px 12px}.past span{overflow-wrap:anywhere;min-width:0}\n.tile:disabled:not([aria-pressed=true]){opacity:.57}\n@media(min-height:880px){header{height:150px}.tile{min-height:72px}}\n";root.append(css,main);
 const valid267=()=>mount.isConnected&&dlg.open&&owner===accountSuffix()&&state===snapshot&&selected===opened&&!masked&&!busy&&!exiting&&!recovering645&&!document.body.matches('.locked191,.guarded');
 mount.refresh267=()=>{if(masked||owner!==accountSuffix()||snapshot!==state||selected!==opened)dlg.close()};
 const hide267=()=>{dlg.close();if($('prefs').open)$('prefs').close()};
 const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
 const B=(key,text,cl='',label='')=>'<button type="button" class="'+cl+'" data-a="'+key+'"'+(label?' aria-label="'+esc(label)+'"':'')+'>'+text+'</button>';
 const title=T('Wypłaty i dodatki|Payments and extras|Виплати й доплати'),labels={paid:T('Wypłata|Payment|Виплата'),advance:T('Zaliczka|Advance|Аванс'),bonus:T('Premia|Bonus|Премія'),minus:T('Potrącenie|Deduction|Утримання'),sales:T('Prowizja|Commission|Комісія'),more:T('Więcej|More|Ще'),piece:T('Akord|Piecework|Відрядна оплата'),correct:T('Korekta|Correction|Коригування')};
 const mode=fixed267?'fixed':k,active=fixed267?'sales':k,extra=['piece','correct'].includes(k);
 const saveText=x?T('Zapisz zmiany|Save changes|Зберегти зміни'):T({paid:'Zapisz wypłatę|Save payment|Зберегти виплату',advance:'Zapisz zaliczkę|Save advance|Зберегти аванс',bonus:'Zapisz premię|Save bonus|Зберегти премію',minus:'Zapisz potrącenie|Save deduction|Зберегти утримання',sales:'Zapisz prowizję|Save commission|Зберегти комісію',piece:'Zapisz akord|Save piecework|Зберегти виробіток',correct:'Zapisz korektę|Save correction|Зберегти коригування'}[active]);
 const paths={paid:'M20 8H5a2 2 0 0 1 0-4h13v4M3 6v12a2 2 0 0 0 2 2h16V8m0 5h-5v3h5',advance:'M3 12a6 3 0 1 0 12 0a6 3 0 1 0-12 0v6c0 4 12 4 12 0v-6m-12 3c0 4 12 4 12 0M9 6a6 3 0 1 0 12 0a6 3 0 1 0-12 0v3m12-3v8q0 3-6 3m6-7q0 3-6 3',bonus:'M5 9a7 7 0 1 0 14 0a7 7 0 1 0-14 0m3 6-2 7 6-3 6 3-2-7M12 6l1 2 2 1-2 1-1 2-1-2-2-1 2-1z',minus:'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0m6 0h8',sales:'M4 20 20 4M4 7a3 3 0 1 0 6 0a3 3 0 1 0-6 0m10 10a3 3 0 1 0 6 0a3 3 0 1 0-6 0',more:'M4 12h.2M12 12h.2M20 12h.2'};
 const tiles=Object.keys(paths).map(n=>B(n,'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+paths[n]+'"/></svg>'+labels[n],'tile')).join('');
 const back=T('Wróć|Back|Назад'),dateText=T('Data|Date|Дата'),whole=T('Cała kwota|Full amount|Вся сума'),amountText=T('Kwota|Amount|Сума');
 const controls=fields.flatMap(n=>[...n.querySelectorAll('input,select')]);
 if(kind&&k==='bonus'){if(fixed267)kind.value='6';else kind.querySelector('[value="6"]')?.remove()}
 if(k==='minus'&&!x)kind.value='4';
 if(!x&&k==='paid'&&!due168&&summary().balance>0&&!summary().payrollIncomplete167)a.value=(summary().balance/100).toFixed(2).replace(/\.00$/,'');
 const values=()=>controls.map(n=>n.type==='checkbox'?n.checked:n.value);
 const original=JSON.stringify(values());
 const draft=drafts.get(mode);
 if(draft)controls.forEach((n,j)=>{if(n.type==='checkbox')n.checked=draft[j];else n.value=draft[j];n.dispatchEvent(new Event('change'))});
 const dirty=()=>original!==JSON.stringify(values());drafts.delete(mode);
 const discard=()=>!(dirty()||drafts.size)||confirm(T('Porzucić niezapisane zmiany?|Discard unsaved changes?|Відхилити зміни?'));
 dlg.oncancel=e=>{if(mount.isConnected&&!discard())e.preventDefault()};
 const basic=[],advanced=[];
 function put(node,caption,slot=basic){
  if(!node)return;
  const n=node.parentElement;if(caption)n.firstChild.textContent=caption;
  slot.push(n)
 }
 const fixedChoice=active==='sales';
 if(fixedChoice){
  const select=el('select');select.id='commission267';
  select.add(new Option(T('Procent lub reguły|Rate or rules|Відсоток або правила'),'sales'));
  select.add(new Option(T('Stała kwota|Fixed amount|Фіксована сума'),'fixed'));select.value=mode;
  const label=el('label','field30',T('Prowizja|Commission|Комісія'));label.append(select);basic.push(label);
  if(x)select.disabled=true;
  select.onchange=()=>{const v=select.value;select.value=mode;switchMode(v)}
 }
 put(auto170,T('Naliczanie|Calculation|Нарахування'));
 put(unit);put(sign);
 put(a,k==='piece'?null:k==='sales'?T('Sprzedaż|Sales|Продажі'):amountText);
 a.placeholder='0,00';a.autocomplete='off';
 if(['paid','advance'].includes(k)){
  const all=el('button','whole267',whole);all.type='button';all.onclick=e=>{e.preventDefault();if(!valid267())return;const total=available();if(total>0){a.value=String(total/100);a.dispatchEvent(new Event('input',{bubbles:true}))}};a.parentElement.insertBefore(all,a)
 }
 put(r);if(result)basic.push(result);
 put(d,dateText);
 if(k==='bonus'&&!fixed267)put(kind,T('Rodzaj|Type|Вид'));
 if(k==='minus')put(kind,T('Kategoria|Category|Категорія'),advanced);
 if(!fixed267&&k==='bonus')put(memo,T('Notatka|Note|Примітка'),advanced);
 else put(memo,k==='minus'?T('Powód|Reason|Причина'):T('Notatka|Note|Примітка'));
 memo.placeholder=T('Dodaj|Add|Додати');
 put(tax,T('Rozliczenie|Basis|Розрахунок'),advanced);
 put(m,T('Miesiąc rozliczenia|Pay month|Місяць обліку'),advanced);
 put(receipt,T('Sposób wypłaty|Method|Спосіб виплати'),advanced);
 put(due,T('Termin wypłaty|Pay date|Дата виплати'),advanced);
 put(repeat,null,advanced);put(until,T('Do miesiąca|Last month|До місяця'),advanced);put(settled,null,advanced);
 for(const n of fields)if(n!==kind?.parentElement&&!basic.includes(n)&&!advanced.includes(n))advanced.push(n);
 for(const [key,nodes] of [['basic',basic],['advanced',advanced]])for(const n of nodes){n.slot=key;mount.append(n)}
 const hist=summary().items.slice().sort((a,b)=>b.day.localeCompare(a.day));
 const history=hist.map(v=>{
 const type=v.kind==='bonus'&&v.type===6?labels.sales:labels[v.kind],desc=[v.day,types[v.kind]&&v.type!==6?titleOf(v):'',v.repeat?'↻':'',v.due168||'',v.note,v.settled.includes(target)?T('Wypłacono osobno|Paid separately|Сплачено окремо'):'',v.saleRule170?T('Obrót|Sales|Оборот'):''].filter(Boolean).join(' · ');
 return B('edit:'+w.items.indexOf(v),'<span>'+esc(type)+'<small>'+esc(desc)+'</small></span><b>'+money(v.saleRule170?v.sales:v.negative?-v.amount:v.amount)+(v.gross?' brutto':'')+' ›</b>','past')
 }).join('');
  const light=document.querySelector('main')?.dataset.cards43==='light',own=document.body.dataset.localTheme150==='1',st=document.body.style;
 mount.classList.toggle('light',light);
 const accent=own?st.getPropertyValue('--localAccent150'):classic&&state.look.art!==18?state.look.color:themes[theme]?.[1];
 mount.style.setProperty('--ac','color-mix(in srgb,'+(accent||'#ffae72')+',white 14%)');
 mount.style.setProperty('--wash','color-mix(in srgb,var(--ac) '+(light?11:8)+'%,var(--floor))');

 main.innerHTML='<div class="scroll"><header>'+refresh250.art258()+'<div class="head"><div class="split"><div class="brand"><img alt="" src="fajranto-180.png">Fajranto</div>'+B('close','×','close',T('Zamknij|Close|Закрити'))+'</div><h1>'+T('Centrum pracy|Work centre|Центр роботи')+'</h1>'+B('jobs','<b>'+esc(w.name)+'</b> ⌄','scope')+'</div></header><div class="tabbar"><i class="indicator"></i>'+[T('Przegląd|Overview|Огляд'),T('Grafik|Schedule|Графік'),T('Rozliczenia|Settlements|Розрахунки')].map((n,j)=>B('tab'+j,n)).join('')+'</div><section><div class="heading">'+B('back','‹','arrow',back)+'<strong>'+title+'</strong></div><div class="tiles">'+tiles+'</div><div id="more" hidden>'+B('piece',labels.piece)+B('correct',labels.correct)+'</div><div id="form"><div class="fields"><slot name="basic"></slot><details id="extras"><summary>'+T('Szczegóły|Details|Подробиці')+'<span></span></summary><slot name="advanced"></slot></details></div><div class="compare"><div>'+T('Przed|Before|До')+'<b id="before"></b></div>→<div>'+T('Po zapisie|After save|Після запису')+'<b id="after"></b></div></div><small id="hint" role="status"></small>'+B('save',saveText,'cta')+(x?B('delete',T('Usuń wpis|Delete entry|Видалити запис'),'del'):'')+'</div><details id="history"><summary>'+T('Historia wpisów|Entry history|Історія записів')+'<span>'+hist.length+'</span></summary>'+(history||'<small>'+T('Brak wpisów|No entries|Немає записів')+'</small>')+'</details></section></div><nav></nav>';
  const nav=q('nav');
 for(const n of [...document.querySelectorAll('.tabs26>button:not([hidden])')].sort((a,b)=>a.style.order-b.style.order)){
  const center=n.id==='add',b=el('button',center?'central':'');b.type='button';
  const svg=n.querySelector(center?'.brand256 svg':'svg')?.cloneNode(true);if(svg)b.append(svg);
  b.append(center?'Fajrant!':n.getAttribute('aria-label')||n.innerText.trim()||n.title);
  b.onclick=()=>{if(valid267()&&discard()){hide267();n.click()}};
  if(center){let start;b.style.touchAction='none';b.onpointerdown=e=>{start=e.clientY;b.setPointerCapture(e.pointerId)};b.onpointerup=e=>{if(start-e.clientY>32)b.click();start=null}}
  nav.append(b)
 }

 const at=n=>q('[data-a="'+n+'"]'),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='0';
 at('tab2').setAttribute('aria-pressed','true');at(extra?'more':active).setAttribute('aria-pressed','true');
 if(extra){q('#more').hidden=false;at(k).setAttribute('aria-pressed','true')}
 if(x){q('.heading strong').textContent=T('Edytuj wpis|Edit entry|Редагувати запис');root.querySelectorAll('.tile,#more button').forEach(n=>n.disabled=true)}
 if(!reduced){q('#form').animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:195});at(extra?'more':active).animate([{transform:'scale(.93)'},{transform:'scale(1)'}],{duration:185})}
 function switchMode(next){
  if(x||!valid267()||next===mode)return;
  if(dirty())drafts.set(mode,values());else drafts.delete(mode);
  item(next==='fixed'?'bonus':next,-1,parent,next==='paid'?due168:'',next==='fixed',drafts)
 }
 const cash=n=>money(n).replace(/[.,]00(?=\s)/,'').replace(/^(−|-)?(\d)(\d{3})(?=\D|$)/,'$1$2 $3');
 const dateOut=el('span','read267'),amountOut=el('span','read267');
 for(const [input,output] of [[d,dateOut],[a,amountOut]]){
  output.setAttribute('aria-hidden','true');input.after(output)
 }
 function updateInputs(){
  dateOut.textContent=validDate(d.value)?date(d.value).toLocaleDateString(appLang312,{day:'numeric',month:'short',year:'numeric'}):'—';
  amountOut.textContent=!a.value?'0,00':k==='piece'?a.value:/^\d+([.,]\d{1,2})?$/.test(a.value)?cash(Math.round(100*Number(a.value.replace(',','.')))):a.value;
 }
 mount.addEventListener('input',updateInputs);mount.addEventListener('change',updateInputs);updateInputs();
 const available=()=>validDate(m.value+'-01')?summary(m.value).balance+(x?.month===m.value?x.amount:0):0;
 let frame,timer,shown;
 function display(n,instant){
  cancelAnimationFrame(frame);
  const out=q('#after'),prev=shown;
  if(n==null){out.textContent='—';shown=null;return}
  if(instant||reduced||prev==null||prev===n){out.textContent=cash(n);shown=n;return}
  const start=performance.now();
  function tick(now){if(!mount.isConnected)return;const f=Math.max(0,Math.min(1,(now-start)/210));shown=Math.round(prev+(n-prev)*(1-(1-f)**3));out.textContent=cash(shown);if(f<1)frame=requestAnimationFrame(tick)}
  frame=requestAnimationFrame(tick)
 }
 function proposal(commit){
  const read=read267(commit);if(!read)return;
  const {v,month}=read,next={...w,items:w.items.slice()};
  if(x)next.items[i]=v;else next.items.push(v);
  validate({...state,look:{...state.look,work30:next}});
  const z=P.book(next,state.rows,state.look.driver15,state.look.l4105,state.look.marks32).get(month);
  const duplicate=summary(month).items.some(y=>y!==x&&y.kind===v.kind&&y.day===v.day&&y.amount===v.amount&&y.sales===v.sales&&y.type===v.type&&y.negative===v.negative);
  return {next,v,month,z,duplicate}
 }
 const duplicateText=T('Podobny wpis już istnieje.|Similar entry already exists.|Схожий запис уже існує.');
 function preview(first=false){
  if(!valid267())return;
  const hint=q('#hint'),stamp=validDate(m.value+'-01')?m.value:null;
  q('#extras span').textContent=[stamp?monthLabel(stamp):'—',tax&&!tax.parentElement.hidden?tax.selectedOptions[0].textContent:'',repeat?.checked?'↻':'',settled?.checked&&!settled.parentElement.hidden?'✓':''].filter(Boolean).join(' · ');
  if(tax&&k==='bonus')a.parentElement.firstChild.textContent=amountText+' '+tax.selectedOptions[0].textContent.toLowerCase();
  const all=mount.querySelector('.whole267');if(all)all.disabled=available()<=0;
  q('#before').textContent=stamp?cash(summary(stamp).balance):'—';
  try{
   const {z,month,duplicate}=proposal(false);
   q('#before').textContent=cash(summary(month).balance);display(z.balance,first);
   hint.textContent=[duplicate?duplicateText:'',z.balance<0?T('Nadpłata|Overpayment|Переплата'):'',z.estimated||z.payrollIncomplete167||z.absence172?.review?T('Saldo orientacyjne|Estimated balance|Орієнтовний баланс'):'',x?.repeat?T('Edytujesz serię|Editing series|Зміна серії'):'',month!==target||month!==d.value.slice(0,7)?monthLabel(month):''].filter(Boolean).join(' · ');
   at('save').disabled=false
  }catch(e){display(null,true);hint.textContent=a.value?T('Sprawdź kwotę, datę i szczegóły wpisu.|Check the amount, date and details.|Перевірте суму, дату й деталі.') :'';at('save').disabled=true}
 }
 const schedule=e=>{
  clearTimeout(timer);
  if(e.type==='change'){preview();return}
  timer=setTimeout(()=>preview(),75)
 };
 mount.addEventListener('input',schedule);mount.addEventListener('change',schedule);
 function commit267(next,month,undo=true){
  if(!valid267())return;
  const previous=w.items;
  persist(next,{},month===target?opened:month+'-01','',()=>{
   if(owner!==accountSuffix()||masked||exiting||!undo||dlg.open)return;
   const saved=state,toast=el('div','undo267'),undoBtn=el('button','',T('Cofnij|Undo|Скасувати'));
   toast.setAttribute('role','status');toast.append(el('span','',T('Zapisano|Saved|Збережено')),undoBtn);
   document.querySelector('.undo267')?.remove();document.body.append(toast);
   const clear=()=>{toast.remove();clearTimeout(tt)};
   const tt=setTimeout(clear,10000);
   undoBtn.onclick=()=>{if(!toast.isConnected)return;clear();if(owner!==accountSuffix()||state!==saved||busy||masked||exiting||document.querySelector('dialog[open]')||document.body.matches('.locked191,.guarded'))return;
    save({look:{...state.look,work30:{...work(),items:previous}}},null,selected)
   }
  })
 }
 main.onclick=e=>{
  const b=e.target.closest('button[data-a]');if(!b||!valid267())return;
  const key=b.dataset.a;
  try{
   if(key==='more'){q('#more').hidden=!q('#more').hidden;return}
   if(Object.hasOwn(labels,key))return switchMode(key);
   if(key==='save'){clearTimeout(timer);preview(true);if(at('save').disabled)return;
    const p=proposal(true);if(!p)return;
    if(p.duplicate&&!confirm(duplicateText+' '+T('Zapisać mimo to?|Save anyway?|Усе одно зберегти?')))return;
    if([...drafts.keys()].some(n=>n!==mode)&&!confirm(T('Zapisać tylko ten wpis i odrzucić inne szkice?|Save only this entry and discard other drafts?|Зберегти лише цей запис та відкинути інші чернетки?')))return;
    return commit267(p.next,p.month)
   }
   if(key==='delete'&&x){
    if(confirm(x.repeat?T('Usunąć całą serię wpisów?|Delete the entire series?|Видалити всю серію?'):T('Usunąć wpis?|Delete entry?|Видалити запис?')))commit267({...w,items:w.items.filter((_,j)=>j!==i)},target);
    return
   }
   if(!discard())return;
   if(key==='close')return dlg.close();
   if(key==='back')return typeof parent==='function'?parent():centre130(null,2);
   if(key.startsWith('tab'))return centre130(null,Number(key.slice(-1)),selected);
   if(key==='jobs')return jobs(()=>entries(parent));
   if(key.startsWith('edit:')){const j=Number(key.slice(5));return item(w.items[j].kind,j,()=>entries(parent))}
  }catch(err){alert(err.message)}
 };
 preview(true)

}
function itemRows(z,back,target=body){
 const w=work(),snapshot=state;
 for(const x of z.items){
 const paid=x.settled.includes(z.k);
 const label=titleOf(x)+' · '+(x.saleRule170?money(x.sales)+' · '+T('obrót do reguł|sales for rules|оборот для правил'):money(x.amount)+(x.gross?' brutto':' netto'));
 const status=x.saleRule170?T('Rozliczane miesięcznie|Calculated monthly|Розраховується щомісяця'):['bonus','piece','sales'].includes(x.kind)?paid?T('Wypłacono osobno|Paid separately|Сплачено окремо'):z.balance<=0&&z.paid?T('Rozliczono|Settled|Сплачено'):T('Oczekująca w przelewie|Pending in pay|Очікує виплати'):'';
 bullet(x.kind,label,()=>{if(snapshot!==state||w.items.indexOf(x)<0){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen this panel.|Дані змінилися. Відкрийте знову.'));back();return}item(x.kind,w.items.indexOf(x),back)},[x.day,x.due168?T('Termin|Deadline|Дата')+': '+dateLabel(x.due168):'',x.unit167?units167()[x.unit167]:'',x.note,x.repeat?'↻':'',status].filter(Boolean).join(' · '),'',target)
 }
}
function entries(parent){item('paid',-1,parent)}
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
  const goals={...state.look.goals,[k]:{...g,pay,n}};
  save({look:{...state.look,goals}},null,selected,'',null,null,()=>{if(dlg.open){rev=state.rev;back()}})
 },'saveGoal652')
}
function goalCard652(mode,back,full=false,resume=null){
 if(masked||!on('plan')||!active3('goals'))return null;
 const g=state.look.goals?.[M()],planner=mode==='planner';
 if(!g?.pay&&!g?.n&&!planner)return null;
 const card=el('section','goalPlanner652'),head=el('div','goalHead652');
 head.append(el('b','',planner?T('Cele miesiąca|Monthly goals|Цілі місяця'):T('Prognoza z grafiku|Schedule forecast|Прогноз за графіком')));
 const edit=btn(planner?(g?.pay||g?.n?T('Edytuj|Edit|Редагувати'):T('Ustaw cele|Set goals|Встановити цілі')):T('Otwórz grafik|Open schedule|Відкрити планер'),planner?()=>editPlannerGoals652(resume?resume():back):()=>guard(()=>plan()),planner?'editGoal652':'openPlannerGoal652','goalAction652');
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
function plan(parent=null,view='month',focus=selected){
 if(!on('plan'))return Desk40.edit('planner','enable659');
 return centre130(parent,1,focus)
}
function edit263(i,d=selected){
 if(window.Hub60?.safe)return planEdit(i,()=>plan(),d);
 return centre130(null,1,d,{i})
}
function archive263(parent=null,view='month',focus=selected,ui={summaryOpen:false,pendingOnly:false}){
 const k=M();let chosen=focus.startsWith(k)?focus:selected;
 screen('plan',parent);h.textContent=name('plan');
 const w=work(),z=summary(),pred=forecast(),month=monthPlan(),plans=month.plans.slice().sort((a,b)=>range(a)[0]-range(b)[0]);
 const projection=month.projection651??=P.planProjection(plans,state.rows),{blocked,confirmed}=projection;
 const indices=new Map(w.plans.map((p,i)=>[p,i])),today=day();
 const hero=el('details','plannerHero649 plannerSummary653');hero.id='plannerSummary653';hero.open=ui.summaryOpen;
 const remember=()=>{ui.summaryOpen=hero.open};
 const back=()=>{remember();archive263(parent,view,chosen,ui)};
 // Capture scroll and view before leaving, not in the destination form.
 const resume=()=>{remember();const y=body.scrollTop,origin=k,focusBefore=chosen,active=document.activeElement?.id;return (d=focusBefore)=>{archive263(parent,view,d,ui);const target=(active&&$(active))||(view==='month'?$('planner649-'+(d.startsWith(M())?d:selected)):$('plannerPending653'));target?.focus({preventScroll:true});if(M()===origin)body.scrollTop=y}};
 const jump=n=>{remember();const d=date(k+'-01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){selected=iso(d);render();archive263(parent,view,selected,ui);if(view==='month')animateCalendar659(body.querySelector('.plannerGrid649'),n);$(n<0?'minusMonth30':'plusMonth30')?.focus({preventScroll:true})}};
 const navLine=el('div','month30 plannerMonth653'),prevMonth=btn('‹',()=>jump(-1),'minusMonth30'),nextMonth=btn('›',()=>jump(1),'plusMonth30');
 prevMonth.disabled=k==='1900-01';nextMonth.disabled=k==='2099-12';
 prevMonth.setAttribute('aria-label',T('Poprzedni miesiąc|Previous month|Попередній місяць'));nextMonth.setAttribute('aria-label',T('Następny miesiąc|Next month|Наступний місяць'));
 navLine.append(prevMonth,el('b','',monthLabel(k)),nextMonth);body.append(navLine);
 const toolbar=el('div','plannerToolbar653'),switches=el('div','plannerSwitch649');
 for(const [v,label] of [['month','Kalendarz|Calendar|Календар'],['list','Lista|List|Список']]){
  const b=btn(T(label),()=>{remember();archive263(parent,v,chosen,ui);$('planner649'+v)?.focus({preventScroll:true})},'planner649'+v);b.setAttribute('aria-pressed',String(v===view));switches.append(b)
 }
 const now=btn(T('Dzisiaj|Today|Сьогодні'),()=>{remember();selected=today;render();archive263(parent,'month',today,ui);$('planner649-'+today)?.focus({preventScroll:true})},'plannerToday653','soft30');toolbar.append(switches,now);body.append(toolbar);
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
 const info=el('details','plannerInfo649');info.append(el('p','',T('Grafik i nowe propozycje urlopu oraz L4 według planu uwzględniają zmianę czasu w Polsce. Zapisane kwoty pozostają bez zmian.|Schedules and new schedule-based leave and sick estimates use elapsed time in Poland. Saved amounts are unchanged.|Графік і нові оцінки відпустки та лікарняних за графіком враховують зміну часу в Польщі. Збережені суми не змінюються.')));info.prepend(el('summary','',T('Jak liczymy prognozę?|How is the forecast calculated?|Як розраховано прогноз?')),el('p','',T('Prognoza pomija zatwierdzone plany oraz całe plany pokrywające się z wpisami pracy. Nakładające się plany liczymy tylko raz. Plany pokrywające się z urlopem nie zwiększają prognozy pracy. Plany nie zwiększają rzeczywistych zarobków ani odznak.|Projection skips confirmed plans and entire plans overlapping logged work. Overlapping planned minutes count once. Plans overlapping leave are excluded from work projections. Plans earn no actual pay or badges.|Прогноз пропускає підтверджені плани та цілі плани, які перетинаються з записами роботи. Хвилини планів рахуються лише раз. Плани, що перетинаються з відпусткою, виключено з прогнозу роботи. Плани не додають реального доходу чи нагород.')));const diff=z.minutes-month.minutes;info.append(el('small','',T('Różnica godzin|Hours difference|Різниця часу')+' · '+(diff>0?'+':diff<0?'−':'')+duration(Math.abs(diff))));hero.append(info);body.append(hero);
 if(pred.review235){
  const review=el('div','workGroup63');body.append(review);
  review.append(el('p','',warning235(pred)));
  const g=pred.review235.gaps[0],l=offset(g.day)+g.a,end235=offset(g.day)+g.b;
  for(const p of blocked){
   const [a,b]=range(p);if(a>=end235||b<=l)continue;
   const i=indices.get(p);if(i===undefined)continue;
   review.append(btn(T('Sprawdź plan|Review shift|Перевірте зміну')+' · '+dateLabel(p.day)+' '+clock(p.a)+'–'+clock(p.b),()=>{if(w!==work())return back();const ret=resume();planEdit(i,ret,p.day,ret)},'review235-'+i,'soft30'));break
  }
 }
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
 controls.append(add,bulk,manage);if(typeof SmartSchedule131!=='undefined')controls.append(btn(T('Smart Grafik|Smart Schedule|Smart Grafik'),()=>smartSchedule131(resume(),chosen),'smartPlan131','soft30'));if(typeof SmartScan126!=='undefined')controls.append(btn('Smart Scan',()=>scanHome126(resume()),'plannerScan126','soft30'));section.append(controls);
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
 if(actual)openEdit(actual,context);else openEdit(undefined,{...context,index:i,plan:p,preview:typeof Leave121!=='undefined'&&Leave121.partial?.(work(),p.day)?Leave121.forecastPlan(work(),p,state.look.marks32):null})
}
function planRow651(p,i,back,after,blocked,done,showDate,resume=null){
 const box=el('div','plannerShift651');
 const actual=done?actualFor651(p):null;
 const sick=state.look.marks32?.[p.day]===3||p.b<p.a&&p.b>0&&state.look.marks32?.[move(p.day,1)]===3;
 const vacation=state.look.marks32?.[p.day]===2||p.b<p.a&&p.b>0&&state.look.marks32?.[move(p.day,1)]===2;
 const label=(sick?'L4 · ':vacation?T('Urlop|Leave|Відпустка')+' · ':'')+(done?T('Zatwierdzona|Confirmed|Підтверджено')+(actual?' · '+T('Faktycznie|Actual|Фактично')+' '+(actual.day!==p.day?dateLabel(actual.day)+' · ':'')+(actual.only50?duration(actual.b-actual.a):clock(actual.a)+' – '+clock(actual.b)):''):blocked?T('Pokrywa się z wpisem|Overlaps logged work|Є перетин із записом'):T('Plan|Planned|План'));
 const b=bullet('plan',(showDate?dateLabel(p.day)+' · ':'')+clock(p.a)+' – '+clock(p.b),()=>{const ret=resume?.();planEdit(i,ret||back,p.day,ret||after)},[p.note,label].filter(Boolean).join(' · '));b.id='plannerRow653-'+i;b.dataset.planColor=p.color649||'accent';b.setAttribute('aria-label',T('Edytuj plan|Edit plan|Редагувати план')+' · '+dateLabel(p.day)+' · '+clock(p.a)+' – '+clock(p.b)+' · '+label);box.append(b);
 const quick=btn(done?T('Edytuj faktyczny wpis|Edit logged shift|Редагувати запис'):T('✓ Zatwierdź zmianę|✓ Confirm shift|✓ Підтвердити зміну'),()=>{const ret=resume?.();confirmPlan651(i,p,ret||after)},'plannerConfirm653-'+i,done?'soft30 plannerConfirmed651':'primary plannerConfirm651');quick.setAttribute('aria-label',(done?T('Edytuj faktyczny wpis|Edit logged shift|Редагувати запис'):T('Zatwierdź zmianę|Confirm shift|Підтвердити зміну'))+' · '+dateLabel(p.day)+' · '+clock(p.a)+' – '+clock(p.b));box.append(quick);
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
 const forecastBtn=action('Sprawdź prognozę przed zapisem|Preview forecast before saving|Переглянути прогноз до збереження',()=>{if(!validView())return stale();const x=SmartSchedule131.commit(w,state.rows,marks(),pending(),today,selectedEntries(),'00000000-0000-0000-0000-000000000000');if(!x)return redraw();const k=selectedEntries()[0].day.slice(0,7),before=P.forecast(w,state.rows,state.look.driver15,k,marks(),state.look.l4105),after=P.forecast(x,state.rows,state.look.driver15,k,marks(),state.look.l4105);preview.textContent=monthLabel(k)+' · '+T('Prognoza netto bez napiwków|Projected net excluding tips|Прогноз нетто без чайових')+': ≈ '+money(before.net)+' → ≈ '+money(after.net)+(after.review235?' · '+warning235(after):'')},'smartForecast131','soft30');
 const saveBtn=action('Zapisz wybrane plany|Save selected plans|Зберегти вибрані плани',()=>{if(!validView())return stale();const entries=selectedEntries(),x=SmartSchedule131.commit(w,state.rows,marks(),pending(),today,entries,crypto.randomUUID());if(!x){alert(T('Sprawdź zaznaczone godziny i kolizje.|Check selected hours and overlaps.|Перевірте вибрані години й перетини.'));redraw();return}
  if(!confirm(T('Zapisać wybrane zmiany wyłącznie w grafiku? Faktyczna praca i wypłata pozostaną bez zmian.|Save selected shifts to the schedule only? Actual work and pay remain unchanged.|Зберегти вибрані зміни тільки в графіку? Фактична робота й виплата не зміняться.')))return;
  planSave649(x,entries[0].day,()=>smartSchedule131(parent,entries[0].day))
 },'smartSave131');saveBtn.disabled=forecastBtn.disabled=true;
 for(const i of [start,size,mode])i.onchange=()=>{editors=[];results.replaceChildren();proposalSet=false;info.textContent=T('Przygotuj nowe propozycje.|Prepare new suggestions.|Підготуйте нові пропозиції.');redraw()};
 if(w.smart131)action('Cofnij ostatnią paczkę Smart Grafik|Undo last Smart Schedule batch|Скасувати останній пакет Smart Grafik',()=>{if(!validView())return stale();const x=SmartSchedule131.undo(work(),state.rows,marks());if(!x){alert(T('Paczka została zmieniona, potwierdzona lub obejmuje nieobecność. Niczego nie usunięto.|Batch was edited, confirmed or overlaps an absence. Nothing was deleted.|Пакет змінено, підтверджено або він охоплює відсутність. Нічого не видалено.'));return}if(confirm(T('Usunąć ostatnią niezmienioną paczkę planów? |Remove the last unchanged batch of plans? |Видалити останній незмінений пакет планів? ')))planSave649(x,selected,()=>smartSchedule131(parent,focus))},'smartUndo131','soft30');
 choose('scan',()=>scanHome126(()=>smartSchedule131(parent,focus)));
 action('Szablony i wiele dni|Templates and multiple days|Шаблони й кілька днів',()=>batchPicker650(focus,()=>smartSchedule131(parent,focus),()=>smartSchedule131(parent,focus)),'smartTemplates131','soft30')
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
  result.textContent=T('Nowe zmiany|New shifts|Нові зміни')+': '+y+(x?' · '+duration(x.add.reduce((sum,p)=>sum+planned233(p),0)):'');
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
 const showDuration=()=>{const x=minutes(a.id),y=minutes(b.id);info.textContent=a.value&&b.value&&x!==y?offset233({day:d.value,a:x,b:y})===null?note233():duration(planned233({day:d.value,a:x,b:y}))+(y<x?' · '+T('Koniec następnego dnia|Ends next day|Кінець наступного дня'):''):''};
 for(const t of templates649(w)){const button=btn(t.name,()=>{a.value=clock(t.a);b.value=clock(t.b);window.DateRoll667?.refresh(a);window.DateRoll667?.refresh(b);if(!n.value||n.value===appliedName)n.value=t.name;appliedName=t.name;color=t.color;for(const e of presets.children)e.setAttribute('aria-pressed',String(e===button));showDuration()},undefined,'plannerPreset649');button.dataset.planColor=t.color;button.setAttribute('aria-pressed','false');button.append(el('small','',clock(t.a)+' – '+clock(t.b)));presets.append(button)}
 for(const e of [d,a,b])e.addEventListener('input',()=>{for(const t of presets.children)t.setAttribute('aria-pressed','false');showDuration()});showDuration();
 function get(){const x={day:d.value,a:minutes(a.id),b:minutes(b.id),note:n.value,color649:color,...(p.actual651!==undefined?{actual651:p.actual651}:{})};check(validDate(x.day)&&integer(x.a,1439)&&integer(x.b,1439)&&x.a!==x.b&&a.value&&b.value&&(!(x.b<x.a&&x.b>0)||validDate(move(x.day,1))));if(offset233(x)===null)throw Error(note233());const [s,e]=range(x);if(w.plans.some((q,j)=>{const [l,r]=range(q);return i!==j&&l<e&&r>s}))throw Error(T('Ten plan pokrywa się z inną zmianą.|This plan overlaps another shift.|Цей план перетинається з іншою зміною.'));return x}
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
   ...(z.l4?.pending?[['L4 do uzupełnienia z danych płatnika|Sick leave awaiting payroll details|Лікарняні без даних платника',z.l4.pending,'count']]:[]),
   ...(z.l4?.blocked?[['Pomniejszenia L4 do sprawdzenia|Sick pay reductions to review|Зменшення за лікарняним для перевірки',z.l4.blocked,'count']]:[]),
   ...(z.vacation?.blocked?[['Wstrzymane potrącenia urlopowe|Leave reductions held for review|Призупинені утримання за відпустку',z.vacation.blocked,'count']]:[]),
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
function reportPeriod670(z,p){return p.r.only50?T('Czas pracy|Duration|Тривалість'):clock(p.a)+' – '+clock(p.b)+notice233(p.r)}
const reportExportLabel670=()=>T('Eksport raportu|Export report|Експорт звіту');
// The monthly ledger is the sole source of payroll amounts. The goal toggle is a local preview.
const pay255=(()=>{
 const d=el('dialog');d.id='pay255';document.body.append(d);
 const host=el('div');d.append(host);const root=host.attachShadow({mode:'open'}),style=el('style','',"h2,h3,p{margin:0}h2{font-size:19px;letter-spacing:-.6px}h3{font-size:15px}small,.hint{color:var(--sub);font-size:13px;line-height:1.45}small{display:block}.row,.top,.total,nav,.goal,.rr,.btn,.pair{display:flex;align-items:center;justify-content:space-between;gap:8px}.top{margin:0 0 14px}.icon{width:38px;height:38px;border-radius:50%;background:#ffffff0e;display:grid;place-items:center;flex:none}.icon svg{width:20px;height:20px}svg{vertical-align:middle}b{font-weight:660}strong{font-weight:740}#hero span{font-size:26px}\n.pair>div{flex:1;background:#ffffff0c;padding:11px 12px;border-radius:15px}.pair b{font-size:20px;letter-spacing:-.65px}.pair small{margin-bottom:4px}.dot{display:inline-block;width:7px;height:7px;border-radius:4px;background:var(--p);margin-right:6px}.green{background:var(--m)}.total{font-weight:610;font-size:15px;padding:14px 0}.total b{font-size:22px;letter-spacing:-.7px}.goal{justify-content:flex-start;gap:13px;padding:12px 0;border-block:1px solid var(--line)}.goal small{margin-top:3px}.ring{width:56px;height:56px;display:grid;place-items:center;border-radius:50%;background:conic-gradient(var(--m) 80%,#ffffff18 0)}.ring b{width:46px;height:46px;display:grid;place-items:center;border-radius:50%;background:#38213c;font-size:14px}\n.cash{color:var(--p);font-size:27px!important}.btn{width:100%;padding:0 16px;min-height:48px;font-weight:700;background:var(--p);border-radius:15px;color:#2d1422;font-size:15px}\n#book .top{justify-content:space-between;gap:6px;text-align:center;margin-bottom:16px}#book h2{font-size:18px}nav{background:#1b10256b;border-radius:14px;gap:3px;padding:4px;margin-bottom:14px}nav button{flex:1;min-height:36px;font-size:13px;color:var(--sub);font-weight:620}nav button[aria-selected=true]{border-radius:11px;background:#60405b;color:white;box-shadow:0 1px 5px #160a2366}\n.box{padding:14px;border:1px solid var(--line);border-radius:17px;background:#ffffff07;margin-bottom:12px}.rr{padding:10px 0}.rr+.rr,.rr+.total{border-top:1px solid var(--line)}.rr b{font-size:15px}.rr small{margin-top:3px}.box>.total:last-child,.box>.rr:last-child{padding-bottom:1px}.box>.rr:first-child{padding-top:0}.box h3{margin-bottom:6px;color:var(--p)}.mint{color:var(--m)}.bar{display:flex;height:8px;border-radius:8px;overflow:hidden;background:var(--m);margin:10px 0}.bar span{width:91.42857%;background:var(--p)}.days{display:grid;grid-template-columns:52px 1fr 54px 58px;align-items:center;gap:4px;padding:13px 0;font-size:13px;border-bottom:1px solid var(--line)}.days>:nth-child(n+3){text-align:right}.days:first-child{font-size:11px;font-weight:620;color:var(--sub);padding-top:0}.days:last-child{border:0}.days span:nth-child(3){color:var(--m)}.metric{display:flex;gap:4px;text-align:center;justify-content:space-around;margin:16px 0}.metric div{flex:1}.metric div+div{border-left:1px solid var(--line)}.metric b{font-size:18px}.metric small{margin-top:3px;font-size:12px}.note{font-size:13px;line-height:1.5;color:var(--sub)}.note b{color:#fff}.money{font-weight:720;color:var(--p);font-size:34px;letter-spacing:-1.2px;margin:6px 0 10px}.pad{margin:15px 3px}.row small{font-size:12px}:host{--ink:#fff8ff;--p:var(--a,#ffb77f);--m:#8ce9d2;--line:#ffffff1a;--sub:#dac8e0;--wash:#ffffff0c;--bg255:linear-gradient(137deg,#492540,#322037 62%,#2d1935)}\n:host([data-light]){--m:#107662;--sub:#61536b;--line:#39234320;--wash:#5329570a;--bg255:#fffaf6;--ink:#281932;--p:#97430e}\n*{box-sizing:border-box}\nbutton{color:inherit;background:none;border:0;padding:0;font:inherit;letter-spacing:inherit;cursor:pointer}\nbutton:focus-visible{outline:2px solid var(--m)}\nsection{color:var(--ink,#fff8ff);padding:17px;border-radius:24px;border:1px solid #ffc99842;box-shadow:0 18px 42px #12051e8a;background:var(--bg255);overflow:auto;overscroll-behavior:contain;max-height:var(--max255);overflow-wrap:anywhere;scrollbar-width:thin}\n#book{padding:0 15px 15px;min-height:min(746px,var(--max255))}\nheader{position:sticky;top:0;padding:14px 0 1px;background:var(--bg255);z-index:1}\n:host([data-light]) .ring b{background:#fffaf6}\n:host([data-light]) nav button[aria-selected=true]{background:#ffdebe;color:#271627}\n:host([data-light]) nav{background:var(--wash)}\n:host([data-light]) .btn{color:white}\n:host([data-light]) .note b{color:inherit}\n:host([data-light]) .icon,.box,.pair>div{background:var(--wash)}\n.pair>div,.row>*,.total>*,.rr>*{min-width:0}\n.rr b,.total b{text-align:right}\n.ring{flex-shrink:0}\n.goal{width:100%;text-align:left}\n.goal .pick{margin-left:auto;font-size:19px;color:var(--p)}\n.link{display:block;color:var(--p);min-height:44px;width:100%;font-weight:620;margin-top:8px}\n.days{grid-template-columns:52px 1fr 54px 70px}\n.days.noTips{grid-template-columns:52px 1fr 85px}\n.days.noTips>*:last-child{text-align:right}\n.days>span:last-child{color:inherit}\n.note{padding:6px 0}\n.note.warn{background:var(--wash);padding:10px;border-radius:10px;margin-bottom:12px}\nh2{font-size:18px}\nnav button{padding:5px 3px}\n.heading{display:flex;flex-direction:column;align-items:center}\n@media(max-width:365px){section,#book{padding-inline:11px}.box{padding:10px}.pair>div{padding:10px 8px}.pair b{font-size:17px}nav button{font-size:12px}.days{grid-template-columns:43px 1fr 47px 59px;font-size:12px}.days.noTips{grid-template-columns:46px 1fr 78px}.cash{font-size:22px!important}.total b{font-size:20px}.metric b{font-size:15px}}\n@media(max-height:500px){header{position:static}}\n"),view=el('section');
 root.append(style,view);
 const cash=v=>money(v).replace(/[.,]00(?=\s)/,'').replace(/(\d)(?=\d{3}(?:[.,]\d{2})?\s)/g,'$1\u202f'),pct=v=>Number(v.toFixed(1)).toLocaleString(appLang312)+'%';
 const small=s=>el('small','',s),bold=s=>el('b','',s),box=()=>el('div','box');
 const group=(cls,...kids)=>{const a=el('div',cls);a.append(...kids);return a};
 const action=(s,fn,cls='')=>{const b=el('button',cls,s);b.type='button';b.onclick=()=>{if(ok())fn();else clear()};return b};
 const row=(s,v,sub='',cls='rr')=>{const a=group('',s);if(sub)a.append(small(sub));return group(cls,a,bold(v))};
 const net=T('Praca netto|Net pay|Нетто'),tips=T('Napiwki|Tips|Чайові'),earn=T('Razem zarobiono|Total earned|Зароблено разом'),statement=T('Pełne rozliczenie|Full statement|Повний розрахунок'),heading=T('Wynagrodzenie|Earnings|Заробіток');
 const tabs=[T('Podsumowanie|Summary|Підсумок'),T('Dni pracy|Workdays|Робочі дні'),T('Wypłaty|Payments|Виплати')];
 let z,m,source255,snapshot,owner,month,goal,incl,full,index,animation,closing,partial;
 const ok=()=>snapshot===state&&owner===ownerId&&month===M()&&!masked&&!exiting&&!document.body.matches('.locked191,.guarded')&&source255?.isConnected;
 const fmt=v=>(z.estimated?'≈ ':'')+cash(v);
 const zeroRate=()=>!z.fixed&&z.pieces.some(p=>p.mode==='hour'&&p.n>0&&!p.r.rate);
 const balance=()=>zeroRate()?T('Sprawdź stawkę|Check rate|Перевірте ставку'):partial?T('Do sprawdzenia|Review needed|Потрібна перевірка'):({empty:T('Brak wpisów|No entries|Немає записів'),done:T('Rozliczono|Settled|Виплачено'),over:T('Nadpłata|Overpayment|Переплата'),due:T('Do wypłaty|Outstanding|До виплати')})[m.status];
 const value=()=>m.status==='empty'?'—':fmt(partial||zeroRate()?z.balance:Math.abs(z.balance));
 const label=()=>new Date(month+'-01T12:00:00').toLocaleDateString(appLang312,{month:'long'});
 function closeButton(back=false){
  const title=back?T('Wróć|Back|Назад'):T('Zamknij|Close|Закрити');
  const b=action('',back?()=>show(false):dismiss,'icon');b.setAttribute('aria-label',title);
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="'+(back?'M15 5l-7 7 7 7':'M6 6l12 12M18 6L6 18')+'"/></svg>';return b
 }
 function goalRow(parent){
  if(!goal||partial||zeroRate())return;
  const toggle=!!z.tips,amount=z.net+(incl?z.tips:0),percent=incl?Math.floor(amount*100/goal.target):goal.actualPct;
  const a=toggle?action('',()=>{incl=!incl;draw();root.querySelector('.goal')?.focus({preventScroll:true})},'goal'):el('div','goal');
  if(toggle)a.setAttribute('aria-pressed',String(incl));
  const ring=group('ring',bold((percent>999?'999+':percent)+'%'));
  ring.style.background='conic-gradient(var(--m) '+Math.min(100,Math.max(0,percent))+'%, var(--line) 0)';
  const title=incl?T('Z napiwkami|With tips|Із чайовими'):T('Cel netto|Net goal|Ціль нетто');
  const left=amount>=goal.target?T('Cel osiągnięty|Goal reached|Цілі досягнуто'):T('Brakuje |Remaining |Залишилось ')+fmt(goal.target-amount);
  a.append(ring,group('',el('h3','',title+' · '+cash(goal.target)),small(left)));
  if(toggle){a.append(el('span','pick','⇄'));a.title=T('Porównaj wynik z napiwkami i bez|Compare with and without tips|Порівняти з чайовими та без них')}
  parent.append(a);
  if(full&&toggle)parent.append(small(T('Cel w aplikacji liczy się bez napiwków. Dotknij, aby porównać.|Goals exclude tips. Tap to compare.|Ціль не враховує чайових. Натисніть, щоб порівняти.')))
 }
 function warning(parent){
  if(zeroRate())parent.append(el('p','note warn',T('Co najmniej jedna zmiana ma zerową stawkę godzinową.|At least one shift has a zero hourly rate.|Принаймні одна зміна має нульову погодинну ставку.')));
  if(partial||z.estimated)parent.append(el('p','note warn',partial?T('Niepełne rozliczenie. Sprawdź dane w raporcie miesięcznym.|Incomplete payroll. Check the monthly report.|Неповний розрахунок. Перевірте місячний звіт.'):T('≈ Kwoty netto są szacunkowe.|≈ Net amounts are estimates.|≈ Орієнтовні суми нетто.')))
 }
 function shortCard(){
  view.append(group('top',el('h2','',heading+' · '+label()),closeButton()));
  warning(view);
  const tile=(title,v,c)=>{const t=small(title);t.prepend(el('i','dot '+c));return group('',t,bold(v))};
  const pair=group('pair',tile(net,fmt(z.net),''));
  if(z.tips)pair.append(tile(tips,cash(z.tips),'green'));
  view.append(pair);
  if(z.tips)view.append(row(earn,fmt(z.net+z.tips),'','total'));
  goalRow(view);
  const details=[];
  if(z.advance)details.push(T('Zaliczki |Advances |Аванси ')+cash(z.advance));
  if(z.paid)details.push(T('Wypłacono |Paid |Виплачено ')+cash(z.paid));
  if(z.tips)details.push(T('Napiwki osobno|Tips are separate|Чайові окремо'));
  const r=row(balance(),value(),details.join(' · '),'total');r.lastChild.className='cash';
  if(on('paid')&&!partial&&!zeroRate()&&m.status!=='empty'){
   const button=action('',()=>show(true,2),'total balance275');
   button.style.cssText='width:100%;text-align:left;min-height:44px';
   button.title=tabs[2];button.append(...r.childNodes);
   const hint=el('span','','›');hint.style.marginLeft='4px';button.lastChild.style.flexShrink='0';button.lastChild.style.maxWidth='57%';hint.setAttribute('aria-hidden','true');button.lastChild.append(hint);
   button.setAttribute('aria-label',balance()+' '+value()+' · '+tabs[2]);view.append(button)
  }else view.append(r);
  const b=action(statement,()=>show(true),'btn');b.append(el('span','','❯'));view.append(b)
 }
 const detail=()=>action(T('Raport miesięczny i eksport|Monthly report and export|Місячний звіт та експорт')+' ›',()=>{clear();report()},'link');
 function payLines(t,showTotal=true){
  if(z.advance)t.append(row(T('Zaliczki|Advances|Аванси'),cash(-z.advance)));
  if(z.separate)t.append(row(T('Wypłacono osobno|Paid separately|Виплачено окремо'),fmt(-z.separate)));
  if(z.l4?.external)t.append(row(T('L4 poza przelewem|External sick pay|Зовнішні лікарняні'),fmt(-z.l4.external)));
  if(z.paid)t.append(row(T('Otrzymane przelewy|Transfers received|Отримані перекази'),cash(-z.paid)));
  if(!showTotal)return;const r=row(balance(),value(),'','total');r.lastChild.className='cash';t.append(r)
 }
 function bar(parent,n,labels,split=false){
  const progress=group('bar',el('span'));progress.firstChild.style.width=Math.max(0,Math.min(100,n*100))+'%';
  if(!split){progress.style.background='var(--line)';progress.firstChild.style.background='var(--m)'}
  parent.append(progress,group('row',...labels.map(small)))
 }
 function summaryPage(parent){
  const b=box(),total=z.net+z.tips;
  b.append(el('h3','',T('Zarobki|Earnings|Заробіток')));
  const first=z.pieces[0],uniform=first&&z.pieces.every(p=>!p.gross&&p.mode==='hour'&&p.r.rate===first.r.rate)&&!z.fixed&&!z.estimated&&z.net===z.base&&Math.round(z.minutes*first.r.rate/60)===z.base;
  const desc=uniform?(z.minutes%60?duration(z.minutes):z.minutes/60+' h')+' × '+cash(first.r.rate):'';
  b.append(row(net,fmt(z.net),desc));
  if(z.tips){
   b.append(row(tips,cash(z.tips)),row(T('Razem|Total|Разом'),fmt(total),'','total'));
   if(total>0&&z.net>=0)bar(b,z.net/total,[net+' '+pct(100*z.net/total),tips+' '+pct(100*z.tips/total)],true)
  }
  parent.append(b);
  const c=box();c.append(el('h3','',T('Rozliczenie wypłaty|Pay settlement|Розрахунок виплати')),row(earn,fmt(total)));
  if(z.tips)c.append(row(T('Napiwki poza wypłatą|Tips outside payroll|Чайові поза виплатою'),cash(-z.tips)));
  payLines(c);parent.append(c);goalRow(parent);
  for(const g of m.sections.slice(1)){
   if(g.title===T('Rozliczenie wypłaty|Payment statement|Розрахунок виплати'))continue;
   const data=g.rows.filter(x=>x.value);
   if(!data.length||data.length===1&&data[0].value===z.net&&g.title===T('Składniki wynagrodzenia|Pay breakdown|Складові зарплати'))continue;
   const pane=box();pane.append(el('h3','',g.title));for(const x of data)pane.append(row(x.name,reportFmt670(x)));parent.append(pane)
  }
  if(z.vacation119||z.vacation?.net)parent.append(group('box',row(T('Urlop|Leave|Відпустка'),fmt(z.vacation?.net||0),String(z.vacation119||0)+T(' dni| days| дн.'))));
 }
 function daysPage(parent){
  const metric=(v,s)=>group('',bold(v),small(s));
  const stats=group('metric',metric(z.days.size+'',tabs[1]),metric(z.minutes%60?duration(z.minutes):z.minutes/60+' h',T('Czas pracy|Hours|Час')));
  if(z.minutes)stats.append(metric(fmt(Math.round((z.net+z.tips)*60/z.minutes))+'/h',T('Średnio|Average|У середньому')));
  parent.append(stats);
  if(!z.pieces.length){parent.append(small(T('Brak wpisanych godzin.|No logged hours.|Немає годин.')));return}
  const a=box(),showTips=z.pieces.some(p=>p.tip),simple=!z.fixed&&z.pieces.every(p=>p.mode==='hour'&&!p.gross)&&z.pieces.reduce((v,p)=>v+p.value,0)===z.net;
  function line(s,t,u,v){
   const r=group('days'+(showTips?'':' noTips'),bold(s),el('span','',t));if(showTips)r.append(el('span','',u));r.append(bold(v));a.append(r)
  }
  line(T('Data|Date|Дата'),T('Godziny|Time|Години'),tips,simple?T('Razem|Total|Разом'):T('Czas|Hours|Час'));
  const rows=z.pieces.slice().sort((x,y)=>x.d.localeCompare(y.d)||x.a-y.a);
  const short=d=>new Date(d+'T12:00:00').toLocaleDateString(appLang312,{day:'numeric',month:'short'});
  let n=0;
  function more(){
   const end=Math.min(n+31,rows.length);
   for(;n<end;n++){
    const p=rows[n];
    line(short(p.d),p.r.only50?duration(p.n):reportPeriod670(z,p),cash(p.tip||0),simple?cash(p.value+p.tip):duration(p.n))
   }
   if(n<rows.length){const next=action(T('Pokaż więcej|Show more|Показати ще'),()=>{next.remove();more()},'link');a.append(next)}
   else if(simple)a.append(row(T('Suma wpisów|Entries total|Сума записів'),cash(z.net+rows.reduce((v,p)=>v+p.tip,0)),'','total'))
  }
  more();parent.append(a);
  if(!simple)parent.append(small(T('Rozliczenie obejmuje składniki miesięczne lub brutto. Kwoty znajdziesz w podsumowaniu.|See summary for monthly or gross pay.|Місячні суми або брутто дивіться у підсумку.')));
  if(z.tips!==rows.reduce((v,p)=>v+p.tip,0))parent.append(small(T('Dodatkowe napiwki z dostaw są w podsumowaniu.|Delivery tips are included in the summary.|Чайові з доставок є в підсумку.')))
 }
 function paymentsPage(parent){
  const a=box();a.append(small(balance()),el('div','money',value()));
  const external=z.l4?.external||0,base=z.net-external,paid=z.paid+z.advance+z.separate;
  if(base>0&&paid>=0)bar(a,paid/base,[T('Wypłacono |Paid |Виплачено ')+pct(paid*100/base),T('Z kwoty |Of |Із ')+fmt(base)]);
  parent.append(a);
  const b=box();b.append(el('h3','',T('Historia rozliczeń|Payment history|Історія виплат')));
  for(const x of z.items.filter(x=>x.kind==='paid'||x.kind==='advance').sort((a,b)=>a.day.localeCompare(b.day)))b.append(row(name(x.kind),cash(x.amount),x.day));
  if(z.separate)b.append(row(T('Wypłacono osobno|Paid separately|Виплачено окремо'),fmt(z.separate)));
  if(z.l4?.received)b.append(row(T('Odebrane L4|Sick pay received|Отримано лікарняні'),cash(z.l4.received)));
  if(z.tips)b.append(row(tips,cash(z.tips),T('Poza przelewem|Outside transfer|Поза переказом')));
  b.append(row(T('Otrzymano wg zapisów|Recorded receipts|Отримано за записами'),fmt(z.received167??paid),T('Bez napiwków|Excluding tips|Без чайових'),'total'));
  parent.append(b);
  const c=box();c.append(el('h3','',T('Saldo przelewu|Transfer balance|Залишок переказу')),row(net,fmt(z.net)));payLines(c,false);parent.append(c);
  if(on('paid'))parent.append(action(T('＋ Zapisz wypłatę|＋ Log payment|＋ Записати виплату'),()=>{clear();item('paid',-1,()=>report())},'link'))
 }
 function draw(){
  view.replaceChildren();view.id=full?'book':'card';d.toggleAttribute('data-full',full);
  d.setAttribute('aria-label',full?statement:heading);
  if(!full){shortCard();return}
  const head=el('header'),nav=el('nav');nav.setAttribute('role','tablist');
  tabs.forEach((s,i)=>{
   const b=action(s,()=>{index=i;draw();root.querySelector('[aria-selected=true]').focus({preventScroll:true})});
   b.setAttribute('role','tab');b.setAttribute('aria-selected',String(index===i));nav.append(b)
  });
  head.append(group('top',closeButton(true),group('heading',el('h2','',statement),small(monthLabel(month))),closeButton()),nav);
  const page=el('div','page');view.append(head,page);warning(page);[summaryPage,daysPage,paymentsPage][index](page);page.append(index===2?action(T('Otwórz rozliczenia|Open settlements|Відкрити розрахунки')+' ›',()=>{clear();centre130(null,2)},'link'):detail());view.scrollTop=0
 }
 function place(){
  const W=innerWidth,H=innerHeight,r=source255.getBoundingClientRect(),width=Math.min(full?374:360,W-20),x=(W-width)/2;
  const safe=Math.max(14,parseFloat(getComputedStyle(document.body).getPropertyValue('--inset250'))||0);
  d.style.width=width+'px';d.style.left=x+'px';d.style.setProperty('--max255',Math.max(120,H-safe-22)+'px');
  const h=view.offsetHeight,below=r.bottom+12;
  const top=full?Math.max(safe,(H-h)/2):Math.max(safe,Math.min(below,H-22-h));
  d.style.top=top+'px';d.style.setProperty('--top255',Math.max(0,top-5)+'px');
  d.toggleAttribute('data-pin',!full&&top>=below-1);
  d.style.setProperty('--pin255',Math.min(width-30,Math.max(15,r.left+67-x))+'px')
 }
 function clear(){
  animation?.cancel();animation=null;closing=false;
  if(d.open)d.close();
  if(source255?.id==='add')source255.setAttribute('aria-expanded','false');else source255?.removeAttribute('aria-expanded');source255=null;snapshot=null;z=m=goal=null;view.replaceChildren()
 }
 function animate(rect,back,finish){
  animation?.cancel();
  if(!d.animate||matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='0'||document.body.dataset.power41==='0'){finish();return}
  const r=d.getBoundingClientRect(),a={opacity:.08,transformOrigin:'0 0',transform:'translate('+(rect.x-r.x)+'px,'+(rect.y-r.y)+'px) scale('+Math.min(1,rect.width/r.width)+','+Math.min(1,rect.height/r.height)+')'},b={opacity:1,transformOrigin:'0 0',transform:'none'};
  animation=d.animate(back?[b,a]:[a,b],{duration:back?210:305,easing:back?'ease-in':'cubic-bezier(.16,.76,.26,1)'});
  animation.onfinish=finish
 }
 function startRect(){
  const r=(source255.querySelector('.big')||source255).getBoundingClientRect();
  return {x:r.x,y:r.y,width:Math.min(r.width,165),height:r.height}
 }
 function show(next,tab=0){
  const r=d.open?d.getBoundingClientRect():startRect();
  full=next;index=tab;draw();
  if(!d.open)d.showModal();
  place();view.querySelector('button').focus({preventScroll:true});animate(r,false,()=>{})
 }
 function dismiss(){
  if(!ok())return clear();
  if(closing)return;closing=true;view.inert=true;
  animate(startRect(),true,clear)
 }
 function open(target,statement=false){
  if(d.open||!target||masked||busy||exiting)return;
  source255=target;month=M();snapshot=state;owner=ownerId;
  if(!ok())return clear();
  z=summary();m=reportModel670(z);incl=false;
  goal=state.look.goals?.[month]?.pay?P.goalGuide652(work(),month,state.look.goals[month],z,z,state.rate,day()).pay:null;
  partial=!!(z.payrollIncomplete167||z.absence172?.review||z.l4?.pending||z.l4?.blocked||z.vacation?.pending||z.vacation?.blocked);
  const light=target.closest('main')?.classList.contains('light')||target.closest('main')?.dataset.cards43==='light';
  host.toggleAttribute('data-light',!!light);d.style.setProperty('--tip255',light?'#fffaf6':'#46253f');
  target.setAttribute('aria-expanded','true');view.inert=false;show(statement)
 }
 function check(){if(d.open&&!ok())clear()}
 d.addEventListener('cancel',e=>{e.preventDefault();if(full&&!closing)show(false);else dismiss()});
 d.addEventListener('click',e=>{if(e.composedPath()[0]===d)dismiss()});
 d.addEventListener('close',()=>{if(!d.open)clear()});
 window.addEventListener('resize',()=>{if(d.open){if(ok())place();else clear()}});
 document.addEventListener('visibilitychange',()=>{if(d.open&&document.hidden)clear()});
 new MutationObserver(check).observe(document.body,{attributes:true,attributeFilter:['class']});
 return {open,check}
})();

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
 if(z.estimated&&z.tax?.gross)reportDetails670(T('Przeliczenie brutto i założenia|Gross conversion and assumptions|Перерахунок брутто й припущення'),target=>{breakdown(z.tax,target);target.append(el('p','',T('Kwoty netto podane ręcznie pozostają bez zmian. Przy mieszanych stawkach szacujemy brutto podstawy. Sprawdź datę faktycznej wypłaty.|Manual net amounts stay fixed. For mixed rates we estimate gross base. Check the actual payment date.|Введені нетто зберігаються. Для змішаних ставок оцінюємо базу брутто за місяць. Перевірте дату виплати.')));disclaimer(z.k,target)});
 reportDetails670(T('Wpisy finansowe|Pay entries|Фінансові записи')+' · '+z.items.length,target=>{if(z.items.length)itemRows(z,back,target);else target.append(el('p','',T('Brak wpisów finansowych.|No pay entries.|Немає фінансових записів.')));bullet('list',name('list'),()=>entries(back),T('Przeglądaj i dodawaj wpisy|Browse and add entries|Переглядайте й додавайте записи'),'go30list',target)});
 reportDetails670(T('Zapisane godziny|Logged hours|Записані години')+' · '+z.pieces.length,target=>{if(!z.pieces.length)target.append(el('p','',T('Brak zapisanych zmian.|No logged shifts.|Немає записаних змін.')));for(const p of z.pieces)pair(p.d+' · '+reportPeriod670(z,p),duration(p.n),'',target)});
 if(typeof Finance132!=='undefined')choose('finance',()=>finance132(back));
 if(typeof DataAudit133!=='undefined')choose('audit',()=>audit133(back));
 const actions=el('div','reportActions670');if(on('plan'))bullet('plan',name('plan'),()=>plan(back),T('Prognoza|Forecast|Прогноз')+' · '+(forecast().estimated?'≈ ':'')+money(forecast().net)+(forecast().review235?' · '+warning235(forecast()):''),'go30plan',actions);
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
 const labels={empty:'Brak zapisów|No records|Немає записів',incomplete:'Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок',open:'Miesiąc bieżący lub przyszły|Current or future month|Поточний або майбутній місяць',unrecorded:'Brak zapisanego przelewu|No transfer recorded|Переказ не записано',difference:'Różnica w zapisach|Difference in records|Різниця в записах',matched:'Kwoty zgodne w zapisach|Recorded amounts match|Записані суми збігаються'};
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
function finance132(parent=home,n=6){
 if(masked)return guard(()=>{});
 screen('finance',parent);rev=state.rev;const back=()=>finance132(parent,n);nav(back);
 const k=M(),today=day(),m=financeMonth132(k,today),snapshot=state;
 const ctx=payContext176();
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
 if(pred.review235)body.append(el('p','',warning235(pred)));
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
 for(const x of hist.rows){bullet('finance',monthLabel(x.k),()=>{if(snapshot!==state)return back();selected=x.k+'-01';render();back()},x.data?(x.estimated||x.incomplete?'≈ ':'')+money(x.net)+' · '+financeStatus132(x.transferStatus):T('Brak zapisów|No records|Немає записів'))}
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
  const reason167={clock233:'Zmiana czasu · sprawdź wpis w kalendarzu|Clock change · review the calendar entry|Зміна часу · перевірте запис у календарі',salaryChange174:'Zmiana modelu lub podstawy pensji w miesiącu · sprawdź rozliczenie|Salary model or base changes within month · review settlement|Зміна моделі або бази зарплати протягом місяця · перевірте розрахунок',shiftTerms174:'Nocna zmiana przecina zmianę warunków|Overnight shift crosses a change in terms|Нічна зміна перетинає зміну умов',mixedBasis174:'Mieszane kwoty netto i brutto · sprawdź podstawę|Mixed net and gross amounts · review basis|Змішані суми нетто і брутто · перевірте базу',rulesMissing170:'Sprzedaż bez aktywnych reguł|Sales without active rules|Продажі без активних правил',rulesBasis170:'Premia procentowa · sprawdź podstawę lub nieobecność|Percentage bonus · review base or absence|Відсоткова премія · перевірте базу або відсутність',salaryAbsence:'Nietypowa pensja i nieobecność – sprawdź zasady ręcznie|Nonstandard salary and absence – review manually|Нестандартний оклад та відсутність – перевірте вручну',salaryEstimate:'Pensja okresowa brutto – szacunek|Periodic gross salary – estimate|Періодичний оклад брутто – оцінка',formula:'Niezgodna kwota i jednostki|Amount does not match units|Сума не відповідає одиницям',contract:'Różne warunki brutto – szacunek|Mixed gross terms – estimate|Різні умови брутто – оцінка',partial:'Niepełny okres pensji|Partial salary period|Неповний період окладу',expired:'Brak aktywnych warunków|No active terms|Немає чинних умов',legacyDay:'Dniówka nocna wg dni kalendarzowych|Overnight daily pay by calendar day|Нічна оплата за календарними днями'};
  const description=x.kind==='payroll'?dateLabel(x.day)+' · '+T(reason167[x.reason]||'Sprawdź warunki|Review terms|Перевірте умови'):x.kind==='duplicate'?dateLabel(x.day)+' · '+name(x.entryKind)+' · '+money(x.amount)+' × '+x.count:x.kind==='compare'?dateLabel(x.day)+' · '+duration(x.planned)+' → '+duration(x.actual):['l4','leave','transfer'].includes(x.kind)?monthLabel(m.k):dateLabel(x.day);
  const b=bullet('audit',T(auditLabels133[x.kind]),()=>{
   if(masked||snapshot!==state||M()!==m.k)return back();
   if(x.kind==='payroll'){if(x.reason==='clock233')centreDay130(x.day,back);else if(x.reason==='formula')entries(back);else if(['rulesMissing170','rulesBasis170'].includes(x.reason))payRules170(back);else rules();return}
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
function dayValue(d,z=summary(d.slice(0,7)),a=z.pieces.filter(p=>p.d===d)){
 if(z.fixed||!a.length||a.some(p=>p.mode==='fixed'||p.mode==='sales')||a.some(p=>p.gross!==a[0].gross))return '›';
 return money(a.reduce((n,p)=>n+P.piecePay284(p),0))+(a[0].gross?T(' brutto| gross| брутто'):'')
}
function adjust(){
 const t=P.term(work(),$('date').value)||P.defaults;
 const hide=t.mode!=='hour'||Driver15.fixedDay($('date').value);
 $('rate').closest('label').hidden=!!hide;$('rate').disabled=!!hide;
 $('rate').closest('label').firstChild.textContent=T('Stawka|Rate|Ставка')+(t.gross?T(' brutto| gross| брутто'):T(' netto| net| нетто'))+T(' (zł/h)| (PLN/h)| (зл/год)');
 return hide
}
function calcLabel(r){
 const x=P.term(work(),r.day);if(!x||Driver15.fixedDay(r.day))return;
 $('calc').textContent=duration(length233(r))+' · '+modes[x.mode]+(x.mode==='hour'?' · '+money(Math.round(r.rate*(length233(r))/60)):'')+(x.gross?' brutto':' netto')
}
function guard(fn){
 if(masked){alert(T('Odkryj kwoty ikoną oka.|Show amounts with the eye icon.|Відкрийте суми значком ока.'));return}
 fn()
}
const hub=btn(name('config'),()=>guard(home),'paySettings30','primary');
$('personal').after(hub);
$('add').onclick=()=>masked?openEdit():quick();
function pick253(plus=false){
 const rows=days[selected]||[], mark=state.look.marks32?.[selected];
 if(masked)return plus?openEdit():dayMenu();
 const plans=on('plan')?work().plans.filter(p=>p.day===selected||p.b<p.a&&p.b>0&&move(p.day,1)===selected):[];
 if(!plus){
  if(rows.length===1&&rows[0].r.day===selected&&window.MyWork268?.fields().length)return openEdit(rows[0].r);
  if(rows.length)return Day254.card(rows,dayMenu);
  if(plans.length>1||mark&&plans.length)return dayMenu();
  if(mark)return openMark();

  if(selected>day()&&on('plan'))return edit263(plans.length?work().plans.indexOf(plans[0]):-1,plans[0]?.day||selected);
 }
 if(!mark&&plans.length===1&&plans[0].day===selected){
  const p=plans[0],z=P.planProjection(plans,state.rows);
  if(!z.blocked.has(p)&&!z.confirmed.has(p)){
   const index=work().plans.indexOf(p),rev=state.rev;
   const enter=()=>openEdit(undefined,{rev,index,plan:p});
   if(plus||p.b==null)return enter();
   if(p.b<p.a&&p.b>0&&state.look.marks32?.[move(selected,1)])return dayMenu();
   return Day254.planned(p,enter,()=>edit263(index,p.day),on('absence')?()=>openMark():null)
  }
 }
 if(!plus&&plans.length)return dayMenu();
 openEdit()
}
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
const plannerAdd659=btn(T('＋ Dodaj grafik|＋ Add schedule|＋ Додати планер'),e=>{e.stopPropagation();Desk40.edit('planner','enable659')},'plannerAdd659','plannerAdd659');plannerAdd659.hidden=true;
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
 const open=available&&plannerOpen660;plannerToggle660.textContent=T(open?'Zwiń grafik|Collapse schedule|Згорнути планер':'Rozwiń grafik|Expand schedule|Розгорнути планер');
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
 const title=el('div','plannerHead658');title.append(el('b','',name('plan')));
 const settings=btn('⚙︎',e=>{e.stopPropagation();Desk40.edit('planner')},preview?undefined:'plannerSettings658','plannerGear658');
 settings.setAttribute('aria-label',T('Personalizuj grafik|Customize schedule|Налаштувати планер'));settings.title=settings.getAttribute('aria-label');title.append(settings);
 const detail=el('div','plannerFocus658');
 if(masked)detail.append(el('b','',T('Dane ukryte|Data hidden|Дані приховано')));
 else if(p){
  const labels={review:'Plan czeka na zatwierdzenie|Shift awaiting review|Зміна очікує підтвердження',active:'Zaplanowana zmiana trwa|Scheduled shift in progress|Запланована зміна триває',upcoming:'Dzisiejsza zmiana|Today’s shift|Сьогоднішня зміна',next:'Najbliższa zmiana|Next scheduled shift|Наступна зміна'};
  const today=day(),d=p.day===today?T('Dzisiaj|Today|Сьогодні'):p.day===move(today,1)?T('Jutro|Tomorrow|Завтра'):dateLabel(p.day);
  detail.append(el('small','',T(labels[x.kind])),el('b','',d+' · '+clock(p.a)+'–'+clock(p.b)+(p.b<p.a?' (+1)':'')),el('small','',duration(planned233(p))))
 }else detail.append(el('b','',model.count?T('Grafik miesiąca|Monthly schedule|Графік місяця'):T('Brak zaplanowanych zmian|No scheduled shifts|Немає запланованих змін')),el('small','',monthLabel(M())));
 const stats=el('div','plannerMetrics658');stats.hidden=!keys.length;
 for(const k of keys){const c=el('div');c.append(el('small','',plannerMetricNames658[k]),el('b','',masked?'•••':k==='hours'?duration(model[k]):String(model[k])));stats.append(c)}
 const action=btn(T(x?.kind==='review'?'Sprawdź godziny|Review hours|Перевірити години':!masked&&!model.count&&!p?'Zaplanuj pracę|Plan work|Запланувати роботу':'Otwórz grafik|Open schedule|Відкрити планер')+' ›',e=>{
  e.stopPropagation();guard(()=>{
   if(x?.kind==='review'){const current=plannerModel658().suggestion;if(current?.kind==='review'&&current.plan===p&&current.index===x.index){openEdit(undefined,{rev:state.rev,index:x.index,plan:p});return}refreshPlanner658();return}
   if(p&&x.kind!=='review'){selected=p.day;render();plan();return}
   if(!model.count)edit263(-1);else plan()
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
 const shift=on('plan')&&(collect||!plannerVisible)?P.smartShift654(w,state.rows,state.look.marks32,today,minute,{review:enabled('review'),shift:enabled('shift'),tomorrow:enabled('tomorrow'),all:collect}):{nextMinute:1440};
 let suggestions=collect?(shift.suggestions||[]):shift.suggestion?[shift.suggestion]:[];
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
 const popup=unified?Automation135.popup(suggestions,typeof smartPersonal117==='function'?smartPersonal117()?.noticeMode:'all',plannerVisible):(all?(plannerVisible?suggestions.filter(x=>!x.plan):suggestions):suggestions);
 return {today,minute,nextMinute,suggestion:suggestions[0],suggestions,popup,workflow:unified?Automation135.workflow(suggestions):null};
}
function backupReady199(){
 if(typeof window==='undefined')return toolsReady;
 const e=window.E2EE182;
 return toolsReady&&!window.Temp8?.enabled&&!e?.pending&&!e?.running&&!e?.locked&&!conflictRow&&!!window.SmartNews196?.canOpen?.()
}
const smartSignature654=m=>m?.suggestion?JSON.stringify([smartStorage654(),m.today,m.suggestion]):'';
const smartCopy116=x=>({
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
function noticeChange127(x,today,status,scope,until){if(typeof SmartNotice127==='undefined'||scope!==smartScope116()||masked||smartBlocked116())return;const now=Date.now();noticeSave127(SmartNotice127.remember(noticeRows127(now),x,today,status,now,until));const id=smartEvent116(x,today);smartMemory116=smartLog116().filter(r=>r.id!==id);try{localStorage.setItem(smartScope116(),JSON.stringify(smartMemory116))}catch{}smartKey654='';smartViewSig116='';smartHideBanner116(true);refreshSmart654()}
function noticeRestore127(id,scope){if(scope!==smartScope116()||masked||smartBlocked116())return;noticeSave127(noticeRows127().filter(r=>r.id!==id));smartKey654='';smartViewSig116='';refreshSmart654()}
function noticeHistory127(){if(typeof SmartNotice127==='undefined')return;const scope=smartScope116(),rows=noticeRows127();if(!rows.length)return;group('Pominięte sprawy|Hidden items|Приховані справи');for(const r of rows){const line=el('div','smartHistory116 noticeHistory127'),copy=smartCopy116(r);line.append(el('b','',copy?T(copy[0]):r.kind),el('small','',(r.focus?dateLabel(r.focus)+' · ':'')+T(r.status==='ignore'?'Pominięto|Ignored|Пропущено':'Odłożono do|Snoozed until|Відкладено до')+(r.status==='snooze'?' '+new Date(r.until).toLocaleString():'')),btn(T('Przywróć|Restore|Відновити'),()=>noticeRestore127(r.id,scope)));body.append(line)}}
function eraseSmart116(scope){
 const e=window.Smart117;if(e&&!e.erase(localStorage,scope))return false;if(smartPersonalScope117.startsWith(scope+':smart117:')){smartPersonalScope117='';smartPrefs117=null;smartClearChat117()}
 try{for(let i=localStorage.length-1;i>=0;i--){const k=localStorage.key(i);if(k?.startsWith(scope+':smart116:')||k?.startsWith(scope+':scan126:')||k?.startsWith(scope+':smart127:'))localStorage.removeItem(k)}if(smartLocal116.startsWith(scope+':smart116:')){smartLocal116='';smartMemory116=[]}if(noticeLocal127.startsWith(scope+':smart127:')){noticeLocal127='';noticeMemory127=[]}return true}catch{return false}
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
 if(!choice){refreshSmart654();return}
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
 const dismiss=btn('×',()=>{smartRemember116(x,today,'dismissed');smartHideBanner116()},'smartDismiss654');
 dismiss.setAttribute('aria-label',T('Ukryj to powiadomienie|Dismiss this notification|Приховати це сповіщення'));
 smart654.append(icon,smartContent116(x,today),dismiss);smartRemember116(x,today,'shown');
 smart654.hidden=false;smartHide116=setTimeout(()=>smartHideBanner116(),8500);
 smart654.onfocusin=()=>clearTimeout(smartHide116);smart654.onfocusout=e=>{if(!smart654.contains(e.relatedTarget)){clearTimeout(smartHide116);smartHide116=setTimeout(()=>smartHideBanner116(),8500)}};
 // A vertical swipe on the banner closes it; controls still receive normal taps.
 let y=null;smart654.ontouchstart=e=>{y=e.touches.length===1?e.touches[0].clientY:null};
 smart654.ontouchend=e=>{if(y!==null&&e.changedTouches[0]&&e.changedTouches[0].clientY-y<-35){smartRemember116(x,today,'dismissed');smartHideBanner116()}y=null};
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
 const list=node.closest('.smartChat117');
 if(list){list.scrollTop=list.scrollHeight;return}
 const delta=node.getBoundingClientRect().bottom-body.getBoundingClientRect().bottom+12;
 if(force||delta>0)body.scrollTop+=delta
}
function smartAnswerEnd118(a,m){
 if(card270(a,m)||m.intent?.id==='hoursValue'&&m.rev===state.rev&&!m.choices?.length)return;
 if(m.item222&&m.rev===state.rev){
  const scope=smartScope117();
  a.append(btn(m.item222.label+' ›',()=>{
   if(scope!==smartScope117()||masked||smartBlocked116()||m.rev!==state.rev)return;
   const model=smartModel654(new Date(),{all:true});
   const item=model?.suggestions?.find(x=>smartEvent116(x,model.today)===m.item222.id);
   if(item)smartAction116(item,model.today);
   else smartAsk117(T('Co wymaga uwagi?|What needs attention?|Що потребує уваги?'),{type:'fact',id:'agendaValue',topic:'smart'})
  },undefined,'smartLink117'))
 }
 if(m.draft209)showAction209(a,m);
 if(m.batch224)showBatch224(a,m);
 if(m.advice227||m.proposal227)showAdvisor227(a,m);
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
  z=summary(k);c.partial270=!!(z.payrollIncomplete167||z.absence172?.review||z.l4?.pending||z.l4?.blocked||z.vacation?.pending||z.vacation?.blocked);c.pay=money(z.net);c.tips=money(z.tips);c.total=money(z.net+z.tips);c.hours=duration(z.minutes);c.days=z.days.size;c.paid=money(z.paid);c.balance=money(z.balance);c.estimated=z.estimated;c.leaveMarked=z.vacation119||0;
 }
 if(['forecastValue','scenario','goalValue','planValue'].includes(id)){
  const pl=M()===k?monthPlan():P.planMonth(w,k);c.planHours=duration(pl.minutes);
  const pred=on('plan')&&pl.plans.length?(M()===k?forecast():P.forecast(w,state.rows,state.look.driver15,k,state.look.marks32,state.look.l4105,today,now.getHours()*60+now.getMinutes())):null;
  if(pred){c.forecast=money(pred.net)+(pred.review235?' · '+warning235(pred):'')+(pred.estimated?T(' (szacunek)| (estimate)| (оцінка)'):'');c.forecastNet=pred.net}
  const incomplete=['goalValue','scenario'].includes(id)&&((typeof Finance132!=='undefined'&&financeMonth132(k,today).incomplete)||!!(pred?.review235||z?.l4?.pending||z?.l4?.blocked||z?.vacation?.pending||z?.vacation?.blocked||pred?.l4?.pending||pred?.l4?.blocked||pred?.vacation?.pending||pred?.vacation?.blocked));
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
 if(id==='nextShift'&&typeof WorkCentre130!=='undefined'){const n=centreModel130(k,now).next;if(n){c.nextDay222=n.day;if(n.b!=null)c.span270=duration(planned233(n))}if(n)c.next=dateLabel(n.day)+' · '+clock(n.a)+(n.b===null?' → ?':'–'+clock(n.b)+(n.b<n.a?' (+1)':''))}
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
 if(id==='rateValue'){const d=k===today.slice(0,7)?today:k+'-01',t=P.term(w,d);c.rate=t?money(t.rate)+' · '+(modes[t.mode]||'')+' · '+(t.gross?'brutto':'netto'):state.rate?money(state.rate)+' / h · netto':T('Brak stawki|No rate|Немає ставки')}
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
  const pasted=(ev.clipboardData||ev.dataTransfer)?.getData('text')||'';
  if(window.Lumi125?.secret199?.(pasted)){ev.preventDefault();reject();return}
  // Prevent a pasted instruction from being silently cut at input.maxLength.
  const replaced=name==='drop'?0:Math.max(0,(field.selectionEnd??0)-(field.selectionStart??0)),length=field.value.length-replaced+pasted.length;
  if(field.maxLength>=0&&length>field.maxLength){
   ev.preventDefault();field.setCustomValidity(T('Wklej krótszy tekst. Nic nie zostało ucięte ani wysłane.|Paste shorter text. Nothing was truncated or sent.|Вставте коротший текст. Нічого не обрізано й не надіслано.'));field.reportValidity();field.setCustomValidity('')
  }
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
// English hour expressions must have a consistent, explicit clock system.
function englishClock231(value){
 const m=String(value).trim().match(/^(\d{1,2})(?::(\d{2}))?\s*(am|pm)?$/);
 if(!m)return null;
 let h=Number(m[1]),min=Number(m[2]||0);
 if(min>59)return null;
 if(m[3]){if(h<1||h>12)return null;h=h%12+(m[3]==='pm'?12:0)}
 else if(h>23)return null;
 return {minutes:h*60+min,mode:m[3]?'12':'24',explicit:!!m[3]||!!m[2]||h===0||h>12,anchor24:!m[3]&&(h===0||h>12)}
}
function parseAction209(q){
 if(String(q).includes('?'))return null;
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
 const english=/^(?:set|add|log|plan)$/.test(m[1])||/\bfrom\b/.test(text)||/\bto\b/.test(text)&&/\b(?:am|pm)\b/.test(text);
 const x=english?englishClock231(m[3]):null,y=english?englishClock231(m[4]):null;
 const clockAmbiguous231=english&&(!x||!y||x.mode!==y.mode||!(x.explicit&&y.explicit||x.anchor24||y.anchor24)||x.minutes===y.minutes);
 return {type:'hours',day:d.length>1?null:dateOf(d[0]),a:english?(clockAmbiguous231?-1:x.minutes):time209(m[3]),b:english?(clockAmbiguous231?-1:y.minutes):time209(m[4]),plan:['zaplanuj','plan','заплануй'].includes(m[1]),amount,extra:!!tip,...(tip&&/(?:^| )(?:dodaj|dolicz|add|додай) /.test(tip[0])?{increment284:true}:{}),...(clockAmbiguous231?{clockAmbiguous231:true}:{})}
}
function draft209(c){
 if(c.clockAmbiguous231)return {text:T('Podaj jednoznaczne godziny, np. 09:00–17:00 lub 9 AM–5 PM. Nic nie zapisano.|Specify unambiguous times, e.g. 09:00–17:00 or 9 AM–5 PM. Nothing saved.|Вкажіть однозначний час, наприклад 09:00–17:00. Нічого не збережено.')};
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
 // Hours describe the whole shift. Only explicit additions increment existing tips.
 const previousTip=old?.tip||0,increment=c.type==='tips'||c.increment284;
 const tip=increment?previousTip+(c.amount||0):c.extra||c.replaceTip284?c.amount:previousTip;
 if(!integer(a,1439)||!integer(b,1439)||a===b||!integer(tip,9999999)||((c.extra||c.type==='tips')&&(!c.amount||plan)))return {text:invalid};
 const [start,end]=range({day:d,a,b});
 const overlap=r=>{if(r===old)return false;const [l,h]=range(r);return l<end&&h>start};
 if(state.look.marks32?.[d]||(b<a&&b>0&&state.look.marks32?.[move(d,1)])||state.rows.some(overlap)||w.plans.some(r=>(old?.id===undefined||r.actual651!==old.id)&&overlap(r)))return {text:conflict};
 lines.push((plan?T('Grafik|Plan|Графік'):T('Praca|Work|Робота'))+' · '+clock(a)+' – '+clock(b)+(b<a?' (+1)':'')+' · '+duration(typeof planned233==="function"?planned233({day:d,a,b}):(b-a+1440)%1440));
 if(old)lines.push(T('Edycja wpisu|Editing|Редагування')+' '+clock(old.a)+' – '+clock(old.b));
 if(!plan&&(tip||previousTip))lines.push(T('Napiwki łącznie|Total tips|Усього чайових')+' · '+(old&&tip!==previousTip?money(previousTip)+' → ':'')+money(tip));
 if(!plan&&old&&c.type==='hours'&&!increment&&old.a===a&&old.b===b&&tip===previousTip){
  return {text:lines.join('\n')+'\n'+T('Taki wpis już istnieje. Nic nie zmieniono.|This shift is already saved. No changes made.|Таку зміну вже збережено. Без змін.')}
 }
 return emit(plan?'plan':'edit',{a,b,tip,id:old?.id,index:w.plans.indexOf(old)})
}
function showAction209(a,m){
 if(smartChat117.at(-1)!==m)return;
 const x=m.draft209;
 const stale=()=>state.rev!==m.rev||smartScope117()!==x.scope||day()!==x.today||smartChat117.at(-1)!==m||!m.draft209;
 if(stale())return;
 const box=el('div','draft209');
 const direct=x.method==='edit'&&x.id===undefined;
 const review=btn(direct?T('Popraw|Edit|Змінити'):T('Sprawdź i zapisz|Review & save|Перевірити й зберегти'),event=>{
  if(!a.isConnected||!dlg.open||!dlg.classList.contains('smartCentre116')||dlg.classList.contains('lumiClosing125')||masked||smartBlocked116())return;
  let current=null;
  if(!stale()&&m.command223){try{current=draft209(m.command223).draft}catch{}}
  if(stale()||!sameDraft224(x,current)||x.pay!==current.pay){m.draft209=null;box.textContent=T('Dane się zmieniły. Powtórz polecenie.|Data changed. Repeat your request.|Дані змінилися. Повторіть запит.');return}
  m.draft209=null;box.remove();smartInput117='';
  const put=(id,v)=>{const f=$(id);f.value=v;window.DateRoll667?.refresh(f);f.dispatchEvent(new Event('input',{bubbles:true}))};
  const back=()=>openSmartCentre116('chat');
  if(x.method==='plan'){
   rev=state.rev;planEdit(x.index,back,x.day);put('p30a',clock(x.a));put('p30b',clock(x.b));return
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
  const original=old?{...old}:null;
  const after=()=>{
   undo209=null;
   if(x.method==='undo'||state.rev!==m.rev+1||masked||smartScope117()!==x.scope)return;
   const candidates=state.rows.filter(now=>now.day===x.day&&now.a===x.a&&now.b===x.b&&now.tip===x.tip&&!now.only50&&(!original||now.id===original.id));
   if(candidates.length!==1)return;
   const now=candidates[0];
   undo209={scope:x.scope,rev:state.rev,now:{...now},old:original}
  };
  const quick=direct&&event?.currentTarget===commit;
  openEdit(old,{rev:m.rev,after:()=>{
   after();if(!quick||state.rev!==m.rev+1||masked||smartScope117()!==x.scope)return;
   m.answer=T('Zapisano zmianę.|Shift saved.|Зміну збережено.')+' '+dateLabel(x.day)+' · '+clock(x.a)+'–'+clock(x.b);m.rev=state.rev;
   if(!document.querySelector('dialog[open]')&&!smartBlocked116())openSmartCentre116('chat')
  }});
  if(!old){window.Delivery50?.openTime({});put('date',x.day);setRate()}
  put('start',clock(x.a));put('end',clock(x.b));$('tip').value=String(x.tip/100);preview();
  if(quick&&$('edit').open&&$('date').value===x.day&&$('start').value===clock(x.a)&&$('end').value===clock(x.b)&&($('rate').disabled||Number($('rate').value)>0)&&!state.look.driver15?.on&&!work().delivery50?.on&&$('form').checkValidity())$('form').requestSubmit()
 },undefined,'primary');
 const cancel=btn(T('Anuluj|Cancel|Скасувати'),()=>{m.draft209=null;box.textContent=T('Anulowano.|Cancelled.|Скасовано.')});
 const commit=btn(T('Zapisz|Save|Зберегти'),review.onclick,undefined,'primary');
 if(direct){
  a.replaceChildren(el('span','',T('Zapisać tę zmianę?|Save this shift?|Зберегти цю зміну?')),el('b','date270',new Intl.DateTimeFormat(smartLang117(),{day:'numeric',month:'long'}).format(new Date(x.day+'T12:00:00'))+' · '+clock(x.a)+'–'+clock(x.b)+(x.b<x.a?' (+1)':'')),el('span','',duration(planned233(x))+' · '+T('Napiwki|Tips|Чайові')+' '+money(x.tip)));
  review.className='';box.append(review,commit)
 }else box.append(review,cancel);
 a.append(box)
}
// Lumi 223: contextual edits only change an unconfirmed proposal. Never save from chat.
function action223(q,last,enabled,scope,today,rev){
 if(String(q).includes('?'))return null;
 const text=String(q).trim().toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,c=>c==='\u0306'||c==='\u0308'?c:'').normalize('NFC').replace(/[.!?]+$/,'').replace(/\s+/g,' ');
 const pending=last?.pending223;
 if(enabled&&last?.rev===rev&&pending?.scope===scope&&pending.today===today){
  const end=text.match(/^(?:do |do godziny |skonczylem o |skonczylam o )(.+)$/);
  if(end){
   const b=time209(end[1]);
   if(b>=0&&b!==pending.command.a)return {command:{...pending.command,b},completed:true};
   return {pending:pending.command,error:'end'};
  }
 }
 // An explicit one-shift report is equivalent to an existing draft command.
 const report=text.match(/^(?:(?:lumi|hej|prosze) )*(dzis|dzisiaj|wczoraj|przedwczoraj|jutro|pojutrze|20\d\d-\d\d-\d\d) (pracowalem|pracowalam|bylem w pracy|bylam w pracy|pracuje|bede pracowac|bede pracowal|bede pracowala) od (.+)$/);
 if(report){
  const c=parseAction209((/^(jutro|pojutrze)$/.test(report[1])||/^bede/.test(report[2])?'zaplanuj ':'wpisz ')+report[1]+' od '+report[3]);
  // Explicitly reject inconsistent tense, and avoid reinterpreting a question as a command.
  if(!q.includes('?')&&c?.type==='hours'&&c.day&&c.a>=0&&c.b>=0&&!(c.day>today&&/^(pracowal|bylem|bylam)/.test(report[2]))&&!(c.day<today&&/^bede/.test(report[2])))return {command:c};
  const start=time209(report[3]);
  if(!q.includes('?')&&start>=0){
   const plan=/^(jutro|pojutrze)$/.test(report[1])||/^bede/.test(report[2]);
   const partial=parseAction209((plan?'zaplanuj ':'wpisz ')+report[1]+' od '+report[3]+' do 0');
   if(partial?.day&&!(partial.day>today&&/^(pracowal|bylem|bylam)/.test(report[2]))&&!(partial.day<today&&/^bede/.test(report[2])))return enabled?{pending:partial,error:'end'}:{error:'missing'};
  }
  return null;
 }
 const prefix=/^(?:a )?(?:jednak|nie jednak|poprawka|wlasciwie|mialo byc|mialam byc|chodzi mi|chodzilo mi)\b/;
 if(!prefix.test(text)&&!/^nie (?:od|do|o) /.test(text))return null;
 const bare=text.replace(prefix,'').trim();
 // Only time corrections. Other corrections (e.g. dates in read-only questions) fall through.
 const m=bare.match(/^(od|do|o) (.+?)(?:,? (?:a )?nie (?:od |do |o )?(.+))?$/);
 const contrary=text.match(/^nie (od|do|o) (.+?),? (?:tylko|lecz) (?:od |do |o )?(.+)$/);
 if(!m&&!contrary)return null;
 if(!/^(?:\d|godzin|zero|jed|dwa|dru|trz|czte|pi[ae]|sze|szo|sie|osi|dzi)/.test((contrary?contrary[3]:m[2])))return null;
 const field=(contrary||m)[1],next=time209(contrary?contrary[3]:m[2]),oldText=contrary?contrary[2]:m[3];
 const d=last?.draft209,c=last?.command223;
 if(!enabled||last?.rev!==rev||d?.scope!==scope||d?.today!==today||!c||c.type!=='hours'||!['edit','plan'].includes(d.method))return {error:'missing'};
 // A bare "o 23" is ambiguous unless the old time uniquely identifies an endpoint.
 const old=oldText===undefined?null:time209(oldText);
 const key=field==='od'?'a':field==='do'?'b':old===d.a&&old!==d.b?'a':old===d.b&&old!==d.a?'b':null;
 if(!key||next<0||oldText!==undefined&&old!==d[key]||next===d[key==='a'?'b':'a'])return {error:'clock'};
 return {command:{...c,a:d.a,b:d.b,[key]:next},corrected:true};
}
// Lumi 224: parse a bounded list of explicit commands. Preview all or none.
const normalize224=q=>String(q).toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,c=>c==='\u0306'||c==='\u0308'?c:'').normalize('NFC').trim();
function batchParse224(q,{today,scope,rev}){
 const verb='(?:ustaw|dodaj|dolicz|wpisz|zapisz|zaplanuj|przesun|oznacz|skopiuj|cofnij|zmien|usun|mialem|mialam|dostalem|dostalam|zebralem|zebralam|set|add|log|plan|move|додай|запиши|заплануй)';
 const dayWord='(?:dzis(?:iaj)?|wczoraj|przedwczoraj|jutro|pojutrze|20\\d\\d-\\d\\d-\\d\\d)';
 const report=dayWord+' (?:pracowalem|pracowalam|bylem w pracy|bylam w pracy|pracuje|bede pracowac|bede pracowal|bede pracowala|mialem|mialam|dostalem|dostalam)';
 const sep=new RegExp('(?:[;\\n]+|(?:,\\s*|\\s+(?:i|oraz|a potem|potem|a|and|і)\\s+)(?=(?:'+verb+'|'+report+')\\b))','i');
 const parts=normalize224(q).replace(/[.!]+$/,'').split(sep).map(x=>x.trim());
 if(parts.length<2)return null;
 // A semicolon inside an ordinary question must not turn it into a write request.
 if(!parts.some(x=>new RegExp('^(?:'+verb+'|'+report+')\\b','i').test(x)))return null;
 if(parts.length>5||parts.some(x=>!x)||String(q).includes('?'))return {error:'format'};
 const commands=[];
 for(const text of parts){
  const before=commands.at(-1);
  // A natural tip statement inherits only the date of the immediately preceding shift.
  const tip=text.match(new RegExp('^(?:('+dayWord+') )?(?:mialem|mialam|dostalem|dostalam|zebralem|zebralam) (\\d{1,5}(?:[.,]\\d{1,2})?) (?:zl |zlotych |pln )?(?:napiwk(?:ow|i|u)|tipow|tipy)$'));
  let c;
  const dateOf=v=>v===undefined?before?.day:/^20\d\d-\d\d-\d\d$/.test(v)?validDate(v)?v:null:move(today,({dzis:0,dzisiaj:0,wczoraj:-1,przedwczoraj:-2,jutro:1,pojutrze:2})[v]);
  if(tip)c={type:'tips',day:dateOf(tip[1]),amount:Math.round(Number(tip[2].replace(',','.'))*100)};
  else c=action223(text,null,false,scope,today,rev)?.command||parseAction209(text);
  // An undated imperative tip explicitly following a shift is attached to that day.
  if(c?.type==='tips'&&!tip&&before?.type==='hours'&&/^(?:dodaj|dolicz|add|додай) \d/.test(text))c={...c,day:before.day};
  if(!c||!['hours','tips','move'].includes(c.type)||!c.day||!validDate(c.day))return {error:'unsupported'};
  if(c.type==='tips'&&before?.type==='hours'&&c.day===before.day){
   if(before.plan||before.day>today||before.extra||before.amount||!integer(c.amount,9999999)||!c.amount)return {error:'duplicate'};
   commands[commands.length-1]={...before,amount:c.amount,extra:true,increment284:!tip};continue
  }
  if(commands.some(v=>v.day===c.day))return {error:'duplicate'};
  commands.push(c)
 }
 return {commands};
}
function batchPrepare224(commands){
 const entries=commands.map(command=>({command,...draft209(command),status:'pending'}));
 if(entries.some(x=>!x.draft))return {error:'invalid',entries};
 // Pairwise cross-midnight collisions (including a planned and a logged shift).
 const ranges=entries.map(x=>range(x.draft));
 if(ranges.some(([a,b],i)=>ranges.some(([c,d],j)=>j<i&&a<d&&c<b)))return {error:'overlap',entries};
 return {entries};
}
function batchError224(error){
 return T(({format:'Podaj od 2 do 5 pełnych poleceń, oddzielonych średnikiem. Nic nie zapisano.|Use 2 to 5 complete commands separated by semicolons. Nothing saved.|Вкажіть 2–5 повних команд через крапку з комою. Нічого не збережено.',
 unsupported:'Nie rozpoznałam całej wiadomości. W tej wersji łączę godziny, grafik, przesunięcie zmiany i napiwki. Podaj pełne polecenia. Nic nie zapisano.|I could not understand the entire message. This version combines hours, plans, moving a shift and tips. Nothing saved.|Не вдалося зрозуміти все повідомлення. Підтримуються години, графік, перенесення зміни й чайові. Нічого не збережено.',
 duplicate:'Na jeden dzień przypada więcej niż jeden wpis lub niejednoznaczne napiwki. Podaj jedną zmianę i jedną kwotę na dzień. Nic nie zapisano.|Use one shift and one tip amount per day. Nothing saved.|Вкажіть одну зміну й одну суму чайових на день. Нічого не збережено.',
 overlap:'Proponowane zmiany nakładają się. Popraw godziny, również po północy. Nic nie zapisano.|Proposed shifts overlap. Correct the times, including overnight shifts. Nothing saved.|Запропоновані зміни перетинаються. Виправте години. Нічого не збережено.',
 invalid:'Nie mogę przygotować całego zestawu. Sprawdź poniższe pozycje. Nic nie zapisano.|I cannot prepare the whole set. Review the items below. Nothing saved.|Не вдалося підготувати весь набір. Перевірте позиції. Нічого не збережено.',
 stale:'Dane lub kontekst się zmieniły. Napisz nowe polecenie dla niezapisanych pozycji.|Data or context changed. Write a new request for unsaved items.|Дані або контекст змінилися. Напишіть новий запит для незбережених позицій.',
 correction:'Wskaż pozycję i godzinę, np. „Popraw pozycję 2 do 18:30”, lub podaj jej datę. Nic nie zapisano.|Specify an item and time, e.g. “Popraw pozycję 2 do 18:30”. Nothing saved.|Вкажіть позицію та час. Нічого не збережено.'})[error]||'Nie udało się przygotować zestawu.|Could not prepare the set.|Не вдалося підготувати набір.')
}
function batchText224(entries,error){
 const details=entries?.map((x,i)=>(i+1)+'. '+x.text).join('\n\n')||'';
 return (error?batchError224(error):T('Przygotowałam podgląd. Każdą pozycję sprawdzisz i zapiszesz oddzielnie. Nic jeszcze nie zapisano.|I prepared a preview. Review and save each item separately. Nothing saved yet.|Я підготувала чернетку. Перевірте й збережіть кожну позицію окремо.'))+(details?'\n\n'+details:'')
}
function batchCorrect224(q,batch,{today,scope,rev,enabled}){
 if(!batch||String(q).includes('?'))return null;
 const n=normalize224(q).replace(/[.!?]+$/,'').trim();
 let m=n.match(/^(?:popraw|zmien|jednak|poprawka) (?:(?:pozycje |pozycja |nr )?(\d)) (od|do|napiwki na) (.+)$/)||
  n.match(/^(?:popraw|zmien|jednak|poprawka) (dzis|dzisiaj|wczoraj|przedwczoraj|jutro|pojutrze|20\d\d-\d\d-\d\d) (od|do|napiwki na) (.+)$/);
 if(!m&&batch.commands.length===1){const single=n.match(/^(?:jednak|poprawka|popraw|zmien) (od|do|napiwki na) (.+)$/);if(single)m=[single[0],'1',single[1],single[2]]}
 if(!m)return /^(?:jednak|poprawka|popraw|zmien) (?:od|do|o|napiwki na) /.test(n)?{error:'correction',keep:true}:null;
 if(!enabled||batch.scope!==scope||batch.today!==today||batch.rev!==rev||batch.stale||batch.entries.some(x=>x.status!=='pending'))return {error:'stale'};
 const d=/^\d$/.test(m[1])?null:/^20\d\d-/.test(m[1])?m[1]:move(today,({dzis:0,dzisiaj:0,wczoraj:-1,przedwczoraj:-2,jutro:1,pojutrze:2})[m[1]]);
 const i=d?batch.commands.findIndex(c=>c.day===d):Number(m[1])-1,c=batch.commands[i];
 if(!c||c.type!=='hours')return {error:'correction',keep:true};
 let patch;
 if(m[2]==='napiwki na'){
  const amount=m[3].match(/^(\d{1,5}(?:[.,]\d{1,2})?)(?: zl| zlotych| pln)?$/);
  if(!amount||c.plan||c.day>today)return {error:'correction',keep:true};
  const v=Math.round(Number(amount[1].replace(',','.'))*100);patch={amount:v,extra:v>0,replaceTip284:true,increment284:false};
 }else {const v=time209(m[3]);if(v<0)return {error:'correction',keep:true};patch={[m[2]==='od'?'a':'b']:v}}
 return {commands:batch.commands.map((x,j)=>j===i?{...x,...patch}:x),corrected:true};
}
function smartMulti224(q){
 const p=smartPersonal117(),last=smartChat117.at(-1),scope=smartScope117(),today=day(),rev=state.rev;
 const result=batchCorrect224(q,last?.batch224,{today,scope,rev,enabled:p?.context===true})||batchParse224(q,{today,scope,rev});
 if(!result)return false;
 const prepared=result.commands?batchPrepare224(result.commands):null,error=result.error||prepared?.error;
 // A failed correction keeps the valid previous proposal available, never saves it.
 const keep=(result.keep||result.corrected&&error)&&last?.batch224&&!last.batch224.stale&&last.batch224.rev===rev&&last.batch224.scope===scope&&last.batch224.today===today&&last.batch224.entries.every(x=>x.status==='pending');
 const b=!error?{scope,today,rev,commands:result.commands,entries:prepared.entries,stale:false}:keep?last.batch224:null;
 if(last?.batch224&&b)last.batch224=null;
 smartStopTyping118();
 smartChat117.push({question:q,answer:batchText224(prepared?.entries,error)+(keep?'\n\n'+T('Zachowałam poprzedni podgląd:|I kept the previous preview:|Попередню чернетку збережено:')+'\n'+batchText224(b.entries):''),
  batch224:b,intent:{type:'command',topic:'app'},rev});
 smartChat117=smartChat117.slice(-16);smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();return true
}
function batchFresh224(m){
 const b=m.batch224;
 return b&&!b.stale&&b.scope===smartScope117()&&b.today===day()&&b.rev===state.rev&&m===smartChat117.at(-1)&&!masked&&!smartBlocked116();
}
function sameDraft224(a,b){return !!a&&!!b&&['method','scope','today','day','a','b','tip','id','index'].every(k=>a[k]===b[k])}
function batchAfter224(m,entry,x,startRev){
 const b=m.batch224;if(!b||m!==smartChat117.at(-1)||b.scope!==smartScope117()||masked)return;
 const same=x.method==='plan'?work().plans.some(p=>p.day===x.day&&p.a===x.a&&p.b===x.b):
  state.rows.some(p=>!p.only50&&p.day===x.day&&p.a===x.a&&p.b===x.b&&p.tip===x.tip&&(x.id===undefined||p.id===x.id));
 if(state.rev!==startRev+1||!same){entry.status='changed';b.stale=true}
 else{
  entry.status='saved';b.rev=m.rev=state.rev;
  // The next preview must still be identical, including the identity/index of the plan.
  for(const item of b.entries.filter(y=>y.status!=='saved')){
   const current=draft209(item.command).draft;
   if(!sameDraft224(item.draft,current)){b.stale=true;break}
  }
 }
 const saved=b.entries.filter(y=>y.status==='saved').length;
 m.answer=T('Zapisane pozycje|Saved items|Збережені позиції')+': '+saved+'/'+b.entries.length+'.'+(b.stale?'\n'+batchError224('stale'):'')+'\n\n'+b.entries.map((y,i)=>(i+1)+'. '+(y.status==='saved'?T('Zapisano|Saved|Збережено'):y.status==='changed'?T('Zmieniono w formularzu — sprawdź zapis|Changed in editor — check the record|Змінено у формі — перевірте запис'):T('Podgląd|Preview|Чернетка'))+'\n'+y.text).join('\n\n');
 undo209=null;smartChatSerial117++;smartViewSig116='';
 if(!smartBlocked116())openSmartCentre116('chat')
}
function openBatchItem224(m,entry,a){
 if(!a.isConnected||!dlg.open||!dlg.classList.contains('smartCentre116')||!batchFresh224(m)||entry.status==='saved')return;
 const b=m.batch224,now=draft209(entry.command).draft;
 if(!sameDraft224(entry.draft,now)){b.stale=true;smartChatSerial117++;smartViewSig116='';drawSmartCentre116();return}
 const x=now,startRev=state.rev;
 entry.status='opened';smartInput117='';undo209=null;smartChatSerial117++;
 const put=(id,v)=>{const f=$(id);f.value=v;window.DateRoll667?.refresh(f);f.dispatchEvent(new Event('input',{bubbles:true}))};
 const back=()=>openSmartCentre116('chat'),after=()=>batchAfter224(m,entry,x,startRev);
 if(x.method==='plan'){
  // Refresh the work dialog revision before switching into its native editor.
  rev=state.rev;planEdit(x.index,back,x.day,after);put('p30a',clock(x.a));put('p30b',clock(x.b));return
 }
 const old=x.id===undefined?undefined:state.rows.find(r=>r.id===x.id);
 if(x.id!==undefined&&!old){b.stale=true;return}
 dlg.close();openEdit(old,{rev:startRev,after});
 if($('many60'))$('many60').hidden=true;
 if(!old){window.Delivery50?.openTime({});put('date',x.day);setRate()}
 put('start',clock(x.a));put('end',clock(x.b));$('tip').value=String(x.tip/100);preview()
}
function showBatch224(a,m){
 const b=m.batch224;if(!b||m!==smartChat117.at(-1))return;
 const box=el('div','draft209 batch224');
 if(!batchFresh224(m)){box.append(el('small','',batchError224('stale')));a.append(box);return}
 b.entries.forEach((entry,i)=>{
  const label=(i+1)+'. '+dateLabel(entry.draft.day)+' · '+(entry.status==='saved'?T('Zapisano|Saved|Збережено'):entry.status==='opened'?T('Sprawdź ponownie|Review again|Перевірити ще раз'):T('Sprawdź i zapisz|Review & save|Перевірити й зберегти'));
  const button=btn(label,()=>openBatchItem224(m,entry,a),undefined,entry.status==='saved'?'soft30':'primary');button.disabled=entry.status==='saved';box.append(button)
 });
 if(b.entries.some(x=>x.status!=='saved'))box.append(btn(T('Anuluj niezapisane|Cancel unsaved|Скасувати незбережені'),()=>{m.batch224=null;box.textContent=T('Pozostałe pozycje anulowano.|Remaining items cancelled.|Решту позицій скасовано.')},undefined,'soft30'));
 else box.append(el('small','',T('Wszystkie pozycje zapisano w formularzach.|All items saved in the editors.|Усі позиції збережено у формах.')));
 a.append(box)
}
function smartActions209(q,display=q){
 const pref=smartPersonal117(),last=smartChat117.at(-1),scope=smartScope117();
 const natural=action223(q,last,pref?.context===true,scope,day(),state.rev);
 const c=natural?.command||(!natural&&parseAction209(q));
 if(!c&&!natural?.error)return false;
 const r=c?draft209(c):{text:natural.error==='end'?T('O której kończy się zmiana? Napisz np. „do 22:30”. Nic nie zapisano.|When does the shift end? Enter e.g. “do 22:30”. Nothing saved.|Коли закінчується зміна? Вкажіть, наприклад, «do 22:30». Нічого не збережено.'):natural.error==='missing'?T('Nie mam aktywnego podglądu godzin do poprawienia. Podaj dzień oraz godziny od–do.|I have no active shift draft to correct. Give a date and both times.|Немає активної чернетки зміни. Вкажіть дату, початок і кінець.'):T('Doprecyzuj, czy chodzi o początek (od), czy koniec (do) zmiany. Nic nie zapisano.|Specify the start or end time. Nothing saved.|Уточніть початок або кінець зміни. Нічого не збережено.')};
 // Retire the earlier proposal only when a new valid proposal is prepared.
 if(natural?.corrected&&r.draft){last.draft209=null;r.text=T('Poprawiłam podgląd. Nic nie zapisano.|I updated the draft. Nothing saved.|Чернетку оновлено. Нічого не збережено.')+'\n'+r.text}

 smartStopTyping118();
 smartChat117.push({question:display,answer:r.text,draft209:r.draft,pending223:natural?.pending?{command:natural.pending,scope,today:day()}:undefined,command223:r.draft&&c?c:undefined,period:c?.day?.slice(0,7),intent:{type:'command',topic:'app'},rev:state.rev});
 smartChat117=smartChat117.slice(-16);smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();return true
}
function commandExamples209(quick,ready){
 const group=el('details','examples209');
 group.append(el('summary','',T('Przykłady poleceń|Example commands|Приклади команд')),el('small','',T('Dotknij, aby wstawić tekst. Zapis potwierdzisz w formularzu.|Tap to fill the message. Confirm changes in the form.|Торкніться, щоб вставити текст. Зміни підтверджуються у формі.')));
 for(const text of [
  'Wpisz wczoraj od 11 do 23; dolicz 45 zł napiwków; zaplanuj jutro od 10 do 18|Log yesterday from 11 to 23; add 45 PLN tips; plan tomorrow from 10 to 18|Запиши вчора з 11 до 23; додай 45 злотих чайових; заплануй завтра з 10 до 18',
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

// Day answers always read the active workplace. Raw questions, dates and amounts
// stay in the current chat, which is invalidated on a profile/privacy change.
function dailyReply222(r,pref){
 const answer=(text,more)=>({text,topic:r.topic,...more});
 if(masked||smartBlocked116())return answer(T('Dane są ukryte.|Data is hidden.|Дані приховано.'));
 if(r.kind==='ambiguous')return answer(T('Który dzień sprawdzić? Podaj jedną datę, na przykład 15.01.2027.|Which day should I check? Enter a single date, for example 2027-01-15.|Який день перевірити? Вкажіть одну дату, наприклад 15.01.2027.'));
 if(r.kind==='thanks')return answer(T('Nie ma za co!|You’re welcome!|Будь ласка!'));
 if(r.kind==='hello')return answer(smartGreeting117(pref)+' '+T('Sprawdzamy dzisiejszą zmianę czy zarobki?|Want to check today’s shift or earnings?|Перевіримо сьогоднішню зміну чи заробіток?'));
 const now=new Date(),today=iso(now),d=r.day,k=d.slice(0,7),w=work(),lang=smartLang117(),pl=lang==='pl';
 const short=pref.tone==='short',formal=pref.tone==='formal';
 const when=dt=>dt===today?T('Dziś|Today|Сьогодні'):dt===move(today,1)?T('Jutro|Tomorrow|Завтра'):dt===move(today,-1)?T('Wczoraj|Yesterday|Вчора'):dateLabel(dt);
 const label=when(d),start=offset(d),end=start+1440,at=offset(today)+now.getHours()*60+now.getMinutes();
 if(r.kind==='clockError')return answer(T('Podaj dwie różne godziny od 00:00 do 23:59.|Enter two different times between 00:00 and 23:59.|Вкажіть два різні часи від 00:00 до 23:59.'));
 if(r.kind==='span')return answer(clock(r.start)+'–'+clock(r.end)+' · '+duration((r.end-r.start+1440)%1440)+(r.end<r.start?T(' (przez północ)| (overnight)| (через північ)'):''));
 if(r.kind==='weekEstimate')return answer(T('Nie mam pewnej prognozy za cały tydzień. Zapytaj o zarobki z konkretnej zmiany.|I can estimate one scheduled day at a time.|Можу оцінити одну зміну за раз.'));
 const days=Array.from({length:r.week?7:1},(_,i)=>move(d,i)),months=[...new Set(days.map(day=>day.slice(0,7)))].map(summary);
 const actual=months.flatMap(z=>z.pieces.filter(p=>days.includes(p.d))),sum=(a,f)=>a.reduce((s,p)=>s+f(p),0),done=sum(actual,p=>p.n);
 const marks=P.forecastMarks174(state.look.marks32,state.look.l4105),mark=marks[d],partial=mark===2&&Leave121.partial(w,d);
 const visible=on('plan'),limit=end+(days.length-1)*1440,hit=p=>{const [a,b]=range(p);return a<limit&&b>start};
 if(r.kind==='off'){
  const next=Object.keys(marks).filter(x=>x>=today&&marks[x]===1).sort()[0];
  if(!next)return answer(T('Nie widzę oznaczonego dnia wolnego od dziś. Puste dni w grafiku nie potwierdzają wolnego.|No day off marked from today onward. Blank dates are unconfirmed.|Від сьогодні не бачу позначеного вихідного. Порожні дати не підтверджують вихідний.'));
  const overlaps=p=>p.day===next||p.day===move(next,-1)&&p.b<p.a&&p.b>0;
  const clash=visible&&w.plans.some(overlaps)||state.rows.some(overlaps);
  return answer(when(next)+(clash?T(' · oznaczono wolne, ale widzę też godziny pracy. Sprawdź kalendarz.| · marked off but there are also working hours. Check the calendar.| · позначено вихідний, але є робочі години. Перевірте календар.'):T(' masz oznaczone wolne.| · marked as a day off.| · позначено вихідний.')))
 }
 const raw=visible?w.plans.filter(hit):[],plans=raw.filter(p=>marks[p.day]!==1&&!(p.b<p.a&&p.b>0&&marks[move(p.day,1)]===1))
  .map(p=>Leave121.forecastPlan(w,p,marks)).filter(Boolean).filter(hit).sort((a,b)=>range(a)[0]-range(b)[0]);
 const intervals=plans.map(range),conflict=intervals.some(([a],i)=>i&&a<intervals[i-1][1]);
 const planned=sum(intervals,([a,b])=>Math.min(limit,b)-Math.max(start,a));
 const duration222=n=>n<60?n+' min':n%60?duration(n):n/60+T(' h| h| год');
 const show=(a,b)=>clock(a)+'–'+clock(b);
 const span=p=>p.day<d?show(p.a,p.b)+T(' (start poprzedniego dnia)| (started the previous day)| (початок напередодні)'):
  show(p.a,p.b)+(p.b<p.a?T(' (następnego dnia)| (next day)| (наступного дня)'):'');
 const runs=plans.slice(0,4).map(span).join(', ')+(plans.length>4?' …':'');
 const actualTime=actual.slice(0,4).map(p=>p.r.only50?duration222(p.n):show(p.a,p.b)).join(', ')+(actual.length>4?' …':'');
 const period=(r.week?dateLabel(d)+' – '+dateLabel(days.at(-1)):label)+' · ',noLog=period+T('Nie widzę zapisanych godzin pracy.|No work hours logged.|Немає записаних робочих годин.');
 const overlap=period+T('Zmiany w grafiku nakładają się. Sprawdź godziny w kalendarzu.|Scheduled shifts overlap. Check the times in the calendar.|Зміни збігаються. Перевірте години в календарі.');
 const markName=partial?T('urlop godzinowy|hourly leave|погодинна відпустка')+' '+show(partial.a,partial.b):
  mark===1?T('wolne|day off|вихідний'):mark===2?T('urlop|leave|відпустка'):mark===3?T('L4|sick leave|лікарняний'):mark===4?T('święto|public holiday|свято'):'';
 const marked=markName?period+markName+'.':'';
 const blocked=raw.length>plans.length;
 const pending=visible?SmartScan126.relevant(w,state.rows,marks).filter(p=>p.day===d):[];
 const scan=pending.find(p=>p.kind==='start'&&Number.isInteger(p.a));
 const incomplete=scan?period+T('Na skanie widzę tylko początek zmiany o |The scan only shows a start at |На скані є лише початок о ')+clock(scan.a)+'.':
  period+T('Wpis ze skanu czeka na sprawdzenie.|A scanned entry needs review.|Запис зі скану чекає на перевірку.');
 const clocks=(plannedOnly=false)=>{
  if(conflict)return overlap;
  if(blocked)return (marked||label+'.')+' '+T('Grafik koliduje z oznaczeniem dnia. Sprawdź go przed zmianą.|The schedule conflicts with a day marker. Check it before relying on it.|Графік суперечить позначці дня. Перевірте його.');
  if(!plannedOnly&&done&&(d<today||!plans.length||r.logged)){
   return period+T('Zapisane godziny pracy|Logged hours|Записані години')+' '+actualTime+'.'+(marked?' '+markName+'.':'')
  }
  if(plans.length){
   const details=short||formal||!pl||d<today?period+T('Grafik|Scheduled|За графіком')+' '+runs+'.':
    label+(plans.length===1?' masz zmianę w godz. ':' masz zmiany w godz. ')+runs+'.';
   return details+(markName?' '+T('W kalendarzu oznaczono |Also marked as |У календарі позначено ')+markName+'.':'')
  }
  if(marked)return (pl&&!short&&!formal&&mark!==4&&d>=today?label+' masz '+markName+'.':marked)+(mark===4?T(' Brak potwierdzonej zmiany.| No shift confirmed.| Немає підтвердженої зміни.'):'');
  if(pending.length)return incomplete;
  if(!visible)return T('Grafik jest wyłączony. Włącz go w ustawieniach pracy, żeby sprawdzić zmianę.|Enable the schedule in work settings to check the shift.|Увімкніть графік у налаштуваннях роботи.');
  if(r.kind==='agenda'&&pl&&d===today)return 'W grafiku na dziś nie ma wpisu.';
  return (pl&&!short&&!formal?(d===today?'Na dziś':d===move(today,1)?'Na jutro':'Na '+label.toLocaleLowerCase('pl'))+' nie widzę zmiany w grafiku.':period+T('Brak zmiany w grafiku.|No scheduled shift.|У графіку немає зміни.'))+
   (short||r.kind==='agenda'?'':T(' Nie wiem, czy to dzień wolny.| That doesn’t confirm a day off.| Це не підтверджує вихідний.'))
 };
 if(r.week&&(r.kind==='shift'||r.kind==='hours'&&r.planned)){
  if(blocked||conflict)return answer(blocked?period+T('Sprawdź konflikt grafiku z nieobecnością.|Check a schedule and absence conflict.|Перевірте збіг графіка й відсутності.'):overlap);
  if(!visible||!plans.length)return answer(period+T('Brak dostępnych zmian w grafiku.|No scheduled shifts available.|Немає доступних змін.'));
  return answer(period+T('Według grafiku|Scheduled|За графіком')+' '+duration222(planned)+'.'+(r.kind==='hours'?'':'\n'+plans.slice(0,7).map(p=>p.day.slice(8)+'.'+p.day.slice(5,7)+' · '+span(p)).join('\n')+(plans.length>7?' …':'')))
 }
 const active=intervals.find(([a,b])=>a<=at&&at<b);
 if(r.kind==='agenda'||r.kind==='review'){
  const general=r.kind==='agenda',out=general?[clocks()]:[];
  if(general&&done&&plans.length&&d>=today)out.push(T('Zapisano już |Already logged |Уже записано ')+duration222(done)+'.');
  if(general&&d!==today)return answer(out.join('\n'));
  const model=smartModel654(now,{all:true});
  if(!model||ui3().smart654===false){
   out.push(T('Sprawdzanie spraw Smart jest wyłączone.|Smart reminders are disabled.|Перевірку Smart вимкнено.'));
   return answer(out.join('\n'))
  }
  const lines=new Map();
  // Only surface concrete checks here. Notification rules and the Smart inbox
  // are intentionally unchanged, including snoozed and dismissed reminders.
  for(const x of model.suggestions||[]){
   if(!['review','l4','leave','backup','report'].includes(x.kind)||x.kind==='report'&&!x.issue||x.kind==='leave'&&x.due&&!x.settle)continue;
   const focus=x.plan?.day||x.focus||x.due;
   if(!general&&r.explicit&&focus!==d)continue;
   if(x.issue==='scan126'&&general&&pending.length&&!plans.length&&!done&&focus===d)continue;
   let line=workflowLabel157(x);
   if(x.kind==='review'&&x.plan){
    line=general&&x.plan.day===d&&plans.length===1?T('Potwierdź przepracowane godziny, jeśli zmiana się odbyła.|Confirm the hours if you worked this shift.|Підтвердьте години, якщо зміна відбулася.'):
     when(x.plan.day)+' '+show(x.plan.a,x.plan.b)+' · '+T('sprawdź, czy zapisać godziny z grafiku|check whether to log this shift|перевірте, чи записати цю зміну')
   }else if(x.issue==='centre130'&&focus){
    line=when(focus)+' · '+T('sprawdź godziny z grafiku|check scheduled hours|перевірте години за графіком')
   }
   if(!lines.has(line))lines.set(line,x)
  }
  const items=[...lines],n=short?1:2;
  for(const [text] of items.slice(0,n))out.push((general||items.length>1?'• ':'')+text);
  if(items.length>n)out.push(T('Pozostałe sprawy|Other items|Інші справи')+' · '+(items.length-n));
  if(!items.length){
   if(!general)out.push((r.explicit?period:'')+T('W aktywnych przypomnieniach nie widzę zaległych spraw.|No pending tasks in your active reminders.|В активних нагадуваннях немає невиконаних справ.'));
   else if(!pending.length&&!conflict&&!blocked&&!short)out.push(T('Nie widzę zaległości w aktywnych przypomnieniach.|No pending tasks in your active reminders.|Нічого доповнювати не потрібно.'));
  }
  return answer(out.join('\n'),items.length?{item222:{id:smartEvent116(items[0][1],today),label:T(smartCopy116(items[0][1])[1])}}:{})
 }
 if(r.kind==='shift'||r.kind==='left'){
  if(r.now&&r.kind==='shift'&&!blocked&&!conflict&&active)return answer(T('Według grafiku trwa teraz Twoja zmiana. Koniec o |Your scheduled shift is in progress. It ends at |За графіком зараз триває зміна. Кінець о ')+clock(active[1]%1440)+'.');
  if(r.kind==='left'||r.untilStart){
   if(d!==today||blocked||conflict||!plans.length)return answer(clocks(true));
   if(active&&!r.untilStart)return answer(T('Do końca zmiany według grafiku zostało |Time left on your scheduled shift: |До кінця зміни за графіком залишилося ')+duration222(active[1]-at)+' ('+clock(active[1]%1440)+').');
   const next=intervals.find(([a])=>a>at);
   if(next&&!active)return answer(T('Do rozpoczęcia zmiany zostało |Your shift starts in |До початку зміни залишилося ')+duration222(next[0]-at)+' ('+clock(next[0]%1440)+').');
   if(!active)return answer(T('Dzisiejsza zmiana według grafiku już się skończyła.|Today’s scheduled shift is over.|Сьогоднішня зміна за графіком уже закінчилася.'))
  }
  return answer(r.logged&&!done?noLog:clocks(r.planned))
 }
 const deliveries=w.delivery50?days.map(dt=>Delivery50.month(w.delivery50,dt)):[];
 const tipDelivery=sum(deliveries,x=>x.tip),deliveryPay=sum(deliveries,x=>x.pay);
 if(r.kind==='delivery'){
  if(!w.delivery50||!days.some(dt=>w.delivery50.logs[dt]))return answer(period+T('Nie widzę zapisanych dostaw.|No deliveries logged.|Доставок не записано.'));
  const orders=sum(deliveries,x=>x.orders),trips=sum(deliveries,x=>x.trips);
  return answer(period+T('Zamówienia|Orders|Замовлення')+' '+orders+' · '+T('wyjazdy|trips|виїзди')+' '+trips+'.\n'+T('Za dostawy i kilometry |Delivery and mileage pay |За доставки та кілометри ')+money(deliveryPay)+T(', napiwki z dostaw |, delivery tips |, чайові з доставок ')+money(tipDelivery)+'.')
 }
 const tips=sum(actual,p=>p.tip)+tipDelivery;
 if(r.kind==='tips')return answer(period+(tips?T('Zapisane napiwki|Logged tips|Записані чайові')+' '+money(tips)+'.':T('Brak zapisanych napiwków.|No tips logged.|Немає записаних чайових.')));
 const useLog=r.week||!r.extra&&!r.planned&&(r.logged||!!done);
 if(r.kind==='hours'){
  if(useLog)return answer(done?period+T('Zapisany czas pracy|Logged time|Записаний час')+' '+duration222(done)+'.':noLog);
  return answer(!plans.length||conflict||blocked?clocks(true):period+T('Według grafiku|Scheduled|За графіком')+' '+duration222(planned)+' ('+runs+').')
 }
 const unit=gross=>gross?T(' brutto| gross| брутто'):T(' netto| net| нетто');
 const unavailable=period+T('Nie mogę wiarygodnie wyliczyć tej kwoty. Sprawdź stawkę i sposób rozliczenia.|I can’t give a reliable amount. Check the rate and pay type.|Не можу точно обчислити суму. Перевірте ставку й тип оплати.');
 if(useLog){
  if(!done)return answer(deliveryPay?noLog+' '+T('Za dostawy i kilometry zapisano |Delivery and mileage pay logged |За доставки та кілометри записано ')+money(deliveryPay)+'.':noLog);
  if(months.some(z=>z.fixed||z.payrollIncomplete167)||actual.some(p=>!['hour','day'].includes(p.mode)||p.gross!==actual[0].gross||p.mode==='hour'&&!p.r.rate||!Number.isFinite(p.value)))return answer(unavailable);
  const gross=actual[0].gross,value=sum(actual,p=>p.value);
  const deliveryInfo=deliveryPay?T(' Za dostawy i kilometry osobno | Delivery and mileage separately | За доставки й кілометри окремо ')+money(deliveryPay)+'.':'';
  const detail=tips?T(' Do tego | Separate tips of | Окремо ')+money(tips)+T(' napiwków.|.| чайових.'):'';
  const total=r.tips&&!gross&&tips?T(' Suma tych pozycji| These items total| Разом за цими позиціями')+' '+money(value+deliveryPay+tips)+'.':'';
  if(pl&&!short&&!formal){
   const note=months.some(z=>z.premium||z.sales167||z.piece167||z.correct||z.minus||z.l4?.days||z.vacationPay)?' To wyliczenie nie obejmuje pozostałych pozycji z rozliczenia miesiąca.':'';
   return answer(period+'Za '+duration222(done)+' pracy wychodzi '+money(value)+unit(gross)+'.'+deliveryInfo+detail+total+note)
  }
  return answer(period+T('Za zapisane godziny|For logged work|За записані години')+' ('+duration222(done)+') '+money(value)+unit(gross)+'.'+deliveryInfo+detail+total)
 }
 if(!plans.length||conflict||blocked)return answer(clocks(true));
 const t=P.term(w,d),rate=t?t.rate:state.rate,extra=r.extra||0;
 if(plans.some(p=>p.day!==d||range(p)[1]+extra>end))return answer(period+T('Nie mogę podać pewnej kwoty za zmianę przez północ. Fajranto rozlicza godziny w dwóch dniach.|I can’t give a single estimate across midnight. Hours are split by day.|Не можу оцінити всю нічну зміну. Години розділяються за днями.'));
 if(done||months.some(z=>z.fixed||z.payrollIncomplete167)||!rate||t&&(t.mode!=='hour'||t.night||t.ot||t.expired167)||P.config170?.(w,k)?.enabled||state.look.driver15?.on&&Driver15.fixedDay(d)||extra&&(plans.length!==1||intervals[0][1]-intervals[0][0]+extra>=1440))return answer(unavailable);
 const estimate=sum(plans,p=>Math.round((range(p)[1]-range(p)[0]+extra)*rate/60));
 if(pl&&!short&&!formal){
  const base=sum(plans,p=>Math.round((range(p)[1]-range(p)[0])*rate/60));
  const amount=money(estimate)+unit(t?.gross);
  return answer(extra?'Do '+clock((intervals[0][1]+extra)%1440)+' to '+duration222(planned+extra)+' pracy. Wychodzi około '+amount+', czyli o '+money(estimate-base)+' więcej, bez napiwków i dodatków. Grafik bez zmian.':
   label+' za '+duration222(planned)+' z grafiku wychodzi około '+amount+' bez napiwków i dodatków.')
 }
 const prefix=extra?T('Po wydłużeniu zmiany do |With the shift extended to |Після продовження зміни до ')+clock((intervals[0][1]+extra)%1440):T('Według grafiku|Scheduled|За графіком');
 return answer(period+prefix+' ('+duration222(planned+extra)+') ≈ '+money(estimate)+unit(t?.gross)+T(' bez napiwków i dodatków.| excluding tips and extras.| без чайових і доплат.')+(extra?T(' Grafik bez zmian.| Schedule unchanged.| Графік не змінено.'):''))
}

// Smart Advisor: chooses review-only dates using the established Smart Schedule collision index.
function advisorDates226({k,today,context,blocked=new Set(),needed=null,moveDate=move}){
 const busy=new Set([...context.own.days,...context.other.days]),unavailable=new Set([...busy,...context.pending,...blocked]);
 const week=d=>moveDate(d,-(new Date(d+'T00:00:00Z').getUTCDay()+6)%7);
 const lower=moveDate(today,-7),upper=moveDate(k+'-01',39),weights=new Map();for(const d of busy){if(d<lower||d>upper)continue;const a=week(d);weights.set(a,(weights.get(a)||0)+1)}
 const candidates=[];
 for(let d=moveDate(today,1);d.startsWith(k);d=moveDate(d,1)){
  if(unavailable.has(d)||context.marks[d])continue;
  candidates.push(d);
 }
 // At most three tentative dates, preferably in less occupied weeks. Keep a day between
 // suggestions; this is a UX limit, not a check of statutory rest or availability.
 const chosen=[],total=needed===null?null:Math.max(0,Math.ceil(needed/15)*15);
 const limit=total===null?3:Math.min(3,Math.ceil(total/480));
 while(chosen.length<limit&&candidates.length){
  candidates.sort((a,b)=>(weights.get(week(a))||0)-(weights.get(week(b))||0)||a.localeCompare(b));
  const d=candidates.shift();if((weights.get(week(d))||0)>=6||chosen.some(x=>Math.abs(Date.parse(d)-Date.parse(x))<2*86400000))continue;
  chosen.push(d);const wk=week(d);weights.set(wk,(weights.get(wk)||0)+1)
 }
 chosen.sort();
 const assigned=total===null?null:Math.min(total,chosen.length*480),units=assigned===null?0:assigned/15,each=chosen.length?Math.floor(units/chosen.length):0,left=chosen.length?units%chosen.length:0;
 const options=chosen.map((d,i)=>({day:d,minutes:assigned===null?null:(each+(i<left?1:0))*15}));
 return {options,remaining:total===null?null:Math.max(0,total-assigned)};
}
function advisorFlat226(w,k,today,g,z,pred,finance,driver){
 if(!g.pay||!g.pay.gap||!g.extra||g.incomplete||finance.incomplete||z.estimated||pred.estimated||pred.absence172?.review||driver?.on||w.delivery50||pred.fixed||P.config170(w,k)?.enabled)return null;
 // Only a known flat net hourly contract for all remaining dates. No assumptions for
 // gross, fixed pay, expired conditions, premiums or unpredictable commissions.
 const last=move(move(k+'-01',32).slice(0,7)+'-01',-1),first=P.term(w,today),rate=g.extra.rate;
 const flat=t=>t&&t.mode==='hour'&&!t.gross&&!t.ot&&!t.night&&!t.expired167&&t.rate===rate&&(!t.end167||t.end167>=last);
 if(!flat(first)||(w.terms||[]).some(t=>t.day>today&&t.day.startsWith(k)&&!flat(t)))return null;
 return g.extra.minutes;
}
function advisorReply226(r,pref){
 const k=r.period,today=day(),current=today.slice(0,7),w=work(),label=monthLabel(k),now=new Date(),minute=now.getHours()*60+now.getMinutes(),answer=(text,action='audit')=>({text,action,topic:'report'});
 if(r.kind==='ambiguous')return answer(T('Wskaż jeden miesiąc, np. „w tym miesiącu”. Doradzam w ramach miesięcznego grafiku.|Specify one month, e.g. “this month”. Advice uses the monthly schedule.|Вкажіть один місяць, наприклад «цього місяця». Поради стосуються місячного графіка.'));
 if(k>current)return answer(label+' · '+T('Na razie mogę przygotować rekomendacje dla bieżącego miesiąca i przeglądać zakończone. Nie zakładam przyszłych warunków pracy.|I can advise for this month and review past months. I do not assume future work conditions.|Можу надати поради для поточного місяця та переглянути минулі. Не припускаю майбутніх умов праці.'),'planner');
 const review=auditModel133(k,now),finance=financeMonth132(k,today);
 const reviewText=()=>{
  if(!review.data)return T('Brak zapisów do oceny. Najpierw uzupełnij dane i warunki rozliczenia.|No records to review. First add records and pay terms.|Немає записів для оцінки. Спочатку додайте записи та умови розрахунку.');
  if(!review.issues.length)return finance.incomplete?T('Rozliczenie jest niepełne. Sprawdź dane w Finanse Pro przed decyzją.|Settlement is incomplete. Review Finance Pro before deciding.|Розрахунок неповний. Перевірте Фінанси Pro перед рішенням.'):T('Nie widzę spraw wymagających sprawdzenia w audycie. Nie jest to gwarancja kompletności.|No audit review items detected. This is not a guarantee of completeness.|Аудит не виявив справ для перевірки. Це не гарантія повноти.');
  const grouped=new Map();
  for(const x of review.issues){const a=grouped.get(x.kind)||[];a.push(x);grouped.set(x.kind,a)}
  const kinds=[...grouped].slice(0,3),out=kinds.map(([kind,issues],i)=>{
   const dates=['missing','compare','cross','absence','scan','rate'].includes(kind)?[...new Set(issues.map(x=>x.day))].slice(0,3):[];
   return (i+1)+'. '+T(auditLabels133[kind]||'Sprawdź dane|Review records|Перевірте записи')+' ('+issues.length+')'+(dates.length?' · '+dates.join(', '):'');
  });
  if(grouped.size>kinds.length)out.push(T('Pozostałe sprawy znajdziesz w audycie.|See the audit for remaining items.|Решта справ у розділі аудиту.'));
  out.push(T('Porównaj z rzeczywistymi zapisami przed poprawkami; to nie są potwierdzone błędy.|Compare with actual records before correcting; these are not confirmed errors.|Звірте з фактичними записами перед виправленнями; це не підтверджені помилки.'));
  return out.join('\n');
 };
 if(r.kind==='review'||k<current)return answer(label+'\n'+reviewText()+(k<current&&r.kind!=='review'?'\n'+T('Miesiąc zakończony — nie proponuję dodatkowych zmian w nim.|Month closed; no additional shifts suggested.|Місяць завершено — не пропоную додаткових змін.'):''),finance.incomplete&&!review.issues.length?'finance':'audit');
 // Missing/mismatched hours and unresolved payroll problems distort a goal forecast.
 const blocking=review.issues.some(x=>['payroll','absence','cross','duplicate','rate','l4','leave','scan','missing','compare'].includes(x.kind));
 if(blocking||finance.incomplete||r.kind==='general'&&review.issues.length)return answer(label+'\n'+T('Najpierw proponuję sprawdzić dane:|I suggest reviewing data first:|Спочатку пропоную перевірити записи:')+'\n'+reviewText()+'\n'+T('Wrócimy do planu po weryfikacji, żeby nie proponować zbędnych godzin.|Return to planning after verification to avoid unnecessary hours.|Повернімося до плану після перевірки, щоб не пропонувати зайві години.'),finance.incomplete&&!review.issues.length?'finance':'audit');
 if(!on('plan'))return answer(label+' · '+T('Włącz grafik, aby bezpiecznie porównać cel z zaplanowanymi godzinami i zaproponować terminy.|Enable the schedule to compare goals with planned hours and suggest dates.|Увімкніть графік, щоб порівняти цілі із запланованими годинами та запропонувати дати.'),'planner');
 const configured=active3('goals')?state.look.goals?.[k]:null,goal={pay:r.focus==='hours'?0:configured?.pay||0,n:r.focus==='pay'?0:configured?.n||0};
 const hasGoal=goal.pay>0||goal.n>0;
 if(!hasGoal&&r.kind!=='dates')return answer(label+' · '+(r.focus==='pay'?T('Ustaw cel finansowy.|Set a pay goal.|Встановіть фінансову ціль.'):r.focus==='hours'?T('Ustaw cel godzinowy.|Set an hours goal.|Встановіть ціль годин.'):T('Ustaw cel finansowy lub godzinowy.|Set a pay or hours goal.|Встановіть фінансову ціль або ціль годин.'))+' '+T('Wtedy rozłożę brakujący czas na możliwe terminy po uwzględnieniu grafiku.|I can then spread remaining time across possible dates based on the schedule.|Тоді розподілю залишок часу з урахуванням графіка.'),'goals');
 const marks=state.look.marks32||{},leave=state.look.l4105,driver=state.look.driver15,z=summary(k),pred=P.forecast(w,state.rows,driver,k,marks,leave,today,minute),g=P.goalGuide652(w,k,goal,z,pred,state.rate,today),lines=[label];
 if(g.incomplete||pred.absence172?.review)return answer(label+' · '+T('Prognoza wymaga sprawdzenia. Uzupełnij rozliczenie przed planowaniem.|The forecast needs review. Complete settlement before planning.|Прогноз потребує перевірки. Завершіть розрахунок перед плануванням.'),'finance');
 if(g.pay)lines.push(T('Brakuje do celu netto po grafiku|Net goal remaining after schedule|Залишок до цілі нетто після графіка')+': '+(g.estimated?'≈ ':'')+money(g.pay.gap));
 if(g.hours)lines.push(T('Brakuje do celu godzinowego po grafiku|Hours goal remaining after schedule|Залишок до цілі годин після графіка')+': '+duration(g.hours.gap));
 if(hasGoal&&!g.pay?.gap&&!g.hours?.gap)return answer(lines.join('\n')+'\n'+T('Według zapisów i obecnego grafiku cel jest już pokryty. Nie proponuję dokładania godzin tylko dla tego celu.|Recorded work and current plans cover the goal. I do not suggest extra hours just for this goal.|За записами та поточним графіком ціль покрито. Не пропоную зайві години лише заради цієї цілі.'),'goals');
 const payMinutes=advisorFlat226(w,k,today,g,z,pred,finance,driver),hoursMinutes=g.hours?.gap||0;
 const uncertainPay=!!g.pay?.gap&&payMinutes===null;
 if(uncertainPay)lines.push(T('Nie przeliczam brakującej kwoty na godziny przy tym modelu wynagrodzenia. Możesz użyć kalkulatora scenariuszy.|I will not convert the remaining amount to hours under this pay model. Use the scenario calculator.|Не перетворюю залишок суми на години за цієї моделі оплати. Скористайтеся калькулятором сценаріїв.'));
 const needed=hasGoal?Math.max(payMinutes||0,hoursMinutes):null;
 if(hasGoal&&!needed&&uncertainPay&&r.kind!=='dates')return answer(lines.join('\n'),'payScenario171');
 if(needed>0)lines.push(T('Orientacyjny dodatkowy czas poza grafikiem|Approximate extra time beyond schedule|Орієнтовний додатковий час поза графіком')+': '+duration(needed));
 const effective=P.forecastMarks174(marks,leave),pending=SmartScan126.relevant(w,state.rows,effective),ctx=SmartSchedule131.context(w,state.rows,effective,pending,today),blocked=new Set();
 // Do not display other workplaces' records or names. They only exclude dates.
 for(const o of w.others||[]){
  const om=P.forecastMarks174(o.marks32||{},o.l4105);
  for(const d of Object.keys(om))if(om[d])blocked.add(d);
  for(const p of SmartScan126.relevant(o.w,o.rows,om))blocked.add(p.day);
 }
 for(let d=move(today,1);d.startsWith(k);d=move(d,1))if(Leave121.partial?.(w,d)||(w.others||[]).some(o=>Leave121.partial?.(o.w,d)))blocked.add(d);
 const options=advisorDates226({k,today,context:ctx,blocked,needed:needed||null});
 if(!options.options.length)return answer(lines.join('\n')+'\n'+T('Nie widzę dat spełniających warunki propozycji (brak kolizji i nieobecności, bez zapełniania całego tygodnia). Nie wciskam dodatkowych godzin na siłę.|No dates meet the suggestion criteria (no conflicts or absences, without filling an entire week). I will not force extra hours.|Немає дат, що відповідають критеріям (без конфліктів і відсутностей, без заповнення всього тижня). Не додаю години примусово.'),'planner');
 lines.push(T('Terminy do rozważenia (mniej zajęte tygodnie wg zapisów):|Dates to consider (less busy weeks according to records):|Дати для розгляду (менш зайняті тижні за записами):'));
 for(const [i,x] of options.options.entries())lines.push('• '+x.day+(x.minutes?' · '+duration(x.minutes):'')+' · '+T('propozycja|suggestion|пропозиція')+' '+(i+1));
 if(needed>0)lines.push(T('Do trzech propozycji po maks. 8 h; czas zaokrąglony w górę do 15 min.|Up to three suggestions, at most 8 h each; time rounded up to 15 min.|До трьох пропозицій, максимум 8 год кожна; час округлено вгору до 15 хв.'));
 if(options.remaining>0)lines.push(T('Po tych propozycjach nadal pozostanie ok.|After these suggestions, approximately remaining|Після цих пропозицій залишиться приблизно')+' '+duration(options.remaining)+'. '+T('Nie zakładam kolejnych zmian bez uzgodnienia.|I do not assume further shifts without agreement.|Не припускаю додаткових змін без узгодження.'));
 if(!hasGoal)lines.push(T('Nie ustawiono celu, więc wskazuję tylko opcje dat, nie liczbę godzin.|No goal is set, so these are date options, not hours.|Ціль не встановлено, тому це лише варіанти дат, а не години.'));
 if(uncertainPay&&needed>0)lines.push(T('Rozkład dotyczy celu godzinowego, nie gwarantuje celu finansowego.|This allocation is for the hours goal, not a guarantee of the pay goal.|Розподіл стосується цілі годин, а не гарантії фінансової цілі.'));
 lines.push(T('To propozycje, nie potwierdzone dni wolne. Uzgodnij dostępność, godziny i odpoczynek; nie zmieniam grafiku ani nie zakładam napiwków. Nie wyznaczam godzin rozpoczęcia ani nie zapełniam wszystkich 7 dni tygodnia.|These are suggestions, not confirmed days off. Agree availability, hours and rest; no schedule changes or assumed tips. No start times are assigned or all 7 weekdays filled.|Це пропозиції, а не підтверджені вихідні. Узгодьте доступність, години та відпочинок; графік не змінено, чайові не припускаються. Не визначаю час початку та не заповнюю всі 7 днів тижня.'));
 return {...answer(lines.join('\n'),'planner'),recommendations227:options.options.map(x=>({...x}))};
}
// Lumi Smart Analysis: read-only calculations on the current workplace.
function analysisBreakdown225(z){
 const v=x=>Number.isSafeInteger(x)?x:0;
 return [v(z.base),v(z.extra),v(z.premium),v(z.commission),v(z.correct)-v(z.minus),v(z.vacationPay),v(z.l4?.net)-v(z.l4?.appliedNet)];
}
function analysisWeek225(pieces,delivery,today){
 const days=new Map();
 for(const p of pieces)if(p.d<today&&p.n>0){const x=days.get(p.d)||{minutes:0,tips:0};x.minutes+=p.n;x.tips+=p.tip||0;days.set(p.d,x)}
 const groups=Array.from({length:7},(_,i)=>({i,count:0,minutes:0,tips:0}));
 for(const [d,x] of days){const g=groups[new Date(d+'T00:00:00Z').getUTCDay()];g.count++;g.minutes+=x.minutes;g.tips+=x.tips+(delivery?.[d]||0)}
 return {count:days.size,groups:groups.filter(g=>g.count),minutes:[...days.values()].reduce((s,x)=>s+x.minutes,0)};
}
function analysisReply225(r,pref){
 const k=r.period,today=day(),current=today.slice(0,7),w=work(),marks=state.look.marks32||{},leave=state.look.l4105,now=new Date(),minute=now.getHours()*60+now.getMinutes(),label=monthLabel(k);
 const answer=(s,action='report')=>({text:s,action,topic:'report'});
 const sign=(n,f=money)=>(n>0?'+':n<0?'−':'')+f(Math.abs(n));
 const no=T('Za mało danych, żeby wyciągnąć wiarygodny wniosek.|Not enough records to draw a reliable conclusion.|Недостатньо записів для надійного висновку.');
 const estimate=T('To wyliczenie aplikacji, nie potwierdzenie przelewu.|This is an app calculation, not confirmation of payment.|Це розрахунок застосунку, а не підтвердження переказу.');
 if(r.kind==='ambiguous')return answer(T('Podaj jeden miesiąc (np. grudzień 2026) lub jeden wariant zmiany.|Specify one month or one shift scenario.|Вкажіть один місяць або один варіант зміни.'));
 if(k>current&&r.kind!=='impact')return answer(label+' · '+T('To przyszły miesiąc. Nie ma jeszcze pełnych danych do analizy.|Future month: complete records are not available.|Це майбутній місяць, повних записів ще немає.'));
 const z=summary(k),f=financeMonth132(k,today);
 if(r.kind==='compare'){
  const prev=Finance132.previous(k),b=summary(prev),fb=financeMonth132(prev,today);
  const proof=x=>!!(x.pieces?.length||x.items?.some(i=>!['paid','advance'].includes(i.kind))||x.l4?.days||x.vacation?.days);
  if(k===current)return answer(comparisonText159(activeComparison159(state,summary,k,today),k)+'\n'+T('Bieżący miesiąc jeszcze się nie skończył; nie przypisuję różnicy do przyczyn na podstawie niepełnych okresów.|The month is still open; I will not attribute causes using unequal periods.|Місяць ще триває; не визначаю причини за неповними періодами.'));
  if(!proof(z)||!proof(b)||f.incomplete||fb.incomplete)return answer(label+' / '+monthLabel(prev)+' · '+no+' '+T('Sprawdź wpisy i rozliczenia obu miesięcy.|Review both months’ records and settlements.|Перевірте записи та розрахунки обох місяців.'));
  const d=z.net-b.net,parts=analysisBreakdown225(z).map((v,i)=>v-analysisBreakdown225(b)[i]);
  const names=['Podstawa (w tym potrącenia)|Base (including reductions)|Основа (з відрахуваннями)','Dodatki|Extras|Доплати','Premie|Bonuses|Премії','Prowizje|Commissions|Комісії','Korekty i potrącenia|Adjustments and reductions|Коригування та відрахування','Wynagrodzenie urlopowe|Leave pay|Оплата відпустки','L4 (po potrąceniu)|Sick pay (after reduction)|Лікарняні (після відрахування)'];
  const deltas=parts.map((n,i)=>({n,label:T(names[i])})).filter(x=>x.n).sort((a,b)=>Math.abs(b.n)-Math.abs(a.n));
  const residual=d-parts.reduce((a,b)=>a+b,0);if(residual)deltas.push({n:residual,label:T('Pozostała różnica|Remaining difference|Решта різниці')});
  return answer(label+' / '+monthLabel(prev)+'\n'+T('Netto bez napiwków|Net excluding tips|Нетто без чайових')+': '+money(z.net)+' / '+money(b.net)+' ('+sign(d)+')'+(z.estimated||b.estimated?' ≈':'')+'\n'+T('Zapisany czas pracy|Logged work time|Записаний робочий час')+': '+duration(z.minutes)+' / '+duration(b.minutes)+'\n'+T('Napiwki osobno|Tips separately|Чайові окремо')+': '+sign(z.tips-b.tips)+'\n'+(deltas.length?T('Składniki różnicy w rozliczeniu:|Components of the difference:|Складові різниці:')+'\n'+deltas.map(x=>'• '+x.label+': '+sign(x.n)).join('\n'):T('Brak różnicy w składnikach netto.|No difference in net components.|Немає різниці у складових нетто.'))+'\n'+T('To rozkład kwoty, nie dowód przyczyny zmiany.|This breaks down the amount, not proof of the cause.|Це розподіл суми, а не доказ причини.')+' '+estimate);
 }
 if(r.kind==='tips'||r.kind==='habits'){
  const delivery={};if(w.delivery50)for(const [d,l] of Object.entries(w.delivery50.logs||{}))if(d.startsWith(k)&&d<today)delivery[d]=(l.events||[]).reduce((s,e)=>s+(e[3]||0)+(e[4]||0),0);
  const h=analysisWeek225(z.pieces||[],delivery,today),names=['Niedziela|Sunday|Неділя','Poniedziałek|Monday|Понеділок','Wtorek|Tuesday|Вівторок','Środa|Wednesday|Середа','Czwartek|Thursday|Четвер','Piątek|Friday|П’ятниця','Sobota|Saturday|Субота'];
  if(r.kind==='tips'){
   const eligible=h.groups.filter(g=>g.count>=3).sort((a,b)=>(r.lowest?1:-1)*(a.tips/a.count-b.tips/b.count));
   if(eligible.length<2)return answer(label+' · '+no+' '+T('Potrzeba co najmniej dwóch dni tygodnia, każdy z 3 zapisanymi dniami pracy.|At least two weekdays with 3 logged workdays each are needed.|Потрібні принаймні два дні тижня, кожен із 3 записаними робочими днями.'));
   return answer(label+' · '+T('Średnie zapisane napiwki na dzień pracy:|Average recorded tips per workday:|Середні записані чайові за робочий день:')+'\n'+eligible.map(g=>'• '+T(names[g.i])+': '+money(Math.round(g.tips/g.count))+' ('+g.count+')').join('\n')+'\n'+T('Uwzględniam zera, pomijam dziś, dni bez godzin pracy i dni tygodnia z mniej niż 3 zapisami. Brak napiwku w danych nie oznacza, że go nie było.|Includes zeros; excludes today, days without logged hours and weekdays with fewer than 3 records. A missing tip is not proof of no tip.|Враховано нулі; сьогодні, дні без годин та дні тижня з менш ніж 3 записами виключено. Відсутній запис не доводить відсутність чайових.'));
  }
  if(h.count<5)return answer(label+' · '+no+' '+T('Potrzeba przynajmniej 5 zapisanych dni pracy.|At least 5 logged workdays are needed.|Потрібно щонайменше 5 записаних робочих днів.'));
  const max=Math.max(...h.groups.map(g=>g.count));
  return answer(label+' · '+T('Najczęściej zapisane dni pracy:|Most frequently logged workdays:|Найчастіше записані робочі дні:')+' '+h.groups.filter(g=>g.count===max).map(g=>T(names[g.i])+' ('+g.count+')').join(', ')+'\n'+T('Średni czas na dzień:|Average time per day:|Середній час за день:')+' '+duration(Math.round(h.minutes/h.count))+'\n'+T('Liczba dni w próbie:|Days in sample:|Днів у вибірці:')+' '+h.count+'. '+T('Zmiany przez północ są dzielone na dni kalendarzowe; pomijam dzisiejszy dzień. To historia wpisów, nie przewidywanie grafiku.|Overnight shifts are split into calendar days; today is excluded. This is record history, not a schedule prediction.|Нічні зміни поділено на календарні дні; сьогодні виключено. Це історія записів, не прогноз графіка.'));
 }
 if(r.kind==='gaps'){
  if(!on('plan'))return answer(T('Grafik jest wyłączony. Włącz go, aby porównać plan z wpisami.|Schedule is disabled. Enable it to compare plans and records.|Графік вимкнено. Увімкніть його для порівняння.'));
  const effective=P.forecastMarks174(marks,leave),plans=P.planMonth(w,k).plans,pending=SmartScan126.relevant(w,state.rows,effective);
  const d=WorkCentre130.daily(k,plans,z.pieces,effective,pending,state.rows,WorkCentre130.base(today)+minute,P.planProjection(plans),x=>!!Leave121.partial?.(w,x)&&!z.pieces.some(p=>p.d===x&&Leave121.overlaps(w,p)));
  const list=a=>a.slice(0,5).map(x=>x.day).join(', ')+(a.length>5?'…':'');
  if(!plans.length)return answer(label+' · '+T('Brak planu do porównania. To nie oznacza kompletu wpisów.|No plans to compare. This does not prove records are complete.|Немає плану для порівняння. Це не доводить повноту записів.'));
  return answer(label+'\n'+T('Zakończone plany bez wpisu|Finished plans without a record|Завершені плани без запису')+': '+d.missing.length+(d.missing.length?' · '+list(d.missing):'')+'\n'+T('Dni z różnicą czasu|Days with a time difference|Дні з різницею часу')+': '+d.compare.length+(d.compare.length?' · '+list(d.compare):'')+'\n'+T('Pozycje Smart Scan|Smart Scan items|Позиції Smart Scan')+': '+d.scan.length+'\n'+T('To wskazówki do sprawdzenia, nie potwierdzenie przepracowanych zmian.|These are review prompts, not confirmation of shifts worked.|Це підказки для перевірки, а не підтвердження відпрацьованих змін.'),'centre');
 }
 if(r.kind==='goal'){
  const goal=active3('goals')?state.look.goals?.[k]:null;
  if(!goal?.pay&&!goal?.n)return answer(label+' · '+T('Nie masz aktywnego celu dla tego miesiąca.|No active goal for this month.|Немає активної цілі на цей місяць.'),'goals');
  const projected=k===current&&on('plan')?P.forecast(w,state.rows,state.look.driver15,k,marks,leave,today,minute):z,g=P.goalGuide652(w,k,goal,z,projected,state.rate,today),lines=[label];
  const incomplete=f.incomplete||g.incomplete||projected.absence172?.review;
  if(g.pay)lines.push(incomplete?T('Cel finansowy: niepełne rozliczenie, brak wiarygodnego szacunku.|Pay goal: incomplete settlement, no reliable estimate.|Фінансова ціль: неповний розрахунок, немає надійної оцінки.'):T('Do celu netto z zapisów|Remaining net goal from records|Залишок до цілі нетто за записами')+': '+(z.estimated?'≈ ':'')+money(Math.max(0,g.pay.target-g.pay.earned))+(k===current&&on('plan')?'\n'+T('Po uwzględnieniu grafiku|After scheduled shifts|Після запланованих змін')+': '+(g.estimated?'≈ ':'')+money(g.pay.gap):''));
  if(g.hours)lines.push(T('Do celu godzinowego z zapisów|Remaining hours goal from records|Залишок до цілі годин за записами')+': '+duration(Math.max(0,g.hours.target-g.hours.earned))+(k===current&&on('plan')?'\n'+T('Po uwzględnieniu grafiku|After scheduled shifts|Після запланованих змін')+': '+duration(g.hours.gap):''));
  if(g.extra&&on('plan')&&!incomplete&&!state.look.driver15?.on&&!w.delivery50)lines.push(T('Orientacyjny dodatkowy czas poza grafikiem przy stałej stawce netto|Approximate additional time beyond the plan at the flat net rate|Орієнтовний додатковий час поза графіком за сталої ставки нетто')+': '+duration(g.extra.minutes));
  lines.push(k<current?T('Miesiąc zakończony.|Month closed.|Місяць завершено.'):T('Prognoza według zapisanych planów; nie wyznaczam daty osiągnięcia celu bez pewnych przyszłych godzin.|Forecast uses recorded plans; no guaranteed goal date without known future hours.|Прогноз за записаними планами; без відомих майбутніх годин дата цілі не гарантована.'));
  return answer(lines.join('\n'),'goals');
 }
 if(r.kind==='impact'){
  const {day:d,mode,minutes}=r.impact,plans=w.plans.filter(p=>p.day===d),effective=P.forecastMarks174(marks,leave);
  const unavailable=T('Potrzebuję jednej przyszłej, niezmienionej zmiany w grafiku, bez kolizji z innymi wpisami lub nieobecnością.|I need one future scheduled shift without conflicts or absence.|Потрібна одна майбутня запланована зміна без конфліктів або відсутності.');
  if(!on('plan')||plans.length!==1||effective[d]||plans[0].actual651!==undefined||plans[0].b<=plans[0].a||state.rows.some(x=>x.day===d)||f.incomplete)return answer(unavailable,'planner');
  const p=plans[0];if(w.plans.some(x=>x!==p&&range(x)[0]<range(p)[1]&&range(x)[1]>range(p)[0])||state.rows.some(x=>!x.only50&&range(x)[0]<range(p)[1]&&range(x)[1]>range(p)[0])||Leave121.partial?.(w,d))return answer(unavailable,'planner');
  const projected=P.forecastRows171(w,state.rows,marks,today,minute,undefined,leave);
  if(!projected.some(x=>x.day===d&&x.a===p.a&&x.b===p.b))return answer(unavailable,'planner');
  const end=p.b+(minutes||0);if(mode==='extend'&&(end>=1440||w.plans.some(x=>x!==p&&range(x)[0]<range({...p,b:end})[1]&&range(x)[1]>range(p)[0])||state.rows.some(x=>!x.only50&&range(x)[0]<range({...p,b:end})[1]&&range(x)[1]>range(p)[0])))return answer(unavailable,'planner');
  const changed={...w,plans:mode==='remove'?w.plans.filter(x=>x!==p):w.plans.map(x=>x===p?{...p,b:end}:x)};
  const a=P.forecast(w,state.rows,state.look.driver15,k,marks,leave,today,minute),b=P.forecast(changed,state.rows,state.look.driver15,k,marks,leave,today,minute);
  if(a.payrollIncomplete167||b.payrollIncomplete167||a.absence172?.review||b.absence172?.review||a.vacation?.pending||b.vacation?.pending||a.l4?.pending||b.l4?.pending)return answer(no,'planner');
  return answer(d+' · '+T('Symulacja zmiany grafiku|Schedule change simulation|Симуляція зміни графіка')+'\n'+T('Prognoza netto bez napiwków|Forecast net excluding tips|Прогноз нетто без чайових')+': '+money(a.net)+' → '+money(b.net)+' ('+sign(b.net-a.net)+')'+(a.estimated||b.estimated?' ≈':'')+'\n'+T('Czas pracy|Work time|Робочий час')+': '+sign(b.minutes-a.minutes,duration)+'\n'+T('Nic nie zmieniam w grafiku. To nie jest rozliczenie urlopu ani gwarancja wynagrodzenia.|No schedule changes are saved. This is not leave settlement or a pay guarantee.|Графік не змінено. Це не розрахунок відпустки і не гарантія оплати.'),'planner');
 }
 return answer(no);
}
// Smart Actions: ephemeral recommendation selections, never writes from a chat turn.
function advisorChoice227(q,hasAdvice=false){
 const n=normalize224(q).replace(/[.!?]+$/,'').trim();
 if(hasAdvice){
  const short=n.replace(/^(?:(?:ej|dobra|no dobra|a|lumi)[, ]+)+/,'').match(/^(?:(?:wez|wezmy|biore|bierzemy|dawaj|lecimy z|wybieram|chce|poprosze) )?(?:(?:te|ta|z tej) )?(pierwsza|druga|trzecia|jedynke|dwojke|trojke|[1-3])(?: propozycje)?$/);
  if(short){const i={pierwsza:1,druga:2,trzecia:3,jedynke:1,dwojke:2,trojke:3}[short[1]]||Number(short[1]);return {index:i-1}}
  const english=n.replace(/[’']/g,'').replace(/^(?:(?:hey|ok|okay|lumi|sure)[, ]+)+/,'').match(/^(?:(?:lets go with|go with|ill take|i will take|i want|take|pick|give me|choose) )?(?:(?:the|option|number) )?(first|second|third|[1-3])(?: one| option| suggestion)?$/);
  const ua=n.replace(/^(?:(?:ну|добре|люмі|лумі|давай)[, ]+)+/,'').match(/^(?:(?:беремо|візьмемо|візьми|хочу|обираю|давай|бери) )?(?:(?:ту|цю|варіант) )?(першу|другу|третю|перший|другий|третій|[1-3])(?: пропозицію| варіант)?$/);
  // Mixed-language selections are accepted only with a current advice list.
  const mixed=n.replace(/[’']/g,'').match(/^(?:(?:we[zż]|wezmy|biore|dawaj|bierzemy|pick|take|choose|давай|бери|беремо) )(?:(?:ta|te|the|цю|ту) )?(first|second|third|pierwsza|druga|trzecia|першу|другу|третю|[1-3])(?: one| option| propozycje| пропозицію)?$/);
  if(mixed){const k=mixed[1],i={first:1,second:2,third:3,pierwsza:1,druga:2,trzecia:3,'першу':1,'другу':2,'третю':3}[k]||Number(k);return {index:i-1}}
  if(english||ua){const k=(english||ua)[1],i={first:1,second:2,third:3,'першу':1,'другу':2,'третю':3,'перший':1,'другий':2,'третій':3}[k]||Number(k);return {index:i-1}}

 }
 const m=n.match(/^(?:zastosuj|wybierz|wybieram|otworz|przygotuj|apply|choose|open|select|обери|застосуй|відкрий)\s+(.+)$/);
 if(!m||!/(?:propozycj\w*|recommendation|suggestion|proposal|пропозиці\S*)/.test(m[1]))return null;
 const x=m[1].replace(/^(?:the |mi |prosze )/,'');
 const a=x.match(/^(?:propozycj[ae]|suggestion|recommendation|proposal|пропозицію)\s+(?:nr\.?\s*|number\s+)?(\d{1,2})$/);
 const b=x.match(/^(pierwsza|druga|trzecia|first|second|third|першу|другу|третю)\s+(?:propozycje|suggestion|recommendation|proposal|пропозицію)$/);
 const order={pierwsza:1,druga:2,trzecia:3,first:1,second:2,third:3,'першу':1,'другу':2,'третю':3};
 if(a||b)return {index:a?+a[1]-1:order[b[1]]-1};
 if(/^(?:propozycje|suggestion|recommendation|proposal|пропозицію)$/.test(x))return {index:null};
 return {error:'one'};
}
function advisorAction227(m,scope,today,rev,index){
 const b=m?.advice227;
 if(!b||m.rev!==rev||b.rev!==rev||b.scope!==scope||b.today!==today)return {error:'stale'};
 if(index===null&&b.options.length===1)index=0;
 if(!Number.isInteger(index)||index<0||index>=b.options.length)return {error:'one'};
 const option=b.options[index];
 if(!validDate(option.day)||option.day<=today||option.day.slice(0,7)!==today.slice(0,7)||option.minutes!==null&&(!Number.isInteger(option.minutes)||option.minutes<1||option.minutes>480))return {error:'stale'};
 return {proposal:{scope,today,rev,source:{...b.source},option:{...option},number:index+1}};
}
function advisorError227(kind){
 return kind==='one'?T('Wybierz jedną propozycję po numerze, np. „Zastosuj drugą propozycję”.|Choose one suggestion by number, e.g. “Apply the second suggestion”.|Оберіть одну пропозицію за номером.') : kind==='context'?T('Kontekst rozmowy jest wyłączony. Wybierz przycisk przy aktualnej propozycji.|Chat context is disabled. Choose a button on the current suggestion.|Контекст розмови вимкнено. Оберіть кнопку біля актуальної пропозиції.') : kind==='hours'?T('Wybierz godziny w obrębie tego dnia, maksymalnie 8 h; dłuższe lub nocne zmiany ustaw w zwykłym grafiku. Nic nie zapisano.|Choose times within the same day, up to 8 hours; use the normal planner for longer or overnight shifts. Nothing saved.|Оберіть час в межах дня, максимум 8 год; довші або нічні зміни задайте у звичайному графіку. Нічого не збережено.') : T('Propozycja nie jest już aktualna. Poproś Lumi o nowe rekomendacje. Nic nie zapisano.|The suggestion is no longer current. Ask Lumi for new recommendations. Nothing saved.|Пропозиція вже не актуальна. Попросіть Lumi нові рекомендації. Нічого не збережено.');
}
function advisorMatches227(p,current){
 return !!current?.recommendations227?.some(x=>x.day===p.option.day&&x.minutes===p.option.minutes);
}
function advisorFresh227(m,p){
 if(!p||m!==smartChat117.at(-1)||m.rev!==state.rev||p.rev!==state.rev||p.scope!==smartScope117()||p.today!==day()||masked||smartBlocked116()||!on('plan')||!dlg.open)return false;
 try{return advisorMatches227(p,advisorReply226(p.source,{}))}catch{return false}
}
function advisorPlan227(p,a,b,note=''){
 if(!Number.isInteger(a)||!Number.isInteger(b)||a<0||b>1439||b<=a||b-a>480||typeof note!=='string'||note.length>200)return {error:'hours'};
 return {plan:{day:p.option.day,a,b,note,color649:'accent'}};
}
function retainAdvisor227(m){
 const b=m?.advice227;return b&&m.rev===state.rev&&b.rev===state.rev&&b.scope===smartScope117()&&b.today===day()?{advice227:b}:{}
}
function refreshAdvisor227(){
 smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';
 if(dlg.open&&dlg.classList.contains('smartCentre116'))drawSmartCentre116();
}
function selectAdvisor227(m,index,question){
 if(m!==smartChat117.at(-1)||!dlg.open||!dlg.classList.contains('smartCentre116')||masked||smartBlocked116())return;
 const result=advisorAction227(m,smartScope117(),day(),state.rev,index),p=result.proposal;
 // Re-evaluate the exact recommendation, including audit and both workplaces, before any editor opens.
 if(result.error||!advisorFresh227(m,p)){
  smartStopTyping118();
  smartChat117.push({question,answer:advisorError227(result.error||'stale'),intent:{type:'action227',topic:'report'},rev:state.rev,...(result.error==='one'?retainAdvisor227(m):{})});
  smartChat117=smartChat117.slice(-16);refreshAdvisor227();return
 }
 const next={question,answer:T('Podgląd propozycji|Suggestion preview|Перегляд пропозиції')+' '+p.number+' · '+p.option.day+(p.option.minutes?' · '+duration(p.option.minutes):'')+'. '+T('Wybierz godziny i zapisz ręcznie. Nic nie zapisano.|Choose times and save manually. Nothing saved.|Оберіть час і збережіть вручну. Нічого не збережено.'),proposal227:p,intent:{type:'action227',topic:'report'},rev:state.rev,period:p.option.day.slice(0,7)};
 smartStopTyping118();smartChat117.push(next);smartChat117=smartChat117.slice(-16);
 refreshAdvisor227();openAdvisor227(next)
}
function smartChoice227(q,pref){
 const last=smartChat117.at(-1),c=advisorChoice227(q,!!last?.advice227);if(!c)return false;
 if(c.error||!pref.context||!last?.advice227){
  smartStopTyping118();smartChat117.push({question:q,answer:advisorError227(c.error||(!pref.context?'context':'stale')),rev:state.rev,intent:{type:'action227',topic:'report'},...retainAdvisor227(last)});
  smartChat117=smartChat117.slice(-16);refreshAdvisor227();return true
 }
 selectAdvisor227(last,c.index,q);return true
}
function advisorFollow228(p){
 const source={...p.source,period:day().slice(0,7)},goal=active3('goals')?state.look.goals?.[source.period]:null;
 if(p.today!==day()||p.source.period!==source.period)return null;
 if(!((source.focus!=='hours'&&goal?.pay>0)||(source.focus!=='pay'&&goal?.n>0)))return {text:T('Plan jest zapisany. Ustaw cel, aby przeliczać pozostałe godziny.|Plan saved. Set a goal to recalculate remaining hours.|План збережено. Встановіть ціль для перерахунку годин.')};
 if(source.kind==='dates')source.kind='goal';
 try{const a=advisorReply226(source,{});return {...a,source}}catch{return {text:T('Nie udało się przeliczyć celu. Możesz poprosić Lumi o ponowne sprawdzenie.|Could not recalculate the goal. Ask Lumi to review again.|Не вдалося перерахувати ціль. Попросіть Lumi перевірити знову.')}}
}
function openAdvisor227(m){
 const p=m.proposal227;
 if(!dlg.classList.contains('smartCentre116')||!advisorFresh227(m,p)){if(p&&m===smartChat117.at(-1)){m.proposal227=null;m.answer=advisorError227('stale');refreshAdvisor227()}return}
 const snapshot=state,back=()=>openSmartCentre116('chat');
 screen('plan',back);rev=state.rev;
 h.textContent=T('Lumi · podgląd grafiku|Lumi · schedule preview|Lumi · перегляд графіка');
 pair(T('Data propozycji|Suggested date|Запропонована дата'),dateLabel(p.option.day));
 if(p.option.minutes)pair(T('Sugerowany czas|Suggested duration|Запропонований час'),duration(p.option.minutes));
 note('Wybierz godzinę rozpoczęcia i zakończenia. To nowy plan, nie zapis przepracowanych godzin.|Choose start and end times. This is a new plan, not logged work.|Оберіть час початку та завершення. Це новий план, а не запис відпрацьованого часу.');
 const a=field('advisorStart227','Od|Start|Від','','time'),b=field('advisorEnd227','Do|End|До','','time'),n=field('advisorNote227','Opis (opcjonalnie)|Note (optional)|Опис (необов’язково)');n.maxLength=200;
 const info=el('p','plannerTime649');body.append(info);
 const value=()=>advisorPlan227(p,a.value?minutes(a.id):NaN,b.value?minutes(b.id):NaN,n.value);
 function paint(){const x=value().plan;info.textContent=x?duration(x.b-x.a):''}
 for(const f of [a,b])f.addEventListener('input',paint);
 if(p.option.minutes)body.append(btn(T('Ustaw koniec wg propozycji|Set end from suggestion|Встановити кінець за пропозицією'),()=>{
  if(!advisorFresh227(m,p)||state!==snapshot){alert(advisorError227('stale'));return}
  const start=a.value?minutes(a.id):NaN,end=start+p.option.minutes;
  if(!Number.isInteger(start)||end>1439){alert(advisorError227('hours'));return}
  b.value=clock(end);window.DateRoll667?.refresh(b);paint()
 },undefined,'soft30'));
 let saving=false;
 action('Zapisz plan|Save plan|Зберегти план',()=>{
  if(saving||busy)return;
  if(typeof recovering645!=='undefined'&&recovering645)throw Error(advisorError227('stale'));
  if(state!==snapshot||!a.isConnected||!advisorFresh227(m,p))throw Error(advisorError227('stale'));
  const v=value();if(v.error)throw Error(advisorError227(v.error));
  const x=v.plan,w=work(),marks=P.forecastMarks174(state.look.marks32||{},state.look.l4105),ctx=SmartSchedule131.context(w,state.rows,marks,SmartScan126.relevant(w,state.rows,marks),day());
  if(w.plans.length>=50000||ctx.other.days.has(x.day)||SmartSchedule131.reason(ctx,x)||Leave121.partial?.(w,x.day))throw Error(advisorError227('stale'));
  // Build a new plan only after the manual save click. No actual-hours/earnings writes.
  const next={...w,plans:[...w.plans,x]},startRev=state.rev;
  saving=true;
  save({look:{...state.look,work30:next}},null,x.day,'',null,null,()=>{
   saving=false;
   if(smartScope117()!==p.scope||masked||m!==smartChat117.at(-1))return;
   const saved=state.rev===startRev+1&&work().plans.some(y=>y.day===x.day&&y.a===x.a&&y.b===x.b&&y.note===x.note);
   m.proposal227=null;m.rev=state.rev;
   m.advice227=null;
   m.answer=saved?T('Zapisano plan|Plan saved|План збережено')+' · '+x.day+' · '+clock(x.a)+' – '+clock(x.b):T('Sprawdź grafik przed kolejną propozycją.|Review the schedule before the next suggestion.|Перевірте графік перед наступною пропозицією.');
   if(saved&&!smartBlocked116()){
    const follow=advisorFollow228(p);
    if(follow){m.answer+='\n\n'+follow.text;m.action=follow.action;
     if(follow.source){m.intent=follow.source;m.period=follow.source.period}
     if(follow.recommendations227?.length)m.advice227={scope:p.scope,today:day(),rev:state.rev,source:follow.source,options:follow.recommendations227};
    }
   }
   refreshAdvisor227();if(dlg.open&&a.isConnected&&!smartBlocked116())back()
  },()=>{saving=false;if(a.isConnected)info.textContent=T('Nie zapisano. Sprawdź połączenie lub spróbuj ponownie.|Not saved. Check connection or try again.|Не збережено. Перевірте з’єднання або спробуйте знову.')})
 });
 action('Anuluj|Cancel|Скасувати',()=>{if(saving)return;m.proposal227=null;m.answer=T('Anulowano podgląd. Nic nie zapisano.|Preview cancelled. Nothing saved.|Перегляд скасовано. Нічого не збережено.');refreshAdvisor227();back()},'cancel227','soft30')
}
function showAdvisor227(a,m){
 if(m!==smartChat117.at(-1)||masked||smartBlocked116())return;
 const b=m.advice227,p=m.proposal227;
 if(b){
  if(b.rev!==state.rev||b.scope!==smartScope117()||b.today!==day())return;
  const box=el('div','draft209');
  for(const [i,x] of b.options.entries())box.append(btn(T('Wybierz propozycję|Choose suggestion|Оберіть пропозицію')+' '+(i+1)+' · '+dateLabel(x.day)+(x.minutes?' · '+duration(x.minutes):''),()=>{if(a.isConnected)selectAdvisor227(m,i,T('Wybieram propozycję|I choose suggestion|Обираю пропозицію')+' '+(i+1))},undefined,'soft30'));
  a.append(box)
 }else if(p&&p.rev===state.rev&&p.scope===smartScope117()&&p.today===day()){
  const box=el('div','draft209');box.append(btn(T('Otwórz podgląd|Open preview|Відкрити перегляд'),()=>{if(a.isConnected)openAdvisor227(m)},undefined,'primary'));a.append(box)
 }
}
function smartAsk117(question,intent=null,forcedPeriod=null){
 const e=smartEngine117();if(!e||smartBlocked116()||masked||!dlg.open||!dlg.classList.contains('smartCentre116'))return;
 if(window.Lumi125?.secret199?.(question)){smartInput117='';return}
 const q=String(question||'').trim();if(!q&&!intent)return;
 const pref=smartPersonal117(),lumi=lumi125(),last=smartChat117.at(-1),lang=smartLang117(),current=day().slice(0,7);
 const today=day();
 if(q.length>300){
  smartStopTyping118();
  smartChat117.push({question:T('Zbyt długa wiadomość|Message too long|Задовге повідомлення'),answer:T('Skróć wiadomość do 300 znaków. Nie przetworzyłam żadnego polecenia i nic nie zapisano.|Shorten the message to 300 characters. No command was processed and nothing was saved.|Скоротіть повідомлення до 300 символів. Команду не оброблено й нічого не збережено.'),intent:{type:'naturalClarify229',kind:'length',topic:'app'},rev:state.rev});
  smartChat117=smartChat117.slice(-16);smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();return
 }
 if(!intent&&!forcedPeriod&&smartChoice227(q,pref))return;
 if(!intent&&!forcedPeriod&&pref.context&&last?.rev===state.rev&&last.intent?.id==='hoursValue'&&/^(?:a )?(?:średnio|srednio|on average|у середньому)[?!.]*$/i.test(q)){
  const z=summary(last.period),n=z.days.size;
  const answer=n?duration(Math.round(z.minutes/n))+' '+T('dziennie|per day|на день')+' · '+monthLabel(last.period):T('Brak zapisanych dni pracy.|No logged days.|Немає записаних днів.');
  smartStopTyping118();smartChat117.push({question:q,answer,rev:state.rev,intent:{type:'average270',topic:'hours'},period:last.period});
  smartChat117=smartChat117.slice(-16);smartInput117='';smartChatSerial117++;smartViewSig116='';drawSmartCentre116();return
 }
 if(!intent&&!forcedPeriod&&/^(?:kiedy teraz pracuję|kiedy teraz pracuje)[?!.]*$/i.test(q))intent={type:'fact',id:'nextShift',topic:'planner'};
 const entry270=!intent&&!forcedPeriod&&q.match(/^(wczoraj|dzisiaj|dziś|dzis) od (\d{1,2}(?::\d\d)?) do (\d{1,2}(?::\d\d)?)(?:,? napiwki (\d{1,5}(?:[.,]\d{1,2})?) ?(?:zł|zl|pln)?)?[.!]?$/i);
 if(entry270&&smartActions209('Wpisz '+entry270[1]+' od '+entry270[2]+' do '+entry270[3]+(entry270[4]?' i '+entry270[4]+' zł napiwków':''),q))return;
 const resume=!intent&&!forcedPeriod&&pref.context?window.Lumi125?.resume223?.(q,smartChat117,state.rev):null;
 const previous=pref.context&&last?.rev===state.rev?(resume?resume.previous:last):null;
 const colloquial=!intent&&!forcedPeriod&&!resume&&lumi?.natural230?.(q,{previous,enabled:pref.context,current,today,move,valid:validDate,lang});
 const query=resume?.query||colloquial?.query||q,queryLang=colloquial?.canonicalLang||lang;
 const advice=lumi?.advisorQuery226?.(query,{current,selected:smartVisiblePeriod161(),previous,enabled:pref.context,forcedIntent:intent,forcedPeriod,today,move});
 const analysis=colloquial?.clarify?{type:'naturalClarify229',kind:colloquial.clarify,period:current,topic:'report'}:advice||lumi?.analysisQuery225?.(query,{current,selected:smartVisiblePeriod161(),previous,enabled:pref.context,forcedIntent:intent,forcedPeriod,today,move});
 if(!analysis&&!intent&&!colloquial?.mixed230&&(smartMulti224(q)||smartActions209(colloquial?.command?query:q,q)))return;
 const daily=!analysis&&lumi?.dayQuery?.(query,{today,previous,forced:intent,move,valid:validDate});
 const selection=analysis?{intent:analysis,period:analysis.period}:daily?{intent:daily,period:daily.day.slice(0,7)}:lumi&&select208(lumi,e,pref,query,{lang:queryLang,previous,current,selected:smartVisiblePeriod161(),enabled:pref.context,forcedIntent:intent,forcedPeriod});
 let period=selection?.period||forcedPeriod||e.months(q,current,M()),res=selection?.intent||intent||lumi?.resolve(query,queryLang,previous)||e.resolve(query);
 if(res.id==='leaveValue'){const yr=q.match(/\b(19|20)\d{2}\b/)?.[0];if(yr)period=yr+'-01'}
 if(res.type==='fact'&&['agendaValue','todayValue'].includes(res.id)){
  res={type:'day222',kind:'agenda',day:today,topic:'smart'};period=current
 }
 let answer;try{if(res.type==='naturalClarify229')answer={text:res.kind==='context'?T('Nie mam aktualnego kontekstu tego pytania. Podaj temat i dzień lub miesiąc, np. napiwki wczoraj.|I have no current context for this question. Specify a topic and day or month, e.g. tips yesterday.|Немає актуального контексту цього запитання. Укажіть тему й день або місяць, наприклад чайові вчора.'):res.kind==='clock'?T('Podaj jednoznaczne godziny rozpoczęcia i końca, np. 09:00–17:00 lub 9 AM–5 PM. Nic nie zapisano.|Specify unambiguous start and end times, e.g. 09:00–17:00 or 9 AM–5 PM. Nothing saved.|Вкажіть однозначний час початку та завершення, наприклад 09:00–17:00. Нічого не збережено.'):T('Doprecyzuj, którego dnia lub miesiąca dotyczy pytanie. Nie zgaduję okresu.|Which day or month do you mean? I will not guess the period.|Уточніть день або місяць. Я не вгадую період.'),topic:'report'};else if(res.type==='advisor226')answer=advisorReply226(res,pref);else if(res.type==='analysis225')answer=analysisReply225(res,pref);else if(res.type==='day222')answer=dailyReply222(res,pref);
 else{const c=smartContext117(res,q,period);if(selection?.scenario)c.scenarioText161=smartScenarioText161(c,selection.scenario);if(res.type==='faq'&&['faq052','faq053','faq073','faq074'].includes(res.id)){const detail={type:'fact',id:res.topic==='l4'?'l4Value':'leaveValue',topic:res.topic};c.lumiDetail=e.reply(detail,smartContext117(detail,q,period),lang,pref.tone).text}
  answer=(lumi||e).reply(res,c,lang,pref.tone);
  if(res.id==='nextShift'&&c.nextDay222)answer.nextDay222=c.nextDay222;
  if(!c.unavailable&&!selection?.corrected208&&!selection?.recall208&&res.type==='fact'){
   if(res.id==='payValue')answer.card270={month:c.month,pay:c.pay,tips:c.tips,total:c.total,estimate:c.estimated,partial:c.partial270};
   if(res.id==='nextShift'&&c.next)answer.card270={next:c.next,day:c.nextDay222,span:c.span270}
  }
  if(lang==='pl'&&pref.tone==='friendly'&&res.type==='fact'&&!c.unavailable){
   if(res.id==='nextShift')answer.text=c.next?'Najbliższa zmiana w grafiku · '+c.next+'.':'Nie widzę kolejnej zmiany w grafiku. To nie potwierdza dnia wolnego.';
   if(res.id==='hoursValue')answer.text=c.month+' · '+(c.days?'Masz zapisane '+c.hours+' pracy ('+c.days+(c.days===1?' dzień':' dni')+').':'Nie widzę zapisanych godzin pracy.');
   if(res.id==='payValue')answer.text=c.month+' · Według wpisów wychodzi '+(c.estimated?'około ':'')+c.pay+' netto bez napiwków. Napiwki osobno '+c.tips+'.';
   if(res.id==='tipsValue')answer.text=c.month+' · Napiwki wynoszą '+c.tips+'. Razem z wynagrodzeniem to '+(c.estimated?'około ':'')+c.total+' netto.'
  }
 }}catch{answer={text:T('Nie udało się odczytać danych. Otwórz odpowiedni moduł.|Could not read the data. Open the relevant module.|Не вдалося прочитати дані. Відкрийте відповідний модуль.'),action:'knowledge',topic:'app'}}
 if(selection?.recall208){answer.text=selection.recall208;answer.action='memory'}
 if(selection?.corrected208&&!answer.privateQuestion199)answer.text=T('Rozumiem pytanie jako|Interpreted as|Розумію як')+' „'+selection.corrected208+'”.\n'+answer.text;
 if(!answer.privateQuestion199&&!['unknown','clarify','analysis225','advisor226','naturalClarify229'].includes(res.type)&&!['hello','thanks','ambiguous','clockError','span','weekEstimate'].includes(res.kind))smartLearn117(answer.topic,res.id);
 smartChat117.push({question:answer.privateQuestion199||q||smartTitle117(res.topic),answer:answer.text,card270:answer.card270,nextDay222:answer.nextDay222,item222:answer.item222,action:answer.action,choices:answer.choices||[],period,intent:res,rev:state.rev,...(answer.recommendations227?.length&&res.type==='advisor226'?{advice227:{scope:smartScope117(),today,rev:state.rev,source:{...res},options:answer.recommendations227}}:{})});
 smartChat117=smartChat117.slice(-16);if(smartChat117.at(-1).card270)smartStopTyping118();else smartStartTyping118(smartChat117.at(-1));smartInput117='';smartChatSerial117++;smartView116='chat';smartViewSig116='';drawSmartCentre116();
}
const smartLabels153={"privacy199":"Prywatność i bezpieczeństwo|Privacy and security|Конфіденційність і безпека","cloud199":"Konto i chmura|Account and cloud|Обліковий запис і хмара","lost199":"Zabezpiecz dostęp|Secure access|Захистити доступ","localArt":"Otwórz Smart Art Studio|Open Smart Art Studio|Відкрити Smart Art Studio","homeLayout":"Edytuj ekran główny|Edit home screen|Редагувати головний екран","appearance":"Otwórz Personalizację|Open Personalization|Відкрити персоналізацію","layout":"Otwórz personalizację|Open personalization|Відкрити персоналізацію","entry":"Dodaj wpis|Add entry|Додати запис","calendar":"Otwórz kalendarz|Open calendar|Відкрити календар","planner":"Otwórz grafik|Open schedule|Відкрити графік","scan":"Otwórz Smart Scan|Open Smart Scan|Відкрити Smart Scan","finance":"Otwórz Finanse Pro|Open Finance Pro|Відкрити Фінанси Pro","audit":"Sprawdź dane|Review records|Перевірити дані","smartplan":"Otwórz Smart Grafik|Open Smart Schedule|Відкрити Смарт Графік","centre":"Otwórz Centrum Pracy|Open Work Centre|Відкрити Центр Праці","l4":"Otwórz rozliczenia L4|Open sick leave review|Відкрити лікарняні","leave":"Otwórz oznaczenia dni|Open day marks|Відкрити позначки днів","leaveReview":"Otwórz rozliczenia urlopów|Open leave review|Відкрити розрахунок відпусток","passport":"Otwórz Passport|Open Passport|Відкрити Passport","badges":"Otwórz odznaki|Open badges|Відкрити відзнаки","goals":"Otwórz cele|Open goals|Відкрити цілі","stats":"Otwórz statystyki|Open statistics|Відкрити статистику","report":"Otwórz raport|Open report|Відкрити звіт","settings":"Otwórz Auto|Open Auto|Відкрити Авто","knowledge":"Otwórz Wiedzę|Open Knowledge|Відкрити Знання","memory":"Otwórz pamięć Lumi|Open Lumi memory|Відкрити пам’ять Lumi","inbox":"Otwórz sprawy Lumi|Open Lumi tasks|Відкрити справи Lumi","settingsApp":"Otwórz ustawienia|Open settings|Відкрити налаштування","updates":"Otwórz aktualizacje|Open updates|Відкрити оновлення","navigation":"Edytuj skróty|Edit shortcuts|Редагувати ярлики","paycard":"Dostosuj wynagrodzenie|Customize pay card|Налаштувати оплату","sync":"Sprawdź synchronizację|Check sync|Перевірити синхронізацію","alerts":"Otwórz powiadomienia|Open notifications|Відкрити сповіщення","jobs":"Otwórz miejsca pracy|Open workplaces|Відкрити місця роботи","nextIssue":"Otwórz najbliższą sprawę|Open next task|Відкрити наступну справу"};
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
 commandExamples209(quick,ready);
 const analysis=el('details','examples209'),analysisScope=smartScope117();analysis.append(el('summary','',T('Analiza mojej pracy|Analyse my work|Аналіз моєї роботи')));
 for(const q of ['Dlaczego zarobiłem mniej?|Why did I earn less?|Чому я заробив менше?','W jakie dni mam największe napiwki?|Which days have the highest tips?|Коли найбільше чайових?','Kiedy najczęściej pracuję?|When do I usually work?|Коли я зазвичай працюю?','Ile godzin do celu?|How many hours to my goal?|Скільки годин до цілі?','Jakich dni brakuje mi wpisów?|Missing entries?|Бракує записів?','Co jeśli jutro wezmę wolne?|What if I take a day off tomorrow?|Якщо завтра не працюватиму?'])analysis.append(btn(T(q),()=>{if(analysisScope===smartScope117())smartAsk117(T(q))},undefined,'smartChip117'));
 quick.append(analysis);
 const advice=el('details','examples209');advice.append(el('summary','',T('Doradczyni Lumi|Lumi Advisor|Порадниця Lumi')));
 for(const q of ['Co mi doradzasz?|What do you recommend?|Що порадиш?','Jak osiągnąć cel finansowy?|How can I reach my financial goal?|Як досягти цілі?','Jak rozłożyć pozostałe godziny?|How should I spread my hours?|Як розподілити години?','Kiedy warto zaplanować dodatkową zmianę?|When should I plan an extra shift?|Коли запланувати додаткову зміну?','Co wymaga poprawy w rozliczeniach?|What needs review in my payroll?|Що перевірити в розрахунках?'])advice.append(btn(T(q),()=>{if(ready())smartAsk117(T(q))},undefined,'smartChip117'));
 quick.append(advice);
 {
  const informal=el('details','examples209');informal.append(el('summary','',T('Mowa potoczna|Everyday language|Розмовна мова')));
  for(const text of ['Ile kasy wpadło wczoraj?|How much cash did I make yesterday?|Скільки бабла вийшло вчора?','Ile h nabiłem w zeszłym miechu?|How many hours did I clock last month?|Скільки годин набігло минулого місяця?','A jak się wyrobię z kasą?|How can I hit my cash target?|Як мені дотягнути до цілі по грошах?','Co mam ogarnąć w rozliczeniach?|What should I sort out in my payroll?|Що підправити в розрахунках?']){const q=T(text);informal.append(btn(q,()=>{if(ready())smartAsk117(q)},undefined,'smartChip117'))}
  for(const q of ['ile hours yesterday?','скільки tips wczoraj?','kiedy clock out завтра?'])informal.append(btn(q,()=>{if(ready())smartAsk117(q)},undefined,'smartChip117'));
  quick.append(informal)
 }
 quick.prepend(controls);update()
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
 ['arcade','Gdzie znajdę Fajranto Games?|Where is Fajranto Games?|Де знайти Fajranto Games?', null]
 ];
 if(!window.GamesGate222?.allowed?.()){const i=entries.findIndex(e=>e[0]==='arcade');if(i>=0)entries.splice(i,1)}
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
 if(!smartChat117.length)welcome270(chat,p,items);
 let active=null,last=null;
 for(const m of smartChat117){
  const u=el('div','smartBubble117 user',m.question),a=el('div','smartBubble117 bot');last=a;
  if(smartTyping118?.message===m){active={a,m}}else{a.textContent=m.answer;smartAnswerEnd118(a,m)}
  const line=el('div','line270'),face=el('span','neo205');face.setAttribute('aria-hidden','true');line.append(face,a);chat.append(u,line)
 }
 body.append(chat);
 const form=el('form','smartComposer117'),input=el('input');input.type='text';input.maxLength=300;input.value=smartInput117;input.placeholder=T('Napisz do Lumi…|Ask Lumi…|Напишіть Lumi…');input.setAttribute('aria-label',input.placeholder);guardLumi199(input,()=>smartInput117=input.value);
 const send=el('button','smartSend117','↑');send.type='submit';send.setAttribute('aria-label',T('Wyślij|Send|Надіслати'));form.append(input,send);form.onsubmit=ev=>{ev.preventDefault();smartAsk117(input.value)};body.append(form);voice207(form,input,send);
 if(smartChat117.length){if(active){smartAnimate118(active.a,active.m,chat);smartFollow118(active.a,true)}else if(last)smartFollow118(last,true);if(last)animate270(last.parentElement,[{opacity:.15,transform:'translateY(7px)'},{opacity:1,transform:'none'}],180)}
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
 if(!c.scenarioRate){body.append(el('p','',T('W tym okresie nie można bezpiecznie użyć skrótu stałej stawki netto. W pełnej symulacji wybierz konkretne dni, obrót i składniki.|A flat net rate shortcut is not safe for this period. Select dates, sales and components in the full scenario.|Швидкий розрахунок за сталою ставкою нетто не підходить. У повній симуляції виберіть дати, продажі та складові.')),smartRouteButton117(T('Grafik ›|Schedule ›|Графік ›'),'planner',period));return}
 pair(T('Podstawa scenariusza|Scenario baseline|Основа сценарію'),c.scenarioBase);pair(T('Stawka za dodatkową godzinę|Extra hourly rate|Ставка додаткової години'),money(c.scenarioRate));
 const step=el('div','smartStep117'),count=el('b','',smartScenario117+' h'),amount=el('strong','smartAmount117',money(smartScenarioAmount161(c.forecastNet,c.scenarioRate,smartScenario117*60)));
 const adjust=d=>{smartScenario117=Math.max(0,Math.min(80,smartScenario117+d));count.textContent=smartScenario117+' h';amount.textContent=money(smartScenarioAmount161(c.forecastNet,c.scenarioRate,smartScenario117*60))};
 const minus=btn('−',()=>adjust(-1)),plus=btn('+',()=>adjust(1));minus.setAttribute('aria-label',T('Mniej godzin|Fewer hours|Менше годин'));plus.setAttribute('aria-label',T('Więcej godzin|More hours|Більше годин'));step.append(minus,count,plus);body.append(step,amount,smartRouteButton117(T('Otwórz grafik ›|Open schedule ›|Відкрити планер ›'),'planner',period))
}

function closeSmart125(dy=0){
 if(!dlg.open||!dlg.classList.contains('smartCentre116'))return;smartStopTyping118();if(!smartMotion118()||!dlg.animate||dlg.classList.contains('lumiFull125')){dlg.close();return}if(dlg.classList.contains('lumiClosing125'))return;dlg.classList.add('lumiClosing125');const anim=dlg.animate([{transform:'translateY('+dy+'px) scale(1)',opacity:1},{transform:'scale(.10)',opacity:0}],{duration:220,easing:'ease-in',fill:'none'});anim.finished.then(()=>{if(dlg.open&&dlg.classList.contains('lumiClosing125'))dlg.close()},()=>{if(dlg.open&&dlg.classList.contains('lumiClosing125'))dlg.close()})
}
function lumiAnchor125(){
 if(!dlg.open||!dlg.classList.contains('smartCentre116')||dlg.classList.contains('lumiClosing125')||!dlg.style?.setProperty)return;
 const v=window.visualViewport,w=v?.width||innerWidth,h=v?.height||innerHeight;
 const ox=v?.offsetLeft||0,oy=v?.offsetTop||0,full=dlg.classList.contains('lumiFull125');
 // On iOS the keyboard can move the visible viewport without resizing the page.
 const put=(key,n)=>{
  const prop='--neo-'+key,val=n+'px';
  if(dlg.style.getPropertyValue(prop)!==val)dlg.style.setProperty(prop,val)
 };
 put('vw',w);put('vh',h);
 const dx=dlg.offsetWidth,dy=dlg.offsetHeight;
 if(full){
  put('left',ox+Math.max(0,(w-dx)/2));put('top',oy+Math.max(0,h-dy));return
 }
 const r=smartButton116.getBoundingClientRect();
 const x=r.width?r.left+r.width/2-ox:w-46,y=r.height?r.top+r.height/2-oy:h-110;
 const clamp=(n,max)=>Math.max(8,Math.min(max-8,n));
 const left=clamp((w-dx)/2,w-dx);
 const top=clamp(h-dy-(h>=565?96:8),h-dy);
 put('left',left+ox);put('top',top+oy);put('x',x-left);put('y',y-top)
}
if(typeof ResizeObserver==='function')new ResizeObserver(lumiAnchor125).observe(dlg);
window.visualViewport?.addEventListener('resize',lumiAnchor125);
window.visualViewport?.addEventListener('scroll',lumiAnchor125,{passive:true});
function animate270(n,frames,duration=200){
 if(n.animate&&smartMotion118()&&!matchMedia('(prefers-reduced-motion: reduce)').matches)n.animate(frames,{duration,easing:'cubic-bezier(.2,.8,.2,1)'})
}
function welcome270(chat,p,items){
 const intro=el('div','welcome270');
 intro.append(el('strong','',smartGreeting117(p)),el('div','',T('W czym mogę Ci dzisiaj pomóc?|How can I help today?|Чим можу допомогти сьогодні?')));
 if(!p.hideHints206){
  const ranked=smartQuick117('rows',items),chips=el('div','quick270');
  const choices=(p.pinned206||[]).map(k=>ranked.find(r=>hintKey206(r)===k)).filter(Boolean);
  for(const id of ['payValue','nextShift','hoursValue'])if(!choices.some(r=>r[2]===id)){
   const r=ranked.find(v=>v[2]===id);if(r)choices.push(r)
  }
  for(const row of choices.slice(0,2))chips.append(hintButton206(row));
  intro.append(chips)
 }
 chat.append(intro)
}
function card270(a,m){
 const c=m.card270;
 if(!c||m.rev!==state.rev||masked)return false;
 const scope=smartScope117();
 const route=(title,key)=>btn(T(title)+'  ›',()=>{
  if(!a.isConnected||masked||smartBlocked116()||scope!==smartScope117()||m.rev!==state.rev)return;
  if(key==='planner'&&c.day&&validDate(c.day)){
   dlg.close();guard(()=>plan(null,'month',c.day));return
  }
  smartRoute117(key,m.period,scope)
 },undefined,'smartLink117');
 if(c.next){
  const [date,...rest]=c.next.split(' · ');
  a.replaceChildren(el('strong','',c.day===move(day(),1)?T('Jutro, |Tomorrow, |Завтра, ')+date:date),
   el('div','shift270','◷  '+rest.join(' · ')+(c.span?' · '+c.span:'')),
   route('Otwórz grafik|Open schedule|Відкрити графік','planner'));
 }else{
  const header=el('div','',c.month+' · ');header.append(el('strong','',(c.estimate?'≈ ':'')+c.total));
  const line=(name,value)=>{const row=el('div','amount270',T(name));row.append(el('strong','',value));return row};
  a.replaceChildren(header,el('div','subtitle270',T('Razem z napiwkami|Including tips|Разом із чайовими')),line('Praca|Work|Робота',c.pay),line('Napiwki|Tips|Чайові',c.tips));
  if(c.partial)a.append(el('small','',T('Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок')));
  a.append(route('Zobacz rozliczenie|View statement|Переглянути розрахунок','report'))
 }
 a.classList.add('result270');return true
}
function controls270(items){
 const box=el('div','tools270');
 box.append(btn(T('Co potrafię?|What can I do?|Що я вмію?'),()=>smartRoute117('knowledge')),
 btn(T('Rozmiar okna|Window size|Розмір вікна'),()=>{lumiExpand125.click();lumiAnchor125()}),
 btn(T('Przywróć pozycję|Reset position|Скинути позицію'),()=>resetNeo205()));
 if(smartChat117.length)box.append(btn(T('Wyczyść rozmowę|Clear chat|Очистити розмову'),()=>{smartClearChat117();smartView116='chat';smartViewSig116='';drawSmartCentre116()}))
 const group=el('details');group.append(el('summary','',T('Podpowiedzi|Suggestions|Підказки')));
 const quick=smartQuick117('chat',items);catalog206(quick,items);group.append(quick);body.append(box,group)
}
function menu270(engine,items){
 const tabs=el('div','smartTabs116 smartTabs117'),active=smartView116;
 h.replaceChildren(el('span','neo205'));
 const menu=btn('Lumi',()=>toggle(tabs.hidden),undefined,'menu205');
 const symbols=['M4 4h16v13H9l-5 4Z','M3 5h18v16H3ZM7 3v4m10-4v4M3 10h18','M14 2 4 14h7l-1 8 10-12h-7Z','M3 7h5m5 0h8M3 17h10m5 0h3M8 4h5v6H8Zm5 10h5v6h-5Z'];
 const rows=[['chat','Rozmowa|Chat|Розмова'],['inbox','Dla Ciebie|For you|Для тебе'],['settings','Automatyzacje|Automation|Автоматизація'],['memory','Ustawienia|Settings|Налаштування']];
 function toggle(open){
  tabs.hidden=!open;menu.setAttribute('aria-expanded',String(open));
  if(open){body.scrollTop=0;animate270(tabs,[{transform:'translateY(-8px)',opacity:0},{transform:'none',opacity:1}]);tabs.querySelector('button')?.focus({preventScroll:true})}
  else menu.focus({preventScroll:true})
 }
 menu.setAttribute('aria-label',T('Menu Lumi|Lumi menu|Меню Lumi'));menu.setAttribute('aria-expanded','false');
 head.querySelector('.menu205')?.remove();head.insertBefore(menu,exit);
 tabs.hidden=true;tabs.setAttribute('aria-label','Lumi');body.append(tabs);
 rows.forEach(([key,name],i)=>{
  if(!engine&&(i===0||i===3))return;
  const b=btn(T(name),()=>{smartView116=key;smartViewSig116='';drawSmartCentre116();body.scrollTop=0;head.querySelector('.menu205')?.focus({preventScroll:true})});
  const icon=el('span');icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+symbols[i]+'"/></svg>';
  b.prepend(icon);b.setAttribute('aria-pressed',String(key===active));tabs.append(b)
 })
 if(active!=='chat')body.append(el('strong','section270',T(rows.find(r=>r[0]===active)?.[1]||({history:'Historia|History|Історія',knowledge:'Co potrafię?|What can I do?|Що я вмію?',scenario:'Symulacja|Simulation|Симуляція'}[active]||'Lumi'))))
}
dlg.addEventListener('keydown',e=>{
 const menu=head.querySelector('.menu205[aria-expanded=true]');
 if(!menu)return;
 if(e.key==='Escape'){e.preventDefault();e.stopPropagation();menu.click()}
 if(e.key==='Tab'){const targets=[menu,...body.querySelectorAll('.smartTabs117 button'),exit];e.preventDefault();targets[(targets.indexOf(document.activeElement)+(e.shiftKey?-1:1)+targets.length)%targets.length].focus()}
},true);
dlg.addEventListener('click',e=>{
 const menu=head.querySelector('.menu205[aria-expanded=true]');
 if(menu&&!head.contains(e.target)&&!e.target.closest('.smartTabs117')){e.preventDefault();e.stopPropagation();menu.click()}
},true);
(()=>{
 let drag=null,suppress=0;
 const enabled=()=>dlg.open&&dlg.classList.contains('smartCentre116')&&!dlg.classList.contains('lumiClosing125');
 head.addEventListener('pointerdown',e=>{
  if(!enabled()||!e.isPrimary||e.button!==0||exit.contains(e.target)||head.querySelector('[aria-expanded=true]'))return;
  drag={id:e.pointerId,y:e.clientY,dy:0,full:dlg.classList.contains('lumiFull125')}
 });
 head.addEventListener('pointermove',e=>{
  if(!drag||drag.id!==e.pointerId||!enabled())return;
  const dy=e.clientY-drag.y;if(!drag.dy&&Math.abs(dy)<7)return;
  if(!drag.dy)head.setPointerCapture(e.pointerId);
  drag.dy=dy;dlg.style.translate='0 '+Math.max(-dlg.offsetTop+8,dy)+'px'
 });
 function end(e){
  if(!drag||e.pointerId!==drag.id)return;
  const {dy,full}=drag;drag=null;
  if(!dy)return;
  suppress=performance.now()+360;const before=dlg.getBoundingClientRect();dlg.style.translate='';
  if(!enabled())return;
  if(e.type==='pointerup'){
   if(!full&&dy>65){closeSmart125(dy);return}
   if(full&&dy>55||!full&&dy< -45){lumiExpand125.click();lumiAnchor125()}
  }
  const after=dlg.getBoundingClientRect();
  animate270(dlg,[{translate:'0 '+(before.top-after.top)+'px',height:before.height+'px'},{translate:'0 0',height:after.height+'px'}])
 }
 for(const evt of ['pointerup','pointercancel','lostpointercapture'])head.addEventListener(evt,end);
 head.addEventListener('click',e=>{if(e.detail&&performance.now()<suppress){e.preventDefault();e.stopImmediatePropagation()}},true);
 dlg.addEventListener('close',()=>{drag=null;dlg.style.translate='';suppress=0})
})();

function openSmartCentre116(view){
 if(smartBlocked116())return;if(masked)return guard(()=>{});
 smartHideBanner116(true);screen('config');dlg.classList.add('smartCentre116');h.textContent='Fajranto Lumi';if(typeof lumiExpand125!=='undefined'){lumiExpand125.textContent='⤢';lumiExpand125.setAttribute('aria-pressed','false')}smartView116=smartEngine117()?(view||smartPersonal117()?.landing||'chat'):'inbox';smartViewSig116='';drawSmartCentre116();animate270(dlg,[{opacity:0,transform:'scale(.16)'},{opacity:1,transform:'none'}],260);
}
function drawSmartCentre116(model=undefined){
 if(!dlg.open||!dlg.classList.contains('smartCentre116'))return;
 const engine=smartEngine117(),prefs=engine?smartPersonal117():null;
 const m=model===undefined?smartModel654(new Date(),{all:true}):model,items=m?.suggestions||[],sig=JSON.stringify([smartScope116(),smartView116,ui3().smart654,items.map(x=>smartEvent116(x,m.today)),smartLog116(),...(typeof SmartNotice127!=='undefined'?[noticeRows127()]:[]),...(engine?[state.rev,prefs,smartChatSerial117,smartScenarioMonth117]:[])]);
 if(sig===smartViewSig116)return;smartViewSig116=sig;
 if(smartView116!=='chat')smartStopTyping118();
 body.replaceChildren();
 menu270(engine,items);
 if(engine&&smartView116==='chat')smartChatView117(items);
 else if(engine&&smartView116==='knowledge')smartKnowledge117();
 else if(engine&&smartView116==='memory'){controls270(items);smartMemoryView117()}
 else if(engine&&smartView116==='scenario')smartScenarioView117();
 else if(smartView116==='settings'){
  note(ui3().smart654===false?'Asystent wyłączony.|Assistant is off.|Асистент вимкнено.':'Asystent aktywny. Włączone kategorie działają automatycznie jako sugestie.|Assistant active. Enabled categories run automatically as suggestions.|Асистент активний. Увімкнені категорії працюють автоматично як підказки.');
  action('Ustawienia Smart|Smart settings|Налаштування Smart',()=>smartSettings661(()=>openSmartCentre116('settings')));
  if(typeof Automation135!=='undefined'){
   const p=smartPersonal117(),row=el('label','field30',T('Banery Lumi|Lumi banners|Банери Lumi')),sel=el('select');sel.id='smartNoticeMode135';
   for(const [v,label] of [['all','Wszystkie sprawy|All items|Усі справи'],['important','Najważniejsze|Most important|Найважливіші'],['inbox','Tylko w centrum Lumi|In Lumi centre only|Лише в центрі Lumi']])sel.add(new Option(T(label),v));
   sel.value=p.noticeMode;sel.onchange=()=>{if(masked||smartBlocked116())return;smartSavePrefs117({...smartPersonal117(),noticeMode:sel.value});smartViewSig116='';refreshSmart654()};row.append(sel);body.append(row)
  }
  const cfg=ui3().smart661||{off:[],lead:3};for(const k of P.smartKinds661)pair(T(smartLabels661[k]),T(cfg.off.includes(k)||ui3().smart654===false?'Wyłączone|Off|Вимкнено':'Aktywne|Active|Активні'));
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
function shown199(x,today){
 const id=smartEvent116(x,today),log=smartLog116();
 return x.kind==='backup'&&x.stamp?SmartNotice127.backupShown199(log,id,settings.interval,Date.now()):log.some(r=>r.id===id)
}
function refreshSmart654(){
 clearTimeout(smartTimer654);clearTimeout(smartPending116);
 if(smartBlocked116()||masked){smartStopTyping118();if(masked||document.body.classList.contains('guarded')){if(smartEngine117())smartClearChat117()}smartHideBanner116(true);smartKey654='';smartCount116.hidden=true;if(dlg.open&&dlg.classList.contains('smartCentre116'))dlg.close();return}
 const now=new Date(),m=smartModel654(now,{all:true}),items=m?.suggestions||[];
 smartCount116.hidden=!items.length;smartCount116.textContent=String(items.length);smartButton116.setAttribute('aria-label','Fajranto Lumi'+(items.length?' · '+items.length:''));smartButton116.classList.toggle('smartOff116',ui3().smart654===false);
 drawSmartCentre116(m);
 if(m){
  const start=new Date(now);if(m.nextMinute===1440)start.setHours(24,0,0,0);else start.setHours(Math.floor(m.nextMinute/60),m.nextMinute%60,0,0);
  const delay=start-now;smartTimer654=setTimeout(refreshSmart654,delay>0?delay+100:Math.max(1000,(m.nextMinute-m.minute)*60000))
 }
 if(page3!=='calendar'||document.querySelector('dialog[open],main[data-dock256]')||smartDismissed654(iso(now))||!items.length){smartHideBanner116(true);smartKey654='';return}
 // One banner at a time; additional pending items stay in the centre.
 const x=typeof SmartNotice127!=='undefined'?m.popup.find(p=>!shown199(p,m.today)):m.popup[0],key=x?smartScope116()+smartEvent116(x,m.today):'';
 if(!key){smartHideBanner116(true);smartKey654='';return}
 if(key===smartKey654)return;
 smartHideBanner116(true);
 if(shown199(x,m.today)){smartHideBanner116(true);smartKey654=key;return}
 smartPending116=setTimeout(()=>{
  if(page3!=='calendar'||smartBlocked116()||masked||document.querySelector('dialog[open],main[data-dock256]'))return;
  const fresh=smartModel654(new Date(),{all:true}),next=typeof SmartNotice127!=='undefined'?fresh?.popup.find(p=>!shown199(p,fresh.today)):fresh?.popup[0];
  if(!next||key!==smartScope116()+smartEvent116(next,fresh.today))return;
  smartKey654=key;smartShow116(next,fresh.today)
 },2600);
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
  if(typeof Leave122!=='undefined'){if(v?.appliedNet||v?.appliedGross)pair(T('Potrącenia urlopu netto / brutto|Leave reductions net / gross|Утримання відпустки нетто / брутто'),money(v.appliedNet)+' / '+money(v.appliedGross));if(v?.blocked&&!v.stale282)note('Sprawdź nakładające się potrącenia lub zmianę podstawy. Część potrącenia może nie być zastosowana.|Review overlapping reductions or changes in basis. Some reduction may not apply.|Перевірте накладення утримань або зміну бази. Частину утримання може не бути застосовано.');const cmp=Leave122.compare(z);if(cmp){pair(T('Oczekiwany przelew (bez napiwków)|Expected transfer (excl. tips)|Очікуваний переказ (без чайових)'),money(cmp.expected));pair(T('Zapisana otrzymana wypłata|Recorded transfer|Записана виплата'),money(cmp.received));pair(T('Różnica (nie jest dowodem niedopłaty)|Difference (not proof of underpayment)|Різниця (не доказ недоплати)'),money(cmp.difference));if(cmp.pending)note('Porównanie niepełne — są nierozliczone wpisy.|Comparison incomplete — pending entries.|Порівняння неповне — є нерозраховані записи.')}bullet('rules',T('Podstawy, wymiar i godziny zastępcze|Bases, monthly norm and fallback hours|База, норма й запасні години'),()=>leaveBasis122(k));if(Leave122.basisMonths(w,state.look.marks32,k).length)bullet('rules',T('Przygotuj podstawy z historii|Prepare bases from history|Підготувати бази з історії'),()=>leaveBasisHistory122(k));const keys=leavePendingMonths122();if(keys.length)bullet('absence',T('Rozlicz starsze i pozostałe miesiące|Review older and other months|Розрахувати старі й інші місяці'),leaveBatch122,keys.length+' '+T('miesięcy|months|місяців'));}
  if(z.absence172?.overlap||z.absence172?.mixedDeduction||z.absence172?.autoConflict)note('Sprawdź wspólne rozliczenie L4 i urlopu w Finansach Pro; zapisane dane nie są usuwane.|Review combined sick and leave settlement in Finance Pro; saved data is not deleted.|Перевірте спільний розрахунок лікарняних і відпустки у Фінансах Pro; записи не видаляються.');
  const policy=field('leavePolicy120','Tryb propozycji|Suggestion mode|Режим пропозицій',cfg.policy,{auto:T('Auto — podgląd|Auto — preview|Авто — попередній перегляд'),ask:T('Zapytaj|Ask|Запитати'),off:T('Wyłącz|Off|Вимкнути')});
  const months=field('leaveMonths120','Historia (miesiące)|History (months)|Історія (місяці)',cfg.months,{3:'3',12:'12'});
  action('Zapisz ustawienia|Save settings|Зберегти налаштування',()=>{if(+months.value===12&&!confirm(T('12 miesięcy stosuj przy znaczących wahaniach i po sprawdzeniu podstawy. Kontynuować?|Use 12 months for significant fluctuations after checking the basis. Continue?|12 місяців використовуйте при значних коливаннях після перевірки бази. Продовжити?')))return;persist({...w,leave120:{...cfg,policy:policy.value,months:+months.value}})},'saveLeavePolicy120','soft30');
  if(v?.stale282)note('Pensja lub norma się zmieniła. Pominięto stare potrącenie. Sprawdź je w rozliczeniu dnia.|Pay or hours changed. The previous reduction was withheld. Check the day settlement.|Оклад або норма змінилися. Попереднє утримання пропущено. Перевірте розрахунок за день.');
  const labels={basisChanged:'Zmiana warunków · sprawdź i przelicz podstawę|Terms changed · check and recalculate basis|Умови змінилися · перевірте базу',overnight:'Zmiana przez północ · potwierdź godziny urlopu|Overnight shift · confirm leave hours|Нічна зміна · підтвердьте години відпустки',saved:'Zapisane|Recorded|Записано',collision:'Kolizja z pracą|Overlaps work|Перетин із роботою',schedule:'Brak pewnych godzin grafiku|Missing reliable schedule hours|Немає достовірних годин графіка',contract:'Sprawdź umowę|Check contract|Перевірте договір',basis:'Brak pewnej podstawy|Missing reliable basis|Немає достовірної бази',off:'Automatyzacja wyłączona|Automation off|Автоматизацію вимкнено',fixed:'Wliczone w pensję|Included in salary|Включено в оклад',history:'Historia (szacunek)|History (estimate)|Історія (оцінка)',rate:'Stawka (szacunek)|Rate (estimate)|Ставка (оцінка)',missing:'Do sprawdzenia|Review required|Потрібна перевірка',type:'Indywidualne rozliczenie rodzaju urlopu|Individual settlement for leave type|Індивідуальний розрахунок виду',unpaid:'Niepłatny (bez dopłaty)|Unpaid (no addition)|Неоплачувана (без доплати)',qualified:'Potwierdzona podstawa (szacunek)|Confirmed basis (estimate)|Підтверджена база (оцінка)',qualifiedMissing:'Brak kwalifikowanej podstawy|Missing eligible basis|Бракує відповідної бази',force:'Siła wyższa (szacunek)|Force majeure (estimate)|Форс-мажор (оцінка)',deduction:'Potrącenie pensji (szacunek)|Salary reduction (estimate)|Утримання окладу (оцінка)',norm:'Potwierdź miesięczny wymiar godzin|Confirm monthly working hours|Підтвердьте місячну норму годин',deductionConflict:'Sprawdź inne potrącenia lub zmianę stawki|Review other reductions or rate changes|Перевірте інші утримання або зміни ставки'};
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
 const invalidateBasis=()=>{if(basisEstimate)amount.value='';basisEstimate=false};
 const sync=()=>{amount.disabled=['included','unpaid'].includes(mode.value);invalidateBasis()};mode.onchange=sync;amount.oninput=()=>basisEstimate=false;hours.oninput=invalidateBasis;sync();
 if(paidType&&type!=='other'){
 const basis=field('leaveBasis120','Opcjonalnie: suma kwalifikujących się wypłaconych składników (zł)|Optional: eligible paid components total (PLN)|Необов’язково: сума відповідних виплачених складових (зл)','','cash');
 const basisHours=field('leaveBasisHours120','Faktyczne godziny w okresie podstawy|Actual hours in basis period|Фактичні години за період бази','','cash');
 basis.oninput=basisHours.oninput=invalidateBasis;
 if(type==='force')note('Siła wyższa · użyj składników zmiennych i czasu z miesiąca zwolnienia. Kalkulator uwzględni połowę kwoty.|Force majeure · use variable earnings and time from the month of absence. The calculator applies half pay.|Форс-мажор · використайте змінні виплати й час за місяць відсутності. Калькулятор врахує половину суми.');
 action('Oblicz kwotę z podstawy|Calculate from basis|Розрахувати із бази',()=>{
  const n=Number(hours.value.replace(',','.')),b=Number(basis.value.replace(',','.')),bh=Number(basisHours.value.replace(',','.'));
  check(!amount.disabled&&n>0&&n<=24&&b>0&&bh>0&&Number.isFinite(b*n/bh)&&b*n/bh<=999999.99);
  if(!confirm(T('Potwierdź, że suma i godziny dotyczą właściwego okresu i kwalifikujących się wypłaconych składników. Netto pozostaje szacunkiem.|Confirm that amount and hours refer to the correct period and eligible paid components. Net remains an estimate.|Підтвердьте, що сума і години стосуються правильного періоду та відповідних виплачених складових. Нетто залишається оцінкою.')))return;
  const value=Leave122.fromBasis(Math.round(b*100),Math.round(bh*60),Math.round(n*60),type);
  check(Number.isSafeInteger(value)&&value>=0);amount.value=(value/100).toFixed(2);basisEstimate=true
 },'calcLeaveBasis120','soft30');
 }
 note('Wpisz tylko kwotę, której nie uwzględniono już w pensji, premiach ani innych rozliczeniach. Zachowujemy osobno godziny urlopu i rzeczywistą pracę.|Enter only an amount not already included in salary, bonuses or other settlements. Leave hours and logged work stay separate.|Введіть лише суму, яку ще не включено в оклад, премії чи інші розрахунки. Години відпустки та фактична робота окремо.');
 action('Zapisz rozliczenie|Save settlement|Зберегти розрахунок',()=>{
  const entry={minutes:Math.round(Number(hours.value.replace(',','.'))*60),amount:amount.disabled?0:Math.round(Number(amount.value.replace(',','.'))*100),kind:mode.value,estimated:mode.value==='gross'||basisEstimate||!!(e?.estimated&&e.kind===mode.value&&e.minutes===Math.round(Number(hours.value.replace(',','.'))*60)&&e.amount===Math.round(Number(amount.value.replace(',','.'))*100)),source:basisEstimate?'history':e?.estimated&&e.kind===mode.value&&e.minutes===Math.round(Number(hours.value.replace(',','.'))*60)&&e.amount===Math.round(Number(amount.value.replace(',','.'))*100)?e.source:mode.value==='included'?'fixed':mode.value==='unpaid'?'unpaid':'manual'};
  const explicitMinutes=typeof Leave121!=='undefined'?Leave121.meta(w,it.day).minutes:0;if(explicitMinutes&&entry.minutes!==explicitMinutes)return alert(T('Godziny muszą odpowiadać potwierdzonym godzinom nieobecności. Zmień je najpierw w oznaczeniu urlopu.|Hours must match the confirmed leave hours. Change them in the leave mark first.|Години мають збігатися з підтвердженими годинами відсутності. Змініть їх спочатку в позначці відпустки.'));
  check(paidType||mode.value==='unpaid');if(deduction){const n=Math.round(Number(deduction.value)*100);check(Number.isSafeInteger(n)&&n>=0&&n<=999999999);if(n){check(fixed&&!!t&&n<=t.rate);const norm=Leave122.month(w,it.day.slice(0,7)).norm;entry.deduction={amount:n,gross:!!t.gross,salary:t.rate,...(norm?{norm}:{})};entry.estimated||=!!t.gross;if(!confirm(T('Potwierdzasz potrącenie przy obecnej pensji i normie oraz brak duplikatu we wpisach finansowych?|Confirm reduction and no duplicate in financial entries?|Підтверджуєте утримання і відсутність дубля у фінансових записах?')))return}else if((!paidType||type==='force'||e?.deduction)&&!confirm(T('Brak potrącenia w tym zapisie. Czy uwzględniono je osobno lub nie jest wymagane?|No reduction in this record. Is it separately included or not required?|У цьому записі немає утримання. Його враховано окремо чи не потрібно?')))return;}
  check((amount.disabled||amount.value.trim()!=='')&&hours.value.trim()!==''&&Leave120.validEntry(entry,it.day)&&state.look.marks32?.[it.day]===2&&!(typeof Leave121!=='undefined'&&Leave121.rowConflict?Leave121.rowConflict(w,it.day,state.rows):state.rows.some(r=>parts(r).some(p=>p.d===it.day))));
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
 const current=day().slice(0,7),hasForecast=w.plans.some(p=>p.day.startsWith(k)||p.b<p.a&&p.b>0&&move(p.day,1).startsWith(k))&&!w.hidden.includes('plan'),payday=k===current&&u.on.includes('payday')?P.nextPay168(w,day(),u.day,31):null;
 const financial=z.financial166??!!(z.net||z.fixed||z.tips||z.items.length||t?.rate);
 const adapt=P.adaptiveCard166(c,{financial,gross:z.workGross166,closed:k<current,fixed,tipped,goal,commission:z.commission,premium:z.premium,ot:z.ot,forecast:hasForecast,paid:z.paid,payday});
 const mode=override166||adapt.mode,keys=adapt.keys;
 const modes=['net',...(z.workGross166!=null?['gross','both']:[]),...(hasForecast?['forecast']:[]),...(z.tips?['total']:[]),...(financial?['paid','balance']:[]),'time'];
 const headlineLabels={net:fixed?'Pensja · netto|Salary · net|Оклад · нетто':'Wynagrodzenie z pracy · netto|Work earnings · net|Заробіток за роботу · нетто',gross:'Wynagrodzenie z pracy · brutto|Work earnings · gross|Заробіток за роботу · брутто',both:'Netto · brutto: |Net · gross: |Нетто · брутто: ',forecast:'Prognoza miesiąca · netto|Monthly forecast · net|Прогноз місяця · нетто',total:z.tips?'Łącznie netto z napiwkami|Total net incl. tips|Разом нетто з чайовими':'Łącznie · netto|Total · net|Разом · нетто',paid:'Zapisana wypłata|Recorded pay received|Записана виплата',balance:'Saldo wg zapisów|Balance per records|Залишок за записами',time:'Czas pracy|Hours worked|Відпрацьовано'};
 let title=T(headlineLabels[mode]),value=workNet,estimated=workEst;
 if(mode==='gross'){value=z.workGross166;estimated=false}
 if(mode==='both')title+=z.workGross166==null?'—':money(z.workGross166);
 if(mode==='net'&&tipped)title+=' · '+T('bez napiwków|excl. tips|без чайових');
 if(mode==='forecast'){const f=hasForecast?forecast():null;value=f?.net;if(f?.review235)title+=T(' · Sprawdź grafik| · Review schedule| · Перевірте графік');estimated=!!f?.estimated}
 if(mode==='total'){value=z.net+z.tips;estimated=z.estimated}
 if(mode==='paid'){value=z.paid;estimated=false}
 if(mode==='balance'){value=z.balance;estimated=z.estimated}
 if(mode==='time'){value=z.minutes;estimated=false}
 const amount=value==null?'—':mode==='time'?duration(value):fmt(value,estimated);
 const values={
  commission:()=>amt(z.commission||0),payday:()=>payday?String(payday.days)+' '+T('dni|days|дн.'):'—',minutes:()=>duration(z.minutes),count:()=>String(days),tips:()=>money(z.tips),hourly:()=>ratio(workNet,z.minutes/60),
  daily:()=>ratio(workNet,days),dailyTips:()=>ratio(workNet+z.tips,days),premium:()=>amt(z.premium),total:()=>amt(z.net+z.tips),base:()=>workAmt(z.base),
  ot:()=>duration(z.ot),paid:()=>money(z.paid),forecast:()=>{const f=forecast();return (f.review235?'⚠ ':'')+fmt(f.net,f.estimated)},
  goal:()=>goal?(masked?'•••':Math.floor(z.net/goal*100)+'%'):'—',l4days:()=>String(sickDays),l4net:sickNet,leaveDays:()=>String(leaveDays),leaveNet,balance:()=>amt(z.balance),due:()=>amt(z.due),workNet:()=>workAmt(workNet)
 };
 const homeKeys=c.auto&&mode==='net'&&z.tips&&keys.includes('dailyTips')&&!keys.includes('tips')?keys.map(k=>k==='dailyTips'?'tips':k):keys;
 const metric=homeKeys.filter(k=>!(mode==='time'&&k==='minutes')&&values[k]&&cardNames655[k]).map(k=>({key:k,label:cardNames655[k],value:values[k](),...(k==='goal'&&goal&&!masked?{progress:Math.max(0,Math.min(100,z.net/goal*100))}:k==='paid'&&z.due>0&&!masked?{progress:Math.max(0,Math.min(100,z.paid/z.due*100))}:{})}));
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
 if(!changed||masked||node.closest?.('main.has250 #calendar26')||!m.c.pay||!m.headlineValue166||m.mode166==='time'||page3!=='calendar'||document.hidden||!['1','2'].includes(document.body.dataset.power41)||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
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
 $('pay267')?.refresh267?.();
 $('pay265')?.refresh265?.();
 $('panel264')?.refresh264?.();
 if(dlg.open&&body.querySelector('#centre262')){if(masked)dlg.close();else body.firstElementChild.update262?.()}
 if(masked&&dlg.open&&body.querySelector('.reportHero670'))dlg.close();
 const z=summary(),w=work();payCard655(hero,ui3(),w,true);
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
 lines[i].replaceChildren(el('b','',(p.r.only50?'':clock(p.a)+' – '+clock(p.b)+' · ')+duration(p.n)),el('span','',(P.piecePay284(p)?money(P.piecePay284(p))+(p.gross?T(' brutto| gross| брутто'):T(' netto| net| нетто'))+' · ':'')+(p.gross&&P.bonus284(p)?' + '+money(P.bonus284(p))+T(' netto| net| нетто')+' · ':'')+labels.tips+' '+money(p.tip)));
 });
 const separate=pieces.some(p=>p.gross)&&pieces.some(p=>!p.gross);
 $('dailyPay').hidden=separate||pieces.length<2||z.fixed>0;
 if(!$('dailyPay').hidden)$('dailyPay').textContent=money(pieces.reduce((a,p)=>a+P.piecePay284(p),0))+(pieces[0].gross?T(' brutto| gross| брутто'):T(' netto| net| нетто'))+' · '+labels.tips+' '+money(pieces.reduce((a,p)=>a+p.tip,0))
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
 choose('plan',()=>edit263(-1));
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
 if(x)return edit263(w.plans.indexOf(x),x.day)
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
     if(exact&&(!ml?.annotation||['off','l4','leave'].includes(exact.kind))){value=exact;reason='learned'}else if(ml?.annotation){value={kind:'unknown',annotation:true};reason='annotation'}else if(mlValue&&mlValue.kind!=='unknown'){value=mlValue;reason='model'}else if(mlReady&&(mlValue?.blank||ml?.blank||mlValue?.annotation||options?.length>1||!Scan128.components(Scan128.clean(mask),7).length)){reason='uncertain';value=mlValue||{kind:'unknown'}}else if(result.kind==='off')value={kind:'off',source:'shape'};
     else{
      if(diagnostic==='notStarted'){progress.textContent=T('Ładuję lokalny silnik OCR…|Loading local OCR…|Завантажую локальне OCR…');try{worker=await scanWorker126();diagnostic='ready'}catch(e){diagnostic='unavailable';console.warn('Smart Scan: OCR initialization failed',e?.name||'Error')}reason=diagnostic}
      const recognize=async(pic,psm)=>{if(!worker||!pic)return '';try{await worker.setParameters({tessedit_pageseg_mode:String(psm)});let timer;let a;try{a=await Promise.race([worker.recognize(scanCanvas128(pic)),new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('OCR timeout')),12000)})])}finally{clearTimeout(timer)}return String(a.data.text||'').trim().slice(0,80)}catch{reason='error';diagnostic='error';const broken=worker;worker=null;if(broken)broken.terminate().catch(()=>{});return ''}};
      if(worker){
       const cell246=Scan128.withoutRules246(raw),ink246=cell246===raw?mask:Scan128.ink(cell246);
       let all=await recognize(Scan128.raster(Scan128.clean(ink246)),6);
       if(all)reads.push(all);
       const hour242=Scan128.reviewHour242(all,ink246);
       if(hour242!==null&&!options?.[0]?.some(v=>v.minute===hour242)){
        options=[[...(options?.[0]||[]),{minute:hour242,ocr242:true}]];
       }
       if(mlReady){value=mlValue||{kind:'unknown'};reason='uncertain'}
       else{
       value=hour242!==null?{kind:'unknown'}:Scan128.safeRaw(all,mask,result,SmartScan126.parse);if(value.kind==='unknown'&&Scan128.components(Scan128.clean(Scan128.ink(raw)),7).length===1){const mark=await recognize(Scan128.raster(Scan128.clean(Scan128.ink(raw))),7);if(mark)reads.push(mark);const v=Scan128.safeRaw(mark,Scan128.ink(raw),result,SmartScan126.parse);if(v.kind==='off')value=v}
       if(value.kind==='unknown'){
       const parts=result.parts||[],values=[];
       for(let i=0;i<parts.length;i++){const learned=Scan128.fromLearned(groups[i]||[],learnedGlyphs);let r=await recognize(Scan128.compose(parts[i],groups[i]),8);if(r)reads.push(r);let m=/^\d{3,4}$/.test(r)&&r.length===groups[i]?.length?SmartScan126.minute(r):null;values.push(learned??m)}
       if(values.length===2&&values.every(x=>x!==null)&&values[0]!==values[1])value={kind:'work',a:values[0],b:values[1],source:'parts'};
       else if(values.length===2&&values.some(x=>x!==null))value={kind:'work',a:values[0],b:values[1],source:'partial'};
       else if(values.length===1&&values[0]!==null)value={kind:'start',a:values[0],source:'parts'};
      }}}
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
  function showAlternatives(){alternatives.replaceChildren();if(e.annotation||!e.options?.length)return;for(let i=0;i<e.options.length;i++){const filled=Number.isInteger(i?e.b:e.a);const list=filled?(i===0&&e.kind==='start'&&!e.selected?e.options[i]?.filter(v=>(v.learning||v.fusion||e.fusionPrefill)&&v.minute!==e.a):[]):e.options[i];if(!list?.length)continue;const line=el('div');line.append(el('small','',i?T('Możliwe zakończenie (sprawdź)|Possible end (verify)|Можливий кінець (перевірте)'):T('Możliwe rozpoczęcie (sprawdź)|Possible start (verify)|Можливий початок (перевірте)')));for(const v of list){const x=btn(clock(v.minute)+(v.ocr242?' · OCR':v.recovery?' · Recovery':v.verifiedModel?' · Verify':v.trained?' · Precision':v.fusion?' · Fusion':v.context?' · '+T('podobny zapis|similar writing|подібний запис'):''),()=>{if(type.value==='unknown'||type.value==='start'&&i)type.value=e.options.length===1?'start':mode==='plan'?'plan':'work';(i?b:a).value=clock(v.minute);sel.checked=true;update();confirmAll.checked=false;preview();showAlternatives()},'', 'soft30');x.setAttribute('aria-label',(i?T('Do|To|До'):T('Od|From|З'))+' '+clock(v.minute));line.append(x)}alternatives.append(line)}}
  showAlternatives();
  rowEditors.push({e,apply(v,ml,options){e.fusionPrefill=!!v.fusionPrefill;e.verificationPrefill=!!v.verificationPrefill;e.verificationWithheld=!!v.verificationWithheld;e.ml=ml;e.options=options;Object.assign(e,v);type.value=v.kind;a.value=Number.isInteger(v.a)?clock(v.a):'';b.value=Number.isInteger(v.b)?clock(v.b):'';sel.checked=false;update();showCandidate();showAlternatives()}});
  update();for(const i of [sel,type,a,b,rate])i.onchange=()=>{if(i===type&&type.value!=='unknown'||(i===a||i===b)&&type.value!=='unknown')sel.checked=true;update();confirmAll.checked=false;preview();showAlternatives()}
 }
 const info=el('p','scanProgress126');body.append(info);const confirmAll=toggle(T('Potwierdzam wszystkie wybrane dni, godziny i stawki|I confirm all selected days, hours and rates|Підтверджую всі вибрані дні, години і ставки'),false,()=>preview());
 function model(){const now=new Date();return SmartScan126.propose({work:work(),rows:state.rows,marks:state.look.marks32,today:day(),nowMinute:now.getHours()*60+now.getMinutes()},entries,mode)}
 function preview(){const p=model();p.results.forEach((s,i)=>{const e=entries[i];statusNodes[i].textContent=statuses[s]+(['work','plan'].includes(e.kind)&&Number.isInteger(e.a)&&Number.isInteger(e.b)&&e.a!==e.b?' · '+duration(planned233(e))+(e.b<e.a?' (+1)':''):'');statusNodes[i].dataset.state=s});const mins=kind=>entries.reduce((n,e,i)=>n+(e.selected&&e.kind===kind&&['added','updated'].includes(p.results[i])&&Number.isInteger(e.a)&&Number.isInteger(e.b)?planned233(e):0),0);info.textContent=entries.filter(e=>e.selected).length+' '+T('wybrane dni|selected days|вибрані дні')+' · '+p.changes.length+' '+T('zmian w danych|data changes|змін у даних')+' · '+T('Nowa praca|New work|Нова робота')+': '+duration(mins('work'))+' · '+T('Plan|Plan|План')+': '+duration(mins('plan'));saveButton.disabled=!confirmAll.checked||!p.ok||!p.changes.length}
 const saveMemory=(results=null)=>{if(!memory||memory.scope!==scanScope126()||!confirmAll.checked)return;let count=0;for(let i=0;i<entries.length;i++){const e=entries[i];if(!e.selected||results&&!['added','updated','pending','duplicate'].includes(results[i])||e.kind==='unknown'||!e.signature)continue;if(['start','work','plan'].includes(e.kind)&&(!Number.isInteger(e.a)||e.kind!=='start'&&(!Number.isInteger(e.b)||e.a===e.b)))continue;count++;memory.patterns=SmartScan126.learn(memory.patterns,e.signature,e);memory.coreExamples=Scan139.learned(memory.coreExamples,e);if(['start','work','plan'].includes(e.kind)){memory.glyphs=Scan128.learnGlyphs(memory.glyphs,e.groups,e.kind==='start'?[e.a]:[e.a,e.b]);memory.mlGlyphs=Scan129.learn(memory.mlGlyphs,e.ml?.parts,e.kind==='start'?[e.a]:[e.a,e.b])}}if(!count)return false;try{localStorage.setItem(memory.scope,JSON.stringify({patterns:memory.patterns,quad:memory.quad,bounds:memory.bounds,aspect:memory.aspect,glyphs:memory.glyphs,mlGlyphs:memory.mlGlyphs,coreExamples:memory.coreExamples,header:memory.header}));return true}catch{return false}};
 const saveButton=action('Zapisz potwierdzone wpisy|Save confirmed entries|Зберегти підтверджені записи',()=>{const p=model();if(!confirmAll.checked||!p.ok||!p.changes.length)return;scanCommit126(p,entries.find(e=>e.selected)?.day||selected,()=>saveMemory(p.results))},'scanSave126');
 if(memory&&entries.some(e=>e.raw))action('Naucz z wybranych dni i ponów pozostałe|Learn selected days and retry the others|Навчити з вибраних днів і повторити інші',async()=>{if(!confirmAll.checked){alert(T('Najpierw potwierdź wybrane korekty.|Confirm selected corrections first.|Спочатку підтвердьте вибрані виправлення.'));return}if(!saveMemory()){alert(T('Brak prawidłowych korekt do nauki.|No valid corrections to learn.|Немає правильних виправлень для навчання.'));return}if(!await scanLoad129())return;await scanLoad137();await scanLoad141();await scanLoad142();await scanLoad143();const scope=memory.scope,ticket=scanSession126,revision=state.rev;for(const row of rowEditors){if(scope!==scanScope126()||ticket!==scanSession126||revision!==state.rev||!dlg.open||h.textContent!=='Smart Scan'||masked)return;if(row.e.selected||!row.e.raw)continue;const next=Scan143.read(row.e.raw,memory.mlGlyphs,Scan138.read(row.e.raw,memory.mlGlyphs)),v=next.value;if(v.kind==='work'&&mode==='plan')v.kind='plan';if(v.kind!=='unknown'||row.e.kind==='unknown'||v.verificationWithheld&&row.e.kind==='start')row.apply(v,next.ml,next.options);await new Promise(r=>setTimeout(r,0))}if(scope!==scanScope126()||ticket!==scanSession126||revision!==state.rev||!dlg.open||h.textContent!=='Smart Scan'||masked)return;const reviewed=Scan139.context(entries,memory.coreExamples);for(let i=0;i<rowEditors.length;i++){const row=rowEditors[i];if(!row.e.selected&&reviewed[i]!==row.e)row.apply(reviewed[i],reviewed[i].ml,reviewed[i].options)}confirmAll.checked=false;preview();alert(T('Ponowiono propozycje. Sprawdź je przed zapisaniem.|Suggestions retried. Review before saving.|Пропозиції повторено. Перевірте перед збереженням.'))},'scanRetry129','soft30');
 if(memory)action('Zapamiętaj korekty bez importu|Learn corrections without importing|Запам’ятати виправлення без імпорту',()=>{if(!confirmAll.checked){alert(T('Najpierw potwierdź wybrane korekty.|Confirm selected corrections first.|Спочатку підтвердьте вибрані виправлення.'));return}if(saveMemory())alert(T('Zapamiętano lokalnie. Dane pracy nie zmieniły się.|Saved locally. Work records unchanged.|Збережено локально. Дані роботи не змінено.'));else alert(T('Nie udało się zapisać wzorców.|Could not save patterns.|Не вдалося зберегти шаблони.'))},'scanLearn128','soft30');
 preview()
}

// Device preference only. Calendar buttons keep their numeric text for decorate() and render().
const views248=(()=>{
 const key='fajranto:home-layout:248',names={
 panorama:'Panorama|Panorama|Панорама',classic:'Klasyczny|Classic|Класичний',detail:'Szczegółowy|Detailed|Детальний',wallet:'Portfel|Wallet|Гаманець',schedule:'Grafik|Schedule|Графік',list:'Lista|List|Список'};
 const help={
 panorama:'Krajobraz i cały miesiąc|Landscape and full month|Краєвид і весь місяць',
 classic:'Karta wynagrodzenia i kalendarz|Pay card and calendar|Картка зарплати й календар',
 detail:'Czas i kwoty za zmiany|Hours and shift pay|Години й оплата змін',
 wallet:'Wykres, przelewy i tydzień|Chart, transfers and week|Графік, перекази й тиждень',
 schedule:'Dwa tygodnie i szybki wpis|Two weeks and quick entry|Два тижні й швидкий запис',
 list:'Kolejne dni, zmiany i plany|Daily shifts and plans|Зміни й плани за днями'};
 const title='Układ ekranu głównego|Home screen layout|Макет головного екрана';
 let mode='panorama',full=false,sheet,tools,content,entry,persist=true;
 try{const v=localStorage.getItem(key);if(Object.hasOwn(names,v))mode=v}catch{persist=false}
 function make(tag,cls='',text=''){const e=document.createElement(tag);e.className=cls;e.textContent=text;return e}
 function action(text,fn,cls=''){const e=make('button',cls,text);e.type='button';e.onclick=ev=>{ev.stopPropagation();fn()};return e}
 function paintSettings(){
  const s=$('homeLayout248'),label=T(title)+' · '+T(names[mode]);
  if(s&&s.textContent!==label)s.textContent=label;
  if(entry&&entry.getAttribute('aria-label')!==label)entry.setAttribute('aria-label',label)
 }
 function choose(){
  if(!sheet){sheet=make('dialog','picker248');sheet.id='picker248';sheet.setAttribute('aria-labelledby','layoutTitle248');document.body.append(sheet)}
  const heading=make('h2','',T(title));heading.id='layoutTitle248';
  const close=action('×',()=>sheet.close());close.setAttribute('aria-label',T('Zamknij|Close|Закрити'));
  const top=make('div','row');top.append(heading,close);sheet.replaceChildren(top);
  for(const [id,n] of Object.entries(names)){
   const b=action('',()=>{
    mode=id;full=false;
    try{localStorage.setItem(key,id);persist=true}catch{persist=false}
    sheet.close();paintSettings();render();
    if(!persist)alert(T('Układ tylko na tę sesję. Pamięć przeglądarki niedostępna.|Layout for this session only. Browser storage unavailable.|Макет лише для цього сеансу. Сховище недоступне.'))
   },'option248');
   b.dataset.view=id;b.setAttribute('aria-pressed',String(mode===id));
   const pic=make('span','thumb248'),label=make('span');pic.setAttribute('aria-hidden','true');
   pic.className='thumb250';refresh250.preview(pic,id);sheet.onclose=()=>{if(!sheet.open)sheet.replaceChildren()};
   label.append(make('b','',T(n)),make('small','',T(help[id])));b.append(pic,label,make('span','',mode===id?'✓':''));
   sheet.append(b)
  }
  sheet.append(make('p','',T('Wybór na tym urządzeniu. Motyw i dane pozostają bez zmian.|On this device only. Theme and data stay unchanged.|Лише на цьому пристрої. Тема й дані не зміняться.')));
  sheet.showModal();sheet.scrollTop=0
 }
 const short=n=>Math.floor(n/60)+':'+pad(n%60);
 function wallet(z){
  const panel=make('div','wallet248'),card=action('',()=>guard(()=>report()),'credit248');
  const hasTips=!!z.tips,net=z.net,total=net+z.tips;
  const same=z.balance===net&&z.paid===0&&z.balance>=0;
  const outstanding=T('Do wypłaty|Outstanding|До виплати');
  const amount=v=>(z.estimated&&!masked?'≈ ':'')+money(v);
  const title=make('div','head249');
  title.append(make('b','',T(names.wallet)),action(T('Rozliczenie ›|Report ›|Звіт ›'),()=>guard(()=>report())));
  panel.append(title);
  card.append(make('small','',hasTips&&net===0?T('Napiwki|Tips|Чайові'):hasTips?T('Łącznie z napiwkami|Including tips|Разом із чайовими'):same?T('Netto do wypłaty|Net outstanding|Нетто до виплати'):T('Na rękę|Net pay|Нетто')),make('strong','',amount(total)));
  if(!masked&&z.pieces.length){
   const monthly=z.fixed||z.pieces.some(p=>p.gross||p.mode!=='hour'||!Number.isFinite(p.value));
   const a=Array.from({length:new Date(date(selected).getFullYear(),date(selected).getMonth()+1,0).getDate()},()=>0);
   for(const p of z.pieces)a[Number(p.d.slice(-2))-1]+=monthly?p.n:p.value;
   let sum=0;const points=[0,...a.map(v=>sum+=v)],max=Math.max(1,...points),min=Math.min(0,...points);
   const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
   svg.setAttribute('viewBox','0 0 310 50');svg.setAttribute('aria-hidden','true');
   const line=document.createElementNS(svg.namespaceURI,'polyline');line.setAttribute('points',points.map((v,j)=>[3+j*304/a.length,46-(v-min)*42/(max-min)].join(',')).join(' '));
   line.setAttribute('stroke','currentColor');line.setAttribute('stroke-width','2.5');line.setAttribute('fill','none');svg.append(line);
   card.append(svg,make('small','',monthly?T('Godziny narastająco|Cumulative hours|Години наростаючим підсумком'):T('Za zmiany narastająco · bez napiwków|Cumulative shift pay · excluding tips|Оплата змін накопичено · без чайових')))
  }
  const stats=make('span','stats249');
  const field=(label,value)=>{const cell=make('span');cell.append(make('small','',label),make('b','',value));stats.append(cell)};
  if(hasTips&&net!==0){
   field(same?outstanding:T('Netto|Net|Нетто'),amount(net));
   field(T('Napiwki|Tips|Чайові'),money(z.tips))
  }else field(T('Dni pracy|Workdays|Робочі дні'),String(z.days.size));
  field(T('Czas pracy|Hours|Час роботи'),duration(z.minutes).replace(/ 00 (min|хв)$/,''));
  card.append(stats);
  const due=make('div','balance248');
  if(z.paid>0&&z.balance===0&&z.paid===net){
   due.append(make('b','',T('✓ Wypłata rozliczona|✓ Paid in full|✓ Виплату отримано')))
  }else if(!same){
   const balance=z.balance<0?T('Nadpłata|Overpayment|Переплата'):outstanding;
   due.append(make('b','',balance+' · '+amount(Math.abs(z.balance))));
   if(z.paid)due.append(make('small','',T('Otrzymano |Received |Отримано ')+money(z.paid)))
  }
  if(on('paid'))due.append(action(T('＋ Zapisz wypłatę|＋ Log pay received|＋ Записати виплату'),()=>guard(()=>item('paid',-1,()=>report())),'primary'));

  panel.append(card);if(due.childElementCount)panel.append(due);return panel
 }
 function paint(z){
  const root=$('calendar26'),grid=$('grid'),card=$('calendarCard'),vp=$('monthViewport660');
  if(!grid||!card||!vp)return;
  if(!entry){
   entry=action('',choose,'layout248');entry.id='layout248';entry.title=T(title);
   entry.append(make('span'));$('today').before(entry);
   tools=make('div','tools248');content=make('div','content248');vp.before(tools);vp.after(content)
  }
  paintSettings();
  const safe=!!window.Hub60?.safe;
  const layout276=safe?'classic':mode;
  if(root.dataset.layout248!==layout276)root.dataset.layout248=layout276;
  if(!safe&&!refresh250.legacy276()){
   if(content.childNodes.length)content.replaceChildren();
   if(tools.childNodes.length)tools.replaceChildren();
   root.querySelector(':scope > .wallet248')?.remove();
   return
  }
  const id=root.dataset.layout248,range=id==='schedule'||id==='wallet',list=id==='list'&&!full;
  const layout=state.look.ui;
  if(!layout?.desk40&&(!layout?.order||layout.order.join()===order3.join())){
   const goal=$('cards').querySelector('.extra3[data-key40="goal"]');
   if(goal&&goal.querySelector('.setGoal3')&&goal.previousElementSibling!==card)card.after(goal)
  }
  const base=selected.slice(0,8),now=iso(new Date()),len=grid.querySelectorAll('button').length;
  const week=move(selected,-((date(selected).getDay()+6)%7)),size=id==='wallet'?7:14;
  const start=week,end=move(start,size-1),shortRange=range&&!full;
  const plans=new Map();
  if(on('plan'))for(const p of monthPlan().plans){
   for(const d of [p.day,...(p.b<p.a&&p.b?[move(p.day,1)]:[])]){
    if(!plans.has(d))plans.set(d,[]);
    plans.get(d).push([d===p.day?p.a:0,d===p.day&&p.b<p.a?1440:p.b])
   }
  }
  const slots=d=>(plans.get(d)||[]).map(([a,b])=>clock(a)+'–'+(b===1440?'24:00':clock(b)));
  const data=d=>days[d]||[],worked=d=>data(d).reduce((n,p)=>n+p.n,0);
  const display=d=>date(d).toLocaleDateString(appLang312,{weekday:'short',day:'numeric',month:'short'});
  const navigate=d=>{if(validDate(d)){selected=d;render()}};
  const go=(d,target)=>Day254.from(target,()=>{navigate(d);pick253()});
  tools.replaceChildren();content.replaceChildren();vp.classList.toggle('listOff248',list||shortRange);
  root.querySelector(':scope > .wallet248')?.remove();
  if(id==='wallet')$('cards').before(wallet(z));
  const monthTitle=card.querySelector(':scope>.row>b');
  if(monthTitle){
    let label=monthTitle.querySelector('.label249');
    if(!label){
     label=make('span','label249');
     monthTitle.prepend(label)
    }
    label.textContent=range&&!full?(id==='wallet'?T('Tydzień|Week|Тиждень'):T('Grafik|Schedule|Графік')):list?T('Lista|List|Список'):T('Kalendarz|Calendar|Календар')
  }
  if(range||id==='list'){
   const bar=make('div','range248');
   if(range&&!full){
    const step=amount=>{const target=move(start,amount);if(validDate(target)){navigate(target)}};
    const arrow=(delta,label)=>{const a=action(delta<0?'‹':'›',()=>step(delta));a.setAttribute('aria-label',T(label));a.disabled=!validDate(move(start,delta));return a};
    bar.append(arrow(-size,'Wstecz|Back|Назад'),make('b','',display(start)+' – '+display(end)),arrow(size,'Dalej|Next|Далі'))
   }
   bar.append(action(full?T(names[id]):T('Miesiąc|Month|Місяць'),()=>{full=!full;render()}));tools.append(bar)
  }
  if(shortRange){
   const line=make('div','week248');
   for(const h of grid.querySelectorAll(':scope>span'))line.append(make('span','',h.textContent));
   for(let j=0;j<size;j++){
    const d=move(start,j);
    if(!validDate(d)){line.append(make('span'));continue}
    const k=d.slice(0,7),local=d.startsWith(base),pieces=local?data(d):summary(k).pieces.filter(r=>r.d===d);
    const planned=local?slots(d):on('plan')?P.planMonth(work(),k).plans.filter(p=>p.day===d||p.b<p.a&&p.b&&move(p.day,1)===d).map(p=>p.day===d?clock(p.a)+'–'+(p.b<p.a?'24:00':clock(p.b)):'00:00–'+clock(p.b)):[];
    const mins=pieces.reduce((v,p)=>v+p.n,0),mark=state.look.marks32?.[d];
    const t=mins?short(mins):mark===3?'L4':planned.length===1?planned[0].replace(/:00/g,''):planned.length?'×'+planned.length:mark?kinds[mark]:'';
    const b=action('',()=>go(d,b));
    b.setAttribute('aria-pressed',String(d===selected));
    b.setAttribute('aria-label',[display(d),mins?duration(mins):'',mark?kinds[mark]:'',...planned].filter(Boolean).join(' · '));
    if(mins)b.classList.add('done248');
    if(planned.length)b.classList.add('plan248');
    if(d===now)b.setAttribute('aria-current','date');
    b.append(make('b','',String(Number(d.slice(-2)))),make('small','',t));line.append(b)
   }
   tools.append(line)
  }
  const frag=document.createDocumentFragment();
  for(const b of grid.querySelectorAll('button')){
   const d=base+pad(b.textContent),w=data(d),p=slots(d),n=worked(d);
   
   const amt=!masked&&w.length&&!Driver15.fixedDay(d)&&(id==='detail'||list)?dayValue(d):'';
   const amount=amt==='›'?'':amt;
   const val=w.length?short(n):p.length===1?p[0].replace(/:00/g,''):p.length?'×'+p.length:'';
   const compact=amount.replace(/([,.]00)?\s*(zł|PLN|зл)$/,'');
   const text=val+(id==='detail'&&compact&&compact.length<=6&&!/brutto/.test(compact)?'\n'+compact:'');
   if(text)b.dataset.info248=text;else delete b.dataset.info248;
   if(val)b.setAttribute('aria-label',b.getAttribute('aria-label')+' · '+(w.length?duration(n):p.join(', '))+(amount?' · '+amount:''));
   if(list){
    const row=action('',()=>go(d,row),'listRow248');
    row.setAttribute('aria-pressed',String(d===selected));
    const mark=+b.dataset.k;
    const desc=[...w.map(x=>x.r.only50?duration(x.n):clock(x.a)+'–'+clock(x.b)),...(mark&&mark<5?[kinds[mark]]:[]),...p.map(t=>name('plan')+' '+t)];
    const copy=make('span');copy.append(make('b','',display(d)),make('small','',desc.join(' · ')||T('Bez wpisu|No entry|Без запису')));
    const note=make('span','end249',w.length?duration(n):'＋');
    if(amount)note.append(make('small','',amount));
    row.append(copy,note);frag.append(row)
   }
  }
  if(id==='detail')tools.append(make('small','note248',T('Czas pracy i kwoty za zmiany w zł · bez napiwków|Hours and shift amounts in PLN · excluding tips|Час роботи й оплата змін у злотих · без чайових')));
  const quick=make('div','quick248'),caption=make('div'),detail=slots(selected);
  caption.append(make('b','',display(selected)),make('small','',data(selected).length?duration(worked(selected)):detail.length?detail.join(' · '):T('Dodaj zmianę|Add shift|Додати зміну')));
  quick.append(caption,action(T('＋ Godziny|＋ Hours|＋ Години'),()=>openEdit(),'primary'));
  if(id==='panorama')tools.append(quick);
  else if(!list)content.append(quick);
  else tools.querySelector('.range248').prepend(quick.lastElementChild);
  if(list){
   content.append(frag);
   const target=content.querySelector('[aria-pressed=true]');
   if(target)requestAnimationFrame(()=>{if(target.isConnected)content.scrollTop=Math.max(0,target.offsetTop-target.offsetHeight)})
  }
  if(id==='schedule'&&validDate(move(selected,1))){
   const d=move(selected,1),p=d.startsWith(base)?slots(d):[];
   content.append(action(display(d)+' · '+(p.length?p.join(' · '):T('Szczegóły dnia|Day details|Деталі дня'))+' ›',e=>go(d,e?.currentTarget),'next248'))
  }
 }
 return {choose,paint,names,get mode(){return mode},commit(id){
 if(!Object.hasOwn(names,id)||mode===id)return;
 mode=id;full=false;try{localStorage.setItem(key,id);persist=true}catch{persist=false;alert(T('Układ tylko na tę sesję.|Layout for this session only.|Макет лише для цього сеансу.'))}
 paintSettings();render()
}}
})();

const refresh250=(()=>{
const icons={eye:'M2 12Q12 -3 22 12Q12 27 2 12ZM15 12A3 3 0 1 1 9 12A3 3 0 1 1 15 12',bell:'M4 17H20L18 14V9A6 6 0 0 0 6 9V14ZM10 20Q12 22 14 20',set:'M3 5H12M18 5H21M3 12H6M12 12H21M3 19H13M19 19H21M18 5a3 3 0 1 1-6 0a3 3 0 1 1 6 0M12 12a3 3 0 1 1-6 0a3 3 0 1 1 6 0M19 19a3 3 0 1 1-6 0a3 3 0 1 1 6 0',cal:'M7 2V6M17 2V6M3 9H21M6 4H18Q21 4 21 7V18Q21 21 18 21H6Q3 21 3 18V7Q3 4 6 4M8 13h1m3 0h1m3 0h1m-9 4h1m3 0h1',chart:'M4 20V12Q4 11 5 11H7V20ZM11 20V4H14V20ZM18 20V8H21V20Z',plus:'M4 12H20M12 4V20',goal:'M21 12A9 9 0 1 1 12 3M17 12A5 5 0 1 1 12 7M12 12L21 3M17 3V7H21',calc:'M6 2H18Q20 2 20 4V20Q20 22 18 22H6Q4 22 4 20V4Q4 2 6 2M8 7H16M8 12H8.2M12 12H12.2M16 12H16.2M8 16H8.2M12 16H12.2M16 16H16.2',left:'M15 5L8 12 15 19',right:'M9 5L16 12 9 19',down:'M5 9L12 16 19 9',time:'M22 12A10 10 0 1 1 2 12A10 10 0 1 1 22 12M12 6V12L16 14',wallet:'M21 9V7H5Q2 7 3 5L17 2V7M3 5V18Q3 21 6 21H21V16M22 11H16V16H22Z',play:'M6 4L20 12 6 20Z',edit:'M3 21L4 16 17 3 21 7 8 20ZM14 6L18 10',up:'M5 19L19 5M6 5H19V18',check:'M4 12L10 18 20 6'}
const i=(n,s='')=>'<svg class="ic '+s+'" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+icons[n]+'"/></svg>',sm=n=>i(n,'small'),tag=t=>'<div class="tag">'+t+'</div>',row=t=>'<div class="row">'+t+'</div>',pill=t=>'<span class="pill">'+t+'</span>',right=sm('right'),sp='<div class="sp"></div>';
function landscape(n){
const colors=[['42113c','ec4d77','ffaf51','9b2355','511342','270e2b'],['411c50','e77079','ffd697','bf506b','77285f','401436'],['311541','a14b84','ff9191','623c98','3b2b72','17142f'],['4f1d3e','f35b51','ffb732','af3849','601f3a','24121d'],['36153a','c55478','ffc58b','993559','541c48','210f29'],['441439','e54d6e','ffb358','be3759','702053','240d2c']][n-1]
const [a,b,c,d,e,f]=colors,y=[66,183,187,49,164,203][n-1],r=[48,59,48,40,52,68][n-1],h=[163,300,330,108,280,395][n-1],x=[296,290,305,296,300,281][n-1]
const id=v=>'url(#'+v+n+')',grad=(v,arr,hor=false)=>'<linearGradient id="'+v+n+'" x2="'+(+hor)+'" y2="'+(+!hor)+'">'+arr.map((col,i)=>'<stop offset="'+i/(arr.length-1)+'" stop-color="#'+col+'"/>').join('')+'</linearGradient>'
let z='<svg class="land" viewBox="0 0 390 '+h+'" preserveAspectRatio="none"><defs>'+grad('a',[a,b,c,f])+grad('s',['ffe985','ffbd50','ff7466'])+grad('l',[f+'ed',f+'85',f+'00',f+'00'],true)+grad('m',[e,f])+'</defs><rect width="390" height="'+h+'" fill="'+id('a')+'"/>'
for(let j=0;j<39;j++)z+='<circle cx="'+((j*79+19)%390)+'" cy="'+(j*j%(y-10)+3)+'" r="'+(j%3*.38+.24)+'" fill="#ffffff85"/>'
z+='<g transform="translate('+x+' '+y+')"><circle r="'+(r+20)+'" fill="#ffca7417"/><circle r="'+(r+9)+'" fill="#ffdc961a"/><circle r="'+r+'" fill="'+id('s')+'"/><path d="M-'+r*.55+' -'+r*.45+'L0 0 '+r*.58+' -'+r*.47+'" stroke="#511433" stroke-width="4" fill="none" stroke-linecap="round"/><circle r="5" fill="#511433"/></g>'
for(let j=0;j<7;j++)z+='<path d="M'+(j*83%400)+' '+(y-r*.88+j*r*.25)+'q32 -4 75 0" fill="#ffeac052"/>'
for(let k=0;k<3;k++){
let points=['0,'+(h+6)]
for(let j=0;j<41;j++){let v=y+([1,5,6].includes(n)?13:0)+r*(.03+.30*k)+Math.sin(j*.35+n+k)*10+Math.cos(j*.76+n*2+k)*6+Math.sin(j*4)*2
if(n===6||n===2)v+=Math.max(0,1-Math.abs(j-29)/7)*13
points.push(j*10+','+v)}
z+='<polygon points="'+points.join(' ')+' 400,'+(h+6)+'" fill="'+(k===2?id('m'):'#'+[d,e][k])+'"/>'
}
if([2,5,6].includes(n)){
z+='<path d="M0 '+(y+34)+'H390V'+h+'H0Z" fill="'+id('m')+'"/>'
for(let j=0;j<26;j++)z+='<rect x="'+(x-37+j*17%59)+'" y="'+(y+35+j*2.7)+'" width="'+(j*13%40+8)+'" height="1" rx="1" fill="#ffd39566"/>'
for(let j=0;j<55;j++){let u=j*4+172,hi=8+Math.sin(j*23)*7+Math.pow(Math.abs(u-287)/110,2)*45;if(u>241&&u<337)continue
z+='<path d="M'+u+' '+(y+47)+'l5 -'+hi+' 5 '+hi+'Z" fill="#'+f+'"/>'}
z+='<path d="M0 '+(y+35)+'H219l50 18 42 3 48 -13 31 -6V'+h+'H0Z" fill="#'+f+'"/>'
}
return z+'<rect width="390" height="'+h+'" fill="'+id('l')+'"/></svg>'}

const stats=a=>'<div class="stats">'+[0,2,4].map(k=>'<div><small>'+a[k]+'</small><b>'+a[k+1]+'</b></div>').join('')+'</div>';
const css="\n\n*{box-sizing:border-box}:host{margin:0;background:#100c19;color:#fff;font:14px I,sans-serif;letter-spacing:-.3px}main{--bg:#130d1c;--fg:#fff9fc;--a:#ffae71;--mut:#c3b4cf;--card:#291d35;--on:#2a1025;--line:#ffffff1a;--b:#73dfba;color:var(--fg);width:390px;height:844px;position:relative;overflow:hidden;padding:0 18px;background:var(--bg);isolation:isolate}svg,img{flex-shrink:0;display:block}.row,header,nav,.tag,.center,.bar,.title,.cta,.dock{display:flex;align-items:center;gap:8px}.row,header,nav,.bar,.title{justify-content:space-between}.center,.cta,.dock{justify-content:center}header{height:60px;font-size:20px;letter-spacing:-.8px;font-weight:780}header img{width:34px;border-radius:11px}.tag{gap:9px}.tools{gap:17px}.bar{height:42px;padding:4px 10px 0;font-weight:700;font-size:15px}.bar .tag{gap:6px}.ic{height:21px;width:21px}.small{height:16px;width:16px}.box{background:var(--card);border-radius:23px;border:1px solid var(--line);padding:17px}small,.sub{color:var(--mut);font-weight:500;font-size:13px;letter-spacing:-.18px}b{font-weight:680}.title{font-weight:730;font-size:19px;letter-spacing:-.6px}.accent{color:var(--a)}.big{font-size:37px;font-weight:760;letter-spacing:-1.6px;line-height:1.2}.coin{font-size:.64em;letter-spacing:-.6px;font-weight:600}.pill,.round{padding:7px 12px;border-radius:30px;font-weight:610;font-size:12px;background:var(--line);display:inline-flex;align-items:center;gap:5px}.round{padding:8px;justify-content:center}.stats{display:grid;grid-template-columns:repeat(3,1fr);margin-top:16px;padding-top:14px;border-top:1px solid var(--line)}.stats div+div{padding-left:14px;border-left:1px solid var(--line)}.stats small{font-size:12px}.stats b{font-size:17px;display:block;margin-top:4px}\nnav{position:absolute;bottom:0;left:0;right:0;height:85px;background:var(--bg);border-top:1px solid var(--line);padding:0 10px 15px;z-index:2;gap:0}nav>div{text-align:center;width:20%;font-size:10px;font-weight:550;letter-spacing:-.1px;color:var(--mut)}nav svg{margin:0 auto 5px}nav>div.active{color:var(--a)}.add{color:var(--fg);font-weight:660}.add i{display:flex;justify-content:center;align-items:center;width:52px;height:52px;border-radius:18px;margin:-20px auto 4px;background:var(--a);color:var(--on);box-shadow:0 0 0 5px var(--bg)}.add svg{height:27px;width:27px;margin:0}nav:after{content:'';position:absolute;bottom:8px;left:130px;width:130px;height:5px;background:var(--fg);border-radius:8px}\n.grid{display:grid;grid-template-columns:repeat(7,1fr);text-align:center;align-items:center}.grid>div{display:flex;flex-direction:column;justify-content:center;align-items:center;font-size:15px;font-weight:550;position:relative;gap:4px}.grid .wd{font-size:11px;font-weight:600;color:var(--mut);height:26px}.date{height:39px}.date:after,.dot{content:'';width:5px;height:5px;background:transparent;border-radius:100%}.worked:after,.worked.dot{background:var(--b)}.plan:after,.plan.dot{background:var(--a)}.today{background:var(--a);border-radius:14px;color:var(--on);font-weight:780!important}.today:after{background:var(--on)}.out{opacity:.35}.legend{gap:16px;font-size:11px;color:var(--mut)}.legend .tag{gap:5px}.legend i{width:7px;height:7px}.sun{position:absolute;inset:0;width:100%;height:100%;z-index:-1}.hero{position:relative;isolation:isolate;overflow:hidden}main{padding:0 16px;--bg:#160e20;--card:#291b35;--mut:#cebfd6;--line:#ffffff1a;--a:#ffb877;--b:#89ecc2;background:var(--bg)}\nheader{height:52px;font-size:19px}header img{width:32px}.tools{gap:16px}.bar{height:39px}.box{padding:15px 16px}.small{height:17px;width:17px}nav{height:81px;background:var(--bg)}.add i{border-radius:50%}.land{position:absolute;inset:0;width:100%;height:100%;z-index:-1}.topArt{position:absolute;inset:0 0 auto;z-index:-1;height:310px}.glass{background:#ffffff1a;backdrop-filter:blur(16px);border:1px solid #ffffff24}.label{display:flex;align-items:center;font-size:13px;font-weight:550;gap:4px}.big{font-size:36px;margin-top:3px;letter-spacing:-1.55px}.coin{font-size:.68em}.stats{margin-top:12px;padding-top:10px}.stats b{font-size:16px;margin-top:2px}.stats small{font-size:12px}.title{font-size:18px}.cal{display:grid;grid-template-columns:repeat(7,1fr);gap:4px;margin:9px 0 12px}.cal div{display:flex;flex-direction:column;justify-content:center;align-items:center;height:45px;font-size:15px;font-weight:620;gap:2px;border-radius:12px}.cal small{font-size:10px;color:inherit;font-weight:650;letter-spacing:-.3px}.cal .hd{height:20px;font-size:11px;color:var(--mut);font-weight:550}.cal .muted{opacity:.28}.cal .w{color:var(--b);background:#78e3bf19}.cal .p{color:var(--a);background:#ffac6e18}.cal .now{color:var(--on);background:var(--a);font-weight:800}.legend{gap:15px}.legend .dot{width:6px;height:6px}.go{background:var(--a);color:var(--on);padding:11px 15px;border-radius:14px;font-weight:700;gap:5px;font-size:14px}.period{font-size:18px;font-weight:730;letter-spacing:-.6px}.period .tag{gap:13px}.shift{display:flex;align-items:center;justify-content:space-between;gap:8px}.shift b{display:block;font-size:18px;margin-top:3px}.shift small{font-size:12px}.shift .round{height:41px;width:41px;border-radius:14px;color:var(--a)}.pad{height:12px}.grip{height:4px;width:40px;margin:0 auto 13px;background:var(--line);border-radius:8px}.lower{margin:0 -16px;border-radius:27px 27px 0 0;padding:11px 17px 30px;background:var(--bg)}.meta{display:flex;gap:9px;align-items:center;font-size:13px;font-weight:530}.meta i{height:4px;width:4px;border-radius:50%;background:currentColor;opacity:.5}.k1{background:linear-gradient(180deg,#29142e,#140d20)}.k1 .hero{margin:8px 0 13px;padding:17px 18px 14px}.k1 .stats{margin-top:20px}.k1 .shift{margin-top:12px;padding:12px 14px}.k1 .cal div:not(.hd){height:47px}.k1 .box .period{margin-top:1px}\n.k2{--bg:#fffbf6;--card:white;--line:#44264119;--fg:#321e32;--mut:#756477;--a:#9b3760;--on:#fff;--b:#23785f}.k2 header,.k2 .bar,.k2 .skyPay{color:white}.k2 .skyPay{padding:14px 5px 0;height:147px;text-shadow:0 1px 7px #5e1f3a90}.skyPay .big{font-size:40px}.skyPay .meta{margin-top:10px}.k2 .cal{gap:5px;margin:10px 0 15px}.k2 .cal div:not(.hd){height:49px}.k2 .cal .w{background:#dff3ea;color:#1b6c56}.k2 .cal .p{background:#ffe5cf;color:#933f1f}.k2 .cal .now{background:var(--a);color:white}.k2 .legend .plan{background:#eb8748}.k2 .shift{padding:13px 15px;margin-top:16px;border:1px solid var(--line);box-shadow:0 5px 18px #3c23340b;background:white;border-radius:20px}.k2 .topArt{height:300px}\n.k3{--bg:#15142b;--card:#232340;--a:#d1b4ff;--mut:#c1bfdf;--b:#80e7d3}.k3 .topArt{height:330px}.k3 .skyPay{padding:20px 4px 0;height:139px}.k3 .big{font-size:40px}.k3 .stats{padding:0;margin:0;border:none}.k3 .glass{background:#211c3b9c;padding:15px 18px;border-radius:22px}.k3 .period{margin-top:22px}.k3 .cal{margin:12px 0;gap:5px}.k3 .cal div:not(.hd){height:52px}.k3 .cal .p{background:#b294ff24}.k3 .box{margin-top:17px;padding:17px}.k3 .cta{height:45px;border-radius:14px;margin-top:15px}.k3 .shift b{font-size:24px}.k3 .shift small{font-size:14px}.k3 .shift .rightcol{text-align:right}.k3 .shift .rightcol b{font-size:19px}.k3 .legend{justify-content:flex-start}.k3 .list{padding:16px 3px}\n.k4{--bg:#141318;--a:#ffb477;--b:#a6e3c9;--card:#211e25;--mut:#bdb6c6}.k4 .hero{margin:8px 0 16px;padding:14px 16px;height:108px;border-radius:18px}.k4 .big{font-size:29px;display:inline-block}.k4 .meta{margin-top:6px;font-size:12px}.k4 .cal{margin:12px 0 14px;gap:4px}.k4 .cal div:not(.hd){height:64px;border-radius:12px;gap:3px;background:#ffffff06;border:1px solid var(--line)}.k4 .cal .w:not(.hd){background:#19302c;border-color:#94ebc52a}.k4 .cal .p:not(.hd){background:#382921;border-color:#f6af742a}.k4 .cal .now:not(.hd){background:var(--a)}.k4 .cal small{font-size:11px}.k4 .cal em{font-size:10px;font-weight:540;opacity:.88;font-style:normal}.k4 .shift{margin-top:15px;padding:12px 14px}.k4 .period .pill{color:var(--a)}\n.k5{--bg:#210f29;--card:#183237;--a:#92eccb;--b:#91e9c9;--mut:#adc9c6;--on:#12342c}.k5 .topArt{height:280px}.k5 .skyPay{height:123px;padding:9px 6px}.k5 .big{font-size:36px}.k5 .lower{padding-top:12px}.k5 .period{margin-bottom:13px}.k5 .stats{border:none;margin:0;padding:11px 15px 12px;background:#ffffff0b;border-radius:17px}.k5 .listday{display:grid;align-items:center;grid-template-columns:46px 1fr 74px;gap:14px;min-height:62px;padding:6px 6px}.daytag{display:grid;justify-items:center;gap:0;font-size:17px;font-weight:700;border-radius:13px;padding:4px}.daytag small{font-size:10px}.listday b{font-size:16px}.listday small{display:block;margin-top:2px;font-size:11px}.listday .r{text-align:right}.listday+.listday{border-top:1px solid var(--line)}.listday.on{margin:0 -3px;background:#234642;border:1px solid #91edc83d;border-radius:17px;padding:9px}.listday.on .daytag{background:var(--a);color:var(--on)}.listday.on small{color:inherit}.listday.on+.listday{border:none}.k5 .go{padding:10px}.k5 .cta{height:39px;margin-top:7px;background:#ffffff0d;color:var(--a);font-size:13px}\n.k6{--bg:#200f26;--a:#ffbc83;--b:#93ebd4;--mut:#dac4da}.k6 .topArt{height:395px}.k6 .skyPay{padding:10px 5px 0;height:159px}.k6 .big{font-size:41px}.k6 .shift{margin:0 0 12px;padding:12px 15px;border-radius:21px;background:#3e173799}.k6 .shift small{color:#fbe2e2}.k6.light .shift{color:#281a32;background:#fff9f5ed!important;text-shadow:none}.k6.light .shift small{color:#5d4561}.k6 .cal div:not(.hd){height:43px;gap:1px}.k6 .cal{margin:9px 0 11px;gap:4px}.k6 .cal .w,.k6 .cal .p{background:transparent}.k6 .cal .w small,.k6 .cal .p small{background:#80edd51e;color:var(--b);padding:2px 6px;border-radius:6px}.k6 .cal .p small{background:#ffad6f20;color:var(--a)}.k6 .cal .now{background:var(--a)}.k6 .cal .now small{color:var(--on);background:none}.k6 .lower{background:linear-gradient(#321b3b,#200f26);border-top:1px solid #ffffff29}.k6 .cal div:not(.now):not(.muted):not(.hd){color:white}\n.k3 .cta{color:var(--on);background:var(--a);font-weight:690;font-size:15px;margin-top:12px}.k3 .list{padding:10px 0}.k3 .list b{font-size:14px;white-space:nowrap}.k3 .list small{display:block;font-size:12px;margin-top:3px}.k3 .period{margin-top:16px}.k3 .box{margin-top:14px}.k3 .skyPay{height:133px}.k5 .go{font-size:13px;padding:10px 8px;gap:2px}.k5 .lower{padding-bottom:10px}.k5 .listday{min-height:60px}.k6 .cal div:not(.hd){height:49px}.k6 .cal{margin-top:13px}.k1 .cal div:not(.hd){height:49px}.k1 .hero{margin-top:10px}.k1 .cal small,.k6 .cal small{font-size:11px}\nmain.k2,main.k3,main.k4,main.k5{--bg:#180f21;--a:#ffb37c;--fg:#fff9fc;--line:#ffffff1a;--b:#86ebc7;--card:#2a1b34;--mut:#d2bfd9;--on:#2a1025}\n.k2 .topArt{height:266px}.portTitle{padding:10px 4px 0;height:100px;color:white}.portTitle h2{font-size:30px;margin:6px 0 0;letter-spacing:-1px}.credit{--mut:#703f3a;--line:#67312f30;background:linear-gradient(119deg,#ffe4bf,#ffab86);color:#441e2b;padding:15px 18px 14px;box-shadow:0 10px 32px #16082033}.credit .big{font-size:36px;margin-top:3px}.credit .stats{margin-top:5px}.credit .stats div+div{padding-left:10px}.credit .stats b{font-size:16px}.credit .stats small{color:#633138}.credit .curve{margin-top:6px;width:100%;height:64px}.debt{margin-top:13px;padding:15px 17px}.debt .title{font-size:19px}.debt .cta{font-weight:680;background:var(--a);color:var(--on);height:43px;border-radius:14px;margin-top:13px}.k2 .period{margin-top:15px}.k2 .week{margin-top:6px;gap:6px}.k2 .week>div{height:52px;font-weight:650;gap:3px;border-radius:14px}.k2 .week small{color:inherit;font-size:11px}.k2 .list{padding:9px 0}.k2 .list small{display:block;font-size:12px;margin-top:2px}.k2 .list b{font-size:15px}.k2 .list .tag{gap:12px}.k3 .cal .p{background:#ffad6e20}.k5 .listday.on{background:#432539;border-color:#ffc49144}.k5 .stats{background:var(--line)}\nmain.light{--bg:#fffaf6;--a:#943459;--mut:#776478;--card:#fff;--on:#fff;--line:#45203a1c;--b:#176b57;--fg:#311b31;background:#fffaf6}\n.light .cal .w,.light.k4 .cal .w:not(.hd){background:#dbf3e8;border-color:#d5e9df;color:#165a4b}.light .cal .p,.light.k4 .cal .p:not(.hd){background:#ffe5cf;color:#923f1e;border-color:#ffdfca}.light .cal .now,.light.k4 .cal .now:not(.hd){background:#96365c;color:white}.light .cal .muted{opacity:.55}.light .plan.dot{background:#df7831}.light .hero,.light .skyPay,.light .glass,.light .topArt~.skyPay{color:white;--mut:#eee0eb;--line:#ffffff26}.light .topArt~header,.light .topArt~.bar,.light:is(.k2,.k3,.k5,.k6) header,.light:is(.k2,.k3,.k5,.k6) .bar{color:white}.light.k3 .glass{background:#301634ca}.light.k6 .lower{background:#fffaf6}.light.k6 .cal div:not(.now):not(.muted):not(.hd){color:#382435}.light.k6 .cal div.w small{color:#125641}.light.k6 .cal .p small{color:#793219}.light.k6 .cal .now small{color:white}.light.k5 .listday.on{background:#ffecdf;border-color:#f8d3be}.light nav{background:#fffaf6}.light .box:not(.hero){box-shadow:0 6px 17px #3514280a}.light .credit{--mut:#603630;--line:#703b3825}.light .topArt{background:#351b34}.k6 .glass .go{color:#2c1122;background:#ffb67f}.k6 .glass{background:#34112fc9}.k3 .glass{--mut:#e4dbe8}.k6 .skyPay,.k3 .skyPay,.k5 .skyPay,.portTitle{text-shadow:0 1px 5px #300e2bd1}\n.k3 .glass{background:#281432dc!important;color:white}.light.k4 .period .pill,.light.k3 .rightcol .accent{color:var(--fg)}.k3 .period{position:relative;background:var(--bg);border-radius:16px;padding:8px 6px}[data-act=shift275]{min-height:44px;cursor:pointer}.listday.on [data-act=shift275]{display:grid;align-content:center}.listday.on .daytag{min-height:44px}[data-act=shift275]:focus-visible{outline:2px solid currentColor;outline-offset:2px;border-radius:8px}.k3 .topArt{height:286px;border-radius:0 0 23px 23px;overflow:hidden}.k3 .period{margin-top:24px}.k2 .list{padding-top:17px}.k2 .week{margin-top:10px}.k2 .period{margin-top:19px}\n:host{display:block;text-align:left;line-height:normal;font-synthesis:none}header .tools,header .tools [data-act]{touch-action:none}header [data-act=options][aria-expanded=true]:before{inset:-9px;border-radius:50%;background:#ffffff1a;box-shadow:inset 0 0 0 1px #ffffff42}\nmain{width:100%;height:auto;min-height:100dvh;overflow:visible}\n.bar{height:var(--inset250,max(9px,env(safe-area-inset-top)))}\nnav{position:fixed;left:50%;right:auto;transform:translateX(-50%);width:min(100%,510px);height:calc(66px + max(15px,env(safe-area-inset-bottom)));padding-bottom:max(15px,env(safe-area-inset-bottom));z-index:10}\nnav:after{display:none}\n[data-act]{cursor:pointer;touch-action:manipulation}\n[data-act]:focus-visible{outline:2px solid currentColor;outline-offset:1px}\n[data-act]:active{opacity:.74}\n.tools span,.period .tag>span:not(.pill){padding:9px;margin:-9px;position:relative}\nnav>div{min-height:44px;display:grid;align-content:center}\nmain.secondary{min-height:0}main.secondary header{color:var(--fg)!important}\n.stats>div,.cal>div,.listday>*{min-width:0;overflow-wrap:anywhere}\n.stats,.cal,.week{grid-template-columns:repeat(3,minmax(0,1fr))}\n.cal,.week{grid-template-columns:repeat(7,minmax(0,1fr))}\n.cal div:not(.hd){height:auto;min-height:45px}\n.cal div small,.cal div em{max-width:100%;text-align:center;line-height:1.13}\n.cal div small.long,.cal div em.long{font-size:9px!important;padding-inline:0!important}\n.k4 .hero{height:auto;min-height:108px}\n.meta{flex-wrap:wrap;row-gap:2px}\n.go,.pill{flex-shrink:0}.shift .tag{min-width:0}\n.big,.stats b,.title,.listday{overflow-wrap:anywhere}\n.stats b.long{font-size:13px}.big.long{font-size:26px}\n.k3 .list b{white-space:normal}\n.k5 .listday{height:auto}\n@media(max-width:365px){\nmain{padding-inline:10px}.lower{margin-inline:-10px;padding-inline:10px}\n.tools{gap:14px}.stats div+div{padding-left:6px}.stats b,.credit .stats b{font-size:14px}\n.period,.k2 .list b{font-size:14px}.period .tag{gap:9px}.pill{padding:7px}\n.meta{font-size:11px;gap:5px}.shift .round{display:none}.shift b,.k3 .shift b{font-size:16px}\n.cal div small,.cal div em{font-size:9px!important;padding-inline:1px!important}\n.k5 .listday b{font-size:13px}.k5 .listday{gap:6px}.go{font-size:12px;padding:10px}\n}\n.portTitle>span{display:flex;align-items:center;gap:9px}\n.period>.tag>.pill{margin:0;padding:7px 12px}\nmain:not(.secondary){min-height:calc(100dvh - 94px - env(safe-area-inset-bottom))}\nmain.secondary{isolation:auto}\n.k5 .listday.on .go{position:relative}\n@media(min-width:511px){nav{width:510px}}\nmain:not(.secondary){min-height:100dvh;padding-bottom:calc(94px + env(safe-area-inset-bottom))}\nnav>div{display:block;min-height:0;position:relative}\nnav>div:after{content:'';position:absolute;inset:-5px 0}\n.tools span,.period .tag>span:not(.pill){padding:0;margin:0}\n.tools span:before,.period .tag>span:not(.pill):before{content:'';position:absolute;inset:-9px -6px}\n.k4 .cal em.long{font-size:10px!important}\n.k4 .cal em{overflow-wrap:anywhere}\n.k4 .cal div:not(.hd){height:auto;min-height:64px}\n.k5 .listday b{overflow-wrap:anywhere}\n",modes={classic:1,wallet:2,schedule:3,detail:4,list:5,panorama:6};
let legacy=false,full=false,last='',step=0,root;
const cal=T('Kalendarz|Calendar|Календар'),today=T('Dziś|Today|Сьогодні'),hours=T('Godziny|Hours|Години'),write=T('Wpisz|Enter|Ввести'),planned=T('Plan|Plan|План'),done=T('Przepracowane|Worked|Відпрацьовано'),tom=T('Jutro|Tomorrow|Завтра');
const cap=s=>s[0].toLocaleUpperCase(appLang312)+s.slice(1);
const short276=new Intl.DateTimeFormat(appLang312,{day:'numeric',month:'short'}),monthDay276=new Intl.DateTimeFormat(appLang312,{day:'numeric',month:'long'}),weekday276=new Intl.DateTimeFormat(appLang312,{weekday:'long'});
const dm=d=>monthDay276.format(date(d)),weekday=d=>weekday276.format(date(d));
const wd=T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' ');
const dow=d=>(date(d).getDay()+6)%7;
const cash=v=>money(v).replace(/[.,]00 /,' ').replace(/^(\d)(\d{3}) /,'$1 $2 ');
const dur=n=>n%60?Math.floor(n/60)+':'+pad(n%60):duration(n).split(' 00 ')[0];
const attr=(a,l='')=>' data-act="'+a+'" role="button" tabindex="0"'+(l?' aria-label="'+l+'"':'');
const link=(a,t,l)=>'<span'+attr(a,l)+'>'+t+'</span>';
// Device controls use the same commands as the full settings screen.
function setupControls251(){
 const paths=['M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0','M5 10h14v11H5zM8 10V7a4 4 0 0 1 8 0v3M12 14v3','M13 21a9 9 0 1 1 8-10q0 4-4 4h-3q-2 0-1 3t-2 3M7 11h.5M10 7h.5M15 8h.5','M3 4h18v16H3zM3 10h18M11 10v10','M20 21a8 7 0 0 0-16 0M16 7a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M7 3h10v6a5 5 0 1 1-10 0zM7 5H3q0 7 5 7m9-7h4q0 7-5 7M12 14v6m-5 1h10','M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.6 4.6 0 0 1-1 9zM9 13l2 2 4-4','M12 2l8 3v6q0 6-8 11-8-5-8-11V5zM9 11l2 2 4-4','M5 12h.2M12 12h.2M19 12h.2','M6 9l6 6 6-6','M9 6l6 6-6 6','M20 15A9 9 0 0 1 9 4a9 9 0 1 0 11 11Z']
const icon=n=>'<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="'+(n===8?3.5:1.8)+'" stroke-linecap="round" stroke-linejoin="round"><path d="'+paths[n]+'"/></svg>'
paths[5]='M12 2l1.5 2.4 3-.8 1 3 3 .6-.4 3L22 12l-2 2 .4 3-3 .6-1 3-3-.8L12 22l-1.6-2.2-3 .8-1-3-3-.6.5-3L2 12l2-2-.5-3 3-.6 1-3 3 .8zM15.5 12a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0'
paths[12]='M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.6 4.6 0 0 1-1 9z';
 const dlg=document.createElement('dialog');dlg.id='controls251';
 const title=T('Centrum sterowania|Control center|Центр керування');
 dlg.setAttribute('aria-label',title);
 const ui=document.createElement('div');
 dlg.append(ui);document.body.append(dlg);
 const shadow=ui.attachShadow({mode:'open'});
 const labels={light:'Tryb jasny|Light mode|Світла тема',lock:'Zablokuj|Lock|Блокувати',themes:'Motywy|Themes|Теми',layout:'Układ|Layout|Макет',privacy:'Prywatność|Privacy|Приватність',settings:'Ustawienia|Settings|Налаштування'};
 const cloud=T('Konto i chmura|Account and cloud|Обліковий запис і хмара');
 const keys=Object.keys(labels);
 shadow.innerHTML='<style>'+"*{box-sizing:border-box}\n.wrap{--line:#ffffff24;--ink:#fff9fc;--soft:#f4deef;--accent:#ffbf88;--green:#99efd6;--surface:linear-gradient(135deg,#662e49d9,#301c3bf5 80%);--glass:linear-gradient(140deg,#ffffff21,#ffedff0b);position:fixed;inset:0;display:flex;justify-content:center;align-items:flex-start;color:var(--ink);font:14px I,system-ui,sans-serif;letter-spacing:-.3px;--progress:0;touch-action:none}\n.light{--surface:linear-gradient(135deg,#fff1eadf,#fffaf5f7);--glass:linear-gradient(140deg,#ffffffff,#fff2f4b8);--accent:#99355b;--green:#11604a;--soft:#624357;--line:#7a134e25;--ink:#381c38}\n.shade{position:absolute;inset:var(--top) 0 0;background:linear-gradient(#2c0f1f00,#180d2344 23%,#11091c92);backdrop-filter:blur(4px);-webkit-backdrop-filter:blur(4px);opacity:var(--progress)}\n.slot{position:absolute;top:var(--top);width:min(100%,510px);overflow:hidden;padding:7px max(14px,env(safe-area-inset-right)) 30px max(14px,env(safe-area-inset-left));pointer-events:none}\n.sheet{pointer-events:auto;background:var(--surface);border:1px solid var(--line);border-radius:29px;padding:20px 11px 6px;backdrop-filter:blur(22px) saturate(1.3);-webkit-backdrop-filter:blur(22px) saturate(1.3);box-shadow:inset 0 1px 1px #fff3,0 8px 26px #1c001a26;transform-origin:84% top;transform:translateY(calc((var(--progress) - 1)*110%)) scale(calc(.9 + var(--progress)*.1));opacity:calc(var(--progress)*2);max-height:calc(100dvh - var(--top) - 14px - env(safe-area-inset-bottom));overflow:auto;overscroll-behavior:contain}\n.wrap:not(.moving) .sheet{transition:transform .28s cubic-bezier(.18,.83,.25,1.04),opacity .18s}\n.wrap:not(.moving) .shade{transition:opacity .22s}\n.grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px 0}\nbutton{color:inherit;background:none;border:0;padding:0;letter-spacing:inherit;font:inherit;cursor:pointer;touch-action:none}\nbutton:focus-visible{outline:2px solid currentColor;outline-offset:1px;border-radius:12px}\nbutton:active{opacity:.74}\n.grid button{display:flex;flex-direction:column;align-items:center;gap:6px;min-width:0;font-size:12px;font-weight:580;overflow-wrap:anywhere}\nsvg{width:25px;height:25px;flex-shrink:0;display:block}\n.bubble{display:grid;place-items:center;width:57px;height:57px;border-radius:50%;border:1px solid var(--line);background:var(--glass);box-shadow:inset 0 1px 1px #fff3,0 8px 26px #1c001a26;color:var(--accent)}\n[data-key=\"light\"] .bubble{background:linear-gradient(130deg,#ffe6bc,#ffa576);color:#441529}\n[data-key=\"lock\"] .bubble{background:linear-gradient(135deg,#b6f9e3,#73d7c5);color:#17373a}\n.sync{display:flex;align-items:center;text-align:left;gap:6px;min-height:44px;width:calc(100% - 16px);border-top:1px solid var(--line);margin:15px 8px 0;font-size:12px;color:var(--soft)}\n.sync svg{width:18px;height:18px}.sync span{flex:1}.sync small{font-size:11px;white-space:nowrap;opacity:.92}\n.sync[data-state=ok] svg{color:var(--green)}.sync:is([data-state=warning],[data-state=error]) svg{color:var(--accent)}\n.sync svg:last-child{width:13px}\n.close{display:grid;place-items:center;width:100%;height:22px;margin-top:-3px}\n.close:after{content:'';height:4px;width:39px;border-radius:5px;background:currentColor;opacity:.32}\n@media(max-height:440px){.sheet{padding-top:10px}.grid{gap:7px}.bubble{height:42px;width:42px}.grid button{gap:3px}.sync{margin-top:7px;min-height:36px}.close{height:16px}}\n@media(max-height:310px){.grid{grid-template-columns:repeat(6,1fr)}.sheet{padding:7px 3px}.grid button{font-size:10px}}\n@media(prefers-reduced-motion:reduce){.wrap .sheet,.wrap .shade{transition:none!important}}\n"+'</style><div class="wrap"><div class="shade"></div><div class="slot"><div class="sheet"><div class="grid">'+keys.map((k,j)=>'<button type="button" data-key="'+k+'"><span class="bubble">'+icon([0,1,2,3,7,5][j])+'</span><span>'+T(labels[k])+'</span></button>').join('')+'</div><button class="sync" data-key="sync" type="button">'+icon(6)+'<span aria-live="polite"></span><small></small>'+icon(10)+'</button><button type="button" class="close" data-key="close" aria-label="'+T('Zamknij|Close|Закрити')+'"></button></div></div></div>';
 const find=s=>shadow.querySelector(s),wrap=find('.wrap'),sheet=find('.sheet'),sync=find('.sync');
 const trigger=()=>root.querySelector('[data-act=options]');
 const button=k=>find('[data-key='+k+']');
 sync.querySelector('small').textContent=window.latest203.version;
 let timer,drag,progress=0,closing=false,blockClick=0;
 function status(){
  if(!dlg.open)return;
  const [kind,name]=window.System612.stateSync();
  const text=!navigator.onLine&&kind==='local'?'Offline · '+name:name;
  const node=sync.querySelector('span');
  if(node.textContent!==text){node.textContent=text;sync.setAttribute('aria-label',cloud+' · '+text)}
  sync.dataset.state=kind;
  sync.firstElementChild.firstElementChild.setAttribute('d',paths[kind==='ok'?6:12]);
 }
 function repaint(){
  const light=document.querySelector('main').dataset.cards43==='light';
  wrap.classList.toggle('light',light);
  button('light').firstElementChild.innerHTML=icon(light?11:0);
  button('light').lastElementChild.textContent=light?T('Tryb ciemny|Dark mode|Темна тема'):T(labels.light);
  button('lock').lastElementChild.textContent=lockRecord?T(labels.lock):T('Ustaw PIN|Set PIN|Задати PIN');
  const header=root.querySelector('header');
  const top=Math.max(0,Math.min(header.getBoundingClientRect().bottom,window.innerHeight-226));
  wrap.style.setProperty('--top',top+'px');
  trigger().setAttribute('aria-expanded','true');
  status()
 }
 function paint(p,tracking=false){
  progress=Math.max(0,Math.min(1,p));wrap.classList.toggle('moving',tracking);wrap.style.setProperty('--progress',progress)
 }
 function reset(){
  clearTimeout(timer);drag=null;closing=false;trigger()?.setAttribute('aria-expanded','false');
  document.documentElement.classList.remove('controlsOpen251');paint(0,true)
 }
 function hide(now=false){
  if(!dlg.open)return;
  drag=null;closing=true;paint(0);
  const end=()=>{dlg.close();reset()};
  if(now||!UI274.motion())end();else timer=setTimeout(end,280)
 }
 function show(tracking=false){
  if(dlg.open||busy||document.querySelector('dialog[open]')||document.body.matches('.guarded,.locked191')||!trigger())return false;
  refreshLock();clearTimeout(timer);closing=false;
  paint(0,true);dlg.showModal();document.documentElement.classList.add('controlsOpen251');
  repaint();sheet.getBoundingClientRect();
  if(!tracking)paint(1);return true
 }
 dlg.addEventListener('cancel',e=>{e.preventDefault();hide()});
 dlg.addEventListener('close',()=>{if(!dlg.open)reset()});
 const hooks={
  themes:()=>$('studioBtn').click(),layout:()=>views248.choose(),privacy:()=>$('privacyBtn').click(),settings:()=>$('options').click(),
  sync:()=>{if(conflictRow||window.E2EE182?.locked)$('syncLabel').click();else window.System612.account()},
  lock:()=>{refreshLock();$(lockRecord?'nowLock':'setPin').click()}
 };
 shadow.addEventListener('click',e=>{
  if(closing||performance.now()<blockClick&&e.detail)return;
  const k=e.target.closest('button')?.dataset.key;
  if(!k){if(!e.target.closest('.sheet'))hide();return}
  if(k==='close')return hide();
  if(k==='light'){$('cards43').click();render();repaint();return}
  if(busy||exiting)return;
  hide(true);hooks[k]?.()
 });
 // Start only inside the app header. The system edge remains available to iOS.
 function down(e){
  if(!e.isPrimary||e.button!==0||closing||drag)return;
  const fromBar=e.currentTarget===root;
  if(fromBar&&(!e.target.closest('header .tools')||dlg.open))return;
  drag={id:e.pointerId,x:e.clientX,y:e.clientY,t:performance.now(),fromBar,active:false}
 }
 function movePointer(e){
  if(!drag||e.pointerId!==drag.id)return;
  const dy=e.clientY-drag.y,dx=e.clientX-drag.x;
  if(!drag.active){
   if(Math.max(Math.abs(dy),Math.abs(dx))<7)return;
   if(Math.abs(dx)>Math.abs(dy)||(drag.fromBar?dy<0:dy>0)){drag=null;return}
   if(drag.fromBar&&!show(true)){drag=null;return}
   drag.active=true;wrap.setPointerCapture(e.pointerId)
  }
  paint((drag.fromBar?0:1)+dy/sheet.offsetHeight,true)
 }
 function up(e){
  if(!drag||drag.id!==e.pointerId)return;
  const {active,fromBar,t,y}=drag;drag=null;
  if(!active)return;
  blockClick=performance.now()+300;
  const fast=Math.abs(e.clientY-y)>28&&performance.now()-t<320;
  const expand=e.type==='pointercancel'?!fromBar:fast?e.clientY>y:progress>=.5;
  if(expand)paint(1);else hide()
 }
 root.addEventListener('pointerdown',down);wrap.addEventListener('pointerdown',down);
 for(const [name,fn] of [['pointermove',movePointer],['pointerup',up],['pointercancel',up]])window.addEventListener(name,fn,true);
 root.addEventListener('click',e=>{if(e.detail&&performance.now()<blockClick){e.stopImmediatePropagation();e.preventDefault()}},true);
 window.addEventListener('resize',()=>{if(dlg.open&&trigger())repaint()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide(true)});
 new MutationObserver(()=>{if(dlg.open&&document.body.matches('.guarded,.locked191'))hide(true)}).observe(document.body,{attributes:true,attributeFilter:['class']});
 return {show,hide,status,update(){if(dlg.open){if(trigger()&&!legacy)repaint();else hide(true)}}}
}
let controls251;

function menu(pick){
 const m=document.createElement('dialog');m.id='menu250';
 const add=(name,fn)=>{const b=document.createElement('button');b.textContent=name;b.onclick=()=>{m.close();fn()};m.append(b)};
 m.onclose=()=>m.remove();document.body.append(m);
 add('×  '+T('Zamknij|Close|Закрити'),()=>{});
 if(pick){
  const inp=document.createElement('input');inp.type='month';inp.value=M();inp.setAttribute('aria-label',cal);m.append(inp);
  add(T('Pokaż miesiąc|View month|Показати місяць'),()=>navigate(inp.value+'-01'));
  add(today,()=>navigate(day()))
 }else{
  if(on('plan'))add(T('Grafik|Schedule|Графік'),()=>guard(()=>plan()));
  add('Smart Scan',()=>guard(()=>scanHome126()));
  add(T('Wszystkie narzędzia i kafelki|All tools and tiles|Усі інструменти та плитки'),()=>{legacy=true;switch3('calendar');render()})
 }
 m.showModal()
}
function navigate(d){if(validDate(d)){returnToday280?.(null);selected=d;render()}}
function today280(){
 const from=selected,host=$('shell250'),layout=$('calendar26').dataset.layout248;
 const home=()=>selected===from&&page3==='calendar'&&!legacy&&!exiting&&!stopped&&!recovering645&&!conflictRow&&!document.hidden&&
  host?.parentElement?.classList.contains('has250')&&$('calendar26').dataset.layout248===layout&&
  !document.querySelector('dialog[open],main[data-dock256]')&&!document.body.matches('.locked191,.guarded');
 if(from===day()||!home())return;
 if(busy)returnToday280?.(home);else navigate(day())
}
function shift(n){
 if(step)return navigate(move(selected,n*step));
 const d=date(M()+'-01');d.setMonth(d.getMonth()+n);
 navigate(iso(d).slice(0,8)+pad(Math.min(date(selected).getDate(),new Date(d.getFullYear(),d.getMonth()+1,0).getDate())))
}
function single275(s){
 const parts=days[s]||[],r=parts[0]?.r;
 return !masked&&parts.length===1&&r?.day===s&&r.b>=r.a&&!r.only50?r:null
}
function activate(e){
 const a=e.target.closest('[data-act]')?.dataset.act;if(!a)return;
 if(e.type==='keydown'){if(!['Enter',' '].includes(e.key))return;e.preventDefault()}
 if(a==='today')return today280();
 if(busy){returnToday280?.(null);return}
 if(a==='shift275'){
  const source=e.target.closest('[data-act]');
  if(exiting||!source.isConnected||source.dataset.date!==selected||document.body.matches('.locked191,.guarded')||document.querySelector('dialog[open]'))return;
  const r=single275(selected);
  Day254.from(source,()=>r?openEdit(r,{rev:state.rev}):pick253());return
 }
 if(a.startsWith('day:')){if(validDate(a.slice(4))){Day254.from(e.target.closest('[data-act]'),()=>{if(selected!==a.slice(4))navigate(a.slice(4));pick253()})}return}
 if(['calendar','stats','goals','math'].includes(a)){switch3(a);return}
 if(a==='mine268')return MyWork268.enter(e.target.closest('[data-act]'));
 if(a==='options'){controls251.show();return}
 if(a==='passport'){$('profileButton621').click();return}
 if(['eye','bell','add'].includes(a)){$(a).click();if(a==='eye')refresh();return}
 const fn={month:()=>menu(true),prev:()=>shift(-1),next:()=>shift(1),toggle:()=>{full=!full;render()},report:()=>guard(()=>pay255.open(e.target.closest('[data-act]'))),paid:()=>guard(()=>item('paid',-1,()=>report())),edit:()=>openEdit()};
 fn[a]?.()
}
function mount(){
 const host=document.createElement('div');host.id='shell250';
 $('calendarBtn').addEventListener('click',e=>{
  if(e.isTrusted&&!e.defaultPrevented)today280()
 },true);
 const back=document.createElement('button');back.id='return250';back.textContent=T('Wróć do prostego widoku|Back to simple view|До простого вигляду');back.onclick=()=>{legacy=false;switch3('calendar');render()};
 $('goals3').before(host,back);
 const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style');style.textContent=css+'[data-new280]{position:relative}[data-new280]::after{content:"";position:absolute;top:3px;right:-5px;width:8px;height:8px;border-radius:50%;background:var(--a);box-shadow:0 0 0 2px var(--bg);pointer-events:none}.k6 .skyPay [data-act=report] .big::after{content:"";display:inline-block;width:8px;height:8px;vertical-align:middle;border:solid currentColor;border-width:0 2px 2px 0;margin:-6px 0 0 13px;transform:rotate(45deg)}.k6 .skyPay [aria-expanded=true] .big::after{transform:rotate(225deg);margin-top:5px}';root=document.createElement('main');shadow.append(style,root);
 controls251=setupControls251();
 root.addEventListener('click',activate);root.addEventListener('keydown',activate);
 let start;
 root.addEventListener('touchcancel',()=>start=null,{passive:true});
 root.addEventListener('touchstart',e=>{start=e.touches.length===1&&e.target.closest('.cal,.week,.listday')?e.touches[0]:null},{passive:true});
 root.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;start=null;if(Math.abs(x)>Math.max(58,Math.abs(y)*2))shift(x<0?1:-1)},{passive:true})
}
const land=new Map();
function paint272(node,l){
 const f={...default32,...l.fx32},id=f.theme===-1?l.art:f.theme+26;
 const target=node.querySelector('.topArt,.hero');if(!target)return;
 const key=JSON.stringify([document.body.dataset.cardsChoice274,id,l.color,l.radius,l.theme,f.glass,l.frames032?.[id]]);
 const unchanged=target.dataset.paint272===key&&target.photo272===l.photo;
 if(unchanged&&!target.refreshBoxes276)return;
 target.refreshBoxes276=false;
 node.querySelectorAll('.box,.glass,.shift').forEach(e=>{e.style.borderRadius=[8,20,30][l.radius]+'px';if(e.matches('.glass,.box:not(.hero):not(.credit)'))e.style.background='color-mix(in srgb,var(--card) '+f.glass+'%,transparent)'});
 if(unchanged)return;
 target.dataset.paint272=key;target.photo272=l.photo;
 const st=node.style;
 st.setProperty('--a',l.color);st.setProperty('--on',parseInt(l.color.slice(1,3),16)*.299+parseInt(l.color.slice(3,5),16)*.587+parseInt(l.color.slice(5),16)*.114>146?'#190f20':'white');
 const pick=document.body.dataset.cardsChoice274;
 node.classList.toggle('light',pick==='auto'||!pick?l.theme===4:pick==='light');

 const orig=target.querySelector('.land');if(!orig)return;
 target.querySelector('.skin272')?.remove();orig.style.display=id===18?'':'none';
 if(id===18)return;
 const layer=document.createElement('div');
 layer.className='skin272';layer.style.cssText='position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:-1;background:linear-gradient(160deg,#190f25,'+l.color+' 135%)';
 layer.innerHTML=id<26?classicArt33(id):scene(id-26,'card');
 const img=layer.firstElementChild;
 if(img){
 img.style.cssText+=';position:absolute;inset:0;width:100%;height:100%;stroke:none;fill:black';
 if(img.tagName==='svg')img.setAttribute('preserveAspectRatio','xMaxYMid slice');
 if(!img.style.backgroundSize)img.style.backgroundSize='cover';
 if(!img.style.backgroundPosition)img.style.backgroundPosition='center';
 if(id===9&&l.photo)img.style.backgroundImage='url("'+l.photo+'")';
 Fit032.apply(img,Fit032.canonical(id),l.frames032||{});if(img.classList.contains('framed032'))img.style.transform='translate(var(--f32dx),var(--f32dy)) scale(var(--f32scale))';
 }
 const shade=document.createElement('div');shade.style.cssText='position:absolute;inset:0;background:linear-gradient(100deg,#140a21b8,transparent 90%),linear-gradient(transparent 65%,#130b1870)';layer.append(shade);target.append(layer)
}
function refresh(z){
 pay255.check();
 if(!state||!$('calendar26').dataset.layout248)return;
 if(!root)mount();
 const outer=$('shell250').parentElement,id=$('calendar26').dataset.layout248,n=modes[id];
 $('return250').hidden=!legacy;
 if(legacy||!n||window.Hub60?.safe){controls251.hide(true);outer.classList.remove('has250');root.lastHTML='';root.replaceChildren();return}
 if(last!==id){last=id;full=false}
 const home=page3==='calendar',light=outer.dataset.cards43==='light';
 $('calendarBtn').title=home&&selected!==day()?T('Wróć do dzisiaj|Go to today|До сьогодні'):cal;
 const head='<div class="bar"></div><header><div class="tag"'+attr('passport','Fajranto Passport')+'><img alt="" src="fajranto-180.png">Fajranto</div><div class="tag tools">'+link('eye',i('eye').replace('</svg>',masked?'<path d="M3 3L21 21"/></svg>':'</svg>'),$('eye').getAttribute('aria-label'))+link('bell',i('bell'),T('Powiadomienia|Notifications|Сповіщення'))+'<span aria-haspopup="dialog" aria-expanded="false"'+attr('options',T('Centrum sterowania|Control center|Центр керування'))+'>'+i('set')+'</span>'+'</div></header>';
 const nav='<nav>'+[cal,T('Statystyki|Stats|Статистика'),T('Dodaj|Add|Додати'),T('Cele|Goals|Цілі'),T('Kalkulator|Calculator|Калькулятор')].map((s,k)=>{
 const a=['calendar','stats','add','goals','math'][k];return '<div class="'+(k===2?'add':a===page3?'active':'')+'"'+attr(a)+(a===page3?' aria-current="page"':'')+'>'+(k===2?'<i>'+i('plus')+'</i>':i(['cal','chart','','goal','calc'][k]))+s+'</div>'}).join('')+'</nav>';
 const classes='k'+n+(light?' light':'')+(home?'':' secondary');if(root.className!==classes)root.className=classes;
 refresh.header=head;refresh.nav=nav.replace('<i>'+i('plus')+'</i>'+T('Dodaj|Add|Додати'),'<img src="fajranto-180.png" style="width:39px;border-radius:12px;display:block;margin:auto"> '+T('Menu ↑|Menu ↑|Меню ↑'));
 const summary268=home?window.MyWork268?.line(selected):'';
 const html=head+(home?content(n,z||summary(),true):'')+(summary268?'<div class="summary268" style="padding:11px 12px;margin:5px 0;border-radius:14px;background:#ae89c722;font-size:14px;font-weight:600;cursor:pointer"'+attr('mine268')+'>'+MyWork268.title+' · <span style="color:'+(light?'#096353':'#97f3d9')+'">'+summary268+'</span> ›</div>':'');
 if(root.lastHTML!==html||root.mode276!==n){
 const art=home&&root.mode276===n?root.querySelector('.land'):null;
 const keep=home&&root.mode276===n&&root.querySelector('.topArt');
 const cut=keep?html.indexOf('<div class="topArt"><i data-land276></i></div>'):-1;
 const hero=art&&root.head276===head&&art.closest('.hero');
 if(hero){
  const next=document.createElement('template');next.innerHTML=html.slice(head.length);
  const card=next.content.firstElementChild;
  card.querySelector('[data-land276]').remove();
  for(const child of [...hero.children])if(!child.matches('.land,.skin272'))child.remove();
  for(const child of [...card.children])hero.insertBefore(child,hero.querySelector('.skin272'));
  card.remove();while(hero.nextSibling)hero.nextSibling.remove();
  root.append(next.content);hero.refreshBoxes276=true
 }else if(cut===head.length&&root.head276===head){
  // Leave the active artwork and header mounted, including animated themes.
  while(keep.nextSibling)keep.nextSibling.remove();
  keep.insertAdjacentHTML('afterend',html.slice(cut+'<div class="topArt"><i data-land276></i></div>'.length));
  keep.refreshBoxes276=true
 }else{
  root.innerHTML=home&&!art?html.replace('<i data-land276></i>',()=>land.get(n)):html;
  const slot=root.querySelector('[data-land276]');
  if(slot&&art)slot.replaceWith(art)
 }
 root.mode276=n;root.head276=head;root.lastHTML=html;
 const row268=root.querySelector('.summary268'),anchor268=root.querySelector('.shift,.listday.on,.week,.cal');
 if(row268&&anchor268)anchor268.after(row268);
 root.querySelectorAll('.stats b,.big,.cal small,.cal em').forEach(el=>{if(el.textContent.length>(el.matches('.big')?12:el.matches('b')?9:5))el.classList.add('long')})}
 paint272(root,state.look);outer.classList.add('has250');controls251.update();B01.decorate280()
}
function content(n,z,live=false){
 if(!land.has(n))land.set(n,landscape(n));
 const art=live?'<i data-land276></i>':land.get(n),sky='<div class="topArt">'+art+'</div>',box=(t,c='')=>'<div class="box '+c+'">'+t+'</div>',lower=t=>'<div class="lower"><div class="grip"></div>'+t+'</div>';
 const now=day(),d=selected,k=M(),first=k+'-01',len=new Date(date(d).getFullYear(),date(d).getMonth()+1,0).getDate(),week=move(d,-dow(d)),month=cap(monthLabel(k));
 const ranges=new Map();
 function info(s){
 const m=s.slice(0,7);
 if(!ranges.has(m)){
 const data=new Map(),entry=t=>{if(!data.has(t))data.set(t,{real:[],plan:[]});return data.get(t)};
 const monthData=m===k?z:summary(m);data.summary=monthData;for(const p of monthData.pieces)entry(p.d).real.push(p);
 // Use the payroll projection for DST, overlaps and the split at midnight.
 if(on('plan'))for(const piece of P.planMonth(work(),m).pieces)entry(piece.d).plan.push(piece);
 ranges.set(m,data)
 }
 const {real=[],plan=[]}=ranges.get(m).get(s)||{},w=real.length>0,p=!w&&plan.length>0,slots=w?real:plan,mark=kinds[state.look.marks32?.[s]]||'';
 const uncertain=p&&plan.some(piece=>piece.r.uncertain233),mins=uncertain?0:slots.reduce((v,r)=>v+r.n,0),a=slots[0],t=!a?mark||T('Brak planu|No plan|Немає плану'):slots.length>1||a.r?.only50?dur(mins):clock(a.a)+' – '+(a.b===1440?'24:00':clock(a.b));
 let value='';
 if(w&&(n===4||n===5||n===3)&&!Driver15.fixedDay(s))value=dayValue(s,ranges.get(m).summary,real).replace(/[.,]00 /,' ');
 if(p&&!masked){
  const terms=plan.map(piece=>P.term(work(),piece.r.day));
  if(uncertain)value=T('Sprawdź godziny|Check times|Перевірте час');
  else if(!Driver15.fixedDay(s)&&terms.every(t=>t?.mode==='hour'&&!t.gross&&t.rate>0)){
   const sum=plan.reduce((v,piece,i)=>{
    const row={...piece.r,rate:terms[i].rate};
    return v+parts(row).find(x=>x.d===s).pay
   },0);
   value='≈ '+cash(sum)
  }
 }
 return {w,p,mark,mins,t,value,short:w?dur(mins):p?t.replace(/:00/g,'').replace(/ – /,'–'):mark}
 }
 const x=info(d),next=move(d,1),y=n===3?info(next):null,label=s=>(s===now?today+' · ':'')+weekday(s)+', '+dm(s);
 const net=T('Na rękę|Net pay|Нетто'),tips=T('Napiwki|Tips|Чайові'),time=T('Czas pracy|Hours|Час роботи'),daysLabel=T('Dni pracy|Workdays|Робочі дні'),amountLabel=z.tips?T('Na rękę bez napiwków|Net excluding tips|Нетто без чайових'):net;
 const amount=v=>'<div class="big">'+(z.estimated&&!masked?'≈ ':'')+cash(v).replace(/ (\S+)$/,' <span class="coin">$1</span>')+'</div>';
 const pay='<div'+attr('report')+'><div class="label">'+amountLabel+' '+right+'</div>'+amount(z.net)+'</div>';
 const meta='<div class="meta">'+dur(z.minutes)+' <i></i> '+z.days.size+(z.days.size===1?T(' dzień| day| день'):T(' dni| days| дн.'))+(z.tips?' <i></i> '+cash(z.tips)+T(' napiwków| tips| чайових'):'')+'</div>';
 const fields=stats([time,dur(z.minutes),daysLabel,z.days.size,...(z.tips?[tips,cash(z.tips)]:[T('Zmiany|Shifts|Зміни'),new Set(z.pieces.map(p=>p.r)).size])]);
 const direct=single275(d);
 const shortcut=direct?attr('shift275',T('Edytuj zmianę|Edit shift|Редагувати зміну')+' · '+d+' · '+x.t)+' data-date="'+d+'"':attr('day:'+d);
 const pencil=direct?'<svg aria-hidden="true" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" style="display:inline-block;vertical-align:middle;margin-left:4px"><path d="M4 16 16 4l4 4L8 20l-5 1zM14 6l4 4"/></svg>':'';
 const go=t=>'<div class="go tag"'+attr('edit')+'>'+sm('plus')+t+'</div>';
 const cta=(a,t)=>'<div class="cta"'+attr(a)+'>'+sm('plus')+t+'</div>';
 const shift=(t,c='box')=>'<div class="shift '+c+'"><div class="tag"'+shortcut+'>'+(c==='box'?'<span class="round">'+i('time')+'</span>':'')+'<div><small>'+label(d)+'</small><b>'+x.t+pencil+'</b></div></div>'+go(t)+'</div>';
 const legend='<div class="center legend">'+tag('<i class="dot worked"></i>'+done)+tag('<i class="dot plan"></i>'+T('Zaplanowane|Planned|Заплановано'))+'</div>';
 const period=(s,b=today,a='today')=>'<div class="row period">'+link('month',s)+tag(link('prev',i('left'),T('Wstecz|Previous|Назад'))+(b?'<span class="pill"'+attr(a)+'>'+b+'</span>':'')+link('next',i('right'),T('Dalej|Next|Далі')))+'</div>';
 step=full?0:({2:7,3:14,5:6}[n]||0);
 const calendar=()=>{
 let html='<div class="cal">'+wd.map(s=>'<div class="hd">'+s+'</div>').join('');
 const start=step?week:move(first,-dow(first));
 for(let j=0;j<(step||Math.ceil((dow(first)+len)/7)*7);j++){
 const s=move(start,j),out=!step&&!s.startsWith(k),r=out?{}:info(s);
 html+='<div class="'+(out?'muted':s===d?'now':r.w?'w':r.p?'p':'')+'"'+attr('day:'+s,s+' '+(r.short||''))+'>'+Number(s.slice(-2))+'<small>'+(r.short||'&nbsp;')+'</small>'+(n===4?'<em>'+(r.w?r.value:r.p?dur(r.mins):'&nbsp;')+'</em>':'')+'</div>'
 }
 return html+'</div>'+legend};
 const monthLink=link('month',month+sm('down'));
 const toggle=full?T('Wróć|Back|Назад'):T('Miesiąc|Month|Місяць');
 const list=(s,t,sub,v)=>'<div class="row list"'+(s===d?shortcut:attr('day:'+s))+'>'+tag('<span class="round">'+i('time')+'</span><div><b>'+t+'</b><small>'+sub+'</small></div>')+tag('<b>'+v+'</b>'+(s===d&&direct?pencil:right))+'</div>';
 if(n===1)return box(art+pay+fields,'hero')+box(period(month,'')+calendar())+shift(write);
 if(n===4)return box(art+pay+meta,'hero')+period(month)+calendar()+shift(T('Zapisz|Save|Записати'));
 if(n===6)return sky+'<div class="skyPay"><div class="tag"'+attr('month')+'><b>'+month+'</b>'+sm('down')+'</div><div'+attr('report')+'>'+amount(z.net)+'<div style="font-size:13px;margin:2px 0 11px">'+amountLabel+'</div>'+meta+'</div></div>'+shift(hours,'glass')+lower(period(cal)+calendar());
 if(n===3){
 const end=move(week,13),range=(week.slice(0,7)===end.slice(0,7)?Number(week.slice(-2)):dm(week))+'–'+dm(end);
 return sky+'<div class="skyPay">'+pay+'</div><div class="glass">'+fields+'</div>'+period(full?month:range,toggle,'toggle')+calendar()+box('<div class="shift"'+shortcut+'><div><small>'+label(d)+'</small><b>'+x.t+pencil+'</b></div><div class="rightcol"><small>'+(x.mins?(x.w?done:planned)+' · '+dur(x.mins):'')+'</small><b class="accent">'+x.value+'</b></div></div>'+cta('edit',T('Wpisz godziny|Enter hours|Ввести години')))+list(next,(next===move(now,1)?tom+' · ':'')+dm(next),cap(weekday(next))+(y.mins?' · '+dur(y.mins):''),y.t.replace(/ – /,'–'))
 }
 if(n===5)return sky+'<div class="skyPay">'+pay+'</div>'+lower(period(month,sm('cal')+toggle,'toggle')+fields+'<div class="pad"></div>'+(full?calendar():Array.from({length:6},(_,j)=>{
 const s=move(d,j-1),r=info(s),sub=r.w?done:r.p?(s===now?today+' · ':s===move(now,1)?tom+' · ':'')+planned:cap(weekday(s));
 return '<div class="listday '+(s===d?'on':'')+'"'+(s===d?'':attr('day:'+s))+'><div class="daytag"'+(s===d?attr('day:'+s,s):'')+'><small>'+wd[dow(s)]+'</small>'+Number(s.slice(-2))+'</div><div'+(s===d?shortcut:'')+'><b>'+r.t+(s===d?pencil:'')+'</b><small>'+sub+'</small></div>'+(s===d?go(write):'<div class="r"><b>'+(r.value||'—')+'</b><small>'+(r.mins?dur(r.mins):'')+'</small></div>')+'</div>'
 }).join('')));
 const total=z.net+z.tips,same=z.balance===total,monthly=z.fixed||z.pieces.some(p=>p.gross||p.mode!=='hour');
 let curve='';
 if(!masked&&z.pieces.length){
 const a=Array(len).fill(0);for(const p of z.pieces)a[Number(p.d.slice(-2))-1]+=monthly?p.n:p.value;
 const end=Math.max(a.findLastIndex(v=>v!==0)+1,now.startsWith(k)?Number(now.slice(-2)):1),max=Math.max(1,...a.map((v,j)=>a.slice(0,j+1).reduce((a,b)=>a+b,0)));
 let sum=0;const line=a.slice(0,end).map((v,j)=>[j*312/(len-1),57-51*Math.max(0,sum+=v)/max]),[u,v]=line.at(-1);
 curve='<svg viewBox="0 0 320 65" class="curve"><title>'+(monthly?time:amountLabel)+'</title><defs><linearGradient id="shade" x2="0" y2="1"><stop stop-color="#b64752" stop-opacity=".45"/><stop offset="1" stop-color="#b64752" stop-opacity="0"/></linearGradient></defs><polygon points="0,64 '+line.join(' ')+' '+u+',64" fill="url(#shade)"/><polyline points="'+line.join(' ')+'" stroke="#662039" stroke-width="2.7" fill="none" stroke-linejoin="round"/><path d="M'+u+' '+v+'V63" stroke="#74304666" stroke-dasharray="3 3"/><circle cx="'+u+'" cy="'+v+'" r="4.5" fill="#662039"/><text x="'+(u>250?u-62:u+12)+'" y="13" fill="#58233b" font-size="12" font-weight="650">'+short276.format(date(first.slice(0,8)+pad(end)))+'</text></svg>'
 }
 const credit=box(row('<b>'+(z.tips?T('Łącznie z napiwkami|Including tips|Разом з чайовими'):net)+'</b>'+sm('up'))+amount(total)+curve+stats([...(z.net!==z.balance&&z.tips?[net,cash(z.net)]:[daysLabel,z.days.size]),...(z.tips?[tips,cash(z.tips)]:[T('Zmiany|Shifts|Зміни'),new Set(z.pieces.map(p=>p.r)).size]),time,dur(z.minutes)]),'credit').replace('class="box credit"','class="box credit"'+attr('report'));
 const debt=on('paid')?box('<div class="title">'+(z.balance<0?T('Nadpłata|Overpayment|Переплата'):z.balance===0&&z.paid?T('Rozliczono|Paid|Сплачено'):T('Do wypłaty|Outstanding|До виплати'))+'<span>'+(same||!z.balance?'':(z.estimated&&!masked?'≈ ':'')+cash(Math.abs(z.balance)))+'</span></div><div style="margin-top:5px"><small>'+T('Otrzymano |Received |Отримано ')+cash(z.paid)+(z.tips?T(' · napiwki osobno| · tips separate| · чайові окремо'):'')+'</small></div>'+cta('paid',T('Zapisz wypłatę|Log payment|Записати виплату')),'debt'):'';
 return sky+'<div class="portTitle">'+monthLink+'<h2>'+T('Portfel|Wallet|Гаманець')+'</h2></div>'+credit+debt+period(full?month:week===move(now,-dow(now))?T('Ten tydzień|This week|Цей тиждень'):dm(week),full?toggle:cal+right,'toggle')+(full?calendar():'<div class="grid week">'+wd.map((l,j)=>{const s=move(week,j),r=info(s);return '<div class="'+(s===d?'today':'')+'"'+attr('day:'+s)+'><small>'+l+'</small>'+Number(s.slice(-2))+'<i class="dot '+(r.w?'worked':r.p?'plan':'')+'"></i></div>'}).join('')+'</div>')+list(d,(d===now?today:dm(d))+' · '+x.t,x.w?done:x.p?T('Planowana zmiana|Planned shift|Планова зміна'):weekday(d),x.mins?dur(x.mins):'')
}
refresh.legacy276=()=>legacy;refresh.tools=()=>menu(false);refresh.status=()=>controls251?.status();refresh.preview=(host,id,look272)=>{
 const saveStep=step,saveFull=full;
 try{
 full=false;
 const shadow=host.attachShadow({mode:'open'}),style=document.createElement('style'),mini=document.createElement('main');
 style.textContent=css+'main{padding-bottom:0!important;width:390px!important;height:844px!important;min-height:0!important;transform:scale(.143);transform-origin:0 0;overflow:hidden;font:14px I,sans-serif;letter-spacing:-.3px}.bar{height:39px}nav{width:390px;position:absolute;height:81px;padding-bottom:15px}';
 mini.className='k'+modes[id]+(root.classList.contains('light')?' light':'');
 mini.inert=true;mini.innerHTML=refresh.header+content(modes[id],summary())+refresh.nav;shadow.append(style,mini);if(look272)paint272(mini,look272)
 }finally{step=saveStep;full=saveFull}
};
refresh.art258=()=>{if(!land.has(6))land.set(6,landscape(6));return land.get(6)};return refresh
})();

let tab258=0,ring258=0,expanded258=false;
function goals258(){
 const host=$('goals3'),key=yearly?M().slice(0,4):M(),old=state,all=state.look.goals||{},g=all[key]||{pay:0,n:0};
 const mount=document.createElement('div');mount.dataset.goals258='';host.replaceChildren(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s),each=(s,f)=>root.querySelectorAll(s).forEach(f);
 const style=document.createElement('style');style.textContent="*{box-sizing:border-box}\n:host{display:block;color:#fffbff;font:14px I,system-ui;letter-spacing:-.3px;--a:#ffb579;--m:#94ead9;--d:#d8c6df;--l:#ffffff17;--v:#c5abff}\nmain{width:390px;height:844px;background:linear-gradient(#2c1432 20%,#180d20 91%);overflow:hidden;position:relative;isolation:isolate}\n.land{position:absolute;top:-35px;width:390px;height:356px;left:0;z-index:-1}\nheader{height:61px}\nsection{padding:10px 21px 0;height:160px}\nh1,h2,p{margin:0}h1{font-size:23px;letter-spacing:-.9px;line-height:30px}\n.scope{display:inline-flex;font-size:12px;gap:6px;align-items:center;font-weight:540;background:#260e2552;border:1px solid #fff3;border-radius:20px;padding:7px 10px}\n.row,.split,.tabs,.date,.scope,.pills,.legend,.line,.tip{display:flex;align-items:center}\n.split,.line,.date{justify-content:space-between}\n.small,small{font-size:12px;color:var(--d);font-weight:480;line-height:1.45}\nstrong{font-size:39px;font-weight:750;line-height:1.22;letter-spacing:-1.6px}\nstrong span{font-size:24px;letter-spacing:-1px}\n.head{font-weight:530;font-size:13px;margin:17px 0 2px;color:#ffe4e4}\n.sub{font-size:12px;color:#ffe0e4;margin-top:3px;font-weight:530}\n.good{color:var(--m)}.accent{color:var(--a)}\n.content{background:linear-gradient(#341e3b,#22132b 82%,#180d20);border-top:1px solid #ffdcfd33;border-radius:27px 27px 0 0;padding:0 15px;height:623px}\n.tabs{background:#1b102591;border-radius:15px;padding:4px;gap:3px;font-size:13px;font-weight:550;color:var(--d)}\n.tabs div{text-align:center;flex:1;padding:9px 0;border-radius:12px}\n.tabs .active{color:#fff7f9;font-weight:660;background:#734a67;box-shadow:0 2px 6px #0002,inset 0 1px #ffffff18}\n.date{height:52px;font-weight:650;font-size:16px;letter-spacing:-.5px}\n.date b{width:36px;height:34px;border-radius:16px;display:grid;place-items:center}\nsvg.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.date i{font-style:normal;font-weight:450;color:var(--d)}\n.box{padding:15px;border-radius:21px;background:linear-gradient(125deg,#ffffff0f,#f8bfd008);border:1px solid #ffedf41c;margin-top:12px}\nh2{font-size:16px;letter-spacing:-.55px;font-weight:670}\n.chip{display:inline-flex;align-items:center;padding:6px 10px;gap:5px;font-weight:570;background:#ffffff0e;color:#ffe6db;border-radius:12px;font-size:12px}\n.chip svg,.scope svg{width:14px;height:14px}\n.legend{gap:16px;font-size:11.5px;color:var(--d)}\n.dot{background:var(--c);display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%}\n.metrics{display:flex;text-align:left;gap:0}\n.metrics>div{flex:1;padding-left:13px;border-left:1px solid #ffffff1a}\n.metrics>div:first-child{padding-left:0;border-left:none}\n.metrics b{display:block;font-size:18px;letter-spacing:-.65px;margin-top:4px}\n.metrics small{font-size:11.5px}\n.tip{margin:14px 0 0;gap:10px;width:302px;font-size:13px;font-weight:510;line-height:1.45;color:#ebddee}\n.tip svg{color:var(--a);flex:none;width:24px;height:24px}\n.line{padding:11px 0;border-top:1px solid var(--l);font-size:13px}\n.line b{font-size:15px}\nnav>div:nth-child(2){color:#dacbdf}nav>div:nth-child(4){color:var(--p)}\n.head{margin-top:11px}.content{padding:1px 16px}\n.date{height:51px}.date+.box{margin-top:0}\n.box{padding:16px;margin-top:12px}\n.grow{flex:1}\n.row{gap:12px}\n.tile{width:39px;height:39px;display:grid;place-items:center;background:color-mix(in srgb,currentColor 12%,transparent);border-radius:14px}\n.tile svg{width:22px;height:22px}\n.bar{margin:12px 0 3px;height:8px}\n.bar i{background:linear-gradient(90deg,#ff8466,#ffd28d)!important}\n.m .bar i{background:linear-gradient(90deg,#44acae,#99f5da)!important}.v .bar i{background:linear-gradient(90deg,#8a6fdc,#d7b4ff)!important}\n.item{padding:15px 0}.item+.item{border-top:1px solid var(--l)}.item:last-child{padding-bottom:0}\n.item b{font-size:15px}.item small{display:block;margin-top:4px}\n.foot{background:linear-gradient(100deg,#ffb679,#ff9780);color:#31182a;font-weight:720;height:46px;display:grid;place-items:center;border-radius:17px;margin-top:15px}\n.horizon{margin:14px 0 0;height:12px;box-shadow:0 0 0 4px #310e2840;background:#28122394;overflow:visible}\n.horizon i{position:relative}.horizon i:after{content:'';position:absolute;right:-5px;top:-3px;width:14px;height:14px;background:#ffeac4;border:2px solid #ffac5c;border-radius:50%;box-shadow:0 0 13px #ffae5d}\n.desc{line-height:1.5;color:#e3d3e8;margin:9px 0 0;font-size:13px}\n.num{font-size:28px;letter-spacing:-1px;font-weight:720;margin:8px 0 2px}\n.track{display:flex;gap:14px;position:relative;padding:0 0 23px}.track:not(:last-child):before{content:'';position:absolute;left:15px;top:31px;height:calc(100% - 28px);border-left:2px dashed #bda0ce66}.track.done:before{border-left:2px solid var(--m)}.track:last-child{padding:0}\n.node{width:32px;height:32px;display:grid;place-items:center;color:var(--v);background:#493455;border-radius:50%;font-weight:700}\n.done .node{color:#193345;background:var(--m)}.now .node{background:var(--a);box-shadow:0 0 15px #fd915b77;color:#34213b}\n.poster{position:relative;height:122px;margin:-16px -16px 14px;overflow:hidden;border-radius:20px 20px 0 0;background:linear-gradient(135deg,#673575,#c96566)}\n.poster svg{width:100%;height:100%}.poster div{position:absolute;left:16px;bottom:15px;font-weight:720;font-size:21px;letter-spacing:-.7px;text-shadow:0 2px 6px #1a0d26}\n.slab{display:flex;gap:10px;margin:17px 0}.slab>div{flex:1;border:1px solid #ffcba32b;background:#ffb5790e;border-radius:16px;padding:13px 10px;text-align:center}.slab b{display:block;font-size:18px;margin:6px 0}\n.q{padding:13px 14px;background:#ffffff09;border-radius:15px;margin-top:9px;font-weight:520}\n.q{padding:10px 12px;margin-top:7px}.box:has(.q){padding:12px 15px}.content>.advice:has(.orb){padding:12px 15px}.content>.advice:has(.orb) .num{margin-top:5px}.slab b{font-size:16px;white-space:nowrap}.slab>div{padding:13px 5px}.foot{margin-top:12px;height:44px}.content:has(.q) .desc{font-size:12.5px}\nbutton{color:inherit;background:none;border:0;padding:0;cursor:pointer;font:inherit;letter-spacing:inherit;-webkit-tap-highlight-color:transparent}\n.tabs{position:relative;gap:0;overflow:hidden}\n.tabs button{position:relative;flex:1;height:35px;font-size:12px}\n.tabs button[aria-pressed=true]{color:white;font-weight:650}\n.tabs i{position:absolute;left:4px;width:calc(25% - 2px);height:35px;border-radius:12px;background:#744961;box-shadow:inset 0 1px #ffffff22,0 1px 5px #0002}\n.date{height:46px;font-size:15px}\n.content{padding:0 15px}\n#rail{display:flex;will-change:transform;margin:0 -15px}\n.page{width:390px;flex-shrink:0;padding:0 15px}\n.box{margin-top:11px;padding:13px 15px}\n.plot{height:115px;margin:6px auto 0;overflow:visible}\nsection{position:relative}.hero{position:absolute;inset:43px 21px 0;opacity:0}.hero .head{margin:8px 0 2px}\n.content{padding:0 15px}.date{height:44px}.page .box{padding:13px 15px;margin-top:11px}.poster{margin:-13px -15px 11px;height:110px}.track{padding-bottom:18px}.track .desc{margin-top:4px}.page .item{padding:12px 0}.page .item:last-child{padding-bottom:0}.page .tip{margin-top:11px}.page .slab{margin:12px 0}.slab>div{padding:10px 4px}.hero .horizon{margin-top:12px}\n#rings button{width:100%;text-align:left}#rings button[aria-pressed=true]{color:var(--p)}\n#rings circle{pointer-events:stroke;cursor:pointer}\n#rings .item{padding:11px 0}\n#rings .item .row{gap:7px}.poster+.split{margin:0}.bar i{transition:width .45s}\n#forecast{display:block;width:100%;text-align:left}#forecast .desc{margin-top:8px}\n#forecast .ic{transition:transform .3s}#forecast[aria-expanded=true] .ic{transform:rotate(180deg)}\n#answer{display:grid;grid-template-rows:0fr;transition:grid-template-rows .35s ease}\n#answer>div{overflow:hidden}#forecast[aria-expanded=true] #answer{grid-template-rows:1fr}\n#forecast .good{font-size:15px}#forecast .row{gap:7px}\n.foot{width:100%}.tabs button{font-size:13px}.page .metrics{margin:15px 0 2px}.page .metrics b{font-size:17px}\n#rings button:nth-of-type(2)[aria-pressed=true]{color:var(--m)}#rings button:nth-of-type(3)[aria-pressed=true]{color:var(--v)}\n.page:first-child .slab{margin:9px 0}.page:first-child .metrics{margin-top:11px}.page:first-child .box{padding:12px 14px}#forecast .desc{font-size:13px}#forecast .desc b{font-size:13px;white-space:nowrap}\n.view{position:relative;overflow:hidden;isolation:isolate;background:#240e2b;color:white;min-height:calc(100dvh - 150px);overflow-wrap:anywhere}\n.land{top:-96px;width:100%;height:356px}\nsection{height:160px;padding:10px 20px}\n.hero{inset:43px 20px 0}.hero .desc{color:#fff}.hero strong{font-size:clamp(28px,9vw,39px)}.hero .long{font-size:25px}\n.bar{display:flex;height:9px;overflow:hidden;background:#ffffff17;border-radius:12px}.bar i{display:block;height:100%;border-radius:10px}.horizon{height:12px;overflow:visible}\n.orb{background:url(fajranto-180.png) center/cover;width:30px;height:30px;border-radius:10px}\n.content{height:auto;min-height:calc(100dvh - 305px);padding-bottom:18px}\n.date b{width:auto}.date .arr{font-size:26px;width:44px;height:44px}\n#rail{touch-action:pan-y pinch-zoom;align-items:flex-start;user-select:none;display:flex}\n.page{flex:0 0 100%;width:100%;min-width:0}.inactive{height:0;pointer-events:none}\n.dial{width:min(210px,60vw);margin:auto;position:relative}.dial svg{width:100%}#ringlabel{position:absolute;inset:0;display:grid;align-content:center;text-align:center;pointer-events:none}#ringlabel h2{font-size:24px}\n#rings .item{gap:6px}#rings .item small{text-align:right}\n.tab,.tabs button{font-size:clamp(11px,3vw,13px)}\n.actions{margin-top:14px}.page .tip{width:auto}.slab>div{min-width:0}.slab b{white-space:normal;font-size:15px}\n.chip{min-height:40px}.poster div{right:12px}.poster{height:126px}\n.editor{padding:10px 15px}.editor .box{background:#332039}.editor input{display:block;font:inherit;width:100%;margin-top:4px;padding:12px;color:inherit;background:#1112;border:1px solid #ffffff44;border-radius:12px;font-size:16px}\n.editor label{display:block;margin:13px 0}.editor [role=alert]{color:#ffbd98}.editor .chip{margin-top:12px}\n.light .content,.light .editor{background:#fff5ee;color:#331e36;--d:#664960;--l:#37112222;--m:#137366;--a:#933c15;--v:#6542a1}\n.light .box,.light .chip,.light .tabs,.light .slab>div{background:#f7e5df;color:#331e36}.light .box{border-color:#e8cdd5}.light .tabs button[aria-pressed=true],.light .poster{color:white}.light .desc,.light .tip{color:#684360}.light .hero .desc{color:white}.light .bar{background:#5b305030}.light .editor input{border-color:#44223355}\n@media(max-width:365px){.metrics b,.page .metrics b,.slab b{font-size:13px}.page .box{padding:12px}.slab{gap:5px}.slab>div{padding:10px 2px}.poster{margin:-12px}.poster{margin-bottom:13px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.date .row small{padding:4px 10px;border:1px solid #ffffff30;border-radius:12px}\n#rail .page{overflow-wrap:anywhere}.page .slab b{white-space:normal}.actions{gap:7px}.metrics>div{min-width:0}.page .tip{width:auto}.content{padding-bottom:42px}\n";root.append(style);
 style.textContent+=UI274.shared+'.jarReceipt280{margin-top:10px;font-size:14px;line-height:1.45;font-weight:650;color:var(--m)}.light .editor [role=alert]{color:#8e3023}';const view=document.createElement('div');view.className='view'+(host.closest('main')?.dataset.cards43==='light'?' light':'');root.append(view);
 const ic=(k)=>'<svg class="ic" viewBox="0 0 24 24"><path d="'+({prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',spark:'M10 3Q9 11 2 12Q9 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2v6m-3-3h6',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2'}[k])+'"/></svg>'
const split=(a,b,c='')=>'<div class="split '+c+'">'+a+b+'</div>',h=x=>'<h2>'+x+'</h2>',sm=x=>'<small>'+x+'</small>',b=x=>'<b>'+x+'</b>',box=(x,c='')=>'<div class="box '+c+'">'+x+'</div>',chip=s=>'<div class="chip">'+s+ic('down')+'</div>',badge=s=>'<div class="badge">'+s+'</div>',dot=c=>'<i class="dot" style="--c:var(--'+c+')"></i>',metrics=(...arr)=>'<div class="metrics">'+arr.map(([k,v])=>'<div>'+sm(k)+b(v)+'</div>').join('')+'</div>',tip=t=>'<div class="tip">'+ic('spark')+'<span>'+t+'</span></div>',bar=(p,c='a',q=0)=>'<div class="bar"><i style="width:'+p+'%;background:var(--'+c+')"></i>'+(q?'<i style="width:'+q+'%;background:var(--v)"></i>':'')+'</div>'
 const escape=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),cash=n=>money(n).replace(/([.,])00(?= )/,''),
 act=(id,text,c='')=>'<button type="button" class="'+c+'" data-do="'+id+'">'+text+'</button>',foot=(id,text)=>act(id,text,'foot'),desc=t=>'<div class="desc">'+t+'</div>';
 const title=T('Cele|Goals|Цілі'),editLabel=T('Edytuj cele|Edit goals|Змінити цілі'),back=T('Wróć|Back|Назад');
 if(masked){view.innerHTML=box(h(title)+desc(T('Dane ukryte. Użyj ikony oka, aby je pokazać.|Hidden. Tap the eye to show your data.|Дані приховано. Торкніться ока, щоб показати.')));return}
 const jobs=Object.entries(all).flatMap(([k,v])=>(v.jars258||[]).map((a,j)=>({...a,k,j})));
 const z=yearly?Array.from({length:12},(_,i)=>summary(key+'-'+pad(i+1))).reduce((a,v)=>({net:a.net+v.net,minutes:a.minutes+v.minutes,tips:a.tips+v.tips,estimated:a.estimated||v.estimated,payrollIncomplete167:a.payrollIncomplete167||v.payrollIncomplete167}),{net:0,minutes:0,tips:0}):summary(key);
 const w=work(),showPlan=!yearly&&on('plan')&&w.plans.length>0,pr=showPlan?forecast():z;
 const now=new Date(),dateNow=day(),l=state.look,uncertain=!!(pr.review235||pr.payrollIncomplete167||z.payrollIncomplete167);
 const rows=showPlan?P.forecastRows171(w,state.rows,l.marks32,dateNow,now.getHours()*60+now.getMinutes(),state.rate,l.l4105).filter(r=>parts(r).some(p=>p.d.startsWith(key))):[];
 const shifts=rows.map(r=>{let p=parts(r).filter(p=>p.d.startsWith(key));return {d:p[0].d,n:p.reduce((a,t)=>a+t.n,0),r}});
 const names=[T('Netto|Net pay|Нетто'),T('Czas pracy|Work time|Час роботи'),T('Napiwki|Tips|Чайові')],targets=[g.pay,g.n,g.tip258||0],actual=[z.net,z.minutes,z.tips],primary=targets.findIndex(t=>t>0),ix=Math.max(0,primary);
 const values=[pr.net,pr.minutes,pr.tips],left=Math.max(0,targets[ix]-actual[ix]),diff=values[ix]-targets[ix],pct=j=>targets[j]?Math.max(0,100*actual[j]/targets[j]):0;
 const fmt=(n,j=ix)=>j===1?(n%60?duration(n):n/60+' h'):cash(n);
 const guide=!yearly&&P.goalGuide652(w,key,g,z,z,state.rate,dateNow),rate=guide?.extra?.rate;
 const short=d=>date(d).toLocaleDateString(loc312('pl-PL','en-GB','uk-UA'),{day:'numeric',month:'short'}),approx=z.estimated||z.payrollIncomplete167?'≈ ':'';
 const none=T('Ustaw cel|Set a goal|Встановити ціль'),reached=T('Cel osiągnięty|Goal reached|Ціль досягнуто'),gap=T('Brakuje|Remaining|Не вистачає'),target=T('Cel|Target|Ціль');
 const keys=[T('Przegląd|Overview|Огляд'),T('Postęp|Progress|Прогрес'),T('Marzenia|Dreams|Мрії'),T('Plan|Plan|План')];
 const heading=[ix?names[ix]:T('Wynagrodzenie netto|Net pay|Зарплата нетто'),yearly?T('Cele w tym roku|Goals this year|Цілі на рік'):T('Cele w tym miesiącu|Goals this month|Цілі на місяць'),T('Odłożone pieniądze|Money set aside|Відкладено'),gap];
 const amounts=[(ix?'':approx)+fmt(actual[ix]),targets.filter(Boolean).length,cash(jobs.reduce((a,v)=>a+v.saved,0)),primary<0?'—':fmt(left)];
 const hero=heading.map((a,j)=>'<div class="hero"><div class="head">'+a+'</div><strong class="'+(String(amounts[j]).length>14?'long':'')+'">'+amounts[j]+'</strong>'+(j===0&&primary>=0?bar(Math.min(100,pct(ix))).replace('class="bar"','class="bar horizon"'):j===3&&primary>=0?desc(names[ix]+' · '+fmt(targets[ix])):'')+'</div>').join('');
 const planTitle=T('Plan pracy|Work plan|План роботи'),noPlan=T('Brak nadchodzących zmian w tym miesiącu.|No upcoming shifts this month.|Немає наступних змін цього місяця.');
 const missing=T('Sprawdź dane rozliczenia i grafik. Prognoza jest niepełna.|Check payroll and schedule. Forecast incomplete.|Перевірте оплату та графік. Прогноз неповний.');
 const schedule=yearly?'':shifts.length?'<div class="slab">'+shifts.slice(0,3).map(s=>'<div>'+sm(short(s.d))+b(fmt(s.n,1))+sm(date(s.d).toLocaleDateString(loc312('pl','en','uk'),{weekday:'short'}))+'</div>').join('')+'</div>':desc(noPlan);
 const info=primary<0?desc(T('Wybierz cel wynagrodzenia, czasu lub napiwków.|Set a pay, time or tips goal.|Оберіть ціль зарплати, часу або чайових.')):metrics([target,fmt(targets[ix])],[gap,fmt(left)],...(rate?[[T('Stawka|Rate|Ставка'),cash(rate)+'/h']]:[]));
 const forecastable=!yearly&&shifts.length&&ix!==2,detail=forecastable?T('Po zmianach|After shifts|Після змін')+' · '+(pr.estimated?'≈ ':'')+fmt(values[ix])+(diff>0?' · +'+fmt(diff):diff<0?' · '+gap.toLowerCase()+' '+fmt(-diff):''):T('Postęp liczymy z zapisanych wpisów.|Progress uses recorded entries.|Прогрес за записами.');
 const explanation=ix===2?T('Napiwki nie są prognozowane.|Tips are not forecast.|Чайові не прогнозуються.'):rate&&guide.extra.minutes?T('Przy tej stawce potrzeba jeszcze|At this rate you still need|За цією ставкою потрібно ще')+' '+duration(guide.extra.minutes)+'.':T('Prognoza nie zmienia zapisanych rozliczeń.|The forecast does not change your records.|Прогноз не змінює записи.');
 let hit='',running=z.net;
 const flat258=ix===1||ix===0&&rate&&!uncertain&&shifts.every(s=>s.r.rate===rate&&s.r.day.startsWith(key)&&!s.r.uncertain233&&s.n===length233(s.r))&&z.net+shifts.reduce((a,s)=>a+Math.round(s.n*rate/60),0)===pr.net;
 if(flat258&&left&&!uncertain){
  running=actual[ix];
  for(const s of shifts){
   running+=ix===1?s.n:Math.round(s.n*rate/60);
   if(running>=targets[ix]){hit=short(s.d);break}
  }
 }
 const overview=box(split(h(yearly?T('Podsumowanie roczne|Annual summary|Підсумок року'):planTitle),shifts.length?badge(T('Zmiany|Shifts|Зміни')+' · '+shifts.length):'')+schedule+info)+(primary>=0?box('<button id="forecast" data-do="lumi" aria-expanded="'+expanded258+'">'+split('<div class="row"><i class="orb"></i>'+h('Lumi')+'</div>','<div class="row">'+(hit?badge(target+' · '+hit):'')+ic('down')+'</div>')+desc(uncertain?missing:!left?approx+reached:detail)+'<div id="answer"><div>'+desc(uncertain?escape(warning235(pr)):!left?names[ix]+' · '+Math.floor(pct(ix))+'%':explanation)+'</div></div></button>','advice')+foot('plan',T('Zobacz drogę do celu|View goal timeline|Шлях до цілі')):'');
 const circles=targets.map((t,j)=>[false,true].map(f=>'<circle data-ring="'+j+'" cx="110" cy="110" r="'+(98-j*21)+'" fill="none" stroke="'+(f?['#ffb579','#94ead9','#c5abff'][j]:'#ffffff16')+'" stroke-width="16" stroke-linecap="round" transform="rotate(-90 110 110)" pathLength="100" '+(f?'stroke-dasharray="'+Math.min(100,pct(j))+' 100"':'')+'/>').filter((_,n)=>!n||pct(j)>0).join('')).join('');
 const rings=box('<div id="rings"><div class="dial"><svg viewBox="0 0 220 220">'+circles+'</svg><div id="ringlabel"></div></div>'+names.map((a,j)=>'<button data-ring="'+j+'" class="split item">'+b(dot('amv'[j])+a)+sm(targets[j]?(j===0?approx:'')+fmt(actual[j],j)+' / '+fmt(targets[j],j):none)+'</button>').join('')+'</div>')+tip(T('Dotknij pierścienia, aby sprawdzić postęp.|Tap a ring to see progress.|Торкніться кільця для перегляду.'));
 const poster='<div class="poster"><svg viewBox="0 0 358 122" preserveAspectRatio="none"><defs><linearGradient id="sky" x2="0" y2="1"><stop stop-color="#604090"/><stop offset="1" stop-color="#ffa15d"/></linearGradient></defs><rect width="358" height="122" fill="url(#sky)"/><circle cx="259" cy="59" r="37" fill="#ffda91"/><path fill="#92507b" d="M0 43L68 62 133 39 230 82 291 53 358 79V122H0"/><path fill="#532f65" d="M0 87L84 47 127 79 175 24 231 78 258 72 313 98 358 56V122H0"/><path fill="#fcb9a0" d="M140 64L175 24 207 55 176 41 181 53 166 44Z"/><path fill="#281933" d="M0 49Q133 112 240 96L358 70V122H0"/>'+[275,286,311,329,347].map((x,j)=>'<path fill="#281933" d="M'+x+' '+[62,69,44,32,55][j]+'l-10 38h20Z"/>').join('')+'</svg>';
 const dreams=jobs.map((a,j)=>box((j===0?poster+'<div>'+escape(a.name)+'</div></div>':h(escape(a.name)))+split(b(jobs.length===1?target+' · '+cash(a.target):cash(a.saved)+' / '+cash(a.target)),badge(Math.floor(100*a.saved/a.target)+'%'))+bar(Math.min(100,100*a.saved/a.target))+split(act('jar'+j,T('Edytuj|Edit|Змінити'),'chip'),act('add'+j,T('＋ Odłóż pieniądze|＋ Set aside|＋ Відкласти'),'chip'),'actions'))).join('');
 const dreamPage=(jobs.length?'':box(poster+'<div>'+keys[2]+'</div></div>'+desc(T('Wpisuj wpłaty ręcznie. Aplikacja nie przelewa pieniędzy.|Record deposits manually. No funds are transferred.|Записуйте внески вручну. Кошти не переказуються.'))))+foot('jar',T('＋ Nowa skarbonka|＋ New savings pot|＋ Нова скарбничка'))+dreams;
 const step=(title,value,s,c='')=>'<div class="track '+c+'"><div class="node">'+s+'</div><div class="grow">'+h(title)+desc(value)+'</div></div>';
 let line=step(T('Zapisane|Recorded|Записано'),names[ix]+' · '+(ix?'':approx)+fmt(actual[ix]),'●','now');
 if(!yearly){
 let total=actual[ix];
 const flat=flat258;
 shifts.forEach((s,j)=>{
 const prev=total;
 if(flat)total+=ix===1?s.n:Math.round(s.n*rate/60);
 line+=step(short(s.d)+' · '+clock(s.r.a)+'–'+clock(s.r.b),flat?T('Po zmianie|After shift|Після зміни')+' ≈ '+fmt(total)+(prev<targets[ix]&&total>=targets[ix]?' · '+target: ''):fmt(s.n,1),j+1)
 })
 if(!shifts.length)line+=desc(noPlan)
 }else{
 for(let j=1;j<=12;j++){const k=key+'-'+pad(j),a=summary(k),v=[a.net,a.minutes,a.tips][ix];if(v)line+=step(monthLabel(k),(ix===0&&a.estimated?'≈ ':'')+fmt(v),j)}
 }
 const plan=box(line)+(uncertain?tip(missing):forecastable?tip(T('Linia przerywana oznacza prognozę z grafiku.|Dashed line indicates the schedule forecast.|Пунктир показує прогноз за графіком.')):'');
 const pages=[overview+(!yearly&&primary>=0&&active3('math')?foot('calculate266',T('Sprawdź w kalkulatorze|Open calculator|Перейти до калькулятора')):''),rings,dreamPage,plan];
 view.innerHTML=refresh250.art258()+'<section>'+split('<h1>'+title+'</h1>',act('edit',primary<0?none:editLabel,'scope'))+hero+'</section><div class="content">'+'<div class="date">'+act('prev','‹','arr')+act('period',b(yearly?key:monthLabel(key))+sm(yearly?T('Miesiąc|Month|Місяць'):T('Rok|Year|Рік')),'row')+act('next','›','arr')+'</div>'+'<div class="tabs"><i></i>'+keys.map((t,i)=>'<button data-tab="'+i+'">'+t+'</button>').join('')+'</div><div id="rail">'+pages.map(c=>'<div class="page">'+c+'</div>').join('')+'</div></div>';
 const rail=q('#rail'),reduced=!UI274.motion();
 let pressed276,x=tab258,drag=null,block=false,anim;
 function display(v){
 x=Math.max(0,Math.min(3,v));rail.style.transform='translate3d('+(-100*x)+'%,0,0)';q('.tabs i').style.transform='translateX('+100*x+'%)';
 each('.hero',(e,i)=>{e.style.opacity=Math.max(0,1-Math.abs(x-i)*1.6);e.style.translate=(i-x)*28+'px 0';e.setAttribute('aria-hidden',i!==tab258)});
 if(pressed276!==Math.round(x)){pressed276=Math.round(x);each('[data-tab]',(e,i)=>e.setAttribute('aria-pressed',pressed276===i))}
 }
 function go(i){
 cancelAnimationFrame(anim);const start=x,t=performance.now(),dest=tab258=Math.min(3,Math.max(0,i));
 each('.page',(e,j)=>{e.inert=j!==dest;e.classList.toggle('inactive',j!==dest)});
 function frame(now){if(!mount.isConnected)return;const p=reduced||start===dest?1:Math.min(1,Math.max(0,(now-t)/320));display(start+(dest-start)*(1-(1-p)**3));if(p<1)anim=requestAnimationFrame(frame)}
 frame(t)
 }
 function ring(j){
 ring258=j;
 const label=q('#ringlabel');label.innerHTML=sm(names[j])+h(targets[j]?(Math.floor(pct(j)*10)/10).toLocaleString(loc312('pl','en','uk'))+'%':'—');
 each('#rings button',(e,k)=>e.setAttribute('aria-pressed',j===k));
 if(!reduced)label.animate?.([{opacity:0,transform:'scale(.86)'},{opacity:1,transform:'scale(1)'}],{duration:240})
 }
 go(tab258);ring(targets[ring258]?ring258:ix);
 rail.onpointerdown=e=>{if(!e.isPrimary||e.button!==0)return;block=false;drag={id:e.pointerId,x:e.clientX,y:e.clientY,v:x,start:performance.now()}};
 rail.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=drag.x-e.clientX,dy=e.clientY-drag.y;
 if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>7){drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';block=true;if(drag.axis==='x'){cancelAnimationFrame(anim);rail.setPointerCapture(e.pointerId)}}
 if(drag.axis==='x')display(drag.v+dx/rail.clientWidth)
 };
 rail.onpointerup=rail.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const d=drag;drag=null;const dx=d.x-e.clientX;
 if(d.axis==='x')go(e.type==='pointerup'&&(Math.abs(dx)>rail.clientWidth*.21||Math.abs(dx)>38&&performance.now()-d.start<210)?Math.round(d.v)+Math.sign(dx):tab258)
 };
 function editor(action){
 const adding=action.startsWith('add'),j=action==='jar'?-1:Number(action.slice(3)),jar=jobs[j],fields=action==='edit';
 const input=(label,name,val,max='9999999.99',step='0.01',min=0)=>'<label>'+label+'<input type="number" inputmode="decimal" name="'+name+'" min="'+min+'" max="'+max+'" step="'+step+'" value="'+(val||'')+'"></label>';
 const amount=T('Kwota wpłaty|Deposit|Внесок'),saved=T('Odłożono|Saved|Відкладено');
 const fieldsHTML=fields?input(names[0]+' (PLN)','pay',g.pay/100)+input(T('Godziny|Hours|Години'),'hours',Math.floor(g.n/60),yearly?8784:744,1)+input(T('Minuty|Minutes|Хвилини'),'mins',g.n%60,59,1)+input(names[2]+' (PLN)','tip',(g.tip258||0)/100):
 adding?input(amount+' (PLN)','amount',0,(999999999-jar.saved)/100,'0.01',0.01):
 '<label>'+T('Nazwa|Name|Назва')+'<input name="label" required maxlength="48"></label>'+input(target+' (PLN)','target',(jar?.target||0)/100,'9999999.99','0.01',0.01)+input(saved+' (PLN)','saved',(jar?.saved||0)/100);
 const panel=document.createElement('div');panel.className='editor';panel.innerHTML=box(split(h(fields?editLabel:jar?escape(jar.name):keys[2]),act('back',back,'chip'))+desc(fields?(yearly?key:monthLabel(key)):T('Tylko ewidencja, bez przelewu.|Record only. No transfer.|Лише облік, без переказу.'))+'<form>'+fieldsHTML+'<p role="alert"></p><button class="foot">'+T('Zapisz|Save|Зберегти')+'</button></form>'+(!fields&&!adding&&jar?act('remove',T('Usuń skarbonkę|Delete pot|Видалити скарбничку'),'chip'):''));
 q('.content').hidden=true;q('section').hidden=true;view.append(panel);window.scrollTo(0,0);
 const form=q('form'),err=q('[role=alert]');
 for(const name of ['amount','target'])if(form.elements[name])form.elements[name].required=true;
 if(form.elements.label)form.elements.label.value=jar?.name||'';
 const invalid=()=>err.textContent=T('Sprawdź dane i spróbuj ponownie.|Check the values and try again.|Перевірте дані та повторіть.');
 const saveBtn=form.querySelector('button'),caption=saveBtn.textContent;
 saveBtn.setAttribute('aria-live','polite');
 function pending(on){
  form.setAttribute('aria-busy',String(on));
  panel.querySelectorAll('button,input').forEach(el=>el.disabled=on);
  saveBtn.textContent=on?T('Zapisywanie…|Saving…|Збереження…'):caption
 }
 function submit(remove){
 if(saveBtn.disabled||!form.isConnected)return;
 if(busy){err.textContent=T('Trwa inny zapis. Spróbuj za chwilę.|Another save is in progress. Try again shortly.|Триває інше збереження. Спробуйте за мить.');return}
 if(!host.isConnected||!mount.isConnected||state!==old||masked||exiting||stopped||recovering645||page3!=='goals'||(yearly?M().slice(0,4):M())!==key)return invalid();
 const k=jar?.k||key,v={...(all[k]||{pay:0,n:0})},f=form.elements,n=a=>Number(f[a].value),cent=a=>Math.round(n(a)*100);
 if(fields){
 v.pay=cent('pay');v.n=n('hours')*60+n('mins');v.tip258=cent('tip');
 if(v.n>(yearly?8784:744)*60)return invalid()
 }else{
 const list=[...(v.jars258||[])];
 if(remove)list.splice(jar.j,1);
 else if(adding)list[jar.j]={...list[jar.j],saved:jar.saved+cent('amount')};
 else{
 const a={name:f.label.value.trim(),target:cent('target'),saved:cent('saved')};
 if(!a.name||(!jar&&list.length>=50))return invalid();
 if(jar)list[jar.j]=a;else list.push(a)
 }
 v.jars258=list
 }
 const goals={...all,[k]:v};
 err.textContent='';pending(true);
 save({look:{...state.look,goals}},null,selected,'',null,null,()=>{
  // render() replaces the editor. Only acknowledge the committed deposit in its own pot.
  if(page3!=='goals'||state.look.goals!==goals||masked||document.body.classList.contains('guarded'))return;
  if(mount.isConnected)goals258();
  if(!adding||tab258!==2)return;
  const actions=host.firstElementChild?.shadowRoot?.querySelector('[data-do="add'+j+'"]')?.closest('.actions');
  if(!actions)return;
  const receipt=document.createElement('p');
  receipt.className='jarReceipt280';receipt.setAttribute('role','status');actions.before(receipt);
  receipt.textContent=T('Odłożono|Set aside|Відкладено')+' +'+cash(v.jars258[jar.j].saved-jar.saved);
  requestAnimationFrame(()=>{
   if(!receipt.isConnected||page3!=='goals'||tab258!==2||masked||receipt.closest('[hidden]'))return;
   const rect=receipt.getBoundingClientRect();
   if(rect.top<64||rect.bottom>innerHeight-115)receipt.scrollIntoView({block:'center',inline:'nearest'})
  })
 },()=>{
  if(!form.isConnected)return;
  pending(false);
  err.textContent=window.Temp8?.enabled&&!navigator.onLine?
   T('Połącz się z internetem i spróbuj ponownie.|Reconnect and try again.|Підключіться до інтернету та спробуйте ще раз.'):
   T('Nie zapisano zmian. Dane w formularzu zostały zachowane.|Changes were not saved. Your entries are still in the form.|Зміни не збережено. Введені дані залишилися у формі.')
 })
 }
 form.onsubmit=e=>{e.preventDefault();submit(false)};
 const del=q('[data-do=remove]');if(del)del.onclick=()=>{if(confirm(T('Usunąć skarbonkę i jej saldo?|Delete this pot and its balance?|Видалити скарбничку та баланс?')))submit(true)}
 }
 view.onclick=e=>{
 const b=e.target.closest('button,[data-ring]');if(!b||busy||block&&e.detail&&rail.contains(b))return;
 const a=b.dataset.do;
 if(b.dataset.tab)go(+b.dataset.tab);
 if(b.dataset.ring)ring(+b.dataset.ring);
 if(!a)return;
 if(a==='calculate266'&&!yearly&&active3('math'))return switch3('math');
 if(a==='plan')go(3);
 if(a==='lumi'){expanded258=!expanded258;b.setAttribute('aria-expanded',expanded258)}
 if(a==='period'){yearly=!yearly;goals258()}
 if(a==='prev'||a==='next'){const d=date(M()+'-01');d.setMonth(d.getMonth()+(a==='next'?1:-1)*(yearly?12:1));if(validDate(iso(d))){selected=iso(d);render()}}
 if(a==='back')goals258();
 if(a==='edit'||a.startsWith('jar')||a.startsWith('add'))editor(a)
 }
}

function math259(){
 const host=document.getElementById('math3'),source=state,k=M(),w=work(),l=state.look,now=new Date(),dateNow=day(),minute=now.getHours()*60+now.getMinutes();
 const scope=smartScope117(),id=scope+'|'+k+'|'+dateNow+'|'+minute;
 if(host.firstChild?.same259?.(source,id))return;
 const mount=document.createElement('div');mount.dataset.calc259='';mount.same259=(s,i)=>s===source&&id===i;
 host.replaceChildren(mount);host.oninput=null;
 const root=mount.attachShadow({mode:'open'}),style=document.createElement('style'),main=document.createElement('div'),$=s=>root.querySelector(s);
 style.textContent="*{box-sizing:border-box}\n:host{display:block;color:#fffbff;font:14px I,system-ui;letter-spacing:-.3px;--a:#ffb579;--m:#94ead9;--d:#d8c6df;--l:#ffffff17;--v:#c5abff}\nmain{width:390px;height:844px;background:linear-gradient(#2c1432 20%,#180d20 91%);overflow:hidden;position:relative;isolation:isolate}\n.land{position:absolute;top:-35px;width:390px;height:356px;left:0;z-index:-1}\nheader{height:61px}\nsection{padding:10px 21px 0;height:160px}\nh1,h2,p{margin:0}h1{font-size:23px;letter-spacing:-.9px;line-height:30px}\n.scope{display:inline-flex;font-size:12px;gap:6px;align-items:center;font-weight:540;background:#260e2552;border:1px solid #fff3;border-radius:20px;padding:7px 10px}\n.row,.split,.tabs,.date,.scope,.pills,.legend,.line,.tip{display:flex;align-items:center}\n.split,.line,.date{justify-content:space-between}\n.small,small{font-size:12px;color:var(--d);font-weight:480;line-height:1.45}\nstrong{font-size:39px;font-weight:750;line-height:1.22;letter-spacing:-1.6px}\nstrong span{font-size:24px;letter-spacing:-1px}\n.head{font-weight:530;font-size:13px;margin:17px 0 2px;color:#ffe4e4}\n.sub{font-size:12px;color:#ffe0e4;margin-top:3px;font-weight:530}\n.good{color:var(--m)}.accent{color:var(--a)}\n.content{background:linear-gradient(#341e3b,#22132b 82%,#180d20);border-top:1px solid #ffdcfd33;border-radius:27px 27px 0 0;padding:0 15px;height:623px}\n.tabs{background:#1b102591;border-radius:15px;padding:4px;gap:3px;font-size:13px;font-weight:550;color:var(--d)}\n.tabs div{text-align:center;flex:1;padding:9px 0;border-radius:12px}\n.tabs .active{color:#fff7f9;font-weight:660;background:#734a67;box-shadow:0 2px 6px #0002,inset 0 1px #ffffff18}\n.date{height:52px;font-weight:650;font-size:16px;letter-spacing:-.5px}\n.date b{width:36px;height:34px;border-radius:16px;display:grid;place-items:center}\nsvg.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.date i{font-style:normal;font-weight:450;color:var(--d)}\n.box{padding:15px;border-radius:21px;background:linear-gradient(125deg,#ffffff0f,#f8bfd008);border:1px solid #ffedf41c;margin-top:12px}\nh2{font-size:16px;letter-spacing:-.55px;font-weight:670}\n.chip{display:inline-flex;align-items:center;padding:6px 10px;gap:5px;font-weight:570;background:#ffffff0e;color:#ffe6db;border-radius:12px;font-size:12px}\n.chip svg,.scope svg{width:14px;height:14px}\n.legend{gap:16px;font-size:11.5px;color:var(--d)}\n.dot{background:var(--c);display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%}\n.metrics{display:flex;text-align:left;gap:0}\n.metrics>div{flex:1;padding-left:13px;border-left:1px solid #ffffff1a}\n.metrics>div:first-child{padding-left:0;border-left:none}\n.metrics b{display:block;font-size:18px;letter-spacing:-.65px;margin-top:4px}\n.metrics small{font-size:11.5px}\n.tip{margin:14px 0 0;gap:10px;width:302px;font-size:13px;font-weight:510;line-height:1.45;color:#ebddee}\n.tip svg{color:var(--a);flex:none;width:24px;height:24px}\n.line{padding:11px 0;border-top:1px solid var(--l);font-size:13px}\n.line b{font-size:15px}\nnav>div:nth-child(2){color:#dacbdf}nav>div:nth-child(4){color:var(--p)}\n.head{margin-top:11px}.content{padding:1px 16px}\n.date{height:51px}.date+.box{margin-top:0}\n.box{padding:16px;margin-top:12px}\n.grow{flex:1}\n.row{gap:12px}\n.tile{width:39px;height:39px;display:grid;place-items:center;background:color-mix(in srgb,currentColor 12%,transparent);border-radius:14px}\n.tile svg{width:22px;height:22px}\n.bar{margin:12px 0 3px;height:8px}\n.bar i{background:linear-gradient(90deg,#ff8466,#ffd28d)!important}\n.m .bar i{background:linear-gradient(90deg,#44acae,#99f5da)!important}.v .bar i{background:linear-gradient(90deg,#8a6fdc,#d7b4ff)!important}\n.item{padding:15px 0}.item+.item{border-top:1px solid var(--l)}.item:last-child{padding-bottom:0}\n.item b{font-size:15px}.item small{display:block;margin-top:4px}\n.foot{background:linear-gradient(100deg,#ffb679,#ff9780);color:#31182a;font-weight:720;height:46px;display:grid;place-items:center;border-radius:17px;margin-top:15px}\n.horizon{margin:14px 0 0;height:12px;box-shadow:0 0 0 4px #310e2840;background:#28122394;overflow:visible}\n.horizon i{position:relative}.horizon i:after{content:'';position:absolute;right:-5px;top:-3px;width:14px;height:14px;background:#ffeac4;border:2px solid #ffac5c;border-radius:50%;box-shadow:0 0 13px #ffae5d}\n.desc{line-height:1.5;color:#e3d3e8;margin:9px 0 0;font-size:13px}\n.num{font-size:28px;letter-spacing:-1px;font-weight:720;margin:8px 0 2px}\n.track{display:flex;gap:14px;position:relative;padding:0 0 23px}.track:not(:last-child):before{content:'';position:absolute;left:15px;top:31px;height:calc(100% - 28px);border-left:2px dashed #bda0ce66}.track.done:before{border-left:2px solid var(--m)}.track:last-child{padding:0}\n.node{width:32px;height:32px;display:grid;place-items:center;color:var(--v);background:#493455;border-radius:50%;font-weight:700}\n.done .node{color:#193345;background:var(--m)}.now .node{background:var(--a);box-shadow:0 0 15px #fd915b77;color:#34213b}\n.poster{position:relative;height:122px;margin:-16px -16px 14px;overflow:hidden;border-radius:20px 20px 0 0;background:linear-gradient(135deg,#673575,#c96566)}\n.poster svg{width:100%;height:100%}.poster div{position:absolute;left:16px;bottom:15px;font-weight:720;font-size:21px;letter-spacing:-.7px;text-shadow:0 2px 6px #1a0d26}\n.slab{display:flex;gap:10px;margin:17px 0}.slab>div{flex:1;border:1px solid #ffcba32b;background:#ffb5790e;border-radius:16px;padding:13px 10px;text-align:center}.slab b{display:block;font-size:18px;margin:6px 0}\n.q{padding:13px 14px;background:#ffffff09;border-radius:15px;margin-top:9px;font-weight:520}\n.q{padding:10px 12px;margin-top:7px}.box:has(.q){padding:12px 15px}.content>.advice:has(.orb){padding:12px 15px}.content>.advice:has(.orb) .num{margin-top:5px}.slab b{font-size:16px;white-space:nowrap}.slab>div{padding:13px 5px}.foot{margin-top:12px;height:44px}.content:has(.q) .desc{font-size:12.5px}\nbutton{color:inherit;background:none;border:0;padding:0;cursor:pointer;font:inherit;letter-spacing:inherit;-webkit-tap-highlight-color:transparent}\n.tabs{position:relative;gap:0;overflow:hidden}\n.tabs button{position:relative;flex:1;height:35px;font-size:12px}\n.tabs button[aria-pressed=true]{color:white;font-weight:650}\n.tabs i{position:absolute;left:4px;width:calc(25% - 2px);height:35px;border-radius:12px;background:#744961;box-shadow:inset 0 1px #ffffff22,0 1px 5px #0002}\n.date{height:46px;font-size:15px}\n.content{padding:0 15px}\n#rail{display:flex;will-change:transform;margin:0 -15px}\n.page{width:390px;flex-shrink:0;padding:0 15px}\n.box{margin-top:11px;padding:13px 15px}\n.plot{height:115px;margin:6px auto 0;overflow:visible}\n.head{margin-top:11px}.content{padding:1px 16px}\n.date{height:51px}.date+.box{margin-top:0}\n.box{padding:16px;margin-top:12px}\n.grow{flex:1}\n.row{gap:12px}\n.tile{width:39px;height:39px;display:grid;place-items:center;background:color-mix(in srgb,currentColor 12%,transparent);border-radius:14px}\n.tile svg{width:22px;height:22px}\n.bar{margin:12px 0 3px;height:8px}\n.bar i{background:linear-gradient(90deg,#ff8466,#ffd28d)!important}\n.m .bar i{background:linear-gradient(90deg,#44acae,#99f5da)!important}.v .bar i{background:linear-gradient(90deg,#8a6fdc,#d7b4ff)!important}\n.item{padding:15px 0}.item+.item{border-top:1px solid var(--l)}.item:last-child{padding-bottom:0}\n.item b{font-size:15px}.item small{display:block;margin-top:4px}\n.foot{background:linear-gradient(100deg,#ffb679,#ff9780);color:#31182a;font-weight:720;height:46px;display:grid;place-items:center;border-radius:17px;margin-top:15px}\n.horizon{margin:14px 0 0;height:12px;box-shadow:0 0 0 4px #310e2840;background:#28122394;overflow:visible}\n.horizon i{position:relative}.horizon i:after{content:'';position:absolute;right:-5px;top:-3px;width:14px;height:14px;background:#ffeac4;border:2px solid #ffac5c;border-radius:50%;box-shadow:0 0 13px #ffae5d}\n.desc{line-height:1.5;color:#e3d3e8;margin:9px 0 0;font-size:13px}\n.tabs{margin-top:13px}.tabs div{padding:10px 0}.date{height:56px}.split small{font-size:13px}.content{padding:1px 16px}\n.wheel{display:flex;align-items:center;gap:12px;margin:17px 0;text-align:center}.wheel>div{flex:1;background:#1f112988;padding:9px 5px;border-radius:17px}.wheel b{display:block;font-size:26px;letter-spacing:-.7px;background:#ffffff11;border:1px solid #ffffff11;border-radius:12px;padding:4px 0;margin:5px 0}.wheel i{font-style:normal;display:block;font-size:15px;opacity:.38}.wheel small{display:block;margin-bottom:7px}.wheel .ic{color:var(--a)}\n.line{padding:13px 0;font-size:14px}.line:last-child{padding-bottom:0}\n.amount{display:flex;gap:8px;align-items:center}.amount b{font-size:17px}.amount span{background:#ffffff11;display:grid;place-items:center;width:30px;height:30px;border-radius:11px;color:var(--a);font-size:18px}\n.pad{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:18px 4px 0}.pad div{height:67px;border:1px solid #ffffff12;background:linear-gradient(145deg,#49334f,#38243e);border-radius:34px;display:grid;place-items:center;font-size:27px;font-weight:530;box-shadow:0 4px 12px #16061955}.pad div:nth-child(-n+3){background:#6b526d;font-size:21px}.pad div:nth-child(4n){background:#ffad75;color:#34172a;font-size:31px}.pad div:last-child{background:#96e6d3}.shortcuts{margin-top:14px;display:flex;gap:8px}.shortcuts div{flex:1;border:1px solid #ffffff10;text-align:center;padding:11px 1px;color:#ffe3d7;border-radius:14px;background:#ffffff09;font-size:13px}\n.slide{padding:14px 0 17px}.slide:first-child{padding-top:0}.slide:last-child{padding-bottom:4px}.slide+.slide{border-top:1px solid var(--l)}.slide b{font-size:17px}.slide .bar{margin:17px 6px 0;height:7px}.slide i:after{width:15px;height:15px;top:-6px;background:#fff2e8;border-color:#ffc69d}.slide.m i:after{border-color:var(--m)}.slide.v i:after{border-color:var(--v)}\n.compare{display:grid;grid-template-columns:1fr 1fr;gap:10px}.compare .box{margin:0;padding:13px}.compare .box:last-child{border-color:#89f7d061;background:#74d7be0e}.compare small{display:block;font-size:12px}.compare b{font-size:18px}.compare .val{padding:11px 0;border-top:1px solid #ffffff16}.compare h2{margin-bottom:13px}.compare .val b{display:block;margin-top:3px}.compare .total{font-weight:730;font-size:25px;letter-spacing:-1px;margin-top:5px}\n.ask{margin:0 0 0 auto;max-width:83%;border-radius:19px 19px 5px 19px;background:linear-gradient(120deg,#814664,#684062);padding:14px 17px;line-height:1.45;font-size:15px}\n.reply{margin-right:20px;border-radius:19px 19px 19px 5px}.reply p{font-size:14px;line-height:1.45;margin:10px 0 0}.query{border-radius:25px;background:#ffffff0b;border:1px solid #ffffff20;padding:7px 7px 7px 17px;color:var(--d);margin-top:18px}.query b{background:#ffaf79;color:#351726;font-size:24px;width:36px;height:36px;display:grid;place-items:center;border-radius:50%}\n.preset{border-radius:15px;margin-top:10px;padding:12px 14px;background:#ffffff09;color:#ffddc6;font-size:13px}.seg{display:flex;gap:4px;margin:18px 0 12px}.seg div{height:13px;border-radius:5px}.tip{width:342px;margin:14px auto}.advice .row{gap:9px}\n.slide{padding:12px 0 15px}.compare .val{padding:10px 0}.compare h2{margin-bottom:9px}.foot{margin-top:12px}\n.content{padding:1px 15px}.page{padding-top:12px}.page .box{margin-top:0;margin-bottom:11px}.tabs button{font-size:12.5px}\n.controls{padding:5px 16px}.controls .slide{padding:6px 0 0}.slide .split{height:30px;font-weight:550}.slide button{padding:6px 9px;border-radius:10px;background:#ffffff0b;font-size:15px;font-weight:670;color:var(--tone)}\n.range{height:34px;position:relative;cursor:grab;touch-action:none;outline-offset:1px}.range:before,.range i{position:absolute;height:7px;top:12px;border-radius:8px;left:8px}.range:before{content:'';right:8px;background:#ffffff12}.range i{background:linear-gradient(90deg,color-mix(in srgb,var(--tone),#e03269 30%),var(--tone));width:calc((100% - 16px)*var(--p))}.range i:after{content:'';width:16px;height:16px;position:absolute;right:-10px;top:-6px;background:#fff2e5;border:2px solid var(--tone);border-radius:50%;box-shadow:0 0 11px #ffa25455;transition:transform .15s}.range.active i:after{transform:scale(1.3)}.range.fine i:after{background:var(--m);box-shadow:0 0 18px var(--m)}\n.foot{width:100%;margin:0;height:44px}.metrics b{font-size:15px}.summary{padding:13px 15px}.chip{padding:7px 11px}\n.compare .box{padding:13px 11px}.compare .total{font-size:22px}.compare .val{padding:9px 0}.compare .val b{font-size:16px}.compare .chip{margin-top:10px;justify-content:center;width:100%}.compare h2{margin-bottom:10px}.compare .winner{box-shadow:inset 0 0 0 1px #74edc2aa;background:#74d7be0e}.compare .box:not(.winner){background:#ffffff09;border-color:#ffffff20}\n.page .line{padding:11px 0}.page .line:last-child{padding-bottom:0}.amount button{font-size:20px;background:#ffffff10;color:var(--a);border-radius:10px;width:34px;height:34px}\n.page .ask{margin-bottom:12px}.preset{width:100%}.query{margin:13px 0}.query input{border:none;background:none;width:86%;color:white;font-size:16px;outline:none}.query input::placeholder{color:#d8c6df}.query button{width:36px;border-radius:50%;height:36px;background:var(--a);color:#281528;font-size:21px}\n#shade{position:absolute;inset:0;background:#100717b8;backdrop-filter:blur(7px);z-index:30;padding:116px 16px 0}#sheet{background:#321f3a;border-radius:24px;padding:20px;border:1px solid #ffffff24;max-height:590px;overflow:auto;touch-action:pan-y}#sheet label{display:block;color:#ecd9ea;font-size:13px;margin:12px 0}#sheet input{display:block;width:100%;font:600 17px I;color:white;background:#211127;border:1px solid #ffffff23;border-radius:13px;padding:10px;margin-top:5px}#sheet .foot{margin-top:15px}.del{padding:10px;color:#ffb6a8}.listbtn{width:100%;text-align:left;padding:13px 0;border-bottom:1px solid #ffffff18}#readout{display:inline-block}#sum{font-size:38px}.sub{font-size:13px}.head{margin-top:16px}.page .desc{font-size:13px}#rail{height:457px}\n.compare .val{padding:6px 0}.compare .val b{font-size:15px}.compare .box{margin-bottom:9px}.page .line{padding:9px 0}.page .line:last-child{padding-bottom:0}.page .ask{padding:12px 14px}.page .reply{padding:12px 14px}.reply p{margin:7px 0 0}.preset{margin-top:8px}.query{margin:11px 0}.foot:disabled{opacity:.55}.compare .total{font-size:20px}.page .metrics b{font-size:14px}.page .metrics>div{padding-left:6px}.page .metrics>div:first-child{padding-left:0}.shared{margin-bottom:10px;padding:12px 14px}.shared .metrics b{font-size:16px}\n.view{position:relative;overflow:hidden;isolation:isolate;background:#240e2b;color:white;min-height:calc(100dvh - 150px);overflow-wrap:anywhere}\n.land{top:-96px;width:100%;height:356px}\nsection{height:160px;padding:10px 20px}\n.bar{display:flex;height:9px;overflow:hidden;background:#ffffff17;border-radius:12px}.bar i{display:block;height:100%;border-radius:10px}\n.orb{background:url(fajranto-180.png) center/cover;width:30px;height:30px;border-radius:10px}\n.content{height:auto;min-height:calc(100dvh - 305px);padding-bottom:44px}\n#rail{touch-action:pan-y pinch-zoom;align-items:flex-start;user-select:none;display:flex;height:auto}\n.page{flex:0 0 100%;width:100%;min-width:0}.inactive{height:0;pointer-events:none}\n#shade{position:fixed;inset:0;background:transparent;margin:auto;border:0;color:white;width:min(390px,100%);height:auto;padding:14px;max-height:92dvh;backdrop-filter:none}#shade::backdrop{background:#100717ad;backdrop-filter:blur(6px)}#sheet{max-height:80dvh;overscroll-behavior:contain}\n.fullLumi{display:flex;align-items:center;gap:7px}.metrics>div,.compare>div{min-width:0}.compare{grid-template-columns:repeat(2,minmax(0,1fr))}\n#sheet .chip{margin:12px 4px 0 0}.query input{min-width:0}.del{font-size:20px}.page .slide{padding-bottom:0}.slide .split{height:auto;min-height:30px}.range{user-select:none;-webkit-touch-callout:none}\n.light .content{background:#fff5ee;color:#331e36;--d:#664960;--l:#37112222;--m:#137366;--a:#933c15;--v:#6542a1}\n.light .box,.light .chip,.light .tabs,.light .compare .box:not(.winner),.light .preset{background:#f7e5df;color:#331e36}.light .box{border-color:#e8cdd5}.light .tabs button[aria-pressed=true],.light .ask{color:white}.light .desc,.light .slide button,.light .query input{color:#684360}.light .query input::placeholder{color:#755871}.light .range:before,.light .query,.light .value{background:#4b195718}.light .query button{color:white}.light .bar{background:#5b305030}\n@media(max-width:365px){.page .metrics b,.slide button{font-size:13px}.page .box{padding:10px}.page .controls{padding:6px 12px}.tabs button{font-size:11px}.amount{gap:4px}.amount b{font-size:14px}.page .slide .split{font-size:13px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important}}\n.fullLumi .ic{width:16px;height:16px}.page .foot{touch-action:manipulation}.page .amount button{touch-action:manipulation}\n.page .foot{scroll-margin-bottom:130px}#schedule .chip{min-height:32px}.view .page .advice{padding:12px 14px}.page .line{padding:9px 0}\n";main.className='view'+(host.closest('main')?.dataset.cards43==='light'?' light':'');root.append(style,main);
 style.textContent+=UI274.shared;const active=()=>mount.isConnected&&page3==='math'&&!masked&&state===source&&M()===k&&scope===smartScope117();
 const ic=(k)=>'<svg class="ic" viewBox="0 0 24 24"><path d="'+({prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',spark:'M10 3Q9 11 2 12Q9 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2v6m-3-3h6',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2'}[k])+'"/></svg>'
const split=(a,b,c='')=>'<div class="split '+c+'">'+a+b+'</div>',h=x=>'<h2>'+x+'</h2>',sm=x=>'<small>'+x+'</small>',b=x=>'<b>'+x+'</b>',box=(x,c='')=>'<div class="box '+c+'">'+x+'</div>',chip=s=>'<div class="chip">'+s+ic('down')+'</div>',badge=s=>'<div class="badge">'+s+'</div>',dot=c=>'<i class="dot" style="--c:var(--'+c+')"></i>',metrics=(...arr)=>'<div class="metrics">'+arr.map(([k,v])=>'<div>'+sm(k)+b(v)+'</div>').join('')+'</div>',tip=t=>'<div class="tip">'+ic('spark')+'<span>'+t+'</span></div>',bar=(p,c='a',q=0)=>'<div class="bar"><i style="width:'+p+'%;background:var(--'+c+')"></i>'+(q?'<i style="width:'+q+'%;background:var(--v)"></i>':'')+'</div>'
 const tabs=[loc312('Symulator','Simulator','Симулятор'),loc312('Porównaj','Compare','Порівняти'),loc312('Z grafiku','Schedule','Графік'),'Lumi'],fields=[loc312('Liczba zmian','Shifts','Кількість змін'),loc312('Płatny czas na zmianę','Paid time per shift','Час за зміну'),loc312('Stawka netto','Net hourly rate','Ставка нетто'),loc312('Napiwki na zmianę','Tips per shift','Чайові за зміну')],colors=['#ffb579','#c5abff','#ffb579','#94ead9']
const btn=(a,t,c='')=>'<button type="button" class="'+c+'" data-a="'+a+'">'+t+'</button>', foot=(a,t)=>btn(a,t,'foot'),row=(a,v)=>split(a,b(v),'line'),desc=t=>'<div class="desc">'+t+'</div>',esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'),fmt=n=>money(n).replace(/[.,]00(?= )/,''),time=n=>Math.floor(n/60)+' h'+(n%60?' '+n%60+' min':''),show=(j,n)=>[n,time(n),fmt(n)+'/h',fmt(n)][j]

 const z=summary(k),pr=on('plan')?forecast():z;
 const upcoming=on('plan')?P.forecastRows171(w,state.rows,l.marks32,dateNow,minute,state.rate,l.l4105).filter(r=>parts(r).some(p=>p.d.startsWith(k))):[];
 const uncertain=!!(pr.review235||pr.payrollIncomplete167||z.payrollIncomplete167||pr.absence172?.review||z.absence172?.review);
 const worked=state.rows.filter(r=>!r.only50&&r.day.startsWith(k)),n=worked.length;
 const avg=arr=>arr.length?Math.round(arr.reduce((s,r)=>s+length233(r),0)/arr.length):480;
 const term=P.term(w,k===dateNow.slice(0,7)?dateNow:k+'-01');
 const plain=t=>!t||t.mode==='hour'&&!t.gross&&!t.expired167&&!t.ot&&!t.night;
 const simple=plain(term)&&!l.driver15?.on&&!P.config170(w,k)?.enabled&&!pr.estimated&&!pr.fixed&&!uncertain&&
 !w.terms.some(t=>t.day.startsWith(k)&&!plain(t))&&upcoming.every(r=>!r.uncertain233&&r.day.startsWith(k)&&parts(r).every(p=>p.d.startsWith(k)))&&
 pr.net-z.net===upcoming.reduce((a,r)=>a+Math.round(r.rate*length233(r)/60),0);
 const total=([n,m,r,t])=>n*(Math.round(m*r/60)+t),mins=[1,1,0,0],maxs=[31,1440,9999999,99999999];
 const rate=plain(term)?term?.rate??state.rate:0;
 const base=[Math.min(31,n+upcoming.length||1),Math.min(1440,Math.max(1,avg(upcoming.length?upcoming:worked))),Math.min(maxs[2],rate),n?Math.min(maxs[3],Math.round(z.tips/n)):0];
 const initialPlan=[upcoming.length,upcoming[0]?.rate??base[2],base[1]];
 let asked=false,sim=base.slice(),variants=[base.slice(),[base[0],base[1],Math.min(maxs[2],base[2]+200),base[3]]],plan=initialPlan.slice(),lumi,question,notice='',context='',historyList=w.history259||[];
 let forecastLabel=T('Prognoza|Forecast|Прогноз'),computed=pr.net+z.tips;
 const controls=fields.map((f,j)=>'<div class="slide" style="--tone:'+colors[j]+'">'+split(f,btn('edit'+j,'','value'))+'<div role="slider" tabindex="0" aria-label="'+f+'" aria-valuemin="'+mins[j]+'" aria-valuemax="'+maxs[j]+'" data-slider="'+j+'" class="range"><i></i></div></div>').join('')
const pages=[box(controls,'controls')+'<div id="metrics"></div>'+foot('save',loc312('Zapisz symulację','Save simulation','Зберегти розрахунок')),'<div id="ab"></div>','<div id="schedule"></div>','<div id="chat"></div><form class="query split"><input aria-label="'+loc312('Pytanie do Lumi','Question for Lumi','Питання до Lumi')+'" maxlength="74" placeholder="'+loc312('Np. 12 zmian po 8 godzin','E.g. 12 shifts of 8 h','Напр. 12 змін по 8 год')+'"><button aria-label="'+loc312('Wyślij','Send','Надіслати')+'">↑</button></form>'+foot('apply',loc312('Przenieś na suwaki','Apply to sliders','На повзунки'))]
main.innerHTML=refresh250.art258()+'<section>'+split('<h1>'+loc312('Kalkulator','Calculator','Калькулятор')+'</h1>',btn('history',ic('clock')+loc312('Historia','History','Історія'),'scope'))+'<div class="head"></div><strong id="sum"></strong><div class="sub"></div></section><div class="content"><div class="tabs"><i></i>'+tabs.map((t,i)=>'<button data-tab="'+i+'">'+t+'</button>').join('')+'</div><div id="rail">'+pages.map(c=>'<div class="page">'+c+'</div>').join('')+'</div></div><dialog id="shade"><div id="sheet" role="dialog" aria-modal="true"></div></dialog>'
const rail=$('#rail'),reduce=matchMedia('(prefers-reduced-motion:reduce)')
let scale=1,x=0,current=0,motion,drag=null,hold,shown=-1,lastSum,raf

 function schedule(step){
 const [count,r,m]=plan,delta=r-initialPlan[1],more=Math.max(0,count-upcoming.length),included=upcoming.slice(0,count);
 let minutes=pr.minutes-z.minutes,inc=pr.net-z.net;
 if(simple){
 minutes=included.reduce((a,s)=>a+length233(s),0)+more*m;
 inc=included.reduce((a,s)=>a+Math.round((s.rate+delta)*length233(s)/60),0)+more*Math.round(m*r/60)
 }
 computed=z.net+inc+z.tips;
 const equal=upcoming.every(s=>length233(s)===m),same=upcoming.every(s=>s.rate===initialPlan[1]),changed=delta||count!==initialPlan[0]||m!==initialPlan[2];
 const note=uncertain?warning235(pr)||T('Sprawdź dane płacowe.|Check payroll data.|Перевірте дані оплати.'):!simple?T('Dla tych zasad użyj pełnej symulacji płacowej.|Use payroll scenarios for these terms.|Скористайтеся повною симуляцією зарплати.'):
 count<upcoming.length?loc312('Pominięto ostatnie zmiany od ','Excluding shifts from ','Пропуск змін від ')+shortDate(upcoming[count].day)+'.':more?loc312('Dodatkowe zmiany są tylko symulacją.','Extra shifts are simulated only.','Додаткові зміни лише для розрахунку.'):loc312('Zmiany dotyczą tylko przyszłych godzin.','Only future hours are affected.','Зміни стосуються лише майбутніх годин.');
 const label=equal?loc312('Zmiany po ','Shifts of ','Зміни по ')+time(m):loc312('Liczba zmian','Shifts','Кількість змін');
 const forecastBox=box(split(h(monthLabel(k)),badge(uncertain?loc312('Sprawdź grafik','Check schedule','Перевірте графік'):changed?loc312('Symulacja','Simulation','Симуляція'):pr.estimated?loc312('Szacunek','Estimate','Оцінка'):loc312('Z aplikacji','From app','З програми')))+
 '<div class="seg"><div style="flex:'+z.minutes+';background:#ffb579"></div><div style="flex:'+Math.max(0,minutes)+';background:#c5abff"></div></div>'+
 split(sm(dot('a')+loc312('Zapisane · ','Logged · ','Записано · ')+time(z.minutes)),sm(dot('v')+loc312('Plan · ','Planned · ','План · ')+time(Math.max(0,minutes))))+
 row(loc312('Wypracowane netto','Net earned','Зароблено нетто'),fmt(z.net))+row(loc312('Zapisane napiwki','Recorded tips','Записані чайові'),fmt(z.tips))+row(loc312('Z grafiku','Schedule','Графік'),uncertain?'—':(inc>=0?'+':'')+fmt(inc)));
 const options=simple?split(label,step(0,count))+'<div style="height:10px"></div>'+split(same?loc312('Stawka za godzinę','Hourly rate','Погодинна ставка'):loc312('Zmiana stawek','Rate change','Зміна ставок'),step(1,fmt(same?r:delta)))+
 (more?split(loc312('Czas dodatkowej zmiany','Extra shift duration','Час додаткової зміни'),btn('extra',time(m),'chip')):''):'';
 $('#schedule').innerHTML=forecastBox+box(options+desc(esc(note)),'advice')+(simple?foot('save',loc312('Zapisz wariant','Save scenario','Зберегти варіант')):on('tax')?foot('tax',loc312('Symulacje wynagrodzenia','Payroll scenarios','Варіанти зарплати')):'')
 }
 function shortDate(d){return date(d).toLocaleDateString(loc312('pl','en','uk'),{day:'numeric',month:'short'})}
 function hero(i,live=false){
let diff=total(variants[1])-total(variants[0]),sum=[total(sim),Math.abs(diff),computed,total(lumi)][i]
$('.head').textContent=[loc312('Za wszystkie zmiany','All shifts','За всі зміни'),diff?loc312('Więcej w wariancie ','Higher total in ','Більше у варіанті ')+(diff>0?'B':'A'):loc312('Oba warianty równe','Equal totals','Однакові суми'),forecastLabel,loc312('Wariant Lumi','Lumi scenario','Варіант Lumi')][i]
$('.sub').textContent=[time(sim[0]*sim[1])+loc312(' pracy',' worked',' роботи'), loc312('Różnica w sumie netto','Net difference','Різниця нетто'),loc312('Netto z napiwkami','Net with tips','Нетто з чайовими'),time(lumi[0]*lumi[1])+loc312(' pracy',' worked',' роботи')][i]
if(i===2&&uncertain){cancelAnimationFrame(raf);lastSum=undefined;$('#sum').textContent='—';return}if(lastSum===sum)return
lastSum=sum;cancelAnimationFrame(raf)
let initial=shown<0||live||reduce.matches?sum:shown,t=performance.now()
function tick(now){if(!mount.isConnected||page3!=='math')return;let p=initial===sum||!UI274.motion()?1:Math.max(0,Math.min(1,(now-t)/235));shown=Math.round(initial+(sum-initial)*(1-(1-p)**3));const label=fmt(shown);$('#sum').innerHTML=label.replace(/ (zł|PLN|зл)$/, ' <span>$1</span>');$('#sum').style.fontSize=label.length>12?'26px':label.length>9?'31px':'39px';if(p<1)raf=requestAnimationFrame(tick)}
tick(t)
}
function update(live=false){
root.querySelectorAll('.range').forEach((el,j)=>{let v=sim[j];el.style.setProperty('--p',(v-mins[j])/([31,Math.max(960,v),Math.max(6000,v),Math.max(10000,v)][j]-mins[j]));el.setAttribute('aria-valuenow',v);el.setAttribute('aria-valuetext',show(j,v));el.previousElementSibling.lastChild.textContent=show(j,v)})
$('#metrics').innerHTML=box(metrics([loc312('Za pracę','Pay','За роботу'),fmt(total(sim)-sim[0]*sim[3])],[loc312('Napiwki','Tips','Чайові'),fmt(sim[0]*sim[3])],[loc312('Na zmianę','Per shift','За зміну'),fmt(total(sim)/sim[0])]),'summary')
hero(current,live)
}
function others(){

 if(context!==sim.join('/')){context=sim.join('/');asked=false;lumi=sim.slice();lumi[2]=Math.min(maxs[2],sim[2]+200);question=loc312('A gdybym zarabiał ','What if I earned ','А якщо заробляти ')+fmt(lumi[2])+loc312(' na godzinę?',' per hour?',' за годину?');notice='';$('[data-a=apply]').disabled=false}
 const d=total(variants[1])-total(variants[0])
const common=[0,2,3].filter(k=>variants[0][k]===variants[1][k]&&(k!==0||variants[0][1]===variants[1][1]))
const commonVals=v=>[v[0]+' × '+time(v[1]),'',show(2,v[2]),fmt(v[3])]
$('#ab').innerHTML=(common.length?box(metrics(...common.map(k=>[[loc312('Zmiany','Shifts','Зміни'),'',loc312('Stawka','Rate','Ставка'),loc312('Napiwki / zmianę','Tips / shift','Чайові / зміну')][k],commonVals(variants[0])[k]])),'shared'):'')+'<div class="compare">'+variants.map((v,j)=>box(split(h(loc312('Wariant ','Option ','Варіант ')+'AB'[j]),d&&(d>0)===!!j?'<span class="good">✓</span>':'')+[loc312('Zmiany','Shifts','Зміни'),loc312('Stawka','Rate','Ставка'),loc312('Napiwki / zmianę','Tips / shift','Чайові / зміну')].map((f,k)=>common.includes([0,2,3][k])?'':'<div class="val">'+sm(f)+b([v[0]+' × '+time(v[1]),show(2,v[2]),fmt(v[3])][k])+'</div>').join('')+'<div class="total">'+fmt(total(v))+'</div>'+bar(100*total(v)/Math.max(1,...variants.map(total)))+btn('var'+j,loc312('Edytuj','Edit','Змінити'),'chip'),d&&(d>0)===!!j?'winner m':'')).join('')+'</div>'+box(split(loc312('Wstaw z symulatora','Copy simulation','З симулятора'),btn('copy0',loc312('Do A','To A','До A'),'chip')+btn('copy1',loc312('Do B','To B','До B'),'chip')),'summary')+foot('save',loc312('Zapisz porównanie','Save comparison','Зберегти порівняння'))
const step=(j,v)=>'<div class="amount">'+btn('less'+j,'−')+b(v)+btn('more'+j,'+')+'</div>'

 schedule(step);
 $('#chat').innerHTML='<div class="ask">'+esc(question)+'</div>'+box('<div class="row"><i class="orb"></i>'+btn('fullLumi',h('Lumi')+ic('next'),'fullLumi')+'</div><p>'+ (notice||lumi[0]+' × '+time(lumi[1])+loc312(' przy stawce ',' at ',' за ставкою ')+show(2,lumi[2])+loc312('. Napiwki po ','. Tips of ','. Чайові по ')+fmt(lumi[3])+''+loc312(' na zmianę.',' per shift.',' за зміну.')+'<br><b class="good">'+(total(lumi)>=total(sim)?'+':'−')+fmt(Math.abs(total(lumi)-total(sim)))+'</b>'+loc312(' względem symulatora.',' vs simulator.',' проти симулятора.')+'')+'</p>','reply advice')+[loc312('A gdybym pracował po 9 godzin?','What about 9 hours?','А якщо по 9 годин?'),loc312('Dolicz po 40 zł napiwków na zmianę','40 PLN tips per shift','По 40 зл чайових за зміну')].map((t,j)=>btn('ask'+j,split(t,ic('next')),'preset')).join('')
}
let pressed276;function display(v){x=Math.max(0,Math.min(3,v));rail.style.transform='translate3d('+(-x*100)+'%,0,0)';$('.tabs i').style.transform='translateX('+100*x+'%)';if(pressed276!==Math.round(x)){pressed276=Math.round(x);root.querySelectorAll('[data-tab]').forEach((b,i)=>b.setAttribute('aria-pressed',pressed276===i));hero(pressed276)}}
function go(i){cancelAnimationFrame(motion);const start=x,t=performance.now(),dest=current=Math.min(3,Math.max(0,i));Array.from(rail.children).forEach((c,j)=>{c.inert=j!==dest;c.classList.toggle('inactive',j!==dest)})
function frame(now){if(!mount.isConnected||page3!=='math')return;let p=start===dest||!UI274.motion()?1:Math.max(0,Math.min(1,(now-t)/320));display(start+(dest-start)*(1-(1-p)**3));if(p<1)motion=requestAnimationFrame(frame)}
frame(t)}

 guardLumi199($('.query input'),()=>{});
 function ask(t){
 if(!t||window.Lumi125?.secret199(t))return;
 const next=lumi125()?.calculate259(t,asked?lumi:sim);
 notice=next?'':loc312('Spróbuj „8 zmian po 9 h”, „35 zł za godzinę” lub „bez napiwków”.','Try “8 shifts of 9 h”, “35 PLN per hour” or “no tips”.','Спробуйте «8 змін по 9 год», «35 зл за годину» або «без чайових».');
 if(next){lumi=next;asked=true}
 question=t;others();hero(3);$('.query input').value='';$('[data-a=apply]').disabled=!next;
 }
 $('.query').onsubmit=e=>{e.preventDefault();$('.query input').blur();ask($('.query input').value.trim())};
 function closeSheet(){if($('#shade').open)$('#shade').close();$('#sheet').innerHTML=''}
 function sheet(title,content){
 $('#sheet').innerHTML=split(h(title),btn('close',loc312('Zamknij','Close','Закрити'),'chip'))+content;
 if(!$('#shade').open)$('#shade').showModal();
 if(!reduce.matches)$('#sheet').animate([{transform:'translateY(25px)',opacity:0},{transform:'none',opacity:1}],{duration:220})
 }
 function edit(j,which){
 const v=which==null?sim:variants[which],ids=j==null?[0,1,2,3]:[j]
 const inp=(k,t,a,m,M,step=1)=>'<label>'+t+'<input name="'+k+'" type="number" inputmode="'+(step===1?'numeric':'decimal')+'" required min="'+m+'" max="'+M+'" step="'+step+'" value="'+a+'"></label>'
 sheet(j==null?loc312('Wariant ','Option ','Варіант ')+'AB'[which]:loc312('Dokładna wartość','Exact value','Точне значення'),'<form>'+ids.map(k=>k===1?inp('h',loc312('Godziny','Hours','Години'),Math.floor(v[1]/60),0,24)+inp('m',loc312('Minuty','Minutes','Хвилини'),v[1]%60,0,59):inp('x'+k,fields[k],k?v[k]/100:v[k],mins[k],k?maxs[k]/100:maxs[k],k?.01:1)).join('')+'<p class="accent"></p><button class="foot">'+loc312('Zastosuj','Apply','Застосувати')+'</button></form>')
 $('#sheet form').onsubmit=e=>{e.preventDefault();let data=new FormData(e.target),a=[...v];for(let k of ids)a[k]=k===1?60*Number(data.get('h'))+Number(data.get('m')):Math.round(Number(data.get('x'+k))*(k?100:1))
 if(!a[1]||a[1]>1440){$('#sheet p').textContent=loc312('Wpisz czas od 1 min do 24 h.','Enter 1 min to 24 h.','Введіть від 1 хв до 24 год.');return}
 if(which==null)sim=a;else variants[which]=a;closeSheet();others();update()}
}

 function historyView(){
 const records=historyList.map((o,j)=>{
 const val=o.tab===2?fmt(o.result):o.tab?o.data.map(v=>fmt(total(v))).join(' / '):fmt(total(o.data));
 return '<div class="split">'+btn('load'+j,split(b(tabs[o.tab]),val)+sm((o.tab===2?monthLabel(o.month)+' · ':'')+new Date(o.at).toLocaleString()),'listbtn')+btn('delete'+j,'×','del')+'</div>'
 }).join('');
 sheet(loc312('Historia symulacji','Saved simulations','Історія розрахунків'),desc(loc312('Zapisane warianty tej pracy · do 30 pozycji.','Saved for this job · up to 30 entries.','Для цієї роботи · до 30 записів.'))+(records||desc(loc312('Nie masz jeszcze zapisanych wariantów.','No saved scenarios yet.','Немає збережених варіантів.')))+btn('goal',loc312('Ile godzin do celu?','Hours to target?','Годин до цілі?'),'chip')+(on('tax')?btn('tax',loc312('Kalkulator wynagrodzenia','Pay calculator','Калькулятор зарплати'),'chip'):''))
 }
 function writeHistory(list,remove=false){
 if(!active()||busy)return;
 const tab=current;
 save({look:{...l,work30:{...w,history259:list}}},null,selected,'',null,null,()=>{
 if(masked||page3!=='math'||scope!==smartScope117()||k!==M())return;
 document.getElementById('math3').firstChild?.restore259?.(sim,variants,plan,tab,remove)
 },()=>{if(active())sheet(loc312('Nie zapisano','Not saved','Не збережено'),desc(loc312('Sprawdź połączenie i spróbuj ponownie.','Check your connection and retry.','Перевірте з’єднання і повторіть.')))})
 }
 function setPlan(a){
 const delta=a[1]-initialPlan[1];
 if(!simple||a[0]>upcoming.length+31||upcoming.some(s=>s.rate+delta<0||s.rate+delta>maxs[2]))return false;
 plan=a.slice();return true
 }
 mount.restore259=(s,v,p,t,remove)=>{
 sim=s.slice();variants=v.map(a=>a.slice());setPlan(p);current=t;others();update();go(t);
 if(remove)historyView();else sheet(loc312('Zapisano w historii','Saved to history','Збережено в історії'),desc(tabs[t])+foot('history',loc312('Zobacz historię','View history','Переглянути історію')))
 };
 others();update();go(0)
 let block=false
function slider(e){
 const d=drag,j=d.j,dx=(e.clientX-d.start)/scale
 let v=d.fine?d.v+Math.round(dx):mins[j]+(e.clientX-d.left)*d.span/d.w
 let step=d.fine?1:[1,1,25,100][j],val=Math.min(d.fine?maxs[j]:d.max,Math.max(mins[j],Math.round(v/step)*step))
 if(val!==sim[j]){sim[j]=val;update(true);if(j===0)navigator.vibrate?.(6)}
}
rail.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.matches('input'))return
 block=false;const el=e.target.closest('.range')
 drag={x:e.clientX,y:e.clientY,id:e.pointerId,v:x,t:performance.now(),el}
 if(el){
 let r=el.getBoundingClientRect(),j=+el.dataset.slider,max=[31,Math.max(960,sim[j]),Math.max(6000,sim[j]),Math.max(10000,sim[j])][j]
 Object.assign(drag,{j,left:r.left+8*scale,w:r.width-16*scale,span:max-mins[j],max,v:sim[j],start:e.clientX})
 el.setPointerCapture(e.pointerId);el.classList.add('active')
 hold=setTimeout(()=>{if(!drag||drag.moved)return;drag.fine=true;el.classList.add('fine');$('.sub').textContent=loc312('Tryb precyzyjny · ','Fine adjustment · ','Точний режим · ')+[loc312('1 zmiana','1 shift','1 зміна'),loc312('1 minuta','1 minute','1 хвилина'),loc312('1 grosz','0.01 PLN','0,01 зл'),loc312('1 grosz','0.01 PLN','0,01 зл')][j]},400)
 }}
rail.onpointermove=e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return
 let dx=(d.x-e.clientX)/scale,dy=(d.y-e.clientY)/scale
 if(d.el){if(Math.abs(dx)>2||d.fine){d.moved=true;slider(e)}return}
 if(!d.moved&&Math.abs(dx)>6&&Math.abs(dx)>Math.abs(dy)){d.moved=block=true;cancelAnimationFrame(motion);rail.setPointerCapture(e.pointerId)}
 if(d.moved)display(d.v+dx/rail.clientWidth)
}
rail.onpointerup=rail.onpointercancel=e=>{
 const d=drag;if(!d||e.pointerId!==d.id)return
 clearTimeout(hold)
 if(d.el){if(!d.fine&&!d.moved&&e.type==='pointerup')slider(e);d.el.classList.remove('active','fine');update(true);others()}
 else if(d.moved){let dx=(d.x-e.clientX)/scale;go(e.type==='pointerup'&&Math.abs(dx)>55?Math.round(d.v)+Math.sign(dx):current)}
 drag=null
}

 main.onclick=e=>{
 if(e.target.id==='shade')return closeSheet()
 const el=e.target.closest('button');if(!el||busy||masked||block&&e.detail&&rail.contains(el))return
 if(el.dataset.tab!=null)return go(+el.dataset.tab)
 const a=el.dataset.a;if(!a)return
 const j=Number(a.slice(-1))
 if(a==='close')closeSheet()
 if(a.startsWith('edit'))edit(j)
 if(a.startsWith('var'))edit(null,j)
 if(a.startsWith('copy')){variants[j]=[...sim];others();hero(1)}

 if(a==='goal'){
 sheet(loc312('Ile godzin do celu?','Hours to target?','Годин до цілі?'),'<form><label>'+loc312('Cel netto (zł)','Net target (PLN)','Ціль нетто (зл)')+'<input type="number" step=".01" required min=".01" max="9999999" value="'+((l.goals?.[k]?.pay||0)/100||'')+'"></label><label>'+loc312('Stawka netto (zł/h)','Net rate (PLN/h)','Ставка нетто (зл/год)')+'<input type="number" step=".01" required min=".01" max="99999.99" value="'+sim[2]/100+'"></label><button class="foot">'+loc312('Oblicz','Calculate','Розрахувати')+'</button><p role="status"></p></form>');
 $('#sheet form').onsubmit=e=>{e.preventDefault();const [a,r]=$('#sheet form').querySelectorAll('input');$('#sheet p').textContent=duration(Math.ceil(Math.round(a.value*100)*60/Math.round(r.value*100)))+loc312(' · bez napiwków',' · without tips',' · без чайових')}
 }
 if(a==='extra'){
 sheet(loc312('Dodatkowa zmiana','Extra shift','Додаткова зміна'),'<form><label>'+loc312('Czas w minutach','Duration in minutes','Час у хвилинах')+'<input type="number" required min="1" max="1440" value="'+plan[2]+'"></label><button class="foot">'+loc312('Zastosuj','Apply','Застосувати')+'</button></form>');
 $('#sheet form').onsubmit=e=>{e.preventDefault();plan[2]=Number($('#sheet input').value);closeSheet();others();hero(2)}
 }
 if(a==='tax'){closeSheet();guard(()=>calculator(null))}
 if(a==='fullLumi'){openSmartCentre116('chat')}
 if(a.startsWith('less')||a.startsWith('more')){
 const v=plan.slice();v[j]=Math.max(0,Math.min(j?maxs[2]:initialPlan[0]+31,plan[j]+(a.startsWith('less')?-1:1)*(j?100:1)));
 if(setPlan(v)){others();hero(2)}
 }
  if(a.startsWith('ask'))ask(el.textContent)
 if(a==='apply'&&!notice){sim=[...lumi];others();go(0);update()}
 if(a==='history')historyView()

 if(a==='save'){
 const record={tab:current,month:k,at:Date.now(),data:structuredClone([sim,variants,plan][current])};
 if(current===2)record.result=computed;
 writeHistory([record,...historyList].slice(0,30))
 }
 if(a.startsWith('delete')){const i=Number(a.slice(6));if(confirm(loc312('Usunąć zapisany wariant?','Delete this scenario?','Видалити варіант?')))writeHistory(historyList.filter((_,k)=>k!==i),true)}
 if(a.startsWith('load')){
 const o=historyList[Number(a.slice(4))],v=structuredClone(o.data);
 if(!o.tab)sim=v;else if(o.tab===1)variants=v;else if(o.month!==k||!setPlan(v))return sheet(loc312('Zapisany wariant','Saved scenario','Збережений варіант'),desc(monthLabel(o.month)+' · '+fmt(o.result))+desc(loc312('Otwórz odpowiedni miesiąc i sprawdź aktualny grafik.','Open the corresponding month and review the schedule.','Відкрийте відповідний місяць і перевірте графік.')));
 closeSheet();others();go(o.tab);update();
 if(o.tab===2&&o.result!==computed)sheet(loc312('Grafik lub rozliczenie zmieniły się','Schedule or pay changed','Графік або виплата змінилися'),desc(loc312('Zapisano ','Saved ','Збережено ')+fmt(o.result)+loc312('. Aktualny wynik to ','. Current total ','. Поточна сума ')+fmt(computed)+'.'))
 }
 }
 root.addEventListener('keydown',e=>{if(e.key==='Escape')closeSheet();if(e.target.matches('input')||$('#shade').open)return;let d=e.key==='ArrowLeft'?-1:e.key==='ArrowRight'?1:0;if(!d)return
if(e.target.matches('.range')){const j=+e.target.dataset.slider;sim[j]=Math.max(mins[j],Math.min(maxs[j],sim[j]+d));update();others()}else go(current+d)})

}

return {layouts272:views248,preview272:refresh250.preview,absences264,lumi261:view=>openSmartCentre116(view),schedule266:()=>guard(()=>plan(null,"month",selected)),settle266:()=>guard(()=>centre130(null,2)),report260:()=>guard(()=>report(null)),lumi260:()=>openSmartCentre116("chat"),math259,goals258,statement256:target=>guard(()=>pay255.open(target,true)),plan256:()=>guard(()=>{if(on('plan')){window.Interface146?.noteAction('plan');plan(null,"month",selected)}}),pick253,shortcuts253:()=>quick(),tools251:()=>refresh250.tools(),status251:()=>refresh250.status(),paint248(z){views248.paint(z);refresh250(z)},refresh250,choose248:views248.choose,openSettings180,featureContext178,quickKeys146:()=>quickOptions146().map(x=>x.k),quickOpen146,learnVisit134:smartVisit134,openCentre130:()=>guard(()=>centre130(null)),openReport127:()=>guard(()=>report()),openScan:()=>guard(()=>scanHome126()),vacationReview120,openSmart661:()=>{if(document.querySelector('dialog[open]')){smartSettings661();return}openSmartCentre116()},eraseSmart116,calendarDays660,paintPlanner660,plannerAdd659,plannerCard658,plannerTile658,plannerMetricNames658,refreshPlanner658,cardNames655,payModel655,payCard655,refreshSmart654,goalCard652,goalHint652,plannerEnabled:()=>on('plan'),openPlanner:()=>guard(()=>plan()),monthPlan,card40,name,modes,dayMenu,summary,forecast,dayValue,refresh,stats,math,adjust,calcLabel,setRate,work,home}
})();
