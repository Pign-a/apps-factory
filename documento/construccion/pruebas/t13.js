const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v5.html';
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [n,w,h] of [['mob',390,844],['tab',820,1000]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, hasTouch:n==='mob' });
    p.on('pageerror',e=>errs.push(n+' '+e.message));
    await p.goto(U); await p.waitForTimeout(900);
    await p.evaluate(()=>scrollTo(0,document.documentElement.scrollHeight)); await p.waitForTimeout(600);
    const g=await p.evaluate(()=>({end:Math.round(document.documentElement.scrollHeight-innerHeight),y:Math.round(scrollY),ov:document.documentElement.scrollWidth>document.documentElement.clientWidth,hint:!document.getElementById('gatehint').hidden,after:document.getElementById('after').hidden}));
    await p.click('.half.n'); await p.waitForTimeout(2600);
    const c=await p.evaluate(()=>({after:!document.getElementById('after').hidden,n:!document.getElementById('view-n').hidden,ov:document.documentElement.scrollWidth>document.documentElement.clientWidth,top:Math.round(document.getElementById('n-inicio').getBoundingClientRect().top)}));
    console.log(n,'puerta:',JSON.stringify(g),'| tras elegir:',JSON.stringify(c));
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
