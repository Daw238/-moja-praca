'use strict';
const releaseList=self.fajrantoReleases;
const currentVersion=releaseList[0].version;
const seenKey='fajranto:news:'+localName+':'+currentVersion;
const newsDialog=$('newsDialog');
let thankTimer;
for(const el of document.querySelectorAll('[data-version]'))el.textContent=currentVersion;
const old01=document.createElement('optgroup');old01.label=loc312('Archiwum · dawna numeracja','Archive · previous numbering','Архів · попередня нумерація');
for(const item of releaseList)(item.legacy?old01:$('newsVersion')).append(new Option(loc312("Wersja ","Version ","Версія ")+item.version,item.version));
$('newsVersion').append(old01);
function populateNews(){
 const item=releaseList.find(r=>r.version===$('newsVersion').value)||releaseList[0];
 const content=$('newsContent');content.replaceChildren();
 const sections=[['added',loc312("Dodano","Added","Додано"),'+'],['changed',loc312('Zmieniono','Changed','Змінено'),'↻'],['fixed',loc312("Poprawiono","Fixed","Виправлено"),'✓'],['removed',loc312("Usunięto","Removed","Видалено"),'−']];
 const items=[item,...(item.includes||[]).map(v=>releaseList.find(r=>r.version===v)).filter(Boolean)];
 for(const release of items){
  if(items.length>1){
   const h=document.createElement('h3');h.className='releaseVersion611';
   h.textContent=(release===item?loc312('Ta aktualizacja · ','This update · ','Це оновлення · '):loc312('Podsumowanie · ','Recap · ','Підсумок · '))+release.version;content.append(h);
  }
  for(const [key,title,sign] of sections){
   const notes=release[key]||[];
   if(!notes.length&&key!=='removed'&&items.length===1)continue;
   const block=document.createElement('div'),icon=document.createElement('span'),body=document.createElement('div'),heading=document.createElement('b');
   block.className='releaseRow '+key;icon.textContent=sign;icon.setAttribute('aria-hidden','true');heading.textContent=title+' ('+notes.length+')';
   body.append(heading);
   if(notes.length){
    const list=document.createElement('ul');for(const note of notes){const li=document.createElement('li');li.textContent=note;list.append(li)}body.append(list);
   }else{
    const p=document.createElement('p');p.textContent=key==='removed'?loc312('Nie usunięto żadnej funkcji aplikacji.','No app features were removed.','Жодну функцію застосунку не видалено.'):loc312('Brak zmian w tej kategorii.','No changes in this category.','Немає змін у цій категорії.');body.append(p);
   }
   block.append(icon,body);content.append(block);
  }
 }
}
function showNews(manual=false){
 if(!manual){
 try{if(localStorage.getItem(seenKey)==='ok')return}catch{}
 if(document.querySelector('dialog[open]')){
 document.addEventListener('close',()=>showNews(),{once:true,capture:true});return;
 }
 }
 if(newsDialog.open)return;
 $('newsVersion').selectedIndex=0;
 $('newsVersion').hidden=!manual;$('latestLabel').hidden=manual;
 $('newsTitle').textContent=manual?loc312("Historia aktualizacji","Update history","Історія оновлень"):loc312("Co nowego w Fajranto?","What’s new in Fajranto?","Що нового у Fajranto?");
 populateNews();newsDialog.showModal();newsDialog.scrollTop=0;
}
$('newsVersion').onchange=populateNews;

$('newsOk').onclick=()=>{
 try{localStorage.setItem(seenKey,'ok')}catch{}
 const about=$('about617');
 newsDialog.close();
 const toast=$('thanks');
 (about.open?about:document.body).append(toast);
 toast.hidden=false;clearTimeout(thankTimer);
 thankTimer=setTimeout(()=>{toast.hidden=true},2600);
};
window.addEventListener('storage',e=>{if(e.key===seenKey&&e.newValue==='ok'&&newsDialog.open&&$('newsVersion').hidden)newsDialog.close()});

window.addEventListener('DOMContentLoaded',()=>{
 const t=(s)=>loc312(...s.split('|')),sw=navigator.serviceWorker,base=localName+':updates52:';
 const get=k=>{try{return localStorage.getItem(base+k)}catch{return null}};
 const put=(k,v)=>{try{localStorage.setItem(base+k,v)}catch{}};
 const node=(tag,id,label='')=>{const x=document.createElement(tag);if(id)x.id=id;x.textContent=label;if(tag==='button')x.type='button';return x};
 const panel=node('details','updates52'),summary=node('summary','',t('Aktualizacje|Updates|Оновлення')+' · '+currentVersion);
 const stamp=node('p','last52'),status=node('p','msg52'),label=node('label',''),auto=node('input','auto52');
 auto.type='checkbox';auto.checked=get('auto')!=='off';
 label.append(t('Sprawdzaj automatycznie|Check automatically|Перевіряти автоматично'),auto);
 const checkBtn=node('button','check52',t('Sprawdź aktualizacje|Check for updates|Перевірити оновлення'));
 const history=node('button','history52',$('newsHistory').textContent);history.onclick=()=>showNews(true);
 status.setAttribute('role','status');
 panel.append(summary,stamp,label,checkBtn,history,status);$('newsHistory').replaceWith(panel);
 function last(){stamp.textContent=get('last')?t('Ostatnie sprawdzenie · |Last checked · |Остання перевірка · ')+new Date(+get('last')).toLocaleString(appLang312):''}
 last();
 if(!sw){status.textContent=t('Aktualizacje offline są niedostępne.|Offline updates unavailable.|Офлайн-оновлення недоступні.');checkBtn.disabled=auto.disabled=true;return}
 const banner=node('aside','ready52'),icon=node('img',''),line=node('div',''),copy=node('div','');
 icon.src='fajranto-180.png';icon.alt='';icon.width=icon.height=46;
 const ver=node('small','version52'),heading=node('b','',t('Aktualizacja gotowa|Update ready|Оновлення готове'));
 banner.setAttribute('aria-live','polite');banner.hidden=true;
 copy.append(ver,heading);line.append(icon,copy);
 const info=node('p','',t('Po odświeżeniu zobaczysz listę zmian.|See what’s new after reloading.|Після оновлення ви побачите список змін.'));
 const nowText=t('Aktualizuj teraz|Update now|Оновити зараз'),now=node('button','now52',nowText),later=node('button','later52',t('Później|Later|Пізніше'));
 const actions=node('div','');actions.append(later,now);banner.append(line,info,actions);
 const main=document.querySelector('main');
 const wait=t('Zakończ edycję i poczekaj na zapis.|Finish editing and wait for the save.|Завершіть редагування й дочекайтеся збереження.');
 let ready='',checking=false,deferred=false,dirty=false,lastCheck=0,reg,loading=false;
 main.addEventListener('input',e=>{if(e.target.matches('input,textarea,select')&&!e.target.closest('dialog'))dirty=true});
 function safe(){
 return !busy&&!syncing&&!conflictRow&&!document.hidden&&!document.body.classList.contains('guarded')&&!document.querySelector('dialog[open]:not(#prefs):not(#health60):not(#about617)')&&!document.activeElement?.matches('input,textarea,select')
 }
 function reload(manual=false){
 if(!ready||loading)return;
 if(!safe()||dirty&&!manual){info.textContent=wait;display();return}
 if($('health60')?.open&&Array.from($('health60').querySelectorAll('textarea')).some(e=>!e.readOnly&&e.value.trim())&&!confirm(t('Przeładowanie usunie opis problemu. Kontynuować?|Reloading clears your issue description. Continue?|Оновлення видалить опис проблеми. Продовжити?')))return;
 if(dirty&&!confirm(t('Odświeżenie wyczyści niezapisane pola. Kontynuować?|Reloading clears unsaved fields. Continue?|Незбережені поля буде очищено. Продовжити?')))return;
 loading=true;now.disabled=true;now.textContent=t('Odświeżam…|Reloading…|Оновлення…');
 location.reload()
 }
 const readyTitle=heading.textContent,readyInfo=info.textContent,checkTitle=checkBtn.textContent;
 const retry=t('Ponów pobieranie|Retry download|Повторити завантаження');
 const server=node('p','server66');stamp.after(server);
 let pending='',networkError=false;
 function newer(v,base){
 if(!/^\d+\.\d+\.\d+ Beta$/.test(v))return false;
 const a=v.split(' ')[0].split('.').map(Number),b=base.split(' ')[0].split('.').map(Number);
 const i=a.findIndex((x,j)=>x!==b[j]);return i>=0&&a[i]>b[i]
 }
 function progress66(){
 if(!pending||ready)return;
 const downloading=!networkError&&(checking||reg?.installing||reg?.waiting);
 heading.textContent=t('Dostępna aktualizacja|Update available|Доступне оновлення');
 ver.textContent='Fajranto  ·  '+pending;
 info.textContent=downloading?t('Pobieranie plików…|Downloading files…|Завантаження файлів…'):t('Nowa wersja jest na serwerze. Pobieranie jeszcze się nie zakończyło.|Published, but the download is incomplete.|Нову версію опубліковано. Завантаження ще не завершено.');
 now.textContent=retry;now.disabled=checking;status.textContent=info.textContent;display()
 }
 async function remote66(){
 const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),9000);
 try{
 const r=await fetch('./sw.js?check66='+Date.now(),{cache:'no-store',signal:ctl.signal});
 if(!r.ok)throw Error();
 const v=(await r.text()).match(/cache\s*=\s*root\s*\+\s*['"]v(\d+\.\d+\.\d+)-beta['"]/)?.[1];
 if(!v)throw Error();
 return v+' Beta'
 }finally{clearTimeout(timer)}
 }
 function display(){
 if(!ready&&!pending)return;
 const prefs=$('prefs').open;
 const diagnostic=$('health60');
 if(diagnostic?.open&&$('updateResult67')){
 if(banner.parentNode!==diagnostic)$('updateResult67').after(banner)
 }else if($('about617').open){
 if(banner.parentNode!==$('about617'))$('updates52').before(banner)
 }else if(prefs){
 if(banner.parentNode!==$('prefs'))$('prefs').prepend(banner)
 }else if(banner.parentNode!==document.body)document.body.append(banner);
 banner.hidden=deferred||document.hidden||!!document.querySelector('dialog[open]:not(#prefs):not(#health60):not(#about617)')||document.body.classList.contains('guarded');
 checkBtn.textContent=ready?nowText:checkTitle;
 }
 function report(v){
 if(!newer(v,ready||currentVersion))return;
 heading.textContent=readyTitle;info.textContent=readyInfo;now.textContent=nowText;now.disabled=false;
 pending='';
 ready=v;deferred=false;ver.textContent='Fajranto  ·  '+v;status.textContent=heading.textContent;

 display()
 }
 function version(){
 const controller=sw.controller;
 if(!controller)return Promise.resolve();
 return new Promise(resolve=>{
 const mc=new MessageChannel(),done=v=>{clearTimeout(timer);mc.port1.close();if(controller===sw.controller)report(v);resolve(v)};
 const timer=setTimeout(()=>done(),1800);
 mc.port1.onmessage=e=>done(e.data);
 try{controller.postMessage('version52',[mc.port2])}catch{done()}
 })
 }
 function probe64(){
 version().then(v=>{if(!v&&!ready&&!document.hidden)setTimeout(version,2200)})
 }
 sw.addEventListener('controllerchange',probe64);
 sw.addEventListener('message',e=>{if(e.data?.active64&&e.source?.scriptURL===sw.controller?.scriptURL)probe64()});
 function watch(w){
 if(!w)return;
 const change=()=>{if(w.state==='activated')probe64();if(w.state==='redundant'&&!ready&&pending){networkError=true;progress66();return}if(w.state==='redundant'&&!ready)status.textContent=t('Nie udało się pobrać aktualizacji. Spróbuj ponownie.|Download failed. Try again.|Помилка завантаження. Спробуйте ще раз.')};
 w.addEventListener('statechange',change);change()
 }
 async function check(manual=false){
 if(ready&&manual){deferred=false;display();reload(true);return}
 if(checking||document.hidden||!manual&&(!auto.checked||Date.now()-lastCheck<8000))return;
 const error=t('Nie udało się sprawdzić wersji. Spróbuj ponownie online.|Could not check. Retry online.|Не вдалося перевірити. Спробуйте онлайн.');
 if(!navigator.onLine){status.textContent=error;return}
 checking=true;checkBtn.disabled=true;lastCheck=Date.now();status.textContent=t('Sprawdzam…|Checking…|Перевірка…');
 try{
 networkError=false;
 if(manual)deferred=false;
 const start69=performance.now();const online=await remote66().catch(()=>null);if(online)window.Performance69?.response(performance.now()-start69,'updates');
 server.textContent=t('Serwer · |Server · |Сервер · ')+(online||t('brak odpowiedzi|unavailable|недоступний'));
 if(online){
 put('last',Date.now());last();
 if(!ready&&newer(online,pending||currentVersion)){pending=online;deferred=false;progress66()}
 }
 reg=await sw.getRegistration()||reg;
 if(!reg)reg=await sw.register('./sw.js',{updateViaCache:'none'});
 if(!reg.installing)await reg.update();
 const active=await version();
 if(ready)status.textContent=readyTitle;
 else if(!pending)status.textContent=reg.installing||reg.waiting?t('Pobieranie aktualizacji…|Downloading…|Завантаження…'):online===currentVersion&&active===currentVersion?t('Masz aktualną wersję.|You’re up to date.|У вас остання версія.'):error
 }catch{networkError=true;if(!ready)status.textContent=error}
 finally{checking=false;checkBtn.disabled=false;progress66()}
 }
 now.onclick=()=>ready?reload(true):check(true);later.onclick=()=>{deferred=true;banner.hidden=true;status.textContent=pending?retry:t('Nowa wersja przy następnym uruchomieniu.|Update on next launch.|Оновлення під час наступного запуску.')};
 window.checkInPlace67=()=>{
 deferred=false;
 if(ready){status.textContent=readyTitle;display();return}
 if(pending)display();
 if(!navigator.onLine)server.textContent=t('Serwer · offline|Server · offline|Сервер · офлайн');
 return check(true)
 };
 checkBtn.onclick=()=>ready?reload(true):window.checkInPlace67();auto.oninput=e=>e.stopPropagation();auto.onchange=()=>{put('auto',auto.checked?'on':'off');if(auto.checked)check()};
 const observer=new MutationObserver(display);observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 new MutationObserver(display).observe(document.body,{attributes:true,attributeFilter:['class']});
 sw.ready.then(r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));version();if(!r.installing)check()});
 window.Performance69?.repeat(()=>{if(auto.checked&&!ready)check()},60000);
 function resume64(){
 if(document.hidden)return;
 display();probe64();check()
 }
 window.addEventListener('online',()=>{lastCheck=0;resume64()});
 window.addEventListener('pageshow',resume64);
 window.addEventListener('focus',resume64);
 document.addEventListener('visibilitychange',()=>{
 if(document.hidden)return;
 if(deferred&&ready&&!$('health60')?.open){deferred=false;if(safe()&&!dirty&&!$('prefs').open&&!$('about617').open){reload();return}}
 resume64()
 });
});
