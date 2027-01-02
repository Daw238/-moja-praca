'use strict';
// Amounts in grosze; estimates and booked net amounts are deliberately separate.
const L4106=(()=>{
 const dayMs=86400000,amount=n=>Number.isSafeInteger(n)&&n>=0&&n<=999999999;
 function days(x){const a=Date.parse(x.start+'T00:00Z'),b=Date.parse(x.end+'T00:00Z'),n=(b-a)/dayMs+1;if(!Number.isInteger(n)||n<1||n>366)return [];return Array.from({length:n},(_,i)=>new Date(a+i*dayMs).toISOString().slice(0,10))}
 function months(x){const result={};for(const d of days(x)){const k=d.slice(0,7);(result[k]??=[]).push(d)}return result}
 // Isolated estimate only. Inputs for unused relief/costs must be confirmed
 // by the user; no automatic assumption of eligibility or tax allowance.
 function calculateEstimate(wage,benefit,rate,opts,readingSaved){
  if(!amount(wage)||!amount(benefit)||!amount(wage+benefit)||![12,32].includes(rate)||!opts||typeof opts!=='object')return;
  const {exempt=0,costs=0,relief=0}=opts;
  if(!amount(exempt)||exempt>wage||!amount(costs)||costs>wage-exempt||costs>30000||!amount(relief)||relief>30000)return;
  // Art. 63 § 1 Ordynacji podatkowej. Subtract relief in grosze before
  // rounding PIT to whole PLN. Older clients verify the stored estimate by
  // recomputing it in floating point. Never write a record they would reject.
  const health=Math.round(wage*9/100),tax=Math.round((wage-exempt+benefit-costs)/100)*rate;
  const pit=Math.max(0,Math.round((tax-relief)/100)*100);
  const legacyPit=Math.max(0,Math.round(tax/100-relief/100)*100);
  if(pit!==legacyPit&&!readingSaved)return;
  if(readingSaved)return {net:Math.max(0,wage+benefit-health-legacyPit),health,pit:legacyPit};
  return {net:Math.max(0,wage+benefit-health-pit),health,pit};
 }
 function estimate(wage,benefit,rate,opts={}){return calculateEstimate(wage,benefit,rate,opts,false)}
 function validEstimate(r,x,k){
  if(r.estimate===undefined)return true;
  const e=r.estimate;if(!e||x.mode!=='auto')return false;
  const result=calculateEstimate(e.wage,e.benefit,e.rate,e,true);
  if(!result||r.net!==result.net)return false;
  if(e.wageDays!==undefined||e.benefitDays!==undefined||e.splitBasis!==undefined){const sp=splitGross(e.splitBasis,x.pct,months(x)[k].length,e.wageDays,e.benefitDays);if(!sp||sp.wage!==e.wage||sp.benefit!==e.benefit)return false}
  return true;
 }
 function average(values){
  if(!Array.isArray(values)||values.length<1||values.length>12||!values.every(amount)||!values.some(v=>v>0))return;
  return Math.round(values.reduce((a,b)=>a+b,0)/values.length);
 }
 function splitGross(basis,pct,n,wageDays,benefitDays){
  if(!Number.isInteger(n)||n<1||n>31||!Number.isInteger(wageDays)||!Number.isInteger(benefitDays)||wageDays<0||benefitDays<0||wageDays+benefitDays>n)return;
  const wage=statutory(basis,pct,wageDays),benefit=statutory(basis,pct,benefitDays);
  if(!amount(wage)||!amount(benefit)||!amount(wage+benefit))return;
  return {wage,benefit,unpaid:n-wageDays-benefitDays};
 }
 function valid(x){
  const f=x.finance;if(f===undefined)return true;
  if(!f||typeof f!=='object'||Array.isArray(f)||f.basis!==undefined&&!amount(f.basis)||!f.months||typeof f.months!=='object'||Array.isArray(f.months))return false;
  if(f.basisInputs!==undefined&&(x.mode!=='auto'||!amount(f.basis)||average(f.basisInputs)!==f.basis))return false;
  const allowed=months(x);
  return Object.entries(f.months).every(([k,r])=>!!allowed[k]&&r&&typeof r==='object'&&
   (r.net===undefined||amount(r.net))&&validEstimate(r,x,k)&&validSmartEstimate113(r,x,k)&&validAutoEstimate115(r,x,k)&&(r.split===undefined||x.mode==='auto'&&r.split&&!!splitGross(r.split.basis,x.pct,allowed[k].length,r.split.wageDays,r.split.benefitDays))&&amount(r.external)&&r.external<=(r.net??0)&&amount(r.received)&&
   (r.external>0||r.received===0)&&['none','net','gross','auto'].includes(r.deductionMode)&&amount(r.deduction)&&
   (r.deductionMode==='net'||r.deductionMode==='gross'||r.deduction===0)&&
   (x.mode!=='none'||r.net===0||r.net===undefined)&& (r.deductionMode!=='auto'||x.mode==='auto'));
 }
 const statutory=(basis,pct,n)=>amount(basis)&&[80,100].includes(pct)&&Number.isInteger(n)&&n>=0?Math.round(basis*pct/3000)*n:undefined;
 function simple(method,rate,pct,n,minutes){
  if(!amount(rate)||!Number.isInteger(pct)||pct<0||pct>100||!Number.isInteger(n)||n<0||!Number.isInteger(minutes)||minutes<0)return undefined;
  const factor=method==='day'?n:method==='month'?n/30:method==='hour'||method==='plan'?minutes/60:NaN;
  const result=Math.round(rate*factor*pct/100);return amount(result)?result:undefined;
 }
 // Union overlapping planned intervals, splitting night work by calendar date.
 function planned(plans,ds,worked=new Set()){
  const wanted=new Set(ds),map=new Map();
  const add=(d,a,b)=>{if(wanted.has(d)&&!worked.has(d)&&b>a)(map.get(d)||map.set(d,[]).get(d)).push([a,b])};
  for(const p of plans){if(p.b>p.a)add(p.day,p.a,p.b);else{add(p.day,p.a,1440);if(p.b>0)add(new Date(Date.parse(p.day+'T00:00Z')+dayMs).toISOString().slice(0,10),0,p.b)}}
  let minutes=0;
  for(const [d,intervals] of map){
   const span=union238(d,intervals);
   if(span.uncertain)return 0;
   minutes+=span.minutes
  }
  return minutes;
 }
 function month(data,k,worked=new Set()){
  const z={days:0,net:0,external:0,received:0,netDeduction:0,grossDeduction:0,autoDays:0,pending:0,blocked:0};
  for(const x of data?.entries||[]){
   if(k<x.start.slice(0,7)||k>x.end.slice(0,7))continue;
   const ds=months(x)[k];if(!ds)continue;z.days+=ds.length;
   const r=x.finance?.months?.[k];
   const sp=x.mode==='none'?{wageDays:0,benefitDays:0}:r?.split||r?.estimate;
   if(sp&&Number.isInteger(sp.wageDays)&&Number.isInteger(sp.benefitDays)){
    const c=z.split??={wage:0,benefit:0,unpaid:0,confirmed:0};c.wage+=sp.wageDays;c.benefit+=sp.benefitDays;c.unpaid+=ds.length-sp.wageDays-sp.benefitDays;c.confirmed+=ds.length
   }
   if(!r){if(x.mode!=='none')z.pending++;continue}
   if(r.net===undefined&&x.mode!=='none')z.pending++;
   if(r.estimate||r.smartEstimate113||r.autoEstimate115)z.estimated=true;
   z.net+=r.net??0;z.external+=r.external;z.received+=r.received;
   if(r.deductionMode==='net')z.netDeduction+=r.deduction;
   if(r.deductionMode==='gross')z.grossDeduction+=r.deduction;
   if(r.deductionMode==='auto'){
    if(ds.some(d=>worked.has(d))||r.split&&r.split.wageDays+r.split.benefitDays<ds.length||r.estimate?.wageDays!==undefined&&r.estimate.wageDays+r.estimate.benefitDays<ds.length)z.blocked++;
    else z.autoDays+=ds.length;
   }
  }return z;
 }
 // Only a regular fixed gross salary on an employment contract is eligible for automatic deduction.
 const lastDay=k=>new Date(Date.UTC(+k.slice(0,4),+k.slice(5),0)).toISOString().slice(0,10);
 const partialMonth=(t,k)=>t.expired167||t.day>k+'-01'||t.salaryFrom168>k+'-01'||t.end167&&t.end167<lastDay(k);
 function automatic(z,k,first,driverFixed,list,terms){
  if(!z.autoDays)return 0;
  // § 11 Dz.U. 2017 poz. 927. Do not mix an incomplete month or conflicting
  // reductions with a partial automatic reduction on the same monthly salary.
  if(z.blocked||z.days!==undefined&&z.days!==z.autoDays||!first||partialMonth(first,k)||driverFixed||first.salaryCycle168&&first.salaryCycle168!=='month'||first.partial168==='calendar'||first.mode!=='fixed'||!first.gross||first.contract!=='job'||terms.some(t=>t.day.startsWith(k)&&!t.day.endsWith('-01'))){z.blocked++;return 0}
  const [y,m]=k.split('-').map(Number),n=new Date(Date.UTC(y,m,0)).getUTCDate();
  if(z.autoDays===n&&!list.length)return first.rate;
  // 30 absence days in a 31-day month with logged work need individual verification.
  if(z.autoDays>=30){z.blocked++;return 0}
  return Math.min(first.rate,Math.round(first.rate*z.autoDays/30));
 }
 // Art. 45 of the sickness benefits act. The fraction of a full-time job is
 // unknown. Withhold an ambiguous suggestion, never raise a part-time basis.
 function needsBasisReview(k,b,P){
  const y=Number(k.slice(0,4)),minimum=P.rules236?.(y)?.minimum??(y===2026?480600:null);
  return minimum?b<minimum-Math.round(minimum*1371/10000):y>=2027;
 }
 function basisCandidate(start,w,rows,driver,marks,Payroll,move,n=12){
  // Art. 36, 43. Only full months, no variable components. The user still
  // confirms the selected insurance period and actual amounts from payroll.
  if(driver?.on||!Number.isInteger(n)||n<1||n>12)return;
  const active=Payroll.term(w,start),month=start.slice(0,7);
  if(!active||active.contract!=='job'||active.expired167||active.end167&&active.end167<start||active.day>month+'-01'||active.salaryFrom168>start||
     Object.entries(marks||{}).some(([d,v])=>d.startsWith(month)&&d<start&&v===3))return;
  const book=Payroll.book(w,rows,driver);let k=month,sum=0;
  for(let i=0;i<n;i++){
   k=move(k+'-01',-1).slice(0,7);
   const t=Payroll.term(w,k+'-01');if(!t||partialMonth(t,k)||Payroll.config170?.(w,k)?.enabled||t.salaryCycle168&&t.salaryCycle168!=='month'||t.partial168==='calendar'||!t.gross||t.contract!=='job'||!['fixed','hour','day'].includes(t.mode)||!t.rate||w.terms.some(x=>x.day.startsWith(k)&&!x.day.endsWith('-01'))||Object.entries(marks||{}).some(([d,v])=>d.startsWith(k)&&(v===2||v===3)))return;
   const z=book.get(k);if(z.payrollIncomplete167||!z.gross40||z.items.length||z.extra||z.tax.zus<=0||t.mode==='fixed'&&z.gross40!==t.rate||t.mode!=='fixed'&&(!z.pieces.length||z.pieces.some(p=>!p.gross)))return;sum+=z.gross40-z.tax.zus;
  }
  const candidate=Math.round(sum/n);
  if(amount(candidate)&&candidate>0&&!needsBasisReview(month,candidate,Payroll))return candidate;
 }
 // The quick path never invents entitlement, uses net history only as a labelled custom estimate,
 // and leaves complex salary reductions / overlaps for the full settlement editor.
 function validSmart113(c){
  return !!c&&['auto','simple','manual','none'].includes(c.mode)&&Number.isInteger(c.pct)&&(c.mode==='auto'?[80,100].includes(c.pct):c.mode==='simple'?c.pct>=0&&c.pct<=100:c.pct===0)&&
   ['history','basis'].includes(c.source)&&Number.isInteger(c.n)&&c.n>=1&&c.n<=12&&amount(c.basis)&&['wage','benefit'].includes(c.kind)&&[12,32].includes(c.tax)&&typeof c.external==='boolean';
 }
 function validSmartEstimate113(r,x,k){
  if(r.smartEstimate113===undefined)return true;
  const e=r.smartEstimate113;
  return !!e&&x.mode==='simple'&&!r.estimate&&amount(e.basis)&&e.basis>0&&Number.isInteger(e.n)&&e.n>=1&&e.n<=12&&r.net===simple('month',e.basis,x.pct,months(x)[k].length,0);
 }
 function driverSalary114(driver,k){if(!driver?.on)return 0;const m=Object.keys(driver.salaries||{}).filter(x=>x<=k.slice(0,7)).sort().pop();return m?driver.salaries[m]:0}
 function conditions114(w,k,P,driver){
  if(driverSalary114(driver,k)>0)return 'fixed';
  const terms=[P.term(w,k+'-01')||P.defaults,...w.terms.filter(t=>t.day.startsWith(k))];
  if(terms.some(t=>t?.expired167||t?.end167&&t.end167<lastDay(k)))return 'contract';
  if(terms.some(t=>!t||!['hour','day'].includes(t.mode)))return 'fixed';
  if(terms.some(t=>t.contract!=='job'))return 'contract';
 }
 function historyNet113(start,w,rows,driver,marks,P,move,n){
  if(!Number.isInteger(n)||n<1||n>12)return;
  const book=P.book(w,rows,driver),values=[];let k=start.slice(0,7);
  for(let i=0;i<n;i++){
   k=move(k+'-01',-1).slice(0,7);
   if(conditions114(w,k,P,driver)||Object.entries(marks||{}).some(([d,v])=>d.startsWith(k)&&(v===2||v===3)))return;
   const z=book.get(k);if(z.payrollIncomplete167||P.config170?.(w,k)?.enabled||!z.minutes||!z.pieces.length||!amount(z.net)||!z.net||z.items.length)return;
   values.push(z.net);
  }
  return average(values);
 }
 function quick113(x,c,ctx){
  if(!validSmart113(c)||!['auto','simple','none'].includes(c.mode))return {reason:'method'};
  const {w,rows,driver,marks,worked,P,move}=ctx,groups=months(x);
  if(!Object.keys(groups).length)return {reason:'dates'};
  if(c.mode==='none')return {finance:{months:Object.fromEntries(Object.keys(groups).map(k=>[k,{net:0,external:0,received:0,deductionMode:'none',deduction:0}]))}};
  if(days(x).some(d=>worked.has(d)))return {reason:'collision'};
  for(const k of Object.keys(groups)){const reason=conditions114(w,k,P,driver);if(reason)return {reason}}
  const b=c.source==='basis'?c.basis:c.mode==='simple'?historyNet113(x.start,w,rows,driver,marks,P,move,c.n):basisCandidate(x.start,w,rows,driver,marks,P,move,c.n);
  if(!amount(b)||!b||c.mode==='auto'&&c.source==='history'&&Object.keys(groups).some(k=>needsBasisReview(k,b,P)))return {reason:'basis'};
  const finance={months:{},...(c.mode==='auto'?{basis:b}:{})};
  for(const [k,ds] of Object.entries(groups)){
   let net,extra={};
   if(c.mode==='simple'){net=simple('month',b,c.pct,ds.length,0);extra.smartEstimate113={basis:b,n:c.n}}
   else{
    const wageDays=c.kind==='wage'?ds.length:0,benefitDays=ds.length-wageDays;
    const sp=splitGross(b,c.pct,ds.length,wageDays,benefitDays);if(!sp)return {reason:'basis'};
    const e={wage:sp.wage,benefit:sp.benefit,rate:c.tax,wageDays,benefitDays,splitBasis:b},calculated=estimate(e.wage,e.benefit,e.rate);
    if(!calculated)return {reason:'basis'};net=calculated.net;extra.estimate=e;extra.split={basis:b,wageDays,benefitDays};
   }
   if(!amount(net))return {reason:'basis'};
   finance.months[k]={net,external:c.external?net:0,received:0,deductionMode:'none',deduction:0,...extra};
  }
  const entry={...x,mode:c.mode,pct:c.pct,finance};return valid(entry)?{finance}:{reason:'basis'};
 }
 // Read-only proposals: no automatic booking, no assumed entitlement or paid transfer.
 function validAutoEstimate115(r,x,k){
  if(r.autoEstimate115===undefined)return true;
  const e=r.autoEstimate115,n=months(x)[k]?.length;
  return !!e&&x.mode==='simple'&&!r.estimate&&!r.smartEstimate113&&amount(e.rate)&&e.rate>0&&
   (e.source==='schedule'&&Number.isInteger(e.minutes)&&e.minutes>0&&e.minutes<=n*1440+(months(x)[k]||[]).reduce((s,d)=>s+Math.max(0,change233(d)),0)&&r.net===simple('plan',e.rate,x.pct,n,e.minutes)||
    e.source==='prior'&&x.pct===100&&typeof e.ref==='string'&&e.ref.length<=64&&r.net===simple('day',e.rate,100,n,0));
 }
 function propose115(x,ctx){
  if(!x||x.finance||(!x.legacy&&['none','manual'].includes(x.mode)))return {reason:'existing'};
  const {w,rows,driver,marks,worked,P,move,rate,previous,settings}=ctx,groups=months(x),ds=days(x);
  if(!ds.length)return {reason:'dates'};
  if(ds.some(d=>worked.has(d)))return {reason:'collision'};
  for(const k of Object.keys(groups)){const reason=conditions114(w,k,P,driver);if(reason)return {reason}}
  if(x.legacy&&settings&&['none','manual'].includes(settings.mode))return {reason:'manual'};
  const pct=!x.legacy&&['simple','auto'].includes(x.mode)?x.pct:settings&&['auto','simple'].includes(settings.mode)?settings.pct:80;
  if(pct===0)return {reason:'manual'};
  const candidate=(mode,pc,finance,source)=>{const entry={id:x.id,start:x.start,end:x.end,mode,pct:pc,finance};return valid(entry)?{entry,source}:{reason:'basis'}};
  const method=x.legacy?settings?.mode:x.mode;
  if(settings&&method===settings.mode&&['auto','simple'].includes(settings.mode)&&validSmart113(settings)){
   // Saved basis and parameters are only a new proposal, never a confirmation of current rights.
   const c={...settings,pct};const r=quick113(x,c,ctx);if(r.finance)return candidate(c.mode,c.pct,r.finance,c.mode==='auto'?'statutory':c.source==='basis'?'basis':'history');
  }
  // A net shift rate cannot replace an unconfirmed statutory basis.
  if(method==='auto')return {reason:'basis'};
  // Prefer known scheduled hours only if every day with planned minutes has the same usable hourly net rate in that month.
  const scheduled={months:{}},ext=settings?.external===true;
  let all=true;
  for(const [k,dates] of Object.entries(groups)){
   const mins=planned(w.plans||[],dates,worked),rates=new Set();
   for(const d of dates){const t=P.term(w,d);const value=t?(t.mode==='hour'&&!t.gross?t.rate:0):rate;
    if(!amount(value)||!value){all=false;break}rates.add(value)}
   if(!mins||rates.size!==1){all=false;break}
   const value=[...rates][0],net=simple('plan',value,pct,dates.length,mins);
   if(!amount(net)){all=false;break}
   scheduled.months[k]={net,external:ext?net:0,received:0,deductionMode:'none',deduction:0,autoEstimate115:{source:'schedule',rate:value,minutes:mins}};
  }
  if(all)return candidate('simple',pct,scheduled,'schedule');
  // Try up to three consecutive past months, not the current partial month.
  for(let n=3;n>=1;n--){
   const c={mode:'simple',pct,source:'history',n,basis:0,kind:'wage',tax:12,external:ext},r=quick113(x,c,ctx);
   if(r.finance)return candidate('simple',pct,r.finance,'history');
  }
  // Last resort: a recent manually entered actual net amount for a comparable earlier period.
  // Never reuse an earlier estimate or a reduction; previous net/day already includes benefit percentages.
  const termKey=d=>{const t=P.term(w,d);return t?JSON.stringify([t.mode,t.rate,t.gross,t.contract]):null};
  const key=termKey(x.start);
  const old=(previous||[]).filter(p=>p.mode==='manual'&&p.end<x.start&&Date.parse(x.start)-Date.parse(p.end)<=90*dayMs&&key!==null&&ds.every(d=>termKey(d)===key)&&termKey(p.start)===key&&termKey(p.end)===key&&
   days(p).length&&Object.keys(months(p)).every(k=>{const r=p.finance?.months?.[k];return r&&amount(r.net)&&r.net>0&&!r.estimate&&!r.smartEstimate113&&!r.autoEstimate115&&r.deductionMode==='none'})).sort((a,b)=>b.end.localeCompare(a.end))[0];
  if(old){const val=Math.round(Object.values(old.finance.months).reduce((a,r)=>a+r.net,0)/days(old).length);
   const finance={months:{}};for(const [k,dates] of Object.entries(groups)){const net=simple('day',val,100,dates.length,0);if(!amount(net))return {reason:'basis'};finance.months[k]={net,external:ext?net:0,received:0,deductionMode:'none',deduction:0,autoEstimate115:{source:'prior',rate:val,ref:old.id}}}
   return candidate('simple',100,finance,'prior');
  }
  return {reason:'basis'};
 }
 return {valid,months,statutory,simple,planned,month,automatic,basisCandidate,amount,estimate,average,splitGross,validSmart113,historyNet113,quick113,driverSalary114,propose115};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=L4106;
if(typeof window!=='undefined')window.L4106=L4106;
