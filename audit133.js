/* Intelligent verification: derived, advisory, no mutation or new account storage. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.DataAudit133=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const priority={payroll:3,absence:0,cross:1,duplicate:2,rate:3,l4:4,leave:5,scan:6,missing:7,compare:8,comp:9,transfer:10};
function financialKey(x){return JSON.stringify([x.kind,x.type||0,x.day,x.month,x.amount,x.note||'',!!x.gross,!!x.negative,!!x.repeat,x.until||'',x.qty??null,x.price??null,x.sales??null,x.due168??null,x.qtyMilli168??null,!!x.saleRule170])}
function checks({k,today,z,daily,missingL4=false,missingLeave=false,comp=[],finance,otherPieces=[],driver=false,delivery=false}){
 const issues=[],seen=new Set(),add=(kind,d,extra={})=>{const key=kind+':'+d+':'+(extra.index??'');if(!seen.has(key)){seen.add(key);issues.push({kind,day:d,...extra})}};
 for(const d of daily.days)for(const kind of d.issues)if(kind in priority&&kind!=='scan')add(kind,d.day,{actual:d.actual,planned:d.planned});
 // Future starts are valid plans; future absence markers may still need confirmation.
 for(const p of daily.scan)if(p.kind!=='start'||p.day<today)add('scan',p.day);
 for(const [index,x] of (z.issues167||[]).entries())add('payroll',x.day,{index,reason:x.reason});
 if(missingL4)add('l4',k+'-01');
 if(missingLeave)add('leave',k+'-01');
 if(!driver&&!delivery)for(const p of z.pieces)if(p.mode==='hour'&&p.n>0&&p.r.rate===0)add('rate',p.r.day,{focus:p.d});
 const groups=new Map();
 z.items.forEach((x,index)=>{const key=financialKey(x);if(!groups.has(key))groups.set(key,{index,x,count:0});groups.get(key).count++});
 for(const {index,x,count} of groups.values())if(count>1)add('duplicate',x.day,{index,count,entryKind:x.kind,amount:x.amount});
 // Compare civil-time pieces, including shifts extending past midnight. Duration-only records have no real clock range.
 const byDay=new Map();
 for(const p of otherPieces)if(p.d.startsWith(k)&&!p.r?.only50){if(!byDay.has(p.d))byDay.set(p.d,[]);byDay.get(p.d).push(p)}
 for(const ps of byDay.values())ps.sort((a,b)=>a.a-b.a);
 for(const p of z.pieces)if(!p.r?.only50&&byDay.get(p.d)?.some(q=>q.a<p.b&&q.b>p.a))add('cross',p.d);
 for(const c of comp)if(c.day.startsWith(k))add('comp',c.day);
 if(finance?.review||finance?.reconciliation169?.review||finance?.automation173?.status==='deadline')add('transfer',k+'-01',{reason:finance?.automation173?.status==='deadline'?'deadline173':finance?.reconciliation169?.review?'reconcile169':undefined});
 issues.sort((a,b)=>priority[a.kind]-priority[b.kind]||a.day.localeCompare(b.day)||(a.index??0)-(b.index??0));
 const counts={};for(const x of issues)counts[x.kind]=(counts[x.kind]||0)+1;
 const data=!!(z.minutes||z.items.length||daily.days.length||daily.scan.length||finance?.data||issues.length);
 return {k,issues,counts,data};
}
function notice(m){const items=m.issues.filter(x=>['duplicate','rate','cross','payroll'].includes(x.kind));if(!items.length)return null;
 let hash=2166136261;for(const x of items)for(const c of JSON.stringify([x.kind,x.day,x.index,x.count,x.entryKind,x.amount]))hash=Math.imul(hash^c.charCodeAt(0),16777619)>>>0;
 return {kind:'review',issue:'audit133',focus:m.k+'-01',stamp:String(hash)}
}
return {checks,notice};
});
