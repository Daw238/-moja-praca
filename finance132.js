/* Finanse Pro — read-only summaries of the existing payroll, integer grosze. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Finance132=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const val=n=>Number.isSafeInteger(n)?n:0;
function previous(k,n=1){const y=Number(k.slice(0,4)),m=Number(k.slice(5)),i=y*12+m-1-n;return i<1900*12?null:String(Math.floor(i/12)).padStart(4,'0')+'-'+String(i%12+1).padStart(2,'0')}
// Read-only reconciliation. A date match is a suggestion, never a bank confirmation.
function reconcile169(z,today,incomplete=false){
 const schedule=z.settlement168;if(!schedule)return null;
 const closed=z.k<today.slice(0,7),items=z.items||[],dates=new Set(schedule.rows.map(p=>p.due)),unassignedItems=items.filter(x=>x.kind==='paid'&&!dates.has(x.due168));
 const suggestions=unassignedItems.flatMap(x=>{const p=schedule.rows.find(p=>p.due===x.day);return p?[{entry:x,due:p.due}]:[]});
 const rows=schedule.rows.map(p=>{let status;
  if(p.expected===null)status='unknown';
  else if(incomplete||z.estimated||p.source169==='split')status='estimate';
  else if(p.balance===0)status='matched';
  else if(p.due>=today)status=p.due===today?'today':'future';
  else if(unassignedItems.length||schedule.unassigned)status='unassigned';
  else if(p.balance<0)status='over';
  else if(p.paid>0)status='partial';
  else status='unrecorded';
  return {...p,status}
 });
 const review=!!(unassignedItems.length||schedule.unassigned||schedule.orphanTargets169?.length)||(!incomplete&&closed&&!schedule.estimated&&rows.some(p=>['over','partial','unrecorded'].includes(p.status)))||(!incomplete&&closed&&schedule.complete===false&&schedule.unallocated!==null&&rows.every(p=>p.expected!==null));
 return {rows,review,suggestions,unassignedCount:unassignedItems.length,unassigned:schedule.unassigned,unallocated:schedule.unallocated,orphanTargets:schedule.orphanTargets169||[],matched:rows.filter(p=>p.status==='matched').length,total:rows.length};
}
// Only unassigned existing payment records, with a unique matching date and amount.
 // Manual plans or exact closed-period derived amounts qualify; split estimates do not.
 function matches173(z,today,incomplete=false){
  if(incomplete||z.payrollIncomplete167||z.absence172?.review||!z.settlement168)return [];
  const entries=(z.items||[]).filter(x=>x.kind==='paid'&&x.month===z.k),out=[];
  for(const p of z.settlement168.rows){
   if(p.due>today||p.paid!==0||!(p.expected>0)||z.settlement168.rows.filter(q=>q.due===p.due).length!==1)continue;
   if(p.source169!=='manual'&&(p.source169!=='derived'||z.estimated||z.k>=today.slice(0,7)))continue;
   const same=entries.filter(x=>x.day===p.due);
   if(same.length!==1)continue;const x=same[0];
   if(x.due168||x.repeat||x.negative||x.amount!==p.expected)continue;
   out.push({entry:x,due:p.due})
  }
  return out
 }
 // No amounts or transfer records are produced. The caller must confirm the proposed links.
 function applyMatches173(w,z,today,chosen,incomplete=false){
  const available=matches173(z,today,incomplete);
  if(!Array.isArray(chosen)||!chosen.length||chosen.some(x=>!x?.entry)||new Set(chosen.map(x=>x.entry)).size!==chosen.length||chosen.some(x=>!available.some(a=>a.entry===x.entry&&a.due===x.due)||!w.items.includes(x.entry)))return null;
  const links=new Map(chosen.map(x=>[x.entry,x.due]));
  return {...w,items:w.items.map(x=>links.has(x)?{...x,due168:links.get(x)}:x)}
 }
 function automation173(m,today){
  const q=m.reconciliation169;
  const overdue=(q?.rows||[]).filter(p=>p.due<today&&p.expected>0&&p.balance>0&&(p.source169==='manual'||p.source169==='derived'&&!m.estimated)&&!q.unassigned&&!q.unassignedCount);
  let status='empty';
  if(m.data){
   if(m.incomplete)status='incomplete';
   else if(q?.unassignedCount||q?.unassigned||q?.orphanTargets.length)status='allocation';
   else if(overdue.length)status='deadline';
   else if(m.review||q?.review)status='review';
   else if(m.estimated||q?.rows.some(p=>p.expected===null||p.status==='estimate'))status='estimate';
   else if(m.transferStatus==='matched'&&(!m.external||m.externalBalance===0))status='matched';
   else status='open'
  }
  return {status,overdue:overdue.map(p=>p.due),matches:0}
 }
 function month(z,today,{missingL4=false,missingLeave=false}={}){
 const l=z.l4||{},v=z.vacation||{},net=val(z.net),tips=val(z.tips),paid=val(z.paid),external=val(l.external),received=val(l.received),due=val(z.due),balance=due-paid,externalBalance=external-received;
 const incomplete=!!(z.absence172?.review||z.payrollIncomplete167||missingL4||missingLeave||l.pending||l.blocked||v.pending||v.blocked),estimated=!!z.estimated,closed=z.k<today.slice(0,7);
 const data=!!(z.minutes||z.pieces?.length||z.items?.length||net||tips||paid||due||z.advance||z.separate||external||received||l.days||v.days||incomplete);
 const waiting168=!!z.settlement168?.rows.some(p=>p.due>=today);
 const transferStatus=!data?'empty':incomplete?'incomplete':(!closed||waiting168)?'open':!paid&&due>0?'unrecorded':balance?'difference':'matched';
 const externalStatus=!external&&!received?'empty':incomplete?'incomplete':!closed?'open':!received&&external>0?'unrecorded':externalBalance?'difference':'matched';
 // A difference is a prompt to compare records, never proof of underpayment.
 const reconciliation169=reconcile169(z,today,incomplete);
 const review=closed&&!incomplete&&!estimated&&((!waiting168&&paid>0&&balance!==0)||(received>0&&externalBalance!==0));
 const m={k:z.k,net,tips,total:net+tips,minutes:val(z.minutes),deductions:val(z.minus),paid,due,balance,advance:val(z.advance),separate:val(z.separate),external,received,externalBalance,transferStatus,externalStatus,estimated,incomplete,closed,data,review,l4Net:val(l.net),leaveNet:val(v.net),l4Days:val(l.days),leaveDays:val(v.days),...(reconciliation169?{reconciliation169}:{}),...(z.rules170?{rules170:z.rules170}:{}),...(z.absence172?{absence172:z.absence172}:{})};
 m.automation173=automation173(m,today);m.automation173.matches=matches173(z,today,incomplete).length;return m
}
function history(rows){
 const used=rows.filter(m=>m.closed&&m.data),sum=k=>used.reduce((n,m)=>n+m[k],0),count=used.length;
 return {count,net:sum('net'),tips:sum('tips'),paid:sum('paid'),received:sum('received'),average:count?Math.round(sum('net')/count):null,estimated:used.some(m=>m.estimated),incomplete:used.some(m=>m.incomplete)}
}
// Shared insight inputs: aggregate only the chosen workplace scope, never invent a missing month.
function combined159(k,rows,today){
 const sum=q=>rows.reduce((n,r)=>n+val(r[q]),0);
 return {k,closed:k<today.slice(0,7),data:rows.some(r=>r.data),estimated:rows.some(r=>r.estimated),incomplete:rows.some(r=>r.incomplete),net:sum('net'),minutes:sum('minutes'),deductions:sum('deductions')}
}
function trend159(rows){
 const sorted=[...rows].filter(r=>r?.closed&&typeof r.k==='string').sort((a,b)=>b.k.localeCompare(a.k)),[a,b,c]=sorted;
 if(!a||!b||!c||previous(a.k)!==b.k||previous(b.k)!==c.k||![a,b,c].every(r=>r.data))return {status:'insufficient'};
 if([a,b,c].some(r=>r.incomplete))return {status:'incomplete'};
 if(![a,b,c].every(r=>['net','minutes','deductions'].every(k=>Number.isSafeInteger(r[k]))&&r.minutes>=0))return {status:'insufficient'};
 const metric=k=>{const average=Math.round((b[k]+c[k])/2),current=a[k],diff=current-average;return {average,current,diff,pct:average>0?Math.round(diff*1000/average)/10:null}};
 return {status:'ok',month:a.k,baseline:[c.k,b.k],estimated:[a,b,c].some(r=>r.estimated),net:metric('net'),minutes:metric('minutes'),deductions:metric('deductions')}
}
// One description, shared by Stats, Finanse Pro and Lumi. Neither withdrawals nor tips are net pay.
function trendRows159(t,T,monthLabel,money,duration,pctFormat=v=>String(v)){
 const unavailable=t.status==='incomplete'?'Trend pominięty: niepełne rozliczenie w porównywanym okresie.|Trend omitted: incomplete settlement in the comparison period.|Тренд пропущено: неповний розрахунок за період порівняння.':'Potrzebne zapisy z trzech kolejnych zakończonych miesięcy.|Records from three consecutive completed months are needed.|Потрібні записи за три послідовні завершені місяці.';
 if(t.status!=='ok')return [[T('Trend rozliczeń|Settlement trend|Тренд розрахунків'),T(unavailable)]];
 const rows=[[T('Trend rozliczeń|Settlement trend|Тренд розрахунків'),monthLabel(t.month)+' / '+T('średnia z|average of|середнє за')+' '+t.baseline.map(monthLabel).join(' – ')]];
 const metric=(label,v,fmt,est=false)=>[T(label),(est?'≈ ':'')+fmt(v.current)+' / '+fmt(v.average)+' · '+(v.diff>0?'+':v.diff<0?'−':'')+fmt(Math.abs(v.diff))+(v.pct===null?'':' ('+(v.pct>0?'+':'')+pctFormat(v.pct)+'%)')];
 rows.push(metric('Netto bez napiwków|Net excluding tips|Нетто без чайових',t.net,money,t.estimated),metric('Zapisane godziny|Logged hours|Записані години',t.minutes,duration));
 if(t.deductions.current||t.deductions.average)rows.push(metric('Zapisane potrącenia netto|Logged net deductions|Записані відрахування нетто',t.deductions,money));
 if(t.estimated)rows.push([T('Jakość danych|Data quality|Якість даних'),T('Netto szacunkowe — nie jest potwierdzeniem wypłaty.|Estimated net pay — not confirmation of payment.|Орієнтовне нетто — не підтвердження виплати.')]);
 return rows
}
function notice(m){if(!m?.review&&!m?.reconciliation169?.review)return null;let hash=2166136261;for(const x of [m.due,m.paid,m.external,m.received])hash=Math.imul(hash^x,16777619)>>>0;
 const q=m.reconciliation169;if(q?.review){for(const c of JSON.stringify([q.unassigned,q.unallocated,q.rows.map(p=>[p.due,p.expected,p.paid,p.status]),q.orphanTargets]))hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0}
 return {kind:'report',issue:'finance132',focus:m.k+'-01',stamp:String(hash),...(q?.review?{reason:'reconcile169'}:{})}}

// A user-confirmed statement, per workplace. Payments remain the only record of receipts.
function close214(m,z,record,live=false,today){
 const q=m.reconciliation169;
 const allocation=q&&(q.unassignedCount||q.unassigned||q.unallocated!==0||q.orphanTargets.length||q.rows.some(r=>r.balance!==0));
 const weak=m.estimated||!!q?.rows.some(r=>r.source169==='split');
 const totals=[m.net,m.tips,m.minutes,m.advance,m.separate,m.external,m.received,m.paid,m.due,m.deductions,m.l4Net,m.leaveNet,m.l4Days,m.leaveDays,+weak,...['base','extra','premium','commission','correct'].map(k=>val(z[k]))];
 const installments=(q?.rows||[]).map(r=>[r.due,r.expected,r.paid]);
 const status=!m.data?'empty':!m.closed?'current':live?'live':m.incomplete?'incomplete':
   today&&z.items?.some(r=>r.day>today&&(['paid','advance'].includes(r.kind)||r.settled?.includes(m.k)))?'future':
   allocation?'allocation':m.balance||m.externalBalance?'difference':
   !m.net&&!m.paid&&!m.advance&&!m.separate&&!m.external&&!m.received?'zero':'ready';
 const same=status==='ready'&&record&&JSON.stringify([record.totals,record.installments])===JSON.stringify([totals,installments]);
 return {status,weak,totals,installments,label:record?same?'closed':'changed':status}
}

return {close214,matches173,applyMatches173,automation173,reconcile169,month,previous,history,notice,combined159,trend159,trendRows159};
});
