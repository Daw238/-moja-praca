'use strict';
const $=id=>document.getElementById(id), pad=n=>String(n).padStart(2,'0');
const iso=d=>[d.getFullYear(),pad(d.getMonth()+1),pad(d.getDate())].join('-');
const date=s=>new Date(s+'T12:00:00'), move=(s,n)=>{let d=date(s);d.setDate(d.getDate()+n);return iso(d)};
let masked=false;const money=n=>masked?"•••• zł":(n/100).toLocaleString('pl-PL',{minimumFractionDigits:2,maximumFractionDigits:2})+' zł';
const duration=n=>Math.floor(n/60)+' h '+pad(n%60)+' min';
const palette=['#76efbc','#81c4ff','#c6a9ff','#ffc467','#175cc5'];
let state={version:21,rev:0,rows:[],look:{theme:2,art:18,color:"#ffac73",font:5,pattern:0,radius:1},rate:0};
let photo='';
let selected=iso(new Date()),db,editing,days,busy=false;
const validDate=s=>typeof s==='string'&&/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&iso(date(s))===s;
const integer=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
const offset=s=>Date.parse(s+'T00:00Z')/60000;
const range=r=>[offset(r.day)+r.a,offset(r.day)+r.b+(r.b<r.a?1440:0)];
function validate(x){
 const l=x.look;
 if(x.version!==21||!integer(x.rate,9999999)||!integer(l.art??0,25)||!valid3(l)||!integer(l.crop??50,100)||(l.art===9&&!l.photo)||(l.photo!==undefined&&(typeof l.photo!=='string'||l.photo.length>3000000||!/^data:image\/jpeg;base64,[A-Za-z0-9+/]+=*$/.test(l.photo)))||!integer(l.font??0,15)||!integer(l.theme,4)||!integer(l.pattern,14)||!integer(l.radius,2)||typeof l.color!=='string'||!/^#[0-9a-f]{6}$/i.test(l.color)||!Array.isArray(x.rows)||x.rows.length>100000)throw Error('Nieprawidłowa kopia v2.1–3.0.');
 const ids=new Set();
 for(const r of x.rows){
 if(!validDate(r.day)||!integer(r.a,1439)||!integer(r.b,1439)||r.a===r.b||!integer(r.rate,9999999)||!integer(r.tip,9999999)||!integer(r.id,Number.MAX_SAFE_INTEGER)||ids.has(r.id)||!validDate(move(r.day,Number(r.b<r.a))))throw Error('Niepoprawna data, godziny lub kwota.');
 ids.add(r.id);
 }
 let last=-Infinity;
 for(const [a,b] of x.rows.map(range).sort((a,b)=>a[0]-b[0])){
 if(a<last)throw Error('Godziny nakładają się na inną zmianę.');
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
function appearance(l){
 const b=document.body;
 const a=l.art||0;
 b.dataset.art=a;
 $('custom').hidden=a!==9;
 if(a===9){
 b.style.setProperty('--image',l.photo?'url("'+l.photo+'")':'none');
 b.style.setProperty('--pos',(l.crop??50)+'%');
 }
 b.style.setProperty('--font',['-apple-system,BlinkMacSystemFont,"Segoe UI"','nunito','montserrat','lora','roboto-condensed','inter','oswald','quicksand','raleway','rubik','comfortaa','manrope','playfair-display','jetbrains-mono','merriweather','exo-2'][l.font||0]);
 if(a!==9){
 const image=a===1?'kitty':a===2?'black':a>=10?'scene'+a:'sheet'+Math.ceil(a/4);
 b.style.setProperty('--image',a?'url('+image+'.webp)':'none');
 }
 paint3(l);b.dataset.pattern=l.pattern;
 if(a!==9)b.style.setProperty('--pos',((a-1)%4)*100/3+'%');
 b.className=[b.classList.contains('guarded')?'guarded':'',l.theme===4?'light':'',['','grid','lines'][l.pattern]].join(' ');
 const lum=l.color.slice(1).match(/../g).reduce((sum,h,i)=>{
 let c=parseInt(h,16)/255;return sum+[.2126,.7152,.0722][i]*(c<=.04045?c/12.92:((c+.055)/1.055)**2.4)},0);
 b.style.setProperty('--a',l.color);b.style.setProperty('--on',lum>.179?'#000':'#fff');
 b.style.setProperty('--r',[8,20,30][l.radius]+'px');
}
const clock=n=>pad(Math.floor(n/60))+':'+pad(n%60);
function render(){
 appearance(state.look);refreshTools();draw26();
 const base=selected.slice(0,8),first=date(base+'01'),now=iso(new Date());
 $('month').textContent=first.toLocaleDateString('pl-PL',{month:'long',year:'numeric'});
 let mins=0,pay=0,tips=0;days={};
 for(const p of state.rows.flatMap(parts))if(p.d.startsWith(base)){
 (days[p.d]??=[]).push(p);mins+=p.n;pay+=p.pay;tips+=p.tip;
 }
 $('total').textContent=money(pay);
 $('metrics').innerHTML='Czas pracy|Dni pracy|Napiwki'.split('|').map((t,i)=>'<div>'+t+'<b>'+[duration(mins),Object.keys(days).length,money(tips)][i]+'</b></div>').join('');
 const g=$('grid');g.innerHTML='Pn Wt Śr Cz Pt So Nd'.split(' ').map(t=>'<span>'+t+'</span>').join('');
 for(let i=1;i<=new Date(first.getFullYear(),first.getMonth()+1,0).getDate();i++){
 const s=base+pad(i),b=document.createElement('button');b.textContent=i;
 if(i===1)b.style.gridColumnStart=(first.getDay()+6)%7+1;
 if(s===selected)b.classList.add('selected');
 if(s===now)b.classList.add('now');
 if(days[s])b.classList.add('worked');
 b.setAttribute('aria-label',s+(days[s]?' — praca':''));
 b.setAttribute('aria-pressed',s===selected);
 b.onclick=()=>{selected=s;render()};g.append(b);
 }
 dashboard(mins,pay,tips);const entries=(days[selected]||[]).sort((a,b)=>a.a-b.a);
 $('day').textContent=date(selected).toLocaleDateString('pl-PL',{day:'numeric',month:'long'});
 $('daily').textContent=entries.length?duration(entries.reduce((n,p)=>n+p.n,0)):'';
 $('dailyPay').hidden=entries.length<2;
 $('dailyPay').textContent='Za dzień '+money(entries.reduce((n,p)=>n+p.pay,0))+' · Napiwki '+money(entries.reduce((n,p)=>n+p.tip,0));
 $('items').innerHTML=entries.length?'':'<p>Brak zmian w tym dniu.</p>';
 for(const p of entries){
 const b=document.createElement('button');b.className='item';
 b.innerHTML='<div class="row">'+clock(p.a)+' – '+clock(p.b)+'<b>'+money(p.pay)+'</b></div><span>'+money(p.r.rate)+'/h · napiwki '+money(p.tip)+(p.r.b<p.r.a?' · zmiana nocna':'')+'</span>';
 b.onclick=()=>openEdit(p.r);$('items').append(b);
 }
}
function month(n){let d=date(selected.slice(0,8)+'01');d.setMonth(d.getMonth()+n);if(validDate(iso(d))){selected=iso(d);render()}}
$('prev').onclick=()=>month(-1);$('next').onclick=()=>month(1);
$('today').onclick=$('month').onclick=()=>{selected=iso(new Date());render()};
function warning(t){$('alert').textContent=t;$('alert').hidden=false}
function read(){
 const req=db.transaction('data').objectStore('data').get('all');
 req.onsuccess=()=>{if(req.result)state=req.result;masked=!!state.look.ui?.mask;setupTools();startSync();render();showNews();$('add').disabled=$('options').disabled=false};
 req.onerror=()=>warning('Nie udało się odczytać danych. Odśwież stronę.');
}
$('add').disabled=$('options').disabled=true;
function init(){
 const req=indexedDB.open(localName+accountSuffix(),1);
 req.onupgradeneeded=()=>req.result.createObjectStore('data');
 req.onsuccess=()=>{db=req.result;db.onversionchange=()=>{db.close();document.body.classList.add('guarded');location.reload()};read()};
 req.onerror=()=>warning('Brak dostępu do pamięci. Otwórz aplikację w zwykłej karcie Safari.');
}

function save(change,dialog,day=selected,mode='',syncBase=null){
 if(busy||exiting)return;
 try{
 const next={...state,...change,rev:state.rev+1};validate(next);
 if(ownerId){
 next.token=mode==='remote'?syncBase:crypto.randomUUID();
 next.base=syncBase||state.base||null;
 }
 const tx=db.transaction('data','readwrite'),store=tx.objectStore('data'),req=store.get('all');
 busy=true;let conflict=false;
 req.onsuccess=()=>{
 if((req.result?.rev??0)!==state.rev||(req.result?.base||null)!==(state.base||null)){conflict=true;tx.abort();return}
 const stamp=Date.now();
 store.put({at:stamp,data:state},'previous'+(state.rev%5));
 if(mode==='delete')store.put(editing,'undo');
 if(mode==='undo'||mode==='restore'||mode==='remote')store.delete('undo');
 store.put(next,'all');
 };
 tx.onabort=()=>{busy=false;alert(conflict?'Dane zmieniły się w innej karcie. Odśwież stronę przed zapisem.':'Nie zapisano. Sprawdź wolne miejsce na urządzeniu.')};
 tx.oncomplete=()=>{busy=false;state=next;masked=!!state.look.ui?.mask;selected=day;if(dialog===$('edit'))switch3('calendar');dialog?.close();if(dialog===$('arrange'))$('prefs').close();render();afterLocal(mode)};
 }catch(e){busy=false;alert(e.message)}
}
const amount=id=>{
 const s=$(id).value.trim().replace(',','.')||(id==='tip'?'0':'');
 if(!/^\d{1,5}([.]\d{1,2})?$/.test(s))throw Error('Podaj kwotę z dokładnością do grosza.');
 return Math.round(Number(s)*100);
};
const minutes=id=>{let [h,m]=$(id).value.split(':').map(Number);return h*60+m};
function current(){
 const r={id:editing?.id??Date.now(),day:$('date').value,a:minutes('start'),b:minutes('end'),rate:amount('rate'),tip:amount('tip')};
 if(r.a===r.b)throw Error('Wybierz różne godziny rozpoczęcia i zakończenia.');
 validate({...state,rows:[r]});return r;
}
function preview(){
 try{const r=current(),ps=parts(r);
 $('calc').textContent=duration(ps.reduce((n,p)=>n+p.n,0))+' · Za pracę '+money(ps.reduce((n,p)=>n+p.pay,0))+' · Napiwki '+money(r.tip)+(r.b<r.a?' · Koniec następnego dnia. Napiwki liczymy w dniu rozpoczęcia.':'');
 }catch(e){$('calc').textContent=e.message}
}
function openEdit(r){
 if(masked&&!confirm('W formularzu będą widoczne stawka i napiwki. Otworzyć?'))return;
 editing=r;$('title').textContent=r?'Edytuj zmianę':'Nowa zmiana';$('remove').hidden=!r;
 $('date').value=r?.day??selected;$('start').value=clock(r?.a??480);$('end').value=clock(r?.b??960);
 $('rate').value=r?r.rate/100:state.rate?state.rate/100:'';$('tip').value=r?r.tip/100:'';
 preview();$('edit').showModal();
}
$('form').oninput=preview;$('add').onclick=()=>openEdit();
const rest=()=>state.rows.filter(r=>r.id!==editing?.id);
$('form').onsubmit=e=>{e.preventDefault();try{const r=current();save({rows:[...rest(),r],rate:editing?state.rate:r.rate},$('edit'),r.day)}catch(e){alert(e.message)}};
$('remove').onclick=()=>{if(editing&&confirm('Usunąć całą zmianę z '+editing.day+'?'))save({rows:rest()},$('edit'),selected,'delete')};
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
 photo=data;resetPicture();appearance(look());
 }catch{alert('Wybierz inne zdjęcie, najlepiej w formacie JPG.')}
 finally{URL.revokeObjectURL(url)}
};
const look=()=>({...state.look,...picture(),photo:photo||undefined,crop:Number($('crop').value),art:+$('art').value,font:+$('font').value,theme:+$('theme').value,color:$('color').value,pattern:+$('pattern').value,radius:+$('radius').value});
$('options').onclick=()=>{
 for(const id of ['theme','pattern','radius','art','font'])$(id).value=state.look[id]??0;resetPicture(state.look);
 photo=state.look.photo||'';$('crop').value=state.look.crop??50;$('color').value=state.look.color;$('prefs').showModal();
};
$('prefs').oninput=e=>{if(e.target.id==='art'){
 const a=look().art;
 if(a&&a!==9){
 $('theme').value=a>=18?2:[0,4,0,2,4,2,0,4,2,0,1,0,4,4,2,3,2,0][a];
 $('color').value=a>=18?scenes[a-18][1]:['','#ffaccd','#fa6467','#c5b3ff','#ffdb62','#ff85b4','#78efc2','#f6b09b','#a1b7ff',null,'#b3cde5','#f8af74','#70e7db','#ffb9cf','#70dcff','#ffbf80','#baabff','#adc3cf'][a];
 }
 }
 if(e.target.id==='theme')$('color').value=palette[look().theme];appearance(look())};
$('prefs').onclose=()=>appearance(state.look);
$('apply').onclick=()=>{if(look().art===9&&!photo)return alert('Najpierw wybierz zdjęcie.');save({look:look()},$('prefs'))};
$('backup').onclick=()=>{
 const link=document.createElement('a');link.href=URL.createObjectURL(new Blob([JSON.stringify(exportState(state))],{type:'application/json'}));
 link.download='Fajranto-'+iso(new Date())+'.json';document.body.append(link);link.click();link.remove();meta({exported:Date.now()});setTimeout(()=>URL.revokeObjectURL(link.href),60000);
};
$('restore').onclick=()=>$('file').click();
$('file').onchange=async e=>{
 const f=e.target.files[0];if(!f)return;e.target.value='';
 try{
 if(f.size>20000000)throw Error();
 const x=JSON.parse(await f.text());validate(x);
 if(confirm('Kopia zawiera '+x.rows.length+' zmian. Zastąpi obecne wpisy ('+state.rows.length+') i wygląd. Kontynuować?'))save({rows:x.rows,look:x.look,rate:x.rate},$('prefs'),x.rows.map(r=>r.day).sort().pop()||selected,'restore');
 }catch{alert('Nieprawidłowa kopia Fajranto v2.1–3.0. Dane pozostają bez zmian.')}
};
$('offline').textContent='Tryb offline niedostępny.';
if('serviceWorker' in navigator)navigator.serviceWorker.register('./sw.js').then(()=>navigator.serviceWorker.ready).then(()=>{$('offline').textContent='Aplikacja gotowa do pracy offline.'}).catch(()=>{});
