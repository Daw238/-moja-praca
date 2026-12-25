'use strict';
// Amounts in grosze; estimates and booked net amounts are deliberately separate.
const L4106=(()=>{
 const dayMs=86400000,amount=n=>Number.isSafeInteger(n)&&n>=0&&n<=999999999;
 function days(x){const a=Date.parse(x.start+'T00:00Z'),b=Date.parse(x.end+'T00:00Z'),n=(b-a)/dayMs+1;if(!Number.isInteger(n)||n<1||n>366)return [];return Array.from({length:n},(_,i)=>new Date(a+i*dayMs).toISOString().slice(0,10))}
 function months(x){const result={};for(const d of days(x)){const k=d.slice(0,7);(result[k]??=[]).push(d)}return result}
 // Indicative, isolated calculation, not a payroll reconciliation. Costs/reduction
 // are omitted deliberately; the actual monthly PIT depends on all taxable income.
 function estimate(wage,benefit,rate){
  if(!amount(wage)||!amount(benefit)||!amount(wage+benefit)||![12,32].includes(rate))return;
  const health=Math.round(wage*9/100),pit=Math.round(Math.round((wage+benefit)/100)*rate/100)*100;
  return {net:Math.max(0,wage+benefit-health-pit),health,pit};
 }
 function validEstimate(r,x){
  if(r.estimate===undefined)return true;
  const e=r.estimate;if(!e||x.mode!=='auto')return false;
  const result=estimate(e.wage,e.benefit,e.rate);
  return !!result&&r.net===result.net;
 }
 function valid(x){
  const f=x.finance;if(f===undefined)return true;
  if(!f||typeof f!=='object'||Array.isArray(f)||f.basis!==undefined&&!amount(f.basis)||!f.months||typeof f.months!=='object'||Array.isArray(f.months))return false;
  const allowed=months(x);
  return Object.entries(f.months).every(([k,r])=>!!allowed[k]&&r&&typeof r==='object'&&
   (r.net===undefined||amount(r.net))&&validEstimate(r,x)&&amount(r.external)&&r.external<=(r.net??0)&&amount(r.received)&&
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
  let minutes=0;for(const intervals of map.values()){let until=0;for(const [a,b] of intervals.sort((x,y)=>x[0]-y[0])){minutes+=Math.max(0,b-Math.max(a,until));until=Math.max(until,b)}}return minutes;
 }
 function month(data,k,worked=new Set()){
  const z={days:0,net:0,external:0,received:0,netDeduction:0,grossDeduction:0,autoDays:0,pending:0,blocked:0};
  for(const x of data?.entries||[]){
   if(k<x.start.slice(0,7)||k>x.end.slice(0,7))continue;
   const ds=months(x)[k];if(!ds)continue;z.days+=ds.length;
   const r=x.finance?.months?.[k];
   if(!r){if(x.mode!=='none')z.pending++;continue}
   if(r.net===undefined&&x.mode!=='none')z.pending++;
   if(r.estimate)z.estimated=true;
   z.net+=r.net??0;z.external+=r.external;z.received+=r.received;
   if(r.deductionMode==='net')z.netDeduction+=r.deduction;
   if(r.deductionMode==='gross')z.grossDeduction+=r.deduction;
   if(r.deductionMode==='auto'){
    if(ds.some(d=>worked.has(d)))z.blocked++;
    else z.autoDays+=ds.length;
   }
  }return z;
 }
 // Only a regular fixed gross salary on an employment contract is eligible for automatic deduction.
 function automatic(z,k,first,driverFixed,list,terms){
  if(!z.autoDays)return 0;
  if(driverFixed||first.mode!=='fixed'||!first.gross||first.contract!=='job'||terms.some(t=>t.day.startsWith(k)&&!t.day.endsWith('-01'))){z.blocked++;return 0}
  const [y,m]=k.split('-').map(Number),n=new Date(Date.UTC(y,m,0)).getUTCDate();
  if(z.autoDays===n&&!list.length)return first.rate;
  // 30 absence days in a 31-day month with logged work need individual verification.
  if(z.autoDays>=30){z.blocked++;return 0}
  return Math.min(first.rate,Math.round(first.rate*z.autoDays/30));
 }
 function basisCandidate(start,w,rows,driver,marks,Payroll,move){
  // Suggest only when all 12 months have a complete regular gross salary, no recorded absences
  // or variable components. User still confirms the payroll history matches actual paid wages.
  if(driver?.on)return;
  const book=Payroll.book(w,rows,driver);let k=start.slice(0,7),sum=0;
  for(let i=0;i<12;i++){
   k=move(k+'-01',-1).slice(0,7);
   const t=Payroll.term(w,k+'-01');if(!t||!t.gross||t.contract!=='job'||t.mode!=='fixed'||!t.rate||w.terms.some(x=>x.day.startsWith(k)&&!x.day.endsWith('-01'))||Object.entries(marks||{}).some(([d,v])=>d.startsWith(k)&&(v===2||v===3)))return;
   const z=book.get(k);if(z.gross40!==t.rate||z.items.length||z.extra||z.tax.zus<=0)return;sum+=z.gross40-z.tax.zus;
  }
  return Math.round(sum/12);
 }
 return {valid,months,statutory,simple,planned,month,automatic,basisCandidate,amount,estimate};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=L4106;
if(typeof window!=='undefined')window.L4106=L4106;
