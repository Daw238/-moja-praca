'use strict';
window.Performance69=(()=>{
 const T=(pl,en,uk)=>loc312(pl,en,uk), key=localName+':performance69';
 const modes=['auto','maximum','balanced','economy'];
 const titles=[T('Automatyczny','Automatic','Автоматичний'),T('Maksymalny','Maximum','Максимальний'),T('Zrównoważony','Balanced','Збалансований'),T('Oszczędny','Economy','Економний')];
 const info=[T('Dopasowuje obciążenie do możliwości urządzenia.','Adapts to device capabilities.','Адаптує навантаження до пристрою.'),T('Bogatsze efekty i częstsze sprawdzanie chmury.','Richer effects and more frequent cloud checks.','Більше ефектів і частіші перевірки хмари.'),T('Mniej cząsteczek i krótsza aktywność w bezruchu.','Fewer particles and shorter idle activity.','Менше частинок і коротша активність у спокої.'),T('Minimalne efekty i rzadsze kontrole w tle.','Minimal effects and fewer background checks.','Мінімум ефектів і рідші перевірки.')];
 let mode='auto',startup=null,latency=null,source='';
 try{const saved=localStorage.getItem(key);if(modes.includes(saved))mode=saved}catch{}
 const reduced69=matchMedia('(prefers-reduced-motion: reduce)');
 const effective=()=>mode==='auto'?(reduced69.matches||navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)?'economy':'balanced'):mode;
 const label=v=>titles[modes.indexOf(v)];
 const active=()=>mode==='auto'?label(mode)+' · '+label(effective()):label(mode);
 function apply(){document.body.dataset.performance69=effective();window.Energy41?.refresh();window.Energy41?.wake()}
 function choose(v){if(!modes.includes(v))return;mode=v;try{if(localStorage.getItem(key)!==mode)localStorage.setItem(key,mode)}catch{}apply()}
 // One visible-only timer per task; no catch-up burst, no overlapping callback.
 function repeat(fn,ms){
  let timer=0,running=false,disposed=false;
  function schedule(){clearTimeout(timer);if(!document.hidden&&!disposed)timer=setTimeout(tick,ms)}
  async function tick(){if(document.hidden||disposed)return;if(running)return schedule();running=true;try{await fn()}catch{}finally{running=false;schedule()}}
  document.addEventListener('visibilitychange',schedule);schedule();
  return ()=>{disposed=true;clearTimeout(timer);document.removeEventListener('visibilitychange',schedule)}
 }
 const count=()=>document.hidden?0:document.getAnimations().filter(a=>a.playState==='running'&&a.effect?.target?.isConnected).length;
 const ms=v=>v===null?'—':Math.round(v)+' ms';
 const metrics=()=>[
  [T('Tryb wydajności','Performance mode','Режим продуктивності'),active()],
  [T('Gotowość ekranu głównego','Home screen ready','Готовність головного екрана'),ms(startup)],
  [T('Ostatnia odpowiedź serwera','Last server response','Остання відповідь сервера'),ms(latency)+(latency===null?'':' · '+(source==='cloud'?T('chmura','cloud','хмара'):T('aktualizacje','updates','оновлення')))],
  [T('Aktywne animacje','Active animations','Активні анімації'),String(count())]
 ];
 function open(){
  let d=$('performance69');if(!d){
   d=document.createElement('dialog');d.id='performance69';d.setAttribute('aria-labelledby','perfTitle69');
   const h=document.createElement('div');h.className='row';const title=document.createElement('b');title.id='perfTitle69';title.textContent=button.textContent;
   const close=document.createElement('button');close.className='close';close.textContent='×';close.setAttribute('aria-label',T('Zamknij','Close','Закрити'));close.onclick=()=>d.close();h.append(title,close);d.append(h);
   const options=document.createElement('div');options.className='perfModes69';
   for(let i=0;i<modes.length;i++){
    const b=document.createElement('button');b.type='button';b.dataset.perf69=modes[i];
    const strong=document.createElement('b'),small=document.createElement('small');strong.textContent=titles[i];small.textContent=info[i];b.append(strong,small);b.onclick=()=>{choose(modes[i]);draw()};options.append(b)
   }
   const out=document.createElement('div');out.id='perfMetrics69';out.setAttribute('aria-live','polite');
   const refresh=document.createElement('button');refresh.textContent=T('Odśwież pomiary','Refresh measurements','Оновити вимірювання');refresh.onclick=draw;
   const note=document.createElement('p');note.textContent=T('Ustawienie działa na tym urządzeniu. Tryb nie zmienia zapisywania godzin, kopii ani powiadomień. Licznik obejmuje aktywne animacje CSS i Web Animations. Czas serwera pochodzi z ostatniego rzeczywistego zapytania.','Device setting. Does not change saved hours, backups or notifications. Counts CSS and Web Animations; response time comes from the last real request.','Налаштування пристрою. Не змінює записи, копії та сповіщення. Лічильник CSS і Web Animations; час останнього реального запиту.');
   d.append(options,out,refresh,note);document.body.append(d)
  }
  d.showModal();draw();requestAnimationFrame(()=>requestAnimationFrame(draw))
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
 reduced69.addEventListener('change',()=>{apply();draw()});
 navigator.connection?.addEventListener?.('change',()=>{apply();draw()});
 requestAnimationFrame(apply);
 return {effective,metrics,repeat,choose,rendered(){if(startup===null)startup=performance.now()},response(v,s){latency=v;source=s;draw()},syncInterval(live){return effective()==='economy'?(live?600000:120000):effective()==='maximum'?(live?180000:30000):(live?300000:60000)}}
})();
