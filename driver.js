'use strict';
const Driver15=(()=>{
const T=loc312, tr=s=>T(...s.split('|')), el=(tag,t='',cls='')=>{let x=document.createElement(tag);x.textContent=t;x.className=cls;return x},
btn=(s,fn,id='')=>{let b=el('button',tr(s));b.type='button';b.onclick=fn;if(id)b.id=id;return b},
title=tr('Tryb kierowcy|Driver mode|Режим водія'),jobs=tr('Zlecenia|Jobs|Замовлення'),all=tr('Wszystkie pojazdy|All vehicles|Усі автомобілі'),invalid=tr('Sprawdź liczby i przebieg.|Check amounts and mileage.|Перевірте числа та пробіг.'),
card=el('section'),setup=btn('🚚 '+title,()=>settings(),'driverSetup'),mod=el('dialog'),content=el('div'),heading=el('b'),head=el('div','','row');
mod.id='driverModal';card.id='driverCard';card.hidden=true;head.append(heading,btn('×',()=>mod.close()));mod.append(head,content);document.body.append(mod);$('personal').after(setup);$('cards').before(card);
const heroText=$('hero').querySelector('small').textContent;
const canView=()=>{if(!masked)return true;alert(tr('Odkryj kwoty ikoną oka, aby edytować stawki.|Use the eye icon to show amounts before editing.|Покажіть суми за допомогою значка ока перед редагуванням.'));return false};
const zero=()=>({on:false,cars:[],logs:{},active:''}),data=()=>state.look.driver15||zero(),clone=()=>structuredClone(data()),key=(id,d)=>id+'_'+d,defaults=()=>({km:0,job:0,base:0,pct:0}),fresh=car=>({...car.rates,a:null,b:null,empty:0,n:0,value:0,extra:0,note:'',fuel:0,cost:0});
const ratesOk=r=>r&&['km','job','base','pct'].every(k=>integer(r[k],k==='pct'?10000:9999999));
const types=['repair','tow','rental','other'],names=['Usprawnienie|Roadside repair|Ремонт на місці','Holowanie|Towing|Буксирування','Wynajem|Rental|Оренда','Bez kategorii|Uncategorized|Без категорії'].map(tr);
const split=r=>r.counts?[...r.counts]:[0,0,0,r.n];
const countSum=a=>a.reduce((x,y)=>x+y,0);
const rowOk=r=>ratesOk(r)&&(r.counts===undefined||Array.isArray(r.counts)&&r.counts.length===4&&r.counts.every(n=>integer(n,9999))&&countSum(r.counts)===r.n)&&[r.a,r.b].every(v=>v===null||integer(v,99999999))&&(r.b===null||r.a!==null&&r.b>=r.a)&&integer(r.n,9999)&&(r.distance268===undefined||r.b===null&&integer(r.distance268,99999999))&&integer(r.empty,r.distance268??((r.b??r.a)-r.a))&&['extra','value','fuel','cost'].every(k=>integer(r[k],999999999))&&typeof r.note==='string'&&r.note.length<=300;
function valid(x){
 if(x===undefined)return true;
 if(!x||!Array.isArray(x.cars)||typeof x.on!=='boolean'||!x.logs||Array.isArray(x.logs)||typeof x.logs!=='object')return false;
 if(x.salaries!==undefined&&(!x.salaries||typeof x.salaries!=='object'||Array.isArray(x.salaries)||!Object.entries(x.salaries).every(([m,v])=>validDate(m+'-01')&&integer(v,999999999))))return false;
 const seen=new Set();
 for(const v of x.cars){
 if(!v||!/^v[0-9]+$/.test(v.id)||seen.has(v.id)||typeof v.name!=='string'||!v.name.trim()||v.name.length>55||!ratesOk(v.rates))return false;
 seen.add(v.id)
 }
 return seen.has(x.active)&&Object.entries(x.logs).every(([k,r])=>{const [id,d]=k.split('_');return seen.has(id)&&validDate(d)&&k===key(id,d)&&rowOk(r)})
}
function amount(r){
 const km=r.distance268??(r.b===null?0:r.b-r.a);
 return {...Object.fromEntries(split(r).map((v,i)=>[types[i],v])),km,paid:km-r.empty,jobs:r.n,pay:(km-r.empty)*r.km+r.n*r.job+r.base+Math.round(r.pct*r.value/10000)+r.extra,fuel:r.fuel,cost:r.cost}
}
const salary=(x,d)=>{const m=Object.keys(x.salaries||{}).filter(k=>k<=d.slice(0,7)).sort().pop();return m?x.salaries[m]:0};
const fixedDay=d=>data().on&&salary(data(),d)>0;
const fixedTitle=tr('Stała pensja|Fixed salary|Фіксована зарплата');
function payPanel(parent,s,pay){
 const panel=el('div','','salary17');
 panel.append(el('span',tr('Pensja netto|Net salary|Зарплата на руки')),el('strong',money(pay)));
 const g=el('div','','drvStats');
 for(const [unit,quantity,value] of [['km',s.km+' km',s.km?pay/s.km:null],['h',duration(s.minutes),s.minutes?pay*60/s.minutes:null]]){
 const item=el('div',quantity);item.append(el('b',value===null?'— / '+unit:money(Math.round(value))+' / '+unit));g.append(item)
 }
 panel.append(g,el('small',tr('Pełna pensja podzielona przez wpisane km i czas z Fajrant!|Full salary divided by logged distance and shift time.|Повна зарплата за внесеним пробігом і часом змін.')));parent.append(panel)
}
function totals(x,dateKey,id=''){
 const s={repair:0,tow:0,rental:0,other:0,km:0,paid:0,jobs:0,pay:0,fuel:0,cost:0,hour:0,minutes:0,count:0};
 for(const [k,r] of Object.entries(x.logs)){
 const [car,d]=k.split('_');if(id&&car!==id||!d.startsWith(dateKey))continue;
 for(const [name,n] of Object.entries(amount(r)))s[name]+=n;s.count++
 }
 // Only an all-vehicles month can be combined with a workplace payslip.
 if(!id&&dateKey.length===7){
  const z=Work30.summary(dateKey);
  s.hour=z.net;s.minutes=z.minutes;s.estimated=z.estimated;
  s.net=afterFuel284(z.net,salary(x,dateKey)?0:s.pay,s.cost)
 }
 return s
}
const find=x=>x.cars.find(c=>c.id===x.active);
function suggest(x,id,d){
 let last='',a=null;
 for(const [k,r] of Object.entries(x.logs)){let [car,date]=k.split('_');if(car===id&&date<d&&date>last&&r.b!==null){last=date;a=r.b}}
 return a
}
function blank(x,car,d){return {...fresh(car),a:suggest(x,car.id,d)}}
function store(x,dialog=null,photos=state.look.truckPics15,day=selected){
 if(busy||exiting)return;
 save({look:{...state.look,driver15:x,truckPics15:photos}},dialog,day)
}
function show(t){
 content.oninput=null;heading.textContent=t;content.replaceChildren();if(!mod.open)mod.showModal();mod.scrollTop=0
}
function field(parent,t,v,id,type='n'){
 const l=el('label',tr(t)),i=el('input');i.id='drv'+id;i.value=v??'';
 if(type==='text')i.maxLength=55;else if(type==='date'){i.type='date';i.value=v;i.min='1900-01-01';i.max='2099-12-31'}else i.inputMode=type==='i'?'numeric':'decimal';
 l.append(i);parent.append(l);if(type==='date')window.DateRoll667?.attach(i);return i
}
function num(i,whole=false,optional=false){
 const v=i.value.trim().replace(',','.');
 if(!v)return optional?null:0;
 if(!(whole?/^\d+$/:/^\d+([.]\d{1,2})?$/).test(v))return NaN;
 return Math.round(Number(v)*(whole?1:100))
}
function pair(parent){const p=el('div','','pair');parent.append(p);return p}
function rates(parent,r){
 const p=pair(parent),q=pair(parent);
 const inputs=[field(p,'zł / km|PLN / km|зл / км',r.km/100||'','km'),field(p,'zł / zlecenie|PLN / job|зл / замовлення',r.job/100||'','job'),field(q,'Dniówka (zł)|Daily pay (PLN)|Денна ставка (зл)',r.base/100||'','base'),field(q,'Prowizja (%)|Commission (%)|Комісія (%)',r.pct/100||'','pct')];
 return ()=>Object.fromEntries(['km','job','base','pct'].map((k,i)=>[k,num(inputs[i])]))
}
function image(parent,url){
 const i=el(url?'img':'span',url?'':'🚚','truckPic');if(url){i.src=url;i.alt=''}parent.append(i)
}
function choose(parent,x,fn){
 const s=el('select');s.setAttribute('aria-label',title);
 for(const c of x.cars)s.add(new Option(c.name,c.id));s.value=x.active;s.onchange=()=>fn(s.value);parent.append(s)
}
function settings(add=false){
 if(!canView())return;
 const x=clone(),car=add?null:find(x);show(title);
 const id=car?.id||'v'+Date.now(),pics={...state.look.truckPics15};
 if(car){
 const p=pair(content);choose(p,x,v=>{x.active=v;store(x,mod)});
 p.append(btn('+ Pojazd|+ Vehicle|+ Авто',()=>settings(true),'newVehicle'))
 }
 const name=field(content,'Nazwa lub rejestracja|Name or plate|Назва або номер',car?.name||'','Name','text');
 name.placeholder='Iveco · GD 12345';
 const preview=el('div','','drvPicture'),file=el('input');file.type='file';file.accept='image/*';file.hidden=true;file.id='truckFile';
 const pic=()=>{preview.replaceChildren();image(preview,pics[id]);preview.append(btn('Zdjęcie|Photo|Фото',()=>file.click()));if(pics[id])preview.append(btn('Usuń|Remove|Видалити',()=>{delete pics[id];pic()}))};pic();content.append(preview,file,el('small',tr('Zdjęcie pozostaje na urządzeniu i w kopii JSON.|Photo stays on this device and in JSON backups.|Фото зберігається на пристрої та в копії JSON.')));
 const ok=btn('Zapisz i włącz|Save and enable|Зберегти й увімкнути',()=>{
 const v={id,name:name.value.trim(),rates:mode.value==='fixed'?(car?.rates||defaults()):read()};
 if(!v.name||!ratesOk(v.rates))return alert(tr('Wpisz nazwę i sprawdź stawki.|Enter a name and check rates.|Вкажіть назву і перевірте ставки.'));
 const pay=mode.value==='fixed'?num(salaryInput):0;
 if(!integer(pay,999999999)||mode.value==='fixed'&&!pay)return alert(tr('Wpisz pensję netto.|Enter net salary.|Вкажіть чисту зарплату.'));
 if(pay!==salary(x,m))x.salaries={...x.salaries,[m]:pay};
 if(car)Object.assign(car,v);else if(!x.cars.some(c=>c.id===id))x.cars.push(v);
 x.active=id;x.on=true;store(x,mod,pics)
 },'drvEnable');
 file.onchange=async()=>{
 if(!file.files[0])return;ok.disabled=true;const u=URL.createObjectURL(file.files[0]);
 try{const img=new Image();img.src=u;await img.decode();const cv=el('canvas'),s=Math.min(1,640/Math.max(img.width,img.height));cv.width=Math.max(1,img.width*s);cv.height=Math.max(1,img.height*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);pics[id]=cv.toDataURL('image/jpeg',.78);pic()}
 catch{alert(tr('Wybierz inne zdjęcie.|Choose another photo.|Виберіть інше фото.'))}finally{URL.revokeObjectURL(u);ok.disabled=false}
 };
 const m=selected.slice(0,7),prior=salary(x,m),mode=el('select'),group=el('label',tr('Rozliczenie od miesiąca|Pay starting in|Оплата з місяця')+' · '+monthLabel(m));
 mode.id='drvMode';mode.add(new Option(fixedTitle,'fixed'));mode.add(new Option(tr('Według stawek|Variable rates|За ставками'),'variable'));
 mode.value=prior||!x.cars.length?'fixed':'variable';group.append(mode);content.append(group);
 const fixed=el('div'),variable=el('div');content.append(fixed,variable);
 const salaryInput=field(fixed,'Pensja miesięczna netto (zł)|Monthly net salary (PLN)|Місячна зарплата на руки (зл)',prior?prior/100:'','Salary');
 fixed.append(el('small',tr('Jedna pensja dla wszystkich pojazdów od tego miesiąca do kolejnej zmiany. Zlecenia nie zwiększają pensji. Godziny dodawaj przez Fajrant!|One salary across all vehicles until changed. Jobs do not increase salary. Use the center button for hours.|Одна зарплата на всі авто до наступної зміни. Замовлення її не збільшують. Години вносьте центральною кнопкою.')));
 mode.onchange=()=>{variable.hidden=mode.value==='fixed';fixed.hidden=!variable.hidden};mode.onchange();
 variable.append(el('h3',tr('Stawki netto dla nowych dni|Net rates for new days|Чисті ставки для нових днів')),el('p',tr('Składniki sumują się. Zostaw puste pola, których nie używasz. Godziny wpisuj przez przycisk Fajrant!|Rates are added. Leave unused fields blank. Log hours with the central button.|Ставки додаються. Зайві поля залиште порожніми. Години вносьте центральною кнопкою.')));
 const read=rates(variable,car?.rates||defaults());ok.className='primary';content.append(ok);
 if(car&&x.on)content.append(btn('Ukryj tryb bez usuwania danych|Hide mode and keep data|Приховати режим і зберегти дані',()=>{x.on=false;store(x,mod)},'drvOff'))
}
function counters(parent,counts,change){
 const total=el('div','','drvSum16'),sum=el('b'),items=[];
 total.append(el('span',jobs),sum);parent.append(total);
 names.forEach((name,j)=>{
  if(j===3&&(parent===card||!counts[3]))return;
  const line=el('div','','drvCount'),v=el('b'),id=types[j]+(parent===card?'':'Edit');
  const minus=btn('−',()=>change(j,-1),'minus'+id),plus=btn('+',()=>change(j,1),'plus'+id);
  minus.setAttribute('aria-label','− '+name);plus.setAttribute('aria-label','+ '+name);
  line.append(el('span',name),minus,v,plus);parent.append(line);items.push({j,v,minus,plus})
 });
 if(counts[3]&&parent===card)parent.append(el('small',names[3]+' · '+counts[3]+' · '+tr('Edytuj we wpisie dnia|Edit in day entry|Змінити в записі дня')));
 function refresh(){
  const n=countSum(counts);sum.textContent=String(n);
  for(const {j,v,minus,plus} of items){v.textContent=counts[j];minus.disabled=!counts[j];plus.disabled=n>=9999}
 }
 refresh();return refresh
}
function breakdown(v){return types.map((k,i)=>v[k]?names[i]+' '+v[k]:'').filter(Boolean).join(' · ')}
function edit(d=selected,id=data().active){
 if(!canView())return;
 const x=clone(),car=x.cars.find(v=>v.id===id),k=key(id,d),old=x.logs[k],r=old||blank(x,car,d);
 show(car.name);
 const fixed=salary(x,d),picker=field(content,'Data wpisu|Entry date|Дата запису',d,'Date','date');
 let dirty=false;
 picker.onchange=()=>{
 const next=picker.value;
 if(!validDate(next)||next===d||dirty&&!confirm(tr('Zmienić dzień i odrzucić niezapisane zmiany?|Discard unsaved edits and switch day?|Відкинути незбережені зміни й змінити день?'))){picker.value=d;return}
 edit(next,id)
 };
 const p=pair(content),a=field(p,'Stan początkowy|Start odometer|На початку',r.a,'a','i'),b=field(p,'Stan końcowy|End odometer|Наприкінці',r.b,'b','i');
 const counts=split(r);
 if(r.distance268)content.append(el('small',tr('Dystans bez licznika|Distance without odometer|Відстань без одометра')+' · '+r.distance268+' km. '+tr('Podanie obu stanów licznika zastąpi dystans.|Entering both readings replaces the distance.|Обидва показники замінять відстань.')));
 if(!old&&r.a!==null)content.append(el('small',tr('Początek z ostatniego zapisu. Sprawdź licznik.|Start from the last entry. Check the odometer.|Початок з останнього запису. Перевірте одометр.')));
 const q=pair(content),empty=field(q,'Niepłatne km|Unpaid km|Неоплачені км',r.empty||'','empty','i'),kmText=el('p');q.append(kmText);
 const change=counters(content,counts,(j,i)=>{dirty=true;counts[j]+=i;change();update()});
 let value,extra,read;
 if(!fixed){
 const g=pair(content);value=field(g,'Obrót do prowizji (zł)|Commission basis (PLN)|База комісії (зл)',r.value/100||'','value'),extra=field(g,'Kwota ręczna (zł)|Extra pay (PLN)|Доплата (зл)',r.extra/100||'','extra');
 const det=el('details');det.append(el('summary',tr('Stawki na ten dzień|Rates for this day|Ставки на цей день')));content.append(det);
 read=rates(det,r);
 }
 const f=pair(content),fuel=field(f,'Tankowanie (l)|Refuel (l)|Заправка (л)',r.fuel/100||'','fuel'),cost=field(f,'Koszt paliwa (zł)|Fuel cost (PLN)|Вартість пального (зл)',r.cost/100||'','cost');
 const note=field(content,'Trasa / notatka|Route / note|Маршрут / примітка',r.note,'note','text');note.maxLength=300;
 const label=el('b','','drvResult'),ok=btn('Zapisz dzień|Save day|Зберегти день',()=>{const v=update();if(!v)return;x.logs[k]=v;store(x,mod,undefined,d)},'drvSave');ok.className='primary';
 if(!fixed) content.append(el('small',tr('Stawki i kwota ręczna sumują się. Paliwo pokazujemy osobno. Dniówka raz na pojazd i dzień.|Rates and extra pay add up. Fuel is separate. Daily pay applies once per vehicle per day.|Ставки та доплата додаються. Пальне окремо. Денна ставка один раз за авто на день.')),label,ok);
 else content.append(label,ok)
 if(old)content.append(btn('Usuń dzień pojazdu|Delete vehicle day|Видалити день авто',()=>{if(confirm(tr('Usunąć ten wpis kierowcy?|Delete this driver entry?|Видалити запис водія?'))){delete x.logs[k];store(x,mod,undefined,d)}},'drvDelete'));
 function update(){
 const v={...r,...(fixed?{}:read()),a:num(a,true,true),b:num(b,true,true),empty:num(empty,true),counts:[...counts],n:countSum(counts),value:fixed?r.value:num(value),extra:fixed?r.extra:num(extra),fuel:num(fuel),cost:num(cost),note:note.value};
 if(v.b!==null)delete v.distance268;
 const validRow=rowOk(v);ok.disabled=!validRow;
 kmText.textContent=validRow?amount(v).paid+' '+tr('km płatnych|paid km|оплачуваних км'):'';
 label.textContent=validRow&&fixed?amount(v).km+' km · '+jobs+' '+v.n:validRow?tr('Za jazdę i zlecenia · |Driver pay · |Дохід водія · ')+money(amount(v).pay):invalid;return validRow?v:null
 }
 if(fixed)q.hidden=true;
 content.oninput=e=>{if(e.target!==picker)dirty=true;update()};update()
}
function stats(parent,s,fixed=0){
 const g=el('div','','drvStats');
 for(const [l,v] of [['Przebieg|Distance|Пробіг',s.km+' km'],['Płatne|Paid|Оплачено',s.paid+' km'],[jobs,s.jobs],['Kierowca|Driver|Водій',money(s.pay)]]){if(fixed&&(l.startsWith("Płatne")||l.startsWith("Kierowca")))continue;const e=el('div',tr(l));e.append(el('b',String(v)));g.append(e)}parent.append(g);
 const detail=el('div','','drvBreak16');
 types.forEach((k,i)=>{if(i===3&&!s[k])return;const line=el('div');line.append(el('span',names[i]),el('b',String(s[k])));detail.append(line)});parent.append(detail)
}
const num15=n=>n.toLocaleString(appLang312,{maximumFractionDigits:1});
function afterFuel284(net,trips,cost){return net==null?null:net+trips-cost}
const netLabel284=tr('Wynagrodzenie netto|Net pay|Зарплата нетто');
function net284(s,n){return s.estimated&&!masked?'≈ '+money(n):money(n)}
function total284(s){
 const label=s.cost?tr('Po odjęciu paliwa, bez napiwków|After fuel, excluding tips|Після пального, без чайових'):tr('Łącznie bez napiwków|Total excluding tips|Разом без чайових');
 return label+' · '+net284(s,s.net)
}
function history(){
 const x=data(),m=selected.slice(0,7);show(monthLabel(m));
 const list=el('div'),sel=el('select');sel.add(new Option(all,''));for(const c of x.cars)sel.add(new Option(c.name,c.id));content.append(sel,list);
 function draw(){
 const id=sel.value,s=totals(x,m,id),prev=totals(x,move(m+'-01',-1).slice(0,7),id);list.replaceChildren();const fixed=salary(x,m);if(fixed&&!id)payPanel(list,s,s.hour);stats(list,s,fixed);
 list.append(el('p',tr('Poprzedni miesiąc|Last month|Минулий місяць')+' · '+prev.km+' km · '+jobs+' '+prev.jobs+(fixed||salary(x,move(m+'-01',-1))?'':' · '+money(prev.pay))),el('p',tr('Paliwo|Fuel|Пальне')+' · '+s.fuel/100+' l · '+money(s.cost)));
 const daily=new Map();
 for(const [k,r] of Object.entries(x.logs)){const [v,d]=k.split('_');if(d.startsWith(m)&&(!id||v===id))daily.set(d,(daily.get(d)||0)+amount(r).pay)}
 if(daily.size){
 const best=[...daily].sort((a,b)=>b[1]-a[1])[0];
 list.append(el('p',tr('Średnio dziennie|Daily average|У середньому за день')+' · '+num15(s.km/daily.size)+' km · '+jobs+' '+num15(s.jobs/daily.size)));if(!fixed)list.append(el('p',tr('Najlepszy dzień za jazdę|Best driving day|Найкращий день водія')+' · '+best[0]+' · '+money(best[1])));
 }
 if(!id&&!fixed)list.append(el('p',netLabel284+' · '+net284(s,s.hour)));
 if(!id&&(!fixed||s.cost))list.append(el('b',total284(s)));
 for(const k of Object.keys(x.logs).filter(k=>k.split('_')[1].startsWith(m)).sort((a,b)=>b.split('_')[1].localeCompare(a.split('_')[1]))){
 const [car,d]=k.split('_');if(id&&car!==id)continue;const r=x.logs[k],v=amount(r);
 const row=btn('',()=>edit(d,car));row.textContent=d.slice(8)+' · '+x.cars.find(c=>c.id===car).name+' · '+v.km+' km · '+jobs+' '+v.jobs+(fixed?'':' · '+money(v.pay))+(!masked&&r.note?' — '+r.note:'');if(v.jobs)row.append(el('small',breakdown(v)));list.append(row)
 }
 }
 sel.onchange=draw;draw()
}
function skin(){
 const line=card.querySelector('.drvPicture');
 if(!line||card.hidden)return;
 const i=classic?Number(document.body.dataset.art):theme+26;
 line.querySelector('.driverArt18')?.remove();
 line.classList.toggle('scenic18',!!i);
 card.classList.toggle('tinted18',!!i);
 if(!i)return;
 const layer=el('div','','driverArt18');layer.setAttribute('aria-hidden','true');
 layer.innerHTML=classic?classicArt33(i):scene(theme,'card');
 window.Energy41?.queue();
 accent01(layer,i);Fit032.apply(layer.firstElementChild,Fit032.canonical(i));line.prepend(layer)
}
function home(){
 const x=data(),car=find(x);$('hero').querySelector('small').textContent=x.on?tr('Z GODZIN · BEZ NAPIWKÓW|HOURLY PAY · NO TIPS|ПОГОДИННО · БЕЗ ЧАЙОВИХ'):heroText;card.hidden=!x.on;card.replaceChildren();if(!x.on||!car)return;
 const d=selected,fixed=salary(x,d),k=key(car.id,d),r=x.logs[k]||blank(x,car,d),s=totals(x,d.slice(0,7)),line=el('div','','drvPicture');
 if(fixed){$('hero').querySelector('small').textContent=tr('STAŁA PENSJA NETTO|NET SALARY|ЧИСТА ЗАРПЛАТА');$('total').textContent=net284(s,s.hour)}
 image(line,state.look.truckPics15?.[car.id]);const name=el('div');name.append(el('b',car.name),el('small',date(d).toLocaleDateString(appLang312,{day:'numeric',month:'long'})));line.append(name,btn('⚙',()=>settings(),'drvConfig'));card.append(line);
 $('drvConfig').setAttribute('aria-label',title);skin();
 if(x.cars.length>1)choose(card,x,v=>{const copy=clone();copy.active=v;store(copy)});
 counters(card,split(r),(j,i)=>{
 if(busy)return;const copy=clone(),counts=split(r);counts[j]+=i;const n=countSum(counts);if(counts[j]<0||n>9999)return;
 if(!n&&!r.distance268&&r.a===null&&r.b===null&&!r.value&&!r.extra&&!r.note&&!r.fuel&&!r.cost&&!r.other215){
 if(!fixed&&r.base&&!confirm(tr('Usunąć pusty dzień razem z dniówką?|Remove the empty day and daily pay?|Видалити порожній день з денною ставкою?')))return;
 delete copy.logs[k]
 }
 else copy.logs[k]={...r,n,counts};store(copy)
 });
 const today=amount(r);
 const open=btn('',()=>edit(),'drvDay');open.textContent=(x.logs[k]?today.km+' km · '+(fixed?'':money(today.pay)+' · '):'')+tr('Wpis dnia|Day entry|Запис дня')+' ›';card.append(open);
 const month=btn('',history,'drvMonth');month.textContent=monthLabel(d.slice(0,7))+' · '+all+' ›';card.append(month);if(fixed)payPanel(card,s,s.hour);stats(card,s,fixed);
 if(!fixed||s.cost)card.append(el('div',total284(s),'drvTotal'))
}
return {afterFuel284,settings,blank,history,fixedDay,salary,valid,home,totals,amount,skin,edit}
})();