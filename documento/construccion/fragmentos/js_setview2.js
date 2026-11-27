function setView(v,scroll){
  const t=v==='t', el=t?vt:vn;
  vn.hidden=t; vt.hidden=!t;
  bn.setAttribute('aria-pressed',t?'false':'true');
  bt.setAttribute('aria-pressed',t?'true':'false');
  try{ if(scroll) history.replaceState(null,'','#'+(t?'tecnica':'negocio')); }catch(e){}
  if(scroll){
    el.classList.remove('vin'); void el.offsetWidth; el.classList.add('vin');
    const s=$(t?'t-inicio':'n-inicio'); if(s) s.scrollIntoView({behavior:'smooth',block:'start'});
  }
  if(window.__sync) window.__sync();
  requestAnimationFrame(()=>{ if(window.__update) window.__update(); });
}
