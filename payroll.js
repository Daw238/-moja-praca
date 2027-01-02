'use strict';
const Payroll=(()=>{
const round=Math.round,mo=d=>d.slice(0,7),monthOK=k=>validDate(k+'-01'),same=(d,k)=>mo(d)===k;
const defaults={mode:'hour',rate:0,gross:false,contract:'job',student:false,young:false,ppk:false,sick:false,pit:300,otBasis234:"start",ot:0,mult:150,night:0,start:1320,end:360,norm:160,pct:0};
const blank=name=>({name,terms:[],items:[],plans:[],hidden:[],others:[]});
const dayBases167=['calendar','start','shift'],units167=['job','item','order','km','task','project','stage','manual','time'];
const scope167=w=>w.scope167??w.name;
const term=(w,d)=>{if(d.endsWith('-31'))d=monthLast167(d.slice(0,7));const t=w.terms.filter(t=>t.day<=d).sort((a,b)=>b.day.localeCompare(a.day))[0];return t?.end167&&d>t.end167?{...t,mode:'piece',rate:0,pct:0,ot:0,night:0,payKind167:'time',expired167:true}:t};
const monthLast167=k=>k+'-'+pad(new Date(+k.slice(0,4),+k.slice(5),0).getDate());
// A small-contract flat tax only applies to a single confirmed contract in the calculator.
// It must never become an automatic rule for all future pay at a workplace.
const validTax282=t=>t.flat282===undefined&&['healthOnly282','highPit282'].every(k=>t[k]===undefined||typeof t[k]==='boolean')
 &&(!t.healthOnly282||t.contract==='civil'&&!t.student&&!t.ppk&&!t.sick)
 &&(!t.highPit282||t.contract==='civil'||t.contract==='task');
const validTerm167=t=>validTax282(t)&&(t.kup236===undefined||t.contract==='job'&&[250,300].includes(t.kup236))&&(t.otBasis234===undefined||dayBases167.includes(t.otBasis234))&&(t.modern167===undefined||typeof t.modern167==='boolean')&&(t.dayBasis167===undefined||dayBases167.includes(t.dayBasis167))&&(t.payKind167===undefined||units167.includes(t.payKind167))&&(!t.end167||validDate(t.end167)&&t.end167>=t.day);
const formula167=x=>x.qtyMilli168!==undefined?validQty168(x):x.kind==='piece'?integer(x.qty,99999)&&x.qty>0&&integer(x.price,999999999)&&x.price>0&&x.amount===x.qty*x.price:x.kind==='sales'?integer(x.sales,999999999)&&x.sales>0&&integer(x.price,10000)&&x.price>0&&x.amount===round(x.sales*x.price/10000):true;
const validItem167=x=>(x.formula167===undefined||typeof x.formula167==='boolean')&&(!x.formula167||formula167(x))&&(x.unit167===undefined||units167.includes(x.unit167))&&(x.receipt167===undefined||['transfer','cash','other'].includes(x.receipt167));
// Explicit user-configured calendar allocation, not statutory payroll deductions.
const salaryAdvanced168=t=>!!t&&['fixed','sales'].includes(t.mode)&&(t.salaryCycle168==='week'||t.salaryCycle168==='fortnight'||t.partial168==='calendar');
const validSalary168=t=>(t.salaryFrom168===undefined||validDate(t.salaryFrom168)&&t.salaryFrom168>=t.day&&t.salaryFrom168.startsWith(mo(t.day))&&(!t.end167||t.salaryFrom168<=t.end167)&&salaryAdvanced168(t))&&(t.salaryCycle168===undefined||['month','week','fortnight'].includes(t.salaryCycle168))&&(t.partial168===undefined||['manual','calendar'].includes(t.partial168))&&(!(t.salaryCycle168||t.partial168)||['fixed','sales'].includes(t.mode));
const qtyAmount168=(q,price)=>Number((BigInt(q)*BigInt(price)+500n)/1000n);
const validQty168=x=>x.qtyMilli168===undefined||x.kind==='piece'&&integer(x.qtyMilli168,99999999)&&x.qtyMilli168>0&&x.qty===x.qtyMilli168/1000&&integer(x.price,999999999)&&x.price>0&&x.amount===qtyAmount168(x.qtyMilli168,x.price);
// Optional per-workplace monthly rules; amounts in cents, percentages in basis points.
const validRule170=c=>!!c&&monthOK(c.from)&&typeof c.enabled==='boolean'&&(!c.enabled||typeof c.gross==='boolean'&&['none','progressive','threshold'].includes(c.commission)&&Array.isArray(c.tiers)&&c.tiers.length<=6&&(c.commission==='none'?c.tiers.length===0:c.tiers.length>0&&c.tiers[0]?.threshold===0&&c.tiers.every((p,i)=>p&&integer(p.threshold,999999999)&&integer(p.rate,10000)&&(!i||p.threshold>c.tiers[i-1].threshold)))&&Array.isArray(c.bonuses)&&c.bonuses.length<=4&&c.bonuses.every(b=>b&&['sales','minutes','days'].includes(b.metric)&&integer(b.threshold,b.metric==='sales'?999999999:b.metric==='minutes'?44640:31)&&b.threshold>0&&['cash','percent'].includes(b.kind)&&integer(b.value,b.kind==='cash'?999999999:10000)&&b.value>0)&&(c.commission!=='none'||c.bonuses.length>0));
const validRules170=a=>a===undefined||Array.isArray(a)&&a.length<=2400&&a.every(validRule170)&&new Set(a.map(x=>x.from)).size===a.length;
const config170=(w,k)=>(w.payRules170||[]).filter(x=>x.from<=k).sort((a,b)=>b.from.localeCompare(a.from))[0];
const validSale170=x=>x.saleRule170===undefined||x.saleRule170===true&&x.kind==='sales'&&integer(x.sales,999999999)&&x.sales>0&&x.amount===0&&!x.gross&&!x.negative&&!x.repeat&&!x.until&&!x.settled?.length&&x.price===undefined&&x.formula167!==true;
const pct170=(value,rate)=>Number((BigInt(value)*BigInt(rate)+5000n)/10000n);
function commission170(sales,c){
 if(c.commission==='none')return 0;
 const tiers=c.tiers;if(c.commission==='threshold')return pct170(sales,tiers.filter(p=>p.threshold<=sales).at(-1)?.rate||0);
 let total=0n;for(let i=0;i<tiers.length;i++){const p=tiers[i],n=Math.max(0,Math.min(sales,tiers[i+1]?.threshold??sales)-p.threshold);total+=BigInt(n)*BigInt(p.rate)}
 return Number((total+5000n)/10000n)
}
function rules170(z,c,base,issue){
 const recorded=z.items.filter(x=>x.saleRule170===true);const sales=recorded.reduce((n,x)=>n+x.sales,0);
 if(!c?.enabled){if(recorded.length)issue('rulesMissing170',z.k+'-01',true);return recorded.length?{sales,commission:0,bonuses:[],gross:false,missing:true}:null}
 if(recorded.length&&c.commission==='none'&&!c.bonuses.some(b=>b.metric==='sales'))issue('rulesMissing170',z.k+'-01',true);
 const commission=commission170(sales,c),bonuses=c.bonuses.map(b=>{
 const actual=b.metric==='sales'?sales:b.metric==='minutes'?z.minutes:z.days.size,met=actual>=b.threshold;
 let value=0,blocked=false;
 if(met){if(b.kind==='cash')value=b.value;
 else if(b.metric==='sales')value=pct170(sales,b.value);
 else if(base[c.gross?0:1]!==0||base[c.gross?1:0]<0||z.l4?.days||z.vacation?.days||z.markedAbsence172||z.payrollIncomplete167){blocked=true;issue('rulesBasis170',z.k+'-01',true)}
 else value=pct170(base[c.gross?1:0],b.value)}
 return {...b,actual,met,value,blocked}
 });
 return {sales,commission,bonuses,gross:c.gross}
}
const validParts169=a=>a===undefined||Array.isArray(a)&&a.length>=2&&a.length<=6&&a.every(x=>x&&integer(x.day,31)&&x.day>0&&[0,1].includes(x.next)&&integer(x.share,99)&&x.share>0)&&a.reduce((n,x)=>n+x.share,0)===100&&new Set(a.map(x=>x.next+':'+Math.min(x.day,28))).size===a.length;
const validTargets169=a=>a===undefined||!!a&&typeof a==='object'&&!Array.isArray(a)&&Object.keys(a).length<=2400&&Object.entries(a).every(([k,v])=>monthOK(k)&&v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).length<=24&&Object.entries(v).every(([d,n])=>validDate(d)&&integer(n,999999999)));
const validPlan168=c=>c===undefined||Array.isArray(c)&&c.length<=2400&&new Set(c.map(x=>x?.from)).size===c.length&&c.every(x=>x&&monthOK(x.from)&&validParts169(x.parts169)&&(x.parts169===undefined||x.mode==='split')&&['legacy','split','weekly','fortnight'].includes(x.mode)&&(x.mode==='legacy'||x.mode==='split'&&integer(x.first,31)&&x.first>0&&integer(x.second,31)&&x.second>0&&integer(x.share,99)&&x.share>0&&typeof x.next==='boolean'&&(x.next||x.first<x.second&&x.first<28)||['weekly','fortnight'].includes(x.mode)&&validDate(x.anchor)&&integer(x.delay,14)));
const config168=(w,k)=>(w.payPlans168||[]).filter(x=>x.from<=k).sort((a,b)=>b.from.localeCompare(a.from))[0];
const addMonth168=(k,n)=>{const d=new Date(Date.UTC(+k.slice(0,4),+k.slice(5)-1+n,1));return d.toISOString().slice(0,7)};
const atDay168=(k,d)=>k+'-'+pad(Math.min(d,+monthLast167(k).slice(8)));
const delta168=(a,b)=>(offset(b)-offset(a))/1440;
function salaryDays168(t,k){
 const days={},last=monthLast167(k),len=+last.slice(8),period=t.salaryCycle168==='week'?7:t.salaryCycle168==='fortnight'?14:len;
 for(let d=k+'-01';d<=last;d=move(d,1)){if(d<(t.salaryFrom168||t.day)||t.end167&&d>t.end167)continue;
 const n=period===len?+d.slice(8)-1:delta168(t.salaryFrom168||t.day,d);
 days[d]=round(t.rate*(n+1)/period)-round(t.rate*n/period)}
 return days
}
function periods168(k,c){
 if(!c||c.mode==='legacy')return [];
 if(c.mode==='split'&&c.parts169)return c.parts169.map(x=>({from:k+'-01',to:monthLast167(k),due:atDay168(addMonth168(k,x.next),x.day),share:x.share})).sort((a,b)=>a.due.localeCompare(b.due));
 if(c.mode==='split')return [{from:k+'-01',to:monthLast167(k),due:atDay168(k,c.first),share:c.share},{from:k+'-01',to:monthLast167(k),due:atDay168(c.next?addMonth168(k,1):k,c.second),share:100-c.share}];
 const n=c.mode==='weekly'?7:14,last=monthLast167(k),out=[];
 for(let d=k+'-01';d<=last;){const index=((delta168(c.anchor,d)%n)+n)%n,end=move(d,n-1-index),to=end<last?end:last;out.push({from:d,to,due:move(end,c.delay)});d=move(to,1)}return out
}
// Monthly ledger is authoritative. Only exact, date-attributable net may be assigned to weeks.
function settlement168(z,c,targets={}){
 const periods=periods168(z.k,c);if(!periods.length)return null;
 const split=c.mode==='split',daily={...z.salaryDays168};let attributable=!z.rules170?.commission&&!z.rules170?.bonuses.some(b=>b.value)&&!z.estimated&&!z.payrollIncomplete167&&!z.fixed&&!z.deliveryPay&&!z.l4?.days&&!z.vacation?.days;
 for(const p of z.pieces||[]){if(p.gross)attributable=false;daily[p.d]=(daily[p.d]||0)+p.value}
 for(const x of z.items||[]){if(x.kind==='paid'||x.saleRule170)continue;if(x.gross||x.repeat||!x.day.startsWith(z.k)){attributable=false;continue}
 const amount=['minus','advance'].includes(x.kind)?-x.amount:x.kind==='correct'&&x.negative?-x.amount:['bonus','piece','sales'].includes(x.kind)&&x.settled.includes(z.k)?0:x.amount;
 daily[x.day]=(daily[x.day]||0)+amount}
 attributable&&=Object.values(daily).reduce((a,b)=>a+b,0)===z.due&&Object.values(daily).every(n=>n>=0);
 const total=z.due>=0&&!z.payrollIncomplete167&&!z.l4?.pending&&!z.l4?.blocked&&!z.vacation?.pending&&!z.vacation?.blocked?z.due:null;
 let allocated=0,assigned=0,shareTotal=0,autoAllocated=0;
 const rows=periods.map(p=>{let base=null;if(total!==null){if(split){shareTotal+=p.share;const next=round(total*shareTotal/100);base=next-autoAllocated;autoAllocated=next}else if(attributable)base=Object.entries(daily).filter(([d])=>d>=p.from&&d<=p.to).reduce((n,[,v])=>n+v,0)}
 const manual=Object.hasOwn(targets,p.due),expected=manual?targets[p.due]:base;if(expected!==null)allocated+=expected;
 const paid=(z.items||[]).filter(x=>x.kind==='paid'&&x.due168===p.due).reduce((n,x)=>n+x.amount,0);assigned+=paid;return {...p,expected,paid,balance:expected===null?null:expected-paid,source169:manual?'manual':base===null?'unknown':split?'split':'derived'}});
 return {mode:c.mode,rows,estimated:split||!!z.estimated,unassigned:z.paid-assigned,unallocated:total===null?null:total-allocated,complete:total!==null&&rows.every(p=>p.expected!==null)&&allocated===total,orphanTargets169:Object.entries(targets).filter(([d])=>!periods.some(p=>p.due===d)).map(([due,amount])=>({due,amount}))}
}
function nextPay168(w,today,legacyDay,lead=3,skip=null){
 if(!w.payPlans168?.length)return smartPayday661(today,legacyDay,lead);
 const k=mo(today),candidates=[];
 for(let n=-2;n<=1;n++){const m=addMonth168(k,n),c=config168(w,m);
 if(!c||c.mode==='legacy'){if(integer(legacyDay,31)&&legacyDay>0)candidates.push({due:atDay168(addMonth168(m,1),legacyDay),focus:m+'-01'});continue}
 for(const p of periods168(m,c))candidates.push({due:p.due,focus:m+'-01',advanced:true})}
 const next=candidates.filter(x=>x.due>=today&&delta168(today,x.due)<=lead).sort((a,b)=>a.due.localeCompare(b.due)||a.focus.localeCompare(b.focus)).find(x=>!(x.advanced&&skip?.(x)));if(!next)return null;
 const days=delta168(today,next.due);return days<=lead?{kind:'payday',due:next.due,days,...(next.advanced?{focus:next.focus,issue:'payPlan168'}:{})}:null
}
const taxKey167=t=>JSON.stringify([t.contract,t.student,t.young,t.ppk,t.sick,t.pit,!!t.healthOnly282,!!t.highPit282,t.contract==='job'?(t.kup236??250):0]);
const color649=c=>['accent','violet','blue','green'].includes(c);
const validTemplate649=t=>!!t&&typeof t.name==='string'&&t.name.trim().length>0&&t.name.length<=40&&integer(t.a,1439)&&integer(t.b,1439)&&t.a!==t.b&&color649(t.color);
const cardMetrics655=['minutes','count','tips','hourly','daily','dailyTips','premium','total','base','ot','paid','forecast','goal','l4days','l4net','leaveDays','leaveNet','balance','due','workNet','commission','payday'];
const cardAmounts166=['auto','net','gross','both','forecast','total','paid','balance','time'];
function validCard655(c){
 return c===undefined||!!(c&&['minimal','standard','extended'].includes(c.style)&&typeof c.auto==='boolean'&&typeof c.pay==='boolean'&&(c.amount166===undefined||cardAmounts166.includes(c.amount166))&&(c.switch166===undefined||typeof c.switch166==='boolean')&&(c.l4===undefined||typeof c.l4==='boolean')&&Array.isArray(c.metrics)&&c.metrics.length<=12&&new Set(c.metrics).size===c.metrics.length&&c.metrics.every(k=>cardMetrics655.includes(k))&&(c.pay||c.auto||c.metrics.length>0))
}
function cardConfig655(w,u){
 if(w.card655)return {...w.card655,metrics:[...w.card655.metrics]};
 const legacy=['minutes','count','tips'].filter(k=>u.on.includes(k)),pay=u.on.includes('pay');
 const auto=pay&&legacy.length===3;
 return {style:legacy.length<=1?'minimal':'standard',auto,pay,metrics:legacy}
}
function cardSelection655(c,fixed,tipped,hasPremium=false,hasPaid=false){
 if(!c.auto)return [...c.metrics];
 const keys=fixed?['base','count',hasPremium?'premium':hasPaid?'paid':'minutes']:tipped?['minutes','count','dailyTips']:['minutes','count','hourly'];
 return keys.slice(0,c.style==='minimal'?2:3)
}
// Display-only adaptation; never create or change payroll entries.
function adaptiveCard166(c,x){
 const mode=c.amount166&&c.amount166!=='auto'?c.amount166:!x.financial?'time':x.gross!=null?'gross':'net';
 if(!c.auto)return {mode,keys:[...c.metrics]};
 const first=x.financial?(x.closed&&x.paid?['paid','balance','minutes']:x.fixed?['base','count',x.commission?'commission':x.premium?'premium':x.paid?'paid':'minutes']:['minutes','count',x.commission?'commission':x.tipped?'dailyTips':x.goal?'goal':x.ot?'ot':x.forecast&&!x.closed?'forecast':'hourly']):['minutes','count'];
 const more=[...(x.goal?['goal']:[]),...(x.commission?['commission']:[]),...(x.premium?['premium']:[]),...(x.ot?['ot']:[]),...(x.forecast?['forecast']:[]),...(x.paid?['paid','balance']:[]),...(x.payday?['payday']:[]),...(x.financial?['hourly','daily','base','due']:[])];
 return {mode,keys:[...new Set([...first.slice(0,c.style==='minimal'?2:3),...more])].slice(0,12)}
}
const planMetrics658=['remaining','hours','confirmed','pending'];
const validPlanCard658=c=>c===undefined||Array.isArray(c)&&c.length<=2&&new Set(c).size===c.length&&c.every(k=>planMetrics658.includes(k));
function plannerDashboard658(w,rows,marks,k,today,minute,month=planMonth(w,k)){
 const now=offset(today)+minute,current=k===today.slice(0,7);
 const candidates=current?[...new Set([...month.plans,...w.plans.filter(p=>p.day>=today)])]:month.plans;
 if(!candidates.length)return {suggestion:undefined,nextMinute:1440,remaining:0,hours:0,confirmed:0,pending:0,count:0};
 const {blocked,confirmed}=planProjection(candidates,rows);
 const allowed=p=>!blocked.has(p)&&!confirmed.has(p)&&!marks?.[p.day]&&!(p.b<p.a&&p.b>0&&marks?.[move(p.day,1)]);
 const remaining=month.plans.filter(p=>allowed(p)&&range(p)[1]>now).length;
 const recent=current?smartShift654(w,rows,marks,today,minute):{nextMinute:1440};
 let suggestion=recent.suggestion;
 if(!suggestion&&k>=today.slice(0,7)){
  let next,best=Infinity;
  for(const p of candidates){if(!allowed(p))continue;const a=range(p)[0];if(a>=now&&a<best){best=a;next=p}}
  if(next)suggestion={kind:'next',plan:next,index:w.plans.indexOf(next)}
 }
 return {suggestion,nextMinute:recent.nextMinute,remaining,hours:month.minutes,confirmed:month.plans.filter(p=>confirmed.has(p)).length,pending:month.plans.filter(p=>!confirmed.has(p)).length,count:month.plans.length}
}
function validHistory259(h){
 const sim=a=>Array.isArray(a)&&a.length===4&&a.every((n,i)=>integer(n,[31,1440,9999999,99999999][i])&&(i>=2||n>0));
 return h===undefined||Array.isArray(h)&&h.length<=30&&h.every(o=>o&&integer(o.at,8640000000000000)&&integer(o.tab,2)&&typeof o.month==='string'&&monthOK(o.month)&&
 (o.tab===0?sim(o.data):o.tab===1?Array.isArray(o.data)&&o.data.length===2&&o.data.every(sim):
 Array.isArray(o.data)&&o.data.length===3&&integer(o.data[0],10000)&&integer(o.data[1],9999999)&&integer(o.data[2],1440)&&o.data[2]>0&&Number.isSafeInteger(o.result)))
}
function valid(w,child=false){
 if(!w||!validHistory259(w.history259))return false;
 const num=n=>integer(n,999999999),str=s=>typeof s==='string'&&s.length<=200;
 return w&&(w.fields268===undefined||Array.isArray(w.fields268)&&w.fields268.length<=7&&new Set(w.fields268).size===w.fields268.length&&w.fields268.every(k=>['jobs','km','stop','bonus','trips','orders','tip'].includes(k)))&&(w.smart131===undefined||typeof SmartSchedule131!=='undefined'&&SmartSchedule131.valid(w.smart131))&&(w.scan126===undefined||typeof SmartScan126!=='undefined'&&SmartScan126.valid(w.scan126))&&(w.engine124===undefined||typeof WorkEngine124!=='undefined'&&WorkEngine124.valid(w.engine124))&&(w.engine123===undefined||typeof WorkEngine123!=='undefined'&&WorkEngine123.valid(w.engine123))&&(w.leaveInterrupted123===undefined||typeof WorkEngine123!=='undefined'&&WorkEngine123.validHistory(w.leaveInterrupted123))&&validPlanCard658(w.planCard658)&&validCard655(w.card655)&&(w.leave122===undefined||typeof Leave122!=='undefined'&&Leave122.valid(w.leave122))&&(w.leave121===undefined||typeof Leave121!=='undefined'&&Leave121.valid(w.leave121))&&(w.leave120===undefined||typeof Leave120!=='undefined'&&Leave120.valid(w.leave120))&&(!w.delivery50||Delivery50.valid(w.delivery50))&&str(w.name)&&validRules170(w.payRules170)&&validPlan168(w.payPlans168)&&validTargets169(w.payTargets169)&&(w.scope167===undefined||str(w.scope167)&&!!w.scope167)&&['terms','items','plans','hidden','others'].every(k=>Array.isArray(w[k])&&w[k].length<=50000)
 &&w.hidden.every(str)&&new Set(w.terms.map(x=>x.day)).size===w.terms.length&&w.terms.every(t=>validTerm167(t)&&validSalary168(t)&&validDate(t.day)&&['hour','fixed','day','piece','sales'].includes(t.mode)&&['job','civil','task'].includes(t.contract)&&num(t.rate)&&(t.mode!=='hour'||t.rate<=9999999)&&['student','young','ppk','sick','gross'].every(k=>typeof t[k]==='boolean')&&integer(t.ot,1440)&&integer(t.mult,1000)&&t.mult>=100&&num(t.night)&&integer(t.start,1439)&&integer(t.end,1439)&&integer(t.norm,744)&&t.norm>0&&integer(t.pct,10000)&&[0,100,150,300].includes(t.pit))
 &&w.items.every(x=>validSale170(x)&&validItem167(x)&&validQty168(x)&&(x.due168===undefined||x.kind==='paid'&&validDate(x.due168))&&['bonus','minus','advance','paid','piece','sales','correct'].includes(x.kind)&&num(x.amount)&&validDate(x.day)&&monthOK(x.month)&&(!x.until||monthOK(x.until))&&str(x.note)&&integer(x.type,20)&&['gross','negative','repeat'].every(k=>typeof x[k]==='boolean')&&Array.isArray(x.settled)&&x.settled.every(monthOK))
 &&(w.templates649===undefined||Array.isArray(w.templates649)&&w.templates649.length<=24&&w.templates649.every(validTemplate649))
 &&w.plans.every(x=>validDate(x.day)&&integer(x.a,1439)&&integer(x.b,1439)&&x.a!==x.b&&str(x.note)&&(x.color649===undefined||color649(x.color649))&&(x.actual651===undefined||integer(x.actual651,Number.MAX_SAFE_INTEGER))&&(x.smart131===undefined||typeof SmartSchedule131!=='undefined'&&SmartSchedule131.idOK(x.smart131)))
 &&new Set(w.plans.filter(p=>p.actual651!==undefined).map(p=>p.actual651)).size===w.plans.filter(p=>p.actual651!==undefined).length
 &&(!child||!w.others.length)&&w.others.every(o=>valid(o.w,true)&&num(o.rate)&&Array.isArray(o.rows)&&o.rows.every(r=>validDate(r.day)&&integer(r.a,1439)&&integer(r.b,1439)&&r.a!==r.b&&num(r.rate)&&num(r.tip)&&integer(r.id,Number.MAX_SAFE_INTEGER)))
}
// Monthly advances for one payer. Monetary inputs in grosze, PIT bases and PIT-2 in PLN.
// PIT arts 27, 30(1)(5a), 32, 41 and 41a. 2027: M.P. 2026/1098, Dz.U. 2026/1213.
// Reference years are shown explicitly for dates outside this supported range.
const capYear=y=>Number(y)>=2027?2027:2026;
const tables282={
 2026:{cap:28260000,minimum:null,hourly:null,threshold:120000,low:12,high:32,free:8552800},
 2027:{cap:30099000,minimum:495000,hourly:3230,threshold:120000,low:12,high:32,free:8552800}
};
const pensionCap=year=>tables282[capYear(year)].cap;
function rules236(year){
 const y=capYear(year),r=tables282[y],exact=Number(year)===y;
 return {cap:r.cap,capYear:y,pitYear:y,minimum:exact?r.minimum:null,hourly:exact?r.hourly:null}
}
function tax(g,t,prior={}){
 const rules=tables282[capYear(prior.year)],civil=t.contract==='civil',task=t.contract==='task',job=!civil&&!task;
 const student=civil&&t.student,healthOnly=civil&&!student&&!!t.healthOnly282;
 const insured=!(task||student||healthOnly),inPPK=insured&&t.ppk;
 const flat=!!(t.flat282&&!job&&!inPPK&&g<=20000);
 const cap=insured?Math.max(0,Math.min(g,rules.cap-(prior.z||0))):0;
 // Voluntary sickness insurance has a monthly 2.5 × average cap, distinct from the annual 30 × limit.
 const sickness=insured&&(!civil||t.sick)?round((civil?Math.min(g,rules.cap/12):g)*245/10000):0;
 const zus=round(cap*976/10000)+round(cap*15/1000)+sickness;
 const ppk=inPPK?round(g*2/100):0,employer=inPPK?round(g*15/1000):0;
 const kup=t.kup236===300?30000:25000;
 const standardHealth=insured||healthOnly?round((g-zus)*9/100):0;
 // Health Act art. 83. Typical employee, hypothetical 2021 advance before health credit.
 const hypothetical=job?Math.max(0,round(Math.max(0,g+employer-zus-kup)/100)*17-(t.pit?4376:0)):0;
 const health=job?Math.min(standardHealth,hypothetical):standardHealth;
 const exempt=!flat&&!task&&t.young?Math.min(g+employer,Math.max(0,rules.free-(prior.free||0))):0;
 const deductible=exempt&&g?round(zus*(Math.max(0,g-exempt)/g)):zus;
 const income=flat?0:Math.max(0,g+employer-exempt-deductible);
 const costs236=job?Math.min(income,kup):round(income/5);
 const base=round((income-costs236)/100);
 // Only wages from this employer use an automatic split in the threshold month.
 const low=job?Math.min(base,Math.max(0,rules.threshold-(prior.base||0))):t.highPit282?0:base;
 const pit=100*(flat?round(round(g/100)*rules.low/100):Math.max(0,round((low*rules.low+(base-low)*rules.high)/100)-(t.pit||0)));
 return {gross:g,zus,health,ppk,pit,costs236,net:g-zus-health-ppk-pit,base,free:exempt,z:cap,
  jobBase282:job?base:0,flat282:flat,review282:!!t.flat282&&!flat,healthOnly282:healthOnly,
  healthLimit282:standardHealth-health,highBase282:base-low,employer282:employer,contract282:t.contract}
}
// A separate cash-flow calculation. Never infer tax/insurance from invoice revenue
// or create an employment record, and retain negative results.
function business282(revenue,expenses,social,health,incomeTax,otherNet){
 if(![revenue,expenses,social,health,incomeTax,otherNet].every(n=>Number.isSafeInteger(n)&&n>=0&&n<=999999999))return null;
 const spent=expenses+social+health+incomeTax,left=revenue-spent;
 return {spent,left,combined:left+otherNet}
}
function inverse(n,t,prior){
 if(!n)return tax(0,t,prior);
 let a=0,b=t.flat282?20000:n*4+10000;
 while(b-a>1){const mid=Math.floor((b+a)/2);if(tax(mid,t,prior).net<n)a=mid;else b=mid}
 let best=tax(b,t,prior);
 // Rounding can move the closest net a few grosze either side of the crossing.
 for(let i=-6;i<=6&&best.net!==n;i++){
  const g=b+i;if(g<0||t.flat282&&g>20000)continue;
  const r=tax(g,t,prior);if(Math.abs(r.net-n)<Math.abs(best.net-n))best=r
 }
 if(t.flat282&&best.net!==n)best.review282=true;
 return best
}
// Read-only context for navigation; payment calculations and visibility preferences are untouched.
function experience176(w,d){
 const t=term(w,d),k=mo(d),r=config170(w,k),mode=t?.mode||'hour';
 const recorded=new Set(entries(w,k).map(x=>x.kind));
 const active=!t?.expired167;
 const salesRule=!!(r?.enabled&&(r.commission!=='none'||r.bonuses?.some(x=>x.metric==='sales')));
 const all=['bonus','minus','advance','piece','sales','paid','correct'];
 const primary=[
  ...(active&&mode==='piece'&&!['time','manual'].includes(t?.payKind167)||recorded.has('piece')?['piece']:[]),
  ...(active&&mode==='sales'||salesRule||recorded.has('sales')?['sales']:[]),
  'bonus','paid','advance','minus',...(recorded.has('correct')?['correct']:[])
 ];
 return {mode,active,configured:!!t,salesRule,primary,other:all.filter(x=>!primary.includes(x)),gross:!!t?.gross};
}
// One read-only feature recommendation model for existing UI surfaces.
function features178(w,d,options={}){
 const x=experience176(w,d),t=term(w,d),k=mo(d),records=new Set(entries(w,k).map(e=>e.kind));
 const active=x.configured&&x.active,mode=active?x.mode:null;
 const piece=x.primary.includes('piece'),sales=x.primary.includes('sales'),driver=options.driver===true,delivery=w.delivery50?.on===true;
 const paid=records.has('paid')||mode==='fixed'||mode==='day'||!!config168(w,k);
 const leave=(active&&t.contract==='job')||options.leave===true;
 const sick=options.sick===true,plan=w.plans.some(p=>p.day.startsWith(k)),goals=options.goals===true;
 const uniq=a=>[...new Set(a)];
 // A dormant module is never enabled, and recorded item types remain relevant even after terms change.
 const focus=uniq([...(piece?['piece']:[]),...(sales?['sales']:[]),...(driver?['driver']:[]),...(paid?['paid']:[]),...(plan?['plan']:[]),...(mode==='hour'||mode==='day'?['shift']:[])]);
 const quick=uniq([...focus,'shift','absence','plan','report','bonus','minus','advance',...(records.has('correct')?['correct']:[]),...(active&&x.gross?['tax']:[]),...(paid?['history']:[])]);
 const cards=uniq(['summary','cal',...(delivery?['food']:[]),...(driver?['driver','km','jobs']:[]),...(piece?['piece']:[]),...(sales?['sales']:[]),...(paid?['payday','balance','paid']:[]),...(active&&x.gross?['gross']:[]),...(active&&(['hour','day'].includes(mode))?['hours','hourly']:[]),...(plan?['plan','next','forecast']:[]),...(leave?['leave']:[]),...(sick?['sick']:[]),...(goals?['goal','hours']:[]),...(['bonus','minus','advance','correct'].filter(q=>records.has(q))),'latest']);
 const tools=uniq([...(sales?['payRules']:[]),...(paid?['payPlan']:[]),...(!active?['rules']:[]),'payPlan','payRules','payScenario']);
 return {mode,configured:x.configured,active,quick,cards,focus,tools,driver,delivery};
}
function entries(w,k){return w.items.filter(x=>x.month===k||x.repeat&&x.month<k&&(!x.until||x.until>=k))}
const overlap=(a,b,c,d)=>Math.max(0,Math.min(b,d)-Math.max(a,c));
function prep(rows,w){
 const months=new Map();
 for(const r of rows)for(const p of parts(r)){
 const k=mo(p.d);if(!months.has(k))months.set(k,[]);months.get(k).push(p)
 }
 // Count elapsed minutes before each slice independently of the order in which months are opened.
 const started=new Map();
 for(const key of [...months.keys()].sort()){
  const v=months.get(key);v.sort((a,b)=>a.d.localeCompare(b.d)||a.a-b.a);
  for(const p of v){
   p.beforeStart234=started.get(p.r.day)||0;
   p.beforeShift234=p.d===p.r.day?0:length233(p.r)-p.n;
   started.set(p.r.day,p.beforeStart234+p.n)
  }
 }
 return months
}
function calc(k,w,list,driver,prior={},leave,marks,at=d=>term(w,d)){
 const fixed=driver?.on?Driver15.salary(driver,k):0;
 const z={k,prior:{...prior},minutes:0,tips:0,ot:0,night:0,days:new Set(),base:0,overtimePay:0,nightPay:0,extra:0,premium:0,commission:0,minus:0,advance:0,paid:0,correct:0,separate:0,items:entries(w,k),pieces:[],fixed,byDay:{}};
 const t=at(monthLast167(k))||defaults,initial=at(k+'-01'),changes=w.terms.filter(x=>x.day>k+'-01'&&x.day.startsWith(k)).sort((a,b)=>a.day.localeCompare(b.day));
 // An explicit calendar/cyclic salary starting mid-month has a well-defined start.
 // Do not guess a monthly salary when earlier conditions or multiple changes conflict.
 const explicitStart174=!initial&&changes.length===1&&salaryAdvanced168(changes[0])?changes[0]:null;
 const first=initial||explicitStart174||defaults;
 const contexts=new Map(),daySeen=new Set();z.issues167=[];z.payrollIncomplete167=false;
 const issue=(reason,day,incomplete=false)=>{if(!z.issues167.some(x=>x.reason===reason&&x.day===day))z.issues167.push({reason,day});if(incomplete)z.payrollIncomplete167=true};
 const modern=first.modern167||w.terms.some(x=>x.modern167&&x.day.startsWith(k));
 const sums={base:[0,0],overtimePay:[0,0],nightPay:[0,0],premium:[0,0],piece167:[0,0],sales167:[0,0],delivery167:[0,0]};
 let netBasis166=false,grossBasis166=false;
 const add=(key,value,gross=false,context=t)=>{sums[key][gross?1:0]+=value;if(value){if(gross){grossBasis166=true;contexts.set(taxKey167(context),context)}else netBasis166=true}};
 const rule170=config170(w,k),advanced=!fixed&&salaryAdvanced168(first);let salaryBase=first.rate;
 const salaryMode=x=>['fixed','sales'].includes(x?.mode),salarySignature=x=>JSON.stringify([x.mode,x.rate,x.gross,taxKey167(x),x.salaryCycle168||'month',x.partial168||'manual',x.salaryFrom168||'',x.end167||'']);
 if(!fixed)for(const x of changes)if(x!==explicitStart174&&(salaryMode(first)||salaryMode(x))&&salarySignature(x)!==salarySignature(first))issue('salaryChange174',x.day,true);
 if(fixed)add('base',fixed);
 else if(['fixed','sales'].includes(first.mode)){if(advanced){z.salaryDays168=salaryDays168(first,k);salaryBase=Object.values(z.salaryDays168).reduce((n,v)=>n+v,0);z.salaryCycle168=first.salaryCycle168||'month';if(first.gross)issue('salaryEstimate',k+'-01',false)}add('base',salaryBase,first.gross,first);if(!advanced&&first.end167&&first.end167<monthLast167(k))issue('partial',first.end167,true)}
 let last='',worked=0,calendar234=0;
 for(const p of list){
 if(p.r.uncertain233||!p.r.dst233&&offset233(p.r)!==0)issue('clock233',p.d,true);
 const s=at(p.d)||defaults,h=s.mode==='hour'?p.r.rate:s.mode==='day'?s.rate/8:['fixed','sales'].includes(s.mode)?(advanced?salaryBase:s.rate)/s.norm:0;
 if(p.d!==last){last=p.d;worked=0;calendar234=0}
 const ineligible=advanced&&p.d<(first.salaryFrom168||first.day);if(ineligible)issue('salaryAbsence',p.d,true);
 // Existing terms without an explicit basis keep their calendar-day accounting.
 const origin=at(p.r.day)||defaults,policy=origin.otBasis234||'calendar';
 const before=policy==='start'?p.beforeStart234:policy==='shift'?p.beforeShift234:calendar234;
 if(policy==='calendar')calendar234+=p.n;
 const rule=policy==='calendar'?s:origin;
 if(p.d!==p.r.day&&policy!=='calendar'&&(origin.ot||s.ot)&&(origin.mode!==s.mode||origin.gross!==s.gross||s.expired167||origin.expired167))issue('shiftTerms174',p.r.day,true);
 const ot=rule.ot&&!ineligible&&!s.expired167?Math.max(0,before+p.n-Math.max(before,rule.ot)):0;
 const night=s.night&&!ineligible&&!p.r.only50?(s.start<s.end?overlap(p.a,p.b,s.start,s.end):overlap(p.a,p.b,s.start,1440)+overlap(p.a,p.b,0,s.end))+night233(p,s.start,s.end):0;
 if(s.expired167&&p.n)issue('expired',p.d,true);
 const basis=origin.mode==='day'?origin.dayBasis167||'calendar':'calendar';
 let daily=s.mode==='day'&&!worked?s.rate:0;
 if(basis!=='calendar'){daily=p.d===p.r.day&&(basis==='shift'||!daySeen.has(p.r.day))?origin.rate:0;daySeen.add(p.r.day)}
 else if(s.mode==='day'&&p.d!==p.r.day)issue('legacyDay',p.r.day);
 // The start/shift basis belongs to the originating shift, even when midnight changes the model.
 const base=fixed?0:basis!=='calendar'?daily:s.mode==='hour'?p.pay:daily;
 if(p.d!==p.r.day&&(origin.mode!==s.mode||origin.gross!==s.gross||taxKey167(origin)!==taxKey167(s))&&(origin.mode==='day'||s.mode==='day'))issue('shiftTerms174',p.r.day,true);
 const overtimePay=round(ot*(fixed?fixed/s.norm:h)*(rule.mult-(s.mode==="hour"&&!fixed?100:0))/6000),nightPay=round(night*s.night/60),extra=overtimePay+nightPay;
 add('base',base,s.gross,s);add('overtimePay',overtimePay,!fixed&&s.gross,s);add('nightPay',nightPay,s.gross,s);
 if(bonus284(p))add('premium',bonus284(p));
 z.minutes+=p.n;z.tips+=p.tip;z.days.add(p.d);z.ot+=ot;z.night+=night;
 z.pieces.push({...p,value:base+extra,gross:s.gross,mode:s.mode,ot,night});
 worked+=p.n
 }
 if(w.delivery50){
 const d=Delivery50.month(w.delivery50,k);z.tips+=d.tip;z.deliveryPay=d.pay;add('delivery167',d.pay)
 }
 // Read-only absence ledger: match calendar dates, not only monthly counts.
 const sickDates172=new Set(),duplicateSick172=new Set(),leaveOverlap172=new Set();
 if(leave&&typeof L4106!=='undefined')for(const entry of leave.entries||[]){
  if(entry.start.slice(0,7)>k||entry.end.slice(0,7)<k)continue;
  for(const d of L4106.months(entry)[k]||[]){if(sickDates172.has(d))duplicateSick172.add(d);sickDates172.add(d);if(marks?.[d]===2)leaveOverlap172.add(d)}
 }
 const vacation=typeof Leave120!=='undefined'&&marks?Leave120.month(w,marks,k,list,leaveOverlap172):null;
 const l4=leave&&typeof L4106!=='undefined'?L4106.month(leave,k,z.days):null;
 let autoConflict172=false;
 if(l4?.days){
  // Do not guess whether manual/monthly absence reductions already include automatic sick deductions.
  autoConflict172=!!(l4.autoDays&&(advanced||rule170?.enabled||duplicateSick172.size||leaveOverlap172.size||l4.grossDeduction||l4.netDeduction||vacation?.deductionGross||vacation?.deductionNet||z.items.some(x=>['minus','correct'].includes(x.kind)&&x.amount)));
  const auto=autoConflict172?(l4.blocked++,0):L4106.automatic(l4,k,first,fixed,list,w.terms),deduct=l4.grossDeduction+auto;
  l4.automaticGross172=auto;
  if(advanced){issue('salaryAbsence',k+'-01',true)}
  if(deduct>sums.base[1])l4.blocked++;
  l4.appliedGross=Math.min(sums.base[1],deduct);
  sums.base[1]-=l4.appliedGross;
  z.l4=l4;
 }
 let paidGross=0;
 for(const x of z.items){
 if(x.saleRule170)continue;
 if(['bonus','piece','sales'].includes(x.kind)){
 if(['piece','sales'].includes(x.kind)&&(x.qty!==undefined||x.sales!==undefined||x.price!==undefined)&&!formula167(x))issue('formula',x.day,true);
 add(x.kind==='bonus'?'premium':x.kind==='piece'?'piece167':'sales167',x.amount,x.gross,at(x.day.startsWith(k)?x.day:k+'-01')||t);
 if(x.settled.includes(k)){if(x.gross)paidGross+=x.amount;else z.separate+=x.amount}
 }else z[x.kind]+=x.amount*(x.negative?-1:1)
 }
 if(vacation?.days){
  if(advanced)issue('salaryAbsence',k+'-01',true);
  const hasDeduction=!!(vacation.deductionGross||vacation.deductionNet),cfg122=typeof Leave122!=='undefined'?Leave122.month(w,k):{},stale=hasDeduction&&vacation.deductionSnapshots?.some(d=>d.gross!==first.gross||d.salary!==undefined&&d.salary!==first.rate||d.norm!==undefined&&d.norm!==cfg122.norm);
  const conflict=hasDeduction&&(stale||vacation.deductionGross>sums.base[1]||vacation.deductionNet>sums.base[0]||advanced||!['fixed','sales'].includes(first.mode)||fixed||!(typeof Leave122!=='undefined'&&Leave122.otherAllowed(w,k))&&z.items.some(x=>['minus','correct'].includes(x.kind)));
  vacation.appliedGross=conflict?0:Math.min(sums.base[1],vacation.deductionGross||0);vacation.appliedNet=conflict?0:Math.min(sums.base[0],vacation.deductionNet||0);
  vacation.blocked=Number(vacation.appliedGross!==(vacation.deductionGross||0)||vacation.appliedNet!==(vacation.deductionNet||0));
  if(stale)vacation.stale282=true;
  sums.base[1]-=vacation.appliedGross;sums.base[0]-=vacation.appliedNet;
  sums.vacationPay=[vacation.net,vacation.gross];if(vacation.gross)contexts.set(taxKey167(first),first);z.vacation=vacation
 }
 // Monthly-derived amounts are included once in the existing commission and premium categories.
 z.markedAbsence172=Object.entries(marks||{}).some(([d,v])=>d.startsWith(k)&&(v===2||v===3));
 const rules=rules170(z,rule170,sums.base,issue);if(rules){z.rules170=rules;if(!rules.missing){const context=at(k+'-01')||t;add('sales167',rules.commission,rules.gross,context);for(const b of rules.bonuses)add('premium',b.value,rules.gross,context)}}
 // Gross work amount excludes vacation benefits; unknown/mixed basis or net-only
 // corrections cannot be represented as a complete gross work amount.
 z.workGross166=grossBasis166&&!netBasis166&&!z.correct&&!z.minus&&!z.l4?.netDeduction&&!vacation?.appliedNet?Object.entries(sums).filter(([key])=>key!=='vacationPay').reduce((n,[,v])=>n+v[1],0):null;
 z.financial166=!!(grossBasis166||netBasis166||fixed||first.rate||t.rate||z.items.length||z.tips);
 const gross=Object.values(sums).reduce((n,v)=>n+v[1],0),netBase=sums.base[0];
 if(gross&&netBase)issue('mixedBasis174',k+'-01',true);
 if(contexts.size>1||(!modern&&contexts.size===1&&!contexts.has(taxKey167(t))))issue('contract',k+'-01',true);
 const taxTerm=modern&&contexts.size===1?contexts.values().next().value:t;
 const anchor=gross&&netBase?inverse(netBase,taxTerm,prior).gross:0;
 let g=anchor,prev=tax(g,taxTerm,prior);
 for(const key of Object.keys(sums)){
 const [n,b]=sums[key];g+=b;const next=tax(g,taxTerm,prior);
 z[key]=n+next.net-prev.net;prev=next
 }
 z.commission=z.piece167+z.sales167+z.delivery167;z.extra=z.overtimePay+z.nightPay;z.tax=prev;z.separate+=prev.net-tax(g-paidGross,taxTerm,prior).net;
 z.net=z.base+z.extra+z.premium+z.commission+z.correct-z.minus+(z.vacationPay||0);
 if(z.vacation)z.vacation.net=z.vacationPay||0;
 if(z.l4){
  z.l4.appliedNet=Math.min(Math.max(0,z.base),z.l4.netDeduction);
  if(z.l4.appliedNet!==z.l4.netDeduction)z.l4.blocked++;
  z.net+=z.l4.net-z.l4.appliedNet;
  z.l4.outstanding=z.l4.external-z.l4.received;
 }
 const markedSick172=Object.keys(marks||{}).filter(d=>d.startsWith(k)&&marks[d]===3);
 const markedLeave172=Object.keys(marks||{}).filter(d=>d.startsWith(k)&&marks[d]===2);
 const missingSick172=markedSick172.filter(d=>!sickDates172.has(d)).length,unmarked174=marks?[...sickDates172].filter(d=>marks[d]!==3&&marks[d]!==2).length:0;
 const missingLeave172=Math.max(0,markedLeave172.length-(vacation?.days||0));
 const mixedDeduction172=!!(l4&&(l4.netDeduction||l4.grossDeduction)&&vacation&&(vacation.deductionGross||vacation.deductionNet));
 const l4WorkOverlap172=[...sickDates172].filter(d=>z.days.has(d)).length;
 const absence172={l4:{days:sickDates172.size,marked:markedSick172.length,missing:missingSick172,unmarked:unmarked174,pending:l4?.pending||0,blocked:l4?.blocked||0,net:l4?.net||0,grossDeduction:l4?.appliedGross||0,netDeduction:l4?.appliedNet||0,external:l4?.external||0,received:l4?.received||0},leave:{days:markedLeave172.length,missing:missingLeave172,pending:vacation?.pending||0,blocked:vacation?.blocked||0,net:vacation?.net||0,grossDeduction:vacation?.appliedGross||0,netDeduction:vacation?.appliedNet||0},overlap:leaveOverlap172.size,duplicateSick:duplicateSick172.size,workOverlap:l4WorkOverlap172,autoConflict:autoConflict172,mixedDeduction:mixedDeduction172};
 absence172.review=!!(missingSick172||unmarked174||missingLeave172||absence172.l4.pending||absence172.l4.blocked||absence172.leave.pending||absence172.leave.blocked||absence172.overlap||absence172.duplicateSick||absence172.workOverlap||mixedDeduction172);
 z.absence172=absence172;
 if(absence172.review)z.payrollIncomplete167=true;
 z.due=z.net-z.advance-z.separate-(z.l4?.external||0);z.balance=z.due-z.paid;z.received167=z.paid+z.advance+z.separate+(z.l4?.received||0);
 z.gross40=Object.values(sums).every(([n])=>!n)?gross:undefined;
 z.workEstimated120=!!(gross-(z.vacation?.gross||0))||!!(z.l4?.estimated&&(z.l4.appliedNet||z.l4.appliedGross))||!!(z.vacation?.estimated&&(z.vacation.appliedNet||z.vacation.appliedGross));
 z.estimated=z.payrollIncomplete167||!!gross||!!z.l4?.estimated||!!z.vacation?.estimated;
 const cfg168=config168(w,k);z.settlement168=cfg168&&cfg168.mode!=='legacy'?settlement168(z,cfg168,w.payTargets169?.[k]):null;
 return z
}
function book(w,rows,driver,leave,marks){
 const partsByMonth=prep(rows,w),cache=new Map(),termsByDate=new Map(),marksByMonth=new Map();
 const at=d=>{if(!termsByDate.has(d))termsByDate.set(d,term(w,d));return termsByDate.get(d)};
 if(marks)for(const [d,v] of Object.entries(marks)){const m=mo(d);if(!marksByMonth.has(m))marksByMonth.set(m,{});marksByMonth.get(m)[d]=v}
 function get(k){
 if(!cache.has(k)){
 const prior={year:+k.slice(0,4),base:0,z:0,free:0};
 for(let i=1;i<=Number(k.slice(5));i++){
 const m=k.slice(0,5)+pad(i);
 if(!cache.has(m))cache.set(m,calc(m,w,partsByMonth.get(m)||[],driver,prior,leave,marks?marksByMonth.get(m)||{}:undefined,at));
 const y=cache.get(m).tax;prior.base+=y.jobBase282;prior.z+=y.z;prior.free+=y.free
 }
 }
 return cache.get(k)
 }
 return {get,partsByMonth}
}
// Keep legacy plans intact. Count each planned minute once, even across midnight.
function pending651(plans,rows){
 const ids=new Set(rows.map(r=>r.id));return plans.filter(p=>p.actual651===undefined||!ids.has(p.actual651))
}
function linkPlan651(w,rows,i,p,r){
 if(!p||w.plans[i]!==p||p.actual651!==undefined&&rows.some(x=>x.id===p.actual651)||w.plans.some((x,j)=>i!==j&&x.actual651===r.id)||rows.some(x=>x.id===r.id))return null;
 return {...w,plans:w.plans.map((x,j)=>j===i?{...x,actual651:r.id}:x)}
}
function planProjection(plans,rows=[]){
 const ids=new Set(rows.map(r=>r.id));
 const ranges=rows.filter(r=>!r.only50).map(range).sort((a,b)=>a[0]-b[0]);
 const untimed=new Set(rows.filter(r=>r.only50).map(r=>r.day));
 const ordered=plans.map(p=>({p,span:range(p)})).sort((a,b)=>a.span[0]-b.span[0]||a.span[1]-b.span[1]);
 const future=[],blocked=new Set(),confirmed=new Set();let cursor=0,end=-Infinity;
 for(const {p,span:[a,b]} of ordered){
 if(p.actual651!==undefined&&ids.has(p.actual651)){confirmed.add(p);continue}
 while(cursor<ranges.length&&ranges[cursor][1]<=a)cursor++;
 if(untimed.has(p.day)||p.b<p.a&&p.b>0&&untimed.has(move(p.day,1))||cursor<ranges.length&&ranges[cursor][0]<b){blocked.add(p);continue}
 const start=Math.max(a,end);if(start>=b)continue;
 end=b;
 // A clipped plan retains its original start-date rate, just like an overnight shift.
 const day=new Date(start*60000).toISOString().slice(0,10);
 const minute=n=>((n%1440)+1440)%1440;
 const slot={...p,day,a:minute(start),b:minute(b),rate:p.rate??0,tip:0};
 if(offset233(slot)===null){future.push({...slot,uncertain233:true})}else future.push(timed233(slot))
 }
 return {rows:future,blocked,confirmed};
}
// Contextual suggestions are read-only and use the same civil-time ranges as payroll.
function smartShift654(w,rows,marks,today,minute,options={}){
 const reviewOn=options.review!==false,shiftOn=options.shift!==false,tomorrowOn=options.tomorrow===true;
 if(!reviewOn&&!shiftOn&&!tomorrowOn)return {suggestion:null,nextMinute:1440};
 const tomorrow=move(today,1),base=offset(today),now=base+minute,first=base-1440,last=base+1440,horizon=last+(tomorrowOn?1440:0),earliest=move(today,-2);
 const candidates=[];
 for(let index=0;index<w.plans.length;index++){
  const p=w.plans[index];if(p.day<earliest||p.day>(tomorrowOn?tomorrow:today))continue;
  const span=range(p);if(span[1]>first&&span[0]<horizon)candidates.push({p,index,span})
 }
 if(!candidates.length)return {suggestion:null,nextMinute:1440};
 candidates.sort((a,b)=>a.span[0]-b.span[0]||a.span[1]-b.span[1]);
 const linked=new Set(candidates.filter(({p})=>p.actual651!==undefined).map(({p})=>p.actual651));
 const lo=move(earliest,-1),hi=move(today,tomorrowOn?2:1);
 const {blocked,confirmed}=planProjection(candidates.map(x=>x.p),rows.filter(r=>r.day>=lo&&r.day<=hi||linked.has(r.id)));
 let previousEnd=-Infinity,nextMinute=1440;
 const review=[],active=[],upcoming=[],nextDay=[];
 for(let i=0;i<candidates.length;i++){
  const {p,index,span:[a,b]}=candidates[i];
  const ambiguous=a<previousEnd||i+1<candidates.length&&candidates[i+1].span[0]<b;
  previousEnd=Math.max(previousEnd,b);
  if(ambiguous||blocked.has(p)||confirmed.has(p)||marks?.[p.day]||p.b<p.a&&p.b>0&&marks?.[move(p.day,1)])continue;
  for(const boundary of [a,b])if(boundary>now&&boundary<last)nextMinute=Math.min(nextMinute,boundary-base);
  const x={plan:p,index,a,b};
  if(p.day===tomorrow){nextDay.push(x);continue}
  if(b<=now)review.push(x);else if(a<=now)active.push(x);else upcoming.push(x)
 }
 review.sort((a,b)=>a.b-b.b||a.a-b.a);
 const choices=[[reviewOn&&review[0],'review'],[shiftOn&&active[0],'active'],[shiftOn&&upcoming[0],'upcoming'],[tomorrowOn&&nextDay[0],'tomorrow']];
 const [x,kind]=choices.find(([p])=>p)||[];
 return {suggestion:x?{kind,plan:x.plan,index:x.index}:null,nextMinute,...(options.all?{suggestions:choices.filter(([p])=>p).map(([p,kind])=>({kind,plan:p.plan,index:p.index}))}:{})}
}
const smartKinds661=['review','shift','tomorrow','payday','report','goal','forecast','backup','l4','leave'];
function validSmart661(v){
 return v===undefined||!!(v&&typeof v==='object'&&!Array.isArray(v)&&Object.keys(v).every(k=>['off','lead'].includes(k))&&Array.isArray(v.off)&&v.off.length<=smartKinds661.length&&new Set(v.off).size===v.off.length&&v.off.every(k=>smartKinds661.includes(k))&&[1,3,7].includes(v.lead))
}
function smartPayday661(today,day,lead=3){
 if(!integer(day,31)||!day)return null;
 const d=date(today),at=n=>{const x=new Date(d.getFullYear(),d.getMonth()+n,1);return iso(new Date(x.getFullYear(),x.getMonth(),Math.min(day,new Date(x.getFullYear(),x.getMonth()+1,0).getDate())))};
 const due=at(0)<today?at(1):at(0),days=(offset(due)-offset(today))/1440;
 return days<=lead?{kind:'payday',due,days}:null
}
// Bulk planning is a one-off expansion into standard plan records, not a recurring job.
function weekDates650(start,end,weekdays){
 if(!validDate(start)||!validDate(end)||end<start||offset(end)-offset(start)>365*1440)return null;
 const out=[];for(let d=start;d<=end;d=move(d,1))if(weekdays.has((date(d).getDay()+6)%7))out.push(d);
 return out
}
function planBatch650(w,rows,dates,shift){
 const unique=[...new Set(dates)].sort();
 if(!unique.length||unique.length>366||!unique.every(validDate)||!integer(shift.a,1439)||!integer(shift.b,1439)||shift.a===shift.b||typeof shift.note!=='string'||shift.note.length>200||!color649(shift.color649))return null;
 const spans=w.plans.concat(rows.filter(r=>!r.only50)).map(range).sort((a,b)=>a[0]-b[0]),merged=[];
 const untimed=new Set(rows.filter(r=>r.only50).map(r=>r.day));
 for(const [a,b] of spans){const last=merged.at(-1);if(last&&a<=last[1])last[1]=Math.max(last[1],b);else merged.push([a,b])}
 const add=[],blocked=[];let cursor=0;
 for(const day of unique){
  const p={day,a:shift.a,b:shift.b,note:shift.note,color649:shift.color649},next=p.b<p.a&&p.b>0?move(day,1):null;
  if(offset233(p)===null||next&&!validDate(next)){blocked.push({day,reason:'boundary'});continue}
  const [a,b]=range(p);while(cursor<merged.length&&merged[cursor][1]<=a)cursor++;
  if(untimed.has(day)||next&&untimed.has(next)||cursor<merged.length&&merged[cursor][0]<b){blocked.push({day,reason:'conflict'});continue}
  add.push(p)
 }
 return {add,blocked,full:w.plans.length+add.length>50000}
}
// A shift bonus is net and belongs only to the day the shift began.
// Keep it out of piece.value: the monthly ledger already books it as premium.
function bonus284(p){return p.d===p.r.day?p.r.bonus268||0:0}
function piecePay284(p){return p.value+(p.gross?0:bonus284(p))}
function planMonth(w,k){
 const plans=w.plans.filter(p=>p.day.startsWith(k)||p.b<p.a&&p.b>0&&move(p.day,1).startsWith(k));
 const pieces=planProjection(plans).rows.flatMap(parts).filter(p=>p.d.startsWith(k));
 return {plans,pieces,minutes:pieces.reduce((n,p)=>n+p.n,0),days:new Set(pieces.map(p=>p.d))}
}
function forecastMarks174(marks,leave){
 if(!leave?.entries?.length||typeof L4106==='undefined')return marks||{};
 const effective={...marks};for(const e of leave.entries)for(const ds of Object.values(L4106.months(e)))for(const d of ds)effective[d]=3;
 return effective
}
function schedule235(w,rows,marks,asOf,minute=0,fallback=typeof state!=='undefined'?state.rate:0,leave){
 marks=forecastMarks174(marks,leave);
 const plans=w.plans.filter(p=>(!asOf||range(p)[1]>offset(asOf)+minute)&&marks?.[p.day]!==1&&!(p.b<p.a&&p.b>0&&marks?.[move(p.day,1)]===1)).map(p=>typeof Leave121!=='undefined'&&Leave121.forecastPlan?Leave121.forecastPlan(w,p,marks):![2,3].includes(marks?.[p.day])&&!(p.b<p.a&&p.b>0&&[2,3].includes(marks?.[move(p.day,1)]))?p:null).filter(Boolean).map(p=>({...p,rate:term(w,p.day)?.rate??fallback}));
 return planProjection(plans,rows);
}
// Expose uncovered parts of conflicting plans without booking speculative work.
// Compare civil intervals first. Only convert remaining intervals to elapsed minutes once.
function review235(projection,rows,k){
 if(!projection.blocked.size)return null;
 const split=(r,add)=>{
  if(same(r.day,k))add(r.day,r.a,r.b<r.a?1440:r.b);
  if(r.b<r.a&&r.b){const d=move(r.day,1);if(same(d,k))add(d,0,r.b)}
 };
 const slots=new Map();
 for(const p of projection.blocked)split(p,(d,a,b)=>{
  if(!slots.has(d))slots.set(d,{want:[],have:[],unknown:false});
  slots.get(d).want.push([a,b])
 });
 if(!slots.size)return null;
 for(const list of [rows,projection.rows])for(const r of list)split(r,(d,a,b)=>{
  const slot=slots.get(d);if(!slot)return;
  if(r.only50)slot.unknown=true;else slot.have.push([a,b])
 });
 function union(a){
  const out=[];for(const [l,h] of a.sort((x,y)=>x[0]-y[0])){
   const last=out.at(-1);if(last&&l<=last[1])last[1]=Math.max(last[1],h);else out.push([l,h])
  }return out
 }
 const gaps=[];let minutes=0,unknown=false;
 for(const [day,slot] of slots){
  const have=union(slot.have);let i=0;
  function add(a,b){
   if(b<=a)return;
   const shift={day,a,b:b===1440?0:b},delta=slot.unknown?null:offset233(shift);
   const n=delta===null?null:b-a+delta;
   if(n===null)unknown=true;else minutes+=n;
   gaps.push({day,a,b,minutes:n})
  }
  for(const [l,h] of union(slot.want)){
   let start=l;
   while(i<have.length&&have[i][1]<=l)i++;
   while(i<have.length&&have[i][0]<h){
    const [a,b]=have[i];add(start,a);start=Math.max(start,b);
    if(b>=h)break;i++
   }
   add(start,h)
  }
 }
 if(!gaps.length)return null;
 gaps.sort((a,b)=>a.day.localeCompare(b.day)||a.a-b.a);
 return {minutes:unknown?null:minutes,gaps}
}
function flagged235(z,review){
 if(!review)return z;
 return {...z,review235:review,payrollIncomplete167:true,estimated:true,settlement168:null}
}
function forecastRows171(...args){return schedule235(...args).rows}
function forecast(w,rows,driver,k,marks,leave,asOf,minute=0,fallback){
 const projection=schedule235(w,rows,marks,asOf,minute,fallback,leave);
 return flagged235(book(w,rows.concat(projection.rows),driver,leave,marks).get(k),review235(projection,rows,k))
}
// Isolated scenario: no generated records are written to the workplace, estimates share Payroll.
function scenario171(w,rows,driver,k,marks={},leave,options={}){
 const fail=reason=>({ok:false,reason}),o=options;
 if(!monthOK(k)||typeof o.includePlan!=='boolean'||!integer(o.baseRate??0,9999999)||o.asOf!==undefined&&!validDate(o.asOf)||!integer(o.minute??0,1439))return fail('input');
 const baseRate=o.baseRate??0,shifts=o.shifts??[],max=999999999;
 if(!Array.isArray(shifts)||shifts.length>31||shifts.some(p=>!p||!validDate(p.day)||!same(p.day,k)||!integer(p.a,1439)||!integer(p.b,1439)||p.a===p.b||p.b<p.a&&p.b>0&&!same(move(p.day,1),k)))return fail('shift');
 const projection235=o.includePlan?schedule235(w,rows,marks,o.asOf,o.minute??0,baseRate,leave):null,projectedRows=projection235?.rows||[],baseRows=rows.concat(projectedRows);
 const baseline=flagged235(book(w,baseRows,driver,leave,marks).get(k),projection235&&review235(projection235,rows,k)),first=term(w,k+'-01')||{...defaults,rate:baseRate};
 let sw=w,scenarioRows=baseRows;
 if(o.rate!==undefined){
  if(!integer(o.rate,first.mode==='hour'?9999999:max)||first.expired167||first.mode==='piece'||driver?.on||salaryAdvanced168(first)||first.salaryFrom168||first.end167&&first.end167<monthLast167(k)||w.terms.some(t=>t.day>k+'-01'&&same(t.day,k))||Object.entries(marks).some(([d,v])=>same(d,k)&&[2,3].includes(v))||baseline.l4?.days||baseline.vacation?.days)return fail('rate');
  if(baseRows.some(r=>r.b<r.a&&r.b>0&&same(r.day,k)!==same(move(r.day,1),k)))return fail('boundary');
  sw={...w,terms:[...w.terms.filter(t=>t.day!==k+'-01'),{...first,day:k+'-01',rate:o.rate}]};
  if(first.mode==='hour')scenarioRows=baseRows.map(r=>same(r.day,k)?{...r,rate:o.rate}:r);
 }
 const effective=forecastMarks174(marks,leave);
 const spans=scenarioRows.filter(r=>!r.only50).map(range),untimed=new Set(scenarioRows.filter(r=>r.only50).map(r=>r.day)),added=[];
 for(const p of shifts){
  const next=p.b<p.a&&p.b>0?move(p.day,1):null,t=term(sw,p.day);
  if(t?.expired167||next&&term(sw,next)?.expired167)return fail('terms');
  if([2,3].includes(effective[p.day])||next&&[2,3].includes(effective[next]))return fail('absence');
  const [a,b]=range(p);if(untimed.has(p.day)||next&&untimed.has(next)||spans.some(([x,y])=>x<b&&y>a))return fail('collision');
  spans.push([a,b]);if(offset233(p)===null)return fail('shift');added.push(timed233({day:p.day,a:p.a,b:p.b,rate:t?.rate??baseRate,tip:0}))
 }
 const extras=[],entry=(kind,amount,gross,extra={})=>({kind,amount,gross,day:k+'-01',month:k,note:'',type:0,negative:false,repeat:false,settled:[],...extra});
 if(o.sales!==undefined){
  const x=o.sales;if(!x||!integer(x.amount,max)||x.amount===0||!['auto','manual'].includes(x.method))return fail('sales');
  if(x.method==='auto'){const c=config170(sw,k);if(!c?.enabled||c.commission==='none'&&!c.bonuses.some(b=>b.metric==='sales'))return fail('rules');extras.push(entry('sales',0,false,{sales:x.amount,saleRule170:true}))}
  else {if(!integer(x.rate,10000)||!x.rate||typeof x.gross!=='boolean')return fail('sales');extras.push(entry('sales',pct170(x.amount,x.rate),x.gross,{sales:x.amount,price:x.rate,formula167:true}))}
 }
 if(o.units!==undefined){const x=o.units;if(!x||!integer(x.qtyMilli,99999999)||!x.qtyMilli||!integer(x.price,max)||!x.price||typeof x.gross!=='boolean')return fail('units');const amount=qtyAmount168(x.qtyMilli,x.price);if(!integer(amount,max))return fail('units');extras.push(entry('piece',amount,x.gross,{qty:x.qtyMilli/1000,qtyMilli168:x.qtyMilli,price:x.price,unit167:'item'}))}
 if(o.bonus!==undefined){const x=o.bonus;if(!x||!integer(x.amount,max)||!x.amount||typeof x.gross!=='boolean')return fail('bonus');extras.push(entry('bonus',x.amount,x.gross))}
 if(extras.length)sw={...sw,items:sw.items.concat(extras)};
 const result=flagged235(book(sw,scenarioRows.concat(added),driver,leave,marks).get(k),projection235&&review235(projection235,rows.concat(added),k));
 const unknown=z=>z.payrollIncomplete167||z.absence172?.review;
 return {ok:true,baseline,result,delta:result.net-baseline.net,incomplete:!!(unknown(baseline)||unknown(result)),estimated:!!(result.estimated||baseline.estimated),addedMinutes:added.reduce((n,r)=>n+length233(r),0),planMinutes:projectedRows.flatMap(parts).filter(p=>same(p.d,k)).reduce((n,p)=>n+p.n,0)}
}
// The goal uses the same net and projected minutes as the planner (not tips or transfers).
function goalGuide652(w,k,goal,actual,projected,baseRate,today){
 const metric=(target,earned,forecast)=>{
  if(!(target>0))return null;
  const percent=n=>Math.floor(100*n/target);
  return {target,earned,forecast,actualPct:percent(earned),forecastPct:percent(forecast),gap:Math.max(0,target-forecast),surplus:Math.max(0,forecast-target),reached:earned>=target}
 };
 const pay=metric(goal?.pay,actual.net,projected.net),hours=metric(goal?.n,actual.minutes,projected.minutes),actualIncomplete=!!actual.payrollIncomplete167,incomplete=actualIncomplete||!!projected.payrollIncomplete167;
 if(pay&&actualIncomplete)pay.reached=false;
 const past=today.slice(0,7)>k;let extra=null;
 if(pay?.gap&&!incomplete&&!past&&!projected.fixed&&!actual.estimated&&!projected.estimated&&!config170(w,k)?.enabled){
  const first=today.slice(0,7)===k?today:k+'-01';
  const flat=t=>{if(!t)return baseRate;return t.mode==='hour'&&!t.gross&&!t.ot&&!t.night?t.rate:0};
  const rate=flat(term(w,first));
  // Do not guess for gross rates, non-hourly pay, premiums or changing future rates.
  if(integer(rate,9999999)&&rate>0&&w.terms.every(t=>t.day<=first||!t.day.startsWith(k)||flat(t)===rate))extra={rate,minutes:Math.ceil(pay.gap*60/rate)}
 }
 return {pay,hours,extra,past,incomplete,actualIncomplete,estimated:!!projected.estimated||incomplete,actualEstimated:!!actual.estimated||actualIncomplete}
}
return {bonus284,piecePay284,rules236,business282,features178,experience176,scenario171,forecastRows171,forecastMarks174,validRule170,validRules170,config170,commission170,validSale170,validTargets169,validParts169,salaryAdvanced168,validPlan168,config168,periods168,settlement168,nextPay168,qtyAmount168,scope167,dayBases167,units167,cardAmounts166,adaptiveCard166,smartKinds661,validSmart661,smartPayday661,plannerDashboard658,planMetrics658,validPlanCard658,cardMetrics655,validCard655,cardConfig655,cardSelection655,smartShift654,goalGuide652,pending651,linkPlan651,weekDates650,planBatch650,validTemplate649,planMonth,planProjection,capYear,pensionCap,book,valid,blank,defaults,term,tax,inverse,forecast,entries}
})();
