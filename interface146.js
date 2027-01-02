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
 document.addEventListener('touchend',e=>{if(!lockedZoom()||e.touches.length||e.changedTouches.length!==1){last=null;return}const target=e.target.id==='shell250'||e.target.hasAttribute?.('data-calc259')||e.target.hasAttribute?.('data-stats260')||e.target.id==='tiles261'||e.target.id==='centre262'||e.target.id==='panel264'||e.target.id==='pay265'||e.target.id==='pay267'?e.composedPath()[0]:e.target;if(target.closest?.('button,input,textarea,select,a,summary,[role=button],[role=spinbutton],[data-drag145],.drag40,.zone61,.dateRollColumn667,#calendarCard')){last=null;return}const p=e.changedTouches[0],now=Date.now();if(last&&now-last.t<300&&Math.hypot(p.clientX-last.x,p.clientY-last.y)<22){cancelGesture(e);last=null}else last={t:now,x:p.clientX,y:p.clientY}},{passive:false});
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
  rename('notices','Powiadomienia|Notifications|Сповіщення');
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
   link(button('Narzędzia i kafelki|Tools and tiles|Інструменти та плитки',()=>{prefs.close();Work30.tools251()},'tools251'),'Narzędzia i kafelki|Tools and tiles|Інструменти та плитки'),
   decorate(tiles,'grid','Dodawaj, ukrywaj i przesuwaj|Add, hide and move cards|Додавайте, приховуйте й переміщуйте'),
   decorate(payCard,'pay','Wybierz kwoty i statystyki|Choose amounts and stats|Виберіть суми й статистику'),
   decorate(layouts,'layers','Gotowe i własne układy|Presets and saved layouts|Готові й власні макети'),
   heading('Nawigacja|Navigation|Навігація'),
   decorate(link($('custom60'),'Dolny pasek i menu|Bottom bar & menu|Нижня панель і меню'),'bar','Do 4 ikon i wysuwana lista|Up to 4 icons and a drawer|До 4 значків і висувне меню'),setup);
  decorate(quick,'bolt','Do 3 przypiętych akcji|Up to 3 pinned actions|До 3 закріплених дій');
  // The full-screen editor and the legacy tabs are still available.
  const direct=$('personal');
  home.append(link(direct,'Edytuj bezpośrednio na ekranie|Edit on the home screen|Редагувати на головному екрані'));
  const studio=link($('studioBtn'),'Personalizacja|Personalization|Персоналізація');
  style.prepend(studio);
  style.prepend(track(link(button('Układ ekranu głównego|Home screen layout|Макет головного екрана',()=>Work30.choose248(),'homeLayout248'))));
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
  drawConfig();drawRecent();filter();
  // 0.6.261: one local illustration atlas, independent of the active palette.
  (()=>{
   const mount=E('div');mount.id='tiles261';prefs.append(mount);
   const sh=mount.attachShadow({mode:'open'}),css=E('style');css.textContent="*{box-sizing:border-box}\n:host{font:15px I,system-ui,sans-serif;letter-spacing:-.25px;text-align:left;color:#fff9fa;--ink:#fff9fa;--mute:#eee0ed;--edge:#ffffff47;--panel:color-mix(in srgb,var(--base261),#a77694 17%);--wash:transparent}\n:host(.day){--ink:#21112a;--mute:#492c50;--edge:#4e224332;--panel:color-mix(in srgb,var(--tone),white 84%);--wash:#fff8}\nbutton{color:inherit;font:inherit;letter-spacing:inherit;background:transparent;border:0;cursor:pointer;padding:0;text-align:left;touch-action:manipulation;transition:scale .16s}\nbutton:active{scale:.973}button:focus-visible{outline:3px solid var(--ink);outline-offset:-3px}\nsvg{width:24px;height:24px;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round}\n[hidden]{display:none!important}\n.frame{height:100%;position:relative;overflow:hidden;color:var(--ink);background:linear-gradient(180deg,var(--panel),var(--base261) 52%);isolation:isolate}\n.page{position:absolute;inset:0;overflow:auto;scrollbar-width:none;overscroll-behavior:contain;padding-bottom:calc(98px + env(safe-area-inset-bottom));background:inherit;touch-action:pan-y}\n.page::-webkit-scrollbar{display:none}\nheader{height:clamp(119px,17dvh,176px);box-sizing:content-box;padding-top:env(safe-area-inset-top);position:relative;isolation:isolate;overflow:hidden}\n.pic{position:absolute;inset:0;display:block;overflow:hidden;isolation:isolate;pointer-events:none;z-index:-1;background:var(--panel)}\n.art,.art:after,.pic:after,.pic:before{content:'';position:absolute;inset:0;display:block}\n.art{background-size:303% 405%;background-image:var(--tiles261);background-position:var(--x) var(--y);filter:hue-rotate(var(--turn)) saturate(var(--sat));transform:scale(1.02)}\n.art.job{background-image:var(--jobs261)}\n.art:after{background:var(--wash);mix-blend-mode:screen;opacity:.5}\n.pic:before{z-index:1;background:linear-gradient(0deg,var(--panel) 1%,color-mix(in srgb,var(--panel),transparent 14%) 23%,transparent 60%),linear-gradient(110deg,color-mix(in srgb,var(--panel),transparent 25%),transparent 44% )}\n.pic:after{background:var(--tone);opacity:var(--mix);mix-blend-mode:color}\nheader .art{left:17%;right:-6%;top:-32%;bottom:-45%;mask-image:linear-gradient(90deg,transparent,#000 38%)}\nheader .pic{background:linear-gradient(165deg,var(--base261),var(--tone))}\nheader .pic:before{background:linear-gradient(0deg,var(--panel),transparent 21%),linear-gradient(90deg,color-mix(in srgb,var(--base261),transparent 3%),transparent 87%)}\nheader .pic:after{opacity:.12}\n.top,.title,.line,.brand{display:flex;align-items:center;justify-content:space-between;gap:8px}\n.top{height:54px;padding:3px 11px 0 17px;font-size:19px;font-weight:750}\n.brand img{width:32px;height:32px;border-radius:10px}\n.round{background:#180e2273;color:white;border:1px solid #fff6;width:40px;height:40px;display:grid;place-items:center;border-radius:50%}\n.title{position:absolute;inset:auto 11px 21% 17px;font-size:clamp(24px,8vw,36px);font-weight:780;letter-spacing:-1px}\n.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;padding:0 12px 10px}\n.tile,.line,.panel{border:1px solid var(--edge);border-radius:18px;background:var(--panel);overflow:hidden}\n.tile{position:relative;isolation:isolate;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;min-height:clamp(108px,15dvh,165px);font-weight:740;font-size:clamp(14px,4.2vw,21px);line-height:1.15;overflow-wrap:anywhere;padding:10px 10px 13px;box-shadow:0 3px 8px #170e2714}\n.tile:nth-child(-n+2){min-height:clamp(128px,17dvh,185px)}\n.tile .art{bottom:9%}\n.tile svg{width:30px;height:30px;margin-bottom:auto;color:var(--icon);filter:drop-shadow(0 1px 3px #210c39aa)}\n:host(.day) .tile svg{color:color-mix(in srgb,var(--tone),#260538 65%);filter:drop-shadow(0 1px 2px #fff)}\n.tile small{font-weight:450;font-size:.95em;color:var(--mute);margin-top:4px;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n.detail header{height:clamp(187px,30dvh,330px)}\n.detail header .pic:before{background:linear-gradient(0deg,var(--base261),transparent 46%,transparent 63%,var(--base261))}\n.detail header .art{inset:-9% 0 -12%;mask-image:none}\n.detail .title{bottom:13px;font-size:clamp(21px,6.6vw,32px)}\n.content{padding:10px 14px;display:grid;gap:10px}\n.line{width:100%;min-height:54px;font-size:16px;justify-content:flex-start;gap:11px;padding:13px;font-weight:640;border-radius:14px;overflow-wrap:anywhere}\n.line svg{color:var(--pop)}\n.line span{margin-left:auto;font-size:14px;color:var(--mute);font-weight:450;text-align:right}\n.line:after{content:'\u203a';font:22px system-ui}\n.rate{display:grid;grid-template-columns:1fr auto;gap:6px;padding:16px;font-weight:650}\n.rate b{font-size:clamp(24px,8vw,36px);grid-row:2}.rate svg{grid-row:1/3;grid-column:2;align-self:center}\n.back{display:flex;align-items:center;font-size:17px;padding:10px 0}\nnav{position:absolute;bottom:max(9px,env(safe-area-inset-bottom));left:9px;right:9px;height:65px;display:flex;align-items:stretch;border-radius:40px;border:1px solid var(--edge);background:color-mix(in srgb,var(--panel),var(--ink) 8%);box-shadow:0 0 0 10px color-mix(in srgb,var(--base261),transparent 12%),0 0 24px #10071a77}\nnav button{flex:1;min-width:0;display:flex;align-items:center;justify-content:flex-end;padding-bottom:8px;gap:5px;font-size:clamp(8px,2.7vw,12px);text-align:center;overflow:hidden;font-weight:600}\nnav button.central{overflow:visible;color:var(--pop)}nav .central img{border-radius:50%;width:57px;height:57px;outline:3px solid var(--base261);box-shadow:0 0 20px #ff915889}\nnav svg{width:21px;height:21px}\n.scene{position:absolute;inset:0;z-index:2;pointer-events:none}\n[data-n=\"1\"] .scene{background:linear-gradient(115deg,transparent 39%,#fffc 49%,transparent 59%) 110% 0/300% 100%;mask-image:radial-gradient(ellipse at 75% 56%,black,transparent 23%);animation:glint 6s infinite}\n[data-n=\"2\"] .art{animation:drift 13s ease-in-out infinite alternate}\n[data-n=\"6\"] .scene{background:linear-gradient(90deg,transparent,#ffe9ab99);clip-path:polygon(0 14%,59% 24%,0 35%);animation:pulse 4s infinite alternate}\n[data-n=\"4\"] .scene,[data-n=\"7\"] .scene,[data-n=\"0\"] .scene,[data-n=\"3\"] .scene{background:radial-gradient(ellipse at 60% 41%,#ffd7728c,transparent 36%);mix-blend-mode:screen;animation:pulse 3s ease-in-out infinite alternate}\n@keyframes pulse{from{opacity:.1}to{opacity:.85}}@keyframes glint{0%,60%{background-position:110% 0}100%{background-position:-10% 0}}@keyframes drift{from{transform:scale(1.1) translateX(-3%)}to{transform:scale(1.1) translateX(3%)}}\n:host(.stop) *,.page[inert] *,.paused *{animation:none!important;transition:none!important}\n@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}}\n@media(max-width:355px){.grid{gap:7px;padding:0 8px 8px}.tile{padding:8px}.tile svg{width:25px;height:25px}.line{font-size:14px}}\n@media(max-height:490px){header,.detail header{height:145px}nav{height:50px}nav .central img{height:39px;width:39px}}\nnav button{flex-direction:column;white-space:nowrap;overflow-wrap:normal;gap:4px}nav button.central svg{width:58px;height:58px;flex-shrink:0;background:linear-gradient(#ffca77,#ec555b 60%,#521142);box-shadow:0 0 0 3px #2c122c,0 0 22px #ff744f94;border:1px solid #ffd397;border-radius:50%;padding:5px}\n.tile .art{bottom:17%}.tile .pic:before{background:linear-gradient(0deg,var(--panel) 17%,color-mix(in srgb,var(--panel),transparent 25%) 28%,transparent 57%),linear-gradient(110deg,color-mix(in srgb,var(--panel),transparent 25%),transparent 44% )}\n.tile:nth-child(-n+2) .art{bottom:23%}\n.tile:nth-child(-n+2) .pic:before{background:linear-gradient(0deg,var(--panel) 24%,color-mix(in srgb,var(--panel),transparent 15%) 32%,transparent 54%)}\n.tile strong{text-shadow:0 0 4px var(--panel);font-weight:690}\n.tile:nth-child(n+9){margin-top:0}\n.grid{padding-bottom:18px}\n.detail .line b{font-weight:650}\n.detail .content>div>.line{margin-bottom:8px}\n.tile .art{mask-image:linear-gradient(black 80%,transparent)}\n@media(max-height:490px){nav button.central svg{width:40px;height:40px}}\n:host{--panel:color-mix(in srgb,var(--base261),var(--tone) 12%)}\n:host(.day){--panel:color-mix(in srgb,var(--tone),white 84%)}\n.pic:after{background:linear-gradient(170deg,var(--tone),var(--accent261));mix-blend-mode:color}\nheader .pic:after{opacity:var(--mix)}\n.pic[data-n=\"1\"]:after,.pic[data-n=\"0\"]:after,.pic[data-n=\"4\"]:after{mask-image:radial-gradient(ellipse at 63% 40%,transparent 12%,#000 55%)}\nheader .pic:after{mask-image:radial-gradient(ellipse at 72% 29%,transparent 5%,black 34%)}\n.tile{min-height:clamp(110px,16.3dvh,172px)}\n.tile:nth-child(-n+2){min-height:clamp(128px,18dvh,189px)}\n.tile:nth-child(9),.tile:nth-child(10){margin-top:7px}\n.detail .content .grid .tile{min-height:125px}\n.page{scroll-padding-bottom:102px}\nnav button svg{max-width:95%}\n@media(min-height:770px) and (max-width:440px){.tile{font-size:clamp(15px,4.35vw,19px)}}\n";
   const node=(tag,cls,text)=>{const a=document.createElement(tag);if(cls)a.className=cls;if(text!=null)a.textContent=text;return a};
   const frame=node('div','frame'),gridPage=node('div','page'),grid=node('div','grid'),detail=node('div','page detail'),nav=node('nav');
   css.textContent+=UI274.shared;detail.hidden=true;frame.append(gridPage,detail,nav);sh.append(css,frame);
   const labels=['Moja praca|My work|Моя робота','Wynagrodzenie|Pay|Зарплата','Konto i chmura|Account and cloud|Обліковий запис і хмара','Wygląd|Appearance|Вигляд','Lumi|Lumi|Lumi','Język|Language|Мова','Powiadomienia|Notifications|Сповіщення','Prywatność|Privacy|Приватність','Kopie zapasowe|Backups|Резервні копії','Ekran główny|Home screen|Головний екран','System|System|Система','O Fajranto|About Fajranto|Про Fajranto'].map(t=>T(t));
   const settings=T('Ustawienia|Settings|Налаштування'),auto=T('Automatycznie|Automatic|Автоматично');
   const symbols=[
   'M12 3h7v17H5V3h7M9 3V1h6v2M5 10h14M10 10v2h4v-2',
   'M3 6a7 3 0 1 0 14 0a7 3 0 1 0-14 0M3 6v5c0 3 8 4 12 2M17 6v4M3 11v5q1 3 7 3M12 14a5 2 0 1 0 10 0a5 2 0 1 0-10 0M12 14v5c0 3 10 3 10 0v-5',
   'M6 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.5 4.5 0 0 1 0 9Z',
   'M3 4H21V20H3ZM3 16l6-6 4 4 3-3 5 5M16 8h.1',
   'M10 4Q10 13 2 13Q10 13 10 22Q10 13 18 13Q10 13 10 4ZM19 2v6m-3-3h6',
   'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M2 12h20M12 2c-6 4-6 16 0 20 6-4 6-16 0-20',
   'M5 11a7 7 0 1 1 14 0l2 7H3ZM10 21h4M12 4V2',
   'M12 2l9 4q0 12-9 16Q3 18 3 6ZM8 12l3 3 5-6',paths.layers,paths.grid,paths.bolt,'M2 12a10 10 0 1 0 20 0a10 10 0 1 0-20 0M12 11v6M12 7v.2',
   'M4 10a6 6 0 1 1 12 0a6 6 0 1 1-12 0M15 15l6 6','M6 6l12 12M6 18L18 6','M16 4l-8 8 8 8','M4 20l1-5L18 2l4 4L9 19ZM15 5l4 4','M2 21L11 3q7 1 10 9ZM9 7q6 1 9 7M10 12h.2M7 16h.2'];
   const icon=i=>{const s=document.createElementNS('http://www.w3.org/2000/svg','svg'),p=document.createElementNS(s.namespaceURI,'path');p.setAttribute('d',symbols[i]);s.append(p);s.setAttribute('viewBox','0 0 24 24');s.setAttribute('aria-hidden','true');return s};
   const btn=(title,fn,cls='')=>{let b=node('button',cls);b.type='button';b.setAttribute('aria-label',title);b.onclick=()=>{if(prefs.open&&!busy&&!document.body.classList.contains('guarded'))fn()};return b};
   const jobs=['Pizzeria|Pizzeria|Піцерія','Kierowca|Driver|Водій','Budowa|Construction|Будівництво','Magazyn|Warehouse|Склад','IT|IT|IT','Medycyna|Healthcare|Медицина','Handel|Retail|Торгівля','Biuro|Office|Офіс','Produkcja|Factory|Виробництво','Gastronomia|Food service|Гастрономія','Transport|Transport|Транспорт','Edukacja|Education|Освіта','Salon|Salon|Салон','Inna praca|Other work|Інша робота'].map(t=>T(t));
   const detect=name=>[/pizz|piccer|піц|stopiątka/,/kierow|dostaw|kurier|driver|taxi|uber|bolt|delivery|воді|кур.єр/,/budow|remont|construction|будів/,/magaz|warehouse|склад/,/\bit\b|program|software|tech|computer|програм/,/lekar|medy|klin|szpital|nurse|hospital|лікар/,/sklep|handel|retail|shop|market|магазин/,/biuro|office|księg|офіс/,/produkc|fabryk|factory|manufactur|завод/,/restaur|gastro|kuch|kawi|cafe|café|barista|bistro|bar\b|food|кафе|ресторан/,/truck|transport|logist|tir\b|трансп/,/szko|nauczyc|school|teach|школ/,/salon|beauty|fryz|barber|hair|салон/].findIndex(x=>x.test(name.toLowerCase()));
   const themeKey=()=>localName+accountSuffix()+':classic261';
   let neutral=false,category=-1,job=13,custom=-1,snapshot='',manualKey='',legacy=false,slide=null,selectedTile,drag,lastSource;
   function artwork(n){
    const pic=node('span','pic'),part=node('span','art'+(n>11?' job':''));
    pic.dataset.n=n;pic.setAttribute('aria-hidden','true');
    part.style.setProperty('--x',[0.35,50,99.65][n%3]+'%');part.style.setProperty('--y',[.25,33.42,66.58,99.75][Math.floor(n%12/3)]+'%');
    pic.append(part,node('span','scene'));return pic
   }
   function art(i){return i===0?(job===0?0:job===13?11:job+11):i===11?10:i}
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   function motion(){
    mount.classList.toggle('stop',reduced.matches||['0','eco'].includes(document.body.dataset.power41)||document.hidden||!!document.querySelector('body>dialog[open]:not(#prefs)'))
   }
   function palette261(){
    const body=document.body,light=document.querySelector('main')?.dataset.cards43==='light',own=!neutral&&body.dataset.localTheme150==='1',st=body.style;
    const [,accent,dark,sky,,land]=themes[neutral?0:theme]||themes[0];
    const tone=own?st.getPropertyValue('--localAccent150'):!neutral&&classic&&state.look.art!==18?state.look.color:accent;
    const under=own?st.getPropertyValue('--localBase150'):land||dark;
    const set=(k,v)=>mount.style.setProperty('--'+k,v);
    mount.classList.toggle('day',light);set('tone',tone||'#ffae72');set('base261',light?'color-mix(in srgb,var(--tone),white 91%)':own?'color-mix(in srgb,'+under+',#110b1b 65%)':!neutral&&classic&&state.look.art!==18?'color-mix(in srgb,var(--tone),#100819 86%)':'color-mix(in srgb,'+under+',#0c0611 54%)');
    set('pop',light?'color-mix(in srgb,var(--tone),#250720 65%)':'color-mix(in srgb,var(--tone),white 30%)');
    const customTone=own||!neutral&&classic&&state.look.art!==18,ref=customTone?tone:sky;
    let angle=0;
    if(/^#[a-f\d]{6}$/i.test(ref)){
      const [r,g,b]=ref.slice(1).match(/../g).map(x=>parseInt(x,16));
      angle=Math.atan2(Math.sqrt(3)*(g-b),2*r-g-b)*180/Math.PI
    }
    const original=neutral||!customTone&&theme===0;
    set('turn',(original?0:Math.min(10,Math.max(-10,angle*.1)))+'deg');set('accent261',accent);set('mix',original?.03:.72);set('sat',light?.8:original?.96:1.04);
    if(!original)set('tone',ref||accent);
    if(customTone)set('accent261',tone);
    motion()
   }
   const titleButton=(i,label,fn)=>{let b=btn(label,fn,'round');b.append(icon(i));return b};
   function legacyView(k){
    legacy=true;returnButton.hidden=!!k;prefs.classList.remove('pan261');prefs.scrollTop=0;
    if(k)enter(rowFor(k));else{search.focus();search.select()}
   }
   function dashboard(){returnButton.hidden=true;legacy=false;prefs.classList.add('pan261');prefs.scrollTop=0;refresh261();(selectedTile||grid.firstChild)?.focus({preventScroll:true})}
   function header(i){
    const head=node('header'),top=node('div','top'),titleBar=node('div','title',i<0?settings:labels[i]);
    if(i<0){
     const brand=node('div','brand','Fajranto'),logo=node('img');logo.src='fajranto-180.png';logo.alt='';brand.prepend(logo);top.append(brand);
     titleBar.append(titleButton(12,search.placeholder,()=>legacyView()))
    }else{
     const b=btn(settings,()=>closeDetail(),'back');b.append(icon(14),settings);top.append(b)
    }
    top.append(titleButton(13,T('Zamknij|Close|Закрити'),()=>prefs.close()));
    head.append(artwork(i<0?9:art(i)),top,titleBar);return head
   }
   function navigation(){
    nav.replaceChildren();
    for(const n of [...document.querySelectorAll('.tabs26>button:not([hidden])')].sort((a,b)=>a.style.order-b.style.order)){
     const center=n.id==='add',name=center?'Fajrant!':n.getAttribute('aria-label')||n.innerText.trim()||n.title;
     if(!name)continue;
     const b=btn(name,()=>{prefs.close();n.click()},center?'central':'');
     if(center){
      const logo=n.querySelector('.brand256 svg')?.cloneNode(true)||node('img');if(logo.tagName==='IMG'){logo.src='fajranto-180.png';logo.alt=''}b.append(logo);
      let from=null;b.style.touchAction='none';b.onpointerdown=e=>{from=e.clientY;b.setPointerCapture(e.pointerId)};
      b.onpointerup=e=>{if(from!=null&&from-e.clientY>32)b.click();from=null};b.onpointercancel=()=>{from=null}
     }
     else{let svg=n.querySelector('svg')?.cloneNode(true);if(svg)b.append(svg)}
     b.append(name);nav.append(b)
    }
   }
   function data(){
    const w=Work30.work(),t=Payroll.term(w,selected),fixed=state.look.driver15?.on&&Driver15.salary(state.look.driver15,selected),mode=fixed?'fixed':t?.mode||'hour';
    const rate=fixed||(t?.rate??state.rate);
    const value=masked?'•••':t?.expired167&&!fixed?T('Wygasła|Expired|Завершено'):mode==='piece'?T('Akord|Piecework|Відрядна'):fmt26(rate,0).replace(/[.,]00(?= )/,'')+(mode==='hour'?'/h':mode==='day'?T('/dzień|/day|/день'):'');
    return {w,t,fixed,mode,value}
   }
   const watch=new IntersectionObserver(es=>es.forEach(e=>e.target.classList.toggle('paused',!e.isIntersecting)),{root:gridPage});
   function refresh261(force=false){
    if(!prefs.open||legacy||!prefs.classList.contains('pan261'))return;
    try{neutral=localStorage.getItem(themeKey())==='1'}catch{neutral=false}
    palette261();
    const {w,t,fixed,mode,value}=data(),name=w.name,signature=JSON.stringify([accountSuffix(),masked,name,selected,t,mode,value,fixed,state.look.driver15?.on]);
    if(!force&&signature===snapshot&&lastSource===state)return;
    const changed=lastSource&&snapshot&&snapshot!==signature;
    snapshot=signature;lastSource=state;
    // Keep a per-workplace illustration choice on this device. No workplace name in the key.
    let hash=0;for(const c of name)hash=(Math.imul(hash,31)+c.codePointAt(0))>>>0;
    manualKey=localName+accountSuffix()+':art261:'+hash;custom=-1;
    try{let v=localStorage.getItem(manualKey);if(v!==null&&Number.isInteger(+v)&&+v>=0&&+v<jobs.length)custom=+v}catch{}
    const guess=detect(name);job=masked?13:custom>=0?custom:guess>=0?guess:state.look.driver15?.on?1:w.delivery50?.on?9:13;
    watch.disconnect();grid.replaceChildren();
    labels.forEach((s,i)=>{
     const sub=i===0?(masked?'•••':name):i===1?value:'',b=btn(s+(sub?' · '+sub:''),()=>openDetail(i),'tile');
     b.dataset.tile=i;b.style.setProperty('--icon',['#ffda78','#97f2da','#a7deff','#ecc4ff','#ffe278','#ffb8bf','#ffacb4','#abf2ff'][i%8]);
     b.append(artwork(art(i)),icon(i===0&&job===0?16:i),node('strong','',s));if(sub)b.append(node('small','',sub));grid.append(b);watch.observe(b)
    });
    navigation();
    if(category>=0){selectedTile=grid.children[category];if(changed||force)showCategory(category)}
   }
   const route=id=>{const dest=$(id);if(dest&&!dest.disabled)dest.click()};
   function showCategory(i){
    const {t,mode,value,fixed}=data(),list=node('div','content');
    detail.replaceChildren(header(i),list);
    const line=(s,fn,k=i,v='')=>{const b=btn(s+(v?' · '+v:''),fn,'line');b.append(icon(k),node('b','',s),node('span','',v));list.append(b);return b};
    const link=(id,k,txt)=>{const n=$(id);if(n&&!n.hidden)line(txt||n.querySelector('.copy197')?.firstChild?.textContent||n.textContent,()=>route(id),k)};
    const jump=k=>()=>legacyView(k);
    const direct=k=>()=>rowFor(k).click();
    if(i===0){
     line(T('Centrum pracy|Work center|Центр роботи'),()=>Work30.openCentre130(),0);link('profiles197',9);link('settingsEngine180',6);link('driverSetup',0);link('settingsFeatures180',9);
     if(!masked)line(T('Ilustracja pracy|Work illustration|Ілюстрація роботи'),picker,3,custom<0?auto:jobs[job]);
     
    }
    if(i===1){
     const caption=fixed?T('Pensja kierowcy|Driver salary|Оклад водія'):T('Stawki i umowy|Rates and contracts|Ставки й договори');
     const rate=btn(caption+' · '+value,()=>route(fixed?'driverSetup':'settingsRules180'),'rate panel');rate.append(caption,node('b','',value),icon(15));list.append(rate);
     if(fixed)link('settingsRules180',1);
     link('settingsPayCard180',1)
    }
    if(i===2){link('settingsAccount180',2,T('Zarządzaj kontem|Manage account|Керувати обліковим записом'));link('accountSync197',8);line(labels[8],direct('backup'),8)}
    if(i===3){for(const id of ['studioBtn','localThemeBtn150'])link(id,3);line(labels[9],()=>{category=9;selectedTile=grid.children[9];showCategory(9);detail.scrollTop=0;detail.querySelector('.back').focus({preventScroll:true})},9);line(T('Kolory ustawień|Settings colors|Кольори налаштувань'),()=>{try{localStorage.setItem(themeKey(),neutral?'0':'1')}catch{return alert(T('Nie udało się zapisać.|Could not save.|Не вдалося зберегти.'))}refresh261(true)},3,neutral?'Fajranto':auto);line(T('Blokada powiększania|Zoom lock|Блокування масштабу'),()=>{z.click();showCategory(3)},7,z.checked?'✓':'—')}
    if(i===4){line(T('Rozmowa|Chat|Розмова'),()=>Work30.lumi261('chat'));line(T('Pamięć i preferencje|Memory & preferences|Пам’ять і вподобання'),()=>Work30.lumi261('memory'));link('settingsSmart180',10)}
    if(i===5)for(const n of $('languages312').querySelectorAll('button'))line(n.textContent,()=>n.click(),5,n.getAttribute('aria-pressed')==='true'?'✓':'');
    if(i===6){line(title(notices),direct('notices'))}
    if(i===7)link('settingsPrivacy180',7);
    if(i===8)line(title(rowFor('backup')),direct('backup'));
    if(i===9){link('homeLayout248',9);link('tools251',0);link('settingsTiles197',9);link('settingsLayouts197',8);link('custom60',4);line(T('Skróty i edycja ekranu|Shortcuts & editing|Ярлики та редагування'),jump('home'))}
    if(i===10){for(const n of $('systemMenu612').querySelectorAll('button'))if(!n.hidden)line(n.querySelector('b,strong')?.textContent||n.textContent,()=>n.click(),10);line(title(rowFor('setup')),direct('setup'),9)}
    if(i===11){line(T('Wersja i aktualizacje|Version and updates|Версія та оновлення'),direct('about'),11,window.latest203.version);line(T('Wszystkie ustawienia|All settings|Усі налаштування'),()=>legacyView(),9)}
    function picker(){
     const p=node('div','grid');list.replaceChildren(p);
     [auto,...jobs].forEach((label,j)=>{const b=btn(label,()=>{try{if(j)localStorage.setItem(manualKey,j-1);else localStorage.removeItem(manualKey)}catch{return alert(T('Nie udało się zapisać.|Could not save.|Не вдалося зберегти.'))}refresh261(true);detail.scrollTop=0},'tile');
      b.append(artwork(!j?9:j===1?0:j===14?11:j+10),node('strong','',(j-1===custom?'✓ ':'')+label));p.append(b)});
     detail.scrollTop=0
    }
   }
   function transition(reverse=false,progress=0){
    if(slide){slide.onfinish=null;slide.cancel()}const a=selectedTile.getBoundingClientRect(),b=detail.getBoundingClientRect(),h=detail.querySelector('header').offsetHeight;
    const start='translate('+(a.left-b.left)+'px,'+(a.top-b.top)+'px) scale('+a.width/b.width+','+a.height/h+')';
    const frames=[{transform:start,clipPath:'inset(0 0 '+Math.max(0,b.height-h)+'px 0 round 20px)'},{transform:'none',clipPath:'inset(0px round 0px)'}];
    detail.style.transformOrigin='0 0';
    slide=detail.animate(reverse?frames.reverse():frames,{duration:!UI274.motion()||mount.classList.contains('stop')?0:340,easing:drag||progress?'linear':'cubic-bezier(.22,.75,.19,1)',fill:'both'});
    if(drag){slide.pause();return}
    if(progress)slide.currentTime=340*progress;
    const current=slide;slide.onfinish=()=>{if(slide!==current)return;current.cancel();slide=null;if(reverse)finishClose()};
   }
   function openDetail(i){
    if(category>=0)return;
    category=i;selectedTile=grid.children[i];showCategory(i);detail.hidden=false;detail.scrollTop=0;gridPage.inert=true;
    detail.querySelector('.back').focus({preventScroll:true});transition()
   }
   function finishClose(){detail.hidden=true;gridPage.inert=false;category=-1;detail.replaceChildren();selectedTile?.focus({preventScroll:true})}
   function closeDetail(){if(category<0||slide?.closing274)return;drag=null;detail.scrollTop=0;transition(true);slide.closing274=true}
   detail.onpointerdown=e=>{if(!e.isPrimary||e.clientX-detail.getBoundingClientRect().left>52||!UI274.motion()||mount.classList.contains('stop')||slide)return;drag={x:e.clientX,y:e.clientY,id:e.pointerId,v:0,stamp:performance.now()}};
   detail.onpointermove=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const dx=e.clientX-drag.x,dy=e.clientY-drag.y;
    if(!slide){if(Math.abs(dy)>10||dx< -5){drag=null;return}if(dx<7)return;detail.setPointerCapture(e.pointerId);detail.scrollTop=0;transition(true)}
    drag.v=Math.min(.999,Math.max(0,dx/detail.clientWidth));slide.currentTime=340*drag.v
   };
   detail.onpointerup=detail.onpointercancel=e=>{
    if(!drag||drag.id!==e.pointerId)return;
    const d=drag;drag=null;if(!slide)return;
    const close=e.type==='pointerup'&&(d.v>.34||d.v>.13&&performance.now()-d.stamp<250);if(close){const current=slide;current.closing274=true;current.onfinish=()=>{if(slide!==current)return;current.cancel();slide=null;finishClose()};current.play()}else transition(false,1-d.v)
   };
   gridPage.append(header(-1),grid);gridPage.style.scrollPaddingBottom='100px';detail.style.scrollPaddingBottom='100px';
   const monitor=new MutationObserver(()=>{if(!prefs.open)return;refresh261()});
   function begin(){
    if(!prefs.open||window.Hub60?.safe)return;
    legacy=false;category=-1;detail.hidden=true;gridPage.inert=false;selectedTile=null;prefs.classList.add('pan261');
    refresh261(true);gridPage.scrollTop=0;prefs.scrollTop=0;gridPage.querySelector('.round').focus({preventScroll:true});
    monitor.observe(document.body,{attributes:true,attributeFilter:['data-power41','data-local-theme150','data-fx','data-art']});
    monitor.observe(document.querySelector('main'),{attributes:true,attributeFilter:['data-cards43']});
    for(const d of document.querySelectorAll('body>dialog:not(#prefs)'))monitor.observe(d,{attributes:true,attributeFilter:['open']})
   }
   $('options').addEventListener('click',begin);
   const prior=refreshSettings180;refreshSettings180=()=>{prior();refresh261()};
   // Native dialog cancel may be non-cancelable after repeated Escape presses.
   prefs.addEventListener('keydown',e=>{
    if(e.key!=='Escape'||e.isComposing||e.defaultPrevented||!prefs.open)return;
    if(legacy&&search.value)return;
    if(!legacy&&category<0)return;
    e.preventDefault();e.stopPropagation();
    if(e.repeat)return;
    if(legacy){if(active)leave();dashboard()}else closeDetail()
   },true);
   prefs.addEventListener('cancel',e=>{
    if(legacy&&active){e.preventDefault();e.stopImmediatePropagation();leave();dashboard();return}
    if(legacy&&search.value)return;
    if(legacy||category>=0){e.preventDefault();e.stopImmediatePropagation();if(legacy)dashboard();else closeDetail()}
   },true);
   const returnButton=button('‹ Ustawienia|‹ Settings|‹ Налаштування',()=>{search.value='';filter();dashboard()},'return261');
   returnButton.hidden=true;controls.prepend(returnButton);
   back.addEventListener('click',()=>{if(legacy)dashboard()});
   prefs.addEventListener('close',()=>{
    if(prefs.open)return;watch.disconnect();monitor.disconnect();returnButton.hidden=true;slide?.cancel();slide=null;drag=null;
    prefs.classList.remove('pan261');detail.hidden=true;gridPage.inert=false;grid.replaceChildren();detail.replaceChildren();nav.replaceChildren();category=-1;selectedTile=lastSource=null;snapshot=manualKey='';legacy=false
   });
   reduced.addEventListener('change',motion);document.addEventListener('visibilitychange',motion);
  })();

 }
 window.addEventListener('DOMContentLoaded',()=>{mountSettings();refresh()});
 return {menu256(keys){
  const v=read();
  if(!v.show||!v.auto&&JSON.stringify(v.pins)===JSON.stringify(defaults))return keys;
  return [...new Set([...choose(v,keys),...keys])]
 },refresh,noteAction,choose,normalize,lockedZoom,orderActions,matches165,actionMatch165};
})();
