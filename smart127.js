/* Local, reversible handling of individual Lumi suggestions. No payroll mutation. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SmartNotice127=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
function engineIssues(parts,marks={},partialOK=()=>false,comp=[]){
 const by=new Map();for(const p of parts||[]){if(!date(p.d)||!(p.n>0))continue;const a=by.get(p.d)||[];a.push(p);by.set(p.d,a)}
 const out=[];
 for(const [d,ps] of by){const m=marks[d];if([2,3].includes(m)&&!(m===2&&partialOK(d,ps))){const fingerprint=ps.map(p=>[p.a,p.b,p.n].join(':')).sort().join(',');let hash=2166136261;for(const c of fingerprint)hash=Math.imul(hash^c.charCodeAt(0),16777619);out.push({kind:'report',issue:m===3?'engineL4':'engineLeave',focus:d,stamp:(hash>>>0).toString(36)})}}
 for(const c of comp||[]){if(c.validLink||!date(c.day)||!['sunday','holiday','w5'].includes(c.kind))continue;out.push({kind:'report',issue:'engineComp',focus:c.day,reason:c.kind,due:c.until,stamp:(c.linked||'')+'|'+(c.until||'')})}
 return out.sort((a,b)=>a.focus.localeCompare(b.focus)||a.issue.localeCompare(b.issue));
}
// A reminder follows the outstanding backup, not midnight or every shift edit.
// Only a download, confirmation or explicit postponement starts a new cycle.
function backup199(exported,confirmed,snooze){
 const stamp=n=>Number.isSafeInteger(n)&&n>0?n:0;
 const file=stamp(exported),saved=stamp(confirmed);
 return {kind:'backup',issue:file>saved?'verify187':'create187',stamp:String(Math.max(file,saved,stamp(snooze)))}
}
function backupShown199(log,id,interval,now){
 // Respect the selected frequency even when the file is unchanged. A new
 // download goes straight to the inbox instead of causing a second banner.
 const days=[1,7,30].includes(interval)?interval:1;
 return log.some(r=>r.kind==='backup'&&now-r.at<(r.id===id?days:1)*86400000)
}
function backupHint199(verify,context,cloud,encrypted,emergency){
 if(verify)return 'Sprawdź plik bez przywracania danych. Zapis zwykłego pliku JSON potwierdź w sekcji „Przypomnienia i ostatnie kopie”.|Check the file without restoring data. If you saved plain JSON, confirm it in Reminders and recent backups.|Перевірте файл без відновлення даних. Якщо ви зберегли звичайний JSON, підтвердьте збереження в розділі «Нагадування й останні копії».';
 if(!context)return 'Zapisz zaszyfrowany plik poza przeglądarką.|Save an encrypted file outside your browser.|Збережіть зашифрований файл поза браузером.';
 if(!cloud)return 'Jeśli stracisz urządzenie, zapisana osobno kopia i jej hasło pozwolą odzyskać wpisy.|If you lose this device, a separate backup and its password can restore your entries.|Якщо ви втратите пристрій, окрема копія та її пароль допоможуть відновити записи.';
 if(encrypted&&emergency)return 'Na wypadek utraty konta Google możesz też utworzyć kopię awaryjną. Klucz odzyskiwania przechowuj osobno.|If you lose access to Google, an emergency backup can help. Keep the recovery key separate.|На випадок втрати доступу до Google можна створити аварійну копію. Зберігайте ключ відновлення окремо.';
 if(encrypted)return 'Do tej kopii potrzebujesz tego samego konta i klucza z dnia jej utworzenia. Przechowuj klucz osobno.|This backup requires the same account and the key used when it was created. Keep the key separate.|Для цієї копії потрібні той самий обліковий запис і ключ на момент її створення. Зберігайте ключ окремо.';
 return 'Synchronizacja przenosi też usunięcia. Zachowaj osobną zaszyfrowaną kopię i przechowuj hasło z dala od pliku.|Deletions sync too. Save a separate encrypted backup and keep its password apart from the file.|Видалення також синхронізуються. Збережіть окрему зашифровану копію та зберігайте пароль окремо від файлу.'
}
function identity(x,today){
 if(x.kind==='backup'&&x.stamp)return JSON.stringify([x.kind,x.issue,x.stamp]);
 return JSON.stringify([x.kind,x.issue||'',x.focus||x.plan?.day||x.due||(['goal','hours','pay','forecast','report','l4','leave'].includes(x.kind)?today.slice(0,7):today),x.plan?.a??'',x.plan?.b??'',x.reason||'',x.stamp||'',x.settle===true]);}
function clean(rows,now){return Array.isArray(rows)?rows.filter(r=>r&&typeof r.id==='string'&&r.id.length<=360&&typeof r.kind==='string'&&r.kind.length<=40&&typeof r.issue==='string'&&r.issue.length<=40&&typeof r.focus==='string'&&r.focus.length<=10&&typeof r.reason==='string'&&r.reason.length<=20&&['ignore','snooze'].includes(r.status)&&Number.isFinite(r.at)&&r.at>0&&Number.isFinite(r.until)&&r.until>=0&&(r.status==='ignore'||r.until>now)).slice(0,200):[]}
function hidden(rows,x,today,now){
 if(!rows.length)return false;
 const id=identity(x,today),old=x.kind==='backup'&&x.stamp?identity({...x,stamp:''},today):null;
 return rows.some(r=>(r.id===id||r.id===old)&&(r.status==='ignore'||r.until>now))
}
function remember(rows,x,today,status,now,until){const id=identity(x,today);return clean([{id,kind:x.kind,issue:x.issue||'',focus:x.focus||x.plan?.day||x.due||'',reason:x.reason||'',status,at:now,until:status==='snooze'?(Number.isFinite(until)&&until>now&&until<=now+3*86400000?until:now+3600000):0},...rows.filter(r=>r.id!==id)],now)}
return {engineIssues,identity,clean,hidden,remember,backup199,backupShown199,backupHint199}
});
