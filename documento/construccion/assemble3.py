import sys
D = '/tmp/claude-0/-home-user/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/'
s = open(D + 'fabrica-de-apps-v4.html', encoding='utf-8').read()
rd = lambda n: open(D + n, encoding='utf-8').read()

def rep(old, new, count=1):
    global s
    if s.count(old) != count:
        print('NO COINCIDE (%d veces): %s' % (s.count(old), old[:100].replace('\n', ' '))); sys.exit(1)
    s = s.replace(old, new)

# ---------- HTML
rep('<script>document.documentElement.classList.add("js")</script>',
    '<script>document.documentElement.classList.add("js")</script>\n<script src="https://unpkg.com/lenis@1.3.23/dist/lenis.min.js"></script>')
rep('<div class="jm" id="jmenu" hidden></div>', '<div class="jm" id="jmenu" hidden data-lenis-prevent></div>')
rep('<div class="wrap">\n  <main class="trace" id="tr2">', '<div class="wrap" id="after" hidden>\n  <main class="trace" id="tr2">')
rep('class="half n" data-go="n" data-cur="1"', 'class="half n" data-go="n" data-cur="0"')
rep('      </button>\n    </div>\n  </section>',
    '      </button>\n    </div>\n    <p class="gatehint" id="gatehint">Elegí una mitad para seguir leyendo</p>\n  </section>')

# ---------- CSS
rep('.sp{position:relative;display:flex;min-height:min(80vh,720px);margin-top:10px}',
    '.sp{position:relative;display:flex;min-height:clamp(520px,calc(100svh - 200px),860px);margin-top:10px}')
marker = '@media (prefers-reduced-motion:reduce){html{scroll-behavior:auto}'
rep(marker, '''/* Scroll suave (Lenis) */
html.lenis,html.lenis body{height:auto}
html.lenis{scroll-behavior:auto}
.lenis.lenis-stopped{overflow:clip}
.lenis [data-lenis-prevent]{overscroll-behavior:contain}
.lenis.lenis-smooth iframe{pointer-events:none}
/* Puerta de decisión */
.gatehint{margin:38px 0 0;text-align:center;font-family:"Geist Mono",ui-monospace,monospace;font-size:.72rem;letter-spacing:.14em;text-transform:uppercase;color:var(--mut)}
.gatehint::before{content:"↑";display:block;margin:0 auto 8px;font-size:1.1rem;color:var(--blue);animation:bob 1.6s ease-in-out infinite}
@keyframes bob{0%,100%{transform:translateY(0)}50%{transform:translateY(-6px)}}
.sp.nudge .mid span{animation:pulse .6s ease-out 1}
@keyframes pulse{0%{box-shadow:0 0 0 8px rgba(255,255,255,.4),0 10px 30px rgba(11,29,51,.2)}50%{box-shadow:0 0 0 20px rgba(54,94,255,.35),0 10px 30px rgba(11,29,51,.2)}100%{box-shadow:0 0 0 8px rgba(255,255,255,.4),0 10px 30px rgba(11,29,51,.2)}}
.jm a.lock{opacity:.65}
.jm a.lock .mk{border-style:dashed}

''' + marker)

# ---------- JS
a = s.index('/* ---------- Elegir camino (pantalla dividida) ---------- */')
b = s.index("document.querySelectorAll('[data-go]')")
s = s[:a] + rd('js_gate.js') + s[b:]
rep("bn.addEventListener('click',()=>setView('n',true));", "bn.addEventListener('click',()=>choose('n'));")
rep("bt.addEventListener('click',()=>setView('t',true));", "bt.addEventListener('click',()=>choose('t'));")
rep("const s=$(t?'t-inicio':'n-inicio'); if(s) s.scrollIntoView({behavior:'smooth',block:'start'});", "goTo($(t?'t-inicio':'n-inicio'));")
rep("ss[i].scrollIntoView({behavior:REDUCED?'auto':'smooth',block:'start'});", "goTo(ss[i]);")
rep("$('brand').addEventListener('click',()=>scrollTo({top:0,behavior:REDUCED?'auto':'smooth'}));",
    "$('brand').addEventListener('click',()=>{ if(lenis) lenis.scrollTo(0,{duration:1.4}); else scrollTo({top:0,behavior:REDUCED?'auto':'smooth'}); });")
rep("h.dataset.cur=(h.dataset.go===(vt.hidden?'n':'t'))?'1':'0'", "h.dataset.cur=(chosen&&h.dataset.go===(vt.hidden?'n':'t'))?'1':'0'")
rep("""'<h4>'+(vt.hidden?'Vista de negocio':'Vista técnica')+'</h4>'+vw.map(item).join('')+""",
    """(after.hidden?'<h4>Después de elegir</h4><a href="#lectura" class="lock"><i class="mk"><svg viewBox="0 0 12 12" aria-hidden="true"><path d="M2.5 6.5l2.2 2.2 4.8-5"/></svg></i><b>Negocio o técnica</b><small>Elegí tu camino para ver el resto</small></a>':'<h4>'+(vt.hidden?'Vista de negocio':'Vista técnica')+'</h4>'+vw.map(item).join(''))+""")
rep("""function fromHash(){
  const h=location.hash.slice(1);
  if(h==='tecnica'||h.startsWith('t-')) setView('t',false);
  else if(h==='negocio'||h.startsWith('n-')) setView('n',false);
}""", """function fromHash(){
  const h=location.hash.slice(1);
  const v=(h==='tecnica'||h.startsWith('t-'))?'t':(h==='negocio'||h.startsWith('n-'))?'n':null;
  if(!v) return;
  if($('after').hidden) openAfter();
  setView(v,false);
  if(h!=='tecnica'&&h!=='negocio') setTimeout(()=>{const el=document.getElementById(h); if(el) el.scrollIntoView()},60);
}""")
# la decisión se acomoda al llegar
rep("  if(!jm.hidden) jm.querySelectorAll('a').forEach(a=>{\n    const id=a.dataset.t;", "  gateSnap();\n  if(!jm.hidden) jm.querySelectorAll('a').forEach(a=>{\n    const id=a.dataset.t;")

open(D + 'fabrica-de-apps-v5.html', 'w', encoding='utf-8').write(s)
print('ok', len(s))
