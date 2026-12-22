'use strict';
window.System612=(()=>{
 const T=tr21,E=make21,B=(s,fn)=>{const b=E('button','',s);b.type='button';b.onclick=fn;return b};
 const icons={diagnostics:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',performance:'<path d="M4 17a8 8 0 1 1 16 0M12 12l4-4M7 17h10"/>',sync:'<path d="M7 17H6a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9h-1M9 15l3 3 4-5"/>',memory:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 13h18m-14 3h1m3 0h1"/>'};
 function icon(k){const n=E('span','systemIcon612');n.dataset.kind=k;n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';return n}
 const titles={diagnostics:T('Centrum diagnostyczne|Diagnostics|Центр діагностики'),performance:T('Centrum wydajności|Performance Center|Центр продуктивності'),sync:T('Centrum synchronizacji|Sync Center|Центр синхронізації'),memory:T('Pamięć aplikacji|App storage|Пам’ять застосунку')};
 function header(d,k){const head=E('div','row systemHead612'),ttl=E('strong','',titles[k]),x=B('×',()=>d.close());x.className='close';x.setAttribute('aria-label',T('Zamknij|Close|Закрити'));head.append(icon(k),ttl,x);d.append(head)}
 function modal(k,id){const old=$(id);if(old?.open)return null;old?.remove();const d=E('dialog','systemDialog612');d.id=id;d.dataset.system612=k;d.setAttribute('aria-label',titles[k]);header(d,k);document.body.append(d);d.addEventListener('close',()=>d.remove(),{once:true});d.showModal();return d}
 const key=k=>localName+accountSuffix()+':612:'+k;
 const read=k=>{try{return +localStorage.getItem(key(k))||0}catch{return 0}};
 const write=k=>{try{localStorage.setItem(key(k),String(Date.now()))}catch{}};
 const legacyChecked=()=>{try{return +JSON.parse(localStorage.getItem(localName+accountSuffix()+':60:sync'))||0}catch{return 0}};
 const date=t=>t?new Date(t).toLocaleString(appLang312):'—';
 function row(out,lab,val){const r=E('div','systemPair612');r.append(E('span','',lab),E('b','',String(val)));out.append(r)}
 function stateSync(){
  if(!ownerId)return ['local',T('Tryb lokalny|Local mode|Локальний режим')];
  if(conflictRow)return ['error',T('Konflikt danych|Data conflict|Конфлікт даних')];
  if(!navigator.onLine)return ['warning',T('Tryb offline|Offline mode|Офлайн')];
  if(syncing)return ['info',T('Synchronizowanie…|Synchronizing…|Синхронізація…')];
  if(known&&!state.token&&!state.base&&!state.rows.length&&!fail41)return ['info',T('Konto aktywne · brak wpisów|Account active · no entries|Обліковий запис активний · немає записів')];
  if(!known||fail41>0||$('syncLabel').dataset.ok!=='true')return ['warning',state.token!==state.base?T('Oczekuje na zapis|Waiting to sync|Очікує збереження'):T('Brak potwierdzenia chmury|Cloud not confirmed|Хмара не підтверджена')];
  if(state.token!==state.base)return ['warning',T('Oczekuje na zapis|Waiting to sync|Очікує збереження')];
  return ['ok',T('Dane zsynchronizowane|Data synchronized|Дані синхронізовано')];
 }
 function refresh(){const d=$('sync612');if(!d?.open)return;const [kind,title]=stateSync();const hero=$('syncHero612');hero.dataset.status=kind;hero.lastElementChild.textContent=title;
  const out=$('syncData612');out.replaceChildren();
  row(out,T('Konto|Account|Обліковий запис'),ownerId?T('Zalogowano|Signed in|Вхід виконано'):T('Lokalnie|Local|Локально'));
  row(out,T('Ostatni zapis lokalny|Last local save|Останнє локальне збереження'),date(read('save')));
  row(out,T('Ostatni potwierdzony zapis wysłany|Last confirmed outgoing save|Останнє підтверджене надсилання'),date(read('confirmed')));
  row(out,T('Ostatnia udana kontrola chmury|Last successful cloud check|Остання успішна перевірка хмари'),date(legacyChecked()));
  row(out,T('Zmiany oczekujące|Pending changes|Очікувані зміни'),!ownerId?'—':state.token!==state.base?T('Tak · zapis lokalny|Yes · saved locally|Так · локальне збереження'):T('Brak|None|Немає'));
  row(out,T('Synchronizacja na żywo|Live sync|Синхронізація наживо'),!ownerId?'—':live41&&navigator.onLine?T('Połączono|Connected|Підключено'):T('Niepołączona|Disconnected|Не підключено'));
  row(out,T('Ostatnia informacja chmury|Latest cloud status|Останній стан хмари'),$('syncLabel').textContent);
  const m=window.Performance69?.metrics()?.[2];if(m)row(out,m[0],m[1]);$('syncNow612').disabled=!ownerId||!navigator.onLine||busy||syncing||!!conflictRow
 }
 const oldAccount=$('syncLabel');function account(){ $('sync612')?.close();$('account').showModal()}
 function sync(){const d=modal('sync','sync612');if(!d)return;const hero=E('div','systemHero612');hero.id='syncHero612';hero.append(icon('sync'),E('strong'));const data=E('div','systemData612');data.id='syncData612';const go=B(T('Synchronizuj teraz|Sync now|Синхронізувати зараз'),async()=>{if($('prefs').open)$('prefs').close();await syncNow();refresh()});go.id='syncNow612';const open=B(T('Konto, logowanie i konflikty|Account, sign-in and conflicts|Обліковий запис, вхід і конфлікти'),account);
 d.append(hero,data,go,open,B(T('Pobierz kopię JSON|Export JSON backup|Завантажити копію JSON'),()=>$('backup').click()));refresh()
 }
 // The account-specific saved state stays in IndexedDB. Only the exact version's gallery cache may be cleaned.
 const base=new URL('.',location.href).href;
 const galleryName=u=>{try{const a=new URL(u);const file=a.href.slice(base.length);return a.href.startsWith(base)&&/^g(?:7[6-9]|[89][0-9]|10[0-9]|11[01])\.webp$/.test(file)?file:null}catch{return null}};
 function protectedArt(){
  const l=state.look,i=Fit032.canonical(l.fx32?.theme>=0?l.fx32.theme+26:l.art||0),paper=l.fx32?.paper??'auto',w=paper==='auto'?i:paper==='own'||paper==='off'?0:Fit032.canonical(paper.startsWith('a')?+paper.slice(1):+paper+26);
  const files=new Set([i,w].filter(x=>x>=76&&x<=111).map(x=>'g'+x+'.webp'));
  // Also protect currently displayed art (including transient previews).
  for(const node of document.querySelectorAll('#hero [style],#wall [style],.driverArt18 [style]')){for(const hit of node.style.backgroundImage.matchAll(/\bg(\d+)\.webp\b/g))files.add('g'+hit[1]+'.webp')}
  return files
 }
 async function gallery(){
  if(!window.caches)return null;
  const name=base+'v'+currentVersion.replace(' Beta','-beta');
  if(!(await caches.keys()).includes(name))return null;
  const c=await caches.open(name),all=await c.keys(),list=all.filter(r=>galleryName(r.url));return {c,list,all}
 }
 async function cleanGallery(){if(!navigator.onLine)throw Error('offline');const g=await gallery();if(!g)return 0;let deleted=0;
  for(const req of g.list){if(!navigator.onLine)break;const protectedFiles=protectedArt();if(!protectedFiles.has(galleryName(req.url))&&await g.c.delete(req))deleted++}
  return deleted
 }
 const fmt=v=>Number.isFinite(v)?(v/1048576).toLocaleString(appLang312,{maximumFractionDigits:2})+' MB':'—';
 function memory(){
  const d=modal('memory','memory612');if(!d)return;const out=E('div','systemData612'),msg=E('p','systemMessage612'),measure=B(T('Sprawdź pamięć|Measure storage|Перевірити пам’ять'),scan),clean=B(T('Wyczyść nieużywane grafiki|Clear unused artwork|Очистити невикористані зображення'),async()=>{
   if(!navigator.onLine){msg.textContent=T('Połącz się z internetem, aby móc ponownie pobierać grafiki.|Go online so artwork can be downloaded again.|Підключіться до інтернету для повторного завантаження зображень.');return}
   if(!confirm(T('Usunąć nieaktywne grafiki z pamięci podręcznej? W trybie offline inne motywy mogą chwilowo nie mieć obrazów. Dane i bieżący motyw pozostaną.|Clear inactive cached images? Other themes may lack artwork offline. Data and current theme stay intact.|Очистити неактивні зображення? Інші теми можуть не мати зображень офлайн. Дані й поточна тема залишаться.')))return;
   clean.disabled=measure.disabled=true;try{const n=await cleanGallery();await scan();msg.textContent=T('Usunięte grafiki: |Artwork removed: |Видалено зображень: ')+n}catch{msg.textContent=T('Nie udało się wyczyścić grafik.|Could not clear artwork.|Не вдалося очистити зображення.')}finally{clean.disabled=measure.disabled=false}
  });
  async function scan(){measure.disabled=clean.disabled=true;try{
   const est=await navigator.storage?.estimate?.().catch(()=>null),g=await gallery(),prote=protectedArt();if(!d.open)return;
   out.replaceChildren();row(out,T('Pamięć całej witryny (szacunek)|Site storage estimate|Оцінка пам’яті сайту'),fmt(est?.usage));row(out,T('Limit witryny (szacunek)|Site quota estimate|Оцінка квоти сайту'),fmt(est?.quota));
   row(out,T('Bieżący zapis danych (JSON, przybliżenie)|Current data (JSON estimate)|Поточні дані (оцінка JSON)'),fmt(new Blob([JSON.stringify(exportState(state))]).size));
   const photos=[state.look.photo,state.look.wall32,...Object.values(state.look.truckPics15||{})].filter(v=>typeof v==='string');row(out,T('Zdjęcia własne (wliczone w JSON)|Own photos (included in JSON)|Власні фото (включено в JSON)'),fmt(photos.reduce((sum,v)=>sum+v.length,0)));
   let bytes=0,core=0,unknown=false,unknownCore=false;for(const req of g?.all||[]){if(!d.open)return;const gal=!!galleryName(req.url);try{const r=await g.c.match(req);if(!r)throw Error();const h=r.headers.get('content-length'),n=h&&/^\d+$/.test(h)?+h:(await r.blob()).size;if(gal)bytes+=n;else core+=n}catch{if(gal)unknown=true;else unknownCore=true}}
   if(g){row(out,T('Pozostałe pliki w cache (szacunek)|Other cached files (estimate)|Інші файли кешу (оцінка)'),unknownCore?'—':fmt(core));row(out,T('Grafiki galerii w cache|Cached gallery artwork|Зображення галереї в кеші'),g.list.length+' · '+(unknown?'—':fmt(bytes)));row(out,T('Grafiki możliwe do usunięcia|Removable gallery images|Зображення для очищення'),g.list.filter(r=>!prote.has(galleryName(r.url))).length)}
   else row(out,T('Cache galerii|Gallery cache|Кеш галереї'),'—');
  }catch{msg.textContent=T('Pomiar niedostępny na tym urządzeniu.|Measurement unavailable on this device.|Вимірювання недоступне на пристрої.')}finally{measure.disabled=clean.disabled=false}}
  msg.setAttribute('role','status');d.append(E('p','',T('Czyszczenie dotyczy tylko nieaktywnych grafik galerii. Nie kasuje historii, zdjęć, kopii, logowania ani ustawień. Szacunek witryny może obejmować inne aplikacje pod tym samym adresem.|Cleaning affects inactive gallery artwork only. It never deletes history, photos, backups, logins or settings. Site estimates may include other apps on the same origin.|Очищення стосується лише неактивних зображень галереї. Не видаляє історію, фото, копії, вхід чи налаштування. Оцінка сайту може включати інші застосунки цього домену.')),out,measure,clean,msg);scan()
 }
 const section=E('section','systemMenu612');section.id='systemMenu612';section.append(E('h3','',T('System i wydajność|System & performance|Система й продуктивність')));
 const choices=[['diagnostics',T('Kontrola danych i aplikacji|Check data and app|Перевірка даних і застосунку'),()=>$('diag60').click()],['performance',T('Tryby pracy, płynność i efekty|Modes, smoothness and effects|Режими, плавність і ефекти'),()=>window.Performance69.open()],['sync',T('Zapis i połączenie z chmurą|Saving and cloud connection|Збереження й підключення до хмари'),sync],['memory',T('Dane lokalne i grafiki|Local data and artwork|Локальні дані й зображення'),memory]];
 for(const [k,sub,fn] of choices){const b=B('',fn),copy=E('span','systemCopy612');copy.append(E('b','',titles[k]),E('small','',sub));b.className='systemLink612';b.append(icon(k),copy,E('span','systemArrow612','›'));section.append(b)}
 $('diag60').before(section);for(const id of ['diag60','perfBtn69'])$(id).classList.add('systemLegacy612');
 // startSync initializes the original onclick asynchronously; use capture to keep the separate account action accessible.
 oldAccount.addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();sync()},{capture:true});
 window.addEventListener('online',refresh);window.addEventListener('offline',refresh);
 return {saved(){write('save');refresh()},confirmed(){write('confirmed');refresh()},checked(){refresh()},refresh,decorate(d,k){const head=d.firstElementChild;if(head&&!head.querySelector('.systemIcon612')){head.classList.add('systemHead612');head.prepend(icon(k));head.lastElementChild.classList.add('close')}},protectedArt,galleryName,cleanGallery};
})();
