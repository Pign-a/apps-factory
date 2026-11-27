/* ---------- Utilidades de animación ---------- */
const REDUCED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const fmtNum=(v,dec)=>new Intl.NumberFormat('de-DE',{minimumFractionDigits:dec,maximumFractionDigits:dec}).format(v);
const sleep=ms=>new Promise(r=>setTimeout(r,REDUCED?Math.min(ms,250):ms));
function tween(from,to,ms,cb){
  return new Promise(res=>{
    const t0=performance.now(), D=REDUCED?1:ms;
    (function f(t){const p=Math.min(1,(t-t0)/D),e=1-Math.pow(1-p,3);cb(from+(to-from)*e);if(p<1)requestAnimationFrame(f);else res()})(t0);
  });
}
function countUp(el){
  if(REDUCED) return;
  const to=+el.dataset.to, dec=+(el.dataset.dec||0), pre=el.dataset.pre||'', suf=el.dataset.suf||'';
  tween(0,to,900,v=>{el.textContent=pre+fmtNum(v,dec)+suf});
}
/* Las cifras cuentan al aparecer. En reposo muestran su valor final. */
const ioCV=new IntersectionObserver(es=>es.forEach(en=>{ if(en.isIntersecting){ioCV.unobserve(en.target);countUp(en.target)} }),{threshold:.6});
/* Las líneas de tiempo hacen un pulso en cadena al entrar. */
const ioTL=new IntersectionObserver(es=>es.forEach(en=>{
  if(!en.isIntersecting) return; ioTL.unobserve(en.target);
  en.target.querySelectorAll('.it').forEach((it,i)=>{it.style.setProperty('--d',(i*0.18)+'s');it.classList.add('pls')});
}),{threshold:.2});
document.querySelectorAll('.cv').forEach(e=>ioCV.observe(e));
document.querySelectorAll('.tl').forEach(e=>ioTL.observe(e));

/* ---------- Permisos: resaltado cruzado ---------- */
const agentNote={
  'Orquestador':'solo asigna trabajo y aplica topes.',
  'Especificación':'redacta la especificación. No aprueba.',
  'Pruebas':'escribe pruebas y escenarios ocultos. No ve la implementación.',
  'Implementador':'único escritor. No ve las pruebas ni toca producción.',
  'IaC':'genera la infraestructura. No la aplica.',
  'Verificador':'lee lo que verifica. No edita.',
  'Liberación':'aplica solo el plan guardado y aprobado.',
  'Operación':'monitorea. No cambia producción sin puerta.',
  'Analista':'responde preguntas sobre la telemetría. Solo lectura.'
};
const pmEl=$('pm'), pmcap=$('pmcap'), pmDefault=pmcap.textContent;
pmEl.querySelectorAll('tbody td').forEach(td=>{td.tabIndex=0});
function pmFocus(td){
  const tr=td.parentElement, ci=td.cellIndex, rows=[...pmEl.tBodies[0].rows];
  pmEl.classList.add('act');
  pmEl.querySelectorAll('.hr,.hc').forEach(e=>e.classList.remove('hr','hc'));
  [...tr.cells].forEach(c=>c.classList.add('hr'));
  if(ci>0){ rows.forEach(r=>r.cells[ci].classList.add('hc')); pmEl.tHead.rows[0].cells[ci].classList.add('hc'); }
  const a=perm[tr.rowIndex-1];
  pmcap.innerHTML=ci>0
    ? '<b>'+a[0]+'</b> · '+cols[ci-1]+': '+(a[1][ci-1]==='—'?'sin acceso':a[1][ci-1].toLowerCase())+'.'
    : '<b>'+a[0]+'</b>: '+agentNote[a[0]];
}
function pmClear(){
  pmEl.classList.remove('act');
  pmEl.querySelectorAll('.hr,.hc').forEach(e=>e.classList.remove('hr','hc'));
  pmcap.textContent=pmDefault;
}
pmEl.addEventListener('mouseover',e=>{const td=e.target.closest('tbody td'); if(td) pmFocus(td)});
pmEl.addEventListener('mouseleave',pmClear);
pmEl.addEventListener('focusin',e=>{const td=e.target.closest('tbody td'); if(td) pmFocus(td)});
pmEl.addEventListener('focusout',pmClear);

/* ---------- Arquitectura: simular una llamada ---------- */
const arch=document.querySelector('.arch'), simcap=$('simcap'), s1=$('sim1'), s2=$('sim2');
const qn=n=>arch.querySelector('[data-n="'+n+'"]');
const simDefault=simcap.innerHTML;
function clearSim(){arch.querySelectorAll('.on,.bad').forEach(e=>e.classList.remove('on','bad'))}
async function runSim(steps,final){
  s1.disabled=s2.disabled=true; arch.classList.add('sim');
  for(const st of steps){
    clearSim();
    (st.on||[]).forEach(n=>qn(n).classList.add('on'));
    (st.bad||[]).forEach(n=>qn(n).classList.add('bad'));
    simcap.innerHTML=st.t;
    await sleep(st.ms||1600);
  }
  arch.classList.remove('sim'); clearSim(); simcap.innerHTML=final;
  s1.disabled=s2.disabled=false;
}
s1.addEventListener('click',()=>runSim([
  {on:['flow','topes'],t:'<b>1.</b> El orquestador asigna la tarea y fija los topes de costo, rondas y tiempo.'},
  {on:['impl'],t:'<b>2.</b> El implementador pide una respuesta a un modelo.'},
  {on:['gm','ledger'],t:'<b>3.</b> La puerta de modelos aplica los topes y registra la llamada en la bitácora.'},
  {on:['router','mod'],t:'<b>4.</b> Las reglas del router eligen el modelo y la llamada llega a él.'},
  {on:['gm','ledger'],t:'<b>5.</b> La respuesta vuelve por la misma puerta y queda registrada, con su costo.'}
],'<b>Toda llamada pasa por la puerta y deja evidencia.</b>'));
s2.addEventListener('click',()=>runSim([
  {on:['impl'],t:'<b>1.</b> Un agente intenta llamar a internet sin pasar por la puerta.'},
  {bad:['egress'],on:['ledger'],t:'<b>2.</b> La salida a internet está denegada: la llamada se bloquea y el intento queda registrado.',ms:2200}
],'<b>Lo que no pasa por la puerta, no está permitido.</b>'));

/* ---------- Consola ---------- */
const RANGES={
  '7':{n:7,gaps:0,sub:'20 nov – hoy · concepto',lab:['20 nov','23 nov','hoy'],k:[
    ['Tareas',238,0,'','','+12 %','612 corridas',1],['Tiempo de agente',71,0,'',' h','+9 %','hasta 8 a la vez',1],
    ['Costo',3.9,1,'USD ',' k','−2 %','USD 398 por entrega',1],['Intervención humana',15,0,'',' %','+1 pt','espera media 3,6 h',0]]},
  '30':{n:30,gaps:1,sub:'23 oct – hoy · concepto',lab:['23 oct','7 nov','hoy'],k:[
    ['Tareas',1110,0,'','','+38 %','2.674 corridas',1],['Tiempo de agente',347,0,'',' h','+57 %','hasta 10 a la vez',1],
    ['Costo',18.4,1,'USD ',' k','−8 %','USD 412 por entrega',1],['Intervención humana',14,0,'',' %','−3 pts','espera media 3,2 h',1]]},
  '90':{n:90,gaps:4,sub:'25 ago – hoy · concepto',lab:['25 ago','10 oct','hoy'],k:[
    ['Tareas',2980,0,'','','+21 %','7.120 corridas',1],['Tiempo de agente',905,0,'',' h','+34 %','hasta 10 a la vez',1],
    ['Costo',49.7,1,'USD ',' k','−5 %','USD 405 por entrega',1],['Intervención humana',17,0,'',' %','−5 pts','espera media 3,4 h',1]]},
  'all':{n:120,gaps:8,sub:'Desde el inicio · concepto',lab:['jul','sep','hoy'],k:[
    ['Tareas',4310,0,'','','+64 %','10.340 corridas',1],['Tiempo de agente',1320,0,'',' h','+58 %','hasta 10 a la vez',1],
    ['Costo',71.2,1,'USD ',' k','−6 %','USD 409 por entrega',1],['Intervención humana',18,0,'',' %','−4 pts','espera media 3,3 h',1]]}
};
function spark(n,base){let h='';for(let i=0;i<n;i++){const v=Math.max(.08,base*(0.25+R()*0.9)*(i%7>4?.35:1));h+='<i class="'+(i>n-5?'l':'')+'" style="height:'+Math.min(100,v*100).toFixed(0)+'%"></i>'}return h}
function renderKpis(key,animate){
  const r=RANGES[key];
  $('kpis').innerHTML=r.k.map(k=>`<div class="tile"><div class="th"><span>${k[0]}</span><span class="delta${k[7]?'':' bad'}">${k[5]}</span></div><div class="v"><span class="cv" data-to="${k[1]}" data-dec="${k[2]}" data-pre="${k[3]}" data-suf="${k[4]}">${k[3]}${fmtNum(k[1],k[2])}${k[4]}</span></div><div class="s">${k[6]}</div><div class="spark">${spark(30,.9)}</div></div>`).join('');
  $('kpis').querySelectorAll('.cv').forEach(el=>animate?countUp(el):ioCV.observe(el));
}
let dayData=[];
function renderDays(key){
  const r=RANGES[key], n=r.n; dayData=[]; let h='';
  const gapSet=new Set(); while(gapSet.size<r.gaps) gapSet.add(Math.floor(R()*(n-2))+1);
  for(let i=0;i<n;i++){
    const wk=(i%7>4)?.45:1, gap=gapSet.has(i)?0:1;
    const inp=Math.max(.04,(.25+R()*.75)*wk*gap), out=Math.max(.04,inp*(.45+R()*.4));
    dayData.push([inp,out,gap]);
    h+='<div class="d" data-i="'+i+'"><div class="up"><i style="height:'+(inp*100).toFixed(0)+'%"></i></div><div class="dn"><i style="height:'+(out*100).toFixed(0)+'%"></i></div></div>';
  }
  $('days').innerHTML=h+'<div class="dtip" id="dtip" hidden></div>';
  $('dsub').textContent=(n-r.gaps)+' de '+n+' días con agentes';
  $('dxl').innerHTML=r.lab.map(l=>'<span>'+l+'</span>').join('');
  $('csub').textContent=r.sub;
}
const daysEl=$('days');
function hideTip(){const t=$('dtip'); if(t) t.hidden=true; daysEl.classList.remove('dim'); daysEl.querySelectorAll('.hv').forEach(e=>e.classList.remove('hv'))}
daysEl.addEventListener('mouseover',e=>{
  const d=e.target.closest('.d'); if(!d) return;
  const i=+d.dataset.i, v=dayData[i], n=dayData.length, ago=n-1-i, tp=$('dtip');
  const label=ago===0?'Hoy':'Hace '+ago+' día'+(ago>1?'s':'');
  tp.innerHTML='<b>'+label+'</b><br>'+(v[2]?'entrada '+fmtNum(v[0]*1.3,2)+' B · salida '+fmtNum(v[1]*7,1)+' M':'sin actividad de agentes');
  tp.hidden=false;
  tp.style.left=Math.min(Math.max(d.offsetLeft+d.offsetWidth/2,90),daysEl.clientWidth-90)+'px';
  daysEl.querySelectorAll('.hv').forEach(x=>x.classList.remove('hv')); d.classList.add('hv'); daysEl.classList.add('dim');
});
daysEl.addEventListener('mouseleave',hideTip);
document.querySelectorAll('.seg [data-r]').forEach(b=>b.addEventListener('click',()=>{
  document.querySelectorAll('.seg [data-r]').forEach(x=>x.setAttribute('aria-pressed',x===b?'true':'false'));
  renderKpis(b.dataset.r,true); renderDays(b.dataset.r);
}));
renderKpis('30',false); renderDays('30');

/* Traza de una entrega, con reproducción */
$('rt').innerHTML=stages.map(s=>`<div class="rn ${s.k}${s.d.startsWith('espera')?' wait':''}"><i></i><b>${s.t}</b><span>${s.d}<br>USD ${s.c}</span></div>`).join('');
const runp=$('runp'), rtc=$('rtc'), rtEl=$('rt'), rtDefault=rtc.textContent;
runp.addEventListener('click',async()=>{
  runp.disabled=true; rtEl.classList.add('playing');
  const nodes=[...rtEl.querySelectorAll('.rn')]; nodes.forEach(n=>n.classList.remove('done','cur'));
  let acc=0;
  for(let i=0;i<nodes.length;i++){
    const s=stages[i], n=nodes[i];
    n.classList.add('cur');
    rtc.textContent='USD '+acc+' acumulados · '+s.t;
    await tween(acc,acc+s.c,s.c>100?900:450,v=>{rtc.textContent='USD '+Math.round(v)+' acumulados · '+s.t});
    acc+=s.c;
    if(s.d.startsWith('espera')){ rtc.textContent='USD '+acc+' acumulados · espera humana de 26 h'; await sleep(1500); }
    else await sleep(300);
    n.classList.remove('cur'); n.classList.add('done');
  }
  rtc.textContent=rtDefault; rtEl.classList.remove('playing'); nodes.forEach(n=>n.classList.remove('done'));
  runp.disabled=false;
});

/* Modelos */
const fam=[['Familia A · razonamiento','#4C7DFF',10000,50.5,744,92],['Familia B · razonamiento','#33C2FF',592,4.5,80,22],['Familia C · rápido','#7DCBFF',431,2.7,40,16],['Abierto · alojado propio','#3CD077',349,0.96,34,13],['Familia D','#C5CFDF',67,0.33,20,5]];
const fmt=n=>n>=1000?(n/1000).toFixed(1).replace('.',',')+' B':n+' M';
$('models').innerHTML=
  `<div class="tr hd"><span></span><span></span><span class="num">entrada</span><span class="num">salida</span><span class="num">tareas</span></div>`+
  fam.map(f=>`<div class="tr"><span class="n"><i style="background:${f[1]}"></i>${f[0]}</span><span class="bar"><b style="width:${f[5]}%;background:${f[1]}"></b></span><span class="num">${fmt(f[2])}</span><span class="num">${String(f[3]).replace('.',',')} M</span><span class="num">${f[4]}</span></div>`).join('');

/* ---------- Navegación: salto, sección actual, progreso y traza ---------- */
const trace=document.querySelector('.trace'), jb=$('jump'), jm=$('jmenu'), jl=$('jlabel'), prog=document.querySelector('.prog');
const secName=s=>s.dataset.name||(s.querySelector('.lab')?s.querySelector('.lab').textContent:s.id);
const visSections=()=>[...document.querySelectorAll('main.trace > section[id], #view-n > section[id], #view-t > section[id]')].filter(e=>e.offsetParent!==null);
function buildMenu(){
  const ss=visSections(), ctx=ss.filter(s=>s.parentElement.tagName==='MAIN'), vw=ss.filter(s=>s.parentElement.tagName==='DIV');
  const item=s=>'<a href="#'+s.id+'" data-t="'+s.id+'">'+secName(s)+'</a>';
  jm.innerHTML='<h4>Contexto</h4>'+ctx.map(item).join('')+'<h4>'+(vt.hidden?'Vista de negocio':'Vista técnica')+'</h4>'+vw.map(item).join('')+
    '<div class="keys"><kbd>N</kbd> negocio · <kbd>T</kbd> técnica · <kbd>Esc</kbd> cierra</div>';
}
function openMenu(o){ jm.hidden=!o; jb.setAttribute('aria-expanded',o?'true':'false'); if(o){buildMenu(); update();} }
jb.addEventListener('click',e=>{e.stopPropagation(); openMenu(jm.hidden)});
document.addEventListener('click',e=>{ if(!jm.hidden && !jm.contains(e.target) && !jb.contains(e.target)) openMenu(false) });
jm.addEventListener('click',e=>{ if(e.target.closest('a')) openMenu(false) });
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){ openMenu(false); return; }
  if(/INPUT|TEXTAREA|SELECT/.test(e.target.tagName||'')||e.metaKey||e.ctrlKey||e.altKey) return;
  if(e.key==='n'||e.key==='N') setView('n',true);
  if(e.key==='t'||e.key==='T') setView('t',true);
});
function update(){
  const vh=innerHeight, doc=document.documentElement, y=scrollY, max=doc.scrollHeight-vh;
  prog.style.setProperty('--sp',max>0?Math.min(1,y/max).toFixed(4):0);
  const tr=trace.getBoundingClientRect();
  trace.style.setProperty('--fill',Math.max(0,Math.min(tr.height,vh*0.42-tr.top))+'px');
  const labs=[...trace.querySelectorAll('.lab')].filter(l=>l.offsetParent!==null);
  labs.forEach(l=>l.classList.toggle('fut',l.getBoundingClientRect().top>=vh*0.42));
  const reached=labs.filter(l=>!l.classList.contains('fut')), last=reached[reached.length-1];
  labs.forEach(l=>{ if(l!==last) l.classList.remove('cur') });
  if(last && !last.classList.contains('cur')) last.classList.add('cur');
  const ss=visSections(); let curS=ss[0];
  for(const s of ss){ if(s.getBoundingClientRect().top<=vh*0.35) curS=s; }
  if(curS){ jl.textContent=secName(curS); jm.querySelectorAll('a').forEach(a=>a.classList.toggle('on',a.dataset.t===curS.id)); }
}
let ticking=false;
function onScroll(){ if(ticking) return; ticking=true; requestAnimationFrame(()=>{ticking=false;update()}); }
window.__update=update;
addEventListener('scroll',onScroll,{passive:true});
addEventListener('resize',onScroll);

fromHash();
update();
</script>