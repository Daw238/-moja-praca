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
let selected=iso(new Date()),db,editing,days,busy=false,returnToday280=null;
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
 if(r.bonus268!==undefined&&!integer(r.bonus268,9999999)||r.stop268!==undefined&&!integer(r.stop268,9999))throw Error("Moja praca");
 if(r.dst233!==undefined&&(![60,-60].includes(r.dst233)||r.dst233!==offset233(r)))throw Error(note233());
 if(r.only50!==undefined&&(r.only50!==true||r.a!==0))throw Error('Duration');
 for(const p of parts(r)){const n=(used50.get(p.d)||0)+p.n;if(n>1440+Math.max(0,change233(p.d)))throw Error(loc312('Ponad 24 h w jednym dniu.','Over 24 h in one day.','Понад 24 год за день.'));used50.set(p.d,n)}
 ids.add(r.id);
 }
 let last=-Infinity;
 for(const [a,b] of x.rows.filter(r=>!r.only50).map(range).sort((a,b)=>a[0]-b[0])){
 if(a<last)throw Error(loc312("Godziny nakładają się na inną zmianę.","This shift overlaps another shift.","Ця зміна перетинається з іншою."));
 last=b;
 }
}
// Warsaw civil clock. Store the adjustment only for new shifts that cross a transition.
// Legacy rows and duration-only entries retain their original minutes.
const shifts233=new Map();
let zone233;
function change233(d){
 if(!d||+d.slice(0,4)<1996||!['03','10'].includes(d.slice(5,7))||+d.slice(8)<25||new Date(d+'T00:00Z').getUTCDay()!==0)return 0;
 if(!shifts233.has(d)){
  zone233??=new Intl.DateTimeFormat('en-GB',{timeZone:'Europe/Warsaw',hour:'2-digit',minute:'2-digit',hourCycle:'h23'});
  const hour=h=>Number(zone233.format(new Date(d+'T'+h+':00Z')).split(':')[0]);
  shifts233.set(d,(hour('00')+1-hour('01'))*60)
 }
 return shifts233.get(d)
}
function offset233(r){
 if(r.only50||!r.day||!Number.isInteger(r.a)||!Number.isInteger(r.b))return 0;
 const x=change233(r.day),y=r.b<r.a&&r.b?change233(move(r.day,1)):0;
 if(x&&(r.a>=120&&r.a<180||r.b>r.a&&r.b>=120&&r.b<180)||y&&r.b>=120&&r.b<180)return null;
 return x&&r.a<120&&(r.b<r.a||r.b>=180)?x:y&&r.b>=180?y:0
}
// Intervals are split at midnight before union. Never infer a repeated or missing endpoint.
function union238(day,intervals){
 const shift=change233(day);
 let minutes=0,end=-1,ambiguous=false;
 const elapsed=m=>m+(m>=180?shift:0);
 for(const [a,b] of intervals.sort((x,y)=>x[0]-y[0])){
  if(shift&&[a,b].some(m=>m>=120&&m<180))return {minutes:0,ambiguous:true,uncertain:true};
  if(a<end)ambiguous=true;
  if(b>end)minutes+=elapsed(b)-elapsed(Math.max(a,end));
  end=Math.max(end,b)
 }
 return {minutes,ambiguous}
}
function note233(){return loc312('Zmiana czasu w Polsce. Godzina 02:00–02:59 nie istnieje lub występuje dwa razy. Sprawdź godziny albo wpisz sam czas pracy.','Polish clock change. 02:00–02:59 is skipped or repeated. Check times or enter duration only.','Зміна часу в Польщі. 02:00–02:59 пропущено або повторено. Перевірте час або введіть тривалість.')}
function timed233(r){
 const n=offset233(r);if(n===null)throw Error(note233());
 const x={...r};delete x.dst233;if(n)x.dst233=n;return x
}
function length233(r){return (r.b-r.a+1440)%1440+(r.dst233||0)}
function planned233(r){return (r.b-r.a+1440)%1440+(offset233(r)||0)}
function notice233(r){
 if(r.only50)return '';
 if(r.dst233)return ' · Europe/Warsaw '+(r.dst233>0?'+60':'−60')+' min';
 if(offset233(r)!==0)return loc312(' · Stary wpis bez korekty czasu. Sprawdź godziny.',' · Legacy shift without clock adjustment. Review times.',' · Старий запис без поправки часу. Перевірте години.');
 return ''
}
function night233(p,a,b){
 if(!p.r.dst233||!change233(p.d))return 0;
 const span=(l,h)=>Math.max(0,Math.min(180,h)-Math.max(120,l));
 return Math.sign(p.r.dst233)*(a<b?span(a,b):span(a,1440)+span(0,b))
}
function parts(r){
 const n=length233(r),wall=r.b<r.a?1440-r.a:r.b-r.a,m=wall+(r.dst233&&change233(r.day)?r.dst233:0);
 const pay=Math.round(n*r.rate/60), first=Math.round(m*r.rate/60);
 const out=[{r,d:r.day,a:r.a,b:r.a+wall,n:m,pay:first,tip:r.tip}];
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
function render(){
 const renderStart147=performance.now();
 window.Calendar660?.reset();
 updatePulse33();
 appearance(state.look);refreshTools();draw26();
 const base=selected.slice(0,8),first=date(base+'01'),now=iso(new Date());
 $('month').textContent=monthLabel(base.slice(0,7));
 const summary69=Work30.summary(),mins=summary69.minutes,pay=summary69.net,tips=summary69.tips;
 days={};
 for(const p of summary69.pieces)(days[p.d]??=[]).push(p);window.Day254?.refresh()
 const g=$('grid'),signature69=base+appLang312;
 if(grid69!==signature69){grid69=signature69;g.replaceChildren();
 for(const t of loc312("Pn Wt Śr Cz Pt So Nd","Mo Tu We Th Fr Sa Su","Пн Вт Ср Чт Пт Сб Нд").split(' ')){
  const label=document.createElement('span');label.textContent=t;g.append(label)
 }
 for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
 const s=base+pad(i),b=document.createElement('button');b.textContent=i;
 if(i===1)b.style.gridColumnStart=(first.getDay()+6)%7+1;
 b.onclick=()=>{Day254.from(b,()=>{selected=s;render();Work30.pick253()})};g.append(b);
 }
 }
 for(const b of g.querySelectorAll('button')){
  const s=base+pad(b.textContent);
  b.classList.toggle('selected',s===selected);b.classList.toggle('now',s===now);b.classList.toggle('worked',!!days[s]);
  if(b.getAttribute('aria-pressed')!==String(s===selected))b.setAttribute('aria-pressed',String(s===selected))
 }
 dashboard(mins,pay,tips);decorate();window.L4105?.refreshReminder();B01.home();Driver15.home();R19.layout();const entries=(days[selected]||[]).sort((a,b)=>a.a-b.a);
 $('day').textContent=(render.day276??=new Intl.DateTimeFormat(loc312('pl-PL','en-GB','uk-UA'),{day:'numeric',month:'long'})).format(date(selected));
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
 row.className='row';row.textContent=p.r.only50?duration(p.n):clock(p.a)+' – '+clock(p.b)+notice233(p.r);
 value.textContent=fixed?duration(p.n):money(p.pay);row.append(value);
 detail.textContent=fixed?loc312('Napiwki','Tips','Чайові')+' · '+money(p.tip):money(p.r.rate)+loc312("/h · napiwki ","/h · tips ","/год · чайові ")+money(p.tip)+(p.r.b<p.r.a?loc312(" · zmiana nocna"," · overnight shift"," · нічна зміна"):'');
 b.append(row,detail);
 b.onclick=()=>openEdit(p.r);$('items').append(b);
 }
 Work30.refresh();Desk40.paint();window.Delivery50?.paint();window.Mood51?.mount();window.Hub60?.paint();window.Direct145?.afterRender();window.Interface146?.refresh();Work30.paint248(summary69);window.Performance69?.renderDuration147?.(performance.now()-renderStart147);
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
const snapshotKeys645=['conflict645','start25','start24','start23',...Array.from({length:5},(_,i)=>'previous'+i),...Array.from({length:7},(_,i)=>'daily41-'+i),'upgrade277','beforeRecovery279','beforeReturn279'];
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
let importEpoch237=0;
function context237(){
 const handle=db,owner=ownerId,original=state,{rev,token,base}=state,gate=gateId31;
 return ()=>!stopped&&!exiting&&!busy&&db===handle&&ownerId===owner&&state===original&&state.rev===rev&&state.token===token&&state.base===base&&gate===gateId31&&!document.body.classList.contains('guarded')
}
async function file645(f,current=null,rescue=false){
 const secure=window.Secure181;
 if(!f||f.size>(secure?.MAX_FILE??20000000))throw Error();
 const x=JSON.parse(await f.text());
 if(current&&!current())return null;
 if(rescue&&secure?.emergency?.isEnvelope(x)){
  if(!current||ownerId||window.Temp8?.enabled||db?.name!==localName)throw Error();
  return window.SecureBackup181.readEmergency(x,current)
 }
 if(secure?.isEnvelope(x))return window.SecureBackup181.read(x,current);
 if(!x||['format','ciphertext','protection','destination'].some(k=>Object.hasOwn(x,k))||f.size>20000000)throw Error();
 validate(x,true);return exportState(x)
}
function validLocal645(x){
 return usable645(x)&&integer(x.rev??0,Number.MAX_SAFE_INTEGER-1)&&[x.base,x.token].every(t=>t==null||typeof t==='string'&&t.length>0)
}
function recover645(raw,protected278){
 recovering645=true;
 window.Startup196?.reveal();
 const handle=db,owner=ownerId,T=loc312;
 const d=document.createElement('dialog');d.id='recovery278';
 const add=(tag,text,fn,parent=d)=>{const e=document.createElement(tag);e.textContent=text;if(fn)e.onclick=fn;parent.append(e);return e};
 const title=add('h2',T('Odzyskiwanie danych','Data recovery','Відновлення даних'));
 title.id='recoveryTitle645';d.setAttribute('aria-labelledby',title.id);
 add('p',T('Nie można odczytać głównego zapisu. Synchronizacja jest wstrzymana. Wybierz kopię do sprawdzenia. Niczego nie zastąpimy bez potwierdzenia.','The main save is unreadable. Sync is paused. Choose a backup to review. Nothing will be replaced without confirmation.','Не вдалося прочитати основний запис. Синхронізацію призупинено. Виберіть копію для перевірки. Без підтвердження нічого не буде замінено.'));
 const error=add('p','');error.setAttribute('role','alert');
 new MutationObserver(()=>{if(error.textContent)d.scrollTop=0}).observe(error,{childList:true});
 const stamp=item=>new Date(item.at).toLocaleString(T('pl-PL','en-GB','uk-UA'),{dateStyle:'short',timeStyle:'medium'})+
  (integer(item.data.rev,Number.MAX_SAFE_INTEGER)?' · '+T('wersja','version','версія')+' '+item.data.rev:'');
 const status=add('p',T('Sprawdzam kopie na tym urządzeniu…','Checking backups on this device…','Перевіряємо копії на цьому пристрої…'));status.setAttribute('role','status');
 const list=add('section','');
 const fail=()=>{error.textContent=T('Nie przywrócono danych. Sprawdź kopię lub odśwież aplikację. Nie usuwaj danych aplikacji.','Restore failed. Check the backup or reload. Do not clear app data.','Не вдалося відновити дані. Перевірте копію або оновіть сторінку. Не очищайте дані застосунку.')};
 let writing=false,reading=false,checked=false,picker=null;
 const active=()=>d.open&&recovering645&&db===handle&&ownerId===owner&&!exiting&&!stopped&&!document.body.classList.contains('guarded')&&!$('gate26').open;
 const current=()=>{const session=context237();return ()=>session()&&active()};
 function restore(x,key=null,entry=null,live=current()){
  if(!checked||writing||reading||!live())return;
  error.textContent='';
  try{
   validate(x,true);
   const detail=entry?stamp(entry)+'\n':'';
   const empty=!x.rows.length&&!x.look.work30?.others?.some(p=>p.rows.length);
   if(!confirm(detail+summary645(x)+'\n'+(empty?T('Ta kopia nie zawiera godzin pracy. ','This backup contains no work hours. ','У цій копії немає робочих годин. '):'')+
     T('Zachować uszkodzony zapis, przywrócić tę kopię i uruchomić ponownie?','Keep the damaged save, restore this backup and restart?','Зберегти пошкоджений запис, відновити цю копію та перезапустити?'))||!live())return;
   const next={...exportState(x),rev:integer(raw?.rev,Number.MAX_SAFE_INTEGER-2)?raw.rev+1:1};
   if(owner){next.token=crypto.randomUUID();next.base=null}
   if(!validLocal645(next))throw Error();
   const tx=handle.transaction('data','readwrite',{current:live,protected:protected278}),s=tx.objectStore('data');
   writing=true;
   tx.onabort=()=>{
    writing=false;if(!active())return;
    if(tx.error?.name==='QuotaExceededError')error.textContent=space278();
    else if(!error.textContent)fail()
   };
   tx.oncomplete=()=>{if(db===handle&&ownerId===owner&&!exiting&&!stopped)location.reload()};
   const prefs=s.get('settings'),start=s.get('start25'),source=key?s.get(key):null,r=s.get('all');
   r.onsuccess=()=>{
    try{
     if(!live()||r.result===undefined||validLocal645(r.result)||!Local186.same278(r.result,raw)||
       (source&&!Local186.same278(source.result,entry))){
      error.textContent=T('Zapis lub kopia uległy zmianie. Odśwież aplikację.','The save or backup changed. Reload the app.','Запис або копія змінилися. Оновіть сторінку.');tx.abort();return
     }
     // Quarantine unreadable records atomically. Never reuse file confirmations
     // from a previous revision. Reopen and verify both records before commit.
     const archive={at:Date.now(),data:r.result},id='damaged645-'+crypto.randomUUID();
     if(start.corrupt278){archive.start25=start.result;s.delete('start25')}
     if(prefs.corrupt278){archive.settings=prefs.result;s.delete('settings')}
     else if(prefs.result){
      const keep={...prefs.result};
      for(const name of ['checkedAt188','checkedRev188','checkedToken193','confirmedRev187','exportRev187'])delete keep[name];
      s.put(keep,'settings')
     }
     s.put(archive,id);s.delete('undo');s.put(next,'all');
     const old=s.get(id),saved=s.get('all');
     saved.onsuccess=()=>{
      try{if(!live()||!Local186.same278(old.result,archive)||!Local186.same278(saved.result,next))tx.abort()}
      catch{tx.abort()}
     }
    }catch{tx.abort()}
   }
  }catch{writing=false;fail()}
 }
 const f=add('input','');f.type='file';f.accept='.json,application/json';f.hidden=true;
 const choose=add('button',T('Wybierz plik kopii','Choose backup file','Вибрати файл копії'),()=>{
  if(checked&&active()&&!reading&&!writing){picker=current();f.click()}
 });
 choose.disabled=true;
 title.tabIndex=-1;title.autofocus=true;
 f.oncancel=()=>{picker=null};
 async function useFile(){
  if(!picker||!f.files.length||document.hidden)return;
  const file=f.files[0],live=picker;picker=null;f.value='';
  if(!live()||writing||reading)return;
  error.textContent='';reading=true;
  let x;
  try{x=await file645(file,live,true)}catch{if(live())fail()}finally{reading=false}
  if(x&&live())restore(x,null,null,live)
 }
 f.onchange=useFile;
 document.addEventListener('visibilitychange',useFile);
 add('button',T('Spróbuj ponownie','Try again','Спробувати ще раз'),()=>{if(!writing&&!reading)location.reload()});
 if(!raw?.missing277){
  const details=add('details','');
  add('summary',T('Uszkodzony zapis','Damaged save','Пошкоджений запис'),null,details);
  add('p',T('Ten plik nie jest kopią do przywrócenia. Może zawierać prywatne dane. Nie udostępniaj go.','This file is not a restorable backup. It may contain private data. Do not share it.','Цей файл не є копією для відновлення. Він може містити приватні дані. Не поширюйте його.'),null,details);
  add('button',T('Pobierz zapis JSON','Download save JSON','Завантажити запис JSON'),()=>{
   if(!active()||writing||reading)return;
   try{const a=document.createElement('a');a.download='Fajranto-recovery.json';a.href=URL.createObjectURL(new Blob([JSON.stringify(raw)],{type:'application/json'}));d.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),60000)}catch{fail()}
  },details)
 }
 d.oncancel=e=>e.preventDefault();document.body.append(d);d.showModal();
 const tx=handle.transaction('data'),s=tx.objectStore('data'),requests=snapshotKeys645.map(k=>s.get(k));
 tx.onabort=()=>{status.textContent='';if(requests.some(r=>r.keyError278))error.textContent=keyIssue278();else fail()};
 tx.oncomplete=()=>{
  if(!d.open||handle!==db||ownerId!==owner||stopped||exiting)return;
  if(protected278!==tx.encrypted278){fail();return}
  const entries=[];
  for(const [i,r] of requests.entries()){
   const v=r.result;
   if(!v||!Number.isFinite(v.at)||!Number.isFinite(new Date(v.at).getTime()))continue;
   try{validate(v.data,true);entries.push([snapshotKeys645[i],v])}catch{}
  }
  entries.sort((a,b)=>b[1].at-a[1].at);
  for(const [key,item] of entries){
   const kind=key==='beforeRecovery279'?T('Przed trybem awaryjnym','Before recovery mode','До аварійного режиму'):key==='beforeReturn279'?T('Przed powrotem do wersji zwykłej','Before returning to standard mode','До повернення у звичайний режим'):key==='upgrade277'?T('Przed aktualizacją','Before update','До оновлення'):key==='conflict645'?T('Przed wyborem wersji','Before conflict resolution','До вибору версії'):key.startsWith('daily')?T('Dzienna','Daily','Щоденна'):key.startsWith('start')?T('Początkowa','Initial','Початкова'):T('Przed zmianą','Before edit','До зміни');
   add('button',kind+' · '+stamp(item)+'\n'+summary645(item.data),()=>restore(item.data,key,item),list)
  }
  status.textContent=entries.length?T('Czytelne kopie na urządzeniu','Readable device backups','Доступні копії на пристрої')+' ('+entries.length+')':
   T('Brak czytelnej kopii na urządzeniu. Wybierz wcześniej pobrany plik. Nie usuwaj danych aplikacji.','No readable device backups. Choose a previously downloaded file. Do not clear app data.','На пристрої немає доступних копій. Виберіть завантажений раніше файл. Не очищайте дані застосунку.');
  checked=true;choose.disabled=false
 }
}
function space278(){
 return loc312('Brak miejsca na bezpieczny zapis. Zwolnij miejsce bez usuwania danych Fajranto i spróbuj ponownie.','Not enough space. Free space without clearing Fajranto data and retry.','Недостатньо місця. Звільніть місце, не видаляючи даних Fajranto, і повторіть спробу.')
}
function keyIssue278(){
 return loc312('Nie można użyć lokalnego klucza. Zachowaj dane aplikacji. Sprawdź kopię na pierwotnym urządzeniu i w tej samej przeglądarce.','Local key unavailable. Keep app data. Check your backup on the original device and browser.','Локальний ключ недоступний. Не видаляйте дані застосунку. Перевірте копію на початковому пристрої в тому ж браузері.')
}
function retry278(){
 return loc312('Nie udało się sprawdzić zapisu. Spróbuj ponownie. Nie usuwaj danych aplikacji.','Could not verify the save. Retry without clearing app data.','Не вдалося перевірити запис. Спробуйте ще раз. Не очищайте дані застосунку.')
}
function read(preview=false){
 // Only the two compatible builds may cross this boundary. Do not copy
 // another profile's save or start sync until the snapshot commits.
 const recovery=self.latest203.version==='0.6.279 Recovery';
 const handle=db,owner=ownerId;
 const live=()=>db===handle&&ownerId===owner&&!stopped&&!exiting&&!recovering645;
 const tx=handle.transaction('data'),s=tx.objectStore('data'),mode=s.get('mode279'),req=s.get('all');
 req.onsuccess=()=>{
  if(!live()&&!preview)return;
  if(req.result!==undefined&&!validLocal645(req.result))return recover645(req.result,tx.encrypted278);
  if(preview)return warning(retry278());
  if(!!mode.result===recovery||window.Temp8?.enabled)return proceed();
  const key=recovery?'beforeRecovery279':'beforeReturn279';
  const w=handle.transaction('data','readwrite',{transition279:true}),store=w.objectStore('data');
  const flag=store.get('mode279'),current=store.get('all');
  let done=false;
  w.onabort=()=>{if(live())warning(w.error?.name==='QuotaExceededError'?space278():retry278())};
  w.oncomplete=()=>{if(live())done?proceed():warning(retry278())};
  current.onsuccess=()=>{
   try{
    if(!live()||w.encrypted278!==tx.encrypted278||!Local186.same278(current.result,req.result))return w.abort();
    if(!!flag.result===recovery){done=true;return}
    const snapshot=current.result?{at:Date.now(),data:current.result,transition279:key}:null;
    if(snapshot)store.put(snapshot,key);
    store.put(recovery,'mode279');
    const copy=snapshot?store.get(key):null,after=store.get('mode279');
    after.onsuccess=()=>{
     try{
      if(!live()||after.result!==recovery||copy&&!Local186.same278(copy.result,snapshot))return w.abort();
      done=true
     }catch{w.abort()}
    }
   }catch{w.abort()}
  }
 };
 function proceed(){
  if(req.result!==undefined){state={...req.result,rev:req.result.rev??0}}masked=!!state.look.ui?.mask;setupTools();const ready182=ownerId?window.E2EE182.start():null;startSync();render();window.Performance69?.rendered();
 const continue182=()=>{if(!window.Setup20?.boot(!!req.result))showNews();B01.start()};
 $('add').disabled=$('options').disabled=false;
 const localTheme=window.LocalThemes150?.refresh(),hasLocal=req.result!==undefined;
 const screen=window.Startup196?.ready(localTheme,()=>!hasLocal&&(syncing||busy)&&!window.E2EE182?.locked);
 // Let Smart and Lumi read the unlocked profile before drawing release notes.
 Promise.all([screen,ready182&&Promise.race([ready182,new Promise(ok=>setTimeout(ok,4000))])]).then(continue182)
 }
 req.onerror=()=>warning(req.keyError278?keyIssue278():loc312("Nie udało się odczytać danych. Odśwież stronę.","Could not read data. Refresh the page.","Не вдалося прочитати дані. Оновіть сторінку."));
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

 const name=localName+accountSuffix(),req=window.Local186.request(name);
 function opened(r,preview){
  const raw=r.result;
  if(stopped||exiting||localName+accountSuffix()!==name){raw.close();return}
  db=Local186.bind(raw);
  if(!preview)Local186.mount(db);
  db.onversionchange=()=>{db.close();document.body.classList.add('guarded');location.reload()};
  read(preview)
 }
 req.onblocked=()=>warning(loc312('Zamknij pozostałe karty Fajranto i odśwież.','Close other Fajranto tabs and reload.','Закрийте інші вкладки Fajranto та оновіть сторінку.'));
 req.onsuccess=()=>opened(req,false);
 req.onerror=()=>{
  const rescue=Local186.recoveryOpen(req);
  if(!rescue){
   warning(req.failure278==='quota'||req.error?.name==='QuotaExceededError'?space278():req.failure278==='key'?keyIssue278():retry278());
   return
  }
  recovering645=true;
  rescue.onblocked=req.onblocked;
  rescue.onerror=()=>warning(retry278());
  rescue.onsuccess=()=>opened(rescue,true)
 };
}

function save(change,dialog,day=selected,mode='',syncBase=null,conflictBackup=null,onSaved=null,onFailed=null){
 if(busy||exiting||recovering645)return;
 if(window.Temp8?.enabled&&!navigator.onLine&&mode!=='remote'){
  if(dialog)alert(loc312('Sesja tymczasowa wymaga internetu. Włącz go i zapisz ponownie przed wygaśnięciem sesji.','This temporary session needs internet. Reconnect and save before the session ends.','Для тимчасового сеансу потрібен інтернет. Підключіться і збережіть зміни до завершення сеансу.'));
  onFailed?.();return
 }
 try{
 const handle237=db,owner237=ownerId;
 const stale237=()=>db!==handle237||ownerId!==owner237||exiting||(typeof stopped!=='undefined'&&stopped)||state!==before41;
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
 busy=true;let conflict=false,stillHome280=null;
 // This callback belongs to one background save. A form or restore owns its date.
 returnToday280=dialog||mode==='restore'||selected!==day?null:check=>{stillHome280=check};
 req.onsuccess=()=>{
 if(stale237()){tx.abort();return}
 if((req.result?.rev??0)!==state.rev||(req.result?.base??null)!==(state.base??null)||(req.result?.token??null)!==(state.token??null)){conflict=true;tx.abort();return}
 // A sync acknowledgement may have completed while this transaction was queued.
 // Rebase only the same in-memory revision, never another tab or an explicit restore.
 if(ownerId&&(state.base??null)!==baseAtStart158){
  if(syncBase||before41!==state){conflict=true;tx.abort();return}
  next.base=state.base??null;if((next.token??null)===tokenAtStart158)next.token=state.token??null;
 }
 const stamp=Date.now();
 if(conflictBackup){
  // Read back through the normal encryption layer in this same transaction.
  // Any failed put, unreadable backup or mismatch also rolls back the choice.
  const snapshot={at:stamp,data:exportState(conflictBackup),conflict:true};
  store.put(snapshot,'conflict645');
  const copy=store.get('conflict645');
  copy.onsuccess=()=>{
   if(stale237()||!sameSync158(copy.result,snapshot))tx.abort()
  }
 }
 store.put({at:stamp,data:state},'previous'+(state.rev%5));
 if(mode==='delete')store.put(editing,'undo');
 if(mode==='undo'||mode==='restore'||mode==='remote')store.delete('undo');
 store.put(next,'all');
 };
 tx.onabort=()=>{returnToday280=null;busy=false;if(stale237())return;try{window.Hub60?.log("FJR-103")}catch{}alert(conflict?loc312("Dane zmieniły się w innej karcie. Odśwież stronę przed zapisem.","Data changed in another tab. Refresh before saving.","Дані змінено в іншій вкладці. Оновіть перед збереженням."):conflictBackup?loc312("Nie udało się potwierdzić kopii. Zachowano obie wersje. Sprawdź wolne miejsce i spróbuj ponownie.","Could not verify the backup. Both versions were kept. Check available storage and try again.","Не вдалося перевірити копію. Обидві версії збережено. Перевір вільне місце й повтори спробу."):loc312("Nie zapisano. Sprawdź wolne miejsce na urządzeniu.","Save failed. Check free space on the device.","Не вдалося зберегти. Перевірте вільне місце на пристрої."));onFailed?.()};
 tx.oncomplete=()=>{returnToday280=null;busy=false;if(stale237())return;state=next;if(mode==="restore"&&syncBase&&conflictBackup&&conflictBackup!==before41&&typeof chosen277!=="undefined")chosen277.set(next,{owner:owner237,handle:handle237,token:next.token,base:syncBase,here:structuredClone(pack(next)),other:structuredClone(exportState(conflictBackup))});try{window.System612?.saved()}catch{}if(dialog===$('edit')&&!editing&&mode===''&&!dialog?.dataset?.plan651)window.Hub60?.remember(next.rows.at(-1));if(mode==='remote')window.Hub60?.synced();daily41(before41);masked=!!state.look.ui?.mask;selected=stillHome280?.()?iso(new Date()):day;if(dialog===$('edit'))switch3('calendar');if(dialog===$('studio')){if(dialog.dataset.themeChosen152==='1'||before41.look.art!==next.look.art||before41.look.fx32?.theme!==next.look.fx32?.theme)window.LocalThemes150?.deactivateBuiltIn();window.Intro13?.commit();window.Energy41?.commit()}if(dialog?.id==='desk40')dialog.returnValue='saved';dialog?.close();if(dialog===$('studio'))$('prefs').close();if(dialog===$('arrange')){Timer21.apply(timerDraft21);$('prefs').close()}render();if(mode==='remote'||before41.token!==next.token||next.token!==next.base)afterLocal(mode);B01.notify(earned01,mode,before41.look.beta01);if(added&&!document.body.classList.contains("guarded"))finish32(false);if(onSaved)onSaved()};
 }catch(e){returnToday280=null;busy=false;alert(e.message);onFailed?.()}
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
 const same=editing&&editing.day===r.day&&editing.a===r.a&&editing.b===r.b&&!!editing.only50===!!r.only50;
 const row=same&&!editing.dst233&&!$('review233')?.checked?r:timed233(r);
 validate({...state,rows:[row]});return row;
}
function preview(){try{
 const fixed=Driver15.fixedDay($('date').value);
 $('rate').closest('label').hidden=!!fixed;$('rate').disabled=!!fixed;
 Work30.adjust();try{const r=current(),ps=parts(r);
 $('calc').textContent=duration(ps.reduce((n,p)=>n+p.n,0))+loc312(" · Za pracę "," · Pay "," · За роботу ")+money(ps.reduce((n,p)=>n+p.pay,0))+loc312(" · Napiwki "," · Tips "," · Чайові ")+money(r.tip)+(r.b<r.a?loc312(" · Koniec następnego dnia. Napiwki liczymy w dniu rozpoczęcia."," · Ends the next day. Tips count toward the start date."," · Завершення наступного дня. Чайові враховуються в день початку."):'');
 if(fixed){$('calc').textContent=duration(ps.reduce((n,p)=>n+p.n,0))+loc312(' · Stała pensja',' · Fixed salary',' · Фіксована зарплата')+notice233(r);return}
 Work30.calcLabel(r);$('calc').textContent+=notice233(r);if(r.rate>60000||r.tip>150000)$('calc').textContent+=loc312(' ⚠ Sprawdź kwoty. Stawki powyżej 600 zł/h lub napiwki powyżej 1500 zł nie liczą się do odpowiednich odznak.',' ⚠ Check amounts. Rates over PLN 600/h or tips over PLN 1500 do not count toward their badges.',' ⚠ Перевірте суми. Ставки понад 600 зл/год або чайові понад 1500 зл не враховуються для відповідних відзнак.');
 }catch(e){$('calc').textContent=e.message}}finally{window.sheet253?.paint()}
}
let editContext651=null;
function openEdit(r,context=null){
 if(masked&&!confirm(loc312("W formularzu będą widoczne stawka i napiwki. Otworzyć?","The form will show the rate and tips. Open it?","У формі буде видно ставку та чайові. Відкрити?")))return;
 editContext651=context;const plan=context?.preview||context?.plan;
 if(plan)$('edit').dataset.plan651='1';else delete $('edit').dataset.plan651;
 $('review233')?.parentElement.remove();
 if(r&&!r.dst233&&!r.only50&&offset233(r)){
  const label=document.createElement('label'),box=document.createElement('input');box.type='checkbox';box.id='review233';
  label.append(box,loc312('Uwzględnij zmianę czasu w Polsce','Apply Polish clock change','Врахувати зміну часу в Польщі'));$('calc').after(label)
 }
 window.Hub60?.reset(r);if(plan&&$('many60'))$('many60').hidden=true;editing=r;$('title').textContent=r?loc312("Edytuj zmianę","Edit shift","Редагувати зміну"):loc312("Nowa zmiana","New shift","Нова зміна");$('remove').hidden=!r;
 if(plan)$('title').textContent=loc312('Zatwierdź zmianę z planu','Confirm planned shift','Підтвердити заплановану зміну');
 $('date').value=r?.day??plan?.day??selected;window.DateRoll667?.refresh($('date'));$('start').value=clock(r?.a??plan?.a??480);$('end').value=clock(r?.b??plan?.b??960);window.DateRoll667?.refresh($('start'));window.DateRoll667?.refresh($('end'));
 $('rate').value=r?r.rate/100:state.rate?state.rate/100:'';$('tip').value=r?r.tip/100:'';
 window.Delivery50?.openTime(plan?{}:r);if($('only50'))$('only50').disabled=!!plan;Work30.setRate();preview();$('edit').showModal();window.sheet253?.open(r,plan);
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
 }
 window.MyWork268?.commit(change,r);
 if(!p&&window.Hub60?.batch(r,change.look))return;
 save(change,$('edit'),r.day,'',null,null,context?.after)
 }catch(e){alert(e.message)}
}
$('form').onsubmit=submitEdit651;
$('date').addEventListener('change',()=>{if(editContext651?.plan){Work30.setRate();preview()}});
$('edit').addEventListener('close',()=>{if(!$('edit').open){editContext651=null;delete $('edit').dataset.plan651;if($('only50'))$('only50').disabled=false;if($('many60'))$('many60').hidden=!!editing}});
$('remove').onclick=()=>{try{editContextCheck651(editContext651);if(editing&&confirm(loc312("Usunąć całą zmianę z ","Delete the entire shift starting on ","Видалити всю зміну за ")+editing.day+'?'+(window.MyWork268?.line(editing.day)?loc312(' Liczniki dzienne pozostaną w dzienniku.',' Daily counters will stay in the log.',' Денні лічильники залишаться в журналі.') :'')))save({rows:rest()},$('edit'),selected,'delete',null,null,editContext651?.after)}catch(e){alert(e.message)}};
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
 const id=++importEpoch237,valid=context237(),current=()=>id===importEpoch237&&valid();
 if(!current())return;
 const x=await file645(f,current);
 if(x&&current()&&confirm645(x)&&current())save({rows:x.rows,look:x.look,rate:x.rate},$('backup617'),x.rows.map(r=>r.day).sort().pop()||selected,'restore');
 }catch{alert(loc312("Nieprawidłowa kopia lub plik powyżej 20 MB. Dane pozostają bez zmian.","Invalid backup or file over 20 MB. Your data is unchanged.","Недійсна копія або файл понад 20 МБ. Дані залишилися без змін."))}
};
$('offline').textContent=loc312("Tryb offline niedostępny.","Offline mode unavailable.","Автономний режим недоступний.");
if(!window.Temp8?.enabled&&navigator.serviceWorker){
 const sw=navigator.serviceWorker,label=$('offline'),path283=new URL('./sw.js',document.baseURI).href;
 const ours=()=>sw.controller?.scriptURL===path283;
 const button=document.createElement('button');
 button.type='button';button.id='verifyOffline283';
 button.textContent=loc312('Sprawdź pliki offline','Check offline files','Перевірити офлайн-файли');
 label.setAttribute('role','status');label.after(button);
 let attempt=0,stamp=0,channel,watchdog,starting=false,checking=false;
 function check240(full=false){
  if(!ours())return;
  const controller=sw.controller,id=++attempt;
  clearTimeout(watchdog);channel?.port1.close();
  const mc=channel=new MessageChannel();stamp=Date.now();button.disabled=checking=true;
  label.textContent=loc312('Sprawdzam pliki offline…','Checking offline files…','Перевіряємо офлайн-файли…');
  const finish=ok=>{
   mc.port1.close();if(id!==attempt)return;
   clearTimeout(watchdog);button.disabled=checking=false;
   if(controller!==sw.controller)return;
   label.textContent=ok?loc312('Aplikacja gotowa do pracy offline.','Ready for offline use.','Застосунок готовий до роботи без мережі.'):loc312('Nie potwierdzono gotowości offline. Połącz się z internetem i sprawdź pliki ponownie. Nie usuwaj danych przeglądarki.','Offline readiness not confirmed. Reconnect and check the files again. Keep your browser data.','Автономну готовність не підтверджено. Підключіться до мережі й повторіть перевірку. Не очищайте дані браузера.')
  };
  watchdog=setTimeout(()=>finish(false),full?45000:14000);
  mc.port1.onmessage=e=>{
   if(id!==attempt||controller!==sw.controller)return finish(false);
   if(e.data!=='repairing245')return finish(e.data===true);
   label.textContent=loc312('Naprawiam pliki offline…','Repairing offline files…','Відновлюємо офлайн-файли…');
   clearTimeout(watchdog);watchdog=setTimeout(()=>finish(false),45000)
  };
  try{controller.postMessage(full?'verify283':'offline240',[mc.port2])}catch{finish(false)}
 }
 async function start240(){
  if(ours()){check240();return}
  if(starting)return;
  const id=++attempt;
  starting=button.disabled=true;
  label.textContent=loc312('Przygotowuję pliki offline…','Preparing offline files…','Готуємо автономні файли…');
  function fail(){
   if(id!==attempt||ours())return;
   starting=button.disabled=checking=false;
   label.textContent=loc312('Nie udało się przygotować trybu offline. Połącz się z internetem i spróbuj ponownie.','Offline setup failed. Reconnect and try again.','Не вдалося підготувати автономний режим. Підключіться до мережі та спробуйте ще раз.')
  }
  clearTimeout(watchdog);watchdog=setTimeout(fail,60000);
  try{
   const reg=await sw.register('./sw.js',{updateViaCache:'none'});
   if(id!==attempt)return;
   const install=reg.installing;
   if(install)install.addEventListener('statechange',()=>{if(install.state==='redundant')fail()});
   if(ours()){starting=false;check240()}
   else if(!reg.active&&!reg.installing&&!reg.waiting)fail()
  }catch{if(ours()){starting=false;check240()}else fail()}
 }
 button.onclick=()=>ours()?check240(true):start240();
 sw.addEventListener('controllerchange',()=>{starting=false;start240()});
 window.addEventListener('online',start240);
 const resume283=()=>{if(!document.hidden&&!checking&&Date.now()-stamp>120000)start240()};
 document.addEventListener('visibilitychange',resume283);window.addEventListener('pageshow',resume283);
 start240()
}
