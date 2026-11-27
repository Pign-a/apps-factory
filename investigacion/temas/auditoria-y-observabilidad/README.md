# Auditoría y observabilidad

Última revisión: 2026-11-27

## Alcance

Qué se registra de cada llamada, cómo se guarda y cómo se consulta: puerta única, registro inmutable, OpenTelemetry, costo por llamada y por app.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- Una puerta única para modelos y herramientas, con salida a internet denegada. Clase S, con matiz.
- Registro append-only. Clase S, con matiz.
- OpenTelemetry GenAI está en estado de desarrollo y no es estable: se usa detrás de una capa propia de atributos. Clase P.
- El razonamiento del modelo no es auditable: la auditoría se apoya en acciones registradas. Clase E.
- El costo se mide por llamada, corrida y app, con topes duros. Confirmado, con evidencia débil en casos.

## Preguntas abiertas

- Respaldo de telemetría: Foundry o Langfuse.

## Qué caduca y cuándo

P: al decidir. E: con cada generación.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-26 · validacion · auditoria-observabilidad-costos](fuentes/2026-11-26_validacion_auditoria-observabilidad-costos.md) (F07, ronda 2-validacion). Temas relacionados: `economia-de-proyectos-ia`.

Informes de otros temas que también tocan este:

- [2026-11-26 · revalidacion · jueces-razonamiento-y-trampas](../pruebas-y-verificacion/fuentes/2026-11-26_revalidacion_jueces-razonamiento-y-trampas.md) (tema `pruebas-y-verificacion`)
- [2026-11 · validacion · stack-microsoft-y-construir-vs-integrar](../plataforma-microsoft/fuentes/2026-11_validacion_stack-microsoft-y-construir-vs-integrar.md) (tema `plataforma-microsoft`)

## Ronda 6: telemetría, licencias y privacidad

- [2026-11-27 · investigacion · telemetria-licencias-y-privacidad](fuentes/2026-11-27_investigacion_telemetria-licencias-y-privacidad.md) (F22).
- **Recomendación provisional:** emitir OpenTelemetry detrás de la capa propia de atributos hacia un colector que enmascare datos personales, con dos destinos: Langfuse autoalojado para análisis y costos, y almacenamiento inmutable para el registro de auditoría, porque ni Langfuse ni Foundry lo dan solos. Cambiaría si Langfuse cambia de licencia o Foundry sale de preview en contenido sensible. Helicone queda descartada.
- Agent 365 y Work IQ: ver AUD-005 y AUD-006 en el registro.

## Ronda 9: alternativas de telemetría y registro inmutable

- [2026-11-27 · investigacion · telemetria-alternativas-y-registro-inmutable](fuentes/2026-11-27_investigacion_telemetria-alternativas-y-registro-inmutable.md) (F37).
- Opik y OpenLIT (Apache-2.0, autoalojables) son alternativas a Langfuse; Datadog es caro y no se autoaloja; ninguna ofrece registro inmutable (AUD-008).
- Registro inmutable provisional: cuenta separada con otros administradores, almacenamiento con retención bloqueada, un digest firmado por hora que incluya el hash del anterior más un sello RFC 3161 diario, y copia de la cabeza a un tercero (AUD-009, AUD-010).
- Supresión de datos personales: cifrar el prompt con clave por titular y borrar la clave, sin evidencia de que se acepte en Argentina (AUD-011).
