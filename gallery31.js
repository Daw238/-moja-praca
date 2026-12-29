const galleryFiles152={90:'art152-emerald-touring.webp',91:'art152-crimson.webp',92:'art152-neon-circuit.webp',107:'art152-solar.webp',108:'art152-storm.webp',110:'art152-astral.webp',112:'art152-sentinel.webp'};
const G31=(()=>{
 const local=s=>s.includes('|')?loc312(...s.split('|')):s;
 const categories=[
 ['Góry|Mountains|Гори',15,76,77],['Miasta|Cities|Міста',38,42,78],['Kosmos|Space|Космос',16,79,80],
 ['Ogrody|Gardens|Сади',27,81,82],['Dzikie zwierzęta|Wildlife|Дикі тварини',10,83,84],['Polarny świat|Polar world|Полярний світ',6,85,86],
 ['Morze|Sea|Море',87,88,89],['Motoryzacja|Motorsport & cars|Авто',90,91,92],['Fantasy|Fantasy|Фентезі',93,94,95],
 ['Sport|Sports|Спорт',96,97,98],['Retro|Retro|Ретро',99,100,101,118],['Święta|Holidays|Свята',102,103,104],
 ['Kawaii|Kawaii|Кавай',1,105,106],['Komiksy|Comics|Комікси',107,108,112],['Anime|Anime|Аніме',109,110,111],['Gastronomia|Food service|Гастрономія',117]
 ].map(([s,...ids])=>[local(s),ids]).sort(([a],[b])=>a.localeCompare(b,appLang312));
 const group=id=>categories.findIndex(([,ids])=>ids.includes(id));
 const names=[
 'Matterhorn','Alpejska chata|Alpine cabin|Альпійська хатина','Tokio|Tokyo|Токіо',
 'Saturn|Saturn|Сатурн','Na orbicie|In orbit|На орбіті','Prowansja|Provence|Прованс',
 'Słoneczniki|Sunflowers|Соняшники','Tygrys|Tiger|Тигр','Lis|Fox|Лис',
 'Lodowiec|Glacier|Льодовик','Niedźwiedź polarny|Polar bear|Білий ведмідь','Latarnia|Lighthouse|Маяк',
 'Pod żaglami|Under sail|Під вітрилами','Wieloryb|Whale|Кит','Emerald Touring',
 'Crimson Circuit · Racer','Neon Circuit · GT','Smoczy ogień|Dragon fire|Вогонь дракона',
 'Podniebny zamek|Sky castle|Небесний замок','Leśna wróżka|Forest fairy|Лісова фея','Koszykówka|Basketball|Баскетбол',
 'Pod reflektorami|Floodlights|Прожектори','MTB','Mixtape',
 'Winyl|Vinyl|Вініл','Arcade','Choinka|Christmas tree|Ялинка',
 'Halloween','Nowy Rok|New Year|Новий рік','Shiba Inu',
 'Panda|Panda|Панда','Solar Warden','Storm Forge',
 'Samuraj|Samurai|Самурай','Astral Atlas','Kitsune','Night Sentinel'];
 const colors='ffb797 bbe589 ff96c6 ddb1ff 82cdff e7b1ff ffdb6d ffb76c ffc08a 95d7ff bcdeff ffc875 ffb156 6feaff ffad90 ff8181 62eaff ffac86 eda7fc b1f198 ffaf69 c3e992 ffad80 f39bff ffb082 93dfff ffb99b ff9d60 ffd27c ffa7a1 b7de8a ffd77a 76caff ff9986 a7bcff ffb7d1 ff8585'.split(' ');
 names.forEach((s,j)=>{
 const base=['131635','0c2432','24132d','231336','0a2033','2e1936','123134','221717','10251e','0f2141','122441','0e1e30','28162a','062639','191727','230e1d','10162b','270f27','191433','0c241a','271129','0b202e','271329','230e33','241123','101032','121a36','210e22','17142f','49232b','162b24','242131','0b182c','301626','111932','142037','0a1435'][j];
 themes.push([local(s),'#'+colors[j],'#'+base,'#'+base,'#'+colors[j],'#'+base])
 });
 themes.push(['Golden Night','#e6bc71','#191611','#62451c','#ffe1a0','#110e0a'],
 ['Aurora Prism','#8cebc9','#131c2c','#416d87','#d1edff','#101c27'],
 ['Sapphire Horizon','#a9ceff','#111c36','#3a649a','#d3eaff','#101729'],
 ['Royal Nebula','#dec1ff','#201532','#754b99','#ffe1a9','#180f26'],
 ['105 · Stopiątka','#e4e6e9','#101114','#444850','#ffffff','#151619'],
 ['Pixel District','#8adaff','#151629','#3e405c','#f5b5d3','#151629']);
 const effects='snow firefly rain stars stars pollen pollen haze firefly snow snow beacon waves bubbles beam speed rain ember stars firefly beam beam speed neon neon neon snow ember sparkle petal leaf sparkle electric petal electric petal'.split(' ');
 const rewardMotifs622=['sunset','moon','gold','diamond','black','infinity','emerald','platinum','paradise','birthday','chameleon','universe','elite','night','aurora','horizon','nebula'];
 function rewardArt622(id,format){
 const j=id>=113?id-100:id-63,motif=rewardMotifs622[j];
 if(!motif)return '';
 const [,a,d,b,s,l]=themes[id-26],gem=({diamond:'diamond',emerald:'emerald',gold:'gold',night:'gold',black:'obsidian',elite:'crown',aurora:'opal',horizon:'sapphire',nebula:'amethyst'})[motif],legacy=id===113?' golden619':id>=114?' reward620-'+id:'';
 const particles=Array.from({length:format==='thumb'?0:6},(_,k)=>'<i class="rewardSpark622" style="--x622:'+((k*41+id)%91+4)+'%;--y622:'+((k*23+id)%79+6)+'%;--delay622:-'+(k*.83)+'s"></i>').join('');
 return '<div class="scene reward620 premiumScene622'+legacy+(format==='thumb'?' premiumStill622':'')+'" data-motif="'+motif+'" style="--ra622:'+a+';--rd622:'+d+';--rb622:'+b+';--rs622:'+s+';--rl622:'+l+'" aria-hidden="true"><div class="rewardLight622"></div><div class="rewardEmblem622"></div>'+(gem?' <img class="rewardJewel624" alt="" src="gems624-'+gem+'.webp">':'')+'<div class="rewardFacet622"></div>'+particles+'</div>'
 }
 function art(id,format){
 if(id===117)return '<div class="scene retired150" aria-hidden="true" style="background:linear-gradient(145deg,#444850,#151619)"></div>';
 if(id===118)return '<div class="scene pixel150" aria-hidden="true"><canvas data-pixel150="'+format+'" width="280" height="460"></canvas></div>';
 if(id>=63&&id<=75||id>=113&&id<=116)return rewardArt622(id,format);
 const kind=id===27?"petal":effects[id-76];
 const fx=!kind||format==='thumb'?'':'<div class="air31 '+kind+'">'+Array.from({length:['beacon','beam','neon','haze','electric'].includes(kind)?1:kind==='waves'?7:14},(_,j)=>{
 const x=(j*37+id*13)%100,y=(j*47+id*7)%95;
 return '<i style="left:'+x+'%;top:'+(kind==='waves'?65+y*.35:y)+'%;--lag:-'+((j+id)*.71%6).toFixed(2)+'s;--d:'+(3+(j%6)*.67)+'s;--sz31:'+(2+j%4)+'px"></i>'
 }).join('')+'</div>';
 const src=galleryFiles152[id]||(format==="thumb"&&id>=76&&id<=111?"":id===27?'scene13.webp':'g'+id+'.webp');
 return '<div class="scene still31" style="background:center / cover no-repeat url('+src+');background-position:'+(format==='wall'?(id===27?'50%':'78%'):'62%')+' 44%">'+fx+'</div>'
 }
 return {group,categories,active:i=>group(i)>=0,art,rewardArt622}
})();

const Fit032=(()=>{
 const T=s=>loc312(...s.split('|'));
 const preset={1:3,6:14,10:12,15:6,16:12,18:14,19:12,20:10,21:6,26:14,27:3,38:10,42:4};
 [14,14,12,2,14,6,4,3,11,10,6,8,12,6,14,14,6,5,12,11,5,10,9,12,7,14].forEach((n,j)=>preset[j+50]=n);
 [6,10,8,12,12,2,3,5,11,10,3,14,10,10,5,7,4,4,12,3,11,6,4,2,3,1,12,6,9,3,11,12,5,2,1,14,6].forEach((n,j)=>preset[j+76]=n);
 preset[113]=14;preset[114]=3;preset[115]=12;preset[116]=14;preset[117]=0;preset[118]=0;
 const pattern=i=>preset[i]??0;
 const canonical=i=>i===13?27:i;
 const idOf=l=>canonical(l.fx32?.theme>=0?l.fx32.theme+26:l.art||0);
 const wallpaperId=(v,i)=>v==='auto'?i:v==='off'||v==='own'?0:canonical(v.startsWith('a')?+v.slice(1):+v+26);
 const valid=x=>x===undefined||!!(x&&typeof x==='object'&&!Array.isArray(x)&&Object.entries(x).every(([k,v])=>/^w?[1-9]\d{0,2}$/.test(k)&&+k.replace('w','')<=118&&Array.isArray(v)&&v.length===3&&v.every((n,i)=>Number.isInteger(n)&&n>=(i?-100:35)&&n<=(i?100:230))));
 let draft={},active={};
 const start=l=>draft=structuredClone(l.frames032||{});
 const get=(k,frames)=>frames[k]||[100,0,0];
 function apply(node,k,frames=active){
 if(!node)return;
 node.classList.remove('framed032','soft032');
 if(!k||!frames[k])return;
 const [z,x,y]=get(k,frames),scale=z/100;
 node.classList.add('framed032');
 if(z<100||x||y)node.classList.add('soft032');
 const horizontal=String(k).startsWith('w');
 const wide=horizontal?Math.max(1,1/scale):1,tall=horizontal?1:Math.max(1,1/scale);
 for(const [key,val] of Object.entries({wide:wide*100+'%',tall:tall*100+'%',left:(1-wide)*50+'%',top:(1-tall)*50+'%',scale,dx:x*.48/wide+'%',dy:y*.48/tall+'%'}))node.style.setProperty('--f32'+key,val)
 }
 // Automatic card fit respects a deliberately saved manual framing.
 function cardFit154(node,id,frames=active,photoManual=false){
  if(!node)return;
  const manual=!!frames[id]?.some((v,j)=>v!==[100,0,0][j])||photoManual;
  const kind=id>=5&&id<=8?'atlas':id===9?'photo':node.matches('svg')?'vector':node.matches('.pixel150')?'pixel':node.matches('.premiumScene622,.retired150')?'native':'image';
  node.dataset.fit154=kind;node.dataset.manual154=String(manual);
  // Dedicated full compositions supplement (never replace) legacy assets or saved framing.
  if(!manual&&kind==='image'&&(id===16||id===27))node.dataset.compose156=id===16?'meteor':'sakura';else delete node.dataset.compose156;
  if(!manual)node.classList.remove('framed032','soft032');
  if(node.matches('svg'))node.setAttribute('preserveAspectRatio',manual?'xMidYMid slice':'xMaxYMid meet');
 }
 function main(){
 const id=canonical(classic?+document.body.dataset.art:theme+26);
 const old=$('hero').querySelector('.art');
 old.querySelector('.copy032')?.remove();old.classList.remove('cut032');
 cardFit154(old,id,active,document.body.dataset.photoManual154==='true');
 if(classic&&id&&id!==9&&active[id]?.some((v,j)=>v!==[100,0,0][j])){
 const copy=document.createElement('div'),css=getComputedStyle(old);
 copy.className='copy032';copy.style.backgroundImage=css.backgroundImage;copy.style.backgroundPosition=css.backgroundPosition;copy.style.backgroundSize=css.backgroundSize;
 old.prepend(copy);old.classList.add('cut032');apply(copy,id)
 }
 apply($('banner').firstElementChild,id);cardFit154($('banner').firstElementChild,id);Fit155.queue();
 const w=$('wall'),key=wallpaperId($('paper').value,id);
 const layer=w.querySelector('.print032');
 if(!key){layer?.remove();return}
 if(w.firstElementChild!==layer)apply(w.firstElementChild,'w'+key);
 // Only the copied body pattern is reusable. The wallpaper and its framing above
 // still update independently. Reading computed styles here forces a style flush.
 const body=document.body,root=document.documentElement;
 const pattern=JSON.stringify([body.dataset.pattern,body.className,body.style.getPropertyValue('--a'),
  body.dataset.localTheme150,body.style.getPropertyValue('--localAccent150'),
  root.hasAttribute('data-safe60'),root.classList.contains('preparing196'),matchMedia('(forced-colors: active)').matches]);
 if(layer?.pattern200===pattern)return;
 const style=getComputedStyle(body),print=layer||document.createElement('div');
 print.style.backgroundImage=style.backgroundImage;print.style.backgroundSize=style.backgroundSize;print.pattern200=pattern;
 if(!layer){print.className='print032';w.append(print)}
 }
 function controls(prefix,key,frames,run,opened=false){
 const el=document.createElement('details');el.className='fit032';el.id=prefix+'Box';el.open=opened;
 const title=document.createElement('summary');el.append(title);
 const labels=['Powiększenie|Zoom|Масштаб','Lewo / prawo|Left / right|Ліворуч / праворуч','Góra / dół|Up / down|Вгору / вниз'];
 const inputs=labels.map((s,j)=>{
 const row=document.createElement('label'),range=document.createElement('input'),out=document.createElement('output');
 range.type='range';range.min=j?-100:35;range.max=j?100:230;range.step=1;range.id=prefix+j;
 row.append(T(s),out,range);el.append(row);
 range.oninput=e=>{
 e.stopPropagation();const k=key();if(!k)return;
 const data=[...get(k,frames())];data[j]=+range.value;frames()[k]=data;sync();run()
 };
 return [range,out]
 });
 el.append(button33(T('Przywróć kadr|Reset framing|Скинути кадр'),()=>{delete frames()[key()];sync();run()}));
 function sync(){
 const k=key();el.hidden=!k||k===9;
 const values=get(k,frames());
 title.textContent=T('Dopasuj kadr|Adjust framing|Налаштувати кадр')+' · '+values[0]+'%';
 inputs.forEach(([slider,out],j)=>{slider.value=values[j];out.textContent=values[j]+'%'})
 }
 el.sync=sync;sync();return el
 }
 function mount(){
 $('tog33').after(controls('fit032',()=>canonical(chosen33()),()=>draft,refresh33));
 $('paper').closest('label').after(controls('wall032',()=>{const id=wallpaperId($('paper').value,canonical(chosen33()));return id?'w'+id:0},()=>draft,refresh33))
 }
 function preview(){
 $('fit032Box').sync();$('wall032Box').sync();
 if($('walls').hidden){const n=$('sample32').querySelector('.scene,.pic33'),id=canonical(chosen33());apply(n,id,draft);cardFit154(n,id,draft,document.body.dataset.photoManual154==='true');}
 }
 return {pattern,canonical,idOf,valid,start,apply,controls,main,mount,preview,load:l=>active=l.frames032||{},draft:()=>draft}
})();


// Smart Theme Fit 2.0: render-only, one coalesced resize observer; no saved preferences.
const Fit155=(()=>{
 const ratios={"art152-astral.webp":1.788961,"art152-celestial.webp":1.7980456,"art152-crimson.webp":1.788961,"art152-emerald-arena.webp":1.7922078,"art152-emerald-touring.webp":1.7980456,"art152-midnight.webp":1.7947883,"art152-neon-circuit.webp":1.7947883,"art152-prism.webp":1.788961,"art152-royal-arena.webp":1.788961,"art152-sentinel.webp":1.788961,"art152-solar.webp":1.788961,"art152-stellar.webp":1.7922078,"art152-storm.webp":1.7922078,"art152-strawberry.webp":1.788961,"art152-sunset.webp":1.7947883,"art152-tokyo.webp":4.0714286,"art152-velvet.webp":1.788961,"art152-verdant.webp":1.7947883,"art152-winter.webp":1.7922078,"g100.webp":1.5135135,"g101.webp":1.5135135,"g102.webp":1.5135135,"g103.webp":1.5135135,"g104.webp":1.5135135,"g105.webp":1.5135135,"g106.webp":1.5135135,"g109.webp":1.5135135,"g111.webp":1.5135135,"g76.webp":1.5135135,"g77.webp":1.5135135,"g78.webp":1.5135135,"g79.webp":1.5135135,"g80.webp":1.5135135,"g81.webp":1.5135135,"g82.webp":1.5135135,"g83.webp":1.5135135,"g84.webp":1.5135135,"g85.webp":1.5135135,"g86.webp":1.5135135,"g87.webp":1.5135135,"g88.webp":1.5135135,"g89.webp":1.5135135,"g93.webp":1.5135135,"g94.webp":1.5135135,"g95.webp":1.5135135,"g96.webp":1.5135135,"g97.webp":1.5135135,"g98.webp":1.5135135,"g99.webp":1.5135135,"scene10.webp":4.2653061,"scene11.webp":4.3541667,"scene12.webp":4.0063898,"scene13.webp":3.9936306,"scene15.webp":3.9936306,"scene16.webp":4.0063898};
 // Height budget is for the collapsed card; opening extra details never enlarges art.
 function plan(w,h,header,ratio,dense=false,hasMetrics=true){
  if(![w,h,header,ratio].every(Number.isFinite)||w<=0||h<=0||ratio<=0)return null;
  const maxH=Math.min(h,w/ratio),base=Math.min(h,Math.max(header,h*.67));
  const mode=(!hasMetrics||!dense&&w>=300&&maxH<=h*.86||ratio>=1.75&&maxH<=h*.77)?'C':'B';
  const height=Math.min(maxH,mode==='C'?h:base);
  return {mode,width:height*ratio,height}
 }
 let photoKey='',photoRatio=0,photoJob=0,frame=0,observer=null,observed=new Set();
 // Natural dimensions for future image files absent from the bundled ratio index.
 const measured=new Map();
 function measure(src){
  if(!src||!/^url\(/.test(src))return 0;
  if(measured.has(src))return measured.get(src);
  if(measured.size>=64)measured.delete(measured.keys().next().value);
  measured.set(src,0);const im=new Image();
  im.onload=()=>{if(measured.has(src)){measured.set(src,im.naturalWidth/im.naturalHeight);queue()}};
  im.src=src.slice(4,-1).replace(/^[\"']|[\"']$/g,'');return 0;
 }
 function source(n,kind){
  if(kind==='local'){const im=n.querySelector('img:not([hidden])');return im?.src?'url('+JSON.stringify(im.src)+')':''}
  if(n===n.closest('.payScene109')?.querySelector(':scope > .art'))return document.body.style.getPropertyValue('--image').trim();
  return n.style.backgroundImage||'';
 }
 function composition(ratio,kind,full){
  return full?'deep':ratio>=2.6&&['image','atlas','photo','local'].includes(kind)?'atmosphere':'';
 }

 function photo(){
  const url=document.body.style.getPropertyValue('--image').trim();
  if(!url.startsWith('url('))return 0;
  if(url!==photoKey){photoKey=url;photoRatio=0;const g=++photoJob,img=new Image();img.onload=()=>{if(g===photoJob){photoRatio=img.naturalWidth/img.naturalHeight;queue()}};img.src=url.slice(4,-1).replace(/^["']|["']$/g,'')}
  return photoRatio
 }
 function ratioFor(n,kind){
  if(n.dataset.compose156)return 1.5;
  if(kind==='atlas')return 4.04;
  if(kind==='photo')return photo();
  if(kind==='local'){const pic=n.querySelector('canvas:not([hidden]),img:not([hidden])');return pic?.matches('canvas')?pic.width/pic.height:pic?.naturalWidth/pic?.naturalHeight}
  if(kind==='pixel'){const c=n.querySelector('canvas');return c?.width/c?.height}
  if(kind==='native')return 2;
  if(n.matches('svg')){const b=n.viewBox.baseVal;return b.width/b.height}
  if(n===n.closest('.payScene109')?.querySelector(':scope > .art')){
   const id=+document.body.dataset.art;if(id>=18)return 480/140;
   return ratios[classicFiles152[id]||'scene'+id+'.webp']||measure(source(n,kind))
  }
  const file=(n.style.backgroundImage||'').match(/(?:^|[/"'(])([^/"'()]+\.webp)(?:["')]|$)/)?.[1];
  return ratios[file]||measure(source(n,kind))
 }
 function reset(root){delete root.dataset.fit155;delete root.dataset.fitKind155;delete root.dataset.composition156;delete root.dataset.composePalette156;root.style.removeProperty('--fit155w');root.style.removeProperty('--fit155h');root.style.removeProperty('--fit156src')}
 function refresh(root){
  if(!root?.isConnected)return;
  const header=root.querySelector(':scope > .payScene109');if(!header){reset(root);return}
  const r=root.getBoundingClientRect(),hr=header.getBoundingClientRect(),extra=root.querySelector('.payExtra655');
  let anchor=extra?.previousElementSibling;while(anchor?.hidden)anchor=anchor.previousElementSibling;const cs=getComputedStyle(root);
  const end=anchor?anchor.getBoundingClientRect().bottom+parseFloat(cs.paddingBottom||0)+parseFloat(cs.borderBottomWidth||0):r.bottom;
  const collapsedH=Math.max(header.clientHeight,end-hr.top-2);
  root.style.setProperty('--payArtH177',Math.max(header.clientHeight,end-r.top).toFixed(2)+'px');
  const local=header.querySelector(':scope > .localLayer150'),banner=header.querySelector(':scope > #banner,:scope > .previewBanner109'),classicArt=header.querySelector(':scope > .art');
  const n=local||(document.body.dataset.fx==='1'?banner?.firstElementChild:classicArt);
  const kind=local?'local':n?.dataset.fit154;
  if(['full','original'].includes(local?.dataset.composition162)){reset(root);return}
  if(!n||!kind||!local&&document.body.dataset.fx==='0'&&document.body.dataset.art==='0'||n.dataset.manual154==='true'||n.dataset.manual155==='true'){reset(root);return}
  const w=header.clientWidth,headerH=header.clientHeight,h=collapsedH;
  const ratio=ratioFor(n,kind),metrics=root.querySelector('#metrics,[data-pay655="metrics"]'),hasMetrics=!!metrics&&!metrics.hidden&&metrics.childElementCount>0;
  const total=header.querySelector('strong'),dense=hasMetrics&&(!!metrics.querySelector('progress')||w<310||((total?.textContent||'').length>13));
  const comp=composition(ratio,kind,n.dataset.compose156);
  const p=plan(w,h,headerH,ratio,dense,comp==='deep'?false:hasMetrics);if(!p){reset(root);return}
  root.dataset.fit155=p.mode;root.dataset.fitKind155=kind;
  if(comp){root.dataset.composition156=comp;
   if(comp==='deep')root.dataset.composePalette156=n.dataset.compose156;else delete root.dataset.composePalette156;
   if(comp==='atmosphere'){const src=source(n,kind);if(src&&src.startsWith('url('))root.style.setProperty('--fit156src',src);else root.style.removeProperty('--fit156src')}
   else root.style.removeProperty('--fit156src');
  }else{delete root.dataset.composition156;delete root.dataset.composePalette156;root.style.removeProperty('--fit156src')}
  const set=(k,v)=>{const s=v.toFixed(2)+'px';if(root.style.getPropertyValue(k)!==s)root.style.setProperty(k,s)};
  set('--fit155w',p.width);set('--fit155h',p.height);
 }
 function run(){
  frame=0;const roots=new Set(document.querySelectorAll('#hero,.payPreview655'));
  if(typeof ResizeObserver!=='undefined'){
   observer??=new ResizeObserver(queue);
   for(const root of observed)if(!roots.has(root)){observer.unobserve(root);observed.delete(root)}
   for(const root of roots)if(!observed.has(root)){observer.observe(root);observed.add(root)}
  }
  roots.forEach(refresh)
 }
 function queue(){if(!frame)frame=requestAnimationFrame(run)}
 window.addEventListener('resize',queue,{passive:true});
 return {plan,queue,refresh,composition}
})();
window.Fit155=Fit155;
