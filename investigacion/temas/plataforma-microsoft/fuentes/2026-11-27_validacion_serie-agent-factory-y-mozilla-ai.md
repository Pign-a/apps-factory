---
id: F46
tipo: validacion
tema: plataforma-microsoft
temas_secundarios: [proceso-y-arquitectura, contencion-de-agentes]
fecha: 2026-11-27
ronda: 11-cierre
estado: sin-editar
---

# Serie "Agent Factory" de Microsoft y mozilla-ai/agent-factory contra el diseño de Forward Factory

> **Nota de método.** Abrí las 7 entregas de la serie y el repositorio. Las páginas de Microsoft las leí con WebFetch, que devuelve un resumen de un modelo auxiliar. Los fragmentos entre comillas hay que cotejarlos antes de ponerlos en un documento a un cliente. Del repositorio de Mozilla clonamos la rama `main` (los últimos 50 de 222 commits) y leí LICENSE, pyproject.toml, README y parte del código. La API de GitHub (`gh`) está bloqueada para ese repositorio en esta sesión, así que el flag "archivado", los releases y el conteo de issues cerrados no se leyeron. Estrellas, forks e issues abiertos salen del resumen de la página. La vigencia a nov-2026 la contrasté con Microsoft Learn, la página de versionado de MCP y a2a-protocol.org. No actualicé registros ni README de tema: queda para quien registre.

## Pregunta
Qué afirman las referencias del equipo, qué sigue vigente a 2026-11-27, y qué confirman, matizan, contradicen o agregan al diseño de Forward Factory.

## Hallazgos

### H1. La serie tiene 7 entregas, todas de 2025
- **Afirmación:** la serie es de Yina Arenas (CVP, Microsoft Foundry), sobre agentes, no sobre fábricas de apps. Las seis numeradas salieron entre 2025-08-13 y 2025-09-17. La entrega de cierre salió el 2025-09-24, con Ulrich Homann como coautor. Ninguna agrega fechas posteriores a 2025-09.
- **Estado:** confirmado-primaria (las 7 abiertas).
- **Fuente:** todas bajo `azure.microsoft.com/en-us/blog/agent-factory-...`
1. `the-new-era-of-agentic-ai-common-use-cases-and-design-patterns` (2025-08-13)
2. `building-your-first-ai-agent-with-the-tools-to-deliver-real-world-outcomes` (2025-08-20)
3. `top-5-agent-observability-best-practices-for-reliable-ai` (2025-08-27)
4. `from-prototype-to-production-developer-tools-and-rapid-agent-development` (2025-09-03)
5. `connecting-agents-apps-and-data-with-new-open-standards-like-mcp-and-a2a` (2025-09-10)
6. `creating-a-blueprint-for-safe-and-secure-ai-agents` (2025-09-17)
7. `designing-the-open-agentic-web-stack` (2025-09-24)
- **Clase:** P y S. **Calidad:** V, vendor sobre su propio producto, prescripción y autorreporte.
- **Implicancia:** las tres referencias del equipo son las entregas 1, 4 y 5. Las otras cuatro son las que hablan de seguridad, observabilidad y gobierno.

### H2. Qué afirma cada referencia

**Entrega 1 (2025-08-13).** Propone cinco patrones, pensados para combinarse: uso de herramientas, reflexión, planificación, multiagente y ReAct. Nombra Azure AI Foundry, Model Router, Leaderboard, conectores (más de 1.400), MCP, A2A y Entra Agent ID. Las cifras son de clientes y salen del vendor, sin método:
- Fujitsu: −67 % de tiempo de producción de propuestas.
- ContraForce: 80 % de la investigación de incidentes automatizada, a menos de USD 1 por incidente.
- JM Family: hasta 60 % menos de tiempo de QA.

**Entrega 4 (2025-09-03).** Lista seis capacidades de una plataforma de agentes: prototipado local, transición a producción, apertura, interoperabilidad (MCP y A2A), conectores y guardrails. Nombra:
- la extensión de VS Code para Foundry;
- la Model Inference API;
- el coding agent de GitHub Copilot;
- Semantic Kernel y AutoGen, con un marco unificado "coming soon";
- CrewAI, LangGraph y LlamaIndex;
- el Microsoft 365 Agents SDK.

No trae cifras. "La experiencia de desarrollo es el nuevo foso de productividad" es marketing.

**Entrega 5 (2025-09-10).** Sostiene que los agentes aislados son silos y que MCP (herramientas y contexto) y A2A (colaboración entre agentes) evitan el lock-in. Dice que Semantic Kernel implementa A2A y que Logic Apps soporta MCP. Admite que los protocolos están "rapidly evolving". No trae cifras ni clientes con nombre.

**Entregas adicionales.**
- **2:** cinco prácticas para herramientas ("tratá cada herramienta como un producto de API"; atar cada acción a una identidad). Una cifra: NTT DATA, −50 % de tiempo al mercado.
- **3:** cinco prácticas de observabilidad (elegir modelo, evaluar continuo, evaluar en CI/CD, red teaming, monitoreo). No trae cifras. Los cinco testimonios (EY, Hughes, Veeam, Accenture, Spotfire) no tienen métricas.
- **6:** cinco cualidades de un agente seguro. Se declara "the only AI platform with a cross-prompt injection classifier", sin verificación. Admite que no garantizan seguridad absoluta. Marca Entra Agent ID como "Coming soon".
- **7:** blueprint de ocho componentes. La identidad es "el plano de control" y recomienda "adoptar MCP y A2A desde el inicio, aun en pilotos". Los ejemplos son hipotéticos ("de semanas a horas").

- **Clase:** P para productos y versiones, S para los patrones, D para las cifras de clientes.
- **Calidad:** V. Las cifras de clientes son autorreporte de vendor y no se citan a clientes (PROTOCOLO, sección 4).

### H3. Qué quedó viejo a 2026-11-27
Fuentes: Microsoft Learn, páginas "Migrate from the Foundry (classic) portal", "Agents in Microsoft Foundry" y "Microsoft Agent Framework".

| Afirmación de 2025 | Estado a nov-2026 |
|---|---|
| "Azure AI Foundry" | Renombrado a **Microsoft Foundry**. Learn: Azure AI Studio → Azure AI Foundry → Microsoft Foundry. Los roles RBAC también cambiaron (Azure AI User → Foundry User). |
| Foundry Agent Service con connected agents (el lanzamiento GA es de mayo de 2025) | Esos agentes son los "classic": **deprecados, se retiran el 2027-03-31**. El servicio vigente tiene tres tipos: prompt, voz y hosted. Hosted agents es GA. |
| Model Inference API | El paquete `azure-ai-inference` se retiró el 2026-08-26, con migración al paquete `openai`. |
| Assistants API | Terminó el 2026-08-26. |
| Semantic Kernel y AutoGen, "marco unificado coming soon" | Microsoft Agent Framework existe. Learn lo llama "sucesor directo" y "next generation of both" (Semantic Kernel y AutoGen), con guías de migración. No verifiqué el estado GA del framework: la edición para Go está en preview y la integración de hosting en Python es prerelease. |
| Entra Agent ID "coming soon" | Los hosted agents reciben una identidad Entra dedicada, según Learn. El estado GA de Entra Agent ID como producto no se verificó. |
| MCP "rapidly evolving" | Versión vigente de la especificación: 2026-07-28 (modelfcontextprotocol.io, versionado). Cambió el handshake: ahora hay `server/discover` y la versión viaja en cada request. Linux Foundation formó la Agentic AI Foundation el 2025-12-09 con MCP como proyecto (resultados de búsqueda de prensa, no abrí el comunicado). |
| A2A "evolving" | A2A v1.0 en a2a-protocol.org, gobernanza de la Linux Foundation, parte de la AAIF. Foundry soporta v1.0 GA y v0.3 preview, pero con límites: solo texto y sin streaming. |
| Coding agent de Copilot como tendencia | GA en planes pagos desde 2026-10-28 (GHB-001). |

- **Estado:** confirmado-primaria, salvo lo marcado.
- **Clase:** P. **Calidad:** RS (Microsoft Learn es el vendor sobre su producto, pero es el estado actual).
- **Implicancia:** las URL y nombres de las tres referencias son de 2025. Para Foundry, citar solo con la nomenclatura actual.

### H4. Qué es medible y qué es marketing
- **Medible, con reparos:** solo hay cuatro cifras (Fujitsu, ContraForce, JM Family, NTT DATA). Son de clientes del vendor, sin n, sin línea base y sin período.
- **Marketing:** "observability, reimagined", "productivity moat", los testimonios, "the only platform with…".
- **Prescripciones sin evidencia:** los cinco patrones, las cinco prácticas de herramientas, las cinco de observabilidad y el blueprint de ocho componentes. Ninguna entrega mide eficacia. No hay una sola comparación contra alternativas.
- **Clase:** E y S. **Calidad:** V, prescripción.

### H5. mozilla-ai/agent-factory
- **Qué hace:** "a factory for automatically creating agentic workflows". Un prompt en lenguaje natural produce código Python de un agente, con instrucciones de operación y archivo de dependencias, más una evaluación opcional. Genera agentes para tareas como armar un newsletter. No genera apps ni infraestructura.
- **Cómo funciona (lo que leí):**
- un CLI (`agent-factory`) actúa como cliente A2A de un servidor generador, que corre con `uv run -m agent_factory`;
- el generador usa un LLM con instrucciones de unas 540 líneas de prompt;
- las herramientas llegan por MCP, mediante el daemon `mcpd` de la misma organización;
- las trazas se guardan en local, S3 o MinIO;
- hay una interfaz Chainlit opcional.
- No leí completo el pipeline interno.
- **Licencia:** Apache-2.0 (LICENSE leído).
- **Dependencias (pyproject.toml):** Python 3.13 o superior, `any-agent[a2a]==1.9.0`, `any-llm-sdk==0.20.2`, boto3, tavily-python, OpenTelemetry. La versión del paquete es 0.1.0 y no hay releases.
- **Madurez:**
- último commit **2025-10-20** ("Pin any-llm-sdk version…"), unos 13 meses sin actividad;
- primer commit leído: 2025-08-18;
- 222 commits, 118 estrellas, 13 forks, 31 issues abiertos y 2 PR (resumen de la página);
- los issues más recientes son del 2025-09-08;
- la página no muestra banner de archivado, pero no pude leer el flag por API;
- ningún mantenedor declara estado.
- **Seguridad:** issue #286 ("Trust through 'Safe' Agent Execution") es un spike abierto desde 2025-08-20. En `src` no encontré sandbox. Sin evidencia de que el código generado se ejecute aislado.
- **Clase:** P. **Calidad:** RD (proyecto de una organización, sin uso comprobado ni evidencia de eficacia). El README y el pyproject son fuente primaria.
- **Implicancia:** sirve como idea, no como componente.

### H6. Superposición de nombre
- "Agent Factory" es el nombre de una serie de blog de Microsoft y de un repositorio de Mozilla. En lo que leí, ninguno es un producto registrado de Microsoft. No consulté marcas.
- Nuestro producto se llama **Forward Factory**: no hay conflicto directo. El riesgo está en el descriptor. Si en una conversación decimos "agent factory" o "fábrica de agentes", el cliente va a pensar en Foundry o en Mozilla.
- Microsoft ya usa "Factory" en otro programa registrado (Cloud Accelerate Factory, MSF-010).
- **Implicancia:** evitar "agent factory" como descriptor. Usar "fábrica de apps".

## Mapeo contra el diseño

**Confirma**
- *Identidad por agente y credenciales atadas a la acción* ("bind every action to identity"; hosted agents con identidad Entra propia). Coincide con credenciales por tarea y con vencimiento (PRO-001). Sin evidencia de eficacia en las entregas.
- *Gobierno central de herramientas* (APIM y API Center). Coincide con la puerta única (CON-009). Ya hallado: el gateway no decide por contenido.
- *Evaluación continua y en CI/CD, y trazas* de las entregas 3 y 4. Coincide con el conjunto propio de evaluación (MOD-001, MOD-004) y con OpenTelemetry (AUD-001: sigue en Development).
- *Gobierno a la izquierda* ("no esperar al despliegue"). Coincide con las puertas del proceso.

**Matiza**
- *Reflexión* (el agente revisa su propia salida) no equivale a verificación: nuestro principio S de que quien construye no verifica se mantiene. Microsoft también nombra "maker-checker", que sí coincide con él.
- *Multiagente* se presenta como patrón, sin costos. Nuestro registro indica agente único por defecto (PAR-001 a PAR-008): los grupos cuestan de 1,8 a 5,1 veces. Las cifras de JM Family y ContraForce no contradicen esto, porque no comparan.
- *"Adoptar MCP y A2A desde el inicio"* es prescripción del vendor sin evidencia de ahorro de retrabajo. MCP sí encaja como interfaz de herramientas detrás de nuestra puerta única. A2A no tiene caso hoy: nuestros agentes se coordinan por una columna determinista, no negociando entre pares. Además, pasar trayectorias entre agentes sin filtrar tiene riesgo documentado (CTX-014).
- *Servidores MCP y aprobación:* el servidor oficial de Terraform advierte que la aprobación no la hace cumplir el servidor (IAC-005). Un servidor MCP no reemplaza el apply por una persona sobre un plan guardado.
- *Filtros de inyección* ("cross-prompt injection classifier"): SEG-006 dice que los filtros no son una frontera de seguridad. Sirven como capa, no como control.

**Agrega**
- *Toolbox de Foundry:* un endpoint MCP gestionado con autenticación, versionado y gobierno centralizados. Aparece en la documentación vigente. No verifiqué su estado GA ni disponibilidad regional. Es candidato a evaluar para el adaptador de Foundry (decisión "piezas de la fábrica").
- *Registro y descubrimiento de agentes* (Entra Agent Registry; componente 2 del blueprint de la entrega 7). Es una idea para el inventario de agentes de la fábrica, no para decidir ahora.
- *Fechas de retiro* que antes no teníamos: ver H3 (classic 2027-03-31, `azure-ai-inference` 2026-08-26). Impactan a cualquier prototipo que use el stack de 2025.

**Ya resuelto de otra forma**
- Auditoría: nuestro registro es inmutable en cuenta separada (AUD-009, AUD-010). El seguimiento de Foundry guarda trazas en Application Insights, "append-only" con posibilidad de borrar (AUD-003). Las entregas no hablan de inmutabilidad.
- Despliegue: IaC con plan guardado y aprobación humana. Las entregas no tratan despliegue de infraestructura.
- Aislamiento por cliente y topes duros de costo: no aparecen.

**No aplica**
- Los casos de uso (atención al cliente, seguridad, QA, ventas): son agentes para usuarios finales, no una fábrica de apps con gobierno humano.
- Conectores (1.400 o más), publicación en Teams y Copilot, Voice Live, Model Router: son capacidades de plataforma de agentes.
- Las cifras de clientes: no citar (autorreporte de vendor).
- De Mozilla: el código generado por un solo prompt no tiene puertas, aprobación, pruebas independientes ni auditoría. Tiene una idea útil (generar casos de evaluación y README junto con el agente), pero en nuestro diseño las pruebas las escribe un agente distinto del que implementa.

## Lo que no se pudo verificar
- Flag "archivado", releases y conteo de issues cerrados de Mozilla (la API de GitHub no estaba disponible para ese repositorio); estrellas y forks son de un resumen de página.
- Si el código generado de Mozilla corre aislado: no encontré sandbox en `src`, pero no leí todo.
- Estado GA del Agent Framework y de Entra Agent ID, y estado y regiones del Toolbox.
- La formación de la Agentic AI Foundation y la presencia de MCP en ella se vieron solo en resultados de búsqueda de prensa; no abrí el comunicado. La gobernanza de A2A salió de un resumen de a2a-protocol.org.
- Que no haya más entregas posteriores a 2025-09-24: la búsqueda no las mostró, pero no fue exhaustiva.
- Marca registrada del nombre "Agent Factory".

## Hipótesis a probar
- Un Toolbox o una puerta propia con MCP puede cumplir "puerta única" sin construir el gateway desde cero. Probar con una tarea real y revisar que el apply siga fuera del agente.
- Si algún cliente pide interoperar con agentes de terceros, reabrir A2A 1.0 (límites: texto, sin streaming).

## Recomendación

**Incorporar a decisiones y registro**
1. Agregar al registro filas de clase P con fecha, de Microsoft Learn: nombre actual Microsoft Foundry; agentes classic retirados el 2027-03-31; `azure-ai-inference` y Assistants API retirados el 2026-08-26; A2A v1.0 GA en Foundry con límites; especificación MCP 2026-07-28.
2. Decisión provisional: MCP como interfaz de herramientas detrás de la puerta única. A2A no se adopta ahora, y se reabre si un cliente lo pide.
3. Dejar asentado que las cifras de clientes de la serie (Fujitsu, ContraForce, JM Family, NTT DATA) no son citables.
4. Evitar "agent factory" como descriptor de nuestro producto.

**Ignorar**
- mozilla-ai/agent-factory como componente (13 meses sin commits, versión 0.1.0, sin gobierno). Queda solo como idea.
- Los patrones multiagente como regla de diseño, la reflexión como sustituto de la verificación independiente y "adoptar MCP y A2A desde el inicio".
