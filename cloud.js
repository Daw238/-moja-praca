'use strict';
const localName='moja-praca-21:'+new URL('.',location.href).pathname;
const cfg=window.MPconfig||{};
let api,ownerId='',email='',syncing=false,again=false,conflictRow=null,guestData,known=false,stopped=false,started=false;
const accountSuffix=()=>ownerId?'|'+cfg.url+'|'+ownerId:'';
const exportState=({version,look,rows,rate})=>({version,look,rows,rate});
function pack(x){
 const {theme,color,pattern,radius,art,font}=x.look;
 return {version:21,rate:x.rate,look:{theme,color,pattern,radius,art:art===9?0:art||0,font:font||0},
 rows:x.rows.map(({id,day,a,b,rate,tip})=>({id,day,a,b,rate,tip}))};
}
function statusCloud(label,msg,ok=false){
 $('syncLabel').textContent=label;$('syncLabel').dataset.ok=String(ok);
 $('syncInfo').textContent=msg;
}
function identityChanged(){
 stopped=true;document.body.style.visibility='hidden';location.replace(new URL('.',location.href).href);
}
async function bootCloud(){
 const here=new URL('.',location.href).href;
 const query=new URLSearchParams(location.search);
 const failed=query.has('error')||location.hash.includes('error=');
 if(query.has('code')||failed)history.replaceState(null,'',here+location.search);
 if(/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.url)&&/^sb_publishable_[a-zA-Z0-9_-]+$/.test(cfg.key)){
 api=MPsdk.createClient(cfg.url,cfg.key,{auth:{flowType:'pkce',detectSessionInUrl:false,storageKey:'mp25:'+localName+':'+cfg.url}});
 if(query.has('code')){
 history.replaceState(null,'',here);
 try{const r=await api.auth.exchangeCodeForSession(query.get('code'));if(r.error)throw r.error}
 catch{warning('Nie udało się dokończyć logowania. Użyj tej samej przeglądarki lub kodu e-mail.')}
 }
 if(failed){history.replaceState(null,'',here);warning('Logowanie anulowane lub niedostępne.')}
 const {data,error}=await api.auth.getSession();
 if(error)warning('Sprawdź połączenie i zaloguj się ponownie. Otwieram tryb lokalny.');
 ownerId=data?.session?.user.id||'';email=data?.session?.user.email||'';
 api.auth.onAuthStateChange((event,session)=>{
 if((session?.user.id||'')!==ownerId&&!stopped)identityChanged();
 });
 }
}
function startSync(){
 if(started)return;started=true;
 $('syncLabel').disabled=false;
 $('syncLabel').onclick=()=>$('account').showModal();
 $('who').textContent=ownerId?'Konto · '+(email||ownerId):'Tryb lokalny';
 $('signed').hidden=!ownerId;$('sign').hidden=!!ownerId||!api;
 for(const provider of ['google','apple']){
 $(provider).hidden=!cfg[provider];
 $(provider).onclick=async()=>{
 try{
 const {error}=await api.auth.signInWithOAuth({provider,options:{redirectTo:new URL('.',location.href).href}});
 if(error)throw error;
 }catch{statusCloud('Tryb lokalny','Nie udało się uruchomić logowania. Sprawdź połączenie i konfigurację.')}
 };
 }
 $('otp').hidden=!cfg.email;
 $('sendOtp').onclick=async()=>{
 if(!$('mail').reportValidity()||!$('mail').value.trim())return;
 $('sendOtp').disabled=true;
 try{
 const {error}=await api.auth.signInWithOtp({email:$('mail').value.trim()});if(error)throw error;
 $('syncInfo').textContent='Sprawdź pocztę i wpisz kod w tym oknie.';
 }catch{$('syncInfo').textContent='Nie można wysłać kodu. Spróbuj później.'}
 finally{$('sendOtp').disabled=false}
 };
 $('verifyOtp').onclick=async()=>{
 try{const {error}=await api.auth.verifyOtp({email:$('mail').value.trim(),token:$('pin').value.trim(),type:'email'});if(error)throw error}
 catch{$('syncInfo').textContent='Sprawdź kod, adres e-mail i połączenie.'}
 };
 if(!ownerId){
 statusCloud(api?'Tylko na urządzeniu · Zaloguj się':'Tylko na urządzeniu · Chmura nieaktywna',
 api?'Zaloguj się, aby otworzyć historię konta.':'Właściciel strony musi najpierw skonfigurować Supabase. Przed usunięciem aplikacji pobierz kopię JSON.');
 return;
 }
 $('logout').onclick=async()=>{
 if(busy||syncing)return alert('Poczekaj na zakończenie zapisu.');
 if(state.token!==state.base&&!confirm('Są niewysłane zmiany. Pobierz kopię przed usunięciem aplikacji. Wylogować?'))return;
 try{const {error}=await api.auth.signOut({scope:'local'});if(error)throw error;if(!stopped)identityChanged()}
 catch{alert('Nie wylogowano. Sprawdź połączenie.')}
 };
 $('synchronize').onclick=syncNow;
 $('fromGuest').onclick=()=>{
 if(!known||!guestData||busy||syncing||conflictRow||state.rows.length)return;
 if(confirm('Skopiować '+guestData.rows.length+' lokalnych wpisów do chmury konta '+(email||ownerId)+'? Kopia lokalna zostanie na urządzeniu.'))
 save(pack(guestData),$('account'),guestData.rows.map(x=>x.day).sort().pop(),'restore');
 };
 $('downloadHere').onclick=()=>$('backup').click();
 $('downloadThere').onclick=()=>{
 if(!conflictRow)return;
 const a=document.createElement('a');a.download='Chmura-'+iso(new Date())+'.json';
 a.href=URL.createObjectURL(new Blob([JSON.stringify(conflictRow.payload)],{type:'application/json'}));document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000);
 };
 for(const id of ['useHere','useThere'])$(id).onclick=()=>{
 if(!conflictRow||syncing||busy)return;
 const useCloud=id==='useThere';
 if(!confirm(useCloud?'Zastąpić dane na telefonie wersją z chmury?':'Zastąpić dane w chmurze wersją z telefonu?'))return;
 const row=conflictRow;
 if(useCloud)receive(row,$('account'));else save({},$('account'),selected,'restore',row.token);
 };
 readGuest();
 window.addEventListener('online',syncNow);
 window.addEventListener('offline',()=>statusCloud('Offline · zapisy lokalne','Otwórz aplikację po powrocie internetu, aby sprawdzić synchronizację.'));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)syncNow()});
 window.addEventListener('pageshow',e=>{if(e.persisted)location.reload()});
 document.querySelectorAll('dialog').forEach(el=>el.addEventListener('close',()=>{if(again)setTimeout(syncNow,150)}));
 setInterval(()=>{if(!document.hidden)syncNow()},60000);
 syncNow();
 api.channel('mp25-'+ownerId).on('postgres_changes',{event:'*',schema:'public',table:'mp25',filter:'owner=eq.'+ownerId},()=>syncNow()).subscribe(s=>{if(s==='SUBSCRIBED')syncNow()});
}
function readGuest(){
 const req=indexedDB.open(localName,1);
 req.onupgradeneeded=()=>req.result.createObjectStore('data');
 req.onsuccess=()=>{
 const g=req.result,read=g.transaction('data').objectStore('data').get('all');
 read.onsuccess=()=>{g.close();if(read.result?.rows.length){guestData=read.result;showImport()}};
 };
}
function showImport(){
 $('fromGuest').hidden=!guestData||!known||!!state.rows.length||!!conflictRow;
}
function afterLocal(mode){
 if(!ownerId)return;
 conflictRow=null;$('clash').hidden=true;showImport();
 if(mode==='remote')statusCloud('Zapisano w chmurze','Pobrano historię konta.',true);
 else statusCloud('Oczekuje na zapis','Zmiany są na urządzeniu. Zaczekaj na potwierdzenie chmury.');
 syncNow();
}
function receive(row,dialog){
 const x=pack(row.payload);
 if(state.look.photo){
 x.look.photo=state.look.photo;x.look.crop=state.look.crop??50;
 if(state.look.art===9)x.look.art=9;
 }
 save(x,dialog,selected,'remote',row.token);
}
function acknowledge(sent){
 return new Promise((resolve,reject)=>{
 const tx=db.transaction('data','readwrite'),s=tx.objectStore('data'),req=s.get('all');
 req.onsuccess=()=>{
 const x=req.result;
 if(!x||x.rev!==state.rev||x.base!==sent.base){tx.abort();return}
 x.base=sent.token;s.put(x,'all');
 };
 tx.oncomplete=()=>{state.base=sent.token;resolve()};
 tx.onabort=()=>reject(Error('stale'));
 });
}
async function syncNow(){
 if(!ownerId||stopped)return;
 if(syncing||busy){again=true;return}
 if(!navigator.onLine){statusCloud('Offline · zapisy lokalne','Zostaw aplikację otwartą po odzyskaniu połączenia.');return}
 syncing=true;again=false;
 const sent=state,dirty=sent.token!==sent.base;
 const table=()=>api.from('mp25');
 statusCloud('Sprawdzam chmurę…','Trwa sprawdzanie historii konta.');
 try{
 const {data:row,error}=await table().select('token,payload').eq('owner',ownerId).maybeSingle();
 if(error||stopped)throw Error();
 if(busy||state.rev!==sent.rev){again=true;return}
 known=true;showImport();
 if(row){
 validate(row.payload);
 if(row.token===sent.token){
 if(dirty)await acknowledge(sent);
 }else if(!dirty){
 if(document.querySelector('dialog[open]:not(#account)')){again=true;statusCloud('Nowe dane w chmurze','Zamknij formularz, aby pobrać zmiany.');return}
 receive(row);return;
 }else if(row.token!==sent.base){
 conflictRow=row;$('clash').hidden=false;showImport();
 $('counts').textContent='Wpisy na telefonie · '+state.rows.length+' / w chmurze · '+row.payload.rows.length;
 statusCloud('Wybierz wersję danych','Wstrzymano zapis, bo zmiany są na dwóch urządzeniach.');return;
 }
 }else if(sent.base){statusCloud('Zapis wstrzymany','Brak poprzedniej wersji w chmurze. Pobierz kopię JSON.');return}
 if(dirty&&row?.token!==sent.token){
 const body={token:sent.token,payload:pack(sent)};
 const q=row?table().update(body).eq('owner',ownerId).eq('token',sent.base):table().insert({...body,owner:ownerId});
 const result=await q.select('token').maybeSingle();
 if(result.error||!result.data){if(result.error?.code==='23505'||!result.error)again=true;throw Error()}
 await acknowledge(sent);
 }
 if(state.token!==state.base){again=true;return}
 conflictRow=null;$('clash').hidden=true;
 statusCloud(row||dirty?'Zapisano w chmurze':'Konto aktywne · brak wpisów',
 row||dirty?'Ostatnie sprawdzenie · '+localTime(Date.now()):'Dodaj zmianę lub przenieś dane lokalne. Możesz też wczytać kopię JSON w ustawieniach.',!!row||dirty);
 }catch(e){
 statusCloud('Brak potwierdzenia zapisu',e.message==='stale'?'Odśwież aplikację.':'Sprawdź połączenie i konto. Zachowaj kopię JSON. Aplikacja ponowi próbę.');
 }finally{syncing=false;if(again&&!document.querySelector('dialog[open]:not(#account)'))setTimeout(syncNow,700)}
}
