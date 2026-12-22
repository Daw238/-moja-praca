/* One scroll lock for the entire native dialog stack, including iOS standalone. */
(()=>{
 const root=document.documentElement,body=document.body;
 let stack=[],saved=null,touch=null;
 function opened(d){return d?.tagName==='DIALOG'&&d.open&&d.isConnected}
 function add(d){stack=stack.filter(x=>x!==d);if(opened(d))stack.push(d)}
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
