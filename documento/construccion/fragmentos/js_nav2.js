/* ---------- Elegir camino (pantalla dividida) ---------- */
const spEl=$('sp');
function choose(v){
  if(REDUCED||innerWidth<=760){ setView(v,true); return; }
  spEl.classList.add('go-'+v);
  setTimeout(()=>{ setView(v,true); setTimeout(()=>spEl.classList.remove('go-n','go-t'),1200); },520);
}
document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();choose(el.dataset.go)}));

/* ---------- Navegación: mapa, pasos, progreso y traza ---------- */
const nav=$('nav'), jb=$('jump'), jm=$('jmenu'), jl=$('jlabel'), jc=$('jcount'), prevB=$('prev'), nextB=$('next');
const traces=[...document.querySelectorAll('.trace')];
traces.forEach(t=>{const h=document.createElement('span');h.className='head';h.setAttribute('aria-hidden','true');t.appendChild(h)});
const SEC_DESC={contexto:'La idea en una frase',idea:'Del cliente a una app auditable',partida:'Qué se vende y quién opera',lectura:'Negocio o técnica',
  'n-inicio':'Resumen de la vista','n-promesa':'Lo que sí y lo que no','n-proceso':'Cinco pasos, de la conversación a la operación','n-roles':'Seis roles humanos',
  'n-costo':'Cuánto cuesta una entrega','n-riesgos':'Qué puede salir mal','n-cliente':'Tres formas de entregar','n-decidir':'Cinco decisiones para avanzar',
  't-inicio':'Resumen de la vista','t-arquitectura':'Capas, puertas y evidencia','t-proceso':'Diez etapas con puerta de salida','t-permisos':'Qué puede tocar cada agente',
  't-controles':'Ocho reglas auditables','t-despliegue':'IaC en el tenant del cliente','t-modelos':'Familias, cuota y pruebas','t-observabilidad':'Qué se registra y cómo se consulta',
  't-evidencia':'Datos, calidad y caducidad','t-abierto':'Lo que falta cerrar'};
const secName=s=>s.dataset.name||(s.querySelector('.lab')?s.querySelector('.lab').textContent:s.id);
const visSections=()=>[...document.querySelectorAll('[data-g="c"], #view-n > section[id], #view-t > section[id]')].filter(e=>e.offsetParent!==null);
const seen=new Set();
let curSec=null, curKey='';
function buildMenu(){
  const ss=visSections(), ctx=ss.filter(s=>s.dataset.g==='c'), vw=ss.filter(s=>s.dataset.g!=='c');
  const item=s=>'<a href="#'+s.id+'" data-t="'+s.id+'" class="'+(s===curSec?'on':(seen.has(s.id)?'seen':''))+'"><i class="mk"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.2 2.2 4.8-5"/></svg></i><b>'+secName(s)+'</b><small>'+(SEC_DESC[s.id]||'')+'</small></a>';
  jm.innerHTML='<h4>Contexto</h4>'+ctx.map(item).join('')+'<h4>'+(vt.hidden?'Vista de negocio':'Vista técnica')+'</h4>'+vw.map(item).join('')+
    '<div class="mf"><button type="button" id="copylink" class="cp">Copiar enlace a esta sección</button><span><kbd>N</kbd> <kbd>T</kbd> vistas · <kbd>←</kbd> <kbd>→</kbd> secciones</span></div>';
}
function openMenu(o){ jm.hidden=!o; jb.setAttribute('aria-expanded',o?'true':'false'); if(o){buildMenu();update();} }
jb.addEventListener('click',e=>{e.stopPropagation(); openMenu(jm.hidden)});
document.addEventListener('click',e=>{ if(!jm.hidden && !jm.contains(e.target) && !jb.contains(e.target)) openMenu(false) });
jm.addEventListener('click',e=>{
  const cp=e.target.closest('#copylink');
  if(cp){
    const url=location.href.split('#')[0]+'#'+(curSec?curSec.id:'');
    const fail=()=>{ try{history.replaceState(null,'','#'+curSec.id)}catch(_){} cp.textContent='Copialo desde la barra de direcciones'; };
    try{ navigator.clipboard.writeText(url).then(()=>{cp.textContent='Enlace copiado'},fail); }catch(_){ fail(); }
    setTimeout(()=>{cp.textContent='Copiar enlace a esta sección'},2200);
    return;
  }
  if(e.target.closest('a')) openMenu(false);
});
function goRel(d){
  const ss=visSections(); if(!ss.length) return;
  const i=Math.max(0,Math.min(ss.length-1,ss.indexOf(curSec)+d));
  ss[i].scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});
}
prevB.addEventListener('click',()=>goRel(-1));
nextB.addEventListener('click',()=>goRel(1));
$('brand').addEventListener('click',()=>scrollTo({top:0,behavior:REDUCED?'auto':'smooth'}));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ openMenu(false); return; }
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')||e.metaKey||e.ctrlKey||e.altKey) return;
  if(e.key==='n'||e.key==='N') choose('n');
  else if(e.key==='t'||e.key==='T') choose('t');
  else if((e.key==='ArrowRight'||e.key==='ArrowLeft') && !e.target.closest('#rail,.pm')){ e.preventDefault(); goRel(e.key==='ArrowRight'?1:-1); }
});
/* Interruptor con pieza deslizante y marca de vista actual */
function sync(){
  const vs=document.querySelector('.vs'), b=vt.hidden?bn:bt;
  vs.style.setProperty('--tx',b.offsetLeft+'px'); vs.style.setProperty('--tw',b.offsetWidth+'px');
  document.querySelectorAll('.half').forEach(h=>{h.dataset.cur=(h.dataset.go===(vt.hidden?'n':'t'))?'1':'0'});
}
function update(){
  const vh=innerHeight, doc=document.documentElement, y=scrollY, max=doc.scrollHeight-vh, head=vh*0.42;
  nav.style.setProperty('--sp',(max>0?Math.min(1,y/max):0).toFixed(4));
  nav.classList.toggle('compact',y>90);
  traces.forEach(tr=>{
    const r=tr.getBoundingClientRect();
    tr.classList.toggle('live',r.top<head&&r.bottom>head);
    tr.style.setProperty('--fill',Math.max(0,Math.min(r.height,head-r.top))+'px');
    tr.querySelectorAll('.lab').forEach(l=>{
      if(l.offsetParent===null) return;
      const lr=l.getBoundingClientRect(), d=lr.top+lr.height/2-head;
      const f=d<=0?1:Math.max(0,1-d/130);
      l.style.setProperty('--f',f.toFixed(3));
      l.classList.toggle('fut',f<1);
    });
  });
  const labs=[...document.querySelectorAll('.trace .lab')].filter(l=>l.offsetParent!==null);
  const reached=labs.filter(l=>!l.classList.contains('fut')), last=reached[reached.length-1];
  labs.forEach(l=>{ if(l!==last) l.classList.remove('cur') });
  if(last && !last.classList.contains('cur')) last.classList.add('cur');
  const ss=visSections(); let c=ss[0];
  for(const s of ss){ const t=s.getBoundingClientRect().top; if(t<=vh*0.35) c=s; if(t<=vh*0.42) seen.add(s.id); }
  const key=(c?c.id:'')+'|'+ss.length;
  if(c && key!==curKey){
    curKey=key; curSec=c;
    jl.textContent=secName(c); const i=ss.indexOf(c); jc.textContent=(i+1)+'/'+ss.length;
    prevB.disabled=i===0; nextB.disabled=i===ss.length-1;
  }
  if(!jm.hidden) jm.querySelectorAll('a').forEach(a=>{
    const id=a.dataset.t; a.classList.toggle('on',!!c&&id===c.id); a.classList.toggle('seen',seen.has(id)&&!(c&&id===c.id));
  });
}
let ticking=false;
function onScroll(){ if(ticking) return; ticking=true; requestAnimationFrame(()=>{ticking=false;update()}); }
window.__update=update; window.__sync=sync;
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',()=>{onScroll();sync()});
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(()=>{sync();update()});

fromHash();
sync();
update();
</script>