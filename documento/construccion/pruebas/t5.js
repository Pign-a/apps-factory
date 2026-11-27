const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v2.html';
(async () => {
  const b = await chromium.launch();
  const d = await b.newPage({ viewport:{width:1280,height:900} });
  await d.goto(U); await d.waitForTimeout(600);
  const r = await d.evaluate(()=>{
    const tl=document.querySelectorAll('.tl')[1]; const its=[...tl.querySelectorAll('.it')];
    return {dcTops:[...new Set(its.map(i=>Math.round(i.querySelector('.dc').getBoundingClientRect().top)))], dotOff:Math.max(...its.map(it=>Math.abs((it.querySelector('i').getBoundingClientRect().top+12)-(it.getBoundingClientRect().top+12)))) };
  });
  console.log('desk dc tops (debe ser 1 valor):', JSON.stringify(r));
  await (await d.$('#n-proceso')).screenshot({path:'v2-n-proceso.png'});
  const m = await b.newPage({ viewport:{width:390,height:844} });
  const errs=[]; m.on('pageerror',e=>errs.push(e.message));
  await m.goto(U); await m.waitForTimeout(600);
  for (const id of ['n-proceso','n-cliente']) await (await m.$('#'+id)).screenshot({path:`m2-${id}.png`});
  await m.click('#b-t'); await m.waitForTimeout(700);
  for (const id of ['t-arquitectura','t-permisos']) await (await m.$('#'+id)).screenshot({path:`m2-${id}.png`});
  console.log('mob overflow:', await m.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth), errs.join('|')||'sin errores');
  await b.close();
})();
