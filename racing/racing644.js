/* Fajranto Drag Racing 0.6.44. Private beta via Fajranto only. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else factory(root,root.document)})(typeof window==='undefined'?globalThis:window,function(window,document){
'use strict';
const url=new URL(window.location.href),params=url.searchParams;
const bridge=window.frameElement?.raceBridge222||null;
// The previous standalone route may still be bookmarked. Never start or load
// the game engine there, even when the old HTML is restored from cache.
if(!bridge?.allowed?.()&&!(typeof module==='object'&&module.exports&&!bridge)){
 const text=({en:'Open this game from Fajranto.',uk:'Відкрий гру з Fajranto.'})[window.navigator?.language?.slice(0,2)]||'Otwórz grę z aplikacji Fajranto.';
 const home=document.createElement('a');home.href='../';home.textContent=text;
 home.style.cssText='display:block;color:white;text-align:center;padding:32px';
 document.getElementById('racingApp642').replaceChildren(home);
 return
}
const prefKey='fajranto:racing:'+new URL('.',url).pathname+':';
function get(k,d){try{if(bridge)return bridge.pref(k,d);return JSON.parse(window.localStorage.getItem(prefKey+k))??d}catch{return d}}
function put(k,v){try{if(bridge)return bridge.setPref(k,v);window.localStorage.setItem(prefKey+k,JSON.stringify(v));return true}catch{return false}}
const langs=['pl','en','uk'],requested=params.get('lang'),stored=get('lang',null),browserLang=String(window.navigator?.language||'pl').slice(0,2);
const language=langs.includes(requested)?requested:langs.includes(stored)?stored:langs.includes(browserLang)?browserLang:'pl';
if(requested===language)put('lang',language);
const T=s=>s.split('|')[langs.indexOf(language)]||s;
document.documentElement.lang=language;
const E=(tag,cls='',txt='')=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
const B=(s,f,id)=>{const b=E('button','b60',s);b.type='button';b.onclick=f;if(id)b.id=id;return b};
const q=params.get('quality');if(['eco','balanced','ultra'].includes(q)&&get('frwQuality639',null)===null)put('frwQuality639',q);
const masterQuiet=params.get('quiet')==='1'||url.pathname.endsWith('/quiet222.html');
const quietLabel=T('Wyciszono w Fajranto Games|Muted in Fajranto Games|Звук вимкнено у Fajranto Games');
const sound=params.get('sound');if(!masterQuiet&&['0','1'].includes(sound)&&get('fdrSound641',null)===null)put('fdrSound641',sound==='1');
let frwEngine639=null;
function loadFrw639(){
 if(window.FDR644)return Promise.resolve(window.FDR644);
 if(frwEngine639)return frwEngine639;
 frwEngine639=new Promise((resolve,reject)=>{
  const script=E('script');script.src='./fdr644.js';script.async=true;
  script.onload=()=>{script.remove();window.FDR644?resolve(window.FDR644):reject(Error('FDR'))};
  script.onerror=()=>{script.remove();reject(Error('FDR'))};document.head.append(script)
 }).catch(e=>{frwEngine639=null;throw e});
 return frwEngine639
}
function frwCatalog639(){
 return [
 ['race',T('Wyścigi drag|Drag races|Дрег-перегони'),T('402 m · Demo|402 m · Demo|402 м · Демо'),T('Wyścig na 402 m, manualna skrzynia i nitro. Test mechaniki bez nagród.|402 m race, manual gears and nitro. Gameplay test without rewards.|Перегони на 402 м, ручна коробка й нітро. Тест без нагород.'),'frw639-race.webp','cyan'],
 ['career',T('Kariera|Career|Кар’єра'),T('Twoja droga do legendy|Your road to legend|Ваш шлях до легенди'),T('Planowany rozwój od aut startowych do supersamochodów. Racing REP otworzy nowe klasy i wydarzenia, a Fajro Coins pozwolą kupować pojazdy i części.|Planned progression from starter cars to supercars. Racing REP will open classes and events; Fajro Coins will buy cars and parts.|Планований розвиток від стартових авто до суперкарів. Racing REP відкриватиме класи й події, а Fajro Coins — авто та деталі.'),'frw639-career.webp','red'],
 ['garage',T('Garaż|Garage|Гараж'),'Fajranto Garage',T('Tu znajdzie się kolekcja fikcyjnych samochodów, ich specyfikacje i podgląd. FDR Prototype 01 dostępny jest w demonstracji wyścigu.|Your collection of fictional cars, specifications and previews will appear here. FDR Prototype 01 is available in the race demo.|Тут буде колекція вигаданих авто, характеристики та перегляд. FDR Prototype 01 доступне в демо перегонів.'),'frw639-garage.webp','cyan'],
 ['tuning',T('Tuning|Tuning|Тюнінг'),T('Osiągi · Wygląd|Performance · Style|Характеристики · Стиль'),T('Plan: lakiery, felgi i nadwozie oraz części wpływające na rzeczywiste osiągi. W tej wersji nie ma jeszcze modyfikacji.|Planned: paint, wheels and bodywork plus parts affecting actual performance. No upgrades in this version.|План: кольори, диски, кузов та деталі, що впливатимуть на характеристики. У цій версії модифікацій ще немає.'),'frw639-tuning.webp','red'],
 ['dealer',T('Salon aut|Car dealer|Автосалон'),T('Kupuj · Sprzedawaj|Buy · Sell|Купуйте · Продавайте'),T('Plan: auta w zbalansowanych przedziałach cenowych, kupno i sprzedaż za Fajro Coins. Bez płatności prawdziwymi pieniędzmi.|Planned: balanced price ranges, buying and selling for Fajro Coins. No real-money payments.|План: збалансовані ціни, купівля й продаж за Fajro Coins. Без платежів реальними грошима.'),'arcade638-cover.webp','violet'],
 ['events',T('Eventy|Events|Події'),T('Specjalne wyścigi|Special races|Особливі перегони'),T('Wydarzenia i wyzwania sezonowe pojawią się w kolejnych etapach. Obecnie dostępne jest demo 402 m.|Seasonal events and challenges are planned. The 402 m demo is currently available.|Сезонні події та виклики заплановано. Зараз доступне демо на 402 м.'),'frw639-drive.webp','violet'],
 ['night','Night Rivals',T('Wydarzenie specjalne|Special event|Особлива подія'),T('Planowane nocne zawody drag racing. Nie ma jeszcze aktywnego wydarzenia ani nagród.|Planned night drag racing competition. No event or rewards are active yet.|Заплановані нічні змагання. Подія та нагороди ще не активні.'),'arcade638-cover.webp','cyan'],
 ['spins','Fajranto Spins',T('Nagrody · Edycje specjalne|Rewards · Special editions|Нагороди · Спецвидання'),T('Plan: zdobywane podczas gry losowania z jawnymi szansami i nagrodami dopasowanymi do kariery. Spiny nie będą sprzedawane za realne pieniądze ani monety gry.|Planned: earned spins with disclosed odds and career-balanced rewards. Spins will not be sold for real money or game currency.|План: розіграші, зароблені у грі, з відкритими шансами й збалансованими нагородами. Без продажу за гроші чи ігрову валюту.'),'frw639-spins.webp','violet']
 ]
}
// Standalone game: no work-app UI or account state. No economy writes in this demo.
function arcadeCenter639(){
 const d=document.getElementById('racingApp642'),host=E('div','frwHost639'),catalog=frwCatalog639();
 const head=E('header','row head60'),brand=E('strong'),wallet=E('div','frwWallet639');
 const leave=button(T('Fajranto ↗|Fajranto ↗|Fajranto ↗'),()=>{dispose();if(bridge)bridge.leave();else window.location.assign('../')},'fdrLeave642');
 d.replaceChildren(head);head.append(brand,wallet,leave);
 brand.replaceChildren(E('span','frwBrand639','FAJRANTO'));const word=E('span','frwWord639');word.append(E('span','','DRAG '),E('em','','RACING'));brand.append(word);
 function records(x){
  const best=x?(x.bestMs/1000).toFixed(3)+' s':'—';
  wallet.replaceChildren();
  for(const [label,symbol,text] of [[T('Rekord|Best|Рекорд'),'★',best],[T('Wygrane|Wins|Перемоги'),'✓',x?.wins||0],[T('Na mecie|Finishes|Фініші'),'◆',x?.races||0]]){
   const n=E('div','frwMetric639'),value=E('span','frwMetricValue643');
   value.append(E('small','',label),E('strong','',String(text)));n.append(E('span','frwMetricIcon643',symbol),value);
   n.setAttribute('aria-label',label+' · '+text);wallet.append(n)
  }
 }
 if(bridge)records(bridge.read());
 else for(const [label,symbol] of [['Racing REP','★'],['Fajro Coins','FC'],['Spins','◉']]){const n=E('div','frwMetric639'),value=E('span','frwMetricValue643');value.append(E('small','',label),E('strong','','—'));n.append(E('span','frwMetricIcon643',symbol),value);n.setAttribute('aria-label',label+' · '+T('W przygotowaniu|In development|У розробці'));wallet.append(n)}
 const back=B('‹',()=>show('home'),'frwBack639');back.hidden=true;back.setAttribute('aria-label',T('Wróć do menu FDR|Back to FDR menu|Назад до меню FDR'));head.insertBefore(back,brand);
 let visualsController=null,released=false,epoch=0,game=null,page='',fullElement=null,disposeViewport=null,quality=get('frwQuality639', 'balanced'),soundOn=!masterQuiet&&get('fdrSound641',true)!==false;
 if(!['eco','balanced','ultra'].includes(quality))quality='balanced';
 d.append(host);
 // A single orientation transform covers the menu and race. Never rotate the race twice.
 function syncOrientation(){const w=window.innerWidth||document.documentElement.clientWidth||d.clientWidth,h=window.innerHeight||document.documentElement.clientHeight||d.clientHeight;d.dataset.fdrRotated=String(w<h);}
 const orientationListeners=[[window,'resize'],[window,'orientationchange'],[window.visualViewport,'resize'],[document,'fullscreenchange'],[document,'webkitfullscreenchange']];
 function watchOrientation(){for(const [target,event] of orientationListeners)target?.addEventListener?.(event,syncOrientation);syncOrientation()}
 function unwatchOrientation(){for(const [target,event] of orientationListeners)target?.removeEventListener?.(event,syncOrientation)}
 watchOrientation();
 const nativeFullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function exitNative(el){if(!el||nativeFullElement()!==el)return;try{window.screen?.orientation?.unlock()}catch{}try{const fn=document.exitFullscreen||document.webkitExitFullscreen;Promise.resolve(fn?.call(document)).catch(()=>{})}catch{}}
 function dispose(){epoch++;visualsController?.abort();visualsController=null;disposeViewport?.();disposeViewport=null;if(game){game.dispose();game=null}if(fullElement){const el=fullElement;fullElement=null;exitNative(el)}}
 function onLock(){if(page==='race'&&game){const phase=game.getState()?.phase;if(phase==='countdown'||phase==='race')game.pause(true)}}
 function release(){
  if(released)return;
  released=true;dispose();unwatchOrientation();
  for(const [name,fn] of hooks)window.removeEventListener?.(name,fn);
  host.replaceChildren()
 }
 const hooks=[
  ['games-lock222',onLock],['games-release222',release],
  ['pagehide',e=>{if(e.persisted){dispose();unwatchOrientation()}else release()}],
  ['pageshow',e=>{if(e.persisted&&!released){watchOrientation();show('home')}}],
  ['keydown',e=>{if(e.key==='Escape'&&page!=='home'&&!nativeFullElement()){e.preventDefault();show('home')}}]
 ];
 for(const [name,fn] of hooks)window.addEventListener(name,fn);
 function button(label,fn,cls=''){const b=B(label,fn);if(cls)b.classList.add(cls);return b}
 // Small monochrome navigation icons, no image requests or runtime library.
 const glyphs={home:'M3 11 12 3l9 8v10h-6v-6H9v6H3z',race:'M5 21V3m0 1h14l-2 4 2 4H5m5-8v4h5v4M5 8h5',career:'M4 21V3m0 1h15l-2 4 2 4H4m5-8v4h5v4M4 8h5',garage:'M3 21V10l9-7 9 7v11M6 17l2-5h8l2 5v4m-12 0v-4h12M7 21h2m6 0h2',tuning:'M4 20 17 7m-2-3 2 3 3 1 1-4-1-2m-16 3 15 15M3 3l3 1 2 4-2 2-4-2zm1 17 2 2 3-3-2-2z',dealer:'M2 3h3l3 12h11l3-9H6m3 13v1m9-1v1',spins:'M12 2a10 10 0 1 1 0 20 10 10 0 1 1 0-20zm0 0v20M2 12h20M5 5l14 14m0-14L5 19',events:'M4 5h16v16H4zm0 5h16M8 3v4m8-4v4m-4 5 1 2 3 1-2 2 1 2-3-1-2 1 1-2-2-2 2-1z',night:'M20 15a9 9 0 1 1-11-11 8 8 0 0 0 11 11zM18 3v6m-3-3h6',settings:'M10 3h4l1 3 3 1 3 1v4l-3 1-1 3-1 3h-4l-1-3-3-1-3-1v-4l3-1 1-3zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'};
 function glyph(k){const n=E('span','frwIcon643');n.setAttribute('aria-hidden','true');n.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+glyphs[k]+'"/></svg>';return n}
 function nav(){
  const n=E('nav','frwNav639');n.setAttribute('aria-label',T('Menu FDR|FDR menu|Меню FDR'));
  for(const [k,name] of [['home',T('Start|Home|Старт')],['race',T('Wyścigi|Races|Перегони')],['garage',T('Garaż|Garage|Гараж')],['dealer',T('Salon|Dealer|Салон')],['spins','Spins'],['settings',T('Ustawienia|Settings|Налаштування')]]){
   const b=button('',()=>show(k),'frwNavBtn639');b.dataset.nav=k;b.append(glyph(k),E('span','',name));if(page===k)b.setAttribute('aria-current','page');n.append(b)
  }return n
 }
 function tile(entry){
  const [k,title,sub,desc,art,tone]=entry,b=button('',()=>show(k),'frwTile639');
  b.dataset.frwPage=k;b.dataset.tone=tone;b.style.setProperty('--frw-art','url("../'+art+'")');
  const label=E('span','frwTileLabel643');label.append(glyph(k),E('span','frwTileTitle639',title));
  const status=E('span','frwTileState639',k==='race'?T('GRAJ ›|PLAY ›|ГРАТИ ›'):T('WKRÓTCE|SOON|СКОРО'));
  b.append(label,E('span','frwTileSub639',sub),status);return b
 }
 function home(){
  const grid=E('div','frwGrid639');
  for(const k of ['career','race','events','garage','tuning','dealer','spins','night'])grid.append(tile(catalog.find(x=>x[0]===k)));
  host.append(grid,nav())
 }
 function preview(k){
  const entry=catalog.find(x=>x[0]===k);
  if(!entry)return show('home');
  const panel=E('section','frwPreview639'),[id,title,sub,desc,art,tone]=entry;panel.dataset.tone=tone;panel.style.setProperty('--frw-art','url("../'+art+'")');
  panel.append(E('span','frwTileState639',T('W przygotowaniu|In development|У розробці')),E('h2','',title),E('p','',desc),button(T('Zagraj w demo 402 m|Play the 402 m demo|Грати в демо 402 м'),()=>show('race'),'frwPrimary639'));
  host.append(panel,nav())
 }
 function settings(){
  const panel=E('section','frwSettings639'),graphic=E('section','frwSettingCard643'),audio=E('section','frwSettingCard643'),langRow=E('section','frwSettingCard643'),controls=E('section','frwSettingCard643');
  graphic.append(E('h2','',T('Grafika|Graphics|Графіка')));
  const choices=E('div','frwQualityOptions643'),note=E('small','frwSaveNote639');note.hidden=true;
  const buttons=[];
  for(const [v,title,sub] of [['eco','Eco','30 FPS'],['balanced','Balanced','60 FPS'],['ultra','Ultra','60 FPS · HD']]){
   const b=button('',()=>{quality=v;const saved=put('frwQuality639',quality);for(const x of buttons)x.setAttribute('aria-pressed',String(x.dataset.quality===v));note.hidden=saved;note.textContent=saved?'':T('Ustawiono na tę sesję.|Set for this session.|Встановлено на цей сеанс.')},'frwOption643');
   b.dataset.quality=v;b.setAttribute('aria-pressed',String(quality===v));b.append(E('strong','',title),E('small','',sub));buttons.push(b);choices.append(b)
  }
  graphic.append(choices,E('small','',T('Docelowa płynność zależy od sprzętu.|Target frame rate depends on your device.|Частота кадрів залежить від пристрою.')),note);
  const mute=button('',()=>{if(masterQuiet)return;soundOn=!soundOn;put('fdrSound641',soundOn);soundLabel()},'frwOption643');
  function soundLabel(){mute.disabled=masterQuiet;mute.textContent=masterQuiet?quietLabel:soundOn?T('Dźwięk włączony|Sound on|Звук увімкнено'):T('Dźwięk wyłączony|Sound off|Звук вимкнено');mute.setAttribute('aria-pressed',String(soundOn))}soundLabel();
  audio.append(E('h2','',T('Dźwięk|Sound|Звук')),mute);
  const langSelect=E('select');langSelect.setAttribute('aria-label',T('Język gry|Game language|Мова гри'));
  for(const [v,label] of [['pl','Polski'],['en','English'],['uk','Українська']]){const opt=E('option','',label);opt.value=v;langSelect.append(opt)}
  langSelect.value=language;langSelect.onchange=()=>{put('lang',langSelect.value);const url=new URL(window.location.href);url.searchParams.set('lang',langSelect.value);window.location.replace(url.href)};
  langRow.append(E('h2','',T('Język|Language|Мова')),langSelect);
  controls.append(E('h2','',T('Sterowanie|Controls|Керування')),E('p','',T('Dotyk: pedały i łopatki. Klawiatura: W/S – gaz/hamulec, E/Q – biegi, spacja – nitro.|Touch: pedals and paddles. Keyboard: W/S – gas/brake, E/Q – shift, Space – nitro.|Дотик: педалі й пелюстки. Клавіатура: W/S – газ/гальмо, E/Q – передачі, пробіл – нітро.')));
  controls.append(E('small','','FDR 0.6.44 Beta'));panel.append(graphic,audio,langRow,controls);host.append(panel,nav())
 }
 function driving(){
  const token=epoch,stage=E('section','fdrStage640'),scene=E('div','fdrScene640'),canvas=E('canvas','fdrCanvas640');
  canvas.setAttribute('aria-label',T('Boczny widok wyścigu|Side view of the race|Бічний вид перегонів'));
  const top=E('div','fdrTop640'),left=E('div','fdrRaceLabel640'),right=E('div','fdrRaceActions640');
  left.append(button('‹',()=>show('home'),'fdrExit640'),E('span','','FDR · 402 M'));
  left.firstElementChild.setAttribute('aria-label',T('Wróć do menu|Back to menu|Назад до меню'));
  const time=E('strong','fdrTime640','00.00 s'),dist=E('small','fdrDist640','0 / 402 m'),fps=E('small','fdrFPS640','— FPS');
  const pause=button('Ⅱ',()=>game?.pause(true),'fdrExit640');pause.setAttribute('aria-label',T('Pauza|Pause|Пауза'));pause.disabled=true;
  // The standalone game root may enter native fullscreen. On iPhone,
  // fit the available viewport and rotate the landscape game inside it.
  let requesting=false;
  const fullTarget=document.documentElement,fullRequest=fullTarget.requestFullscreen||fullTarget.webkitRequestFullscreen;
  const full=button('⛶',()=>{if(nativeFullElement()===fullTarget){exitNative(fullTarget);return}enterFull()},'fdrExit640');
  const soundButton=button('♪',()=>{if(masterQuiet)return;soundOn=!soundOn;put('fdrSound641',soundOn);game?.setSound?.(soundOn);setSoundLabel()},'fdrExit640');
  function setSoundLabel(){
   soundButton.textContent=soundOn?'♪':'♪̸';soundButton.setAttribute('aria-pressed',String(soundOn));
   soundButton.disabled=masterQuiet;soundButton.setAttribute('aria-label',masterQuiet?quietLabel:soundOn?T('Wycisz dźwięk|Mute sound|Вимкнути звук'):T('Włącz dźwięk|Enable sound|Увімкнути звук'));
  }
  setSoundLabel();
  full.hidden=!fullRequest||document.fullscreenEnabled===false&&document.webkitFullscreenEnabled!==true;
  function refreshFull(){
   const native=nativeFullElement()===fullTarget;full.textContent=native?'↙':'⛶';full.setAttribute('aria-label',native?T('Zakończ pełny ekran|Exit fullscreen|Вийти з повного екрана'):T('Pełny ekran|Full screen|На весь екран'));
  }
  function enterFull(){
   if(full.hidden||requesting||nativeFullElement()===fullTarget)return;
   requesting=true;fullElement=fullTarget;
   try{const result=fullRequest.call(fullTarget);updateViewport();Promise.resolve(result).then(()=>{
    if(token!==epoch){if(fullElement!==fullTarget)exitNative(fullTarget);return}
    if(nativeFullElement()===fullTarget)try{window.screen?.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
   }).catch(()=>{if(token===epoch&&fullElement===fullTarget&&nativeFullElement()!==fullTarget)fullElement=null}).finally(()=>{requesting=false;if(token===epoch){refreshFull();updateViewport()}})}
   catch{requesting=false;if(fullElement===fullTarget)fullElement=null;updateViewport()}
  }
  refreshFull();right.append(fps,soundButton,full,pause);top.append(left,time,right);
  const progress=E('div','fdrProgress640'),bar=E('progress'),rivalBar=E('progress');bar.max=rivalBar.max=402.336;bar.value=rivalBar.value=0;
  bar.setAttribute('aria-label',T('Twój dystans|Your distance|Ваша дистанція'));rivalBar.setAttribute('aria-label',T('Dystans rywala|Rival distance|Дистанція суперника'));
  progress.append(bar,rivalBar,dist);
  const cue=E('div','fdrCue640'),cockpit=E('div','fdrCockpit640');
  const shifts=E('div','fdrShifts640'),pedals=E('div','fdrPedals640'),instrument=E('div','fdrInstrument640');
  function control(key,label,title,cls){
   const b=button(label,()=>{},'fdrControl640');b.classList.add(cls);b.dataset.fdrKey=key;b.setAttribute('aria-label',title);b.replaceChildren(E('span','fdrControlLabel644',label));return b
  }
  const up=control('up','+ ',T('Wyższy bieg (E)|Shift up (E)|Вища передача (E)'),'fdrPaddle640'),down=control('down','−',T('Niższy bieg (Q)|Shift down (Q)|Нижча передача (Q)'),'fdrPaddle640');
  const nitro=control('nitro','N₂O',T('Nitro (spacja)|Nitro (Space)|Нітро (пробіл)'),'fdrNitro640');
  const tank=E('progress','fdrTank640');tank.max=1;tank.value=1;tank.setAttribute('aria-label','Nitro');
  const paddleGroup=E('div','fdrPaddles640');paddleGroup.append(up,down);
  shifts.append(paddleGroup,nitro,tank);
  const brake=control('brake',T('HAMULEC|BRAKE|ГАЛЬМО'),T('Hamulec (S)|Brake (S)|Гальмо (S)'),'fdrBrake640');
  const gas=control('gas',T('GAZ|GAS|ГАЗ'),T('Gaz (W)|Gas (W)|Газ (W)'),'fdrGas640');
  pedals.append(brake,gas);
  const dial=E('div','fdrDial640'),needle=E('i','fdrNeedle640'),rpm=E('small','fdrRPM640','900 RPM');
  for(let n=0;n<=8;n++){
   const tick=E('span','fdrTick640',String(n)),angle=-135+n*33.75,rad=angle*Math.PI/180;
   tick.style.left=(50+37*Math.sin(rad))+'%';tick.style.top=(50-37*Math.cos(rad))+'%';dial.append(tick)
  }
  const speed=E('strong','fdrSpeed640','0'),speedBox=E('div','fdrSpeedBox640'),gear=E('strong','fdrGear640','1'),gearBox=E('div','fdrGearBox640'),lights=E('div','fdrShiftLights640');
  for(let n=0;n<6;n++)lights.append(E('i'));
  speedBox.append(speed,E('small','','km/h'));gearBox.append(gear,E('small','',T('BIEG|GEAR|ПЕРЕДАЧА')));
  const readouts=E('div','fdrReadouts644');readouts.append(speedBox,gearBox);dial.append(needle,rpm,readouts);instrument.append(dial,lights);cockpit.append(shifts,instrument,pedals);
  const overlay=E('div','fdrOverlay640'),card=E('div','fdrOverlayCard640'),message=E('strong','',''),details=E('div','fdrDetails640'),actionBtn=button(T('Start|Start|Старт'),()=>{},'frwPrimary639');
  const quit=button(T('Wróć do menu|Back to menu|Назад до меню'),()=>show('home'));
  card.append(message,details,actionBtn,quit);overlay.append(card);
  scene.append(canvas,top,progress,cue);stage.append(scene,cockpit,overlay);host.append(stage);
  function updateViewport(){
   if(token!==epoch||page!=='race')return;
   syncOrientation();game?.refreshView?.();
  }
  function fullscreenView(){refreshFull();updateViewport()}
  const viewportListeners=[[window,'resize',updateViewport],[window,'orientationchange',updateViewport],[window.visualViewport,'resize',updateViewport],[document,'fullscreenchange',fullscreenView],[document,'webkitfullscreenchange',fullscreenView]];
  for(const [target,event,fn] of viewportListeners)target?.addEventListener?.(event,fn);
  const observer=typeof window.ResizeObserver==='function'?new window.ResizeObserver(updateViewport):null;observer?.observe(d);
  disposeViewport=()=>{observer?.disconnect();for(const [target,event,fn] of viewportListeners)target?.removeEventListener?.(event,fn)};
  updateViewport();enterFull();
  function showOverlay(title,body,label,fn){overlay.hidden=false;message.textContent=title;details.textContent=body;actionBtn.hidden=!fn;actionBtn.textContent=label||'';actionBtn.onclick=fn||(()=>{})}
  let fallback=false,recorded=false,receipt='';
  function ready(){recorded=false;receipt='';pause.disabled=true;cue.textContent='';showOverlay(T('402 M · Gotowy do wyścigu?|402 M · Ready to race?|402 М · Готові до перегонів?'),T('Ułóż telefon poziomo. Przytrzymaj gaz przy odliczaniu, zmieniaj biegi na zielonym polu. W/S · E/Q · Space.|Hold the phone sideways. Hold gas at countdown and shift in the green zone. W/S · E/Q · Space.|Тримайте телефон горизонтально. Утримуйте газ під час відліку, перемикайте передачі в зеленій зоні. W/S · E/Q · Space.')+(fallback?' '+T('Tryb awaryjny grafiki.|Fallback graphics.|Резервна графіка.') : ''),T('Start wyścigu|Start race|Почати перегони'),()=>{overlay.hidden=true;pause.disabled=false;game?.start();actionBtn.blur?.()})}
  function fail(){if(token!==epoch||page!=='race')return;if(game){game.dispose();game=null}pause.disabled=true;showOverlay(T('Nie udało się uruchomić gry|Could not start the game|Не вдалося запустити гру'),T('Sprawdź połączenie lub spróbuj ponownie.|Check your connection or try again.|Перевірте з’єднання або спробуйте ще раз.'),T('Spróbuj ponownie|Retry|Повторити'),()=>show('race'))}
  function stats(s,info){
   const p=s.player;
   speed.textContent=String(Math.round(p.speed*3.6));gear.textContent=String(p.gear);rpm.textContent=Math.round(p.rpm)+' RPM';needle.style.transform='rotate('+(-135+Math.min(8000,p.rpm)/8000*270)+'deg)';
   lights.dataset.level=String(Math.max(0,Math.min(6,Math.floor((p.rpm-4500)/400))));
   tank.value=p.nitro;bar.value=p.distance;rivalBar.value=s.rival.distance;time.textContent=(p.finish??s.time).toFixed(2)+' s';dist.textContent=Math.floor(p.distance)+' / 402 m'+(s.phase==='race'?' · '+(p.distance>=s.rival.distance?'+':'−')+Math.abs(Math.round(p.distance-s.rival.distance))+' m':'');fps.textContent=(info.fps||'—')+' FPS';
   cue.textContent=s.phase==='countdown'?String(Math.max(1,Math.ceil(s.countdown))):s.phase==='race'&&p.feedbackTime>0?({launch:T('IDEALNY START|PERFECT LAUNCH|ІДЕАЛЬНИЙ СТАРТ'),weak:T('SŁABY START|SLOW LAUNCH|СЛАБКИЙ СТАРТ'),perfect:T('IDEALNA ZMIANA|PERFECT SHIFT|ІДЕАЛЬНА ПЕРЕДАЧА'),early:T('ZA WCZEŚNIE|TOO EARLY|ЗАРАНО'),late:T('ZA PÓŹNO|TOO LATE|ЗАПІЗНО'),down:T('REDUKCJA|DOWNSHIFT|ЗНИЖЕННЯ')})[p.feedback]||'':'';
   if(s.phase==='finished'&&s.result){
    const r=s.result,fmt=v=>v===null?'—':v.toFixed(3)+' s';
    if(bridge&&r.player!==null&&!recorded&&token===epoch){
     recorded=true;
     const before=bridge.read(),x=bridge.finish(Math.round(r.player*1000),r.win);
     if(x){
      records(x);
      if(!before||x.bestMs<before.bestMs)receipt=' · '+T('Nowy rekord!|Personal best!|Новий рекорд!');
     }else receipt=' · '+T('Nie zapisano wyniku. Sprawdź zapis w menu gier.|Result not saved. Check saves in the games menu.|Результат не збережено. Перевірте запис у меню ігор.');
    }
    pause.disabled=true;
    showOverlay(r.tie?T('Remis|Draw|Нічия'):r.win?T('Wygrana!|Victory!|Перемога!'):r.player===null?T('Nie ukończono|Did not finish|Не фінішували'):T('Rywal wygrał|Rival wins|Суперник переміг'),T('Twój czas|Your time|Ваш час')+' '+fmt(r.player)+' · '+T('Rywal|Rival|Суперник')+' '+fmt(r.rival)+' · '+T('Idealne zmiany|Perfect shifts|Ідеальні перемикання')+ ' '+r.perfect+' · '+T('Meta|Finish|Фініш')+' '+(r.player===null?'—':r.speed+' km/h')+(r.zero100==null?'':' · 0–100: '+r.zero100.toFixed(2)+' s')+receipt,T('Jedź ponownie|Race again|Ще раз'),()=>{game?.reset();ready()})
   }
  }
  showOverlay(T('Ładowanie wyścigu…|Loading race…|Завантаження перегонів…'),'','',null);
  loadFrw639().then(async api=>{
   if(token!==epoch||page!=='race'||!stage.isConnected)return;
   visualsController=typeof AbortController==='function'?new AbortController():null;
   let assets=null;try{assets=await api.prepareVisuals?.(window,visualsController?.signal)}catch{}
   if(token!==epoch||page!=='race'||!stage.isConnected)return;
   const opts={canvas,stage,preset:quality,sound:soundOn,assets,isActive:()=>page==='race'&&token===epoch&&stage.isConnected&&!document.hidden&&(!bridge||bridge.allowed()),
    onStats:stats,onPause:v=>{if(token!==epoch)return;const s=game?.getState();if(!s||s.phase==='ready'||s.phase==='finished')return;if(v)showOverlay(T('Wyścig wstrzymany|Race paused|Перегони призупинено'),'',T('Wznów|Resume|Продовжити'),()=>{game?.pause(false);actionBtn.blur?.()});else overlay.hidden=true},onError:fail};
   fallback=!assets;
   try{game=api.mount(opts)}catch(e){if(!assets)throw e;fallback=true;game=api.mount({...opts,assets:null})}
   ready()
  }).catch(fail)
 }
 function show(k){
  if(released)return;
  dispose();page=k;syncOrientation();d.dataset.frwPage=k;back.hidden=k==='home';host.replaceChildren();d.scrollTop=0;
  if(k==='home')home();else if(k==='race')driving();else if(k==='settings')settings();else preview(k);
 }
 show('home');return d
}

const app=arcadeCenter639();
bridge?.ready();
if(!bridge?.temporary&&window.navigator?.serviceWorker)window.navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
return {app,frwCatalog639};
});
