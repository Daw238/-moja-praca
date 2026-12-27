/* Smart Interface: optional local shortcuts, search over existing settings, mobile zoom protection. */
'use strict';
window.Interface146=(()=>{
 const T=tr21,E=make21,B=button33,root=$('calendar26'),prefs=$('prefs');
 const validKeys=['shift','absence','plan','driver','bonus','paid','advance','minus','piece','sales','correct','report','history','tax','pdf','config'];
 const defaults=['shift','absence','plan'];
 const titles={shift:'Godziny|Hours|Години',absence:'Urlop / L4|Leave|Відсутн.',plan:'Grafik|Schedule|Графік',driver:'Kierowca|Driver|Водій',bonus:'Dodatek|Bonus|Доплата',paid:'Wypłata|Pay|Виплата',advance:'Zaliczka|Advance|Аванс',minus:'Potrąc.|Deduct.|Утрим.',piece:'Zlecenia|Jobs|Замовл.',sales:'Prowizja|Comm.|Комісія',correct:'Korekta|Adjust.|Корекція',report:'Rozliczenie|Statement|Розрах.',history:'Historia|History|Історія',tax:'Netto/brutto|Net/gross|Нетто/брутто',pdf:'PDF|PDF|PDF',config:'Moja praca|My work|Моя робота'};
 const groups=['work','style','home','notices','backup','user','system','setup','lang','about'];
 const phone=matchMedia('(pointer: coarse)');
 const key=()=>localName+accountSuffix()+':interface146';
 const zoomKey=localName+':zoom146';
 const normalize=s=>String(s??'').toLocaleLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/ł/g,'l').trim();
 function read(){let v;try{v=JSON.parse(localStorage.getItem(key())||'null')}catch{};return {show:v?.show!==false,auto:v?.auto===true,pins:Array.isArray(v?.pins)?[...new Set(v.pins.filter(k=>validKeys.includes(k)))].slice(0,3):[...defaults],uses:Object.fromEntries(Object.entries(v?.uses||{}).filter(([k,n])=>validKeys.includes(k)&&Number.isInteger(n)&&n>0&&n<=10000)),recent:Array.isArray(v?.recent)?[...new Set(v.recent.filter(k=>groups.includes(k)))].slice(0,3):[]}}
 function write(v){try{localStorage.setItem(key(),JSON.stringify(v));return true}catch{return false}}
 function choose(v,available){const pins=v.auto?[...available].sort((a,b)=>(v.uses[b]||0)-(v.uses[a]||0)||(v.pins.includes(a)?v.pins.indexOf(a):100)-(v.pins.includes(b)?v.pins.indexOf(b):100)):v.pins;return pins.filter(k=>available.includes(k)).slice(0,3)}
 const canUse=()=>!busy&&!exiting&&!document.body.classList.contains('guarded')&&!window.Direct145?.active()&&!document.querySelector('dialog[open]');
 const button=(label,fn,id)=>{const b=B(T(label),fn,id);b.type='button';return b};
 const row=E('section','quickHome146'),bar=E('div','quickHomeRow146');row.id='quickHome146';row.hidden=true;row.setAttribute('aria-label',T('Szybkie akcje|Quick actions|Швидкі дії'));row.append(bar);$('layoutEdit626').before(row);$('next').after($('layoutEdit626'));$('layoutEdit626').setAttribute('aria-label',T('Edytuj ekran główny|Edit home screen|Редагувати головний екран'));$('layoutEdit626').title=$('layoutEdit626').getAttribute('aria-label');
 let signature='';
 function refresh(){const v=read(),available=masked?['shift']:Work30.quickKeys146();const pins=choose(v,available),sig=JSON.stringify([pins,v.show,masked,Hub60.safe,document.body.classList.contains('guarded')]);
  row.hidden=!v.show||Hub60.safe||document.body.classList.contains('guarded');if(signature===sig){row.hidden=row.hidden||!bar.children.length;return}signature=sig;bar.replaceChildren();
  for(const k of pins){const b=button('',()=>{if(canUse())Work30.quickOpen146(k)});b.textContent=T(titles[k]);b.title=Work30.name(k);b.setAttribute('aria-label',b.title);b.dataset.quick146=k;bar.append(b)}
  if(!masked){const more=button('Więcej ›|More ›|Більше ›',()=>{if(canUse())$('add').click()});more.id='quickMore146';bar.append(more)}
  row.hidden=row.hidden||!bar.children.length
 }
 function noteAction(k){if(!validKeys.includes(k))return;const v=read();if(!v.auto)return;v.uses[k]=Math.min(10000,(v.uses[k]||0)+1);write(v);refresh()}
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
  function update(fn){const v=read();fn(v);if(!write(v))alert(T('Nie można zapisać ustawienia na urządzeniu.|Could not save setting on this device.|Не вдалося зберегти налаштування на пристрої.'));signature='';refresh();drawConfig();drawRecent()}
  function drawConfig(){config.replaceChildren();const v=read();
   const check=(s,id,checked,fn)=>{const l=E('label','interfaceCheck146',T(s)),x=E('input');x.type='checkbox';x.id=id;x.checked=checked;x.onchange=()=>update(w=>fn(w,x.checked));l.append(x);config.append(l)};
   check('Pokaż szybkie akcje na głównej|Show quick actions on home|Швидкі дії на головній','quickShow146',v.show,(w,x)=>w.show=x);
   check('Dopasuj skróty według użycia (na urządzeniu)|Adapt shortcuts by usage (on device)|Добирати ярлики за використанням (на пристрої)','quickAuto146',v.auto,(w,x)=>w.auto=x);
   for(let i=0;i<3;i++){const l=E('label','interfaceField146',T('Skrót|Shortcut|Ярлик')+' '+(i+1)),sel=E('select');sel.id='quickPin146_'+i;sel.disabled=v.auto;sel.append(new Option(T('Brak|None|Немає'),''));for(const k of validKeys){const op=new Option(Work30.name(k),k);op.disabled=v.pins.includes(k)&&v.pins[i]!==k;sel.append(op)}sel.value=v.pins[i]||'';sel.onchange=()=>update(w=>{const p=[...w.pins];if(sel.value)p[i]=sel.value;else p.splice(i,1);w.pins=[...new Set(p.filter(Boolean))].slice(0,3)});l.append(sel);config.append(l)}
   config.append(button('Wyczyść historię użycia i ostatnie ustawienia|Clear usage and recent settings|Очистити історію та останні налаштування',()=>update(w=>{w.uses={};w.recent=[]}),'quickClear146'));
  }
  let opened=null;
  function filter(){const q=normalize(search.value);search.value=search.value.slice(0,120);clear.hidden=!q;recent.hidden=!!q||!recent.children.length;if(q&&!opened)opened=new Map(rows.filter(r=>r.tagName==='DETAILS').map(r=>[r,r.open]));let count=0;for(const r of rows){const match=!q||q.split(/\s+/).every(w=>normalize(r.textContent).includes(w));r.hidden=!match;if(match){count++;if(q&&r.tagName==='DETAILS')r.open=true}}if(!q&&opened){for(const [r,was] of opened)r.open=was;opened=null}empty.hidden=!!count}
  function drawRecent(){recent.replaceChildren();const v=read();if(!v.recent.length){recent.hidden=true;return}recent.append(E('span','recentLabel146',T('Ostatnie|Recent|Останні')));for(const k of v.recent){const r=rows.find(n=>id(n)===k);if(!r)continue;const b=button('',()=>{if(r.tagName==='DETAILS'){r.open=true;r.scrollIntoView({block:'nearest'})}else r.click()});b.textContent=title(r);recent.append(b)}recent.hidden=!!search.value||recent.children.length<2}
  menu.addEventListener('click',e=>{if(e.target.closest('input,select,textarea,.interfaceConfig146'))return;const r=rows.find(n=>n.contains(e.target));if(!r)return;const k=id(r);if(!groups.includes(k))return;const v=read();v.recent=[k,...v.recent.filter(x=>x!==k)].slice(0,3);write(v);drawRecent()});
  search.oninput=filter;prefs.addEventListener('close',()=>{search.value='';filter()});$('options').addEventListener('click',()=>{drawConfig();drawRecent();z.checked=zoomEnabled()});
  drawConfig();drawRecent()
 }
 window.addEventListener('DOMContentLoaded',()=>{mountSettings();refresh()});
 return {refresh,noteAction,choose,normalize,lockedZoom};
})();
