'use strict';
const B01=(()=>{
const T=loc312,today=()=>iso(new Date()),btn=button33;
const node=(tag,cls='',txt='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;return el};
const num=n=>n.toLocaleString(appLang312,{maximumFractionDigits:2}),read=()=>state.look.beta01||{};
const prefs=T('Osiągnięcia','Achievements','Досягнення'),all=T('Wszystkie','All','Усі'),lockedName=T('Do odblokowania','To unlock','Розблокування'),left=T('Do zaplanowania','Unallocated','Залишилось'),used=T('Wykorzystane','Used','Використано'),planned=T('Planowane','Planned','Заплановано'),dayWord=T('dni','days','дн.');
const cats=[
 ['Klasyki Fajranto|Fajranto Classics|Класика Fajranto',[18,19,20,21,26,...Array.from({length:13},(_,i)=>50+i)]],
 ['Motoryzacja|Cars|Авто',[2,5,14,17,29,39,42]],['Miasta|Cities|Міста',[3,5,29,36,38,42]],['Sport|Sports|Спорт',[39,40,41]],['Popkultura|Pop culture|Попкультура',[1,3,4,43,44,45,46]],['Natura|Nature|Природа',[6,7,10,11,12,13,15,22,24,25,27,31,32,33,34,35,37]],['Kosmos|Space|Космос',[8,16,28]],['Sezonowe|Seasonal|Сезонні',[23,30,47,48,49]],['Exclusive|Exclusive|Exclusive',[...rewards01.map((_,i)=>63+i),113,114,115,116]]];
const match=(n,i)=>cats[i][1].includes(n);
const paper21=$('paper');
for(const [title,group] of [[T('Galeria','Gallery','Галерея'),-1],['Fajranto',0],[T('Nagrody','Rewards','Нагороди'),8]]){
 const area=node('optgroup');area.label=title;
 for(const option of [...paper21.children]){
 if(option.tagName!=='OPTION'||!/^a?\d+$/.test(option.value))continue;
 const id=option.value.startsWith('a')?+option.value.slice(1):+option.value+26;
 if(!G31.active(id)&&!match(id,0)&&!match(id,8)){option.hidden=true;continue}
 if((match(id,8)?8:match(id,0)?0:-1)===group)area.append(option)
 }
 paper21.insertBefore(area,paper21.querySelector('[value="own"]'))
}
const labels=T(
'Pierwszy krok|Rozgrzewka|Setka|Pół tysiąca|Tysięcznik|Diamentowy staż|Legenda Fajranto|Nieskończoność|Pierwsze 50 zł|Pięćsetka|Pierwsze 5 tysięcy|Dobry kierunek|Złota skarbonka|Duży krok|Imperium|Pół miliona|Miły gest|Drobne się zbierają|Ulubieniec klientów|Złote dłonie|Hojny klient|Mistrz napiwków|Witaj w Fajranto|Nowy miesiąc|Pierwszy kwartał|Pół roku razem|Pierwsze urodziny|Weteran|Stara gwardia|Stylista|Kameleon|Kolekcjoner|Po swojemu|Podróżnik|Planista|Cel osiągnięty|Czas na odpoczynek|Bezpieczna przystań|Podsumowanie|Nocna sowa|Szczęśliwa siódemka|Idealna godzina|Powrót do przeszłości|Odkrywca|Sylwestrowy fajrant|Tajemniczy gość',
'First step|Warm-up|A hundred|Half a thousand|A thousand|Diamond tenure|Fajranto legend|Infinity|First 50|Five hundred|First five thousand|On track|Golden savings|Big step|Empire|Half a million|Kind gesture|It adds up|Customer favorite|Golden hands|Generous customer|Tip master|Welcome to Fajranto|New month|First quarter|Half a year|First birthday|Veteran|Old guard|Stylist|Chameleon|Collector|My way|Traveler|Planner|Goal achieved|Time off|Safe harbor|Recap|Night owl|Lucky seven|Perfect hour|Back in time|Explorer|New Year’s Eve|Mystery guest',
'Перший крок|Розминка|Сотня|Пів тисячі|Тисяча|Діамантовий стаж|Легенда Fajranto|Нескінченність|Перші 50|П’ятсот|Перші 5 тисяч|Гарний напрямок|Золота скарбничка|Великий крок|Імперія|Пів мільйона|Приємний жест|Дрібниці накопичуються|Улюбленець клієнтів|Золоті руки|Щедрий клієнт|Майстер чайових|Вітаємо у Fajranto|Новий місяць|Перший квартал|Пів року разом|Перший день народження|Ветеран|Стара гвардія|Стиліст|Хамелеон|Колекціонер|По-своєму|Мандрівник|Планувальник|Мету досягнуто|Час відпочинку|Безпечна гавань|Підсумок|Нічна сова|Щаслива сімка|Ідеальна година|Назад у минуле|Дослідник|Новорічна зміна|Таємничий гість').split('|');
// Stable IDs 46–90. Existing IDs and 100 XP legacy grants never change.
const catalog620=[
 ['Dobry początek|Good start|Гарний початок','visits',3,0,25],
 ['Tydzień z Fajranto|A week with Fajranto|Тиждень з Fajranto','visits',7,0,25],
 ['Dwa tygodnie|Two weeks|Два тижні','visits',14,1,75],
 ['Miesiąc aktywności|Month of activity|Місяць активності','visits',30,1,75],
 ['Na dobrej drodze|On the right track|На правильному шляху','visits',60,1,75],
 ['Setka aktywnych dni|100 active days|100 активних днів','visits',100,2,150],
 ['Pół roku aktywności|180 active days|180 активних днів','visits',180,2,150],
 ['365 dni z Fajranto|365 days with Fajranto|365 днів з Fajranto','visits',365,3,500],
 ['Trzy dni pod rząd|Three days running|Три дні поспіль','streak',3,0,25],
 ['Siła nawyku|Habit builder|Сила звички','streak',7,1,75],
 ['Dwa tygodnie serii|Two-week streak|Двотижнева серія','streak',14,1,75],
 ['Moc systematyczności|Consistency|Систематичність','streak',30,2,150],
 ['Dwa miesiące serii|Two-month streak|Двомісячна серія','streak',60,3,500],
 ['Setka z rzędu|100 in a row|100 поспіль','streak',100,4,750],
 ['Małe porządki|Getting organized|Перший порядок','entries',3,0,25],
 ['Dobra organizacja|Well organized|Гарна організація','entries',10,1,75],
 ['Archiwista|Archivist|Архіваріус','entries',25,1,75],
 ['Porządek opanowany|Organized habits|Майстер порядку','entries',50,2,150],
 ['Mistrz ewidencji|Tracking master|Майстер обліку','entries',100,3,500],
 ['Pięć dni w ewidencji|Five recorded days|П’ять днів в обліку','workdays',5,0,25],
 ['Dwudziestka|Twenty recorded days|Двадцять днів в обліку','workdays',20,1,75],
 ['Pięćdziesiątka|Fifty recorded days|П’ятдесят днів в обліку','workdays',50,1,75],
 ['Sto zapisanych dni|100 recorded days|100 днів в обліку','workdays',100,2,150],
 ['Pół roku historii|Six months of history|Пів року історії','workmonths',6,1,75],
 ['Rok historii|A year of history|Рік історії','workmonths',12,2,150],
 ['Poszukiwacz stylu|Style explorer|Шукач стилю','styles',3,0,25],
 ['Własny charakter|Personal style|Власний стиль','styles',5,1,75],
 ['Mała kolekcja|Small collection|Мала колекція','favorites',3,0,25],
 ['Aktywny kwartał|Active quarter|Активний квартал','visitmonths',3,1,75],
 ['Cztery pory roku|Four seasons|Чотири пори року','visitmonths',12,3,500],
 ['Miło Cię widzieć|Welcome back|Раді бачити','return672',1,0,25],
 ['Własny rytm|Your own rhythm|Власний ритм','weeks672',4,0,25],
 ['Rytm kwartału|Quarterly rhythm|Ритм кварталу','weeks672',12,1,75],
 ['Pół roku w rytmie|Half-year rhythm|Пів року в ритмі','weeks672',26,2,150],
 ['Rok w rytmie|A year in rhythm|Рік у ритмі','weeks672',52,3,500],
 ['Dwa aktywne miesiące|Two active months|Два активні місяці','months672',2,1,75],
 ['Spokojna regularność|Steady habits|Спокійна регулярність','months672',6,2,150],
 ['Rok dobrych nawyków|Year of good habits|Рік добрих звичок','months672',12,3,500],
 ['Kolekcja wyzwań|Challenge collection|Колекція викликів','challenges672',6,1,75],
 ['Mistrz wyzwań|Challenge master|Майстер викликів','challenges672',24,2,150],
 ['Arcymistrz wyzwań|Challenge grandmaster|Гросмейстер викликів','challenges672',60,3,500],
 ['Sezonowy podróżnik|Seasonal traveler|Сезонний мандрівник','seasons672',2,2,150],
 ['Kolekcjoner pór roku|Season collector|Колекціонер сезонів','seasons672',4,4,750],
 ['Kronikarz ewidencji|Tracking chronicler|Літописець обліку','workdays',250,2,150],
 ['Archiwum dwóch lat|Two-year archive|Архів двох років','workmonths',24,3,500]
];
const badgeTotal620=45+catalog620.length,legacyRare620=[0,0,1,1,2,2,3,4,0,0,1,1,2,2,3,4,0,0,1,1,2,3,0,0,1,1,2,3,4,0,1,1,0,1,0,1,0,0,0,1,1,1,2,2,2,3];
const rarity620=i=>i<46?(legacyRare620[i]??0):(catalog620[i-46]?.[3]??0);
const hidden620=i=>i>=39&&i<=45;
const private620=i=>i>=8&&i<=21||i===40;
// Badge ID and XP are immutable after release; rarity is presentation metadata.
const badgeXP620=i=>i<46?100:catalog620[i-46]?.[4]??0;
const badgeName620=(i,mask=masked)=>mask&&private620(i)?T('Osiągnięcie prywatne','Private achievement','Приватне досягнення'):labels[i]||prefs;
const rarityNames620=T('Zwykłe|Rzadkie|Epickie|Legendarne|Mityczne','Common|Rare|Epic|Legendary|Mythic','Звичайне|Рідкісне|Епічне|Легендарне|Міфічне').split('|');
catalog620.forEach(([name])=>labels.push(T(...name.split('|'))));
const categories620=T('Wszystkie kategorie|Aktywność|Ewidencja pracy|Personalizacja|Finanse (opcjonalne)|Pozostałe','All categories|Activity|Work tracking|Customization|Finance (optional)|Other','Усі категорії|Активність|Облік роботи|Персоналізація|Фінанси (необов’язково)|Інші').split('|');
function category620(i){
 if(i<46)return private620(i)?4:i<=7?2:i>=22&&i<=28?1:i>=29&&i<=33?3:5;
 const k=catalog620[i-46][1];return ['visits','streak','visitmonths','return672','weeks672','months672','challenges672','seasons672'].includes(k)?1:['entries','workdays','workmonths'].includes(k)?2:3
}
// Atlas slots 0–75 are stable achievement IDs; 76 and 77 conceal secret/private art.
function badgeSlot632(i,secret=false,mask=masked){return mask&&private620(i)?77:secret?76:Number.isInteger(i)&&i>=0&&i<=75&&i!==38?i:76}
const medalGlyphs672=[['↻',0],['▦',0],['◴',1],['◈',2],['✶',3],['☽',1],['✧',2],['☀',3],['✓',1],['✦',2],['♜',3],['✿',2],['❖',4],['▤',2],['⌛',3]];
function badgeArt632(i,{secret=false,locked=false}={}){
 const medal=Number.isInteger(i)&&!secret&&medalGlyphs672[i-76];
 if(medal){const art=node('span','badgeArt632 badgeNew672 medalTier672-'+medal[1]+(locked?' lockedArt632':''));art.setAttribute('aria-hidden','true');art.append(node('span','badgeGlyph672',medal[0]));return art}
 const slot=badgeSlot632(i,secret),art=node('span','badgeArt632'+(locked?' lockedArt632':''));
 art.setAttribute('aria-hidden','true');art.style.backgroundPosition=(slot%10*100/9)+'% '+(Math.floor(slot/10)*100/7)+'%';return art
}
const bonus=[2,3,4,5,6,7,10,13,36,26,30,-5,-30,-7,49,57,75];
const rewardIds620=[...rewards01.map((_,i)=>63+i),113,114,115,116];
const dailyTheme619=113,dailyReward619=13,rewardName619=j=>j<13?rewards01[j]:['Golden Night','Aurora Prism','Sapphire Horizon','Royal Nebula'][j-13];
function finished02(r,now=new Date()){
 const end=new Date(r.day+'T00:00:00');
 end.setMinutes(r.b+(r.b<r.a?1440:0));
 return end<=now
}
// Financial badge evidence only; payroll and Wrapped remain unchanged.
function paidMonths663(s){
 const terms=[...(s.look.work30?.terms||[])].sort((a,b)=>a.day.localeCompare(b.day)),driver=s.look.driver15,cache=new Map();
 return k=>{
  if(cache.has(k))return cache.get(k);
  let lo=0,hi=terms.length;while(lo<hi){const mid=(lo+hi)>>1;if(terms[mid].day<=k+'-01')lo=mid+1;else hi=mid}
  const special=t=>t&&(t.mode!=='hour'||t.gross);
  let paid=!!special(terms[lo-1]);
  for(let i=lo;i<terms.length&&terms[i].day.startsWith(k);i++)paid||=!!special(terms[i]);
  if(driver?.on){const m=Object.keys(driver.salaries||{}).filter(d=>d<=k).sort().at(-1);paid||=!!(m&&driver.salaries[m])}
  cache.set(k,paid);return paid
 }
}
function evidence663(facts,target,salt=''){
 let sum=0,h=2166136261;
 const mix=str=>{for(let i=0;i<str.length;i++)h=Math.imul(h^str.charCodeAt(i),16777619)};
 mix(salt+'|'+target+'|');
 for(const [key,value] of facts){if(value<=0)continue;mix(key+':'+value+';');sum+=value;if(sum>=target)break}
 return (h>>>0).toString(16).padStart(8,'0')
}
function suspiciousRate663(r,s){
 if(r.rate>60000)return true;
 const rates=s.rows.filter(x=>x.id!==r.id&&x.rate>0&&x.rate<=60000&&x.day<=r.day).slice(-30).map(x=>x.rate).sort((a,b)=>a-b);
 const typical=rates[Math.floor(rates.length/2)];
 return !!typical&&r.rate>=typical*3&&r.rate-typical>=5000
}
function stats(s,year){
 const daily=new Map(),clock02=new Date(),paidOnly=year?null:paidMonths663(s),tipSingles=[];

 let pay=0,tip=0,n=0,max=0,mid=false,perfect=false,lucky=false,retro=false,nye=false;
 const months={},dates=new Set(),now=today();
 for(const r of s.rows){
 if(!year&&!finished02(r,clock02))continue;
 const ps=parts(r);
 for(const part of ps){
 let p=part;
 if(!year){
 const day=daily.get(p.d)||{pay:0,tip:0};
 p={...part,pay:!paidOnly(p.d.slice(0,7))&&r.rate<=60000?Math.min(part.pay,120000-day.pay):0,tip:r.tip<=150000?Math.min(part.tip,15000-day.tip):0};
 day.pay+=p.pay;day.tip+=p.tip;daily.set(p.d,day);
 }
 if(year&&p.d.slice(0,4)!==year)continue;
 dates.add(p.d);n+=p.n;pay+=p.pay;tip+=p.tip;max=Math.max(max,year?p.tip:r.tip<=150000?r.tip:0);
 const m=months[p.d.slice(0,7)]??={pay:0,n:0};m.pay+=p.pay;m.n+=p.n
 }
 if(!year&&r.tip>0&&r.tip<=150000)tipSingles.push([r.day+'|'+(r.id||r.a+'-'+r.b),r.tip]);
 mid||=r.b<r.a;perfect||=(r.b-r.a+1440)%1440===720;lucky||=r.tip===700;
 retro||=r.day.slice(0,4)<now.slice(0,4)&&r.day<=String(+now.slice(0,4)-1)+now.slice(4);
 nye||=move(r.day,Number(r.b<r.a)).endsWith('-12-31')
 }
 const payFacts=[],tipFacts=[];
 if(!year){
  for(const [d,v] of daily){if(v.pay>0)payFacts.push([d,v.pay]);if(v.tip>0)tipFacts.push([d,v.tip])}
  const paid=new Map();
  for(const x of s.look.work30?.items||[])if(x.kind==='paid'&&x.amount>0&&x.day<=now&&x.month<=now.slice(0,7)&&paidOnly(x.month)){
   const key=x.month+'|'+x.day;paid.set(key,(paid.get(key)||0)+x.amount);
   pay+=x.amount;(months[x.month]??={pay:0,n:0}).pay+=x.amount
  }
  for(const [key,value] of paid)payFacts.push([key,value]);
  for(const facts of [payFacts,tipFacts,tipSingles])facts.sort((a,b)=>a[0].localeCompare(b[0])||a[1]-b[1])
 }
 return {pay,tip,n,max,mid,perfect,lucky,retro,nye,months,dates,payFacts,tipFacts,tipSingles}
}
// Reuse other-profile date summaries within the same minute without retaining detached histories.
const profileCache620=new WeakMap();
function profileHistory620(rows,clock){
 const minute=Math.floor(+clock/60000),cached=profileCache620.get(rows);if(cached?.minute===minute)return cached;
 const days=new Set(),months=new Set();
 for(const r of rows)if(finished02(r,clock))for(const p of parts(r)){days.add(p.d);months.add(p.d.slice(0,7))}
 const result={minute,days,months};profileCache620.set(rows,result);return result
}
function tally(s,z){
 const t=stats(s),l=s.look,goals=Object.entries(l.goals||{}),months=new Set([...t.dates].map(d=>d.slice(0,7))).size;
 const reached=goals.filter(([k,v])=>k.length===7&&(v.pay||v.n)&&t.months[k]&&t.months[k].pay>=v.pay&&t.months[k].n>=v.n).sort((a,b)=>a[0].localeCompare(b[0]));
 const goal=reached.find(([,v])=>!v.pay)||reached[0],salt=l.work30?.name||'';
 const evidence=(facts,g,key='')=>evidence663(facts,g,salt+'|'+key);
 const now=today(),start=z.start||now,elapsed=Math.max(0,12*(+now.slice(0,4)- +start.slice(0,4))+(+now.slice(5,7)- +start.slice(5,7))-Number(now.slice(8)<start.slice(8)));
 const rows=[],units=T('mies.','mo.','міс.'),net=T('Na rękę bez napiwków','Take-home pay excluding tips','На руки без чайових'),tips=T('Napiwki','Tips','Чайові');
 function add(v,g=1,h='',u='',e){rows.push({v:+v,g,h,u,...(e===undefined?{}:{e})})}
 add(t.dates.size,1,T('Zapisz zmianę','Log a shift','Запиши зміну'));
 for(const h of [10,100,500,1000,2500,5000,10000])add(t.n/60,h,T('Czas pracy','Hours worked','Час роботи'),'h');
 for(const v of [50,500,5000,12500,25000,50000,125000,500000])add(t.pay/100,v,net,'PLN',t.pay>=v*100?evidence(t.payFacts,v*100,'pay'):undefined);
 add(t.tip>0,1,T('Pierwszy napiwek','First tip','Перші чайові'),'',t.tip>0?evidence(t.tipFacts,1,'tip'):undefined);
 for(const v of [50,250,500])add(t.tip/100,v,tips,'PLN',t.tip>=v*100?evidence(t.tipFacts,v*100,'tip'):undefined);
 add(t.max/100,50,T('Jeden napiwek','One tip','Одні чайові'),'PLN',t.max>=5000?evidence(t.tipSingles.filter(([,v])=>v>=5000),5000,'single'):undefined);add(t.tip/100,2500,tips,'PLN',t.tip>=250000?evidence(t.tipFacts,250000,'tip'):undefined);
 add(true,1,T('Pierwsze uruchomienie','First launch','Перший запуск'));
 for(const n of [2,3])add(months,n,T('Miesiące z wpisami','Months with entries','Місяці із записами'),units);
 for(const n of [6,12,24,36])add(elapsed,n,T('Staż od pierwszego uruchomienia wersji Beta','Time since first Beta launch','З першого запуску бета-версії'),units);
 const h=T('Zapisz inny motyw|Różne zapisane motywy|Ulubione motywy|Ustaw własne zdjęcie|Wypróbuj kategorie podstawowe|Ustaw cel|Zrealizuj cel miesięczny|Oznacz urlop|Pobierz kopię|Otwórz Wrapped|Zmiana przez północ|Napiwek 7 zł|Zmiana dokładnie 12 h|Wpis sprzed co najmniej roku|Dotknij logo 7 razy|Koniec zmiany 31 grudnia|Otwórz 29 lutego','Save a different theme|Distinct saved themes|Favorite themes|Use your own photo|Try all basic categories|Set a goal|Reach a monthly goal|Mark vacation|Download a backup|Open Wrapped|Overnight shift|7 PLN tip|Exactly 12 hours|Entry at least a year old|Tap the logo 7 times|Finish a shift on December 31|Open on February 29','Збережи іншу тему|Різні збережені теми|Улюблені теми|Додай власне фото|Спробуй основні категорії|Установи ціль|Виконай місячну ціль|Познач відпустку|Завантаж копію|Відкрий Wrapped|Нічна зміна|Чайові 7 злотих|Зміна рівно 12 год|Запис річної давнини|Торкнися логотипа 7 разів|Кінець зміни 31 грудня|Відкрий 29 лютого').split('|');
 const events=z.events||[],ids=z.ids||[];
 [events.includes('style'),ids.length,l.fav33?.length||0,!!(l.photo||l.wall32),new Set(ids.filter(G31.active).map(G31.group)).size,goals.some(([,v])=>v.pay||v.n),!!goal,Object.values(l.marks32||{}).includes(2),events.includes('copy')||!!settings.exported&&!globalThis.E2EE182?.deferBackupAward,events.includes('wrapped'),t.mid,t.lucky,t.perfect,t.retro,events.includes('logo'),t.nye,now.endsWith('02-29')].forEach((v,i)=>add(v,({1:10,2:10,4:8})[i]||1,h[i],'',i===6&&goal?.[1].pay?evidence(t.payFacts.filter(([d])=>d.startsWith(goal[0])),goal[1].pay,'goal|'+goal[0]+'|'+goal[1].n):i===11&&t.lucky?evidence(t.tipSingles.filter(([,v])=>v===700),700,'lucky'):undefined));
 // New non-financial achievements count activity and distinct completed work dates across profiles.
 const visits=z.xp618?.visits||[],entries=z.xp618?.entries||[],workdays=new Set(t.dates);
 const workmonths=new Set([...t.dates].map(d=>d.slice(0,7))),clock=new Date();
 for(const profile of l.work30?.others||[]){const d=profileHistory620(profile.rows||[],clock);for(const day of d.days)workdays.add(day);for(const month of d.months)workmonths.add(month)}
 const metrics={...activityMetrics672(z,now),visits:visits.length,streak:streak619(visits).best,entries:entries.length,workdays:workdays.size,workmonths:workmonths.size,styles:ids.length,favorites:l.fav33?.length||0,visitmonths:new Set(visits.map(d=>d.slice(0,7))).size};
 const hints={visits:T('Dni aktywności w aplikacji','Active days in the app','Дні активності в застосунку'),streak:T('Najdłuższa seria aktywności','Longest activity streak','Найдовша серія активності'),entries:T('Dni dodawania nowych wpisów','Days logging new shifts','Дні додавання нових змін'),workdays:T('Różne dni zakończonej pracy we wszystkich profilach','Distinct completed workdays across profiles','Різні дні завершеної роботи в усіх профілях'),workmonths:T('Miesiące z zakończoną pracą we wszystkich profilach','Months with completed work across profiles','Місяці завершеної роботи в усіх профілях'),styles:T('Różne zapisane motywy','Distinct saved themes','Різні збережені теми'),favorites:T('Ulubione motywy','Favorite themes','Улюблені теми'),visitmonths:T('Różne miesiące z aktywnością','Distinct active months','Різні місяці активності'),
 return672:T('Wróć po co najmniej 3 pełnych dniach przerwy','Return after at least 3 full days away','Повернись після принаймні 3 повних днів перерви'),
 weeks672:T('Różne tygodnie z aktywnością (nie muszą być kolejne)','Distinct active weeks (not necessarily consecutive)','Різні активні тижні (не обов’язково поспіль)'),
 months672:T('Różne miesiące z minimum 7 aktywnymi dniami','Distinct months with at least 7 active days','Різні місяці з мінімум 7 активними днями'),
 challenges672:T('Ukończone wyzwania tygodniowe i miesięczne','Completed weekly and monthly challenges','Завершені тижневі та місячні виклики'),
 seasons672:T('Różne ukończone wydarzenia sezonowe','Distinct completed seasonal event types','Різні завершені типи сезонних подій')};
 for(const [,k,g] of catalog620)add(metrics[k],g,hints[k],['workmonths','visitmonths','months672'].includes(k)?units:k==='weeks672'?T('tyg.','wk.','тиж.'):['visits','streak','entries','workdays'].includes(k)?dayWord:'');
 return rows
}
const idOf=l=>l.fx32?.theme>=0?l.fx32.theme+26:l.art||0;
// Progression 618: deterministic date keys, not a mutable points counter.
const xpKinds618={visits:10,entries:15,tips:5};
const xpBalanceDay6111='2026-12-27';
const activityXP618=(kind,day)=>kind==='visits'&&day>=xpBalanceDay6111?25:xpKinds618[kind];
const xpKeys618=Object.keys(xpKinds618);
function validXP618(x){
 return x===undefined||!!(x&&typeof x==='object'&&!Array.isArray(x)&&xpKeys618.every(k=>Array.isArray(x[k])&&x[k].length<=73200&&x[k].every(validDate)&&new Set(x[k]).size===x[k].length)&&Object.keys(x).length===3)
}
function mergeXP618(a,b){
 return Object.fromEntries(xpKeys618.map(k=>[k,[...new Set([...(a?.[k]||[]),...(b?.[k]||[])])].sort()]))
}
function mergeProgress618(local,remote){
 if(!local)return remote;if(!remote)return local;
 const won={...remote.won};
 for(const [id,d] of Object.entries(local.won||{}))if(!won[id]||d<won[id])won[id]=d;
 const result={...remote,won,start:[local.start,remote.start].filter(Boolean).sort()[0]};
 if(local.xp618||remote.xp618)result.xp618=mergeXP618(local.xp618,remote.xp618);
 return result
}
// The weekly reward is derived from unique calendar dates, never stored as a mutable balance.
const cacheDaily619=new WeakMap();
function streak619(visits=[]){
 let found=cacheDaily619.get(visits);if(found)return found;
 let run=0,best=0,last='',milestones=[];
 for(const d of [...new Set(visits)].sort()){
  run=last&&Date.parse(d+'T00:00Z')-Date.parse(last+'T00:00Z')===86400000?run+1:1;
  best=Math.max(best,run);if(run%7===0)milestones.push(d);last=d;
 }
 found={run,best,last,milestones};cacheDaily619.set(visits,found);return found
}
function daily619(z,now=today()){
 const s=streak619(z.xp618?.visits||[]),gap=s.last?(Date.parse(now+'T00:00Z')-Date.parse(s.last+'T00:00Z'))/86400000:Infinity;
 const current=gap===0||gap===1?s.run:0;
 return {...s,current,cycle:current?(current-1)%7+1:0,claimed:gap===0,weeklyToday:s.milestones.includes(now),unlocked:s.best>=7}
}
// Calendar-bound optional challenges. Dates are the same immutable XP activity records,
 // so two devices, reinstallations and repeated saves cannot credit the same goal twice.
const challengeStart623='2026-12-22';
const challengeCatalog623=[
 ['w3','week','visits',3,50,'Regularny tydzień|Regular week|Регулярний тиждень'],
 ['w5','week','visits',5,100,'Aktywny tydzień|Active week|Активний тиждень'],
 ['w2e','week','entries',2,50,'Dobra organizacja|Well organised|Гарна організація'],
 ['m10','month','visits',10,200,'Miesiąc aktywności|Month of activity|Місяць активності'],
 ['m15','month','visits',15,300,'Stały rytm|Steady rhythm|Сталий ритм'],
 ['m5e','month','entries',5,150,'Systematyczna ewidencja|Regular tracking|Регулярний облік']
];
const week623=d=>{const t=new Date(d+'T00:00:00Z');t.setUTCDate(t.getUTCDate()-(t.getUTCDay()+6)%7);return t.toISOString().slice(0,10)};
const month623=d=>d.slice(0,7)+'-01';
const key623=(kind,d)=>kind==='week'?week623(d):month623(d);
const challengeName623=c=>T(...c[5].split('|'));
// The launch month begins on 22 December; proportionate goals keep it achievable.
const target623=(c,period)=>c[1]==='month'&&period==='2026-12-01'?Math.ceil(c[3]*10/31):c[3];
const cacheChallenges623=new WeakMap();
function challenge623(z,now=today()){
 const x=z.xp618;
 let data=x&&cacheChallenges623.get(x);
 // 'now' prevents a clock-ahead imported date from granting future challenge XP.
 if(!data||data.now!==now){
  const groups={week:new Map(),month:new Map()};
  for(const k of ['visits','entries'])for(const d of [...new Set(x?.[k]||[])].sort()){
   if(d<challengeStart623||d>now)continue;
   for(const kind of ['week','month']){
    const key=key623(kind,d),m=groups[kind];if(!m.has(key))m.set(key,{visits:[],entries:[]});m.get(key)[k].push(d)
   }
  }
  const done=[];
  for(const c of challengeCatalog623){
   const [id,kind,k,,xp]=c;
   for(const [period,dates] of groups[kind]){const target=target623(c,period);if(dates[k].length>=target)done.push({id,kind,period,day:dates[k][target-1],xp,name:challengeName623(c)})}
  }
  done.sort((a,b)=>a.day.localeCompare(b.day)||a.id.localeCompare(b.id));
  const current=challengeCatalog623.map(c=>{const [id,kind,k,,xp]=c,period=key623(kind,now),target=target623(c,period),value=Math.min(target,groups[kind].get(period)?.[k].length||0);return {id,kind,k,target,xp,period,value,done:value>=target,name:challengeName623(c)}});
  data={now,done,current,xp:done.reduce((sum,c)=>sum+c.xp,0),weekly:done.filter(c=>c.kind==='week').length,monthly:done.filter(c=>c.kind==='month').length,week:key623('week',now),month:key623('month',now)};
  if(x)cacheChallenges623.set(x,data)
 }
 return data
}
// Each recurring seasonal event is tied to unique saved activity dates.
const seasonStart625='2026-12-23',seasonTarget625=5,seasonReward625=250;
const seasonsCatalog625=[
 ['winter','12-23','01-06','Zimowa gala|Winter Gala|Зимова гала'],
 ['spring','03-20','04-10','Wiosenny rozkwit|Spring Bloom|Весняне цвітіння'],
 ['summer','06-21','07-12','Letni blask|Summer Glow|Літнє сяйво'],
 ['autumn','10-01','10-21','Złota jesień|Golden Autumn|Золота осінь']
];
function seasonPeriod625(c,year){
 const [id,start,end,title]=c;
 return {id,key:id+'-'+year,start:year+'-'+start,end:(start>end?year+1:year)+'-'+end,name:T(...title.split('|'))}
}
function seasonAt625(d){
 if(d<seasonStart625)return null;
 const year=+d.slice(0,4);
 for(const y of [year-1,year])for(const c of seasonsCatalog625){const e=seasonPeriod625(c,y);if(d>=e.start&&d<=e.end)return e}
 return null
}
const cacheSeason625=new WeakMap();
function season625(z,now=today()){
 const arr=z.xp618?.visits;let s=arr&&cacheSeason625.get(arr);if(s?.now===now)return s;
 const groups=new Map();
 for(const d of [...new Set(arr||[])].sort()){
  if(d<seasonStart625||d>now)continue;const e=seasonAt625(d);if(!e)continue;
  if(!groups.has(e.key))groups.set(e.key,{...e,dates:[]});groups.get(e.key).dates.push(d)
 }
 const done=[...groups.values()].filter(e=>e.dates.length>=seasonTarget625).map(({dates,...e})=>({...e,day:dates[seasonTarget625-1],xp:seasonReward625})).sort((a,b)=>a.day.localeCompare(b.day));
 const e=seasonAt625(now),active=e?{...e,target:seasonTarget625,value:Math.min(seasonTarget625,groups.get(e.key)?.dates.length||0),xp:seasonReward625}:null;
 const year=+now.slice(0,4),next=[year,year+1].flatMap(y=>seasonsCatalog625.map(c=>seasonPeriod625(c,y))).filter(e=>e.start>now&&e.start>=seasonStart625).sort((a,b)=>a.start.localeCompare(b.start))[0];
 s={now,done,active,next,unlocked:[...new Set(done.map(e=>e.id))],xp:done.length*seasonReward625};if(arr)cacheSeason625.set(arr,s);return s
}
// All new milestones derive from existing date-keyed XP history; no additional mutable counters.
const cacheActivity672=new WeakMap();
function activityMetrics672(z,now=today()){
 const x=z.xp618,cached=x&&cacheActivity672.get(x);if(cached?.now===now)return cached.metrics;
 const days=[...new Set(x?.visits||[])].filter(d=>d<=now).sort(),weeks=new Set(),months=new Map();
 let returned=false;
 for(let i=0;i<days.length;i++){
  const d=days[i],month=d.slice(0,7);weeks.add(week623(d));months.set(month,(months.get(month)||0)+1);
  if(i&&Date.parse(d+'T00:00:00Z')-Date.parse(days[i-1]+'T00:00:00Z')>=4*86400000)returned=true
 }
 const metrics={return672:Number(returned),weeks672:weeks.size,months672:[...months.values()].filter(n=>n>=7).length,challenges672:challenge623(z,now).done.length,seasons672:season625(z,now).unlocked.length};
 if(x)cacheActivity672.set(x,{now,metrics});return metrics
}
// One shared curve for every existing and new account. No XP migration or
// grandfathered level is stored; the old date-keyed earnings stay intact.
const levelMax6111=200,levelCosts6111=[[10,300],[25,400],[50,550],[75,750],[100,1000],[150,1250],[200,1500]];
const levelThresholds6111=[0,0];
for(let lv=2;lv<=levelMax6111;lv++)levelThresholds6111[lv]=levelThresholds6111[lv-1]+levelCosts6111.find(([end])=>lv<=end)[1];
const levelThreshold618=l=>levelThresholds6111[Math.max(1,Math.min(levelMax6111,Math.trunc(l)||1))];
function levelForXP6111(xp){
 let lo=1,hi=levelMax6111;
 while(lo<hi){const mid=Math.ceil((lo+hi)/2);if(levelThreshold618(mid)<=xp)lo=mid;else hi=mid-1}
 return lo
}
function progress618(z){
 const x=z.xp618, badges=Object.keys(z.won||{}).reduce((sum,i)=>sum+badgeXP620(+i),0);
 const challenges=challenge623(z),seasons=season625(z),xp=badges+challenges.xp+seasons.xp+xpKeys618.reduce((sum,k)=>sum+(x?.[k]||[]).reduce((n,d)=>n+activityXP618(k,d),0),0)+streak619(x?.visits||[]).milestones.length*100;
 const level=levelForXP6111(xp),floor=levelThreshold618(level),next=levelThreshold618(Math.min(levelMax6111,level+1));
 return {xp,level,maxLevel:levelMax6111,floor,next,into:xp-floor,span:next-floor,badges,challenges,seasons,visits:x?.visits?.length||0}
}
function validPending663(x){
 return x===undefined||!!(x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([i,v])=>/^(?:[89]|1[0-9]|2[01]|35|40)$/.test(i)&&v&&Number.isSafeInteger(v.at)&&v.at>0&&v.at<=8640000000000000&&typeof v.sig==='string'&&/^[0-9a-f]{8}$/.test(v.sig)))
}
function valid(z){
 return z===undefined||!!(z&&typeof z==='object'&&validDate(z.start)&&validXP618(z.xp618)&&validPending663(z.pending663)&&Array.isArray(z.ids)&&z.ids.length<=119&&z.ids.every(i=>integer(i,118))&&Array.isArray(z.events)&&z.events.every(k=>['copy','style','wrapped','logo'].includes(k))&&z.won&&Object.entries(z.won).every(([i,d])=>integer(+i,badgeTotal620)&&String(+i)===i&&validDate(d)))
}
function collect(s,prev={},visit=false,entry=false,tip=false){
 const b=s.look.beta01||{},id=idOf(s.look),now=today();
 const z={start:[b.start,prev.start,now].filter(Boolean).sort()[0],ids:[...new Set([...(prev.ids||[]),...(b.ids||[]),id])].filter(Boolean),events:[...new Set([...(prev.events||[]),...(b.events||[])])],won:{...prev.won,...b.won}};
 if(b.xp618||prev.xp618||visit||entry||tip){
  z.xp618=mergeXP618(prev.xp618,b.xp618);
  for(const [k,on] of [['visits',visit],['entries',entry],['tips',tip]])if(on&&!z.xp618[k].includes(now)){z.xp618[k].push(now);z.xp618[k].sort()}
 }
 if(id&&id!==idOf(state.look)&&!z.events.includes('style'))z.events.push('style');
 if(id&&z.ids.at(-1)!==id)z.ids=z.ids.filter(n=>n!==id).concat(id);
 const earned=[],pending={},at=Date.now();
 tally(s,z).forEach(({v,g,e},i)=>{
  if(i===38||!(v>=g)||z.won[i])return;
  if(e!==undefined){
   const old=b.pending663?.[i];
   const since=old?.sig===e&&old.at>0&&old.at<=at?old.at:at;
   if(at-since<86400000){pending[i]={at:since,sig:e};return}
  }
  z.won[i]=now;earned.push(i)
 });
 if(Object.keys(pending).length)z.pending663=pending;
 return {z,earned}
}
function award(next,dialog,mode){
 const entry=mode===''&&dialog===$('edit')&&!editing&&next.rows!==state.rows&&next.rows.length>state.rows.length;
 const tip=entry&&next.rows.slice(state.rows.length).some(r=>r.tip>0);
 const {z,earned}=collect(next,read(),canVisit618(),entry,tip);next.look={...next.look,beta01:z};return earned
}
let synced=false,started01=false,queue=[],timer;
function ready(){
 if(synced&&read().xp618?.visits?.includes(today()))return;synced=true;setTimeout(check,100)
}
function canVisit618(){
 return started01&&synced&&!stopped&&!exiting&&!conflictRow&&!document.hidden&&!document.body.classList.contains('guarded')&&(!ownerId||(!syncing&&!again&&known&&state.base===state.token))
}
function check(){
 if(busy||!canVisit618())return;
 const result=collect(state,{},true);
 if(JSON.stringify(result.z)!==JSON.stringify(read()))save({});else announce()
}
function event(k){
 if(!started01||!synced||read().events?.includes(k)||conflictRow)return;
 if(busy){setTimeout(()=>event(k),250);return}
 const {z}=collect(state);z.won=read().won||{};if(read().pending663)z.pending663=read().pending663;else delete z.pending663;z.events.push(k);save({look:{...state.look,beta01:z}})
}
const count=(z=read())=>Object.keys(z.won||{}).filter(i=>+i!==38).length;
const legacyCount620=(z=read())=>Object.keys(z.won||{}).filter(i=>+i<=45).length;
function condition(j){
 const won=read().won||{},b=bonus[j];
 return b===-7?daily619(read()).unlocked:b>=0?!!won[b]:b===-5?Object.keys(won).filter(i=>hidden620(+i)).length>=5:legacyCount620()>=30
}
const locked=i=>{const j=rewardIds620.indexOf(i);return j>=0&&!condition(j)};
const localKey=k=>localName+accountSuffix()+':beta:'+k;
function get(k){try{return localStorage.getItem(localKey(k))}catch{return null}}
function put(k,v){try{if(localStorage.getItem(localKey(k))!==String(v))localStorage.setItem(localKey(k),v)}catch{}}
function dialog(id,title){
 const d=node('dialog','d01');d.id=id;
 const h=node('div','row');h.append(node('b','',title),btn('×',()=>d.close()));h.lastChild.setAttribute('aria-label',T('Zamknij','Close','Закрити'));d.append(h);document.body.append(d);return d
}
const album=dialog('album01','🏆 '+prefs),toast=dialog('prize01',prefs),dailyDialog619=dialog('daily619',T('Codzienna nagroda','Daily reward','Щоденна нагорода'));
dailyDialog619.setAttribute('aria-label',T('Codzienna nagroda','Daily reward','Щоденна нагорода'));
let noticed619='';
function dailyEnabled619(){return get('daily619')!=='no'}
function showDaily619(manual=false,fromPassport=false){
 if(!manual||busy||stopped||exiting||document.hidden||document.body.classList.contains('guarded')||
    document.querySelector(fromPassport?'dialog[open]:not(#passport60)':'dialog[open]'))return false;
 const now=today(),s=daily619(read(),now),key=accountSuffix()+'|'+now,dayXP=activityXP618('visits',now);
 dailyDialog619.replaceChildren(dailyDialog619.firstChild);
 const hero=node('div','dailyHero619'),icon=node('div','dailyMedal619',s.weeklyToday?'🏆':'✦');
 icon.setAttribute('aria-hidden','true');
 const status=s.claimed?T('Dzisiejsza nagroda zapisana','Today’s reward saved','Сьогоднішню нагороду збережено'):T('Nagroda czeka na zapis aktywności','Reward awaits activity save','Нагорода очікує запису активності');
 hero.append(icon,node('h2','',s.claimed?T('Dobrze Cię widzieć!','Good to see you!','Раді бачити тебе!'):T('Twoja seria','Your streak','Твоя серія')),node('strong','dailyXP619',(s.claimed?'+':'')+(dayXP+(s.claimed&&s.weeklyToday?100:0))+' XP'),node('p','',status),node('p','',T('Dni z rzędu: ','Consecutive days: ','Днів поспіль: ')+s.current+' · '+T('Rekord: ','Best: ','Рекорд: ')+s.best));
 const grid=node('div','dailyGrid619');
 const cycleStart=Date.parse((s.cycle?s.last:now)+'T00:00Z')-Math.max(0,s.cycle-1)*86400000;
 for(let i=1;i<=7;i++){const tile=node('div','dailyTile619'+(i<=s.cycle?' done619':'')),day=new Date(cycleStart+(i-1)*86400000).toISOString().slice(0,10),xp=activityXP618('visits',day)+(i===7?100:0);tile.append(node('small','',String(i)),node('b','',i<=s.cycle?'✓':i===7?'🎁':'·'),node('small','','+'+xp));grid.append(tile)}
 const note=node('div','dailyGift619');
 note.append(node('b','','Golden Night'),node('p','',s.unlocked?T('Motyw odblokowany na stałe.','Theme permanently unlocked.','Тему відкрито назавжди.'):T('Pierwsze 7 dni z rzędu odblokuje ten motyw.','First 7 consecutive days unlock this theme.','Перші 7 днів поспіль відкриють цю тему.')));
 const art=node('div','dailyArt619');art.innerHTML=scene(dailyTheme619-26,'thumb');note.prepend(art);
 if(s.unlocked)note.append(btn(T('Zobacz motyw','Preview theme','Переглянути тему'),()=>{
  dailyDialog619.close();if(!$('prefs').open)$('options').click();$('studioBtn').click();
  filter33=2;category.value='-1';search.value='';drawGallery33();select33(dailyTheme619);preview33()
 }));

 dailyDialog619.append(hero,grid,note,node('p','dailyNote619',T('Od 27.12.2026 pierwsze otwarcie dnia: 25 XP (wcześniej 10 XP). Co 7 dni serii: dodatkowe 100 XP. Dni bez pracy też się liczą.','From 27 Dec 2026 first daily visit: 25 XP (previously 10 XP). Every 7 consecutive days: an extra 100 XP. Days off count too.','З 27.12.2026 перший вхід дня: 25 XP (раніше 10 XP). Кожні 7 днів поспіль: ще 100 XP. Вихідні теж враховуються.')));
 const close=btn(fromPassport?T('Wróć do Passport','Back to Passport','Назад до Passport'):T('Kontynuuj','Continue','Продовжити'),()=>dailyDialog619.close());close.className='primary';dailyDialog619.append(close);
 const power=document.body.dataset.power41;
 if(get('celebration620')!=='no'&&s.claimed&&!reduced.matches&&power!=='0'&&power!=='eco'&&$('motion').value!=='0'){
  hero.classList.add('celebrate619');
  if(s.weeklyToday)for(let i=0;i<12;i++){const conf=node('i','conf01');conf.setAttribute('aria-hidden','true');conf.style.cssText='left:'+i*8+'%;animation-delay:'+i%4*.1+'s;background:var(--a)';hero.append(conf)}
 }
 dailyDialog619.showModal();
 if(s.claimed){noticed619=key;put('dailySeen619',now)}
 return true
}
const body=node('div');album.append(body);
function systemAlert(ids){
 if(get('alerts')!=='yes'||globalThis.Notification?.permission!=='granted'||!navigator.serviceWorker)return;
 navigator.serviceWorker.getRegistration().then(r=>r?.showNotification(T('Nowa odznaka','New badge','Нова відзнака'),{body:ids.slice(0,3).map(i=>badgeName620(i,true)).join(' · ')+(ids.length>3?' · +'+(ids.length-3):''),icon:'fajranto-192.png',tag:'fajranto-achievement'})).catch(()=>{})
}
const challengeToast623=dialog('challengeToast623',T('Wyzwanie ukończone','Challenge completed','Виклик виконано'));
let seenAccount623='',seenMemory623=new Set();
function seenSet623(){const account=accountSuffix();if(account!==seenAccount623){seenAccount623=account;seenMemory623.clear()}return new Set([...seenMemory623,...(get('challengeSeen623')||'').split(',')])}
function unseenChallenges623(){
 if(get('challengeAlerts623')==='no')return [];
 const s=challenge623(read()),seen=seenSet623();
 const season=season625(read()),active=season.active,seasonDone=active&&active.value>=active.target?[{id:'season-'+active.id,kind:'season',period:active.start,name:active.name,xp:active.xp}]:[];
 return [...s.current.filter(c=>c.done),...seasonDone].filter(c=>!seen.has(c.period+':'+c.id))
}
function showChallenges623(){
 const items=unseenChallenges623();if(!items.length)return false;
 const s=challenge623(read()),seen=seenSet623();
 challengeToast623.replaceChildren(challengeToast623.firstChild);
 const hero=node('div','challengeHero623'+(get('celebration620')!=='no'?' challengeCelebrate623':'')),star=node('div','challengeMedal623','✦');
 star.setAttribute('aria-hidden','true');hero.append(star,node('h2','',T('Wyzwania ukończone!','Challenges completed!','Виклики виконано!')),node('strong','challengeXP623','+'+items.reduce((sum,c)=>sum+c.xp,0)+' XP'));
 for(const c of items){hero.append(node('p','',c.name+' · +'+c.xp+' XP'));seen.add(c.period+':'+c.id)}
 const w=items.filter(c=>c.kind==='week').length,m=items.filter(c=>c.kind==='month').length,unlocks=[];
 if(s.weekly>=3&&s.weekly-w<3)unlocks.push(T('Zdobywca wyzwań','Challenge champion','Переможець викликів'));
 if(s.weekly>=9&&s.weekly-w<9)unlocks.push('Champion Circuit');
 if(s.monthly>=3&&s.monthly-m<3)unlocks.push('Victory Spectrum');
 for(const c of items.filter(x=>x.kind==='season'))unlocks.push(c.name+' · '+T('Kolekcja sezonowa','Season collection','Сезонна колекція'));
 if(unlocks.length)hero.append(node('p','awardGift620','🎁 '+unlocks.join(' · ')));
 challengeToast623.append(hero,node('p','',T('Punkty są już zapisane w Passport.','Your points are already recorded in Passport.','Бали вже записано в Passport.')),btn(T('Super!','Great!','Чудово!'),()=>challengeToast623.close()));
 challengeToast623.showModal();
 const active=season625(read()).active;seenMemory623=new Set([...seen].filter(k=>k.startsWith(s.week+':')||k.startsWith(s.month+':')||active&&k.startsWith(active.start+':season-')));put('challengeSeen623',[...seenMemory623].join(','));
 return true
}
// Per-account, per-device notice high-water mark. XP remains derived and is never modified.
function validLevelNotice635(x){
 return !!(x&&Number.isInteger(x.seen)&&x.seen>=1&&x.seen<=200&&(x.pending===null||x.pending&&Number.isInteger(x.pending.from)&&Number.isInteger(x.pending.to)&&x.pending.from>=1&&x.pending.from<x.pending.to&&x.pending.to<=x.seen))
}
function advanceLevelNotice635(saved,before,after,{silent=false,enabled=true}={}){
 const old=validLevelNotice635(saved)?saved:{seen:before,pending:null};
 const seen=Math.max(old.seen,before,after);let pending=old.pending;
 if(!enabled||pending&&pending.to>after)pending=null;
 if(enabled&&!silent&&after>Math.max(old.seen,before))pending={from:pending?.from??Math.max(old.seen,before),to:after};
 return {seen,pending}
}
const levelFallback635=new Map();
function readLevelNotice635(){
 const account=accountSuffix();if(levelFallback635.has(account))return levelFallback635.get(account);
 try{const x=JSON.parse(get('levelNotice6111'));return validLevelNotice635(x)?x:null}catch{return null}
}
function writeLevelNotice635(x){
 const account=accountSuffix(),str=JSON.stringify(x);put('levelNotice6111',str);
 if(get('levelNotice6111')===str)levelFallback635.delete(account);else levelFallback635.set(account,x)
}
function recordLevel635(previous,mode){
 const saved=readLevelNotice635(),before=progress618(previous||{}).level,after=progress618(read()).level;
 const next=advanceLevelNotice635(saved,before,after,{silent:mode==='remote'||mode==='restore',enabled:get('levelAlerts635')!=='no'&&!window.Setup20?.starting});
 if(JSON.stringify(saved)!==JSON.stringify(next))writeLevelNotice635(next)
}
function showLevel635(){
 const n=readLevelNotice635();if(!n?.pending)return false;
 if(get('levelAlerts635')==='no'||n.pending.to>progress618(read()).level){writeLevelNotice635({...n,pending:null});return false}
 if(!window.Hub60?.showLevel635)return false;
 try{if(window.Hub60.showLevel635(n.pending.from,n.pending.to)){writeLevelNotice635({...n,pending:null});return true}}
 catch{const dlg=document.getElementById('levelUp635');if(dlg?.open)dlg.close();window.Hub60?.log('FJR-101')}
 return false
}
function notify(ids,mode,previous){
 recordLevel635(previous,mode);
 if(window.Setup20?.starting)ids=ids.filter(i=>i!==22);
 if(mode==='remote'){synced=false;if(readLevelNotice635()?.pending||unseenChallenges623().length||dailyEnabled619()&&get('dailySeen619')!==today()){clearTimeout(timer);timer=setTimeout(announce,550)}return;}
 if(album.open)draw();
 if(scope280!==accountSuffix()){queue=[];scope280=accountSuffix()}
 if(ids.length&&get('alerts')!=='no'){queue.push(...ids);put('unread','1');badge();systemAlert(ids)}
 if(readLevelNotice635()?.pending||queue.length||unseenChallenges623().length||dailyEnabled619()&&get('dailySeen619')!==today()){clearTimeout(timer);timer=setTimeout(announce,550)}
}
// Rewards are already committed. Show a mark on Passport and let the user
// choose when to view the details. Never take focus from a work screen.
let lit280=false,scope280='';
function pending280(){
 const scope=accountSuffix(),z=read(),now=today();
 if(scope280!==scope){scope280=scope;queue=[]}
 queue=get('alerts')==='no'?[]:[...new Set(queue)].filter(i=>Object.hasOwn(z.won||{},i));
 const n=readLevelNotice635(),level=get('levelAlerts635')!=='no'&&n?.pending&&n.pending.to<=progress618(z).level?n.pending:null;
 const daily=dailyEnabled619()&&noticed619!==scope+'|'+now&&get('dailySeen619')!==now&&daily619(z,now).claimed;
 const dailyXP=daily?activityXP618('visits',now)+(daily619(z,now).weeklyToday?100:0):0;
 return {dailyXP,level,badges:queue.length,unread:get('alerts')!=='no'&&get('unread')==='1',challenges:unseenChallenges623().length}
}
function decorate280(){
 const host=$('shell250'),label=T('Nowe nagrody','New rewards','Нові нагороди');
 const lit=lit280&&scope280===accountSuffix()&&!document.body.classList.contains('guarded');
 const home=host?.shadowRoot?.querySelector('[data-act=passport]'),legacy=$('profileButton621');
 for(const el of [home,legacy]){
  if(!el)continue;
  el.toggleAttribute('data-new280',lit);
  const title='Fajranto Passport'+(lit?' · '+label:'');
  if(el.getAttribute('aria-label')!==title)el.setAttribute('aria-label',title)
 }
}
function announce(){
 if(!started01||exiting||stopped||document.hidden||document.body.classList.contains('guarded'))return;
 const n=pending280();
 lit280=!!(n.dailyXP||n.level||n.challenges||n.badges||n.unread);
 decorate280()
}
function rewards280(parent,child){
 const n=pending280(),scope=accountSuffix();
 const group=node('section','newRewards280');
 const add=(text,id,open)=>{
  const button=btn(text+' ›',()=>{
   if(!parent.open||scope!==accountSuffix()||busy||stopped||exiting||document.hidden||
      document.body.classList.contains('guarded')||document.querySelector('dialog[open]:not(#passport60)'))return;
   child(parent,id,open);
   announce()
  });
  button.dataset.details280=id;group.append(button)
 };
 if(n.level)add(T('Awans','Level up','Підвищення')+' · LVL '+n.level.to,'levelUp635',showLevel635);
 if(n.challenges)add(T('Ukończone wyzwania','Completed challenges','Завершені виклики')+' · '+n.challenges,'challengeToast623',showChallenges623);
 if(n.badges)add(T('Nowe odznaki','New badges','Нові відзнаки')+' · '+n.badges,'prize01',showBadges280);
 if(group.childElementCount){
  const title=T('Nowe w Passport','New in Passport','Нове в Passport');
  group.setAttribute('aria-label',title);group.prepend(node('strong','',title));
  parent.append(group)
 }
 if(n.dailyXP){const now=today();noticed619=scope+'|'+now;put('dailySeen619',now)}
 if(!n.badges&&n.unread){put('unread','0');badge()}
 announce();return n
}
function showBadges280(){
 if(!queue.length||get('alerts')==='no')return;
 put('unread','0');badge();
 const ids=[...new Set(queue.splice(0))];toast.replaceChildren(toast.firstChild);
 const tier=Math.max(...ids.map(rarity620)),total=ids.reduce((sum,i)=>sum+badgeXP620(i),0);
 const hero=node('div','awardHero620 tier620-'+tier),medal=badgeArt632(ids.find(i=>rarity620(i)===tier));medal.classList.add('medal620');
 hero.append(medal,node('h2','',ids.length===1?badgeName620(ids[0]):T('Zdobyte osiągnięcia','Achievements earned','Здобуті досягнення')+' · '+ids.length),node('p','rarity620',rarityNames620[tier]),node('strong','awardXP620','+'+total+' XP'));
 const rows=tally(state,read()),list=node('div','awardList620');
 for(const i of ids){const r=rows[i],item=node('div','awardItem620 tier620-'+rarity620(i));
  const detail=node('div','awardDetail632');detail.append(node('b','',badgeName620(i)),node('span','rarity620',rarityNames620[rarity620(i)]+' · +'+badgeXP620(i)+' XP'));
  if(r&&!(masked&&private620(i)))detail.append(node('small','',r.h+(r.g>1?' · '+num(r.g)+' '+r.u:'')));
  item.append(badgeArt632(i),detail);
  list.append(item)
 }
 const gifts=bonus.map((b,j)=>ids.includes(b)||b===-5&&condition(j)&&Object.keys(read().won).filter(i=>hidden620(+i)&&!ids.includes(+i)).length<5||b===-30&&condition(j)&&legacyCount620()-ids.filter(i=>i<46).length<30?rewardName619(j):'').filter(Boolean);
 gifts.push(...(window.Hub60?.badgeRewards672?.(ids)||[]));
 toast.append(hero,list);if(gifts.length)toast.append(node('p','awardGift620','🎁 '+gifts.join(' · ')));
 const p=progress618(read()),bar=node('progress');bar.max=p.span||1;bar.value=p.span?Math.min(p.span,p.into):1;bar.setAttribute('aria-label',T('Postęp poziomu','Level progress','Прогрес рівня'));
 toast.append(node('p','','LVL '+p.level+' · '+num(p.xp)+' XP'),bar);
 const go=btn(T('Super!','Great!','Чудово!'),()=>toast.close());go.className='primary';toast.append(go,btn(prefs,()=>{toast.close();openAlbum()}));
 if(window.AudioContext||window.webkitAudioContext)toast.append(btn(T('Odtwórz fanfarę','Play fanfare','Відтворити фанфари'),()=>fanfare620(tier)));
 if(get('celebration620')!=='no'&&!reduced.matches&&!['0','eco'].includes(document.body.dataset.power41)&&$('motion').value!=='0'){
  hero.classList.add('celebration620');const n=[4,8,12,16,20][tier];
  for(let i=0;i<n;i++){const c=node('i','conf01');c.setAttribute('aria-hidden','true');c.style.cssText='left:'+i*100/n+'%;animation-delay:'+i%5*.08+'s;background:var(--tier620)';hero.append(c)}
 }
 toast.showModal()
}
// Explicit user tap avoids autoplay restrictions; a short original chime, no music file or looping audio.
let audio620=false,activeAudio620=null;
toast.addEventListener('close',()=>{if(activeAudio620){activeAudio620.close().catch(()=>{});activeAudio620=null;audio620=false}});
async function fanfare620(tier,source=toast){
 if(audio620||document.hidden||!source.open)return;
 audio620=true;let ctx;
 try{
  const Audio=window.AudioContext||window.webkitAudioContext;ctx=new Audio();activeAudio620=ctx;
  if(source!==toast)source.addEventListener('close',()=>{if(activeAudio620===ctx){ctx.close().catch(()=>{});activeAudio620=null;audio620=false}},{once:true});
  if(ctx.state==='suspended')await ctx.resume();
  if(!source.open||document.hidden){await ctx.close();if(activeAudio620===ctx){activeAudio620=null;audio620=false}return}
  const out=ctx.createGain();out.gain.value=.08;out.connect(ctx.destination);
  const notes=[523.25,659.25,783.99,1046.5,1318.51,1567.98].slice(0,source===toast?(tier>=2?4:3):tier>=4?6:tier>=2?4:3),at=ctx.currentTime;
  for(let i=0;i<notes.length;i++){const o=ctx.createOscillator(),g=ctx.createGain(),start=at+i*.11;o.type='sine';o.frequency.value=notes[i];o.connect(g);g.connect(out);g.gain.setValueAtTime(0,start);g.gain.linearRampToValueAtTime(.7,start+.025);g.gain.exponentialRampToValueAtTime(.001,start+.28);o.start(start);o.stop(start+.3)}
  setTimeout(()=>{if(activeAudio620===ctx){ctx.close().catch(()=>{});activeAudio620=null;audio620=false}},1000)
 }catch{if(ctx)ctx.close().catch(()=>{});if(!ctx||activeAudio620===ctx){activeAudio620=null;audio620=false}}
}
const trophy=btn('',openAlbum,'trophy01');
trophy.title=prefs;
trophy.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 3h12v5a6 6 0 0 1-12 0zM6 5H2v1q0 5 5 5M18 5h4v1q0 5-5 5M12 14v4m-5 3h10m-8 0v-3h6v3"/></svg>';
$('eye').after(trophy);
const off=btn('',()=>openMark(true),'days01');$('calendarCard').append(off);
function badge(){
 const unread=get('unread')==='1';
 trophy.classList.toggle('earned21',unread);trophy.setAttribute('aria-label',prefs+(unread?T(' · nowe',' · new',' · нові'):''))
}
function leave(yr,q){
 let a=0,b=0;const now=today();
 if(typeof Leave119!=='undefined'){const z=Leave119.balance(state.look,yr,now);return used+' '+z.used+' · '+planned+' '+z.planned+' · '+left+' '+z.left}
 for(const [d,k] of Object.entries(state.look.marks32||{}))if(k===2&&d.startsWith(yr)){if(d<=now)a++;else b++}
 return used+' '+a+' · '+planned+' '+b+' · '+left+' '+(q-a-b)
}
function home(){
 badge();const yr=selected.slice(0,4),q=typeof Leave119!=='undefined'?Leave119.balance(state.look,yr,today()).total:state.look.quota32??26;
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
 window.bellState615?.();
 const granted=globalThis.Notification?.permission==='granted';
 info.textContent=get('alerts')==='yes'?(granted?T('Powiadomienia o odznakach są włączone.','Badge notifications enabled.','Сповіщення про відзнаки ввімкнено.'):T('Odznaki zobaczysz w aplikacji. Sprawdź uprawnienia telefonu.','In-app badges enabled. Check device permissions.','Відзнаки в застосунку ввімкнено. Перевір дозволи пристрою.')):T('Chcesz dostawać powiadomienia o nowych osiągnięciach?','Get notifications for new achievements?','Отримувати сповіщення про нові досягнення?');
 enable.textContent=T('Włącz powiadomienia','Enable alerts','Увімкнути сповіщення');
 enable.hidden=later.hidden=get('alerts')==='yes';remind.disabled=!toolsReady;if(!toolsReady&&newsDialog.open)setTimeout(updateOffer,250)
}
ask.append(info,enable,later,remind);$('newsTitle').after(ask);
function showOffer(){ask.hidden=$('latestLabel').hidden||get('asked')==='1'||!!get('alerts');updateOffer()}
new MutationObserver(showOffer).observe(newsDialog,{attributes:true,attributeFilter:['open']});
$('newsOk').addEventListener('click',()=>put('asked','1'));
const flags=node('div','flags01'),levelFlags617=node('div','flags01'),badges615=node('details');badges615.id='awards615';
 badges615.append(node('summary','',T('Osiągnięcia','Achievements','Досягнення')),flags);$('tools').append(badges615);
function controls(){
 flags.replaceChildren();levelFlags617.replaceChildren();
 function toggle(container,k,title,on,change){
 const lab=node('label','check01'),box=node('input');box.type='checkbox';box.checked=on;box.id='opt01'+k;box.onchange=()=>{change(box.checked);badge();announce()};lab.append(box,node('span','',title));container.append(lab)
 }
 toggle(flags,'alerts',T('Powiadomienia o osiągnięciach','Achievement alerts','Сповіщення про досягнення'),get('alerts')!=='no',v=>{if(v)requestAlerts();else{queue=[];put('alerts','no')}});
 toggle(flags,'levelAlerts635',T('Awanse w Passport','Level updates in Passport','Нові рівні в Passport'),get('levelAlerts635')!=='no',v=>{put('levelAlerts635',v?'yes':'no');if(!v){const n=readLevelNotice635();if(n)writeLevelNotice635({...n,pending:null})}});
 toggle(flags,'celebration620',T('Animowane fanfary osiągnięć','Animated achievement celebrations','Анімовані святкування досягнень'),get('celebration620')!=='no',v=>put('celebration620',v?'yes':'no'));
 toggle(flags,'challengeAlerts623',T('Ukończone wyzwania i sezony w Passport','Completed challenges and seasons in Passport','Завершені виклики й сезони в Passport'),get('challengeAlerts623')!=='no',v=>put('challengeAlerts623',v?'yes':'no'));
 toggle(flags,'daily619',T('Codzienna nagroda w Passport','Daily reward in Passport','Щоденна нагорода в Passport'),dailyEnabled619(),v=>{put('daily619',v?'yes':'no')});
 if(get('alerts')==='yes'&&globalThis.Notification?.permission!=='granted')flags.append(node('p','',info.textContent));
 if(get('alerts')!=='yes'||globalThis.Notification?.permission!=='granted')flags.append(btn(T('Zezwól na telefonie','Allow on device','Дозволити на пристрої'),()=>{requestAlerts();controls()}));
 toggle(levelFlags617,'level',T('Pokaż poziom','Show level','Показувати рівень'),get('level')==='1',v=>{put('level',v?'1':'0');if(album.open)draw()})
}
badges615.addEventListener('toggle',()=>{if(badges615.open)controls()});
levelFlags617.hidden=true;
const opts=btn('⚙ '+T('Opcje','Options','Параметри'),()=>{levelFlags617.hidden=!levelFlags617.hidden;if(!levelFlags617.hidden)controls()});
album.firstChild.firstChild.after(opts);
album.insertBefore(levelFlags617,body);
album.onclose=()=>{levelFlags617.hidden=true};
let filter=0,categoryFilter620=0,rarityFilter620=-1;
function openAlbum(){
 queue=[];put('unread','0');badge();announce();draw();album.showModal();album.scrollTop=0
}
function draw(){
 const z=read(),won=z.won||{},n=count(),level=progress618(z).level;
 const rank=T('Nowicjusz|Praktykant|Specjalista|Ekspert|Mistrz|Weteran|Legenda','Rookie|Apprentice|Specialist|Expert|Master|Veteran|Legend','Новачок|Стажер|Спеціаліст|Експерт|Майстер|Ветеран|Легенда').split('|')[[1,5,10,20,30,40,50].filter(k=>level>=k).length-1];
 body.replaceChildren();
 const summary=node('div','summary01'),bar=node('progress');bar.max=badgeTotal620;bar.value=n;
 summary.append(node('h2','',n+' / '+badgeTotal620+' · '+Math.floor(n/badgeTotal620*100)+'%'),bar,node('div','','🎁 '+bonus.filter((_,j)=>condition(j)).length+' / '+bonus.length+' · '+T('Nagrody','Rewards','Нагороди')+''));
 if(get('level')==='1')summary.append(node('p','',rank+' · '+level+'/'+levelMax6111+' · '+progress618(z).xp+' XP'));
 const counts=node('div','rarityCounts632');
 rarityNames620.forEach((name,tier)=>{const box=node('div','rarityCount632 tier620-'+tier);const got=Object.keys(won).filter(i=>+i!==38&&rarity620(+i)===tier).length;box.append(node('b','',String(got)),node('small','',name));counts.append(box)});
 summary.append(counts);body.append(summary);
 const rules=node('details','rules02');
 rules.append(node('summary','',T('Jak liczymy osiągnięcia?','How do achievements work?','Як враховуємо досягнення?')),node('p','',T('Liczą się zakończone zmiany. Z każdego dnia do odznak zaliczamy do 1200 zł wynagrodzenia godzinowego netto i 150 zł napiwków. Stawka powyżej 600 zł/h wyklucza zarobek z tej zmiany, a napiwek powyżej 1500 zł pomijamy. Dotyczy też odznaki za cel. W historii i podsumowaniach zostają pełne kwoty.','Only completed shifts count. Badges count up to PLN 1200 hourly net pay and PLN 150 tips per day. Pay at rates over PLN 600/h and individual tips over PLN 1500 are excluded. This includes the goal badge. Reports keep full amounts.','Враховуємо завершені зміни. Для відзнак зараховуємо до 1200 зл погодинного чистого заробітку та 150 зл чайових на день. Заробіток за ставкою понад 600 зл/год і окремі чайові понад 1500 зл не враховуємо. Це стосується й відзнаки за ціль. У звітах залишаються повні суми.')));
 rules.append(node('p','',T('Nowe odznaki finansowe czekają 24 godziny na stabilny wynik. Przy pensji stałej, brutto lub prowizyjnej liczy się wpis faktycznej wypłaty, a nie ustawiona kwota. Dotychczasowe odznaki pozostają.','New financial badges wait 24 hours for stable qualifying data. Fixed, gross or commission pay counts recorded actual payments, not configured rates. Previously earned badges remain.','Нові фінансові відзнаки очікують 24 години на стабільний результат. Для фіксованої, брутто або комісійної оплати враховуються фактичні виплати, а не налаштовані суми. Попередні відзнаки зберігаються.')));
 body.append(rules);
 const gallery=btn('🎁 '+T('Zobacz nagrody','See rewards','Переглянути нагороди'),()=>{album.close();if(!$('prefs').open)$('options').click();$('studioBtn').click();filter33=2;category.value='-1';search.value='';drawGallery33();preview33()});
 const group=node('div','group01');
 [all,T('Zdobyte','Earned','Здобуті'),T('W toku','In progress','У процесі'),T('Ukryte','Hidden','Приховані')].forEach((t,i)=>{const a=btn(t,()=>{filter=i;draw()});a.setAttribute('aria-pressed',String(filter===i));group.append(a)});
 const filters=node('div','awardFilters620'),cat=node('select'),rare=node('select');
 categories620.forEach((v,i)=>cat.add(new Option(v,i)));cat.value=String(categoryFilter620);cat.setAttribute('aria-label',T('Kategoria osiągnięcia','Achievement category','Категорія досягнення'));cat.onchange=()=>{categoryFilter620=+cat.value;draw()};
 rare.add(new Option(T('Każda rzadkość','All rarities','Усі рідкісності'),-1));rarityNames620.forEach((v,i)=>rare.add(new Option(v,i)));rare.value=String(rarityFilter620);rare.setAttribute('aria-label',T('Rzadkość','Rarity','Рідкісність'));rare.onchange=()=>{rarityFilter620=+rare.value;draw()};filters.append(cat,rare);
 body.append(gallery,group,filters);
 let visible620=0;const badgeGrid=node('div','badgeGrid632');body.append(badgeGrid);
 tally(state,z).forEach(({v,g,h,u},i)=>{
 if(i===38)return;
 const done=won[i],secret=hidden620(i)&&!done,private01=masked&&private620(i);
 if(filter===1&&!done||filter===2&&(done||hidden620(i))||filter===3&&!hidden620(i)||categoryFilter620&&category620(i)!==categoryFilter620||rarityFilter620>=0&&rarity620(i)!==rarityFilter620)return;
 const item=node('article','award01 tier620-'+rarity620(i)+(done?' won01':' locked632')),gift=bonus.indexOf(i);
 const detail=node('div');detail.append(node('b','',secret?'???':private01?'••••':labels[i]));
 if(!secret)detail.append(node('small','rarity620',rarityNames620[rarity620(i)]+' · '+badgeXP620(i)+' XP'));
 if(!secret&&!private01){
 detail.append(node('div','',h+(u?' · '+num(g)+' '+u:'')));
 if(!done&&g>1){let bar=node('progress');bar.max=g;bar.value=Math.min(g,v);detail.append(bar,node('small','',num(v)+' / '+num(g)+' '+u))}
 }
 if(done)detail.append(node('small','badgeStatus632',T('Zdobyto','Earned','Здобуто')+' · '+date(done).toLocaleDateString(appLang312)));
 else detail.append(node('small','badgeStatus632',!secret&&!private01&&!(masked&&i===35)&&z.pending663?.[i]?T('⏳ Weryfikacja · do 24 h','⏳ Verification · up to 24 h','⏳ Перевірка · до 24 год'):T('Nieodblokowana','Locked','Заблоковано')));
 if(gift>=0&&!secret&&!private01)detail.append(node('div','gift01','🎁 '+rewardName619(gift)));
 item.append(badgeArt632(i,{secret,locked:!done}),detail);badgeGrid.append(item);visible620++
 });
 if(!visible620)body.append(node('p','',T('Brak odznak w tym filtrze.','No badges match this filter.','Немає відзнак за цим фільтром.')));
 if(!n)body.append(node('p','',T('Po synchronizacji sprawdzimy historię.','Checking after sync.','Перевіримо історію після синхронізації.')))
}
const category=node('select'),search=node('input'),sort=node('select'),locknote=node('div','lock01');
category.id='category01';category.add(new Option(T('Kategorie','Categories','Категорії'),'-1'));
G31.categories.forEach(([s],i)=>category.add(new Option(s,i)));
search.type='search';search.id='search01';search.placeholder=T('Szukaj motywu…','Search themes…','Знайти тему…');search.setAttribute('aria-label',search.placeholder);
['A–Z','Z–A',T('Najnowsze','Newest','Найновіші'),T('Ostatnie','Recent','Останні')].forEach((s,i)=>sort.add(new Option(s,i)));
sort.id='sort31';sort.add(new Option(T('Kategoriami','By category','За категоріями'),'4'),0);sort.value='4';
const selectRow=node('div','group01');selectRow.append(category,sort);$('tiles').before(search,selectRow);$('studioFoot').before(locknote);
for(const el of [sort,category,search])el.oninput=e=>{e.stopPropagation();drawGallery33();preview33()};
function order(src){
 category.hidden=filter33!==0;
 sort.options[0].hidden=filter33!==0;
 if(filter33!==0&&sort.value==='4'){sort.dataset.restore='yes';sort.value='0'}
 else if(!filter33&&sort.dataset.restore){sort.value='4';delete sort.dataset.restore}
 const q=search.value.trim().toLocaleLowerCase(appLang312),c=+category.value;
 let list=src.filter(i=>(filter33===1?match(i,0):filter33===2?match(i,8):filter33===3?favorites33.includes(i)&&(G31.active(i)||match(i,0)||match(i,8)):(c<0?(G31.active(i)||match(i,0)||match(i,8)):G31.group(i)===c))&&titles33[i].toLocaleLowerCase(appLang312).includes(q));
 if(sort.value==='4')list.sort((a,b)=>G31.group(a)-G31.group(b));if(sort.value==='1')list.reverse();if(sort.value==='2')list.sort((a,b)=>b-a);
 if(sort.value==='3'){const ids=read().ids||[];list.sort((a,b)=>ids.lastIndexOf(b)-ids.lastIndexOf(a))}
 if(!filter33&&c<0&&sort.value==='4'){
 const first=[18,76,77,19,88,85];
 list.sort((a,b)=>(first.includes(a)?first.indexOf(a):99)-(first.includes(b)?first.indexOf(b):99))
 }
 return list
}
function lockedId(i){const v=$('paper').value;return locked(i)?i:/^\d+$/.test(v)&&locked(+v+26)?+v+26:0}
function lockInfo(i){
 const id=lockedId(i),j=rewardIds620.indexOf(id),b=bonus[j];$('done32').disabled=!!id;locknote.hidden=!id;
 if(!id)return;
 let rule;
 if(b===-7)rule=T('7 dni aktywności z rzędu','7 consecutive active days','7 днів активності поспіль')+' · '+Math.min(7,daily619(read()).best)+' / 7';
 else if(b<0)rule=b===-5?T('5 ukrytych odznak','5 hidden badges','5 прихованих відзнак'):T('30 odznak','30 badges','30 відзнак');
 else{const r=tally(state,read())[b];rule=masked&&r.u==='PLN'?'••••':labels[b]+' · '+r.h+(r.g>1?' '+num(r.v)+' / '+num(r.g)+' '+r.u:'')}
 locknote.textContent='🔒 '+titles33[id]+' · '+rule
}
const canSave=()=>!lockedId(chosen33());
$('studioBtn').addEventListener('click',()=>{category.value='-1';search.value=''},true);
$('tiles').addEventListener('click',e=>{if(e.target.closest('.choose33')&&locked(chosen33()))locknote.scrollIntoView({block:'nearest'})});
// A transient two-page calendar. No rendering of financial summaries until a month is committed.
const Calendar660=window.Calendar660=(()=>{
 const cal=$('calendarCard'),viewport=$('monthViewport660'),grid=$('grid'),reduced=matchMedia('(prefers-reduced-motion: reduce)');
 let touch=null,ghost=null,direction=0,width=0,offset=0,pending=0,timer=0,until=0,origin='',previews=new Map(),labelKey='';
 const allowed=()=>{const p=document.body.dataset;return !document.hidden&&!document.documentElement.hasAttribute('data-safe60')&&!reduced.matches&&p.motion!=='0'&&p.power41!=='0'&&p.power41!=='eco'};
 function target(n){const d=date(selected.slice(0,8)+'01');d.setMonth(d.getMonth()+n);const k=iso(d);return validDate(k)?k:null}
 function labels(k){if(labelKey===k)return;labelKey=k;const title=monthLabel(k.slice(0,7));$('month').textContent=title;if($('month19'))$('month19').textContent=title}
 function reset(){
  clearTimeout(timer);timer=0;pending=0;touch=null;previews.clear();
  if(ghost||direction||origin){ghost?.remove();ghost=null;grid.style.transform='';viewport.style.minHeight='';delete viewport.dataset.sliding660;delete viewport.dataset.settle660;labels(selected.slice(0,8)+'01')}
  width=offset=direction=0;origin='';labelKey=''
 }
 function build(k){
  if(previews.has(k))return previews.get(k);
  const el=document.createElement('div');el.className='monthGrid660';el.inert=true;el.setAttribute('aria-hidden','true');
  const first=date(k),today=iso(new Date()),data=Work30.calendarDays660(k.slice(0,7));
  for(const label of loc312('Pn Wt Śr Cz Pt So Nd','Mo Tu We Th Fr Sa Su','Пн Вт Ср Чт Пт Сб Нд').split(' ')){const x=document.createElement('span');x.textContent=label;el.append(x)}
  for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
   const d=k.slice(0,8)+pad(i),b=document.createElement('button');b.type='button';b.textContent=i;b.tabIndex=-1;
   if(i===1)b.style.gridColumnStart=(first.getDay()+6)%7+1;
   if(d===k)b.classList.add('selected');if(d===today)b.classList.add('now');if(data.worked.has(d))b.classList.add('worked');if(data.planned.has(d))b.classList.add('planned30');
   b.dataset.k=state.look.marks32?.[d]===3?3:data.worked.has(d)?5:state.look.marks32?.[d]||0;b.dataset.l4105Conflict=String(data.worked.has(d)&&state.look.marks32?.[d]===3);el.append(b)
  }
  previews.set(k,el);return el
 }
 function prepare(n){
  const k=target(n);if(!k)return false;
  if(ghost&&direction===n)return true;
  if(ghost)ghost.remove();viewport.style.minHeight='';
  width=viewport.clientWidth;if(!width){ghost=null;return false}
  direction=n;origin=selected.slice(0,7);ghost=build(k);viewport.dataset.sliding660='';viewport.append(ghost);
  // Reserve at most the taller of the two calendars; no layout measurement on each move.
  const h=Math.max(grid.offsetTop+grid.offsetHeight,ghost.offsetTop+ghost.offsetHeight);
  viewport.style.minHeight=h+'px';return true
 }
 function draw(x){
  if(!ghost)return;
  offset=Math.max(-width,Math.min(width,x));
  grid.style.transform='translate3d('+offset+'px,0,0)';ghost.style.transform='translate3d('+(offset+direction*width)+'px,0,0)';
  labels(Math.abs(offset)>width/2?target(direction):selected.slice(0,8)+'01')
 }
 function finish(){
  const n=pending,key=origin;
  reset();if(n&&key===selected.slice(0,7))month(n,false)
 }
 function settle(n){
  pending=n;
  if(!ghost||!allowed()){finish();return}
  // Commit once, after the two pages finish sliding; cancellation returns to the current page.
  void viewport.offsetWidth;viewport.dataset.settle660='';draw(n?-direction*width:0);
  timer=setTimeout(finish,230)
 }
 function go(n){
  if(timer)finish();else reset();
  if(!target(n))return;
  if(!allowed()||!prepare(n)){reset();month(n,false);return}
  draw(0);settle(n)
 }
 const commitGesture=(dx,dt,w)=>Math.abs(dx)>=Math.min(90,w*.25)||(Math.abs(dx)>=35&&dt<250);
 cal.addEventListener('touchstart',e=>{
  if(timer)finish();else reset();
  if(e.touches.length!==1||e.target.closest('.plannerEmbedded659,.plannerAdd659,.plannerToggle660,.plannerDrawer660')||window.Hub60?.dragging)return;
  const p=e.touches[0];touch={id:p.identifier,x:p.clientX,y:p.clientY,t:performance.now(),axis:''}
 },{passive:true});
 cal.addEventListener('touchmove',e=>{
  if(!touch)return;if(e.touches.length!==1||window.Hub60?.dragging){reset();return}
  const p=e.touches[0],x=p.clientX-touch.x,y=p.clientY-touch.y;
  if(p.identifier!==touch.id){reset();return}
  if(!touch.axis&&Math.max(Math.abs(x),Math.abs(y))>9){if(Math.abs(y)>Math.abs(x)*1.15){reset();return}if(Math.abs(x)>Math.abs(y)*1.25)touch.axis='x'}
  if(touch.axis!=='x')return;
  if(e.cancelable)e.preventDefault();
  if(!allowed())return;
  const n=x<0?1:-1;
  if(!x){if(ghost)draw(0);return}
  if(prepare(n))draw(x);else if(ghost)draw(0)
 },{passive:false});
 cal.addEventListener('touchcancel',()=>reset(),{passive:true});
 cal.addEventListener('touchend',e=>{
  if(!touch)return;if(e.touches.length||window.Hub60?.dragging){reset();return}
  const p=Array.from(e.changedTouches).find(x=>x.identifier===touch.id);if(!p){reset();return}
  const x=p.clientX-touch.x,y=p.clientY-touch.y,dt=performance.now()-touch.t,axis=touch.axis;touch=null;
  const horizontal=axis==='x'||Math.abs(x)>55&&Math.abs(x)>1.7*Math.abs(y);
  if(!horizontal){reset();return}
  until=performance.now()+360;const n=x<0?1:-1,w=width||viewport.clientWidth;
  const commit=target(n)&&commitGesture(x,dt,w);
  if(commit){window.Hub60?.dismiss61('cal');if(allowed()&&prepare(n)){draw(x);settle(n)}else{reset();month(n,false)}}
  else if(ghost)settle(0);else reset()
 },{passive:true});
 cal.addEventListener('click',e=>{if(e.detail&&performance.now()<until){e.preventDefault();e.stopImmediatePropagation()}},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)reset()});
 window.addEventListener('pagehide',reset);window.addEventListener('resize',()=>{if(ghost||touch)reset()});
 reduced.addEventListener('change',()=>{if(reduced.matches)reset()});
 return {go,reset}
})();
let taps=0,last=0;
function logoTap621(){const n=Date.now();if(n-last>1800)taps=0;last=n;if(++taps===7){taps=0;event('logo')}}
document.querySelector('header img').addEventListener('click',logoTap621);
function start(){
 started01=true;showOffer();if(!ownerId)ready();controls();
 window.Performance69?.repeat(()=>{announce();check()},60000);
}
let announce69;document.addEventListener('close',()=>{clearTimeout(announce69);announce69=setTimeout(announce,3100)},true);
document.addEventListener('visibilitychange',()=>{if(!document.hidden){check();announce()}});
new MutationObserver(()=>{if($('thanks').hidden)announce()}).observe($('thanks'),{attributes:true,attributeFilter:['hidden']});
function progress40(){
 const z=read(),won=z.won||{},rows=tally(state,z);
 const last=Object.keys(won).map(Number).filter(i=>i!==38).sort((a,b)=>won[b].localeCompare(won[a])||b-a)[0];
 const next=rows.map(({v,g},i)=>({i,r:Math.min(1,v/g)||0})).filter(x=>x.i!==38&&!hidden620(x.i)&&!won[x.i]).sort((a,b)=>b.r-a.r)[0];
 const n=bonus.filter((_,i)=>condition(i)).length;
 const near=bonus.map((b,j)=>({j,b,r:b===-7?daily619(z).best/7:b>=0?rows[b].v/rows[b].g:b===-5?Object.keys(won).filter(k=>hidden620(+k)).length/5:legacyCount620()/30})).filter(o=>!condition(o.j)).sort((a,b)=>b.r-a.r)[0];
 return {last:last==null?'':badgeName620(last),date:won[last],next:next?badgeName620(next.i):'',pct:Math.floor((next?.r??1)*100),n,gift:near?rewardName619(near.j):'',percent:Math.min(100,Math.floor((near?.r??1)*100))}
}
// Read-only reward requirements: derived from the same conditions as the theme gallery.
function rewardPath634(){
 const z=read(),won=z.won||{},rows=tally(state,z),daily=daily619(z);
 return bonus.map((b,j)=>{
  const unlocked=condition(j),r=b>=0?rows[b]:null;
  const target=b===-7?7:b===-5?5:b===-30?30:r?.g||1;
  const value=b===-7?daily.best:b===-5?Object.keys(won).filter(i=>hidden620(+i)).length:b===-30?legacyCount620():r?.v||0;
  const label=b===-7?T('7 dni z rzędu','7 consecutive days','7 днів поспіль'):b===-5?T('5 ukrytych osiągnięć','5 hidden achievements','5 прихованих досягнень'):b===-30?T('30 klasycznych osiągnięć','30 classic achievements','30 класичних досягнень'):badgeName620(b);
  return {id:rewardIds620[j],name:rewardName619(j),unlocked,label,percent:unlocked?100:masked&&b>=0&&private620(b)?null:Math.max(0,Math.min(100,Math.floor(value/target*100)))}
 })
}
// Read-only XP history, derived from the exact sources used by progress618.
function history618(){return history664().days.slice(0,30)}
function history664(z=read(),now=today()){
 const days=new Map();
 function add(d,label,xp,kind){const a=days.get(d)||[];a.push({label,xp,kind});days.set(d,a)}
 const names={visits:T('Aktywność dzienna','Daily activity','Щоденна активність'),entries:T('Dodanie zmiany','Shift logged','Додано зміну'),tips:T('Zapis napiwków','Tip logged','Записано чайові')};
 for(const k of xpKeys618)for(const d of z.xp618?.[k]||[])add(d,names[k],activityXP618(k,d),k);
 for(const d of streak619(z.xp618?.visits||[]).milestones)add(d,T('Seria 7 dni','7-day streak','Серія 7 днів'),100,'streak');
 for(const [i,d] of Object.entries(z.won||{}))add(d,badgeName620(+i),badgeXP620(+i),'badges');
 for(const c of challenge623(z).done)add(c.day,T('Wyzwanie: ','Challenge: ','Виклик: ')+c.name,c.xp,'challenges');
 for(const c of season625(z).done)add(c.day,T('Sezon: ','Season: ','Сезон: ')+c.name,c.xp,'seasons');
 return {today:now,days:[...days.keys()].sort().reverse().map(day=>{const items=days.get(day);return {day,items,total:items.reduce((sum,x)=>sum+x.xp,0)}})}
}
return {rewards280,decorate280,suspiciousRate663,logoTap621,playFanfare635:fanfare620,levelMotion635:()=>get('celebration620')!=='no',levelThreshold618,rewardPath634,badgeArt632,badgeInfo621:i=>({name:badgeName620(i),rarity:rarity620(i),xp:badgeXP620(i),earned:!!read().won?.[i]}),rewards621:()=>bonus.map((_,j)=>({name:rewardName619(j),id:rewardIds620[j],unlocked:condition(j)})),passport:()=>({count:count(),won:read().won||{},total:badgeTotal620,all:bonus.length,...progress618(read())}),history618,history664,daily619:()=>daily619(read()),showDaily619,mergeProgress618,progress40,openAlbum,alertsOn:()=>get("alerts")!=="no",setAlerts(v){put("alerts",v?"yes":"no");if(!v)queue=[];controls();announce()},valid,ready,start,award,event,notify,order,locked,lockInfo,canSave,home,leave}
})();
