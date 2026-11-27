---
id: F33
tipo: validacion
tema: contexto-y-aislamiento-por-cliente
temas_secundarios: [proceso-y-arquitectura, contencion-de-agentes, auditoria-y-observabilidad, seguridad-de-apps-entregadas]
fecha: 2026-11-27
ronda: 8-proceso-completo
estado: sin-editar
---

# Plan, contexto y aislamiento por cliente

> Nota de método: leí PROTOCOLO, plantilla, registro y los tres README. Las páginas de la columna "Leído" se abrieron con WebFetch, que devuelve un resumen de un modelo auxiliar, y no vi los PDF completos. Lo marcado "solo buscador" salió de un resumen de búsqueda y no cuenta como leído. Ningún sitio dio 403. La página de METR no renderizó las cifras por modelo. La de OpenTelemetry se mudó a otro repositorio. No registré nada en `registro/`: queda para quien guarde este informe.

## Pregunta
¿Qué evidencia respalda planificar antes de construir, el tipo de contexto que conviene dar a los agentes y el aislamiento por cliente en una fábrica multi-cliente? ¿Qué se mide de la inyección indirecta y qué hay que registrar para auditar el contexto?

## Hallazgos

### 1. Plan antes de construir

- **Afirmación:** darle al agente un plan estándar mejora la resolución de issues. Sin plan, el agente recurre a hábitos de entrenamiento, como saltear tests de reproducción.
- **Estado:** confirmado-primaria (solo el abstract)
- **Fragmento:** "Providing the standard plan improves issue resolution" (cita parcial de la página).
- **Fuente:** https://arxiv.org/abs/2604.12147 (Liu et al., "From Plan to Action")
- **Fecha, n, región, quién la financió:** v1 2026-04-13, v3 2026-08-07. 21.120 trayectorias (v3; la búsqueda mostraba 16.991 en otra versión), SWE-agent, 4 LLM, SWE-bench Verified y Pro, 8 variantes de plan. Financiación no vista.
- **Clase:** E
- **Calidad:** RS, medición. El diseño manipula el plan, pero no vi tamaños de efecto. El plan lo escribe un tercero. Estas pruebas no miden el modo plan de un producto.
- **Implicancia:** respalda una etapa de plan con revisión humana antes de codificar, pero no por qué mecanismo ayuda.

- **Afirmación:** planificar y codificar se pueden separar. Casi todas las combinaciones planificador-codificador igualan al mismo modelo en ambos roles. Un planificador grande con un codificador mucho más chico a veces alcanza al modelo grande.
- **Estado:** parcial (abstract, sin cifras)
- **Fuente:** https://arxiv.org/abs/2611.04320 (Wang et al., 2026-11-03)
- **Clase:** E. **Calidad:** RD, preprint.
- **Implicancia:** no hace falta el mismo modelo para plan y ejecución. No mide costo ni calidad en producción.

- **Afirmación:** en HumanEval+ el plan-luego-código empeoró 2,4 puntos (arXiv 2603.03406).
- **Estado:** no-verificable (solo buscador)
- **Clase:** E. **Calidad:** RD.
- **Implicancia:** el plan no ayuda en todos los contextos (tareas chicas, de generación aislada).

- **Afirmación:** el modo plan de Claude Code lee archivos y propone un plan sin editar hasta que se aprueba. La página no cita evidencia de eficacia.
- **Estado:** confirmado-primaria
- **Fuente:** https://code.claude.com/docs/en/common-workflows
- **Clase:** P. **Calidad:** RS, prescripción de vendor.
- **Implicancia:** es una práctica documentada, no una práctica medida. Ver ESP-001: sin diferencia en defectos con y sin artefactos de especificación.

- **Afirmación:** el horizonte temporal del 50 % de METR (duración humana de la tarea que el agente completa la mitad de las veces) crece con una duplicación de 196,5 días con todos los modelos y de 130,8 días [107, 161] desde 2023. Valores TH1.1: Claude Opus 4.5 320 min [170, 729]; GPT-5 214 min [117, 480]; o3 121 min.
- **Estado:** confirmado-primaria
- **Fuente:** https://metr.org/blog/2026-1-29-time-horizon-1-1
- **Fecha, n, región, quién la financió:** 2026-01-29. Suite de 228 tareas, 31 de 8 horas o más y solo 5 con línea de base humana. Los autores dicen que la suite tiene pocas tareas que la última generación no pueda resolver. Los intervalos son muy anchos arriba.
- **Clase:** E. **Calidad:** RS, medición.
- **Implicancia:** una cifra de 50 % no es confiabilidad. METR dice que la medición es poco confiable por encima de 16 horas, que las tareas son de software, ML y ciberseguridad, y que el rendimiento "baja sustancialmente" en tareas más desordenadas. La página de horizontes está "sin actualización activa" desde 2026-09-08 (https://metr.org/time-horizons/). El horizonte al 80 % sería unas 5 veces menor, según un resumen del paper de 2025 que no abrí (solo buscador). No hay evidencia sobre el largo óptimo de tarea para una fábrica. Conviene dimensionar tareas con margen y medirlo en los primeros clientes. No usar cifras de Opus 4.6 ni Mythos: no las leí en la fuente.

### 2. Contexto para agentes

- **Afirmación:** los archivos de contexto del repositorio (AGENTS.md) no mejoran la tasa de éxito en general y suben el costo de inferencia más de 20 %. Los agentes obedecen las instrucciones, pero los resúmenes de repositorio que recomiendan los proveedores no ayudan. Sirven para prácticas no estándar.
- **Estado:** confirmado-primaria (abstract; no vi el efecto porcentual)
- **Fuente:** https://arxiv.org/abs/2602.11988 (Gloaguen et al., ETH/LogicStar)
- **Fecha, n, región, quién la financió:** v1 2026-02-12, v3 2026-09-29. Dos entornos: SWE-bench con archivos generados por LLM y tareas nuevas de repositorios con archivos escritos por humanos. Modelos y agentes no nombrados en lo que leí.
- **Clase:** E. **Calidad:** RS, medición.
- **Implicancia:** mapas de repositorio y archivos largos no son un buen punto de partida. Hay que dejar solo restricciones no deducibles del código y medir antes de agregar más.

- **Afirmación:** la estrategia de contexto no cambia la corrección de forma medible, con efecto acotado a unos 10-15 puntos. Los fallos son de habilidad de implementación, no de conocimiento faltante.
- **Estado:** confirmado-primaria
- **Fuente:** https://arxiv.org/abs/2607.27250 (Khatri, REALM 2026)
- **Fecha, n, región, quién la financió:** 2026-07-28. 17 tareas, 3 repositorios, 288 corridas, Claude Code y Codex, un solo autor.
- **Clase:** E. **Calidad:** RD (muestra chica).
- **Implicancia:** coincide con Gloaguen. No es prueba de que los archivos de contexto no sirvan.

- **Afirmación:** un tercer estudio (arXiv 2601.20404, Galster et al.) asocia AGENTS.md con menos tiempo y menos tokens, con igual completitud.
- **Estado:** no-verificable (solo buscador). **Clase:** E. **Calidad:** RD.

- **Afirmación:** Chroma midió degradación con el largo del contexto ("context rot") en 18 LLM. La baja ocurre incluso en tareas simples, se acelera con menor similitud entre la pregunta y la respuesta, y los distractores empeoran el resultado. En LongMemEval, las entradas enfocadas rindieron más que las de ~113 mil tokens.
- **Estado:** confirmado-primaria
- **Fuente:** https://www.trychroma.com/research/context-rot
- **Fecha, n, región, quién la financió:** 2025-07-14; la financia Chroma, que vende una base vectorial; los autores dicen que las tareas reales son más complejas.
- **Clase:** E. **Calidad:** V/RD: modelos de mediados de 2025, tareas sintéticas, no de agentes de código.
- **Implicancia:** respalda el contexto mínimo y enfocado como principio, pero no cuantifica el umbral para modelos de 2026. Hay que revalidar con los modelos vigentes.

- **Afirmación:** Anthropic describe compactación, notas fuera de ventana, subagentes con contexto limpio y recuperación bajo demanda. CLAUDE.md se carga completo al inicio y el resto se busca con glob y grep.
- **Estado:** confirmado-primaria
- **Fuente:** https://anthropic.com/engineering/effective-context-engineering-for-ai-agents (2025-09-29)
- **Clase:** P/S. **Calidad:** RS, prescripción de vendor, sin medición.

- **Afirmación:** la documentación de Claude Code dice que CLAUDE.md y la memoria automática son contexto y no configuración obligatoria. Recomienda menos de 200 líneas por archivo. La memoria automática es local a la máquina y carga las primeras 200 líneas o 25 KB.
- **Estado:** confirmado-primaria
- **Fuente:** https://code.claude.com/docs/en/memory
- **Clase:** P. **Calidad:** RS.
- **Implicancia:** lo que importa de verdad se impone con hooks y permisos, no con instrucciones (coincide con CON-002). En una fábrica en la nube, esa memoria local no persiste y no debería compartirse entre clientes.

- **Afirmación:** compactación. En 13,5 M de sesiones de Copilot, solo 7,8 % la activa y esas sesiones consumen 44,2 % de los tokens. Su mecanismo asíncrono (APEC) baja el costo hasta 25,4 %. Mide costo, demora y calidad de tarea, no qué información se pierde.
- **Estado:** parcial
- **Fuente:** https://www.microsoft.com/en-us/research/publication/benchmarking-long-horizon-agent-context-compaction-with-compactionbench (2026-11, preprint de Microsoft Research)
- **Clase:** E. **Calidad:** RD, preprint de un autor interesado en el producto. Una afirmación de que el primer resumen pierde un tercio de las reglas es de segunda mano (Medium) y no se verificó. La evaluación de Factory.ai es de un vendor y solo salió en el buscador.
- **Implicancia:** no hay medición independiente leída de qué se pierde al compactar. Reglas de seguridad y de alcance no deben vivir solo en el contexto.

- **Afirmación:** memoria entre sesiones. MINJA inyecta registros maliciosos con 98,2 % de éxito y logra el razonamiento malicioso en 76,8 % (promedios de los autores, v5 de feb-2026). Un estudio de 2026-01 dice que esos números dependen de condiciones idealizadas.
- **Estado:** confirmado-secundaria (solo buscador). **Fuente:** https://arxiv.org/abs/2503.03704
- **Clase:** E. **Calidad:** RD.
- **Implicancia:** una memoria que aprende de lo que dice el cliente es una superficie de ataque. OWASP la lista como ASI06, pero la página leída no trae mitigaciones (https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/). Sin evidencia de memoria entre sesiones que mejore código de agentes.

### 3. Aislamiento por cliente

- **Afirmación:** el servidor MCP de Asana se lanzó el 2025-05-01. El error se descubrió el 2025-06-04 y el servidor estuvo fuera de línea del 5 al 17 de junio. Pudo exponer información de un dominio a otros usuarios de MCP. Asana reseteó todas las conexiones. No hay evidencia de explotación.
- **Estado:** confirmado-secundaria
- **Fuente:** https://theregister.com/2025/06/18/asana_mcp_server_bug/
- **Clase:** P. **Calidad:** RS, prensa, caso único. The Register dice que Asana no informó la cantidad de clientes. Otros medios hablan de ~1.000, que no verifiqué. El informe del vendor no estaba publicado en esa fecha.

- **Afirmación:** Dify (Zafran, 2026-06-23). CVE-2026-41947 (CVSS 9,1): los endpoints de trazas no verificaban el tenant del emisor. CVE-2026-41948 (9,4): el plugin daemon permitía path traversal hacia entornos de otros tenants. Otros dos CVE de archivos entre tenants. Corregido en 1.14.2, salvo que SecurityWeek aconseja reglas WAF para el 41948 y otra fuente dice que su corrección va en la próxima versión.
- **Estado:** confirmado-secundaria
- **Fuente:** https://www.securityweek.com/data-exposure-flaws-threaten-dify-ai-platform-powering-over-1-million-apps/
- **Clase:** P. **Calidad:** RS. Es la nube compartida de un vendor, y la trazabilidad por tenant fue una de las fallas.
- **Implicancia:** la capa de observabilidad también es un vector de fuga entre clientes.

- **Afirmación:** Writer ("WriteOut", 2026-07-07, actualizado 2026-07-09): el proxy de vista previa reenviaba la cookie de sesión al sandbox del atacante, que podía estar en otra organización. Writer dice que lo corrigió en 24 horas y que no hubo explotación. El filtro de entrada se salteó haciendo que el agente bajara y ejecutara un script remoto.
- **Estado:** confirmado-secundaria
- **Fuente:** https://thehackernews.com/2026/07/writer-ai-flaw-could-let-agent-previews.html
- **Clase:** P. **Calidad:** RS (reporte de Sand Security), con la versión del vendor.

- **Afirmación:** Supabase MCP. Con `service_role`, que ignora row-level security, un ticket de soporte con instrucciones ocultas hizo que el agente leyera `integration_tokens` y los escribiera en el ticket. No es una fuga entre tenants, pero es el patrón de documentos de un cliente que manipulan a un agente con privilegios.
- **Estado:** confirmado-secundaria
- **Fuente:** https://simonwillison.net/2025/Jul/6/supabase-mcp-lethal-trifecta/ (investigación de General Analysis)
- **Clase:** P/E. **Calidad:** RS, caso único.

- **Afirmación:** caché de prompts.
- Anthropic: "Different organizations never share caches, even if they use identical prompts." En la API de Claude, Claude Platform on AWS y Microsoft Foundry también se aíslan por workspace. En Bedrock y Google Cloud, solo por organización (https://platform.claude.com/docs/en/build-with-claude/prompt-caching, sin fecha).
- OpenAI: no se comparte entre organizaciones ni entre regiones. Con GPT-5.6 y posteriores, claves de caché separadas "help prevent cache-hit probing across users" (https://developers.openai.com/api/docs/guides/prompt-caching).
- Azure: no se comparte entre suscripciones (https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/prompt-caching).
- Gu et al. (ICML 2025) detectaron caché compartida global entre usuarios en 7 proveedores, incluido OpenAI. Solo leí el abstract, que no dice cuáles lo corrigieron (https://arxiv.org/abs/2502.07776).
- CacheProbe (2026-05-28, abstract) pregunta si pasar por OpenRouter con credenciales organizacionales rompe el aislamiento. No vi resultados (https://arxiv.org/abs/2605.30613).
- **Estado:** confirmado-primaria para las tres documentaciones; parcial para los estudios.
- **Clase:** P (documentos) y E (estudios). **Calidad:** RS documentos de vendor; RD el estudio de 2025.
- **Implicancia:** el aislamiento por organización o workspace lo garantiza el proveedor, no un estudio independiente. Una puerta única con una sola credencial para todos los clientes los mete en la misma organización. Hace falta una organización, workspace o clave por cliente. Gemini: sin documentación oficial leída, sin evidencia.

- **Afirmación:** memoria o recuperación vectorial compartida entre usuarios. MemLeak (NeurIPS 2026, póster de taller): 70-100 % de fuga incidental con recuperación agrupada, sin atacante. Solo el filtrado duro por propietario después de recuperar restauró la línea limpia, con ~1,4 ms por consulta. Otro preprint (2605.05287) propone control de acceso por atributos y dice que elimina la fuga en su propio marco, sin cifras que yo vea.
- **Estado:** confirmado-primaria (abstract)
- **Fuente:** https://neurips.cc/virtual/2026/169601; https://arxiv.org/abs/2605.05287
- **Clase:** E. **Calidad:** RD, taller y preprint, con pruebas de laboratorio.
- **Implicancia:** índices separados por cliente, o filtro por propietario aplicado fuera del modelo. Un índice compartido con filtro dentro del prompt no alcanza.

### 4. Inyección indirecta desde documentos del cliente

- **Afirmación:** AgentDojo (2024): los ataques tuvieron éxito contra los mejores agentes en menos de 25 % de los casos, y con un detector secundario bajaron a 8 %. PoisonedRAG (USENIX Security 2025): 90 % de éxito con 5 textos inyectados entre millones, y hasta 97 % en NQ, en 8 LLM. Paráfrasis y detección por perplejidad no alcanzaron.
- **Estado:** confirmado-secundaria (solo buscador). **Fuentes:** https://arxiv.org/abs/2406.13352; https://arxiv.org/abs/2402.07867
- **Clase:** E. **Calidad:** V: modelos de 2024 y 2025.
- **Implicancia:** los números absolutos no sirven para 2026. Siguen vigentes SEG-006 (ataques adaptativos rompen filtros) y SEG-007 (Regla de Dos). No hay medición de 2026 sobre documentos de clientes medianos de LatAm. Tratar todo documento del cliente como no confiable y sin privilegios, y no depender de filtros.

### 5. Qué registrar para auditar el contexto

- **Afirmación:** OpenTelemetry GenAI trata el contenido (`gen_ai.input.messages`, `gen_ai.system_instructions`) como opt-in, y el estándar sigue en desarrollo (AUD-001).
- **Estado:** parcial. Solo salió en el buscador. La página oficial leída se mudó al repositorio GenAI y no dice nada de estos campos.
- **Clase:** P. **Calidad:** RD.
- **Implicancia:** no hay estudio ni estándar sobre qué es suficiente para reconstruir el contexto de una decisión. PRO-006 ya muestra que ningún runtime daba registros verificables por terceros.

## Lo que no se pudo verificar
- Informe de Asana y su cantidad de clientes; CVE de Dify en NVD o en el aviso de Zafran; informe técnico de Sand Security.
- Texto completo de los estudios (efectos porcentuales de Gloaguen y Liu).
- Horizonte al 80 % y cifras de 2026 de METR; 2603.03406, 2601.20404, MINJA, AgentDojo y PoisonedRAG (solo buscador).
- Aislamiento de caché en Gemini y Bedrock, y cuándo cada proveedor lo adoptó.
- Incidente público de caché de prompts que haya filtrado datos entre clientes: no lo encontré.

## Hipótesis a probar
- Registrar por llamada el hash y la versión de cada pieza de contexto (instrucciones, archivos, documentos recuperados, memoria), la lista de IDs y el cliente de cada fuente, y una marca de si el modelo vio contenido no confiable. Guardar el contenido completo bajo política de retención. Es una propuesta nuestra, sin respaldo externo.
- Un conteo de fuentes de más de un cliente por llamada debería ser siempre cero. Medirlo desde el primer cliente.

## Cierre: qué se confirma, qué se matiza, qué queda sin evidencia

**Se confirma**
- El aislamiento por cliente con control fuera del modelo. Hay incidentes de 2025-2026 en Asana, Dify y Writer, y MemLeak muestra fuga entre usuarios sin atacante.
- Una credencial, workspace u organización por cliente, porque la caché se aísla por organización o workspace.
- Contexto corto, y que las reglas importantes se impongan por permisos y hooks y no por instrucciones: la propia documentación dice que CLAUDE.md es contexto y no obligación.

**Se matiza**
- "Plan antes de construir": hay un estudio causal con plan externo (Liu), pero no medición del modo plan, ni del largo de tarea, ni de ahorro. Es una práctica razonable, no probada para esta fábrica.
- Los archivos de contexto y mapas de repositorio: la evidencia disponible dice que no ayudan en general (Gloaguen, Khatri) y suben el costo más de 20 %. Conviene mantenerlos mínimos.
- "Context rot": el estudio de Chroma es de 2025, sintético y de un vendor de bases vectoriales. El principio vale, el umbral no.
- Aislamiento de caché: las garantías son de documentación de vendor. Gu et al. muestra que en 2025 había caché compartida global. Un gateway con credenciales compartidas puede anularlas (CacheProbe, sin resultados leídos).

**Sin evidencia**
- Largo óptimo de tarea para una fábrica de apps, y eficacia del modo plan en código de agentes.
- Pérdida de información al compactar (sin medición independiente) y beneficio de la memoria entre sesiones.
- Eficacia medida de "un entorno por cliente", de índices separados y de claves por cliente (solo prescripciones y laboratorio).
- Mediciones de 2026 de inyección indirecta con documentos de clientes medianos.
- Qué registrar es suficiente para auditar el contexto.
