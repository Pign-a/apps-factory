---
id: F20
tipo: verificacion
tema: economia-de-proyectos-ia
temas_secundarios: [captacion-y-go-to-market]
fecha: 2026-11-27
ronda: 5-verificacion
estado: sin-editar
---

# Verificación: economía y estudios de productividad

> Verificación del 27-nov-2026 contra fuentes originales o alternativas. Sin editar. "Leído" significa que el agente abrió la página; los fragmentos entre comillas los devolvió la herramienta de lectura y deben cotejarse antes de citarlos a un cliente.

VERIFICACIÓN DE CIFRAS (27-nov-2026)

Criterio: "leído" significa que abrí la página o el PDF y lo vi. "Solo búsqueda" significa que el dato aparece en un resumen de buscador y no lo leí en la fuente. Los PDFs de Stanford, NBER, arXiv, KPMG y Forrester los bajé y extraje con pdftotext. Bloqueados por 403: gartner.com (newsroom y comunicados), hpcwire, globenewswire, apqc.org, academic.oup.com (QJE, solo cargó la navegación) y el artículo de Redmond.

---
**1a. Gartner ago-2026: costo de inferencia por flujo agéntico más de 5x hasta 2028**
- Estado: CONFIRMADA secundaria (cita textual). El comunicado original no se pudo leer.
- El comunicado existe: el buscador devolvió su título en gartner.com, pero el cuerpo dio 403, igual que el espejo gcomdr y la reimpresión de HPCwire.
- Cifra: coincide. Detalles: dice "por flujo de trabajo agéntico", y The Register lo cierra "a fines de 2028".
- Textual (The Register): "The cost of agentic AI workflows is forecast to increase more than fivefold by the end of 2028".
- Sobre tokens más baratos (The Register): "falling model prices are tempting users to build more complex workflows". Will Sommer (Gartner), según CIO Dive: "Each successive generation of AI capability will necessitate more, and often more expensive, tokens".
- No mezclar con otra afirmación: "un modelo de razonamiento sube la inferencia al menos 5x frente a un chatbot".
- URLs leídas: https://theregister.com/ai-and-ml/2026/08/17/agentic-ai-costs-set-to-balloon-fivefold-by-2028/5288363 y https://www.ciodive.com/news/ai-systems-outpace-cost-savings/828068/
- URL del comunicado (no leído): https://www.gartner.com/en/newsroom/press-releases/2026-08-17-gartner-predicts-ai-inference-costs-per-agentic-workflow-will-increase-more-than-fivefold-through-2028
- Fecha: 17-ago-2026.
- n/región/financiamiento: es un pronóstico de analista, sin encuesta. Gartner vende investigación.

**1b. Gartner jun-2026: 50% de iniciativas GenAI excederá presupuesto y inferencia ≥70% del costo de vida del modelo**
- Estado: CONFIRMADA secundaria (Campus Technology). No encontré comunicado en el newsroom. La fuente es el informe de clientes "10 Best Practices for Optimizing Generative and Agentic AI Costs".
- Textual (Campus Technology): "at least 50 percent of GenAI initiatives will exceed their planned budgets by 2028". Y: "Gartner expects inference to account for at least 70 percent of a model's lifetime costs".
- Es dudoso si esas frases son literales de Gartner o paráfrasis del medio.
- URL leída: https://campustechnology.com/articles/2026/06/22/gartner-half-of-gen-ai-projects-could-exceed-budget-by-2028.aspx
- Fecha: 22-jun-2026. The Register lo cubrió el 28-may-2026 (solo búsqueda).
- n/financiamiento: no se informa muestra, es un pronóstico.

---
**2a. Stanford AI Index 2026, capítulo Economía: adopción 88%, agentes en un dígito**
- Estado: CONFIRMADA primaria, con una precisión de origen.
- El 88% no es dato propio de Stanford: viene de la McKinsey & Company Survey 2025.
- Textual: "up to 88% of surveyed organizations, though AI agent use remains early". Y: "AI agent deployment was in the single digits across nearly all business functions".
- "Un dígito" se refiere a uso a escala. En la mayoría de las funciones la mayoría de los encuestados reporta cero uso de agentes. En el sector tecnología hay 24% de uso a escala en ingeniería de software.
- Subió desde 78% en 2024.
- URL leída (PDF): https://hai.stanford.edu/assets/files/ai_index_report_2026_chapter_4_economy.pdf
- Fecha: edición 2026 (fecha exacta de publicación no verificada).
- n: no figura en el capítulo; lo que se leyó es la encuesta de McKinsey (encuestados globales). Financiamiento: no verificado.

**2b. Stanford "Enterprise AI Playbook" (abr-2026): 71% de mejora de productividad en 51 casos**
- Estado: CORREGIDA. La cifra de 71% existe, pero el encuadre es incorrecto.
- Qué es el 71%: la mediana de ganancia de productividad de las implementaciones agénticas, que son solo el 20% de los casos (unos 10), frente a 40% en alta automatización.
- En otro corte del mismo informe, los modelos "de escalamiento" (la IA resuelve 80%+ y los humanos revisan excepciones) dan 71% frente a 30% en modelos con aprobación humana.
- Textual: "Agentic implementations showed 71% median productivity gains versus 40% for high-automation".
- Sesgo declarado por los autores: "we don't claim to provide representative data on how common success is". Los datos son autorreportados en entrevistas.
- URL leída (PDF): https://digitaleconomy.stanford.edu/app/uploads/2026/03/EnterpriseAIPlaybook_PereiraGraylinBrynjolfsson.pdf
- Fecha: abril de 2026 según el documento.
- n: 51 casos, 41 organizaciones, 7 países, más de un millón de empleados. Financiamiento: no verificado.

---
**3. Brynjolfsson, Li y Raymond: 14% vs 15%, n=5.179, +34% novatos**
- Estado: CORREGIDA. Ambos números son correctos, pero de versiones distintas del paper.
- NBER w31161 (abr-2023, rev. nov-2023): 14%, n=5.179, novatos +34%.
- arXiv v2 (6-nov-2024), con referencia a QJE 140(2):889–942 (DOI 10.1093/qje/qjae044): 15%, n=5.172. Su resumen ya no incluye el 34%.
- No pude leer el QJE publicado. Asumo que coincide con arXiv v2, pero no lo verifiqué.
- El AI Index 2026 resume "14%–15%" y novatos "30%–35%".
- Para citar: "~15% (versión final), n=5.172" o "14–15%". El +34% solo es válido atribuido a la versión NBER.
- Textual (arXiv v2): "increases worker productivity... by 15% on average".
- Período: piloto en ago-2020 (unos 50 agentes). Despliegue "Fall of 2020 and Winter of 2021", con la mayor parte entre nov-2020 y feb-2021. La fecha de fin de la muestra no la confirmé.
- Contexto: empresa de software Fortune 500, soporte por chat, 3 millones de chats, 89% de agentes fuera de EE.UU. (principalmente Filipinas).
- Financiamiento: Stanford Digital Economy Lab. NBER advierte que "at least one co-author has disclosed additional relationships".
- URLs leídas: https://www.nber.org/papers/w31161 (PDF vía https://www.nber.org/system/files/working_papers/w31161/w31161.pdf) y https://arxiv.org/abs/2304.11771

---
**4. METR**
- Estado: CONFIRMADA primaria, con cautela fuerte sobre la actualización.
- **Jul-2025** (paper: Becker, Rush, Barnes, Rein): 16 desarrolladores expertos de repos open source grandes, 246 tareas con asignación aleatoria. Con IA tardaron 19% más. Esperaban 24% de aceleración y después estimaron 20%. Pagaban USD 150/h.
- Textual: "when developers use AI tools, they take 19% longer than without".
- Datos de feb–jun 2025 (según METR, por el post de feb-2026). Herramientas de la época: Cursor Pro y Claude 3.5/3.7 Sonnet.
- **Actualización 24-feb-2026**: nuevo estudio desde ago-2025 con 57 desarrolladores (10 del estudio original, 47 nuevos), 143 repos, más de 800 tareas.
- Desarrolladores originales: aceleración de 18% (IC −38% a +9%). Nuevos: aceleración de 4% (IC −15% a +9%).
- METR dice que NO es una señal confiable. Razón: desarrolladores que se niegan a trabajar sin IA, y 30–50% retuvo tareas.
- También redujo el pago a USD 50/h. Lo sustancial es que el rediseño se hace por esos sesgos de selección.
- Textual: "developers choosing not to participate in the study because they do not wish to work without AI".
- Su conclusión: el aumento de aceleración desde 2025 es probable, pero la evidencia es "very weak".
- No citar "la IA acelera 18%": METR mismo lo descarta como proxy.
- URLs leídas: https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/ , https://arxiv.org/abs/2507.09089 y https://metr.org/blog/2026-02-24-uplift-update/
- Fechas: 10-jul-2025 y 24-feb-2026. Financiamiento: ONG financiada por donaciones (según su página).

---
**5. Klarna**
- Estado: CONFIRMADA secundaria para 2,3 M / dos tercios y para la marcha atrás. CORREGIDA en el encuadre de los USD 40M.
- Primer mes: "2.3 million conversations, two-thirds of Klarna's customer service chats". Lo leí en la reimpresión de FF News y en el caso de OpenAI, que repiten el comunicado. La página de Klarna misma no cargó (volvió vacía).
- Otras cifras de esa nota: equivale a 700 agentes de tiempo completo, repetición de consultas −25%, resolución en menos de 2 min frente a 11, satisfacción "on par".
- Todo son cifras de la empresa, no auditadas. Región: 23 mercados (solo búsqueda).
- USD 40M: el comunicado dice "estimated to drive a $40 million USD in profit improvement... in 2024" (proyección). El CEO a CBS (5-mar-2024): "Forty million is the delta between what we expected to spend and what we will actually spend". O sea, gasto evitado frente a presupuesto, no ganancia realizada.
- Cifras posteriores de ahorro (USD 58–60M) aparecen en una sola fuente secundaria sin verificar. No usarlas.
- Marcha atrás (Entrevista a Bloomberg, 8-may-2025; Bloomberg no abierto, leí Entrepreneur 9-may-2025): "investing in the quality of human support is the way of the future for us". Reporta contratación de agentes humanos remotos.
- Matiz: no es recontratar a los despedidos ni abandonar la IA.
- URLs leídas: https://ffnews.com/newsarticle/paytech/klarna-ai-assistant-handles-two-thirds-of-customer-service-chats-in-its-first-month/ , https://openai.com/index/klarna , https://www.cbsnews.com/news/klarna-ceo-ai-chatbot-replacing-workers-sebastian-siemiatkowski/ y https://www.entrepreneur.com/business-news/klarna-ceo-reverses-course-by-hiring-more-humans-not-ai/491396
- Fechas: 27-feb-2024 (búsqueda; la reimpresión leída no la mostraba), 5-mar-2024, 9-may-2025.

---
**6. Fivetran/Redpoint (Q1-2025)**
- Estado: CONFIRMADA primaria la parte "casi la mitad"; CORREGIDA la atribución del 70%.
- Comunicado leído: 401 líderes y profesionales de datos, trabajo de campo en el primer trimestre de 2025, realizado por Redpoint Content. Regiones: EE.UU., Reino Unido, Europa, Medio Oriente y África, Asia-Pacífico.
- Textual: "nearly half of enterprises report delayed, underperforming, or failed AI projects". Es decir, "retrasados, con bajo rendimiento o fallidos". No dice solo "fallan por datos".
- El 70% NO está en ese documento. Viene de otra encuesta: Fivetran/Vanson Bourne 2022, n=550, "their data scientists devote 70% of their time on average to just preparing data" (VentureBeat, 8-sep-2022). Una de 2024 reportó 67% (solo búsqueda).
- Fivetran es proveedor de integración de datos, con interés comercial. Datos autorreportados.
- URLs leídas: https://www.fivetran.com/press/fivetran-report-finds-nearly-half-of-enterprise-ai-projects-fail-due-to-poor-data-readiness y https://venturebeat.com/ai/report-data-access-hurdles-affect-ai-adoption-for-71-of-enterprises

---
**7. Epoch AI y arXiv 2511.23455**
- Estado: CORREGIDA.
- "The plunging price of thought" (Emberson y Roodman, 22-sep-2026): el precio de un nivel fijo de desempeño cae "about 47% per quarter, or 13x per year, since 2023". Para desempeño recién llegado a SOTA: "66% per quarter (75× per year)". Dos años después cae a la mitad de velocidad.
- Rango por tarea: juegos 7–10x/año, matemática 16–19x/año. Cinco benchmarks, unos tres años.
- El rango "~5x a 900x" mezcla dos fuentes. El 900x viene de Epoch (12-mar-2025, Cottier et al.): "ranging from 9x to 900x per year", seis benchmarks. El piso real de ese trabajo es 9x, no 5x. El 5–10x/año viene de otro trabajo (Gundlach et al.).
- arXiv 2511.23455 NO es de Epoch. Es "The Price of Progress: Price Performance and the Future of AI" (Gundlach, Lynch, Mertens, Thompson; v1 28-nov-2025, v2 23-mar-2026).
- Del resumen (solo leí el abstract, parafraseado): el costo de alcanzar un puntaje dado cae unas 5–10x por año en modelos de frontera, la eficiencia algorítmica unas 3x, y el costo de correr los modelos de frontera sube 3–18x por año. Usa datos de Artificial Analysis y Epoch.
- URLs leídas: https://epoch.ai/publications/the-plunging-price-of-thought , https://epoch.ai/blog/llm-inference-price-trends y https://arxiv.org/abs/2511.23455
- Financiamiento: no verificado. Los números de Epoch son benchmarks, no trabajo útil real.

---
**8. APQC, RGP, KPMG**
- **APQC**: CONFIRMADA secundaria. CFO.com (14-oct-2026): "Among the 891 organizations that provided an estimate, the median estimated payback period was eight months". Percentiles 25 y 75: 5 y 10 meses.
- Matiz: son 891 organizaciones (no "casos") y es un repago estimado por los encuestados, no medido. El sitio de APQC dio 403.
- URL leída: https://www.cfo.com/news/turning-ai-benefits-into-a-payback-calculation-metric-of-the-month-roi/832875/
- **RGP**: CONFIRMADA secundaria. CFO.com (3-nov-2026): "survey of 400 finance chiefs conducted in September"; 54% espera retorno "significant positive"; "only 10%" ve ese ROI hoy. Empresas con ingresos de USD 250M o más; Norteamérica, Europa y Asia-Pacífico.
- El artículo no da el año del trabajo de campo; la fecha de publicación sugiere 2026. No leí la página de RGP. RGP es consultora y vende servicios de transformación.
- La cifra de 52% de retornos positivos hoy es solo búsqueda.
- URL leída: https://www.cfo.com/news/cfos-expect-ai-to-pay-off-in-2-years-RGP-survey/873512/
- **KPMG Q3-2026**: CONFIRMADA primaria.
- Textual: "only 12 percent consistently assess AI value against cost across the organization". Entre organizaciones con ROI establecido: 48%.
- n=2.131 líderes sénior, 20 países, organizaciones de al menos USD 50M (USD 100M en algunos países). Américas 670, Asia-Pacífico 540, EMEA 921. Cierre de datos: fines de agosto de 2026. Autofinanciado por KPMG.
- La palabra del original es "consistently", no "sistemáticamente".
- URLs leídas: https://kpmg.com/xx/en/media/press-releases/2026/09/new-kpmg-ai-pulse-survey-as-ai-maturity-converges-leading-organizations-show-what-ai-at-scale-requires.html y el PDF https://assets.kpmg.com/content/dam/kpmgsites/xx/pdf/2026/09/global-ai-pulse.pdf
- Fecha: 24-sep-2026.

---
**9. Hinge 2026 High Growth Study**
- Estado: CONFIRMADA primaria con matices. El estudio lo hace y vende Hinge, consultora de marketing para servicios profesionales: conflicto de interés.
- Marketing: las firmas de alto crecimiento "increased their marketing investment from 10% of revenue in last year's report to 12% this year" frente a "the 5% spent by No Growth peers". El 5% es de las firmas sin crecimiento, no de "el resto".
- Redes: "networking at 52.4%" y "social media networking at 49.2%". Solo vi la descripción del gráfico; no el informe, y no queda claro de qué grupo son.
- Frase: "Leads from referrals and direct human outreach account for nearly two-thirds of all new business" (comunicado, Arlington, 13-ene-2026).
- n: el blog dice "495 firms"; la página del resumen ejecutivo dice "770 firms from across the globe". Hay inconsistencia interna. Regiones: seis continentes.
- URLs leídas: https://hingemarketing.com/blog/story/5-key-takeaways-from-the-2026-high-growth-study , https://hingemarketing.com/about-hinge/news-events/news/article/hinge-announces-the-launch-of-the-2026-high-growth-study-executive-summary y https://hingemarketing.com/highgrowth

---
**10. Flyvbjerg et al., 5.392 proyectos de TI**
- Estado: CORREGIDA. "5.392" es correcto, pero el ID arXiv está mal.
- arXiv 1302.3642 es otro trabajo: "From Nobel Prize to Project Management: Getting Risks Right" (Flyvbjerg solo, feb-2013, sobre pronóstico por clase de referencia). No tiene muestra de TI.
- El correcto es arXiv 2210.01573: Flyvbjerg, Budzier, Lee, Keil, Lunn y Bester, "The Empirical Reality of IT Project Cost Overruns: Discovering A Power-Law Distribution", Journal of Management Information Systems vol. 39, nº 3 (2022). Enviado el 30-sep-2022.
- Qué dice: 5.392 proyectos de TI, sobrecostos con ley de potencias (muchos pequeños y una cola gruesa con pocos extremos). Quien asuma distribución normal subestima los extremos. La interdependencia entre componentes lo explicaría, con apoyo en simulación.
- Proyectos completados entre 2002 y 2014: solo búsqueda (repositorio de Oxford), no leído. Financiamiento y región: no verificados.
- URL leída: https://arxiv.org/abs/2210.01573

---
**11. Forrester TEI y Celonis**
- Estado: CONFIRMADA primaria.
- Leí el PDF del estudio (portada: "Commissioned by Celonis, June 2025"). Textual: "Celonis commissioned Forrester Consulting to conduct a Total Economic Impact™ (TEI) study".
- Usa organización compuesta: "interviewed four decision-makers" y "aggregated the interviewees' experiences and combined the results into a single composite organization" (fabricante de bienes de consumo con USD 20.000M de ingresos, según la búsqueda).
- ROI 383%, VAN USD 35,0M, repago "<6 months" (tabla del PDF). El comunicado de Celonis (30-jul-2025) dice "an ROI (383%) in just 3 years" y payback "within 6 months".
- Son proyecciones de ROI ajustadas por riesgo a 3 años, sobre una empresa hipotética. El estudio mismo pide usar estimaciones propias. Los 4 entrevistados son clientes elegidos con el patrocinador.
- URLs leídas: https://tei.forrester.com/go/celonis/processIntelligence/docs/TheTEIOfCelonis.pdf y https://www.celonis.com/news/press/celonis-customers-saw-payback-in-6-months-and-383-roi

---
**CIERRE: qué se puede citar a un cliente**

*Citables con atribución clara:*
- KPMG: 12% y 48%.
- Brynjolfsson: "~15% (QJE), n=5.172, soporte de chat, 2020–21". Novatos solo como "30–35%" (AI Index) o +34% atribuido a la versión NBER.
- METR jul-2025: 19% más lento, n=16, herramientas de principios de 2025, con la aclaración de que METR dice que ya está desactualizado.
- Stanford AI Index: 88% (atribuido a McKinsey) y "agentes a escala en un dígito".
- Epoch: caída de ~13x por año a nivel de desempeño fijo (sep-2026), con rango por tarea.
- Klarna: 2,3 M / dos tercios como afirmación de la empresa, más la contratación de humanos en 2025.
- Flyvbjerg: 5.392 proyectos, cola gruesa, con el ID arXiv corregido.
- Fivetran/Redpoint: 401 líderes y "casi la mitad" con proyectos retrasados, flojos o fallidos.

*Citables solo como "según X, vía medio" (fuente original sin leer):*
- Gartner 5x, y Gartner 50% y 70%.
- APQC (8 meses, estimado).
- RGP (54% y 10%).
- Hinge (12% frente a 5% de firmas sin crecimiento; casi dos tercios), recordando que es una consultora vendiendo servicios.

*No citar tal como estaban:*
- "71% de mejora de productividad en 51 casos" (es la mediana de ~10 casos agénticos, con sesgo de selección declarado).
- METR "18% de aceleración" (METR lo descarta).
- Klarna "USD 40M de ganancia" (es gasto evitado proyectado).
- "5x a 900x por año" (la fuente dice 9x–900x en 2025 y 13x en 2026).
- "70% de tiempo en preparar datos" atribuido a Redpoint 2025 (es de 2022, n=550).
- arXiv 1302.3642.
- Celonis 383% como resultado esperable para un cliente (es un compuesto hipotético pagado por el proveedor).
- Hinge "495 firmas" sin aclarar la inconsistencia con 770.
