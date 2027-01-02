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
 // Reuse the monthly Payroll comparisons (including split shifts), never count
 // both the daily and monthly cards. Positive values mean more on this device.
 function comparison281(changes){
  const remote=conflictRow.payload,loss=[risk281(remote,state),risk281(state,remote)];
  if(!loss.some(Boolean))return null;
  const counts=x=>{
   const jobs=[{w:x.look.work30,rows:x.rows},...(x.look.work30?.others||[])];
   const items=jobs.flatMap(p=>p.w?.items||[]);
   return [jobs.reduce((n,p)=>n+p.rows.length,0),jobs.length,items.filter(i=>i.kind==='paid').length,
    items.filter(i=>i.kind==='advance').length,items.filter(i=>!['paid','advance'].includes(i.kind)).length]
  };
  const versions=[counts(state),counts(remote)];
  const labels=[T('Wpisy|Shifts|Записи'),T('Profile|Profiles|Профілі'),T('Wypłaty|Payments|Виплати'),
   T('Zaliczki|Advances|Аванси'),T('Inne rozliczenia|Other pay records|Інші розрахунки')];
  const captions=versions.map(list=>list.map((n,i)=>i===0||Math.max(versions[0][i],versions[1][i])>(i===1?1:0)?labels[i]+' '+n:'').filter(Boolean).join(' · '));
  let time=0,total=0,received=0,unavailable=false,estimate=false;
  for(const item of changes){
   if(!item.monthly)continue;
   for(const [side,sign] of [[item.hereTotals,1],[item.cloudTotals,-1]]){
    if(!side)continue;
    if(side.unavailable){unavailable=true;continue}
    time+=sign*side.minutes;
    total+=sign*(side.net+side.tips);
    received+=sign*side.received;
    estimate||=side.estimated
   }
  }
  const panel=E('div','risk281');
  panel.setAttribute('role','status');panel.setAttribute('aria-atomic','true');
  diff191.append(panel);
  let last;
  function draw(choice){
   if(last===choice)return;
   last=choice;
   const sign=choice===1?-1:1;
   const format=(n,fn)=>((choice<0||!n)?'':sign*n>0?'+':'−')+fn(Math.abs(n));
   const title=choice<0?T('Różnice między wersjami|Differences between versions|Різниця між версіями'):
    choice?T('Chmura względem urządzenia|Cloud compared with device|Хмара порівняно з пристроєм'):T('Urządzenie względem chmury|Device compared with cloud|Пристрій порівняно з хмарою');
   panel.replaceChildren(E('strong','',title));
   if(unavailable||![time,total,received].every(Number.isSafeInteger)){
    panel.append(E('div','',T('Nie udało się obliczyć różnicy. Sprawdź szczegóły.|Could not calculate the difference. Review the details.|Не вдалося обчислити різницю. Перевір деталі.')))
   }else{
    const metric=(label,value)=>{const line=E('div','metric281');line.append(E('span','',label),E('b','',value));panel.append(line)};
    if(time)metric(T('Czas pracy|Work time|Робочий час'),format(time,n=>n%60?duration(n):n/60+T(' h| h| год')));
    if(total)metric(T('Netto z napiwkami|Net with tips|Нетто з чайовими'),(estimate?'≈ ':'')+format(total,money));
    if(received)metric(T('Otrzymano|Received|Отримано'),format(received,money))
   }
   for(const [index,risk] of loss.entries()){
    if(!risk||choice>=0&&choice!==index)continue;
    const counts=[
     [risk.removed,labels[0]],[risk.profiles,labels[1]],[risk.payments,T('Rozliczenia|Pay records|Розрахунки')],
     [risk.plans,T('Grafik|Scheduled shifts|Графік')],[risk.absences,T('Nieobecności|Absences|Відсутності')]
    ].filter(([n])=>n>0).map(([n,l])=>l+' '+n);
    const note=choice>=0?T('Ten wybór pominie część danych|This choice leaves out data|Цей вибір пропустить частину даних'):
     index?T('Tylko na urządzeniu|Only on this device|Лише на пристрої'):T('Tylko w chmurze|Only in the cloud|Лише в хмарі');
    if(counts.length)panel.append(E('div','loss281',note),E('b','',counts.join(' · ')))
   }
  }
  return {captions,draw}
 }
 function controls196(){
  const selected=diff191.querySelector('input:checked'),choice=sides196.indexOf(selected?.value);
  rendered196?.comparison?.draw(choice);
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
  details.querySelector('.days196')?.remove();
  if(diff191.childElementCount)diff191.replaceChildren();
  confirmChoice.disabled=true;
  $('issue196').textContent='';$('counts').textContent=''
 }
 function draw196(hidden){
  diff191.replaceChildren();details.open=false;
  details.querySelector('.days196')?.remove();
  const changes=hidden?[]:conflictHours191(state,conflictRow.payload);
  const comparison=rendered196.comparison=hidden?null:comparison281(changes);
  const single=!comparison&&changes.length===1?changes[0]:null;
  changes.sort((a,b)=>Number(!!b.monthly)-Number(!!a.monthly));
  $('counts').textContent=hidden?'':here191+' — '+summary645(state)+' / '+cloud191+' — '+summary645(conflictRow.payload)+' · '+conflictDetails158(state,conflictRow.payload);
  const missing=T('Brak wpisu|No entry|Немає запису');
  const dateLabel=item=>new Date(item.day+'T12:00:00').toLocaleDateString(appLang312,{day:item.monthly?undefined:'numeric',month:'long',year:'numeric'})+(item.profile?' · '+item.profile:'');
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
     more.textContent=T('Pokaż kolejne różnice|Show more differences|Показати інші відмінності')+' ('+(changes.length-count)+')';days.append(more)
    }
   }
   drawMore();
   if(comparison)details.querySelector('.backup196').before(days);
   else diff191.append(days)
  }else if(!comparison){
   diff191.append(E('div','dateChoice',hidden?T('Szczegóły są ukryte w trybie prywatnym.|Details are hidden in privacy mode.|Подробиці приховано в режимі приватності.'):conflictDetails158(state,conflictRow.payload)))
  }
  const group=E('div','choices196');group.setAttribute('role','radiogroup');group.setAttribute('aria-labelledby',heading.id);
  for(const [index,side] of sides196.entries()){
   const key=index?'cloud':'here',label=E('label'),input=E('input'),content=E('span','content196');
   input.type='radio';input.name='version196';input.value=side;input.autocomplete='off';
   content.append(E('span','',index?cloud191:here191));
   if(comparison)content.append(E('b','counts281',comparison.captions[index]));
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
 function refresh(){preview191();window.Work30?.status251?.();window.accountRefresh252?.();const d=$('sync612');if(!d?.open)return;const [kind,title]=stateSync();const hero=$('syncHero612');hero.dataset.status=kind;hero.querySelector('strong').textContent=title;
  $('compare191').hidden=!conflictRow;$('explain191').hidden=!conflictRow;
  const recent=$('recent252'),stamp=read('confirmed');
  recent.textContent=stamp?T('Potwierdzony zapis w chmurze|Confirmed upload|Підтверджений запис у хмарі')+' · '+date(stamp):$('syncInfo').textContent;
  recent.hidden=!!conflictRow||!recent.textContent;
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
 const more=E('details','extra252');more.append(E('summary','',T('Szczegóły synchronizacji|Sync details|Подробиці синхронізації')),data);
 const recent=E('p','');recent.id='recent252';d.append(hero,recent,go,more,open,B($('safe').querySelector('summary').textContent,()=>{d.close();panel('safe')}));refresh()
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
  const name=base+'v'+currentVersion.replace(' Beta','-beta').replace(' Recovery','-recovery')+'-notes13';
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
 return {sync,stateSync,account,last252(auth){const t=read(auth?'confirmed':'save');return t?date(t):''},saved(){write('save');refresh()},confirmed(){write('confirmed');refresh()},checked(){refresh()},refresh,decorate(d,k){const head=d.firstElementChild;if(head&&!head.querySelector('.systemIcon612')){head.classList.add('systemHead612');head.prepend(icon(k));head.lastElementChild.classList.add('close')}},protectedArt,galleryName,cleanGallery};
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
 direct('setup','Kreator konfiguracji|Setup wizard|Майстер налаштування','Praca, wynagrodzenie, przypomnienia i wygląd|Work, pay, reminders and appearance|Робота, оплата, нагадування й вигляд',$('setupBtn20'));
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
 const headingText=T('Powiadomienia|Notifications|Сповіщення');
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

// Keep the existing account, PIN, E2EE and backup handlers authoritative.
window.addEventListener('DOMContentLoaded',()=>{
 const T=s=>loc312(...s.split('|')),account=$('account'),signed=$('signed'),sign=$('sign'),info=$('syncInfo');
 const node=(tag,id,text='')=>{const n=document.createElement(tag);if(id)n.id=id;n.textContent=text;return n};
 const draw=(n,s)=>{if(n.textContent!==s)n.textContent=s};
 const paths={
 cloud:'M7 19a5 5 0 0 1-1-10 7 7 0 0 1 13 1 4.6 4.6 0 0 1-1 9z',
 phone:'M7 2h10q2 0 2 2v16q0 2-2 2H7q-2 0-2-2V4q0-2 2-2M11 18h2',
 key:'M13 14a6 6 0 1 0-3-3L3 18v3h4v-3h3v-2zM16 8h.1',
 sync:'M4 10a8 8 0 0 1 14-4l2 3m0-5v5h-5M20 14a8 8 0 0 1-14 4l-2-3m0 5v-5h5',
 file:'M4 4h16v16H4zM8 4v6h8V4M8 20v-6h8v6',
 restore:'M3 11a9 9 0 1 1 2 7M3 5v6h6M12 7v5l3 2',
 shield:'M12 2l8 3v6q0 6-8 11-8-5-8-11V5zM9 11l2 2 4-4',
 right:'M9 6l6 6-6 6'};
 function icon(k){
  const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),path=document.createElementNS(ns,'path');
  svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');path.setAttribute('d',paths[k]);svg.append(path);return svg
 }
 const hero=node('div','summary252'),symbol=node('span','symbol252'),text=node('div'),stateTitle=node('strong','state252'),saved=node('small','last252');
 hero.append(symbol,text);$('who').before(hero);text.append($('who'),stateTitle,saved);
 stateTitle.setAttribute('role','status');
 const localCopy=sign.querySelector('p'),guestHint=sign.querySelector('p:last-of-type');
 localCopy.textContent=T('Wybierz konto Google, na którym masz wpisy. Historia lokalna pozostanie osobno.|Choose the Google account that holds your entries. Local history stays separate.|Виберіть обліковий запис Google зі своїми записами. Локальна історія залишиться окремо.');
 if(!cfg.google)localCopy.textContent=T('Po zalogowaniu historia lokalna pozostanie osobno.|Local history stays separate after sign-in.|Після входу локальна історія залишиться окремо.');
 guestHint.textContent=T('Zaszyfrowaną historię otworzysz kluczem odzyskiwania lub zaufanym urządzeniem.|Unlock encrypted history with your recovery key or a trusted device.|Відкрийте зашифровану історію ключем відновлення або довіреним пристроєм.');
 const head=node('h3','data252',T('Kopie i odzyskiwanie|Backups and recovery|Копії та відновлення'));
 const actions=node('div','actions252');signed.after(head,actions);
 const routes=node('div','routes252');$('synchronize').before(routes);
 function row(parent,id,k,title,subtitle,fn,existing){
  const b=existing||node('button',id);b.type='button';b.classList.add('route252');b.replaceChildren();
  const copy=node('span'),label=node('b',null,T(title)),sub=node('small',null,T(subtitle));
  copy.append(label,sub);b.append(icon(k),copy,icon('right'));parent.append(b);
  if(fn)b.onclick=fn;
  return {b,label,sub}
 }
 function leave(fn){if(!account.open||exiting||stopped||document.body.classList.contains('guarded'))return;account.close();fn()}
 const sync=row(routes,null,'sync','Synchronizacja|Sync|Синхронізація','Sprawdź zapis i połączenie|Check saves and connection|Перевірити запис та з’єднання',null,$('synchronize'));
 const secure=row(routes,'secure252','key','Szyfrowanie|Encryption|Шифрування','','',null);
 secure.b.onclick=()=>{
  const entry=$('openSecure182');
  if(!ownerId||!entry||entry.disabled||entry.hidden||window.E2EE182?.pending)return;
  leave(()=>entry.click())
 };
 const devices=row(routes,'devices252','phone','Zaufane urządzenia|Trusted devices|Довірені пристрої','Sprawdź dostęp do konta|Review account access|Перевірити доступ',()=>{if(window.Devices8?.available)leave(()=>Devices8.open())});
 const privacy=row(routes,'privacy252','shield','Ochrona danych|Data protection|Захист даних','Sprawdź ustawienia prywatności|Review privacy settings|Налаштування приватності',()=>leave(()=>$('privacyBtn').click()));
 function backup(section){
  if(!toolsReady||busy||recovering645||window.E2EE182?.locked||window.Temp8?.enabled)return;
  leave(()=>{panel('safe');if(!$('backup617').open)return;
   for(const id of ['create10','recover10','check10'])$(id).open=id===section;
   $(section).querySelector('summary').focus({preventScroll:true});$(section).scrollIntoView({block:'nearest'})
  })
 }
 row(actions,'create252','file','Utwórz kopię|Create backup|Створити копію','Zapisz zaszyfrowany plik|Save an encrypted file|Зберегти зашифрований файл',()=>backup('create10'));
 row(actions,'recover252','restore','Odzyskaj dane|Restore data|Відновити дані','Z pliku lub historii urządzenia|From a file or device history|З файлу або історії пристрою',()=>backup('recover10'));
 row(actions,'check252','shield','Sprawdź kopię|Check backup|Перевірити копію','Bez zastępowania wpisów|Keep existing entries|Без заміни записів',()=>backup('check10'));
 const exit=node('details','session252'),label=node('summary',null,T('Wyloguj się lub zmień konto|Sign out or switch account|Вийти або змінити обліковий запис'));
 const wipe=$('wipe26').closest('label'),note=signed.querySelector(':scope > p:last-child');
 signed.after(exit);exit.append(label,wipe,$('logout'),note);
 note.textContent=T('Po wylogowaniu wrócisz do danych lokalnych. Aby zmienić konto, zaloguj się ponownie. Zaznaczenie opcji powyżej usuwa z tego urządzenia pamięć offline konta.|Sign out to return to local data. Sign in again to switch accounts. The option above removes this account’s offline data from this device.|Після виходу ви повернетеся до локальних даних. Увійдіть знову для зміни облікового запису. Опція вище видаляє офлайн-дані облікового запису з пристрою.');
 const desc=node('p','offline252',T('Bez internetu możesz korzystać z lokalnych danych. Do logowania potrzebujesz połączenia.|Local data remains available offline. Connect to sign in.|Локальні дані доступні офлайн. Для входу потрібне з’єднання.'));
 sign.before(desc);
 const localDefault=()=>T('Zaloguj się, aby otworzyć historię konta.|Sign in to see your account history.|Увійдіть, щоб побачити історію облікового запису.');
 function refresh(){
  if(!account.open||account.hasAttribute('data-compare196'))return;
  const auth=!!ownerId,temp=!!window.Temp8?.enabled,v=window.E2EE182,locked=auth&&v?.locked;
  const [kind,title]=System612.stateSync(),entry=$('openSecure182');
  const last=System612.last252(auth);
  const mark=auth?'cloud':'phone';
  if(symbol.dataset.mark!==mark){symbol.dataset.mark=mark;symbol.replaceChildren(icon(mark))}
  hero.dataset.kind=kind;
  draw(stateTitle,locked?T('Dostęp zablokowany|Access locked|Доступ заблоковано'):auth?title:T('Dane tylko na tym urządzeniu|Data only on this device|Дані лише на цьому пристрої'));
  draw(saved,last?(auth?T('Ostatni potwierdzony zapis|Last confirmed upload|Останнє підтверджене завантаження'):T('Ostatni zapis|Last save|Останній запис'))+' · '+last:'');
  saved.hidden=!last||locked;
  desc.hidden=auth||navigator.onLine;
  info.hidden=!info.textContent||(!auth&&info.textContent===localDefault());
  actions.hidden=head.hidden=temp||locked||!toolsReady||recovering645;
  exit.hidden=!auth;
  if(temp){label.textContent=T('Zakończ sesję|End session|Завершити сеанс');wipe.hidden=note.hidden=true}
  if(!auth)return;
  const available=!!entry&&!entry.hidden&&!v?.pending;
  secure.b.hidden=!available;secure.b.disabled=!!entry?.disabled||!!v?.running;
  privacy.b.hidden=available||temp;
  devices.b.hidden=!window.Devices8?.available||temp;
  draw(secure.label,locked?T('Odzyskaj dostęp|Recover access|Відновити доступ'):v?.active?T('Szyfrowanie włączone|Encryption on|Шифрування ввімкнено'):T('Włącz szyfrowanie|Enable encryption|Увімкнути шифрування'));
  draw(secure.sub,locked?T('Zaufane urządzenie lub klucz|Trusted device or key|Довірений пристрій або ключ'):v?.active?T('Sprawdź klucz odzyskiwania|Check recovery key|Перевірити ключ відновлення'):T('Zabezpiecz historię w chmurze|Protect cloud history|Захистити історію у хмарі'));
  const protection=document.querySelector('[data-privacy179=cloudProtectionState]')?.textContent;
  if(protection)draw(privacy.sub,protection);
  sync.b.hidden=!!locked||!!conflictRow;
 }
 window.accountRefresh252=refresh;
 new MutationObserver(()=>{if(account.open){account.scrollTop=0;refresh()}}).observe(account,{attributes:true,attributeFilter:['open','data-compare196']});
 const observer=new MutationObserver(refresh);
 observer.observe(info,{childList:true,subtree:true,characterData:true});
 for(const el of [$('openSecure182'),$('devicesPrivacy8'),$('signed')])if(el)observer.observe(el,{attributes:true,attributeFilter:['disabled','hidden']});
 account.addEventListener('close',()=>{exit.open=false;$('wipe26').checked=false});
 for(const event of ['offline','online'])window.addEventListener(event,refresh);
 refresh()
});

;window.sheet253=(()=>{
 const T=s=>loc312(...s.split('|')),edit=$('edit'),form=$('form'),date=$('date');
 const el=(tag,c,txt='')=>{const x=document.createElement(tag);x.className=c;x.textContent=txt;return x};
 const btn=(c,txt,fn)=>{const b=el('button',c,txt);b.type='button';b.onclick=fn;return b};
 const icon=d=>'<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+d+'"/></svg>';
 const header=form.firstElementChild, native=date.closest('label'),pair=$('start').closest('.pair'),rates=$('rate').closest('.pair');
 const strip=el('div','strip253'),caption=btn('caption253','',()=>{native.hidden=!native.hidden;caption.setAttribute('aria-expanded',!native.hidden);if(!native.hidden)DateRoll667.refresh(date)});
 const title=el('span','');caption.innerHTML=icon('M5 5h14q2 0 2 2v13H3V7q0-2 2-2M7 3v4m10-4v4M3 10h18');caption.append(title);
 header.after(caption,strip);
 const more=el('details','more253'),summary=el('summary','',T('Więcej opcji|More options|Більше опцій'));
 more.append(summary);$('calc').before(more);
 const total=el('div','total253'),sum=el('b',''),durationText=el('strong','duration253');
 total.append(el('span','',T('Razem|Total|Разом')),sum);$('calc').after(total);
 pair.after(durationText);
 const update=x=>{for(const t of ['input','change'])x.dispatchEvent(new Event(t,{bubbles:true}))};
 let dirty=false,last='',slide=0,planMode=false;
 form.addEventListener('input',e=>{if(e.target!==date)dirty=true});
 function swipe(x,fn){
  let initial;
  x.addEventListener('pointerdown',e=>{if(e.isPrimary)initial=e.clientX});
  x.addEventListener('pointercancel',()=>initial=null);
  x.addEventListener('pointerup',e=>{if(initial==null)return;const d=e.clientX-initial;initial=null;if(Math.abs(d)>32){slide=Date.now()+300;fn(d<0?5:-5)}})
 }
 const shift=(d,i)=>{const x=new Date(d+'T12:00:00');x.setDate(x.getDate()+i);return iso(x)};
 const valid=d=>d>=date.min&&d<=date.max&&d.length===10;
 function days253(center){
  strip.replaceChildren();
  for(let i=-2;i<=2;i++){
   const d=shift(center,i),x=new Date(d+'T12:00:00'),lang=document.documentElement.lang||'pl';
   const b=btn('','',()=>{
    if(Date.now()<slide||!valid(d))return;
    if(d===date.value){days253(d);return}
    if(!editContext651&&!$('many60')?.open){
     if(!ask())return;
     Day254.from(b,()=>{edit.close();selected=d;render();Work30.pick253()});return
    }
    if(planMode&&d!==date.value&&!confirm(T('Zmienić datę rzeczywistej pracy dla tego planu?|Change the actual date of this planned shift?|Змінити фактичну дату цієї запланованої зміни?')))return;
    date.value=d;DateRoll667.refresh(date);update(date);
   });
   b.disabled=!valid(d);b.setAttribute('aria-pressed',String(d===date.value));b.setAttribute('aria-label',d);
   if(!b.disabled)b.append(el('span','',lang.startsWith('pl')?['Nd','Pn','Wt','Śr','Cz','Pt','Sb'][x.getDay()]:x.toLocaleDateString(lang,{weekday:'short'}).replace('.','')),el('b','',x.getDate()));
   strip.append(b)
  }
  strip.dataset.center=center
 }
 swipe(strip,n=>{const d=shift(strip.dataset.center,n);if(valid(d))days253(d)});
 more.addEventListener('toggle',()=>{if(!more.open&&$('many60').open)more.open=true});
 $('many60').addEventListener('click',e=>{if(e.target.closest('[data-day]'))dirty=true});
 function paint(){
  if(!edit.open)return;
  if(date.value!==last&&valid(date.value)){
   last=date.value;title.textContent=new Date(last+'T12:00:00').toLocaleDateString(document.documentElement.lang||'pl',{weekday:'long',day:'numeric',month:'long'});days253(last)
  }
  window.MyWork268?.refresh();total.hidden=durationText.hidden=true;$('calc').hidden=false;
  try{
   const r=current(),t=Payroll.term(Work30.work(),r.day);
   if($('many60')?.open)return;
   const ps=parts(r),n=ps.reduce((a,p)=>a+p.n,0);
   durationText.textContent=n%60?duration(n):n/60+T(' godz.| h| год');
   durationText.hidden=false;
   if($('rate').disabled||t?.gross)return;
   sum.textContent=money(ps.reduce((a,p)=>a+p.pay,r.tip)+($('mw268bonus')?amount('mw268bonus'):0)).replace(/[,.]00(?=\s)/,'');
   total.hidden=durationText.hidden=false;
   $('calc').hidden=r.b>=r.a&&!notice233(r)&&!$('calc').textContent.includes('⚠')&&!t
  }catch{}
 }
 const ask=()=>!dirty||confirm(T('Porzucić zmiany?|Discard changes?|Скасувати зміни?'));
 let y;
 header.onpointerdown=e=>{if(!e.target.closest('button')){y=e.clientY;header.setPointerCapture(e.pointerId)}};
 header.onpointercancel=()=>y=null;
 header.onpointerup=e=>{if(y!=null&&e.clientY-y>52&&ask())Day254.dismiss(edit);y=null};
 edit.addEventListener('cancel',e=>{e.preventDefault();if(ask())Day254.dismiss(edit)});
 header.querySelector('.close').addEventListener('click',e=>{e.preventDefault();e.stopImmediatePropagation();if(ask())Day254.dismiss(edit)},true);
 function jump(fn){if(ask()){const d=date.value;edit.close();if(valid(d)){selected=d;render()}fn()}}
 function open(r,plan){
  if(!more.dataset.ready){
   more.dataset.ready='1';more.append($('only50').parentElement,$('many60'),btn('','',()=>jump(()=>Work30.dayMenu())),btn('','',()=>jump(()=>Work30.shortcuts253())));
   more.children[3].textContent=T('Opcje dnia|Day options|Параметри дня');more.children[4].textContent=T('Wszystkie skróty|All shortcuts|Усі ярлики');
   $('many60').addEventListener('toggle',paint);
   rates.classList.add('rates253');pair.classList.add('wheels253');
   for(const [id,d] of [['rate','M4 6a8 3 0 1 0 16 0a8 3 0 1 0-16 0M4 6v12a8 3 0 0 0 16 0V6M4 12a8 3 0 0 0 16 0'],['tip','M12 12L6 6a3 3 0 0 1 6-2a3 3 0 0 1 6 2Z M2 15h5l4 2h5l4-2q3 0 1 3l-8 4-7-2H2']]){
    const x=$(id),l=x.closest('label'),a=el('span','ico253');a.innerHTML=icon(d);x.before(a);
    const unit=el('span','unit253',id==='rate'?T('zł/h|PLN/h|зл/год'):T('zł|PLN|зл'));x.after(unit)
   }
  }
  native.hidden=true;caption.setAttribute('aria-expanded','false');dirty=false;last='';planMode=!!plan;
  const w=Work30.work(),tipLabel=$('tip').closest('label');
  tipLabel.hidden=!(r?.tip||ui3().on.includes('tips')||w.delivery50?.on||w.card655?.metrics?.includes('tips'));
  let reveal=$('showTip253');
  if(!reveal){reveal=btn('',T('Dodaj napiwek|Add a tip|Додати чайові'),()=>{tipLabel.hidden=false;reveal.hidden=true;$('tip').focus()});reveal.id='showTip253';more.insertBefore(reveal,more.children[3])}
  reveal.hidden=!tipLabel.hidden;
  more.open=pair.hidden;more.lastChild.hidden=masked;more.children[4].hidden=masked;
  if(!r&&!plan)$('title').textContent=T('Dodaj pracę|Add shift|Додати зміну');
  form.querySelector(':scope > .primary').textContent=T('Zapisz|Save|Зберегти');
  window.MyWork268?.mount(r);edit.scrollTop=0;paint();Day254.enter()
 }
 return {open,paint}
})();

;window.Day254=(()=>{
 const T=s=>loc312(...s.split('|')),edit=$('edit');
 const make=(tag,c,txt='')=>{const el=document.createElement(tag);el.className=c;el.textContent=txt;return el};
 const d=make('dialog','');d.id='day254';d.setAttribute('aria-label',T('Karta dnia|Day card|Картка дня'));document.body.append(d);
 const box=make('div','box254');d.append(box);
 let origin,anchor,stamp,focusDay,plan266;
 const date276=new Intl.DateTimeFormat(appLang312,{weekday:'short',day:'numeric',month:'long'});
 const motion=()=>UI274.motion()&&!!d.animate;
 function from(target,fn){
  const r=target?.getBoundingClientRect();
  const point=r?.width&&r.height?{x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height}:null;
  run(point,fn)
 }
 function run(point,fn){
  origin=point;
  try{
   fn();
   const panel=edit.open?edit:$('work30')?.open&&$('p30day')?.getClientRects().length?$('work30'):null;
   if(panel&&point)pop(panel,point)
  }finally{origin=null}
 }
 const active=new WeakMap();
 function pop(el,a,back=false){
  if(!a||!motion()){if(back)el.close();return}
  active.get(el)?.cancel();
  const r=el.getBoundingClientRect(),dx=a.x-r.left-r.width/2,dy=a.y-r.top-r.height/2;
  const tiny={opacity:0.16,transform:'translate('+dx+'px,'+dy+'px) scale('+Math.min(.5,a.w/r.width)+','+Math.min(.5,a.h/r.height)+')',transformOrigin:'50% 50%'};
  const full={opacity:1,transform:'none',transformOrigin:'50% 50%'};
  const animation=el.animate(back?[full,tiny]:[tiny,full],{duration:back?175:265,easing:back?'cubic-bezier(.45,0,.8,.42)':'cubic-bezier(.18,.84,.25,1)'});
  active.set(el,animation);
  if(back)animation.onfinish=()=>{if(active.get(el)===animation&&el.open)el.close()}
 }
 function dismiss(el){
  const a=el===d?anchor:el===edit?focusDay:null;
  if(!a||!motion())el.close();else pop(el,a,true)
 }
 for(const el of [edit,d]){
  el.addEventListener('close',()=>{if(!el.open){active.get(el)?.cancel();active.delete(el);if(el===edit)focusDay=null;else{box.replaceChildren();anchor=null;plan266=null}}})
 }
 function locate(){
  if(!d.open)return;
  const W=innerWidth,H=innerHeight,a=anchor||{x:W/2,y:H/2,w:0,h:0};
  d.style.maxHeight=Math.max(80,H-32)+'px';
  const w=d.offsetWidth,h=d.offsetHeight;
  const edge=Math.min(20,(W-w)/2),x=Math.min(Math.max(edge,a.x-w/2),W-w-edge);
  const below=a.y+a.h/2+13,above=a.y-a.h/2-h-13;
  let y=below+h<=H-96||above<14&&below+h<=H-14?below:above>=14?above:Math.max(14,Math.min(H-14-h,a.y-h/2));
  d.style.top=y+'px';d.style.left=x+'px';
  d.style.setProperty('--pin',Math.max(22,Math.min(w-22,a.x-x))+'px');
  d.dataset.side=!anchor?'':y===below?'down':y===above?'up':'';
  if(anchor)d.style.setProperty('--spot',a.x+'px '+a.y+'px')
 }
 const stale=()=>busy||exiting||masked||state.rev!==stamp||!!plan266&&(plan266.state!==state||plan266.day!==selected||plan266.owner!==accountSuffix())||document.body.matches('.locked191,.guarded');
 function go(fn){
  if(!d.open)return;
  if(stale()){d.close();return}
  const a=anchor;d.close();run(a,fn)
 }
 const button=(label,cls,fn)=>{const b=make('button',cls,label);b.type='button';b.onclick=()=>go(fn);return b};
 const price=n=>money(n).replace(/[.,]00(?=\s)/,'');
 function planned(p,enter,change,absence){
  if(masked||busy||d.open)return;
  plan266={state,day:selected,owner:accountSuffix()};anchor=origin;stamp=state.rev;box.replaceChildren();
  const date=date276.format(new Date(selected+'T12:00:00'));
  const item=make('div','item254'),when=clock(p.a)+' – '+clock(p.b)+(p.b<p.a?' (+1)':'');
  item.append(make('strong','line254',T('Plan|Plan|План')+' · '+when),make('small','sub254',date));
  const actions=make('div','actions254');
  actions.append(button(T('Zmień plan|Edit plan|Змінити план'),'',change));
  if(absence)actions.append(button(T('Nieobecność|Absence|Відсутність'),'',absence));
  const cta=button(T('Potwierdź godziny|Confirm hours|Підтвердити години'),'primary',enter);
  cta.style.width='100%';cta.style.marginTop='10px';box.append(item,cta,actions);
  d.showModal();d.scrollTop=box.scrollTop=0;locate();pop(d,anchor)
 }
 function card(rows,more){
  plan266=null;
  if(masked||busy||d.open)return;
  anchor=origin;stamp=state.rev;box.replaceChildren();
  let dateLabel=date276.format(new Date(selected+'T12:00:00')).replace('.', '');
  dateLabel=dateLabel[0].toLocaleUpperCase(appLang312)+dateLabel.slice(1);
  const multiple=rows.length>1;
  const fixed=Driver15.fixedDay(selected)||Work30.summary().fixed;
  const editLabel=T('Edytuj|Edit|Змінити');
  if(multiple)box.append(make('strong','heading254',dateLabel+' · '+duration(rows.reduce((n,p)=>n+p.n,0))));
  for(const p of rows){
   const item=make('div','item254'),line=make('div','line254'),sub=make('div','sub254');
   const time=p.r.only50?T('Czas pracy|Duration|Час роботи'):clock(p.a)+' – '+clock(p.b);
   line.append(make('strong','',time));
   const can=!fixed&&p.mode==='hour'&&Number.isFinite(p.value);
   const bonus=Payroll.bonus284(p);
   if(can)line.append(make('b','price254',price(Payroll.piecePay284(p)+(p.gross?0:p.tip))+(p.gross?T(' brutto| gross| брутто'):'')));
   sub.append(make('span','',(multiple?'':dateLabel+' · ')+(p.n%60?duration(p.n):p.n/60+T(' godz.| h| год'))));
   if(p.tip)sub.append(make('span','',(can&&!p.gross?T('w tym |incl. |з них '):'')+price(p.tip)+T(' napiwków| tips| чайових')));
   item.append(line,sub);
   if(bonus)item.append(make('small','night254',(can&&!p.gross?T('W tym dodatek|Includes bonus|З них доплата'):T('Osobno dodatek netto|Separate net bonus|Окрема доплата нетто'))+' · '+price(bonus)));
   if(p.r.day!==selected||p.r.b<p.r.a)item.append(make('small','night254',T('Cała zmiana|Full shift|Уся зміна')+' · '+p.r.day+' · '+clock(p.r.a)+' – '+clock(p.r.b)));
   if(multiple)item.append(button(editLabel,'rowEdit254',()=>openEdit(p.r,{rev:stamp})));
   box.append(item)
  }
  const actions=make('div','actions254');
  if(!multiple){
   const b=button(editLabel,'primary',()=>openEdit(rows[0].r,{rev:stamp}));
   b.insertAdjacentHTML('afterbegin','<svg aria-hidden="true" width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 20l5-1L21 7l-4-4L5 15zM14 6l4 4"/></svg>');actions.append(b)
  }
  actions.append(button('＋ '+T('Dodaj zmianę|Add shift|Додати зміну'),multiple?'primary':'',()=>openEdit(undefined,{rev:stamp})));
  const options=button('•••','opts254',more);options.setAttribute('aria-label',T('Opcje dnia|Day options|Параметри дня'));actions.append(options);box.append(actions);
  d.showModal();d.scrollTop=box.scrollTop=0;locate();pop(d,anchor)
 }
 d.addEventListener('cancel',e=>{e.preventDefault();dismiss(d)});
 d.addEventListener('click',e=>{if(e.target===d)dismiss(d)});
 window.addEventListener('resize',()=>{if(d.open)d.close()});
 document.addEventListener('visibilitychange',()=>{if(document.hidden&&d.open)d.close()});
 new MutationObserver(()=>{if(d.open&&stale())d.close()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 return {from,card,planned,dismiss,enter(){focusDay=origin;edit.toggleAttribute('data-date254',!!origin);
 edit.removeAttribute('data-pin268');edit.style.removeProperty('--top268');
 if(origin&&edit.classList.contains('mine268')){
  const h=edit.offsetHeight,up=origin.y-origin.h/2-h-12,below=origin.y+origin.h/2+12;
  if(up>=10||below+h<=innerHeight-12){
   edit.style.setProperty('--h268',h+'px');edit.dataset.pin268=up>=10?'up':'down';edit.style.setProperty('--top268',(up>=10?up:below)+'px');
   edit.style.setProperty('--x268',Math.max(24,Math.min(edit.offsetWidth-24,origin.x-edit.getBoundingClientRect().left))+'px')
  }
 }},refresh(){if(d.open&&(stale()||!plan266&&!days[selected]?.length))d.close()}}
})();

;window.MyWork268=(()=>{
 const modal=$('edit');
 const unpin=()=>modal.removeAttribute('data-pin268');
 modal.addEventListener('click',e=>{if(e.target.closest('summary,.caption253,.clock268'))unpin()});
 window.addEventListener('resize',unpin);
 modal.addEventListener('close',()=>{if(!modal.open){draft=null;unpin()}});
 const T=s=>loc312(...s.split('|')),title=T('Moja praca|My work|Моя робота');
 const L={jobs:T('Zlecenia|Jobs|Замовлення'),km:T('Kilometry|Kilometres|Кілометри'),stop:T('Postoje|Stops|Зупинки'),trips:T('Kursy|Trips|Рейси'),orders:T('Dostawy|Deliveries|Доставки'),tip:T('Napiwki|Tips|Чайові'),bonus:T('Dodatek za zlecenia|Job bonus|Доплата за замовлення'),hours:T('Godziny|Hours|Години')};
 const tow=['jobs','km','stop','bonus'],food=['trips','orders','tip'];
 const fields=()=>Work30.work().fields268??[...(state.look.driver15?.on?tow:[]),...(Work30.work().delivery50?.on?food:[])];
 const label=()=>fields().slice(0,3).map(k=>L[k]).join(' · ')||T('Godziny · Dostosuj wpis|Hours · Customize entry|Години · Налаштувати запис');
 const error=()=>Error(T('Sprawdź wartości i zakresy pól.|Check the field values and limits.|Перевірте значення полів.'));
 const stale=()=>Error(T('Dane się zmieniły. Otwórz ponownie.|Data changed. Reopen.|Дані змінилися. Відкрийте знову.'));
 const node=(tag,text='',cls='')=>{const x=document.createElement(tag);x.textContent=text;x.className=cls;return x};
 const btn=(text,fn,cls)=>{const b=node('button',text,cls);b.type='button';b.onclick=fn;return b};
 const icons=['M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0M12 6v6l4 2','M3 7h18v13H3zM8 7V4h8v3M3 12h18','M20 9V5H3v15h17v-5M20 9H14v6h7V9Z'];
 function heading(i,text){
  const h=node('span','','heading268');
  h.innerHTML='<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';
  h.append(text);return h
 }
 function setup(){
  if(masked||busy)return;
  const start=state,owner=accountSuffix(),d=node('dialog');d.id='setup268';d.setAttribute('aria-label',title);
  const h=heading(1,title);h.append(btn('×',()=>d.close()));d.append(h,node('p',T('Co zapisujesz na zmianie?|What do you log on a shift?|Що записуєте за зміну?')));
  const presets=node('div','','presets268'),checks=new Map();
  for(const [text,keys] of [[L.hours,[]],[T('Laweta|Tow truck|Евакуатор'),tow],[T('Dostawy|Delivery|Доставка'),food]]){
   const b=btn(text,()=>{for(const [k,c] of checks)c.checked=keys.includes(k);sync()});b.keys=keys;presets.append(b)
  }
  function sync(){for(const b of presets.children)b.setAttribute('aria-pressed',[...checks].every(([k,c])=>c.checked===b.keys.includes(k)))}
  d.append(presets);
  for(const k of [...tow,...food]){
   const l=node('label',L[k]),x=node('input');x.type='checkbox';x.checked=fields().includes(k);x.onchange=sync;x.dataset.key=k;checks.set(k,x);l.append(x);d.append(l)
  }
  sync();
  const valid=()=>state===start&&owner===accountSuffix()&&!masked&&!exiting&&!busy;
  for(const [text,fn] of [[T('Pojazdy i stawki|Vehicles and rates|Авто й ставки'),()=>Driver15.settings()],[T('Dziennik pojazdu|Vehicle log|Журнал авто'),()=>Driver15.edit()],[T('Historia pojazdów|Vehicle history|Історія авто'),()=>Driver15.history()],[T('Dziennik dostaw|Delivery log|Журнал доставок'),()=>Delivery50.details()],[T('Stawki dostaw|Delivery rates|Тарифи доставки'),()=>Delivery50.settings()]].filter((_,i)=>i<3?state.look.driver15?.on:Work30.work().delivery50?.on)){
   d.append(btn(text+' ›',()=>{d.close();if(valid())fn()},'link268'))
  }
  d.append(btn(T('Gotowe|Done|Готово'),()=>{
   if(!valid()){d.close();return alert(stale().message)}
   const f=[...checks].filter(([,c])=>c.checked).map(([k])=>k);
   const w={...Work30.work(),fields268:f},look={...state.look,work30:w};
   if(f.includes('jobs')||f.includes('km')){
    look.driver15=look.driver15?{...look.driver15,on:true}:{on:true,active:'v1',cars:[{id:'v1',name:T('Pojazd|Vehicle|Авто'),rates:{km:0,job:0,base:0,pct:0}}],logs:{}}
   }
   if(f.includes('trips')||f.includes('orders'))w.delivery50={...(w.delivery50||Delivery50.defaults()),on:true};
   save({look},d,selected,'',null,null,()=>Work30.openCentre130())
  },'primary'));
  document.body.append(d);d.onclose=()=>d.remove();d.showModal()
 }
 function day(d){
  const x=state.look.driver15,c=Work30.work().delivery50,car=x?.cars.find(v=>v.id===x.active),key=x?.active+'_'+d,r=x?.logs[key],log=c?.logs[d];
  const a=log?Delivery50.sum(log):{};
  return {x,c,car,key,r,log,jobs:r?.n||0,km:r?.distance268??(r?.b==null?0:r.b-r.a),trips:a.trips||0,orders:a.orders||0}
 }
 function line(d){
  if(masked||!fields().length)return '';
  const a=day(d);
  return fields().filter(k=>a[k]>0&&typeof a[k]==='number').slice(0,2).map(k=>L[k]+' '+a[k]).join(' · ')
 }
 let draft,quick=false;
 function shortcut(){
  if(masked||selected!==iso(new Date())||state.look.marks32?.[selected])return;
  const f=fields(),k=f.includes('jobs')?'jobs':f.includes('trips')?'trips':null;
  if(!k)return;
  const minute=new Date().getHours()*60+new Date().getMinutes(),rows=days[selected]||[],plans=Work30.work().plans.filter(p=>p.day===selected);
  if([...rows,...plans].length&&![...rows,...plans].some(p=>p.a<=minute&&(p.b<p.a||minute<p.b)))return;
  return {k,heading:k==='jobs'?T('Dodaj zlecenie|Add job|Додати замовлення'):T('Dodaj kurs|Add trip|Додати рейс'),desc:Work30.work().name+' · '+L[k]+' '+day(selected)[k]}
 }
 function enter(target,fast=false){
  if(masked||busy)return;
  const rows=days[selected]||[];
  Day254.from(target,()=>{
   if(rows.length>1||rows.length&&rows[0].r.day!==selected)return Work30.pick253();
   quick=fast&&shortcut()?.k;
   try{if(rows.length)openEdit(rows[0].r);else Work30.pick253(true)}finally{quick=false}
  })
 }
 function mount(row){
  const edit=$('edit'),rates=edit.querySelector('.rates253'),pair=edit.querySelector('.wheels253'),form=$('form');
  for(const v of form.querySelectorAll('.group268'))v.replaceWith(...v.querySelectorAll('[data-orig268]'));
  draft=null;edit.classList.remove('mine268');
  const f=fields();
  if(!f.length&&!row?.stop268&&!row?.bonus268)return;
  edit.classList.add('mine268');
  const group=(i,t,before)=>{
   const g=node('details','','group268 g'+i);g.open=true;const h=node('summary');h.append(heading(i,t));g.append(h);before.before(g);return g
  };
  const time=group(0,L.hours,pair),activities=group(1,T('Czynności|Activities|Дії'),rates),fin=group(2,T('Finanse|Finances|Фінанси'),rates);
  const move=(g,v)=>{v.dataset.orig268='';g.append(v)};
  move(time,$('hh50').closest('.pair'));move(time,pair);move(time,edit.querySelector('.duration253'));move(fin,rates);
  const tip=$('tip').closest('label');tip.hidden=!(row?.tip||f.includes('tip'));$('showTip253').hidden=!tip.hidden;
  const compact=btn('',()=>{time.classList.add('expanded268');$('start').focus({preventScroll:true})},'clock268');
  time.append(compact);
  const d=$('date').value,a=day(d),inputs=new Map();
  if(a.log&&Delivery50.sum(a.log).tip)fin.append(node('small',T('W dzienniku dostaw już zapisano napiwki. Wpisz tylko dodatkowe.|Delivery tips already logged. Only enter additional tips.|Чайові вже записані в журналі. Введіть лише додаткові.')));
  draft={d,a,inputs,state,owner:accountSuffix(),row,compact,time};
  refresh();
  function field(k,v,g,unit='',max=9999){
   const l=node('div','','row268'),name=node('label',L[k]),wrap=node('div'),input=node('input');
   input.id='mw268'+k;name.htmlFor=input.id;input.inputMode=k==='bonus'?'decimal':'numeric';input.value=v;input.autocomplete='off';
   inputs.set(k,{input,max,v});l.append(name,wrap);g.append(l);
   const step=n=>{const b=btn(n===1?'+':'−',()=>{input.value=Math.max(0,Math.min(max,(Number(input.value)||0)+n));input.dispatchEvent(new Event('input',{bubbles:true}))});b.setAttribute('aria-label',L[k]+' '+b.textContent);return b};
   if(unit)wrap.append(input,node('span',unit));else wrap.append(step(-1),input,step(1));
   if(quick===k&&v<max){input.value=v+1;input.dispatchEvent(new Event('input',{bubbles:true}))}
  }
  for(const k of ['jobs','km','trips','orders'])if(f.includes(k))field(k,a[k],activities,k==='km'?'km':'',k==='km'?99999999:Math.max(a[k],9999));
  if(f.includes('stop')||row?.stop268)field('stop',row?.stop268||0,activities);
  if(f.includes('bonus')||row?.bonus268)field('bonus',(row?.bonus268||0)/100,fin,'zł',99999.99);
  activities.hidden=activities.children.length===1;
  if(f.includes('jobs')||f.includes('km')||f.includes('trips')||f.includes('orders'))activities.append(node('small',T('Liczniki dzienne|Daily counters|Лічильники за день')+(f.some(k=>['jobs','km'].includes(k))&&a.car?' · '+a.car.name:'')));
  form.querySelector(':scope > .primary').textContent=T('Zapisz zmianę|Save shift|Зберегти зміну')
 }
 function refresh(){
  if(!draft)return;
  const {compact,time,inputs}=draft;
  compact.hidden=$('start').disabled;
  compact.textContent=$('start').disabled?($('hh50').value||0)+' h '+($('mm50').value||0)+' min':$('start').value+' → '+$('end').value;
  const d=$('date').value;
  if(d!==draft.d&&validDate(d)&&draft.state===state){
   const next=day(d);
   for(const [k,o] of inputs)if(['jobs','km','trips','orders'].includes(k)){
    if(Number(o.input.value)!==o.v)return
   }
   for(const [k,o] of inputs)if(['jobs','km','trips','orders'].includes(k))o.input.value=o.v=next[k];
   draft.a=next;draft.d=d
  }
 }
 function commit(change,r){
  if(!draft)return;
  const {a,inputs,d,row}=draft;
  if(draft.state!==state||draft.owner!==accountSuffix())throw stale();
  const delta={};
  for(const [k,{input,max,v}] of inputs){
   const s=input.value.trim().replace(',','.')||'0';
   if(!(k==='bonus'?/^\d{1,5}(\.\d{1,2})?$/:/^\d+$/).test(s)||Number(s)>max)throw error();
   const n=Number(s);
   if(k==='stop'||k==='bonus'){if(n)r[k+'268']=Math.round(n*(k==='bonus'?100:1));continue}
   if(n!==v)delta[k]=n-v
  }
  if(!Object.keys(delta).length)return;
  if(d!==r.day)throw Error(T('Otwórz liczniki dla wybranego dnia.|Reopen counters for the selected date.|Відкрийте лічильники для обраної дати.'));
  const look=change.look={...(change.look||state.look)};
  if(delta.jobs||delta.km){
   if(!a.car)throw error();
   const x=look.driver15=structuredClone(a.x),v=x.logs[a.key]??=Driver15.blank(x,a.car,d);
   if(delta.jobs){
    const c=v.counts||[0,0,0,v.n];c[3]+=delta.jobs;
    if(c[3]<0)throw Error(T('Zmień zlecenia z kategorią w dzienniku pojazdu.|Edit classified jobs in vehicle log.|Змініть категорії в журналі авто.'));
    v.counts=c;v.n+=delta.jobs
   }
   if(delta.km){
    const length=a.km+delta.km;
    if(length<v.empty)throw error();
    if(v.b===null){v.distance268=length;if(!a.r)v.a=null}
    else {v.b=v.a+length;if(v.b>99999999)throw error()}
   }
  }
  if(delta.trips||delta.orders){
   const w=look.work30={...(look.work30||Work30.work())},c=w.delivery50=structuredClone(a.c||Delivery50.defaults()),l=c.logs[d]??=Delivery50.blank();
   for(const [k,i] of [['trips',1],['orders',2]]){
    let n=delta[k]||0;
    for(let j=l.events.length-1;n<0&&j>=0;j--){
     const e=l.events[j],take=Math.min(e[i],-n);if(!take)continue;
     if(i===2)e[5]-=Math.round(e[5]*take/e[2]);e[i]-=take;n+=take;
     if(!e.slice(1).some(Boolean))l.events.splice(j,1)
    }
   }
   const trips=Math.max(0,delta.trips||0),q=Math.max(0,delta.orders||0);
   if(l.events.length+trips+Math.ceil(q/9999)>5000)throw error();
   for(let j=0;j<trips;j++)l.events.push([-1,1,0,0,0,0]);
   for(let j=0;j<q;j+=9999){
    const orders=Math.min(q-j,9999);
    l.events.push([-1,0,orders,0,0,orders*c.per])
   }
  }
 }
 return {title,setup,label,fields,line,shortcut,enter,mount,commit,refresh}
})();

;window.Notices269=(()=>{
 const T=s=>loc312(...s.split('|')),d=$('tools'),E=(tag,cls='',txt='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=txt;return n};
 const B=(id,text,fn,cls='')=>{const b=E('button',cls,text);b.type='button';b.dataset.n=id;b.onclick=fn;return b};
 const icons=['M3 7h18v13H3zM8 7V4h8v3M3 12h18','M20 9V6H3v14h17v-5M4 6l13-4 1 4M20 9h-6v6h7V9Z','M20 12a8 8 0 1 1-8-8M16 12a4 4 0 1 1-4-4M12 12l9-9m-4 4V3m0 4h4','M10 2h4l.6 2.6 2 .8 2.3-1.3 2.7 3-1.5 2 .8 2 2 .4v3l-2.4.4-.8 2 1.2 2-2.7 2.6-2-1.4-2 .7-.5 2h-3.5l-.6-2-2-.8-2 1-2.6-2.6 1.3-2.1-.9-2-2-.4v-3l2.2-.5.9-2-1.2-2 2.8-2.6 2 1.3 2-.8zM16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0','M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 6v6l4 2','M3 5h18v16H3zM7 3v4m10-4v4M3 10h18'];
 function icon(i){const n=E('span','i269');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+icons[i]+'"/></svg>';return n}
 const cats=[['Praca|Work|Робота','Godziny i grafik|Hours and schedule|Години та графік'],['Finanse|Finances|Фінанси','Wypłaty i rozliczenia|Pay and statements|Виплати та розрахунки'],['Postępy|Progress|Прогрес','Cele i Passport|Goals and Passport|Цілі й Passport'],['Aplikacja|App|Застосунок','Kopie i aktualizacje|Backups and updates|Копії та оновлення']];
 const names={daily:'Zapis godzin|Log hours|Запис годин',plan:'Grafik|Schedule|Графік',driver:'Kierowca|Driver|Водій',payday:'Wypłata|Payday|Виплата',summary:'Podsumowania|Summaries|Підсумки',goal:'Cele|Goals|Цілі',passport:'Passport|Passport|Passport',copy:'Kopie zapasowe|Backups|Резервні копії',updates:'Aktualizacje|Updates|Оновлення',device:'Powiadomienia telefonu|Device notifications|Сповіщення телефону'};
 const off=T('Wyłączone|Off|Вимкнено'),on=T('Włączone|On|Увімкнено'),saveText=T('Zapisz|Save|Зберегти'),saved=T('Zapisano|Saved|Збережено'),inside=T('W otwartej aplikacji|In the open app|У відкритому застосунку'),phone=T('Na telefonie|On this device|На телефоні');
 const title=T('Powiadomienia|Notifications|Сповіщення'),weekday=T('Pn Wt Śr Cz Pt So Nd|Mo Tu We Th Fr Sa Su|Пн Вт Ср Чт Пт Сб Нд').split(' ');
 const host=E('div','n269'),page=E('div','page269'),head=E('div','bar269'),caption=E('strong','',title);
 const back=B('back','‹',()=>leave(false)),exit=B('exit','×',()=>leave(true));
 back.setAttribute('aria-label',T('Wróć|Back|Назад'));exit.setAttribute('aria-label',T('Zamknij|Close|Закрити'));
 head.append(back,caption,exit);host.append(head,page);d.append(host);
 let generation=0,scope,owner,cat=-1,key='',dirty=false,waiting=false,ready=false,loading=false,driver=null;
 const valid=()=>d.open&&owner===ownerId&&scope===db&&!exiting&&!stopped;
 const alertTxt=T('Porzucić niezapisane zmiany?|Discard unsaved changes?|Відкинути незбережені зміни?');
 function leave(close){
  if(waiting||dirty&&!confirm(alertTxt))return;
  if(close||!key)return d.close();
  const old=key;key='';dirty=false;reset();tiles();if(ready)reload();page.querySelector('[data-n="'+old+'"]')?.focus({preventScroll:true})
 }
 function reset(){
  if(driver){$('pushOptions').append(driver);driver=null}
  $('awards615').open=false;d.classList.remove('aw269');d.scrollTop=0
 }
 d.addEventListener('cancel',e=>{if(d.classList.contains('v269')){e.preventDefault();leave(false)}});
 d.addEventListener('close',()=>{if(d.open)return;generation++;reset();page.replaceChildren();$('pushOptions').replaceChildren();d.classList.remove('v269');scope=null;owner=null;tick()});
 function animate(n=page,from=7){
  if(!n.animate||matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='0'||document.body.dataset.power41==='0')return;
  n.animate([{opacity:.25,transform:'translateY('+from+'px)'},{opacity:1,transform:'none'}],{duration:210,easing:'cubic-bezier(.2,.8,.2,1)'})
 }
 function frame(text){
  page.onchange=null;caption.textContent=text;back.hidden=!key;exit.hidden=!!key;page.replaceChildren();d.scrollTop=0
 }
 async function reload(message=''){
  const stamp=++generation;loading=true;ready=false;
  if(!key&&cat>=0)list(message);
  await loadPush31();
  if(!valid()||stamp!==generation)return;
  loading=false;ready=!!$('on31');if(!key&&cat>=0)list(message)
 }
 function open(id){
  if(d.open)return;
  back.disabled=page.inert=false;scope=db;owner=ownerId;dirty=waiting=ready=false;key='';cat=-1;
  d.classList.add('v269');d.setAttribute('aria-label',title);
  for(const n of d.querySelectorAll(':scope>details'))n.open=false;
  tiles();d.showModal();d.scrollTop=0;animate(host,-12);window.bellState615?.();reload()
 }
 function tiles(){
  frame(title);
  const intro=E('p','intro269',T('Wybierz, o czym i kiedy Fajranto ma Ci przypominać.|Choose what Fajranto reminds you about and when.|Виберіть, про що й коли Fajranto має нагадувати.'));
  const grid=E('div','tiles269'),rows=E('div','rows269');page.append(intro,grid,rows);
  cats.forEach(([a,b],i)=>{
   const tile=B('cat'+i,'',()=>{
    if(!valid())return;
    const rects=[...grid.children].map(c=>c.getBoundingClientRect());cat=cat===i?-1:i;sync();list();
    [...grid.children].forEach((c,j)=>animate(c,rects[j].top-c.getBoundingClientRect().top));animate(rows)
   },'tile269');
   tile.append(icon(i),E('b','',T(a)),E('small','',T(b)));grid.append(tile)
  });
  function sync(){
   intro.hidden=cat>=0;grid.classList.toggle('compact269',cat>=0);
   [...grid.children].forEach((b,i)=>b.setAttribute('aria-expanded',String(cat===i)))
  }
  sync();list()
 }
 const pending283Text=()=>ready&&$('on31')?.dataset?.draft283?T('To wybór z kreatora. Do potwierdzenia nadal obowiązują poprzednie ustawienia telefonu.|These are setup choices. Your previous phone settings apply until you confirm.|Це вибір із майстра. До підтвердження діють попередні налаштування телефона.'):'';
 const local=()=>settings.daily269||{daily:false,time:'23:15',days:[1,2,3,4,5,6,0],missing:true};
 const planText=v=>v?v+' '+T('min przed zmianą|min before shift|хв до зміни'):off;
 const intervalLabel=i=>({1:T('Codziennie|Daily|Щодня'),7:T('Co tydzień|Weekly|Щотижня'),30:T('Co miesiąc|Monthly|Щомісяця'),0:off})[i];
 const backupLabel=i=>i===30?T('Co 30 dni|Every 30 days|Кожні 30 днів'):intervalLabel(i);
 function data(){
  if(!ready)return owner?null:structuredClone(local());
  const x={time:$('time31').value,days:[...$('week31').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.day)};
  for(const k in fields31)x[k]=$('opt31'+k).checked;
  return x
 }
 function list(message=''){
  const rows=page.querySelector('.rows269');if(!rows)return;
  rows.replaceChildren();if(cat<0)return;
  const p=data(),summary=p?[p.weekly&&intervalLabel(7),p.monthly&&intervalLabel(30)].filter(Boolean).join(' · '):'';
  const status=loading?'…':T('Sprawdź dostęp|Check access|Перевірте доступ');
  const descriptions={daily:p?.daily?(p.days.length===7?intervalLabel(1):p.days.map(i=>weekday[(i+6)%7]).join(' '))+' · '+p.time:off,plan:planText(settings.lead269),driver:phone,payday:p?.payday?fields31.payday:off,summary:summary||off,goal:p?.goal?fields31.goal:off,passport:T('Osiągnięcia i nagrody|Achievements and rewards|Досягнення й нагороди'),copy:backupLabel(settings.interval),updates:p?.updates?on:off,device:ready?($('off31').hidden?off:on):status};
  const keys=[['daily','plan',...($('driverPush19')?['driver']:[])],['payday','summary'],['goal','passport'],['copy','updates','device']][cat];
  const draft=pending283Text();if(draft)rows.append(E('small','status269',draft));
  for(const k of keys){
   const push=!['copy','plan','passport'].includes(k)&&!(k==='daily'&&!owner);
   const b=B(k,'',()=>{if(valid())detail(k)},'line269'),s=E('span');
   s.append(E('b','',T(names[k])),E('small','',push&&!p?status:descriptions[k]));
   b.append(icon(k==='daily'?4:k==='plan'?5:cat),s,E('span','','›'));b.disabled=loading&&push;rows.append(b)
  }
  if(message){const s=E('small','status269',message);s.setAttribute('role','status');rows.append(s)}
 }
 function check(text,v,fn){
  const n=E('label','check269',text),c=E('input');c.type='checkbox';c.checked=!!v;c.onchange=()=>{dirty=true;fn(c.checked)};n.append(c);return n
 }
 function detail(k){
  key=k;dirty=false;frame(T(names[k]));animate(page);back.focus({preventScroll:true});
  const p=data(),note=t=>page.append(E('p','note269',t)),error=E('p','error269');error.setAttribute('role','alert');
  const buttons=E('div','buttons269');
  function locked(v){waiting=v;back.disabled=v;page.inert=v}
  async function submit283(button){
   const stamp=generation;
   locked(true);
   try{
    const ok=await $(button).onclick();
    if(stamp!==generation||!valid()||key!==k)return;
    const message=$('result31')?.textContent;
    if(!ok)return failed(message||$('pushStatus').textContent);
    const disabled=$('off31').hidden;
    done(message||saved);
    if(disabled)reload(message)
   }catch{
    if(stamp===generation&&valid()&&key===k)failed(T('Nie potwierdzono zmiany. Sprawdź połączenie i spróbuj ponownie.|Change not confirmed. Check your connection and retry.|Зміну не підтверджено. Перевірте мережу та спробуйте ще раз.'))
   }
  }
  function done(message=saved){
   if(!valid())return;locked(false);reset();dirty=false;key='';tiles();list(message);animate(page,-5);page.querySelector('[data-n="'+k+'"]')?.focus({preventScroll:true})
  }
  function failed(t){if(valid()){locked(false);error.textContent=t;error.scrollIntoView({block:'nearest'})}}
  function store(patch){
   locked(true);meta(patch,()=>{done();tick()},()=>failed(T('Nie zapisano zmian.|Could not save.|Не вдалося зберегти.')))
  }
  function action(fn,text=saveText,id='save'){
   buttons.append(B(id,text,()=>{if(valid()&&!waiting){error.textContent='';fn()}},'primary'));page.append(error,buttons)
  }
  if(k==='passport'){d.classList.add('aw269');$('awards615').open=true;return}
  if(k==='copy'||k==='plan'){
   const plan=k==='plan',opts=plan?[0,5,10,15,30,45,60]:[0,1,7,30];let chosen=plan?settings.lead269||0:settings.interval;
   note(plan?inside+' · '+T('Przypomnienie o rozpoczęciu zmiany z grafiku.|Reminder before a scheduled shift.|Нагадування про початок зміни.'):T('Przypomnienie o kopii na tym urządzeniu.|Backup reminder on this device.|Нагадування про копію на цьому пристрої.'));
   const box=E('div','choose269');page.append(box);
   for(const v of opts){
    const b=B('v'+v,plan?planText(v):backupLabel(v),()=>{dirty=true;chosen=v;for(const c of box.children)c.setAttribute('aria-pressed',String(c===b))});
    b.setAttribute('aria-pressed',String(v===chosen));box.append(b)
   }
   if(!plan&&(!ui3().smart654&&ui3().smart654===false||ui3().smart661?.off?.includes('backup')))note(T('Podpowiedzi o kopii wyłączono w Smart.|Backup suggestions are off in Smart.|Підказки про копії вимкнено у Smart.'));
   action(()=>store(plan?{lead269:chosen}:{interval:chosen}));return
  }
  const guest=k==='daily'&&!owner;
  if(!guest&&!ready){
   note($('pushStatus').textContent);action(()=>{key='';tiles();reload()},T('Sprawdź ponownie|Retry|Повторити'),'retry');return
  }
  if(k==='device'){
   note($('pushStatus').textContent);note($('zone31').textContent);
   if(!$('off31').hidden)action(()=>submit283('off31'),$('off31').textContent,'disable');
   else note(T('Włącz wybrane przypomnienie w jego kategorii.|Enable a reminder in its category.|Увімкніть нагадування в його категорії.'));
   return
  }
  const first=ready&&$('off31').hidden;
  if(!guest&&pending283Text())note(pending283Text());
  function enableLabel(){
   if(first&&buttons.firstChild)buttons.firstChild.textContent=Object.keys(fields31).some(v=>v!=='missing'&&p[v])||$('driverPush19')?.querySelector('input:checked')?T('Włącz na telefonie|Enable on device|Увімкнути на телефоні'):saveText
  }
  page.onchange=enableLabel;
  if(k==='daily'){
   note(T('Przypomnienie działa też bez grafiku.|Works without a schedule.|Працює і без графіка.'));
   const area=E('div','hour269'),time=E('input'),label=E('label'),week=E('div','days269');
   time.id='time269';time.type='time';time.value=p.time;time.setAttribute('aria-label',T('Godzina|Time|Час'));
   label.append(time);area.append(label,week);
   if(guest&&!settings.daily269||first&&!draftPush22(false))p.daily=true;
   page.append(check(T('Przypomnienie|Reminder|Нагадування'),p.daily,v=>{p.daily=v;area.hidden=!v}),area);
   area.hidden=!p.daily;DateRoll667.attach(time);
   time.oninput=()=>{dirty=true;p.time=time.value};
   weekday.forEach((s,i)=>{
    const day=(i+1)%7,b=B('day'+day,s,()=>{
     dirty=true;p.days=p.days.includes(day)?p.days.filter(v=>v!==day):[...p.days,day];b.setAttribute('aria-pressed',String(p.days.includes(day)))
    });
    b.setAttribute('aria-pressed',String(p.days.includes(day)));week.append(b)
   });
   area.append(check(T('Pomiń dni z wpisem|Skip logged days|Пропустити дні із записом'),p.missing,v=>p.missing=v));
   if(guest)note(inside+' · '+T('Zaloguj się, aby ustawić powiadomienia na telefon.|Sign in to set up phone alerts.|Увійдіть для сповіщень на телефоні.'));
   else{
    note(T('Godzina wspólna z podsumowaniami. Pomijanie dni zależy od danych dostępnych w chmurze.|Time shared with summaries. Skipping depends on available cloud data.|Час спільний зі звітами. Пропуск залежить від даних у хмарі.'));
    if(window.E2EE182?.active)note(T('Przy szyfrowaniu serwer może nie widzieć zapisanego wpisu.|With encryption, the server may not see a logged shift.|Через шифрування сервер може не бачити запис.'));
   }
  }else if(k==='driver'){
   driver=$('driverPush19');page.append(driver);driver.onchange=driver.onclick=()=>dirty=true
  }else{
   if(k==='summary')note(T('Wspólna pora z zapisem godzin|Same time as the hours reminder|Спільний час із записом годин')+' · '+p.time);
   for(const field of k==='summary'?['weekly','monthly']:[k])page.append(check(fields31[field],p[field],v=>p[field]=v))
  }
  if(first&&!guest){
   note(T('Włączenie zapisze adres subskrypcji, klucze odbiorcy i ustawienia w Supabase.|Enabling stores the subscription address, recipient keys and preferences in Supabase.|Адресу підписки, ключі одержувача та налаштування буде збережено в Supabase.'));
   const active=Object.keys(fields31).filter(v=>v!=='missing'&&p[v]&&v!==k);
   if(active.length)note(T('Pozostałe aktywne opcje|Other selected options|Інші вибрані налаштування')+' · '+active.map(v=>fields31[v]).join(', '))
  }
  action(async()=>{
   if(k==='daily'){
    p.time=$('time269').value;
    if(p.daily&&(!p.days.length||!p.time))return failed(T('Wybierz godzinę i przynajmniej jeden dzień.|Choose a time and at least one day.|Виберіть час і хоча б один день.'));
    if(!p.days.length)p.days=data().days;if(!p.time)p.time=data().time;
    if(guest)return store({daily269:p})
   }
   $('time31').value=p.time;
   for(const b of $('week31').children)b.setAttribute('aria-pressed',String(p.days.includes(+b.dataset.day)));
   for(const v in fields31)$('opt31'+v).checked=p[v];
   await submit283('on31')
  });enableLabel()
 }
 function tick(){
  const old=$('notice269');
  if(!db||window.E2EE182?.locked||document.hidden||!toolsReady||busy||stopped||exiting||masked||document.body.matches('.guarded,.locked191')||document.querySelector('dialog[open]')){old?.remove();return}
  const now=new Date(),day=iso(now),minute=now.getHours()*60+now.getMinutes(),p=local();
  let id='',txt='';
  if(settings.lead269){
   const next=Payroll.smartShift654(state.look.work30||Payroll.blank(''),state.rows,state.look.marks32,day,minute,{all:true,review:false,tomorrow:true}).suggestions?.find(s=>['upcoming','tomorrow'].includes(s.kind))?.plan;
   if(next&&+new Date(next.day+'T'+clock(next.a))-now<=settings.lead269*60000){
    id='plan'+next.day+next.a;txt=T('Początek zmiany|Shift starts|Початок зміни')+' · '+clock(next.a)
   }
  }
  // A shift reminder already shown must not starve the independent time-entry reminder.
  if(id&&settings.seenPlan269===id){if(old?.dataset.notice===id)return;id=''}
  if(!id&&!ownerId&&p.daily&&p.days.includes(now.getDay())&&clock(minute)>=p.time&&(!p.missing||!state.rows.some(r=>r.day===day))){
   id='daily'+day;txt=T('Pamiętaj o zapisaniu godzin.|Remember to log your hours.|Не забудьте записати години.')
  }
  if(old&&old.dataset.notice===id)return;
  old?.remove();if(!id||settings[id.startsWith('plan')?'seenPlan269':'seenDay269']===id)return;
  const n=E('aside','alert269');n.id='notice269';n.dataset.notice=id;n.setAttribute('role','status');
  const x=B('dismiss','×',()=>n.remove());x.setAttribute('aria-label',exit.getAttribute('aria-label'));
  n.append(E('strong','',txt),x);document.body.append(n);animate(n);
  meta({[id.startsWith('plan')?'seenPlan269':'seenDay269']:id},null,()=>n.remove());
  setTimeout(()=>n.remove(),15000)
 }
 // The normal one-minute tick can miss a late evening reminder while a dialog is open.
 let pending283;
 function retry283(){
  clearTimeout(pending283);if(!document.hidden)pending283=setTimeout(tick,250)
 }
 document.addEventListener('close',retry283,true);
 window.addEventListener('pageshow',retry283);
 window.addEventListener('focus',retry283);
 return {open,tick}
})();
