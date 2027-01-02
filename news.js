'use strict';
let releaseList=[self.latest203];
const currentVersion=releaseList[0].version;
const newsKey196='fajranto:news:'+localName+':',normalSeen196=newsKey196+currentVersion;
const seenKey=normalSeen196;
const newsDialog=$('newsDialog');
let thankTimer;
for(const el of document.querySelectorAll('[data-version]'))el.textContent=currentVersion;
function archive203(){
 if(releaseList.length>1)return;
 releaseList=self.fajrantoReleases;
const old01=document.createElement('optgroup');old01.label=loc312('Archiwum · dawna numeracja','Archive · previous numbering','Архів · попередня нумерація');
for(const item of releaseList)(item.legacy?old01:$('newsVersion')).append(new Option(loc312("Wersja ","Version ","Версія ")+item.version,item.version));
$('newsVersion').append(old01);
}
function populateNews(){
 const item=releaseList.find(r=>r.version===$('newsVersion').value)||releaseList[0];
 const content=$('newsContent');content.replaceChildren();
 if($('newsVersion').hidden){digest196(content,item);return}
 // The optional picker still shows the entire unabridged release.
 if(item.intro)content.append(overview196(item));
 const detail=item.intro?notesSection196(content):content;
 releaseNotes196(detail,item);
 if(item.topic&&item.topic!=='history')actionRow196(detail,item.topic)
}
const nt196=(s)=>loc312(...s.split('|'));
function ne196(tag,cls='',label=''){
 const e=document.createElement(tag);if(cls)e.className=cls;if(label)e.textContent=label;return e
}
function nb196(label,fn,cls=''){
 const b=ne196('button',cls,label);b.type='button';b.onclick=fn;return b
}
function short196(r){
 if(r.short||r.intro)return r.short||r.intro;
 const first=(r.added?.[0]||r.changed?.[0]||r.fixed?.[0]||r.removed?.[0]||'').trim();
 const clause=first.split(/[:：]|\.(?:\s|$)|\s[—–]\s/)[0].trim();
 return clause.length>68?clause.slice(0,66).replace(/\s+\S*$/,'')+'…':clause||nt196('Informacje o wydaniu|Release notes|Опис випуску')
}
function kind196(r){
 return r.actionRequired?'important':r.kind||(r.added?.length?'new':r.fixed?.length?'fix':'better')
}
function badge196(kind){
 const labels={
  new:'Nowość|New|Новинка',better:'Ulepszenie|Improvement|Покращення',fix:'Poprawka|Fix|Виправлення',
  security:'Bezpieczeństwo|Security|Безпека',important:'Ważne|Important|Важливо'
 };
 const badge=ne196('span','kind196',nt196(labels[kind]||labels.better));
 badge.setAttribute('data-kind',kind);
 return badge
}
function overview196(item,since){
 const overview=ne196('div','overview196'),row=ne196('div','meta196');
 row.append(badge196(kind196(item)),ne196('span','date196',item.date));
 overview.append(row,ne196('h3','',short196(item)));
 if(since){
  const prefix=nt196('Od wersji|Since|Після версії');
  overview.append(ne196('p','since196',prefix+' '+since.version.replace(' Beta','')+' · '+nt196('Liczba wydań|Releases|Випусків')+' '+since.count))
 }
 if(item.summary)overview.append(ne196('p','',item.summary));
 if(item.tip){
  const tip=ne196('div','tip196');
  tip.append(ne196('strong','',nt196('Co muszę zrobić?|What do I need to do?|Що мені потрібно зробити?')),ne196('p','',item.tip));overview.append(tip)
 }
 return overview
}
function notesSection196(content){
 const section=ne196('section','notes196');
 section.id='newsDetails196';
 section.setAttribute('aria-label',nt196('Zmiany w aktualizacji|Release notes|Зміни в оновленні'));
 content.append(section);return section
}
function releaseNotes196(target,item,recaps=true){
 const sections=[['added','Nowość|New|Новинка','+'],['changed','Ulepszenie|Improvement|Покращення','↗'],['fixed','Poprawka|Fix|Виправлення','✓'],['removed','Usunięto|Removed|Видалено','−']];
 const items=[item,...(recaps?item.includes||[]:[]).map(v=>releaseList.find(r=>r.version===v)).filter(Boolean)];
 for(const release of items){
  if(items.length>1)target.append(ne196('h3','releaseVersion611',nt196(release===item?'Ta aktualizacja|This update|Це оновлення':'Podsumowanie|Recap|Підсумок')+' · '+release.version));
  for(const [key,title,sign] of sections){
   const notes=release[key]||[];if(!notes.length)continue;
   const block=ne196('div','releaseRow '+key),icon=ne196('span','',sign),body=ne196('div'),ul=ne196('ul');
   icon.setAttribute('aria-hidden','true');
   for(const note of notes)ul.append(ne196('li','',note));
   body.append(ne196('b','',nt196(title)),ul);block.append(icon,body);target.append(block)
  }
 }
 if(item.trial){
  const aside=ne196('div','trial196');
  aside.append(ne196('strong','',nt196('Bezpieczeństwo|Security|Безпека')),ne196('p','',item.trial));
  target.append(aside)
 }
}
// Old installations have an acknowledgement per version, scoped to the app path.
// No history, financial data, or profile is copied into the read marker.
function window196(){
 const latest=releaseList[0];
 try{
  if(localStorage.getItem(seenKey)!=='ok'&&localStorage.getItem(normalSeen196)!=='ok'){
   const i=releaseList.findIndex((r,index)=>index>0&&localStorage.getItem(newsKey196+r.version)==='ok');
   if(i>1)return {editions:releaseList.slice(0,i),since:{version:releaseList[i].version,count:i}}
  }
 }catch{}
 return {editions:[latest],since:null}
}
function acknowledge196(){
 try{localStorage.setItem(seenKey,'ok');if(seenKey!==normalSeen196)localStorage.setItem(normalSeen196,'ok')}catch{}
}
function profileNews196(){
 try{return window.SmartNews196?.profile()||{}}catch{return {}}
}
function safeAction196(){
 return typeof window!=='undefined'&&window.SmartNews196?.canOpen?.()&&
  !document.querySelector('dialog[open]:not(#newsDialog):not(#about617):not(#prefs)')&&
  (!$('prefs')?.open||$('about617')?.open)
}
async function follow196(topic,lumi){
 if(!lumi&&topic==='history'){showNews(true);$('newsTitle').focus({preventScroll:true});return}
 const failed=()=>{
  const message=$('newsStatus196');
  if(message)message.textContent=nt196('Dokończ bieżącą czynność i spróbuj ponownie.|Finish the current task and try again.|Завершіть поточну дію та повторіть спробу.')
 };
 const publicGuide=topic==='history'&&!lumi;
 if(!safeAction196()){failed();return}
 newsDialog.close();
 // Only leave the read-only About screen and its navigation menu.
 // An editor, PIN dialog or recovery step always blocks this shortcut.
 if($('about617')?.open){$('about617').close();if($('prefs')?.open)$('prefs').close()}
 let opened=false;
 try{opened=lumi?window.LumiNews196.open(topic):await window.SmartNews196.show(topic)}catch{}
 if(opened){acknowledge196();return}
 if(!document.querySelector('dialog[open]')){newsDialog.showModal();failed()}
}
function actionRow196(parent,topic){
 const history=topic==='history',can=safeAction196();
 if(!history&&!can)return;
 const actions=ne196('div','actions196');
 const show=nb196(nt196(history?'Pokaż mi historię|Show history|Показати історію':'Pokaż mi|Show me|Показати'),()=>follow196(topic,false));
 show.setAttribute('data-show196',topic);
 if(history)show.id='newsHistory196';
 actions.append(show);
 if(can&&typeof window!=='undefined'&&window.LumiNews196?.open){
  const lumi=nb196(nt196('Wyjaśnij z Lumi|Ask Lumi|Запитати Lumi'),()=>follow196(topic,true));
  lumi.setAttribute('data-lumi196',topic);actions.append(lumi)
 }
 parent.append(actions)
}
function digest196(target,item){
 const profile=profileNews196(),{editions,since}=window196();
 const digest=ne196('div','digest196');digest.id='newsDigest196';
 const missing=editions.slice(1);
 const important=editions.filter(r=>r.actionRequired);
 const pending=profile.canOpen&&window.E2EE182?.pending;
 const priority=pending||important.length;
 const next=pending?nt196('Sprawdź stan szyfrowania w Prywatności. Zachowaj klucz do czasu potwierdzenia.|Check encryption in Privacy. Keep your key until confirmation.|Перевірте стан шифрування в меню приватності. Зберігайте ключ до підтвердження.'):important[0]?.actionRequired;
 const overview=overview196(priority?{...item,tip:next}:item,since);
 digest.append(overview);
 function highlight(type,topic,heading,body){
  const row=ne196('section','highlight196');row.setAttribute('data-topic',topic||'');
  row.append(badge196(type),ne196('h4','',heading));
  if(body)row.append(ne196('p','',body));
  if(topic&&topic!=='history')actionRow196(row,topic);
  digest.append(row)
 }
 if(pending)highlight('important','privacy',nt196('Potwierdź stan aktywacji|Check activation status|Перевірте стан активації'));
 for(const r of important)highlight('important',r.topic,short196(r),r.actionRequired);
 actionRow196(overview,'history');
 // Never discard security information when ranking the optional recommendations.
 // The invite-only pilot is archived. Its restriction no longer describes the current release.
 const superseded=editions.some(r=>r.version==='0.6.202 Beta');
 const safety=missing.filter(r=>kind196(r)==='security'&&!(superseded&&r.version==='0.6.201 Beta'));
 const recent=safety[0];
 if(recent){
  const securityLabel=recent.short||recent.intro||short196(recent);
  highlight('security',recent.topic,securityLabel,recent.summary||recent.added?.[0])
 }
 const preferred=[];
 if(profile.ready){
  if(profile.driver)preferred.push('driver');
  if(profile.hourly)preferred.push('pay');
  if(profile.cloud)preferred.push('cloud')
 }
 const suggestions={
  driver:'Smart wyróżnia zmiany dotyczące dostaw. Sprawdź skróty w profilu kierowcy.|Smart highlights delivery updates. Check your driver shortcuts.|Smart виділяє зміни в доставках. Перегляньте ярлики водія.',
  pay:'Smart wyróżnia zmiany stawek i rozliczeń godzinowych. Tu sprawdzisz zasady swojej umowy.|Smart highlights changes to hourly pay. Review your contract settings here.|Smart виділяє зміни в погодинній оплаті. Тут можна перевірити умови договору.',
  cloud:'Smart wyróżnia zmiany w synchronizacji. Tu sprawdzisz połączenie z chmurą.|Smart highlights sync updates. Check your cloud connection here.|Smart виділяє зміни синхронізації. Тут можна перевірити зв’язок із хмарою.'
 };
 const relevant=missing.filter(r=>!['security','important'].includes(kind196(r)));
 const match=preferred.map(topic=>relevant.find(r=>r.topic===topic)).find(Boolean);
 if(match){
  highlight(kind196(match),match.topic,short196(match),match.summary||match.added?.[0])
 }else if(preferred.length&&preferred[0]!==recent?.topic){
  const topic=preferred[0];
  highlight('better',topic,nt196('Dla Ciebie|For you|Для вас'),nt196(suggestions[topic]))
 }
 // A mixed set should also show what changed outside the security flow.
 const other=relevant.find(r=>r!==match);
 if(other&&(!preferred.length||!recent)){
  highlight(kind196(other),other.topic,short196(other),other.summary||(!other.short?'':other.added?.[0]))
 }
 target.append(digest);
 const detail=notesSection196(target);
 releaseNotes196(detail,item);
 if(missing.length){
  detail.append(ne196('h3','range196',nt196('Pozostałe wydania od ostatniej wizyty|Other updates since your last visit|Інші випуски після останнього візиту')));
  timeline196(detail,missing,false)
 }
}
function timeline196(parent,items,archive){
 const list=ne196('div','timeline196');
 if(archive)list.id='newsArchive196';
 const more=nb196(nt196('Pokaż starsze wydania|Show older releases|Показати попередні випуски'),()=>append(20),'history196');
 if(archive)more.id='newsMore196';
 else more.id='missedMore196';
 let loaded=0;
 function append(amount){
  const batch=items.slice(loaded,loaded+amount);
  for(const r of batch){
   // The separate archive is an index. Skipped releases in What's New read inline.
   const d=ne196(archive?'details':'article','edition196'),heading=ne196(archive?'summary':'h4');
   const text=ne196('span'),meta=ne196('span','meta196');
   d.setAttribute('data-version',r.version);
   meta.append(ne196('span','version196',r.version),badge196(kind196(r)));
   text.append(meta,ne196('span','short196',short196(r)));heading.append(text);d.append(heading);
   function render(){
    if(r.date)d.append(ne196('p','date196',r.date));
    if(r.summary)d.append(ne196('p','',r.summary));
    if(r.actionRequired||r.tip)d.append(ne196('p','',r.actionRequired||r.tip));
    releaseNotes196(d,r,archive);
    if(r.topic&&r.topic!=='history')actionRow196(d,r.topic)
   }
   if(archive)d.ontoggle=()=>{
    if(!d.open)return;
    d.ontoggle=null;render()
   };
   else render();
   list.append(d)
  }
  loaded+=batch.length;more.hidden=loaded>=items.length
 }
 append(10);parent.append(list,more);
 if(!archive&&!more.hidden)newsDialog.addEventListener('scroll',loadMissed196,{passive:true})
}
// Load long catch-up lists in small batches. Keep the button for keyboard users.
function loadMissed196(){
 const more=$('missedMore196');
 if(more&&!more.hidden&&newsDialog.open&&more.getBoundingClientRect().top<=newsDialog.getBoundingClientRect().bottom+240)more.click();
 if(!more||more.hidden)newsDialog.removeEventListener('scroll',loadMissed196)
}
let catalog196;
function searchNews196(){
 if(catalog196)return catalog196;
 const tr=(...a)=>loc312(...a);
 const menu=$('newsVersion'),archive=menu.lastElementChild,options=Array.from(menu.options);
 const box=document.createElement('div'),query=document.createElement('input'),clear=document.createElement('button'),count=document.createElement('p');
 box.id='newsSearch196';query.id='newsQuery196';query.type='search';query.autocomplete='off';query.spellcheck=false;
 query.placeholder=tr('Szukaj tematu lub wersji','Search topics or versions','Шукати тему або версію');
 query.setAttribute('aria-label',query.placeholder);query.setAttribute('aria-controls','newsVersion newsContent');
 clear.id='newsClear196';clear.type='button';clear.textContent='×';clear.setAttribute('aria-label',tr('Wyczyść wyszukiwanie','Clear search','Очистити пошук'));
 count.id='newsCount196';count.setAttribute('role','status');
 box.append(query,clear,count,menu);$('newsTitle').after(box);
 const fold=s=>s.toLowerCase().replace(/ł/g,'l').normalize('NFD').replace(/[\u0300-\u036f]/g,'');
 let index;
 function filter(){
  const q=fold(query.value.trim()),previous=menu.value,terms=q.split(/\s+/);
  if(q&&!index)index=releaseList.map(r=>fold([r.version,r.short,r.actionRequired,r.date,r.intro,r.summary,r.tip,r.trial,...(r.added||[]),...(r.changed||[]),...(r.fixed||[]),...(r.removed||[])].join(' ')));
  const matches=options.filter((o,i)=>!q||terms.every(word=>index[i].includes(word)));
  // Removing filtered options also works with the native iOS picker.
  const part=document.createDocumentFragment();archive.replaceChildren();
  for(const opt of matches)(releaseList[opt.index196].legacy?archive:part).append(opt);
  if(archive.childElementCount)part.append(archive);
  menu.replaceChildren(part);menu.disabled=!matches.length;clear.hidden=!query.value;
  count.textContent=!matches.length?tr('Brak wyników. Spróbuj innego hasła.','No results. Try another search.','Немає результатів. Змініть запит.'):
   tr('Wersje','Versions','Версії')+' · '+matches.length+(q?' / '+options.length:'');
  if(matches.length){
   if(q&&matches.some(o=>o.value===previous))menu.value=previous;else menu.selectedIndex=0;
   populateNews()
  }else $('newsContent').replaceChildren()
 }
 options.forEach((opt,i)=>opt.index196=i);
 query.oninput=filter;clear.onclick=()=>{query.value='';filter();query.focus()};
 catalog196={box,restore(){
  query.value='';
  const part=document.createDocumentFragment();archive.replaceChildren();
  for(const opt of options)(releaseList[opt.index196].legacy?archive:part).append(opt);
  if(archive.childElementCount)part.append(archive);
  menu.replaceChildren(part);menu.disabled=false;menu.selectedIndex=0;
 },reset(){query.value='';filter()}};
 return catalog196
}
let newsTools196;
function newsViews196(){
 if(newsTools196)return newsTools196;
 const search=searchNews196(),head=ne196('div','nav196');
 const back=nb196(nt196('‹ Co nowego|‹ What’s new|‹ Що нового'),()=>overview(), 'back196');
 back.id='newsBack196';
 const toggle=nb196('',()=>browse(search.box.hidden),'search196');
 toggle.id='newsSearchToggle196';toggle.setAttribute('aria-controls','newsSearch196');
 const status=ne196('p','error196');status.id='newsStatus196';status.setAttribute('role','status');
 head.append(back,toggle);$('newsTitle').after(head);$('newsContent').after(status);
 function top(){
  status.textContent='';newsDialog.scrollTop=0
 }
 function overview(){
  head.hidden=true;search.box.hidden=true;
  $('newsTitle').textContent=nt196('Co nowego w Fajranto?|What’s new in Fajranto?|Що нового у Fajranto?');
  $('latestLabel').hidden=false;$('newsVersion').hidden=true;
  search.restore();populateNews();top();
  if(newsDialog.open)$('newsTitle').focus({preventScroll:true})
 }
 function browse(active){
  head.hidden=false;search.box.hidden=!active;
  toggle.setAttribute('aria-expanded',String(active));
  const label=nt196(active?'Wróć do listy wydań|Back to release list|До списку випусків':'Szukaj w historii|Search updates|Шукати в історії');
  toggle.title=label;toggle.setAttribute('aria-label',label);
  toggle.textContent=active?'×':'';
  $('latestLabel').hidden=true;$('newsVersion').hidden=false;
  $('newsTitle').textContent=nt196('Historia aktualizacji|Update history|Історія оновлень');
  if(active){search.reset();$('newsQuery196').focus({preventScroll:true})}
  else{
   const content=$('newsContent');content.replaceChildren();timeline196(content,releaseList,true)
  }
  top()
 }
 newsTools196={browse,overview};
 return newsTools196
}
function showNews(manual=false,preview=false){
 if(!manual){
  if(!preview)try{if(localStorage.getItem(seenKey)==='ok')return}catch{}
  if(document.querySelector('dialog[open]')){
   if(!newsDialog.open&&!preview)document.addEventListener('close',()=>showNews(),{once:true,capture:true});return
  }
 }
 if(newsDialog.open&&(!manual||!$('newsVersion').hidden))return;
 $('newsTitle').tabIndex=-1;
 archive203();
 const views=newsViews196();
 if(manual)views.browse(false);
 else{
  // Local startup enables commands immediately after showNews. Wait for readiness
  // without moving a reader who has started scrolling through the notes.
  views.overview();
  if(!preview&&!safeAction196()){
   const first=$('newsDigest196');
   const refresh=left=>{
    if(!newsDialog.open||first!==$('newsDigest196')||!$('latestLabel')||$('latestLabel').hidden||newsDialog.scrollTop>0||$('newsDetails196')?.contains(document.activeElement))return;
    if(safeAction196())populateNews();
    else if(left)setTimeout(()=>refresh(left-1),150)
   };
   requestAnimationFrame(()=>refresh(12))
  }
 }
 if(!newsDialog.open){
  // Focusing the sticky confirmation button scrolls past the security notice in WebKit.
  $('newsOk').removeAttribute('autofocus');
  $('newsTitle').setAttribute('autofocus','');
  newsDialog.showModal();
  $('newsTitle').focus({preventScroll:true})
 }
 newsDialog.scrollTop=0
}
$('newsVersion').onchange=()=>{populateNews();newsDialog.scrollTop=0};
$('newsOk').onclick=()=>{
 acknowledge196();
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
 if(!sw||window.Temp8?.enabled){status.textContent=t('Aktualizacje offline są niedostępne.|Offline updates unavailable.|Офлайн-оновлення недоступні.');checkBtn.disabled=auto.disabled=true;return}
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
 let ready='',pending='',reg,checking=false,loading=false,deferred=false,dirty=false,networkError=false,lastCheck=0;
 const readyTitle=heading.textContent,readyInfo=info.textContent,checkTitle=checkBtn.textContent;
 const retry=t('Ponów pobieranie|Retry download|Повторити завантаження');
 const server=node('p','server66');stamp.after(server);
 const rescue='0.6.279 Recovery',normal='0.6.284 Beta';
 const activate=t('Ponów aktywację|Retry activation|Повторити активацію');
 const waitingText=t('Pliki są gotowe. Zapisz pracę i zamknij pozostałe karty Fajranto. Jeśli to nie pomoże, zamknij aplikację i otwórz ją ponownie. Nie usuwaj danych.|Files are ready. Save your work and close other Fajranto tabs. If needed, close and reopen the app. Do not clear data.|Файли готові. Збережіть роботу й закрийте інші вкладки Fajranto. За потреби перезапустіть застосунок. Не видаляйте дані.');
 const error=t('Nie udało się sprawdzić wersji. Spróbuj ponownie online.|Could not check the version. Retry online.|Не вдалося перевірити версію. Спробуйте онлайн.');
 const unsupported=t('Nie można bezpiecznie otworzyć tej wersji. Zachowaj dane i poczekaj na zgodną aktualizację.|Cannot safely open this version. Keep your data and wait for a compatible update.|Цю версію не можна безпечно відкрити. Збережіть дані та зачекайте на сумісне оновлення.');
 const path=new URL('./sw.js',document.baseURI).href;
 const known=w=>w?.scriptURL===path;
 const observed=new WeakSet(),retried=new WeakSet(),observedRegs283=new WeakSet();
 const offline283=()=>t('Brak połączenia. Możesz nadal pracować.|Offline. You can keep working.|Немає зв’язку. Можна працювати далі.')+
  (auto.checked||retryOnline283?' '+t('Sprawdzę wersję po powrocie sieci.|I’ll check again on reconnection.|Перевірю версію після відновлення мережі.'):'');
 const verifying283=t('Sprawdzam pliki przed odświeżeniem…|Checking files before reloading…|Перевіряємо файли перед оновленням…');
 const scope283=new URL('./',document.baseURI).href;
 const ours283=r=>!!r&&(!r.scope||r.scope===scope283)&&[r.active,r.waiting,r.installing].filter(Boolean).every(known);
 let prefsDraft283=false,current283=false,postponed283='',retryOnline283=false;
 // A matching local worker cannot by itself attest to the latest version on the server.
 const deep283=v=>{const [major,minor,patch]=v.split(' ')[0].split('.').map(Number);return v.endsWith(' Beta')&&(major>0||minor>6||minor===6&&patch>=283)};
 function bounded283(p,ms=12000){
  let timer;
  return Promise.race([p,new Promise((_,reject)=>{timer=setTimeout(()=>reject(Error('Update check timed out')),ms)})]).finally(()=>clearTimeout(timer))
 }
 let waiting=null,active=null,watchdog,slow=false,seq=0,edits=0;
 function accepts(v){
  if(v===currentVersion)return false;
  if(v===rescue)return currentVersion===normal;
  if(v===normal&&currentVersion===rescue)return true;
  if(typeof v!=='string'||!/^\d+\.\d+\.\d+ Beta$/.test(v))return false;
  const a=v.split(' ')[0].split('.').map(Number),b=currentVersion.split(' ')[0].split('.').map(Number);
  const i=a.findIndex((x,j)=>x!==b[j]);return i>=0&&a[i]>b[i]
 }
 function edit283(e){
  edits++;
  const path=e.composedPath?.()||[];
  if(!path.includes(auto)&&path.includes($('prefs'))&&path.some(n=>n.matches?.('input,textarea,select,[contenteditable]')))prefsDraft283=true
 }
 $('prefs').addEventListener('close',()=>{prefsDraft283=false});
 for(const type of ['input','change'])document.addEventListener(type,edit283,true);
 // Resuming in a different context must not complete an old reload request.
 window.addEventListener('pagehide',()=>{edits++});
 document.addEventListener('visibilitychange',()=>{if(document.hidden)edits++});
 for(const type of ['input','change'])main.addEventListener(type,e=>{
  const nodes=e.composedPath();
  if(nodes.some(n=>n.matches?.('input,textarea,select,[contenteditable]'))&&!nodes.some(n=>n.matches?.('dialog')))dirty=true
 });
 function safe(){
  let focus=document.activeElement;
  while(focus?.shadowRoot?.activeElement)focus=focus.shadowRoot.activeElement;
  return !busy&&!syncing&&!conflictRow&&!recovering645&&!stopped&&!exiting&&toolsReady&&!document.hidden&&
    !window.E2EE182?.running&&!window.E2EE182?.pending&&!window.E2EE182?.locked&&
    !document.body.classList.contains('guarded')&&!document.querySelector('dialog[open]:not(#prefs):not(#health60):not(#about617)')&&
    !focus?.matches('input,textarea,select')&&!focus?.isContentEditable
 }
 function ask(w,message,timeout=2000){
  if(!known(w))return Promise.resolve();
  return new Promise(resolve=>{
   const channel=new MessageChannel();
   const done=v=>{clearTimeout(timer);channel.port1.close();resolve(v)};
   const timer=setTimeout(()=>done(),timeout);
   channel.port1.onmessage=e=>{if(e.data!=='repairing245')done(e.data)};
   try{w.postMessage(message,[channel.port2])}catch{done()}
  })
 }
 function display(){
  if(!ready&&!pending&&!waiting){banner.hidden=true;checkBtn.textContent=checkTitle;return}
  const prefs=$('prefs').open,diagnostic=$('health60');
  if(diagnostic?.open&&$('updateResult67')){
   if(banner.parentNode!==diagnostic)$('updateResult67').after(banner)
  }else if($('about617').open){
   if(banner.parentNode!==$('about617'))$('updates52').before(banner)
  }else if(prefs){
   if(banner.parentNode!==$('prefs'))$('prefs').prepend(banner)
  }else if(banner.parentNode!==document.body)document.body.append(banner);
  banner.hidden=deferred||document.hidden||!!document.querySelector('dialog[open]:not(#prefs):not(#health60):not(#about617)')||document.body.classList.contains('guarded');
  checkBtn.textContent=ready?nowText:waiting?activate:checkTitle;
 }
 function renderUpdate(){
  const target=ready||pending;
  if(!target&&!waiting){display();return}
  const isRecovery=target===rescue,back=currentVersion===rescue;
  ver.textContent=target?'Fajranto  ·  '+target:'Fajranto';
  if(ready){
   heading.textContent=isRecovery?t('Tryb awaryjny gotowy|Recovery mode ready|Аварійний режим готовий'):back?t('Powrót do zwykłej wersji|Return to standard mode|Повернення до звичайної версії'):readyTitle;
   info.textContent=isRecovery||back?t('Zapisz pracę przed przełączeniem. Nadal korzystasz z tej samej historii i ustawień.|Save your work before switching. Your history and settings stay in place.|Перед перемиканням збережіть роботу. Історія та налаштування залишаться.'):readyInfo;
   now.textContent=isRecovery||back?t('Przełącz teraz|Switch now|Перемкнути зараз'):nowText
  }else if(waiting){
   heading.textContent=t('Oczekiwanie na aktywację|Waiting for activation|Очікування активації');
   info.textContent=slow?waitingText:t('Pliki pobrane. Czekam na uruchomienie wersji.|Files downloaded. Waiting for activation.|Файли завантажено. Очікуємо активацію.');
   now.textContent=activate
  }else{
   heading.textContent=t('Dostępna aktualizacja|Update available|Доступне оновлення');
   info.textContent=!networkError&&(checking||reg?.installing)?t('Pobieranie plików…|Downloading files…|Завантаження файлів…'):t('Nie ukończono pobierania. Możesz nadal pracować.|Download incomplete. You can continue working.|Завантаження не завершено. Можна працювати далі.');
   now.textContent=retry
  }
  now.disabled=checking||loading;status.textContent=ready?heading.textContent:info.textContent;display()
 }
 async function reload(){
  if(!ready||loading||checking)return;
  if(!safe()){info.textContent=status.textContent=wait;display();return}
  deferred=false;postponed283='';
  const target=ready,worker=active,confirmedEdits=edits;
  if(!worker||sw.controller!==worker){probe();return}
  const notes=$('health60')?.open&&Array.from($('health60').querySelectorAll('textarea')).some(e=>!e.readOnly&&e.value.trim());
  if((dirty||notes||prefsDraft283&&$('prefs').open)&&!confirm(t('Odświeżenie wyczyści niezapisane pola. Kontynuować?|Reloading clears unsaved fields. Continue?|Незбережені поля буде очищено. Продовжити?')))return;
  loading=true;now.disabled=checkBtn.disabled=true;
  info.textContent=status.textContent=verifying283;
  let v,complete;
  try{
   const deep=deep283(target);
   [v,complete]=await Promise.all([ask(worker,'version52'),ask(worker,deep?'verify283':'offline240',deep?45000:10000)])
  }catch{complete=false}
  if(target!==ready||sw.controller!==worker){
   loading=false;now.disabled=checkBtn.disabled=false;
   await probe();return
  }
  const unchanged=edits===confirmedEdits&&safe();
  if(v!==target||complete!==true||worker.state!=='activated'||!unchanged){
   loading=false;now.disabled=checkBtn.disabled=false;
   if(deferred&&!unchanged)return;
   info.textContent=status.textContent=unchanged?t('Nie potwierdzono kompletu plików. Spróbuj ponownie. Dane pozostają na urządzeniu.|Could not verify the files. Retry. Data stays on this device.|Не вдалося перевірити файли. Спробуйте ще раз. Дані на пристрої.'):wait;
   return
  }
  location.reload()
 }
 async function probe(){
  const w=sw.controller,ticket=++seq;
  if(active!==w){ready='';active=null;display()}
  const v=await ask(w,'version52');
  if(ticket!==seq||!v||w!==sw.controller||w.state!=='activated')return;
  if(v===currentVersion){
   if(navigator.onLine===false&&!pending&&!ready&&!waiting)status.textContent=offline283();
   else if(current283&&!networkError&&!checking&&!reg?.waiting&&!reg?.installing&&!pending)status.textContent=t('Masz aktualną wersję.|You’re up to date.|У вас остання версія.');
   return v
  }
  if(!accepts(v)){ready=pending='';status.textContent=unsupported;display();return}
  if(ready!==v&&postponed283!==v)deferred=false;
  clearTimeout(watchdog);waiting=null;pending='';active=w;ready=v;renderUpdate();return v
 }
 async function retryActivation(w,manual=false){
  if(!known(w)||w!==reg?.waiting||w.state!=='installed')return;
  const v=await ask(w,'version52');
  if(w!==reg?.waiting||w.state!=='installed')return;
  if(!accepts(v)){
   if(!v){
    if(retried.has(w)&&!manual)return;
    waiting=w;active=null;ready=pending='';slow=true;renderUpdate();return
   }
   if(waiting===w)waiting=null;
   pending='';display();
   if(v!==currentVersion)status.textContent=unsupported;
   return
  }
  if(waiting!==w){waiting=w;slow=false;if(postponed283!==v)deferred=false}
  ready='';active=null;pending=v;renderUpdate();
  if(!manual&&retried.has(w))return;
  retried.add(w);
  try{w.postMessage({activate279:v})}catch{}
  clearTimeout(watchdog);
  watchdog=setTimeout(()=>{
   if(waiting!==w)return;
   if(w.state==='activated')return probe();
   slow=true;renderUpdate()
  },5500)
 }
 function watch(w){
  if(!known(w)||observed.has(w))return;
  observed.add(w);
  const change=()=>{
   if(w.state==='installed'){
    retryActivation(w);
    if(reg?.waiting!==w)setTimeout(()=>{if(!retried.has(w))retryActivation(w)},350)
   }
   if(w.state==='activated')probe();
   if(w.state==='redundant'&&!ready){
    if(waiting===w)waiting=null;
    networkError=true;renderUpdate()
   }
  };
  w.addEventListener('statechange',change);change()
 }
 async function remote66(){
  const ctl=new AbortController(),timer=setTimeout(()=>ctl.abort(),9000);
  try{
   const r=await fetch('./sw.js?check66='+Date.now(),{cache:'no-store',redirect:'error',signal:ctl.signal});
   if(!r.ok||r.redirected)throw Error();
   const m=(await r.text()).match(/cache\s*=\s*root\s*\+\s*['"]v(\d+\.\d+\.\d+)-(beta|recovery)['"]/);
   if(!m)throw Error();
   return m[1]+(m[2]==='beta'?' Beta':' Recovery')
  }finally{clearTimeout(timer)}
 }
 function attach283(r){
  if(!ours283(r))throw Error('Different service worker');
  reg=r;watch(r.installing);watch(r.waiting);
  if(!observedRegs283.has(r)){
   observedRegs283.add(r);
   r.addEventListener('updatefound',()=>{if(reg===r)watch(r.installing)})
  }
 }
 async function check(manual=false){
  if(manual){deferred=false;postponed283=''}
  if(checking||loading||document.hidden||!manual&&(!auto.checked||Date.now()-lastCheck<8000))return;
  if(waiting&&waiting!==reg?.waiting){waiting=null;clearTimeout(watchdog)}
  if(reg?.waiting){await retryActivation(reg.waiting,manual);return}
  current283=false;
  if(navigator.onLine===false){
   retryOnline283||=manual;
   status.textContent=offline283();server.textContent='';return
  }
  retryOnline283=false;
  checking=true;checkBtn.disabled=true;lastCheck=Date.now();networkError=false;
  status.textContent=t('Sprawdzam…|Checking…|Перевірка…');
  try{
   const start=performance.now(),online=await bounded283(remote66(),10000).catch(()=>null);
   if(online)window.Performance69?.response(performance.now()-start,'updates');
   server.textContent=t('Serwer · |Server · |Сервер · ')+(online||t('brak odpowiedzi|unavailable|недоступний'));
   if(!online){networkError=true;status.textContent=navigator.onLine===false?offline283():error;return}
   put('last',Date.now());last();
   if(online!==currentVersion&&!accepts(online)){pending='';status.textContent=unsupported;return}
   if(!ready)pending=online===currentVersion?'':online;
   const registration=await bounded283(sw.getRegistration());
   attach283(registration||await bounded283(sw.register('./sw.js',{updateViaCache:'none'})));
   if(reg.waiting)await retryActivation(reg.waiting,manual);
   else if(!reg.installing)await bounded283(reg.update(),20000);
   watch(reg.installing);watch(reg.waiting);
   current283=navigator.onLine!==false&&online===currentVersion;
   const local=await probe();
   if(!pending&&!ready&&!waiting)status.textContent=navigator.onLine===false?offline283():local===currentVersion&&current283?
    t('Masz aktualną wersję.|You’re up to date.|У вас остання версія.'):local?unsupported:error
  }catch{networkError=true;if(!ready)status.textContent=error}
  finally{checking=false;checkBtn.disabled=loading;renderUpdate()}
 }
 now.onclick=()=>ready?reload():check(true);
 later.onclick=()=>{edits++;postponed283=ready||pending;deferred=true;banner.hidden=true;status.textContent=waiting?waitingText:ready?t('Nowa wersja przy następnym uruchomieniu.|Update on next launch.|Оновлення під час наступного запуску.'):retry};
 window.checkInPlace67=()=>{deferred=false;if(ready){renderUpdate();return}return check(true)};
 checkBtn.onclick=()=>ready?reload():window.checkInPlace67();
 auto.oninput=e=>e.stopPropagation();auto.onchange=()=>{put('auto',auto.checked?'on':'off');if(auto.checked)check()};
 new MutationObserver(display).observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
 new MutationObserver(display).observe(document.body,{attributes:true,attributeFilter:['class']});
 sw.addEventListener('controllerchange',probe);
 sw.addEventListener('message',e=>{if(e.data?.active64&&e.source===sw.controller)probe()});
 sw.ready.then(r=>{
  attach283(r);
  if(!r.waiting)probe();
  if(!r.installing&&!r.waiting)check()
 }).catch(()=>{if(!ready&&!pending&&!waiting)status.textContent=error});
 window.Performance69?.repeat(()=>{if(auto.checked&&!ready)check()},300000);
 function resume64(){
  if(document.hidden)return;
  display();if(!reg?.waiting)probe();if(!ready)check(retryOnline283&&navigator.onLine!==false)
 }
 window.addEventListener('offline',()=>{current283=false;if(!ready&&!pending&&!waiting){status.textContent=offline283();server.textContent=''}});
 window.addEventListener('online',()=>{lastCheck=0;resume64()});
 window.addEventListener('pageshow',resume64);
 window.addEventListener('focus',resume64);
 document.addEventListener('visibilitychange',resume64);
});
