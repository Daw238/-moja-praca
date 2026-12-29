'use strict';
// Local main database only. Never reuse the cloud key, PIN or export password.
window.Local186=(()=>{
 const meta='local186',format='fajranto-local-v1',enc=new TextEncoder(),dec=new TextDecoder('utf-8',{fatal:true});
 const dbs=new WeakMap(),T=s=>loc312(...s.split('|'));
 const covered=k=>typeof k==='string'&&(/^(all|settings|undo|live212|profiles60|styles60|conflict645|start2[345]|previous[0-4]|daily41-[0-6])$/.test(k)||k.startsWith('damaged645-'));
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
  const encode=data=>{
   const bytes=new Uint8Array(data);let raw='';
   for(let i=0;i<bytes.length;i+=16384)raw+=String.fromCharCode(...bytes.subarray(i,i+16384));
   return btoa(raw)
  };
  return {unreadable186:format,iv:encode(box.iv),ciphertext:encode(box.body)}
 }
 function bind(raw){
  const handle={
   name:raw.name,close:()=>raw.close(),
   set onversionchange(fn){raw.onversionchange=fn},
   transaction(name,mode='readonly'){
    if(name!=='data')fail();
    const tx=raw.transaction(['data',meta],mode),store=tx.objectStore('data'),queue=[];
    let key=null,index=0,stopped=false;
    const abort=()=>{if(!stopped){stopped=true;try{tx.abort()}catch{}}};
    const view={transaction:null};
    const out={objectStore:n=>n==='data'?view:fail(),abort};
    view.transaction=out;
    for(const event of ['oncomplete','onabort','onerror'])Object.defineProperty(out,event,{set(fn){tx[event]=fn}});
    for(const method of ['get','put','delete'])view[method]=(...args)=>{
     const req={};queue.push({method,args,req});return req
    };
    function run(){
     if(stopped||index>=queue.length)return;
     const {method,args,req}=queue[index++],k=method==='put'?args[1]:args[0];
     function ok(result){req.result=result;req.onsuccess?.({target:req});run()}
     function bad(){abort();req.onerror?.({target:req})}
     function issue(data){
      const r=method==='put'?store.put(data,k):store[method](k);
      r.onerror=bad;
      r.onsuccess=()=>{
       const v=r.result;
       if(method!=='get'||!covered(k)||v===undefined)return ok(v);
       if(!key)return encrypted(v)?bad():ok(v);
       wait(store,open(key,raw.name,k,v),ok,()=>{
        if(k==='all'&&encrypted(v))return ok(damaged(v));
        if(mode==='readonly'&&/^(conflict645|start2[345]|previous[0-4]|daily41-[0-6])$/.test(k))return ok(undefined);
        bad()
       })
      }
     }
     if(method==='put'&&covered(k)&&key)wait(store,seal(key,raw.name,k,args[0]),issue,bad);
     else issue(args[0])
    }
    const metaRead=tx.objectStore(meta).get('protection');
    metaRead.onsuccess=()=>{try{key=material(metaRead.result)}catch{abort();for(const x of queue)x.req.onerror?.();return}run()};
    return out
   }
  };
  dbs.set(handle,raw);return handle
 }
 function request(name){
  const req=indexedDB.open(name,2);
  req.onupgradeneeded=()=>{
   for(const s of ['data',meta])if(!req.result.objectStoreNames.contains(s))req.result.createObjectStore(s)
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
 return Object.freeze({request,bind,mount})
})();
