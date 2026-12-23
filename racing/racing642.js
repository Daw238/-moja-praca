/* Fajranto Drag Racing 0.6.42. Independent entry point; no work data access. */
(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory;else factory(root,root.document)})(typeof window==='undefined'?globalThis:window,function(window,document){
'use strict';
const url=new URL(window.location.href),params=url.searchParams;
const prefKey='fajranto:racing:'+new URL('.',url).pathname+':';
function get(k,d){try{return JSON.parse(window.localStorage.getItem(prefKey+k))??d}catch{return d}}
function put(k,v){try{window.localStorage.setItem(prefKey+k,JSON.stringify(v));return true}catch{return false}}
const langs=['pl','en','uk'],requested=params.get('lang'),stored=get('lang',null),browserLang=String(window.navigator?.language||'pl').slice(0,2);
const language=langs.includes(requested)?requested:langs.includes(stored)?stored:langs.includes(browserLang)?browserLang:'pl';
if(requested===language)put('lang',language);
const T=s=>s.split('|')[langs.indexOf(language)]||s;
document.documentElement.lang=language;
const E=(tag,cls='',txt='')=>{const el=document.createElement(tag);if(cls)el.className=cls;if(txt)el.textContent=txt;return el};
const B=(s,f,id)=>{const b=E('button','b60',s);b.type='button';b.onclick=f;if(id)b.id=id;return b};
const q=params.get('quality');if(['eco','balanced','ultra'].includes(q)&&get('frwQuality639',null)===null)put('frwQuality639',q);
const sound=params.get('sound');if(['0','1'].includes(sound)&&get('fdrSound641',null)===null)put('fdrSound641',sound==='1');
let frwEngine639=null;
function loadFrw639(){
 if(window.FDR641)return Promise.resolve(window.FDR641);
 if(frwEngine639)return frwEngine639;
 frwEngine639=new Promise((resolve,reject)=>{
  const script=E('script');script.src='../fdr641.js';script.async=true;
  script.onload=()=>{script.remove();window.FDR641?resolve(window.FDR641):reject(Error('FDR'))};
  script.onerror=()=>{script.remove();reject(Error('FDR'))};document.head.append(script)
 }).catch(e=>{frwEngine639=null;throw e});
 return frwEngine639
}
function frwCatalog639(){
 return [
 ['race',T('Szybki wyścig|Quick race|Швидкі перегони'),T('402 m · Zagraj w demo|402 m · Play demo|402 м · Грати в демо'),T('Wyścig na 402 m, manualna skrzynia i nitro. Test mechaniki bez nagród.|402 m race, manual gears and nitro. Gameplay test without rewards.|Перегони на 402 м, ручна коробка й нітро. Тест без нагород.'),'frw639-race.webp','cyan'],
 ['career',T('Kariera|Career|Кар’єра'),T('Twoja droga do legendy|Your road to legend|Ваш шлях до легенди'),T('Planowany rozwój od aut startowych do supersamochodów. Racing REP otworzy nowe klasy i wydarzenia, a Fajro Coins pozwolą kupować pojazdy i części.|Planned progression from starter cars to supercars. Racing REP will open classes and events; Fajro Coins will buy cars and parts.|Планований розвиток від стартових авто до суперкарів. Racing REP відкриватиме класи й події, а Fajro Coins — авто та деталі.'),'frw639-career.webp','red'],
 ['garage',T('Garaż|Garage|Гараж'),'Fajranto Garage',T('Tu znajdzie się kolekcja fikcyjnych samochodów, ich specyfikacje i podgląd. FDR Prototype 01 dostępny jest w demonstracji wyścigu.|Your collection of fictional cars, specifications and previews will appear here. FDR Prototype 01 is available in the race demo.|Тут буде колекція вигаданих авто, характеристики та перегляд. FDR Prototype 01 доступне в демо перегонів.'),'frw639-garage.webp','cyan'],
 ['tuning',T('Tuning|Tuning|Тюнінг'),T('Osiągi · Wygląd|Performance · Style|Характеристики · Стиль'),T('Plan: lakiery, felgi i nadwozie oraz części wpływające na rzeczywiste osiągi. W tej wersji nie ma jeszcze modyfikacji.|Planned: paint, wheels and bodywork plus parts affecting actual performance. No upgrades in this version.|План: кольори, диски, кузов та деталі, що впливатимуть на характеристики. У цій версії модифікацій ще немає.'),'frw639-tuning.webp','red'],
 ['dealer',T('Salon aut|Car dealer|Автосалон'),T('Kupuj · Sprzedawaj|Buy · Sell|Купуйте · Продавайте'),T('Plan: auta w zbalansowanych przedziałach cenowych, kupno i sprzedaż za Fajro Coins. Bez płatności prawdziwymi pieniędzmi.|Planned: balanced price ranges, buying and selling for Fajro Coins. No real-money payments.|План: збалансовані ціни, купівля й продаж за Fajro Coins. Без платежів реальними грошима.'),'arcade638-cover.webp','violet'],
 ['spins','Fajranto Spins',T('Nagrody · Edycje specjalne|Rewards · Special editions|Нагороди · Спецвидання'),T('Plan: zdobywane podczas gry losowania z jawnymi szansami i nagrodami dopasowanymi do kariery. Spiny nie będą sprzedawane za realne pieniądze ani monety gry.|Planned: earned spins with disclosed odds and career-balanced rewards. Spins will not be sold for real money or game currency.|План: розіграші, зароблені у грі, з відкритими шансами й збалансованими нагородами. Без продажу за гроші чи ігрову валюту.'),'frw639-spins.webp','violet']
 ]
}
// Standalone game: no work-app UI or account state. No economy writes in this demo.
function arcadeCenter639(){
 const d=document.getElementById('racingApp642'),host=E('div','frwHost639'),catalog=frwCatalog639();
 const head=E('header','row head60'),brand=E('strong');
 const leave=button(T('Fajranto ↗|Fajranto ↗|Fajranto ↗'),()=>{dispose();window.location.assign('../')},'fdrLeave642');
 d.replaceChildren(head);head.append(brand,leave);
 brand.replaceChildren(E('span','frwBrand639','FAJRANTO'),E('span','frwWord639','DRAG RACING'));
 const back=B('‹',()=>show('home'),'frwBack639');back.hidden=true;back.setAttribute('aria-label',T('Wróć do menu FDR|Back to FDR menu|Назад до меню FDR'));head.insertBefore(back,brand);
 let epoch=0,game=null,page='',fullElement=null,disposeViewport=null,quality=get('frwQuality639', 'balanced'),soundOn=get('fdrSound641',true)!==false;
 if(!['eco','balanced','ultra'].includes(quality))quality='balanced';
 d.append(host);
 const nativeFullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function exitNative(el){if(!el||nativeFullElement()!==el)return;try{window.screen?.orientation?.unlock()}catch{}try{const fn=document.exitFullscreen||document.webkitExitFullscreen;Promise.resolve(fn?.call(document)).catch(()=>{})}catch{}}
 function dispose(){epoch++;disposeViewport?.();disposeViewport=null;if(game){game.dispose();game=null}if(fullElement){const el=fullElement;fullElement=null;exitNative(el)}}
 window.addEventListener('pagehide',dispose);
 window.addEventListener('pageshow',e=>{if(e.persisted)show('home')});
 window.addEventListener('keydown',e=>{if(e.key==='Escape'&&page!=='home'&&!nativeFullElement()){e.preventDefault();show('home')}});
 function button(label,fn,cls=''){const b=B(label,fn);if(cls)b.classList.add(cls);return b}
 function qualityControl(onChange){
  const row=E('label','frwQuality639'),select=E('select');
  const note=E('small','frwSaveNote639');note.hidden=true;
  row.append(E('span','',T('Grafika|Graphics|Графіка')),select,note);
  for(const [v,name] of [['eco','Eco · 30 FPS'],['balanced','Balanced · 60 FPS'],['ultra','Ultra · 60 FPS']]){
   const o=E('option','',name);o.value=v;select.append(o)
  }
  select.value=quality;select.onchange=()=>{quality=select.value;const saved=put('frwQuality639',quality);note.hidden=saved!==false;note.textContent=saved===false?T('Ustawiono na tę sesję.|Set for this session.|Встановлено на цей сеанс.'):'';onChange?.(quality)};return row
 }
 function nav(){
  const n=E('nav','frwNav639');n.setAttribute('aria-label',T('Menu FDR|FDR menu|Меню FDR'));
  for(const [k,name] of [['home',T('Start|Home|Старт')],['race',T('Wyścig|Race|Перегони')],['garage',T('Garaż|Garage|Гараж')],['dealer',T('Salon|Dealer|Салон')],['spins','Spins'],['settings',T('Ustawienia|Settings|Налаштування')]]){
   const b=button(name,()=>show(k),'frwNavBtn639');if(page===k)b.setAttribute('aria-current','page');n.append(b)
  }return n
 }
 function tile(entry){
  const [k,title,sub,desc,art,tone]=entry,b=button('',()=>show(k),'frwTile639');
  b.dataset.frwPage=k;b.dataset.tone=tone;b.style.setProperty('--frw-art','url("../'+art+'")');
  b.append(E('span','frwTileTitle639',title),E('span','frwTileSub639',sub),E('span','frwTileState639',k==='race'?T('Graj ›|Play ›|Грати ›'):T('Zapowiedź ›|Preview ›|Анонс ›')));
  return b
 }
 function home(){
  const top=E('div','frwTop639'),status=E('div','frwDemoBadge639',T('DEMO TECHNICZNE|TECH DEMO|ТЕХНІЧНЕ ДЕМО')),wallet=E('div','frwWallet639');
  for(const [label,value] of [['Racing REP','—'],['Fajro Coins','— FC'],['Spins','—']]){const n=E('div','frwMetric639');n.append(E('small','',label),E('strong','',value));wallet.append(n)}
  top.append(status,wallet);
  const grid=E('div','frwGrid639');for(const entry of catalog)grid.append(tile(entry));
  host.append(top,grid,nav())
 }
 function preview(k){
  const entry=catalog.find(x=>x[0]===k);
  if(!entry)return show('home');
  const panel=E('section','frwPreview639'),[id,title,sub,desc,art,tone]=entry;panel.dataset.tone=tone;panel.style.setProperty('--frw-art','url("../'+art+'")');
  panel.append(E('span','frwTileState639',T('W przygotowaniu|In development|У розробці')),E('h2','',title),E('p','',desc));
  host.append(panel,button(T('Zagraj w dostępne demo|Play the available demo|Грати в доступне демо'),()=>show('race'),'frwPrimary639'),nav())
 }
 function settings(){
  const panel=E('section','frwSettings639');panel.append(E('h2','',T('Grafika i sterowanie|Graphics and controls|Графіка й керування')),qualityControl(),E('p','',T('Eco celuje w 30 FPS. Balanced i Ultra celują w 60 FPS z różną rozdzielczością. Faktyczna płynność zależy od sprzętu.|Eco targets 30 FPS. Balanced and Ultra target 60 FPS at different resolutions. Actual performance depends on the device.|Eco націлений на 30 FPS. Balanced і Ultra — на 60 FPS із різною роздільністю. Плавність залежить від пристрою.')),E('p','',T('Klawiatura: W – gaz, S – hamulec, E/Q – biegi, spacja – nitro. Dotyk: pedały i łopatki. Demo nie przyznaje waluty ani XP.|Keyboard: W – gas, S – brake, E/Q – shift, Space – nitro. Touch: pedals and paddles. No currency or XP in the demo.|Клавіатура: W – газ, S – гальмо, E/Q – передачі, пробіл – нітро. Дотик: педалі й пелюстки. Без валюти чи XP у демо.')));
  const langRow=E('label','frwQuality639'),langSelect=E('select');
  langRow.append(E('span','',T('Język gry|Game language|Мова гри')),langSelect);
  for(const [v,label] of [['pl','Polski'],['en','English'],['uk','Українська']]){const opt=E('option','',label);opt.value=v;langSelect.append(opt)}
  langSelect.value=language;langSelect.onchange=()=>{put('lang',langSelect.value);const url=new URL(window.location.href);url.searchParams.set('lang',langSelect.value);window.location.replace(url.href)};
  panel.append(langRow);
  panel.append(E('h2','',T('Zainstaluj grę|Install the game|Встановити гру')),E('p','',T('Na iPhonie otwórz stronę gry w Safari, wybierz Udostępnij → Do ekranu początkowego, włącz Otwórz jako aplikację internetową i dodaj ikonę. Dostępny ekran zależy od ograniczeń systemu.|On iPhone, open the game in Safari, use Share → Add to Home Screen, turn on Open as Web App and add the icon. Available screen space depends on system limitations.|На iPhone відкрийте гру в Safari, виберіть Поширити → На початковий екран, увімкніть відкриття як вебзастосунку й додайте піктограму. Простір екрана залежить від системних обмежень.')));
  host.append(panel,nav())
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
  const fullRequest=d.requestFullscreen||d.webkitRequestFullscreen;
  const full=button('⛶',()=>{if(nativeFullElement()===d){exitNative(d);return}enterFull()},'fdrExit640');
  const soundButton=button('♪',()=>{soundOn=!soundOn;put('fdrSound641',soundOn);game?.setSound?.(soundOn);setSoundLabel()},'fdrExit640');
  function setSoundLabel(){
   soundButton.textContent=soundOn?'♪':'♪̸';soundButton.setAttribute('aria-pressed',String(soundOn));
   soundButton.setAttribute('aria-label',soundOn?T('Wycisz dźwięk|Mute sound|Вимкнути звук'):T('Włącz dźwięk|Enable sound|Увімкнути звук'));
  }
  setSoundLabel();
  full.hidden=!fullRequest||document.fullscreenEnabled===false&&document.webkitFullscreenEnabled!==true;
  function refreshFull(){
   const native=nativeFullElement()===d;full.textContent=native?'↙':'⛶';full.setAttribute('aria-label',native?T('Zakończ pełny ekran|Exit fullscreen|Вийти з повного екрана'):T('Pełny ekran|Full screen|На весь екран'));
  }
  function enterFull(){
   if(full.hidden||requesting||nativeFullElement()===d)return;
   requesting=true;fullElement=d;
   try{const result=fullRequest.call(d);updateViewport();Promise.resolve(result).then(()=>{
    if(token!==epoch){if(fullElement!==d)exitNative(d);return}
    if(nativeFullElement()===d)try{window.screen?.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
   }).catch(()=>{if(token===epoch&&fullElement===d&&nativeFullElement()!==d)fullElement=null}).finally(()=>{requesting=false;if(token===epoch){refreshFull();updateViewport()}})}
   catch{requesting=false;if(fullElement===d)fullElement=null;updateViewport()}
  }
  refreshFull();right.append(fps,soundButton,full,pause);top.append(left,time,right);
  const progress=E('div','fdrProgress640'),bar=E('progress'),rivalBar=E('progress');bar.max=rivalBar.max=402.336;bar.value=rivalBar.value=0;
  bar.setAttribute('aria-label',T('Twój dystans|Your distance|Ваша дистанція'));rivalBar.setAttribute('aria-label',T('Dystans rywala|Rival distance|Дистанція суперника'));
  progress.append(bar,rivalBar,dist);
  const cue=E('div','fdrCue640'),cockpit=E('div','fdrCockpit640');
  const shifts=E('div','fdrShifts640'),pedals=E('div','fdrPedals640'),instrument=E('div','fdrInstrument640');
  function control(key,label,title,cls){
   const b=button(label,()=>{},'fdrControl640');b.classList.add(cls);b.dataset.fdrKey=key;b.setAttribute('aria-label',title);return b
  }
  const up=control('up','+ ',T('Wyższy bieg (E)|Shift up (E)|Вища передача (E)'),'fdrPaddle640'),down=control('down','−',T('Niższy bieg (Q)|Shift down (Q)|Нижча передача (Q)'),'fdrPaddle640');
  const nitro=control('nitro','N₂O',T('Nitro (spacja)|Nitro (Space)|Нітро (пробіл)'),'fdrNitro640');
  const tank=E('progress','fdrTank640');tank.max=1;tank.value=1;tank.setAttribute('aria-label','Nitro');
  const paddleGroup=E('div','fdrPaddles640');paddleGroup.append(down,up);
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
  dial.append(needle,rpm);instrument.append(speedBox,dial,gearBox,lights);cockpit.append(shifts,instrument,pedals);
  const overlay=E('div','fdrOverlay640'),card=E('div','fdrOverlayCard640'),message=E('strong','',''),details=E('div','fdrDetails640'),actionBtn=button(T('Start|Start|Старт'),()=>{},'frwPrimary639');
  const quit=button(T('Wróć do menu|Back to menu|Назад до меню'),()=>show('home'));
  card.append(message,details,actionBtn,quit);overlay.append(card);
  scene.append(canvas,top,progress,cue);stage.append(scene,cockpit,overlay);host.append(stage);
  function updateViewport(){
   if(token!==epoch||page!=='race')return;
   const w=d.clientWidth||window.innerWidth,h=d.clientHeight||window.innerHeight;
   if(w>0&&h>0){
    d.style.setProperty('--fdr-vw',Math.floor(w)+'px');d.style.setProperty('--fdr-vh',Math.floor(h)+'px');
    stage.dataset.fdrRotated=String(w<h&&w<=900);
   }
   game?.refreshView?.();
  }
  function fullscreenView(){refreshFull();updateViewport()}
  const viewportListeners=[[window,'resize',updateViewport],[window,'orientationchange',updateViewport],[window.visualViewport,'resize',updateViewport],[document,'fullscreenchange',fullscreenView],[document,'webkitfullscreenchange',fullscreenView]];
  for(const [target,event,fn] of viewportListeners)target?.addEventListener?.(event,fn);
  const observer=typeof window.ResizeObserver==='function'?new window.ResizeObserver(updateViewport):null;observer?.observe(d);
  disposeViewport=()=>{observer?.disconnect();for(const [target,event,fn] of viewportListeners)target?.removeEventListener?.(event,fn)};
  updateViewport();enterFull();
  function showOverlay(title,body,label,fn){overlay.hidden=false;message.textContent=title;details.textContent=body;actionBtn.hidden=!fn;actionBtn.textContent=label||'';actionBtn.onclick=fn||(()=>{})}
  function ready(){pause.disabled=true;cue.textContent='';showOverlay(T('402 M · Gotowy do wyścigu?|402 M · Ready to race?|402 М · Готові до перегонів?'),T('Ułóż telefon poziomo. Przytrzymaj gaz przy odliczaniu, zmieniaj biegi na zielonym polu. W/S · E/Q · Space.|Hold the phone sideways. Hold gas at countdown and shift in the green zone. W/S · E/Q · Space.|Тримайте телефон горизонтально. Утримуйте газ під час відліку, перемикайте передачі в зеленій зоні. W/S · E/Q · Space.'),T('Start wyścigu|Start race|Почати перегони'),()=>{overlay.hidden=true;pause.disabled=false;game?.start();actionBtn.blur?.()})}
  function fail(){if(token!==epoch||page!=='race')return;if(game){game.dispose();game=null}pause.disabled=true;showOverlay(T('Nie udało się uruchomić gry|Could not start the game|Не вдалося запустити гру'),T('Sprawdź połączenie lub spróbuj ponownie.|Check your connection or try again.|Перевірте з’єднання або спробуйте ще раз.'),T('Spróbuj ponownie|Retry|Повторити'),()=>show('race'))}
  function stats(s,info){
   const p=s.player;
   speed.textContent=String(Math.round(p.speed*3.6));gear.textContent=String(p.gear);rpm.textContent=Math.round(p.rpm)+' RPM';needle.style.transform='rotate('+(-135+Math.min(8000,p.rpm)/8000*270)+'deg)';
   lights.dataset.level=String(Math.max(0,Math.min(6,Math.floor((p.rpm-4500)/400))));
   tank.value=p.nitro;bar.value=p.distance;rivalBar.value=s.rival.distance;time.textContent=(p.finish??s.time).toFixed(2)+' s';dist.textContent=Math.floor(p.distance)+' / 402 m'+(s.phase==='race'?' · '+(p.distance>=s.rival.distance?'+':'−')+Math.abs(Math.round(p.distance-s.rival.distance))+' m':'');fps.textContent=(info.fps||'—')+' FPS';
   cue.textContent=s.phase==='countdown'?String(Math.max(1,Math.ceil(s.countdown))):s.phase==='race'&&p.feedbackTime>0?({launch:T('IDEALNY START|PERFECT LAUNCH|ІДЕАЛЬНИЙ СТАРТ'),weak:T('SŁABY START|SLOW LAUNCH|СЛАБКИЙ СТАРТ'),perfect:T('IDEALNA ZMIANA|PERFECT SHIFT|ІДЕАЛЬНА ПЕРЕДАЧА'),early:T('ZA WCZEŚNIE|TOO EARLY|ЗАРАНО'),late:T('ZA PÓŹNO|TOO LATE|ЗАПІЗНО'),down:T('REDUKCJA|DOWNSHIFT|ЗНИЖЕННЯ')})[p.feedback]||'':'';
   if(s.phase==='finished'&&s.result){
    const r=s.result,fmt=v=>v===null?'—':v.toFixed(3)+' s';
    pause.disabled=true;
    showOverlay(r.tie?T('Remis|Draw|Нічия'):r.win?T('Wygrana!|Victory!|Перемога!'):r.player===null?T('Nie ukończono|Did not finish|Не фінішували'):T('Rywal wygrał|Rival wins|Суперник переміг'),T('Twój czas|Your time|Ваш час')+' '+fmt(r.player)+' · '+T('Rywal|Rival|Суперник')+' '+fmt(r.rival)+' · '+T('Idealne zmiany|Perfect shifts|Ідеальні перемикання')+ ' '+r.perfect+' · '+T('Meta|Finish|Фініш')+' '+(r.player===null?'—':r.speed+' km/h')+(r.zero100==null?'':' · 0–100: '+r.zero100.toFixed(2)+' s'),T('Jedź ponownie|Race again|Ще раз'),()=>{game?.reset();ready()})
   }
  }
  showOverlay(T('Ładowanie wyścigu…|Loading race…|Завантаження перегонів…'),'','',null);
  loadFrw639().then(api=>{
   if(token!==epoch||page!=='race'||!stage.isConnected)return;
   game=api.mount({canvas,stage,preset:quality,sound:soundOn,isActive:()=>page==='race'&&token===epoch&&stage.isConnected&&!document.hidden,
    onStats:stats,onPause:v=>{if(token!==epoch)return;const s=game?.getState();if(!s||s.phase==='ready'||s.phase==='finished')return;if(v)showOverlay(T('Wyścig wstrzymany|Race paused|Перегони призупинено'),'',T('Wznów|Resume|Продовжити'),()=>{game?.pause(false);actionBtn.blur?.()});else overlay.hidden=true},onError:fail});
   ready()
  }).catch(fail)
 }
 function show(k){
  dispose();page=k;d.dataset.frwPage=k;back.hidden=k==='home';host.replaceChildren();d.scrollTop=0;
  if(k==='home')home();else if(k==='race')driving();else if(k==='settings')settings();else preview(k);
 }
 show('home');return d
}

const app=arcadeCenter639();
if(window.navigator?.serviceWorker)window.navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(()=>{});
return {app,frwCatalog639};
});
