'use strict';
// Export is restricted to an unlocked, trusted device. Reading an emergency
// file goes through the shared picker in backup10.js and a guest-only prompt.
(()=>{
 if(window.Temp8?.enabled)return;
 const dialog=$('backup617'),safe=$('safe'),T=loc312;
 function node(tag,id,text){
  const n=document.createElement(tag);if(id)n.id=id;if(text)n.textContent=text;
  return n
 }
 const box=node('details','emergency9');
 const summary=node('summary',null,T('Kopia awaryjna bez Google','Emergency backup without Google','Аварійна копія без Google'));
 const intro=node('p',null,T('Otworzysz ją w trybie lokalnym na dowolnym urządzeniu. Potrzebujesz klucza odzyskiwania z dnia utworzenia kopii.','Open this file in local mode on any device with the recovery key you used to create it.','Відкрийте цей файл у локальному режимі на будь-якому пристрої за допомогою ключа відновлення, що діяв під час створення копії.'));
 const risk=node('p','emergencyRisk9',T('Każdy, kto ma plik i klucz, może odczytać dane bez logowania. Przechowuj je osobno.','Anyone with the file and key can read your data without signing in. Keep them separate.','Кожен, хто має файл і ключ, може прочитати дані без входу. Зберігайте їх окремо.'));
 const create=node('button','emergencyExport9',T('Pobierz kopię awaryjną','Download emergency backup','Завантажити аварійну копію'));
 const status=node('p','emergencyStatus9');
 create.type='button';status.setAttribute('role','status');
 box.hidden=true;box.append(summary,intro,risk,create,status);$('export2').before(box);
 let epoch=0,working=false;
 const trusted=()=>!!ownerId&&window.Access8?.ready()&&window.E2EE182.active&&!window.E2EE182.locked;
 const open=()=>dialog.open&&safe.open&&box.open&&!box.hidden&&!!box.closest('#create10[open]');
 function refresh(){
  box.hidden=!dialog.open||!trusted();
  create.disabled=working||!Secure181.available();
  if(!Secure181.available())status.textContent=T('Szyfrowanie jest niedostępne w tej przeglądarce lub bez bezpiecznego połączenia.','Encryption requires a supported browser and a secure connection.','Для шифрування потрібні сумісний браузер і захищене з’єднання.')
 }
 function invalidate(){epoch++;status.textContent=''}
 const observer=new MutationObserver(()=>{
  if(!open()||$('gate26').open||document.body.classList.contains('guarded'))invalidate();
  refresh()
 });
 observer.observe(dialog,{subtree:true,attributes:true,attributeFilter:['open']});
 observer.observe($('gate26'),{attributes:true,attributeFilter:['open']});
 observer.observe(document.body,{attributes:true,attributeFilter:['class']});
 window.addEventListener('pagehide',invalidate);
 document.addEventListener('visibilitychange',()=>{if(document.hidden)invalidate()});
 create.onclick=async()=>{
  if(working||create.disabled||box.hidden)return;
  status.textContent='';
  const owner=ownerId,handle=db,gate=gateId31,id=++epoch;
  const current=()=>id===epoch&&open()&&!!handle&&db===handle&&owner===ownerId&&
   gate===gateId31&&!document.hidden&&!document.body.classList.contains('guarded')&&!$('gate26').open&&
   !stopped&&!exiting&&!recovering645&&!window.Temp8?.enabled&&toolsReady&&!busy&&
   trusted()&&!E2EE182.running&&!E2EE182.pending&&!conflictRow;
  if(!current()){status.textContent=T('Poczekaj na zakończenie synchronizacji i spróbuj ponownie.','Wait for sync to finish and try again.','Дочекайтеся завершення синхронізації та спробуйте ще раз.');return}
  working=true;refresh();
  try{
   const name=await SecureBackup181.createEmergency(current);
   if(name&&current())status.textContent=T('Rozpoczęto pobieranie. Sprawdź, czy plik jest zapisany poza przeglądarką.','Download started. Make sure the file is saved outside your browser.','Завантаження почалося. Перевірте, чи файл збережено за межами браузера.')
  }catch{if(current())status.textContent=T('Nie utworzono kopii. Spróbuj ponownie.','Could not create the backup. Try again.','Не вдалося створити копію. Спробуйте ще раз.')}
  finally{working=false;refresh()}
 }
})();
