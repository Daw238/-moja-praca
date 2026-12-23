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
function batch(r){
 if(editing||!chosen.size)return false;
 const w=Work30.work(),dates=[r.day,...[...chosen].filter(d=>d!==r.day)].sort(),used=new Set(state.rows.flatMap(x=>parts(x).map(p=>p.d)));
 const rows=dates.map((day,i)=>{
 const term=Payroll.term(w,day),fixed=Driver15.fixedDay(day)||term&&term.mode!=='hour';
 const rate=day===r.day?r.rate:fixed?0:term?.rate??r.rate;
 const x={...r,day,tip:day===r.day?r.tip:0,id:r.id+i,rate};
 if(parts(x).some(p=>used.has(p.d)||state.look.marks32?.[p.d]))throw Error(day+' · '+T('Dzień zajęty. Nic nie zapisano.|Occupied day. Nothing saved.|День зайнятий. Нічого не збережено.'));
 return x});
 const change={rows:state.rows.concat(rows),rate:$('rate').disabled||Payroll.term(w,r.day)?state.rate:r.rate};
 validate({...state,...change});
 if(confirm(T('Zapisać zmiany? |Save shifts? |Зберегти зміни? ')+dates.length+' × '+duration((r.b-r.a+1440)%1440)+'\n'+dates.join(', ')+'\n'+T('Napiwki tylko dla |Tips only for |Чайові тільки за ')+r.day))save(change,$('edit'),r.day);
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
cosmetics621.title.push(['pioneer634','Pionier|Pioneer|Піонер',2],['architect634','Architekt sukcesu|Success architect|Архітектор успіху',40]);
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
const cosmeticsFor621=k=>cosmetics621[k==='avatarFrame'?'frame':k];
function validPassport621(v){
 if(v===undefined)return true;
 return !!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>Object.hasOwn(defaults621,k))&&
 (v.nickname===undefined||typeof v.nickname==='string'&&v.nickname.length<=32&&!/[\x00-\x1f\x7f]/.test(v.nickname))&&
 ['avatar','frame','avatarFrame','skin','title','effect'].every(k=>v[k]===undefined||cosmeticsFor621(k).some(x=>x[0]===v[k]))&&
 (v.stats===undefined||Array.isArray(v.stats)&&v.stats.length===3&&new Set(v.stats).size===3&&v.stats.every(k=>Object.hasOwn(statNames621,k)))&&
 (v.pins===undefined||Array.isArray(v.pins)&&v.pins.length<=3&&new Set(v.pins).size===v.pins.length&&v.pins.every(i=>Number.isInteger(i)&&i>=0&&i<=75&&i!==38)))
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
const jewelAlias624={...Object.fromEntries(rewardPalettes634.map(([id,,,gem])=>[id,gem])),winter625:'diamond',spring625:'ruby',summer625:'gold',autumn625:'citrine',gem:'diamond',jade:'emerald',cosmic:'opal',champion:'citrine',night:'gold',aurora:'opal',horizon:'sapphire',nebula:'amethyst',victory:'opal'};
function jewel624(kind,id){
 if(!['avatar','avatarFrame','frame','skin'].includes(kind))return '';
 return jewelTypes624.includes(id)?id:jewelAlias624[id]||''
}
function jewelImage624(type,cls='jewelImage624'){
 const img=E('img',cls);img.src='gems624-'+type+'.webp';img.alt='';img.setAttribute('aria-hidden','true');img.decoding='async';return img
}
const sets624=[
 ['Sapphire Horizon','sapphire','sapphire','horizon'],['Royal Nebula','amethyst','amethyst','nebula'],
 ['Emerald Vault','emerald','emerald','emerald'],['Ruby Sovereign','ruby','ruby','ruby'],
 ['Citrine Majesty','citrine','citrine','citrine'],['Diamond Royale','diamond','diamond','diamond'],
 ['Obsidian Crown','obsidian','obsidian','obsidian'],['Opal Spectrum','opal','opal','opal']
];
function setItems624(set){return {avatar:set[1],frame:set[2],avatarFrame:set[2],skin:set[3],...(set[4]?{title:set[4]}:{})}}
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
 top.append(brand,frameJewel||skinJewel?jewelImage624(frameJewel||skinJewel,'passportSeal624'):logo);
 const foil=E('span','passportFoil622');foil.setAttribute('aria-hidden','true');if(skinJewel)foil.append(jewelImage624(skinJewel,'passportSkinJewel624'));const level=E('span','passportLevel622');level.append(E('small','','LVL'),E('b','',String(p.level)));
 const who=E('span','passportWho621'),avatar=E('span','passportAvatar621');avatar.dataset.frame=v.avatarFrame;
 const nickname=v.nickname.trim()||T('Mój profil|My profile|Мій профіль');
 if(v.avatar==='logo'){const img=E('img');img.src='fajranto-180.png';img.alt='';avatar.append(img)}
 else if(avatarJewel)avatar.append(jewelImage624(avatarJewel,'passportAvatarJewel624'));
 else avatar.textContent=v.avatar==='initial'?Array.from(nickname).slice(0,2).join('').toLocaleUpperCase(appLang312):({sun:'☀',moon:'☾',gem:'◆',crown:'♛'})[v.avatar];
 const identity=E('span','passportIdentity621'),title=v.title==='auto'?rank621(p.level):cosmeticName621(cosmetics621.title.find(i=>i[0]===v.title)[1]);
 identity.append(E('strong','',nickname),E('span','passportRank621',T('Poziom |Level |Рівень ')+p.level+' · '+title));const mount=E('span','passportAvatarMount624');mount.append(avatar);const avatarFrameJewel=jewel624('avatarFrame',v.avatarFrame);if(avatarFrameJewel)mount.append(jewelImage624(avatarFrameJewel,'passportAvatarStud624'));who.append(mount,identity,level);
 const xp=E('span','passportXP621'),bar=E('span','passportBar621'),fill=E('span');bar.setAttribute('role','progressbar');bar.setAttribute('aria-label',T('Postęp poziomu|Level progress|Прогрес рівня'));bar.setAttribute('aria-valuemin','0');bar.setAttribute('aria-valuemax','100');
 const percent=p.span?Math.max(0,Math.min(100,Math.round(p.into/p.span*100))):100;bar.setAttribute('aria-valuenow',String(percent));fill.style.width=percent+'%';bar.append(fill);
 xp.append(E('b','',p.xp.toLocaleString(appLang312)+' XP'),E('span','',p.span?T('Do następnego: |To next: |До наступного: ')+(p.next-p.xp)+' XP':T('Maks. poziom|Max level|Макс. рівень')));
 const grid=E('span','passportStats621'),statsValues=values||statValues627(p,d);
 for(const k of preview?Array.from({length:3},(_,i)=>v.stats[i]):v.stats)grid.append(statTile627(k,statsValues))
 card.append(foil,top,who,xp,bar,grid);
 if(frameJewel){const studs=E('span','passportStuds624');studs.setAttribute('aria-hidden','true');for(let i=0;i<4;i++)studs.append(jewelImage624(frameJewel,'passportStud624'));card.append(studs)}
 if(['dust','prism','royalflare','comet634','polar634'].includes(v.effect)&&animate){const fx=E('span','passportJewelFx624');fx.setAttribute('aria-hidden','true');fx.dataset.effect=v.effect;card.append(fx)}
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
 const gem=jewel624(k,id);
 if(gem)sample.append(jewelImage624(gem));
 else if(k==='avatar'&&id==='logo'){const img=E('img','studioLogo627');img.src='fajranto-180.png';img.alt='';sample.append(img)}
 else if(k==='avatar')sample.textContent=id==='initial'?Array.from(draft.nickname.trim()||T('Mój profil|My profile|Мій профіль')).slice(0,2).join('').toLocaleUpperCase(appLang312):({sun:'☀',moon:'☾'})[id]||'✦';
 else if(k==='title')sample.append(jewelImage624(id==='auto'?'crown':id.endsWith('625')?jewelAlias624[id]:'gold'));
 else if(k==='effect'){
  if(['dust','prism','royalflare','comet634','polar634'].includes(id))sample.append(jewelImage624(id==='dust'?'diamond':id==='prism'?'opal':id==='comet634'?'sapphire':id==='polar634'?'emerald':'citrine'));
  else sample.textContent=({none:'—',shine:'✧',pulse:'◉',stars:'✦ ✧ ✦'})[id]||'✦'
 }else if(k==='skin'&&id==='theme')sample.append(E('span','studioThemeSwatch627'),E('span','studioThemeSwatch627'));
 return sample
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
 const total=collectionTotal623(),previewHead=E('div','studioPreviewHead627');previewHead.append(E('b','',T('Podgląd na żywo|Live preview|Живий перегляд')),E('small','',collectionCount621(p,d)+' / '+total+' '+T('wariantów|variants|варіантів')));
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
 editor.append(nameLabel,E('h3','',T('Personalizacja|Customization|Персоналізація')),categories,gallery);
 layout.append(previewPane,editor);dlg.append(layout,footer);
 let category=initialCategory,filter='all',syncGallery=()=>{},categoryTiles=new Map(),previewSignature='';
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
  const b=B('',()=>{resetPreviewJump633();category=k;filter='all';render();update();gallery.scrollIntoView?.({block:'start'})}),art=E('span','studioCurrentArt627'),value=E('small','studioCurrentValue627');
  b.classList.add('studioCategory627');b.dataset.category627=k;b.setAttribute('aria-controls','studioGallery627');b.append(art,E('b','',T(label)),value);categories.append(b);categoryTiles.set(k,{b,art,value})
 }
 const filterLabels=[['all','Wszystkie|All|Усі'],['unlocked','Zdobyte|Unlocked|Здобуті'],['locked','Zablokowane|Locked|Заблоковані'],['season','Sezonowe|Seasonal|Сезонні']];
 function render(){
  galleryTitle.textContent=T(studioFields627.find(([k])=>k===category)[1]);galleryBody.replaceChildren();filterBar.replaceChildren();syncGallery=()=>{};
  filterBar.hidden=category==='stats'||category==='pins';
  if(category==='stats')return drawStats();
  if(category==='pins')return drawPins();
  const isSet=category==='sets',kind=category;
  const items=isSet?[...sets624,...seasonSets625].map(set=>({id:set[0],name:set[0],set,unlocked:setUnlocked624(set,p,d),season:!!set[5]})):cosmeticsFor621(kind).map(item=>({id:item[0],name:cosmeticName621(item[1]),item,unlocked:unlocked621(item,p,d),season:item[3]==='season625'}));
  const matches=(item,f)=>f==='all'||f==='unlocked'&&item.unlocked||f==='locked'&&!item.unlocked||f==='season'&&item.season;
  for(const [key,label] of filterLabels){
   const b=B(T(label)+' · '+items.filter(i=>matches(i,key)).length,()=>{filter=key;render()});b.dataset.filter627=key;b.setAttribute('aria-pressed',String(filter===key));filterBar.append(b)
  }
  const grid=E('div','passportCosGrid622'),buttons=[];galleryBody.append(grid);
  for(const entry of items.filter(i=>matches(i,filter))){
   const b=B('',()=>{if(!entry.unlocked)return;if(isSet)Object.assign(draft,setItems624(entry.set));else draft[kind]=entry.id;update()});
   b.classList.add('passportCos622');b.dataset.choice627=entry.id;b.disabled=!entry.unlocked;
   const sample=studioSample627(isSet?'skin':kind,isSet?entry.set[3]:entry.id,draft);
   if(isSet)sample.classList.add('jewelSet624');
   const stateText=E('small','studioChoiceState627');
   b.append(sample,E('b','',entry.name),stateText);grid.append(b);buttons.push({b,stateText,entry})
  }
  if(!buttons.length)galleryBody.append(E('p','studioEmpty627',T('Brak wariantów w tym filtrze.|No variants in this filter.|Немає варіантів за цим фільтром.')));
  syncGallery=()=>{for(const {b,stateText,entry} of buttons){
   const active=isSet?Object.entries(setItems624(entry.set)).every(([k,id])=>draft[k]===id):draft[kind]===entry.id;
   b.setAttribute('aria-pressed',String(active));stateText.textContent=active?T('✓ Wybrany|✓ Selected|✓ Обрано'):entry.unlocked?(entry.season?T('Sezonowy · dostępny|Seasonal · unlocked|Сезонний · доступний'):T('Dostępny|Unlocked|Доступний')):'🔒 '+(isSet?T('Odblokuj wszystkie elementy|Unlock all items|Відкрий усі елементи'):requirement621(entry.item))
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
 dlg.append(E('p','rewardPreviewNote634',rewardKind634(row.kind)+' · '+requirement621(row.item)),card621({...v,[row.kind]:row.item[0]},p,d,{animate:true,preview:true}));
 dlg.append(E('p','',row.unlocked?T('Odblokowano. Możesz wybrać ten wygląd w kolekcji.|Unlocked. Choose this look in the collection.|Відкрито. Обери цей вигляд у колекції.'):T('Tylko podgląd. Nagroda stanie się dostępna po spełnieniu warunku.|Preview only. Earn the reward to use it.|Лише перегляд. Нагорода доступна після виконання умови.')));
 if(row.unlocked)dlg.append(B(T('Wypróbuj w kolekcji|Try in collection|Спробуй у колекції'),()=>{if(!document.getElementById('collection621')?.open)collectionPassport621(row.kind,row.item[0])}));
 dlg.append(B(T('Wróć do nagród|Back to rewards|Назад до нагород'),()=>dlg.close()));window.Energy41?.queue()
}
// The presentation tier follows crossed milestones, including skipped levels in a single save.
function levelExperience635(from,to,p,d){
 const milestone=[10,25,50,75,100].filter(n=>n>from&&n<=to).at(-1)||0;
 const tier=milestone===100?5:milestone===75?4:milestone===50?3:milestone===25?2:milestone===10?1:0;
 const rewards=rewardCatalog634(p,d).milestones.filter(m=>m.level>from&&m.level<=to).flatMap(m=>m.items.filter(x=>x.unlocked).map(row=>({...row,level:m.level})));
 return {from,to,milestone,tier,rewards}
}
function showLevel635(from,to){
 if(busy||exiting||document.hidden||document.body.classList.contains('guarded')||document.querySelector('dialog[open]'))return false;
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
  b.append(art,E('b','',cosmeticName621(row.item[1])),E('small','',rewardKind634(row.kind)),E('small','rewardLock634',row.unlocked?T('✓ Zdobyto|✓ Earned|✓ Здобуто'):T('🔒 Podgląd|🔒 Preview|🔒 Перегляд')));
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
   for(const [key,items] of groups){const block=E('section','rewardMilestone634');block.append(E('h3','',T(names[key])));const grid=E('div','rewardGrid634');for(const row of items){const b=tile(row);b.append(E('small','rewardRequirement634',requirement621(row.item)));grid.append(b)}block.append(grid);content.append(block);shown++}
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
function workSummary621(profiles){
 let first='',minutes=0,longest=0,shifts=0;const daySet=new Set();
 for(const rows of profiles)for(const r of rows){const n=(r.b-r.a+1440)%1440;shifts++;minutes+=n;longest=Math.max(longest,n);if(!first||r.day<first)first=r.day;daySet.add(r.day);if(r.b<r.a&&r.b>0)daySet.add(move(r.day,1))}
 return {first,minutes,longest,shifts,days:daySet.size}
}
function passport(){
 if(document.getElementById('passport60')?.open||document.body.classList.contains('guarded')||busy||exiting)return;
 const d=sheet('Fajranto Passport','passport60');drawPassport625(d)
}
function drawPassport625(d){
 const {p,d:daily,v}=currentPassport621(),z=B01.progress40(),rows=state.rows;
 d.append(card621(v,p,daily,{animate:true}));
 const logoTap=B('',()=>B01.logoTap621(),'passportLogo621'),logo=E('img');logo.src='fajranto-180.png';logo.alt='';logoTap.append(logo);logoTap.setAttribute('aria-label','Fajranto');d.querySelector('.head60')?.prepend(logoTap);
 const tools=E('div','passportActions621');
 const actionTile=(icon,title,sub,fn)=>{const b=B('',fn);b.append(E('span','passportActionIcon622',icon),E('b','',T(title)),E('small','',sub));return b};
 const upcoming=rewardCatalog634(p,daily).next;
 tools.append(actionTile('◆','Centrum nagród|Reward Center|Центр нагород',upcoming?T('Następny próg · LVL |Next reward · LVL |Наступна нагорода · LVL ')+upcoming.level:T('Wszystkie poziomy zdobyte|All level rewards earned|Усі рівні здобуто'),()=>passportChild625(d,'rewardCenter634',rewardsPassport634)),actionTile('✧','Kolekcja i wygląd|Collection & appearance|Колекція й вигляд',collectionCount621(p,daily)+' / '+collectionTotal623(),()=>passportChild625(d,'collection621',collectionPassport621)),
 actionTile('☀','Codzienne nagrody|Daily rewards|Щоденні нагороди',String(daily.current)+' · '+T('Seria dni|Day streak|Серія днів'),()=>passportChild625(d,'daily619',()=>B01.showDaily619(true,true))),
 actionTile('♜','Osiągnięcia|Achievements|Досягнення',p.count+' / '+p.total,()=>passportChild625(d,'album01',()=>B01.openAlbum())),
 actionTile('⚡','Wyzwania|Challenges|Виклики',(p.challenges?.current.filter(c=>c.done).length||0)+' / 6',()=>passportChild625(d,'challenges623',challengesPassport623)),
 actionTile('✦','Sezony|Seasons|Сезони',(p.seasons?.unlocked.length||0)+' / 4',()=>passportChild625(d,'seasons625',seasonsPassport625)));d.append(tools);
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
 const xp=E('details','xp618');xp.append(E('summary','',T('Historia XP|XP history|Історія XP')));
 xp.append(E('p','',T('Odznaki: dotychczasowe 100 XP, nowe 25–750 XP · pierwsza aktywność dnia: 10 XP · pierwszy zapis nowej zmiany tego dnia: 15 XP · pierwszy nowy wpis z napiwkiem: 5 XP · każde 7 dni serii: 100 XP.|Badges: legacy 100 XP, new 25–750 XP · first daily activity: 10 XP · first new shift logged that day: 15 XP · first new entry with a tip: 5 XP · every 7 consecutive days: 100 XP.|Відзнаки: старі 100 XP, нові 25–750 XP · перша активність дня: 10 XP · перша нова зміна дня: 15 XP · перший новий запис з чайовими: 5 XP · кожні 7 днів поспіль: 100 XP.')));
 xp.append(E('p','',T('Wyzwania tygodniowe i miesięczne: dodatkowe 50–300 XP za każde ukończone wyzwanie.|Weekly and monthly challenges: extra 50–300 XP per completed challenge.|Тижневі й місячні виклики: додатково 50–300 XP за кожен виконаний виклик.')));
 xp.append(E('p','',T('Sezony: 250 XP za ukończenie wydarzenia.|Seasons: 250 XP per completed event.|Сезони: 250 XP за завершену подію.')));
 xp.append(E('small','',T('Ostatnie 30 dni z nagrodami. Punkty za aktywność liczymy od 0.6.18 Beta.|Last 30 rewarded dates. Activity XP starts with 0.6.18 Beta.|Останні 30 дат з нагородами. XP за активність з 0.6.18 Beta.')));
 xp.ontoggle=()=>{if(!xp.open||xp.dataset.loaded)return;xp.dataset.loaded='1';
 for(const {day,items} of B01.history618()){
  xp.append(E('h4','',fmt(day)));for(const item of items)line(xp,item.label,'+'+item.xp+' XP')
 }};
 d.append(xp);

}
const bar=document.querySelector('.tabs26'),main=document.querySelector('main'),navTitle=T('Dostosuj nawigację|Customize navigation|Налаштувати навігацію');
const original=['calendar','stats','goals','math'],icons={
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
const names={passport:'Passport',arcade:'Arcade',trophy:T('Odznaki|Badges|Нагороди'),diag:T('Diagnostyka|Diagnostics|Перевірка'),style:T('Wygląd|Style|Вигляд'),prefs:T('Ustawienia|Settings|Опції'),work:T('Praca|Work|Робота'),bell:T('Alarmy|Alerts|Сповіщення'),food:T('Dowozy|Food|Доставка'),driver:T('Kierowca|Driver|Водій')};
for(const k of original)names[k]=$(k+'Btn').textContent.trim();
const all=[...original,...Object.keys(icons)];
const veil=E('div','veil60'),tray=E('div','tray60'),menu=E('div','menu60'),addLogo626=$('add');
tray.append(menu);bar.before(veil);bar.append(tray);
let opened=false,drawerStage626=0;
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
 const {cap,stops}=drawerGeometry628(menu.scrollHeight,bar.getBoundingClientRect().top,addLogo626.offsetTop,addLogo626.offsetHeight,safeTop);
 bar.style.setProperty('--drawerCap628',cap+'px');return stops
}
function renderDrawer626(height){
 bar.style.setProperty('--drawerLift628',Math.max(0,height)+'px')
}
function expand(v){
 if(v)hideHint33();
 opened=!!v;drawerStage626=v===2?2:v?1:0;
 menuHint629.textContent=opened?T('Zwiń ↓|Close ↓|Згорнути ↓'):T('Menu ↑|Menu ↑|Меню ↑');
 const stops=getDrawerStops626();if(opened&&stops[1]===stops[2])drawerStage626=2;
 veil.hidden=!v;menu.inert=!v;menu.setAttribute('aria-hidden',String(!v));addLogo626.setAttribute('aria-expanded',String(!!v));tray.classList.toggle('open60',!!v);tray.dataset.stage626=String(drawerStage626);
 if(!v)menu.scrollTop=0;renderDrawer626(stops[drawerStage626]);window.Energy41?.queue()
}
veil.onclick=()=>expand(false);expand(false);
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&opened)expand(false)});
addLogo626.addEventListener('keydown',e=>{
 if(e.key==='ArrowUp'||e.key==='ArrowDown'){e.preventDefault();const stops=getDrawerStops626();expand(e.key==='ArrowDown'&&drawerStage626===2&&stops[1]===stops[2]?0:Math.max(0,Math.min(2,drawerStage626+(e.key==='ArrowUp'?1:-1))))}
});
function arcadeCard636(drawer=false){
 const card=drawer?B('',()=>action('arcade'),'drawerArcade636'):E('div');
 card.classList.add('arcadeFeature636');
 card.append(E('span','arcadeBrand636','FAJRANTO ARCADE'),E('strong','arcadeGame636','Drag Racing'),E('small','arcadeSub636',T('Drag 402 m · Garaż|Drag 402 m · Garage|Дрег 402 м · Гараж')),E('small','arcadeState636',drawer?T('Zagraj w demo ›|Play demo ›|Грати в демо ›'):T('Demo techniczne|Tech demo|Технічне демо')));
 return card
}
let frwEngine639=null;
function loadFrw639(){
 if(window.FDR641)return Promise.resolve(window.FDR641);
 if(frwEngine639)return frwEngine639;
 frwEngine639=new Promise((resolve,reject)=>{
  const script=E('script');script.src='fdr641.js';script.async=true;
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
// FDR is isolated in the existing modal stack. No economy writes in this demo.
function arcadeCenter639(){
 const d=sheet('Fajranto Drag Racing','arcade60'),host=E('div','frwHost639'),catalog=frwCatalog639();
 const head=d.firstElementChild,brand=head.firstElementChild;
 brand.replaceChildren(E('span','frwBrand639','FAJRANTO'),E('span','frwWord639','DRAG RACING'));
 const back=B('‹',()=>show('home'),'frwBack639');back.hidden=true;back.setAttribute('aria-label',T('Wróć do menu FDR|Back to FDR menu|Назад до меню FDR'));head.insertBefore(back,brand);
 let epoch=0,game=null,page='',fullElement=null,disposeViewport=null,quality=get('frwQuality639', 'balanced'),soundOn=get('fdrSound641',true)!==false;
 if(!['eco','balanced','ultra'].includes(quality))quality='balanced';
 d.append(host);
 const nativeFullElement=()=>document.fullscreenElement||document.webkitFullscreenElement;
 function exitNative(el){if(!el||nativeFullElement()!==el)return;try{window.screen?.orientation?.unlock()}catch{}try{const fn=document.exitFullscreen||document.webkitExitFullscreen;Promise.resolve(fn?.call(document)).catch(()=>{})}catch{}}
 function dispose(){epoch++;disposeViewport?.();disposeViewport=null;if(game){game.dispose();game=null}if(fullElement){const el=fullElement;fullElement=null;exitNative(el)}}
 d.addEventListener('close',dispose,{once:true});
 d.addEventListener('cancel',e=>{if(page==='home')return;e.preventDefault();show('home')});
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
  b.dataset.frwPage=k;b.dataset.tone=tone;b.style.setProperty('--frw-art','url("'+art+'")');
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
  const panel=E('section','frwPreview639'),[id,title,sub,desc,art,tone]=entry;panel.dataset.tone=tone;panel.style.setProperty('--frw-art','url("'+art+'")');
  panel.append(E('span','frwTileState639',T('W przygotowaniu|In development|У розробці')),E('h2','',title),E('p','',desc));
  host.append(panel,button(T('Zagraj w dostępne demo|Play the available demo|Грати в доступне демо'),()=>show('race'),'frwPrimary639'),nav())
 }
 function settings(){
  const panel=E('section','frwSettings639');panel.append(E('h2','',T('Grafika i sterowanie|Graphics and controls|Графіка й керування')),qualityControl(),E('p','',T('Eco celuje w 30 FPS. Balanced i Ultra celują w 60 FPS z różną rozdzielczością. Faktyczna płynność zależy od sprzętu.|Eco targets 30 FPS. Balanced and Ultra target 60 FPS at different resolutions. Actual performance depends on the device.|Eco націлений на 30 FPS. Balanced і Ultra — на 60 FPS із різною роздільністю. Плавність залежить від пристрою.')),E('p','',T('Klawiatura: W – gaz, S – hamulec, E/Q – biegi, spacja – nitro. Dotyk: pedały i łopatki. Demo nie przyznaje waluty ani XP.|Keyboard: W – gas, S – brake, E/Q – shift, Space – nitro. Touch: pedals and paddles. No currency or XP in the demo.|Клавіатура: W – газ, S – гальмо, E/Q – передачі, пробіл – нітро. Дотик: педалі й пелюстки. Без валюти чи XP у демо.')));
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
  // The host (not the dialog itself) may enter native fullscreen. On iPhone,
  // use the actual visual viewport and rotate the landscape game inside it.
  let requesting=false;
  const fullRequest=host.requestFullscreen||host.webkitRequestFullscreen;
  const full=button('⛶',()=>{if(nativeFullElement()===host){exitNative(host);return}enterFull()},'fdrExit640');
  const soundButton=button('♪',()=>{soundOn=!soundOn;put('fdrSound641',soundOn);game?.setSound?.(soundOn);setSoundLabel()},'fdrExit640');
  function setSoundLabel(){
   soundButton.textContent=soundOn?'♪':'♪̸';soundButton.setAttribute('aria-pressed',String(soundOn));
   soundButton.setAttribute('aria-label',soundOn?T('Wycisz dźwięk|Mute sound|Вимкнути звук'):T('Włącz dźwięk|Enable sound|Увімкнути звук'));
  }
  setSoundLabel();
  full.hidden=!fullRequest||document.fullscreenEnabled===false&&document.webkitFullscreenEnabled!==true;
  function refreshFull(){
   const native=nativeFullElement()===host;full.textContent=native?'↙':'⛶';full.setAttribute('aria-label',native?T('Zakończ pełny ekran|Exit fullscreen|Вийти з повного екрана'):T('Pełny ekran|Full screen|На весь екран'));
  }
  function enterFull(){
   if(full.hidden||requesting||nativeFullElement()===host)return;
   requesting=true;fullElement=host;
   try{const result=fullRequest.call(host);updateViewport();Promise.resolve(result).then(()=>{
    if(token!==epoch){if(fullElement!==host)exitNative(host);return}
    if(nativeFullElement()===host)try{window.screen?.orientation?.lock?.('landscape')?.catch(()=>{})}catch{}
   }).catch(()=>{if(token===epoch&&fullElement===host&&nativeFullElement()!==host)fullElement=null}).finally(()=>{requesting=false;if(token===epoch){refreshFull();updateViewport()}})}
   catch{requesting=false;if(fullElement===host)fullElement=null;updateViewport()}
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
   if(token!==epoch||!d.open)return;
   const v=window.visualViewport,native=nativeFullElement()===host;
   const w=native?host.clientWidth:(v?.width||window.innerWidth),h=native?host.clientHeight:(v?.height||window.innerHeight);
   if(w>0&&h>0){
    d.style.setProperty('--fdr-vw',Math.floor(w)+'px');d.style.setProperty('--fdr-vh',Math.floor(h)+'px');
    d.style.setProperty('--fdr-vx',Math.round(native?0:v?.offsetLeft||0)+'px');d.style.setProperty('--fdr-vy',Math.round(native?0:v?.offsetTop||0)+'px');
    stage.dataset.fdrRotated=String(w<h&&w<=900);
   }
   game?.refreshView?.();
  }
  function fullscreenView(){refreshFull();updateViewport()}
  const viewportListeners=[[window,'resize',updateViewport],[window,'orientationchange',updateViewport],[window.visualViewport,'resize',updateViewport],[window.visualViewport,'scroll',updateViewport],[document,'fullscreenchange',fullscreenView],[document,'webkitfullscreenchange',fullscreenView]];
  for(const [target,event,fn] of viewportListeners)target?.addEventListener?.(event,fn);
  disposeViewport=()=>{for(const [target,event,fn] of viewportListeners)target?.removeEventListener?.(event,fn)};
  updateViewport();enterFull();
  function showOverlay(title,body,label,fn){overlay.hidden=false;message.textContent=title;details.textContent=body;actionBtn.hidden=!fn;actionBtn.textContent=label||'';actionBtn.onclick=fn||(()=>{})}
  function ready(){pause.disabled=true;cue.textContent='';showOverlay(T('402 M · Gotowy do wyścigu?|402 M · Ready to race?|402 М · Готові до перегонів?'),T('Ułóż telefon poziomo. Przytrzymaj gaz przy odliczaniu, zmieniaj biegi na zielonym polu. W/S · E/Q · Space.|Hold the phone sideways. Hold gas at countdown and shift in the green zone. W/S · E/Q · Space.|Тримайте телефон горизонтально. Утримуйте газ під час відліку, перемикайте передачі в зеленій зоні. W/S · E/Q · Space.'),T('Start wyścigu|Start race|Почати перегони'),()=>{overlay.hidden=true;pause.disabled=false;game?.start();actionBtn.blur?.()})}
  function fail(){if(token!==epoch||!d.open)return;if(game){game.dispose();game=null}pause.disabled=true;showOverlay(T('Nie udało się uruchomić gry|Could not start the game|Не вдалося запустити гру'),T('Sprawdź połączenie lub spróbuj ponownie.|Check your connection or try again.|Перевірте з’єднання або спробуйте ще раз.'),T('Spróbuj ponownie|Retry|Повторити'),()=>show('race'))}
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
   if(token!==epoch||!d.open||!stage.isConnected)return;
   game=api.mount({canvas,stage,preset:quality,sound:soundOn,isActive:()=>d.open&&!document.body.classList.contains('guarded')&&(!window.Modal616?.top()||window.Modal616.top()===d),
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
function action(k){
 expand(false);
 if(original.includes(k))return switch3(k);
 if(k==='passport')return passport();
 if(k==='arcade')return arcadeCenter639()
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
 if(x)return drawerNav637(x);
 return defaultNav613()
}
function defaultNav613(a){
 return {pins:original.filter(k=>k==='calendar'||(a?a.u.on.includes(k):active3(k))),more:['arcade']}
}
// Ignore the retired drawer link even in older saved layouts, without rewriting stored data.
function drawerNav637(nav){
 return {...nav,more:nav.more.filter(k=>k!=='passport')}
}
function drawerLinks636(pins,more,page){
 const links=more.filter(k=>k!=='passport'&&k!=='arcade');
 if(!pins.includes('calendar')&&!more.includes('calendar')&&page!=='calendar')links.unshift('calendar');
 return links
}
let nav69='';
function drawNav(){
 const {pins,more}=currentNav(),signature=JSON.stringify([pins,more,page3]);
 if(nav69===signature){for(const k of original)$(k+'Btn').hidden=!pins.includes(k);if(opened&&!swipe)renderDrawer626(getDrawerStops626()[drawerStage626]);return}nav69=signature;
 bar.querySelectorAll(':scope > [data-link]').forEach(x=>x.remove());menu.replaceChildren();
 for(const k of original)$(k+'Btn').hidden=!pins.includes(k);
 pins.forEach((k,i)=>{const b=original.includes(k)?$(k+'Btn'):navBtn(k);b.style.order=i<Math.ceil(pins.length/2)?i:i+4;b.style.gridColumn=String(i<Math.ceil(pins.length/2)?i+3-Math.ceil(pins.length/2):i+4-Math.ceil(pins.length/2));if(!b.parentNode)bar.append(b)});
 $('add').style.order=4;
 if(more.includes('arcade'))menu.append(arcadeCard636(true));
 const shortcuts=drawerLinks636(pins,more,page3);
 if(shortcuts.length){const grid=E('div','gridNav60');shortcuts.forEach(k=>grid.append(navBtn(k)));menu.append(E('h4','drawerShortcuts636',T('Twoje skróty|Your shortcuts|Ваші ярлики')),grid)}
 menu.append(B(navTitle,()=>{expand(false);customNav()},'navEdit60'));expand(false)
}
let swipe,swallow=0;
function startDrawer626(e){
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
window.addEventListener('resize',()=>{if(opened&&!swipe)renderDrawer626(getDrawerStops626()[drawerStage626])});
const motion61=()=>!reduced.matches&&document.body.dataset.motion!=='0'&&!safe;
function flip61(nodes,change){
 const pos=new Map(nodes.map(n=>[n,n.getBoundingClientRect()]));change();
 if(!motion61())return;
 for(const n of nodes){
 const from=pos.get(n);n.flip61?.cancel();const to=n.getBoundingClientRect();
 const x=from.left-to.left,y=from.top-to.top;
 if(Math.abs(x)+Math.abs(y)>1)n.flip61=n.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'translate(0,0)'}],{duration:195,easing:'cubic-bezier(.2,.8,.25,1)'})
 }
}
function customNav(draft=null){
 const d=sheet(navTitle,'customNav60'),{pins,more}=structuredClone(drawerNav637(draft?.nav613===undefined?currentNav():draft.nav613??defaultNav613(draft))),groups=[pins,more,all.filter(k=>!pins.includes(k)&&!more.includes(k))];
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
 stopDrag();const touch=layoutTouch631.matches;editingLayout626=!!on&&!safe&&!touch;layoutEdit626.hidden=safe||touch;root.classList.toggle('editing626',editingLayout626);
 layoutEdit626.textContent=editingLayout626?T('✓ Zakończ edycję układu|✓ Done editing layout|✓ Завершити редагування'):T('⠿ Edytuj układ kafelków|⠿ Edit card layout|⠿ Редагувати картки');
 layoutEdit626.setAttribute('aria-pressed',String(editingLayout626));layoutHint626.hidden=safe||(!touch&&!editingLayout626);layoutHint626.classList.toggle('touchHint631',touch);
 layoutHint626.textContent=touch?T('Przytrzymaj i przesuń kafelki. Układ zapisuje się automatycznie.|Hold and drag cards. The layout is saved automatically.|Утримуйте й перетягуйте картки. Розкладка зберігається автоматично.'):T('Przeciągnij kafelki w nowe miejsce. Każde przesunięcie zapisuje układ. Kliknij Zakończ, aby wrócić do normalnego używania.|Drag cards to a new spot. Each move saves the layout. Click Done to use the cards normally.|Перетягуйте картки на нові місця. Кожне переміщення зберігає розкладку. Натисніть Завершити для звичайного користування.');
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
function place62(){
 const byKey=new Map(),add=[];
 for(const [k,id] of Object.entries(extras)){
 const n=$(id);if(!n)continue;n.dataset.tile40=k;
 if(n.parentNode!==root)root.append(n);
 if(!n.hidden){byKey.set(k,n);add.push(k)}
 }
 const base=[];
 for(const n of root.children){const k=n.dataset.tile40;if(k&&!n.hidden&&!(k in extras)){base.push(k);byKey.set(k,n)}}
 const order=Desk40.arrange62(base,ui3().desk40,add);
 let next=null;
 for(const k of order.reverse()){
 const el=byKey.get(k);
 if(k in extras)root.insertBefore(el,next);
 next=el
 }
}
function paint(){
 hints61();
 stopDrag();drawNav();
 for(const n of root.querySelectorAll('.extra3'))n.dataset.tile40=n.dataset.key40;
 place62();
 addCard.hidden=safe;setLayoutEdit626(editingLayout626);
 $('exitSafe60').hidden=!safe;
}
function activateDrag626(g){
 if(drag!==g||busy||document.hidden||document.querySelector('dialog[open]')||Math.abs(scrollY-g.sy)>2)return stopDrag();
 g.active=true;g.tx=g.ty=0;g.orig=Array.from(root.children);g.base=g.n.getBoundingClientRect();dismiss61('cards');g.n.classList.add('lift60');trash.hidden=false;expand(false);
 if(g.touch&&!reduced.matches&&document.body.dataset.motion!=='0')try{navigator.vibrate?.(8)}catch{}
}
function begin(e,p){
 if(safe||busy||drag||document.querySelector('dialog[open]'))return;
 const n=e.target.closest('[data-tile40]');if(!n||n.parentNode!==root||e.target.closest('input,select,textarea,a'))return;
 const instant=editingLayout626&&e.pointerType!=='touch'&&e.type==='pointerdown';
 const g=drag={n,x:p.clientX,y:p.clientY,sy:scrollY,rev:state.rev,instant,touch:e.type==='touchstart'||e.pointerType==='touch',pointerId:e.pointerId};
 if(instant){if(e.cancelable)e.preventDefault();return}
 g.timer=setTimeout(()=>activateDrag626(g),600)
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
 const r=trash.getBoundingClientRect();g.remove=p.clientX>=r.left&&p.clientX<=r.right&&p.clientY>=r.top&&p.clientY<=r.bottom;
 trash.classList.toggle('hot60',g.remove);
 if(!g.moved)return;
 if(!g.remove){
 if(!g.auto626&&edge626(p.clientY))g.auto626=requestAnimationFrame(()=>autoScroll626(g));
 if(!edge626(p.clientY)&&g.auto626){cancelAnimationFrame(g.auto626);g.auto626=0}
 const dest=document.elementFromPoint(p.clientX,p.clientY)?.closest('[data-tile40]');
 if(dest&&dest!==g.n&&dest.parentNode===root){
 const a=visible(),from=a.indexOf(g.n),to=a.indexOf(dest),dir=Math.sign(to-from);
 const delta=g.last?Math.hypot(p.clientX-g.last.x,p.clientY-g.last.y,scrollY-g.last.scroll):100;
 const forward=!g.last||dir===g.last.dir||dir*(p.clientY-g.last.y+scrollY-g.last.scroll)>12||Math.abs(p.clientX-g.last.x)>30;
 if(from>=0&&to>=0&&delta>13&&forward){
 g.last={x:p.clientX,y:p.clientY,dir,scroll:scrollY};g.target?.classList.remove('target626','after626');g.target=dest;dest.classList.add(dir>0?'after626':'target626');
 const nodes=Array.from(root.children),cut=nodes.indexOf(g.n),end=nodes.indexOf(dest);
 flip61(a.filter(n=>n!==g.n),()=>{
 if(dir>0)g.n.before(...nodes.slice(cut+1,end+1));else g.n.after(...nodes.slice(end,cut))
 })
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
 const g=drag;if(!g)return;clearTimeout(g.timer);drag=null;
 if(!g.active)return;
 if(g.auto626)cancelAnimationFrame(g.auto626);g.target?.classList.remove('target626','after626');
 blockClick=Date.now()+420;g.n.classList.remove('lift60');g.n.style.translate='';trash.hidden=true;trash.classList.remove('hot60');
 if(keep!==true&&g.target&&g.orig.every(n=>n.parentNode===root))root.append(...g.orig)
}
function drop(e){
 const g=drag;if(!g?.active)return stopDrag();
 if(e.cancelable)e.preventDefault();
 stopDrag(!g.remove&&g.rev===state.rev&&!busy);
 if(!g.moved||busy||state.rev!==g.rev||(!g.remove&&!g.target))return;
 const a=Desk40.start(structuredClone(ui3())),{v,w}=a,k=g.n.dataset.tile40;
 const keys=visible().map(n=>n.dataset.tile40);
 if(g.remove){
 if(k==='timer'){Timer21.apply(false);return}
 if(k==='mood'||k==='food'){
 const label=k==='food'?'delivery50':'mood51';w[label].on=false
 }else v.on=v.on.filter(x=>x!==k)
 }else{
 if(keys.includes('driver')&&keys.includes('cal')){
 if(k==='driver'){keys.splice(keys.indexOf('cal'),1);keys.splice(keys.indexOf('driver'),0,'cal')}
 else{keys.splice(keys.indexOf('driver'),1);keys.splice(keys.indexOf('cal')+1,0,'driver')}
 }
 v.order=[...new Set([...keys.filter(x=>!(x in extras)),...v.order])];v.custom=true;
 v.flow62=keys;delete v.extra60
 }
 Desk40.sync(a);const look={...state.look,ui:a.u};if(k==='mood'||k==='food')look.work30=w;
 save({look})
}
root.addEventListener('contextmenu',e=>{if(e.target.closest('[data-tile40]'))e.preventDefault()});
root.addEventListener('click',e=>{if(editingLayout626&&e.target.closest('[data-tile40]')||drag?.active||Date.now()<blockClick){e.preventDefault();e.stopImmediatePropagation()}},true);
root.addEventListener('touchstart',e=>e.touches.length===1?begin(e,e.touches[0]):stopDrag(),{passive:true,capture:true});
root.addEventListener('touchmove',e=>e.touches.length===1?updateDrag(e,e.touches[0]):stopDrag(),{passive:false,capture:true});
root.addEventListener('touchend',e=>{if(drag?.active)e.stopPropagation();drop(e)},{passive:false,capture:true});
root.addEventListener('touchcancel',stopDrag);
root.addEventListener('dragstart',e=>{if(e.target.closest('[data-tile40]'))e.preventDefault()});
root.addEventListener('pointerdown',e=>{if(e.pointerType!=='touch'&&!e.button&&e.isPrimary!==false)begin(e,e)});
window.addEventListener('pointermove',e=>{if(drag&&e.pointerType!=='touch'&&drag.pointerId===e.pointerId)updateDrag(e,e)});
window.addEventListener('pointerup',e=>{if(e.pointerType!=='touch'&&drag?.pointerId===e.pointerId)drop(e)});
window.addEventListener('pointercancel',e=>{if(drag?.pointerId===e.pointerId)stopDrag()});
window.addEventListener('blur',()=>stopDrag());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&editingLayout626)setLayoutEdit626(false)});
window.addEventListener('scroll',()=>{if(drag&&!drag.active)stopDrag()},{passive:true});
document.addEventListener('visibilitychange',()=>{if(document.hidden){stopDrag();expand(false)}});
function log(code){const history=get('errors',[]);if(history[0]?.code===code&&Date.now()-history[0].at<10000)return;put('errors',[{at:Date.now(),code},...history].slice(0,20))}
window.addEventListener('error',()=>log('FJR-101'));window.addEventListener('unhandledrejection',()=>log('FJR-102'));
const diagnostic=T('Centrum diagnostyczne|Diagnostics|Діагностика'),safeText=T('Tryb bezpieczny|Safe mode|Безпечний режим');
function toggleSafe(){sessionStorage.setItem(localName+'safe60',safe?'0':'1');if(location.hash==='#safe60')history.replaceState(null,'',location.pathname+location.search);location.reload()}
$('calendar26').prepend(B(safeText+' · '+T('Wyjdź|Exit|Вийти'),toggleSafe,'exitSafe60'));$('exitSafe60').hidden=!safe;
$('prefs').append(B(diagnostic,diagnose,'diag60'));
function synced(){put('sync',Date.now());try{window.System612?.checked()}catch{}}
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
return {validPassport621,showLevel635,editNav:customNav,commitNav(a){if(a.nav613===undefined)return;if(!put('nav',a.nav613))return alert(bad);drawNav();if(page3!=='calendar'&&!this.navHas(page3))switch3('calendar')},place62,diagnose,dismiss61,log,drawNav,navHas:k=>{const n=currentNav();return n.pins.includes(k)||n.more.includes(k)},paint,profileButton,method,remember,batch,reset,synced,safe,plain,get dragging(){return !!drag?.active}}
})();

// Size each row span from the actual card height. Keep the saved DOM order.
(()=>{
 const cards=document.getElementById('cards'),wide=matchMedia('(min-width:620px)');
 if(!cards||!window.ResizeObserver)return;
 const watched=new Set();
 const sizes=new ResizeObserver(entries=>{
  if(!wide.matches)return;
  for(const entry of entries){
   const el=entry.target;
   const h=entry.borderBoxSize?.[0]?.blockSize||el.offsetHeight;
   if(h)el.style.setProperty('--rows68',Math.ceil((h+16)/4))
  }
 });
 function observe(){
  const nodes=new Set(wide.matches?cards.children:[]);
  for(const el of watched)if(!nodes.has(el)){sizes.unobserve(el);watched.delete(el);el.style.removeProperty('--rows68')}
  for(const el of nodes)if(!watched.has(el)){watched.add(el);sizes.observe(el,{box:'border-box'})}
 }
 new MutationObserver(observe).observe(cards,{childList:true});
 wide.addEventListener('change',observe);observe()
})();
