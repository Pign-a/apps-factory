const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v2.html';
(async () => {
  const b = await chromium.launch();
  const d = await b.newPage({ viewport:{width:1280,height:900} });
  await d.goto(U); await d.waitForTimeout(700);
  await d.screenshot({path:'v-ctx.png',clip:{x:0,y:0,width:1280,height:1500},fullPage:true});
  for (const id of ['idea','partida','lectura','n-promesa','n-proceso','n-costo','n-riesgos','n-cliente']) { await (await d.$('#'+id)).screenshot({path:`v-${id}.png`}); }
  await d.click('#b-t'); await d.waitForTimeout(800);
  for (const id of ['t-arquitectura','t-proceso','t-permisos','t-controles','t-despliegue','t-modelos','t-evidencia']) { await (await d.$('#'+id)).screenshot({path:`v-${id}.png`}); }
  const m = await b.newPage({ viewport:{width:390,height:844} });
  await m.goto(U); await m.waitForTimeout(600);
  for (const id of ['idea','n-proceso','n-costo']) { await (await m.$('#'+id)).screenshot({path:`m-${id}.png`}); }
  await m.click('#b-t'); await m.waitForTimeout(700);
  for (const id of ['t-arquitectura','t-permisos']) { await (await m.$('#'+id)).screenshot({path:`m-${id}.png`}); }
  console.log('overflow mob tec:', await m.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth));
  await b.close();
})();
