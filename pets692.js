'use strict';
// Fajranto Pets 3D Lab — original glTF model, bounded native WebGL2 preview.
// No game state, storage, network beyond the bundled same-origin model or external libraries.
window.Pets692=(()=>{
 const model='pets693-luna.glb',I=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 function mul(a,b){const r=new Float32Array(16);for(let c=0;c<4;c++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[c*4+row]+=a[k*4+row]*b[c*4+k];return r}
 function trs(n){if(n.matrix)return n.matrix;const [x,y,z,w]=n.rotation||[0,0,0,1],[sx,sy,sz]=n.scale||[1,1,1],[tx,ty,tz]=n.translation||[0,0,0];
  return [(1-2*(y*y+z*z))*sx,2*(x*y+z*w)*sx,2*(x*z-y*w)*sx,0,2*(x*y-z*w)*sy,(1-2*(x*x+z*z))*sy,2*(y*z+x*w)*sy,0,2*(x*z+y*w)*sz,2*(y*z-x*w)*sz,(1-2*(x*x+y*y))*sz,0,tx,ty,tz,1]}
 const rot=(axis,a)=>trs({rotation:axis==='x'?[Math.sin(a/2),0,0,Math.cos(a/2)]:axis==='y'?[0,Math.sin(a/2),0,Math.cos(a/2)]:[0,0,Math.sin(a/2),Math.cos(a/2)]});
 const normalize=v=>{const d=Math.hypot(...v)||1;return v.map(x=>x/d)},cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
 function view(eye,target){const z=normalize(eye.map((x,i)=>x-target[i])),x=normalize(cross([0,1,0],z)),y=cross(z,x);return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]}
 function projection(aspect){const f=1/Math.tan(36*Math.PI/360),n=.1,fm=25;return [f/aspect,0,0,0,0,f,0,0,0,0,(fm+n)/(n-fm),-1,0,0,2*fm*n/(n-fm),0]}
 function parse(buffer){
  if(buffer.byteLength<28||buffer.byteLength>4000000)throw Error('GLB size');
  const d=new DataView(buffer);if(d.getUint32(0,true)!==0x46546c67||d.getUint32(4,true)!==2||d.getUint32(8,true)!==buffer.byteLength)throw Error('GLB header');
  const len=d.getUint32(12,true),offset=20+len;if(offset+8>buffer.byteLength||d.getUint32(16,true)!==0x4e4f534a||d.getUint32(offset+4,true)!==0x004e4942)throw Error('GLB chunks');
  const size=d.getUint32(offset,true);if(offset+8+size!==buffer.byteLength)throw Error('GLB length');
  const j=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,len)));
  if(j.asset?.version!=='2.0'||j.buffers?.length!==1||j.buffers[0].uri||j.buffers[0].byteLength>size||j.nodes?.length>80||j.meshes?.length>50)throw Error('GLB unsupported');
  const bin=new Uint8Array(buffer,offset+8,size);
  for(const v of j.bufferViews)if(v.buffer!==0||v.byteLength<1||(v.byteOffset||0)+v.byteLength>bin.length)throw Error('Buffer view');
  const seen=new Set(),active=new Set();function visit(i){if(!j.nodes[i]||active.has(i)||seen.has(i))throw Error('Node graph');active.add(i);seen.add(i);for(const c of j.nodes[i].children||[])visit(c);active.delete(i)}
  for(const i of j.scenes[j.scene||0].nodes)visit(i);
  for(const m of j.meshes)for(const p of m.primitives){
   const attrs=[p.attributes.POSITION,p.attributes.NORMAL,p.indices];if(p.mode!==undefined&&p.mode!==4||attrs.some(i=>!j.accessors[i]))throw Error('Primitive');
   for(const [k,i] of attrs.entries()){const a=j.accessors[i],v=j.bufferViews[a.bufferView],unit={5123:2,5125:4,5126:4,5121:1}[a.componentType],width=k===2?1:3;if(!v||!unit||a.sparse||a.count<1||a.count>200000||a.type!==(k===2?'SCALAR':'VEC3')||k<2&&a.componentType!==5126||k===2&&![5121,5123,5125].includes(a.componentType)||(a.byteOffset||0)+(a.count-1)*(v.byteStride||unit*width)+unit*width>v.byteLength)throw Error('Accessor')}
   if(p.attributes.COLOR_0!==undefined){const a=j.accessors[p.attributes.COLOR_0],v=a&&j.bufferViews[a.bufferView],unit={5121:1,5123:2,5126:4}[a?.componentType],width=a?.type==='VEC4'?4:a?.type==='VEC3'?3:0;if(!v||!unit||!width||a.sparse||a.count!==j.accessors[p.attributes.POSITION].count||a.componentType!==5126&&!a.normalized||(a.byteOffset||0)+(a.count-1)*(v.byteStride||unit*width)+unit*width>v.byteLength)throw Error('Color accessor')}
  }
  return {j,bin}
 }
 const vertex=`#version 300 es
 layout(location=0) in vec3 position;layout(location=1) in vec3 normal;layout(location=2) in vec3 tint;
 uniform mat4 world;uniform mat4 vp;out vec3 n;out vec3 p;out vec3 localP;out vec3 vertexTint;
 void main(){vec4 q=world*vec4(position,1.);p=q.xyz;localP=position;vertexTint=tint;n=normalize(transpose(inverse(mat3(world)))*normal);gl_Position=vp*q;}`;
 const fragment=`#version 300 es
 precision highp float;in vec3 n;in vec3 p;in vec3 localP;in vec3 vertexTint;uniform vec3 color;uniform vec3 camera;uniform vec3 style;out vec4 outColor;
 void main(){
 vec3 N=normalize(n),V=normalize(camera-p),L=normalize(vec3(-.6,.9,1.));vec3 W=normalize(vec3(-.9,.45,-.5)),C=normalize(vec3(.85,.5,-.4));
 float a=max(dot(N,L),0.),b=max(dot(N,C),0.),warm=max(dot(N,W),0.);
 float rim=pow(1.-clamp(dot(N,V),0.,1.),2.3);vec3 base=color*vertexTint;
 // Fine directional coat grain, derivative-filtered when distant; actual geometric hairs carry their own color.
 float q=localP.x*166.+sin(localP.z*23.+localP.y*19.)*2.7+sin(localP.y*42.)*1.6;
 float grain=sin(q)*.6+sin(q*1.73+localP.z*38.)*.4;
 float detail=1.-smoothstep(.9,4.5,fwidth(q));
 if(style.x<.5&&style.x>-.5)base*=1.+grain*detail*.125;
 float rough=style.y;float spec=pow(max(dot(N,normalize(L+V)),0.),mix(85.,12.,rough));
 vec3 lit=base*(vec3(.47,.37,.53)+a*vec3(.83,.69,.79)+b*vec3(.30,.20,.48)+warm*vec3(.60,.33,.13));
 if(style.x<1.5&&style.x>-.5){
   lit+=rim*(warm*vec3(.37,.145,.045)+b*vec3(.12,.06,.24))*.75;
   lit+=spec*vec3(.025,.013,.043)*(.35+detail*.32);
 }else if(style.x>1.5&&style.x<2.5){
   lit=mix(base,lit,.38)+spec*vec3(.12,.085,.19);
 }else{
   lit+=spec*vec3(.17)*max(.12,1.-rough);
 }
 outColor=vec4(pow(clamp(lit,0.,1.),vec3(1./2.2)),1.);
 }`;
 function renderer(canvas,data){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:false,preserveDrawingBuffer:false,powerPreference:'low-power'});if(!gl)throw Error('WebGL2');
  const {j,bin}=data,assets=[],vaos=[],shaders=[];let prog=null,disposed=false;
  const destroy=()=>{if(disposed)return;disposed=true;for(const v of vaos)gl.deleteVertexArray(v);for(const v of assets)gl.deleteBuffer(v);if(prog)gl.deleteProgram(prog);for(const s of shaders)gl.deleteShader(s)};
  try{
   function shader(type,src){const s=gl.createShader(type);if(!s)throw Error('Shader allocation');shaders.push(s);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error('Shader');return s}
   prog=gl.createProgram();gl.attachShader(prog,shader(gl.VERTEX_SHADER,vertex));gl.attachShader(prog,shader(gl.FRAGMENT_SHADER,fragment));gl.linkProgram(prog);if(!gl.getProgramParameter(prog,gl.LINK_STATUS))throw Error('Link');
   gl.useProgram(prog);const pos=gl.getAttribLocation(prog,'position'),nor=gl.getAttribLocation(prog,'normal'),tint=gl.getAttribLocation(prog,'tint'),uniform=Object.fromEntries(['world','vp','color','camera','style'].map(x=>[x,gl.getUniformLocation(prog,x)]));
   const buffers=new Map();function bufferAt(index,target){const k=index+':'+target;if(!buffers.has(k)){const v=j.bufferViews[index],b=gl.createBuffer();if(!b)throw Error('Buffer allocation');assets.push(b);gl.bindBuffer(target,b);gl.bufferData(target,bin.subarray(v.byteOffset||0,(v.byteOffset||0)+v.byteLength),gl.STATIC_DRAW);buffers.set(k,b)}const b=buffers.get(k);gl.bindBuffer(target,b)}
   const meshes=j.meshes.map(m=>m.primitives.map(p=>{const vao=gl.createVertexArray();if(!vao)throw Error('VAO');vaos.push(vao);gl.bindVertexArray(vao);
    for(const [idx,loc] of [[p.attributes.POSITION,pos],[p.attributes.NORMAL,nor]]){const a=j.accessors[idx],v=j.bufferViews[a.bufferView];bufferAt(a.bufferView,gl.ARRAY_BUFFER);gl.enableVertexAttribArray(loc);gl.vertexAttribPointer(loc,3,a.componentType,false,v.byteStride||0,a.byteOffset||0)}
    const ci=p.attributes.COLOR_0;if(ci!==undefined){const a=j.accessors[ci],v=j.bufferViews[a.bufferView];bufferAt(a.bufferView,gl.ARRAY_BUFFER);gl.enableVertexAttribArray(tint);gl.vertexAttribPointer(tint,a.type==='VEC4'?4:3,a.componentType,!!a.normalized,v.byteStride||0,a.byteOffset||0)}else{gl.disableVertexAttribArray(tint);gl.vertexAttrib3f(tint,1,1,1)}
    const a=j.accessors[p.indices],m=j.materials?.[p.material],mat=m?.pbrMetallicRoughness||{},name=m?.name||'';
    const style=[name.startsWith('Fur velvet')?0:name.startsWith('Fur fine')?1:name.startsWith('Iris luminous')?2:3,mat.roughnessFactor??.65,mat.metallicFactor??0];
    bufferAt(a.bufferView,gl.ELEMENT_ARRAY_BUFFER);return {vao,count:a.count,type:a.componentType,offset:a.byteOffset||0,color:(mat.baseColorFactor||[1,1,1]).slice(0,3),style}
   }));gl.bindVertexArray(null);gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
   function draw(yaw,pitch,distance,t,motion){
    if(disposed||gl.isContextLost())return;
    const rect=canvas.getBoundingClientRect(),dpr=Math.min(window.devicePixelRatio||1,motion?1.25:1.5,(motion?820:960)/Math.max(rect.width,rect.height,1));
    const w=Math.max(1,Math.round(rect.width*dpr)),h=Math.max(1,Math.round(rect.height*dpr));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
    gl.viewport(0,0,w,h);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);gl.useProgram(prog);
    const target=[0,1.22,0],eye=[Math.sin(yaw)*Math.cos(pitch)*distance,target[1]+Math.sin(pitch)*distance,Math.cos(yaw)*Math.cos(pitch)*distance];gl.uniform3fv(uniform.camera,eye);
    const aspect=w/h;const fovScale=aspect<.83?.83/aspect:1;const cam=projection(aspect);cam[0]/=fovScale;cam[5]/=fovScale;gl.uniformMatrix4fv(uniform.vp,false,mul(cam,view(eye,target)));
    function node(i,parent){const n=j.nodes[i];let local=trs(n);
     if(motion){let anim=null;const wave=Math.sin(t*1.6);
      if(n.name==='Head')anim=rot('z',wave*.065);
      else if(n.name==='Tail')anim=rot('y',Math.sin(t*2.15)*.15);
      else if(n.name==='Ear.L')anim=rot('z',Math.sin(t*2.6)*.04);
      else if(n.name==='Ear.R')anim=rot('z',Math.sin(t*2.6+.7)*.04);
      else if(n.name==='Paw.L')anim=rot('x',Math.max(0,Math.sin(t*1.7))*.045);
      if(anim)local=mul(local,anim)
     }
     const world=mul(parent,local);
     if(n.mesh!==undefined){gl.uniformMatrix4fv(uniform.world,false,world);for(const p of meshes[n.mesh]){gl.bindVertexArray(p.vao);gl.uniform3fv(uniform.color,p.color);gl.uniform3fv(uniform.style,p.style);gl.drawElements(gl.TRIANGLES,p.count,p.type,p.offset)}}
     for(const c of n.children||[])node(c,world)
    }
    for(const i of j.scenes[j.scene||0].nodes)node(i,I());gl.bindVertexArray(null)
   }
   return {draw,destroy}
  }catch(e){destroy();throw e}
 }
 function open(dlg,wrap,T,E){
  const panel=E('div','petsLabStage692'),canvas=E('canvas','petsLabCanvas692'),status=E('p','petsLabStatus692',T('Wczytywanie modelu…|Loading model…|Завантаження моделі…'));
  const buttons=E('div','petsLabControls692');let yaw=0.10,pitch=.08,distance=5.25,anim=false,frame=0,last=0,start=0,render=null,closed=false,drag=null,observer=null,modeObserver=null;
  const controller=new AbortController(),mq=window.matchMedia('(prefers-reduced-motion: reduce)'),land=window.matchMedia('(orientation:landscape) and (hover:none) and (pointer:coarse)');
  function button(label,fn){const b=E('button','b60 petsButton675',T(label));b.type='button';b.onclick=fn;buttons.append(b);return b}
  canvas.setAttribute('aria-label',T('Model Luny 3D|Luna 3D model|3D-модель Луни'));canvas.setAttribute('role','img');status.setAttribute('role','status');
  panel.append(canvas,status);wrap.append(panel,E('p','petsLabHint692',T('Przeciągnij palcem, aby obejrzeć Lunę z każdej strony. To model testowy, niezależny od zapisu i opieki.|Drag to view Luna from every angle. This test model is independent of saves and care.|Перетягніть, щоб оглянути Луну з усіх боків. Тестова модель не змінює збереження чи догляд.')),buttons);
  const rotateLeft=button('◀ Obróć|◀ Rotate|◀ Повернути',()=>{yaw-=Math.PI/6;paint()});
  const rotateRight=button('Obróć ▶|Rotate ▶|Повернути ▶',()=>{yaw+=Math.PI/6;paint()});
  const zoomIn=button('Przybliż +|Zoom +|Наблизити +',()=>{distance=Math.max(3.9,distance-.4);paint()});
  const zoomOut=button('Oddal −|Zoom −|Віддалити −',()=>{distance=Math.min(6.8,distance+.4);paint()});
  const reset=button('Reset widoku|Reset view|Скинути вид',()=>{yaw=.10;pitch=.08;distance=5.25;paint()});
  const toggle=button('Test ruchu|Motion test|Тест руху',()=>{if(!render||blocked())return;anim=!anim;start=performance.now();toggle.setAttribute('aria-pressed',String(anim));if(anim)queue();else{stopFrame();paint()}});
  const controls=[rotateLeft,rotateRight,zoomIn,zoomOut,reset,toggle];controls.forEach(b=>b.disabled=true);toggle.setAttribute('aria-pressed','false');
  function blocked(){return mq.matches||document.documentElement.hasAttribute('data-safe60')||['0','eco'].includes(document.body.dataset.power41)}
  function visible(){return !closed&&dlg.open&&dlg.isConnected&&!document.hidden&&!land.matches&&(!window.Modal616?.top||window.Modal616.top()===dlg)}
  function paint(now=performance.now()){if(visible()&&render)try{render.draw(yaw,pitch,distance,(now-start)/1000,anim&&!blocked())}catch{fallback()}}
  function stopFrame(){if(frame)cancelAnimationFrame(frame);frame=0}
  function queue(){if(!frame&&anim&&!blocked()&&visible())frame=requestAnimationFrame(tick)}
  function tick(now){frame=0;if(!anim||blocked()||!visible())return;if(now-last>=33){last=now;paint(now)}queue()}
  function sync(){toggle.disabled=!render||blocked();if(blocked()){anim=false;toggle.setAttribute('aria-pressed','false');stopFrame()}if(!visible())stopFrame();else{paint();queue()}}
  function fallback(){stopFrame();anim=false;render?.destroy();render=null;canvas.hidden=true;status.hidden=false;controls.forEach(b=>b.disabled=true);toggle.setAttribute('aria-pressed','false');status.textContent=T('Podgląd 3D niedostępny. Wróć do zwykłego pokoju — zapis pupila jest bez zmian.|3D preview unavailable. Return to the regular room — your pet save is unchanged.|3D-перегляд недоступний. Поверніться до звичайної кімнати — збереження не змінено.')}
  function close(){if(closed)return;closed=true;controller.abort();stopFrame();observer?.disconnect();modeObserver?.disconnect();document.removeEventListener('visibilitychange',sync);mq.removeEventListener?.('change',sync);land.removeEventListener?.('change',sync);window.removeEventListener('resize',sync);render?.destroy();render=null}
  dlg.addEventListener('close',close,{once:true});document.addEventListener('visibilitychange',sync);window.addEventListener('resize',sync);mq.addEventListener?.('change',sync);land.addEventListener?.('change',sync);
  if(window.ResizeObserver){observer=new ResizeObserver(sync);observer.observe(panel)}
  if(window.MutationObserver){modeObserver=new MutationObserver(()=>{if(!dlg.isConnected){close();return}sync()});modeObserver.observe(document.body,{attributes:true,attributeFilter:['data-power41'],childList:true,subtree:false});modeObserver.observe(document.documentElement,{attributes:true,attributeFilter:['data-safe60']});modeObserver.observe(dlg,{attributes:true,attributeFilter:['open']})}
  canvas.addEventListener('pointerdown',e=>{if(!render||drag)return;drag={id:e.pointerId,x:e.clientX,y:e.clientY};canvas.setPointerCapture?.(e.pointerId)});
  canvas.addEventListener('pointermove',e=>{if(drag?.id!==e.pointerId)return;yaw+=(e.clientX-drag.x)*.012;pitch=Math.max(-.35,Math.min(.7,pitch+(e.clientY-drag.y)*.007));drag.x=e.clientX;drag.y=e.clientY;paint()});
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,e=>{if(drag?.id===e.pointerId)drag=null});
  canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();fallback()});
  if(document.documentElement.hasAttribute('data-safe60')){fallback();return}
  fetch(model,{signal:controller.signal}).then(r=>{if(!r.ok||r.redirected)throw Error('Model');return r.arrayBuffer()}).then(b=>{if(closed||!dlg.open)return;render=renderer(canvas,parse(b));status.hidden=true;controls.forEach(b=>b.disabled=false);sync()}).catch(()=>{if(!closed)fallback()})
 }
 return {open,parse,trs,mul,view,projection,renderer}
})();
