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
  const ids=new Set(),used=new Set();
  for(const x of data.entries){
   if(!validChoice(x)||typeof x.id!=='string'||!/^[a-zA-Z0-9-]{1,64}$/.test(x.id)||ids.has(x.id)||count(x.start,x.end)<1||count(x.start,x.end)>366)return false;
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
  const next={entries,defaults:entry?{mode:entry.mode,pct:entry.pct}:{...record.defaults}};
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
  body.append(year.l,metrics,button(T('+ Dodaj L4','+ Add sick leave','+ Додати лікарняний'),()=>edit(null,selected,selected),'primary'));
  body.append(E('p',T('W tej wersji zapisujemy okres i sposób rozliczenia. Wypłata nie jest jeszcze przeliczana.','This version records the period and settlement method. Pay is not recalculated yet.','Ця версія зберігає період і спосіб розрахунку. Виплата поки не перераховується.'),'l4105Hint'));
  if(!scope.length)body.append(E('p',T('Brak zwolnień w tym roku.','No sick leave this year.','Немає лікарняних за цей рік.')));
  for(const x of scope){
   const b=button('',()=>edit(x,x.start,x.end),'l4105Entry');
   b.append(E('b',dateLabel(x.start)+' – '+dateLabel(x.end)),E('small',C.count(x.start,x.end)+' '+T('dni','days','дн.')+' · '+(x.legacy?T('Dawne oznaczenie · ustal rozliczenie','Legacy mark · configure settlement','Стара позначка · налаштуйте розрахунок'):modeName(x.mode)+' · '+T('Nierozliczone','Not calculated','Не розраховано'))));body.append(b)
  }
 }
 function edit(old,start,end){
  show(old?T('Edytuj L4','Edit sick leave','Редагувати лікарняний'):T('Dodaj L4','Add sick leave','Додати лікарняний'));
  const form=E('form'),datesBox=E('div','','pair'),from=field(T('Od','From','Від'),'input',start,'date'),to=field(T('Do','To','До'),'input',end,'date');datesBox.append(from.l,to.l);form.append(datesBox);
  const draft=old&&!old.legacy?old:state.look.l4105?.defaults||C.initial().defaults;
  const mode=field(T('Sposób rozliczenia','Settlement method','Спосіб розрахунку'),'select',['auto','simple','manual','none'].map(m=>[m,modeName(m)]));mode.i.value=draft.mode;
  const pct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'input',String(draft.mode==='simple'?draft.pct:80),'number');pct.i.min='0';pct.i.max='100';pct.i.step='1';pct.i.required=true;
  const autoPct=field(T('Procent świadczenia','Benefit percentage','Відсоток виплати'),'select',[['80','80%'],['100','100%']]);autoPct.i.value=draft.pct===100?'100':'80';
  const info=E('p','','l4105Hint');info.setAttribute('aria-live','polite');
  const hint=E('p',T('Sposób rozliczenia zostanie zapamiętany. Kwoty, pomniejszenia pensji i powiadomienia zostaną dodane w kolejnych aktualizacjach.','The settlement method will be saved. Amounts, salary deductions and reminders will arrive in later updates.','Спосіб розрахунку буде збережено. Суми, зменшення зарплати й нагадування з’являться в наступних оновленнях.'),'l4105Hint');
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
   const patch=C.apply(state.look.marks32,state.look.l4105,old,entry);
   if(C.dates(entry.start,entry.end).some(d=>worked.has(d))&&!confirm(T('Zwolnienie obejmuje zapisaną pracę. Zachować zarówno godziny, jak i oznaczenie L4?','Leave overlaps logged work. Keep both work and sick leave?','Лікарняний перетинається з роботою. Зберегти обидва записи?')))return;
   save({look:{...state.look,...patch}},dialog,entry.start);
  }catch(e){issue(e)}};
  body.append(form);
  if(old)body.append(button(T('Usuń oznaczenie L4','Remove sick leave','Видалити лікарняний'),()=>{try{guard();if(!confirm(T('Usunąć ten okres L4? Godziny i grafik pozostaną.','Remove this sick leave? Work and schedule will be kept.','Видалити цей лікарняний? Години й графік залишаться.')))return;const patch=C.apply(state.look.marks32,state.look.l4105,old,null);save({look:{...state.look,...patch}},dialog,old.start)}catch(e){issue(e)}},'danger30'));
  body.append(button(T('Historia L4','Leave history','Історія лікарняних'),()=>history(start.slice(0,4))));refresh();
 }
 function open(start=selected,end=start){const x=C.history(state.look.marks32,state.look.l4105).find(x=>start>=x.start&&start<=x.end);edit(x||null,x?.start||start,x?.end||end)}
 return {...C,open,showHistory:history};
})();
