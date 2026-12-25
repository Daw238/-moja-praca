'use strict';
// Separate per-account sync. The pet save stays usable when offline or signed out.
window.Pets681=(()=>{
 const P=window.Pets675,T=tr21,E=make21,key=s=>s+':pets681:sync';
 // 0.6.81 wrote on:false only after an explicit opt-out. Default only missing preferences.
 const blank=()=>({on:true,base:null,pending:null,backup:null});
 const canonical=x=>Array.isArray(x)?x.map(canonical):x&&typeof x==='object'?Object.fromEntries(Object.keys(x).sort().map(k=>[k,canonical(x[k])])):x;
 const equal=(a,b,now)=>!!a&&!!b&&JSON.stringify(canonical(P.advance(a,now)))===JSON.stringify(canonical(P.advance(b,now)));
 const validRow=r=>r&&typeof r.token==='string'&&/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(r.token)&&P.valid(r.payload)&&r.payload.version===5;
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
  function toggle(on){const ctx=meta();save(ctx,{...ctx.m,on})}
  async function run(choice){
   if(!active())return {status:'off'};
   const ctx=meta();if(!ctx.m.on)return {status:'off'};
   const local=store.read();if(!['ok','empty'].includes(local.status))return {status:'invalid'};
   const stable=()=>active()&&storage.getItem(k)===ctx.raw&&store.read().raw===local.raw;
   const row=await remote.read();
   if(!stable())return {status:'stale'};
   const now=clock(),v=local.value?P.advance(local.value,now):null;
   let action=plan(v,row,ctx.m,now);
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
    save(ctx,{...ctx.m,base:row,pending:null});
    return {status:'download',record:result}
   }
   if(action==='agree'){
    if(ctx.m.base?.token!==row.token||ctx.m.pending)save(ctx,{...ctx.m,base:row,pending:null});
    return {status:'ok'}
   }
   if(action!=='upload')return {status:action};
   const sent={token:uuid(),payload:v};
   save(ctx,{...ctx.m,pending:sent,backup:choice&&row?row.payload:ctx.m.backup||local.value});
   if(!stable())return {status:'stale'};
   const ok=await remote.send(sent,row?.token);
   if(!ok||!stable())return {status:'stale'};
   save(ctx,{...ctx.m,base:sent,pending:null});return {status:'ok'}
  }
  return {meta,toggle,run}
 }
 function connect(scope,dlg,reload){
  if(!ownerId||!api||scope!==localName+accountSuffix())return null;
  const owner=ownerId,active=()=>dlg.open&&!exiting&&!stopped&&owner===ownerId&&scope===localName+accountSuffix();
  const table=()=>api.from('pets681');
  const remote={
   async read(){const r=await table().select('token,payload').eq('owner',owner).maybeSingle();if(r.error)throw Error('network');return r.data},
   async send(row,token){
    const q=token?table().update(row).eq('owner',owner).eq('token',token):table().insert({...row,owner});
    const r=await q.select('token').maybeSingle();if(r.error&&r.error.code!=='23505')throw Error('network');return r.data?.token===row.token
   }
  };
  const button=(label,fn)=>{const b=E('button','b60 petsButton675',T(label));b.type='button';b.onclick=fn;return b};
  const box=E('section','petsCloud681'),status=E('small'),controls=E('div'),detail=E('div');
  const prefs=E('details','petsSyncSettings682'),summary=E('summary','',T('Ustawienia synchronizacji|Sync settings|Налаштування синхронізації'));
  prefs.append(summary,controls);
  status.setAttribute('role','status');box.append(E('strong','','Pets Cloud'),status,detail,prefs);dlg.insertBefore(box,dlg.children[1]);
  let sync,running=false,queued=false,enabled=false;
  try{sync=engine(localStorage,scope,remote,active,()=>crypto.randomUUID());enabled=sync.meta().m.on}
  catch{status.textContent=T('Ustawienia chmury niedostępne.|Cloud settings unavailable.|Налаштування хмари недоступні.');return null}
  const labels={
   off:'Tylko na tym urządzeniu. Włączenie zapisze pupila na Twoim koncie.|On this device only. Enable to save your pet to your account.|Лише на цьому пристрої. Увімкни для збереження в обліковому записі.',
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
   status.textContent=T(labels[r.status]||labels.error);detail.replaceChildren();controls.replaceChildren();
   prefs.hidden=r.status==='wait';
   if(prefs.hidden)return;
   if(['error','missing','stale','invalid','off'].includes(r.status))prefs.open=true;
   if(r.status==='ok'||r.status==='download')box.dataset.ready681='yes';else delete box.dataset.ready681;
   if(r.status==='conflict'){
    detail.append(E('small','',T('Wybór zastąpi drugi zapis. Nie sumujemy XP ani FC.|Choosing replaces the other save. XP and FC will not be added together.|Вибір замінить іншу версію. XP і FC не додаються.')));
    for(const [action,v,label] of [['upload',r.local,'Zachowaj lokalny|Keep local|Залишити локальне'],['download',r.cloud,'Zachowaj z chmury|Keep cloud|Залишити з хмари']]){
     const b=button(label,()=>{if(confirm(T('Zastąpić drugą wersję? Punkty i zakupy nie zostaną połączone.|Replace the other save? Points and purchases will not merge.|Замінити іншу версію? Бали й покупки не об’єднаються.')))run({...r,action})});
     b.append(E('small','',v.pet.name+' · '+v.xp+' XP · '+v.coins+' FC · ♥ '+v.bond+' · '+v.shop.owned.length+' 🛍'));detail.append(b)
    }
   }
   if(enabled)controls.append(button('Synchronizuj|Sync now|Синхронізувати',()=>run()));
   controls.append(button(enabled?'Wyłącz tutaj|Disable here|Вимкнути тут':'Włącz synchronizację|Enable sync|Увімкнути синхронізацію',()=>{
    if(!active()||!dlg.open||running)return;
    if(enabled&&window.Pets684?.active()){status.textContent=T('Najpierw wyłącz przypomnienia w tle w Pets.|Turn off Pets background reminders first.|Спочатку вимкни фонові нагадування Pets.');return}
    try{sync.toggle(!enabled);enabled=!enabled;if(enabled)run();else draw({status:'off'})}catch{status.textContent=T(labels.error)}
   }))
  }
  async function run(choice){
   if(!enabled||!active()||!dlg.open||document.body.classList.contains('guarded'))return;
   if(running){queued=true;return}
   running=true;draw({status:'wait'});
   try{
    const r=await sync.run(choice);
    if(r.record&&active()&&dlg.open)reload(r.record);
    if(r.status==='off')enabled=false;
    draw(r)
   }catch(e){draw({status:e.message==='invalid'?'invalid':'error'})}
   finally{running=false;if(queued){queued=false;run()}}
  }
  const resume=()=>{if(!document.hidden&&dlg.open&&!document.body.classList.contains('guarded'))run()};
  window.addEventListener('online',resume);document.addEventListener('visibilitychange',resume);
  dlg.addEventListener('close',()=>{window.removeEventListener('online',resume);document.removeEventListener('visibilitychange',resume)},{once:true});
  if(enabled)run();else draw({status:'off'});
  return {run}
 }
 return {connect,engine,plan,key}
})();
