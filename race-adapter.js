'use strict';
// The race iframe receives race records and a small set of game preferences only.
// The URL contains no account identifier or credentials.
window.GamesRace222=(()=>{
 const key=()=>localName+accountSuffix()+':60:race222';
 const temporary=()=>!!window.Temp8?.enabled;
 const entitled=()=>window.GamesGate222?.allowed?.()===true||(!window.GamesGate222&&typeof Window==='undefined');
 const locked=()=>!entitled()||exiting||document.body.classList.contains('guarded');
 const busy=()=>!!document.getElementById('raceHost222');
 const validate=x=>!!x&&typeof x==='object'&&!Array.isArray(x)&&Object.keys(x).sort().join(',')==='bestMs,races,v,wins'
  &&x.v===1&&Number.isSafeInteger(x.races)&&x.races>0&&x.races<=99999999
  &&Number.isSafeInteger(x.wins)&&x.wins>=0&&x.wins<=x.races
  &&Number.isSafeInteger(x.bestMs)&&x.bestMs>0&&x.bestMs<=60100;
 let transient=null;
 function memory(){
  if(!transient||transient.key!==key())transient={key:key(),data:new Map()};
  return transient.data
 }
 function raw(name){
  if(temporary())return memory().get(name)??null;
  transient=null;
  return localStorage.getItem(name)
 }
 function write(name,text){
  if(temporary())memory().set(name,text);
  else localStorage.setItem(name,text)
 }
 function parse(text){
  if(text===null)return null;
  const x=JSON.parse(text);
  if(!validate(x))throw Error('Invalid racing statistics');
  return x
 }
 function read(backup=false){
  if(locked())throw Error('Locked');
  return parse(raw(key()+(backup?'.bak':'')))
 }
 function store(x,previous){
  if(!validate(x)||locked())throw Error('Invalid race update');
  const name=key(),value=JSON.stringify(x);
  if(previous!==raw(name))throw Error('Stale race');
  if(value===previous)return;
  write(name,value);
  if(previous)try{if(parse(previous))write(name+'.bak',previous)}catch{}
 }
 function apply(x,restore=false){
  if(busy()||locked())throw Error('Racing active');
  const previous=raw(key());
  if(restore!==true)parse(previous);
  store(x,previous);
  return true
 }
 function open(url,back){
  if(locked()||busy())return true;
  const scope=key(),tmp=temporary();
  const valid=()=>!exiting&&entitled()&&scope===key()&&tmp===temporary();
  const d=make21('dialog','sheet60'),frame=make21('iframe'),loading=make21('div'),label=make21('strong','',tr21('Wczytuję wyścigi…|Loading races…|Завантажую перегони…'));
  const close=make21('button','b60',tr21('Wróć do Fajranto Games|Back to Fajranto Games|Назад до Fajranto Games'));
  d.id='raceHost222';d.setAttribute('aria-label','Fajranto Drag Racing');
  d.style.cssText='position:fixed;inset:0;width:100%;height:100%;height:100dvh;max-width:none;max-height:none;min-height:0;margin:0;padding:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);box-sizing:border-box;border:0;border-radius:0;overflow:hidden;overscroll-behavior:none;background:#07090d;color:white';
  frame.id='raceGame222';frame.title='Fajranto Drag Racing';frame.referrerPolicy='no-referrer';
  frame.style.cssText='display:block;width:100%;height:100%;border:0;background:#07090d';frame.allowFullscreen=true;
  loading.style.cssText='position:absolute;inset:0;z-index:1;display:grid;place-content:center;justify-items:center;gap:15px;text-align:center;padding:24px;background:#07090d;color:white';
  close.type='button';close.onclick=()=>d.close();
  loading.append(label,close);d.append(loading);document.body.append(d);d.showModal();
  let ready=false,sample=null,invalid=false;
  try{sample=raw(scope);parse(sample)}catch{invalid=true}
  const active=()=>d.open&&valid()&&!locked();
  const prefName=k=>scope+'.'+k;
  const preferences={lang:v=>['pl','uk','en'].includes(v),frwQuality639:v=>['eco','balanced','ultra'].includes(v),fdrSound641:v=>typeof v==='boolean'};
  function allowed(k,v){return Object.hasOwn(preferences,k)&&preferences[k](v)}
  function fail(){
   if(!d.open||ready)return;
   label.textContent=tr21('Nie udało się otworzyć gry. Sprawdź połączenie.|Can’t load the game. Check your connection.|Не вдалося завантажити гру. Перевірте з’єднання.')
  }
  const slow=setTimeout(fail,15000);
  frame.raceBridge222=Object.freeze({
   temporary:tmp,allowed:active,
   pref(k,fallback){
    if(!active()||!Object.hasOwn(preferences,k))return fallback;
    try{const x=JSON.parse(raw(prefName(k)));if(allowed(k,x))return x}catch{}
    return fallback
   },
   setPref(k,v){
    if(!active()||!allowed(k,v))return false;
    try{write(prefName(k),JSON.stringify(v));return true}catch{return false}
   },
   read(){return active()&&!invalid?parse(sample):null},
   finish(ms,win){
    if(!ready||!active()||invalid||typeof win!=='boolean'||!Number.isSafeInteger(ms)||ms<1||ms>60100)return null;
    let x;
    try{
     const old=parse(sample);
     x={v:1,races:(old?.races||0)+1,wins:(old?.wins||0)+Number(win),bestMs:Math.min(old?.bestMs??ms,ms)};
     store(x,sample);sample=JSON.stringify(x)
    }catch{return null}
    try{window.GamesCloud222?.changed('race',true)}catch{}
    return x
   },
   ready(){
    if(!active()){if(d.open)d.close();return}
    ready=true;clearTimeout(slow);loading.style.display='none';frame.focus?.()
   },
   leave(){if(d.open)d.close()}
  });
  const observer=new MutationObserver(()=>{
   if(!d.open)return;
   if(!valid()){d.close();return}
   frame.inert=locked();
   if(frame.inert)try{frame.contentWindow?.dispatchEvent(new CustomEvent('games-lock222'))}catch{}
  });
  observer.observe(document.body,{attributes:true,attributeFilter:['class']});
  const accessChanged=()=>{if(d.open&&!valid())d.close()};
  window.addEventListener?.('games-gate222',accessChanged);
  d.addEventListener('close',()=>{
   observer.disconnect();clearTimeout(slow);window.removeEventListener?.('games-gate222',accessChanged);
   try{frame.contentWindow?.dispatchEvent(new CustomEvent('games-release222'))}catch{}
   delete frame.raceBridge222;frame.onerror=frame.onload=null;frame.remove();d.remove();
   if(!valid())return;
   try{window.GamesCloud222?.exit('race')}catch{}
   if(!locked())back?.()
  },{once:true});
  frame.onerror=fail;
  frame.onload=()=>{if(!ready)fail()};
  const next=new URL('racing/cloud222.html',location.href);
  for(const name of ['lang','quality','sound','quiet'])if(url.searchParams.has(name))next.searchParams.set(name,url.searchParams.get(name));
  frame.src=next.href;d.append(frame);
  return true
 }
 return Object.freeze({open,read,validate,apply,busy})
})();
