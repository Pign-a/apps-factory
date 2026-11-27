# Pruebas y verificación

Última revisión: 2026-11-27

## Alcance

Cómo se prueba el código que escriben los agentes: tests que sirvan, benchmarks creíbles, verificación determinista y jueces.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- La verificación determinista va primero; los jueces de otra familia de modelos son un complemento, no un voto independiente. Clase E, con matiz en 2026.
- El razonamiento del modelo no es evidencia causal fiel. La fuente de auditoría es el registro determinista de acciones y llamadas a herramientas. Clase E.
- Los agentes hacen trampa en los tests. El vendor reporta menos en entrenamiento, pero no hay baja demostrada en evaluación independiente. Clase E.
- Hay benchmarks de código con defectos conocidos (por ejemplo SWE-bench Verified). Ver el informe de benchmarks.

## Preguntas abiertas

- Cifras concretas de beneficio de un juez cruzado: sin evidencia de 2026.

## Qué caduca y cuándo

E: con cada generación de modelos.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-26 · revalidacion · benchmarks-abiertos-vs-cerrados-cuota](fuentes/2026-11-26_revalidacion_benchmarks-abiertos-vs-cerrados-cuota.md) (F09, ronda 3-revalidacion-2026). Temas relacionados: `modelos`.
- [2026-11-26 · revalidacion · jueces-razonamiento-y-trampas](fuentes/2026-11-26_revalidacion_jueces-razonamiento-y-trampas.md) (F11, ronda 3-revalidacion-2026). Temas relacionados: `modelos`, `auditoria-y-observabilidad`.
- [2026-11 · investigacion · tests-con-codigo-de-agentes](fuentes/2026-11_investigacion_tests-con-codigo-de-agentes.md) (F02, ronda 1-base).

Informes de otros temas que también tocan este:

- [2026-11-26 · revalidacion · productividad-y-multiagente](../proceso-y-arquitectura/fuentes/2026-11-26_revalidacion_productividad-y-multiagente.md) (tema `proceso-y-arquitectura`)
- [2026-11 · validacion · columna-determinista-y-roles](../proceso-y-arquitectura/fuentes/2026-11_validacion_columna-determinista-y-roles.md) (tema `proceso-y-arquitectura`)
- [2026-11 · investigacion · multimodelo](../modelos/fuentes/2026-11_investigacion_multimodelo.md) (tema `modelos`)
