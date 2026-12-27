/* Finanse Pro — read-only summaries of the existing payroll, integer grosze. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Finance132=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const val=n=>Number.isSafeInteger(n)?n:0;
function previous(k,n=1){const y=Number(k.slice(0,4)),m=Number(k.slice(5)),i=y*12+m-1-n;return i<1900*12?null:String(Math.floor(i/12)).padStart(4,'0')+'-'+String(i%12+1).padStart(2,'0')}
function month(z,today,{missingL4=false,missingLeave=false}={}){
 const l=z.l4||{},v=z.vacation||{},net=val(z.net),tips=val(z.tips),paid=val(z.paid),external=val(l.external),received=val(l.received),due=val(z.due),balance=due-paid,externalBalance=external-received;
 const incomplete=!!(z.payrollIncomplete167||missingL4||missingLeave||l.pending||l.blocked||v.pending||v.blocked),estimated=!!z.estimated,closed=z.k<today.slice(0,7);
 const data=!!(z.minutes||z.pieces?.length||z.items?.length||net||tips||paid||due||z.advance||z.separate||external||received||l.days||v.days||incomplete);
 const waiting168=!!z.settlement168?.rows.some(p=>p.due>=today);
 const transferStatus=!data?'empty':incomplete?'incomplete':(!closed||waiting168)?'open':!paid&&due>0?'unrecorded':balance?'difference':'matched';
 const externalStatus=!external&&!received?'empty':incomplete?'incomplete':!closed?'open':!received&&external>0?'unrecorded':externalBalance?'difference':'matched';
 // A difference is a prompt to compare records, never proof of underpayment.
 const review=closed&&!incomplete&&!estimated&&((!waiting168&&paid>0&&balance!==0)||(received>0&&externalBalance!==0));
 return {k:z.k,net,tips,total:net+tips,minutes:val(z.minutes),deductions:val(z.minus),paid,due,balance,advance:val(z.advance),separate:val(z.separate),external,received,externalBalance,transferStatus,externalStatus,estimated,incomplete,closed,data,review,l4Net:val(l.net),leaveNet:val(v.net),l4Days:val(l.days),leaveDays:val(v.days)}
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
function notice(m){if(!m?.review)return null;let hash=2166136261;for(const x of [m.due,m.paid,m.external,m.received])hash=Math.imul(hash^x,16777619)>>>0;return {kind:'report',issue:'finance132',focus:m.k+'-01',stamp:String(hash)}}
return {month,previous,history,notice,combined159,trend159,trendRows159};
});
