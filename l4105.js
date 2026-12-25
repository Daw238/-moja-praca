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
   const current=history(marks,data).find(x=>x.id===old.id&&x.start===old.start&&x.end===old.end&&x.legacy===old.legacy);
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
 const modeName=m=>({auto:T('Ustawowy','Statutory','За законом'),simple:T('Indywidualny','Custom','Індивідуальний'),manual:T('Ręczny','Manual','Ручний'),none:T('Bez świadczenia','No benefit','Без виплати')})[m];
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
 function issue(e){alert(e.message==='overlap'?T('Zakres obejmuje inne oznaczenie lub zwolnienie. Zmień zakres albo najpierw edytuj istniejący wpis.','The range overlaps another calendar mark or leave. Edit the existing entry or change dates.','Період перетинається з іншою позначкою або лікарняним. Змініть дати чи наявний запис.'):['range','choice','invalid','stale'].includes(e.message)?T('Sprawdź zakres dat (1–366 dni) i ustawienia.','Check dates (1–366 days) and settings.','Перевірте дати (1–366 днів) і налаштування.'):e.message)}
 function history(y=selected.slice(0,4)){
  show(title);const now=iso(new Date()),all=C.history(state.look.marks32,state.look.l4105),year=field(T('Rok','Year','Рік'),'select',[...new Set([y,now.slice(0,4),...all.flatMap(x=>[x.start.slice(0,4),x.end.slice(0,4)])])].sort().reverse().map(v=>[v,v]));year.i.value=y;year.i.onchange=()=>history(year.i.value);
  const scope=all.filter(x=>x.start.slice(0,4)<=y&&x.end.slice(0,4)>=y);
  const metrics=E('div','','l4105Metrics');
  for(const [label,value] of [[T('Dni L4 w roku','Sick days this year','Дні лікарняних за рік'),C.year(state.look.marks32,y)],[T('Okresy zwolnień','Leave periods','Періоди лікарняних'),scope.length]]){const box=E('div');box.append(E('small',label),E('b',String(value)));metrics.append(box)}
  body.append(year.l,metrics);if(window.L4107&&window.L4106)analytics(y,now);body.append(button(T('+ Dodaj L4','+ Add sick leave','+ Додати лікарняний'),()=>edit(null,selected,selected),'primary'));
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
  for(const m of model.months.filter(m=>m.days>0)){const row=E('div','','l4107MonthRow');row.append(E('b',monthLabel(m.month)),E('span',m.days+' '+T('dni','days','дн.')+' · '+(m.estimated&&!masked?'≈ ':'')+money(m.net)),E('small',T('Osobno otrzymano: ','Received separately: ','Отримано окремо: ')+money(m.received)+(m.pending?' · '+T('niepełne','incomplete','неповні'):'')));table.append(row)}
  panel.append(table);
  const exportBtn=button(T('Eksport roczny CSV','Annual CSV export','Річний експорт CSV'),()=>{
   try{guard();if(masked)throw Error(T('Odkryj kwoty przed eksportem.','Show amounts before exporting.','Відкрийте суми перед експортом.'));
   const labels=T('Miesiąc|Dni L4|Minuty grafiku|Netto zapisane PLN|Osobne świadczenie PLN|Otrzymano osobno PLN|Saldo osobne PLN|Nierozliczone grupy|Zawiera szacunek (1/0)','Month|Sick days|Scheduled minutes|Recorded net PLN|Separate benefit PLN|Received separately PLN|Separate balance PLN|Unsettled groups|Includes estimate (1/0)','Місяць|Дні лікарняних|Хвилини графіка|Нетто PLN|Окрема виплата PLN|Отримано окремо PLN|Залишок PLN|Нерозраховані групи|Містить оцінку (1/0)').split('|');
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
  const draft=old&&!old.legacy?old:state.look.l4105?.defaults||C.initial().defaults;
  const mode=field(T('Sposób rozliczenia','Settlement method','Спосіб розрахунку'),'select',['auto','simple','manual','none'].map(m=>[m,modeName(m)]));mode.i.value=draft.mode;
  const pct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'input',String(draft.mode==='simple'?draft.pct:80),'number');pct.i.min='0';pct.i.max='100';pct.i.step='1';pct.i.required=true;
  const autoPct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'select',[['80','80%'],['100','100%']]);autoPct.i.value=draft.pct===100?'100':'80';
  const info=E('p','','l4105Hint');info.setAttribute('aria-live','polite');
  const hint=E('p',T('Zapisz okres, następnie wybierz Rozlicz L4. Nierozliczone świadczenie nie zostanie dodane do wypłaty.','Save the period, then choose Settle sick leave. Unsettled benefits will not be added to pay.','Збережіть період і оберіть розрахунок. Нерозрахована виплата не додається до зарплати.'),'l4105Hint');
  const worked=new Set(state.rows.flatMap(parts).map(p=>p.d)),plans=Work30.work().plans;
  function refresh(){
   pct.l.hidden=mode.i.value!=='simple';pct.i.disabled=pct.l.hidden;autoPct.l.hidden=mode.i.value!=='auto';autoPct.i.disabled=autoPct.l.hidden;
   let days=[];try{days=C.dates(from.i.value,to.i.value)}catch{}
   const set=new Set(days),work=days.filter(d=>worked.has(d)).length,planned=plans.filter(p=>set.has(p.day)||p.b<p.a&&p.b>0&&set.has(move(p.day,1))).length;
   info.textContent=days.length?days.length+' '+T('dni kalendarzowych','calendar days','календарних днів')+' · '+planned+' '+T('zmian w grafiku','scheduled shifts','змін у графіку')+(work?' · ⚠ '+work+' '+T('dni z zapisaną pracą (zostaną zachowane)','days with logged work (kept)','днів із записаною роботою (збережено)'):''):T('Wybierz zakres od 1 do 366 dni.','Choose 1–366 days.','Оберіть 1–366 днів.');
  }
  for(const i of [from.i,to.i,mode.i,pct.i,autoPct.i])i.addEventListener('change',refresh);
  form.append(info,mode.l,autoPct.l,pct.l,hint);
  const submit=E('button',T('Zapisz zwolnienie','Save sick leave','Зберегти лікарняний'),'primary');submit.type='submit';form.append(submit);
  form.onsubmit=e=>{e.preventDefault();try{guard();const entry={id:old&&!old.legacy?old.id:crypto.randomUUID(),start:from.i.value,end:to.i.value,mode:mode.i.value,pct:mode.i.value==='auto'?Number(autoPct.i.value):mode.i.value==='simple'?Number(pct.i.value):0};
   if(old?.finance){if(old.start===entry.start&&old.end===entry.end&&old.mode===entry.mode&&old.pct===entry.pct)entry.finance=old.finance;else if(!confirm(T('Zmiana okresu lub metody usunie zapisane kwoty L4. Kontynuować?','Changing dates or method clears the recorded L4 amounts. Continue?','Зміна періоду або способу видалить суми лікарняного. Продовжити?')))return;}
   const patch=C.apply(state.look.marks32,state.look.l4105,old,entry);
   if(C.dates(entry.start,entry.end).some(d=>worked.has(d))&&!confirm(T('Zwolnienie obejmuje zapisaną pracę. Zachować zarówno godziny, jak i oznaczenie L4?','Leave overlaps logged work. Keep both work and sick leave?','Лікарняний перетинається з роботою. Зберегти обидва записи?')))return;
   save({look:{...state.look,...patch}},dialog,entry.start);
  }catch(e){issue(e)}};
  body.append(form);
  if(old&&!old.legacy)body.append(button(T('Rozlicz L4','Settle sick leave','Розрахувати лікарняний'),()=>settle(old),'primary'));
  if(old)body.append(button(T('Usuń oznaczenie L4','Remove sick leave','Видалити лікарняний'),()=>{try{guard();if(!confirm(T('Usunąć ten okres L4? Godziny i grafik pozostaną.','Remove this sick leave? Work and schedule will be kept.','Видалити цей лікарняний? Години й графік залишаться.')))return;const patch=C.apply(state.look.marks32,state.look.l4105,old,null);save({look:{...state.look,...patch}},dialog,old.start)}catch(e){issue(e)}},'danger30'));
  body.append(button(T('Historia L4','Leave history','Історія лікарняних'),()=>history(start.slice(0,4))));refresh();
 }
 function settle(x){
  if(masked){alert(T('Odkryj kwoty przed rozliczeniem.','Show amounts before settlement.','Відкрийте суми перед розрахунком.'));return}
  show(T('Rozliczenie L4','Sick leave settlement','Розрахунок лікарняного'));const F=window.L4106,form=E('form'),w=Work30.work(),workset=new Set(state.rows.flatMap(parts).map(p=>p.d)),groups=F.months(x),finance=x.finance||{months:{}};
  const moneyField=(label,value)=>{const a=field(label,'input',value===undefined?'':(value/100).toFixed(2),'text');a.i.inputMode='decimal';return a};
  const cents=(i,optional=false)=>{const s=i.value.trim().replace(',','.');if(optional&&!s)return undefined;if(!/^\d{1,7}(\.\d{1,2})?$/.test(s)||!F.amount(Math.round(Number(s)*100)))throw Error(T('Podaj poprawną kwotę.','Enter a valid amount.','Введіть коректну суму.'));return Math.round(Number(s)*100)};
  const basis=moneyField(T('Miesięczna podstawa świadczenia brutto','Monthly gross benefit basis','Місячна база брутто'),finance.basis);
  if(x.mode==='auto'){
   form.append(basis.l,button(T('Zaproponuj podstawę z historii','Suggest basis from history','Запропонувати базу з історії'),()=>{
    const v=F.basisCandidate(x.start,w,state.rows,state.look.driver15,state.look.marks32,Payroll,move);
    if(v===undefined){alert(T('Brak 12 pełnych jednoznacznych miesięcy brutto. Wpisz podstawę z kadr.','No 12 unambiguous full gross months. Enter the payroll basis.','Немає 12 однозначних повних місяців брутто. Введіть базу з бухгалтерії.'));return}
    if(confirm(T('To propozycja wyłącznie dla stałej pensji brutto. Potwierdź zgodność z rzeczywistymi wypłatami i podstawą z kadr.','This is a suggestion for fixed gross pay only. Confirm against actual payroll and benefit basis.','Це пропозиція для фіксованої зарплати брутто. Перевірте за фактичними виплатами.'))) {basis.i.value=(v/100).toFixed(2);basis.i.onchange?.()}
   }));
   form.append(E('p',T('Szacunek brutto nie potwierdza prawa do świadczenia. Netto wpisz z rozliczenia płatnika lub świadomie użyj uproszczonego szacunku poniżej.','Gross estimates do not establish eligibility. Enter net from the payer statement or explicitly use the simplified estimate below.','Оцінка брутто не підтверджує право на виплату. Введіть нетто за розрахунком платника або свідомо використайте спрощену оцінку нижче.'),'l4105Hint'));
  }
  const inputs=[],previews=[];
  for(const [k,ds] of Object.entries(groups)){
   const r=finance.months[k]||{external:0,received:0,deductionMode:'none',deduction:0},section=E('section','','l4106Month');section.append(E('b',k+' · '+ds.length+' '+T('dni','days','дн.')));
   const net=moneyField(T('Świadczenie netto za miesiąc','Net benefit for month','Виплата нетто за місяць'),x.mode==='none'?0:r.net);
   let estimate=r.estimate;
   net.i.oninput=()=>{estimate=undefined;if(labelEstimate)labelEstimate.textContent=''};
   let labelEstimate;
   if(x.mode==='none'){net.i.disabled=true}
   if(x.mode==='auto'){
    const preview=E('p','','l4105Hint');previews.push(()=>{try{const b=cents(basis.i,true),v=F.statutory(b,x.pct,ds.length);preview.textContent=v===undefined?T('Uzupełnij podstawę','Enter the basis','Введіть базу'):T('Szacunek brutto: ','Estimated gross: ','Оцінка брутто: ')+money(v)}catch{preview.textContent='—'}});section.append(preview);
    const advanced=E('details'),head=E('summary',T('Opcjonalny szacunek netto','Optional net estimate','Додаткова оцінка нетто'));
    const wage=moneyField(T('Wynagrodzenie chorobowe brutto','Sick pay gross','Лікарняна зарплата брутто'),estimate?.wage??0);
    const benefit=moneyField(T('Zasiłek chorobowy brutto','Sickness benefit gross','Допомога по хворобі брутто'),estimate?.benefit??0);
    const tax=field(T('Przyjęta stawka PIT','Assumed income tax rate','Припущена ставка ПДФО'),'select',[['12','12%'],['32','32%']]);tax.i.value=String(estimate?.rate??12);
    labelEstimate=E('p',estimate?T('Zapisana kwota jest szacunkiem.','Recorded amount is an estimate.','Записана сума є оцінкою.'):'','l4105Hint');
    const fill=type=>{try{const v=F.statutory(cents(basis.i,true),x.pct,ds.length);if(v===undefined)throw Error(T('Uzupełnij podstawę świadczenia.','Enter the benefit basis.','Введіть базу виплати.'));if(!confirm(T('Potwierdzasz rodzaj świadczenia i że wszystkie dni tego miesiąca są płatne?','Confirm the benefit type and that all leave days in this month are payable?','Підтверджуєте вид виплати та оплату всіх днів цього місяця?')))return;wage.i.value=((type==='wage'?v:0)/100).toFixed(2);benefit.i.value=((type==='benefit'?v:0)/100).toFixed(2)}catch(e){issue(e)}};
    advanced.append(head,E('p',T('Dotyczy standardowego rozliczenia w Polsce. Wpisz potwierdzone kwoty brutto obu rodzajów. Szacunek nie uwzględnia ulg (w tym młodych), kosztów, kwoty zmniejszającej PIT, innych dochodów ani przejścia między progami. Rzeczywista kwota może się różnić.','Standard Polish settlement only. Enter confirmed gross amounts for both types. The estimate excludes tax relief (including youth relief), deductions, tax-free allowance, other income and threshold changes. Actual net may differ.','Лише стандартний розрахунок у Польщі. Введіть підтверджені суми брутто. Оцінка не враховує пільги, витрати, зменшення податку, інші доходи та зміну порогу.'),'l4105Hint'),wage.l,benefit.l,tax.l,
     button(T('Wypełnij jako wynagrodzenie chorobowe','Fill as sick pay','Заповнити як лікарняну зарплату'),()=>fill('wage')),
     button(T('Wypełnij jako zasiłek','Fill as sickness benefit','Заповнити як допомогу'),()=>fill('benefit')),
     button(T('Użyj szacunku netto','Use net estimate','Використати оцінку нетто'),()=>{try{const e={wage:cents(wage.i),benefit:cents(benefit.i),rate:Number(tax.i.value)},v=F.estimate(e.wage,e.benefit,e.rate);if(!v||!(e.wage+e.benefit))throw Error(T('Podaj kwoty brutto.','Enter gross amounts.','Введіть суми брутто.'));estimate=e;net.i.value=(v.net/100).toFixed(2);labelEstimate.textContent=T('Szacunek netto: ','Estimated net: ','Оцінка нетто: ')+money(v.net)+' · '+T('zdrowotna: ','health: ','медичний внесок: ')+money(v.health)+' · PIT: '+money(v.pit)}catch(e){issue(e)}}),labelEstimate);
    section.append(advanced);
   }
   if(x.mode==='simple'){
    const method=field(T('Metoda indywidualna','Custom method','Індивідуальний спосіб'),'select',[['day',T('Dzienna (dni kalendarzowe)','Daily (calendar days)','Денна (календарні дні)')],['hour',T('Godzinowa (ręcznie)','Hourly (manual)','Погодинна (вручну)')],['plan',T('Godzinowa z grafiku','Hourly from schedule','Погодинна з графіка')],['month',T('Miesięczna / 30','Monthly / 30','Місячна / 30')]]);
    const rate=moneyField(T('Stawka netto','Net rate','Ставка нетто'),undefined),hours=field(T('Godziny (np. 8,5)','Hours (e.g. 8.5)','Години (напр. 8,5)'),'input','','text');hours.i.inputMode='decimal';
    const minutes=F.planned(w.plans,ds,workset);
    section.append(method.l,rate.l,hours.l,E('p',T('Godziny z grafiku bez zapisanej pracy: ','Scheduled hours excluding logged work: ','Години графіка без записаної роботи: ')+duration(minutes),'l4105Hint'),button(T('Oblicz netto','Calculate net','Розрахувати нетто'),()=>{try{const h=Number(hours.i.value.replace(',','.')),min=method.i.value==='hour'?Math.round(h*60):method.i.value==='plan'?minutes:0;if(method.i.value==='hour'&&(!hours.i.value.trim()||!Number.isFinite(h)||h<0))throw Error(T('Wpisz godziny.','Enter hours.','Введіть години.'));if(method.i.value==='plan'&&!minutes&&!confirm(T('Grafik nie zawiera godzin L4. Ustawić 0 zł?','No scheduled sick-leave hours. Set PLN 0?','У графіку немає годин. Встановити 0?')))return;const a=F.simple(method.i.value,cents(rate.i),x.pct,ds.length,min);if(a===undefined)throw Error(T('Sprawdź dane.','Check inputs.','Перевірте дані.'));net.i.value=(a/100).toFixed(2)}catch(e){issue(e)}}));
   }
   const outside=moneyField(T('Z tej kwoty: świadczenie wypłacane osobno','Of net: benefit paid separately','З нетто: окрема виплата'),r.external),received=moneyField(T('Otrzymano osobnym przelewem','Received by separate transfer','Отримано окремим переказом'),r.received);
   const deductionMode=field(T('Pomniejszenie stałej pensji','Fixed salary reduction','Зменшення окладу'),'select',[['none',T('Brak (np. rozliczenie godzinowe)','None (e.g. hourly pay)','Немає (напр. погодинна)')],['net',T('Korekta netto, ręcznie','Manual net reduction','Ручне зменшення нетто')],['gross',T('Korekta brutto, ręcznie','Manual gross reduction','Ручне зменшення брутто')],...(x.mode==='auto'?[['auto',T('UoP brutto / 30 (potwierdzam uprawnienie)','Employment gross / 30 (eligibility confirmed)','Трудовий договір брутто / 30 (право підтверджено)')]]:[])]);
   deductionMode.i.value=r.deductionMode;const deduction=moneyField(T('Kwota pomniejszenia','Reduction amount','Сума зменшення'),r.deduction);
   const updateDeduction=()=>{deduction.l.hidden=!['net','gross'].includes(deductionMode.i.value);deduction.i.disabled=deduction.l.hidden};deductionMode.i.onchange=updateDeduction;updateDeduction();
   section.append(net.l,outside.l,received.l,deductionMode.l,deduction.l);form.append(section);inputs.push({k,net,outside,received,deductionMode,deduction,estimate:()=>estimate});
  }
  basis.i.onchange=()=>previews.forEach(fn=>fn());basis.i.onchange();
  const submit=E('button',T('Zapisz rozliczenie','Save settlement','Зберегти розрахунок'),'primary');submit.type='submit';form.append(submit);
  form.onsubmit=e=>{e.preventDefault();try{guard();const f={months:{}};if(x.mode==='auto'){const b=cents(basis.i,true);if(b!==undefined)f.basis=b}
   for(const v of inputs){const n=x.mode==='none'?0:cents(v.net.i,true),dm=v.deductionMode.i.value,r={external:cents(v.outside.i),received:cents(v.received.i),deductionMode:dm,deduction:['net','gross'].includes(dm)?cents(v.deduction.i):0};if(n!==undefined)r.net=n;const est=v.estimate();if(est&&F.estimate(est.wage,est.benefit,est.rate)?.net===n)r.estimate=est;f.months[v.k]=r}
   const entry={id:x.id,start:x.start,end:x.end,mode:x.mode,pct:x.pct,finance:f};
   if(Object.entries(f.months).some(([k,r])=>{const t=Payroll.term(w,k+'-01');return r.net>0&&r.deductionMode==='none'&&(state.look.driver15?.on||['fixed','sales'].includes(t?.mode))})&&!confirm(T('Stała pensja nie zostanie pomniejszona. Potwierdzasz, że świadczenie ma być doliczone bez potrącenia?','The fixed salary will not be reduced. Confirm adding the benefit without a reduction?','Оклад не буде зменшено. Підтверджуєте додавання виплати без зменшення?')))return;
   if(!F.valid(entry))throw Error(T('Sprawdź kwoty; świadczenie osobne nie może przekraczać netto.','Check amounts; separate benefit cannot exceed net.','Перевірте суми; окрема виплата не може перевищувати нетто.'));
   const patch=C.apply(state.look.marks32,state.look.l4105,x,entry);save({look:{...state.look,...patch}},dialog,x.start);
   }catch(e){issue(e)}};
  body.append(form,button(T('Wróć do okresu','Back to leave','Назад до періоду'),()=>edit(x,x.start,x.end)));
 }
 function open(start=selected,end=start){const x=C.history(state.look.marks32,state.look.l4105).find(x=>start>=x.start&&start<=x.end);edit(x||null,x?.start||start,x?.end||end)}
 document.addEventListener?.('visibilitychange',()=>{if(!document.hidden)refreshReminder()});
 return {...C,open,showHistory:history,refreshReminder};
})();
