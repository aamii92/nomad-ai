export const lessons=[
 ['Айлд зочлох|Visiting a ger','Эзний урилгыг хүлээх|Wait to be invited','Босгыг давж орох|Step over the threshold','Мэндлээд суух газраа асуух|Greet the family and ask where to sit','Айл бүрийн дэг өөр. Эзний зааврыг дагаарай.|Each household has its own customs. Follow your host.'],
 ['Сүүтэй цай|Milk tea','Ус буцалгах|Bring water to a boil','Цайгаа идээшүүлэх|Steep the tea','Сүү нэмж самрах|Add milk and ladle the tea','Энэ бол нэг жишээ. Давс, орц нь нутаг бүрд өөр.|This is one version. Salt and ingredients vary by region.'],
 ['Хонинд явах|Herding sheep','Сүргээ тоолох|Count the flock','Малчинтай бэлчээрээ сонгох|Choose pasture with the herder','Хотонд ирээд дахин тоолох|Count again at the pen','Хоцорсон хонь байгаа эсэхийг өглөө, оройн тоогоор тулгаарай.|Compare both counts to spot a missing sheep.'],
 ['Хээ оёх|Stitch a motif','Даавуун дээрээ хээгээ буулгах|Trace the motif on fabric','Зүүндээ утас сүвлэх|Thread the needle','Хээгээ дагуулж оёх|Stitch along the outline','Жигд зайтай хатгавал хээ цэвэрхэн гардаг.|Even spacing makes a neat outline.'],
 ['Эсгий хийх|Felt making','Ноосоо савж сэвсийлгэх|Loosen the wool','Үе үеэр зөрүүлж зулж тавих|Lay crossing layers','Чийглэж өнхрүүлэх|Dampen and roll','Ширхэгүүд нь хоорондоо барьцалдаж эсгий болдог.|The fibres interlock to form felt.'],
 ['Ааруул тавих|Making aaruul','Аарцаа шүүх|Strain the curds','Шахаж хэвлэх|Press into shapes','Зүсэж хатаах|Slice and dry','Чийг нь багассанаар ааруул удаан хадгалагдана.|Drying helps the curds keep longer.'],
 ['Нүүдэл|Moving camp','Буух газраа тохирох|Agree on the next camp','Гэрээ буулгаж ачаалах|Dismantle and pack the ger','Бууцаа цэвэрлэж шалгах|Check and clean the campsite','Шинэ бууц сонгохдоо ус, бэлчээрийг хамтад нь бодно.|Water and pasture both matter when choosing a camp.'],
 ['Байгаль ажиглах|Reading the landscape','Тэнгэр, салхиа ажиглах|Observe clouds and wind','Цаг агаарын мэдээтэй тулгах|Compare with the forecast','Явах эсэхээ шийдэх|Decide whether to set out','Нутгийн ажиглалтыг мэдээтэй хамтатгаж хэрэглээрэй.|Combine local observations with the forecast.'],
 ['Аман өв|Oral heritage','Ярилцах зөвшөөрөл авах|Ask to interview the storyteller','Түүхийг нь таслалгүй сонсох|Listen without interrupting','Тэмдэглэлээ ярьсан хүнээр нягтлуулах|Check your notes with the speaker','Хуваалцахаас өмнө тусад нь зөвшөөрөл авна.|Ask separately before sharing a story.'],
 ['Гэр барих|Raising a ger','Ханаа дэлгэж хаалгатай холбох|Join the lattice walls to the door','Тооноо өргөж унь өлгөх|Raise the crown and fit rafters','Эсгий бүрээсээ тавих|Fit the felt covers','Энэ бол гэрийн бүтцийг таних хялбарчилсан дараалал.|A simplified sequence for understanding a ger.'],
 ['Урлангийн өдөр|At the workshop','Урлаачтай загвараа тохирох|Agree on a design','Материалаа хэмжиж тэмдэглэх|Measure and mark the material','Урлаачтай хамт бүтээлээ урлах|Make the piece with the artisan','Хээний утга, хэрэглэх хүрээг урлаачаас лавлаарай.|Ask what the motif means and where it belongs.'],
 ['Өвийн дурсгал|Heritage walk','Хамгаалалтын дэгтэй танилцах|Read the site rules','Зөвшөөрсөн замаар үзэх|Stay on the marked trail','Дурсгалыг хэвээр үлдээж буцах|Leave everything in place','Хадны бичээсийг хүрэлгүй ажиглаарай.|Observe inscriptions without touching them.']
,
 ['Айраг бүлэх|Churning airag','Саалийг шүүх|Strain the mare’s milk','Хөрөнгөтэй хөхүүрт хийх|Pour into a bag with starter','Бүлүүрээр жигд бүлэх|Churn steadily','Бүлэх нь исэлтийг жигд явуулахад тусалдаг.|Churning helps fermentation proceed evenly.'],
 ['Зоогийн ёс|Sharing a meal','Гараа угаах|Wash your hands','Эзний урилгаар ширээнд суух|Join the table when invited','Зоогийн дараа талархах|Thank your host after the meal','Идэж болохгүй зүйлээ эзэндээ урьдчилж хэлээрэй.|Tell your host about dietary restrictions in advance.'],
 ['Тариалан|Growing crops','Хөрсөө бэлтгэх|Prepare the soil','Үрээ суулгах|Sow the seeds','Соёололтыг ажиглах|Watch for seedlings','Тариалах хугацаа нутгийн уур амьсгалаас хамаарна.|Planting dates depend on local climate.'],
 ['Утас ээрэх|Spinning yarn','Ширхэгийг самнах|Comb the fibres','Жигд сунгаж эрчлэх|Draw and twist evenly','Утсаа ороох|Wind the yarn','Эрч нь ширхэгүүдийг хамтад нь барьдаг.|Twisting holds the fibres together.']
];
let en=false,done=[],stage,dialog,rail,pins,rotate;
try{const saved=JSON.parse(localStorage.getItem('nexus-camp-v1'));if(Array.isArray(saved))done=lessons.map((_,i)=>i).filter(i=>saved.includes(i))}catch{}
const t=s=>s.split('|')[+en];
function node(tag,text='',cls=''){
 const n=document.createElement(tag);n.className=cls;n.textContent=text;return n;
}
function btn(text,fn,cls=''){
 const b=node('button',text,cls);b.type='button';b.onclick=fn;return b;
}
export function topic(e,i){
 if(i!==undefined)return [0,5,4,6,7][i];
 const s=e.title;
 if(e.id==='bu-airag')return 12;
 if(['bo-food','dd-buryat'].includes(e.id))return 13;
 if(/тариалан/.test(s))return 14;
 if(/ээрэх|ноосон|Ноосон|Ноолуур/.test(s))return 15;
 if(/оёдол|хатгам/.test(s))return 3;
 if(/эсгий|ноос|Ноос/.test(s))return 4;
 if(/гэрийн бүтэц|Гэрийн жижиг/.test(s))return 9;
 if(/зоч|цайны ёс/.test(s))return 0;
 if(/Үе дамжсан/.test(s))return 8;
 if(/амны|түүх|хийд|Хархорум|Шилийн|чулуу/.test(s))return 11;
 if(/дууны|хууч|аман|Бүргэд/.test(s))return 8;
 if(/нүүдэл/.test(s))return 6;
 if(/бэлчээр|маллах|Тэмээчин/.test(s))return 2;
 if(e.type==='food')return /цагаан идээ|сүүн идээ/.test(s)?5:1;
 return e.type==='craft'?10:7;
}
export function practice(e,i){
 const id=topic(e,i);
 return btn(t('Дасгал · |Practice · ')+t(lessons[id][0]),()=>play(id,i===undefined?(en?e.titleEn:e.title):''),'lesson-link');
}
function progress(){
 const start=document.querySelector('.hero-actions button');start.textContent=(done.length&&done.length<lessons.length?t('Үргэлжлүүлэх|Continue'):t('Тоглож сурах|Play & learn'))+' →';
 rail.replaceChildren(node('strong',t('Малчны нэг өдөр|A herder’s day')+'   '+done.length+'/'+lessons.length));
 for(const [i,l] of lessons.entries())rail.append(btn((done.includes(i)?'✓ ':String(i+1).padStart(2,'0')+'  ')+t(l[0]),()=>play(i),done.includes(i)?'earned':''));
}
export function camp(lang){
 en=lang==='en';
 const hero=document.querySelector('.hero');
 if(!stage){
   stage=node('div','','valley');hero.prepend(stage);
   pins=[0,2].map(i=>btn('',()=>play(i),'camp-pin'));
   pins.forEach(p=>p.hidden=true);stage.append(...pins);
   rail=node('div','','chapters');hero.after(rail);
   dialog=node('dialog','','learn');dialog.setAttribute('aria-labelledby','lessonTitle');document.body.append(dialog);
   import('./valley.mjs').then(({landscape})=>{
     landscape(stage,pins,t('Эргүүлэх|Rotate'));rotate=stage.querySelector('.orbit');stage.classList.add('ready');
   }).catch(()=>{stage.remove();hero.querySelector('.hero-content>p:not(.eyebrow)').textContent=t('Доорх дасгалуудаас сонгож тоглоорой.|Select a lesson below to play.');});
 }
 hero.querySelector('h1').innerHTML=t('Нүүдэлчний <em>нэг өдөр</em>|A day on <em>the steppe</em>');
 hero.querySelector('.hero-content>p:not(.eyebrow)').textContent=t('Гэрийн хаалгыг нээж зочлоорой. Эсвэл хонио тууж хотлуулъя.|Step inside a ger or guide the flock home.');
 if(!stage.isConnected)hero.querySelector('.hero-content>p:not(.eyebrow)').textContent=t('Доорх дасгалуудаас сонгож тоглоорой.|Select a lesson below to play.');
 if(rotate)rotate.textContent='⟳ '+t('Эргүүлэх|Rotate');
 pins[0].textContent=t('＋ Гэрт орох|＋ Visit ger');pins[1].textContent=t('＋ Хонинд явах|＋ Herd sheep');
 const actions=hero.querySelector('.hero-actions');
 const start=btn('',()=>play(Math.max(0,lessons.findIndex((_,i)=>!done.includes(i)))),'btn primary');
 const trips=node('a',t('21 аймаг ↗|21 provinces ↗'),'btn glass');trips.href='#experiences';
 const learn=node('a',t('Монгол ахуй · 3D|3D lessons'),'btn glass');learn.href='/learn.html';actions.replaceChildren(start,trips,learn);progress();
}
function play(id,context=''){
 if(id===0||id===2){
   dialog.classList.add('live');
   dialog.setAttribute('aria-label',t(lessons[id][0]));
   dialog.removeAttribute('aria-labelledby');
   const root=node('div','','world');
   const close=btn('×',()=>dialog.close(),'leave');
   close.setAttribute('aria-label',t('Хаах|Close'));
   dialog.replaceChildren(root,close);
   if(!dialog.open)dialog.showModal();
   document.body.classList.add('playing');
   let dispose;
   function restore(){
     dispose?.();
     dialog.classList.remove('live');document.body.classList.remove('playing');
     dialog.setAttribute('aria-labelledby','lessonTitle');dialog.removeAttribute('aria-label');
     dialog.removeEventListener('close',restore);
   }
   dialog.addEventListener('close',restore);
   import('./live.mjs').then(({live})=>{
     if(dialog.open&&root.isConnected)dispose=live(root,id===2,t,()=>{
       restore();
       dialog.replaceChildren(close,header,title,meter,prompt,area,status);finish();
     });
   }).catch(()=>{root.textContent=t('3D орчин ачаалсангүй. WebGL идэвхтэй хөтчөөр нээнэ үү.|Please enable WebGL to explore the 3D scene.');});
 }

 let current=1;
 const l=lessons[id],title=node('h2',t(l[0])),status=node('p','','feedback'),area=node('div','','options');
 title.id='lessonTitle';status.setAttribute('role','status');
 const header=node('small',(context?context+' · ':'')+t('ДАСГАЛ |LESSON ')+(id+1)+' / '+lessons.length);
 const prompt=node('p'),meter=node('progress');meter.max=4;meter.value=0;
 if(id===0||id===2)return;
 dialog.replaceChildren(btn('×',()=>dialog.close(),'leave'),header,title,meter,prompt,area,status);
 dialog.firstChild.setAttribute('aria-label',t('Хаах|Close'));
 if(!dialog.open)dialog.showModal();
 dialog.scrollTop=0;
 function finish(){
   if(!done.includes(id))done.push(id);
   let saved=true;try{localStorage.setItem('nexus-camp-v1',JSON.stringify(done))}catch{saved=false}
   progress();meter.value=4;
   prompt.textContent='✓ '+t('Амжилттай дууслаа!|Lesson complete!')+'  '+done.length+'/'+lessons.length;
   status.textContent=t(l[4])+(saved?'':t(' Ахиц хадгалагдсангүй.| Progress could not be saved.'));
   const next=lessons.findIndex((_,i)=>i>id&&!done.includes(i));
   const n=id===0&&!done.includes(2)?2:next<0?lessons.findIndex((_,i)=>!done.includes(i)):next;
   area.replaceChildren(btn(n<0?t('Хот айлдаа буцах|Return to camp'):t('Дараах дасгал · |Next · ')+t(lessons[n][0]),()=>n<0?dialog.close():play(n),'btn primary'),btn(t('Дахин тоглох|Play again'),()=>play(id,context)));
   area.firstChild.focus();
 }
 function challenge(){
   prompt.textContent=t('Дугаарын дагуу хатгаж хээгээ гүйцээгээрэй.|Stitch through the numbers in order.');
   area.replaceChildren();status.textContent='';
   const board=node('div','','stitch');area.append(board);
     const pts=[[12,50],[31,19],[50,50],[69,81],[88,50],[69,19],[50,28],[31,81],[12,77]];
     let k=0;
     const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
     svg.setAttribute('viewBox','0 0 100 100');svg.setAttribute('preserveAspectRatio','none');
     const thread=document.createElementNS(svg.namespaceURI,'polyline');svg.append(thread);board.append(svg);
     pts.forEach(([x,y],i)=>{
       const b=btn(i+1,()=>{
         if(i!==k){status.textContent=t('Дараагийн хатгалт |Next stitch ')+(k+1);return}
         k++;b.disabled=true;b.textContent='✓';thread.setAttribute('points',pts.slice(0,k).join(' '));
         status.textContent=k+' / '+pts.length;
         if(k===pts.length)area.append(btn(t('Утсаа бэхлэх|Tie off the thread'),finish,'btn primary'));
       });b.style.left=x+'%';b.style.top=y+'%';board.append(b);
     });
 }
 if(id===3){challenge();return}
 const order=[[2,3,1],[3,1,2],[3,2,1],[2,1,3]][Math.floor(Math.random()*4)];

 prompt.textContent=t('Энэ жишээнд юуны өмнө юу хийх вэ? Үйлдлүүдийг дарааллаар сонгоорой.|Choose the actions in order. What comes first?');
 for(const i of order){
   const b=btn(t(l[i]),()=>{
     if(i!==current){status.textContent=t('Арай болоогүй. Эхлээд |Not yet. First try “')+t(l[current])+(en?'”.':' хэрэгтэй.');return}
     b.disabled=true;b.textContent='✓ '+current+' · '+t(l[i]);meter.value=current++;
     prompt.textContent=t('Одоо яах вэ?|What comes next?');status.textContent=t('Зөв!|Correct!');
     if(current===4)finish();
   });area.append(b);
 }
}
