---
id: F38
tipo: investigacion
tema: consola-de-operacion
temas_secundarios: [auditoria-y-observabilidad, proceso-y-arquitectura]
fecha: 2026-11-27
ronda: 9-proceso-completo
estado: sin-editar
---

# Consola de operación para personas no desarrolladoras: protocolos de interfaz, pantallas de aprobación, analista de auditoría

> Nota de método: leí PROTOCOLO, plantilla, hallazgos.md (173 líneas) y los dos README. No repito PRO-001, PRO-005, PRO-006, LIB-002, AUD-001 a AUD-006. Leí con WebFetch las páginas citadas; los fragmentos entre comillas vienen del resumen de un modelo auxiliar y hay que cotejarlos antes de ponerlos ante un cliente. No hubo 403/503 relevantes. Fallaron: PDF de NIST IR 8312 (binario) y la guía HAX (no lista las 18 pautas). El resumen de Datadog sobre "limitaciones" salió de la página de configuración leída, no de una página de límites. IDs OPE-xxx provisorios.

## Pregunta
Qué interfaz necesitan operadores no desarrolladores para operar, aprobar y auditar agentes, y qué conviene construir o reutilizar.

## Hallazgos

**OPE-001 · A2UI**
- **Afirmación:** protocolo abierto de UI generativa; el agente describe la vista en JSON declarativo y la app la dibuja con componentes propios registrados. 1.0 estable el 2026-11-11.
- **Estado:** confirmado-primaria, con discrepancia.
- **Fragmento:** "the first stable version" (blog de Google, 2026-11-11).
- **Fuente:** developers.googleblog.com/en/a2ui-10-build-delightful-fast-reliable-agentic-experiences/; a2ui.org; github.com/google/A2UI.
- **Datos:** Apache 2.0. Renderers oficiales: React, Lit, Angular, Flutter, SwiftUI, Jetpack Compose. Usuarios nombrados: Atlassian, Alation, Bloomberg, ByteDance. Gemini Enterprise renderiza A2UI 0.9.1 y se está migrando a 1.0. Corre dentro de MCP Apps (Claude y Gemini). La página de GitHub no declara estado. Un resumen de búsqueda decía que el README listaba 0.9.1 como producción y 1.0 como release candidate: no lo vi en la página leída.
- **Clase:** P. **Calidad:** RS en fecha; fuente del propio proveedor (autorreporte).
- **Implicancia:** el agente es quien compone la pantalla. Los ejemplos de aprobación ("nothing is sent until you confirm", tarjeta editable) no documentan atar la decisión al efecto.

**OPE-002 · AG-UI**
- **Afirmación:** protocolo de eventos entre frontend y backend agéntico. 1.0 "estable y congelado" con JSON Schema, MIT, creado por CopilotKit, 31 eventos (runs, mensajes, herramientas, estado con JSON Patch, razonamiento, subagentes).
- **Estado:** confirmado-primaria.
- **Fuente:** github.com/ag-ui-protocol/ag-ui; docs.ag-ui.com/introduction; docs.ag-ui.com/concepts/interrupts.
- **Datos:** las interrupciones terminan el run con `outcome: interrupt` y se reanudan con `resume` (resolved o cancelled). El interrupt se ata a la herramienta por `toolCallId`; las ediciones van en `editedArgs` como reemplazo completo. El `message` lo escribe el agente. "The spec defines no hash or signature field" (lectura de la página de interrupts); `metadata` podría llevarlo. La página de interrupts no tiene sello de madurez. El repo afirma adopción de Google, Microsoft, Amazon y Oracle (autorreporte). Integra con Microsoft Agent Framework, Google ADK, LangChain, Claude Agent SDK, entre otros. No leí la fecha de 1.0.
- **Clase:** P. **Calidad:** RS; autorreporte.
- **Implicancia:** sirve de transporte para estado de corridas y pausas. No resuelve la integridad: la propuesta es texto del agente y no hay hash.

**OPE-003 · MCP Apps**
- **Afirmación:** extensión oficial de MCP: HTML interactivo en iframe aislado dentro del cliente, recursos `ui://`, JSON-RPC por postMessage. Especificación 2026-01-26 marcada "Stable".
- **Estado:** confirmado-primaria.
- **Fuente:** modelcontextprotocol.io/extensions/apps/overview; github.com/modelcontextprotocol/ext-apps.
- **Datos:** Apache 2.0. Clientes listados: Claude, Claude Desktop, VS Code Copilot, Microsoft 365 Copilot, Goose, Postman, MCPJam, Archestra. ChatGPT aparece en el repo. Claude Code figura en la matriz, pero la tabla leída perdió las marcas: soporte **no verificado**. El repo no trae guía de seguridad sobre aprobación; los controles quedan en cada cliente. La matriz la mantiene la comunidad.
- **Clase:** P. **Calidad:** RS; sin medición de uso.
- **Implicancia:** sirve para tableros dentro de un chat. Para aprobar efectos, el HTML lo aporta el servidor, o sea alguien que puede equivocarse.

**OPE-004 · Agent Inbox de LangChain**
- **Afirmación:** UI de código abierto de bandeja para interrupciones (aceptar, editar, responder, ignorar). Archivado por su dueño el 2026-09-20, solo lectura.
- **Estado:** confirmado-primaria. **Fuente:** github.com/langchain-ai/agent-inbox. **Clase:** P. **Calidad:** RS.
- **Implicancia:** descartar como base. Sirve solo como referencia de acciones.

**OPE-005 · ¿Sirven estos protocolos para aprobación y auditoría?**
- **Estado:** inferencia propia, no hallazgo. Ninguno documenta hash, firma ni pantalla generada por el sistema; el contenido lo produce el agente o el servidor. Sin evidencia de pantallas de auditoría construidas con ellos. Clase S.
- **Implicancia:** son capa de transporte opcional. La pantalla de aprobación debe renderizarla el sistema desde el plan guardado.

**OPE-006 · Diseño de pantallas de aprobación: evidencia**
- **Afirmación:** no hay estudio controlado de qué mostrar en una aprobación (diff, plan, costo). Lo medido es sobre confianza excesiva:
- Buçinca et al. (N=199, 2021): tres "cognitive forcing functions" redujeron la sobreconfianza frente a explicaciones simples; los diseños más eficaces fueron los peor calificados por los usuarios.
- Bansal et al. (CHI'21): las explicaciones aumentan la aceptación de la recomendación "regardless of its correctness". No leí el n.
- Preprint 2605.24309 (position paper, 59 papers, 21 sistemas de producción, abril de 2026; solo abstract): 15 de 21 usan aprobación en ejecución. Menciona el dilema fatiga contra autonomía, sin datos.
- **Estado:** confirmado-primaria (abstracts). **Fuentes:** arxiv.org/abs/2102.09692, 2006.14779, 2605.24309.
- **Clase:** E. **Calidad:** V para los dos primeros (previos a los modelos de 2026; miden decisiones asistidas, no aprobaciones de agentes); RD para el tercero (prescripción).
- **Implicancia:** una explicación del agente sube la aprobación sin subir la corrección. Conviene mostrar hechos calculados por el sistema (no la explicación del agente) y, en lo irreversible, un paso que obligue a pensar. Eso lo vuelve más lento y menos querido: hay que medirlo con los primeros operadores.

**OPE-007 · Guía de práctica sobre pantallas de aprobación**
- **Afirmación:** un blog propone puertas por nivel (lectura sin pregunta; escritura una vez por sesión; destructivo siempre y sin "permitir siempre", con diseño distinto), lotes de un mismo nivel, plan editable, rango de costo en la unidad que paga el usuario con tope, resumen de cambios ordenado por riesgo, deshacer por acción.
- **Estado:** confirmado-primaria, como opinión. **Fuente:** setproduct.com/blog/ai-agent-ui-design-patterns.
- **Clase:** P. **Calidad:** RD. No cita estudios; el sitio vende kits de diseño.
- **Implicancia:** lista de partida a probar, no evidencia. Coincide con PRO-005 y PRO-006.

**OPE-008 · Atar la aprobación a lo mostrado (precedente regulado)**
- **Afirmación:** PSD2, RTS art. 5: el pagador debe conocer monto y beneficiario, y el código de autenticación es específico de ambos. Para lotes, el código se vincula a cada beneficiario y el pagador puede revisar la lista.
- **Estado:** parcial. Leí la respuesta de la EBA sobre el art. 5(1)(a) y 5(3)(b); que cualquier cambio invalida el código lo vi en un resumen de búsqueda.
- **Fragmento:** "the payer is made aware of the amount of the payment transaction and of the payee."
- **Fuente:** eba.europa.eu/single-rule-book-qa/qna/view/publicId/2018_4415.
- **Clase:** S (principio) y P (norma europea, no vincula en Argentina). **Calidad:** RS; prescripción.
- **Implicancia:** modelo conceptual del hash. Se aprueba una huella calculada sobre el efecto exacto, y si el plan cambia, la aprobación caduca. Es análogo a LIB-002.

**OPE-009 · Analistas conversacionales de telemetría: permisos y límites**
- **Datadog Bits AI SRE** (docs oficiales): permisos `bits_investigations_read` y `_write`. Publica hallazgos en Slack, Teams y tickets. Límite de 20 investigaciones automáticas cada 15 minutos por organización. Quitar permisos no detiene las investigaciones automáticas ya activadas. Fuentes externas por MCP en preview. No describe cómo muestra el razonamiento paso a paso.
- **Datadog MCP Server:** plugin para Claude Code (`/plugin install datadog@claude-plugins-official`), OAuth, toolsets (`core` incluye logs, métricas, trazas). Permisos `mcp_read` y `mcp_write`; el admin puede ocultar las herramientas de escritura para toda la organización. La página dice que está "under significant development". La auditoría de la actividad de clientes MCP no figura.
- **Grafana (servidor MCP de código abierto):** `--disable-write` quita `query_sql` y `query_influxdb` porque "pass the query to the datasource unfiltered, so they can write whenever the datasource credentials permit it".
- **Azure SRE Agent:** el nivel Reader asigna igual Monitoring Contributor a nivel suscripción, que puede reconocer y cerrar alertas. Pide elevación por OBO solo a administradores. Los roles de SRE Agent (con un Reader para auditores que no puede chatear) los vi en un resumen de búsqueda.
- **Azure MCP Server:** las herramientas de consulta de logs se declaran solo lectura y aceptan KQL libre. API Management advierte que registrar argumentos y resultados puede capturar datos de clientes y secretos.
- **Langfuse MCP oficial:** herramientas de evaluaciones, datasets, prompts y observaciones y métricas; lectura y escritura "por defecto", restringible con lista de permitidos; clave Basic por proyecto. Setup para Claude Code con `claude mcp add --transport http`.
- **Estado:** confirmado-primaria. **Fuentes:** docs.datadoghq.com (bits_ai_sre/configure, bits_ai/mcp_server/setup); grafana.com/docs (enable-and-disable-tools); learn.microsoft.com/azure/sre-agent/permissions; Microsoft Learn (Azure MCP Server, API Management); langfuse.com/docs/api-and-data-platform/features/mcp-server.
- **Clase:** P. **Calidad:** RS; documentación de vendors.
- **Implicancia:** "solo lectura" casi nunca lo es: consultas libres, credenciales con permisos de escritura y roles de escritura incluidos por defecto. El analista necesita herramientas de consulta fijas y una credencial realmente de solo lectura.

**OPE-010 · Exactitud de agentes sobre telemetría**
- **Afirmación:** los agentes aciertan poco en diagnóstico de causa raíz. ORCA-bench (2026-07-30, v3 2026-09-29): mejor exactitud 25,3 % en tareas medias y 10,0 % en difíciles; el modelo más débil propuso una causa implausible en 40 % de los reportes; sin código fuente baja la exactitud y sube la alucinación. ITBench-AA (2026-05-27, README): 59 tareas de SRE y todos los modelos bajo 50 %. ITBench original: 13,8 % de escenarios de SRE (modelos de 2025). o11y-bench de Grafana (2026-04-21, 63 tareas, vendor): "una consulta puede ser válida y elegir la serie equivocada", y la confiabilidad (Pass^3) separa a los modelos.
- **Estado:** confirmado-primaria (abstract y READMEs). **Fuentes:** arxiv.org/abs/2607.28545; github.com/itbench-hub/ITBench; grafana.com/blog/o11y-bench-open-benchmark-for-observability-agents/.
- **Clase:** E. **Calidad:** RS (ORCA, ITBench-AA); V (ITBench original); RD (o11y-bench, vendor). Medición en entornos simulados.
- **Implicancia:** miden diagnóstico, no preguntas como "cuánto costó la entrega X". Sin evidencia de tasa de números inventados en preguntas simples de costo o conteo (sin-evidencia). Hasta medirlo, el analista debe citar la consulta y los registros de origen.

**OPE-011 · Consolas de operación de agentes: qué incluyen**
- **Foundry Fleet (preview, no recomendada para producción):** tarjetas de corridas, tokens, costo estimado (aparece 8 a 24 horas después), activos con infracciones de política; listas de errores, latencia y mayores subas de costo; inventario con estado, impacto de política y costo. "Unavailable values don't mean zero". Cost controls (preview) alertan o bloquean, pero un presupuesto "doesn't guarantee that spending stops". Costo por agente y proyecto: el gráfico de tokens advierte que no todo valor es del agente elegido.
- **Agent 365:** registro con dueño, uso y riesgos; agentes sin dueño; tarjeta "aprobar pedidos pendientes" (para publicar agentes, no para efectos); bloquear, reasignar, borrar. La columna de riesgos exige E7 o licencia de Agent 365.
- **Langfuse:** tres tableros curados (latencia, costo, uso) y Home personalizable. No leí que apunten a no desarrolladores.
- **LangSmith:** la página leída solo cubre chat sobre trazas, usuarios y feedback, no tableros ni alertas.
- **AgentOps:** tablero de sesiones y cascada de eventos; costo no figura en la página leída.
- **Estado:** confirmado-primaria. **Fuentes:** Microsoft Learn (control-plane/monitor-fleet, manage-costs, microsoft-agent-365/admin); langfuse.com/docs/metrics/features/custom-dashboards; docs.langchain.com/langsmith/observability-concepts; docs.agentops.ai/v2/introduction.
- **Clase:** P. **Calidad:** RS; documentación de vendors. Sin estudios de uso con operadores no técnicos.
- **Implicancia:** ninguna consola leída muestra "costo por entrega" ni "cola de aprobación de efectos" con hash. Habría que construirlos sobre datos propios.

**OPE-012 · Lenguaje y niveles de detalle**
- **Afirmación:** guía PAIR de Google: calibrar la confianza y no maximizarla; explicaciones parciales con divulgación progresiva; detalle según lo que está en juego ("Don't say what without saying why in a high stakes scenario"); mejor etiquetas alto/medio/bajo con acción recomendada que porcentajes.
- **Estado:** confirmado-primaria. **Fuente:** pair.withgoogle.com/chapter/explainability-trust/.
- **Clase:** P. **Calidad:** RD (guía de vendor, sin fecha visible; prescripción).
- **Complemento:** AI Act art. 14(4): quienes supervisan deben entender capacidades y límites, tener presente el sesgo de automatización, interpretar la salida y poder ignorarla o revertirla. Clase P; alcance sobre el cliente sin validar (ver LEG-005). Fuente: artificialintelligenceact.eu/article/14/.
- **Implicancia:** glosario propio, términos de infraestructura en lugar de jerga de desarrollo, y detalle a pedido. No hay evidencia empírica sobre operadores no desarrolladores de sistemas de agentes (sin-evidencia).

## Lo que no se pudo verificar
- Soporte de MCP Apps en Claude Code (marcas ilegibles en la matriz) y fecha de AG-UI 1.0.
- Estado de A2UI en el README de GitHub (discrepancia con el blog).
- NIST IR 8312 (solo datos bibliográficos: 2021-09-29), las 18 pautas HAX y el n de Bansal.
- Cualquier estudio de qué mostrar en una aprobación, de cuánto ayuda un costo previo, o de pantallas con hash.
- Qué muestra LangSmith en tableros y alertas, y si AgentOps rastrea costo.
- Auditoría de la actividad de clientes MCP en Datadog.
- Tasa de números inventados por analistas en preguntas simples.

## Hipótesis a probar
- Mostrar al aprobador solo campos calculados por el sistema, y la explicación del agente aparte y rotulada como tal, reduce aprobaciones erróneas frente a mostrar la explicación del agente.
- Con lotes por nivel y plan editable, la tasa de aprobación sin cambios baja de lo que midió PRO-005.
- Un analista con herramientas de consulta fijas responde sin inventar cifras en preguntas de costo y estado.

## Recomendación provisional (no es decisión)
**Construir:**
1. La pantalla de aprobación como web convencional que el sistema renderiza desde el plan guardado: resumen y diff calculados, costo estimado con tope, nivel de riesgo, hash del plan en el registro de decisión, caducidad si el plan cambia. La explicación del agente va aparte y rotulada.
2. El tablero de costo por entrega y la cola de aprobaciones, sobre los atributos propios de OpenTelemetry, porque ninguna consola leída los trae.
3. El analista de auditoría: agente de solo lectura con herramientas de consulta fijas (sin SQL libre, por la lección de Grafana), credencial de base realmente de solo lectura, límites de filas y tiempo, enmascarado previo, y cada respuesta con la consulta y los registros de origen. No debe afirmar causas.

**Reutilizar:**
- Langfuse autoalojado (ya recomendado) para tableros de costo y latencia.
- AG-UI como transporte opcional de estado de corridas, si el framework elegido ya lo soporta, tratando el `message` de un interrupt como no confiable.
- Los servidores MCP de Langfuse, Datadog o Grafana en Claude Code solo para el equipo técnico, con lista de permitidos de solo lectura.

**Esperar:** A2UI y MCP Apps (útiles si se quiere mostrar tableros dentro de Claude o Gemini), y Foundry Fleet hasta que salga de preview.

**Descartar:** Agent Inbox (archivado).

Cambiaría si aparece medición de pantallas de aprobación, o si AG-UI o MCP Apps documentan atar la decisión al efecto.
