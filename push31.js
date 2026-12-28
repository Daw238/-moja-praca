'use strict';
const fields31={daily:loc312("Przypomnienie o godzinach","Time entry reminder","Нагадування про запис годин"),missing:loc312("Pomiń dzień z zapisaną pracą","Skip days with logged work","Пропускати дні із записами"),goal:loc312("Osiągnięcie celu miesięcznego","Monthly goal reached","Досягнення місячної цілі"),payday:loc312("Dzień przed wypłatą","Day before payday","За день до виплати"),weekly:loc312("Podsumowanie w niedzielę","Sunday summary","Підсумок у неділю"),monthly:loc312("Podsumowanie ostatniego dnia miesiąca","Summary on the last day of the month","Підсумок в останній день місяця"),updates:loc312("Nowa wersja aplikacji","New app version","Нова версія застосунку")};
const report31=t=>$('pushStatus').textContent=t;
const appMode31=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const ios31=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
async function register31(sub,prefs){
 const {data,error}=await api.rpc('f31_register',{ep:sub.endpoint,k:prefs?sub.toJSON().keys:null,p:prefs});
 if(error||data!==true)throw Error()
}
async function stopExit31(){
 pushRun615++;
 window.Pets684?.logout();
 try{
 const sub=await (await navigator.serviceWorker.getRegistration())?.pushManager?.getSubscription();
 if(!sub)return;
 try{await window.Pets684?.remove(sub)}catch{}
 try{await register31(sub,null)}catch{}
 await sub.unsubscribe();
 }catch{}
}
let pushRun615=0;
$('push31').ontoggle=()=>{if($('push31').open&&!$('on31')?.disabled)loadPush31()};
$('tools').addEventListener('close',()=>{pushRun615++;$('push31').open=false});
async function enablePush613(reg,sub,data,prefs,account,current=()=>true){
 if(!current()||!account||account!==ownerId)throw Error('account');
 if(sub&&sub.options?.applicationServerKey&&enc31(sub.options.applicationServerKey)!==data.key){
 await register31(sub,null);if(!current())throw Error("session");await sub.unsubscribe();sub=null
 }
 if(!current())throw Error("session");
 sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:dec31(data.key)});
 if(!current()||account!==ownerId)throw Error('account');
 await register31(sub,prefs);
 return sub
}
async function loadPush31(){
 const account613=ownerId,run=++pushRun615;
 const current=()=>run===pushRun615&&account613===ownerId&&!exiting&&!stopped;
 const box=$('pushOptions');box.replaceChildren();
 if(ios31()&&!appMode31())return report31(loc312("Dodaj Fajranto do ekranu początkowego w Safari i otwórz z ikony. Wymagany iOS 16.4 lub nowszy.","In Safari, add Fajranto to your Home Screen and open it from the icon. Requires iOS 16.4 or later.","Додайте Fajranto на початковий екран у Safari та відкрийте зі значка. Потрібна iOS 16.4 або новіша."));
 if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window))return report31(loc312("To urządzenie nie obsługuje Web Push.","Web Push unavailable.","Web Push недоступний. Скористайтеся нагадуванням Календаря нижче."));
 if(!ownerId)return report31(loc312("Zaloguj się do chmury, aby ustawić powiadomienia na tym urządzeniu.","Sign in to the cloud to set notifications on this device.","Увійдіть у хмару, щоб налаштувати сповіщення на цьому пристрої."));
 report31(loc312("Sprawdzam dostępność…","Checking availability…","Перевіряємо доступність…"));
 try{
 const reg=await navigator.serviceWorker.getRegistration();
 if(!reg?.active)return report31(loc312("Zamknij aplikację po aktualizacji i otwórz ponownie.","Close and reopen the app after updating.","Після оновлення закрийте й знову відкрийте застосунок."));
 let sub=await reg.pushManager.getSubscription();
 if(!current())return;
 const {data,error}=await api.rpc('f31_options',{ep:sub?.endpoint||''});
 if(!current())return;
 if(error||!data?.key)return report31(loc312("Serwer powiadomień jeszcze nie jest gotowy. Sprawdź konfigurację Supabase i połączenie.","Notification server is not ready yet. Check Supabase and your connection.","Сервер сповіщень ще не готовий. Перевірте Supabase та з’єднання."));
 const pending22=draftPush22(!!data.prefs);
 const p=pending22?.prefs||data.prefs||{daily:true,missing:true,monthly:true,goal:true,updates:true,time:settings.alarm?.time||'21:00',days:settings.alarm?.days||[1,2,3,4,5]};
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Warsaw';
 report31(!data.alive?loc312("Serwer nie potwierdził pracy w ciągu 10 minut.","No server confirmation in the last 10 minutes.","Сервер не відповідав протягом останніх 10 хвилин."):data.prefs?loc312("Powiadomienia na tym urządzeniu są włączone.","Notifications enabled on this device.","Сповіщення на цьому пристрої ввімкнено."):loc312("Powiadomienia na tym urządzeniu są wyłączone.","Notifications disabled on this device.","Сповіщення на цьому пристрої вимкнено."));
 if(pending22)report31(loc312("Wybór z kreatora. Potwierdź ustawienia poniżej.","Choices from setup. Confirm below.","Вибір із майстра. Підтвердьте нижче."));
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
 const driverPrefs=R19.schedule(p,!!state.look.driver15?.on||!!(pending22&&Object.keys(p.driver||{}).length));
 const on=$('on31'),off=$('off31'),result=$('result31');
 on.textContent=data.prefs?loc312("Zapisz ustawienia","Save settings","Зберегти налаштування"):loc312("Włącz powiadomienia","Enable notifications","Увімкнути сповіщення");off.hidden=!sub||!data.prefs;
 on.onclick=async()=>{
 if(!current())return;
 const prefs={time:$('time31').value,zone,days:[...$('week31').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.day)};
 for(const k of Object.keys(fields31))prefs[k]=$('opt31'+k).checked;
 prefs.driver=driverPrefs();
 if(prefs.driver===null||!prefs.time||(prefs.daily&&!prefs.days.length)){result.textContent=loc312("Wybierz godzinę i dni pracy.","Choose a time and workdays.","Виберіть час і робочі дні.");return}
 on.disabled=off.disabled=true;
 try{
 const permission=Notification.permission==='default'?await Notification.requestPermission():Notification.permission;
 if(!current())return;
 if(permission!=='granted'){result.textContent=loc312("Brak zgody. Zezwól na powiadomienia Fajranto w ustawieniach urządzenia.","Permission missing. Allow Fajranto notifications in device settings.","Немає дозволу. Дозвольте сповіщення Fajranto у налаштуваннях пристрою.");return}
 sub=await enablePush613(reg,sub,data,prefs,account613,current);if(!current())return;clearPush22(pending22);R19.dismiss(false);off.hidden=false;on.textContent=loc312("Zapisz ustawienia","Save settings","Зберегти налаштування");
 result.textContent=data.prefs?loc312("Zapisano ustawienia.","Settings saved.","Налаштування збережено."):loc312("Zapisano. Przy nowej subskrypcji serwer wyśle powiadomienie próbne, zwykle w ciągu 1–2 minut.","Saved. For a new subscription, expect a test notification in 1–2 minutes.","Збережено. Для нової підписки тестове сповіщення зазвичай надійде за 1–2 хвилини.");
 report31(data.alive?loc312("Włączono na tym urządzeniu.","Enabled on this device.","Увімкнено на цьому пристрої."):loc312("Zapisano, ale sprawdź pracę serwera.","Saved. Check server status.","Збережено. Перевірте стан сервера."));
 data.prefs=prefs;
 }catch{result.textContent=loc312("Nie potwierdzono zapisu. Sprawdź połączenie, uprawnienia i serwer.","Save unconfirmed. Check connection, permissions and server.","Збереження не підтверджено. Перевірте з’єднання, дозволи й сервер.");off.hidden=!sub}
 finally{on.disabled=off.disabled=false;window.bellState615?.()}
 };
 off.onclick=async()=>{
 if(!current())return;
 on.disabled=off.disabled=true;
 try{await register31(sub,null);if(!current())return;if(!window.Pets684?.active())await sub.unsubscribe();if(!current())return;clearPush22(pending22);R19.dismiss(true);await loadPush31()}
 catch{result.textContent=loc312("Nie potwierdzono wyłączenia. Ponów próbę lub zablokuj powiadomienia w systemie.","Could not confirm deactivation. Retry or block notifications in system settings.","Вимкнення не підтверджено. Повторіть спробу або заблокуйте сповіщення в системі.")}
 finally{on.disabled=off.disabled=false;window.bellState615?.()}
 }
 }catch{if(run!==pushRun615)return;report31(loc312("Nie udało się sprawdzić subskrypcji. Spróbuj ponownie.","Could not check subscription. Try again.","Не вдалося перевірити підписку. Спробуйте ще раз."))}
}

function pushKey22(guest=false){return localName+(guest?'':accountSuffix())+':push22'}
function draftPush22(existing){
 try{
 for(const key of new Set([pushKey22(),...(!existing?[pushKey22(true)]:[])])){
 const raw=localStorage.getItem(key);if(!raw)continue;
 const prefs=JSON.parse(raw);
 if(prefs&&Array.isArray(prefs.days)&&typeof prefs.time==='string')return {key,raw,prefs}
 }
 }catch{}
 return null
}
function clearPush22(draft){
 try{if(draft&&localStorage.getItem(draft.key)===draft.raw)localStorage.removeItem(draft.key)}catch{}
}
