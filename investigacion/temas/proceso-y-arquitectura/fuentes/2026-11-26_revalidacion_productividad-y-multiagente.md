---
id: F10
tipo: revalidacion
tema: proceso-y-arquitectura
temas_secundarios: [pruebas-y-verificacion]
fecha: 2026-11-26
ronda: 3-revalidacion-2026
estado: sin-editar
---

# Re-validación 2026 (b)

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

RE-VALIDACION AL 26-NOV-2026. Resumen: ninguna de las 5 conclusiones se invierte. Cuatro se matizan y una cambia de forma.
Aviso: casi todo lo de 2026 es preprint o blog de vendor. Las lecturas de los PDF de arXiv fueron parciales (solo abstract), y los nombres de modelos y cifras vienen como los devolvió cada fuente. No verifiqué los PDF completos.

**1. Productividad y calidad con IA (E) -> MATIZA (sentido sigue; cuello de botella confirmado con mas datos)**
- METR, 24-feb-2026 (datos desde ago-2025; herramientas citadas: Claude Code y Codex; no nombra modelos). Son 57 devs, 143 repos, más de 800 tareas.
- Devs que repiten: -18% de tiempo (IC -38% a +9%). Devs nuevos: -4% (IC -15% a +9%). Aquí "−" es MENOS tiempo, o sea más rápido.
- METR lo llama "evidencia muy débil": entre 30% y 50% de los devs retuvieron tareas que no querían hacer sin IA, y el tiempo no se pudo medir con varios agentes en paralelo. Rediseña el estudio.
- Fuente: https://metr.org/blog/2026-02-24-uplift-update/ (primaria). Calidad: reciente-débil. No hay RCT nuevo con agentes actuales.
- Harvard (Chen y Stratton), 718 firmas, ene-2021 a mar-2026, agentes de código. Es un working paper sin peer review, con datos de Jellyfish.
- Líneas +30%, commits +20%, PRs +23%. Issues resueltos: efecto no distinguible de cero.
- Tiempo PR-a-merge +49% (de 7,03 días). PRs con change request +12 puntos. Comentarios de revisión por PR +35%.
- Los agentes de revisión generan solo 23% de los comentarios. Fuente: https://fion.ac/jellyfish.pdf. Calidad: reciente-sólida (n grande, DiD, pero sin peer review).
- Caso empresarial (arXiv 2607.01904, 802 devs y 196k PRs hasta abr-2026): la meta de "2x" de PRs se alcanzó en el mes 10. La carga de revisión por revisor se duplicó. Es un caso único, sin aleatorización.
- Microsoft (arXiv 2607.01418), rollout de Claude Code y Copilot CLI a decenas de miles de ingenieros en 2026: +24% de PRs mergeados, sostenido 4 meses. El PR mergeado es solo un proxy.
- Faros 2026, "Acceleration Whiplash", 22k devs: review 5x, incidentes por PR 3x, bugs por dev +54%, despliegues/semana -11,7%. Es telemetría de vendor, sin modelos nombrados y sin replicación.
- DORA: el informe "ROI of AI-Assisted Software Development" (2026.01, InfoQ 11-may-2026) no es una encuesta nueva. Repite "amplificador", "verification tax", J-curve y "instability tax". Sus cifras de ROI son un modelo ilustrativo, no medición.
- METR 10-mar-2026: cerca de la mitad de los PRs que pasan SWE-bench no se mergearían (unos 24 puntos menos). Se midió con agentes de mediados de 2024 a fines de 2025; el más nuevo fue Claude 4.5 Sonnet. https://metr.org/notes/2026-03-10-many-swe-bench-passing-prs-would-not-be-merged-into-main/
- Veredicto: la revisión sigue siendo el cuello de botella, y ahora con 4 fuentes independientes. La magnitud de la ganancia neta sigue sin resolverse y METR cree que hoy es mayor que en 2025.
- Implicancia: la plataforma debe medir tiempo de revisión, tasa de cambios solicitados e incidentes. No debe medir solo volumen de PRs. Hay que presupuestar capacidad de revisión.

**2. No usar multiagente por defecto (E/S) -> MATIZA (sigue vigente para escritura paralela; cambió para roles de lectura y revisión)**
- Cognition, abr-2026, https://cognition.ai/blog/multi-agents-working (vía ZenML; no leí el original). Revierte en parte su postura de 2025.
- Principio: solo un agente escribe. Los demás aportan inteligencia sin ejecutar acciones.
- Funciona un agente revisor con contexto limpio: 2 bugs por PR de Devin, 58% graves.
- Funcionan la delegación jerárquica manager-hijos y la escalación a un modelo mayor ("smart friend") entre modelos frontier de distintos proveedores.
- Rechaza los enjambres no estructurados. Calidad: reciente, dato de vendor.
- arXiv 2611.33893 (25-nov-2026, GPT-5.6 Sol y GPT-6.1 Sol; réplica pequeña con Opus 5.5): subagentes paralelos suben 1 a 5 puntos en tareas típicas, a hasta 3,8x el costo. Ganan más en tareas difíciles. Una frase de prompt ("revisá el programa de referencia") recupera casi todo el beneficio. La ventaja se achica con modelos más nuevos. Calidad: reciente, preprint. Este es el mejor soporte actual del "no por defecto".
- Google, "Towards a Science of Scaling Agent Systems", 180 configuraciones, GPT, Gemini y Claude (dic-2025, v3 abr-2026): multiagente +81% en tareas paralelizables y -39% a -70% en tareas secuenciales. Los agentes independientes amplifican errores 17,2x; con orquestador, 4,4x. https://arxiv.org/abs/2512.08296 Calidad: reciente-sólida.
- Anthropic, 5-feb-2026, 16 agentes con Opus 4.6: unos 20.000 USD para un compilador C de 100.000 líneas. Fue el único caso que apareció en la búsqueda. Hubo arnés diseñado por humanos y sin orquestador. Falló cuando la tarea no era descomponible, y el compilador tiene límites que el propio post reconoce. https://www.anthropic.com/engineering/building-c-compiler
- Implicancia: la regla pasa de "no multiagente" a "un solo escritor por tarea; multiagente solo para revisión independiente, escalación o descomposición verificable". Cuidado con un dato: el estudio de Google dice que los resultados dependen de la tarea.

**3. TDD micro-cíclico y SDD (E/P) -> MATIZA (SDD maduró en adopción, no en evidencia causal)**
- TDAD (arXiv 2603.17973, Qwen3-Coder local, 100 instancias SWE-bench Verified): el TDD verboso empeoró las regresiones (9,94%). Un mapa de impacto de tests las bajó de 6,08% a 1,82%. No mide tokens. Reciente-débil, y con un modelo viejo.
- Sobre SDD (arXiv 2608.25202; 21 entrevistas, 266 repos): se usa de forma selectiva. Los specs se desactualizan, el agente se desvía, y un equipo reportó 2-3x más tokens. Otro: "no pudimos probar que mejoró el código". Asociativo, sin causalidad.
- Auditoría con Claude Code (Opus 5; arXiv 2611.05094): sin grupo control. El orquestador "es el punto débil" porque juzga sus propios checks.
- Thoughtworks: SDD sigue en Assess (nov-2025, ya no figura en la edición actual). Spec Kit en Assess (abr-2026) y OpenSpec subió a Trial. No hay datos de Tessl. https://www.thoughtworks.com/radar/techniques/spec-driven-development
- Veredicto: SIGUE VIGENTE que no hay RCT que pruebe un beneficio. CAMBIÓ que hay adopción real (OpenSpec, Spec Kit y Kiro en decenas de miles de repos) y que Thoughtworks pone "feedback sensors" y "agent skills" en Trial.
- Implicancia: usar specs ligeros y tests como sensor de retroalimentación (CI), no el ciclo TDD micro por agente.

**4. Fábricas autónomas y costo por tarea (E/P) -> MATIZA; el costo sigue SIN EVIDENCIA PÚBLICA sólida**
- dotnet/runtime: 878 PRs, 535 mergeados (67,9%), revert 0,6% frente a 0,8% humano, mayo-2025 a mar-2026 (vía blogs, sin fuente primaria leída). Una cifra de tercero de oct-2026 da 75% con otra fórmula. Un resumen secundario dice que los PRs con commits humanos llegan a 86%, frente a 55% de los totalmente autónomos.
- Stripe Minions (blog primario, 9-feb-2026): más de 1.000 PRs mergeados por semana, todos revisados por humanos, tope de 2 rondas de CI. Cero dólares publicados. https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents
- Spotify Honk: cifras de volumen que varían por fuente. Una cobertura dice que la revisión humana es ahora la restricción.
- Costo: arXiv 2604.22750 (8 LLMs frontier de la era 2025, SWE-bench Verified): 1000x más tokens que el chat, 30x de varianza entre corridas de la misma tarea, y los modelos subestiman su propio costo. Medianas de 3,26 USD por tarea en benchmark. Para el costo por PR mergeado solo hallé blogs (ejemplos de 7,64 a 121 USD); LinearB reporta 32,7% de aceptación de PRs de agentes frente a 84% humano.
- Fallas: PRs agénticos rechazados con abandono del revisor como patrón más frecuente y 18% por tests fallidos (AIDev, MSR 2026). El post de Anthropic advierte que pasar tests no es lo mismo que haber terminado.
- Casos de entrega a clientes o estilo FDE: SIN EVIDENCIA verificable. Solo hallé comentarios de mercado y vendors (Cognition con Nubank). No hay datos auditados de márgenes de consultoras.
- Implicancia: la plataforma debe registrar costo por PR mergeado, incluyendo sesiones abandonadas, y la tasa de intervención humana. Eso es justo lo que no existe públicamente.

**5. Router de modelos (E/P) -> MATIZA (SIGUE VIGENTE que los routers aprendidos no baten el baseline; el mercado igual los vende)**
- LLMRouterBench (arXiv 2601.07206, ene-2026; 33 modelos, 21 datasets): muchos routers rinden parecido, y varios, incluido uno comercial, no baten de forma confiable a una baseline simple. Brecha de ~19% al oráculo. Un blog (no el paper) atribuye -24,7% a OpenRouter. Calidad: reciente-sólida.
- "When Routing Collapses" (arXiv 2602.03478, sobre RouterBench 2024): los routers convergen al modelo más caro al subir el presupuesto. Fuente leída vía blog.
- En producción: Microsoft Foundry model router (doc oficial, ~45 modelos, 18-nov-2026) ofrece modos Balanced/Cost/Quality, subconjuntos como compuerta de cumplimiento, failover y afinidad de sesión. La propia doc recomienda evaluar contra tu modelo actual con tus prompts. Cognition usa escalación entre modelos frontier. Los blogs de planner frontier + ejecutor barato son marketing sin verificar.
- Implicancia: arrancar con reglas estáticas por rol (planificar frente a ejecutar), failover y evaluación propia contra un modelo único. No adoptar un router entrenado sin esa prueba.

**Qué debería caducar o revisarse**
- "METR 19% más lento" como dato vigente: es de principios de 2025. Hoy el mejor dato es ambiguo, y METR cree que hoy sería menos negativo.
- "No multiagente" como regla absoluta: reformular como un solo escritor, más revisor independiente.
- "Sin datos de costo": sigue casi cierto, pero ya hay datos de tokens por tarea y de costo por PR (blogs); medirlo debe ser un requisito de la plataforma.
- El descarte de SDD por evidencia débil: sigue débil, pero la adopción y Thoughtworks en Trial para OpenSpec lo vuelven una opción razonable y barata.
- Evidencia de modelos 2024-2025 (RouteLLM, MAST, TDD de 3-8,5x): EVIDENCIA VIEJA. No hallé réplica con modelos 2026 para MAST ni para el TDD.

**Prácticas nuevas de 2026 que no teníamos en cuenta**
1. Revisor independiente con contexto limpio como patrón multiagente aceptado (Cognition, Devin Review).
2. Topes duros de iteración de CI (2 rondas en Stripe) y "feedback sensors" (Thoughtworks Radar vol. 34).
3. Evaluar mergeabilidad humana y no solo tests: METR, 10-mar-2026.
4. Subconjuntos de modelos como control de cumplimiento más failover (Microsoft Foundry model router, doc oficial).
