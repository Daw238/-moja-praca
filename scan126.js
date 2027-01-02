/* Smart Scan: review-only OCR, integer minutes, reversible imports. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SmartScan126=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const kinds=['start','off','l4','leave'],clone=x=>JSON.parse(JSON.stringify(x)),int=(x,m)=>Number.isSafeInteger(x)&&x>=0&&x<=m;
const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>='1900-01-01'&&d<='2099-12-31'&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
const next=d=>new Date(Date.parse(d)+86400000).toISOString().slice(0,10);
const minute=s=>{s=String(s).trim();let m=s.match(/^(\d{1,2})[:. ](\d{2})$/)||s.match(/^(\d{1,2})(\d{2})$/);if(!m&&/^\d{1,2}$/.test(s))m=[s,s,'00'];return m&&+m[1]<24&&+m[2]<60?+m[1]*60+ +m[2]:null};
function parse(raw){
 const s=String(raw||'').trim().toUpperCase().replace(/\r/g,'').replace(/\s*\/\s*/g,'/');
 if(/^X$/.test(s))return {kind:'off'};if(/^L\s*4$/.test(s))return {kind:'l4'};if(/^U$/.test(s))return {kind:'leave'};
 let p=s.split(/\/|\n|\s*[-–—]\s*/);if(p.some(x=>!x.trim()))return {kind:'unknown'};
 if(p.length===1){const m=s.match(/^(\d{1,2}[:.]\d{2}|\d{3,4})\s+(\d{1,2}[:.]\d{2}|\d{3,4})$/);if(m)p=m.slice(1)}
 if(p.length===2){const a=minute(p[0]),b=minute(p[1]);if(a!==null&&b!==null&&a!==b)return {kind:'work',a,b}}
 if(p.length===1){const a=minute(p[0]);if(a!==null)return {kind:'start',a}}
 return {kind:'unknown'}
}
const empty=()=>({pending:[],history:[]}),data=w=>w.scan126||empty();
const pending=p=>p&&date(p.day)&&kinds.includes(p.kind)&&(p.kind==='start'?int(p.a,1439):p.a===undefined);
const shift=p=>p&&date(p.day)&&int(p.a,1439)&&int(p.b,1439)&&p.a!==p.b;
const row=p=>shift(p)&&int(p.id,Number.MAX_SAFE_INTEGER)&&int(p.rate,9999999)&&int(p.tip,999999999);
const plan=p=>shift(p)&&typeof p.note==='string'&&p.note.length<=200&&(p.actual651===undefined||int(p.actual651,Number.MAX_SAFE_INTEGER));
const validators={row,plan,pending};
const valid=s=>s&&Array.isArray(s.pending)&&s.pending.length<=366&&s.pending.every(pending)&&new Set(s.pending.map(p=>p.day)).size===s.pending.length&&Array.isArray(s.history)&&s.history.length<=20&&s.history.every(h=>h&&int(h.at,8640000000000000)&&Array.isArray(h.changes)&&h.changes.length>0&&h.changes.length<=112&&h.changes.every(c=>c&&validators[c.kind]&&(c.before===null||validators[c.kind](c.before))&&(c.after===null||validators[c.kind](c.after))&&(c.before||c.after)));
const stable=x=>x===null?'null':JSON.stringify(Object.keys(x).sort().map(k=>[k,x[k]])),eq=(a,b)=>stable(a)===stable(b);
const span=p=>{const a=Date.parse(p.day)/60000+p.a;return [a,Date.parse(p.day)/60000+p.b+(p.b<p.a?1440:0)]};
const clash=(a,b)=>{const x=span(a),y=span(b);return x[0]<y[1]&&y[0]<x[1]};
const match=(a,b)=>a.day===b.day&&a.a===b.a&&a.b===b.b;
const marked=(p,m)=>!!m[p.day]||p.b<p.a&&p.b>0&&!!m[next(p.day)];
function relevant(w,rows,marks={},today='2099-12-31'){return data(w).pending.filter(p=>p.day<=today&&(p.kind==='start'?!marks[p.day]&&!rows.some(r=>r.day===p.day)&&!w.plans.some(r=>r.day===p.day):p.kind==='l4'?marks[p.day]!==3:p.kind==='leave'?marks[p.day]!==2:marks[p.day]!==1))}
function propose({work,rows,marks={},today,nowMinute=1439},entries,mode='plan',at=Date.now()){
 const w=clone(work),r=clone(rows),s=clone(data(w)),changes=[],results=[];
 const arrays={row:r,plan:w.plans,pending:s.pending};
 let id=Math.max(at,...r.map(x=>x.id))+1;
 const owned=(kind,v)=>{for(const h of s.history)for(const c of h.changes.slice().reverse())if(c.kind===kind&&c.after&&eq(c.after,v))return true;return false};
 const change=(kind,before,after)=>{const arr=arrays[kind];if(before){const i=arr.findIndex(x=>eq(x,before));if(i<0)throw Error('Stale import');if(after)arr[i]=after;else arr.splice(i,1)}else arr.push(after);changes.push({kind,before:before?clone(before):null,after:after?clone(after):null})};
 const clear=d=>{const p=s.pending.find(x=>x.day===d);if(p)change('pending',p,null)};
 const seen=new Set();
 for(const e of entries){
  let status='skip';const d=e.day,kind=e.kind;
  if(!e.selected){results.push(status);continue}
  if(!date(d)||seen.has(d)){results.push('invalid');continue}seen.add(d);
  if(kinds.includes(kind)){
   const p={day:d,kind,...(kind==='start'?{a:e.a}:{})};
   if(!pending(p))status='invalid';
   else if((kind==='start'&&marks[d])||(kind!=='start'&&marks[d]&&marks[d]!==({off:1,leave:2,l4:3}[kind])))status='conflict';
   else if(kind!=='start'&&marks[d]===({off:1,leave:2,l4:3}[kind])){clear(d);status='duplicate'}
   else if(kind==='start'&&(r.some(x=>x.day===d)||w.plans.some(x=>x.day===d))){status=r.some(x=>x.day===d&&x.a===e.a)||w.plans.some(x=>x.day===d&&x.a===e.a)?'duplicate':'conflict';if(status==='duplicate')clear(d)}
   else if(kind==='off'&&(r.some(x=>x.day===d)||w.plans.some(x=>x.day===d)))status='conflict';
   else{const old=s.pending.find(x=>x.day===d);if(old&&eq(old,p))status='duplicate';else if(old&&mode!=='update')status='conflict';else if(!old&&s.pending.length>=366)status='limit';else{change('pending',old||null,p);status='pending'}}
  }else if(kind==='plan'||kind==='work'){
   const p={day:d,a:e.a,b:e.b};const actual=kind==='work',bucket=actual?'row':'plan',arr=arrays[bucket];
   if(!shift(p)||offset233(p)===null||actual&&!int(e.rate,9999999))status='invalid';
   else if(actual&&(d>today||span(p)[1]>Date.parse(today)/60000+nowMinute))status='future';
   else if(actual&&marked(p,marks))status='conflict';
   else if(arr.some(x=>match(x,p))){clear(d);status='duplicate'}
   else if(!actual&&r.some(x=>clash(x,p)))status='conflict';
   else{
    const hits=arr.filter(x=>clash(x,p)||x.day===d&&mode==='update'&&owned(bucket,x));
    const old=hits.length===1&&mode==='update'&&owned(bucket,hits[0])&&hits[0].day===d?hits[0]:null;
    const linked=actual&&old?w.plans.find(x=>x.actual651===old.id):null;
    if(hits.length&&(!old||hits.length!==1)||!actual&&old?.actual651!==undefined||linked)status='conflict';
    else{const v=actual?timed233({...p,id:old?.id??id++,rate:e.rate,tip:old?.tip??0}):{...p,note:'Smart Scan'};
     change(bucket,old,v);clear(d);
     if(actual){const candidate=w.plans.filter(x=>x.day===d&&x.a===p.a&&x.actual651===undefined);if(candidate.length===1)change('plan',candidate[0],{...candidate[0],actual651:v.id})}
     status=old?'updated':'added';
    }
   }
  }else status='invalid';
  results.push(status)
 }
 if(changes.length){s.history.unshift({at,changes});s.history=s.history.slice(0,20);w.scan126=s}
 return {work:w,rows:r,results,changes,ok:results.every(x=>['skip','duplicate','added','updated','pending'].includes(x))}
}
function undo(work,rows,marks={}){
 const w=clone(work),r=clone(rows),s=clone(data(w)),h=s.history[0];if(!h)return null;
 const arrays={row:r,plan:w.plans,pending:s.pending};
 for(const c of h.changes.slice().reverse()){
  const arr=arrays[c.kind];if(c.after){const i=arr.findIndex(x=>eq(x,c.after));if(i<0)return null;arr.splice(i,1)}
  if(c.kind==='row'&&c.after&&w.plans.some(p=>p.actual651===c.after.id))return null;
  if(c.before){if(c.kind==='pending'?arr.some(p=>p.day===c.before.day):arr.some(p=>clash(p,c.before))||c.kind==='row'&&marked(c.before,marks))return null;arr.push(c.before)}
 }
 s.history.shift();w.scan126=s;return {work:w,rows:r}
}
function dismiss(work,rows,day,at=Date.now()){const w=clone(work),s=clone(data(w)),p=s.pending.find(x=>x.day===day);if(!p)return null;s.pending=s.pending.filter(x=>x.day!==day);s.history.unshift({at,changes:[{kind:'pending',before:p,after:null}]});s.history=s.history.slice(0,20);w.scan126=s;return {work:w,rows:clone(rows)}}
const sigOK=x=>typeof x==='string'&&/^[0-9a-f]{48}$/.test(x)&&!/^(0+|f+)$/.test(x);
function dist(a,b){let n=0;for(let i=0;i<48;i++){let x=parseInt(a[i],16)^parseInt(b[i],16);while(x){n++;x&=x-1}}return n}
function learn(patterns,sig,value){if(!sigOK(sig)||!['start','work','plan','off','l4','leave'].includes(value.kind))return patterns;const v={kind:value.kind==='plan'?'work':value.kind,...(int(value.a,1439)?{a:value.a}:{}),...(int(value.b,1439)?{b:value.b}:{})};if(v.kind==='work'&&!shift({...v,day:'2026-01-01'})||v.kind==='start'&&!int(v.a,1439))return patterns;return [{sig,v},...patterns.filter(x=>!(x.sig===sig&&eq(x.v,v)))].slice(0,100)}
function suggest(patterns,sig){if(!sigOK(sig))return null;const hits=patterns.filter(x=>sigOK(x.sig)&&x.v&&dist(x.sig,sig)<=3);if(!hits.length||hits.some(x=>!eq(x.v,hits[0].v)))return null;const v=hits[0].v;return ['off','l4','leave'].includes(v.kind)||v.kind==='start'&&int(v.a,1439)||v.kind==='work'&&shift({...v,day:'2026-01-01'})?{...v,learned:true}:null}
return {parse,minute,data,valid,propose,undo,dismiss,relevant,learn,suggest}
});
