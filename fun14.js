'use strict';
(()=>{
 const T=loc312;
 const el=(tag,text='',id='')=>{const x=document.createElement(tag);x.textContent=text;if(id)x.id=id;return x};
 const btn=(text,id,fn)=>{const x=el('button',text,id);x.type='button';x.onclick=fn;return x};
 const strip=el('div','','fun14'),key='fajranto:fun14:'+localName;
 const toilet=T('🚽 Posiedzenie','🚽 Toilet timer','🚽 Засідання');
 const wc=btn(toilet,'wc14',openTimer);strip.append(wc);$('cards').after(strip);
 const check=el('input');check.type='checkbox';
 try{strip.hidden=localStorage.getItem(key)==='off'}catch{}
 check.checked=!strip.hidden;
 window.Timer21={visible:()=>!strip.hidden,apply(v){if(v===!strip.hidden)return;check.checked=v;check.onchange()}};
 check.onchange=()=>{strip.hidden=!check.checked;if(strip.hidden)reset();try{localStorage.setItem(key,strip.hidden?'off':'on')}catch{}};
 const box=el('dialog','','timer14'),head=el('div'),title=el('b',T('Posiedzenie zarządu','Board meeting','Засідання правління'));
 head.className='row';const close=btn('×','close14',()=>box.close());close.setAttribute('aria-label',T('Zamknij','Close','Закрити'));title.id='title14';box.setAttribute('aria-labelledby',title.id);head.append(title,close);
 const face=el('div','','face14'),icon=el('span','🧻'),time=el('div','00:00:00','time14'),sum=el('strong','','sum14'),quip=el('div','','quip14');
 icon.setAttribute('aria-hidden','true');face.append(icon,time,sum,quip);
 const field=el('label',T('Stawka do zabawy (zł/h)','Just-for-fun rate (PLN/h)','Ставка для розваги (зл/год)')),rate=el('input','','rate14');
 rate.inputMode='decimal';rate.type='text';rate.placeholder='0,00';rate.autocomplete='off';field.append(rate);
 const error=el('div','','err14');error.setAttribute('role','alert');
 const controls=el('div','','actions14'),start=btn('Start','start14',run),clear=btn(T('Wyzeruj','Reset','Скинути'),'clear14',reset);
 start.className='primary';controls.append(start,clear);
 const info=el('p',T('Tylko dla zabawy. Czas i kwota nie trafiają do historii, wypłaty ani osiągnięć.','Just for fun. Time and money stay out of your history, pay and achievements.','Лише для розваги. Час і сума не впливають на історію, виплату чи досягнення.'));
 const note=el('small',T('Stoper działa po schowaniu okna. Odświeżenie aplikacji zeruje wynik.','The timer keeps running when minimized. Reloading resets it.','Таймер працює після згортання. Перезавантаження скидає результат.'));
 box.append(head,face,field,error,controls,info,note);document.body.append(box);
 let since=null,elapsed=0,cents=0,timer;
 const elapsedNow=()=>elapsed+(since===null?0:Math.max(0,Date.now()-since));
 function draw(){
  const ms=elapsedNow(),s=Math.floor(ms/1000),running=since!==null;
  const stamp=[Math.floor(s/3600),Math.floor(s/60)%60,s%60].map(pad).join(':');
  time.textContent=stamp;sum.textContent=money(Math.round(cents*ms/3600000));
  wc.textContent=running?'🚽 '+stamp:toilet;
  quip.textContent=running?(s<60?T('Trwają obrady…','In session…','Триває засідання…'):s<300?T('Papierologia w toku…','Paperwork in progress…','Паперова робота триває…'):T('Zarząd prosi o przerwę.','The board requests a break.','Правління просить перерву.')):elapsed?T('Uchwała spłukana.','Motion flushed.','Рішення змито.'):T('Tron czeka.','Your throne awaits.','Трон чекає.');
 }
 function refresh(){
  clearInterval(timer);const running=since!==null;
  rate.disabled=running||elapsed>0;clear.disabled=!running&&!elapsed;
  start.textContent=running?T('Zakończ','Stop','Завершити'):elapsed?T('Wznów','Resume','Продовжити'):T('Start','Start','Старт');
  box.classList.toggle('running14',running);draw();
  if(running&&!document.hidden)timer=setInterval(draw,box.open?200:1000)
 }
 function reset(){elapsed=0;since=null;cents=0;error.textContent='';refresh()}
 function run(){
  if(since!==null){elapsed=elapsedNow();since=null}
  else{
   if(!elapsed){
    const val=rate.value.trim().replace(',','.');
    if(!/^\d{1,5}([.]\d{1,2})?$/.test(val)||Number(val)<=0){
     error.textContent=T('Podaj dodatnią stawkę, np. 30,50.','Enter a positive rate, e.g. 30.50.','Введіть додатну ставку, наприклад 30,50.');rate.focus();return
    }
    cents=Math.round(Number(val)*100)
   }
   since=Date.now();error.textContent=''
  }
  refresh()
 }
 function openTimer(){
  if(masked){alert(T('Odkryj kwoty ikoną oka, aby zobaczyć stawkę i wynik.','Use the eye icon to show amounts first.','Спершу покажіть суми за допомогою значка ока.'));return}
  if(!rate.value&&state.rate)rate.value=String(state.rate/100).replace('.',appLang312==='en'?'.':',');
  box.showModal();refresh()
 }
 box.addEventListener('close',refresh);
 document.addEventListener('visibilitychange',refresh);
})();
