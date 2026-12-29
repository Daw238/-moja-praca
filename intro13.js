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
 const easter=easter147(date.getFullYear()),offset=Math.round((Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(easter.getFullYear(),easter.getMonth(),easter.getDate()))/86400000);
 // Easter has priority over other dates. Fixed one-day holidays take priority over Fat Thursday.
 if(offset>=-2&&offset<=1)return 'easter';
 if(m===10&&d>=28)return 'halloween';
 if(m===11&&d<=2)return 'remembrance';
 if(m===1&&d>=21&&d<=22)return 'grandparents';
 if(m===5&&d>=2&&d<=3)return 'mayflag';
 if(m===7&&d<=7)return 'holiday';
 const fixed={'1-6':'epiphany','2-14':'valentine','3-8':'women','3-21':'spring','4-1':'fools','5-1':'work','5-26':'mother','6-1':'children','6-22':'summer','6-23':'father','6-24':'midsummer','9-23':'autumn','10-4':'animals','11-11':'independence','12-6':'nicholas'};
 return fixed[m+'-'+d]||(offset===-52?'donuts':null)
}
function mode147(value,date){return value==='off'?'off':season147(date)||(value==='auto'?phase(date.getHours()):value)}
function star147(x,y,r,fill){const pts=[];for(let i=0;i<10;i++){let a=-pi/2+i*pi/5,q=i%2?r*.42:r;pts.push([x+Math.cos(a)*q,y+Math.sin(a)*q])}path(pts,fill)}
function pine147(x,y,z,fill,snow){path([[x-z*.09,y-12],[x+z*.09,y-12],[x+z*.09,y+8],[x-z*.09,y+8]],'#473b37');for(let j=2;j>=0;j--){const a=y-z*(.32+j*.29),r=z*(.34-j*.075);path([[x,a-z*.43],[x-r,a+z*.1],[x+r,a+z*.1]],fill);if(snow)path([[x,a-z*.43],[x-r*.76,a],[x-r*.25,a-z*.035],[x,a+z*.02],[x+r*.5,a-z*.015],[x+r*.76,a]],snow)}}
function seasonalDraw147(mode,t){
 const w=canvas.width,h=canvas.height,scale=Math.min(w/390,h/680),co=mode==='christmas',ny=mode==='newyear',ea=mode==='easter';
 const palette=co?['#091b32','#20535d','#9ccac8','#122a38']:ny?['#070b26','#202246','#745182','#101122']:ea?['#366677','#f3bfd0','#ffedb9','#304e46']:['#17102d','#573053','#d57c48','#21162c'];
 c.setTransform(1,0,0,1,0,0);c.fillStyle=palette[3];c.fillRect(0,0,w,h);c.setTransform(scale,0,0,scale,(w-390*scale)/2,h/2-395*scale);
 const left=(390-w/scale)/2,top=395-h/(2*scale);
 c.fillStyle=grad(5,500,palette[0],palette[1],palette[2]);c.fillRect(left-1,top-1,w/scale+2,h/scale+2);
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
  const y=241+28*(1-rise);glow(195,y,175,'#c7a6ff55');disk(195,y,91,'#bba06c');disk(195,y,86,'#131d3b');c.save();c.translate(195,y);c.strokeStyle='#e7d2a4';c.lineWidth=1.5;for(let i=0;i<12;i++){const a=i*pi/6;c.beginPath();c.moveTo(Math.cos(a)*72,Math.sin(a)*72);c.lineTo(Math.cos(a)*79,Math.sin(a)*79);c.stroke()}c.restore();for(let i=0;i<2;i++){const a=-pi/2+(i?4.6:-1.45)*(1-out(t/1.25)),r=i?64:47;line148([[195,y],[195+Math.cos(a)*r,y+Math.sin(a)*r]],'#f4db9a',i?3:5)}disk(195,y,5,'#f4db9a');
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
 rect148(left,445,w/scale,h/scale+2,grad(445,635,palette[3]+'00',palette[3]+'db',palette[3]));
 fade(reveal,()=>{txt('Fajranto',512+14*(1-reveal),57,ea?'#fff7e2':'#fff4df',-2,'700','Georgia');const copy=co?['Wesołych Świąt','Happy holidays','Веселих свят']:ny?['Szczęśliwego Nowego Roku','Happy New Year','Щасливого Нового року']:ea?['Wesołych Świąt','Happy Easter','Веселих свят']:['Jesienna noc','Autumn night','Осіння ніч'];let lang='pl';try{lang=(localStorage.getItem('fajranto:lang:'+new URL('.',location.href).pathname)||document.documentElement.lang||'pl').slice(0,2)}catch{}txt(copy[lang==='en'?1:lang==='uk'?2:0],550,18,'#f7e4c4',.4,'600','system-ui')})
}
// Seasonal 2.0: original procedural artwork, no remote assets, per-event composition.
const scenes148={
 epiphany:['#0b142d','#3b3b64','#b19b7c','#181728','Trzech Króli','Epiphany','Богоявлення'],
 grandparents:['#382b29','#865d49','#d7ad85','#30252b','Dla Babci i Dziadka','For our grandparents','Для бабусі й дідуся'],
 donuts:['#442b3b','#925b62','#f5c993','#392635','Słodkiego czwartku!','Happy Fat Thursday!','Солодкого четверга!'],
 valentine:['#190d23','#57223c','#d5708c','#250e24','Pięknych Walentynek!','Happy Valentine’s Day!','З Днем закоханих!'],
 women:['#182b29','#486b5c','#d6acac','#202e31','Wszystkiego najlepszego!','Happy Women’s Day!','Зі святом жінок!'],
 spring:['#487d89','#b6cba3','#f9dfa5','#2a514b','Witaj, wiosno!','Hello, spring!','Привіт, весно!'],
 fools:['#1b1641','#46336c','#b36a89','#25183c','Prima aprilis!','April Fools’ Day!','День сміху!'],
 work:['#141f2b','#465465','#ad8a63','#202936','Święto Pracy','Labour Day','День праці'],
 mayflag:['#5c8ca1','#b7c3bb','#f5d2ad','#4c3140','Majowe święta','Polish May holidays','Травневі свята Польщі'],
 mother:['#45283d','#926079','#e8b3a5','#40263b','Dla wszystkich Mam','For all mothers','Для всіх мам'],
 children:['#334e9a','#778ac6','#e9c2c3','#2e3464','Dzień Dziecka!','Children’s Day!','День дітей!'],
 summer:['#356a9b','#d5a496','#ffe2a2','#24505b','Witaj, lato!','Hello, summer!','Привіт, літо!'],
 father:['#1a2836','#455d68','#b4a07d','#26333a','Dla wszystkich Ojców','For all fathers','Для всіх татусів'],
 midsummer:['#071928','#144454','#467e77','#102a38','Magicznej nocy!','A magical night!','Чарівної ночі!'],
 holiday:['#239ab4','#a4ded2','#f5d6a0','#1b6267','Udanych wakacji!','Enjoy the holidays!','Гарних канікул!'],
 autumn:['#402c38','#a0634b','#e9b77d','#463032','Złota jesień','Golden autumn','Золота осінь'],
 animals:['#153d3f','#597a53','#c8bc79','#233c34','Dzień Zwierząt','World Animal Day','День тварин'],
 remembrance:['#111b29','#30364a','#78665d','#101923','Chwila zadumy','A moment of remembrance','Хвилина пам’яті'],
 independence:['#20162e','#633446','#cd847d','#24192d','11 listopada','Polish Independence Day','День незалежності Польщі'],
 nicholas:['#152b4c','#456e92','#b2d8e6','#1c324f','Wesołych Mikołajek!','Happy St Nicholas Day!','З Днем святого Миколая!']
};
function ellipse148(x,y,rx,ry,col,angle=0){c.beginPath();c.ellipse(x,y,Math.max(.01,rx),Math.max(.01,ry),angle,0,2*pi);c.fillStyle=col;c.fill()}
function line148(points,col,width=1){c.beginPath();points.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.strokeStyle=col;c.lineWidth=width;c.lineCap='round';c.lineJoin='round';c.stroke()}
function rect148(x,y,w,h,col){c.fillStyle=col;c.fillRect(x,y,w,h)}
function heart148(x,y,r,rot,col){c.save();c.translate(x,y);c.rotate(rot);c.scale(r,r);c.beginPath();c.moveTo(0,.92);c.bezierCurveTo(-1.5,-.05,-.92,-1.03,0,-.32);c.bezierCurveTo(.92,-1.03,1.5,-.05,0,.92);c.fillStyle=col;c.fill();c.restore()}
function bloom148(x,y,r,t,cols,count=7){for(let j=0;j<count;j++){let a=2*pi*j/count+t*.25;ellipse148(x+Math.cos(a)*r*.54,y+Math.sin(a)*r*.54,r*.52,r*.27,cols[j%cols.length],a)}disk(x,y,r*.2,'#f1d29a')}
function leaf148(x,y,r,a,col){ellipse148(x,y,r,r*.44,col,a);line148([[x-Math.cos(a)*r*.75,y-Math.sin(a)*r*.75],[x+Math.cos(a)*r*.72,y+Math.sin(a)*r*.72]],'#ffffff35',.8)}
function gear148(x,y,r,a,col){const pp=[];for(let i=0;i<48;i++){const ang=a+i*2*pi/48,rr=i%4===0||i%4===3?r*.83:r;pp.push([x+Math.cos(ang)*rr,y+Math.sin(ang)*rr])}path(pp,col);disk(x,y,r*.58,'#283742');disk(x,y,r*.39,'#c7a77b');disk(x,y,r*.18,'#24323d')}
function flag148(t,y,h,amp,shade){const f=(x,a)=>y+Math.sin(x*.022-t*2)*amp+Math.sin(x*.011+t)*amp*.48+a;for(let band=0;band<2;band++){const pts=[];for(let x=-25;x<=415;x+=5)pts.push([x,f(x,band*h)]);for(let x=415;x>=-25;x-=5)pts.push([x,f(x,(band+1)*h)]);path(pts,band?grad(y,y+h*2,shade,'#d94c68','#8a233e'):grad(y-amp,y+h+amp,'#fffdfa','#ece1e3','#fffdfa'))}}
function city148(left,col){path([[left,443],[21,420],[21,382],[49,382],[49,418],[70,418],[70,357],[96,357],[96,410],[126,410],[126,379],[145,379],[145,341],[158,341],[166,318],[174,341],[188,341],[188,379],[207,379],[207,410],[233,410],[233,353],[259,353],[259,416],[287,416],[287,380],[315,380],[315,416],[339,416],[339,364],[359,364],[359,420],[390-left,443],[390-left,520],[left,520]],col)}
function candle148(x,y,h,t){rect148(x-16,y-h,32,h,grad(y-h,y,'#bba491','#75645b'));ellipse148(x,y-h,16,5,'#e1c4a6');const dx=Math.sin(t*5+x)*2;glow(x,y-h-25,58,'#ecb66b43');c.beginPath();c.moveTo(x,y-h-50);c.quadraticCurveTo(x-25,y-h-14,x,y-h-12);c.quadraticCurveTo(x+19+dx,y-h-17,x,y-h-50);c.fillStyle='#ffcb85';c.fill();ellipse148(x,y-h-23,5,11,'#fff1c8')}
function gift148(x,y,size,body,ribbon,a=0){c.save();c.translate(x,y);c.rotate(a);rect148(-size/2,-size/2,size,size*.8,body);rect148(-size*.51,-size*.54,size*1.02,size*.16,grad(-size*.54,-size*.38,ribbon,body));rect148(-size*.08,-size*.54,size*.16,size*.84,ribbon);ellipse148(-size*.14,-size*.64,size*.18,size*.09,ribbon,-.45);ellipse148(size*.14,-size*.64,size*.18,size*.09,ribbon,.45);c.restore()}
function paw148(x,y,r,col,a){c.save();c.translate(x,y);c.rotate(a);ellipse148(0,r*.18,r*.42,r*.34,col);for(let i=0;i<4;i++){const a=-pi*.95+i*pi*.3;ellipse148(Math.cos(a)*r*.59,Math.sin(a)*r*.53,r*.19,r*.26,col,a+pi/2)}c.restore()}
function seasonalDraw148(mode,t){
 const w=canvas.width,h=canvas.height,s=Math.min(w/390,h/680),p=scenes148[mode],rise=out(t/.85),reveal=out((t-.35)/.8);
 c.setTransform(1,0,0,1,0,0);c.fillStyle=p[3];c.fillRect(0,0,w,h);c.setTransform(s,0,0,s,(w-390*s)/2,h/2-395*s);
 const left=(390-w/s)/2,top=395-h/(2*s);rect148(left-1,top-1,w/s+2,h/s+2,grad(0,550,p[0],p[1],p[2]));
 c.save();
 try{
 switch(mode){
 case 'epiphany':{
  for(let i=0;i<42;i++){let x=i*113.7%390,y=i*31.4%290;fade(.2+.6*Math.sin(i+t)**2,()=>disk(x,y,.6+i%3*.45,'#f8e7bf'))}
  const x=195+100*(1-rise),y=147+70*(1-rise);glow(x,y,128,'#ffdea477');star147(x,y,37+3*Math.sin(t*2),'#ffedb9');
  for(let j=0;j<3;j++){line148([[x-25,y+8+j*4],[x-76,y+20+j*4],[x-120,y+60+j*9]],'#ffe0a25d',2)}
  city148(left,'#26253d');for(let i=0;i<23;i++)disk(i*81%390,405-i%3*12,1.2,'#f5d08f');break}
 case 'grandparents':{
  glow(195,258,160,'#f2cd9e44');
  // Open album with two distinct illustrated portraits and turning paper.
  for(let i=0;i<2;i++){c.save();c.translate(195+(i?80:-80),278);c.rotate((i?1:-1)*.09*rise);rect148(-74,-104,148,208,'#e6c6a9');rect148(-61,-88,122,154,'#a78e73');disk(0,-29,36,'#e2b199');ellipse148(-2,-55,36,23,'#d5d3c7');if(i){ellipse148(-27,-27,11,30,'#d6d0c4');ellipse148(27,-27,11,30,'#d6d0c4')}else{ellipse148(0,-9,24,12,'#c0b9ab')}disk(-12,-27,3,'#59403c');disk(12,-27,3,'#59403c');ellipse148(0,62,47,45,i?'#886a77':'#5d6c69');heart148(0,87,10,0,'#bf7b78');c.restore()}
  line148([[195,171],[195,388]],'#755147',2);for(let i=0;i<8;i++){const x=28+i*48,y=420+Math.sin(i+t)*10;heart148(x,y,5+i%3,Math.sin(i)*.4,'#e2a691')}break}
 case 'donuts':{
  glow(195,270,173,'#f9d38c6b');
  for(let i=0;i<3;i++){let a=t*.7+i*2*pi/3,x=195+Math.cos(a)*90*rise,y=272+Math.sin(a)*100*rise,r=45+i*6;c.save();c.translate(x,y);c.rotate(t*(i%2?-.7:.7));ellipse148(0,7,r,r*.83,'#96603f');c.beginPath();c.ellipse(0,0,r,r*.82,0,0,2*pi);c.ellipse(0,0,r*.31,r*.29,0,0,2*pi,true);c.fillStyle=['#edb08b','#d77d93','#f3d09e'][i];c.fill('evenodd');for(let j=0;j<14;j++){let b=j*2*pi/14;line148([[Math.cos(b)*r*.61,Math.sin(b)*r*.56],[Math.cos(b+.08)*r*.76,Math.sin(b+.08)*r*.64]],['#fff5cd','#9b526d','#977fba'][j%3],2.6)}c.restore()}
  for(let i=0;i<40;i++){let x=(i*67+Math.sin(i+t)*9)%390,y=(i*37+t*45)%480;disk(x<0?x+390:x,y,.7+i%3*.5,'#fff2dc9e')}break}
 case 'valentine':{
  glow(195,256,177,'#fa91b76b');
  for(let i=0;i<35;i++){let x=(i*67.7+Math.sin(i+t)*10)%390,y=(i*43.2+t*19)%495;fade(.24+.45*Math.sin(i+t)**2,()=>heart148(x,y,3+i%5,Math.sin(i+t)*.8,'#ffc1cd'))}
  for(let i=0;i<4;i++){let r=88-i*10;heart148(195,263+20*(1-rise),Math.max(.1,r*rise),0,['#f5b0c1','#ad4163','#e97998','#ffb9cf'][i])}
  for(let i=0;i<18;i++)heart148((i*37+12)%390,411+Math.sin(i*1.6)*32,7+i%4,i*.3,'#9b486c');break}
 case 'women':{
  // Three roses in a vertical arrangement; petals unfurl individually.
  for(const [x,y,r] of [[122,295,49],[205,205,69],[292,282,53]]){line148([[195,444],[x,y+40],[x,y]],'#5a9272',4);leaf148((x+195)/2,y+94,33,-.55,'#8db397');for(let j=0;j<25;j++){let a=j*2.399+t*.2,rr=r*Math.sqrt(j/25)*rise;ellipse148(x+Math.cos(a)*rr,y+Math.sin(a)*rr,r*.36*rise,r*.19*rise,['#f1c0c8','#d586a3','#a65a7c'][j%3],a+pi/2)}}
  break}
 case 'spring':{
  glow(290,162,100,'#fff3be8a');disk(290,162,44,'#fff0c2');path([[left,375],[80,289],[150,356],[254,278],[390-left,370],[390-left,520],[left,520]],'#83ab91');path([[left,430],[68,367],[193,421],[290,348],[390-left,412],[390-left,520],[left,520]],'#b2cda1');
  line148([[left,90],[95,148],[190,127],[242,95]],'#715b57',8);
  for(let i=0;i<12;i++){let x=22+i*19,y=95+Math.sin(i*.4)*53;bloom148(x,y,12*rise,t,['#f4d0d5','#e7a1b3'],5)}
  for(let i=0;i<8;i++){let x=(i*67+t*22)%390,y=187+i%3*31+Math.sin(t*5+i)*8;ellipse148(x-5,y,7,3+Math.abs(Math.sin(t*10+i))*5,'#f5d4a2',-.6);ellipse148(x+5,y,7,3+Math.abs(Math.sin(t*10+i))*5,'#e7b6c2',.6)}
  break}
 case 'fools':{
  // Playing-card flip and falling party ribbons; no flashing.
  for(let i=0;i<27;i++){let x=i*73%390,y=(i*55+t*55)%465,a=i+t*2;c.save();c.translate(x,y);c.rotate(a);rect148(-3,-8,6,16,['#f5c889','#abd6cc','#f09ab6'][i%3]);c.restore()}
  const f=Math.cos(t*pi*1.25),r=Math.max(.08,Math.abs(f));c.save();c.translate(195,266);c.rotate(.14*Math.sin(t*4));c.scale(r,1);rect148(-90,-122,180,244,'#e7dce5');rect148(-82,-114,164,228,'#43315e');if(f>0){star147(0,-15,48,'#f2cf88');txt148center('?',0,67,62,'#f7e5d4')}else{ellipse148(0,-13,48,55,'#dda0c8');disk(-18,-20,6,'#39254c');disk(18,-20,6,'#39254c');line148([[-20,8],[0,20],[20,8]],'#39254c',5)}c.restore();break}
 case 'work':{
  gear148(127,289,83,t*.55,'#b7a283');gear148(265,228,67,-t*.7,'#8c9da6');gear148(270,384,56,-t*.8,'#c3a778');
  for(let i=0;i<11;i++){const x=63+i*26;line148([[x,426],[x,446]],'#efe0b33b',1.5)}
  glow(127,289,71,'#e7c88e24');break}
 case 'mayflag':{
  disk(295,148,46,'#fff2c9');path([[left,388],[80,264],[169,363],[253,269],[390-left,367],[390-left,530],[left,530]],'#6c928d');path([[left,435],[74,359],[174,415],[290,345],[390-left,409],[390-left,530],[left,530]],'#9fae83');
  line148([[70,155],[70,447]],'#dad1b9',4);
  // A small flag on a pole, rather than the full-width November ribbon.
  for(let k=0;k<2;k++){let pts=[];for(let x=70;x<=305;x+=5)pts.push([x,157+k*58+Math.sin((x-70)*.03-t*3)*12*(x-70)/235]);for(let x=305;x>=70;x-=5)pts.push([x,157+(k+1)*58+Math.sin((x-70)*.03-t*3)*12*(x-70)/235]);path(pts,k?'#c73d59':'#fff3e8')}
  break}
 case 'mother':{
  const flowers=[[97,251,29],[142,205,34],[194,179,38],[252,205,34],[293,254,29],[169,264,27],[226,262,26]];
  for(const [x,y,r] of flowers){line148([[195,420],[x,y]],'#6b9b76',3);leaf148((x+195)/2,(y+420)/2,25,x<195?.7:-.7,'#95b294');bloom148(x,y,r*rise,t,['#f2c8bc','#e392a7','#b66d8b'],8)}
  path([[113,315],[195,353],[276,315],[228,440],[195,458],[161,440]],'#e4bb9b');path([[113,315],[195,353],[195,458],[161,440]],'#c79988');heart148(195,378,18,0,'#b76483');break}
 case 'children':{
  for(let i=0;i<7;i++){let x=37+i*52,y=245+Math.sin(i*2.1)*61-(rise*40)+Math.sin(t*2.2+i)*7,r=27+i%3*4;line148([[x,y+r*1.38],[x+Math.sin(t+i)*8,y+91],[x-7,y+130]],'#f7e8d1ad',1.3);ellipse148(x,y,r,r*1.25,['#ffca91','#a9d8c8','#cbaff4','#e89bb9'][i%4]);ellipse148(x-r*.35,y-r*.38,r*.22,r*.35,'#ffffff6b',.15);path([[x-5,y+r*1.2],[x+5,y+r*1.2],[x,y+r*1.45]],'#f5c8ad')}
  for(let i=0;i<29;i++){let x=(i*47+t*17)%390,y=(i*53+t*45)%470;fade(.65,()=>disk(x,y,2+i%3,['#ffe3a2','#cbebdd','#eac3ee'][i%3]))}break}
 case 'summer':{
  let sy=299-rise*100;glow(195,sy,145,'#ffdc9c87');disk(195,sy,65,'#fff0b5');rect148(left,310,w/s,210,grad(310,520,'#71aab2','#24505b'));
  for(let j=0;j<23;j++){let y=321+j*7.9,x=195+Math.sin(t*2+j)*12,r=9+j*2.45;line148([[x-r,y],[x+r,y]],'#fff3bd69',1.5)}
  for(let j=0;j<3;j++){const pts=[];for(let x=left;x<=390-left;x+=9)pts.push([x,384+j*38+Math.sin(x*.05+t*2+j)*5]);line148(pts,'#c7e4d59e',1.8)}break}
 case 'father':{
  path([[left,420],[129,297],[260,297],[390-left,420],[390-left,530],[left,530]],'#637476');path([[80,516],[172,303],[218,303],[310,516]],'#34414c');for(let j=0;j<5;j++)line148([[195,332+j*j*7],[195,336+j*j*8]],'#e3d1a6',2+j*.4);
  const y=224;glow(195,y,112,'#e4c78c42');disk(195,y,91,'#bba27a');disk(195,y,85,'#2c3e45');for(let j=0;j<16;j++){let a=j*pi/8;line148([[195+Math.cos(a)*65,y+Math.sin(a)*65],[195+Math.cos(a)*76,y+Math.sin(a)*76]],'#d3c3a1',j%4===0?2:1)}
  c.save();c.translate(195,y);c.rotate(.55*Math.sin(t*3)*(1-rise));path([[0,-62],[-13,0],[0,62],[13,0]],'#e5b29d');path([[0,-62],[-13,0],[0,13],[13,0]],'#da7582');c.restore();disk(195,y,5,'#f4daaf');break}
 case 'midsummer':{
  glow(265,145,112,'#b8e3d744');disk(265,145,37,'#edecce');disk(276,135,34,'#214b58');
  for(let i=0;i<45;i++)fade(.3+.6*Math.sin(i*2+t)**2,()=>disk(i*127.3%390,i*53.1%210,.6+i%3*.4,'#e1ead5'));
  path([[left,335],[55,234],[115,307],[205,224],[275,290],[390-left,247],[390-left,422],[left,422]],'#173b46');path([[left,345],[58,287],[113,345],[184,270],[241,339],[307,280],[390-left,315],[390-left,440],[left,440]],'#0c2e38');rect148(left,355,w/s,165,grad(355,510,'#2d6969','#0d2f3c'));
  for(let i=0;i<19;i++){let y=369+i*7,x=265+Math.sin(i*.65+t)*14,r=12+i*1.4;line148([[x-r,y],[x+r,y]],'#e2d9a24f',1.5)}
  for(let i=0;i<13;i++){let x=i*33,y=439+Math.sin(i*2)*18;path([[x-12,y+30],[x,y-50-i%4*12],[x+12,y+30]],'#081d29')}
  for(let i=0;i<31;i++){let x=(i*89.2+Math.sin(i+t*2)*18)%390,y=240+(i*53.9)%220+Math.sin(t+i)*12;glow(x,y,7+i%3,'#f3d9828f');disk(x,y,1.2,'#ffef9f')}break}
 case 'holiday':{
  disk(295,126,56,'#fff2ce');rect148(left,239,w/s,240,grad(239,479,'#41b8bc','#77d8ce','#b4ece0'));
  const pts=[[left,377]];for(let x=left;x<=390-left;x+=8)pts.push([x,366+Math.sin(x*.021+t*2)*14]);pts.push([390-left,550],[left,550]);path(pts,'#f1d29a');line148(pts.slice(1,-2),'#e3f7de',4);
  c.save();c.translate(111,310);c.rotate(-.16);line148([[0,-112],[0,89]],'#ad8061',4);for(let i=0;i<6;i++)path([[0,-120],[-95+i*32,-48],[-63+i*32,-48]],i%2?'#f7ebd8':'#d87689');c.restore();
  ellipse148(111,423,65,11,'#aa936b59');ellipse148(257,430,33,12,'#e7928b');ellipse148(257,420,32,12,'#eab3a4');disk(257,417,8,'#f9e3b2');break}
 case 'autumn':{
  const colors=['#d58a48','#ad4d4a','#efbd79','#b27253'];
  for(let i=0;i<7;i++){let x=18+i*59,y=225+i%3*24;line148([[x,470],[x,y]],'#6c423c',9);for(let j=0;j<4;j++)ellipse148(x+Math.sin(j*3)*25,y+j*17,34,41,colors[(i+j)%4],j*.25)}
  path([[left,452],[70,421],[180,464],[282,418],[390-left,451],[390-left,520],[left,520]],'#966847');
  for(let i=0;i<25;i++){let x=(i*51+Math.sin(i+t)*25+390)%390,y=(i*43+t*48)%475;leaf148(x,y,6+i%6,Math.sin(t+i)*2,colors[i%4])}break}
 case 'animals':{
  path([[left,391],[82,285],[165,370],[273,270],[390-left,385],[390-left,530],[left,530]],'#38634c');for(let i=0;i<8;i++)pine147(i*62,440,116+i%3*15,'#2c5545',null);
  for(let i=0;i<7;i++){let u=cl((t-i*.11)/.34);fade(u,()=>paw148(185+(i%2?1:-1)*(26+i*7),417-i*30,13+i*.5,'#e6c894',-.3))}
  // Small fox and rabbit in two clear silhouettes.
  c.save();c.translate(83,370);ellipse148(0,25,38,19,'#cd895b');disk(-18,1,19,'#d49a69');path([[-35,-10],[-33,-34],[-14,-9],[-6,-35],[5,-7]],'#d49a69');ellipse148(35,21,29,12,'#d49a69',-.5);disk(-25,0,2,'#2d302a');c.restore();
  c.save();c.translate(306,386);ellipse148(0,14,24,26,'#e0caba');disk(0,-12,16,'#e0caba');ellipse148(-9,-36,6,22,'#e0caba',-.16);ellipse148(9,-36,6,22,'#e0caba',.16);disk(5,-14,2,'#494c43');c.restore();break}
 case 'remembrance':{
  // Muted, respectful scene; only gently moving candle flames.
  path([[left,425],[70,392],[168,412],[253,387],[390-left,427],[390-left,530],[left,530]],'#272a34');
  for(const [x,y,h] of [[98,411,102],[195,420,160],[292,411,124]])candle148(x,y,h,t);for(let j=0;j<6;j++)ellipse148(171+j*9,444,15,3,'#a18d7550',j*.18);break}
 case 'independence':{
  for(let i=0;i<28;i++)disk(i*39.4%390,i*31.7%210,.7+i%2*.5,'#ffddbb75');flag148(t,205+35*(1-rise),49,24,'#b9344d');city148(left,'#2b1d32');for(let i=0;i<25;i++)disk(i*49.7%390,405-i%3*9,1.3,'#efbc9a');break}
 case 'nicholas':{
  disk(290,121,43,'#e8f1e7');path([[left,395],[75,282],[165,382],[265,282],[390-left,395],[390-left,520],[left,520]],'#91b5cd');path([[left,452],[80,393],[183,439],[286,378],[390-left,435],[390-left,530],[left,530]],'#d3e6ee');for(let i=0;i<5;i++)pine147(29+i*83,404,120+i%2*34,'#365b6b','#a6cad7');
  for(const [x,y,size,body,rib,a] of [[100,418,74,'#c85b77','#f7d9a1',-.1],[195,393,104,'#496e92','#f2d89d',.02],[291,421,73,'#80a99b','#ffe2ac',.1]])gift148(x,y+47*(1-rise),size,body,rib,a);
  for(let i=0;i<36;i++){let x=(i*71+Math.sin(i+t)*12+390)%390,y=(i*41+t*34)%495;disk(x,y,.8+i%3*.65,'#f7fcffb0')}break}
 }
 }finally{c.restore()}
 // Dark lower fade preserves text contrast regardless of scene palette.
 rect148(left,442,w/s,h/s+2,grad(442,630,p[3]+'00',p[3]+'d9',p[3]));fade(reveal,()=>{txt('Fajranto',512+14*(1-reveal),57,'#fff5e8',-2,'700','Georgia');let lang='pl';try{lang=(localStorage.getItem('fajranto:lang:'+new URL('.',location.href).pathname)||document.documentElement.lang||'pl').slice(0,2)}catch{}const msg=p[lang==='en'?5:lang==='uk'?6:4];txt(msg,550,Math.min(18,530/Math.max(1,msg.length)),'#f7e4cf',.18,'600','system-ui')})
}
function txt148center(v,x,y,size,color){c.font='700 '+size+'px Georgia';c.fillStyle=color;c.textAlign='center';c.fillText(v,x,y)}
// The dashboard, login or recovery UI signals when it can be revealed.
let releaseIntro=null;
function targetReady(){releaseIntro?.()}
function play(value,preview=false){
 if(playing||!c||value==='off'||document.hidden||matchMedia('(prefers-reduced-motion: reduce)').matches)return Promise.resolve();
 const mode=preview&&value!=='auto'?value:mode147(value,new Date()),seasonal=['christmas','newyear','easter','halloween'].includes(mode),expanded=Object.prototype.hasOwnProperty.call(scenes148,mode);
 let economy=false;try{const p=localStorage.getItem('moja-praca-21:'+new URL('.',location.href).pathname+':performance69');economy=!preview&&(localStorage.getItem('moja-praca-21:'+new URL('.',location.href).pathname+':eco41')==='1'||p==='economy'||(!p||p==='auto')&&(navigator.connection?.saveData||(navigator.deviceMemory&&navigator.deviceMemory<=2)||(navigator.hardwareConcurrency&&navigator.hardwareConcurrency<=2)))}catch{}
 const speed=economy?1.9:(expanded?0.93:1.15);let lastFrame=-Infinity;const interval=economy?33:22;
 return new Promise(resolve=>{
 // A PIN must be presented before loading account data. Never gate that
 // transition or the Studio preview on dashboard readiness.
 const waitForTarget=!preview&&!document.body.hasAttribute('data-wait13')&&!!window.Startup196;
 const start=performance.now(),fadeMs=460/speed;
 let timer,raf,ended=false,lastDrawn=false,parked=false;
 let fadeAt=waitForTarget?Infinity:start+1540/speed;
 function finish(){
  if(ended)return;
  ended=true;playing=false;clearTimeout(timer);cancelAnimationFrame(raf);
  if(releaseIntro===release)releaseIntro=null;
  document.removeEventListener('visibilitychange',hide);window.removeEventListener('pagehide',finish);
  dlg.onclick=dlg.oncancel=null;if(dlg.open)dlg.close();resolve()
 }
 function hide(){if(document.hidden)finish()}
 function release(){
  if(ended||fadeAt!==Infinity)return;
  fadeAt=Math.max(start+1540/speed,performance.now());
  clearTimeout(timer);
  timer=setTimeout(finish,Math.max(0,fadeAt-performance.now())+fadeMs+500);
  if(parked){parked=false;raf=requestAnimationFrame(tick)}
 }
 function tick(now){
  try{
   if(ended||!dlg.open)return finish();
   const t=Math.min(2,Math.max(0,(now-start)/1000)*speed);
   if(!lastDrawn&&(t===2||now-lastFrame>=interval)){
    lastFrame=now;
    expanded?seasonalDraw148(mode,t):seasonal?seasonalDraw147(mode,t):draw(mode,t);
    lastDrawn=t===2
   }
   // The final opaque canvas remains on screen without a spinning frame loop.
   if(lastDrawn&&fadeAt===Infinity){parked=true;return}
   if(now>=fadeAt){
    if(now-fadeAt>=fadeMs)return finish();
    dlg.style.opacity=String(1-e((now-fadeAt)/fadeMs))
   }
   raf=requestAnimationFrame(tick)
  }catch{finish()}
 }
 try{
  playing=true;
  if(waitForTarget)releaseIntro=release;
  // If boot itself stalls, hand off to the existing progress/retry cover.
  timer=setTimeout(finish,waitForTarget?15000:(expanded?2500:2200));
  dlg.style.opacity='1';dlg.showModal();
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

// The animation is the loading screen. A retry control appears only if boot fails.
window.Startup196=(()=>{
 const page=document.documentElement;
 page.classList.add('preparing196');
 let status,slow,ended=false;
 const tr=(pl,en,uk)=>typeof loc312==='function'?loc312(pl,en,uk):pl;
 function problem(text){
  if(ended)return;
  clearTimeout(slow);
  if(!status){
   status=document.createElement('div');status.id='startupStatus196';
   const message=document.createElement('span'),retry=document.createElement('button');
   message.setAttribute('role','alert');retry.type='button';
   retry.textContent=tr('Spróbuj ponownie','Try again','Спробувати ще раз');
   retry.onclick=()=>location.reload();
   status.append(message,retry);document.body.append(status)
  }
  status.firstElementChild.textContent=text;
  targetReady()
 }
 function stalled(){
  if(ended)return;
  if(document.body.classList.contains('guarded')||document.getElementById('gate26')?.open){
   slow=setTimeout(stalled,15000);return
  }
  problem(tr('Otwieranie trwa dłużej. Jeśli ekran się nie zmieni, spróbuj ponownie.','Opening is taking longer. If nothing changes, try again.','Відкриття триває довше. Якщо екран не зміниться, спробуйте ще раз.'))
 }
 function pause(){
  clearTimeout(slow);status?.remove();status=null;
  targetReady()
 }
 function resume(){
  clearTimeout(slow);
  if(!ended)slow=setTimeout(stalled,15000)
 }
 resume();
 function reveal(){
  if(ended)return;
  ended=true;clearTimeout(slow);status?.remove();
  page.classList.remove('preparing196');
  delete window.Startup196;
  targetReady();window.Devices8?.refresh?.()
 }
 const frame196=()=>new Promise(resolve=>requestAnimationFrame(resolve));
 async function prepareVisuals196(localTheme){
  // Optional images and fonts must never prevent access, even offline.
  let timer;
  const budget=new Promise(resolve=>{timer=setTimeout(resolve,document.getElementById('intro13')?.open?4000:1200)});
  try{
   await Promise.race([localTheme,budget]);
   await Promise.race([frame196(),budget]);
   const tasks=[document.fonts?.ready],sources=new Set();
   const add=css=>{
    const url=/^url\(["']?(.*?)["']?\)$/.exec(css?.trim())?.[1];
    if(url)sources.add(url)
   };
   for(const node of document.querySelectorAll('#wall,#wall [style],#banner [style]'))add(node.style.backgroundImage);
   if(document.body.dataset.fx==='0')add(document.body.style.getPropertyValue('--image'));
   for(const img of document.querySelectorAll('#wall .localLayer150 img,#hero .localLayer150 img'))
    if(img.src&&img.decode)tasks.push(img.decode());
   for(const url of sources){
    const src=new URL(url,document.baseURI);
    if(src.origin!==location.origin&&src.protocol!=='data:')continue;
    const image=new Image();image.src=src.href;
    if(image.decode)tasks.push(image.decode())
   }
   await Promise.race([Promise.allSettled(tasks),budget]);
   window.Fit155?.queue();
   await Promise.race([frame196(),budget])
  }catch{}finally{clearTimeout(timer)}
 }

 async function ready(localTheme,waitingForFirstSync){
  try{
   // A new browser may need to download the first account snapshot.
   const until=performance.now()+2400;
   while(!ended&&navigator.onLine&&waitingForFirstSync()&&performance.now()<until)
    await new Promise(resolve=>setTimeout(resolve,60));
   if(!ended)await prepareVisuals196(localTheme)
  }finally{reveal()}
 }
 return {problem,reveal,ready,pause,resume}
})();
const params=new URLSearchParams(location.search);
const ready=params.has('code')||params.has('error')||location.hash.includes('error=')?Promise.resolve():play(read());
return {ready,mount,commit,season147,mode147,targetReady}
})();
