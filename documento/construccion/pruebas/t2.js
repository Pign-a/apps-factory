const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v2.html';
(async () => {
  const b = await chromium.launch(); const errs=[];
  for (const [name,w,h] of [['desk',1280,900],['tab',820,900],['mob',390,844]]) {
    const p = await b.newPage({ viewport:{width:w,height:h} });
    p.on('pageerror',e=>errs.push(name+' pageerror '+e.message));
    p.on('console',m=>{if(m.type()==='error')errs.push(name+' console '+m.text())});
    await p.goto(U); await p.waitForTimeout(700);
    const m = await p.evaluate(()=>{
      const o={};
      o.overflow=document.documentElement.scrollWidth>document.documentElement.clientWidth;
      // pn: pares alineados
      const y=[...document.querySelectorAll('.pn .yes li')].map(e=>e.getBoundingClientRect()), n=[...document.querySelectorAll('.pn .no li')].map(e=>e.getBoundingClientRect());
      o.pn=y.map((r,i)=>[+r.top.toFixed(1),+(n[i]?n[i].top:0).toFixed(1),+r.height.toFixed(1),+(n[i]?n[i].height:0).toFixed(1)]);
      // timelines: centro del punto vs linea
      o.tl=[...document.querySelectorAll('.tl')].map(tl=>{
        const its=[...tl.querySelectorAll('.it')].filter(e=>e.offsetParent);
        const vertical=getComputedStyle(its[0],'::before').width==='2px';
        const r=its.map(it=>{const ir=it.getBoundingClientRect(), d=it.querySelector('i').getBoundingClientRect();
          return vertical? +((d.left+d.width/2)-(ir.left+12)).toFixed(2) : +((d.top+d.height/2)-(ir.top+12)).toFixed(2)});
        return {n:its.length,vertical,maxOff:Math.max(...r.map(Math.abs))};
      });
      // kp: columnas iguales
      o.kp=[...document.querySelectorAll('.kp')].filter(e=>e.offsetParent).map(k=>[...k.children].map(c=>+c.getBoundingClientRect().width.toFixed(0)));
      return o;
    });
    console.log(name, JSON.stringify(m));
    await p.screenshot({path:`n-${name}.png`,fullPage:true});
    // vista técnica
    await p.click('#b-t'); await p.waitForTimeout(900);
    const t = await p.evaluate(()=>{
      const o={};
      o.overflow=document.documentElement.scrollWidth>document.documentElement.clientWidth;
      o.hash=location.hash;
      o.layers=[...document.querySelectorAll('.layer')].map(l=>{const bs=[...l.querySelectorAll('.lc b')].map(b=>b.getBoundingClientRect());const tops=[...new Set(bs.map(r=>Math.round(r.top)))];const rows=tops.map(t=>bs.filter(r=>Math.round(r.top)===t));return rows.map(rw=>({n:rw.length,w:[...new Set(rw.map(r=>Math.round(r.width)))].length, h:[...new Set(rw.map(r=>Math.round(r.height)))].length, right:Math.round(Math.max(...rw.map(r=>r.right)))}))});
      o.laneRight=Math.round(document.querySelector('.layer .lc').getBoundingClientRect().right);
      const rn=[...document.querySelectorAll('#rail .st')].map(n=>{const nr=n.getBoundingClientRect(),c=n.querySelector('i').getBoundingClientRect();return Math.abs((c.left+c.width/2)-(nr.left+nr.width/2))});
      o.railDx=Math.max(...rn);
      return o;
    });
    console.log(name,'tec', JSON.stringify(t));
    await p.screenshot({path:`t-${name}.png`,fullPage:true});
    await p.close();
  }
  console.log(errs.join('\n')||'sin errores');
  await b.close();
})();
