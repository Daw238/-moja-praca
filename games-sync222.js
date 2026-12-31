'use strict';
// Each controller belongs to exactly one account partition and one game.
// Opaque records are checked by the game before use. No work or auth state enters a save.
const GamesSync222=(()=>{
 const period=300000, enc=new TextEncoder();
 const plainLimit=3000000,wireLimit=524288;
 const fail=s=>{throw Error(s)};
 const validRev=x=>Number.isSafeInteger(x)&&x>=0;
 async function pack(value){
  const json=JSON.stringify(value),src=enc.encode(json);
  if(src.length>plainLimit)fail('size');
  if(src.length>=768&&typeof CompressionStream!=='undefined'&&typeof DecompressionStream!=='undefined'){
   const pipe=new Blob([src]).stream().pipeThrough(new CompressionStream('gzip'));
   const buf=new Uint8Array(await new Response(pipe).arrayBuffer());
   let s='';for(let i=0;i<buf.length;i+=8192)s+=String.fromCharCode(...buf.subarray(i,i+8192));
   const data='z:'+btoa(s);
   if(data.length<json.length){if(data.length>wireLimit)fail('size');return data}
  }
  if(src.length+2>wireLimit)fail('size');
  return 'j:'+json
 }
 async function unpack(raw){
  if(typeof raw!=='string'||raw.length>wireLimit)fail('invalid');
  let json;
  if(raw.startsWith('j:'))json=raw.slice(2);
  else if(raw.startsWith('z:')){
   if(typeof DecompressionStream==='undefined')fail('unsupported');
   const b=Uint8Array.from(atob(raw.slice(2)),c=>c.charCodeAt(0));
   const rd=new Blob([b]).stream().pipeThrough(new DecompressionStream('gzip')).getReader();
   const dec=new TextDecoder("utf-8",{fatal:true});let n=0;json='';
   for(;;){
    const {value,done}=await rd.read();if(done)break;
    if((n+=value.byteLength)>plainLimit){await rd.cancel();fail('size')}
    json+=dec.decode(value,{stream:true})
   }
   json+=dec.decode()
  }else fail('invalid');
  return JSON.parse(json)
 }
 // Elapsed-only ticks must not trigger uploads. Transfer the exact timer with the next move.
 async function fingerprint(x){
  if(x==null)return '';
  const src=JSON.stringify(x,(k,v)=>k==='savedAt'||k==='t'?undefined:v);
  const bytes=await crypto.subtle.digest('SHA-256',enc.encode(src));
  return btoa(String.fromCharCode(...new Uint8Array(bytes)))
 }
 // Only display fields leave the controller. A comparison is kept in memory
 // and bound to the exact local snapshot and server revision shown to the user.
 function timestamp(value){
  const n=typeof value==='string'?Date.parse(value):value;
  return Number.isSafeInteger(n)&&n>0&&n<=8640000000000000?n:null
 }
 function summary(game,x,at){
  at=timestamp(at)||timestamp(x.savedAt);
  if(game==='race')return {at,races:x.races,wins:x.wins,bestMs:x.bestMs};
  const best=x.trip?.best||[],n=x.stageNumber;
  let wins=0,stars=0;
  while(wins<70&&best[wins]?.stars>=1&&best[wins].stars<=3)stars+=best[wins++].stars;
  const active=Number.isInteger(n)&&n>=0&&n<=Math.min(wins,69);
  const board=active?x.trip?.slots?.[n]?.game?.state:x.game?.state;
  const done=board?.fnd?.length===4&&board.fnd.every(p=>p.length===13);
  return {at,stage:active&&!done?n+1:Math.min(wins+1,70),stars,moves:board?.moves||0}
 }
 function make({key,game,store,active,online,remote,adapter,notify=()=>{},now=Date.now,
                schedule=setTimeout,cancel=clearTimeout}){
  let timer=0,flight=null,repeat=false,phase='',backoff=0,disposed=false,preview=null;
  const alive=()=>!disposed&&active()&&(typeof window==='undefined'||!window.GamesGate222||(game==='sunset'?window.GamesGate222.lumoraCloud():window.GamesGate222.cloudAllowed()));
  const load=()=>{
   const raw=store.getItem(key);
   if(!raw)return {on:true,rev:null,hash:'',last:0,backup:false,dirty:false};
   const m=JSON.parse(raw);
   if(!m||typeof m.on!=='boolean'||(m.rev!==null&&!validRev(m.rev))||typeof m.hash!=='string')fail('invalid');
   return m
  };
  const emit=()=>{try{notify()}catch{}};
  const patch=p=>{
   if(!alive())fail('locked');
   const m={...load(),...p};
   store.setItem(key,JSON.stringify(m));
   return m
  };
  function arm(delay=period){
   if(!timer&&!disposed)timer=schedule(()=>{timer=0;sync('flush')},delay)
  }
  function stop(){if(timer)cancel(timer);timer=0}
  function changed(urgent=false){
   try{
    if(!alive())return;
    const m=load();
    if(preview){preview=null;emit()}
    if(!m.dirty||game==='race'){patch({dirty:true,localAt:now()});emit()}
    if(!m.on||m.conflict!=null)return;
    if(urgent){stop();sync('flush')}else arm()
   }catch{phase='error';emit()}
  }
  function toggle(on){
   if(!alive()||flight)return false;
   try{patch({on:!!on});stop();phase='';emit();return true}catch{return false}
  }
  function status(){
   try{
    const m=load();
    const comparison=m.on&&m.conflict!=null&&alive()&&preview?.rev===m.conflict?preview.comparison:null;
    return {enabled:m.on,last:m.last,dirty:m.dirty,backup:m.backup||!!m.recoveryRev,recovery:!!m.recoveryRev,rev:m.rev,at:m.otherAt,
     comparison,conflict:m.conflict!=null,status:!m.on?'off':phase==='wait'?phase:m.conflict!=null?'conflict':
      !online()?'offline':m.recoveryRev?'invalid':phase&&!['ok','offline','locked'].includes(phase)?phase:m.dirty?'dirty':m.rev?'ok':m.rev===0?'empty':'idle'}
   }catch{return {enabled:false,status:'invalid'}}
  }
  async function run(action){
   if(!alive())return 'locked';
   let m=load();
   if(!m.on)return 'off';
   if(action==='flush'&&m.conflict!=null)return 'conflict';
   if(action==='flush'&&!m.dirty&&!m.pending)return 'ok';
   if(!online())return 'offline';
   let local,invalid=false;
   try{local=adapter.read();if(local&&!adapter.validate(local))invalid=true}catch{invalid=true}
   const overwrite=action==='upload',get=action==='download',backup=action==='backup';
   if(invalid&&!get&&!backup)return 'invalid';
   if((overwrite||get)&&m.conflict==null&&!invalid)return 'stale';
   if(overwrite&&(!local||invalid))return 'invalid';
   const current=()=>{
    if(!alive())fail('locked');
    const fresh=load();
    if(!fresh.on||fresh.rev!==m.rev||fresh.hash!==m.hash||fresh.pending?.id!==m.pending?.id||
     fresh.conflict!==m.conflict||fresh.recoveryRev!==m.recoveryRev)fail('stale');
   };
   const update=p=>{current();m=patch(p)};
   const request=async(op,fields)=>{
    current();
    const res=await remote(op,{game,...fields});
    current();
    if(!res||res.error||!validRev(res.rev))fail('error');
    return res
   };
   const digest=invalid?'':await fingerprint(local);
   current();
   const sameLocal=()=>{
    try{const fresh=adapter.read();return invalid?!!fresh&&!adapter.validate(fresh):JSON.stringify(fresh)===JSON.stringify(local)}
    catch{return invalid}
   };
   if((overwrite||get)&&m.conflict!=null&&
      (!preview||preview.rev!==m.conflict||preview.raw!==JSON.stringify(local)||!sameLocal())){
    preview=null;return 'stale'
   }
   async function conflict(row,other){
    preview=null;
    // A failed conditional write returns only the new revision. Persist the
    // conflict first so a dropped read cannot be mistaken for consent to save.
    update({conflict:row.rev,otherAt:row.at||null,dirty:true});
    if(row.status!=='ok'||!row.data){
     row=await request('read',{});
     if(row.status!=='ok'||!row.rev)return 'missing';
     if(row.rev!==m.conflict)update({conflict:row.rev,otherAt:row.at||null})
    }
    if(!other)other=await decode(row);
    current();
    if(local&&!invalid&&sameLocal())preview={rev:row.rev,raw:JSON.stringify(local),
     comparison:{local:summary(game,local,local.savedAt||m.localAt),cloud:summary(game,other,row.at)}};
    return 'conflict'
   }
   const accept=(row,hash,dirty=false)=>{
    preview=null;
    update({hash,rev:row.rev,backup:!!row.backup,last:now(),dirty,recoveryRev:null,conflict:null,otherAt:null,pending:null,
     ...(!dirty?{localAt:timestamp(row.at)||null}:{})});
    if(dirty)arm()
   };
   async function decode(row){
    let result;
    try{result=await unpack(row.data)}catch(e){if(e.message==='unsupported')throw e;fail('invalid')}
    if(!adapter.validate(result))fail('invalid');
    return result
   }
   const apply=value=>{
    current();
    if(adapter.busy()||!sameLocal())fail('stale');
    if(adapter.apply(value,invalid)===false)fail('error');
    local=value;invalid=false
   };
   const send=async(value,base,hash)=>{
    const data=await pack(value);
    if(!sameLocal()){update({dirty:true});fail('stale')}
    const old=m.pending;
    const id=old&&old.hash===hash&&old.base===base?old.id:crypto.randomUUID();
    update({pending:{id,hash,base},dirty:true});
    const row=await request('write',{base,id,data});
    if(row.status==='conflict')return conflict(row);
    if(row.status!=='ok'||(row.rev!==base+1&&row.rev!==base))fail('error');
    accept(row,hash,!sameLocal());return 'ok'
   };
   if(backup){
    const rev=m.recoveryRev||m.rev;
    if(!rev||(!m.recoveryRev&&!m.backup)||m.conflict!=null||adapter.busy())return 'stale';
    const row=await request('backup',{base:rev});
    if(row.status==='conflict')return conflict(row);
    if(row.status!=='ok'||row.rev!==rev)return 'missing';
    const value=await decode(row),hash=await fingerprint(value);
    apply(value);update({dirty:true});
    return send(value,rev,hash)
   }
   if(overwrite)return send(local,m.conflict,digest);
   if(action==='flush'&&m.recoveryRev)return 'invalid';
   if(action==='flush'&&m.rev!==null&&!m.pending){
    if(!local||digest===m.hash){update({dirty:!sameLocal()});if(m.dirty)arm();return 'ok'}
    return send(local,m.rev,digest)
   }
   // A previous response may have been lost. Compare that acknowledged snapshot
   // before attempting another write, including when play continued offline.
   const row=await request('read',get||m.pending||m.conflict!=null||m.rev===null||!local?{}:{base:m.rev});
   if(row.status==='empty'){
    if(m.rev||m.conflict!=null||get)return 'missing';
    if(local)return send(local,0,digest);
    accept(row,'',!sameLocal());return 'empty'
   }
   if(row.status==='same'){
    if(m.rev!==row.rev||!local)fail('error');
    if(digest!==m.hash)return send(local,m.rev,digest);
    accept(row,digest,!sameLocal());return 'ok'
   }
   if(row.status!=='ok'||!row.rev)fail('error');
   if(get&&m.conflict!=null&&row.rev!==m.conflict)return conflict(row);
   let other;
   try{other=await decode(row)}
   catch(e){
    if(row.backup)update({recoveryRev:row.rev,conflict:null});
    throw e
   }
   const hash=await fingerprint(other);
   if(!get&&hash===digest){accept(row,hash,!sameLocal());return 'ok'}
   if(!get&&local){
    const upToDate=m.rev===row.rev&&m.hash===hash;
    const recovered=m.pending&&m.pending.base+1===row.rev&&m.pending.hash===hash;
    if((upToDate||recovered)&&m.conflict==null){
     accept(row,hash,true);
     return send(local,row.rev,digest)
    }
    if(digest!==m.hash||m.conflict!=null||adapter.busy()||!sameLocal())return conflict(row,other)
   }
   if(adapter.busy()||!sameLocal())return conflict(row,other);
   apply(other);accept(row,hash);return 'download'
  }
  function sync(action='manual'){
   if(flight){if(action==='flush')repeat=true;return flight}
   if(!alive())return Promise.resolve('locked');
   if(action==='flush'){
    try{const m=load();if(!m.on||(!m.dirty&&!m.pending)||m.conflict!=null)return Promise.resolve(status().status)}catch{return Promise.resolve('invalid')}
   }
   stop();phase='wait';
   flight=Promise.resolve().then(()=>run(action)).catch(e=>['invalid','size','unsupported','locked','stale'].includes(e.message)?e.message:'error')
    .then(s=>{
     phase=s==='download'||s==='empty'?'ok':s;
     flight=null;
     if(!alive())return s;
     const retry=repeat;repeat=false;
     if(s==='error'||s==='stale'){
      if(backoff<3&&status().dirty)arm(30000*2**backoff++)
     }else if(s==='ok'||s==='download'||s==='empty'){
      backoff=0;if(retry&&status().dirty){stop();arm(0)}
     }
     emit();return s
    });
   emit();return flight
  }
  return {sync,status,changed,toggle,dispose(){stop();disposed=true;preview=null}}
 }
 return Object.freeze({make,pack,unpack,fingerprint})
})();
if(typeof module!=='undefined')module.exports=GamesSync222;
