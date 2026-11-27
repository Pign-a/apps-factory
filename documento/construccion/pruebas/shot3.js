const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const u='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps.html';
  const d = await b.newPage({ viewport:{width:1280,height:900}, deviceScaleFactor:2 });
  await d.goto(u); await d.waitForTimeout(600);
  await (await d.$('#rail')).screenshot({ path:'z-rail.png' });
  await (await d.$('#rt')).screenshot({ path:'z-rt.png' });
  const s = await d.$('#que-es'); await s.screenshot({ path:'z-vert.png' });
  await b.close();
})();
