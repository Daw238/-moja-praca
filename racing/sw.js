/* FDR has a separate cache and scope. No work entries, accounts or main app cache are read. */
const root=self.registration.scope,prefix='fdr:'+root+':',cache=prefix+'0.6.44-private222';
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
 // The versioned URLs bypass earlier standalone workers. All aliases serve the same code.
 const alias=[root+'quiet222.html',root+'cloud222.html'].includes(u.href.split('?')[0]);
 const script=[root+'racing644.js?games222',root+'racing644.js?cloud222'].includes(u.href);
 const target=alias?root+'index.html':script?root+'racing644.js':navigation?root:u.href;
 if(!known.has(target))return;
 e.respondWith((async()=>{
  const c=await caches.open(cache),hit=await c.match(target);
  return hit||fetch(q);
 })());
});
