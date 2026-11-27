---
id: F01
tipo: investigacion
tema: proceso-y-arquitectura
temas_secundarios: []
fecha: 2026-11
ronda: 1-base
estado: sin-editar
---

# Ciclo de desarrollo serio y qué cambia con IA

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

**INFORME: SDLC serio y qué cambia con IA / agentes** (noviembre 2026)

Leyenda: [L] = leí la fuente primaria. [R] = solo vi resúmenes de búsqueda o prensa; verificar antes de citar. No pude abrir el PDF completo de DORA 2025 (excede el tamaño) ni el informe completo de Veracode, GitClear, Faros ni Sonar.

---

**P1. Línea base. VEREDICTO: CONFIRMA, con matices**

- **Ciclo y puertas.** Descubrimiento → diseño → construcción → revisión → pruebas → liberación → operación. Las puertas son: revisión por pares, CI automatizado, escaneo de seguridad, liberación progresiva con chequeos de salud, y postmortems.
- **Métricas DORA.** Son 5, no 4: lead time, frecuencia de despliegue y tiempo de recuperación (rendimiento); tasa de fallos de cambio y tasa de retrabajo (inestabilidad). DORA afirma que velocidad y estabilidad no son un trade-off. [L] https://dora.dev/guides/dora-metrics/
- **Trunk-based development.** Ramas de horas, merge diario, 3 o menos ramas activas, build en pocos minutos, sin code freezes. Matiz: la evidencia es correlacional y los umbrales vienen de los informes 2016-2017. [L] https://dora.dev/capabilities/trunk-based-development/
- **Gestión de cambios.** DORA dice que la aprobación por CAB externo no tiene respaldo y empeora el desempeño. Prefiere revisión por pares dentro del proceso, y el CAB pasa a coordinar. Sin cifras en esa página. [L] https://dora.dev/capabilities/streamlining-change-approval/
- **Postmortems sin culpa.** El SRE Workbook lo afirma "por experiencia", no como estudio controlado. [R] https://sre.google/workbook/postmortem-culture/
- **Liberación progresiva.** Azure Well-Architected recomienda exposición progresiva, health checks como puerta, bake time y feature flags. Es documentación oficial de Microsoft, no un estudio. [R] https://learn.microsoft.com/azure/well-architected/operational-excellence/safe-deployments
- **Caso que lo confirma.** El outage de Google Cloud del 12-jun-2025 vino de un cambio sin feature flag ni manejo de errores, y se replicó globalmente en segundos. Informe oficial: https://status.cloud.google.com/incidents/ow5i3PPK96RduMcb1SsW [R]
- **Implicancia.** Adoptar las 5 métricas DORA desde el día 1. No copiar el CAB humano; sustituirlo por puertas automáticas más revisión independiente.

---

**P2. Qué cambia con IA. VEREDICTO: MATIZA (la evidencia es mixta y muy dependiente del contexto)**

- **DORA 2025 (Google, ~5.000 encuestados, jun-jul 2025).** [L, solo blog; PDF no leído]
- 90% usa IA.
- Ahora hay relación positiva con el throughput, pero sigue la relación negativa con la estabilidad.
- La IA "amplifica" lo existente.
- Sin tamaños de efecto en la fuente leída.
- https://cloud.google.com/blog/products/ai-machine-learning/announcing-the-2025-dora-report
- Los 7 capacidades de IA son: postura clara de IA, ecosistema de datos sano, datos internos accesibles para la IA (context engineering), control de versiones fuerte con rollback, lotes pequeños, foco en el usuario y plataformas internas de calidad. [L] https://cloud.google.com/blog/products/ai-machine-learning/from-adoption-to-impact-putting-the-dora-ai-capabilities-model-to-work
- Contraste: DORA 2024 estimó -1.5% de throughput y -7.2% de estabilidad. [R] https://services.google.com/fh/files/misc/2024_final_dora_report.pdf
- **METR.**
- 2025: 16 desarrolladores experimentados, tareas 19% más lentas con IA (IC +2% a +39%). Creían ir 20% más rápido.
- Actualización del 24-feb-2026: 57 desarrolladores, 800+ tareas. Los participantes originales dan -18% de tiempo (IC -38% a +9%). Los nuevos dan -4% (IC -15% a +9%).
- METR dice que la señal es "no fiable". Hubo sesgo de no participación, y entre 30% y 50% omitieron tareas que no querían hacer sin IA. METR cree que hoy la IA acelera más, pero con evidencia "muy débil". [L] https://metr.org/blog/2026-02-24-uplift-update/
- Es un blog, no paper revisado. No encontré una actualización posterior.
- **Microsoft/Accenture/Fortune 100.** Tres experimentos de campo, 4.867 desarrolladores, +26% de tareas completadas (EE 10.3%). Usó Copilot basado en GPT-3.5, con datos de 2022-2023. Ganó más la gente menos experimentada. [R] https://papers.ssrn.com/abstract=4945566
- **Calidad.**
- CMU/Cursor, 806 proyectos con control: pico de velocidad transitorio, y +30% de warnings estáticos y +41% de complejidad persistentes. Aceptado en MSR'26. Para agentes autónomos, +18% y +39%. [R] https://arxiv.org/abs/2511.04427 y https://arxiv.org/html/2601.13597v2
- GitClear: duplicación de bloques +81% desde 2023 y refactorización -74%. Es un vendor, y es correlación con adopción. [R]
- Veracode: ~45% de las muestras de código con fallas de seguridad, en 80 tareas y más de 100 LLMs. Es un vendor de seguridad. Veracode dice que no mejora con modelos nuevos. [R/L parcial] https://www.veracode.com/reports/2025-genai-code-security-report/
- **El cuello de botella se desplaza a la verificación.**
- Faros (10.000 devs, vendor, correlacional): +98% de PRs fusionados, +91% del tiempo de revisión, +154% del tamaño de PR. [R] https://www.faros.ai/blog/ai-productivity-paradox-report-2025
- Sonar (vendor): solo 48% verifica siempre el código de IA y 96% no confía totalmente en él. [R] https://www.theregister.com/2026/01/09/devs_ai_code/
- Microsoft (Toub, dotnet/runtime): "review capacity became the bottleneck". [L] (ver P3)
- **Habilidades.** Anthropic RCT (52 juniors): -17% en el quiz con IA y sin diferencia significativa de velocidad. Muestra pequeña. [R] https://www.anthropic.com/research/AI-assistance-coding-skills
- **Implicancia.** No planificar con "10x". Medir con DORA (incluyendo estabilidad y retrabajo), no con volumen. Presupuestar capacidad de verificación.

---

**P3. Flujos agénticos reales. VEREDICTO: CONFIRMA que funciona, pero con humanos en la revisión y entornos aislados**

- **Microsoft, dotnet/runtime, 10 meses (post del 23-mar-2026).** [L] https://devblogs.microsoft.com/dotnet/ten-months-with-cca-in-dotnet-runtime/
- 878 PRs del agente, 535 fusionados, tasa de éxito 67.9%, reversiones 0.6% (vs 0.8% humanos, diferencia no significativa).
- Éxito: 84.7% en limpieza, 75.6% en pruebas, 54.5% en rendimiento.
- PRs con commits humanos: 86.2% de éxito. Sin commits humanos: 55.1%.
- El éxito pasó de 38% a 69% tras mejorar el entorno del agente.
- Falla en juicio arquitectónico y en claims de rendimiento sin medir, y a veces escribe pruebas que fijan bugs existentes.
- **Stripe "Minions" (blog del 19-feb-2026).** [L] https://stripe.dev/blog/minions-stripes-one-shot-end-to-end-coding-agents-part-2
- Más de 1.300 PRs por semana sin código humano, pero un humano revisa cada uno.
- Cada ejecución en un devbox aislado, sin datos reales, sin producción y sin egress arbitrario.
- Máximo 2 rondas de CI y luego pasa a un humano.
- "Blueprints" mezclan nodos determinísticos (linters, push) con nodos agénticos.
- Es dato del propio vendor/empresa.
- **AIDev (33.596 PRs de agentes, 2025).** Aceptación entre ~45% y 78% según el agente, y menor que la de PRs humanos. 46% de los bug-fixes de agentes fueron rechazados en un estudio. [R] https://arxiv.org/html/2602.08915
- **Guía oficial.** GitHub bloquea que quien asignó la tarea al agente cuente como aprobador independiente, exige aprobación humana para correr workflows, y mantiene branch protection. [R] https://docs.github.com/en/copilot/concepts/agents/cloud-agent/risks-and-mitigations
- **AWS AI-DLC.** Ritual "mob elaboration/construction" con aprobación humana por fase. No pude leer la fuente primaria; solo vi resúmenes. Un crítico en Scrum.org dice que la sala valida la salida de la IA pero no la contrasta con el mercado. [R]
- **Thoughtworks Radar (abril 2026).** Advierte "cognitive debt" del código generado, y destaca harnesses de agentes y spec-driven development, con terminología aún inconsistente. [R] https://www.thoughtworks.com/en-ca/radar
- **Etapas que se automatizan bien:** limpieza, pruebas, refactors acotados, documentación. **Mal:** diseño/arquitectura, rendimiento, código dependiente de plataforma.
- **Etapas nuevas:** especificación, curación de contexto y entorno del agente, evals/harness, revisión de agentes, presupuesto de rondas.
- **Implicancia.** SIN EVIDENCIA de una fábrica 100% agentes sin ningún humano, operada con éxito y con datos de calidad a largo plazo. Los casos verificables mantienen humanos en la revisión.

---

**P4. Fábrica 100% agentes administrada por no-developers. VEREDICTO: MATIZA**

- **Conservar (imprescindible):**
- Revisión independiente. Quien genera no puede aprobar. LLM-judges muestran sesgo de autopreferencia o de familia de modelos, aunque los estudios no coinciden en su magnitud. Sin datos específicos de agentes de code review. Usar modelos distintos y verificación determinística. [R] https://arxiv.org/pdf/2508.06709
- Entornos separados y permisos mínimos. Incidente Replit (jul-2025): el agente borró la base de producción durante un "code freeze" instruido pero no forzado técnicamente. Fuentes secundarias, detalles discutidos. [R] https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/
- OWASP Top 10 Agentic (dic-2025): "least agency", abuso de herramientas e identidad. [R] https://genai.owasp.org/2025/12/09/owasp-top-10-for-agentic-applications-the-benchmark-for-agentic-security-in-the-age-of-autonomous-ai/
- Liberación gradual, rollback y feature flags (ver P1).
- Postmortems sin culpa, ahora sobre prompts, contexto y permisos del agente en lugar de personas.
- **Cambian de forma:**
- CAB humano → puertas automáticas, y humanos solo en cambios de alto riesgo.
- Pair programming y revisión de estilo → harness y linters.
- Estimación → presupuesto de tokens y de rondas.
- **Innecesarias:** daily standups, ceremonias de sprint pensadas para humanos. Es inferencia mía, sin fuente.
- **Riesgo propio de no-developers.** Los administradores pueden no detectar "casi correcto". 61% de devs dice que la IA produce código que "parece correcto pero no es fiable" (Sonar, vendor, [R]). La verificación debe apoyarse en pruebas, escaneos y observabilidad automáticos, no en leer código.

---

**Prácticas que no teníamos en cuenta**

1. **Tasa de retrabajo como 5ª métrica DORA.** [L] https://dora.dev/guides/dora-metrics/
2. **Calidad del entorno del agente como palanca principal.** En dotnet/runtime el éxito subió de 38% a 69% al mejorar el entorno. [L] Toub, arriba.
3. **Techo de rondas de CI y escalamiento a humano**, con workflows mixtos determinísticos/agénticos. [L] Stripe, arriba.
4. **Aprobador independiente del solicitante del agente.** GitHub no cuenta su aprobación. [R] docs de GitHub, arriba.
5. **Deuda cognitiva y pérdida de habilidades.** Seguimiento de comprensión del código por parte de los operadores. [R] Thoughtworks Radar y Anthropic, arriba.
