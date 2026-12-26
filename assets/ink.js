(()=>{
'use strict';
const $=id=>document.getElementById(id),html=document.documentElement,ar=html.lang==='ar',L=(en,arabic)=>ar?arabic:en;
const reduced=matchMedia('(prefers-reduced-motion:reduce)'),guide=$('guide');
const route=$('route'),plane=document.querySelector('.plane');
let flight;
const clamp=n=>Math.min(1,Math.max(0,n)),ease=n=>n*n*(3-2*n);
function fly(){
 cancelAnimationFrame(flight);
 if(reduced.matches){route.style.strokeDasharray='6 8';plane.setAttribute('transform','translate(408 55) rotate(-22)');return}
 const total=route.getTotalLength(),start=performance.now();
 function move(time){
  const pos=ease(clamp((time-start)/2400)),distance=pos*total;
  const a=route.getPointAtLength(distance),b=route.getPointAtLength(Math.max(0,distance-2)),degrees=Math.atan2(a.y-b.y,a.x-b.x)*180/Math.PI;
  plane.setAttribute('transform','translate('+a.x+' '+a.y+') rotate('+(degrees+4)+')');
  route.style.strokeDasharray='6 8 '.repeat(Math.floor(distance/14))+'0 999';
  if(pos<1)flight=requestAnimationFrame(move)
 }
 move(start)
}
// A deep link may open below the illustration. Start it when it is seen.
if ('IntersectionObserver' in window) {
  const flightObserver=new IntersectionObserver(([entry])=>{
    if(entry.isIntersecting)fly();
    else cancelAnimationFrame(flight);
  });
  flightObserver.observe(document.querySelector('.flight'));
} else fly();
reduced.addEventListener('change',fly);
// All letters share a grid cell so swapping sheets never moves the controls.
const desk=document.querySelector('.desk'),mail=desk.querySelector('.mail'),filters=[...desk.parentElement.querySelectorAll('[data-filter]')],rows=[...desk.querySelectorAll('.letter')],counter=desk.querySelector('.count');
const directory=$('directory'),choices=[...directory.querySelectorAll('[data-which]')];
let shown=rows[0],wanted=shown,group=rows,serial=0,motion=null,revealed=false;
const identity='translate3d(0,0,0) rotate(-.85deg)';
function update(){
 counter.textContent=String(group.indexOf(shown)+1).padStart(2,'0')+' / '+String(group.length).padStart(2,'0');
 $('currentTitle').textContent=shown.getAttribute('aria-label')+' · '+counter.textContent;
 choices.forEach((c,i)=>c.setAttribute('aria-current',String(rows[i]===shown)))
}
let extras=[];
function animateEnvelope(frames,ms){
 for(const el of mail.querySelectorAll('.lining,.pocket,.envBack')){
  extras.push(el.animate(frames,{duration:ms,easing:'ease-in-out'}))
 }
}
function pull(el,sign,first){
 const time=first?1750:1390;
 extras.push(mail.querySelector('.spare').animate([
    {transform:'translateY(2%) rotate(1deg)'},
    {transform:'translateY(-8%) rotate(-.8deg)',offset:.46},
    {transform:'rotate(1deg)'}
 ],{duration:time,easing:'ease-in-out'}));
 const frames=[
  {transform:'translate3d(0,98%,0) rotate('+(-sign*1.7)+'deg)',offset:0},
  {transform:'translate3d('+sign*.6+'%,62%,0) rotateX(-7deg) rotate('+(-sign*2.5)+'deg)',offset:.29},
  {transform:'translate3d('+sign*1.1+'%,-3.2%,0) rotate('+sign*1.35+'deg)',offset:.79},
  {transform:identity}
 ];
 motion=el.animate(frames,{duration:time,easing:'cubic-bezier(.37,.03,.14,1)'});
 animateEnvelope([{transform:'translateY(-3%)'},{transform:'translateY(3%)',offset:.6},{transform:'translateY(0)'}],time)
}
function select(el,sign=1,first=false){
 mail.classList.remove('waiting');
 if(shown!==el)document.dispatchEvent(new Event('foldstory'));
 const seq=++serial;wanted=el;motion?.cancel();extras.forEach(a=>a.cancel());extras=[];revealed=true;
 const animate=!reduced.matches && (first||shown!==el);
 const replace=()=>{
  if(seq!==serial)return;
  shown.hidden=true;shown=el;shown.hidden=false;update();
  if(animate)pull(shown,sign,first)
 };
 if(!animate||first){replace();return}
 extras.push(mail.querySelector('.spare').animate([
    {transform:'rotate(1deg)'},
    {transform:'translateY(5%) rotate(.25deg)',offset:.76},
    {transform:'translateY(2%) rotate(1deg)'}
 ],{duration:835,easing:'ease-in-out'}));
 const turns=[
  {transform:identity},
  {transform:'translate3d('+(-sign*.95)+'%,-4%,0) rotate('+(-sign*2.7)+'deg)',offset:.24},
  {transform:'translate3d('+(-sign*1.6)+'%,36%,0) rotateX(6deg) rotate('+(-sign*3.2)+'deg)',offset:.59},
  {transform:'translate3d(0,102%,0) rotate(.3deg)'}
 ];
 animateEnvelope([{transform:'translateY(0)'},{transform:'translateY(2%)',offset:.27},{transform:'translateY(-3%)'}],835);
 motion=shown.animate(turns,{duration:835,easing:'cubic-bezier(.38,.03,.49,1)',fill:'forwards'});
 const dropping=motion;
 dropping.onfinish=()=>{dropping.cancel();replace()}
}
function moveBy(n){select(group[(group.indexOf(wanted)+n+group.length)%group.length],n)}
function setGroup(filter,el){
 filters.forEach(btn=>btn.setAttribute('aria-pressed',String(btn===filter)));
 group=rows.filter(row=>filter.dataset.filter==='0'||row.dataset.tag===filter.dataset.filter);
 select(el||group[0])
}
filters.forEach(btn=>btn.onclick=()=>setGroup(btn));
$('prev').onclick=()=>moveBy(-1);$('next').onclick=()=>moveBy(1);
$('browse').onclick=()=>{directory.showModal();choices[rows.indexOf(shown)].focus()};
$('closeIndex').onclick=()=>directory.close();
directory.onclick=e=>{if(e.target===directory)directory.close()};
choices.forEach((btn,i)=>btn.onclick=()=>{directory.close();setGroup(filters[0],rows[i])});
desk.onkeydown=e=>{
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();moveBy((e.key==='ArrowRight'?1:-1)*(ar?-1:1))}
};
let origin=null;
mail.addEventListener('dragstart',e=>e.preventDefault());
mail.onpointerdown=e=>{
 if(!e.isPrimary||e.button!==0||e.target.closest('a,button'))return;
 origin=[e.clientX,e.clientY];mail.setPointerCapture(e.pointerId)
};
mail.onpointercancel=()=>origin=null;
mail.onpointerup=e=>{
 if(!origin)return;
 const dx=e.clientX-origin[0],dy=e.clientY-origin[1];origin=null;
 if(Math.abs(dx)>40&&Math.abs(dx)>Math.abs(dy))moveBy(Math.sign(dx)*(ar?1:-1));
 else if(e.pointerType==='mouse'&&Math.abs(dy)>55)moveBy(dy<0?1:-1)
};
try{
 if(location.hash==='#work'){
  const previous=Number(sessionStorage.paperBookmark);
  if(rows[previous]){shown.hidden=true;shown=wanted=rows[previous];shown.hidden=false}
 }
 sessionStorage.removeItem('paperBookmark')
}catch{}
document.addEventListener('click',e=>{
 if(e.target.closest('.story-link,#lang'))try{sessionStorage.paperBookmark=rows.indexOf(shown)}catch{}
})
update();
mail.classList.add('waiting');
const reveal=new IntersectionObserver(([entry])=>{
 if(entry.isIntersecting){
  if(!revealed)select(shown,1,true);
  reveal.disconnect()
 }
},{threshold:.23});
reveal.observe(mail);
// A small local command palette backed by the actual project descriptions.
const dlg=$('console'),input=$('question'),out=$('response');
guide.onclick=()=>{dlg.showModal();input.focus({preventScroll:true})};
$('exit').onclick=()=>dlg.close();
dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
function reply(v){out.textContent=v}
function link(text,target,click){
 const a=document.createElement('a');a.textContent=text;a.href=target;
 if(target.endsWith('.pdf'))a.download='';
 a.onclick=()=>{dlg.close();if(click)click()};
 out.append(a)
}

const aliases=['marketing seo social ads agents وكلاء تسويق اعلانات','sharia rag contract documents عقود عقد مستندات','vision factory quality qa camera رؤية فحص مصانع جودة','invoices ocr documents pharmacies فواتير فاتورة صيدليات مستندات','voice agents real estate صوت عقارات وكلاء','vision truck factory رؤية شاحنات مصانع','education vision classroom school تعليم فصل رؤية','finance agents report startup تحليل مالي تقارير وكلاء'];
function run(term){
 const q=term.trim().toLowerCase().replace(/[أإآ]/g,'ا');input.value='';
 if(!q){input.focus();return}
 if(/^(hello|hi|hey|اهلا|مرحبا|help|مساعدة)$/.test(q)){reply(L('Hi! Search a topic like vision, RAG or invoices.','أهلًا! اكتب مجال زي الفواتير أو الرؤية أو RAG.'));return}
 if(/(resume|\bcv\b|سير[ةه])/.test(q)){reply(L('Omar Alaa · AI Engineer','عمر علاء · مهندس ذكاء اصطناعي'));link(L('Download CV','تحميل السيرة الذاتية'),document.querySelector('.secondary').getAttribute('href'));return}
 if(/(contact|email|hire|تواصل|وظيفة|واتس)/.test(q)){reply('omaraladin20@gmail.com');link(L('Contact options','طرق التواصل'),'#contact');return}
 if(/(recommend|testimonial|توصي)/.test(q)){reply(L('Recommendations on LinkedIn','توصيات من لينكدإن'));link(L('Read recommendations','اقرأ التوصيات'),'#recommendations');return}
 if(/(recognition|award|hackathon|تكريم|هاكاثون|تقدير)/.test(q)){reply(L('Belmasry Tech Hackathon · Arab Open University · DEPI','هاكاثون بالمصري تك · الجامعة العربية المفتوحة · DEPI'));link(L('Recognition','التقدير'),'#recognition');return}
 if(/(^about$|experience|خبر|عن عمر)/.test(q)){reply(L('3+ years · COB Solution, Electro Pi and freelance work in five countries.','أكثر من ٣ سنين في COB Solution وElectro Pi وعمل حر لعملاء في خمس دول.'));link(L('Explore experience','شوف الخبرات'),'#experience');return}
 if(/(^python$|^بايثون$|skill|stack|تقنيات|مهارات|github|code|كود)/.test(q)){reply('Python · FastAPI · LangGraph · Qdrant · OpenCV · YOLO');link('GitHub','https://github.com/OmarAladi');return}
 if(/^(work|projects?|اعمال|مشاريع|المشاريع)$/.test(q)){reply(L('Eight projects across agents, document processing and vision.','٨ مشاريع في الوكلاء ومعالجة المستندات والرؤية الحاسوبية.'));link(L('Browse projects','شوف المشاريع'),'#work',()=>filters[0].click());return}
 let keys=q.split(/\s+/).map(v=>v.replace(/^ال/,'')).filter(w=>w.length>2&&!['the','and','tell','about','you','what','your','with','does','how','project','projects','مشاريع','شغل','ايه','عمر','فيه','ممكن'].includes(w));
 if(!keys.length)keys=[q];
 let hits=rows.map((el,i)=>{const text=(aliases[i]+' '+el.textContent+' '+($(el.querySelector('.openStory')?.getAttribute('aria-controls'))?.querySelector('.story-steps')?.textContent||'')).toLowerCase().replace(/[أإآ]/g,'ا');return {el,s:keys.filter(w=>text.includes(w)).length}}).filter(a=>a.s).sort((a,b)=>b.s-a.s);
 if(!hits.length){reply(L('No match. Try RAG, vision or invoices.','جرّب تكتب رؤية أو فواتير أو RAG.'));return}
 reply(L('Related projects','مشاريع مرتبطة'));
 hits.slice(0,5).forEach(({el})=>link(el.querySelector('h3').textContent,'#work',()=>{setGroup(filters[0],el)}));
}
$('prompt').onsubmit=e=>{e.preventDefault();run(input.value)};
dlg.querySelectorAll('[data-query]').forEach(button=>button.onclick=()=>run(button.dataset.query));
})();
