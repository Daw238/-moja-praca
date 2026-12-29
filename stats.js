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
 if(masked)return loc312("•••• zł","•••• PLN","•••• зл");return (n/100).toLocaleString(loc312("pl-PL","en-GB","uk-UA"),{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/^(\d)(\d{3}),/,'$1 $2,')+loc312(" zł"," PLN"," зл");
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
function open26(resume210=false){
 if(resume210!==true||!month665){
 const k=selected.slice(0,7);
 month665=k;yr26=Number(k.slice(0,4));focus26=Number(k.slice(5))-1;day665=selected;
 right26=k;left26=k==='1900-01'?'1900-02':move(k+'-01',-1).slice(0,7);
 mode665='month';scope665='active';
 }
 editTiles665=false;insightsOpen671=false;tiles665=getTiles665();
 $('calendar26').hidden=true;$('stats26').hidden=false;
 $('calendarBtn').setAttribute('aria-pressed','false');$('statsBtn').setAttribute('aria-pressed','true');draw26();
}
function home26(){
 if(typeof closeWrapped160==='function')closeWrapped160();
 $('calendar26').hidden=false;$('stats26').hidden=true;
 $('calendarBtn').setAttribute('aria-pressed','true');$('statsBtn').setAttribute('aria-pressed','false');
 // Drop detached payroll indexes when leaving this tab.
 statsSource665=profiles665=monthCache665=null;insightCache671.clear();insightsOpen671=false;
 ledger26?.clear();if($('stats26').firstChild)$('stats26').replaceChildren();
}
const el665=(tag,text='',cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
function b665(text,fn,cls=''){const b=el665('button',text,cls);b.type='button';b.onclick=fn;return b}
function draw26(){
 if(typeof closeWrapped160==='function')closeWrapped160();
 if($('stats26').hidden)return;
 source665();if(!tiles665)tiles665=getTiles665();
 const root=$('stats26'),seg=el665('div','','seg26'),view=el665('div');view.id='view26';view.dataset.mode665=mode665;
 for(const [k,label] of [['month','Miesiąc|Month|Місяць'],['year','Rok|Year|Рік'],['compare','Porównanie|Compare|Порівняння']]){
  const b=b665(S665(label),()=>{if(k===mode665)return;if(mode665==='year')month665=key26(yr26,focus26);else if(mode665==='compare')month665=right26;if(k==='year'){yr26=Number(month665.slice(0,4));focus26=Number(month665.slice(5))-1}if(k==='compare'){right26=month665;left26=month665==='1900-01'?'1900-02':move(month665+'-01',-1).slice(0,7)}mode665=k;compare26=k==='compare';draw26()});b.id=k==='year'?'annual':k==='compare'?'compare':'monthStats665';b.setAttribute('aria-pressed',String(mode665===k));seg.append(b)
 }
 const scope=el665('select');scope.id='scope665';scope.setAttribute('aria-label',S665('Miejsce pracy|Workplace|Місце роботи'));
 scope.add(new Option(S665('Aktywne miejsce pracy|Current workplace|Поточна робота')+' · '+profiles665[0].name,'active'));
 if(profiles665.length>1){scope.add(new Option(S665('Wszystkie miejsca pracy|All workplaces|Усі місця роботи'),'all'));profiles665.slice(1).forEach((p,i)=>scope.add(new Option(p.name,String(i+1))))}
 scope.value=scope665;scope.onchange=()=>{scope665=scope.value;renderStats665()};root.replaceChildren(seg,scope,view);renderStats665()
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
// Monthly prediction for one workplace. No storage, remote calls or virtual work rows.
// A workday is the start date of a completed shift. Paid breaks and split logs
// follow the actual logged minutes. Delivery tips use the same sum as payroll.
function prediction216(p,z,f,k,today,minute,P){
 if(k!==today.slice(0,7)||z.payrollIncomplete167||z.absence172?.review||f?.projected?.payrollIncomplete167||f?.projected?.absence172?.review)return null;
 const w=p.work,marks=P.forecastMarks174(p.marks,p.leave),logs=w.delivery50?.logs||{};
 const start=move(today,-56),byDay=new Map(),skip=new Set(),occupied=new Set(),tipped=new Set();
 const relevant=d=>d>today&&d.startsWith(k);
 const weekday=d=>date(d).getDay();
 const nextDay=r=>r.b<r.a&&r.b>0?move(r.day,1):null;
 const waiting=new Set((w.scan126?.pending||[]).map(r=>r.day));
 const delivery=d=>logs[d]?.events?.length&&typeof Delivery50!=='undefined'?Delivery50.month({logs:{[d]:logs[d]}},d.slice(0,7)).tip:0;
 const [year,month]=k.split('-').map(Number),end=k+'-'+new Date(year,month,0).getDate(),moveEnd=move(end,1);
 const pending=w.plans.some(r=>r.day.startsWith(k)&&(r.day>today||r.day===today&&(r.b<r.a||r.b>minute)));
 for(const r of p.rows){
  if(r.day<start||r.day>moveEnd)continue;
  const d=r.day,q=nextDay(r);
  if(d>today)occupied.add(d);
  if(q&&q>today)occupied.add(q);
  if(r.tip>0)tipped.add(d);
  if(d>=today)continue;
  if(marks[d]||waiting.has(d)||q&&(marks[q]||q===today&&r.b>minute)){skip.add(d);continue}
  const item=byDay.get(d)||{d,n:0,tip:0,spill:0};
  if(q)item.spill+=r.b;
  item.n+=(r.b-r.a+1440)%1440;item.tip+=r.tip;byDay.set(d,item)
 }
 const schedule=!!(f?.kind==='plan'&&f.slots216?.length);
 const remaining=[],blocked=d=>!!(marks[d]||waiting.has(d)||occupied.has(d)||logs[d]?.events?.length);
 let avoidPace=pending;
 for(let d=move(today,1);d<=end;d=move(d,1)){
  if(blocked(d)){avoidPace=true;continue}
  remaining.push(d)
 }
 // Rejecting every plan because it was confirmed, blocked or marked off
 // must not quietly create replacement shifts from history.
 if(!schedule&&(pending||!remaining.length))return {avoidPace:true};
 const samples=[...byDay.values()].filter(x=>!skip.has(x.d)&&x.n>=60&&x.n<=1440).sort((a,b)=>a.d.localeCompare(b.d));
 const n=samples.length,lo=samples[0]?.d;
 const weekCount=new Set(samples.map(x=>Math.floor((Date.parse(today)-Date.parse(x.d)-86400000)/604800000))).size;
 if(n<6||weekCount<3||samples.at(-1).d<move(today,-14))return {reason:'sample',n,avoidPace};
 const history=Array.from({length:7},()=>({times:[],opportunities:0}));
 for(let d=lo;d<today;d=move(d,1)){
  if(!marks[d]&&!skip.has(d)&&!waiting.has(d))history[weekday(d)].opportunities++
 }
 for(const x of samples){
  x.tip+=delivery(x.d);
  history[weekday(x.d)].times.push(x)
 }
 // Trim one high and one low hourly rate. Never discard all zero-tip shifts.
 const trimmed=a=>{
  const rates=a.map(x=>x.tip/x.n).sort((x,y)=>x-y).slice(1,-1);
  return rates.reduce((s,v)=>s+v,0)/rates.length
 };
 const tipDays=samples.filter(x=>x.tip>0).length,base=trimmed(samples);
 let rate=null,net=null,minutes=0,later=0,source=schedule?'plan':'history';
 const predictTips=(d,n)=>{
  if(tipped.has(d)||logs[d]?.events?.length)return;
  const a=history[weekday(d)].times;
  later+=n*(a.length>=4?trimmed(a):base)
 };
 if(schedule){
  minutes=f.extraMinutes;net=f.net;
  if(!f.net&&!z.net&&!f.slots216.some(r=>r.rate>0))net=null;
  // Tips on an overnight plan belong to its start month, as in parts().
  for(const r of f.slots216)if(r.day.startsWith(k))predictTips(r.day,(r.b-r.a+1440)%1440)
 }else{
  const term=P.term(w,today);
  if(w.terms.some(t=>relevant(t.day))||term?.end167&&term.end167<end||term?.expired167)return {avoidPace:true,reason:'conditions'};
  for(const d of remaining){
   const {times,opportunities}=history[weekday(d)];
   if(times.length<2||opportunities<3)continue;
   // Count non-working weekdays as zero. Ignore overnight examples that
   // would enter a blocked date. Only pay the in-month part of the last night.
   const tomorrowBlocked=blocked(move(d,1));
   let work=0,beyond=0;
   for(const x of times){
    if(x.spill&&tomorrowBlocked)continue;
    work+=x.n;if(d===end)beyond+=x.spill
   }
   minutes+=Math.round((work-beyond)/opportunities);
   predictTips(d,Math.round(work/opportunities))
  }
  if(!minutes)return {reason:'pattern',n,avoidPace};
  if(f?.kind==='fixed')net=f.net;
  else if((!term||term.mode==='hour'&&!term.gross&&!term.ot&&!term.night)&&!z.estimated&&!z.fixed&&!P.config170?.(w,k)?.enabled){
   rate=term?.rate??p.rate;
   if(rate>0)net=z.net+Math.round(rate*minutes/60)
  }
 }
 const tips=tipDays>=2?Math.round(later):null;
 if(tips===null&&(net===null||f?.kind==='fixed'||schedule))return {reason:tipDays===1?'tips':null,n,avoidPace};
 if(![z.net,z.tips,net??0,tips??0,(net??0)+z.tips+(tips??0)].every(Number.isSafeInteger))return null;
 return {model:true,n,lo,source,minutes,rate,net,loggedTips:z.tips,tips,tipDays,avoidPace}
}

function planForecast671(p,z,k,today,minute,P){
 const w=p.work;
 // Same remaining-schedule projection as the calendar and pay calculator.
 const rows=P.forecastRows171(w,p.rows,p.marks,today,minute,p.rate,p.leave).filter(x=>x.day.startsWith(k)||x.b<x.a&&x.b>0&&move(x.day,1).startsWith(k));
 if(!rows.length)return null;
 const projected=P.book(w,p.rows.concat(rows),p.driver,p.leave,p.marks).get(k);
 return projected.minutes>z.minutes?{kind:'plan',slots216:rows,net:projected.net,estimated:projected.estimated,extraMinutes:projected.minutes-z.minutes,projected}:null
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
 const hour=m.n&&m.exists?Math.round((m.workPay120??m.pay)*60/m.n):null;
 let forecast=null,goal=null,prediction=null;
 if(k===today.slice(0,7)){
  const projections=profiles.map(p=>{const z=p.get(k);return {p,z,f:incomplete?null:profileForecast671(p,z,k,today,minute,P)}});
  if(projections.length&&projections.every(x=>x.f)){
   const types=[...new Set(projections.map(x=>x.f.kind))];forecast={kind:types.length===1?types[0]:'mixed',net:projections.reduce((sum,x)=>sum+x.f.net,0),estimated:projections.some(x=>x.f.estimated),extraMinutes:types.includes('pace')?null:projections.reduce((sum,x)=>sum+x.f.extraMinutes,0)}
  }
  // A single workplace may reject extrapolation (days off, occupied dates,
  // changed terms). Never reintroduce a rejected pace in an all-jobs total.
  if(!masked&&forecast&&projections.length>1&&projections.some(({p,z,f})=>f?.kind==='pace'&&prediction216(p,z,f,k,today,minute,P)?.avoidPace))forecast=null;
  if(projections.length===1){const {p,z,f}=projections[0],target=p.goals[k]?.pay;
   if(!incomplete&&!masked)prediction=prediction216(p,z,f,k,today,minute,P);
   if(prediction?.avoidPace&&forecast?.kind==='pace')forecast=null;
   if(target>0){const projected=f?.kind==='plan'?f.projected:z;
    const guide=P.goalGuide652(p.work,k,p.goals[k],z,projected,p.rate,today);
    goal={target,actual:z.net,projected:projected.net,estimated:z.estimated||projected.estimated||incomplete,remaining:Math.max(0,target-z.net),gap:guide.pay.gap,extra:incomplete?null:guide.extra,remainingCalendarMinutes:(new Date(+k.slice(0,4),+k.slice(5),0).getDate()-+today.slice(8))*1440+1440-minute,hasPlan:f?.kind==='plan'}
   }
  }
 }else if(profiles.length===1&&k<today.slice(0,7)){const target=profiles[0].goals[k]?.pay;if(target>0&&m.exists)goal={target,actual:m.pay,projected:m.pay,estimated:m.estimated,remaining:Math.max(0,target-m.pay),gap:Math.max(0,target-m.pay),extra:null,hasPlan:false,past:true}}
 return {comparison,week,hour,forecast,goal,prediction,estimated:m.estimated||incomplete,incomplete,partial:k===today.slice(0,7),scopeCount:profiles.length}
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
function predictionHint216(p,content){
 const hint={
  sample:'Do prognozy potrzeba 6 dni pracy po co najmniej godzinie w 3 z ostatnich 8 tygodni. Ostatni wpis powinien pochodzić z ostatnich 14 dni.|A history forecast needs 6 workdays of at least one hour across 3 of the last 8 weeks, including a record in the last 14 days.|Для прогнозу потрібно 6 робочих днів від години у 3 різних тижнях з останніх 8, зокрема запис за останні 14 днів.',
  pattern:'Brak powtarzalnych dni pracy. Dodaj grafik, aby uściślić prognozę.|No repeating workdays yet. Add a schedule to refine the projection.|Немає повторюваних робочих днів. Додайте графік, щоб уточнити прогноз.',
  conditions:'Zmieniają się warunki pracy. Dodaj plan na pozostałe dni.|Work terms are changing. Schedule the remaining days.|Умови роботи змінюються. Додайте графік на решту днів.',
  tips:'Do oszacowania napiwków potrzeba co najmniej dwóch dni z napiwkami.|At least two tipped days are needed to estimate tips.|Для оцінки чайових потрібно щонайменше два дні з чайовими.'
 };
 if(hint[p.reason])content.append(el665('p',S665(hint[p.reason]),'predictionHint216'))
}
function drawPrediction216(p,content){
 const box=el665('article','','insightTile671 prediction216'),cash=n=>fmt26(n,0);
 const total=p.tips===null?null:p.loggedTips+p.tips,caption=p.net===null?'Napiwki do końca miesiąca|Month-end tips|Чайові до кінця місяця':total===null?'Prognoza netto bez napiwków|Net forecast excluding tips|Прогноз нетто без чайових':'Netto i napiwki na koniec miesiąca|Month-end net pay and tips|Нетто й чайові на кінець місяця';
 box.append(el665('small',S665(caption)),el665('strong','≈ '+cash((p.net??0)+(total??0))));
 const row=(t,v)=>{
  const line=el665('div','','insightDelta671');
  line.append(el665('small',S665(t)),el665('b',v));box.append(line)
 };
 if(total!==null){
  if(p.net!==null)row('Netto bez napiwków|Net excluding tips|Нетто без чайових','≈ '+cash(p.net));
  row('Zapisane napiwki|Logged tips|Записані чайові',cash(p.loggedTips));
  row('Dodatkowe napiwki|Extra tips|Додаткові чайові','≈ '+cash(p.tips))
 }
 row(p.source==='plan'?'Godziny z grafiku|Scheduled hours|Години за графіком':'Przewidywane godziny pracy|Expected extra hours|Очікувані додаткові години',(p.source==='plan'?'':'≈ ')+fmt26(p.minutes,1));
 const info=el665('details'),desc=t=>info.append(el665('p',S665(t)));
 info.append(el665('summary',S665('Jak liczymy? Dni pracy w próbie|How it works · Sample workdays|Як рахуємо? Робочих днів у вибірці')+' · '+p.n));
 if(p.source==='plan'&&p.net!==null)desc('Netto według rozliczenia i pozostałego grafiku. Pomijamy nieznane przyszłe dodatki i prowizje.|Net uses the statement and remaining schedule. Unknown future extras and commissions are excluded.|Нетто за розрахунком і рештою графіка. Майбутні невідомі доплати та комісії не враховано.');
 else if(p.source!=='plan')desc('Bez grafiku szacujemy pracę od jutra dla powtarzalnych dni tygodnia. Pomijamy dni z wpisami i nieobecnościami.|Without a schedule, we estimate recurring weekdays from tomorrow, excluding recorded days and absences.|Без графіка оцінюємо повторювані дні тижня від завтра, крім днів із записами та відсутністю.');
 if(p.net===null)desc('Pokazujemy wyłącznie napiwki. Brak podstaw do oszacowania kwoty netto.|Only tips are shown. There is no reliable net pay estimate.|Показано лише чайові. Немає підстав для оцінки нетто.');
 if(p.rate>0)info.append(el665('p',S665('Stawka netto|Net rate|Ставка нетто')+' · '+cash(p.rate)+'/h'));
 if(total!==null)desc('Napiwki z pracy i dostaw za ostatnie 8 tygodni przeliczamy na godzinę. Uwzględniamy dni bez napiwków i pomijamy dwie skrajne stawki.|We use hourly work and delivery tips over 8 weeks, including zero-tip days and trimming the two extremes.|Рахуємо чайові за годину роботи й доставок за 8 тижнів, включно з днями без чайових. Відкидаємо два крайні значення.');
 if(total!==null)desc('Napiwki za nocną zmianę przypisujemy do dnia jej rozpoczęcia.|Overnight tips are assigned to the start date.|Чайові за нічну зміну відносимо до дати її початку.');
 if(total===null&&p.tipDays)desc('Za mało dni z napiwkami, aby je oszacować.|Too few tipped days for an estimate.|Замало днів із чайовими для оцінки.');
 box.append(info);content.append(box)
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
  if(x.hour!==null)tile('Netto / zapisana godzina|Net per logged hour|Нетто за записану годину',approx(x.hour,x.estimated),S665('Netto bez wypłat za urlop i L4 podzielone przez zapisane godziny.|Net pay excluding holiday and sick pay divided by logged hours.|Нетто без відпускних і лікарняних поділено на записані години.'));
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
   if(x.prediction?.model)drawPrediction216(x.prediction,content);
   else if(x.forecast){const f=x.forecast,text={plan:'Zapisane godziny + pozostałe niekolidujące zmiany; bez nieznanych przyszłych prowizji i dodatków.|Logged hours plus remaining non-overlapping shifts; excludes unknown future commissions and extras.|Записані години + решта змін без перетинів; без майбутніх невідомих комісій і доплат.',fixed:'Zapisane rozliczenie pensji; bez przyszłych nieznanych dodatków.|Recorded salary statement; excludes unknown future extras.|Записаний розрахунок зарплати; без невідомих майбутніх доплат.',pace:'Szacunek przy utrzymaniu dotychczasowego tempa w przeliczeniu na dni kalendarzowe.|Estimate if the current calendar-day pace continues.|Оцінка за збереження поточного темпу за календарними днями.',mixed:'Suma dostępnych prognoz wybranych miejsc pracy; metody mogą się różnić.|Sum of available projections for selected workplaces; methods may differ.|Сума доступних прогнозів вибраних робіт; методи можуть різнитися.'}[f.kind];
    tile('Prognoza netto na koniec miesiąca|Month-end net projection|Прогноз нетто на кінець місяця',approx(f.net,true),S665(text)+(f.extraMinutes>0?' · '+fmt26(f.extraMinutes,1):''))
   }else tile('Prognoza netto na koniec miesiąca|Month-end net projection|Прогноз нетто на кінець місяця','—',S665('Za mało danych lub brak odpowiedniego grafiku. Nie szacujemy nieznanych prowizji ani wynagrodzenia brutto z tempa.|Insufficient data or suitable schedule. Unknown commissions and gross pay are not extrapolated by pace.|Недостатньо даних або відповідного графіка. Невідомі комісії та брутто не екстраполюються за темпом.'));
  }
  if(x.prediction?.reason)predictionHint216(x.prediction,content);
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
