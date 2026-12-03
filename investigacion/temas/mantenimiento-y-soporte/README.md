# Mantenimiento y soporte

Última revisión: 2026-11-27

## Alcance

Qué pasa después de entregar una app escrita por agentes: mantenibilidad, cobro recurrente, SLA, quién arregla qué, retiro de modelos y costo recurrente de la IA.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- Hay señales observacionales de deuda en código asistido por IA: más complejidad y advertencias de análisis estático (Cursor, 806 repositorios), peor estabilidad de entrega (DORA 2025) y una tasa de merge 24 puntos menor a la que sugiere el grader de SWE-bench (METR). Ninguna mide apps a medida de medianas con gobierno humano (MAN-001 a MAN-004).
- Los proveedores publican mantenimiento de 5 % a 40 % anual del costo de construcción, sin fuente independiente. Conviene cotizar por alcance, no por porcentaje (MAN-005).
- El único SLA argentino leído promete inicio de diagnóstico, no resolución ni disponibilidad. Conviene prometer respuesta y proceso, no un número que no se controla (MAN-006).
- Los modelos se retiran: Anthropic avisa al menos 60 días antes y OpenAI al menos 6 meses. Una app con IA necesita al menos una migración de modelo por año, con un conjunto de pruebas propio (MAN-007).
- La inferencia se traslada al cliente como línea aparte, y ningún margen tiene respaldo (MAN-009).
- Sin evidencia: tiempo de corrección, tasa de defectos en producción, costo de mantenimiento frente a código humano, y qué se promete al retirar una app (MAN-008).

## Preguntas abiertas

- Quién arregla qué cuando la app la escribió un agente: solo hay prescripción de estudios jurídicos.
- Retiro de apps.
- Medir desde las primeras pruebas propias los indicadores DORA y el tiempo de corrección.

## Qué caduca y cuándo

E: con cada generación de modelos. P: fechas de retiro de modelos, al contratar.

## Fuentes

- [2026-11-27 · investigacion · mantenimiento-y-soporte](fuentes/2026-11-27_investigacion_mantenimiento-y-soporte.md) (F32, ronda 7). Temas relacionados: `economia-de-proyectos-ia`, `proceso-y-arquitectura`, `legal-y-contractual`.
