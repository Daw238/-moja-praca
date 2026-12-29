'use strict';
window.System612=(()=>{
 const T=tr21,E=make21,B=(s,fn)=>{const b=E('button','',s);b.type='button';b.onclick=fn;return b};
 const icons={diagnostics:'<path d="M3 12h4l3-7 4 14 3-7h4"/>',performance:'<path d="M4 17a8 8 0 1 1 16 0M12 12l4-4M7 17h10"/>',sync:'<path d="M7 17H6a4 4 0 0 1-1-8 7 7 0 0 1 13-1 4.5 4.5 0 0 1 0 9h-1M9 15l3 3 4-5"/>',memory:'<rect x="3" y="5" width="18" height="14" rx="3"/><path d="M3 13h18m-14 3h1m3 0h1"/>'};
 function icon(k){const n=E('span','systemIcon612');n.dataset.kind=k;n.innerHTML='<svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[k]+'</svg>';return n}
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
 // Reuse the account dialog, its backup actions and the normal verified sync path.
 const accountDialog=$('account'),clash=$('clash'),diff191=$('diff191'),heading=$('askChoice');
 const details=clash.querySelector('details'),confirmChoice=clash.querySelector('.confirm196');
 const here191=T('To urządzenie|This device|Цей пристрій'),cloud191=T('Chmura|Cloud|Хмара');
 const sides196=['local','cloud'];
 const effects196=[
  T('Wersja z urządzenia zastąpi cały zapis w chmurze, razem z ustawieniami.|The device version will replace all cloud data, including settings.|Версія з пристрою замінить усі дані в хмарі разом із налаштуваннями.'),
  T('Wersja z chmury zastąpi cały zapis na tym urządzeniu, razem z ustawieniami.|The cloud version will replace all data on this device, including settings.|Версія з хмари замінить усі дані на цьому пристрої разом із налаштуваннями.')
 ];
 const actions196=[T('Zachowaj wersję z urządzenia|Keep device version|Зберегти версію з пристрою'),T('Zachowaj wersję z chmury|Keep cloud version|Зберегти версію з хмари')];
 const symbols196={
  local:'<rect x="5.6" y="2" width="12.8" height="20" rx="3"/><path d="M11 18.5h2"/>',
  cloud:'<path d="M7 18.5h10a5.25 5.25 0 0 0 .4-10.48A6.78 6.78 0 0 0 4.5 10 4.42 4.42 0 0 0 7 18.5Z"/>',
  date:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7.5 3v4m9-4v4M3 10h18"/>'
 };
 function glyph196(key){
  const node=E('span','glyph196');
  node.innerHTML='<svg viewBox="0 0 24 24" aria-hidden="true">'+symbols196[key]+'</svg>';
  return node
 }
 clash.querySelector('.exit196').setAttribute('aria-label',T('Zamknij|Close|Закрити'));
 $('review196').textContent=T('Porównaj i wybierz wersję|Compare and choose a version|Порівняти й вибрати версію');
 $('paused196').textContent=T('Synchronizacja wstrzymana|Sync paused|Синхронізацію призупинено');
 heading.textContent=T('Którą wersję zachować?|Which version should we keep?|Яку версію зберегти?');
 $('more196').textContent=T('Szczegóły i kopie zapasowe|Details and backups|Деталі й резервні копії');
 $('plain196').textContent=T('Przed wyborem możesz pobrać obie kopie. Pliki nie są szyfrowane.|You can download both copies before choosing. The files are not encrypted.|Перед вибором можна завантажити обидві копії. Файли не зашифровані.');
 $('downloadHere').textContent=T('Z urządzenia|From device|З пристрою');
 $('downloadThere').textContent=T('Z chmury|From cloud|З хмари');
 clash.querySelector('.laterChoice').textContent=T('Wybiorę później|Decide later|Виберу пізніше');
 for(const b of clash.querySelectorAll('.laterChoice,.exit196'))b.onclick=()=>accountDialog.close();
 let rendered196=null,submitting196=false,issue196='';
 function visible196(){
  return accountDialog.open&&accountDialog.hasAttribute('data-compare196')&&!clash.hidden&&ownerId&&
   conflictRow?.payload&&!document.hidden&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked
 }
 const private196=()=>!!(masked||state.look.ui?.mask||conflictRow?.payload.look.ui?.mask);
 function set196(node,text){if(node.textContent!==text)node.textContent=text}
 function controls196(){
  const selected=diff191.querySelector('input:checked'),choice=sides196.indexOf(selected?.value);
  const pause=submitting196||syncing;
  const message=!navigator.onLine?T('Brak internetu. Wróć do wyboru po połączeniu.|Offline. Reconnect to choose.|Немає інтернету. Відновіть з’єднання, щоб вибрати версію.'):issue196;
  set196($('issue196'),message);
  set196($('consequence196'),effects196[choice]||T('Wybrana wersja zastąpi drugi zapis w całości, razem z ustawieniami.|The chosen version will replace the entire other copy, including settings.|Обрана версія повністю замінить інший запис разом із налаштуваннями.'));
  set196(confirmChoice,submitting196?T('Sprawdzam wersje…|Checking versions…|Перевіряю версії…'):actions196[choice]||T('Zachowaj wybraną wersję|Keep selected version|Зберегти обрану версію'));
  confirmChoice.disabled=pause||choice<0||!navigator.onLine;
  for(const input of diff191.querySelectorAll('input'))input.disabled=submitting196
 }
 function clear196(){
  rendered196=null;issue196='';details.open=false;
  if(diff191.childElementCount)diff191.replaceChildren();
  confirmChoice.disabled=true;
  $('issue196').textContent='';$('counts').textContent=''
 }
 function draw196(hidden){
  diff191.replaceChildren();details.open=false;
  const changes=hidden?[]:conflictHours191(state,conflictRow.payload),single=changes.length===1?changes[0]:null;
  $('counts').textContent=hidden?'':here191+' — '+summary645(state)+' / '+cloud191+' — '+summary645(conflictRow.payload)+' · '+conflictDetails158(state,conflictRow.payload);
  const missing=T('Brak wpisu|No entry|Немає запису');
  const dateLabel=item=>new Date(item.day+'T12:00:00').toLocaleDateString(appLang312,{day:'numeric',month:'long',year:'numeric'})+(item.profile?' · '+item.profile:'');
  if(single){
   const day=E('div','dateChoice');day.append(glyph196('date'),E('span','',dateLabel(single)));diff191.append(day)
  }else if(changes.length){
   // A decision applies to all profiles and days. Do not select individual shifts.
   const days=E('div','days196'),more=B('',drawMore);let count=0;
   function drawMore(){
    more.remove();
    const limit=Math.min(changes.length,count+4);
    for(;count<limit;count++){
     const item=changes[count],card=E('div','day191');
     card.append(E('b','',dateLabel(item)));
     row(card,here191,item.here||missing);row(card,cloud191,item.cloud||missing);
     days.append(card)
    }
    if(count<changes.length){
     more.textContent=T('Pokaż więcej dni|Show more days|Показати більше днів')+' ('+(changes.length-count)+')';days.append(more)
    }
   }
   drawMore();diff191.append(days)
  }else{
   diff191.append(E('div','dateChoice',hidden?T('Szczegóły są ukryte w trybie prywatnym.|Details are hidden in privacy mode.|Подробиці приховано в режимі приватності.'):conflictDetails158(state,conflictRow.payload)))
  }
  const group=E('div','choices196');group.setAttribute('role','radiogroup');group.setAttribute('aria-labelledby',heading.id);
  for(const [index,side] of sides196.entries()){
   const key=index?'cloud':'here',label=E('label'),input=E('input'),content=E('span','content196');
   input.type='radio';input.name='version196';input.value=side;input.autocomplete='off';
   content.append(E('span','',index?cloud191:here191));
   const qty=E('span','qty196');
   if(single){
    const shift=single[key],minutes=single[key+'Min'];
    const value=E('strong','',shift?shift.replaceAll('–',' – '):missing);
    content.append(value);
    if(shift.includes('–')&&minutes){
     const hours=Math.floor(minutes/60),mins=minutes%60;
     qty.textContent=[hours?hours+T(' h| h| год'):'',mins?mins+T(' min| min| хв'):''].filter(Boolean).join(' ')
    }
   }
   label.append(input,glyph196(side),content,qty,E('span','radio196'));group.append(label)
  }
  diff191.append(group);
  if(changes.length){
   const other=conflictDetails158(state,conflictRow.payload,true);
   if(other)diff191.append(E('div','also196',T('Inne różnice|Other differences|Інші відмінності')+' · '+other))
  }
 }
 function preview191(){
  if(!accountDialog.isConnected)return;
  $('review196').hidden=!conflictRow;
  if(!accountDialog.open){
   accountDialog.removeAttribute('data-compare196');accountDialog.removeAttribute('aria-labelledby')
  }
  if(!visible196()){
   if(rendered196)clear196();
   if(accountDialog.hasAttribute('data-compare196')&&(!conflictRow||window.E2EE182?.locked))accountDialog.close();
   return
  }
  const hidden=private196();
  if(!rendered196||rendered196.local!==state||rendered196.remote!==conflictRow||rendered196.hidden!==hidden){
   if(rendered196&&rendered196.remote.token!==conflictRow.token){
    issue196=T('Dane się zmieniły. Porównaj wersje jeszcze raz.|Data changed. Compare the versions again.|Дані змінилися. Порівняйте версії ще раз.');
    accountDialog.scrollTop=0
   }
   rendered196={local:state,remote:conflictRow,hidden};
   draw196(hidden)
  }
  controls196()
 }
 function compare196(){
  if(!conflictRow||window.E2EE182?.openRecovery191?.())return;
  $('sync612')?.close();
  clear196();
  accountDialog.setAttribute('data-compare196','');accountDialog.setAttribute('aria-labelledby',heading.id);
  if(!accountDialog.open)accountDialog.showModal();
  preview191();heading.focus({preventScroll:true});accountDialog.scrollTop=0
 }
 $('review196').onclick=compare196;
 diff191.addEventListener('change',controls196);
 confirmChoice.onclick=async()=>{
  const selected=diff191.querySelector('input:checked'),seen=rendered196;
  const valid=()=>visible196()&&seen&&seen===rendered196&&seen.local===state&&seen.remote===conflictRow&&seen.hidden===private196()&&selected?.checked&&diff191.contains(selected);
  if(!valid()||confirmChoice.disabled||submitting196||busy||syncing||!navigator.onLine||!sides196.includes(selected.value))return;
  submitting196=true;issue196='';controls196();
  try{
   const result=await choose158(selected.value==='cloud',valid);
   if(!valid())return;
   if(result==='changed'||result==='failed'){
    selected.checked=false;
    issue196=$('syncInfo').textContent;accountDialog.scrollTop=0
   }
  }finally{submitting196=false;preview191()}
 };
 // Do not keep times, profile names or the user's pending selection on a hidden screen.
 const guard191=new MutationObserver(preview191);
 new MutationObserver(()=>{
  if(accountDialog.open)guard191.observe(document.body,{attributes:true,attributeFilter:['class']});
  else guard191.disconnect();
  preview191()
 }).observe(accountDialog,{attributes:true,attributeFilter:['open']});
 document.addEventListener('visibilitychange',preview191);
 function refresh(){preview191();const d=$('sync612');if(!d?.open)return;const [kind,title]=stateSync();const hero=$('syncHero612');hero.dataset.status=kind;hero.querySelector('strong').textContent=title;
  $('compare191').hidden=!conflictRow;$('explain191').hidden=!conflictRow;
  const out=$('syncData612');out.replaceChildren();
  row(out,T('Konto|Account|Обліковий запис'),ownerId?T('Zalogowano|Signed in|Вхід виконано'):T('Lokalnie|Local|Локально'));
  row(out,T('Ostatni zapis lokalny|Last local save|Останнє локальне збереження'),date(read('save')));
  row(out,T('Ostatni potwierdzony zapis wysłany|Last confirmed outgoing save|Останнє підтверджене надсилання'),date(read('confirmed')));
  row(out,T('Ostatnia udana kontrola chmury|Last successful cloud check|Остання успішна перевірка хмари'),date(legacyChecked()));
  row(out,T('Zmiany oczekujące|Pending changes|Очікувані зміни'),!ownerId?'—':state.token!==state.base?T('Tak · zapis lokalny|Yes · saved locally|Так · локальне збереження'):T('Brak|None|Немає'));
  row(out,T('Synchronizacja na żywo|Live sync|Синхронізація наживо'),!ownerId?'—':live41&&navigator.onLine?T('Połączono|Connected|Підключено'):T('Niepołączona|Disconnected|Не підключено'));
  row(out,T('Ostatnia informacja chmury|Latest cloud status|Останній стан хмари'),$('syncLabel').textContent);
  if(ownerId){row(out,T('Czas odczytu chmury|Cloud read time|Час читання з хмари'),Performance69.responseTime('cloud'));if(retryAt158>Date.now()&&navigator.onLine)row(out,T('Planowana kolejna próba|Next scheduled attempt|Наступна запланована спроба'),date(retryAt158))}
  $('syncNow612').disabled=!ownerId||!navigator.onLine||busy||syncing
 }
 const oldAccount=$('syncLabel');function account(){ $('sync612')?.close();$('account').showModal()}
 function sync(){const d=modal('sync','sync612');if(!d)return;const hero=E('div','systemHero612');hero.id='syncHero612';hero.append(icon('sync'),E('strong'));const data=E('div','systemData612');data.id='syncData612';const go=B(T('Synchronizuj teraz|Sync now|Синхронізувати зараз'),async()=>{if($('prefs').open)$('prefs').close();await syncNow();refresh()});go.id='syncNow612';const open=B($('privacyAccount179').textContent,account);
 const explain=E('p','',T('Zapisy na tym urządzeniu i w chmurze różnią się. Wybrana wersja zastąpi drugą w całości.|The data on this device and in the cloud differs. The version you choose will fully replace the other.|Дані на цьому пристрої та у хмарі відрізняються. Вибрана версія повністю замінить іншу.'));
 explain.id='explain191';
 const compare=B($('review196').textContent,compare196);
 compare.id='compare191';compare.className='primary';hero.append(explain,compare);
 d.append(hero,data,go,open,B($('safe').querySelector('summary').textContent,()=>{d.close();panel('safe')}));refresh()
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
  const name=base+'v'+currentVersion.replace(' Beta','-beta')+'-notes13';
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
 const shortTitles={diagnostics:T('Diagnostyka|Diagnostics|Діагностика'),performance:T('Wydajność|Performance|Продуктивність'),sync:T('Synchronizacja|Sync|Синхронізація'),memory:T('Pamięć|Storage|Пам’ять')};
 for(const [k,sub,fn] of choices){const b=B('',fn),copy=E('span','systemCopy612');copy.append(E('b','',shortTitles[k]),E('small','',sub));b.className='systemLink612';b.dataset.kind=k;b.append(icon(k),copy);section.append(b)}
 $('diag60').before(section);for(const id of ['diag60','perfBtn69'])$(id).hidden=true;
 oldAccount.onclick=()=>{if(conflictRow)compare196();else if(!window.E2EE182?.openRecovery191?.())sync()};
 window.addEventListener('online',refresh);window.addEventListener('offline',refresh);
 return {sync,saved(){write('save');refresh()},confirmed(){write('confirmed');refresh()},checked(){refresh()},refresh,decorate(d,k){const head=d.firstElementChild;if(head&&!head.querySelector('.systemIcon612')){head.classList.add('systemHead612');head.prepend(icon(k));head.lastElementChild.classList.add('close')}},protectedArt,galleryName,cleanGallery};
})();

// Reuse the original controls, including their event handlers and translations.
window.addEventListener('DOMContentLoaded',()=>{
 const prefs=$('prefs'),T=tr21,E=make21;
 const title=T('Ustawienia Fajranto|Fajranto settings|Налаштування Fajranto');
 prefs.querySelector('.row b').textContent=title;
 $('options').setAttribute('aria-label',title);
 const menu=E('div','menu613');
 const glyphs={
 pets:'M12 12c-3 0-7 4-7 7 0 4 5 1 7 1s7 3 7-1c0-3-4-7-7-7Z M6 6a2 3 0 1 0 4 0 2 3 0 1 0-4 0 M14 6a2 3 0 1 0 4 0 2 3 0 1 0-4 0 M1 11a2 2.5 0 1 0 4 0 2 2.5 0 1 0-4 0 M19 11a2 2.5 0 1 0 4 0 2 2.5 0 1 0-4 0',
 smart:'M10 5c.8 6 2 7.2 8 8-6 .8-7.2 2-8 8-.8-6-2-7.2-8-8 6-.8 7.2-2 8-8Z M18 2v6 M15 5h6',
 phone:'M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z M11 18h2',
 trophy:'M6 3h12v6a6 6 0 0 1-12 0z M6 5H2q0 7 5 7 M18 5h4q0 7-5 7 M12 15v5 M7 21h10',
 updates:'M20 5v6h-6 M4 19v-6h6 M20 11a8 8 0 0 0-15-3 M4 13a8 8 0 0 0 15 3',
 clock:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 6v6l4 2',
 settings:'M9 4l1-2h4l1 2 2 1 3-.1 2 4-2 2v2l2 2-2 4-3-.1-2 1-1 2h-4l-1-2-2-1-3 .1-2-4 2-2v-2L2 9l2-4.1L7 5z M16 12a4 4 0 1 0-8 0 4 4 0 0 0 8 0',
 setup:'M3 19 15 7l3 3L6 22z M12 10l3 3 M6 2v6 M3 5h6 M19 2v4 M17 4h4 M19 15v6 M16 18h6',
 user:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M15.5 9.5a3.5 3.5 0 1 1-7 0 3.5 3.5 0 1 1 7 0 M5 19q7-9 14 0',
 work:'M4 7h16q2 0 2 2v10q0 2-2 2H4q-2 0-2-2V9q0-2 2-2 M8 7V5q0-2 2-2h4q2 0 2 2v2 M2 12q10 4 20 0 M12 13v3',
 style:'M12 2a10 10 0 1 0 0 20c4 0-1-6 4-6h2c6 0 5-14-6-14z M6 12h.6 M9 7.5h.6 M14 6.5h.6 M18 10h.6',
 home:'M3 3h7v10H3z M14 3h7v6h-7z M3 17h7v4H3z M14 13h7v8h-7z',
 notices:'M5 10a7 7 0 0 1 14 0c0 5 2 6 2 7H3c0-1 2-2 2-7 M10 20q2 3 4 0',
 system:'M2 12h5l3-8 4 16 3-8h5',
 backup:'M20 6a8 3 0 1 1-16 0 8 3 0 1 1 16 0 M4 6v12q1 4 10 3 M4 12q3 4 10 2 M20 6v5 M18 14v7 M15 18l3 3 3-3',
 lang:'M3 5h12 M9 2v3 M12 5Q11 14 3 17 M5 9l7 7 M12 22l5-12 5 12 M14 18h6',
 about:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M12 11v6 M12 7v.5'
 };
 function badge(key){
  const n=E('span','badge614');n.dataset.icon=key;n.setAttribute('aria-hidden','true');
  n.innerHTML='<svg width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[key]+'"/></svg>';return n
 }
 prefs.querySelector('.row b').prepend(badge('settings'));
 function decorate(row,key,name,sub){
  const label=E('span','label614'),arrow=E('span','arrow614','›');arrow.setAttribute('aria-hidden','true');
  label.append(E('strong','',T(name)),E('small','',T(sub)));
  row.replaceChildren(badge(key),label,arrow);row.classList.add('item614')
 }
 const direct=(key,name,sub,b)=>{decorate(b,key,name,sub);menu.append(b)};
 const group=(key,name,sub,...items)=>{
  const box=E('details','group613'),heading=E('summary'),content=E('div','content613');
  decorate(heading,key,name,sub);
  content.append(...items);box.append(heading,content);menu.append(box)
 };
 const action=(name,fn)=>{
  const b=E('button','option62',T(name));b.type='button';b.onclick=fn;return b
 };
 const tools=id=>{if(toolsReady){panel(id)}else warning(T('Poczekaj na wczytanie danych.|Wait for data to load.|Зачекайте на завантаження даних.'))};
 const backup=$('backup'),note=backup.previousElementSibling,head=note.previousElementSibling;
 if(head?.tagName==='H3')head.remove();
 backup.hidden=true;
 $('export2').after($('restore'));
 $('safe').querySelector('summary').after(note);
 const version=prefs.querySelector('small [data-version]')?.parentElement;
 group('work','Praca i wynagrodzenie|Work & pay|Робота й оплата','Stawki, profile i pojazdy|Rates, profiles and vehicles|Ставки, профілі й транспорт',$('paySettings30'),action('Profile pracy i skróty|Work profiles & shortcuts|Профілі й ярлики',()=>Desk40.edit('profiles')),$('driverSetup'));
 group('style','Personalizacja|Personalization|Персоналізація','Motywy, tapeta, tekst i efekty|Themes, wallpaper, text and effects|Теми, шпалери, текст та ефекти',$('studioBtn'),...($('localThemeBtn150')?[$('localThemeBtn150')]:[]));
 group('home','Ekran główny i nawigacja|Home & navigation|Головний екран і навігація','Kafelki, układy i dolny pasek|Cards, layouts and bottom bar|Картки, макети й нижня панель',$('personal'),$('custom60'));
 direct('notices','Powiadomienia|Notifications|Сповіщення','Wybierz, jakie alerty otrzymujesz|Choose which alerts you receive|Виберіть, які сповіщення отримувати',action('',()=>tools('push31')));
 const backupLink=action('',()=>tools('safe'));backupLink.id='backupLink617';
 direct('backup','Kopie i odzyskiwanie danych|Backups & recovery|Копії та відновлення','Eksport, import i punkty przywracania|Export, import and restore points|Експорт, імпорт і точки відновлення',backupLink);
 group('user','Konto i bezpieczeństwo|Account & security|Обліковий запис і безпека','Logowanie, prywatność i blokada|Sign-in, privacy and lock|Вхід, приватність і блокування',
 action('Konto i chmura|Account and cloud|Обліковий запис і хмара',()=>{$('account').showModal()}),
 action('Prywatność i bezpieczeństwo|Privacy & security|Приватність і безпека',()=>$('privacyBtn').click()));
 $('account').setAttribute('aria-label',$('account').querySelector('.row b').textContent);
 const sys=$('systemMenu612');sys.querySelector('h3').hidden=true;
 group('system','System i wydajność|System & performance|Система й продуктивність','Diagnostyka, efekty, chmura i pamięć|Diagnostics, effects, cloud and storage|Діагностика, ефекти, хмара та пам’ять',sys);
 direct('setup','Kreator konfiguracji|Setup wizard|Майстер налаштування','Skonfiguruj aplikację krok po kroku|Set up the app step by step|Налаштуйте застосунок крок за кроком',$('setupBtn20'));
 group('lang','Język aplikacji|Language|Мова','Polski · English · Українська',$('languages312'));
 const about=$('about617'),backupDialog=$('backup617');
 function title617(dialog,key,name){const title=T(name);dialog.querySelector('.row b').replaceChildren(badge(key),E('span','',title));dialog.setAttribute('aria-label',title)}
 title617(about,'about','O Fajranto|About Fajranto|Про Fajranto');
 title617(backupDialog,'backup','Kopie i odzyskiwanie danych|Backups & recovery|Копії та відновлення');
 $('safe').querySelector('summary').textContent=T('Zarządzaj kopiami|Manage backups|Керування копіями');
 direct('about','O Fajranto|About Fajranto|Про Fajranto',currentVersion,action('',()=>{if(!about.open)about.showModal();about.scrollTop=0}));
 const intro=$('aboutIntro617'),identity=E('div','identity617'),logo=E('img'),label=E('div');
 logo.src='fajranto-180.png';logo.alt='';logo.width=64;logo.height=64;
 label.append(E('strong','','Fajranto'),E('small','',currentVersion));identity.append(logo,label);
 intro.append(E('p','intro617',T('W Fajranto zapisujesz czas pracy i zarobki. Wybierz, co chcesz widzieć na ekranie głównym i jak ma wyglądać aplikacja.|Track your hours and earnings in Fajranto. Choose what appears on your home screen and how the app looks.|У Fajranto ви можете записувати робочий час і заробіток. Виберіть, що буде на головному екрані та як виглядатиме застосунок.')));
 const features=E('div','features617');
 for(const [key,name,detail] of [
  ['home','Twój ekran, Twoje zasady|Your screen, your rules|Ваш екран, ваші правила','Wybieraj i układaj kafelki, profile oraz nawigację.|Choose and arrange cards, profiles and navigation.|Вибирайте та розташовуйте картки, профілі й навігацію.'],
  ['style','Twój własny wygląd|Your own look|Ваш власний вигляд','Motywy, tapety, czcionki, kolory i animacje.|Themes, wallpapers, fonts, colors and animations.|Теми, шпалери, шрифти, кольори й анімації.'],
  ['work','Praca pod kontrolą|Work at a glance|Робота під контролем','Godziny, wynagrodzenie, cele, urlopy i statystyki.|Hours, pay, goals, leave and statistics.|Години, оплата, цілі, відпустки та статистика.'],
  ['user','Dane na Twoich urządzeniach|Your data across devices|Дані на ваших пристроях','Praca offline i opcjonalna synchronizacja po zalogowaniu.|Offline use and optional sync after signing in.|Робота офлайн та синхронізація після входу за бажанням.']
 ]){const item=E('div','feature617'),copy=E('div');copy.append(E('b','',T(name)),E('small','',T(detail)));item.append(badge(key),copy);features.append(item)}
 intro.append(features);
 // Keep the live update controls directly in About so the download banner can follow them.
 about.append(identity,$('updates52'),$('offline'),intro);
 $('updates52').open=true;
 if(version)version.hidden=true;
 prefs.append(menu);
 const d=$('tools'),bar=d.querySelector('.row'),heading=bar.querySelector('b');
 bar.classList.add('head615');
 const headingText=T('Powiadomienia i Smart|Notifications & Smart|Сповіщення та Smart');
 heading.replaceChildren(badge('notices'),E('span','',headingText));d.setAttribute('aria-label',headingText);
 const status=E('div','state615'),indicator=E('i'),message=E('span');status.append(indicator,message);
 const arcade=$('arcade683'),games=$('arcadeGames683');
 arcade.ontoggle=()=>{
  games.replaceChildren();
  if(!arcade.open||!d.open)return;
  $('push31').open=false;
  games.append(window.Pets678?.panel(true)??E('p','',T('Ustawienia Pets są niedostępne.|Pets settings unavailable.|Налаштування Pets недоступні.')))
 };
 d.addEventListener?.('close',()=>{if(!d.open){arcade.open=false;games.replaceChildren()}});
 const phone=$('push31').querySelector('summary');
 decorate(phone,'phone','Powiadomienia na telefon|Device notifications|Сповіщення на телефон','Godziny, cele, podsumowania i aktualizacje|Hours, goals, summaries and updates|Години, цілі, підсумки й оновлення');
 phone.after(status);
 const smartAction=action('',()=>window.Work30.openSmart661());smartAction.id='smartBell661';
 smartAction.setAttribute('aria-haspopup','dialog');
 decorate(smartAction,'smart','Fajranto Smart|Fajranto Smart|Fajranto Smart','Podpowiedzi tylko w aplikacji|In-app suggestions only|Підказки лише в застосунку');
 decorate($('awards615').querySelector('summary'),'trophy','Osiągnięcia|Achievements|Досягнення','Odznaki, poziomy i nagrody|Badges, levels and rewards|Відзнаки, рівні й нагороди');
 decorate(arcade.querySelector('summary'),'pets','Fajranto Pets|Fajranto Pets|Fajranto Pets','Potrzeby pupila i godziny ciszy|Pet needs and quiet hours|Потреби улюбленця та години тиші');
 d.append($('push31'),smartAction,$('awards615'),arcade);
 $('history').previousElementSibling.textContent=T('Przywrócenie zastępuje wpisy i wygląd. Najpierw zapisz szyfrowaną kopię w sekcji „Utwórz kopię”.|Restoring replaces entries and appearance. Save an encrypted file under “Create backup” first.|Відновлення замінить записи й вигляд. Спочатку збережіть зашифрований файл у розділі «Створити копію».');
 window.bellState615=()=>{
  const permission=window.Notification?.permission;
  const mode=ios31()&&!appMode31()?'install':!permission||!window.PushManager?'unsupported':permission;
  status.dataset.mode=mode;
  message.textContent=T(({
   install:'Otwórz z ekranu początkowego, aby włączyć powiadomienia|Open from the Home Screen to enable alerts|Відкрийте з початкового екрана для сповіщень',
   unsupported:'Powiadomienia push niedostępne|Push unavailable|Push недоступні',
   granted:'Zgoda urządzenia udzielona|Device permission granted|Дозвіл пристрою надано',
   denied:'Powiadomienia zablokowane w ustawieniach urządzenia|Notifications blocked by device settings|Сповіщення заблоковані пристроєм',
   default:'Urządzenie czeka na zgodę|Device permission pending|Очікується дозвіл пристрою'
  })[mode])
 };
 document.addEventListener('visibilitychange',()=>{if(d.open&&!document.hidden)window.bellState615()});

});
