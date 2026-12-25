'use strict';
// Analytics only: the statutory counters are indicative, not a decision on eligibility.
const L4107=(()=>{
 const ms=86400000,day=s=>Date.parse(s+'T00:00Z'),validDay=s=>typeof s==='string'&&/^(19|20)\d\d-\d\d-\d\d$/.test(s)&&Number.isFinite(day(s))&&new Date(day(s)).toISOString().slice(0,10)===s;
 const shift=(d,n)=>new Date(day(d)+n*ms).toISOString().slice(0,10),distance=(a,b)=>(day(b)-day(a))/ms;
 const number=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max;
 const initial=()=>({remind:false,lead:1,annual:{},cycleLimit:182});
 function valid(s){
  if(s===undefined)return true;
  return !!s&&typeof s==='object'&&!Array.isArray(s)&&typeof s.remind==='boolean'&&number(s.lead,3)&&[182,270,91].includes(s.cycleLimit)&&
  !!s.annual&&typeof s.annual==='object'&&!Array.isArray(s.annual)&&Object.keys(s.annual).length<=200&&Object.entries(s.annual).every(([y,v])=>/^(19|20)\d\d$/.test(y)&&v&&[0,14,33].includes(v.limit)&&number(v.before,366)&&number(v.exclude,366))&&
  (s.baseline===undefined||!!s.baseline&&validDay(s.baseline.day)&&number(s.baseline.used,366));
 }
 function sickDays(marks){return Object.keys(marks||{}).filter(d=>marks[d]===3&&validDay(d)).sort()}
 function annual(marks,y,today,settings){
  const ds=sickDays(marks).filter(d=>d.startsWith(y+'-')),past=ds.filter(d=>d<=today).length,cfg=settings?.annual?.[y]||{limit:0,before:0,exclude:0};
  const used=past+cfg.before-Math.min(past,cfg.exclude);
  return {total:ds.length,past,future:ds.length-past,limit:cfg.limit,used,remaining:cfg.limit?Math.max(0,cfg.limit-used):null,excluded:Math.min(past,cfg.exclude),invalidExclusion:cfg.exclude>past};
 }
 function cycle(marks,today,settings){
  const limit=settings?.cycleLimit||182,base=settings?.baseline,baseline=base&&base.day<=today?base:null;
  let start=baseline?.day||'',last=baseline?.day||'',used=baseline?.used||0,manual=!!baseline;
  for(const d of sickDays(marks)){
   if(d>today)break;if(baseline&&d<=baseline.day)continue;
   if(!last||distance(last,d)>61){start=d;used=0;manual=false}
   used++;last=d;
  }
  return {limit,start,last,used,remaining:Math.max(0,limit-used),closed:!!last&&distance(last,today)>60,manual};
 }
 function report(marks,data,y,plans,worked,finance){
  const ds=sickDays(marks).filter(d=>d.startsWith(y+'-')),months=Array.from({length:12},(_,i)=>({month:y+'-'+String(i+1).padStart(2,'0'),days:0,minutes:0,net:0,external:0,received:0,pending:0}));
  for(const d of ds)months[Number(d.slice(5,7))-1].days++;
  let longest=0,streak=0,last='';
  for(const d of ds){streak=last&&distance(last,d)===1?streak+1:1;longest=Math.max(longest,streak);last=d}
  for(const m of months){
   const dates=ds.filter(d=>d.startsWith(m.month));if(!dates.length)continue;
   m.minutes=finance.planned(plans,dates,worked);
   const v=finance.month(data,m.month,worked);m.net=v.net;if(v.estimated)m.estimated=true;if(v.split)m.split=v.split;m.external=v.external;m.received=v.received;
   // Old visual-only days are unknown, not zero-paid.
   m.pending=v.pending+(dates.length>v.days?1:0);
  }
  const total=months.reduce((a,m)=>{for(const k of ['days','minutes','net','external','received','pending'])a[k]+=m[k];return a},{days:0,minutes:0,net:0,external:0,received:0,pending:0});
  if(months.some(m=>m.estimated))total.estimated=true;
  for(const m of months)if(m.split){const sp=total.split??={wage:0,benefit:0,unpaid:0,confirmed:0};for(const k of Object.keys(sp))sp[k]+=m.split[k]}
  return {months,total,longest,balance:total.external-total.received};
 }
 function reminder(marks,today,settings){
  if(!settings?.remind||marks?.[today]!==3)return null;
  let end=today;while(marks?.[shift(end,1)]===3)end=shift(end,1);
  const remaining=distance(today,end);return remaining<=settings.lead?{end,remaining}:null;
 }
 function csv(model,labels){
  const cell=x=>'"'+String(x??'').replace(/"/g,'""')+'"',money=n=>(n/100).toFixed(2).replace('.',',');
  return '\ufeff'+[labels,...model.months.map(m=>[m.month,m.days,m.minutes,money(m.net),money(m.external),money(m.received),money(m.external-m.received),m.pending,...(labels.length>8?[m.estimated?1:0]:[]),...(labels.length>9?[m.split?.wage??'',m.split?.benefit??'',m.split?.unpaid??'',m.days-(m.split?.confirmed||0)]:[])])].map(r=>r.map(cell).join(';')).join('\r\n')+'\r\n';
 }
 return {initial,valid,annual,cycle,report,reminder,csv};
})();
if(typeof module!=='undefined'&&module.exports)module.exports=L4107;
if(typeof window!=='undefined')window.L4107=L4107;
