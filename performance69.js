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
 function sampleResult(ms){if(!Number.isFinite(ms)||ms<0)return;if(ms>26){slowSamples++;goodSamples=0}else if(ms<20){goodSamples++;slowSamples=0}else{slowSamples=goodSamples=0}
 const next=adaptive?goodSamples<3:slowSamples>=2;
 if(next!==adaptive){adaptive=next;goodSamples=slowSamples=0;apply();draw()}}
 function stopSample(){clearTimeout(sampleTimer);cancelAnimationFrame(sampleFrame);sampleTimer=sampleFrame=0}
 function canSample(){return mode==='auto'&&baseMode()!=='economy'&&!document.hidden&&!document.querySelector('dialog[open]')&&!document.body.classList.contains('scroll612')&&!window.Hub60?.dragging&&!window.Direct145?.active()&&!!window.Energy41?.active?.()}
 function scheduleSample(){
 if(!canSample()){stopSample();return}
 if(sampleTimer||sampleFrame)return;
 sampleTimer=setTimeout(()=>{sampleTimer=0;if(!canSample())return;
 let prev=0,sum=0,n=0;const frame=t=>{sampleFrame=0;if(!canSample())return;if(prev){sum+=Math.min(120,t-prev);n++}prev=t;if(n>=8){lastFrame=sum/n;sampleResult(lastFrame);scheduleSample()}else sampleFrame=requestAnimationFrame(frame)};sampleFrame=requestAnimationFrame(frame)
 },8000)}
 function visible(){clearTimeout(scrollTimer);document.body.classList.remove('scroll612');stopSample();scheduleSample()}
 document.addEventListener('visibilitychange',visible);
 document.addEventListener('scroll',()=>{if(mode!=='auto'||document.hidden)return;const b=document.body;if(!b.classList.contains('scroll612')){b.classList.add('scroll612');stopSample()}clearTimeout(scrollTimer);scrollTimer=setTimeout(()=>{b.classList.remove('scroll612');scheduleSample()},180)},{capture:true,passive:true});
 const label=v=>titles[modes.indexOf(v)];
 const active=()=>mode==='auto'?label(mode)+' · '+label(effective()):label(mode);
 function apply(){document.body.dataset.performance69=effective();window.Energy41?.refresh();window.Energy41?.wake()}
 function choose(v){if(!modes.includes(v))return;mode=v;adaptive=false;slowSamples=goodSamples=0;visible();try{if(localStorage.getItem(key)!==mode)localStorage.setItem(key,mode)}catch{}apply()}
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
  [T('Średni odstęp klatek (próbka)','Average frame interval (sample)','Середній інтервал кадрів (вибірка)'),ms(lastFrame)],
  [T('Adaptacyjne efekty','Adaptive effects','Адаптивні ефекти'),mode!=='auto'?T('Tryb ręczny','Manual mode','Ручний режим'):adaptive?T('Ograniczone','Reduced','Обмежені'):T('Standardowe dla urządzenia','Device default','Типові для пристрою')]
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
   measures.append(summary,out,refresh,help);measures.ontoggle=()=>{if(measures.open)draw()};
   d.append(options,note,measures);document.body.append(d)
  }
  window.System612?.decorate(d,'performance');if(!d.open){d.showModal();d.scrollTop=0}draw();requestAnimationFrame(()=>requestAnimationFrame(draw))
 }
 function draw(){
  const d=$('performance69');if(!d?.open)return;
  for(const b of d.querySelectorAll('[data-perf69]'))b.setAttribute('aria-pressed',String(b.dataset.perf69===mode));
  const out=$('perfMetrics69');out.replaceChildren();for(const [k,v] of metrics()){
   const row=document.createElement('div'),lab=document.createElement('span'),val=document.createElement('b');row.className='row';lab.textContent=k;val.textContent=v;row.append(lab,val);out.append(row)
  }
 }
 const button=document.createElement('button');button.id='perfBtn69';button.type='button';button.textContent=T('Centrum wydajności','Performance center','Центр продуктивності');button.onclick=open;
 $('diag60').after(button);
 reduced69.addEventListener('change',()=>{apply();scheduleSample();draw()});
 navigator.connection?.addEventListener?.('change',()=>{apply();scheduleSample();draw()});
 requestAnimationFrame(()=>{apply();scheduleSample()});
 return {renderDuration147(ms){if(Number.isFinite(ms)&&ms>=0){renderLast147=ms;renderAverage147=renderAverage147===null?ms:renderAverage147*.8+ms*.2}},responseTime,effective,metrics,repeat,choose,open,active,visibilityChanged:scheduleSample,rendered(){if(startup===null)startup=performance.now()},response(v,s){latencies.set(s,v);draw()},syncInterval(live){return baseMode()==='economy'?(live?600000:120000):baseMode()==='maximum'?(live?180000:30000):(live?300000:60000)}}
})();
