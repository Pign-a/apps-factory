# Contención de agentes

Última revisión: 2026-11-27

## Alcance

Cómo estar seguros de que un agente que desarrolla no se va por las ramas, no ejecuta comandos destructivos, no desarrolla features no pedidos y no cambia el trabajo de otros agentes.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- No hay un control que garantice los cuatro puntos. Es defensa en capas, y lo medido es poco: casi todo son guías de vendors sin medición de eficacia.
- Alcance y acciones fuera de lo pedido: un preprint con escenarios de prueba (~7.500 corridas) midió entre 5,4 % y 27,7 % de acciones fuera de alcance en marcos permisivos y entre 0,2 % y 4,5 % en uno que pide confirmación. Declarar el alcance explícitamente cambia el comportamiento (0 % a 17,1 % al quitarlo). Pesa más el marco que el modelo (CON-003).
- Comandos destructivos: las listas de comandos prohibidos no son un límite de seguridad según la propia documentación (CON-002). El aislamiento debe estar afuera del agente y fallar cerrado. Los escapes documentados no rompieron el sandbox: usaron lo que el agente dejó escrito para que otro componente lo ejecute (CON-001). Hay que tratar toda salida del agente como no confiable.
- Features no pedidos y colisión entre agentes: sin evidencia de eficacia medida para revisión del diff contra la especificación, límites de archivos, un escritor por tarea, worktrees, CODEOWNERS o cola de merge. Tampoco hay incidente real publicado (CON-005).
- Qué responder a un cliente: un agente por tarea en entorno aislado sin acceso a producción, credenciales con vencimiento, apply de infraestructura por una persona sobre un plan guardado y revisión del cambio contra lo pedido. No se promete que el agente no pueda equivocarse.

## Preguntas abiertas

- Resuelto en la ronda 8: un plan guardado de Terraform sí falla si el estado cambió, según el código fuente oficial (ver [liberacion-y-retiro](../liberacion-y-retiro/README.md), LIB-002). Sigue abierto si Azure tiene un equivalente.
- Eficacia de los controles de alcance y de colisión: medir desde las primeras pruebas propias (acciones fuera de alcance por tarea y tasa de rechazo de revisores).
- Deriva de objetivo y bucles: sin estudios específicos.

## Qué caduca y cuándo

E: con cada generación de modelos y de herramientas. P: al decidir.

## Fuentes

- [2026-11-27 · investigacion · contencion-de-agentes](fuentes/2026-11-27_investigacion_contencion-de-agentes.md) (F29, ronda 7). Temas relacionados: `proceso-y-arquitectura`, `pruebas-y-verificacion`, `auditoria-y-observabilidad`.

## Ronda 10: reglas con agentes en paralelo

- [2026-11-27 · investigacion · reglas-compartidas-con-agentes-en-paralelo](fuentes/2026-11-27_investigacion_reglas-compartidas-con-agentes-en-paralelo.md) (F41).
- **Las instrucciones guían, la configuración gestionada obliga:** los hooks fallan abiertos por defecto y los rulesets tienen lista de bypass (CON-007).
- **Un gateway** da control de acceso, tasa, costo y trazas, pero no decide por contenido: las reglas semánticas necesitan un motor propio (CON-009).
- **La interferencia real entre agentes paralelos parece rara,** y un mensaje con el contexto compartido la mitiga (CON-008). Sin evidencia de eficacia de CODEOWNERS, rulesets ni revisores de reglas (CON-010).
- **Diseño provisional por capas** (objetivo y especificación, instrucciones, configuración gestionada, puerta única con reglas deterministas, integración obligatoria, auditor independiente, telemetría y corte): respaldo mejor en las capas 3 y 4 para seguridad, y ninguna medición de eficacia para sostener objetivos. Detalle en el informe.
