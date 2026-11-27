import io, sys
D = '/tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/'
s = open(D + 'fabrica-de-apps-v2.html', encoding='utf-8').read()
rd = lambda n: open(D + n, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    if s.count(old) != count:
        print('NO COINCIDE (%d veces): %s' % (s.count(old), old[:90].replace('\n', ' ')))
        sys.exit(1)
    s = s.replace(old, new)

PLAY = '<svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 1l9 5-9 5z"/></svg>'

# --- cabecera: clase js lo antes posible
rep('<meta name="claude:viewport-fit-sides" content="cover">',
    '<meta name="claude:viewport-fit-sides" content="cover">\n<script>document.documentElement.classList.add("js")</script>')

# --- navegación
rep('''  <nav class="nav" aria-label="Vista">
    <span class="brand">FÁBRICA</span>
    <div class="sw" role="group" aria-label="Elegir vista">
      <button type="button" id="b-n" aria-pressed="true">Negocio</button>
      <button type="button" id="b-t" aria-pressed="false">Técnica</button>
    </div>
  </nav>''', '''  <nav class="nav" aria-label="Navegación">
    <span class="brand">FÁBRICA</span>
    <div class="jumpw">
      <button type="button" class="jb" id="jump" aria-expanded="false" aria-controls="jmenu"><span id="jlabel">Inicio</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
      <div class="jm" id="jmenu" hidden></div>
    </div>
    <div class="sw" role="group" aria-label="Elegir vista">
      <button type="button" id="b-n" aria-pressed="true">Negocio</button>
      <button type="button" id="b-t" aria-pressed="false">Técnica</button>
    </div>
    <span class="prog" aria-hidden="true"><b></b></span>
  </nav>''')

rep('<section class="hero" id="contexto">', '<section class="hero" id="contexto" data-name="Inicio">')

# --- cifras que cuentan
rep('<div><b>3</b><span>Rondas de validación</span>', '<div><b><span class="cv" data-to="3">3</span></b><span>Rondas de validación</span>')
rep('<div><b>11</b><span>Informes de agentes</span>', '<div><b><span class="cv" data-to="11">11</span></b><span>Informes de agentes</span>')
rep('<div><b>USD 412</b><span>Costo por entrega</span></div>', '<div><b><span class="cv" data-to="412" data-pre="USD ">USD 412</span></b><span>Costo por entrega</span></div>')
rep('<div><b>14 <small>%</small></b><span>Intervención humana</span></div>', '<div><b><span class="cv" data-to="14">14</span> <small>%</small></b><span>Intervención humana</span></div>')
rep('<div><b>3,2 <small>h</small></b><span>Espera humana media</span></div>', '<div><b><span class="cv" data-to="3.2" data-dec="1">3,2</span> <small>h</small></b><span>Espera humana media</span></div>')

# --- barra de costo vinculada
rep('<div class="sb" id="sb" role="img" aria-label="Composición del costo de una entrega de ejemplo: la construcción y verificación concentra el 71 %"></div>',
    '<div class="sbw" id="sbw"><div class="sb" id="sb" role="group" aria-label="Composición del costo de una entrega de ejemplo. Pasá el cursor por un tramo para ver el detalle."></div><div class="tip" id="sbtip" hidden></div></div>')

# --- proceso interactivo
rep('<p class="lead">Tocá una etapa para ver quién actúa, qué hace, con qué sale y cuál es la puerta.</p>',
    '<p class="lead">Tocá una etapa para ver quién actúa, qué hace, con qué sale y cuál es la puerta.</p>\n        <div class="ctlrow"><button class="ctl" id="play" type="button">' + PLAY + ' Recorrer el proceso</button><span class="ctlcap">Cada etapa se ilumina en orden. También podés usar las flechas del teclado.</span></div>')

# --- arquitectura
rep('<p class="lead">Ningún agente llega a un modelo o a una herramienta sin pasar por una puerta. La evidencia se registra en cada paso.</p>',
    '<p class="lead">Ningún agente llega a un modelo o a una herramienta sin pasar por una puerta. La evidencia se registra en cada paso.</p>\n        <div class="ctlrow"><button class="ctl" id="sim1" type="button">' + PLAY + ' Simular una llamada</button><button class="ctl alt" id="sim2" type="button">' + PLAY + ' Simular una llamada directa</button><span class="ctlcap" id="simcap" aria-live="polite">Mirá cómo viaja una llamada por las capas y qué queda registrado.</span></div>')
rep('<div class="lc"><b>Flujo determinista</b><b>Router por reglas</b><b>Topes de costo, rondas y tiempo</b></div>',
    '<div class="lc"><b data-n="flow">Flujo determinista</b><b data-n="router">Router por reglas</b><b data-n="topes">Topes de costo, rondas y tiempo</b></div>')
rep('<b>Especificación</b><b>Pruebas</b><b>Implementador</b><b>IaC</b>', '<b>Especificación</b><b>Pruebas</b><b data-n="impl">Implementador</b><b>IaC</b>')
rep('<b>Puerta de modelos</b><b>Puerta de herramientas</b><b>Salida a internet denegada</b>',
    '<b data-n="gm">Puerta de modelos</b><b data-n="gt">Puerta de herramientas</b><b data-n="egress">Salida a internet denegada</b>')
rep('<b>Modelos de varias familias</b><b>Herramientas y MCP</b>', '<b data-n="mod">Modelos de varias familias</b><b>Herramientas y MCP</b>')
rep('<aside class="ev"><span class="ln">Evidencia</span><b>Bitácora inmutable</b>', '<aside class="ev"><span class="ln">Evidencia</span><b data-n="ledger">Bitácora inmutable</b>')

# --- permisos
rep('<div class="tw"><table class="t pm" id="pm"></table></div>',
    '<div class="tw"><table class="t pm" id="pm"></table></div>\n        <p class="cap" id="pmcap">Pasá el cursor por una celda o una fila para ver el detalle.</p>')

# --- consola
rep('<div class="con-top"><div><h3>Actividad de la fábrica</h3><p>23 oct – hoy · concepto</p></div><div class="seg"><span>7 días</span><span class="on">30 días</span><span>90 días</span><span>Todo</span></div></div>',
    '<div class="con-top"><div><h3>Actividad de la fábrica</h3><p id="csub">23 oct – hoy · concepto</p></div><div class="seg" role="group" aria-label="Rango de fechas"><button type="button" data-r="7" aria-pressed="false">7 días</button><button type="button" data-r="30" aria-pressed="true">30 días</button><button type="button" data-r="90" aria-pressed="false">90 días</button><button type="button" data-r="all" aria-pressed="false">Todo</button></div></div>')
rep('<p class="sl">Traza de una entrega<em>USD 412 en total · ejemplo</em></p>',
    '<p class="sl">Traza de una entrega<em id="rtc">USD 412 en total · ejemplo</em><button type="button" class="cb" id="runp">' + PLAY + 'Reproducir</button></p>')
rep('<p class="sl">Tokens por día<em>29 de 30 días con agentes</em></p>', '<p class="sl">Tokens por día<em id="dsub">29 de 30 días con agentes</em></p>')
rep('<div class="dxl"><span>23 oct</span><span>7 nov</span><span>hoy</span></div>', '<div class="dxl" id="dxl"></div>')

# --- CSS
rep('.seg span{white-space:nowrap;padding:6px 14px;border-radius:9px;font-size:.8rem;color:var(--c-mut);font-weight:500}\n', '')
rep('.seg span.on{background:rgba(255,255,255,.12);color:#fff}\n', '')
marker = '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}'
rep(marker, rd('add.css') + '\n' + marker)

# --- JS
a = s.index('function setView(v,scroll){'); b = s.index("bn.addEventListener('click',()=>setView('n',true));")
s = s[:a] + rd('js_setview.js') + s[b:]
a = s.index('/* ---------- Costo (negocio) ---------- */'); b = s.index('/* ---------- Etapas (técnica) ---------- */')
s = s[:a] + rd('js_cost.js') + s[b:]
a = s.index("const rail=$('rail'), detail=$('detail');"); e = s.index('show(4);') + len('show(4);')
s = s[:a] + rd('js_stage.js') + s[e:]
a = s.index('/* ---------- Consola (técnica) ---------- */')
s = s[:a] + rd('js_tail.js')

open(D + 'fabrica-de-apps-v3.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
