let settings={interval:7},undoRow,toolsReady=false,daysChosen=[],pending=0;
const weekdays=['SU','MO','TU','WE','TH','FR','SA'];
const localTime=n=>n?new Date(n).toLocaleString(loc312("pl-PL","en-GB","uk-UA"),{dateStyle:'short',timeStyle:'short'}):loc312("brak","none","немає");
function setupTools(){
 const tx=db.transaction('data','readwrite'),s=tx.objectStore('data');
 const m=s.get('settings'),old=s.get('start25'),live=s.get('all');
 old.onsuccess=()=>{if(!old.result)live.onsuccess=()=>{if(live.result)s.put({at:Date.now(),data:live.result},'start25')}};
 tx.oncomplete=()=>{
 settings={...settings,...m.result};toolsReady=true;
 $('bell').disabled=false;refreshTools();
 };
 tx.onabort=()=>warning(loc312("Nie udało się utworzyć punktu przywracania. Pobierz kopię na dysk.","Could not create a restore point. Download a JSON backup.","Не вдалося створити точку відновлення. Завантажте копію JSON."));
 $('bell').onclick=()=>panel('push31');
 $('when').value='21:00';
 $('schedule').onclick=()=>schedule(false);
 $('ics').onclick=()=>schedule(true);
 $('off').onclick=()=>meta({alarm:null},()=>{$('schedStatus').textContent=loc312("Wyłączono w aplikacji. Usuń też serię w Kalendarzu.","Disabled in app. Also remove the series from Calendar.","Вимкнено в застосунку. Видаліть також серію подій у Календарі.")});
 $('export2').onclick=()=>$('backup').click();
 $('interval').onchange=()=>meta({interval:Number($('interval').value)});
 $('verified').onclick=()=>{
 if(!settings.exported)return alert(loc312("Najpierw pobierz kopię.","Download a backup first.","Спочатку завантажте копію."));
 if(confirm(loc312("Czy plik z ","Is the file from ","Чи файл від ")+localTime(settings.exported)+loc312(" jest już zapisany w Plikach lub iCloud Drive?"," already saved to Files or iCloud Drive?"," вже збережено у «Файлах» або на iCloud Drive?")))meta({confirmed:settings.exported});
 };
 $('withPay').onchange=previewWidget;
 $('copyStats').onclick=()=>copy('MP23:'+JSON.stringify(summaryData()),'copyStatus');
 $('copyScript').onclick=()=>copy('await ('+widgetProgram.toString().replace('{','{ const loc312=(...a)=>a['+localeIndex312+'];')+')();','scriptStatus');
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)notices()});
 setInterval(notices,30000);
}
function meta(patch,done){
 const tx=db.transaction('data','readwrite'),s=tx.objectStore('data'),req=s.get('settings');
 let next;
 req.onsuccess=()=>{next={interval:7,...req.result,...patch};s.put(next,'settings')};
 tx.oncomplete=()=>{settings=next;refreshTools();done?.()};
 tx.onabort=()=>alert(loc312("Nie udało się zapisać ustawienia.","Could not save setting.","Не вдалося зберегти налаштування."));
}
function panel(id){
 for(const el of $('tools').querySelectorAll(':scope > details'))el.open=el.id===id;
 daysChosen=settings.alarm?.days.slice()||[1,2,3,4,5];
 $('when').value=settings.alarm?.time||'21:00';
 $('schedStatus').textContent=settings.alarm?loc312("Przypomnienie w aplikacji jest aktywne.","In-app reminder enabled.","Нагадування в застосунку ввімкнено."):loc312("Przypomnienie w aplikacji jest wyłączone.","In-app reminder disabled.","Нагадування в застосунку вимкнено.");
 $('copyStatus').textContent=$('scriptStatus').textContent='';
 paintDays();refreshTools();previewWidget();$('tools').showModal();$('tools').scrollTop=0;
}
function paintDays(){
 $('week').replaceChildren();
 [loc312("Pn","Mo","Пн"),loc312("Wt","Tu","Вт"),loc312("Śr","We","Ср"),loc312("Cz","Th","Чт"),loc312("Pt","Fr","Пт"),loc312("So","Sa","Сб"),loc312("Nd","Su","Нд")].forEach((label,i)=>{
 const n=(i+1)%7,b=document.createElement('button');b.textContent=label;
 b.setAttribute('aria-pressed',daysChosen.includes(n));
 b.onclick=()=>{daysChosen=daysChosen.includes(n)?daysChosen.filter(d=>d!==n):[...daysChosen,n];paintDays()};
 $('week').append(b);
 });
}
function refreshTools(){
 if(!toolsReady)return;
 const seq=++pending,s=db.transaction('data').objectStore('data');
 const keys=['undo','start25','start24','start23',...Array.from({length:5},(_,i)=>'previous'+i)];
 const requests=keys.map(k=>s.get(k));
 s.transaction.oncomplete=()=>{
 if(seq!==pending)return;
 const [undo,initial,previous,legacy,...list]=requests.map(r=>r.result);
 undoRow=undo;
 const entries=list.filter(Boolean).sort((a,b)=>b.at-a.at);
 $('interval').value=settings.interval;
 $('info').textContent=loc312("Ostatnia kopia lokalna – ","Latest local backup – ","Остання локальна копія – ")+localTime(entries[0]?.at||initial?.at)+loc312(". Ostatni eksport – ",". Last export – ",". Останній експорт – ")+localTime(settings.exported)+loc312(". Potwierdzony zapis pliku – ",". File save confirmed – ",". Збереження файлу підтверджено – ")+localTime(settings.confirmed)+'.';
 $('history').replaceChildren();
 if(initial)entries.push(initial);if(previous)entries.push(previous);if(legacy)entries.push(legacy);
 for(const entry of entries){
 const b=document.createElement('button');
 b.textContent=(entry===initial?'Start 2.5':entry===previous?'Start 2.4':entry===legacy?'Start 2.3':loc312("Przywróć","Restore","Відновити"))+' · '+localTime(entry.at)+loc312(" · wpisy "," · entries "," · записів ")+entry.data.rows.length;
 b.onclick=()=>{if(confirm(loc312("Zastąpić bieżącą historię i wygląd stanem z ","Replace your current history and appearance with the version from ","Замінити поточну історію й вигляд версією від ")+localTime(entry.at)+'?')){
 const {rows,look,rate}=entry.data;save({rows,look,rate},$('tools'),rows.map(r=>r.day).sort().pop()||selected,'restore')
 }};
 $('history').append(b);
 }
 notices();
 };
}
function notices(){
 if(!toolsReady)return;
 const n=$('notices');n.replaceChildren();
 function add(text,fn){const b=document.createElement('button');b.textContent=text;b.onclick=fn;n.append(b)}
 const now=new Date(),today=iso(now),a=settings.alarm;
 const undo=$('undo261'),copy=$('copy261'),bell=$('bell');
 undo.hidden=!undoRow;
 undo.textContent=undoRow?loc312("Cofnij usunięcie · ","Undo deletion · ","Скасувати видалення · ")+undoRow.day+' · '+clock(undoRow.a):'';
 undo.onclick=()=>{if(undoRow)save({rows:[...state.rows,undoRow]},$('tools'),undoRow.day,'undo')};
 copy.hidden=!(state.rows.length&&settings.interval&&Date.now()-(settings.confirmed||0)>=settings.interval*86400000);
 copy.onclick=()=>{
 $('alarmPanel').open=false;$('safe').open=true;
 $('safe').scrollIntoView({block:'start'});$('export2').focus({preventScroll:true});
 };
 const pendingActions=!undo.hidden||!copy.hidden;
 bell.classList.toggle('hasActions',pendingActions);
 bell.setAttribute('aria-label',loc312("Przypomnienia, kopie i widżet","Reminders, backups and widget","Нагадування, копії та віджет")+(pendingActions?loc312(" · dostępne działania"," · actions available"," · є доступні дії"):''));
 if(a&&a.days.includes(now.getDay())&&clock(now.getHours()*60+now.getMinutes())>=a.time&&!state.rows.some(r=>r.day===today))
 add(loc312("Wpisz dzisiejsze godziny pracy","Log today’s hours","Запишіть години за сьогодні"),()=>{selected=today;render();openEdit()});

}
function schedule(download){
 const time=$('when').value;
 if(!time||!daysChosen.length)return alert(loc312("Wybierz godzinę i przynajmniej jeden dzień.","Choose a time and at least one day.","Виберіть час і хоча б один день."));
 const alarm={days:daysChosen.slice(),time};
 if(download)calendarFile(alarm);
 meta({alarm},()=>{$('schedStatus').textContent=download?loc312("Otwórz plik .ics i zatwierdź wydarzenie w Kalendarzu.","Open the .ics file and confirm the event in Calendar.","Відкрийте файл .ics та підтвердьте подію в Календарі."):loc312("Zapisano w aplikacji. Aby otrzymywać alerty po jej zamknięciu, dodaj plik do Kalendarza.","Saved in app. For alerts while closed, add the file to Calendar.","Збережено в застосунку. Для нагадувань після закриття додайте файл у Календар.")});
}
function calendarFile(a){
 const now=new Date(),d=new Date(now),[h,m]=a.time.split(':').map(Number);
 d.setHours(h,m,0,0);
 while(d<=now||!a.days.includes(d.getDay()))d.setDate(d.getDate()+1);
 const lines=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Fajranto//PL','BEGIN:VEVENT','UID:mp-'+crypto.randomUUID()+'@moja-praca.local','DTSTAMP:'+now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z','DTSTART:'+iso(d).replaceAll('-','')+'T'+pad(h)+pad(m)+'00','DURATION:PT5M','RRULE:FREQ=WEEKLY;BYDAY='+a.days.map(n=>weekdays[n]).join(','),loc312("SUMMARY:Fajranto – wpisz godziny","SUMMARY:Fajranto – log hours","SUMMARY:Fajranto – запишіть години"),loc312("DESCRIPTION:Otwórz aplikację Fajranto i zapisz zmianę.","DESCRIPTION:Open Fajranto and log your shift.","DESCRIPTION:Відкрийте Fajranto та запишіть зміну."),'TRANSP:TRANSPARENT','BEGIN:VALARM','ACTION:DISPLAY','TRIGGER:PT0S',loc312("DESCRIPTION:Wpisz godziny pracy","DESCRIPTION:Log your hours","DESCRIPTION:Запишіть робочі години"),'END:VALARM','END:VEVENT','END:VCALENDAR',''];
 const link=document.createElement('a');link.download='Fajranto.ics';
 link.href=URL.createObjectURL(new Blob([lines.join('\r\n')],{type:'text/calendar;charset=utf-8'}));
 document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(link.href),60000);
}
function summaryData(){
 const parts=Object.values(days).flat();
 return {month:$('month').textContent,hours:duration(parts.reduce((v,p)=>v+p.n,0)),pay:$('withPay').checked?$('total').textContent:'',stamp:localTime(Date.now())};
}
function previewWidget(){
 const x=summaryData();$('widgetSample').textContent=[x.month,x.hours,x.pay,loc312("Stan na ","As of ","Станом на ")+x.stamp].filter(Boolean).join('\n');
}
async function copy(value,id){
 try{await navigator.clipboard.writeText(value);$(id).textContent=loc312("Skopiowano do schowka.","Copied to clipboard.","Скопійовано в буфер обміну.")}
 catch{const box=document.createElement('textarea');box.value=value;$(id).replaceChildren(loc312("Zaznacz i skopiuj ręcznie.","Select and copy manually.","Виділіть і скопіюйте вручну."),box);box.select()}
}
async function widgetProgram(){
 const fm=FileManager.local(),path=fm.joinPath(fm.documentsDirectory(),'mojapraca23.json');
 let x=fm.fileExists(path)?JSON.parse(fm.readString(path)):null;
 if(!config.runsInWidget){
 const a=new Alert();a.title='Fajranto';a.message=loc312("Skopiuj dane miesiąca w aplikacji Fajranto, a następnie wklej je tutaj.","Copy monthly data in Fajranto, then paste it here.","Скопіюйте дані місяця у Fajranto та вставте їх тут.");
 a.addAction(loc312("Wklej podsumowanie","Paste summary","Вставити підсумок"));a.addCancelAction(loc312("Anuluj","Cancel","Скасувати"));
 if(await a.presentAlert()===0){
 try{
 const raw=Pasteboard.pasteString();
 if(!raw||!raw.startsWith('MP23:'))throw Error();
 const v=JSON.parse(raw.slice(5));
 if(!['month','hours','pay','stamp'].every(k=>typeof v[k]==='string'&&v[k].length<70))throw Error();
 x={month:v.month,hours:v.hours,pay:v.pay,stamp:v.stamp};fm.writeString(path,JSON.stringify(x));
 }catch{
 const err=new Alert();err.title=loc312("Brak podsumowania","No summary","Немає підсумку");err.message=loc312("Użyj przycisku Kopiuj dane miesiąca.","Use the Copy monthly data button.","Натисніть «Копіювати дані місяця».");err.addAction('OK');await err.presentAlert();
 }
 }
 }
 const w=new ListWidget();w.backgroundColor=new Color('#111e25');w.setPadding(13,13,13,13);
 function line(t,n,color){const z=w.addText(t);z.font=Font.boldSystemFont(n);z.textColor=new Color(color);z.lineLimit=1;z.minimumScaleFactor=0.55}
 line('FAJRANTO',11,'#76efbc');w.addSpacer();
 if(x){line(x.month,14,'#e1e9ee');line(x.hours,23,'#ffffff');if(x.pay)line(x.pay,17,'#76efbc');w.addSpacer();line(x.stamp,11,'#bccad3')}
 else line(loc312("Wklej dane w Scriptable","Paste data into Scriptable","Вставте дані у Scriptable"),13,'#ffffff');
 if(config.runsInWidget)Script.setWidget(w);else await w.presentSmall();
 Script.complete();
}
