'use strict';
const B01=(()=>{
const T=loc312,today=()=>iso(new Date()),btn=button33;
const node=(tag,cls='',txt='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;return el};
const num=n=>n.toLocaleString(appLang312,{maximumFractionDigits:2}),read=()=>state.look.beta01||{};
const prefs=T('Osiągnięcia','Achievements','Досягнення'),all=T('Wszystkie','All','Усі'),lockedName=T('Do odblokowania','To unlock','Розблокування'),left=T('Do zaplanowania','Unallocated','Залишилось'),used=T('Wykorzystane','Used','Використано'),planned=T('Planowane','Planned','Заплановано'),dayWord=T('dni','days','дн.');
const cats=[
 ['Klasyki Fajranto|Fajranto Classics|Класика Fajranto',[18,19,20,21,26,...Array.from({length:13},(_,i)=>50+i)]],
 ['Motoryzacja|Cars|Авто',[2,5,14,17,29,39,42]],['Miasta|Cities|Міста',[3,5,29,36,38,42]],['Sport|Sports|Спорт',[39,40,41]],['Popkultura|Pop culture|Попкультура',[1,3,4,43,44,45,46]],['Natura|Nature|Природа',[6,7,10,11,12,13,15,22,24,25,27,31,32,33,34,35,37]],['Kosmos|Space|Космос',[8,16,28]],['Sezonowe|Seasonal|Сезонні',[23,30,47,48,49]],['Exclusive|Exclusive|Exclusive',rewards01.map((_,i)=>63+i)]];
const match=(n,i)=>cats[i][1].includes(n);
const labels=T(
'Pierwszy krok|Rozgrzewka|Setka|Pół tysiąca|Tysięcznik|Diamentowy staż|Legenda Fajranto|Nieskończoność|Pierwsze 50 zł|Pięćsetka|Pierwsze 5 tysięcy|Dobry kierunek|Złota skarbonka|Duży krok|Imperium|Pół miliona|Miły gest|Drobne się zbierają|Ulubieniec klientów|Złote dłonie|Hojny klient|Mistrz napiwków|Witaj w Fajranto|Nowy miesiąc|Pierwszy kwartał|Pół roku razem|Pierwsze urodziny|Weteran|Stara gwardia|Stylista|Kameleon|Kolekcjoner|Po swojemu|Podróżnik|Planista|Cel osiągnięty|Czas na odpoczynek|Bezpieczna przystań|Podsumowanie|Nocna sowa|Szczęśliwa siódemka|Idealna godzina|Powrót do przeszłości|Odkrywca|Sylwestrowy fajrant|Tajemniczy gość',
'First step|Warm-up|A hundred|Half a thousand|A thousand|Diamond tenure|Fajranto legend|Infinity|First 50|Five hundred|First five thousand|On track|Golden savings|Big step|Empire|Half a million|Kind gesture|It adds up|Customer favorite|Golden hands|Generous customer|Tip master|Welcome to Fajranto|New month|First quarter|Half a year|First birthday|Veteran|Old guard|Stylist|Chameleon|Collector|My way|Traveler|Planner|Goal achieved|Time off|Safe harbor|Recap|Night owl|Lucky seven|Perfect hour|Back in time|Explorer|New Year’s Eve|Mystery guest',
'Перший крок|Розминка|Сотня|Пів тисячі|Тисяча|Діамантовий стаж|Легенда Fajranto|Нескінченність|Перші 50|П’ятсот|Перші 5 тисяч|Гарний напрямок|Золота скарбничка|Великий крок|Імперія|Пів мільйона|Приємний жест|Дрібниці накопичуються|Улюбленець клієнтів|Золоті руки|Щедрий клієнт|Майстер чайових|Вітаємо у Fajranto|Новий місяць|Перший квартал|Пів року разом|Перший день народження|Ветеран|Стара гвардія|Стиліст|Хамелеон|Колекціонер|По-своєму|Мандрівник|Планувальник|Мету досягнуто|Час відпочинку|Безпечна гавань|Підсумок|Нічна сова|Щаслива сімка|Ідеальна година|Назад у минуле|Дослідник|Новорічна зміна|Таємничий гість').split('|');
const bonus=[2,3,4,5,6,7,10,13,36,26,30,-5,-30];
function finished02(r,now=new Date()){
 const end=new Date(r.day+'T00:00:00');
 end.setMinutes(r.b+(r.b<r.a?1440:0));
 return end<=now
}
function stats(s,year){
 const daily=new Map(),clock02=new Date();

 let pay=0,tip=0,n=0,max=0,mid=false,perfect=false,lucky=false,retro=false,nye=false;
 const months={},dates=new Set(),now=today();
 for(const r of s.rows){
 if(!year&&!finished02(r,clock02))continue;
 const ps=parts(r);
 for(const part of ps){
 let p=part;
 if(!year){
 const day=daily.get(p.d)||{pay:0,tip:0};
 p={...part,pay:r.rate<=60000?Math.min(part.pay,120000-day.pay):0,tip:r.tip<=150000?Math.min(part.tip,15000-day.tip):0};
 day.pay+=p.pay;day.tip+=p.tip;daily.set(p.d,day);
 }
 if(year&&p.d.slice(0,4)!==year)continue;
 dates.add(p.d);n+=p.n;pay+=p.pay;tip+=p.tip;max=Math.max(max,year?p.tip:r.tip<=150000?r.tip:0);
 const m=months[p.d.slice(0,7)]??={pay:0,n:0};m.pay+=p.pay;m.n+=p.n
 }
 mid||=r.b<r.a;perfect||=(r.b-r.a+1440)%1440===720;lucky||=r.tip===700;
 retro||=r.day.slice(0,4)<now.slice(0,4)&&r.day<=String(+now.slice(0,4)-1)+now.slice(4);
 nye||=move(r.day,Number(r.b<r.a)).endsWith('-12-31')
 }
 return {pay,tip,n,max,mid,perfect,lucky,retro,nye,months,dates}
}
function tally(s,z){
 const t=stats(s),l=s.look,goals=Object.entries(l.goals||{}),months=Object.keys(t.months).length;
 const goal=goals.some(([k,v])=>k.length===7&&(v.pay||v.n)&&t.months[k]&&t.months[k].pay>=v.pay&&t.months[k].n>=v.n);
 const now=today(),start=z.start||now,elapsed=Math.max(0,12*(+now.slice(0,4)- +start.slice(0,4))+(+now.slice(5,7)- +start.slice(5,7))-Number(now.slice(8)<start.slice(8)));
 const rows=[],units=T('mies.','mo.','міс.'),net=T('Na rękę bez napiwków','Take-home pay excluding tips','На руки без чайових'),tips=T('Napiwki','Tips','Чайові');
 function add(v,g=1,h='',u=''){rows.push({v:+v,g,h,u})}
 add(t.dates.size,1,T('Zapisz zmianę','Log a shift','Запиши зміну'));
 for(const h of [10,100,500,1000,2500,5000,10000])add(t.n/60,h,T('Czas pracy','Hours worked','Час роботи'),'h');
 for(const v of [50,500,5000,12500,25000,50000,125000,500000])add(t.pay/100,v,net,'PLN');
 add(t.tip>0,1,T('Pierwszy napiwek','First tip','Перші чайові'));
 for(const v of [50,250,500])add(t.tip/100,v,tips,'PLN');
 add(t.max/100,50,T('Jeden napiwek','One tip','Одні чайові'),'PLN');add(t.tip/100,2500,tips,'PLN');
 add(true,1,T('Pierwsze uruchomienie','First launch','Перший запуск'));
 for(const n of [2,3])add(months,n,T('Miesiące z wpisami','Months with entries','Місяці із записами'),units);
 for(const n of [6,12,24,36])add(elapsed,n,T('Staż od pierwszego uruchomienia wersji Beta','Time since first Beta launch','З першого запуску бета-версії'),units);
 const h=T('Zapisz inny motyw|Różne zapisane motywy|Ulubione motywy|Ustaw własne zdjęcie|Wypróbuj kategorie podstawowe|Ustaw cel|Zrealizuj cel miesięczny|Oznacz urlop|Pobierz kopię|Otwórz Wrapped|Zmiana przez północ|Napiwek 7 zł|Zmiana dokładnie 12 h|Wpis sprzed co najmniej roku|Dotknij logo 7 razy|Koniec zmiany 31 grudnia|Otwórz 29 lutego','Save a different theme|Distinct saved themes|Favorite themes|Use your own photo|Try all basic categories|Set a goal|Reach a monthly goal|Mark vacation|Download a backup|Open Wrapped|Overnight shift|7 PLN tip|Exactly 12 hours|Entry at least a year old|Tap the logo 7 times|Finish a shift on December 31|Open on February 29','Збережи іншу тему|Різні збережені теми|Улюблені теми|Додай власне фото|Спробуй основні категорії|Установи ціль|Виконай місячну ціль|Познач відпустку|Завантаж копію|Відкрий Wrapped|Нічна зміна|Чайові 7 злотих|Зміна рівно 12 год|Запис річної давнини|Торкнися логотипа 7 разів|Кінець зміни 31 грудня|Відкрий 29 лютого').split('|');
 const events=z.events||[],ids=z.ids||[];
 [events.includes('style'),ids.length,l.fav33?.length||0,!!(l.photo||l.wall32),cats.slice(0,8).filter((c,i)=>ids.some(n=>match(n,i))).length,goals.some(([,v])=>v.pay||v.n),!!goal,Object.values(l.marks32||{}).includes(2),events.includes('copy')||!!settings.exported,events.includes('wrapped'),t.mid,t.lucky,t.perfect,t.retro,events.includes('logo'),t.nye,now.endsWith('02-29')].forEach((v,i)=>add(v,({1:10,2:10,4:8})[i]||1,h[i]));
 return rows
}
const idOf=l=>l.fx32?.theme>=0?l.fx32.theme+26:l.art||0;
function valid(z){
 return z===undefined||!!(z&&typeof z==='object'&&validDate(z.start)&&Array.isArray(z.ids)&&z.ids.length<=76&&z.ids.every(i=>integer(i,75))&&Array.isArray(z.events)&&z.events.every(k=>['copy','style','wrapped','logo'].includes(k))&&z.won&&Object.entries(z.won).every(([i,d])=>integer(+i,45)&&validDate(d)))
}
function collect(s,prev={}){
 const b=s.look.beta01||{},id=idOf(s.look),now=today();
 const z={start:[b.start,prev.start,now].filter(Boolean).sort()[0],ids:[...new Set([...(prev.ids||[]),...(b.ids||[]),id])].filter(Boolean),events:[...new Set([...(prev.events||[]),...(b.events||[])])],won:{...prev.won,...b.won}};
 if(id&&id!==idOf(state.look)&&!z.events.includes('style'))z.events.push('style');
 if(id&&z.ids.at(-1)!==id)z.ids=z.ids.filter(n=>n!==id).concat(id);
 const earned=[];
 tally(s,z).forEach(({v,g},i)=>{if(v>=g&&!z.won[i]){z.won[i]=now;earned.push(i)}});
 return {z,earned}
}
function award(next,dialog,mode){
 const {z,earned}=collect(next,read());next.look={...next.look,beta01:z};return earned
}
let synced=false,started01=false,queue=[],timer;
function ready(){
 if(synced)return;synced=true;setTimeout(check,100)
}
function check(){
 if(!started01||!synced||busy||stopped||exiting||conflictRow||document.hidden||document.body.classList.contains('guarded'))return;
 if(ownerId&&(syncing||again||!known||state.base!==state.token))return;
 const result=collect(state);
 if(JSON.stringify(result.z)!==JSON.stringify(read()))save({})
}
function event(k){
 if(!started01||!synced||read().events?.includes(k)||conflictRow)return;
 if(busy){setTimeout(()=>event(k),250);return}
 const {z}=collect(state);z.won=read().won||{};z.events.push(k);save({look:{...state.look,beta01:z}})
}
const count=(z=read())=>Object.keys(z.won||{}).length;
function condition(j){
 const won=read().won||{},b=bonus[j];
 return b>=0?!!won[b]:b===-5?Object.keys(won).filter(i=>+i>=39).length>=5:count()>=30
}
const locked=i=>i>=63&&!condition(i-63);
const localKey=k=>localName+accountSuffix()+':beta:'+k;
function get(k){try{return localStorage.getItem(localKey(k))}catch{return null}}
function put(k,v){try{localStorage.setItem(localKey(k),v)}catch{}}
function dialog(id,title){
 const d=node('dialog','d01');d.id=id;
 const h=node('div','row');h.append(node('b','',title),btn('×',()=>d.close()));h.lastChild.setAttribute('aria-label',T('Zamknij','Close','Закрити'));d.append(h);document.body.append(d);return d
}
const album=dialog('album01','🏆 '+prefs),stage=dialog('stage01','Fajranto Wrapped'),toast=dialog('prize01',prefs);
const body=node('div');album.append(body);
function systemAlert(){
 if(get('alerts')!=='yes'||globalThis.Notification?.permission!=='granted'||!navigator.serviceWorker)return;
 navigator.serviceWorker.getRegistration().then(r=>r?.showNotification('Fajranto',{body:T('Nowe osiągnięcie czeka w aplikacji.','A new achievement is waiting in the app.','Нове досягнення чекає в застосунку.'),icon:'fajranto-192.png',tag:'fajranto-achievement'})).catch(()=>{})
}
function notify(ids,mode){
 if(mode==='remote'){synced=false;return;}
 if(album.open)draw();
 if(!ids.length||get('alerts')==='no')return;
 queue.push(...ids);put('unread','1');badge();systemAlert();clearTimeout(timer);timer=setTimeout(announce,550)
}
function announce(){
 if(!queue.length||get('alerts')==='no')return;
 if(document.hidden||document.querySelector('dialog[open]')||document.body.classList.contains('guarded')||!$('thanks').hidden)return;
 const ids=queue.splice(0);toast.replaceChildren(toast.firstChild);
 const names=ids.map(i=>masked&&(i>=8&&i<=21||i===40)?'★':labels[i]);
 toast.append(node('div','medal01','🏆'),node('h2','',ids.length===1?names[0]:T('Zdobyte odznaki','Badges earned','Здобуті відзнаки')+' · '+ids.length));
 if(ids.length>1)toast.append(node('p','',names.slice(0,4).join(' · ')+(ids.length>4?' …':'')));
 const gifts=bonus.map((b,j)=>ids.includes(b)||b===-5&&condition(j)&&Object.keys(read().won).filter(i=>+i>=39&&!ids.includes(+i)).length<5||b===-30&&condition(j)&&count()-ids.length<30?rewards01[j]:'').filter(Boolean);
 if(gifts.length)toast.append(node('p','', '🎁 '+gifts.join(' · ')));
 const go=btn(prefs,()=>{toast.close();openAlbum()});go.className='primary';toast.append(go,btn(T('Później','Later','Пізніше'),()=>toast.close()));
 if(!reduced.matches&&$('motion').value!=='0')for(let i=0;i<24;i++){let p=node('i','conf01');p.style.cssText='left:'+i*4+'%;animation-delay:'+i%6*.09+'s;background:'+['#ffb178','#89dab5','#b4a9ff'][i%3];toast.append(p)}
 toast.showModal()
}
const hub=node('div','hub01'),trophy=btn('🏆 '+prefs,openAlbum,'trophy01'),annual=btn('✦ Wrapped',()=>wrapped(selected.slice(0,4)));
hub.append(trophy,annual);$('calendarCard').before(hub);
const off=btn('',openMark,'days01');$('calendarCard').append(off);
function badge(){
 trophy.hidden=get('hide')==='1';trophy.textContent='🏆 '+prefs+(get('unread')==='1'?' •':'')+(get('level')==='1'?' · '+Math.min(50,1+Math.floor(count()*49/46)):'')
}
function leave(yr,q){
 let a=0,b=0;const now=today();
 for(const [d,k] of Object.entries(state.look.marks32||{}))if(k===2&&d.startsWith(yr)){if(d<=now)a++;else b++}
 return used+' '+a+' · '+planned+' '+b+' · '+left+' '+(q-a-b)
}
function home(){
 $('calendarCard').before(hub);badge();const yr=selected.slice(0,4),q=state.look.quota32??26;
 off.textContent=kinds[2]+' '+yr+' · '+q+' '+dayWord+'  ›\n'+leave(yr,q);
 if(document.body.classList.contains('guarded'))return
}
function requestAlerts(){
 put('alerts','yes');
 if('Notification'in window&&Notification.permission==='default')Notification.requestPermission().then(()=>{updateOffer();controls()}).catch(updateOffer);
 updateOffer()
}
const ask=node('div','offer01'),info=node('p'),enable=btn('',requestAlerts),later=btn(T('Później','Later','Пізніше'),()=>{put('asked','1');ask.hidden=true}),remind=btn('🔔 '+T('Ustaw przypomnienia','Set reminders','Налаштувати нагадування'),()=>{
 put('asked','1');if(newsDialog.open)$('newsOk').click();if(toolsReady)panel('push31')
});
function updateOffer(){
 const granted=globalThis.Notification?.permission==='granted';
 info.textContent=get('alerts')==='yes'?(granted?T('Powiadomienia o odznakach są włączone.','Badge notifications enabled.','Сповіщення про відзнаки ввімкнено.'):T('Odznaki zobaczysz w aplikacji. Sprawdź uprawnienia telefonu.','In-app badges enabled. Check device permissions.','Відзнаки в застосунку ввімкнено. Перевір дозволи пристрою.')):T('Chcesz dostawać powiadomienia o nowych osiągnięciach?','Get notifications for new achievements?','Отримувати сповіщення про нові досягнення?');
 enable.textContent=T('Włącz powiadomienia','Enable alerts','Увімкнути сповіщення');
 enable.hidden=later.hidden=get('alerts')==='yes';remind.disabled=!toolsReady;if(!toolsReady&&newsDialog.open)setTimeout(updateOffer,250)
}
ask.append(info,enable,later,remind);$('newsTitle').after(ask);
function showOffer(){ask.hidden=$('latestLabel').hidden||get('asked')==='1'||!!get('alerts');updateOffer()}
new MutationObserver(showOffer).observe(newsDialog,{attributes:true,attributeFilter:['open']});
$('newsOk').addEventListener('click',()=>put('asked','1'));
const extra=btn('🏆 '+prefs,openAlbum);$('personal').after(extra);
const flags=node('div','flags01');$('tools').querySelector('.row').after(flags);
function controls(){
 flags.replaceChildren();
 function toggle(k,title,on,change){
 const lab=node('label','check01'),box=node('input');box.type='checkbox';box.checked=on;box.id='opt01'+k;box.onchange=()=>{change(box.checked);badge()};lab.append(box,node('span','',title));flags.append(lab)
 }
 toggle('alerts',T('Powiadomienia o osiągnięciach','Achievement alerts','Сповіщення про досягнення'),get('alerts')!=='no',v=>{if(v)requestAlerts();else{queue=[];put('alerts','no')}});
 if(get('alerts')==='yes'&&globalThis.Notification?.permission!=='granted')flags.append(node('p','',info.textContent));
 if(get('alerts')!=='yes'||globalThis.Notification?.permission!=='granted')flags.append(btn(T('Zezwól na telefonie','Allow on device','Дозволити на пристрої'),()=>{requestAlerts();controls()}));
 toggle('home',T('Osiągnięcia na ekranie głównym','Achievements on home screen','Досягнення на головному екрані'),get('hide')!=='1',v=>put('hide',v?'0':'1'));
 toggle('level',T('Pokaż poziom','Show level','Показувати рівень'),get('level')==='1',v=>put('level',v?'1':'0'))
}
$('tools').addEventListener('toggle',controls);
const opts=btn('⚙ '+T('Opcje','Options','Параметри'),()=>{if(flags.parentElement===album){$('tools').querySelector('.row').after(flags)}else{controls();album.insertBefore(flags,body)}});
album.firstChild.firstChild.after(opts);
album.onclose=()=>{$('tools').querySelector('.row').after(flags)};
let filter=0;
function openAlbum(){
 queue=[];put('unread','0');badge();draw();album.showModal();album.scrollTop=0
}
function draw(){
 const z=read(),won=z.won||{},n=count(),level=Math.min(50,1+Math.floor(n*49/46));
 const rank=T('Nowicjusz|Praktykant|Specjalista|Ekspert|Mistrz|Weteran|Legenda','Rookie|Apprentice|Specialist|Expert|Master|Veteran|Legend','Новачок|Стажер|Спеціаліст|Експерт|Майстер|Ветеран|Легенда').split('|')[[1,5,10,20,30,40,50].filter(k=>level>=k).length-1];
 body.replaceChildren();
 const summary=node('div','summary01'),bar=node('progress');bar.max=46;bar.value=n;
 summary.append(node('h2','',n+' / 46 · '+Math.floor(n/46*100)+'%'),bar,node('div','','🎁 '+bonus.filter((_,j)=>condition(j)).length+' / 13 · Exclusive'));
 if(get('level')==='1')summary.append(node('p','',rank+' · '+level+'/50 · '+100*n+' XP'));
 body.append(summary);
 const rules=node('details','rules02');
 rules.append(node('summary','',T('Jak liczymy osiągnięcia?','How do achievements work?','Як враховуємо досягнення?')),node('p','',T('Liczą się zakończone zmiany. Z każdego dnia do odznak zaliczamy do 1200 zł wynagrodzenia i 150 zł napiwków. Stawka powyżej 600 zł/h wyklucza zarobek z tej zmiany, a napiwek powyżej 1500 zł pomijamy. Dotyczy też odznaki za cel. W historii i podsumowaniach zostają pełne kwoty.','Only completed shifts count. Badges count up to PLN 1200 pay and PLN 150 tips per day. Pay at rates over PLN 600/h and individual tips over PLN 1500 are excluded. This includes the goal badge. Reports keep full amounts.','Враховуємо завершені зміни. Для відзнак зараховуємо до 1200 зл заробітку та 150 зл чайових на день. Заробіток за ставкою понад 600 зл/год і окремі чайові понад 1500 зл не враховуємо. Це стосується й відзнаки за ціль. У звітах залишаються повні суми.')));
 body.append(rules);
 const gallery=btn('🎁 '+T('Zobacz nagrody','See rewards','Переглянути нагороди'),()=>{album.close();if(!$('prefs').open)$('options').click();$('studioBtn').click();category.value='8';search.value='';drawGallery33();preview33()});
 const group=node('div','group01');
 [all,T('Zdobyte','Earned','Здобуті'),T('W toku','In progress','У процесі'),T('Ukryte','Hidden','Приховані')].forEach((t,i)=>{const a=btn(t,()=>{filter=i;draw()});a.setAttribute('aria-pressed',String(filter===i));group.append(a)});
 body.append(gallery,group);
 tally(state,z).forEach(({v,g,h,u},i)=>{
 const done=won[i],secret=i>=39&&!done,private01=masked&&(i>=8&&i<22||i===40);
 if(filter===1&&!done||filter===2&&(done||i>=39)||filter===3&&i<39)return;
 const item=node('div','award01'+(done?' won01':'')),gift=bonus.indexOf(i);
 const detail=node('div');detail.append(node('b','',secret?'???':private01?'••••':labels[i]));
 if(!secret&&!private01){
 detail.append(node('div','',h+(u?' · '+num(g)+' '+u:'')));
 if(!done&&g>1){let bar=node('progress');bar.max=g;bar.value=Math.min(g,v);detail.append(bar,node('small','',num(v)+' / '+num(g)+' '+u))}
 }
 if(done)detail.append(node('small','',date(done).toLocaleDateString(appLang312)));
 if(gift>=0)detail.append(node('div','gift01','🎁 '+rewards01[gift]));
 item.append(node('span','',done?['🏆','🏅','💎','🌟'][i%4]:secret?'🔒':'◇'),detail);body.append(item)
 });
 if(!n)body.append(node('p','',T('Po synchronizacji sprawdzimy historię.','Checking after sync.','Перевіримо історію після синхронізації.')))
}
const category=node('select'),search=node('input'),sort=node('select'),locknote=node('div','lock01');
category.id='category01';category.add(new Option(T('Kategorie','Categories','Категорії'),'-1'));
cats.forEach(([s],i)=>category.add(new Option(T(...s.split('|')),i)));
search.type='search';search.id='search01';search.placeholder=T('Szukaj motywu…','Search themes…','Знайти тему…');search.setAttribute('aria-label',search.placeholder);
['A–Z','Z–A',T('Najnowsze','Newest','Найновіші'),T('Ostatnie','Recent','Останні')].forEach((s,i)=>sort.add(new Option(s,i)));
const selectRow=node('div','group01');selectRow.append(category,sort);$('tiles').before(search,selectRow);$('studioFoot').before(locknote);
for(const el of [sort,category,search])el.oninput=e=>{e.stopPropagation();drawGallery33();preview33()};
function order(src){
 const q=search.value.trim().toLocaleLowerCase(appLang312),c=+category.value;
 let list=src.filter(i=>(c<0||match(i,c))&&titles33[i].toLocaleLowerCase(appLang312).includes(q));
 if(sort.value==='1')list.reverse();if(sort.value==='2')list.sort((a,b)=>b-a);
 if(sort.value==='3'){const ids=read().ids||[];list.sort((a,b)=>ids.lastIndexOf(b)-ids.lastIndexOf(a))}
 return list
}
function lockedId(i){const v=$('paper').value;return locked(i)?i:/^\d+$/.test(v)&&locked(+v+26)?+v+26:0}
function lockInfo(i){
 const id=lockedId(i),j=id-63,b=bonus[j];$('done32').disabled=!!id;locknote.hidden=!id;
 if(!id)return;
 let rule;
 if(b<0)rule=b===-5?T('5 ukrytych odznak','5 hidden badges','5 прихованих відзнак'):T('30 odznak','30 badges','30 відзнак');
 else{const r=tally(state,read())[b];rule=masked&&r.u==='PLN'?'••••':labels[b]+' · '+r.h+(r.g>1?' '+num(r.v)+' / '+num(r.g)+' '+r.u:'')}
 locknote.textContent='🔒 '+titles33[id]+' · '+rule
}
const canSave=()=>!lockedId(chosen33());
$('studioBtn').addEventListener('click',()=>{category.value='-1';search.value='';drawGallery33();preview33()});
$('tiles').addEventListener('click',e=>{if(e.target.closest('.choose33')&&locked(chosen33()))locknote.scrollIntoView({block:'nearest'})});
let yr,step,hide;
const slide=node('div','slide01'),yrSelect=node('select'),turn=node('div','group01');
const maskBtn=btn('',()=>{hide=!hide;show()}),download=btn(T('Zapisz PNG','Save PNG','Зберегти PNG'),()=>{
 const c=node('canvas');c.width=1080;c.height=1512;const g=c.getContext('2d'),grad=g.createLinearGradient(0,0,500,1512);grad.addColorStop(0,'#1a132f');grad.addColorStop(.7,'#682650');grad.addColorStop(1,'#ff8b67');g.fillStyle=grad;g.fillRect(0,0,c.width,c.height);g.fillStyle='#ffcb85';g.beginPath();g.arc(860,1380,171,0,Math.PI*2);g.fill();g.fillStyle='#2c1336';g.beginPath();g.moveTo(0,1512);g.lineTo(0,1270);g.lineTo(300,1390);g.lineTo(560,1300);g.lineTo(875,1425);g.lineTo(1080,1250);g.lineTo(1080,1512);g.fill();g.fillStyle='white';g.font='bold 66px sans-serif';g.fillText('Fajranto Wrapped',70,130);g.fillStyle='#ffcb85';g.font='bold 115px sans-serif';g.fillText(yr,70,275);g.fillStyle='white';g.font='46px sans-serif';report().forEach(([k,v],i)=>{g.fillText(k,70,413+i*119,485);g.textAlign='right';g.fillText(v,1010,413+i*119,445);g.textAlign='left'});const a=node('a');a.download='Fajranto-Wrapped-'+yr+'.png';a.href=c.toDataURL();a.click()
});
function report(){
 const t=stats(state,yr),best=Object.keys(t.months).sort((a,b)=>t.months[b].pay-t.months[a].pay)[0],vac=Object.entries(state.look.marks32||{}).filter(([d,v])=>d.startsWith(yr)&&v===2&&d<=today()).length;
 const out=[[T('Czas pracy','Hours','Час роботи'),duration(t.n)],[T('Dni pracy','Workdays','Робочі дні'),String(t.dates.size)],[T('Urlop','Vacation','Відпустка'),vac+' '+(vac===1?T('dzień','day','день'):dayWord)]];
 if(!hide&&!masked)out.push([T('Na rękę bez napiwków','Net excluding tips','На руки без чайових'),money(t.pay)],[T('Napiwki','Tips','Чайові'),money(t.tip)],[T('Najwyższa wypłata','Highest pay','Найбільша виплата'),best?names26[+best.slice(5)-1]:'—'],[T('Najwyższy napiwek','Largest tip','Найбільші чайові'),money(t.max)]);
 return out
}
function show(){
 const rows=report();step=Math.min(step,rows.length);
 slide.replaceChildren(node('b','','FAJRANTO  /  '+yr+'　'+(step+1)+' · '+(rows.length+1)));
 if(step===rows.length)for(const [k,v] of rows){const row=node('div','row');row.append(node('span','',k),node('b','',v));slide.append(row)}
 else slide.append(node('p','',rows[step][0]),node('strong','',rows[step][1]));
 maskBtn.disabled=masked;maskBtn.textContent=hide||masked?T('Pokaż kwoty','Show amounts','Показати суми'):T('Ukryj kwoty','Hide amounts','Сховати суми');
 turn.firstChild.disabled=step===0;turn.lastChild.textContent=step===rows.length?'↻':'→';
 if(!reduced.matches&&$('motion').value!=='0')slide.animate([{opacity:.3,transform:'translateY(7px)'},{opacity:1,transform:'none'}],{duration:380})
}
turn.append(btn('←',()=>{step=Math.max(0,step-1);show()}),maskBtn,btn('→',()=>{step=(step+1)%(report().length+1);show()}));stage.append(yrSelect,slide,turn,download);
yrSelect.onchange=()=>{yr=yrSelect.value;step=0;show()};
function wrapped(y){
 yr=y;step=0;hide=true;yrSelect.replaceChildren();
 const years=new Set([y,today().slice(0,4),...state.rows.flatMap(parts).map(p=>p.d.slice(0,4)),...Object.keys(state.look.marks32||{}).map(d=>d.slice(0,4))]);
 [...years].sort().reverse().forEach(k=>yrSelect.add(new Option(k,k)));yrSelect.value=yr;
 stage.showModal();show();event('wrapped')
}
const cal=$('calendarCard');let touch=null,until=0;
cal.addEventListener('touchstart',e=>{touch=e.touches.length===1?e.touches[0]:null},{passive:true});
cal.addEventListener('touchcancel',()=>touch=null);
cal.addEventListener('touchend',e=>{if(!touch||e.touches.length)return;const q=e.changedTouches[0],x=q.clientX-touch.clientX,y=q.clientY-touch.clientY;touch=null;if(Math.abs(x)>55&&Math.abs(x)>1.7*Math.abs(y)){until=performance.now()+360;month(x<0?1:-1)}},{passive:true});
cal.addEventListener('click',e=>{if(e.detail&&performance.now()<until){e.preventDefault();e.stopImmediatePropagation()}},true);
let taps=0,last=0;
document.querySelector('header img').addEventListener('click',()=>{const n=Date.now();if(n-last>1800)taps=0;last=n;if(++taps===7)event('logo')});
function start(){
 started01=true;showOffer();if(!ownerId)ready();controls();
 setInterval(()=>{if(!document.hidden){announce();check()}},60000);
}
document.addEventListener('close',()=>setTimeout(announce,3100),true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){check();announce()}});
new MutationObserver(()=>{if($('thanks').hidden)announce()}).observe($('thanks'),{attributes:true,attributeFilter:['hidden']});
return {valid,ready,start,award,event,notify,order,locked,lockInfo,canSave,home,leave}
})();
