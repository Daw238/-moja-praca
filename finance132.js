/* Finanse Pro — read-only summaries of the existing payroll, integer grosze. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Finance132=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const val=n=>Number.isSafeInteger(n)?n:0;
function previous(k,n=1){const y=Number(k.slice(0,4)),m=Number(k.slice(5)),i=y*12+m-1-n;return i<1900*12?null:String(Math.floor(i/12)).padStart(4,'0')+'-'+String(i%12+1).padStart(2,'0')}
function month(z,today,{missingL4=false,missingLeave=false}={}){
 const l=z.l4||{},v=z.vacation||{},net=val(z.net),tips=val(z.tips),paid=val(z.paid),external=val(l.external),received=val(l.received),due=val(z.due),balance=due-paid,externalBalance=external-received;
 const incomplete=!!(missingL4||missingLeave||l.pending||l.blocked||v.pending||v.blocked),estimated=!!z.estimated,closed=z.k<today.slice(0,7);
 const data=!!(z.minutes||z.pieces?.length||z.items?.length||net||tips||paid||due||z.advance||z.separate||external||received||l.days||v.days||incomplete);
 const transferStatus=!data?'empty':incomplete?'incomplete':!closed?'open':!paid&&due>0?'unrecorded':balance?'difference':'matched';
 const externalStatus=!external&&!received?'empty':incomplete?'incomplete':!closed?'open':!received&&external>0?'unrecorded':externalBalance?'difference':'matched';
 // A difference is a prompt to compare records, never proof of underpayment.
 const review=closed&&!incomplete&&!estimated&&((paid>0&&balance!==0)||(received>0&&externalBalance!==0));
 return {k:z.k,net,tips,total:net+tips,paid,due,balance,advance:val(z.advance),separate:val(z.separate),external,received,externalBalance,transferStatus,externalStatus,estimated,incomplete,closed,data,review,l4Net:val(l.net),leaveNet:val(v.net),l4Days:val(l.days),leaveDays:val(v.days)}
}
function history(rows){
 const used=rows.filter(m=>m.closed&&m.data),sum=k=>used.reduce((n,m)=>n+m[k],0),count=used.length;
 return {count,net:sum('net'),tips:sum('tips'),paid:sum('paid'),received:sum('received'),average:count?Math.round(sum('net')/count):null,estimated:used.some(m=>m.estimated),incomplete:used.some(m=>m.incomplete)}
}
function notice(m){if(!m?.review)return null;let hash=2166136261;for(const x of [m.due,m.paid,m.external,m.received])hash=Math.imul(hash^x,16777619)>>>0;return {kind:'report',issue:'finance132',focus:m.k+'-01',stamp:String(hash)}}
return {month,previous,history,notice};
});
