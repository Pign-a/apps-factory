---
id: F03
tipo: investigacion
tema: modelos
temas_secundarios: [pruebas-y-verificacion]
fecha: 2026-11
ronda: 1-base
estado: sin-editar
---

# Multimodelo en la fábrica

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

**INFORME: multimodelo en la fábrica de apps (verificado 26-nov-2026)**

Límites de la evidencia: leí las fuentes primarias de Microsoft Learn, Anthropic, OpenAI, METR, NIST, a16z, Menlo y los abstracts de arXiv. Gartner está bloqueado por paywall, y McKinsey no lo busqué. Varias cifras vienen de resúmenes de búsqueda y las marco como "secundario".

**1. Qué hacen las empresas — CONFIRMA (multimodelo es la norma), con matices**
- a16z, 100 CIOs de Global 2000, publicado 30-ene-2026: "81% usa tres o más familias de modelos en pruebas o producción, vs 68% hace menos de un año". OpenAI está en producción en 78% de las empresas y Anthropic en 44%. Anthropic lidera en desarrollo de software y datos; GitHub Copilot sigue siendo el líder de código. La propia a16z aclara que la muestra no es aleatoria. https://a16z.com/leaders-gainers-and-unexpected-winners-in-the-enterprise-ai-arms-race/ (informe, primaria)
- La edición anterior (jun-2025, encuesta de mayo) da las razones: la diferenciación por caso de uso es el motor principal y el lock-in es secundario. El precio gana peso porque "para la mayoría de las tareas todos rinden suficiente". https://a16z.com/ai-enterprise-2025/
- Menlo Ventures, 495 decisores de EE.UU., nov-2025: Anthropic 40% del gasto en API empresarial, OpenAI 27%, Google 21%. En código, Anthropic 54% vs OpenAI 21%. Menlo es inversor en Anthropic y no publica estadísticas de uso multimodelo. https://menlovc.com/perspective/2025-the-state-of-generative-ai-in-the-enterprise/
- MATIZA: a16z 2025 advierte que los flujos agénticos hacen más difícil cambiar de modelo: "puede llevar mucho tiempo de ingeniería". Menlo mide que los modelos abiertos bajaron de 19% a 11% del mercado.
- Gartner (secundario, abstracts de pago): recomienda multi-vendor y mantener el modelo de razonamiento intercambiable, con memoria, integraciones y skills propiedad de la empresa. No pude leer las cifras. https://www.cio.com/article/4208873/vendor-lock-ins-is-the-blind-spot-most-cios-are-missing-in-the-ai-strategy.html
- Implicancia: diseñar para multimodelo desde el inicio, pero con una capa propia de abstracción. Las empresas dicen que cambiar de modelo cuesta caro.

**2. Catálogo Foundry (documentación oficial de Learn, leída hoy)**
- Vendidos por Azure, con Microsoft como procesador y SLA de Microsoft: OpenAI (GPT-5.x y 6.x), DeepSeek V4, xAI Grok 4.x, Mistral, Kimi K3.1-Pro (GA), Llama, Cohere, Phi y MAI. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure
- Para esos modelos, los prompts no se usan para entrenar y no llegan al proveedor del modelo. Los deployments Global y DataZone procesan en cualquier región de su geografía o zona, y los datos en reposo quedan en la geografía elegida. https://learn.microsoft.com/azure/foundry/responsible-ai/openai/data-privacy
- Cambio relevante: los modelos lanzados desde el 1-nov-2026 perderán el "Modified Abuse Monitoring" (sin revisión humana) en una fecha por anunciar, con 30 días de aviso.
- Claude llega por Azure Marketplace y no lo vende Microsoft: Anthropic es vendedor, operador y procesador independiente, con facturación en CCU. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/claude-models-hosting-comparison
- Versión "hosted on Azure": Global Standard y Data Zone Standard solo EE.UU. Versión "hosted on Anthropic": solo Global, con datos que pueden salir de Azure.
- Hay restricciones de suscripción: no admite CSP, prueba gratuita ni cuentas empresariales de Corea del Sur.
- En Europa, Claude está solo en swedencentral y solo con Global Standard. No hay DataZone UE para Claude.
- Mythos es gated (acceso restringido a casos defensivos). https://learn.microsoft.com/azure/foundry/foundry-models/concepts/models-from-partners
- Implicancia: los términos de datos difieren por proveedor dentro de la misma consola. Si hay requisito de residencia UE, Claude no cumple hoy en Foundry.

**3. Diversidad como técnica de calidad — MATIZA**
- A favor: Cohere (Verga 2024) propone un panel de jueces de familias distintas, con menos sesgo intra-modelo y siete veces más barato. https://arxiv.org/abs/2404.18796
- En contra:
- "Correlated Errors in LLMs" (ICML 2025, más de 350 modelos): los modelos coinciden en un 60% de los casos en que ambos fallan. La correlación sube con la misma arquitectura o proveedor, y también entre modelos grandes de distinto proveedor. https://arxiv.org/abs/2506.07962
- "Nine Judges, Two Effective Votes" (may-2026): 9 jueces de 7 familias equivalen a unos 2 votos independientes, y el mejor juez individual iguala o supera al panel. https://arxiv.org/abs/2605.29800
- "Agreement Overstates Evidence" (sep-2026): la correlación entre jueces frontier es mayor, y el consenso ignora errores compartidos en hasta 28% de las comparaciones. https://arxiv.org/abs/2609.22512
- "Are LLM Evaluators Really Narcissists?" (ICML 2026): solo 51% de los casos de autopreferencia previos sobreviven a un control de línea base. Parte del sesgo medido es artefacto de incertidumbre. https://arxiv.org/abs/2601.22548
- Implicancia: usar un juez de otra familia ayuda, pero no es garantía. Combinarlo con verificación determinista (tests, linters, SAST) y con un set humano calibrado. No tratar el consenso entre modelos como evidencia independiente.

**4. Pruebas antes de adoptar o cambiar**
- Guía oficial de Microsoft (https://learn.microsoft.com/azure/foundry/foundry-models/concepts/model-migration):
- Congelar un dataset con criterios fijos.
- Reproducir sin cambios antes de ajustar.
- Medir calidad, latencia y costo.
- Hacer canary o shadow, y mantener rollback unos 30 días.
- Los benchmarks públicos son un filtro, no la meta.
- Para agentes, el trabajo de esquemas y herramientas pesa más que el de prompts.
- Los cambios de parámetros importan: Anthropic eliminó temperature, top_p y top_k en la versión de API 2026-10-21. https://platform.claude.com/docs/en/about-claude/model-deprecations
- Limitaciones de benchmarks:
- OpenAI dejó de reportar SWE-bench Verified (23-feb-2026): auditó 138 problemas y 59,4% tenían tests defectuosos. Todos los modelos frontier mostraron contaminación. https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/
- Luego retiró su recomendación de SWE-bench Pro (8-jul-2026): estima ~30% de tareas rotas. https://openai.com/index/separating-signal-from-noise-coding-evaluations
- METR (mar-2026): cerca de la mitad de los PRs que pasan SWE-bench no se fusionarían (296 PRs revisados por mantenedores). Cautela: eran modelos más viejos y con un solo intento. https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/
- METR time horizons: el resultado es sensible a la composición de tareas y solo 5 de 31 tareas largas tienen baseline humano (secundario). https://metr.org/blog/2026-01-29-time-horizon-1-1/
- Terminal-Bench 2.0: 28 de 89 tareas tienen defectos y 13 son hackeables, según papers (secundario). https://www.tbench.ai/news/leaderboard-integrity-update
- tau-bench: gpt-4o pasa menos de 25% en pass^8 de retail, es decir, es inconsistente (paper de 2024). https://arxiv.org/abs/2406.12045
- No determinismo: ni siquiera temperature 0 garantiza salidas idénticas. Thinking Machines lo atribuye a la falta de invarianza de batch (secundario, no leí el post original). https://simonwillison.net/2025/Sep/11/defeating-nondeterminism

**5. Riesgos operativos**
- Portabilidad de prompts: el paper "Model Drifting" (PromptBridge) muestra que un prompt optimizado para un modelo rinde bastante peor en otro. https://arxiv.org/abs/2512.01420 (abstract)
- Herramientas: los formatos difieren, por ejemplo `input_schema` de Anthropic vs `function` de OpenAI. "OpenAI-compatible" garantiza el esquema, no el comportamiento, y parámetros como `seed` pueden ignorarse en silencio (secundario). https://arxiv.org/pdf/2604.09360
- Cambios silenciosos:
- Postmortem de Anthropic (sep-2025): tres bugs de infraestructura degradaron respuestas durante semanas, con hasta 16% de requests afectados. https://www.anthropic.com/research/a-postmortem-of-three-recent-issues
- Postmortem de Claude Code (23-abr-2026): bajaron el esfuerzo de razonamiento por defecto, un bug de caché y un cambio de system prompt degradaron la calidad. La API no fue afectada. https://anthropic.com/engineering/april-23-postmortem
- Estudio de deriva de GPT-4 (2023): mismo nombre de modelo, comportamiento distinto en tres meses. https://arxiv.org/abs/2307.09009
- Deprecaciones:
- Foundry: los modelos GA de Anthropic, DeepSeek y Mistral tienen ciclo de 12 meses, no 18. Las fechas de retiro no son extensibles, el aviso mínimo es de 60 días (30 en preview) y los modelos preview se actualizan o se terminan a la fuerza. https://learn.microsoft.com/azure/foundry/openai/concepts/model-retirements
- Anthropic notificó el 30-sep-2026 el retiro de Sonnet 4.5 para el 30-nov-2026, es decir, en 4 días, y el 23-nov-2026 el de Opus 4.5 para el 22-ene-2027.
- Las fechas difieren por plataforma: Foundry lista Opus 4.5 en 2027-02-22. Hay que seguir el calendario de cada plataforma. https://learn.microsoft.com/azure/foundry/openai/concepts/model-retirement-schedule
- Implicancia: cada modelo suma un ciclo de re-evaluación cada 12 meses o menos. Inventariar modelos con su fecha de retiro y alertar desde la Models API.

**6. Modelos abiertos — MATIZA**
- Las cifras de vendors muestran una brecha cerrándose en SWE-bench Verified: Kimi K3 93,4% vs Claude Fable 5 95,0% (re-ejecución de Vals AI, según el blog de OpenHands, que vende agentes). Pero Verified está comprometido, K3 fue el modelo top más lento (619 s vs 182 s por tarea) y los pesos aún no estaban descargables al escribir. https://www.openhands.dev/blog/open-models-are-closing-the-coding-gap-2
- SIN EVIDENCIA de comparación independiente y revisada por pares para agentes de código.
- Calidad según el host: Moonshot creó un Vendor Verifier porque el comportamiento de tool calling varía entre proveedores que sirven los mismos pesos. https://www.kimi.com/blog/kimi-vendor-verifier
- Seguridad:
- NIST CAISI (sep-2025): agentes basados en DeepSeek fueron mucho más secuestrables que modelos de EE.UU. (no confirmé la cifra de "12 veces").
- Red teaming de CAISI (mar-2026): los 13 modelos frontier fueron atacados con éxito al menos una vez. Los ataques transfieren de modelos robustos a débiles. https://www.nist.gov/blogs/caisi-research-blog/insights-ai-agent-security-large-scale-red-teaming-competition
- Cadena de suministro: JFrog halló unos 100 modelos maliciosos en Hugging Face y el ataque nullifAI evadió Picklescan (feb-2025). https://jfrog.com/blog/jfrog-and-hugging-face-join-forces/
- SIN EVIDENCIA sobre vulnerabilidades de loaders de safetensors.
- Implicancia: los modelos abiertos tienen sentido para privacidad o costo, y su versión en Foundry evita gestionar pesos. Si se hospedan solos, exigir safetensors, hash de pesos y sandbox.

**7. Enrutamiento y resiliencia**
- Incidentes reales:
- Azure OpenAI Sweden Central cayó 7 horas el 27-ene-2026. https://www.theregister.com/2026/01/28/azure_openai_service_sweden/
- Azure OpenAI tuvo falla multirregión de ~8 horas en marzo-2026 (secundario).
- AWS us-east-1 cayó ~15 horas el 19-20-oct-2025. https://aws.amazon.com/message/101925
- Anthropic muestra muchos incidentes cortos en su status page. https://status.claude.com
- Prácticas oficiales: dos recursos en región primaria y secundaria detrás de un gateway con circuit breaker, y preferir Global o DataZone. API Management ofrece pools con prioridad y una unified model API en preview para multi-proveedor. https://learn.microsoft.com/azure/ai-foundry/openai/how-to/business-continuity-disaster-recovery
- Ojo con el failover de residencia: pasar de un modelo en Sweden Central a otro proveedor puede salir del perímetro de datos. Foundry model router enruta entre 45 modelos, pero está pensado para chat, y el router elige por prompt, así que el modelo puede cambiar entre turnos. https://learn.microsoft.com/azure/foundry/openai/concepts/model-router-how-it-works
- Implicancia: failover solo entre modelos ya evaluados (golden set) y que cumplan la misma política de datos. Failover a un modelo no evaluado es un cambio silencioso de comportamiento.

**PLAN MÍNIMO DE PRUEBAS PARA ADOPTAR O CAMBIAR UN MODELO**
1. Golden set propio congelado, con tareas reales de la fábrica y criterios fijos. Capturar trazas de producción desde ya, porque la captura no es retroactiva (Microsoft).
2. Replay sin cambios para fijar el baseline y luego ajustar prompts, esquemas de herramientas y parámetros. Registrar cada cambio.
3. Tool calling: reproducir trazas reales y medir validez de argumentos, secuencia y streaming. Medir consistencia con k repeticiones (pass^k de tau-bench).
4. Verificación determinista como juez principal (tests, SAST). Juez LLM de otra familia solo como complemento, calibrado con humanos.
5. Tareas largas de varias horas con medición de costo y latencia por tarea resuelta, no por token.
6. Seguridad: suite de prompt injection y secuestro de agente sobre las herramientas reales.
7. Residencia y términos de datos, y fecha de retiro. Alertas desde la Models API.
8. Canary o shadow, rollback de unos 30 días y evaluación continua sobre tráfico muestreado.
9. Re-ejecutar el set tras cada cambio de versión, y también periódicamente con el mismo modelo, por la deriva silenciosa.

**PRÁCTICAS QUE NO TENÍAMOS EN CUENTA**
1. Los benchmarks públicos de código están rotos o contaminados (OpenAI sobre Verified y Pro). Validar solo con datos propios no publicados.
2. Auditar el arnés y no solo el modelo: el postmortem de Claude Code atribuyó la degradación a esfuerzo por defecto, caché y system prompt, no a los pesos.
3. Los jueces de distintas familias tienen errores correlacionados (~2 votos efectivos de 9). Combinar con verificación determinista.
4. El mismo modelo servido por distintos hosts se comporta distinto en tool calling. Usar Vendor Verifier o su equivalente antes de aprobar un host.
5. Los parámetros de muestreo desaparecen de las APIs (temperature, top_p, top_k eliminados en API 2026-10-21), así que la reproducibilidad no puede depender de ellos.
