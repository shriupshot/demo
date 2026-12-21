document.addEventListener('includes:loaded',()=>{
  const page=location.pathname.split('/').pop()||'index.html';
  const links=[...document.querySelectorAll('.nav-links a')];
  const dot=document.querySelector('.nav-dot'), ul=document.querySelector('.nav-links');
  const active=links.find(a=>a.getAttribute('href')===page);
  if(active) active.classList.add('active');
  const moveDot=a=>{if(!a||!dot)return;dot.style.opacity=1;dot.style.transform=`translateX(${a.offsetLeft+a.offsetWidth/2-4}px)`};
  moveDot(active);
  links.forEach(a=>{a.addEventListener('mouseenter',()=>moveDot(a));a.addEventListener('focus',()=>moveDot(a))});
  ul?.addEventListener('mouseleave',()=>active?moveDot(active):dot&&(dot.style.opacity=0));
  document.querySelectorAll('.drawer li').forEach((li,i)=>li.style.setProperty('--i',i));
  const d=document.getElementById('drawer'),b=document.getElementById('backdrop'),m=document.getElementById('menuBtn');
  const set=o=>{d.classList.toggle('open',o);b.classList.toggle('open',o);d.setAttribute('aria-hidden',!o);m.setAttribute('aria-expanded',o)};
  m.onclick=()=>set(true);b.onclick=()=>set(false);document.getElementById('drawerClose').onclick=()=>set(false);
  document.addEventListener('keydown',e=>e.key==='Escape'&&set(false));
  const h=document.getElementById('siteHeader');
  const sc=()=>h.classList.toggle('scrolled',scrollY>80);sc();addEventListener('scroll',sc,{passive:true});
});
