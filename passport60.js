'use strict';
window.Hub60=(()=>{
const T=tr21,E=make21,B=(s,f,id)=>{let b=E('button','b60',s);b.type='button';b.onclick=f;if(id)b.id=id;return b};
const key=k=>localName+accountSuffix()+':60:'+k;
function get(k,d){try{return JSON.parse(localStorage.getItem(key(k)))??d}catch{return d}}
function put(k,v){try{localStorage.setItem(key(k),JSON.stringify(v));return true}catch{return false}}
const safe=sessionStorage.getItem(localName+'safe60')==='1'||location.hash==='#safe60';
document.documentElement.toggleAttribute('data-safe60',safe);
const plain=l=>({...l,theme:2,art:0,pattern:0,font:5,color:'#ffac73',radius:1,fx32:{...default32,motion:'0',ending:'off'}});
const close=T('Zamknij|Close|Закрити'),cancel=T('Anuluj|Cancel|Скасувати'),saveText=T('Zapisz|Save|Зберегти'),bad=T('Nie udało się zapisać. Sprawdź pamięć urządzenia.|Save failed. Check device storage.|Помилка запису. Перевірте пам’ять.');
function sheet(title,id){
 const d=E('dialog','sheet60'),h=E('div','row head60'),x=B('×',()=>d.close());d.id=id;
 x.setAttribute('aria-label',close);h.append(E('strong','',title),x);d.append(h);document.body.append(d);
 d.setAttribute('aria-label',title);d.onclose=()=>{d.remove();if(ownerId&&again)setTimeout(syncNow,150)};d.showModal();return d
}
function line(d,k,v){const r=E('div','row pair60');r.append(E('span','',k),E('b','',String(v)));d.append(r)}
const method=()=>get('simple',null),remember=r=>put('simple',!!r.only50);
const many=E('details','many60'),title=E('summary'),grid=E('div','days60'),hint=E('small'),chosen=new Set();
many.id='many60';many.append(title,hint,grid);$('date').closest('label').after(many);
function days60(){
 const base=$('date').value;if(!validDate(base))return;
 grid.replaceChildren();const extra=[...chosen].filter(x=>x!==base);
 title.textContent=T('Dodaj do kilku dni|Add to multiple dates|Додати до кількох днів')+' · '+(1+extra.length);
 hint.textContent=monthLabel(base.slice(0,7))+' · '+T('Data z formularza jest wliczona. Napiwek tylko dla niej. Zajęte dni są zablokowane.|Form date included. Tips only on that date. Occupied dates disabled.|Дату з форми враховано. Чайові лише для неї. Зайняті дні заблоковано.');
 const used=new Set(state.rows.flatMap(r=>parts(r).map(p=>p.d)));
 const first=base.slice(0,8)+'01';
 for(let i=0;i<7;i++)grid.append(E('small','',date(move('2024-01-01',i)).toLocaleDateString(appLang312,{weekday:'short'})));
 for(let i=0;i<31;i++){
 const day=move(first,i);if(!day.startsWith(first.slice(0,7)))break;
 const b=B(i+1,()=>{chosen.has(day)?chosen.delete(day):chosen.add(day);days60()});
 b.dataset.day=day;b.setAttribute('aria-label',day);b.setAttribute('aria-pressed',chosen.has(day)||base===day);
 b.disabled=base===day||used.has(day)||!!state.look.marks32?.[day];
 if(!i)b.style.gridColumnStart=1+(date(first).getDay()+6)%7;grid.append(b)
 }
}
function reset(r){chosen.clear();many.open=false;many.hidden=!!r;title.textContent=T('＋ Dodaj do kilku dni|＋ Add to multiple dates|＋ Додати до кількох днів')}
many.ontoggle=()=>{if(many.open)days60()};$('date').addEventListener('change',()=>{chosen.clear();days60()});
function batch(r){
 if(editing||!chosen.size)return false;
 const w=Work30.work(),dates=[r.day,...[...chosen].filter(d=>d!==r.day)].sort(),used=new Set(state.rows.flatMap(x=>parts(x).map(p=>p.d)));
 const rows=dates.map((day,i)=>{
 const term=Payroll.term(w,day),fixed=Driver15.fixedDay(day)||term&&term.mode!=='hour';
 const rate=day===r.day?r.rate:fixed?0:term?.rate??r.rate;
 const x={...r,day,tip:day===r.day?r.tip:0,id:r.id+i,rate};
 if(parts(x).some(p=>used.has(p.d)||state.look.marks32?.[p.d]))throw Error(day+' · '+T('Dzień zajęty. Nic nie zapisano.|Occupied day. Nothing saved.|День зайнятий. Нічого не збережено.'));
 return x});
 const change={rows:state.rows.concat(rows),rate:$('rate').disabled||Payroll.term(w,r.day)?state.rate:r.rate};
 validate({...state,...change});
 if(confirm(T('Zapisać zmiany? |Save shifts? |Зберегти зміни? ')+dates.length+' × '+duration((r.b-r.a+1440)%1440)+'\n'+dates.join(', ')+'\n'+T('Napiwki tylko dla |Tips only for |Чайові тільки за ')+r.day))save(change,$('edit'),r.day);
 return true
}
const styleName=T('Zestawy wyglądu|Saved styles|Набори стилів'),profileName=T('Centrum personalizacji|Personalization center|Центр персоналізації');
const styleKeys=['theme','art','color','pattern','radius','font','crop','photo','wall32','fx32','frames032',...Object.keys(sliders)];
function capture(style){
 const w=Work30.work();
 return style?{...Object.fromEntries(styleKeys.map(k=>[k,state.look[k]])),light:main.dataset.cards43}:{ui:ui3(),hidden:w.hidden,mood:w.mood51,food:!!w.delivery50?.on,timer:Timer21.visible(),nav:get('nav',null)}
}
function applySet(item,style,d){
 const l={...state.look},w=structuredClone(Work30.work());
 if(style){
 for(const k of styleKeys){delete l[k];if(item[k]!==undefined)l[k]=item[k]}
 }else{
 l.ui={...item.ui,mask:masked,day:ui3().day};w.hidden=item.hidden;w.mood51=item.mood;
 if(w.delivery50||item.food)w.delivery50={...Delivery50.defaults(),...w.delivery50,on:item.food};
 l.work30=w;
 }
 validate({...state,look:l});
 if(busy||exiting)return;
 save({look:l},d);
 if(busy)d.addEventListener('close',()=>{if(state.look.ui!==l.ui&&!style)return;
 if(!style){put('nav',item.nav);Timer21.apply(item.timer);switch3('calendar');paint()}else if(item.light){localStorage.setItem(localName+':cards43',item.light);if(main.dataset.cards43!==item.light)$('cards43').click()}
 for(const id of ['studio','prefs','desk40'])$(id)?.close()
 },{once:true})
}
function collection(style){
 const d=sheet(style?styleName:profileName,'sets60'),storeKey=style?'styles60':'profiles60',list=E('div'),input=E('input'),add=B('＋ '+T('Zapisz obecny zestaw|Save current set|Зберегти поточний набір'),()=>write(input.value.trim()));
 input.placeholder=T('Nazwa zestawu|Set name|Назва набору');input.maxLength=32;input.setAttribute('aria-label',input.placeholder);
 d.append(E('p','',T('Zestawy na tym urządzeniu. Zapisujesz ostatnio zatwierdzone ustawienia.|On this device. Saves the last applied settings.|На цьому пристрої. Зберігає останні застосовані налаштування.')),input,add,list);
 let items=[];add.disabled=true;
 const req=db.transaction('data').objectStore('data').get(storeKey);
 req.onsuccess=()=>{items=req.result||[];add.disabled=false;draw()};
 function write(name,del=false){
 if(!name)return input.focus();
 if((del||items.some(x=>x.name===name))&&!confirm((del?T('Usunąć zestaw? |Remove set? |Видалити набір? '):T('Zastąpić zestaw? |Replace set? |Замінити набір? '))+name))return;
 const arr=items.filter(x=>x.name!==name);if(!del)arr.unshift({name,value:capture(style)});
 const tx=db.transaction('data','readwrite');tx.objectStore('data').put(arr,storeKey);add.disabled=true;
 tx.oncomplete=()=>{items=arr;input.value='';add.disabled=false;draw()};tx.onabort=()=>{add.disabled=false;alert(bad)}
 }
 function draw(){list.replaceChildren();for(const x of items){
 const r=E('div','row'),b=B(x.name,()=>{try{applySet(x.value,style,d)}catch(e){alert(e.message)}});
 if(style)b.style.borderLeft='6px solid '+x.value.color;
 const del=B('×',()=>write(x.name,true));del.setAttribute('aria-label',T('Usuń|Remove|Видалити')+' '+x.name);r.append(b,del);list.append(r)
 }}
}
function profileButton(node){node.append(B(profileName,()=>collection(false)))}
$('personal').after(B(profileName,()=>collection(false),'profiles60'),B(styleName,()=>collection(true),'styles60'));
function passport(){
 const d=sheet('Fajranto Passport','passport60'),p=B01.passport(),z=B01.progress40(),rows=state.rows;
 const hero=E('div','pass60'),img=E('img');img.src='fajranto-180.png';img.alt='';
 const n=rows.reduce((s,r)=>s+(r.b-r.a+1440)%1440,0),record=rows.reduce((s,r)=>Math.max(s,(r.b-r.a+1440)%1440),0);
 const start=rows.reduce((s,r)=>!s||r.day<s?r.day:s,'');
 hero.append(img,E('small','','FAJRANTO   /   PASSPORT'),E('h2','',T('Poziom|Level|Рівень')+' '+Math.min(50,1+Math.floor(p.count*49/45))),E('b','',100*p.count+' XP'),E('p','',Work30.work().name));
 const bar=E('progress');bar.max=p.total;bar.value=p.count;hero.append(bar);d.append(hero);
 line(d,T('W Fajranto od|Member since|У Fajranto з'),state.look.beta01?.start||'—');line(d,T('Odznaki|Badges|Нагороди'),p.count+' / '+p.total);line(d,T('Odblokowane motywy|Unlocked themes|Відкриті теми'),z.n+' / '+p.all);
 if(z.last)line(d,T('Ostatnia odznaka|Latest badge|Остання нагорода'),z.last);
 if(z.next)line(d,z.next,z.pct+'%');
 if(z.gift)line(d,T('Następny motyw|Next theme|Наступна тема'),z.gift+' · '+z.percent+'%');d.append(E('h3','',T('Aktywne miejsce pracy|Current job|Поточна робота')));
 line(d,T('Pierwszy wpis|First entry|Перший запис'),start||'—');line(d,T('Zmiany|Shifts|Зміни'),rows.length);line(d,T('Czas pracy|Hours worked|Час роботи'),duration(n));line(d,T('Najdłuższa zmiana|Longest shift|Найдовша зміна'),duration(record));
 d.append(B(T('Zobacz osiągnięcia|See achievements|Досягнення'),()=>{d.close();B01.openAlbum()}))
}
const bar=document.querySelector('.tabs26'),main=document.querySelector('main'),navTitle=T('Dostosuj nawigację|Customize navigation|Налаштувати навігацію');
const original=['calendar','stats','goals','math'],icons={
 passport:'M4 3h16v18H4z M8 16h8 M12 6a4 4 0 1 1 0 8a4 4 0 1 1 0-8 M8 10h8',
 arcade:'M8 6h8q4 0 5 7l1 5q-1 4-6-2H8q-5 6-6 2l1-5q1-7 5-7 M6 11h4m-2-2v4m7-2h.5m2-2h.5',
 trophy:'M7 3h10v6a5 5 0 0 1-10 0z M7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-5 0h10',
 diag:'M2 12h5l3-8 4 16 3-8h5',style:'M12 3a9 9 0 1 0 0 18q3 0 2-3t3-3q6 0 3-7Q18 3 12 3M7 10h.2M11 7h.2M16 9h.2',
 prefs:'M3 7h5m5 0h8M3 17h10m5 0h3M8 5h5v4H8zM13 15h5v4h-5z',
 work:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',
 bell:'M4 17q2-2 2-8a6 6 0 1 1 12 0q0 6 2 8zM10 20h4',
 food:'M3 6q9-7 18 0L12 22zM5 9q7-5 14 0M11 11h.3M14 13h.3',
 driver:'M2 5h12v12H7M2 5v12h1m11-9h4l4 5v4h-2m-6 0h2M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0'
};
const names={passport:'Passport',arcade:'Arcade',trophy:T('Odznaki|Badges|Нагороди'),diag:T('Diagnostyka|Diagnostics|Перевірка'),style:T('Wygląd|Style|Вигляд'),prefs:T('Ustawienia|Settings|Опції'),work:T('Praca|Work|Робота'),bell:T('Alarmy|Alerts|Сповіщення'),food:T('Dowozy|Food|Доставка'),driver:T('Kierowca|Driver|Водій')};
for(const k of original)names[k]=$(k+'Btn').textContent.trim();
const all=[...original,...Object.keys(icons)];
const veil=E('div','veil60'),tray=E('div','tray60'),handle=B('',()=>expand(!opened),'handle60'),menu=E('div','menu60');
handle.setAttribute('aria-label',T('Więcej skrótów|More shortcuts|Більше ярликів'));tray.append(handle,menu);bar.before(veil);bar.append(tray);
let opened=false;
function expand(v){if(v)hideHint33();opened=v;veil.hidden=!v;menu.inert=!v;handle.setAttribute('aria-expanded',v);tray.style.removeProperty('transform');tray.classList.toggle('open60',v)}
veil.onclick=()=>expand(false);expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)expand(false)});
function action(k){
 expand(false);
 if(original.includes(k))return switch3(k);
 if(k==='passport')return passport();
 if(k==='arcade'){const d=sheet('Fajranto Arcade','arcade60');d.append(E('div','arc60','✦   ◇   ✦'),E('h2','',T('W przygotowaniu|Coming soon|У розробці')));return}
 if(k==='trophy')return B01.openAlbum();
 if(k==='diag')return diagnose();
 if(k==='food')return state.look.work30?.delivery50?.on?Delivery50.details():Desk40.edit('preset');
 if(k==='driver')return state.look.driver15?.on?Driver15.edit():Desk40.edit('preset');
 $({style:'studioBtn',prefs:'options',work:'paySettings30',bell:'bell'}[k]).click()
}
function navBtn(k){
 const b=B(names[k],()=>action(k));let svg;
 if(original.includes(k))svg=$(k+'Btn').querySelector('svg').cloneNode(true);
 else{svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',icons[k]);svg.append(p)}
 b.prepend(svg);b.dataset.link=k;return b
}
function currentNav(){
 const x=get('nav',null);
 if(x)return x;
 return {pins:original.filter(k=>k==='calendar'||active3(k)),more:Object.keys(icons).filter(k=>k==='food'?state.look.work30?.delivery50?.on:k==='driver'?state.look.driver15?.on:true)}
}
function drawNav(){
 const {pins,more}=currentNav();
 bar.querySelectorAll(':scope > [data-link]').forEach(x=>x.remove());menu.replaceChildren();
 for(const k of original)$(k+'Btn').hidden=!pins.includes(k);
 pins.forEach((k,i)=>{const b=original.includes(k)?$(k+'Btn'):navBtn(k);b.style.order=i<Math.ceil(pins.length/2)?i:i+4;b.style.gridColumn=String(i<Math.ceil(pins.length/2)?i+3-Math.ceil(pins.length/2):i+4-Math.ceil(pins.length/2));if(!b.parentNode)bar.append(b)});
 $('add').style.order=4;
 const grid=E('div','gridNav60');more.forEach(k=>grid.append(navBtn(k)));
 if(!pins.includes('calendar')&&!more.includes('calendar')&&page3!=='calendar')grid.prepend(navBtn('calendar'));menu.append(grid,B(navTitle,()=>{expand(false);customNav()},'navEdit60'));expand(false)
}
bar.addEventListener('click',e=>{if(!tray.contains(e.target))expand(false)},true);
let swipe;
bar.addEventListener('pointerdown',e=>{if(e.button||menu.contains(e.target))return;swipe={y:e.clientY,id:e.pointerId,v:opened}});
bar.addEventListener('pointermove',e=>{
 if(!swipe||swipe.id!==e.pointerId)return;const dy=e.clientY-swipe.y;
 if(Math.abs(dy)<7&&!swipe.moved)return;
 swipe.moved=true;bar.setPointerCapture(e.pointerId);tray.style.transition='none';
 tray.style.transform='translateY('+Math.max(0,Math.min(menu.offsetHeight,(swipe.v?0:menu.offsetHeight)+dy))+'px)'
});
let swallow=0;
bar.addEventListener('click',e=>{if(Date.now()<swallow){e.stopImmediatePropagation();e.preventDefault()}},true);
bar.onpointercancel=bar.onpointerup=e=>{
 if(!swipe)return;
 if(swipe.moved){swallow=Date.now()+240;tray.style.transition='';const dy=e.clientY-swipe.y;expand(e.type==='pointercancel'||Math.abs(dy)<24?swipe.v:dy<0)}
 swipe=null
};
function customNav(){
 const d=sheet(navTitle,'customNav60'),{pins,more}=currentNav(),groups=[pins,more,all.filter(k=>!pins.includes(k)&&!more.includes(k))],box=E('div'),labels=[T('Pasek · maks. 4|Bar · max 4|Панель · до 4'),T('Po rozwinięciu|Expanded|Розгорнуті'),T('Ukryte|Hidden|Приховані')];
 function moveKey(k,j,i){
 const a=groups.find(g=>g.includes(k)),dest=groups[j];
 if(a!==dest&&j===0&&dest.length>=4){more.push(dest.pop())}
 a.splice(a.indexOf(k),1);dest.splice(i,0,k);draw()
 }
 function draw(){
 box.replaceChildren();groups.forEach((g,j)=>{
 const zone=E('section','zone60');zone.dataset.zone=j;zone.append(E('b','',labels[j]));box.append(zone);
 g.forEach((k,i)=>{
 const r=E('div','row slot60'),h=B('⠿ '+names[k],()=>{}),sel=E('select');
 r.dataset.slot=k;[T('Pasek|Bar|Панель'),T('Menu|Menu|Меню'),T('Ukryte|Hidden|Сховані')].forEach((s,z)=>sel.add(new Option(s,z)));sel.value=j;sel.setAttribute('aria-label',names[k]);sel.onchange=()=>moveKey(k,+sel.value,groups[+sel.value].length);
 let latch,grab;
 h.style.touchAction='pan-y';
 function release(){clearTimeout(latch);grab=null;h.style.transform='';h.style.zIndex='';h.classList.remove('caught60')}
 function lift(p){release();grab={x:p.clientX,y:p.clientY};latch=setTimeout(()=>{if(grab){grab.ready=true;h.classList.add('caught60');h.style.zIndex=3}},600)}
 function slide(p,e){
 if(!grab)return;
 const dy=p.clientY-grab.y;
 if(!grab.ready){if(Math.hypot(dy,p.clientX-grab.x)>7)release();return}
 if(e.cancelable)e.preventDefault();
 grab.moved ||= Math.abs(dy)>7;
 h.style.transform='translateY('+dy+'px)';
 const bounds=d.getBoundingClientRect();
 if(p.clientY<bounds.top+70||p.clientY>bounds.bottom-70)d.scrollTop+=p.clientY<bounds.top+70?-18:18
 }
 function finish(p){
 const move=grab?.ready&&grab.moved;release();if(!move)return;
 h.style.pointerEvents='none';const el=document.elementFromPoint(p.clientX,p.clientY);
 const dest=el?.closest('[data-zone]'),slot=el?.closest('[data-slot]');
 if(!dest)return draw();const n=+dest.dataset.zone;moveKey(k,n,slot?groups[n].indexOf(slot.dataset.slot):groups[n].length)
 }
 h.onpointerdown=e=>{if(e.pointerType!=='touch'){h.setPointerCapture(e.pointerId);lift(e)}};
 h.onpointermove=e=>{if(e.pointerType!=='touch')slide(e,e)};
 h.onpointercancel=release;h.onpointerup=e=>{if(e.pointerType!=='touch')finish(e)};
 h.addEventListener('touchstart',e=>e.touches.length===1?lift(e.touches[0]):release(),{passive:true});
 h.addEventListener('touchmove',e=>slide(e.touches[0],e),{passive:false});
 h.ontouchcancel=release;h.ontouchend=e=>finish(e.changedTouches[0]);
 h.oncontextmenu=e=>e.preventDefault();
 r.append(h,sel,B('↑',()=>moveKey(k,j,Math.max(i-1,0))),B('↓',()=>moveKey(k,j,i+1)));zone.append(r)
 })
 })
 }
 const foot=E('div','row head60 foot60');
 foot.append(B(T('Domyślne|Default|Типові'),()=>{put('nav',null);drawNav();d.close()}),B(saveText,()=>{if(!put('nav',{pins,more}))return alert(bad);drawNav();d.close();if(!pins.includes(page3)&&!more.includes(page3))switch3('calendar')},'saveNav60'));
 d.append(E('p','',T('Przytrzymaj nazwę i przeciągnij lub użyj listy i strzałek. Fajrant! pozostaje na środku.|Drag a name or use menus and arrows. Clock Out stays centered.|Перетягніть назву або використайте меню та стрілки. Fajrant! завжди в центрі.')),box,foot);draw()
}
$('personal').after(B(navTitle,customNav,'custom60'));
const root=$('cards'),trash=B('🗑  '+T('Ukryj kafelek|Hide card|Сховати картку'),()=>{},'trash60'),addCard=B('＋  '+T('Dodaj kafelki|Add cards|Додати картки'),()=>Desk40.edit(),'addCard60');
document.body.append(trash);trash.hidden=true;$('calendar26').append(addCard);
const extras={food:'food50',mood:'mood51',timer:'fun14'};
let drag=null,blockClick=0;
function visible(){return Array.from(root.children).filter(n=>n.dataset.tile40&&!n.hidden&&n.offsetHeight)}
function paint(){
 stopDrag();drawNav();
 for(const n of root.querySelectorAll('.extra3'))n.dataset.tile40=n.dataset.key40;
 const v=ui3().desk40;
 for(const [k,id] of Object.entries(extras)){
 const n=$(id);if(!n)continue;n.dataset.tile40=k;
 if(k==='timer')root.append(n);
 if(v?.extra60?.[k]!=null)root.append(n)
 }
 const arr=visible(),ex=arr.filter(n=>v?.extra60?.[n.dataset.tile40]!=null);
 for(const n of ex)arr.splice(arr.indexOf(n),1);
 ex.sort((a,b)=>v.extra60[a.dataset.tile40]-v.extra60[b.dataset.tile40]);
 for(const n of ex){
 let i=v.extra60[n.dataset.tile40];if(arr[i]?.id==='driverCard'&&arr[i-1]?.id==='calendarCard')i++;
 root.insertBefore(n,arr[i]||null);arr.splice(i,0,n)
 }
 addCard.hidden=safe;
 $('exitSafe60').hidden=!safe;
}
function begin(e,p){
 if(safe||busy||drag||document.querySelector('dialog[open]'))return;
 const n=e.target.closest('[data-tile40]');if(!n||n.parentNode!==root||e.target.closest('input,select,textarea,a'))return;
 const g=drag={n,x:p.clientX,y:p.clientY,sy:scrollY,rev:state.rev};
 g.timer=setTimeout(()=>{
 if(drag!==g||busy||document.hidden||document.querySelector('dialog[open]')||Math.abs(scrollY-g.sy)>2)return stopDrag();
 g.active=true;n.classList.add('lift60');trash.hidden=false;expand(false);
 },600)
}
function updateDrag(e,p){
 const g=drag;if(!g)return;
 const dx=p.clientX-g.x,dy=p.clientY-g.y;
 if(!g.active){if(Math.hypot(dx,dy)>7)stopDrag();return}
 if(e.cancelable)e.preventDefault();
 g.moved ||= Math.hypot(dx,dy)>7;
 g.n.style.translate=dx+'px '+(dy+scrollY-g.sy)+'px';
 const r=trash.getBoundingClientRect();g.remove=p.clientX>=r.left&&p.clientX<=r.right&&p.clientY>=r.top&&p.clientY<=r.bottom;
 trash.classList.toggle('hot60',g.remove);
 g.target?.classList.remove('target60','after60');g.target=null;
 if(g.remove||!g.moved)return;
 if(p.clientY<65||p.clientY>innerHeight-65)scrollBy(0,p.clientY<65?-14:14);
 const dest=document.elementFromPoint(p.clientX,p.clientY)?.closest('[data-tile40]');
 if(dest&&dest!==g.n&&dest.parentNode===root){
 g.target=dest;const a=visible();g.after=a.indexOf(dest)>a.indexOf(g.n);dest.classList.add('target60');dest.classList.toggle('after60',g.after)
 }
}
function stopDrag(){
 const g=drag;if(!g)return;clearTimeout(g.timer);drag=null;
 if(!g.active)return;
 blockClick=Date.now()+420;g.n.classList.remove('lift60');g.n.style.translate='';g.target?.classList.remove('target60','after60');trash.hidden=true;trash.classList.remove('hot60')
}
function drop(e){
 const g=drag;if(!g?.active)return stopDrag();
 if(e.cancelable)e.preventDefault();
 stopDrag();
 if(!g.moved||busy||state.rev!==g.rev||(!g.remove&&!g.target))return;
 const a=Desk40.start(structuredClone(ui3())),{v,w}=a,k=g.n.dataset.tile40;
 const keys=visible().map(n=>n.dataset.tile40);
 if(g.remove){
 if(k==='timer'){Timer21.apply(false);return}
 if(k==='mood'||k==='food'){
 const label=k==='food'?'delivery50':'mood51';w[label].on=false
 }else v.on=v.on.filter(x=>x!==k)
 }else{
 let from=keys.indexOf(k),to=keys.indexOf(g.target.dataset.tile40);
 if(from<0||to<0)return;
 keys.splice(to,0,keys.splice(from,1)[0]);
 if(keys.includes('driver')&&keys.includes('cal')){
 if(k==='driver'){keys.splice(keys.indexOf('cal'),1);keys.splice(keys.indexOf('driver'),0,'cal')}
 else{keys.splice(keys.indexOf('driver'),1);keys.splice(keys.indexOf('cal')+1,0,'driver')}
 }
 v.order=[...new Set([...keys.filter(x=>!(x in extras)),...v.order])];v.custom=true;
 v.extra60={};for(const x of Object.keys(extras))if(keys.includes(x))v.extra60[x]=keys.indexOf(x)
 }
 Desk40.sync(a);const look={...state.look,ui:a.u};if(k==='mood'||k==='food')look.work30=w;
 save({look})
}
root.addEventListener('contextmenu',e=>{if(e.target.closest('[data-tile40]'))e.preventDefault()});
root.addEventListener('click',e=>{if(drag?.active||Date.now()<blockClick){e.preventDefault();e.stopImmediatePropagation()}},true);
root.addEventListener('touchstart',e=>e.touches.length===1?begin(e,e.touches[0]):stopDrag(),{passive:true,capture:true});
root.addEventListener('touchmove',e=>updateDrag(e,e.touches[0]),{passive:false,capture:true});
root.addEventListener('touchend',e=>{if(drag?.active)e.stopPropagation();drop(e)},{passive:false,capture:true});
root.addEventListener('touchcancel',stopDrag);
root.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&!e.button)begin(e,e)});
window.addEventListener('pointermove',e=>{if(drag&&e.pointerType!=='touch')updateDrag(e,e)});
window.addEventListener('pointerup',e=>{if(e.pointerType!=='touch')drop(e)});
window.addEventListener('pointercancel',stopDrag);
window.addEventListener('scroll',()=>{if(drag&&!drag.active)stopDrag()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopDrag();expand(false)}});
function log(code){const history=get('errors',[]);if(history[0]?.code===code&&Date.now()-history[0].at<10000)return;put('errors',[{at:Date.now(),code},...history].slice(0,20))}
window.addEventListener('error',()=>log('FJR-101'));window.addEventListener('unhandledrejection',()=>log('FJR-102'));
const diagnostic=T('Centrum diagnostyczne|Diagnostics|Діагностика'),safeText=T('Tryb bezpieczny|Safe mode|Безпечний режим');
function toggleSafe(){sessionStorage.setItem(localName+'safe60',safe?'0':'1');if(location.hash==='#safe60')history.replaceState(null,'',location.pathname+location.search);location.reload()}
$('calendar26').prepend(B(safeText+' · '+T('Wyjdź|Exit|Вийти'),toggleSafe,'exitSafe60'));$('exitSafe60').hidden=!safe;
$('prefs').append(B(diagnostic,diagnose,'diag60'));
function synced(){put('sync',Date.now())}
async function diagnose(){
 const d=sheet(diagnostic,'health60'),out=E('div'),msg=E('p'),ok='✓ OK',na='—',warn='⚠',history=E('details'),report=E('textarea'),desc=E('textarea');
 const dateStr=t=>t?new Date(t).toLocaleString(appLang312):na;
 function show(text){msg.textContent=text;msg.scrollIntoView({block:'nearest'})}
 const run=B(T('Uruchom diagnostykę|Run checks|Запустити перевірку'),scan);
 report.readOnly=true;report.hidden=true;report.rows=9;desc.placeholder=T('Opisz problem bez danych prywatnych|Describe the issue without private data|Опишіть проблему без приватних даних');
 const add=(text,fn)=>d.append(B(T(text),async()=>{try{await fn()}catch{show(T('Nie udało się wykonać testu.|Test failed.|Не вдалося виконати тест.'));log('FJR-109')}}));
 d.append(out,run,msg);
 add('Ponów synchronizację|Retry sync|Повторити синхронізацію',async()=>{if(!ownerId)return $('syncLabel').click();d.close();$('prefs').close();await syncNow()});
 add('Sprawdź aktualizacje|Check for updates|Перевірити оновлення',()=>{d.close();if(!$('prefs').open)$('options').click();$('updates52').open=true;$('check52').scrollIntoView();if(!$('version52')?.isConnected)$('check52').click()});
 add('Test powiadomienia lokalnego|Local notification test|Тест сповіщення',async()=>{
 if(window.Notification?.permission!=='granted')return show(T('Włącz powiadomienia pod dzwonkiem.|Enable notifications under the bell.|Увімкніть сповіщення під дзвіночком.'));
 const r=await navigator.serviceWorker.getRegistration();await r.showNotification('Fajranto',{body:T('Test lokalny · Powiadomienia|Local notification test|Локальна перевірка'),icon:'fajranto-180.png'});show(ok)
 });
 add('Test klucza urządzenia|Test passkey|Тест ключа доступу',()=>{if(!lockRecord?.bio)return show(T('Najpierw skonfiguruj klucz urządzenia.|Set up a passkey first.|Налаштуйте ключ доступу.'));d.close();$('prefs').close();$('nowLock').click()});
 add('Odśwież pliki aplikacji|Refresh app files|Оновити файли застосунку',async()=>{
 if(!navigator.onLine||!navigator.serviceWorker?.controller)throw Error();
 show('…');const mc=new MessageChannel();
 const success=await new Promise(resolve=>{const timer=setTimeout(()=>resolve(false),45000);mc.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data)};navigator.serviceWorker.controller.postMessage({repair60:currentVersion},[mc.port2])});
 if(!success){log('FJR-107');throw Error()}show(T('Pliki pobrane. Otwórz ponownie aplikację.|Files refreshed. Reopen the app.|Файли оновлено. Відкрийте застосунок знову.'))
 });
 add('Przywróć wygląd · podgląd|Reset style · preview|Відновити вигляд · перегляд',()=>{d.close();$('studioBtn').click();$('reset32').click()});
 add('Tryb bezpieczny · przeładuj|Toggle safe mode · reload|Безпечний режим · перезапуск',()=>{if(!busy&&confirm(safeText+' · '+T('Przeładować aplikację?|Reload app?|Перезавантажити?')))toggleSafe()});
 const errors={'101':'JavaScript','102':'Promise','103':'IndexedDB','104':'Sync','105':'Data','106':'Push','107':'Cache','109':'Test'};
 d.append(history,desc,report);
 add('Przygotuj raport|Prepare report|Створити звіт',()=>{
 report.value=['Fajranto '+currentVersion,out.innerText,...get('errors',[]).map(x=>x.code+' '+dateStr(x.at)),desc.value].join('\n');report.hidden=false;report.focus();report.select()
 });
 add('Kopiuj raport|Copy report|Копіювати звіт',async()=>{report.previousElementSibling.blur();report.nextElementSibling.click();await navigator.clipboard.writeText(report.value);show(ok)});
 async function scan(){
 run.disabled=true;out.replaceChildren();let issues=0;
 const row=(s,v,err=false)=>{if(err)issues++;line(out,T(s),(err?warn+' ':'')+v)};
 try{
 row('Wersja|Version|Версія',currentVersion);
 row('System|System|Система',ios31()?'iOS':/Android/.test(navigator.userAgent)?'Android':navigator.platform);
 row('Tryb|Mode|Режим',safe?safeText:matchMedia('(display-mode:standalone)').matches||navigator.standalone?'PWA':'Web');
 row('Internet|Internet|Інтернет',navigator.onLine?'Online':'Offline',!navigator.onLine);
 row('Konto|Account|Обліковий запис',ownerId?ok:T('Lokalnie|Local|Локально'));
 if(ownerId){
 const failed=conflictRow||state.base!==state.token||!navigator.onLine||fail41>0;
 row('Synchronizacja|Sync|Синхронізація',syncing?'…':failed?T('Do sprawdzenia|Check|Перевірити'):dateStr(get('sync')),!!failed);
 try{const res=await api.auth.getUser();if(res.error||res.data.user?.id!==ownerId)throw Error();row('Chmura|Cloud|Хмара',ok)}catch{row('Chmura|Cloud|Хмара',na,true);log('FJR-104')}
 }
 try{validate(state);row('Dane|Data|Дані',ok)}catch{row('Dane|Data|Дані','FJR-105',true);log('FJR-105')}
 try{
 const at=await new Promise((resolve,reject)=>{let time=0;const tx=db.transaction('data');for(let i=0;i<7;i++){const q=tx.objectStore('data').get('daily41-'+i);q.onsuccess=()=>{time=Math.max(time,q.result?.at||0)}}tx.oncomplete=()=>resolve(time);tx.onabort=reject});
 row('Pamięć lokalna|Local storage|Сховище',ok);row('Kopia dzienna|Daily backup|Денна копія',dateStr(at))
 }catch{row('Pamięć lokalna|Local storage|Сховище','FJR-103',true);log('FJR-103')}
 const size=await navigator.storage?.estimate?.().catch(()=>null);
 if(size?.usage)row('Pamięć witryny|Site storage|Пам’ять сайту',(size.usage/1048576).toFixed(1)+' MB');
 const reg=await navigator.serviceWorker?.getRegistration(),sub=await reg?.pushManager?.getSubscription().catch(()=>null);
 row('Powiadomienia|Notifications|Сповіщення',({denied:T('Zablokowane|Blocked|Заблоковані'),granted:ok,default:T('Brak zgody|Not granted|Без дозволу')})[window.Notification?.permission]||na,window.Notification?.permission==='denied');
 row('Subskrypcja push|Push subscription|Підписка push',sub?ok:na);
 row('Klucz urządzenia|Passkey|Ключ доступу',lockRecord?.bio?ok:na);
 row('Animacje|Motion|Рух',$('motion').selectedOptions[0]?.textContent||na);
 row('Aktualizacja|Update|Оновлення',$('version52')?.textContent||$('msg52')?.textContent||na);
 }catch{issues++;log('FJR-109')}
 out.prepend(E('b','',issues?warn+' '+T('Wymaga uwagi|Needs attention|Потребує уваги'):T('✓ Testy zakończone|✓ Checks complete|✓ Завершено')));
 history.replaceChildren(E('summary','',T('Historia błędów|Error history|Історія помилок')+' · '+get('errors',[]).length));
 for(const x of get('errors',[]))line(history,x.code+' '+errors[x.code.slice(-3)],dateStr(x.at));
 run.disabled=false
 }
 scan()
}
return {log,drawNav,navHas:k=>{const n=currentNav();return n.pins.includes(k)||n.more.includes(k)},paint,profileButton,method,remember,batch,reset,synced,safe,plain,get dragging(){return !!drag?.active}}
})();
