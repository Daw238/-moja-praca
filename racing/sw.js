/* FDR has a separate cache and scope. No work entries, accounts or main app cache are read. */
const root=self.registration.scope,prefix='fdr:'+root+':',cache=prefix+'0.6.44';
const assets=['./','index.html','manifest.webmanifest','racing644.css','racing644.js','icon-192.png','icon-512.png','fdr644.js','fdr644-cars.webp','fdr644-track.webp','../frw639-race.webp','../frw639-career.webp','../frw639-garage.webp','../frw639-tuning.webp','../arcade638-cover.webp','../frw639-spins.webp','../frw639-drive.webp'];
const urls=assets.map(x=>new URL(x,root).href),known=new Set(urls);
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache);await c.addAll(urls.map(url=>new Request(url,{cache:'reload'})));await self.skipWaiting();
})()));
self.addEventListener('activate',e=>e.waitUntil((async()=>{
 for(const k of await caches.keys())if(k.startsWith(prefix)&&k!==cache)await caches.delete(k);
 await self.clients.claim();
})()));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET')return;
 const u=new URL(q.url),navigation=q.mode==='navigate'&&(u.href.split('?')[0]===root||u.href.split('?')[0]===root+'index.html');
 if(!navigation&&!known.has(u.href))return;
 e.respondWith((async()=>{
  const c=await caches.open(cache),hit=await c.match(navigation?root:u.href);
  return hit||fetch(q);
 })());
});
