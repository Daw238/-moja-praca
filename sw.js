const root=self.registration.scope,cache=root+'v0.1.6-beta-full';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','index.html','intro13.js','driver.js','driver.css','fun14.js','fun14.css','v3.js','v3.css','languages.js','fx32.js','studio33.js','beta.js','beta.css','art01.js','studio33.css','fx32.css','app.js','extras.js','config.js','cloud.js','sdk.js','style.css','layout.css','stats.js','privacy.js','verify31.js','lock31.js','push31.js','releases.js','news.js','manifest.webmanifest','fajranto-180.png','fajranto-192.png','fajranto-512.png','sheet1.webp','sheet2.webp','black.webp','kitty.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene14.webp','scene15.webp','scene16.webp','scene17.webp'].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(root+'v')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.url===root+'config.js'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(r.ok)await (await caches.open(cache)).put(e.request,r.clone());return r}).catch(()=>caches.match(e.request)));return}
 if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});

const langURL312=new URL('.fajranto-language',root).href;
async function readLang312(){
 try{return (await (await caches.open(root+'preferences')).match(langURL312))?.text() || 'pl'}catch{return 'pl'}
}
const alerts312=[["Powiadomienia działają!", "Notifications are working!", "Сповіщення працюють!"], ["Już po pracy? Pamiętaj o wpisaniu godzin.", "Finished work? Remember to log your hours.", "Роботу завершено? Не забудьте записати години."], ["Zobacz, jak minął tydzień pracy.", "Check your work week.", "Перегляньте підсумки робочого тижня."], ["Sprawdź podsumowanie miesiąca.", "See your monthly summary.", "Перегляньте підсумки місяця."], ["Miesięczny cel finansowy osiągnięty!", "Monthly pay goal reached!", "Місячної фінансової цілі досягнуто!"], ["Miesięczny cel godzinowy osiągnięty!", "Monthly hours goal reached!", "Місячної цілі в годинах досягнуто!"], ["Jutro planowany dzień wypłaty.", "Payday is tomorrow.", "Завтра запланована виплата."], ["Sprawdź nowości w Fajranto.", "See what’s new in Fajranto.", "Перегляньте новини Fajranto."], ["Otwórz aplikację.", "Open the app.", "Відкрийте застосунок."]];
async function notify312(events){
 const lang=await readLang312(),i=lang==='uk'?2:lang==='en'?1:0;
 const names=['test','daily','weekly','monthly','pay','hours','payday','release'];
 const body=events.filter(k=>names.includes(k)).map(k=>alerts312[names.indexOf(k)][i]).join(' ')||alerts312[8][i];
 return self.registration.showNotification('Fajranto',{lang,body,icon:new URL('fajranto-192.png',root).href,tag:'fajranto-'+events.join('-')})
}
self.addEventListener('push',e=>{
 let events=[];
 try{const data=e.data.json();if(Array.isArray(data.events))events=data.events}catch{}
 e.waitUntil(notify312(events))
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const win=windows.find(w=>w.url.startsWith(root));
 if(win)return win.focus();
 return self.clients.openWindow(root)
 })())
});
