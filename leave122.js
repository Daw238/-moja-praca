/* Urlopy Auto 2.0. Read-only suggestions, confirmed monthly inputs and immutable settlements. */
'use strict';
(function(root){
 const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max,monthOK=k=>typeof k==='string'&&/^(19|20)\d{2}-(0[1-9]|1[0-2])$/.test(k),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const modes=['hour','fixed','sales','day','piece'],fixed=t=>['fixed','sales'].includes(t?.mode),validMonth=x=>obj(x)&&int(x.norm,44640)&&int(x.fallback,1440)&&(x.allowOther===undefined||typeof x.allowOther==='boolean')&&(x.otherSignature===undefined||int(x.otherSignature,4294967295))&&(!x.basis||obj(x.basis)&&int(x.basis.amount,999999999)&&int(x.basis.minutes,44640)&&x.basis.minutes>0&&typeof x.basis.gross==='boolean'&&modes.includes(x.basis.mode));
 const valid=v=>v===undefined||obj(v)&&obj(v.months)&&Object.keys(v.months).length<=2400&&Object.entries(v.months).every(([k,x])=>monthOK(k)&&validMonth(x));
 const cfg=w=>w.leave122||{months:{}},month=(w,k)=>cfg(w).months[k]||{norm:0,fallback:0},typed=(w,d)=>typeof Leave121!=='undefined'?Leave121.meta(w,d):{type:'annual',minutes:0};
 const prevMonth=(k,n)=>{let d=new Date(k+'-01T00:00Z');d.setUTCMonth(d.getUTCMonth()-n);return d.toISOString().slice(0,7)};
 const prevDay=d=>new Date(Date.parse(d+'T00:00Z')-86400000).toISOString().slice(0,10);
 const sameType=(a,b)=>a===b||['annual','demand'].includes(a)&&['annual','demand'].includes(b);
 const period=(w,marks,d,n)=>{let start=d;while(marks[prevDay(start)]===2&&sameType(typed(w,prevDay(start)).type,typed(w,d).type))start=prevDay(start);return Array.from({length:n},(_,i)=>prevMonth(start.slice(0,7),i+1))};
 const active=(x,k)=>x.month===k||x.repeat&&x.month<k&&(!x.until||x.until>=k);
 function otherSignature(w,k){let hash=2166136261;const list=(w.items||[]).filter(x=>['minus','correct'].includes(x.kind)&&active(x,k)).map(x=>JSON.stringify([x.kind,x.day,x.month,x.until||'',x.repeat,x.amount,x.gross,x.negative,x.note||''])).sort();for(const ch of JSON.stringify(list)){hash=Math.imul(hash^ch.charCodeAt(0),16777619)>>>0}return hash}
 const otherAllowed=(w,k)=>!!month(w,k).allowOther&&month(w,k).otherSignature===otherSignature(w,k);
 const rules170=(w,k)=>(w.payRules170||[]).filter(r=>r.from<=k).sort((a,b)=>b.from.localeCompare(a.from))[0]?.enabled;
 const variable=(w,t,keys)=>!!(keys.some(k=>rules170(w,k))||w.delivery50?.on||t.ot||t.night||['sales','piece','day'].includes(t.mode)||(w.items||[]).some(x=>['bonus','sales','piece','correct'].includes(x.kind)&&keys.some(k=>active(x,k))));
 const basis=(w,t,keys)=>{const a=keys.map(k=>month(w,k).basis);if(!a.every(x=>x&&x.mode===t.mode&&x.gross===t.gross))return null;return a.reduce((r,x)=>({amount:r.amount+x.amount,minutes:r.minutes+x.minutes}),{amount:0,minutes:0})};
 const snapshot=(n,amount,kind,source,extra={})=>({minutes:n,amount,kind,source,estimated:true,...extra});
 const validDeduction=d=>d===undefined||obj(d)&&int(d.amount,999999999)&&d.amount>0&&typeof d.gross==='boolean'&&(!('norm' in d)||int(d.norm,44640)&&d.norm>0)&&(!('salary' in d)||int(d.salary,999999999)&&d.salary>0);
 function propose(args){
  const {w,rows,marks={},k,term,driver}=args,c=Leave120.config(w),m=month(w,k),schedule=Leave120.schedule(w),out=[],dates=Object.keys(marks).filter(d=>marks[d]===2&&d.startsWith(k)).sort();
  if(!dates.length)return out;
  // Month-specific fallback confirmed by user; never use it for overlapping or ambiguous shifts.
  const dateMeta={...w.leave121?.dates};for(const d of dates){if(m.fallback&&!schedule.has(d)&&!typed(w,d).minutes)dateMeta[d]={...typed(w,d),minutes:m.fallback}}
  const base=Leave120.propose({...args,w:{...w,leave121:{...w.leave121,dates:dateMeta}}});
  const already=Object.entries(c.entries).filter(([d,e])=>d.startsWith(k)&&marks[d]===2&&e.deduction);let allocated=already.reduce((a,[,e])=>a+e.deduction.amount,0),allocatedMinutes=already.reduce((a,[,e])=>a+e.minutes,0);
  for(const it of base){const d=it.day,t=term(w,d),type=typed(w,d).type,n=it.minutes,keys=['force','child','occasion'].includes(type)?[k]:period(w,marks,d,c.months),confirmed=t&&basis(w,t,keys),hasVariable=t&&(variable(w,t,[...keys,k])||keys.some(m=>!!month(w,m).basis));let entry=it.entry,reason=it.reason;
   if(it.saved&&it.reason!=='collision'){const review=!!(fixed(t)&&['force','unpaid','care'].includes(type)&&!it.saved.deduction&&!((w.items||[]).some(x=>['minus','correct'].includes(x.kind)&&active(x,k))));out.push({...it,review});continue}
   if(t&&(t.salaryCycle168&&t.salaryCycle168!=='month'||t.partial168==='calendar')&&!it.saved){out.push({...it,entry:null,reason:'qualifiedMissing'});continue}
   if(it.saved||['collision','off','schedule','contract'].includes(reason)||driver?.on||!t||t.contract!=='job'||!n){out.push(it);continue}
   const annual=['annual','demand'].includes(type),paid=['force','child','occasion'].includes(type),unpaid=['care','unpaid'].includes(type),deduct=type==='force'||unpaid;
   const simple=t.rate>0&&!hasVariable&&['hour','fixed'].includes(t.mode),ratio=type==='force'?.5:1;
   if((annual||paid)&&confirmed){const amount=Math.round(confirmed.amount*n/confirmed.minutes*ratio);entry=snapshot(n,amount,amount||!fixed(t)?t.gross?'gross':'net':'included','qualified');reason='qualified'}
   else if(paid&&simple){entry=fixed(t)?snapshot(n,0,'included','fixed'):snapshot(n,Math.round(t.rate*n/60*ratio),t.gross?'gross':'net',type==='force'?'force':'rate');reason=type==='force'?'force':'rate'}
   else if(annual&&simple&&t.mode==='hour'&&!entry){entry=snapshot(n,Math.round(t.rate*n/60),t.gross?'gross':'net','rate');reason='rate'}
   else if(paid||annual&&hasVariable){entry=null;reason='qualifiedMissing'}
   if(deduct&&fixed(t)){
    const first=term(w,k+'-01'),same=first&&first.mode===t.mode&&first.gross===t.gross&&first.rate===t.rate&&!w.terms.some(x=>x.day>k+'-01'&&x.day.startsWith(k)&&(x.mode!==first.mode||x.gross!==first.gross||x.rate!==first.rate)),otherDeduct=(!otherAllowed(w,k)&&(w.items||[]).some(x=>['minus','correct'].includes(x.kind)&&active(x,k)))||Object.entries(marks).some(([d,v])=>v===3&&d.startsWith(k));
    if(!same||otherDeduct){entry=null;reason='deductionConflict'}
    else if(!m.norm||n>m.norm){entry=null;reason='norm'}
    else if(type==='force'&&!entry){reason='qualifiedMissing'}
    else {const amount=Math.round(t.rate*n/m.norm*(type==='force'?.5:1));if(!t.rate||allocated+amount>t.rate||allocatedMinutes+n>m.norm){entry=null;reason='deductionConflict'}else{allocated+=amount;allocatedMinutes+=n;entry={...(unpaid?snapshot(n,0,'unpaid','deduction'):entry),estimated:true,...(amount?{deduction:{amount,gross:t.gross,norm:m.norm,salary:t.rate}}:{})};reason=type==='force'?'force':'deduction'}}
   }
   if(entry&&!Leave120.validEntry(entry)){entry=null;reason='missing'}
   out.push({...it,entry,reason,fallback:!!(m.fallback&&!schedule.has(d)&&!typed(w,d).minutes)})
  }return out
 }
 function basisMonths(w,marks,k){const needed=new Set();for(const [d,v] of Object.entries(marks||{})){if(v!==2||!d.startsWith(k)||Leave120.config(w).entries[d])continue;const t=typed(w,d).type;if(['annual','demand'].includes(t))for(const m of period(w,marks,d,Leave120.config(w).months))needed.add(m);else if(['force','child','occasion'].includes(t))needed.add(k)}return [...needed].filter(monthOK).sort()}
 function pendingMonths(w,marks){const e=Leave120.config(w).entries;return [...new Set(Object.keys(marks||{}).filter(d=>marks[d]===2&&!e[d]).map(d=>d.slice(0,7)))].sort()}
 // Use pay statement raw logged components only as a review candidate, not paid/qualifying evidence.
 function candidate(z,t){if(!z||z.rules170||!t||fixed(t)||t.salaryCycle168&&t.salaryCycle168!=='month'||t.partial168==='calendar'||t.contract!=='job'||!modes.includes(t.mode)||!z.minutes)return null;
  const pieces=z.pieces||[],items=(z.items||[]).filter(x=>['bonus','piece','sales'].includes(x.kind));
  if(z.fixed||z.deliveryPay||pieces.some(x=>x.gross!==t.gross||x.mode!==t.mode)||items.some(x=>x.gross!==t.gross))return null;
  const amount=pieces.reduce((n,x)=>n+x.value,0)+items.reduce((n,x)=>n+x.amount,0);return int(amount,999999999)?{amount,minutes:z.minutes,gross:t.gross,mode:t.mode}:null
 }
 function compare(z){if(!z?.vacation?.days||!z.items?.some(x=>x.kind==='paid')||!Number.isFinite(z.due)||!Number.isFinite(z.paid))return null;return {expected:z.due,received:z.paid,difference:z.due-z.paid,pending:!!(z.payrollIncomplete167||z.absence172?.review||z.vacation.pending||z.vacation.blocked||z.l4?.pending||z.l4?.blocked)}}
 const api={valid,validMonth,validDeduction,cfg,month,monthOK,otherSignature,otherAllowed,propose,basisMonths,pendingMonths,candidate,compare};root.Leave122=api;if(typeof module!=='undefined'&&module.exports)module.exports=api
})(typeof window!=='undefined'?window:globalThis);
