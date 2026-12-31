'use strict';
// Each game runs with an opaque origin. Audio messages stay local, separate from saves.
(()=>{
 const ecoKey=()=>localName+accountSuffix()+':sunset:eco:v1';
 function readEco(){try{return localStorage.getItem(ecoKey())==='1'}catch{return false}}
 const gearKey=()=>localName+accountSuffix()+':sunset:gear:v1';
 const gearOK=p=>Number.isInteger(p?.craft)&&p.craft>=0&&p.craft<=3&&Number.isInteger(p.trail)&&p.trail>=-1&&p.trail<=9;
 function readGear(){try{const p=JSON.parse(localStorage.getItem(gearKey()));if(gearOK(p))return {craft:p.craft,trail:p.trail}}catch{}return null}
 let current=null;
 const allowed=()=>window.GamesGate222?.lumora?.()===true&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked;
 const clone=x=>x==null?null:JSON.parse(JSON.stringify(x));
 window.closePlay14=()=>current?.();
 window.play14=async function(game,initialState,onSave,onReady){
  if(current||!allowed()||typeof onSave!=='function')throw Error('Gra niedostępna');
  if(game!=='sunset')throw Error('Nieznana gra');
  const valid=game==='sunset'?validateSunset222:window.GamesRace222.validate;
  let state=clone(initialState);
  if(state!==null&&!valid(state))throw Error('Nieprawidłowy zapis');
  const title=game==='sunset'?'Lumora Solitaire 13':'Drag Racing';
  const d=document.createElement('dialog'),f=document.createElement('iframe'),panel=document.createElement('div'),label=document.createElement('strong'),back=document.createElement('button');
  d.id=game==='sunset'?'sunsetHostArc':'raceHost222';
  d.setAttribute('aria-label',title);
  d.style.cssText='position:fixed;inset:0;margin:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);box-sizing:border-box;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;min-height:0;border:0;border-radius:0;overflow:hidden;overscroll-behavior:none;background:#090821;color:white';
  panel.style.cssText='position:absolute;inset:0;display:grid;place-content:center;justify-items:center;gap:18px;padding:24px;text-align:center;background:#090821;z-index:2';
  label.textContent='Wczytuję '+title+'…';back.type='button';back.textContent='Wróć do Fajranto Games';back.style.cssText='background:#b4e1f8;color:#10243f;padding:12px 20px;border-radius:14px;font:inherit;border:0;font-weight:bold;cursor:pointer';
  panel.append(label,back);
  if(game==='sunset'){
    panel.style.background='radial-gradient(ellipse at center,#442547,#110b22 70%)';
    const logo=document.createElement('img');logo.src='lumora.webp';logo.alt=title;logo.style.cssText='position:absolute;width:min(70vw,51dvh);left:50%;top:50%;transform:translate(-50%,-50%)';panel.prepend(logo);
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&!readEco())logo.animate?.([{opacity:0},{opacity:1}],{duration:420});
    label.textContent='';label.style.cssText='position:absolute;top:66%;font-size:14px';back.style.cssText+=';position:absolute;bottom:6%;background:none;color:#fff4ce';
  }
  f.title=title;f.referrerPolicy='no-referrer';f.setAttribute('sandbox','allow-scripts');f.allowFullscreen=true;
  f.style.cssText='display:block;width:100%;height:100%;border:0;background:#090821';
  d.append(panel);document.body.append(d);
  return new Promise((resolve,reject)=>{
   let port=null,finished=false,timeout,error=null;
   const pending=[];
   // Only the Sunset iframe is allowed to select a score. Sound is optional.
   let music=null;
   if(game==='sunset')try{
    music=window.sunsetScore14?.(state,failed=>{if(!finished)port?.postMessage({kind:'scoreStatus',failed})});
   }catch{}
   const stopMusic=()=>{try{music?.close()}catch{}music=null};
   const close=()=>{
    if(finished)return;
    observer.disconnect();finished=true;clearTimeout(timeout);stopMusic();
    window.removeEventListener('message',onMessage);
    window.removeEventListener('games-gate222',check);
    if(port){try{port.postMessage({kind:'end'})}catch{}port.close()}
    f.onerror=null;
    if(d.open)d.close();
    d.remove();current=null;
    Promise.all(pending).then(()=>error?reject(error):resolve(clone(state)),reject)
   };
   const fail=()=>{
    if(finished)return;
    stopMusic();error=Error('Nie udało się otworzyć gry.');
    label.textContent='Nie udało się wczytać gry. Sprawdź połączenie i spróbuj ponownie.';
    panel.style.display='grid'
   };
   const stop=()=>{error=Error('Nie udało się zapisać gry. Sprawdź stan zapisu.');close()};
   const scope=accountSuffix(),check=()=>{if(!allowed()||scope!==accountSuffix())close()};
   function onMessage(event){
    if(finished||event.source!==f.contentWindow||event.origin!=='null'||event.data?.type!=='games14'||event.data?.game!==game||event.ports?.length!==1)return;
    if(!allowed()||scope!==accountSuffix())return close();
    if(port)port.close();
    const sender=port=event.ports[0];
    port.onmessage=({data})=>{
     if(finished||port!==sender)return;
     if(!allowed()||scope!==accountSuffix())return close();
     if(data?.kind==='leave')return close();
     if(game==='sunset'&&data?.kind==='sunsetEco'){
      if(typeof data.value==='boolean')try{localStorage.setItem(ecoKey(),data.value?'1':'0')}catch{}
      return
     }
     if(game==='sunset'&&data?.kind==='sunsetGear'){
      const p=data.value;
      if(gearOK(p))try{localStorage.setItem(gearKey(),JSON.stringify({craft:p.craft,trail:p.trail}))}catch{}
      return
     }
     if(data?.kind==='failed')return fail();
     if(music&&data?.kind==='paperBank'){try{music.bank(data.value)}catch{}return}
     if(music&&data?.kind==='paperCue'){try{music.cue(data.value)}catch{}return}
     if(music&&data?.kind==='audioGesture'){try{music.wake()}catch{}return}
     if(music&&data?.kind==='score'){try{music.select(data.value)}catch{}return}
     if(music&&data?.kind==='scorePreferences'){try{music.configure(data.value)}catch{}return}
     if(data?.kind==='ready'){onReady?.();try{music?.ready()}catch{}clearTimeout(timeout);error=null;panel.style.display='none';f.focus();return}
     if(data?.kind!=='save')return;
     try{
      const value=data.value;
      if(!valid(value))return stop();
      if(game==='race'&&(value.races!==(state?.races||0)+1||value.wins<(state?.wins||0)||value.wins>(state?.wins||0)+1||value.bestMs>(state?.bestMs??60100)))return stop();
      state=value;
      const result=onSave(clone(value));
      if(result===false)return stop();
      if(result?.then)pending.push(Promise.resolve(result).then(ok=>{if(ok===false)stop()},stop))
     }catch{stop()}
    };
    sender.postMessage({kind:'start',game,value:clone(state),...(game==='sunset'?{sunsetGear:readGear(),sunsetEco:readEco()}:{}),...(music?{scorePref:music.settings(),paper:true}:{})})
   }
   const observer=new MutationObserver(check);observer.observe(document.body,{attributes:true,attributeFilter:['class']});
   current=close;back.onclick=close;
   window.addEventListener('message',onMessage);
   window.addEventListener('games-gate222',check);
   d.addEventListener('close',close,{once:true});
   f.onerror=fail;timeout=setTimeout(fail,18000);
   try{d.showModal();f.src=new URL('sunset/index.html',location.href).href;d.append(f)}
   catch(e){error=e;close()}
  })
 }
})();
