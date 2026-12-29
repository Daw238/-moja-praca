/* One transient queue over existing Smart sources. Never writes work or payroll records. */
(function(root,factory){const api=factory();if(typeof module==='object')module.exports=api;else root.Automation135=api})(typeof window==='undefined'?globalThis:window,()=>{
'use strict';
const kinds=['review','active','upcoming','tomorrow','payday','leave','l4','report','hours','pay','forecast','backup'];
function group(x){
 if(x.kind==='active'||x.kind==='upcoming'||x.kind==='tomorrow'||x.kind==='payday'||x.kind==='leave'&&x.due&&!x.settle)return 'upcoming';
 if(['hours','pay','forecast'].includes(x.kind))return 'info';
 return 'review';
}
function priority(x){
 if(['engineL4','engineLeave'].includes(x.issue))return 0;
 if(x.kind==='review'&&x.live217)return 4;
 if(x.kind==='active')return 5;
 if(x.kind==='payday'&&x.days===0)return 9;
 if(x.kind==='upcoming')return 10;
 if(x.issue==='audit133')return 14;
 if(x.kind==='review')return 20;
 if(x.kind==='l4'||x.kind==='leave'&&!x.due)return 25;
 if(x.issue==='engineComp')return 26;
 if(x.issue==='finance132'&&['deadline173','incomplete173'].includes(x.reason))return 24;
 if(x.issue==='finance132'||x.issue==='receipt135')return 32;
 if(x.kind==='report')return 35;
 if(x.kind==='payday')return 40;
 if(x.kind==='leave'&&x.due)return 45;
 if(x.kind==='backup')return 50;
 if(x.kind==='tomorrow')return 55;
 return 70;
}
const focus=x=>x.plan?.day||x.focus||x.due||'';
function queue(raw,today,identity){
 const found=new Set(),out=[],direct=new Set(raw.filter(x=>x?.kind==='review'&&x.plan).map(x=>x.plan.day));
 for(const x of raw){if(!x||!kinds.includes(x.kind))continue;
  // Same date: direct plan editor is more precise than generic older-plan reminder.
  if(x.issue==='centre130'&&direct.has(x.focus))continue;
  const id=identity?identity(x,today):JSON.stringify([x.kind,x.issue||'',focus(x),x.plan?.a,x.plan?.b,x.reason,x.stamp,!!x.settle]);if(found.has(id))continue;
  found.add(id);out.push(x)
 }
 return out.map((x,i)=>({x,i})).sort((a,b)=>priority(a.x)-priority(b.x)||focus(a.x).localeCompare(focus(b.x))||a.i-b.i).map(x=>x.x)
}
// Workflow reads the already filtered queue. Keep notification ordering independent.
function workflow(items){
 const actionable=items.filter(x=>group(x)==='review'||x.kind==='active');
 // A live shift and work-data conflicts come first. Review actual missing records
 // before future reminders; leave/L4, finances and backup retain their established order.
 const next=actionable[0]||items.find(x=>group(x)!=='info')||items[0]||null;
 return {next,actionable:!!actionable.length};
}
// Only promote a generic existing shortcut when it matches the current browsing context.
// Precise reviews, financial discrepancies and pending transfers use Lumi's exact route.
function shortcut(x,selected,today){
 if(!x||!selected||!today)return '';
 const month=selected.slice(0,7);
 if(['active','upcoming','tomorrow'].includes(x.kind)&&x.plan?.day?.slice(0,7)===month)return 'plan';
 if(x.kind==='report'&&!x.issue&&month===today.slice(0,7))return 'report';
 if(x.kind==='payday'&&month===today.slice(0,7))return 'history';
 return '';
}
function counts(items){const c={review:0,upcoming:0,info:0};for(const x of items)c[group(x)]++;return c}
function popup(items,mode='all',plannerVisible=false){
 if(mode==='inbox')return [];
 return items.filter(x=>(!plannerVisible||!x.plan||x.kind==='review'&&x.live217)&&(mode!=='important'||priority(x)<=26||x.kind==='payday'&&x.days===0))
}
function receipt(m,today,payday,schedule=null){
 if(!m?.closed||m.incomplete||m.estimated||m.transferStatus!=='unrecorded'||!(m.due>0)||m.paid!==0||!Number.isInteger(payday)||payday<1||payday>31)return null;
 if(schedule)return schedule.rows.length&&schedule.rows.every(p=>p.due<today)?{kind:'report',issue:'receipt135',focus:m.k+'-01'}:null;
 const [y,mo,d]=today.split('-').map(Number),last=new Date(Date.UTC(y,mo,0)).getUTCDate();
 if(d<=Math.min(payday,last))return null;
 return {kind:'report',issue:'receipt135',focus:m.k+'-01'}
}
// Consolidate payroll prompts per period, preserving the legacy receipt / reconciliation routes.
function payroll173(m,today,{receiptReminder=null,absencePrompt=false,deadlineEnabled=true}={}){
 if(!m?.data)return null;
 const a=m.automation173;
 if(a?.status==='incomplete'&&!absencePrompt&&(m.closed||m.reconciliation169?.rows.some(p=>p.due<=today))){
  const fingerprint=JSON.stringify([m.incomplete,m.absence172,m.reconciliation169?.rows.map(p=>[p.due,p.expected,p.paid]),m.due,m.paid]);
  return {kind:'report',issue:'finance132',reason:'incomplete173',focus:m.k+'-01',stamp:stamp173(fingerprint)}
 }
 if(deadlineEnabled&&a?.status==='deadline'){
  const rows=m.reconciliation169.rows.filter(p=>a.overdue.includes(p.due));
  return {kind:'report',issue:'finance132',reason:'deadline173',focus:m.k+'-01',stamp:stamp173(JSON.stringify(rows.map(p=>[p.due,p.expected,p.paid])))}
 }
 return receiptReminder
}
function stamp173(s){let h=2166136261;for(const ch of s)h=Math.imul(h^ch.charCodeAt(0),16777619)>>>0;return String(h)}
function tomorrow(now){const d=new Date(now);d.setDate(d.getDate()+1);d.setHours(9,0,0,0);return +d}
// Banner policy operates only on the already filtered Smart inbox. Existing
// choices, snoozes, and excluded topics always take precedence.
function timing217(items,minute,live=false,rest=false){
 let nextMinute=1440;
 const allow=items.filter(x=>{
  if(x.kind==='active'&&x.live217)return false;
  if((live||rest)&&group(x)==='info')return false;
  let from=0;
  if(x.kind==='upcoming'&&x.plan)from=Math.max(0,x.plan.a-90);
  if(x.kind==='tomorrow')from=18*60;
  if(from<=minute)return true;
  nextMinute=Math.min(nextMinute,from);return false
 });
 return {allow,nextMinute}
}
// Use the bounded display history already kept on the device. Read old event
// identifiers defensively. A payday reminder on the day itself stays separate.
function repeat217(x,today,entry){
 if(x.kind!==entry.kind||!['payday','hours','pay','forecast'].includes(x.kind))return false;
 try{
  const a=JSON.parse(entry.id);
  if(!Array.isArray(a)||a[1]!==x.kind||typeof a[0]!=='string'||a[0]>today)return false;
  if(x.kind==='payday')return x.days>0&&!!x.due&&a[2]===x.due;
  return a[0].slice(0,7)===today.slice(0,7)
 }catch{return false}
}
function quiet217(x,log,now){
 // Don't delay a live shift, a collision, an imminent start or an explicit
 // backup reminder. Other items remain available in Lumi immediately.
 if(x.live217||x.kind==='backup'||priority(x)<=10||x.kind==='payday'&&x.days===0)return false;
 return log.some(r=>r.at<=now&&now-r.at<10*60000)
}
return {group,priority,queue,workflow,shortcut,counts,popup,receipt,payroll173,tomorrow,timing217,quiet217,repeat217}
});
