'use strict';
window.Mood51=(()=>{
const T=s=>loc312(...s.split('|')),title=T('Poziom wkurwienia|Rage meter|Рівень злості');
const names=[T('Pękająca szyba|Cracked glass|Тріснуте скло'),T('Szybkowar|Pressure cooker|Скороварка'),T('Ostatni nerw|Last nerve|Останній нерв')];
function glass(n){
 let g='<rect x="36" y="12" width="228" height="166" rx="22" fill="#94dbff12" stroke="#abdfff66"/><path d="M56 89L115 30M57 63L88 32M185 163L244 104" stroke="#ddfaff32" stroke-width="7" stroke-linecap="round"/>';
 for(let i=0;i<Math.ceil(n/10);i++){
 const angle=i*2.4+.11,len=Math.min(1,(n-i*10)/10);
 const xy=(r,shift=0)=>[150+Math.cos(angle+shift)*105*r,95+Math.sin(angle+shift)*76*r].join(' ');
 let d='M150 95';for(let j=1;j<=6;j++)d+=' L'+xy(j/6*len,.1*Math.sin(i+j*3.4));
 g+='<path d="'+d+' M'+xy(.5*len,.1*Math.sin(i+10.2))+' L'+xy(.62*len,.23)+' L'+xy(.82*len,.3)+'" stroke="#bbfaff" stroke-width="1.7" fill="none"/>'
 }
 return g+(n?'<circle cx="150" cy="95" r="6" fill="white"/>':'')
}
function art(i,n){
 const v=Math.min(100,n);
 const svg=x=>'<svg aria-hidden="true" viewBox="0 0 300 192">'+x+'</svg>';
 if(!i)return svg(glass(v));
if(i===1)return svg('<defs><clipPath id="potClip51"><path d="M68 69H232V139Q232 173 198 173H102Q68 173 68 139Z"/></clipPath></defs><g stroke="#ffbcae" stroke-width="6" stroke-linecap="round" fill="none"><path d="M68 91H43Q27 90 31 76H67 M232 91H257Q273 90 269 76H233"/><g class="lid51" transform="translate(0 '+(v===100?-11:0)+')"><path d="M58 62H242M68 60Q150 20 232 60M131 42V32H169V42"/></g>'+(v===100?'<path d="M100 32q-14 -7 0 -20M200 32q14 -7 0 -20M150 12V1"></path>':'')+'</g><g clip-path="url(#potClip51)"><rect x="68" y="69" width="164" height="105" fill="#583143"/><rect x="68" y="'+(174-v*1.05)+'" width="164" height="106" fill="#dc394e"/><path d="M85 88h13m-13 16h9m-9 16h13m-13 16h9" stroke="#ffc2a6" stroke-width="3"/></g>');
 return '<span class="face51">'+['😇','🙂','😐','😒','😤','🤬'][Math.floor(v/20)]+'</span>'
}
function build(parent,style,get,set,history){
 const make=(tag,cls,txt='')=>{const el=document.createElement(tag);el.className=cls;el.textContent=txt;return el};
 const panel=make('button','tap51 look51'+style),head=make('span','line51'),stage=make('span','stage51'),amount=make('strong',''),bar=make('span','meter51'),fill=make('span',''),status=make('span','status51'),foot=make('div','line51 foot51'),count=make('span',''),undo=make('button','','↶ '+T('Cofnij|Undo|Скасувати'));
 panel.type=undo.type='button';
 head.append(make('b','',title),amount);bar.append(fill);
 panel.append(head,stage,bar,status,make('span','hint51',T('Dotknij gdziekolwiek  ·  +1%|Tap anywhere  ·  +1%|Торкнися будь-де  ·  +1%')));
 foot.append(count,undo);parent.replaceChildren(panel,foot);
 if(history){const h=make('button','',T('Historia|History|Історія'));h.type='button';h.onclick=history;foot.append(h)}
 function paint(){
 const n=get(),v=Math.min(100,n);
 stage.innerHTML=art(style,v);amount.textContent=v+'%';fill.style.width=v+'%';
 count.textContent=T('Dziś|Today|Сьогодні')+' · '+n;undo.disabled=n===0;
 status.textContent=v===100?[T('Poszła szyba!|Shattered!|Скло тріснуло!'),T('Para poszła!|Steam released!|Пара пішла!'),T('Ostatni nerw poległ.|Last nerve gone.|Останній нерв здав.')][style]:[T('Pełen luz|All good|Повний спокій'),T('Jeszcze się uśmiecham|Still smiling|Ще усміхаюсь'),T('Liczę do dziesięciu|Counting to ten|Рахую до десяти'),T('Zaraz mnie trafi|About to lose it|Зараз вибухну'),T('Jeszcze tylko jedno…|One more thing…|Ще одне…')][Math.floor(v/20)];
 panel.setAttribute('aria-label',title+' '+v+'% · +1')
 }
 let anim;
 panel.onclick=e=>{
 const n=get()+1;set(n);paint();
 if(matchMedia('(prefers-reduced-motion: reduce)').matches||document.body.dataset.motion==='0')return;
 const rect=panel.getBoundingClientRect(),wave=make('span','wave51');
 wave.style.left=(e.detail?e.clientX-rect.left:rect.width/2)+'px';wave.style.top=(e.detail?e.clientY-rect.top:rect.height/2)+'px';panel.append(wave);
 setTimeout(()=>wave.remove(),440);
 anim?.cancel();anim=panel.animate(n>=80?[{transform:'scale(.978)'},{transform:'translateX(3px)'},{transform:'translateX(-2px)'},{transform:'none'}]:[{transform:'scale(.985)'},{transform:'none'}],190);
 if(style===1)stage.querySelector('.lid51').animate([{translate:'0 0'},{translate:'0 -'+(n===100?16:n>=80?7:2)+'px'},{translate:'0 0'}],310);
 else stage.animate([{transform:'scale(1)'},{transform:style===2?'scale(1.11) rotate(-5deg)':'scale(1.035)'},{transform:'none'}],210);
 if(n===100)for(let j=0;j<14;j++){
 const shard=make('span','pop51');panel.append(shard);
 const angle=2*Math.PI*j/14;
 shard.animate([{transform:'translate(0,0)',opacity:1},{transform:'translate('+Math.cos(angle)*126+'px,'+Math.sin(angle)*100+'px) rotate(150deg)',opacity:0}],610);
 setTimeout(()=>shard.remove(),650)
 }
 };
 undo.onclick=()=>{set(Math.max(0,get()-1));paint()};paint();return paint
}
function options(row,a,update){
 const l=document.createElement('label'),x=document.createElement('input'),s=document.createElement('select');
 l.className='check40';x.type='checkbox';x.id='moodOn51';x.checked=!!a.w.mood51?.on;
 names.forEach((v,i)=>s.add(new Option(v,i)));s.id='moodStyle51';s.setAttribute('aria-label',title);
 s.value=String(a.w.mood51?.style??1);s.hidden=!x.checked;
 x.onchange=s.onchange=()=>{a.w.mood51={on:x.checked,style:+s.value};s.hidden=!x.checked;update()};
 l.append(document.createTextNode(title),x);row.append(l,s)
}
let card,stamp='',refresh,timeout;
function mount(){
 const conf=state.look.work30?.mood51;clearTimeout(timeout);
 if(!conf?.on){card?.remove();stamp='';return}
 const now=new Date(),date=iso(now),key=localName+accountSuffix()+':mood51:',id=key+date;
 const next=new Date(+now);next.setHours(24,0,0,50);timeout=setTimeout(mount,+next-now);
 const style=[0,1,2].includes(conf.style)?conf.style:1;
 if(stamp!==id+style){
 stamp=id+style;card?.remove();card=document.createElement('section');card.id='mood51';
 let fallback=0;
 function get(){try{return Math.max(0,Number(localStorage.getItem(id))||0)}catch{return fallback}}
 function set(n){fallback=n;try{localStorage.setItem(id,n)}catch{}}
 function history(){
 const d=document.createElement('dialog'),b=document.createElement('button');b.textContent=T('Zamknij|Close|Закрити');b.onclick=()=>d.close();
 d.onclose=()=>d.remove();d.append(b);
 const info=document.createElement('p');info.textContent=T('Kliknięcia na tym urządzeniu|Taps on this device|Натискання на цьому пристрої');d.append(info);
 try{for(const k of Object.keys(localStorage).filter(k=>k.startsWith(key)&&validDate(k.slice(key.length))).sort().reverse()){const p=document.createElement('p');p.textContent=dateLabel(k.slice(key.length))+' · '+Number(localStorage.getItem(k));d.append(p)}}catch{}
 document.body.append(d);d.showModal()
 }
 refresh=build(card,style,get,set,history)
 }
 if(!card.isConnected){$('cards').append(card);window.Hub60?.place62()}refresh()
}
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&stamp)mount()});
window.addEventListener('storage',e=>{if(stamp&&e.key?.includes(':mood51:'))mount()});
return {mount,options,title,names,build}
})();
