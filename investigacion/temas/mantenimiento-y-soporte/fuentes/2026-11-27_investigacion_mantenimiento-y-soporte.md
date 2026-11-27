---
id: F32
tipo: investigacion
tema: mantenimiento-y-soporte
temas_secundarios: [economia-de-proyectos-ia, proceso-y-arquitectura, legal-y-contractual]
fecha: 2026-11-27
ronda: 7-proceso-completo
estado: sin-editar
---

# Mantenimiento, soporte y cobro recurrente de apps escritas por agentes

> **Nota de método.** Se leyó el texto de cada página con WebFetch, salvo que se indique lo contrario. El PDF de DORA 2025 superó el límite de lectura (10 MB): sus datos salen del blog de Google Cloud que lo anuncia. Del paper de Cursor (arXiv v3) se leyó el 58 % del texto (100.000 de 172.299 caracteres). El PDF de Cleversoft se extrajo con pdftotext. No hubo 403 ni 503 relevantes; AWS (retiro de apps) devolvió 404. **Tres veces el resumen del buscador contradijo la página leída** (el artículo de Develop Argentina de 2026-09-21 no trae plazos de SLA ni bolsa de horas; el "30 a 50 % de markup estándar" no está en ninguna página leída; DevelopArgentina del 2026-03-27 sí trae USD 500 a 3.000 por mes). Por eso no se cita nada que solo salió de un resumen. Lo ya registrado (ECO-017/018 de METR 2025-2026, ECO-021, ECO-028/029 de costo de inferencia, LEG-003 de titularidad de salidas, ARG-006/007/008 de impuestos) no se repite.

## Pregunta
Qué pasa después de entregar una app escrita sobre todo por agentes: qué dice la evidencia sobre su mantenibilidad, cómo se cobra y se promete el soporte, quién arregla qué, qué cuesta recurrentemente la IA y cómo se gestionan incidentes y retiro.

## Hallazgos

### 1. Mantenibilidad del código generado por IA (medición frente a opinión)

- **Cursor y calidad (He, Miller, Agarwal, Kästner, Vasilescu; MSR '26, arXiv 2511.04427 v3, 2026-01-26).** Diferencia en diferencias con 806 repos de GitHub (con al menos 10 estrellas) que adoptaron Cursor contra 1.380 controles. Efecto medio: advertencias de análisis estático +30,3 %, complejidad +41,6 %, líneas agregadas +28,6 %; commits +2,6 % sin significancia. La ganancia de velocidad es transitoria: +281,3 % en el primer mes, +48,4 % en el segundo, y nada significativo después. Límites que declaran los autores: la adopción se infiere por archivos `.cursorrules` o carpeta `.cursor`, no se conoce la intensidad de uso y puede no generalizar fuera del código abierto. `confirmado-primaria` | **E** | RS, medición observacional | Citable con atribución y el límite "código abierto, adopción inferida". Implicancia: la deuda aparece como complejidad y warnings, no como roturas inmediatas; justifica gates de análisis estático en la entrega.
- **DORA 2025 (Google, "State of AI-assisted Software Development").** "AI adoption does continue to have a negative relationship with software delivery stability"; la relación con el throughput y el desempeño de producto pasó a positiva. Base: "nearly 5,000 technology professionals" y más de 100 horas de datos cualitativos. El blog no da tamaños de efecto. `confirmado-secundaria` (blog de Google Cloud; PDF no leído) | **D** | RS, autorreporte de encuesta | Citable como correlación de encuesta. Implicancia: más cambios sin controles automáticos fuertes generan inestabilidad; el mantenimiento debe medir tasa de fallos y retrabajo.
- **METR 2026-03-10.** 4 mantenedores revisaron 296 PR de agentes que pasaron el grader de SWE-bench Verified (3 de 12 repos, 95 de 500 issues). La tasa de merge quedó 24,2 puntos por debajo del grader (error estándar 2,7), normalizando contra PR humanos. Los autores aclaran que no es un techo de capacidad: el agente tuvo un intento sin feedback y el modelo más reciente probado fue Claude Sonnet 4.5. `confirmado-primaria` | **E** | RS, medición | Citable con esas aclaraciones. Implicancia: pasar tests no implica que un mantenedor lo aceptaría; hace falta revisión humana.
- **GitClear (informe 2025, página leída).** 211 millones de líneas cambiadas, enero 2020 a diciembre 2024. La página dice "4x Growth in Code Clones"; las líneas "copy/pasted" pasaron de 8,3 % a 12,3 %; las asociadas a refactorización cayeron de 25 % (2021) a menos de 10 % (2024). La página no dice quién la financia ni cómo atribuye código a IA (no se leyó el método). GitClear vende herramientas de revisión. `parcial` | **D** | RD (vendor, atribución a IA no verificada) | Solo con atribución y como tendencia; no atribuye causa a agentes.
- **Veracode (2025-07-30).** Más de 100 LLMs, 80 tareas: 45 % de los casos introdujo vulnerabilidades OWASP Top 10; Java más de 70 %; Python, C# y JavaScript entre 38 y 45 %. Tareas curadas por el vendor, no código real. `confirmado-primaria` | **E** | RD (vendor de escáneres) | No como tasa de apps reales.
- **Sonar State of Code (comunicado 2026-01-08).** Más de 1.100 desarrolladores: 96 % no confía del todo en que el código de IA sea correcto, solo 48 % lo verifica siempre, 38 % dice que revisarlo cuesta más que revisar código humano, 42 % del código commiteado es de IA. Sin fechas de campo ni países. `confirmado-primaria` | **D** | RD (vendor, autorreporte) | Con atribución.
- **CodeScene (arXiv 2601.02200, 2026-01-05).** 5.000 archivos Python de programación competitiva: relaciona su métrica CodeHealth con que el refactor por LLM preserve la semántica. No mide defectos en producción. Las cifras de "30 %" y "60 %" más riesgo de defectos salen de su comunicado y whitepaper, **no leídos y contradictorios entre sí**. `parcial` | **E** | RD | No citar las cifras 30/60 %.
- **Opinión (no medición).** Thoughtworks Radar, "Codebase cognitive debt", Caution, 2026-04-15: define la brecha entre la implementación y el entendimiento del equipo, y recomienda sensores de feedback para agentes y fitness functions. `confirmado-primaria` | **S** | prescripción | Útil como diseño, no como evidencia.
- **No leídos.** Uplevel (41 % más bugs con Copilot, n≈800): solo búsqueda; es de 2024, observacional y de una generación previa. AIDev (arXiv 2602.08915, leído): solo mide aceptación de PR (documentación 82,1 %, features 66,1 %), no mantenibilidad. Las cifras de PR de corrección rechazadas (arXiv 2606.13468) no se abrieron.

**Veredicto Q1:** hay señales observacionales coherentes (complejidad, warnings, duplicación, estabilidad de entrega peor) pero ninguna mide apps a medida de empresas medianas escritas por agentes con gobierno humano. **Sin evidencia** de tiempo de corrección, tasa de defectos en producción ni costo de mantenimiento comparado contra código humano.

### 2. Modelos de soporte, precios y SLA

- **Rangos publicados, todos de vendors, sin fuente independiente:**
- Kolonell (agencia, Lyon/Londres, 2026): presupuesto anual de 15 a 25 % del build; retainer fijo de EUR 1.500 a 6.000 por mes con 2 a 6 días de evolutivos incluidos; caso de EUR 4.200 por mes = 19 % del build. Dice que lo más común es retainer de operación más cuota de tiempo y materiales para evolutivos.
- Atomic Object (consultora, sin fecha): 5 a 10 % anual para apps complejas; mínimo una semana al año.
- Wavect (DACH, n=24 productos anonimizados, "direccional"): mediana de 24 %, 21 % y 26 % del build en los años 1, 2 y 3 (rango central 16-34 %, 13-31 %, 15-40 %).
- Galorath (vende estimación): 75 % del costo total de propiedad; reparto corrective 20 %, adaptive 25 %, enhancements 50 % o más, sin fuente.
- **Argentina:** Develop Argentina (agencia, 2026-03-27): USD 500 a 3.000 por mes según complejidad; ejemplo de sistema de USD 45.000 más USD 1.500 por mes (USD 18.000 al año, 40 % del build, cálculo propio). Es un solo dato, de marketing, sin alcance definido.
- `confirmado-primaria` (como lo que dice cada vendor) | **D** | RD | Citable solo como "rangos de proveedores, 5 a 40 % anual". Implicancia: el rango es tan ancho que el porcentaje no sirve para cotizar; hay que cotizar por alcance. Duotach (Buenos Aires) lo dice: "Un porcentaje del precio inicial no describe por sí solo qué atención estás comprando".
- **Modelos de cobro.** Retainer, bolsa de horas, tiempo y materiales e híbrido están descriptos por Kolonell. **Sin evidencia** de cobro por incidente en ninguna fuente leída.
- **SLA local (Clever Soft S.A., Olivos; contrato leído en PDF).** Cubre solo software propio o su SaaS; excluye hardware, red y software base; horario hábil de 8 a 19:30. Crítico: "iniciará el diagnóstico" en menos de 2 horas, trabajo continuo, revisión a las 8 horas, avance cada hora. Urgente: inicio en hasta 8 horas y "mejor esfuerzo" en menos de 48. No urgente: próxima versión de mantenimiento. Consultas: 48 horas. **No promete resolución ni porcentaje de disponibilidad.** `confirmado-primaria` | **P** | RS (contrato real), prescripción | Es el único contrato argentino leído; sirve de estructura.
- **SLA no a medida.** InvGate (SaaS de mesa de ayuda): disponibilidad 99,9 %, primera respuesta 15 min, 1 h, 2 h, 4 h; créditos a pedido dentro de 15 días; rescisión si baja de 95 % dos meses seguidos. Kolonell: bloqueante 1 h hábil de respuesta y 4 h de resolución con penalidad de 5 % de la cuota por bloque de 4 h (tope 15 a 20 %). Son vendors de otro tipo o de otra región. `confirmado-primaria` | **P** | RD.
- Develop Argentina (2026-09-21) y Duotach sí aportan qué definir (respuesta distinta de resolución; garantía, operación y evolución; backups con restauración probada; informe mensual; traspaso de cuentas), pero **sin tiempos ni precios**.

### 3. Quién arregla qué

- **Sin evidencia independiente** de prácticas publicadas por empresas que mantengan código mayormente generado (propiedad, runbooks, observabilidad). Lo que hay es prescripción.
- **Mayer Brown (2026-11-03, estudio jurídico, prescripción).** Los modelos "may change versions, prices, features, terms"; sugiere un proceso contractual para monitorear cambios y mantener compatibilidad; registros con identificadores de modelo y versión; control de cambios con aprobación del cliente; entrega de artefactos propios del agente a la salida; "responsibility follows control". No trata titularidad del trabajo ni SLA específico de agentes. `confirmado-primaria` | **S** | prescripción.
- **Retiro de modelos (páginas oficiales leídas hoy).**
- Anthropic: aviso de "at least 60 days" para modelos públicos. Avisos observados: 60 a 62 días (Opus 4.5: 2026-11-23 a 2027-01-22; Sonnet 4.5: 2026-09-30 a 2026-11-30), y 114 días para Sonnet 3.7. **claude-sonnet-4-5-20250929 se retira el 2026-11-30, dentro de 3 días.** Entre la fecha del ID del snapshot y el retiro pasan de 12 a 25 meses, casi siempre 12 a 15 (cálculo propio). Los modelos nuevos figuran con "not sooner than" de unos 12 meses. Además se eliminaron `temperature`, `top_p` y `top_k` en la versión de API 2026-10-21 (devuelve 400). Bedrock y Google administrado tienen calendarios propios.
- OpenAI: al menos 6 meses de aviso para modelos generales, 3 para variantes especializadas, unas 2 semanas para "preview". Retiros programados: familia gpt-5, o3 y o3-pro el 2026-12-11; GPT-4o y GPT-4.1 el 2027-01-14.
- Google (Gemini API): no declara plazo de aviso; las fechas son "the earliest possible dates"; gemini-2.5-pro y 2.5-flash el 2026-12-01, con ruteo automático al reemplazo, que es un cambio de comportamiento sin migración propia.
- `confirmado-primaria` | **P** | RS | Revalidar al contratar. Implicancia: una app con IA necesita al menos una migración de modelo por año con set de pruebas propio.
- Las notas de práctica sobre "pinning" que no protege y regresiones por cambio de modelo (blogs, Towards Data Science) **no se leyeron**: anecdóticas.

### 4. Costos recurrentes de IA y traslado al cliente

- **Mayer Brown (2026-10-27):** el precio puede combinar cargos fijos, métricas por transacción o resultado y consumo de plataforma, y los pass-through "might include token costs and other payments to tool and model providers"; pide ajustes si cambian los supuestos (volúmenes, consumo, mezcla humano-agente). `confirmado-primaria` | **S** | prescripción.
- **Digital Applied (agencia, 2026-09-28):** cuatro formas: incluido con banda (unas 3 veces la factura esperada, excedente aparte), pass-through a costo, pass-through con margen explícito, o precio por salida. Cifras ilustrativas con supuestos propios: 400 tareas por mes ≈ USD 67,60 en Sonnet 5.5, o 1 a 2 % de un retainer de USD 6.000; el tiempo de revisión (≈ USD 2.400) pesa más. `confirmado-primaria` | **D** | RD, ilustrativo.
- **Retell (vendor, 2026-09-25):** cobrar el build aparte "always", uso a costo o con markup declarado, repreciar a los 60 días con volumen observado. `confirmado-primaria` | **P** | RD.
- Sin porcentaje de markup respaldado. La tensión entre ECO-028 (inferencia por flujo agéntico +5×) y ECO-021 (precio por nivel de desempeño −13× por año) sigue sin resolverse: lo que sube es el consumo por flujo, no el precio por token.

### 5. Incidentes y retiro

- **DORA (dora.dev, leída):** inestabilidad = tasa de fallo de cambios ("ratio of deployments that require immediate intervention") y tasa de retrabajo; throughput = lead time, frecuencia y tiempo de recuperación de un despliegue fallido. `confirmado-primaria` | **S** | RS.
- **Google SRE (libro, leído):** SLI es la medida, SLO la meta, SLA un contrato con consecuencias; no basar la meta en el desempeño actual; SLO interno más estricto que el publicado; "Users build on the reality of what you offer". `confirmado-primaria` | **S** | RS, prescripción. Implicancia: prometer respuesta y proceso, no un número que no se controla.
- **Retiro de apps:** **no verificable.** AWS Prescriptive Guidance dio 404; las guías de SAP, GSA y NSW solo aparecieron en resúmenes. No hay fuente leída sobre qué se promete al retirar una app.

## Lo que no se pudo verificar
- Cifras de CodeScene (30/60 %), Uplevel (41 %), GitClear (método de atribución), AIDev 2606.13468, informe DORA PDF y fechas de campo.
- Precios de mantenimiento en Colombia, Chile y México (hubo una cifra mexicana solo en resumen).
- SLA de disponibilidad de los proveedores de modelos y su tratamiento en contratos.
- Cualquier caso de empresa que mantenga código generado con datos de costo o tiempo.

## Hipótesis a probar
1. El retainer debe incluir migración anual de modelo con set de pruebas fijo, medida con tasa de retrabajo.
2. Inferencia como línea separada, a costo documentado o con margen declarado, con reprecio a los 60 días.
3. Medir desde el primer cliente los cinco indicadores DORA y el tiempo de corrección: hoy no existe dato público.

## Qué se puede afirmar a un cliente sobre mantenimiento

**Sí (con fuente y fecha):**
- Mantener cuesta de forma recurrente y se cotiza por alcance; los proveedores publican entre 5 y 40 % anual del build, sin estudio independiente.
- Los modelos se retiran: Anthropic avisa al menos 60 días antes y OpenAI al menos 6 meses (páginas oficiales, 2026-11-27); por eso toda app con IA tendrá migraciones.
- El SLA separa respuesta de resolución; el modelo local leído (Clever Soft) promete inicio de diagnóstico, no resolución.
- La inferencia se cobra aparte y con detalle.

**No:**
- Que el código de agentes sea más o menos mantenible que el humano, ni un tiempo de corrección, una tasa de defectos o un porcentaje de mantenimiento propio.
- Un porcentaje de disponibilidad de la capa de IA.
- Que fijar la versión de un modelo evite la migración.
- Las cifras de CodeScene, Uplevel o un markup de 30 a 50 %.

Pendiente de registro (PROTOCOLO sección 6): guardar este informe en `temas/mantenimiento-y-soporte/fuentes/2026-11-27_investigacion_mantenimiento-y-soporte.md`, agregar filas a `registro/hallazgos.md`, crear el README del tema, `registro/rondas.md` y cola de verificación (cotizar con 5 proveedores argentinos; abrir los PDF de DORA y GitClear).
