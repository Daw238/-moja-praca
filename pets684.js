'use strict';
// The existing subscription belongs to the device. Only change the Pets registration.
window.Pets684=(()=>{
 const T=tr21;
 const allowed=()=>window.GamesGate222?.cloudAllowed?.()===true||(!window.GamesGate222&&typeof Window==='undefined');
 // Push keys and endpoints never reach the diagnostics interface.
 async function measured(name,body){
  const account=ownerId,client=api;
  let result;
  try{return result=await client.rpc(name,body)}
  finally{
   if(window.GamesMeter222&&ownerId===account&&client===api)try{
    const bytes=x=>x==null?0:new TextEncoder().encode(JSON.stringify(x)).length;
    const write=name==='pets684_save';
    window.GamesMeter222.record('pets',write?'write':'read',bytes(body),bytes(result?.data),
     !!result&&!result.error&&(!write||result.data===true))
   }catch{}
  }
 }
 function active(){
  try{return window.Pets678.read(localStorage,localName+accountSuffix()).p?.background===true}catch{return false}
 }
 function available(s){
  try{return !!(allowed()&&!window.Temp8?.enabled&&ownerId&&api&&navigator.serviceWorker&&window.PushManager&&window.Notification&&Notification.permission!=='denied'&&(!ios31()||appMode31())&&JSON.parse(localStorage.getItem(window.Pets681.key(s))||'{}').on!==false)}catch{return false}
 }
 async function prepare(s){
  if(!available(s))return null;
  try{
   const account=ownerId,reg=await navigator.serviceWorker.getRegistration();
   if(!reg?.active||!available(s)||account!==ownerId)return null;
   const sub=await reg.pushManager.getSubscription();
   if(!available(s)||account!==ownerId)return null;
   const {data,error}=await measured('f31_options',{ep:sub?.endpoint||''});
   if(error||!data?.key||account!==ownerId||!data.alive||!available(s))return null;
   if(sub?.options?.applicationServerKey&&enc31(sub.options.applicationServerKey)!==data.key)return null;
   return {account,reg,sub,key:data.key}
  }catch{return null}
 }
 async function remove(sub){
  if(!sub)return;
  const r=await measured('pets684_save',{ep:sub.endpoint,k:null,p:null});
  if(r.error||r.data!==true)throw Error('remove')
 }
 async function save(s,next,prepared){
  const valid=()=>ownerId&&s===localName+accountSuffix()&&!exiting&&!stopped;
  if(!valid())throw Error('account');
  if(!next.background){
   const reg=await navigator.serviceWorker.getRegistration();
   if(!reg)throw Error('registration');
   const sub=await reg.pushManager.getSubscription();
   if(!valid()||!sub)throw Error('subscription');
   await remove(sub);return
  }
  if(!prepared||!available(s)||prepared.account!==ownerId)throw Error('not ready');
  const {reg,key}=prepared;
  const sub=prepared.sub??await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:dec31(key)});
  if(!valid()||!available(s)||prepared.account!==ownerId)throw Error('account');
  prepared.sub=sub;
  const {token,types,quiet,from,to,last}=next;
  const p={token,types:Object.keys(types).filter(k=>types[k]),quiet,from,to,last,zone:Intl.DateTimeFormat().resolvedOptions().timeZone||'Europe/Warsaw'};
  const r=await measured('pets684_save',{ep:sub.endpoint,k:sub.toJSON().keys,p});
  if(r.error||r.data!==true)throw Error('save')
 }
 function logout(){
  try{
   const s=localName+accountSuffix(),a=window.Pets678,r=a.read(localStorage,s);
   if(r.p?.background){const p={...r.p,system:false};delete p.background;a.write(localStorage,s,r.raw,p)}
  }catch{}
 }
 function intro(s){
  try{return localStorage.getItem(s+':pets684:later')===null&&window.Pets678.read(localStorage,s).status==='empty'}catch{return false}
 }
 function hint(s){
  if(!ownerId)return T('Do przypomnień po zamknięciu zaloguj się i włącz Pets Cloud.|Sign in and enable Pets Cloud for background reminders.|Для фонових нагадувань увійди й увімкни Pets Cloud.');
  if(ios31()&&!appMode31())return T('Na iPhonie otwórz Fajranto z ekranu początkowego.|On iPhone, launch Fajranto from the Home Screen.|На iPhone відкрий Fajranto з початкового екрана.');
  return T('Powiadomienia w tle wymagają synchronizacji Pets, obsługi Web Push i dostępu do serwera. Sprawdź też zgodę telefonu.|Background reminders require Pets sync, Web Push and a server connection. Check device permission too.|Для фонових нагадувань потрібні синхронізація Pets, Web Push і зв’язок із сервером. Перевір дозвіл пристрою.')
 }
 return {active,available,prepare,save,remove,intro,hint,logout}
})();
