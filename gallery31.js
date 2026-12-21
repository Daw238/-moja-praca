const G31=(()=>{
 const local=s=>s.includes('|')?loc312(...s.split('|')):s;
 const categories=[
 ['Góry|Mountains|Гори',15,76,77],['Miasta|Cities|Міста',38,42,78],['Kosmos|Space|Космос',16,79,80],
 ['Ogrody|Gardens|Сади',27,81,82],['Dzikie zwierzęta|Wildlife|Дикі тварини',10,83,84],['Polarny świat|Polar world|Полярний світ',6,85,86],
 ['Morze|Sea|Море',87,88,89],['Motoryzacja|Motorsport & cars|Авто',90,91,92],['Fantasy|Fantasy|Фентезі',93,94,95],
 ['Sport|Sports|Спорт',96,97,98],['Retro|Retro|Ретро',99,100,101],['Święta|Holidays|Свята',102,103,104],
 ['Kawaii|Kawaii|Кавай',1,105,106],['Komiksy|Comics|Комікси',107,108,112],['Anime|Anime|Аніме',109,110,111]
 ].map(([s,...ids])=>[local(s),ids]).sort(([a],[b])=>a.localeCompare(b,appLang312));
 const group=id=>categories.findIndex(([,ids])=>ids.includes(id));
 const names=[
 'Matterhorn','Alpejska chata|Alpine cabin|Альпійська хатина','Tokio|Tokyo|Токіо',
 'Saturn|Saturn|Сатурн','Na orbicie|In orbit|На орбіті','Prowansja|Provence|Прованс',
 'Słoneczniki|Sunflowers|Соняшники','Tygrys|Tiger|Тигр','Lis|Fox|Лис',
 'Lodowiec|Glacier|Льодовик','Niedźwiedź polarny|Polar bear|Білий ведмідь','Latarnia|Lighthouse|Маяк',
 'Pod żaglami|Under sail|Під вітрилами','Wieloryb|Whale|Кит','Czarne kombi|Black estate|Чорний універсал',
 'Czerwony bolid|Red racer|Червоний болід','Neon GT','Smoczy ogień|Dragon fire|Вогонь дракона',
 'Podniebny zamek|Sky castle|Небесний замок','Leśna wróżka|Forest fairy|Лісова фея','Koszykówka|Basketball|Баскетбол',
 'Pod reflektorami|Floodlights|Прожектори','MTB','Mixtape',
 'Winyl|Vinyl|Вініл','Arcade','Choinka|Christmas tree|Ялинка',
 'Halloween','Nowy Rok|New Year|Новий рік','Shiba Inu',
 'Panda|Panda|Панда','Astra','Tytan|Titan|Титан',
 'Samuraj|Samurai|Самурай','Mecha','Kitsune','Spider-Man'];
 const colors='ffb797 bbe589 ff96c6 ddb1ff 82cdff e7b1ff ffdb6d ffb76c ffc08a 95d7ff bcdeff ffc875 ffb156 6feaff ffad90 ff8181 62eaff ffac86 eda7fc b1f198 ffaf69 c3e992 ffad80 f39bff ffb082 93dfff ffb99b ff9d60 ffd27c ffa7a1 b7de8a ffd77a 76caff ff9986 a7bcff ffb7d1 ff8585'.split(' ');
 names.forEach((s,j)=>{
 const base=['131635','0c2432','24132d','231336','0a2033','2e1936','123134','221717','10251e','0f2141','122441','0e1e30','28162a','062639','191727','230e1d','10162b','270f27','191433','0c241a','271129','0b202e','271329','230e33','241123','101032','121a36','210e22','17142f','49232b','162b24','242131','0b182c','301626','111932','142037','0a1435'][j];
 themes.push([local(s),'#'+colors[j],'#'+base,'#'+base,'#'+colors[j],'#'+base])
 });
 const effects='snow firefly rain stars stars pollen pollen haze firefly snow snow beacon waves bubbles beam speed rain ember stars firefly beam beam speed neon neon neon snow ember sparkle petal leaf sparkle electric petal electric petal'.split(' ');
 function art(id,format){
 const kind=effects[id-76];
 const fx=!kind?'':'<div class="air31 '+kind+'">'+Array.from({length:['beacon','beam','neon','haze','electric'].includes(kind)?1:kind==='waves'?7:14},(_,j)=>{
 const x=(j*37+id*13)%100,y=(j*47+id*7)%95;
 return '<i style="left:'+x+'%;top:'+(kind==='waves'?65+y*.35:y)+'%;--lag:-'+((j+id)*.71%6).toFixed(2)+'s;--d:'+(3+(j%6)*.67)+'s;--sz31:'+(2+j%4)+'px"></i>'
 }).join('')+'</div>';
 const src=id===112?'spider31.svg':'g'+id+'.webp';
 return '<div class="scene still31" style="background:center / cover no-repeat url('+src+');background-position:'+(format==='wall'?'78%':'62%')+' 44%">'+fx+'</div>'
 }
 return {group,categories,active:i=>group(i)>=0,art}
})();
