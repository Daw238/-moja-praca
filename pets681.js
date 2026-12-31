'use strict';
// Separate per-account sync. The pet save stays usable when offline or signed out.
window.Pets681=(()=>{
 const P=window.Pets675,T=tr21,E=make21,key=s=>s+':pets681:sync';
 // 0.6.81 wrote on:false only after an explicit opt-out. Default only missing preferences.
 const blank=()=>({on:true,base:null,pending:null,backup:null,last:0});
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
 const equal=(a,b,now)=>!!a&&!!b&&JSON.stringify(canonical(P.advance(a,now)))===JSON.stringify(canonical(P.advance(b,now)));
 const validRow=r=>r&&typeof r.token==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(r.token)&&P.valid(r.payload)&&r.payload.version===5;
 const allowed=()=>!window.GamesGate222||window.GamesGate222.cloudAllowed();
 const summary=(v,at=null)=>({name:v.pet.name,level:P.level(v.xp),xp:v.xp,coins:v.coins,at});
 function plan(local,remote,m,now){
  if(remote&&!validRow(remote))return 'invalid';
  if(!remote)return m.base?'missing':local?'upload':'empty';
  if(!local)return 'download';
  if(equal(local,remote.payload,now))return 'agree';
  if([m.pending,m.base].some(r=>r&&r.token===remote.token&&equal(r.payload,remote.payload,now)))return 'upload';
  if(m.base&&equal(local,m.base.payload,now))return 'download';
  return 'conflict'
 }
 function engine(storage,scope,remote,active,uuid,clock=()=>Date.now()){
  const store=P.store(storage,scope),k=key(scope);
  const meta=()=>{
   const raw=storage.getItem(k),m=raw===null?blank():JSON.parse(raw);
   if(!m||typeof m.on!=='boolean'||![m.base,m.pending].every(r=>r===null||validRow(r))||!(m.backup===null||P.valid(m.backup)))throw Error('invalid');
   return {raw,m}
  };
  function save(ctx,m){
   if(!active()||storage.getItem(k)!==ctx.raw)throw Error('stale');
   const raw=JSON.stringify(m);storage.setItem(k,raw);
   if(storage.getItem(k)!==raw)throw Error('stale');
   ctx.raw=raw;ctx.m=m
  }
  function toggle(on){const ctx=meta();if(ctx.m.on!==on)save(ctx,{...ctx.m,on})}
  function snapshot(){
   const {m}=meta(),r=store.read(),now=clock();
   const invalid=!['empty','ok'].includes(r.status);
   const dirty=!invalid&&!!(m.pending||r.value&&!equal(m.base?.payload,r.value,now));
   const backup=!!(m.backup&&!equal(m.backup,r.value,now)||invalid&&m.base);
   const last=Number.isSafeInteger(m.last)&&m.last>0?m.last:0;
   return {enabled:m.on,dirty,backup,last,invalid}
  }
  // An explicit restoration is a local edit. The current revision stays as our
  // CAS base so a newer cloud revision can never be silently replaced.
  function restore(){
   const ctx=meta(),r=store.read(),now=clock();
   const next=P.advance(ctx.m.backup||(r.status==='invalid'&&ctx.m.base?.payload),now);
   if(!next||equal(next,r.value,now)||!active()||r.status==='unavailable')return false;
   if(storage.getItem(k)!==ctx.raw||store.read().raw!==r.raw)return false;
   if(r.value)save(ctx,{...ctx.m,backup:r.value});
   if(!active()||storage.getItem(k)!==ctx.raw||store.read().raw!==r.raw)return false;
   if(r.status==='invalid'){
    // Only the confirmed restore button may replace an unreadable local save.
    const pk=P.keyFor(scope),raw=JSON.stringify(next);
    storage.setItem(pk,raw);
    return storage.getItem(pk)===raw&&store.read().status==='ok'
   }
   return store.write(r.raw,next).status==='ok'
  }
  async function run(choice,fast=false){
   if(!active())return {status:'off'};
   const ctx=meta();if(!ctx.m.on)return {status:'off'};
   const local=store.read();if(!['ok','empty'].includes(local.status))return {status:'invalid'};
   const stable=()=>active()&&storage.getItem(k)===ctx.raw&&store.read().raw===local.raw;
   // The server already enforces (owner, token). An ordinary dirty flush
   // needs only a conditional update. A lost acknowledgement forces a read.
   const m=ctx.m,quick=fast&&!choice&&!m.pending&&m.base&&local.value&&!equal(local.value,m.base.payload,clock());
   // Following an empty preflight, a unique owner constraint also protects
   // first adoption against a competing insert on another device.
   const insert=fast==='insert'&&!choice&&!m.pending&&!m.base&&local.value;
   const row=quick||insert?m.base:await remote.read(m.base);
   if(!stable())return {status:'stale'};
   const now=clock(),v=local.value?P.advance(local.value,now):null;
   let action=plan(v,row,ctx.m,now);
   // A previous choice must never silently turn into the opposite operation,
   // even if the new pair now looks like a routine upload or download.
   if(choice&&action!=='invalid'&&(!v||!row||choice.raw!==local.raw||choice.token!==row.token||!equal(choice.cloud,row.payload,now))){
    if(!v||!row)return {status:'stale'};
    return {status:'conflict',raw:local.raw,token:row.token,local:v,cloud:row.payload}
   }
   if(action==='conflict'){
    if(!choice||choice.token!==row.token||choice.raw!==local.raw||!['download','upload'].includes(choice.action))
     return {status:'conflict',raw:local.raw,token:row.token,local:v,cloud:row.payload};
    action=choice.action
   }
   if(action==='download'){
    const next=P.advance(row.payload,now);
    if(local.value)save(ctx,{...ctx.m,backup:local.value});
    if(!stable())return {status:'stale'};
    const result=store.write(local.raw,next);
    if(result.status!=='ok')return {status:'stale'};
    save(ctx,{...ctx.m,base:row,pending:null,last:now});
    return {status:'download',record:result}
   }
   if(action==='agree'){
    if(ctx.m.base?.token!==row.token||ctx.m.pending||ctx.m.last!==now)save(ctx,{...ctx.m,base:row,pending:null,last:now});
    return {status:'ok'}
   }
   if(action!=='upload')return {status:action};
   const sent={token:uuid(),payload:v};
   save(ctx,{...ctx.m,pending:sent,backup:row?.payload||ctx.m.backup});
   if(!stable())return {status:'stale'};
   const ok=await remote.send(sent,row?.token);
   if(!ok||!stable()){
    if(!ok&&(quick||insert)&&stable())return run();
    return {status:'stale'}
   }
   save(ctx,{...ctx.m,base:sent,pending:null,last:clock()});return {status:'ok'}
  }
  return {meta,toggle,run,snapshot,restore}
 }
 // One controller for the game and the Games Cloud panel. No timers,
 // listeners or storage reads are started by loading the calendar.
 const inactive={enabled:false,status:'off',last:0,backup:false,dirty:false,conflict:false,locked:false};
 const unavailable={...inactive,status:'invalid'};
 const interval222=300000;
 let current=null;
 function account(){
  try{
   if(typeof ownerId==='undefined'||!ownerId||!api||exiting||stopped||window.Temp8?.enabled||!allowed()||
      window.E2EE182?.locked||document.body.classList.contains('guarded'))return null;
   return localName+accountSuffix()
  }catch{return null}
 }
 function controller(scope,owner,client){
  const active=()=>current===service&&account()===scope&&owner===ownerId&&api===client;
  const table=()=>client.from('pets681');
  async function query(q,body=null){
   if(!active())throw Error('stale');
   const c=new AbortController(),timeout=setTimeout(()=>c.abort(),6500);
   let r;
   try{
    r=await q.abortSignal(c.signal).maybeSingle();
    if(!active())throw Error('stale');
    return r
   }finally{
    clearTimeout(timeout);
    if(active())try{window.GamesMeter222?.record('pets',body?'write':'read',body,r?.data??r?.error??null,
     !!r&&!r.error&&(!body||r.data?.token===body.token))}catch{}
   }
  }
  async function read(base){
   // For an already synchronized device the token alone usually suffices.
   const r=await query(table().select(base?'token':'token,payload').eq('owner',owner));
   if(r.error)throw Error('network');
   if(!base||!r.data)return r.data;
   return r.data.token===base.token?base:read(null)
  }
  async function send(row,token){
   const body=token?row:{...row,owner};
   const q=token?table().update(body).eq('owner',owner).eq('token',token):table().insert(body);
   const r=await query(q.select('token'),body);
   if(r.error&&r.error.code!=='23505')throw Error('network');
   return r.data?.token===row.token
  }
  const task=engine(localStorage,scope,{read,send},active,()=>crypto.randomUUID());
  let result={status:'idle'},job=null,timer=null,queued=false,watching=false,listener=null,empty=false,interrupted=false,localAt=null;
  function state(){
   if(!active())return inactive;
   try{
    const {enabled,dirty,backup,last,invalid}=task.snapshot();
    const conflict=enabled&&result.status==='conflict',locked=!!window.Pets684?.active();
    let status=enabled?result.status:'off';
    if(invalid)status='invalid';
    else if(enabled&&!job&&!conflict&&navigator.onLine===false)status='offline';
    else if(enabled&&['ok','idle','download','empty'].includes(status)){
     if(dirty)status='dirty';else if(status==='idle'&&last)status='ok'
    }
    const comparison=conflict&&localStorage.getItem(P.keyFor(scope))===result.raw?
     {local:summary(result.local,localAt),cloud:summary(result.cloud)}:null;
    return {enabled,status,last,backup,dirty,conflict,locked,comparison}
   }catch{return unavailable}
  }
  const queuedKey=scope+':pets681:queue222';
  function rememberQueue(){
   if(!active())return;
   const s=state();
   try{
    if(s.dirty&&s.enabled&&!s.conflict){
     if(localStorage.getItem(queuedKey)!=='1')localStorage.setItem(queuedKey,'1')
    }else if(!s.dirty||s.conflict||!s.enabled)localStorage.removeItem(queuedKey)
   }catch{}
  }
  function notify(record){
   if(!active())return;
   rememberQueue();
   listener?.(view(),record);
   window.dispatchEvent(new Event('pets-cloud222'))
  }
  function view(){return {...result,...state()}}
  function stop(){if(timer!==null)clearTimeout(timer);timer=null}
  function schedule(){
   if(timer!==null||!active())return;
   const s=state();
   if(s.enabled&&s.dirty&&!s.conflict&&!['invalid','missing','offline'].includes(s.status)){
    timer=setTimeout(()=>{timer=null;if(active())flush();else interrupted=true},interval222)
   }
  }
  function flush(){
   const s=state();
   if(!s.enabled||!s.dirty||s.conflict||['invalid','missing'].includes(s.status))return Promise.resolve(s);
   if(job){queued=true;return job}
   return sync(undefined,empty?'insert':true)
  }
  function online(){
   if(!active()||document.hidden)return;
   if(interrupted||listener&&result.status==='offline')sync();
   else if(state().dirty)flush()
  }
  function visibility(){if(document.hidden){if(listener)flush()}else online()}
  const hide=()=>{if(listener)flush()};
  function watch(){
   if(watching)return;
   watching=true;
   window.addEventListener('online',online);
   window.addEventListener('pagehide',hide);
   document.addEventListener('visibilitychange',visibility)
  }
  function detach(){
   stop();listener=null;queued=false;
   window.removeEventListener('online',online);
   window.removeEventListener('pagehide',hide);
   document.removeEventListener('visibilitychange',visibility);
   watching=false
  }
  function idle(){
   // The work screens do not need a game listener once an exit is confirmed.
   if(!listener&&!job&&(!active()||!state().enabled||!state().dirty||state().conflict))detach()
  }
  function toggle(on){
   if(!active()||job||typeof on!=='boolean'||(!on&&window.Pets684?.active()))return false;
   try{
    task.toggle(on);if(!on)stop();
    result={status:on?'idle':'off'};notify();idle();return true
   }catch{return false}
  }
  function sync(action,fast=false){
   if(job)return job;
   const s=state();
   if(!s.enabled||s.status==='invalid'||!active())return Promise.resolve(s);
   const choice=action&&s.comparison&&['download','upload'].includes(action)?{...result,action}:undefined;
   if(action&&!choice)return Promise.resolve(s);
   stop();watch();
   if(navigator.onLine===false){
    if(!s.conflict)result={status:'offline'};
    notify();return Promise.resolve(state())
   }
   interrupted=false;result={status:'wait'};
   job=Promise.resolve().then(()=>task.run(choice,fast)).catch(e=>({status:['invalid','stale'].includes(e.message)?e.message:'error'})).then(r=>{
    job=null;
    if(!active()){interrupted=true;idle();return inactive}
    empty=r.status==='empty';result=r;
    if(r.status==='download')localAt=null;
    // A move may have landed during transport. An exit flush must follow it
    // but no retries run on a tight loop after a gateway failure.
    const again=queued&&r.status==='stale';queued=false;
    notify(r.record);
    if(again&&state().dirty)return flush();
    schedule();idle();return state()
   });
   notify();return job
  }
  async function restore(){
   if(!active()||job||state().conflict||!state().backup)return state();
   try{
    if(!task.restore())result={status:'stale'};
    else{
     result={status:'idle'};
     notify(P.store(localStorage,scope).read());
     return flush()
    }
   }catch{result={status:'invalid'}}
   notify();return state()
  }
  function changed(urgent=false){
   if(!active())return;
   localAt=Date.now();
   if(['error','stale','download','empty'].includes(result.status))result={status:'idle'};
   notify();if(urgent)flush();else schedule()
  }
  function subscribe(fn){
   listener=fn;watch();
   return ()=>{if(listener===fn){listener=null;flush();idle()}}
  }
  const service={state,active,view,toggle,sync,restore,changed,subscribe,detach,scope,resume:online};
  return service
 }
 window.addEventListener?.('games-gate222',()=>{
  if(current&&!current.active()){current.detach();current=null}
 });
 function get(){
  const scope=account();
  if(!scope)return null;
  try{
   if(!current?.active()){
    current?.detach();
    current=controller(scope,ownerId,api)
   }
   return current
  }catch{return null}
 }
 const cloud=Object.freeze({
  resumePending(){
   const s=account();
   try{if(s&&localStorage.getItem(s+':pets681:queue222')==='1')get()?.resume()}catch{}
  },
  status:()=>get()?.state()||inactive,
  toggle:on=>get()?.toggle(on)??false,
  sync:async action=>get()?.sync(action)||inactive,
  restore:async()=>get()?.restore()||inactive,
  beforeOpen:async()=>get()?.sync()||inactive
 });
 function connect(scope,dlg,reload){
  const binding=get();
  const localMessage='Gra lokalna · synchronizacja wstrzymana.|Local play · sync paused.|Локальна гра · синхронізація призупинена.';
  if(!binding||scope!==binding.scope){
   if(window.GamesGate222?.allowed?.()&&!allowed()){
    const note=E('section','petsCloud681',T(localMessage));
    note.dataset.ready681='yes';dlg.insertBefore(note,dlg.children[1])
   }
   return null
  }
  const active=binding.active;
  const button=(label,fn)=>{const b=E('button','b60 petsButton675',T(label));b.type='button';b.onclick=fn;return b};
  const box=E('section','petsCloud681'),status=E('small'),controls=E('div'),detail=E('div');
  const prefs=E('details','petsSyncSettings682'),summary=E('summary','',T('Ustawienia synchronizacji|Sync settings|Налаштування синхронізації'));
  prefs.append(summary,controls);
  status.setAttribute('role','status');box.append(E('strong','','Fajranto Games Cloud'),status,detail,prefs);dlg.insertBefore(box,dlg.children[1]);
  let enabled=false,opening=true,decision=null;
  const choose=retry=>{if(decision){const resolve=decision;decision=null;resolve(retry)}};
  const uncertain=s=>['error','offline','stale','missing','invalid'].includes(s);
  const labels={
   off:'Tylko na tym urządzeniu. Włączenie zapisze pupila na Twoim koncie.|On this device only. Enable to save your pet to your account.|Лише на цьому пристрої. Увімкни для збереження в обліковому записі.',
   idle:'Zapis na urządzeniu.|Saved on this device.|Збережено на пристрої.',
   dirty:'Zapis na urządzeniu. Wysyłka po grze lub w ciągu 5 minut.|Saved locally. Sync on exit or within 5 minutes.|Локальний запис. Синхронізація при виході або протягом 5 хвилин.',
   offline:'Offline. Zmiany pozostaną tutaj do odzyskania połączenia.|Offline. Changes stay here until you reconnect.|Без мережі. Зміни збережено до відновлення зв’язку.',
   wait:'Sprawdzam zapis…|Checking save…|Перевіряю збереження…',
   ok:'Synchronizacja automatyczna · zapisano|Auto-sync · saved|Автосинхронізація · збережено',
   download:'Pobrano pupila z chmury.|Pet restored from cloud.|Улюбленця відновлено з хмари.',
   empty:'Po adopcji pupil zapisze się na koncie.|Your pet will sync after adoption.|Після усиновлення улюбленця буде синхронізовано.',
   conflict:'Dwa różne zapisy. Wybierz, który zachować na obu urządzeniach.|Two saves differ. Choose one for both devices.|Два різні збереження. Обери одне для обох пристроїв.',
   stale:'Zapis zmienił się. Sprawdź ponownie.|Save changed. Check again.|Збереження змінилося. Перевір знову.',
   missing:'Brakuje poprzedniego zapisu w chmurze. Wstrzymano zapis.|Previous cloud save missing. Sync paused.|Немає попереднього збереження в хмарі. Синхронізацію призупинено.',
   invalid:'Nie można odczytać zapisu. Synchronizacja wstrzymana.|Unreadable save. Sync paused.|Не вдалося прочитати збереження. Синхронізацію призупинено.',
   error:'Brak potwierdzenia synchronizacji. Sprawdź połączenie i spróbuj ponownie.|Sync unconfirmed. Check connection and retry.|Синхронізацію не підтверджено. Перевір з’єднання й повтори.'
  };
  function draw(r){
   if(!dlg.open||!active())return;
   enabled=r.enabled;
   status.textContent=T(labels[r.status]||labels.error);detail.replaceChildren();controls.replaceChildren();
   prefs.hidden=r.status==='wait';
   if(prefs.hidden)return;
   if(decision){
    if(!uncertain(r.status)){choose(false);return}
    prefs.hidden=true;
    detail.append(button('Spróbuj ponownie|Retry|Спробуй знову',()=>choose(true)),
     button('Graj lokalnie|Play locally|Грати локально',()=>choose(false)));
    return
   }
   if(['error','missing','stale','invalid','off'].includes(r.status))prefs.open=true;
   if(['ok','download','dirty'].includes(r.status))box.dataset.ready681='yes';else delete box.dataset.ready681;
   if(r.status==='conflict'&&!r.comparison){status.textContent=T(labels.stale);prefs.open=true}
   if(r.status==='conflict'&&r.comparison){
    detail.append(E('small','',T('Wybór zastąpi drugi zapis. Nie sumujemy XP ani FC.|Choosing replaces the other save. XP and FC will not be added together.|Вибір замінить іншу версію. XP і FC не додаються.')));
    for(const [action,v,label] of [['upload',r.local,'Zachowaj lokalny|Keep local|Залишити локальне'],['download',r.cloud,'Zachowaj z chmury|Keep cloud|Залишити з хмари']]){
     const b=button(label,()=>{if(confirm(T('Zastąpić drugą wersję? Punkty i zakupy nie zostaną połączone.|Replace the other save? Points and purchases will not merge.|Замінити іншу версію? Бали й покупки не об’єднаються.')))binding.sync(action)});
     b.append(E('small','',v.pet.name+' · LVL '+P.level(v.xp)+' · '+v.xp+' XP · '+v.coins+' FC · ♥ '+v.bond+' · '+v.shop.owned.length+' 🛍'));detail.append(b)
    }
   }
   if(enabled)controls.append(button('Synchronizuj|Sync now|Синхронізувати',()=>binding.sync()));
   if(r.backup&&!r.conflict)controls.append(button('Przywróć kopię|Restore backup|Відновити копію',()=>{
    if(confirm(T('Przywrócić poprzedni zapis pupila?|Restore the previous pet save?|Відновити попереднє збереження?')))binding.restore()
   }));
   controls.append(button(enabled?'Wyłącz tutaj|Disable here|Вимкнути тут':'Włącz synchronizację|Enable sync|Увімкнути синхронізацію',()=>{
    if(!active()||!dlg.open)return;
    if(enabled&&window.Pets684?.active()){status.textContent=T('Najpierw wyłącz przypomnienia w tle w Pets.|Turn off Pets background reminders first.|Спочатку вимкни фонові нагадування Pets.');return}
    const on=!enabled;
    if(!binding.toggle(on))status.textContent=T(labels.error);
    else if(on)binding.sync()
   }))
  }
  const unsubscribe=binding.subscribe((r,record)=>{
   if(!dlg.open||!active())return;
   if(!opening&&record)reload(record);
   draw(r)
  });
  const gateChanged=()=>{
   if(!dlg.open||active())return;
   choose(false);detail.replaceChildren();controls.replaceChildren();prefs.hidden=true;
   status.textContent=T(localMessage);box.dataset.ready681='yes'
  };
  window.addEventListener?.('games-gate222',gateChanged);
  dlg.addEventListener('close',()=>{
   window.removeEventListener?.('games-gate222',gateChanged);choose(false);unsubscribe()
  },{once:true});
  draw(binding.view());
  return {
   run:binding.changed,resume:binding.resume,
   async beforeOpen(){
    do{
     await binding.sync();
     if(!dlg.open||!active()||!uncertain(binding.view().status))break
    }while(await new Promise(resolve=>{decision=resolve;draw(binding.view())}));
    opening=false;
    if(dlg.open&&active())draw(binding.view())
   }
  }
 }
 return {connect,engine,plan,key,cloud}
})();
