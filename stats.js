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
 ['paid','✓','Otrzymane wypłaty|Pay received|Отримані виплати'],['balance','≡','Do rozliczenia|Pay balance|Залишок до сплати'],['overtime','＋','Nadgodziny|Overtime|Понаднормові']
];
const defaultTiles665=['hours','days','tips','hourly'];
function validTiles665(x){return Array.isArray(x)&&x.length>=1&&x.length<=6&&new Set(x).size===x.length&&x.every(k=>statFields665.some(v=>v[0]===k))}
const tileKey665=()=>localName+accountSuffix()+':stats665';
function getTiles665(){try{const x=JSON.parse(localStorage.getItem(tileKey665()));if(validTiles665(x))return x}catch{}return [...defaultTiles665]}
function setTiles665(x){try{localStorage.setItem(tileKey665(),JSON.stringify(x));return true}catch{return false}}
let mode665='month',month665,scope665='active',statsSource665,profiles665,monthCache665,chartMetric665='pay',day665='',editTiles665=false,tiles665,workName665;
function createProfiles665(s,w,activeSummary,makeBook){
 const create=(name,work,rows,driver,summary)=>({name,work,rows,driver,summary,book:null,months:null});
 return [create(w.name,w,s.rows,s.look.driver15,activeSummary),...(w.others||[]).map(o=>create(o.w.name,o.w,o.rows,o.driver15,null))].map(p=>{
  const months=new Set();
  for(const r of p.rows){months.add(r.day.slice(0,7));if(r.b<r.a&&r.b>0)months.add(move(r.day,1).slice(0,7))}
  for(const x of p.work.items||[])months.add(x.month);
  for(const d of Object.keys(p.work.delivery50?.logs||{}))months.add(d.slice(0,7));
  p.recordedMonths=new Set(months);
  for(const t of p.work.terms||[])months.add(t.day.slice(0,7));
  for(const d of Object.keys(p.driver?.salaries||{}))months.add(d);
  p.months=months;p.get=k=>{if(p.summary)return p.summary(k);if(!p.book)p.book=makeBook(p.work,p.rows,p.driver);return p.book.get(k)};return p
 })
}
function scopeProfiles665(profiles,scope){return scope==='all'?profiles:[profiles[scope==='active'?0:Number(scope)]||profiles[0]]}
function monthData665(profiles,k,now){
 const result={pay:0,n:0,tips:0,days:new Set(),paid:0,balance:0,ot:0,estimated:false,exists:false,daily:new Map(),dailyPay:true,dailyTips:true};
 const at=d=>{if(!result.daily.has(d))result.daily.set(d,{pay:0,tips:0,n:0});return result.daily.get(d)};
 for(const p of profiles){
  if(k>now&&!p.recordedMonths.has(k))continue; // do not project configured salaries into unrecorded future months
  const z=p.get(k);if(!(z.net||z.tips||z.minutes||z.items.length||z.pieces.length||z.paid))continue;
  result.exists=true;result.pay+=z.net;result.n+=z.minutes;result.tips+=z.tips;result.paid+=z.paid;result.balance+=z.balance;result.ot+=z.ot;result.estimated||=z.estimated;
  for(const d of z.days)result.days.add(d);
  let pay=0,tips=0;
  for(const x of z.pieces){const a=at(x.d);a.n+=x.n;a.tips+=x.tip;a.pay+=x.value;pay+=x.value;tips+=x.tip}
  // Only present daily net amounts when the payroll total is exactly attributable to recorded shifts.
  if(z.fixed||z.estimated||z.pieces.some(x=>x.gross||!['hour','day'].includes(x.mode))||z.deliveryPay||z.premium||z.commission||z.correct||z.minus||pay!==z.net)result.dailyPay=false;
  if(tips!==z.tips)result.dailyTips=false
 }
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
  statsSource665=state;profiles665=createProfiles665(state,w,k=>Work30.summary(k),(...a)=>Payroll.book(...a));monthCache665=new Map()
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
 const k=selected.slice(0,7);
 month665=k;yr26=Number(k.slice(0,4));focus26=Number(k.slice(5))-1;day665=selected;
 right26=k;left26=k==='1900-01'?'1900-02':move(k+'-01',-1).slice(0,7);
 mode665='month';scope665='active';editTiles665=false;tiles665=getTiles665();
 $('calendar26').hidden=true;$('stats26').hidden=false;
 $('calendarBtn').setAttribute('aria-pressed','false');$('statsBtn').setAttribute('aria-pressed','true');draw26();
}
function home26(){
 $('calendar26').hidden=false;$('stats26').hidden=true;
 $('calendarBtn').setAttribute('aria-pressed','true');$('statsBtn').setAttribute('aria-pressed','false');
 // Drop detached payroll indexes when leaving this tab.
 statsSource665=profiles665=monthCache665=null;
}
const el665=(tag,text='',cls='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
function b665(text,fn,cls=''){const b=el665('button',text,cls);b.type='button';b.onclick=fn;return b}
function draw26(){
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
 const value={hours:()=>fmt26(m.n,1),days:()=>fmt26(m.days.size,2),tips:()=>fmt26(m.tips,3),hourly:()=>m.n?fmt26(Math.round(m.pay*60/m.n),0):'—',daily:()=>m.days.size?fmt26(Math.round(m.pay/m.days.size),0):'—',paid:()=>fmt26(m.paid,0),balance:()=>fmt26(m.balance,0),overtime:()=>fmt26(m.ot,1)};
 return value[k]()
}
function drawMonth665(){
 const view=$('view26'),m=getMonth665(month665);view.replaceChildren();
 const period=el665('div','','row period26'),prev=b665('‹',()=>go(-1)),next=b665('›',()=>go(1));prev.setAttribute('aria-label',S665('Poprzedni miesiąc|Previous month|Попередній місяць'));next.setAttribute('aria-label',S665('Następny miesiąc|Next month|Наступний місяць'));
 prev.disabled=month665==='1900-01';next.disabled=month665==='2099-12';period.append(prev,el665('b',monthLabel(month665)),next);view.append(period);
 function go(n){const [y,i]=month665.split('-').map(Number),x=(y*12+i-1)+n;month665=key26(Math.floor(x/12),x%12);day665='';renderStats665()}
 const hero=el665('section','','sum26 statHero665'),tools=el665('div','','row'),config=b665('⚙',()=>{editTiles665=!editTiles665;drawMonth665()});config.setAttribute('aria-label',S665('Personalizuj statystyki|Customize statistics|Налаштувати статистику'));config.setAttribute('aria-expanded',String(editTiles665));tools.append(el665('small',S665('NA RĘKĘ · BEZ NAPIWKÓW|NET PAY · EXCL. TIPS|НА РУКИ · БЕЗ ЧАЙОВИХ')),config);hero.append(tools,el665('strong',m.exists?fmt26(m.pay,0):'—'));
 hero.append(el665('small',m.exists?m.estimated?S665('Szacunkowe rozliczenie netto|Estimated net pay|Орієнтовний розрахунок нетто'):S665('Rozliczenie wg zapisanych danych|Pay based on recorded data|Розрахунок за записаними даними'):S665('Brak danych w tym miesiącu|No data this month|Немає даних за цей місяць')));
 const grid=el665('div','','statTiles665');for(const k of tiles665){const [,icon,label]=statFields665.find(v=>v[0]===k),tile=el665('article','','statTile665');tile.append(el665('span',icon,'statIcon665'),el665('small',S665(label)),el665('b',m.exists?tileValue665(m,k):'—'));grid.append(tile)}hero.append(grid);view.append(hero);
 if(editTiles665){
  const editor=el665('section','','statEditor665');editor.append(el665('b',S665('Wybierz 1–6 kafelków|Choose 1–6 tiles|Виберіть 1–6 карток')),el665('small',S665('Układ zapisuje się na tym urządzeniu.|Layout is saved on this device.|Розклад зберігається на цьому пристрої.')));
  const options=el665('div','','statTiles665');for(const [k,icon,label] of statFields665){const on=tiles665.includes(k),b=b665((on?'✓ ':'＋ ')+S665(label),()=>{const x=on?tiles665.filter(v=>v!==k):[...tiles665,k];if(!validTiles665(x))return;if(!setTiles665(x))alert(S665('Nie udało się zapisać układu.|Could not save layout.|Не вдалося зберегти розклад.'));tiles665=x;drawMonth665()});b.setAttribute('aria-pressed',String(on));b.disabled=on?tiles665.length===1:tiles665.length===6;options.append(b)}editor.append(options,b665(S665('Gotowe|Done|Готово'),()=>{editTiles665=false;drawMonth665()}));view.append(editor)
 }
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
