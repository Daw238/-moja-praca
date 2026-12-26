'use strict';
// Compact inline date and time wheels. The original form input remains the only source of truth.
window.DateRoll667=(()=>{
 const T=(...a)=>loc312(...a),step=28,items=new WeakMap(),clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),pad2=n=>String(n).padStart(2,'0');
 const maxDay=(y,m)=>new Date(y,m,0).getDate();
 const toValue=(v,month)=>v.y+'-'+pad2(v.m)+(month?'':'-'+pad2(v.d));
 function parse(value,month){
  if(typeof value!=='string'||!(month?/^\d{4}-\d{2}$/:/^\d{4}-\d{2}-\d{2}$/).test(value))return null;
  const [y,m,d=1]=value.split('-').map(Number);
  return y>=1900&&y<=2099&&m>=1&&m<=12&&d>=1&&d<=maxDay(y,m)?{y,m,d}:null
 }
 function bounds(input,month){
  const min=parse(input.min,month)||{y:1900,m:1,d:1},max=parse(input.max,month)||{y:2099,m:12,d:31};
  return toValue(min,month)<=toValue(max,month)?{min,max}:{min:{y:1900,m:1,d:1},max:{y:2099,m:12,d:31}}
 }
 function constrain(v,b,month){
  const x={y:clamp(v.y,b.min.y,b.max.y),m:clamp(v.m,1,12),d:1};
  x.d=month?1:clamp(v.d,1,maxDay(x.y,x.m));
  const k=toValue(x,month);
  return k<toValue(b.min,month)?{...b.min}:k>toValue(b.max,month)?{...b.max}:x
 }
 function range(v,k,b,month){
  if(k==='y')return [b.min.y,b.max.y];
  const lo=v.y===b.min.y,hi=v.y===b.max.y;
  if(k==='m')return [lo?b.min.m:1,hi?b.max.m:12];
  return [lo&&v.m===b.min.m?b.min.d:1,hi&&v.m===b.max.m?b.max.d:maxDay(v.y,v.m)]
 }
 function shift(v,k,n,b,month){const [lo,hi]=range(v,k,b,month);return constrain({...v,[k]:clamp(v[k]+n,lo,hi)},b,month)}
 const timeParse=s=>{const m=/^(\d{2}):(\d{2})$/.exec(s||'');return m&&+m[1]<24&&+m[2]<60?{h:+m[1],n:+m[2]}:null};
 const timeValue=v=>pad2(v.h)+':'+pad2(v.n),timeMax=k=>k==='h'?23:59,wrap=(n,max)=>(n%(max+1)+max+1)%(max+1);
 const timeNow=()=>{const d=new Date();return {h:d.getHours(),n:d.getMinutes()}};
 const labels=()=>({h:T('Godz.','Hour','Год.'),n:T('Min.','Min.','Хв.'),d:T('Dzień','Day','День'),m:T('Miesiąc','Month','Місяць'),y:T('Rok','Year','Рік')});
 const monthNames=()=>T('Sty Lut Mar Kwi Maj Cze Lip Sie Wrz Paź Lis Gru','Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec','Січ Лют Бер Кві Тра Чер Лип Сер Вер Жов Лис Гру').split(' ');
 const now=()=>{const d=new Date();return {y:d.getFullYear(),m:d.getMonth()+1,d:d.getDate()}};
 const el=(tag,cls,text='')=>{const n=document.createElement(tag);n.className=cls;n.textContent=text;return n};
 let pending=null;
 const reduced=()=>document.body.dataset.motion==='0'||document.body.dataset.power41==='0'||matchMedia('(prefers-reduced-motion: reduce)').matches;
 const timestamp=e=>Number.isFinite(e.timeStamp)?e.timeStamp:0;
 // Use the last 100 ms of motion, not the whole gesture, so stopping the finger stops inertia.
 function remember(g,e){const t=timestamp(e);g.samples.push({t,y:e.clientY});while(g.samples.length>1&&t-g.samples[0].t>110)g.samples.shift();if(g.samples.length>12)g.samples.shift()}
 function speed(g){const a=g.samples[0],z=g.samples[g.samples.length-1],dt=z.t-a.t;return dt>=8?clamp((a.y-z.y)/dt,-5,5):0}
 // Flush a pending selection before the next form action; a driver day change may replace the old form.
 function flushPending(e){if(!pending||pending.root.contains(e.target))return;const target=e.target;pending.flush();if(target?.isConnected===false){e.preventDefault();e.stopImmediatePropagation()}}
 document.addEventListener('pointerdown',flushPending,true);document.addEventListener('click',flushPending,true);document.addEventListener('keydown',flushPending,true);document.addEventListener('submit',flushPending,true);
 document.addEventListener('close',e=>{if(pending&&e.target?.contains?.(pending.root))pending.cancel()},true);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pending?.cancel()});
 function attach(input,allowClear=false){
  if(!input?.parentElement)return;
  if(items.has(input)){items.get(input).sync();return}
  const type=input.getAttribute('type')||input.type;if(!['date','month','time'].includes(type))return;
  const time=type==='time',month=type==='month',parent=input.parentElement,root=el('div','dateRoll667'),wheels=el('div','dateRollWheels667'),nativeIcon=el('span','dateRollIcon667',time?'◷':'▦');
  const label=input.getAttribute('aria-label')||parent.firstChild?.textContent?.trim()||(time?T('Godzina','Time','Час'):T('Data','Date','Дата'));
  input.setAttribute('aria-label',label);parent.classList.add('dateRollLabel667');if(time)parent.classList.add('timeRollLabel667');input.classList.add('dateRollNative667');nativeIcon.setAttribute('aria-hidden','true');
  root.dataset.month=String(month);root.dataset.time=String(time);root.append(wheels);
  const columns={},names=monthNames(),titles=labels();let current,b,empty,lastVibrate=0,gesture=null,timer=0,mousePart='',mouseBase=null,mouseDelta=0,glide=null,manual=null;
  let controller;
  const usable=()=>input.isConnected&&!input.disabled&&!input.readOnly;
  const limits=(v,k)=>time?[0,timeMax(k)]:range(v,k,b,month);
  const move=(v,k,n)=>time?{...v,[k]:wrap(v[k]+n,timeMax(k))}:shift(v,k,n,b,month);
  const valueOf=v=>time?timeValue(v):toValue(v,month);
  function textFor(k,v){return k==='m'?names[v-1]:k==='y'?String(v):pad2(v)}
  function paint(k,offset=0){
   const c=columns[k],[lo,hi]=limits(current,k);
   for(let i=0;i<5;i++){const value=time?wrap(current[k]+i-2,hi):current[k]+i-2;c.rows[i].textContent=value<lo||value>hi?'':empty&&i===2?'—':textFor(k,value)}
   c.track.style.transform='translateY('+(-step+offset)+'px)';
   c.box.setAttribute('aria-valuemin',String(lo));c.box.setAttribute('aria-valuemax',String(hi));c.box.setAttribute('aria-valuenow',String(current[k]));c.box.setAttribute('aria-valuetext',empty?T('Nie wybrano','Not selected','Не вибрано'):textFor(k,current[k]));
   c.box.setAttribute('aria-disabled',String(input.disabled||input.readOnly))
  }
  function paintAll(){root.dataset.empty=String(empty);for(const k of Object.keys(columns))paint(k)}
  function resetMouse(){clearTimeout(timer);timer=0;mousePart='';mouseBase=null;mouseDelta=0;if(pending===controller)pending=null}
  function stopGlide(){if(glide?.frame)cancelAnimationFrame(glide.frame);glide=null}
  function closeManual(){if(!manual)return;const m=manual;manual=null;m.node.remove();m.box.classList.remove('dateRollEditing669')}
  function stopTransient(){stopGlide();closeManual();resetMouse();gesture=null}
  function sync(){
   stopTransient();b=time?null:bounds(input,month);const parsed=time?timeParse(input.value):parse(input.value,month);empty=!parsed;current=time?(parsed||timeNow()):constrain(parsed||now(),b,month);paintAll()
  }
  function commit(value){
   if(!usable()){sync();return}
   stopTransient();
   const before=input.value;input.value=value;
   if(before!==input.value){input.dispatchEvent(new Event('input',{bubbles:true}));if(input.isConnected)input.dispatchEvent(new Event('change',{bubbles:true}))}
   // onchange can cancel or switch to another driver day; never overwrite the new form.
   if(input.isConnected)sync()
  }
  function finish(){commit(valueOf(current))}
  function vibrate(){
   if(Date.now()-lastVibrate<60||reduced())return;
   lastVibrate=Date.now();try{navigator.vibrate?.(6)}catch{}
  }
  function chooseNative(){
   if(!usable())return;
   if(mousePart||glide||manual)controller.flush();if(!input.isConnected)return;
   try{if(typeof input.showPicker==='function'){input.showPicker();return}}catch{}
   // Browsers without showPicker retain an ordinary, visible native input on request.
   parent.classList.add('dateRollFallback667');input.focus()
  }
  function preview(k,base,n,offset=0,haptic=false){
   const old=current,wasEmpty=empty;empty=false;current=move(base,k,n);if(wasEmpty||valueOf(old)!==valueOf(current))paintAll();columns[k].track.style.transform='translateY('+(-step+offset)+'px)';if(haptic&&old[k]!==current[k])vibrate()
  }
  function position(k,base,distance,haptic=false){
   const n=Math.round(distance/step),next=move(base,k,n),offset=(time||next[k]===base[k]+n)?clamp(n*step-distance,-step/2,step/2):0;
   preview(k,base,n,offset,haptic)
  }
  function release(g,e){
   const distance=g.y-e.clientY,v=speed(g),k=g.k,base=g.base,[lo,hi]=limits(base,k),limit=p=>time?p:clamp(p,(lo-base[k])*step,(hi-base[k])*step);
   const noMotion=reduced(),from=limit(distance),duration=clamp(190+Math.abs(v)*125,190,650),extra=!noMotion&&Math.abs(v)>=.23?clamp(v*duration/3,-step*32,step*32):0;
   const dest=limit(Math.round((from+extra)/step)*step);
   if(noMotion||typeof requestAnimationFrame!=='function'||Math.abs(dest-from)<1){position(k,base,dest);if(Math.round(dest/step)||!g.wasEmpty)finish();else sync();return}
   position(k,base,from);const anim={k,frame:0,start:null,wasEmpty:g.wasEmpty};glide=anim;pending=controller;
   const tick=t=>{
    if(glide!==anim)return;
    if(!usable()||document.hidden){sync();return}
    if(anim.start===null)anim.start=t;
    const p=clamp((t-anim.start)/(extra?duration:130),0,1),ease=1-Math.pow(1-p,3);
    position(k,base,from+(dest-from)*ease,true);
    if(p===1){if(Math.round(dest/step)||!anim.wasEmpty)finish();else sync()}else anim.frame=requestAnimationFrame(tick)
   };
   anim.frame=requestAnimationFrame(tick)
  }
  const manualValue=m=>{
   const raw=m.node.value.trim(),n=Number(raw),[lo,hi]=limits(m.base,m.k);
   return /^\d+$/.test(raw)&&Number.isInteger(n)&&n>=lo&&n<=hi?n:null
  };
  function applyManual(strict=false){
   if(!manual)return true;
   const m=manual,n=manualValue(m);
   if(n===null){m.node.setAttribute('aria-invalid','true');if(strict)return false;sync();return false}
   preview(m.k,m.base,n-m.base[m.k]);finish();return true
  }
  function openManual(k){
   if(!usable())return;
   if(manual)applyManual();if(!input.isConnected)return;
   const box=columns[k].box,node=el('input','dateRollManual669'),[lo,hi]=limits(current,k);
   node.type='text';node.inputMode='numeric';node.maxLength=k==='y'?4:2;node.autocomplete='off';node.enterKeyHint='done';node.spellcheck=false;node.value=empty?'':k==='y'?String(current[k]):pad2(current[k]);
   node.setAttribute('aria-label',label+' · '+titles[k]+' ('+lo+'–'+hi+')');node.setAttribute('title',lo+'–'+hi);node.setAttribute('aria-invalid','false');
   manual={k,base:{...current},node,box};pending=controller;box.classList.add('dateRollEditing669');box.append(node);
   node.addEventListener('input',e=>{e.stopPropagation();if(manual?.node===node)node.setAttribute('aria-invalid',String(manualValue(manual)===null))});
   node.addEventListener('change',e=>e.stopPropagation());node.addEventListener('click',e=>e.stopPropagation());
   node.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'||e.key==='Escape'){e.preventDefault();if(e.key==='Escape')sync();else applyManual(true)}});
   node.addEventListener('blur',()=>{if(manual?.node===node)applyManual()});
   node.focus();node.select?.()
  }
  for(const k of time?['h','n']:month?['m','y']:['d','m','y']){
   const slot=el('div','dateRollSlot667'),heading=el('span','dateRollHeading667',titles[k]),box=el('div','dateRollColumn667'),track=el('div','dateRollTrack667'),rows=[];
   box.tabIndex=0;box.setAttribute('role','spinbutton');box.setAttribute('aria-label',label+' · '+titles[k]);track.setAttribute('aria-hidden','true');
   for(let i=0;i<5;i++){const r=el('span','dateRollRow667');r.dataset.offset=String(i-2);track.append(r);rows.push(r)}
   heading.setAttribute('aria-hidden','true');box.append(track);slot.append(heading,box);wheels.append(slot);columns[k]={box,track,rows};
   box.addEventListener('pointerdown',e=>{
    if(!usable()||e.button!==0||e.isPrimary===false||manual?.node===e.target)return;
    const stopped=glide?.k===k;
    if(mousePart||glide||manual){controller.flush();if(!input.isConnected)return}
    e.preventDefault();e.stopPropagation();gesture={k,id:e.pointerId,y:e.clientY,base:{...current},moved:false,wasEmpty:empty,stopped,samples:[]};remember(gesture,e);
    try{box.setPointerCapture(e.pointerId)}catch{}
   });
   box.addEventListener('pointermove',e=>{
    const g=gesture;if(!g||g.id!==e.pointerId||g.k!==k)return;
    const distance=g.y-e.clientY;remember(g,e);if(Math.abs(distance)>4)g.moved=true;if(!g.moved)return;position(k,g.base,distance,e.pointerType==='touch')
   });
   box.addEventListener('pointerup',e=>{
    const g=gesture;if(!g||g.id!==e.pointerId||g.k!==k)return;gesture=null;
    if(g.moved||Math.abs(g.y-e.clientY)>4){remember(g,e);release(g,e)}
    else if(!g.stopped){const rect=box.getBoundingClientRect(),n=clamp(Math.round((e.clientY-(rect.top+rect.height/2))/step),-1,1);if(n){preview(k,g.base,n);finish()}else openManual(k)}
   });
   const cancel=e=>{if(gesture?.id===e.pointerId)sync()};box.addEventListener('pointercancel',cancel);box.addEventListener('lostpointercapture',cancel);
   box.addEventListener('click',e=>{if(manual?.node===e.target)return;e.preventDefault();e.stopPropagation()});
   box.addEventListener('wheel',e=>{
    if(!usable()||!e.deltaY||e.ctrlKey||manual?.node===e.target)return;e.preventDefault();e.stopPropagation();
    if(pending&&pending!==controller){pending.flush();if(!input.isConnected)return}
    if(glide||manual){controller.flush();if(!input.isConnected)return}
    if(mousePart&&mousePart!==k){finish();if(!input.isConnected)return}
    if(!mousePart){mousePart=k;mouseBase={...current};mouseDelta=0}
    const pixels=e.deltaY*(e.deltaMode===1?step:e.deltaMode===2?step*3:1);
    mouseDelta+=clamp(pixels,-step*4,step*4);const n=Math.round(mouseDelta/step);
    preview(k,mouseBase,n);pending=controller;clearTimeout(timer);timer=setTimeout(()=>{if(input.isConnected&&mousePart){if(n||input.value)finish();else sync()}else resetMouse()},150)
   },{passive:false});
   box.addEventListener('keydown',e=>{
    if(!usable()||manual?.node===e.target)return;const key=e.key;if(!['ArrowUp','ArrowDown','PageUp','PageDown','Home','End','Enter',' '].includes(key))return;e.preventDefault();e.stopPropagation();
    if(mousePart||glide||manual){controller.flush();if(!input.isConnected)return}
    if(key==='Enter'||key===' '){if(e.altKey)chooseNative();else openManual(k);return}
    const [lo,hi]=limits(current,k),n=key==='ArrowUp'?-1:key==='ArrowDown'?1:key==='PageUp'?-5:key==='PageDown'?5:key==='Home'?lo-current[k]:hi-current[k];
    preview(k,current,n);finish()
   })
  }
  if(allowClear){const clear=el('button','dateRollClear667','×');clear.type='button';clear.setAttribute('aria-label',time?T('Wyczyść godzinę','Clear time','Очистити час'):T('Wyczyść datę','Clear date','Очистити дату'));clear.onclick=e=>{e.preventDefault();commit('')};root.append(clear)}
  root.append(nativeIcon);input.after(root);if(time){const hint=el('small','dateRollHint127',T('Dotknij liczby, aby wpisać','Tap a number to type','Торкніться числа, щоб ввести'));root.after(hint)}
  controller={root,sync,cancel:sync,flush:()=>{if(!input.isConnected){stopTransient();return}if(manual)applyManual();else if(mousePart||glide)finish();else resetMouse()}};items.set(input,controller);
  input.addEventListener('input',()=>queueMicrotask(()=>{if(input.isConnected)sync()}));
  input.addEventListener('change',()=>queueMicrotask(()=>{if(input.isConnected)sync()}));
  input.addEventListener('click',()=>{if(mousePart||glide||manual)controller.flush();if(input.type!==type)parent.classList.add('dateRollFallback667')});
  input.addEventListener('blur',()=>parent.classList.remove('dateRollFallback667'));
  sync()
 }
 // Other features can create time inputs after opening a dialog; reuse the same picker.
 if(typeof MutationObserver!=='undefined'&&typeof document.querySelectorAll==='function'){
  const mount=n=>{if(n?.nodeType!==1)return;if(n.matches?.('input[type="time"]')&&!items.has(n)&&n.parentElement?.tagName==='LABEL')attach(n);for(const i of n.querySelectorAll?.('input[type="time"]')||[])if(!items.has(i)&&i.parentElement?.tagName==='LABEL')attach(i)};
  const begin=()=>{for(const i of document.querySelectorAll('input[type="time"]'))mount(i);if(document.body)new MutationObserver(records=>{for(const record of records)for(const n of record.addedNodes)mount(n)}).observe(document.body,{childList:true,subtree:true})};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',begin,{once:true});else begin()
 }
 return {attach,refresh:input=>attach(input),parse,bounds,constrain,range,shift,toValue}
})();
