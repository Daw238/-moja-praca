'use strict';
const fields31={daily:'Przypomnienie o godzinach',missing:'Pomiń dzień z zapisaną pracą',goal:'Osiągnięcie celu miesięcznego',payday:'Dzień przed wypłatą',weekly:'Podsumowanie w niedzielę',monthly:'Podsumowanie ostatniego dnia miesiąca',updates:'Nowa wersja aplikacji'};
const report31=t=>$('pushStatus').textContent=t;
const appMode31=()=>navigator.standalone||matchMedia('(display-mode: standalone)').matches;
const ios31=()=>/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1;
async function register31(sub,prefs){
 const {data,error}=await api.rpc('f31_register',{ep:sub.endpoint,k:prefs?sub.toJSON().keys:null,p:prefs});
 if(error||data!==true)throw Error()
}
async function stopExit31(){
 try{
 const sub=await (await navigator.serviceWorker.getRegistration())?.pushManager?.getSubscription();
 if(!sub)return;
 try{await register31(sub,null)}catch{}
 await sub.unsubscribe();
 }catch{}
}
$('push31').ontoggle=()=>{if($('push31').open)loadPush31()};
async function loadPush31(){
 const box=$('pushOptions');box.replaceChildren();
 if(ios31()&&!appMode31())return report31('Dodaj Fajranto do ekranu początkowego w Safari i otwórz z ikony. Wymagany iOS 16.4 lub nowszy.');
 if(!('serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window))return report31('Brak obsługi Web Push. Użyj przypomnienia w Kalendarzu poniżej.');
 if(!ownerId)return report31('Zaloguj się do chmury, aby ustawić powiadomienia na tym urządzeniu.');
 report31('Sprawdzam dostępność…');
 try{
 const reg=await navigator.serviceWorker.getRegistration();
 if(!reg?.active)return report31('Zamknij aplikację po aktualizacji i otwórz ponownie.');
 let sub=await reg.pushManager.getSubscription();
 const {data,error}=await api.rpc('f31_options',{ep:sub?.endpoint||''});
 if(error||!data?.key)return report31('Serwer powiadomień jeszcze nie jest gotowy. Sprawdź konfigurację Supabase i połączenie.');
 const p=data.prefs||{daily:true,missing:true,monthly:true,goal:true,updates:true,time:settings.alarm?.time||'21:00',days:settings.alarm?.days||[1,2,3,4,5]};
 const zone=Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Warsaw';
 report31(!data.alive?'Serwer nie potwierdził pracy w ciągu 10 minut.':data.prefs?'Powiadomienia na tym urządzeniu są włączone.':'Powiadomienia na tym urządzeniu są wyłączone.');
 box.innerHTML='<label>Godzina przypomnień i podsumowań<input id="time31" type="time"></label><div id="week31"></div>'+Object.entries(fields31).map(([k,t])=>'<label class="row">'+t+'<input type="checkbox" id="opt31'+k+'"></label>').join('')+'<p id="zone31"></p><p>Dni tygodnia dotyczą przypomnienia o godzinach. Serwer sprawdza wpisy zapisane w chmurze. Na ekranie blokady nie pokazujemy kwot. Włączenie zapisze w Supabase adres subskrypcji, klucze odbiorcy i wybrane opcje. Wyłączysz je tutaj.</p><button class="primary" id="on31"></button><button id="off31">Wyłącz na tym urządzeniu</button><p id="result31" role="status"></p>';
 $('zone31').textContent='Strefa po zapisaniu · '+zone;
 $('time31').value=p.time;
 for(const k of Object.keys(fields31))$('opt31'+k).checked=!!p[k];
 ['Pn','Wt','Śr','Cz','Pt','So','Nd'].forEach((t,i)=>{
 const b=document.createElement('button');b.textContent=t;b.dataset.day=(i+1)%7;
 b.setAttribute('aria-pressed',String(p.days.includes(+b.dataset.day)));
 b.onclick=()=>b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'));
 $('week31').append(b)
 });
 const on=$('on31'),off=$('off31'),result=$('result31');
 on.textContent=data.prefs?'Zapisz ustawienia':'Włącz powiadomienia';off.hidden=!sub;
 on.onclick=async()=>{
 const prefs={time:$('time31').value,zone,days:[...$('week31').querySelectorAll('[aria-pressed=true]')].map(b=>+b.dataset.day)};
 for(const k of Object.keys(fields31))prefs[k]=$('opt31'+k).checked;
 if(!prefs.time||(prefs.daily&&!prefs.days.length)){result.textContent='Wybierz godzinę i dni pracy.';return}
 on.disabled=off.disabled=true;
 try{
 const permission=Notification.permission==='default'?await Notification.requestPermission():Notification.permission;
 if(permission!=='granted'){result.textContent='Brak zgody. Zezwól na powiadomienia Fajranto w ustawieniach urządzenia.';return}
 if(sub&&sub.options?.applicationServerKey&&enc31(sub.options.applicationServerKey)!==data.key){await register31(sub,null);await sub.unsubscribe();sub=null}
 sub??=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:dec31(data.key)});
 await register31(sub,prefs);off.hidden=false;on.textContent='Zapisz ustawienia';
 result.textContent=data.prefs?'Zapisano ustawienia.':'Zapisano. Przy nowej subskrypcji serwer wyśle powiadomienie próbne, zwykle w ciągu 1–2 minut.';
 report31(data.alive?'Włączono na tym urządzeniu.':'Zapisano, ale sprawdź pracę serwera.');
 data.prefs=prefs;
 }catch{result.textContent='Nie potwierdzono zapisu. Sprawdź połączenie, uprawnienia i serwer.';off.hidden=!sub}
 finally{on.disabled=off.disabled=false}
 };
 off.onclick=async()=>{
 on.disabled=off.disabled=true;
 try{await register31(sub,null);await sub.unsubscribe();await loadPush31()}
 catch{result.textContent='Nie potwierdzono wyłączenia. Ponów próbę lub zablokuj powiadomienia w systemie.'}
 finally{on.disabled=off.disabled=false}
 }
 }catch{report31('Nie udało się sprawdzić subskrypcji. Spróbuj ponownie.')}
}
