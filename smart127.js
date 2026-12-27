/* Local, reversible handling of individual Lumi suggestions. No payroll mutation. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.SmartNotice127=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const date=d=>typeof d==='string'&&/^\d{4}-\d{2}-\d{2}$/.test(d);
function engineIssues(parts,marks={},partialOK=()=>false,comp=[]){
 const by=new Map();for(const p of parts||[]){if(!date(p.d)||!(p.n>0))continue;const a=by.get(p.d)||[];a.push(p);by.set(p.d,a)}
 const out=[];
 for(const [d,ps] of by){const m=marks[d];if([2,3].includes(m)&&!(m===2&&partialOK(d,ps))){const fingerprint=ps.map(p=>[p.a,p.b,p.n].join(':')).sort().join(',');let hash=2166136261;for(const c of fingerprint)hash=Math.imul(hash^c.charCodeAt(0),16777619);out.push({kind:'report',issue:m===3?'engineL4':'engineLeave',focus:d,stamp:(hash>>>0).toString(36)})}}
 for(const c of comp||[]){if(c.validLink||!date(c.day)||!['sunday','holiday','w5'].includes(c.kind))continue;out.push({kind:'report',issue:'engineComp',focus:c.day,reason:c.kind,due:c.until,stamp:(c.linked||'')+'|'+(c.until||'')})}
 return out.sort((a,b)=>a.focus.localeCompare(b.focus)||a.issue.localeCompare(b.issue));
}
function identity(x,today){return JSON.stringify([x.kind,x.issue||'',x.focus||x.plan?.day||x.due||(['goal','hours','pay','forecast','report','l4','leave'].includes(x.kind)?today.slice(0,7):today),x.plan?.a??'',x.plan?.b??'',x.reason||'',x.stamp||'',x.settle===true]);}
function clean(rows,now){return Array.isArray(rows)?rows.filter(r=>r&&typeof r.id==='string'&&r.id.length<=360&&typeof r.kind==='string'&&r.kind.length<=40&&typeof r.issue==='string'&&r.issue.length<=40&&typeof r.focus==='string'&&r.focus.length<=10&&typeof r.reason==='string'&&r.reason.length<=20&&['ignore','snooze'].includes(r.status)&&Number.isFinite(r.at)&&r.at>0&&Number.isFinite(r.until)&&r.until>=0&&(r.status==='ignore'||r.until>now)).slice(0,200):[]}
const hidden=(rows,x,today,now)=>rows.some(r=>r.id===identity(x,today)&&(r.status==='ignore'||r.until>now));
function remember(rows,x,today,status,now,until){const id=identity(x,today);return clean([{id,kind:x.kind,issue:x.issue||'',focus:x.focus||x.plan?.day||x.due||'',reason:x.reason||'',status,at:now,until:status==='snooze'?(Number.isFinite(until)&&until>now&&until<=now+3*86400000?until:now+3600000):0},...rows.filter(r=>r.id!==id)],now)}
return {engineIssues,identity,clean,hidden,remember}
});
