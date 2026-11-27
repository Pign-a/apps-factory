const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const u='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps.html';
  const d = await b.newPage({ viewport:{width:1280,height:900} });
  await d.goto(u); await d.waitForTimeout(700);
  await d.screenshot({ path:'c-top.png', clip:{x:0,y:0,width:1280,height:1000}, fullPage:true });
  for (const id of ['proceso','despliegue','consola','evidencia']) {
    const el = await d.$('#'+id); await el.screenshot({ path:`c-${id}.png` });
  }
  const m = await b.newPage({ viewport:{width:390,height:844} });
  await m.goto(u); await m.waitForTimeout(700);
  await m.screenshot({ path:'m-top.png', clip:{x:0,y:0,width:390,height:900}, fullPage:true });
  const el = await m.$('#consola'); await el.screenshot({ path:'m-consola.png' });
  await b.close();
})();
