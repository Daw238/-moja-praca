'use strict';
const localName='moja-praca-21:'+new URL('.',location.href).pathname;
const cfg=window.MPconfig||{};
let api,ownerId='',email='',syncing=false,again=false,conflictRow=null,guestData,known=false,stopped=false,started=false;
const accountSuffix=()=>ownerId?'|'+cfg.url+'|'+ownerId+(window.Access8?.partition?.()||''):'';
const exportState=({version,look,rows,rate})=>({version,look,rows,rate});
function pack(x){
 const {theme,color,pattern,radius,art,font,ui,goals,marks32,quota32,fx32,fav33,beta01,passport621}=x.look;
 return {version:21,rate:x.rate,look:{...(x.look.frames032?{frames032:x.look.frames032}:{}),...(x.look.work30?{work30:x.look.work30}:{}),...(x.look.driver15?{driver15:x.look.driver15}:{}),theme,color,pattern,radius,...(marks32?{marks32}:{}),...(x.look.l4105?{l4105:x.look.l4105}:{}),...(quota32!==undefined?{quota32}:{}),...(x.look.leave119?{leave119:x.look.leave119}:{}),...(fx32?{fx32}:{}),...(fav33?{fav33}:{}),...(beta01?{beta01}:{}),...(passport621?{passport621}:{}),...(ui?{ui}:{}),...(goals?{goals}:{}),art:art===9?0:art||0,font:font||0},
 rows:x.rows.map(({id,day,a,b,rate,tip,only50,dst233,stop268,bonus268})=>({id,day,a,b,rate,tip,...(stop268?{stop268}:{}),...(bonus268?{bonus268}:{}),...(dst233?{dst233}:{}),...(only50?{only50:true}:{})}))};
}
function statusCloud(label,msg,ok=false){
 if(window.Temp8?.enabled&&!navigator.onLine){
  ok=false;
  label=loc312('Offline · sesja tymczasowa','Offline · temporary session','Офлайн · тимчасовий сеанс');
  msg=loc312('Zmiany bez potwierdzenia są tylko w tej karcie. Po 90 sekundach bez połączenia sesja wygaśnie i zmiany przepadną.','Unconfirmed changes exist only in this tab. The session expires and drops them after 90 seconds offline.','Непідтверджені зміни є лише в цій вкладці. Через 90 секунд без зв’язку сеанс завершиться, і ви втратите ці зміни.')
 }else if(window.Temp8?.enabled&&!ok&&!conflictRow&&typeof state==='object'&&state?.token!==state?.base&&!window.E2EE182?.locked){
  msg=loc312('Zaczekaj na potwierdzenie z chmury. Do tej pory zmiany są tylko w tej karcie.','Wait for the cloud to confirm. Until then, changes exist only in this tab.','Дочекайтеся підтвердження з хмари. До цього зміни є лише в цій вкладці.')
 }
 const status=$('syncLabel'),info=$('syncInfo'),flag=String(ok);
 status.dataset.idle250=String(ok||label===(api&&cfg.google?loc312("Konto i chmura · Jak przenieść wpisy?","Account and cloud · How to transfer entries","Обліковий запис і хмара · Як перенести записи?"):api?loc312("Tylko na urządzeniu · Zaloguj się","On device only · Sign in","Лише на пристрої · Увійти"):loc312("Tylko na urządzeniu · Chmura nieaktywna","On device only · Cloud inactive","Лише на пристрої · Хмару вимкнено")));
 if(status.textContent!==label)status.textContent=label;
 if(status.dataset.ok!==flag)status.dataset.ok=flag;
 if(info.textContent!==msg)info.textContent=msg;
 try{window.System612?.refresh()}catch{}
}
function identityChanged(){
 if(window.Temp8?.enabled){Temp8.end();return}
 stopped=true;document.body.style.visibility='hidden';window.E2EE182?.endSession?.();location.replace(new URL('.',location.href).href);
}
// Detect replacement of the same user's session, not a token refresh.
// This client hint never authorizes an operation. The server verifies each session.
function sessionIdentity196(session){
 try{
  const encoded=session.access_token.split('.')[1].replaceAll('-','+').replaceAll('_','/');
  const id=JSON.parse(atob(encoded)).session_id;
  return typeof id==='string'?id:''
 }catch{return ''}
}
let verifyingOtp196=false;
async function bootCloud(){
 const temporary=!!window.Temp8?.enabled;
 const request196=new URLSearchParams(location.search);
 const askTemp=request196.getAll('session').includes('temporary')||request196.has('return196');
 if(askTemp&&(!temporary||!window.Temp8?.ready||!window.Secure196?.enabled))throw Error('temporary unavailable');
 if(temporary&&(!cfg.google||!window.Temp8.ready||!window.Secure196?.enabled))throw Error('temporary unavailable');
 const here=new URL('.',location.href).href;
 const query=new URLSearchParams(location.search);
 const failed=query.has('error')||query.has('error_code')||location.hash.includes('error=')||location.hash.includes('error_code=');
 // Scrub callback credentials even when the SDK or configuration is unavailable.
 const fragment=new URLSearchParams(location.hash.slice(1));
 const clean=new URLSearchParams(query);
 const sensitive=['code','state','error','error_code','error_description','access_token','refresh_token','id_token','token_hash','provider_token','provider_refresh_token','expires_in','expires_at','token_type'];
 if(sensitive.some(k=>query.has(k)||fragment.has(k))||failed){
  for(const k of sensitive)clean.delete(k);
  history.replaceState(null,'',here+(clean.size?'?'+clean:''))
 }
 if(/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.url)&&/^sb_publishable_[a-zA-Z0-9_-]+$/.test(cfg.key)){
 api=MPsdk.createClient(cfg.url,cfg.key,{auth:{persistSession:!temporary,flowType:'pkce',detectSessionInUrl:false,storageKey:'mp25:'+localName+':'+cfg.url}});
 let fresh=false;
 if(!temporary&&!failed&&query.get('code')&&query.getAll('code').length===1){
 try{const r=await api.auth.exchangeCodeForSession(query.get('code'));if(r.error)throw r.error;fresh=!!r.data?.session?.user?.id}
 catch{warning(loc312("Nie udało się dokończyć logowania. Użyj tej samej przeglądarki.","Sign-in could not finish. Use the same browser.","Не вдалося завершити вхід. Скористайтеся тим самим браузером."))}
 }
 if(failed){history.replaceState(null,'',here);warning(loc312("Logowanie anulowane lub niedostępne.","Sign-in canceled or unavailable.","Вхід скасовано або він недоступний."))}
 const response196=temporary?{data:{session:await Temp8.login(api,cfg)}}:await api.auth.getSession();
 const error=response196.error;
 const existing9=response196.data?.session;
 const data={session:window.Entry9?await Entry9.login(api,existing9,temporary,failed||!!error):existing9};
 if(!existing9&&data.session)fresh=true;
 if(error)warning(loc312("Sprawdź połączenie i zaloguj się ponownie. Otwieram tryb lokalny.","Check your connection and sign in again. Opening local mode.","Перевірте з’єднання й увійдіть знову. Відкриваємо локальний режим."));
 ownerId=data?.session?.user.id||'';email=data?.session?.user.email||'';
 if(temporary){
  if(!ownerId||!data?.session)throw Error('temporary login');
  Access8.session(data.session)
 }
 const login196=sessionIdentity196(data?.session);
 if(!temporary&&ownerId&&window.Logout10?.guard(login196))return new Promise(()=>{});
 if(ownerId&&window.Secure196?.enabled&&!await Access8.preflight(fresh))return new Promise(()=>{});
 api.auth.onAuthStateChange((event,session)=>{
 if(temporary)Access8.session(session);
 if(verifyingOtp196&&event==='SIGNED_IN'&&!ownerId)return;
 const replaced196=login196&&session&&sessionIdentity196(session)!==login196;
 if(!stopped&&((session?.user?.id||'')!==ownerId||replaced196))identityChanged();
 });
 }else if(temporary){Temp8.unavailable('Nie można potwierdzić konfiguracji logowania tymczasowego.');return new Promise(()=>{})}
}
function startSync(){
 if(started)return;started=true;
 window.GamesGate222?.check();
 $('syncLabel').disabled=false;

 $('who').textContent=ownerId?loc312("Konto · ","Account · ","Обліковий запис · ")+(email||ownerId):loc312("Tryb lokalny","Local mode","Локальний режим");
 $('signed').hidden=!ownerId;$('sign').hidden=!!ownerId||!api;
 let choosing252=false;
 function reset252(){choosing252=false;for(const k of ['google','apple'])$(k).disabled=false}
 window.addEventListener('pageshow',e=>{if(e.persisted&&choosing252)reset252()});
 for(const provider of ['google','apple']){
 $(provider).hidden=!cfg[provider];
 $(provider).onclick=async()=>{
 try{
 if(choosing252||ownerId||!api)return;
 if(!navigator.onLine){$('syncInfo').textContent=tr21('Połącz się z internetem i spróbuj ponownie.|Connect to the internet and try again.|Підключіться до інтернету й повторіть спробу.');return}
 choosing252=true;for(const k of ['google','apple'])$(k).disabled=true;
 $('syncInfo').textContent=tr21('Otwieram logowanie…|Opening sign-in…|Відкриваємо вхід…');
 const options={redirectTo:new URL('.',location.href).href};
 if(provider==='google')options.queryParams={prompt:'select_account'};
 const {data,error}=await api.auth.signInWithOAuth({provider,options});
 if(error||!data?.url)throw Error('sign-in');
 }catch{reset252();if(!$("account").open)$("account").showModal();statusCloud(loc312("Tryb lokalny","Local mode","Локальний режим"),loc312("Nie udało się uruchomić logowania. Sprawdź połączenie i konfigurację.","Could not start sign-in. Check your connection and settings.","Не вдалося розпочати вхід. Перевірте з’єднання та налаштування."))}
 };
 }
 $('otp').hidden=!cfg.email;
 $('sendOtp').onclick=async()=>{
 if(!$('mail').reportValidity()||!$('mail').value.trim())return;
 $('sendOtp').disabled=true;
 try{
 const {error}=await api.auth.signInWithOtp({email:$('mail').value.trim()});if(error)throw error;
 $('syncInfo').textContent=loc312("Sprawdź pocztę i wpisz kod w tym oknie.","Check your inbox and enter the code.","Перевірте пошту та введіть код.");
 }catch{$('syncInfo').textContent=loc312("Nie można wysłać kodu. Spróbuj później.","Could not send code. Check your email and try again.","Не вдалося надіслати код. Перевірте адресу й повторіть спробу.")}
 finally{$('sendOtp').disabled=false}
 };
 const clearOtp185=()=>{const pin=$('pin');if(pin)pin.value=''};
 $('account').addEventListener('close',clearOtp185);
 window.addEventListener('pagehide',clearOtp185);
 $('mail').addEventListener('input',clearOtp185);
 $('verifyOtp').onclick=async()=>{
 const token=$('pin').value.trim(),email=$('mail').value.trim();
 if(!token||!email||$('verifyOtp').disabled)return;
 $('verifyOtp').disabled=true;clearOtp185();
 try{
  verifyingOtp196=!!window.Secure196?.enabled&&!ownerId&&!window.Temp8?.enabled;
  const {data,error}=await api.auth.verifyOtp({email,token,type:'email'});if(error)throw error;
  if(verifyingOtp196){
   const uid=data?.session?.user?.id;
   if(!uid||!api||stopped||ownerId)throw Error('session');
   // The old blocked namespace must never open under the fresh OTP login.
   try{Access8.afterOtp196(uid)}finally{identityChanged()}
  }
 }
 catch{$('syncInfo').textContent=loc312("Sprawdź kod, adres e-mail i połączenie.","Check the code, email address and connection.","Перевірте код, адресу та з’єднання.")}
 finally{verifyingOtp196=false;$('verifyOtp').disabled=false}
 };
 if(!ownerId){
 if(api&&cfg.google){
 const panel=document.createElement('section'),message=document.createElement('div'),action=document.createElement('button');
 panel.id='cloudInvite';
 message.textContent=loc312('Historia jest tylko na tym urządzeniu. Zaloguj się, by zapisywać godziny i zarobki w chmurze.','History is only on this device. Sign in to save hours and pay to the cloud.','Історія лише на цьому пристрої. Увійдіть, щоб зберігати години й заробіток у хмарі.');
 action.type='button';action.textContent=loc312('Zaloguj się przez Google','Sign in with Google','Увійти через Google');
 action.onclick=()=>$('google').click();
 message.textContent=loc312('Zapis tylko na tym urządzeniu','Saved only on this device','Збережено лише на цьому пристрої');
 action.textContent=loc312('Zaloguj się','Sign in','Увійти');
 panel.append(message,action);$('syncLabel').before(panel);

 }
 statusCloud(api&&cfg.google?loc312("Konto i chmura · Jak przenieść wpisy?","Account and cloud · How to transfer entries","Обліковий запис і хмара · Як перенести записи?"):api?loc312("Tylko na urządzeniu · Zaloguj się","On device only · Sign in","Лише на пристрої · Увійти"):loc312("Tylko na urządzeniu · Chmura nieaktywna","On device only · Cloud inactive","Лише на пристрої · Хмару вимкнено"),
 api?loc312("Zaloguj się, aby otworzyć historię konta.","Sign in to see your account history.","Увійдіть, щоб побачити історію облікового запису."):loc312("Właściciel strony musi najpierw skonfigurować Supabase. Przed usunięciem aplikacji pobierz kopię JSON.","The site owner needs to configure Supabase first.","Власник сайту має спочатку налаштувати Supabase."));
 return;
 }
 $('logout').onclick=()=>exit26();
 $('synchronize').onclick=()=>{$('account').close();System612.sync()};
 $('fromGuest').onclick=()=>{
 if(!known||!guestData||busy||syncing||conflictRow||state.rows.length||state.look.driver15||state.look.work30||Object.keys(state.look.marks32||{}).length||Object.keys(state.look.leave119||{}).length)return;
 if(confirm(loc312("Skopiować ","Copy ","Скопіювати ")+guestData.rows.length+loc312(" lokalnych wpisów do chmury konta "," local entries to the cloud account "," локальних записів у хмарний обліковий запис ")+(email||ownerId)+loc312("? Kopia lokalna zostanie na urządzeniu.","? The local copy will stay on this device.","? Локальна копія залишиться на пристрої.")))
 save({...pack(guestData),look:{...pack(guestData).look,truckPics15:guestData.look.truckPics15}},$('account'),guestData.rows.map(x=>x.day).sort().pop()||selected,'restore');
 };
 const allowPlain183=()=>!window.E2EE182?.active||confirm(loc312('Ta kopia JSON będzie jawna. Zapiszesz ją poza szyfrowaną synchronizacją. Kontynuować?','This JSON file will be readable outside encrypted sync. Continue?','Ця копія JSON буде відкритою поза зашифрованою синхронізацією. Продовжити?'));
 $('downloadHere').onclick=()=>{if(allowPlain183())$('backup').click()};
 $('downloadThere').onclick=()=>{
 if(!conflictRow||!allowPlain183())return;
 const a=document.createElement('a');a.download=loc312("Chmura-","Cloud-","Хмара-")+iso(new Date())+'.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify(conflictRow.payload)],{type:'application/json'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 };
 if(!window.Temp8?.enabled)readGuest();
 window.addEventListener('online',syncNow);
 window.addEventListener('offline',()=>{clearTimeout(retry41);retryAt158=0;statusCloud(loc312("Offline · zapisy lokalne","Offline · Saved locally","Без мережі · Збережено локально"),loc312("Otwórz aplikację po powrocie internetu, aby sprawdzić synchronizację.","Reopen the app when online to check sync.","Відкрийте застосунок після відновлення мережі для перевірки синхронізації."))});
 // A private wake-up only. Always read and verify the authoritative revision.
 const relayOwner196=ownerId;
 let missed196=false,stamp196='',focus196;
 const current196=()=>ownerId===relayOwner196&&!stopped&&!exiting;
 const editor196=()=>document.querySelector('dialog[open]:not(#account):not(#sync612):not(#intro13)');
 function check196(){
  if(!current196()||document.hidden||!navigator.onLine||conflictRow||editor196()||
     window.E2EE182?.locked||window.E2EE182?.running||window.E2EE182?.pending||
     Date.now()<retryAt158)return;
  if(syncing||busy){if(missed196)again=true;return}
  missed196=false;
  return syncNow(true)
 }
 function resume196(){
  if(!current196()||document.hidden||!navigator.onLine)return;
  clearTimeout(focus196);
  if(!window.E2EE182?.active){
   if(state.token!==state.base||Date.now()-last41>15000)syncNow();
   return
  }
  if(missed196||Date.now()-last41>2000)return check196();
  focus196=setTimeout(check196,2100)
 }
 document.addEventListener('visibilitychange',resume196);
 window.addEventListener('focus',resume196);
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 document.addEventListener('close',()=>{if(again)schedule69(150);else if(missed196)check196()},true);
 window.Performance69?.repeat(()=>{
  if(!current196()||document.hidden||conflictRow||syncing||busy||!navigator.onLine||Date.now()<retryAt158)return;
  if(!window.E2EE182?.active){
   if(Date.now()-last41>=window.Performance69.syncInterval(live41))return syncNow(true);
   return
  }
  const economy=window.Performance69.syncInterval(false)>60000;
  const interval=(live41?30000:15000)*(economy?2:1);
  const elapsed204=Date.now()-last41;
  if(missed196)return check196();
  if(elapsed204>=0&&elapsed204<interval)return;
  if(elapsed204>=0&&elapsed204<120000&&known&&!again&&!fail41&&!retryAt158&&!pending158&&
     state.token===state.base&&window.Access8?.fresh204?.())return;
  return check196()
 },15000);
 syncNow();
 window.addEventListener('accesschange8',()=>{if(current196()){missed196=true;check196()}});
 if(!window.Temp8?.enabled){
  api.channel('mp25-'+ownerId).on('postgres_changes',{event:'*',schema:'public',table:'mp25',filter:'owner=eq.'+ownerId},e=>{if(e.new?.token===state.token)return;hint41=e.new;if(!hintTimer164)hintTimer164=setTimeout(()=>{hintTimer164=0;syncNow()},120)}).subscribe(s=>{const wasLive=live41;live41=s==='SUBSCRIBED';if(live41&&!wasLive)schedule69(350)});
 }
 if(window.Secure196?.enabled){
  // The signal never contains a document. Always verify its revision, and
  // check again after a channel outage even if the browser stayed online.
  let joined281=false,disconnected281=false;
  const wake281=()=>{
   if(!current196())return;
   missed196=true;check196()
  };
  api.channel('secure196-'+ownerId).on('postgres_changes',{event:'*',schema:'public',table:'fajranto_signal196',filter:'owner=eq.'+ownerId},wake281)
   .subscribe(status=>{
    if(!current196())return;
    if(status==='SUBSCRIBED'){
     if(joined281||disconnected281)wake281();
     joined281=true;disconnected281=false
    }else if(['CHANNEL_ERROR','TIMED_OUT','CLOSED'].includes(status))disconnected281=true
   })
 }
}
function readGuest(){
 const req=Local186.request(localName);
 req.onsuccess=()=>{
 const g=Local186.bind(req.result),read=g.transaction('data').objectStore('data').get('all');
 read.onerror=()=>g.close();
 read.onsuccess=()=>{g.close();if(read.result?.unreadable186)return;if(read.result?.rows?.length||read.result?.look?.driver15||read.result?.look?.work30||Object.keys(read.result?.look?.marks32||{}).length||Object.keys(read.result?.look?.leave119||{}).length){guestData=read.result;showImport()}};
 };
}
function showImport(){
 $('fromGuest').hidden=!guestData||!known||!!state.rows.length||!!state.look.driver15||!!state.look.work30||!!Object.keys(state.look.marks32||{}).length||!!conflictRow;
}
function afterLocal(mode){
 if(!ownerId)return;
 conflictRow=null;$('clash').hidden=true;showImport();
 if(mode==='remote')statusCloud(loc312("Zapisano w chmurze","Saved to cloud","Збережено в хмарі"),loc312("Pobrano historię konta.","Account history downloaded.","Історію облікового запису завантажено."),true);
 else statusCloud(loc312("Oczekuje na zapis","Waiting to sync","Очікуємо синхронізації"),loc312("Zmiany są na urządzeniu. Zaczekaj na potwierdzenie chmury.","Changes are on this device. Wait for cloud confirmation.","Зміни збережено на пристрої. Зачекайте на підтвердження з хмари."));
 if(mode!=='remote'||again)syncNow();else B01.ready();
 window.E2EE182?.afterSync?.(mode==='remote')
}
function receive(row,dialog){
 const x=pack(row.payload);
 if(state.look.truckPics15)x.look.truckPics15=state.look.truckPics15;
 if(state.look.wall32)x.look.wall32=state.look.wall32;
 if(state.look.photo){
 for(const k of ['zoom','stretchX','stretchY','pan'])x.look[k]=state.look[k];x.look.photo=state.look.photo;x.look.crop=state.look.crop??50;
 if(state.look.art===9)x.look.art=9;
 }
 const beta01=B01.mergeProgress618(state.look.beta01,x.look.beta01);
 const progressChanged=JSON.stringify(beta01)!==JSON.stringify(x.look.beta01);
 if(progressChanged)x.look.beta01=beta01;
 const profileChanged=x.look.passport621===undefined&&state.look.passport621!==undefined;
 if(profileChanged)x.look.passport621=state.look.passport621;
 // A merged payload must get a new token; never acknowledge it as the old remote payload.
 save(x,dialog,selected,progressChanged||profileChanged?'restore':'remote',row.token,dialog?state:null);
}
// Sync 2.0: exact content equality, not a financial merge. Object key order in JSONB is not meaningful.
function sameSync158(a,b){
 if(a===b)return true;
 if(!a||!b||typeof a!=='object'||typeof b!=='object'||Array.isArray(a)!==Array.isArray(b))return false;
 if(Array.isArray(a))return a.length===b.length&&a.every((v,i)=>sameSync158(v,b[i]));
 const ka=Object.keys(a).filter(k=>a[k]!==undefined),kb=Object.keys(b).filter(k=>b[k]!==undefined);
 return ka.length===kb.length&&ka.every(k=>Object.prototype.hasOwnProperty.call(b,k)&&sameSync158(a[k],b[k]))
}
let pending158=null,retryAt158=0;
// No implicit deletion of the last work history. Approval lives only on
// the exact state committed by the existing conflict confirmation flow.
const chosen277=new WeakMap();
// Only a server-confirmed snapshot may replace a fresh read of a dirty base.
// A local startup record (even one bearing a known revision) is not evidence.
let confirmed281=null;
function baseline281(sent){
 return sent.base&&base41===sent.base&&confirmed281?.token===base41&&confirmed281.owner===ownerId&&
  confirmed281.handle===db&&confirmed281.data===snapshot41?snapshot41:null
}
function approved281(x,row){
 const a=chosen277.get(x);
 return !!a&&a.owner===ownerId&&a.handle===db&&a.token===x.token&&a.base===row.token&&
   sameSync158(a.other,row.payload)&&sameSync158(a.here,pack(x))
}
function hours277(x){return !!(x?.rows?.length||x?.look?.work30?.others?.some(p=>p.rows?.length))}
function records277(x){
 const w=x?.look?.work30;
 return hours277(x)||!!(w?.plans?.length||w?.items?.length||Object.keys(x?.look?.marks32||{}).length||
 w?.others?.some(p=>p.w?.plans?.length||p.w?.items?.length||Object.keys(p.marks32||{}).length))
}
// Count disappearances per workplace, not the net difference. An import can
// replace December with January and still have exactly the same row count.
// Names may change and switching the active job reorders the entire list.
function jobs281(x){
 const w=x.look.work30;
 return [{w,rows:x.rows,marks32:x.look.marks32,l4105:x.look.l4105,driver15:x.look.driver15},...(w?.others||[])]
}
function missing281(before,after,key){
 if(!before?.length)return 0;
 if(!after?.length)return before.length;
 const remaining=new Map();
 for(const x of after){const k=key(x);remaining.set(k,(remaining.get(k)||0)+1)}
 let n=0;
 for(const x of before){
  const k=key(x),left=remaining.get(k)||0;
  if(left)remaining.set(k,left-1);else n++
 }
 return n
}
function risk281(from,to){
 const old=jobs281(from),next=jobs281(to),byScope=new Map();
 const scope=p=>p.w?.scope167??p.w?.name;
 for(const p of next){
  const k=scope(p);
  if(!byScope.has(k))byScope.set(k,[]);
  byScope.get(k).push(p)
 }
 const losses={removed:0,profiles:0,payments:0,plans:0,absences:0};
 let cleared=false;
 const day=r=>r.day;
 const dates=p=>Object.keys(p?.marks32||{});
 const salary=p=>Object.keys(p?.driver15?.salaries||{});
 // Pay items do not have immutable row IDs. Match multiplicity per type and
 // accounting period. Losing a settlement must be visible even if the item stays.
 const pay=x=>JSON.stringify([x.kind,x.month,x.day,x.due168||'']);
 function payLoss(a,b){
  if(!a.length)return 0;
  const buckets=new Map();
  for(const [side,items] of [[0,a],[1,b]])for(const item of items){
   const k=pay(item);
   if(!buckets.has(k))buckets.set(k,[[],[]]);
   buckets.get(k)[side].push(item)
  }
  let lost=0;
  for(const [before,after] of buckets.values()){
   if(!before.length)continue;
   const settled=items=>items.flatMap(x=>x.settled||[]);
   const flags=missing281(settled(before),settled(after),x=>x);
   // One removed record can also remove its own settlement flags.
   lost+=Math.max(before.length-after.length,flags)
  }
  return lost
 }
 for(const p of old){
  const list=byScope.get(scope(p));
  let q=list?.shift();
  // Older saves can have a single implicit job without a work30 object.
  if(!q&&old.length===1&&next.length===1&&(!p.w||!next[0].w))q=next[0];
  if(!q&&old.length===1&&!p.w&&next.length>1)q=next.find(o=>!o.w?.scope167);
  // A new installation's empty placeholder isn't a lost workplace.
  if(p.w&&!q?.w)losses.profiles++;
  if(p.rows.length&&!q?.rows.length)cleared=true;
  losses.removed+=missing281(p.rows,q?.rows,day);
  const a=p.w?.items||[],b=q?.w?.items||[];
  losses.payments+=payLoss(a,b)+missing281(salary(p),salary(q),x=>x);
  losses.plans+=missing281(p.w?.plans,q?.w?.plans,day);
  losses.absences+=Math.max(missing281(dates(p),dates(q),x=>x),Math.max(0,(p.l4105?.entries?.length||0)-(q?.l4105?.entries?.length||0)));
 }
 // A single shift edit or deletion is routine unless it clears the job.
 return cleared||losses.profiles||losses.payments||losses.removed>=2||losses.plans>=2||
  losses.absences>=2||records277(from)&&!records277(to)?losses:null
}
function wipe277(from,to){return !!risk281(from,to)}
function conflictDetails158(local,remote,extraOnly=false){
 const a=pack(local),b=remote;
 const changed=[];
 if(extraOnly){
  // The hour cards do not show changes to pay in the same entries.
  const entries=new Map(b.rows.map(r=>[r.id,r]));
  if(a.rate!==b.rate||a.rows.some(r=>{const other=entries.get(r.id);return other&&(other.rate!==r.rate||other.tip!==r.tip)}))
   changed.push(loc312('Stawki lub napiwki','Rates or tips','Ставки або чайові'))
 }else if(!sameSync158(a.rows,b.rows)||a.rate!==b.rate)changed.push(loc312('Godziny, stawki lub napiwki','Hours, rates or tips','Години, ставки або чайові'));
 if(!sameSync158(a.look.work30,b.look.work30)||!sameSync158(a.look.driver15,b.look.driver15))changed.push(loc312('Profile, grafik lub rozliczenia','Profiles, schedules or settlements','Профілі, графік або розрахунки'));
 if(['marks32','l4105','quota32','leave119'].some(k=>!sameSync158(a.look[k],b.look[k])))changed.push(loc312('Urlop lub L4','Leave or sick leave','Відпустка або лікарняний'));
 const rest=x=>Object.fromEntries(Object.entries(x.look).filter(([k])=>!['work30','driver15','marks32','l4105','quota32','leave119'].includes(k)));
 if(!sameSync158(rest(a),rest(b)))changed.push(loc312('Ustawienia, wygląd lub postęp','Settings, appearance or progress','Налаштування, вигляд або прогрес'));
 if(extraOnly)return changed.join(' · ');
 return changed.length?loc312('Różnice: ','Differences: ','Відмінності: ')+changed.join(' · '):loc312('Różne wersje zapisu','Different saved versions','Різні версії запису')
}
// Preview only. Compare the hours for each work profile and date, irrespective
// of the active profile, row IDs, array order and differences in pay settings.
function conflictHours191(local,remote){
 const profiles=x=>[{w:x.look.work30,rows:x.rows,driver15:x.look.driver15,l4105:x.look.l4105,marks32:x.look.marks32},...(x.look.work30?.others||[])];
 const left=profiles(local),right=profiles(remote),multi=left.length>1||right.length>1;
 const days=new Map(),groups=new Map();
 for(const [side,list] of [['here',left],['cloud',right]]){
  for(const profile of list){
   const {w,rows}=profile;
   const scope=multi&&w?Payroll.scope167(w):'';
   if(!groups.has(scope))groups.set(scope,{profile:multi?w?.name||'':'',months:new Set()});
   const group=groups.get(scope);
   group[side]=profile;
   for(const d of [typeof selected==='string'?selected:iso(new Date()),iso(new Date()),
      ...(w?.terms||[]).map(t=>t.day),...(w?.items||[]).flatMap(x=>[x.month,x.until,...(x.settled||[])]),
      ...Object.keys(profile.marks32||{}),...Object.keys(w?.delivery50?.logs||{}),
      ...Object.keys(profile.driver15?.salaries||{}),...Object.keys(w?.leave120?.entries||{}),
      ...(profile.l4105?.entries||[]).flatMap(x=>Object.keys(x.finance?.months||{}))]){
    if(d)group.months.add(d.slice(0,7))
   }
   for(const r of rows){
    const key=JSON.stringify([scope,r.day]);
    let pair=days.get(key);
    if(!pair){pair={day:r.day,profile:multi?w?.name||'':'',here:[],cloud:[],hereMin:0,cloudMin:0};days.set(key,pair)}
    pair[side+'Min']+=length233(r);
    for(const piece of parts(r))group.months.add(piece.d.slice(0,7));
    const pay=' · '+money(r.rate)+'/h · '+loc312('napiwek','tip','чайові')+' '+money(r.tip);
    pair[side].push((r.only50?duration(r.b):clock(r.a)+'–'+clock(r.b)+(r.b<r.a?' (+1)':'')+(r.dst233?' ['+(r.dst233>0?'+60':'−60')+' min]':''))+pay)
   }
  }
 }
 const changed=[];
 for(const pair of days.values()){
  pair.here=pair.here.sort().join(', ');pair.cloud=pair.cloud.sort().join(', ');
  if(pair.here!==pair.cloud||pair.hereMin!==pair.cloudMin){
   changed.push(pair)
  }
 }
 // A pay rule, absence, transfer or bonus can change totals without changing any shift.
 const months=[];
 for(const group of groups.values()){
  const books={};
  function result(side,k){
   const p=group[side];
   if(!p)return null;
   try{
    books[side]??=Payroll.book(p.w||Payroll.blank(''),p.rows,p.driver15,p.l4105,p.marks32);
    const z=books[side].get(k);
    return {minutes:z.minutes,net:z.net,tips:z.tips,balance:z.balance,received:z.received167,estimated:z.estimated}
   }catch{return {unavailable:true}}
  }
  for(const k of group.months){
   const a=result('here',k),b=result('cloud',k);
   if(!a?.unavailable&&!b?.unavailable&&sameSync158(a,b))continue;
   const balance=a?.balance!==b?.balance||a?.received!==b?.received;
   function describe(z){
    if(!z)return loc312('Brak profilu','No profile','Немає профілю');
    if(z.unavailable)return loc312('Sprawdź rozliczenie miesiąca','Review monthly pay','Перевірте місячний розрахунок');
    return duration(z.minutes)+' · '+loc312('netto z napiwkami','net with tips','нетто з чайовими')+' '+(z.estimated?'≈ ':'')+money(z.net+z.tips)
     +' · '+loc312('napiwki','tips','чайові')+' '+money(z.tips)
     +(balance?' · '+loc312('otrzymano','received','отримано')+' '+money(z.received)+' · '+loc312('saldo','balance','баланс')+' '+money(z.balance):'')
   }
   months.push({day:k+'-01',monthly:true,profile:group.profile,hereTotals:a,cloudTotals:b,here:describe(a),cloud:describe(b)})
  }
 }
 return changed.sort((a,b)=>b.day.localeCompare(a.day)).concat(months.sort((a,b)=>b.day.localeCompare(a.day)))
}
function showConflict158(row){
 // A second wake-up can repeat the same snapshot. Keep the user's choice
 // only when both the cloud revision and its full contents are unchanged.
 if(!conflictRow||conflictRow.token!==row.token||!sameSync158(conflictRow.payload,row.payload))conflictRow=row;
 $('clash').hidden=false;showImport();
 statusCloud(loc312("Wybierz wersję danych","Choose data version","Виберіть версію даних"),loc312("Zapisy różnią się. Synchronizacja poczeka na Twój wybór.","The versions differ. Sync is paused until you choose.","Версії відрізняються. Синхронізацію призупинено до вашого вибору."));
}
// The selected card is a preview. Only the separate confirmation button
// may commit, and only while this exact comparison is still visible.
async function choose158(useCloud,stillSelected){
 if(!conflictRow||syncing||busy||window.E2EE182?.running||stopped||exiting||!ownerId||
    !navigator.onLine||!stillSelected())return;
 const row=conflictRow,local=state,scope=ownerId,handle237=db,{rev,token,base}=local;
 syncing=true;clearTimeout(retry41);retryAt158=0;
 try{
  const secure237=await window.E2EE182?.read(local,true);
  if(stopped||exiting||scope!==ownerId||db!==handle237)return;
  const {data:latest,error}=secure237||await api.from('mp25').select('token,payload').eq('owner',scope).maybeSingle();
  if(stopped||exiting||scope!==ownerId||db!==handle237||!stillSelected()||!navigator.onLine)return;
  if(error)throw Error('read');
  if(busy||state!==local||state.rev!==rev||state.token!==token||state.base!==base||conflictRow!==row){again=true;return}
  // The explicitly confirmed choice applies only to the exact versions shown.
  if(!latest||latest.token!==row.token||!sameSync158(latest.payload,row.payload)){again=true;statusCloud(loc312('Wersja danych uległa zmianie','Data version changed','Версія даних змінилася'),loc312('Sprawdzam ponownie. Wybierz na podstawie aktualnych kopii.','Checking again. Choose using the current copies.','Перевіряємо знову. Виберіть актуальні копії.'));return 'changed'}
  validate(latest.payload,true);
  // A restored document can still bear the old token. Never patch against
  // a local snapshot that the comparison has just shown to be incomplete.
  snapshot41=structuredClone(latest.payload);base41=latest.token;confirmed281=null;
  if(useCloud)receive(latest,$('account'));else{
   const beta01=B01.mergeProgress618(latest.payload.look.beta01,state.look.beta01);
   save({look:{...state.look,beta01}},$('account'),selected,'restore',latest.token,latest.payload);
  }
 }catch{statusCloud(loc312('Nie potwierdzono aktualnej wersji','Current version not confirmed','Поточну версію не підтверджено'),loc312('Nic nie zastąpiono. Sprawdź połączenie i spróbuj ponownie.','Nothing was replaced. Check the connection and try again.','Нічого не замінено. Перевірте з’єднання та повторіть спробу.'));return 'failed'}
 finally{syncing=false;try{window.System612?.refresh();window.E2EE182?.afterSync?.()}catch{}if(again&&!stopped)schedule69(700)}
}
function acknowledge(sent,remoteToken=sent.token,payload=pack(sent)){
 return new Promise((resolve,reject)=>{
 const account=ownerId,handle=db;
 const stale=()=>stopped||exiting||ownerId!==account||db!==handle;
 const tx=handle.transaction('data','readwrite'),s=tx.objectStore('data'),req=s.get('all');let written;
 req.onsuccess=()=>{
 const x=req.result;
 if(stale()||!x||x.rev!==state.rev||x.token!==state.token||(x.base??null)!==(sent.base??null)||(state.base??null)!==(sent.base??null)){tx.abort();return}
 // A later local edit stays dirty; acknowledge only the server's confirmed base.
 x.base=remoteToken;if(x.token===sent.token)x.token=remoteToken;
 written={rev:x.rev,token:x.token,base:x.base};s.put(x,'all');
 };
 tx.oncomplete=()=>{
 if(stale()||!written||state.rev!==written.rev){reject(Error('stale'));return}
 state.base=written.base;state.token=written.token;snapshot41=structuredClone(payload);base41=remoteToken;
 confirmed281={token:base41,data:snapshot41,owner:account,handle};
 if(pending158?.token===remoteToken||pending158?.token===sent.token)pending158=null;
 resolve();try{window.System612?.confirmed()}catch{}
 };
 tx.onabort=()=>reject(Error('stale'));
 });
}
let deferred69,hintTimer164=0;function schedule69(ms){clearTimeout(deferred69);deferred69=setTimeout(syncNow,ms)}
async function syncNow(quiet196=false){
 clearTimeout(deferred69);clearTimeout(hintTimer164);hintTimer164=0;
 if(!ownerId||stopped||!db||typeof recovering645!=="undefined"&&recovering645)return;
 if(syncing||busy||window.E2EE182?.running){again=true;return}
 if(!navigator.onLine&&window.E2EE182?.active&&state.token!==state.base){
  clearTimeout(retry41);retryAt158=0;statusCloud(loc312('Offline · zmiany w kolejce','Offline · changes queued','Офлайн · зміни в черзі'),loc312('Dane zapisane na urządzeniu. Po połączeniu sprawdzę wersję w chmurze przed wysłaniem.','Saved on this device. The cloud version will be checked before upload when online.','Збережено на пристрої. Після підключення перевіримо версію у хмарі перед надсиланням.'));return
 }
 if(!navigator.onLine){clearTimeout(retry41);retryAt158=0;statusCloud(loc312("Offline · zapisy lokalne","Offline · Saved locally","Без мережі · Збережено локально"),loc312("Zostaw aplikację otwartą po odzyskaniu połączenia.","Keep the app open when you reconnect.","Після відновлення мережі залиште застосунок відкритим."));return}
 clearTimeout(retry41);retryAt158=0;last41=Date.now();syncing=true;again=false;
 const syncOwner185=ownerId,syncDb237=db;
 const original277=state,sent={...state},dirty=(sent.token??null)!==(sent.base??null);
 const table=()=>api.from('mp25');
 if(quiet196!==true)statusCloud(loc312("Sprawdzam chmurę…","Checking cloud…","Перевіряємо хмару…"),loc312("Trwa sprawdzanie historii konta.","Checking account history.","Перевіряємо історію облікового запису."));
 try{
 const sentAt69=performance.now();const {data:row,error}=await read41(table,sent,quiet196!==true);if(!error)window.Performance69?.response(performance.now()-sentAt69,'cloud');
 if(error||stopped||exiting||ownerId!==syncOwner185||db!==syncDb237)throw Error();
 if(busy||state!==original277||state.rev!==sent.rev){again=true;return}
 if(row&&(typeof row.token!=='string'||!row.token))throw Error('invalid');
 if(row?.payload)validate(row.payload,true);
 if(row&&row.token===sent.token&&(!known||conflictRow?.token===row.token)&&!row.payload)throw Error('missing history');
 if(row){
  // A stale local base must never authorize replacing the history of another
  // revision. For competing edits the normal conflict path below still wins.
  if(dirty&&row.token===sent.base){
   const prior=row.payload||baseline281(sent);
   if(!prior)throw Error('missing history');
   if(chosen277.has(original277)||wipe277(prior,sent)){
    const compare={token:row.token,payload:prior};
    if(!approved281(original277,compare)){fail41=0;showConflict158(compare);return}
   }
   // Never patch from the wrong local snapshot after a restart or restore.
   if(base41===sent.base&&row.payload&&!sameSync158(snapshot41,row.payload)){
    snapshot41=null;base41=null;confirmed281=null
   }
  }else if(!dirty&&row.token!==sent.token&&row.payload&&wipe277(sent,row.payload)){
   fail41=0;showConflict158(row);return
  }
  if(row.token===sent.token&&row.payload&&
     (wipe277(row.payload,sent)||wipe277(sent,row.payload))){
   fail41=0;showConflict158(row);return
  }
 }
 known=true;showImport();
 if(row){
 if(row.token===sent.token){
 if(dirty)await acknowledge(sent);
 else if(row.payload&&!baseline281(sent)){
  snapshot41=structuredClone(row.payload);base41=row.token;
  confirmed281={token:base41,data:snapshot41,owner:syncOwner185,handle:syncDb237}
 }
 }else if(!dirty){
 if(!row.payload)throw Error('invalid');
 fail41=0;
 if(document.querySelector('dialog[open]:not(#account):not(#sync612):not(#intro13)')){again=true;statusCloud(loc312("Nowe dane w chmurze","New cloud data","Нові дані в хмарі"),loc312("Zamknij formularz, aby pobrać zmiany.","Close the form to download changes.","Закрийте форму, щоб завантажити зміни."));return}
 receive(row);return;
 }else if(row.token!==sent.base){
 if(!row.payload)throw Error('invalid');
 const local=pack(sent);
 if(sameSync158(local,row.payload)){
  // Two tokens for precisely the same payload: adopt the verified token, no cloud rewrite.
  await acknowledge(sent,row.token,local);
 }else if(pending158&&pending158.token===row.token&&(pending158.base??null)===(sent.base??null)&&sameSync158(pending158.payload,row.payload)){
  // Lost upload response; our previous edit is already on the server. Keep newer edits pending.
  await acknowledge(pending158,row.token,pending158.payload);
 }else{
  fail41=0;showConflict158(row);return;
 }
 if((state.token??null)!==(state.base??null)){again=true;return}
 } 
 }else if(sent.base){known=false;showImport();statusCloud(loc312("Zapis wstrzymany","Sync paused","Синхронізацію призупинено"),loc312("Brak poprzedniej wersji w chmurze. Pobierz kopię JSON.","Previous cloud version missing. Download a JSON backup.","У хмарі немає попередньої версії. Завантажте копію JSON."));return}
 if(dirty&&(state.token??null)!==(state.base??null)&&row?.token!==sent.token){
 const body={token:sent.token,payload:structuredClone(pack(sent))};
 validate(body.payload);
 pending158={token:sent.token,base:sent.base,payload:body.payload};
 if(!navigator.onLine)throw Error('offline');
 const result=await send41(table,row,body,sent);
 if(stopped||exiting||ownerId!==syncOwner185||db!==syncDb237)throw Error('stale');
 if(result.error||result.data?.token!==sent.token){if(result.error?.code==='23505'||(!result.error&&!result.data))again=true;throw Error()}
 await acknowledge(sent,sent.token,body.payload);
 }
 if(stopped||exiting||ownerId!==syncOwner185||db!==syncDb237)return;
 if((state.token??null)!==(state.base??null)){again=true;return}
 fail41=0;pending158=null;chosen277.delete(state);remember41(state);conflictRow=null;$('clash').hidden=true;B01.ready();
 window.Hub60?.synced();statusCloud(row||dirty?loc312("Zapisano w chmurze","Saved to cloud","Збережено в хмарі"):loc312("Konto aktywne · brak wpisów","Account active · No entries","Обліковий запис активний · Немає записів"),
 row||dirty?loc312("Ostatnie sprawdzenie · ","Last checked · ","Остання перевірка · ")+localTime(Date.now()):loc312("Dodaj zmianę lub przenieś dane lokalne. Możesz też wczytać kopię JSON w ustawieniach.","Add a shift, copy local data or restore a JSON backup in settings.","Додайте зміну, скопіюйте локальні дані або відновіть копію JSON у налаштуваннях."),!!row||dirty);
 window.E2EE182?.afterSync?.(true);
 }catch(e){
 if(stopped||exiting||ownerId!==syncOwner185||db!==syncDb237)return;
 if(window.E2EE182?.locked){known=false;
 if(window.Temp8?.enabled){statusCloud('Potwierdź dostęp','Zatwierdź dostęp na zaufanym telefonie. Nie wpisuj tu klucza.');return}
 statusCloud(loc312('Odzyskaj dostęp','Recover access','Відновити доступ'),loc312('Prywatność → Odzyskaj dostęp. Zmiany pozostają lokalne.','Privacy → Recover access. Changes stay local.','Приватність → Відновити доступ. Зміни залишаються локальними.'));return}
 window.Hub60?.log('FJR-104');if(!again&&e.message!=='stale'){const delay=Math.min(300000,5000*2**Math.min(fail41++,6));retryAt158=Date.now()+delay;retry41=setTimeout(()=>{retryAt158=0;if(!document.hidden)syncNow()},delay)}
 statusCloud(loc312("Brak potwierdzenia zapisu","Save unconfirmed","Збереження не підтверджено"),e.message==='stale'?loc312("Odśwież aplikację.","Refresh the app.","Оновіть застосунок."):loc312("Sprawdź połączenie i konto. Zachowaj kopię JSON. Aplikacja ponowi próbę.","Check your connection and account. Keep a JSON backup. The app will retry.","Перевірте з’єднання й обліковий запис. Збережіть копію JSON. Застосунок повторить спробу."));
 }finally{syncing=false;try{window.System612?.refresh();window.E2EE182?.afterSync?.()}catch{}if(again&&!document.querySelector('dialog[open]:not(#account):not(#sync612):not(#intro13)'))schedule69(700)}
}

let live41=false,last41=0,base41=null,snapshot41=null,noPatch41=false,retry41,fail41=0,hint41;
function remember41(x){
 if(x.token&&x.base===x.token&&x.token!==base41){
 snapshot41=structuredClone(pack(x));base41=x.token
 }
}
function patch41(sent,next){
 if(!sent.base||sent.base!==base41||!snapshot41||noPatch41)return;
 const old=snapshot41.rows,rows=next.rows,same=sameSync158;
 let i=0,k=0,min=Math.min(old.length,rows.length);
 while(i<min&&same(old[i],rows[i]))i++;
 while(k<min-i&&same(old.at(-1-k),rows.at(-1-k)))k++;
 const meta={};
 for(const field of ['look','version','rate'])if(!same(snapshot41[field],next[field]))meta[field]=next[field];
 const args={p_base:sent.base,p_next:sent.token,p_size:old.length,p_start:i,p_drop:old.length-k-i,p_rows:rows.slice(i,rows.length-k),p_meta:meta};
 if(JSON.stringify(args).length<JSON.stringify(next).length*.85)return args
}
async function send41(table,row,body,sent){
 if(window.E2EE182?.active)return window.E2EE182.write(body,sent);
 if(!['legacy','pilot'].includes(window.E2EE182?.mode))throw Error('unknown');
 const account185=ownerId,handle237=db;if(!account185||stopped||exiting)throw Error('session');
 if(window.Temp8?.enabled)throw Error("locked");
 // Before opt-in, keep compact conditional patches on the general rollout.
 // Invited 201 accounts retain the original checked full-write protocol.
 const offered=window.Secure196?.enabled&&window.E2EE182?.mode==='pilot';
 if(offered&&!window.E2EE182.rollout202)return Access8.legacyWrite(sent.base,body.token,body.payload);
 const patch=row&&patch41(sent,body.payload);
 if(patch){
 const r=await api.rpc('f41_patch',patch);
 if(!r.error&&r.data===sent.token)return {data:{token:r.data}};
 if(['PGRST202','42883'].includes(r.error?.code))noPatch41=true;
 else if(r.error)return r;
 else {noPatch41=true;return {data:null}}
 }
 if(stopped||exiting||ownerId!==account185||db!==handle237)throw Error('session');
 if(offered)return Access8.legacyWrite(sent.base,body.token,body.payload);
 const q=row?table().update(body).eq('owner',ownerId).eq('token',sent.base):table().insert({...body,owner:ownerId});
 return q.select('token').maybeSingle()
}
async function read41(table,sent,explicit281=false){
 const owner237=ownerId,handle237=db;
 const check=()=>{if(!owner237||owner237!==ownerId||handle237!==db||stopped||exiting)throw Error('stale')};
 check();
 const dirty281=sent.token!==sent.base;
 const cached281=dirty281&&baseline281(sent);
 // On startup a stored token can survive a partial restoration. Recheck
 // the document once and keep any unresolved same-token comparison alive.
 const verify281=!!sent.token&&!dirty281&&(explicit281||!baseline281(sent)||conflictRow?.token===sent.token);
 const full277=verify281||!!(dirty281&&sent.base&&(!cached281||wipe277(cached281,sent)));
 const secure=await window.E2EE182.read(sent,full277);check();
 if(secure){
  if(full277&&secure.data&&!secure.data.payload)throw Error('missing history');
  return secure
 }
 if(window.Temp8?.enabled)throw Error('locked');
 const get=async fields=>{check();const result=await table().select(fields).eq('owner',owner237).maybeSingle();check();return result};
 const r=await get('token');
 if(r.error||!r.data||(!full277&&(r.data.token===sent.token||r.data.token===sent.base)))return r;
 if(hint41?.token===r.data.token&&hint41.payload?.rows&&hint41.owner===ownerId){
 const data=hint41;hint41=null;
 try{validate(data.payload);return {data}}catch{}
 }
 return get('token,payload')
}
