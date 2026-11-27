---
id: F09
tipo: revalidacion
tema: pruebas-y-verificacion
temas_secundarios: [modelos]
fecha: 2026-11-26
ronda: 3-revalidacion-2026
estado: sin-editar
---

# Re-validación 2026 (a)

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

RE-VALIDACIÓN (hoy 26-nov-2026). Nota: varias fuentes son secundarias; lo marco. Los nombres de modelos son los que figuran en las fuentes.

**1. Benchmarks de código creíbles (E)**
VEREDICTO: SIGUE VIGENTE y se agrava.
- OpenAI auditó 138 problemas de SWE-bench Verified que o3 no resolvía: 59,4% con tests o enunciados defectuosos (solo ese subconjunto, no todo el benchmark). Dejó de reportarlo el 23-feb-2026. https://openai.com/index/why-we-no-longer-evaluate-swe-bench-verified/ (primaria, sólida). La retirada posterior de SWE-bench Pro (8-jul-2026, ~30% de 731 tareas rotas) solo la confirmé por prensa y agregadores, no por el post de OpenAI: https://the-decoder.com/openai-finds-roughly-30-percent-of-popular-ai-coding-test-is-broken/ (secundaria, reciente-débil).
- METR (10-mar-2026): 296 PRs, 4 maintainers, 3 repos. Se merge ~24 puntos menos de lo que da el grader. Modelos de 2025 (Claude 3.5 a Sonnet 4.5, GPT-5). Sin CI y con un solo intento. Su hallazgo robusto es el nivel, no la tendencia. https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/ (primaria, reciente pero con modelos viejos y n pequeño). La página de time horizons dice "no longer actively maintained" (8-sep-2026) y que más de 16h no es fiable: https://metr.org/time-horizons
- Terminal-Bench 2 quedó superado: tbench.ai reporta la v4.1 (top: Copilot Fusion 71,2%). Una auditoría (jun-2026, modelos de la gen Gemini 3.1 / Opus 4.7) halló 16% de 1.968 tareas hackeables: https://arxiv.org/abs/2606.08960 (preprint, reciente-débil).
- Más creíbles hoy: evals con set privado (Artificial Analysis v5 pone 60% de peso en evals privadas: https://artificialanalysis.ai/methodology/intelligence-benchmarking, primaria); SWE-bench Live exige trayectorias desde ago-2026, pero su leaderboard no cargó (SIN EVIDENCIA de puntajes): https://swe-bench-live.github.io/. SWE-Lancer: SIN EVIDENCIA 2026. Sucesores de tau-bench (tau2, tau3): solo blogs, sin verificación primaria.
- Evals internas: SIN EVIDENCIA de costos en dólares u horas. Solo guías de blogs (últimos ~50 PRs mergeados, pass^k, costo por cambio aceptado). Un preprint con coautor de Epoch halló que el ruido entre corridas supera la diferencia entre agentes, y que hacen falta de decenas a más de 100 corridas: https://arxiv.org/abs/2609.33812
- Implicancia: no uses ningún score público como gate. Construye un set propio congelado, con repeticiones y con métrica de "mergeable".

**2. Abiertos vs cerrados (E)**
VEREDICTO: CAMBIÓ. La evidencia nueva CONTRADICE "brecha cerrándose".
- AA 30-abr-2026, con GPT-5.5 y Kimi K2.6: brecha de ~6 puntos. En TerminalBench Hard, abiertos 43-46% vs 61%. https://artificialanalysis.ai/articles/recent-open-weights-model-launches (primaria).
- AA Index v5 (27-oct-2026), según una lectura secundaria: Opus 5.5 con 58 y los abiertos DeepSeek V4.1 Flash 1017 y GLM-5.3 con 32. https://www.implicator.ai/artificial-analysis-index-v5-open-model-gap/ (secundaria). AA advierte que las versiones del índice no son comparables entre sí.
- Preprint EC-SWE (9-nov-2026, 100 tareas, 5 corridas): Opus 5.5 67,3% vs abiertos 32-34%. https://arxiv.org/abs/2611.13246 (reciente-débil).
- Host: Vals Inference Provider Index (actualizado 10-nov-2026; DeepSeek V4.1 Flash, Kimi K3, MiniMax M3; tareas agénticas). https://www.vals.ai/benchmarks (primaria). Los detalles vienen solo de un agregador: el mismo modelo cuesta hasta 2,3x más según el proveedor, y Kimi K3 en Legal cae de 75,8% a 60,6% entre proveedores. https://alphasignal.ai/news/vals-ai-finds-the-same-open-weight-model-costs-2-3x-more-depending-on-provider (secundaria). El Kimi K2 Vendor Verifier (nov-2025, K2-thinking) muestra éxito de tool calls de 100% en el endpoint oficial y 85,8% en Vertex: https://github.com/MoonshotAI/K2-Vendor-Verifier (primaria vendor, EVIDENCIA VIEJA). Azure Foundry como host: SIN EVIDENCIA.
- Implicancia: el modelo abierto es una variable de despliegue. Evalúa modelo, host y harness como un par, y no uses abiertos en producción sin pasarles tu eval.

**3. Cuota, regiones y costos (P, docs oficiales de hoy)**
VEREDICTO: CAMBIÓ.
- Desde el 7-may-2026 la cuota es por suscripción: Global Standard es un pool único entre regiones, y Data Zone Standard un pool por zona (solo US, EU o APAC; no hay zona LatAm). https://learn.microsoft.com/en-us/azure/foundry/foundry-models/quotas-limits (oficial, sólida). Elegir región ya no sirve para conseguir cuota en Global Standard.
- Hay 7 tiers (Free, 1 a 6), con ascenso automático por consumo. Defaults de GPT-6.x en Global Standard: Tier 1 = 250K TPM, Tier 3 = 2,5M, Tier 6 = 15M. Los Tier 5-6 traen cuota de GPT-6 por defecto. https://learn.microsoft.com/azure/foundry/openai/quotas-limits
- Brazil South tiene en Global Standard los GPT-5.6 y GPT-6.x, DeepSeek V4, Kimi, Mistral y Grok. En Regional Standard prácticamente no hay modelos nuevos. https://learn.microsoft.com/en-us/azure/foundry/foundry-models/concepts/models-sold-directly-by-azure-region-availability
- Claude: solo Global Standard y Data Zone Standard (US), este último solo para la versión alojada en Azure. No está en Brazil South; sí en East US 2, Central US, South Central US y otras. Los claude-fable-5.x están solo en East US 2 y en la versión alojada por Anthropic. Defaults de Claude: pago por uso 40 RPM y 40K ITPM, fable-5.x en 0, Enterprise/MCA-E 10.000 RPM y 10M ITPM. No sirven suscripciones CSP ni de solo créditos. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/claude-models-quotas-limits
- Aumentos: se piden por el portal (en preview) o por formulario. Se atiende por orden y con prioridad a quien usa su cuota actual. Free Tier no es elegible. Los modelos de partners "generalmente" no admiten aumentos. PTU puede tardar días, y tener cuota no garantiza capacidad. Tiempo de aprobación de TPM: SIN EVIDENCIA oficial.
- Precio por región: SIN EVIDENCIA de cifras (las páginas de precios no cargaron valores). Los docs dicen que Global es el más barato y que Batch da 50% de descuento.
- Fuera de Azure: Bedrock y Vertex quedaron SIN EVIDENCIA oficial verificada. Solo hay material secundario sobre Bedrock, y un caso de aumento en ~2 semanas de ago-2025 (EVIDENCIA VIEJA).
- Implicancia: la fábrica puede correr en East US 2, que tiene el catálogo más amplio. Hay que tener claro que Claude y Global Standard dependen de capacidad compartida. Con una sola nube hay riesgo de cuota y de capacidad, no de región.

**4. Multimodelo y gateways (S/P)**
VEREDICTO: MATIZA.
- APIM unified model API: traduce solo Chat Completions y Anthropic Messages, con alias de modelo y failover. Está GA en tiers V2, aunque otra página lo llama preview. https://learn.microsoft.com/azure/api-management/unified-model-api (oficial). GPT-5.6 y GPT-6.x documentan las tools como solo Responses API, así que hay que probar que el gateway las soporte.
- Capa OpenAI-compat de Anthropic: la propia Anthropic dice que no es production-ready. Ignora `strict`, no tiene prompt caching, no devuelve el thinking, ignora `reasoning_effort` y `seed`. Da 400 con `temperature` menor a 1 en Claude 4.7 o posterior, y con tool_choice forzado en Opus 5.5 y Sonnet 5.5. https://platform.claude.com/docs/en/api/openai-sdk (oficial).
- LiteLLM: compromisos de cadena de suministro en mar-2026 (v1.82.7 y 1.82.8) y el 21-oct-2026 (v1.107.0, también en imágenes Docker). https://www.microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/ (primaria). Además hay una SQLi con CVSS 9,3, solo por fuente secundaria.
- Failover entre modelos sin evaluar: lo desaconsejan fuentes secundarias (se pierden caché y esquemas). La guía de migración de Microsoft pide eval congelada y rollback.
- Implicancia: failover solo entre pares evaluados. Gateway administrado o con hashes fijados, y tool schemas por modelo.

**5. Deprecaciones (P)**
VEREDICTO: CAMBIÓ.
- El estándar GA ahora es 18 meses. Para Anthropic, DeepSeek, Fireworks y Mistral siguen siendo 12. Grok desde 4.7, mínimo 6. Fireworks avisa con 15 días. Aviso GA de al menos 60 días, preview de 30. El reemplazo se anuncia unos 90 a 120 días antes. No hay prórrogas. https://learn.microsoft.com/azure/foundry/openai/concepts/model-retirements (oficial).
- Retiros en 2026: gpt-5.x-chat el 29-jun, sora-2 el 15-jul, gpt-4o Regional Standard el 31-mar, o3 y o4-mini el 19-nov, y claude-sonnet-4-5 el 30-nov, es decir en 4 días. https://learn.microsoft.com/azure/foundry/openai/concepts/model-retirement-schedule. Los previews de DeepSeek V4.x viven unos 3 a 5 meses.
- Las deployments Standard se auto-actualizan (`versionUpgradeOption`); Provisioned no.
- Herramientas: Models API (`lifecycleStatus`, `deprecation`), alertas de Service Health filtrando "Azure OpenAI Service", y el correo va solo a los owners de la suscripción.
- Implicancia: construye un inventario propio que consulte la Models API. Redirige los avisos a los equipos. Fija `NoAutoUpgrade` en los modelos evaluados y migra a tiempo.

**Qué debería caducar o revisarse de la conclusión previa**
- "Brecha abierto-cerrado cerrándose": invertida en los índices con evals privadas (puntajes de v5 solo vía lectura secundaria).
- "SWE-bench Pro como alternativa": también retirado según prensa, no confirmado en el post primario de OpenAI. Terminal-Bench 2 está superado (hoy 4.1).
- "12 meses en Foundry": ahora aplica solo a 4 proveedores; el resto tiene 18.
- "Cuota por región": en Global Standard la cuota es por suscripción.
- METR time horizons: la página ya no se mantiene, y la evidencia de METR sobre PRs usa modelos de 2025.
- "APIM unified API resuelve el multimodelo": solo cubre dos formatos de API.

**Prácticas nuevas de 2026 que no teníamos**
1. Verificar trayectorias y endurecer los verificadores (SWE-bench Live desde ago-2026). https://swe-bench-live.github.io/
2. Tratar al host como variable y re-medirlo cada pocas semanas. https://www.vals.ai/benchmarks
3. Cadena de suministro del gateway: lock con hashes, digests de imagen y rotación de claves. https://www.microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/
4. Quota tiers y ciclo de vida por API, con proceso de migración de 6 fases. https://learn.microsoft.com/azure/foundry/foundry-models/concepts/model-migration
