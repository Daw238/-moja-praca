'use strict';
window.Intro13=(()=>{
 const key='fajranto:intro13:'+new URL('.',location.href).pathname;
 const modes=['auto','sunrise','day','sunset','night','off'];
 const dlg=document.getElementById('intro13'),canvas=dlg.querySelector('canvas'),c=canvas.getContext('2d');
 let day=false,select,playing=false;
 function read(){try{const v=localStorage.getItem(key);if(modes.includes(v))return v}catch{}return 'auto'}
 function phase(h){return h<5||h>=21?'night':h<9?'sunrise':h<17?'day':'sunset'}
let pi=Math.PI,cl=x=>Math.min(1,Math.max(0,x)),e=x=>cl(x)**2*(3-2*cl(x)),out=x=>1-(1-cl(x))**3
function grad(y,z,...colors){let g=c.createLinearGradient(0,y,0,z);colors.forEach((v,i)=>g.addColorStop(i/(colors.length-1),v));return g}
function disk(x,y,r,f){c.fillStyle=f;c.beginPath();c.arc(x,y,r,0,2*pi);c.fill()}
function glow(x,y,r,v){let g=c.createRadialGradient(x,y,0,x,y,r);g.addColorStop(0,v);g.addColorStop(1,v.slice(0,7)+'00');disk(x,y,r,g)}
function fade(a,fn){c.save();c.globalAlpha*=cl(a);fn();c.restore()}
function path(pts,f){c.fillStyle=f;c.beginPath();pts.forEach(([x,y])=>c.lineTo(x,y));c.closePath();c.fill()}
function txt(s,y,size,color,space=0,style='650',font='Georgia'){c.font=style+' '+size+'px "'+font+'"';c.textAlign='center';c.letterSpacing=space+'px';c.fillStyle=color;c.fillText(s,195,y)}
function arms(x,y,r,t,ink){
 c.save();c.translate(x,y);c.lineCap='round';c.lineWidth=r*.077;c.strokeStyle=ink
 for(let i=0;i<2;i++){let a=(i?-.64:-2.53)-((i?4.8:1.75)*(1-out((t-.18)/1.07))),l=r*(i?.78:.62);c.beginPath();c.moveTo(0,0);c.lineTo(l*Math.cos(a),l*Math.sin(a));c.stroke()}
 disk(0,0,r*.099,ink);c.restore()
}
function mountains(t,night,sak){
 const p=day?['#719cb2','#476583','#334361','#17203f']:night?['#332660','#24204d','#171738','#0f0d26']:sak?['#ac557b','#813a61','#522444','#2c112c']:['#8d245f','#531049','#360733','#1e0727']
 for(let i=0;i<4;i++){let dy=(1-out((t-.03*i)/1.3))*(33+i*25)
 let pts=[[[0,420],[94,333],[125,350],[192,289],[282,365],[328,333],[390,383]],[[0,385],[84,330],[258,415],[390,362]],[[0,425],[272,342],[390,391]],[[0,392],[106,355],[330,455],[390,437]]][i]
 path([...pts.map(([x,y])=>[x,y+dy]),[390,850],[0,850]],grad(315+dy,470+dy,p[i],p[3]))}
}

function draw(mode,t){
 const night=mode==='night',evening=mode==='sunset';day=mode==='day';
 const w=canvas.width,h=canvas.height,scale=Math.min(w/390,h/680);
 c.setTransform(1,0,0,1,0,0);
 const colors=night?['#0b0925','#282667','#854d98']:day?['#2264af','#64c6ed','#ffefcc']:evening?['#1b0c41','#91255a','#ff8057']:['#370936','#8a1853','#ff754b'];
 const dark=night?'#0f0d26':day?'#17203f':'#1e0727';
 c.fillStyle=dark;c.fillRect(0,0,w,h);
 c.setTransform(scale,0,0,scale,(w-390*scale)/2,h/2-395*scale);
 let left=(390-w/scale)/2,top=395-h/(2*scale);
 c.fillStyle=grad(5,390,...colors);c.fillRect(left-1,top-1,w/scale+2,462-top);
 if(day){
 for(let i=0;i<5;i++)fade(.64,()=>{let x=(i*127+15+t*(i%2?10:-7)),y=78+i%3*36;c.translate(x,y);c.beginPath();c.moveTo(-14,12);c.bezierCurveTo(-31,11,-31,-10,-11,-10);c.bezierCurveTo(-4,-38,27,-32,29,-12);c.bezierCurveTo(45,-18,55,10,37,12);c.fillStyle='#fff9ea';c.fill()})
 }else{
 for(let i=0;i<85;i++)fade((.52+.42*Math.sin(i*18+t*3))*(night?1:.45),()=>disk((i*1297.7)%390,(i*i*17.73)%302,.28+(i%7)*.105,'#ffefe1'))
 }
 let y=evening?177+91*e(t/1.53):day?248-44*out(t/1.3):413-163*out((t-.04)/1.23);
 glow(195,y,228,night?'#979eff99':'#ffb979ab');
 c.save();c.beginPath();c.arc(195,y,99,0,2*pi);c.clip();c.fillStyle=grad(y-99,y+92,...(night?['#fffae5','#aebafc']:day?['#fffbd9','#ffd24b']:['#ffce40','#ff8a28','#ec2074']));c.fillRect(90,y-100,210,210);
 if(!day&&!night)for(let i=0;i<3;i++){c.fillStyle='#ff257965';c.fillRect(90,y-5+i*25,210,14)}
 if(night)for(let i=0;i<11;i++)disk(140+(i*49)%110,y-64+i*12,3+i%5,'#5052a31b');
 c.restore();arms(195,y,99,t,night||day?'#29214b':'#450e39');
 mountains(t,night,false);
 if(left<0){for(let i=0;i<2;i++){c.save();if(i){c.translate(390,0);c.scale(-1,1)}c.beginPath();c.rect(left-1,0,1-left,500);c.clip();path([[left-1,303],[1,392],[1,470],[left-1,470]],grad(315,470,night?'#332660':day?'#719cb2':'#8d245f',dark));c.restore()}}
 if(night)fade(Math.sin(pi*cl((t-.48)/.88)),()=>{let x=380-315*cl((t-.48)/.88),y=44+(380-x)*.39;c.translate(x,y);c.rotate(-.37);let g=c.createLinearGradient(0,0,90,0);g.addColorStop(0,'#ffffff');g.addColorStop(1,'#ffffff00');path([[0,-1],[90,0],[0,1]],g);disk(0,0,1.3,'white')});
 const a=out((t-.6)/.62);fade(a,()=>txt('Fajranto',508+20*(1-a),62,'#fff6eb',-2,'700','Georgia'))
}
function play(value,preview=false){
 if(playing||!c||value==='off'||document.hidden||(!preview&&matchMedia('(prefers-reduced-motion: reduce)').matches))return Promise.resolve();
 const mode=value==='auto'?phase(new Date().getHours()):value;
 let economy=false;try{const p=localStorage.getItem('moja-praca-21:'+new URL('.',location.href).pathname+':performance69');economy=!preview&&(p==='economy'||(!p||p==='auto')&&(navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)))}catch{}
 const speed=economy?1.7:1;
 return new Promise(resolve=>{
 let timer,raf,ended=false;
 function finish(){
 if(ended)return;ended=true;playing=false;clearTimeout(timer);cancelAnimationFrame(raf);
 document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',finish);
 dlg.onclick=dlg.oncancel=null;if(dlg.open)dlg.close();resolve()
 }
 function hide(){if(document.hidden)finish()}
 const start=performance.now();
 function tick(now){
 try{
 const t=Math.max(0,(now-start)/1000)*speed;
 if(t>=2||!dlg.open)return finish();
 draw(mode,t);dlg.style.opacity=1-e((t-1.54)/.46);
 raf=requestAnimationFrame(tick)
 }catch{finish()}
 }
 try{
 playing=true;timer=setTimeout(finish,2200);dlg.style.opacity='1';dlg.showModal();
 const scale=Math.min(devicePixelRatio||1,economy?1:2,1600/Math.max(1,dlg.clientHeight));
 canvas.width=Math.round(dlg.clientWidth*scale);canvas.height=Math.round(dlg.clientHeight*scale);
 window.addEventListener('pagehide',finish);document.addEventListener('visibilitychange',hide);
 dlg.onclick=dlg.oncancel=finish;tick(start)
 }catch{finish()}
 })
}
function mount(){
 if(select)return;
 const box=document.createElement('div'),lab=document.createElement('label'),btn=document.createElement('button');
 box.id='introOptions13';lab.textContent=loc312('Animacja startowa na tym urządzeniu','Startup animation on this device','Анімація запуску на цьому пристрої');
 select=document.createElement('select');select.id='introMode13';
 const labels=loc312('Automatyczna|Wschód słońca|Dzień|Zachód słońca|Noc|Wyłączona','Automatic|Sunrise|Day|Sunset|Night|Off','Автоматично|Схід сонця|День|Захід сонця|Ніч|Вимкнено').split('|');
 modes.forEach((v,i)=>select.add(new Option(labels[i],v)));
 btn.type='button';btn.id='preview13';btn.textContent=loc312('Podgląd startu','Preview startup','Переглянути запуск');
 btn.onclick=()=>play(select.value,true);
 function refresh(){btn.disabled=select.value==='off'}
 select.onchange=refresh;
 lab.append(select);box.append(lab,btn);$('effects').prepend(box);
 $('studioBtn').addEventListener('click',()=>{select.value=read();refresh()});
 $('reset32').addEventListener('click',()=>{select.value='auto';refresh()});
}
function commit(){try{if(select)localStorage.setItem(key,select.value)}catch{warning(loc312('Nie zapisano animacji startowej.','Startup animation was not saved.','Анімацію запуску не збережено.'))}}
try{if(localStorage.getItem('mp26-lock:moja-praca-21:'+new URL('.',location.href).pathname))document.body.dataset.wait13='1'}catch{}
const params=new URLSearchParams(location.search);
const ready=params.has('code')||params.has('error')||location.hash.includes('error=')?Promise.resolve():play(read());
return {ready,mount,commit}
})();
