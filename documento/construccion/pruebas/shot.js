const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const errs = [];
  for (const [name, w, h] of [['desk',1280,900],['mob',390,844]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, deviceScaleFactor:1 });
    p.on('pageerror', e => errs.push(name+' pageerror: '+e.message));
    p.on('console', m => { if (m.type()==='error') errs.push(name+' console: '+m.text()); });
    await p.goto('file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps.html');
    await p.waitForTimeout(800);
    const over = await p.evaluate(()=>({sw:document.documentElement.scrollWidth, cw:document.documentElement.clientWidth, h:document.documentElement.scrollHeight}));
    console.log(name, JSON.stringify(over));
    await p.screenshot({ path: `shot-${name}.png`, fullPage:true });
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
