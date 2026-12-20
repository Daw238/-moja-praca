'use strict';
window.Setup20=(()=>{
 const T=s=>loc312(...s.split('|')), key=localName+':setup20', launch=location.search;
 const el=(tag,cls='',text='')=>{const e=document.createElement(tag);e.className=cls;e.textContent=text;return e};
 const d=el('dialog'),openBtn=button33('✨ '+T('Kreator konfiguracji|Setup wizard|Майстер налаштування'),()=>{ $('prefs').close();open(false)},'setupBtn20');
 $('studioBtn').before(openBtn);
 d.id='wizard20';d.setAttribute('aria-labelledby','title20');document.body.append(d);
 let step,first,art,initial,u,driver,remind,original;
 const bar=el('div','wbar'),title=el('h2'),skip=button33('',cancel,'later20'),counter=el('b'),progress=el('div','wprogress'),sample=el('div','wsample'),choices=el('div','wchoices'),nav=el('div','wnav');
 title.id='title20';title.tabIndex=-1;bar.append(counter,skip);
 const back=button33(T('Wstecz|Back|Назад'),()=>{step--;draw()},'back20');
 const next=button33('',()=>{if(step<2){step++;draw()}else commit()},'next20');
 nav.append(back,next);d.append(bar,progress,title,sample,choices,nav);
 const names={cal:T('Kalendarz|Calendar|Календар'),leave:T('Licznik urlopu|Vacation balance|Лічильник відпустки'),driver:T('Tryb kierowcy|Driver mode|Режим водія'),...labels};
 const active=k=>k==='cal'?u.showCalendar19!==false:k==='leave'?u.showLeave19!==false:k==='driver'?driver:u.on.includes(k);
 function boot(existing){
 if(ownerId||new URLSearchParams(launch).has('driverDay'))return false;
 try{
 const status=localStorage.getItem(key);
 if(status==='done'||status==='later'||(existing&&(status!=='pending'||state.rows.length||state.look.ui)))return false;
 localStorage.setItem(key,'pending')
 }catch{if(existing)return false}
 first=true;
 Promise.resolve(window.Intro13?.ready).then(()=>open(true));return true
 }
 function open(auto){
 first=auto;step=0;remind=false;driver=!!state.look.driver15?.on;original=JSON.stringify(ui3());u=JSON.parse(original);
 const f=state.look.fx32||default32;initial=art=f.theme<0?(state.look.art||0):f.theme+26;
 skip.textContent=first?T('Skonfiguruj później|Set up later|Налаштувати пізніше'):T('Anuluj|Cancel|Скасувати');
 d.returnValue='';draw();d.showModal();title.focus()
 }
 function remember(value){try{localStorage.setItem(key,value);if(first)localStorage.setItem(seenKey,'ok')}catch{}}
 function cancel(){if(busy)return;if(first)remember('later');d.close('cancel')}
 d.oncancel=e=>{e.preventDefault();cancel()};
 d.onclose=()=>{if(d.returnValue!=='cancel'){remember('done');if(remind&&toolsReady)panel('push31')}first=false;sample.replaceChildren()};
 function commit(){
 if(busy)return;
 if(original!==JSON.stringify(ui3())){alert(T('Układ zmienił się na innym urządzeniu. Otwórz kreator ponownie.|Layout changed on another device. Reopen setup.|Макет змінився на іншому пристрої. Відкрийте майстер знову.'));return}
 const l={...state.look,ui:u};
 if(driver!==!!l.driver15?.on){
 const id='v'+Date.now();
 l.driver15=l.driver15?{...l.driver15,on:driver}:{on:true,active:id,logs:{},cars:[{id,name:T('Mój pojazd|My vehicle|Мій автомобіль'),rates:{km:0,job:0,base:0,pct:0}}]}
 }
 if(art!==initial){
 l.fx32={...default32,...l.fx32,theme:art===0?-1:art-26};
 if(art===0)l.art=0;else l.color=themes[art-26][1]
 }
 save({look:l},d)
 }
 function preview(){
 sample.replaceChildren();
 const hero=el('div','whero'),bg=el('div','wbg'),caption=el('div','wcaption',T('Podgląd · przykład|Preview · example|Приклад екрана'));
 bg.innerHTML=art<26?classicArt33(art):scene(art-26);
 if(art===9&&state.look.photo)bg.firstChild.style.backgroundImage='url("'+state.look.photo+'")';
 hero.append(bg,caption);
 const metrics=['minutes','count','tips'].filter(active);
 if(active('pay'))hero.append(el('strong','','1 280 zł'));
 if(metrics.length)hero.append(el('div','wmetrics',metrics.map(k=>({minutes:'40 h',count:T('5 dni|5 days|5 днів'),tips:names.tips+' 30 zł'})[k]).join('   ·   ')));
 if(!metrics.length&&!active('pay'))hero.append(el('strong','','Fajranto'));
 const list=el('div','wstrip');
 for(const k of [...u.order.flatMap(k=>k==='calendar'?['cal','driver','leave']:[k]),'stats','goals','math']){
 if(!active(k)||(['goal','hours'].includes(k)&&!active('goals')))continue;
 list.append(el('span','',k==='cal'?'▦ '+names.cal:k==='driver'?'🚚 '+names.driver:names[k]))
 }
 if(!list.children.length)list.append(el('span','','＋ '+$('add').textContent.trim()));
 sample.append(hero,list)
 }
 function group(s){choices.append(el('h3','',T(s)))}
 function toggle(k,text=names[k]){
 const row=el('label','wopt'),box=el('input');box.type='checkbox';box.id='w20_'+k;box.checked=k==='push'?remind:active(k);
 box.onchange=()=>{
 const v=box.checked;
 if(k==='cal')u.showCalendar19=v;
 else if(k==='leave')u.showLeave19=v;
 else if(k==='driver')driver=v;
 else if(k==='push')remind=v;
 else{u.on=u.on.filter(i=>i!==k);if(v)u.on.push(k)}
 if(k==='goals')for(const i of ['goal','hours'])$('w20_'+i).closest('label').hidden=!v;
 preview();
 const strip=sample.lastChild;if(v)for(const child of strip.children)if(child.textContent.endsWith(names[k]))strip.scrollLeft=child.offsetLeft-strip.offsetLeft
 };
 row.append(el('span','',text),box);choices.append(row);
 if(k==='goal'||k==='hours')row.hidden=!active('goals')
 }
 function draw(){
 counter.textContent='FAJRANTO   /   '+(step+1)+' '+T('z|of|з')+' 3';
 progress.replaceChildren(...[0,1,2].map(i=>el('i',i<=step?'won':'')));
 title.textContent=T(['Twój dzień pracy|Your workday|Ваш робочий день','Co jeszcze się przyda?|What else do you need?|Що ще знадобиться?','Wybierz motyw|Choose a theme|Виберіть тему'][step]);
 preview();choices.replaceChildren();
 if(!step){
 group('Organizacja dnia|Daily tools|Організація дня');toggle('cal');toggle('leave');toggle('driver');
 choices.append(el('p','',T('Pojazd i pensję ustawisz później w trybie kierowcy.|Set vehicle and salary later in driver mode.|Авто й зарплату можна вказати пізніше в режимі водія.')));
 group('Podsumowanie miesiąca|Monthly summary|Підсумок місяця');for(const k of ['pay','minutes','count','tips'])toggle(k)
 }else if(step===1){
 group('Zakładki|Tabs|Вкладки');for(const k of ['stats','math','goals'])toggle(k);
 group('Kafelki na ekranie głównym|Home cards|Картки головного екрана');for(const k of ['goal','hours','latest','forecast','average','payday','delta','chart'])toggle(k)
 }else{
 const grid=el('div','wgrid');
 let section='';
 for(const i of new Set([0,...(initial>=63?[initial]:[]),...[initial,18,26,50].filter(n=>n>=18&&n<=21||n===26||n>=50&&n<63),...[initial,27,28,29,30,31].filter(n=>n>0&&n<50&&n!==26&&(n<18||n>21))])){
 const current=i===0?'':i>=63?T('Nagrody|Rewards|Нагороди'):i>=18&&i<=21||i===26||i>=50?'Fajranto':T('Galeria|Gallery|Галерея');
 if(current!==section){grid.append(el('h3','group21',current));section=current}
 if(i!==initial&&B01.locked(i))continue;
 const b=button33(titles33[i],()=>{art=i;for(const x of grid.querySelectorAll("button"))x.setAttribute('aria-pressed',String(x===b));preview()},'wart'+i);
 b.setAttribute('aria-pressed',String(art===i));grid.append(b)
 }
 choices.append(grid);
 toggle('push',T('Po zapisie otwórz ustawienia powiadomień|Open notification settings after saving|Після збереження відкрити налаштування сповіщень'));
 choices.append(el('p','',T('Więcej motywów i kreator znajdziesz w „Wygląd i dane”.|More themes and this wizard are in Appearance and data.|Інші теми й майстер доступні в розділі «Вигляд і дані».')))
 }
 back.hidden=!step;next.textContent=step===2?T('Zapisz ustawienia|Save settings|Зберегти налаштування'):T('Dalej  →|Next  →|Далі  →');
 choices.scrollTop=0;if(d.open)title.focus()
 }
 return {boot,get starting(){return first===true}}
})();
