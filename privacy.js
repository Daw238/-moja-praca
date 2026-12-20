'use strict';
const lockStore='mp26-lock:'+localName;
let lockRecord,lockMode='',firstCode='',verifying=false,opening,exiting=false;
function refreshLock(){
 lockRecord=JSON.parse(localStorage.getItem(lockStore)||'null');
 $('pinStatus').textContent=lockRecord?'PIN włączony na tym urządzeniu':'PIN wyłączony';
 $('removePin').hidden=$('nowLock').hidden=!lockRecord;
 $('setPin').hidden=!!lockRecord;
 $('danger26').hidden=!ownerId;update31();
}
function gate(mode){
 gateId31++;lockMode=mode;update31();
 const required=mode==='unlock';
 document.body.classList.toggle('guarded',required);
 $('cancel26').hidden=required;$('pinError').textContent='';$('code26').value='';
 $('pinAsk').textContent={enableBio:'Potwierdź PIN i utwórz klucz',disableBio:'Potwierdź PIN, aby odłączyć klucz',unlock:'Wpisz 6-cyfrowy PIN',new:'Wybierz 6-cyfrowy PIN',confirm:'Powtórz nowy PIN',remove:'Wpisz PIN, aby wyłączyć blokadę'}[mode];
 if(!$('gate26').open)$('gate26').showModal();
 if($('unlock31').hidden)$('code26').focus();else $('unlock31').focus();
}
function dismissGate(){
 gateId31++;lockMode='';firstCode='';$('code26').value='';$('gate26').close();document.body.classList.remove('guarded');
 if(opening){opening();opening=null}
}
async function derive26(pin,salt){
 const key=await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits']);
 return Array.from(new Uint8Array(await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',salt:new Uint8Array(salt),iterations:600000},key,256))).join('.');
}
$('gate26').oncancel=e=>{e.preventDefault();if(lockMode!=='unlock'&&!verifying)dismissGate()};
$('cancel26').onclick=()=>{if(!verifying&&lockMode!=='unlock')dismissGate()};
$('gateForm').onsubmit=async e=>{
 e.preventDefault();if(verifying||active31)return;
 const code=$('code26').value,mode=lockMode;$('code26').value='';
 if(!/^\d{6}$/.test(code))return;
 verifying=true;
 try{
 refreshLock();
 if(mode==='new'){firstCode=code;gate('confirm');return}
 if(mode==='confirm'){
 if(firstCode!==code){gate('new');$('pinError').textContent='Kody różniły się. Spróbuj ponownie.';return}
 const salt=Array.from(crypto.getRandomValues(new Uint8Array(16)));
 const hash=await derive26(code,salt);
 if(lockMode!==mode)return;
 localStorage.setItem(lockStore,JSON.stringify({salt,hash,fails:0,until:0}));
 }else{
 if(!lockRecord)return dismissGate();
 const rec=lockRecord;
 if(Date.now()<rec.until){$('pinError').textContent='Spróbuj za '+Math.ceil((rec.until-Date.now())/1000)+' s.';return}
 const hash=await derive26(code,rec.salt);
 if(lockMode!==mode||document.hidden)return;
 if(hash!==rec.hash){
 rec.fails++;rec.until=rec.fails>=5?Date.now()+60000:0;
 localStorage.setItem(lockStore,JSON.stringify(rec));$('pinError').textContent=rec.until?'Odczekaj minutę.':'Błędny PIN.';return;
 }
 if(mode==='enableBio'){await enroll31({...rec,fails:0,until:0});return}
 if(mode==='disableBio')store31(rec,{bio:null,fails:0,until:0});
 else if(mode==='remove')localStorage.removeItem(lockStore);
 else if(rec.fails)localStorage.setItem(lockStore,JSON.stringify({...rec,fails:0,until:0}));
 }
 refreshLock();dismissGate();
 }catch{$('pinError').textContent='Nie można odczytać lub zapisać ustawień PIN.'}
 finally{verifying=false}
};
$('privacyBtn').onclick=()=>{refreshLock();$('privacy26').showModal()};
$('nowLock').onclick=()=>gate('unlock');
$('removePin').onclick=()=>gate('remove');
$('setPin').onclick=()=>gate('new');
function checkGate(){
 refreshLock();
 if(lockRecord&&lockMode!=='unlock')gate('unlock');
}
window.addEventListener('storage',e=>{if(e.key===lockStore&&e.newValue&&!exiting)checkGate()});
function start26(){
 return new Promise(resolve=>{refreshLock();if(!lockRecord)return resolve();opening=resolve;gate('unlock')});
}
async function exit26(remove=false){
 if(exiting||!ownerId)return;
 if(busy||syncing)return alert('Trwa zapis. Spróbuj za chwilę.');
 const erase=remove||$('wipe26').checked;
 if(erase&&(!known||state.token!==state.base||conflictRow))return alert('Najpierw potwierdź synchronizację. Zachowaj kopię JSON.');
 if(remove){
 if(!confirm('Usuniesz konto Fajranto i jego historię ze wszystkich synchronizowanych urządzeń. Eksportuj dane przed usunięciem. Kontynuować?'))return;
 if(prompt('Wpisz USUŃ, aby trwale usunąć konto i historię z chmury.')!=='USUŃ')return;
 }else if(erase&&!confirm('Usunąć z tego urządzenia pamięć konta, jego kopie lokalne, zdjęcie i przypomnienia? Chmura i osobny tryb lokalny pozostaną.'))return;
 else if(!erase&&state.token!==state.base&&!confirm('Masz niewysłane dane na tym urządzeniu. Wylogować?'))return;
 exiting=true;stopped=true;
 let deleted=false;
 try{
 if(remove){
 const {data,error}=await api.rpc('mp26_delete_self',{confirmation:'USUN_MP26'});
 if(error||data!==true){alert('Nie potwierdzono usunięcia. Sprawdź połączenie, aktywację funkcji SQL i zaloguj się ponownie w ciągu 5 minut przed próbą.');return}
 deleted=true;
 }
 await stopExit31();
 const result=await api.auth.signOut({scope:'local'});
 if(result.error&&!deleted)throw result.error;
 if(erase){
 document.body.classList.add('guarded');
 db.close();
 await new Promise(resolve=>{
 const q=indexedDB.deleteDatabase(localName+accountSuffix());
 q.onsuccess=resolve;
 q.onerror=q.onblocked=()=>{alert('Nie potwierdzono usunięcia danych offline. Zamknij pozostałe karty aplikacji.');resolve()};
 });
 }
 if(deleted)alert('Usunięto konto z chmury. Usuń też osobne kopie i dane na pozostałych urządzeniach.');
 identityChanged();
 }catch{alert(deleted?'Konto usunięte z chmury. Sprawdź dane lokalne.':'Nie potwierdzono wylogowania. Sprawdź połączenie.');if(deleted)identityChanged()}
 finally{if(!document.body.style.visibility){exiting=false;stopped=false}}
}
$('delete26').onclick=()=>exit26(true);
start26().then(bootCloud).then(init).catch(()=>warning('Nie można otworzyć pamięci lub sesji. Sprawdź ustawienia przeglądarki.'));
