const root=self.registration.scope,cache=root+'v0.6.184-beta';
const core41=['fit156-meteor.webp','fit156-sakura.webp','art152-astral.webp','art152-celestial.webp','art152-crimson.webp','art152-emerald-arena.webp','art152-emerald-touring.webp','art152-midnight.webp','art152-neon-circuit.webp','art152-prism.webp','art152-royal-arena.webp','art152-sentinel.webp','art152-solar.webp','art152-stellar.webp','art152-storm.webp','art152-strawberry.webp','art152-sunset.webp','art152-tokyo.webp','art152-velvet.webp','art152-verdant.webp','art152-winter.webp','smartArt151.js','themes150.js','themes150.css','premium6112-amethyst-bg.webp','premium6112-amethyst-still.webp','premium6112-amethyst.webp','premium6112-citrine-bg.webp','premium6112-citrine-still.webp','premium6112-citrine.webp','premium6112-crown-bg.webp','premium6112-crown-still.webp','premium6112-crown.webp','premium6112-diamond-bg.webp','premium6112-diamond-still.webp','premium6112-diamond.webp','premium6112-emerald-bg.webp','premium6112-emerald-still.webp','premium6112-emerald.webp','premium6112-gold-bg.webp','premium6112-gold-still.webp','premium6112-gold.webp','premium6112-obsidian-bg.webp','premium6112-obsidian-still.webp','premium6112-obsidian.webp','premium6112-opal-bg.webp','premium6112-opal-still.webp','premium6112-opal.webp','premium6112-ruby-bg.webp','premium6112-ruby-still.webp','premium6112-ruby.webp','premium6112-sapphire-bg.webp','premium6112-sapphire-still.webp','premium6112-sapphire.webp','font-ba344451eab25b21.woff2','font-2c8d792869818ecb.woff2','font-06b16db7a969135d.woff2','font-54d9a78b7ff60b68.woff2','font-ddb8c66035104e23.woff2','font-2a2d9c22c9863086.woff2','font-8d230115e58faa2e.woff2','font-4a44e6b11ccc88bc.woff2','font-7607354f1c7c3aff.woff2','font-8bfb02595f5ea5b0.woff2','font-bd73278ee0c50041.woff2','font-7989ccc7770f5aef.woff2','font-2add7d60b1cd2ab8.woff2','font-b5a37861949c4489.woff2','font-b1bef1f03a77a36f.woff2','font-2d603982caea60f1.woff2','font-691cd1d9b4c0cdf3.woff2','font-09472f217ad1ebb6.woff2','font-408f20ae9895ceef.woff2','font-1afa0e5e08c2e1ac.woff2','font-8c2def024c1bf31a.woff2','font-2f7335119075b207.woff2','font-e0c764a8e9e1cce9.woff2','font-42898ad49a6b23f3.woff2','font-18be452724bfdc23.woff2','font-79bfdab9ba467e26.woff2','font-4fbe8dd9c23b1fd6.woff2','font-8ca0880997847953.woff2','font-4a259dde317e08aa.woff2','font-a3b66800e9aa36bd.woff2','badges632.webp','gems624-crown.webp','gems624-gold.webp','gems624-diamond.webp','gems624-emerald.webp','gems624-sapphire.webp','gems624-amethyst.webp','gems624-ruby.webp','gems624-citrine.webp','gems624-obsidian.webp','gems624-opal.webp','dateRoll667.js','dateRoll667.css','modal616.js','system612.js','system612.css','performance69.js','pets695.js','pets696-walk.webp','pets697-walk.webp','pets695-room.webp','pets703-garden.webp','pets703-dream.webp','pets703-items.webp','pets704-kitchen.webp','pets704-bath.webp','pets704-play.webp','pets703-greet.mp3','pets703-food.mp3','pets703-joy.mp3','pets703-hygiene.mp3','pets703-energy.mp3','pets695-sit.webp','pets695-walk1.webp','pets695-walk2.webp','pets695-sleep.webp','pets675.js','pets681.js','pets684.js','pets678.js','pets675.css','pets675-atlas.webp','pets686-actions.webp','pets688-luna.webp','pets688-avatar.webp','pets689-moon.webp','pets688-nav.webp','passport60.js','passport60.css','mood51.js','mood51.css','delivery50.js','delivery50.css','./','index.html','intro13.js','setup20.js','setup20.css','desk40.js','desk40.css','work.css','schedule131.js','payroll.js','smart117.js','lumi125.js','scan126.js','scan128.js','scan129.js','scan136.js','scan137.js','scan138.js','scan139.js','scan140.js','scan141.js','scan142.js','scan143.js','scan142-model.js','scan143-model.js','scan141-model.js','scan137-model.js','scan129-model.js','LICENSE-scan129.txt','smart127.js','centre130.js','finance132.js','audit133.js','automation135.js','work.js','home21.css','reminders19.js','reminders19.css','driver.js','driver.css','fun14.js','fun14.css','v3.js','v3.css','languages.js','l4107.js','l4106.js','l4105.js','fx32.js','gallery31.js','energy41.js','energy41.css','studio33.js','studio144.js','direct145.js','interface146.js','interface146.css','studio144.css','beta.js','beta.css','art01.js','studio33.css','fx32.css','leave119.js','leave120.js','leave121.js','leave122.js','engine123.js','engine124.js','app.js','extras.js','config.js','cloud.js','sdk.js','style.css','layout.css','stats.js','privacy.js','secure181.js','e2ee182.js','verify31.js','lock31.js','push31.js','releases.js','news.js','manifest.webmanifest','fajranto-180.png','fajranto-192.png','fajranto-512.png','sheet2.webp','scene10.webp','scene11.webp','scene12.webp','scene13.webp','scene15.webp','scene16.webp'];
const gallery41=[...Array.from({length:36},(_,j)=>j+76).filter(i=>![90,91,92,107,108,110].includes(i)).map(i=>'g'+i+'.webp'),'arcade638-cover.webp','frw639-career.webp','frw639-race.webp','frw639-drive.webp','frw639-garage.webp','frw639-tuning.webp','frw639-spins.webp'];
const optional639=['fdr641.js'];
const scanAssets126=['tesseract.min.js','worker.min.js','tesseract-core-lstm.js','tesseract-core-lstm.wasm','eng.traineddata.gz'].map(x=>'ocr126/'+x);
// The release manifest binds critical scripts to this worker during install and repair.
const integrity184={"app.js":"sha256-IwLi0JnQd0j61vNGQb7RGNBe1cN/s/SqOz8N0UBMOt4=","cloud.js":"sha256-mXUAtMTYOZiJ/Tf3DpZjwvfsml8IyNTIXNkGpM/ufk8=","sdk.js":"sha256-4qzwQPw4Hjf809kIy2pmLBGM1EF/cKYhLQunz3ebluY=","privacy.js":"sha256-Xyo00CWvXxMys6NmYaF4CbuiwXCaCeh6ARfSMzUpGuo=","lock31.js":"sha256-/WEg4ZmUZYNK5c9//4KVhgq+B0uwo1Kwr1hpJnfCUj0=","secure181.js":"sha256-/GjWJgGf/vyMtTLUL05pTi6k7BVwugwTJmexOoj4Csc=","e2ee182.js":"sha256-0uWfhZKeEo2et1Wt8WEoBLBgzOd6CoVM8abdgizIBDQ=","releases.js":"sha256-a5jwntu8U0q3FQ/CMxLskngy5AdQtkcgAspQz5dOJoA="};
function request184(url,key,policy){
 return new Request(url,{cache:policy,redirect:'error',integrity:integrity184[key]||''})
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
 const c=await caches.open(cache),keys=await caches.keys(),previous=keys.filter(k=>k.startsWith(root+'v')&&/^v\d+\.\d+\.\d+-beta$/.test(k.slice(root.length))&&k!==cache).at(-1);
 const old=keys.includes(previous)?await caches.open(previous):null;
 const fonts=core41.filter(x=>x.endsWith('.woff2'));
 const dynamic=core41.filter(x=>!x.endsWith('.webp')&&!x.endsWith('.woff2'));
 await Promise.all(dynamic.map(async key=>{
 const address=new URL(key,root);
 address.searchParams.set('build',release52);
 const r=await fetch(request184(address,key,'no-store'));
 if(!r.ok||r.redirected)throw Error('Missing '+key);
 await c.put(new URL(key,root).href,r)
 }));
 const info=await (await c.match('releases.js')).text();if(info.match(/version:'([^']+)'/)?.[1]!==release52)throw Error('Release mismatch');
 await Promise.all([...core41.filter(x=>x.endsWith('.webp')),...gallery41].map(async url=>{
 const saved=old&&await old.match(url);
 if(saved)await c.put(url,saved);
 else if(!gallery41.includes(url))await c.add(url)
 }));
 // Fonts are content-addressed. Bound concurrent downloads on mobile.
 let cursor=0;
 async function cacheFonts(){
 while(cursor<fonts.length){
 const url=fonts[cursor++],saved=old&&await old.match(url);
 if(saved){await c.put(url,saved);continue}
 const response=await fetch(new URL(url,root));
 if(!response.ok||response.redirected)throw Error('Missing '+url);
 const bytes=await response.clone().arrayBuffer();
 const hash=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',bytes)).slice(0,8),n=>n.toString(16).padStart(2,'0')).join('');
 if(url!=='font-'+hash+'.woff2')throw Error('Invalid font');
 await c.put(url,response)
 }
 }
 await Promise.all(Array.from({length:4},cacheFonts));
 await self.skipWaiting()
})()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith(root)&&/^v\d+\.\d+\.\d+-beta$/.test(k.slice(root.length))&&k!==cache).map(k=>caches.delete(k)))).then(()=>self.clients.claim()).then(async()=>{
 try{for(const win of await self.clients.matchAll({type:'window'}))if(!win.url.startsWith(root+'racing/'))win.postMessage({active64:release52})}catch{}
})));
// iOS media playback can request a byte range even for a short cached MP3.
async function petAudioRange703(request,c){
 const saved=await c.match(request,{ignoreSearch:true});if(!saved)return fetch(request);
 const bytes=await saved.arrayBuffer(),size=bytes.byteLength,match=/^bytes=(\d*)-(\d*)$/.exec(request.headers.get('range')||'');
 const invalid=()=>new Response(null,{status:416,headers:{'Content-Range':'bytes */'+size}});
 if(!match||(!match[1]&&!match[2])||!size)return invalid();
 let start=match[1]?Number(match[1]):Math.max(0,size-Number(match[2])),end=match[1]&&match[2]?Math.min(size-1,Number(match[2])):size-1;
 if(!Number.isSafeInteger(start)||!Number.isSafeInteger(end)||start<0||start>=size||end<start)return invalid();
 return new Response(bytes.slice(start,end+1),{status:206,headers:{'Content-Type':'audio/mpeg','Content-Length':String(end-start+1),'Content-Range':'bytes '+start+'-'+end+'/'+size,'Accept-Ranges':'bytes'}});
}
self.addEventListener('fetch',e=>{
 if(e.request.method==='GET'&&e.request.url.startsWith(root)&&/^pets703-(greet|food|joy|hygiene|energy)\.mp3$/.test(e.request.url.slice(root.length))&&e.request.headers.get('range')){e.respondWith(caches.open(cache).then(c=>petAudioRange703(e.request,c)));return}
 if(e.request.url.startsWith(root+'racing/')||e.request.url.startsWith(root+'sw.js?check66='))return;
 if(e.request.method==='GET'&&e.request.url===root+'config.js'){
  e.respondWith((async()=>{
   const c=await caches.open(cache);
   try{
    const r=await fetch(e.request,{cache:'no-store',redirect:'error'});
    if(!r.ok||r.redirected||!/javascript|ecmascript/i.test(r.headers.get('content-type')||''))throw Error('Configuration unavailable');
    await c.put(e.request,r.clone()).catch(()=>{});return r
   }catch{return (await c.match(e.request))||Response.error()}
  })());return
 }
 if(e.request.method==='GET'&&e.request.url.startsWith(root)&&scanAssets126.includes(e.request.url.slice(root.length))){e.respondWith((async()=>{const c=await caches.open(cache),hit=await c.match(e.request);if(hit)return hit;const r=await fetch(e.request);if(r.ok&&!r.redirected)await c.put(e.request,r.clone()).catch(()=>{});return r})());return}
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
 if(target&&/^[a-f0-9]{32}$/.test(target.pets678)&&['food','energy','joy','hygiene'].includes(target.need)){
  e.waitUntil((async()=>{
   const lang=await readLang312(),i=lang==='uk'?2:lang==='en'?1:0;
   const body={
    food:['Twój pupil jest głodny.','Your pet is hungry.','Твій улюбленець голодний.'],
    energy:['Czas na odpoczynek pupila.','Your pet needs rest.','Твоєму улюбленцю потрібен відпочинок.'],
    joy:['Twój pupil chce się pobawić.','Your pet wants to play.','Твій улюбленець хоче пограти.'],
    hygiene:['Czas na kąpiel pupila.','Your pet needs a bath.','Час купати улюбленця.']
   }[target.need][i];
   await self.registration.showNotification('Fajranto Pets',{lang,body,icon:new URL('fajranto-192.png',root).href,tag:'fajranto-pets-'+target.pets678,data:{pets678:target.pets678}})
  })());return
 }
 e.waitUntil(notify312(events,target))
});
self.addEventListener('notificationclick',e=>{
 e.notification.close();
 e.waitUntil((async()=>{
 const windows=await self.clients.matchAll({type:'window',includeUncontrolled:true});
 const win=windows.find(w=>w.url.startsWith(root)&&!w.url.startsWith(root+'racing/'));
 const t=e.notification.data;
 if(t&&typeof t.pets678==='string'&&/^[a-f0-9]{32}$/.test(t.pets678)){
 if(win){win.postMessage({type:'pets678',token:t.pets678});return win.focus()}
 const url=new URL(root);url.searchParams.set('petsNotice',t.pets678);return self.clients.openWindow(url.href)
 }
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
 if(e.data?.repair60!==release52||!e.ports[0]||!e.source?.url?.startsWith(root)||e.source.url.startsWith(root+'racing/'))return;
 e.waitUntil((async()=>{
 try{
 const get=u=>request184(new URL(u,root),u,'reload');
 const info=await fetch(get('releases.js'));
 if((await info.text()).match(/version:'([^']+)'/)?.[1]!==release52)throw Error();
 const c=await caches.open(cache);await c.addAll(core41.map(get));
 await Promise.all([...gallery41,...optional639,...scanAssets126].map(x=>c.delete(x)));
 e.ports[0].postMessage(true)
 }catch{e.ports[0].postMessage(false)}
 })())
});
