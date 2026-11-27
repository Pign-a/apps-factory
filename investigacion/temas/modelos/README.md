# Modelos

Última revisión: 2026-11-27

## Alcance

Qué modelos y familias conviene usar, cuotas, regiones, ciclo de vida de los modelos y cómo probarlos.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- La fábrica no depende de una sola familia de modelos. Se accede por una puerta única y se prueba cada par modelo y tarea.
- La cuota por suscripción y la disponibilidad por región condicionan la elección. Ver el informe de benchmarks, abiertos y cuota.

## Preguntas abiertas

- Qué modelos entran por tarea: se decide midiendo, no con esta investigación.

## Qué caduca y cuándo

E y P: con cada generación y al decidir.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11 · investigacion · multimodelo](fuentes/2026-11_investigacion_multimodelo.md) (F03, ronda 1-base). Temas relacionados: `pruebas-y-verificacion`.

Informes de otros temas que también tocan este:

- [2026-11-26 · revalidacion · benchmarks-abiertos-vs-cerrados-cuota](../pruebas-y-verificacion/fuentes/2026-11-26_revalidacion_benchmarks-abiertos-vs-cerrados-cuota.md) (tema `pruebas-y-verificacion`)
- [2026-11-26 · revalidacion · jueces-razonamiento-y-trampas](../pruebas-y-verificacion/fuentes/2026-11-26_revalidacion_jueces-razonamiento-y-trampas.md) (tema `pruebas-y-verificacion`)

## Ronda 9: evaluación propia y rotación

- [2026-11-27 · investigacion · evaluacion-propia-y-rotacion-de-modelos](fuentes/2026-11-27_investigacion_evaluacion-propia-y-rotacion-de-modelos.md) (F36).
- Empezar con 20 a 50 tareas de fallas reales, con verificación determinista primero (MOD-001). No hay medición de que los benchmarks públicos predigan el desempeño en tareas propias (MOD-002).
- Una corrida no alcanza: el pass@1 varía de 2,2 a 6,0 puntos y mejoras de 2 a 3 puntos pueden ser ruido (MOD-005). La unidad a evaluar es la tupla modelo, arnés, host y parámetros.
- Un juez LLM consistente no es válido: los límites de acción se verifican con reglas (MOD-006).
- El router de Foundry no publica cifras de ahorro y una evaluación independiente no halló que los routers superen un baseline simple (MOD-003). Provisional: tabla estática de tarea a modelo.
- Rotación en seis fases con línea base, shadow, salida escalonada y retroceso de unos 30 días; fijar el ID del modelo (MOD-004, MOD-007). El informe incluye un diseño mínimo provisional del conjunto y del proceso de rotación.

## Ronda 11: español rioplatense y regiones

- [2026-11-27 · investigacion · espanol-rioplatense-y-regiones](fuentes/2026-11-27_investigacion_espanol-rioplatense-y-regiones.md) (F47).
- **Español:** la brecha inglés-español en un benchmark traducido es de 0 a 2 puntos, pero lo local pesa más que el idioma; en español argentino no hay medición con modelos de 2026 (MOD-008, MOD-009, MOD-010).
- **Regiones:** Claude no corre en Brasil ni en Sudamérica. En Azure solo en EE. UU. y Suecia, y ningún proveedor ofrece residencia de datos en Latinoamérica (MOD-011, MOD-012). El único procesamiento demostrable en Sudamérica es un modelo abierto en Bedrock sa-east-1. Un cliente que exija datos en Argentina o Latinoamérica no se puede cumplir con modelos frontier.
- **Cuotas:** una suscripción de pago por uso de Claude en Foundry tiene 40 solicitudes por minuto; hay que pedir aumento desde el principio o usar un acuerdo Enterprise (MOD-013).
- **Latencia:** sin medición desde Buenos Aires; Microsoft publica 118 ms desde Brazil South hasta East US (MOD-014).
- **A medir con tareas argentinas propias:** voseo, citas de normas y organismos, extracción de comprobantes con validadores deterministas, redacción con revisión ciega, y latencia y cuota reales.
