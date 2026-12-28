'use strict';
const $=s=>document.querySelector(s), all=s=>Array.from(document.querySelectorAll(s));
const labels={
 designer:['Visual Communication\nDesigner','Designer della\ncomunicazione visiva','视觉传达设计师'],
 work:['Work','Lavori','作品'],about:['About','Profilo','关于我'],contact:['Contact','Contatti','联系'],
 selected:['Selected Work','Lavori scelti','精选作品'],
 gallery:['Gallery','Galleria','画廊'],index:['Index','Indice','目录'],play:['Playground','Gioco','自由探索'],
 drag:['Drag to rearrange. Tap a print to open it.','Trascina le immagini o toccale per aprirle.','拖动图片自由排布，点一下查看项目。'],
 shuffle:['Shuffle','Mescola','重新摆放'],intro:['I’m Shitong Yan, a visual communication designer based in Xi’an. I work with type, illustration and data, on paper and on screen.','Sono Shitong Yan, designer della comunicazione visiva a Xi’an. Lavoro con tipografia, illustrazione e dati, su carta e su schermo.','我是闫世彤，现居西安的视觉传达设计师。我用文字、插画和数据做设计，从纸上的书刊到屏幕里的互动体验。'],
 study:['I completed my bachelor’s and master’s degrees at the Accademia di Belle Arti di Macerata in Italy. I’m drawn to small, familiar things: the holes in a button, the lettering on a street sign, the shape of an ordinary week.','Ho conseguito i diplomi accademici di primo e secondo livello all’Accademia di Belle Arti di Macerata. Mi incuriosiscono i piccoli dettagli quotidiani, dai fori di un bottone alle lettere di un’insegna.','我的本科和硕士都在意大利马切拉塔美术学院完成。我喜欢从身边的小事出发，观察纽扣上的孔、街边招牌上的字，还有一个普通星期的生活轨迹。'],
 copy:['Copy email','Copia email','复制邮箱'],copied:['Copied','Copiato','已复制'],top:['Back to top','Torna su','回到顶部'],
 close:['Close','Chiudi','关闭'],next:['Next project','Progetto successivo','下一个项目'],prev:['Previous','Precedente','上一张'],more:['Next','Successiva','下一张'],
 visit:['Visit YINIAN','Visita YINIAN','体验一念'],flower:['Change the flower','Cambia il fiore','换一朵花'],zoom:['Enlarge','Ingrandisci','查看大图']
};
const fields={
 editorial:['Editorial design','Design editoriale','编辑设计'],illustration:['Illustration','Illustrazione','插画'],identity:['Visual identity','Identità visiva','视觉识别'],info:['Information design','Design dell’informazione','信息设计'],pack:['Packaging','Packaging','包装设计'],interaction:['Interaction design','Design interattivo','交互设计']
};
const projects=[
 {name:['Tipografia urbana','Tipografia urbana','马切拉塔的城市字体'],type:'editorial',files:['editorial4'],story:['A publication about lettering in Macerata. The cover layers fragments of the title over a blue field, borrowing the crowded rhythm of signs along a street.','Una pubblicazione sui caratteri di Macerata. In copertina, i frammenti del titolo si sovrappongono sul blu e riprendono il ritmo delle insegne in città.','一本关于马切拉塔街头字体的刊物。封面把标题拆开、叠印在钴蓝色上，像是沿着街道望去，一块块招牌交错进入视野。']},
 {name:['Poster Studies','Studi per manifesti','海报与插画习作'],type:'illustration',files:['illu1','illu2','illu','illu3'],story:['Four experiments in making images for print. A portrait built from bands of cyan and pink sits alongside a face drawn in fine black lines, an isometric bedroom and a birthday poster.','Quattro esperimenti per la stampa. Un ritratto in ciano e rosa, un volto a tratto nero, una camera in assonometria e un manifesto di compleanno.','四张插画习作。粉色和青色把一张脸切成几块明暗，另一张脸只用黑线勾勒。其余两张分别尝试了等距视角的卧室和生日海报。']},
 {name:['Panda Data','Panda Data','大熊猫 Panda Data'],type:'info',files:['info2','info3','info4','info5'],story:['An illustrated field guide to the giant panda. Hand-drawn pandas lead the reader from a map of their habitat to diagrams of their daily diet.','Una guida illustrata al panda gigante. I panda disegnati a mano accompagnano il lettore dalle mappe dell’habitat ai grafici sull’alimentazione.','从分布地图到食物图表，我把大熊猫的生活习性编排成一本图解小册子。自己画的熊猫在不同跨页间穿行，把几组数据串在一起。']},
 {name:['Museo del Bottone','Museo del Bottone','纽扣博物馆'],type:'identity',files:['vi4','vi3','vi','vi2','vi1'],story:['The visual identity begins with two small holes in a button. The same circular motif moves across street posters, stationery, tote bags and cups, changing scale with each surface.','Due fori di un bottone sono il punto di partenza dell’identità. Il motivo circolare cambia scala tra manifesti, biglietti, borse e bicchieri.','从纽扣上的两个小孔开始，用圆形建立博物馆的视觉识别。图形在街头海报上放大，到了名片、帆布袋和杯子上又缩回日常的尺度。']},
 {name:['Pu’er Tea','Tè Pu’er','云南普洱茶'],type:'pack',files:['od3','od4','od','od1','od2','od5'],story:['Three teas share a packaging system. Each landscape drawing has its own ink colour, repeated on tins, wrappers, boxes and a gift set.','Tre tè condividono un sistema di confezioni. Ogni paesaggio ha un colore che ritorna sulle lattine, sugli incarti e sulle scatole regalo.','三款茶对应三幅不同的山水纹样。我用橙、青、绿区分系列，把图形延伸到茶罐、茶饼包装与礼盒。']},
 {name:['Weekly Life Report','Weekly Life Report','每周生活报告'],type:'info',files:['info','info1'],story:['A week of personal routines, recorded as charts. Colour links each activity across the panels of a folded report.','Una settimana di abitudini quotidiane raccontata con grafici. Il colore collega le attività tra i pannelli del pieghevole.','将一周的日常活动转化成一份可以展开阅读的报告。相同的颜色在几幅图表中反复出现，让不同时间尺度下的活动可以互相对照。']},
 {name:['I designer intorno a me','I designer intorno a me','身边的设计师'],type:'editorial',files:['editorial2','editorial3'],story:['A visual diary about designers and their small daily rituals. Simple shapes on the cover give way to enlarged halftone images and red annotations on the inside.','Un diario visivo sui piccoli rituali quotidiani dei designer. Alle forme geometriche della copertina seguono immagini retinate e annotazioni rosse.','一本关于设计师日常小习惯的视觉日记。封面用几何图形提示不同主题，内页用放大的网点照片和红色注释安排阅读顺序。']},
 {name:['Rendere visibile l’invisibile','Rendere visibile l’invisibile','让不可见的事物显形'],type:'editorial',files:['editorial','editorial1'],story:['An editorial study in revealing and concealing. A torn edge on the cover reappears across the fold, opening onto a map.','Uno studio editoriale tra ciò che si mostra e ciò che si nasconde. Il bordo strappato della copertina ritorna nella piega, svelando una mappa.','封面上撕开的纸边延伸到书脊与跨页，地图从黑白纸面下露出来。翻页的动作也成为揭开内容的一部分。']},
 {name:['YINIAN · 一念','YINIAN · 一念','一念 YINIAN'],type:'interaction',files:[],story:['A quiet website for writing and sitting still. Touch the lake to make ripples, tap the moon to hide the menus or let a thought drift away with the sound of water.','Uno spazio digitale per scrivere e fermarsi. Tocca il lago per creare increspature, la luna per nascondere i menu o lascia andare un pensiero con il suono dell’acqua.','一个可以停下来写字、静坐的网站。手指掠过湖面会带出细小的水纹，点一下月亮就能隐去菜单。写下心事，也可以让它随水声慢慢消散。']}
];
const langKeys=['en','it','zh'],params=new URLSearchParams(location.search);
let lang=langKeys.indexOf(params.get('lang')||'en'),mode='gallery',active=0,slide=0,layer=1;
if(lang<0)lang=0;
const t=a=>a[lang];
const scene='<span class="lake" aria-hidden="true"><em>一念</em></span>';
const picture=(p,i)=>'<span class="frame p'+i+'">'+(p.files.length?'<img src="../img/'+p.files[0]+'.jpg" alt="" draggable="false" '+(i>1?'loading="lazy"':'')+'>':scene)+'</span>';
function language(n){
 lang=n;document.documentElement.lang=langKeys[n];
 all('[data-t]').forEach(el=>el.textContent=t(labels[el.dataset.t]));
 all('[data-lang]').forEach(el=>el.setAttribute('aria-pressed',el.dataset.lang===langKeys[n]));
 $('#flower').setAttribute('aria-label',t(labels.flower));
 const u=new URL(location.href);if(n===0)u.searchParams.delete('lang');else u.searchParams.set('lang',langKeys[n]);history.replaceState(null,'',u)
 for(const id of ['gallery','index']){
  let area=$('#'+id);area.replaceChildren();
  projects.forEach((p,i)=>{
   const b=document.createElement('button');b.className=id==='gallery'?'card':'line';
   const label='<strong>'+t(p.name)+'</strong><small>'+t(fields[p.type])+'</small>';
   b.innerHTML=picture(p,i)+(id==='gallery'?'<span class="caption">'+label+'</span>':label);
   if(id==='gallery'){
    let plus=document.createElement('span');plus.className='openmark';plus.setAttribute('aria-hidden','true');plus.textContent='+';b.firstChild.append(plus);
    b.onpointermove=e=>{if(e.pointerType!=='mouse')return;let r=b.firstChild.getBoundingClientRect();plus.style.left=Math.min(r.width-34,Math.max(34,e.clientX-r.left))+'px';plus.style.top=Math.min(r.height-34,Math.max(34,e.clientY-r.top))+'px'}
   }
   b.onclick=()=>openProject(i);area.append(b)
  })
 }
 all('.print').forEach((b,i)=>b.setAttribute('aria-label',t(projects[i].name)))
}
all('[data-lang]').forEach(b=>b.onclick=()=>language(langKeys.indexOf(b.dataset.lang)));
function changeMode(m){
 mode=m;
 for(const id of ['gallery','index','play'])$('#'+id).hidden=id!==m;
 all('[data-mode]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.mode===m)));
 if(m==='play'&&!$('.table').childElementCount)arrange(false);
}
all('[data-mode]').forEach(b=>b.onclick=()=>{
 changeMode(b.dataset.mode);
 if($('#work').getBoundingClientRect().top>innerHeight*.38&&mode!=='gallery')$('#work').scrollIntoView()
});
const dialog=$('#project'),viewer=$('#zoom');
const src=name=>'../img/'+name+'.jpg';
function openProject(i){
 const p=projects[i];active=i;
 $('#projectTitle').textContent=t(p.name);$('#discipline').textContent=t(fields[p.type]);$('#story').textContent=t(p.story);
 $('#visit').hidden=!!p.files.length;
 $('#spread').innerHTML=p.files.length?'':scene;
 p.files.forEach((name,j)=>{
  let b=document.createElement('button');b.innerHTML='<img src="'+src(name)+'" alt="'+t(p.name)+' · '+(j+1)+'">';
  b.setAttribute('aria-label',t(labels.zoom)+' '+t(p.name)+' '+(j+1));
  b.onclick=()=>zoom(j);$('#spread').append(b)
 });
 $('.next span').textContent=t(projects[(i+1)%projects.length].name);
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;$('#project .close').focus({preventScroll:true})
}
function zoom(j){
 let p=projects[active],len=p.files.length;slide=(j+len)%len;
 $('#zoom img').src=src(p.files[slide]);$('#zoom img').alt=t(p.name)+' '+(slide+1);
 $('.steps').hidden=len<2;
 $('output').textContent=(slide+1)+' / '+len;
 if(!viewer.open)viewer.showModal()
}
$('.next').onclick=()=>openProject((active+1)%projects.length);
all('.close').forEach(b=>b.onclick=()=>b.closest('dialog').close());
$('.steps button:first-child').onclick=()=>zoom(slide-1);
$('.steps button:last-child').onclick=()=>zoom(slide+1);
viewer.onkeydown=e=>{if(e.key==='ArrowLeft')zoom(slide-1);if(e.key==='ArrowRight')zoom(slide+1)};
let touchStart;
$('#zoom img').ontouchstart=e=>touchStart=e.touches[0].clientX;
$('#zoom img').ontouchend=e=>{let d=e.changedTouches[0].clientX-touchStart;if(Math.abs(d)>48)zoom(slide+(d<0?1:-1))};
const table=$('.table');
function arrange(shuffle){
 let places=innerWidth>720?[[3,9,-9],[34,3,7],[71,7,12],[53,28,-8],[5,50,7],[29,60,-12],[72,57,6],[18,32,-2],[49,58,10]]:[[5,4,-8],[66,2,7],[39,16,9],[7,28,7],[53,37,-5],[13,47,-8],[53,57,11],[6,71,6],[48,76,-7]];
 if(shuffle)for(let i=places.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[places[i],places[j]]=[places[j],places[i]]}
 table.replaceChildren();layer=1;
 projects.forEach((p,i)=>{
  const [x,y,ang]=places[i],b=document.createElement('button');b.className='print';
  b.setAttribute('aria-label',t(p.name));b.innerHTML=picture(p,i);table.append(b);
  b.style.setProperty('--tilt',ang+'deg');
  const move=(a,c)=>{b.style.left=Math.max(0,Math.min(100-b.offsetWidth/table.clientWidth*100,a))+'%';b.style.top=Math.max(0,Math.min(100-b.offsetHeight/table.clientHeight*100,c))+'%'};
  move(x,y);let down=null,dragged=false;
  b.onpointerdown=e=>{if(e.button!==0)return;b.setPointerCapture(e.pointerId);b.style.zIndex=++layer;dragged=false;down=[e.clientX,e.clientY,b.offsetLeft,b.offsetTop]};
  b.onpointermove=e=>{
   if(!down)return;let dx=e.clientX-down[0],dy=e.clientY-down[1];
   if(!dragged&&Math.hypot(dx,dy)<5)return;
   dragged=true;b.classList.add('lift');move((down[2]+dx)/table.clientWidth*100,(down[3]+dy)/table.clientHeight*100)
  };
  b.onpointerup=b.onpointercancel=b.onlostpointercapture=()=>{down=null;b.classList.remove('lift')};
  b.onclick=e=>{if(!dragged||!e.detail)openProject(i)}
 })
}
$('#shuffle').onclick=()=>arrange(true);
matchMedia('(max-width:720px)').addEventListener('change',()=>{if(mode==='play')arrange(false);else table.replaceChildren()});
let turns=0;
const flower=$('#flower'),reduced=matchMedia('(prefers-reduced-motion:reduce)');
flower.onclick=()=>{
 turns++;$('.bloom').style.transform='rotate('+(turns*150)+'deg)';flower.style.color=['#bdeb35','#ff9fbe','#97beff','#ffcf38'][turns%4];
 if(!reduced.matches)$('.eyes').animate([{transform:'scaleY(1)'},{transform:'scaleY(.08)'},{transform:'scaleY(1)'}],{duration:320})
};
document.addEventListener('pointermove',e=>{
 if(reduced.matches||e.pointerType!=='mouse')return;
 let r=flower.getBoundingClientRect();$('.eyes').style.transform='translate('+((e.clientX-r.x)/innerWidth*8)+'px,'+((e.clientY-r.y)/innerHeight*4)+'px)'
});
let timer;
$('#copy').onclick=async()=>{
 try{await navigator.clipboard.writeText($('.email').textContent);$('#copy').textContent=t(labels.copied);clearTimeout(timer);timer=setTimeout(()=>$('#copy').textContent=t(labels.copy),1800)}
 catch{const range=document.createRange();range.selectNodeContents($('.email'));let sel=getSelection();sel.removeAllRanges();sel.addRange(range)}
};
language(lang);changeMode(mode);
