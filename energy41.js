window.Energy41=(()=>{
 const body=document.body,m=$('motion'),key=localName+':eco41',studio=$('studio');
 let eco=false,slow=false,idle=false,t1,t2,last=0,frame=0;
 function load(){try{eco=localStorage.getItem(key)==='1'}catch{}}
 load();
 m.options[1].text=loc312('Zrównoważony','Balanced','Збалансований');
 m.options[2].text=loc312('Pełny','Full','Повний');
 m.add(new Option(loc312('Oszczędny','Eco','Економний'),'eco'));
 m.addEventListener('input',()=>{eco=m.value==='eco';refresh()},true);
 studio.addEventListener('close',()=>{load();refresh()});
 const scope='#hero,#wall,#sample32,.driverArt18,.wbg,#orb,#sample';
 const seen=new Set(),shown=new Set();
 const observer=new IntersectionObserver(list=>{for(const r of list)r.isIntersecting?shown.add(r.target):shown.delete(r.target);queue()});
 function queue(){if(!frame)frame=requestAnimationFrame(run)}
 function run(){
 frame=0;
 const mode=body.dataset.power41,off=mode==='0'||reduced.matches;
 const dialog=[...document.querySelectorAll('dialog[open]')].pop();
 const wide=studio.open&&studio.classList.contains('wide33');
 for(const el of seen)if(!el.isConnected){observer.unobserve(el);seen.delete(el);shown.delete(el)}
 for(const el of document.querySelectorAll(scope)){
 if(!seen.has(el)){seen.add(el);observer.observe(el)}
 const blocked=dialog&&!el.closest('dialog[open]')&&!wide;
 const duplicate=el.id==='wall'&&$('paper').value==='auto'&&shown.has($('hero'));
 el.classList.toggle('pause41',!!(off||blocked||duplicate||idle||document.hidden||!shown.has(el)));
 const sparks=el.querySelectorAll('.spark');
 const count=mode==='eco'?40:mode==='1'?80:Infinity;
 sparks.forEach((s,i)=>s.classList.toggle('quiet41',i>=count))
 }
 for(const a of document.getAnimations()){
 const t=a.effect?.target;
 if(!t?.closest?.(scope)||t.closest('#finish')||a.effect.getTiming().iterations!==Infinity)continue;
 const speed=slow?.35:1;
 if(a.playbackRate!==speed)a.updatePlaybackRate(speed)
 }
 }
 function refresh(){
 if(m.value==='1'&&eco)m.value='eco';
 body.dataset.power41=m.value;body.dataset.motion=m.value==='eco'?'1':m.value;queue()
 }
 function wake(force){
 const now=performance.now();
 if(!force&&!slow&&!idle&&now-last<400)return;
 last=now;clearTimeout(t1);clearTimeout(t2);
 if(slow||idle||force){slow=idle=false;queue()}
 if(document.hidden)return;
 t1=setTimeout(()=>{slow=true;queue()},15000);
 t2=setTimeout(()=>{idle=true;queue()},30000)
 }
 for(const type of ['pointerdown','touchstart','keydown','scroll','wheel'])document.addEventListener(type,()=>wake(false),{capture:true,passive:true});
 document.addEventListener('visibilitychange',()=>{body.classList.toggle('hidden41',document.hidden);wake(true)});
 const changes=new MutationObserver(queue);
 changes.observe(body,{subtree:true,attributes:true,attributeFilter:['open']});
 changes.observe(studio,{attributes:true,attributeFilter:['class']});
 reduced.addEventListener('change',queue);
 const lazy=new IntersectionObserver(entries=>{for(const r of entries)if(r.isIntersecting){
 const el=r.target;el.style.backgroundImage='url('+el.dataset.src41+')';lazy.unobserve(el)
 }},{rootMargin:'160px'});
 refresh();wake(true);
 return {refresh,queue,commit(){try{localStorage.setItem(key,m.value==='eco'?'1':'0')}catch{}},
 thumb(el,id){if(id>=76&&id<=111){el.dataset.src41='g'+id+'.webp';el.style.backgroundImage='none';lazy.observe(el)}},
 reset(){lazy.disconnect()}}
})();
