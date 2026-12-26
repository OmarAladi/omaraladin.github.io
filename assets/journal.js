(()=>{
const reduceMotion=matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* ---------------------------------------------------------------- Stat count-up */
  var counters = document.querySelectorAll("[data-count]");
  if (!reduceMotion && "IntersectionObserver" in window) {
    var countIO = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        countIO.unobserve(e.target);
        var el = e.target, end = +el.getAttribute("data-count"), suffix = el.getAttribute("data-suffix") || "";
        var t0 = performance.now(), dur = 1100;
        (function tick(now) {
          var p = Math.min(1, (now - t0) / dur), eased = 1 - Math.pow(1 - p, 3);
          el.textContent = Math.round(end * eased) + suffix;
          if (p < 1) requestAnimationFrame(tick);
        })(t0);
      });
    }, { threshold: 0.6 });
    counters.forEach(function (c) { c.textContent = "0" + (c.getAttribute("data-suffix") || ""); countIO.observe(c); });
  }

  /* ---------------------------------------------------------------- Case study stage switcher */
  document.querySelectorAll("[data-switch]").forEach(function (box) {
    var stage = box.querySelector("[data-stage]");
    var buttons = box.querySelectorAll("button[data-to]");
    function show(step) {
      stage.setAttribute("data-step", step);
      buttons.forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-to") === step ? "true" : "false"); });
    }
    buttons.forEach(function (b) { b.addEventListener("click", function () { show(b.getAttribute("data-to")); }); });
    show("1");
  });
let current=null,trigger=null;
const all=(q,parent=document)=>Array.from(parent.querySelectorAll(q));
const scroll=(el,block='start')=>el.scrollIntoView({block,behavior:reduceMotion?'instant':'smooth'});
function closeNotes(returnToEnvelope=false){
 if(!current)return;
 current.hidden=true;
 trigger.setAttribute('aria-expanded','false');
 if(returnToEnvelope){trigger.focus({preventScroll:true});scroll(document.querySelector('#work'))}
 current=null
}
document.addEventListener('foldstory',()=>closeNotes());
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&current&&!document.querySelector('dialog[open]'))closeNotes(true)});
for(const btn of all('.openStory')){
 const story=document.getElementById(btn.getAttribute('aria-controls')),svg=story.querySelector('[data-stage]');
 const steps=all('.step',story),tabs=all('[data-scroll]',story);
 function set(index){
  steps.forEach((s,i)=>s.classList.toggle('is-active',i===index));
  tabs.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
  svg.dataset.step=String(index+1)
 }
 btn.onclick=()=>{
  if(story===current){closeNotes(true);return}
  closeNotes();current=story;trigger=btn;btn.setAttribute('aria-expanded','true');story.hidden=false;
  set(0);story.querySelector('h3').focus({preventScroll:true});scroll(story)
 };
 story.querySelector('.shut').onclick=()=>closeNotes(true);
 tabs.forEach((b,i)=>b.onclick=()=>{set(i);scroll(steps[i])});
 let pending=false;
 function track(){
  if(current!==story||pending)return;
  pending=true;
  requestAnimationFrame(()=>{
   pending=false;
   if(current!==story)return;
   const y=innerHeight*(matchMedia('(max-width:760px)').matches ? .67 : .52);
   let index=0;
   while(index+1<steps.length && steps[index+1].getBoundingClientRect().top<=y)index++;
   if(svg.dataset.step!==String(index+1))set(index)
  })
 }
 window.addEventListener('scroll',track,{passive:true});
 window.addEventListener('resize',track);
}
})();
