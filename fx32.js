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
 if(i>=13&&i<=21)return scene152(i,format);
 if(i>=37&&i<=49)return G31.art(i+26,format);if(i===1||i>=50)return G31.art(i+26,format);if(i>=24)return sky01(i-24,format);if(i>=12)return art33(i-12);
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
const fresh=[
['Gdańsk · Motława','#ffd397','#14233d','#cf6a63','#ffce83','#102036'],
['Crimson Circuit','#ff8276','#170f21','#8d2530','#ff5e39','#1c111b'],
['Emerald Arena','#63efb5','#023431','#12ab73','#e0ffed','#032b21'],
['Royal Arena','#ffe19d','#112054','#7261d4','#fff3c9','#111937'],
['Sunset Boulevard','#ffabde','#372058','#f4508d','#ffe27d','#28133d'],
['Celestial Pact','#8ee9ff','#102343','#4455a7','#ffd796','#0d172e'],
['Verdant Pulse','#c4ff65','#281744','#5c7338','#c5ff5a','#161426'],
['Prism Network','#ff9393','#0e244c','#bc304a','#ffdfdf','#121935'],
['Velvet Stage','#ff99bf','#270c2a','#bb1549','#ffdeba','#200c1c'],
['Winter Grove','#cdff69','#193727','#668636','#eeff8d','#102a23'],
['Święta · Pierwszy śnieg','#ffdf9a','#13263c','#4d7694','#fff7cd','#0c2036'],
['Święta · Złote lampki','#ffdb84','#2c0f1d','#b72d35','#ffeb98','#360f19']
]
function art33(n){
 const [,a,d,b,s,l]=fresh[n],id='n'+(++uid32)
 const m=(k,fn)=>Array.from({length:k},(_,i)=>fn(i)).join('')
 const G=(x,y,r,v)=>'<g transform="translate('+x+' '+y+') scale('+r+')">'+v+'</g>'
 const path=(v,c=l,z='')=>'<path fill="'+c+'" d="'+v+'" '+z+'/>'
 const line=(v,c=a,w=2,z='')=>path(v,'none','stroke="'+c+'" stroke-width="'+w+'" '+z)
 const dot=(x,y,r,c=s,z='')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+c+'" '+z+'/>'
 const rect=(x,y,w,h,c=l,z='')=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" fill="'+c+'" '+z+'/>'
 const woods=path('M-3 0V-12H-27L-14 -34H-21L-9 -52H-16L0 -84L16 -52H9L21 -34H14L27 -12H3V0Z')
 let v='<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+d+'"/><stop offset=".76" stop-color="'+b+'"/></linearGradient></defs>'+rect(0,0,480,240,'url(#'+id+')')
 const stars=m(35,i=>dot(i*239%480,i*73%147,1+i%3*.45,s,'class="spark" style="animation-delay:-'+i*.34+'s"'))
 const skyline=m(24,i=>G(20*i,184,1,rect(0,-25-i*37%72,20,108)+m(4,j=>rect(5+j%2*8,-20-i*37%72+Math.floor(j/2)*10,3,5,a))))
 if(n===0){
 v+=stars+dot(372,95,57)+m(13,i=>G(i*41,169,.98,path('M0 0V-54L20 -82L40 -54V0Z',i%2?d:'#512f40')+m(6,j=>rect(6+j%3*11,-45+20*Math.floor(j/3),5,11,j%3?s:b))))
 v+=G(325,174,1,rect(-39,-81,36,81,'#843631')+rect(36,-81,36,81,'#843631')+path('M-44 -81L-20 -103L4 -81H-44M30 -81L54 -103L78 -81Z')+path('M-15 0V-69L-40 -76V-103H-48L-28 -126H40L63 -107H55V-73L31 -63V0Z')+rect(0,-42,16,42,b)+line('M-34 -99H48M-31 -86H48','#9a6756',3))
 v+=rect(0,172,480,68)+m(43,i=>rect(17*i%473,175+i*19%64,11+i%6*5,2,i%3?s:b,'class="water" style="animation-delay:-'+i/4+'s"'))
 }else if(n===1){
 v+=m(10,i=>line('M0 '+(52+i*12)+'l480 -38',i%3?b:a,2,'class="fast"'))+G(375,46,.8,m(32,i=>rect(i%8*13,Math.floor(i/8)*13,13,13,(i+Math.floor(i/8))%2?'#ddd':l)))+rect(0,180,480,60)
 v+=G(329,162,.88,path('M-143 22H146V30H-143Z','#eee')+path('M-120 12L-16 -9L21 -40H51L78 -9H111V-39H132V21H-126Z',s)+rect(93,-48,50,10)+path('M-13 6H69L47 18H-43Z','#fff')+m(2,i=>dot(i?88:-78,11,i?31:26,'#090a0f','stroke="#aaa" stroke-width="2"')+dot(i?88:-78,11,13,'#31303a','stroke="'+s+'" stroke-width="3"')))
 }else if(n===2||n===3){
 v+=stars+m(2,i=>G(i?423:225,66,1,line('M0 0V88',l,5)+m(10,j=>dot(j%5*9-18,9*Math.floor(j/5),4,'#fff','class="spark"'))))
 v+=path('M0 75Q265 195 480 78V240H0Z')+m(90,i=>dot(i*293%480,141+i*17%42,2,i%2?a:'#fff'))+path('M0 172Q230 193 480 172V240H0Z',n===2?'#096945':'#283a72')+line('M0 200H480M360 180V240','#ffffff80',2)
 v+=G(343,132,1,dot(0,0,44,'#fff','stroke="'+a+'" stroke-width="4"')+m(5,i=>path('M0 -43L12 -28L0 -16L-12 -28Z',d,'transform="rotate('+72*i+')"'))+path('M0 -18L17 -5L10 15H-10L-17 -5Z',d))
 if(n===3)v+=G(343,72,1,path('M-30 -21L-11 -7L0 -30L11 -7L30 -21L22 4H-22Z',s))
 v+=m(23,i=>rect(180+i*61%300,-12,4,10,i%2?a:'#fff','class="fall" style="animation-delay:-'+i*.41+'s"'))
 }else if(n===4){
 v+=dot(340,103,71)+m(8,i=>rect(260,104+i*9,155,2+i*.6,b))+skyline+rect(0,190,480,50)
 const palm=path('M-5 160Q13 60 0 0Q24 62 8 160Z')+m(8,i=>path('M0 0Q44 -35 73 12Q42 -6 0 5Z',l,'transform="rotate('+(i*29-98)+')"'))
 v+=G(413,53,1.1,palm)+G(252,103,.74,palm)+line('M0 197H480M30 219H430',a,3,'class="fast"')
 }else if(n===5||n===6||n===7){
 v+=stars+(n===6?'':skyline)
 v+=G(348,111,1,n===5?dot(0,0,76,'none','stroke="'+a+'" stroke-width="6" stroke-dasharray="65 15" class="spin"')+m(6,i=>path('M0 -60L16 -16L0 -3L-16 -16Z',i%2?s:a,'transform="rotate('+i*60+')"')):n===6?m(14,i=>path('M0 0L-18 -64L4 -109L-8 -46L24 -28Z',i%2?'#487e2f':a,'transform="rotate('+i*26+')"'))+dot(0,0,33,s,'class="pulse"'):m(12,i=>line('M0 0V-220'+m(6,j=>'M0 -'+(20+j*23)+'q3 10 '+(10+j*11.5)+' '+(3+j*3)),s,1.6,'transform="rotate('+i*30+')"'))+dot(0,0,10,'#ff3344','class="pulse"'))
 }else if(n===8){
 v+=m(5,i=>path('M'+(210+66*i)+' 0L'+(270+i*21)+' 190h80Z','#fff3','class="pulse"'))+m(65,i=>rect(8*i,220-i*53%70,5,80,a,'class="spark" style="animation-delay:-'+i*.16+'s"'))
 v+=G(343,85,1,line('M0 25V91Q5 116 55 95',s,6)+path('M-19 0H19L8 85H-8Z',s)+dot(0,-10,31,l,'stroke="'+s+'" stroke-width="5"')+m(5,i=>line('M-21 '+(-27+i*8)+'h42',s,3)))
 }else{
 v+=dot(400,82,42)+m(15,i=>G(i*35,214,.55+i*43%10/11,woods))+path('M0 194Q215 163 312 195T480 174V240H0Z',n===10?'#edf7ff':l)
 if(n!==10)v+=G(341,202,1.92,woods+m(12,i=>dot((i%3-1)*(5+i),-57+i*4,2.4,i%2?'#ff6464':s,'class="spark" style="animation-delay:-'+i/2+'s"'))+dot(0,-84,5))
 if(n===9)v+=G(397,142,1,rect(0,0,46,46,'#b52e42')+rect(19,0,8,46,s)+rect(-3,6,52,7,s))
 v+=m(48,i=>dot(i*257%545,-4,1+i%3,'#fff','class="fall" style="animation-delay:-'+i*.37+'s"'))
 if(n===11)v+=line('M0 8Q220 104 480 15',l,4)+m(19,i=>dot(25*i,10+44*Math.sin(i/19*Math.PI),6,i%2?s:'#ff8484','class="spark" style="animation-delay:-'+i*.3+'s"'))
 }
 return '<svg class="scene" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice">'+v+'</svg>'
}

const names33=loc312('Gdańsk · Motława|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|Święta · Pierwszy śnieg|Święta · Złote lampki','Gdańsk · Motława|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|Christmas · First snow|Christmas · Golden lights','Гданськ · Мотлава|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|Різдво · Перший сніг|Різдво · Золоті вогні').split('|');
fresh.forEach((v,i)=>{v[0]=names33[i];themes.push(v)});
const default32={theme:-1,size32:100,dim:34,glass:82,blur:0,motion:'1',paper:'auto',ending:'full',seconds:'5'};
let classicDraft=false,classic=true,marks={},theme=0,photoURL='',timer32,cap=26,kind=1,raf32;
const title32=loc312('Fajrant!','Clock Out!','Шабаш!');
$('word32').textContent=title32;
$('add').setAttribute('aria-label',title32+' · '+$('add').getAttribute('aria-label'));
const kinds=loc312('Bez oznaczenia|Wolne|Urlop|L4|Święto','Clear|Day off|Vacation|Sick leave|Holiday','Очистити|Вихідний|Відпустка|Лікарняний|Свято').split('|');
const byMonth=k=>state.rows.flatMap(parts).filter(p=>p.d.startsWith(k));
function valid32(l){
 const f=l.fx32,m=l.marks32;
 return Fit032.valid(l.frames032)&&(l.fav33===undefined||(Array.isArray(l.fav33)&&l.fav33.length<=119&&l.fav33.every(i=>integer(i,118))))&& (l.wall32===undefined||(typeof l.wall32==='string'&&l.wall32.length<2000000&&/^data:image\/jpeg;base64,[a-zA-Z0-9+/]+=*$/.test(l.wall32)))&&
 (m===undefined||(m&&typeof m==='object'&&!Array.isArray(m)&&Object.entries(m).every(([d,v])=>validDate(d)&&[1,2,3,4].includes(v))))&&
 (l.quota32===undefined||integer(l.quota32,366))&&(l.leave119===undefined||typeof Leave119!=='undefined'&&Leave119.valid(l.leave119))&&
 (f===undefined||(f&&Object.keys(f).every(k=>Object.hasOwn(default32,k))&&(f.theme===-1||integer(f.theme,92))&&integer(f.size32,130)&&f.size32>=85&&integer(f.dim,90)&&integer(f.glass,100)&&f.glass>=58&&integer(f.blur,16)&&['0','1','2'].includes(f.motion)&&['auto','off','own',...Array.from({length:26},(_,j)=>'a'+j),...themes.map((_,i)=>String(i))].includes(f.paper)&&['full','simple','off'].includes(f.ending)&&['0','3','5','10'].includes(f.seconds)))
}
function apply32(l){
 Fit032.load(l);
 const f={...default32,...l.fx32};
 classic=f.theme===-1;theme=classic?([0,1,3,9,10,1,7,10,6,0,4,8,7,1,6,8,2,9,0,9,8,5,4,7,6,2][l.art]||0):f.theme;
 marks={...l.marks32};cap=l.quota32??26;photoURL=l.wall32||'';
 for(const key of Object.keys(default32))if(key!=='theme')$(key).value=f[key];
 paint32();
}
function read32(){
 const f={theme:classic?-1:theme};
 for(const [key,v] of Object.entries(default32))if(key!=='theme')f[key]=typeof v==='number'?+$(key).value:$(key).value;
 if(f.motion==='eco')f.motion='1';
 return f
}
$('upload').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;e.target.value='';
 const url=URL.createObjectURL(file),img=new Image();img.src=url;
 try{
 await img.decode();if(!$('studio').open)return;
 const c=document.createElement('canvas'),s=Math.min(1,1400/Math.max(img.width,img.height));c.width=Math.max(1,img.width*s);c.height=Math.max(1,img.height*s);
 c.getContext('2d').drawImage(img,0,0,c.width,c.height);const data=c.toDataURL('image/jpeg',.78);
 if(data.length>=2000000)throw Error();photoURL=data;$('paper').value='own';refresh33()
 }catch{alert(loc312('Wybierz mniejsze zdjęcie.','Choose a smaller photo.','Вибери менше фото.'))}finally{URL.revokeObjectURL(url)}
};
const dateLabel=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'long',year:'numeric'});
function decorate(){
 for(const b of $('grid').querySelectorAll('button')){
 const d=selected.slice(0,8)+pad(b.textContent);
 const partial=marks[d]===2&&typeof Leave121!=='undefined'&&Leave121.partial?.(window.Work30?.work(),d);const k=marks[d]===3?3:partial?2:days[d]?5:marks[d]||0;
 const conflict276=String(!!days[d]&&k===3);
 if(b.dataset.l4105Conflict!==conflict276)b.dataset.l4105Conflict=conflict276;
 if(b.dataset.k!==String(k))b.dataset.k=k;
 const label276=d+(k===5?loc312(' — praca',' — work',' — робота'):k?' · '+kinds[k]+(days[d]&&(k===3||partial)?loc312(' · praca',' · work',' · робота'):''):'');
 if(b.getAttribute('aria-label')!==label276)b.setAttribute('aria-label',label276)
 }
 $('mark').textContent=Number(selected.slice(-2))+' '+(decorate.month276??=new Intl.DateTimeFormat(appLang312,{month:'short'})).format(date(selected))+'  ·  '+(marks[selected]===2&&typeof Leave121!=='undefined'&&Leave121.partial?.(window.Work30?.work(),selected)?loc312('Urlop częściowy','Partial leave','Часткова відпустка')+(days[selected]?loc312(' · praca',' · work',' · робота'):''):marks[selected]===3?'L4'+(days[selected]?loc312(' · praca',' · work',' · робота'):''):days[selected]?loc312('Praca','Work','Робота'):(marks[selected]===2&&typeof Leave121!=='undefined'&&typeof leaveLabels121!=='undefined'&&window.Work30?.work()?loc312(...leaveLabels121[Leave121.meta(window.Work30.work(),selected).type]):kinds[marks[selected]])||loc312('Oznacz dzień','Mark day','Позначити день'))+'   ›';
 const legend276=[loc312('Praca','Work','Робота'),...kinds.slice(1)].map((t,k)=>'<span data-k="'+(k||5)+'">'+t+'</span>').join('');
 if($('legend').last276!==legend276||!$('legend').childElementCount){$('legend').innerHTML=legend276;$('legend').last276=legend276}
}
let absenceRev119=-1,absenceYear119='',absenceSource119,absenceWorked119;
function leaveWorked119(){if(absenceSource119!==state){absenceSource119=state;absenceWorked119=new Set(state.rows.flatMap(parts).map(p=>p.d))}return absenceWorked119}
function leaveText119(pl,en,ua){return loc312(pl,en,ua)}
function openMark(forceLeave=false){
 if(!window.Work30?.absences264||window.Hub60?.safe||marks[selected]===4)return advanced264(forceLeave);
 Work30.absences264(forceLeave===true)
}
function advanced264(forceLeave=false){
 if(forceLeave!==true&&marks[selected]===3&&window.L4105){window.L4105.open(selected);return}
 kind=forceLeave===true?2:marks[selected]||1;
 absenceRev119=state.rev;absenceYear119='';leaveYear121='';leaveDate121='';$('leaveMode119').value='all';
 $('dFrom').value=$('dTo').value=selected;window.DateRoll667?.refresh($('dFrom'));window.DateRoll667?.refresh($('dTo'));drawChoices();$('absence').showModal()
}
function leaveDraft119(){
 return {base:Number($('quota').value),carry:Number($('carry119').value)}
}
function leaveLook119(){
 const q=leaveDraft119();if(!Leave119.quotaOK(q.base)||!Leave119.quotaOK(q.carry)||!Leave119.yearOK(absenceYear119)||$('quota').value===''||$('carry119').value==='')return null;
 const old=Leave119.config(state.look,absenceYear119);
 return old.base===q.base&&old.carry===q.carry?state.look:{...state.look,leave119:{...state.look.leave119,[absenceYear119]:q}}
}
function leavePlan119(){
 return Leave119.preview({marks:state.look.marks32||{},start:$('dFrom').value,end:$('dTo').value,kind,mode:$('leaveMode119').value,plans:window.Work30?.work().plans||[],worked:leaveWorked119()})
}
// Preserve the existing form and theme; new controls extend its data only.
let leaveYear121='',leaveDate121='';
const leaveLabels121={annual:['Wypoczynkowy','Annual leave','Щорічна відпустка'],demand:['Na żądanie','On demand','На вимогу'],care:['Opiekuńczy (bezpłatny)','Carer’s leave (unpaid)','Догляд (неоплачуваний)'],unpaid:['Bezpłatny','Unpaid leave','Неоплачувана відпустка'],occasion:['Okolicznościowy','Special occasion','За сімейними обставинами'],force:['Siła wyższa','Force majeure','Форс-мажор'],child:['Opieka nad dzieckiem','Childcare time off','Догляд за дитиною'],other:['Inny uzgodniony','Other agreed leave','Інша погоджена відпустка']};
function leaveReady121(){return typeof Leave121!=='undefined'&&typeof Leave120!=='undefined'&&!!window.Work30?.work()&&!!$('leaveType121')}
function leaveFormat121(n,h){return h?(n<0?'−':'')+duration(Math.abs(n)):String(n)}
function leaveWorkDraft121(){
 const w=window.Work30.work(),c=Leave121.cfg(w),y=absenceYear119,years={...c.years};
 if($('leaveUnit121').checked){const a=$('leaveBase121').value,b=$('leaveCarry121').value;if(a===''||b==='')return null;years[y]={base:Math.round(Number(a)*60),carry:Math.round(Number(b)*60)}}else{if(Object.entries(c.dates).some(([d,v])=>d.startsWith(y+'-')&&v.partial))return null;delete years[y]}
 const v={...c,years};return Leave121.valid(v)?{...w,leave121:v}:null
}
function leaveTypeDraft121(w,p){
 if(!p||p.error||kind!==2)return {work:w,changed:0,cleared:0};
 const t=$('leaveType121').value,h=$('leaveHours121').value,minutes=h===''?0:Math.round(Number(h)*60);
 if(!Leave121.types.includes(t)||!Number.isInteger(minutes)||minutes<0||minutes>1440||h!==''&&!minutes)return null;
 if(p.targets.some(d=>Leave121.partial?.(w,d)))return p.targets.every(d=>{const x=Leave121.meta(w,d);return x.partial&&x.type===t&&x.minutes===minutes})?{work:w,changed:0,cleared:0}:null;
 const plan=Leave120.schedule(w);if(minutes&&p.targets.some(d=>{const slot=plan.get(d);return slot&&!slot.ambiguous&&slot.minutes!==minutes}))return null;
 return Leave121.edit(w,p.next,p.targets,t,minutes)
}
function drawLeave121(p,look,now,yr){
 if(!leaveReady121())return;const T=leaveText119,w=window.Work30.work(),cfg=Leave121.cfg(w),q=cfg.years[yr],lq=Leave119.config(state.look,yr);
 const type=$('leaveType121'),hrs=$('leaveHours121');$('leaveTypeBox121').hidden=kind!==2;
 if(!type.options.length)for(const t of Leave121.types)type.add(new Option(T(...leaveLabels121[t]),t));
 if(leaveDate121!==$('dFrom').value){leaveDate121=$('dFrom').value;const m=Leave121.meta(w,leaveDate121);type.value=m.type;hrs.value=m.minutes?m.minutes/60:''}
 if(leaveYear121!==yr){leaveYear121=yr;$('leaveUnit121').checked=!!q;$('leaveBase121').value=(q?.base??lq.base*480)/60;$('leaveCarry121').value=(q?.carry??lq.carry*480)/60}
 $('leaveTypeLabel121').textContent=T('Rodzaj nieobecności','Leave type','Вид відсутності');$('leaveHoursLabel121').textContent=T('Godziny całego dnia (puste = grafik)','Full-day hours (blank = schedule)','Години повного дня (порожньо = графік)');
 $('leaveBalanceTitle121').textContent=T('Saldo godzinowe i zaległości','Hourly balance and carryover','Годинний баланс і залишок');$('leaveUnitLabel121').textContent=T('Rozliczaj pulę w godzinach','Track quota in hours','Облік ліміту в годинах');$('leaveBaseLabel121').textContent=T('Potwierdzona pula godzin w roku','Confirmed annual hours','Підтверджені години на рік');$('leaveCarryLabel121').textContent=T('Potwierdzone zaległe godziny','Confirmed carryover hours','Підтверджений залишок годин');
 const draft=leaveWorkDraft121(),schedule=Leave120.schedule(w),b=Leave121.balance(look||state.look,draft||w,yr,now,schedule),fmt=n=>leaveFormat121(n,b.hourly),total=fmt(b.total);
 $('balance').textContent=T('Pula: ','Quota: ','Ліміт: ')+total+' · '+T('Wykorzystane: ','Used: ','Використано: ')+fmt(b.used)+' · '+T('Planowane: ','Planned: ','Заплановано: ')+fmt(b.planned)+' · '+T('Pozostało: ','Remaining: ','Залишок: ')+fmt(b.left)+(b.unknown?' · '+T('Niepełne saldo, brak godzin: ','Incomplete balance, missing hours: ','Неповний баланс, брак годин: ')+b.unknown:'');
 $('leaveBase121').disabled=$('leaveCarry121').disabled=!$('leaveUnit121').checked;
 $('leaveBalance121').textContent=T('Zaległe pozostałe po wykorzystanych: ','Carryover remaining after used: ','Залишок після використаних: ')+fmt(b.carryLeft)+' · '+T('Po planach: ','After plans: ','Після планів: ')+fmt(b.carryAfterPlans);
 $('leaveKinds121').textContent=Leave121.types.filter(t=>b.byType[t].days).map(t=>T(...leaveLabels121[t])+': '+b.byType[t].days+' · '+duration(b.byType[t].minutes)+(b.byType[t].unknown?' ('+T('brak godzin: ','missing hours: ','брак годин: ')+b.byType[t].unknown+')':'')).join(' / ');
 $('leaveInfo121').textContent=T('Pula godzinowa wymaga potwierdzenia z kadr (domyślny podgląd: dzień = 8 h). Nieznane godziny nie są zerowym urlopem. Zaległe wykorzystujemy najpierw w ewidencji; nie wygasają automatycznie. Na żądanie wchodzi do puli wypoczynkowej, inne rodzaje osobno. Urlop częściowy: Moja praca → Czas pracy i urlopy.','Confirm the hourly quota with HR (initial preview: day = 8 h). Unknown hours are not zero leave. Carryover is used first in this tracker; it does not expire automatically. On-demand leave is part of annual leave; other types separate. Partial leave: My work → Working time and leave.','Підтвердьте години з кадрами (попередньо день = 8 год). Невідомі години не дорівнюють нулю. Залишок використовується першим і не зникає автоматично. На вимогу входить до щорічної відпустки, інші види окремо. Часткова відпустка: Моя робота → Робочий час і відпустки.');
 const carry=Leave121.carryProposal(state.look,w,yr,schedule),suggest=$('leaveCarrySuggest121');suggest.hidden=carry===null;suggest.textContent=T('Propozycja zaległości: ','Suggested carryover: ','Пропозиція залишку: ')+duration(carry||0);suggest.onclick=()=>{$('leaveUnit121').checked=true;$('leaveCarry121').value=carry/60;drawChoices()};
 if(kind===2&&!p.error&&draft&&look){const edit=leaveTypeDraft121(draft,p);const out=$('leavePreview119');if(!edit){out.textContent+=' · '+T('Sprawdź godziny całego dnia (muszą być zgodne z jednoznacznym grafikiem).','Check full-day hours (must match an unambiguous schedule).','Перевірте години повного дня (мають збігатися з графіком).');return}
 for(const y of new Set(p.targets.map(d=>d.slice(0,4)))){const a=Leave121.balance({...look,marks32:p.next},edit.work,y,now,schedule);out.textContent+=' · '+y+': '+T('pozostanie ','remaining ','залишок ')+leaveFormat121(a.left,a.hourly)+(a.unknown?' (+ '+a.unknown+' '+T('bez godzin','without hours','без годин')+')':'')}
 if(edit.cleared)out.textContent+=' · '+T('Zmiana usunie rozliczenia do ponownego potwierdzenia: ','Change clears settlements for reconfirmation: ','Зміна видалить розрахунки для повторного підтвердження: ')+edit.cleared;
 }
}
function drawChoices(){
 $('choices').innerHTML=[1,2,3,4,0].map(k=>'<button type="button" aria-pressed="'+(kind===k)+'" data-k="'+k+'">'+kinds[k]+'</button>').join('');
 for(const b of $('choices').children)b.onclick=()=>{kind=+b.dataset.k;if(kind===3&&window.L4105){const a=$('dFrom').value,z=$('dTo').value;$('absence').close();window.L4105.open(a,z);return}drawChoices()};
 const yr=$('dFrom').value.slice(0,4);if(!Leave119.yearOK(yr))return;
 if(yr!==absenceYear119){absenceYear119=yr;const q=Leave119.config(state.look,yr);$('quota').value=q.base;$('carry119').value=q.carry}
 const T=leaveText119;
 $('quotaLabel119').textContent=T('Pula na rok '+yr+' (dni)','Quota for '+yr+' (days)','Ліміт на '+yr+' рік (дні)');
 $('carryLabel119').textContent=T('Zaległa pula wprowadzona ręcznie (dni)','Carryover entered manually (days)','Залишок введений вручну (дні)');
 $('leaveModeText119').textContent=T('Zakres urlopu','Leave selection','Вибір відпустки');
 $('leaveMode119').options[0].textContent=T('Wszystkie daty','All dates','Усі дати');$('leaveMode119').options[1].textContent=T('Tylko dni z grafiku','Only scheduled dates','Лише дні за графіком');
 $('leaveModeLabel119').hidden=kind!==2;
 $('leaveSaveQuota119').textContent=T('Zapisz pulę bez oznaczania dni','Save quota without marking dates','Зберегти ліміт без позначення днів');
 $('leaveSettle120').textContent=T('Rozliczenie wynagrodzenia urlopowego','Leave pay settlement','Розрахунок оплати відпустки');
 $('leaveHistoryLabel119').textContent=T('Historia urlopu · ','Leave history · ','Історія відпустки · ')+yr;
 $('leaveNote119').textContent=T('Pula jest ustawieniem użytkownika, nie wyliczeniem prawa do urlopu. Pula dotyczy urlopu wypoczynkowego; saldo godzinowe wymaga potwierdzenia. Grafik zostaje zachowany, prognoza nie dodaje godzin pracy w okresie urlopu. Wynagrodzenie urlopowe: podgląd i zatwierdzenie w rozliczeniu.','Quota is user-configured, not a statutory entitlement calculation. The quota applies to annual leave; confirm hourly balance. The schedule stays intact; forecast excludes work during leave. Leave pay: preview and confirm in settlement.','Ліміт задає користувач, це не розрахунок права на відпустку. Ліміт стосується щорічної відпустки; підтвердьте години. Графік зберігається; прогноз виключає роботу у відпустці. Оплата відпустки: попередній перегляд і підтвердження.');
 const look=leaveLook119(),now=iso(new Date()),z=Leave119.balance(look||state.look,yr,now);
 $('balance').textContent=T('Pula: ','Quota: ','Ліміт: ')+z.total+' · '+T('Wykorzystane: ','Used: ','Використано: ')+z.used+' · '+T('Planowane: ','Planned: ','Заплановано: ')+z.planned+' · '+T('Pozostało: ','Remaining: ','Залишок: ')+z.left;
 const p=leavePlan119(),out=$('leavePreview119');out.textContent=p.error?T('Wybierz zakres 1–366 dni.','Choose a 1–366 day range.','Оберіть період 1–366 днів.'):T('Daty do oznaczenia: ','Dates to mark: ','Дати для позначення: ')+p.targets.length+' · '+T('Zmiany: ','Changes: ','Зміни: ')+p.changed.length+(p.skipped.length?' · '+T('Pominięta praca: ','Logged work skipped: ','Пропущено роботу: ')+p.skipped.length:'')+(p.conflicts.length?' · '+T('Kolizja L4 — zapis zablokowany','Sick leave conflict — save blocked','Конфлікт лікарняного — збереження заблоковано'):'');
 if(!leaveReady121()&&kind===2&&!p.error&&look&&!p.conflicts.length){
  const years=[...new Set(p.targets.map(d=>d.slice(0,4)))];for(const y of years){const after=Leave119.balance({...look,marks32:p.next},y,now);out.textContent+=' · '+y+': '+T('pozostanie ','remaining ','залишиться ')+after.left}
 }
 drawLeave121(p,look,now,yr);
 const hist=$('leaveHistory119');hist.replaceChildren();
 const typedHistory=leaveReady121()&&z.days.some(d=>{const m=Leave121.meta(window.Work30.work(),d);return m.type!=='annual'||m.minutes});
 for(const x of typedHistory?z.days.map(d=>({start:d,end:d,count:1})):Leave119.history(z.days)){const b=document.createElement('button');b.type='button';b.textContent=dateLabel(x.start)+(x.end!==x.start?' – '+dateLabel(x.end):'')+' · '+x.count+(leaveReady121()&&x.count===1?' · '+leaveText119(...leaveLabels121[Leave121.meta(window.Work30.work(),x.start).type]):''); b.onclick=()=>{kind=2;leaveDate121='';$('dFrom').value=x.start;$('dTo').value=x.end;$('leaveMode119').value='all';window.DateRoll667?.refresh($('dFrom'));window.DateRoll667?.refresh($('dTo'));drawChoices()};hist.append(b)}
 if(!z.days.length)hist.textContent=T('Brak oznaczeń.','No leave marks.','Немає позначок.');
}
$('dFrom').onchange=()=>{if($('dFrom').value>$('dTo').value){$('dTo').value=$('dFrom').value;window.DateRoll667?.refresh($('dTo'))}drawChoices()};
$('dTo').onchange=$('quota').oninput=$('carry119').oninput=$('leaveMode119').onchange=drawChoices;
if(typeof Leave121!=='undefined'&&$('leaveType121'))for(const id of ['leaveType121','leaveHours121','leaveUnit121','leaveBase121','leaveCarry121'])$(id).onchange=drawChoices;
$('mark').onclick=openMark;
 $('leaveSettle120').onclick=()=>{const d=$('dFrom').value;if(validDate(d))selected=d;$('absence').close();render();window.Work30?.vacationReview120()};
$('leaveSaveQuota119').onclick=()=>{
 if(absenceRev119!==state.rev)return alert(leaveText119('Dane się zmieniły. Otwórz ponownie.','Data changed. Reopen this panel.','Дані змінилися. Відкрийте знову.'));
 let look=leaveLook119();if(!look)return alert(leaveText119('Sprawdź pulę.','Check quota.','Перевірте ліміт.'));
 if(leaveReady121()){const w=leaveWorkDraft121();if(!w)return alert(leaveText119('Sprawdź pulę godzin.','Check hourly quota.','Перевірте ліміт годин.'));look={...look,work30:w}}
 save({look},$('absence'),selected)
};
$('absenceForm').onsubmit=e=>{
 e.preventDefault();const T=leaveText119,start=$('dFrom').value;
 if(absenceRev119!==state.rev)return alert(T('Dane się zmieniły. Otwórz ponownie.','Data changed. Reopen this panel.','Дані змінилися. Відкрийте знову.'));
 const p=leavePlan119(),look=leaveLook119();
 if(p.error||!look)return alert(T('Sprawdź zakres i pulę.','Check date range and quota.','Перевірте діапазон і ліміт.'));
 if(p.conflicts.length)return alert(T('Edytuj istniejące L4 w jego historii. Nic nie zmieniono.','Edit existing sick leave in its history. Nothing was changed.','Редагуйте наявний лікарняний в історії. Нічого не змінено.'));
 if(!p.targets.length)return alert(T('Brak dat do oznaczenia. Sprawdź grafik lub zapisane godziny.','No dates to mark. Check schedule or logged work.','Немає дат для позначення. Перевірте графік або записані години.'));
 let draft=null;if(leaveReady121()){const w=leaveWorkDraft121();draft=w&&leaveTypeDraft121(w,p);if(!draft)return alert(T('Sprawdź pulę i godziny całego dnia.','Check quota and full-day hours.','Перевірте ліміт і години повного дня.'));if(draft.cleared&&!confirm(T('Zmiana rodzaju lub godzin usuwa istniejące rozliczenie urlopu w tych dniach. Potwierdzasz?','Changing type or hours clears the existing leave settlement for these dates. Confirm?','Зміна виду або годин видаляє наявний розрахунок за ці дні. Підтвердити?')))return;}
 const over=kind===2&&[...new Set(p.targets.map(d=>d.slice(0,4)))].some(y=>draft?!!['over','demand','care'].includes(Leave121.reminders(Leave121.balance({...look,marks32:p.next},draft.work,y,iso(new Date()),Leave120.schedule(draft.work)),iso(new Date()))):Leave119.balance({...look,marks32:p.next},y,iso(new Date())).left<0);
 if((over||p.replace.length||p.skipped.length||draft?.changed&&p.targets.some(d=>state.look.marks32?.[d]===2))&&!confirm(T('Sprawdź podgląd: przekroczenie puli, zmiana wcześniejszych oznaczeń lub pominięta praca. Zapisać?','Review the preview: quota exceeded, existing marks changed or logged work skipped. Save?','Перевірте попередній перегляд: перевищення ліміту, зміна позначок або пропущена робота. Зберегти?')))return;
 save({look:{...look,marks32:p.next,...(draft?{work30:draft.work}:{})}},$('absence'),start)
};
const sorted=themes.map((_,k)=>k).sort((a,b)=>themes[a][0].localeCompare(themes[b][0],appLang312));
$('paper').add(new Option(loc312('Dopasuj do motywu','Match theme','Як у темі'),'auto'));
$('paper').add(new Option(loc312('Bez tapety','No wallpaper','Без шпалер'),'off'));
$('paper').add(new Option(loc312('Własne zdjęcie','Custom photo','Власне фото'),'own'));
let wallKey69,sceneKey69;
function wallpaper(){
 const paper=$('paper').value,wall=$('wall'),own=paper==='own',art=+document.body.dataset.art;
 const key=paper==='auto'?(classic?'a'+art:String(theme)):paper;
 const off=key==='off'||key==='a0'||(own&&!photoURL);
 document.body.dataset.wall=off?'0':'1';
 const signature=JSON.stringify([key,off,own?photoURL:'',key==='24'?themes[24]:null]);
 if(signature===wallKey69)return false;
 wallKey69=signature;wall.style.backgroundImage='none';wall.replaceChildren();
 if(off)return true;
 if(own)wall.style.backgroundImage='url("'+photoURL+'")';
 else wall.innerHTML=key.startsWith('a')?classicArt33(+key.slice(1)):scene(+key,'wall');return true
}
function adjust32(){
 const root=document.documentElement;
 const set=(name,value)=>root.style.setProperty(name,value);
 for(const id of ['size32','dim','glass','blur']){
 const el=$(id);el.previousElementSibling.textContent=el.value+(id==='blur'?' px':'%')
 }
 set('--sz',$('size32').value/100);set('--dim',$('dim').value/100);set('--glass',$('glass').value+'%');set('--blur',$('blur').value+'px');
 document.body.dataset.motion=$('motion').value;
 window.Energy41?.refresh();
 $('seconds').disabled=$('ending').value==='off'
}
function paint32(){
 const [name,a,dark,sky,sun,land]=themes[theme],st=document.body.style;
 document.body.dataset.fx=classic?'0':'1';document.body.dataset.wall=$('paper').value==='off'?'0':'1';
 for(const id of ['finish','studio']){const d=$(id).style;d.setProperty('--a',a);d.setProperty('--on','#160d20')}
 $('classic32').setAttribute('aria-pressed',String(classic));
 for(const [k,v] of Object.entries({'--base':land,'--hue':sky,'--sky32':dark,'--hot':sun}))st.setProperty(k,v);
 const signature=JSON.stringify([classic,theme,document.body.dataset.art,themes[theme]]);
 const changed=sceneKey69!==signature;
 if(changed){sceneKey69=signature;$('banner').innerHTML=classic?'':scene(theme,'card');
 $('orb').innerHTML='<svg viewBox="0 0 42 36"><circle cx="21" cy="17" r="13" fill="'+sun+'"/><path d="M12 11l9 7 9-8" fill="none" stroke="'+land+'" stroke-width="2.6" stroke-linecap="round"/><path d="M0 25L9 19L22 26L32 20L42 25V36H0Z" fill="'+sky+'"/><path d="M0 29L15 25L24 30L36 24L42 29V36H0Z" fill="'+land+'"/></svg>';
 
 }
 const wallChanged=wallpaper();adjust32();if(changed||wallChanged)effects01();Fit032.main();if(typeof Driver15!=='undefined'&&(changed||$('studio').open))Driver15.skin();if($('studio').open)preview33()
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
 const mode=$('ending').value||default32.ending;
 if(mode==='off'&&!sample)return;
 const dialog=$('finish'),full=mode==='full'&&!reduced.matches&&$('motion').value!=='0';
 const entries=days[selected]||[],fallback=sample&&!entries.length;
 const sum=k=>entries.reduce((n,p)=>n+p[k],0);
 const m=fallback?510:sum('n'),pay=fallback?29750:sum('pay')+entries.reduce((s,p)=>s+(p.r.day===selected?p.r.bonus268||0:0),0),tips=fallback?4200:sum('tip');
 const key=period3(),goal=Driver15.fixedDay(selected)?0:state.look.goals?.[key]?.pay||0,total=byMonth(key).reduce((n,p)=>n+p.pay,0)+(fallback?pay:0),pct=goal?Math.round(total*100/goal):0;
 dialog.className=full?'animated':'still';
 $('finalArt').innerHTML=classic?classicArt33(+document.body.dataset.art):scene(theme,'finish');$('finalArt').hidden=classic&&document.body.dataset.art==='0';
 $('finalBody').innerHTML='<div class="overline">'+(sample?loc312('PODGLĄD  ·  ','PREVIEW  ·  ','ПЕРЕГЛЯД  ·  '):'')+dateLabel(selected)+'</div><h1>'+title32+'</h1><div class="receipt"><span>'+loc312('Na rękę bez napiwków','Take-home pay excluding tips','На руки без чайових')+'</span><strong id="earned"></strong><div class="row"><span>'+loc312('Czas pracy','Hours','Час роботи')+'</span><b>'+duration(m)+'</b></div><div class="row"><span>'+loc312('Napiwki','Tips','Чайові')+'</span><b>'+money(tips)+'</b></div>'+(goal&&active3('goal')&&active3('goals')&&!masked?'<div class="row"><span>'+loc312('Cel miesięczny','Monthly goal','Місячна ціль')+'</span><b>'+pct+'%</b></div><div class="trail"><i style="width:'+Math.min(100,pct)+'%"></i></div>':'')+'</div><button class="primary">OK</button>';
 const fixed17=Driver15.fixedDay(selected);
 if(fixed17){
 const receipt=$('finalBody').querySelector('.receipt');
 receipt.querySelector('span').textContent=loc312('Czas pracy','Hours worked','Час роботи');
 receipt.querySelector('.row').remove()
 }
 finishArt01();Fit032.apply($('finalArt').querySelector(".scene,.pic33"),Fit032.canonical(chosen33()));dialog.showModal();dialog.scrollTop=0;
 const t0=performance.now();
 function step(t){
 const ratio=full&&!masked?Math.min(1,Math.max(0,(t-t0)/1300)):1;
 if(fixed17){$('earned').textContent=duration(m);return}
 $('earned').textContent=money(Math.round(pay*(1-(1-ratio)**3)));
 if(ratio<1)raf32=requestAnimationFrame(step);
 }
 step(t0);const delay=parseInt($('seconds').value||default32.seconds);
 if(delay)timer32=setTimeout(()=>dialog.close(),delay*1000)
}
$('finish').onclick=()=>$('finish').close();
$('finish').onclose=()=>{clearTimeout(timer32);cancelAnimationFrame(raf32)};
$('try32').onclick=()=>finish32(true);

const freshFiles152={13:'art152-crimson.webp',14:'art152-emerald-arena.webp',15:'art152-royal-arena.webp',16:'art152-sunset.webp',17:'art152-celestial.webp',18:'art152-verdant.webp',19:'art152-prism.webp',20:'art152-velvet.webp',21:'art152-winter.webp'};
function scene152(i,format){const kinds=['speed','beam','beam','neon','stars','firefly','electric','sparkle','snow'],kind=kinds[i-13];const fx=format==='thumb'?'':'<div class="air31 '+kind+'">'+Array.from({length:6},(_,j)=>'<i style="left:'+(j*37%100)+'%;top:'+(j*53%92)+'%;--lag:-'+j*.7+'s;--d:5s;--sz31:3px"></i>').join('')+'</div>';return '<div class="scene still31" style="background:center / cover no-repeat url('+freshFiles152[i]+')">'+fx+'</div>'}
