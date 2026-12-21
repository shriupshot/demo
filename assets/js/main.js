document.addEventListener('DOMContentLoaded',()=>{
  // FAQ accordion: one open at a time
  const items=[...document.querySelectorAll('.faq-item')];
  const setOpen=(it,o)=>{it.classList.toggle('open',o);const q=it.querySelector('.faq-q'),a=it.querySelector('.faq-a');q.setAttribute('aria-expanded',o);a.style.maxHeight=o?a.scrollHeight+'px':0};
  items.forEach(it=>it.querySelector('.faq-q').addEventListener('click',()=>{const o=!it.classList.contains('open');items.forEach(x=>x!==it&&setOpen(x,false));setOpen(it,o)}));
  addEventListener('resize',()=>items.filter(i=>i.classList.contains('open')).forEach(i=>setOpen(i,true)));

  // Service tabs (arrow keys work)
  const tabs=[...document.querySelectorAll('.tab')];
  const show=t=>{tabs.forEach(x=>{x.setAttribute('aria-selected',x===t);x.tabIndex=x===t?0:-1});document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!==t.dataset.panel);t.scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'})};
  tabs.forEach((t,i)=>{t.tabIndex=i?-1:0;t.addEventListener('click',()=>show(t));
    t.addEventListener('keydown',e=>{if(e.key==='ArrowRight'||e.key==='ArrowLeft'){const n=tabs[(i+(e.key==='ArrowRight'?1:-1)+tabs.length)%tabs.length];n.focus();show(n)}})});

  // Testimonial slider: arrows beside the heading, dots, drag, end-state buttons
  const sl=document.querySelector('.slider');
  if(sl){
    const cards=[...sl.children],dots=document.querySelector('.dots');
    const prev=document.querySelector('[data-slide="-1"]'),next=document.querySelector('[data-slide="1"]');
    const gap=()=>parseFloat(getComputedStyle(sl).columnGap)||20;
    const step=()=>cards[0].offsetWidth+gap();
    cards.forEach((c,i)=>{const b=document.createElement('button');b.setAttribute('aria-label','Story '+(i+1));b.onclick=()=>sl.scrollTo({left:i*step(),behavior:'smooth'});dots.appendChild(b)});
    const atEnd=()=>sl.scrollLeft+sl.clientWidth>=sl.scrollWidth-4;
    const upd=()=>{let i=atEnd()?cards.length-1:Math.round(sl.scrollLeft/step());
      [...dots.children].forEach((d,k)=>d.classList.toggle('on',k===i));prev.disabled=sl.scrollLeft<=4;next.disabled=atEnd()};
    prev.onclick=()=>sl.scrollBy({left:-step(),behavior:'smooth'});next.onclick=()=>sl.scrollBy({left:step(),behavior:'smooth'});
    sl.addEventListener('scroll',()=>requestAnimationFrame(upd),{passive:true});addEventListener('resize',upd);upd();
    sl.addEventListener('keydown',e=>{if(e.key==='ArrowRight')next.click();if(e.key==='ArrowLeft')prev.click()});
    let down=false,sx=0,s0=0;
    sl.addEventListener('pointerdown',e=>{if(e.pointerType!=='mouse')return;down=true;sx=e.clientX;s0=sl.scrollLeft;sl.classList.add('drag')});
    addEventListener('pointermove',e=>{if(down)sl.scrollLeft=s0-(e.clientX-sx)});
    addEventListener('pointerup',()=>{down=false;sl.classList.remove('drag')});
  }

  // Certificate lightbox (click, X button, Esc, click outside)
  const lb=document.getElementById('lightbox');
  if(lb){const close=()=>lb.classList.remove('open');
    document.querySelectorAll('.certs img').forEach(i=>i.addEventListener('click',()=>{lb.querySelector('img').src=i.src;lb.classList.add('open');lb.querySelector('.lb-close').focus()}));
    lb.addEventListener('click',e=>{if(e.target!==lb.querySelector('img'))close()});
    document.addEventListener('keydown',e=>e.key==='Escape'&&close());}

  // Booking form: inline errors, focus first problem, then open WhatsApp
  document.querySelectorAll('form[data-booking]').forEach(f=>{
    f.querySelectorAll('input').forEach(i=>i.addEventListener('input',()=>{i.removeAttribute('aria-invalid');i.parentElement.querySelector('.err').textContent=''}));
    f.addEventListener('submit',e=>{
      e.preventDefault();let first=null;
      f.querySelectorAll('[required]').forEach(i=>{
        const bad=!i.value.trim()||(i.name==='phone'&&!/^\+?[\d\s-]{10,15}$/.test(i.value.trim()));
        i.parentElement.querySelector('.err').textContent=bad?(i.name==='phone'?'Enter a valid phone number, for example 98765 43210.':'Please enter your name.'):'';
        i.toggleAttribute('aria-invalid',bad);if(bad&&!first)first=i});
      if(first){first.focus();return}
      const d=Object.fromEntries(new FormData(f));
      const msg=encodeURIComponent(`Hello, I'd like a consultation.\nName: ${d.name}\nPhone: ${d.phone}\nTherapy: ${d.therapy||'Not sure'}`);
      f.querySelector('.ok').hidden=false;f.reset();
      window.open(`https://wa.me/918072935175?text=${msg}`,'_blank','noopener');
    });
  });
});
