const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v3.html';
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [name,w,h] of [['mob',390,844],['tab',820,900],['desk',1280,900]]) {
    const p = await b.newPage({ viewport:{width:w,height:h}, hasTouch:name==='mob', isMobile:name==='mob' });
    p.on('pageerror',e=>errs.push(name+' '+e.message));
    await p.goto(U); await p.waitForTimeout(700);
    let ov=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
    await p.evaluate(()=>scrollTo(0,1400)); await p.waitForTimeout(400);
    if(name==='mob'){ await p.tap('#jump'); await p.waitForTimeout(300); await p.screenshot({path:'i-mob-menu.png'}); await p.tap('#jmenu a[data-t="idea"]'); await p.waitForTimeout(700); }
    await p.click('#b-t'); await p.waitForTimeout(900);
    const ov2=await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth);
    // encuentra desbordes reales
    const bad=await p.evaluate(()=>{const vw=document.documentElement.clientWidth,out=[];for(const e of document.querySelectorAll('body *')){const r=e.getBoundingClientRect();if(r.width>0&&r.right>vw+1&&e.offsetParent!==null){let a=e.parentElement,c=false;while(a&&a!==document.body){const o=getComputedStyle(a).overflowX;if(o==='auto'||o==='scroll'||o==='hidden'){c=true;break}a=a.parentElement}if(!c)out.push(e.tagName+'.'+e.className+' '+Math.round(r.right))}}return out.slice(0,5)});
    console.log(name,'overflow negocio:',ov,'técnica:',ov2,JSON.stringify(bad));
    if(name==='mob'){ await p.evaluate(()=>document.getElementById('t-arquitectura').scrollIntoView()); await p.waitForTimeout(500); await p.screenshot({path:'i-mob-arch.png'}); }
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
