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
 // Convert one eligible basis to cents. Half pay applies to force majeure;
 // a fixed salary is reduced separately, never added to this basis again.
 const fraction=(amount,minutes,divisor)=>Number((2n*BigInt(amount)*BigInt(minutes)+BigInt(divisor))/(2n*BigInt(divisor)));
 function fromBasis(amountCents,workedMinutes,leaveMinutes,type){
  if(!['annual','demand','force','occasion','child'].includes(type)||!int(amountCents,12*999999999)||!int(workedMinutes,12*44640)||!workedMinutes||!int(leaveMinutes,1500)||!leaveMinutes)return null;
  const cents=fraction(amountCents,leaveMinutes,workedMinutes*(type==='force'?2:1));
  return int(cents,99999999)?cents:null
 }
 // A recorded amount does not show whether an earlier rate has been revalued
 // after a change (§ 10 of the Polish holiday pay regulation).
 function changedBasis(w,t,keys,k,term){
  const since=keys.at(-1)+'-01',until=k+'-31';
  const changed=x=>x&&(x.contract!==t.contract||x.mode!==t.mode||x.gross!==t.gross||x.rate!==t.rate||x.ot!==t.ot||x.night!==t.night||x.pct!==t.pct||x.expired167);
  if(changed(term(w,since))||(w.terms||[]).some(x=>x.day>since&&x.day<=until&&changed(x)))return true;
  let fte=w.engine123?.fte;
  for(const s of w.engine124?.segments||[]){
   if(s.start<=w.engine123?.start)continue;
   if(s.start>since&&s.start<=until&&fte!==undefined&&fte!==s.fte)return true;
   fte=s.fte
  }
  return false
 }
 function propose(args){
  const {w,rows,marks={},k,term,driver}=args,c=Leave120.config(w),m=month(w,k),schedule=Leave120.schedule(w),out=[],dates=Object.keys(marks).filter(d=>marks[d]===2&&d.startsWith(k)).sort();
  if(!dates.length)return out;
  // Month-specific fallback confirmed by user; never use it for overlapping or ambiguous shifts.
  const dateMeta={...w.leave121?.dates};for(const d of dates){if(m.fallback&&!schedule.has(d)&&!typed(w,d).minutes)dateMeta[d]={...typed(w,d),minutes:m.fallback}}
  const base=Leave120.propose({...args,w:{...w,leave121:{...w.leave121,dates:dateMeta}}});
  const already=Object.entries(c.entries).filter(([d,e])=>d.startsWith(k)&&marks[d]===2&&e.deduction);let allocated=already.reduce((a,[,e])=>a+e.deduction.amount,0),allocatedMinutes=already.reduce((a,[,e])=>a+e.minutes,0);
  let units=0;
  const accrued=new Map(),bonuses=new Set(rows.filter(r=>r.bonus268).map(r=>r.day.slice(0,7)));
  for(const it of base){
   const d=it.day,t=term(w,d),type=typed(w,d).type,n=it.minutes;
   const annual=['annual','demand'].includes(type),paid=['force','child','occasion'].includes(type),unpaid=['care','unpaid'].includes(type),deduct=type==='force'||unpaid;
   const keys=paid?[k]:period(w,marks,d,c.months),confirmed=t&&basis(w,t,keys);
   const hasVariable=t&&(variable(w,t,[...keys,k])||bonuses.has(k)||keys.some(key=>bonuses.has(key)||!!month(w,key).basis));
   const simple=t?.rate>0&&!hasVariable&&['hour','fixed'].includes(t.mode);
   let entry=it.entry,reason=it.reason;
   // Round the amount for the whole proposed group, assigning the difference
   // in cents to the next day. Saved settlements remain immutable.
   let group,totalMinutes;
   function amountFor(amount,minutes){
    const divisor=minutes*(type==='force'?2:1);
    group=JSON.stringify([keys,type==='demand'?'annual':type,t.gross,t.mode,amount,divisor]);
    const before=accrued.get(group)||0;totalMinutes=before+n;
    return fraction(amount,totalMinutes,divisor)-fraction(amount,before,divisor)
   }
   if(it.saved&&it.reason!=='collision'){
    const e=it.saved,p=e.deduction;
    // Include a previously selected day at its place in chronological order.
    // This preserves the same residual cents when only some days were saved.
    if(t&&e.estimated&&(e.kind===(t.gross?'gross':'net')||e.kind==='included'&&fixed(t))){
     if(e.source==='qualified'&&confirmed&&amountFor(confirmed.amount,confirmed.minutes)===e.amount)accrued.set(group,totalMinutes);
     else if(['rate','force'].includes(e.source)&&simple&&t.mode==='hour'&&amountFor(t.rate,60)===e.amount)accrued.set(group,totalMinutes)
    }
    if(deduct&&fixed(t)&&p&&p.norm===m.norm&&p.salary===t.rate&&p.gross===t.gross)units+=n*(type==='force'?1:2);
    const review=!!(fixed(t)&&deduct&&!p&&!(w.items||[]).some(x=>['minus','correct'].includes(x.kind)&&active(x,k)));
    out.push({...it,review});continue
   }
   if(it.saved||['collision','off','overnight','schedule','contract'].includes(reason)||driver?.on||!t||t.contract!=='job'||!n){out.push(it);continue}
   if(t.salaryCycle168&&t.salaryCycle168!=='month'||t.partial168==='calendar'){out.push({...it,entry:null,reason:'qualifiedMissing'});continue}
   if((annual||paid)&&(!fixed(t)||hasVariable)&&(changedBasis(w,t,keys,k,term)||it.reason==='basisChanged'&&!confirmed)){
    out.push({...it,entry:null,reason:'basisChanged'});continue
   }
   if((annual||paid)&&confirmed){const amount=amountFor(confirmed.amount,confirmed.minutes);entry=snapshot(n,amount,amount||!fixed(t)?t.gross?'gross':'net':'included','qualified');reason='qualified'}
   else if(paid&&simple){entry=fixed(t)?snapshot(n,0,'included','fixed'):snapshot(n,amountFor(t.rate,60),t.gross?'gross':'net',type==='force'?'force':'rate');reason=type==='force'?'force':'rate'}
   else if(annual&&simple&&t.mode==='hour'&&(!entry||entry.source==='rate')){entry=snapshot(n,amountFor(t.rate,60),t.gross?'gross':'net','rate');reason='rate'}
   else if(paid||annual&&hasVariable){entry=null;reason='qualifiedMissing'}
   if(deduct&&fixed(t)){
    const first=term(w,k+'-01'),same=first&&first.contract==='job'&&first.mode===t.mode&&first.gross===t.gross&&first.rate===t.rate&&!w.terms.some(x=>x.day>k+'-01'&&x.day.startsWith(k)&&(x.contract!=='job'||x.mode!==first.mode||x.gross!==first.gross||x.rate!==first.rate)),otherDeduct=(!otherAllowed(w,k)&&(w.items||[]).some(x=>['minus','correct'].includes(x.kind)&&active(x,k)))||Object.entries(marks).some(([d,v])=>v===3&&d.startsWith(k))||already.some(([,e])=>e.deduction.gross!==t.gross||e.deduction.norm!==undefined&&e.deduction.norm!==m.norm||e.deduction.salary!==undefined&&e.deduction.salary!==t.rate);
    if(!same||otherDeduct){entry=null;reason='deductionConflict'}
    else if(!m.norm||n>m.norm){entry=null;reason='norm'}
    else if(type==='force'&&!entry){reason='qualifiedMissing'}
    else {
     const next=units+n*(type==='force'?1:2),amount=fraction(t.rate,next,m.norm*2)-fraction(t.rate,units,m.norm*2);
     if(!t.rate||allocated+amount>t.rate||allocatedMinutes+n>m.norm){entry=null;reason='deductionConflict'}
     else{
      entry={...(unpaid?snapshot(n,0,'unpaid','deduction'):entry),estimated:true,...(amount?{deduction:{amount,gross:t.gross,norm:m.norm,salary:t.rate}}:{})};
      if(Leave120.validEntry(entry,d)){allocated+=amount;allocatedMinutes+=n;units=next}
      reason=type==='force'?'force':'deduction'
     }
    }
   }
   if(entry&&!Leave120.validEntry(entry,d)){entry=null;reason='missing'}
   if(entry&&group)accrued.set(group,totalMinutes);
   out.push({...it,entry,reason,fallback:!!(m.fallback&&!schedule.has(d)&&!typed(w,d).minutes)})
  }return out
 }
 function basisMonths(w,marks,k){const needed=new Set();for(const [d,v] of Object.entries(marks||{})){if(v!==2||!d.startsWith(k)||Leave120.config(w).entries[d])continue;const t=typed(w,d).type;if(['annual','demand'].includes(t))for(const m of period(w,marks,d,Leave120.config(w).months))needed.add(m);else if(['force','child','occasion'].includes(t))needed.add(k)}return [...needed].filter(monthOK).sort()}
 function pendingMonths(w,marks){const e=Leave120.config(w).entries;return [...new Set(Object.keys(marks||{}).filter(d=>marks[d]===2&&!e[d]).map(d=>d.slice(0,7)))].sort()}
 // Use pay statement raw logged components only as a review candidate, not paid/qualifying evidence.
 function candidate(z,t){if(!z||z.rules170||z.payrollIncomplete167||z.absence172?.review||z.correct||!t||t.expired167||fixed(t)||t.salaryCycle168&&t.salaryCycle168!=='month'||t.partial168==='calendar'||t.contract!=='job'||!modes.includes(t.mode)||!z.minutes)return null;
  const pieces=z.pieces||[],items=(z.items||[]).filter(x=>['bonus','piece','sales'].includes(x.kind));
  if(z.fixed||z.deliveryPay||pieces.some(x=>x.gross!==t.gross||x.mode!==t.mode||x.r?.bonus268)||items.some(x=>x.gross!==t.gross))return null;
  const amount=pieces.reduce((n,x)=>n+x.value,0)+items.reduce((n,x)=>n+x.amount,0);return int(amount,999999999)?{amount,minutes:z.minutes,gross:t.gross,mode:t.mode}:null
 }
 function compare(z){if(!z?.vacation?.days||!z.items?.some(x=>x.kind==='paid')||!Number.isFinite(z.due)||!Number.isFinite(z.paid))return null;return {expected:z.due,received:z.paid,difference:z.due-z.paid,pending:!!(z.payrollIncomplete167||z.absence172?.review||z.vacation.pending||z.vacation.blocked||z.l4?.pending||z.l4?.blocked)}}
 const api={valid,validMonth,validDeduction,cfg,month,monthOK,otherSignature,otherAllowed,fromBasis,propose,basisMonths,pendingMonths,candidate,compare};root.Leave122=api;if(typeof module!=='undefined'&&module.exports)module.exports=api
})(typeof window!=='undefined'?window:globalThis);
