# Seguridad de las apps entregadas

Última revisión: 2026-11-27

## Alcance

Riesgos de seguridad de las apps que se entregan al cliente cuando las escriben agentes de IA, y qué controles los reducen.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- El código generado por IA falla la revisión de seguridad en una parte importante de las tareas: Veracode (vendor) midió 62 % de aprobación en octubre de 2026, con el mejor modelo en 73 %. Las ediciones no son comparables. Clase E (SEG-001).
- La cadena de suministro es el riesgo con incidentes reales: LiteLLM sufrió dos compromisos en 2026. Los controles recomendados son lockfile con hash, digests de imagen, espejo con revisión, restringir la salida a internet y un período de espera para versiones nuevas. Clase P (SEG-004).
- Si la app incluye funciones con IA, los filtros de inyección de prompts no son una frontera de seguridad. Lo que tiene respaldo es reducir el daño posible: la regla de dos de Meta y permisos fuera del modelo. Clase E y S (SEG-006, SEG-007).
- Un análisis estático solo coincide con el criterio humano entre 61 % y 65 % de las veces. Se combina con revisión humana de lo crítico (SEG-009).
- Qué se le puede prometer al cliente: un conjunto fijo de controles ejecutados en cada entrega, con la evidencia adjunta. No se promete código libre de vulnerabilidades ni inmunidad a la inyección de prompts.

## Preguntas abiertas

- Eficacia de las pruebas dinámicas, de las listas de dependencias (SBOM) y de la revisión de infraestructura como código sobre código de agentes (SEG-010).
- Tasa propia de hallazgos por control y por modelo: se mide en las primeras entregas.

## Qué caduca y cuándo

E: con cada generación de modelos. P: al decidir.

## Fuentes

- [2026-11-27 · investigacion · seguridad-del-codigo-generado](fuentes/2026-11-27_investigacion_seguridad-del-codigo-generado.md) (F27, ronda 7). Temas relacionados: `pruebas-y-verificacion`, `proceso-y-arquitectura`, `auditoria-y-observabilidad`.
