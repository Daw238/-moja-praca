'use strict';
// Local main database only. Never reuse the cloud key, PIN or export password.
window.Local186=(()=>{
 const meta='local186',format='fajranto-local-v1',enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
 const dbs=new WeakMap(),T=s=>loc312(...s.split('|'));
 const covered=k=>typeof k==='string'&&(/^(all|beforeRecovery279|beforeReturn279|upgrade277|settings|undo|live212|profiles60|styles60|conflict645|start2[345]|previous[0-4]|daily41-[0-6])$/.test(k)||k.startsWith('damaged645-'));
 const encrypted=x=>x?.format===format;
 const fail=()=>{throw Error('Local data unavailable')};
 function params(name,k,iv){return {name:'AES-GCM',iv,tagLength:128,additionalData:enc.encode(JSON.stringify([format,name,k]))}}
 // Preserve undefined values in existing preferences. Refuse non-JSON binary
 // objects instead of converting them to empty objects during migration.
 function pack(value){
  const missing=[];
  function walk(x,path){
   if(x===undefined){missing.push(path);return null}
   if(x===null||typeof x==='string'||typeof x==='boolean'||Number.isFinite(x))return x;
   if(path.length>96||typeof x!=='object')fail();
   if(Array.isArray(x))return x.map((v,i)=>walk(v,path.concat(i)));
   if(Object.getPrototypeOf(x)!==Object.prototype&&Object.getPrototypeOf(x)!==null)fail();
   const copy=Object.create(null);
   for(const k of Object.keys(x))copy[k]=walk(x[k],path.concat(k));
   return copy
  }
  return JSON.stringify([walk(value,[]),missing])
 }
 function unpack(text){
  const [value,missing]=JSON.parse(text);
  for(const path of missing){
   let node=value;
   for(const k of path.slice(0,-1)){if(!Object.hasOwn(node,k))fail();node=node[k]}
   const k=path.at(-1);if(!Object.hasOwn(node,k))fail();node[k]=undefined
  }
  return value
 }
 async function seal(key,name,k,value){
  const iv=crypto.getRandomValues(new Uint8Array(12)),bytes=enc.encode(pack(value));
  try{return {format,iv,body:await crypto.subtle.encrypt(params(name,k,iv),key,bytes)}}finally{bytes.fill(0)}
 }
 async function open(key,name,k,box){
  if(!encrypted(box)||box.iv?.byteLength!==12)fail();
  const bytes=new Uint8Array(await crypto.subtle.decrypt(params(name,k,box.iv),key,box.body));
  try{return unpack(dec.decode(bytes))}finally{bytes.fill(0)}
 }
 // Continue in an IDB request callback, including on WebKit where a crypto
 // promise alone does not keep a transaction active.
 function wait(store,task,done,bad){
  let ready=false,error,value;
  task.then(x=>{value=x;ready=true},()=>{error=ready=true});
  const pump=()=>{store.count('all').onsuccess=()=>{
   if(!ready)return pump();
   if(error)return bad();
   done(value)
  }};
  pump()
 }
 function material(record){
  if(record===undefined||record?.enabled===false)return null;
  if(record?.enabled!==true||record.key?.type!=='secret'||record.key.extractable!==false||record.key.algorithm?.name!=='AES-GCM'||record.key.algorithm.length!==256)fail();
  return record.key
 }
 // Keep an unreadable main record available to the existing, explicit
 // recovery flow. No auto-reset or cloud sync is allowed on authentication failure.
 function damaged(box){
  // Keep the entire unreadable envelope, including unexpected fields, under
  // the existing record encryption when the user confirms a restoration.
  function preserve(x,depth=0){
   if(depth>96)fail();
   if(x instanceof ArrayBuffer||ArrayBuffer.isView(x))return {bytes:encode(x instanceof ArrayBuffer?x:new Uint8Array(x.buffer,x.byteOffset,x.byteLength)),type:x.constructor.name};
   if(x&&typeof x==='object'){
    if(Array.isArray(x))return x.map(y=>preserve(y,depth+1));
    if(Object.getPrototypeOf(x)!==Object.prototype)fail();
    return Object.fromEntries(Object.entries(x).map(([k,y])=>[k,preserve(y,depth+1)]))
   }
   if(x==null||['boolean','string'].includes(typeof x)||Number.isFinite(x))return x;
   fail()
  }
  const encode=data=>{
   const bytes=new Uint8Array(data);let raw='';
   for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384));
   return btoa(raw)
  };
  if(encrypted(box)&&box.iv instanceof Uint8Array&&box.body instanceof ArrayBuffer&&Object.keys(box).length===3)
   return {unreadable186:format,iv:encode(box.iv),ciphertext:encode(box.body)};
  return {unreadable186:format,original278:preserve(box)}
 }
 function bind(raw){
  const handle={
   name:raw.name,close:()=>raw.close(),
   set onversionchange(fn){raw.onversionchange=fn},
   transaction(name,mode='readonly',options={}){
    if(name!=='data')fail();
    const tx=raw.transaction(['data',meta],mode),store=tx.objectStore('data'),queue=[];
    let key=null,index=0,stopped=false,writeError278;
    const abort=()=>{if(!stopped){stopped=true;try{tx.abort()}catch{}}};
    const view={transaction:null};
    const allowed=()=>!options.current||options.current();
    const out={get error(){return writeError278||tx.error},objectStore:n=>n==='data'?view:fail(),abort};
    view.transaction=out;
    for(const event of ['oncomplete','onabort','onerror'])Object.defineProperty(out,event,{set(fn){tx[event]=fn}});
    for(const method of ['get','put','delete'])view[method]=(...args)=>{
     const req={};queue.push({method,args,req});return req
    };
    function run(){
     if(stopped||index>=queue.length)return;
     if(!allowed())return abort();
     const {method,args,req}=queue[index++],k=method==='put'?args[1]:args[0];
     function ok(result){req.result=result;req.onsuccess?.({target:req});run()}
     function bad(kind){if(kind==='key')req.keyError278=true;abort();req.onerror?.({target:req})}
     function issue(data){
      try{issue278(data)}catch(e){writeError278=e;bad()}
     }
     function issue278(data){
      if(!allowed())return abort();
      if(method!=='get'&&(k==='upgrade277'||!options.transition279&&['beforeRecovery279','beforeReturn279','mode279'].includes(k)))return bad();
      if(k==='all'&&method==='put')tx.objectStore(meta).put(true,'hadData277');
      const r=method==='put'?store.put(data,k):store[method](k);
      r.onerror=()=>{writeError278=r.error;bad()};
      r.onsuccess=()=>{
       const v=r.result;
       if(method==='get'&&k==='all'&&v===undefined){
        const flag=tx.objectStore(meta).get('hadData277');
        flag.onsuccess=()=>ok(flag.result?{missing277:true}:undefined);return
       }
       if(method!=='get'||!covered(k)||v===undefined)return ok(v);
       if(!key)return encrypted(v)?bad('key'):ok(v);
       wait(store,open(key,raw.name,k,v),ok,()=>{
        if(k==='all'||(options.current&&(k==='settings'||k==='start25'))){
         let copy;try{copy=damaged(v)}catch{return bad()}
         req.corrupt278=true;return ok(copy)
        }
        // Do not overwrite an unreadable initial snapshot on startup.
        if(options.startup&&k==='start25')return ok({unreadable186:format});
        if(options.startup&&k==='settings'){req.corrupt278=true;return ok(undefined)}
        if(mode==='readonly'&&k==='undo')return ok(undefined);
        if(mode==='readonly'&&/^(beforeRecovery279|beforeReturn279|upgrade277|conflict645|start2[345]|previous[0-4]|daily41-[0-6])$/.test(k))return ok(undefined);
        bad()
       })
      }
     }
     if(method==='put'&&covered(k)&&key)wait(store,seal(key,raw.name,k,args[0]),issue,bad);
     else issue(args[0])
    }
    const metaRead=tx.objectStore(meta).get('protection');
    metaRead.onsuccess=()=>{try{key=material(metaRead.result)}catch{abort();for(const x of queue){x.keyError278=true;x.req.onerror?.()}return}
     if(options.current&&!!key!==options.protected){abort();return}
     out.encrypted278=!!key;run()};
    return out
   }
  };
  dbs.set(handle,raw);return handle
 }
  // A versionchange transaction is exclusive. The previous database remains
 // usable if any write, decryption or comparison fails, including quota errors.
 function checkpoint277(req){
  const tx=req.transaction,raw=req.result,store=tx.objectStore('data'),m=tx.objectStore(meta);
  const stop=kind=>{req.failure278=kind||'checkpoint';try{tx.abort()}catch{}};
  tx.addEventListener('abort',()=>{if(tx.error?.name==='QuotaExceededError')req.failure278='quota'});
  const guard=fn=>v=>{try{fn(v)}catch(e){stop(e?.name==='QuotaExceededError'?'quota':'checkpoint')}};
  const protection=m.get('protection'),live=store.get('all');
  live.onsuccess=guard(()=>{
   if(live.result===undefined){
    const keys=store.getAllKeys();
    keys.onsuccess=guard(()=>{
     if(keys.result.some(k=>covered(k)))m.put(true,'hadData277')
    });
    return
   }
   let key;try{key=material(protection.result)}catch{return stop('key')}
   const decode=(k,v)=>key?open(key,raw.name,k,v):Promise.resolve(v);
   if(!key&&encrypted(live.result))return stop('key');
   wait(store,decode('all',live.result),guard(data=>{
    const stamp=Date.now(),before=pack(data);
    const copy={at:stamp,data,upgrade277:true,release278:true};
    const encoded=key?seal(key,raw.name,'upgrade277',copy):Promise.resolve(copy);
    wait(store,encoded,guard(value=>{
     store.add(value,'upgrade277').onsuccess=guard(()=>{
      const previous=store.get('upgrade277'),current=store.get('all');
      current.onsuccess=guard(()=>{
       wait(store,Promise.all([decode('upgrade277',previous.result),decode('all',current.result)]),guard(([saved,after])=>{
        if(!saved.upgrade277||saved.at!==stamp||pack(saved.data)!==before||pack(after)!==before)return stop();
        m.put(true,'hadData277')
       }),stop)
      })
     })
    }),stop)
   }),()=>stop('primary'))
  })
 }
 // A failed decryption is the only migration error eligible for this
 // read-only preview. Never bypass quota or checkpoint verification failures.
 function recoveryOpen(req){
  if(req.failure278!=='primary'||req.old278!==2)return null;
  const previous=indexedDB.open(req.name278,req.old278);
  previous.onupgradeneeded=()=>previous.transaction.abort();
  return previous
 }
 function request(name){
  const req=indexedDB.open(name,3);
  req.onupgradeneeded=e=>{
   for(const s of ['data',meta])if(!req.result.objectStoreNames.contains(s))req.result.createObjectStore(s);
   if(e.oldVersion){req.old278=e.oldVersion;req.name278=name;checkpoint277(req)}
  };
  return req
 }
 function status(raw){
  return new Promise((ok,no)=>{
   const tx=raw.transaction(meta),r=tx.objectStore(meta).get('protection');
   tx.onabort=()=>no(Error('storage'));
   tx.oncomplete=()=>{try{ok(!!material(r.result))}catch(e){no(e)}}
  })
 }
 // Commit and reopen the device key before any record changes. An interrupted
 // preparation leaves the original store untouched. No key is sent to a server.
 async function prepare(raw){
  const key=await crypto.subtle.generateKey({name:'AES-GCM',length:256},false,['encrypt','decrypt']);
  const challenge=crypto.randomUUID(),proof=await seal(key,raw.name,'trial',challenge);
  await new Promise((ok,no)=>{
   const tx=raw.transaction(meta,'readwrite'),s=tx.objectStore(meta);
   s.put({key,proof},'candidate');tx.oncomplete=ok;tx.onabort=()=>no(Error('device'))
  });
  return challenge
 }
 async function convert(handle,enable,allowed){
  const raw=dbs.get(handle),challenge=enable?await prepare(raw):null;
  if(!allowed())fail();
  return new Promise((resolve,reject)=>{
   const tx=raw.transaction([meta,'data'],'readwrite'),store=tx.objectStore('data'),m=tx.objectStore(meta);
   const before=m.get('protection'),trial=m.get('candidate');
   let key,finished=false;
   tx.onabort=()=>reject(Error('migration'));
   tx.oncomplete=()=>finished?resolve():reject(Error('migration'));
   const abort=()=>tx.abort();
   trial.onsuccess=()=>{
    if(!allowed())return abort();
    const old=material(before.result);
    if(!!old===enable)return abort();
    if(!enable){key=old;return scan()}
    key=material({enabled:true,key:trial.result?.key});
    wait(store,open(key,raw.name,'trial',trial.result.proof),x=>x===challenge?scan():abort(),abort)
   };
   function scan(){
    const cursor=store.openCursor();
    cursor.onsuccess=()=>{
     if(!allowed())return abort();
     const c=cursor.result;
     if(!c){
      m.put(enable?{enabled:true,key}:{enabled:false},'protection');
      m.delete('candidate');finished=true;return
     }
     const k=c.key;
     if(!covered(k))return c.continue();
     const original=c.value;
     if(encrypted(original)===enable)return abort();
     const task=enable?seal(key,raw.name,k,original):open(key,raw.name,k,original);
     wait(store,task,value=>{
      c.update(value).onsuccess=()=>{
       const read=store.get(k);
       read.onsuccess=()=>{
        const verify=enable?open(key,raw.name,k,read.result):Promise.resolve(read.result);
        wait(store,verify,plain=>{
         if(pack(plain)!==pack(enable?original:value))return abort();
         c.continue()
        },abort)
       }
      }
     },abort)
    }
   }
  })
 }
 function mount(handle){if(window.Temp8?.enabled)return;
  const raw=dbs.get(handle),block=document.createElement('details'),summary=document.createElement('summary');
  block.id='local186';block.className='privacyDisclosure179';
  const note=document.createElement('p'),action=document.createElement('button'),msg=document.createElement('p');
  action.type='button';action.id='toggle186';action.disabled=true;
  msg.setAttribute('role','status');msg.id='result186';
  summary.textContent=T('Szyfrowanie na urządzeniu|Device encryption|Шифрування на пристрої');
  note.className='privacyHint179';
  note.textContent=T('Chroni główną bazę tego konta lub trybu gościa, w tym historię pracy, kopie zmian, cofanie i zapisane zestawy. Klucz zostaje w tej przeglądarce. Odczyt działa też offline. Nie chroni otwartej aplikacji, osobnych zdjęć, widżetów, plików ani chmury. Przed włączeniem pobierz szyfrowaną kopię. Wyczyszczenie pamięci usunie także klucz.|Protects the main account or guest database, including work history, snapshots, undo and presets. The key stays in this browser and works offline. An open app, separate photos, widgets, files and cloud sync are outside this protection. Download an encrypted backup first. Clearing storage also removes the key.|Захищає основну базу акаунта або гостя, історію роботи, копії змін, скасування і набори. Ключ у браузері працює офлайн. Відкритий застосунок, окремі фото, віджети, файли та хмара не захищені. Спершу завантажте зашифровану копію. Очищення пам’яті видалить ключ.');
  block.append(summary,note,action,msg);$('privacyBackup179').after(block);
  let on=false,running=false;
  const valid=()=>db===handle&&!stopped&&!exiting&&!recovering645&&!document.body.classList.contains('guarded');
  async function refresh(){
   if(running)return;
   action.disabled=true;
   try{
    on=await status(raw);
    const label=on?T('Włączone|On|Увімкнено'):T('Wyłączone|Off|Вимкнено');
    summary.textContent=T('Szyfrowanie lokalne|Local encryption|Локальне шифрування')+' · '+label;
    action.textContent=on?T('Wyłącz szyfrowanie lokalne|Turn off local encryption|Вимкнути локальне шифрування'):T('Włącz szyfrowanie lokalne|Turn on local encryption|Увімкнути локальне шифрування');
    action.disabled=false
   }catch{msg.textContent=T('Sprawdź pamięć urządzenia.|Check device storage.|Перевірте пам’ять пристрою.')}
  }
  action.onclick=async()=>{
   if(running||!valid())return;
   if(busy||syncing||window.E2EE182?.running){msg.textContent=T('Trwa zapis. Spróbuj ponownie za chwilę.|Saving. Try again shortly.|Триває запис. Повторіть пізніше.');return}
   if(!confirm(on?T('Przywrócić jawny zapis w tej przeglądarce?|Restore readable storage in this browser?|Повернути відкритий запис у цьому браузері?'):T('Włączyć szyfrowanie? Upewnij się, że masz kopię poza tą przeglądarką. Nie zamykaj aplikacji podczas zmiany.|Enable encryption? Keep a backup outside this browser. Leave the app open during this change.|Увімкнути шифрування? Збережіть копію поза браузером. Не закривайте застосунок під час зміни.')))return;
   action.disabled=running=true;
   msg.textContent=T('Sprawdzam zapis…|Checking storage…|Перевіряю запис…');
   try{
    await convert(handle,!on,valid);
    msg.textContent=T('Zapis sprawdzony. Tryb zmieniony.|Storage verified. Mode changed.|Запис перевірено. Режим змінено.')
   }catch{
    msg.textContent=T('Nie zmieniono trybu. Sprawdź wolne miejsce i obsługę szyfrowania w przeglądarce.|Mode unchanged. Check available space and browser encryption support.|Режим не змінено. Перевірте місце та підтримку шифрування.')
   }finally{running=false;refresh()}
  };
  block.ontoggle=()=>{if(block.open)refresh()};
  $('privacyBtn').addEventListener('click',refresh);refresh()
 }
 return Object.freeze({request,bind,mount,recoveryOpen,same278:(a,b)=>pack(a)===pack(b)})
})();
