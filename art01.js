'use strict';
const rewards01=['Bronze Sunset','Silver Moon','Golden Hour','Diamond Sky','Royal Black','Infinity','Emerald','Black Platinum','Paradise','Birthday','Chameleon','Secret Universe','Fajranto Elite'];
const lines01=['Fajranto Dynamic',...['Original','Midnight','Sunrise','Aurora','Arctic','Ember','Blossom','Forest','Ocean','Gold','Mono','AMOLED'].map(n=>'Fajranto '+n),...rewards01];
const hues01=[22,17,226,344,164,203,5,333,146,193,43,0,262,24,214,44,187,47,251,155,204,179,340,145,265,36];
function phase01(){const h=new Date().getHours();return h<5||h>=21?2:h<9?3:h<17?5:1}
function swatch01(i){
 const p=i||phase01(),h=hues01[p],night=[2,10,12,17,18,20,24,25].includes(p),sat=p===11?0:1;
 const c=(n,s,b)=>'hsl('+((n+360)%360)+','+(sat*s)+'%,'+b+'%)';
 const paint=document.createElement('canvas').getContext('2d');paint.fillStyle=c(h,95,78);
 return [lines01[i],paint.fillStyle,c(h-32,59,night?7:19),c(h,76,night?32:61),c(h+22,99,81),c(h-46,56,night?5:14)]
}
for(let i=0;i<lines01.length;i++)themes.push(swatch01(i))
function rename01(t){
 const names=loc312('Gdańsk · Motława|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|Pierwszy śnieg|Złote lampki','Gdańsk · Motława|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|First Snow|Golden Lights','Гданськ · Мотлава|Crimson Circuit|Emerald Arena|Royal Arena|Sunset Boulevard|Celestial Pact|Verdant Pulse|Prism Network|Velvet Stage|Winter Grove|Перший сніг|Золоті вогні').split('|')
 names.forEach((v,i)=>{t[i+38]=themes[i+12][0]=v});
 t[26]=themes[0][0]='Fajranto · Horizon';
}
function sky01(index,format){
 const p=index||phase01(),[,a,d,b,s,l]=themes[24+index],id='sky'+(++uid32),x=format==='card'?373:240;
 const many=(n,fn)=>Array.from({length:n},(_,i)=>fn(i)).join('');
 let v='<defs><linearGradient id="'+id+'" x2="0" y2="1"><stop stop-color="'+d+'"/><stop offset="1" stop-color="'+b+'"/></linearGradient></defs><rect width="480" height="240" fill="url(#'+id+')"/>';
 const stars=many(56,i=>'<circle class="spark" cx="'+(i*227%480)+'" cy="'+(i*i*31%147)+'" r="'+(.6+i%4*.4)+'" fill="'+a+'" style="animation-delay:-'+i*.21+'s"/>');
 v+=stars;
 if([4,19,23,25].includes(p))v+=many(13,i=>'<path d="M-50 '+(78+i*3)+'Q100 154 243 66T550 45" stroke="'+[a,b,s][i%3]+'" stroke-width="8" opacity=".29" fill="none" style="animation-delay:-'+i*.07+'s" class="aurora"/>');
 v+='<g class="disk"><circle cx="'+x+'" cy="111" r="71" fill="'+s+'" opacity=".14"/><circle cx="'+x+'" cy="111" r="58" fill="'+s+'"/>';
 if([2,14,24].includes(p))v+='<circle cx="'+(x-18)+'" cy="93" r="54" fill="'+d+'"/>';
 else v+='<path d="M'+(x-36)+' 85l36 28 37-33" stroke="'+l+'" stroke-width="6" fill="none" stroke-linecap="round"/><circle fill="'+l+'" cx="'+x+'" cy="113" r="6"/>';
 v+='</g>';
 if([18,24].includes(p))v+=many(5,i=>'<ellipse cx="'+x+'" cy="111" rx="'+(80+8*i)+'" ry="'+(12+4*i)+'" fill="none" stroke="'+a+'" transform="rotate(-22 '+x+' 111)" opacity=".72"/>');
 if([9,21].includes(p))v+='<path d="M0 148H480V240H0Z" fill="'+l+'"/>'+many(40,i=>'<path class="water" stroke="'+s+'" d="M'+(i*129%480)+' '+(152+i*29%85)+'h'+(8+i%6*7)+'" style="animation-delay:-'+i*.35+'s" opacity=".5"/>')
 else v+=many(3,j=>'<path fill="'+l+'" opacity="'+[.44,.68,1][j]+'" d="M0 218'+many(11,k=>'L'+(k*48)+' '+(120+j*29+(k*73+j*59+p*37)%57))+'V240H0Z"/>')
 if(p===8)v+=many(37,i=>'<path fill="'+l+'" d="M'+(i*14)+' 204l13 -'+(41+i*23%54)+' 14 '+(41+i*23%54)+'Z"/>')
 if(p===12)v='<rect width="480" height="240" fill="black"/>'+stars+'<circle cx="'+x+'" cy="111" r="58" fill="none" stroke="'+s+'" stroke-width="3"/>';
 v+=many(28,i=>'<rect class="'+([5,7,22].includes(p)?'fall':p===6?'ember01':'spark')+'" fill="'+[s,a,b][i%3]+'" x="'+(i*53%516)+'" y="'+([5,7,22].includes(p)?-8:i*37%230)+'" width="'+(p===22?6:3)+'" height="'+(p===7||p===22?8:3)+'" rx="2" style="animation-delay:-'+i*.43+'s"/>')
 return '<svg class="scene sky01 sky'+p+'" viewBox="0 0 480 240" preserveAspectRatio="xMidYMid slice">'+v+'</svg>'
}
function accent01(box,i){
 if(!box||!i||i===9)return;
 box.querySelector('.fx01')?.remove();
 const layer=document.createElement('div');layer.className='fx01 effect'+i;
 const many=(n,fn)=>Array.from({length:n},(_,j)=>fn(j)).join('');
 const lamp=(x,y,k)=>'<i class="'+k+'" style="left:'+x+'%;top:'+y+'%"></i>';
 if([2,14,17].includes(i))layer.innerHTML=({2:[[57,60],[73,60]],14:[[55,63],[69,63]],17:[[58,56],[75,55]]})[i].map(([x,y])=>lamp(x,y,'lamp01')).join('')+lamp(62,80,'blink01');
 else if(i===10)layer.innerHTML=lamp(37,41,'lid01')+lamp(64,41,'lid01')+'<i class="haze01"></i>';
 else if(i===38)layer.innerHTML='<svg class="boat01" viewBox="0 0 90 40"><path fill="#ffe5b4" d="M6 24h78L70 36H24Z M45 21V2L18 21Z M49 2v19h23Z"/></svg>';
 else if(i===46)layer.innerHTML=many(13,j=>'<i class="eq01" style="left:'+(55+3*j)+'%;animation-delay:-'+(j*j*.19)+'s"></i>');
 else if([40,41].includes(i))layer.innerHTML=many(6,j=>lamp(j*15+10,j%2?34:52,'flash01'));
 else if([6,22].includes(i))layer.innerHTML='<i class="ribbon01"></i>';
 else if(i===11||i===7||i===24)layer.innerHTML=lamp(34,40,'ring01')+lamp(74,70,'ring01');
 else if(i===12||i===15||i===18||i===20||i===21||i===34||i===35)layer.innerHTML='<i class="haze01"></i>';
 else if(i===16||i===19||i===8)layer.innerHTML=lamp(70,13,'shoot01')+lamp(35,21,'shoot01');
 else if(i===5||i===39||i===42)layer.innerHTML=lamp(30,75,'trail01')+lamp(15,86,'trail01');
 else if(i===13||i===23||i===25||i===3||i===1||i===4||i===37)layer.innerHTML=many(19,j=>'<i class="'+(i===25?'fire01':'flake01')+'" style="left:'+(j*43%106)+'%;background:'+([13,1,3].includes(i)?'#ffd4e9':i===25?'#efff92':'#fff')+';animation-delay:-'+j*.64+'s"></i>');
 if(layer.innerHTML)box.append(layer)
}
function effects01(){
 const i=classic?+document.body.dataset.art:theme+26;
 const art=$('hero').querySelector('.art');
 art.querySelector('.fx01')?.remove();$('banner').querySelector('.fx01')?.remove();
 accent01(classic?art:$('banner'),i);
 const w=$('paper').value;
 if(document.body.dataset.wall==='1'&&w!=='own')accent01($('wall'),w==='auto'?i:w[0]==='a'?+w.slice(1):+w+26)
}
function sampleEffects01(i,paper){if(!paper)accent01($('sample32'),i)}
function finishArt01(){accent01($('finalArt'),classic?+document.body.dataset.art:theme+26)}
let last01=phase01();
function clock01(){
 const next=phase01();if(next===last01)return;last01=next;
 themes[24]=swatch01(0);
 if(theme===24||$('paper').value==='24')paint32()
}
document.addEventListener('DOMContentLoaded',()=>window.Performance69?.repeat(clock01,60000),{once:true});
document.addEventListener('visibilitychange',clock01);
