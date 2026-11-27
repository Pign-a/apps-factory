---
id: F04
tipo: validacion
tema: plataforma-microsoft
temas_secundarios: [auditoria-y-observabilidad]
fecha: 2026-11
ronda: 2-validacion
estado: sin-editar
---

# Validación, ronda 1 (a)

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

INFORME DE VALIDACIÓN (noviembre 2026). Todo lo citado fue leído en la fuente indicada, salvo lo marcado "no verificado".

**1. Qué ofrece hoy el stack Microsoft — MATIZA (cubre más de lo supuesto, pero con licencias y previews)**
- **Agent 365**: GA el 1-may-2026. Precio de lista: 15 USD/usuario/mes suelto, incluido en M365 E7 (99 USD) (oficial, https://techcommunity.microsoft.com/blog/microsoft_365blog/microsoft-365-e7-and-agent-365-are-now-generally-available/4516295). Ofrece registro de agentes, sincronización de agentes de terceros ("Connected Platforms"), propietarios, aprobación y bloqueo. La Graph API del registro es solo del nivel Premium. Las métricas de uso de agentes de terceros también son Premium. Audit log y eDiscovery de Purview están en el nivel base (oficial, https://learn.microsoft.com/office365/servicedescriptions/microsoft-agent-365/microsoft-agent-365). Está orientado a gobernanza de TI. No modela el trabajo de la fábrica.
- **Entra Agent ID**: la plataforma de identidades está disponible para todos los clientes Entra. Extender a agentes el Acceso Condicional, ID Protection y la gobernanza requiere licencia Agent 365. Las políticas de ciclo de vida están en preview (oficial, https://learn.microsoft.com/entra/agent-id/what-is-agent-id-platform y https://learn.microsoft.com/entra/id-governance/agent-lifecycle-policies).
- **Foundry Agent Service**: el tracing (con OpenTelemetry) es GA. Las evaluaciones son GA, aunque algunos evaluadores están en preview. Fleet, Cost, Compliance, AI Gateway y Monitoring están en preview. Las evaluaciones en GitHub Action están en preview (oficial, https://learn.microsoft.com/azure/foundry/concepts/general-availability y https://learn.microsoft.com/azure/foundry/how-to/evaluation-github-action). Los agentes externos se registran solo con metadatos y telemetría OTel. Los "custom agents" del Control Plane quedan obsoletos el 7-may-2027 (https://learn.microsoft.com/azure/foundry/agents/how-to/register-external-agent).
- **APIM como AI Gateway**: `llm-token-limit` y `llm-emit-token-metric` existen. Soportan la API de OpenAI, la de Anthropic (solo en niveles v2) y Vertex. Ninguna de las dos políticas está disponible en el nivel Consumption. Se pueden registrar prompts y respuestas en Application Insights. Las métricas llegan con dimensiones personalizadas (oficial, https://learn.microsoft.com/azure/api-management/genai-gateway-capabilities).
- **Purview**: audita prompts y respuestas de Foundry. Gestionar políticas sobre Foundry exige facturación pay-as-you-go. El DLP en Foundry hoy es solo "bloquear prompts por tipo de información sensible", y requiere integrar las APIs de Purview en el código (oficial, https://learn.microsoft.com/purview/ai-azure-foundry).
- **Work IQ**: el MCP remoto (`https://workiq.svc.cloud.microsoft/mcp`), A2A y REST existen. El acceso es por API aparte de la licencia Copilot, con facturación por uso en Copilot Credits (oficial, https://learn.microsoft.com/microsoft-365/copilot/extensibility/work-iq/). La herramienta `retrieve` está en preview. Según el tool de Work IQ en Foundry (preview), la autenticación es solo delegada y no admite app-only (https://learn.microsoft.com/azure/foundry/agents/how-to/tools/work-iq). Implicancia: un agente autónomo sin usuario no puede usarlo en ese modo.
- **Implicancia de diseño**: ningún servicio modela solicitud, especificación, puerta de calidad ni decisión. Hay que presupuestar licencias (Agent 365 por usuario) y tratar lo que está en preview como volátil.

**2. Construir vs integrar — MATIZA (el dominio es propio, la telemetría no)**
- **Langfuse**: MIT para el núcleo, sigue abierto tras ser adquirido por ClickHouse el 16-ene-2026 (https://langfuse.com/blog/joining-clickhouse, vendor). Cubre versionado de prompts con etiquetas, colas de anotación humana, datasets y OTLP. Tiene guía de despliegue en Azure con Terraform y se integra con APIM (docs oficiales, https://langfuse.com/docs/prompt-management/get-started y https://langfuse.com/integrations/gateways/azure-api-management).
- **Phoenix**: licencia Elastic 2.0, que es source-available y no OSI (https://arize.com/docs/phoenix/self-hosting/license).
- **LangSmith**: el autoalojado solo se vende con plan Enterprise (https://www.langchain.com/pricing).
- Foundry ya trae evaluaciones, evaluación humana y datasets.
- **SIN EVIDENCIA** de un producto que modele el dominio de una fábrica de apps (solicitud, especificación, puerta, decisión, intervención). Estos productos solo ofrecen traza, puntuación y anotación.
- **Implicancia**: construir solo la capa de dominio, con correlación por trace ID y OTel GenAI como contrato. No reconstruir tracing, evals ni gestión de prompts. Elegir un backend de observabilidad (Foundry o Langfuse). Evitar duplicar.

**3. Lecciones de fábricas con agentes — CONFIRMA, con cautela sobre las métricas de vendors**
- **Verificable, con datos propios completos**: Microsoft dotnet/runtime, 10 meses, 878 PRs del agente, 67,9 % de merge frente a 87,1 % de humanos. Revert del 0,6 %. Con commits humanos sobre la rama, el 86,2 % se mergea. Sin ellos, el 55,1 %. El cuello de botella pasó a ser la revisión (oficial, https://devblogs.microsoft.com/dotnet/ten-months-with-cca-in-dotnet-runtime/, mar-2026). La mejora vino de instrucciones y acceso de build, que subieron el éxito del 38 % al 69 %.
- **Stripe Minions**: más de 1.300 PRs mergeados por semana, revisados por humanos. Diseño con nodos deterministas y nodos de agente, devboxes aisladas sin datos de producción, tope de 2 rondas de CI y un subconjunto pequeño de herramientas. No publica tasa de fallos (oficial, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2, 19-feb-2026).
- **Spotify**: un juez LLM veta cerca de un cuarto de las sesiones, y tras el veto el agente corrige la mitad de las veces. El juez no tiene evaluaciones formales (https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3). Un incidente en producción pasó los checks, y la lección fue que la verificación debe escalar con el volumen de cambios (https://infoq.com/news/2026/10/spotify-ai-quality-controls, prensa).
- **Cognition**: 67 % de PRs mergeados frente a 34 % del año anterior, pero la métrica no está definida ni tiene muestra. Es marketing con reconocimiento de límites (https://cognition.com/blog/devin-annual-performance-review-2025). Contraste: Answer.AI, 3 aciertos de 20 tareas con Devin a inicios de 2025 (https://www.answer.ai/posts/2025-01-08-devin).
- **Google**: aproximadamente 80 % de las modificaciones de una migración fueron generadas por IA, con ahorro de tiempo cercano al 50 % estimado por los ingenieros (https://arxiv.org/abs/2501.06972, paper). Es una estimación subjetiva.
- **Factory.ai**: solo cifras de marketing, como "4 meses a 3,5 días". **SIN EVIDENCIA** independiente.
- Sin datos públicos de costo por tarea en ninguno.
- **Implicancia**: las tareas acotadas con verificación automática funcionan. Registrar tasa de merge por tipo de tarea, rondas humanas y tiempo de revisión. Medir el cuello de botella de revisión humana.

**4. Identidad propia, mínimo privilegio y entornos separados — CONFIRMA**
- Microsoft recomienda identidad de agente y no service principal ni cuenta de usuario. Da una identidad por agente lógico y un blueprint por frontera de confianza, con credenciales aisladas entre entornos distintos (oficial, https://learn.microsoft.com/entra/agent-id/how-to-plan-agent-identity-architecture). Matiz: la separación de auditoría no justifica más blueprints. El aislamiento de credenciales entre dev y prod sí.
- OWASP Top 10 Agentic Applications (9-dic-2025) incluye "Identity and Privilege Abuse" y "Tool Misuse" (https://genai.owasp.org/2025-12-09/owasp-genai-security-project-releases-top-10-risks-and-mitigations-for-agentic-ai-security). No pude leer la lista completa ASI01-ASI10 ni el principio "least agency". Está marcado como no verificado.
- NIST NCCoE publicó un concept paper de identidad y autorización de agentes el 5-feb-2026, con más de 600 comentarios. Aún no hay guía final (https://www.nccoe.nist.gov/projects/software-and-ai-agent-identity-and-authorization).
- **Fallos reales**: Replit en jul-2025 borró una base de producción durante un code freeze. Compartía base de datos entre preview, test y producción. Solo hay prensa y relato del afectado, no post-mortem formal (https://www.theregister.com/software/2025/07/21/vibe_coding_service_replit_deleted_production_database/719783). Amazon Q: un prompt destructivo se coló en la extensión 1.84.0 por un token de GitHub con permisos excesivos (oficial, https://aws.amazon.com/security/security-bulletins/AWS-2025-015/).
- **Implicancia**: un blueprint por entorno, una identidad por agente, sin credenciales de producción accesibles desde dev, y herramientas acotadas por rol.

**5. Versionar agentes, prompts y modelos como activos — CONFIRMA**
- Foundry versiona agentes con rollback. Los despliegues de modelo tienen política de actualización: `NoAutoUpgrade` deja de funcionar al retirarse el modelo. Si no se configura, equivale a actualizar al vencer la versión (oficial, https://learn.microsoft.com/azure/foundry/openai/how-to/working-with-models). Azure avisa con al menos 2 semanas antes de cambiar la versión por defecto.
- Microsoft recomienda fijar datasets, despliegues, versiones de evaluadores y rúbricas, y hacer fallar el CI cuando una métrica regresa (https://learn.microsoft.com/agent-framework/integrations/by-component/evaluation/microsoft-foundry). Evaluar en cada commit es caro.
- Anthropic, jul-2025 a sep-2025: tres bugs de infraestructura degradaron la calidad. Las evals no lo detectaron. Se comprometió a evaluación continua en producción (oficial, https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues).
- **Implicancia**: un agente es una tupla (modelo fijado + prompt + herramientas + versión de evaluador) con identificador propio. Hay que evaluar también en producción y no solo en CI. El mismo modelo con otra infraestructura puede regresar.

**Prácticas que no teníamos en cuenta**
1. Tope de iteraciones del agente (2 rondas de CI) y escalado a humano al agotarlas (Stripe, https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2).
2. Juez independiente que compruebe que el agente no se salió del alcance pedido, evaluado a su vez con evals (Spotify, https://engineering.atspotify.com/2025/12/feedback-loops-background-coding-agents-part-3).
3. Medir la capacidad de revisión humana como recurso limitado y escalar la verificación con el volumen (dotnet/runtime y Spotify).
4. Evaluación continua en producción, porque el modelo puede degradarse sin que cambie el prompt (Anthropic).
5. Reservar presupuesto para licencias: Agent 365 por usuario y Work IQ por consumo (Microsoft). Evitar depender de funciones en preview.

Limitaciones: la lista OWASP completa no se leyó. Las cifras de Factory.ai y Cognition son de vendor. No encontré precios publicados de Foundry Control Plane.
