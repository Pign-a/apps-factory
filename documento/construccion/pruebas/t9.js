const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v4.html';
const ok=(c,m)=>console.log((c?'OK   ':'FALLA ')+m);
(async () => {
  const b = await chromium.launch(); const errs=[];
  const p = await b.newPage({ viewport:{width:1280,height:900} });
  p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
  await p.goto(U); await p.waitForTimeout(900);
  await p.screenshot({path:'k-top.png'});
  console.log('overflow:',await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth));
  // trazas
  console.log('trazas:',await p.evaluate(()=>document.querySelectorAll('.trace').length), 'heads:',await p.evaluate(()=>document.querySelectorAll('.trace .head').length));
  // llenado de puntos mientras se acerca la punta: scroll en pasos y mira --f de "La idea"
  const idea=await p.evaluate(()=>{const l=document.querySelector('#idea .lab');return l.getBoundingClientRect().top+scrollY});
  const fs=[];
  for(const off of [650,560,500,460,430,400,370]){ await p.evaluate(y=>scrollTo(0,y),idea-off); await p.waitForTimeout(160);
    fs.push(await p.evaluate(()=>{const l=document.querySelector('#idea .lab');return [parseFloat(l.style.getPropertyValue('--f')),l.classList.contains('fut'),l.classList.contains('cur')]})); }
  console.log('f de "La idea" al acercarse la punta:',JSON.stringify(fs));
  ok(fs[0][0]===0 && fs[fs.length-1][0]===1 && fs.some(x=>x[0]>0&&x[0]<1),'el punto se llena de forma progresiva al llegar la punta');
  await p.evaluate(y=>scrollTo(0,y),idea-448); await p.waitForTimeout(250);
  const box=await p.evaluate(()=>{const l=document.querySelector('#idea .lab').getBoundingClientRect();return {x:l.left-70,y:l.top-60}});
  await p.screenshot({path:'k-dot-mid.png',clip:{x:Math.max(0,box.x),y:Math.max(0,box.y),width:420,height:150}});
  await p.evaluate(y=>scrollTo(0,y),idea-300); await p.waitForTimeout(300);
  await p.screenshot({path:'k-dot-done.png',clip:{x:Math.max(0,box.x),y:Math.max(0,box.y-130),width:420,height:200}});
  // nav: paso siguiente / anterior y compacta
  await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(400);
  const l0=await p.evaluate(()=>[document.getElementById('jlabel').textContent,document.getElementById('jcount').textContent,document.getElementById('prev').disabled]);
  await p.click('#next'); await p.waitForTimeout(1100);
  const l1=await p.evaluate(()=>[document.getElementById('jlabel').textContent,document.getElementById('jcount').textContent,document.querySelector('.nav').classList.contains('compact')]);
  console.log('nav:',JSON.stringify(l0),'->',JSON.stringify(l1));
  ok(l0[0]==='Inicio' && l0[2] && l1[0]==='La idea','el paso siguiente avanza a la sección siguiente');
  await p.click('#jump'); await p.waitForTimeout(350);
  await p.screenshot({path:'k-menu.png',clip:{x:0,y:0,width:1280,height:760}});
  ok(await p.evaluate(()=>document.querySelectorAll('#jmenu a').length>=10 && document.querySelectorAll('#jmenu a.seen').length>=1 && !!document.querySelector('#jmenu a.on')),'el mapa muestra secciones, vistas ya leídas y la actual');
  await p.keyboard.press('Escape');
  // pantalla dividida
  await p.evaluate(()=>document.getElementById('lectura').scrollIntoView()); await p.waitForTimeout(900);
  await p.evaluate(()=>scrollBy(0,150)); await p.waitForTimeout(400);
  await p.screenshot({path:'k-split.png'});
  await p.hover('.half.n'); await p.waitForTimeout(900);
  const wn=await p.evaluate(()=>[...document.querySelectorAll('.half')].map(h=>Math.round(h.getBoundingClientRect().width)));
  console.log('anchos con hover en negocio:',JSON.stringify(wn));
  ok(wn[0]>wn[1]*1.5,'la mitad en foco se expande y la otra se contrae');
  await p.screenshot({path:'k-split-n.png'});
  await p.hover('.half.t'); await p.waitForTimeout(900);
  await p.screenshot({path:'k-split-t.png'});
  // elegir técnica
  await p.click('.half.t'); await p.waitForTimeout(350);
  await p.screenshot({path:'k-split-go.png'});
  await p.waitForTimeout(2200);
  const v=await p.evaluate(()=>({t:!document.getElementById('view-t').hidden,hash:location.hash,th:document.querySelector('.vs').style.getPropertyValue('--tx'),y:scrollY}));
  console.log('elegida técnica:',JSON.stringify(v));
  ok(v.t && v.hash==='#tecnica' && v.y>1500,'elegir una mitad abre esa vista y navega hasta ella');
  await p.screenshot({path:'k-after.png'});
  // interruptor con pieza deslizante
  await p.click('#b-n'); await p.waitForTimeout(600);
  const tx=await p.evaluate(()=>document.querySelector('.vs').style.getPropertyValue('--tx'));
  console.log('tx tras volver a negocio:',tx);
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
