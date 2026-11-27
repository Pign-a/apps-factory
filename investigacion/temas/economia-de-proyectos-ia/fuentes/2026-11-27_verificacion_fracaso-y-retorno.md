---
id: F17
tipo: verificacion
tema: economia-de-proyectos-ia
temas_secundarios: [descubrimiento-de-casos-de-uso]
fecha: 2026-11-27
ronda: 5-verificacion
estado: sin-editar
---

# Verificación: fracaso y retorno de la IA

> Verificación del 27-nov-2026 contra fuentes originales o alternativas. Sin editar. "Leído" significa que el agente abrió la página; los fragmentos entre comillas los devolvió la herramienta de lectura y deben cotejarse antes de citarlos a un cliente.

VERIFICACIÓN DE CIFRAS (27-nov-2026)

Resumen de método. Casi todas las páginas primarias de Gartner, S&P, McKinsey y BID dieron 403/503. El PDF de MIT redirige a una página de grupo. Solo pude leer en fuente primaria: BCG 2025 (PDF completo), BCG 2026 (comunicado), Deloitte (página del informe) e IBM (comunicado). WebFetch resume con un modelo pequeño: los fragmentos entre comillas son los que devolvió la herramienta, no copia byte a byte. Conviene cotejarlos antes de ponerlos entre comillas en un documento a cliente. Donde digo "extracto de búsqueda" me refiero a texto devuelto por WebSearch que cita la fuente, sin que yo haya abierto la página.

────────────────────
1. MIT NANDA, "The GenAI Divide: State of AI in Business 2025" (jul-2025)
Informe primario NO leído. nanda.media.mit.edu/ai_report_2025.pdf redirige (302) a media.mit.edu/groups/nanda/overview/. La copia de webberwentzel.com dio 404. La copia de Google Docs no era el informe. Slideshare no cargó. Solo leí un espejo de texto no oficial (pi.inc, de procedencia dudosa, con inconsistencias internas) y medios.

a) "95% de los pilotos sin impacto en P&L". CORREGIDA (reformular).
- Texto del informe vía Campus Technology (26-ago-2025): "95% of organizations are seeing no business return." Fortune (18-ago) lo llama "95% failure rate for enterprise AI solutions".
- El titular es 95% de organizaciones sin retorno, no "95% de pilotos sin impacto en P&L".
- URL: https://campustechnology.com/articles/2025/08/26/mit-report-most-organizations-see-no-business-return-on-gen-ai-investments.aspx
- Crítica: 80,000 Hours (leído, secundaria) reconstruye el embudo: 60% evaluó herramientas a medida, 20% hizo piloto y 5% llegó a producción. Dice que "95% fail is 100% wrong" y que entre los que hicieron piloto, cerca de un cuarto tuvo éxito. https://80000hours.org/podcast/episodes/ai-workplace-mit-study/

b) "5% de herramientas custom llega a producción". CONFIRMADA en fuente secundaria que cita textual.
- "only 5% of custom enterprise AI tools reach production." (Campus Technology, misma URL).
- Otros medios la reescriben como "5% of integrated AI pilots are extracting millions in value" (unite.ai) o "rapid revenue acceleration" (Fortune). Son métricas distintas. Usar la de producción.

c) "Comprar/asociarse ~67% vs ~33% interno". CONFIRMADA en fuente secundaria (Fortune) y en un espejo no oficial. Matices:
- Fortune (21-ago-2025, newsletter Eye on AI): "Purchasing AI tools succeeded 67% of the time, while internal builds panned out only one-third as often." https://fortune.com/2025/08/21/an-mit-report-that-95-of-ai-pilots-fail-spooked-investors-but-the-reason-why-those-pilots-failed-is-what-should-make-the-c-suite-anxious/
- Espejo pi.inc (no oficial, sección 5.1): "reached deployment ~67% of the time, compared to ~33%". Dice que son cifras autorreportadas de entrevistas con 52 organizaciones y "directionally accurate". https://www.pi.inc/docs/356103613275648
- No aparece en Campus Technology ni en unite.ai, que solo dicen "twice as likely".
- Mide llegar a despliegue, no "éxito" en ROI. Es indicativa, no estadística.

d) "Mayor ROI en back-office". CONFIRMADA solo como afirmación cualitativa, sin cifra.
- "found the biggest ROI in back-office automation" (Fortune, 18-ago-2025). https://fortune.com/2025/08/18/mit-report-95-percent-generative-ai-pilots-at-companies-failing-cfo/
- El espejo lo marca como direccional. Campus Technology no da ninguna cifra de back-office.

e) Tamaño de muestra. CORREGIDA.
- Muestra real: 52 entrevistas estructuradas, 153 respuestas de líderes senior (en cuatro conferencias) y revisión de 300+ iniciativas públicas. Fuentes: Campus Technology ("52 structured interviews", "153 survey responses from senior leaders"), unite.ai y 80,000 Hours.
- "150 entrevistas" y "350 empleados" vienen de Fortune y no aparecen en el informe según estos tres textos. Descartarlas.
- Contexto: EE.UU.-céntrico (no verificado), investigación ene-jun 2025. Financiador: no encontré. El equipo desarrolla infraestructura de agentes (Fortune y 80,000 Hours lo señalan como posible conflicto).
- Críticas: muestra chica, autorreporte, ventana de 6 meses, empresas dispuestas a hablar. El informe no estuvo público cuando se viralizó.

────────────────────
2. GARTNER (todos los comunicados oficiales dieron 403)

a) ">40% de proyectos agénticos cancelados a fin de 2027". CONFIRMADA en secundaria.
- "by the end of 2027, over 40% of agentic AI projects will be canceled." Base: encuesta de 3.412 asistentes a un webinar, hecha en enero (SD Times, 30-jun-2025). Comunicado Gartner del 25-jun-2025 (URL listada, no leída).
- URL leída: https://sdtimes.com/agentic-ai/gartner-more-than-40-of-agentic-ai-projects-will-be-canceled-in-next-few-years/
- Es una predicción, no una tasa observada. La base es autoseleccionada (asistentes a webinar), no representativa. Es un "poll", no un estudio de mercado. Gartner es quien la produce y vende asesoría.

b) "30% de proyectos GenAI abandonados tras PoC". CORREGIDA (matiz).
- Dice "at least 30%", es una predicción hacia fin de 2025, no un hecho medido. Comunicado del 29-jul-2024 (Campus Technology, 6-ago-2024).
- Campus Technology: la nota "does not say" la base. Un extracto de búsqueda cita una encuesta de 822 líderes (sep-nov 2023) que trata de valor percibido, no de abandono. No la usar como base del 30%.
- URL: https://campustechnology.com/articles/2024/08/06/gartner-predicts-wave-of-abandoned-ai-projects.aspx
- No verifiqué si la predicción se cumplió.

c) "Solo 22% escaló IA entre unidades, n=1.303 (sep-2026)". CONFIRMADA en secundaria, con corrección de redacción.
- La métrica es "scaled AI across multiple business units or adopted an AI-first approach", no solo escalar entre unidades. n=1.303 en organizaciones con ≥USD 50 M de ingresos fiscales 2025 (TechInformed, 4-sep-2026). Trabajo de campo ene-abr 2026 (CIO Dive, 2-sep-2026, que dice "más de 1.300").
- Comunicado Gartner del 1-sep-2026 (fecha tomada de la URL de HPCwire y del listado de búsqueda; ambos dieron 403 o no se abrieron). País/región no informado.
- URLs leídas: https://techinformed.com/gartner-finds-only-22-have-successfully-scaled-ai/ y https://www.ciodive.com/news/rising-spend-cios-AI-success/829484/
- CIO Dive no muestra "22%" ni "1.303" en el texto.

d) "57% de casos con retorno poco claro, n=160 líderes de finanzas (24-sep-2026)". CONFIRMADA en secundaria.
- "57% of the use cases evaluated had unclear returns"; "In a survey of 160 senior finance-function leaders" (CFO.com, 12-oct-2026). Corrección: es 57% de los casos de uso evaluados, no de los proyectos.
- Fecha 24-sep-2026 solo por la URL del comunicado (no leído). El mismo extracto de búsqueda dice 18% positivo, 19% negativo, 6% break-even y trabajo de campo ene-abr 2026. No lo abrí.
- URL: https://www.cfo.com/news/most-ai-initiatives-produce-unclear-returns-finance-execs-say/832638/
- Otros comunicados Gartner usan otra encuesta (n=204). No mezclar. Región no informada.

────────────────────
3. S&P GLOBAL MARKET INTELLIGENCE. CORREGIDA (la fecha estaba mal).
- La cifra es de marzo 2025, no de octubre 2025. CIO Dive (14-mar-2025): "The share of businesses scrapping most of their AI initiatives increased to 42% this year, up from 17% last year." También: "The average organization scrapped 46% of AI proof-of-concepts before they reached production." Base según el artículo: "more than 1,000 respondents in North America and Europe".
- URL leída: https://www.ciodive.com/news/AI-project-fail-data-SPGlobal/742590/
- n=1.006 y trabajo de campo 21-oct a 25-nov-2024 salen solo de un extracto de búsqueda atribuido a S&P. No verificados.
- La página de S&P del 27-oct-2025 (spglobal.com/.../generative-ai-shows-rapid-growth-but-yields-mixed-results) dio 403. No sé si repite estas cifras. No la cites como origen.
- Crítica: encuesta de profesionales de TI y de líneas de negocio (VotE), autorreportada. "Abandonar" lo define cada respondente. Solo Norteamérica y Europa, sin LatAm. Financia S&P (producto propio).

────────────────────
4. McKINSEY STATE OF AI. NO verificada en fuente primaria (todas las URLs de mckinsey.com dieron 503).
Lo que tengo: extractos de búsqueda que citan textual la página de McKinsey, más un blog de baja calidad (advancedai.com).

2025 (n=1.993, 25-jun a 29-jul-2025, extracto de búsqueda):
- "Thirty-nine percent of respondents attribute any level of EBIT impact to AI" (la mayoría dice <5% del EBIT).
- "Sixty-two percent ... at least experimenting with AI agents."
- "Twenty-three percent ... scaling an agentic system somewhere in their enterprises."
- Matiz: no más de 10% escala agentes en cualquier función individual. No decir "23% escala" sin "en algún lugar de la empresa".

2026 (extractos de búsqueda y advancedai.com):
- n=1.719 en 97 países, 4-may a 8-jun-2026, publicado el 25-ago-2026.
- 37% con algún impacto en EBIT, "about the same share as last year".
- ~6% "alto desempeño" (≥5% del EBIT atribuido a IA y calificado como "significativo").
- Agentes: 27% a 40% en grandes (≥USD 1.000 M) y 22% en menores, estable. Es "scaling agents in one or more functions" entre organizaciones que usan IA. El 22% no lo pude confirmar fuera del extracto de búsqueda.
- No mezclar con la métrica de 2025 (23%): definición distinta.
- Crítica: autorreporte, respondentes de todos los niveles. El 6% es sobre respondientes, no sobre empresas auditadas. Una fuente secundaria da otra base (92 de 1.521 usuarios), sin confirmar.

────────────────────
5. BCG. CONFIRMADA en fuente primaria (ambas).

2025: PDF leído completo (descargado con WebFetch y leído con pdftotext).
- "Only 5% of companies in our 2025 study of more than 1,250 firms worldwide are achieving AI value at scale." "Fully 60% of companies are not achieving material value at all, reporting minimal revenue and cost gains despite substantial investment."
- n=1.250 CxO y ejecutivos senior, 68 países de Asia, Europa y Norteamérica, nueve industrias. Comunicado del 30-sep-2025.
- URL: https://media-publications.bcg.com/The-Widening-AI-Value-Gap-October-2025.pdf. Comunicado: https://www.bcg.com/press/30september2025-ai-leaders-outpace-laggards-revenue-growth-cost-savings
- Crítica del propio informe: autorreporte y "perception bias". "Future-built" y "60%" se definen por un puntaje propio de madurez en 41 capacidades (future-built = puntaje >75), no por valor medido. Muchas métricas son esperadas. No incluye LatAm. Financia BCG, que vende transformación.

2026: comunicado leído.
- "the 7.5% that BCG classifies as future-built"; "the further 41% of companies that are actively scaling AI"; "a survey of 1,330 CxOs and senior leaders." Fecha: 30-sep-2026. URL: https://www.bcg.com/press/30september2026-ai-starting-to-pay-off-companies-generate-value
- Países, fechas y definición no figuran en el comunicado. No verifiqué si 5% a 7,5% es comparable metodológicamente.

────────────────────
6. BID (jul-2026). CONFIRMADA solo como "el BID lo afirma" (secundaria). Base NO VERIFICABLE.
- Fecha del blog: 27-jul-2026 (extracto de búsqueda). ABC Color (31-jul-2026), que cita al BID: "Cerca del 80% de las empresas de América Latina y el Caribe utilizan herramientas de inteligencia artificial"; "apenas el 23% obtiene réditos económicos"; "solamente el 6% identifica un impacto significativo". El artículo no da muestra ni método. URL: https://www.abc.com.py/economia/2026/07/31/la-productividad-regional-cayo-04-anual-la-ia-busca-revertir-la-tendencia/
- Blog del BID "Will AI Boost Productivity—or Widen Inequality?" (iadb.org, 403, no abierto). Un extracto de búsqueda dice que atribuye las cifras al fAIr Tech Radar (nota técnica IDB-TN-3264, IDB Lab, nov-2025), con "structured surveys to 75 companies in nine countries". No pude abrir la nota ni confirmar que 80/23/6 salgan de esa muestra.
- Si es así, n=75 no representativo, probablemente del ecosistema fAIr LAC, y NO sirve para decir "80% de las empresas de LatAm". Financia el BID.
- Una entrada del blog de IDB Lab (16-abr-2026) no contiene estas cifras ni el n.

────────────────────
7. DELOITTE (2025). CONFIRMADA en fuente primaria.
- "most respondents reported achieving satisfactory ROI on a typical AI use case within two to four years." "Only six percent reported payback in under a year." Entre los casos más exitosos, 13%.
- n=1.854 ejecutivos senior; 15-ago a 5-sep-2025; publicado el 22-oct-2025. Informe de Deloitte UK. Países: Bélgica, Dinamarca, Francia, Alemania, Irlanda, Italia, Noruega, Polonia, Arabia Saudita, Suecia, Suiza, Países Bajos, EAU y Reino Unido.
- URL: https://www.deloitte.com/global/en/issues/ai/ai-roi-the-paradox-of-rising-investment-and-elusive-returns
- Corrección: es Europa y Medio Oriente, sin LatAm ni EE.UU. Deloitte dice "directionally applicable globally". Es percepción sobre un "caso de uso típico". Financia Deloitte.

────────────────────
8. IBM CEO Study (may-2025). CONFIRMADA en fuente primaria.
- "only 25% of AI initiatives have delivered expected ROI over the last few years"; "only 16% have scaled enterprise wide." Comunicado del 6-may-2025.
- 2.000 CEOs, 33 países, 24 industrias, feb-abr 2025. Hecho por IBM Institute for Business Value con Oxford Economics. Financia IBM (vendor).
- URL: https://newsroom.ibm.com/2025-05-06-ibm-study-ceos-double-down-on-ai-while-navigating-enterprise-hurdles
- Un extracto de búsqueda dice que el informe completo habla de "tres años". No lo abrí.
- Es percepción de CEOs, no medición.

────────────────────
QUÉ SE PUEDE CITAR A UN CLIENTE

Sí, con atribución y fecha:
- BCG 2025 (5% / 60% / n=1.250) y BCG 2026 (7,5% / 41% / n=1.330). Aclarar que son autoevaluación de madurez y que no incluyen LatAm.
- Deloitte (2-4 años; 6% bajo un año; n=1.854). Aclarar que es Europa y Medio Oriente.
- IBM (25% ROI esperado; 16% escaló; n=2.000). Aclarar que es percepción de CEOs.
- S&P (42% vs 17%; 46% de PoC). Con la fecha corregida (marzo 2025, trabajo de campo 2024) y la región (Norteamérica y Europa).
- Gartner 22% y 57%, con la redacción corregida: la métrica de 22% incluye "o AI-first", y el 57% es de casos de uso evaluados. Decir "según Gartner, reportado por X". El comunicado no lo leí.
- Gartner ">40% agénticos cancelados" como predicción, con la base de webinar.
- MIT: "según MIT NANDA, 95% de las organizaciones no ve retorno" y "5% de herramientas a medida llega a producción". Siempre con la advertencia metodológica (52 entrevistas, 153 encuestas).

No, o solo reformuladas:
- MIT "95% de pilotos sin P&L" como literal.
- MIT "150 entrevistas / 350 empleados": es error de Fortune.
- MIT 67% vs 33%: solo como indicativo (autorreporte, ~52 organizaciones, autores con intereses en agentes). No he visto el informe original.
- Gartner 30% como si fuera tasa observada.
- BID 80% / 23% / 6% como "empresas de LatAm", hasta abrir la nota técnica (posible n=75).
- McKinsey 2025 y 2026 como cifras exactas, hasta leer la página primaria. Los extractos son consistentes entre sí, pero no la abrí.
- Cualquier cita textual entre comillas sin recotejar contra la fuente.

Pendiente si se quiere cerrar el círculo: abrir el PDF de MIT desde un navegador, el comunicado de Gartner del 1-sep-2026 y del 24-sep-2026, la nota técnica IDB-TN-3264 y las páginas de McKinsey. Todo eso requiere acceso que este entorno no tuvo.
