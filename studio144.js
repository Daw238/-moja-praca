/* Visual Studio Unified: one draft for appearance and the existing Desk40 layout. */
'use strict';
window.Studio144=(()=>{
 const T=tr21,E=make21,B=button33,D=Desk40.unified144,d=$('studio'),top=$('top33'),sample=$('sample32');
 const bar=E('div','studioBar144'),pane=E('div','studioLayout144'),styles=E('div','studioStyles144'),host=E('div','studioHost144'),controls=E('div','studioControls144'),message=E('p','studioMessage144');
 pane.id='layout144';styles.id='styles144';pane.hidden=true;styles.hidden=false;host.hidden=true;message.setAttribute('role','status');
 const live=B('',()=>{isLive=!isLive;drawMode();if(isLive)drawPreview()},'live144');const edit=B('',()=>{editing=!editing;if(editing&&!activePane())pane32('layout144');drawMode();drawPreview()},'edit144');const clean=B('',()=>{editing=false;isLive=false;cleanMode=!cleanMode;drawMode();drawPreview()},'clean144');
 bar.append(live,edit,clean);top.append(bar);$('studioFoot').before(pane,message);$('sets62').append(styles);pane.append(controls);top.append(host);
 const nav=top.querySelector('.seg26');for(const [id,title] of [['layout144',T('Kafelki|Cards|Картки')]]){const b=B(title,()=>pane32(id));b.dataset.pane=id;nav.append(b)}
 let a=null,base=null,identity=null,editing=false,isLive=false,cleanMode=false,selectedKey='summary',history=[],shadow=null,cards=null,frameBody=null,css=null,layoutDirty=false,frame=0,drag=null;
 const context=()=>JSON.stringify([ownerId,Work30.work().name,state.rev]);
 const activePane=()=>!pane.hidden;
 const say=s=>message.textContent=s;
 const allowed=()=>a?D.allowed(a):[];
 function button(text,fn,id){const b=B(text,fn,id);b.type='button';return b}
 function modeBtn(b,text,on){b.textContent=text;b.setAttribute('aria-pressed',String(on))}
 function drawMode(){bar.hidden=!layoutDirty&&!cleanMode;d.classList.toggle('layout144',activePane());d.classList.toggle('live144',isLive);d.classList.toggle('clean144',cleanMode);d.classList.toggle('editing144',editing);modeBtn(live,isLive?T('✓ Live|✓ Live|✓ Наживо'):T('Live|Live|Наживо'),isLive);modeBtn(edit,editing?T('✓ Zakończ|✓ Done|✓ Готово'):T('Edytuj kafelki|Edit cards|Редагувати картки'),editing);clean.textContent=cleanMode?T('← Studio|← Studio|← Studio'):T('Pełny podgląd|Full preview|Повний перегляд');host.hidden=!(a&&(cleanMode||isLive||activePane()));sample.hidden=!host.hidden;if(host.hidden)clearDrag()}
 function mountPreview(){if(shadow)return;shadow=host.attachShadow({mode:'open'});css=E('style');const rules=[];for(const sheet of document.styleSheets){try{for(const r of sheet.cssRules)if([1,4,12].includes(r.type))rules.push(r.cssText)}catch{}}
 css.textContent=rules.join('\n')+`\n:host{display:block;color:white}body{display:block!important;position:static!important;padding:0!important;min-height:0!important;margin:0!important;overflow:visible!important}body main{padding:9px!important;min-height:0!important;display:block!important;width:auto!important;max-width:none!important;margin:0!important}#cards{gap:9px!important;margin:0!important}*{animation:none!important;transition:none!important}#cards>*{min-width:0}#cards>.uTile144{position:relative;display:flex;flex-direction:column;min-width:0;grid-column:1/-1;margin:0!important}#cards>.uTile144[data-size40=S]{grid-column:auto}#cards[data-columns144="1"]>.uTile144{grid-column:1/-1}#cards>.uTile144>*:first-child{width:100%;margin:0!important;box-sizing:border-box;flex:1;pointer-events:none}#cards>.uTile144>.uTools144{position:absolute;top:5px;right:5px;display:none;align-items:center;gap:4px;z-index:5}#cards[data-edit144="true"]>.uTile144>.uTools144{display:flex}#cards[data-edit144="true"]>.uTile144{outline:1px dashed #ffffff70;border-radius:var(--r,18px);cursor:pointer}#cards[data-edit144="true"]>.uTile144[data-picked144="true"]{outline:2px solid var(--a)}.uTools144 button{padding:3px 7px!important;min-height:30px!important;border-radius:9px!important;font:600 12px system-ui!important;background:#20182ced!important;color:white!important;border:1px solid #ffffff40!important}.uDrag144{touch-action:none;cursor:grab}.uTile144.uDrop144{outline:2px solid white!important}.uTile144.uMoving144{opacity:.52}#cards[data-edit144="false"] .uTools144{display:none!important}.uMonth144{font:600 14px system-ui;text-align:center;padding:6px; color:var(--ink)}#cards .tile40{min-height:78px}#cards .tile40 .label40{overflow-wrap:anywhere}#cards .uTile144 .learn61{display:none!important}`;
 frameBody=document.body.cloneNode(false);frameBody.removeAttribute('id');const main=E('main'),month=E('div','uMonth144'),root=E('div','grid40');month.textContent=$('month').textContent;root.id='cards';main.append(month,root);frameBody.append(main);cards=root;shadow.append(css,frameBody);
 cards.addEventListener('pointerdown',pointerDown);cards.addEventListener('pointermove',pointerMove);cards.addEventListener('pointerup',pointerUp);cards.addEventListener('pointercancel',clearDrag);cards.addEventListener('click',e=>{if(!editing||drag)return;const tile=e.target.closest('.uTile144');if(tile){selectedKey=tile.dataset.key144;drawControls();mark()}});
 }
 function mark(){if(cards)for(const n of cards.children)n.dataset.picked144=String(n.dataset.key144===selectedKey)}
 function drawPreview(){if(!a||host.hidden||!d.open)return;mountPreview();if(drag)return;frameBody.className=document.body.className.replace(/\bguarded\b/g,'');frameBody.style.cssText=document.body.style.cssText;for(const [k,v] of Object.entries(document.body.dataset))frameBody.dataset[k]=v;frameBody.style.visibility='visible';cards.dataset.edit144=String(editing);D.preview(a,cards);
 for(const c of Array.from(cards.children)){const k=c.dataset.tile40;if(!k)continue;const wrap=E('div','uTile144');wrap.dataset.key144=k;wrap.dataset.size40=c.dataset.size40;c.before(wrap);wrap.append(c);if(editing){const t=E('div','uTools144'),s=button(D.size(a,k),()=>{selectedKey=k;drawControls();mark()});s.setAttribute('aria-label',T('Rozmiar|Size|Розмір')+' · '+Desk40.names[k]);const h=button('⠿',()=>{});h.className='uDrag144';h.dataset.drag144=k;h.setAttribute('aria-label',T('Przeciągnij|Drag|Перетягніть')+' · '+Desk40.names[k]);t.append(s,h);wrap.append(t)}}mark()
 }
 function queue(){if(!a||host.hidden||frame)return;frame=requestAnimationFrame(()=>{frame=0;drawPreview()})}
 function checkpoint(){history.push(D.snapshot(a));if(history.length>25)history.shift()}
 function change(fn){checkpoint();if(fn()===false){history.pop();return}layoutDirty=true;drawControls();drawPreview()}
 function pointerDown(e){if(!editing||e.button!==0||e.isPrimary===false)return;const h=e.target.closest('[data-drag144]');if(!h)return;e.preventDefault();try{h.setPointerCapture(e.pointerId)}catch{}drag={key:h.dataset.drag144,id:e.pointerId,x:e.clientX,y:e.clientY,h};}
 function pointerMove(e){if(!drag||drag.id!==e.pointerId)return;if(Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6&&!drag.moved)return;drag.moved=true;cards.querySelector(`[data-key144="${drag.key}"]`)?.classList.add('uMoving144');for(const el of cards.querySelectorAll('.uDrop144'))el.classList.remove('uDrop144');const target=shadow.elementFromPoint?.(e.clientX,e.clientY)?.closest('.uTile144');drag.target=target?.dataset.key144===drag.key?null:target?.dataset.key144;if(drag.target){const b=target.getBoundingClientRect();drag.after=e.clientY>b.top+b.height/2||(target.dataset.size40==='S'&&e.clientX>b.left+b.width/2);target.classList.add('uDrop144')}const r=host.getBoundingClientRect();if(e.clientY>r.bottom-22&&e.clientY<r.bottom)host.scrollTop+=12;else if(e.clientY<r.top+22&&e.clientY>r.top)host.scrollTop-=12}
 function clearDrag(){if(!drag)return;drag=null;cards?.querySelectorAll('.uDrop144,.uMoving144').forEach(n=>n.classList.remove('uDrop144','uMoving144'))}
 function pointerUp(e){if(!drag||drag.id!==e.pointerId)return;const {key,target,after,moved}=drag;clearDrag();if(moved&&target){selectedKey=key;change(()=>D.move(a,key,target,after))}}
 function group(label){const box=E('div','studioGroup144');box.append(E('h3','',label));controls.append(box);return box}
 function drawControls(){if(!a||!activePane())return;controls.replaceChildren();const active=D.active(a),all=allowed();if(!active.includes(selectedKey)&&!all.includes(selectedKey))selectedKey=active[0]||all[0];
 const presets=group(T('Gotowe układy|Layouts|Готові макети')),row=E('div','studioRow144');for(const [i,n] of [[0,T('Minimalny|Minimal|Мінімальний')],[1,T('Standardowy|Standard|Стандартний')],[2,T('Rozbudowany|Extended|Розширений')]])row.append(button(n,()=>change(()=>D.preset(a,i))));presets.append(row);
 const columns=E('div','studioRow144');for(const n of [1,2]){const b=button(n===1?T('1 kolumna|1 column|1 колонка'):T('2 kolumny|2 columns|2 колонки'),()=>change(()=>{a.v.columns144=n}));b.dataset.columns144=n;b.setAttribute('aria-pressed',String((a.v.columns144||2)===n));columns.append(b)}presets.append(columns);
 const dense=E('label','check40',T('Wypełniaj luki (może zmienić kolejność)|Fill gaps (may change reading order)|Заповнювати проміжки (порядок може змінитися)'));const x=E('input');x.type='checkbox';x.checked=!!a.v.dense144;x.onchange=()=>change(()=>{a.v.dense144=x.checked});dense.append(x);presets.append(dense);
 const undo=button(T('↶ Cofnij układ|↶ Undo layout|↶ Скасувати макет'),()=>{const v=history.pop();if(v&&D.restore(a,v)){layoutDirty=JSON.stringify(D.snapshot(a))!==JSON.stringify(base);drawControls();drawPreview()}},'undo144');undo.disabled=!history.length;presets.append(undo);
 const inspector=group(Desk40.names[selectedKey]||T('Kafelek|Card|Картка'));inspector.classList.add('studioInspector144');const sizes=E('div','studioRow144');for(const [s,n] of [['S',T('S · połowa|S · half|S · половина')],['M',T('M · całość|M · full|M · повна')],['L',T('L · duży|L · large|L · велика')]]){const b=button(n,()=>change(()=>D.resize(a,selectedKey,s)));b.dataset.size144=s;b.disabled=!D.sizes(selectedKey).includes(s)||!active.includes(selectedKey);b.setAttribute('aria-pressed',String(D.size(a,selectedKey)===s));sizes.append(b)}inspector.append(sizes);const acts=E('div','studioRow144');const i=active.indexOf(selectedKey);for(const [delta,label] of [[-1,T('↑ Wyżej|↑ Up|↑ Вище')],[1,T('↓ Niżej|↓ Down|↓ Нижче')]]){const b=button(label,()=>change(()=>D.move(a,selectedKey,active[i+delta],delta>0)));b.disabled=i<0||!active[i+delta];acts.append(b)}const hide=button(active.includes(selectedKey)?T('Ukryj|Hide|Сховати'):T('Pokaż|Show|Показати'),()=>change(()=>D.toggle(a,selectedKey)));hide.disabled=!all.includes(selectedKey);acts.append(hide);inspector.append(acts);
 const list=group(T('Kafelki · wybierz|Cards · select|Картки · обрати'));const rows=E('div','studioList144');for(const k of [...new Set([...active,...all])]){const b=button((active.includes(k)?'✓ ':'＋ ')+Desk40.names[k]+' · '+D.size(a,k),()=>{selectedKey=k;drawControls();mark()});b.dataset.card144=k;b.setAttribute('aria-pressed',String(k===selectedKey));rows.append(b)}list.append(rows);controls.append(E('p','hint40',T('Grafik, dodatkowe moduły i szczegóły karty wynagrodzenia mają dotychczasowe ustawienia.|Schedule, extra modules and pay-card details keep their existing settings.|Графік, додаткові модулі й налаштування зарплати залишаються без змін.')));
 }
 // Extend Hub60's existing style collection; no parallel storage or database schema.
 const styleKeys=['theme','art','color','pattern','radius','font','crop','pan','zoom','stretchX','stretchY','frames032','fx32','photo','wall32'];
 let styleDraw=0;
 function drawStyles(){if(!a||$('sets62').hidden)return;const generation=++styleDraw;styles.replaceChildren();styles.append(E('h3','',T('Zestawy Unified|Unified presets|Набори Unified')),E('p','hint40',T('Zapisz motyw i układ w istniejącej kolekcji zestawów na urządzeniu. Własne zdjęcia nie są kopiowane do nowych zestawów.|Save style and layout in the existing on-device collection. Personal photos are not copied into new presets.|Зберігайте стиль і макет в наявній колекції пристрою. Власні фото не копіюються в нові набори.')));const name=E('input');name.id='styleName144';name.maxLength=32;name.placeholder=T('Nazwa zestawu|Set name|Назва набору');const add=button(T('Zapisz zestaw Unified|Save Unified preset|Зберегти набір Unified'),()=>{if(context()!==identity||!B01.canSave())return;const l=compose33(),n=name.value.trim().slice(0,32);if(!n){name.focus();return}if(l.art===9||l.fx32?.paper==='own'){say(T('Zestawy ze zdjęciem zapisz dotychczasową metodą.|Save personal-photo presets with the existing method.|Збережіть набір із фото наявним способом.'));return}add.disabled=true;const value={...Object.fromEntries(styleKeys.filter(k=>!['photo','wall32'].includes(k)).map(k=>[k,l[k]])),layout144:D.snapshot(a)};Hub60.styleSets144.put(n,value,ok=>{if(generation!==styleDraw||!d.open)return;add.disabled=false;if(ok){drawStyles();say(T('Zapisano zestaw.|Preset saved.|Набір збережено.'))}else say(T('Nazwa zajęta lub brak miejsca.|Name already exists or storage unavailable.|Назва зайнята або немає місця.'))})});styles.append(name,add);Hub60.styleSets144.read(list=>{if(generation!==styleDraw||!d.open||$('sets62').hidden||!list)return;for(const item of list){if(!item?.value||!item.name)continue;const b=button(item.name+(item.value.layout144?' · Unified':''),()=>{if(context()!==identity)return;d.dataset.themeChosen152='1';const l={...compose33()};for(const k of styleKeys){delete l[k];if(item.value[k]!==undefined)l[k]=item.value[k]}try{validate({...state,look:l})}catch{return}if(item.value.layout144){checkpoint();if(!D.restore(a,item.value.layout144)){history.pop();return}layoutDirty=true;drawMode()}for(const id of ['theme','pattern','radius','art','font'])$(id).value=l[id]??0;$('color').value=l.color;photo=l.photo||'';resetPicture(l);Fit032.start(l);appearance(l);drawGallery33();drawPreview();say(T('Wczytano do podglądu.|Loaded into preview.|Завантажено в перегляд.'))});styles.append(b)}})}
 const oldOpen=$('studioBtn').onclick,oldClose=d.onclose;top.querySelector('.row b').textContent='Visual Studio';$('studioBtn').textContent=T('Visual Studio · wygląd|Visual Studio · appearance|Visual Studio · вигляд'); $('studioBtn').onclick=()=>{oldOpen();a=D.begin();base=D.snapshot(a);identity=context();history=[];layoutDirty=false;selectedKey=D.active(a)[0]||'summary';isLive=editing=cleanMode=false;say('');drawMode()};
 const directStyleBox=E('details','directStyleMore145');directStyleBox.append(E('summary','',T('Zestawy z układem|Sets with layout|Набори з макетом')),styles);$('sets62').append(directStyleBox);nav.querySelector('[data-pane=layout144]').hidden=true;live.hidden=edit.hidden=true;top.after(sample);
 const oldPane=pane32;pane32=function(k){oldPane(k);drawMode();drawControls();drawStyles();drawPreview()};
 // The existing theme controls still run appearance() and keep all Passport checks.
 const oldPreview=preview33;preview33=function(){oldPreview();queue()};
 $('done32').onclick=()=>{if(!B01.canSave()||busy)return;if($('paper').value==='own'&&!photoURL)return $('upload').click();if(+$('art').value===9&&!photo)return $('photo').click();if(!a||identity!==context()){say(T('Dane się zmieniły. Zamknij i otwórz Studio ponownie.|Data changed. Reopen Studio.|Дані змінилися. Відкрийте Studio знову.'));return}const l=compose33();if(layoutDirty&&!D.patch(a,l)){say(T('Układ nieaktualny. Otwórz ponownie.|Layout changed. Reopen Studio.|Макет змінився. Відкрийте знову.'));return}editing=false;drawMode();const commit272=window.commitLayout272?.();save({look:l},d,selected,"",null,null,commit272)};
 d.onclose=()=>{if(frame)cancelAnimationFrame(frame);frame=0;clearDrag();a=null;identity=null;history=[];editing=isLive=cleanMode=false;cards?.replaceChildren();drawMode();oldClose()};
 document.addEventListener('visibilitychange',()=>{if(document.hidden)clearDrag()});
 return {openLayout(){if(d.open)d.close();if($('prefs').open)$('prefs').close();window.Direct145?.start()},refresh:queue};
})();

;(()=>{
const T=tr21,d=$('studio'),top=$('top33'),row=top.querySelector('.row'),nav=top.querySelector('.seg26'),layouts=Work30.layouts272;
const el=(tag,id,t='')=>{const e=document.createElement(tag);e.id=id;e.textContent=t;return e};
const btn=(id,t,fn)=>button33(t,fn,id);
const title=T('Personalizacja|Personalization|Персоналізація');
const back=row.querySelector('.close'),save=$('done32');
back.textContent='‹';row.querySelector('b').textContent=title;save.textContent=T('Zapisz|Save|Зберегти');row.prepend(back);row.append(save);
const stage=el('div','stage272'),left=el('div','old272'),right=el('div','new272'),range=el('input','split272'),line=el('span','line272','‹ ›');
const zoom=btn('zoom272','',()=>expand(!d.classList.contains('large272')));
const before=el('span','before272',T('Przed|Before|До')),after=el('span','after272',T('Po|After|Після'));
left.inert=right.inert=true;
range.type='range';range.min=0;range.max=100;range.setAttribute('aria-label',T('Porównaj wygląd|Compare appearance|Порівняти вигляд'));
function split(){stage.style.setProperty('--cut',range.value+'%')}
range.oninput=e=>{e.stopPropagation();split()};
line.onpointerdown=e=>{line.setPointerCapture(e.pointerId)};line.onpointermove=e=>{if(line.hasPointerCapture(e.pointerId)){const box=stage.getBoundingClientRect();range.value=100*(e.clientX-box.left)/box.width;split()}};
stage.append(left,right,zoom,range,line,before,after);row.after(stage);
const tabs=el('div','tabs272'),screen=el('div','screen272'),sub=el('div','sub272');
stage.after(tabs,sub,screen);
const groups=[['themes'],['home','sets62'],['colors33','text33','walls'],['effects']];
const labels=['Motywy|Themes|Теми','Ekran|Screen|Екран','Styl|Style|Стиль','Animacje|Motion|Рух'].map(x=>T(x));
let current=0,mode,original,baseline,last='',raf;
const oldPane=pane32;
function activate(k){
 current=groups.findIndex(g=>g.includes(k));
 [...tabs.children].forEach((b,i)=>b.setAttribute('aria-pressed',String(i===current)));
 screen.hidden=k!=='home';sub.hidden=current<0||groups[current].length<2;
 sub.replaceChildren();
 if(!sub.hidden)for(const id of groups[current]){
 const b=btn('sub272_'+id,id==='home'?T('Układ|Layout|Макет'):nav.querySelector('[data-pane="'+id+'"]').textContent,()=>pane32(id));
 b.setAttribute('aria-pressed',String(id===k));sub.append(b)
 }
 d.dataset.section272=k;d.scrollTop=0;queue()
}
pane32=k=>{oldPane(k);activate(k)};
labels.forEach((s,i)=>tabs.append(btn('tab272_'+i,s,()=>pane32(groups[i][0]))));
function mark(){for(const b of screen.children)b.setAttribute('aria-pressed',String(b.dataset.mode===mode))}
for(const [id,name] of Object.entries(layouts.names)){
 const b=btn('layout272_'+id,T(name),()=>{mode=id;mark();queue()});b.dataset.mode=id;screen.append(b)
}
window.commitLayout272=()=>{const id=mode,was=original;return ()=>{if(id&&id!==was)layouts.commit(id)}};
const search=el('div','find272'),fav=btn('fav272','♡',()=>{filter33=filter33===3?0:3;$('category01').value='-1';drawGallery33();preview33();heart()});
function heart(){fav.setAttribute('aria-pressed',String(filter33===3));fav.textContent=filter33===3?'♥':'♡'}
fav.setAttribute('aria-label',T('Ulubione|Favorites|Обране'));
const more=el('details','more272');more.append(el('summary','',T('Filtry i dopasowanie|Filters and framing|Фільтри й кадрування')));
const themeBox=$('themes');themeBox.prepend(search);search.append($('search01'),fav);
for(const c of [$('filters33'),themeBox.querySelector('.group01'),$('tog33'),$('fit032Box')])if(c)more.append(c);
$('tiles').after(more);more.addEventListener('click',()=>queueMicrotask(heart));
function expand(on){
 d.classList.toggle('large272',on);back.setAttribute('aria-expanded',String(on));
 zoom.setAttribute('aria-label',on?T('Zmniejsz|Collapse|Зменшити'):T('Powiększ podgląd|Enlarge preview|Збільшити перегляд'));
 for(const h of [left,right])h.firstElementChild?.shadowRoot?.querySelector('main')?.classList.toggle('compact272',!on);resize();if(on)d.scrollTop=0
}
function collapse(e){if(d.classList.contains('large272')){e.preventDefault();e.stopImmediatePropagation();expand(false);zoom.focus()}}
back.addEventListener('click',collapse,true);d.addEventListener('cancel',collapse,true);
function resize(){stage.style.setProperty('--scale272',stage.clientWidth/390)}
new ResizeObserver(resize).observe(stage);
function signature(l,m){return JSON.stringify([m,l.theme,l.color,l.radius,l.font,l.art,l.fx32,l.frames032,l.pattern,l.crop,l.zoom,l.pan])}
function draw(host,m,l){
 const h=el('div','');Work30.preview272(h,m,l);
 const root=h.shadowRoot,main=root.querySelector('main');
 main.classList.toggle('compact272',!d.classList.contains('large272'));
 const days=[...main.querySelectorAll('.cal div:not(.hd)')],week=Math.floor(Math.max(0,days.findIndex(c=>c.classList.contains('now')))/7);
 days.forEach((c,j)=>c.classList.toggle('skip272',Math.floor(j/7)!==week));
 const css=el('style','');css.textContent='main{transform:none!important}.bar{height:34px!important}.compact272.k6 .skyPay{height:128px;padding-top:0}.compact272.k6 .shift{margin-bottom:5px;padding:8px 13px}.compact272.k6 .lower{padding-top:2px}.compact272.k6 .grip,.compact272.k6 .cal .skip272,.compact272.k6 .cal small{display:none}.compact272.k6 .period{min-height:32px;font-size:16px}.compact272.k6 .cal{margin:0;gap:2px}.compact272.k6 .cal div:not(.hd){height:27px}.compact272.k6 .topArt{height:320px}.skin272>.framed032{transform:translate(var(--f32dx),var(--f32dy)) scale(var(--f32scale))}';root.append(css);
 host.replaceChildren(h);host.dataset.layout=m
}
function queue(){
 if(!d.open||!mode||raf)return;
 raf=requestAnimationFrame(()=>{
 raf=0;if(!d.open||!mode)return;
 const l=compose33(),sig=signature(l,mode);if(sig===last)return;
 const changed=sig!==baseline;d.classList.toggle('still272',l.fx32.motion==='0');
 if(changed&&!stage.classList.contains('compare272')){range.value=50;split()}
 stage.classList.toggle('compare272',changed);range.hidden=!changed;
 if(changed){draw(right,mode,l);if(UI274.motion()&&l.fx32.motion!=='0')right.animate([{opacity:.55},{opacity:1}],{duration:185})}
 else right.replaceChildren();
 last=sig
 })
}
const prev=preview33;preview33=function(){prev();queue()};
$('studioBtn').addEventListener('click',()=>{
 if(!d.open)return;
 mode=original=layouts.mode;last='';mark();heart();more.open=false;expand(false);
 baseline=signature(compose33(),mode);draw(left,mode,state.look);activate('themes');queue()
});
d.addEventListener('close',()=>{if(d.open)return;mode=null;left.replaceChildren();right.replaceChildren();expand(false);stage.classList.remove('compare272')});
let start;tabs.addEventListener('touchcancel',()=>start=null,{passive:true});
tabs.addEventListener('touchstart',e=>start=e.touches.length===1?e.touches[0]:null,{passive:true});
tabs.addEventListener('touchend',e=>{if(!start)return;const t=e.changedTouches[0],x=t.clientX-start.clientX,y=t.clientY-start.clientY;start=null;if(Math.abs(x)>Math.max(32,Math.abs(y)*2))tabs.children[current+Math.sign(-x)]?.click()},{passive:true});
})();
