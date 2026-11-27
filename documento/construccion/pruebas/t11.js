const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v5.html';
const ok=(c,m)=>console.log((c?'OK   ':'FALLA ')+m);
(async () => {
  const b = await chromium.launch(); const errs=[];
  const p = await b.newPage({ viewport:{width:1280,height:900} });
  p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
  await p.goto(U); await p.waitForTimeout(1200);
  ok(await p.evaluate(()=>typeof window.Lenis==='function' && document.documentElement.classList.contains('lenis')),'Lenis cargó y está activo');
  ok(await p.evaluate(()=>document.getElementById('after').hidden),'antes de elegir, lo que sigue a la decisión no existe en la página');
  // scroll suave: una rueda y se mide la trayectoria
  await p.mouse.move(640,500);
  const y0=await p.evaluate(()=>scrollY);
  await p.mouse.wheel(0,600);
  const ys=[]; for(let i=0;i<14;i++){ await p.waitForTimeout(60); ys.push(await p.evaluate(()=>Math.round(scrollY))); }
  console.log('trayectoria tras una rueda de 600:',JSON.stringify(ys));
  const distinct=new Set(ys).size;
  ok(distinct>=7 && ys[0]<ys[ys.length-1]*0.8,'el scroll acelera y desacelera de forma gradual (no salta)');
  // llegar a la decisión y empujar más
  for(let i=0;i<30;i++){ await p.mouse.wheel(0,500); await p.waitForTimeout(120); }
  await p.waitForTimeout(2500);
  const g=await p.evaluate(()=>({y:Math.round(scrollY),max:Math.round(document.documentElement.scrollHeight-innerHeight),split:Math.round(document.getElementById('sp').getBoundingClientRect().top),hint:!document.getElementById('gatehint').hidden}));
  console.log('en la puerta:',JSON.stringify(g));
  ok(g.y>=g.max-2 && g.split>=84 && g.split<200 && g.hint,'la página termina en la decisión, que queda a la vista, con el aviso');
  await p.mouse.wheel(0,1500); await p.waitForTimeout(1500);
  ok(await p.evaluate((y)=>Math.round(scrollY)===y,g.y),'empujar más no avanza: no se puede seguir hasta elegir');
  await p.screenshot({path:'g-gate.png'});
  // se puede volver hacia arriba
  await p.mouse.wheel(0,-700); await p.waitForTimeout(1500);
  ok(await p.evaluate((y)=>scrollY<y-300,g.y),'sí se puede volver hacia arriba');
  // el menú muestra lo bloqueado
  await p.click('#jump'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>!!document.querySelector('#jmenu a.lock')),'el mapa marca lo que se abre al elegir');
  await p.screenshot({path:'g-menu.png',clip:{x:0,y:0,width:1280,height:640}});
  await p.keyboard.press('Escape');
  // elegir
  await p.evaluate(()=>document.getElementById('lectura').scrollIntoView()); await p.waitForTimeout(1500);
  await p.hover('.half.t'); await p.waitForTimeout(600);
  await p.click('.half.t'); await p.waitForTimeout(3200);
  const c=await p.evaluate(()=>({after:!document.getElementById('after').hidden,t:!document.getElementById('view-t').hidden,y:Math.round(scrollY),vh:Math.round(document.getElementById('t-inicio').getBoundingClientRect().top),hint:document.getElementById('gatehint').hidden,cur:document.querySelector('.half.t').dataset.cur}));
  console.log('tras elegir técnica:',JSON.stringify(c));
  ok(c.after && c.t && c.hint && c.cur==='1' && c.vh<300,'elegir abre la vista, oculta el aviso y lleva al inicio de esa vista');
  // círculos del proceso: no recortados
  await p.evaluate(()=>document.getElementById('t-proceso').scrollIntoView()); await p.waitForTimeout(1500);
  const clip=await p.evaluate(()=>{
    const out={};
    for(const [k,sel] of [['rail','#rail'],['pipeline','#t-despliegue .rail'],['traza','#rt']]){
      const c=document.querySelector(sel); const cr=c.getBoundingClientRect();
      const tops=[...c.querySelectorAll('i')].map(i=>i.getBoundingClientRect().top-cr.top);
      out[k]=Math.round(Math.min(...tops)*10)/10;
    }
    return out;
  });
  console.log('espacio sobre los círculos (px):',JSON.stringify(clip));
  ok(clip.rail>=10 && clip.pipeline>=10 && clip.traza>=12,'los círculos tienen margen arriba y no se recortan');
  await (await p.$('#t-proceso')).screenshot({path:'g-rail.png'});
  await p.evaluate(()=>document.getElementById('t-despliegue').scrollIntoView()); await p.waitForTimeout(1200);
  await (await p.$('#t-despliegue .rail')).screenshot({path:'g-pipe.png'});
  // enlace profundo
  const q = await b.newPage({ viewport:{width:1280,height:900} });
  q.on('pageerror',e=>errs.push('deep '+e.message));
  await q.goto(U+'#t-permisos'); await q.waitForTimeout(1500);
  console.log('enlace profundo #t-permisos:',JSON.stringify(await q.evaluate(()=>({after:!document.getElementById('after').hidden,t:!document.getElementById('view-t').hidden,top:Math.round(document.getElementById('t-permisos').getBoundingClientRect().top)}))));
  ok(await q.evaluate(()=>!document.getElementById('after').hidden && !document.getElementById('view-t').hidden && Math.abs(document.getElementById('t-permisos').getBoundingClientRect().top)<200),'un enlace a una sección salta la puerta y llega a esa sección');
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
