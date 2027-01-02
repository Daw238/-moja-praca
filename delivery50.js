'use strict';
window.Delivery50=(()=>{
const t=s=>loc312(...s.split('|')),title=t('🍕 Dostawca jedzenia|🍕 Food delivery|🍕 Доставка їжі');
const trips=t('Wyjazdy|Trips|Виїзди'),orders=t('Zamówienia|Orders|Замовлення'),tips=t('Napiwki|Tips|Чайові'),close=t('Zamknij|Close|Закрити'),ok=t('Zapisz|Save|Зберегти');
const el=(tag,txt='',cls='')=>{let e=document.createElement(tag);e.className=cls;e.textContent=txt;return e};
function button(txt,fn,id){const b=el('button',txt);b.type='button';b.onclick=fn;if(id)b.id=id;return b}
function row(...nodes){const r=el('div','','row row50');r.append(...nodes);return r}
function input(parent,label,id,value='',type='text'){
 const l=el('label',label),x=el('input');x.id=id;x.type=type;x.value=value;if(type==='text')x.inputMode='decimal';l.append(x);parent.append(l);if(['date','month','time'].includes(type))window.DateRoll667?.attach(x,type==='time');return x
}
const defaults=()=>({on:true,own:false,km:false,cash:false,per:0,perKm:0,fuel:0,price:0,logs:{}});
const blank=()=>({events:[],km:0,kmPay:0,cost:0,float:0,received:0,held:0});
const cfg=()=>state.look.work30?.delivery50,dayLog=()=>cfg()?.logs[selected]||blank();
const bad=t('Sprawdź wpisane wartości. Użyj liczb dodatnich lub zera.|Check values. Use nonnegative numbers.|Перевірте дані. Введіть невід’ємні числа.');
function valid(c){
 if(!c||!['on','km','own','cash'].every(k=>typeof c[k]==='boolean')||!['per','perKm','fuel','price'].every(k=>integer(c[k],999999))||!c.logs||typeof c.logs!=='object'||Array.isArray(c.logs))return false;
 return Object.entries(c.logs).every(([d,l])=>validDate(d)&&l&&['km','kmPay','cost','float','received','held'].every(k=>integer(l[k],999999999))&&Array.isArray(l.events)&&l.events.length<=5000&&l.events.every(e=>Array.isArray(e)&&e.length===6&&integer(e[0]+1,1440)&&integer(e[1],1)&&integer(e[2],9999)&&e.slice(3).every(n=>integer(n,999999999))))
}
function sum(l){
 let a={trips:0,orders:0,tip:0,card:0,km:l.km/100,pay:l.kmPay,cost:l.cost};
 for(const [,n,q,c,b,p] of l.events){a.trips+=n;a.orders+=q;a.tip+=c+b;a.card+=b;a.pay+=p}
 return a
}
function month(c,k){
 const a=sum(blank());
 for(const [d,l] of Object.entries(c.logs))if(d.startsWith(k)){const x=sum(l);for(const n in a)a[n]+=x[n]}
 return a
}
const line=()=>{const a=sum(dayLog());return a.trips+' ×  ·  '+a.orders+' 🍕  ·  '+money(a.tip)};
const dialog=el('dialog');dialog.id='delDialog50';document.body.append(dialog);
const card=el('section');card.id='food50';
let revision;
function modal(name){
 if(masked){alert(t('Odkryj kwoty ikoną oka.|Show amounts first.|Спершу відкрийте суми.'));return false}
 revision=state.rev;
 const x=button('×',()=>dialog.close());x.setAttribute('aria-label',close);
 dialog.replaceChildren(row(el('b',name),x));if(!dialog.open)dialog.showModal();dialog.scrollTop=0;return true
}
function persist(c){
 if(busy)return;
 if(dialog.open&&state.rev!==revision){dialog.close();alert(t('Otwórz ponownie. Dane zmieniły się.|Reopen after changes.|Дані змінилися. Відкрийте знову.'));return}
 if(!valid(c))return alert(bad);
 save({look:{...state.look,work30:{...Work30.work(),delivery50:c}}},dialog.open?dialog:null,selected)
}
function change(fn){
 const c=structuredClone(cfg()),l=c.logs[selected]??=blank();
 if(fn(l,c)===false)return;
 persist(c)
}
function add(n,q,cash=0,cardTip=0,minute){
 const now=new Date();
 if(minute===undefined)minute=selected===iso(now)?now.getHours()*60+now.getMinutes():-1;
 change((l,c)=>l.events.push([minute,n,q,cash,cardTip,q*c.per]))
}
function minus(index){
 change(l=>{
 for(let i=l.events.length-1;i>=0;i--){
 const e=l.events[i];if(!e[index])continue;
 if(index===2)e[5]-=Math.round(e[5]/e[2]);e[index]--;
 if(!e.slice(1).some(Boolean))l.events.splice(i,1);
 return true
 }
 return false
 })
}
const div=(n,d)=>d?(n/d).toLocaleString(appLang312,{maximumFractionDigits:2}):'—';
function options(parent,c){
 const box=el('details','','opts50');box.append(el('summary',t('Auto służbowe lub własne · dodatki|Vehicle and extras|Авто й доплати')));
 function toggle(k,label){const x=el('input');x.type='checkbox';x.checked=c[k];x.onchange=()=>{c[k]=x.checked;update()};const l=el('label',t(label),'check40');l.append(x);box.append(l)}
 toggle('own','Własne auto zamiast służbowego|Personal car instead of company car|Власне авто замість службового');
 toggle('km','Zapis kilometrów|Track distance|Облік кілометрів');
 toggle('cash','Rozliczanie gotówki|Cash reconciliation|Розрахунок готівки');
 const field=(k,label)=>{const x=input(box,t(label),'opt50'+k,c[k]/100);x.oninput=()=>{const v=x.value.trim().replace(',','.');c[k]=/^\d{1,4}(\.\d{1,2})?$/.test(v)?Math.round(+v*100):v?NaN:0};return x.parentElement};
 field('per','Netto za zamówienie (zł)|Net per order (PLN)|Нетто за замовлення (зл)');
 field('perKm','Netto za km (zł)|Net per km (PLN)|Нетто за км (зл)');
 const fuel=field('fuel','Spalanie (l/100 km)|Fuel (l/100 km)|Витрата (л/100 км)'),price=field('price','Paliwo (zł/l)|Fuel (PLN/l)|Пальне (зл/л)');
 function update(){fuel.hidden=price.hidden=!c.own}update();
 box.append(el('p',t('Stawki za zamówienia i km są dodatkami do wypłaty. Zostaw 0 przy samej godzinówce.|Order and distance rates add to pay. Leave at 0 for hourly only.|Ставки за замовлення і км додаються до зарплати. Залиште 0 для погодинної оплати.')));
 parent.append(box);return box
}
function settings(){
 if(!modal(title))return;
 const c=structuredClone(cfg());options(dialog,c).open=true;
 dialog.append(button(ok,()=>persist(c),'saveOpts50'))
}
function custom(tipOnly=false){
 if(!modal(dateLabel(selected)))return;
 let q,time;
 if(!tipOnly){
 q=input(dialog,orders,'qty50',1);q.inputMode='numeric';
 const now=new Date();time=input(dialog,t('Godzina wyjazdu (opcjonalna)|Trip time (optional)|Час виїзду (необов’язково)'),'tripTime50',selected===iso(now)?clock(now.getHours()*60+now.getMinutes()):'','time')
 }
 input(dialog,tips+' · '+t('gotówka|cash|готівка'),'cashTip50');
 input(dialog,tips+' · '+t('karta|card|картка'),'cardTip50');
 dialog.append(button(ok,()=>{try{
 const a=+($('cashTip50').value?amount('cashTip50'):0),b=+($('cardTip50').value?amount('cardTip50'):0);
 if(tipOnly?!(a+b):(!integer(+q.value,9999)||!+q.value))throw Error(bad);
 add(+!tipOnly,tipOnly?0:+q.value,a,b,time?.value?minutes('tripTime50'):undefined)
 }catch(e){alert(e.message)}},'saveTrip50'))
}
function details(){
 if(!modal(dateLabel(selected)))return;
 const c=cfg(),l=dayLog(),s=sum(l);
 dialog.append(el('h3',line()),el('p',tips+' · '+t('Gotówka|Cash|Готівка')+' '+money(s.tip-s.card)+' · '+t('Karta|Card|Картка')+' '+money(s.card)));
 const km=c.km||c.own||c.perKm;
 if(km)input(dialog,'km','km50',l.km/100);
 if(c.cash){
 input(dialog,t('Gotówka na start|Starting float|На початку'),'float50',l.float/100);
 input(dialog,t('Utarg gotówką bez napiwków|Cash sales excluding tips|Готівковий виторг без чайових'),'received50',l.received/100);
 input(dialog,t('W portfelu z napiwkami|Wallet incl. tips|У гаманці з чайовими'),'held50',l.held/100);
 const hint=el('p');dialog.append(hint);
 const update=()=>{try{const due=amount('float50')+amount('received50');hint.textContent=t('Do oddania ze stanem początkowym|Return including float|Повернути зі стартовою сумою')+' '+money(due)+' · Δ '+money(amount('held50')-due-s.tip+s.card)}catch{hint.textContent=bad}};
 dialog.querySelectorAll('input').forEach(x=>x.oninput=update);update()
 }
 if(km||c.cash)dialog.append(button(ok,()=>{try{change(d=>{
 if(km){const k=amount('km50');if(k!==d.km){d.km=k;d.kmPay=Math.round(c.perKm*k/100);d.cost=c.own?Math.round(k*c.fuel*c.price/1000000):0}}
 if(c.cash)for(const key of ['float','received','held'])d[key]=amount(key+'50')
 })}catch(e){alert(e.message)}},'saveDay50'));
 dialog.append(el('h3',t('Historia dnia|Day history|Історія дня')));
 l.events.map(([m,n,q,a,b],i)=>row(el('span',(m<0?'—':clock(m))+' · '+n+' ↗ · '+q+' 🍕 · '+money(a+b)),button(t('Usuń|Delete|Видалити'),()=>{if(confirm(t('Usunąć ten wpis?|Delete this entry?|Видалити запис?')))change(d=>d.events.splice(i,1))}))).reverse().forEach(x=>dialog.append(x))
}
function stats(){
 const k=selected.slice(0,7);if(!modal(monthLabel(k)))return;
 const c=cfg(),s=month(c,k),z=Work30.summary(k),h=z.minutes/60;
 const line=(name,value)=>dialog.append(row(el('span',name),el('b',value)));
 line(trips,s.trips);line(orders,s.orders);line(orders+' / '+trips,div(s.orders,s.trips));line(trips+' / h',div(s.trips,h));line(orders+' / h',div(s.orders,h));
 line(tips+' 🍕',money(s.tip));line(tips+' / 🍕',s.orders?money(Math.round(s.tip/s.orders)):'—');
 line(t('Dodatki za dostawy i km|Order and distance pay|Доплати за замовлення і км'),money(s.pay));
 line(t('Wypłata bez napiwków|Pay excluding tips|Зарплата без чайових'),money(z.net));
 line(t('Z napiwkami / h|With tips / h|З чайовими / год'),h?money(Math.round((z.net+z.tips)/h)):'—');
 if(s.km||c.own||c.km){line('km',div(s.km,1));line('km / 🍕',div(s.km,s.orders));line('km / ↗',div(s.km,s.trips));line(t('Paliwo|Fuel|Пальне'),money(s.cost));line(t('Po paliwie bez napiwków|After fuel excl. tips|Після пального без чайових'),money(z.net-s.cost))}
 if(z.tips!==s.tip)line(t('Napiwki ze zmian|Shift tips|Чайові зі змін'),money(z.tips-s.tip));
 const hours=Array(24).fill(0),week=Array.from({length:7},()=>[0,0]),best=[0,0,0];
 for(const [d,l] of Object.entries(c.logs)){
 const a=sum(l);[a.trips,a.orders,a.tip].forEach((v,i)=>best[i]=Math.max(v,best[i]));
 if(!d.startsWith(k))continue;
 const w=week[(date(d).getDay()+6)%7];w[0]+=a.orders;w[1]+=a.tip;
 for(const [m,,q] of l.events)if(m>=0)hours[Math.floor(m/60)]+=q
 }
 dialog.append(el('h3',t('Godziny szczytu · zamówienia|Peak hours · orders|Години пік · замовлення')));
 if(!hours.some(Boolean))dialog.append(el('p',t('Brak wpisów z godziną.|No timed entries.|Немає записів з часом.')));
 hours.forEach((v,i)=>{if(v){const p=el('progress');p.max=Math.max(...hours);p.value=v;dialog.append(row(el('span',pad(i)+':00'),p,el('b',v)))}})
 dialog.append(el('h3',orders+' · '+tips));
 week.forEach(([n,b],i)=>line(new Date(2026,0,5+i).toLocaleDateString(appLang312,{weekday:'long'}),n+' 🍕 · '+money(b)));
 dialog.append(el('h3',t('Rekordy dzienne · cała historia|Daily records · all time|Денні рекорди · весь час')));
 line(trips,best[0]);line(orders,best[1]);line(tips,money(best[2]))
}
function paint(){
 card.remove();const c=cfg();if(!c?.on)return;
 const s=sum(dayLog()),anchor=$('calendarCard').hidden?$('hero'):$('calendarCard');
 anchor.after(card);card.replaceChildren();
 const gear=button('⚙',settings,'gear50');gear.setAttribute('aria-label',title);
 card.append(row(el('b',title),gear),button(dateLabel(selected)+'  ›',()=>{if(!modal(title))return;const x=input(dialog,t('Dzień|Date|Дата'),'pickDate50',selected,'date');dialog.append(button(ok,()=>{if(!validDate(x.value))return alert(bad);selected=x.value;dialog.close();render()}))},'chooseDay50'));
 for(const [name,v,i] of [[trips,s.trips,1],[orders,s.orders,2]]){
 const less=button('−',()=>minus(i),'less50'+i),more=button('+',()=>add(+(i===1),+(i===2)),'more50'+i);
 less.disabled=!v;less.setAttribute('aria-label',name+' −');more.setAttribute('aria-label',name+' +');
 card.append(row(el('span',name),less,el('b',v),more))
 }
 const buttons=el('div','','actions50');
 for(let i=1;i<=4;i++)buttons.append(button('+'+i,()=>add(1,i),'trip50'+i));
 buttons.append(button('…',()=>custom(),'other50'));
 card.append(el('h4',t('Jeden wyjazd · ile zamówień?|One trip · how many orders?|Один виїзд · скільки замовлень?')),buttons);
 const group=el('div','','actions50');
 for(const n of [2,5,10])group.append(button('+'+n+' zł',()=>add(0,0,n*100),'tip50'+n));
 group.append(button('…',()=>custom(true),'otherTip50'));
 card.append(row(el('span',tips+' · '+t('razem|total|разом')),el('b',money(s.tip))),el('div',t('Dodaj gotówkę|Add cash|Додати готівку'),'date50'),group);
 if(s.trips)card.append(el('p',div(s.orders,s.trips)+' 🍕 / '+t('wyjazd|trip|виїзд')+(s.km?' · '+s.km+' km':'')));
 card.append(row(button(t('Wpis dnia|Day log|Запис дня'),details,'log50'),button(t('Statystyki|Stats|Статистика'),stats,'stats50')))
}
const pair=$('start').closest('.pair'),mode=el('div','','seg26'),fields=el('div','','pair'),hh=input(fields,t('Godziny|Hours|Години'),'hh50'),mm=input(fields,t('Minuty|Minutes|Хвилини'),'mm50');
hh.inputMode=mm.inputMode='numeric';let simple=false;
const one=button(t('Od – do|Start – end|Від – до'),()=>toggle(false),'times50'),two=button(t('Czas pracy|Duration|Тривалість'),()=>toggle(true),'only50');
mode.append(one,two);pair.before(mode,fields);
const note=el('p','', 'note50');$('calc').before(note);
function toggle(on){
 $('date').closest('label').firstChild.textContent=on?t('Dzień pracy|Work date|Дата роботи'):t('Data rozpoczęcia|Start date|Дата початку');
 simple=on;pair.hidden=on;fields.hidden=!on;$('start').disabled=$('end').disabled=on;window.DateRoll667?.refresh($('start'));window.DateRoll667?.refresh($('end'));
 one.setAttribute('aria-pressed',!on);two.setAttribute('aria-pressed',on);preview()
}
function openTime(r){
 hh.value=r?.only50?Math.floor(r.b/60):'';mm.value=r?.only50?r.b%60:0;
 note.textContent=cfg()?.on&&!state.look.work30?.fields268?t('Tutaj wpisz tylko dodatkowe napiwki spoza kafelka dostaw.|Only enter tips not logged on the delivery card.|Тут лише чайові, не записані в доставках.'):'';
 toggle(r?!!r.only50:(window.Hub60?.method()??(!state.look.work30?.fields268&&!!cfg()?.on)))
}
function durationRow(r){
 if(!simple)return;
 const h=Number(hh.value),m=Number(mm.value);
 if(!integer(h,23)||!integer(m,59)||!h&&!m)throw Error(t('Wpisz czas od 1 min do 23 h 59 min.|Enter 1 min to 23 h 59 min.|Введіть від 1 хв до 23 год 59 хв.'));
 r.a=0;r.b=h*60+m;r.only50=true
}
return {sum,blank,settings,title,defaults,options,valid,month,paint,details,line,openTime,durationRow}
})();
