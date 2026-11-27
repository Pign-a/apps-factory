---
id: F30
tipo: investigacion
tema: competencia-y-ofertas
temas_secundarios: [descubrimiento-de-casos-de-uso, economia-de-proyectos-ia]
fecha: 2026-11-27
ronda: 7-proceso-completo
estado: sin-editar
---

# Cuándo conviene una app a medida frente a las alternativas, y cómo posicionar mejora de procesos sin depender de la IA

> Nota de método: leí PROTOCOLO, plantilla, registro y los dos README. Las páginas de precios de Microsoft (Power Apps es-ar y en-us, Power Automate, Copilot Studio), Microsoft Learn (medidores de pago por uso, guías de decisión), la nota de prensa de Futurum, el PDF de Bruhn et al. (JPE 2018), J-PAL y BID Invest se abrieron. Gartner (nota 2022 y artículos "When Not to Use GenAI"), el Marketplace de Globant y el de JourneyTEAM dieron 403: lo que digo de ellos viene de resúmenes de buscador y está marcado. El blog del BID dio 503. No guardé nada en el repositorio.

## Pregunta
Cuándo elegir app a medida, ERP, SaaS, low-code, RPA o planilla para una mediana de Argentina/LatAm. Cuánto cuestan las herramientas de Microsoft. Qué retorno hay sin IA. Cómo venden las fábricas. Cómo decidir "con IA o sin IA".

## Hallazgos

**Pregunta 2: precios de Microsoft (lo más sólido de esta ronda)**

- **H1 Power Apps.** Premium USD 20 por usuario por mes, pago anual (USD 12 con mínimo de 2.000 licencias, vía ventas). Developer gratis. Dataverse USD 40 por GB por mes. Pago por uso: USD 10 por usuario activo por app por mes (Learn, medidores, ms.date 2026-10-14); Dataverse por uso USD 48 por GB. El plan "por app" (USD 5 por usuario por app) figura solo en el FAQ de Learn, sin fecha leída, y no aparece en las páginas de producto: **parcial**. Fragmento: "$10 per active user/app/month".
Fuente: microsoft.com/es-ar/power-platform/products/power-apps/pricing; learn.microsoft.com/en-us/power-platform/admin/pay-as-you-go-meters. Clase P. Calidad RS, vendor, precio de lista. Estado: confirmado-primaria. La página es-ar está en USD y sin impuestos, y dice que los precios son "solo para fines de marketing". Impuestos en Argentina sin confirmar (ARG-006, ARG-007).
- **H2 Power Automate.** Premium USD 15 por usuario por mes. Process USD 150 por bot por mes. Hosted Process USD 215 por bot por mes. Process Mining USD 5.000 por tenant por mes, solo como add-on de Premium. Pago por uso: USD 0,60 por ejecución en la nube o asistida y USD 3,00 por ejecución desatendida; los flujos con conectores estándar no se cobran. Fuente: microsoft.com/en-us/power-platform/products/power-automate/pricing; Learn, medidores. Clase P, RS, vendor. Confirmado-primaria.
- **H3 Copilot Studio.** Pack tenant de 25.000 Copilot Credits por USD 200 por mes (el plazo de facturación no figura en la página leída). Pago por uso: USD 0,01 por credit, de lo que sale que el pack equivale a USD 0,008 por credit (cálculo propio). Tarifas: respuesta clásica 1 credit, generativa 2, acción de agente 5, 100 acciones de agent flow 13. Sin pago por uso, el agente se bloquea al 125 % del pack. El ejemplo oficial de soporte (900 clientes por día) da 7.200 credits por día, unos USD 72 por día a tarifa de pago por uso (cálculo propio). Prepago de un año: descuentos de 5 % a 20 % según volumen. Fuente: microsoft.com/en-us/microsoft-copilot/microsoft-copilot-studio; Learn, requirements-messages-management; microsoft.com/licensing/guidance/CopilotCreditsGuide. Clase P, RS, vendor. Confirmado-primaria.
- **Implicancia (H1 a H3).** Power Apps y Power Automate son las piezas de mejora de procesos sin IA; Copilot Studio es consumo de IA y no hace falta para ese ofrecimiento. Matiza la sugerencia previa de "empezar por Copilot y Copilot Studio": solo vale si el caso necesita un agente. Ejemplo de cálculo propio: 50 usuarios en Premium cuestan USD 12.000 al año; con pago por uso, hasta USD 6.000 si todos abren la app todos los meses. El costo de construir va aparte. Microsoft sostiene en Learn que comparar la licencia con el costo inicial del código tradicional es una trampa; es afirmación de vendor.

**Pregunta 1: cuándo se elige cada alternativa**

- **H4 Futurum (1H 2026).** 56,0 % de los decisores prefiere construir la mayoría de las aplicaciones en casa y comprar solo donde hace falta (56,6 % en 2H 2025). Además, 53,3 % dice que 20 % a 40 % de su personal no TI usa herramientas no-code o low-code. n=830, global, sin financiador declarado; nota de prensa del 2026-06-17. Fuente: futurumgroup.com/press-release/enterprises-maintain-56-build-in-house-preference-despite-saas-strengths/. Clase D, RS, autorreporte; no distingue mediana ni LatAm ni qué cuenta como "construir". Confirmado-primaria (nota de prensa, no el informe).
- **H5 Retool, informe Build vs Buy 2026.** 35 % reemplazó al menos un SaaS con una herramienta propia y 78 % piensa construir más. Reemplazados con más frecuencia: automatizaciones (35 %), herramientas administrativas (33 %). 60 % creó herramientas fuera del control de TI. n=817 "builders", publicado como contenido patrocinado en VentureBeat (2026-04-16). Retool vende plataforma de construcción: **no citable como evidencia fuerte**. Clase D, RD, vendor. Confirmado-primaria.
- **H6 Gartner sobre low-code.** La predicción de 2022 (80 % de los usuarios de low-code fuera de TI en 2026) y el tamaño de mercado vienen de un resumen de buscador de la nota de prensa; la URL dio 403. Los informes de 2026 solo tienen resúmenes públicos. Clase D, V, predicción. Estado: no-verificable por lectura. No citable.
- **H7 Costo total y fracaso: no hay evidencia independiente de TCO entre a medida y comprar.** Las cifras que aparecieron son de vendors o no verificables: "67 % de fallas según Forrester" (opinión de CIO.com, sin confirmar), "71 % abandona" (Exclaimer, vendor), Standish (la definición de éxito cambió en 2015; solo se compara el tamaño del proyecto, no el de la empresa). Lo sólido es estructural: ECO-022 (Flyvbjerger et al., 5.392 proyectos de TI, sobrecostos con cola gruesa) y el sesgo de ECO-003, que mide IA y no es estadística. Stack Overflow 2025: no hay preguntas sobre low-code ni sobre construir contra comprar (según resúmenes). Estado: sin-evidencia. Clase S/D.
- **H8 Planillas.** Panko, revisión de auditorías de campo (1995 a 2004): 94 % de 88 planillas operativas tenía al menos un error; tasa media de error por celda 5,2 %. Fuente: papers de Panko en arXiv, leídos solo en resumen de buscador. Clase D/S, V, medición. Confirmado-secundaria. Respalda la planilla como riesgo, no que a medida sea mejor.
- **H9 RPA.** "30 % a 50 % de los primeros proyectos fracasa" (EY) y "4 % escaló" (Deloitte 2018) llegan por Pega, CIO y vendors. Clase D, V. Confirmado-secundaria; no citable. Los resúmenes mencionan deuda técnica cuando cambia el sistema de terceros (Gartner 2019, sin leer).

**Pregunta 3: retorno sin IA**

- **H10 Bruhn, Karlan y Schoar (JPE 2018).** Ensayo aleatorio con 432 pymes de Puebla, México: un año de consultoría de gestión subió la productividad total y el retorno sobre activos; empleados y masa salarial subieron cerca de 50 % hasta cinco años después. Mejoraron sobre todo marketing, contabilidad y planificación. Fragmento: "positive impact of access to 1 year of management consulting services". Fuente: PDF leído (gwern.net/doc/economics/2018-bruhn.pdf). Clase D, RS dentro de su tipo, medición. Confirmado-primaria. Es consultoría de gestión, no software.
- **H11 J-PAL (2019-12).** Productividad al alza en cuatro de cinco países; Colombia sin ganancia significativa; la demanda de estos servicios fue baja; no reporta costos. Fuente: povertyactionlab.org/policy-insight/supporting-firm-growth-through-consulting-and-business-training. Clase D, V para modelos pero estructural, síntesis. Confirmado-primaria.
- **H12 Digitalización.** OECD 2019 (resumen de buscador): las ganancias son mayores en manufactura y tareas rutinarias, y dependen de capacidades y reorganización complementarias. OECD Balcanes: ERP en 29 % de medianas, 16 % de pequeñas, 4 % de micro (no es LatAm). BID Invest El Salvador (2024-07-25, leído): 79 % de las pymes subió ventas entre 5 % y 50 % (por entrevistas) y 85 % bajó costos (método sin explicar); incluye una plataforma con IA, sin grupo de control. **No citable.**
- **H13 Resultado.** No encontré estudio causal de ERP, CRM o centralización de datos en pymes de LatAm, ni caso argentino con antes y después y fuente independiente. Refuerza DSC-002. Estado: sin-evidencia.

**Pregunta 4: cómo venden y cuánto**

- **H14 Rangos publicados (Develop Argentina, boutique local, 2026-03-24 y 2026-07-01, sin citar fuentes, vende software a medida).** A medida básico (1 o 2 módulos) USD 8.000 a 20.000; intermedio (3 a 5 módulos) USD 20.000 a 50.000; completo "equivalente a ERP" USD 50.000 a 150.000; mantenimiento USD 500 a 2.000 por mes; 2 a 8 meses. Implementación de ERP USD 3.000 a 30.000. Hora de personalización USD 50 a 150. Clase D, RD, autorreporte con conflicto de interés. Confirmado-primaria como lista de precios; **no como benchmark**.
- **H15 Clutch Argentina (2026-11-27).** Tarifas listadas de USD 25 a 49 y de USD 50 a 99 por hora; mínimos de proyecto de USD 5.000 a USD 50.000 o más. La página no aclara si es autorreporte y Clutch cobra por ubicaciones. Clase D, RD. Confirmado-primaria; solo orientativo.
- **H16 Globant, Softtek, boutiques.** Sin paquete, precio fijo ni oferta para medianas publicados. Globant lista una "evaluación de 2 meses" en el Marketplace de Microsoft, sin precio (403; resumen de buscador). JourneyTEAM (EE. UU.) lista Power Apps a USD 9.500 por app (403; resumen de buscador). Strategy 365 y otros no muestran montos. Reusar COM-001 (73 % tiempo y materiales; 82 % prefiere híbrido) y DSC-005 (diagnóstico de IA, Sudeste Asiático). Estado: sin-evidencia para medianas de LatAm.

**Pregunta 5: con IA o sin IA**

- **H17 Criterios.** Microsoft Learn (marco de adopción de agentes y guía de Copilot Studio, leídos por extractos): usar automatización tradicional cuando la tarea es estructurada y predecible (ejemplo: ruteo de facturas por código de proveedor); usar un paso de IA cuando la lógica no se puede escribir como regla o escribir las reglas cuesta demasiado; elegir flujo cuando hay aprobaciones, cumplimiento o ruta predecible. Anthropic (2024-12-19): buscar la solución más simple posible, lo que "might mean not building agentic systems at all". Gartner tiene un marco de agentes de IA contra automatización (jun-2025) cuyo contenido no pude leer. Clase S, calidad RS, prescripción de vendors; ambos venden IA y aun así recomiendan lo determinista. **No hay estudio empírico independiente de esa decisión.** Confirmado-primaria (Anthropic); confirmado-secundaria (Learn, extractos).

## Lo que no se pudo verificar
- Informes de Gartner y Forrester (403, paywall o solo resumen); cifra de Forrester de 67 %.
- Precio por app de Power Apps y plazo de facturación del pack de Copilot Studio.
- ARS, impuestos y percepciones al contratar Microsoft desde Argentina.
- Precios de JourneyTEAM y Globant (403), y Panko y OECD (solo resumen de buscador).
- Nota del BID sobre evaluaciones rigurosas (503).
- Cualquier TCO independiente, caso medido en mediana argentina, o paquete de medianas de Globant y Softtek.

## Hipótesis a probar
1. Una oferta de proceso sin IA se sostiene en estructura y no en evidencia: los datos causales son de consultoría de gestión (H10, H11), no de software.
2. Antes de la app a medida, medir línea base y contrastar con una planilla o con un módulo existente, porque no hay TCO publicado.
3. Los rangos de H14 sirven como ancla de conversación, no como precio.

## Propuesta provisional (no validada)
- **App a medida:** el proceso es ventaja competitiva o ninguna herramienta lo cubre; hay dueño con nombre y línea base medida; el volumen justifica 2 a 8 meses y mantenimiento mensual. Orden de magnitud de H14: USD 8.000 a 50.000 más mantenimiento.
- **Low-code o ERP:** el proceso es estándar (compras, stock, contabilidad) o el cliente ya tiene Microsoft 365 o un ERP con módulos: configurar Power Apps y Power Automate (USD 20 por usuario por mes) o activar el módulo, y cobrar solo la implementación. Si el volumen es bajo o variable, comparar el pago por uso.
- **No ofrecer nada:** sin dueño, sin línea base, datos inaccesibles, volumen bajo, o éxito definido como "usar IA". También si una planilla con controles resuelve el caso.

## Pendientes para el registro
Agregar H1 a H3 (P) con fecha de revalidación "al decidir"; H4 (D) con atribución; H10 y H11 como adyacentes (S/D); H7, H13 y H16 como sin-evidencia; H5, H6, H9 y H12 como no citables. Verificar con persona: precio por app, ARS e impuestos, y pedir 3 presupuestos con alcance escrito.
