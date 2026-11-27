const rail=$('rail'), detail=$('detail'), playBtn=$('play');
const ICO_PLAY='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>';
const ICO_PAUSE='<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1h3v10H2zM7 1h3v10H7z"/></svg>';
let cur=4, timer=null;
function show(i,anim){
  cur=i; const s=stages[i];
  rail.querySelectorAll('.st').forEach((b,j)=>{b.setAttribute('aria-pressed',j===i?'true':'false');b.tabIndex=j===i?0:-1});
  detail.innerHTML=`<div><span class="kind ${s.k}">${s.kd}</span><h3>${i+1}. ${s.t}</h3><p class="meta mono">Etapa ${i+1} de ${stages.length} · USD ${s.c} · ${s.d}</p></div>
  <dl class="dl"><div><dt>Quién</dt><dd>${s.q}</dd></div><div><dt>Hace</dt><dd>${s.h}</dd></div><div><dt>Sale con</dt><dd>${s.s}</dd></div><div><dt>Puerta</dt><dd>${s.g}</dd></div></dl>`;
  if(anim){detail.classList.remove('swap');void detail.offsetWidth;detail.classList.add('swap')}
}
function stopPlay(){ if(timer){clearInterval(timer);timer=null} playBtn.innerHTML=ICO_PLAY+' Recorrer el proceso'; }
rail.innerHTML=stages.map(s=>`<button class="st ${s.k}" type="button" aria-pressed="false"><i></i><b>${s.t}</b><span class="mono">${s.kd}</span></button>`).join('');
rail.querySelectorAll('.st').forEach((b,i)=>{
  b.addEventListener('click',()=>{stopPlay();show(i,true)});
  b.addEventListener('keydown',e=>{
    let j=null;
    if(e.key==='ArrowRight')j=Math.min(i+1,stages.length-1);
    else if(e.key==='ArrowLeft')j=Math.max(i-1,0);
    else if(e.key==='Home')j=0;
    else if(e.key==='End')j=stages.length-1;
    if(j!==null){e.preventDefault();stopPlay();show(j,true);rail.children[j].focus();}
  });
});
playBtn.addEventListener('click',()=>{
  if(timer){stopPlay();return}
  show(0,true); playBtn.innerHTML=ICO_PAUSE+' Pausar';
  rail.children[0].scrollIntoView({inline:'center',block:'nearest'});
  timer=setInterval(()=>{
    if(cur>=stages.length-1){stopPlay();return}
    show(cur+1,true);
    rail.children[cur].scrollIntoView({inline:'center',block:'nearest',behavior:'smooth'});
  },2600);
});
show(4,false);