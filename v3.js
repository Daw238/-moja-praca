const presetNames312={Minimalistyczny:loc312("Minimalistyczny","Minimal","Мінімальний"),Standardowy:loc312("Standardowy","Standard","Стандартний"),Rozbudowany:loc312("Rozbudowany","Expanded","Розширений")};
'use strict';
const scenes=[
 [loc312("Fajranto · Zachód słońca","Fajranto · Sunset","Fajranto · Захід сонця"),'#ffad73','#4c1c44','#ff567a','#ffce50','#932459','#410e43','#1b0925'],
 [loc312("Fajranto · Błękitna godzina","Fajranto · Blue hour","Fajranto · Синя година"),'#89ceff','#122856','#687dfd','#c3f6ff','#444fbb','#25296e','#10153b'],
 [loc312("Fajranto · Malinowy świt","Fajranto · Raspberry dawn","Fajranto · Малиновий світанок"),'#ffb3cb','#641e46','#ff4c74','#ffe295','#c94077','#7e1951','#301433'],
 [loc312("Fajranto · Złote szczyty","Fajranto · Golden peaks","Fajranto · Золоті вершини"),'#ffcf69','#582817','#ff8137','#fff8b3','#c55829','#77302d','#301623'],
 [loc312("Fioletowa mgła","Purple mist","Фіолетовий туман"),'#d3acff','#3a205e','#ab79fe','#ffdbff','#7844a5','#4a2877','#201439'],
 [loc312("Lodowiec","Glacier","Льодовик"),'#96eeff','#08355d','#78caec','#f2fdff','#5c9dcc','#155789','#062844'],
 [loc312("Morskie fale","Ocean waves","Морські хвилі"),'#74e6d3','#144056','#42dfcf','#ffecaa','#1c958e','#115461','#072c3f'],
 [loc312("Sosnowa dolina","Pine valley","Соснова долина"),'#bbeb98','#163b37','#c9dd88','#fff6c1','#468673','#1c5c53','#082e2a']
];
function landscape(i){
 const [,accent,sky,low,high,far,mid,near]=scenes[i];
 const wave=i===6;
 const ridges=['M0 104L55 87 121 106 207 73 270 98 352 67 411 92 480 62','M0 97L95 112 176 91 234 109 316 83 389 112 480 78','M0 115L70 104 131 117 208 101 279 119 363 99 434 116 480 100'];
 const layers=[far,mid,near].map((c,k)=>'<path fill="'+c+'" d="'+(wave?'M0 '+(83+k*16)+'q40 -22 80 0t80 0 80 0 80 0 80 0 80 0':ridges[(k+i%2)%2+(k===2?2-(k+i%2)%2:0)])+'V140H0Z"/>').join('');
 const trees=i===7?Array.from({length:38},(_,k)=>'<path fill="'+near+'" transform="translate('+k*13+' 123) scale('+(0.5+(k*13%9)/9)+')" d="M-14 0L-6 -15H-10L0 -39L10 -15H6L14 0Z"/>').join(''):'';
 return '<svg viewBox="0 0 480 140" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="sun" x2="0" y2="1"><stop stop-color="'+high+'"/><stop offset="1" stop-color="'+low+'"/></linearGradient></defs><circle cx="388" cy="73" r="61" fill="url(#sun)"/>'+(i<4?'<path d="M349 41L388 68L428 34" stroke="'+near+'" fill="none" stroke-width="6" stroke-linecap="round"/><circle cx="388" cy="68" r="6" fill="'+near+'"/>':'')+layers+trees+'</svg>';
}
scenes.forEach(([s],i)=>$('art').add(new Option(s)));
for(const id of ['art','font','theme','pattern','radius']){
 const list=$(id),opts=[...list.options];opts.forEach((op,i)=>op.value=i);
 const cmp=new Intl.Collator(loc312("pl","en","uk"),{sensitivity:'base',numeric:true});
 opts.sort((a,b)=>id==='art'&&(a.value==='9'||b.value==='9')?Number(a.value==='9')-Number(b.value==='9'):cmp.compare(a.text,b.text));
 list.replaceChildren(...opts);
}
const sliders={pan:[50,loc312("Lewo i prawo","Left and right","Ліворуч і праворуч")],zoom:[100,loc312("Powiększenie","Zoom","Масштаб")],stretchX:[100,loc312("Szerokość","Width","Ширина")],stretchY:[100,loc312("Wysokość","Height","Висота")]};
$('sizing').innerHTML=Object.entries(sliders).map(([k,[v,t]])=>'<label>'+t+' <output id="'+k+'Out"></output><input type="range" min="'+(v===50?0:100)+'" max="'+(v===50?100:300)+'" id="'+k+'"></label>').join('')+loc312("<button id=\"resetPic\">Przywróć kadr</button>","<button id=\"resetPic\">Reset crop</button>","<button id=\"resetPic\">Скинути кадрування</button>");
$('sample').after($('sizing'));
function resetPicture(l={}){
 $('crop').value=l.crop??50;
 for(const [k,[v]] of Object.entries(sliders))$(k).value=l[k]??v;
}
$('resetPic').onclick=()=>{resetPicture();appearance(look())};
function picture(){return Object.fromEntries(Object.keys(sliders).map(k=>[k,+$(k).value]))}
function paint3(l){
 const b=document.body,i=(l.art||0)-18;
 b.dataset.scene=i>=0?'yes':'no';$('sizing').hidden=l.art!==9;
 if(i>=0){
 const s=scenes[i];b.style.setProperty('--sky',s[2]);b.style.setProperty('--night',s[7]);
 b.style.setProperty('--image','url("data:image/svg+xml,'+encodeURIComponent(landscape(i))+'")');
 }
 if(l.art===9){
 for(const [k,[v]] of Object.entries(sliders))$(k+'Out').textContent=(l[k]??v)+'%';
 b.style.setProperty('--px',(l.pan??50)+'%');b.style.setProperty('--py',(l.crop??50)+'%');
 for(const axis of ['X','Y'])b.style.setProperty('--s'+axis,(l.zoom??100)*(l['stretch'+axis]??100)/10000);
 }
}
const labels={pay:loc312("Wynagrodzenie na rękę","Net pay","Зарплата на руки"),minutes:loc312("Przepracowane godziny","Hours worked","Відпрацьовані години"),count:loc312("Dni pracy","Days worked","Робочі дні"),tips:loc312("Napiwki","Tips","Чайові"),goal:loc312("Cel finansowy","Pay goal","Фінансова ціль"),hours:loc312("Cel godzinowy","Hours goal","Ціль у годинах"),forecast:loc312("Prognoza zarobków","Pay forecast","Прогноз зарплати"),average:loc312("Średnia za dzień pracy","Average per workday","У середньому за робочий день"),payday:loc312("Odliczanie do wypłaty","Payday countdown","Днів до зарплати"),latest:loc312("Ostatnie wpisy","Recent entries","Останні записи"),delta:loc312("Porównanie z poprzednim miesiącem","Previous month comparison","Порівняння з минулим місяцем"),chart:loc312("Wykres zarobków","Earnings chart","Графік заробітку"),stats:loc312("Statystyki","Stats","Статистика"),goals:loc312("Cele","Goals","Цілі"),math:loc312("Kalkulator","Calculator","Калькулятор")};
const order3=['summary','goal','hours','calendar','latest','forecast','average','payday','delta','chart'];
const presets={Minimalistyczny:['pay','minutes'],Standardowy:['pay','minutes','count','tips','goal','latest'],Rozbudowany:Object.keys(labels)};
const defaults3=()=>({on:[...presets.Standardowy,'stats','goals','math'],order:[...order3],day:10,mask:false});
const ui3=()=>state.look.ui||defaults3();
function valid3(l){
 const u=l.ui,g=l.goals;
 const set=(a,allowed)=>Array.isArray(a)&&a.length<=allowed.length&&new Set(a).size===a.length&&a.every(k=>allowed.includes(k));
 return Object.keys(sliders).every(k=>l[k]===undefined||(k==='pan'?integer(l[k],100):integer(l[k],300)&&l[k]>=100))&&
 (u===undefined||(u&&Desk40.valid(u.desk40)&&Payroll.validSmart661(u.smart661)&&set(u.on,Object.keys(labels))&&set(u.order,order3)&&u.order.length===order3.length&&integer(u.day,31)&&u.day&&typeof u.mask==='boolean'&&(u.smart654===undefined||typeof u.smart654==='boolean')&&(u.planner659===undefined||typeof u.planner659==='boolean')))&&
 (g===undefined||(g&&typeof g==='object'&&!Array.isArray(g)&&Object.entries(g).every(([k,v])=>/^((19|20)\d\d)(-(0[1-9]|1[0-2]))?$/.test(k)&&v&&integer(v.pay,999999999)&&integer(v.n,527040)&&(v.tip258===undefined||integer(v.tip258,999999999))&&(v.jars258===undefined||Array.isArray(v.jars258)&&v.jars258.length<=50&&v.jars258.every(a=>a&&typeof a.name==='string'&&a.name.trim()&&a.name.length<=48&&integer(a.target,999999999)&&a.target>0&&integer(a.saved,999999999))))));
}
function saveUI(u,dialog,onSaved,onFailed){save({look:{...state.look,ui:u}},dialog,selected,'',null,null,onSaved,onFailed)}
$('eye').onclick=()=>saveUI({...ui3(),mask:!masked});
let draft;
let tab21=0,timerDraft21;
const tr21=s=>loc312(...s.split('|')),make21=(tag,cls='',text='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=text;return el};
const symbols21={pay:'zł',minutes:'◷',count:'▦',tips:'＋',goal:'◎',hours:'◴',latest:'☷',forecast:'↗',average:'≈',payday:'◫',delta:'⇄',chart:'▥',stats:'▥',goals:'◎',math:'±',showCalendar19:'▦',showLeave19:'☀',timer21:'🚽',driver:'🚚'};
const titles21={...labels,showCalendar19:tr21('Kalendarz|Calendar|Календар'),showLeave19:tr21('Licznik urlopu|Vacation balance|Лічильник відпустки'),timer21:tr21('Posiedzenie|Toilet timer|Засідання'),driver:tr21('Kierowca|Driver|Водій')};
const enabled21=k=>k==='timer21'?timerDraft21:k==='driver'?state.look.driver15?.on:k.startsWith('show')?draft[k]!==false:draft.on.includes(k)&&(!['goal','hours'].includes(k)||draft.on.includes('goals'));
$('personal').onclick=()=>{draft=structuredClone(ui3());timerDraft21=Timer21.visible();tab21=0;buildControls();$('arrange').showModal();$('arrange').scrollTop=0};
function preview21(last){
 const root=$('preview21'),list=make21('div','ribbon21');
 root.replaceChildren();
 const map={pay:'1 280 zł',minutes:'40 h',count:tr21('5 dni|5 days|5 днів'),tips:labels.tips+' 30 zł'};
 const keys=draft.order.flatMap(k=>k==='calendar'?['showCalendar19','driver','showLeave19']:k==='summary'?Object.keys(map):[k]);
 for(const k of [...keys,'timer21','stats','goals','math'].filter(enabled21)){
 const b=make21('span',last===k?'focus21':'',(k==='pay'?'':symbols21[k]+' ')+(map[k]||titles21[k]));
 b.dataset.key=k;list.append(b)
 }
 if(!list.children.length)list.append(make21('span','','＋ '+tr21('Dodaj godziny|Add hours|Додати години')));
 const art=make21('div','scene21'),l=state.look,id=l.fx32?.theme>=0?l.fx32.theme+26:l.art||0;
 if(id!==9)art.innerHTML=id<26?classicArt33(id):scene(id-26);
 root.append(art,make21('small','',tr21('Podgląd · przykładowe dane|Preview · sample data|Приклад екрана')),list);
 const focus=list.querySelector('.focus21');if(focus)list.scrollLeft=focus.offsetLeft-4;
 const current=Object.keys(presets).find(k=>Object.keys(labels).filter(t=>!['stats','math','goals'].includes(t)).every(t=>draft.on.includes(t)===presets[k].includes(t)));
 for(const b of document.querySelectorAll('#preset button'))b.setAttribute('aria-pressed',String(b.value===current))
}
function buildControls(){
 const box=$('controls'),top=make21('div','top21'),mini=make21('div'),tabs=make21('div','tabs21'),area=make21('div','area21');
 mini.id='preview21';top.append(mini,tabs);box.replaceChildren(top,area);
 [tr21('Ekran|Home|Екран'),tr21('Pasek|Bar|Панель'),tr21('Kolejność|Order|Порядок'),tr21('Inne|Other|Інше')].forEach((s,i)=>{
 const b=button33(s,()=>{tab21=i;buildControls()});b.setAttribute('aria-pressed',String(tab21===i));tabs.append(b)
 });
 const group=s=>area.append(make21('h3','',tr21(s)));
 function option(k,hint){
 const row=make21('label','option21'),text=make21('span','',titles21[k]),check=make21('input');
 if(hint)text.append(make21('small','',tr21(hint)));
 check.type='checkbox';check.id=k.startsWith('show')?k:'home_'+k;check.checked=enabled21(k);
 check.onchange=()=>{
 if(k==='timer21')timerDraft21=check.checked;
 else if(k.startsWith('show'))draft[k]=check.checked;
 else draft.on=check.checked?[...draft.on,k]:draft.on.filter(t=>t!==k);
 if(k==='payday'){$('payDay').parentElement.hidden=!check.checked;if(!check.checked&&(!integer(draft.day,31)||!draft.day))$('payDay').value=draft.day=ui3().day}
 preview21(k)
 };
 row.append(make21('i','',symbols21[k]),text,check);area.append(row)
 }
 if(tab21===0){
 const presetsBox=make21('div');presetsBox.id='preset';
 Object.keys(presets).forEach((k,i)=>{
 const b=button33('',()=>{draft.on=[...new Set([...presets[k],...draft.on.filter(t=>['stats','math','goals'].includes(t))])];buildControls()});b.value=k;
 const pic=make21('div','sample21');for(let j=0;j<2+i*2;j++)pic.append(make21('i'));b.append(pic,presetNames312[k]);presetsBox.append(b)
 });
 area.append(presetsBox);
 group('Organizacja dnia|Daily tools|Організація дня');
 option('showCalendar19','Wpisy i dni wolne|Entries and days off|Записи й вихідні');option('showLeave19','Wykorzystane i pozostałe dni|Days taken and left|Використані й доступні дні');
 group('Karta wypłaty|Pay card|Картка виплати');
 for(const k of ['pay','minutes','count','tips'])option(k,k==='tips'?'Osobno od wynagrodzenia|Separate from pay|Окремо від зарплати':'');
 group('Dodatkowe kafelki|Extra cards|Додаткові картки');
 if(enabled21('goals')){option('goal');option('hours')}
 else area.append(make21('small','',tr21('Aby pokazać cele, włącz je w zakładce Pasek.|Enable Goals in Bar to show goal cards.|Увімкніть цілі на вкладці Панель.')));
 for(const k of ['latest','forecast','average','delta','chart','payday'])option(k);
 const label=make21('label','',tr21('Dzień wypłaty|Payday|День виплати')),day=make21('input');day.type='number';day.min=1;day.max=31;day.value=draft.day;day.id='payDay';day.oninput=()=>draft.day=Number(day.value);label.append(day);label.hidden=!enabled21('payday');area.append(label)
 }else if(tab21===1){
 group('Dolny pasek|Bottom bar|Нижня панель');
 option('stats','Porównuj miesiące|Compare months|Порівнюйте місяці');option('goals','Cele finansowe i godzinowe|Pay and hours goals|Цілі доходу й часу');option('math','Oblicz zarobki|Estimate earnings|Обчислюйте заробіток')
 }else if(tab21===2){
 group('Kolejność kafelków|Card order|Порядок карток');
 area.append(make21('small','',tr21('Przeciągnij nazwę lub użyj strzałek. Przygaszone kafelki są wyłączone.|Drag names or use arrows. Dimmed cards are off.|Перетягуйте назви або використовуйте стрілки. Приглушені картки вимкнені.')));
 const list=make21('div');list.id='sort3';area.append(list);sort3()
 }else{
 group('Na tym urządzeniu|On this device|На цьому пристрої');option('timer21','Licznik dla zabawy. Nie zmienia godzin ani wypłaty.|For fun only. No effect on hours or pay.|Для розваги. Не змінює години чи зарплату.');
 area.append(button33(tr21('Przywróć standardowy układ|Restore default layout|Відновити типовий макет'),()=>{draft={...draft,...defaults3(),mask:masked,showCalendar19:true,showLeave19:true};tab21=0;buildControls()},'restoreUI'))
 }
 preview21();box.scrollTop=0
}

function sort3(){
 const box=$('sort3');box.replaceChildren();
 const moveCard=(a,b)=>{if(b<0||b>=draft.order.length||a===b)return;draft.order.splice(b,0,draft.order.splice(a,1)[0]);sort3();preview21()};
 draft.order.forEach((k,i)=>{
 const r=document.createElement('div');r.className='row';r.innerHTML='<span>⠿ '+(labels[k]|| (k==='summary'?loc312("Podsumowanie","Summary","Підсумок"):loc312("Kalendarz","Calendar","Календар")))+loc312("</span><button aria-label=\"W górę\">↑</button><button aria-label=\"W dół\">↓</button>","</span><button aria-label=\"Move up\">↑</button><button aria-label=\"Move down\">↓</button>","</span><button aria-label=\"Вгору\">↑</button><button aria-label=\"Вниз\">↓</button>");
 r.children[1].onclick=()=>moveCard(i,i-1);r.children[2].onclick=()=>moveCard(i,i+1);
 const h=r.firstChild;let startY;
 h.onpointerdown=e=>{startY=e.clientY;h.setPointerCapture(e.pointerId);r.classList.add('drag')};
 h.onpointermove=e=>{if(h.hasPointerCapture(e.pointerId))r.style.transform='translateY('+(e.clientY-startY)+'px)'};
 h.onpointerup=e=>{r.style.transform='';r.classList.remove('drag');moveCard(i,Math.max(0,Math.min(draft.order.length-1,Math.floor((e.clientY-box.getBoundingClientRect().top)/r.offsetHeight))))};
 h.onpointercancel=sort3;
 const active=k==='calendar'?enabled21('showCalendar19')||enabled21('showLeave19')||enabled21('driver'):k==='summary'?['pay','minutes','count','tips'].some(enabled21):enabled21(k);
 r.style.opacity=active?'1':'.55';r.children[1].disabled=!i;r.children[2].disabled=i===draft.order.length-1;
 box.append(r)
 })
}
$('saveUI').onclick=()=>{if(!integer(draft.day,31)||!draft.day){tab21=0;draft.on=[...new Set([...draft.on,'payday'])];buildControls();$('payDay').focus();return alert(loc312("Wybierz dzień od 1 do 31.","Choose a day from 1 to 31.","Виберіть день від 1 до 31."))}saveUI(draft,$('arrange'))};
let page3='calendar',yearly=false;
function switch3(k){
 if(k!=='calendar')returnToday280?.(null);
 window.Calendar660?.reset();page3=k;home26();
 if(k==='stats')open26();
 $('calendar26').hidden=k!=='calendar';window.Work30?.refreshSmart654?.();window.Work30?.refreshPlanner658?.();
 for(const key of ['calendar','stats','goals','math']){
 $(key+'Btn').setAttribute('aria-pressed',String(k===key));
 if(['goals','math'].includes(key))$(key+'3').hidden=k!==key;
 if(key==='math'&&k!=='math')$('math3').replaceChildren();
 }
 if(k==='goals')drawGoals();
 if(k==='math')calculator();
 if(['stats','goals','math'].includes(k))window.Work30?.learnVisit134?.(k);
 window.Hub60?.drawNav();
 window.Work30?.refresh250?.();
 window.scrollTo(0,0)
}
for(const k of ['calendar','stats','goals','math'])$(k+'Btn').onclick=()=>switch3(k);
const active3=k=>ui3().on.includes(k);
const period3=()=>selected.slice(0,7);
const progress3=(title,n,target,unit)=>{
 const pct=target?Math.floor(n/target*100):0;
 return '<div class="row"><b>'+title+'</b><b>'+(target?pct+'%':'')+'</b></div>'+(target?'<progress max="100" value="'+Math.min(100,pct)+'"></progress><div>'+unit(n)+' / '+unit(target)+'</div>':loc312("Ustaw cel w zakładce Cele","Set a goal in Goals","Установіть ціль у розділі «Цілі»"));
};
function dashboard(mins,pay,tips,u=ui3()){
 const active3=k=>u.on.includes(k);
 const key=period3(),goal=state.look.goals?.[key],num=Object.keys(days).length;
 $('eye').setAttribute('aria-label',masked?loc312("Pokaż kwoty","Show amounts","Показати суми"):loc312("Ukryj kwoty","Hide amounts","Приховати суми"));$('slash').style.display=masked?'':'none';window.Privacy179?.refresh();
 for(const k of ['stats','goals','math'])$(k+'Btn').hidden=!active3(k);
 if(page3!=='calendar'&&!active3(page3)&&!window.Hub60?.navHas(page3))switch3('calendar');
 if(page3==='goals')drawGoals();
 else if(masked)$('goals3').replaceChildren();
 if(page3==='math'){
  if(masked||!$('mode3'))calculator();else recalc3()
 }else if(masked)$('math3').replaceChildren();
 const hero=$('hero');
 const cards=$('cards'),cal=$('calendarCard');
 cards.querySelectorAll('.extra3').forEach(el=>el.remove());
 const now=new Date(),today=iso(now),cur=today.slice(0,7);
 const last=(y,m)=>new Date(y,m+1,0).getDate();
 const payday=i=>{const y=now.getFullYear(),m=now.getMonth()+i;return iso(new Date(y,m,Math.min(u.day,last(y,m))))};
 const due=(typeof Payroll!=='undefined'&&typeof Work30!=='undefined'?Payroll.nextPay168(Work30.work(),today,u.day,45)?.due:null)||(payday(0)<today?payday(1):payday(0));
 const map=active3('delta')||active3('chart')?totals26(state.rows):null;
 for(const k of u.order){
 if(k==='summary'){cards.append(hero);continue}
 if(k==='calendar'){cards.append(cal);continue}
 if(!active3(k))continue;
 const s=document.createElement('section');s.className='extra3';s.dataset.key40=k;
 const value=t=>s.innerHTML='<div class="row">'+labels[k]+' <b>'+t+'</b></div>';
 if(k==='goal'||k==='hours'){
 if(!active3('goals')&&!u.desk40)continue;
 if(!goal?.[k==='goal'?'pay':'n']){
 const button=document.createElement('button');button.className='setGoal3';button.textContent=k==='goal'?loc312("◎  Ustaw cel finansowy","◎  Set a pay goal","◎  Установити фінансову ціль"):loc312("◎  Ustaw cel godzinowy","◎  Set an hours goal","◎  Установити ціль у годинах");button.onclick=()=>switch3('goals');s.append(button);cards.append(s);continue
 }
 s.innerHTML=k==='goal'?progress3(labels[k],pay,goal.pay,money):progress3(labels[k],mins,goal.n,duration);
 const hint=Work30.goalHint652(k);if(hint)s.append(make21('p','goalHint652',hint));
 s.onclick=()=>switch3('goals');
 }
 if(k==='payday'){if(key!==cur)continue;value(due===today?loc312("Dzisiaj","Today","Сьогодні"):(offset(due)-offset(today))/1440+loc312(" dni · "," days · "," дн. · ")+due.slice(8)+'.'+due.slice(5,7))}
 if(k==='average')value(num?money(Math.round(pay/num)):'—');
 if(k==='forecast'){
 if(state.look.work30||Driver15.fixedDay(selected)){const pred235=Work30.forecast();value(money(pred235.net));s.append(make21('p','',pred235.review235?tr21('Niepełna prognoza · sprawdź grafik|Incomplete forecast · check schedule|Неповний прогноз · перевірте графік'):tr21('Z wpisów i grafiku|From entries and schedule|За записами й графіком')))}else{
 if(key!==cur)continue;
 const earned=Object.entries(days).filter(([d])=>d<=today).flatMap(([,a])=>a).reduce((sum,p)=>sum+p.pay,0);
 value(money(Math.round(earned/now.getDate()*last(now.getFullYear(),now.getMonth()))));s.innerHTML+=loc312("<p>Na podstawie średniej za dzień kalendarzowy do dziś.</p>","<p>Based on the average per calendar day so far.</p>","<p>На основі середнього заробітку за календарний день до сьогодні.</p>")
 }
 }
 if(k==='latest'){
 const dates=Object.keys(days).sort().reverse().slice(0,3);if(!dates.length)continue;
 s.innerHTML=loc312("<b>Ostatnie wpisy</b>","<b>Recent entries</b>","<b>Останні записи</b>");for(const d of dates){
 const btn=document.createElement('button');btn.className='row';btn.innerHTML='<span>'+Number(d.slice(8))+' '+(dashboard.month276??=new Intl.DateTimeFormat(loc312('pl','en','uk'),{month:'short'})).format(date(d))+' · '+fmt26(days[d].reduce((n,p)=>n+p.n,0),1)+'</span><b>'+Work30.dayValue(d)+'</b>';
 btn.onclick=()=>{Day254.from(btn,()=>{selected=d;render();Work30.pick253()})};s.append(btn)
 }}
 if(k==='delta'){
 const prev=map.get(move(key+'-01',-1).slice(0,7));value(prev?(!masked&&pay>prev.pay?'+':'')+money(pay-prev.pay):loc312("Brak danych","No data","Немає даних"))
 }
 if(k==='chart'){
 let months=Array.from({length:6},(_,i)=>{let d=date(key+'-01');d.setMonth(d.getMonth()+i-5);return [abbreviations26[d.getMonth()],map.get(iso(d).slice(0,7))?.pay||0]});
 const max=Math.max(1,...months.map(a=>a[1]));
 s.innerHTML=loc312("<b>Ostatnie 6 miesięcy</b><div class=\"bars26\">","<b>Last 6 months</b><div class=\"bars26\">","<b>Останні 6 місяців</b><div class=\"bars26\">")+months.map(([name,n])=>'<button disabled><span style="height:'+100*n/max+'%"></span><em>'+name+'</em></button>').join('')+'</div>';
 }
 cards.append(s)
 }
}
function drawGoals(){
 if(window.Work30?.goals258){Work30.goals258();return}
 const k=yearly?selected.slice(0,4):period3(),g=state.look.goals?.[k]||{pay:0,n:0};
 let pay=0,n=0;for(const p of state.rows.flatMap(parts))if(p.d.startsWith(k)){pay+=p.pay;n+=p.n}
 pay=yearly?Array.from({length:12},(_,i)=>Work30.summary(k+'-'+pad(i+1)).net).reduce((a,b)=>a+b,0):Work30.summary(k).net;
 const box=$('goals3');
 box.innerHTML=loc312("<h2>Cele · ","<h2>Goals · ","<h2>Цілі · ")+(yearly?k:monthLabel(k))+'</h2><div class="seg26"><button aria-pressed="'+!yearly+loc312("\">Miesiąc</button><button aria-pressed=\"","\">Month</button><button aria-pressed=\"","\">Місяць</button><button aria-pressed=\"")+yearly+loc312("\">Rok</button></div><section>","\">Year</button></div><section>","\">Рік</button></div><section>")+progress3(loc312("Na rękę bez napiwków","Net pay excluding tips","На руки без чайових"),pay,g.pay,money)+(g.pay?'<p>'+(pay>=g.pay?loc312("Cel osiągnięty!","Goal reached!","Цілі досягнуто!"):loc312("Brakuje ","Remaining ","Залишилося ")+money(g.pay-pay))+'</p>':'')+'</section><section>'+progress3(loc312("Godziny","Hours","Години"),n,g.n,duration)+(g.n?'<p>'+(n>=g.n?loc312("Cel osiągnięty!","Goal reached!","Цілі досягнуто!"):loc312("Brakuje ","Remaining ","Залишилося ")+duration(g.n-n))+'</p>':'')+loc312("</section><section><p>Okres wybierzesz w kalendarzu. Pozostaw pole puste, aby wyłączyć dany cel.</p>","</section><section><p>Choose the period in Calendar. Leave a field blank to turn off that goal.</p>","</section><section><p>Виберіть період у календарі. Залиште поле порожнім, щоб вимкнути ціль.</p>")+(masked?loc312("Odkryj kwoty ikoną oka, aby edytować cele.","Tap the eye to show amounts and edit goals.","Натисніть значок ока, щоб показати суми й редагувати цілі."):loc312("<form><label>Cel na rękę (zł)<input id=\"gpay\" type=\"number\" step=\".01\" min=\"0\" max=\"9999999\" value=\"","<form><label>Net pay goal (PLN)<input id=\"gpay\" type=\"number\" step=\".01\" min=\"0\" max=\"9999999\" value=\"","<form><label>Ціль на руки (зл)<input id=\"gpay\" type=\"number\" step=\".01\" min=\"0\" max=\"9999999\" value=\"")+(g.pay/100||'')+loc312("\"></label><label>Godziny<input id=\"ghours\" type=\"number\" step=\".01\" min=\"0\" max=\"","\"></label><label>Hours<input id=\"ghours\" type=\"number\" step=\".01\" min=\"0\" max=\"","\"></label><label>Години<input id=\"ghours\" type=\"number\" step=\".01\" min=\"0\" max=\"")+(yearly?8784:744)+'" value="'+(Number((g.n/60).toFixed(2))||'')+loc312("\"></label><button class=\"primary\">Zapisz cele</button></form>","\"></label><button class=\"primary\">Save goals</button></form>","\"></label><button class=\"primary\">Зберегти цілі</button></form>"))+'</section>';
 if(!yearly){const card=Work30.goalCard652('goals');if(card){const sections=box.querySelectorAll(':scope > section');sections[0]?.remove();sections[1]?.remove();box.querySelector('.seg26').after(card)}}
 box.querySelectorAll('.seg26 button').forEach((b,i)=>b.onclick=()=>{yearly=!!i;drawGoals()});
 const form=box.querySelector('form');if(form)form.onsubmit=e=>{e.preventDefault();const goals={...state.look.goals,[k]:{...g,pay:Math.round(100*$('gpay').value),n:Math.round(60*$('ghours').value)}};save({look:{...state.look,goals}})}
}
let mode3=0;
function calculator(){
 if(window.Work30?.math259&&!window.Hub60?.safe&&!masked)return Work30.math259();
 const box=$('math3');
 if(masked){
  box.oninput=null;
  const message=document.createElement('p');
  message.textContent=loc312('Odkryj kwoty ikoną oka, aby użyć kalkulatora. Wartości próbne zostały wyczyszczone.','Tap the eye to use the calculator. Temporary values have been cleared.','Натисніть на око, щоб скористатися калькулятором. Тимчасові дані очищено.');
  box.replaceChildren(message);return
 }
 box.innerHTML=loc312("<h2>Kalkulator zarobków</h2><section><select id=\"mode3\" aria-label=\"Tryb kalkulatora\"><option>Ile zarobię?</option><option>Ile muszę pracować?</option><option>Co jeśli zmienię stawkę?</option></select>","<h2>Pay calculator</h2><section><select id=\"mode3\" aria-label=\"Calculator mode\"><option>How much will I earn?</option><option>How long do I need to work?</option><option>What if my rate changes?</option></select>","<h2>Калькулятор зарплати</h2><section><select id=\"mode3\" aria-label=\"Режим калькулятора\"><option>Скільки я зароблю?</option><option>Скільки часу треба працювати?</option><option>Що буде, якщо зміниться ставка?</option></select>")+[loc312("Stawka netto (zł/h)","Net rate (PLN/h)","Ставка на руки (зл/год)"),loc312("Godziny dziennie","Hours per day","Годин на день"),loc312("Dni pracy w miesiącu","Workdays per month","Робочих днів на місяць"),loc312("Premia (zł)","Bonus (PLN)","Премія (зл)"),loc312("Cel (zł)","Goal (PLN)","Ціль (зл)"),loc312("Nowa stawka (zł/h)","New rate (PLN/h)","Нова ставка (зл/год)")].map((t,i)=>'<label>'+t+'<input type="number" min="'+(i===3?0:i===2?1:0.01)+'" step="'+(i===2?1:0.01)+'" max="'+[99999,24,31,999999,999999,99999][i]+'" value="'+[(masked?0:state.rate/100)||35,8,22,0,6000,40][i]+'"></label>').join('')+loc312("</section><section id=\"answer\"></section><p>Symulacja bez napiwków. Nie zmienia zapisanych godzin ani stawek.</p>","</section><section id=\"answer\"></section><p>Estimate excluding tips. Saved hours and rates stay unchanged.</p>","</section><section id=\"answer\"></section><p>Розрахунок без чайових. Збережені години й ставки не зміняться.</p>");
 $('mode3').selectedIndex=mode3;box.oninput=recalc3;recalc3();Work30.math()
}
function recalc3(){
 if(!$('mode3'))return;
 mode3=$('mode3').selectedIndex;
 const inputs=[...$('math3').querySelectorAll('input')];
 inputs.forEach((el,i)=>el.parentElement.hidden=![[0,1,2,3],[0,1,4],[0,1,2,5]][mode3].includes(i));
 const [r,h,d,b,g,f]=inputs.map(el=>Number(el.value)),ans=$('answer');
 if(inputs.some(el=>!el.parentElement.hidden&&(!el.value||!el.validity.valid))){ans.textContent=loc312("Sprawdź wartości w widocznych polach.","Check the values in the visible fields.","Перевірте значення у видимих полях.");return}
 const a=Math.round(r*100*h*d),z=Math.round(f*100*h*d);
 const m=Math.ceil(Math.round(g*100)*60/Math.round(r*100));
 ans.innerHTML=mode3===0?loc312("Na rękę za miesiąc<strong>","Monthly net pay<strong>","На руки за місяць<strong>")+money(a+Math.round(b*100))+loc312("</strong>Za godziny ","</strong>Hourly earnings ","</strong>За години ")+money(a):mode3===1?loc312("Potrzebny czas<strong>","Time needed<strong>","Потрібний час<strong>")+duration(m)+'</strong>'+Math.ceil(Math.round(g*100)*100/(Math.round(r*100)*Math.round(100*h)))+loc312(" dni pracy (ostatni może być krótszy)"," workdays (last day may be shorter)"," роб. дн. (останній може бути коротшим)"):loc312("Różnica miesięczna<strong>","Monthly difference<strong>","Різниця за місяць<strong>")+money(z-a)+loc312("</strong>Miesiąc · ","</strong>Month · ","</strong>Місяць · ")+money(a)+' → '+money(z)+loc312("<p>Rok · ","<p>Year · ","<p>Рік · ")+money(12*a)+' → '+money(12*z)+loc312("</p>Różnica roczna · ","</p>Annual difference · ","</p>Різниця за рік · ")+money((z-a)*12)
}
