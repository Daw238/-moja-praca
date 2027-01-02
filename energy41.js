window.Energy41=(()=>{
 const body=document.body,m=$('motion'),key=localName+':eco41',studio=$('studio');
 let eco=false,slow=false,idle=false,t1,t2,last=0,frame=0,scaled147=false;
 function load(){try{eco=localStorage.getItem(key)==='1'}catch{}}
 load();
 m.options[1].text=loc312('Zrównoważony','Balanced','Збалансований');
 m.options[2].text=loc312('Pełny','Full','Повний');
 m.add(new Option(loc312('Oszczędny','Eco','Економний'),'eco'));
 m.addEventListener('input',()=>{eco=m.value==='eco';refresh()},true);
 studio.addEventListener('close',()=>{load();refresh()});
 const scope='#hero,#wall,#sample32,.driverArt18,.wbg,#orb,#sample,.passportCard621,.seasonHero625,#daily619[data-passport625] .dailyHero619';
 const seen=new Set(),shown=new Set();let dirty164=true,lastBudget164,lastSpeed164;
 const observer=new IntersectionObserver(list=>{for(const r of list)r.isIntersecting?shown.add(r.target):shown.delete(r.target);queue(false)});
 function queue(refreshTargets=true){if(refreshTargets)dirty164=true;if(!frame)frame=requestAnimationFrame(run)}
 function run(){
 frame=0;
 const mode=body.dataset.power41,off=mode==='0'||reduced.matches;
 const dialog=window.Modal616?.top()||[...document.querySelectorAll('dialog[open]')].pop();
 const wide=studio.open&&studio.classList.contains('wide33');
 const changed164=dirty164;dirty164=false;
 if(changed164){
  const targets=new Set(document.querySelectorAll(scope));
  for(const el of seen)if(!targets.has(el)){observer.unobserve(el);seen.delete(el);shown.delete(el)}
  for(const el of targets)if(!seen.has(el)){seen.add(el);observer.observe(el)}
 }
 const budget=mode==='eco'?12:mode==='1'?36:Infinity;
 for(const el of seen){
 const premium=el.matches('.passportCard621,.seasonHero625,.dailyHero619');
 const blocked=dialog&&el.closest('dialog[open]')!==dialog&&(!wide||premium);
 const duplicate=el.id==='wall'&&$('paper').value==='auto'&&shown.has($('hero'));
 el.classList.toggle('pause41',!!(off||blocked||duplicate||(!premium&&idle)||document.hidden||!shown.has(el)||premium&&el.closest('.tray60:not(.open60)')));
 // Animated image frames cannot be paused by CSS. Load live art only on the visible active Passport card.
 if(premium&&el.matches('.passportCard621')){
 const live=(mode==='1'||mode==='2')&&!off&&!document.documentElement?.hasAttribute?.('data-safe60')&&!body.classList.contains('guarded')&&!el.classList.contains('pause41')&&el.dataset.motion622==='on';
 for(const img of el.querySelectorAll('img[data-premium-live6112]')){
 const wanted=live?img.dataset.premiumLive6112:img.dataset.premiumStill6112;
 if(img.getAttribute('src')!==wanted)img.setAttribute('src',wanted)
 }
 el.classList.toggle('premiumLive6112',!!live);
 }
 if(changed164||budget!==lastBudget164){
 const sparks=el.querySelectorAll('.spark,.fall,.ember01,.rain,.ripple,.water,.neon,.air31 i,.flake01,.fire01,.eq01');
 let n=0;for(const s of sparks)s.classList.toggle('quiet41',n++>=budget);
 }
 }
 lastBudget164=budget;
 const needScale147=slow||mode==='eco';
 const speed164=slow?0.35:mode==='eco'?0.65:1;
 if(!document.hidden&&(needScale147||scaled147)&&(changed164||speed164!==lastSpeed164))for(const a of document.getAnimations()){
 const t=a.effect?.target?.element||a.effect?.target;
 if(!t?.closest?.(scope)||t.closest('#finish')||a.effect.getTiming().iterations!==Infinity)continue;
 const speed=t.closest('.passportCard621,.seasonHero625,#daily619[data-passport625] .dailyHero619')?1:slow?.35:mode==='eco'?.65:1;
 if(a.playbackRate!==speed)a.updatePlaybackRate(speed)
 }
 if(!document.hidden){scaled147=needScale147;lastSpeed164=speed164;}else lastSpeed164=undefined;window.Performance69?.visibilityChanged?.();window.LocalThemes150?.wake163?.();
 }
 function refresh(){
 if(m.value==='1'&&eco)m.value='eco';
 const mode=window.Performance69?.effective();
 const power=m.value==='0'||reduced.matches||mode==='off'?'0':
   mode==='economy'||m.value==='eco'?'eco':mode==='balanced'?'1':m.value;
 body.dataset.power41=power;body.dataset.motion=power==='eco'?'1':power;queue()
 }
 function wake(force){
 const now=performance.now();
 if(!force&&!slow&&!idle&&now-last<1000)return;
 last=now;clearTimeout(t1);clearTimeout(t2);
 if(slow||idle||force){slow=idle=false;queue(false)}
 if(document.hidden)return;
 const mode=window.Performance69?.effective();
 t1=setTimeout(()=>{slow=true;queue(false)},mode==='economy'?8000:mode==='maximum'?30000:15000);
 t2=setTimeout(()=>{idle=true;queue(false)},mode==='economy'?15000:mode==='maximum'?60000:30000)
 }
 for(const type of ['pointerdown','touchstart','keydown','scroll','wheel'])document.addEventListener(type,()=>wake(false),{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{body.classList.toggle('hidden41',document.hidden);wake(true)});
 const changes=new MutationObserver(records=>{
  let refreshTargets=false;
  for(const r of records){
   if(r.type==='childList'){
    if(r.target.closest?.(scope)||[...r.addedNodes,...r.removedNodes].some(n=>n.nodeType===1&&(n.matches(scope)||n.querySelector(scope))))refreshTargets=true;
   }else if(r.attributeName==='hidden'||r.attributeName==='open')queue(false);
  }
  if(refreshTargets)queue()
 });
 changes.observe(body,{subtree:true,childList:true,attributes:true,attributeFilter:['open','hidden']});
 changes.observe(studio,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',refresh);
 const lazy=new IntersectionObserver(entries=>{for(const r of entries)if(r.isIntersecting){
 const el=r.target;el.style.backgroundImage='url('+el.dataset.src41+')';lazy.unobserve(el)
 }},{rootMargin:'160px'});
 refresh();wake(true);
 return {refresh,queue,active:()=>!document.hidden&&!reduced.matches&&body.dataset.power41!=='0'&&[...shown].some(el=>el.isConnected&&!el.classList.contains('pause41')),wake:()=>wake(true),commit(){try{const value=m.value==='eco'?'1':'0';if(localStorage.getItem(key)!==value)localStorage.setItem(key,value)}catch{}},
 thumb(el,id){if(id>=76&&id<=111){el.dataset.src41=galleryFiles152[id]||'g'+id+'.webp';el.style.backgroundImage='none';lazy.observe(el)}},
 reset(){lazy.disconnect()}}
})();

/* Device-only choice. Until the first tap follow the selected appearance. */
(()=>{
 const main=document.querySelector('main'),button=document.createElement('button');
 const key=localName+':cards43';
 let choice;
 try{choice=localStorage.getItem(key)}catch{}
 button.id='cards43';button.type='button';
 button.innerHTML='<svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><g><circle cx="12" cy="12" r="4.3"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/></g><path d="M20.8 14.2A9.2 9.2 0 0 1 9.8 3.2a9.1 9.1 0 1 0 11 11Z"/></svg>';
 $('eye').before(button);
 function apply(){
 const light=choice==='light'||(choice!=='dark'&&document.body.classList.contains('light'));
 const value=light?'light':'dark';
 if(main.dataset.cards43!==value)main.dataset.cards43=value;
 document.body.dataset.cardsChoice274=choice==='dark'||choice==='light'?choice:'auto';
 button.title=light?loc312('Włącz ciemne kafelki','Use dark cards','Увімкнути темні картки'):loc312('Włącz jasne kafelki','Use light cards','Увімкнути світлі картки');
 button.setAttribute('aria-label',button.title)
 }
 button.onclick=()=>{
 choice=main.dataset.cards43==='light'?'dark':'light';
 try{localStorage.setItem(key,choice)}catch{}
 apply()
 };
 new MutationObserver(apply).observe(document.body,{attributes:true,attributeFilter:['class']});
 apply()
})();
