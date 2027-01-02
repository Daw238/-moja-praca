'use strict';
// Load synchronously before the app and Auth SDK, including on OAuth return.
// A temporary login has one lifetime: this document, at most 60 minutes.
// Do not use sessionStorage: browsers may restore closed tabs with it intact.
(()=>{
 const params=new URLSearchParams(location.search);
 const approved=globalThis.Secure196?.enabled===true;
 const enabled=params.getAll('session').includes('temporary')||params.has('return196');
 const root=document.documentElement;
 const temporaryURL=location.pathname+'?session=temporary';
 const Channel=globalThis.BroadcastChannel;
 const channelName=id=>'fajranto:temporary196:'+id;
 // A callback must never fall through to normal sign-in or initialize the
 // application in the popup. The opener's one-use verifier stays in memory.
 function terminal(text,back=false){
  window.Temp8=Object.freeze({enabled,ready:false,end:async()=>{}});
  history.replaceState(null,'',temporaryURL);
  window.stop();
  const head=document.createElement('head'),body=document.createElement('body');
  const message=document.createElement('p');
  body.style.cssText='max-width:28rem;margin:10vh auto;padding:1.5rem;font:1rem/1.5 system-ui;color:#faf6ff;background:#21182c';
  message.textContent=text;body.append(message);
  if(back){
   const link=document.createElement('a');
   link.href=location.pathname;link.textContent='Wróć do Fajranto';link.style.color='#ffbd85';
   body.append(link)
  }
  root.replaceChildren(head,body);document.title='Fajranto'
 }
 if(enabled&&(!approved||params.getAll('session').length!==1||params.get('session')!=='temporary')){
  terminal('Dostęp tymczasowy jest niedostępny. Nie rozpoczęto sesji.',true);return
 }
 if(enabled&&params.has('return196')){
  const id=params.get('return196'),code=params.get('code');
  const ok=params.getAll('return196').length===1&&params.getAll('code').length===1&&
   !params.has('error')&&!params.has('error_code')&&!location.hash&&
   /^[A-Za-z0-9._~-]{1,2048}$/.test(code||'');
  terminal('Wróć do karty, w której rozpoczęto logowanie. Możesz zamknąć to okno.');
  if(/^[a-f0-9-]{36}$/.test(id)&&typeof Channel==='function'){
   const link=new Channel(channelName(id));
   link.onmessage=e=>{if(e.data==='received'){link.close();window.close()}};
   link.postMessage({code:ok?code:''});
   setTimeout(()=>link.close(),5000)
  }
  return
 }
 if(enabled&&(params.has('code')||params.has('access_token')||params.has('error')||location.hash)){
  terminal('Nie udało się potwierdzić logowania tymczasowego. Wróć do poprzedniej karty.',true);return
 }
 function switchMode(){
  const sign=document.getElementById('sign');
  if(!sign||document.getElementById('tempSwitch8')||!window.MPconfig?.google)return;
  const switcher=document.createElement('a');
  switcher.id='tempSwitch8';switcher.href=temporaryURL;
  switcher.textContent='To nie jest mój komputer · tylko na tę sesję';
  sign.append(switcher)
 }
 if(!enabled){
  window.Temp8=Object.freeze({enabled,ready:true,end:async()=>{}});
  if(approved)document.addEventListener('DOMContentLoaded',switchMode,{once:true});
  return
 }
 const deadline=Date.now()+3600000,monotonic=performance.now()+3600000;
 let ended=false,expiredTimer,closing,leaseTimer,leaseUntil=0,monotonicLease=0,cancelLogin;
 const expired=()=>Date.now()>=deadline||performance.now()>=monotonic||
  (leaseUntil!==0&&(Date.now()>=leaseUntil||performance.now()>=monotonicLease));
 // Only an acknowledged pairing or request renews access. Measure from dispatch
 // so delayed responses cannot extend the window beyond the server's deadline.
 function confirmActivity(sent){
  if(ended||sent+90000<=leaseUntil)return;
  if(expired()||Date.now()-sent>=90000){end();return}
  const left=Math.min(90000,sent+90000-Date.now());
  leaseUntil=sent+90000;monotonicLease=performance.now()+left;
  clearTimeout(leaseTimer);leaseTimer=setTimeout(()=>end(),left)
 }
 const erase=[];
 function memoryStorage(){
  const data=new Map();
  erase.push(()=>data.clear());
  return Object.freeze({
   get length(){return data.size},
   key:i=>Array.from(data.keys())[i]??null,
   getItem:key=>data.get(String(key))??null,
   setItem(key,value){if(!ended)data.set(String(key),String(value))},
   removeItem:key=>data.delete(String(key)),
   clear:()=>data.clear()
  })
 }
 // The subset of IDB used by Local186 and local themes. One synchronous
 // request chain runs per turn. Publish the new map only on transaction
 // completion. Enabling persistent storage is deliberately unavailable.
 function memoryDatabase(){
  const dbs=new Map();
  erase.push(()=>{for(const stores of dbs.values())stores.clear();dbs.clear()});
  function connect(name,stores){
   let closed=false;
   return {
    name,objectStoreNames:{contains:k=>stores.has(k)},
    createObjectStore:k=>stores.set(k,new Map()),
    close(){closed=true},
    transaction(names,mode='readonly'){
     if(closed||ended)throw Error('session closed');
     const scope=Array.isArray(names)?names:[names];
     const operations=[];
     let done=false,aborted=false;
     const tx={
      abort(){aborted=true},
      objectStore(store){
       if(!scope.includes(store)||!stores.has(store))throw Error('store');
       function submit(kind,k,val){
        if(done||aborted||ended)throw Error('session closed');
        if((kind==='put'||kind==='delete')&&mode!=='readwrite')throw Error('readonly');
        const req={};
        operations.push({store,kind,k,val:structuredClone(val),req});
        return req
       }
       return {
        transaction:tx,
        get:k=>submit('get',k),put:(v,k)=>submit('put',k,v),
        delete:k=>submit('delete',k),getKey:k=>submit('getKey',k),
        count:k=>submit('count',k)
       }
      }
     };
     queueMicrotask(()=>{
      if(ended)return;
      const snapshot=new Map(scope.map(k=>[k,new Map(stores.get(k))]));
      for(const {store,kind,k,val,req} of operations){
       if(ended||aborted)break;
       try{
        const data=snapshot.get(store);
        if(kind==='get')req.result=structuredClone(data.get(k));
        if(kind==='getKey')req.result=data.has(k)?k:undefined;
        if(kind==='put'){data.set(k,val);req.result=k}
        if(kind==='delete')data.delete(k);
        if(kind==='count')req.result=k===undefined?data.size:Number(data.has(k));
        req.onsuccess?.({target:req})
       }catch(e){aborted=true;req.error=e;req.onerror?.({target:req})}
      }
      done=true;
      if(ended)return;
      if(aborted){tx.onabort?.({target:tx});return}
      if(mode==='readwrite')for(const [k,map] of snapshot)stores.set(k,map);
      tx.oncomplete?.({target:tx})
     });
     return tx
    }
   }
  }
  return Object.freeze({
   open(name){
    const req={};
    queueMicrotask(()=>{
     if(ended)return;
     const create=!dbs.has(name);
     if(create)dbs.set(name,new Map());
     req.result=connect(name,dbs.get(name));
     if(create)req.onupgradeneeded?.({target:req});
     req.onsuccess?.({target:req})
    });
    return req
   },
   deleteDatabase(name){
    const req={};
    queueMicrotask(()=>{dbs.delete(name);req.onsuccess?.({target:req})});
    return req
   }
  })
 }
 function shield(){
  root.style.setProperty('display','none','important');
  for(const field of document.querySelectorAll('input,textarea'))field.value='';
  document.body?.setAttribute('inert','')
 }
 function finish(unloading=false){
  if(ended)return;
  ended=true;clearTimeout(expiredTimer);clearTimeout(leaseTimer);shield();
  cancelLogin?.();
  // On pagehide the browser may suspend immediately. Hide and invalidate
  // locally first. Remote session closure remains best-effort while online.
  let remote;
  try{remote=Promise.resolve(window.Access8?.end?.(unloading)).catch(()=>{})}catch{}
  try{window.E2EE182?.endSession?.()}catch{}
  try{stopped=true}catch{}
  for(const wipe of erase)wipe();
  closing=(async()=>{
   try{
    if(remote)await Promise.race([remote,new Promise(resolve=>setTimeout(resolve,750))]);
    if(typeof api!=='undefined'&&api?.auth&&navigator.onLine)await api.auth.signOut({scope:'local'})
   }catch{}
  })()
 }
 async function end(){
  if(ended)return;
  finish();
  if(closing)await Promise.race([closing,new Promise(resolve=>setTimeout(resolve,1300))]);
  // There may be no login page to load while offline. Keep the expired
  // document locked and return to a fresh login only when connectivity returns.
  if(!navigator.onLine){
   const notice=document.createElement('p');
   notice.id='expiredTemporary8';notice.setAttribute('role','status');
   notice.textContent='Sesja tymczasowa zakończona. Niewysłane zmiany nie zostały zachowane. Po połączeniu z internetem wrócisz do logowania.';
   document.querySelectorAll('dialog[open]').forEach(d=>d.close());
   document.body.replaceChildren(notice);
   document.body.removeAttribute('inert');
   root.dataset.expired8='1';
   delete root.dataset.tempBackground8;
   root.style.removeProperty('display');
   window.addEventListener('online',e=>{e.stopImmediatePropagation();location.replace(temporaryURL)},{capture:true,once:true});
   return
  }
  location.replace(temporaryURL)
 }
 window.addEventListener('beforeunload',event=>{
  if(ended)return;
  try{
   if(busy||conflictRow||state.token!==state.base){
    event.preventDefault();event.returnValue=''
   }
  }catch{}
 });
 function requestEnd(){
  let pending=false;
  try{pending=busy||syncing||!!conflictRow||state.token!==state.base}catch{}
  if(pending&&!confirm('Część zmian może nie być zapisana w chmurze. Po zakończeniu sesji zniknie z tej karty. Zakończyć mimo to?'))return;
  end()
 }
 function guard(){
  if(ended){if(!root.dataset.expired8)shield();return}
  if(expired()){end();return}
  if(!document.hidden)delete root.dataset.tempBackground8
 }
 function unavailable(text){
  if(ended)return;
  finish();
  window.Startup196?.pause?.();root.classList.remove('preparing196');
  document.querySelectorAll('dialog[open]').forEach(d=>d.close());
  const notice=document.createElement('p'),again=document.createElement('button');
  notice.id='expiredTemporary8';notice.textContent=text;notice.setAttribute('role','status');
  again.type='button';again.textContent='Wróć do logowania';again.onclick=()=>location.replace(temporaryURL);
  notice.append(again);document.body.replaceChildren(notice);document.body.removeAttribute('inert');
  root.dataset.expired8='1';delete root.dataset.tempBackground8;root.style.removeProperty('display')
 }
 async function login(client,config){
  if(ended||!config.google||!window.isSecureContext||typeof Channel!=='function'||!crypto.randomUUID){
   unavailable('Ta przeglądarka nie obsługuje logowania tymczasowego.');return new Promise(()=>{})
  }
  window.Startup196?.pause?.();window.Intro13?.targetReady?.();
  await window.Intro13?.ready;
  return new Promise(resolve=>{
   if(ended)return;
   const dialog=document.createElement('dialog'),title=document.createElement('h2'),copy=document.createElement('p');
   const google=document.createElement('button'),back=document.createElement('button'),msg=document.createElement('p');
   dialog.id='tempLogin8';dialog.setAttribute('aria-labelledby','tempTitle8');dialog.oncancel=e=>e.preventDefault();
   title.id='tempTitle8';title.textContent='Tylko na tę sesję';
   copy.textContent='Zaloguj się i zatwierdź dostęp na zaufanym telefonie. Sesja trwa do godziny. Kończy się po zamknięciu lub odświeżeniu karty albo po 90 sekundach bez kontaktu z serwerem, np. gdy karta jest w tle. Niewysłane zmiany przepadną.';
   const hint=document.createElement('p');
   hint.textContent='Na cudzym komputerze użyj okna prywatnego. Nie wpisuj tu klucza odzyskiwania. Zakończenie sesji Fajranto nie wyloguje Cię z Google.';
   msg.setAttribute('role','status');
   google.type=back.type='button';google.id='tempGoogle8';google.textContent='Kontynuuj z Google';
   back.textContent='Wróć do zwykłego logowania';
   dialog.append(title,copy,hint,msg,google,back);document.body.append(dialog);dialog.showModal();
   const clear=()=>{cancelLogin?.();cancelLogin=null};
   back.onclick=()=>{clear();location.replace(location.pathname)};
   google.onclick=async()=>{
    if(ended||google.disabled||expired())return;
    google.disabled=true;
    const id=crypto.randomUUID(),target=new URL('.',location.href);
    target.searchParams.set('session','temporary');target.searchParams.set('return196',id);
    let active=true,link,popup,timer;
    cancelLogin=()=>{
     active=false;clearTimeout(timer);link?.close();
     try{popup?.close()}catch{}
    };
    const failed=()=>{
     if(!active||ended)return;
     clear();google.disabled=false;
     msg.textContent='Nie potwierdzono logowania. Sprawdź połączenie i zezwól na otwieranie okien. Spróbuj ponownie.'
    };
    try{
     link=new Channel(channelName(id));
     popup=window.open('about:blank','_blank','popup,width=520,height=720');
     if(!popup)return failed();
     popup.opener=null;
     msg.textContent='Dokończ logowanie w otwartym oknie i wróć tutaj.';
     timer=setTimeout(failed,120000);
     const {data,error}=await client.auth.signInWithOAuth({provider:'google',options:{
      skipBrowserRedirect:true,redirectTo:target.href,queryParams:{prompt:'select_account'}
     }});
     if(!active||ended)return;
     const url=new URL(data?.url),q=url.searchParams;
     if(error||url.origin!==config.url||url.pathname!=='/auth/v1/authorize'||url.username||url.password||
        q.get('provider')!=='google'||q.get('redirect_to')!==target.href||
        q.get('code_challenge_method')?.toLowerCase()!=='s256'||!/^[A-Za-z0-9_-]{43}$/.test(q.get('code_challenge')||''))return failed();
     link.onmessage=async e=>{
      if(!active||ended||expired())return;
      link.onmessage=null;link.postMessage('received');link.close();clearTimeout(timer);
      if(!/^[A-Za-z0-9._~-]{1,2048}$/.test(e.data?.code||''))return failed();
      msg.textContent='Sprawdzam dostęp do konta…';
      try{
       const result=await client.auth.exchangeCodeForSession(e.data.code);
       if(!active||ended||expired())return;
       if(result.error||!result.data?.session?.user?.id)return failed();
       clear();dialog.close();dialog.remove();window.Startup196?.resume?.();
       resolve(result.data.session)
      }catch{failed()}
     };
     popup.location.replace(url.href)
    }catch{failed()}
   }
  })
 }
 function attach(){
  if(ended)return;
  const bar=document.createElement('div'),label=document.createElement('span'),button=document.createElement('button');
  bar.id='tempSession8';button.id='endTemp8';button.type='button';
  label.textContent='Sesja tymczasowa do '+new Date(deadline).toLocaleTimeString('pl-PL',{hour:'2-digit',minute:'2-digit'});
  button.textContent='Zakończ';button.onclick=requestEnd;
  bar.append(label,button);
  document.getElementById('syncLabel')?.after(bar);
  document.getElementById('delete26')?.setAttribute('disabled','');
  const offline=document.getElementById('offline');
  if(offline){
   const status=()=>{
    if(ended)return;
    const t=typeof loc312==='function'?loc312:pl=>pl;
    const warning=t('Po 90 sekundach bez kontaktu z serwerem sesja wygasa, również w tle. Niewysłane zmiany przepadają.','After 90 seconds without server contact the session expires, even in the background. Unsent changes are lost.','Через 90 секунд без зв’язку із сервером сеанс закінчиться навіть у фоні. Ненадіслані зміни буде втрачено.');
    const info=navigator.onLine?t('Sesja tymczasowa wymaga internetu.','A temporary session requires internet access.','Для тимчасового сеансу потрібен інтернет.'):t('Brak internetu. Połącz się ponownie.','You are offline. Reconnect.','Немає інтернету. Відновіть з’єднання.');
    offline.textContent=info+' '+warning
   };
   status();
   for(const event of ['online','offline','pageshow'])window.addEventListener(event,status)
  }
  document.addEventListener('click',e=>{
   if(e.target.closest?.('#logout,#delete26')){
    e.preventDefault();e.stopImmediatePropagation();requestEnd()
   }
  },true)
 }
 // Avoid inheriting a trusted tab’s auth, storage events and notifications.
 // An unsupported browser must stop before authentication, never fall back.
 try{
  const set=(obj,key,value)=>Object.defineProperty(obj,key,{value,configurable:false,writable:false});
  set(window,'localStorage',memoryStorage());
  set(window,'sessionStorage',memoryStorage());
  set(window,'indexedDB',memoryDatabase());
  set(window,'caches',undefined);
  set(window,'BroadcastChannel',undefined);
  set(navigator,'serviceWorker',undefined);
  window.addEventListener('storage',e=>e.stopImmediatePropagation(),true);
  const load=window.fetch.bind(window);
  set(window,'fetch',(input,init)=>load(input,{...init,cache:'no-store'}));
  if(!window.structuredClone)throw Error('unsupported')
 }catch{
  terminal('Przeglądarka nie obsługuje sesji tymczasowej. Użyj innego urządzenia.',true);return
 }
 root.dataset.temporary8='1';window.Temp8=Object.freeze({enabled,ready:true,end,login,unavailable,confirmActivity});
 window.addEventListener('pagehide',()=>finish(true),true);
 window.addEventListener('pageshow',e=>{
  // A rejected login can render its explanation before the first pageshow.
  // Keep the explanation visible instead of restarting in a reload loop.
  if(ended&&root.dataset.expired8&&!e.persisted)return;
  if(ended||e.persisted){shield();location.replace(temporaryURL);return}
  guard()
 },true);
 document.addEventListener('visibilitychange',()=>{
  if(!ended&&document.hidden)root.dataset.tempBackground8='1';else guard()
 },true);
 window.addEventListener('focus',guard,true);
 expiredTimer=setTimeout(end,3600000);
 document.addEventListener('DOMContentLoaded',attach,{once:true})
})();
