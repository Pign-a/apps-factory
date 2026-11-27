const { chromium } = require('playwright');
const U='file:///tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/fabrica-de-apps-v3.html';
const ok=(c,m)=>console.log((c?'OK   ':'FALLA ')+m);
(async () => {
  const b = await chromium.launch(); const errs=[];
  const p = await b.newPage({ viewport:{width:1280,height:900} });
  p.on('pageerror',e=>errs.push('pageerror '+e.message)); p.on('console',m=>{if(m.type()==='error')errs.push('console '+m.text())});
  await p.goto(U); await p.waitForTimeout(800);
  ok(await p.evaluate(()=>document.querySelector('.kp .cv').textContent==='3'),'cifras en reposo muestran el valor final');
  // scroll y traza
  await p.evaluate(()=>scrollTo(0,1900)); await p.waitForTimeout(500);
  const st=await p.evaluate(()=>({fill:document.querySelector('.trace').style.getPropertyValue('--fill'),sp:document.querySelector('.prog').style.getPropertyValue('--sp'),lab:document.getElementById('jlabel').textContent,cur:document.querySelectorAll('.lab.cur').length,fut:document.querySelectorAll('.lab.fut').length}));
  console.log('scroll:',JSON.stringify(st));
  ok(parseFloat(st.fill)>500 && parseFloat(st.sp)>0 && st.cur===1,'la traza se rellena, hay un punto actual y progreso');
  // menu de salto
  await p.click('#jump'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>!document.getElementById('jmenu').hidden && document.querySelectorAll('#jmenu a').length>8),'el menú de salto abre con secciones');
  await p.screenshot({path:'i-menu.png',clip:{x:0,y:0,width:1280,height:640}});
  await p.click('#jmenu a[data-t="n-costo"]'); await p.waitForTimeout(900);
  ok(await p.evaluate(()=>document.getElementById('jmenu').hidden),'el menú se cierra al elegir');
  // hover costo
  const sg=await p.$('.sb .sg:nth-child(3)'); await sg.hover(); await p.waitForTimeout(300);
  const c=await p.evaluate(()=>({tipHidden:document.getElementById('sbtip').hidden,tip:document.getElementById('sbtip').textContent,dim:document.getElementById('sbt').classList.contains('dim'),hl:document.querySelectorAll('#sbt tr.hl').length}));
  console.log('costo:',JSON.stringify(c));
  ok(!c.tipHidden && c.dim && c.hl===1,'barra y tabla vinculadas, con tooltip');
  await (await p.$('#n-costo')).screenshot({path:'i-costo.png'});
  // atajo T
  await p.mouse.move(5,5); await p.keyboard.press('t'); await p.waitForTimeout(900);
  ok(await p.evaluate(()=>!document.getElementById('view-t').hidden && document.getElementById('view-n').hidden && location.hash==='#tecnica'),'atajo T cambia a la vista técnica y actualiza el hash');
  // proceso: flechas y recorrer
  await p.evaluate(()=>document.getElementById('t-proceso').scrollIntoView()); await p.waitForTimeout(400);
  await p.focus('#rail .st[aria-pressed="true"]'); await p.keyboard.press('ArrowRight'); await p.waitForTimeout(400);
  ok(await p.evaluate(()=>document.querySelector('#detail h3').textContent.startsWith('6.')),'flecha derecha avanza a la etapa 6');
  await p.click('#play'); await p.waitForTimeout(500);
  const d1=await p.evaluate(()=>document.querySelector('#detail h3').textContent);
  await p.waitForTimeout(2900);
  const d2=await p.evaluate(()=>document.querySelector('#detail h3').textContent);
  console.log('recorrer:',d1,'->',d2);
  ok(d1.startsWith('1.') && d2.startsWith('2.'),'recorrer avanza solo cada ~2,6 s');
  await p.click('#play'); await p.waitForTimeout(300);
  ok(await p.evaluate(()=>document.getElementById('play').textContent.includes('Recorrer')),'se puede pausar');
  // arquitectura
  await p.evaluate(()=>document.getElementById('t-arquitectura').scrollIntoView()); await p.waitForTimeout(400);
  await p.click('#sim1'); await p.waitForTimeout(3300);
  await p.screenshot({path:'i-sim.png'});
  const sm=await p.evaluate(()=>({cap:document.getElementById('simcap').textContent,on:[...document.querySelectorAll('.arch .on')].map(e=>e.textContent),dis:document.getElementById('sim1').disabled}));
  console.log('sim1 (a mitad):',JSON.stringify(sm));
  ok(sm.dis && sm.on.length>0,'la simulación resalta elementos y bloquea los botones mientras corre');
  await p.waitForTimeout(3600);
  ok(await p.evaluate(()=>!document.getElementById('sim1').disabled && document.getElementById('simcap').textContent.includes('deja evidencia')),'termina con el mensaje final y libera los botones');
  await p.click('#sim2'); await p.waitForTimeout(2300);
  ok(await p.evaluate(()=>!!document.querySelector('.arch .bad')),'la llamada directa se bloquea (elemento en rojo)');
  await p.screenshot({path:'i-sim2.png'});
  await p.waitForTimeout(2600);
  // permisos
  await p.evaluate(()=>document.getElementById('t-permisos').scrollIntoView()); await p.waitForTimeout(400);
  await p.hover('#pm tbody tr:nth-child(4) td:nth-child(3)'); await p.waitForTimeout(300);
  const pm=await p.evaluate(()=>({act:document.getElementById('pm').classList.contains('act'),cap:document.getElementById('pmcap').textContent,hr:document.querySelectorAll('#pm .hr').length,hc:document.querySelectorAll('#pm .hc').length}));
  console.log('permisos:',JSON.stringify(pm));
  ok(pm.act && pm.hr===8 && pm.hc===10 && pm.cap.includes('Implementador'),'resaltado cruzado fila y columna con descripción');
  await (await p.$('#t-permisos')).screenshot({path:'i-pm.png'});
  // consola
  await p.evaluate(()=>document.getElementById('t-observabilidad').scrollIntoView()); await p.waitForTimeout(500);
  await p.click('.seg [data-r="90"]'); await p.waitForTimeout(1200);
  const cn=await p.evaluate(()=>({sub:document.getElementById('dsub').textContent,bars:document.querySelectorAll('#days .d').length,k:document.querySelector('#kpis .cv').textContent}));
  console.log('consola 90:',JSON.stringify(cn));
  ok(cn.bars===90 && cn.sub.includes('86 de 90') && cn.k==='2.980','el rango cambia datos, barras y cifras');
  await p.hover('#days .d:nth-child(40)'); await p.waitForTimeout(250);
  ok(await p.evaluate(()=>!document.getElementById('dtip').hidden),'detalle por día al pasar el cursor');
  await p.mouse.move(5,5);
  await p.click('#runp'); await p.waitForTimeout(1800);
  const rtc=await p.evaluate(()=>({t:document.getElementById('rtc').textContent,pl:document.getElementById('rt').classList.contains('playing')}));
  console.log('reproducir (parcial):',JSON.stringify(rtc));
  ok(rtc.pl && rtc.t.includes('acumulados'),'reproducir entrega acumula el costo');
  await (await p.$('#t-observabilidad .con')).screenshot({path:'i-con.png'});
  await p.waitForTimeout(9000);
  ok(await p.evaluate(()=>document.getElementById('rtc').textContent.includes('412 en total') && !document.getElementById('runp').disabled),'al terminar vuelve al estado de reposo');
  console.log('overflow:',await p.evaluate(()=>document.documentElement.scrollWidth>document.documentElement.clientWidth));
  console.log(errs.join('\n')||'sin errores de consola');
  await b.close();
})();
