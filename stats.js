'use strict';
const names26=loc312("Styczeń Luty Marzec Kwiecień Maj Czerwiec Lipiec Sierpień Wrzesień Październik Listopad Grudzień","January February March April May June July August September October November December","Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень").split(' ');
const abbreviations26=loc312("Sty Lut Mar Kwi Maj Cze Lip Sie Wrz Paź Lis Gru","Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec","Січ Лют Бер Кві Тра Чер Лип Сер Вер Жов Лис Гру").split(' ');
const fields26=[loc312("Wypłata","Pay","Зарплата"),loc312("Godziny","Hours","Години"),loc312("Dni pracy","Days worked","Робочі дні"),loc312("Napiwki","Tips","Чайові")];
let yr26,focus26,compare26=false,metric26=0,left26,right26,ledger26;
const key26=(y,i)=>y+'-'+pad(i+1);
const monthLabel=k=>names26[Number(k.slice(5))-1]+' '+k.slice(0,4);
function totals26(rows){
 const map=new Map();
 for(const row of rows)for(const p of parts(row)){
 const k=p.d.slice(0,7);
 if(!map.has(k))map.set(k,{pay:0,n:0,days:new Set(),tips:0});
 const m=map.get(k);m.pay+=p.pay;m.n+=p.n;m.tips+=p.tip;m.days.add(p.d);
 }
 if(rows===state.rows)Work30.stats(map);return map;
}
function values26(k){
 const m=ledger26.get(k);
 return m?[m.pay,m.n,m.days.size,m.tips]:[0,0,0,0];
}
function fmt26(n,i){
 if(i===1)return Math.floor(n/60)+loc312(" h"," h"," год")+(n%60?' '+n%60+loc312(" min"," min"," хв"):'');
 if(i===2)return String(n);
 if(masked)return loc312("•••• zł","•••• PLN","•••• зл");return (fmt26.formatter??=new Intl.NumberFormat(loc312('pl-PL','en-GB','uk-UA'),{minimumFractionDigits:2,maximumFractionDigits:2})).format(n/100).replace(/^(\d)(\d{3}),/,'$1 $2,')+loc312(" zł"," PLN"," зл");
}
// Stats 2.0: on-demand payroll per workplace and per requested month. Keep totals26 for dashboard.
const S665=s=>loc312(...s.split('|')),statFields665=[
 ['hours','◷','Czas pracy|Hours worked|Час роботи'],['days','▦','Dni pracy|Workdays|Робочі дні'],['tips','✦','Napiwki|Tips|Чайові'],
 ['hourly','↗','Średnio netto / h|Average net / h|Середнє нетто / год'],['daily','↗','Średnio netto / dzień|Average net / day|Середнє нетто / день'],
 ['paid','✓','Otrzymane wypłaty|Pay received|Отримані виплати'],['balance','≡','Do rozliczenia|Pay balance|Залишок до сплати'],['overtime','＋','Nadgodziny|Overtime|Понаднормові'],['l4days','✚','Dni L4|Sick days|Дні лікарняних'],['l4net','✚','Zapisane świadczenia L4|Recorded sick benefits|Збережені виплати лікарняних']
];
const defaultTiles665=['hours','days','tips','hourly'];
function validTiles665(x){return Array.isArray(x)&&x.length>=1&&x.length<=6&&new Set(x).size===x.length&&x.every(k=>statFields665.some(v=>v[0]===k))}
const tileKey665=()=>localName+accountSuffix()+':stats665';
function getTiles665(){try{const x=JSON.parse(localStorage.getItem(tileKey665()));if(validTiles665(x))return x}catch{}return [...defaultTiles665]}
function setTiles665(x){try{localStorage.setItem(tileKey665(),JSON.stringify(x));return true}catch{return false}}
let insightsOpen671=false,insightCache671=new Map();
let mode665='month',month665,scope665='active',statsSource665,profiles665,monthCache665,chartMetric665='pay',day665='',editTiles665=false,tiles665,workName665;
function createProfiles665(s,w,activeSummary,makeBook){
 const create=(name,work,rows,driver,summary,rate,goals,marks,leave)=>({name,work,rows,driver,summary,rate:rate??0,goals:goals||{},marks:marks||{},leave,book:null,months:null});
 return [create(w.name,w,s.rows,s.look.driver15,activeSummary,s.rate,s.look.goals,s.look.marks32,s.look.l4105),...(w.others||[]).map(o=>create(o.w.name,o.w,o.rows,o.driver15,null,o.rate,o.goals,o.marks32,o.l4105))].map(p=>{
  const months=new Set();
  for(const r of p.rows){months.add(r.day.slice(0,7));if(r.b<r.a&&r.b>0)months.add(move(r.day,1).slice(0,7))}
  for(const x of p.work.items||[])months.add(x.month);
  for(const d of Object.keys(p.work.delivery50?.logs||{}))months.add(d.slice(0,7));
  for(const d of Object.keys(p.work.leave120?.entries||{}))if(p.marks[d]===2)months.add(d.slice(0,7));
  for(const x of p.leave?.entries||[])for(const k of Object.keys(x.finance?.months||{}))months.add(k);
  p.recordedMonths=new Set(months);
  for(const [d,v] of Object.entries(p.marks))if(v===3||v===2)months.add(d.slice(0,7));
  for(const t of p.work.terms||[])months.add(t.day.slice(0,7));
  for(const d of Object.keys(p.driver?.salaries||{}))months.add(d);
  p.months=months;p.get=k=>{if(p.summary)return p.summary(k);if(!p.book)p.book=makeBook(p.work,p.rows,p.driver,p.leave,p.marks);return p.book.get(k)};return p
 })
}
function scopeProfiles665(profiles,scope){return scope==='all'?profiles:[profiles[scope==='active'?0:Number(scope)]||profiles[0]]}
function monthData665(profiles,k,now){
 const result={pay:0,workPay120:0,n:0,tips:0,days:new Set(),paid:0,balance:0,ot:0,estimated:false,exists:false,daily:new Map(),dailyPay:true,dailyTips:true,l4days:new Set(),l4net:0,leaveDays119:0};
 const financial159=[];
 const at=d=>{if(!result.daily.has(d))result.daily.set(d,{pay:0,tips:0,n:0});return result.daily.get(d)};
 for(const p of profiles){
  const leaveCount=Object.entries(p.marks||{}).filter(([d,v])=>v===2&&d.startsWith(k)).length;result.leaveDays119+=leaveCount;
  const sick=Object.entries(p.marks||{}).filter(([d,v])=>v===3&&d.startsWith(k));for(const [d] of sick)result.l4days.add(d);if(sick.length)result.exists=true;
  if(k>now&&!p.recordedMonths.has(k))continue; // do not project configured salaries into unrecorded future months
  const z=p.get(k);
  if(typeof Finance132!=='undefined')financial159.push(Finance132.month(z,now,{missingL4:sick.length>(z.l4?.days||0),missingLeave:leaveCount>(z.vacation?.days||0)}));
  if(!(z.net||z.tips||z.minutes||z.items.length||z.pieces.length||z.paid||z.l4?.days||z.vacation?.days))continue;
  result.exists=true;result.pay+=z.net;result.workPay120+=z.net-(z.l4?.net||0)-(z.vacation?.net||0);result.n+=z.minutes;result.tips+=z.tips;result.paid+=z.paid+(z.l4?.received||0);result.balance+=z.balance+(z.l4?.outstanding||0);result.ot+=z.ot;result.estimated||=z.estimated;result.l4net+=z.l4?.net||0;if(z.l4?.estimated)result.l4estimated=true;
  for(const d of z.days)result.days.add(d);
  let pay=0,tips=0;
  for(const x of z.pieces){const a=at(x.d);a.n+=x.n;a.tips+=x.tip;a.pay+=x.value;pay+=x.value;tips+=x.tip}
  // Only present daily net amounts when the payroll total is exactly attributable to recorded shifts.
  if(z.fixed||z.estimated||z.pieces.some(x=>x.gross||!['hour','day'].includes(x.mode))||z.deliveryPay||z.premium||z.commission||z.correct||z.minus||pay!==z.net)result.dailyPay=false;
  if(tips!==z.tips)result.dailyTips=false
 }
 if(typeof Finance132!=='undefined')result.finance159=Finance132.combined159(k,financial159,now);
 return result
}
function weekdayData665(m,metric){
 const days=Array.from({length:7},()=>({sum:0,count:0,average:0}));
 for(const d of m.days){const i=(date(d).getDay()+6)%7,v=m.daily.get(d)?.[metric]||0;days[i].sum+=v;days[i].count++}
 for(const d of days)d.average=d.count?Math.round(d.sum/d.count):0;
 return days
}
function source665(){
 const w=Work30.work();
 if(statsSource665!==state){
  if(workName665!==w.name){scope665='active';workName665=w.name}
  statsSource665=state;profiles665=createProfiles665(state,w,k=>Work30.summary(k),(...a)=>Payroll.book(...a));monthCache665=new Map();insightCache671.clear()
 }
 if(scope665!=='all'&&scope665!=='active'&&!profiles665[Number(scope665)])scope665='active'
}
function getMonth665(k){
 const key=scope665+'|'+k+'|'+iso(new Date()).slice(0,7);
 if(!monthCache665.has(key)){if(monthCache665.size>=36)monthCache665.delete(monthCache665.keys().next().value);monthCache665.set(key,monthData665(scopeProfiles665(profiles665,scope665),k,iso(new Date()).slice(0,7)))}
 return monthCache665.get(key)
}
function renderStats665(){
 const keys=mode665==='year'?names26.map((_,i)=>key26(yr26,i)):mode665==='compare'?[left26,right26]:[month665];
 ledger26=new Map();for(const k of keys){const m=getMonth665(k);if(m.exists)ledger26.set(k,m)}
 if(mode665==='year')drawAnnual();else if(mode665==='compare')drawCompare();else drawMonth665()
}
function open26(){
 stats260.reset();
 const k=selected.slice(0,7);
 month665=k;yr26=Number(k.slice(0,4));focus26=Number(k.slice(5))-1;day665=selected;
 right26=k;left26=k==='1900-01'?'1900-02':move(k+'-01',-1).slice(0,7);
 mode665='month';scope665='active';editTiles665=false;insightsOpen671=false;tiles665=getTiles665();
 $('calendar26').hidden=true;$('stats26').hidden=false;
 $('calendarBtn').setAttribute('aria-pressed','false');$('statsBtn').setAttribute('aria-pressed','true');draw26();
}
function home26(){
 $('stats26').replaceChildren();
 if(typeof closeWrapped160==='function')closeWrapped160();
 $('calendar26').hidden=false;$('stats26').hidden=true;
 $('calendarBtn').setAttribute('aria-pressed','true');$('statsBtn').setAttribute('aria-pressed','false');
 // Drop detached payroll indexes when leaving this tab.
 statsSource665=profiles665=monthCache665=null;insightCache671.clear();insightsOpen671=false;
}
const el665=(tag,text='',cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
function b665(text,fn,cls=''){const b=el665('button',text,cls);b.type='button';b.onclick=fn;return b}
function draw26(){
 if(typeof closeWrapped160==='function')closeWrapped160();
 if($('stats26').hidden)return;
 source665();if(!tiles665)tiles665=getTiles665();
 if(masked||!window.Hub60?.safe&&!stats260.classic)return stats260.draw();
 const root=$('stats26'),seg=el665('div','','seg26'),view=el665('div');view.id='view26';view.dataset.mode665=mode665;
 for(const [k,label] of [['month','Miesiąc|Month|Місяць'],['year','Rok|Year|Рік'],['compare','Porównanie|Compare|Порівняння']]){
  const b=b665(S665(label),()=>{if(k===mode665)return;if(mode665==='year')month665=key26(yr26,focus26);else if(mode665==='compare')month665=right26;if(k==='year'){yr26=Number(month665.slice(0,4));focus26=Number(month665.slice(5))-1}if(k==='compare'){right26=month665;left26=month665==='1900-01'?'1900-02':move(month665+'-01',-1).slice(0,7)}mode665=k;compare26=k==='compare';draw26()});b.id=k==='year'?'annual':k==='compare'?'compare':'monthStats665';b.setAttribute('aria-pressed',String(mode665===k));seg.append(b)
 }
 const scope=el665('select');scope.id='scope665';scope.setAttribute('aria-label',S665('Miejsce pracy|Workplace|Місце роботи'));
 scope.add(new Option(S665('Aktywne miejsce pracy|Current workplace|Поточна робота')+' · '+profiles665[0].name,'active'));
 if(profiles665.length>1){scope.add(new Option(S665('Wszystkie miejsca pracy|All workplaces|Усі місця роботи'),'all'));profiles665.slice(1).forEach((p,i)=>scope.add(new Option(p.name,String(i+1))))}
 scope.value=scope665;scope.onchange=()=>{scope665=scope.value;renderStats665()};root.replaceChildren(seg,scope,view);
 if(!window.Hub60?.safe)root.prepend(b665(S665('‹ Panorama|‹ Panorama|‹ Панорама'),()=>open26(),'primary'));
 renderStats665()
}
function tileValue665(m,k){
 const value={hours:()=>fmt26(m.n,1),days:()=>fmt26(m.days.size,2),tips:()=>fmt26(m.tips,3),hourly:()=>m.n?fmt26(Math.round((m.workPay120??m.pay)*60/m.n),0):'—',daily:()=>m.days.size?fmt26(Math.round((m.workPay120??m.pay)/m.days.size),0):'—',paid:()=>fmt26(m.paid,0),balance:()=>fmt26(m.balance,0),overtime:()=>fmt26(m.ot,1),l4days:()=>fmt26(m.l4days.size,2),l4net:()=>(m.l4estimated&&!masked?'≈ ':'')+fmt26(m.l4net,0)};
 return value[k]()
}
// Insights 2.0: read-only, scoped, calculated only while the card is open.
function delta671(current,previous){return {current,previous,diff:current-previous,pct:previous>0?Math.round((current-previous)*1000/previous)/10:null}}
function periodSum671(m,k,cutoff,field){
 let out=0;for(const [d,x] of m.daily)if(d.startsWith(k)&&+d.slice(8)<=cutoff)out+=x[field]||0;return out
}
function comparison671(m,prev,k,today){
 if(!m.exists||!prev?.exists||k>today.slice(0,7)||k==='1900-01')return null;
 const pk=move(k+'-01',-1).slice(0,7),partial=k===today.slice(0,7),[py,pm]=pk.split('-').map(Number),cut=partial?Math.min(+today.slice(8),new Date(py,pm,0).getDate()):31;
 const make=(key,allowed)=>{const a=partial&&allowed?periodSum671(m,k,cut,key):m[key],b=partial&&allowed?periodSum671(prev,pk,cut,key):prev[key];return {...delta671(a,b),samePeriod:partial&&allowed,fullPartial:partial&&!allowed}};
 const incomplete=!!(m.finance159?.incomplete||prev.finance159?.incomplete),pay=make('pay',m.dailyPay&&prev.dailyPay&&!incomplete),hours=make('n',true),tips=make('tips',m.dailyTips&&prev.dailyTips);const rate=!incomplete&&!pay.fullPartial&&hours.current>0&&hours.previous>0?delta671(Math.round(pay.current*60/hours.current),Math.round(pay.previous*60/hours.previous)):null;return {previous:pk,partial,cut,pay,hours,tips,rate,estimated:m.estimated||prev.estimated||incomplete,incomplete}
}
function activeComparison159(s,get,k,today){
 if(k==='1900-01'||k>today.slice(0,7))return null;
 const p={get,marks:s.look.marks32||{},recordedMonths:new Set()},prev=move(k+'-01',-1).slice(0,7),now=today.slice(0,7);
 return comparison671(monthData665([p],k,now),monthData665([p],prev,now),k,today)
}
function comparisonText159(c,k){
 if(!c)return S665('Brak dwóch miesięcy z zapisami do porównania.|Two months with records are needed for comparison.|Потрібні два місяці із записами для порівняння.');
 const rows=[monthLabel(c.previous)+' → '+monthLabel(k)];
 for(const [v,i,label] of [[c.pay,0,'Netto bez napiwków|Net excluding tips|Нетто без чайових'],[c.hours,1,'Godziny|Hours|Години'],[c.tips,3,'Napiwki|Tips|Чайові']]){
  const est=i===0&&c.estimated?'≈ ':'',suffix=v.samePeriod?' · '+S665('Dni 1–|Days 1–|Дні 1–')+c.cut:v.fullPartial?' · '+S665('Całe zapisane rozliczenia; bieżący miesiąc trwa.|Full recorded statements; current month ongoing.|Повні записані розрахунки; поточний місяць триває.'):'';
  rows.push(S665(label)+': '+est+fmt26(v.previous,i)+' → '+fmt26(v.current,i)+' · '+(v.diff>0?'+':v.diff<0?'−':'')+fmt26(Math.abs(v.diff),i)+suffix)
 }
 if(c.incomplete)rows.push(S665('Niepełne rozliczenie — kwoty mogą się zmienić.|Incomplete settlement — amounts may change.|Неповний розрахунок — суми можуть змінитися.'));else if(c.estimated)rows.push(S665('Kwoty netto szacunkowe, nie potwierdzone przelewy.|Estimated net amounts, not confirmed transfers.|Орієнтовне нетто, не підтверджені перекази.'));
 return rows.join('\n')
}
function weekdays671(m,k,today){
 if(!m.dailyPay||k>today.slice(0,7))return null;
 const days=Array.from({length:7},()=>({sum:0,minutes:0,count:0}));
 for(const d of m.days){if(d>today)continue;const x=m.daily.get(d);if(!x||!x.n)continue;const i=(date(d).getDay()+6)%7;days[i].sum+=x.pay;days[i].minutes+=x.n;days[i].count++}
 const enough=days.map((x,i)=>({...x,i,average:x.count?Math.round(x.sum/x.count):0,hourly:x.minutes?Math.round(x.sum*60/x.minutes):0})).filter(x=>x.count>=2);
 if(enough.length<2)return null; // no ranking based on a single weekday or single observation
 const order=key=>[...enough].sort((a,b)=>b[key]-a[key]||a.i-b.i);
 const daily=order('average')[0],hourly=order('hourly')[0];return {daily,hourly,dailyTies:enough.filter(x=>x.average===daily.average).map(x=>x.i),hourlyTies:enough.filter(x=>x.hourly===hourly.hourly).map(x=>x.i),sample:enough.reduce((n,x)=>n+x.count,0)}
}
function planForecast671(p,z,k,today,minute,P){
 const w=p.work;
 // Same remaining-schedule projection as the calendar and pay calculator.
 if(!w.plans.length)return null;
 const projected=P.forecast(w,p.rows,p.driver,k,p.marks,p.leave,today,minute,p.rate);
 if(projected.review235)return {kind:'review',projected};
 return projected.minutes>z.minutes?{kind:'plan',net:projected.net,estimated:projected.estimated,extraMinutes:projected.minutes-z.minutes,projected}:null
}
function profileForecast671(p,z,k,today,minute,P){
 if(k!==today.slice(0,7))return null;
 const plan=planForecast671(p,z,k,today,minute,P);if(plan)return plan;
 const term=P.term(p.work,k+'-01');
 if(z.fixed||term?.mode==='fixed')return {kind:'fixed',net:z.net,estimated:z.estimated,extraMinutes:0,projected:z};
 // Pace extrapolation only for simple recorded hourly net pay, at least one week and three workdays.
 const elapsed=+today.slice(8),[y,m]=k.split('-').map(Number),length=new Date(y,m,0).getDate();
 const futureTerms=p.work.terms.some(t=>t.day>today&&t.day.startsWith(k)),currentTerm=P.term(p.work,today);
 if(P.config170?.(p.work,k)?.enabled||elapsed<7||z.days.size<3||z.net<=0||z.estimated||z.fixed||z.premium||z.commission||z.minus||z.correct||z.extra||futureTerms||currentTerm&&(currentTerm.mode!=='hour'||currentTerm.gross||currentTerm.ot||currentTerm.night)||!z.pieces.length||z.pieces.some(x=>x.d>today||x.mode!=='hour'||x.gross))return null;
 const earned=z.pieces.reduce((n,x)=>n+x.value,0);if(earned!==z.net)return null;
 return {kind:'pace',net:Math.round(z.net*length/elapsed),estimated:true,extraMinutes:null,projected:null}
}
function insightModel671(profiles,m,prev,k,today,minute,P){
 const incomplete=!!m.finance159?.incomplete,comparison=comparison671(m,prev,k,today),week=incomplete?null:weekdays671(m,k,today);
 const hour=m.n&&m.exists?Math.round(m.pay*60/m.n):null;
 let forecast=null,goal=null,review235=false;
 if(k===today.slice(0,7)){
  const projections=profiles.map(p=>{const z=p.get(k);return {p,z,f:incomplete?null:profileForecast671(p,z,k,today,minute,P)}});
  review235=projections.some(x=>x.f?.kind==="review");
  if(!review235&&projections.length&&projections.every(x=>x.f)){
   const types=[...new Set(projections.map(x=>x.f.kind))];forecast={kind:types.length===1?types[0]:'mixed',net:projections.reduce((sum,x)=>sum+x.f.net,0),estimated:projections.some(x=>x.f.estimated),extraMinutes:types.includes('pace')?null:projections.reduce((sum,x)=>sum+x.f.extraMinutes,0)}
  }
  if(!review235&&projections.length===1){const {p,z,f}=projections[0],target=p.goals[k]?.pay;
   if(target>0){const projected=f?.kind==='plan'?f.projected:z;
    const guide=P.goalGuide652(p.work,k,p.goals[k],z,projected,p.rate,today);
    goal={target,actual:z.net,projected:projected.net,estimated:z.estimated||projected.estimated||incomplete,remaining:Math.max(0,target-z.net),gap:guide.pay.gap,extra:incomplete?null:guide.extra,remainingCalendarMinutes:(new Date(+k.slice(0,4),+k.slice(5),0).getDate()-+today.slice(8))*1440+1440-minute,hasPlan:f?.kind==='plan'}
   }
  }
 }else if(profiles.length===1&&k<today.slice(0,7)){const target=profiles[0].goals[k]?.pay;if(target>0&&m.exists)goal={target,actual:m.pay,projected:m.pay,estimated:m.estimated,remaining:Math.max(0,target-m.pay),gap:Math.max(0,target-m.pay),extra:null,hasPlan:false,past:true}}
 return {comparison,week,hour,forecast,goal,review235,estimated:m.estimated||incomplete,incomplete,partial:k===today.slice(0,7),scopeCount:profiles.length}
}
function getInsights671(m){
 const now=new Date(),today=iso(now),minute=now.getHours()*60+now.getMinutes(),key=scope665+'|'+month665+'|'+today+'|'+minute;
 if(insightCache671.has(key))return insightCache671.get(key);
 const prev=month665==='1900-01'?null:getMonth665(move(month665+'-01',-1).slice(0,7));
 const x=insightModel671(scopeProfiles665(profiles665,scope665),m,prev,month665,today,minute,Payroll);
 if(typeof Finance132!=='undefined'){
  const end=month665<today.slice(0,7)?month665:Finance132.previous(today.slice(0,7)),rows=[];
  for(let i=0;end&&i<3;i++){const k=Finance132.previous(end,i);if(k){const f=getMonth665(k).finance159;if(f)rows.push(f)}}
  x.trend=Finance132.trend159(rows);
 }
 if(insightCache671.size>=8)insightCache671.delete(insightCache671.keys().next().value);insightCache671.set(key,x);return x
}
function insightsCard671(m){
 const card=el665('section','','insights671'),head=el665('div','','insightHead671'),title=el665('div'),icon=el665('span','✦','insightIcon671');
 title.append(el665('b','Fajranto Insights'),el665('small',S665('Inteligentna analiza wynagrodzenia|Intelligent pay analysis|Розумний аналіз зарплати')));
 const content=el665('div','','insightContent671');content.id='insightContent671';
 const toggle=b665('',()=>{insightsOpen671=!insightsOpen671;update()},'insightToggle671');toggle.setAttribute('aria-controls',content.id);head.append(icon,title,toggle);card.append(head,content);
 function update(){
  content.hidden=!insightsOpen671;toggle.textContent=insightsOpen671?S665('Zwiń|Collapse|Згорнути'):S665('Analizuj|Analyze|Аналізувати');toggle.setAttribute('aria-expanded',String(insightsOpen671));content.replaceChildren();
  if(!insightsOpen671)return;
  if(masked){content.append(el665('p',S665('Odkryj kwoty ikoną oka, aby zobaczyć analizę.|Show amounts with the eye icon to view analysis.|Відкрийте суми значком ока, щоб побачити аналіз.')));return}
  const x=getInsights671(m),approx=(n,est)=> (est?'≈ ':'')+fmt26(n,0),tile=(label,value,desc='')=>{const t=el665('article','','insightTile671');t.append(el665('small',S665(label)),el665('strong',value));if(desc)t.append(el665('p',desc));content.append(t);return t};
  if(x.incomplete)content.append(el665('p',S665('Niepełne rozliczenie — kwoty mogą się zmienić; bez szacowania dodatkowych godzin.|Incomplete settlement — figures may change; no extra-hours estimate.|Неповний розрахунок — суми можуть змінитися; без оцінки додаткових годин.')));
  if(x.trend){const rows=Finance132.trendRows159(x.trend,S665,monthLabel,v=>fmt26(v,0),v=>fmt26(v,1),v=>v.toLocaleString(appLang312));const box=el665('article','','insightTile671');box.id='insightTrend159';
   for(const [label,value] of rows){const row=el665('div','','insightDelta671');const text=el665('div');text.append(el665('small',label),el665('b',value));row.append(text);box.append(row)}content.append(box)}
  if(m.finance159?.deductions)tile('Zapisane potrącenia netto|Logged net deductions|Записані відрахування нетто',fmt26(m.finance159.deductions,0),S665('Potrącenia w rozliczeniu pracy, nie wydatki prywatne.|Payroll deductions, not personal expenses.|Відрахування з оплати праці, не особисті витрати.'));
  if(x.hour!==null)tile('Netto / zapisana godzina|Net per logged hour|Нетто за записану годину',approx(x.hour,x.estimated),S665('Rozliczenie netto podzielone przez wpisane godziny, nie stawka umowna.|Net statement divided by logged hours, not the contractual hourly rate.|Нетто поділено на записані години, а не договірна ставка.'));
  if(x.comparison){
   const c=x.comparison,box=el665('article','','insightTile671');box.append(el665('b',S665('Zmiana względem poprzedniego miesiąca|Change vs previous month|Зміна проти попереднього місяця')),el665('small',monthLabel(c.previous)+' → '+monthLabel(month665)));
   for(const [k,v,i,label] of [['pay',c.pay,0,'Netto|Net|Нетто'],['hours',c.hours,1,'Godziny|Hours|Години'],['tips',c.tips,3,'Napiwki|Tips|Чайові']]){
    if(k==='tips'&&!v.current&&!v.previous)continue;
    const row=el665('div','','insightDelta671'),text=el665('div'),delta=(v.diff>0?'+':v.diff<0?'−':'')+fmt26(Math.abs(v.diff),i);
    text.append(el665('b',S665(label)),el665('small',fmt26(v.previous,i)+' → '+fmt26(v.current,i)));
    if(k==='pay'&&c.incomplete)text.append(el665('small',S665('Niepełne rozliczenie|Incomplete settlement|Неповний розрахунок')));
    if(v.fullPartial)text.append(el665('small',S665('Całe zapisane rozliczenia; bieżący miesiąc trwa.|Full recorded statements; current month ongoing.|Повні записані розрахунки; поточний місяць триває.')));
    else if(v.samePeriod)text.append(el665('small',S665('Dni 1–|Days 1–|Дні 1–')+c.cut));
    const value=el665('strong',(k==='pay'&&c.estimated?'≈ ':'')+delta+(v.pct!==null&&!v.fullPartial&&!(k==='pay'&&c.incomplete)?' · '+(v.pct>0?'+':'')+v.pct.toLocaleString(appLang312)+'%':''));row.append(text,value);box.append(row)
   }
   if(c.rate){const r=c.rate,direction=r.diff>0?S665('wyższa|higher|вище'):r.diff<0?S665('niższa|lower|нижче'):S665('bez zmian|unchanged|без змін');
    box.append(el665('p',S665('Średnia netto na zapisaną godzinę: |Average net per logged hour: |Середнє нетто за записану годину: ')+(c.estimated?'≈ ':'')+fmt26(r.previous,0)+' → '+fmt26(r.current,0)+' · '+direction))}
   content.append(box)
  }else if(month665<=iso(new Date()).slice(0,7))tile('Porównanie|Comparison|Порівняння','—',S665('Potrzebne dane z dwóch kolejnych miesięcy.|Data from two consecutive months is needed.|Потрібні дані за два послідовні місяці.'));
  if(x.week){const names=S665('Poniedziałek Wtorek Środa Czwartek Piątek Sobota Niedziela|Monday Tuesday Wednesday Thursday Friday Saturday Sunday|Понеділок Вівторок Середа Четвер П’ятниця Субота Неділя').split(' ');
   tile('Najwyższa średnia dzienna|Highest average daily pay|Найвище середнє за день',x.week.dailyTies.map(i=>names[i]).join(', ')+' · '+fmt26(x.week.daily.average,0),S665('Co najmniej dwa zapisane dni pracy dla każdego porównywanego dnia tygodnia.|At least two recorded workdays for each compared weekday.|Щонайменше два записані робочі дні для кожного порівнюваного дня тижня.'));
   tile('Najwyższa średnia godzinowa|Highest average hourly pay|Найвище середнє за годину',x.week.hourlyTies.map(i=>names[i]).join(', ')+' · '+fmt26(x.week.hourly.hourly,0),S665('Porównywane dni tygodnia mają co najmniej po 2 wpisane dni pracy.|Compared weekdays have at least 2 recorded workdays each.|Порівнювані дні тижня мають щонайменше по 2 записані робочі дні.'))
  }else if(m.exists)tile('Najbardziej dochodowe dni|Highest earning days|Найприбутковіші дні','—',S665('Potrzebne jednoznaczne dzienne kwoty i co najmniej dwa dni pracy dla każdego z dwóch dni tygodnia.|Requires attributable daily pay and at least two workdays for each of two weekdays.|Потрібні однозначні денні суми та щонайменше два робочі дні для кожного з двох днів тижня.'));
  if(x.partial){
   if(x.review235)tile('Prognoza netto|Net forecast|Прогноз нетто','—',S665('Niepełna prognoza. Sprawdź nakładające się wpisy w grafiku.|Incomplete forecast. Review schedule overlaps.|Неповний прогноз. Перевірте перетини в графіку.'));
   else if(x.forecast){const f=x.forecast,text={plan:'Zapisane godziny + pozostałe niekolidujące zmiany; bez nieznanych przyszłych prowizji i dodatków.|Logged hours plus remaining non-overlapping shifts; excludes unknown future commissions and extras.|Записані години + решта змін без перетинів; без майбутніх невідомих комісій і доплат.',fixed:'Zapisane rozliczenie pensji; bez przyszłych nieznanych dodatków.|Recorded salary statement; excludes unknown future extras.|Записаний розрахунок зарплати; без невідомих майбутніх доплат.',pace:'Szacunek przy utrzymaniu dotychczasowego tempa w przeliczeniu na dni kalendarzowe.|Estimate if the current calendar-day pace continues.|Оцінка за збереження поточного темпу за календарними днями.',mixed:'Suma dostępnych prognoz wybranych miejsc pracy; metody mogą się różnić.|Sum of available projections for selected workplaces; methods may differ.|Сума доступних прогнозів вибраних робіт; методи можуть різнитися.'}[f.kind];
    tile('Prognoza netto na koniec miesiąca|Month-end net projection|Прогноз нетто на кінець місяця',approx(f.net,true),S665(text)+(f.extraMinutes>0?' · '+fmt26(f.extraMinutes,1):''))
   }else tile('Prognoza netto na koniec miesiąca|Month-end net projection|Прогноз нетто на кінець місяця','—',S665('Za mało danych lub brak odpowiedniego grafiku. Nie szacujemy nieznanych prowizji ani wynagrodzenia brutto z tempa.|Insufficient data or suitable schedule. Unknown commissions and gross pay are not extrapolated by pace.|Недостатньо даних або відповідного графіка. Невідомі комісії та брутто не екстраполюються за темпом.'));
  }
  if(x.goal){const g=x.goal,box=tile('Cel finansowy netto|Net pay goal|Фінансова ціль нетто',approx(g.actual,g.estimated)+' / '+fmt26(g.target,0));
   const bar=el665('progress');bar.max=g.target;bar.value=Math.max(0,Math.min(g.target,g.actual));bar.setAttribute('aria-label',S665('Postęp celu|Goal progress|Прогрес цілі'));box.append(bar);
   box.append(el665('p',g.remaining?S665('Brakuje do celu: |Remaining to goal: |До цілі бракує: ')+approx(g.remaining,g.estimated):S665('Cel osiągnięty według rozliczenia.|Goal reached according to statement.|Ціль досягнута за розрахунком.')));
   if(g.hasPlan)box.append(el665('p',S665('Po zapisanym grafiku pozostaje: |After planned shifts: |Після запланованих змін залишиться: ')+approx(g.gap,g.estimated)));
   if(g.extra&&g.gap&&g.extra.minutes>g.remainingCalendarMinutes)box.append(el665('p',S665('Przy tej stawce cel przekracza pozostały czas kalendarzowy miesiąca.|At this rate the goal exceeds the calendar time left this month.|За цією ставкою ціль перевищує календарний час, що залишився цього місяця.')));
   else if(g.extra&&g.gap)box.append(el665('p',S665('Orientacyjnie dodatkowe godziny przy aktualnej stawce netto: |Approx. extra hours at current net rate: |Орієнтовні додаткові години за поточною ставкою нетто: ')+fmt26(g.extra.minutes,1)+' · '+fmt26(g.extra.rate,0)+'/h'));
   else if(g.gap&&!g.past)box.append(el665('p',S665('Nie da się bezpiecznie wyliczyć potrzebnych godzin dla tego modelu rozliczenia.|Required hours cannot be reliably calculated for this pay model.|Не можна надійно розрахувати потрібні години для цієї моделі оплати.')))
  }else if(x.scopeCount>1)content.append(el665('p',S665('Aby analizować cel finansowy, wybierz jedno miejsce pracy.|Select one workplace to analyze its pay goal.|Виберіть одну роботу, щоб аналізувати її фінансову ціль.')));
  content.append(el665('p',S665('Analiza lokalna, na podstawie zapisów. Kwoty netto nie obejmują napiwków. Prognozy nie są gwarancją wypłaty.|Local analysis from records. Net pay excludes tips. Projections are not guaranteed pay.|Локальний аналіз за записами. Нетто не включає чайові. Прогнози не гарантують виплату.')))
 }
 update();return card
}
// Wrapped: read-only presentation of the existing scoped statistics and Passport dates.
function wrappedPeriod160(k,kind,today){
 const now=today.slice(0,7);if(!/^\d{4}-(0[1-9]|1[0-2])$/.test(k)||(kind==='month'?k>now:k.slice(0,4)>now.slice(0,4)))return null;
 if(kind==='month'){const key=k===now?Finance132.previous(now):k;return key?{kind,key,start:key,end:key,keys:[key],partial:false}:null}
 let year=k.slice(0,4);if(year===now.slice(0,4)&&now.endsWith('-01'))year=String(+year-1);if(+year<1900)return null;const keys=Array.from({length:12},(_,i)=>year+'-'+String(i+1).padStart(2,'0')).filter(v=>v<now);
 return keys.length?{kind:'year',key:year,start:keys[0],end:keys.at(-1),keys,partial:keys.length<12}:null
}
function wrappedModel160(period,get,profiles,won={},today){
 const months=period.keys.map(k=>({k,m:get(k)})).filter(({m})=>m?.exists||m?.finance159?.data||m?.leaveDays119),days=new Set(),sick=new Set(),leave=new Set(),daily=new Map();
 let pay=0,n=0,tips=0,estimated=false,incomplete=false,dailyPay=true;
 for(const {m} of months){pay+=m.pay;n+=m.n;tips+=m.tips;estimated||=!!m.estimated;incomplete||=!!m.finance159?.incomplete;dailyPay&&=!!m.dailyPay;for(const d of m.days)days.add(d);for(const d of m.l4days)sick.add(d);for(const [d,x] of m.daily){const a=daily.get(d)||{pay:0,n:0};a.pay+=x.pay;a.n+=x.n;daily.set(d,a)}}
 for(const p of profiles)for(const [d,v] of Object.entries(p.marks||{}))if(d.slice(0,7)>=period.start&&d.slice(0,7)<=period.end&&v===2)leave.add(d);
 const best=(rows,value)=>{const max=Math.max(...rows.map(value));return rows.length?{value:max,keys:rows.filter(x=>value(x)===max).map(x=>x[0])}:null};
 const bestDay=dailyPay&&!estimated&&!incomplete?best([...daily].filter(([d])=>days.has(d)),x=>x[1].pay):null;
 const bestMonth=period.kind==='year'&&!estimated&&!incomplete?best(months.map(({k,m})=>[k,m.pay]),x=>x[1]):null;
 const prev=period.kind==='month'?Finance132.previous(period.key):null,previous=prev?get(prev):null,comparison=previous?.exists&&!previous.estimated&&!previous.finance159?.incomplete&&!estimated&&!incomplete&&months.length?delta671(pay,previous.pay):null;
 let goal=null;if(profiles.length===1){const p=profiles[0],targets=months.filter(({k})=>p.goals?.[k]?.pay>0);if(targets.length){let achieved=0,actual=0,target=0;for(const {k,m} of targets){const guide=Payroll.goalGuide652(p.work,k,p.goals[k],{net:m.pay,minutes:m.n,estimated:m.estimated},{net:m.pay,minutes:m.n,estimated:m.estimated},p.rate,today);if(guide.pay){actual+=guide.pay.earned;target+=guide.pay.target;if(guide.pay.reached&&!m.finance159?.incomplete&&!m.estimated)achieved++}}if(target>0)goal={actual,target,achieved,total:targets.length,pct:Math.floor(actual*100/target)}}}
 const badges=Object.entries(won).filter(([id,d])=>id!=='38'&&typeof d==='string'&&/^\d{4}-\d{2}-\d{2}/.test(d)&&d.slice(0,7)>=period.start&&d.slice(0,7)<=period.end).length;
 const series=period.kind==='year'?months:Array.from({length:6},(_,i)=>Finance132.previous(period.key,5-i)).filter(Boolean).map(k=>({k,m:get(k)})).filter(({m})=>m?.exists);
 const chart=series.length>1&&series.every(({m})=>!m.estimated&&!m.finance159?.incomplete)?series.map(({k,m})=>({k,pay:m.pay,n:m.n})):[];
 return {period,months:months.map(({k,m})=>({k,pay:m.pay,n:m.n})),chart,pay,n,tips,days:days.size,sick:sick.size,leave:leave.size,estimated,incomplete,bestDay,bestMonth,comparison,goal,badges,has:months.length>0}
}
function wrappedLumi160(k,kind,today){
 const period=wrappedPeriod160(k,kind,today);if(!period)return S665('Okres jeszcze się nie zakończył.|The period has not ended yet.|Період ще не завершився.');
 const profiles=createProfiles665(state,Work30.work(),v=>Work30.summary(v),(...a)=>Payroll.book(...a)).slice(0,1),get=v=>monthData665(profiles,v,today.slice(0,7)),m=wrappedModel160(period,get,profiles,typeof B01!=='undefined'?B01.passport().won:{},today);
 const title=wrappedLabel160(period);if(!m.has)return title+' · '+S665('Brak zapisów w okresie.|No records in this period.|Немає записів за період.');
 return [title,S665('Netto bez napiwków|Net excluding tips|Нетто без чайових')+': '+(m.estimated||m.incomplete?'≈ ':'')+fmt26(m.pay,0),S665('Czas pracy|Hours worked|Час роботи')+': '+fmt26(m.n,1),S665('Dni pracy|Workdays|Робочі дні')+': '+m.days,S665('Napiwki osobno|Tips separately|Чайові окремо')+': '+fmt26(m.tips,0),S665('Osiągnięcia Passport · całe konto|Passport achievements · account wide|Досягнення Passport · увесь обліковий запис')+': '+m.badges,...(m.incomplete?[S665('Niepełne rozliczenie.|Incomplete settlement.|Неповний розрахунок.')]:m.estimated?[S665('Netto szacunkowe.|Estimated net pay.|Орієнтовне нетто.')]:[]),S665('Otwórz Statystyki i wybierz Wrapped, aby zobaczyć pełne podsumowanie.|Open Statistics and choose Wrapped for the full review.|Відкрийте Статистику та виберіть Wrapped для повного огляду.')].join('\n')
}
function wrappedData160(period){source665();return wrappedModel160(period,getMonth665,scopeProfiles665(profiles665,scope665),typeof B01!=='undefined'?B01.passport().won:{},iso(new Date()))}
function wrappedLabel160(p){return p.kind==='month'?monthLabel(p.key):p.key+(p.partial?' · '+S665('zakończone miesiące|completed months|завершені місяці'):'')}
function wrappedCard160(k,kind){
 if(typeof Finance132==='undefined')return null;
 const p=wrappedPeriod160(k,kind,iso(new Date()));if(!p||masked||typeof document.createElement!=='function')return null;
 // A compact entry, no extra dashboard tile and no history aggregation until opened.
 const card=el665('section','','wrappedEntry160'),text=el665('div');text.append(el665('b','Fajranto Wrapped'),el665('small',wrappedLabel160(p)));card.append(text,b665(S665('Podsumowanie ›|Summary ›|Підсумок ›'),()=>openWrapped160(p),'wrappedPrimary160'));wrappedArt160(card);return card
}
function wrappedArt160(n){
 // Reuse only the currently active illustration, no independent theme lookup or animation clone.
 if(typeof getComputedStyle!=='function')return;
 const local=document.body.hasAttribute('data-local-theme150')?document.querySelector('#hero .localPic150'):null;
 if(local?.src){n.style.setProperty('--wrappedArt160','url('+JSON.stringify(local.src)+')');return}
 const art=document.querySelector('#hero #banner .scene,#hero .art .scene,#hero .art');if(!art)return;
 const img=getComputedStyle(art).backgroundImage;if(img&&img!=='none'&&img.startsWith('url('))n.style.setProperty('--wrappedArt160',img)
}
let wrappedDialog160=null;
function closeWrapped160(){if(wrappedDialog160?.open){const d=wrappedDialog160;d.close();d.remove();wrappedDialog160=null}}
function openWrapped160(period){
 if(masked||document.body.classList.contains('guarded')||document.querySelector('dialog[open]'))return;
 const source=state,scope=scope665,model=wrappedData160(period),p=model.period,d=el665('dialog','','wrapped160');d.id='wrapped160';d.setAttribute('aria-label','Fajranto Wrapped');wrappedDialog160=d;document.body.append(d);
 let story=-1,viewKind=p.kind,swipe=null;const valid=()=>!masked&&state===source&&scope665===scope&&!document.body.classList.contains('guarded');
 const hide=()=>{if(document.hidden||!valid())close()};const observer=new MutationObserver(hide);const cleanup=()=>{observer.disconnect();document.removeEventListener('visibilitychange',hide);if(wrappedDialog160===d)wrappedDialog160=null;d.remove()};const close=()=>{if(d.open)d.close();cleanup()};d.addEventListener('close',cleanup,{once:true});observer.observe(document.body,{attributes:true,attributeFilter:['class']});document.addEventListener('visibilitychange',hide);
 const title=S665('Podsumowanie|Summary|Підсумок'),quality=model.incomplete?S665('Niepełne rozliczenie — kwoty mogą się zmienić.|Incomplete settlement — figures may change.|Неповний розрахунок — суми можуть змінитися.'):model.estimated?S665('Netto szacunkowe — nie jest potwierdzeniem wypłaty.|Estimated net pay — not confirmation of payment.|Орієнтовне нетто — не підтвердження виплати.'):'';
 const money=v=>(model.estimated||model.incomplete?'≈ ':'')+fmt26(v,0),days=v=>fmt26(v,2),percent=v=>v.toLocaleString(appLang312)+'%';
 const row=(label,value)=>[S665(label),String(value)];
 const cards=[{title:S665('Wynagrodzenie netto|Net earnings|Зарплата нетто'),value:money(model.pay),sub:S665('Bez napiwków · według zapisów|Excludes tips · per records|Без чайових · за записами'),rows:[row('Napiwki osobno|Tips separately|Чайові окремо',fmt26(model.tips,0)),...(model.comparison?[row('Zmiana względem poprzedniego miesiąca|Change from previous month|Зміна проти попереднього місяця',(model.comparison.diff>0?'+':model.comparison.diff<0?'−':'')+fmt26(Math.abs(model.comparison.diff),0)+(model.comparison.pct===null?'':' · '+(model.comparison.pct>0?'+':'')+percent(model.comparison.pct)))]:[])]},
 {title:S665('Czas pracy|Time worked|Час роботи'),value:fmt26(model.n,1),rows:[row('Unikalne dni pracy|Distinct workdays|Унікальні робочі дні',days(model.days))]},
 {title:S665('Rekordy okresu|Period records|Рекорди періоду'),value:model.bestDay?fmt26(model.bestDay.value,0):'—',sub:model.bestDay?S665('Najwyższe dzienne netto|Highest daily net|Найвище денне нетто')+' · '+model.bestDay.keys.slice(0,3).join(', ')+(model.bestDay.keys.length>3?' +'+(model.bestDay.keys.length-3):''):S665('Brak jednoznacznego dziennego rozliczenia.|No attributable daily pay.|Немає однозначного денного розрахунку.'),rows:model.bestMonth?[row('Najwyższe miesięczne netto|Highest monthly net|Найвище місячне нетто',fmt26(model.bestMonth.value,0)+' · '+model.bestMonth.keys.map(monthLabel).join(', '))]:[]},
 {title:S665('Cele finansowe|Financial goals|Фінансові цілі'),value:model.goal?percent(model.goal.pct):'—',sub:model.goal?S665('Postęp w miesiącach z ustawionym celem|Progress in months with a set goal|Прогрес за місяці з установленою ціллю'):S665('Brak celu lub wybrano kilka miejsc pracy.|No goal or multiple workplaces selected.|Немає цілі або вибрано кілька робіт.'),rows:model.goal?[row('Netto / cel|Net / target|Нетто / ціль',money(model.goal.actual)+' / '+fmt26(model.goal.target,0)),row('Osiągnięte cele bez szacunków|Goals reached without estimates|Досягнуті цілі без оцінок',model.goal.achieved+' / '+model.goal.total)]:[]},
 {title:S665('Urlopy i L4|Leave and sick leave|Відпустки та лікарняні'),value:days(model.leave),sub:S665('Oznaczone dni urlopu · unikalne daty|Marked leave days · distinct dates|Позначені дні відпустки · унікальні дати'),rows:[row('Oznaczone dni L4|Marked sick days|Позначені дні лікарняних',days(model.sick))]},
 {title:'Fajranto Passport',value:days(model.badges),sub:S665('Osiągnięcia zdobyte w okresie · całe konto|Achievements earned in period · account-wide|Досягнення за період · увесь обліковий запис'),rows:[]}];
 function switchPeriod(kind){if(!valid())return close();const k=p.kind==='month'?p.key:p.end,other=wrappedPeriod160(k,kind,iso(new Date()));close();if(other)openWrapped160(other)}
 const render=()=>{if(!valid())return close();d.replaceChildren();d.dataset.story=String(story>=0);const header=el665('header','','wrappedHead160');const logo=document.createElement('img');logo.src='fajranto-180.png';logo.alt='';header.append(logo,el665('b','Fajranto Wrapped'),b665('×',close,'wrappedClose160'));header.lastChild.setAttribute('aria-label',S665('Zamknij|Close|Закрити'));d.append(header);
 const body=el665('div','','wrappedBody160');body.dataset.slide=String(story);d.append(body);
 if(story<0){const tabs=el665('div','','wrappedTabs160');for(const [kind,label] of [['month','Miesiąc|Month|Місяць'],['year','Rok|Year|Рік']]){const b=b665(S665(label),()=>{if(kind!==viewKind)switchPeriod(kind)});b.setAttribute('aria-pressed',String(kind===viewKind));tabs.append(b)}body.append(tabs)}
 const hero=el665('section','','wrappedHero160');wrappedArt160(hero);hero.append(el665('small',wrappedLabel160(p)),el665('span',scope==='all'?S665('Wszystkie miejsca pracy|All workplaces|Усі місця роботи'):scopeProfiles665(profiles665,scope)[0].name,'wrappedScope160'));
 if(!model.has){hero.append(el665('h2',S665('Brak zapisów w okresie|No records in this period|Немає записів за період')));body.append(hero);return}
 const makeRows=(parent,rows)=>{for(const [label,value] of rows){const r=el665('div','','wrappedRow160');r.append(el665('span',label),el665('strong',value));parent.append(r)}};
 if(story<0){hero.append(el665('h2',title),el665('strong',money(model.pay)),el665('p',S665('Netto bez napiwków|Net excluding tips|Нетто без чайових')),b665(S665('Odtwórz historię ›|Play story ›|Відтворити історію ›'),()=>{story=0;render()},'wrappedPrimary160'));body.append(hero);if(quality)body.append(el665('p',quality,'wrappedQuality160'));for(const c of cards){const item=el665('section','','wrappedItem160');makeRows(item,[[c.title,c.value]]);if(c.sub)item.append(el665('p',c.sub));makeRows(item,c.rows);body.append(item)}if(scope==='active'&&p.kind==='month')body.append(b665(S665('Pełny raport ›|Full statement ›|Повний звіт ›'),()=>{if(!valid())return close();close();selected=p.key+'-01';switch3('calendar');renderApp160();Work30.openReport127()},'wrappedPrimary160'));return}
 const c=cards[story],progress=el665('div','','wrappedProgress160');for(let i=0;i<cards.length;i++){const s=el665('span');s.dataset.done=String(i<=story);progress.append(s)}progress.setAttribute('aria-label',(story+1)+' / '+cards.length);body.prepend(progress);hero.append(el665('h2',c.title),el665('strong',c.value));if(c.sub)hero.append(el665('p',c.sub));body.append(hero);if(quality)body.append(el665('p',quality,'wrappedQuality160'));makeRows(body,c.rows);
 if(story===0&&!model.incomplete&&!model.estimated&&model.chart.length>1){body.append(el665('p',S665('Netto · miesiące z zapisami|Net pay · months with records|Нетто · місяці із записами'),'wrappedQuality160'));const chart=el665('div','','wrappedChart160'),top=Math.max(1,...model.chart.map(m=>Math.abs(m.pay)));for(const m of model.chart){const col=el665('div'),bar=el665('i');bar.style.height=100*Math.abs(m.pay)/top+'%';if(m.pay<0)bar.dataset.negative='true';bar.title=monthLabel(m.k)+' · '+fmt26(m.pay,0);col.append(bar,el665('small',abbreviations26[+m.k.slice(5)-1]));chart.append(col)}body.append(chart)}
 const nav=el665('footer','','wrappedControls160');nav.append(b665(S665('‹ Wstecz|‹ Back|‹ Назад'),()=>{story--;render()}),b665(story===cards.length-1?S665('Podsumowanie|Summary|Підсумок'):S665('Dalej ›|Next ›|Далі ›'),()=>{story=story===cards.length-1?-1:story+1;render()},'wrappedPrimary160'),b665(S665('Pomiń|Skip|Пропустити'),()=>{story=-1;render()}));d.append(nav);body.scrollTop=0
 };
 // The native dialog restores focus; swipe is optional and buttons always work.
 d.addEventListener('touchstart',e=>{if(story>=0&&e.touches.length===1)swipe=[e.touches[0].clientX,e.touches[0].clientY]},{passive:true});d.addEventListener('touchend',e=>{if(!swipe||story<0)return;const t=e.changedTouches[0],dx=t.clientX-swipe[0],dy=t.clientY-swipe[1];swipe=null;if(Math.abs(dx)>60&&Math.abs(dx)>Math.abs(dy)*1.5){story=dx<0?(story===cards.length-1?-1:story+1):story-1;render()}},{passive:true});
 d.addEventListener('keydown',e=>{if(story<0||!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();story=e.key==='ArrowRight'?(story===cards.length-1?-1:story+1):story-1;render()});
 d.showModal();render()
}
// Route through the same calendar selection and report; no data write.
function renderApp160(){render()}

function drawMonth665(){
 const view=$('view26'),m=getMonth665(month665);view.replaceChildren();
 const period=el665('div','','row period26'),prev=b665('‹',()=>go(-1)),next=b665('›',()=>go(1));prev.setAttribute('aria-label',S665('Poprzedni miesiąc|Previous month|Попередній місяць'));next.setAttribute('aria-label',S665('Następny miesiąc|Next month|Наступний місяць'));
 prev.disabled=month665==='1900-01';next.disabled=month665==='2099-12';period.append(prev,el665('b',monthLabel(month665)),next);view.append(period);
 function go(n){const [y,i]=month665.split('-').map(Number),x=(y*12+i-1)+n;month665=key26(Math.floor(x/12),x%12);day665='';renderStats665()}
 const hero=el665('section','','sum26 statHero665'),tools=el665('div','','row'),config=b665('⚙',()=>{editTiles665=!editTiles665;drawMonth665()});config.setAttribute('aria-label',S665('Personalizuj statystyki|Customize statistics|Налаштувати статистику'));config.setAttribute('aria-expanded',String(editTiles665));tools.append(el665('small',S665('NA RĘKĘ · BEZ NAPIWKÓW|NET PAY · EXCL. TIPS|НА РУКИ · БЕЗ ЧАЙОВИХ')),config);hero.append(tools,el665('strong',m.exists?fmt26(m.pay,0):'—'));
 hero.append(el665('small',m.exists?m.estimated?S665('Szacunkowe rozliczenie netto|Estimated net pay|Орієнтовний розрахунок нетто'):S665('Rozliczenie wg zapisanych danych|Pay based on recorded data|Розрахунок за записаними даними'):S665('Brak danych w tym miesiącu|No data this month|Немає даних за цей місяць')));
 const grid=el665('div','','statTiles665');for(const k of tiles665){const [,icon,label]=statFields665.find(v=>v[0]===k),tile=el665('article','','statTile665');tile.append(el665('span',icon,'statIcon665'),el665('small',S665(label)),el665('b',m.exists?tileValue665(m,k):'—'));grid.append(tile)}hero.append(grid);if(m.leaveDays119)hero.append(el665('small',S665('Oznaczenia urlopu · |Leave marks · |Позначки відпустки · ')+m.leaveDays119));view.append(hero);
 if(editTiles665){
  const editor=el665('section','','statEditor665');editor.append(el665('b',S665('Wybierz 1–6 kafelków|Choose 1–6 tiles|Виберіть 1–6 карток')),el665('small',S665('Układ zapisuje się na tym urządzeniu.|Layout is saved on this device.|Розклад зберігається на цьому пристрої.')));
  const options=el665('div','','statTiles665');for(const [k,icon,label] of statFields665){const on=tiles665.includes(k),b=b665((on?'✓ ':'＋ ')+S665(label),()=>{const x=on?tiles665.filter(v=>v!==k):[...tiles665,k];if(!validTiles665(x))return;if(!setTiles665(x))alert(S665('Nie udało się zapisać układu.|Could not save layout.|Не вдалося зберегти розклад.'));tiles665=x;drawMonth665()});b.setAttribute('aria-pressed',String(on));b.disabled=on?tiles665.length===1:tiles665.length===6;options.append(b)}editor.append(options,b665(S665('Gotowe|Done|Готово'),()=>{editTiles665=false;drawMonth665()}));view.append(editor)
 }
 const wrapped=wrappedCard160(month665,'month');if(wrapped)view.append(wrapped);
 view.append(insightsCard671(m));
 if(!m.exists)return;
 const compare=b665(S665('Porównaj z poprzednim miesiącem →|Compare with previous month →|Порівняти з попереднім місяцем →'),()=>{right26=month665;left26=move(month665+'-01',-1).slice(0,7);mode665='compare';draw26()},'statCompare665');compare.disabled=month665==='1900-01';view.append(compare);
 const chart=el665('section','','statChart665'),head=el665('div','','row'),select=el665('select');head.append(el665('b',S665('Dni miesiąca|Days of month|Дні місяця')),select);chart.append(head);
 const options=[['pay',S665('Na rękę|Net pay|Нетто'),m.dailyPay&&!masked],['n',fields26[1],true],['tips',fields26[3],m.dailyTips&&!masked]];
 if(!options.some(([k,,on])=>k===chartMetric665&&on))chartMetric665='n';
 for(const [k,label,on] of options){const o=new Option(label,k);o.disabled=!on;select.add(o)}select.value=chartMetric665;select.setAttribute('aria-label',S665('Miara wykresu|Chart metric|Показник діаграми'));select.onchange=()=>{chartMetric665=select.value;drawMonth665()};
 const [y,mo]=month665.split('-').map(Number),length=new Date(y,mo,0).getDate(),days=Array.from({length},(_,i)=>month665+'-'+pad(i+1)),metric=chartMetric665,format=v=>fmt26(v,metric==='n'?1:metric==='tips'?3:0);
 if(!days.includes(day665))day665=[...m.days].sort().at(-1)||days[0];
 const max=Math.max(1,...days.map(d=>Math.abs(m.daily.get(d)?.[metric]||0))),track=el665('div','','statTrack665'),detail=el665('div','','row statDayDetail665'),buttons=[];
 function choose(d){day665=d;for(const [day,b] of buttons)b.setAttribute('aria-pressed',String(day===d));const v=m.daily.get(d);detail.replaceChildren(el665('b',date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short'})),el665('strong',v?format(v[metric]):'—'))}
 for(const d of days){const v=m.daily.get(d)?.[metric]||0,b=b665('',()=>choose(d),'statBar665'),bar=el665('span','','statColumn665');bar.style.height=100*Math.abs(v)/max+'%';if(v<0)bar.dataset.negative='true';const frame=el665('span','','statColumnFrame665');frame.append(bar);b.append(frame,el665('small',String(+d.slice(8))));b.setAttribute('aria-label',d+' · '+format(v));buttons.push([d,b]);track.append(b)}chart.append(track,detail);choose(day665);
 if(!m.dailyPay||!m.dailyTips)chart.append(el665('p',S665('Nie wszystkie kwoty można przypisać do dni (np. pensja stała, brutto lub dodatki). Dostępne są tylko wykresy z jednoznacznymi danymi.|Some amounts cannot be attributed to individual days (e.g. salary, gross pay or extras). Only unambiguous charts are available.|Не всі суми можна віднести до окремих днів (наприклад, оклад, брутто або доплати). Доступні лише однозначні діаграми.')));
 view.append(chart);
 const metricW=m.dailyPay&&!masked?'pay':'n',week=weekdayData665(m,metricW),labels=S665('Pn Wt Śr Cz Pt So Nd|Mon Tue Wed Thu Fri Sat Sun|Пн Вт Ср Чт Пт Сб Нд').split(' '),top=Math.max(1,...week.map(x=>Math.abs(x.average))),section=el665('section','','statWeek665');
 section.append(el665('b',metricW==='pay'?S665('Najlepiej zarabiające dni tygodnia|Highest earning weekdays|Найприбутковіші дні тижня'):S665('Średni czas pracy wg dnia tygodnia|Average hours by weekday|Середній час роботи за днем тижня')));
 const best=week.map((x,i)=>({...x,i})).filter(x=>x.count).sort((a,b)=>b.average-a.average)[0];
 if(best)section.append(el665('strong',labels[best.i]+' · '+fmt26(best.average,metricW==='pay'?0:1),'statBest665'));
 for(const [i,w] of week.entries()){const row=el665('div','','statWeekRow665'),bar=el665('progress');bar.max=top;bar.value=Math.abs(w.average);row.append(el665('span',labels[i]+' · '+w.count),bar,el665('b',w.count?fmt26(w.average,metricW==='pay'?0:1):'—'));section.append(row)}
 section.append(el665('p',S665('Dni pracy to unikalne daty; godziny sumują się ze wszystkich wybranych miejsc. Netto bez napiwków. Średnie to rozliczenie podzielone przez wpisane godziny lub dni.|Workdays are distinct dates; hours sum across selected jobs. Net pay excludes tips. Averages divide the statement by logged hours or days.|Робочі дні — унікальні дати; години підсумовуються за обраними роботами. Нетто без чайових. Середні — розрахунок, поділений на записані години або дні.')));view.append(section)
}
function drawAnnual(){
 const months=names26.map((_,i)=>values26(key26(yr26,i)));
 const sums=fields26.map((_,i)=>months.reduce((a,m)=>a+m[i],0));
 if(masked&&(metric26===0||metric26===3))metric26=1;
 const series=months.map(m=>m[metric26]),max=Math.max(...series.map(Math.abs));
 const active=months.filter((m,i)=>ledger26.has(key26(yr26,i))).length;
 const chosen=months[focus26];
 const headline=loc312("<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Poprzedni rok\">‹</button><b>","<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Previous year\">‹</button><b>","<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Попередній рік\">‹</button><b>")+yr26+loc312("</b><button id=\"nextYear\" aria-label=\"Następny rok\">›</button></div>","</b><button id=\"nextYear\" aria-label=\"Next year\">›</button></div>","</b><button id=\"nextYear\" aria-label=\"Наступний рік\">›</button></div>");
 const hero=loc312("<section class=\"sum26\"><small>NA RĘKĘ · BEZ NAPIWKÓW</small><strong>","<section class=\"sum26\"><small>NET PAY · EXCL. TIPS</small><strong>","<section class=\"sum26\"><small>НА РУКИ · БЕЗ ЧАЙОВИХ</small><strong>")+fmt26(sums[0],0)+'</strong>'+([...ledger26.values()].some(m=>m.estimated)?'<small>'+S665('Zawiera szacunkowe rozliczenia netto|Includes estimated net pay|Містить приблизні розрахунки нетто')+'</small>':'')+'<div class="metrics26">'+[1,2,3].map(i=>'<div>'+fields26[i]+'<b>'+fmt26(sums[i],i)+'</b></div>').join('')+'</div></section>';
 const chart=loc312("<section><div class=\"row\"><b>Miesiące</b><select aria-label=\"Co porównać\" id=\"measure\">","<section><div class=\"row\"><b>Months</b><select aria-label=\"Compare by\" id=\"measure\">","<section><div class=\"row\"><b>Місяці</b><select aria-label=\"Що порівняти\" id=\"measure\">")+fields26.map((s,i)=>'<option '+(masked&&(i===0||i===3)?'disabled ':'')+(i===metric26?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div class="bars26">'+series.map((v,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===focus26)+'" aria-label="'+names26[i]+' '+fmt26(v,metric26)+'"><span style="height:'+(masked&&(metric26===0||metric26===3)?0:max?100*Math.abs(v)/max:0)+'%"></span><em>'+abbreviations26[i]+'</em></button>').join('')+'</div><div class="row focus26"><b>'+names26[focus26]+'</b><b>'+(ledger26.has(key26(yr26,focus26))?fmt26(chosen[metric26],metric26):loc312("Brak wpisów","No entries","Немає записів"))+loc312("</b></div><button id=\"pair26\">Porównaj z poprzednim miesiącem →</button></section>","</b></div><button id=\"pair26\">Compare with previous month →</button></section>","</b></div><button id=\"pair26\">Порівняти з попереднім місяцем →</button></section>");
 $('view26').innerHTML=headline+hero+chart+'<section class="details26">'+(active?loc312("<div class=\"row\"><span>Średnia wypłata</span><b>","<div class=\"row\"><span>Average pay</span><b>","<div class=\"row\"><span>Середня зарплата</span><b>")+fmt26(Math.round(sums[0]/active),0)+loc312("</b></div><p>Uwzględniono miesiące z wpisami (","</b></div><p>Months with entries (","</b></div><p>Враховано місяці із записами (")+active+loc312(" z 12).</p><div class=\"row\"><span>Średnia za godzinę</span><b>"," of 12).</p><div class=\"row\"><span>Average hourly pay</span><b>"," із 12).</p><div class=\"row\"><span>Середня погодинна ставка</span><b>")+(sums[1]?fmt26(Math.round(sums[0]*60/sums[1]),0):"—")+'</b></div>':loc312("Brak wpisów w tym roku.","No entries this year.","Немає записів за цей рік."))+'</section>';
 if(document.createElement){const wrapped=wrappedCard160(key26(yr26,Math.min(focus26,11)),'year');if(wrapped)$('view26').prepend(wrapped);}
 $('backYear').disabled=yr26===1900;$('nextYear').disabled=yr26===2099;
 $('backYear').onclick=()=>{yr26--;renderStats665()};$('nextYear').onclick=()=>{yr26++;renderStats665()};
 $('measure').onchange=e=>{metric26=e.target.selectedIndex;drawAnnual()};
 document.querySelectorAll('[data-idx]').forEach(b=>b.onclick=()=>{focus26=Number(b.dataset.idx);drawAnnual()});
 const k=key26(yr26,focus26);$('pair26').disabled=k==='1900-01';
 $('pair26').onclick=()=>{right26=k;left26=move(k+'-01',-1).slice(0,7);compare26=true;mode665='compare';draw26()};
 if(document.createElement){const button=b665(S665('Zobacz szczegóły miesiąca|View month details|Показати деталі місяця'),()=>{month665=k;day665='';mode665='month';draw26()},'statCompare665');$('pair26').after(button)}
}
function drawCompare(){
 const a=values26(left26),b=values26(right26);
 const years=new Set([yr26,Number(left26.slice(0,4)),Number(right26.slice(0,4)),Number(selected.slice(0,4)),...Array.from(ledger26.keys(),x=>Number(x.slice(0,4))),...(profiles665?scopeProfiles665(profiles665,scope665).flatMap(p=>[...p.months].map(x=>Number(x.slice(0,4)))):[])]);
 if(yr26>1900)years.add(yr26-1);if(yr26<2099)years.add(yr26+1);
 function selector(id,k){
 return '<select aria-label="'+(id==='one26'?loc312("Miesiąc bazowy","Base month","Базовий місяць"):loc312("Miesiąc porównywany","Comparison month","Місяць для порівняння"))+'" id="'+id+'">'+[...years].sort((a,b)=>b-a).map(y=>'<optgroup label="'+y+'">'+names26.map((_,i)=>{const v=key26(y,i);return '<option value="'+v+'" '+(k===v?'selected':'')+'>'+monthLabel(v)+'</option>'}).join('')+'</optgroup>').join('')+'</select>';
 }
 const both=ledger26.has(left26)&&ledger26.has(right26);
 function delta(i){if(masked&&(i===0||i===3))return fmt26(0,i);const d=b[i]-a[i];return (d>0?'+':d<0?'−':'')+fmt26(Math.abs(d),i)}
 const pct=!masked&&a[0]?Math.round((b[0]-a[0])*1000/a[0])/10:null;
 let out='<div class="pick26">'+selector('one26',left26)+loc312("<button id=\"swap26\" aria-label=\"Zamień miesiące\">⇄</button>","<button id=\"swap26\" aria-label=\"Swap months\">⇄</button>","<button id=\"swap26\" aria-label=\"Поміняти місяці місцями\">⇄</button>")+selector('two26',right26)+'</div>';
 out+=loc312("<section class=\"sum26\"><small>RÓŻNICA WYPŁAT · BEZ NAPIWKÓW</small>","<section class=\"sum26\"><small>PAY DIFFERENCE · EXCL. TIPS</small>","<section class=\"sum26\"><small>РІЗНИЦЯ ЗАРПЛАТ · БЕЗ ЧАЙОВИХ</small>")+(both?'<strong>'+delta(0)+'</strong><div>'+monthLabel(left26)+' → '+monthLabel(right26)+(pct===null?'':' · '+(pct>0?'+':'')+pct.toLocaleString(loc312("pl-PL","en-GB","uk-UA"))+'%')+'</div>':loc312("<h3>Brak danych do porównania</h3>Wybierz dwa miesiące z wpisami.","<h3>No data to compare</h3>Select two months with entries.","<h3>Немає даних для порівняння</h3>Виберіть два місяці із записами."))+'</section>';
 out+='<section><div class="legend26"><span>'+monthLabel(left26)+'</span><span>'+monthLabel(right26)+'</span></div>';
 for(let i=0;i<4;i++){
 const top=Math.max(Math.abs(a[i]),Math.abs(b[i]),1);
 out+='<div class="compareRow"><div class="row"><b>'+fields26[i]+'</b><span>'+(both?delta(i):'—')+'</span></div>'+[a,b].map((v,j)=>'<div class="line26"><div><i style="width:'+(masked&&(i===0||i===3)?0:100*Math.abs(v[i])/top)+'%"></i></div><b>'+(ledger26.has(j?right26:left26)?fmt26(v[i],i):loc312("Brak wpisów","No entries","Немає записів"))+'</b></div>').join('')+'</div>';
 }
 $('view26').innerHTML=out+'</section>';
 $('one26').onchange=e=>{left26=e.target.value;renderStats665()};
 $('two26').onchange=e=>{right26=e.target.value;renderStats665()};
 $('swap26').onclick=()=>{[left26,right26]=[right26,left26];renderStats665()};
}
$('statsBtn').onclick=open26;$('calendarBtn').onclick=home26;

const stats260=(()=>{
const T=S665,mo=d=>d.slice(0,7),first=k=>k+'-01',end=k=>iso(new Date(+k.slice(0,4),+k.slice(5),0)),shift=(k,n)=>{let d=date(first(k));d.setMonth(d.getMonth()+n);return mo(iso(d))};
const weekday=d=>(date(d).getDay()+6)%7,daysBetween=(a,b)=>Math.round((date(b)-date(a))/86400000)+1;
const esc=s=>String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const cash=n=>n==null?'—':fmt26(n,0).replace(/[.,]00(?= )/,''),time=n=>fmt26(n,1),date276=new Intl.DateTimeFormat(appLang312,{day:'numeric',month:'short'}),short=d=>date276.format(date(d)),stamp=d=>date(d).toLocaleDateString(appLang312);
const names=[T('Przegląd|Overview|Огляд'),T('Dni|Days|Дні'),T('Porównaj|Compare|Порівняй'),T('Trendy|Trends|Тренди'),T('Raporty|Reports|Звіти')];
const kinds={month:T('Miesiąc|Month|Місяць'),week:T('Tydzień|Week|Тиждень'),year:T('Rok|Year|Рік'),range:T('Własny zakres|Custom dates|Свій період')};
const metric={pay:T('Netto|Net|Нетто'),n:T('Godziny|Hours|Години'),tips:T('Napiwki|Tips|Чайові')};
const dowNames=Array.from({length:7},(_,i)=>date(move('2027-01-04',i)).toLocaleDateString(appLang312,{weekday:'short'}));
const btn=(a,t,c='')=>'<button type="button" class="'+c+'" data-op="'+a+'">'+t+'</button>',unit=(m,n)=>n==null?'—':m==='n'?time(n):cash(n);
const ic=(k)=>'<svg class="ic" viewBox="0 0 24 24"><path d="'+({prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',down:'M6 9l6 6 6-6',spark:'M10 3Q9 11 2 12Q9 13 10 21Q11 13 18 12Q11 11 10 3ZM19 2v6m-3-3h6',case:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',clock:'M12 3a9 9 0 1 0 .1 0M12 7v5l3 2'}[k])+'"/></svg>'
const split=(a,b,c='')=>'<div class="split '+c+'">'+a+b+'</div>',h=x=>'<h2>'+x+'</h2>',sm=x=>'<small>'+x+'</small>',b=x=>'<b>'+x+'</b>',box=(x,c='')=>'<div class="box '+c+'">'+x+'</div>',chip=s=>'<div class="chip">'+s+ic('down')+'</div>',badge=s=>'<div class="badge">'+s+'</div>',dot=c=>'<i class="dot" style="--c:var(--'+c+')"></i>',metrics=(...arr)=>'<div class="metrics">'+arr.map(([k,v])=>'<div>'+sm(k)+b(v)+'</div>').join('')+'</div>',tip=t=>'<div class="tip">'+ic('spark')+'<span>'+t+'</span></div>',bar=(p,c='a',q=0)=>'<div class="bar"><i style="width:'+p+'%;background:var(--'+c+')"></i>'+(q?'<i style="width:'+q+'%;background:var(--v)"></i>':'')+'</div>'
let range,tab,chosen,calendar,classic,chart,other,opened,settings;
function bounds(kind,d){
 const k=mo(d),y=d.slice(0,4);
 if(kind==='week'){let a=move(d,-weekday(d));return {kind,a,b:move(a,6)}}
 if(kind==='year')return {kind,a:y+'-01-01',b:y+'-12-31'};
 return {kind:'month',a:first(k),b:end(k)}
}
function adjacent(r,n){
 if(r.kind==='range'||r.kind==='week'){let span=daysBetween(r.a,r.b)*n;return {kind:r.kind,a:move(r.a,span),b:move(r.b,span)}}
 return bounds(r.kind,first(shift(mo(r.a),n*(r.kind==='year'?12:1))))
}
const valid=r=>validDate(r.a)&&validDate(r.b)&&r.a<=r.b;
const prefKey=()=>tileKey665()+':panorama260';
function reset(){
 range=bounds('month',selected);tab=0;chosen='';calendar=mo(range.a);classic=false;chart='pay';other=opened=null;settings={wallet:true,lumi:true,heading:'shifts'};
 try{const p=JSON.parse(localStorage.getItem(prefKey()));if(p&&['shifts','days','avg'].includes(p.heading))settings={wallet:p.wallet!==false,lumi:p.lumi!==false,heading:p.heading}}catch{}
}
const title=r=>r.kind==='year'?r.a.slice(0,4):r.kind==='month'?monthLabel(mo(r.a)):stamp(r.a)+' – '+stamp(r.b);
function collect(r,profiles){
 const m={pay:0,tips:0,n:0,ot:0,advance:0,paid:0,balance:0,work:0,days:new Map(),shifts:[],leave:new Set(),sick:new Set(),off:new Set(),estimated:false,incomplete:false,whole:true,dailyPay:true,dailyTips:true,months:[],drivers:[]};
 const between=d=>d>=r.a&&d<=r.b;
 const spans=new Map();
 for(let k=mo(r.a);k<=mo(r.b);k=shift(k,1)){
  const a=getMonth665(k),full=first(k)>=r.a&&end(k)<=r.b;
  m.whole&&=full;m.dailyPay&&=a.dailyPay;m.dailyTips&&=a.dailyTips;
  m.estimated||=a.estimated;m.incomplete||=!!a.finance159?.incomplete;
  let pm=0,tm=0,nm=0;
  for(const [d,v] of a.daily)if(between(d)){m.days.set(d,v);pm+=v.pay;tm+=v.tips;nm+=v.n}
  m.pay+=full?a.pay:pm;m.tips+=full?a.tips:tm;m.n+=full?a.n:nm;
  m.work+=full?a.workPay120:pm;
  m.months.push({d:k,pay:full?a.pay:a.dailyPay?pm:null,n:full?a.n:nm,tips:full?a.tips:a.dailyTips?tm:null});
  if(!full&&!a.dailyPay)m.pay=null;
  if(!full&&!a.dailyTips)m.tips=null;
  if(full){m.paid+=a.paid;m.balance+=a.balance;m.ot+=a.ot}
  for(const p of profiles){
   if(k>mo(iso(new Date()))&&!p.recordedMonths.has(k))continue;
   const z=p.get(k);if(full)m.advance+=z.advance||0;
   for(const x of z.pieces)if(between(x.d)){
    if(!full)m.ot+=x.ot||0;
    if(!spans.has(x.r))spans.set(x.r,{d:x.d,n:0,pay:0,tips:0,parts:[],r:x.r});
    const v=spans.get(x.r);v.n+=x.n;v.pay+=x.value;v.tips+=x.tip;v.parts.push(x)
   }
  }
  if(k==='2099-12')break
 }
 if(m.months.some(v=>v.pay===null))m.pay=null;
 if(m.months.some(v=>v.tips===null))m.tips=null;
 m.shifts=[...spans.values()].sort((a,b)=>a.d.localeCompare(b.d)||a.r.a-b.r.a);
 for(const p of profiles){
  for(const [d,v] of Object.entries(p.marks))if(between(d))({1:m.off,2:m.leave,3:m.sick})[v]?.add(d);
  if(p.driver?.on){
   let km=0,cost=0,earn=0,fixed=false;
   for(const [key,value] of Object.entries(p.driver.logs)){
    const d=key.split('_')[1];if(!between(d))continue;
    const a=Driver15.amount(value);km+=a.km;cost+=a.cost;if(!Driver15.salary(p.driver,mo(d)))earn+=a.pay
   }
   for(const v of m.months)if(Driver15.salary(p.driver,v.d))fixed=true;
   const net=profiles.length===1?Driver15.afterFuel284(m.pay,earn,cost):null;
   m.drivers.push({name:p.name,km,cost,earn,net,fixed})
  }
 }
 m.total=m.pay==null||m.tips==null?null:m.pay+m.tips;
 m.effective=m.n&&m.total!=null?Math.round((m.work+m.tips)*60/m.n):null;
 m.rankable=m.dailyPay&&m.dailyTips&&!m.incomplete;
 return m
}
function draw(){
 const host=$('stats26');if(!range)reset();
 const source=state,now=new Date(),today=iso(now),key=mo(range.a),profiles=scopeProfiles665(profiles665,scope665);
 const mount=document.createElement('div');mount.dataset.stats260='';host.replaceChildren(mount);
 const root=mount.attachShadow({mode:'open'}),q=s=>root.querySelector(s),each=(s,f)=>root.querySelectorAll(s).forEach(f);
 const style=document.createElement('style');style.textContent="*{box-sizing:border-box}\n:host{display:block;color:#fffbff;font:14px I,system-ui;letter-spacing:-.3px;--a:#ffb579;--m:#94ead9;--d:#d8c6df;--l:#ffffff17;--v:#c5abff}\nmain{width:390px;height:844px;background:linear-gradient(#2c1432 20%,#180d20 91%);overflow:hidden;position:relative;isolation:isolate}\n.land{position:absolute;top:-35px;width:390px;height:356px;left:0;z-index:-1}\nheader{height:61px}\nsection{padding:10px 21px 0;height:160px}\nh1,h2,p{margin:0}h1{font-size:23px;letter-spacing:-.9px;line-height:30px}\n.scope{display:inline-flex;font-size:12px;gap:6px;align-items:center;font-weight:540;background:#260e2552;border:1px solid #fff3;border-radius:20px;padding:7px 10px}\n.row,.split,.tabs,.date,.scope,.pills,.legend,.line,.tip{display:flex;align-items:center}\n.split,.line,.date{justify-content:space-between}\n.small,small{font-size:12px;color:var(--d);font-weight:480;line-height:1.45}\nstrong{font-size:39px;font-weight:750;line-height:1.22;letter-spacing:-1.6px}\nstrong span{font-size:24px;letter-spacing:-1px}\n.head{font-weight:530;font-size:13px;margin:17px 0 2px;color:#ffe4e4}\n.sub{font-size:12px;color:#ffe0e4;margin-top:3px;font-weight:530}\n.good{color:var(--m)}.accent{color:var(--a)}\n.content{background:linear-gradient(#341e3b,#22132b 82%,#180d20);border-top:1px solid #ffdcfd33;border-radius:27px 27px 0 0;padding:0 15px;height:623px}\n.tabs{background:#1b102591;border-radius:15px;padding:4px;gap:3px;font-size:13px;font-weight:550;color:var(--d)}\n.tabs div{text-align:center;flex:1;padding:9px 0;border-radius:12px}\n.tabs .active{color:#fff7f9;font-weight:660;background:#734a67;box-shadow:0 2px 6px #0002,inset 0 1px #ffffff18}\n.date{height:52px;font-weight:650;font-size:16px;letter-spacing:-.5px}\n.date b{width:36px;height:34px;border-radius:16px;display:grid;place-items:center}\nsvg.ic{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}\n.date i{font-style:normal;font-weight:450;color:var(--d)}\n.box{padding:15px;border-radius:21px;background:linear-gradient(125deg,#ffffff0f,#f8bfd008);border:1px solid #ffedf41c;margin-top:12px}\nh2{font-size:16px;letter-spacing:-.55px;font-weight:670}\n.chip{display:inline-flex;align-items:center;padding:6px 10px;gap:5px;font-weight:570;background:#ffffff0e;color:#ffe6db;border-radius:12px;font-size:12px}\n.chip svg,.scope svg{width:14px;height:14px}\n.legend{gap:16px;font-size:11.5px;color:var(--d)}\n.dot{background:var(--c);display:inline-block;width:8px;height:8px;margin-right:6px;border-radius:50%}\n.metrics{display:flex;text-align:left;gap:0}\n.metrics>div{flex:1;padding-left:13px;border-left:1px solid #ffffff1a}\n.metrics>div:first-child{padding-left:0;border-left:none}\n.metrics b{display:block;font-size:18px;letter-spacing:-.65px;margin-top:4px}\n.metrics small{font-size:11.5px}\n.tip{margin:14px 0 0;gap:10px;width:302px;font-size:13px;font-weight:510;line-height:1.45;color:#ebddee}\n.tip svg{color:var(--a);flex:none;width:24px;height:24px}\n.line{padding:11px 0;border-top:1px solid var(--l);font-size:13px}\n.line b{font-size:15px}\n.plot{display:block;width:100%;margin-top:6px}\n.grid{display:grid;grid-template-columns:repeat(7,1fr);gap:5px;margin:9px 0 12px}\n.grid span{display:grid;place-items:center;height:32px;border-radius:10px;font-size:13px;background:#ffffff08}\n.grid small,.grid i{text-align:center;line-height:20px;font-style:normal}\n.grid .quiet{color:#ac94b5}\n.grid .h{background:hsl(22 97% var(--light));font-weight:690;color:#33132a}\n.grid .pick{box-shadow:0 0 0 2px #351e35,0 0 0 3px #ffd7ae}\n.scale{display:flex;gap:6px;align-items:center;font-size:11px;color:var(--d)}\n.scale i{background:linear-gradient(90deg,#ca5f53,#ffb378);width:48px;height:7px;border-radius:6px}\n.badge{font-size:12px;font-weight:590;background:#93e5d019;color:var(--m);border-radius:11px;padding:5px 9px}\n.donut{width:146px;height:146px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(var(--a) 0 90.9%,#382139 90.9% 91.6%,var(--m) 91.6% 99.3%,#382139 99.3%)}\n.donut div{display:grid;place-content:center;text-align:center;width:120px;height:120px;border-radius:50%;background:#351f3b}\n.donut b{font-size:23px;letter-spacing:-.8px}\n.slice{width:156px}.slice>div{padding:9px 0}.slice b{display:block;margin:4px 0 0 14px;font-size:18px;letter-spacing:-.6px}\n.bar{height:9px;background:#ffffff0d;overflow:hidden;border-radius:12px;display:flex;gap:3px}\n.bar i{display:block;height:100%;border-radius:9px}\n.cmp{margin-top:17px}.cmp .split{margin-bottom:6px;font-size:13px}.cmp .bar{margin:5px 0;height:7px}\n.cmp small{font-size:11px}\n.week{display:flex;align-items:end;justify-content:space-between;height:143px;margin:12px 0 0}\n.week>div{display:grid;justify-items:center;gap:7px;flex:1;font-size:11.5px;font-weight:590}\n.week i{width:23px;background:linear-gradient(#ffaa78,#c55d7477);border-radius:8px 8px 4px 4px}\n.week .best i{background:linear-gradient(#9bead6,#49a4a0)}\n.days{width:32px;height:32px;display:grid;place-items:center;font-size:13px;border-radius:11px;color:var(--a);font-weight:650;background:#ffbc7614;margin-right:10px}\n.orb{background:url(fajranto-180.png) center/cover;width:34px;height:34px;border-radius:11px}\n.advice{background:linear-gradient(112deg,#71365580,#51326f60);border-color:#ffb2b840}\n.advice p{line-height:1.55;font-size:14px;margin:10px 0 14px}\n.cta{background:var(--a);color:#281426;padding:12px 14px;border-radius:15px;font-weight:660;font-size:14px}\n.v4 .week{height:121px;margin-top:8px}.v4 .line{padding:7px 0}.v4 .box{padding:12px 15px}.v4 .tip{margin-top:8px}.v4 .week i{max-height:91px}\n.head,.sub,.scope{text-shadow:0 1px 5px #1c0b21b0}\n.scope{background:#260e2580}\n.scale i{background:linear-gradient(90deg,hsl(22 97% 56%),hsl(22 97% 76%))}\nbutton{color:inherit;background:none;border:0;padding:0;cursor:pointer;font:inherit;letter-spacing:inherit;-webkit-tap-highlight-color:transparent}\n.tabs{position:relative;gap:0;overflow:hidden}\n.tabs button{position:relative;flex:1;height:35px;font-size:12px}\n.tabs button[aria-pressed=true]{color:white;font-weight:650}\n.tabs i{position:absolute;left:4px;width:calc(25% - 2px);height:35px;border-radius:12px;background:#744961;box-shadow:inset 0 1px #ffffff22,0 1px 5px #0002}\n.date{height:46px;font-size:15px}\n.content{padding:0 15px}\n#rail{display:flex;will-change:transform;margin:0 -15px}\n.page{width:390px;flex-shrink:0;padding:0 15px}\n.box{margin-top:11px;padding:13px 15px}\n.plot{height:115px;margin:6px auto 0;overflow:visible}\n#big{display:block;font-size:39px;line-height:1.21;letter-spacing:-1.6px}\n#plot{width:100%;text-align:left;position:relative;display:block}\n#plot .hint{font-size:11.5px;color:var(--d)}\n#plot .hint.sel{color:var(--m);font-weight:600}\n#plot circle{transition:r .2s}\n#plot .focus{r:7;fill:#9eead6}\n#plot path.reveal{stroke-dasharray:1;stroke-dashoffset:1;animation:draw 1.15s ease-out forwards}\n@keyframes draw{to{stroke-dashoffset:0}}\n#stack{display:flex;flex-direction:column;gap:0}\n#stack .box{overflow:hidden;position:relative}\n#stack button{width:100%;text-align:left}\n#stack .wallet{display:flex;align-items:center;gap:12px}\n.donut{width:62px;height:62px;flex-shrink:0}\n.donut div{width:47px;height:47px;color:var(--a)}\n.donut svg{width:23px;height:23px}\n.info{flex:1}\n.info b{display:block;letter-spacing:-.5px;font-size:18px;margin-top:3px}\n#stack .ic{flex-shrink:0}\n.advice{background:linear-gradient(112deg,#71365580,#51326f60)}\n.advice .row{gap:9px}\n.advice .orb{width:30px;height:30px}\n#stack .advice p{margin:8px 0 0;font-size:13px;line-height:1.42}\n#stack .advice b{font-size:16px}\n#stack .advice .split{gap:8px}\n#stack .advice .good{white-space:nowrap}\n#stack .more{display:grid;grid-template-rows:0fr;transition:grid-template-rows .33s ease;opacity:0}\n#stack .more>div{overflow:hidden}\n#stack .wide .more{grid-template-rows:1fr;opacity:1}\n#stack .wide .ic:last-child{transform:rotate(180deg)}\n#stack .line{padding:10px 0}\n#stack .line:first-child{margin-top:12px}\n#stack .line b{font-size:14px}\n#stack .line small{font-size:12.5px}\n#stack .mini{font-size:12px;margin:5px 0 0;color:var(--d);line-height:1.45}\n.chartcase{display:grid;grid-template-rows:1fr;transition:grid-template-rows .32s ease,opacity .28s}\n.chartcase>div{overflow:hidden}\n#stack.expanded .chartcase{grid-template-rows:0fr;opacity:0}\n#stack.expanded .chartcase button{visibility:hidden}\n.grid{margin:11px 0 14px}\n.grid span{height:34px}\n.grid .h{cursor:pointer}\n#daydata .line{padding-bottom:7px}\n#daydata>div:first-child{margin-top:0}\n.tip{width:350px;color:#dfcfe4;gap:11px;font-size:13px;margin:14px 4px 0}\n.week{height:132px}\n.cmp{margin-top:20px}\n.cmp .split{margin-bottom:8px}\n.cmp .bar{margin:6px 0}\n.cmp .bar i{transform-origin:left}\n.view{position:relative;overflow:hidden;isolation:isolate;background:#240e2b;color:white;min-height:calc(100dvh - 150px);overflow-wrap:anywhere}\n.land{top:-96px;width:100%;height:356px}section{height:160px;padding:10px 20px}\n.scope{max-width:49%;min-width:0}.scope span{overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.scope svg{width:15px;flex-shrink:0;height:15px}\n.content{height:auto;min-height:calc(100dvh - 305px);padding-bottom:34px}.date{height:46px}.date .row,.row{gap:7px}.date .row{font-weight:620}.arr{width:38px;height:40px;font-size:23px}\n[data-op=prefs].arr{font-size:13px;color:var(--d)}\n.tabs i{width:calc(20% - 1.6px)}.tabs button{font-size:12px;min-width:0}.tabs{gap:0}\n#rail{touch-action:pan-y pinch-zoom;align-items:flex-start;user-select:none;display:flex}\n.page{flex:0 0 100%;width:100%;min-width:0}.inactive{height:0;pointer-events:none}\n#stack .wallet.box{display:block}#stack button.wallet{display:flex;align-items:center;gap:12px}#stack .info{min-width:0}.info b{font-size:16px}\n#stack .row{display:flex;align-items:center}#stack .advice p{margin-bottom:0}#stack .actions{display:flex;gap:8px;margin-top:12px}#stack .actions button,.chip{justify-content:center;min-height:36px;width:auto}\n#stack .chip,.chip{padding:9px 11px}.chip{margin:9px 5px 0 0}#stack .chip{margin:0}\n#stack [data-op=metric]{display:flex;align-items:center;font-size:15px;font-weight:650;width:auto;gap:3px}#plot .hint{text-align:right}#stack .box#plot{padding:11px 14px}\n#plot .plot{touch-action:none;-webkit-touch-callout:none;height:118px}\n#big.long{font-size:26px}.date .ic{width:16px}\n.grid button{height:34px;border-radius:10px;background:#ffffff09;font-size:13px}.grid .marked{color:var(--v);background:#ab89ff29}.grid button:disabled{opacity:.22}\n.grid button.h{background:hsl(22 97% var(--light));color:#31132a}.tip{max-width:96%;margin-inline:auto}\n#daydata{border-top:1px solid var(--l);padding:11px 0 1px}#daydata>.split+.split{margin-top:7px}\n.periods{gap:10px;font-size:12px}.previous{color:var(--v);font-weight:600}.week{height:126px}.week>div{min-width:0}\n.desc{line-height:1.45;color:var(--d);font-size:13px;margin:9px 0}.box h2+.line{margin-top:13px}.line{gap:12px}.line b{text-align:right}\n.foot{width:100%;margin-top:12px;padding:14px 8px;border-radius:16px;background:linear-gradient(95deg,#ffbb7a,#ff9981);color:#311527;font-weight:680}\ndialog{background:transparent;padding:12px;border:0;width:min(410px,100%);color:white;max-height:92dvh}dialog::backdrop{background:#100717ad;backdrop-filter:blur(6px)}.sheet{border-radius:24px;padding:18px;background:#321f3a;max-height:80dvh;overflow:auto}\n.sheet label,.choice{display:block;padding:14px 0;border-top:1px solid #ffffff20;width:100%;text-align:left}.sheet input:not([type=checkbox]),.sheet select{border:1px solid #fff3;border-radius:12px;padding:10px;width:100%;font-size:16px;background:#251428;color:white;margin-top:6px;min-width:0}.sheet input[type=checkbox]{accent-color:#ffb579;width:18px;height:18px;vertical-align:middle}\n.light .content{background:#fff5ee;color:#331e36;--d:#664960;--l:#37112222;--m:#137366;--a:#933c15;--v:#6542a1}\n.light .box,.light .chip,.light .tabs{background:#f7e5df;color:#331e36}.light .box{border-color:#e8cdd5}.light .tabs button[aria-pressed=true]{color:white}.light .tip,.light .grid .quiet{color:#684360}.light .grid button,.light .bar{background-color:#54203510}.light .grid .h{background:hsl(22 97% var(--light))}.light .donut div{background:#fff0e7}\n@media(max-width:365px){.tabs button{font-size:10.5px}.date .row{font-size:13px}.page .box{padding:11px}.info b{font-size:14px}#stack button.wallet{gap:7px}.grid button{height:30px}.week i{width:17px}#big{font-size:32px}.donut{width:48px;height:48px}.donut div{width:38px;height:38px}}\n@media(prefers-reduced-motion:reduce){*{transition:none!important;animation:none!important}#plot path.reveal{stroke-dashoffset:0}}\n";
 style.textContent+=UI274.shared;const main=document.createElement('div');main.className='view'+(host.closest('main')?.dataset.cards43==='light'?' light':'');root.append(style,main);
 if(masked){main.innerHTML=box(h(T('Statystyki|Statistics|Статистика'))+tip(T('Pokaż dane ikoną oka.|Use the eye icon to reveal data.|Покажіть дані значком ока.')));return}
 const active=()=>mount.isConnected&&source===state&&!masked&&page3==='stats'&&!host.hidden;
 month665=key;yr26=Number(key.slice(0,4));focus26=Number(key.slice(5))-1;mode665=range.kind==='year'?'year':'month';
 const m=collect(range,profiles),one=range.kind==='month',local=scope665==='active',scope=scope665==='all'?T('Wszystkie prace|All jobs|Усі роботи'):profiles[0].name;
 const f=one?getInsights671(getMonth665(key)):null;
 const line=(a,v)=>split(a,b(v),'line'),txt=t=>'<p class="desc">'+t+'</p>',foot=(a,t)=>btn(a,t,'foot'),hint=T('Brak wpisów|No entries|Немає записів'),limited=T('Kwoty miesięczne nie są dzielone na dni.|Monthly amounts are not split by day.|Місячні суми не розбиваються за днями.');
 const aggregate=m.months.length>1&&m.whole,keys=['pay','n','tips'].filter(s=>s==='n'||(aggregate||s==='pay'&&m.dailyPay||s==='tips'&&m.dailyTips)&&m[s]!=null);
 if(!keys.includes(chart))chart='n';
 const daily=[...m.days].sort(([a],[b])=>a.localeCompare(b)).map(([d,v])=>({d,...v}));
 const label=d=>d.length===7?monthLabel(d):short(d);
 let points=[];
 function plot(){
 let run=0,items=aggregate?m.months:daily;
 const top=Math.max(1,...items.map(a=>run+=a[chart]));run=0;
 const vals=items.map(v=>run+=v[chart]),low=Math.min(0,...vals),y=v=>107-91*(v-low)/(top-low);
 const until=!aggregate&&range.kind!=='range'&&today>=range.a&&today<range.b&&!items.some(v=>v.d>today)?today:range.b;
 const spanDays=daysBetween(range.a,until)-1;
 const ticks=spanDays>=9?[1,2].map(j=>'<text x="'+(12+j*100)+'" y="129" text-anchor="middle">'+short(move(range.a,Math.round(j*spanDays/3)))+'</text>').join(''):'';
 const origin=aggregate?0:Date.parse(range.a),span=aggregate?Math.max(1,items.length-1):Math.max(1,Date.parse(until)-origin);
 points=items.map((v,j)=>({...v,x:12+300*((aggregate?j:Date.parse(v.d))-origin)/span,y:y(vals[j]),sum:vals[j]}));
 const path='M12 '+y(0)+points.map(v=>' H'+v.x+' V'+v.y).join('')+' H312';
 return '<div class="box" id="plot">'+split(btn('metric',(chart==='pay'?T('Zarobki narastająco|Cumulative net|Дохід наростаючим'):metric[chart])+ic('down'),'row'),'<span class="hint">'+(points.length?T('Przytrzymaj punkt|Hold a point|Утримайте точку'):hint)+'</span>')+
 '<svg class="plot" role="slider" tabindex="0" aria-label="'+metric[chart]+'" aria-valuemin="0" aria-valuemax="'+Math.max(0,points.length-1)+'" aria-valuenow="0" viewBox="0 0 324 132" preserveAspectRatio="none"><defs><linearGradient id="wash" x2="0" y2="1"><stop stop-color="#ff9957" stop-opacity=".32"/><stop offset="1" stop-color="#ff9957" stop-opacity="0"/></linearGradient></defs>'+
 [18,47,77,107].map(y=>'<path d="M12 '+y+'H312" stroke="currentColor" opacity=".14" stroke-dasharray="3 5"/>').join('')+
 (points.length?'<path fill="url(#wash)" d="'+path+' L312 108 H12Z"/><path d="'+path+'" stroke="#ffb675" stroke-width="2.4" fill="none" class="reveal" pathLength="1"/>'+points.filter((_,j)=>j%Math.ceil(points.length/40)===0).map(v=>'<circle cx="'+v.x+'" cy="'+v.y+'" r="3.3" fill="#ffb675" stroke="#432035"/>').join(''):'')+
 '<circle id="focus" r="5" fill="#97f6de" opacity="0"/><g fill="currentColor" font-size="11"><text x="12" y="129">'+short(range.a)+'</text>'+ticks+(spanDays?'<text x="312" y="129" text-anchor="end">'+short(until)+'</text>':'')+'</g></svg></div>'
 }
 const due=T('Do rozliczenia|Balance due|До виплати'),amount=T('Z napiwkami|With tips|З чайовими'),received=T('Wypłaty|Payments|Виплати'),advance=T('Zaliczki|Advances|Аванси'),goal=T('Cel netto|Net goal|Ціль нетто');
 const info=(a,v)=>'<div class="info">'+sm(a)+b(v)+'</div>';
 const donut='<div class="donut" style="background:conic-gradient(var(--m) '+(m.total>0?Math.min(100,m.tips*100/m.total):0)+'%,var(--a) 0)"><div>'+ic('case')+'</div></div>';
 const card=(id,head,more,cls='')=>box(btn(id,head,cls)+'<div class="more"><div>'+more+'</div></div>',id+(id==='future'?' advice':''));
 const wallet=card('wallet',donut+info(metric.tips,cash(m.tips))+(m.whole?info(due,cash(m.balance)):info(amount,cash(m.total)))+ic('down'),(m.whole?line(advance,cash(m.advance))+line(received,cash(m.paid))+line(amount,cash(m.total)):'')+line(T('Z napiwkami / h|With tips / h|З чайовими / год'),cash(m.effective)),'wallet');
 const proj=f?.forecast,warning=m.incomplete||f?.review235,goalValue=profiles.length===1&&['month','year'].includes(range.kind)?profiles[0].goals[one?key:key.slice(0,4)]?.pay:0;
 const projected=proj?.net??m.pay,remaining=goalValue&&projected!=null?projected-goalValue:null;
 let planInfo='',planLabel='';
 if(!warning&&proj?.kind==='plan'&&profiles.length===1){
 const p=profiles[0],rows=Payroll.forecastRows171(p.work,p.rows,p.marks,today,now.getHours()*60+now.getMinutes(),p.rate,p.leave).filter(r=>mo(r.day)===key).sort((a,b)=>a.day.localeCompare(b.day));
 if(rows.length){
 planLabel=T('Zmiany z grafiku|Scheduled shifts|Зміни за графіком')+' · '+rows.length;
 planInfo=sm(rows.slice(0,6).map(r=>short(r.day)).join(', ')+(rows.length>6?' …':''));
 }
 const delta=proj.net-m.pay;
 planInfo+=line(T('Wpływ grafiku na netto|Schedule impact on net|Вплив графіка на нетто'),(delta>0?'+':'')+cash(delta))
 }
 const note=warning?T('Sprawdź grafik i kompletność rozliczeń.|Check schedule and payroll data.|Перевірте графік і розрахунки.'):remaining!=null?
 (remaining===0?T('Cel osiągnięty|Goal reached|Ціль досягнуто'):remaining>0?T('Ponad cel|Above target|Понад ціль'):T('Do celu brakuje|Still needed|До цілі бракує'))+' · '+cash(Math.abs(remaining)):
 !m.dailyPay?limited:!daily.length?hint:proj?.kind==='plan'?T('Prognoza według grafiku, bez napiwków.|Schedule forecast without tips.|Прогноз за графіком без чайових.'):proj?.kind==='pace'?T('Szacunek według dotychczasowego tempa.|Based on the current pace.|Оцінка за поточним темпом.'):T('Średnio na dzień pracy|Average per workday|У середньому за день')+' · '+cash(m.total==null?null:Math.round((m.work+m.tips)/daily.length));
 const advice=card('future',split('<div class="row"><i class="orb"></i>'+b(proj?T('Prognoza Lumi|Lumi forecast|Прогноз Lumi'):'Lumi')+'</div>',(proj&&!warning&&proj.net!==m.pay?'<b class="good">'+(proj.estimated?'≈ ':'')+cash(proj.net)+'</b>':'')+ic('down'))+txt(note),
 (goalValue?(local&&one&&active3('goals')?btn('goals',goal+' · '+cash(goalValue)+' ›','foot'):line(goal,cash(goalValue))):'')+(proj?.extraMinutes?line(planLabel||T('Z grafiku|Scheduled|За графіком'),time(proj.extraMinutes)):'')+
 planInfo+(proj?.kind==='pace'?sm(T('Według tempa pracy|Current pace|За темпом роботи')):'')+
 '<div class="actions">'+(local&&one&&!goalValue&&active3('goals')?btn('goals',T('Cele|Goals|Цілі'),'chip'):'')+(local&&one&&active3('math')?btn('math',T('Kalkulator|Calculator|Калькулятор'),'chip'):'')+(local&&one&&proj?.kind==='plan'&&Work30.plannerEnabled()?btn('schedule266',T('Grafik|Schedule|Графік'),'chip'):'')+btn('chat','Lumi ›','chip')+'</div>');
 const overview='<div id="stack"><div class="chartcase"><div>'+plot()+'</div></div>'+(settings.wallet?wallet:'')+(settings.lumi?advice:'')+'</div>';
 function map(){
 if(calendar<key||calendar>mo(range.b))calendar=key;
 const max=Math.max(1,...daily.map(v=>v.n)),len=Number(end(calendar).slice(8)),start=weekday(first(calendar));
 if(!chosen||mo(chosen)!==calendar||chosen<range.a||chosen>range.b)chosen=daily.filter(x=>mo(x.d)===calendar).at(-1)?.d||[range.a,first(calendar)].sort()[1];
 const v=m.days.get(chosen),detail=v?split(b(stamp(chosen)),b(time(v.n)))+split(sm((m.dailyPay?cash(v.pay):'')+(m.dailyTips?' · '+metric.tips+' '+cash(v.tips):'')),m.rankable?b(cash(v.pay+v.tips)):''):split(b(stamp(chosen)),b(m.sick.has(chosen)?'L4':m.leave.has(chosen)?T('Urlop|Leave|Відпустка'):m.off.has(chosen)?T('Wolne|Day off|Вихідний'):hint));
 return box(split(h(T('Mapa godzin|Hours map|Карта годин')),'<div class="scale">0 h<i></i>'+time(max)+'</div>')+(key===mo(range.b)?'':split(btn('calPrev','‹','arr'),b(monthLabel(calendar)),btn('calNext','›','arr')))+
 '<div class="grid">'+dowNames.map(sm).join('')+'<i></i>'.repeat(start)+Array.from({length:len},(_,j)=>{
 const d=calendar+'-'+pad(j+1),v=m.days.get(d),mark=m.sick.has(d)||m.leave.has(d)||m.off.has(d);
 return '<button data-op="day'+d+'" '+(d<range.a||d>range.b?'disabled':'')+' class="'+(v?'h':mark?'marked':'quiet')+(chosen===d?' pick':'')+'" style="--light:'+(48+28*(v?.n||0)/max)+'%" aria-pressed="'+(chosen===d)+'">'+(j+1)+'</button>'
 }).join('')+'</div><div id="daydata">'+detail+'</div>')+tip(!m.dailyPay||!m.dailyTips?limited:T('Dotknij dnia, aby sprawdzić wpis.|Tap a day for details.|Торкніться дня для деталей.'))
 }
 const prev=other||adjacent(range,-1);
 function comparison(){
 if(!valid(prev))return tip(hint);
 let a=range,before=prev;
 if(!other&&range.a<=today&&today<range.b&&range.kind!=='range'&&!daily.some(v=>v.d>today)){
 a={...range,b:today};
 const until=move(prev.a,daysBetween(range.a,today)-1);
 before={...prev,b:until>prev.b?prev.b:until}
 }
 const x=a===range?m:collect(a,profiles),y=collect(before,profiles);
 const period=r=>short(r.a)+(r.a.slice(0,4)!==r.b.slice(0,4)?' '+r.a.slice(0,4):'')+' – '+short(r.b)+' '+r.b.slice(0,4);
 const delta=(key,v,u)=>{
 const peak=Math.max(1,Math.abs(v),Math.abs(u)),diff=v==null||u==null?null:v-u;
 return '<div class="cmp">'+split(h(metric[key]),badge(diff==null?'—':(diff>0?'+':diff<0?'−':'')+unit(key,Math.abs(diff))))+
 bar(100*Math.abs(v)/peak)+bar(100*Math.abs(u)/peak,'v')+split(sm(dot('a')+unit(key,v)),sm(dot('v')+unit(key,u)))+'</div>'
 };
 const text=x.pay!=null&&y.pay!=null&&x.n!==y.n&&(x.pay-y.pay)*(x.n-y.n)<0?
 (x.n<y.n?T('Krótszy czas pracy i wyższe zarobki.|Less time worked and higher pay.|Менше часу та більший дохід.'):T('Więcej godzin i niższe zarobki.|More hours and lower pay.|Більше годин і менший дохід.')):
 x.pay==null||y.pay==null?limited:x.incomplete||y.incomplete?T('Niepełne dane|Incomplete data|Неповні дані'):y.pay>0?metric.pay+' · '+((x.pay-y.pay)*100/y.pay).toFixed(1)+'%':T('Brak dodatniej podstawy do porównania procentowego.|No positive base for a percentage.|Немає бази для відсотків.');
 return box(split(b(dot('a')+period(a)),btn('against',dot('v')+period(before)+' ›','previous'),'periods')+['pay','n','tips'].map(k=>delta(k,x[k],y[k])).join(''))+tip(text)+(other?btn('auto',T('Poprzedni okres|Previous period|Попередній період'),'chip'):'')
 }
 const rateTitle=T('Średnio z napiwkami / h|Average with tips / h|З чайовими / год'),perDay=T('Średnia na dzień|Daily average|Середнє за день');
 function trends(){
 if(!daily.length)return tip(hint);
 const byDay=Array.from({length:7},()=>[]),bands=Array.from({length:24},()=>({n:0,pay:0}));let streak=0,run=0,last;
 for(const v of daily){byDay[weekday(v.d)].push(v);run=last&&move(last,1)===v.d?run+1:1;streak=Math.max(streak,run);last=v.d}
 const avg=arr=>arr.length?Math.round(arr.reduce((s,v)=>s+(m.rankable?v.pay+v.tips:v.n),0)/arr.length):null,vals=byDay.map(avg),peak=Math.max(1,...vals);
 const best=box(split(h(perDay),sm(m.rankable?amount+' · PLN':metric.n))+'<div class="week">'+vals.map((v,j)=>'<div class="'+(v===peak?'best':'')+'">'+(v==null?'–':m.rankable?Math.round(v/100):+(v/60).toFixed(1))+'<i style="height:'+Math.max(2,88*v/peak)+'px"></i>'+sm(dowNames[j])+'</div>').join('')+'</div>');
 const shifts=m.shifts.slice().sort((a,b)=>m.rankable?b.pay+b.tips-a.pay-a.tips:b.n-a.n);
 const rank=(s,t)=>line(t+' · '+short(s.d)+(s.r.only50?'':' '+clock(s.r.a)),m.rankable?cash(s.pay+s.tips):time(s.n));
 if(!shifts.length)return best;
 const ranking=box(h(m.rankable?T('Zmiany z napiwkami|Shifts with tips|Зміни з чайовими'):metric.n)+rank(shifts[0],m.rankable?T('Najwyższa|Highest|Найбільше'):T('Najdłuższa|Longest|Найдовша'))+(shifts.length>1?rank(shifts.at(-1),m.rankable?T('Najniższa|Lowest|Найменше'):T('Najkrótsza|Shortest|Найкоротша')):'')+line(T('Średnio na zmianę|Average per shift|Середнє за зміну'),m.rankable?cash(Math.round(m.total/shifts.length)):time(Math.round(m.n/shifts.length)))+line(rateTitle,cash(m.effective)));
 if(m.rankable)for(const s of shifts)for(const x of s.parts){
 if(x.r.only50||x.r.dst233||x.mode!=='hour'||!x.n||x.ot||x.night)continue;
 for(let j=0;j<24;j++){const v=Math.max(0,Math.min(x.b,60*j+60)-Math.max(x.a,j*60));bands[j].n+=v;bands[j].pay+=v*x.value/x.n}
 }
 const hourly=bands.map((v,j)=>({j,value:v.n?Math.round(v.pay*60/v.n):0})).filter(v=>v.value>0).sort((a,b)=>b.value-a.value);
 const sum=arr=>arr.flat().reduce((s,v)=>s+(m.rankable?v.pay+v.tips:v.n),0),u=v=>m.rankable?cash(v):time(v);
 return best+ranking+box(h(m.rankable?amount:metric.n)+line(T('Poniedziałek – piątek|Monday – Friday|Пн – Пт'),u(sum(byDay.slice(0,5))))+line(T('Weekend|Weekend|Вихідні'),u(sum(byDay.slice(5))))+line(T('Najdłuższa seria dni pracy|Longest streak|Серія робочих днів'),streak))+
 (hourly.length?box(h(T('Stawka według godziny|Rate by hour|Ставка за годиною'))+txt(T('Zwykłe zmiany godzinowe, bez napiwków i dodatków.|Regular hourly shifts, excluding tips and premiums.|Звичайні погодинні зміни без доплат.'))+hourly.map(v=>line(clock(v.j*60)+' – '+clock((v.j+1)*60%1440),cash(v.value)+'/h')).join('')):'')+(!m.dailyPay?tip(limited):'')
 }
 const count=T('Zmiany|Shifts|Зміни'),workdays=T('Dni pracy|Workdays|Робочі дні'),overtime=T('Nadgodziny|Overtime|Понаднормові'),leave=T('Dni urlopu|Leave days|Дні відпустки'),free=T('Oznaczone wolne|Marked days off|Позначені вихідні'),distance=T('Przebieg|Distance|Пробіг'),fuel=T('Koszt paliwa|Fuel cost|Вартість пального'),after=T('Po odjęciu paliwa|After fuel|Після пального');
 const summary=[...(settings.heading==='shifts'?[]:[[count,m.shifts.length]]),...(settings.heading==='days'?[]:[[workdays,daily.length]]),[overtime,time(m.ot)],[free,m.off.size],[leave,m.leave.size],['L4',m.sick.size]];
 const driverRows=d=>[[distance,d.km+' km'],[fuel,cash(d.cost)],[T('Za kursy poza pensją|Trip pay outside salary|Рейси поза зарплатою'),cash(d.earn)],[after,cash(d.net)],['Netto / km',cash(d.km&&d.net!=null?Math.round(d.net/d.km):null)]];
 function reports(){
 return box(h(T('Ewidencja pracy|Work record|Облік роботи'))+summary.map(v=>line(...v)).join(''))+
 m.drivers.map(d=>box(h(T('Kierowca|Driver|Водій')+' · '+esc(d.name))+driverRows(d).map(v=>line(...v)).join('')+txt(T('Bez napiwków. Koszty obejmują tylko wpisane paliwo.|Excludes tips. Only recorded fuel is deducted.|Без чайових. Враховано лише записане пальне.')))).join('')+
 foot('csv',T('Pobierz raport CSV|Download CSV|Завантажити CSV'))+
 (local&&one?foot('report',T('Rozliczenie i PDF|Pay details and PDF|Розрахунок і PDF')):'')+
 btn('prefs',T('Personalizacja|Customize|Налаштування'),'chip')+btn('classic',T('Klasyczne statystyki|Classic statistics|Класична статистика'),'chip')
 }
 function exportCsv(){
 if(!active())return;
 const rows=[[T('Okres|Period|Період'),range.a,range.b],[metric.pay,cash(m.pay)],[metric.tips,cash(m.tips)],[amount,cash(m.total)],[metric.n,time(m.n)],[rateTitle,cash(m.effective)],...(settings.heading==='shifts'?[[count,m.shifts.length]]:settings.heading==='days'?[[workdays,daily.length]]:[]),...summary];
 if(m.whole)rows.push([advance,cash(m.advance)],[received,cash(m.paid)],[due,cash(m.balance)]);
 if(m.estimated||m.incomplete)rows.push([T('Dane szacunkowe lub niepełne|Estimated or incomplete data|Орієнтовні або неповні дані')]);
 for(const d of m.drivers)rows.push([T('Kierowca|Driver|Водій'),d.name],...driverRows(d));
 rows.push([],[T('Data|Date|Дата'),metric.n+' (min)',metric.pay+' (PLN)',metric.tips+' (PLN)']);
 const num=n=>(n/100).toFixed(2).replace('.',appLang312==='en'?'.':',');
 for(const v of daily)rows.push([v.d,v.n,m.dailyPay?num(v.pay):'',m.dailyTips?num(v.tips):'']);
 if(!m.dailyPay||!m.dailyTips)rows.push([limited]);
 const data=rows.map(r=>r.map(v=>'"'+String(v).replace(/^([\s]*[=+@-])/,"'$1").replaceAll('"','""')+'"').join(';')).join('\r\n');
 const link=document.createElement('a');link.download='Fajranto-'+range.a+'_'+range.b+'.csv';link.href=URL.createObjectURL(new Blob(['\uFEFF',data],{type:'text/csv;charset=utf-8'}));document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),30000)
 }
 const headline=m.pay==null?metric.n:T('Netto bez napiwków|Net excluding tips|Нетто без чайових');
 const sub=[m.pay==null?'':time(m.n),settings.heading==='avg'?cash(m.effective)+'/h':settings.heading==='days'?workdays+' · '+daily.length:count+' · '+m.shifts.length].filter(Boolean).join('　·　');
 const amountTop=m.pay==null?time(m.n):cash(m.pay);
 const pages=[overview,'','','',''];
 main.innerHTML=Work30.refresh250.art258()+'<section>'+split('<h1>'+T('Statystyki|Statistics|Статистика')+'</h1>',btn('scope',ic('case')+'<span>'+esc(scope)+'</span>'+ic('down'),'scope'))+
 '<div class="head">'+headline+(m.incomplete?' · '+T('Niepełne|Incomplete|Неповні'):'')+'</div><strong id="big" class="'+(amountTop.length>12?'long':'')+'">'+(m.estimated?'≈ ':'')+amountTop.replace(/ (zł|PLN|зл)$/, ' <span>$1</span>')+'</strong><div class="sub">'+sub+'</div></section><div class="content">'+
 '<div class="date">'+btn('prev','‹','arr')+btn('period',title(range)+ic('down'),'row')+btn('next','›','arr')+btn('prefs','•••','arr')+'</div>'+
 '<div class="tabs"><i></i>'+names.map((n,j)=>'<button data-tab="'+j+'">'+n+'</button>').join('')+'</div><div id="rail">'+pages.map(s=>'<div class="page">'+s+'</div>').join('')+'</div></div><dialog><div class="sheet"></div></dialog>';
 const rail=q('#rail'),stack=q('#stack'),sheet=q('.sheet'),dlg=q('dialog'),reduced=!UI274.motion();
 let pressed276,x=tab,raf,drag,hold,blocked=false;
 const load=i=>{const el=rail.children[i];if(el&&!el.hasChildNodes()&&i>0)el.innerHTML=[null,map,comparison,trends,reports][i]()};
 function display(v){
 x=Math.min(4,Math.max(0,v));load(Math.floor(x));load(Math.ceil(x));rail.style.transform='translate3d('+(-100*x)+'%,0,0)';q('.tabs i').style.transform='translateX('+100*x+'%)';
 if(pressed276!==Math.round(x)){pressed276=Math.round(x);each('[data-tab]',(el,i)=>el.setAttribute('aria-pressed',pressed276===i))}
 }
 function go(i){
 cancelAnimationFrame(raf);const from=x,t=performance.now();tab=Math.max(0,Math.min(4,i));load(tab);
 each('.page',(el,j)=>{el.inert=tab!==j;el.classList.toggle('inactive',el.inert)});
 function frame(now){if(!mount.isConnected)return;const p=reduced||from===tab?1:Math.max(0,Math.min(1,(now-t)/320));display(from+(tab-from)*(1-(1-p)**3));if(p<1)raf=requestAnimationFrame(frame)}
 frame(t)
 }
 function expand(k){
 opened=k;stack.classList.toggle('expanded',!!k);
 each('#stack .more',el=>{const on=el.parentNode.classList.contains(k);el.parentNode.classList.toggle('wide',on);el.inert=!on;el.previousElementSibling.setAttribute('aria-expanded',on)});
 q('.chartcase').inert=!!k
 }
 go(tab);expand(opened);
 const plotEl=q('.plot'),defaultHint=q('.hint').textContent;
 function inspect(px,index){
 if(!points.length)return;
 const r=plotEl.getBoundingClientRect(),at=(px-r.left)*324/r.width;
 const j=index??points.reduce((best,p,i)=>Math.abs(p.x-at)<Math.abs(points[best].x-at)?i:best,0),v=points[j];
 q('.hint').textContent=label(v.d)+' · '+unit(chart,v[chart])+' · Σ '+unit(chart,v.sum);q('.hint').classList.add('sel');
 plotEl.setAttribute('aria-valuenow',j);plotEl.setAttribute('aria-valuetext',q('.hint').textContent);
 const dot=q('#focus');dot.setAttribute('cx',v.x);dot.setAttribute('cy',v.y);dot.setAttribute('opacity','1')
 }
 function clear(){q('.hint').textContent=defaultHint;q('.hint').classList.remove('sel');q('#focus').setAttribute('opacity','0')}
 rail.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0)return;
 blocked=false;clearTimeout(hold);const onPlot=e.target.closest('.plot');drag={id:e.pointerId,x:e.clientX,y:e.clientY,v:x,start:performance.now(),onPlot};
 if(onPlot)hold=setTimeout(()=>{if(drag&&!drag.axis){drag.axis='read';blocked=true;inspect(e.clientX)}},240)
 };
 rail.onpointermove=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 const dx=drag.x-e.clientX,dy=e.clientY-drag.y;
 if(!drag.axis&&Math.max(Math.abs(dx),Math.abs(dy))>6){clearTimeout(hold);drag.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';blocked=true;cancelAnimationFrame(raf);rail.setPointerCapture(e.pointerId)}
 if(drag.axis==='x')display(drag.v+dx/rail.clientWidth);
 if(drag.axis==='read')inspect(e.clientX);
 if(drag.axis==='y'&&opened&&tab===0)stack.style.transform='translateY('+Math.min(50,Math.max(0,dy*.4))+'px)'
 };
 rail.onpointerup=rail.onpointercancel=e=>{
 if(!drag||drag.id!==e.pointerId)return;
 clearTimeout(hold);const d=drag,dx=d.x-e.clientX,up=e.type==='pointerup';drag=null;
 if(d.onPlot&&(!d.axis||d.axis==='read')){if(up)inspect(e.clientX);hold=setTimeout(clear,1750)}
 if(up&&d.axis==='y'&&opened&&tab===0&&e.clientY-d.y>44)expand(null);
 stack.style.transform='';
 if(d.axis==='x')go(up&&(Math.abs(dx)>65||Math.abs(dx)>35&&performance.now()-d.start<220)?Math.round(d.v)+Math.sign(dx):tab)
 };
 main.onkeydown=e=>{
 if(dlg.open)return;
 const d=e.key==='ArrowRight'?1:e.key==='ArrowLeft'?-1:0;
 if(d){e.preventDefault();if(e.target===plotEl)inspect(0,Math.max(0,Math.min(points.length-1,Number(plotEl.getAttribute('aria-valuenow'))+d)));else go(tab+d)}
 if(e.key==='Escape')expand(null)
 };
 function modal(t,html){sheet.innerHTML=split(h(t),btn('close','×','arr'))+html;dlg.showModal()}
 function change(r,compare=false){
 if(!valid(r))return;
 if(compare)other=r;else{range=r;calendar=mo(r.a);chosen='';other=null;opened=null}
 if(dlg.open)dlg.close();draw();window.scrollTo(0,0)
 }
 function period(compare){
 const r=compare&&valid(prev)?prev:range;
 modal(compare?names[2]:T('Okres|Period|Період'),'<form><select name="kind">'+Object.entries(kinds).map(([v,n])=>'<option value="'+v+'" '+(r.kind===v?'selected':'')+'>'+n+'</option>').join('')+'</select><label>'+T('Data początkowa|Start date|Дата початку')+'<input required type="date" name="start" min="1900-01-01" max="2099-12-31" value="'+r.a+'"></label><label>'+T('Do|To|До')+'<input type="date" name="end" min="1900-01-01" max="2099-12-31" value="'+r.b+'"></label><p role="alert"></p><button class="foot">'+T('Zastosuj|Apply|Застосувати')+'</button></form>');
 const form=q('form'),el=form.elements;
 el.kind.onchange=()=>{el.end.parentNode.hidden=el.end.disabled=el.kind.value!=='range'};el.kind.onchange();
 form.onsubmit=e=>{e.preventDefault();const kind=el.kind.value,a=el.start.value,t=kind==='range'?{kind,a,b:el.end.value}:bounds(kind,a);
 if(!valid(t)){q('[role=alert]').textContent=T('Sprawdź daty.|Check dates.|Перевірте дати.');return}
 change(t,compare)}
 }
 const prefs=T('Personalizacja|Customize|Налаштування');
 function configure(){
 modal(prefs,'<form><label>'+T('Pod kwotą|Below the amount|Під сумою')+'<select name="heading">'+[['shifts',count],['days',workdays],['avg',rateTitle]].map(([v,a])=>'<option value="'+v+'" '+(settings.heading===v?'selected':'')+'>'+a+'</option>').join('')+'</select></label>'+['wallet','lumi'].map((k,i)=>'<label><input type="checkbox" name="'+k+'" '+(settings[k]?'checked':'')+'> '+(i?'Lumi':T('Portfel|Wallet|Гаманець'))+'</label>').join('')+sm(T('Ustawienia na tym urządzeniu|Preferences on this device|Налаштування на пристрої'))+'<button class="foot">'+T('Zapisz|Save|Зберегти')+'</button></form>');
 q('form').onsubmit=e=>{e.preventDefault();const o=e.target.elements;settings={wallet:o.wallet.checked,lumi:o.lumi.checked,heading:o.heading.value};try{localStorage.setItem(prefKey(),JSON.stringify(settings))}catch{alert(T('Tylko w tej sesji|Only for this session|Лише на цей сеанс'))}opened=null;dlg.close();draw()}
 }
 main.onclick=e=>{
 if(!active()||busy)return;
 if(e.target===dlg){dlg.close();return}
 const el=e.target.closest('button');if(!el||blocked&&e.detail&&rail.contains(el))return;
 if(el.dataset.tab!=null)return go(+el.dataset.tab);
 const a=el.dataset.op;if(!a)return;
 if(a==='close')dlg.close();
 if(a==='prev'||a==='next')return change(adjacent(range,a==='prev'?-1:1));
 if(a==='period'||a==='against')return period(a==='against');
 if(a==='prefs')return configure();
 if(a==='scope')return modal(T('Miejsce pracy|Workplace|Робота'),profiles665.map((p,j)=>btn('scope:'+ (j||'active'),esc(p.name),'choice')).join('')+(profiles665.length>1?btn('scope:all',T('Wszystkie prace|All jobs|Усі роботи'),'choice'):''));
 if(a.startsWith('scope:')){scope665=a.slice(6);dlg.close();opened=null;chosen='';draw();return}
 if(a==='metric')return modal(T('Wykres narastająco|Cumulative chart|Накопичувальний графік'),keys.map(k=>btn('metric:'+k,metric[k]+(k===chart?' ✓':''),'choice')).join('')+(keys.length<3?txt(limited):''));
 if(a.startsWith('metric:')){chart=a.slice(7);dlg.close();draw();return}
 if(a==='wallet'||a==='future')expand(opened===a?null:a);
 if(a.startsWith('day')||a==='calPrev'||a==='calNext'){
 if(a.startsWith('day'))chosen=a.slice(3);else{const k=shift(calendar,a==='calPrev'?-1:1);if(k<key||k>mo(range.b))return;calendar=k}
 rail.children[1].innerHTML=map();if(!reduced)q('#daydata').animate?.([{opacity:0,transform:'translateY(6px)'},{opacity:1,transform:'none'}],{duration:225})
 }
 if(a==='auto'){other=null;draw()}
 if(a==='classic'){classic=true;mode665='month';draw26();window.scrollTo(0,0)}
 if(a==='chat')Work30.lumi260();
 if(a==='csv')exportCsv();
 if(local&&one&&['goals','math','report','schedule266'].includes(a)){
 if(mo(selected)!==key){selected=first(key);render()}
 if(a==='schedule266')Work30.schedule266();else if(a==='report')Work30.report260();else switch3(a)
 }
 }
}
return {draw,reset,get classic(){return classic}}
})();
