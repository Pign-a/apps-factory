const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch();
  const u='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps.html';
  for (const [name,w] of [['desk',1280],['tab',820],['mob',390]]) {
    const p = await b.newPage({ viewport:{width:w,height:900} });
    await p.goto(u); await p.waitForTimeout(600);
    const r = await p.evaluate(()=>{
      const out={};
      // Rieles horizontales: centro del círculo vs centro de la línea y del nodo
      for (const [key,sel,ic] of [['rail','.rail .st','i'],['traza','.rt .rn','i']]) {
        const nodes=[...document.querySelectorAll(sel)];
        const rows=nodes.map(n=>{
          const nr=n.getBoundingClientRect(), c=n.querySelector(ic).getBoundingClientRect();
          const cs=getComputedStyle(n,'::before');
          const lineTop=parseFloat(cs.top), lineH=parseFloat(cs.height);
          return {dx:+((c.left+c.width/2)-(nr.left+nr.width/2)).toFixed(2), dy:+((c.top+c.height/2-nr.top)-(lineTop+lineH/2)).toFixed(2), w:+nr.width.toFixed(1), labelTop:+(n.querySelector('span').getBoundingClientRect().top-nr.top).toFixed(1)};
        });
        out[key]={maxAbsDx:Math.max(...rows.map(r=>Math.abs(r.dx))), maxAbsDy:Math.max(...rows.map(r=>Math.abs(r.dy))), widths:[...new Set(rows.map(r=>r.w))], kindLabelTops:[...new Set(rows.map(r=>r.labelTop))]};
        // solapamiento entre círculos vecinos
        const cs=nodes.map(n=>n.querySelector(ic).getBoundingClientRect());
        out[key].minGap=Math.min(...cs.slice(1).map((c,i)=>+(c.left-cs[i].right).toFixed(1)));
      }
      // Traza vertical: centro del punto vs centro de la línea
      const tr=document.querySelector('.trace'), trr=tr.getBoundingClientRect();
      const lx=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--lx'));
      const tp=parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--tp'));
      const lineCenter=trr.left+parseFloat(getComputedStyle(tr,'::before').left)+parseFloat(getComputedStyle(tr,'::before').width)/2;
      const dots=[...document.querySelectorAll('.lab')].map(l=>{
        const lr=l.getBoundingClientRect(), cs=getComputedStyle(l,'::before');
        const left=lr.left+parseFloat(cs.left), wdt=parseFloat(cs.width);
        return +((left+wdt/2)-lineCenter).toFixed(2);
      });
      out.vertical={lineCenterX:+lineCenter.toFixed(1), dotOffsets:[...new Set(dots)], lx, tp};
      out.scrollW=document.documentElement.scrollWidth<=document.documentElement.clientWidth;
      return out;
    });
    console.log(name, JSON.stringify(r));
    await p.close();
  }
  await b.close();
})();
