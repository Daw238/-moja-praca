'use strict';
const $=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0');
const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const date=s=>new Date(s+'T12:00:00'), move=(s,n)=>{let d=date(s);d.setDate(d.getDate()+n);return iso(d)};
let masked=false,moneyFormat200;
const money=n=>{
 if(masked)return loc312("•••• zł","•••• PLN","•••• зл");
 // The UI language is fixed until reload. Reuse the formatter, never the amount.
 moneyFormat200??=new Intl.NumberFormat(loc312("pl-PL","en-GB","uk-UA"),{minimumFractionDigits:2,maximumFractionDigits:2});
 return moneyFormat200.format(n/100)+loc312(" zł"," PLN"," зл")
};
const duration=n=>Math.floor(n/60)+loc312(" h "," h "," год ")+pad(n%60)+loc312(" min"," min"," хв");
const palette=['#76efbc','#81c4ff','#c6a9ff','#ffc467','#175cc5'];
let state={version:21,rev:0,rows:[],look:{theme:2,art:18,color:"#ffac73",font:5,pattern:14,radius:1},rate:0};
let photo='';
let selected=iso(new Date()),db,editing,days,busy=false;
const validDate=s=>typeof s==='string'&&/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&iso(date(s))===s;
const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
const offset=s=>Date.parse(s+'T00:00Z')/60000;
const range=r=>[offset(r.day)+r.a,offset(r.day)+r.b+(r.b<r.a?1440:0)];
// Check untrusted JSON only at import and sync boundaries, never on every keystroke.
function checkTree184(x,depth=0){
 if(x===null||typeof x!=='object')return;
 if(depth>64)throw Error('Invalid document');
 if(Array.isArray(x)){for(const item of x)checkTree184(item,depth+1);return}
 for(const name of Object.keys(x)){
  if(name==='__proto__'||name==='prototype'||name==='constructor')throw Error('Invalid document');
  checkTree184(x[name],depth+1)
 }
}
function validate(x,external=false){
 if(external)checkTree184(x);
 const l=x.look;
 if(l.work30!==undefined){
 if(!Payroll.valid(l.work30))throw Error(loc312('Sprawdź dane pracy','Check work details','Перевірте дані роботи'));
 for(const o of l.work30.others)validate({...x,rows:o.rows,rate:o.rate,look:{...l,work30:undefined,driver15:o.driver15,goals:o.goals,marks32:o.marks32,quota32:o.quota32,l4105:o.l4105,leave119:o.leave119}})
 }
 if(!Driver15.valid(l.driver15)||l.truckPics15&&Object.entries(l.truckPics15).some(([id,img])=>!/^v[0-9]+$/.test(id)||typeof img!=='string'||img.length>2000000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(img))||!B01.valid(l.beta01)||!(window.Hub60?.validPassport621(l.passport621)??(l.passport621===undefined))||!valid32(l)||!(window.L4105?.valid(l.l4105,l.marks32)??(l.l4105===undefined))||x.version!==21||!integer(x.rate,9999999)||!integer(l.art??0,25)||!valid3(l)||!integer(l.crop??50,100)||(l.art===9&&!l.photo)||(l.photo!==undefined&&(typeof l.photo!=='string'||l.photo.length>3000000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(l.photo)))||!integer(l.font??0,15)||!integer(l.theme,4)||!integer(l.pattern,14)||!integer(l.radius,2)||typeof l.color!=='string'||!/^#[0-9a-f]{6}$/i.test(l.color)||!Array.isArray(x.rows)||x.rows.length>100000)throw Error(loc312("Nieprawidłowa kopia v2.1–3.2.","Invalid Fajranto backup.","Неправильна копія Fajranto."));
 const ids=new Set(),used50=new Map();
 for(const r of x.rows){
 if(!validDate(r.day)||!integer(r.a,1439)||!integer(r.b,1439)||r.a===r.b||!integer(r.rate,9999999)||!integer(r.tip,9999999)||!integer(r.id,Number.MAX_SAFE_INTEGER)||ids.has(r.id)||!validDate(move(r.day,Number(r.b<r.a))))throw Error(loc312("Niepoprawna data, godziny lub kwota.","Invalid date, time or amount.","Неправильна дата, час або сума."));
 if(r.only50!==undefined&&(r.only50!==true||r.a!==0))throw Error('Duration');
 for(const p of parts(r)){const n=(used50.get(p.d)||0)+p.n;if(n>1440)throw Error(loc312('Ponad 24 h w jednym dniu.','Over 24 h in one day.','Понад 24 год за день.'));used50.set(p.d,n)}
 ids.add(r.id);
 }
 let last=-Infinity;
 for(const [a,b] of x.rows.filter(r=>!r.only50).map(range).sort((a,b)=>a[0]-b[0])){
 if(a<last)throw Error(loc312("Godziny nakładają się na inną zmianę.","This shift overlaps another shift.","Ця зміна перетинається з іншою."));
 last=b;
 }
}
function parts(r){
 const n=(r.b-r.a+1440)%1440,m=Math.min(1440-r.a,n);
 const pay=Math.round(n*r.rate/60), first=Math.round(m*r.rate/60);
 const out=[{r,d:r.day,a:r.a,b:r.a+m,n:m,pay:first,tip:r.tip}];
 if(n>m)out.push({r,d:move(r.day,1),a:0,b:r.b,n:n-m,pay:pay-first,tip:0});
 return out;
}
const classicFiles152={1:'art152-strawberry.webp',2:'art152-midnight.webp',3:'art152-tokyo.webp',4:'art152-stellar.webp',14:'art152-neon-circuit.webp',17:'art152-midnight.webp'};
function appearance(l){if(window.Hub60?.safe)l=window.Hub60.plain(l);
 const b=document.body;
 const a=l.art||0;
 b.dataset.art=a;
 b.dataset.photoManual154=String(a===9&&((l.pan??50)!==50||(l.crop??50)!==50||[l.zoom,l.stretchX,l.stretchY].some(v=>v!==undefined&&v!==100)));
 $('custom').hidden=a!==9;
 if(a===9){
 b.style.setProperty('--image',l.photo?'url("'+l.photo+'")':'none');
 b.style.setProperty('--pos',(l.crop??50)+'%');
 }
 b.style.setProperty('--font',['-apple-system,BlinkMacSystemFont,"Segoe UI"','nunito','montserrat','lora','roboto-condensed','inter','oswald','quicksand','raleway','rubik','comfortaa','manrope','playfair-display','jetbrains-mono','merriweather','exo-2'][l.font||0]);
 if(a!==9){
 const image=a>=10?'scene'+a:'sheet'+Math.ceil(a/4);
 b.style.setProperty('--image',a?'url('+(classicFiles152[a]||image+'.webp')+')':'none');
 }
 paint3(l);b.dataset.pattern=l.pattern;
 if(a!==9)b.style.setProperty('--pos',((a-1)%4)*100/3+'%');
 b.className=[b.classList.contains('guarded')?'guarded':'',document.hidden?'hidden41':'',l.theme===4?'light':'',['','grid','lines'][l.pattern]].join(' ');
 const lum=l.color.slice(1).match(/../g).reduce((sum,h,i)=>{
 let c=parseInt(h,16)/255;return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)},0);
 b.style.setProperty('--a',l.color);b.style.setProperty('--on',lum>.179?'#000':'#fff');
 b.style.setProperty('--r',[8,20,30][l.radius]+'px');apply32(l);window.LocalThemes150?.refresh();
}
const clock=n=>pad(Math.floor(n/60))+':'+pad(n%60);
let grid69='';
function selectDay218(){
 if(this.parentNode!==$('grid'))return;
 selected=grid69.slice(0,8)+pad(this.textContent);render();Work30.dayMenu()
}
function render(){
 const renderStart147=performance.now();
 window.Calendar660?.reset();
 updatePulse33();
 appearance(state.look);refreshTools();draw26();
 const base=selected.slice(0,8),first=date(base+'01'),now=iso(new Date());
 $('month').textContent=monthLabel(base.slice(0,7));
 const summary69=Work30.summary(),mins=summary69.minutes,pay=summary69.net,tips=summary69.tips;
 days={};
 for(const p of summary69.pieces)(days[p.d]??=[]).push(p);
 const g=$('grid'),signature69=base+appLang312;
 if(grid69!==signature69){
 // A single visible grid owns its cells. Trim or append only the date-count
 // difference and reapply all state-dependent markers on every render.
 if(!grid69||grid69.slice(8)!==appLang312||g.childElementCount<8){
  g.replaceChildren();
  for(const t of loc312("Pn Wt Śr Cz Pt So Nd","Mo Tu We Th Fr Sa Su","Пн Вт Ср Чт Пт Сб Нд").split(' ')){
   const label=document.createElement('span');label.textContent=t;g.append(label)
  }
 }
 grid69=signature69;
 const count=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();
 while(g.childElementCount>count+7)g.lastElementChild.remove();
 for(let i=g.childElementCount-6;i<=count;i++){
  const b=document.createElement('button');b.textContent=i;b.onclick=selectDay218;g.append(b)
 }
 g.children[7].style.gridColumnStart=(first.getDay()+6)%7+1;
 }
 for(const b of g.querySelectorAll('button')){
  const s=base+pad(b.textContent);
  b.classList.toggle('selected',s===selected);b.classList.toggle('now',s===now);b.classList.toggle('worked',!!days[s]);
  const pressed=String(s===selected);if(b.getAttribute('aria-pressed')!==pressed)b.setAttribute('aria-pressed',pressed)
 }
 dashboard(mins,pay,tips);decorate();window.L4105?.refreshReminder();B01.home();Driver15.home();R19.layout();const entries=(days[selected]||[]).sort((a,b)=>a.a-b.a);
 $('day').textContent=date(selected).toLocaleDateString(loc312("pl-PL","en-GB","uk-UA"),{day:'numeric',month:'long'});
 $('daily').textContent=entries.length?duration(entries.reduce((n,p)=>n+p.n,0)):'';
 $('dailyPay').hidden=entries.length<2||!!Driver15.fixedDay(selected);
 $('dailyPay').textContent=loc312("Za dzień ","Daily pay ","За день ")+money(entries.reduce((n,p)=>n+p.pay,0))+loc312(" · Napiwki "," · Tips "," · Чайові ")+money(entries.reduce((n,p)=>n+p.tip,0));
 $('items').replaceChildren();
 if(!entries.length){
  const empty=document.createElement('p');empty.textContent=loc312('Brak zmian w tym dniu.','No shifts on this day.','Цього дня немає змін.');$('items').append(empty)
 }
 for(const p of entries){
 const b=document.createElement('button');b.className='item';
 const row=document.createElement('div'),value=document.createElement('b'),detail=document.createElement('span'),fixed=Driver15.fixedDay(selected);
 row.className='row';row.textContent=p.r.only50?duration(p.n):clock(p.a)+' – '+clock(p.b);
 value.textContent=fixed?duration(p.n):money(p.pay);row.append(value);
 detail.textContent=fixed?loc312('Napiwki','Tips','Чайові')+' · '+money(p.tip):money(p.r.rate)+loc312("/h · napiwki ","/h · tips ","/год · чайові ")+money(p.tip)+(p.r.b<p.r.a?loc312(" · zmiana nocna"," · overnight shift"," · нічна зміна"):'');
 b.append(row,detail);
 b.onclick=()=>openEdit(p.r);$('items').append(b);
 }
 Work30.refresh();Desk40.paint();window.Delivery50?.paint();window.Mood51?.mount();window.Hub60?.paint();window.Direct145?.afterRender();window.Interface146?.refresh();window.Performance69?.renderDuration147?.(performance.now()-renderStart147);
}
const calendarAnimations659=new WeakMap();
function animateCalendar659(node,direction){
 if(!node)return;
 calendarAnimations659.get(node)?.cancel();
 const power=document.body.dataset.power41;
 if(!direction||document.hidden||power==='0'||power==='eco'||document.body.dataset.motion==='0'||matchMedia('(prefers-reduced-motion: reduce)').matches||!node.animate)return;
 const anim=node.animate([{transform:'translateX('+(direction>0?24:-24)+'px)',opacity:.55},{transform:'translateX(0)',opacity:1}],{duration:220,easing:'cubic-bezier(.2,.7,.25,1)'});
 calendarAnimations659.set(node,anim)
}
function month(n,animate=true){let d=date(selected.slice(0,8)+'01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){selected=iso(d);render();if(animate)animateCalendar659($('grid'),n)}}
$('prev').onclick=()=>window.Calendar660?window.Calendar660.go(-1):month(-1);$('next').onclick=()=>window.Calendar660?window.Calendar660.go(1):month(1);
$('today').onclick=$('month').onclick=()=>{const before=selected.slice(0,7);selected=iso(new Date());render();animateCalendar659($('grid'),selected.slice(0,7).localeCompare(before))};
function warning(t){window.Startup196?.problem(t);$('alert').textContent=t;$('alert').hidden=false}
let recovering645=false;
const snapshotKeys645=['conflict645','start25','start24','start23',...Array.from({length:5},(_,i)=>'previous'+i),...Array.from({length:7},(_,i)=>'daily41-'+i)];
function summary645(x){
 const profiles=[{rows:x.rows,w:x.look.work30},...(x.look.work30?.others||[])];
 const rows=profiles.reduce((n,p)=>n+p.rows.length,0),plans=profiles.reduce((n,p)=>n+(p.w?.plans?.length||0),0);
 return loc312('Profile','Profiles','Профілі')+' '+profiles.length+' · '+loc312('wpisy','entries','записи')+' '+rows+' · '+loc312('plany','plans','плани')+' '+plans
}
function compare645(a,b){
 return loc312('Obecnie','Current','Зараз')+' — '+summary645(a)+'\n'+loc312('Po zmianie','After replacement','Після заміни')+' — '+summary645(b)
}
function confirm645(x){
 return confirm(compare645(state,x)+'\n\n'+loc312('Zastąpić wszystkie profile, historię i wygląd? Po synchronizacji zmiana obejmie również konto.','Replace all profiles, history and appearance? Sync will also update your account.','Замінити всі профілі, історію та вигляд? Синхронізація також оновить обліковий запис.'))
}
function usable645(x){try{validate(x);return true}catch{return false}}
async function file645(f){
 const secure=window.Secure181;
 if(!f||f.size>(secure?.MAX_FILE??20000000))throw Error();
 const x=JSON.parse(await f.text());
 if(secure?.isEnvelope(x))return window.SecureBackup181.read(x);
 if(f.size>20000000)throw Error();
 validate(x,true);return exportState(x)
}
function validLocal645(x){
 return usable645(x)&&integer(x.rev??0,Number.MAX_SAFE_INTEGER-1)&&[x.base,x.token].every(t=>t==null||typeof t==='string'&&t.length>0)
}
function recover645(raw){
 window.Startup196?.reveal();
 recovering645=true;
 const d=document.createElement('dialog');
 const add=(tag,text,fn)=>{const e=document.createElement(tag);e.textContent=text;if(fn)e.onclick=fn;d.append(e);return e};
 const title=add('h2',loc312('Odzyskiwanie danych','Data recovery','Відновлення даних'));
 title.id='recoveryTitle645';d.setAttribute('aria-labelledby',title.id);
 add('p',loc312('Nie można odczytać zapisu. Synchronizacja jest wstrzymana. Wybierz poprawną kopię. Oryginał zachowamy na urządzeniu.','Cannot read the saved data. Sync is paused. Choose a valid backup. The original will stay on this device.','Не вдалося прочитати дані. Синхронізацію призупинено. Виберіть дійсну копію. Оригінал залишиться на пристрої.'));
 const error=add('p','');error.setAttribute('role','alert');
 const fail=()=>{error.textContent=loc312('Nie przywrócono danych. Sprawdź kopię i wolne miejsce lub odśwież aplikację.','Restore failed. Check the backup and free space or reload.','Відновлення не вдалося. Перевірте копію й вільне місце або оновіть сторінку.')};
 let writing=false;
 function restore(x){
 if(writing||exiting||stopped||document.body.classList.contains('guarded'))return;
 try{
 validate(x);
 if(!confirm(summary645(x)+'\n'+loc312('Przywrócić tę kopię i uruchomić ponownie?','Restore this backup and restart?','Відновити цю копію та перезапустити?')))return;
 const next={...exportState(x),rev:integer(raw?.rev,Number.MAX_SAFE_INTEGER-2)?raw.rev+1:1};
 if(ownerId){next.token=crypto.randomUUID();next.base=null}
 const tx=db.transaction('data','readwrite'),s=tx.objectStore('data'),prefs=s.get('settings'),r=s.get('all');
 writing=true;
 tx.onabort=()=>{writing=false;fail()};
 tx.oncomplete=()=>location.reload();
 r.onsuccess=()=>{
 try{
 if(r.result===undefined||validLocal645(r.result)||JSON.stringify(r.result)!==JSON.stringify(raw)){tx.abort();return}
 s.put({at:Date.now(),data:r.result},'damaged645-'+crypto.randomUUID());
 // An unreadable record can restart the revision counter. A past file check
 // or confirmation must never apply to a different restored revision.
 if(prefs.result){
  const keep={...prefs.result};
  for(const name of ['checkedAt188','checkedRev188','checkedToken193','confirmedRev187','exportRev187'])delete keep[name];
  s.put(keep,'settings')
 }
 s.delete('undo');s.put(next,'all')
 }catch{tx.abort()}
 }
 }catch{fail()}
 }
 add('button',loc312('Pobierz oryginał JSON','Download original JSON','Завантажити оригінал JSON'),()=>{
 try{const a=document.createElement('a');a.download='Fajranto-recovery.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(raw)],{type:'application/json'}));d.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch{fail()}
 });
 const f=add('input','');f.type='file';f.accept='.json,application/json';f.hidden=true;
 f.onchange=async()=>{const file=f.files[0];f.value='';if(file)try{const x=await file645(file);if(x)restore(x)}catch{fail()}};
 add('button',loc312('Wybierz kopię JSON','Choose JSON backup','Вибрати копію JSON'),()=>f.click());
 add('button',loc312('Odśwież','Reload','Оновити'),()=>location.reload());
 d.oncancel=e=>e.preventDefault();document.body.append(d);d.showModal();
 const tx=db.transaction('data'),s=tx.objectStore('data'),requests=snapshotKeys645.map(k=>s.get(k));
 tx.onabort=fail;
 tx.oncomplete=()=>{
 for(const item of requests.map(r=>r.result).filter(v=>v&&Number.isFinite(v.at)&&usable645(v.data)).sort((a,b)=>b.at-a.at)){
 add('button',localTime(item.at)+' · '+summary645(item.data),()=>restore(item.data))
 }
 }
}
function read(){
 const req=db.transaction('data').objectStore('data').get('all');
 req.onsuccess=()=>{if(req.result!==undefined){if(!validLocal645(req.result))return recover645(req.result);state={...req.result,rev:req.result.rev??0}}masked=!!state.look.ui?.mask;setupTools();const ready182=ownerId?window.E2EE182.start():null;startSync();render();window.Performance69?.rendered();
 const continue182=()=>{if(!window.Setup20?.boot(!!req.result))showNews();B01.start()};
 $('add').disabled=$('options').disabled=false;
 const localTheme=window.LocalThemes150?.refresh(),hasLocal=req.result!==undefined;
 const screen=window.Startup196?.ready(localTheme,()=>!hasLocal&&(syncing||busy)&&!window.E2EE182?.locked);
 // Let Smart and Lumi read the unlocked profile before drawing release notes.
 Promise.all([screen,ready182&&Promise.race([ready182,new Promise(ok=>setTimeout(ok,4000))])]).then(continue182)
 };
 req.onerror=()=>warning(loc312("Nie udało się odczytać danych. Odśwież stronę.","Could not read data. Refresh the page.","Не вдалося прочитати дані. Оновіть сторінку."));
}
$('add').disabled=$('options').disabled=true;
async function init(){
 if(!window.Work30){
 if(!document.querySelector('link[href="work.css"]')){const link=document.createElement('link');link.rel='stylesheet';link.href='work.css';document.head.append(link)}
 for(const src of ['payroll.js','work.js'])await new Promise((ok,no)=>{const s=document.createElement('script');s.src=src;s.onload=ok;s.onerror=no;document.head.append(s)})
 }
 // An older cached document can still be open while the new worker takes over.
 $('alarmPanel')?.remove();
 for(const href of ['setup20.css','home21.css']){
 if(!document.querySelector('link[href="'+href+'"]')){
 const link=document.createElement('link');link.rel='stylesheet';link.href=href;document.head.append(link)
 }
 }
 if(!window.Setup20){
 await new Promise(resolve=>{
 const js=document.createElement('script');js.src='setup20.js';js.onload=js.onerror=resolve;
 document.head.append(js);setTimeout(resolve,3000)
 })
 }

 const req=window.Local186.request(localName+accountSuffix());
 req.onblocked=()=>warning(loc312('Zamknij pozostałe karty Fajranto i odśwież.','Close other Fajranto tabs and reload.','Закрийте інші вкладки Fajranto та оновіть сторінку.'));
 req.onsuccess=()=>{db=Local186.bind(req.result);Local186.mount(db);db.onversionchange=()=>{db.close();document.body.classList.add('guarded');location.reload()};read()};
 req.onerror=()=>warning(loc312("Brak dostępu do pamięci. Otwórz aplikację w zwykłej karcie Safari.","Storage unavailable. Open in a regular Safari tab.","Сховище недоступне. Відкрийте у звичайній вкладці Safari."));
}

function save(change,dialog,day=selected,mode='',syncBase=null,conflictBackup=null,onSaved=null,onFailed=null,finishLive212=null){
 if(busy||exiting||recovering645)return;
 if(window.Temp8?.enabled&&!navigator.onLine&&mode!=='remote'){
  if(dialog)alert(loc312('Sesja tymczasowa wymaga internetu. Włącz go i zapisz ponownie przed wygaśnięciem sesji.','This temporary session needs internet. Reconnect and save before the session ends.','Для тимчасового сеансу потрібен інтернет. Підключіться і збережіть зміни до завершення сеансу.'));
  onFailed?.();return
 }
 try{
 const before41=state,baseAtStart158=state.base??null,tokenAtStart158=state.token??null;if(ownerId)remember41(state);
 const next={...state,...change,rev:state.rev+1};const added=dialog===$('edit')&&!editing&&change.rows&&mode==='';
 if(dialog===$('edit')&&change.rows&&mode===''&&next.look.marks32){
 const m={...next.look.marks32};for(const p of parts(next.rows.at(-1)))if(m[p.d]!==3&&!(m[p.d]===2&&typeof Leave121!=='undefined'&&Leave121.partial?.(next.look.work30,p.d)&&!Leave121.overlaps(next.look.work30,p)))delete m[p.d];
 next.look={...next.look,marks32:m}
 }
 if(mode!=='remote'&&next.look.work30?.leave120&&typeof Leave120!=='undefined'){const w=Leave120.prune(next.look.work30,next.look.marks32);if(w!==next.look.work30)next.look={...next.look,work30:w}}
 if(mode!=='remote'&&next.look.work30?.leave121&&typeof Leave121!=='undefined'){const w=Leave121.prune(next.look.work30,next.look.marks32);if(w!==next.look.work30)next.look={...next.look,work30:w}}
 validate(next);
 const earned01=mode==="remote"?[]:B01.award(next,dialog,mode);
 if(ownerId){
 next.token=mode==='remote'?syncBase:!syncBase&&mode===''&&sameSync158(pack(next),pack(state))?(state.token??null):crypto.randomUUID();
 next.base=syncBase||state.base||null;
 }
 const tx=db.transaction('data','readwrite'),store=tx.objectStore('data'),req=store.get('all');
 busy=true;let conflict=false;
 req.onsuccess=()=>{
 if((req.result?.rev??0)!==state.rev||(req.result?.base??null)!==(state.base??null)||(req.result?.token??null)!==(state.token??null)){conflict=true;tx.abort();return}
 // Check and consume a running draft in the same transaction as the shift.
 if(finishLive212)finishLive212(store,()=>{conflict=true;tx.abort()});
 // A sync acknowledgement may have completed while this transaction was queued.
 // Rebase only the same in-memory revision, never another tab or an explicit restore.
 if(ownerId&&(state.base??null)!==baseAtStart158){
  if(syncBase||before41!==state){conflict=true;tx.abort();return}
  next.base=state.base??null;if((next.token??null)===tokenAtStart158)next.token=state.token??null;
 }
 const stamp=Date.now();
 if(conflictBackup)store.put({at:stamp,data:exportState(conflictBackup),conflict:true},'conflict645');
 store.put({at:stamp,data:state},'previous'+(state.rev%5));
 if(mode==='delete')store.put(editing,'undo');
 if(mode==='undo'||mode==='restore'||mode==='remote')store.delete('undo');
 store.put(next,'all');
 };
 tx.onabort=()=>{window.Hub60?.log("FJR-103");busy=false;alert(conflict?loc312("Dane zmieniły się w innej karcie. Odśwież stronę przed zapisem.","Data changed in another tab. Refresh before saving.","Дані змінено в іншій вкладці. Оновіть перед збереженням."):loc312("Nie zapisano. Sprawdź wolne miejsce na urządzeniu.","Save failed. Check free space on the device.","Не вдалося зберегти. Перевірте вільне місце на пристрої."));onFailed?.()};
 tx.oncomplete=()=>{busy=false;state=next;try{window.System612?.saved()}catch{}if(dialog===$('edit')&&!editing&&mode===''&&!dialog?.dataset?.plan651)window.Hub60?.remember(next.rows.at(-1));if(mode==='remote')window.Hub60?.synced();daily41(before41);masked=!!state.look.ui?.mask;selected=day;if(dialog===$('edit'))switch3('calendar');if(dialog===$('studio')){if(dialog.dataset.themeChosen152==='1'||before41.look.art!==next.look.art||before41.look.fx32?.theme!==next.look.fx32?.theme)window.LocalThemes150?.deactivateBuiltIn();window.Intro13?.commit();window.Energy41?.commit()}if(dialog?.id==='desk40')dialog.returnValue='saved';dialog?.close();if(dialog===$('studio'))$('prefs').close();if(dialog===$('arrange')){Timer21.apply(timerDraft21);$('prefs').close()}render();if(mode==='remote'||before41.token!==next.token||next.token!==next.base)afterLocal(mode);B01.notify(earned01,mode,before41.look.beta01);if(added&&!document.body.classList.contains("guarded"))finish32(false);if(onSaved)onSaved()};
 }catch(e){busy=false;alert(e.message);onFailed?.()}
}
const amount=id=>{
 const s=$(id).value.trim().replace(',','.')||(id==='tip'?'0':'');
 if(!/^\d{1,5}([.]\d{1,2})?$/.test(s))throw Error(loc312("Podaj kwotę z dokładnością do grosza.","Use up to two decimal places.","Введіть суму з точністю до гроша."));
 return Math.round(Number(s)*100);
};
const minutes=id=>{let [h,m]=$(id).value.split(':').map(Number);return h*60+m};
function current(){
 const r={id:editing?.id??Date.now(),day:$('date').value,a:minutes('start'),b:minutes('end'),rate:$('rate').disabled?(editing?.rate??0):amount('rate'),tip:amount('tip')};
 window.Delivery50?.durationRow(r);
 if(r.a===r.b)throw Error(loc312("Wybierz różne godziny rozpoczęcia i zakończenia.","Choose different start and end times.","Виберіть різний час початку та завершення."));
 validate({...state,rows:[r]});return r;
}
function preview(){
 const fixed=Driver15.fixedDay($('date').value);
 $('rate').closest('label').hidden=!!fixed;$('rate').disabled=!!fixed;
 Work30.adjust();try{const r=current(),ps=parts(r);
 $('calc').textContent=duration(ps.reduce((n,p)=>n+p.n,0))+loc312(" · Za pracę "," · Pay "," · За роботу ")+money(ps.reduce((n,p)=>n+p.pay,0))+loc312(" · Napiwki "," · Tips "," · Чайові ")+money(r.tip)+(r.b<r.a?loc312(" · Koniec następnego dnia. Napiwki liczymy w dniu rozpoczęcia."," · Ends the next day. Tips count toward the start date."," · Завершення наступного дня. Чайові враховуються в день початку."):'');
 if(fixed){$('calc').textContent=duration(ps.reduce((n,p)=>n+p.n,0))+loc312(' · Stała pensja',' · Fixed salary',' · Фіксована зарплата');return}
 Work30.calcLabel(r);if(r.rate>60000||r.tip>150000)$('calc').textContent+=loc312(' ⚠ Sprawdź kwoty. Stawki powyżej 600 zł/h lub napiwki powyżej 1500 zł nie liczą się do odpowiednich odznak.',' ⚠ Check amounts. Rates over PLN 600/h or tips over PLN 1500 do not count toward their badges.',' ⚠ Перевірте суми. Ставки понад 600 зл/год або чайові понад 1500 зл не враховуються для відповідних відзнак.');
 }catch(e){$('calc').textContent=e.message}
}
let editContext651=null;
function openEdit(r,context=null){
 if(masked&&!confirm(loc312("W formularzu będą widoczne stawka i napiwki. Otworzyć?","The form will show the rate and tips. Open it?","У формі буде видно ставку та чайові. Відкрити?")))return;
 editContext651=context;const plan=context?.preview||context?.plan;
 if(plan)$('edit').dataset.plan651='1';else delete $('edit').dataset.plan651;
 window.Hub60?.reset(r);if(plan&&$('many60'))$('many60').hidden=true;editing=r;$('title').textContent=r?loc312("Edytuj zmianę","Edit shift","Редагувати зміну"):loc312("Nowa zmiana","New shift","Нова зміна");$('remove').hidden=!r;
 if(plan)$('title').textContent=loc312('Zatwierdź zmianę z planu','Confirm planned shift','Підтвердити заплановану зміну');
 $('date').value=r?.day??plan?.day??selected;window.DateRoll667?.refresh($('date'));$('start').value=clock(r?.a??plan?.a??480);$('end').value=clock(r?.b??plan?.b??960);window.DateRoll667?.refresh($('start'));window.DateRoll667?.refresh($('end'));
 $('rate').value=r?r.rate/100:state.rate?state.rate/100:'';$('tip').value=r?r.tip/100:'';
 window.Delivery50?.openTime(plan?{}:r);if($('only50'))$('only50').disabled=!!plan;Work30.setRate();preview();$('edit').showModal();
}
$('form').oninput=preview;$('add').onclick=()=>openEdit();
const rest=()=>state.rows.filter(r=>r.id!==editing?.id);
function editContextCheck651(context){
 if(context&&context.rev!==state.rev)throw Error(loc312('Dane się zmieniły. Zamknij i otwórz formularz ponownie.','Data changed. Close and reopen the form.','Дані змінилися. Закрийте й відкрийте форму знову.'))
}
function submitEdit651(e){
 e.preventDefault();try{
 const context=editContext651;editContextCheck651(context);const r=current(),p=context?.plan;
 if(!$('rate').disabled&&(!editing||editing.rate!==r.rate)&&typeof B01!=='undefined'&&B01.suspiciousRate663?.(r,state)&&!confirm(loc312('Ta stawka jest nietypowo wysoka. Sprawdź kwotę. Zapisać mimo to?','This rate is unusually high. Check the amount. Save anyway?','Ця ставка незвично висока. Перевірте суму. Все одно зберегти?')))return;
 if(parts(r).some(p=>state.look.marks32?.[p.d]===2&&!(typeof Leave121!=='undefined'&&Leave121.partial?.(Work30.work(),p.d)&&!Leave121.overlaps(Work30.work(),p)))&&!confirm(loc312('Ta zmiana obejmuje oznaczony urlop. Jeżeli zapiszesz pracę, oznaczenie urlopu w tych dniach zostanie usunięte. Kontynuować?','This shift overlaps marked leave. Saving work will remove leave marks on these dates. Continue?','Зміна перетинається з відпусткою. Збереження роботи видалить позначки відпустки за ці дні. Продовжити?')))return;
 if(parts(r).some(p=>state.look.marks32?.[p.d]===3)&&!confirm(loc312('Ta zmiana obejmuje L4. Zachować oba wpisy?','This shift overlaps sick leave. Keep both entries?','Зміна перетинається з лікарняним. Зберегти обидва записи?')))return;
 const change={rows:[...rest(),r],rate:editing||$('rate').disabled||Payroll.term(Work30.work(),r.day)?state.rate:r.rate};
 if(p){
  const w=Payroll.linkPlan651(Work30.work(),state.rows,context.index,p,r);
  if(!w)throw Error(loc312('Ten plan został zmieniony lub już zatwierdzony.','This plan changed or was already confirmed.','Цей план змінено або вже підтверджено.'));
  if(r.only50||Payroll.planProjection([r],state.rows).blocked.has(r))throw Error(loc312('Godziny kolidują z zapisanym wpisem. Popraw godziny; niczego nie nadpisano.','Hours overlap a saved entry. Adjust the hours; nothing was overwritten.','Години перетинаються зі збереженим записом. Виправте години; дані не перезаписано.'));
  change.look={...state.look,work30:w}
 }else if(window.Hub60?.batch(r))return;
 save(change,$('edit'),r.day,'',null,null,context?.after)
 }catch(e){alert(e.message)}
}
$('form').onsubmit=submitEdit651;
$('date').addEventListener('change',()=>{if(editContext651?.plan){Work30.setRate();preview()}});
$('edit').addEventListener('close',()=>{if(!$('edit').open){editContext651=null;delete $('edit').dataset.plan651;if($('only50'))$('only50').disabled=false;if($('many60'))$('many60').hidden=!!editing}});
$('remove').onclick=()=>{try{editContextCheck651(editContext651);if(editing&&confirm(loc312("Usunąć całą zmianę z ","Delete the entire shift starting on ","Видалити всю зміну за ")+editing.day+'?'))save({rows:rest()},$('edit'),selected,'delete',null,null,editContext651?.after)}catch(e){alert(e.message)}};
document.querySelectorAll('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('pick').onclick=()=>$('photo').click();
$('photo').onchange=async e=>{
 const file=e.target.files[0];if(!file)return;
 e.target.value='';
 const url=URL.createObjectURL(file);
 try{
 const img=new Image();img.src=url;await img.decode();
 const canvas=document.createElement('canvas');
 const scale=Math.min(1,1400/img.width,1800/img.height);
 canvas.width=Math.max(1,Math.round(img.width*scale));canvas.height=Math.max(1,Math.round(img.height*scale));
 canvas.getContext('2d').drawImage(img,0,0,canvas.width,canvas.height);
 const data=canvas.toDataURL('image/jpeg',.8);
 if(data.length>3000000||data==='data:,')throw Error();
 if(!$('studio').open)return;photo=data;resetPicture();select33(9);
 }catch{alert(loc312("Wybierz inne zdjęcie, najlepiej w formacie JPG.","Choose another photo, preferably JPG.","Виберіть інше фото, бажано JPG."))}
 finally{URL.revokeObjectURL(url)}
};
const look=()=>({...state.look,...(classicDraft?{fx32:{...default32,...state.look.fx32,theme:-1}}:{}),...picture(),photo:photo||undefined,crop:Number($('crop').value),art:+$('art').value,font:+$('font').value,theme:+$('theme').value,color:$('color').value,pattern:+$('pattern').value,radius:+$('radius').value});
$('options').onclick=()=>{classicDraft=false;
 for(const id of ['theme','pattern','radius','art','font'])$(id).value=state.look[id]??0;resetPicture(state.look);
 photo=state.look.photo||'';$('crop').value=state.look.crop??50;$('color').value=state.look.color;$('prefs').showModal();
};
$('prefs').oninput=e=>{if(e.target.id==='art'){
 classicDraft=true;const a=look().art;
 if(a&&a!==9){
 $('theme').value=a>=18?2:[0,4,0,2,4,2,0,4,2,0,1,0,4,4,2,3,2,0][a];
 $('color').value=a>=18?scenes[a-18][1]:['','#ffaccd','#fa6467','#c5b3ff','#ffdb62','#ff85b4','#78efc2','#f6b09b','#a1b7ff',null,'#b3cde5','#f8af74','#70e7db','#ffb9cf','#70dcff','#ffbf80','#baabff','#adc3cf'][a];
 }
 }
 if(e.target.id==='theme')$('color').value=palette[look().theme];appearance(look())};
$('prefs').onclose=()=>appearance(state.look);
$('apply').onclick=()=>{if(look().art===9&&!photo)return alert(loc312("Najpierw wybierz zdjęcie.","Choose a photo first.","Спочатку виберіть фото."));save({look:look()},$('prefs'))};
$('backup').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(exportState(state))],{type:'application/json'}));
 link.download='Fajranto-'+iso(new Date())+'.json';document.body.append(link);link.click();link.remove();meta({exported:Date.now(),exportRev187:state.rev,snooze187:0});B01.event("copy");setTimeout(()=>URL.revokeObjectURL(link.href),60000);
};
$('restore').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 const x=await file645(f);
 if(x&&!exiting&&!stopped&&!document.body.classList.contains('guarded')&&confirm645(x))save({rows:x.rows,look:x.look,rate:x.rate},$('backup617'),x.rows.map(r=>r.day).sort().pop()||selected,'restore');
 }catch{alert(loc312("Nieprawidłowa kopia lub plik powyżej 20 MB. Dane pozostają bez zmian.","Invalid backup or file over 20 MB. Your data is unchanged.","Недійсна копія або файл понад 20 МБ. Дані залишилися без змін."))}
};
$('offline').textContent=loc312("Tryb offline niedostępny.","Offline mode unavailable.","Автономний режим недоступний.");
if(!window.Temp8?.enabled&&navigator.serviceWorker)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('offline').textContent=loc312("Aplikacja gotowa do pracy offline.","Ready for offline use.","Застосунок готовий до роботи без мережі.")}).catch(()=>{});
