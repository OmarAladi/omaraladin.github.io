const root=document.documentElement, get=id=>document.getElementById(id), menu=get('menu'), theme=get('theme'), lang=get('lang');
function close(){menu.setAttribute('aria-expanded','false');get('nav').classList.remove('open')}
menu.onclick=()=>{menu.setAttribute('aria-expanded',String(get('nav').classList.toggle('open')))}
document.addEventListener('click',e=>{if(!menu.contains(e.target))close()})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&get('nav').classList.contains('open')){close();menu.focus()}})
theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'))
theme.onclick=()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';theme.setAttribute('aria-pressed',String(root.dataset.theme==='dark'));try{localStorage.inkMode=root.dataset.theme}catch{}}
lang.onclick=()=>{try{localStorage.lang=lang.lang}catch{};lang.hash=location.hash}
get('copy').onclick=async()=>{const status=get('status'),ar=root.lang==='ar';try{await navigator.clipboard.writeText('omaraladin20@gmail.com');status.textContent=ar?'تم نسخ البريد':'Email copied'}catch{status.textContent=ar?'حدد البريد لنسخه يدويًا':'Select the email address to copy it'} setTimeout(()=>status.textContent='',2900)}
const clock=get('clock');
if(clock){
 const fmt=new Intl.DateTimeFormat('en-GB',{timeZone:'Africa/Cairo',hour:'2-digit',minute:'2-digit',second:'2-digit'});
 const time=()=>clock.textContent=fmt.format(new Date());time();setInterval(time,1000)
}
