# Proceso y arquitectura

Última revisión: 2026-11-27

## Alcance

Cómo se organiza el trabajo de la fábrica: etapas, qué hace una persona y qué un agente, cuántos agentes, quién construye y quién verifica.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- El proceso es un flujo determinista con puertas, y la autonomía del agente vive dentro de cada paso (confirmado con matiz). Clase S.
- Un solo agente escribe por tarea, y quien construye no verifica ni aprueba. Clase S.
- No usar multiagente por defecto. La revalidación 2026 lo mantiene para escritura en paralelo y lo flexibiliza para roles de lectura y revisión. Clase E.
- El cuello de botella pasa de escribir código a validar y revisar. Clase E.
- La revalidación de 2026 no invirtió ninguna de las cinco conclusiones evaluadas: cuatro se matizaron y una cambió de forma (ver el informe).

## Preguntas abiertas

- Roles y matriz de permisos de los agentes: sin ronda de validación con fuentes.

## Qué caduca y cuándo

E: con cada generación de modelos.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-26 · revalidacion · productividad-y-multiagente](fuentes/2026-11-26_revalidacion_productividad-y-multiagente.md) (F10, ronda 3-revalidacion-2026). Temas relacionados: `pruebas-y-verificacion`.
- [2026-11 · investigacion · sdlc-con-ia](fuentes/2026-11_investigacion_sdlc-con-ia.md) (F01, ronda 1-base).
- [2026-11 · validacion · columna-determinista-y-roles](fuentes/2026-11_validacion_columna-determinista-y-roles.md) (F05, ronda 2-validacion). Temas relacionados: `pruebas-y-verificacion`.
