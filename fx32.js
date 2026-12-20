const themes=[
['Fajranto','#ffae72','#271338','#f05d65','#ffdb62','#310f35'],
['Sakura','#ffb4d7','#3a1946','#d0709a','#ffe5c7','#33132f'],
['Kosmos','#bcafff','#0f1031','#5448a2','#ffbc9b','#171230'],
['Night Drive','#6deaff','#0a153a','#a03085','#fd699d','#100e29'],
['Zima','#9ae3ff','#1a2e51','#749ccc','#e7ffff','#122138'],
['Zorza','#63edc9','#05162a','#217288','#c5ffe1','#09222e'],
['Ocean','#60d8ff','#0c2347','#168eae','#ffdca4','#0a2038'],
['Sosnowa dolina','#a4e7a1','#102b36','#5d997f','#ffdf9a','#0d2726'],
['Wydmy','#ffcb8c','#401c3f','#dd734a','#ffdf82','#341724'],
['Błękitna godzina','#adcfff','#151039','#6956b3','#ffc7b6','#191632'],
['Neonowe miasto','#ee98ff','#200e47','#8536aa','#fb8bbb','#200d33'],
['Lawenda','#d2afff','#241946','#a268ae','#ffe7a7','#241736']];
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
let uid32=0;
function scene(i,format='card'){
 const [name,a,dark,sky,sun,land]=themes[i],id='im'+(++uid32),small=format==='card',wide=format==='wall';
 let seed=3187+i*952;
 function rnd(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 const many=(n,fn)=>Array.from({length:n},(_,k)=>fn(k)).join('');
 const x=small?381:240,y=small?115:105,r=small?60:63;
 const path=(p,c,o=1)=>'<path d="'+p+'" fill="'+c+'" opacity="'+o+'"/>';
 const group=(cls,v)=>'<g class="'+cls+'">'+v+'</g>';
 const grad=(key,lo,hi)=>'<linearGradient id="'+id+key+'" x2="0" y2="1"><stop stop-color="'+lo+'"/><stop offset="1" stop-color="'+hi+'"/></linearGradient>';
 const url=k=>'url(#'+id+k+')';
 const city=i===3||i===10;
 let out='<defs>'+grad('bg',dark,sky)+grad('sun',sun,i===2?'#9658ea':sky)+grad('hill',sky,land)+'<radialGradient id="'+id+'light"><stop stop-color="'+sun+'" stop-opacity=".55"/><stop offset="1" stop-color="'+sun+'" stop-opacity="0"/></radialGradient></defs>';
 out+='<rect y="-450" x="-480" width="1440" height="780" fill="'+url('bg')+'"/><rect width="480" height="240" fill="'+url('bg')+'"/>';
 if(i===5)out+=group('aurora',many(22,k=>'<path d="M-65 '+(80-k*3)+' Q65 '+(185-6*k)+' 234 '+(78-k*3)+'T550 '+(109-k*5)+'" stroke="'+(k<11?'#53ffc4':'#87a4ff')+'" stroke-width="8" opacity="'+(.25-.009*k)+'" fill="none"/>'));
 out+=many(i===2?135:45,k=>'<circle class="spark" style="animation-delay:-'+rnd()*4+'s" cx="'+rnd()*480+'" cy="'+rnd()*151+'" fill="white" opacity="'+(.1+rnd()*.65)+'" r="'+(.3+rnd()*.95)+'"/>');
 let disk='<circle cx="'+x+'" cy="'+y+'" r="142" fill="'+url('light')+'"/><circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+url('sun')+'"/>';
 if(i===0)disk+='<path d="M'+(x-37)+' '+(y-28)+'l37 28 39 -33" stroke="'+land+'" stroke-width="6" stroke-linecap="round" fill="none"/><circle cx="'+x+'" cy="'+y+'" r="6" fill="'+land+'"/>';
 if(i===2)disk+='<g transform="translate('+x+' '+y+') rotate(-19)"><path d="M-60 -12 C-173 1 -58 28 41 13 Q154 -5 60 -12 Q130 -5 39 5 C-55 18 -137 4 -60 -12" fill="#ffe1ce"/><path d="M-60 -16 C-207 3 -32 45 97 6 Q133 -9 60 -16" fill="none" stroke="#f4b4ff" stroke-width="2"/></g>';
 if(city)disk+=many(7,k=>'<rect x="'+(x-r)+'" y="'+(y+k*8)+'" width="'+(r*2)+'" height="'+(1+k*.6)+'" fill="'+sky+'"/>');
 out+=group(i===2?'planet':'disk',disk);
 if([0,4,9,7].includes(i))out+=group('clouds',many(12,k=>'<rect rx="4" x="'+(-60+rnd()*500)+'" y="'+(50+rnd()*96)+'" width="'+(20+rnd()*100)+'" height="'+(1+rnd()*4)+'" fill="#fff1d2" opacity=".19"/>'));
 if(i===2){
 out+=many(3,k=>'<path class="meteor" style="animation-delay:-'+k*2+'s" d="M'+(180+k*150)+' '+k*25+'l-85 45 3 0Z" fill="#fff"/>')+many(8,k=>'<circle cx="'+rnd()*480+'" cy="'+(180+rnd()*60)+'" r="'+(3+rnd()*8)+'" fill="'+land+'" opacity=".65"/>')
 }else if(city){
 for(let layer=0;layer<2;layer++)out+=many(34,k=>{
 const xx=k*15,h=20+Math.floor((.45+Math.abs(k-16)/20)*rnd()*100),yy=192-h;
 return '<g opacity="'+(layer?1:.42)+'"><rect x="'+xx+'" y="'+yy+'" width="18" height="'+h+'" fill="'+land+'"/><path stroke="'+a+'" stroke-width="1" d="M'+xx+' '+yy+'h15"/>'+many(Math.floor(h/7),n=>'<rect class="neon" x="'+(xx+3+Math.floor(rnd()*3)*4)+'" y="'+(yy+n*7+3)+'" width="3" height="3" fill="'+(n%2?a:sun)+'" opacity="'+rnd()+'" style="animation-delay:-'+rnd()*6+'s"/>')+'</g>'});
 out+=path('M0 187H480V240H0Z',land);
 if(i===3)out+=path('M217 184H263L435 240H43Z','#393063')+'<path d="M217 184L43 240M263 184L435 240" stroke="'+a+'" stroke-width="3"/><path class="road" stroke="#fff1be" d="M240 184v56" stroke-width="4" stroke-dasharray="8 8"/>'+many(30,k=>'<path class="rain" style="animation-delay:-'+rnd()*2+'s" stroke="#89cfff" opacity=".4" d="M'+rnd()*520+' '+rnd()*240+'l-6 15"/>')
 }else if(i===6){
 out+=path('M0 154H480V240H0Z',land)+many(40,k=>'<rect class="ripple" style="animation-delay:-'+rnd()*4+'s" x="'+rnd()*460+'" y="'+(155+rnd()*80)+'" height="2" width="'+(12+rnd()*44)+'" fill="'+(k%2?sun:a)+'" opacity=".38"/>');
 }else{
 for(let k=0;k<3;k++){
 const soft=[1,8,11].includes(i);
 let ridge='M-10 220';for(let j=0;j<=10;j++){let yy=155+k*27-rnd()*35;
 ridge+=soft?' Q'+(j*60-30)+' '+(yy-35)+' '+j*60+' '+yy:' L'+j*52+' '+yy}
 out+=path(ridge+'V250H-10Z',land,[.37,.64,1][k])
 }
 if([4,5,7].includes(i))out+=many(54,k=>'<g transform="translate('+k*9+' 214) scale('+(rnd()*1.3+.3)+')">'+path('M-12 0L-6 -15H-10L-5 -24H-7L0 -43L7 -24H5L10 -15H6L12 0Z',land)+'</g>');
 if(i===1){
 out+='<path d="M-5 5Q64 68 184 47M45 37Q120 28 153 0M487 6Q408 70 379 89M422 46L358 43" fill="none" stroke="'+land+'" stroke-width="7"/>';
 out+=many(104,k=>'<circle fill="'+['#f5a1c9','#ffdeeb','#bd5d91'][k%3]+'" cx="'+(k%2?rnd()*175:365+rnd()*120)+'" cy="'+(rnd()*64)+'" r="'+(rnd()*6+2)+'"/>')
 }
 if(i===11)out+=many(90,k=>'<ellipse cx="'+rnd()*480+'" cy="'+(194+rnd()*54)+'" rx="3" ry="'+(rnd()*9+4)+'" fill="'+(k%2?a:sky)+'" opacity=".75"/>')
 if(i===4||i===1||i===8)out+=many(45,k=>'<g class="fall" style="animation-delay:-'+rnd()*9+'s;animation-duration:'+(3+rnd()*6)+'s"><ellipse cx="'+rnd()*520+'" cy="0" rx="'+(i===1?4:1.6)+'" ry="2" fill="'+(i===1?'#ffc6e0':i===8?'#ffd88a':'white')+'" opacity=".85"/></g>');
 }
 return '<svg class="scene s'+i+'" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'+out+'</svg>';
}

loc312('', 'Fajranto|Cherry blossom|Space|Night Drive|Winter|Aurora|Ocean|Pine valley|Dunes|Blue hour|Neon city|Lavender','Fajranto|Сакура|Космос|Night Drive|Зима|Сяйво|Океан|Соснова долина|Дюни|Синя година|Неонове місто|Лаванда').split('|').forEach((v,i)=>{if(v)themes[i][0]=v});
const default32={theme:-1,size32:100,dim:34,glass:82,blur:0,motion:'1',paper:'off',ending:'full',seconds:'5'};
let classicDraft=false,classic=true,marks={},theme=0,photoURL='',timer32,cap=26,kind=1,raf32;
const title32=loc312('Fajrant!','Clock Out!','Шабаш!');
$('word32').textContent=title32;
$('add').setAttribute('aria-label',title32+' · '+$('add').getAttribute('aria-label'));
const kinds=loc312('Bez oznaczenia|Wolne|Urlop|L4|Święto','Clear|Day off|Vacation|Sick leave|Holiday','Очистити|Вихідний|Відпустка|Лікарняний|Свято').split('|');
const byMonth=k=>state.rows.flatMap(parts).filter(p=>p.d.startsWith(k));
function valid32(l){
 const f=l.fx32,m=l.marks32;
 return (l.wall32===undefined||(typeof l.wall32==='string'&&l.wall32.length<2000000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(l.wall32)))&&
 (m===undefined||(m&&typeof m==='object'&&!Array.isArray(m)&&Object.entries(m).every(([d,v])=>validDate(d)&&[1,2,3,4].includes(v))))&&
 (l.quota32===undefined||integer(l.quota32,366))&&
 (f===undefined||(f&&Object.keys(f).every(k=>Object.hasOwn(default32,k))&&(f.theme===-1||integer(f.theme,11))&&integer(f.size32,130)&&f.size32>=85&&integer(f.dim,90)&&integer(f.glass,100)&&f.glass>=58&&integer(f.blur,16)&&['0','1','2'].includes(f.motion)&&['auto','off','own',...themes.map((_,i)=>String(i))].includes(f.paper)&&['full','simple','off'].includes(f.ending)&&['0','3','5','10'].includes(f.seconds)))
}
function apply32(l){
 const f=l.fx32||default32;
 classic=f.theme===-1;theme=classic?([0,1,3,9,10,1,7,10,6,0,4,8,7,1,6,8,2,9,0,9,8,5,4,7,6,2][l.art]||0):f.theme;
 marks={...l.marks32};cap=l.quota32??26;photoURL=l.wall32||'';
 for(const key of Object.keys(default32))if(key!=='theme')$(key).value=f[key];
 paint32();
}
$('studioBtn').onclick=()=>{apply32(look());pane32('themes');$('studio').showModal();$('studio').scrollTop=0};
$('classic32').onclick=()=>{classicDraft=true;apply32({...look(),fx32:{...read32(),theme:-1}})};
function read32(){
 const f={theme:classic?-1:theme};
 for(const [key,v] of Object.entries(default32))if(key!=='theme')f[key]=typeof v==='number'?+$(key).value:$(key).value;
 return f
}
$('done32').onclick=()=>{
 if($('paper').value==='own'&&!photoURL)return $('upload').click();
 if(look().art===9&&!photo)return alert(loc312("Wybierz zdjęcie motywu.","Select a theme photo.","Вибери фото для теми."));
 save({look:{...look(),fx32:read32(),wall32:photoURL||undefined}},$('studio'))
};
$('studio').onclose=()=>{if($('prefs').open)appearance(look());else appearance(state.look)};
$('upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 const url=URL.createObjectURL(file),img=new Image();img.src=url;
 try{
 await img.decode();if(!$('studio').open)return;
 const c=document.createElement('canvas'),s=Math.min(1,1400/Math.max(img.width,img.height));c.width=Math.max(1,img.width*s);c.height=Math.max(1,img.height*s);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.78);
 if(data.length>=2000000)throw Error();photoURL=data;$('paper').value='own';wallpaper()
 }catch{alert(loc312('Wybierz mniejsze zdjęcie.','Choose a smaller photo.','Вибери менше фото.'))}finally{URL.revokeObjectURL(url)}
};
$('reset32').onclick=()=>{classicDraft=true;apply32({...look(),fx32:default32,wall32:undefined})};
const dateLabel=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'long',year:'numeric'});
function decorate(){
 for(const b of $('grid').querySelectorAll('button')){
 const d=selected.slice(0,8)+pad(b.textContent);
 const k=days[d]?5:marks[d]||0;
 b.dataset.k=k;
 if(k&&k!==5)b.setAttribute('aria-label',d+' · '+kinds[k])
 }
 $('mark').textContent=Number(selected.slice(-2))+' '+date(selected).toLocaleString(appLang312,{month:'short'})+'  ·  '+(days[selected]?loc312('Praca','Work','Робота'):kinds[marks[selected]]||loc312('Oznacz dzień','Mark day','Позначити день'))+'   ›';
 $('legend').innerHTML=[loc312('Praca','Work','Робота'),...kinds.slice(1)].map((t,k)=>'<span data-k="'+(k||5)+'">'+t+'</span>').join('');
}
function openMark(){
 kind=marks[selected]||1;
 $('quota').value=cap;
 $('dFrom').value=$('dTo').value=selected;drawChoices();$('absence').showModal()
}
function drawChoices(){
 $('choices').innerHTML=[1,2,3,4,0].map(k=>'<button type="button" aria-pressed="'+(kind===k)+'" data-k="'+k+'">'+kinds[k]+'</button>').join('');
 for(const b of $('choices').children)b.onclick=()=>{kind=+b.dataset.k;drawChoices()};
 const yr=$('dFrom').value.slice(0,4);const n=Object.keys(marks).filter(d=>d.startsWith(yr)&&marks[d]===2).length;
 $('balance').textContent=kinds[2]+' · '+yr+' · '+n+' / '+Number($('quota').value);
}
$('dFrom').onchange=()=>{if($('dFrom').value>$('dTo').value)$('dTo').value=$('dFrom').value;drawChoices()};
$('quota').oninput=drawChoices;
$('mark').onclick=openMark;
$('absenceForm').onsubmit=e=>{
 e.preventDefault();const start=$('dFrom').value,end=$('dTo').value;
 if(end<start||offset(end)-offset(start)>365*1440)return alert(loc312('Wybierz zakres od 1 do 366 dni.','Select 1–366 days.','Вибери від 1 до 366 днів.'));
 const worked=new Set(state.rows.flatMap(parts).map(p=>p.d));
 const draftMarks={...marks};let count=0;
 for(let d=start;d<=end;d=move(d,1)){
 if(worked.has(d))continue;
 if(kind)draftMarks[d]=kind;else delete draftMarks[d];count++;
 }
 if(!count)return alert(loc312('W tym okresie są już zapisane godziny. Wybierz inny dzień.','Hours already recorded. Choose another day.','Години вже записано. Вибери інший день.'));
 save({look:{...state.look,marks32:draftMarks,quota32:+$('quota').value}},$('absence'),start)
};
const sorted=themes.map((_,k)=>k).sort((a,b)=>themes[a][0].localeCompare(themes[b][0],appLang312));
$('paper').add(new Option(loc312('Dopasuj do motywu','Match theme','Як у темі'),'auto'));
$('paper').add(new Option(loc312('Bez tapety','No wallpaper','Без шпалер'),'off'));
for(const k of sorted){
 const b=document.createElement('button');b.dataset.theme=k;
 b.innerHTML=scene(k)+'<span>'+themes[k][0]+'</span>';b.onclick=()=>{classic=false;theme=k;paint32()};$('tiles').append(b);
 $('paper').add(new Option(themes[k][0],k))
}
$('paper').add(new Option(loc312('Własne zdjęcie','Custom photo','Власне фото'),'own'));
function wallpaper(){
 const paper=$('paper').value,wall=$('wall');
 document.body.dataset.wall=paper==='off'?'0':'1';wall.style.backgroundImage='none';
 if(paper==='own'&&!photoURL){wall.innerHTML='';document.body.dataset.wall='0';return}
 if(paper==='own'&&photoURL){wall.innerHTML='';wall.style.backgroundImage='url("'+photoURL+'")'}
 else wall.innerHTML=paper==='off'?'':scene(paper==='auto'||paper==='own'?theme:+paper,'wall');
}
function adjust32(){
 const root=document.documentElement;
 const set=(name,value)=>root.style.setProperty(name,value);
 for(const id of ['size32','dim','glass','blur']){
 const el=$(id);el.previousElementSibling.textContent=el.value+(id==='blur'?' px':'%')
 }
 set('--sz',$('size32').value/100);set('--dim',$('dim').value/100);set('--glass',$('glass').value+'%');set('--blur',$('blur').value+'px');
 document.body.dataset.motion=$('motion').value;
 $('seconds').disabled=$('ending').value==='off'
}
function paint32(){
 const [name,a,dark,sky,sun,land]=themes[theme],st=document.body.style;
 document.body.dataset.fx=classic?'0':'1';document.body.dataset.wall=$('paper').value==='off'?'0':'1';
 for(const id of ['finish','studio']){const d=$(id).style;d.setProperty('--a',a);d.setProperty('--on','#160d20')}
 $('classic32').setAttribute('aria-pressed',String(classic));
 for(const [k,v] of Object.entries({'--base':land,'--hue':sky,'--sky32':dark,'--hot':sun}))st.setProperty(k,v);
 $('banner').innerHTML=classic?'':scene(theme,'card');
 $('orb').innerHTML='<svg viewBox="0 0 42 36"><circle cx="21" cy="17" r="13" fill="'+sun+'"/><path d="M12 11l9 7 9-8" fill="none" stroke="'+land+'" stroke-width="2.6" stroke-linecap="round"/><path d="M0 25L9 19L22 26L32 20L42 25V36H0Z" fill="'+sky+'"/><path d="M0 29L15 25L24 30L36 24L42 29V36H0Z" fill="'+land+'"/></svg>';
 $('sample32').innerHTML=scene(theme,'card')+'<b>'+name+'</b>';
 for(const b of $('tiles').children)b.setAttribute('aria-pressed',String(!classic&&+b.dataset.theme===theme));
 wallpaper();adjust32()
}
function pane32(k){
 for(const b of document.querySelectorAll('[data-pane]')){
 const on=b.dataset.pane===k;b.setAttribute('aria-pressed',String(on));$(b.dataset.pane).hidden=!on;
 }
 $('studio').scrollTop=0
}
for(const b of document.querySelectorAll('[data-pane]'))b.onclick=()=>pane32(b.dataset.pane);
$('studio').oninput=adjust32;
$('paper').onchange=()=>{wallpaper();if($('paper').value==='own'&&!photoURL)$('upload').click()};
$('uploadBtn').onclick=()=>$('upload').click();
function finish32(sample){
 const mode=$('ending').value;
 if(mode==='off'&&!sample)return;
 const dialog=$('finish'),full=mode==='full'&&!reduced.matches;
 const entries=days[selected]||[],fallback=sample&&!entries.length;
 const sum=k=>entries.reduce((n,p)=>n+p[k],0);
 const m=fallback?510:sum('n'),pay=fallback?29750:sum('pay'),tips=fallback?4200:sum('tip');
 const key=period3(),goal=state.look.goals?.[key]?.pay||0,total=byMonth(key).reduce((n,p)=>n+p.pay,0)+(fallback?pay:0),pct=goal?Math.round(total*100/goal):0;
 dialog.className=full?'animated':'still';
 $('finalArt').innerHTML=scene(theme,'finish');
 $('finalBody').innerHTML='<div class="overline">'+(sample?loc312('PODGLĄD  ·  ','PREVIEW  ·  ','ПЕРЕГЛЯД  ·  '):'')+dateLabel(selected)+'</div><h1>'+title32+'</h1><div class="receipt"><span>'+loc312('Na rękę bez napiwków','Take-home pay excluding tips','На руки без чайових')+'</span><strong id="earned"></strong><div class="row"><span>'+loc312('Czas pracy','Hours','Час роботи')+'</span><b>'+duration(m)+'</b></div><div class="row"><span>'+loc312('Napiwki','Tips','Чайові')+'</span><b>'+money(tips)+'</b></div>'+(goal&&active3('goal')&&active3('goals')&&!masked?'<div class="row"><span>'+loc312('Cel miesięczny','Monthly goal','Місячна ціль')+'</span><b>'+pct+'%</b></div><div class="trail"><i style="width:'+Math.min(100,pct)+'%"></i></div>':'')+'</div><button class="primary">OK</button>';
 dialog.showModal();dialog.scrollTop=0;
 const t0=performance.now();
 function step(t){
 const ratio=full&&!masked?Math.min(1,Math.max(0,(t-t0)/1300)):1;
 $('earned').textContent=money(Math.round(pay*(1-(1-ratio)**3)));
 if(ratio<1)raf32=requestAnimationFrame(step);
 }
 step(t0);const delay=parseInt($('seconds').value);
 if(delay)timer32=setTimeout(()=>dialog.close(),delay*1000)
}
$('finish').onclick=()=>$('finish').close();
$('finish').onclose=()=>{clearTimeout(timer32);cancelAnimationFrame(raf32)};
$('try32').onclick=()=>finish32(true);
