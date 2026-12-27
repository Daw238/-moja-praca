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
// Calendar-driven seasonal openings. No additional setting or remote dependency.
function easter147(year){
 const a=year%19,b=Math.floor(year/100),c=year%100,d=Math.floor(b/4),e=b%4,f=Math.floor((b+8)/25),g=Math.floor((b-f+1)/3),h=(19*a+b-d-g+15)%30,i=Math.floor(c/4),k=c%4,l=(32+2*e+2*i-h-k)%7,m=Math.floor((a+11*h+22*l)/451),v=h+l-7*m+114;
 return new Date(year,Math.floor(v/31)-1,v%31+1)
}
function season147(date){
 const m=date.getMonth()+1,d=date.getDate();
 if(m===12&&d>=31||m===1&&d<=3)return 'newyear';
 if(m===12&&d>=20&&d<=30)return 'christmas';
 if(m===10&&d>=28||m===11&&d===1)return 'halloween';
 const easter=easter147(date.getFullYear()),offset=Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(easter.getFullYear(),easter.getMonth(),easter.getDate()))/86400000);
 return offset>=-2&&offset<=1?'easter':null
}
function mode147(value,date){return value==='off'?'off':season147(date)||(value==='auto'?phase(date.getHours()):value)}
function star147(x,y,r,fill){const pts=[];for(let i=0;i<10;i++){let a=-pi/2+i*pi/5,q=i%2?r*.42:r;pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}path(pts,fill)}
function pine147(x,y,z,fill,snow){path([[x-z*.09,y-12],[x+z*.09,y-12],[x+z*.09,y+8],[x-z*.09,y+8]],'#473b37');for(let j=2;j>=0;j--){const a=y-z*(.32+j*.29),r=z*(.34-j*.075);path([[x,a-z*.43],[x-r,a+z*.1],[x+r,a+z*.1]],fill);if(snow)path([[x,a-z*.43],[x-r*.76,a],[x-r*.25,a-z*.035],[x,a+z*.02],[x+r*.5,a-z*.015],[x+r*.76,a]],snow)}}
function seasonalDraw147(mode,t){
 const w=canvas.width,h=canvas.height,scale=Math.min(w/390,h/680),co=mode==='christmas',ny=mode==='newyear',ea=mode==='easter';
 const palette=co?['#091b32','#20535d','#9ccac8','#122a38']:ny?['#070b26','#202246','#745182','#101122']:ea?['#366677','#f3bfd0','#ffedb9','#304e46']:['#17102d','#573053','#d57c48','#21162c'];
 c.setTransform(1,0,0,1,0,0);c.fillStyle=palette[3];c.fillRect(0,0,w,h);c.setTransform(scale,0,0,scale,(w-390*scale)/2,h/2-395*scale);
 const left=(390-w/scale)/2,top=395-h/(2*scale);
 c.fillStyle=grad(5,500,palette[0],palette[1],palette[2]);c.fillRect(left-1,top-1,w/scale+2,500-top);
 const rise=out(t/.62),reveal=out((t-.18)/.78);
 for(let i=0;i<36;i++){const x=(i*117.3)%390,y=(i*37.7)%318;fade(.23+.35*Math.sin(i*1.7+t*1.6)**2,()=>disk(x,y,.5+i%3*.38,ea?'#fff5d5':'#fff0c9'))}
 if(co){
  glow(195,171,140,'#d7f0ec80');disk(195,171,49,'#def7ee');disk(208,159,44,'#1c4552');
  path([[left,377],[25,315],[97,377],[186,287],[288,374],[390-left,327],[390-left,510],[left,510]],'#446e75');
  path([[left,425],[70,372],[155,401],[250,350],[390-left,405],[390-left,510],[left,510]],'#c0e0df');
  for(const [x,y,z] of [[10,418,110],[65,413,165],[325,420,150],[385,416,107]])pine147(x,y,z,'#1c4950','#a4cccb');
  const y=434+22*(1-rise);pine147(195,y,213,'#174239','#91c7be');glow(195,y-213*.98,49,'#ffe19b77');star147(195,y-213*.98,13,'#fff0a9');
  for(let i=0;i<19;i++){const row=Math.floor(i/5),x=195+Math.sin(i*2.7)*(18+row*13),yy=y-158+row*38+(i%5)*4;fade(.65+.35*Math.sin(t*2+i)**2,()=>disk(x,yy,3+i%2, i%3===0?'#ff9b98':'#ffd78b'))}
  for(let i=0;i<42;i++){const x=(i*79.77+Math.sin(t+i)*11)%390,y=(i*48.4+t*(12+i%11))%475;fade(.4+i%4*.14,()=>disk(x<0?x+390:x,y,.85+i%3*.55,'#fffefa'))}
 }else if(ny){
  const y=241+28*(1-rise);glow(195,y,175,'#c7a6ff55');disk(195,y,91,'#bba06c');disk(195,y,86,'#131d3b');c.save();c.translate(195,y);c.strokeStyle='#e7d2a4';c.lineWidth=1.5;for(let i=0;i<12;i++){const a=i*pi/6;c.beginPath();c.moveTo(Math.cos(a)*72,Math.sin(a)*72);c.lineTo(Math.cos(a)*79,Math.sin(a)*79);c.stroke()}c.restore();arms(195,y,77,t,'#f4db9a');
  for(const [x,yy,delay,color] of [[74,130,0,'#ffdb8d'],[326,105,.18,'#b1e6ff'],[65,307,.36,'#e4adfc'],[323,302,.55,'#ffd3ab']]){const u=cl((t-delay)/1.13),r=out(u)*59;fade(Math.sin(pi*u)*.85,()=>{for(let i=0;i<18;i++){const a=i*pi/9;c.strokeStyle=color;c.lineWidth=1.7;c.beginPath();c.moveTo(x+Math.cos(a)*r*.55,yy+Math.sin(a)*r*.55);c.lineTo(x+Math.cos(a)*r,yy+Math.sin(a)*r);c.stroke();disk(x+Math.cos(a)*r,yy+Math.sin(a)*r,1.3,color)}})}
  path([[left,443],[33,417],[33,369],[56,369],[56,397],[84,397],[84,351],[110,351],[110,422],[260,422],[260,374],[287,374],[287,406],[327,406],[327,346],[349,346],[349,419],[390-left,439],[390-left,515],[left,515]],'#181932');
  for(let i=0;i<22;i++)disk((i*73)%390,386+i%4*10,.9,'#f4d493');
 }else if(ea){
  glow(195,199,160,'#fff2b0aa');disk(195,199,56,'#fff4d1');path([[left,390],[66,297],[149,385],[254,285],[390-left,379],[390-left,515],[left,515]],'#819e91');path([[left,440],[77,386],[182,418],[303,363],[390-left,422],[390-left,515],[left,515]],'#c3d6af');
  for(let i=0;i<9;i++){const x=28+i*43,y=425+Math.sin(i*2)*22;c.strokeStyle='#77966d';c.lineWidth=1.7;c.beginPath();c.moveTo(x,y+21);c.lineTo(x,y);c.stroke();for(let j=0;j<5;j++)disk(x+Math.cos(j*2*pi/5)*5,y+Math.sin(j*2*pi/5)*5,3.8,i%2?'#f8e6e2':'#ffe6a9');disk(x,y,2.4,'#ce9e5e')}
  for(let i=0;i<3;i++){const x=155+i*40,y=388+12*(1-rise)+i%2*8;c.save();c.translate(x,y);c.rotate((i-1)*.19);c.beginPath();c.ellipse(0,0,16,24,0,0,2*pi);c.clip();c.fillStyle=['#d98d97','#ffe0a0','#9cbeb3'][i];c.fillRect(-18,-26,36,53);for(let j=-15;j<=15;j+=10){c.strokeStyle='#fff0df';c.lineWidth=2;c.beginPath();c.moveTo(-20,j);c.lineTo(20,j+5);c.stroke()}c.restore()}
  for(let i=0;i<15;i++)fade(.6,()=>disk((i*97+t*9)%390,(i*49+t*14)%330,2.3,'#ffe5ee'));
 }else{
  glow(195,192,156,'#eeae6880');disk(195,192,63,'#eec18c');disk(213,176,59,'#482b4c');
  for(let i=0;i<8;i++){const x=(i*91+t*8)%390,y=71+i*19;path([[x-12,y],[x-4,y-4],[x,y+3],[x+4,y-4],[x+12,y],[x,y+6]],'#24172d')}
  path([[left,410],[67,318],[160,398],[244,325],[390-left,404],[390-left,516],[left,516]],'#342343');
  for(const [x,z] of [[45,30],[195,57],[345,31]]){const y=407+17*(1-rise);glow(x,y,z*1.7,'#e99a4b60');for(let j=-2;j<=2;j++)disk(x+j*z*.19,y,z*(.48-Math.abs(j)*.04),'#b96631');path([[x-4,y-z*.54],[x+4,y-z*.54],[x+9,y-z*.73],[x-2,y-z*.75]],'#645c3f');path([[x-z*.27,y-4],[x-z*.1,y-14],[x-z*.04,y-3]],'#ffdd94');path([[x+z*.04,y-3],[x+z*.1,y-14],[x+z*.27,y-4]],'#ffdd94');path([[x-z*.24,y+9],[x,y+16],[x+z*.24,y+9],[x,y+24]],'#ffdd94')}
 }
 fade(reveal,()=>{txt('Fajranto',512+14*(1-reveal),57,ea?'#fff7e2':'#fff4df',-2,'700','Georgia');const copy=co?['Wesołych Świąt','Happy holidays','Веселих свят']:ny?['Szczęśliwego Nowego Roku','Happy New Year','Щасливого Нового року']:ea?['Wesołych Świąt','Happy Easter','Веселих свят']:['Jesienna noc','Autumn night','Осіння ніч'];let lang='pl';try{lang=(localStorage.getItem('fajranto:lang:'+new URL('.',location.href).pathname)||document.documentElement.lang||'pl').slice(0,2)}catch{}txt(copy[lang==='en'?1:lang==='uk'?2:0],550,18,'#f7e4c4',.4,'600','system-ui')})
}
function play(value,preview=false){
 if(playing||!c||value==='off'||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve();
 const mode=preview&&value!=='auto'?value:mode147(value,new Date()),seasonal=['christmas','newyear','easter','halloween'].includes(mode);
 let economy=false;try{const p=localStorage.getItem('moja-praca-21:'+new URL('.',location.href).pathname+':performance69');economy=!preview&&(localStorage.getItem('moja-praca-21:'+new URL('.',location.href).pathname+':eco41')==='1'||p==='economy'||(!p||p==='auto')&&(navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)))}catch{}
 const speed=economy?1.9:1.15;let lastFrame=-Infinity;const interval=economy?33:22;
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
 if(now-lastFrame>=interval){lastFrame=now;seasonal?seasonalDraw147(mode,t):draw(mode,t);dlg.style.opacity=1-e((t-1.54)/.46)}
 raf=requestAnimationFrame(tick)
 }catch{finish()}
 }
 try{
 playing=true;timer=setTimeout(finish,2200);dlg.style.opacity='1';dlg.showModal();
 const scale=Math.min(devicePixelRatio||1,economy?1:1.6,1600/Math.max(1,dlg.clientHeight),Math.sqrt(1500000/Math.max(1,dlg.clientWidth*dlg.clientHeight)));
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
return {ready,mount,commit,season147,mode147}
})();
