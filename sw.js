const root=self.registration.scope,cache=root+'v2.4.0';
self.addEventListener('install',e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','index.html','app.js','extras.js','style.css','manifest.webmanifest','180.png','192.png','512.png','sheet1.webp','sheet2.webp','black.webp','kitty.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene14.webp','scene15.webp','scene16.webp','scene17.webp'].map(url=>new Request(url,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(root+'v')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});
