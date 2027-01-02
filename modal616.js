/* One scroll lock for the entire native dialog stack, including iOS standalone. */
(()=>{
 const root=document.documentElement,body=document.body;
 let stack=[],saved=null,touch=null;
 function opened(d){return d?.tagName==='DIALOG'&&d.open&&d.isConnected}
 function add(d){stack=stack.filter(x=>x!==d);if(opened(d)){stack.push(d);window.UI274?.prepare(d)}}
 function start(e){
  const t=e.touches[0];touch=e.touches.length===1?{x:t.clientX,y:t.clientY}:null
 }
 function move(e){
  if(e.touches.length!==1||!touch||!e.cancelable)return;
  const t=e.touches[0],dx=t.clientX-touch.x,dy=t.clientY-touch.y;
  touch={x:t.clientX,y:t.clientY};
  if(e.defaultPrevented)return;
  const top=stack.at(-1),node=e.target;
  if(!opened(top))return;
  const stop=()=>e.preventDefault();
  if(!top.contains(node))return stop();
  const bounds=top.getBoundingClientRect();
  if(t.clientX<bounds.left||t.clientX>bounds.right||t.clientY<bounds.top||t.clientY>bounds.bottom)return stop();
  // Preserve controls, horizontal gestures and explicit drag handles.
  if(Math.abs(dx)>=Math.abs(dy)||node.closest('input[type="range"],[contenteditable="true"]'))return;
  for(let el=node;el;el=el.parentElement){
   const style=getComputedStyle(el),max=el.scrollHeight-el.clientHeight;
   if(/^(auto|scroll|overlay)$/.test(style.overflowY)&&max>1&&
     (dy>0?el.scrollTop>0:el.scrollTop<max-1))return;
   if(el===top)break;
  }
  stop()
 }
 function reconcile(){
  stack=stack.filter(opened);
  for(const d of document.querySelectorAll('dialog[open]'))if(!stack.includes(d))stack.push(d);
  if(stack.length&&!saved){
   saved={x:window.scrollX,y:window.scrollY};
   const gap=Math.max(0,window.innerWidth-root.clientWidth);
   body.style.setProperty('--modal-top616',-saved.y+'px');
   body.style.setProperty('--modal-left616',-saved.x+'px');
   body.style.setProperty('--modal-gap616',gap+'px');
   root.classList.add('modal-lock616');
   document.addEventListener('touchstart',start,{capture:true,passive:true});
   document.addEventListener('touchmove',move,{passive:false});
  }else if(!stack.length&&saved){
   const pos=saved;saved=null;touch=null;
   document.removeEventListener('touchstart',start,true);
   document.removeEventListener('touchmove',move);
   root.classList.remove('modal-lock616');
   for(const name of ['--modal-top616','--modal-left616','--modal-gap616'])body.style.removeProperty(name);
   window.scrollTo({left:pos.x,top:pos.y,behavior:'instant'});
  }
 }
 const observer=new MutationObserver(records=>{
  let changed=false;
  for(const r of records){
   if(r.type==='attributes'&&r.target.tagName==='DIALOG'){
    add(r.target);changed=true
   }
  }
  if(changed)reconcile()
 });
 observer.observe(body,{subtree:true,attributes:true,attributeFilter:['open']});
 // Direct children only: no work for re-rendering calendar, charts or menus.
 const children=new MutationObserver(records=>{
  let changed=false;
  for(const r of records){
   const dialogs=[...r.addedNodes,...r.removedNodes].filter(n=>n.tagName==='DIALOG');
   if(!dialogs.length)continue;
   for(const d of r.addedNodes)if(opened(d))add(d);
   changed=true
  }
  if(changed)reconcile()
 });
 children.observe(body,{childList:true});
 window.Modal616={top:()=>stack.filter(opened).at(-1)};
 reconcile()
})();

// Shared controls. Keep the dialog's own cancel, save and close paths.
;(()=>{
 const b=document.body;
 const motion=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches&&b.dataset.motion!=='0'&&!['0','eco'].includes(b.dataset.power41)&&b.dataset.performance69!=='economy';
 const actions={'×':['Zamknij','Close','Закрити'],'‹':['Wstecz','Back','Назад'],'›':['Dalej','Next','Далі']};
 const dismissable='#backup617,#about617,#picker248,#newsDialog';
 function prepare(d){
  const heading=d.querySelector(':scope > .row > :is(h2,b),:scope > .wh30 > b,:scope > .head40 > b,:scope > h2,:scope > .systemHead612 > b');
  if(heading&&!d.hasAttribute('aria-labelledby')&&!d.hasAttribute('aria-label')&&d.id){
   if(!heading.id)heading.id=d.id+'-heading274';
   d.setAttribute('aria-labelledby',heading.id)
  }
  for(const n of d.querySelectorAll(':scope > .row button,:scope > .wh30 button,:scope > .heading268 button,:scope > .head40 button,:scope > .systemHead612 button,.selector273 button')){
   const key=n.textContent.trim();
   if(Object.hasOwn(actions,key)&&!n.hasAttribute('aria-label'))n.setAttribute('aria-label',n.title||loc312(...actions[key]));
   if(key==='×')n.classList.add('close274')
  }
  if(!d.matches(dismissable)||d.dataset.drag274)return;
  const header=d.querySelector(':scope > .row,:scope > .newsHead');
  const close=header?.querySelector('.close,[aria-label][type=button]');
  if(!close||close.textContent.trim()!=='×')return;
  d.dataset.drag274='1';header.classList.add('grip274');
  let drag,anim;
  function reset(){
   drag=null;anim?.cancel();anim=null;d.style.removeProperty('translate')
  }
  d.addEventListener('close',reset);
  header.addEventListener('pointerdown',e=>{
   if(e.button!==0||!e.isPrimary||e.target.closest('button,input,select,a,summary,label')||d.scrollTop>1||d!==Modal616.top())return;
   reset();drag={id:e.pointerId,x:e.clientX,y:e.clientY,dy:0}
  });
  header.addEventListener('pointermove',e=>{
   if(!drag||drag.id!==e.pointerId)return;
   const y=e.clientY-drag.y;
   if(!drag.dy){
    if(y< -6||Math.abs(e.clientX-drag.x)>12)return reset();
    if(y<7)return;header.setPointerCapture(e.pointerId)
   }
   drag.dy=Math.max(0,Math.min(y,175));if(motion())d.style.translate='0 '+drag.dy+'px'
  });
  const end=e=>{
   if(e.type==='lostpointercapture'&&e.target!==header)return;
   if(!drag||drag.id!==e.pointerId)return;
   const dy=drag.dy;drag=null;
   if(e.type==='pointerup'&&dy>=Math.min(90,d.clientHeight*.24)&&d===Modal616.top()&&close.isConnected&&!close.disabled){
    reset();close.click();return
   }
   reset();if(dy&&motion())anim=d.animate([{translate:'0 '+dy+'px'},{translate:'0 0'}],{duration:170,easing:'ease-out'})
  };
  for(const type of ['pointerup','pointercancel','lostpointercapture'])header.addEventListener(type,end)
 }
 // Also works on WebKit versions without dialog toggle events.
 document.addEventListener('DOMContentLoaded',()=>{
  const main=document.querySelector('main');
  const update=()=>{
   const value=main.dataset.cards43||(b.classList.contains('light')?'light':'dark');
   if(b.dataset.surface274!==value)b.dataset.surface274=value;
   const still=String(!motion());if(b.dataset.still274!==still)b.dataset.still274=still
  };
  const observer=new MutationObserver(update);
  observer.observe(main,{attributes:true,attributeFilter:['data-cards43']});
  observer.observe(b,{attributes:true,attributeFilter:['data-power41','data-motion','data-performance69']});
  matchMedia('(prefers-reduced-motion: reduce)').addEventListener('change',update);update()
 });
 window.UI274={prepare,motion,shared:`
 button:focus-visible,[role=button]:focus-visible,input:focus-visible,select:focus-visible{outline:3px solid currentColor;outline-offset:2px}
 button:disabled{cursor:default}
 button:not(:disabled),[role=button]{-webkit-tap-highlight-color:transparent}
 button:not(:disabled):active{opacity:.79}
 @media (prefers-reduced-motion:reduce){*,*::before,*::after{transition-duration:0s!important;animation-duration:.001ms!important;animation-iteration-count:1!important;scroll-behavior:auto!important}}
 `}
})();
