'use strict';
const R19=(()=>{
 const T=loc312,el=(tag,txt='',cls='')=>{const x=document.createElement(tag);x.textContent=txt;x.className=cls;return x};
 const make=(txt,fn)=>{const b=el('button',txt);b.type='button';b.onclick=fn;return b};
 const leave=el('section'),current=el('span'),cal=$('calendarCard');
 leave.id='leave19';current.id='month19';cal.querySelector('.row b').append(current);
 cal.after(leave);leave.append($('days01'));
 const nudge=el('section'),invite=make(T('Ustaw powiadomienia','Set up notifications','Налаштувати сповіщення'),()=>{dismiss(false);panel('push31')});
 nudge.id='offer19';nudge.hidden=true;$('calendar26').prepend(nudge);
 const never=make(T('Nie pokazuj więcej','Don’t show again','Більше не показувати'),()=>dismiss(true));
 const later=make(T('Za 4 dni','In 4 days','Через 4 дні'),()=>dismiss(false));
 invite.className='primary';nudge.append(el('b',T('Chcesz dostawać przypomnienia?','Want reminders?','Хочете отримувати нагадування?')),invite,later,never);
 const key=()=>localName+accountSuffix()+':offer19',wait=4*86400000;
 function dismiss(stop){nudge.hidden=true;try{localStorage.setItem(key(),stop?'off':String(Date.now()+wait))}catch{}}
 let last=0;
 async function check(){
 const account=ownerId;
 const relevant=()=>toolsReady&&account&&account===ownerId&&!document.hidden&&!masked&&!stopped&&!exiting&&!window.Temp8?.enabled&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked&&globalThis.Notification?.permission!=='denied'&&localStorage.getItem(key())!=='off'&&localStorage.getItem(localName+accountSuffix()+':beta:alerts')!=='no';
 try{if(!relevant()){nudge.hidden=true;return}}catch{nudge.hidden=true;return}
 if(Date.now()-last<30000)return;
 last=Date.now();
 try{
 const next=localStorage.getItem(key());
 if(next==='off'||localStorage.getItem(localName+accountSuffix()+':beta:alerts')==='no')return;
 if(next===null){dismiss(false);return}
 if(+next>Date.now()||globalThis.Notification?.permission==='denied')return;
 if(ios31()&&!appMode31()){invite.textContent=T('Jak włączyć na iPhonie?','How to enable on iPhone','Як увімкнути на iPhone?')}
 else if(!('Notification'in window)||!('PushManager'in window)||!navigator.serviceWorker)return;
 const sub=await (await navigator.serviceWorker?.getRegistration())?.pushManager?.getSubscription();
 if(!relevant()||localStorage.getItem(key())!==next||sub&&Notification.permission==='granted'){nudge.hidden=true;return}
 if(document.querySelector('dialog[open]')||!nudge.hidden)return;
 nudge.hidden=false;localStorage.setItem(key(),String(Date.now()+wait))
 }catch{}
 }
 function layout(){
 if(masked||!ownerId||stopped||exiting)nudge.hidden=true;
 const u=ui3();cal.hidden=u.showCalendar19===false;leave.hidden=u.showLeave19===false;
 current.textContent=$('month').textContent;
 const car=$('driverCard');
 if(state.look.driver15?.on){cal.after(car);car.after(leave)}else cal.after(leave);
 start()
 }
 function toggles(d){
 for(const [id,t] of [['showCalendar19',T('Kalendarz','Calendar','Календар')],['showLeave19',T('Licznik urlopu','Vacation balance','Лічильник відпустки')]]){
 const row=el('label',t,'row'),box=el('input');box.type='checkbox';box.id=id;box.checked=d[id]!==false;box.onchange=()=>{d[id]=box.checked};row.append(box);$('toggles').append(row)
 }
 }
 const names=['drvStart','drvEnd','drvMissing'];
 const titles=[T('Początek dnia','Start of day','Початок дня'),T('Koniec dnia','End of day','Кінець дня'),T('Niepełny wpis','Incomplete entry','Неповний запис')];
 const info=[T('Gdy brakuje przebiegu początkowego.','When the starting mileage is missing.','Якщо немає початкового пробігу.'),T('Gdy brakuje przebiegu końcowego. Sprawdź też zlecenia.','When final mileage is missing. Check job counts too.','Якщо немає кінцевого пробігу. Перевірте замовлення.'),T('Gdy są zlecenia bez końcowego przebiegu.','When jobs have no closing mileage.','Якщо є замовлення без кінцевого пробігу.')];
 function schedule(p,enabled=state.look.driver15?.on){
 if(!enabled)return ()=>p.driver;
 const group=el('div');group.id='driverPush19';$('zone31').before(group);
 group.append(el('h3','🚚 '+T('Kierowca','Driver','Водій')),el('small',T('Dni i godziny ustawiasz osobno. Sprawdzamy dane zapisane w chmurze.','Separate days and times. We check cloud records.','Окремі дні й час. Перевіряємо записи в хмарі.')));
 const readers=names.map((k,j)=>{
 const pref=p.driver?.[k],line=el('label',titles[j],'row'),flag=el('input'),wrap=el('div'),week=el('div','','week19'),time=el('input');
 flag.type='checkbox';flag.checked=!!pref;flag.id=k;time.type='time';time.id=k+'Time';time.value=pref?.time||['07:00','18:00','21:00'][j];time.setAttribute('aria-label',titles[j]);
 const timeLabel=el('label',T('Godzina','Time','Час'));timeLabel.append(time);line.append(flag);wrap.append(el('small',info[j]),timeLabel,week);group.append(line,wrap);window.DateRoll667?.attach(time);
 flag.onchange=()=>wrap.hidden=!flag.checked;flag.onchange();
 const days=pref?.days||[1,2,3,4,5];
 T('Pn Wt Śr Cz Pt So Nd','Mo Tu We Th Fr Sa Su','Пн Вт Ср Чт Пт Сб Нд').split(' ').forEach((t,i)=>{
 const b=make(t,()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true')));
 b.dataset.day=(i+1)%7;b.setAttribute('aria-pressed',String(days.includes(+b.dataset.day)));week.append(b)
 });
 return out=>{if(!flag.checked)return true;
 const chosen=[...week.querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.day);
 if(!time.value||!chosen.length)return false;
 out[k]={days:chosen,time:time.value};return true}
 });
 return ()=>{const out={};return readers.every(fn=>fn(out))?out:null}
 }
 let pending=null,started=false;
 function accept(obj){
 if(!obj||!validDate(obj.day)||!/^v[0-9]+$/.test(obj.id))return;
 pending=obj;open();if(pending)poll69()
 }
 function open(){
 if(!pending||!started||busy||exiting||stopped||document.hidden||document.body.classList.contains('guarded')||document.querySelector('dialog[open]')||conflictRow||!ownerId||(!known&&navigator.onLine)||syncing||again)return;
 const x=state.look.driver15;if(!x?.on||!x.cars.some(c=>c.id===pending.id))return;
 const target=pending;pending=null;switch3('calendar');selected=target.day;render();Driver15.edit(target.day,target.id)
 }
 function start(){
 if(started)return;started=true;
 const q=new URLSearchParams(location.search);
 if(q.has('driverDay')){const obj={day:q.get('driverDay'),id:q.get('vehicle')};q.delete('driverDay');q.delete('vehicle');history.replaceState(null,'',location.pathname+(q.size?'?'+q:'')+location.hash);accept(obj)}
 setTimeout(check,2400);window.Performance69?.repeat(check,60000)
 }
 navigator.serviceWorker?.addEventListener('message',e=>{if(e.data?.type==='driver19')accept(e.data)});
 document.addEventListener('visibilitychange',()=>{open();check()});
 document.addEventListener('close',()=>setTimeout(open,150),true);
 let retry69;function poll69(){clearTimeout(retry69);if(pending&&!document.hidden){open();if(pending)retry69=setTimeout(poll69,900)}}
 navigator.serviceWorker?.addEventListener('message',poll69);document.addEventListener('visibilitychange',poll69);document.addEventListener('DOMContentLoaded',()=>setTimeout(poll69,3000),{once:true});
 return {layout,toggles,schedule,dismiss}
})();
