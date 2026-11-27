---
id: F14
tipo: investigacion
tema: descubrimiento-de-casos-de-uso
temas_secundarios: []
fecha: 2026-11-27
ronda: 4-mercado
estado: sin-editar
---

# Descubrimiento y priorización de casos de uso

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

INFORME: DESCUBRIMIENTO Y PRIORIZACIÓN DE CASOS DE USO DE IA (27-nov-2026)

Nota de método: gran parte de los PDF primarios (MIT, Gartner, McKinsey 2026, BCG, Stanford, OpenAI-Argentina) no se pudo abrir (403 o binario). Salvo donde diga "leído", las cifras vienen de resúmenes de búsqueda, no del documento original. Abreviaturas de calidad: RS = reciente-sólida, RD = reciente-débil, V = vieja.

**1. Metodologías y frameworks**
- Hallazgo (leído): el Cloud Adoption Framework de Microsoft sigue estos pasos. Parte de problemas de negocio, los traduce a casos de uso y los clasifica en "trabajo individual" o "automatización de procesos". Luego elige tipo de IA, inventaría datos, evalúa madurez (niveles 1-4) y rankea por valor estratégico y factibilidad. Después hace un PoC y agrega 20-30% de contingencia al plan. Los Copilots rinden en días o semanas; lo custom, en semanas o meses.
- AWS propone un "workload assessment" (casos, readiness, metas) y un marco valor/riesgo/esfuerzo.
- Los "envisioning workshops" solo aparecen como ofertas de partners (MAQ, Fusion5). No hallé duración ni entregables oficiales de Microsoft.
- McKinsey, BCG, Bain, Deloitte, Accenture y Google: SIN EVIDENCIA de pasos, duración o entregables de discovery. Tampoco hay un % de casos priorizados que llegue a producción. Los proxies son S&P (46% de los PoC se descartan) y MIT (5%), ver punto 6.
- Fuentes:
- CAF: https://learn.microsoft.com/en-us/azure/cloud-adoption-framework/ai/plan (2025-07, actualizada 2026-10; documentación de vendor; Global).
- AWS: https://docs.aws.amazon.com/prescriptive-guidance/latest/gen-ai-workload-assessment/introduction.html (nov 2024; vendor; Global).
- Calidad: V/RD. Son marcos prescriptivos, sin evidencia de efectividad.
- Implicancia: usar valor × factibilidad × datos, pero agregar línea base y dueño nombrado. Para el canal Microsoft, empezar por casos de nivel 1-2 (Copilot, Copilot Studio).

**2. Modelo FDE y bootcamps**
- Palantir: los bootcamps duran de 1 a 5 días. Un caso de una cadena de tiendas pasó de prototipo a piloto pago en 25 días. No hallé conversión bootcamp→producción: SIN EVIDENCIA.
- Fuentes: https://www.constellationr.com/insights/news/palantirs-commercial-business-scales-help-ai-boot-camps (analista, ~2023-24; EE.UU.), más el folleto de Palantir en Hannover Messe 2024 (vendor).
- Calidad: V/marketing.
- OpenAI (leído, 2026-10-22, vendor, Global): sus primeros casos llegan a producción en unos 3-6 meses. Ejemplos: ~15 FDE trabajaron en más de 10 casos de un cliente de semiconductores, con ~48% de tiempo ahorrado en una tarea; el piloto de Thrive procesó 7.000 declaraciones con +50% de throughput. Todo es autorreportado.
- Fuente: https://openai.com/index/forward-deployed-engineering-means/
- Calidad: RD.
- Anthropic (charla 2026, vendor): los FDE ensamblan sobre primitivas compartidas, no construyen desde cero. Trabajan en pares. Sin plataforma, el modelo termina en "maintenance catastrophe".
- Fuente: https://www.zenml.io/llmops-database/forward-deployed-engineering-for-agentic-ai-platforms
- Calidad: RD.
- Salesforce (2026-04-15, vendor): su red de partners FDE ata incentivos a agentes en producción. Dice haber impulsado "un tercio" de las implementaciones exitosas, sin datos. Duración y perfiles: no especificados.
- Fuente: https://www.salesforce.com/news/stories/salesforce-launches-forward-deployed-engineer-partner-network-announcement/
- ServiceNow y Distyl: SIN EVIDENCIA verificable (solo avisos laborales).
- Críticas: Gartner (2026, resúmenes paywalled) habla de "FDE-washing" y de que el modelo limita márgenes. N47 (2025-09, opinión) advierte sobre "consultoría disfrazada de software": https://www.n47.com/insights/the-forward-deployed-engineer-dilemma
- Implicancia: el FDE debe tener un entregable fijo y activos reutilizables (plantillas, evals, conectores). Si no, queda como consultoría por horas. Un incentivo atado a producción, no a entrega, es copiable.

**3. Cuando el cliente "no sabe qué quiere"**
- Evidencia de efectividad de entrevistas, shadowing y office hours: SIN EVIDENCIA.
- Hackathons: no hay estudios rigurosos. Un caso corporativo reporta 15 equipos y 22 problemas en 24 horas, y admite que no todo está listo para producción (autorreporte en LinkedIn).
- Process/task mining: el estudio Forrester TEI comisionado por Celonis (2025-07-30) reporta ROI de 383% y payback de 6 meses. Se basa en 4 entrevistados y una compañía compuesta, así que es marketing. En la misma encuesta de Celonis, solo 24% usa IA para detectar oportunidades.
- Fuente: https://www.celonis.com/news/press/celonis-customers-saw-payback-in-6-months-and-383-roi
- La guía de Microsoft recomienda acceso amplio a la herramienta más aportes de cada departamento. Es prescripción, no evidencia.
- Calidad: RD.
- Implicancia: construir nuestro propio método y medirlo. Registrar por cada técnica cuántos casos útiles genera.

**4. Cuantificar valor y costo antes de construir**
- Gartner (2026, n=160 líderes de finanzas, EE.UU.): 57% de los casos evaluados tenían retorno poco claro. Extracción de datos y cuentas a pagar/cobrar tardan unos 9-10 meses en dar valor. En una encuesta distinta (n=1.303, ene-abr 2026), los casos más buscados no son los de mejor retorno.
- Fuente: https://www.gartner.com/en/newsroom/press-releases/2026-09-24-gartner-says-cfos-must-take-a-more-disciplined-approach (consultora; RS).
- Forrester TEI Teams+Copilot (jul 2025, comisionado por Microsoft): escenarios bajo/medio/alto con ROI proyectado de 122%-408%. Es un formato útil, pero con sesgo de vendor. https://tei.forrester.com/go/microsoft/teamsandcopilot
- Ejemplo de línea base (independiente, EE.UU.): Brynjolfsson, Li y Raymond, QJE 2025, ~5.200 agentes de soporte, +15% de tickets resueltos por hora, concentrado en novatos. Es un solo firm. https://www.nber.org/papers/w31161 (RS)
- Contraejemplo: Klarna celebró en 2024 que la IA hacía dos tercios de los chats y en 2025 su CEO reconoció "lower quality" por priorizar costo (prensa, https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/).
- Plantilla estándar de business case: SIN EVIDENCIA.
- Implicancia: medir línea base de volumen, tiempo, error y calidad, no solo costo. Presentar rangos con sensibilidad, en USD y pesos (esto último es razonamiento propio por inflación).

**5. Tracción por sector (Argentina)**
- Banca/fintech: Galicia y Naranja X usan GitHub Copilot. Naranja X: ~560 devs, 2-3 horas ahorradas por día. Galicia: tests en menos de la mitad del tiempo y ~80% de devs se sienten más productivos. Todo es autorreportado.
- Fuente: https://www.forbesargentina.com/innovacion/genai-pliegues-tiempo-como-sector-financiero-muestra-primeros-casos-uso-metas-imposibles-n77625 (2025-09-01, prensa; Argentina; RD).
- Atención al cliente: "hasta 60% de consultas resueltas" (https://mercado.com.ar/ruta-digital/la-ia-conversacional-resuelve-hasta-60-de-consultas-y-redefine-la-atencion-bancaria) y recordatorios de turnos que bajan el ausentismo 29-34% (https://dolarhoy.com/economia/cuatro-industrias-argentinas-apuestan-por-la-ia-agentica-para-reducir-costos-20268208490). Ambos provienen de vendors (Infobip, Aivo). Es marketing.
- Energía: YPF dice que su centro de control en tiempo real (RTIC) logró un récord de perforación de 1.747 m en 24 horas y busca reducir tiempos un 15-30%. Son datos de la empresa. https://www.canal26.com/economia/la-inteligencia-artificial-se-suma-a-ypf-para-controlar-a-distancia-las-operaciones-de-vaca-muerta--406699
- Seguros, agro, minería, salud (más allá de turnos), logística, manufactura y sector público: SIN EVIDENCIA medible.
- Patrón común: documentos, atención, back-office y herramientas de desarrollo. MIT también ubica el mayor ROI en back-office (ver punto 6).
- Implicancia: arrancar por esos procesos. El contexto local importa: solo 41,6% de las pymes usa alguna herramienta y 57% no mide el impacto. Encuesta CEPE-Di Tella/Fundar de ago-sep 2025, n=402, independiente: https://mercado.com.ar/ruta-digital/ia-en-pymes-argentinas-416-ya-la-usa-pero-57-no-mide-impacto

**6. Por qué fallan los pilotos**
- MIT NANDA (jul 2025, Global/EE.UU.): "5% de pilotos integrados extraen millones". Solo 5% de las herramientas custom llega a producción. Comprar o asociarse tiene éxito ~67%, contra ~33% de lo hecho adentro. El mayor ROI está en back-office.
- CRÍTICAS: muestra pequeña (52-150 entrevistas, 153 encuestados, 300 casos públicos), definiciones de éxito dispares, estudio preliminar y vínculos comerciales de los autores. "95% fracaso" es un titular de prensa: el informe habla de "sin impacto en el P&L".
- Fuentes: https://www.theregister.com/software/2025/08/18/generative-ai-does-nothing-for-95-percent-of-companies/1118115 y https://www.hpcwire.com/bigdatawire/2025/09/04/mit-report-flags-95-genai-failure-rate-but-critics-say-it-oversimplifies/ (esta última solo vista en resumen de búsqueda). Calidad: RD.
- Gartner: pronóstico de >40% de proyectos agénticos cancelados a fin de 2027 (2025-06-25). Es un pronóstico, no una medición. https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027
- Gartner (2026-09-01): solo 22% escaló IA entre unidades (n=1.303). Lo que separa a los mejores es medir el retorno y manejar la IA como portafolio. Su cifra no es comparable con la de McKinsey (44% escalando, otra definición). https://www.gartner.com/en/newsroom/press-releases/gartner-survey-finds-only-22-percent-of-organizations-have-successfully-scaled-ai-across-multiple-business-units
- S&P Global (2025, >1.000 encuestados, medición parcial del año): 42% abandonó la mayoría de sus iniciativas (vs 17% el año anterior). En promedio se descarta 46% de los PoC. Obstáculos: privacidad 38%, seguridad 38%, costo 37%. https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results
- McKinsey (nov 2025): 62% experimenta con agentes y 23% escala alguno. 39% reporta algún impacto en EBIT, y solo ~6% son "high performers". Estos tienen ~3 veces más probabilidad de rediseñar flujos. Es encuesta autoinformada. La edición 2026 ajusta el EBIT a 37%. https://www.mckinsey.com/mgi/our-research/the-state-of-ai-2025
- BCG (sept 2025, ~1.250 ejecutivos): 5% "future-built" y 60% con valor mínimo. https://media-publications.bcg.com/The-Widening-AI-Value-Gap-October-2025.pdf (RD, consultora).
- Región: BID (jul 2026): ~80% de las empresas de LatAm usa IA, 23% obtiene retorno y 6% uno significativo (visto solo en resumen). https://www.iadb.org/es/blog/analisis-economico/inteligencia-artificial-motor-de-productividad-o-de-desigualdad
- Implicancia: el diferencial es el rediseño del flujo y el dueño, no el modelo. Ojo: casi todas las cifras son encuestas autoinformadas o de consultoras que venden transformación.

**7. Antipatrones y señales tempranas**
- RAND (2024-08-13, 65 entrevistas, EE.UU., independiente, V): los stakeholders no entienden o no comunican bien qué problema resolver. Otras causas: datos insuficientes, infraestructura, perseguir la técnica de moda y apuntar a problemas que superan lo posible. https://www.rand.org/pubs/research_reports/RRA2680-1.html
- Gartner (jul 2024, V, pronóstico): datos pobres, riesgos mal controlados, costos y valor poco claro. https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025
- Gartner (2026): 11% de las organizaciones ni sabe cuánto gastó en IA. Las mejores frenan proyectos flojos.
- Señales para descartar un caso (inferidas de lo anterior, NO validadas): no hay dueño de negocio con nombre y presupuesto; no hay línea base medible; los datos no son accesibles en 2 semanas; el éxito se define como "usar IA" y no como un KPI; no hay volumen suficiente; el caso arranca por la tecnología.

**MÉTODO DE DISCOVERY PROPUESTO** (fundamentado en lo hallado; las duraciones son diseño propio, no evidencia)
1. Calificación (~1 semana) → ficha go/no-go: dolor, dueño ejecutivo, datos accesibles, presupuesto.
2. Escucha estructurada (1-2 semanas): entrevistas por rol, shadowing y muestras de tickets, mails y documentos → mapa de procesos con volúmenes y excepciones, y lista larga de 15-30 casos.
3. Línea base medida (~1-2 semanas) → tiempo, costo, error y volumen, medidos y no estimados.
4. Scoring (valor en rango, datos, riesgo regulatorio, cambio, costo total incl. humano en el circuito) → matriz priorizada y top 3.
5. Prototipo sobre datos reales (≤1 semana, estilo bootcamp) → demo más set de evaluación con criterios de aceptación.
6. Business case y contrato de piloto → rangos bajo/base/alto, sensibilidad, precio fijo y reglas de corte con fecha.
7. Piloto de 6-12 semanas con control, más revisión mensual de portafolio → informe de resultado y decisión de producción.

**HIPÓTESIS A PROBAR CON LOS PRIMEROS CLIENTES**
1. Con línea base medida, ≥60% de los top-3 sobrevive al prototipo (contra el 54% implícito de S&P).
2. Los casos documentales, de atención y de back-office convierten mejor a producción que los de ventas y marketing.
3. Un discovery cobrado a precio fijo filtra clientes sin dueño y sube la conversión a piloto.
4. Un prototipo sobre datos reales en ≤5 días acelera la decisión más que un taller de ideación solo.
5. Empezar por Copilot o Copilot Studio (niveles 1-2) acorta el time-to-value en clientes Microsoft del canal.

**LO QUE NO PUDE VERIFICAR**
- Metodologías de discovery de Bain, Deloitte, Accenture y Google; duraciones y entregables de los envisioning workshops.
- Conversión bootcamp→producción; ServiceNow y Distyl.
- Efectividad de shadowing, entrevistas, office hours y hackathons.
- Casos medibles en seguros, agro, minería, logística, manufactura y sector público argentinos.
- Un caso citado en búsqueda (banco que pasó de 30% a 90% de extracción de documentos de escribanos) no se pudo rastrear a una fuente; no usarlo.
- La cifra de 71% de mejora de productividad atribuida al informe de Stanford "Enterprise AI Playbook" (abr 2026, 51 casos, sesgo hacia éxitos) no está confirmada contra el PDF.
- Las cifras de MIT, BCG, BID y Gartner se leyeron vía resúmenes, no en el documento original.
- Las implicancias regulatorias (BCRA, protección de datos) y de inflación son razonamiento propio.
