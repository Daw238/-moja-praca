'use strict';
window.GamesCloud222=(()=>{
 const T=tr21,E=make21,ids=['sunset','pets','race'],can=id=>id==='sunset'?window.GamesGate222?.lumora():window.GamesGate222?.allowed(),names=['Lumora Solitaire','Pets','Drag Racing'];
 const states={
  idle:'Sprawdź zapis|Check save|Перевірити збереження',empty:'Brak postępu|No progress yet|Ще немає прогресу',
  ok:'Zsynchronizowano|Synced|Синхронізовано',download:'Pobrano zapis|Save restored|Збереження відновлено',
  wait:'Synchronizuję…|Syncing…|Синхронізація…',locked:'Odblokuj konto|Unlock account|Розблокуй обліковий запис',
  invalid:'Nieczytelny zapis|Invalid save|Пошкоджене збереження',offline:'Offline · zapis lokalny|Offline · local save|Офлайн · локально',
  dirty:'Czeka na wysłanie|Pending upload|Очікує надсилання',error:'Brak potwierdzenia|Not confirmed|Немає підтвердження',
  off:'Tylko na urządzeniu|On this device only|Лише на пристрої',missing:'Brak zapisu w chmurze|Cloud save missing|Немає збереження у хмарі',
  conflict:'Wybierz zapis|Choose which save to keep|Вибери збереження',stale:'Zapis zmienił się. Sprawdź ponownie.|Save changed. Check again.|Зміни збереження. Перевір ще раз.',
  size:'Zbyt duży zapis|Save too large|Завелике збереження',unsupported:'Zaktualizuj przeglądarkę|Update your browser|Онови браузер'
 };
 const localOnly=()=>!ownerId||!api||!!window.Temp8?.enabled;
 const scope=()=>localName+accountSuffix()+':60:';
 const usable=()=>window.GamesGate222?.lumoraCloud()&&!localOnly()&&!exiting&&!stopped&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked;
 const fmt=n=>n?new Date(n).toLocaleString(({pl:'pl-PL',en:'en-GB',uk:'uk-UA'})[appLang312],{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}):'';
 const btn=(label,fn)=>{const b=E('button','b60',label);b.type='button';b.onclick=fn;return b};
 const disabled={enabled:false,last:0,status:'off'};
 let session='',instance=null,opening=false,draw=null,resumed=false;
 function sunset(prefix){
  const k=prefix+'sunset07';
  return {
   busy:()=>!!document.getElementById('sunsetHostArc'),
   read:(backup=false)=>JSON.parse(localStorage.getItem(k+(backup?'.bak':''))),
   validate:validateSunset222,
   apply(x){
    if(!this.validate(x)||this.busy())return false;
    const prev=localStorage.getItem(k);
    localStorage.setItem(k,JSON.stringify(x));
    if(prev)try{if(this.validate(JSON.parse(prev)))localStorage.setItem(k+'.bak',prev)}catch{}
    window.Hub60?.refreshCloud222?.(x);return true
   }
  }
 }
 function get(){
  if(!usable())return null;
  const prefix=scope(),client=api,owner=ownerId;
  if(session===prefix&&instance?.client===client)return instance;
  if(instance){instance.sunset.dispose();instance.race.dispose()}
  session=prefix;
  const active=()=>usable()&&scope()===prefix&&api===client;
  const remote=async(op,fields)=>{
   if(!active()||!window.Access8?.games222)throw Error('locked');
   const ac=new AbortController();
   let timer;
   try{
    const req=window.Access8.games222(op,{owner,...fields},ac.signal);
    const timeout=new Promise((_,no)=>timer=setTimeout(()=>{ac.abort();no(Error('timeout'))},op==='read'?4100:10000));
    return await Promise.race([req,timeout])
   }finally{clearTimeout(timer)}
  };
  const make=(game,adapter)=>GamesSync222.make({key:prefix+'cloud222.'+game,game,adapter,active,remote,
   store:localStorage,online:()=>navigator.onLine!==false,notify:refresh});
  try{
   instance={client,active,sunset:make('sunset',sunset(prefix)),race:make('race',window.GamesRace222),pets:window.Pets681?.cloud};
   return instance
  }catch{instance=null;return null}
 }
 const status=(id)=>get()?.[id]?.status()||disabled;
 function elapsed(n){
  const age=Math.floor((Date.now()-n)/60000);
  if(age<0||age>=60)return T('Potwierdzono |Confirmed |Підтверджено ')+fmt(n);
  if(!age)return T('Potwierdzono przed chwilą|Confirmed just now|Щойно підтверджено');
  return T('Potwierdzono '+age+' min temu|Confirmed '+age+' min ago|Підтверджено '+age+' хв тому')
 }
 function compare(id,el,info){
  el.replaceChildren();el.hidden=!info;if(!info)return;
  for(const key of ['local','cloud']){
   const v=info[key],tile=E('div'),label=key==='local'?T('To urządzenie|This device|Цей пристрій'):T('Chmura|Cloud|Хмара');
   tile.append(E('strong','',label));
   if(!v){tile.append(E('small','',T('Brak zapisu|No save|Немає запису')))}
   else{
    const lines=id==='sunset'?[T('Etap |Stage |Етап ')+v.stage+' · ★ '+v.stars,T('Ruchy |Moves |Ходи ')+v.moves]:
     id==='pets'?[v.name+' · '+T('Poz. |Lv. |Рів. ')+v.level,v.xp+' XP · '+v.coins+' FC']:
     [T('Wygrane |Wins |Перемоги ')+v.wins+'/'+v.races,v.bestMs?(v.bestMs/1000).toFixed(3)+' s':'—'];
    for(const text of lines)tile.append(E('span','',text));
    if(v.at)tile.append(E('small','',fmt(v.at)))
   }
   el.append(tile)
  }
 }
 function diagnostics(){
  const box=E('details','gcMeter222'),title=E('summary','',T('Zużycie w tej sesji|Session usage|Використання за сеанс')),list=E('div');
  const bytes=n=>n<1024?n+' B':(n/1024).toFixed(1)+' KiB';
  const label=T('Odczyty / zapisy · ↑ wysłano · ↓ odebrano|Reads / writes · ↑ sent · ↓ received|Читання / записи · ↑ надіслано · ↓ отримано');
  const draw=()=>{
   if(!box.open)return;
   const data=window.GamesMeter222.snapshot();
   list.replaceChildren(E('small','',label));
   for(const [i,id] of [...ids,'gate'].entries()){if(id!=='gate'&&!can(id))continue;
    const item=data[id]||{reads:0,writes:0,up:0,down:0,failed:0};
    const row=E('div');
    row.append(E('strong','',names[i]||T('Dostęp|Access|Доступ')), E('span','',item.reads+' / '+item.writes+'  ·  ↑ '+bytes(item.up)+'  ↓ '+bytes(item.down)+(item.failed?'  ·  ⚠ '+item.failed:'')));
    list.append(row)
   }
  };
  box.addEventListener('toggle',draw);
  box.append(title,list,E('small','',T('Próby żądań gier i szacowany rozmiar danych JSON bez nagłówków. Rozliczenie Supabase może się różnić.|Game requests and estimated JSON size excluding headers. Supabase billing may differ.|Запити ігор і оцінка JSON без заголовків. Дані Supabase можуть відрізнятися.')));
  return {box,draw}
 }
 function refresh(){
  const b=document.getElementById('cloudBadge222');
  if(b){
   const list=ids.filter(can).map(status);
   const severity=!window.GamesGate222?.lumoraCloud()?'paused':list.some(s=>s.conflict||['error','invalid','missing','size'].includes(s.status))?'issue':
    list.some(s=>s.status==='wait')?'wait':list.some(s=>s.enabled&&s.dirty)?'dirty':list.some(s=>s.enabled&&s.last)?'ok':'';
   b.dataset.state=severity;
   const symbol=b.querySelector('span');
   if(symbol)symbol.textContent=({paused:'Ⅱ',ok:'✓',wait:'…',issue:'!',dirty:'↑'})[severity]||'';
  }
  draw?.()
 }
 function badge(sheet){
  const b=btn('',()=>panel(sheet));
  b.id='cloudBadge222';b.setAttribute('aria-label','Fajranto Games Cloud');
  b.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true"><path d="M7 18h10a5 5 0 0 0 1-10 7 7 0 0 0-13 2 4 4 0 0 0 2 8Z"/></svg><span></span>';
  return b
 }
 function panel(sheet){
  if(!window.GamesGate222?.lumora()||document.getElementById('gamesCloud222')||exiting||stopped||document.body.classList.contains('guarded'))return;
  const d=sheet('Fajranto Games Cloud','gamesCloud222'),service=get();
  if(!service){
   if(!window.GamesGate222.lumoraCloud()){
    d.append(E('p','',T('Zapisy w chmurze są wstrzymane. Możesz nadal grać na tym urządzeniu.|Cloud saves are paused. You can still play on this device.|Хмарні збереження призупинено. Можна грати на цьому пристрої.')));
    const retry=btn(T('Sprawdź ponownie|Check again|Перевірити ще раз'),async()=>{
     retry.disabled=true;await window.GamesGate222.check(true);retry.disabled=false;
     if(d.open&&window.GamesGate222.lumoraCloud()){d.addEventListener('close',()=>panel(sheet),{once:true});d.close()}
    });
    d.append(retry,diagnostics().box);return
   }
   const text=localOnly()?T('Zapis lokalny. Aby synchronizować gry, zaloguj się na stałe. Sesja tymczasowa nie zachowuje postępu po zamknięciu.|Local saves. Sign in on a trusted device to sync games. Temporary sessions do not keep progress after closing.|Локальне збереження. Увійди на довіреному пристрої. Тимчасовий сеанс не зберігає прогрес після закриття.'):T(states.locked);
   d.append(E('p','',text));return
  }
  const lines=E('div','gcRows222'),notice=E('small','gcInfo222');
  const message=E('p','gcExplain222',T('Wybierz, które gry mają zapisywać postęp na Twoim koncie.|Choose which games save progress to your account.|Вибери ігри, які зберігатимуть прогрес в обліковому записі.'));
  notice.setAttribute('role','status');
  const grid=[];
  const ask=(label,doIt)=>{if(service.active()&&confirm(label)&&service.active())return doIt()};
  for(const [i,id] of ids.entries()){if(!can(id))continue;
   const row=E('section','gcRow222'),head=E('div','gcLine222'),info=E('div','gcName222'),name=E('strong','',names[i]);
   const statusLine=E('span'),when=E('small'),hint=E('small');
   const ctl=service[id],controls=E('div','gcControls222');
   const flip=btn('',async()=>{
    if(!service.active()||!ctl)return;
    const s=ctl.status();notice.textContent='';
    if(s.enabled&&s.locked){
     notice.textContent=T('Najpierw wyłącz powiadomienia Pets.|Turn off Pets notifications first.|Спершу вимкни сповіщення Pets.');return
    }
    if(!ctl.toggle(!s.enabled)){notice.textContent=T(states.error);return}
    refresh();if(!s.enabled)await ctl.sync()
   });
   flip.setAttribute('role','switch');flip.setAttribute('aria-label',names[i]+' · '+T('Synchronizacja|Sync|Синхронізація'));
   function action(title,fn){
    const b=btn(T(title),()=>{if(service.active())return fn()});
    b.setAttribute('aria-label',b.textContent+' · '+names[i]);controls.append(b);return b
   }
   const sync=action('Synchronizuj|Sync now|Синхронізувати',()=>ctl.sync());
   const copy=action('Przywróć kopię|Restore backup|Відновити копію',()=>ask(
    T('Przywrócić poprzedni zapis? Zastąpi on bieżący postęp tej gry i zostanie zsynchronizowany.|Restore the previous save? This replaces the current game progress and syncs it.|Відновити попереднє збереження? Воно замінить і синхронізує поточний прогрес.'),()=>id==='pets'?ctl.restore():ctl.sync('backup')));
   const local=action('Zachowaj lokalny|Keep local save|Залишити локальне',()=>ask(
    T('Zastąpić postęp w chmurze zapisem z tego urządzenia?|Replace cloud progress with this device’s save?|Замінити прогрес у хмарі збереженням з цього пристрою?'),()=>ctl.sync('upload')));
   const cloud=action('Pobierz z chmury|Use cloud save|Завантажити з хмари',()=>ask(
    T('Zastąpić postęp na tym urządzeniu zapisem z chmury?|Replace progress on this device with the cloud save?|Замінити локальний прогрес збереженням із хмари?'),()=>ctl.sync('download')));
   const pair=E('div','gcPair222');info.append(name,statusLine,when);head.append(info,flip);row.append(head,pair,controls,hint);lines.append(row);
   grid.push(()=>{
    const s=ctl?.status()||disabled,wait=s.status==='wait',invalid=s.status==='invalid';
    row.dataset.state=s.status;
    flip.setAttribute('aria-checked',String(s.enabled));flip.disabled=wait||!ctl;
    statusLine.textContent=T(states[s.status]||states.error);
    when.textContent=s.last?elapsed(s.last):'';when.title=s.last?fmt(s.last):'';
    when.hidden=!s.enabled||!s.last||s.status==='empty';
    controls.hidden=!s.enabled;
    const preview=s.enabled&&s.conflict&&s.comparison;compare(id,pair,preview);
    sync.hidden=!!preview;
    sync.textContent=s.conflict?T('Porównaj zapisy|Compare saves|Порівняти записи'):T('Synchronizuj|Sync now|Синхронізувати');
    sync.setAttribute('aria-label',sync.textContent+' · '+names[i]);
    copy.hidden=!s.backup||!!s.conflict;
    local.hidden=!preview||invalid;cloud.hidden=!preview&&!(invalid&&!s.conflict&&!s.recovery&&id!=='pets');
    for(const b of [sync,copy,local,cloud])b.disabled=wait||navigator.onLine===false;
    hint.textContent=s.conflict?(T('Dwa różne zapisy. Wybierz, który zachować.|Saves differ. Choose one to keep.|Збереження різні. Обери потрібне.')+(s.at?' '+T('Chmura |Cloud |Хмара ')+fmt(s.at):'')):'';
    hint.hidden=!hint.textContent
   })
  }
  const all=btn(T('Synchronizuj teraz|Sync now|Синхронізувати зараз'),async()=>{
   if(!service.active())return;
   notice.textContent='';
   await Promise.allSettled(ids.filter(can).map(id=>{
    const c=service[id],s=c?.status();
    if(s?.enabled&&!s.conflict)return c.sync()
   }));
   if(d.open&&service.active())refresh()
  });
  all.id='gamesSyncAll222';
  const foot=E('small','gcNote222',T('Wysyłamy tylko zmienione zapisy. Kopia zapasowa Pets jest lokalna. Szyfrowanie E2EE historii pracy nie obejmuje gier.|Unchanged saves are not uploaded. The Pets backup is local. Work history E2EE does not cover game saves.|Без змін немає надсилання. Копія Pets локальна. Наскрізне шифрування робочої історії не охоплює ігри.'));
  const meter=diagnostics();
  d.append(message,lines,all,notice,meter.box,foot);
  draw=()=>{
   if(!d.open)return;
   if(!service.active()){d.close();return}
   grid.forEach(fn=>fn());meter.draw();
   const ss=ids.filter(can).map(status);
   all.disabled=navigator.onLine===false||ss.some(s=>s.status==='wait')||!ss.some(s=>s.enabled&&!s.conflict)
  };
  const tick=setInterval(()=>{if(!document.hidden&&d.open)draw?.()},60000);
  d.addEventListener('close',()=>{clearInterval(tick);draw=null});draw()
 }
 function changed(id,urgent){if(!can(id))return;
  const s=get();if(s){s[id]?.changed(urgent);return}
  // Keep the dirty marker across a global pause even when no controller is mounted.
  if(!window.GamesGate222?.lumora()||!['sunset','race'].includes(id))return;
  try{
   const k=scope()+'cloud222.'+id;
   const m=JSON.parse(localStorage.getItem(k))||{on:true,rev:null,hash:'',last:0,backup:false};
   if(!m.dirty)localStorage.setItem(k,JSON.stringify({...m,dirty:true,localAt:Date.now()}))
  }catch{}
 }
 function exit(id){if(can(id))get()?.[id]?.sync('flush')}
 function before(id,launch,sheet){if(!can(id))return true;
  if(!window.GamesGate222?.lumora())return true;
  if(opening)return true;
  const service=get();
  if(service&&!service[id].status().enabled)return false;
  const who=ownerId,initial=scope();
  const valid=()=>who===ownerId&&initial===scope()&&window.GamesGate222.lumora()&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked;
  opening=true;
  const dlg=sheet('Fajranto Games Cloud','cloudOpening222'),body=E('div','gcBefore222');
  dlg.append(body);
  dlg.addEventListener('close',()=>{opening=false},{once:true});
  const go=fn=>{if(!valid()||!dlg.open)return;dlg.close();opening=false;fn()};
  let pending=false;
  async function check(retry=false){
   if(pending||!valid()||!dlg.open)return;
   pending=true;
   body.replaceChildren(E('p','',T('Sprawdzam postęp…|Checking progress…|Перевіряю прогрес…')));
   let state='error';
   try{
    if(retry&&!window.GamesGate222.lumoraCloud())await window.GamesGate222.check(true);
    const api=get();
    if(api)state=await api[id].sync('open');
    if(!dlg.open||!valid())return;
    if(state==='conflict'||api?.[id]?.status().recovery){go(()=>panel(sheet));return}
    if(['ok','download','empty','off'].includes(state)){go(launch);return}
   }catch{}finally{pending=false}
   if(!dlg.open||!valid())return;
   const reason=!window.GamesGate222.lumoraCloud()?T('Synchronizacja jest wstrzymana.|Cloud saves are paused.|Синхронізацію призупинено.'):
    T('Nie udało się potwierdzić zapisu w chmurze.|Could not confirm your cloud save.|Не вдалося перевірити хмарний запис.');
   body.replaceChildren(E('p','',reason+' '+T('Na tym urządzeniu gra może zacząć się od początku lub od starszego zapisu.|This device may start from scratch or an older save.|На цьому пристрої гра може початися з нуля або зі старого запису.')),
    btn(T('Spróbuj ponownie|Try again|Спробувати ще раз'),()=>check(true)),
    btn(T('Graj lokalnie|Play locally|Грати локально'),()=>go(launch)))
  }
  check();return true
 }
 function confirmExit(erase){
  if(!ownerId||window.Temp8?.enabled)return true;
  const waiting=[];
  for(const [i,id] of ids.entries()){if(!can(id))continue;
   try{
    const s=status(id);
    const m=id==='pets'?null:JSON.parse(localStorage.getItem(scope()+'cloud222.'+id));
    const pet=id==='pets'&&localStorage.getItem(localName+accountSuffix()+':pets681:queue222')==='1';
    if(s.dirty||s.conflict||s.status==='wait'||m?.dirty||m?.pending||pet)waiting.push(names[i])
   }catch{waiting.push(names[i])}
  }
  if(!waiting.length)return true;
  const lead=T('Brak potwierdzenia zapisu w chmurze dla |Unconfirmed cloud save for |Непідтверджене хмарне збереження для ');
  const consequence=erase?T('Usunięcie danych spowoduje utratę niewysłanego postępu. Kontynuować?|Erasing data will lose pending progress. Continue?|Видалення даних призведе до втрати змін. Продовжити?'):
    T('Postęp pozostanie na urządzeniu. Anuluj, aby najpierw zsynchronizować gry. Wylogować się?|Progress stays on this device. Cancel to sync first. Sign out?|Прогрес залишиться на пристрої. Скасуйте для синхронізації. Вийти?');
  return confirm(lead+waiting.join(', ')+'. '+consequence)
 }
 function resume(){
  const s=get();if(!s)return;
  if(can("pets")&&!document.hidden)s.pets?.resumePending?.();
  for(const id of ['sunset','race'])if(can(id)&&s[id].status().dirty)s[id].sync('flush');
  refresh()
 }
 function resumeOnce(){
  if(!usable()||resumed)return;
  resumed=true;resume()
 }
 window.addEventListener('games-gate222',()=>{
  if(!window.GamesGate222?.lumoraCloud()){
   if(instance){instance.sunset.dispose();instance.race.dispose();instance=null}
   resumed=false;session='';
   const d=document.getElementById('gamesCloud222');
   if(d?.open)d.close()
  }else resumeOnce();
  refresh()
 });
 window.addEventListener('online',resume);
 window.addEventListener('offline',refresh);
 window.addEventListener('pets-cloud222',refresh);
 window.addEventListener('storage',e=>{if(usable()&&e.key?.startsWith(scope()+'cloud222.'))refresh()});
 window.addEventListener('pagehide',resume);
 document.addEventListener('visibilitychange',resume);
 let guarded=document.body.classList.contains('guarded');
 new MutationObserver(()=>{
  const next=document.body.classList.contains('guarded');
  if(guarded&&!next){window.GamesGate222?.check();resume()}
  guarded=next
 }).observe(document.body,{attributes:true,attributeFilter:['class']});
 return Object.freeze({panel,badge,changed,exit,before,resumeOnce,confirmExit})
})();
