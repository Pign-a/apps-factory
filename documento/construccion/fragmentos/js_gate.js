/* ---------- Scroll suave (Lenis) ---------- */
let lenis=null;
if(!REDUCED && typeof Lenis!=='undefined'){
  lenis=new Lenis({duration:1.25,easing:t=>Math.min(1,1.001-Math.pow(2,-10*t)),smoothWheel:true,wheelMultiplier:.9});
  (function raf(t){lenis.raf(t);requestAnimationFrame(raf)})(performance.now());
}
const NAVH=92;
function goTo(el,o){
  if(!el) return;
  const off=(o&&o.offset!=null)?o.offset:-NAVH;
  if(lenis) lenis.scrollTo(el,{offset:off,duration:(o&&o.duration)||1.4});
  else window.scrollTo({top:el.getBoundingClientRect().top+scrollY+off,behavior:REDUCED?'auto':'smooth'});
}

/* ---------- Puerta de decisión: la página termina en "Elegí tu camino" hasta elegir ---------- */
const after=$('after'), spEl=$('sp'), hint=$('gatehint');
let chosen=false, snapArmed=true, lastY=scrollY;
function openAfter(){
  after.hidden=false; chosen=true;
  if(hint) hint.hidden=true;
  if(lenis) lenis.resize();
  if(window.__sync) window.__sync();
}
function nudge(){ spEl.classList.remove('nudge'); void spEl.offsetWidth; spEl.classList.add('nudge'); setTimeout(()=>spEl.classList.remove('nudge'),700); }
/* Al llegar a la decisión, la pantalla se acomoda sola para que se vea completa. */
function gateSnap(){
  if(chosen){ lastY=scrollY; return; }
  const r=spEl.getBoundingClientRect(), down=scrollY>lastY+1; lastY=scrollY;
  if(r.top>innerHeight*0.95) snapArmed=true;
  if(snapArmed && down && r.top<innerHeight*0.72 && r.top>innerHeight*0.2){ snapArmed=false; goTo(spEl,{offset:-NAVH-6,duration:1.0}); }
}
/* Enlaces internos con scroll suave. Los que apuntan más allá de la puerta vuelven a la decisión. */
document.addEventListener('click',e=>{
  const a=e.target.closest('a[href^="#"]'); if(!a) return;
  const id=a.getAttribute('href').slice(1); if(!id) return;
  const el=document.getElementById(id); if(!el) return;
  e.preventDefault();
  if(after.hidden && after.contains(el)){ nudge(); goTo(spEl,{offset:-NAVH-6}); return; }
  goTo(el);
  try{ history.replaceState(null,'','#'+id); }catch(_){}
});

/* ---------- Elegir camino (pantalla dividida) ---------- */
function choose(v){
  const r=spEl.getBoundingClientRect(), inView=r.top<innerHeight*0.9&&r.bottom>innerHeight*0.1;
  const go=()=>{ if(after.hidden) openAfter(); setView(v,true); };
  if(REDUCED||innerWidth<=760||!inView){ go(); return; }
  spEl.classList.add('go-'+v);
  setTimeout(()=>{ go(); setTimeout(()=>spEl.classList.remove('go-n','go-t'),1200); },520);
}
