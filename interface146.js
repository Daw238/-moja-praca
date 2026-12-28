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
  settingsMemory180:'pamięć cache pamięć podręczna grafiki miejsce|storage cache artwork space|пам’ять кеш зображення місце',
  settingsDiag180:'diagnostyka problemy wydajność błędy test|diagnostics issues errors test|діагностика проблеми помилки тест',
  setupBtn20:'kreator konfiguracja pierwsze uruchomienie|setup wizard onboarding configuration|майстер налаштування перший запуск',
  settingsPayCard180:'karta wynagrodzenia kafelek wygląd metryki zarobki|pay card earnings tile appearance metrics|картка зарплати вигляд показники заробіток',
  settingsAbout180:'aktualizacje wersja changelog nowości sprawdź aktualizację|updates version changelog what is new check update|оновлення версія журнал змін новини перевірити оновлення',
  settingsNotices180:'powiadomienia push alarm przypomnienia widget|notifications push alerts reminders widget|сповіщення push нагадування віджет'
 };
 function settingsText165(n){
  const words=[n.textContent,n.getAttribute('aria-label'),n.getAttribute('title')];
  for(const x of [n,...n.querySelectorAll('[id]')])if(settingWords165[x.id])words.push(T(settingWords165[x.id]));
  return words
 }
 // View filters never hide an actual available route from search or All.
 const settingsGroups180={
  basic:['work','style','home','notices','backup','user','setup','lang'],
  advanced:['work','style','home','backup','user','system','about']
 };
 function groupVisible180(view,k,query){return !!query||view==='all'||(settingsGroups180[view]||[]).includes(k)}
 function recommended180(ctx,privateView=false){
  if(privateView||!ctx)return ['rules','payPlan'];
  const driver=ctx.driver?['driver']:[];
  if(!ctx.active)return [...driver,'rules','payPlan'];
  const first=(ctx.tools||[]).find(k=>['payPlan','payRules'].includes(k))||'payPlan';
  return [...new Set([...driver,...(first==='payRules'||['fixed','day'].includes(ctx.mode)?[first,'rules']:['rules',first])])].slice(0,3)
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
  const rows=Array.from(menu.children);const id=n=>n.querySelector('.badge614')?.dataset.icon;const title=n=>n.querySelector('.label614 strong')?.textContent||'';
  let view180='basic',context180='';
  const tabs180=E('div','settingsTabs180');tabs180.setAttribute('role','group');tabs180.setAttribute('aria-label',T('Zakres ustawień|Settings view|Розділ налаштувань'));
  for(const [k,label] of [['basic','Podstawowe|Essentials|Основні'],['all','Wszystkie|All|Усі'],['advanced','Zaawansowane|Advanced|Розширені']]){
   const b=button(label,()=>{view180=k;filter()});b.dataset.view180=k;tabs180.append(b)
  }
  controls.insertBefore(tabs180,recent);
  const workBox=rows.find(r=>id(r)==='work')?.querySelector('.content613');
  const userBox=rows.find(r=>id(r)==='user')?.querySelector('.content613');
  const about=rows.find(r=>id(r)==='about'),notices=rows.find(r=>id(r)==='notices');
  if(about)about.id='settingsAbout180';if(notices)notices.id='settingsNotices180';
  if(userBox){userBox.children[0].id='settingsAccount180';userBox.children[1].id='settingsPrivacy180'}
  const systemIds={diagnostics:'settingsDiag180',performance:'settingsPerf180',sync:'settingsSync180',memory:'settingsMemory180'};
  for(const n of menu.querySelectorAll('#systemMenu612 button[data-kind]'))n.id=systemIds[n.dataset.kind]||n.id;
  const recommended=E('div','settingsCluster180'),recTitle=E('p','settingsTitle180'),recRoutes=E('div','settingsRoutes180');
  recommended.dataset.settingsContainer180='true';recRoutes.dataset.settingsContainer180='true';recommended.append(recTitle,recRoutes);
  const more=E('details','settingsMore180');more.append(E('summary','',T('Pozostałe ustawienia pracy|More work settings|Інші налаштування роботи')));
  const moreRoutes=E('div','settingsRoutes180');more.append(moreRoutes);
  const routes180=new Map();
  for(const [k,id,label] of [['rules','settingsRules180','Stawki i umowa|Rates and contract|Ставки й договір'],['payPlan','settingsPayPlan180','Harmonogram wypłat|Payment schedule|Графік виплат'],['payRules','settingsPayRules180','Reguły wynagrodzenia|Pay rules|Правила оплати'],['engine','settingsEngine180','Czas pracy i urlopy|Working time & leave|Робочий час і відпустки'],['features','settingsFeatures180','Widoczne funkcje|Visible features|Видимі функції'],['smart','settingsSmart180','Fajranto Smart · automatyzacje|Fajranto Smart · automations|Fajranto Smart · автоматизація']]){
   if(k==='engine'&&typeof WorkEngine123==='undefined')continue;
   routes180.set(k,button(label,()=>Work30.openSettings180(k),id))
  }
  const driver=$('driverSetup');if(driver)routes180.set('driver',driver);
  if(workBox){workBox.prepend(recommended);workBox.append(more)}
  function refreshContext180(){
   if(!workBox)return false;
   const ctx=masked?null:Work30.featureContext178(),keys=recommended180(ctx,masked).filter(k=>routes180.has(k)),sig=String(!!masked)+'|'+String(!!ctx?.active)+'|'+keys.join(',');
   if(sig===context180)return false;context180=sig;
   recTitle.textContent=ctx?.active&&!masked?T('Polecane dla tej pracy|Recommended for this work|Рекомендовано для цієї роботи'):T('Najważniejsze opcje|Essential options|Основні параметри');
   for(const k of keys)recRoutes.append(routes180.get(k));
   for(const [k,n] of routes180)if(!keys.includes(k))moreRoutes.append(n);
   return true
  }
  refreshContext180();

  const home=rows.find(r=>id(r)==='home')?.querySelector('.content613');const style=rows.find(r=>id(r)==='style')?.querySelector('.content613');
  home?.append(button('Wygląd karty wynagrodzenia|Pay card appearance|Вигляд картки зарплати',()=>Desk40.edit('pay'),'settingsPayCard180'));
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
   search.value=search.value.slice(0,120);const q=normalize(search.value);clear.hidden=!q;recent.hidden=!!q||recent.children.length<2;tabs180.hidden=!!q;
   for(const b of tabs180.children)b.setAttribute('aria-pressed',String(b.dataset.view180===view180));
   for(const n of menu.querySelectorAll('.searchHidden165'))n.classList.remove('searchHidden165');
   if(opened)for(const [n,was] of opened)if(n.isConnected)n.open=was;
   if(q&&!opened)opened=new Map([...menu.querySelectorAll('details')].map(n=>[n,n.open]));
   let count=0;
   function expose(n,all=false){
    if(n.hidden)return false;
    const details=n.tagName==='DETAILS',heading=details?n.querySelector(':scope > summary'):null;
    // Search only actual controls inside groups, even when they are visually collapsed.
    const cluster=n.dataset.settingsContainer180==='true'||n.id==='systemMenu612';
    const own=all||(!cluster&&matches165(q,...settingsText165(heading||n)));
    if(!details&&!cluster)return own;
    const container=cluster?n:n.querySelector(':scope > .content613,:scope > .interfaceFields146,:scope > .settingsRoutes180');
    if(!container)return own;
    let found=false;
    for(const child of container.children){
     if(child===recTitle||child.tagName==='H3'){child.classList.toggle('searchHidden165',true);continue}
     const visible=expose(child,own);child.classList.toggle('searchHidden165',!visible);found=found||visible
    }
    if(details&&(own||found)){if(!opened.has(n))opened.set(n,n.open);n.open=true;return true}
    return own||found
   }
   for(const row of rows){const visible=q?expose(row):groupVisible180(view180,id(row),q);row.classList.toggle('searchHidden165',!visible);if(visible)count++}
   if(!q)opened=null;empty.hidden=!!count
  }
  search.addEventListener('keydown',e=>{if(e.key==='Escape'&&search.value&&!e.isComposing){e.preventDefault();e.stopPropagation();search.value='';filter();search.focus()}});

  function drawRecent(){recent.replaceChildren();const v=read();if(!v.recent.length){recent.hidden=true;return}recent.append(E('span','recentLabel146',T('Ostatnie|Recent|Останні')));for(const k of v.recent){const r=rows.find(n=>id(n)===k);if(!r)continue;const b=button('',()=>{if(!groupVisible180(view180,k,'')){view180='all';filter()}if(r.tagName==='DETAILS'){r.open=true;r.scrollIntoView({block:'nearest'})}else r.click()});b.textContent=title(r);recent.append(b)}recent.hidden=!!search.value||recent.children.length<2}
  menu.addEventListener('click',e=>{if(e.target.closest('input,select,textarea,.interfaceConfig146'))return;const r=rows.find(n=>n.contains(e.target));if(!r)return;const k=id(r);if(!groups.includes(k))return;const v=read();v.recent=[k,...v.recent.filter(x=>x!==k)].slice(0,3);write(v);drawRecent()});
  search.oninput=filter;
  // Enter opens a single unambiguous actionable search result, never a toggle or destructive operation.
  search.addEventListener('keydown',e=>{if(e.key!=='Enter'||e.isComposing||!normalize(search.value))return;const buttons=[...menu.querySelectorAll('button')].filter(n=>!n.disabled&&!n.closest('[hidden],.searchHidden165')&&n.getClientRects().length&&n.id!=='quickClear146'&&!n.closest('.interfaceConfig146'));const inputs=[...menu.querySelectorAll('input,select')].filter(n=>!n.disabled&&!n.closest('[hidden],.searchHidden165')&&n.getClientRects().length);if(buttons.length===1&&!inputs.length){e.preventDefault();buttons[0].click()}});
  prefs.addEventListener('close',()=>{search.value='';filter()});
  $('options').addEventListener('click',()=>{refreshContext180();drawConfig();drawRecent();z.checked=zoomEnabled();filter()});
  refreshSettings180=()=>{if(refreshContext180())filter()};
  drawConfig();drawRecent();filter()
 }
 window.addEventListener('DOMContentLoaded',()=>{mountSettings();refresh()});
 return {refresh,noteAction,choose,normalize,lockedZoom,orderActions,matches165,actionMatch165};
})();
