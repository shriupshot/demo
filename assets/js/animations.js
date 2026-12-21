document.addEventListener('DOMContentLoaded',()=>{
  // Headline: slide each word up
  document.querySelectorAll('.split-words').forEach(el=>{
    el.innerHTML=el.textContent.trim().split(/\s+/).map((w,i)=>`<span class="w"><span style="--i:${i}">${w}</span></span>`).join('');
  });
  // Counters
  const count=el=>{const t=+el.dataset.count,s=el.dataset.suffix||'';let n=0;const step=Math.max(1,Math.ceil(t/50));
    const id=setInterval(()=>{n=Math.min(t,n+step);el.textContent=n.toLocaleString()+s;if(n>=t)clearInterval(id)},30)};
  // Scroll reveals (slide up/left/right, pop); siblings stagger
  document.querySelectorAll('[data-a]').forEach(el=>{const sibs=[...el.parentElement.children].filter(c=>c.hasAttribute('data-a'));el.style.setProperty('--d',sibs.indexOf(el))});
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);if(e.target.dataset.count)count(e.target);io.unobserve(e.target)}),{threshold:.15});
  document.querySelectorAll('[data-a]').forEach(el=>io.observe(el));
  // Pointer tilt on cards
  if(matchMedia('(hover:hover)').matches)document.querySelectorAll('.tilt').forEach(c=>{
    c.addEventListener('mousemove',e=>{const r=c.getBoundingClientRect(),x=(e.clientX-r.left)/r.width-.5,y=(e.clientY-r.top)/r.height-.5;c.style.transform=`perspective(700px) rotateY(${x*8}deg) rotateX(${-y*8}deg) translateY(-6px)`});
    c.addEventListener('mouseleave',()=>c.style.transform='');
  });
});
