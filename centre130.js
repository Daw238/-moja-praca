/* Work Centre 2.0: derived read-only view over the existing payroll and calendar. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.WorkCentre130=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const base=d=>Date.parse(d+'T00:00Z')/60000,dayAt=n=>new Date(n*60000).toISOString().slice(0,10),span=p=>[base(p.day)+p.a,base(p.day)+p.b+(p.b<p.a?1440:0)];
function daily(k,plans,pieces,marks,scan,rows,now,projection,partialOK=()=>false){
 const days=new Map(),get=d=>{if(!days.has(d))days.set(d,{day:d,actual:0,planned:0,ot:0,night:0,mark:marks[d]||0,plans:[],scan:[],issues:[]});return days.get(d)};
 // Payroll's planProjection already merges overlapping planned minutes and splits midnight via civil ranges.
 for(const p of projection.rows){const [a,b]=span(p);for(let n=a;n<b;){const d=dayAt(n),end=Math.min(b,base(d)+1440);if(d.startsWith(k))get(d).planned+=end-n;n=end}}
 for(const p of pieces){if(!p.d.startsWith(k))continue;const d=get(p.d);d.actual+=p.n;d.ot+=p.ot||0;d.night+=p.night||0}
 for(const [d,m] of Object.entries(marks))if(d.startsWith(k)&&m)get(d);
 const ids=new Set(rows.map(r=>r.id)),actualDays=new Set(rows.map(r=>r.day));
 for(const p of plans){const [a,b]=span(p);if(!Number.isFinite(a)||!Number.isFinite(b)||b<=a)continue;const d=p.day,next=dayAt(b-1),absent=!!marks[d]||!!marks[next],linked=p.actual651!==undefined&&ids.has(p.actual651);let entry={p,a,b,linked,absent,finished:b<=now};
  if(d.startsWith(k)){get(d).plans.push(entry);}
  if(next!==d&&next.startsWith(k))get(next);
 }
 for(const p of scan)if(p.day.startsWith(k))get(p.day).scan.push(p);
 const out=[...days.values()].sort((a,b)=>a.day.localeCompare(b.day));
 for(const d of out){
  const hasAbsence=d.mark===2||d.mark===3;d.delta=d.actual-d.planned;
  if(d.actual&&hasAbsence&&!partialOK(d.day))d.issues.push('absence');
  if(d.scan.some(x=>x.kind!=='start'||base(x.day)+x.a<=now))d.issues.push('scan');
  // Never infer that a missing/mismatched shift was actually worked. A different same-day shift is ambiguous.
  const due=d.plans.filter(x=>x.finished&&!x.absent&&!x.linked);
  if(due.length&&!d.actual&&!actualDays.has(d.day)&&!d.scan.length&&!due.some(x=>actualDays.has(dayAt(x.b-1))&&x.p.day!==dayAt(x.b-1)))d.issues.push('missing');
  else if(due.length&&d.actual&&!d.scan.length&&!d.plans.some(x=>x.linked)&&!hasAbsence&&d.delta!==0&&d.plans.every(x=>x.finished||x.absent))d.issues.push('compare');
 }
 return {days:out,missing:out.filter(d=>d.issues.includes('missing')),compare:out.filter(d=>d.issues.includes('compare')),scan:scan.filter(p=>p.day.startsWith(k)),issues:out.filter(d=>d.issues.length),planned:out.reduce((s,d)=>s+d.planned,0),actual:out.reduce((s,d)=>s+d.actual,0)};
}
function next(plans,rows,marks,pending,now,blocked=new Set()){
 const ids=new Set(rows.map(r=>r.id)),c=[];
 for(const p of plans){const [a,b]=span(p);if(b<=now||marks[p.day]||marks[dayAt(b-1)]||p.actual651!==undefined&&ids.has(p.actual651)||blocked.has(p))continue;c.push({day:p.day,a:p.a,b:p.b,start:a,end:b,source:'plan'})}
 for(const p of pending)if(p.kind==='start'&&base(p.day)+p.a>=now)c.push({day:p.day,a:p.a,b:null,start:base(p.day)+p.a,end:null,source:'scan'});
 return c.sort((a,b)=>a.start-b.start)[0]||null
}
return {daily,next,base,span};
});
