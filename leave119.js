/* Urlopy Pro foundation — user-configured calendar balances, never statutory payroll. */
'use strict';
(function(root){
 const yearOK=y=>typeof y==='string'&&/^(19|20)\d{2}$/.test(y);
 const dateOK=d=>typeof d==='string'&&/^(19|20)\d{2}-\d{2}-\d{2}$/.test(d)&&Number.isFinite(Date.parse(d))&&new Date(d+'T00:00:00Z').toISOString().slice(0,10)===d;
 const day=n=>new Date(n*86400000).toISOString().slice(0,10),num=d=>Date.parse(d+'T00:00:00Z')/86400000;
 const quotaOK=n=>Number.isInteger(n)&&n>=0&&n<=366;
 const valid=v=>v===undefined||!!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(yearOK)&&Object.keys(v).length<=200&&Object.values(v).every(q=>q&&typeof q==='object'&&!Array.isArray(q)&&Object.keys(q).length===2&&quotaOK(q.base)&&quotaOK(q.carry)));
 function config(look,y){return look.leave119?.[y]||{base:look.quota32??26,carry:0}}
 function balance(look,y,today){
  const q=config(look,y),days=Object.keys(look.marks32||{}).filter(d=>d.startsWith(y+'-')&&look.marks32[d]===2).sort(),used=days.filter(d=>d<=today).length,planned=days.length-used;
  return {year:y,base:q.base,carry:q.carry,total:q.base+q.carry,used,planned,left:q.base+q.carry-days.length,days}
 }
 function history(days){
  const out=[];for(const d of [...new Set(days)].sort()){const last=out.at(-1);if(last&&num(d)===num(last.end)+1){last.end=d;last.count++}else out.push({start:d,end:d,count:1})}return out
 }
 function touches(p,d){return p.day===d||p.b<p.a&&p.b>0&&day(num(p.day)+1)===d}
 function scheduledDates(plans,start,end){
  const ds=new Set();for(const p of plans||[]){if(p.day>=start&&p.day<=end)ds.add(p.day);if(p.b<p.a&&p.b>0){const d=day(num(p.day)+1);if(d>=start&&d<=end)ds.add(d)}}return ds
 }
 function planBlocked(p,marks){return [2,3].includes(marks?.[p.day])||p.b<p.a&&p.b>0&&[2,3].includes(marks?.[day(num(p.day)+1)])}
 function preview({marks={},start,end,kind,mode='all',plans=[],worked=new Set()}){
  if(!dateOK(start)||!dateOK(end)||num(end)<num(start)||num(end)-num(start)>365||![0,1,2,4].includes(kind)||!['all','schedule'].includes(mode))return {error:'range'};
  const schedule=mode==='schedule'&&kind===2?scheduledDates(plans,start,end):null,targets=[],conflicts=[],skipped=[],changed=[],next={...marks};
  for(let n=num(start);n<=num(end);n++){const d=day(n);if(schedule&&!schedule.has(d))continue;
   if(marks[d]===3){conflicts.push(d);continue}
   if(worked.has(d)&&kind!==0){skipped.push(d);continue}
   targets.push(d);if((marks[d]||0)!==kind){changed.push(d);if(kind)next[d]=kind;else delete next[d]}
  }
  return {targets,conflicts,skipped,changed,replace:changed.filter(d=>!!marks[d]),next,scheduled:!!schedule}
 }
 const api={valid,yearOK,quotaOK,config,balance,history,touches,scheduledDates,planBlocked,preview};root.Leave119=api;if(typeof module!=='undefined'&&module.exports)module.exports=api
})(typeof window!=='undefined'?window:globalThis);
