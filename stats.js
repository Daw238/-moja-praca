'use strict';
const names26=loc312("Styczeń Luty Marzec Kwiecień Maj Czerwiec Lipiec Sierpień Wrzesień Październik Listopad Grudzień","January February March April May June July August September October November December","Січень Лютий Березень Квітень Травень Червень Липень Серпень Вересень Жовтень Листопад Грудень").split(' ');
const abbreviations26=loc312("Sty Lut Mar Kwi Maj Cze Lip Sie Wrz Paź Lis Gru","Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec","Січ Лют Бер Кві Тра Чер Лип Сер Вер Жов Лис Гру").split(' ');
const fields26=[loc312("Wypłata","Pay","Зарплата"),loc312("Godziny","Hours","Години"),loc312("Dni pracy","Days worked","Робочі дні"),loc312("Napiwki","Tips","Чайові")];
let yr26,focus26,compare26=false,metric26=0,left26,right26,ledger26;
const key26=(y,i)=>y+'-'+pad(i+1);
const monthLabel=k=>names26[Number(k.slice(5))-1]+' '+k.slice(0,4);
function totals26(rows){
 const map=new Map();
 for(const row of rows)for(const p of parts(row)){
 const k=p.d.slice(0,7);
 if(!map.has(k))map.set(k,{pay:0,n:0,days:new Set(),tips:0});
 const m=map.get(k);m.pay+=p.pay;m.n+=p.n;m.tips+=p.tip;m.days.add(p.d);
 }
 if(rows===state.rows)Work30.stats(map);return map;
}
function values26(k){
 const m=ledger26.get(k);
 return m?[m.pay,m.n,m.days.size,m.tips]:[0,0,0,0];
}
function fmt26(n,i){
 if(i===1)return Math.floor(n/60)+loc312(" h"," h"," год")+(n%60?' '+n%60+loc312(" min"," min"," хв"):'');
 if(i===2)return String(n);
 if(masked)return loc312("•••• zł","•••• PLN","•••• зл");return (n/100).toLocaleString(loc312("pl-PL","en-GB","uk-UA"),{minimumFractionDigits:2,maximumFractionDigits:2}).replace(/^(\d)(\d{3}),/,'$1 $2,')+loc312(" zł"," PLN"," зл");
}
function open26(){
 const k=selected.slice(0,7);
 yr26=Number(k.slice(0,4));focus26=Number(k.slice(5))-1;
 right26=k;left26=k==='1900-01'?'1900-02':move(k+'-01',-1).slice(0,7);
 $('calendar26').hidden=true;$('stats26').hidden=false;
 $('calendarBtn').setAttribute('aria-pressed','false');$('statsBtn').setAttribute('aria-pressed','true');draw26();
}
function home26(){
 $('calendar26').hidden=false;$('stats26').hidden=true;
 $('calendarBtn').setAttribute('aria-pressed','true');$('statsBtn').setAttribute('aria-pressed','false');
}
function draw26(){
 if($('stats26').hidden)return;
 ledger26=totals26(state.rows);
 $('stats26').innerHTML='<div class="seg26"><button id="annual" aria-pressed="'+!compare26+loc312("\">Rok</button><button id=\"compare\" aria-pressed=\"","\">Year</button><button id=\"compare\" aria-pressed=\"","\">Рік</button><button id=\"compare\" aria-pressed=\"")+compare26+loc312("\">Porównanie</button></div><div id=\"view26\"></div>","\">Compare</button></div><div id=\"view26\"></div>","\">Порівняння</button></div><div id=\"view26\"></div>");
 $('annual').onclick=()=>{compare26=false;draw26()};
 $('compare').onclick=()=>{compare26=true;draw26()};
 if(compare26)drawCompare();else drawAnnual();
}
function drawAnnual(){
 const months=names26.map((_,i)=>values26(key26(yr26,i)));
 const sums=fields26.map((_,i)=>months.reduce((a,m)=>a+m[i],0));
 const series=months.map(m=>m[metric26]),max=Math.max(...series);
 const active=months.filter((m,i)=>ledger26.has(key26(yr26,i))).length;
 const chosen=months[focus26];
 const headline=loc312("<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Poprzedni rok\">‹</button><b>","<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Previous year\">‹</button><b>","<div class=\"row period26\"><button id=\"backYear\" aria-label=\"Попередній рік\">‹</button><b>")+yr26+loc312("</b><button id=\"nextYear\" aria-label=\"Następny rok\">›</button></div>","</b><button id=\"nextYear\" aria-label=\"Next year\">›</button></div>","</b><button id=\"nextYear\" aria-label=\"Наступний рік\">›</button></div>");
 const hero=loc312("<section class=\"sum26\"><small>NA RĘKĘ · BEZ NAPIWKÓW</small><strong>","<section class=\"sum26\"><small>NET PAY · EXCL. TIPS</small><strong>","<section class=\"sum26\"><small>НА РУКИ · БЕЗ ЧАЙОВИХ</small><strong>")+fmt26(sums[0],0)+'</strong><div class="metrics26">'+[1,2,3].map(i=>'<div>'+fields26[i]+'<b>'+fmt26(sums[i],i)+'</b></div>').join('')+'</div></section>';
 const chart=loc312("<section><div class=\"row\"><b>Miesiące</b><select aria-label=\"Co porównać\" id=\"measure\">","<section><div class=\"row\"><b>Months</b><select aria-label=\"Compare by\" id=\"measure\">","<section><div class=\"row\"><b>Місяці</b><select aria-label=\"Що порівняти\" id=\"measure\">")+fields26.map((s,i)=>'<option '+(i===metric26?'selected':'')+'>'+s+'</option>').join('')+'</select></div><div class="bars26">'+series.map((v,i)=>'<button data-idx="'+i+'" aria-pressed="'+(i===focus26)+'" aria-label="'+names26[i]+' '+fmt26(v,metric26)+'"><span style="height:'+(max?100*v/max:0)+'%"></span><em>'+abbreviations26[i]+'</em></button>').join('')+'</div><div class="row focus26"><b>'+names26[focus26]+'</b><b>'+(ledger26.has(key26(yr26,focus26))?fmt26(chosen[metric26],metric26):loc312("Brak wpisów","No entries","Немає записів"))+loc312("</b></div><button id=\"pair26\">Porównaj z poprzednim miesiącem →</button></section>","</b></div><button id=\"pair26\">Compare with previous month →</button></section>","</b></div><button id=\"pair26\">Порівняти з попереднім місяцем →</button></section>");
 $('view26').innerHTML=headline+hero+chart+'<section class="details26">'+(active?loc312("<div class=\"row\"><span>Średnia wypłata</span><b>","<div class=\"row\"><span>Average pay</span><b>","<div class=\"row\"><span>Середня зарплата</span><b>")+fmt26(Math.round(sums[0]/active),0)+loc312("</b></div><p>Uwzględniono miesiące z wpisami (","</b></div><p>Months with entries (","</b></div><p>Враховано місяці із записами (")+active+loc312(" z 12).</p><div class=\"row\"><span>Średnia za godzinę</span><b>"," of 12).</p><div class=\"row\"><span>Average hourly pay</span><b>"," із 12).</p><div class=\"row\"><span>Середня погодинна ставка</span><b>")+(sums[1]?fmt26(Math.round(sums[0]*60/sums[1]),0):"—")+'</b></div>':loc312("Brak wpisów w tym roku.","No entries this year.","Немає записів за цей рік."))+'</section>';
 $('backYear').disabled=yr26===1900;$('nextYear').disabled=yr26===2099;
 $('backYear').onclick=()=>{yr26--;drawAnnual()};$('nextYear').onclick=()=>{yr26++;drawAnnual()};
 $('measure').onchange=e=>{metric26=e.target.selectedIndex;drawAnnual()};
 document.querySelectorAll('[data-idx]').forEach(b=>b.onclick=()=>{focus26=Number(b.dataset.idx);drawAnnual()});
 const k=key26(yr26,focus26);$('pair26').disabled=k==='1900-01';
 $('pair26').onclick=()=>{right26=k;left26=move(k+'-01',-1).slice(0,7);compare26=true;draw26()};
}
function drawCompare(){
 const a=values26(left26),b=values26(right26);
 const years=new Set([yr26,Number(left26.slice(0,4)),Number(right26.slice(0,4)),Number(selected.slice(0,4)),...Array.from(ledger26.keys(),x=>Number(x.slice(0,4)))]);
 if(yr26>1900)years.add(yr26-1);if(yr26<2099)years.add(yr26+1);
 function selector(id,k){
 return '<select aria-label="'+(id==='one26'?loc312("Miesiąc bazowy","Base month","Базовий місяць"):loc312("Miesiąc porównywany","Comparison month","Місяць для порівняння"))+'" id="'+id+'">'+[...years].sort((a,b)=>b-a).map(y=>'<optgroup label="'+y+'">'+names26.map((_,i)=>{const v=key26(y,i);return '<option value="'+v+'" '+(k===v?'selected':'')+'>'+monthLabel(v)+'</option>'}).join('')+'</optgroup>').join('')+'</select>';
 }
 const both=ledger26.has(left26)&&ledger26.has(right26);
 function delta(i){const d=b[i]-a[i];return (d>0?'+':d<0?'−':'')+fmt26(Math.abs(d),i)}
 const pct=a[0]?Math.round((b[0]-a[0])*1000/a[0])/10:null;
 let out='<div class="pick26">'+selector('one26',left26)+loc312("<button id=\"swap26\" aria-label=\"Zamień miesiące\">⇄</button>","<button id=\"swap26\" aria-label=\"Swap months\">⇄</button>","<button id=\"swap26\" aria-label=\"Поміняти місяці місцями\">⇄</button>")+selector('two26',right26)+'</div>';
 out+=loc312("<section class=\"sum26\"><small>RÓŻNICA WYPŁAT · BEZ NAPIWKÓW</small>","<section class=\"sum26\"><small>PAY DIFFERENCE · EXCL. TIPS</small>","<section class=\"sum26\"><small>РІЗНИЦЯ ЗАРПЛАТ · БЕЗ ЧАЙОВИХ</small>")+(both?'<strong>'+delta(0)+'</strong><div>'+monthLabel(left26)+' → '+monthLabel(right26)+(pct===null?'':' · '+(pct>0?'+':'')+pct.toLocaleString(loc312("pl-PL","en-GB","uk-UA"))+'%')+'</div>':loc312("<h3>Brak danych do porównania</h3>Wybierz dwa miesiące z wpisami.","<h3>No data to compare</h3>Select two months with entries.","<h3>Немає даних для порівняння</h3>Виберіть два місяці із записами."))+'</section>';
 out+='<section><div class="legend26"><span>'+monthLabel(left26)+'</span><span>'+monthLabel(right26)+'</span></div>';
 for(let i=0;i<4;i++){
 const top=Math.max(a[i],b[i],1);
 out+='<div class="compareRow"><div class="row"><b>'+fields26[i]+'</b><span>'+(both?delta(i):'—')+'</span></div>'+[a,b].map((v,j)=>'<div class="line26"><div><i style="width:'+100*v[i]/top+'%"></i></div><b>'+(ledger26.has(j?right26:left26)?fmt26(v[i],i):loc312("Brak wpisów","No entries","Немає записів"))+'</b></div>').join('')+'</div>';
 }
 $('view26').innerHTML=out+'</section>';
 $('one26').onchange=e=>{left26=e.target.value;drawCompare()};
 $('two26').onchange=e=>{right26=e.target.value;drawCompare()};
 $('swap26').onclick=()=>{[left26,right26]=[right26,left26];drawCompare()};
}
$('statsBtn').onclick=open26;$('calendarBtn').onclick=home26;
