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
  quickShow146:'przypnij skróty menu|pin menu shortcuts|закріпити ярлики меню'
 };
 function settingsText165(n){
  const words=[n.textContent,n.getAttribute('aria-label'),n.getAttribute('title')];
  for(const x of [n,...n.querySelectorAll('[id]')])if(settingWords165[x.id])words.push(T(settingWords165[x.id]));
  return words
 }
 function read(){let v;try{v=JSON.parse(localStorage.getItem(key())||'null')}catch{};return {show:v?.show!==false,auto:v?.auto===true,pins:Array.isArray(v?.pins)?[...new Set(v.pins.filter(k=>validKeys.includes(k)))].slice(0,3):[...defaults],uses:Object.fromEntries(Object.entries(v?.uses||{}).filter(([k,n])=>validKeys.includes(k)&&Number.isInteger(n)&&n>0&&n<=10000)),recent:Array.isArray(v?.recent)?[...new Set(v.recent.filter(k=>groups.includes(k)))].slice(0,3):[]}}
 function write(v){try{localStorage.setItem(key(),JSON.stringify(v));return true}catch{return false}}
 function choose(v,available){const pins=v.auto?[...available].sort((a,b)=>(v.uses[b]||0)-(v.uses[a]||0)||(v.pins.includes(a)?v.pins.indexOf(a):100)-(v.pins.includes(b)?v.pins.indexOf(b):100)):v.pins;return pins.filter(k=>available.includes(k)).slice(0,3)}
 // The home screen has no duplicate shortcut bar. Pins prioritize the existing action menu.
 const button=(label,fn,id)=>{const b=B(T(label),fn,id);b.type='button';return b};
 const entry=$('layoutEdit626');$('next').after(entry);entry.setAttribute('aria-label',T('Edytuj ekran główny|Edit home screen|Редагувати головний екран'));entry.title=entry.getAttribute('aria-label');
 function prioritize(v,entries,recommend){if(!v.show)return entries;const keys=entries.map(e=>e.k),pins=choose(v,keys),suggested=v.auto&&typeof recommend==="function"?recommend():null;if(suggested&&keys.includes(suggested)){pins.splice(0,pins.length,...[suggested,...pins.filter(k=>k!==suggested)].slice(0,3))}return [...pins.map(k=>entries.find(e=>e.k===k)),...entries.filter(e=>!pins.includes(e.k))]}
 function orderActions(entries,recommend){return prioritize(read(),entries,recommend)}
 // Kept for the existing render hook: the menu reads current account preferences on opening.
 function refresh(){}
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
  const rows=Array.from(menu.children);const id=n=>n.querySelector('.badge614')?.dataset.icon;const title=n=>n.querySelector('.label614 strong')?.textContent||'';
  const home=rows.find(r=>id(r)==='home')?.querySelector('.content613');const style=rows.find(r=>id(r)==='style')?.querySelector('.content613');
  const setup=E('details','interfaceConfig146');setup.id='interfaceConfig146';setup.append(E('summary','',T('Szybkie akcje i obsługa|Quick actions & controls|Швидкі дії та керування')));
  const config=E('div','interfaceFields146');setup.append(config);home?.append(setup);
  const zoom=E('label','interfaceCheck146',T('Blokuj przybliżanie na telefonie|Prevent zoom on phones|Блокувати масштабування на телефоні'));const z=E('input');z.type='checkbox';z.id='zoomLock146';z.checked=zoomEnabled();z.onchange=()=>{if(!zoomPref(z.checked))z.checked=zoomEnabled()};zoom.append(z);style?.append(zoom,E('p','interfaceHint146',T('Gesty i PC bez zmian. Możesz wyłączyć blokadę dla dostępności.|Gestures and PC unchanged. Disable the lock for accessibility.|Жести та ПК без змін. Вимкніть блокування для доступності.')));
  function update(fn){const v=read();fn(v);if(!write(v))alert(T('Nie można zapisać ustawienia na urządzeniu.|Could not save setting on this device.|Не вдалося зберегти налаштування на пристрої.'));drawConfig();drawRecent();if(search.value)filter()}
  function drawConfig(){config.replaceChildren();const v=read();
   const check=(s,id,checked,fn)=>{const l=E('label','interfaceCheck146',T(s)),x=E('input');x.type='checkbox';x.id=id;x.checked=checked;x.onchange=()=>update(w=>fn(w,x.checked));l.append(x);config.append(l)};
   check('Przypnij skróty na początku menu Fajrant!|Pin shortcuts at the top of the Fajranto menu|Закріпити ярлики вгорі меню Fajranto','quickShow146',v.show,(w,x)=>w.show=x);
   check('Dopasuj skróty według użycia i spraw Smart (na urządzeniu)|Adapt shortcuts by usage and Smart items (on device)|Добирати ярлики за використанням і справами Smart (на пристрої)','quickAuto146',v.auto,(w,x)=>w.auto=x);
   for(let i=0;i<3;i++){const l=E('label','interfaceField146',T('Skrót|Shortcut|Ярлик')+' '+(i+1)),sel=E('select');sel.id='quickPin146_'+i;sel.disabled=v.auto;sel.append(new Option(T('Brak|None|Немає'),''));for(const k of validKeys){const op=new Option(Work30.name(k),k);op.disabled=v.pins.includes(k)&&v.pins[i]!==k;sel.append(op)}sel.value=v.pins[i]||'';sel.onchange=()=>update(w=>{const p=[...w.pins];if(sel.value)p[i]=sel.value;else p.splice(i,1);w.pins=[...new Set(p.filter(Boolean))].slice(0,3)});l.append(sel);config.append(l)}
   config.append(button('Wyczyść historię użycia i ostatnie ustawienia|Clear usage and recent settings|Очистити історію та останні налаштування',()=>update(w=>{w.uses={};w.recent=[]}),'quickClear146'));
  }
  let opened=null;
  // Filter the original controls, not cloned buttons. Search visibility is separate
  // from application hidden/disabled state so clearing never changes preferences.
  function filter(){
   search.value=search.value.slice(0,120);const q=normalize(search.value);clear.hidden=!q;recent.hidden=!!q||recent.children.length<2;
   for(const n of menu.querySelectorAll('.searchHidden165'))n.classList.remove('searchHidden165');
   if(opened)for(const [n,was] of opened)if(n.isConnected)n.open=was;
   if(q&&!opened)opened=new Map([...menu.querySelectorAll('details')].map(n=>[n,n.open]));
   let count=0;
   function expose(n,all=false){
    if(n.hidden)return false;
    const details=n.tagName==='DETAILS',heading=details?n.querySelector(':scope > summary'):null;
    const own=all||matches165(q,...settingsText165(heading||n));
    if(!details)return own;
    const container=n.querySelector(':scope > .content613,:scope > .interfaceFields146');
    if(!container)return own;
    let found=false;
    for(const child of container.children){
     const visible=expose(child,own);child.classList.toggle('searchHidden165',!visible);found=found||visible
    }
    if(own||found){if(!opened.has(n))opened.set(n,n.open);n.open=true;return true}return false
   }
   for(const row of rows){const visible=!q||expose(row);row.classList.toggle('searchHidden165',!visible);if(visible)count++}
   if(!q)opened=null;empty.hidden=!!count
  }
  search.addEventListener('keydown',e=>{if(e.key==='Escape'&&search.value&&!e.isComposing){e.preventDefault();e.stopPropagation();search.value='';filter();search.focus()}});

  function drawRecent(){recent.replaceChildren();const v=read();if(!v.recent.length){recent.hidden=true;return}recent.append(E('span','recentLabel146',T('Ostatnie|Recent|Останні')));for(const k of v.recent){const r=rows.find(n=>id(n)===k);if(!r)continue;const b=button('',()=>{if(r.tagName==='DETAILS'){r.open=true;r.scrollIntoView({block:'nearest'})}else r.click()});b.textContent=title(r);recent.append(b)}recent.hidden=!!search.value||recent.children.length<2}
  menu.addEventListener('click',e=>{if(e.target.closest('input,select,textarea,.interfaceConfig146'))return;const r=rows.find(n=>n.contains(e.target));if(!r)return;const k=id(r);if(!groups.includes(k))return;const v=read();v.recent=[k,...v.recent.filter(x=>x!==k)].slice(0,3);write(v);drawRecent()});
  search.oninput=filter;prefs.addEventListener('close',()=>{search.value='';filter()});$('options').addEventListener('click',()=>{drawConfig();drawRecent();z.checked=zoomEnabled()});
  drawConfig();drawRecent()
 }
 window.addEventListener('DOMContentLoaded',()=>{mountSettings();refresh()});
 return {refresh,noteAction,choose,normalize,lockedZoom,orderActions,matches165,actionMatch165};
})();
