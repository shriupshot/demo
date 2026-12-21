document.addEventListener('DOMContentLoaded',()=>{
  const count=el=>{const t=+el.dataset.count,s=el.dataset.suffix||'';let n=0;const step=Math.max(1,Math.ceil(t/60));
    const id=setInterval(()=>{n=Math.min(t,n+step);el.textContent=n.toLocaleString()+s;if(n>=t)clearInterval(id)},25)};
  document.querySelectorAll('.reveal').forEach((el,i)=>el.style.setProperty('--i',i%4));
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(!e.isIntersecting)return;e.target.classList.add('in');
    e.target.querySelectorAll('[data-count]').forEach(count);io.unobserve(e.target)}),{threshold:.15});
  document.querySelectorAll('.reveal,.stat').forEach(el=>io.observe(el));
});
