// Loads shared header/footer. NOTE: needs a web server (fetch is blocked on file://).
(async()=>{
  for(const [id,file] of [['header-slot','includes/header.html'],['footer-slot','includes/footer.html']]){
    const el=document.getElementById(id); if(!el) continue;
    try{const r=await fetch(file); el.innerHTML=await r.text();}
    catch(e){el.innerHTML='<p style="padding:1rem">Run this site with a local web server to load the menu and footer.</p>';}
  }
  document.dispatchEvent(new Event('includes:loaded'));
})();
