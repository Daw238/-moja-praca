'use strict';
window.Performance69=(()=>{
 const T=(pl,en,uk)=>loc312(pl,en,uk), key=localName+':performance69';
 const modes=['auto','maximum','balanced','economy'];
 const titles=[T('Automatyczny','Automatic','Автоматичний'),T('Maksymalny','Maximum','Максимальний'),T('Zrównoważony','Balanced','Збалансований'),T('Oszczędny','Economy','Економний')];
 const info=[T('Dopasowuje efekty do urządzenia.','Adjusts effects to your device.','Адаптує ефекти до пристрою.'),T('Więcej efektów i częstsze sprawdzanie chmury.','More effects and more frequent cloud checks.','Більше ефектів і частіші перевірки хмари.'),T('Mniej efektów i krótsze animacje w bezruchu.','Fewer effects. Animations stop sooner when idle.','Менше ефектів. Під час простою анімації зупиняються раніше.'),T('Minimum efektów i rzadsze kontrole w tle.','Minimal effects and fewer background checks.','Мінімум ефектів і рідші перевірки у фоновому режимі.')];
 let mode='auto',startup=null,renderLast147=null,renderAverage147=null,latencies=new Map();
 try{const saved=localStorage.getItem(key);if(modes.includes(saved))mode=saved}catch{}
 const reduced69=matchMedia('(prefers-reduced-motion: reduce)');
 let adaptive=false,slowSamples=0,goodSamples=0,lastFrame=null,scrollTimer=0,sampleFrame=0,sampleTimer=0;
 const baseMode=()=>mode==='auto'?(reduced69.matches||navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)?'economy':'balanced'):mode;
 const effective=()=>mode==='auto'&&adaptive?'economy':baseMode();
 // Measurements live only in this page. One short idle sample even in manual
 // modes, then sparse samples in Auto while effects are actually visible.
 let gesture=null,gestureFrame=0,lastScroll=null,lastDrag=null;
 const blocked=()=>document.hidden||document.body.matches('.guarded,.locked191,[data-wait13]')||!!document.querySelector('dialog[open]');
 function sampleResult(ms,moving=false){
  if(mode!=='auto'||baseMode()==='economy'||!Number.isFinite(ms)||ms<=0)return;
  // A single slow paint must not switch modes. Recover more conservatively.
  if(ms>(moving?30:26)){slowSamples++;goodSamples=0}
  else if(ms<20){goodSamples++;slowSamples=0}
  else {slowSamples=goodSamples=0}
  const next=adaptive?goodSamples<3:slowSamples>=2;
  if(next!==adaptive){adaptive=next;goodSamples=slowSamples=0;apply();draw()}
 }
 function stopSample(){
  clearTimeout(sampleTimer);cancelAnimationFrame(sampleFrame);sampleTimer=sampleFrame=0
 }
 const resting=()=>!gesture&&!window.Hub60?.dragging&&!window.Direct145?.active?.()&&!blocked();
 function canSample(){
  if(!resting())return false;
  return lastFrame===null||(mode==='auto'&&baseMode()!=='economy'&&window.Energy41?.active?.())
 }
 function scheduleSample(){
  if(!canSample()){stopSample();return}
  if(sampleTimer||sampleFrame)return;
  sampleTimer=setTimeout(()=>{
   sampleTimer=0;if(!canSample())return;
   let prev=null,sum=0,n=0;
   function frame(t){
    sampleFrame=0;
    if(!resting())return;
    if(prev!==null&&t>prev){sum+=t-prev;n++}
    prev=t;
    if(n>=8){lastFrame=sum/n;sampleResult(lastFrame);scheduleSample()}
    else sampleFrame=requestAnimationFrame(frame)
   }
   sampleFrame=requestAnimationFrame(frame)
  },lastFrame===null?1000:8000)
 }
 // Measure only the moving part of a gesture. A stationary long press, an
 // editor dialog and automatic edge scrolling during a drag are not scrolls.
 function endGesture(keep){
  clearTimeout(scrollTimer);cancelAnimationFrame(gestureFrame);scrollTimer=gestureFrame=0;
  const g=gesture;gesture=null;
  document.body.classList.remove('scroll612');
  if(keep&&g&&g.count&&!document.hidden){
   const mean=g.sum/g.count;
   if(g.kind==='scroll')lastScroll=mean;else lastDrag=mean;
   if(g.count>=5)sampleResult(mean,true);
   if($('performance69')?.open)draw()
  }
  scheduleSample()
 }
 function gestureTick(t){
  gestureFrame=0;
  const g=gesture;if(!g)return;
  if(document.hidden)return endGesture(false);
  if(g.last!==null&&t>g.last){
   // Include the interval only after another move, never the trailing pause.
   if(g.moves!==g.seen){g.sum+=t-g.last;g.count++}
  }
  g.last=t;g.seen=g.moves;
 }
 function motion(kind){
  if(gesture?.kind!==kind){
   if(gesture)endGesture(true);
   if(blocked())return;
   stopSample();
   gesture={kind,last:null,moves:0,seen:0,count:0,sum:0};
   if(mode==='auto')document.body.classList.add('scroll612');
   gestureFrame=requestAnimationFrame(gestureTick)
  }
  gesture.moves++;
  // Only sample frames requested by actual movement, never the trailing pause.
  if(!gestureFrame)gestureFrame=requestAnimationFrame(gestureTick);
  // Keep a slow browser's consecutive moves together. The wait after the
  // last move is not included in the sample.
  clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>endGesture(true),350)
 }
 function movingTile(on){
  if(on)motion('drag');
  else if(gesture?.kind==='drag')endGesture(true)
 }
 function visible(){
  stopSample();endGesture(false)
 }
 document.addEventListener('visibilitychange',visible);
 window.addEventListener('pagehide',()=>{endGesture(false);stopSample()});
 window.addEventListener('pageshow',scheduleSample);
 document.addEventListener('scroll',e=>{
  if(e.target!==document||gesture?.kind==='drag'||window.Hub60?.dragging||window.Direct145?.active?.())return;
  motion('scroll')
 },{passive:true});
 const label=v=>titles[modes.indexOf(v)];
 const active=()=>mode==='auto'?label(mode)+' · '+label(effective()):label(mode);
 function apply(){
  const lean=mode==='auto'&&(effective()==='economy'||navigator.deviceMemory>0&&navigator.deviceMemory<=4||navigator.hardwareConcurrency>0&&navigator.hardwareConcurrency<=4);
  document.body.toggleAttribute('data-lean218',lean);
  document.body.dataset.performance69=effective();window.Energy41?.refresh();window.Energy41?.wake()}
 function choose(v){if(!modes.includes(v))return;mode=v;adaptive=false;slowSamples=goodSamples=0;lastFrame=lastScroll=lastDrag=null;visible();try{if(localStorage.getItem(key)!==mode)localStorage.setItem(key,mode)}catch{}apply()}
 // One visible scheduler for recurring work; no overlap or hidden-tab catch-up.
 const tasks164=new Set();let timer164=0;
 function arm164(){
  clearTimeout(timer164);timer164=0;
  if(document.hidden)return;
  let due=Infinity;for(const t of tasks164)if(!t.running)due=Math.min(due,t.due);
  if(Number.isFinite(due))timer164=setTimeout(tick164,Math.max(0,due-performance.now()))
 }
 function tick164(){
  timer164=0;if(document.hidden)return;
  const now=performance.now();
  for(const t of [...tasks164]){
   if(!tasks164.has(t)||t.running||t.due>now)continue;
   t.running=true;
   Promise.resolve().then(()=>{if(tasks164.has(t)&&!document.hidden)return t.fn()}).catch(()=>{}).finally(()=>{
    t.running=false;t.due=performance.now()+t.ms;arm164()
   })
  }
  arm164()
 }
 document.addEventListener('visibilitychange',()=>{
  const now=performance.now();for(const t of tasks164)t.due=now+t.ms;arm164()
 });
 function repeat(fn,ms){
  const t={fn,ms:Math.max(1,ms),due:performance.now()+Math.max(1,ms),running:false};
  tasks164.add(t);arm164();
  return ()=>{tasks164.delete(t);arm164()}
 }
 const count=()=>document.hidden?0:document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.target?.isConnected).length+(window.LocalThemes150?.active163?.()||0);
 const ms=v=>v===null?'—':Math.round(v)+' ms';
 const responseTime=s=>ms(latencies.get(s)??null);
 const metrics=()=>[
  [T('Tryb wydajności','Performance mode','Режим продуктивності'),active()],
  [T('Gotowość ekranu głównego','Home screen ready','Готовність головного екрана'),ms(startup)],
  [T('Render ekranu · ostatni / średnia','Home render · last / mean','Рендер екрана · останній / середній'),ms(renderLast147)+' / '+ms(renderAverage147)],
  [T('Chmura · ostatni odczyt','Cloud · last read','Хмара · останнє читання'),responseTime('cloud')],
  [T('Aktualizacje · ostatnia kontrola','Updates · last check','Оновлення · остання перевірка'),responseTime('updates')],
  [T('Aktywne animacje','Active animations','Активні анімації'),String(count())],
  [T('Klatki w spoczynku','Idle frame interval','Інтервал кадрів у спокої'),ms(lastFrame)],
  [T('Adaptacyjne efekty','Adaptive effects','Адаптивні ефекти'),mode!=='auto'?T('Tryb ręczny','Manual mode','Ручний режим'):document.body.hasAttribute('data-lean218')?T('Ograniczone','Reduced','Обмежені'):T('Standardowe dla urządzenia','Device default','Типові для пристрою')]
 ];
 function open(){
  let d=$('performance69');if(!d){
   d=document.createElement('dialog');d.id='performance69';d.classList.add('systemDialog612');d.dataset.system612='performance';d.setAttribute('aria-labelledby','perfTitle69');
   const h=document.createElement('div');h.className='row systemHead612';const title=document.createElement('b');title.id='perfTitle69';title.textContent=button.textContent;
   const close=document.createElement('button');close.className='close';close.textContent='×';close.setAttribute('aria-label',T('Zamknij','Close','Закрити'));close.onclick=()=>d.close();h.append(title,close);d.append(h);
   const options=document.createElement('div');options.className='perfModes69';
   options.setAttribute('role','group');options.setAttribute('aria-label',T('Tryb wydajności','Performance mode','Режим продуктивності'));
   for(let i=0;i<modes.length;i++){
    const b=document.createElement('button');b.type='button';b.dataset.perf69=modes[i];
    const strong=document.createElement('b'),small=document.createElement('small');strong.textContent=titles[i];small.textContent=info[i];b.append(strong,small);b.onclick=()=>{choose(modes[i]);draw()};options.append(b)
   }
   const out=document.createElement('div');out.id='perfMetrics69';out.setAttribute('aria-live','polite');
   const refresh=document.createElement('button');refresh.textContent=T('Odśwież pomiary','Refresh measurements','Оновити вимірювання');refresh.onclick=draw;
   const note=document.createElement('p');note.textContent=T('Tryb działa na tym urządzeniu. Nie zmienia zapisywania godzin, kopii ani powiadomień.','This mode applies to this device only. It does not change time entries, backups or notifications.','Режим діє лише на цьому пристрої. Він не змінює збереження годин, копій чи сповіщень.');
   const measures=document.createElement('details'),summary=document.createElement('summary'),help=document.createElement('p');
   measures.id='perfDetails197';summary.textContent=T('Pomiary wydajności','Performance measurements','Показники продуктивності');
   help.textContent=T('Licznik obejmuje animacje CSS, Web Animations i warstwy Living Art. Czas odpowiedzi pochodzi z ostatniego zapytania do serwera.','The count includes CSS animations, Web Animations and Living Art layers. Response times come from the most recent server requests.','Лічильник враховує анімації CSS, Web Animations і шари Living Art. Час відповіді взято з останніх запитів до сервера.');
   const interactions=document.createElement('div');interactions.id='perfInteractions200';
   const guide=document.createElement('p');
   guide.textContent=T('Krótszy odstęp między klatkami oznacza płynniejszy ruch. Widzisz kreskę? Zamknij ustawienia, odczekaj chwilę, przewiń ekran główny lub przeciągnij kafelek. Po zmianie trybu pomiary klatek zaczynają się od nowa.','Shorter frame intervals mean smoother motion. See a dash? Close settings, wait a moment, scroll the home screen or drag a card. Frame measurements reset when you change modes.','Менший інтервал між кадрами означає плавніший рух. Бачите риску? Закрийте налаштування, трохи зачекайте, прокрутіть головний екран або перетягніть картку. Після зміни режиму вимірювання починаються заново.');
   measures.append(summary,out,interactions,refresh,guide,help);measures.ontoggle=()=>{if(measures.open)draw()};
   d.append(options,note,measures);document.body.append(d)
  }
  if(gesture)endGesture(true);
  window.System612?.decorate(d,'performance');if(!d.open){d.showModal();d.scrollTop=0}draw();requestAnimationFrame(()=>requestAnimationFrame(draw))
 }
 function draw(){
  const d=$('performance69');if(!d?.open)return;
  for(const b of d.querySelectorAll('[data-perf69]'))b.setAttribute('aria-pressed',String(b.dataset.perf69===mode));
  const activity=$('perfInteractions200');activity.replaceChildren();
  for(const [kind,name,value] of [
   ['scroll',T('Przewijanie ekranu','Scrolling','Прокручування'),lastScroll],
   ['drag',T('Przeciąganie kafelka','Dragging a card','Перетягування картки'),lastDrag]
  ]){
   const row=document.createElement('div'),lab=document.createElement('span'),val=document.createElement('b');
   row.className='row';row.dataset.sample200=kind;lab.textContent=name;val.textContent=ms(value);
   row.append(lab,val);activity.append(row)
  }
  const out=$('perfMetrics69');out.replaceChildren();for(const [k,v] of metrics()){
   const row=document.createElement('div'),lab=document.createElement('span'),val=document.createElement('b');row.className='row';lab.textContent=k;val.textContent=v;row.append(lab,val);out.append(row)
  }
 }
 const button=document.createElement('button');button.id='perfBtn69';button.type='button';button.textContent=T('Centrum wydajności','Performance center','Центр продуктивності');button.onclick=open;
 $('diag60').after(button);
 function environmentChanged(){
  adaptive=false;slowSamples=goodSamples=0;lastFrame=null;visible();apply();draw()
 }
 reduced69.addEventListener('change',environmentChanged);
 navigator.connection?.addEventListener?.('change',environmentChanged);
 requestAnimationFrame(()=>{apply();scheduleSample()});
 return {movingTile,renderDuration147(ms){if(Number.isFinite(ms)&&ms>=0){renderLast147=ms;renderAverage147=renderAverage147===null?ms:renderAverage147*.8+ms*.2}},responseTime,effective,metrics,repeat,choose,open,active,visibilityChanged:scheduleSample,rendered(){if(startup===null)startup=performance.now()},response(v,s){latencies.set(s,v);draw()},syncInterval(live){return baseMode()==='economy'?(live?600000:120000):baseMode()==='maximum'?(live?180000:30000):(live?300000:60000)}}
})();
