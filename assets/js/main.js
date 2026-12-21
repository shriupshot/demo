document.addEventListener('DOMContentLoaded',()=>{
  // FAQ accordion
  document.querySelectorAll('.faq-item').forEach(it=>{
    const q=it.querySelector('.faq-q'),a=it.querySelector('.faq-a');
    q.addEventListener('click',()=>{const o=it.classList.toggle('open');q.setAttribute('aria-expanded',o);a.style.maxHeight=o?a.scrollHeight+'px':0});
  });
  // Service tabs
  const tabs=document.querySelectorAll('.tab');
  tabs.forEach(t=>t.addEventListener('click',()=>{
    tabs.forEach(x=>x.setAttribute('aria-selected',x===t));
    document.querySelectorAll('.panel').forEach(p=>p.hidden=p.id!==t.dataset.panel);
  }));
  // Testimonial slider
  const sl=document.querySelector('.slider');
  document.querySelectorAll('[data-slide]').forEach(b=>b.addEventListener('click',()=>sl.scrollBy({left:+b.dataset.slide*340,behavior:'smooth'})));
  // Certificate lightbox
  const lb=document.getElementById('lightbox');
  document.querySelectorAll('.certs img').forEach(i=>i.addEventListener('click',()=>{lb.querySelector('img').src=i.src;lb.classList.add('open')}));
  lb?.addEventListener('click',()=>lb.classList.remove('open'));
  // Booking form: validate, then open WhatsApp with the details
  document.querySelectorAll('form[data-booking]').forEach(f=>f.addEventListener('submit',e=>{
    e.preventDefault();let ok=true;
    f.querySelectorAll('[required]').forEach(i=>{
      const bad=!i.value.trim()||(i.name==='phone'&&!/^[+\d][\d\s-]{8,14}$/.test(i.value.trim()));
      i.parentElement.querySelector('.err').textContent=bad?(i.name==='phone'?'Enter a valid phone number.':'This field is required.'):'';
      if(bad)ok=false});
    if(!ok)return;
    const d=Object.fromEntries(new FormData(f));
    const msg=`Hello, I'd like a consultation.%0AName: ${encodeURIComponent(d.name)}%0APhone: ${encodeURIComponent(d.phone)}%0ATherapy: ${encodeURIComponent(d.therapy||'Not sure')}`;
    f.querySelector('.ok').hidden=false;
    window.open(`https://wa.me/918072935175?text=${msg}`,'_blank','noopener');
  }));
});
