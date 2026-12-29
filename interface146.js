/* Smart Interface: optional local shortcuts, search over existing settings, mobile zoom protection. */
'use strict';
window.Interface146=(()=>{
 const T=tr21,E=make21,B=button33,root=$('calendar26'),prefs=$('prefs');
 const validKeys=['shift','absence','plan','driver','bonus','paid','advance','minus','piece','sales','correct','report','history','tax','pdf','config'];
 const defaults=['shift','absence','plan'];
 const groups=['work','style','home','notices','backup','user','system','setup','lang','about'];
 const phone=matchMedia('(pointer: coarse)');
 const key=()=>localName+accountSuffix()+':interface146';
 const zoomKey=localName+':zoom146';
 const normalize=s=>String(s??'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').trim();
 // Shared search vocabulary: local, no saved query/history and no network.
 function matches165(query,...texts){
  const words=normalize(query).slice(0,120).split(/\s+/).filter(Boolean);
  return words.every(w=>texts.some(t=>normalize(t).includes(w)))
 }
 const actionWords165={
  shift:'wpisz godziny zmiana czas pracy|log hours shift timesheet|записати години зміна час роботи',
  absence:'urlop l4 chorobowe wolne nieobecność|holiday vacation sick leave day off|відпустка лікарняний вихідний',
  plan:'grafik harmonogram planner zmiany|schedule roster planner shifts|графік планер зміни',
  driver:'kierowca pojazd dostawy|driver vehicle deliveries|водій транспорт доставка',
  bonus:'premia dodatek nagroda|bonus allowance reward|премія доплата',
  minus:'potrącenie odliczenie kara|deduction withholding|утримання відрахування',
  advance:'zaliczka przedpłata|advance prepayment|аванс передоплата',
  paid:'wypłata przelew otrzymane|paid payment transfer|виплата переказ',
  piece:'akord zlecenie sztuki|piecework jobs units|відрядна замовлення одиниці',
  sales:'sprzedaż prowizja|sales commission|продаж комісія',
  correct:'korekta rozliczenia|correction adjustment|коригування',
  report:'wynagrodzenie rozliczenie raport|pay statement report|зарплата розрахунок звіт',
  history:'historia wypłat|pay history|історія виплат',
  tax:'kalkulator podatek brutto netto|calculator tax gross net|калькулятор податок брутто нетто',
  pdf:'eksport druk raportu|export print report|експорт друк звіту',
  config:'konfiguracja opcje pracy|work options configuration|параметри роботи',
  centre:'centrum pracy podsumowanie|work centre overview|центр роботи огляд',
  scan:'skan zdjęcie ocr import grafiku|scan photo OCR import schedule|скан фото OCR імпорт графіка',
  smartplan:'propozycje zmian inteligentny grafik|suggested shifts smart schedule|пропозиції змін розумний графік',
  finance:'finanse pro prognoza wpływy|finance pro forecast receipts|фінанси прогноз надходження',
  rules:'stawki umowa model rozliczenia godzinowa dniówka pensja akord|rates contract pay model hourly daily salary piece|ставки договір модель погодинна оклад',
  payPlan:'termin wypłaty harmonogram raty częstotliwość|payment date instalments frequency payday|дата виплати частини частота',
  payRules:'reguły wynagrodzenia premia próg prowizyjny|pay rules bonus commission threshold|правила оплати премія поріг',
  payScenario:'symulacja wynagrodzenia wariant kalkulator|pay scenario simulation calculator|симуляція зарплати варіант калькулятор',
  list:'wpisy finansowe dodatki rozliczenia|pay entries allowances settlement|фінансові записи доплати',
  audit:'weryfikacja błędy konflikt danych duplikaty|review errors discrepancies duplicates|перевірка помилки дублікати',
  jobs:'miejsce pracy profil pracodawca|workplace profile employer|місце роботи профіль роботодавець',
  engine:'normy nadgodziny rekompensata|working time overtime compensation|норми понаднормові компенсація',
  smart:'lumi sprawy powiadomienia automatyzacje|lumi items notifications automation|lumi справи сповіщення автоматизація'
 };
 function actionMatch165(q,k,label){return matches165(q,label,T(actionWords165[k]||'||'))}
 const settingWords165={
  studioBtn:'motyw tapeta kolor czcionka animacje|theme wallpaper color font animation|тема шпалери колір шрифт анімація',
  localThemeBtn150:'własne zdjęcie obraz full art smart art studio|custom photo image full art smart art studio|власне фото зображення full art smart art studio',
  personal:'układ kafelków|card layout|макет карток',
  custom60:'menu fajrant nawigacja|fajranto menu navigation|меню fajranto навігація',
  perfBtn69:'bateria cpu wydajność oszczędność fps|battery cpu performance economy fps|батарея cpu продуктивність економія fps',
  zoomLock146:'zoom przybliżanie powiększenie|zoom magnification|масштаб збільшення',
  quickAuto146:'automatyczne skróty smart|automatic smart shortcuts|автоматичні ярлики smart',
  quickShow146:'przypnij skróty menu|pin menu shortcuts|закріпити ярлики меню',
  settingsRules180:actionWords165.rules,settingsPayPlan180:actionWords165.payPlan,settingsPayRules180:actionWords165.payRules,
  settingsEngine180:'urlop l4 nieobecność normy nadgodziny czas pracy|leave sick leave absence norms overtime working time|відпустка лікарняний відсутність норми понаднормові',
  settingsFeatures180:'funkcje kafelki skróty polecane widoczne|features cards shortcuts recommended visible|функції картки ярлики рекомендовані видимі',
  settingsSmart180:'automatyzacje lumi smart przypomnienia podpowiedzi|automation lumi smart reminders suggestions|автоматизація lumi smart нагадування підказки',
  settingsPrivacy180:'pin blokada face id odcisk palca ukryj kwoty prywatność|pin lock passkey face id fingerprint hide amounts privacy|pin блокування ключ доступу face id відбиток приховати суми приватність',
  settingsAccount180:'konto logowanie google chmura wylogowanie|account sign in google cloud sign out|обліковий запис вхід google хмара вихід',
  backupLink617:'kopia json eksport import dane odzysk przywracanie|backup json export import data recover restore|копія json експорт імпорт дані відновлення',
  driverSetup:'pojazdy samochód paliwo kierowca kilometr|vehicles car fuel driver mileage|транспорт автомобіль пальне водій кілометр',
  settingsPerf180:'bateria cpu wydajność oszczędność fps|battery cpu performance economy fps|батарея cpu продуктивність економія fps',
  settingsSync180:'chmura zapis konflikt synchronizacja|cloud save conflict sync|хмара збереження конфлікт синхронізація',
  settingsMemory180:'pamięć cache pamięć podręczna obrazy miejsce|storage cache artwork space|пам’ять кеш зображення місце',
  settingsDiag180:'diagnostyka problemy wydajność błędy test|diagnostics issues errors test|діагностика проблеми помилки тест',
  setupBtn20:'kreator konfiguracja pierwsze uruchomienie|setup wizard onboarding configuration|майстер налаштування перший запуск',
  settingsPayCard180:'karta wynagrodzenia kafelek wygląd metryki zarobki|pay card earnings tile appearance metrics|картка зарплати вигляд показники заробіток',
  settingsAbout180:'aktualizacje wersja changelog nowości sprawdź aktualizację|updates version changelog what is new check update|оновлення версія журнал змін новини перевірити оновлення',
  settingsNotices180:'powiadomienia push alarm przypomnienia widget|notifications push alerts reminders widget|сповіщення push нагадування віджет'
 };
 const routeKeys197=new Set();
 const extra197={
  settingsRules180:'stawka stawkę stawke zarobki etat|rate wages|ставка заробіток',
  settingsPayPlan180:'wypłata wypłatę pensja kiedy przelew|salary pay day|зарплата виплата',
  settingsAccount180:'zaloguj wyloguj zalogować wylogować logowanie|log in log out logout login|вийти увійти',
  settingsPrivacy180:'prywatność ochrona kod|screen lock privacy|захист приватність',
  backupLink617:'kopie zapasowe kopię zapasową hasło plik odzyskiwanie kopia awaryjna|backups restore password file|копії резервні копія пароль файл',
  settingsAbout180:'aktualizacja historia zmian co nowego wersje|version release notes change log|оновити історія змін',
  settingsEngine180:'grafik urlopy urlopu dni wolne|vacation holidays|відпустки',
  settingsTiles197:'kafelek kafelki kolejność zmień układ rozmiar|tiles reorder size|картки порядок розмір',
  settingsLayouts197:'układ gotowe szablony układy profile|layout presets|макет шаблони',
  settingsSmart180:'podpowiedzi przypomnienie|assistant suggestions|поради',
  custom60:'dolny pasek ikony menu|bottom bar icons|нижня панель значки',
  studioBtn:'jasny ciemny wygląd motywy|light dark appearance|темний світлий вигляд',
  style197_text33:'rozmiar tekstu wielkość czcionki|font size text size|розмір шрифту',
  style197_colors33:'kolor kolory|color colors|колір кольори',
  driverSetup:'samochód kierowcy kilometry dostawy|fuel vehicle driver|водій пальне',
  settingsNotices180:'pupil kot pets powiadomienie osiągnięcia|reminders pet achievements|нагадування тваринка досягнення'
 };
 function settingsText165(n){
  const words=[n.matches('label')?n.firstChild?.textContent:n.textContent,n.getAttribute('aria-label'),n.getAttribute('title')];
  for(const x of [n,...n.querySelectorAll('[id]')]){
   for(const dict of [settingWords165,extra197])if(Object.hasOwn(dict,x.id))words.push(T(dict[x.id]))
  }
  return words
 }
 // Accept one mistyped, omitted, inserted or swapped letter in longer words only.
 function near197(a,b){
  if(a.length<5||b.length<5||Math.abs(a.length-b.length)>1)return false;
  let i=0;while(i<a.length&&a[i]===b[i])i++;
  if(a.length!==b.length)return a.length>b.length?a.slice(i+1)===b.slice(i):a.slice(i)===b.slice(i+1);
  return a.slice(i+1)===b.slice(i+1)||(a[i]===b[i+1]&&a[i+1]===b[i]&&a.slice(i+2)===b.slice(i+2))
 }
 function settingsMatch197(q,n,loose){
  const tokens=normalize(settingsText165(n).join(' ')).split(/[^\p{L}\p{N}]+/u);
  return q.split(/\s+/).every(w=>tokens.some(t=>t===w||(loose>0&&t.startsWith(w))||(loose===2&&near197(w,t))))
 }
 function read(){let v;try{v=JSON.parse(localStorage.getItem(key())||'null')}catch{};return {show:v?.show!==false,auto:v?.auto===true,pins:Array.isArray(v?.pins)?[...new Set(v.pins.filter(k=>validKeys.includes(k)))].slice(0,3):[...defaults],uses:Object.fromEntries(Object.entries(v?.uses||{}).filter(([k,n])=>validKeys.includes(k)&&Number.isInteger(n)&&n>0&&n<=10000)),recent:Array.isArray(v?.recent)?[...new Set(v.recent.filter(k=>groups.includes(k)||routeKeys197.has(k)))].slice(0,3):[]}}
 function write(v){try{localStorage.setItem(key(),JSON.stringify(v));return true}catch{return false}}
 function choose(v,available){const pins=v.auto?[...available].sort((a,b)=>(v.uses[b]||0)-(v.uses[a]||0)||(v.pins.includes(a)?v.pins.indexOf(a):100)-(v.pins.includes(b)?v.pins.indexOf(b):100)):v.pins;return pins.filter(k=>available.includes(k)).slice(0,3)}
 // The home screen has no duplicate shortcut bar. Pins prioritize the existing action menu.
 const button=(label,fn,id)=>{const b=B(T(label),fn,id);b.type='button';return b};
 const entry=$('layoutEdit626');$('next').after(entry);entry.setAttribute('aria-label',T('Edytuj ekran główny|Edit home screen|Редагувати головний екран'));entry.title=entry.getAttribute('aria-label');
 function prioritize(v,entries,recommend){if(!v.show)return entries;const keys=entries.map(e=>e.k),pins=choose(v,keys),suggested=v.auto&&typeof recommend==="function"?recommend():null;if(suggested&&keys.includes(suggested)){pins.splice(0,pins.length,...[suggested,...pins.filter(k=>k!==suggested)].slice(0,3))}return [...pins.map(k=>entries.find(e=>e.k===k)),...entries.filter(e=>!pins.includes(e.k))]}
 function orderActions(entries,recommend){return prioritize(read(),entries,recommend)}
 // Kept for the existing render hook: the menu reads current account preferences on opening.
 let refreshSettings180=()=>{};
 function refresh(){if(prefs.open)refreshSettings180()}
 function noteAction(k){if(!validKeys.includes(k))return;const v=read();if(!v.auto)return;v.uses[k]=Math.min(10000,(v.uses[k]||0)+1);write(v)}
 function zoomEnabled(){try{return localStorage.getItem(zoomKey)!=='off'}catch{return true}}
 function lockedZoom(){return phone.matches&&zoomEnabled()}
 function applyZoom(){document.documentElement.classList.toggle('zoomLock146',lockedZoom())}
 function zoomPref(on){try{localStorage.setItem(zoomKey,on?'on':'off')}catch{return false}applyZoom();return true}
 const cancelGesture=e=>{if(lockedZoom()&&e.cancelable)e.preventDefault()};
 for(const event of ['gesturestart','gesturechange'])document.addEventListener(event,cancelGesture,{passive:false});
 document.addEventListener('touchmove',e=>{if(e.touches.length>1)cancelGesture(e)},{passive:false});
 // Only suppress a second tap on non-interactive page surfaces; real buttons, wheels and drags retain their events.
 let last=null;
 document.addEventListener('touchend',e=>{if(!lockedZoom()||e.touches.length||e.changedTouches.length!==1){last=null;return}const target=e.target;if(target.closest?.('button,input,textarea,select,a,summary,[role=button],[role=spinbutton],[data-drag145],.drag40,.zone61,.dateRollColumn667,#calendarCard')){last=null;return}const p=e.changedTouches[0],now=Date.now();if(last&&now-last.t<300&&Math.hypot(p.clientX-last.x,p.clientY-last.y)<22){cancelGesture(e);last=null}else last={t:now,x:p.clientX,y:p.clientY}},{passive:false});
 document.addEventListener('touchcancel',()=>{last=null});phone.addEventListener?.('change',applyZoom);applyZoom();
 function mountSettings(){
  const menu=prefs.querySelector('.menu613');if(!menu)return;
  const controls=E('div','interfaceTools146'),search=E('input','settingsSearch146'),recent=E('div','recent146'),empty=E('p','settingsEmpty146',T('Nie znaleziono ustawień.|No matching settings.|Налаштувань не знайдено.'));
  search.id='settingsSearch146';search.type='search';search.placeholder=T('Szukaj ustawień…|Search settings…|Знайти налаштування…');search.setAttribute('aria-label',search.placeholder);const clear=button('Wyczyść|Clear|Очистити',()=>{search.value='';filter();search.focus()},'settingsClear146');clear.hidden=true;const searchRow=E('div','searchRow146');searchRow.append(search,clear);empty.hidden=true;controls.append(searchRow,recent,empty);menu.before(controls);
  const backup=$('backupLink617'),account=menu.querySelector('[data-icon=user]')?.closest('.group613');
  if(backup&&account)account.after(backup);
  const rows=Array.from(menu.children);const id=n=>n.querySelector('.badge614')?.dataset.icon;const title=n=>n.querySelector('.label614 strong')?.textContent||'';
  // Preserve the original destinations, including their draft, validation and save handlers.
  const rowFor=k=>rows.find(r=>id(r)===k);
  const box=k=>rowFor(k).querySelector('.content613');
  const home=box('home'),style=box('style'),userBox=box('user'),workBox=box('work');
  const about=rowFor('about'),notices=rowFor('notices');
  about.id='settingsAbout180';notices.id='settingsNotices180';
  userBox.children[0].id='settingsAccount180';userBox.children[1].id='settingsPrivacy180';
  const systemIds={diagnostics:'settingsDiag180',performance:'settingsPerf180',sync:'settingsSync180',memory:'settingsMemory180'};
  for(const n of menu.querySelectorAll('#systemMenu612 button[data-kind]'))n.id=systemIds[n.dataset.kind]||n.id;
  const rename=(k,label)=>{rowFor(k).querySelector('.label614 strong').textContent=T(label)};
  rename('style','Wygląd i motywy|Appearance & themes|Вигляд і теми');
  rename('home','Ekran główny i menu|Home screen & menu|Головний екран і меню');
  rename('notices','Powiadomienia i Smart|Notifications & Smart|Сповіщення та Smart');
  rename('backup','Kopie i odzyskiwanie|Backups & recovery|Копії та відновлення');
  rowFor('lang').querySelector('.label614 small').textContent=T('Polski|English|Українська');
  for(const row of rows)row.dataset.group197=id(row);
  const heading=text=>E('h3','section197',T(text));
  const subtitle=(el,label)=>{
   const copy=el.tagName==='BUTTON'?E('span','copy197',el.textContent):el;
   if(copy!==el)el.replaceChildren(copy);
   copy.append(E('small','sub197',T(label)));return el
  };
  const link=(el,label)=>{el.classList.add('route197');if(label)el.textContent=T(label);return el};
  const paths={
   grid:'M3 3h7v7H3z M14 3h7v7h-7z M3 14h7v7H3z M14 14h7v7h-7z',
   layers:'M2 7l10-5 10 5-10 5z M2 12l10 5 10-5 M2 17l10 5 10-5',
   pay:'M5 4h14q3 0 3 3v10q0 3-3 3H5q-3 0-3-3V7q0-3 3-3z M2 9h20 M6 15h5',
   bar:'M5 3h14q3 0 3 3v12q0 3-3 3H5q-3 0-3-3V6q0-3 3-3z M2 14h20 M8 17.5h8',
   bolt:'M13.5 2L4 14h7l-.5 8L20 9h-7z'
  };
  function decorate(el,kind,desc){
   const icon=E('span','symbol197 '+kind),text=E('span','copy197',el.textContent);
   icon.setAttribute('aria-hidden','true');
   icon.innerHTML='<svg fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" viewBox="0 0 24 24"><path d="'+paths[kind]+'"/></svg>';
   el.replaceChildren(icon,subtitle(text,desc));return link(el)
  }
  const shortcuts=new Map();
  function track(el){if(el.id)shortcuts.set(el.id,el);return el}
  const job=(k,id,label)=>track(link(button(label,()=>Work30.openSettings180(k),id)));
  const profile=workBox.children[1];profile.id='profiles197';
  const rules=job('rules','settingsRules180','Stawki i umowa|Rates and contract|Ставки й договір'),
   schedule=job('payPlan','settingsPayPlan180','Harmonogram wypłat|Payment schedule|Графік виплат'),
   payRules=job('payRules','settingsPayRules180','Reguły wynagrodzenia|Pay rules|Правила оплати'),
   engine=job('engine','settingsEngine180','Czas pracy i urlopy|Working time & leave|Робочий час і відпустки'),
   features=job('features','settingsFeatures180','Widoczne funkcje|Visible features|Видимі функції'),
   automation=job('smart','settingsSmart180','Fajranto Smart|Fajranto Smart|Fajranto Smart');
  engine.hidden=typeof WorkEngine123==='undefined';
  const driver=$('driverSetup');
  workBox.append(heading('Wynagrodzenie|Pay|Зарплата'),rules,schedule,payRules,
   heading('Organizacja pracy|Work schedule|Організація роботи'),
   subtitle(link($('paySettings30')),'Raporty, wpisy i rozliczenia|Reports, entries and pay|Звіти, записи й виплати'),engine);
  if(driver)workBox.append(link(driver,'Tryb kierowcy|Driver mode|Режим водія'));
  workBox.append(heading('Dopasuj do siebie|Customise|Налаштуйте для себе'),link(profile),
   subtitle(features,'Skróty w menu Fajrant!|Shortcuts in the Fajranto menu|Ярлики в меню Fajranto'),
   subtitle(automation,'Automatyzacje i podpowiedzi|Automations and tips|Автоматизація та підказки'));
  const tiles=track(button('Kafelki i kolejność|Cards & order|Картки та порядок',()=>Desk40.edit('tiles197'),'settingsTiles197'));
  const payCard=track(button('Karta wynagrodzenia|Pay card|Картка зарплати',()=>Desk40.edit('pay'),'settingsPayCard180'));
  const layouts=track(button('Układy ekranu|Home layouts|Макети екрана',()=>Desk40.edit('preset'),'settingsLayouts197'));
  const quick=E('summary','',T('Skróty Fajrant!|Fajranto shortcuts|Ярлики Fajranto'));
  const setup=E('details','interfaceConfig146');setup.id='interfaceConfig146';setup.append(quick);
  const config=E('div','interfaceFields146');setup.append(config);
  const sample=E('div','preview197');sample.setAttribute('aria-hidden','true');
  home.append(sample,heading('Ekran główny|Home screen|Головний екран'),
   decorate(tiles,'grid','Dodawaj, ukrywaj i przesuwaj|Add, hide and move cards|Додавайте, приховуйте й переміщуйте'),
   decorate(payCard,'pay','Wybierz kwoty i statystyki|Choose amounts and stats|Виберіть суми й статистику'),
   decorate(layouts,'layers','Gotowe i własne układy|Presets and saved layouts|Готові й власні макети'),
   heading('Nawigacja|Navigation|Навігація'),
   decorate(link($('custom60'),'Dolny pasek i menu|Bottom bar & menu|Нижня панель і меню'),'bar','Do 4 ikon i wysuwana lista|Up to 4 icons and a drawer|До 4 значків і висувне меню'),setup);
  decorate(quick,'bolt','Do 3 przypiętych akcji|Up to 3 pinned actions|До 3 закріплених дій');
  // The full-screen editor and the legacy tabs are still available.
  const direct=$('personal');
  home.append(link(direct,'Edytuj bezpośrednio na ekranie|Edit on the home screen|Редагувати на головному екрані'));
  const studio=link($('studioBtn'),'Motywy i Visual Studio|Themes & Visual Studio|Теми та Visual Studio');
  style.prepend(studio);
  let prev=studio,forwarding=false;
  for(const [pane,label] of [['walls','Tapeta|Wallpaper|Шпалери'],['colors33','Kolory|Colours|Кольори'],['text33','Tekst i czcionka|Text and font|Текст і шрифт'],['effects','Efekty i animacje|Effects and motion|Ефекти й анімація']]){
   const go=track(link(button(label,()=>{forwarding=true;try{studio.click()}finally{forwarding=false}if($('studio').open)document.querySelector('#studio [data-pane="'+pane+'"]')?.click()},'style197_'+pane)));
   prev.after(go);prev=go
  }
  if($('localThemeBtn150'))link($('localThemeBtn150'));
  for(const n of userBox.querySelectorAll('button'))link(n);
  userBox.append(track(link(button('Centrum synchronizacji|Sync Center|Центр синхронізації',()=>System612.sync(),'accountSync197'))));
  for(const n of [studio,payCard,driver,profile,$('paySettings30'),$('settingsAccount180'),$('settingsPrivacy180'),$('custom60'),$('localThemeBtn150'),...menu.querySelectorAll('#systemMenu612 button')])if(n)track(n);
  const zoom=E('label','interfaceCheck146',T('Blokuj przybliżanie na telefonie|Prevent zoom on phones|Блокувати масштабування на телефоні'));const z=E('input');z.type='checkbox';z.id='zoomLock146';z.checked=zoomEnabled();z.onchange=()=>{if(!zoomPref(z.checked))z.checked=zoomEnabled()};zoom.append(z);style?.append(zoom,E('p','interfaceHint146',T('Gesty i PC bez zmian. Możesz wyłączyć blokadę dla dostępności.|Gestures and PC unchanged. Disable the lock for accessibility.|Жести та ПК без змін. Вимкніть блокування для доступності.')));
  function update(fn){const v=read();fn(v);if(!write(v))alert(T('Nie można zapisać ustawienia na urządzeniu.|Could not save setting on this device.|Не вдалося зберегти налаштування на пристрої.'));drawConfig();drawRecent();if(search.value)filter()}
  function drawConfig(){config.replaceChildren();const v=read();
   const check=(s,id,checked,fn)=>{const l=E('label','interfaceCheck146',T(s)),x=E('input');x.type='checkbox';x.id=id;x.checked=checked;x.onchange=()=>update(w=>fn(w,x.checked));l.append(x);config.append(l)};
   check('Przypnij skróty na początku menu Fajrant!|Pin shortcuts at the top of the Fajranto menu|Закріпити ярлики вгорі меню Fajranto','quickShow146',v.show,(w,x)=>w.show=x);
   check('Dopasuj skróty według użycia i spraw Smart (na urządzeniu)|Adapt shortcuts by usage and Smart items (on device)|Добирати ярлики за використанням і справами Smart (на пристрої)','quickAuto146',v.auto,(w,x)=>w.auto=x);
   for(let i=0;i<3;i++){const l=E('label','interfaceField146',T('Skrót|Shortcut|Ярлик')+' '+(i+1)),sel=E('select');sel.id='quickPin146_'+i;sel.disabled=v.auto;sel.append(new Option(T('Brak|None|Немає'),''));for(const k of validKeys){const op=new Option(Work30.name(k),k);op.disabled=v.pins.includes(k)&&v.pins[i]!==k;sel.append(op)}sel.value=v.pins[i]||'';sel.onchange=()=>update(w=>{const p=[...w.pins];if(sel.value)p[i]=sel.value;else p.splice(i,1);w.pins=[...new Set(p.filter(Boolean))].slice(0,3)});l.append(sel);config.append(l)}
   config.append(button('Wyczyść historię użycia i ostatnie ustawienia|Clear usage and recent settings|Очистити історію та останні налаштування',()=>update(w=>{w.uses={};w.recent=[]}),'quickClear146'));
  }
  // Shortcuts point to existing actions. Never record the value of a control or any submitted text.
  for(const k of shortcuts.keys())routeKeys197.add(k);
  const bar=prefs.querySelector(':scope > .row'),brand=bar.querySelector('b');
  const back=button('‹ Ustawienia|‹ Settings|‹ Налаштування',leave,'settingsBack197');
  back.hidden=true;bar.prepend(back);
  const hint=button('',()=>{const el=$(hint.dataset.go);if(el&&!el.disabled)el.click()},'smartHint197');
  hint.hidden=true;controls.append(hint);
  const details=rows.filter(el=>el.tagName==='DETAILS');
  const onceLabel=n=>n.querySelector('.copy197')?.firstChild?.textContent||n.querySelector('.systemCopy612 b')?.textContent||n.firstChild?.textContent||n.textContent;
  function lumi(parent,copy){
   const details=E('details','lumi197');
   details.append(E('summary','',T('✦  Lumi wyjaśnia|✦  Lumi explains|✦  Lumi пояснює')),E('p','',T(copy)));
   parent.append(details)
  }
  lumi(home,'Dolny pasek ma do czterech ikon. Przesuń logo w górę, aby rozwinąć menu. Stuknij logo, żeby dodać wpis. W skrótach przypniesz trzy akcje lub włączysz automatyczny wybór Smart.|The bottom bar holds up to four icons. Swipe up on the logo to see the menu or tap it to log work. Pin three actions or let Smart choose.|На нижній панелі до чотирьох значків. Проведіть по логотипу вгору, щоб відкрити меню, або торкніться для запису. Закріпіть три дії чи доручіть вибір Smart.');
  lumi(workBox,'W profilu pracy dobierasz skróty. Stawkę i rodzaj umowy zmienisz osobno w „Stawki i umowa”.|Work profiles set up shortcuts. Change your pay and contract separately in Rates and contract.|Профіль роботи визначає ярлики. Умови й ставку змінюйте в розділі «Ставки й договір».');
  lumi(userBox,'Blokada PIN chroni widok aplikacji. Kopię danych utworzysz w „Kopie i odzyskiwanie”. Przed wylogowaniem sprawdź stan synchronizacji.|A PIN locks the app view. Use Backups & recovery to create a backup. Check sync before signing out.|PIN блокує екран програми. Створіть копію в розділі «Копії та відновлення». Перевірте синхронізацію перед виходом.');
  lumi(box('system'),'Zacznij od diagnostyki. Wydajność pozwala ograniczyć efekty, a w Pamięci sprawdzisz miejsce na grafiki.|Start with Diagnostics. Performance controls effects. Storage shows space used by artwork.|Почніть із діагностики. Продуктивність керує ефектами. У пам’яті можна перевірити місце для графіки.');
  lumi(style,'Wygląd zmieniasz w podglądzie. Układ i kolejność kafelków znajdziesz w „Ekran główny i menu”.|Preview your changes here. For card order, go to Home screen & menu.|Переглядайте зміни тут. Порядок карток можна вибрати в розділі «Головний екран і меню».');
  let active=null,offset=0,opened=null,paintKey='';
  function drawPreview(){
   if(active!==rowFor('home'))return;
   const keys=Desk40.unified144.previewKeys197();
   const pins=[...document.querySelectorAll('.tabs26 > button:not([hidden])')].filter(n=>n.id==='add'||n.querySelector('svg')).sort((a,b)=>Number(a.style.order)-Number(b.style.order));
   const signature=JSON.stringify([keys,pins.map(p=>p.id||p.dataset.link),state.look.art,state.look.theme,state.look.color,selected]);
   if(signature===paintKey)return;
   paintKey=signature;sample.replaceChildren(E('small','',T('Podgląd układu|Layout preview|Перегляд макета')));
   const view=E('div','scene197');
   // A miniature contains only generic labels and icons, never amounts or calendar records.
   for(const k of keys){
    const row=E('div','mini197');
    if(k==='summary'){
     const hero=$('hero');
     if(hero){
      const css=getComputedStyle(hero),art=css.getPropertyValue('--fit156src').trim();
      if(art.startsWith('url(')){
       row.classList.add('art197');row.style.setProperty('--mini197',art);
       if(hero.dataset.fitKind155==='atlas'){
        row.style.setProperty('--frame197','100% 404%');row.style.setProperty('--pos197','center '+(css.getPropertyValue('--pos')||'0%'))
       }
      }
     }
     row.classList.add('sun197');
     row.append(E('span','',T('Wynagrodzenie|Pay|Зарплата')),E('strong','','••••'),E('i'))
    }else{
     row.append(E('b','',Desk40.names[k]||T('Kafelek|Card|Картка')));
     if(k==='cal'){
      const d=date(selected),first=move(selected,-((d.getDay()+6)%7));
      row.append(E('span','week197',Array.from({length:7},(_,i)=>+move(first,i).slice(-2)).join('  ')))
     }
    }
    view.append(row)
   }
   const strip=E('div','strip197');
   for(const b of pins){
    if(b.id==='add'){const img=E('img');img.src='fajranto-180.png';img.alt='';strip.append(img);continue}
    const icon=b.querySelector('svg')?.cloneNode(true);
    if(icon){for(const x of [icon,...icon.querySelectorAll('[id]')])x.removeAttribute('id');strip.append(icon)}
   }
   if(strip.childElementCount)view.append(strip);sample.append(view)
  }
  function smart(){
   hint.hidden=true;
   if(active||search.value||!prefs.open||!toolsReady||masked||!window.SmartNews196?.profile()?.ready)return;
   const u=ui3();let text='',target='';
   if(ownerId&&(conflictRow||fail41>0||(!navigator.onLine&&state.token!==state.base))){
    text=T('Sprawdź synchronizację|Check sync|Перевірте синхронізацію');target='settingsSync180'
   }else if(!u.smart661?.off?.includes('backup')&&backupDue187()){
    text=T('Sprawdź kopię danych|Check your backup|Перевірте резервну копію');target='backupLink617'
   }
   if(!target)return;
   hint.dataset.go=target;hint.textContent='✦ Smart · '+text+' ›';hint.hidden=false
  }
  function enter(r){
   if(active||normalize(search.value)||!details.includes(r))return;
   offset=prefs.scrollTop;active=r;controls.hidden=brand.hidden=true;back.hidden=false;
   for(const el of details)el.open=el===r;
   r.classList.add('selected197');prefs.classList.add('drill197');prefs.scrollTop=0;
   drawPreview();back.focus({preventScroll:true})
  }
  function leave(){
   if(!active)return;
   const r=active;active=null;r.open=false;r.classList.remove('selected197');
   prefs.classList.remove('drill197');controls.hidden=brand.hidden=false;back.hidden=true;
   for(const el of r.querySelectorAll('details[open]'))el.open=false;
   drawRecent();smart();
   if(prefs.open){prefs.scrollTop=offset;r.querySelector('summary').focus({preventScroll:true})}
  }
  function drawRecent(){
   recent.replaceChildren();recent.append(E('span','recentLabel146',T('Ostatnie|Recent|Останні')));
   for(const k of read().recent){
    const r=rowFor(k),dest=shortcuts.get(k);
    if(!r&&(!dest||dest.disabled||dest.hidden||!dest.isConnected))continue;
    const b=button('',()=>{if(dest)dest.click();else if(details.includes(r))enter(r);else r.click()});
    b.textContent=r?title(r):onceLabel(dest);recent.append(b)
   }
   recent.hidden=!!search.value||recent.children.length<2
  }
  function remember(k){
   if(!groups.includes(k)&&!shortcuts.has(k))return;
   const v=read();v.recent=[k,...v.recent.filter(x=>x!==k)].slice(0,3);write(v)
  }
  menu.addEventListener('click',e=>{
   const r=rows.find(n=>n.contains(e.target));if(!r)return;
   const summary=e.target.closest('summary');
   if(summary?.parentElement===r&&details.includes(r)&&!normalize(search.value)){
    e.preventDefault();if(active===r)leave();else{remember(id(r));enter(r)}return
   }
   const dest=e.target.closest('button');
   if(forwarding||!dest||dest.disabled||dest.closest('.interfaceConfig146'))return;
   if(shortcuts.has(dest.id)||dest===r){
    const k=shortcuts.has(dest.id)?dest.id:id(r);
    remember(k);if(!active&&!search.value)drawRecent()
   }
  },true);
  function filter(){
   search.value=search.value.slice(0,120);const q=normalize(search.value);
   clear.hidden=!q;recent.hidden=!!q||recent.children.length<2;
   prefs.classList.toggle('finding197',!!q);
   for(const n of menu.querySelectorAll('.searchHidden165'))n.classList.remove('searchHidden165');
   if(opened)for(const [n,was] of opened)if(n.isConnected)n.open=was;
   if(!q){opened=null;empty.hidden=true;smart();return}
   if(!opened)opened=new Map([...menu.querySelectorAll('details')].map(n=>[n,n.open]));
   function expose(n,loose){
    if(n.hidden||n.matches('.lumi197,.preview197,h3,.interfaceHint146'))return false;
    const details=n.tagName==='DETAILS',cluster=n.id==='systemMenu612';
    if(!details&&!cluster)return settingsMatch197(q,n,loose);
    const container=cluster?n:n.querySelector(':scope > .content613,:scope > .interfaceFields146');
    const exact=details&&settingsMatch197(q,n.querySelector('summary'),loose);
    if(!container)return exact;
    let found=false;
    for(const child of container.children){
     const visible=expose(child,loose);
     child.classList.toggle('searchHidden165',!visible);found=found||visible
    }
    if(!found&&exact)for(const ch of container.querySelectorAll('.searchHidden165'))ch.classList.remove('searchHidden165');
    if(details)n.open=found||exact;
    return found||exact
   }
   let count=0;
   for(const loose of [0,1,2]){
    for(const row of rows){const visible=expose(row,loose);row.classList.toggle('searchHidden165',!visible);if(visible)count++}
    if(count)break
   }
   empty.hidden=!!count;hint.hidden=true
  }
  search.oninput=e=>{e.stopPropagation();filter()};
  search.addEventListener('keydown',e=>{
   if(e.isComposing||!search.value)return;
   if(e.key==='Escape'){e.preventDefault();e.stopPropagation();search.value='';filter();return}
   if(e.key!=='Enter'||!normalize(search.value))return;
   const buttons=[...menu.querySelectorAll('button')].filter(n=>!n.disabled&&n.getClientRects().length&&(shortcuts.has(n.id)||[about,notices,$('backupLink617')].includes(n)));
   if(buttons.length===1&&!menu.querySelector('details[open] .interfaceFields146 input:focus')){e.preventDefault();buttons[0].click()}
  });
  prefs.addEventListener('cancel',e=>{
   if(search.value||active){e.preventDefault();if(active)leave();else{search.value='';filter()}}
  });
  prefs.addEventListener('close',()=>{leave();search.value='';filter();paintKey='';sample.replaceChildren()});
  $('options').addEventListener('click',()=>{drawConfig();drawRecent();z.checked=zoomEnabled();filter()});
  refreshSettings180=()=>{smart();drawPreview()};
  document.addEventListener('close',e=>{
   if(!prefs.open||e.target===prefs)return;
   if(!search.value)drawRecent();
   smart();drawPreview()
  },true);
  drawConfig();drawRecent();filter()
 }
 window.addEventListener('DOMContentLoaded',()=>{mountSettings();refresh()});
 return {refresh,noteAction,choose,normalize,lockedZoom,orderActions,matches165,actionMatch165};
})();
