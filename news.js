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
 const item=releaseList[$('newsVersion').selectedIndex];
 const content=$('newsContent');content.replaceChildren();
 for(const [key,title,sign,empty] of [['added',loc312("Dodano","Added","Додано"),'+',loc312("Brak nowych funkcji.","No new features.","Немає нових функцій.")],['changed',loc312('Zmieniono','Changed','Змінено'),'↻',''],['fixed',loc312("Poprawiono","Fixed","Виправлено"),'✓',loc312("Brak dodatkowych poprawek.","No additional fixes.","Немає додаткових виправлень.")],['removed',loc312("Usunięto","Removed","Видалено"),'−',loc312("Nic nie usunięto.","Nothing removed.","Нічого не видалено.")]]){
 if(!item[key]?.length)continue;const block=document.createElement('div'),icon=document.createElement('span'),body=document.createElement('div'),heading=document.createElement('b');
 block.className='releaseRow '+key;icon.textContent=sign;icon.setAttribute('aria-hidden','true');heading.textContent=title;
 const list=document.createElement('ul');body.append(heading,list);
 for(const note of item[key].length?item[key]:[empty]){
 const p=document.createElement('li');p.textContent=note;list.append(p);
 }
 block.append(icon,body);content.append(block);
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
$('newsHistory').onclick=()=>showNews(true);
$('newsOk').onclick=()=>{
 try{localStorage.setItem(seenKey,'ok')}catch{}
 const tools=$('tools');
 newsDialog.close();
 const toast=$('thanks');
 (tools.open?tools:document.body).append(toast);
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
 panel.append(summary,stamp,label,checkBtn,history,status);$('personal').after(panel);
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
 return !busy&&!syncing&&!conflictRow&&!document.hidden&&!document.body.classList.contains('guarded')&&!document.querySelector('dialog[open]:not(#prefs)')&&!document.activeElement?.matches('input,textarea,select')
 }
 function reload(manual=false){
 if(!ready||loading)return;
 if(!safe()||dirty&&!manual){info.textContent=wait;display();return}
 if(dirty&&!confirm(t('Odświeżenie wyczyści niezapisane pola. Kontynuować?|Reloading clears unsaved fields. Continue?|Незбережені поля буде очищено. Продовжити?')))return;
 loading=true;now.disabled=true;now.textContent=t('Odświeżam…|Reloading…|Оновлення…');
 location.reload()
 }
 function display(){
 if(!ready)return;
 const prefs=$('prefs').open;
 if(prefs){
 if(banner.parentNode!==$('prefs'))$('prefs').prepend(banner)
 }else if(banner.parentNode!==document.body)document.body.append(banner);
 banner.hidden=deferred||document.hidden||!!document.querySelector('dialog[open]:not(#prefs)')||document.body.classList.contains('guarded');
 checkBtn.textContent=nowText;
 }
 function report(v){
 if(!v||v===currentVersion||ready===v||!/^\d+\.\d+\.\d+ Beta$/.test(v))return;
 const parts=x=>x.split(' ')[0].split('.').map(Number);
 const old=parts(ready||currentVersion),fresh=parts(v),diff=fresh.findIndex((x,i)=>x!==old[i]);
 if(diff<0||fresh[diff]<old[diff])return;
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
 const change=()=>{if(w.state==='activated')probe64();if(w.state==='redundant'&&!ready)status.textContent=t('Nie udało się pobrać aktualizacji. Spróbuj ponownie.|Download failed. Try again.|Помилка завантаження. Спробуйте ще раз.')};
 w.addEventListener('statechange',change);change()
 }
 async function check(manual=false){
 if(ready&&manual){deferred=false;display();reload(true);return}
 if(checking||document.hidden||!manual&&(!auto.checked||Date.now()-lastCheck<8000))return;
 const error=t('Nie udało się sprawdzić wersji. Spróbuj ponownie online.|Could not check. Retry online.|Не вдалося перевірити. Спробуйте онлайн.');
 if(!navigator.onLine){status.textContent=error;return}
 checking=true;checkBtn.disabled=true;lastCheck=Date.now();status.textContent=t('Sprawdzam…|Checking…|Перевірка…');
 try{
 reg=reg||await sw.getRegistration();if(!reg){lastCheck=0;throw Error()}
 if(!reg.installing)await reg.update();put('last',Date.now());last();
 await version();
 if(ready)status.textContent=heading.textContent;else status.textContent=reg.installing||reg.waiting?t('Pobieranie aktualizacji…|Downloading…|Завантаження…'):t('Masz aktualną wersję.|You’re up to date.|У вас остання версія.')
 }catch{if(!ready)status.textContent=error}
 finally{checking=false;checkBtn.disabled=false}
 }
 now.onclick=()=>reload(true);later.onclick=()=>{deferred=true;banner.hidden=true;status.textContent=t('Nowa wersja przy następnym uruchomieniu.|Update on next launch.|Оновлення під час наступного запуску.')};
 checkBtn.onclick=()=>check(true);auto.oninput=e=>e.stopPropagation();auto.onchange=()=>{put('auto',auto.checked?'on':'off');if(auto.checked)check()};
 const observer=new MutationObserver(display);observer.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 new MutationObserver(display).observe(document.body,{attributes:true,attributeFilter:['class']});
 sw.ready.then(r=>{reg=r;watch(r.installing);r.addEventListener('updatefound',()=>watch(r.installing));version();if(!r.installing)check()});
 setInterval(()=>{if(!document.hidden&&auto.checked&&!ready)check()},60000);
 function resume64(){
 if(document.hidden)return;
 display();probe64();check()
 }
 window.addEventListener('online',()=>{lastCheck=0;resume64()});
 window.addEventListener('pageshow',resume64);
 window.addEventListener('focus',resume64);
 document.addEventListener('visibilitychange',()=>{
 if(document.hidden)return;
 if(deferred&&ready){deferred=false;if(safe()&&!dirty&&!$('prefs').open){reload();return}}
 resume64()
 });
});
