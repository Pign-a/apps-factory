---
id: F15
tipo: investigacion
tema: economia-de-proyectos-ia
temas_secundarios: [mercado-argentina]
fecha: 2026-11-27
ronda: 4-mercado
estado: sin-editar
---

# Economía real de proyectos de IA

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

INFORME: ECONOMÍA REAL DE PROYECTOS DE IA Y AGENTES (27-nov-2026)
Nota de método: WebFetch fue bloqueado (403/503) en McKinsey, S&P, Gartner y otros. Casi todo viene de resúmenes de búsqueda, no de lectura directa del documento original. Verificar cifras exactas antes de citarlas a un cliente.

**1. Costos reales por etapa y composición**
- SIN EVIDENCIA independiente de rangos por etapa. Los rangos publicados son de agencias que venden el servicio (vendor): Kanerika PoC USD 25-100k en 4-12 semanas (https://kanerika.com/blogs/ai-development-cost/); Master of Code PoC USD 15-40k (https://masterofcode.com/blog/ai-agent-development-cost/amp); TechAhead dice que integración y testing son 40-60% del costo de construcción y que pasar de piloto a producción cuesta 250-400% más (https://www.techaheadcorp.com/blog/enterprise-ai-development-cost/). Todos son 2026, geografía no declarada, sin metodología.
- Gartner (jun-2026, consultora; Campus Technology, https://campustechnology.com/articles/2026/06/22/gartner-half-of-gen-ai-projects-could-exceed-budget-by-2028.aspx): al menos 50% de las iniciativas de IA generativa excederá su presupuesto hacia 2028. La inferencia sería al menos 70% del costo de vida de un modelo. Producción puede costar "órdenes de magnitud" más que el piloto. Es una predicción, no una medición.
- Gartner (ago-2026; The Register, https://theregister.com/ai-and-ml/2026/08/17/agentic-ai-costs-set-to-balloon-fivefold-by-2028/5288363): el costo de inferencia por flujo agéntico subiría más de 5x hasta 2028, aunque el precio por token baje. The Register señala que Gartner tiene historial de predicciones pesimistas.
- Datos e integración: no hallé una proporción citable del esfuerzo. Lo más cercano es Fivetran/Redpoint, con 401 líderes de datos, Q1-2025, global, encuesta de vendor (https://www.fivetran.com/press/fivetran-report-finds-nearly-half-of-enterprise-ai-projects-fail-due-to-poor-data-readiness). Dice que los científicos de datos dedican en promedio 70% de su tiempo a preparar datos. Eso es tiempo de personas, no proporción del costo del proyecto.
- Error de estimación: Gartner reporta que clientes se equivocaron 500-1000% en el costo (https://www.theregister.com/2024/09/09/gartner_synmposium_ai_opinion/, 2024, anecdótico, EVIDENCIA VIEJA). Benchmarkit/Mavvrik: ~85% se equivoca más de 10%, ~25% se equivoca 50% o más (vendor, solo vista en búsqueda).
- Precio de tokens: baja entre ~5x y 900x por año según el hito (Epoch AI, https://epoch.ai/publications/the-plunging-price-of-thought), pero el costo de correr modelos de frontera subió (https://arxiv.org/abs/2511.23455). McKinsey 2026: ~20% de los encuestados dice que el costo operativo de IA limitó su uso.
- Calidad: vendor / reciente-débil. IMPLICANCIA: la fábrica debe publicar sus propios rangos medidos por etapa, y separar costo de construcción de costo recurrente de inferencia. Esa separación es lo que más se subestima.

**2. Retorno y plazos**
- McKinsey State of AI 2026 (ago-2026; n=1.719, 4-may a 8-jun-2026; consultora, global; https://www.mckinsey.com/capabilities/quantumblack/our-insights/the-state-of-ai): 37% reporta impacto positivo en EBIT, sin cambio vs 2025. "Alto desempeño" es ~6%. 40% de las grandes empresas escala agentes, contra 22% de las chicas. Es autorreporte. En la edición 2025, 39% reportaba algún impacto en EBIT y la mayoría decía menos de 5%.
- BCG (sep-2025, consultora, n=1.250, 68 países; https://media-publications.bcg.com/The-Widening-AI-Value-Gap-October-2025.pdf): 5% obtiene valor a escala y 60% no obtiene valor material. En sep-2026 BCG cambia el marco: 7.5% "future-built" y ~41% escalando (https://www.bcg.com/press/30september2026-ai-starting-to-pay-off-companies-generate-value, n=1.330). La clasificación es propia de BCG y cambió entre ediciones.
- Deloitte (2025, consultora; https://deloitte.com/uk/en/issues/generative-ai/ai-roi-the-paradox-of-rising-investment-and-elusive-returns.html): ROI satisfactorio típico en 2-4 años, contra 7-12 meses que se espera de tecnología. Solo 6% reporta recupero en menos de un año (n=1.854, vía ACCA).
- IBM CEO Study (may-2025, 2.000 CEOs, global; https://newsroom.ibm.com/2025-05-06-ibm-study-ceos-double-down-on-ai-while-navigating-enterprise-hurdles): 25% de las iniciativas dio el ROI esperado y 16% escaló a toda la empresa.
- MIT NANDA (jul-2025; 150 entrevistas, encuesta a 350 empleados, 300 despliegues; ene-jun 2025, modelos de esa época): "95% sin impacto en P&L". Es preliminar, no pasó revisión de pares, y la definición de éxito es discutida (https://www.hpcwire.com/bigdatawire/2025/09/04/mit-report-flags-95-genai-failure-rate-but-critics-say-it-oversimplifies/). Dice que socios externos tienen el doble de éxito que los desarrollos internos (~67% vs ~33% según prensa; no verificado en el original).
- Microsoft/IDC (patrocinado por Microsoft, vendor): USD 3,70 por dólar invertido (https://news.microsoft.com/source/emea/2025/01/generative-ai-delivering-substantial-roi-to-businesses-integrating-the-technology-across-operations-microsoft-sponsored-idc-report/). No hallé metodología de cálculo.
- Argentina: IDC/Microsoft, 23-abr-2024, 320 organizaciones de más de 1.000 empleados en Argentina, Chile, Colombia y Perú (https://news.microsoft.com/source/latam/company-news-es/estudio-de-microsoft-revela-que-el-74-de-las-grandes-empresas-argentinas-incrementara-su-presupuesto-de-ia-en-los-proximos-dos-anos). ROI 2,6x en ~14 meses; 25% recuperó en menos de 6 meses. Es vendor, EVIDENCIA VIEJA, y sesgado hacia empresas grandes.
- Stanford AI Index 2026 (https://hai.stanford.edu/ai-index/2026-ai-index-report/economy): adopción organizacional 88%, agentes en un dígito por función. Solo la vi resumida en secundarias.
- Casos con número:
- Brynjolfsson, Li y Raymond, QJE 2025 (https://nber.org/papers/w31161): +14% de resoluciones por hora en soporte, n=5.179 agentes, +34% en novatos. Datos de 2020-21, con una herramienta anterior a los modelos actuales. Es paper y EEUU/Filipinas según mi memoria, no verificado.
- METR (jul-2025; https://metr.org/blog/2025-07-10-early-2025-ai-experienced-os-dev-study/): desarrolladores expertos 19% más lentos, n=16, herramientas de principios de 2025. En feb-2026 METR dijo que el seguimiento no daba señal confiable y que probablemente hoy hay aceleración (https://metr.org/blog/2026-02-24-uplift-update/).
- Klarna: 2,3 millones de conversaciones, dos tercios del chat, 2024 (autorreporte). En 2025 recontrató humanos por calidad; la prensa discrepa sobre si los USD 40M eran ganancia o ingreso (https://www.customerexperiencedive.com/news/klarna-reinvests-human-talent-customer-service-AI/747586/).
- Back-office/documentos: SIN EVIDENCIA con números verificables aparte de MIT, que dice que el mejor retorno está en back-office (prensa).
- Calidad: reciente-débil en general, salvo los papers (sólidos pero viejos o limitados). IMPLICANCIA: no prometer cifras globales. Prometer un caso medido con línea base acordada.

**3. Fracaso y cancelación**
- Gartner (25-jun-2025, consultora; https://www.gartner.com/en/newsroom/press-releases/2025-06-25-gartner-predicts-over-40-percent-of-agentic-ai-projects-will-be-canceled-by-end-of-2027): más de 40% de los proyectos agénticos serán cancelados a fines de 2027, por costos, valor poco claro y riesgos. Es predicción. Estima que solo ~130 de miles de proveedores son realmente agénticos ("agent washing"). Base: encuesta de 3.412 asistentes a un webinar, no representativa.
- Gartner (29-jul-2024, EVIDENCIA VIEJA; https://www.gartner.com/en/newsroom/press-releases/2024-07-29-gartner-predicts-30-percent-of-generative-ai-projects-will-be-abandoned-after-proof-of-concept-by-end-of-2025): 30% de los proyectos de IA generativa abandonados tras la prueba de concepto. Causas: datos, riesgo, costos y valor.
- S&P Global (campo oct-nov 2024, n=1.006, Norteamérica y Europa; https://www.spglobal.com/market-intelligence/en/news-insights/research/2025/10/generative-ai-shows-rapid-growth-but-yields-mixed-results): 42% abandona la mayoría de sus iniciativas, contra 17% el año anterior. El promedio de pruebas de concepto descartadas antes de producción es 46%.
- IDC/Lenovo (2025, vendor): 4 de cada 33 pruebas de concepto llegan a producción. Lenovo/IDC (ene-2026) reporta 46% en producción (https://www.businesswire.com/news/home/20260127255538/en/). Las dos cifras miden cosas distintas.
- Calidad: mezcla de pronósticos de analistas y autorreportes. Ninguna es una tasa observada con denominador claro. IMPLICANCIA: usar rangos de la industria solo como contexto y mostrar la tasa propia de la fábrica (pruebas de concepto que llegan a producción). Es un diferenciador.

**4 y 5. Cómo se cotiza y modelos de precio**
- Plantillas de business case y sensibilidad: SIN EVIDENCIA primaria hallada. Forrester TEI (https://tei.forrester.com/go/forrester/tei): usa organización "compuesta", la paga el vendor, y Forrester mismo advierte que no es extrapolable. No hallé críticas independientes.
- Rangos honestos: Flyvbjerg y coautores analizaron 5.392 proyectos de TI y encontraron sobrecostos con cola gruesa (https://arxiv.org/pdf/1302.3642; es de otro dominio, TI general). Sustenta cotizar con rango y cola superior explícita.
- Consultoría (Stanford Digital Economy Lab, ago-2026, paper; https://digitaleconomy.stanford.edu/app/uploads/2026/08/AI_Agents_and_Consulting_Service_Pricing.pdf): el PDF no se pudo leer. Solo vi un resumen de búsqueda: tiende a modelos híbridos. Verificar.
- Practitioners (vendor): discovery fijo con tope y puerta de decisión; USD 18k en 4 semanas es un ejemplo de una agencia; tarifa USD 175-350/h. Captura de valor 10-25% del valor del año 1 (blogs, sin fuente sólida). Críticas: el precio por resultado agrega prima de riesgo, y el precio fijo penaliza cambios de alcance. SIN EVIDENCIA de márgenes independientes.
- Precios publicados (vendor, todos con cambios frecuentes):
- Intercom Fin: USD 0,99 por resolución (https://www.intercom.com/learning-center/ai-customer-service-agent-pricing-comparison).
- Zendesk: USD 1,50 con compromiso o 2,00 pay-as-you-go (https://www.zendesk.com/service/comparison/zendesk-vs-fin/; página comparativa, es competidor de Intercom).
- Salesforce Agentforce: USD 2 por conversación; Flex Credits USD 500 por 100k, ~USD 0,10 por acción; licencia de usuario USD 5/mes más créditos (https://www.salesforce.com/agentforce/pricing/).
- Microsoft 365 Copilot: USD 30 por usuario por mes; créditos de Copilot Studio a USD 0,01 (fuentes secundarias; confirmar en Microsoft).
- Sierra: precio por resultado, tarifas no públicas. Las cifras de USD 1-2,50 por terceros no están confirmadas.
- Palantir: precios no públicos. El 75% de conversión del bootcamp viene de Redress, una asesora de negociación, y no es verificable.
- Calidad: vendor. IMPLICANCIA: el precio por resultado exige definir "resolución" y medir costo unitario con precisión. Una fábrica que mide costo por entrega puede ofrecer un modelo híbrido: discovery fijo con tope, construcción por hitos con rango, y recurrente por unidad con tope mensual.

**6. Nube e inferencia en Argentina (solo lo verificable)**
- Percepción del 30% sobre consumos en dólares con tarjeta, recuperable (https://www.cronista.com/economia-politica/por-que-no-se-elimino-el-dolar-tarjeta-cuanto-recaudo-arca-en-lo-que-va-de-2026/). IVA 21% en servicios digitales del exterior (https://www.afip.gob.ar/iva/servicios-digitales/reg-percepcion-4240.asp). Prensa/oficial, Argentina, 2026. El Impuesto PAIS ya no rige.
- Mayorista ~ARS 1.545 el 13-nov-2026 (iProfesional, https://www.iprofesional.com/finanzas/468192-dolar-margen-subir-fuerte-alerta-compran-divisas-noviembre-2026). Inflación enero-octubre 26,3% contra suba del dólar mayorista 6,22%, según el mismo reporte.
- Ingresos Brutos provinciales sobre servicios digitales: hasta 5,5% según una guía comercial (https://www.iprofesional.com/impuestos/431104-que-provincias-cobran-ingresos-brutos-por-netflix-y-spotify).
- SIN EVIDENCIA: cómo facturan AWS, Google Cloud, OpenAI o Anthropic a una persona jurídica argentina (inversión del sujeto pasivo, percepciones sobre pagos corporativos). Es el principal vacío. Un contador especialista debe validar tratamiento de IVA, Ganancias, retención en la fuente, Ingresos Brutos, y si conviene pagar por proveedor local o marketplace.
- IMPLICANCIA: cotizar el recurrente en USD, separar impuestos y declarar el tipo de cambio de referencia y la fecha.

**7. Preguntas de ejecutivos y respuestas creíbles**
- Plazo de repago: APQC, mediana de 8 meses en casos de finanzas, n=891 (https://www.cfo.com/news/turning-ai-benefits-into-a-payback-calculation-metric-of-the-month-roi/832875/). Contra 2-4 años de Deloitte. Los plazos más cortos aparecen en ahorro de mano de obra, no en casos con mucha interacción humana.
- Expectativa vs realidad: RGP, 400 directores financieros: 54% espera retorno significativo en 24 meses, 10% lo ve hoy (https://www.cfo.com/news/cfos-expect-ai-to-pay-off-in-2-years-RGP-survey/873512/).
- Medición: KPMG Q3-2026, n=2.131, 20 países: solo 12% analiza sistemáticamente valor contra costo a nivel empresa (https://www.forbesargentina.com/negocios/el-dilema-economico-ia-inversiones-crecen-pero-12-organizaciones-mide-su-rentabilidad-real-n101627/amp).
- Las preguntas probables son cuánto cuesta en total, cuándo se recupera, qué pasa si falla, quién lo mantiene y cuánto crece la factura de inferencia. No hallé una encuesta que las ordene; esto es inferencia mía a partir de los datos anteriores.
- Respuesta más creíble según la evidencia: resultado medido en un caso propio con línea base, rango con supuestos explícitos, y compromiso de medir.

**Cómo presentar costo y retorno a un cliente argentino sin prometer de más**
1. Dar rangos con tres escenarios y sus supuestos, no un número único. Evidencia: sobrecostos con cola gruesa (Flyvbjerg), errores de estimación reportados por Gartner y plazos de 2-4 años (Deloitte).
2. Separar construcción de costo recurrente de inferencia en USD y mostrar sensibilidad al volumen. Evidencia: el costo por flujo agéntico podría subir 5x (Gartner, pronóstico), aunque el token baje.
3. Cotizar discovery con precio fijo y tope, con una puerta de decisión que incluya la opción de no avanzar.
4. Acordar la línea base y la métrica antes de construir. Solo 12% mide valor contra costo (KPMG).
5. No citar 95%, 40% ni 3,70x como argumento. Son cifras con críticas metodológicas o de vendor.
6. Declarar impuestos y tipo de cambio como variables fuera de nuestro control.

**Hipótesis a probar**
1. Un discovery de precio fijo con tope y puerta de decisión es aceptado por el cliente si incluye la opción de cerrar sin construir.
2. Un rango con mejor, base y peor caso genera más confianza que un número único, y no baja la conversión.
3. La mayor desviación entre cotizado y real está en integración y datos, no en inferencia. La fábrica puede medirlo desde sus primeras entregas.
4. Un tope mensual de inferencia pactado con el cliente reduce el riesgo percibido más que un descuento en el precio unitario.
5. Los clientes argentinos prefieren recurrente en pesos ajustado por tipo de cambio antes que en USD con impuestos aparte.

**Lo que no pude verificar**
- Rangos de costo por etapa independientes, y la proporción de esfuerzo en datos e integración.
- Los textos originales de McKinsey, S&P, Gartner (todas las fechas y n vienen de resúmenes), Stanford AI Index y el PDF de Stanford sobre precios de consultoría.
- Metodología de Microsoft/IDC y de Forrester TEI, y críticas independientes de ambas.
- Márgenes de servicios de IA, y precios reales de Sierra y Palantir.
- Casos con cifras verificables en back-office y documentos.
- Facturación y tratamiento impositivo de nube e inferencia para personas jurídicas argentinas.
- Cotización vigente del día. El valor de ARS 1.545 es del 13-nov según prensa, y los resúmenes de búsqueda mezclaban fechas.
- Una encuesta de ROI de IA específica de Argentina posterior a 2024.
