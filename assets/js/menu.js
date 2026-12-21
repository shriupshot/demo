document.addEventListener('includes:loaded',()=>{
  const page=location.pathname.split('/').pop()||'index.html';
  const links=[...document.querySelectorAll('.nav-links a')],hl=document.querySelector('.nav-hl'),ul=document.querySelector('.nav-links');
  const active=links.find(a=>a.getAttribute('href')===page);
  active?.classList.add('active');
  const move=a=>{if(!a||!hl)return;hl.style.opacity=1;hl.style.width=a.offsetWidth+'px';hl.style.transform=`translateX(${a.offsetLeft}px)`};
  move(active);
  addEventListener('resize',()=>move(ul.querySelector('a.active')||active));
  links.forEach(a=>['mouseenter','focus'].forEach(ev=>a.addEventListener(ev,()=>move(a))));
  ul?.addEventListener('mouseleave',()=>active?move(active):hl&&(hl.style.opacity=0));
  document.querySelectorAll('.overlay>ul:first-of-type li a').forEach((a,i)=>a.style.setProperty('--i',i));
  const o=document.getElementById('overlay'),m=document.getElementById('menuBtn');
  const set=v=>{o.classList.toggle('open',v);o.setAttribute('aria-hidden',!v);m.setAttribute('aria-expanded',v);m.setAttribute('aria-label',v?'Close menu':'Open menu');document.getElementById('siteHeader').classList.toggle('menu-open',v);document.body.style.overflow=v?'hidden':''};
  m.onclick=()=>set(m.getAttribute('aria-expanded')!=='true');
  o.querySelectorAll('a').forEach(a=>a.addEventListener('click',()=>set(false)));
  document.addEventListener('keydown',e=>e.key==='Escape'&&set(false));
  const h=document.getElementById('siteHeader'),sc=()=>h.classList.toggle('scrolled',scrollY>60);sc();addEventListener('scroll',sc,{passive:true});
});
