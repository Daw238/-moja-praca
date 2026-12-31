'use strict';
// Encrypted accounts only. No account data or credentials in URLs.
// The QR carries only a request ID and a fingerprint of a one-use public key.
window.Access8=(()=>{
 if(globalThis.Secure196?.enabled!==true||!window.Temp8?.ready){
  const noop=()=>{}, unavailable=async()=>{throw Error('disabled')};
  return Object.freeze({ready:()=>false,preflight:async()=>!!window.Temp8?.ready&&!window.Temp8.enabled,
   partition:()=>'',wipeRetired:async()=>true,init:noop,bind:noop,reset:noop,session:noop,end:noop,clearPending:noop,
   request:noop,approve:noop,list:unavailable,rotate:noop,repair:noop,rename:unavailable,revoke:unavailable,
   rpc:unavailable,legacy:unavailable,legacyWrite:unavailable,recover:unavailable,stamp(){throw Error('disabled')}})
 }
 const tmp=window.Temp8.enabled, utf=new TextEncoder(),sub=globalThis.crypto?.subtle;
 // This deferred script precedes other initializers that still need the shell.
 // Preflight holds account storage closed until the blocked screen can replace it.
 const shellReady196=document.readyState==='complete'?Promise.resolve():new Promise(resolve=>{
  window.addEventListener('DOMContentLoaded',()=>setTimeout(resolve,0),{once:true})
 });
 const rpcName='secure_access196';
 const storageKey=()=>localName+'|'+cfg.url+'|'+ownerId+':access196:';
 function renew196(key){
    const previous=localStorage.getItem(key+'partition');
    if(previous){
     if(!partitionId.test(previous))throw Error('partition');
     localStorage.setItem(key+'retired:'+previous,'yes')
    }
    localStorage.setItem(key+'partition',crypto.randomUUID());
    partitionOwner='';partitionValue='';localStorage.removeItem(key+'blocked')
 }
 const partitionId=/^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/;
 // A revoked browser must authenticate and recover again. Isolate its old
 // local snapshot without deleting pending edits or changing other profiles.
 let partitionOwner='',partitionValue='';
 function partition(){
  if(tmp||!ownerId)return '';
  const key=storageKey();
  if(partitionOwner===key)return partitionValue;
  const value=localStorage.getItem(key+'partition');
  partitionOwner=key;
  partitionValue=value&&partitionId.test(value)?'|'+value:'';
  return partitionValue
 }
 // Only explicit account erasure may retire the isolated offline copies.
 // Keep the registry intact if another open tab prevents deletion.
 async function wipeRetired(){
  if(!ownerId||!exiting||!stopped||tmp)return false;
  const key=storageKey(),current=partition().slice(1),base=localName+'|'+cfg.url+'|'+ownerId;
  if(!current)return !localStorage.getItem(key+'partition');
  const valid=()=>ownerId&&exiting&&stopped&&key===storageKey()&&localStorage.getItem(key+'partition')===current&&
   !localStorage.getItem(key+'blocked')&&base+'|'+current===localName+accountSuffix();
  if(!valid())return false;
  const prefix=key+'retired:',scopes=[];
  for(let i=0;i<localStorage.length;i++){
   const k=localStorage.key(i);
   if(!k?.startsWith(prefix))continue;
   const id=k.slice(prefix.length);
   if(!partitionId.test(id)||id===current)return false;
   scopes.push(base+'|'+id)
  }
  scopes.push(base); // Clear the original namespace (including registry) last.
  let timer;
  const complete=await Promise.race([
   Promise.all([...scopes.map(scope=>new Promise(resolve=>{
    const req=indexedDB.deleteDatabase(scope);
    req.onsuccess=()=>resolve(true);req.onerror=req.onblocked=()=>resolve(false)
   })),eraseRetiredThemes(scopes)]).then(results=>results.every(Boolean)),
   new Promise(resolve=>{timer=setTimeout(()=>resolve(false),8000)})
  ]).finally(()=>clearTimeout(timer));
  if(!complete||!valid())return false;
  for(const scope of scopes){
   if(!clearPreferences193(sessionStorage,scope)||!clearPreferences193(localStorage,scope))return false
  }
  return true
 }
 function eraseRetiredThemes(scopes){
  return new Promise(resolve=>{
   const req=indexedDB.open('Fajranto-local-theme-150',1);
   req.onupgradeneeded=()=>req.result.createObjectStore('localThemes');
   req.onerror=req.onblocked=()=>resolve(false);
   req.onsuccess=()=>{
    const db=req.result;
    try{
     const tx=db.transaction('localThemes','readwrite'),store=tx.objectStore('localThemes');
     const checks=scopes.map(scope=>{store.delete(scope);return store.getKey(scope)});
     tx.oncomplete=()=>resolve(checks.every(q=>q.result===undefined));
     tx.onabort=()=>resolve(false)
    }catch{resolve(false)}finally{db.close()}
   }
  })
 }
 const to64=a=>btoa(String.fromCharCode(...new Uint8Array(a))).replaceAll('+','-').replaceAll('/','_').replace(/=+$/,'');
 const from64=x=>Uint8Array.from(atob(x.replaceAll('-','+').replaceAll('_','/')),c=>c.charCodeAt(0));
 const random=()=>crypto.getRandomValues(new Uint8Array(32));
 const digest=async x=>new Uint8Array(await sub.digest('SHA-256',utf.encode(x)));
 const hex=b=>Array.from(b,v=>v.toString(16).padStart(2,'0')).join('');
 const hash=async s=>hex(await digest(s));
 const name=()=>{
  const u=navigator.userAgent;
  const os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)||/Macintosh/.test(u)&&navigator.maxTouchPoints>1?'iPad':/Android/.test(u)?'Android':/Windows/.test(u)?'Windows':/Macintosh/.test(u)?'Mac':'Komputer';
  return os+' · '+(/Edg/.test(u)?'Edge':/Firefox|FxiOS/.test(u)?'Firefox':/Chrome|CriOS/.test(u)?'Chrome':/Safari/.test(u)?'Safari':'Przeglądarka')
 };
 let hooks,blocked=false,polling=false,linked=false,owner='',outgoing=null,focusReq='',scan,controllerProof='',epoch=0,lastToken='',notice='',lastAuto=0;
 const viewed=new Set();let recent8='',failures8=0;
 // A last request on pagehide cannot wait for an asynchronous SDK session lookup.
 // Keep the temporary session bearer in this document's memory only.
 let closingBearer='',closingOwner='';
 function session(value){
  if(!tmp)return;
  closingBearer=value?.user?.id===ownerId&&typeof value.access_token==='string'?value.access_token:'';
  closingOwner=closingBearer?ownerId:'';
 }
 async function end(unloading=false){
  const bearer=closingBearer,same=closingOwner===ownerId;
  closingBearer=closingOwner='';
  if(!controllerProof||blocked)return;
  if(tmp&&unloading&&bearer&&same&&owner===ownerId&&/^https:\/\/[a-z0-9]+\.supabase\.co$/.test(cfg.url)){
   try{
    const request=fetch(cfg.url+'/rest/v1/rpc/'+rpcName,{
     method:'POST',keepalive:true,cache:'no-store',credentials:'omit',redirect:'error',referrerPolicy:'no-referrer',
     headers:{apikey:cfg.key,Authorization:'Bearer '+bearer,'Content-Type':'application/json'},
     body:JSON.stringify({p_op:'end',p:{temporary:true,proof:controllerProof}})
    });
    await request;
    return
   }catch{/* The server-side inactivity deadline remains authoritative. */}
  }
  try{return (await call('end'))?.ok===true}catch{return false}
 }
 const ready=()=>!!(hooks&&linked&&ownerId===owner&&!blocked&&!tmp&&hooks.current()&&!stopped&&!exiting);
 const available=()=>!!(owner&&owner===ownerId&&!blocked&&!stopped&&!exiting&&!document.hidden&&!document.body.classList.contains('guarded')&&!document.querySelector('#gate26[open]'));
 const msg=(title,desc,callback)=>{if(available())PairView8.message(title,desc,callback)};
 const fail=()=>msg('Nie ukończono łączenia','Sprawdź połączenie z internetem i ważność prośby. Spróbuj ponownie lub użyj zapisanego klucza.');
 const match9=hash=>hash.match(/^#pair8=([0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12})\.([A-Za-z0-9_-]{43})$/);
 const parse9=m=>({id:m[1],fingerprint:m[2],expires:Date.now()+120000});
 async function scan9(raw){
  if(!ready()||!available()||window.E2EE182.running)return;
  const start=new URL('.',location.href).href;
  const parts=typeof raw==='string'&&raw.startsWith(start)&&match9(raw.slice(start.length));
  if(!parts)return msg('Nieznany kod','Wybierz kod QR z Fajranto na drugim ekranie.');
  const picked=parse9(parts),stamp=epoch;
  scan=null;
  try{
   const res=await call('poll',{},controllerProof,10000);
   if(!available()||!ready()||stamp!==epoch||document.querySelector('dialog[open]:not(#pairView8)'))return;
   const q=res.requests.find(x=>x.id===picked.id);
   if(!q||Date.now()>picked.expires)return msg('Prośba jest już nieaktywna','Wyświetl nowy kod w Fajranto na drugim urządzeniu.');
   await showApproval(q,res.wrap,picked)
  }catch{if(stamp===epoch&&ready()&&available())fail()}
 }
 function setScan(){
  const m=match9(location.hash);
  if(location.hash.startsWith('#pair8='))history.replaceState(null,'',location.pathname+location.search);
  if(m&&!tmp){scan=parse9(m);if(ready())queueMicrotask(poll)}
 }
 setScan();window.addEventListener('hashchange',setScan);
 function block(reason){
  if(blocked||window.Logout10?.pending)return;
  if(ownerId&&!tmp&&reason==='revoked')try{localStorage.setItem(storageKey()+'blocked','yes')}catch{}
  window.Scanner9?.close();blocked=true;epoch++;linked=false;stopped=true;controllerProof='';outgoing=null;scan=null;
  PairView8.close();window.E2EE182?.endSession();
  document.querySelectorAll('dialog[open]').forEach(x=>x.close());
  const d=document.createElement('dialog');d.id='blocked8';
  const h=document.createElement('h2'),p=document.createElement('p'),b=document.createElement('button');
  h.textContent='Dostęp do chmury zakończony';
  p.textContent=reason==='revoked'?'To urządzenie zostało odłączone. Aby połączyć je ponownie, zaloguj się i zatwierdź dostęp.':'Sesja wygasła. Zaloguj się ponownie.';
  b.type='button';b.textContent='Wróć do logowania';
  b.onclick=async()=>{if(tmp)return Temp8.end();try{await api.auth.signOut({scope:'local'})}catch{}location.replace(location.pathname)};
  d.oncancel=e=>e.preventDefault();d.append(h,p,b);
  document.body.replaceChildren(d);document.documentElement.classList.remove('preparing196');
  window.Startup196?.pause?.();window.Intro13?.targetReady?.();
  d.showModal();
 }
 async function call(op,fields={},proof=controllerProof,timeout=0){
  const who=ownerId,holder=api,stamp=epoch,sent=Date.now();
  if(blocked||!who||!holder)throw Error('session');
  // Capability only. The server decides eligibility from the authenticated session.
  const setup202=['status','legacy','legacy_write','stage193','verify193','commit193'].includes(op);
  const task=holder.rpc(rpcName,{p_op:op,p:{...fields,temporary:tmp,...(proof?{proof}:{}),...(setup202?{client202:202}:{})}});
  let timer;
  const {data,error}=await (timeout?Promise.race([task,new Promise((_,reject)=>{
   timer=setTimeout(()=>reject(Error('timeout')),timeout)
  })]).finally(()=>clearTimeout(timer)):task);
  if(stamp!==epoch||who!==ownerId||holder!==api)throw Error('session');
  if(error||!data)throw Error('sync');
  if(data.error){
   if(['revoked','invalid_session'].includes(data.error)&&op!=='end')block(data.error);
   throw Error(data.error)
  }
  if(tmp&&['finish','read','write','poll'].includes(op))Temp8.confirmActivity(sent);
  return data
 }
 async function verified(secret){
  const x=secret.replace(/[-\s]/g,'').toUpperCase();
  if(!/^[A-F0-9]{64}$/.test(x))throw Error('invalid');
  const bytes=Uint8Array.from(x.match(/../g),v=>parseInt(v,16));
  try{
   const material=await sub.importKey('raw',bytes,'HKDF',false,['deriveBits']);
   return to64(await sub.deriveBits({name:'HKDF',hash:'SHA-256',salt:utf.encode(ownerId),info:utf.encode('fajranto.access196.recovery.enrollment.v1')},material,256))
  }finally{bytes.fill(0)}
 }
 async function enroll(op,args){
  const next=to64(random());
  const result=await call(op,{...args,name:name(),newproof:await hash(next)});
  controllerProof=next;
  return result
 }
 async function rpc(op,base_id,next_id,box,secret){
  const params={base_id,next_id,box};
  if(op==='stage193'||op==='rotate')params.verifier=await hash(await verified(secret));
  if(op==='commit193')return enroll(op,params);
  return call(op,params)
 }
 async function recover(secret,ensure){
  const stat=await call('status');
  if(stat.mode!=='active')throw Error('stale');
  const key=await Vault182.unlock(ownerId,secret,stat);ensure();
  const recovery=await verified(secret);ensure();
  await enroll('recover',{base_id:stat.token,recovery});ensure();
  return {key,row:await call('read')}
 }
 function fingerprint(q,wrap){
  return digest(JSON.stringify(['fajranto.access196.pair.v1',owner,q.id,q.name,q.temporary,q.pub,wrap]))
 }
 function digits(fp){return String(new DataView(fp.buffer,fp.byteOffset).getUint32(0)%1000000).padStart(6,'0')}
 const spec={name:'RSA-OAEP',hash:'SHA-256'};
 // A server-side registration can outlive a closed document. Remember only
 // its outcome (never a proof, ticket, request ID or key) in this tab.
 let registration='',registrationTimer;
 const registrationKey=()=>localName+accountSuffix()+':access196:pairing';
 function registrationState(value){
  registration=value;
  try{
   if(value)sessionStorage.setItem(registrationKey(),value);
   else sessionStorage.removeItem(registrationKey())
  }catch{}
 }
 function registrationNotice(){
  if(!registration||outgoing||!available()||document.getElementById('pairView8')?.open)return;
  if(window.Startup196){
   clearTimeout(registrationTimer);registrationTimer=setTimeout(registrationNotice,500);return
  }
  const title=registration==='confirmed'?'Urządzenie dodane. Sprawdź dostęp':'Sprawdź, czy dodano urządzenie';
  const account=owner,stamp=epoch;
  msg(title,'Nie udało się potwierdzić odczytu historii. Na telefonie otwórz „Zaufane urządzenia”. Jeśli widzisz tam to urządzenie i chcesz je odłączyć, wybierz „Odbierz dostęp”.',()=>{
   if(account===ownerId&&stamp===epoch)registrationState('')
  })
 }
 async function request(){
  if(!available()||outgoing||linked||!hooks.missing())return;
  controllerProof='';
  const session=epoch,id=crypto.randomUUID(),active={id};
  outgoing=active;
  const valid=()=>outgoing===active&&!active.interrupted&&epoch===session&&!blocked&&!stopped&&!exiting&&ownerId===owner&&hooks.missing();
  const cancel=()=>{
   if(outgoing!==active)return;
   if(active.finishing){active.interrupted=true;return}
   outgoing=null;if(!linked)controllerProof='';clearTimeout(active.timer);call('cancel',{rid:id}).catch(()=>{});
  };
  active.cancel=cancel;
  try{
   const keys=await sub.generateKey({...spec,modulusLength:3072,publicExponent:new Uint8Array([1,0,1])},false,['encrypt','decrypt']);
   const q={id,name:name(),temporary:tmp,pub:to64(await sub.exportKey('spki',keys.publicKey))};
   const stat=await call('status');
   if(stat.mode!=='active'||!stat.wrap||!valid()||!available())throw Error('session');
   const fp=await fingerprint(q,stat.wrap);
   const started=Date.now(),info=await call('request',{rid:id,name:q.name,pub:q.pub});
   const expires=started+info.ttl*1000;
   if(!valid()||!available())throw Error('session');
   const url=new URL('.',location.href).href+'#pair8='+id+'.'+to64(fp);
   PairView8.request({url,code:digits(fp),expires,temporary:tmp,onCancel:cancel});
   const tick=async()=>{
    if(!valid())return;
    if(Date.now()>=expires){cancel();PairView8.close();return}
    if(!available()||!navigator.onLine){active.timer=setTimeout(tick,1200);return}
    try{
     const reply=await call('pending',{rid:id});
     if(!valid())return;
     if(reply.state==='waiting'){active.timer=setTimeout(tick,1500);return}
     if(reply.state!=='approved'){
      outgoing=null;PairView8.close();msg('Urządzenie niepołączone','Prośba wygasła, została anulowana lub odrzucona. Możesz wysłać nową.');return
     }
     const bytes=new Uint8Array(await sub.decrypt({name:spec.name,label:fp},keys.privateKey,from64(reply.sealed)));
     try{
      if(bytes.length!==64||!valid()||!available())throw Error('stale');
      const key=await Vault182.local8(owner,bytes.subarray(0,32),stat.wrap,stat.nonce);
      if(!valid()||!available())throw Error('stale');
      const candidate=to64(random()),newproof=await hash(candidate);
      if(!valid()||!available())throw Error('stale');
      PairView8.finishing();
      active.finishing=true;
      registrationState('unknown');
      // Never replay finish. Its reply can be lost after the server commits.
      // A read with the prospective proof confirms that this exact session
      // succeeded. Both the first read and its one retry have a deadline.
      const ack=await call('finish',{rid:id,ticket:to64(bytes.subarray(32)),name:q.name,newproof},'',12000).catch(()=>null);
      if(outgoing!==active||epoch!==session||ownerId!==owner)return;
      if(ack?.ok)registrationState('confirmed');
      let row;
      for(let attempt=0;attempt<2;attempt++){
       if(!valid()||!available())throw Error('stale');
       try{row=await call('read',{},candidate,7000);break}
       catch(err){
        if(attempt||!valid()||!available())throw err;
        await new Promise(resolve=>setTimeout(resolve,400))
       }
      }
      if(!valid()||!available()||row.box?.wrap!==stat.wrap)throw Error('stale');
      registrationState('confirmed');
      controllerProof=candidate;
      await hooks.accept(row,key,()=>{if(!valid()||!available())throw Error('cancel')});
      if(outgoing!==active||epoch!==session||ownerId!==owner)return;
      registrationState('');
      outgoing=null;PairView8.close()
     }finally{bytes.fill(0)}
    }catch(err){
     if(outgoing!==active)return;
     if(active.finishing){
      outgoing=null;
      if(!linked)controllerProof='';
      PairView8.close();registrationNotice();return
     }
     cancel();PairView8.close();fail()
    }
   };
   active.timer=setTimeout(tick,1200)
  }catch(e){if(outgoing===active){cancel();fail()}}
 }
 async function list(){
  if(!ready()||!available())throw Error('locked');
  const info=await call('list');
  info.requests=info.requests.map(({id,name,temporary,ttl})=>({id,name,temporary,expires:Date.now()+ttl*1000}));
  return info
 }
 async function decision(q,fp,wrap,allow){
  focusReq='';
  if(!available()||!ready())return;
  try{
   if(!allow){await call('deny',{rid:q.id});window.Devices8?.refresh();return}
   const card=hooks.current();
   if(card.wrap!==wrap||!card.link8||window.E2EE182.running)throw Error('locked');
   const pub=await sub.importKey('spki',from64(q.pub),spec,false,['encrypt']);
   if(pub.algorithm.modulusLength!==3072)throw Error('key');
   const ticket=random(),ticketHash=await hash(to64(ticket));
   const sealed=await Vault182.send8(owner,card,pub,ticket,fp);
   if(!available()||!ready()||card!==hooks.current()||window.E2EE182.running)throw Error('locked');
   await call('approve',{rid:q.id,pub:q.pub,wrap,sealed,ticketHash});
   msg('Zatwierdzono dostęp','Na drugim urządzeniu trwa sprawdzanie i odczyt historii.');window.Devices8?.refresh()
  }catch{fail()}
 }
 async function showApproval(q,wrap,scanned){
  if(!ready()||!available()||hooks.current().wrap!==wrap)return;
  const fp=await fingerprint(q,wrap);
  if(!ready()||!available())return;
  if(scanned&&scanned.fingerprint!==to64(fp)){
   msg('Kod QR nie pasuje','Zamknij okno i zeskanuj nowy kod na własnym komputerze.');return
  }
  focusReq=q.id;viewed.add(q.id);lastAuto=Date.now();
  PairView8.approve({name:q.name,code:digits(fp),scanned:!!scanned,expires:Date.now()+Math.floor(q.ttl*1000),temporary:q.temporary,
   onApprove:()=>decision(q,fp,wrap,true),onDeny:()=>decision(q,fp,wrap,false),onClose:()=>{focusReq=''}})
 }
 async function approve(id){
  if(!ready()||!available())return;
  try{
   const res=await call('poll'),q=res.requests.find(x=>x.id===id);
   if(!q)throw Error('expired');
   await showApproval(q,res.wrap,null)
  }catch{fail()}
 }
 // A fresh device check can defer only the periodic read, never a write or an explicit refresh.
 let observed204=null,wrap204='';
 function fresh204(){
  const o=observed204;
  if(!o||!linked||!available()||!navigator.onLine||!hooks.current()||failures8||
     o.owner!==ownerId||o.epoch!==epoch||o.token!==state.base||state.token!==state.base)return false;
  const age=performance.now()-o.start;
  return age>=0&&age<11000
 }
 async function poll(){
  if(!linked||polling||!available()||!navigator.onLine||!hooks.current()||window.E2EE182.running)return;
  polling=true;
  try{
   const start204=performance.now(),proof204=controllerProof;
   const res=await call('poll');
   if(!available()||!linked)return;
   failures8=0;
   observed204=proof204===controllerProof&&typeof res.token==='string'&&res.token&&
    wrap204&&res.wrap===wrap204&&Array.isArray(res.requests)
    ?{owner,epoch,token:res.token,start:start204}:null;
   if(res.token!==lastToken&&res.token!==state.base)window.dispatchEvent(new Event('accesschange8'));
   lastToken=res.token;
   if(tmp)return;
   if(Array.isArray(res.temporary_ids))window.Devices8?.checkTemporary?.(res.temporary_ids);
   if(focusReq&&!res.requests.some(q=>q.id===focusReq)){PairView8.close();focusReq=''}
   if(!document.getElementById('pairView8')?.open)focusReq='';
   const note=res.requests.length?'Prośba o dostęp. Otwórz zaufane urządzenia.':'';
   if(notice!==note){notice=note;window.Devices8?.signal(note);window.Devices8?.refresh()}
   if(!note&&res.recent?.at&&res.recent.at!==recent8){
    recent8=res.recent.at;
    const k=storageKey()+'notice';
    let seen=null;
    try{seen=localStorage.getItem(k);localStorage.setItem(k,recent8)}catch{}
    if(seen&&seen!==recent8){
     const hints={denied:'Odrzucono prośbę o dostęp. Sprawdź urządzenia.',linked:'Dodano urządzenie. Sprawdź, czy je rozpoznajesz.',recovered:'Przywrócono dostęp z klucza. Sprawdź urządzenia.',revoked:'Odłączono urządzenie.',rotated:'Wymieniono klucz odzyskiwania.'};
     window.Devices8?.signal(hints[res.recent.kind]||'Sprawdź ostatnie zdarzenia.')
    }
   }
   if(scan&&ready()&&!window.Startup196&&!document.querySelector('dialog[open]:not(#pairView8)')){
    const picked=scan;scan=null;
    const q=res.requests.find(x=>x.id===picked.id);
    if(!q||Date.now()>picked.expires)return msg('Prośba jest już nieaktywna','Wyświetl nowy kod w Fajranto na drugim urządzeniu.');
    return await showApproval(q,res.wrap,picked)
   }
   if(!focusReq&&!document.querySelector('dialog[open]')&&!window.Startup196&&Date.now()-lastAuto>15000){
    const q=res.requests.find(x=>!viewed.has(x.id));
    if(q)await showApproval(q,res.wrap,null)
   }
  }catch(e){
   observed204=null;
   if(++failures8>=2&&ready()&&available()&&navigator.onLine&&notice!=='Brak potwierdzenia połączenia.'){notice='Brak potwierdzenia połączenia.';window.Devices8?.signal(notice)}
  }finally{polling=false}
 }
 function init(callbacks){
  owner=ownerId;hooks=callbacks;
  try{
   const saved=sessionStorage.getItem(registrationKey());
   if(['unknown','confirmed'].includes(saved))registration=saved
  }catch{}
  clearTimeout(registrationTimer);registrationTimer=setTimeout(registrationNotice,500)
 }
 function bind(key){
  observed204=null;wrap204=key?.wrap||'';
  controllerProof=key?.proof8||'';
  const changed=linked!==!!controllerProof;
  linked=!!controllerProof;
  if(changed)window.Devices8?.refresh();
  if(linked&&changed)setTimeout(poll,300)
 }
 function reset(){
  window.Scanner9?.close();
  clearTimeout(registrationTimer);registration='';
  observed204=null;wrap204='';epoch++;owner='';clearTimeout(outgoing?.timer);outgoing=null;linked=false;controllerProof='';focusReq='';scan=null;viewed.clear();
  recent8=notice=lastToken=closingBearer=closingOwner='';failures8=lastAuto=0;hooks=null;
  PairView8.close();window.Devices8?.refresh()
 }
 function suspend(){if(focusReq){focusReq='';PairView8.close()}}
 document.addEventListener('visibilitychange',()=>{if(document.hidden){observed204=null;suspend()}else{registrationNotice();poll()}});
 window.addEventListener('pageshow',registrationNotice);
 window.addEventListener('pagehide',()=>{suspend();outgoing?.cancel();PairView8.close()});
 new MutationObserver(()=>{if(document.body.classList.contains('guarded')){suspend();outgoing?.cancel();PairView8.close()}else registrationNotice()}).observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('online',poll);
 window.addEventListener('offline',()=>{observed204=null;live41=false});
 window.addEventListener('storage',e=>{if(ownerId&&!tmp&&e.key===storageKey()+'blocked'&&e.newValue==='yes')block('revoked')});
 setInterval(poll,5000);
 const admin=async(op,fields)=>{if(!ready()||!available())throw Error('locked');return call(op,fields)};
 // Only this closure attaches the existing browser proof. Never expose it to games.
 async function games222(op,fields,signal){
  if(tmp||!ownerId||!api||blocked||stopped||exiting||fields.owner!==ownerId||
   !['read','write','backup'].includes(op)||!['race','sunset'].includes(fields.game)||
   document.body.classList.contains('guarded')||window.E2EE182?.locked||window.E2EE182?.running)throw Error('locked');
  const stamp=epoch,client=api;
  if(!(fields.game==='sunset'?window.GamesGate222?.lumoraCloud():window.GamesGate222?.cloudAllowed()))throw Error('locked');
  const body={p_op:op,p:{...fields,proof:controllerProof||null}};
  let reply,success=false;
  try{
  const task=client.rpc('games_cloud222',body);
  const r=await (signal&&task.abortSignal?task.abortSignal(signal):task);
  if(stamp!==epoch||ownerId!==fields.owner||client!==api||blocked||stopped||exiting)throw Error('locked');
  reply=r?.data;
  if(reply?.error==='paused')window.GamesGate222.suspend();
  if(['denied','untrusted','invalid_session'].includes(reply?.error))window.GamesGate222.reset();
  if(r.error||!reply||reply.error)throw Error('error');
  success=true;
  return reply
  }finally{if(stamp===epoch&&ownerId===fields.owner&&client===api)window.GamesMeter222?.record(fields.game,op==='write'?'write':'read',body,reply,success)}
 }
 return Object.freeze({games222,fresh204,init,bind,reset,request,ready,approve,scan9,list,rpc,recover,partition,wipeRetired,
  afterOtp196(id){
   if(tmp||ownerId||!id||stopped)return;
   const key=localName+'|'+cfg.url+'|'+id+':access196:';
   if(localStorage.getItem(key+'blocked'))renew196(key)
  },
  async preflight(fresh){
   if(!ownerId||!api)return false;
   if(!tmp&&localStorage.getItem(storageKey()+'blocked')){
    if(!fresh){await shellReady196;block('revoked');return false}
    renew196(storageKey())
   }
   if(tmp){
    let status;
    try{status=await call('status')}catch{}
    if(blocked)return false;
    if(status?.mode!=='active'||status.temporary!==true){
     Temp8.unavailable(status?'Dostęp tymczasowy wymaga aktywnej ochrony historii na zaufanym urządzeniu.':'Nie udało się potwierdzić dostępu. Sprawdź połączenie i spróbuj ponownie.');
     return false
    }
   }
   return true
  },
  clearPending(){if(!linked)controllerProof=''},
  async legacy(){return {data:await call('legacy')}},
  async legacyWrite(base_id,next_id,payload){return {data:await call('legacy_write',{base_id,next_id,payload})}},
  end,session,
  stamp(key){if(!controllerProof)throw Error('proof');key.proof8=controllerProof},
  rename:(target,name)=>admin('rename',{target,name}),revoke:target=>admin('revoke',{target}),
  rotate:()=>{if(ready()&&available())hooks.rotate()},repair:()=>{if(ready()&&available())hooks.repair()}
 })
})();
