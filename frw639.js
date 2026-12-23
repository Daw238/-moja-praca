/* Fajranto Racing World — 0.6.39 Graphics Tech Demo.
 * Original procedural geometry, no third-party models, libraries, brands or APIs.
 * Loaded only from Arcade on demand; no loop until mount().
 */
(function(root,factory){
 const api=factory();
 if(typeof module==='object'&&module.exports)module.exports=api;
 else root.FRWorld639=api;
})(typeof window==='undefined'?globalThis:window,function(){
 'use strict';
 const TAU=Math.PI*2,clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),lerp=(a,b,t)=>a+(b-a)*t;
 const roads=[-88,0,88],extent=132,roadHalf=8.2,roadWidth=roadHalf*2;
 const carName='FRW Prototype 01';
 const presets={eco:{fps:30,scale:.66,max:840},balanced:{fps:60,scale:1.15,max:1280},ultra:{fps:60,scale:1.60,max:1600}};
 const add=(a,b)=>a.map((v,i)=>v+b[i]),sub=(a,b)=>a.map((v,i)=>v-b[i]),mul=(a,n)=>a.map(v=>v*n);
 function dot(a,b){return a[0]*b[0]+a[1]*b[1]+a[2]*b[2]}
 function cross(a,b){return [a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]]}
 function norm(a){return mul(a,1/(Math.hypot(...a)||1))}
 const identity=()=>[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1];
 function matMul(a,b){const r=new Array(16).fill(0);for(let c=0;c<4;c++)for(let row=0;row<4;row++)for(let k=0;k<4;k++)r[c*4+row]+=a[k*4+row]*b[c*4+k];return r}
 function translate(x,y,z){const m=identity();m[12]=x;m[13]=y;m[14]=z;return m}
 function rotateY(t){const c=Math.cos(t),s=Math.sin(t);return [c,0,-s,0,0,1,0,0,s,0,c,0,0,0,0,1]}
 function rotateX(t){const c=Math.cos(t),s=Math.sin(t);return [1,0,0,0,0,c,s,0,0,-s,c,0,0,0,0,1]}
 function perspective(fov,a,n,f){const s=1/Math.tan(fov/2),q=1/(n-f);return [s/a,0,0,0,0,s,0,0,0,0,(f+n)*q,-1,0,0,2*f*n*q,0]}
 function lookAt(eye,target){
  const z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);
  return [x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1]
 }
 // Shared collision layout, deterministic and independent of the renderer.
 function onRoad(x,z,margin=1.05){
  return Math.abs(x)<=extent-margin&&Math.abs(z)<=extent-margin&&
   (roads.some(v=>Math.abs(x-v)<=roadHalf-margin)||roads.some(v=>Math.abs(z-v)<=roadHalf-margin))
 }
 function freshCar(){return {x:2.2,z:-65,heading:0,speed:0,steer:0,wheel:0,nitro:1,distance:0,collisions:0}}
 function step(car,input,dt){
  dt=clamp(Number(dt)||0,0,.05);
  const throttle=input.up?1:0,brake=input.down?1:0,steer=(input.left?1:0)-(input.right?1:0);
  car.steer=lerp(car.steer,steer,1-Math.exp(-dt*9));
  const boost=!!(input.boost&&throttle&&car.nitro>.035&&car.speed>2);
  if(boost)car.nitro=Math.max(0,car.nitro-dt*.24);else car.nitro=Math.min(1,car.nitro+dt*.065);
  const max=boost?45:33.5;
  let acc=throttle?(8.9*(1-clamp(Math.max(0,car.speed)/max,0,1)*.86)+(boost?7.2:0)):0;
  if(brake)acc=car.speed>0.8?-22:-5.5;
  car.speed=clamp(car.speed+(acc-car.speed*(throttle?.085:.43))*dt,-7,max);
  if(!throttle&&!brake&&Math.abs(car.speed)<.10)car.speed=0;
  // Arcade bicycle-style handling, reverse turns correctly. Less sensitive at speed.
  const yaw=car.steer*Math.sign(car.speed)*Math.min(Math.abs(car.speed)*.26,1.55)/(1+Math.abs(car.speed)*.035);
  car.heading=(car.heading+yaw*dt+TAU)%TAU;
  const dx=Math.sin(car.heading)*car.speed*dt,dz=Math.cos(car.heading)*car.speed*dt;
  const nx=car.x+dx,nz=car.z+dz;
  if(onRoad(nx,nz)){
   car.x=nx;car.z=nz;car.distance+=Math.hypot(dx,dz);
  }else{
   // Slide along the curb, no tunnelling through blocks.
   let moved=false;
   if(onRoad(nx,car.z)){car.x=nx;moved=true}
   if(onRoad(car.x,nz)){car.z=nz;moved=true}
   if(Math.abs(car.speed)>3)car.collisions++;
   car.speed*=moved?.52:.16;
  }
  car.wheel=(car.wheel+car.speed/.38*dt)%TAU;
  return car
 }
 // mesh format: position, smooth normal, RGB, surface ID. All generated once per run.
 class Mesh{
  constructor(){this.a=[]}
  vertex(p,n,c,m){this.a.push(...p,...n,...c,m)}
  tri(a,b,c,col,m=0,na,nb,nc){const n=norm(cross(sub(b,a),sub(c,a)));this.vertex(a,na||n,col,m);this.vertex(b,nb||n,col,m);this.vertex(c,nc||n,col,m)}
  quad(a,b,c,d,col,m=0){this.tri(a,b,c,col,m);this.tri(a,c,d,col,m)}
  box(x,y,z,w,h,d,col,m=0){
   const X=x-w/2,Z=z-d/2,Y=y+h,a=[X,y,Z],b=[X+w,y,Z],c=[X+w,y,Z+d],e=[X,y,Z+d],A=[X,Y,Z],B=[X+w,Y,Z],C=[X+w,Y,Z+d],E=[X,Y,Z+d];
   this.quad(a,A,B,b,col,m);this.quad(b,B,C,c,col,m);this.quad(c,C,E,e,col,m);this.quad(e,E,A,a,col,m);this.quad(A,E,C,B,col,m);this.quad(a,b,c,e,col,m)
  }
  plane(x,y,z,w,d,col,m=0){this.quad([x-w/2,y,z-d/2],[x-w/2,y,z+d/2],[x+w/2,y,z+d/2],[x+w/2,y,z-d/2],col,m)}
  disk(x,y,z,rx,rz,col,m=0,segments=32){for(let i=0;i<segments;i++){const a=i*TAU/segments,b=(i+1)*TAU/segments;this.tri([x,y,z],[x+Math.cos(b)*rx,y,z+Math.sin(b)*rz],[x+Math.cos(a)*rx,y,z+Math.sin(a)*rz],col,m)}}
  param(fn,uN,vN,col,m=0,colorFn=null){
   const points=[],normals=[],du=1/uN/10,dv=1/vN/10;
   // v is periodic (rings); u spans the longitudinal profile.
   for(let i=0;i<=uN;i++){
    const u=i/uN;points[i]=[];normals[i]=[];
    for(let j=0;j<=vN;j++){
     const v=j/vN,p=fn(u,v);points[i][j]=p;
     let n=norm(cross(sub(fn(clamp(u+du,0,1),v),fn(clamp(u-du,0,1),v)),sub(fn(u,v+dv),fn(u,v-dv))));
     normals[i][j]=n;
    }
   }
   for(let i=0;i<uN;i++)for(let j=0;j<vN;j++){
    const a=points[i][j],b=points[i+1][j],c=points[i+1][j+1],d=points[i][j+1],na=normals[i][j],nb=normals[i+1][j],nc=normals[i+1][j+1],nd=normals[i][j+1],p=colorFn?colorFn((i+.5)/uN,(j+.5)/vN):[col,m];
    this.tri(a,b,c,p[0],p[1],na,nb,nc);this.tri(a,c,d,p[0],p[1],na,nc,nd)
   }
  }
  ellipsoid(x,y,z,rx,ry,rz,col,m=0,uN=10,vN=16){
   // Parameter direction chosen to keep normals outward (north -> south).
   const pts=(u,v)=>{const a=Math.PI*u,b=-TAU*v;return [x+rx*Math.sin(a)*Math.cos(b),y+ry*Math.cos(a),z+rz*Math.sin(a)*Math.sin(b)]};
   this.param(pts,uN,vN,col,m)
  }
  buffer(){return Float32Array.from(this.a)}
 }
 const color=(r,g,b)=>[r/255,g/255,b/255];
 function smoothProfile(rings,u){
  const f=u*(rings.length-1),i=Math.min(rings.length-2,Math.floor(f)),t=f-i;
  const a=rings[Math.max(0,i-1)],b=rings[i],c=rings[i+1],d=rings[Math.min(rings.length-1,i+2)];
  return b.map((v,k)=>{if(k===0)return lerp(v,c[k],t);return .5*((2*v)+(-a[k]+c[k])*t+(2*a[k]-5*v+4*c[k]-d[k])*t*t+(-a[k]+3*v-3*c[k]+d[k])*t*t*t)})
 }
 function loft(mesh,rings,col,material,steps=40,segments=48,colorFn=null){
  // Ring values [z, half-width, middle height, upper/lower radius]. Rounded superellipse.
  const signPow=(x,p)=>Math.sign(x)*Math.pow(Math.abs(x),p);
  mesh.param((u,v)=>{const [z,w,y,top,bottom]=smoothProfile(rings,u),a=-TAU*v,s=Math.sin(a);
   return [Math.max(.025,w)*signPow(Math.cos(a),.58),y+Math.max(.018,s>=0?top:bottom)*signPow(s,.64),z]
  },steps,segments,col,material,colorFn)
 }
 function carMesh(){
  const m=new Mesh(),paint=color(26,104,144),glass=color(19,31,43),black=color(22,25,32),alloy=color(145,161,174);
  loft(m,[[-2.08,.12,.62,.06,.05],[-2.04,.81,.65,.29,.19],[-1.88,.97,.69,.38,.31],[-1.38,1.00,.72,.37,.31],[-.65,.91,.68,.39,.29],[.18,.92,.66,.36,.28],[1.30,1.0,.62,.33,.28],[1.86,.94,.59,.22,.22],[2.08,.78,.57,.16,.17],[2.12,.08,.56,.035,.035]],paint,3,44,52);
  // Separate sculpted glasshouse, gold/metal reflections and body-colour roof.
  loft(m,[[-1.48,.06,1.01,.036,.03],[-1.28,.70,1.06,.22,.12],[-.75,.71,1.11,.55,.13],[-.26,.69,1.11,.62,.13],[.38,.68,1.10,.51,.12],[.86,.70,1.05,.22,.10],[1.10,.03,1.02,.03,.03]],glass,4,36,48,(u,v)=>{
   return u>.30&&u<.68&&v>.66&&v<.84?[paint,3]:[glass,4]
  });
  // Side skirts, diffuser, contrasting fascia, thin independent light signatures.
  for(const s of [-1,1]){
   m.box(s*.88,.36,0,.15,.13,2.7,black,0);
   m.box(s*.78,.64,-2.015,.26,.12,.13,black,0);
   m.box(s*.63,.83,-2.055,.46,.085,.045,color(255,32,55),5);
   m.box(s*.87,.74,-2.025,.075,.22,.045,color(255,40,67),5);
   m.box(s*.62,.66,-2.06,.20,.045,.04,color(255,133,44),5);
   m.box(s*.71,.72,1.985,.39,.075,.08,color(175,235,255),5);
   m.box(s*.89,.64,1.96,.07,.17,.07,color(117,204,245),5);
   m.ellipsoid(s*1.03,1.12,.54,.20,.10,.14,paint,3,7,14);
   m.box(s*.62,.35,-2.04,.20,.11,.14,alloy,3)
  }
  m.box(0,.35,-1.98,1.55,.16,.24,black,0);m.box(0,.54,-2.08,.40,.16,.045,black,0);
  // Fine diffuser ribs with a dark continuous lower panel.
  for(let i=-2;i<=2;i++)m.box(i*.19,.28,-1.96,.044,.16,.30,black,0);
  m.box(0,.57,-2.045,.64,.035,.045,color(102,136,157),3);
  m.box(0,.44,2.03,1.31,.11,.14,black,0);
  // Low sculpted rear deck spoiler (original design), not a copy of a real vehicle.
  m.ellipsoid(0,1.10,-1.73,.91,.075,.18,paint,3,8,28);
  return m.buffer()
 }
 function wheelMesh(){
  const m=new Mesh(),rubber=color(18,21,26),rim=color(175,185,196),inner=color(45,52,61);
  // Tire and face profile, axis X. Smooth ring, rounded shoulders.
  const rings=[[-.20,.04],[-.20,.25],[-.17,.347],[-.115,.386],[.115,.386],[.17,.347],[.20,.25],[.20,.04]];
  m.param((u,v)=>{const t=u*(rings.length-1),i=Math.min(rings.length-2,Math.floor(t)),p=t-i,x=lerp(rings[i][0],rings[i+1][0],p),r=lerp(rings[i][1],rings[i+1][1],p),a=-TAU*v;return [x,Math.cos(a)*r,Math.sin(a)*r]},28,40,rubber,0,(u)=>u<.14||u>.86?[inner,3]:[rubber,0]);
  for(const side of [-1,1]){
   const x=side*.205;
   for(let i=0;i<40;i++){const a=TAU*i/40,b=TAU*(i+1)/40;
    const point=(r,t)=>[x,Math.cos(t)*r,Math.sin(t)*r];
    m.quad(point(.245,a),point(.30,a),point(.30,b),point(.245,b),rim,3)
   }
   for(let i=0;i<10;i++){const a=TAU*i/10,point=(r,t)=>[x+side*.004,Math.cos(t)*r,Math.sin(t)*r];
    m.quad(point(.055,a-.17),point(.25,a-.045),point(.25,a+.075),point(.055,a+.24),rim,3)
   }
   m.ellipsoid(x,0,0,.025,.08,.08,inner,3,6,16)
  }
  return m.buffer()
 }
 function random(seed=639){return ()=>{seed=(Math.imul(seed,1664525)+1013904223)|0;return (seed>>>0)/4294967296}}
 function worldMesh(){
  const m=new Mesh(),rand=random(),asphalt=color(55,63,74),grass=color(56,76,71),pave=color(98,109,119),line=color(215,218,206),amber=color(230,172,78);
  m.plane(0,-.045,0,extent*2+16,extent*2+16,grass,0);
  for(const x of roads)m.plane(x,.002,0,roadWidth,extent*2,asphalt,1);
  for(const z of roads){let left=-extent;for(const x of roads){const right=x-roadHalf;m.plane((left+right)/2,.002,z,right-left,roadWidth,asphalt,1);left=x+roadHalf}m.plane((left+extent)/2,.002,z,extent-left,roadWidth,asphalt,1)}
  for(const r of roads){
   for(let n=-extent+2;n<extent-2;n+=8){
    if(roads.some(a=>Math.abs(n-a)<11))continue;
    m.plane(r,.016,n,.11,3.8,line,0);m.plane(n,.017,r,3.8,.11,line,0)
   }
   for(const s of [-1,1]){
    for(let n=-extent+2;n<extent-2;n+=4){
     if(roads.some(a=>Math.abs(n-a)<roadHalf+1))continue;
     m.plane(r+s*(roadHalf-.65),.017,n,.10,3.98,amber,0);
     m.plane(n,.018,r+s*(roadHalf-.65),3.98,.10,amber,0)
    }
   }
  }
  // Crossings across the road at each junction, with visible pedestrian islands.
  for(const x of roads)for(const z of roads)for(const s of [-1,1])for(let n=-5.6;n<=5.7;n+=1.35){
   m.plane(x+n,.021,z+s*6.8,.70,2.1,line,0);
   m.plane(x+s*6.8,.022,z+n,2.1,.70,line,0)
  }
  const spans=[-extent,...roads,extent];let block=0;
  for(let ix=0;ix<4;ix++)for(let iz=0;iz<4;iz++){
   const L=spans[ix]+(ix?roadHalf+.25:0),R=spans[ix+1]-(ix<3?roadHalf+.25:0),A=spans[iz]+(iz?roadHalf+.25:0),B=spans[iz+1]-(iz<3?roadHalf+.25:0),w=R-L,d=B-A,x=(L+R)/2,z=(A+B)/2;
   m.box(x,0,z,w,.16,d,pave,8);m.plane(x,.172,z,w-4,d-4,grass,0);
   // Distinct blocks, plaza corners, glass towers, storefronts and roof ledges.
   const nx=w>50?2:1,nz=d>50?2:1;
   for(let a=0;a<nx;a++)for(let b=0;b<nz;b++){
    const bx=L+(a+.5)*w/nx,bz=A+(b+.5)*d/nz,bw=Math.min(w/nx-8,17+rand()*12),bd=Math.min(d/nz-8,17+rand()*11);
    if((block+a+b)%6===1){
     m.plane(bx,.182,bz,bw,bd,color(69,84,86),0);
     for(const s of [-1,1]){m.box(bx+s*4,.18,bz,1.2,.5,4,color(128,101,83),0)}
     continue
    }
    const h=8+rand()*(ix>0&&ix<3&&iz>0&&iz<3?34:20),variant=(block+a*2+b)%5;
    const c=variant===0?color(114,104,108):variant===1?color(78,116,132):variant===2?color(117,108,94):variant===3?color(84,94,124):color(99,109,123);
    const mat=variant===1||variant===3?7:2;
    m.box(bx,.17,bz,bw,h,bd,c,mat);
    if(variant===1||variant===3){for(let floor=3;floor<h;floor+=6){m.box(bx,floor,bz,bw+.24,.16,bd+.24,color(88,116,133),0)}}
    if(variant===0||variant===2){m.box(bx,.17,bz,bw+.9,.55,bd+.9,color(135,123,115),0);m.box(bx,2.6,bz,bw+.45,.20,bd+.45,color(128,115,112),0)}
    if(variant===4&&h>18)m.box(bx,h+.55,bz,bw*.75,3.2,bd*.75,color(90,103,127),7);
    m.box(bx,h+.17,bz,bw+.5,.50,bd+.5,color(68,77,91),0);
    m.box(bx,.17,bz,bw+.20,1.25,bd+.20,color(47,59,76),0);
    // Warm recessed storefront glazing and lintels.
    for(const side of [-1,1]){
     m.box(bx,.38,bz+side*(bd/2+.13),bw*.65,.62,.047,color(96,121,140),4);
     m.box(bx+side*(bw/2+.13),.38,bz,.047,.62,bd*.65,color(96,121,140),4);
     m.box(bx,1.35,bz+side*(bd/2+.17),bw*.72,.16,.28,color(128,105,95),0);
    }
    if(h>15)m.box(bx,h+.67,bz,bw*.55,2.1,bd*.55,color(70,80,95),2);
    if((block+a+b)%3===0){
     const glow=(block%2)?color(48,180,228):color(245,113,88);
     m.box(bx,1.4,bz-bd/2-.14,bw*.72,.16,.18,glow,5);
     m.box(bx-bw/2-.14,1.4,bz,.18,.16,bd*.72,glow,5)
    }
   }
   // Trees and street lamps, spaced at accessible corners.
   for(const sx of [-1,1])for(const sz of [-1,1]){
    const tx=x+sx*(w/2-3.1),tz=z+sz*(d/2-3.1);
    m.box(tx,.16,tz,.26,2.6,.26,color(90,75,64),0);
    if((block+sx+sz)%3===0){
     // Coastal palm with radial tapered fronds.
     m.box(tx,.16,tz,.19,4.0,.19,color(113,91,67));
     for(let q=0;q<7;q++){const a=q*TAU/7+rand()*.1,dx=Math.cos(a),dz=Math.sin(a),tip=[tx+dx*2.35,3.8,tz+dz*2.35],mid=[tx+dx*1.04,4.43,tz+dz*1.04],base=[tx,4.15,tz],side=[-dz*.36,0,dx*.36],leaf=color(59+q*3,120+q*2,88);m.tri(base,add(mid,side),tip,leaf,0);m.tri(base,tip,sub(mid,side),leaf,0);m.tri(add(mid,side),sub(mid,side),tip,leaf,0)}
    }else{
     const green=color(56+rand()*22,107+rand()*30,86);
     m.ellipsoid(tx,3.3,tz,1.32,1.65,1.32,green,0,9,14);
     m.ellipsoid(tx-.66,2.9,tz+.28,.97,1.11,.86,color(48,102,79),0,7,10);
     m.ellipsoid(tx+.57,3.0,tz-.28,1.07,1.12,.93,color(67,124,91),0,7,10)
    }
    const lx=x+sx*(w/2-1.1),lz=z+sz*(d/2-1.1);
    m.box(lx,.16,lz,.12,4.6,.12,color(52,61,73));
    m.box(lx,.16+4.45,lz,.56,.14,.27,color(82,91,105));m.box(lx,4.55,lz,.47,.045,.21,color(255,219,165),5)
   }
   block++
  }
  // distant skyline silhouettes and surrounding low hills.
  for(let i=0;i<42;i++){
   const a=i/42*TAU,rad=177+rand()*28;
   m.box(Math.cos(a)*rad,-.05,Math.sin(a)*rad,9+rand()*16,11+rand()*32,10+rand()*12,color(67+rand()*19,81+rand()*20,100+rand()*24),2);
  }
  for(const r of roads)for(const side of [-1,1]){
   // Visible road-end barrier, instead of an invisible edge.
   const p=side*(extent-.48);
   m.box(r,0,p,roadWidth,.65,.85,color(108,115,126));
   m.box(p,0,r,.85,.65,roadWidth,color(108,115,126));
   for(let j=-6;j<=6;j+=3){m.box(r+j,.66,p,.30,.15,.80,color(255,123,40),5);m.box(p,.66,r+j,.80,.15,.30,color(255,123,40),5)}
  }
  return m.buffer()
 }
 const VS=`attribute vec3 aPos;
attribute vec3 aNorm;
attribute vec3 aColor;
attribute float aMat;
uniform mat4 uModel,uVP;
varying vec3 vWorld,vLocal,vN,vColor;
varying float vMat;
void main(){
 vec4 p=uModel*vec4(aPos,1.);
 vWorld=p.xyz;vLocal=aPos;vN=mat3(uModel)*aNorm;vColor=aColor;vMat=aMat;
 gl_Position=uVP*p;
}`;
 const FS=`#ifdef GL_FRAGMENT_PRECISION_HIGH
precision highp float;
#else
precision mediump float;
#endif
varying vec3 vWorld,vLocal,vN,vColor;
varying float vMat;
uniform vec3 uEye;
float hash(vec2 p){p=fract(p*vec2(.1031,.11369));p+=dot(p,p+19.19);return fract(p.x*p.y);}
void main(){
 vec3 n=normalize(vN),view=normalize(uEye-vWorld);
 vec3 sun=normalize(vec3(-.72,.53,.42));
 float nl=max(0.,dot(n,sun));
 vec3 base=vColor;
 vec3 sky=vec3(.39,.55,.73),warm=vec3(1.,.72,.50);
 vec3 light=vec3(.48,.53,.66)+.85*nl*warm;
 if(vMat>.5&&vMat<1.5){
  float grain=hash(floor(vWorld.xz*15.));
  base*=.89+.18*grain;
  float sheen=pow(max(0.,dot(reflect(-sun,n),view)),12.);
  base+=sheen*vec3(.06,.046,.032);
 }
 if(((vMat>1.5&&vMat<2.5)||(vMat>6.5&&vMat<7.5))&&abs(n.y)<.6){
  float axis=abs(n.x)>.6?vWorld.z:vWorld.x;
  vec2 pane=vec2(axis*.63,vWorld.y*.43);vec2 f=fract(pane);
  float mask=step(.16,f.x)*step(f.x,.82)*step(.18,f.y)*step(f.y,.79);
  float lit=step(.72,hash(floor(pane)+vec2(floor(vWorld.x*.08),floor(vWorld.z*.08))));
  vec3 glass=vec3(.115,.20,.31)+vec3(.62,.42,.18)*lit;
  if(vMat>6.5){
   vec3 ref=reflect(-view,n);
   glass=mix(vec3(.10,.19,.30),vec3(.36,.55,.72),clamp(ref.y*.85+.36,0.,1.))+vec3(.35,.25,.13)*lit;
  }
  base=mix(base,glass,mask*.94);
 }
 if(vMat>7.5&&abs(n.y)>.6){vec2 tile=fract(vWorld.xz*.50);float grout=min(min(tile.x,tile.y),min(1.-tile.x,1.-tile.y));base*=mix(.68,1.05,smoothstep(.02,.07,grout));}
 vec3 rgb=base*light;
 if(vMat>2.5&&vMat<4.5){
  vec3 ref=reflect(-view,n);
  float fres=pow(1.-max(0.,dot(n,view)),3.);
  vec3 env=mix(vec3(.09,.12,.17),sky,clamp(ref.y*.75+.42,0.,1.));
  float strip=pow(max(0.,1.-abs(ref.y-.32)*4.),8.)*.38;
  float glint=pow(max(0.,dot(ref,sun)),44.);
  rgb=base*(.55+nl*.76)+env*(vMat<3.5?.24:.57)+env*fres*.40+vec3(.7,.82,.96)*strip+warm*glint*.65;
 }
 if(vMat>4.5&&vMat<5.5)rgb=base*1.15;
 if(vMat>5.5&&vMat<6.5){gl_FragColor=vec4(.025,.037,.052,.28);return;}
 float dist=length(uEye-vWorld);
 float fog=1.-exp(-dist*dist*.000033);
 vec3 haze=vec3(.42,.49,.59);
 rgb=mix(rgb,haze,min(.94,fog));
 gl_FragColor=vec4(pow(clamp(rgb,0.,1.),vec3(.84)),1.);
}`;
 const SKYVS=`attribute vec2 aPos;varying vec2 vUV;void main(){vUV=aPos*.5+.5;gl_Position=vec4(aPos,0.,1.);}`;
 const SKYFS=`precision mediump float;varying vec2 vUV;void main(){
 float h=smoothstep(.26,1.,vUV.y);
 vec3 col=mix(vec3(.72,.49,.40),vec3(.10,.20,.42),h);
 col=mix(col,vec3(.50,.57,.70),exp(-pow((vUV.y-.35)*6.,2.))*.58);
 float glow=exp(-length((vUV-vec2(.13,.41))*vec2(3.2,4.5))*4.);
 float band=sin(vUV.y*45.+sin(vUV.x*5.)*2.)*sin(vUV.x*12.+vUV.y*4.);col+=vec3(.23,.095,.055)*max(0.,band)*exp(-pow((vUV.y-.55)*4.,2.))*.32;col+=vec3(.34,.19,.075)*glow;gl_FragColor=vec4(col,1.);
}`;
 function compile(gl,type,src){
  const s=gl.createShader(type);if(!s)throw Error('shader');gl.shaderSource(s,src);gl.compileShader(s);
  if(!gl.getShaderParameter(s,gl.COMPILE_STATUS)){const log=gl.getShaderInfoLog(s);gl.deleteShader(s);throw Error(log||'shader')}
  return s
 }
 function program(gl,vs,fs){
  let a,b,p;try{a=compile(gl,gl.VERTEX_SHADER,vs);b=compile(gl,gl.FRAGMENT_SHADER,fs);p=gl.createProgram();if(!p)throw Error('program');gl.attachShader(p,a);gl.attachShader(p,b);gl.linkProgram(p);if(!gl.getProgramParameter(p,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(p)||'link');return p}
  catch(e){if(p)gl.deleteProgram(p);throw e}finally{if(a)gl.deleteShader(a);if(b)gl.deleteShader(b)}
 }
 function renderer(canvas){
  const gl=canvas.getContext('webgl',{alpha:false,antialias:false,depth:true,preserveDrawingBuffer:false,powerPreference:'high-performance'})||canvas.getContext('experimental-webgl',{alpha:false,antialias:false,depth:true});
  if(!gl)throw Error('WEBGL_UNAVAILABLE');
  const buffers=[],progs=[];
  function buffer(data){const b=gl.createBuffer();if(!b)throw Error('buffer');buffers.push(b);gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);return {b,count:data.length/10}}
  function cleanup(){for(const b of buffers)gl.deleteBuffer(b);for(const p of progs)gl.deleteProgram(p);buffers.length=progs.length=0}
  let p,sky,mesh,car,wheel,shadow,skyBuf;
  try{
   p=program(gl,VS,FS);progs.push(p);sky=program(gl,SKYVS,SKYFS);progs.push(sky);
   mesh=buffer(worldMesh());car=buffer(carMesh());wheel=buffer(wheelMesh());
   const m=new Mesh();m.disk(0,.035,0,1.26,2.26,[0,0,0],6,36);shadow=buffer(m.buffer());
   skyBuf=buffer(new Float32Array([-1,-1,3,-1,-1,3]));
  }catch(e){cleanup();throw e}
  const a=['aPos','aNorm','aColor','aMat'].map(k=>gl.getAttribLocation(p,k)),uM=gl.getUniformLocation(p,'uModel'),uVP=gl.getUniformLocation(p,'uVP'),uEye=gl.getUniformLocation(p,'uEye'),aSky=gl.getAttribLocation(sky,'aPos');
  gl.enable(gl.DEPTH_TEST);gl.disable(gl.CULL_FACE);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
  function draw(model,b){
   gl.bindBuffer(gl.ARRAY_BUFFER,b.b);
   for(let i=0;i<4;i++){gl.enableVertexAttribArray(a[i]);gl.vertexAttribPointer(a[i],i===3?1:3,gl.FLOAT,false,40,i*12)}
   gl.uniformMatrix4fv(uM,false,model);gl.drawArrays(gl.TRIANGLES,0,b.count)
  }
  let eye=null,target=null;
  function render(state,dt){
   const aspect=canvas.width/Math.max(1,canvas.height),speed=Math.abs(state.speed),sx=Math.sin(state.heading),sz=Math.cos(state.heading);
   const distance=6.4+speed*.042,desired=[state.x-sx*distance,2.85+speed*.015,state.z-sz*distance],focus=[state.x+sx*5.1,.88,state.z+sz*5.1];
   const k=1-Math.exp(-dt*7);eye=eye?eye.map((v,i)=>lerp(v,desired[i],k)):desired;target=target?target.map((v,i)=>lerp(v,focus[i],k)):focus;
   // Prevent chase camera travelling through city blocks on sharp turns.
   if(!onRoad(eye[0],eye[2],.1)){eye[0]=desired[0];eye[2]=desired[2];if(!onRoad(eye[0],eye[2],.1)){eye[0]=lerp(eye[0],state.x,.58);eye[2]=lerp(eye[2],state.z,.58)}}
   const vp=matMul(perspective((58+Math.min(7,speed*.18))*Math.PI/180,aspect,.18,300),lookAt(eye,target));
   gl.viewport(0,0,canvas.width,canvas.height);gl.clearColor(.17,.22,.32,1);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);
   gl.disable(gl.DEPTH_TEST);gl.useProgram(sky);gl.bindBuffer(gl.ARRAY_BUFFER,skyBuf.b);gl.enableVertexAttribArray(aSky);gl.vertexAttribPointer(aSky,2,gl.FLOAT,false,0,0);gl.drawArrays(gl.TRIANGLES,0,3);gl.disableVertexAttribArray(aSky);
   gl.enable(gl.DEPTH_TEST);gl.useProgram(p);gl.uniformMatrix4fv(uVP,false,vp);gl.uniform3fv(uEye,eye);
   draw(identity(),mesh);
   const model=matMul(translate(state.x,0,state.z),rotateY(state.heading));
   gl.enable(gl.BLEND);gl.depthMask(false);draw(model,shadow);gl.depthMask(true);gl.disable(gl.BLEND);
   draw(model,car);
   for(const z of [-1.34,1.34])for(const s of [-1,1]){
    const w=matMul(matMul(matMul(model,translate(s*.89,.39,z)),rotateY(z>0?state.steer*.34:0)),rotateX(state.wheel));
    draw(w,wheel)
   }
  }
  return {render,resetCamera(){eye=target=null},dispose(){cleanup();try{gl.getExtension('WEBGL_lose_context')?.loseContext()}catch{}},triangles:(mesh.count+car.count+wheel.count*4+shadow.count)/3}
 }
 // Quality has explicit budget: cap pixel count and adjust only after sustained pressure.
 function resolution(w,h,dpr,preset='balanced',adaptive=1){
  const p=presets[preset]||presets.balanced,scale=Math.min(p.scale,Math.max(1,dpr||1))*clamp(adaptive,.5,1),factor=Math.min(scale,p.max/Math.max(w,h,1));
  return {width:Math.max(2,Math.round(w*factor)),height:Math.max(2,Math.round(h*factor))}
 }
 function mount({canvas,stage,onStats=()=>{},onError=()=>{},onPause=()=>{},isActive=()=>true,preset='balanced'}){
  const env=canvas.ownerDocument.defaultView,doc=canvas.ownerDocument,render=renderer(canvas);
  let state=freshCar(),input={},raf=0,disposed=false,paused=false,hidden=doc.hidden,blocked=false,last=0,nextRender=0,frameCount=0,firstWindow=0,lastStats=0,measuredFPS=0,adaptive=1,slow=0,fast=0;
  let quality=presets[preset]?preset:'balanced',mapKeys={ArrowUp:'up',KeyW:'up',ArrowDown:'down',KeyS:'down',ArrowLeft:'left',KeyA:'left',ArrowRight:'right',KeyD:'right',Space:'boost',ShiftLeft:'boost',ShiftRight:'boost'};
  const keyInputs=new Set(),pointers=new Map();
  function rebuild(){input={};for(const k of keyInputs)input[mapKeys[k]]=true;for(const k of pointers.values())input[k]=true}
  function release(){keyInputs.clear();pointers.clear();rebuild();for(const b of stage.querySelectorAll('[data-frw-key]'))b.removeAttribute('data-held')}
  function resize(){const w=canvas.clientWidth,h=canvas.clientHeight;if(!w||!h)return;const s=resolution(w,h,env.devicePixelRatio,quality,adaptive);if(canvas.width!==s.width||canvas.height!==s.height){canvas.width=s.width;canvas.height=s.height}}
  function stopFrame(){if(raf)env.cancelAnimationFrame(raf);raf=0;last=nextRender=firstWindow=frameCount=0}
  function canRun(){return !disposed&&!paused&&!hidden&&!blocked&&isActive()&&stage.isConnected}
  function schedule(){if(!raf&&canRun())raf=env.requestAnimationFrame(tick)}
  function tick(t){
   raf=0;if(!canRun()){release();stopFrame();if(!disposed&&!paused){paused=true;onPause(true)}return}
   const frameMs=1000/presets[quality].fps;
   if(nextRender&&t+1<nextRender){schedule();return}
   // Deadline pacing works on 60/90/120/144 Hz displays without rounding to a lower divisor.
   nextRender=nextRender?Math.max(nextRender+frameMs,t+1):t+frameMs;
   const dt=last?Math.min(.10,(t-last)/1000):1/60;last=t;
   // bounded substeps keep physics stable, even at Eco FPS.
   let remaining=dt;while(remaining>.00001){const s=Math.min(remaining,1/60);step(state,input,s);remaining-=s}
   try{resize();render.render(state,dt)}catch(e){blocked=true;release();stopFrame();onError(e);return}
   if(!firstWindow)firstWindow=t;
   frameCount++;
   if(t-firstWindow>=1000){
    const fps=Math.round(frameCount*1000/(t-firstWindow));
    measuredFPS=fps;
    const target=presets[quality].fps;
    if(fps<target*.82){slow++;fast=0}else if(fps>=target*.96){fast++;slow=0}else{slow=fast=0}
    if(quality!=='eco'&&slow>=2){adaptive=Math.max(.5,adaptive-.12);slow=0}
    if(quality!=='eco'&&fast>=6){adaptive=Math.min(1,adaptive+.08);fast=0}
    firstWindow=t;frameCount=0
   }
   if(t-lastStats>=120){lastStats=t;onStats({...state,fps:measuredFPS,quality,width:canvas.width,height:canvas.height,triangles:render.triangles})}
   schedule()
  }
  function toggle(value){paused=!!value;release();stopFrame();onPause(paused);if(!paused)schedule()}
  function onKey(e){const name=mapKeys[e.code];if(!name||!canRun()||/^(SELECT|INPUT|TEXTAREA)$/.test(e.target?.tagName||'')||(e.code==='Space'&&e.target?.tagName==='BUTTON'))return;e.preventDefault();keyInputs.add(e.code);rebuild()}
  function offKey(e){if(keyInputs.delete(e.code)){e.preventDefault();rebuild()}}
  function press(e){const b=e.target.closest('[data-frw-key]');if(!b||!canRun())return;e.preventDefault();pointers.set(e.pointerId,b.dataset.frwKey);b.setAttribute('data-held','true');try{b.setPointerCapture(e.pointerId)}catch{}rebuild()}
  function unpress(e){const key=pointers.get(e.pointerId);if(!key)return;pointers.delete(e.pointerId);if(![...pointers.values()].includes(key))stage.querySelector('[data-frw-key="'+key+'"]')?.removeAttribute('data-held');rebuild()}
  function visibility(){hidden=doc.hidden;release();stopFrame();if(!hidden){paused=true;onPause(true)}}
  function blur(){if(!disposed)toggle(true)}
  function lost(e){e.preventDefault();blocked=true;release();stopFrame();onError(Error('WEBGL_CONTEXT_LOST'))}
  const listeners=[[env,'keydown',onKey],[env,'keyup',offKey],[env,'blur',blur],[env,'pagehide',blur],[doc,'visibilitychange',visibility],[stage,'pointerdown',press],[stage,'pointerup',unpress],[stage,'pointercancel',unpress],[stage,'lostpointercapture',unpress],[canvas,'webglcontextlost',lost]];
  for(const [el,k,f] of listeners)el.addEventListener(k,f);
  const observer=typeof env.MutationObserver==='function'?new env.MutationObserver(()=>{if(!isActive()||!stage.isConnected){release();stopFrame();if(!disposed&&!paused){paused=true;onPause(true)}}}):null;
  // Native dialog removal/closure cannot leave a live game loop.
  const dlg=stage.closest('dialog');if(observer&&dlg)observer.observe(dlg,{attributes:true,attributeFilter:['open'],childList:true,subtree:false});
  resize();onStats({...state,fps:0,quality,width:canvas.width,height:canvas.height,triangles:render.triangles});schedule();
  return {pause:toggle,setQuality(q){if(!presets[q])return;quality=q;adaptive=1;slow=fast=0;nextRender=0;resize()},reset(){release();state=freshCar();render.resetCamera();onStats({...state,fps:0,quality,width:canvas.width,height:canvas.height,triangles:render.triangles});if(!paused)schedule()},dispose(){if(disposed)return;disposed=true;release();stopFrame();observer?.disconnect();for(const [el,k,f] of listeners)el.removeEventListener(k,f);render.dispose();canvas.width=canvas.height=2},getState(){return {...state}},get running(){return !!raf}}
 }
 return {mount,step,freshCar,onRoad,resolution,worldMesh,carMesh,wheelMesh,Mesh,carName,presets,math:{identity,matMul,translate,rotateY,rotateX,perspective,lookAt},shaders:{VS,FS,SKYVS,SKYFS}}
});
