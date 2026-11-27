const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v5.html';
(async () => {
  const b = await chromium.launch();
  for (const [w,h] of [[1440,1080],[1280,900],[1280,800],[1366,768],[1280,700],[1100,650]]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    await p.goto(U); await p.waitForTimeout(900);
    await p.mouse.move(w/2,h/2);
    for(let i=0;i<40;i++){ await p.mouse.wheel(0,500); await p.waitForTimeout(90); }
    await p.waitForTimeout(2200);
    const r=await p.evaluate(()=>{const sp=document.getElementById('sp').getBoundingClientRect(),hn=document.getElementById('gatehint').getBoundingClientRect();return {y:Math.round(scrollY),max:Math.round(document.documentElement.scrollHeight-innerHeight),spTop:Math.round(sp.top),spBottom:Math.round(sp.bottom),hintBottom:Math.round(hn.bottom),vh:innerHeight}});
    console.log(w+'x'+h, JSON.stringify(r), r.spTop>=88?'OK: la decisión queda completa bajo la barra':'AJUSTAR: se pega a la barra');
    if(h===900) await p.screenshot({path:'g-gate2.png'});
    await p.close();
  }
  await b.close();
})();
