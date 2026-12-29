/* Smart Grafik: conservative, review-only proposals using existing work data. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SmartSchedule131=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const DAY=1440,base=d=>Date.parse(d+'T00:00Z')/60000,dayAt=n=>new Date(n*60000).toISOString().slice(0,10),move=(d,n)=>dayAt(base(d)+n*DAY);
const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d)&&d>='1900-01-01'&&d<='2099-12-31'&&Number.isFinite(base(d))&&dayAt(base(d))===d;
const minute=n=>Number.isInteger(n)&&n>=0&&n<1440,shift=p=>p&&date(p.day)&&minute(p.a)&&minute(p.b)&&p.a!==p.b;
const span=p=>[base(p.day)+p.a,base(p.day)+p.b+(p.b<p.a?DAY:0)];
const weekday=d=>(new Date(base(d)*60000).getUTCDay()+6)%7;
const touched=p=>p.b<p.a&&p.b>0?[p.day,move(p.day,1)]:[p.day];
const length=p=>(p.b-p.a+DAY)%DAY;
const original=p=>({day:p.day,a:p.a,b:p.b,note:p.note,color649:p.color649});
const same=(p,q)=>p.day===q.day&&p.a===q.a&&p.b===q.b&&p.note===q.note&&p.color649===q.color649;
const idOK=x=>typeof x==='string'&&/^[a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}$/.test(x);
const valid=h=>h===undefined||!!h&&idOK(h.id)&&Array.isArray(h.plans)&&h.plans.length>=1&&h.plans.length<=28&&h.plans.every(p=>shift(p)&&typeof p.note==='string'&&p.note.length<=200&&['accent','violet','blue','green'].includes(p.color649))&&new Set(h.plans.map(p=>p.day)).size===h.plans.length;
function patterns(rows,marks,today){
 // Complete shifts require 4 exact matches in the past six same weekdays. A repeated start alone is incomplete and always needs a manually supplied end.
 const start=move(today,-42),by=new Map(),out=new Map();
 for(const r of rows)if(shift(r)&&r.day>=start&&r.day<today&&!r.only50&&span(r)[1]<=base(today)&&!touched(r).some(d=>marks[d])){const a=by.get(r.day)||[];a.push(r);by.set(r.day,a)}
 // Untimed or multiple shifts on a date cannot establish a single-shift pattern.
 const excluded=new Set(rows.filter(r=>r.day>=start&&r.day<today&&(r.only50||!shift(r)||touched(r).some(d=>marks[d])||span(r)[1]>base(today))).map(r=>r.day));
 for(let wd=0;wd<7;wd++){
  const counts=new Map(),starts=new Map();
  for(let i=1;i<=42;i++){const d=move(today,-i);if(weekday(d)!==wd||excluded.has(d))continue;const rs=by.get(d)||[];if(rs.length!==1)continue;const r=rs[0],key=r.a+':'+r.b,old=counts.get(key)||{a:r.a,b:r.b,count:0};old.count++;counts.set(key,old);starts.set(r.a,(starts.get(r.a)||0)+1)}
  const hits=[...counts.values()].sort((a,b)=>b.count-a.count);
  if(hits[0]?.count>=4&&hits[0].count>(hits[1]?.count||0))out.set(wd,{...hits[0],total:6});else{const beginnings=[...starts.entries()].sort((a,b)=>b[1]-a[1]);if(beginnings[0]?.[1]>=4&&beginnings[0][1]>(beginnings[1]?.[1]||0))out.set(wd,{a:beginnings[0][0],b:null,count:beginnings[0][1],total:6,partial:true})}
 }
 return out
}
function previousWeek(w,marks,today){
 const monday=move(today,-weekday(today)-7),end=move(monday,6),by=new Map(),out=new Map();
 for(const p of w.plans||[])if(shift(p)&&p.day>=monday&&p.day<=end){const a=by.get(p.day)||[];a.push(p);by.set(p.day,a)}
 for(const [d,ps] of by)if(ps.length===1&&!touched(ps[0]).some(x=>marks[x])){const p=ps[0];out.set(weekday(d),{a:p.a,b:p.b,sourceDay:d})}
 return out
}
function index(plans,rows){
 const days=new Set(),untimed=new Set(),ranges=[];
 for(const p of [...plans,...rows])if(shift(p)){for(const d of touched(p))days.add(d);if(p.only50){untimed.add(p.day);continue}ranges.push(span(p))}
 ranges.sort((a,b)=>a[0]-b[0]);const merged=[];for(const x of ranges){const last=merged.at(-1);if(last&&x[0]<=last[1])last[1]=Math.max(last[1],x[1]);else merged.push(x)}
 return {days,untimed,ranges:merged}
}
function overlaps(i,p){if(touched(p).some(d=>i.untimed.has(d)))return true;const [a,b]=span(p);let lo=0,hi=i.ranges.length;while(lo<hi){const mid=(lo+hi)>>1;if(i.ranges[mid][1]<=a)lo=mid+1;else hi=mid}return lo<i.ranges.length&&i.ranges[lo][0]<b}
function context(w,rows,marks,pending,today){
 const otherPlans=[],otherRows=[];
 for(const o of w.others||[]){for(const p of o.w?.plans||[])otherPlans.push(p);for(const r of o.rows||[])otherRows.push(r)}
 return {own:index(w.plans||[],rows),other:index(otherPlans,otherRows),marks,pending:new Set(pending.map(p=>p.day)),today}
}
function reason(c,p,already=[]){
 if(!shift(p)||p.day<=c.today||touched(p).some(d=>!date(d)))return 'date';
 const ds=touched(p);if(ds.some(d=>c.marks[d]))return 'absence';
 if(ds.some(d=>c.pending.has(d)))return 'scan';
 if(c.own.days.has(p.day)||overlaps(c.own,p)||already.some(q=>q.day===p.day||span(p)[0]<span(q)[1]&&span(q)[0]<span(p)[1]))return 'own';
 if(overlaps(c.other,p))return 'other';
 return null
}
function startReason(c,p){if(!date(p.day)||p.day<=c.today||!minute(p.a))return 'date';if(c.marks[p.day])return 'absence';if(c.pending.has(p.day))return 'scan';if(c.own.days.has(p.day))return 'own';if(overlaps(c.other,{...p,b:(p.a+1)%1440}))return 'other';return null}
function suggest(w,rows,marks,pending,today,start,n,mode){
 if(!date(today)||!date(start)||start<=today||![7,14,28].includes(n)||!date(move(start,n-1))||!['pattern','week'].includes(mode))return null;
 const map=mode==='week'?previousWeek(w,marks,today):patterns(rows,marks,today),c=context(w,rows,marks,pending,today),accepted=[],out=[];
 for(let i=0;i<n;i++){const d=move(start,i),hit=map.get(weekday(d));if(!hit){out.push({day:d,reason:'unknown'});continue}
  const p={day:d,a:hit.a,b:hit.b,note:'Smart Grafik',color649:'accent'},why=hit.partial?startReason(c,p):reason(c,p,accepted);if(!why&&!hit.partial)accepted.push(p);out.push({...p,...hit,reason:why})}
 return out
}
function commit(w,rows,marks,pending,today,entries,id){
 if(!idOK(id)||w.plans.some(p=>p.smart131===id)||!Array.isArray(entries)||!entries.length||entries.length>28||w.plans.length+entries.length>50000)return null;
 const c=context(w,rows,marks,pending,today),add=[];
 for(const e of entries){const p={day:e.day,a:e.a,b:e.b,note:'Smart Grafik',color649:'accent'};if(reason(c,p,add))return null;add.push(p)}
 return {...w,plans:[...w.plans,...add.map(p=>({...p,smart131:id}))],smart131:{id,plans:add.map(original)}}
}
function undo(w,rows,marks){
 const h=w.smart131;if(!h||!valid(h))return null;
 const ps=w.plans.filter(p=>p.smart131===h.id),actual=index([],rows);
 if(ps.length!==h.plans.length||h.plans.some(q=>ps.filter(p=>same(p,q)&&p.actual651===undefined).length!==1)||ps.some(p=>overlaps(actual,p)||actual.days.has(p.day)||touched(p).some(d=>marks[d])))return null;
 const next={...w,plans:w.plans.filter(p=>p.smart131!==h.id)};delete next.smart131;return next
}
// A batch is an atomic replacement of times/dates. Keep notes, colours and source IDs.
// Never infer that a plan is editable from its visible calendar cell alone.
function edit213(w,rows,marks,pending,sickness,patches){
 if(!Array.isArray(patches)||!patches.length)return {error:'empty'};
 const changed=new Map(),fixed=index([],rows),review=new Set(pending.map(x=>x.day));
 const periods=sickness.map(x=>[x.start,x.end]).sort((a,b)=>a[0]<b[0]?-1:1);
 const sick=d=>{
  let lo=0,hi=periods.length;
  while(lo<hi){const m=(lo+hi)>>1;if(periods[m][1]<d)lo=m+1;else hi=m}
  return lo<periods.length&&periods[lo][0]<=d
 };
 const check=p=>{
  if(!shift(p)||touched(p).some(d=>!date(d)))return {error:'time',day:p.day};
  if(p.actual651!==undefined||overlaps(fixed,p))return {error:'logged',day:p.day};
  for(const d of touched(p)){
   if(marks[d]||sick(d))return {error:'away',day:d};
   if(review.has(d))return {error:'scan',day:d}
  }
 };
 for(const x of patches){
  const i=x.i,old=w.plans[i];
  if(!Number.isInteger(i)||!old||changed.has(i))return {error:'stale'};
  const p={...old,day:x.day,a:x.a,b:x.b};
  const err=check(old)||check(p);
  if(err)return err;
  changed.set(i,p)
 }
 const fixedPlans=index(w.plans.filter((_,i)=>!changed.has(i)),[]);
 const other=index((w.others||[]).flatMap(o=>o.w?.plans||[]),(w.others||[]).flatMap(o=>o.rows||[]));
 const sorted=[...changed.values()].sort((a,b)=>span(a)[0]-span(b)[0]);
 let end=-Infinity;
 for(const p of sorted){
  const [a,b]=span(p);
  if(a<end||overlaps(fixedPlans,p))return {error:'overlap',day:p.day};
  if(overlaps(other,p))return {error:'other',day:p.day};
  end=b
 }
 const diff=[];
 const plans=w.plans.map((p,i)=>{
  const next=changed.get(i);if(!next||same(p,next))return p;
  diff.push({i,before:p,after:next});return next
 });
 return diff.length?{next:{...w,plans},diff}:{error:'same'}
}
return {edit213,patterns,previousWeek,suggest,context,reason,commit,undo,valid,idOK,length,move,weekday};
});
