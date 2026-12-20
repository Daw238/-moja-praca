'use strict';
const releaseList=self.fajrantoReleases;
const currentVersion=releaseList[0].version;
const seenKey='fajranto:news:'+localName+':'+currentVersion;
const newsDialog=$('newsDialog');
let thankTimer;
for(const el of document.querySelectorAll('[data-version]'))el.textContent=currentVersion;
for(const item of releaseList)$('newsVersion').add(new Option(loc312("Wersja ","Version ","Версія ")+item.version,item.version));
function populateNews(){
 const item=releaseList[$('newsVersion').selectedIndex];
 const content=$('newsContent');content.replaceChildren();
 for(const [key,title,sign,empty] of [['added',loc312("Dodano","Added","Додано"),'+',loc312("Brak nowych funkcji.","No new features.","Немає нових функцій.")],['fixed',loc312("Poprawiono","Fixed","Виправлено"),'✓',loc312("Brak dodatkowych poprawek.","No additional fixes.","Немає додаткових виправлень.")],['removed',loc312("Usunięto","Removed","Видалено"),'−',loc312("Nic nie usunięto.","Nothing removed.","Нічого не видалено.")]]){
 const block=document.createElement('div'),icon=document.createElement('span'),body=document.createElement('div'),heading=document.createElement('b');
 block.className='releaseRow '+key;icon.textContent=sign;icon.setAttribute('aria-hidden','true');heading.textContent=title;
 body.append(heading);
 for(const note of item[key].length?item[key]:[empty]){
 const p=document.createElement('p');p.textContent=note;body.append(p);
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
