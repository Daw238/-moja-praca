'use strict';
// Camera and pixels stay in this document. Only Access8 can authenticate a
// request, present the code comparison and handle a separate user decision.
(() => {
 if(window.Secure196?.enabled!==true||!window.Temp8?.ready||window.Temp8.enabled)return;

 const id=key=>document.getElementById(key);
 const owner=()=>typeof ownerId==='undefined'?window.Access8:ownerId;
 const allowed=()=>window.Temp8?.ready&&!window.Temp8.enabled&&
  typeof window.Access8?.scan9==='function'&&window.Access8.ready?.()&&
  !document.hidden&&!window.Startup196&&!id('gate26')?.open&&
  !document.body.matches('.guarded,.locked191,[data-wait13]');
 const root=new URL('.',location.href).href;
 const pairHash=/^#pair8=[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}\.[A-Za-z0-9_-]{43}$/;
 // Match the exact URL minted by Access8.request. Do not normalize userinfo,
 // path segments, whitespace, query strings or encodings in a foreign QR.
 function isPair(value){
  return typeof value==='string'&&value.startsWith(root)&&pairHash.test(value.slice(root.length))
 }

 let current;
 function stop(view){
  const camera=view.camera;
  if(!camera)return;
  view.camera=null;
  clearTimeout(camera.timer);
  clearTimeout(camera.deadline);
  camera.stream?.getTracks().forEach(track=>track.stop());
  view.video.pause();
  view.video.srcObject=null;
  camera.canvas.width=camera.canvas.height=0;
 }
 function close(){
  const view=current;
  if(!view)return;
  current=null;
  view.observer.disconnect();
  stop(view);
  if(view.dialog.open)view.dialog.close();
  view.dialog.remove();
 }
 function valid(view){
  if(view!==current)return false;
  if(!view.dialog.open||!view.dialog.isConnected||!allowed()||view.account!==owner()||
     document.querySelector('dialog[open]:not(#scanner9)')){
   close();return false
  }
  return true
 }
 let decoder203;
 function load203(){
  if(typeof window.jsQR==='function')return Promise.resolve(true);
  if(!decoder203)decoder203=new Promise(resolve=>{
   const script=document.createElement('script');
   script.src='jsQR9.js';
   script.onload=script.onerror=()=>{
    script.remove();
    const ok=typeof window.jsQR==='function';
    if(!ok)decoder203=null;
    resolve(ok)
   };
   document.head.append(script)
  });
  return decoder203
 }
 async function start(view){
  if(!valid(view)||view.camera)return;
  const {video,stage,status,retry}=view;
  const camera=view.camera={canvas:document.createElement('canvas'),expires:Date.now()+120000};
  const live=()=>valid(view)&&camera===view.camera;
  function fail(text,again=true){
   if(!live())return;
   stop(view);
   status.textContent=text;
   stage.hidden=true;
   retry.hidden=!again;
  }
  if(navigator.mediaDevices?.getUserMedia&&typeof window.jsQR!=='function'){
   retry.hidden=true;
   const loaded=await load203();
   if(!live())return;
   if(!loaded)return fail('Nie udało się wczytać skanera. Spróbuj ponownie lub wpisz kod ręcznie.')
  }
  if(!navigator.mediaDevices?.getUserMedia||typeof window.jsQR!=='function'){
   return fail('Skaner jest niedostępny w tej przeglądarce. Użyj kodu z drugiego ekranu.',false)
  }
  stage.hidden=false;
  retry.hidden=true;
  status.textContent='Zezwól na dostęp do aparatu, aby zeskanować kod.';
  const timeout=()=>fail('Skanowanie zakończone. Sprawdź, czy kod na drugim ekranie jest nadal ważny.');
  camera.deadline=setTimeout(timeout,120000);
  function frame(){
   if(!live())return;
   if(Date.now()>=camera.expires)return timeout();
   try{
    const w=video.videoWidth,h=video.videoHeight,side=Math.min(w,h);
    if(video.readyState>=2&&side){
     // The square crop matches object-fit:cover. Bound readback cost on
     // high-resolution phones and schedule only after this decode completes.
     const size=Math.min(side,600),canvas=camera.canvas;
     if(canvas.width!==size||canvas.height!==size)canvas.width=canvas.height=size;
     const ctx=canvas.getContext('2d',{willReadFrequently:true});
     ctx.drawImage(video,(w-side)/2,(h-side)/2,side,side,0,0,size,size);
     const qr=window.jsQR(ctx.getImageData(0,0,size,size).data,size,size,{inversionAttempts:'dontInvert'});
     if(qr){
      if(!isPair(qr.data))return fail('To nie jest kod połączenia z tej wersji Fajranto. Sprawdź ekran drugiego urządzenia.');
      if(!live())return;
      if(Date.now()>=camera.expires)return timeout();
      close();
      window.Access8.scan9(qr.data);
      return
     }
    }
   }catch{return fail('Nie udało się odczytać obrazu. Spróbuj ponownie lub wpisz kod ręcznie.')}
   camera.timer=setTimeout(frame,175);
  }
  async function connect(){
   try{
    const stream=await navigator.mediaDevices.getUserMedia({
     audio:false,video:{facingMode:{ideal:'environment'},width:{ideal:1280},height:{ideal:720}}
    });
    // Permission may arrive long after cancel, lock or a subsequent retry.
    if(!live()){stream.getTracks().forEach(track=>track.stop());return}
    camera.stream=stream;
    const ended=()=>fail('Aparat został wyłączony. Spróbuj ponownie lub wpisz kod ręcznie.');
    for(const track of stream.getTracks())track.addEventListener('ended',ended,{once:true});
    video.srcObject=stream;
    await video.play();
    if(!live())return;
    status.textContent='Umieść w ramce cały kod z Fajranto na drugim urządzeniu.';
    frame();
   }catch(error){
    fail(['NotAllowedError','SecurityError'].includes(error?.name)?
     'Brak dostępu do aparatu. Zezwól na jego użycie w ustawieniach przeglądarki lub wpisz kod ręcznie.':
     'Nie udało się włączyć aparatu. Zamknij inne aplikacje korzystające z aparatu lub wpisz kod ręcznie.')
   }
  }
  connect();
 }

 function open(){
  if(current||!allowed())return;
  const pair=id('pairView8');
  if(pair?.open&&pair.dataset.screen!=='approve')return;
  if(document.querySelector('dialog[open]:not(#pairView8):not(#privacy26)'))return;
  if(pair?.open)window.PairView8.close();
  if(id('privacy26')?.open)id('privacy26').close();
  const dialog=document.createElement('dialog');
  dialog.id='scanner9';
  dialog.setAttribute('aria-labelledby','scanTitle9');
  dialog.setAttribute('aria-describedby','scanStatus9');
  dialog.innerHTML=`
   <div class="scanHead9">
    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2 3 6v5c0 5 5 9 9 11 4-2 9-6 9-11V6Z M8.7 11.6l2.2 2.2 4.7-5"/></svg>
    Fajranto · Dostęp
    <button id="scanCancel9" type="button" aria-label="Anuluj skanowanie"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M6 18 18 6"/></svg></button>
   </div>
   <h2 id="scanTitle9" tabindex="-1" autofocus>Zeskanuj kod QR</h2>
   <p role="status" id="scanStatus9"></p>
   <div id="scanStage9" aria-hidden="true">
    <video id="scanVideo9" playsinline muted autoplay disablepictureinpicture disableremoteplayback></video>
    <svg viewBox="0 0 100 100"><path d="M11 23v-8q0-4 4-4h8m54 0h8q4 0 4 4v8m0 54v8q0 4-4 4h-8m-54 0h-8q-4 0-4-4v-8"/></svg>
   </div>
   <p class="scanNote9">Obraz pozostaje na tym urządzeniu. Po skanowaniu porównaj cyfry na obu ekranach.</p>
   <button id="scanRetry9" type="button" hidden>Spróbuj ponownie</button>
   <button id="scanManual9" type="button">Wpisz kod ręcznie</button>
   <p class="scanNote9">W sekcji „Prośby o dostęp” wybierz swoje urządzenie.</p>`;
  document.body.append(dialog);
  const view=current={dialog,account:owner(),video:id('scanVideo9'),stage:id('scanStage9'),
   status:id('scanStatus9'),retry:id('scanRetry9'),observer:new MutationObserver(()=>valid(view))};
  dialog.oncancel=dialog.onclose=()=>{if(current===view)close()};
  id('scanCancel9').onclick=close;
  view.retry.onclick=()=>start(view);
  id('scanManual9').onclick=()=>{
   if(valid(view)){close();window.Devices8.open()}
  };
  dialog.showModal();
  view.observer.observe(document.body,{attributes:true,attributeFilter:['class','data-wait13'],childList:true});
  view.observer.observe(document.documentElement,{attributes:true,attributeFilter:['open'],subtree:true});
  start(view);
 }
 window.addEventListener('pagehide',close);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)close()});
 window.Scanner9=Object.freeze({open,close});
})();
