---
id: F23
tipo: investigacion
tema: descubrimiento-de-casos-de-uso
temas_secundarios: [mercado-argentina]
fecha: 2026-11-27
ronda: 6-brechas
estado: sin-editar
---

# Casos de IA con resultados medidos en empresas medianas de Argentina y LatAm, y datos de precio y conversión de diagnósticos

> Nota de método. Leí la página completa de 14 notas o casos (Mercado, Cronista, iProfesional, Forbes Argentina, La Nación, Diario Financiero, Portafolio, TI Inside, Xataka Brasil, Distribution Strategy, EZContact, EITS, Pertama Partners, Greentecher) y 2 PDF (Simetrik/Puntored y las primeras páginas del inventario de EY). Los fragmentos y cifras de abajo salen de esas lecturas. La herramienta de lectura devuelve un resumen hecho por un modelo auxiliar, así que cualquier cifra hay que cotejarla antes de ponerla en un documento a un cliente.
> Dieron 403 y no los leí: IADB (Prometea), Gartner (abstract), ecosistemastartup.com (ARLOG), Wolters Kluwer, thelogisticsworld.com. El artículo de AWS sobre CNP Seguradora vino truncado. Lo que se dice de esas fuentes viene solo de resúmenes de buscador y va marcado como tal.
> No escribí nada en el repositorio. Falta registrar el informe, actualizar el registro de hallazgos, las rondas y la cola de verificación según el protocolo.

## Pregunta
¿Qué casos de IA o automatización con resultados medidos hay en empresas medianas de Argentina (y, si no alcanza, de LatAm y otras regiones) en los sectores prioritarios? ¿Qué dicen las fuentes sobre conversión de descubrimiento a proyecto y sobre duración y precio de un diagnóstico?

## Hallazgos

**Conclusión general (estado: confirmado-primaria sobre lo leído).** No encontré ningún caso de empresa mediana argentina con antes y después medido y fuente independiente. Los casos con números son de empresas grandes (Swiss Medical, ICBC), de proveedores que cuentan su propio producto, o anónimos. Ninguno publica costo de implementación. Solo hay duraciones en dos notas: unos 3 meses de desarrollo del caso de uso en Galicia Seguros y 9 semanas en el caso de EITS, contado por el propio proveedor. Ninguna nota nombra el modelo usado. La excepción es LISA, que dice "modelos de lenguaje de terceros". Clase D, tipo de dato autorreporte, calidad RD salvo donde se indica.

### Tabla de casos

Verificabilidad: V1 = la empresa nombrada o su vocero lo cuenta, con cifras; V2 = proveedor o nota de prensa con vocero del cliente; V3 = el proveedor cuenta su propio producto, o el cliente es anónimo; V4 = sin cifras antes y después.

| # | Empresa y tamaño | Proceso | Qué se midió (antes → después) | Implementación y costo | Quién cuenta y fecha | Verif. | Modelos actuales |
|---|---|---|---|---|---|---|---|
| 1 | Swiss Medical (AR). Grupo grande de salud; no es mediana | Cuentas a pagar: recepción, validación y registro de facturas | ~3 días → menos de 24 h. Volumen: más de 10.000 facturas/mes y más de 1.200 proveedores | No publicados | Vocero de Swiss Medical y Argontech (proveedor), vía Revista Mercado, 2026-06-23 | V2 | No. Captura inteligente integrada con SAP; sin modelo nombrado |
| 2 | ICBC Argentina (AR). Banco | Cuentas a pagar | Documentos en carpetas de error: ~50 % → menos del 10 % | No publicados | ICBC y Argontech, vía Mercado, 2026-03-31 | V2 | No |
| 3 | Ferretería industrial de Nuevo León (MX). Anónima, más de 30 años, tamaño no informado | Cotización por WhatsApp con agente conectado al ERP | Tiempo medio de cotización: 138 min → 33 min. Cotizaciones en menos de 10 min: 12 % → 51 %. Muestras: 355 cotizaciones manuales (90 clientes) contra 72 con el agente (52 clientes), agosto y septiembre de 2026 | No publicados | EZContact, que vende el agente, 2026-10-06 | V3 | Agente con servidor MCP; modelo no especificado |
| 4 | Distribuidor de autopartes (3 países de LatAm). Anónimo por NDA, 11 vendedores, ~12.000 SKUs | Cotización con VIN y catálogo | Tiempo a cotización: 14 → 4 min. Cotizaciones sin humano: 0 % → 67 %. Errores de pedido: 6,3 % → 3,9 %. Medido al mes 4 | 9 semanas. Costo no publicado. El payback de 5,2 meses es proyectado | Efficiency IT Services (EITS), el proveedor, 2026-06 | V3 | No especificado |
| 5 | LISA Insurtech (CL), con GNP (MX) y La Segunda (AR) como clientes | Liquidación de siniestros: lectura de documentos y reglas de póliza | Un siniestro que "podía demorar semanas" → unos 5 min. Unos 6.000 siniestros/día en Chile. Sin línea base cuantificada | No publicados | La propia LISA, vía Diario Financiero, 2025-05-06 | V3 | Sí en parte: dice usar LLM de terceros |
| 6 | La Caja (AR). Aseguradora | Contact center: pedidos de documentación | 30 % de las llamadas eran pedidos de documentación y se automatizaron: "bajamos un 30 % de la carga" | "Primeros pasos hace casi seis años"; costo no publicado | Director de Tecnología de La Caja, vía Cronista, 2025-09-01 | V1 | Parcial. Empezó con IBM Watson, luego "Letizia"; sin modelo nombrado |
| 7 | Devlyn (MX). Ópticas, más de 400 sucursales | Atención por WhatsApp con agente de IA | Abandono: ~61 % → ~30 %. Conversaciones bien atendidas: ~1.950 → 3.500/mes sin sumar personal. Mensajes de malentendido: 33 % → 0 % | No publicados | Columna de un integrador (Ecosistemas Global) sobre un evento; el caso lo presentó WiseCX. Mercado, 2026-10-21 | V3 | No especificado |
| 8 | Puntored (CO). Pagos, más de 618 M de transacciones/año; no es mediana | Conciliación | Hasta 5 días → minutos. No es cierre contable | No publicados | Simetrik, el proveedor (PDF), 2026-07 | V3 | No |
| 9 | Grupo Fleury (BR). Grande. Solinftec: tamaño no informado | Fleury: cálculo de costos de proyectos de expansión. Solinftec: consolidación de datos de proyectos | Fleury: 7 a 14 días → ~2 min con revisión humana. Solinftec: ~40 h/mes → ~8 h/mes | No publicados | Las propias empresas, en un evento de monday.com; Xataka Brasil, 2026-11-10 | V2 | Con agentes, modelo no informado |
| 10 | San Cristóbal Seguros (AR). Grande | Detección de fraude | Resolución en 24 a 48 h contra más de 30 días en algunos agentes externos. Más de 20.000 casos/año | Modelo aplicado desde hace más de 3 años; costo no publicado | Voceros de San Cristóbal, iProfesional, 2020-10-09 | V1 | No. Es vieja (V): anterior a los modelos actuales |
| 11 | Prometea, Ministerio Público Fiscal de CABA (sector público) | Dictámenes y pliegos | Pliego: 90 min → 1 min. Amparos habitacionales: 160 o 167 días → 38. Las dos fuentes difieren | Sistema de 2017 | Informe del BID, no leído (403). Resumen de buscador | V4 | No. Es vieja (V) |
| 12 | New Castle Building Products (EE. UU.). Distribuidor familiar, 24 sucursales | Planificación de rutas | −25.000 millas de flota por año. Sin combustible, costo ni línea base | No publicados | Anuncio conjunto con Descartes, el vendor, Distribution Strategy, 2026-06-10 | V3 | No |

Sin cifras antes y después (V4), descartados como casos medidos:
- **Galicia Seguros ("Laia"):** el 30 % de las consultas del contact center eran de cobertura. La nota es de 2024-06-12 y no informa resultados; la liquidación de siniestros estaba prevista "a fin de año".
- **La Segunda:** denuncia por WhatsApp, de "días" a "minutos", sin cifras.
- **Yusen Logistics Argentina:** telemetría y IA en cabina. El costo logístico subió 22,2 % en el primer semestre de 2026 según el índice CEDOL-UTN, pero no hay ahorro medido.
- **Charles Centro Oftalmológico (CABA):** fundado en 1998 y con unos 300 empleados, es la única empresa mediana argentina del lote. Cargó facturas de proveedores con IA y automatizó el primer contacto por WhatsApp, pero dice solo "horas de carga manual" (Forbes Argentina, 2026-11-02).
- **Xubio:** reconocimiento de comprobantes en producción, sin cifras.
- **ACA, Baufest/frutas (nota de 2021), Marval:** sin cifras o sin fuente leída.
- **Mercado Libre, Ualá, Despegar:** cifras puntuales sin línea base y son empresas grandes (La Nación, 2026-04-06). Ualá: 92 % de respuestas correctas. Despegar: 80 % de las interacciones resueltas sin derivar.

**Descartado (no citar).** El blog de Greentecher (2026-07-13) presenta "Aura Seguros: de 72 h a menos de 15 min" y otros dos casos. La propia página los rotula "resultados proyectados a 2026", no cita fuente, marca una cita como "ficticia" y vende un diplomado. Estado: descartado.

**Benchmarks, no son casos.**
- ARLOG: las cifras de −15 % de costos logísticos, −35 % de inventarios y +65 % de nivel de servicio salen de un resumen de buscador. Aparentemente las cita ecosistemastartup.com como "estudio internacional" presentado en el encuentro de ARLOG. No leí la nota (403) y no se identificó el estudio. No citar.
- EY México, "100 casos rentables de IA en LatAm" (enero de 2026): leí las primeras páginas. Es un inventario de tipos de uso con "beneficios" genéricos, sin empresas nombradas. Es de una consultora que ofrece el servicio. Clase D, RD. No es evidencia de resultados.
- Ardent Partners (costo por factura de ~USD 9,40 en promedio contra ~2,78 en las mejores; 9,2 contra 3,1 días): solo vi resúmenes de buscador y de terceros, que se contradicen entre sí. No leído.

### Diagnóstico de IA: duración, precio y conversión
- **Afirmación:** un diagnóstico para una empresa de 100 a 1.000 empleados cuesta SGD 40.000 a 85.000 y dura 3 a 5 semanas. Para menos de 100 empleados, SGD 15.000 a 35.000 y 2 a 3 semanas.
- **Estado:** confirmado-primaria (la fuente se leyó). **Fuente:** pertamapartners.com/insights/ai-readiness-audit-pricing. **Fecha:** publicado 2026-02-08, actualizado 2026-06-17. **Quién:** Pertama Partners, que vende ese diagnóstico (vendor). Es Sudeste Asiático, no LatAm. **Clase:** P. **Calidad:** RD, precio de lista. Las probabilidades de éxito del artículo (35 % sin diagnóstico contra 75 % con diagnóstico) vienen de un modelo hipotético, no de observaciones.
- Resúmenes de buscador de blogs de vendors, sin leer: USD 5.000 a 15.000 en 2 a 3 semanas; USD 25.000 a 75.000 en 4 a 6 semanas con una boutique; USD 150.000 a 500.000 en 8 a 16 semanas con consultoras grandes.
- **LatAm:** sin evidencia. No encontré ningún precio o duración publicados de un diagnóstico para medianas empresas de la región.
- **Conversión de descubrimiento a proyecto:** sin evidencia. No hay una tasa publicada. Pertama ofrece 20 a 30 % de descuento a quien siga con implementación, que es un incentivo y no una tasa. Un abstract de Gartner (resumen de buscador; la página dio 403) dice que los proveedores sobreofrecen talleres de ideación "que no se convierten en ejecución financiada", sin porcentaje.

## Procesos de negocio según respaldo

| Proceso | Casos con números (leídos) | Calidad del respaldo |
|---|---|---|
| Cotización (distribuidores) | 2 (#3, #4) | Anónimos y de proveedores. Miden tiempo, no ventas. El #3 es el mejor diseñado: n, distribuciones y límites declarados |
| Cuentas a pagar y extracción de documentos | 2 en Argentina (#1, #2) | Empresas grandes, nombradas, con vocero del cliente. Las dos las cuenta el proveedor local (Argontech). Falta una mediana con cifras |
| Atención, reclamos y WhatsApp | 3 con números (#6, #7, #9 parcial) más Ualá y Despegar | Es el proceso con más casos, pero casi todos son de empresas grandes y autorreportados |
| Liquidación de siniestros | 1 con cifra (#5) | Vendor, sin línea base. Galicia y La Segunda sin resultados |
| Conciliación | 1 (#8) | Vendor. Los otros casos de Simetrik que aparecieron no traen números en lo que vi |
| Planificación de rutas | 1 fuera de la región (#12) | Vendor, sin costo. Ninguno en Argentina |
| Detección de fraude | 1 (#10) | Vieja, de 2020 |

## Lo que no se pudo verificar
- Los 403 y el artículo de CNP Seguradora (ver nota de método).
- Resúmenes de buscador sin leer: Descartes/Silver Eagle (8 a 10 % de millas planificadas), Locus (−37 % de combustible), Cerro Verde (+6,5 % de producción de cobre, minera grande) y la cifra de pago de siniestros en menos de una hora que un directivo de la Cámara Insurtech atribuye a una IA sin nombrar la aseguradora.
- Los criterios de Prometea (muestra, período, línea base).
- Ningún caso confirma uso de modelos actuales con modelo nombrado.

## Cierre: por dónde empezar y qué no tiene evidencia

**Con más respaldo (todavía débil):**
1. **Cotización.** Es el proceso que mejor encaja con una distribuidora mediana: dos casos con números recientes y una medición bien diseñada. La limitación es que mide tiempo de respuesta y no ventas, y los autores del #3 lo admiten.
2. **Cuentas a pagar y extracción de documentos.** Hay dos casos nombrados en Argentina con números de 2026 y un benchmark de industria. Falta un caso de empresa mediana.
3. **Atención por WhatsApp.** Es el que más casos tiene, pero la evidencia viene de empresas grandes. Ya figuraba como medible en la investigación anterior.

**Sin evidencia útil en lo buscado:** manufactura (ni un caso con cifras en Argentina, México o Colombia), agro y agroindustria, retail con pronóstico de demanda, estudios contables y legales, minería para empresas medianas, y sector público con modelos actuales. También logística en Argentina y salud administrativa fuera de Swiss Medical. En el caso de Avendian (hospital colombiano, la estancia bajó de 6,2 a 4,7 días), la cifra es de un solo hospital y la cuenta el vendor; además es analítica predictiva, no un proceso administrativo.

**Hipótesis a probar.**
- Contactar a Charles Centro Oftalmológico, la única mediana argentina identificada, para pedir sus números de carga de facturas.
- Pedir a Argontech las duraciones y costos de implementación, que ninguna nota publica.
- Para el diagnóstico, no hay precio local de referencia: toda cotización inicial se apoyaría en precios de lista de vendors de otras regiones.
- La conversión de diagnóstico a proyecto solo se va a conocer midiendo los primeros clientes propios.
