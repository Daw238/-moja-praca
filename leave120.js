/* Urlopy Pro II: deterministic, explicit settlement snapshots; estimates are never silent payments. */
'use strict';
(function(root){
 const int=(n,max)=>Number.isSafeInteger(n)&&n>=0&&n<=max;
 const dateOK=d=>typeof d==='string'&&/^(19|20)\d{2}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 const validEntry=(e,day)=>!!e&&int(e.minutes,1440+(typeof day==="string"?Math.max(0,change233(day)):0))&&e.minutes>0&&int(e.amount,99999999)&&['net','gross','included','unpaid'].includes(e.kind)&&typeof e.estimated==='boolean'&&['manual','rate','history','fixed','unpaid','qualified','force','deduction'].includes(e.source)&&(e.deduction===undefined||typeof Leave122!=='undefined'&&Leave122.validDeduction(e.deduction))&&(!['included','unpaid'].includes(e.kind)||e.amount===0);
 const valid=v=>v===undefined||!!v&&['auto','ask','off'].includes(v.policy)&&[3,12].includes(v.months)&&v.entries&&typeof v.entries==='object'&&!Array.isArray(v.entries)&&Object.keys(v.entries).length<=50000&&Object.entries(v.entries).every(([d,e])=>dateOK(d)&&validEntry(e,d));
 const config=w=>w.leave120||{policy:'auto',months:3,entries:{}};
 const parts120=p=>parts(p);
 function schedule(w){
  const days=new Map(),overnight=new Set();
  for(const p of w.plans||[])for(const {d} of parts120(p)){
   if(!days.has(d))days.set(d,[]);
   if(p.b<p.a&&p.b>0)overnight.add(d);
   days.get(d).push([d===p.day?p.a:0,d===p.day&&p.b<p.a?1440:p.b])
  }
  // Calendar segments alone do not identify the hours of leave on a worker's
  // shift crossing midnight. Keep the plan total, require confirmed leave hours.
  for(const [d,intervals] of days){
   const slot=union238(d,intervals);
   if(overnight.has(d)){slot.overnight=true;slot.ambiguous=true}
   days.set(d,slot)
  }
  return days
 }
 function month(w,marks,k,worked,blockedDates=new Set()){
  const actual=Array.isArray(worked)?worked:null,workDays=actual?new Set(actual.map(p=>p.d)):worked,conflict=d=>workDays?.has(d)&&(!actual||typeof Leave121==='undefined'||!Leave121.partial?.(w,d)||actual.some(p=>p.d===d&&Leave121.overlaps(w,p)));
  let days=0,minutes=0,net=0,gross=0,included=0,unpaid=0,pending=0,estimated=false,deductionNet=0,deductionGross=0;const types={},deductionSnapshots=[];
  for(const [d,v] of Object.entries(marks||{})){if(v!==2||!d.startsWith(k))continue;days++;const type=typeof Leave121!=='undefined'?Leave121.meta(w,d).type:'annual';types[type]=(types[type]||0)+1;const e=config(w).entries[d];if(!e||conflict(d)||blockedDates.has(d)){pending++;continue}minutes+=e.minutes;estimated||=e.estimated;if(e.deduction){deductionSnapshots.push(e.deduction);if(e.deduction.gross)deductionGross+=e.deduction.amount;else deductionNet+=e.deduction.amount;}if(e.kind==='gross')gross+=e.amount;else if(e.kind==='net')net+=e.amount;else if(e.kind==='included')included++;else unpaid++}
  return {days,minutes,net,gross,included,unpaid,pending,estimated,types,deductionNet,deductionGross,deductionSnapshots}
 }
 function propose({w,rows,marks,k,rate,term,driver}){
  const cfg=config(w),plan=schedule(w),worked=new Set(rows.flatMap(parts120).map(p=>p.d)),out=[];
  // Three/twelve months of saved worked hours, not assumed complete payslips.
  // The reference month is the start of the contiguous marked period, even Across New Year.
  // Separated dates are treated as separate periods; incomplete payroll remains an estimate.
  const dates=Object.keys(marks||{}).filter(d=>marks[d]===2&&d.startsWith(k)).sort(),periodStart=new Map(),historyMonths=new Set();
  const priorFor=m=>{const out=[];for(let i=1;i<=cfg.months;i++){const dt=new Date(m+'-01T00:00Z');dt.setUTCMonth(dt.getUTCMonth()-i);out.push(dt.toISOString().slice(0,7))}return out};
  for(const d of dates){let start=d;while(true){const prev=new Date(Date.parse(start+'T00:00Z')-86400000).toISOString().slice(0,10);if(marks[prev]!==2)break;if(typeof Leave121!=='undefined'){const a=Leave121.meta(w,d).type,b=Leave121.meta(w,prev).type;if(a!==b&&!(Leave121.annual(a)&&Leave121.annual(b)))break}start=prev}const prior=priorFor(start.slice(0,7));periodStart.set(d,prior);for(const m of prior)historyMonths.add(m)}
  const history=new Map(),historyMinutes=new Map();
  for(const r of rows)for(const p of parts120(r)){
   const m=p.d.slice(0,7);if(!historyMonths.has(m))continue;
   const t=term(w,p.d),a=history.get(m)||{n:0,pay:0,gross:t?.gross,rate:r.rate,invalid:false};
   a.invalid||=!t||t.mode!=='hour'||t.contract!=='job'||t.ot||t.night||!r.rate||!!r.bonus268||
    a.gross!==t.gross||a.rate!==r.rate||r.rate!==t.rate||!!r.uncertain233||!r.dst233&&offset233(r)!==0;
   a.n+=p.n;a.pay+=p.pay;history.set(m,a)
  }
  // Only form an estimated historical hourly rate when every selected month has usable, homogeneous data.
  for(const [d,v] of Object.entries(marks||{}).sort()){if(v!==2||!d.startsWith(k))continue;const prior=periodStart.get(d)||[],t=term(w,d),saved=cfg.entries[d],slot=plan.get(d),m=typeof Leave121!=='undefined'?Leave121.meta(w,d):{type:'annual',minutes:0},n=m.minutes||slot?.minutes||0;let entry=null,reason='missing';
   if(worked.has(d)&&!(typeof Leave121!=='undefined'&&Leave121.partial?.(w,d)&&!Leave121.rowConflict(w,d,rows))){out.push({day:d,saved,entry:null,reason:'collision',minutes:n});continue}
   if(saved){
    if(saved.estimated&&saved.source==='history'&&saved.kind===(t?.gross?'gross':'net')){
     const key=prior.join();historyMinutes.set(key,(historyMinutes.get(key)||0)+saved.minutes)
    }
    out.push({day:d,saved,entry:null,reason:'saved',minutes:saved.minutes});continue
   }
   if(cfg.policy==='off'){out.push({day:d,entry:null,reason:'off',minutes:n});continue}
   if(!n||(!m.minutes&&slot?.ambiguous)){out.push({day:d,entry:null,reason:slot?.overnight?'overnight':'schedule',minutes:0});continue}
   const extra=(w.items||[]).some(x=>['bonus','piece','sales','correct'].includes(x.kind)&&[...prior,k].some(key=>x.month===key||x.repeat&&x.month<key&&(!x.until||x.until>=key)));
   if(driver?.on||!t||t.contract!=='job'||t.expired167||w.engine123&&(d<w.engine123.start||w.engine123.end&&d>w.engine123.end)){reason='contract'}
   else if(['unpaid','care'].includes(m.type)&&t.mode==='hour'){entry={minutes:n,amount:0,kind:'unpaid',estimated:false,source:'unpaid'};reason='unpaid'}
   else if(!['annual','demand'].includes(m.type)){reason='type'}
   else if(t.mode==='fixed'&&t.rate>0&&!t.ot&&!t.night&&!extra){entry={minutes:n,amount:0,kind:'included',estimated:false,source:'fixed'};reason='fixed'}
   else if(t.mode==='hour'&&!t.ot&&!t.night&&t.rate>0){
    const hs=prior.map(m=>history.get(m)),clean=hs.every(a=>a&&a.n>0)&&!Object.entries(marks||{}).some(([d,v])=>[2,3].includes(v)&&prior.includes(d.slice(0,7)));
    if(hs.some(a=>a&&(a.invalid||a.gross!==t.gross||a.rate!==t.rate)))reason='basisChanged';
    else if(clean&&!extra){
     const tot=hs.reduce((a,x)=>({pay:a.pay+x.pay,n:a.n+x.n}),{pay:0,n:0}),key=prior.join(),before=historyMinutes.get(key)||0;
     const amount=Math.round(tot.pay*(before+n)/tot.n)-Math.round(tot.pay*before/tot.n);
     entry={minutes:n,amount,kind:t.gross?'gross':'net',estimated:true,source:'history'};reason='history';
     if(validEntry(entry,d))historyMinutes.set(key,before+n)
    }
    else if(!t.gross&&!extra){entry={minutes:n,amount:Math.round(t.rate*n/60),kind:'net',estimated:true,source:'rate'};reason='rate'}
    else reason='basis'
   }
   if(entry&&!validEntry(entry,d))entry=null;
   out.push({day:d,entry,reason,minutes:n})
  }return out
 }
 function prune(w,marks){if(!w?.leave120)return w;const entries=Object.fromEntries(Object.entries(w.leave120.entries).filter(([d])=>marks?.[d]===2));return Object.keys(entries).length===Object.keys(w.leave120.entries).length?w:{...w,leave120:{...w.leave120,entries}}}
 const api={valid,validEntry,config,schedule,month,propose,prune};root.Leave120=api;if(typeof module!=='undefined'&&module.exports)module.exports=api
})(typeof window!=='undefined'?window:globalThis);
