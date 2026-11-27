import re, sys
D = '/tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/'
s = open(D + 'fabrica-de-apps-v3.html', encoding='utf-8').read()
rd = lambda n: open(D + n, encoding='utf-8').read()
NAME = 'TRACEWRIGHT'

def rep(old, new, count=1):
    global s
    if s.count(old) != count:
        print('NO COINCIDE (%d veces): %s' % (s.count(old), old[:100].replace('\n', ' ')))
        sys.exit(1)
    s = s.replace(old, new)

def cut(start_marker, end_marker, new):
    """Reemplaza desde start_marker hasta end_marker (excluido)."""
    global s
    a = s.find(start_marker)
    b = s.find(end_marker, a + 1)
    if a < 0 or b < 0:
        print('MARCADOR NO ENCONTRADO:', start_marker[:70], '|', end_marker[:70]); sys.exit(1)
    s = s[:a] + new + s[b:]

# ---------- título
rep('<title>Fábrica de apps</title>', '<title>Tracewright</title>')

# ---------- CSS: navegación nueva, traza nueva, pantalla dividida
cut('/* ---------- Navegación (único uso de vidrio) ---------- */', '/* ---------- Jerarquía de texto ---------- */', rd('css_nav.css'))
cut('/* Navegación: progreso y salto */', '/* La traza viva */', '')
extra = rd('css_extra.css')
extra = extra.replace('.h-list li', '.h-list>span')
extra = extra.replace('.h-list{list-style:none;margin:30px 0 0;padding:0;max-width:38ch}', '.h-list{display:block;margin:30px 0 0;padding:0;max-width:38ch}')
extra = extra.replace('.vn span{display:block;margin-top:14px;', '.vn .vl{display:block;margin-top:14px;')
extra += '\n.h-tag,.h-title,.h-desc{display:block}\n'
cut('/* La traza viva */', '/* Entrada de vista y pulso en líneas de tiempo */', extra + '\n')
rep('''@media (max-width:560px){
  .brand{display:none}
  .nav{padding-left:10px}
  .jumpw{justify-content:flex-start;padding-left:0}
}
''', '')
# quita las reglas del selector de vista anterior
s = '\n'.join(l for l in s.split('\n') if not re.match(r'^\s*\.(lens|lt)\b', l))
# punto de la traza: ahora se llena según --f
rep('''.lab::before{content:"";position:absolute;left:calc(-1*var(--tp) + var(--lx) - 10px);top:50%;transform:translateY(-50%);
  width:20px;height:20px;border-radius:50%;background:var(--paper);border:3px solid var(--blue);box-shadow:0 0 0 4px var(--paper)}''',
'''.lab::before{content:"";position:absolute;z-index:2;left:calc(-1*var(--tp) + var(--lx) - 11px);top:50%;transform:translateY(-50%);
  width:22px;height:22px;border-radius:50%;
  border:3px solid color-mix(in srgb,var(--blue) calc(var(--f,1) * 100%),var(--hair));
  background:radial-gradient(circle closest-side,var(--blue) calc(var(--f,1) * 100%),var(--paper) calc(var(--f,1) * 100% + .5px));
  box-shadow:0 0 0 4px var(--paper)}''')

# ---------- HTML: barra y estructura (contexto / pantalla dividida / vistas)
nav_new = '''<nav class="nav" id="nav" aria-label="Navegación">
  <button type="button" class="brand" id="brand" aria-label="%s, volver al inicio">
    <svg class="mark" viewBox="0 0 34 34" aria-hidden="true"><defs><linearGradient id="mg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#33C2FF"/><stop offset="1" stop-color="#365EFF"/></linearGradient></defs><circle class="trk" cx="17" cy="17" r="15"/><circle class="arc" cx="17" cy="17" r="15"/><path class="gl" d="M10.5 22.5 L16 16.5 L23.5 12"/><circle class="gd" cx="10.5" cy="22.5" r="2"/><circle class="gd" cx="23.5" cy="12" r="2"/></svg>
    <span class="bn">%s</span>
  </button>
  <div class="stepper">
    <button type="button" class="sbtn" id="prev" aria-label="Sección anterior"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M8 2L4 6l4 4"/></svg></button>
    <button type="button" class="jb" id="jump" aria-expanded="false" aria-controls="jmenu"><span class="sn" id="jlabel">Inicio</span><span class="sc" id="jcount">1/12</span><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4l4 4 4-4"/></svg></button>
    <button type="button" class="sbtn" id="next" aria-label="Sección siguiente"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M4 2l4 4-4 4"/></svg></button>
  </div>
  <div class="vs" role="group" aria-label="Elegir vista"><span class="th" aria-hidden="true"></span>
    <button type="button" id="b-n" aria-pressed="true">Negocio <kbd>N</kbd></button>
    <button type="button" id="b-t" aria-pressed="false">Técnica <kbd>T</kbd></button>
  </div>
  <div class="jm" id="jmenu" hidden></div>
</nav>

<div class="wrap">
  <main class="trace" id="tr1">''' % (NAME.title(), NAME)
a = s.index('<div class="wrap">\n  <nav class="nav"')
b = s.index('<main class="trace">') + len('<main class="trace">')
s = s[:a] + nav_new + s[b:]

# ---------- HTML: portada (título, subtítulo, mensaje)
rep('''      <p class="lab">Contexto · Propuesta de Ignacio Miste · Noviembre 2026</p>
      <h1 class="d">Apps que se pueden auditar de punta a punta.</h1>
      <p class="lede">Agentes que construyen. Personas donde importa. Evidencia en cada puerta.</p>
      <div class="links"><a href="#lectura" data-go="n">Leer en clave de negocio</a><a href="#lectura" data-go="t">Leer en clave técnica</a></div>''',
'''      <p class="lab">%s · Propuesta de Ignacio Miste · Noviembre 2026</p>
      <h1 class="d"><span>Agentes que construyen.</span><span class="g2">Personas que responden.</span></h1>
      <p class="lede">Una fábrica de apps para nuestros clientes donde cada decisión, cada costo y cada cambio queda registrado y se puede auditar.</p>
      <div class="links"><a href="#idea">Ver la idea</a><a href="#lectura">Elegir cómo leerlo</a></div>''' % NAME.title())
rep('<section class="hero" id="contexto" data-name="Inicio">', '<section class="hero" id="contexto" data-name="Inicio" data-g="c">')
rep('<section class="sec" id="idea">', '<section class="sec" id="idea" data-g="c">')
rep('<section class="sec" id="partida">', '<section class="sec" id="partida" data-g="c">')

# ---------- HTML: pantalla dividida
split = '''</main>
  </div>

  <!-- ================= ELEGIR CAMINO (pantalla dividida) ================= -->
  <section class="split" id="lectura" data-g="c" data-name="Elegí tu camino" aria-label="Elegí tu camino">
    <div class="sp-in">
      <p class="lab">Cómo leerlo</p>
      <h2 class="t">Elegí tu camino.</h2>
      <p class="lead">Mismo proyecto, dos lecturas. Podés cambiar en cualquier momento desde la barra.</p>
    </div>
    <div class="sp" id="sp">
      <button type="button" class="half n" data-go="n" data-cur="1">
        <span class="h-in">
          <span class="h-tag">Dirección y comercial</span>
          <span class="h-title">Vista de negocio</span>
          <span class="h-desc">Qué se promete, cuánto cuesta y qué hay que decidir.</span>
          <span class="h-list"><span>Qué se promete y qué no</span><span>Cinco pasos, de la idea a la operación</span><span>Cuánto cuesta una entrega</span><span>Riesgos y decisiones</span></span>
          <span class="h-cta"><i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>Leer en clave de negocio</span>
          <span class="h-vis vn" aria-hidden="true"><span class="vb"><i style="flex:12"></i><i style="flex:28"></i><i style="flex:293"></i><i style="flex:34"></i><i style="flex:45"></i></span><span class="vd"><i class="p"></i><i class="p"></i><i class="a"></i><i class="m"></i><i class="m"></i></span><span class="vl">USD 412 por entrega</span></span>
        </span>
      </button>
      <span class="mid" aria-hidden="true"><span>o</span></span>
      <button type="button" class="half t" data-go="t" data-cur="0">
        <span class="h-in">
          <span class="h-tag">Infraestructura, IA y seguridad</span>
          <span class="h-title">Vista técnica</span>
          <span class="h-desc">Cómo está armado, qué puede tocar cada agente y cómo se audita.</span>
          <span class="h-list"><span>Arquitectura y puertas</span><span>Permisos por agente</span><span>Despliegue en tenants e IaC</span><span>Modelos y observabilidad</span></span>
          <span class="h-cta"><i><svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 8h10M9 4l4 4-4 4"/></svg></i>Leer en clave técnica</span>
          <span class="h-vis vt" aria-hidden="true"><b></b><b></b><b></b><b class="g"></b><b class="l"></b><i class="pkt"></i></span>
        </span>
      </button>
    </div>
  </section>

  <div class="wrap">
  <main class="trace" id="tr2">

    '''
a = s.index('<section class="sec" id="lectura">')
b = s.index('<!-- ================= VISTA DE NEGOCIO ================= -->')
s = s[:a] + split + s[b:]

# ---------- HTML: los FDE son de nuestro equipo
rep('<div class="it k-p"><i></i><span class="n">02</span><h3>FDE</h3><p>Entiende el negocio y define qué construir.</p></div>',
    '<div class="it k-p"><i></i><span class="n">02</span><h3>FDE</h3><p>De nuestro equipo. Entiende el negocio del cliente y define qué construir.</p></div>')
rep('<div><dt>Quién las pide</dt><dd>Un FDE que entiende el negocio del cliente y mapea su proceso.</dd></div>',
    '<div><dt>Quién las pide</dt><dd>Un FDE de nuestro equipo, que trabaja con los referentes del cliente y mapea su proceso.</dd></div>')
rep('<tr><td data-l="Rol">FDE</td>', '<tr><td data-l="Rol">FDE de nuestro equipo</td>')
rep('<tr><td data-l="Rol">Referente del cliente</td>', '<tr><td data-l="Rol">Referente del cliente (externo)</td>')
rep('<p class="lead">El resto del trabajo lo hacen agentes, con límites definidos.</p>',
    '<p class="lead">Cinco son de nuestro equipo y uno es del cliente. El resto del trabajo lo hacen agentes, con límites definidos.</p>')
rep("q:'FDE con los referentes del cliente'", "q:'FDE de nuestro equipo, con los referentes del cliente'")

# ---------- JS
rep("document.querySelectorAll('[data-go]').forEach(el=>el.addEventListener('click',e=>{e.preventDefault();setView(el.dataset.go,true)}));\n", '')
a = s.index('function setView(v,scroll){'); b = s.index("bn.addEventListener('click',()=>setView('n',true));")
s = s[:a] + rd('js_setview2.js') + s[b:]
a = s.index('/* ---------- Navegación: salto, sección actual, progreso y traza ---------- */')
s = s[:a] + rd('js_nav2.js')

open(D + 'fabrica-de-apps-v4.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
