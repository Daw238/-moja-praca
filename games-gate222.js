'use strict';
// Aggregate only. Never retain identifiers, credentials, response bodies or history.
window.GamesMeter222=(()=>{
 const encoder=new TextEncoder(),rows=new Map();
 let identity='';
 const scope=()=>typeof ownerId==='string'?ownerId:'';
 function reset(){identity=scope();rows.clear()}
 function check(){if(identity!==scope())reset()}
 function bytes(x){
  if(x==null)return 0;
  if(Number.isSafeInteger(x)&&x>=0)return x;
  try{return encoder.encode(JSON.stringify(x)).length}catch{return 0}
 }
 function record(id,kind,body,reply,success){
  check();
  if(!['sunset','pets','race','gate'].includes(id)||!identity)return;
  const r=rows.get(id)||{reads:0,writes:0,up:0,down:0,failed:0};
  r[kind==='write'?'writes':'reads']++;
  r.up+=bytes(body);r.down+=bytes(reply);if(!success)r.failed++;
  rows.set(id,r)
 }
 function snapshot(){check();return Object.fromEntries([...rows].map(([k,v])=>[k,{...v}]))}
 return Object.freeze({record,snapshot,reset})
})();
window.GamesGate222=(()=>{
 // No permanent client allowlist. Only a response for this live account may grant access.
 let account='',client=null,lum=false,lc=false,granted=false,onlineSave=false,until=0,flight=null,epoch=0;
 const valid=()=>!!ownerId&&!!api&&!stopped&&!exiting&&!window.Temp8?.enabled;
 const same=()=>valid()&&account===ownerId&&client===api;
 const allowed=()=>same()&&granted;
 const cloudAllowed=()=>allowed()&&onlineSave;
 const emit=()=>window.dispatchEvent(new Event('games-gate222'));
 function reset(){
  epoch++;client=null;account='';lum=lc=granted=onlineSave=false;until=0;flight=null;
  window.GamesMeter222.reset();emit()
 }
 function suspend(){if(same()&&(onlineSave||lc)){lc=onlineSave=false;until=0;emit()}}
 async function check(force=false){
  if(!valid()){if(client)reset();return false}
  if(!same()){
   if(client)reset();
   account=ownerId;client=api;
  }
  if(flight)return flight;
  if((!force&&Date.now()<until)||navigator.onLine===false||document.hidden||document.body.classList.contains('guarded'))return allowed();
  const ticket=++epoch,body={p_owner:account},abort=new AbortController();
  const current=()=>ticket===epoch&&same();
  flight=Promise.resolve().then(async()=>{
   let timer,data,ok=false;
   try{
    if(!current())return false;
    const call=client.rpc('games_gate222',body);
    const response=await Promise.race([
     call.abortSignal?call.abortSignal(abort.signal):call,
     new Promise((_,no)=>timer=setTimeout(()=>{abort.abort();no(Error('timeout'))},4500))
    ]);
    if(!current())return false;
    data=response?.data;
    if(response?.error||typeof data?.allowed!=='boolean'||typeof data?.cloud!=='boolean')throw Error('gate');
    ok=true;
    const old=granted,was=onlineSave,changed=lum!==(data.lumora===true)||lc!==(data.lumora_cloud===true);lum=data.lumora===true;lc=lum&&data.lumora_cloud===true;
    granted=data.allowed;onlineSave=granted&&data.cloud;
    until=Date.now()+300000;
    if(changed||granted!==old||onlineSave!==was)emit();
    return allowed()
   }catch{
    // Do not infer a grant. A previously verified player in this same session
    // can keep playing locally through a transport failure.
    if(current()){suspend();until=Date.now()+30000}
    return allowed()
   }finally{
    clearTimeout(timer);
    if(ticket===epoch){flight=null;if(same())window.GamesMeter222.record('gate','read',body,data,ok)}
   }
  });
  return flight
 }
 window.addEventListener('online',()=>check(true));
 window.addEventListener('pageshow',e=>{if(e.persisted)check(true)});
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)check()});
 window.addEventListener('pagehide',e=>{if(!e.persisted&&client)queueMicrotask(reset)});
 return Object.freeze({lumora:()=>same()&&lum,lumoraCloud:()=>same()&&lc,allowed,cloudAllowed,check,reset,suspend})
})();
