'use strict';
const bytes31=x=>new Uint8Array(x);
const enc31=x=>btoa(String.fromCharCode(...bytes31(x))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,'');
const dec31=x=>Uint8Array.from(atob(x.replace(/-/g,'+').replace(/_/g,'/')),c=>c.charCodeAt(0));
const random31=()=>crypto.getRandomValues(new Uint8Array(32));
const hash31=async data=>bytes31(await crypto.subtle.digest('SHA-256',data));
let retryOnReturn31=false,active31=false,gateId31=0,hidden31=null;
function update31(){
 const rec=lockRecord;
 $('device31').hidden=!rec;
 $('unlock31').hidden=!(rec?.bio&&lockMode==='unlock'&&window.PublicKeyCredential);
 if(!rec)return;
 $('delay31').value=String(rec.delay||0);
 $('bio31').textContent=rec.bio?loc312("Wyłącz klucz na tym urządzeniu","Disable passkey on this device","Вимкнути ключ на цьому пристрої"):loc312("Włącz odblokowanie urządzeniem","Enable device unlock","Увімкнути розблокування пристроєм");
 $('bio31').disabled=!window.PublicKeyCredential&&!rec.bio;
 $('bioState').textContent=rec.bio?loc312("Klucz dostępu aktywny. PIN pozostaje dostępny.","Passkey enabled. You can still use your PIN.","Ключ доступу активний. PIN також доступний."):window.PublicKeyCredential?loc312("Użyj Face ID, odcisku palca lub kodu urządzenia. Metodę wybiera system.","Use Face ID, fingerprint or device passcode. Your device chooses the method.","Використайте Face ID, відбиток пальця або код пристрою. Спосіб вибирає система."):loc312("Ta przeglądarka nie obsługuje kluczy dostępu.","This browser does not support passkeys.","Цей браузер не підтримує ключі доступу.");
}
function store31(rec,patch){
 if(JSON.parse(localStorage.getItem(lockStore)||'null')?.hash!==rec.hash)throw Error();
 localStorage.setItem(lockStore,JSON.stringify({...rec,...patch}));refreshLock()
}
$('delay31').onchange=()=>store31(lockRecord,{delay:+$('delay31').value});
$('bio31').onclick=()=>gate(lockRecord.bio?'disableBio':'enableBio');
function checkClient31(c,type,challenge){
 const data=JSON.parse(new TextDecoder().decode(c.response.clientDataJSON));
 if(data.type!==type||data.challenge!==enc31(challenge)||data.origin!==location.origin||data.crossOrigin||window.top!==window.self)throw Error();
}
async function enroll31(rec){
 const challenge=random31(),seq=gateId31;
 active31=true;
 try{
 const c=await navigator.credentials.create({publicKey:{rp:{name:'Fajranto',id:location.hostname},
 user:{id:random31(),name:'Fajranto · '+location.pathname,displayName:loc312("Blokada Fajranto","Fajranto lock","Блокування Fajranto")},challenge,
 pubKeyCredParams:[{type:'public-key',alg:-7}],timeout:60000,attestation:'none',
 authenticatorSelection:{authenticatorAttachment:'platform',userVerification:'required',residentKey:'preferred'}}});
 checkClient31(c,'webauthn.create',challenge);
 if(c.response.getPublicKeyAlgorithm()!==-7||!(bytes31(c.response.getAuthenticatorData())[32]&4))throw Error();
 const key=await crypto.subtle.importKey('spki',c.response.getPublicKey(),{name:'ECDSA',namedCurve:'P-256'},true,['verify']);
 const bio={id:enc31(c.rawId),key:enc31(await crypto.subtle.exportKey('raw',key))};
 if(seq!==gateId31||document.hidden)throw Error();
 store31(rec,{bio});dismissGate()
 }catch{if(seq===gateId31)$('pinError').textContent=loc312("Nie włączono klucza. Sprawdź ustawienia urządzenia lub pozostań przy PIN-ie.","Could not enable passkey. Check device settings or keep using your PIN.","Не вдалося ввімкнути ключ. Перевірте налаштування пристрою або використовуйте PIN.")}
 finally{active31=false}
}
let pendingUnlock31=null;
function queueUnlock31(){
 if(lockMode!=='unlock'||!lockRecord?.bio||!window.PublicKeyCredential||active31||verifying)return;
 pendingUnlock31=gateId31;
 requestAnimationFrame(performUnlock31)
}
function performUnlock31(){
 if(pendingUnlock31===null||document.hidden||!document.hasFocus())return;
 const seq=pendingUnlock31;pendingUnlock31=null;
 if(seq===gateId31&&!exiting&&!$('code26').value)unlockDevice31(true)
}
window.addEventListener('focus',performUnlock31);
window.addEventListener('pageshow',performUnlock31);
document.addEventListener('visibilitychange',performUnlock31);
$('code26').addEventListener('input',()=>{pendingUnlock31=null});
$('unlock31').onclick=()=>unlockDevice31(false);
async function unlockDevice31(automatic){
 pendingUnlock31=null;
 if(active31||verifying||lockMode!=='unlock'||!lockRecord?.bio)return;
 const rec=lockRecord,seq=gateId31,challenge=random31();
 active31=true;
 try{
 $('pinError').textContent=loc312("Czekam na potwierdzenie urządzenia…","Waiting for device confirmation…","Очікуємо підтвердження пристрою…");
 const c=await navigator.credentials.get({publicKey:{challenge,rpId:location.hostname,timeout:60000,userVerification:'required',
 allowCredentials:[{type:'public-key',id:dec31(rec.bio.id),transports:['internal']}]}});
 checkClient31(c,'webauthn.get',challenge);
 const ad=bytes31(c.response.authenticatorData);
 if(enc31(c.rawId)!==rec.bio.id||ad.length<37||(ad[32]&5)!==5||enc31(ad.slice(0,32))!==enc31(await hash31(new TextEncoder().encode(location.hostname))))throw Error();
 const message=Uint8Array.from([...ad,...await hash31(c.response.clientDataJSON)]);
 if(!verify31(bytes31(c.response.signature),message,dec31(rec.bio.key)))throw Error();
 const live=JSON.parse(localStorage.getItem(lockStore)||'null');
 if(document.hidden||gateId31!==seq||live?.bio?.id!==rec.bio.id||live.hash!==rec.hash)throw Error();
 dismissGate()
 }catch{if(seq===gateId31)$('pinError').textContent=automatic?loc312("Dotknij „Odblokuj urządzeniem” lub wpisz PIN.","Tap “Unlock with device” or enter your PIN.","Натисніть «Розблокувати пристроєм» або введіть PIN."):loc312("Nie odblokowano. Ponów próbę lub wpisz PIN.","Still locked. Retry or enter your PIN.","Не розблоковано. Повторіть спробу або введіть PIN.")}
 finally{active31=false}
};
function hide31(){
 if(exiting||!lockRecord)return;
 if(hidden31===null)retryOnReturn31=!active31;
 hidden31??=Date.now();document.body.classList.add('guarded');
 if(!lockRecord.delay&&lockMode!=='unlock')checkGate();
}
function resume31(){
 if(exiting||document.hidden||hidden31===null)return;
 const elapsed=Date.now()-hidden31;hidden31=null;refreshLock();
 if(lockRecord&&(elapsed<0||elapsed>=(lockRecord.delay||0)*1000))checkGate();
 if(lockMode!=='unlock')document.body.classList.remove('guarded');
 else if(retryOnReturn31)queueUnlock31();
 retryOnReturn31=false
}
document.addEventListener('visibilitychange',()=>document.hidden?hide31():resume31());
window.addEventListener('pagehide',hide31);
window.addEventListener('pageshow',resume31);
