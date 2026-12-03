# Economía de proyectos de IA

Última revisión: 2026-11-27

## Alcance

Cuánto cuestan los proyectos de IA, cuándo se recuperan, cuántos fracasan y cómo cotizar sin prometer de más.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- No se promete una cifra global de retorno: se promete un caso medido con línea base acordada. Clase S.
- Las cifras de fracaso y retorno tienen correcciones de encuadre importantes (ver registro, ECO-001 a ECO-015). Varias son predicciones o autorreportes.
- Se cotizan rangos con tres escenarios y supuestos, y se separa el costo de construcción del costo recurrente de inferencia. Clase S.
- Gartner pronostica que el costo de inferencia por flujo agéntico sube más de 5×, aunque baje el precio por token. Es un pronóstico de analista.
- Los rangos de costo por etapa publicados son de agencias que venden el servicio. No hay rangos independientes.

## Preguntas abiertas

- Rangos de costo por etapa independientes de vendors.
- Proporción de esfuerzo en datos e integración.

## Qué caduca y cuándo

D: al citar. E: con cada generación de modelos.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-27 · investigacion · costos-retorno-y-cotizacion](fuentes/2026-11-27_investigacion_costos-retorno-y-cotizacion.md) (F15, ronda 4-mercado). Temas relacionados: `mercado-argentina`.
- [2026-11-27 · verificacion · fracaso-y-retorno](fuentes/2026-11-27_verificacion_fracaso-y-retorno.md) (F17, ronda 5-verificacion). Temas relacionados: `descubrimiento-de-casos-de-uso`.
- [2026-11-27 · verificacion · economia-y-productividad](fuentes/2026-11-27_verificacion_economia-y-productividad.md) (F20, ronda 5-verificacion). Temas relacionados: `captacion-y-go-to-market`.

Informes de otros temas que también tocan este:

- [2026-11-26 · validacion · auditoria-observabilidad-costos](../auditoria-y-observabilidad/fuentes/2026-11-26_validacion_auditoria-observabilidad-costos.md) (tema `auditoria-y-observabilidad`)

## Ronda 9: costo real de construir con agentes

- [2026-11-27 · investigacion · costo-real-de-construir-con-agentes](fuentes/2026-11-27_investigacion_costo-real-de-construir-con-agentes.md) (F39).
- El costo de generación va de unos dólares a unas decenas por tarea o app MVP y hasta USD 122 con equipos de agentes (COS-009). Lo impulsan los tokens de entrada, no los de salida (COS-003). No hay rango defendible del costo total por entrega con revisión y despliegue (COS-010).
- La fábrica debe medir por su cuenta tokens por tipo, intentos descartados, minutos de revisión, tasa de aceptación sin cambios y varianza entre corridas.

## Ronda 12: fuentes originales

- [2026-12-03 · verificacion · fuentes-originales-mit-gartner-mckinsey-bid-pwc](fuentes/2026-12-03_verificacion_fuentes-originales-mit-gartner-mckinsey-bid-pwc.md) (F50).
- MIT leído en reproducción: el 5 % es una cascada de herramientas empresariales; los chatbots genéricos llegan a ~40 % (ECO-030).
- McKinsey: el 40 % de escala de agentes es solo de empresas de más de USD 1.000 M; Gartner 22 % con definición compuesta; Humlum y Vestergaard citables desde el original (ECO-031).
- BID 80 / 23 / 6 sigue no verificable: no usar. PwC Argentina solo vía medios (ECO-032).
