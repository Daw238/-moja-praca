'use strict';
const fields31={daily:loc312("Przypomnienie o godzinach","Time entry reminder","Нагадування про запис годин"),missing:loc312("Pomiń dzień z zapisaną pracą","Skip days with logged work","Пропускати дні із записами"),goal:loc312("Osiągnięcie celu miesięcznego","Monthly goal reached","Досягнення місячної цілі"),payday:loc312("Dzień przed wypłatą","Day before payday","За день до виплати"),weekly:loc312("Podsumowanie w niedzielę","Sunday summary","Підсумок у неділю"),monthly:loc312("Podsumowanie ostatniego dnia miesiąca","Summary on the last day of the month","Підсумок в останній день місяця"),updates:loc312("Nowa wersja aplikacji","New app version","Нова версія застосунку")};
const report31=t=>$('pushStatus').textContent=t;
const appMode31=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const ios31=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
// Limit pending device prompts and network operations without retrying a write.
// A timeout does not imply that the server rejected the change.
function pushBound283(request,ms=6500,abort){
 let timer;
 const deadline=new Promise((_,reject)=>{timer=setTimeout(()=>{reject(Error('timeout'));abort?.()},ms)});
 return Promise.race([request,deadline]).finally(()=>clearTimeout(timer))
}
function pushRpc283(name,body,ms){
 const query=api.rpc(name,body);
 if(typeof query?.abortSignal!=='function'||typeof AbortController==='undefined')return pushBound283(query,ms);
 const controller=new AbortController();
 return pushBound283(query.abortSignal(controller.signal),ms,()=>controller.abort())
}
async function register31(sub,prefs,ms){
 if(!sub?.endpoint)throw Error('subscription');
 const {data,error}=await pushRpc283('f31_register',{ep:sub.endpoint,k:prefs?sub.toJSON().keys:null,p:prefs},ms);
 if(error||data!==true)throw Error('registration')
}
function currentPush283(account,current){
 const client=api,handle=db;
 return ()=>!!account&&account===ownerId&&api===client&&db===handle&&!exiting&&!stopped&&current()
}
// Only remove an endpoint for this user. The browser subscription can also serve Pets.
const changedPush283=loc312("Ustawienia zmieniły się. Otwórz powiadomienia ponownie.","Settings changed. Reopen notifications.","Налаштування змінилися. Відкрийте сповіщення ще раз.");
// A form in another tab may have enabled a topic while this one was open.
async function recheckPush283(sub,previous,live){
 if(!live()||!previous?.key)throw Error('session');
 const {data,error}=await pushRpc283('f31_options',{ep:sub.endpoint});
 if(!live()||error||!data?.key)throw Error('settings');
 const sorted=v=>v&&typeof v==='object'&&!Array.isArray(v)?Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v;
 const encode=v=>JSON.stringify(v??null,(_,item)=>sorted(item));
 if(data.key!==previous.key||encode(data.prefs)!==encode(previous.prefs))throw Error('changed')
}
async function disablePush283(sub,account,current=()=>true,previous){
 const live=currentPush283(account,current);
 if(!live()||!sub?.endpoint)throw Error('account');
 const reg=await pushBound283(navigator.serviceWorker.getRegistration());
 if(!live()||!reg?.pushManager)throw Error('session');
 const latest=await pushBound283(reg.pushManager.getSubscription());
 if(!live()||latest&&latest.endpoint!==sub.endpoint)throw Error('changed');
 await recheckPush283(sub,previous,live);
 if(!live())throw Error('session');
 await register31(sub,null);
 if(!live())throw Error('session');
 if(!latest)return 'removed';
 if(window.Pets684?.active())return 'shared';
 // Server confirmation is authoritative for work topics. A failed cleanup
 // must not cause another save against a detached subscription.
 try{return await pushBound283(sub.unsubscribe(),3500)?'removed':'check'}
 catch{return 'check'}
}
async function stopExit31(){
 pushRun615++;
 const account=ownerId,client=api;
 try{window.Pets684?.logout()}catch{}
 try{
  const reg=await pushBound283(navigator.serviceWorker.getRegistration(),450);
  const sub=await pushBound283(reg?.pushManager?.getSubscription(),450);
  if(!account||!sub||account!==ownerId||client!==api)return;
  // Do not wait behind stalled network requests to stop this device.
  await Promise.allSettled([
   pushBound283(Promise.resolve().then(()=>sub.unsubscribe()),1200),
   register31(sub,null,1200),
   pushBound283(Promise.resolve().then(()=>account===ownerId&&client===api&&window.Pets684?.remove(sub)),1200)
  ])
 }catch{}
}
let pushRun615=0;
$('push31').ontoggle=()=>{if($('push31').open&&!$('on31')?.disabled)loadPush31()};
$('tools').addEventListener('close',()=>{if($('tools').open)return;pushRun615++;$('push31').open=false});
function replacedPush283(sub,key){
 return !!sub&&((sub.expirationTime!=null&&sub.expirationTime<=Date.now())||
   !!sub.options?.applicationServerKey&&enc31(sub.options.applicationServerKey)!==key)
}
async function enablePush613(reg,sub,data,prefs,account,current=()=>true){
 const live=currentPush283(account,current);
 const check=()=>{if(!live()||Notification.permission!=='granted')throw Error('session')};
 check();
 if(!reg?.active||!data?.key)throw Error('registration');
 if(sub){
  const latest=await pushBound283(reg.pushManager.getSubscription());
  check();
  if(latest?.endpoint!==sub.endpoint)throw Error('changed');
  sub=latest;
  await recheckPush283(sub,data,live);check();
  if(replacedPush283(sub,data.key)){
   if(window.Pets684?.active())throw Error('shared');
   await register31(sub,null);
   check();
   await pushBound283(sub.unsubscribe(),3500);
   check();sub=null
  }
 }
 const fresh=!sub;
 // Keep the first subscribe() in the user-initiated flow.
 sub??=await pushBound283(reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:dec31(data.key)}),15000);
 check();
 if(!sub?.endpoint||replacedPush283(sub,data.key))throw Error('subscription');
 // subscribe() can return an endpoint created by a second tab while the prompt was open.
 if(fresh){await recheckPush283(sub,{key:data.key,prefs:null},live);check()}
 await register31(sub,prefs);
 check();
 return sub
}
const deniedPush283=loc312("Brak zgody. Zezwól na powiadomienia Fajranto w ustawieniach urządzenia.","Permission missing. Allow Fajranto notifications in device settings.","Немає дозволу. Дозвольте сповіщення Fajranto у налаштуваннях пристрою.");
async function loadPush31(){
 const account613=ownerId,run=++pushRun615;
 const current=currentPush283(account613,()=>run===pushRun615);
 const box=$('pushOptions');box.replaceChildren();
 if(ios31()&&!appMode31())return report31(loc312("Dodaj Fajranto do ekranu początkowego w Safari i otwórz z ikony. Wymagany iOS 16.4 lub nowszy.","In Safari, add Fajranto to your Home Screen and open it from the icon. Requires iOS 16.4 or later.","Додайте Fajranto на початковий екран у Safari та відкрийте зі значка. Потрібна iOS 16.4 або новіша."));
 if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window))return report31(loc312("To urządzenie nie obsługuje Web Push.","Web Push unavailable.","Web Push недоступний. Скористайтеся нагадуванням Календаря нижче."));
 if(!ownerId)return report31(loc312("Zaloguj się do chmury, aby ustawić powiadomienia na tym urządzeniu.","Sign in to the cloud to set notifications on this device.","Увійдіть у хмару, щоб налаштувати сповіщення на цьому пристрої."));
 report31(loc312("Sprawdzam dostępność…","Checking availability…","Перевіряємо доступність…"));
 try{
 const reg=await pushBound283(navigator.serviceWorker.getRegistration());
 if(!current())return;
 if(!reg?.active)return report31(loc312("Zamknij aplikację po aktualizacji i otwórz ponownie.","Close and reopen the app after updating.","Після оновлення закрийте й знову відкрийте застосунок."));
 let sub=await pushBound283(reg.pushManager.getSubscription());
 if(!current())return;
 const {data,error}=await pushRpc283('f31_options',{ep:sub?.endpoint||''});
 if(!current())return;
 if(error||!data?.key)return report31(loc312("Serwer powiadomień jeszcze nie jest gotowy. Sprawdź konfigurację Supabase i połączenie.","Notification server is not ready yet. Check Supabase and your connection.","Сервер сповіщень ще не готовий. Перевірте Supabase та з’єднання."));
 if(data.prefs&&(!sub||!validPush283(data.prefs)))throw Error('settings');
 const pending22=draftPush22(!!data.prefs);
 const p=pending22?.prefs||data.prefs||{daily:false,missing:true,time:settings.alarm?.time||'23:15',days:settings.alarm?.days||[1,2,3,4,5,6,0]};
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Warsaw';
 report31(!data.alive?loc312("Serwer nie potwierdził pracy w ciągu 10 minut.","No server confirmation in the last 10 minutes.","Сервер не відповідав протягом останніх 10 хвилин."):data.prefs?loc312("Powiadomienia na tym urządzeniu są włączone.","Notifications enabled on this device.","Сповіщення на цьому пристрої ввімкнено."):loc312("Powiadomienia na tym urządzeniu są wyłączone.","Notifications disabled on this device.","Сповіщення на цьому пристрої вимкнено."));
 if(pending22)report31(loc312("Wybór z kreatora. Potwierdź ustawienia poniżej.","Choices from setup. Confirm below.","Вибір із майстра. Підтвердьте нижче."));
 if(Notification.permission==='denied')report31(deniedPush283);
 else if(data.prefs&&(Notification.permission!=='granted'||replacedPush283(sub,data.key)))report31(loc312("Sprawdź zgodę i zapisz ponownie wybrane przypomnienie.","Check permission and save your reminder again.","Перевірте дозвіл і збережіть нагадування ще раз."));
 else if(data.prefs?.zone&&data.prefs.zone!==zone)report31(loc312("Zmieniono strefę czasową. Zapisz przypomnienie, aby użyć bieżącej strefy.","Time zone changed. Save a reminder to use the current zone.","Часовий пояс змінився. Збережіть нагадування, щоб застосувати новий пояс."));
 box.innerHTML=loc312("<label>Godzina przypomnień i podsumowań<input id=\"time31\" type=\"time\"></label><div id=\"week31\"></div>","<label>Reminder and summary time<input id=\"time31\" type=\"time\"></label><div id=\"week31\"></div>","<label>Час нагадувань і підсумків<input id=\"time31\" type=\"time\"></label><div id=\"week31\"></div>")+Object.entries(fields31).map(([k,t])=>'<label class="row">'+t+'<input type="checkbox" id="opt31'+k+'"></label>').join('')+loc312("<p id=\"zone31\"></p><p>Górny wybór dni dotyczy godzin pracy. Serwer sprawdza wpisy zapisane w chmurze. Na ekranie blokady nie pokazujemy kwot. Włączenie zapisze w Supabase adres subskrypcji, klucze odbiorcy i wybrane opcje. Wyłączysz je tutaj.</p><button class=\"primary\" id=\"on31\"></button><button id=\"off31\">Wyłącz na tym urządzeniu</button><p id=\"result31\" role=\"status\"></p>","<p id=\"zone31\"></p><p>The first weekday selector applies to work hours. The server checks cloud entries. No amounts appear on the lock screen. Enabling notifications stores the subscription address, recipient keys and preferences in Supabase. You can disable them here.</p><button class=\"primary\" id=\"on31\"></button><button id=\"off31\">Disable on this device</button><p id=\"result31\" role=\"status\"></p>","<p id=\"zone31\"></p><p>Перший вибір днів стосується робочих годин. Сервер перевіряє записи в хмарі. На екрані блокування суми не показуються. Після ввімкнення Supabase зберігає адресу підписки, ключі одержувача та налаштування. Вимкнути сповіщення можна тут.</p><button class=\"primary\" id=\"on31\"></button><button id=\"off31\">Вимкнути на цьому пристрої</button><p id=\"result31\" role=\"status\"></p>");
 $('zone31').textContent=loc312("Strefa po zapisaniu · ","Time zone when saved · ","Часовий пояс після збереження · ")+zone;
 $('time31').value=p.time;
 for(const k of Object.keys(fields31))$('opt31'+k).checked=!!p[k];
 [loc312("Pn","Mo","Пн"),loc312("Wt","Tu","Вт"),loc312("Śr","We","Ср"),loc312("Cz","Th","Чт"),loc312("Pt","Fr","Пт"),loc312("So","Sa","Сб"),loc312("Nd","Su","Нд")].forEach((t,i)=>{
 const b=document.createElement('button');b.textContent=t;b.dataset.day=(i+1)%7;
 b.setAttribute('aria-pressed',String(p.days.includes(+b.dataset.day)));
 b.onclick=()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
 $('week31').append(b)
 });
 const group615=(id,title)=>$('opt31'+id).closest('label').before(make21('h3','groupTitle615',tr21(title)));
 group615('daily','Czas pracy|Work hours|Робочий час');
 group615('goal','Cele i wypłata|Goals and pay|Цілі й оплата');
 group615('weekly','Podsumowania|Summaries|Підсумки');
 group615('updates','Nowe wersje|New versions|Нові версії');
 const daily=$('opt31daily'),missing=$('opt31missing');
 const dependent=()=>{missing.disabled=!daily.checked;missing.closest('label').classList.toggle('inactive615',!daily.checked)};
 daily.onchange=dependent;dependent();
 let driverPrefs=R19.schedule(p,!!state.look.driver15?.on||!!(pending22&&Object.keys(p.driver||{}).length));
 const on=$('on31'),off=$('off31'),result=$('result31');
 if(pending22&&on.dataset)on.dataset.draft283='1';
 on.textContent=data.prefs?loc312("Zapisz ustawienia","Save settings","Зберегти налаштування"):loc312("Włącz powiadomienia","Enable notifications","Увімкнути сповіщення");off.hidden=!sub||!data.prefs;
 on.onclick=async()=>{
 if(!current()||on.disabled||off.disabled)return;
 const prefs={time:$('time31').value,zone,days:[...$('week31').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.day)};
 for(const k of Object.keys(fields31))prefs[k]=$('opt31'+k).checked;
 prefs.driver=driverPrefs();
 if(prefs.driver!==null&&!Object.keys(fields31).some(k=>k!=='missing'&&prefs[k])&&!Object.keys(prefs.driver||{}).length)return off.onclick();
 if(prefs.driver===null||!validPush283(prefs)){result.textContent=loc312("Wybierz godzinę i dni pracy.","Choose a time and workdays.","Виберіть час і робочі дні.");return}
 result.textContent='';on.disabled=off.disabled=true;
 try{
 const permission=Notification.permission==='default'?await pushBound283(Notification.requestPermission(),30000):Notification.permission;
 if(!current())return;
 if(permission!=='granted'){result.textContent=deniedPush283;report31(deniedPush283);return}
 sub=await enablePush613(reg,sub,data,prefs,account613,current);if(!current())return;clearPush22(pending22);if(on.dataset)delete on.dataset.draft283;R19.dismiss(false);off.hidden=false;on.textContent=loc312("Zapisz ustawienia","Save settings","Зберегти налаштування");
 result.textContent=data.prefs?loc312("Zapisano ustawienia.","Settings saved.","Налаштування збережено."):loc312("Zapisano. Przy nowej subskrypcji serwer wyśle powiadomienie próbne, zwykle w ciągu 1–2 minut.","Saved. For a new subscription, expect a test notification in 1–2 minutes.","Збережено. Для нової підписки тестове сповіщення зазвичай надійде за 1–2 хвилини.");
 report31(data.alive?loc312("Włączono na tym urządzeniu.","Enabled on this device.","Увімкнено на цьому пристрої."):loc312("Zapisano, ale sprawdź pracę serwera.","Saved. Check server status.","Збережено. Перевірте стан сервера."));
 data.prefs=prefs;return true;
 }catch(err){
  if(!current())return;
  result.textContent=err?.message==='shared'?loc312("Subskrypcja jest też używana w Pets. Sprawdź ją w grze przed zmianą.","Pets shares this subscription. Check it in the game before changing it.","Підписка також використовується в Pets. Перевірте її у грі перед зміною."):
   err?.message==='changed'?changedPush283:
   loc312("Nie potwierdzono zapisu. Sprawdź stan połączenia i wróć do powiadomień.","Save unconfirmed. Check your connection and reopen notifications.","Збереження не підтверджено. Перевірте з’єднання й знову відкрийте сповіщення.");
  report31(result.textContent)
 }finally{on.disabled=off.disabled=false;if(current())window.bellState615?.()}
 };
 off.onclick=async()=>{
 if(!current()||on.disabled||off.disabled)return;
 result.textContent='';on.disabled=off.disabled=true;
 try{
  const cleanup=sub&&data.prefs?await disablePush283(sub,account613,current,data):null;
  if(!current())return;
  if(cleanup!=='shared')sub=null;
  data.prefs=null;off.hidden=true;
  for(const k of Object.keys(fields31))if(k!=='missing')$('opt31'+k).checked=false;
  if(!$('driverPush19'))driverPrefs=()=>({});
  for(const el of $('driverPush19')?.querySelectorAll('input[type=checkbox]')||[]){el.checked=false;el.onchange?.()}
  dependent();clearPush22(pending22);if(on.dataset)delete on.dataset.draft283;R19.dismiss(true);
  on.textContent=loc312("Włącz powiadomienia","Enable notifications","Увімкнути сповіщення");
  result.textContent=cleanup==='check'?loc312("Serwer wyłączył przypomnienia. Sprawdź subskrypcję w ustawieniach urządzenia.","Server alerts disabled. Check your device subscription.","Сервер вимкнув нагадування. Перевірте підписку на пристрої."):
   loc312("Wyłączono przypomnienia na tym urządzeniu.","Reminders disabled on this device.","Нагадування на цьому пристрої вимкнено.");
  report31(result.textContent);return true
 }catch(err){
  if(!current())return;
  result.textContent=err?.message==='changed'?changedPush283:loc312("Nie potwierdzono wyłączenia. Ponów próbę lub zablokuj powiadomienia w systemie.","Could not confirm deactivation. Retry or block notifications in system settings.","Вимкнення не підтверджено. Повторіть спробу або заблокуйте сповіщення в системі.");
  report31(result.textContent)
 }finally{on.disabled=off.disabled=false;if(current())window.bellState615?.()}
 }
 }catch{
  if(!current())return;
  box.replaceChildren();
  report31(loc312("Nie udało się sprawdzić subskrypcji. Sprawdź połączenie i spróbuj ponownie.","Could not check subscription. Check the connection and try again.","Не вдалося перевірити підписку. Перевірте з’єднання та спробуйте ще раз."))
 }
}

function validPush283(p){
 const schedule=(x,required)=>typeof x?.time==='string'&&/^([01]\d|2[0-3]):[0-5]\d$/.test(x.time)&&Array.isArray(x.days)&&(!required||x.days.length>0)&&x.days.length<=7&&new Set(x.days).size===x.days.length&&x.days.every(n=>Number.isInteger(n)&&n>=0&&n<=6);
 return schedule(p,p?.daily)&&Object.keys(fields31).every(k=>p[k]===undefined||typeof p[k]==='boolean')&&(!p.driver||typeof p.driver==='object'&&!Array.isArray(p.driver)&&Object.values(p.driver).every(x=>schedule(x,true)))
}
function pushKey22(guest=false){return localName+(guest?'':accountSuffix())+':push22'}
function draftPush22(existing){
 try{
 for(const key of new Set([pushKey22(),...(!existing?[pushKey22(true)]:[])])){
 const raw=localStorage.getItem(key);if(!raw)continue;
 let prefs;try{prefs=JSON.parse(raw)}catch{continue}
 if(validPush283(prefs))return {key,raw,prefs}
 }
 }catch{}
 return null
}
function clearPush22(draft){
 try{if(draft&&localStorage.getItem(draft.key)===draft.raw)localStorage.removeItem(draft.key)}catch{}
}
