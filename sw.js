const root=self.registration.scope,cache=root+'v3.1';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','index.html','v3.js','v3.css','app.js','extras.js','config.js','cloud.js','sdk.js','style.css','layout.css','stats.js','privacy.js','verify31.js','lock31.js','push31.js','releases.js','news.js','manifest.webmanifest','fajranto-180.png','fajranto-192.png','fajranto-512.png','sheet1.webp','sheet2.webp','black.webp','kitty.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene14.webp','scene15.webp','scene16.webp','scene17.webp'].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(root+'v')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.url===root+'config.js'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(r.ok)await (await caches.open(cache)).put(e.request,r.clone());return r}).catch(()=>caches.match(e.request)));return}
 if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});
const texts31={test:'Powiadomienia działają!',daily:'Już po pracy? Pamiętaj o wpisaniu godzin.',weekly:'Zobacz, jak minął tydzień pracy.',monthly:'Sprawdź podsumowanie miesiąca.',pay:'Miesięczny cel finansowy osiągnięty!',hours:'Miesięczny cel godzinowy osiągnięty!',payday:'Jutro planowany dzień wypłaty.',release:'Sprawdź nowości w Fajranto.'};
self.addEventListener('push',e=>{
 let events=[];
 try{events=e.data.json().events.filter(k=>Object.hasOwn(texts31,k))}catch{}
 e.waitUntil(self.registration.showNotification('Fajranto',{body:events.map(k=>texts31[k]).join(' ')||'Otwórz aplikację.',icon:new URL('fajranto-192.png',root).href,tag:'fajranto-'+events.join('-')}))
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
