'use strict';
// L4 records augment the existing absence calendar. No payroll or reminder side effects in 0.6.105.
const L4105Core=(()=>{
 const modes=['auto','simple','manual','none'],dayMs=86400000;
 const validDay=s=>typeof s==='string'&&/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(Date.parse(s+'T00:00Z'))&&new Date(s+'T00:00Z').toISOString().slice(0,10)===s;
 const shift=(d,n)=>new Date(Date.parse(d+'T00:00Z')+dayMs*n).toISOString().slice(0,10);
 const count=(a,b)=>validDay(a)&&validDay(b)?(Date.parse(b+'T00:00Z')-Date.parse(a+'T00:00Z'))/dayMs+1:0;
 const dates=(a,b)=>{const n=count(a,b);if(n<1||n>366)throw Error('range');return Array.from({length:n},(_,i)=>shift(a,i))};
 const validChoice=x=>!!x&&modes.includes(x.mode)&&Number.isInteger(x.pct)&&(x.mode==='auto'?[80,100].includes(x.pct):x.mode==='simple'?x.pct>=0&&x.pct<=100:x.pct===0);
 const initial=()=>({entries:[],defaults:{mode:'auto',pct:80}});
 function valid(data,marks={}){
  if(data===undefined)return true;
  if(!data||typeof data!=='object'||!Array.isArray(data.entries)||data.entries.length>20000||!validChoice(data.defaults))return false;
  if(data.auto115!==undefined&&!['auto','ask','off'].includes(data.auto115))return false;
  if(data.smart113!==undefined&&!(typeof L4106!=='undefined'&&L4106.validSmart113(data.smart113)))return false;
  if(data.analytics!==undefined&&!(typeof L4107!=='undefined'&&L4107.valid(data.analytics)))return false;
  const ids=new Set(),used=new Set();
  for(const x of data.entries){
   if(!validChoice(x)||typeof x.id!=='string'||!/^[a-zA-Z0-9-]{1,64}$/.test(x.id)||ids.has(x.id)||count(x.start,x.end)<1||count(x.start,x.end)>366)return false;
   if(x.finance!==undefined&&!(typeof L4106!=='undefined'&&L4106.valid(x)))return false;
   ids.add(x.id);
   for(const d of dates(x.start,x.end)){if(used.has(d)||marks?.[d]!==3)return false;used.add(d)}
  }
  return true;
 }
 function history(marks={},data){
  const entries=(data?.entries||[]).map(x=>({...x,legacy:false})),used=new Set(entries.flatMap(x=>dates(x.start,x.end)));
  let previous=null;
  for(const d of Object.keys(marks||{}).filter(d=>marks[d]===3&&!used.has(d)).sort()){
   if(previous&&shift(previous.end,1)===d&&count(previous.start,d)<=366)previous.end=d;
   else{previous={id:'legacy-'+d,start:d,end:d,mode:'none',pct:0,legacy:true};entries.push(previous)}
  }
  return entries.sort((a,b)=>b.start.localeCompare(a.start));
 }
 function apply(marks={},data,old,entry){
  const copy={...(marks||{})},record=data||initial(),entries=record.entries.map(x=>({...x}));
  if(old){
   const current=history(marks,data).find(x=>x.id===old.id&&x.start===old.start&&x.end===old.end&&!!x.legacy===!!old.legacy);
   if(!current)throw Error('stale');
   for(const d of dates(old.start,old.end))delete copy[d];
   if(!old.legacy)entries.splice(entries.findIndex(x=>x.id===old.id),1);
  }
  if(entry){
   if(!validChoice(entry))throw Error('choice');
   for(const d of dates(entry.start,entry.end)){if(copy[d]!==undefined)throw Error('overlap');copy[d]=3}
   entries.push({...entry});
  }
  const next={...record,entries,defaults:entry?{mode:entry.mode,pct:entry.pct}:{...record.defaults}};
  if(!valid(next,copy))throw Error('invalid');
  return {marks32:copy,l4105:next};
 }
 function year(marks,y){return Object.keys(marks||{}).filter(d=>d.startsWith(String(y)+'-')&&marks[d]===3).length}
 function planBlocked(p,marks){return marks?.[p.day]===3||p.b<p.a&&p.b>0&&marks?.[shift(p.day,1)]===3}
 return {valid,history,apply,dates,count,year,planBlocked,initial};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=L4105Core;
if(typeof window!=='undefined')window.L4105=(()=>{
 const C=L4105Core,T=(...s)=>loc312(...s),E=(tag,text='',cls='')=>{const e=document.createElement(tag);e.textContent=text;if(cls)e.className=cls;return e};
 const modeName=m=>({auto:T('Ustawowy','Statutory','За законом'),simple:T('Uproszczony / indywidualny','Simplified / custom','Спрощений / індивідуальний'),manual:T('Ręczny','Manual','Ручний'),none:T('Bez świadczenia','No benefit','Без виплати')})[m];
 const title=T('Zwolnienia L4','Sick leave','Лікарняні');
 let dialog,body,heading,snapshot;
 const button=(label,fn,cls='')=>{const b=E('button',label,cls);b.type='button';b.onclick=fn;return b};
 function mount(){
  if(dialog)return;
  dialog=E('dialog');dialog.id='l4105';dialog.setAttribute('aria-labelledby','l4105Title');
  const top=E('div','','row');heading=E('b',title);heading.id='l4105Title';
  const close=button('×',()=>dialog.close(),'close');close.setAttribute('aria-label',T('Zamknij','Close','Закрити'));top.append(heading,close);
  body=E('div','','l4105Body');dialog.append(top,body);document.body.append(dialog);
 }
 function show(h){mount();heading.textContent=h;body.replaceChildren();if(!dialog.open)dialog.showModal();snapshot=state}
 function field(label,tag,value,type){const l=E('label',label),i=E(tag);if(type)i.type=type;if(tag==='input'&&type==='date'){i.min='1900-01-01';i.max='2099-12-31';i.required=true}if(tag==='select')for(const [v,t] of value)i.add(new Option(t,v));else i.value=value;l.append(i);return {l,i}}
 function guard(){if(snapshot!==state||busy)throw Error(T('Dane się zmieniły. Otwórz ponownie.','Data changed. Reopen this panel.','Дані змінилися. Відкрийте знову.'))}
 function issue(e){alert(e.message==='overlap'?T('Zakres obejmuje inne oznaczenie lub zwolnienie. Zmień zakres albo najpierw edytuj istniejący wpis.','The range overlaps another calendar mark or leave. Edit the existing entry or change dates.','Період перетинається з іншою позначкою або лікарняним. Змініть дати чи наявний запис.'):e.message==='stale'?T('Ten okres L4 zmienił się od otwarcia. Otwórz go ponownie z historii.','This sick-leave record has changed. Reopen it from history.','Цей період змінився. Відкрийте його з історії.'):e.message==='invalid'?T('Nie można zapisać rozliczenia: sprawdź zapisane kwoty i ustawienia L4.','Cannot save settlement: check saved amounts and sick leave settings.','Не вдалося зберегти розрахунок: перевірте суми та налаштування.') :['range','choice'].includes(e.message)?T('Sprawdź zakres dat (1–366 dni) i ustawienia.','Check dates (1–366 days) and settings.','Перевірте дати (1–366 днів) і налаштування.'):e.message)}
 // One derived cache per state revision; no background writes, no recurring timer.
 let autoState115,autoPeriods115,autoCache115=new Map();
 function policy115(){return state.look.l4105?.auto115||'auto'}
 function proposals115(scope,force=false){
  if(!window.L4106||typeof Payroll==='undefined'||policy115()==='off'||!force&&policy115()==='ask')return {items:[],net:0,missing:0};
  if(autoState115!==state){autoState115=state;autoPeriods115=C.history(state.look.marks32,state.look.l4105);autoCache115=new Map()}
  const ranges=autoPeriods115.filter(x=>x.start.slice(0,scope.length)<=scope&&x.end.slice(0,scope.length)>=scope&&(x.legacy||!x.finance&&!['manual','none'].includes(x.mode)));
  let ctx;
  const items=ranges.map(old=>{const key=[!!old.legacy,old.id,old.start,old.end].join(':');if(!autoCache115.has(key)){ctx??={w:Work30.work(),rows:state.rows,driver:state.look.driver15,marks:state.look.marks32,worked:new Set(state.rows.flatMap(parts).map(p=>p.d)),P:Payroll,move,rate:state.rate,previous:state.look.l4105?.entries||[],settings:state.look.l4105?.smart113};autoCache115.set(key,window.L4106.propose115(old,ctx))}return {old,...autoCache115.get(key)}});
  let net=0;for(const it of items)if(it.entry)for(const [k,r] of Object.entries(it.entry.finance.months))if(k.startsWith(scope))net+=r.net;
  return {items,net,missing:items.filter(i=>!i.entry).length};
 }
 const source115=s=>({statutory:T('Szacunek ustawowy · zapisane ustawienia','Statutory estimate · saved settings','Оцінка за законом · збережені налаштування'),basis:T('Zapisana podstawa netto','Saved net basis','Збережена база нетто'),history:T('Historia netto','Net pay history','Історія нетто'),schedule:T('Grafik × stawka netto','Schedule × net rate','Графік × ставка нетто'),prior:T('Poprzednie ręczne L4','Previous manual sick leave','Попередній ручний лікарняний')})[s]||'';
 function autoSettings115(y){
  show(T('Automatyzacja L4','Sick leave automation','Автоматизація лікарняних'));
  const f=field(T('Tryb','Mode','Режим'),'select',[['auto',T('Automatyczny podgląd','Automatic preview','Автоматичний перегляд')],['ask',T('Zapytaj mnie','Ask me','Запитай мене')],['off',T('Wyłączony','Off','Вимкнено')]]);f.i.value=policy115();
  const data=state.look.l4105||C.initial();
  body.append(f.l,E('p',T('Automatyczny podgląd nie jest zapisem wypłaty. Potwierdzone kwoty nie zmieniają się. Tryb Zapytaj pokazuje propozycje dopiero po otwarciu rozliczenia.','Automatic previews do not book payments. Confirmed amounts remain unchanged. Ask mode shows suggestions only after opening review.','Автоперегляд не записує виплату. Підтверджені суми не змінюються.'),'l4105Hint'),button(T('Zapisz ustawienia','Save settings','Зберегти налаштування'),()=>{try{guard();if(!['auto','ask','off'].includes(f.i.value))throw Error('choice');save({look:{...state.look,l4105:{...data,auto115:f.i.value}}},dialog,selected,'',null,null,()=>history(y))}catch(e){issue(e)}},'primary'),button(T('Wróć','Back','Назад'),()=>history(y)));
 }
 function review115(y){
  if(masked){alert(T('Odkryj kwoty przed rozliczeniem.','Show amounts before settlement.','Відкрийте суми перед розрахунком.'));return}
  show(T('L4 Auto · propozycje','Sick leave Auto · suggestions','Лікарняні Auto · пропозиції'));
  const model=proposals115(y,true),ready=model.items.filter(i=>i.entry);
  body.append(E('p',T('Kwoty są szacunkowe, a nie potwierdzonymi przelewami. Sprawdź okres, źródło oraz przyjęte warunki. Zapis dotyczy całego wybranego okresu, również na przełomie lat.','Amounts are estimates, not received payments. Check each range, source and assumptions. Saving covers the whole range, including year boundaries.','Суми є оцінками, не отриманими переказами. Перевірте період, джерело та умови.'),'l4105Hint'));
  const chosen=[];
  for(const item of model.items){
   const label=dateLabel(item.old.start)+' – '+dateLabel(item.old.end)+' · ';
   if(item.entry){const l=E('label','','row'),cb=E('input');cb.type='checkbox';cb.checked=true;const rows=Object.values(item.entry.finance.months),total=rows.reduce((a,r)=>a+r.net,0);l.append(cb,E('span',label+'≈ '+money(total)+' · '+source115(item.source)));body.append(l);
    const r=rows[0];let detail='';if(item.source==='schedule')detail=Object.entries(item.entry.finance.months).map(([k,b])=>k+' · '+duration(b.autoEstimate115.minutes)+' · '+money(b.autoEstimate115.rate)+' / h · '+item.entry.pct+'%').join(' ; ');
    else if(item.source==='prior')detail=money(r.autoEstimate115.rate)+' / '+T('dzień','day','день');
    else if(r.smartEstimate113)detail=money(r.smartEstimate113.basis)+' / '+T('miesiąc','month','місяць')+' · '+item.entry.pct+'%';
    else if(r.estimate)detail=T('Podstawa','Basis','База')+' '+money(item.entry.finance.basis)+' · '+item.entry.pct+'% · PIT '+r.estimate.rate+'% · '+(r.estimate.benefitDays?T('zasiłek','benefit','допомога'):T('wynagrodzenie chorobowe','sick pay','лікарняна зарплата'));
    if(detail)body.append(E('p',detail,'l4105Hint'));chosen.push({item,cb})}
   else{const msg=({collision:T('Zapisana praca pokrywa się z L4.','Logged work overlaps leave.','Робота перетинається з лікарняним.'),fixed:T('Stała pensja wymaga indywidualnej korekty.','Fixed salary requires an individual adjustment.','Оклад потребує коригування.'),contract:T('Umowa wymaga indywidualnego rozliczenia.','Contract requires individual settlement.','Договір потребує окремого розрахунку.'),manual:T('Wybrana metoda wymaga ręcznego rozliczenia.','Selected method requires manual settlement.','Потрібен ручний розрахунок.')})[item.reason]||T('Brak historii lub godzin z grafiku. Podaj kwotę podstawy lub godziny.','Missing history or scheduled hours. Enter a basis or hours.','Немає історії або годин графіка. Введіть базу чи години.');
    body.append(E('p',label+msg,'l4105Hint'),button(T('Uzupełnij L4','Complete sick leave','Доповнити лікарняний')+' · '+dateLabel(item.old.start),()=>edit(item.old,item.old.start,item.old.end))) }
  }
  if(ready.length)body.append(button(T('Zapisz wybrane szacunki','Save selected estimates','Зберегти вибрані оцінки'),()=>{try{guard();const selectedItems=chosen.filter(x=>x.cb.checked).map(x=>x.item);if(!selectedItems.length)return;
   if(!confirm(T('Zatwierdzasz wybrane źródła i kwoty jako szacunki? Nie oznaczymy ich jako otrzymanych.','Confirm selected sources and amounts as estimates? They will not be marked received.','Підтверджуєте вибрані джерела та суми як оцінки?')) )return;
   let patch={marks32:state.look.marks32,l4105:state.look.l4105};const defaults=patch.l4105?.defaults||C.initial().defaults;
   for(const it of selectedItems){const x={...it.entry,id:it.old.legacy?crypto.randomUUID():it.old.id};patch=C.apply(patch.marks32,patch.l4105,it.old,x)}
   patch.l4105.defaults={...defaults};save({look:{...state.look,...patch}},dialog,selected);
  }catch(e){issue(e)}},'primary'));
  body.append(button(T('Wróć do historii L4','Back to leave history','Назад до історії'),()=>history(y.slice(0,4))));
 }
 function history(y=selected.slice(0,4)){
  show(title);const now=iso(new Date()),all=C.history(state.look.marks32,state.look.l4105),year=field(T('Rok','Year','Рік'),'select',[...new Set([y,now.slice(0,4),...all.flatMap(x=>[x.start.slice(0,4),x.end.slice(0,4)])])].sort().reverse().map(v=>[v,v]));year.i.value=y;year.i.onchange=()=>history(year.i.value);
  const scope=all.filter(x=>x.start.slice(0,4)<=y&&x.end.slice(0,4)>=y);
  const pending=scope.filter(x=>x.legacy||(!x.finance&&x.mode!=='none'));
  const metrics=E('div','','l4105Metrics');
  for(const [label,value] of [[T('Dni L4 w roku','Sick days this year','Дні лікарняних за рік'),C.year(state.look.marks32,y)],[T('Okresy zwolnień','Leave periods','Періоди лікарняних'),scope.length]]){const box=E('div');box.append(E('small',label),E('b',String(value)));metrics.append(box)}
  body.append(year.l,metrics);if(window.L4107&&window.L4106)analytics(y,now);body.append(button(T('+ Dodaj L4','+ Add sick leave','+ Додати лікарняний'),()=>edit(null,selected,selected),'primary'));
  if(window.L4106){body.append(button(T('Automatyzacja L4','Sick leave automation','Автоматизація лікарняних'),()=>autoSettings115(y)));if(policy115()!=='off'&&pending.length)body.append(button(T('L4 Auto · sprawdź propozycje','Sick leave Auto · review suggestions','Лікарняні Auto · переглянути пропозиції'),()=>review115(y),'primary'))}
  if(window.L4106&&pending.length)body.append(button(T('Rozlicz nierozliczone L4','Settle pending sick leave','Розрахувати нерозраховані лікарняні')+' · '+pending.length,()=>quick(pending.map(old=>({old,entry:{id:old.legacy?crypto.randomUUID():old.id,start:old.start,end:old.end,mode:old.mode,pct:old.pct}})),y),'primary'));
  body.append(E('p',T('Wybierz zapisane L4, aby rozliczyć świadczenie i ewentualne pomniejszenie pensji.','Choose saved sick leave to settle benefits and any salary reduction.','Оберіть лікарняний для розрахунку виплати та зменшення зарплати.'),'l4105Hint'));
  if(!scope.length)body.append(E('p',T('Brak zwolnień w tym roku.','No sick leave this year.','Немає лікарняних за цей рік.')));
  for(const x of scope){
   const b=button('',()=>edit(x,x.start,x.end),'l4105Entry');
   b.append(E('b',dateLabel(x.start)+' – '+dateLabel(x.end)),E('small',C.count(x.start,x.end)+' '+T('dni','days','дн.')+' · '+(x.legacy?T('Dawne oznaczenie · ustal rozliczenie','Legacy mark · configure settlement','Стара позначка · налаштуйте розрахунок'):modeName(x.mode)+' · '+(x.finance?T('Dane rozliczenia','Settlement details','Дані розрахунку'):T('Nierozliczone','Not calculated','Не розраховано')))));body.append(b)
  }
 }
 function analytics(y,today){
  const A=window.L4107,F=window.L4106,data=state.look.l4105,settings=data?.analytics||A.initial(),marks=state.look.marks32||{},worked=new Set(state.rows.flatMap(parts).map(p=>p.d)),model=A.report(marks,data,y,Work30.work().plans,worked,F),ann=A.annual(marks,y,today,settings),cycle=A.cycle(marks,today,settings);
  const panel=E('section','','l4107Panel');panel.append(E('b',T('Statystyki L4','Leave analytics','Статистика лікарняних')));
  const grid=E('div','','l4105Metrics');
  for(const [label,value] of [[T('Zapisane świadczenia netto','Recorded net benefits','Збережені виплати нетто'),(model.total.estimated&&!masked?'≈ ':'')+money(model.total.net)],[T('Godziny z grafiku bez pracy','Unworked scheduled hours','Години графіка без роботи'),duration(model.total.minutes)],[T('Najdłuższy ciąg L4 (w roku)','Longest leave in year','Найдовший лікарняний за рік'),model.longest+' '+T('dni','days','дн.')],[T('Saldo osobnych wypłat','Separate benefit balance','Залишок окремих виплат'),money(model.balance)]]){
   const item=E('div');item.append(E('small',label),E('b',String(value)));grid.append(item)
  }panel.append(grid,E('p',T('Godziny obejmują zapisany grafik, także przyszły; dni z jakąkolwiek zapisaną pracą pomijamy.','Hours use recorded schedules, including future plans; days with any logged work are excluded.','Години враховують графік, також майбутній; дні із записаною роботою пропускаємо.'),'l4105Hint'));
  if(model.total.pending)panel.append(E('p',T('Część wpisów nie ma rozliczenia. Suma obejmuje tylko zapisane kwoty.','Some records are unsettled. Totals include recorded amounts only.','Частина записів не розрахована. Сума охоплює лише збережені суми.'),'l4105Hint'));
  if(ann.future)panel.append(E('p',T('Dni przyszłe w kalendarzu: ','Future marked days: ','Майбутні позначені дні: ')+ann.future,'l4105Hint'));
  const progress=(label,n,limit,sub)=>{const box=E('div','','l4107Counter');box.append(E('b',label),E('span',n+' / '+limit+' '+T('dni','days','дн.')));const bar=E('progress');bar.max=limit;bar.value=Math.min(n,limit);bar.setAttribute('aria-label',label);box.append(bar,E('small',sub));return box};
  if(ann.limit)panel.append(progress(T('Próg wynagrodzenia chorobowego','Sick pay threshold','Поріг лікарняних роботодавця'),ann.used,ann.limit,T('Orientacyjnie pozostało: ','Estimated remaining: ','Орієнтовний залишок: ')+ann.remaining+(ann.invalidExclusion?' · '+T('Sprawdź korektę dni','Review day correction','Перевірте корекцію днів'):'')));
  else panel.append(E('p',T('Próg 33/14 dni: skonfiguruj, jeśli dotyczy umowy o pracę.','33/14-day threshold: configure if employed on a contract of employment.','Поріг 33/14 днів: налаштуйте за трудовим договором.'),'l4105Hint'));
  if(cycle.last)panel.append(progress(T('Okres zasiłkowy · orientacyjnie','Benefit period · indicative','Період виплати · орієнтовно'),cycle.used,cycle.limit,(cycle.closed?T('Ostatni cykl zakończony','Last cycle ended','Останній цикл завершено'):T('Pozostało: ','Remaining: ','Залишок: ')+cycle.remaining)+' · '+T('do ','through ','до ')+cycle.last));
  panel.append(E('p',T('Liczniki są pomocnicze. Nie potwierdzają uprawnienia, płatnika ani kwoty świadczenia. Uzupełnij dane z kadr lub ZUS.','Counters are indicative, not an eligibility or payment decision. Confirm with payroll or ZUS.','Лічильники орієнтовні. Перевірте дані в бухгалтерії або ZUS.'),'l4105Hint'));
  panel.append(button(T('Ustaw liczniki i przypomnienia','Counter and reminder settings','Налаштування лічильників і нагадувань'),()=>analyticsSettings(y),'soft30'));
  const table=E('div','','l4107MonthRows');
  for(const m of model.months.filter(m=>m.days>0)){const row=E('div','','l4107MonthRow');row.append(E('b',monthLabel(m.month)),E('span',m.days+' '+T('dni','days','дн.')+' · '+(m.estimated&&!masked?'≈ ':'')+money(m.net)),E('small',T('Osobno otrzymano: ','Received separately: ','Отримано окремо: ')+money(m.received)+(m.pending?' · '+T('niepełne','incomplete','неповні'):'')));if(m.split)row.append(E('small',T('Wynagrodzenie / zasiłek / bez świadczenia: ','Sick pay / benefit / unpaid: ','Зарплата / допомога / без виплати: ')+[m.split.wage,m.split.benefit,m.split.unpaid].join(' / ')+(m.split.confirmed<m.days?' · '+T('nieustalone dni: ','unclassified days: ','невизначені дні: ')+(m.days-m.split.confirmed):'')));table.append(row)}
  panel.append(table);
  const exportBtn=button(T('Eksport roczny CSV','Annual CSV export','Річний експорт CSV'),()=>{
   try{guard();if(masked)throw Error(T('Odkryj kwoty przed eksportem.','Show amounts before exporting.','Відкрийте суми перед експортом.'));
   const labels=T('Miesiąc|Dni L4|Minuty grafiku|Netto zapisane PLN|Osobne świadczenie PLN|Otrzymano osobno PLN|Saldo osobne PLN|Nierozliczone grupy|Zawiera szacunek (1/0)|Dni wynagrodzenia chorobowego|Dni zasiłku|Dni bez świadczenia|Dni nieustalone','Month|Sick days|Scheduled minutes|Recorded net PLN|Separate benefit PLN|Received separately PLN|Separate balance PLN|Unsettled groups|Includes estimate (1/0)|Sick pay days|Benefit days|Unpaid days|Unclassified days','Місяць|Дні лікарняних|Хвилини графіка|Нетто PLN|Окрема виплата PLN|Отримано окремо PLN|Залишок PLN|Нерозраховані групи|Містить оцінку (1/0)|Дні лікарняної зарплати|Дні допомоги|Дні без виплати|Невизначені дні').split('|');
   const url=URL.createObjectURL(new Blob([A.csv(model,labels)],{type:'text/csv;charset=utf-8'})),a=E('a');a.href=url;a.download='Fajranto-L4-'+y+'.csv';document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000)
   }catch(e){issue(e)}
  });exportBtn.disabled=!!masked;panel.append(exportBtn);body.append(panel)
 }
 function analyticsSettings(y){
  show(T('Liczniki i przypomnienia L4','Leave counters and reminders','Лічильники й нагадування'));const A=window.L4107,data=state.look.l4105||C.initial(),s=data.analytics||A.initial(),cfg=s.annual[y]||{limit:0,before:0,exclude:0},form=E('form');
  const lim=field(T('Próg wynagrodzenia chorobowego · '+y,'Sick pay threshold · '+y,'Поріг лікарняних · '+y),'select',[['0',T('Nie dotyczy / wyłączony','Not applicable / off','Не застосовується / вимкнено')],['33','33 '+T('dni','days','дн.')],['14','14 '+T('dni','days','дн.')]]);lim.i.value=String(cfg.limit);
  const numeric=(label,value,max)=>{const o=field(label,'input',String(value),'number');o.i.min='0';o.i.max=String(max);o.i.step='1';o.i.required=true;return o};
  const before=numeric(T('Dni z historii poza tym profilem','Days from history outside this profile','Дні поза цим профілем'),cfg.before,366),exclude=numeric(T('Dni z kalendarza niewliczane do progu','Marked days excluded from threshold','Дні, які не входять до порогу'),cfg.exclude,366);
  form.append(lim.l,E('p',T('14 dni od roku po ukończeniu 50 lat. Próg nie jest limitem wszystkich zwolnień.','14 days from the year after turning 50. This is not a limit on all sick leave.','14 днів з року після досягнення 50 років. Це не ліміт усіх лікарняних.'),'l4105Hint'),before.l,exclude.l);
  const cl=field(T('Długość okresu zasiłkowego','Benefit period length','Тривалість періоду виплати'),'select',[['182','182'],['270','270'],['91','91']]);cl.i.value=String(s.cycleLimit);
  const baseDay=field(T('Ostatni dzień potwierdzonego okresu (opcjonalnie)','Last day of confirmed period (optional)','Останній день підтвердженого періоду (необов’язково)'),'input',s.baseline?.day||'','date');baseDay.i.required=false;baseDay.i.max=iso(new Date());
  const used=numeric(T('Dni okresu wykorzystane do tej daty (łącznie)','Benefit days used through that date (total)','Використані дні до цієї дати (загалом)'),s.baseline?.used||0,366);
  form.append(cl.l,E('p',T('Łączymy zwolnienia z przerwą do 60 dni. Przy wyjątkach wpisz potwierdzony stan na dzień z dokumentacji ZUS.','Leaves with gaps up to 60 days are grouped. For exceptions, enter the confirmed position from ZUS records.','Об’єднуємо лікарняні з перервою до 60 днів. Для винятків введіть підтверджені дані ZUS.'),'l4105Hint'),baseDay.l,used.l);
  const reminder=field(T('Przypomnienie o końcu L4','Leave end reminder','Нагадування про кінець лікарняного'),'select',[['off',T('Wyłączone','Off','Вимкнено')],['0',T('W ostatnim dniu','On last day','В останній день')],['1',T('1 dzień wcześniej','1 day before','За 1 день')],['2',T('2 dni wcześniej','2 days before','За 2 дні')],['3',T('3 dni wcześniej','3 days before','За 3 дні')]]);reminder.i.value=s.remind?String(s.lead):'off';
  form.append(reminder.l,E('p',T('Przypomnienie pojawia się w otwartej aplikacji. Nie jest powiadomieniem systemowym push.','The reminder appears while the app is open. It is not a push notification.','Нагадування з’являється у відкритому застосунку. Це не push.'),'l4105Hint'));
  const submit=E('button',T('Zapisz ustawienia','Save settings','Зберегти налаштування'),'primary');submit.type='submit';form.append(submit);
  form.onsubmit=e=>{e.preventDefault();try{guard();const v={remind:reminder.i.value!=='off',lead:reminder.i.value==='off'?1:Number(reminder.i.value),annual:{...s.annual,[y]:{limit:Number(lim.i.value),before:Number(before.i.value),exclude:Number(exclude.i.value)}},cycleLimit:Number(cl.i.value)};
   if(baseDay.i.value){if(baseDay.i.value>iso(new Date()))throw Error(T('Wybierz przeszłą lub dzisiejszą datę.','Choose a past or current date.','Оберіть минулу або сьогоднішню дату.'));v.baseline={day:baseDay.i.value,used:Number(used.i.value)}}
   if(!A.valid(v))throw Error(T('Sprawdź ustawienia.','Check settings.','Перевірте налаштування.'));save({look:{...state.look,l4105:{...data,analytics:v}}},dialog,selected)
  }catch(e){issue(e)}};
  body.append(form,button(T('Wróć do historii','Back to history','Назад до історії'),()=>history(y)));
 }
 function refreshReminder(){
  const A=window.L4107,anchor=document.getElementById('mark');if(!A||!anchor)return;
  let b=document.getElementById('l4107Reminder');const r=A.reminder(state.look.marks32,iso(new Date()),state.look.l4105?.analytics);
  if(!b&&!r)return;if(!b){b=button('',()=>history(),'l4107Reminder');b.id='l4107Reminder';b.setAttribute('aria-live','polite');anchor.after(b)}
  b.hidden=!r;if(r)b.textContent=(r.remaining===0?T('L4 kończy się dzisiaj','Sick leave ends today','Лікарняний закінчується сьогодні'):T('L4 kończy się za ','Sick leave ends in ','Лікарняний закінчується через ')+r.remaining+' '+T('dni','days','дн.'))+' · '+dateLabel(r.end);
 }
 function edit(old,start,end){
  show(old?T('Edytuj L4','Edit sick leave','Редагувати лікарняний'):T('Dodaj L4','Add sick leave','Додати лікарняний'));
  const form=E('form'),datesBox=E('div','','pair'),from=field(T('Od','From','Від'),'input',start,'date'),to=field(T('Do','To','До'),'input',end,'date');datesBox.append(from.l,to.l);form.append(datesBox);
  const term=typeof Payroll!=='undefined'?Payroll.term(Work30.work(),start):null;
  const suggested=!term||!term.gross&&term.contract==='job'&&['hour','day'].includes(term.mode)?{mode:'simple',pct:80}:C.initial().defaults;
  const draft=old&&!old.legacy?old:state.look.l4105?.smart113||(old?.legacy?suggested:state.look.l4105?.defaults||suggested);
  const mode=field(T('Sposób rozliczenia','Settlement method','Спосіб розрахунку'),'select',['auto','simple','manual','none'].map(m=>[m,modeName(m)]));mode.i.value=draft.mode;
  const pct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'input',String(draft.mode==='simple'?draft.pct:80),'number');pct.i.min='0';pct.i.max='100';pct.i.step='1';pct.i.required=true;
  const autoPct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'select',[['80','80%'],['100','100%']]);autoPct.i.value=draft.pct===100?'100':'80';
  const info=E('p','','l4105Hint');info.setAttribute('aria-live','polite');
  const hint=E('p',T('Rozlicz od razu lub zapisz sam okres. Nierozliczone świadczenie nie zostanie dodane do wypłaty.','Settle now or save the dates only. Unsettled benefits will not be added to pay.','Розрахуйте зараз або збережіть лише період. Нерозрахована виплата не додається до зарплати.'),'l4105Hint');
  const worked=new Set(state.rows.flatMap(parts).map(p=>p.d)),plans=Work30.work().plans;
  function refresh(){
   pct.l.hidden=mode.i.value!=='simple';pct.i.disabled=pct.l.hidden;autoPct.l.hidden=mode.i.value!=='auto';autoPct.i.disabled=autoPct.l.hidden;
   let days=[];try{days=C.dates(from.i.value,to.i.value)}catch{}
   const set=new Set(days),work=days.filter(d=>worked.has(d)).length,planned=plans.filter(p=>set.has(p.day)||p.b<p.a&&p.b>0&&set.has(move(p.day,1))).length;
   info.textContent=days.length?days.length+' '+T('dni kalendarzowych','calendar days','календарних днів')+' · '+planned+' '+T('zmian w grafiku','scheduled shifts','змін у графіку')+(work?' · ⚠ '+work+' '+T('dni z zapisaną pracą (zostaną zachowane)','days with logged work (kept)','днів із записаною роботою (збережено)'):''):T('Wybierz zakres od 1 do 366 dni.','Choose 1–366 days.','Оберіть 1–366 днів.');
  }
  for(const i of [from.i,to.i,mode.i,pct.i,autoPct.i])i.addEventListener('change',refresh);
  form.append(info,mode.l,autoPct.l,pct.l,hint);
  const submit=E('button',old?.finance||!window.L4106?T('Zapisz zwolnienie','Save sick leave','Зберегти лікарняний'):T('Zapisz bez rozliczenia','Save without settlement','Зберегти без розрахунку'),old?.finance||!window.L4106?'primary':'');submit.type='submit';
  const quickSubmit=E('button',T('Zapisz i rozlicz L4','Save and settle sick leave','Зберегти й розрахувати лікарняний'),'primary');quickSubmit.type='submit';if(window.L4106&&!old?.finance)form.append(quickSubmit);form.append(submit);
  form.onsubmit=e=>{e.preventDefault();try{guard();const entry={id:old&&!old.legacy?old.id:crypto.randomUUID(),start:from.i.value,end:to.i.value,mode:mode.i.value,pct:mode.i.value==='auto'?Number(autoPct.i.value):mode.i.value==='simple'?Number(pct.i.value):0};
   if(old?.finance){if(old.start===entry.start&&old.end===entry.end&&old.mode===entry.mode&&old.pct===entry.pct)entry.finance=old.finance;else if(!confirm(T('Zmiana okresu lub metody usunie zapisane kwoty L4. Kontynuować?','Changing dates or method clears the recorded L4 amounts. Continue?','Зміна періоду або способу видалить суми лікарняного. Продовжити?')))return;}
   const ds=C.dates(entry.start,entry.end),transfer=typeof WorkEngine123!=='undefined'?WorkEngine123.interrupt(Work30.work(),state.look.marks32,ds):{marks:state.look.marks32,count:0};
   if(transfer.count&&!confirm(T('L4 przerywa urlop wypoczynkowy w '+transfer.count+' dniach. Zwrócić godziny do salda i wycofać rozliczenia tych dni? Zachowam ich poprzednie dane w historii.','Sick leave interrupts annual leave on '+transfer.count+' days. Return hours and withdraw those settlements? Prior data will remain in history.','Лікарняний перериває щорічну відпустку на '+transfer.count+' днів. Повернути години та скасувати розрахунки цих днів? Попередні дані залишаться в історії.')))return;
   const patch=C.apply(transfer.marks,state.look.l4105,old,entry);
   if(transfer.count)patch.work30=transfer.work;
   if(ds.some(d=>worked.has(d))&&!confirm(T('Zwolnienie obejmuje zapisaną pracę. Zachować zarówno godziny, jak i oznaczenie L4?','Leave overlaps logged work. Keep both work and sick leave?','Лікарняний перетинається з роботою. Зберегти обидва записи?')))return;
   if(e.submitter===quickSubmit){if(transfer.count){save({look:{...state.look,...patch}},dialog,entry.start,'',null,null,()=>quick([{old:{...entry,legacy:false},entry}],entry.start.slice(0,4)));return}quick([{old,entry}],entry.start.slice(0,4),entry);return}
   save({look:{...state.look,...patch}},dialog,entry.start);
  }catch(e){issue(e)}};
  body.append(form);
  if(old&&!old.legacy)body.append(button(T('Rozlicz L4','Settle sick leave','Розрахувати лікарняний'),()=>settle(old),'primary'));
  if(old)body.append(button(T('Usuń oznaczenie L4','Remove sick leave','Видалити лікарняний'),()=>{try{guard();if(!confirm(T('Usunąć ten okres L4? Godziny i grafik pozostaną.','Remove this sick leave? Work and schedule will be kept.','Видалити цей лікарняний? Години й графік залишаться.')))return;const patch=C.apply(state.look.marks32,state.look.l4105,old,null);save({look:{...state.look,...patch}},dialog,old.start)}catch(e){issue(e)}},'danger30'));
  body.append(button(T('Historia L4','Leave history','Історія лікарняних'),()=>history(start.slice(0,4))));refresh();
 }
 // One confirmation writes all newly settled ranges in a single transaction.
 function quick(items,y,draft){
  if(masked){alert(T('Odkryj kwoty przed rozliczeniem.','Show amounts before settlement.','Відкрийте суми перед розрахунком.'));return}
  show(T('Szybkie rozliczenie L4','Quick sick leave settlement','Швидкий розрахунок лікарняного'));
  const F=window.L4106,w=Work30.work(),saved=state.look.l4105?.smart113,form=E('form');
  const pref=saved||{mode:'simple',pct:80,source:'history',n:3,basis:0,kind:'wage',tax:12,external:false};
  const mode=field(T('Metoda','Method','Метод'),'select',(items.length===1?['auto','simple','manual','none']:['auto','simple','none']).map(m=>[m,modeName(m)]));
  mode.i.value=draft?.mode??(saved?.mode==='manual'&&items.length>1?'simple':pref.mode);
  const pct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'input',String(draft&&['auto','simple'].includes(draft.mode)?draft.pct:['auto','simple'].includes(pref.mode)?pref.pct:80),'number');pct.i.min='0';pct.i.max='100';pct.i.step='1';
  const source=field(T('Źródło podstawy','Basis source','Джерело бази'),'select',[['history',T('Historia wynagrodzeń','Pay history','Історія зарплати')],['basis',T('Wpisana kwota miesięczna','Entered monthly amount','Введена місячна сума')]]);source.i.value=pref.source;
  const n=field(T('Pełne poprzednie miesiące','Previous full months','Попередні повні місяці'),'select',Array.from({length:12},(_,i)=>[String(i+1),String(i+1)]));n.i.value=String(saved?.mode===mode.i.value?saved.n:mode.i.value==='auto'?12:3);
  const basis=field(T('Kwota miesięczna (zł)','Monthly amount (PLN)','Місячна сума (PLN)'),'input',pref.basis?(pref.basis/100).toFixed(2):'','text');basis.i.inputMode='decimal';
  const kind=field(T('Rodzaj świadczenia (potwierdzony)','Confirmed benefit type','Підтверджений вид виплати'),'select',[['wage',T('Wynagrodzenie chorobowe','Sick pay','Лікарняна зарплата')],['benefit',T('Zasiłek chorobowy','Sickness benefit','Допомога по хворобі')]]);kind.i.value=pref.kind;
  const tax=field(T('Przyjęty PIT (bez ulg i kosztów)','Assumed PIT (no relief or costs)','Припущений ПДФО (без пільг)'),'select',[['12','12%'],['32','32%']]);tax.i.value=String(pref.tax);
  const outside=field(T('W całości osobny przelew','Entirely separate transfer','Повністю окремий переказ'),'select',[['no',T('Nie','No','Ні')],['yes',T('Tak','Yes','Так')]]);outside.i.value=pref.external?'yes':'no';
  const remember=field(T('Zapamiętaj dla tego miejsca pracy','Remember for this workplace','Запам’ятати для цього місця роботи'),'select',[['yes',T('Tak','Yes','Так')],['no',T('Nie','No','Ні')]]);remember.i.value='yes';
  const hint=E('p','','l4105Hint'),preview=E('div'),submit=E('button',T('Zatwierdź rozliczenie','Confirm settlement','Підтвердити розрахунок'),'primary');submit.type='submit';
  const worked=new Set(state.rows.flatMap(parts).map(p=>p.d)),ctx={w,rows:state.rows,driver:state.look.driver15,marks:state.look.marks32,worked,P:Payroll,move};
  function config(){const str=basis.i.value.trim().replace(',','.'),value=str&&/^\d{1,7}(\.\d{1,2})?$/.test(str)?Number(str)*100:str&&source.i.value==='basis'&&['auto','simple'].includes(mode.i.value)?-1:0;return {mode:mode.i.value,pct:['none','manual'].includes(mode.i.value)?0:Number(pct.i.value),source:source.i.value,n:Number(n.i.value),basis:Number.isFinite(value)?Math.round(value):-1,kind:kind.i.value,tax:Number(tax.i.value),external:outside.i.value==='yes'}}
  const hide=(f,b)=>{f.l.hidden=b;f.i.disabled=b};
  function evaluate(){
   const c=config(),a=c.mode==='auto',s=c.mode==='simple',paid=a||s;
   hide(pct,!paid);hide(source,!paid);hide(n,!paid||c.source!=='history');hide(basis,!paid||c.source!=='basis');hide(kind,!a);hide(tax,!a);hide(outside,!paid);
   hint.textContent=a?T('Ustawowy szacunek netto. Historia wymaga pełnych danych brutto; wpisana kwota to podstawa z kadr po składkach, nie zwykłe netto. Potwierdź prawo, rodzaj świadczenia i PIT.','Statutory net estimate. History requires complete gross data; entered basis is payroll-confirmed after contributions, not normal net. Confirm eligibility, benefit type and PIT.','Оцінка нетто за законом. Історія потребує повних даних брутто; введена база після внесків, не звичайне нетто.'):s?T('Szacunek orientacyjny: średnie miesięczne netto bez napiwków / 30 × dni × procent; nie jest to wyliczenie ustawowe. Potwierdź kompletność historii lub wpisz reprezentatywne netto.','Indicative estimate: average monthly net excluding tips / 30 × days × percentage; not statutory. Confirm complete history or enter representative net.','Орієнтовна оцінка: середнє місячне нетто без чайових / 30 × дні × відсоток; не законодавчий розрахунок.'):T('Ręczne rozliczenie pozwala wpisać faktyczną kwotę. Bez świadczenia oznacza 0 zł.','Manual settlement accepts the actual amount. No benefit means PLN 0.','Ручний розрахунок дозволяє ввести фактичну суму. Без виплати означає 0.');
   preview.replaceChildren();let ready=[];submit.textContent=c.mode==='manual'?T('Przejdź do wpisania kwoty','Continue to enter amount','Перейти до введення суми'):T('Zatwierdź rozliczenie','Confirm settlement','Підтвердити розрахунок');
   if(c.mode==='manual'){submit.disabled=items.length!==1;return {c,ready}}
   for(const it of items){
    const x={...it.entry,mode:c.mode,pct:c.pct},r=F.quick113(x,c,ctx),label=dateLabel(x.start)+' – '+dateLabel(x.end)+' · ';
    if(r.finance){const total=Object.values(r.finance.months).reduce((a,r)=>a+r.net,0);preview.append(E('p',label+(paid?'≈ ':'')+money(total)));ready.push({...it,entry:{...x,finance:r.finance}})}
    else preview.append(E('p',label+(({collision:T('Zapisana praca pokrywa się z L4. Użyj pełnego rozliczenia.','Logged work overlaps leave. Use full settlement.','Робота перетинається з лікарняним. Використайте повний розрахунок.'),fixed:T('Stała pensja lub prowizja: wymagana korekta w pełnym rozliczeniu.','Fixed salary or commission: adjustment required in full settlement.','Оклад або комісія: потрібне коригування.'),contract:T('Warunki umowy wymagają pełnego rozliczenia.','Contract terms require full settlement.','Умови договору потребують повного розрахунку.'),basis:a?T('Brak podstawy brutto z kadr. Wpisz potwierdzoną podstawę lub wybierz tryb uproszczony.','No confirmed gross basis. Enter the payroll basis or choose simplified mode.','Немає підтвердженої бази брутто. Введіть її або оберіть спрощений режим.'):T('Brak danych z historii. Wpisz reprezentatywne miesięczne netto lub użyj pełnego rozliczenia godzinowego.','Missing history. Enter representative monthly net or use full hourly settlement.','Немає історії. Введіть місячне нетто або використайте погодинний розрахунок.')})[r.reason]||T('Sprawdź metodę i ustawienia','Check method and settings','Перевірте метод та налаштування')),'l4105Hint'));
   }
   submit.disabled=ready.length===0;if(submit.disabled)submit.textContent=T('Brak kwoty do zatwierdzenia','No amount to confirm','Немає суми для підтвердження');return {c,ready};
  }
  mode.i.addEventListener('change',()=>{n.i.value=String(saved?.mode===mode.i.value?saved.n:mode.i.value==='auto'?12:3);if(mode.i.value==='auto'&&![80,100].includes(Number(pct.i.value)))pct.i.value='80';evaluate()});
  for(const f of [pct,source,n,basis,kind,tax,outside])f.i.addEventListener('change',evaluate);
  form.append(mode.l,pct.l,source.l,n.l,basis.l,kind.l,tax.l,outside.l,remember.l,hint,preview,submit);
  function fullEditor(c){guard();if(!F.validSmart113(c))throw Error(T('Sprawdź dane.','Check inputs.','Перевірте дані.'));const it=items[0],entry={...it.entry,mode:c.mode,pct:c.pct},patch=C.apply(state.look.marks32,state.look.l4105,it.old,entry);if(remember.i.value==='yes')patch.l4105.smart113=c;save({look:{...state.look,...patch}},dialog,entry.start,'',null,null,()=>settle({...entry,legacy:false}))}
  form.onsubmit=e=>{e.preventDefault();try{guard();const {c,ready}=evaluate();if(!F.validSmart113(c))throw Error(T('Sprawdź dane.','Check inputs.','Перевірте дані.'));
   if(c.mode==='manual'&&items.length===1){fullEditor(c);return}
   if(!ready.length)return;
   if(!confirm(T('Zapisać pokazane kwoty dla '+ready.length+' okresów? Szacunki nie są potwierdzeniem wypłaty. Pozostałe okresy nie zostaną zmienione.','Save shown amounts for '+ready.length+' periods? Estimates are not proof of payment. Other periods stay unchanged.','Зберегти показані суми для '+ready.length+' періодів? Оцінки не є підтвердженням виплати. Інші періоди без змін.')))return;
   let patch={marks32:state.look.marks32,l4105:state.look.l4105};for(const it of ready)patch=C.apply(patch.marks32,patch.l4105,it.old,it.entry);
   if(remember.i.value==='yes')patch.l4105.smart113=c;
   if(!C.valid(patch.l4105,patch.marks32))throw Error('invalid');
   save({look:{...state.look,...patch}},dialog,ready[0].entry.start);
  }catch(e){issue(e)}};
  body.append(form);if(items.length===1)body.append(button(T('Pełne rozliczenie (ręczne korekty)','Full settlement (manual adjustments)','Повний розрахунок (ручні коригування)'),()=>{try{fullEditor(config())}catch(e){issue(e)}}));body.append(button(T('Wróć','Back','Назад'),()=>draft?edit(items[0].old,draft.start,draft.end):history(y)));evaluate();
 }
 function settle(x){
  if(masked){alert(T('Odkryj kwoty przed rozliczeniem.','Show amounts before settlement.','Відкрийте суми перед розрахунком.'));return}
  show(T('Rozliczenie L4','Sick leave settlement','Розрахунок лікарняного'));const F=window.L4106,form=E('form'),w=Work30.work(),workset=new Set(state.rows.flatMap(parts).map(p=>p.d)),groups=F.months(x),finance=x.finance||{months:{}};
  const moneyField=(label,value)=>{const a=field(label,'input',value===undefined?'':(value/100).toFixed(2),'text');a.i.inputMode='decimal';return a};
  const cents=(i,optional=false)=>{const s=i.value.trim().replace(',','.');if(optional&&!s)return undefined;if(!/^\d{1,7}(\.\d{1,2})?$/.test(s)||!F.amount(Math.round(Number(s)*100)))throw Error(T('Podaj poprawną kwotę.','Enter a valid amount.','Введіть коректну суму.'));return Math.round(Number(s)*100)};
  const basis=moneyField(T('Miesięczna podstawa świadczenia brutto','Monthly gross benefit basis','Місячна база брутто'),finance.basis);
  let basisInputs=finance.basisInputs;
  if(x.mode==='auto'){
   const historyMonths=field(T('Liczba pełnych miesięcy historii','Full history months','Повні місяці історії'),'select',Array.from({length:12},(_,i)=>[String(12-i),String(12-i)]));historyMonths.i.value='12';
   const averageBox=E('details'),basisList=field(T('Potwierdzone kwoty podstawy za miesiące (po odjęciu składek; jedna kwota w wierszu)','Confirmed monthly basis amounts (after contributions; one per line)','Підтверджені місячні бази після внесків (одна сума на рядок)'),'textarea',(basisInputs||[]).map(v=>(v/100).toFixed(2)).join('\n'));
   averageBox.append(E('summary',T('Podstawa z dokumentów płacowych','Basis from payroll statements','База з розрахункових документів')),E('p',T('Wpisz od 1 do 12 kwot zaliczanych do podstawy, już po składkach i ewentualnych uzupełnieniach. Nie wpisuj zwykłego netto. Uwzględnij właściwy okres, premie, zmiany etatu i wyłączenia zgodnie z danymi kadr.','Enter 1–12 eligible monthly amounts after contributions and any adjustments. Do not enter ordinary net wages. Use the qualifying period, bonuses, employment changes and exclusions confirmed by payroll.','Введіть 1–12 місячних сум після внесків і коригувань, підтверджених бухгалтерією. Це не звичайна зарплата нетто.'),'l4105Hint'),basisList.l,
    button(T('Oblicz średnią podstawę','Calculate average basis','Розрахувати середню базу'),()=>{try{const list=basisList.i.value.trim().split(/[;\n]+/).map(v=>cents({value:v})),v=F.average(list);if(v===undefined)throw Error(T('Wpisz 1–12 poprawnych kwot.','Enter 1–12 valid amounts.','Введіть 1–12 коректних сум.'));basisInputs=list;basis.i.value=(v/100).toFixed(2);basis.i.onchange?.()}catch(e){issue(e)}}));
   form.append(basis.l,historyMonths.l,button(T('Zaproponuj podstawę z historii','Suggest basis from history','Запропонувати базу з історії'),()=>{
    const n=Number(historyMonths.i.value),v=F.basisCandidate(x.start,w,state.rows,state.look.driver15,state.look.marks32,Payroll,move,n);
    if(v===undefined){alert(T('Historia nie jest jednoznaczna. Użyj danych z dokumentów płacowych lub wpisz podstawę z kadr.','The history is ambiguous. Use payroll statements or enter the confirmed basis.','Історія неоднозначна. Використайте розрахункові документи чи підтверджену базу.'));return}
    if(confirm(T('Potwierdzasz, że wybrano właściwe pełne miesiące zatrudnienia, wszystkie zarobki są zapisane i składki oraz podstawa odpowiadają dokumentom płacowym?','Confirm that the selected full employment months and all pay are recorded and contributions and basis match payroll statements.','Підтверджуєте повні місяці, усі заробітки та відповідність внесків і бази документам?'))) {basisInputs=undefined;basis.i.value=(v/100).toFixed(2);basis.i.onchange?.()}
   }),averageBox);
   form.append(E('p',T('Szacunek brutto nie potwierdza prawa do świadczenia. Przy wyjątkach, zmianie etatu, przerwach, innych umowach lub niepełnych miesiącach użyj potwierdzonej podstawy. Netto wpisz z rozliczenia płatnika lub świadomie użyj szacunku.','Gross estimates do not establish eligibility. For exceptions, employment changes, gaps, other contracts or incomplete months use a confirmed basis. Enter actual net or explicitly use an estimate.','Оцінка брутто не підтверджує право на виплату. За винятків, змін, перерв чи неповних місяців використайте підтверджену базу.'),'l4105Hint'));
  }
  const inputs=[],previews=[];
  for(const [k,ds] of Object.entries(groups)){
   const r=finance.months[k]||{external:0,received:0,deductionMode:'none',deduction:0},section=E('section','','l4106Month');section.append(E('b',k+' · '+ds.length+' '+T('dni','days','дн.')));
   const net=moneyField(T('Świadczenie netto za miesiąc','Net benefit for month','Виплата нетто за місяць'),x.mode==='none'?0:r.net);
   let estimate=r.estimate,breakdown=r.split,smartEstimate=r.smartEstimate113,autoEstimate=r.autoEstimate115;
   const smartNotice=E('p',smartEstimate||autoEstimate?T('Zapisany szacunek uproszczony. Wpisz faktyczną kwotę, aby go zastąpić.','Saved simplified estimate. Enter actual net to replace it.','Збережена спрощена оцінка. Введіть фактичну суму, щоб замінити її.'):'','l4105Hint');if(smartEstimate||autoEstimate)section.append(smartNotice);
   net.i.oninput=()=>{estimate=undefined;smartEstimate=undefined;autoEstimate=undefined;smartNotice.textContent='';if(labelEstimate)labelEstimate.textContent=''};
   let labelEstimate;
   if(x.mode==='none'){net.i.disabled=true}
   if(x.mode==='auto'){
    const preview=E('p','','l4105Hint');previews.push(()=>{try{const b=cents(basis.i,true),v=F.statutory(b,x.pct,ds.length);preview.textContent=v===undefined?T('Uzupełnij podstawę','Enter the basis','Введіть базу'):T('Szacunek brutto: ','Estimated gross: ','Оцінка брутто: ')+money(v)}catch{preview.textContent='—'}});section.append(preview);
    const advanced=E('details'),head=E('summary',T('Opcjonalny szacunek netto','Optional net estimate','Додаткова оцінка нетто'));
    const wage=moneyField(T('Wynagrodzenie chorobowe brutto','Sick pay gross','Лікарняна зарплата брутто'),estimate?.wage??0);
    const benefit=moneyField(T('Zasiłek chorobowy brutto','Sickness benefit gross','Допомога по хворобі брутто'),estimate?.benefit??0);
    const tax=field(T('Przyjęta stawka PIT','Assumed income tax rate','Припущена ставка ПДФО'),'select',[['12','12%'],['32','32%']]);tax.i.value=String(estimate?.rate??12);
    const wageDays=field(T('Dni wynagrodzenia chorobowego','Sick pay days','Дні лікарняної зарплати'),'input',String(breakdown?.wageDays??estimate?.wageDays??ds.length),'number'),benefitDays=field(T('Dni zasiłku','Benefit days','Дні допомоги'),'input',String(breakdown?.benefitDays??estimate?.benefitDays??0),'number');
    for(const f of [wageDays,benefitDays]){f.i.min='0';f.i.max=String(ds.length);f.i.step='1'}
    let split=estimate?.wageDays===undefined?undefined:{wageDays:estimate.wageDays,benefitDays:estimate.benefitDays};
    const splitHint=E('p',breakdown?T('Potwierdzone dni bez świadczenia: ','Confirmed unpaid days: ','Підтверджені дні без виплати: ')+(ds.length-breakdown.wageDays-breakdown.benefitDays):T('Pozostałe dni są bez świadczenia. Podział potwierdź z płatnikiem; liczniki 33/14 nie decydują o uprawnieniu ani płatniku.','Remaining days are unpaid. Confirm the split with payroll; 33/14 counters do not decide eligibility or payer.','Решта днів без виплати. Підтвердіть поділ у бухгалтерії; лічильники не визначають право на виплату.'),'l4105Hint');
    const exempt=moneyField(T('Potwierdzone zwolnione z PIT wynagrodzenie chorobowe','Confirmed tax-exempt sick pay','Підтверджена звільнена від податку зарплата'),estimate?.exempt??0);
    const costs=moneyField(T('Niewykorzystane koszty pracownicze','Unused employment tax costs','Невикористані податкові витрати'),estimate?.costs??0);
    const relief=moneyField(T('Niewykorzystana kwota zmniejszająca PIT (maks. 300 zł)','Unused monthly tax reduction (max PLN 300)','Невикористане зменшення податку (до 300 PLN)'),estimate?.relief??0);
    const setSplit=(wd,bd)=>{try{const v=F.splitGross(cents(basis.i,true),x.pct,ds.length,wd,bd);if(!v)throw Error(T('Sprawdź podstawę i liczbę dni.','Check basis and day counts.','Перевірте базу та кількість днів.'));if(!confirm(T('Potwierdzasz ten podział dni według danych płatnika?','Confirm this day split from payer records?','Підтверджуєте поділ днів за даними платника?')))return;split={wageDays:wd,benefitDays:bd};breakdown={...split,basis:cents(basis.i,true)};wageDays.i.value=String(wd);benefitDays.i.value=String(bd);wage.i.value=(v.wage/100).toFixed(2);benefit.i.value=(v.benefit/100).toFixed(2);splitHint.textContent=T('Dni bez świadczenia: ','Unpaid days: ','Дні без виплати: ')+v.unpaid}catch(e){issue(e)}};
    wage.i.oninput=benefit.i.oninput=()=>{split=undefined};wageDays.i.oninput=benefitDays.i.oninput=()=>{split=undefined;breakdown=undefined};
    const taxDetails=E('details');taxDetails.append(E('summary',T('Potwierdzone korekty PIT (opcjonalne)','Confirmed tax adjustments (optional)','Підтверджені податкові коригування')),E('p',T('Wpisz wyłącznie niewykorzystane kwoty potwierdzone przez płatnika. Zasiłek chorobowy nie korzysta z ulgi dla młodych. Przy wielu płatnikach lub zmianie progu użyj rzeczywistej kwoty netto.','Use only unused amounts confirmed by the payer. Sickness benefit is not covered by the youth exemption. With multiple payers or a tax threshold change, enter actual net.','Введіть лише невикористані суми, підтверджені платником. Допомога по хворобі не підпадає під пільгу для молоді.'),'l4105Hint'),exempt.l,costs.l,relief.l);
    labelEstimate=E('p',estimate?T('Zapisana kwota jest szacunkiem.','Recorded amount is an estimate.','Записана сума є оцінкою.'):'','l4105Hint');
    advanced.append(head,E('p',T('Szacunek dla standardowego rozliczenia w Polsce. Wprowadź potwierdzone brutto lub podział płatnych dni. Nie uwzględnia innych dochodów, zmiany progu ani niepotwierdzonych ulg. Rzeczywista kwota może się różnić.','Indicative standard Polish settlement. Enter confirmed gross or paid-day split. Excludes other income, threshold changes and unconfirmed relief. Actual net may differ.','Орієнтовний стандартний розрахунок у Польщі. Введіть підтверджене брутто або поділ днів. Фактична сума може відрізнятися.'),'l4105Hint'),wageDays.l,benefitDays.l,splitHint,
     button(T('Oblicz brutto według podziału dni','Calculate gross from day split','Розрахувати брутто за днями'),()=>setSplit(Number(wageDays.i.value),Number(benefitDays.i.value))),
     button(T('Całość: wynagrodzenie chorobowe','All days: sick pay','Усі дні: лікарняна зарплата'),()=>setSplit(ds.length,0)),
     button(T('Całość: zasiłek','All days: sickness benefit','Усі дні: допомога'),()=>setSplit(0,ds.length)),
     wage.l,benefit.l,tax.l,taxDetails,
     button(T('Użyj szacunku netto','Use net estimate','Використати оцінку нетто'),()=>{try{const e={wage:cents(wage.i),benefit:cents(benefit.i),rate:Number(tax.i.value),exempt:cents(exempt.i),costs:cents(costs.i),relief:cents(relief.i)},v=F.estimate(e.wage,e.benefit,e.rate,e);if(!v||!(e.wage+e.benefit))throw Error(T('Sprawdź kwoty brutto i korekty PIT.','Check gross amounts and tax adjustments.','Перевірте брутто та податкові коригування.'));if(split){const sp=F.splitGross(cents(basis.i,true),x.pct,ds.length,split.wageDays,split.benefitDays);if(sp?.wage===e.wage&&sp.benefit===e.benefit)Object.assign(e,split,{splitBasis:cents(basis.i,true)})}estimate=e;net.i.value=(v.net/100).toFixed(2);labelEstimate.textContent=T('Szacunek netto: ','Estimated net: ','Оцінка нетто: ')+money(v.net)+' · '+T('zdrowotna: ','health: ','медичний внесок: ')+money(v.health)+' · PIT: '+money(v.pit)}catch(e){issue(e)}}),labelEstimate);
    section.append(advanced);
   }
   if(x.mode==='simple'){
    const method=field(T('Metoda indywidualna','Custom method','Індивідуальний спосіб'),'select',[['day',T('Dzienna (dni kalendarzowe)','Daily (calendar days)','Денна (календарні дні)')],['hour',T('Godzinowa (ręcznie)','Hourly (manual)','Погодинна (вручну)')],['plan',T('Godzinowa z grafiku','Hourly from schedule','Погодинна з графіка')],['month',T('Miesięczna / 30','Monthly / 30','Місячна / 30')]]);
    const t=Payroll.term(w,ds[0]);const autoRate=t?.mode==='hour'&&!t.gross?t.rate:!t?state.rate:undefined;
    if(autoRate&&F.amount(autoRate)){method.i.value='hour'}
    const rate=moneyField(T('Stawka netto','Net rate','Ставка нетто'),autoRate||undefined),hours=field(T('Godziny L4 łącznie w tym miesiącu (nie dziennie)','Total sick-leave hours in this month (not per day)','Години лікарняного за місяць (не на день)'),'input','','text');hours.i.inputMode='decimal';
    const minutes=F.planned(w.plans,ds,workset);
    section.append(method.l,rate.l,hours.l,E('p',T('Godziny z grafiku bez zapisanej pracy: ','Scheduled hours excluding logged work: ','Години графіка без записаної роботи: ')+duration(minutes),'l4105Hint'),button(T('Oblicz netto','Calculate net','Розрахувати нетто'),()=>{try{const h=Number(hours.i.value.replace(',','.')),min=method.i.value==='hour'?Math.round(h*60):method.i.value==='plan'?minutes:0;if(method.i.value==='hour'&&(!hours.i.value.trim()||!Number.isFinite(h)||h<0))throw Error(T('Wpisz godziny.','Enter hours.','Введіть години.'));if(method.i.value==='plan'&&!minutes&&!confirm(T('Grafik nie zawiera godzin L4. Ustawić 0 zł?','No scheduled sick-leave hours. Set PLN 0?','У графіку немає годин. Встановити 0?')))return;const a=F.simple(method.i.value,cents(rate.i),x.pct,ds.length,min);if(a===undefined)throw Error(T('Sprawdź dane.','Check inputs.','Перевірте дані.'));smartEstimate=undefined;autoEstimate=undefined;smartNotice.textContent='';net.i.value=(a/100).toFixed(2)}catch(e){issue(e)}}));
   }
   const outside=moneyField(T('Z tej kwoty: świadczenie wypłacane osobno','Of net: benefit paid separately','З нетто: окрема виплата'),r.external),received=moneyField(T('Otrzymano osobnym przelewem','Received by separate transfer','Отримано окремим переказом'),r.received);
   const deductionMode=field(T('Pomniejszenie stałej pensji','Fixed salary reduction','Зменшення окладу'),'select',[['none',T('Brak (np. rozliczenie godzinowe)','None (e.g. hourly pay)','Немає (напр. погодинна)')],['net',T('Korekta netto, ręcznie','Manual net reduction','Ручне зменшення нетто')],['gross',T('Korekta brutto, ręcznie','Manual gross reduction','Ручне зменшення брутто')],...(x.mode==='auto'?[['auto',T('UoP brutto / 30 (potwierdzam uprawnienie)','Employment gross / 30 (eligibility confirmed)','Трудовий договір брутто / 30 (право підтверджено)')]]:[])]);
   deductionMode.i.value=r.deductionMode;const deduction=moneyField(T('Kwota pomniejszenia','Reduction amount','Сума зменшення'),r.deduction);
   const updateDeduction=()=>{deduction.l.hidden=!['net','gross'].includes(deductionMode.i.value);deduction.i.disabled=deduction.l.hidden};deductionMode.i.onchange=updateDeduction;updateDeduction();
   section.append(net.l,outside.l,received.l,deductionMode.l,deduction.l);form.append(section);inputs.push({k,net,outside,received,deductionMode,deduction,estimate:()=>estimate,breakdown:()=>breakdown,smartEstimate:()=>smartEstimate,autoEstimate:()=>autoEstimate});
  }
  basis.i.onchange=()=>{try{if(basisInputs&&F.average(basisInputs)!==cents(basis.i,true))basisInputs=undefined}catch{basisInputs=undefined}previews.forEach(fn=>fn())};basis.i.onchange();
  const submit=E('button',T('Zapisz rozliczenie','Save settlement','Зберегти розрахунок'),'primary');submit.type='submit';form.append(submit);
  form.onsubmit=e=>{e.preventDefault();try{guard();const f={months:{}};if(x.mode==='auto'){const b=cents(basis.i,true);if(b!==undefined)f.basis=b;if(basisInputs&&F.average(basisInputs)===b)f.basisInputs=basisInputs}
   for(const v of inputs){const n=x.mode==='none'?0:cents(v.net.i,true),dm=v.deductionMode.i.value,r={external:cents(v.outside.i),received:cents(v.received.i),deductionMode:dm,deduction:['net','gross'].includes(dm)?cents(v.deduction.i):0};if(n!==undefined)r.net=n;const est=v.estimate();if(est&&F.estimate(est.wage,est.benefit,est.rate,est)?.net===n)r.estimate=est;const smart=v.smartEstimate();if(smart&&F.simple('month',smart.basis,x.pct,groups[v.k].length,0)===n)r.smartEstimate113=smart;const aut=v.autoEstimate();if(aut&&n=== (aut.source==='schedule'?F.simple('plan',aut.rate,x.pct,groups[v.k].length,aut.minutes):F.simple('day',aut.rate,100,groups[v.k].length,0)))r.autoEstimate115=aut;const split=v.breakdown();if(split&&F.splitGross(split.basis,x.pct,groups[v.k].length,split.wageDays,split.benefitDays))r.split=split;f.months[v.k]=r}
   const entry={id:x.id,start:x.start,end:x.end,mode:x.mode,pct:x.pct,finance:f};
   if(Object.entries(f.months).some(([k,r])=>{const t=Payroll.term(w,k+'-01');return r.net>0&&r.deductionMode==='none'&&(F.driverSalary114(state.look.driver15,k)>0||['fixed','sales'].includes(t?.mode))})&&!confirm(T('Stała pensja nie zostanie pomniejszona. Potwierdzasz, że świadczenie ma być doliczone bez potrącenia?','The fixed salary will not be reduced. Confirm adding the benefit without a reduction?','Оклад не буде зменшено. Підтверджуєте додавання виплати без зменшення?')))return;
   if(Object.entries(f.months).some(([k,r])=>r.deductionMode==='auto'&&r.split&&r.split.wageDays+r.split.benefitDays<groups[k].length))throw Error(T('Dni bez świadczenia wymagają ręcznego ustalenia pomniejszenia pensji.','Unpaid leave days require manual salary reduction.','Дні без виплати потребують ручного визначення зменшення зарплати.'));
   if(!F.valid(entry))throw Error(T('Sprawdź kwoty; świadczenie osobne nie może przekraczać netto.','Check amounts; separate benefit cannot exceed net.','Перевірте суми; окрема виплата не може перевищувати нетто.'));
   const patch=C.apply(state.look.marks32,state.look.l4105,x,entry);save({look:{...state.look,...patch}},dialog,x.start);
   }catch(e){issue(e)}};
  body.append(form,button(T('Wróć do okresu','Back to leave','Назад до періоду'),()=>edit(x,x.start,x.end)));
 }
 function open(start=selected,end=start){const x=C.history(state.look.marks32,state.look.l4105).find(x=>start>=x.start&&start<=x.end);edit(x||null,x?.start||start,x?.end||end)}
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)refreshReminder()});
 function smartNotice115(k){if(policy115()==='off')return false;if(policy115()==='ask')return C.history(state.look.marks32,state.look.l4105).some(x=>x.start.slice(0,7)<=k&&x.end.slice(0,7)>=k&&(x.legacy||!x.finance&&!['manual','none'].includes(x.mode)));return proposals115(k).items.length>0}
 return {...C,open,showHistory:history,refreshReminder,proposals115,smartNotice115,openReview115:k=>smartNotice115(k)?review115(k):history(k.slice(0,4))};
})();
