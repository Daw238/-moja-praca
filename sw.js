const root=self.registration.scope,cache=root+'v0.6.45-beta';
const core41=['badges632.webp','gems624-crown.webp','gems624-gold.webp','gems624-diamond.webp','gems624-emerald.webp','gems624-sapphire.webp','gems624-amethyst.webp','gems624-ruby.webp','gems624-citrine.webp','gems624-obsidian.webp','gems624-opal.webp','modal616.js','system612.js','system612.css','performance69.js','passport60.js','passport60.css','mood51.js','mood51.css','delivery50.js','delivery50.css','./','index.html','intro13.js','setup20.js','setup20.css','desk40.js','desk40.css','work.css','payroll.js','work.js','home21.css','reminders19.js','reminders19.css','driver.js','driver.css','fun14.js','fun14.css','v3.js','v3.css','languages.js','fx32.js','gallery31.js','spider31.svg','energy41.js','energy41.css','studio33.js','beta.js','beta.css','art01.js','studio33.css','fx32.css','app.js','extras.js','config.js','cloud.js','sdk.js','style.css','layout.css','stats.js','privacy.js','verify31.js','lock31.js','push31.js','releases.js','news.js','manifest.webmanifest','fajranto-180.png','fajranto-192.png','fajranto-512.png','sheet1.webp','sheet2.webp','black.webp','kitty.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene14.webp','scene15.webp','scene16.webp','scene17.webp'];
const gallery41=[...Array.from({length:36},(_,j)=>'g'+(76+j)+'.webp'),'arcade638-cover.webp','frw639-career.webp','frw639-race.webp','frw639-drive.webp','frw639-garage.webp','frw639-tuning.webp','frw639-spins.webp'];
const optional639=['fdr641.js'];
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache),keys=await caches.keys(),previous=keys.includes(root+'v0.6.16-beta')?root+'v0.6.16-beta':keys.includes(root+'v0.6.15-beta')?root+'v0.6.15-beta':keys.includes(root+'v0.6.14-beta')?root+'v0.6.14-beta':keys.includes(root+'v0.6.13-beta')?root+'v0.6.13-beta':keys.includes(root+'v0.6.12-beta')?root+'v0.6.12-beta':keys.includes(root+'v0.6.11-beta')?root+'v0.6.11-beta':keys.includes(root+'v0.6.10-beta')?root+'v0.6.10-beta':keys.includes(root+'v0.6.9-beta')?root+'v0.6.9-beta':keys.includes(root+'v0.6.8-beta')?root+'v0.6.8-beta':keys.includes(root+'v0.6.7-beta')?root+'v0.6.7-beta':keys.includes(root+'v0.6.6-beta')?root+'v0.6.6-beta':keys.includes(root+'v0.6.5-beta')?root+'v0.6.5-beta':keys.includes(root+'v0.6.4-beta')?root+'v0.6.4-beta':keys.includes(root+'v0.6.3-beta')?root+'v0.6.3-beta':keys.includes(root+'v0.6.2-beta')?root+'v0.6.2-beta':keys.includes(root+'v0.6.1-beta')?root+'v0.6.1-beta':keys.includes(root+'v0.6.0-beta')?root+'v0.6.0-beta':keys.includes(root+'v0.5.2-beta')?root+'v0.5.2-beta':keys.includes(root+'v0.5.1-beta')?root+'v0.5.1-beta':keys.includes(root+'v0.5.0-beta')?root+'v0.5.0-beta':keys.includes(root+'v0.4.3-beta')?root+'v0.4.3-beta':keys.includes(root+'v0.4.2-beta')?root+'v0.4.2-beta':keys.includes(root+'v0.4.1-beta')?root+'v0.4.1-beta':root+'v0.4.0-beta';
 const old=keys.includes(previous)?await caches.open(previous):null;
 const dynamic=core41.filter(x=>!x.endsWith('.webp'));
 await Promise.all(dynamic.map(async key=>{
 const address=new URL(key,root);
 address.searchParams.set('build',release52);
 const r=await fetch(address,{cache:'no-store'});
 if(!r.ok||r.redirected)throw Error('Missing '+key);
 await c.put(new URL(key,root).href,r)
 }));
 const info=await (await c.match('releases.js')).text();if(info.match(/version:'([^']+)'/)?.[1]!==release52)throw Error('Release mismatch');
 await Promise.all([...core41.filter(x=>x.endsWith('.webp')),...gallery41].map(async url=>{
 const saved=old&&await old.match(url);
 if(saved)await c.put(url,saved);
 else if(!gallery41.includes(url))await c.add(url)
 }));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(root+'v')&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(async()=>{
 try{for(const win of await self.clients.matchAll({type:'window'}))if(!win.url.startsWith(root+'racing/'))win.postMessage({active64:release52})}catch{}
})));
self.addEventListener('fetch',e=>{
 if(e.request.url.startsWith(root+'racing/')||e.request.url.startsWith(root+'sw.js?check66='))return;
 if(e.request.url===root+'config.js'){e.respondWith(fetch(e.request,{cache:'no-store'}).then(async r=>{if(r.ok)await (await caches.open(cache)).put(e.request,r.clone());return r}).catch(()=>caches.match(e.request)));return}
 if(e.request.method==='GET'&&(gallery41.includes(e.request.url.slice(root.length))||optional639.includes(e.request.url.slice(root.length)))&&e.request.url.startsWith(root)){
 e.respondWith((async()=>{
 const c=await caches.open(cache),hit=await c.match(e.request);
 if(hit)return hit;
 try{const r=await fetch(e.request);
 const type=r.headers.get('content-type')||'';
 if(r.ok&&!r.redirected&&(type.startsWith('image/')||optional639.includes(e.request.url.slice(root.length))&&/javascript|ecmascript/.test(type)))await c.put(e.request,r.clone()).catch(()=>{});
 return r}catch{return Response.error()}
 })());return
 }
 if(e.request.method==='GET'&&e.request.url.startsWith(root))e.respondWith(caches.open(cache).then(async c=>await c.match(e.request,{ignoreSearch:true})||fetch(e.request)));
});

const langURL312=new URL('.fajranto-language',root).href;
async function readLang312(){
 try{return (await (await caches.open(root+'preferences')).match(langURL312))?.text() || 'pl'}catch{return 'pl'}
}
const alerts312=[["Powiadomienia działają!", "Notifications are working!", "Сповіщення працюють!"], ["Już po pracy? Pamiętaj o wpisaniu godzin.", "Finished work? Remember to log your hours.", "Роботу завершено? Не забудьте записати години."], ["Zobacz, jak minął tydzień pracy.", "Check your work week.", "Перегляньте підсумки робочого тижня."], ["Sprawdź podsumowanie miesiąca.", "See your monthly summary.", "Перегляньте підсумки місяця."], ["Miesięczny cel finansowy osiągnięty!", "Monthly pay goal reached!", "Місячної фінансової цілі досягнуто!"], ["Miesięczny cel godzinowy osiągnięty!", "Monthly hours goal reached!", "Місячної цілі в годинах досягнуто!"], ["Jutro planowany dzień wypłaty.", "Payday is tomorrow.", "Завтра запланована виплата."], ["Sprawdź nowości w Fajranto.", "See what’s new in Fajranto.", "Перегляньте новини Fajranto."], ["Otwórz aplikację.", "Open the app.", "Відкрийте застосунок."]];
alerts312.push(
 ['Wpisz początkowy stan licznika.','Enter your starting mileage.','Внесіть початковий пробіг.'],
 ['Uzupełnij końcowy przebieg i sprawdź zlecenia.','Log the final mileage and check your jobs.','Внесіть кінцевий пробіг і перевірте замовлення.'],
 ['Masz zlecenia bez końcowego przebiegu.','You have jobs without a final mileage reading.','Є замовлення без кінцевого пробігу.']);
async function notify312(events,target){
 const lang=await readLang312(),i=lang==='uk'?2:lang==='en'?1:0;
 const names=['test','daily','weekly','monthly','pay','hours','payday','release','open','drvStart','drvEnd','drvMissing'];
 const body=events.filter(k=>names.includes(k)).map(k=>alerts312[names.indexOf(k)][i]).join(' ')||alerts312[8][i];
 const title=(events.length>1?['Powiadomienia','Notifications','Сповіщення']:events.some(e=>names.indexOf(e)>=8)?['Tryb kierowcy','Driver mode','Режим водія']:events.includes('daily')?['Czas pracy','Working hours','Робочий час']:events.includes('test')?['Test','Test','Тест']:events.includes('release')?['Aktualizacja','Update','Оновлення']:['Przypomnienie','Reminder','Нагадування'])[i];
 return self.registration.showNotification(title,{lang,body,data:target||null,icon:new URL('fajranto-192.png',root).href,tag:'fajranto-'+events.join('-')})
}
self.addEventListener('push',e=>{
 let events=[],target;
 try{const data=e.data.json();if(Array.isArray(data.events))events=data.events;target=data.target}catch{}
 e.waitUntil(notify312(events,target))
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const win=windows.find(w=>w.url.startsWith(root)&&!w.url.startsWith(root+'racing/'));
 const t=e.notification.data;
 if(t&&/^v[0-9]+$/.test(t.id)&&/^\d{4}-\d{2}-\d{2}$/.test(t.day)){
 if(win){win.postMessage({type:'driver19',day:t.day,id:t.id});return win.focus()}
 const url=new URL(root);url.searchParams.set('driverDay',t.day);url.searchParams.set('vehicle',t.id);return self.clients.openWindow(url.href)
 }
 if(win)return win.focus();
 return self.clients.openWindow(root)
 })())
});

const release52=cache.slice(root.length+1).replace('-beta',' Beta');
self.addEventListener('message',e=>{
 if(e.data==='version52'&&e.ports[0])e.ports[0].postMessage(release52)
});
self.addEventListener('message',e=>{
 if(e.data?.repair60!==release52||!e.ports[0])return;
 e.waitUntil((async()=>{
 try{
 const get=u=>new Request(new URL(u,root),{cache:'reload'});
 const info=await fetch(get('releases.js'));
 if((await info.text()).match(/version:'([^']+)'/)?.[1]!==release52)throw Error();
 const c=await caches.open(cache);await c.addAll(core41.map(get));
 await Promise.all([...gallery41,...optional639].map(x=>c.delete(x)));
 e.ports[0].postMessage(true)
 }catch{e.ports[0].postMessage(false)}
 })())
});
