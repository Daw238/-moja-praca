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
const rowOk=r=>ratesOk(r)&&(r.counts===undefined||Array.isArray(r.counts)&&r.counts.length===4&&r.counts.every(n=>integer(n,9999))&&countSum(r.counts)===r.n)&&[r.a,r.b].every(v=>v===null||integer(v,99999999))&&(r.b===null||r.a!==null&&r.b>=r.a)&&integer(r.n,9999)&&integer(r.empty,(r.b??r.a)-r.a)&&['extra','value','fuel','cost'].every(k=>integer(r[k],999999999))&&typeof r.note==='string'&&r.note.length<=300;
function valid(x){
 if(x===undefined)return true;
 if(!x||!Array.isArray(x.cars)||typeof x.on!=='boolean'||!x.logs||Array.isArray(x.logs)||typeof x.logs!=='object')return false;
 const seen=new Set();
 for(const v of x.cars){
 if(!v||!/^v[0-9]+$/.test(v.id)||seen.has(v.id)||typeof v.name!=='string'||!v.name.trim()||v.name.length>55||!ratesOk(v.rates))return false;
 seen.add(v.id)
 }
 return seen.has(x.active)&&Object.entries(x.logs).every(([k,r])=>{const [id,d]=k.split('_');return seen.has(id)&&validDate(d)&&k===key(id,d)&&rowOk(r)})
}
function amount(r){
 const km=r.b===null?0:r.b-r.a;
 return {...Object.fromEntries(split(r).map((v,i)=>[types[i],v])),km,paid:km-r.empty,jobs:r.n,pay:(km-r.empty)*r.km+r.n*r.job+r.base+Math.round(r.pct*r.value/10000)+r.extra,fuel:r.fuel,cost:r.cost}
}
function totals(x,dateKey,id=''){
 const s={repair:0,tow:0,rental:0,other:0,km:0,paid:0,jobs:0,pay:0,fuel:0,cost:0,hour:0,count:0};
 for(const [k,r] of Object.entries(x.logs)){
 const [car,d]=k.split('_');if(id&&car!==id||!d.startsWith(dateKey))continue;
 for(const [name,n] of Object.entries(amount(r)))s[name]+=n;s.count++
 }
 for(const row of state.rows)for(const p of parts(row))if(p.d.startsWith(dateKey))s.hour+=p.pay;
 return s
}
const find=x=>x.cars.find(c=>c.id===x.active);
function suggest(x,id,d){
 let last='',a=null;
 for(const [k,r] of Object.entries(x.logs)){let [car,date]=k.split('_');if(car===id&&date<d&&date>last&&r.b!==null){last=date;a=r.b}}
 return a
}
function blank(x,car,d){return {...fresh(car),a:suggest(x,car.id,d)}}
function store(x,dialog=null,photos=state.look.truckPics15){
 if(busy||exiting)return;
 save({look:{...state.look,driver15:x,truckPics15:photos}},dialog)
}
function show(t){
 heading.textContent=t;content.replaceChildren();if(!mod.open)mod.showModal();mod.scrollTop=0
}
function field(parent,t,v,id,type='n'){
 const l=el('label',tr(t)),i=el('input');i.id='drv'+id;i.value=v??'';
 if(type==='text')i.maxLength=55;else if(type==='date')i.type='date';else i.inputMode=type==='i'?'numeric':'decimal';
 l.append(i);parent.append(l);return i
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
 const v={id,name:name.value.trim(),rates:read()};
 if(!v.name||!ratesOk(v.rates))return alert(tr('Wpisz nazwę i sprawdź stawki.|Enter a name and check rates.|Вкажіть назву і перевірте ставки.'));
 if(car)Object.assign(car,v);else if(!x.cars.some(c=>c.id===id))x.cars.push(v);
 x.active=id;x.on=true;store(x,mod,pics)
 },'drvEnable');
 file.onchange=async()=>{
 if(!file.files[0])return;ok.disabled=true;const u=URL.createObjectURL(file.files[0]);
 try{const img=new Image();img.src=u;await img.decode();const cv=el('canvas'),s=Math.min(1,640/Math.max(img.width,img.height));cv.width=Math.max(1,img.width*s);cv.height=Math.max(1,img.height*s);cv.getContext('2d').drawImage(img,0,0,cv.width,cv.height);pics[id]=cv.toDataURL('image/jpeg',.78);pic()}
 catch{alert(tr('Wybierz inne zdjęcie.|Choose another photo.|Виберіть інше фото.'))}finally{URL.revokeObjectURL(u);ok.disabled=false}
 };
 content.append(el('h3',tr('Stawki netto dla nowych dni|Net rates for new days|Чисті ставки для нових днів')),el('p',tr('Składniki sumują się. Zostaw puste pola, których nie używasz. Godziny wpisuj przez przycisk Fajrant!|Rates are added. Leave unused fields blank. Log hours with the central button.|Ставки додаються. Зайві поля залиште порожніми. Години вносьте центральною кнопкою.')));
 const read=rates(content,car?.rates||defaults());ok.className='primary';content.append(ok);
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
 show(car.name+' · '+d.slice(8)+'.'+d.slice(5,7));
 const p=pair(content),a=field(p,'Stan początkowy|Start odometer|На початку',r.a,'a','i'),b=field(p,'Stan końcowy|End odometer|Наприкінці',r.b,'b','i');
 const counts=split(r);
 if(!old&&r.a!==null)content.append(el('small',tr('Początek z ostatniego zapisu. Sprawdź licznik.|Start from the last entry. Check the odometer.|Початок з останнього запису. Перевірте одометр.')));
 const q=pair(content),empty=field(q,'Niepłatne km|Unpaid km|Неоплачені км',r.empty||'','empty','i'),kmText=el('p');q.append(kmText);
 const change=counters(content,counts,(j,i)=>{counts[j]+=i;change();update()});
 const g=pair(content),value=field(g,'Obrót do prowizji (zł)|Commission basis (PLN)|База комісії (зл)',r.value/100||'','value'),extra=field(g,'Kwota ręczna (zł)|Extra pay (PLN)|Доплата (зл)',r.extra/100||'','extra');
 const det=el('details');det.append(el('summary',tr('Stawki na ten dzień|Rates for this day|Ставки на цей день')));content.append(det);
 const read=rates(det,r);
 const f=pair(content),fuel=field(f,'Tankowanie (l)|Refuel (l)|Заправка (л)',r.fuel/100||'','fuel'),cost=field(f,'Koszt paliwa (zł)|Fuel cost (PLN)|Вартість пального (зл)',r.cost/100||'','cost');
 const note=field(content,'Trasa / notatka|Route / note|Маршрут / примітка',r.note,'note','text');note.maxLength=300;
 const label=el('b','','drvResult'),ok=btn('Zapisz dzień|Save day|Зберегти день',()=>{const v=update();if(!v)return;x.logs[k]=v;store(x,mod)},'drvSave');ok.className='primary';
 content.append(el('small',tr('Stawki i kwota ręczna sumują się. Paliwo pokazujemy osobno. Dniówka raz na pojazd i dzień.|Rates and extra pay add up. Fuel is separate. Daily pay applies once per vehicle per day.|Ставки та доплата додаються. Пальне окремо. Денна ставка один раз за авто на день.')),label,ok);
 if(old)content.append(btn('Usuń dzień pojazdu|Delete vehicle day|Видалити день авто',()=>{if(confirm(tr('Usunąć ten wpis kierowcy?|Delete this driver entry?|Видалити запис водія?'))){delete x.logs[k];store(x,mod)}},'drvDelete'));
 function update(){
 const v={...read(),a:num(a,true,true),b:num(b,true,true),empty:num(empty,true),counts:[...counts],n:countSum(counts),value:num(value),extra:num(extra),fuel:num(fuel),cost:num(cost),note:note.value};
 const validRow=rowOk(v);ok.disabled=!validRow;
 kmText.textContent=validRow?amount(v).paid+' '+tr('km płatnych|paid km|оплачуваних км'):'';
 label.textContent=validRow?tr('Za jazdę i zlecenia · |Driver pay · |Дохід водія · ')+money(amount(v).pay):invalid;return validRow?v:null
 }
 content.oninput=update;mod.addEventListener('close',()=>content.oninput=null,{once:true});update()
}
function stats(parent,s){
 const g=el('div','','drvStats');
 for(const [l,v] of [['Przebieg|Distance|Пробіг',s.km+' km'],['Płatne|Paid|Оплачено',s.paid+' km'],[jobs,s.jobs],['Kierowca|Driver|Водій',money(s.pay)]]){const e=el('div',tr(l));e.append(el('b',String(v)));g.append(e)}parent.append(g);
 const detail=el('div','','drvBreak16');
 types.forEach((k,i)=>{if(i===3&&!s[k])return;const line=el('div');line.append(el('span',names[i]),el('b',String(s[k])));detail.append(line)});parent.append(detail)
}
const num15=n=>n.toLocaleString(appLang312,{maximumFractionDigits:1});
function history(){
 const x=data(),m=selected.slice(0,7);show(monthLabel(m));
 const list=el('div'),sel=el('select');sel.add(new Option(all,''));for(const c of x.cars)sel.add(new Option(c.name,c.id));content.append(sel,list);
 function draw(){
 const id=sel.value,s=totals(x,m,id),prev=totals(x,move(m+'-01',-1).slice(0,7),id);list.replaceChildren();stats(list,s);
 list.append(el('p',tr('Poprzedni miesiąc|Last month|Минулий місяць')+' · '+prev.km+' km · '+jobs+' '+prev.jobs+' · '+money(prev.pay)),el('p',tr('Paliwo|Fuel|Пальне')+' · '+s.fuel/100+' l · '+money(s.cost)));
 const daily=new Map();
 for(const [k,r] of Object.entries(x.logs)){const [v,d]=k.split('_');if(d.startsWith(m)&&(!id||v===id))daily.set(d,(daily.get(d)||0)+amount(r).pay)}
 if(daily.size){
 const best=[...daily].sort((a,b)=>b[1]-a[1])[0];
 list.append(el('p',tr('Średnio dziennie|Daily average|У середньому за день')+' · '+num15(s.km/daily.size)+' km · '+jobs+' '+num15(s.jobs/daily.size)),el('p',tr('Najlepszy dzień za jazdę|Best driving day|Найкращий день водія')+' · '+best[0]+' · '+money(best[1])));
 }
 if(!id)list.append(el('p',tr('Godziny z Fajranto|Fajranto shifts|Зміни Fajranto')+' · '+money(s.hour)),el('b',tr('Łącznie bez napiwków|Total excluding tips|Разом без чайових')+' · '+money(s.pay+s.hour)));
 for(const k of Object.keys(x.logs).filter(k=>k.split('_')[1].startsWith(m)).sort((a,b)=>b.split('_')[1].localeCompare(a.split('_')[1]))){
 const [car,d]=k.split('_');if(id&&car!==id)continue;const r=x.logs[k],v=amount(r);
 const row=btn('',()=>edit(d,car));row.textContent=d.slice(8)+' · '+x.cars.find(c=>c.id===car).name+' · '+v.km+' km · '+jobs+' '+v.jobs+' · '+money(v.pay)+(!masked&&r.note?' — '+r.note:'');if(v.jobs)row.append(el('small',breakdown(v)));list.append(row)
 }
 }
 sel.onchange=draw;draw()
}
function home(){
 const x=data(),car=find(x);$('hero').querySelector('small').textContent=x.on?tr('Z GODZIN · BEZ NAPIWKÓW|HOURLY PAY · NO TIPS|ПОГОДИННО · БЕЗ ЧАЙОВИХ'):heroText;card.hidden=!x.on;card.replaceChildren();if(!x.on||!car)return;
 const d=selected,k=key(car.id,d),r=x.logs[k]||blank(x,car,d),s=totals(x,d.slice(0,7)),line=el('div','','drvPicture');
 image(line,state.look.truckPics15?.[car.id]);const name=el('div');name.append(el('b',car.name),el('small',date(d).toLocaleDateString(appLang312,{day:'numeric',month:'long'})));line.append(name,btn('⚙',()=>settings(),'drvConfig'));card.append(line);
 if(x.cars.length>1)choose(card,x,v=>{const copy=clone();copy.active=v;store(copy)});
 counters(card,split(r),(j,i)=>{
 if(busy)return;const copy=clone(),counts=split(r);counts[j]+=i;const n=countSum(counts);if(counts[j]<0||n>9999)return;
 if(!n&&r.a===null&&r.b===null&&!r.value&&!r.extra&&!r.note&&!r.fuel&&!r.cost){
 if(r.base&&!confirm(tr('Usunąć pusty dzień razem z dniówką?|Remove the empty day and daily pay?|Видалити порожній день з денною ставкою?')))return;
 delete copy.logs[k]
 }
 else copy.logs[k]={...r,n,counts};store(copy)
 });
 const today=amount(r);
 const open=btn('',()=>edit(),'drvDay');open.textContent=(x.logs[k]?today.km+' km · '+money(today.pay)+' · ':'')+tr('Wpis dnia|Day entry|Запис дня')+' ›';card.append(open);
 const month=btn('',history,'drvMonth');month.textContent=monthLabel(d.slice(0,7))+' · '+all+' ›';card.append(month);stats(card,s);
 card.append(el('div',tr('Razem z godzinówką, bez napiwków|With hourly pay, excluding tips|З погодинною оплатою без чайових')+' · '+money(s.pay+s.hour),'drvTotal'))
}
return {valid,home,totals,amount}
})();
