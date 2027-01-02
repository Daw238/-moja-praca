'use strict';
window.Hub60=(()=>{
const T=tr21,E=make21,B=(s,f,id)=>{let b=E('button','b60',s);b.type='button';b.onclick=f;if(id)b.id=id;return b};
const key=k=>localName+accountSuffix()+':60:'+k;
function get(k,d){try{return JSON.parse(localStorage.getItem(key(k)))??d}catch{return d}}
function put(k,v){try{const value=JSON.stringify(v);if(localStorage.getItem(key(k))!==value)localStorage.setItem(key(k),value);return true}catch{return false}}
const safe=sessionStorage.getItem(localName+'safe60')==='1'||location.hash==='#safe60';
document.documentElement.toggleAttribute('data-safe60',safe);
const plain=l=>({...l,theme:2,art:0,pattern:0,font:5,color:'#ffac73',radius:1,fx32:{...default32,motion:'0',ending:'off'}});
const close=T('Zamknij|Close|Закрити'),cancel=T('Anuluj|Cancel|Скасувати'),saveText=T('Zapisz|Save|Зберегти'),bad=T('Nie udało się zapisać. Sprawdź pamięć urządzenia.|Save failed. Check device storage.|Помилка запису. Перевірте пам’ять.');
function sheet(title,id){
 const d=E('dialog','sheet60'),h=E('div','row head60'),x=B('×',()=>d.close());d.id=id;
 x.setAttribute('aria-label',close);h.append(E('strong','',title),x);d.append(h);document.body.append(d);
 d.setAttribute('aria-label',title);d.onclose=()=>{d.remove();if(ownerId&&again)schedule69(150)};d.showModal();return d
}
function line(d,k,v){const r=E('div','row pair60');r.append(E('span','',k),E('b','',String(v)));d.append(r)}
const method=()=>get('simple',null),remember=r=>put('simple',!!r.only50);
const many=E('details','many60'),title=E('summary'),grid=E('div','days60'),hint=E('small'),chosen=new Set();
many.id='many60';many.append(title,hint,grid);$('date').closest('label').after(many);
function days60(){
 const base=$('date').value;if(!validDate(base))return;
 grid.replaceChildren();const extra=[...chosen].filter(x=>x!==base);
 title.textContent=T('Dodaj do kilku dni|Add to multiple dates|Додати до кількох днів')+' · '+(1+extra.length);
 hint.textContent=monthLabel(base.slice(0,7))+' · '+T('Data z formularza jest wliczona. Napiwek tylko dla niej. Zajęte dni są zablokowane.|Form date included. Tips only on that date. Occupied dates disabled.|Дату з форми враховано. Чайові лише для неї. Зайняті дні заблоковано.');
 const used=new Set(state.rows.flatMap(r=>parts(r).map(p=>p.d)));
 const first=base.slice(0,8)+'01';
 for(let i=0;i<7;i++)grid.append(E('small','',date(move('2024-01-01',i)).toLocaleDateString(appLang312,{weekday:'short'})));
 for(let i=0;i<31;i++){
 const day=move(first,i);if(!day.startsWith(first.slice(0,7)))break;
 const b=B(i+1,()=>{chosen.has(day)?chosen.delete(day):chosen.add(day);days60()});
 b.dataset.day=day;b.setAttribute('aria-label',day);b.setAttribute('aria-pressed',chosen.has(day)||base===day);
 b.disabled=base===day||used.has(day)||!!state.look.marks32?.[day];
 if(!i)b.style.gridColumnStart=1+(date(first).getDay()+6)%7;grid.append(b)
 }
}
function reset(r){chosen.clear();many.open=false;many.hidden=!!r;title.textContent=T('＋ Dodaj do kilku dni|＋ Add to multiple dates|＋ Додати до кількох днів')}
many.ontoggle=()=>{if(many.open)days60()};$('date').addEventListener('change',()=>{chosen.clear();days60()});
function batch(r,look268){
 if(editing||!chosen.size)return false;
 const w=Work30.work(),dates=[r.day,...[...chosen].filter(d=>d!==r.day)].sort(),used=new Set(state.rows.flatMap(x=>parts(x).map(p=>p.d)));
 const rows=dates.map((day,i)=>{
 const term=Payroll.term(w,day),fixed=Driver15.fixedDay(day)||term&&term.mode!=='hour';
 const rate=day===r.day?r.rate:fixed?0:term?.rate??r.rate;
 const x=timed233({...r,day,tip:day===r.day?r.tip:0,id:r.id+i,rate});
 if(day!==r.day){delete x.bonus268;delete x.stop268}
 if(parts(x).some(p=>used.has(p.d)||state.look.marks32?.[p.d]))throw Error(day+' · '+T('Dzień zajęty. Nic nie zapisano.|Occupied day. Nothing saved.|День зайнятий. Нічого не збережено.'));
 return x});
 const change={...(look268?{look:look268}:{}),rows:state.rows.concat(rows),rate:$('rate').disabled||Payroll.term(w,r.day)?state.rate:r.rate};
 validate({...state,...change});
 if(confirm(T('Zapisać zmiany? |Save shifts? |Зберегти зміни? ')+dates.length+' · '+duration(rows.reduce((n,x)=>n+length233(x),0))+'\n'+dates.join(', ')+'\n'+T('Napiwki tylko dla |Tips only for |Чайові тільки за ')+r.day))save(change,$('edit'),r.day);
 return true
}
const styleName=T('Zestawy wyglądu|Saved styles|Набори стилів'),profileName=T('Moje zestawy ekranu i skrótów|My screen & shortcut sets|Мої набори екрана та ярликів');
const styleKeys=['theme','art','color','pattern','radius','font','crop','photo','wall32','fx32','frames032',...Object.keys(sliders)];
function capture(style){
 const w=Work30.work();
 return style?{...Object.fromEntries(styleKeys.map(k=>[k,state.look[k]])),light:main.dataset.cards43}:{ui:ui3(),hidden:w.hidden,mood:w.mood51,food:!!w.delivery50?.on,timer:Timer21.visible(),nav:get('nav',null)}
}
function applySet(item,style,d){
 const l={...state.look},w=structuredClone(Work30.work());
 if(style){
 for(const k of styleKeys){delete l[k];if(item[k]!==undefined)l[k]=item[k]}
 const themeId=l.fx32?.theme>=0?l.fx32.theme+26:l.art||0,paper=l.fx32?.paper;if(B01.locked(themeId)||(/^\d+$/.test(paper||'')&&B01.locked(+paper+26)))throw Error(T('Motyw jest zablokowany w Passport.|Theme is locked in Passport.|Тема заблокована в Passport.'));
 if(item.layout144){const a=Desk40.unified144.begin();if(!Desk40.unified144.restore(a,item.layout144)||!Desk40.unified144.patch(a,l))throw Error(T('Nieprawidłowy układ zestawu.|Invalid preset layout.|Недійсний макет набору.'))}
 }else{
 l.ui={...item.ui,mask:masked,day:ui3().day};w.hidden=item.hidden;w.mood51=item.mood;
 if(w.delivery50||item.food)w.delivery50={...Delivery50.defaults(),...w.delivery50,on:item.food};
 l.work30=w;
 }
 validate({...state,look:l});
 if(busy||exiting)return;
 save({look:l},d);
 if(busy)d.addEventListener('close',()=>{if(state.look.ui!==l.ui&&!style)return;
 if(!style){put('nav',item.nav);Timer21.apply(item.timer);switch3('calendar');paint()}else if(item.light){localStorage.setItem(localName+':cards43',item.light);if(main.dataset.cards43!==item.light)$('cards43').click()}
 for(const id of ['studio','prefs','desk40'])$(id)?.close()
 },{once:true})
}
function collection(style){
 const d=sheet(style?styleName:profileName,'sets60'),storeKey=style?'styles60':'profiles60',list=E('div'),input=E('input'),add=B('＋ '+T('Zapisz obecny zestaw|Save current set|Зберегти поточний набір'),()=>write(input.value.trim()));
 input.placeholder=T('Nazwa zestawu|Set name|Назва набору');input.maxLength=32;input.setAttribute('aria-label',input.placeholder);
 d.append(E('p','',T('Zestawy na tym urządzeniu. Zapisujesz ostatnio zatwierdzone ustawienia.|On this device. Saves the last applied settings.|На цьому пристрої. Зберігає останні застосовані налаштування.')),input,add,list);
 let items=[];add.disabled=true;
 const req=db.transaction('data').objectStore('data').get(storeKey);
 req.onsuccess=()=>{items=req.result||[];add.disabled=false;draw()};
 function write(name,del=false){
 if(!name)return input.focus();
 if((del||items.some(x=>x.name===name))&&!confirm((del?T('Usunąć zestaw? |Remove set? |Видалити набір? '):T('Zastąpić zestaw? |Replace set? |Замінити набір? '))+name))return;
 const arr=items.filter(x=>x.name!==name);if(!del)arr.unshift({name,value:capture(style)});
 const tx=db.transaction('data','readwrite');tx.objectStore('data').put(arr,storeKey);add.disabled=true;
 tx.oncomplete=()=>{items=arr;input.value='';add.disabled=false;draw()};tx.onabort=()=>{add.disabled=false;alert(bad)}
 }
 function draw(){list.replaceChildren();for(const x of items){
 const r=E('div','row'),b=B(x.name,()=>{try{applySet(x.value,style,d)}catch(e){alert(e.message)}});
 if(style)b.style.borderLeft='6px solid '+x.value.color;
 const del=B('×',()=>write(x.name,true));del.setAttribute('aria-label',T('Usuń|Remove|Видалити')+' '+x.name);r.append(b,del);list.append(r)
 }}
}
// Unified uses the same IndexedDB style collection (old entries stay readable).
const styleSets144={
 read(done){try{const req=db.transaction('data').objectStore('data').get('styles60');req.onsuccess=()=>done(Array.isArray(req.result)?req.result:[]);req.onerror=()=>done(null)}catch{done(null)}},
 put(name,value,done){try{const tx=db.transaction('data','readwrite'),store=tx.objectStore('data'),req=store.get('styles60');let ok=false;req.onsuccess=()=>{const items=Array.isArray(req.result)?req.result:[];if(items.some(x=>x.name===name)){return}store.put([{name,value},...items],'styles60');ok=true};tx.oncomplete=()=>done(ok);tx.onabort=()=>done(false)}catch{done(false)}}
};
function profileButton(node){node.append(B(profileName,()=>collection(false)))}
const pane62=E('div','sets62'),tab62=B(T('Zestawy|Sets|Набори'),()=>pane32('sets62'),'tab62');
pane62.id='sets62';pane62.hidden=true;tab62.dataset.pane='sets62';
$('studio').querySelector('.seg26').append(tab62);$('themes').after(pane62);
for(const [id,title,sub,style] of [
 ['profiles60',profileName,T('Zapisz układ kafelków, menu Fajrant! i dolny pasek.|Save cards, quick actions and the bottom bar.|Збережіть картки, меню Fajrant! і нижню панель.'),false],
 ['styles60',styleName,T('Zapisz motyw, tapetę, kolory, tekst i efekty.|Save theme, wallpaper, colors, text and effects.|Збережіть тему, фон, кольори, текст та ефекти.'),true]]){
 const b=B('',()=>collection(style),id);b.append(E('b','',title+'  ›'),E('span','',sub));pane62.append(b)
}
pane62.append(E('p','',T('Zestawy korzystają z zapisanych ustawień na tym urządzeniu.|Sets use applied settings on this device.|Набори використовують збережені налаштування на цьому пристрої.')));

// Passport cosmetics are small, validated settings in the existing account payload.
// Definitions are immutable; the actual unlock state is derived from earned progression.
const cosmetics621={
 avatar:[['logo','Logo Fajranto',0],['initial','Inicjały|Initials|Ініціали',0],['sun','Słońce|Sun|Сонце',5],['moon','Księżyc|Moon|Місяць',10],['gem','Klejnot|Gem|Коштовність',20],['crown','Korona|Crown|Корона',50],['emerald','Szmaragd|Emerald|Смарагд',15],['sapphire','Szafir|Sapphire|Сапфір',10],['amethyst','Ametyst|Amethyst|Аметист',20],['ruby','Rubin|Ruby|Рубін',30],['citrine','Cytryn|Citrine|Цитрин',35],['diamond','Diament|Diamond|Діамант',50],['obsidian','Obsydian|Obsidian|Обсидіан',70],['opal','Opal|Opal|Опал',90]],
 frame:[['classic','Classic',0],['jade','Jade',5],['sapphire','Sapphire',10],['amethyst','Amethyst',20],['gold','Golden Elite',50],['cosmic','Cosmic Legend',100],['champion','Champion Circuit',9,'weekly623'],['emerald','Emerald Vault',15],['ruby','Ruby Sovereign',30],['citrine','Citrine Majesty',35],['diamond','Diamond Royale',50],['obsidian','Obsidian Crown',70],['opal','Opal Spectrum',90]],
 skin:[['theme','Motyw aplikacji|App theme|Тема застосунку',0],['night','Golden Night','daily'],['aurora','Aurora Prism',49,'badge'],['horizon','Sapphire Horizon',57,'badge'],['nebula','Royal Nebula',75,'badge'],['victory','Victory Spectrum',3,'monthly623'],['emerald','Emerald Vault',15],['ruby','Ruby Sovereign',30],['citrine','Citrine Majesty',35],['diamond','Diamond Royale',50],['obsidian','Obsidian Crown',70],['opal','Opal Spectrum',90]],
 title:[['auto','Automatyczna ranga|Automatic rank|Автоматичний ранг',0],['regular','Regularny|Regular|Регулярний',5],['expert','Specjalista|Specialist|Спеціаліст',10],['veteran','Weteran|Veteran|Ветеран',20],['master','Mistrz|Master|Майстер',50],['legend','Legenda Fajranto|Fajranto legend|Легенда Fajranto',100],['challenger','Zdobywca wyzwań|Challenge champion|Переможець викликів',3,'weekly623'],['jeweler','Kolekcjoner klejnotów|Gem collector|Колекціонер коштовностей',30],['royalty','Diamentowa elita|Diamond elite|Діамантова еліта',50],['eternal','Wieczna legenda|Eternal legend|Вічна легенда',90]],
 effect:[['none','Bez efektu|No effect|Без ефекту',0],['shine','Golden Shine',5],['pulse','Pulse',20],['stars','Starlight',50],['dust','Diamond Dust',35],['prism','Prism Refraction',70],['royalflare','Royal Flare',90]]
};
// Additional milestones fill early and late gaps without changing existing rewards.
const rewardPalettes634=[
 ['copper634','Copper Dawn',3,'citrine'],['silver634','Silver Frost',7,'diamond'],
 ['rose634','Rose Quartz',25,'ruby'],['platinum634','Platinum Storm',60,'sapphire'],['eclipse634','Solar Eclipse',80,'obsidian']
];
for(const [id,name,level] of rewardPalettes634)for(const kind of ['frame','skin'])cosmetics621[kind].push([id,name,level]);
// Four new complete premium styles; frames, skins and effects also unlock independently.
const premium673=[
 ['voltage673','Sapphire Voltage',18,'sapphire','current673','Electric Current'],
 ['inferno673','Ruby Inferno',45,'ruby','embers673','Ruby Embers'],
 ['aurora673','Diamond Aurora',75,'diamond','refraction673','Crystal Refraction'],
 ['infinity673','Opal Infinity',95,'opal','spectrum673','Infinity Spectrum']
];
const effectGems673=Object.fromEntries(premium673.map(([id,name,level,gem,effect])=>[effect,gem]));
for(const [id,name,level,gem,effect,effectName] of premium673){
 for(const kind of ['frame','skin'])cosmetics621[kind].push([id,name,level]);
 cosmetics621.effect.push([effect,effectName,level])
}
const jewelEffects673=['dust','prism','royalflare','comet634','polar634',...Object.keys(effectGems673)];
cosmetics621.title.push(['pioneer634','Pionier|Pioneer|Піонер',2],['architect634','Architekt sukcesu|Success architect|Архітектор успіху',40]);
cosmetics621.title.push(
 ['return672','Zawsze mile widziany|Always welcome|Завжди раді бачити',76,'badge'],
 ['rhythm672','Własny rytm|Own rhythm|Власний ритм',78,'badge'],
 ['year672','Mistrz regularności|Master of consistency|Майстер регулярності',80,'badge'],
 ['challenge672','Arcymistrz wyzwań|Challenge grandmaster|Гросмейстер викликів',86,'badge'],
 ['season672','Strażnik czterech pór|Guardian of seasons|Охоронець сезонів',88,'badge'],
 ['archive672','Kronikarz|Chronicler|Літописець',90,'badge'],
 ['scout672','Odkrywca|Explorer|Дослідник',12],
 ['keeper672','Strażnik postępu|Progress keeper|Хранитель поступу',35],
 ['curator672','Kurator kolekcji|Collection curator|Куратор колекції',65],
 ['aurora672','Gwiazda Fajranto|Fajranto star|Зірка Fajranto',85]);
cosmetics621.avatar.push(['compass672','Kompas|Compass|Компас',77,'badge'],['laurel672','Laur|Laurel|Лавр',85,'badge'],['star672','Gwiazda|Star|Зірка',65]);
const avatarGlyph672={sun:'☀',moon:'☾',gem:'◆',crown:'♛',compass672:'✥',laurel672:'❦',star672:'✶'};
cosmetics621.effect.push(['comet634','Comet Trail',12],['polar634','Polar Veil',40]);
const seasonSets625=[
 ['Winter Gala','winter625','winter625','winter625','winter625','winter','Zimowa gala|Winter Gala|Зимова гала'],
 ['Spring Bloom','spring625','spring625','spring625','spring625','spring','Wiosenny rozkwit|Spring Bloom|Весняне цвітіння'],
 ['Summer Glow','summer625','summer625','summer625','summer625','summer','Letni blask|Summer Glow|Літнє сяйво'],
 ['Golden Autumn','autumn625','autumn625','autumn625','autumn625','autumn','Złota jesień|Golden Autumn|Золота осінь']
];
for(const set of seasonSets625)for(const kind of ['avatar','frame','skin','title'])cosmetics621[kind].push([set[1],set[0],set[5],'season625']);
const statNames621={streak:'Seria dni|Streak|Серія днів',badges:'Odznaki|Badges|Відзнаки',skins:'Motywy|Themes|Теми',visits:'Aktywne dni|Active days|Активні дні',best:'Rekord serii|Best streak|Рекорд серії'};
const defaults621={nickname:'',avatar:'logo',frame:'classic',avatarFrame:'classic',skin:'theme',title:'auto',effect:'none',stats:['streak','badges','skins'],pins:[]};
const cosmeticName621=s=>s.includes('|')?T(s):s;
// New premium items use independent slots; old avatar frames keep their exact catalogue/IDs.
const premium6112=[
 ['gold','Golden Clockwork','Mistrz Czasu|Master of Time|Майстер часу'],
 ['sapphire','Sapphire Reactor','Inżynier Nieskończoności|Engineer of Infinity|Інженер нескінченності'],
 ['emerald','Emerald Vault','Strażnik Szmaragdowej Kniei|Guardian of the Emerald Grove|Вартовий смарагдового гаю'],
 ['amethyst','Royal Nebula','Mistrz Astralnych Reliktów|Master of Astral Relics|Майстер астральних реліквій'],
 ['ruby','Ruby Sovereign','Władca Ognia|Lord of Fire|Володар вогню'],
 ['citrine','Citrine Majesty','Władca Słońca|Lord of the Sun|Володар сонця'],
 ['diamond','Diamond Royale','Diamentowa Elita|Diamond Elite|Діамантова еліта'],
 ['obsidian','Obsidian Crown','Strażnik Otchłani|Guardian of the Abyss|Вартовий безодні'],
 ['opal','Opal Spectrum','Architekt Gwiazd|Architect of Stars|Архітектор зірок'],
 ['crown','Royal Crown','Suweren|Sovereign|Суверен']
].map(([gem,name,title],i)=>({gem,name,title,id:'premium6112-'+gem,base:i*20}));
const premiumById6112=new Map(premium6112.map(x=>[x.id,x]));
const premiumSlots6112={title:2,avatarFrame:5,avatar:8,effect:12,frame:16,skin:20};
cosmetics621.avatarFrame=[...cosmetics621.frame];
for(const set of premium6112)for(const [kind,offset] of Object.entries(premiumSlots6112)){
 const suffix={avatar:'Awatar|Avatar|Аватар',avatarFrame:'Ramka awatara|Avatar frame|Рамка аватара',frame:'Ramka karty|Card frame|Рамка картки',skin:'Skórka|Skin|Стиль',effect:'Efekt|Effect|Ефект'}[kind];
 const name=kind==='title'?set.title:suffix.split('|').map(x=>set.name+' · '+x).join('|');
 cosmetics621[kind].push([set.id,name,set.base+offset]);
}
const cosmeticsFor621=k=>cosmetics621[k];
function fullPremium6112(v,p,d){
 const set=premiumById6112.get(v.avatar);
 return set&&Object.keys(premiumSlots6112).every(k=>v[k]===set.id&&unlocked621(cosmeticsFor621(k).find(i=>i[0]===set.id),p,d))?set:null
}
function premiumAvatar6112(set,live=false){
 const img=E('img','passportAvatarJewel624 premiumAvatar6112');
 img.src='premium6112-'+set.gem+'-still.webp';img.alt='';img.setAttribute('aria-hidden','true');img.decoding='async';
 if(live){img.dataset.premiumLive6112='premium6112-'+set.gem+'.webp';img.dataset.premiumStill6112='premium6112-'+set.gem+'-still.webp'}
 return img
}
function premiumPart6112(cls,set,n=0){
 const el=E('span',cls);el.dataset.motif6112=set.gem;el.setAttribute('aria-hidden','true');
 for(let i=0;i<n;i++){const part=E('i');part.style?.setProperty?.('--part6112',String(i));el.append(part)}
 return el
}
function validPassport621(v){
 if(v===undefined)return true;
 return !!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>Object.hasOwn(defaults621,k))&&
 (v.nickname===undefined||typeof v.nickname==='string'&&v.nickname.length<=32&&!/[\x00-\x1f\x7f]/.test(v.nickname))&&
 ['avatar','frame','avatarFrame','skin','title','effect'].every(k=>v[k]===undefined||cosmeticsFor621(k).some(x=>x[0]===v[k]))&&
 (v.stats===undefined||Array.isArray(v.stats)&&v.stats.length===3&&new Set(v.stats).size===3&&v.stats.every(k=>Object.hasOwn(statNames621,k)))&&
 (v.pins===undefined||Array.isArray(v.pins)&&v.pins.length<=3&&new Set(v.pins).size===v.pins.length&&v.pins.every(i=>Number.isInteger(i)&&i>=0&&i<=90&&i!==38)))
}
function unlocked621(item,p,d){return item[3]==='season625'?(p.seasons?.unlocked||[]).includes(item[2]):item[2]==='daily'?d.unlocked:item[3]==='badge'?!!p.won[item[2]]:item[3]==='weekly623'?(p.challenges?.weekly||0)>=item[2]:item[3]==='monthly623'?(p.challenges?.monthly||0)>=item[2]:p.level>=item[2]}
function profile621(raw,p,d){
 const v={...defaults621,...(validPassport621(raw)&&raw?Object.fromEntries(Object.entries(raw).filter(([,v])=>v!==undefined)):{})};
 for(const k of ['avatar','frame','avatarFrame','skin','title','effect'])if(!unlocked621(cosmeticsFor621(k).find(i=>i[0]===v[k]),p,d))v[k]=defaults621[k];
 v.stats=[...v.stats];v.pins=v.pins.filter(i=>!!p.won[i]);return v
}
function rank621(level){return T(['Nowicjusz|Rookie|Новачок','Regularny|Regular|Регулярний','Specjalista|Specialist|Спеціаліст','Weteran|Veteran|Ветеран','Mistrz|Master|Майстер','Legenda Fajranto|Fajranto legend|Легенда Fajranto'][[1,5,10,20,50,100].filter(n=>level>=n).length-1])}
function requirement621(item){
 if(item[3]==='season625')return T('Ukończ sezon|Complete season|Заверши сезон')+' · '+T(seasonSets625.find(x=>x[5]===item[2])[6]);
 if(item[2]==='daily')return T('7 dni z rzędu|7 consecutive days|7 днів поспіль');
 if(item[3]==='badge')return B01.badgeInfo621(item[2]).name;
 if(item[3]==='weekly623')return item[2]+' '+T('ukończonych wyzwań tygodniowych|completed weekly challenges|завершених тижневих викликів');
 if(item[3]==='monthly623')return item[2]+' '+T('ukończonych wyzwań miesięcznych|completed monthly challenges|завершених місячних викликів');
 return item[2]?T('Poziom |Level |Рівень ')+item[2]:T('Dostępne od początku|Available from start|Доступно від початку')
}
function collectionTotal623(){return ['avatar','frame','avatarFrame','skin','title','effect'].reduce((n,k)=>n+cosmeticsFor621(k).length,0)}
function collectionCount621(p,d){return ['avatar','frame','avatarFrame','skin','title','effect'].reduce((a,k)=>a+cosmeticsFor621(k).filter(i=>unlocked621(i,p,d)).length,0)}
const jewelTypes624=['diamond','sapphire','emerald','amethyst','ruby','citrine','obsidian','opal','crown','gold'];
const jewelAlias624={...Object.fromEntries([...rewardPalettes634,...premium673].map(([id,,,gem])=>[id,gem])),winter625:'diamond',spring625:'ruby',summer625:'gold',autumn625:'citrine',gem:'diamond',jade:'emerald',cosmic:'opal',champion:'citrine',night:'gold',aurora:'opal',horizon:'sapphire',nebula:'amethyst',victory:'opal'};
function jewel624(kind,id){
 if(!['avatar','avatarFrame','frame','skin'].includes(kind))return '';
 return premiumById6112.get(id)?.gem||(jewelTypes624.includes(id)?id:jewelAlias624[id]||'')
}
function jewelImage624(type,cls='jewelImage624'){
 const img=E('img',cls);img.src='gems624-'+type+'.webp';img.alt='';img.setAttribute('aria-hidden','true');img.decoding='async';return img
}
const sets624=[
 ['Sapphire Horizon','sapphire','sapphire','horizon'],['Royal Nebula','amethyst','amethyst','nebula'],
 ['Emerald Vault','emerald','emerald','emerald'],['Ruby Sovereign','ruby','ruby','ruby'],
 ['Citrine Majesty','citrine','citrine','citrine'],['Diamond Royale','diamond','diamond','diamond'],
 ['Obsidian Crown','obsidian','obsidian','obsidian'],['Opal Spectrum','opal','opal','opal'],
 ...premium673.map(([id,name,level,gem,effect])=>[name,gem,id,id,null,null,null,effect]),
 ...premium6112.map(({id,name})=>[name+' · Premium',id,id,id,id,null,null,id])
];
function setItems624(set){return {avatar:set[1],frame:set[2],avatarFrame:set[2],skin:set[3],...(set[4]?{title:set[4]}:{}),...(set[7]?{effect:set[7]}:{})}}
function setUnlocked624(set,p,d){return Object.entries(setItems624(set)).every(([k,id])=>unlocked621(cosmeticsFor621(k).find(i=>i[0]===id),p,d))}
const statPaths627={
 streak:'M12 3c2 4 5 5 5 9a5 5 0 1 1-10 0c0-2 1-4 3-6 0 3 2 3 2 3z',
 badges:'M8 3h8v6a4 4 0 0 1-8 0z M8 5H4v2a4 4 0 0 0 4 4 M16 5h4v2a4 4 0 0 1-4 4 M12 13v5 M8 21h8 M10 18h4',
 skins:'M12 3a9 9 0 1 0 0 18h1a2 2 0 0 0 1-3.7 2 2 0 0 1 1-3.8h3a3 3 0 0 0 3-3C21 6 17 3 12 3z M7 12h.2 M9 7h.2 M14 7h.2 M17 10h.2',
 visits:'M5 5h14a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z M7 3v4 M17 3v4 M3 10h18 M8 15l3 3 5-5',
 best:'M3 7l5 4 4-7 4 7 5-4-2 12H5z M5 21h14',
 empty:'M12 5v14 M5 12h14'
};
function statIcon627(k){
 const e=E('span','statIcon627');e.setAttribute('aria-hidden','true');
 e.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"><path d="'+statPaths627[k||'empty']+'"/></svg>';
 return e
}
function statValues627(p,d){return {streak:d.current,badges:p.count,skins:B01.rewards621().filter(x=>x.unlocked).length,visits:p.visits,best:d.best}}
function statTile627(k,values){
 const tile=E('span','passportStat621');tile.dataset.stat627=k||'empty';
 tile.append(statIcon627(k),E('b','',k?String(values[k]):'—'),E('small','',k?T(statNames621[k]):T('Wybierz|Choose|Обери')));return tile
}
function moveStat627(stats,k,dir){
 const from=stats.indexOf(k),to=from+dir;
 if(from<0||to<0||to>=stats.length)return [...stats];
 const a=[...stats];[a[from],a[to]]=[a[to],a[from]];return a
}
function card621(v,p,d,{button=false,animate=false,preview=false,values=null}={}){
 const card=E('span','passportCard621');card.dataset.skin=v.skin;card.dataset.frame=v.frame;card.dataset.effect=animate?v.effect:'none';card.dataset.motion622=animate?'on':'off';card.dataset.variant622=button?'drawer':'profile';
 const top=E('span','passportTop621'),brand=E('span','','FAJRANTO PASSPORT'),logo=E('img','passportMini621');logo.src='fajranto-180.png';logo.alt='';
 const frameJewel=jewel624('frame',v.frame),skinJewel=jewel624('skin',v.skin),avatarJewel=jewel624('avatar',v.avatar);
 const art=premiumById6112.get(v.avatar),skin=premiumById6112.get(v.skin),frame=premiumById6112.get(v.frame),halo=premiumById6112.get(v.avatarFrame),rank=premiumById6112.get(v.title),fx=premiumById6112.get(v.effect),full=fullPremium6112(v,p,d);
 if([art,skin,frame,halo,rank,fx].some(Boolean))card.dataset.premium6112='on';
 if(skin)card.dataset.skin6112=skin.gem;if(frame)card.dataset.frame6112=frame.gem;if(full)card.dataset.full6112=full.gem;
 top.append(brand,frameJewel||skinJewel?jewelImage624(frameJewel||skinJewel,'passportSeal624'):logo);
 const foil=E('span','passportFoil622');foil.setAttribute('aria-hidden','true');if(skin)foil.append(premiumPart6112('premiumSkin6112',skin));else if(skinJewel)foil.append(jewelImage624(skinJewel,'passportSkinJewel624'));const level=E('span','passportLevel622');level.append(E('small','','LVL'),E('b','',String(p.level)));
 const who=E('span','passportWho621'),avatar=E('span','passportAvatar621');avatar.dataset.frame=v.avatarFrame;
 const nickname=v.nickname.trim()||T('Mój profil|My profile|Мій профіль');
 if(v.avatar==='logo'){const img=E('img');img.src='fajranto-180.png';img.alt='';avatar.append(img)}
 else if(art){avatar.dataset.art6112=art.gem;avatar.append(premiumAvatar6112(art,animate))}
 else if(avatarJewel)avatar.append(jewelImage624(avatarJewel,'passportAvatarJewel624'));
 else avatar.textContent=v.avatar==='initial'?Array.from(nickname).slice(0,2).join('').toLocaleUpperCase(appLang312):avatarGlyph672[v.avatar];
 const identity=E('span','passportIdentity621'),title=v.title==='auto'?rank621(p.level):cosmeticName621(cosmetics621.title.find(i=>i[0]===v.title)[1]);
 const rankLine=E('span','passportRank621',T('Poziom |Level |Рівень ')+p.level+' · '+title);if(rank)rankLine.dataset.rank6112=rank.gem;identity.append(E('strong','',nickname),rankLine);const mount=E('span','passportAvatarMount624');mount.append(avatar);const avatarFrameJewel=jewel624('avatarFrame',v.avatarFrame);if(avatarFrameJewel&&!halo)mount.append(jewelImage624(avatarFrameJewel,'passportAvatarStud624'));who.append(mount,identity);if(skin)top.append(level);else who.append(level);
 const xp=E('span','passportXP621'),bar=E('span','passportBar621'),fill=E('span');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',T('Postęp poziomu|Level progress|Прогрес рівня'));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');
 const percent=p.span?Math.max(0,Math.min(100,Math.round(p.into/p.span*100))):100;bar.setAttribute('aria-valuenow',String(percent));fill.style.width=percent+'%';bar.append(fill);
 xp.append(E('b','',p.xp.toLocaleString(appLang312)+' XP'),E('span','',p.span?T('Do następnego: |To next: |До наступного: ')+(p.next-p.xp)+' XP':T('Maks. poziom|Max level|Макс. рівень')));
 const grid=E('span','passportStats621'),statsValues=values||statValues627(p,d);
 for(const k of preview?Array.from({length:3},(_,i)=>v.stats[i]):v.stats)grid.append(statTile627(k,statsValues))
 card.append(foil,top,who,xp,bar,grid);
 if(frame)card.append(premiumPart6112('premiumEdge6112',frame,2));else if(v.frame!=='classic'){const edge=E('span','passportEdge673');edge.setAttribute('aria-hidden','true');card.append(edge)}
 if(halo)mount.append(premiumPart6112('premiumMount6112',halo));else if(v.avatarFrame!=='classic'){const oldHalo=E('span','avatarHalo673');oldHalo.setAttribute('aria-hidden','true');oldHalo.dataset.frame=v.avatarFrame;mount.append(oldHalo)}
 if(frameJewel&&!frame){const studs=E('span','passportStuds624');studs.setAttribute('aria-hidden','true');for(let i=0;i<4;i++)studs.append(jewelImage624(frameJewel,'passportStud624'));card.append(studs)}
 if(fx&&animate)card.append(premiumPart6112('premiumFX6112',fx,5));
 if(full&&animate)card.append(premiumPart6112('premiumFull6112',full,6));
 if(jewelEffects673.includes(v.effect)&&animate){const fx=E('span','passportJewelFx624');fx.setAttribute('aria-hidden','true');fx.dataset.effect=v.effect;card.append(fx)}
 if(v.pins.length){const pins=E('span','passportPins621');for(const i of v.pins){const a=B01.badgeInfo621(i);const pin=E('span','passportPin621 tier620-'+a.rarity);pin.append(B01.badgeArt632(i),E('span','passportPinName632',a.name));pins.append(pin)}card.append(pins)}
 if(button)card.append(E('span','passportOpen621',T('Otwórz profil ›|Open profile ›|Відкрити профіль ›')));
 return card
}
function currentPassport621(){const p=B01.passport(),d=B01.daily619();return {p,d,v:profile621(state.look.passport621,p,d)}}
// The studio is a single dialog. Only the active gallery is built; the draft stays local until Save.
const studioFields627=[
 ['avatar','Awatar|Avatar|Аватар'],['avatarFrame','Ramka awatara|Avatar frame|Рамка аватара'],
 ['frame','Ramka karty|Card frame|Рамка картки'],['skin','Skórka karty|Card skin|Стиль картки'],
 ['title','Tytuł|Title|Титул'],['effect','Efekty|Effects|Ефекти'],
 ['sets','Komplety|Sets|Набори'],['stats','Statystyki|Statistics|Показники'],['pins','Przypięte odznaki|Pinned badges|Закріплені відзнаки']
];
function studioSample627(k,id,draft){
 const sample=E('span','cosSample622');sample.dataset.kind=k;sample.dataset.value=id;sample.setAttribute('aria-hidden','true');
 const gem=jewel624(k,id),premium=premiumById6112.get(id);
 if(premium){sample.dataset.premium6112=premium.gem;if(k!=='skin')sample.append(premiumAvatar6112(premium));return sample}
 if(gem)sample.append(jewelImage624(gem));
 else if(k==='avatar'&&id==='logo'){const img=E('img','studioLogo627');img.src='fajranto-180.png';img.alt='';sample.append(img)}
 else if(k==='avatar')sample.textContent=id==='initial'?Array.from(draft.nickname.trim()||T('Mój profil|My profile|Мій профіль')).slice(0,2).join('').toLocaleUpperCase(appLang312):avatarGlyph672[id]||'✦';
 else if(k==='title')sample.append(jewelImage624(id==='auto'?'crown':id.endsWith('625')?jewelAlias624[id]:'gold'));
 else if(k==='effect'){
  if(jewelEffects673.includes(id))sample.append(jewelImage624(effectGems673[id]||(id==='dust'?'diamond':id==='prism'?'opal':id==='comet634'?'sapphire':id==='polar634'?'emerald':'citrine')));
  else sample.textContent=({none:'—',shine:'✧',pulse:'◉',stars:'✦ ✧ ✦'})[id]||'✦'
 }else if(k==='skin'&&id==='theme')sample.append(E('span','studioThemeSwatch627'),E('span','studioThemeSwatch627'));
 return sample
}
// Cosmetic rarity is derived from the unlock requirement, not a random drop rate.
const rarityNames674=['Zwykłe|Common|Звичайні','Rzadkie|Rare|Рідкісні','Epickie|Epic|Епічні','Legendarne|Legendary|Легендарні','Mityczne|Mythic|Міфічні'];
function rarity674(item){
 if(item[3]==='badge'){const n=B01.badgeInfo621(item[2]).rarity;return Number.isInteger(n)&&n>=0&&n<=4?n:1}
 if(item[3]==='season625'||item[3]==='monthly623')return 2;
 if(item[3]==='weekly623')return item[2]>=9?2:1;
 if(item[2]==='daily')return 1;
 return item[2]>=90?4:item[2]>=65?3:item[2]>=35?2:item[2]>=13?1:0
}
function setProgress674(set,p,d){
 const slots=Object.entries(setItems624(set)).map(([kind,id])=>{
  const item=cosmeticsFor621(kind).find(i=>i[0]===id);return {kind,item,unlocked:unlocked621(item,p,d)}
 });
 const earned=slots.filter(x=>x.unlocked).length,total=slots.length;
 return {slots,earned,total,percent:Math.floor(earned/total*100),unlocked:earned===total,rarity:Math.max(...slots.map(x=>rarity674(x.item)))}
}
function collectionOverview674(p,d){
 const rows=['avatar','frame','avatarFrame','skin','title','effect'].flatMap(kind=>cosmeticsFor621(kind).map(item=>({kind,item,unlocked:unlocked621(item,p,d),rarity:rarity674(item)})));
 const sets=[...sets624,...seasonSets625].map(set=>({set,...setProgress674(set,p,d)})),earned=rows.filter(x=>x.unlocked);
 const seen=new Set(),highlights=[];
 for(const row of earned.filter(x=>x.item[2]!==0).sort((a,b)=>b.rarity-a.rarity||(Number(b.item[2])||0)-(Number(a.item[2])||0))){
  if(seen.has(row.item[1]))continue;seen.add(row.item[1]);highlights.push(row);if(highlights.length===3)break
 }
 return {earned:earned.length,total:rows.length,percent:Math.floor(100*earned.length/rows.length),setsEarned:sets.filter(x=>x.unlocked).length,setsTotal:sets.length,rareEarned:earned.filter(x=>x.rarity>=3).length,rareTotal:rows.filter(x=>x.rarity>=3).length,highlights}
}
function rarityChip674(rank){
 const chip=E('span','rarityChip674',T(rarityNames674[rank]));chip.dataset.rarity674=String(rank);return chip
}
function progressBar674(value,max,label){
 const bar=E('progress','progress674');bar.max=max;bar.value=value;bar.setAttribute('aria-label',label);return bar
}
function unlockDetail674(item,p,d){
 const name=requirement621(item);
 if(unlocked621(item,p,d))return name;
 if(item[3]==='badge')return T('Zdobądź odznakę: |Earn badge: |Здобудь відзнаку: ')+name;
 if(item[3]==='weekly623'||item[3]==='monthly623')return name+' · '+Math.min(item[2],p.challenges?.[item[3]==='weekly623'?'weekly':'monthly']||0)+'/'+item[2];
 if(item[3]==='season625'){const active=p.seasons?.active;return name+(active?.id===item[2]?' · '+active.value+'/'+active.target:'')}
 if(item[2]==='daily')return name+' · '+Math.min(7,d.current||0)+'/7';
 return name+' · '+Math.max(0,B01.levelThreshold618(item[2])-p.xp).toLocaleString(appLang312)+' XP '+T('do celu|to go|до цілі')
}
function collectionPreview674(entry,kind,p,d,draft){
 if(busy||exiting||document.getElementById('collectionPreview674')?.open)return;
 const dlg=sheet(entry.name,'collectionPreview674'),back=dlg.firstElementChild?.lastElementChild;
 if(back?.tagName==='BUTTON'){back.textContent='‹';back.setAttribute('aria-label',T('Wróć do kolekcji|Back to collection|Назад до колекції'))}
 const isSet=kind==='sets',selection=isSet?setItems624(entry.set):{[kind]:entry.item[0]},view={...draft,...selection};
 const head=E('div','collectionPreviewHead674');head.append(rarityChip674(entry.rarity),E('b','',entry.unlocked?T('Zdobyto|Earned|Здобуто'):T('Tylko podgląd|Preview only|Лише перегляд')));
 dlg.append(head,card621(view,p,d,{animate:true,preview:true}));
 const slots=isSet?entry.progress.slots:[{kind,item:entry.item,unlocked:entry.unlocked}];
 if(isSet){
  const progress=E('div','collectionSetProgress674');progress.append(E('strong','',entry.progress.percent+'% · '+entry.progress.earned+'/'+entry.progress.total),progressBar674(entry.progress.earned,entry.progress.total,T('Postęp kompletu|Set completion|Прогрес набору')));dlg.append(progress)
 }
 if(isSet&&premiumById6112.has(entry.set[1]))dlg.append(E('p','collectionPreviewNote674',T('Załóż komplet 6/6, aby uruchomić specjalną animację zestawu.|Equip all 6 pieces to activate the special set animation.|Одягни всі 6 предметів, щоб активувати особливу анімацію набору.')));
 const list=E('div','collectionRequirements674');
 for(const row of slots){
  const detail=E('div','collectionRequirement674'),desc=E('span','collectionRequirementText674');
  detail.dataset.earned674=String(row.unlocked);desc.append(E('b','',rewardKind634(row.kind)+' · '+cosmeticName621(row.item[1])),E('small','',unlockDetail674(row.item,p,d)));
  detail.append(studioSample627(row.kind,row.item[0],draft),desc,E('span','collectionReqStatus674',row.unlocked?'✓':'🔒'));list.append(detail)
 }
 dlg.append(list,E('p','collectionPreviewNote674',T('Podgląd nie zmienia Twojej karty ani zapisanych ustawień.|Preview does not change your card or saved settings.|Перегляд не змінює картку чи збережені налаштування.')),B(T('Wróć do kolekcji|Back to collection|Назад до колекції'),()=>dlg.close()));
 dlg.addEventListener('close',()=>window.Energy41?.queue(),{once:true});window.Energy41?.queue()
}
function studioSelection627(draft,category){
 if(category==='sets')return [...sets624,...seasonSets625].find(set=>Object.entries(setItems624(set)).every(([k,id])=>draft[k]===id));
 return null
}
function collectionPassport621(initialCategory='frame',initialChoice=null){
 const {p,d,v}=currentPassport621(),draft={...v,stats:[...v.stats],pins:[...v.pins]},values=statValues627(p,d);
 if(!studioFields627.some(([k])=>k===initialCategory))initialCategory='frame';
 const initial=cosmeticsFor621(initialCategory)?.find(x=>x[0]===initialChoice);
 if(initial&&unlocked621(initial,p,d))draft[initialCategory]=initialChoice;
 const dlg=sheet(T('Kolekcja i wygląd Passport|Passport collection & appearance|Колекція й вигляд Passport'),'collection621'),layout=E('div','studioLayout627'),previewPane=E('section','studioPreviewPane627'),preview=E('div','passportPreview621'),editor=E('section','studioEditor627'),categories=E('div','studioCategories627'),gallery=E('section','studioGallery627'),galleryTitle=E('h3'),filterBar=E('div','studioFilters627'),galleryBody=E('div','studioGalleryBody627');
 categories.id='studioCats627';gallery.id='studioGallery627';gallery.setAttribute('aria-labelledby','studioGalleryTitle627');galleryTitle.id='studioGalleryTitle627';
 const overview=collectionOverview674(p,d),total=overview.total,previewHead=E('div','studioPreviewHead627');previewHead.append(E('b','',T('Podgląd na żywo|Live preview|Живий перегляд')),E('small','',overview.earned+' / '+total+' '+T('wariantów|variants|варіантів')));
 previewPane.append(previewHead,preview);
 const name=E('input');name.type='text';name.maxLength=32;name.value=draft.nickname;name.placeholder=T('Twój pseudonim (opcjonalnie)|Your nickname (optional)|Твій псевдонім (необов’язково)');name.autocomplete='off';
 const nameLabel=E('label','passportField621');nameLabel.append(E('span','',T('Pseudonim|Nickname|Псевдонім')),name);
 let previewReturn633=null;
 function resetPreviewJump633(){previewReturn633=null;jump.textContent=T('Podgląd ↑|Preview ↑|Перегляд ↑');jump.setAttribute('aria-pressed','false')}
 const header=E('div','studioGalleryHead627'),back=B(T('Kategorie ↑|Categories ↑|Категорії ↑'),()=>{resetPreviewJump633();categories.scrollIntoView?.({block:'start'})});header.append(galleryTitle,back);
 const footer=E('div','studioFooter627'),footerHead=E('div','studioFooterHead627'),status=E('small','studioStatus627');status.setAttribute('role','status');
 const jump=B(T('Podgląd ↑|Preview ↑|Перегляд ↑'),()=>{
  if(previewReturn633!==null){const y=previewReturn633;resetPreviewJump633();dlg.scrollTop=y;return}
  previewReturn633=dlg.scrollTop||0;previewPane.scrollIntoView?.({block:'start'});jump.textContent=T('Wróć ↓|Return ↓|Назад ↓');jump.setAttribute('aria-pressed','true')
 });jump.classList.add('studioJump627');jump.setAttribute('aria-pressed','false');footerHead.append(status);
 const cancelBtn=B(cancel,()=>dlg.close()),saveBtn=B(saveText,()=>{
  if(busy||exiting||draft.stats.length!==3)return;
  const input={...draft,nickname:draft.nickname.trim()};if(!validPassport621(input))return alert(bad);
  const cleaned=profile621(input,B01.passport(),B01.daily619());save({look:{...state.look,passport621:cleaned}},dlg)
 },'savePassport621');
 footer.append(footerHead,cancelBtn,jump,saveBtn);
 gallery.append(header,filterBar,galleryBody);
 const overviewCard=E('section','collectionOverview674'),overviewHead=E('div','collectionOverviewHead674'),overviewCounts=E('div','collectionOverviewCounts674');
 overviewHead.append(E('b','',T('Twoja kolekcja|Your collection|Твоя колекція')),E('strong','',overview.percent+'%'));
 overviewCounts.append(E('span','',''+overview.earned+'/'+overview.total+' '+T('wariantów|variants|варіантів')),E('span','',overview.setsEarned+'/'+overview.setsTotal+' '+T('kompletów|sets|наборів')),E('span','',overview.rareEarned+'/'+overview.rareTotal+' '+T('legendarnych i mitycznych|legendary and mythic|легендарних і міфічних')));
 overviewCard.append(overviewHead,progressBar674(overview.earned,overview.total,T('Postęp kolekcji|Collection completion|Прогрес колекції')),overviewCounts);
 if(overview.highlights.length){
  const featured=E('details','collectionFeatured674'),summary=E('summary','',T('Najrzadsze zdobyte|Rarest earned|Найрідкісніші здобуті')+' · '+cosmeticName621(overview.highlights[0].item[1])),tiles=E('div','collectionFeaturedGrid674');
  for(const row of overview.highlights){const b=B('',()=>collectionPreview674({...row,name:cosmeticName621(row.item[1])},row.kind,p,d,draft));b.classList.add('collectionFeaturedTile674');b.append(studioSample627(row.kind,row.item[0],draft),E('b','',cosmeticName621(row.item[1])),rarityChip674(row.rarity));tiles.append(b)}
  featured.append(summary,tiles);overviewCard.append(featured)
 }
 editor.append(overviewCard,nameLabel,E('h3','',T('Personalizacja|Customization|Персоналізація')),categories,gallery);
 layout.append(previewPane,editor);dlg.append(layout,footer);
 let category=initialCategory,filter='all',rarityFilter='all',syncGallery=()=>{},categoryTiles=new Map(),previewSignature='';
 function update(){
  const sig=JSON.stringify(draft);if(sig!==previewSignature){previewSignature=sig;preview.replaceChildren(card621(draft,p,d,{animate:true,preview:true,values}));window.Energy41?.queue()}
  saveBtn.disabled=draft.stats.length!==3;footer.dataset.valid633=String(!saveBtn.disabled);
  status.textContent=draft.stats.length===3?T('Zmiany zapisujesz przyciskiem Zapisz.|Changes are applied when you save.|Зміни застосовуються після збереження.'):T('Wybierz dokładnie 3 statystyki. |Choose exactly 3 statistics. |Обери рівно 3 показники. ')+draft.stats.length+'/3';
  for(const [k,{b,art,value}] of categoryTiles){
   b.setAttribute('aria-pressed',String(k===category));
   const set=studioSelection627(draft,k);
   const item=k==='stats'||k==='pins'||k==='sets'?null:cosmeticsFor621(k).find(i=>i[0]===draft[k]);
   const signature=JSON.stringify([k,item?.[0],k==='sets'?set?.[0]:null,k==='stats'?draft.stats:k==='pins'?draft.pins:null,k==='avatar'&&draft.avatar==='initial'?draft.nickname:null]);
   if(art.dataset.signature627===signature)continue;art.dataset.signature627=signature;
   if(item){art.replaceChildren(studioSample627(k,item[0],draft));value.textContent=k==='title'&&item[0]==='auto'?rank621(p.level):cosmeticName621(item[1])}
   else if(k==='sets'){art.replaceChildren(studioSample627('skin',set?set[3]:'theme',draft));value.textContent=set?set[0]:T('Własny zestaw|Custom set|Власний набір')}
   else if(k==='stats'){const icons=E('span','studioMiniStats627');for(let i=0;i<3;i++)icons.append(statIcon627(draft.stats[i]));art.replaceChildren(icons);value.textContent=draft.stats.length+'/3'}
   else {const symbols=E('span','studioMiniStats627');for(let i=0;i<3;i++){const id=draft.pins[i],icon=id===undefined?E('span','studioPinGlyph627','○'):B01.badgeArt632(id);symbols.append(icon)}art.replaceChildren(symbols);value.textContent=draft.pins.length+'/3'}
  }
  syncGallery()
 }
 name.oninput=()=>{draft.nickname=name.value;update()};
 for(const [k,label] of studioFields627){
  const b=B('',()=>{resetPreviewJump633();category=k;filter='all';rarityFilter='all';render();update();gallery.scrollIntoView?.({block:'start'})}),art=E('span','studioCurrentArt627'),value=E('small','studioCurrentValue627');
  b.classList.add('studioCategory627');b.dataset.category627=k;b.setAttribute('aria-controls','studioGallery627');b.append(art,E('b','',T(label)),value);
  if(k==='sets')b.append(E('small','categoryCount674',overview.setsEarned+'/'+overview.setsTotal));
  else if(k!=='stats'&&k!=='pins'){const items=cosmeticsFor621(k);b.append(E('small','categoryCount674',items.filter(i=>unlocked621(i,p,d)).length+'/'+items.length))}
  categories.append(b);categoryTiles.set(k,{b,art,value})
 }
 const filterLabels=[['all','Wszystkie|All|Усі'],['unlocked','Zdobyte|Unlocked|Здобуті'],['locked','Zablokowane|Locked|Заблоковані'],['season','Sezonowe|Seasonal|Сезонні']];
 function render(){
  galleryTitle.textContent=T(studioFields627.find(([k])=>k===category)[1]);galleryBody.replaceChildren();filterBar.replaceChildren();syncGallery=()=>{};
  filterBar.hidden=category==='stats'||category==='pins';
  if(category==='stats')return drawStats();
  if(category==='pins')return drawPins();
  const isSet=category==='sets',kind=category;
  const items=isSet?[...sets624,...seasonSets625].map(set=>{const progress=setProgress674(set,p,d);return {id:set[0],name:set[0],set,unlocked:progress.unlocked,season:!!set[5],rarity:progress.rarity,progress}}):cosmeticsFor621(kind).map(item=>({id:item[0],name:cosmeticName621(item[1]),item,unlocked:unlocked621(item,p,d),season:item[3]==='season625',rarity:rarity674(item)}));
  const matches=(item,f)=>f==='all'||f==='unlocked'&&item.unlocked||f==='locked'&&!item.unlocked||f==='season'&&item.season;
  for(const [key,label] of filterLabels){
   const b=B(T(label)+' · '+items.filter(i=>matches(i,key)).length,()=>{filter=key;render()});b.dataset.filter627=key;b.setAttribute('aria-pressed',String(filter===key));filterBar.append(b)
  }
  const eligible=items.filter(i=>matches(i,filter)),raritySelect=E('select','collectionRarity674');
  raritySelect.setAttribute('aria-label',T('Rzadkość nagród|Reward rarity|Рідкісність нагород'));raritySelect.title=T('Rzadkość wynika z warunku odblokowania, nie z losowania.|Rarity is based on the unlock requirement, not a random drop.|Рідкісність залежить від умов відкриття, а не від випадковості.');
  raritySelect.add(new Option(T('Każda rzadkość|All rarities|Усі рідкісності')+' · '+eligible.length,'all'));
  for(let rank=0;rank<5;rank++)raritySelect.add(new Option(T(rarityNames674[rank])+' · '+eligible.filter(i=>i.rarity===rank).length,String(rank)));
  raritySelect.value=rarityFilter;raritySelect.onchange=()=>{rarityFilter=raritySelect.value;render()};filterBar.append(raritySelect);
  const buttons=[],shown=eligible.filter(i=>rarityFilter==='all'||String(i.rarity)===rarityFilter);
  for(let rank=0;rank<5;rank++){
   const group=shown.filter(i=>i.rarity===rank);if(!group.length)continue;
   const section=E('section','collectionRarityGroup674'),heading=E('div','collectionGroupHead674'),grid=E('div','passportCosGrid622');section.dataset.rarity674=String(rank);
   heading.append(rarityChip674(rank),E('small','',group.filter(i=>i.unlocked).length+'/'+group.length+' '+T('zdobytych|earned|здобуто')));section.append(heading,grid);galleryBody.append(section);
   for(const entry of group){
    const wrapper=E('article','collectionTile674');wrapper.dataset.rarity674=String(rank);wrapper.dataset.earned674=String(entry.unlocked);
    const b=B('',()=>{if(!entry.unlocked)return;if(isSet)Object.assign(draft,setItems624(entry.set));else draft[kind]=entry.id;update()});
    b.classList.add('passportCos622');b.dataset.choice627=entry.id;b.disabled=!entry.unlocked;
    const sample=studioSample627(isSet?'skin':kind,isSet?entry.set[3]:entry.id,draft);
    if(isSet)sample.classList.add('jewelSet624');
    const stateText=E('small','studioChoiceState627');
    b.append(sample,E('b','',entry.name),stateText);
    if(isSet){const info=E('span','collectionSetProgress674');info.append(E('strong','',entry.progress.earned+'/'+entry.progress.total+' · '+entry.progress.percent+'%'),progressBar674(entry.progress.earned,entry.progress.total,entry.name));b.append(info)}
    wrapper.append(b);
    if(!entry.unlocked||isSet){const show=B(entry.unlocked?T('Szczegóły|Details|Деталі'):T('Podgląd|Preview|Перегляд'),()=>collectionPreview674(entry,kind,p,d,draft));show.classList.add('collectionInspect674');show.dataset.inspect674=entry.id;show.setAttribute('aria-label',(entry.unlocked?T('Szczegóły|Details|Деталі'):T('Podgląd|Preview|Перегляд'))+' · '+entry.name);wrapper.append(show)}
    grid.append(wrapper);buttons.push({b,stateText,entry})
   }
  }
  if(!buttons.length)galleryBody.append(E('p','studioEmpty627',T('Brak wariantów w tym filtrze.|No variants in this filter.|Немає варіантів за цим фільтром.')));
  syncGallery=()=>{for(const {b,stateText,entry} of buttons){
   const active=isSet?Object.entries(setItems624(entry.set)).every(([k,id])=>draft[k]===id):draft[kind]===entry.id;
   b.setAttribute('aria-pressed',String(active));stateText.textContent=active?T('✓ Wybrany|✓ Selected|✓ Обрано'):entry.unlocked?(entry.season?T('Sezonowy · dostępny|Seasonal · unlocked|Сезонний · доступний'):T('Dostępny|Unlocked|Доступний')):'🔒 '+(isSet?T('Brakujące elementy: |Missing items: |Бракує елементів: ')+(entry.progress.total-entry.progress.earned):unlockDetail674(entry.item,p,d))
  }};syncGallery()
 }
 function drawStats(){
  const hint=E('p','',T('Odznacz lub wybierz statystykę. Strzałki zmieniają kolejność na karcie.|Deselect or choose a statistic. Arrows reorder it on the card.|Знімай або обирай показник. Стрілки змінюють порядок на картці.'));
  const grid=E('div','studioStatGrid627'),rows=[];galleryBody.append(hint,grid);
  for(const k of Object.keys(statNames621)){
   const wrap=E('div','studioStatWrap627'),b=B('',()=>{
    if(draft.stats.includes(k))draft.stats=draft.stats.filter(x=>x!==k);else if(draft.stats.length<3)draft.stats=[...draft.stats,k];update()
   }),tile=statTile627(k,values),order=E('small','studioStatOrder627'),arrows=E('div','studioStatArrows627');
   b.dataset.statChoice627=k;b.classList.add('studioStatChoice627');b.append(tile,order);
   const left=B('‹',()=>{draft.stats=moveStat627(draft.stats,k,-1);update()}),right=B('›',()=>{draft.stats=moveStat627(draft.stats,k,1);update()});
   left.setAttribute('aria-label',T('Przesuń w lewo|Move left|Перемістити ліворуч')+' · '+T(statNames621[k]));right.setAttribute('aria-label',T('Przesuń w prawo|Move right|Перемістити праворуч')+' · '+T(statNames621[k]));
   arrows.append(left,right);wrap.append(b,arrows);grid.append(wrap);rows.push({k,b,order,arrows,left,right})
  }
  syncGallery=()=>{for(const {k,b,order,arrows,left,right} of rows){
   const index=draft.stats.indexOf(k),selected=index>=0;b.setAttribute('aria-pressed',String(selected));b.disabled=!selected&&draft.stats.length>=3;order.textContent=selected?'✓ '+(index+1):T('Wybierz|Choose|Обери');
   arrows.hidden=!selected;left.disabled=index<=0;right.disabled=index<0||index>=draft.stats.length-1
  }};syncGallery()
 }
 function drawPins(){
  const hint=E('p','',T('Wybierz maksymalnie trzy zdobyte odznaki. Podgląd od razu pokaże przypięte odznaki.|Choose up to three earned badges. The preview immediately shows pinned badges.|Обери до трьох здобутих відзнак. Перегляд одразу покаже закріплені відзнаки.'));
  const grid=E('div','studioPinGrid627'),buttons=[];galleryBody.append(hint,grid);
  for(const i of Object.keys(p.won).map(Number).filter(x=>x!==38).sort((a,b)=>a-b)){
   const info=B01.badgeInfo621(i),b=B('',()=>{if(draft.pins.includes(i))draft.pins=draft.pins.filter(x=>x!==i);else if(draft.pins.length<3)draft.pins=[...draft.pins,i];update()}),medal=B01.badgeArt632(i),mark=E('small');medal.classList.add('studioMedal627');
   b.dataset.pinChoice627=String(i);b.classList.add('studioPinChoice627');medal.setAttribute('aria-hidden','true');b.append(medal,E('b','',info.name),mark);grid.append(b);buttons.push({i,b,mark})
  }
  if(!buttons.length)galleryBody.append(E('p','studioEmpty627',T('Najpierw zdobądź odznakę.|Earn a badge first.|Спочатку здобудь відзнаку.')));
  syncGallery=()=>{for(const {i,b,mark} of buttons){const selected=draft.pins.includes(i);b.setAttribute('aria-pressed',String(selected));b.disabled=!selected&&draft.pins.length>=3;mark.textContent=selected?T('✓ Przypięta|✓ Pinned|✓ Закріплено'):T('Przypnij|Pin|Закріпи')}};syncGallery()
 }
 render();update()
}
const rewardKinds634=['avatar','frame','avatarFrame','skin','title','effect'];
function badgeRewards672(ids){
 return [...new Set(rewardKinds634.flatMap(kind=>cosmeticsFor621(kind).filter(item=>item[3]==='badge'&&item[2]>=76&&ids.includes(item[2])).map(item=>cosmeticName621(item[1]))))]
}
function rewardCatalog634(p,d){
 const levels=new Map(),special=[];
 for(const kind of rewardKinds634)for(const item of cosmeticsFor621(kind)){
  if(item[2]===0)continue;
  const row={kind,item,unlocked:unlocked621(item,p,d)};
  if(!item[3]&&Number.isInteger(item[2])){
   if(!levels.has(item[2]))levels.set(item[2],[]);levels.get(item[2]).push(row)
  }else special.push(row)
 }
 const milestones=[...levels].sort((a,b)=>a[0]-b[0]).map(([level,items])=>({level,items,unlocked:items.every(x=>x.unlocked)}));
 return {milestones,special,next:milestones.find(m=>!m.unlocked)}
}
function rewardKind634(kind){return T(studioFields627.find(([k])=>k===kind)[1])}
function rewardPreview634(row,p,d,v){
 const dlg=sheet(cosmeticName621(row.item[1]),'rewardPreview634');
 dlg.append(E('p','rewardPreviewNote634',rewardKind634(row.kind)+' · '+unlockDetail674(row.item,p,d)),rarityChip674(rarity674(row.item)),card621({...v,[row.kind]:row.item[0]},p,d,{animate:true,preview:true}));
 dlg.append(E('p','',row.unlocked?T('Odblokowano. Możesz wybrać ten wygląd w kolekcji.|Unlocked. Choose this look in the collection.|Відкрито. Обери цей вигляд у колекції.'):T('Tylko podgląd. Nagroda stanie się dostępna po spełnieniu warunku.|Preview only. Earn the reward to use it.|Лише перегляд. Нагорода доступна після виконання умови.')));
 if(row.unlocked)dlg.append(B(T('Wypróbuj w kolekcji|Try in collection|Спробуй у колекції'),()=>{if(!document.getElementById('collection621')?.open)collectionPassport621(row.kind,row.item[0])}));
 dlg.append(B(T('Wróć do nagród|Back to rewards|Назад до нагород'),()=>dlg.close()));window.Energy41?.queue()
}
// The presentation tier follows crossed milestones, including skipped levels in a single save.
function levelExperience635(from,to,p,d){
 const milestone=[10,25,50,75,100,150,200].filter(n=>n>from&&n<=to).at(-1)||0;
 const tier=milestone>=100?5:milestone===75?4:milestone===50?3:milestone===25?2:milestone===10?1:0;
 const rewards=rewardCatalog634(p,d).milestones.filter(m=>m.level>from&&m.level<=to).flatMap(m=>m.items.filter(x=>x.unlocked).map(row=>({...row,level:m.level})));
 return {from,to,milestone,tier,rewards}
}
function showLevel635(from,to){
 if(busy||exiting||document.hidden||document.body.classList.contains('guarded')||!$('passport60')?.open||document.querySelector('dialog[open]:not(#passport60)'))return false;
 const {p,d,v}=currentPassport621();if(to>p.level||from>=to)return false;
 const event=levelExperience635(from,to,p,d),dlg=sheet(T('Nowy poziom!|Level up!|Новий рівень!'),'levelUp635');
 const hero=E('section','levelHero635');hero.dataset.tier635=String(event.tier);
 const animated=!!B01.levelMotion635()&&!safe&&!reduced.matches&&document.body.dataset.motion!=='0'&&document.body.dataset.power41!=='0';
 hero.dataset.animate635=String(animated);
 const art=E('div','levelEmblem635'),jewel=jewelImage624(['gold','sapphire','amethyst','crown','opal','diamond'][event.tier],'levelGem635'),ring=E('span','levelRing635');ring.setAttribute('aria-hidden','true');
 art.append(ring,jewel,E('b','levelNumber635',String(to)));hero.append(art,E('h2','',event.milestone?T('Kamień milowy|Milestone reached|Важливий рубіж')+' · '+event.milestone:T('Awans!|Level up!|Підвищення!')));
 hero.append(E('strong','levelDelta635','LVL '+from+' → '+to),E('p','',p.xp.toLocaleString(appLang312)+' XP · '+T('Łącznie|Total|Усього')));
 if(animated&&document.body.dataset.power41!=='eco'){
  const sparks=[4,8,12,16,20,24][event.tier];for(let i=0;i<sparks;i++){const spark=E('i','levelSpark635');spark.setAttribute('aria-hidden','true');spark.style.cssText='--x635:'+((i*37)%95+2)+'%;--delay635:'+(i%6*.08)+'s;--drift635:'+((i%3-1)*32)+'px';hero.append(spark)}
 }
 dlg.append(hero);
 if(event.rewards.length){
  dlg.append(E('h3','',T('Nowe nagrody|New rewards|Нові нагороди')+' · '+event.rewards.length));
  const grid=E('div','rewardGrid634 levelRewardGrid635');
  for(const row of event.rewards){const tile=B('',()=>rewardPreview634(row,p,d,v));tile.classList.add('rewardCos634');tile.dataset.unlocked='true';tile.append(studioSample627(row.kind,row.item[0],v),E('b','',cosmeticName621(row.item[1])),E('small','',rewardKind634(row.kind)),E('small','rewardLock634','LVL '+row.level+' · '+T('✓ Zdobyto|✓ Earned|✓ Здобуто')));grid.append(tile)}
  dlg.append(grid,E('p','',T('Nagrody są już odblokowane. Dotknij wybranej, aby ją obejrzeć lub wypróbować w kolekcji.|Rewards are already unlocked. Tap one to preview or try it in the collection.|Нагороди вже відкриті. Натисни, щоб переглянути або спробувати в колекції.')))
 }else{
  const next=rewardCatalog634(p,d).next;
  if(next)dlg.append(E('p','',T('Następna nagroda · LVL |Next reward · LVL |Наступна нагорода · LVL ')+next.level+' · '+Math.max(0,B01.levelThreshold618(next.level)-p.xp).toLocaleString(appLang312)+' XP'))
 }
 if(window.AudioContext||window.webkitAudioContext)dlg.append(B(T('Odtwórz fanfarę|Play fanfare|Відтворити фанфари'),()=>B01.playFanfare635(event.tier,dlg)));
 const close=B(T('Super!|Great!|Чудово!'),()=>dlg.close());close.classList.add('primary');dlg.append(close);window.Energy41?.queue();return true
}
function rewardsPassport634(){
 const {p,d,v}=currentPassport621(),catalog=rewardCatalog634(p,d),next=catalog.next,dlg=sheet(T('Fajranto Reward Center|Fajranto Reward Center|Fajranto Reward Center'),'rewardCenter634');
 const hero=E('section','rewardHero634'),label=E('div','rewardStatus634');
 label.append(E('span','','LVL '+p.level),E('b','',p.xp.toLocaleString(appLang312)+' XP'));hero.append(label);
 if(next){
  const target=B01.levelThreshold618(next.level),prev=catalog.milestones.filter(x=>x.unlocked).at(-1)?.level||1,start=B01.levelThreshold618(prev);
  const remaining=Math.max(0,target-p.xp),bar=E('progress');bar.max=Math.max(1,target-start);bar.value=Math.max(0,Math.min(bar.max,p.xp-start));
  bar.setAttribute('aria-label',T('Postęp do kolejnej nagrody|Progress to next reward|Прогрес до наступної нагороди'));
  hero.append(E('h2','',T('Następna nagroda · poziom |Next reward · level |Наступна нагорода · рівень ')+next.level),E('strong','rewardRemaining634',remaining.toLocaleString(appLang312)+' XP'),E('small','',T('do odblokowania|to unlock|до відкриття')),bar,E('p','',next.items.length+' · '+T('nowe warianty|new variants|нові варіанти')))
 }else hero.append(E('h2','',T('Wszystkie nagrody poziomów zdobyte|All level rewards earned|Усі нагороди рівнів здобуто')));
 const count=E('p','rewardCount634',collectionCount621(p,d)+' / '+collectionTotal623()+' · '+T('wariantów Passport|Passport variants|варіантів Passport'));hero.append(count);dlg.append(hero);
 const taps=E('div','rewardTabs634'),filters=E('div','rewardFilters634'),content=E('div','rewardBody634');dlg.append(taps,filters,content);
 const tabs=[['levels','Poziomy|Levels|Рівні'],['special','Specjalne|Special|Особливі'],['themes','Motywy aplikacji|App themes|Теми застосунку']];
 const states=[['all','Wszystkie|All|Усі'],['locked','Do zdobycia|To earn|До здобуття'],['earned','Zdobyte|Earned|Здобуті']];
 let tab='levels',filter=next?'locked':'all',themeRows=null;
 const match=unlocked=>filter==='all'||(filter==='earned'?unlocked:!unlocked);
 function tile(row){
  const b=B('',()=>rewardPreview634(row,p,d,v));b.classList.add('rewardCos634');b.dataset.unlocked=String(row.unlocked);
  const art=studioSample627(row.kind,row.item[0],v);
  b.append(art,E('b','',cosmeticName621(row.item[1])),rarityChip674(rarity674(row.item)),E('small','',rewardKind634(row.kind)),E('small','rewardLock634',row.unlocked?T('✓ Zdobyto|✓ Earned|✓ Здобуто'):T('🔒 Podgląd|🔒 Preview|🔒 Перегляд')));
  return b
 }
 function render(){
  taps.replaceChildren();filters.replaceChildren();content.replaceChildren();
  for(const [id,text] of tabs){const b=B(T(text),()=>{tab=id;render()});b.dataset.rewardTab634=id;b.setAttribute('aria-pressed',String(tab===id));taps.append(b)}
  for(const [id,text] of states){const b=B(T(text),()=>{filter=id;render()});b.dataset.rewardFilter634=id;b.setAttribute('aria-pressed',String(filter===id));filters.append(b)}
  let shown=0;
  if(tab==='levels'){
   for(const m of catalog.milestones.filter(x=>match(x.unlocked))){
    const section=E('section','rewardMilestone634');section.dataset.level634=String(m.level);section.dataset.next634=String(m===next);section.dataset.earned634=String(m.unlocked);
    const head=E('div','rewardMilestoneHead634');head.append(E('strong','','LVL '+m.level),E('small','',m.unlocked?T('✓ Zdobyto|✓ Earned|✓ Здобуто'):Math.max(0,B01.levelThreshold618(m.level)-p.xp).toLocaleString(appLang312)+' XP '+T('do celu|to go|до цілі')));section.append(head);
    const grid=E('div','rewardGrid634');for(const row of m.items)grid.append(tile(row));section.append(grid);content.append(section);shown++
   }
  }else if(tab==='special'){
   const groups=new Map();for(const row of catalog.special.filter(x=>match(x.unlocked))){
    const key=row.item[3]||'daily';if(!groups.has(key))groups.set(key,[]);groups.get(key).push(row)
   }
   const names={daily:'Codzienna seria|Daily streak|Щоденна серія',badge:'Osiągnięcia|Achievements|Досягнення',weekly623:'Wyzwania tygodniowe|Weekly challenges|Тижневі виклики',monthly623:'Wyzwania miesięczne|Monthly challenges|Місячні виклики',season625:'Sezony|Seasons|Сезони'};
   for(const [key,items] of groups){const block=E('section','rewardMilestone634');block.append(E('h3','',T(names[key])));const grid=E('div','rewardGrid634');for(const row of items){const b=tile(row);b.append(E('small','rewardRequirement634',unlockDetail674(row.item,p,d)));grid.append(b)}block.append(grid);content.append(block);shown++}
  }else{
   if(!themeRows)themeRows=B01.rewardPath634();const grid=E('div','rewardGrid634 rewardThemeGrid634');
   for(const row of themeRows.filter(x=>match(x.unlocked))){const b=E('article','rewardCos634');b.dataset.unlocked=String(row.unlocked);const art=E('div','passportRewardArt622');art.innerHTML=scene(row.id-26,'thumb');const bar=E('progress');bar.max=100;bar.value=row.percent;bar.setAttribute('aria-label',row.name);b.append(art,E('b','',row.name),E('small','',row.label));if(row.percent!==null)b.append(bar);b.append(E('small','',row.unlocked?T('✓ Zdobyto|✓ Earned|✓ Здобуто'):row.percent===null?T('Postęp ukryty|Progress hidden|Прогрес приховано'):row.percent+'%'));grid.append(b);shown++}content.append(grid)
  }
  if(!shown)content.append(E('p','studioEmpty627',T('Brak nagród w tym filtrze.|No rewards in this filter.|Немає нагород за цим фільтром.')))
 }
 render();
 dlg.append(B(T('Otwórz kolekcję Passport|Open Passport collection|Відкрити колекцію Passport'),()=>{if(!document.getElementById('collection621')?.open)collectionPassport621()}),B(T('Wróć do Passport|Back to Passport|Назад до Passport'),()=>dlg.close()))
}
function challengesPassport623(){
 if(busy||exiting||document.body.classList.contains('guarded'))return;
 const s=B01.passport().challenges;if(!s)return;
 const dlg=sheet(T('Fajranto Challenges|Fajranto Challenges|Fajranto Challenges'),'challenges623');
 const f=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short',year:'numeric'});
 const hero=E('div','challengeOverview623');
 hero.append(E('span','','✦'),E('h2','',s.xp.toLocaleString(appLang312)+' XP'),E('p','',T('Łącznie z wyzwań|Total challenge XP|Усього XP за виклики')),E('b','',s.done.length+' · '+T('ukończone wyzwania|completed challenges|завершені виклики')));dlg.append(hero);
 const weekEnd=move(s.week,6),m=new Date(s.month+'T00:00:00Z');m.setUTCMonth(m.getUTCMonth()+1);m.setUTCDate(0);const monthEnd=m.toISOString().slice(0,10);
 for(const [kind,title,period,end] of [['week','Tydzień|Week|Тиждень',s.week,weekEnd],['month','Miesiąc|Month|Місяць',s.month,monthEnd]]){
  const block=E('section','challengeSection623'),items=s.current.filter(c=>c.kind===kind);
  block.append(E('h3','',T(title)+' · '+items.filter(c=>c.done).length+'/'+items.length),E('p','challengeDates623',f(period<'2026-12-22'?'2026-12-22':period)+' – '+f(end)));
  if(kind==='month'&&period==='2026-12-01')block.append(E('p','',T('Skrócone cele na pierwszy miesiąc.|Shortened launch-month goals.|Скорочені цілі першого місяця.')));
  for(const c of items){
   const tile=E('div','challengeTile623');tile.dataset.done=String(c.done);
   const top=E('div','challengeTop623');top.append(E('span','challengeIcon623',c.done?'✓':kind==='week'?'⚡':'✦'),E('b','',c.name),E('strong','challengeReward623','+'+c.xp+' XP'));tile.append(top);
   tile.append(E('p','',c.k==='visits'?T('Otwórz aplikację w różne dni|Open the app on different days|Відкривай застосунок у різні дні'):T('Dodaj wpisy w różne dni|Log entries on different days|Додавай записи у різні дні')));
   const bar=E('progress');bar.max=c.target;bar.value=c.value;bar.setAttribute('aria-label',c.name);
   tile.append(bar,E('small','',c.value+' / '+c.target+' · '+(c.done?T('XP przyznane|XP awarded|XP нараховано'):T('W trakcie|In progress|У процесі'))));block.append(tile)
  }
  dlg.append(block)
 }
 const prizes=E('div','challengePrizeGrid623');
 for(const [label,value,target,kind,style] of [['Zdobywca wyzwań|Challenge champion|Переможець викликів',s.weekly,3,'weekly623','title'],['Champion Circuit',s.weekly,9,'weekly623','frame'],['Victory Spectrum',s.monthly,3,'monthly623','skin']]){
  const tile=E('div','challengePrize623'),sample=E('span','cosSample622');sample.dataset.kind=style;sample.dataset.value=style==='frame'?'champion':style==='skin'?'victory':'challenger';if(style==='title')sample.textContent='✦';else sample.append(jewelImage624(style==='frame'?'citrine':'opal'));
  tile.append(sample,E('b','',cosmeticName621(label)),E('small','',Math.min(value,target)+'/'+target+' · '+T(kind==='weekly623'?'Tygodniowe|Weekly|Тижневі':'Miesięczne|Monthly|Місячні')),E('small','',value>=target?T('Odblokowano na stałe|Permanently unlocked|Відкрито назавжди'):T('Zablokowane|Locked|Заблоковано')));prizes.append(tile)
 }
 dlg.append(E('h3','',T('Nagrody specjalne|Special rewards|Особливі нагороди')),prizes);
 const history=E('details','xp618');history.append(E('summary','',T('Ostatnie ukończone wyzwania|Recent completed challenges|Останні завершені виклики')));
 for(const c of s.done.slice(-15).reverse())line(history,c.name+' · '+f(c.day),'+'+c.xp+' XP');
 if(!s.done.length)history.append(E('p','',T('Jeszcze nie ukończono wyzwania.|No completed challenges yet.|Ще немає завершених викликів.')));
 dlg.append(history,E('p','',T('Wyzwania liczą aktywność od 22.12.2026. Tydzień: poniedziałek–niedziela. Okresy odnawiają się automatycznie, zdobyte XP pozostają. Dni wolne też liczą się do aktywności, nie trzeba pracować więcej.|Challenges track activity from 22 Dec 2026. Weeks run Monday–Sunday. Periods renew automatically, earned XP stays. Days off count for activity; no extra work needed.|Виклики враховують активність від 22.12.2026. Тиждень: понеділок–неділя. Періоди оновлюються автоматично, здобуті XP зберігаються. Вихідні теж враховуються, не потрібно працювати більше.')));
 dlg.append(B(T('Wróć do Passport|Back to Passport|Назад до Passport'),()=>dlg.close()))
}
function seasonsPassport625(){
 const {p}=currentPassport621(),s=p.seasons;if(!s)return;
 const dlg=sheet('Fajranto Seasons','seasons625'),f=d=>date(d).toLocaleDateString(appLang312,{day:'numeric',month:'short',year:'numeric'});
 const hero=E('div','seasonHero625'),a=s.active;hero.dataset.season=a?.id||'winter';
 if(a){
  hero.append(jewelImage624(jewel624('avatar',a.id+'625'),'seasonGem625'),E('h2','',a.name),E('p','',f(a.start)+' – '+f(a.end)),E('strong','','+'+a.xp+' XP'));
  const bar=E('progress');bar.max=a.target;bar.value=a.value;bar.setAttribute('aria-label',a.name);hero.append(bar,E('b','',a.value+'/'+a.target+' · '+T(a.value>=a.target?'Ukończono|Completed|Завершено':'Dni aktywności|Active days|Активні дні')));
 }else hero.append(E('h2','',T('Przerwa między sezonami|Between seasons|Перерва між сезонами')));
 if(s.next)hero.append(E('small','',T('Następny sezon: |Next season: |Наступний сезон: ')+s.next.name+' · '+f(s.next.start)));
 dlg.append(hero,E('h3','',T('Kolekcje sezonowe|Seasonal collections|Сезонні колекції')),E('p','',T('5 różnych dni aktywności w sezonie odblokowuje komplet na stałe i 250 XP. Każdego roku możesz ponownie zdobyć XP. Nie musisz pracować dodatkowych dni.|5 distinct active days in a season permanently unlock the set and grant 250 XP. Earn XP again each year. No extra work days required.|5 різних активних днів у сезоні назавжди відкривають набір і дають 250 XP. XP можна отримати щороку. Додаткові робочі дні не потрібні.')));
 const grid=E('div','seasonGrid625');for(const set of seasonSets625){
  const tile=E('div','seasonTile625'),unlocked=s.unlocked.includes(set[5]);tile.dataset.season=set[5];tile.dataset.unlocked=String(unlocked);
  tile.append(jewelImage624(jewel624('avatar',set[1]),'seasonGem625'),E('b','',set[0]),E('small','',T(set[6])),E('small','',unlocked?T('✓ Odblokowano na stałe|✓ Permanently unlocked|✓ Відкрито назавжди'):T('🔒 Do zdobycia|🔒 To earn|🔒 До здобуття')));grid.append(tile)
 }
 dlg.append(grid,E('p','',T('XP z sezonów: |Season XP: |XP за сезони: ')+s.xp));
 const history=E('details','xp618');history.append(E('summary','',T('Ukończone sezony|Completed seasons|Завершені сезони')));
 for(const c of s.done.slice(-12).reverse())line(history,c.name+' · '+f(c.day),'+'+c.xp+' XP');
 dlg.append(history,B(T('Wróć do Passport|Back to Passport|Назад до Passport'),()=>dlg.close()));window.Energy41?.queue()
}
function passportChild625(parent,id,open){
 if(busy||exiting||!parent.open||document.getElementById(id)?.open)return;
 open();const child=document.getElementById(id);if(!child?.open)return;
 child.dataset.passport625='true';
 const b=child.firstElementChild?.lastElementChild,old=b?.textContent,label=b?.getAttribute('aria-label');
 if(b?.tagName==='BUTTON'){b.textContent='‹';b.setAttribute('aria-label',T('Wróć do Passport|Back to Passport|Назад до Passport'))}
 child.addEventListener('close',()=>{
  delete child.dataset.passport625;
  if(b?.tagName==='BUTTON'){b.textContent=old;if(label===null)b.removeAttribute('aria-label');else b.setAttribute('aria-label',label)}
  if(parent.open&&!exiting&&!document.body.classList.contains('guarded')&&!document.querySelector('dialog[open]:not(#passport60)')){
   const y=parent.scrollTop;parent.querySelector('#passportLogo621')?.remove();parent.replaceChildren(parent.firstElementChild);drawPassport625(parent);parent.scrollTop=y;
  }
  window.Energy41?.queue()
 },{once:true});window.Energy41?.queue()
}
// History is opened on demand; no locally stored XP counters or background work.
const xpSources664=[
 ['visits','☀','Aktywność|Activity|Активність'],['entries','▤','Wpisy pracy|Work entries|Записи роботи'],
 ['tips','✦','Napiwki|Tips|Чайові'],['streak','⚡','Serie|Streaks|Серії'],
 ['badges','♜','Osiągnięcia|Achievements|Досягнення'],['challenges','◆','Wyzwania|Challenges|Виклики'],
 ['seasons','❋','Sezony|Seasons|Сезони']
];
function xpPeriod664(history,range){
 const first=range?move(history.today,1-range):'';
 const days=range?history.days.filter(d=>d.day>=first&&d.day<=history.today):history.days;
 const totals=Object.fromEntries(xpSources664.map(([k])=>[k,0]));let total=0;
 for(const d of days)for(const item of d.items){totals[item.kind]+=item.xp;total+=item.xp}
 return {days,totals,total}
}
function xpHistory664(){
 const p=B01.passport(),history=B01.history664();
 const dlg=sheet(T('Historia XP|XP history|Історія XP'),'xpHistory664'),fmt=n=>n.toLocaleString(appLang312);
 const hero=E('div','xpHero664'),progress=E('progress');
 hero.append(E('small','',T('Łącznie zdobyte XP|Total XP earned|Усього здобуто XP')),E('strong','',fmt(p.xp)+' XP'),E('b','','LVL '+p.level+' / '+(p.maxLevel??200)));
 progress.max=Math.max(1,p.span);progress.value=p.span?Math.min(p.span,p.into):progress.max;progress.setAttribute('aria-label',T('Postęp poziomu|Level progress|Прогрес рівня'));
 hero.append(progress,E('small','',!p.span?T('Maksymalny poziom|Maximum level|Максимальний рівень'):fmt(Math.max(0,p.next-p.xp))+' XP · '+T('do kolejnego poziomu|to next level|до наступного рівня')));
 dlg.append(hero);
 const period=E('div','xpPeriod664'),summary=E('div','xpSummary664'),total=E('strong'),dayCount=E('small'),sources=E('div','xpSources664'),timeline=E('div','xpTimeline664');
 let range=30,source='all',data,filtered=[],cursor=0;
 const periodButtons=[],sourceButtons=[];
 summary.setAttribute('aria-live','polite');summary.append(E('small','',T('XP w wybranym okresie|XP in selected period|XP за обраний період')),total,dayCount);
 for(const [n,label] of [[7,'7 dni|7 days|7 днів'],[30,'30 dni|30 days|30 днів'],[0,'Całość|All time|Увесь час']]){
  const b=B(T(label),()=>{range=n;updatePeriod()});b.dataset.xpRange664=String(n);period.append(b);periodButtons.push([n,b])
 }
 const reset=B(T('Wszystkie źródła|All sources|Усі джерела'),()=>{source='all';updateTimeline()});reset.dataset.xpSource664='all';sources.append(reset);
 for(const [k,icon,label] of xpSources664){
  const button=B('',()=>{source=source===k?'all':k;updateTimeline()}),name=E('span','xpSourceName664'),value=E('b'),bar=E('progress');
  const symbol=E('span','xpSourceIcon664',icon);symbol.setAttribute('aria-hidden','true');name.append(symbol,E('span','',T(label)));bar.setAttribute('aria-hidden','true');
  button.dataset.xpSource664=k;button.append(name,value,bar);sources.append(button);sourceButtons.push({k,button,value,bar})
 }
 const sub=E('h3'),more=B(T('Pokaż starsze dni|Show older days|Показати старіші дні'),()=>appendPage());more.classList.add('xpMore664');
 dlg.append(period,summary,E('h3','',T('Źródła punktów|XP sources|Джерела XP')),sources,sub,timeline,more);
 const rules=E('details','xp618');rules.append(E('summary','',T('Jak zdobywam XP?|How do I earn XP?|Як отримати XP?')),E('p','',T('Pierwsze otwarcie dnia: 25 XP od 27.12.2026 (wcześniej 10 XP) · pierwszy nowy wpis pracy dnia: 15 XP · pierwszy nowy wpis z napiwkiem: 5 XP · każde 7 dni serii: 100 XP. Odznaki: 25–750 XP, klasyczne 100 XP. Wyzwania: 50–300 XP. Sezony: 250 XP. XP za aktywność liczymy od 0.6.18 Beta.|First daily visit: 25 XP from 27 Dec 2026 (previously 10 XP) · first new work entry of the day: 15 XP · first new entry with a tip: 5 XP · every 7 consecutive days: 100 XP. Badges: 25–750 XP, classic 100 XP. Challenges: 50–300 XP. Seasons: 250 XP. Activity XP starts with 0.6.18 Beta.|Перший вхід дня: 25 XP з 27.12.2026 (раніше 10 XP) · перший новий запис роботи дня: 15 XP · перший новий запис з чайовими: 5 XP · кожні 7 днів поспіль: 100 XP. Відзнаки: 25–750 XP, класичні 100 XP. Виклики: 50–300 XP. Сезони: 250 XP. XP за активність з 0.6.18 Beta.')));dlg.append(rules,B(T('Wróć do Passport|Back to Passport|Назад до Passport'),()=>dlg.close()));
 function appendPage(){
  for(const d of filtered.slice(cursor,cursor+15)){
   const tile=E('article','xpDay664'),head=E('div','xpDayHead664'),items=source==='all'?d.items:d.items.filter(x=>x.kind===source),sum=items.reduce((a,x)=>a+x.xp,0);
   head.append(E('b','',date(d.day).toLocaleDateString(appLang312,{day:'numeric',month:'long',year:'numeric'})),E('strong','','+'+fmt(sum)+' XP'));tile.append(head);
   for(const item of items)line(tile,item.label,'+'+fmt(item.xp)+' XP');timeline.append(tile)
  }
  cursor=Math.min(cursor+15,filtered.length);more.hidden=cursor>=filtered.length
 }
 function updateTimeline(){
  reset.setAttribute('aria-pressed',String(source==='all'));
  for(const {k,button} of sourceButtons)button.setAttribute('aria-pressed',String(k===source));
  filtered=source==='all'?data.days:data.days.filter(d=>d.items.some(x=>x.kind===source));
  sub.textContent=T('Historia zdarzeń|Event history|Історія подій')+(source==='all'?'':' · '+T(xpSources664.find(x=>x[0]===source)[2]));
  cursor=0;timeline.replaceChildren();
  if(!filtered.length)timeline.append(E('p','xpEmpty664',T('Brak zdobytych XP dla tego filtra.|No XP earned for this filter.|Немає здобутих XP за цим фільтром.')));
  appendPage()
 }
 function updatePeriod(){
  data=xpPeriod664(history,range);
  for(const [n,b] of periodButtons)b.setAttribute('aria-pressed',String(n===range));
  total.textContent=fmt(data.total)+' XP';dayCount.textContent=fmt(data.days.length)+' · '+T('dni z XP|days with XP|днів з XP');
  for(const {k,value,bar} of sourceButtons){value.textContent=fmt(data.totals[k])+' XP';bar.max=Math.max(1,data.total);bar.value=data.totals[k]}
  updateTimeline()
 }
 updatePeriod()
}
function workSummary621(profiles){
 let first='',minutes=0,longest=0,shifts=0;const daySet=new Set();
 for(const rows of profiles)for(const r of rows){const n=length233(r);shifts++;minutes+=n;longest=Math.max(longest,n);if(!first||r.day<first)first=r.day;daySet.add(r.day);if(r.b<r.a&&r.b>0)daySet.add(move(r.day,1))}
 return {first,minutes,longest,shifts,days:daySet.size}
}
function passport(){
 if(document.getElementById('passport60')?.open||document.body.classList.contains('guarded')||busy||exiting)return;
 const d=sheet('Fajranto Passport','passport60');drawPassport625(d)
}
function drawPassport625(d){
 const {p,d:daily,v}=currentPassport621(),z=B01.progress40(),rows=state.rows;
 let profileCard=card621(v,p,daily,{animate:true});d.append(profileCard);
 if(fullPremium6112(v,p,daily)){const replay=B(T('Animacja pełnego kompletu|Full set animation|Анімація повного набору'),()=>{const next=card621(v,p,daily,{animate:true});profileCard.replaceWith(next);profileCard=next;window.Energy41?.queue()});replay.classList.add('premiumReplay6112');d.append(replay)}
 const logoTap=B('',()=>B01.logoTap621(),'passportLogo621'),logo=E('img');logo.src='fajranto-180.png';logo.alt='';logoTap.append(logo);logoTap.setAttribute('aria-label','Fajranto');d.querySelector('.head60')?.prepend(logoTap);
 const notices=B01.rewards280(d,passportChild625);
 const tools=E('div','passportActions621');
 const actionTile=(icon,title,sub,fn)=>{const b=B('',fn);b.append(E('span','passportActionIcon622',icon),E('b','',T(title)),E('small','',sub));return b};
 const upcoming=rewardCatalog634(p,daily).next;
 tools.append(actionTile('◆','Centrum nagród|Reward Center|Центр нагород',upcoming?T('Następny próg · LVL |Next reward · LVL |Наступна нагорода · LVL ')+upcoming.level:T('Wszystkie poziomy zdobyte|All level rewards earned|Усі рівні здобуто'),()=>passportChild625(d,'rewardCenter634',rewardsPassport634)),actionTile('✧','Kolekcja i wygląd|Collection & appearance|Колекція й вигляд',collectionCount621(p,daily)+' / '+collectionTotal623(),()=>passportChild625(d,'collection621',collectionPassport621)),
 actionTile('☀','Codzienne nagrody|Daily rewards|Щоденні нагороди',(notices.dailyXP?'+'+notices.dailyXP+' XP · ':'')+String(daily.current)+' · '+T('Seria dni|Day streak|Серія днів'),()=>passportChild625(d,'daily619',()=>B01.showDaily619(true,true))),
 actionTile('♜','Osiągnięcia|Achievements|Досягнення',(notices.unread&&!notices.badges?T('Nowe|New|Нові')+' · ':'')+p.count+' / '+p.total,()=>passportChild625(d,'album01',()=>B01.openAlbum())),
 actionTile('⚡','Wyzwania|Challenges|Виклики',(p.challenges?.current.filter(c=>c.done).length||0)+' / 6',()=>passportChild625(d,'challenges623',challengesPassport623)),
 actionTile('✦','Sezony|Seasons|Сезони',(p.seasons?.unlocked.length||0)+' / 4',()=>passportChild625(d,'seasons625',seasonsPassport625)));d.append(tools);
 const xpLink=actionTile('✦','Historia XP|XP history|Історія XP',p.xp.toLocaleString(appLang312)+' XP · '+T('Zobacz, za co zdobywasz punkty|See where your points come from|Переглянь, за що отримуєш бали'),()=>passportChild625(d,'xpHistory664',xpHistory664));xpLink.classList.add('xpEntry664');d.append(xpLink);
 const fmt=v=>v?date(v).toLocaleDateString(appLang312):'—';
 const groups=[rows,...(state.look.work30?.others||[]).map(o=>o.rows)];
 const current=workSummary621([rows]),overall=groups.length>1?workSummary621(groups):current;
 d.append(E('h3','',T('Twoja aktywność|Your activity|Твоя активність')));
 const metrics=E('div','passportMetrics622');d.append(metrics);
 line(metrics,T('Pierwszy dzień w ewidencji|Earliest recorded workday|Перший день в обліку'),fmt(overall.first));
 line(metrics,T('System osiągnięć od|Achievements tracked since|Досягнення з'),fmt(state.look.beta01?.start));
 line(metrics,T('Dni aktywności (XP)|Active days (XP)|Дні активності (XP)'),p.visits);
 line(metrics,T('Seria aktywności|Activity streak|Серія активності'),daily.current);
 line(metrics,T('Najdłuższa seria|Longest streak|Найдовша серія'),daily.best);
 line(metrics,T('Odznaki|Badges|Нагороди'),p.count+' / '+p.total);line(metrics,T('Odblokowane motywy|Unlocked themes|Відкриті теми'),z.n+' / '+p.all);
 if(z.last)line(metrics,T('Ostatnia odznaka|Latest badge|Остання нагорода'),z.last+(z.date?' · '+fmt(z.date):''));
 if(z.next)line(metrics,z.next,z.pct+'%');if(z.gift)line(metrics,T('Następny motyw|Next theme|Наступна тема'),z.gift+' · '+z.percent+'%');
 const rewards=E('div','passportRewardGrid622'),list=B01.rewards621().filter(r=>r.id!==undefined);
 if(list.length){
  const group=E('details','passportRewardSection622');group.append(E('summary','',T('Motywy za nagrody|Reward themes|Теми за нагороди')+' · '+list.filter(r=>r.unlocked).length+'/'+list.length),rewards);
  group.ontoggle=()=>{if(!group.open||group.dataset.loaded)return;group.dataset.loaded='1';for(const r of list){const tile=E('div','passportRewardTile622'),art=E('div','passportRewardArt622');art.innerHTML=scene(r.id-26,'thumb');tile.append(art,E('b','',r.name),E('small','',r.unlocked?T('Odblokowany|Unlocked|Відкрито'):T('🔒 Zablokowany|🔒 Locked|🔒 Заблоковано')));rewards.append(tile)}};
  d.append(group)
 }
 d.append(E('h3','',T('Historia pracy|Work history|Історія роботи')));
 const scope=E('select'),panel=E('div','passportWork621');
 scope.add(new Option(T('Aktywne miejsce pracy|Current job|Поточна робота'),0));scope.add(new Option(T('Wszystkie miejsca pracy|All jobs|Усі місця роботи'),1));scope.value='0';scope.setAttribute('aria-label',T('Zakres statystyk|Statistics scope|Обсяг статистики'));d.append(scope,panel);
 function drawWork(){panel.replaceChildren();const a=scope.value==='1'?overall:current;
  line(panel,T('Miejsce pracy|Job|Місце роботи'),scope.value==='1'?T('Wszystkie|All jobs|Усі'):Work30.work().name);
  line(panel,T('Pierwszy wpis|First entry|Перший запис'),fmt(a.first));line(panel,T('Zmiany|Shifts|Зміни'),a.shifts);line(panel,T('Dni z wpisami|Recorded days|Дні із записами'),a.days);line(panel,T('Czas pracy · suma zmian|Hours worked · sum of shifts|Час роботи · сума змін'),duration(a.minutes));line(panel,T('Najdłuższa zmiana|Longest shift|Найдовша зміна'),duration(a.longest));
 }
 scope.onchange=drawWork;drawWork();

}
const bar=document.querySelector('.tabs26'),main=document.querySelector('main'),navTitle=T('Dostosuj nawigację|Customize navigation|Налаштувати навігацію');
const original=['calendar','stats','goals','math'],icons={
 scan:'M4 6h4l2-3h4l2 3h4v15H4z M12 9a4 4 0 1 0 0 8 4 4 0 0 0 0-8',report:'M5 3h14v18H5z M8 8h8 M8 12h8 M8 16h6',
 passport:'M4 3h16v18H4z M8 16h8 M12 6a4 4 0 1 1 0 8a4 4 0 1 1 0-8 M8 10h8',
 arcade:'M8 6h8q4 0 5 7l1 5q-1 4-6-2H8q-5 6-6 2l1-5q1-7 5-7 M6 11h4m-2-2v4m7-2h.5m2-2h.5',
 trophy:'M7 3h10v6a5 5 0 0 1-10 0z M7 5H3q0 7 5 7m9-7h4q0 7-5 7m-4 2v6m-5 0h10',
 diag:'M2 12h5l3-8 4 16 3-8h5',style:'M12 3a9 9 0 1 0 0 18q3 0 2-3t3-3q6 0 3-7Q18 3 12 3M7 10h.2M11 7h.2M16 9h.2',
 prefs:'M3 7h5m5 0h8M3 17h10m5 0h3M8 5h5v4H8zM13 15h5v4h-5z',
 work:'M3 7h18v13H3zM8 7V4h8v3M3 12h18m-9-1v3',
 bell:'M4 17q2-2 2-8a6 6 0 1 1 12 0q0 6 2 8zM10 20h4',
 food:'M3 6q9-7 18 0L12 22zM5 9q7-5 14 0M11 11h.3M14 13h.3',
 driver:'M2 5h12v12H7M2 5v12h1m11-9h4l4 5v4h-2m-6 0h2M3 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0M16 18a2 2 0 1 0 4 0a2 2 0 1 0-4 0'
};
const names={scan:'Smart Scan',report:T('Rozliczenie|Pay statement|Розрахунок'),passport:'Passport',arcade:'Fajranto Games',trophy:T('Odznaki|Badges|Нагороди'),diag:T('Diagnostyka|Diagnostics|Перевірка'),style:T('Wygląd|Style|Вигляд'),prefs:T('Ustawienia|Settings|Опції'),work:T('Praca|Work|Робота'),bell:T('Alarmy|Alerts|Сповіщення'),food:T('Dowozy|Food|Доставка'),driver:T('Kierowca|Driver|Водій')};
for(const k of original)names[k]=$(k+'Btn').textContent.trim();
const all=[...original,...Object.keys(icons)];
const veil=E('div','veil60'),tray=E('div','tray60'),menu=E('div','menu60'),addLogo626=$('add');
tray.append(menu);bar.before(veil);bar.append(tray);
let dock256,opened=false,drawerStage626=0;
menu.id='menu626';addLogo626.setAttribute('aria-controls','menu626');addLogo626.setAttribute('aria-keyshortcuts','ArrowUp ArrowDown');
const drawerHelp628=T('Kliknij logo, aby dodać wpis, lub napis Menu, aby otworzyć menu. Przeciągnij całe logo w górę lub w dół, aby sterować menu. Klawiatura: strzałki góra i dół.|Click the logo to add an entry, or Menu to open the drawer. Drag the entire logo up or down to control the menu. Keyboard: up and down arrows.|Натисніть логотип, щоб додати запис, або Меню, щоб відкрити панель. Потягніть увесь логотип угору або вниз для керування меню. Клавіатура: стрілки вгору й униз.');
addLogo626.title=drawerHelp628;addLogo626.setAttribute('aria-description',drawerHelp628);
const menuHint629=E('span','drawerHint629');menuHint629.setAttribute('aria-hidden','true');addLogo626.append(menuHint629);
menuHint629.setAttribute('data-instruction631',T('Przesuń lub kliknij|Swipe or tap|Потягни або натисни'));
const header621=document.querySelector('main>header'),headerLogo621=header621.querySelector('img'),headerName621=header621.querySelector(':scope > b'),profileButton621=B('',()=>{expand(false);passport()},'profileButton621');
profileButton621.setAttribute('aria-label',T('Fajranto – otwórz profil|Fajranto – open profile|Fajranto – відкрити профіль'));
header621.insertBefore(profileButton621,headerLogo621);const headerText621=E('span','passportHeaderText621');headerText621.append(headerName621,E('small','',T('Mój profil ›|My profile ›|Мій профіль ›')));profileButton621.append(headerLogo621,headerText621);
// The same branded add button both adds on tap and opens the drawer on a drag.
function drawerStops626(content,available){
 const full=Math.max(0,Math.min(content,available)),peek=Math.min(full,Math.max(240,Math.round(available*.68)));
 return [0,peek,full]
}
function drawerSnap626(stops,stage,dy,elapsed){
 if(Math.abs(dy)<20)return stage;
 const direction=dy<0?1:-1,projected=stops[stage]-dy;
 let target=stage;
 // A decisive flick advances one snap; longer drags can pass through both.
 if(Math.abs(dy)>=36&&Math.abs(dy)/Math.max(1,elapsed)>.35)target=Math.max(0,Math.min(2,stage+direction));
 for(let i=0;i<3;i++)if(Math.abs(stops[i]-projected)<Math.abs(stops[target]-projected))target=i;
 if(target===stage&&Math.abs(dy)>=40)target=Math.max(0,Math.min(2,stage+direction));
 if(stops[1]===stops[2]){if(stage>0&&dy>0&&Math.abs(dy)>=40)target=0;else if(target>0)target=2}
 return target
}
// Reserve the space below the raised logo for its caption. The tray itself has zero height when closed.
function drawerGeometry628(content,barTop,logoTop,logoHeight,safeTop=0){
 const cap=Math.max(42,Math.ceil(logoTop+logoHeight+12));
 const available=Math.max(0,Math.floor(barTop-Math.max(0,-logoTop)-16-safeTop));
 return {cap,stops:drawerStops626(content+cap,available)}
}
function getDrawerStops626(){
 const safeTop=parseFloat(getComputedStyle(bar).getPropertyValue('--drawerSafe628'))||0;
 const {cap,stops}=drawerGeometry628($('stackArc')?.offsetHeight??menu.scrollHeight,bar.getBoundingClientRect().top,addLogo626.offsetTop,addLogo626.offsetHeight,safeTop);
 // Always show all tiles at the first stop. The second stop is for longer shortcut lists.
 if($('quickLinksArc')?.hidden)stops[1]=stops[2];
 bar.style.setProperty('--drawerCap628',cap+'px');return stops
}
function renderDrawer626(height){
 bar.style.setProperty('--drawerLift628',Math.max(0,height)+'px')
}
function expand(v){
 if(dock256?.active()&&v)return dock256.show();
 if(!v)dock256?.hide();
 if(v)window.GamesGate222?.check?.();
 if(v)hideHint33();else shortcutsArc(false);
 opened=!!v;drawerStage626=v===2?2:v?1:0;
 menuHint629.textContent=opened?T('Zwiń ↓|Close ↓|Згорнути ↓'):T('Menu ↑|Menu ↑|Меню ↑');
 const stops=getDrawerStops626();if(opened&&stops[1]===stops[2])drawerStage626=2;
 veil.hidden=!v;menu.inert=!v;menu.setAttribute('aria-hidden',String(!v));addLogo626.setAttribute('aria-expanded',String(!!v));tray.classList.toggle('open60',!!v);tray.dataset.stage626=String(drawerStage626);
 if(!v)menu.scrollTop=0;renderDrawer626(stops[drawerStage626]);window.Energy41?.queue()
}
veil.onclick=()=>expand(false);expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)expand(false)});
addLogo626.addEventListener('keydown',e=>{
 if(dock256?.active()&&['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();dock256.show(e.key==='ArrowUp');return}
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const stops=getDrawerStops626();expand(e.key==='ArrowDown'&&drawerStage626===2&&stops[1]===stops[2]?0:Math.max(0,Math.min(2,drawerStage626+(e.key==='ArrowUp'?1:-1))))}
});
function arcadeCenter639(){
 if(!pilot222()||blockedArc())return;
 const url=new URL('racing/',location.href);
 url.searchParams.set('lang',appLang312);
 const q=get('frwQuality639','balanced');if(['eco','balanced','ultra'].includes(q))url.searchParams.set('quality',q);
 url.searchParams.set('sound',get('fdrSound641',true)!==false?'1':'0');
 if(games222().muted){url.pathname+='quiet222.html';url.searchParams.set('quiet','1')}
 if(window.GamesRace222?.open(url,()=>{if(!$('arcade60')?.open&&!blockedArc())expand(2)}))return;
 location.assign(url.href);
}
function glyphArc(path){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg'),p=document.createElementNS(ns,'path');
 svg.setAttribute('viewBox','0 0 24 24');svg.setAttribute('aria-hidden','true');p.setAttribute('d',path);svg.append(p);return svg
}
function pilot222(){return window.GamesGate222?.allowed?.()===true}
function gamesVisible222(){return window.GamesGate222?.lumora?.()===true}
function blockedArc(){return !gamesVisible222()||busy||exiting||document.body.classList.contains('guarded')}
// The game runs in its own document without navigating away from the work session.
// The only data crossing this boundary is Sunset's local save, scoped like the navigation prefs.
// The launcher stores compact metadata only. Never load a full game while drawing the calendar.
const gameKeys222=['sun','pets','race'],gameNames222={sun:'Lumora',pets:'Pets',race:'Drag Racing'};
const realms222=['sunset','aurora','ocean','sakura','inferno','royal','diamond'];
let guestGames222=null;
function games222(){
 const raw=(window.Temp8?.enabled?(guestGames222?.scope===accountSuffix()?guestGames222.value:null):get('games222',null))||{};
 const order=Array.isArray(raw.order)&&raw.order.length===3&&gameKeys222.every(id=>raw.order.includes(id))?[...raw.order]:[...gameKeys222];
 const last=gameKeys222.includes(raw.last)?raw.last:null;
 const stage=Number.isInteger(raw.stage)&&raw.stage>=1&&raw.stage<=70?raw.stage:0;
 return {order,last,stage,auto:raw.auto!==false,muted:raw.muted===true,seen:raw.seen===true,resume:raw.resume===true,completed:raw.completed===true}
}
function saveGames222(update){
 const value={...games222(),...update};
 if(window.Temp8?.enabled){guestGames222={scope:accountSuffix(),value};return true}
 return put('games222',value)
}
function orderGames222(p){
 return p.auto&&p.last?[p.last,...p.order.filter(x=>x!==p.last)]:[...p.order]
}
function sunsetBadge222(value){
 const trip=value?.trip,best=trip?.best;
 let wins=0;
 while(wins<70&&best?.[wins]?.stars>=1&&best[wins].stars<=3)wins++;
 const n=value?.stageNumber,active=Number.isInteger(n)&&n>=0&&n<=Math.min(69,wins);
 const board=active?trip?.slots?.[n]?.game?.state:value?.game?.state;
 const won=Array.isArray(board?.fnd)&&board.fnd.length===4&&board.fnd.every(f=>f.length===13);
 const resume=!!board&&!won&&(active||board.moves>0);
 const stage=active&&resume?n+1:Math.min(wins+1,70);
 return {stage,resume,completed:wins===70&&!(active&&resume)}
}
function refreshGames222(){
 for(const id of ['stackArc','arcade60']){
  const box=$(id)?.querySelector('.arcTiles');
  if(box)fillGames222(box,id==='stackArc')
 }
 if(opened)renderDrawer626(getDrawerStops626()[drawerStage626])
}
function played222(id,extra={}){
 saveGames222({last:id,...(id==='sun'?{seen:true}:{}),...extra});
 refreshGames222()
}
function adjustGames222(){
 if(blockedArc()||$('gamesLayout222'))return;
 const scope=accountSuffix(),dlg=sheet('Fajranto Games','gamesLayout222');
 const draft=games222();
 draft.order=orderGames222(draft);
 const old=currentNav(),wasVisible=old.pins.includes('arcade')||old.more.includes('arcade');
 const options=E('div','arcOptions222');
 function toggle(label,checked,id){
  const b=B(label,()=>{b.setAttribute('aria-pressed',String(b.getAttribute('aria-pressed')!=='true'))},id);
  b.classList.add('arcSwitch222');b.setAttribute('aria-pressed',String(checked));options.append(b);return b
 }
 const visible=toggle(T('Pokaż gry w nawigacji|Show games in navigation|Показувати ігри у навігації'),wasVisible,'showGames222');
 const mute=toggle(T('Wycisz wszystkie gry|Mute all games|Вимкнути звук усіх ігор'),draft.muted,'muteGames222');
 const automatic=toggle(T('Ostatnia gra na dużym kafelku|Feature last game|Остання гра на великій плитці'),draft.auto,'autoGames222');
 const list=E('div','arcSort222'),rows={},status=E('small','arcStatus222');
 const explain=E('p','arcExplain222',T('Przeciągnij grę lub użyj strzałek. Ręczna zmiana ustawia stałą kolejność.|Drag a game or use the arrows. Moving a game fixes the order.|Перетягни гру або скористайся стрілками. Порядок стане фіксованим.'));
 status.setAttribute('role','status');
 function layout(){
  draft.order.forEach((id,i)=>{
   const r=rows[id];r.row.style.order=i;r.up.disabled=i===0;r.down.disabled=i===2;
   r.handle.setAttribute('aria-label',gameNames222[id]+' · '+(i+1)+' / 3');
   r.handle.setAttribute('aria-posinset',String(i+1));
  })
 }
 function shift(id,to){
  const from=draft.order.indexOf(id);
  if(from===to||to<0||to>2)return;
  draft.order.splice(from,1);draft.order.splice(to,0,id);
  automatic.setAttribute('aria-pressed','false');
  layout();status.textContent=gameNames222[id]+' · '+(to+1)+' / 3'
 }
 let drag=null;
 function stop(cancel){
  if(!drag)return;
  const {id,before,auto}=drag;
  if(cancel){draft.order=before;automatic.setAttribute('aria-pressed',auto);layout();status.textContent=''}
  rows[id].row.classList.remove('moving222');drag=null
 }
 for(const id of draft.order){
  const row=E('div','arcRow222'),handle=B(gameNames222[id],()=>{}),up=B('',()=>shift(id,draft.order.indexOf(id)-1)),down=B('',()=>shift(id,draft.order.indexOf(id)+1));
  rows[id]={row,handle,up,down};row.dataset.game=id;
  handle.prepend(glyphArc('M5 8h14M5 12h14M5 16h14'));
  up.append(glyphArc('m6 15 6-6 6 6'));down.append(glyphArc('m6 9 6 6 6-6'));
  up.setAttribute('aria-label',gameNames222[id]+T(' w górę| move up| вгору'));
  down.setAttribute('aria-label',gameNames222[id]+T(' w dół| move down| вниз'));
  handle.onkeydown=e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();shift(id,draft.order.indexOf(id)+(e.key==='ArrowUp'?-1:1))}};
  handle.onpointerdown=e=>{
   if(e.button||drag||e.isPrimary===false)return;
   const centers=draft.order.map(k=>{const r=rows[k].row.getBoundingClientRect();return r.top+r.height/2});
   drag={id,p:e.pointerId,centers,before:[...draft.order],auto:automatic.getAttribute('aria-pressed')};
   handle.setPointerCapture?.(e.pointerId);row.classList.add('moving222')
  };
  handle.onpointermove=e=>{
   if(drag?.p!==e.pointerId||drag?.id!==id)return;
   const c=drag.centers,y=e.clientY;
   shift(id,y<(c[0]+c[1])/2?0:y<(c[1]+c[2])/2?1:2)
  };
  handle.onpointerup=e=>{if(drag?.p===e.pointerId)stop(false)};
  handle.onpointercancel=handle.onlostpointercapture=e=>{if(drag?.p===e.pointerId)stop(true)};
  row.append(handle,up,down);list.append(row)
 }
 layout();
 const save=B(saveText,()=>{
  if(scope!==accountSuffix()||blockedArc())return;
  const on=b=>b.getAttribute('aria-pressed')==='true';
  const next=on(visible),layout=currentNav();
  if(next!==wasVisible){
   const pins=layout.pins.filter(x=>x!=='arcade'),more=layout.more.filter(x=>x!=='arcade');
   if(next)more.push('arcade');
   if(!put('nav',{...layout,pins,more})){status.textContent=bad;return}
  }
  if(!saveGames222({order:draft.order,auto:on(automatic),muted:on(mute)})){
   if(next!==wasVisible)put('nav',layout);
   status.textContent=bad;return
  }
  dlg.close();
  if(!next)$('arcade60')?.close();
  drawNav();refreshGames222();
  if(!$('arcade60')?.open){shortcutsArc(!next);expand(2);alignShortcutsArc(!next)}
 },'saveGames222');
 const foot=E('div','row head60 foot60');
 foot.append(status,save);
 const cloud=B('Fajranto Games Cloud',()=>window.GamesCloud222?.panel(sheet),'gamesCloudSettings222');
 cloud.prepend(glyphArc('M7 18h10a5 5 0 0 0 1-10 7 7 0 0 0-13 2 4 4 0 0 0 2 8'));
 dlg.append(cloud,options,explain,list,foot);
 dlg.addEventListener('close',()=>stop(true))
}
async function sunsetArc(drawer){
 if(blockedArc()||$('sunsetHostArc'))return;
 const scope=accountSuffix(),primary=key('sunset07'),backup=primary+'.bak';
 const same=()=>scope===accountSuffix()&&gamesVisible222()&&!exiting&&!document.body.classList.contains('guarded')&&!window.E2EE182?.locked;
 const parse=x=>{try{const v=JSON.parse(x);return v&&validateSunset222(v)?v:null}catch{return null}};
 try{
  let previous=localStorage.getItem(primary),initial=parse(previous),accepted=!!initial;
  if(!initial){
   const bak=localStorage.getItem(backup);initial=parse(bak);
   if((previous||bak)&&!initial)throw Error('Nie można odczytać zapisu. Sprawdź kopię w Games Cloud.')
  }
  await window.play14('sunset',initial,value=>{
   if(!same()||previous!==localStorage.getItem(primary))return false;
   const next=JSON.stringify(value);
   if(next!==previous){
    try{localStorage.setItem(primary,next)}catch(e){
     if(!accepted||e.name!=='QuotaExceededError')throw e;
     localStorage.removeItem(backup);localStorage.setItem(primary,next)
    }
    if(accepted&&previous)try{localStorage.setItem(backup,previous)}catch{}
    previous=next;accepted=true;
    const n=value.stageNumber,g=n>=0?value.trip?.slots?.[n]?.game:value.game;
    window.GamesCloud222?.changed('sunset',g?.state?.fnd?.length===4&&g.state.fnd.every(x=>x.length===13))
   }
   const badge=sunsetBadge222(value),old=games222();
   if(!old.seen||old.stage!==badge.stage||old.completed!==badge.completed||old.resume!==badge.resume)saveGames222({...badge,seen:true,last:'sun'});
   return true
  },()=>{if(same())saveGames222({last:'sun',seen:true,...(initial?sunsetBadge222(initial):{})})})
 }catch(e){if(same())alert(e.message)}
 finally{
  if(same()){
   refreshGames222();window.GamesCloud222?.exit('sunset');
   if(drawer&&!blockedArc())expand(2);
   $(drawer?'drawerSunsetArc':'hubSunsetArc')?.focus?.({preventScroll:true})
  }
 }
}
function gameTilesArc(drawer){
 const tiles=E('div','arcTiles');
 fillGames222(tiles,drawer);
 return tiles
}
function fillGames222(tiles,drawer){
 if(!gamesVisible222()){tiles.replaceChildren();return}
 const prefs=games222(),order=orderGames222(prefs);
 const arrow=()=>glyphArc('m9 5 7 7-7 7');
 const ids=drawer?['drawerSunsetArc','drawerPets127','drawerRace127']:['hubSunsetArc','hubPetsArc','hubRaceArc'];
 tiles.replaceChildren();
 for(const id of order){
  const idx=gameKeys222.indexOf(id),name=gameNames222[id];
  const b=B('',()=>{
   if((id!=='sun'&&!pilot222())||blockedArc())return;
   if(id!=='pets'&&window.GamesCloud222?.before(id==='sun'?'sunset':'race',launch,sheet))return;
   launch();
   function launch(){
   if((id!=='sun'&&!pilot222())||blockedArc())return;
   if(drawer)expand(false);
   if(id==='sun')return sunsetArc(drawer);
   if(id==='pets'){
    played222('pets');
    if(drawer)arcadeHub675();
    window.Pets675?.open(sheet);
   }else{
    played222('race');arcadeCenter639()
   }
   }
  },ids[idx]);
  b.classList.add('arcTile',['arcSun','arcPets','arcRace'][idx]);
  b.dataset.game=id;
  if(id===order[0])b.classList.add('arcLead222');
  if(id==='sun'){
   const fan=E('span','arcFan'),more=E('span','arcPreview',prefs.resume?T('Kontynuuj grę|Continue game|Продовжити гру'):T('Zagraj|Play|Грати'));
   fan.setAttribute('aria-hidden','true');fan.append(E('i'),E('i'),E('i'));more.append(arrow());
   const sub=T('Pasjans|Solitaire|Пасьянс');
   const stage=prefs.completed?T('Ukończono|Complete|Завершено'):T('Etap |Stage |Етап ')+(prefs.stage||1)+'/70';
   const label=E('span','arcType',prefs.seen?stage:sub);
   b.append(fan,label,E('strong','arcName',name),more);
   if(!prefs.seen)b.append(E('span','arcNew222',T('Nowość|New|Новинка')));
   if(prefs.seen){
    b.style.setProperty('--realm222','url("menu-arcade/realm-'+realms222[Math.floor(((prefs.stage||1)-1)/10)]+'.webp")');
    b.setAttribute('aria-label',sub+' Lumora Solitaire · '+stage+' · '+more.textContent)
   }
   b.setAttribute('aria-haspopup','dialog')
  }else{
   if(!pilot222()){
    b.disabled=true;b.classList.add('soon222');
    b.append(E('strong','arcName',name),E('small','',T('W przygotowaniu|Coming soon|У розробці')))
   }else b.append(E('strong','arcName',name),arrow());
   if(pilot222()&&id==='pets')b.disabled=typeof window.Pets675?.open!=='function'
  }
  tiles.append(b)
 }
}
function arcadeHub675(){
 if(blockedArc()||$('arcade60')?.open)return;
 const dlg=sheet('Fajranto Games','arcade60');
 dlg.append(gameTilesArc(false),B(T('Ustawienia gier|Game settings|Налаштування ігор'),adjustGames222,'hubPrefs222'))
}
function shortcutsArc(show){
 const panel=$('quickLinksArc'),toggle=$('navEdit60');
 if(!panel||!toggle)return;
 panel.hidden=!show;toggle.setAttribute('aria-expanded',String(show))
}
function toggleShortcutsArc(){
 const show=$('quickLinksArc').hidden;
 shortcutsArc(show);expand(2);alignShortcutsArc(show)
}
function alignShortcutsArc(show){
 // Scroll only within this drawer. On short screens keep the toggle accessible.
 const height=getDrawerStops626()[2]-menu.offsetTop;
 menu.scrollTop=show?Math.max(0,Math.min($('navEdit60').offsetTop-4,$('stackArc').offsetHeight-height)):0
}
window.addEventListener('pageshow',e=>{if(e.persisted)refreshGames222()});
window.addEventListener('storage',e=>{if(e.key===key('games222'))refreshGames222()});
function action(k){
 expand(false);
 if(original.includes(k))return switch3(k);
 if(k==='passport')return passport();
 if(k==='arcade')return arcadeHub675()
 if(k==='scan')return Work30.openScan();
 if(k==='report')return Work30.openReport127();
 if(k==='trophy')return B01.openAlbum();
 if(k==='diag')return diagnose();
 if(k==='food')return state.look.work30?.delivery50?.on?Delivery50.details():Desk40.edit('preset');
 if(k==='driver')return state.look.driver15?.on?Driver15.edit():Desk40.edit('preset');
 $({style:'studioBtn',prefs:'options',work:'paySettings30',bell:'bell'}[k]).click()
}
function navBtn(k){
 const b=B(names[k],()=>action(k));let svg;
 if(original.includes(k))svg=$(k+'Btn').querySelector('svg').cloneNode(true);
 else{svg=document.createElementNS('http://www.w3.org/2000/svg','svg');svg.setAttribute('viewBox','0 0 24 24');const p=document.createElementNS(svg.namespaceURI,'path');p.setAttribute('d',icons[k]);svg.append(p)}
 b.prepend(svg);b.dataset.link=k;return b
}
function currentNav(){
 const x=get('nav',null);
 return drawerNav637(x||defaultNav613())
}
function defaultNav613(a){
 return {pins:original.filter(k=>k==='calendar'||(a?a.u.on.includes(k):active3(k))),more:['scan','work','report','prefs','arcade']}
}
// Ignore the retired drawer link even in older saved layouts, without rewriting stored data.
function drawerNav637(nav){
 const show=k=>k!=='arcade'||gamesVisible222();
 return {...nav,pins:nav.pins.filter(show),more:nav.more.filter(k=>k!=='passport'&&show(k))}
}
function drawerLinks636(pins,more,page){
 const links=more.filter(k=>k!=='passport'&&k!=='arcade');
 if(!pins.includes('calendar')&&!more.includes('calendar')&&page!=='calendar')links.unshift('calendar');
 return links
}
let nav69='';
function drawNav(){
 dock256?.sync();
 const {pins,more}=currentNav(),signature=JSON.stringify([pins,more,page3,Work30.plannerEnabled(),gamesVisible222(),pilot222()]);
 if(nav69===signature){for(const k of original)$(k+'Btn').hidden=!pins.includes(k);if(opened&&!swipe)renderDrawer626(getDrawerStops626()[drawerStage626]);return}nav69=signature;
 bar.querySelectorAll(':scope > [data-link]').forEach(x=>x.remove());menu.replaceChildren();
 for(const k of original)$(k+'Btn').hidden=!pins.includes(k);
 pins.forEach((k,i)=>{const b=original.includes(k)?$(k+'Btn'):navBtn(k);b.style.order=i<Math.ceil(pins.length/2)?i:i+4;b.style.gridColumn=String(i<Math.ceil(pins.length/2)?i+3-Math.ceil(pins.length/2):i+4-Math.ceil(pins.length/2));if(k==='arcade'){b.lastChild.textContent=T('Gry|Games|Ігри');b.setAttribute('aria-label',names.arcade)}if(!b.parentNode)bar.append(b)});
 $('add').style.order=4;
 const shortcuts=drawerLinks636(pins,more,page3),stack=E('div');stack.id='stackArc';menu.append(stack);
 if(more.includes('arcade')){
  const heading=E('h4','arcTitle','Fajranto Games');heading.prepend(glyphArc(icons.arcade));
  if(window.GamesCloud222)heading.append(window.GamesCloud222.badge(sheet));
  stack.append(heading,gameTilesArc(true))
 }else if(!gamesVisible222()){
  const info=E('section','gamesSoon222'),copy=E('div'),icon=glyphArc(icons.arcade);
  info.id='gamesSoon222';icon.setAttribute('aria-hidden','true');
  copy.append(E('strong','',T('Fajranto Games|Fajranto Games|Fajranto Games')),
   E('span','',T('Połącz się z internetem i zaloguj na zaufanym urządzeniu, aby zagrać w Lumorę.|Connect and sign in on a trusted device to play Lumora.|Підключіться до мережі й увійдіть на довіреному пристрої для гри в Lumora.')));
  info.append(icon,copy);stack.append(info)
 }
 const toggle=B(navTitle,toggleShortcutsArc,'navEdit60'),panel=E('div');
 panel.id='quickLinksArc';panel.hidden=true;
 toggle.setAttribute('aria-controls',panel.id);toggle.setAttribute('aria-expanded','false');
 toggle.prepend(glyphArc(icons.prefs));toggle.append(glyphArc('m5 9 7 7 7-7'));
 if(shortcuts.length){
  const grid=E('div','gridNav60 arcQuickGrid');shortcuts.forEach(k=>grid.append(navBtn(k)));panel.append(grid)
 }
 const edit=B(T('Edytuj układ|Edit layout|Змінити розташування'),()=>{expand(false);customNav()},'changeLayoutArc');
 edit.prepend(glyphArc('m4 16 12-12 4 4-12 12-5 1z M14 6l4 4'));
 const settings=B(T('Ustawienia gier|Game settings|Налаштування ігор'),adjustGames222,'gamesPrefs222');
 settings.prepend(glyphArc(icons.arcade));
 const actions=E('div','arcEdit222');actions.append(edit);if(gamesVisible222())actions.append(settings);else actions.style.gridTemplateColumns="1fr";panel.append(actions);stack.append(toggle,panel);if(!dock256?.active())expand(false)
}
window.addEventListener('games-gate222',()=>{
 if(!gamesVisible222()){
  for(const id of ['sunsetHostArc','raceHost222','pets675','arcade60','gamesLayout222','gamesCloud222','cloudOpening222']){const d=$(id);if(d?.open)d.close()}
 }
 const stage=drawerStage626;
 if(!exiting&&$('add')){drawNav();if(stage)expand(stage)}
});
let swipe,swallow=0;
function startDrawer626(e){
 if(dock256?.active())return;
 if(e.button||e.isPrimary===false||swipe)return;
 swallow=0;if(!addLogo626.contains(e.target))return;
 swipe={pointerType:e.pointerType,x:e.clientX,y:e.clientY,id:e.pointerId,stage:drawerStage626,at:performance.now(),stops:getDrawerStops626(),startHeight:tray.getBoundingClientRect().height,source:addLogo626,moved:false}
}
function moveDrawer626(e){
 if(!swipe||swipe.id!==e.pointerId)return;const dy=e.clientY-swipe.y,dx=e.clientX-swipe.x;
 if(!swipe.moved){
  if(Math.abs(dx)>10&&Math.abs(dx)>Math.abs(dy)){swallow=Date.now()+320;swipe=null;return}
  if(Math.abs(dy)<8)return;
  swipe.moved=true;tray.classList.add('drag626');bar.classList.add('drawerDrag628');try{swipe.source.setPointerCapture(e.pointerId)}catch{}
 }
 if(e.cancelable)e.preventDefault();
 const h=Math.max(0,Math.min(swipe.stops[2],swipe.startHeight-dy));
 renderDrawer626(h);veil.hidden=h<=8;
}
function finishDrawer626(e,cancelled=false){
 if(!swipe||e&&swipe.id!==e.pointerId)return;
 const g=swipe;swipe=null;
 if(!g.moved)return;
 swallow=Date.now()+320;tray.classList.remove('drag626');bar.classList.remove('drawerDrag628');
 try{if(g.source.hasPointerCapture(g.id))g.source.releasePointerCapture(g.id)}catch{}
 const stage=cancelled?g.stage:drawerSnap626(g.stops,g.stage,e.clientY-g.y,performance.now()-g.at);
 if(!cancelled&&stage!==g.stage&&g.pointerType==='touch'&&!safe&&!reduced.matches)try{navigator.vibrate?.(8)}catch{}
 expand(stage)
}
bar.addEventListener('click',e=>{
 if(dock256?.active()&&addLogo626.contains(e.target)){e.stopImmediatePropagation();e.preventDefault();dock256.toggle(e);return}
 if(Date.now()<swallow){e.stopImmediatePropagation();e.preventDefault();return}
 if(menuHint629.contains(e.target)){e.stopImmediatePropagation();e.preventDefault();expand(opened?0:1);return}
 if(!tray.contains(e.target))expand(false)
},true);
bar.addEventListener('pointerdown',startDrawer626);
window.addEventListener('pointermove',moveDrawer626,{passive:false});
window.addEventListener('pointerup',finishDrawer626);
window.addEventListener('pointercancel',e=>finishDrawer626(e,true));
bar.addEventListener('lostpointercapture',e=>finishDrawer626(e,true));
window.addEventListener('blur',()=>finishDrawer626(null,true));
window.addEventListener('resize',()=>{if(opened&&!swipe){renderDrawer626(getDrawerStops626()[drawerStage626]);alignShortcutsArc($('quickLinksArc')?.hidden===false)}});
const motion61=()=>!reduced.matches&&document.body.dataset.motion!=='0'&&!safe;
dock256=(()=>{
 const btn=addLogo626,host=E('div'),brand=E('span','brand256'),title=T('Fajrant!|Fajrant!|Fajrant!');
 host.id='fajrant256';host.hidden=true;bar.before(host);
 const shadow=host.attachShadow({mode:'open'}),q=s=>shadow.querySelector(s),a=k=>q('[data-a="'+k+'"]');
 const paths=['M5 5h14q2 0 2 2v12q0 2-2 2H5q-2 0-2-2V7q0-2 2-2ZM3 10h18M8 3v4m8-4v4M8 15h2m4 0h2','M5 20V10m7 10V4m7 16v-7','M16 4a9 9 0 1 0 4 4M15 8a5 5 0 1 0 1 2M12 12l9-9m-3 3V3m0 3h3','M6 2h12q2 0 2 2v16q0 2-2 2H6q-2 0-2-2V4q0-2 2-2M8 7h8M8 12h1m3 0h.1m3.9 0h.1M8 17h1m3 0h.1m3.9 0h.1','M12 3a9 9 0 1 0 9 9M12 7v5l3 2M19 2v6m-3-3h6','M3 7h18v14H3ZM7 4v5m10-5v5M7 14h4m2 3h4','M3 8V4h5m8 0h5v4m0 8v4h-5m-8 0H3v-4M2 12h20M8 8h8m-8 8h8','M2 12Q8-5 22 12Q16 10 12 12Q7 10 2 12ZM12 12v7q0 4-4 1M12 3v2','M3 6h16v4H3v10h17V9M20 13h-6v4h6M3 6l12-3v3','M5 3h14v18l-3-2-4 2-4-2-3 2ZM9 8h6m-6 4h6m-6 4h3','M6 6l12 12m0-12L6 18','M3 12l6 6L21 6']
const icon=i=>'<svg viewBox="0 0 24 24"><path d="'+paths[i]+'"/></svg>'
const logo='<svg viewBox="0 0 48 48" style="stroke-width:1.6"><path fill="#ffe17f" stroke="white" d="M7 30a17 17 0 1 1 34 0L25 39Z"/><path stroke="#451431" stroke-width="3" d="M14 15l10 8 10-8"/><path fill="#ff685c" stroke="white" d="M1 34l13-7 12 8 11-7 10 6v5l-10-6-11 8-12-9-13 7Z"/></svg>'
paths.push('M4 7h16q2 0 2 2v10H2V9q0-2 2-2ZM8 7V4h8v3M2 12q10 3 20 0M12 12v3','M7 6h10q4 0 5 10 0 6-5 0H7q-5 6-5 0Q3 6 7 6ZM6 11h4m-2-2v4m7-1h.3M18 10h.3','M4 4h3v16H4zM10 4h3v16h-3zM16 5l3-1 3 15-3 1Z','M12 2l2 7 7 2-7 2-2 8-2-8-7-2 7-2ZM19 2v4m-2-2h4')
 brand.innerHTML='<i>'+logo+icon(10)+'</i><span>Fajrant!</span>';brand.setAttribute('aria-hidden','true');btn.append(brand);
 const caption=brand.lastChild,help=T('Menu Fajrant! · Dotknij lub przesuń w górę|Fajrant! menu · Tap or swipe up|Меню Fajrant! · Торкніться або проведіть вгору');
 const oldLabel=btn.getAttribute('aria-label'),settings=T('Ustawienia|Settings|Налаштування'),done=T('Gotowe|Done|Готово'),workLabel=T('Praca|Work|Робота');
 const active=()=>main.classList.contains('has250')&&!safe;
 const locked=()=>!active()||!state||busy||exiting||btn.disabled||document.body.matches('.locked191,.guarded')||!!document.querySelector('dialog[open]');
 const motion=()=>motion61()&&UI274.motion();
 shadow.innerHTML='<style>'+"button{font:inherit;color:inherit;background:none;border:none;padding:0;cursor:pointer;letter-spacing:inherit}button:focus-visible{outline:2px solid #ffbc88;outline-offset:-2px}\n[hidden]{display:none!important}.inside{padding:10px 0 16px;position:relative;isolation:isolate}\n.inside:before{content:\"\";position:absolute;inset:0;z-index:-1;background:radial-gradient(ellipse at 86% 4%,#60489b,#332652 49%,#211735);opacity:var(--g,0)}\n.grip{margin-bottom:8px}.title{margin:0 17px 12px}.title button{color:#ffcca2;font-size:13px;font-weight:550;letter-spacing:-.2px;padding:6px 0}\n.tabs{position:relative;display:flex;margin:0 17px 15px;background:#1a102975;border-radius:16px;padding:4px;height:48px}\n.tabs button{position:relative;width:50%;display:flex;align-items:center;justify-content:center;gap:8px;font-weight:610;color:#d9cbe5}\n.tabs svg{width:20px;height:20px}.tabs button[aria-pressed=true]{color:white}\n.pill{position:absolute;height:40px;width:calc(50% - 4px);border:1px solid #ffffff24;border-radius:13px;background:#865465;box-shadow:0 3px 8px #17051440}\n.track{display:flex;width:100%;will-change:transform}.page{flex:0 0 100%;min-width:0;padding:0 17px}\n.play{height:151px;overflow:hidden;border-radius:18px;background:linear-gradient(90deg,#140c29f0,#230c3850 62%,transparent),url(menu-arcade/wide.webp) center/cover;position:relative;padding:23px 16px;box-shadow:inset 0 0 0 1px #fff3}\n.play small{color:#f0d7ff;font-size:12px;font-weight:530}.play strong{display:block;font-size:21px;letter-spacing:-.85px;margin:6px 0 15px}\n.play button{display:inline-flex;align-items:center;gap:8px;border-radius:15px;background:#fbc28c;color:#280c24;font-weight:660;font-size:13px;padding:10px 15px}\n.play i{position:absolute;right:47px;top:31px;width:63px;height:94px;border-radius:7px;background:url(menu-arcade/back.webp) center/cover;box-shadow:0 5px 12px #1105269c;transform:rotate(-12deg)}\n.play i+i{right:18px;top:37px;background-image:url(menu-arcade/SA.webp);transform:rotate(12deg)}\n.line{display:flex;align-items:center;width:100%;padding:18px 3px;gap:12px;font-weight:570;border-bottom:1px solid #fff2}\n.line svg{color:#d8b8ff}.line:last-child{border:0}.line b{margin-left:auto;font-size:18px;font-weight:450;color:#dbc1fa}\n#settings{position:absolute;right:53px;top:15px;width:43px;height:42px}\n#prefs{padding:0 18px}.switch{width:46px;height:27px;border-radius:27px;background:#84728f;display:block;padding:3px;margin-left:auto}\n.switch:after{content:'';display:block;width:21px;height:21px;background:white;border-radius:50%}\n[aria-checked=true] .switch{background:#ff9863}[aria-checked=true] .switch:after{margin-left:19px}\n#prefs p,.guest p{line-height:1.55;color:#e3cfe8;font-size:13px}.guest{text-align:center;padding:35px 20px}.guest svg{display:block;margin:0 auto 15px;width:44px;height:44px;color:#e9c3ff}\n:host{--p:#ffb77f;--line:#ffffff21;color:#fff8fc;font:14px I,system-ui,sans-serif;letter-spacing:-.3px}\n*{box-sizing:border-box}\n.shade{position:absolute;inset:0;pointer-events:auto;touch-action:none;background:linear-gradient(#14061d12,#14061d88 50%,#160718d6)}\n.menu{pointer-events:auto;position:absolute;overflow:hidden;background:linear-gradient(130deg,#654262fc,#3d2547fc 60%,#472235ff);border-radius:27px;box-shadow:inset 0 0 0 1px #ffdcfa3d,0 8px 22px #12051e38;touch-action:none;user-select:none;-webkit-user-select:none}\n.menu.short{touch-action:pan-y}.grip,.tabs,.title{touch-action:none}\n.inside{padding:10px 0 16px;position:relative;isolation:isolate}\n.grip{width:44px;background:#ffefff70;height:5px;border-radius:8px;margin:0 auto 8px;cursor:grab}\n.title{display:flex;align-items:center;font-size:21px;font-weight:720;letter-spacing:-.7px;justify-content:space-between}\n.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}\n.item{display:flex;align-items:center;gap:9px;padding:15px 11px;border-radius:16px;font-size:13px;font-weight:580;background:#ffffff12;border:1px solid #ffffff14;text-align:left;overflow-wrap:anywhere}\n.item svg{color:var(--tone);width:21px;height:21px}\n.all{width:100%;text-align:center;color:var(--p);font-weight:600;margin-top:14px;padding-top:14px;border-top:1px solid var(--line)}\n.main{display:flex;align-items:center;width:100%;border-radius:17px;background:linear-gradient(105deg,#ffbd87,#ffa17a);color:#2e1024;padding:15px;gap:13px;font-size:16px;font-weight:700;text-align:left}.main small{display:block;font-size:12px;font-weight:520;margin-top:3px}.main b{margin-left:auto;font-size:20px}\nh3{font-size:12px;color:var(--p);margin:17px 0 10px;font-weight:580}\nsvg{width:23px;height:23px;stroke:currentColor;fill:none;stroke-width:1.75;stroke-linecap:round;stroke-linejoin:round;flex:none}\n.scroll{overflow:hidden auto;overscroll-behavior:contain;scrollbar-width:thin}\n.track{overflow:visible}\nbutton:active{filter:brightness(.91)}\n.play{display:block;width:100%;text-align:left;color:#fff}\n.play .cta{display:inline-flex;align-items:center;border-radius:15px;background:#fbc28c;color:#280c24;font-weight:660;font-size:13px;padding:10px 15px}\n.play.pets{background-image:linear-gradient(90deg,#140c29f0,transparent),url(menu-arcade/pets.webp)}\n.play.race{background-image:linear-gradient(90deg,#140c29f0,transparent),url(menu-arcade/drag.webp)}\n:host([light]) .menu{color:#351935;background:#fff7f9;--p:#913e07;--line:#35103222}\n:host([light]) .inside:before{background:linear-gradient(#e4d7ff,#fff6fd)}\n:host([light]) .title button,:host([light]) .line b,:host([light]) #prefs p,:host([light]) .guest p{color:#683b54}\n:host([light]) .item,:host([light]) .tabs,:host([light]) .grip{background:#49194416}\n:host([light]) .tabs button:not([aria-pressed=true]),:host([light]) :is(.item,.line,.guest) svg{color:#6b3565}\n:host([light]) .line{border-color:#391f3d20}\n@media(max-width:365px){.page{padding:0 11px}.item{font-size:12px;padding:12px 6px;gap:5px}.main{font-size:14px;padding:11px}.play strong{font-size:17px}.play{padding-left:12px}.play i{width:49px;height:76px}.play i+i{right:12px}}\n@media(max-height:500px){.inside{padding:7px 0}.title{font-size:16px;margin-bottom:4px}.tabs{margin-bottom:5px;height:38px}.pill{height:30px}.grip{margin-bottom:2px}}\n@media(max-height:500px) and (min-width:640px){\n .main{padding:9px 13px}.item{padding:9px 8px}h3{margin:8px 0}.all{margin-top:7px;padding-top:7px}.line{padding:10px 4px}.play{height:125px;padding-top:13px}.play i{top:12px}.play i+i{top:18px}\n}\n"+'</style><div class="shade"></div><section class="menu" aria-label="Fajrant!" role="region"><div class="inside"><div class="grip"></div><div class="title"><span></span><button data-a="prefs"></button></div><div class="tabs"><div class="pill"></div><button data-a="work">'+icon(12)+workLabel+'</button><button data-a="games">'+icon(13)+' Games</button></div><div class="scroll"><div class="track"><div class="page"></div><div class="page"></div></div><div id="prefs" hidden></div></div></div></section>';
 const panel=q('.menu'),inside=q('.inside'),track=q('.track'),workPage=track.firstChild,games=track.lastChild,scroll=q('.scroll'),tabs=q('.tabs'),pill=q('.pill'),shade=q('.shade'),prefs=q('#prefs');
 let pos=0,x=0,height=0,gap=0,base=0,width=0,vertical=0,horizontal=0,drag=null,mode='',target=0,scope='',snapshot=null,date='',hiddenMoney=false,visible=true,last='',shown=false,guestPref=true,suppress=0;
 const readVisible=()=>{
  if(window.Temp8?.enabled)return guestPref;
  const n=get('nav',null);return !n||n.pins.includes('arcade')||n.more.includes('arcade')
 };
 const clean=()=>!locked()&&scope===accountSuffix()&&snapshot===state&&date===selected&&hiddenMoney===masked;
 const button=(k,s,cls='',i=-1)=>{const b=E('button',cls,s);b.type='button';b.dataset.a=k;if(i>=0)b.insertAdjacentHTML('afterbegin',icon(i));return b};
 const row=(k,s,i)=>{const b=button(k,s,'line',i);b.append(E('b','','›'));return b};
 function renderWork(){
  workPage.replaceChildren();
  const labels={shift:T('Dodaj pracę|Add shift|Додати зміну'),plan:T('Dodaj grafik|Plan shift|Додати графік'),scan:'Smart Scan',absence:T('Nieobecność|Absence|Відсутність'),report:T('Sprawdź rozliczenie|Check pay|Перевірити оплату')};
  const label=k=>labels[k]||Work30.name(k);
  const keys=Work30.quickKeys146(),z=Work30.summary(),w=Work30.work(),today=iso(new Date()),planned=keys.includes('plan')&&w.plans.some(p=>p.day===selected),logged=z.pieces.some(p=>p.d===selected);
  let k='shift',heading=labels.shift,desc=selected;
  if(masked){heading=labels.shift}
  else if(planned&&!logged&&!state.look.marks32?.[selected]&&selected<=today){k='confirm';heading=T('Uzupełnij godziny|Confirm hours|Додати години')}
  else if(keys.includes('report')&&(z.days.size||z.net||z.payrollIncomplete167)){
   k='report';heading=labels.report;
   const balance=z.balance<0?T('nadpłaty|overpaid|переплати'):T('do wypłaty|due|до виплати');
   const count=z.pieces.length;
   desc=z.payrollIncomplete167?T('Sprawdź brakujące dane|Review missing data|Перевірте дані'):(appLang312==='pl'?count+' '+(count===1?'zmiana':count%10>=2&&count%10<=4&&!(count%100>=12&&count%100<=14)?'zmiany':'zmian'):T('Wpisy|Entries|Записи')+' '+count)+' · '+(z.estimated?'≈ ':'')+money(Math.abs(z.balance)).replace(/[.,]00(?=\s)/,'').replace(/(\d)(?=\d{3}\s)/g,'$1 ')+' '+balance
  }else if(keys.includes('plan')&&selected>today){k='plan';heading=labels.plan}
  const next268=window.MyWork268?.shortcut();
  if(next268){k='mine268';heading=next268.heading;desc=next268.desc}
  const hero=button(k,'','main',k==='report'?9:k==='plan'?5:4),copy=E('span','',heading);
  copy.append(E('small','',desc));hero.append(copy,E('b','','›'));workPage.append(hero);
  const grid=E('div','grid'),defaults=['shift','plan','scan','absence'],available=[...defaults,...keys.filter(t=>!defaults.includes(t)&&t!=='config')].filter(t=>t==='scan'||keys.includes(t));
  const order=window.Interface146?.menu256(available)||available;
  for(const t of [...new Set(order)].filter(t=>t!==k&&!(k==='confirm'&&t==='shift')).slice(0,4)){
   const i=defaults.indexOf(t),b=button(t,label(t),'item',i<0?9:i+4);
   b.style.setProperty('--tone',['#ffbb86','#9cead7','#c8aeff','#ff9daa'][i]||'#f8d990');grid.append(b)
  }
  workPage.append(E('h3','',T('Najczęściej używane|Frequently used|Часті дії')),grid,button('all',T('Wszystkie funkcje|All features|Усі функції')+'　›','all'))
 }
 function renderGames(){
  games.replaceChildren();last='';
  if(!visible)return;
  if(!gamesVisible222()){
   const info=E('div','guest');info.append(glyphArc(icons.arcade),E('strong','','Fajranto Games'),E('p','',T('Gry w przygotowaniu. Dostępne gry zobaczysz po zalogowaniu na zaufanym urządzeniu.|Games coming soon. Sign in on a trusted device to see available games.|Ігри готуються. Увійдіть на довіреному пристрої, щоб побачити доступні ігри.')));
   games.append(info);return
  }
  const p=games222();
  last=p.last&&(p.last==='sun'||pilot222())?p.last:'sun';
  const recent=p.last===last,sun=last==='sun',b=button('launch','','play '+last);
  b.append(E('small','',recent?T('Ostatnio grane|Recently played|Остання гра'):'Fajranto Games'),E('strong','',sun?T('Pasjans Lumora|Lumora Solitaire|Пасьянс Lumora'):gameNames222[last]),E('span','cta','▶　'+(sun&&p.resume?T('Kontynuuj|Continue|Продовжити'):T('Zagraj|Play|Грати'))));
  if(sun)b.append(E('i'),E('i'));
  games.append(b,row('library',T('Biblioteka gier|Game library|Бібліотека ігор'),14),row('news',T('Nowości i wydarzenia|News and events|Новини та події'),15))
 }
 function settingsPage(){
  prefs.replaceChildren();
  const sw=button('visible',T('Pokaż Games w menu|Show Games in menu|Показати Games у меню'),'line');
  sw.setAttribute('role','switch');sw.setAttribute('aria-checked',String(visible));sw.append(E('i','switch'));prefs.append(sw,row('layout',navTitle,12));
  if(visible&&gamesVisible222())prefs.append(row('gamePrefs',T('Ustawienia gier|Game settings|Налаштування ігор'),13));
  prefs.append(row('options',T('Ustawienia aplikacji|App settings|Налаштування застосунку'),14))
 }
 function allPage(){
  prefs.replaceChildren();
  const entries=drawerLinks636(currentNav().pins,currentNav().more,page3);
  prefs.append(row('quick',T('Dodaj wpis|Add entry|Додати запис'),4),row('centre',T('Centrum pracy|Work centre|Центр роботи'),12));
  if(!masked&&Work30.plannerEnabled())prefs.append(row('schedule266',T('Grafik|Schedule|Графік'),5));
  if(!masked)prefs.append(row('settle266',T('Rozliczenia|Settlements|Розрахунки'),9));
  for(const k of new Set(entries))if(names[k]&&!['centre','plan','quick'].includes(k))prefs.append(row('link-'+k,k==='report'?T('Raport miesięczny|Monthly report|Місячний звіт'):k==='work'?T('Narzędzia pracy|Work tools|Робочі інструменти'):names[k],k==='scan'?6:9));
  prefs.append(row('layout',navTitle,14))
 }
 function position(){
  const r=bar.getBoundingClientRect(),top=parseFloat(getComputedStyle(bar).getPropertyValue('--drawerSafe628'))||0;
  base=innerHeight-r.top-(r.height>55?25:20);gap=r.height>55?61:36;
  width=Math.min(r.width-6,410);panel.style.width=width+'px';panel.style.left=(r.x+(r.width-width)/2)+'px';
  const room=Math.max(100,innerHeight-base-gap-top-9);
  scroll.style.maxHeight=Math.max(52,room-scroll.offsetTop-(innerHeight<=500?7:16))+'px';
  height=inside.offsetHeight;panel.classList.toggle('short',scroll.scrollHeight>scroll.clientHeight+1);
  panel.style.bottom=base+gap+'px';panel.style.height=height+'px';
  paint(pos)
 }
 function view(next){
  mode=next;scroll.scrollTop=0;tabs.hidden=!!mode||!visible;track.hidden=!!mode;prefs.hidden=!mode;
  q('.title span').textContent=mode==='prefs'?T('Ustawienia menu|Menu settings|Налаштування меню'):mode==='all'?T('Wszystkie funkcje|All features|Усі функції'):title;
  a('prefs').textContent=mode?done:settings;
  if(mode==='prefs')settingsPage();else if(mode==='all')allPage();
  cancelAnimationFrame(horizontal);page(0);position()
 }
 function paint(v){
  pos=Math.min(1,Math.max(0,v));const p=String(pos);
  // Slide a fixed-size panel and clip the hidden portion without relayout.
  const rest=1-pos;
  panel.style.opacity=Math.min(1,pos*6);
  panel.style.clipPath=rest?'inset(0 0 '+(rest*100)+'% 0 round 27px)':'none';
  panel.style.transform=rest?'translate3d(0,'+((height+gap)*rest)+'px,0) scaleX('+(1-.46*rest**3)+')':'none';shade.style.opacity=p;
  btn.style.setProperty('--p256',p);const label=pos>.5?close:title;
  if(caption.textContent!==label){caption.textContent=label;btn.setAttribute('aria-label',pos>.5?close+' · '+title:help)}
 }
 function page(v){
  x=visible&&!mode?Math.min(1,Math.max(0,v)):0;
  track.style.transform='translate3d('+(-100*x)+'%,0,0)';pill.style.transform='translateX('+100*x+'%)';
  pill.style.background='rgb('+[134-14*x,84+7*x,101+74*x].join(',')+')';
  inside.style.setProperty('--g',x);
  if(a('work').getAttribute('aria-pressed')===String(x<.5))return;
  a('work').setAttribute('aria-pressed',x<.5);a('games').setAttribute('aria-pressed',x>=.5);
  workPage.inert=x>=.5;games.inert=x<.5
 }
 function animate(axis,dest){
  const h=axis==='x',start=h?x:pos,set=h?page:paint;
  cancelAnimationFrame(h?horizontal:vertical);
  const t=performance.now(),duration=motion()&&dest!==start?(h?320:275):0;
  function tick(now){
   const f=duration?Math.min(1,Math.max(0,(now-t)/duration)):1;set(start+(dest-start)*(1-(1-f)**3));
   if(f<1){const id=requestAnimationFrame(tick);if(h)horizontal=id;else vertical=id}
   else if(!h&&!dest)hide()
  }
  tick(t)
 }
 function prepare(){
  if(locked())return false;
  if(shown)return clean();
  scope=accountSuffix();snapshot=state;date=selected;hiddenMoney=masked;visible=readVisible();
  if(visible)window.GamesGate222?.check();
  renderWork();renderGames();shown=true;host.hidden=false;host.toggleAttribute('light',main.dataset.cards43==='light');
  main.setAttribute('data-dock256','');view('');return true
 }
 function show(v=true){
  if(v&&!prepare()){hide();return}
  if(!shown)return;
  target=+!!v;btn.setAttribute('aria-expanded',String(!!v));panel.inert=!v;
  if(v)hideHint33();animate('y',target)
 }
 function hide(){
  if(!shown)return;
  cancelAnimationFrame(vertical);cancelAnimationFrame(horizontal);if(drag?.frame)cancelAnimationFrame(drag.frame);drag=null;
  shown=false;host.hidden=true;target=0;main.removeAttribute('data-dock256');
  if(shadow.activeElement&&active()&&!document.querySelector('dialog[open]'))btn.focus({preventScroll:true});
  btn.setAttribute('aria-expanded','false');paint(0);snapshot=null;last='';scope='';
  workPage.replaceChildren();games.replaceChildren();prefs.replaceChildren()
 }
 function check(){
  if(!shown)return;
  if(!active()||!state||exiting||btn.disabled||document.body.matches('.locked191,.guarded')||document.querySelector('dialog[open]')||scope!==accountSuffix()||date!==selected||hiddenMoney!==masked){hide();return}
  if(snapshot!==state){
   snapshot=state;renderWork();position()
  }
 }
 function sync(){
  check();const enabled=active();
  if(btn.getAttribute('aria-controls')===(enabled?host.id:menu.id))return;
  btn.setAttribute('aria-controls',enabled?host.id:menu.id);btn.setAttribute('aria-label',enabled?help:oldLabel);btn.title=enabled?help:drawerHelp628;btn.setAttribute('aria-description',btn.title)
 }
 function run(k){
  if(!clean()){hide();return}
  if(k==='prefs'||k==='all'){view(mode?'':k);return}
  if(k==='visible'){
   if(window.Temp8?.enabled)guestPref=!visible;
   else {
    const n=get('nav',null)||defaultNav613(),pins=n.pins.filter(k=>k!=='arcade'),more=n.more.filter(k=>k!=='arcade');
    if(!visible)more.push('arcade');
    if(!put('nav',{...n,pins,more})){alert(bad);return}
    drawNav()
   }
   visible=!visible;if(visible)window.GamesGate222?.check();renderGames();view('prefs');a('visible').focus({preventScroll:true});return
  }
  if(k==='games'||k==='work'){scroll.scrollTop=0;animate('x',+(k==='games'));return}
  const id=last;hide();
  if(['library','launch','news','gamePrefs'].includes(k)){
   if(!visible||blockedArc())return;
   if(k==='library')return arcadeHub675();
   if(k==='gamePrefs')return adjustGames222();
   if(k==='news'){
    const d=sheet(T('Nowości i wydarzenia|News and events|Новини та події'),'gamesNews256');
    const info=self.fajrantoReleases.find(r=>r.version==='0.6.222 Beta');
    if(info)d.append(E('strong','',info.intro+' · '+info.date),E('p','',info.summary));
    d.append(B(T('Biblioteka gier|Game library|Бібліотека ігор'),()=>{d.close();arcadeHub675()}),B(T('Historia aktualizacji|Update history|Історія оновлень'),()=>{d.close();showNews(true)}));return
   }
   if(!id||id!=='sun'&&!pilot222())return;
   // Reuse the launcher including game-specific grants and the cloud conflict check.
   return gameTilesArc(true).querySelector('[data-game="'+id+'"]')?.click()
  }
  if(k==='layout')return customNav();
  if(k==='options')return $('options').click();
  if(k.startsWith('link-'))return action(k.slice(5));
  if(k==='shift')return Work30.quickOpen146(k);
  if(masked)return alert(T('Odkryj kwoty ikoną oka.|Show amounts with the eye icon.|Відкрийте суми значком ока.'));
  if(k==='mine268')return MyWork268.enter(btn,true);
  if(k==='report')return Work30.statement256(btn);
  if(k==='scan')return Work30.openScan();
  if(k==='confirm')return Work30.pick253();
  if(k==='quick')return Work30.shortcuts253();
  if(k==='centre')return Work30.openCentre130();
  if(k==='schedule266')return Work30.schedule266();
  if(k==='settle266')return Work30.settle266();
  if(k==='plan')return Work30.plan256();
  Work30.quickOpen146(k)
 }
 function down(e){
  if(!active()||e.button||!e.isPrimary||drag||locked())return;
  suppress=0;
  const fromLogo=btn.contains(e.target);
  if(!fromLogo&&!shown)return;
  drag={time:performance.now(),id:e.pointerId,x:e.clientX,y:e.clientY,h:x,v:pos,axis:'',fromLogo,source:e.target};
 }
 function movePointer(e){
  if(!drag||drag.id!==e.pointerId)return;
  const d=drag,dx=d.x-e.clientX,dy=d.y-e.clientY;
  if(!d.axis){
   if(Math.max(Math.abs(dx),Math.abs(dy))<6)return;
   d.axis=Math.abs(dx)>Math.abs(dy)?'x':'y';
   if(d.axis==='x'&&(d.fromLogo||mode||!visible||!panel.contains(d.source)))d.axis='ignore';
   if(d.axis==='y'&&!d.v&&dy<0)d.axis='ignore';
   if(d.axis==='y'&&panel.classList.contains('short')&&scroll.contains(d.source))d.axis='ignore';
   if(d.axis==='ignore')return;
   if(!prepare()){hide();drag=null;return}
   cancelAnimationFrame(d.axis==='x'?horizontal:vertical);
   try{(d.fromLogo?btn:panel).setPointerCapture(e.pointerId)}catch{}
  }
  if(d.axis==='ignore')return;
  if(e.cancelable)e.preventDefault();
  d.value=d.axis==='x'?d.h+dx/width:d.v+dy/(height+gap);
  if(!d.frame)d.frame=requestAnimationFrame(()=>{d.frame=0;if(drag===d)flush276(d)})
 }
 function flush276(d){
  if(d.value==null)return;
  if(d.axis==='x')page(d.value);else paint(d.value);
  d.value=null
 }
 function up(e,cancel=false){
  if(!drag||e&&drag.id!==e.pointerId)return;
  cancelAnimationFrame(drag.frame);flush276(drag);
  const d=drag;drag=null;if(!d.axis)return;
  suppress=Date.now()+400;
  const snap=(p,start,delta)=>cancel?Math.round(start):Math.abs(delta)>35&&(performance.now()-d.time)<210?+(delta>0):Math.round(p);
  if(d.axis==='y')show(snap(pos,d.v,e?d.y-e.clientY:0));
  if(d.axis==='x')animate('x',snap(x,d.h,e?d.x-e.clientX:0))
 }
 btn.addEventListener('pointerdown',down);shadow.addEventListener('pointerdown',down);
 window.addEventListener('pointermove',movePointer,{passive:false});
 window.addEventListener('pointerup',e=>up(e));window.addEventListener('pointercancel',e=>up(e,true));
 window.addEventListener('blur',()=>up(null,true));
 window.addEventListener('resize',()=>{if(shown){up(null,true);position()}});
 shadow.addEventListener('click',e=>{
  if(Date.now()<suppress&&e.detail)return;
  if(e.target===shade)return show(false);
  const b=e.target.closest('button[data-a]');if(b)run(b.dataset.a)
 });
 document.addEventListener('keydown',e=>{
  if(!shown||e.defaultPrevented)return;
  if(e.key==='Escape'){e.preventDefault();if(mode)view('');else show(false)}
  else if(['ArrowLeft','ArrowRight'].includes(e.key)&&!mode&&visible){e.preventDefault();const k=e.key==='ArrowRight'?'games':'work';a(k).focus();run(k)}
  else if(e.key==='Tab'){
   const list=[btn,...[...shadow.querySelectorAll('button')].filter(b=>b.offsetWidth&&!b.closest('[inert]'))],i=list.indexOf(shadow.activeElement||document.activeElement);
   e.preventDefault();list[(i+(e.shiftKey?-1:1)+list.length)%list.length].focus({preventScroll:false})
  }
 });
 document.addEventListener('visibilitychange',()=>{if(document.hidden)hide()});
 document.addEventListener('toggle',e=>{if(e.target.tagName==='DIALOG'&&e.target.open)hide()},true);
 window.addEventListener('games-gate222',()=>{if(!gamesVisible222()&&$('gamesNews256')?.open)$('gamesNews256').close();check();if(shown){renderGames();if(mode==='prefs')settingsPage();position()}});
 new MutationObserver(sync).observe(main,{attributes:true,attributeFilter:['class']});
 new MutationObserver(check).observe(document.body,{attributes:true,attributeFilter:['class']});
 return {check,sync,active,show,hide,toggle(e){if(!e.detail||Date.now()>=suppress)show(!target)}}
})();

function flip61(nodes,change){
 if(!motion61()||document.body.dataset.power41==='eco'){change();return}
 const pos=new Map(nodes.map(n=>[n,n.getBoundingClientRect()]));change();
 for(const n of nodes){
 const from=pos.get(n);n.flip61?.cancel();const to=n.getBoundingClientRect();
 const x=from.left-to.left,y=from.top-to.top;
 if(Math.abs(x)+Math.abs(y)>1)n.flip61=n.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate(0,0)'}],{duration:195,easing:'cubic-bezier(.2,.8,.25,1)'})
 }
}
function customNav(draft=null){
 const d=sheet(navTitle,'customNav60'),{pins,more}=structuredClone(drawerNav637(draft?.nav613===undefined?currentNav():draft.nav613??defaultNav613(draft))),groups=[pins,more,all.filter(k=>(k!=='arcade'||gamesVisible222())&&!pins.includes(k)&&!more.includes(k))];
 const labels=[T('Pasek · maks. 4|Bar · max 4|Панель · до 4'),T('Po rozwinięciu|Expanded|Розгорнуті'),T('Ukryte|Hidden|Приховані')];
 const box=E('div','navBox61'),tools=E('div','edit61'),nodes={},zones=[],center=E('div','center61'),logo=E('img');
 logo.src='fajranto-180.png';logo.alt='';center.append(logo,E('span','',$('word32').textContent||'Fajrant!'));
 let picked,grab,ignore=0;
 d.append(E('p','',T('Przytrzymaj ikonę i przeciągnij lub stuknij, żeby wybrać miejsce.|Hold and drag an icon or tap to choose its position.|Утримуйте та перетягніть значок або торкніться для вибору місця.')),box);
 labels.forEach((s,j)=>{const zone=E('div','zone61');zone.dataset.zone=j;zones.push(zone);box.append(E('h4','',s),zone);if(!j){zone.append(center);box.append(tools)}});
 function draw(){
 // A full bar can swap its Passport pin into the drawer; send that pin to Hidden instead.
 const passportIndex=groups[1].indexOf('passport');
 if(passportIndex>=0){groups[1].splice(passportIndex,1);groups[2].push('passport')}
 groups.forEach((g,j)=>{
 zones[j].classList.toggle('empty61',!g.length);
 g.forEach((k,i)=>{
 const b=nodes[k];if(b.parentNode!==zones[j])zones[j].append(b);
 b.style.order=i;b.style.gridColumn=j?'':String(i<Math.ceil(g.length/2)?i+3-Math.ceil(g.length/2):i+4-Math.ceil(g.length/2));b.setAttribute('aria-pressed',picked===k)
 })
 });
 tools.hidden=!picked||!!grab;tools.replaceChildren();
 if(!tools.hidden){
 const k=picked,j=groups.findIndex(g=>g.includes(k)),i=groups[j].indexOf(k);
 tools.append(E('b','',names[k]));
 const step=(s,index)=>{const b=B(s,()=>moveKey(k,j,index));b.disabled=index<0||index>=groups[j].length;tools.append(b)};
 step('←',i-1);step('→',i+1);
 [T('Pasek|Bar|Панель'),T('Menu|Menu|Меню'),T('Ukryj|Hide|Сховати')].forEach((s,z)=>{if(z!==j&&(k!=='passport'||z!==1))tools.append(B(s,()=>moveKey(k,z,groups[z].length)))})
 }
 }
 function moveKey(k,j,i){
 if(k==='passport'&&j===1)return;
 if(grab?.ghost&&grab.back[0].length===4&&!grab.back[0].includes(k)){
 const snap=grab.back.map(a=>[...a]),src=snap.find(a=>a.includes(k)),index=src.indexOf(k);
 src.splice(index,1);
 if(j===0){i=Math.min(i,3);src.splice(index,0,snap[0][i]);snap[0][i]=k}
 else snap[j].splice(i,0,k);
 flip61(Object.values(nodes).filter(n=>n!==nodes[k]),()=>{groups.forEach((g,z)=>g.splice(0,g.length,...snap[z]));draw()});return
 }
 const a=groups.find(g=>g.includes(k)),dest=groups[j],old=a.indexOf(k);
 if(a===dest&&old===i)return;
 flip61(Object.values(nodes).filter(n=>n!==nodes[grab?.k]),()=>{
 a.splice(old,1);
 if(j===0&&dest.length===4){i=Math.min(3,i);a.splice(old,0,dest.splice(i,1)[0])}
 dest.splice(i,0,k);draw()
 })
 }
 function stop(cancelled){
 if(!grab)return;const g=grab;clearTimeout(g.timer);grab=null;
 if(!g.ghost)return;
 ignore=Date.now()+360;g.ghost.remove();nodes[g.k].classList.remove('gap61');
 if(cancelled)groups.forEach((a,i)=>a.splice(0,a.length,...g.back[i]));draw()
 }
 function start(k,p){
 stop(true);
 const g=grab={k,x:p.clientX,y:p.clientY,back:groups.map(a=>[...a])};
 g.timer=setTimeout(()=>{
 if(!d.open||grab!==g)return;
 const b=nodes[k],r=b.getBoundingClientRect(),base=d.getBoundingClientRect();
 picked=null;g.ghost=b.cloneNode(true);g.ghost.className='ghost61';g.ghost.removeAttribute('data-slot');g.ghost.style.cssText='width:'+r.width+'px;height:'+r.height+'px;left:'+(r.left-base.left)+'px;top:'+(r.top-base.top+d.scrollTop)+'px';
 g.scroll=d.scrollTop;d.append(g.ghost);b.classList.add('gap61');tools.hidden=true
 },600)
 }
 function slide(e,p){
 const g=grab;if(!g)return;const x=p.clientX-g.x,y=p.clientY-g.y;
 if(!g.ghost){if(Math.hypot(x,y)>7)stop(true);return}
 if(e.cancelable)e.preventDefault();
 const bounds=d.getBoundingClientRect();
 if(p.clientY<bounds.top+50||p.clientY>bounds.bottom-58)d.scrollTop+=p.clientY<bounds.top+50?-15:15;
 g.ghost.style.translate=x+'px '+(y+d.scrollTop-g.scroll)+'px';
 const el=document.elementFromPoint(p.clientX,p.clientY),z=el?.closest('[data-zone]'),k=el?.closest('[data-slot]')?.dataset.slot;
 if(!z||!box.contains(z)||k===g.k||el.closest('.center61'))return;
 const j=+z.dataset.zone,i=k?groups[j].indexOf(k):groups[j].length;
 if(!k&&groups[j].includes(g.k)||i<0)return;
 if(g.last&&Math.hypot(g.last.x-p.clientX,g.last.y-p.clientY)<16)return;
 g.last={x:p.clientX,y:p.clientY};moveKey(g.k,j,i)
 }
 for(const k of all){
 if(k==='arcade'&&!gamesVisible222())continue;
 const b=nodes[k]=navBtn(k);b.dataset.slot=k;
 b.onclick=()=>{if(Date.now()<ignore)return;picked=picked===k?null:k;draw();if(picked)tools.scrollIntoView({block:'nearest'})};
 b.oncontextmenu=e=>e.preventDefault();
 b.onpointerdown=e=>{if(e.pointerType!=='touch'&&!e.button)start(k,e)};
 b.addEventListener('touchstart',e=>e.touches.length===1?start(k,e.touches[0]):stop(true),{passive:true});
 b.addEventListener('touchmove',e=>slide(e,e.touches[0]),{passive:false});
 b.ontouchend=e=>{if(grab?.ghost&&e.cancelable)e.preventDefault();stop(false)};b.ontouchcancel=()=>stop(true)
 }
 d.onpointermove=e=>{if(e.pointerType!=='touch')slide(e,e)};
 d.onpointerup=e=>{if(e.pointerType!=='touch')stop(false)};d.onpointercancel=()=>stop(true);
 d.addEventListener('close',()=>stop(true));
 const foot=E('div','row head60 foot60');
 foot.append(B(T('Domyślne|Default|Типові'),()=>{if(draft)draft.nav613=null;else{put('nav',null);drawNav()}d.close()}),B(saveText,()=>{if(draft){draft.nav613={pins,more};d.close();return}if(!put('nav',{pins,more}))return alert(bad);drawNav();d.close();if(!pins.includes(page3)&&!more.includes(page3))switch3('calendar')},'saveNav60'));
 d.append(foot);draw()
}
const navButton=B(navTitle,()=>customNav(),'custom60');$('personal').after(navButton);
queueMicrotask(()=>$('personal').after(navButton,$('paySettings30')));
 for(const id of ['personal','custom60','paySettings30'])$(id).classList.add('option62');
 $('paySettings30').title=T('Stawki, umowa i rozliczenia|Rates, contract and pay|Ставки, договір і виплати');
const root=$('cards'),trash=B('🗑  '+T('Ukryj kafelek|Hide card|Сховати картку'),()=>{},'trash60'),addCard=B('＋  '+T('Dodaj kafelki|Add cards|Додати картки'),()=>Desk40.edit('gallery'),'addCard60');
document.body.append(trash);trash.hidden=true;
const layoutEdit626=B('',()=>setLayoutEdit626(!editingLayout626),'layoutEdit626'),layoutHint626=E('p','layoutHint626');
layoutHint626.hidden=true;root.before(layoutEdit626,layoutHint626);$('calendar26').append(addCard);
const layoutTouch631=matchMedia('(hover: none) and (pointer: coarse)');
let editingLayout626=false;
function setLayoutEdit626(on){
 stopDrag();const touch=layoutTouch631.matches;editingLayout626=!!on&&!safe&&!touch;layoutEdit626.hidden=safe||(touch&&!globalThis.Direct145);root.classList.toggle('editing626',editingLayout626);
 layoutEdit626.textContent=editingLayout626?T('✓ Zakończ edycję układu|✓ Done editing layout|✓ Завершити редагування'):T('⠿ Edytuj układ kafelków|⠿ Edit card layout|⠿ Редагувати картки');
 layoutEdit626.setAttribute('aria-pressed',String(editingLayout626));layoutHint626.hidden=safe||!!globalThis.Direct145||(!touch&&!editingLayout626);layoutHint626.classList.toggle('touchHint631',touch);
 layoutHint626.textContent=touch?T('Przytrzymaj kafelek. Przeciągnij, aby automatycznie zapisać nowe miejsce, lub puść, aby otworzyć menu.|Hold a card. Drag to save its position automatically or release to open its menu.|Утримуйте картку. Перетягніть, щоб автоматично зберегти нове місце, або відпустіть, щоб відкрити меню.'):T('Przeciągnij kafelki w nowe miejsce. Każde przesunięcie zapisuje układ. Kliknij Zakończ, aby wrócić do normalnego używania.|Drag cards to a new spot. Each move saves the layout. Click Done to use the cards normally.|Перетягуйте картки на нові місця. Кожне переміщення зберігає розкладку. Натисніть Завершити для звичайного користування.');
 for(const n of root.querySelectorAll(':scope > [data-tile40]')){
  let grip=n.querySelector(':scope > .dragGrip626');
  if(editingLayout626&&!grip){grip=E('span','dragGrip626','⠿');grip.setAttribute('aria-hidden','true');n.append(grip)}
  else if(!editingLayout626&&grip)grip.remove()
 }
}
const extras={food:'food50',mood:'mood51',timer:'fun14'};
let drag=null,blockClick=0;
layoutTouch631.addEventListener?.('change',()=>setLayoutEdit626(false));
function visible(){return Array.from(root.children).filter(n=>n.dataset.tile40&&!n.hidden&&n.offsetHeight)}
function dismiss61(k){
 const n=$('tip61'+k);if(n){n.remove();put('tip61'+k,true)}
}
function hints61(){
 if(safe)return;
 const calendar=$('calendarCard');
 if(!$('swipe65')){
 const guide=E('div','gesture65');guide.id='swipe65';
 guide.setAttribute('role','img');
 guide.setAttribute('aria-label',T('Przesuń w lewo lub w prawo, żeby zmienić miesiąc|Swipe left or right to change month|Проведіть ліворуч чи праворуч, щоб змінити місяць'));
 guide.innerHTML='<svg aria-hidden="true" width="56" height="16" viewBox="0 0 56 16" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="M9 3 4 8l5 5M47 3l5 5-5 5"/><path opacity=".55" d="M5 8h46"/><rect x="21" y="5.5" width="14" height="5" rx="2.5" fill="currentColor" stroke="none"/></svg>';
 calendar.prepend(guide)
 }

}
function place62(v=ui3().desk40){
 const byKey=new Map(),add=[];
 for(const [k,id] of Object.entries(extras)){
 const n=$(id);if(!n)continue;n.dataset.tile40=k;
 if(n.parentNode!==root)root.append(n);
 if(!n.hidden){byKey.set(k,n);add.push(k)}
 }
 const base=[];
 for(const n of root.children){const k=n.dataset.tile40;if(k&&!n.hidden&&!(k in extras)){base.push(k);byKey.set(k,n)}}
 const order=Desk40.arrange62(base,v,add);
 let next=null;
 for(const k of order.reverse()){
 const el=byKey.get(k);
 if(k in extras)root.insertBefore(el,next);
 next=el
 }
}
function paint(){
 dock256?.check();
 hints61();
 stopDrag();drawNav();
 for(const n of root.querySelectorAll('.extra3'))n.dataset.tile40=n.dataset.key40;
 place62();
 addCard.hidden=safe;setLayoutEdit626(editingLayout626);
 $('exitSafe60').hidden=!safe;
}
function activateDrag626(g){
 if(drag!==g||busy||document.hidden||document.querySelector('dialog[open]')||Math.abs(scrollY-g.sy)>2)return stopDrag();
 g.active=true;g.tx=g.ty=0;g.orig=Array.from(root.children);g.base=g.n.getBoundingClientRect();dismiss61('cards');g.n.classList.add('lift60');expand(false);
 if(g.touch&&!reduced.matches&&document.body.dataset.motion!=='0')try{navigator.vibrate?.(8)}catch{}
}
function begin(e,p){
 if(globalThis.Direct145?.active?.()||safe||busy||drag||document.hidden||document.body?.classList?.contains?.('guarded')||document.querySelector('dialog[open]'))return;
 const n=e.target.closest('[data-tile40]');if(!n||n.parentNode!==root)return;
 if(e.target.closest('input,select,textarea,a,button:not([data-tile40]):not(.setGoal3),.directGrip145,.payActions656,.payToggle127,.calendarScan127,.plannerGear658,.plannerOpen658,.plannerAdd659,.plannerToggle660')&&!e.target.closest('#grid button,#wc14,.tap51'))return;
 const instant=editingLayout626&&e.pointerType!=='touch'&&e.type==='pointerdown';
 if(!instant&&Desk40.canHold198&&!Desk40.canHold198(n,false))return;
 const g=drag={n,x:p.clientX,y:p.clientY,sy:scrollY,rev:state.rev,instant,touch:e.type==='touchstart'||e.pointerType==='touch',pointerId:e.pointerId};
 if(instant){if(e.cancelable)e.preventDefault();return}
 g.timer=setTimeout(()=>{
  if(drag!==g)return;
  if(g.rev!==state.rev||Desk40.canHold198&&!Desk40.canHold198(n))return stopDrag();
  activateDrag626(g)
 },600)
}
function updateDrag(e,p){
 const g=drag;if(!g)return;
 const dx=p.clientX-g.x,dy=p.clientY-g.y;
 if(!g.active){
  if(g.instant&&Math.hypot(dx,dy)>=4){activateDrag626(g);if(!g.active)return}
  else {if(!g.instant&&Math.hypot(dx,dy)>7)stopDrag();return}
 }
 if(e.cancelable)e.preventDefault();
 g.moved ||= Math.hypot(dx,dy)>=(g.instant?4:7);g.lastPointer={clientX:p.clientX,clientY:p.clientY};
 if(!g.moved)return;
 globalThis.Performance69?.movingTile?.(true);
 trash.hidden=false;
 const r=trash.getBoundingClientRect();g.remove=p.clientX>=r.left&&p.clientX<=r.right&&p.clientY>=r.top&&p.clientY<=r.bottom;
 trash.classList.toggle('hot60',g.remove);
 if(!g.remove){
 if(!g.auto626&&edge626(p.clientY))g.auto626=requestAnimationFrame(()=>autoScroll626(g));
 if(!edge626(p.clientY)&&g.auto626){cancelAnimationFrame(g.auto626);g.auto626=0}
 const a=visible(),from=a.indexOf(g.n);
 let dest=document.elementFromPoint(p.clientX,p.clientY)?.closest('[data-tile40]');
 // A gap beside a half-width card is a valid target too. Use its visible row, not a fictional card.
 if((!dest||dest===g.n||dest.parentNode!==root)&&g.n.dataset.size40==='S'){
  dest=a.filter(n=>n!==g.n&&n.dataset.size40==='S').map(n=>({n,b:n.getBoundingClientRect()})).filter(({b})=>p.clientY>=b.top&&p.clientY<=b.bottom&&p.clientX>=root.getBoundingClientRect().left&&p.clientX<=root.getBoundingClientRect().right).sort((x,y)=>Math.abs(p.clientX-(x.b.left+x.b.right)/2)-Math.abs(p.clientX-(y.b.left+y.b.right)/2))[0]?.n
 }
 if(dest&&dest!==g.n&&dest.parentNode===root){
 const to=a.indexOf(dest),b=dest.getBoundingClientRect(),dir=Math.sign(to-from);
 const delta=g.last?Math.hypot(p.clientX-g.last.x,p.clientY-g.last.y,scrollY-g.last.scroll):100;
 const forward=!g.last||dir===g.last.dir||dir*(p.clientY-g.last.y+scrollY-g.last.scroll)>12||Math.abs(p.clientX-g.last.x)>30;
 if(from>=0&&to>=0&&delta>13&&forward){
 const after=Number.isFinite(b.width)&&b.width>0?(dest.dataset.size40==='S'&&g.n.dataset.size40==='S'?p.clientX>b.left+b.width/2:p.clientY>b.top+b.height/2):dir>0;
 const order=a.filter(n=>n!==g.n),index=order.indexOf(dest)+(after?1:0);
 if(index!==from){
 g.last={x:p.clientX,y:p.clientY,dir,scroll:scrollY};g.target?.classList.remove('target626','after626');g.target=dest;dest.classList.add(after?'after626':'target626');
 flip61(a.filter(n=>n!==g.n),()=>{if(after)dest.after(g.n);else dest.before(g.n)})
 }
 }
 }
 }
 const pos=g.n.getBoundingClientRect();
 g.tx+=g.base.left+dx-pos.left;g.ty+=g.base.top+dy-pos.top;
 g.n.style.translate=g.tx+'px '+g.ty+'px'
}
function edge626(y){return y<72?-1:y>innerHeight-90?1:0}
function autoScroll626(g){
 g.auto626=0;if(drag!==g||!g.active||g.remove||!g.lastPointer)return;
 const direction=edge626(g.lastPointer.clientY);if(!direction)return;
 const before=scrollY;scrollBy(0,14*direction);
 if(scrollY!==before)updateDrag({cancelable:false},g.lastPointer)
}
function stopDrag(keep=false){
 if(typeof cancelMove147==='function')cancelMove147();
 const g=drag;if(!g)return;clearTimeout(g.timer);drag=null;
 if(!g.active)return;
 if(g.moved)globalThis.Performance69?.movingTile?.(false);
 if(g.auto626)cancelAnimationFrame(g.auto626);g.target?.classList.remove('target626','after626');
 blockClick=Date.now()+420;g.n.classList.remove('lift60');g.n.style.translate='';trash.hidden=true;trash.classList.remove('hot60');
 if(keep!==true&&g.target&&g.orig.every(n=>n.parentNode===root))root.append(...g.orig)
}
function drop(e){
 const g=drag;if(!g?.active)return stopDrag();
 if(e.cancelable)e.preventDefault();
 if(busy||g.rev!==state.rev||Desk40.canHold198&&!Desk40.canHold198(g.n))return stopDrag();
 stopDrag(!g.remove);
 if(!g.moved){if(!g.instant)tileMenu198(g.n);return}
 if(g.remove)return hideTile198(g.n.dataset.tile40);
 if(!g.target)return;
 const keys=visible().map(n=>n.dataset.tile40);
 const prior=g.orig.filter(n=>keys.includes(n.dataset.tile40)).map(n=>n.dataset.tile40);
 if(prior.join()===keys.join())return;
 const a=Desk40.layout198?Desk40.layout198():Desk40.start(structuredClone(ui3())),{v}=a;
 // Preserve the exact visible order, including independent driver and calendar cards.
 v.order=[...new Set([...keys.filter(x=>!(x in extras)),...v.order])];v.custom=true;
 v.flow62=keys;delete v.extra60;
 const look={...state.look,ui:a.u};
 if(typeof commitMove147==='function')commitMove147(look);else save({look})
}
root.addEventListener('contextmenu',e=>{if(e.target.closest('[data-tile40]'))e.preventDefault()});
root.addEventListener('click',e=>{if(editingLayout626&&e.target.closest('[data-tile40]')||drag?.active||Date.now()<blockClick){e.preventDefault();e.stopImmediatePropagation()}},true);
root.addEventListener('touchstart',e=>e.touches.length===1?begin(e,e.touches[0]):stopDrag(),{passive:true,capture:true});
 document.addEventListener('touchstart',e=>{if(drag?.touch&&e.touches.length>1)stopDrag()},{passive:true,capture:true});
root.addEventListener('touchmove',e=>e.touches.length===1?queueMove147(e,e.touches[0]):stopDrag(),{passive:false,capture:true});
root.addEventListener('touchend',e=>{if(drag?.active)e.stopPropagation();flushMove147();drop(e)},{passive:false,capture:true});
root.addEventListener('touchcancel',stopDrag);
root.addEventListener('dragstart',e=>{if(e.target.closest('[data-tile40]'))e.preventDefault()});
root.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&!e.button&&e.isPrimary!==false)begin(e,e)});
window.addEventListener('pointermove',e=>{if(drag&&e.pointerType!=='touch'&&drag.pointerId===e.pointerId)queueMove147(e,e)});
window.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&drag?.pointerId===e.pointerId){flushMove147();drop(e)}});
window.addEventListener('pointercancel',e=>{if(drag?.pointerId===e.pointerId)stopDrag()});
window.addEventListener('blur',()=>stopDrag());
document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(drag)stopDrag();else if(editingLayout626)setLayoutEdit626(false)}});
window.addEventListener('scroll',()=>{if(drag&&!drag.moved&&Math.abs(scrollY-drag.sy)>2)stopDrag()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopDrag();hideUndo147();$('tileMenu198')?.close();expand(false)}});
// One frame per series of pointer events, not a FLIP animation for every touch sample.
let frameMove147=0,pendingMove147=null,undoMove147=null,undoTimer147=0;
function cancelMove147(){if(frameMove147)cancelAnimationFrame(frameMove147);frameMove147=0;pendingMove147=null}
function flushMove147(){const p=pendingMove147;cancelMove147();if(p&&drag)updateDrag({cancelable:false},p)}
function queueMove147(e,p){if(!drag)return;if(!drag.active){updateDrag(e,p);return}if(e.cancelable)e.preventDefault();pendingMove147={clientX:p.clientX,clientY:p.clientY};if(!frameMove147)frameMove147=requestAnimationFrame(flushMove147)}
const undoTile147=B('',()=>{
 const u=undoMove147;hideUndo147();
 if(!u||busy||ownerId!==u.owner||Work30.work().name!==u.work)return;
 if(u.prop==='timer'){if(!Timer21.visible())Timer21.apply(true);return}
 if(u.prop){
  const w=Work30.work(),item=w[u.prop];if(!item||item.on!==false)return;
  return save({look:{...state.look,work30:{...w,[u.prop]:{...item,on:true}}}})
 }
 if(JSON.stringify(state.look.ui)===u.after)save({look:{...state.look,ui:u.before}})
},'undoTile147');undoTile147.hidden=true;document.body.append(undoTile147);
function hideUndo147(){clearTimeout(undoTimer147);undoMove147=null;undoTile147.hidden=true}
function commitMove147(look,action='move',prop=''){
 const before=prop?null:structuredClone(state.look.ui),owner=ownerId,work=Work30.work().name;
 function saved(){
  if(ownerId!==owner||Work30.work().name!==work||document.hidden)return;
  undoMove147={before,owner,work,prop,after:prop?null:JSON.stringify(state.look.ui)};
  undoTile147.textContent=T({move:'Cofnij przesunięcie|Undo move|Скасувати переміщення',size:'Cofnij zmianę rozmiaru|Undo resize|Скасувати зміну розміру',hide:'Cofnij ukrycie|Undo hide|Скасувати приховування'}[action]);
  undoTile147.hidden=false;clearTimeout(undoTimer147);undoTimer147=setTimeout(hideUndo147,12000)
 }
 if(prop==='timer'){Timer21.apply(false);if(!Timer21.visible())saved();return}
 save({look},null,selected,'',null,null,saved,()=>render())
}
function hideTile198(k){
 if(k==='timer'){if(Timer21.visible())commitMove147(null,'hide','timer');return}
 if(k==='food'||k==='mood'){
  const prop=k==='food'?'delivery50':'mood51',w=Work30.work();
  if(w[prop]?.on)commitMove147({...state.look,work30:{...w,[prop]:{...w[prop],on:false}}},'hide',prop);
  return
 }
 const a=Desk40.layout198();if(!a.v.on.includes(k))return;
 a.v.on=a.v.on.filter(x=>x!==k);Desk40.sync(a);commitMove147({...state.look,ui:a.u},'hide')
}
function tileMenu198(n){
 if(!Desk40.canHold198(n))return;
 const k=n.dataset.tile40,owner=ownerId,rev=state.rev,work=Work30.work().name,D=Desk40.unified144;
 const name=k==='summary'?T('Wynagrodzenie|Pay|Зарплата'):Desk40.names[k];
 if(!name)return;
 const d=sheet(name,'tileMenu198');d.querySelector('button').id='tileClose198';
 const act=fn=>()=>{
  if(!d.open)return;
  d.close();
  if(owner===ownerId&&work===Work30.work().name&&rev===state.rev&&k===n.dataset.tile40&&Desk40.canHold198(n))fn()
 };
 d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close()
 });
 const sizes=D.sizes(k);
 if(sizes.length>1){
  const a=Desk40.layout198(),chosen=D.size(a,k),group=E('div','sizes198'),label=T('Rozmiar|Size|Розмір');
  group.setAttribute('role','group');group.setAttribute('aria-label',label);
  for(const s of sizes){
   const b=B(T({S:'Mały|Small|Малий',M:'Średni|Medium|Середній',L:'Duży|Large|Великий'}[s]),act(()=>{
    if(s!==chosen&&D.resize(a,k,s))commitMove147({...state.look,ui:a.u},'size')
   }));
   b.dataset.tileSize198=s;b.setAttribute('aria-pressed',String(chosen===s));group.append(b)
  }
  d.append(E('small','sizeLabel198',label),group)
 }
 function option(id,label,path,fn){
  const b=B(T(label),act(fn),id),icon=E('span','icon198');
  icon.setAttribute('aria-hidden','true');
  icon.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="'+path+'"/></svg>';
  b.prepend(icon);d.append(b)
 }
 const settings={summary:()=>Desk40.edit('pay'),cal:()=>Desk40.edit('planner'),driver:()=>$('driverSetup').click(),goal:()=>switch3('goals'),hours:()=>switch3('goals')}[k];
 if(settings)option('tileSettings198',({cal:'Ustawienia grafiku|Schedule settings|Налаштування планувальника',goal:'Cele|Goals|Цілі',hours:'Cele|Goals|Цілі'})[k]||'Ustawienia kafelka|Card settings|Налаштування картки','M3 7h3m5 0h10M3 17h10m5 0h3M11 7a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0ZM18 17a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0Z',settings);
 option('tileAll198','Kafelki i kolejność|Cards and order|Картки та порядок','M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z',()=>Desk40.edit('tiles197',k));
 option('tileHide198','Ukryj kafelek|Hide card|Сховати картку','M3 3l18 18M10 5q7-1 12 7l-3 4M6 6q-2 2-4 6 6 10 15 6M9 9a4 4 0 0 0 6 6',()=>hideTile198(k))
}
function log(code){const history=get('errors',[]);if(history[0]?.code===code&&Date.now()-history[0].at<10000)return;put('errors',[{at:Date.now(),code},...history].slice(0,20))}
window.addEventListener('error',()=>log('FJR-101'));window.addEventListener('unhandledrejection',()=>log('FJR-102'));
const diagnostic=T('Centrum diagnostyczne|Diagnostics|Діагностика'),safeText=T('Tryb bezpieczny|Safe mode|Безпечний режим');
function toggleSafe(){sessionStorage.setItem(localName+'safe60',safe?'0':'1');if(location.hash==='#safe60')history.replaceState(null,'',location.pathname+location.search);location.reload()}
$('calendar26').prepend(B(safeText+' · '+T('Wyjdź|Exit|Вийти'),toggleSafe,'exitSafe60'));$('exitSafe60').hidden=!safe;
$('prefs').append(B(diagnostic,diagnose,'diag60'));
function synced(){window.GamesCloud222?.resumeOnce();put('sync',Date.now());try{window.System612?.checked()}catch{}}
async function diagnose(){
 const d=sheet(diagnostic,'health60');d.classList.add('systemDialog612');d.dataset.system612='diagnostics';window.System612?.decorate(d,'diagnostics');const out=E('div'),msg=E('p'),ok='✓ OK',na='—',warn='⚠',history=E('details'),report=E('textarea'),desc=E('textarea');
 const dateStr=t=>t?new Date(t).toLocaleString(appLang312):na;
 function show(text){msg.textContent=text;msg.scrollIntoView({block:'nearest'})}
 const run=B(T('Uruchom diagnostykę|Run checks|Запустити перевірку'),scan);
 report.readOnly=true;report.hidden=true;report.rows=9;desc.placeholder=T('Notatka lokalna, nie jest kopiowana do raportu|Local note, not copied into report|Локальна нотатка, не копіюється у звіт');
 const add=(text,fn)=>d.append(B(T(text),async()=>{try{await fn()}catch{show(T('Nie udało się wykonać testu.|Test failed.|Не вдалося виконати тест.'));log('FJR-109')}}));
 d.append(out,run,msg);
 add('Centrum synchronizacji|Sync Center|Центр синхронізації',()=>{d.close();System612.sync()});
 const feedback=E('div'),result=E('b'),versions=E('small');
 result.style.cssText='display:block;font:650 15px/1.4 system-ui';feedback.id='updateResult67';feedback.setAttribute('role','status');feedback.hidden=true;
 feedback.style.cssText='margin-top:8px;padding:10px 12px;border:1px solid var(--line);border-radius:14px;text-align:left;overflow-wrap:anywhere';
 versions.style.cssText='display:block;margin-top:5px;font:13px/1.5 system-ui;white-space:pre-line;color:var(--sub)';
 feedback.append(result,versions);
 const trigger=B(T('Sprawdź aktualizacje|Check for updates|Перевірити оновлення'),()=>{
 feedback.hidden=false;
 window.checkInPlace67?.();
 reflect();
 requestAnimationFrame(()=>{if(d.open)feedback.scrollIntoView({block:'nearest'})})
 },'verify67');
 d.append(trigger,feedback);
 function reflect(){
 const stateText=$('msg52')?.textContent||na;
 trigger.disabled=!!$('check52')?.disabled&&!!window.checkInPlace67;
 result.textContent=stateText;
 versions.textContent=[T('Aplikacja|App|Застосунок')+' · '+currentVersion,$('server66')?.textContent,$('last52')?.textContent].filter(Boolean).join('\n');
 const line=out.querySelector('[data-update67] b');if(line)line.textContent=stateText
 }
 const observer=new MutationObserver(reflect);
 observer.observe($('updates52'),{childList:true,subtree:true,attributes:true,attributeFilter:['disabled']});
 d.addEventListener('close',()=>observer.disconnect(),{once:true});
 reflect();
 add('Test powiadomienia lokalnego|Local notification test|Тест сповіщення',async()=>{
 if(window.Notification?.permission!=='granted')return show(T('Włącz powiadomienia pod dzwonkiem.|Enable notifications under the bell.|Увімкніть сповіщення під дзвіночком.'));
 const r=await navigator.serviceWorker.getRegistration();await r.showNotification('Fajranto',{body:T('Test lokalny · Powiadomienia|Local notification test|Локальна перевірка'),icon:'fajranto-180.png'});show(ok)
 });
 add('Test klucza urządzenia|Test passkey|Тест ключа доступу',()=>{if(!lockRecord?.bio)return show(T('Najpierw skonfiguruj klucz urządzenia.|Set up a passkey first.|Налаштуйте ключ доступу.'));d.close();$('prefs').close();$('nowLock').click()});
 add('Odśwież pliki aplikacji|Refresh app files|Оновити файли застосунку',async()=>{
 if(!navigator.onLine||!navigator.serviceWorker?.controller)throw Error();
 show('…');const mc=new MessageChannel();
 const success=await new Promise(resolve=>{const timer=setTimeout(()=>resolve(false),45000);mc.port1.onmessage=e=>{clearTimeout(timer);resolve(e.data)};navigator.serviceWorker.controller.postMessage({repair60:currentVersion},[mc.port2])});
 if(!success){log('FJR-107');throw Error()}show(T('Pliki pobrane. Otwórz ponownie aplikację.|Files refreshed. Reopen the app.|Файли оновлено. Відкрийте застосунок знову.'))
 });
 add('Przywróć wygląd · podgląd|Reset style · preview|Відновити вигляд · перегляд',()=>{d.close();$('studioBtn').click();$('reset32').click()});
 add('Tryb bezpieczny · przeładuj|Toggle safe mode · reload|Безпечний режим · перезапуск',()=>{if(!busy&&confirm(safeText+' · '+T('Przeładować aplikację?|Reload app?|Перезавантажити?')))toggleSafe()});
 const errors={'101':'JavaScript','102':'Promise','103':'IndexedDB','104':'Sync','105':'Data','106':'Push','107':'Cache','109':'Test'};
 d.append(history,desc,report);
 function prepare613(){
 report.value=['Fajranto '+currentVersion,out.innerText,...Performance69.metrics().slice(1).map(pair=>pair.join(' · ')),...get('errors',[]).map(x=>x.code+' '+dateStr(x.at))].join('\n');
 report.hidden=false
 }
 add('Przygotuj raport|Prepare report|Створити звіт',()=>{
 prepare613();report.focus();report.select()
 });
 add('Kopiuj raport|Copy report|Копіювати звіт',async()=>{prepare613();await navigator.clipboard.writeText(report.value);show(ok)});
 async function scan(){
 run.disabled=true;out.replaceChildren();let issues=0,advice=0;
 const row=(s,v,err=false)=>{if(err===true)issues++;if(err==='advice')advice++;line(out,T(s),v);out.lastElementChild.dataset.result612=err===true?'error':err==='advice'?'advice':v===ok?'ok':v===na||v===unavailable?'unknown':'info'};
 const unavailable=T('Niedostępne|Unavailable|Недоступно');
 try{
 row('Wersja|Version|Версія',currentVersion);
 row('System|System|Система',ios31()?'iOS':/Android/.test(navigator.userAgent)?'Android':navigator.platform);
 row('Tryb|Mode|Режим',safe?safeText:matchMedia('(display-mode:standalone)').matches||navigator.standalone?'PWA':'Web');
 row('Internet|Internet|Інтернет',navigator.onLine?'Online':'Offline',navigator.onLine?false:'advice');
 row('Konto|Account|Обліковий запис',ownerId?ok:T('Lokalnie|Local|Локально'));
 if(ownerId){
 const failed=conflictRow||state.base!==state.token||!navigator.onLine||fail41>0;
 row('Synchronizacja|Sync|Синхронізація',syncing?'…':failed?T('Do sprawdzenia|Check|Перевірити'):dateStr(get('sync')),conflictRow||fail41>0?true:failed?'advice':false);
 if(!navigator.onLine)row('Chmura|Cloud|Хмара',unavailable,'advice');else try{let timeout;const result=await Promise.race([api.auth.getUser(),new Promise(resolve=>timeout=setTimeout(()=>resolve(null),8000))]).finally(()=>clearTimeout(timeout));if(!result||result.error||result.data.user?.id!==ownerId)throw Error();row('Sesja potwierdzona|Session verified|Сесію підтверджено',ok)}catch{row('Chmura|Cloud|Хмара',unavailable,'advice')}
 }
 try{validate(state);row('Dane|Data|Дані',ok)}catch{row('Dane|Data|Дані','FJR-105',true);log('FJR-105')}
 try{
 const at=await new Promise((resolve,reject)=>{let time=0;const tx=db.transaction('data');const saved=tx.objectStore('data').get('all');saved.onsuccess=()=>{try{if(saved.result)validate(saved.result)}catch{tx.abort()}};for(let i=0;i<7;i++){const q=tx.objectStore('data').get('daily41-'+i);q.onsuccess=()=>{time=Math.max(time,q.result?.at||0)}}tx.oncomplete=()=>resolve(time);tx.onabort=reject;tx.onerror=reject});
 row('Pamięć lokalna|Local storage|Сховище',ok);row('Kopia dzienna|Daily backup|Денна копія',dateStr(at))
 }catch{row('Pamięć lokalna|Local storage|Сховище','FJR-103',true);log('FJR-103')}
 const size=await navigator.storage?.estimate?.().catch(()=>null);
 row('Pamięć witryny|Site storage|Пам’ять сайту',Number.isFinite(size?.usage)?(size.usage/1048576).toFixed(1)+' MB':unavailable);
 const reg=await navigator.serviceWorker?.getRegistration(),sub=await reg?.pushManager?.getSubscription().catch(()=>null);
 row('Powiadomienia|Notifications|Сповіщення',({denied:T('Zablokowane|Blocked|Заблоковані'),granted:ok,default:T('Brak zgody|Not granted|Без дозволу')})[window.Notification?.permission]||na,window.Notification?.permission==='granted'?false:'advice');
 row('Subskrypcja push|Push subscription|Підписка push',sub?ok:na,sub?false:'advice');
 row('Klucz urządzenia|Passkey|Ключ доступу',lockRecord?.bio?ok:na);
 row('Animacje|Motion|Рух',$('motion').selectedOptions[0]?.textContent||na);
 line(out,T('Tryb wydajności|Performance mode|Режим продуктивності'),Performance69.active());
 row('Aktualizacja|Update|Оновлення',$('msg52')?.textContent||na);out.lastElementChild.dataset.update67='';
 }catch{issues++;row('Kontrola niepełna|Incomplete check|Неповна перевірка',unavailable,true);log('FJR-109')}
 out.prepend(E('b','systemResult612',issues?warn+' '+T('Wymaga uwagi|Needs attention|Потребує уваги')+' · '+issues:advice?T('Zalecenia|Recommendations|Рекомендації')+' · '+advice:T('✓ Kontrole zakończone|✓ Checks complete|✓ Перевірки завершено')));
 history.replaceChildren(E('summary','',T('Historia błędów|Error history|Історія помилок')+' · '+get('errors',[]).length));
 for(const x of get('errors',[]))line(history,x.code+' '+errors[x.code.slice(-3)],dateStr(x.at));
 run.disabled=false
 }
 out.append(E('p','',T('Uruchom kontrolę, aby sprawdzić dane i połączenie. Raport nie zawiera wpisów ani tokenów.|Run checks to inspect data and connection. The report excludes entries and tokens.|Запустіть перевірку даних і підключення. Звіт не містить записів чи токенів.')));
}
return {refreshCloud222(value){saveGames222({...sunsetBadge222(value),seen:true});refreshGames222()},gamesMuted:()=>games222().muted,openArcade:arcadeHub675,openPets(){if(!pilot222()||busy||exiting||document.body.classList.contains('guarded')||document.querySelector('dialog[open]')||!window.Pets675)return false;arcadeHub675();window.Pets675.open(sheet);return !!document.getElementById('pets675')?.open},validPassport621,badgeRewards672,showLevel635,editNav:customNav,commitNav(a){if(a.nav613===undefined)return;if(!put('nav',a.nav613))return alert(bad);drawNav();if(page3!=='calendar'&&!this.navHas(page3))switch3('calendar')},place62,styleSets144,diagnose,dismiss61,log,drawNav,navHas:k=>{const n=currentNav();return n.pins.includes(k)||n.more.includes(k)},paint,profileButton,method,remember,batch,reset,synced,safe,plain,get dragging(){return !!drag?.active}}
})();

// Size each row span from the actual card height. Keep the saved DOM order.
(()=>{
 const cards=document.getElementById('cards'),wide=matchMedia('(min-width:620px)');
 if(!cards||!window.ResizeObserver)return;
 const watched=new Set(),pending=new Map();let frame=0;
 // Changing the grid span can resize neighbouring cards. Write once, outside measurement.
 function applyRows(){
  frame=0;
  if(wide.matches)for(const [el,rows] of pending){
   if(watched.has(el)&&el.parentNode===cards&&el.style.getPropertyValue('--rows68')!==rows)el.style.setProperty('--rows68',rows)
  }
  pending.clear()
 }
 const sizes=new ResizeObserver(entries=>{
  if(!wide.matches)return;
  for(const entry of entries){
   const el=entry.target,h=entry.borderBoxSize?.[0]?.blockSize||el.offsetHeight;
   if(h)pending.set(el,String(Math.ceil((h+16)/4)));else pending.delete(el)
  }
  if(pending.size&&!frame)frame=requestAnimationFrame(applyRows)
 });
 function observe(){
  const nodes=new Set(wide.matches?cards.children:[]);
  for(const el of watched)if(!nodes.has(el)){sizes.unobserve(el);watched.delete(el);pending.delete(el);el.style.removeProperty('--rows68')}
  for(const el of nodes)if(!watched.has(el)){watched.add(el);sizes.observe(el,{box:'border-box'})}
 }
 new MutationObserver(observe).observe(cards,{childList:true});
 wide.addEventListener('change',observe);observe()
})();
