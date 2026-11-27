# Consola de operación

Última revisión: 2026-11-27

## Alcance

Qué interfaz necesitan personas no desarrolladoras para operar, aprobar y auditar agentes: protocolos de interfaz, pantallas de aprobación y el analista de auditoría conversacional.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- A2UI 1.0, AG-UI 1.0 y MCP Apps son protocolos de interfaz maduros, pero ninguno documenta atar la aprobación a un hash del efecto: el contenido lo produce el agente o el servidor. Sirven como transporte opcional, no como pantalla de aprobación (OPE-001).
- No hay estudio controlado de qué mostrar en una aprobación. Las explicaciones del agente suben la aprobación sin subir la corrección: conviene mostrar hechos calculados por el sistema y, en lo irreversible, un paso que obligue a pensar (OPE-002).
- Ninguna consola leída muestra costo por entrega ni una cola de aprobación con hash: hay que construirlos sobre los datos propios (OPE-005).
- Un analista de auditoría de solo lectura casi nunca lo es en las herramientas existentes. Necesita herramientas de consulta fijas, una credencial realmente de solo lectura y cada respuesta con la consulta y los registros de origen (OPE-003). Los agentes aciertan poco en diagnóstico de causa raíz (OPE-004).
- Recomendación provisional del informe: construir la pantalla de aprobación como web convencional renderizada por el sistema desde el plan guardado (resumen y diff calculados, costo con tope, riesgo, hash en el registro, caducidad si el plan cambia), el tablero de costo por entrega y el analista; reutilizar Langfuse autoalojado para costo y latencia; esperar A2UI y MCP Apps; descartar Agent Inbox.

## Preguntas abiertas

- Qué diseño de pantalla de aprobación funciona con revisores profesionales: medirlo con los primeros operadores.
- Tasa de números inventados por el analista en preguntas simples de costo y estado.
- Evidencia sobre operadores no desarrolladores de sistemas de agentes.

## Qué caduca y cuándo

P: al decidir. E: con cada generación de modelos.

## Fuentes

- [2026-11-27 · investigacion · consola-a2ui-y-analista](fuentes/2026-11-27_investigacion_consola-a2ui-y-analista.md) (F38, ronda 9). Temas relacionados: `auditoria-y-observabilidad`, `proceso-y-arquitectura`.
