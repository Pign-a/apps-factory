const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v2.html';
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport:{width:390,height:844} });
  await p.goto(U); await p.waitForTimeout(500);
  await p.click('#b-t'); await p.waitForTimeout(700);
  const r = await p.evaluate(()=>{
    const vw=document.documentElement.clientWidth, out=[];
    for(const e of document.querySelectorAll('#view-t *')){
      const r=e.getBoundingClientRect();
      if(r.width>0 && r.right>vw+1){
        // ignorar si algún ancestro hace scroll horizontal
        let a=e.parentElement, clipped=false;
        while(a && a!==document.body){const o=getComputedStyle(a).overflowX; if(o==='auto'||o==='scroll'||o==='hidden'){clipped=true;break} a=a.parentElement}
        if(!clipped) out.push(e.tagName+'.'+(e.className||'')+' right='+Math.round(r.right)+' w='+Math.round(r.width));
      }
    }
    return {vw, sw:document.documentElement.scrollWidth, out:out.slice(0,12)};
  });
  console.log(JSON.stringify(r,null,1));
  await b.close();
})();
