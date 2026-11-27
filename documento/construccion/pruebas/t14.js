const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v5.html';
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [n,w,h] of [['desk',1280,900],['tab',820,900],['mob',390,844]]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    p.on('pageerror',e=>errs.push(n+' '+e.message));
    await p.goto(U); await p.waitForTimeout(900);
    const m=await p.evaluate(()=>{
      const r=s=>document.querySelector(s).getBoundingClientRect();
      const bn=document.querySelector('.bn'), vs=r('.vs'), br=r('.brand'), st=r('.stepper'), nav=r('.nav');
      return {bnClipped:bn.scrollWidth>bn.clientWidth+1, bnShown:getComputedStyle(bn).display!=='none', brandRight:Math.round(br.right), stepperLeft:Math.round(st.left), vsLeft:Math.round(vs.left), navRight:Math.round(nav.right), vsRight:Math.round(vs.right), overflow:document.documentElement.scrollWidth>document.documentElement.clientWidth, title:document.title};
    });
    console.log(n,JSON.stringify(m));
    if(n==='desk') await p.screenshot({path:'f-top.png',clip:{x:0,y:0,width:1280,height:520}});
    if(n==='tab') await p.screenshot({path:'f-top-tab.png',clip:{x:0,y:0,width:820,height:200}});
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
