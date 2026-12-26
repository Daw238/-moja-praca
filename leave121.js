/* Urlopy Pro III. Per-workplace metadata, never infer entitlement or erase carryover. */
'use strict';
(function(root){
 const types=['annual','demand','care','unpaid','occasion','force','child','other'],annual=t=>t==='annual'||t==='demand';
 const dateOK=d=>typeof d==='string'&&/^(19|20)\d{2}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00Z').toISOString().slice(0,10)===d;
 const int=(n,max)=>Number.isInteger(n)&&n>=0&&n<=max,yearOK=y=>/^(19|20)\d{2}$/.test(y),obj=x=>!!x&&typeof x==='object'&&!Array.isArray(x);
 const valid=v=>v===undefined||obj(v)&&obj(v.dates)&&obj(v.years)&&Object.keys(v.dates).length<=50000&&Object.keys(v.years).length<=200&&Object.entries(v.dates).every(([d,e])=>dateOK(d)&&obj(e)&&types.includes(e.type)&&int(e.minutes,1440))&&Object.entries(v.years).every(([y,e])=>yearOK(y)&&obj(e)&&int(e.base,527040)&&int(e.carry,527040));
 const cfg=w=>w?.leave121||{dates:{},years:{}},meta=(w,d)=>cfg(w).dates[d]||{type:'annual',minutes:0};
 function hours(w,d,schedule){const e=meta(w,d),saved=w?.leave120?.entries?.[d],slot=schedule?.get(d);return e.minutes||saved?.minutes||(!slot?.ambiguous&&slot?.minutes)||0}
 function balance(look,w,y,today,schedule){
  const c=cfg(w),q=c.years[y],legacy=look.leave119?.[y]||{base:look.quota32??26,carry:0},hourly=!!q;
  const base=q?.base??legacy.base,carry=q?.carry??legacy.carry;let used=0,planned=0,unknown=0,firstUnknown=null,usedDays=0,plannedDays=0;const byType=Object.fromEntries(types.map(t=>[t,{days:0,minutes:0,unknown:0}])),days=[];
  for(const [d,mark] of Object.entries(look.marks32||{}).sort()){if(mark!==2||!d.startsWith(y+'-'))continue;const t=meta(w,d).type,n=hours(w,d,schedule);days.push(d);const item=byType[t];item.days++;item.minutes+=n;if(!n)item.unknown++;if(!annual(t))continue;if(d<=today)usedDays++;else plannedDays++;if(hourly&&!n){unknown++;firstUnknown||=d}if(d<=today)used+=hourly?n:1;else planned+=hourly?n:1}
  const left=base+carry-used-planned;return {year:y,hourly,base,carry,total:base+carry,used,planned,left,unknown,firstUnknown,days,usedDays,plannedDays,carryLeft:Math.max(0,carry-used),carryAfterPlans:Math.max(0,carry-used-planned),byType}
 }
 function carryProposal(look,w,y,schedule){const prev=String(+y-1);if(!yearOK(prev)||!cfg(w).years[prev]||cfg(w).years[y])return null;const p=balance(look,w,prev,prev+'-12-31',schedule);return p.unknown?null:Math.max(0,p.left)}
 function edit(w,marks,targets,type,minutes){const c=cfg(w),dates={...c.dates},entries={...w.leave120?.entries};let changed=0,cleared=0;for(const d of targets){const old=meta(w,d);if(marks[d]!==2){delete dates[d];continue}if(old.type!==type||old.minutes!==minutes){changed++;if(entries[d]){delete entries[d];cleared++}}if(type==='annual'&&!minutes)delete dates[d];else dates[d]={type,minutes}}return {work:{...w,leave121:{...c,dates},...(w.leave120?{leave120:{...w.leave120,entries}}:{})},changed,cleared}}
 function prune(w,marks){if(!w?.leave121)return w;const dates=Object.fromEntries(Object.entries(w.leave121.dates).filter(([d])=>marks?.[d]===2));return Object.keys(dates).length===Object.keys(w.leave121.dates).length?w:{...w,leave121:{...w.leave121,dates}}}
 function reminders(b,today){if(b.left<0)return 'over';if(b.byType.demand.days>4)return 'demand';if(b.byType.care.days>5)return 'care';if(b.unknown)return 'hours';if(b.hourly&&b.carryLeft>0&&today>=b.year+'-08-01')return 'carry';return ''}
 const api={types,annual,valid,cfg,meta,hours,balance,carryProposal,edit,prune,reminders};root.Leave121=api;if(typeof module!=='undefined'&&module.exports)module.exports=api
})(typeof window!=='undefined'?window:globalThis);
