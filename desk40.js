'use strict';
const Desk40=(()=>{
const T=tr21,E=make21,B=button33,W=Work30;
const groups=[
 ['Podstawowe|Essentials|Основне','summary cal latest shifts'],
 ['Wynagrodzenie|Pay|Зарплата','gross bonus minus advance ot night sales piece correct paid balance forecast report history tax pdf'],
 ['Organizacja pracy|Work schedule|Організація','plan next leave free sick holiday payday'],
 ['Statystyki i cele|Stats & goals|Статистика та цілі','goal hours average hourly delta chart best'],
 ['Kierowca|Driver|Водій','driver km jobs repair tow rental perkm perhour mileage'],
 ['Osiągnięcia|Achievements|Досягнення','lastBadge nextBadge gift'],
 ['Inne|Other|Інше','timer']
].map(([s,k])=>[T(s),k.split(' ')]);
const ids=groups.flatMap(g=>g[1]),metrics=['pay','minutes','count','tips'],tabs=['stats','goals','math'];
const keys=['shift','bonus','minus','advance','paid','piece','sales','correct','plan','absence','driver','report','history','tax','pdf'];
const native=['summary','cal','leave','driver','latest','goal','hours','average','delta','chart','forecast','payday','timer'];
const names={...labels,...Object.fromEntries(keys.map(k=>[k,W.name(k)]))};
Object.entries({shifts:'Historia zmian|Shift history|Історія змін',summary:'Karta wypłaty|Pay card|Картка виплати',cal:'Kalendarz|Calendar|Календар',leave:'Licznik urlopu|Leave balance|Відпустка',timer:'Posiedzenie|Toilet timer|Засідання',gross:'Brutto (szacunek)|Estimated gross|Брутто (оцінка)',bonus:'Premie i dodatki|Bonuses|Премії',minus:'Potrącenia|Deductions|Утримання',advance:'Zaliczki|Advances|Аванси',paid:'Wpłaty na konto|Payments|Виплати',ot:'Nadgodziny|Overtime|Понаднормові',night:'Godziny nocne|Night hours|Нічні години',sales:'Prowizje|Commissions|Комісії',piece:'Akord|Piecework|Відрядна оплата',balance:'Do wypłaty|Outstanding|До виплати',next:'Najbliższa zmiana|Next shift|Наступна зміна',free:'Wolne|Days off|Вихідні',sick:'L4|Sick leave|Лікарняний',holiday:'Święta|Holidays|Свята',hourly:'Średnia netto / h|Net per hour|Нетто за годину',best:'Najdłuższy dzień|Longest day|Найдовший день',driver:'Panel kierowcy|Driver panel|Панель водія',km:'Kilometry|Distance|Кілометри',jobs:'Zlecenia|Jobs|Замовлення',repair:'Usprawnienia|Repairs|Ремонт',tow:'Holowania|Towing|Буксирування',rental:'Wynajmy|Rentals|Оренда',perkm:'Netto / km|Net / km|Нетто / км',perhour:'Netto / h|Net / h|Нетто / год',mileage:'Historia przebiegów|Mileage log|Історія пробігу',lastBadge:'Ostatnia odznaka|Latest badge|Остання нагорода',nextBadge:'Blisko celu|Next badge|Наступна нагорода',gift:'Motyw do zdobycia|Next theme|Наступна тема'}).forEach(([k,s])=>names[k]=T(s));
const profiles=[
 ['Minimum|Minimal|Мінімальний','shift absence','hour'],
 ['Standardowy|Standard|Стандартний','shift bonus minus advance absence plan report','hour'],
 ['Etat|Employee|Працівник','shift plan absence bonus minus paid report','fixed'],
 ['Kierowca|Driver|Водій','shift driver absence plan paid report','fixed'],
 ['Sprzedaż|Sales|Продажі','shift sales bonus advance paid report','sales'],
 ['Własny|Custom|Власний'],
 ['🍕 Dostawca jedzenia|🍕 Food delivery|🍕 Доставка їжі','shift bonus absence plan report','hour']
];
const driverKeys=groups[4][1],statsKeys=groups[3][1],badgeKeys=groups[5][1],isDriver=k=>driverKeys.includes(k);
const own=(o,k)=>Object.hasOwn(o,k);
const ok=(a,allowed)=>Array.isArray(a)&&a.length<=allowed.length&&new Set(a).size===a.length&&a.every(k=>allowed.includes(k));
function valid(v){return v===undefined||!!(v&&ok(v.order,ids)&&v.order.length===ids.length&&ok(v.on,ids)&&ok(v.fold,[0,1,2,3,4,5,6])&&typeof v.hide==='boolean'&&(v.columns144===undefined||[1,2].includes(v.columns144))&&(v.dense144===undefined||typeof v.dense144==='boolean')&&(v.planner658===undefined||typeof v.planner658==='boolean')&&v.sizes&&Object.entries(v.sizes).every(([k,s])=>ids.includes(k)&&['S','M','L'].includes(s)))}
const set=(a,k,v)=>{if(v&&!a.includes(k))a.push(k);if(!v&&a.includes(k))a.splice(a.indexOf(k),1)};
function initial(u){
 const order=u.order.flatMap(k=>k==='calendar'?['cal','driver','plan','leave']:[k]);
 return {custom:true,planner658:true,on:['driver',...order.filter(k=>k==='summary'?metrics.some(m=>u.on.includes(m)):k==='cal'?u.showCalendar19!==false:k==='leave'?u.showLeave19!==false:k==='plan'?u.planner659!==false:u.on.includes(k))],order:[...new Set([...order,...ids])],sizes:{},fold:[],hide:false}
}
// Add the replacement planner tile once to legacy layouts, keeping explicit new layout choices.
function plannerLayout658(v){
 if(v.planner658===true)return v;
 const copy=structuredClone(v);copy.planner658=true;
 if(!copy.on.includes('plan')){
  copy.on.push('plan');const order=copy.order.filter(k=>k!=='plan'),after=copy.on.includes('cal')?'cal':'summary';
  order.splice(Math.max(0,order.indexOf(after)+1),0,'plan');copy.order=order
 }
 return copy
}
function plannerVisible658(u=ui3()){
 const v=u.desk40;return W.plannerEnabled()&&(v?plannerLayout658(v).on.includes('cal')&&plannerLayout658(v).on.includes('plan'):u.showCalendar19!==false&&u.planner659!==false)
}
const stamp=()=>JSON.stringify([ownerId,state.look.ui,state.look.driver15,state.look.work30,state.rate]);
function start(u){
 const w=structuredClone(W.work());let t=Payroll.term(w,selected)||{...Payroll.defaults,rate:state.rate};
 if(t.expired167){t={...t};delete t.expired167;delete t.end167}
 if(Driver15.fixedDay(selected))t={...t,mode:'fixed',gross:false,rate:Driver15.salary(state.look.driver15,selected)};
 const v=u.desk40?plannerLayout658(u.desk40):initial(u);u.desk40=v;
 const a={u,v,w,rev:stamp(),driver:!!state.look.driver15?.on,timer:Timer21.visible(),profile:5,terms:{...t,day:period3()+'-01'},dirty:false,tab:'home',layout612:5};a.layoutSaved612=layoutSnapshot612(a);return a
}
function preset(a,n){
 a.profile=n;if(n===5)return;
 if(n===6||a.w.delivery50)a.w.delivery50={...Delivery50.defaults(),...a.w.delivery50,on:n===6};
 const q=profiles[n][1],mode=profiles[n][2];
 a.w.hidden=keys.filter(k=>!q.split(' ').includes(k)&&k!=='driver');
 a.driver=n===3||!!state.look.driver15?.on;
 if(!masked&&!a.w.terms.length&&!state.rows.length&&!a.edited&&!Driver15.fixedDay(selected)){a.terms.mode=mode;a.dirty=mode!=='hour'}
}
function sync(a){
 const {u,v}=a;v.planner658=true;u.showCalendar19=v.on.includes('cal');u.showLeave19=v.on.includes('leave');
 for(const k of order3)if(k!=='calendar'&&k!=='summary')set(u.on,k,v.on.includes(k));
 if(!v.on.includes('summary'))u.on=u.on.filter(k=>!metrics.includes(k));
 else if(!metrics.some(k=>u.on.includes(k)))u.on.push('pay');
}
function driverPay(a,l){
 if(!a.dirty||!l.driver15?.on)return;
 const x=a.terms,k=x.day.slice(0,7);
 if(Payroll.salaryAdvanced168(x))return;
 if(Driver15.salary(l.driver15,k)){
 l.driver15={...l.driver15,salaries:{...l.driver15.salaries,[k]:x.mode==='fixed'&&!x.gross?x.rate:0}}
 }else if(x.mode==='fixed'&&!x.gross)l.driver15={...l.driver15,salaries:{...l.driver15.salaries,[k]:x.rate}}
}
function patch(a,l){
 if(stamp()!==a.rev){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen setup.|Дані змінилися. Відкрийте знову.'));return false}
 if(!integer(a.u.day,31)||!a.u.day){alert(T('Wybierz dzień wypłaty od 1 do 31.|Choose payday 1–31.|Оберіть день виплати 1–31.'));return false}
 if(a.w.delivery50&&!Delivery50.valid(a.w.delivery50)){alert(T('Sprawdź stawki dostaw.|Check delivery rates.|Перевірте ставки доставки.'));return false}
 sync(a);
 if(a.dirty){
 const x=a.terms;
 if(!['fixed','sales'].includes(x.mode)){delete x.salaryCycle168;delete x.partial168;delete x.salaryFrom168}
 if(x.salaryFrom168&&!x.salaryFrom168.startsWith(x.day.slice(0,7)))delete x.salaryFrom168;
 if(x.end167&&x.end167<x.day){alert(T('Sprawdź datę końca warunków.|Check the terms end date.|Перевірте дату завершення умов.'));return false}
 if(x.mode==='day'&&!x.dayBasis167)x.dayBasis167=Payroll.term(a.w,x.day)?.mode==='day'?'calendar':'start';x.modern167=true;
 if(!validDate(x.day)||!x.day.endsWith('-01')||!integer(x.rate,x.mode==='hour'?9999999:999999999)||!integer(x.pct,10000)){alert(T('Sprawdź miesiąc i stawkę.|Check month and rate.|Перевірте місяць і ставку.'));return false}
 if((state.look.driver15?.on&&Driver15.salary(state.look.driver15,x.day)||a.w.terms.some(t=>t.day===x.day)||state.rows.some(r=>r.day>=x.day))&&!confirm(T('Zmienić zasady od |Change terms from |Змінити умови з ')+x.day+'?'))return false;
 a.w.terms=a.w.terms.filter(t=>t.day!==x.day).concat(x).sort((a,b)=>a.day.localeCompare(b.day))
 }
 l.ui=a.u;if(a.w.card655||a.w.mood51||a.w.delivery50||l.work30||a.w.terms.length||a.w.hidden.length)l.work30=a.w;return true
}
function values(u=ui3()){
 const z=W.summary(),w=W.work(),m=period3(),now=iso(new Date()),d=state.look.driver15,s=d?.on?Driver15.totals(d,m):{},r={},amt=money;
 r.latest={empty:!z.pieces.length};
 const put=(k,v,sub='',extra='',empty=false)=>r[k]={v,sub,extra,empty};
 put('shifts',new Set(z.pieces.map(p=>p.r.id)).size,duration(z.minutes),monthLabel(m),!z.pieces.length);
 const next=Payroll.pending651(w.plans,state.rows).filter(p=>![2,3].includes(state.look.marks32?.[p.day])&&!(p.b<p.a&&p.b>0&&[2,3].includes(state.look.marks32?.[move(p.day,1)]))&&(p.day>now||p.day===now&&p.a>new Date().getHours()*60+new Date().getMinutes())).sort((a,b)=>a.day.localeCompare(b.day)||a.a-b.a)[0];
 const {plans,minutes:hours}=W.monthPlan();
 put('plan',plans.length,duration(hours),monthLabel(m),false);
 put('next',next?dateLabel(next.day):'—',next?clock(next.a)+' – '+clock(next.b):names.plan,masked?'':next?.note||'',!next);
 for(const [k,i] of [['free',1],['sick',3],['holiday',4]]){
 const days=Object.entries(state.look.marks32||{}).filter(([day,t])=>day.startsWith(m)&&t===i).map(([day])=>+day.slice(8)).sort((a,b)=>a-b);
 put(k,days.length,monthLabel(m),days.join(' · '),!days.length)
 }
 for(const [k,f] of [['bonus','premium'],['minus','minus'],['advance','advance'],['paid','paid'],['correct','correct'],['piece'],['sales']]){
 const items=z.items.filter(x=>x.kind===k),total=g=>items.filter(x=>x.gross===g).reduce((a,x)=>a+x.amount,0);
 const value=f?amt(z[f]):[total(false)?amt(total(false))+' netto':'',total(true)?amt(total(true))+' brutto':''].filter(Boolean).join(' + ')||amt(0);
 put(k,value,names.list+' · '+items.length,masked?'':items.at(-1)?.note||'',!items.length)
 }
 put('ot',duration(z.ot),amt(z.overtimePay),monthLabel(m),!z.ot);put('night',duration(z.night),amt(z.nightPay),monthLabel(m),!z.night);
 const t=Payroll.term(w,m+'-31')||Payroll.defaults;
 const taxable=z.base+z.premium+z.commission+z.extra;
 const gross=z.gross40??(taxable>0?Payroll.inverse(taxable,t,z.prior).gross:0);
 put('gross','≈ '+amt(gross),T('Przed korektami i potrąceniami|Before adjustments and deductions|До коригувань і відрахувань'),monthLabel(m),!gross);
 put('balance',amt(z.balance),names.paid+' · '+amt(z.paid),names.advance+' · '+amt(z.advance),!z.balance);
 for(const k of ['report','history','tax','pdf'])put(k,k==='tax'?'⇄':k==='pdf'?'PDF':amt(z.net),monthLabel(m),w.name);
 const longest=Object.entries(days).map(([d,list])=>[d,list.reduce((a,p)=>a+p.n,0)]).sort((a,b)=>b[1]-a[1])[0];
 put('best',longest?duration(longest[1]):'—',longest?dateLabel(longest[0]):'',monthLabel(m),!longest);
 for(const k of ['hourly','perhour','perkm']){
 const n=k==='perkm'?s.km:z.minutes/60;
 put(k,n?amt(Math.round(z.net/n)):'—',k==='perkm'?(n||0)+' km':duration(z.minutes),amt(z.net),!n)
 }
 for(const k of ['km','jobs','repair','tow','rental','mileage'])put(k,k==='km'?s.km+' km':k==='mileage'?s.count:s[k],monthLabel(m),s.km+' km · '+s.jobs+' '+names.jobs,!s[k==='mileage'?'count':k]);
 if(u.desk40?.on.some(k=>badgeKeys.includes(k))){
 const b=B01.progress40();put('lastBadge',masked?'•••':b.last||'—',b.date||'','',!b.last);
 put('nextBadge',masked?'•••':b.next||'✓',b.pct+'%');put('gift',b.gift||'✓',b.percent+'%',b.n+' / 13')
 }
 return r
}
const symbol=k=>({summary:'◷',cal:'▦',driver:'↗',minutes:'◷',bonus:'＋',minus:'−',advance:'↙',plan:'▤',next:'◴',goal:'◎',hours:'◎',gift:'◇',lastBadge:'★',nextBadge:'☆',km:'↔',jobs:'№',sales:'%',ot:'◴',night:'☾',paid:'✓',balance:'=',free:'☀',holiday:'✳',sick:'✚',best:'↑',latest:'☷',timer:'◷',chart:'▥',leave:'☼'}[k]||'•');
const group=k=>k==='plan'?0:groups.findIndex(([,ks])=>ks.includes(k));
const size=(v,k)=>v.sizes[k]||(['cal','driver','summary','chart','latest','plan'].includes(k)?'L':native.includes(k)?'M':'S');
function hold(node,k){node.dataset.tile40=k}
function jump(k){
 if(badgeKeys.includes(k))return B01.openAlbum();
 if(isDriver(k))return Driver15.history();
 
 W.card40(k)
}
function paintPlanner659(u=ui3()){
 const cal=$('calendarCard'),visible=!cal.hidden&&plannerVisible658(u);
 W.paintPlanner660(visible,cal.hidden)
}
function paint(u=ui3()){
 const v=u.desk40?plannerLayout658(u.desk40):null,root=$('cards'),car=$('driverCard');
 const reused69=new Map();
 for(const n of root.querySelectorAll('.dynamic40')){
  if(n.classList.contains('tile40')&&n.dataset.tile40)reused69.set(n.dataset.tile40,n);else n.remove()
 }
 root.classList.toggle('grid40',!!v);root.dataset.columns144=String(v?.columns144||2);root.dataset.dense144=String(!!v?.dense144);
 for(const [k,id] of [['summary','hero'],['cal','calendarCard'],['leave','leave19'],['driver','driverCard']]){
 const node=$(id);hold(node,k);node.removeAttribute('data-size40')
 }
 if(!v){for(const n of reused69.values())n.remove();paintPlanner659(u);return}
 const data=values(u),map={summary:$('hero'),cal:$('calendarCard'),driver:car,leave:$('leave19')};
 for(const n of root.querySelectorAll('.extra3'))map[n.dataset.key40]=n;
 if(v.on.includes('latest')&&!map.latest&&!v.hide){
 const empty=E('section','dynamic40 extra3');empty.dataset.key40='latest';
 empty.append(E('b','',names.latest),E('p','',T('Brak wpisów w tym miesiącu.|No entries this month.|Цього місяця немає записів.')));
 map.latest=empty
 }
 let order=v.order.filter(k=>k!=='timer'&&k!=='plan'&&v.on.includes(k)&&(!isDriver(k)||state.look.driver15?.on)&&!(v.hide&&data[k]?.empty));
 
 sortOrder(order,v);
 for(const [k,node] of Object.entries(map))if(!order.includes(k))node.hidden=true;
 const seen=new Set(),counts=groups.map((_,i)=>order.filter(k=>group(k)===i&&(map[k]||data[k])).length);
 for(const k of order){
 const g=group(k),s=size(v,k),val=data[k];let node=map[k];
 if(!node&&!val)continue;
 if(node&&['chart','average','delta','forecast'].includes(k))node.onclick=()=>jump('report');
 if(!seen.has(g)&&(counts[g]>=3||v.fold.includes(g))&&g!==0){
 const folded=v.fold.includes(g),b=B(groups[g][0]+'  ·  '+counts[g]+(folded?'  ＋':'  −'),()=>{const copy=structuredClone(u);copy.desk40=plannerLayout658(copy.desk40);set(copy.desk40.fold,g,!folded);saveUI(copy)});
 b.className='dynamic40 fold40';b.setAttribute('aria-expanded',!folded);root.append(b);seen.add(g)
 }
 if(v.fold.includes(g)&&g!==0){if(node)node.hidden=true;continue}
 if(node&&k==='latest'&&s==='M')Array.from(node.querySelectorAll('button')).slice(1).forEach(b=>b.hidden=true);
 if(!node){
 const signature=JSON.stringify([s,val]);
 const prev=reused69.get(k);
 if(prev?.dataset.signature69===signature){node=prev;reused69.delete(k)}
 else{
 node=B('',()=>jump(k));node.dataset.signature69=signature;node.className='dynamic40 tile40';
 node.append(E('span','label40',symbol(k)+'  '+names[k]),E('strong','',String(val.v)));
 if(s!=='S'&&val.sub)node.append(E('small','',val.sub));
 if(s==='L'&&val.extra)node.append(E('small','',val.extra));
 if(s==='L'&&badgeKeys.includes(k)&&val.sub.endsWith('%')){const p=E('progress');p.max=100;p.value=parseInt(val.sub);node.append(p)}
 }
 }
 node.hidden=false;node.dataset.size40=s;node.dataset.tile40=k;root.append(node);hold(node,k)
 }
 for(const n of reused69.values())n.remove();paintPlanner659(u)
}
function check(parent,title,on,change,id){
 const l=E('label','check40'),x=E('input');x.type='checkbox';x.checked=on;x.onchange=()=>change(x.checked);if(id)x.id=id;
 l.append(E('span','',title),x);parent.append(l);return x
}
function sortOrder(order,v){
 if(!v.custom){const rank=[...new Set(order.map(group))];order.sort((a,b)=>rank.indexOf(group(a))-rank.indexOf(group(b)))}
 // Keep the default grouping only for non-custom layouts. Explicit user order wins.
 if(!v.custom&&order.includes('driver')&&order.includes('cal')){order.splice(order.indexOf('driver'),1);order.splice(order.indexOf('cal')+1,0,'driver')}
 return order
}
const extra62=['food','mood','timer'];
Object.assign(names,{food:Delivery50.title,mood:Mood51.title});
function arrange62(base,v={},add=[]){
 const order=[...base],saved=Array.isArray(v.flow62)?v.flow62:[],pos=v.extra60||{};
 const sorted=add.filter(k=>extra62.includes(k));
 function priority(k){
 if(saved.includes(k))return saved.indexOf(k);
 if(Number.isInteger(pos[k]))return pos[k];
 if(k==='food'){let i=Math.max(0,base.indexOf('cal')>=0?base.indexOf('cal')+1:base.indexOf('summary')+1);while(['driver','plan'].includes(base[i]))i++;return i}
 return 10000+extra62.indexOf(k)
 }
 sorted.sort((a,b)=>priority(a)-priority(b));
 for(const k of sorted){
 let i=priority(k);
 if(saved.includes(k)){
 const following=saved.slice(i+1).find(x=>order.includes(x));
 i=following?order.indexOf(following):order.length
 }
 if(!v.custom&&order[i]==='driver'&&order[i-1]==='cal')i++;
 order.splice(i,0,k)
 }
 return order
}
function shown(a,previewOnly=false){
 const v=a.v,info=previewOnly&&v.hide?values():{};
 const base=sortOrder(v.order.filter(k=>k!=='timer'&&k!=='plan'&&v.on.includes(k)&&(!isDriver(k)||a.driver)&&(!previewOnly||(!(group(k)>0&&v.fold.includes(group(k)))&&!info[k]?.empty))),v);
 return arrange62(base,v,[a.w.delivery50?.on&&'food',a.w.mood51?.on&&'mood',a.timer&&'timer'].filter(Boolean))
}
function summary(a,parent){
 parent.replaceChildren();parent.dataset.sample=T('Podgląd · przykład|Preview · example|Приклад');
 for(const k of shown(a,true)){
 const chip=E('span','',symbol(k)+' '+names[k]);
 if(k==='summary'){const model=W.payModel655(a.u,a.w);chip.append(E('small','',[model.c.pay?model.amount:'',...model.metric.map(x=>x.value)].filter(Boolean).join('   ·   ')))}chip.dataset.s=extra62.includes(k)?'M':size(a.v,k);parent.append(chip)
 }


 if(!parent.children.length)parent.textContent=T('Wybierz kafelki|Pick cards|Виберіть картки')
}
function presets40(a,box,update,apply=preset){
 const list=E('div','profiles40');
 profiles.forEach(([s,v],i)=>{
 const b=B('',()=>{apply(a,i);update()},'profile40_'+i);
 b.append(E('b','',T(s)),E('small','',i===6?T('Wyjazdy · zamówienia · napiwki|Trips · orders · tips|Виїзди · замовлення · чайові'):v?v.split(' ').slice(1,4).map(k=>W.name(k)).join(' · '):T('Wybierz samodzielnie|Choose yourself|Виберіть самі')));
 b.setAttribute('aria-pressed',a.profile===i);list.append(b)
 });box.append(list)
}
// Home-only layout presets; do not modify pay terms, records, navigation, or visual theme.
const layouts612=[
 ['Minimalistyczny|Minimal|Мінімальний','summary cal','pay minutes',''],
 ['Standardowy|Standard|Стандартний','summary goal cal plan latest','pay minutes count tips',''],
 ['Rozbudowany|Extended|Розширений','summary goal cal plan leave hours chart latest','pay minutes count tips',''],
 ['Kierowca|Driver|Водій','summary cal driver plan km jobs perkm perhour leave','pay minutes count tips','driver'],
 ['Kurier gastronomiczny|Food delivery|Доставка їжі','summary cal plan latest','pay minutes count tips','food'],
 ['Własny|Custom|Власний','','','custom']
];
const layoutKey612=()=>localName+accountSuffix()+':previousLayout612';
const layoutSnapshot612=a=>({v:structuredClone(a.v),on:[...a.u.on]});
function restoreLayout612(a,x){
 if(!x?.v||!valid(x.v)||!ok(x.on,Object.keys(labels)))return false;
 for(const k of Object.keys(a.v))delete a.v[k];Object.assign(a.v,structuredClone(x.v));a.u.on=[...x.on.filter(k=>!tabs.includes(k)),...a.u.on.filter(k=>tabs.includes(k))];
 sync(a);return true
}
function layoutPreset612(a,i){
 const [name,show,met,kind]=layouts612[i];if(kind==='custom'){a.layout612=i;return}
 a.layoutInitial612??=layoutSnapshot612(a);
 a.layout612=i;const v=a.v;v.on=show.split(' ');v.custom=true;v.order=[...new Set([...v.on,...ids])];v.sizes={};v.fold=[];v.hide=false;delete v.extra60;delete v.flow62;
 a.u.on=a.u.on.filter(k=>!metrics.includes(k)).concat(met.split(' '));
 sync(a)
}
function rememberLayout612(a){if(!a.layoutInitial612)return;try{localStorage.setItem(layoutKey612(),JSON.stringify(a.layoutSaved612||a.layoutInitial612))}catch{}}
function layoutsUI612(a,box,update){
 const grid=E('div','layoutGrid612');box.append(E('h3','',T('Gotowe układy ekranu|Ready-made home layouts|Готові макети екрана')),E('p','hint40',T('Zmieniasz widoczność i kolejność. Dane, stawki, wygląd i dolny pasek pozostają bez zmian. Zatwierdź dopiero po podglądzie.|Change visibility and order only. Data, rates, style and navigation stay intact. Confirm after preview.|Змінюються лише видимість і порядок. Дані, ставки, вигляд і навігація залишаються. Підтвердьте після перегляду.')),grid);
 for(const [i,[name,show,met,kind]] of layouts612.entries()){
  const b=B('',()=>{layoutPreset612(a,i);update()},'layout612_'+i);b.className='layoutChoice612';b.setAttribute('aria-pressed',a.layout612===i);
  const mock=E('div','layoutMock612');mock.append(E('small','','Fajranto'));
  const keys=kind==='custom'?shown(a,true):show.split(' ').filter(k=>k!=='plan');
  for(const k of keys.slice(0,5)){const r=E('span','layoutMini612',names[k]||k);if(k==='summary')r.append(E('strong','',masked?'••••':'1 280'));else if(k==='cal'){const cal=E('span','layoutDays612');for(let day=1;day<=7;day++)cal.append(E('i','',String(day)));r.append(cal)}mock.append(r)}
  if(kind==='food'&&a.w.delivery50?.on)mock.append(E('span','layoutMini612',T('Wyjazdy · dostarczenia|Trips · deliveries|Виїзди · доставки')));
  b.append(mock,E('b','',T(name)));grid.append(b)
 }
 const note=E('p','hint40',T('Dostawy, tryb kierowcy, Posiedzenie i nastrój zachowują swoje ustawienia. Włącz potrzebne moduły osobno.|Delivery, driver mode, break timer and mood keep their settings. Enable modules separately.|Доставка, режим водія, таймер і настрій зберігають налаштування. Вмикайте їх окремо.'));
 box.append(note);
 if(a.layout612===4&&!a.w.delivery50?.on)box.append(E('p','hint40',T('Włącz Dowozy w kafelkach lub wybierz profil dostawcy.|Enable food delivery in Cards or choose the delivery profile.|Увімкніть доставку в картках або виберіть профіль кур’єра.')));
 if(a.layout612===3&&!a.driver)box.append(E('p','hint40',T('Panel kierowcy jest teraz wyłączony. Włącz go osobno w ustawieniach pracy, aby pokazać kafelki kierowcy.|Driver mode is currently disabled. Enable it separately in work settings to show driver cards.|Режим водія вимкнено. Увімкніть його окремо, щоб показати картки водія.')));
 if(a.layoutInitial612)box.append(B(T('Cofnij wybór układu|Undo layout choice|Скасувати вибір макета'),()=>{const x=a.layoutInitial612;if(restoreLayout612(a,x)){delete a.layoutInitial612;delete a.layout612;update()}}));
 let previous;try{previous=JSON.parse(localStorage.getItem(layoutKey612())||'null')}catch{}
 if(previous?.v&&valid(previous.v))box.append(B(T('Przywróć poprzednio zapisany układ|Restore previous saved layout|Відновити попередній збережений макет'),()=>{const before=layoutSnapshot612(a);if(restoreLayout612(a,previous)){a.layoutInitial612??=before;delete a.layout612;update()}}))
}
function section(box,s,open=false){
 const e=E('details','group40');e.open=open;e.append(E('summary','',s));box.append(e);return e
}
function quick(a,box,update){
 box.append(E('p','hint40',T('Wybierz skróty pod przyciskiem Fajrant! Godziny są zawsze dostępne.|Choose Fajrant! shortcuts. Hours always stay available.|Виберіть дії Fajrant! Години завжди доступні.')));
 const categories=[[groups[2][0],['plan','absence','driver']],[groups[1][0],['bonus','minus','advance','paid','piece','sales','correct']],[groups[3][0],['report','history','tax','pdf']]];
 const visible=k=>k!=='driver'||a.driver;
 const allowed=categories.flatMap(x=>x[1]).filter(visible);
 // Keep onboarding's existing workflow. In the actual editor, show recommendations without changing any checkbox.
 const suggested=box.closest('#desk40')?W.featureContext178(a.w,selected,a.driver).quick.filter(k=>allowed.includes(k)):[];
 function choices(title,ks,open=true){
  if(!ks.length)return;const row=section(box,title,open);
  for(const k of ks)check(row,W.name(k),!a.w.hidden.includes(k),v=>{set(a.w.hidden,k,!v);update()},'fast40_'+k)
 }
 if(suggested.length){
  choices(T('Polecane dla tej pracy|Recommended for this job|Рекомендовані для цієї роботи'),suggested);
  box.append(E('p','hint40',T('Pozostałe skróty nadal możesz włączyć poniżej. Polecenia nie zmieniają zapisanych ustawień.|You can still enable other shortcuts below. Recommendations do not change saved preferences.|Інші ярлики можна ввімкнути нижче. Рекомендації не змінюють збережені налаштування.')))
 }
 for(const [title,ks] of categories)choices(title,ks.filter(k=>visible(k)&&!suggested.includes(k)),!suggested.length)
}
const styles655={minimal:'Kompaktowy|Compact|Компактний',standard:'Standardowy|Standard|Стандартний',extended:'Kinowy|Cinematic|Кінематографічний'};
function payEditor655(a,box,update,standalone=false){
 const root=E('div','payEditor655');root.id='payEditor655';
 const title=E('h3','',T('Karta wynagrodzenia|Pay card|Картка зарплати'));title.hidden=standalone;
 const preview=E('div','payPreview655'),label=E('small'),amount=E('strong'),met=E('div','payMetricsPreview655');
 label.dataset.pay655='title';amount.dataset.pay655='total';met.dataset.pay655='metrics';const artSource=typeof document!=='undefined'?$('hero')?.querySelector('.payScene109'):null,scene=artSource?.cloneNode(true);
 if(scene){
  scene.querySelectorAll(':scope > small,:scope > strong').forEach(n=>n.remove());
  scene.querySelectorAll('[id]').forEach(n=>n.removeAttribute('id'));const banner=scene.querySelector('.scene')?.parentElement;if(banner)banner.classList.add('previewBanner109');
  scene.querySelectorAll('.air31,.fx01').forEach(n=>n.remove());const originals=artSource.querySelectorAll('canvas'),copies=scene.querySelectorAll('canvas');copies.forEach((canvas,i)=>{const src=originals[i];if(src?.width&&src?.height)canvas.getContext('2d')?.drawImage(src,0,0)});scene.querySelectorAll('.localPic150:not([hidden])').forEach(n=>{if(n.matches('img')&&!n.complete)n.addEventListener('load',()=>globalThis.Fit155?.queue(),{once:true})});scene.append(label,amount);preview.append(scene,met)
 }else preview.append(label,amount,met);
 const styleBox=E('div','payStyles655'),modeBox=E('div','payModes655'),options=E('div','payOptions655'),choice=E('p','hint40'),own=E('div','payCustom655');
 let c=Payroll.cardConfig655(a.w,a.u);if(!c.pay&&!c.auto&&!c.metrics.length)c.pay=true;
 const commit=()=>{a.w.card655={...c,metrics:[...c.metrics]};draw();update()};
 const payCheck=check(root,T('Pokaż główną kwotę lub czas|Show main amount or time|Показати головну суму або час'),c.pay,v=>{if(!v&&!c.auto&&!c.metrics.length){payCheck.checked=true;return}c.pay=v;commit()},'payAmount655');
 const amountRow=E('label','field30',T('Główna wartość na karcie|Main card value|Головне значення картки')),amountChoice=E('select');amountChoice.id='payAmount166';
 const amountNames={auto:'Automatycznie|Automatic|Автоматично',net:'Netto z pracy|Work net|Нетто за роботу',gross:'Brutto z pracy|Work gross|Брутто за роботу',both:'Netto i brutto|Net and gross|Нетто та брутто',forecast:'Prognoza netto|Projected net|Прогноз нетто',total:'Łącznie z napiwkami|Total incl. tips|Разом з чайовими',paid:'Zapisana wypłata|Recorded pay received|Записана виплата',balance:'Saldo wypłaty|Pay balance|Залишок виплати',time:'Czas pracy|Hours worked|Відпрацьовано'};
 for(const k of Payroll.cardAmounts166){const o=E('option','',T(amountNames[k]));o.value=k;amountChoice.append(o)}
 amountChoice.value=c.amount166||'auto';amountChoice.onchange=()=>{c.amount166=amountChoice.value;commit()};amountRow.append(amountChoice);root.append(amountRow);
 const switchCheck=check(root,T('Przełącz widok dotknięciem nagłówka|Tap header to switch view|Торкніться заголовка для перемикання'),!!c.switch166,v=>{c.switch166=v;commit()},'paySwitch166');
 check(root,T('Pokaż skrót L4 na karcie wypłaty|Show sick leave on pay card|Показати лікарняні на картці зарплати'),c.l4!==false,v=>{c.l4=v;commit()},'payL4108');
 root.prepend(title,E('p','hint40',T('Ustawienia dotyczą: |Workplace: |Місце роботи: ')+a.w.name),preview,styleBox,modeBox);
 if(artSource?.querySelector('.localLayer150'))root.insertBefore(B(T('Edytuj zdjęcie · Smart Art Studio|Edit photo · Smart Art Studio|Редагувати фото · Smart Art Studio'),()=>window.LocalThemes150?.openEditor162({active:true})),styleBox);

 root.append(own);own.append(choice,options);const order120=E('div','payOrder120');own.append(order120);
 box.append(root);
 function draw(){
  const draft={...a.w,card655:c},model=W.payCard655(preview,a.u,draft);globalThis.Fit155?.queue();
  // Keep the preview in the normal scroll flow. Buttons retain focus on refresh.
  for(const b of styleBox.children)b.setAttribute('aria-pressed',String(b.dataset.style===c.style));
  for(const b of modeBox.children)b.setAttribute('aria-pressed',String((b.dataset.mode==='auto')===c.auto));
  own.hidden=c.auto;choice.textContent=T('Wybierz do 12 statystyk · pierwsze 3 widoczne od razu|Choose up to 12 metrics · first 3 immediately visible|Оберіть до 12 показників · перші 3 відразу')+' · '+c.metrics.length+'/12';
  for(const b of options.children){const has=c.metrics.includes(b.dataset.metric);b.setAttribute('aria-pressed',String(has));b.lastChild.textContent=has?'✓':'＋';b.disabled=!has&&c.metrics.length>=12}
  order120.replaceChildren();for(const [i,k] of c.metrics.entries()){const row=E('div','payOrderRow120');row.append(E('span','',W.cardNames655[k]));for(const delta of [-1,1]){const b=B(delta<0?'↑':'↓',()=>{const j=i+delta;if(j<0||j>=c.metrics.length)return;[c.metrics[i],c.metrics[j]]=[c.metrics[j],c.metrics[i]];commit()});b.disabled=i+delta<0||i+delta>=c.metrics.length;b.setAttribute('aria-label',W.cardNames655[k]+' '+(delta<0?T('Wyżej|Up|Вище'):T('Niżej|Down|Нижче')));row.append(b)}order120.append(row)}
  amountChoice.disabled=switchCheck.disabled=!c.pay;payCheck.checked=c.pay;payCheck.disabled=!c.auto&&!c.metrics.length;
  return model
 }
 for(const [k,v] of Object.entries(styles655)){
  const b=B(T(v),()=>{c.style=k;commit()});b.dataset.style=k;styleBox.append(b)
 }
 for(const [auto,v] of [[true,'Automatycznie|Automatic|Автоматично'],[false,'Własny wybór|Custom|Власний вибір']]){
  const b=B(T(v),()=>{if(c.auto===auto)return;if(!auto)c.metrics=W.payModel655(a.u,{...a.w,card655:c}).keys;c.auto=auto;commit()});b.dataset.mode=auto?'auto':'custom';modeBox.append(b)
 }
 for(const k of Payroll.cardMetrics655){
  const b=B('',()=>{const has=c.metrics.includes(k);if(!has&&c.metrics.length>=12)return;if(has&&c.metrics.length===1&&!c.pay)c.pay=true;set(c.metrics,k,!has);commit()});
  b.dataset.metric=k;b.append(E('span','',W.cardNames655[k]),E('b'));options.append(b)
 }
 draw()
}
function home(a,box,update){
 const advanced=!!box.closest('#desk40');
 if(!advanced)check(box,Delivery50.title,!!a.w.delivery50?.on,on=>{a.w.delivery50={...Delivery50.defaults(),...a.w.delivery50,on};update()},'foodToggle50');
 for(const [i,[title,ks]] of groups.entries()){
 if(advanced&&i!==6&&!ks.some(k=>['summary','payday'].includes(k)&&a.v.on.includes(k)))continue;
 if(i===4&&!a.driver){
 const ask=section(box,title);ask.append(E('p','hint40',T('Włącz tryb kierowcy w ustawieniach lub w pierwszym kroku kreatora.|Enable driver mode in Settings or setup step one.|Увімкніть режим водія у налаштуваннях або на першому кроці.')));continue
 }
 const row=section(box,title,i===0);
 if(i===6){if(advanced&&!a.w.mood51?.on){row.remove();continue}Mood51.options(row,a,update);if(advanced)row.querySelector('input').hidden=true}
 for(const k of ks){
 if(advanced&&(!['summary','payday'].includes(k)||!a.v.on.includes(k)))continue;
 const x=check(row,symbol(k)+'  '+names[k],k==='timer'?a.timer:a.v.on.includes(k),v=>{
 if(k==='timer')a.timer=v;
 else {set(a.v.on,k,v);if(k==='plan'&&v){set(a.v.on,'cal',true);set(a.w.hidden,'plan',false)}}
 if(k==='summary'){parts.hidden=!v;if(v&&!metrics.some(k=>a.u.on.includes(k)))a.u.on.push('pay')}
 if(k==='payday')day.hidden=!v;
 update()
 },'tile40_'+k);
 if(advanced)x.hidden=true;
 const parts=E('div','metrics40'),day=E('label','check40');
 if(k==='summary'){
 parts.hidden=!x.checked;row.append(parts);
 payEditor655(a,parts,update)
 }
 if(k==='payday'&&!box.closest('#wizard20')){
 const n=E('input');n.type='number';n.min=1;n.max=31;n.value=a.u.day;n.oninput=()=>a.u.day=+n.value;
 day.append(T('Dzień miesiąca|Day of month|День місяця'),n);day.hidden=!x.checked;row.append(day)
 }
 }
 }
 if(!box.closest('#desk40')){
 box.append(B($('custom60').textContent,()=>Hub60.editNav(a),'wizardNav613'));
 }
 check(box,T('Ukryj puste podsumowania|Hide empty summaries|Ховати порожні підсумки'),a.v.hide,v=>a.v.hide=v,'empty40')
}
function reorder(a,box,update){
 const list=E('div','order40');box.append(E('p','hint40',T('Przeciągnij uchwyt lub użyj strzałek, aby zmienić kolejność każdego kafelka.|Drag the handle or use arrows to reorder any card.|Перетягуйте ручку або використовуйте стрілки, щоб змінити порядок будь-якої картки.')),list);
 function draw(){
 list.replaceChildren();const active=shown(a);
 function move(k,index){
 const other=active[index];if(!other||k===other)return;
 a.v.custom=true;
 const arr=[...active],pos=arr.indexOf(other);arr.splice(arr.indexOf(k),1);arr.splice(pos,0,k);
 a.v.flow62=arr;a.v.order=[...new Set([...arr.filter(x=>!extra62.includes(x)),...a.v.order])];delete a.v.extra60;draw();update()
 }
 active.forEach((k,i)=>{
 const r=E('div','orderRow40');r.dataset.row=k;
 const handle=B('⠿',()=>{});handle.className='drag40';handle.setAttribute('aria-label',names[k]);
 handle.onpointerdown=e=>{
 handle.setPointerCapture(e.pointerId);const y=e.clientY;let target=i;
 handle.onpointermove=p=>{
 const nodes=Array.from(list.children);
 const j=nodes.findIndex(n=>p.clientY<n.getBoundingClientRect().bottom);target=j<0?nodes.length-1:j;
 r.style.transform='translateY('+(p.clientY-y)+'px)';r.classList.add('moving40')
 };
 handle.onpointercancel=()=>draw();handle.onpointerup=()=>{r.style.transform='';r.classList.remove('moving40');handle.onpointermove=null;move(k,target)}
 };
 const top=E('div','actions40');top.append(handle,E('b','',names[k]));
 for(const [label,j] of [['↑',i-1],['↓',i+1]]){const b=B(label,()=>move(k,j));b.disabled=!active[j];top.append(b)}
 r.append(top);
 const foot=E('div','actions40');
 const sizes=['cal','driver','summary','chart','latest','leave'].includes(k)?['M','L']:['S','M','L'];
 for(const s of extra62.includes(k)?[]:sizes){
 const b=B(s,()=>{a.v.sizes[k]=s;draw();update()});b.setAttribute('aria-pressed',s===size(a.v,k));foot.append(b)
 }
 foot.append(B(T('Ukryj|Hide|Сховати'),()=>{if(k==='timer')a.timer=false;else if(k==='mood')a.w.mood51.on=false;else if(k==='food')a.w.delivery50.on=false;else set(a.v.on,k,false);draw();update()}));r.append(foot);list.append(r)
 })
 }
 draw()
}
// Onboarding recommendations are additive, and only applied after a deliberate choice.
function recommend175(mode,contract,gross,driver,food,tips){
 const model={
  hour:{quick:['bonus','minus','advance'],home:['goal','hours','forecast']},
  day:{quick:['bonus','minus','advance'],home:['goal','forecast']},
  fixed:{quick:['bonus','minus','advance'],home:['payday','balance']},
  piece:{quick:['piece','bonus','minus'],home:['piece','balance']},
  sales:{quick:['sales','bonus','advance'],home:['sales','balance']}
 }[mode]||{quick:[],home:[]};
 const quick=[...new Set(['plan','absence','paid','report',...model.quick,...(gross?['tax']:[]),...(driver?['driver']:[])])];
 const home=[...new Set(['summary','cal','plan','latest',...model.home,...(contract==='job'?['leave']:[]),...(driver?['driver']:[])])];
 return {quick,home,tips:!!(tips||food)}
}
function apply175(a,kind){
 const r=recommend175(a.terms.mode,a.terms.contract,a.terms.gross,a.driver,a.w.delivery50?.on,a.tips175);
 if(kind==='quick')a.w.hidden=a.w.hidden.filter(k=>!r.quick.includes(k));
 else if(kind==='home'){for(const k of r.home)set(a.v.on,k,true);set(a.w.hidden,'plan',false);if(r.tips&&!a.w.card655)set(a.u.on,'tips',true);sync(a)}
 return r
}
function terms(a,box){
 if(a.w.delivery50?.on){const detail=section(box,T('Stawki dostaw|Delivery rates|Тарифи доставки'));Delivery50.options(detail,a.w.delivery50)}
 if(masked){box.append(E('p','hint40',T('Kwoty są ukryte. Aby zmienić stawkę, pokaż kwoty ikoną oka i wróć do kreatora.|Amounts are hidden. Use the eye icon before editing pay.|Суми приховані. Відкрийте їх значком ока.')));return}
 const x=a.terms,edit=()=>{a.edited=a.dirty=true};
 const line=(s,f,parent=box)=>{const label=E('label','field40',T(s));label.append(f);parent.append(label);return label};
 const select=(k,s,options,change,parent=box)=>{
  const f=E('select');f.id='setup40_'+k;
  for(const [id,title] of Object.entries(options))f.add(new Option(title,id));
  f.value=String(x[k]??'');f.onchange=()=>{change(f.value);edit()};line(s,f,parent);return f
 };
 const cash=(k,s,max,parent=box)=>{
  const f=E('input');f.type='number';f.inputMode='decimal';f.min=0;f.max=max;f.step='.01';f.value=Number.isFinite(x[k])?x[k]/100:'';f.id='setup40_'+k;
  f.oninput=()=>{x[k]=f.value===''?NaN:Math.round(+f.value*100);edit()};return line(s,f,parent)
 };
 const mode=select('mode','Rozliczenie|Pay model|Вид оплати',W.modes,v=>{
  if(x.mode!==v){x.mode=v;x.rate=v==='piece'?0:NaN;rate.lastChild.value=v==='piece'?'0':'';if(v!=='sales'){x.pct=0;pct.lastChild.value='0'}if(!['fixed','sales'].includes(v)){delete x.salaryCycle168;delete x.partial168;delete x.salaryFrom168}if(v==='piece'){x.ot=0;x.night=0}refresh()}
 });
 const contract=select('contract','Rodzaj umowy|Contract type|Тип договору',{job:T('Umowa o pracę|Employment|Трудовий договір'),civil:T('Umowa zlecenie|Mandate|Доручення'),task:T('Umowa o dzieło|Specific work|Підряд')},v=>{if(v!==x.contract){
   x.pit=0;x.student=x.young=x.ppk=x.sick=false;
   delete x.kup236;delete x.highPit282;delete x.healthOnly282
  }
  x.contract=v;pit.value=String(x.pit);refresh()});
 const gross=select('gross','Rodzaj kwoty|Amount type|Тип суми',{false:'Netto',true:'Brutto'},v=>{x.gross=v==='true';refresh()});
 const rate=cash('rate','Stawka lub podstawa (zł)|Rate or base (PLN)|Ставка або оклад (зл)',9999999);
 const pct=cash('pct','Prowizja od sprzedaży (%)|Sales commission (%)|Комісія (%)',100);
 const note=E('p','hint40');box.append(note);
 const m=E('input');m.type='month';m.id='setup40_month';m.value=x.day.slice(0,7);m.oninput=()=>{x.day=m.value+'-01';edit()};line('Od miesiąca|Effective month|Від місяця',m);window.DateRoll667?.attach(m);
 const extra=section(box,T('Zaawansowane warunki|Advanced terms|Розширені умови'));
 const tax=E('div'),flags={};extra.append(tax);
 const pit=select('pit','PIT-2 (zł / mies.)|PIT-2 (PLN / month)|PIT-2 (зл / міс.)',{0:'0',100:'100',150:'150',300:'300'},v=>x.pit=+v,tax);
 for(const [k,s] of Object.entries({healthOnly282:'Tylko zdrowotna · mam wymagany etat u innego pracodawcy i potwierdzenie płatnika|Health only · qualifying employment elsewhere, confirmed by payer|Лише медичний внесок · відповідна робота в іншого роботодавця, підтверджено платником',highPit282:'Zaliczka 32% na mój wniosek|32% advance at my request|Аванс 32% за моєю заявою',young:'Ulga do 26 lat|Under-26 relief|Пільга до 26 років',student:'Uczeń lub student do 26 lat|Student under 26|Студент до 26 років',sick:'Dobrowolne chorobowe|Optional sickness insurance|Добровільне страхування',ppk:'PPK|PPK|PPK'}))flags[k]=check(tax,T(s),!!x[k],v=>{x[k]=v;if(k==='student'&&v){x.young=true;delete x.healthOnly282}if((k==='student'||k==='healthOnly282')&&v){x.sick=false;x.ppk=false}edit();refresh()},'setup40_'+k);
 const cycle=select('cycle175','Podstawa pensji|Salary period|Період окладу',{month:T('Miesięcznie|Monthly|Щомісяця'),week:T('Co 7 dni|Every 7 days|Кожні 7 днів'),fortnight:T('Co 14 dni|Every 14 days|Кожні 14 днів')},v=>{if(v==='month')delete x.salaryCycle168;else{x.salaryCycle168=v;delete x.partial168}if(!Payroll.salaryAdvanced168(x))delete x.salaryFrom168;refresh()},extra);
 const partial=select('partial175','Niepełny miesiąc|Partial month|Неповний місяць',{manual:T('Rozliczenie ręczne|Manual review|Ручна перевірка'),calendar:T('Proporcja dni kalendarzowych|Calendar-day proportion|Пропорція календарних днів')},v=>{if(v==='manual')delete x.partial168;else x.partial168=v;if(!Payroll.salaryAdvanced168(x))delete x.salaryFrom168;refresh()},extra);
 const from=E('input');from.type='date';from.id='setup40_salaryFrom';from.value=x.salaryFrom168||'';from.oninput=()=>{if(from.value)x.salaryFrom168=from.value;else delete x.salaryFrom168;edit()};line('Pierwszy dzień naliczania (opcjonalnie)|First accruing day (optional)|Перший день нарахування (необов’язково)',from,extra);window.DateRoll667?.attach(from,true);
 const basis=select('basis175','Naliczanie dniówki|Daily pay basis|Основа денної оплати',{calendar:T('Dzień kalendarzowy|Calendar day|Календарний день'),start:T('Data rozpoczęcia zmiany|Shift start date|Дата початку зміни'),shift:T('Każda zmiana|Each shift|Кожна зміна')},v=>x.dayBasis167=v,extra);
 const unit=select('unit175','Jednostka rozliczenia|Pay unit|Одиниця оплати',{job:T('Zlecenie|Job|Замовлення'),item:T('Sztuka|Item|Штука'),order:T('Zamówienie|Order|Замовлення'),km:'km',task:T('Zadanie|Task|Завдання'),project:T('Projekt|Project|Проєкт'),stage:T('Etap|Milestone|Етап'),manual:T('Kwota ręczna|Manual amount|Ручна сума'),time:T('Tylko ewidencja czasu|Time tracking only|Лише облік часу')},v=>x.payKind167=v,extra);
 extra.append(E('p','hint40',T('Nadgodziny, dodatki nocne, szczegółowe reguły i daty końca umowy ustawisz w Moja praca → Stawki i umowa. Kwoty brutto są szacunkowe.|Set overtime, night bonuses, advanced rules and contract end dates in My work → Rates and contract. Gross calculations are estimates.|Понаднормові, нічні доплати й детальні умови налаштуйте у Моя робота → Ставки й договір. Брутто є оцінкою.')));
 function refresh(){
  const fixed=['fixed','sales'].includes(x.mode),advanced=Payroll.salaryAdvanced168(x);
  rate.hidden=x.mode==='piece';const titles={hour:'Stawka za godzinę (zł)|Hourly rate (PLN)|Ставка за годину (зл)',day:'Stawka za dzień lub zmianę (zł)|Daily or shift rate (PLN)|Денна ставка (зл)',fixed:'Podstawa pensji (zł)|Salary base (PLN)|Оклад (зл)',sales:'Podstawa pensji (zł, 0 przy samej prowizji)|Salary base (PLN, 0 for commission only)|Оклад (0 лише за комісію)'};
  rate.firstChild.textContent=T(titles[x.mode]||titles.hour);rate.lastChild.max=x.mode==='hour'?99999.99:9999999.99;
  pct.hidden=x.mode!=='sales';tax.hidden=!x.gross;
  for(const [k,f] of Object.entries(flags)){f.checked=!!x[k];f.parentElement.hidden=k==='highPit282'?x.contract==='job':k==='healthOnly282'?x.contract!=='civil'||x.student:x.contract==='task'||['student','sick'].includes(k)&&x.contract!=='civil'||['ppk','sick'].includes(k)&&x.contract==='civil'&&(x.student||!!x.healthOnly282)}
  cycle.parentElement.hidden=!fixed;cycle.value=x.salaryCycle168||'month';partial.parentElement.hidden=!fixed||cycle.value!=='month';partial.value=x.partial168||'manual';from.parentElement.hidden=!advanced;from.value=x.salaryFrom168||'';
  basis.parentElement.hidden=x.mode!=='day';basis.value=x.dayBasis167||(Payroll.term(a.w,x.day)?.mode==='day'?'calendar':'start');unit.parentElement.hidden=x.mode!=='piece';unit.value=x.payKind167||'job';
  note.textContent=T(({hour:'Stawki zapisanych zmian pozostają bez zmian.|Saved shift rates remain unchanged.|Ставки записаних змін не змінюються.',day:'Zasady dniówki wybierz w warunkach zaawansowanych.|Choose the daily basis in advanced terms.|Оберіть основу денної оплати в розширених умовах.',piece:'Kwoty za sztuki, zadania i projekty zapisujesz jako wpisy. Sam wybór modelu nie tworzy wypłat.|Record units, tasks and projects as entries. Choosing the model creates no payments.|Записуйте одиниці й завдання окремо. Вибір моделі не створює виплат.',sales:'Prowizję od wyników zapisujesz osobno. Progi i premie ustawisz w regułach wynagrodzenia.|Record commissions separately. Set tiers and bonuses in pay rules.|Комісії записуйте окремо. Пороги та премії налаштуйте у правилах.',fixed:'Ustaw podstawę za wybrany okres; wypłaty i nieobecności rozliczane są osobno.|Set the base for the selected period; payments and absences are tracked separately.|Установіть оклад за період; виплати й відсутність обліковуються окремо.'})[x.mode]);
 }
 refresh()
}
const dialog=E('dialog','desk40');dialog.id='desk40';document.body.append(dialog);
const saveBtn=B(T('Zapisz układ|Save layout|Зберегти'),()=>{},'save40');saveBtn.className='primary';
const top=E('div','head40'),nav=E('div','nav40'),preview=E('div','preview40'),body=E('div','body40');
top.append(E('b','',$('personal').textContent),B('×',()=>dialog.close(),'close40'));
dialog.append(top,nav,preview,body,saveBtn);
function cardActive197(a,k){
 return k==='plan'?a.v.on.includes('cal')&&a.v.on.includes('plan')&&!a.w.hidden?.includes('plan'):k==='food'?!!a.w.delivery50?.on:k==='mood'?!!a.w.mood51?.on:k==='timer'?a.timer:a.v.on.includes(k)&&(!isDriver(k)||a.driver)
}
function toggleCard197(a,k){
 const on=!cardActive197(a,k);
 if(k==='timer')a.timer=on;
 else if(k==='food')a.w.delivery50={...Delivery50.defaults(),...a.w.delivery50,on};
 else if(k==='mood')a.w.mood51={style:1,...a.w.mood51,on};
 else{
  if(isDriver(k)&&!a.driver){if(!confirm(T('Włączyć tryb kierowcy?|Enable driver mode?|Увімкнути режим водія?')))return false;a.driver=true}
  if(k==='plan'&&on){set(a.w.hidden,'plan',false);set(a.v.on,'cal',true)}
  set(a.v.on,k,on);if(on)set(a.v.fold,group(k),false)
 }
 return true
}
function gallery61(a,box,update){
 const wrap=E('div','gallery61'),tabs=E('div','categories61'),grid=E('div','widgets61');
 const sample={summary:'2 840 zł',gross:'3 680 zł',bonus:'+ 240 zł',minus:'− 70 zł',advance:'500 zł',ot:'4 h 30 min',night:'12 h',sales:'8%',piece:'32 ×',correct:'+ 20 zł',paid:'2 000 zł',balance:'840 zł',forecast:'4 640 zł',report:'2 840 zł',history:'03.12 · 840 zł',tax:'36 → 28 zł',pdf:'PDF  ↓',latest:'10:00 – 18:00',shifts:'8 h · 224 zł',plan:'112 h',next:'08:00 – 16:00',leave:'8 / 26',free:'4',sick:'2',holiday:'1',payday:'10.01',goal:'68%',hours:'98 / 160 h',average:'224 zł',hourly:'28 zł',delta:'+ 12%',chart:'2 840 zł',best:'12 h',driver:'1 420 km',km:'346 km',jobs:'18',repair:'6',tow:'8',rental:'4',perkm:'1,80 zł',perhour:'34 zł',mileage:'152 406 km',lastBadge:'★  +100 XP',nextBadge:'84%',gift:'72%',timer:'03:42',food:'↗  8    🍕 12',mood:'64%'};
 const title={...names,plan:T('Grafik w kalendarzu|Schedule in calendar|Графік у календарі'),food:Delivery50.title,mood:Mood51.title};
 const cats=groups.map(([name,keys],i)=>[name,i===6?[...keys,'mood']:[...keys]]);
 cats.splice(1,0,[T('Dowozy|Food|Доставка'),['food']]);
 const all= cats.flatMap(c=>c[1]),recommended=box.closest('#desk40')?W.featureContext178(a.w,selected,a.driver).cards.filter(k=>all.includes(k)):[];
 if(recommended.length)cats.unshift([T('Polecane|Recommended|Рекомендовані'),recommended]);
 const active=k=>cardActive197(a,k);
 const toggle=k=>{if(toggleCard197(a,k)){update(k);refresh()}};
 function refresh(){for(const b of grid.children){const yes=active(b.dataset.widget);b.setAttribute('aria-pressed',yes);b.lastChild.lastChild.textContent=yes?'✓':'＋'}}
 function draw(index){
 grid.replaceChildren();
 Array.from(tabs.children).forEach((b,i)=>b.setAttribute('aria-pressed',i===index));
 for(const k of (index?cats[index-1][1]:[...new Set([...recommended,...all])])){
 const b=B('',()=>toggle(k));b.className='widget61';b.dataset.widget=k;b.setAttribute('aria-label',title[k]);
 const m=E('span','model61');m.setAttribute('aria-hidden','true');
 m.append(E('small','',title[k]));
 if(k==='cal'){
 const cal=E('span','week61');for(let i=1;i<=21;i++)cal.append(E('i','',i));m.append(cal)
 }else{
 m.append(E('b','',sample[k]||'—'));
 if(['hours','goal','nextBadge','gift','leave','mood'].includes(k)){const track=E('span','track61');track.style.setProperty('--pc',({hours:61,goal:68,nextBadge:84,gift:72,leave:31,mood:64})[k]+'%');m.append(track)}
 else if(['chart','forecast','average','delta'].includes(k)){const bars=E('span','bars61');for(const h of [25,54,30,65,41,81,56,94]){const v=E('i');v.style.height=h+'%';bars.append(v)}m.append(bars)}
 else m.append(E('span','detail61',({summary:'98 h   ·   12 ×   ·   30 zł',food:'−   1   +     •     +5 zł',driver:'6   ·   8   ·   4',timer:'▶     1,73 zł',latest:'8 h    ·    224 zł',shifts:'08:00 – 16:00',plan:'08:00 – 16:00'})[k]||symbol(k)+'  ›'))
 }
 const foot=E('span','foot61');foot.append(E('span','',title[k]),E('b'));b.append(m,foot);grid.append(b)
 }
 refresh();box.scrollTop=0
 }
 ;[T('Wszystkie|All|Усі'),...cats.map(c=>c[0])].forEach((name,i)=>tabs.append(B(name,()=>draw(i))));
 wrap.append(E('p','hint40',T('Przykładowe dane. Dotknij widżetu, aby go dodać lub ukryć.|Sample data. Tap a widget to add or hide it.|Приклади даних. Торкніться віджета, щоб додати або приховати.')),tabs,grid);
 box.append(wrap);draw(0)
}

function screen62(a){
 const d=E('dialog','sheet60'),head=E('div','row head60'),host=E('div','host62');
 d.id='screen62';head.append(E('strong','',T('Podgląd ekranu|Screen preview|Перегляд екрана')),B('×',()=>d.close()));
 d.append(head,E('p','',T('Wybrany miesiąc. Nowe kafelki pokazują przykładowe dane.|Selected month. New cards use sample data.|Вибраний місяць. Нові картки містять приклади.')),host);
 document.body.append(d);d.onclose=()=>d.remove();
 const shadow=host.attachShadow({mode:'closed'}),css=E('style');
 for(const sheet of document.styleSheets){
 try{css.textContent+=Array.from(sheet.cssRules).filter(x=>x.type===1||x.type===4||x.type===12).map(x=>x.cssText).join('\n')}catch{}
 }
 css.textContent+='body{display:block!important;position:static!important;padding:0!important;min-height:0!important;border-radius:20px;overflow:hidden}body main{padding:10px!important;min-height:0!important;display:block!important;width:auto!important}#cards{gap:9px!important}*{animation:none!important;transition:none!important;pointer-events:none!important}.model61{border-radius:16px}.learn61{display:none!important}.example62{padding:4px 8px;font-size:10px}';
 const body=document.body.cloneNode(false),main=document.querySelector('main').cloneNode(false),cards=E('div','grid40');cards.id='cards';body.removeAttribute('id');body.classList.remove('guarded');body.style.visibility='visible';
 main.append(E('div','date62',$('month').textContent),cards);body.append(main);shadow.append(css,body);
 const gallery=E('div');gallery61(a,gallery,()=>{});
 const matches=new Map(Array.from($('cards').children).filter(n=>n.dataset.tile40&&!n.hidden).map(n=>[n.dataset.tile40,n]));
 const last=[];
 for(const k of shown(a,true)){
 const current=k==='summary'?$('hero'):k==='cal'?$('calendarCard'):matches.get(k);let copy;
 if(current){
 copy=current.cloneNode(true);
 if(k==='summary'){
 W.payCard655(copy,a.u,a.w);copy.hidden=false
 }
 if(k==='cal'){copy.hidden=false;const panel=copy.querySelector('#plannerCard658'),add=copy.querySelector('#plannerAdd659'),toggle=copy.querySelector('#plannerToggle660'),drawer=copy.querySelector('#plannerDrawer660'),enabled=a.v.on.includes('plan')&&!a.w.hidden?.includes('plan');if(panel){panel.hidden=true;panel.replaceChildren()}if(drawer){drawer.hidden=!enabled;drawer.dataset.expanded='false'}if(toggle){toggle.hidden=!enabled;toggle.setAttribute('aria-expanded','false');toggle.textContent=T('Rozwiń grafik|Expand schedule|Розгорнути планер')}if(add)add.hidden=enabled;copy.querySelector('.monthGrid660')?.remove();const grid=copy.querySelector('#grid');if(grid)grid.style.transform='';const viewport=copy.querySelector('#monthViewport660');if(viewport){viewport.style.minHeight='';delete viewport.dataset.sliding660;delete viewport.dataset.settle660}}
 }else{
 copy=E('div','widget61');copy.dataset.widget=k;
 const model=gallery.querySelector('[data-widget="'+k+'"] .model61');
 if(model)copy.append(model.cloneNode(true));else copy.textContent=names[k];
 copy.append(E('div','example62',T('Przykład|Sample|Приклад')))
 }
 copy.dataset.size40=extra62.includes(k)?'M':size(a.v,k);copy.inert=true;cards.append(copy);last.push(names[k])
 }
 if(!last.length)cards.append(E('p','',T('Wybierz kafelki|Pick cards|Виберіть картки')));
 host.setAttribute('aria-label',last.join(', '));host.setAttribute('role','img');
 const btn=B(T('Wróć do edycji|Back to editing|До редагування'),()=>d.close());btn.className='primary';d.append(btn);d.showModal();d.scrollTop=0
}

const payLink655=a=>T(a.v.on.includes('summary')?'Wygląd karty wynagrodzenia|Pay card appearance|Вигляд картки зарплати':'Włącz i ustaw kartę wynagrodzenia|Enable and customize pay card|Увімкнути й налаштувати картку зарплати')+'  ›';
// Direct edit saves just the active workplace's pay-card preferences, never its layout or records.
function plannerEditor658(a,box,update){
 let keys=[...(a.w.planCard658??['remaining','hours'])];
 const preview=E('div','plannerCard658 plannerPreview658'),choices=E('div','payOptions655'),hint=E('p','hint40');
 const initial=a.v.on.includes('plan')&&!a.w.hidden.includes('plan');
 const enabled=check(box,T('Pokaż grafik w kalendarzu|Show schedule in calendar|Показувати графік у календарі'),initial,on=>{a.plannerChoice659=on;set(a.v.on,'plan',on);if(on)set(a.w.hidden,'plan',false);draw();update()},'plannerToggle659');
 box.append(preview,hint,choices);
 function draw(){preview.hidden=hint.hidden=choices.hidden=!enabled.checked;W.plannerTile658(preview,keys,true);hint.textContent=T('Wybierz do 2 statystyk|Choose up to 2 metrics|Оберіть до 2 показників')+' · '+keys.length+'/2';
 for(const b of choices.children){const yes=keys.includes(b.dataset.metric);b.setAttribute('aria-pressed',String(yes));b.lastChild.textContent=yes?'✓':'＋';b.disabled=!yes&&keys.length>=2}}
 for(const k of Payroll.planMetrics658){const b=B('',()=>{const has=keys.includes(k);if(!has&&keys.length>=2)return;set(keys,k,!has);a.w.planCard658=[...keys];draw();update()});b.dataset.metric=k;b.append(E('span','',W.plannerMetricNames658[k]),E('b'));choices.append(b)}
 draw()
}
function plannerPatch658(a){
 if(stamp()!==a.rev){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen setup.|Дані змінилися. Відкрийте знову.'));return false}
 const c=a.w.planCard658,changed=c!==undefined&&JSON.stringify(c)!==JSON.stringify(W.work().planCard658);
 if(!Payroll.validPlanCard658(c))return false;
 const choice=a.plannerChoice659;
 if(!changed&&choice===undefined)return null;
 const look={...state.look};
 if(changed)look.work30={...W.work(),planCard658:[...c]};
 if(choice!==undefined){
  const u=structuredClone(ui3());
  if(u.desk40){u.desk40=plannerLayout658(u.desk40);set(u.desk40.on,'plan',choice)}
  else u.planner659=choice;
  look.ui=u;
  if(choice&&!W.plannerEnabled()){look.work30={...(look.work30||W.work()),hidden:W.work().hidden.filter(k=>k!=='plan')}}
 }
 return {look}
}
function payPatch656(a){
 if(stamp()!==a.rev){alert(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen setup.|Дані змінилися. Відкрийте знову.'));return false}
 const c=a.w.card655;if(!c||JSON.stringify(c)===JSON.stringify(W.work().card655))return null;
 if(!Payroll.validCard655(c))return false;
 return {look:{...state.look,work30:{...W.work(),card655:structuredClone(c)}}}
}
function ready197(){
 return toolsReady&&!busy&&!exiting&&!stopped&&!recovering645&&!document.hidden&&!document.body.matches('.guarded,.locked191,[data-wait13]')&&!window.Hub60?.safe&&!window.Direct145?.active()
}
function canHold198(n,checkBox=true){
 return ready197()&&page3==='calendar'&&n.parentNode===$('cards')&&!n.hidden&&!document.querySelector('dialog[open]')&&(!checkBox||n.getClientRects().length>0)
}
// Quick edits only need the layout. Leave job data and payroll history alone.
function layout198(){
 const u=structuredClone(ui3());
 u.desk40=u.desk40?plannerLayout658(u.desk40):initial(u);
 return {u,v:u.desk40}
}
function tileIcon197(k){
 const path={
  cal:'M4 5h16a1 1 0 0 1 1 1v14H3V6a1 1 0 0 1 1-1ZM7 3v4m10-4v4M3 10h18',
  summary:'M4 5h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2ZM2 10h20M6 15h4',
  goal:'M13 3a9 9 0 1 0 8 8M12 7a5 5 0 1 0 5 5m-5 0 9-9m-4 0v4h4',
  latest:'M3 5v6h6M3 11a9 9 0 1 1 2 7m7-11v5l4 2',
  leave:'M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1 1m12 12 1 1M5 19l1-1M18 6l1-1M17 12a5 5 0 1 1-10 0 5 5 0 1 1 10 0Z',
  timer:'M20 14a8 8 0 1 1-16 0 8 8 0 1 1 16 0ZM12 14l3-4M10 2h4M12 2v4',
  grip:'M5 7h14M5 12h14M5 17h14',undo:'M9 5 3 11l6 6M4 11h10a7 7 0 0 1 7 7',back:'M15 5 8 12l7 7',
  chart:'M4 19V9m8 10V4m8 15v-7'
 }[k];
 const n=E('span','icon197',path?'':symbol(k)==='•'?'◇':symbol(k));n.setAttribute('aria-hidden','true');n.dataset.icon=k;
 if(path)n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
 return n
}
function tiles197(a,target){
 const D=unified144,history=[],title=T('Kafelki i kolejność|Cards and order|Картки та порядок'),fromPrefs=$('prefs').open;
 const back=B('',()=>gallery?draw(true):dialog.close('cancel'),'tilesBack197'),close=$('close40');
 const foot=E('div','foot197'),undo=B(T('Cofnij|Undo|Скасувати дію'),restore,'tilesUndo197'),status=E('span','status197');
 const caption=E('div','caption197'),mini=B('',()=>screen62(a),'tilesPreview197'),list=E('div','list197');
 const add=B('＋ '+T('Dodaj kafelek|Add a card|Додати картку'),openGallery,'tilesAdd197');
 const name=k=>k==='summary'?T('Wynagrodzenie|Pay|Зарплата'):names[k];
 // Snapshot only the fields this editor can change. No copies of shifts, plans or job history.
 const snapshot=()=>structuredClone({v:a.v,driver:a.driver,timer:a.timer,hidden:a.w.hidden,delivery50:a.w.delivery50,mood51:a.w.mood51});
 const initial=snapshot();
 let current=initial,rows=D.active(a),focus=target,expanded=target||null,gallery=false,scroll=0,cancelDrag=()=>{},saving=false;
 const visible=k=>cardActive197(a,k);
 // The order of the membership array has no meaning. Hiding a card and restoring it is a no-op.
 const fingerprint=x=>JSON.stringify({...x,v:{...x.v,on:[...x.v.on].sort()}});
 const original=fingerprint(initial);
 function dirty(){return fingerprint(current)!==original}
 function refresh(){
  undo.disabled=!history.length;saveBtn.disabled=!dirty();status.textContent=saveBtn.disabled?'':T('Niezapisane zmiany|Unsaved changes|Незбережені зміни')
 }
 function changed(k){
  if(saving)return;
  const next=snapshot();if(JSON.stringify(next)===JSON.stringify(current))return;
  history.push({before:current,rows,focus});if(history.length>35)history.shift();
  current=next;focus=k==='plan'?'cal':k;
  const active=D.active(a);rows=[...active];
  for(const [i,key] of history.at(-1).rows.entries())if(!active.includes(key))rows.splice(i,0,key);
  refresh()
 }
 function restore(){
  if(!history.length||saving)return;
  const x=history.pop();current=x.before;rows=x.rows;focus=x.focus;expanded=null;
  const {v,driver,timer,...work}=structuredClone(current);
  a.u.desk40=a.v=v;a.driver=driver;a.timer=timer;
  for(const key of Object.keys(work))if(work[key]===undefined)delete a.w[key];else a.w[key]=work[key];
  if(gallery)openGallery();else drawRows()
 }
 function renderMini(){
  const keys=shown(a,true);mini.replaceChildren();mini.disabled=!keys.length;
  mini.setAttribute('aria-label',T('Podgląd ekranu|Screen preview|Перегляд екрана')+' · '+keys.length);
  mini.dataset.columns=String(a.v.columns144||2);
  for(const k of keys.slice(0,2)){
   const n=E('span','mini197');n.dataset.key=k;n.dataset.size=D.size(a,k);
   if(k==='cal'){
    const d=date(selected),first=move(selected,-((d.getDay()+6)%7));
    n.append(tileIcon197(k),E('span','',d.toLocaleString(appLang312,{month:'long'})));
    for(let i=0;i<7;i++){const day=move(first,i);n.append(E('i',day===selected?'current197':'',String(+day.slice(-2))))}
   }else if(k==='summary'){
    const art=E('span','art197');art.setAttribute('aria-hidden','true');
    art.innerHTML='<svg viewBox="0 0 300 60" preserveAspectRatio="none"><path fill="#ed5196" d="M0 60 63 55 138 37 178 40 213 28 237 39 300 19V60Z"/><path fill="#8d2377" d="M0 60 111 45 172 53 239 34 300 46V60Z"/><path fill="#50175e" d="M0 60 124 44 179 56 258 36 300 27V60Z"/><path fill="#2f123e" d="M0 60 96 53 146 55 202 45 258 42 300 50V60Z"/></svg>';
    n.append(art,E('span','',name(k)),E('span','',T('• • • •  zł|• • • •  PLN|• • • •  зл')))
   }else n.append(tileIcon197(k),E('span','',name(k)));
   mini.append(n)
  }
  if(!keys.length)mini.textContent=T('Brak widocznych kafelków|No visible cards|Немає видимих карток')
 }
 function reselect(k,selector='.name197'){
  const row=list.querySelector('[data-row="'+k+'"]');if(!row)return;
  const control=row.querySelector(selector);(control&&!control.disabled?control:row.querySelector('button.name197:enabled,.switch197'))?.focus({preventScroll:true});
  row.scrollIntoView({block:'nearest'})
 }
 function shift(k,dest,selector){
  const active=D.active(a);
  if(!saving&&D.move(a,k,dest,active.indexOf(k)<active.indexOf(dest))){changed(k);drawRows();reselect(k,selector)}
 }
 function dragHandle(b,row,k){
  b.onpointerdown=e=>{
   if(e.button!==0||!e.isPrimary||saving)return;
   cancelDrag();e.preventDefault();
   const id=e.pointerId,start=e.clientY,origin=body.scrollTop;
   try{b.setPointerCapture(id)}catch{return}
   let y=start,frame=0,dest=null,dragged=false;
   const hit=()=>{
    const bounds=body.getBoundingClientRect(),dir=y<bounds.top+36?-1:y>bounds.bottom-36?1:0;
    if(dir){const last=body.scrollTop;body.scrollTop+=dir*9;if(last!==body.scrollTop&&!frame)frame=requestAnimationFrame(()=>{frame=0;hit()})}
    row.style.transform='translateY('+(y-start+body.scrollTop-origin)+'px)';
    const others=Array.from(list.children).filter(r=>r!==row&&visible(r.dataset.row));
    const peers=others.filter(r=>{const box=r.getBoundingClientRect();return y>=box.top&&y<=box.bottom});
    const edge=y<list.getBoundingClientRect().top?others[0]:y>list.getBoundingClientRect().bottom?others.at(-1):null;
    const next=peers[0]||edge;
    if(next!==dest){dest?.classList.remove('drop197');dest=next;dest?.classList.add('drop197')}
   };
   b.onpointermove=p=>{
    if(p.pointerId!==id||(!dragged&&Math.abs(p.clientY-start)<5))return;
    dragged=true;y=p.clientY;row.classList.add('move197');hit()
   };
   b.onpointerup=p=>{
    if(p.pointerId!==id)return;
    const key=dest?.dataset.row;cancelDrag();if(key)shift(k,key,'.grip197')
   };
   cancelDrag=()=>{
    b.onpointermove=b.onpointerup=b.onpointercancel=b.onlostpointercapture=null;
    cancelAnimationFrame(frame);row.classList.remove('move197');row.style.transform='';dest?.classList.remove('drop197');
    if(b.hasPointerCapture(id))b.releasePointerCapture(id);cancelDrag=()=>{}
   };
   b.onpointercancel=b.onlostpointercapture=cancelDrag
  }
 }
 function drawRows(){
  const before=body.scrollTop;cancelDrag();refresh();renderMini();list.replaceChildren();list.hidden=!rows.length;
  const active=D.active(a);
  for(const k of rows){
   const on=visible(k),i=active.indexOf(k),row=E('div','item197'),main=E('div','main197'),tools=E('div','actions197');
   row.dataset.row=k;row.classList.toggle('selected197',focus===k);row.classList.toggle('muted197',!on);
   const toggleTools=()=>{focus=k;expanded=expanded===k?null:k;drawRows();reselect(k)};
   const handle=B('',toggleTools),label=B('',toggleTools),toggle=B('',()=>{
    if(!saving&&toggleCard197(a,k)){changed(k);expanded=null;drawRows();reselect(k,'.switch197')}
   });
   handle.className='grip197';handle.disabled=!on;handle.setAttribute('aria-label',T('Przenieś|Move|Перемістити')+' · '+name(k));handle.append(tileIcon197('grip'));dragHandle(handle,row,k);
   label.className='name197';label.disabled=!on;label.append(tileIcon197(k),E('span','',name(k)));
   label.setAttribute('aria-expanded',String(on&&expanded===k));label.setAttribute('aria-controls','actions197_'+k);
   toggle.className='switch197';toggle.setAttribute('role','switch');toggle.setAttribute('aria-label',name(k));toggle.setAttribute('aria-checked',String(on));
   main.append(handle,label,toggle);row.append(main,tools);list.append(row);
   tools.id='actions197_'+k;tools.hidden=!on||expanded!==k;
   if(!on)continue;
   handle.onkeydown=label.onkeydown=e=>{
    if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();shift(k,active[i+(e.key==='ArrowUp'?-1:1)])}
   };
   for(const step of [-1,1]){
    const cls=step<0?'up197':'down197',other=active[i+step],arrow=B(step<0?'↑':'↓',()=>shift(k,other,'.'+cls));
    arrow.className=cls;arrow.disabled=!other;arrow.setAttribute('aria-label',name(k)+' · '+T(step<0?'Przenieś wyżej|Move up|Вище':'Przenieś niżej|Move down|Нижче'));tools.append(arrow)
   }
   if(D.sizes(k).length>1)for(const s of D.sizes(k)){
    const sizeButton=B(s,()=>{
     if(saving||D.size(a,k)===s||!D.resize(a,k,s))return;
     if(!initial.v.sizes[k]&&size(initial.v,k)===s)delete a.v.sizes[k];
     changed(k);drawRows();reselect(k,'[data-size="'+s+'"]')
    });
    sizeButton.dataset.size=s;sizeButton.setAttribute('aria-label',T('Rozmiar|Size|Розмір')+' '+s+' · '+name(k));sizeButton.setAttribute('aria-pressed',String(D.size(a,k)===s));tools.append(sizeButton)
   }
  }
  body.scrollTop=before
 }
 function openGallery(){
  if(!gallery)scroll=body.scrollTop;
  cancelDrag();gallery=true;back.replaceChildren(tileIcon197('back'),title);
  body.replaceChildren(E('h2','',T('Dodaj kafelek|Add a card|Додати картку')));gallery61(a,body,changed);refresh();
  back.focus({preventScroll:true})
 }
 function draw(returning=false){
  gallery=false;back.replaceChildren(tileIcon197('back'),T(fromPrefs?'Ekran główny i menu|Home screen and menu|Головний екран і меню':'Ekran główny|Home screen|Головний екран'));
  body.replaceChildren(E('h2','',title),caption,mini,E('p','hint197',T('Przeciągnij kafelek za uchwyt po lewej lub stuknij nazwę, żeby zmienić kolejność lub rozmiar.|Drag the handle on the left or tap a card name to change its position or size.|Перетягніть картку за ручку ліворуч або торкніться назви, щоб змінити порядок чи розмір.')),list,add);
  drawRows();body.scrollTop=returning?scroll:0;
  if(returning){if(focus&&rows.includes(focus))reselect(focus);else add.focus()}
 }
 dialog.classList.add('tiles197');dialog.setAttribute('aria-label',title);
 top.firstChild.hidden=true;top.prepend(back);close.setAttribute('aria-label',T('Anuluj|Cancel|Скасувати'));
 nav.hidden=preview.hidden=true;dialog.querySelector('#previewBtn62')?.remove();
 status.setAttribute('role','status');caption.append(E('span','',T('Podgląd układu|Layout preview|Перегляд макета')),status);
 undo.prepend(tileIcon197('undo'));saveBtn.textContent=T('Zapisz układ|Save layout|Зберегти макет');saveBtn.before(foot);foot.append(undo,saveBtn);
 saveBtn.onclick=()=>{
  if(!ready197()||saving||!dirty())return;
  const look={...state.look};
  if(!patch(a,look))return;
  if(a.driver&&!look.driver15?.on)driverOn(look);
  saving=dialog.inert=true;saveBtn.disabled=true;
  save({look},dialog,selected,'',null,null,null,()=>{saving=dialog.inert=false;refresh()})
 };
 dialog.oncancel=e=>{if(gallery||saving)e.preventDefault();if(gallery&&!saving)draw(true)};
 dialog.onclose=()=>{
  cancelDrag();dialog.inert=false;dialog.oncancel=dialog.onclose=null;dialog.removeAttribute('aria-label');dialog.classList.remove('tiles197');
  back.remove();top.firstChild.hidden=false;foot.after(saveBtn);foot.remove();body.replaceChildren();saveBtn.disabled=false;saveBtn.onclick=null;
  if(dialog.returnValue==='saved'){Timer21.apply(a.timer);window.Hub60?.place62();$('prefs').close()}
 };
 dialog.returnValue='';draw();dialog.showModal();if(target&&rows.includes(target))reselect(target)
}
function edit(tab='home',target){
 if(tab==='tiles197'){if(ready197()&&!dialog.open)tiles197(start(structuredClone(ui3())),target);return}
 const a=start(structuredClone(ui3()));a.tab=tab;if(tab==='planner'&&target==='enable659'){a.plannerChoice659=true;set(a.v.on,'plan',true);set(a.w.hidden,'plan',false)}saveBtn.textContent=['pay','planner'].includes(tab)?T('Zapisz|Save|Зберегти'):T('Zapisz układ|Save layout|Зберегти');const update=()=>{
 summary(a,preview);previewBtn.textContent='▦  '+T('Podgląd ekranu|Screen preview|Перегляд екрана')+'  ·  '+shown(a,true).length+'   ›';
 const link=body.querySelector('#editPay655');if(link)link.textContent=payLink655(a)
 };
 const previewBtn=B('',()=>screen62(a),'previewBtn62');dialog.querySelector('#previewBtn62')?.remove();nav.after(previewBtn);
 function draw(){
 body.replaceChildren();nav.replaceChildren();update();
 const gallery=a.tab==='gallery';preview.hidden=true;nav.hidden=gallery||a.tab==='profiles'||a.tab==='pay'||a.tab==='planner';
 top.firstChild.textContent=gallery?T('Dodaj kafelki|Add cards|Додати картки'):$('personal').textContent;
 if(a.tab==='planner'){top.firstChild.textContent=T('Grafik w kalendarzu|Schedule in calendar|Графік у календарі');plannerEditor658(a,body,update);body.scrollTop=0;return}
 if(a.tab==='pay'){top.firstChild.textContent=T('Wygląd karty wynagrodzenia|Pay card appearance|Вигляд картки зарплати');payEditor655(a,body,update,true);body.scrollTop=0;return}
 if(a.tab==='profiles'){
 top.firstChild.textContent=T('Profile pracy i skróty|Work profiles & shortcuts|Профілі й ярлики');
 body.append(E('p','hint40',T('Profil ustawia skróty Fajrant! i moduły pracy. Nie zmienia stawek ani kolejności kafelków.|Profiles set shortcuts and modules. Rates and card order stay unchanged.|Профіль змінює ярлики й модулі. Ставки та порядок карток зберігаються.')));
 presets40(a,body,()=>{a.dirty=false;draw()});quick(a,body,update);return
 }
 if(gallery){gallery61(a,body,update);body.append(B(T('Więcej ustawień|Advanced settings|Інші налаштування'),()=>{a.tab='settings';draw()},'advanced61'));body.scrollTop=0;return}
 
 for(const [id,text] of [['home','Kafelki|Cards|Картки'],['settings','Opcje|Options|Опції'],['quick','Fajrant!|Fajrant!|Fajrant!'],['order','Układ|Layout|Макет'],['preset','Zestawy|Presets|Набори']]){
 const b=B(T(text),()=>{a.tab=id;draw()},'page40_'+id);b.setAttribute('aria-pressed',a.tab===id);nav.append(b)
 }
 if(a.tab==='home'){
 const b=B(payLink655(a),()=>{set(a.v.on,'summary',true);sync(a);a.tab='settings';draw();body.querySelector('#payEditor655')?.scrollIntoView({block:'start'})},'editPay655');b.className='payEditLink655';body.append(b);
 gallery61(a,body,update)
 }if(a.tab==='settings')home(a,body,update);
 if(a.tab==='quick')quick(a,body,update);
 if(a.tab==='order')reorder(a,body,update);
 if(a.tab==='preset'){layoutsUI612(a,body,draw);window.Hub60?.profileButton(body);

 }
 body.scrollTop=0
 }
 saveBtn.onclick=()=>{
 if(a.tab==='pay'||a.tab==='planner'){const change=a.tab==='pay'?payPatch656(a):plannerPatch658(a);if(change===false)return;if(change===null){dialog.close('cancel');return}save(change,dialog);return}
 const l={...state.look};if(!patch(a,l))return;
 if(a.driver&&!l.driver15?.on)driverOn(l);
 save({look:l},dialog)
 };
 dialog.onclose=()=>{body.replaceChildren();if(dialog.returnValue==='saved'&&!['pay','planner'].includes(a.tab)){rememberLayout612(a);Timer21.apply(a.timer);window.Hub60?.place62();$('prefs').close()}};
 dialog.returnValue='';draw();dialog.showModal();
 if(target){const row=body.querySelector('[data-row="'+target+'"]');if(row){row.classList.add('focus40');row.scrollIntoView({block:'center'})}}
}
function driverOn(l){
 const id='v'+Date.now();l.driver15=l.driver15?{...l.driver15,on:true}:{on:true,active:id,logs:{},cars:[{id,name:T('Mój pojazd|My vehicle|Мій автомобіль'),rates:{km:0,job:0,base:0,pct:0}}]}
}
// Unified Studio uses the existing layout draft, not a second data model.
const unified144={
 begin:()=>start(structuredClone(ui3())),
 // Compute a read-only miniature without cloning the active job or serialising it for editing.
 previewKeys197:()=>{
  const u=ui3(),v=u.desk40?plannerLayout658(u.desk40):initial(u);
  return shown({v,w:W.work(),driver:!!state.look.driver15?.on,timer:Timer21.visible()},true).slice(0,2)
 },
 snapshot:layoutSnapshot612,
 restore:restoreLayout612,
 active:a=>shown(a),
 allowed:a=>ids.filter(k=>k!=='timer'&&k!=='plan'&&(!isDriver(k)||a.driver)),
 size:(a,k)=>extra62.includes(k)?'M':size(a.v,k),
 sizes:k=>extra62.includes(k)?['M']:['cal','driver','summary','chart','latest','leave'].includes(k)?['M','L']:['S','M','L'],
 move(a,k,target,after=false){const order=shown(a);if(k===target||!order.includes(k)||!order.includes(target))return false;order.splice(order.indexOf(k),1);order.splice(order.indexOf(target)+(after?1:0),0,k);a.v.custom=true;a.v.flow62=order;a.v.order=[...new Set([...order.filter(x=>!extra62.includes(x)),...a.v.order])];delete a.v.extra60;return true},
 resize(a,k,s){if(!this.sizes(k).includes(s)||extra62.includes(k)||!ids.includes(k))return false;a.v.sizes[k]=s;return true},
 toggle(a,k){if(!this.allowed(a).includes(k))return false;set(a.v.on,k,!a.v.on.includes(k));if(a.v.on.includes(k))set(a.v.fold,group(k),false);return true},
 preset(a,i){if(![0,1,2].includes(i))return false;layoutPreset612(a,i);return true},
 patch(a,l){if(stamp()!==a.rev||!valid(a.v))return false;sync(a);l.ui=a.u;return true},
 preview(a,cards){
  const real=new Map(Array.from($('cards').children).filter(n=>n.dataset.tile40&&!n.hidden).map(n=>[n.dataset.tile40,n]));
  cards.replaceChildren();cards.dataset.columns144=String(a.v.columns144||2);cards.dataset.dense144=String(!!a.v.dense144);
  for(const k of shown(a,true)){
   const current=k==='summary'?$('hero'):k==='cal'?$('calendarCard'):real.get(k);let copy;
   if(current){copy=current.cloneNode(true);copy.hidden=false;if(k==='summary')W.payCard655(copy,a.u,a.w);if(k==='cal'){copy.querySelector('.monthGrid660')?.remove();const grid=copy.querySelector('#grid');if(grid)grid.style.transform='';const viewport=copy.querySelector('#monthViewport660');if(viewport){viewport.style.minHeight='';delete viewport.dataset.sliding660;delete viewport.dataset.settle660}const panel=copy.querySelector('#plannerCard658');if(panel)panel.hidden=true;}}
   else{copy=E('section','tile40');copy.append(E('span','label40',symbol(k)+'  '+names[k]),E('strong','','—'),E('small','',T('Po zapisaniu układu|After saving layout|Після збереження макета')))}
   // Clone lives in a separate shadow root; no action handlers or embedded controls may run.
   copy.dataset.size40=this.size(a,k);copy.dataset.tile40=k;copy.inert=true;copy.removeAttribute('tabindex');cards.append(copy);
  }
  if(!cards.children.length)cards.append(E('p','',T('Wybierz kafelki|Pick cards|Виберіть картки')));
 }
};
$('personal').onclick=()=>edit();
return {unified144,canHold198,layout198,plannerVisible658,plannerLayout658,arrange62,names,layoutsUI612,layoutPreset612,restoreLayout612,layoutSnapshot612,rememberLayout612,recommend175,apply175,driverPay,valid,start,patch,paint,edit,quick,home,reorder,summary,presets40,terms,sync}
})();
