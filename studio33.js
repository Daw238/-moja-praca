'use strict';
let favorites33=[],filter33=0,studioScroll33=0,priorMotion33='1';
const L33=loc312;
function button33(t,fn,id){
 const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=fn;if(id)b.id=id;return b
}
function classicArt33(i){
 if(!i)return '';
 if(i>=18)return landscape(i-18).replaceAll('sun','peak'+(++uid32)).replace('<svg ','<svg preserveAspectRatio="xMidYMid slice" class="scene" ');
 if(classicFiles152[i])return '<div class="pic33 art152" style="background-image:url('+classicFiles152[i]+');background-size:cover;background-position:center"></div>';
 if(i===9)return '<div class="pic33 own33"></div>';
 const image=i>=10?'scene'+i:'sheet'+Math.ceil(i/4);
 return '<div class="pic33" style="background-image:url('+image+'.webp);'+(i>=5&&i<=8?'background-size:100% 404%;background-position:center '+(i-1)%4*100/3+'%;':'')+'"></div>'
}
const artList33=Array.from($('art').options).map(o=>[+o.value,o.text]);
const titles33=Object.fromEntries(artList33);
themes.forEach(([n],i)=>{titles33[i+26]=n+(artList33.some(([,t])=>t===n)?' · Live':'')});
rename01(titles33);titles33[27]=L33('Sakura','Sakura','Сакура');const order33=Object.keys(titles33).map(Number).filter(i=>i&&i!==9&&i!==117).sort((a,b)=>titles33[a].localeCompare(titles33[b],appLang312));
for(const i of order33)$('paper').add(new Option(titles33[i],i<26?'a'+i:String(i-26)),$('paper').options.length-1);
const retired150Option=new Option(L33('Wycofany motyw','Retired theme','Вилучена тема'),'91');retired150Option.hidden=true;$('paper').add(retired150Option);
const chosen33=()=>classic?+$('art').value:theme+26;
function compose33(){return {...look(),frames032:Fit032.draft(),fx32:read32(),wall32:photoURL||undefined,fav33:[...favorites33]}}
function refresh33(){appearance(compose33())}
function select33(i){
 $('studio').dataset.themeChosen152='1';
 if(i!==9){$('paper').value='auto';$('pattern').value=Fit032.pattern(i)}

 classic=i<26;
 if(classic){
 $('art').value=i;
 if(i!==9&&i!==0){const prev=compose33();$('prefs').oninput({target:$('art')});apply32(prev)}
 }else{
 theme=i-26;
 $('color').value=themes[theme][1];
 }
 refresh33()
}
function drawGallery33(){
 window.Energy41?.reset();
 const gallery=$('tiles');gallery.replaceChildren();
 let last=-1;
 for(const id of B01.order(order33)){
 if(!filter33&&$('sort31').value==='4'&&G31.group(id)>=0&&G31.group(id)!==last){
 last=G31.group(id);const heading=document.createElement('h3');heading.className='section31';heading.textContent=G31.categories[last][0];gallery.append(heading)
 }
 const wrap=document.createElement('div');wrap.className='tile33';
 const b=button33('',()=>select33(id));b.dataset.id=id;b.className='choose33';
 const frame=document.createElement('div');frame.className='thumb33';frame.innerHTML=id<26?classicArt33(id):scene(id-26,'thumb');
 frame.querySelectorAll('.air31,.fx01').forEach(el=>el.remove());
 if(frame.firstElementChild)window.Energy41?.thumb(frame.firstElementChild,id);
 const title=document.createElement('span');title.textContent=(B01.locked(id)?'🔒 ':'')+titles33[id];b.append(frame,title);
 const fav=favorites33.includes(id);
 const heart=button33(fav?'♥':'♡',null);
 heart.onclick=()=>{const had=favorites33.includes(id);favorites33=had?favorites33.filter(n=>n!==id):favorites33.concat(id);if(filter33===3){drawGallery33();preview33()}else{heart.textContent=had?'♡':'♥';heart.setAttribute('aria-pressed',String(!had))}};
 heart.className='heart33';heart.setAttribute('aria-pressed',String(fav));heart.setAttribute('aria-label',L33('Ulubione','Favorites','Обране')+' · '+titles33[id]);wrap.append(b,heart);gallery.append(wrap)
 }
 if(!gallery.childElementCount)gallery.textContent=filter33===3&&!favorites33.length?L33('Dotknij serca na motywie, aby dodać go do ulubionych.','Tap a heart to add a favorite.','Торкнися серця, щоб додати тему до обраного.'):L33('Brak pasujących motywów w tej zakładce.','No matches in this tab.','У цій вкладці немає збігів.');
 [...$('filters33').children].forEach((el,i)=>el.setAttribute('aria-pressed',String(filter33===i)))
}
function preview33(){
 const i=chosen33();B01.lockInfo(i);
 $('none33').setAttribute('aria-pressed',String(i===0));$('stop33').setAttribute('aria-pressed',String($('motion').value==='0'));
 for(const b of $('tiles').querySelectorAll('[data-id]'))b.setAttribute('aria-pressed',String(+b.dataset.id===i));
 $('myPhoto33').setAttribute('aria-pressed',String(i===9));
 const paper=!$('walls').hidden;
 // Use a single live preview, next to the legacy photo controls while editing.
 const sample=$('sample32'),legacy=i===9&&!paper;
 if(legacy){if(sample.parentElement!==$('custom'))$('custom').prepend(sample)}
 else if($('top33')&&sample.parentElement!==$('top33'))$('top33').querySelector('.row').after(sample);
 if($('legacyPhoto162'))$('legacyPhoto162').hidden=!photo;
 sample.dataset.editPhoto162=String(legacy);

 $('sample32').classList.toggle('paper33',paper);
 const art=paper?'<div class="paperArt33">'+$('wall').innerHTML+'</div>':i<26?classicArt33(i):scene(i-26);
 $('sample32').innerHTML=art+'<div class="txt33"><span></span><strong></strong><small></small></div>';
 if(paper)$('sample32').firstElementChild.style.backgroundImage=$('wall').style.backgroundImage;
 const el=$('sample32').lastChild;
 el.children[0].textContent=paper?$('paper').selectedOptions[0].text:titles33[i];
 el.children[1].textContent=money(336000);
 sampleEffects01(i,paper);Fit032.preview();el.children[2].textContent=L33('Czas pracy','Hours','Час роботи')+' · '+duration(5760);
 $('studio').style.setProperty('--swatch33',$('color').value);
}
function init33(){
 window.Intro13?.mount();
 $('studioBtn').textContent=L33('Wygląd · motywy, tapeta i tekst','Appearance · themes, wallpaper and text','Вигляд · теми, шпалери й текст');
 $('studioBtn').classList.add('primary');
 for(const id of ['sample','apply','classic32'])$(id).hidden=true;
 $('art').closest('label').hidden=true;
 $('colors33').append($('theme').closest('label'),$('color').closest('label'),$('pattern').closest('.pair'));
 $('text33').append($('font').closest('label'),$('size32').closest('label'));
 $('themes').append($('custom'),$('sizing'));
 document.querySelector('[data-pane="colors33"]').textContent=L33('Kolory','Colors','Кольори');
 document.querySelector('[data-pane="text33"]').textContent=L33('Tekst','Text','Текст');
 for(const el of document.querySelectorAll('[data-pane]'))el.addEventListener('click',preview33);
 const top=document.createElement('div');top.id='top33';$('studio').prepend(top);
 top.append($('studio').querySelector('.row'),$('sample32'),$('studio').querySelector('.seg26'));
 top.querySelector('.row b').after($('full33'));
 $('full33').textContent=L33('⤢ Pełny ekran','⤢ Full screen','⤢ На весь екран');
 $('studio').append(button33(L33('← Wróć do wyglądu','← Back to appearance','← До налаштувань'),()=>toggle33(false),'back33'));
 $('full33').onclick=()=>toggle33(true);
 $('studio').oncancel=e=>{if($('studio').classList.contains('wide33')){e.preventDefault();toggle33(false)}};
 $('tog33').append(button33(titles33[0],()=>select33(0),'none33'),button33(L33('Bez animacji','No animation','Без анімації'),()=>{
 const m=$('motion');if(m.value==='0')m.value=priorMotion33;else{priorMotion33=m.value;m.value='0'}refresh33()
 },'stop33'));
 const names=L33('Galeria|Fajranto|Nagrody|Ulubione','Gallery|Fajranto|Rewards|Favorites','Галерея|Fajranto|Нагороди|Обране').split('|');
 names.forEach((v,i)=>$('filters33').append(button33(v,()=>{filter33=i;$('category01').value='-1';$('search01').value='';drawGallery33();preview33();$('studio').scrollTop=0})));
 $('myPhoto33').textContent='＋ '+titles33[9];$('myPhoto33').onclick=()=>window.LocalThemes150?.openEditor162({create:true,fromStudio:true});
 const legacy=button33(L33('Edytuj wcześniej zapisane zdjęcie','Edit previously saved photo','Редагувати раніше збережене фото'),()=>{select33(9);$('custom').scrollIntoView({block:'start'})},'legacyPhoto162');
 $('myPhoto33').after(legacy);legacy.hidden=true;
 $('pick').textContent=L33('Otwórz zdjęcie w Smart Art Studio (lokalna kopia)','Open in Smart Art Studio (local copy)','Відкрити в Smart Art Studio (локальна копія)');
 $('pick').onclick=()=>window.LocalThemes150?.openEditor162({create:true,fromStudio:true,legacy:photo||undefined});
 const fingers=new Map(),gesture=()=>{const a=[...fingers.values()];return a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}:a[0]?{...a[0],d:0}:null};
 const sample=$('sample32'),valid=()=>sample.dataset.editPhoto162==='true'&&$('studio').open;
 sample.addEventListener('pointerdown',e=>{if(!valid()||e.button!==0||fingers.size>=2)return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{sample.setPointerCapture(e.pointerId)}catch{}});
 sample.addEventListener('pointermove',e=>{if(!valid()||!fingers.has(e.pointerId))return;const a=gesture();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=gesture(),clamp=(v,l,h)=>Math.max(l,Math.min(h,Math.round(v)));
 $('pan').value=clamp(+$('pan').value+(b.x-a.x)/sample.clientWidth*100,0,100);$('crop').value=clamp(+$('crop').value+(b.y-a.y)/sample.clientHeight*100,0,100);if(a.d>8&&b.d>8)$('zoom').value=clamp(+$('zoom').value*b.d/a.d,100,300);refresh33()});
 for(const type of ['pointerup','pointercancel','lostpointercapture'])sample.addEventListener(type,e=>fingers.delete(e.pointerId));
 $('studio').addEventListener('close',()=>fingers.clear());

 $('effects').prepend($('try32'));
 $('studioFoot').prepend(button33(L33('Anuluj','Cancel','Скасувати'),()=>$('studio').close(),'cancel33'));
 $('studioBtn').onclick=()=>{
 delete $('studio').dataset.themeChosen152;classicDraft=false;const l=state.look;Fit032.start(l);
 for(const id of ['theme','pattern','radius','art','font'])$(id).value=l[id]??0;
 resetPicture(l);photo=l.photo||'';$('color').value=l.color;
 favorites33=[...new Set((l.fav33||[]).map(Fit032.canonical))];filter33=0;
 drawGallery33();pane32('themes');$('studio').showModal();appearance(l);$('studio').scrollTop=0
 };
 $('studio').oninput=e=>{
 if(e.target.type==='file')return;
 if(e.target.id==='theme')$('color').value=palette[+$('theme').value];
 refresh33()
 };
 $('paper').onchange=()=>{if($('paper').value==='own'&&!photoURL)$('upload').click();refresh33()};
 $('done32').onclick=()=>{
 if(!B01.canSave())return;if($('paper').value==='own'&&!photoURL)return $('upload').click();
 if(+$('art').value===9&&!photo)return $('photo').click();
 save({look:compose33()},$('studio'))
 };
 $('studio').onclose=()=>{toggle33(false);classicDraft=false;appearance(state.look)};
 $('resetPic').onclick=()=>{resetPicture();refresh33()};
 $('reset32').onclick=()=>{
 for(const [k,v] of Object.entries({theme:2,art:18,color:'#ffac73',pattern:0,radius:1,font:5}))$(k).value=v;
 Fit032.start({});resetPicture();appearance({...look(),frames032:{},fx32:default32,wall32:photoURL||undefined})
 };
}
function toggle33(on){
 if(on){studioScroll33=$('studio').scrollTop;window.scrollTo(0,0)}
 $('studio').classList.toggle('wide33',on);$('prefs').classList.toggle('behind33',on);
 if(!on)$('studio').scrollTop=studioScroll33
}
init33();Fit032.mount();
let today33=iso(new Date()),midnight33;
function updatePulse33(){
 const today=iso(new Date());
 if(today!==today33&&selected===today33&&!$('edit').open)selected=today;
 today33=today;
 const worked=state.rows.some(r=>r.day===today||r.b<r.a&&r.b>0&&move(r.day,1)===today);
 $('add').classList.toggle('pulse33',!worked&&!state.look.marks32?.[today]);
 clearTimeout(midnight33);const next=new Date();next.setHours(24,0,0,100);
 midnight33=setTimeout(()=>{if(!document.querySelector('dialog[open]'))render();else updatePulse33()},next-Date.now())
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&today33!==iso(new Date())){if(document.querySelector('dialog[open]'))updatePulse33();else render()}});
const hintKey33='fajranto:hint33:'+localName;
const hint33=$('tip33');
hint33.firstElementChild.textContent=L33('Tutaj dodasz przepracowane godziny.','Tap here to log your hours.','Тут можна додати відпрацьовані години.');
hint33.lastElementChild.textContent=L33('Rozumiem','Got it','Зрозуміло');
function hideHint33(){hint33.hidden=true;try{localStorage.setItem(hintKey33,'1')}catch{}}
hint33.lastElementChild.onclick=hideHint33;
$('add').addEventListener('click',hideHint33);
function offerHint33(){
 try{if(localStorage.getItem(hintKey33))return}catch{}
 if(document.querySelector('dialog[open],main.has250,main[data-dock256]')||$('calendar26').hidden||document.body.classList.contains('guarded')||$('add').disabled||state.rows.length)return;
 hint33.hidden=false
}
document.addEventListener('close',()=>setTimeout(offerHint33,350),true);
setTimeout(offerHint33,1500);
