---
id: F31
tipo: investigacion
tema: agentes-de-github
temas_secundarios: [plataforma-microsoft, auditoria-y-observabilidad, proceso-y-arquitectura]
fecha: 2026-11-27
ronda: 7-proceso-completo
estado: sin-editar
---

# Agentes de GitHub Enterprise frente a Foundry y SDK propio como piezas de la fábrica

> **Nota de método.** Todo es clase P (producto), calidad RS salvo donde se indica: documentación oficial de 2026. Marcas de lectura:
> - **[L]** página oficial abierta con WebFetch (docs.github.com, github.blog, azure.microsoft.com). El lector devuelve un resumen de un modelo auxiliar: las citas hay que cotejarlas antes de ponerlas ante un cliente.
> - **[LL]** Microsoft Learn con texto completo (hosted-agents y virtual-networks).
> - **[BU]** solo resumen de buscador. No cuenta como leído.
>
> Fallaron con 404: `about-agent-hq`, `copilot-audit-log-events` y `cloud-agent/cloud-sandbox`. Dos páginas se leyeron en parte: la de eventos de auditoría (100.000 de 316.959 caracteres) y la de modelos soportados (100.000 de 452.628). No se repiten Foundry Agent Service, tracing, Entra Agent ID, Agent 365 ni Langfuse (AUD-003, AUD-005). Los nombres de modelos salen del lector y están sin cotejar.

## Pregunta
¿Qué roles de la fábrica conviene cubrir con los agentes de GitHub (cloud agent, Agent HQ con Claude y Codex), cuáles con agentes hospedados de Foundry y cuáles con SDK propio?

## Hallazgos (comparación)

Columnas: **GH** = GitHub Copilot cloud agent y agentes de terceros en GitHub. **FH** = agente hospedado de Foundry. **SDK** = código propio (Claude Agent SDK, Copilot SDK u otro), que puede correr dentro de FH.

| Criterio | GH | FH | SDK propio |
|---|---|---|---|
| **1. Rol** | Implementador de issue a PR [L]. Corre pruebas y linters en su entorno [L]. Hay revisión de PR como función aparte [L]. Hay custom agent de Terraform para escribir y revisar IaC (blog 2025-12-03) [L]. No aprueba ni mergea [L]. | Es un runtime, no un agente de código: hospeda el nuestro (Agent Framework, LangGraph, OpenAI Agents SDK, Anthropic Agent SDK, Copilot SDK) [LL][BU]. No trae repositorio, ramas ni PR: se construyen. | Cualquier rol, con el costo de construirlo. |
| **2. Contención** | Sandbox en la nube por defecto desde 2026-10-28 [L]. Empuja a una sola rama y no corre `git push` [L]. Los workflows no corren hasta que una persona revisa [L]. Solo dispara quien tiene escritura [L]. Firewall configurable por org y repo, pero solo cubre procesos lanzados por su herramienta Bash: no cubre otros servidores MCP ni los pasos de setup, y la propia página dice que un ataque sofisticado puede saltearlo [L]. Con runners propios hay que apagarlo [L]. No lee secretos de Actions, solo los del entorno `copilot` [L]. Sesiones interactivas con aprobación asistida; "allow-all" salvo que el enterprise lo bloquee [L]. Restringir comandos concretos: sin evidencia en lo leído. | VM aislada por sesión, identidad Entra propia por agente, salida por VNet del cliente con Azure Firewall [LL]. La inyección de VNet se define al crear la cuenta [LL]. El modo privado exige traer Storage, Cosmos DB y AI Search [LL]. Sin secretos en variables de entorno [LL]. Las guardrails no moderan el WebSocket de Invocations [Learn, búsqueda]. | Todo definible, todo a cargo nuestro. |
| **3. Auditoría** | Los logs de sesión muestran razonamiento y herramientas; retención no declarada; se archivan, no se borran; exportación no descrita [L]. El audit log usa `actor_is_agent` y `agent_session_id`, con 180 días [L]. Streaming de sesiones (preview, 2026-07-03): prompts, respuestas y llamadas a herramientas, sin mención de tokens; exige GHEC con EMU; REST solo de las últimas 48 h [L]. Destinos: S3, Azure Blob, Event Hubs, Datadog, GCS, Splunk, y Agent 365 o Purview para sesiones de agente [L]. Agent 365 incluye cloud agent (2026-11-17) [L]. Tokens y costo por llamada: no documentados. | OpenTelemetry a Application Insights (ver AUD-003). Historial de conversación guardado en Foundry [LL]. Una sesión inactiva 30 días se borra [LL]. | Pleno: puerta única propia, tokens, costo y motivo por llamada. |
| **4. Multimodelo** | Selector con modelos de OpenAI, Anthropic, Google y Microsoft [L, lectura parcial]. Claude y Codex como agentes aparte, con sus listas (public preview) [L]. BYOK en preview para chat, CLI e IDE; para cloud agent no está documentado [L]. | Catálogo de Foundry. Claude: alojado en Azure o en Anthropic según el modelo; requiere suscripción de Marketplace y se factura en CCU; no admite suscripciones CSP [Learn, búsqueda]. | Cualquier proveedor. |
| **5. Orquestación** | API de tareas en public preview: `POST /agents/repos/{owner}/{repo}/tasks`, con `prompt`, `base_ref`, `model`, `create_pull_request`; estados `queued` a `timed_out` [L]. Solo acepta tokens usuario-a-servidor: no admite tokens de instalación de GitHub App [L]. Asignación por issue vía GraphQL o REST [BU]. Sesiones concurrentes sí, sin límite numérico publicado [L]. Aislamiento: una rama y un PR por tarea [L]. Colisiones entre agentes: sin evidencia. | Un endpoint por agente (Responses, Invocations, A2A), con autenticación Entra [LL]. Una versión activa por endpoint, sin reparto de tráfico [LL]. Tope de 1.000 sesiones concurrentes por suscripción y región (2.000 en siete regiones), ampliable con soporte [Learn, búsqueda]. | Libre. |
| **6. Costo** | Desde el 2026-06-01 el consumo se factura en AI Credits por tokens a tarifa de API. Business: USD 19 por usuario por mes con USD 19 de crédito. Enterprise: USD 39 con USD 39. 1 crédito = USD 0,01 [L]. Cloud y Actions comparten un fondo de cómputo en dólares; la facturación del sandbox empieza el 2026-11-23 [L]. Las sesiones de terceros consumen minutos de Actions y créditos [L]. GitHub Enterprise: USD 21 por usuario [L]. Costo por tarea: no publicado. Pesos e impuestos de Argentina: sin evidencia (ver ARG-008). | Cómputo por vCPU y GiB asignados, incluido el ocioso hasta la suspensión; tokens aparte [LL]. La tarifa figura como "$-" en la página de precios [L]: no publicada. USD, con conversión. Argentina: sin evidencia. | Tokens más infraestructura propia. |
| **7. Datos** | Business y Enterprise no se usan para entrenar; Free, Pro y Pro+ sí desde el 24-abr, salvo opt-out [L]. Entorno efímero [L]. Retención de prompts en cloud agent: sin fuente oficial leída (se menciona 28 días en fuentes secundarias [BU]). Residencia de Copilot: EE. UU. y UE, con Japón y Australia en hoja de ruta [BU]. Sin LatAm. | Sin entrenamiento y datos en la región del endpoint [Learn, FAQ]. 31 regiones, incluida Brazil South [LL]. Los Claude alojados en Anthropic corren fuera de Azure [Learn, búsqueda]. | Según el proveedor elegido. |
| **8. Extensibilidad** | Solo herramientas MCP (sin recursos ni prompts); sin servidores remotos con OAuth; secretos con prefijo `COPILOT_MCP_` [L]. Instrucciones: `.github/copilot-instructions.md`, `AGENTS.md`, custom agents en `.github/agents/` (con nivel org y enterprise), skills y hooks [L]. | MCP y A2A por Toolbox; skills; código propio [LL]. | Total. |
| **9. Madurez** | Cloud agent y sandbox: GA en planes pagos desde 2026-10-28 [L]. En preview: API de tareas, Claude y Codex, streaming de sesiones, destino Purview, BYOK. Cambios 2026: facturación por créditos (06-01); pausa de altas Pro y Pro+ el 2026-04-21 por carga de cómputo [L]. Seguridad: "Comment and Control" (2026-04-15) logró exfiltrar tokens del Copilot Agent con un HTML oculto; USD 500 de recompensa y sin CVE según una nota secundaria de CSA [L, secundaria]. RoguePilot (Codespaces) se corrigió en febrero [BU]. | Hosted agents: GA con partes en preview (cómputo de sesión, ejecución larga) [LL][Learn]. El backend del preview inicial se retiró: soporte hasta 2026-08-20 [Learn, búsqueda]. Incidentes: no se buscaron. | Depende del SDK. El Copilot SDK pasó a GA el 2026-06-02 [BU]. |
| **10. Encaje con clientes** | Solo repositorios en GitHub. Cloud sessions no están para GHES [BU, secundaria]. Con el repo en el GitHub del cliente, el asiento y la política los gobierna su org. Quién necesita asiento si somos colaboradores externos: sin evidencia. | Independiente de dónde viva el repo; se despliega en el tenant del cliente por IaC, sin licencia por asiento. | Igual que FH. |

**Hallazgos con implicancia directa**
1. **La API de tareas no admite tokens de aplicación (P, [L]).** Un orquestador desatendido necesitaría un token de usuario de una cuenta técnica. Que esa cuenta consuma un asiento es inferencia, no dato. Implicancia: hace frágil la orquestación por API con GitHub.
2. **El streaming de sesiones no documenta tokens ni costo (P, [L]).** Cubre prompts, respuestas y herramientas, y exige GHEC con EMU. No alcanza solo para "tokens, costo, tiempo, por qué". Habría que sumar la API de uso o la facturación.
3. **El firewall del cloud agent es parcial (P, [L]).** Fortalece, pero no reemplaza la puerta única con salida denegada de la fábrica (AUD).
4. **FH aporta contención y residencia más fuertes y más trabajo propio (P, [LL]).** No tiene noción de PR ni de rama.

## Recomendación provisional (sujeta a revalidación)

- **Implementador sobre repos en GitHub, tareas acotadas (issue a PR):** cloud agent, o Claude y Codex vía Agent HQ. Es lo más barato de construir. Condiciones: sin secretos de nube en el entorno `copilot`, protección de ramas, y workflows con aprobación humana.
- **Verificador:** distinto del implementador y de solo lectura (PRO-007: sin evidencia empírica de eficacia, pero es el principio vigente). Va en FH o SDK propio con otro modelo. La revisión de Copilot sirve como primera pasada, no como aprobación. La aprobación sigue siendo humana.
- **Pruebas:** CI determinista en Actions o en el pipeline propio. El agente escribe pruebas, pero no decide el resultado.
- **IaC:** el agente puede redactar Terraform (hay custom agent), pero `plan` guardado y `apply` van en un pipeline fuera del agente (PRO-003). Credenciales de nube solo en FH o SDK, nunca en GH.
- **Clientes con auditoría por llamada obligatoria, residencia en LatAm o repo fuera de GitHub:** FH (Brazil South) con harness propio, por ejemplo Claude Agent SDK o Copilot SDK.
- **Combinación sugerida:** orquestador propio con un adaptador por motor. Implementa GH o FH según el cliente. Verifica siempre FH o SDK. El mismo registro de auditoría recibe los eventos de ambos.

**Cambiaría si:** la API de tareas acepta tokens de aplicación; el streaming incluye tokens y costo; BYOK llega al cloud agent; Microsoft publica la tarifa de hosted agents; o se aclara el asiento para colaboradores externos.

## Lo que no se pudo verificar
- Retención de logs y prompts del cloud agent (sin fuente oficial leída).
- Límites numéricos de concurrencia y tasa de la API de tareas de GitHub.
- Detección de colisiones entre agentes sobre los mismos archivos.
- Moneda local, impuestos y facturación en Argentina de GitHub y Azure.
- Precio de Copilot Business y Enterprise en la página de precios (salió del changelog 2026-04-27); la tarifa de hosted agents (aparece "$-").
- Páginas con 404 y lecturas parciales (ver nota de método).
- Fragmentos entre comillas: ninguno se transcribió; las afirmaciones vienen de resúmenes del lector.
- Vulnerabilidades y incidentes de Foundry (no se buscaron). Copilot en GHES, residencia de datos y Copilot SDK: solo [BU].
- Los dos hallazgos de seguridad de GitHub: primarios no leídos.

## Hipótesis a probar
- Piloto con un repo y una cuenta técnica: medir créditos y minutos por tarea, y cuántas tareas llegan a PR aprobable.
- Comprobar si el stream a Agent 365 o Purview trae tokens o solo texto.
- Preguntar a GitHub y a Microsoft por el asiento de colaboradores externos y por la facturación en Argentina.

**Registro sugerido:** tema nuevo `agentes-de-github`; hallazgos P con estado `confirmado-primaria` (marcas [L] y [LL], con la advertencia del lector) y `confirmado-secundaria` (marcas [BU]); pendientes de contador y de proveedor a `cola-de-verificacion.md`.
