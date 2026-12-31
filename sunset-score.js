'use strict';
// Sunset TEST 14. Music lives in the host, never in the progress payload.
// Each MP3 contains half a second of matching audio outside both loop points.
window.sunsetScore14 = (prior, notify) => {
 const loops = new Map(Object.entries({
  sunset:36.66, aurora:27.42, ocean:30.50, sakura:28.24,
  inferno:27.14, royal:30, diamond:27.44, eclipse:25.94, finale:28.5
 }));
 const preference='fajranto14:sunset:music:v1';
 // Mute belongs to this device. It never replaces a channel preference or game save.
 const muteKey='fajranto14:sunset:mute:v1';
 const masterMuted=!!window.Hub60?.gamesMuted();let muted=masterMuted;
 try{muted=masterMuted||localStorage.getItem(muteKey)==='1'}catch{}
 const valid = p => typeof p?.enabled==='boolean' && Number.isInteger(p.level) && p.level>=1 && p.level<=100;
 let pref={enabled:prior?.sound!==false && prior?.volume!==0, level:30};
 try {
  const x=JSON.parse(localStorage.getItem(preference));
  if(valid(x)) pref={enabled:x.enabled,level:x.level};
 } catch {}
 // Keep the user's slider and mute state. The mix stays behind the paper sounds.
 const levelGain = () => {
  const x = pref.level / 100;
  return x * (.37 + .21 * x);
 };
 let ctx,master,cardBus,playing,request,timer,idle,wanted='',ready=false,disposed=false,hidden=document.hidden;
 let pending=0,unavailable=false,fxBus,buffer,volume=0,pauseTimer;
 const hz=24000,tau=2*Math.PI,keys=[...loops.keys()];
 const cues={"shuffle":[0,24648],"lift":[26148,5976],"drop":[33624,8136],"undo":[43260,9408],"deal":[54168,11880],"flip":[67548,8880]};
 const voices=new Map(),cache=new Map();
 const hasOutput=()=>!muted&&(pref.enabled||volume>0);
 const report = failed => {
  if(disposed||unavailable===failed)return;
  unavailable=failed;
  try { notify(failed) } catch {}
 };
 const live = () => !hidden && !disposed && !muted && pref.enabled;
 function unlock(gesture=false){
  if(disposed||hidden||(!gesture&&!hasOutput()))return;
  clearTimeout(idle);
  try {
   if(!ctx){
    const Context=window.AudioContext||window.webkitAudioContext;
    // A single iOS output for music and short effects, unlocked on the tile tap.
    try{ctx=new Context({latencyHint:'balanced'})}catch{ctx=new Context()}
    master=ctx.createGain();
    master.gain.value=live()?levelGain():0;
    cardBus=ctx.createGain();
    master.connect(cardBus);cardBus.connect(ctx.destination);
    fxBus=ctx.createGain();fxBus.gain.value=muted?0:volume;fxBus.connect(ctx.destination);
   }
   if(ctx.state!=='running')ctx.resume().catch(()=>report(true));
  }catch{report(true)}
 }
 // Called synchronously by the game tile tap, before any async game loads on iOS.
 unlock(true);
 function rest(){
  clearTimeout(idle);
  idle=setTimeout(()=>{
   if(!disposed&&!hasOutput()&&ctx?.state==='running')ctx.suspend().catch(()=>{});
  },220);
 }
 if(!hasOutput())rest();
 // Hold an in-progress ramp even on a second tap mid-transition.
 function hold(param,t,initial=param.value){
  if(typeof param.cancelAndHoldAtTime==='function'){
   try{param.cancelAndHoldAtTime(t);param.setValueAtTime(initial,t);return}catch{}
  }
  param.cancelScheduledValues(t);
  param.setValueAtTime(initial,t);
 }
 function ramp(param,to,duration){
  const t=ctx.currentTime;
  hold(param,t);
  param.linearRampToValueAtTime(to,t+duration);
 }
 // MP3 decoding can leave a small mismatch between otherwise identical pads.
 // Blend the final 18 ms into the samples immediately preceding loopStart.
 function joinEdges(b,length){
  const rate=b.sampleRate,first=Math.round(.5*rate),end=first+Math.round(length*rate);
  const count=Math.round(.018*rate);
  for(let c=0;c<b.numberOfChannels;c++){
   const data=b.getChannelData(c);
   for(let j=0;j<count;j++){
    const w=.5-.5*Math.cos(Math.PI*j/(count-1));
    data[end-count+j]+=(data[first-count+j]-data[end-count+j])*w;
   }
  }
 }
 function retire(seconds){
  if(!playing)return;
  const {source,gain}=playing;playing=null;
  try{ramp(gain.gain,0,seconds);source.stop(ctx.currentTime+seconds+.015)}catch{}
 }
 function cancel(){
  ++pending;clearTimeout(timer);request?.abort();request=null
 }
 async function start(key,revision){
  if(revision!==pending||!live()||!ctx||!master)return;
  const controller=new AbortController();
  request=controller;
  const timeout=setTimeout(()=>controller.abort(),12500);
  try{
   const response=await fetch('music/'+key+'.mp3?v='+(key==='finale'?'finale12':key==='sakura'?'mix3':'mix2'),{signal:controller.signal,cache:'force-cache',mode:'same-origin'});
   if(!response.ok)throw Error('audio');
   const bytes=await response.arrayBuffer();
   if(revision!==pending||!live())return;
   const buffer=await ctx.decodeAudioData(bytes);
   if(revision!==pending||!live())return;
   if(controller.signal.aborted)throw Error('audio timeout');
   const length=loops.get(key);
   if(buffer.duration<length+.65)throw Error('short audio');
   joinEdges(buffer,length);
   const source=ctx.createBufferSource(),gain=ctx.createGain();
   source.buffer=buffer;source.loop=true;source.loopStart=.5;source.loopEnd=length+.5;
   gain.gain.value=0;source.connect(gain);gain.connect(master);
   source.onended=()=>{source.disconnect();gain.disconnect()};
   source.start(0,source.loopStart);
   const transition=playing?1.95:1.55;
   retire(transition);
   playing={key,source,gain};ramp(gain.gain,1,transition);report(false);
  }catch{
   if(revision===pending&&live()){retire(.55);report(true)}
  }finally{clearTimeout(timeout);if(request===controller)request=null}
 }
 function schedule(wait=0){
  cancel();
  if(!wanted||!live()||!ready||!ctx)return;
  if(playing?.key===wanted){report(false);return}
  const ticket=pending,key=wanted;
  timer=setTimeout(()=>start(key,ticket),wait);
 }
 function select(key){
  if(!loops.has(key)||key===wanted||disposed)return;
  wanted=key;schedule(360);
 }
 // Keep the active loop parked at its current position during a quick mute.
 // A different scene selected while silent must never leak the previous track.
 function quickMute(next){
  if(masterMuted||next===muted||disposed)return;
  muted=next;
  try{localStorage.setItem(muteKey,muted?'1':'0')}catch{}
  if(muted){
   cancel();stopCards();
   if(master)ramp(master.gain,0,.022);
   if(fxBus)ramp(fxBus.gain,0,.018);
   rest();report(false);return
  }
  if(!hidden)restoreOutput();
 }
 function configure(next){
  if(disposed)return;
  if(typeof next?.muted==='boolean')return quickMute(next.muted);
  if(!valid(next))return;
  const was=pref.enabled;
  pref={enabled:next.enabled,level:next.level};
  try{localStorage.setItem(preference,JSON.stringify(pref))}catch{}
  if(!pref.enabled){cancel();if(master)ramp(master.gain,0,.12);retire(.12);rest();report(false);return}
  if(muted||hidden)return;
  unlock();
  if(master)ramp(master.gain,levelGain(),.1);
  if(!was||unavailable)schedule();
 }
 // A separate gain stage keeps the volume slider and theme fade independent.
 // Successive moves extend a single shallow dip instead of stacking several.
 function card(){
  if(!live()||!playing||!cardBus||ctx.state!=='running')return;
  const g=cardBus.gain, t=ctx.currentTime, level=Math.max(.80,Math.min(1,g.value));
  hold(g,t,level);
  g.linearRampToValueAtTime(.8,t+.045);
  g.setValueAtTime(.8,t+.33);
  g.linearRampToValueAtTime(1,t+1.12);
 }
 function bank(bytes){
  if(disposed||buffer||!ctx||!(bytes instanceof ArrayBuffer)||bytes.byteLength!==155856)return;
  const pcm=new DataView(bytes),b=ctx.createBuffer(1,bytes.byteLength/2,hz);
  const channel=b.getChannelData(0);
  for(let i=0;i<channel.length;i++)channel[i]=Math.max(-.25,Math.min(.25,pcm.getInt16(i*2,true)/32768));
  buffer=b;
 }
 function voiceOff(s){
  const g=voices.get(s);
  if(!g)return;
  voices.delete(s);
  ramp(g.gain,0,.018);
  try{s.stop(ctx.currentTime+.023)}catch{}
 }
 function stopCards(){for(const s of voices.keys())voiceOff(s)}
 // Mix once per cue. All layers share a single source, clock and stop handler.
 function sample(key,cue){
  const preview=cue==='preview',win=cue==='win',special=preview||win;
  const [offset,length]=cues[special?'deal':cue];
  if(key==='sunset'&&!special)return [buffer,offset,length];
  const id=key+'/'+cue;
  if(cache.has(id))return cache.get(id);
  const n=win?27360:preview?18720:length;
  const mix=ctx.createBuffer(1,n,hz),out=mix.getChannelData(0),pcm=buffer.getChannelData(0);
  let seed=n+keys.indexOf(key)*331;
  const rand=()=>((seed=(Math.imul(seed,1664525)+1013904223)>>>0)/2147483648-1);
  function paper(which,time,scale,reverse=false){
   const [start,count]=cues[which],i=Math.round(time*hz);
   for(let j=0;j<count&&i+j<n;j++)out[i+j]+=pcm[start+(reverse?count-j-1:j)]*scale;
  }
  if(preview){paper('lift',0,.82);paper('drop',.285,.68)}
  else if(win){paper('deal',0,.72);paper('flip',.38,.56);paper('drop',.61,.74)}
  else paper(cue,0,.81);
  // A noise band sweeping between two frequencies, with variable damping and attack.
  function air(at,duration,from,to,q,gain,attack){
   const first=Math.round(at*hz),count=Math.round(duration*hz);
   let low=0,band=0;
   const scale=gain*Math.sqrt(q*hz/(tau*from));
   for(let j=0;j<count&&first+j<n;j++){
    const x=j/count,f=tau*(from+(to-from)*x)/hz;
    low+=f*band;band+=f*(rand()-low-q*band);
    out[first+j]+=scale*band*Math.min(x/attack,1)*(1-x)*(1-x);
   }
  }
  // Decaying resonances for short impacts and upward water droplets.
  function ping(at,duration,freq,sweep,gain){
   const i=Math.round(at*hz),count=Math.round(duration*hz);
   let phase=0;
   for(let j=0;j<count&&i+j<n;j++){
    const x=j/count;
    phase+=tau*(freq+x*sweep)/hz;
    out[i+j]+=gain*Math.sin(phase)*Math.min(j/34,1)*(1-x)**4;
   }
  }
  // Sync the accents to actual contacts in the paper sprite.
  const hits={lift:[.061],drop:[.22],undo:[.16],flip:[.14],deal:[.046,.28],
   shuffle:[.103,.38,.72],preview:[.062,.505],win:[.045,.28,.52,.83]}[cue];
  const span=n/hz,soft=cue==='lift'||cue==='flip',gain=soft ? .72 : 1;
  if(key==='aurora'){
   air(0,span,480,1340,.11,.14*gain,.29);
   air(span*.18,span*.82,1360,530,.065,.09*gain,.3);
  }
  if(key==='ocean'){
   air(0,span,860,2700,.84,.105*gain,.17);
   air(span*.27,span*.73,1230,335,.74,.1*gain,.28);
  }
  if(key==='inferno')air(0,span,260,90,.63,.17*gain,.14);
  for(const [index,t] of hits.entries()){
   const a=gain*(index%2 ? .84 : 1),r=1+rand()*.07;
   if(key==='ocean'){
    ping(t,.077,680*r,1720,.13*a);
    ping(t+.042,.066,1220*r,2070,.071*a);
   }else if(key==='sakura'){
    // Thin rustling paper with a fluttering tail.
    paper('lift',t*.81,.38*a,true);
    for(let k=0;k<5;k++)air(t-.031+k*.046,.086,3150-k*420,1260,.37,.14*a,.18);
   }else if(key==='inferno'){
    for(let k=0;k<3;k++){
     const start=t-.032+(rand()+1)*.067;
     air(start,.042+(rand()+1)*.014,1580,420,.79,.073*a,.25);
     ping(start,.047,(740+rand()*400)*r,-165,.035*a);
    }
   }else if(key==='royal'){
    // Two uneven coin contacts with short inharmonic metallic tails.
    for(const d of [0,.032]){
     const f=(d?1790:1550)*r;
     ping(t+d,.135,f,-44,.069*a);
     ping(t+d,.09,f*2.35,27,.042*a);
     ping(t+d,.052,f*3.48,-52,.027*a);
    }
   }else if(key==='diamond'){
    const tail=special ? .41 : .25;
    ping(t,tail,2820*r,12,.048*a);
    ping(t,tail,2834*r,-8,.036*a);
    ping(t,tail*.48,4690*r,2,.022*a);
    air(t,.11,3220,1650,.38,.061*a,.16);
   }
  }
  if(key==='eclipse')for(const [index,t] of hits.entries()){
   // A shadow crossing the cards: two overlapping paper swishes, no tonal cue.
   air(t-.027,.074,3680,580,.27,.25,.32);
   air(t+.006,.14,380,1620,.52,.161,.13);
   if(index===0)paper('flip',t+.013,.195,true);
  }
  // Fade clipped tails at cue boundaries and leave headroom for overlapping moves.
  let peak=0;
  for(let i=0;i<n;i++){
   // Smooth high-frequency contacts, including synthetic deck accents.
   out[i]=((out[i-1]||0)*.32+out[i]*.68)*Math.min(1,(n-i-1)/288,i/96);
   peak=Math.max(peak,Math.abs(out[i]));
  }
  if(peak>.26)for(let i=0;i<n;i++)out[i]*=.26/peak;
  const result=[mix,0,n];
  if(cache.size>=14)cache.delete(cache.keys().next().value);
  cache.set(id,result);
  return result;
 }
 function wake(){
  if(!disposed&&!hidden&&ctx?.state!=='running'&&hasOutput())unlock();
 }
 const cueNames=new Set([...Object.keys(cues),'win','preview']);
 let lastCue=-1;
 function cue(data){
  if(disposed||!ctx||!fxBus||!data)return;
  if(data.stop===true){stopCards();return}
  if(Number.isFinite(data.volume)){
   if(data.volume<0||data.volume>1||volume===data.volume)return;
   volume=data.volume;
   if(!volume)stopCards();
   if(volume&&!muted)unlock();
   ramp(fxBus.gain,muted||hidden?0:volume,.023);
   if(!hasOutput())rest();
   return;
  }
  if(!buffer||!volume||hidden||muted||!ready)return;
  const {key,which,delay,rate,amp}=data;
  if(!loops.has(key)||!cueNames.has(which)||
     !Number.isFinite(delay)||delay<0||delay>.7||
     !Number.isFinite(rate)||rate<.75||rate>1.5||
     !Number.isFinite(amp)||amp<=0||amp>1)return;
  wake();
  const t=ctx.currentTime;
  // Limit accidental duplicates. A delayed reveal and the preceding drop are distinct.
  if(!delay&&t-lastCue<.012)return;
  if(!delay)lastCue=t;
  const [clip,start,n]=sample(key,which);
  if(voices.size>=6)voiceOff(voices.keys().next().value);
  const s=ctx.createBufferSource(),g=ctx.createGain();
  s.buffer=clip;s.playbackRate.value=rate;g.gain.value=amp;
  s.connect(g);g.connect(fxBus);
  s.onended=()=>{voices.delete(s);s.disconnect();g.disconnect()};
  s.start(ctx.currentTime+delay,start/hz,n/hz);voices.set(s,g);
  if(delay<.2&&which!=='lift')card();
 }
 function pause(){
  if(disposed||hidden)return;
  hidden=true;cancel();clearTimeout(idle);stopCards();
  if(!ctx||ctx.state==='closed')return;
  if(master)ramp(master.gain,0,.022);
  if(fxBus)ramp(fxBus.gain,0,.018);
  pauseTimer=setTimeout(()=>{
   if(hidden&&!disposed&&ctx.state!=='closed')ctx.suspend().catch(()=>{});
  },45);
 }
 function restoreOutput(){
  if(disposed||muted||hidden)return;
  if(playing&&(!pref.enabled||playing.key!==wanted))retire(.015);
  unlock();
  if(master)ramp(master.gain,pref.enabled?levelGain():0,.14);
  if(fxBus)ramp(fxBus.gain,volume,.035);
  schedule();
 }
 function resume(){
  if(disposed||document.hidden)return;
  clearTimeout(pauseTimer);
  const wasHidden=hidden;
  hidden=false;
  if(muted){rest();return}
  if(wasHidden)restoreOutput();
  else{unlock();schedule()}
 }
 const visibility=()=>document.hidden?pause():resume();
 const online=()=>{if(unavailable)resume()};
 document.addEventListener('visibilitychange',visibility);
 window.addEventListener('pagehide',pause);
 window.addEventListener('pageshow',resume);
 window.addEventListener('online',online);
 return {
  settings:()=>({...pref,muted}),
  select, configure, bank, cue, wake,
  ready(){ready=true;schedule()},
  close(){
   if(disposed)return;disposed=true;clearTimeout(idle);cancel();
   document.removeEventListener('visibilitychange',visibility);
   window.removeEventListener('pagehide',pause);
   window.removeEventListener('pageshow',resume);
   window.removeEventListener('online',online);
   clearTimeout(pauseTimer);
   if(!ctx)return;
   stopCards();cache.clear();buffer=null;
   const finish=()=>{
    try{master?.disconnect();cardBus?.disconnect();fxBus?.disconnect()}catch{}
    if(ctx.state!=='closed')ctx.close().catch(()=>{});
   };
   if(ctx.state==='running'&&master){
    ramp(master.gain,0,.026);
    if(fxBus)ramp(fxBus.gain,0,.018);
    retire(.026);
    setTimeout(finish,65);
   }else finish();
  }
 }
};
