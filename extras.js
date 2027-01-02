let settings={interval:7},undoRow,toolsReady=false,pending=0;
const localTime=n=>n?new Date(n).toLocaleString(loc312("pl-PL","en-GB","uk-UA"),{dateStyle:'short',timeStyle:'short'}):loc312("brak","none","немає");
// A download request alone does not establish that the file was saved.
function backupDue187(now=Date.now()){
 if(!settings.interval||settings.snooze187>now||(!state.rows.length&&!settings.confirmed&&!settings.exported&&!state.look.work30?.plans?.length))return false;
 if(settings.exported>(settings.confirmed||0))return true;
 return settings.confirmedRev187!==state.rev && now-(settings.confirmed||0)>=settings.interval*86400000
}
function setupTools(){
 const tx=db.transaction('data','readwrite',{startup:true}),s=tx.objectStore('data');
 const m=s.get('settings'),old=s.get('start25'),live=s.get('all');
 old.onsuccess=()=>{if(!old.result)live.onsuccess=()=>{if(live.result)s.put({at:Date.now(),data:live.result},'start25')}};
 tx.oncomplete=()=>{
 if(m.corrupt278)warning(loc312('Nie można odczytać ustawień kopii. Pobierz kopię danych.','Backup preferences unavailable. Download a backup.','Налаштування копій недоступні. Завантажте копію даних.'));
 settings={interval:7,...m.result};toolsReady=true;window.Work30?.refreshSmart654?.();
 $('bell').disabled=false;refreshTools();
 };
 tx.onabort=()=>warning(loc312("Nie udało się utworzyć punktu przywracania. Pobierz kopię na dysk.","Could not create a restore point. Download a JSON backup.","Не вдалося створити точку відновлення. Завантажте копію JSON."));
 $('bell').onclick=()=>panel();
 $('export2').onclick=()=>$('backup').click();
 $('interval').onchange=()=>meta({interval:Number($('interval').value)});
 $('verified').onclick=()=>{
 if(!settings.exported)return alert(loc312("Najpierw pobierz kopię.","Download a backup first.","Спочатку завантажте копію."));
 if(confirm(loc312("Czy plik z ","Is the file from ","Чи файл від ")+localTime(settings.exported)+loc312(" jest już zapisany poza przeglądarką?"," saved outside the browser?"," вже збережено поза браузером?")))meta({confirmed:settings.exported,confirmedRev187:settings.exportRev187??null,snooze187:0});
 };
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)notices()});
 window.Performance69?.repeat(()=>notices(),60000);
}
function meta(patch,done,failed){
 const handle=db,owner=ownerId;
 const tx=db.transaction('data','readwrite'),s=tx.objectStore('data'),req=s.get('settings');
 let next;
 req.onsuccess=()=>{next={interval:7,...req.result,...patch};s.put(next,'settings')};
 tx.oncomplete=()=>{
  if(handle!==db||owner!==ownerId){failed?.();return}
  settings=next;
  try{refreshTools();window.Work30?.refreshSmart654?.()}finally{done?.()}
 };
 tx.onabort=failed||(()=>alert(loc312("Nie udało się zapisać ustawienia.","Could not save setting.","Не вдалося зберегти налаштування.")));
}
function panel(id='push31'){
 if(id==='safe'){
  const d=$('backup617');$('safe').open=true;
  if(!d.open)d.showModal();
  refreshTools();d.scrollTop=0;return
 }
 if(window.Notices269)return Notices269.open(id);
 const d=$('tools');
 for(const el of d.querySelectorAll(':scope > details'))el.open=el.id===id;
 if(!d.open)d.showModal();
 d.scrollTop=0;window.bellState615?.()
}
let undoRev69=-1,undoCurrent237=()=>false;
function refreshTools(){
 if(!toolsReady)return;
 const {rev}=state,handle=db,owner=ownerId,original=state;
 const current237=()=>!stopped&&!exiting&&db===handle&&ownerId===owner&&state===original&&state.rev===rev;
 if(!$('backup617').open){
  if(undoRev69===state.rev&&undoCurrent237()){notices();return}
  undoRev69=state.rev;undoRow=null;undoCurrent237=current237;
  const req=db.transaction('data').objectStore('data').get('undo');
  req.onsuccess=()=>{if(current237()&&undoCurrent237===current237){undoRow=req.result;notices()}};
  req.onerror=()=>{undoRev69=-1};return
 }
 const seq=++pending,s=db.transaction('data').objectStore('data');
 const keys=['undo',...snapshotKeys645];
 const requests=keys.map(k=>s.get(k));
 s.transaction.oncomplete=()=>{
 if(seq!==pending||!current237())return;
 const [undo,conflict,initial,previous,legacy,...list]=requests.map(r=>r.result);
 undoRow=undo;undoCurrent237=current237;undoRev69=rev;
 const entries=[conflict,...list].filter(v=>v&&Number.isFinite(v.at)).sort((a,b)=>b.at-a.at);
 $('interval').value=settings.interval;
 $('info').textContent=loc312("Ostatnia kopia lokalna – ","Latest local backup – ","Остання локальна копія – ")+localTime(entries[0]?.at||initial?.at)+loc312(". Ostatni eksport – ",". Last export – ",". Останній експорт – ")+localTime(settings.exported)+loc312(". Potwierdzony zapis pliku – ",". File save confirmed – ",". Збереження файлу підтверджено – ")+localTime(settings.confirmed)+'.';
 $('history').replaceChildren();
 if(initial)entries.push(initial);if(previous)entries.push(previous);if(legacy)entries.push(legacy);
 for(const entry of entries){
 if(!Number.isFinite(entry.at)||!usable645(entry.data))continue;
 const b=document.createElement('button');
 b.textContent=(entry.transition279==='beforeRecovery279'?loc312('Przed trybem awaryjnym','Before recovery mode','До аварійного режиму'):entry.transition279==='beforeReturn279'?loc312('Przed powrotem do wersji zwykłej','Before returning to standard mode','До повернення у звичайний режим'):entry.release278?loc312('Przed aktualizacją do 0.6.278','Before update to 0.6.278','До оновлення 0.6.278'):entry.upgrade277?loc312('Przed aktualizacją do 0.6.277','Before update to 0.6.277','До оновлення 0.6.277'):entry.conflict?loc312('Przed wyborem wersji','Before conflict resolution','До вибору версії'):entry.daily?loc312('Dzienna','Daily','Денна'):entry===initial?'Start 2.5':entry===previous?'Start 2.4':entry===legacy?'Start 2.3':loc312("Przywróć","Restore","Відновити"))+' · '+localTime(entry.at)+loc312(" · wpisy "," · entries "," · записів ")+entry.data.rows.length;
 b.onclick=()=>{if(current237()&&!busy&&confirm645(entry.data)&&current237()){
 const {rows,look,rate}=entry.data;save({rows,look,rate},$('backup617'),rows.map(r=>r.day).sort().pop()||selected,'restore')
 }};
 $('history').append(b);
 }
 notices();
 };
}
function notices(){
 if(!toolsReady)return;
 window.Pets678?.check();window.Notices269?.tick();
 const n=$('notices');n.replaceChildren();
 const undo=$('undo261'),copy=$('copy261'),bell=$('bell'),options=$('options');
 undo.hidden=!undoRow||!undoCurrent237();
 undo.textContent=undoRow?loc312("Cofnij usunięcie · ","Undo deletion · ","Скасувати видалення · ")+undoRow.day+' · '+clock(undoRow.a):'';
 undo.onclick=()=>{if(undoRow&&undoCurrent237())save({rows:[...state.rows,undoRow]},$('backup617'),undoRow.day,'undo')};
 const u=ui3(),due=backupDue187()&&u.smart654!==false&&!u.smart661?.off?.includes('backup')&&!masked;
 copy.hidden=!due;
 const later=$('later187');
 if(later)later.hidden=!due;
 const hint=$('hint187');
 if(hint)hint.textContent=!due?'':settings.exported>(settings.confirmed||0)?
 loc312('Sprawdź, czy plik jest w folderze pobierania. Potwierdź zapis lub sprawdź plik poniżej.','Check your downloads. Confirm the save or check the file below.','Перевірте завантаження. Підтвердьте збереження або перевірте файл нижче.'):
 loc312('Zapisz aktualną kopię poza przeglądarką.','Save a current copy outside the browser.','Збережіть актуальну копію за межами браузера.');
 copy.onclick=()=>{
 $('safe').open=true;
 $('safe').scrollIntoView({block:'start'});$('secureExport181').focus({preventScroll:true});
 };
 const pendingActions=!undo.hidden||!copy.hidden;
 bell.classList.remove('hasActions');
 bell.setAttribute('aria-label',loc312('Powiadomienia','Notifications','Сповіщення'));
 options.classList.toggle('hasBackup617',pendingActions);
 const pendingLabel=pendingActions?loc312(' · dostępne działania kopii',' · backup actions available',' · доступні дії з копіями'):'';
 options.setAttribute('aria-label',loc312('Ustawienia Fajranto','Fajranto settings','Налаштування Fajranto')+pendingLabel);
 const row=$('backupLink617');
 if(row){row.classList.toggle('hasBackup617',pendingActions);row.setAttribute('aria-label',loc312('Kopie i odzyskiwanie danych','Backups & recovery','Копії та відновлення')+pendingLabel)}

}
let backed41='';
function daily41(previous){
 try{
 const now=new Date(),date=iso(now);
 if(backed41===date||!previous.rows.length&&!previous.look.driver15&&!previous.look.work30&&!previous.look.marks32&&!previous.look.leave119&&!previous.look.l4105&&!previous.look.goals&&!previous.look.quota32)return;
 const key='daily41-'+now.getDay(),tx=db.transaction('data','readwrite'),store=tx.objectStore('data'),req=store.get(key);
 req.onsuccess=()=>{if(req.result?.daily!==date)store.put({daily:date,at:+now,data:previous},key)};
 tx.oncomplete=()=>{backed41=date}
 }catch{}
}
