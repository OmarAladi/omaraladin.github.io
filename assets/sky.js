(()=>{
 const form=document.getElementById('contact-form');
 if(!form)return;
 const message=document.getElementById('form-status'),ar=document.documentElement.lang==='ar';
 form.addEventListener('input',e=>{e.target.setCustomValidity('');message.textContent=''});
 form.addEventListener('submit',e=>{
  e.preventDefault();
  const data=new FormData(form);
  for(const field of ['name','message']){
    if(!data.get(field).trim()){
      const item=form.elements.namedItem(field);
      item.setCustomValidity(ar?'اكتب في الخانة دي.':'Please fill out this field.');
      item.reportValidity();return
    }
  }
  const name=data.get('name').trim(),email=data.get('email').trim();
  const subject=(ar?'رسالة من ':'Portfolio message from ')+name;
  const body=data.get('message').trim()+'\n\n— '+name+' ('+email+')';
  message.textContent=ar?'كمّل الإرسال من تطبيق البريد.':'Finish sending in your email app.';
  location.href='mailto:omaraladin20@gmail.com?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(body)
 })
})();

// Each sheet settles independently. Text stays readable without JS or animation.
(()=>{
  if (!('IntersectionObserver' in window)) return;
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const items=document.querySelectorAll([
    '.headline','.under','.slip','.worktop','.turns',
    '.story-intro','.story-steps .step','.memo','.career','.career article',
    '.penned','.honor','.depi','.quotes blockquote','.quotes-note',
    '.dispatch','.franking','.write .field','.addr','.foot',
    '.case-hero h1','.case-hero .lead','.case-facts','.case-visual',
    '.case-block','.case-body .module','.next'
  ].join(','));
  // Replay only after an item has travelled beyond the viewport. This avoids
  // repeated motion when stopping on an edge or changing scroll direction.
  const arrivals=new IntersectionObserver(entries=>{
    for (const entry of entries) {
      if(!entry.isIntersecting)continue;
      const el=entry.target;
      el.classList.toggle('from-above',entry.boundingClientRect.bottom < innerHeight*.45);
      el.classList.add('paper-in');
      arrivals.unobserve(el);
      departures.observe(el);
    }
  },{rootMargin:'-18px 0px -12px',threshold:0});
  const departures=new IntersectionObserver(entries=>{
    for (const {target:el,isIntersecting} of entries){
      if(isIntersecting)continue;
      departures.unobserve(el);
      el.classList.remove('paper-in','from-above');
      arrivals.observe(el);
    }
  },{rootMargin:'110px 0px',threshold:0});
  function bind(){
    arrivals.disconnect();
    departures.disconnect();
    for(const item of items){
      item.classList.remove('paper-in','from-above');
      if(!reduced.matches) arrivals.observe(item)
    }
  }
  bind();
  reduced.addEventListener('change',bind)
})();
