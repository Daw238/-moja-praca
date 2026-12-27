'use strict';
window.Pixel150=(()=>{
 const rect=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
function pixel(c,t,card=false){
 c.save();c.scale(2,2);c.imageSmoothingEnabled=false;
 const W=140,H=230,R=(x,y,w,h,k)=>rect(c,Math.floor(x),Math.floor(y),Math.max(1,Math.floor(w)),Math.max(1,Math.floor(h)),k);
 // A completely original pixel-art city: mist, elevated railway, neon street and wet asphalt.
 const sky=['#101529','#151a35','#202442','#2d2b4a','#403650','#51405a','#74516c','#a06d80'];
 sky.forEach((v,i)=>R(0,i*12,W,12,v));
 for(let i=0;i<42;i++){let x=(i*43+11)%140,y=(i*19+3)%59;R(x,y,i%9===0?2:1,1,['#67738d','#9c96ad','#d4c2b9'][i%3]);}
 let moonX=106,moonY=26;
 for(let y=-10;y<=10;y++){let d=Math.floor(Math.sqrt(100-y*y));R(moonX-d,moonY+y,d*2+1,1,'#e1bec7');}
 for(let i=0;i<7;i++)R(moonX-7+(i*3)%10,moonY-7+(i*5)%14,2+(i%3),1,'#cf9eae');
 for(let i=0;i<7;i++){let x=(i*29+10)%130,y=35+i%3*9;R(x,y,25,1,'#5d4b68');R(x+6,y-2,22,1,'#5d4b68')}
 // distant towers, antennae and window grids
 for(let i=0;i<15;i++){let x=i*10-5,w=8+(i*3)%8,hh=23+(i*17)%47,y=105-hh;R(x,y,w,hh,'#252840');R(x+1,y-2,w-2,2,'#30354c');if(i%3===0){R(x+w/2,y-9,1,7,'#64667e');if(Math.sin(t*2+i)>0)R(x+w/2,y-10,1,1,'#ee789a')}for(let a=1;a<w-1;a+=3)for(let b=5;b<hh-3;b+=5){if((i+a+b)%5!==0)R(x+a,y+b,1,2,['#5a668b','#9c7791','#7a7995'][((a+b+i)%3)])}}
 // near blocks, façades, window recesses, facade ducts and roof furniture
 const blocks=[[-4,53,25,78,'#182437','#27364c'],[20,63,23,70,'#23273c','#35364f'],[42,82,17,51,'#293048','#3a3b52'],[87,73,18,60,'#253047','#364058'],[104,55,18,78,'#1c3043','#2c4457'],[122,37,23,96,'#18273a','#324057']];
 for(let i=0;i<blocks.length;i++){let [x,y,w,h,b,e]=blocks[i];R(x,y,w,h,b);R(x+1,y,w-2,2,e);R(x+w-4,y,3,h,'#142132');R(x+2,y,1,h,e);R(x+3,y-4,w-7,4,'#1b2435');R(x+w-7,y-7,4,3,'#33445a');for(let row=8;row<h-16;row+=7){R(x+1,y+row+4,w-5,1,e);for(let col=4;col<w-5;col+=5){R(x+col-1,y+row-1,4,4,'#101929');let on=(i*17+row+col)%5!==0;R(x+col,y+row,2,2,on?['#6fa4ac','#f3be8a','#a58ba6','#8bc2cd'][((i+row+col)%4)]:'#304456');if(on&&i%2===0)R(x+col,y+row,2,1,'#bfc4b7')}}}
 // elevated rail, moving metro and structural columns
 R(0,104,140,2,'#5e657e');R(0,106,140,4,'#303b52');R(0,110,140,1,'#84909e');
 for(let x=8;x<140;x+=19){R(x,111,3,28,'#222e42');R(x-3,111,9,2,'#414b61');R(x+1,114,1,21,'#4a5368')}
 let train=Math.floor((t*15)%214)-70;
 R(train,96,59,8,'#a4a8b5');R(train,94,58,2,'#3f5470');R(train,102,59,2,'#3b8c9b');
 for(let i=0;i<9;i++){R(train+3+i*6,97,4,3,'#374963');R(train+3+i*6,97,3,2,i%3?'#c3d6c9':'#f6c68b');}
 R(train+56,99,3,2,'#fff0ae');
 // storefronts at street level. Neon letter shapes created from pixel strokes.
 R(0,119,42,37,'#192a38');R(0,119,42,3,'#3a5264');R(2,127,17,20,'#142333');R(21,127,18,20,'#172939');
 R(4,132,13,12,'#517982');R(24,132,13,12,'#8b615f');R(4,133,13,1,'#a8c8bc');R(24,133,13,1,'#ebc5a6');
 for(let x of [8,13,28,33])R(x,132,1,12,'#233844');
 R(1,145,39,2,'#5b6173');R(2,147,36,6,'#233646');
 R(3,121,35,7,'#4c405f');R(4,121,33,1,'#e773b7');R(4,127,33,1,'#c45c9c');
 const glyphs={N:['101','111','111','101','101'],E:['111','100','110','100','111'],O:['111','101','101','101','111'],R:['110','101','110','101','101'],A:['010','101','111','101','101'],M:['101','111','111','101','101'],I:['111','010','010','010','111'],S:['111','100','111','001','111']};
 function sign(str,x,y,color){for(let i=0;i<str.length;i++){let g=glyphs[str[i]]||glyphs.I;g.forEach((l,j)=>[...l].forEach((a,k)=>{if(a==='1')R(x+4*i+k,y+j,1,1,color)}))}}
 sign('NEON',12,122,'#f3a5dc');
 R(101,119,39,36,'#1a2c39');R(101,119,39,3,'#52636f');R(103,125,34,8,'#284854');R(104,125,33,1,'#53d4dc');R(104,132,33,1,'#53d4dc');sign('RAMEN',110,126,'#a2f6ec');R(105,135,12,16,'#3c5a64');R(119,135,17,16,'#e7b779');R(121,137,13,12,'#b88c69');R(125,135,1,16,'#405266');R(131,135,1,16,'#405266');R(118,149,18,2,'#735d57');
 // vertical neon blades, warm lanterns, utility box, signs and lamp pools
 R(14,79,7,28,'#2b3348');R(15,80,5,26,'#d867a4');R(16,81,3,24,'#552d57');for(let q=0;q<5;q++)R(16,82+q*4,3,1,q%2?'#f9b9dd':'#e98abf');
 R(115,84,7,23,'#24627a');R(116,84,1,23,'#7ce4e3');R(120,84,1,23,'#53bcc5');for(let q=0;q<5;q++)R(117,87+q*4,3,2,'#a1f2eb');
 for(let x of [106,135]){R(x,134,3,5,'#dc9f73');R(x+1,135,1,3,'#ffe2a6');}
 R(47,150,9,8,'#2b4350');R(48,151,7,1,'#5a7782');R(50,153,3,2,'#658b94');
 // wet streets, perspective and curb
 R(0,156,W,74,'#14263a');R(0,156,W,2,'#586b7c');R(0,159,W,3,'#283e50');R(0,162,W,1,'#526072');
 for(let y=163;y<230;y+=4){R(0,y,W,1,['#24384b','#1c3246','#22354a'][y%3]);}
 for(let i=0;i<85;i++){let x=(i*31.7+Math.sin(t*1.2+i)*3+140)%140,y=164+(i*13)%66;let color=x<46?['#5b426f','#9a4f82','#d17aab']:x>97?['#34566e','#4d9d9f','#948c64']:['#33475d','#536478','#455a70'];let w=2+Math.floor((y-162)/9)+(i%3);R(x,y,w,1,color[i%3]);}
 for(let i=0;i<5;i++){let y=175+i*12,x=61-i*5,w=6+i*4;R(x,y,w,1,'#7b8490');}
 // little cars: brake light, wheels and reflections
 function car(x,y,col,reverse,large){let k=large?1:0;let w=large?29:19;R(x+2,y+7,w-1,2,'#101827');R(x,y+3,w,5,col);R(x+4,y,w-9,4,col);R(x+5,y+1,w-12,2,'#597b92');R(x+3,y+7,4,3,'#101927');R(x+w-7,y+7,4,3,'#101927');R(x+(reverse?1:w-3),y+4,3,2,'#fff0a4');R(x+(reverse?w-2:0),y+5,2,1,'#ee557b');R(x+(reverse?0:w-3),y+11,5+k,1,'#bca572');R(x+3,y+14,11,1,'#3d5267')}
 car(Math.floor((t*10)%180)-24,164,'#537a93',false,false);car(142-Math.floor((t*9+52)%190),187,'#9b6684',true,true);
 // street lamps and benches
 for(let x of [45,97]){R(x,130,2,29,'#536275');R(x-3,130,8,2,'#536275');R(x-3,132,7,1,'#ffe2a0');R(x-4,133,9,1,'#b7a09a');R(x-3,158,8,1,'#a29479')}
 // animated rain and glints, deliberately restrained
 for(let i=0;i<48;i++){let x=(i*31+Math.floor(t*4))%140,y=(i*47+Math.floor(t*(30+i%3*5)))%230;R(x,y,1,2+i%3,'#a6c4df44');if(i%12===0)R(x-3,Math.max(164,y),6,1,'#b5b7df40')}
 c.restore()
}
 const seen=new WeakSet();let timer=0;
 const motion=()=>document.body.dataset.motion!=='0'&&document.body.dataset.power41!=='eco'&&!matchMedia('(prefers-reduced-motion: reduce)').matches&&!document.hidden;
 function draw(now=0){const active=motion();let moving=false;
   for(const node of document.querySelectorAll('canvas[data-pixel150]')){
    const box=node.getBoundingClientRect();if(!box.width||!box.height||box.bottom<0||box.top>innerHeight)continue;
    if(active&&node.dataset.pixel150!=='thumb')moving=true;
    if(seen.has(node)&&(!active||node.dataset.pixel150==='thumb'))continue;
    let c=node.getContext('2d');if(!c)continue;pixel(c,active?now/1000:0);seen.add(node);
   }
   return moving
 }
 function scan(){const moving=draw(performance.now());if(moving&&!timer)timer=setInterval(()=>{if(!draw(performance.now())){clearInterval(timer);timer=0}},100);if(!moving&&timer){clearInterval(timer);timer=0}}
 document.addEventListener('visibilitychange',scan);document.addEventListener('scroll',scan,{passive:true,capture:true});window.addEventListener('resize',scan,{passive:true});
 new MutationObserver(records=>{if(records.some(r=>[...r.addedNodes].some(n=>n.nodeType===1&&(n.matches('canvas[data-pixel150]')||n.querySelector('canvas[data-pixel150]')))))scan()}).observe(document.body,{childList:true,subtree:true});
 new MutationObserver(scan).observe(document.body,{attributes:true,attributeFilter:['data-motion','data-power41']});
 document.addEventListener('change',()=>scan());
 scan();return {scan}
})();
window.LocalThemes150=(()=>{
 const T=(pl,en,uk)=>loc312(pl,en,uk),scope=()=>localName+(accountSuffix()||'|guest');
 const E=(tag,txt)=>{const n=document.createElement(tag);if(txt)n.textContent=txt;return n};
 const btn=(txt,fn)=>{const b=E('button',txt);b.type='button';b.onclick=fn;return b};
 const effects=['none','spark','stars','rain','mist','snow','pollen','glow'];
 const titles=[T('Bez animacji','No animation','Без анімації'),T('Iskry i świetliki','Sparks and fireflies','Іскри та світлячки'),T('Gwiazdy','Stars','Зірки'),T('Deszcz','Rain','Дощ'),T('Mgła','Mist','Туман'),T('Śnieg','Snow','Сніг'),T('Pyłek i płatki','Pollen and petals','Пилок і пелюстки'),T('Świetlne refleksy','Light shimmer','Світлові відблиски')];
 const empty=()=>({items:[],active:null});
 let dbPromise,model=empty(),key=null,generation=0,liveURL='',liveID='',draft=null,draftURL='',busy150=false,uiIdentity=null;
 function database(){if(!dbPromise)dbPromise=new Promise((resolve,reject)=>{
  const req=indexedDB.open('Fajranto-local-theme-150',1);
  req.onupgradeneeded=()=>req.result.createObjectStore('localThemes');
  req.onsuccess=()=>resolve(req.result);req.onerror=()=>reject(req.error);req.onblocked=()=>reject(Error('blocked'))
 }).catch(e=>{dbPromise=null;throw e});return dbPromise}
 async function read(k){const db=await database();return new Promise((ok,no)=>{const q=db.transaction('localThemes','readonly').objectStore('localThemes').get(k);q.onsuccess=()=>ok(q.result||empty());q.onerror=()=>no(q.error)})}
 async function write(k,next){const db=await database();return new Promise((ok,no)=>{const tx=db.transaction('localThemes','readwrite');tx.objectStore('localThemes').put(next,k);tx.oncomplete=ok;tx.onabort=tx.onerror=()=>no(tx.error||Error('write'))})}
 const valid=item=>item&&(!Object.hasOwn(item,'crop151')||SmartArt151.valid(item.crop151))&&(!Object.hasOwn(item,'mode151')||['smart','full','manual'].includes(item.mode151))&&['zoom151','wallZoom151'].every(k=>item[k]===undefined||Number.isFinite(item[k])&&item[k]>=35&&item[k]<=250)&&typeof item.id==='string'&&typeof item.name==='string'&&item.image instanceof ArrayBuffer&&item.image.byteLength>0&&item.image.byteLength<=2000000&&/^#[a-f0-9]{6}$/i.test(item.accent)&&/^#[a-f0-9]{6}$/i.test(item.base)&&/^#[a-f0-9]{6}$/i.test(item.panel)&&effects.includes(item.effect)&&['x','y','wallX','wallY'].every(k=>Number.isFinite(item[k])&&item[k]>=0&&item[k]<=100);
 function clear(){document.body.removeAttribute('data-local-theme150');document.querySelectorAll('#wall>.localLayer150,#hero .payScene109>.localLayer150').forEach(n=>n.remove());if(liveURL)URL.revokeObjectURL(liveURL);liveURL=liveID='';window.Fit155?.queue();}
 const imageURL=item=>URL.createObjectURL(new Blob([item.image],{type:'image/jpeg'}));
 function css(n,it){n.style.setProperty('--localAccent150',it.accent);n.style.setProperty('--localBase150',it.base);n.style.setProperty('--localPanel150',it.panel)}
 function frame151(n,item,wall){n.dataset.composition162=wall?'wall':['full','original'].includes(item.composition162)?item.composition162:'legacy';const zoom=(wall?item.wallZoom151:item.zoom151)||100;n.dataset.fit152=zoom<100?'contain':'cover';n.dataset.cardFit154=String(!wall);n.dataset.manual155=String(!wall&&(item.mode151==='manual'||zoom>100));n.style.setProperty('--localX150',(wall?item.wallX:item.x)+'%');n.style.setProperty('--localY150',(wall?item.wallY:item.y)+'%');n.style.setProperty('--localZoom151',((wall?item.wallZoom151:item.zoom151)||100)/100)}
 function layer(item,url,wall=false,source=null){const n=E('div');n.className='localLayer150';n.setAttribute('aria-hidden','true');n.dataset.effect=item.effect;css(n,item);
  frame151(n,item,wall);
  const im=E('img');im.className='localPic150';im.alt='';im.decoding='async';n.append(im);
  const crop=item.crop151||SmartArt151.full(),feather162=!wall&&item.composition162==='full';
  if(feather162||crop.some((v,i)=>v!==SmartArt151.full()[i])){
   im.hidden=true;const c=E('canvas');c.className='localPic150';c.setAttribute('aria-hidden','true');n.append(c);
   const draw=src=>{const [x,y,w,h]=SmartArt151.pixels(crop,src.naturalWidth||src.width,src.naturalHeight||src.height);c.width=w;c.height=h;const ctx=c.getContext('2d');ctx.drawImage(src,x,y,w,h,0,0,w,h);
    // Feather only the existing picture's edges, not the source bytes or the crop.
    if(feather162&&w>12&&h>12){ctx.globalCompositeOperation='destination-in';for(const [axis,edge] of [[0,.08],[1,.045]]){const g=ctx.createLinearGradient(0,0,axis?0:w,axis?h:0);g.addColorStop(0,'transparent');g.addColorStop(edge,'#fff');g.addColorStop(1-edge,'#fff');g.addColorStop(1,'transparent');ctx.fillStyle=g;ctx.fillRect(0,0,w,h)}ctx.globalCompositeOperation='source-over'}
   };
   if(source)draw(source);else im.onload=()=>{if(n.isConnected)draw(im)};
  }
  if(!wall)im.addEventListener('load',()=>window.Fit155?.queue());im.src=url;
  if(item.effect!=='none')for(let j=0;j<Math.min(14,Math.max(5,item.strength152||12));j++){const b=E('i');b.className='localSpark150';b.style.setProperty('--x',(j*37%98)+'%');b.style.setProperty('--y',(j*53%94)+'%');b.style.setProperty('--lag',-(j*0.77)+'s');n.append(b)}
  return n
 }
 function paint(){
  const item=model.items.find(x=>x.id===model.active);
  if(!item||document.body.classList.contains('guarded')){clear();return}
  // Normal theme previews are independent. Resume the local theme on closing Studio.
  if($('studio').open){clear();return}
  if(liveID!==item.id||!liveURL){clear();liveID=item.id;liveURL=imageURL(item)}
  document.body.dataset.localTheme150='1';css(document.body,item);
  for(const [parent,wall] of [[$('wall'),true],[$('hero').querySelector('.payScene109'),false]])if(parent&&!parent.querySelector(':scope > .localLayer150'))parent.prepend(layer(item,liveURL,wall));window.Fit155?.queue();
 }
 function refresh(){if($('add').disabled)return;const k=scope();if(k===key){paint();return}key=k;const g=++generation;clear();model=empty();
  if(d.open){d.close();status.textContent=''}read(k).then(data=>{if(g!==generation||scope()!==k)return;model={items:Array.isArray(data.items)?data.items.filter(valid).slice(0,6):[],active:typeof data.active==='string'?data.active:null};paint()}).catch(()=>{})
 }
 function deactivateBuiltIn(){
  const k=scope();if(k!==key||!model.active)return;
  const g=++generation;model={...model,active:null};clear();
  write(k,model).catch(()=>{if(scope()===k&&generation===g)alert(T('Nie zapisano przełączenia motywu. Spróbuj ponownie.','Theme switch could not be saved. Try again.','Не вдалося зберегти перемикання теми. Спробуйте ще раз.'))});
 }
 const msg=()=>T('Zdjęcia i motywy w tym kreatorze są zapisywane wyłącznie w pamięci tej przeglądarki, nie trafiają do synchronizacji ani kopii JSON. Po wyczyszczeniu danych strony mogą zniknąć. Używaj materiałów, do których masz prawa.','Photos and themes in this editor are saved only in this browser, not in sync or JSON backups. Clearing site data can remove them. Use material you have rights to.','Фото й теми цього редактора зберігаються лише у браузері, без синхронізації та резервних копій JSON. Очищення даних може їх видалити. Використовуйте матеріали, на які маєте права.');
 const d=E('dialog');d.id='localTheme150';d.setAttribute('aria-label',T('Smart Art Studio','Smart Art Studio','Smart Art Studio'));
 const head=E('h2',d.getAttribute('aria-label')),info=E('p',msg()),list=E('div'),form=E('div'),preview=E('div'),status=E('p');status.setAttribute('aria-live','polite');preview.className='localPreview150';
 const add=btn(T('＋ Nowy motyw','＋ New theme','＋ Нова тема'),()=>edit(null)),off=btn(T('Wyłącz własny motyw','Turn off personal theme','Вимкнути власну тему'),()=>commit({...model,active:null})),close=btn(T('Zamknij','Close','Закрити'),()=>d.close());
 const actions=E('div');actions.className='localActions150';actions.append(add,off,close);
 const name=E('input'),file=E('input'),effect=E('select'),cropMode=E('select');cropMode.id='cropMode151';name.maxLength=40;name.type='text';file.type='file';file.accept='image/*';
 effect.add(new Option(T('Automatycznie — z grafiki','Automatic — from artwork','Автоматично — із зображення'),'auto'));effects.forEach((v,i)=>effect.add(new Option(titles[i],v)));
 for(const [v,label] of [['smart','Smart Crop'],['full','Full Art'],['manual',T('Ręczny','Manual','Ручний')]])cropMode.add(new Option(label,v));
 let sourceCanvas151=null,previewWall151=false,import151=0,fromStudio162=false;
 const cropHint=E('p');cropHint.className='cropHint151';cropHint.setAttribute('aria-live','polite');
 const previewSwitch=E('div');previewSwitch.className='localActions150';
 const cardPreview=btn(T('Kafelek','Card','Картка'),()=>{previewWall151=false;showDraft()});
 const wallPreview=btn(T('Tapeta','Wallpaper','Шпалери'),()=>{previewWall151=true;showDraft()});previewSwitch.append(cardPreview,wallPreview);
 const cropControls=E('details');cropControls.className='cropControls151';cropControls.append(E('summary',T('Dopasuj krawędzie kadru','Adjust crop edges','Налаштувати краї кадру')));
 const cropRanges=[];
 
 const field=(label,control)=>{const x=E('label');x.append(E('span',label),control);return x};
 const ranges={};for(const [k,n] of Object.entries({x:T('Kafelek: lewo / prawo','Card: left / right','Картка: ліворуч / праворуч'),y:T('Kafelek: góra / dół','Card: up / down','Картка: вгору / вниз'),zoom151:T('Kafelek: powiększenie','Card: zoom','Картка: масштаб'),wallX:T('Tapeta: lewo / prawo','Wallpaper: left / right','Шпалери: ліворуч / праворуч'),wallY:T('Tapeta: góra / dół','Wallpaper: up / down','Шпалери: вгору / вниз'),wallZoom151:T('Tapeta: powiększenie','Wallpaper: zoom','Шпалери: масштаб')})){const r=E('input');r.type='range';const zoom=k.toLowerCase().includes('zoom');r.min=zoom?35:0;r.max=zoom?250:100;r.value=zoom?100:50;r.id=k;ranges[k]=r;r.oninput=()=>{if(draft){draft[k]=+r.value;updateFrame151()}};r.setAttribute('aria-label',n)}
 const cropLabels=[T('Lewa krawędź','Left edge','Лівий край'),T('Górna krawędź','Top edge','Верхній край'),T('Prawa krawędź','Right edge','Правий край'),T('Dolna krawędź','Bottom edge','Нижній край')];
 for(let j=0;j<4;j++){const r=E('input');r.type='range';r.min=0;r.max=85;r.id='cropEdge151'+j;r.setAttribute('aria-label',cropLabels[j]);cropRanges.push(r);cropControls.append(field(cropLabels[j],r));r.oninput=()=>{if(!draft||!sourceCanvas151)return;const old=draft.crop151||SmartArt151.full(),next=[...old],v=+r.value/100;next[j]=j<2?Math.min(v,old[j+2]-.15):Math.max(1-v,old[j-2]+.15);draft.crop151=SmartArt151.normalize(next);draft.mode151='manual';cropMode.value='manual';syncCrop151();recolor151(draft.auto152===true);showDraft()}}
 cropControls.append(btn(T('Cała grafika','Entire image','Все зображення'),()=>{if(!draft)return;draft.mode151='manual';cropMode.value='manual';draft.crop151=SmartArt151.full();syncCrop151();recolor151(draft.auto152===true);showDraft()}));
 const frameControls=E('details');frameControls.append(E('summary',T('Kadrowanie tapety i kafelka','Wallpaper and card framing','Кадрування шпалер і картки')),...Object.entries(ranges).map(([k,r])=>field(r.getAttribute('aria-label'),r)));
 const full162=btn('Full Art',()=>{if(!draft)return;draft.composition162='full';showDraft()});
 const original162=btn(T('Oryginał','Original','Оригінал'),()=>{if(!draft)return;draft.composition162='original';showDraft()});
 const compositionRow=E('div');compositionRow.className='localActions150';compositionRow.append(full162,original162);
 const cropModesRow=field(T('Tryb kadrowania','Crop mode','Режим кадрування'),cropMode);
 function updateFrame151(){if(!draft)return;const n=preview.querySelector('.localLayer150');if(n)frame151(n,draft,previewWall151)}
 function syncCrop151(){const a=draft?.crop151||SmartArt151.full();cropRanges.forEach((r,j)=>r.value=Math.round((j<2?a[j]:1-a[j])*100));cropHint.textContent=draft?.mode151==='full'?T('Proponowany kadr ilustracji, gdy wykryto ramkę karty. Zwykłe zdjęcie pozostaje całe.','Suggested artwork crop when a card frame is detected. Ordinary photos stay whole.','Запропонований кадр за виявлення рамки картки. Звичайне фото залишається цілим.'):T('Możesz zmienić kadr bez utraty oryginalnego zdjęcia.','Adjust the crop without losing the source image.','Налаштуйте кадр без втрати оригіналу.')}
 function chooseCrop151(mode,recolor=true){if(!draft||!sourceCanvas151)return;draft.mode151=mode;const c=E('canvas'),s=Math.min(1,320/Math.max(sourceCanvas151.width,sourceCanvas151.height));c.width=Math.max(16,Math.round(sourceCanvas151.width*s));c.height=Math.max(16,Math.round(sourceCanvas151.height*s));const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(sourceCanvas151,0,0,c.width,c.height);if(mode!=='manual')draft.crop151=SmartArt151.infer(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height,mode).rect;cropControls.open=mode==='manual';syncCrop151();if(recolor)recolor151(draft.auto152===true);showDraft()}
 function recolor151(autoEffect,autoFrame=false){if(!draft||!sourceCanvas151)return;const c=E('canvas'),[x,y,w,h]=SmartArt151.pixels(draft.crop151||SmartArt151.full(),sourceCanvas151.width,sourceCanvas151.height);const f=Math.min(1,64/Math.max(w,h));c.width=Math.max(1,Math.round(w*f));c.height=Math.max(1,Math.round(h*f));const ctx=c.getContext('2d',{willReadFrequently:true});ctx.drawImage(sourceCanvas151,x,y,w,h,0,0,c.width,c.height);const p=SmartArt151.analyze(ctx.getImageData(0,0,c.width,c.height).data,c.width,c.height);
  Object.assign(draft,{accent:p.accent,base:p.base,panel:p.panel,strength152:p.strength});
  if(autoEffect){draft.effect=p.effect;draft.auto152=true}if(autoFrame){Object.assign(draft,{x:draft.composition162==='full'?90:p.x,y:p.y,wallX:p.x,wallY:p.y,zoom151:draft.composition162==='full'?100:w/h<1.15?80:100,wallZoom151:w/h>1.3?85:100});for(const k in ranges)ranges[k].value=draft[k]}
  effect.value=draft.auto152?'auto':draft.effect;
 }
  cropMode.onchange=()=>chooseCrop151(cropMode.value);
 // Drag or pinch only inside the live preview, never intercept page scrolling elsewhere.
 const fingers=new Map(),gesture=()=>{const a=[...fingers.values()];return a.length>1?{x:(a[0].x+a[1].x)/2,y:(a[0].y+a[1].y)/2,d:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)}:a[0]?{...a[0],d:0}:null};
 function adjust162(dx=0,dy=0,scale=1){
  if(!draft?.image)return;const x=previewWall151?'wallX':'x',y=previewWall151?'wallY':'y',z=previewWall151?'wallZoom151':'zoom151';
  const pic=preview.querySelector('.localPic150:not([hidden])'),ratio=(pic?.naturalWidth||pic?.width)/(pic?.naturalHeight||pic?.height),box=preview.getBoundingClientRect();
  const v=SmartArt151.frameMove162({x:draft[x],y:draft[y],zoom:draft[z]},box.width,box.height,ratio,dx,dy,scale,previewWall151&&draft[z]>=100);
  Object.assign(draft,{[x]:v.x,[y]:v.y,[z]:v.zoom});for(const k of [x,y,z])ranges[k].value=draft[k];updateFrame151()
 }
 preview.tabIndex=0;preview.setAttribute('aria-label',T('Przeciągnij zdjęcie, dwoma palcami zmień powiększenie, lub użyj klawiszy strzałek i plus/minus.','Drag image, pinch to zoom, or use arrows and plus/minus.','Перетягніть фото, змініть масштаб двома пальцями або клавішами стрілок і плюс/мінус.'));
 preview.addEventListener('pointerdown',e=>{if(!draft?.image||e.button!==0||fingers.size>=2)return;fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});try{preview.setPointerCapture(e.pointerId)}catch{}});
 preview.addEventListener('pointermove',e=>{if(!fingers.has(e.pointerId)||!draft)return;const a=gesture();fingers.set(e.pointerId,{x:e.clientX,y:e.clientY});const b=gesture();adjust162(b.x-a.x,b.y-a.y,a.d>8&&b.d>8?b.d/a.d:1)});
 for(const e of ['pointerup','pointercancel','lostpointercapture'])preview.addEventListener(e,v=>fingers.delete(v.pointerId));
 preview.addEventListener('keydown',e=>{const step={ArrowLeft:[-12,0,1],ArrowRight:[12,0,1],ArrowUp:[0,-12,1],ArrowDown:[0,12,1],'+':[0,0,1.1],'=':[0,0,1.1],'-':[0,0,1/1.1]}[e.key];if(step&&draft?.image){e.preventDefault();adjust162(...step)}});
 const zoomRow=E('div');zoomRow.className='localActions150';zoomRow.append(btn(T('− Oddal','− Zoom out','− Зменшити'),()=>adjust162(0,0,1/1.15)),btn(T('+ Przybliż','+ Zoom in','+ Збільшити'),()=>adjust162(0,0,1.15)));
 const stage=E('div');stage.className='localStage162';stage.append(previewSwitch,preview,zoomRow);
 const saveBtn=btn(T('Zapisz i zastosuj','Save and apply','Зберегти й застосувати'),async()=>{if(!draft||!draft.image||!name.value.trim())return say(T('Dodaj zdjęcie i nazwę.','Add an image and a name.','Додайте фото й назву.'));const it={...draft,name:name.value.trim().slice(0,40),effect:draft.effect,auto152:effect.value==='auto'};if(!valid(it))return;if(model.items.length>=6&&!model.items.some(x=>x.id===it.id))return say(T('Maksymalnie 6 motywów.','Up to 6 themes.','До 6 тем.'));await commit({items:[...model.items.filter(x=>x.id!==it.id),it],active:it.id});});
 saveBtn.className='primary';const cancel=btn(T('Anuluj edycję','Cancel edit','Скасувати редагування'),()=>edit(null,false));const autoFit=btn(T('✦ Dopasuj automatycznie','✦ Auto fit','✦ Автопідбір'),()=>{if(!draft?.image||!sourceCanvas151)return;cropMode.value='full';chooseCrop151('full',false);recolor151(true,true);showDraft()});const fActions=E('div');fActions.className='localActions150';fActions.append(saveBtn,cancel);
 effect.id='localEffect150';const studioNotice=E('p',T('Zapis własnego motywu zamknie Visual Studio bez zapisywania jego innych zmian.','Applying this theme closes Visual Studio without saving its other changes.','Застосування цієї теми закриє Visual Studio без збереження інших змін.'));studioNotice.className='cropHint151';
 form.append(field(T('Grafika z urządzenia','Image from device','Зображення з пристрою'),file),stage,compositionRow,autoFit,field(T('Nazwa','Name','Назва'),name),field(T('Animacja','Animation','Анімація'),effect),cropModesRow,cropHint,cropControls,frameControls,studioNotice,fActions);

 d.append(head,info,list,actions,form,status);document.body.append(d);
 async function openEditor162(options={}){
  if(d.open)return;refresh();const k=scope();open.disabled=true;
  try{const data=await read(k);if(scope()!==k)return;uiIdentity=k;model={items:(data.items||[]).filter(valid).slice(0,6),active:data.active};fromStudio162=!!options.fromStudio&&$('studio').open;studioNotice.hidden=!fromStudio162;drawList();say('');d.showModal();edit(options.active?model.items.find(it=>it.id===model.active)||null:null,!!(options.create||options.active||options.legacy));d.scrollTop=0;paint();if(options.legacy&&/^data:image\/(?:jpeg|png|webp);base64,/i.test(options.legacy))await importPhoto162(options.legacy,'Własne zdjęcie');}
  catch{alert(T('Pamięć lokalna niedostępna.','Local storage unavailable.','Локальне сховище недоступне.'))}finally{open.disabled=false}
 }
 const open=btn(T('Własne animowane motywy · lokalnie','Personal animated themes · local','Власні анімовані теми · локально'),()=>openEditor162());
 open.id='localThemeBtn150';$('studioBtn').after(open);
 function say(s){status.textContent=s}
 function drawList(){list.replaceChildren();if(!model.items.length)list.append(E('p',T('Brak własnych motywów.','No personal themes yet.','Власних тем ще немає.')));
  for(const it of model.items){const row=E('div');row.className='localActions150';const use=btn((it.id===model.active?'✓ ':'')+it.name,()=>commit({...model,active:it.id}));const editing=btn(T('Edytuj','Edit','Редагувати'),()=>edit(it));const del=btn(T('Usuń','Delete','Видалити'),()=>{if(confirm(T('Usunąć ten lokalny motyw?','Delete this local theme?','Видалити цю локальну тему?')))commit({items:model.items.filter(x=>x.id!==it.id),active:model.active===it.id?null:model.active})});row.append(use,editing,del);list.append(row)}off.disabled=!model.active
 }
 async function commit(next){if(busy150||uiIdentity!==scope())return;busy150=true;const k=uiIdentity;saveBtn.disabled=true;try{await write(k,next);if(scope()!==k)return;model=next;if(fromStudio162&&next.active&&$('studio').open){fromStudio162=false;$('studio').close()}clear();paint();if(!d.open)return;edit(null,false);drawList();say(T('Zapisano na tym urządzeniu.','Saved on this device.','Збережено на цьому пристрої.'))}catch{say(T('Nie zapisano. Sprawdź wolne miejsce.','Not saved. Check free space.','Не збережено. Перевірте вільне місце.'))}finally{busy150=false;saveBtn.disabled=false}}
 function edit(it,show=true){import151++;saveBtn.disabled=false;if(draftURL)URL.revokeObjectURL(draftURL);draftURL='';sourceCanvas151=null;fingers.clear();previewWall151=false;draft=show?(it?{...it,crop151:it.crop151?[...it.crop151]:SmartArt151.full(),mode151:it.mode151||'manual',zoom151:it.zoom151||100,wallZoom151:it.wallZoom151||100}:{id:crypto.randomUUID(),name:'',effect:'spark',auto152:true,accent:'#8adaff',base:'#202639',panel:'#293348',x:50,y:50,wallX:50,wallY:50,zoom151:100,wallZoom151:100,crop151:SmartArt151.full(),mode151:'full',composition162:'full'}):null;form.hidden=!show;d.dataset.edit162=String(show);if(show)d.scrollTop=0;list.hidden=show;actions.hidden=show;info.hidden=show;studioNotice.hidden=!fromStudio162;file.value='';if(!draft)return;name.value=draft.name;effect.value=draft.auto152?'auto':draft.effect;cropMode.value=draft.mode151;cropMode.disabled=true;cropControls.open=false;syncCrop151();for(const k in ranges)ranges[k].value=draft[k];if(draft.image){draftURL=imageURL(draft);const target=draft,im=new Image();im.src=draftURL;im.decode().then(()=>{if(draft!==target||!d.open)return;const c=E('canvas');c.width=im.naturalWidth;c.height=im.naturalHeight;c.getContext('2d').drawImage(im,0,0);sourceCanvas151=c;cropMode.disabled=false;showDraft()}).catch(()=>{})}showDraft()}
 function showDraft(){preview.replaceChildren();if(!draft)return;preview.dataset.wall151=String(previewWall151);cardPreview.setAttribute('aria-pressed',String(!previewWall151));full162.setAttribute('aria-pressed',String(draft.composition162==='full'));original162.setAttribute('aria-pressed',String(draft.composition162!=='full'));const hero=$('hero');if(hero?.clientWidth&&hero.clientHeight)preview.style.setProperty('--previewRatio162',String(Math.max(.5,Math.min(5,hero.clientWidth/hero.clientHeight))));wallPreview.setAttribute('aria-pressed',String(previewWall151));css(preview,draft);if(draftURL){preview.append(layer(draft,draftURL,previewWall151,sourceCanvas151));const swatch=E('div');swatch.className='localSwatches152';for(const k of ['base','panel','accent']){const chip=E('i');chip.style.background=draft[k];swatch.append(chip)}preview.append(swatch);if(previewWall151)preview.append(E('b',T('Tapeta · podgląd','Wallpaper · preview','Шпалери · перегляд')));else {
 const sample=E('div');sample.className='localSample162';sample.append(E('small',T('Wynagrodzenie z pracy · netto','Net pay','Зарплата нетто')),E('strong',money(336000)));const stats=E('div');for(const [a,b] of [[T('Czas pracy','Hours','Години'),'96 h'],[T('Dni pracy','Workdays','Робочі дні'),'12'],[T('Cel finansowy','Pay goal','Фінансова ціль'),'75%']]){const n=E('span');n.append(E('small',a),E('b',b));stats.append(n)}sample.append(stats);preview.append(sample)
 }}else preview.append(E('b',T('Wybierz grafikę','Choose an image','Виберіть зображення')))}
 effect.onchange=()=>{if(draft){draft.auto152=effect.value==='auto';if(draft.auto152)recolor151(true);else draft.effect=effect.value;showDraft()}};
 async function importPhoto162(input,label){
 const target=draft;if(!input||!target)return;const isFile=typeof input!=='string';if(isFile&&input.size>15000000)return say(T('Wybierz obraz do 15 MB.','Choose an image up to 15 MB.','Виберіть зображення до 15 МБ.'));
 const ticket=++import151;saveBtn.disabled=true;const temp=isFile?URL.createObjectURL(input):input;
 try{const im=new Image();im.src=temp;await im.decode();if(im.naturalWidth*im.naturalHeight>50000000)throw Error('size');const c=E('canvas'),s=Math.min(1,1400/Math.max(im.naturalWidth,im.naturalHeight));c.width=Math.max(1,Math.round(im.naturalWidth*s));c.height=Math.max(1,Math.round(im.naturalHeight*s));c.getContext('2d').drawImage(im,0,0,c.width,c.height);const blob=await new Promise(ok=>c.toBlob(ok,'image/jpeg',.84));if(!blob||blob.size>2000000)throw Error('size');const bytes=await blob.arrayBuffer();if(draft!==target||ticket!==import151||!d.open||uiIdentity!==scope())return;const nextURL=URL.createObjectURL(blob);if(draftURL)URL.revokeObjectURL(draftURL);draftURL=nextURL;draft.image=bytes;sourceCanvas151=c;draft.crop151=SmartArt151.full();cropMode.disabled=false;if(!name.value.trim())name.value=label.replace(/\.[^.]+$/,'').slice(0,40);chooseCrop151(cropMode.value,false);recolor151(true,true);showDraft();say(T('Grafika gotowa. Paleta dopasowana automatycznie.','Photo ready. Palette matched automatically.','Фото готове. Палітру підібрано автоматично.'))}
 catch{if(ticket===import151&&draft===target)say(T('Nie można odczytać obrazu. Spróbuj JPG lub PNG.','Cannot read image. Try JPG or PNG.','Не вдалося прочитати зображення. Спробуйте JPG або PNG.'))}finally{if(isFile)URL.revokeObjectURL(temp);if(ticket===import151)saveBtn.disabled=false}
 }
 file.onchange=()=>{const f=file.files[0];file.value='';if(f)importPhoto162(f,f.name)};
 d.addEventListener('close',()=>{edit(null,false);uiIdentity=null;fromStudio162=false;refresh()});
 $('studio').addEventListener('close',()=>setTimeout(refresh,0));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
 // Storage is separate from state.look, backups, cloud, Smart events and service worker caches.
 refresh();return {refresh,deactivateBuiltIn,openEditor162}
})();
