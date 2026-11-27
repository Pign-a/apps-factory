/* ---------- Costo (negocio): barra y tabla vinculadas ---------- */
const seg=[['Entender al cliente',12,'#C9D1DD'],['Acordar qué se construye',28,'#9DAABD'],['Construir y verificar',293,'#0B1D33'],['Aceptar y liberar',34,'#6C7D96'],['Operar y medir',45,'#3C506B']];
const tot=seg.reduce((a,s)=>a+s[1],0);
const pct=v=>(v/tot*100).toFixed(1).replace('.',',')+' %';
const sbw=$('sbw'), sb=$('sb'), sbt=$('sbt'), tip=$('sbtip');
sb.innerHTML=seg.map((s,i)=>`<button type="button" class="sg" data-i="${i}" style="flex:${s[1]};background:${s[2]}" aria-label="${s[0]}: USD ${s[1]}, ${pct(s[1])}"></button>`).join('');
sbt.innerHTML=`<thead><tr><th>Paso</th><th style="text-align:right;width:110px">USD</th><th style="text-align:right;width:110px">Del total</th></tr></thead><tbody>`+
  seg.map((s,i)=>`<tr data-i="${i}"><td><span class="sw2" style="background:${s[2]}"></span>${s[0]}</td><td style="text-align:right;font-variant-numeric:tabular-nums">${s[1]}</td><td style="text-align:right;font-variant-numeric:tabular-nums">${pct(s[1])}</td></tr>`).join('')+
  `<tr><td style="border-bottom:1px solid var(--navy)">Total por entrega</td><td style="text-align:right;border-bottom:1px solid var(--navy);font-variant-numeric:tabular-nums">${tot}</td><td style="text-align:right;border-bottom:1px solid var(--navy)">100 %</td></tr></tbody>`;
function hl(i){
  const on=i!==null;
  sb.classList.toggle('dim',on); sbt.classList.toggle('dim',on);
  sb.querySelectorAll('.sg').forEach((e,j)=>e.classList.toggle('hl',j===i));
  sbt.querySelectorAll('tbody tr[data-i]').forEach(r=>r.classList.toggle('hl',+r.dataset.i===i));
  if(!on){tip.hidden=true;return}
  const r=sb.querySelectorAll('.sg')[i].getBoundingClientRect(), w=sbw.getBoundingClientRect();
  tip.innerHTML='<b>'+seg[i][0]+'</b><br>USD '+seg[i][1]+' · '+pct(seg[i][1]);
  tip.hidden=false;
  tip.style.left=Math.min(Math.max(r.left-w.left+r.width/2,90),w.width-90)+'px';
}
sb.querySelectorAll('.sg').forEach((e,i)=>{
  e.addEventListener('mouseenter',()=>hl(i)); e.addEventListener('focus',()=>hl(i));
  e.addEventListener('mouseleave',()=>hl(null)); e.addEventListener('blur',()=>hl(null));
});
sbt.querySelectorAll('tbody tr[data-i]').forEach(r=>{
  const i=+r.dataset.i; r.addEventListener('mouseenter',()=>hl(i)); r.addEventListener('mouseleave',()=>hl(null));
});

