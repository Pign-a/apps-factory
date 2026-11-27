const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v4.html';
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [name,w,h] of [['desk',1280,900],['tab',820,900],['mob',390,844]]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    p.on('pageerror',e=>errs.push(name+' '+e.message));
    await p.goto(U); await p.waitForTimeout(800);
    await p.evaluate(()=>document.getElementById('lectura').scrollIntoView()); await p.waitForTimeout(700);
    await p.evaluate(()=>scrollBy(0,120)); await p.waitForTimeout(300);
    if(name==='desk'){ await p.hover('.half.t'); await p.waitForTimeout(900); }
    await p.screenshot({path:`s-${name}.png`});
    const ov=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
    await p.click('#b-t'); await p.waitForTimeout(900);
    const ov2=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
    const nav=await p.evaluate(()=>{const n=document.querySelector('.nav').getBoundingClientRect(), vs=document.querySelector('.vs').getBoundingClientRect(); return {navW:Math.round(n.width), vsRight:Math.round(vs.right), navRight:Math.round(n.right)}});
    console.log(name,'overflow:',ov,ov2,JSON.stringify(nav));
    if(name==='mob'){ await p.evaluate(()=>scrollTo(0,0)); await p.waitForTimeout(400); await p.screenshot({path:'s-mob-top.png',clip:{x:0,y:0,width:390,height:420}}); }
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
