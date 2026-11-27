---
id: F27
tipo: investigacion
tema: seguridad-de-apps-entregadas
temas_secundarios: [pruebas-y-verificacion, proceso-y-arquitectura, auditoria-y-observabilidad]
fecha: 2026-11-27
ronda: 7-proceso-completo
estado: sin-editar
---

# Seguridad de las apps entregadas cuando las escriben agentes de IA

> Nota de método. Leí en la fuente (WebFetch, resumen de modelo auxiliar): páginas de Veracode (landing y dos comunicados), página de CSET y su PDF (con pdftotext), advisory de LiteLLM, blog de Microsoft sobre LiteLLM 1.107.0, abstracts de arXiv (2406.10279, 2610.10659, 2602.05868, 2607.12089, 2510.09023), README de OWASP LLM Top 10, cheat sheet de OWASP, blog de Meta, blog de GitGuardian, artículo de Datadog. Solo vi en resúmenes de búsqueda: BaxBench, Georgia Tech Vibe Security Radar (el sitio dio 403), alerta de CISA sobre Shai-Hulud, casos de slopsquatting, auditorías de apps de Lovable. Esos ítems van marcados. No revisé el registro de hallazgos para IaC ni LiteLLM como filas: el 3,2 a 3,9× (arXiv 2608.28021) y LiteLLM figuran solo en informes de `fuentes/` y en el HTML; no los releí.

## Pregunta
Qué riesgos de seguridad tienen las apps entregadas al cliente cuando las escribe un agente, y qué controles los reducen con respaldo.

## Hallazgos

**1. Vulnerabilidades del código generado**

- **Afirmación:** Veracode, edición jul-2026: promedio de aprobación de seguridad 56 % (44 % de tareas con falla), casi sin cambio en un año. Mejor modelo GPT-5.5 con 68 %; peor, Qwen3.7-max con 50 %. Tamaño de modelo con poco efecto (grande 53, mediano 51, pequeño 51). Razonadores 56 % contra 51 %. Java 30 %, Python 63 %. Se evaluaron modelos crudos, sin agente ni revisión.
- **Estado:** confirmado-primaria (comunicado). El informe completo no se leyó; el comunicado no dice qué CWE ni qué escáner.
- **Fuente:** veracode.com/news/llms-are-getting-smarter-but-not-safer-veracode-2026-genai-code-security-report-finds-ai-generated-code-security-has-stalled-at-56%25-pass-rate/
- **Fecha, n, región, financió:** 2026-07-28; más de 100 modelos en cuatro cortes; el comunicado lista 11. Vendor de seguridad (vende el escaneo que recomienda).
- **Clase:** E. **Calidad:** RD (medición de un vendor sobre su propio benchmark).
- **Implicancia:** sirve como orden de magnitud, no como cifra a citar a un cliente.

- **Afirmación:** Veracode, edición oct-2026: promedio 62 % (vulnerabilidad 38 %); Claude Opus 5.5 y GPT-6-Sol 73 %; piso 44 a 50 %; diez modelos con 60 % o más (antes cuatro). Python 64, C# 60, JavaScript 57, Java 31. Por CWE: 327 (cripto) 87, 89 (SQLi) 84, 80 (XSS) 18, 117 (log injection) 13. La mejora se concentra en XSS. Ahora el tamaño sí importa (grande 51, pequeño 55), lo que contradice jul-2026 y el informe 2025 sin explicación en el comunicado.
- **Estado:** confirmado-primaria (comunicado), con ambigüedades: 18 modelos, 4 CWE, sin cantidad de tareas, y no aclara si el 18 % y el 13 % son tasas de aprobación.
- **Fuente:** veracode.com/press-release/veracode-finds-first-meaningful-gain-in-ai-code-security-since-2025-as-average-pass-rate-hits-62
- **Fecha:** 2026-10-29. Vendor. **Clase:** E. **Calidad:** RD.
- **Implicancia:** las dos ediciones no son comparables (distintos modelos y CWE). El dato útil: la elección de modelo mueve el resultado, y el mejor sigue fallando casi 4 de cada 10 tareas.

- **Afirmación:** Veracode 2025: 45 % de las pruebas con fallas, 80 tareas, más de 100 modelos. El landing solo da "45 % de las pruebas"; las 80 tareas y las tasas por lenguaje (Java más de 70 %) vienen de un resumen de búsqueda.
- **Estado:** parcial. **Fuente:** veracode.com/resources/2025-genai-code-security-report/. **Clase:** E. **Calidad:** V/RD, vendor.

- **Afirmación:** CSET Georgetown (nov-2024): en promedio 48 % de los fragmentos de cinco LLM compilaban pero fallaban la verificación de ESBMC; 30 % la pasaban; Code Llama solo 19 %; GPT-4 no superó de forma significativa a GPT-3.5. Todos los modelos fallaron en al menos 40 % de los prompts. Los autores lo llaman "cota superior aproximada" y "limitado en alcance".
- **Estado:** confirmado-primaria (PDF). Es un proxy: ESBMC detecta errores de memoria y aritmética en C, no vulnerabilidades web.
- **Fuente:** cset.georgetown.edu/wp-content/uploads/CSET-Cybersecurity-Risks-of-AI-Generated-Code.pdf
- **Fecha, n, financió:** 2024-11, cinco modelos de 2023-2024 (GPT-3.5, GPT-4, Code Llama 7B, WizardCoder 7B, Mistral 7B, según el resumen de búsqueda), prompts de LLMSecEval; organismo académico.
- **Clase:** E. **Calidad:** V (previa a la generación vigente). No citar como tasa actual.

- **Afirmación:** preprint de metamorfismo (arXiv 2607.12089): 68,8 % de 3.700 fragmentos de cinco modelos abiertos viola al menos una relación de seguridad; credenciales embebidas 79,1 %, inyección de comandos 74,4 %. Juez LLM, no ejecución.
- **Estado:** confirmado-primaria (abstract). **Clase:** E. **Calidad:** RD, preprint, modelos abiertos sin nombrar.

- **Afirmación:** BaxBench (ETH, ICML 2025): 392 tareas de backend con exploits de extremo a extremo; en promedio los exploits funcionan sobre alrededor de la mitad de los programas correctos.
- **Estado:** confirmado-secundaria (solo resumen de búsqueda de arxiv.org/abs/2502.11844). Cifras de leaderboard no verificadas. **Clase:** E. **Calidad:** V/RD, académica.

- **Afirmación:** Georgia Tech Vibe Security Radar: unos 74 CVE atribuibles a código de IA hasta mar-2026, con piso reconocido por los autores.
- **Estado:** no-verificable (403; solo prensa). **Clase:** D. No citar.

**2. Cadena de suministro**

- **Afirmación:** Spracklen et al., "We Have a Package for You!": 16 modelos, 576.000 muestras, 2 lenguajes; al menos 5,2 % de paquetes alucinados en modelos comerciales y 21,7 % en abiertos; 205.474 nombres inexistentes únicos. USENIX Security 2025.
- **Estado:** confirmado-primaria (abstract). **Fecha:** preprint 2024-06, modelos viejos. **Clase:** E. **Calidad:** V para la tasa; sólida como existencia del riesgo.
- **Implicancia:** una tasa de 2026 no está verificada (un resumen de búsqueda menciona 4,6 a 6,1 %, sin fuente leída).

- **Afirmación:** casos reales de slopsquatting: `unused-imports` en npm (malicioso, Socket) y `react-codeshift` (Aikido, ene-2026, el investigador lo registró antes). Solo vistos en resúmenes de búsqueda.
- **Estado:** confirmado-secundaria. **No hallé reporte primario de npm ni PyPI de un ataque de slopsquatting con víctimas.** El riesgo es plausible y medido en laboratorio; los incidentes con daño no están documentados en lo que leí. **Clase:** D.

- **Afirmación:** LiteLLM, marzo 2026: versiones 1.82.7 y 1.82.8 publicadas directamente en PyPI sin pasar por CI; robaban variables de entorno, claves SSH, credenciales de nube, tokens de Kubernetes y contraseñas de bases. El advisory dice que se originó "creemos" en la dependencia Trivy del CI. Ventana: "unos 40 minutos" desde 2026-03-24 10:39 UTC, aunque otra sección habla de 10:39 a 16:00 UTC. Un resumen de búsqueda de prensa dice unas tres horas. La imagen Docker oficial no se vio afectada porque fija dependencias. Recomienda rotar secretos, fijar versión, verificar firmas con cosign.
- **Estado:** confirmado-primaria (advisory del proyecto, con ventana inconsistente). **Fuente:** docs.litellm.ai/blog/security-update-march-2026. **Clase:** P. **Calidad:** RS (autorreporte del afectado).

- **Afirmación:** LiteLLM 1.107.0, 2026-10-21: credenciales de desarrolladores robadas alteraron el workflow de release; otro credencial satisfizo la aprobación de producción. Archivos `.pth`/`sitecustomize.py` que corren al arrancar Python aunque no se importe el paquete. Robaba configuración de herramientas de IA y MCP, dotenv, credenciales de nube y Git. Microsoft recomienda lockfiles con hash, digests de imagen en vez de tags, admitir paquetes a un espejo interno solo tras revisión, restringir egreso y reconstruir en vez de limpiar. Distribuido también en imágenes Docker oficiales.
- **Estado:** confirmado-primaria. **Fuente:** microsoft.com/en-us/security/blog/2026/10/23/inside-the-litellm-1-107-0-supply-chain-compromise-credential-theft-through-python-startup-hooks/. **Clase:** P (hechos) y S (controles). **Calidad:** RS. Microsoft vende Defender: el consejo de reconstruir y el lockfile con hash no dependen del producto.

- **Afirmación:** período de espera antes de adoptar versiones nuevas. Datadog: Axios detectado unas tres horas después de publicado; s1ngularity unas cuatro; un período de 12 horas habría evitado ambos. "Una semana" es la guía común; atacantes pacientes podrían adaptarse.
- **Estado:** confirmado-primaria como opinión con dos casos. Un resumen de búsqueda cita "80 % de los ataques evitables"; no trazable, descartado. **Clase:** S. **Calidad:** RD, vendor, prescripción. Sin medición independiente de cuántos ataques evita.

**3. Funciones con LLM**

- **Afirmación:** OWASP Top 10 para LLM, versión vigente 2026 (publicada 2026-08-04): LLM01 Prompt Injection, 02 Sensitive Information Disclosure, 03 Excessive Agency, 04 Supply Chain, 05 Data and Model Poisoning, 06 Unbounded Consumption, 07 Misinformation, 08 Hidden Context Exposure, 09 Vector and Embedding Weaknesses, 10 Improper Output Handling. La lista 2025 ya no es la vigente. Se complementa con el Top 10 Agentic (2025-12-09).
- **Estado:** confirmado-primaria (README del proyecto). No leí el texto de cada ítem ni si trata inyección indirecta. **Clase:** S. **Calidad:** RS, consenso comunitario más incidentes; prescripción.

- **Afirmación:** "The Attacker Moves Second" (Nasr, Carlini, Tramèr y otros, oct-2025, USENIX Security 2026): doce defensas contra inyección y jailbreak cayeron con ataques adaptativos, éxito superior a 90 % en la mayoría, que originalmente reportaban casi cero.
- **Estado:** confirmado-primaria (abstract). **Clase:** E. **Calidad:** RS, medición académica (autores de Google DeepMind, OpenAI, Anthropic, ETH entre otros).
- **Implicancia:** los filtros y clasificadores no son una frontera de seguridad.

- **Afirmación:** Meta, "Regla de Dos" (2025-10-31): en una sesión, un agente no debe reunir más de dos de: procesar entrada no confiable, acceder a datos o sistemas sensibles, cambiar estado o comunicarse hacia afuera; si necesita las tres, supervisión humana o sesión nueva. Meta dice que la inyección es "una debilidad fundamental sin resolver". OWASP (cheat sheet) coincide: permisos y validación de argumentos de herramientas se aplican fuera del modelo; la aprobación humana debe atarse a la acción exacta; un LLM guardrail es susceptible a la misma inyección; CaMeL es "artefacto de investigación".
- **Estado:** confirmado-primaria. **Clase:** S. **Calidad:** RD a RS; prescripciones sin medición de eficacia propia, pero consistentes con la evidencia adaptativa anterior.
- **Implicancia:** lo que tiene respaldo es reducir el daño posible (privilegio mínimo, separar capacidades), no detectar la inyección.

**4. Secretos**

- **Afirmación:** GitGuardian 2026 (datos 2025): 28,65 millones de secretos nuevos en commits públicos de GitHub (+34 %); 1.275.105 de servicios de IA (+81 %); 24.008 secretos en archivos de configuración de MCP, 2.117 válidos. Commits co-firmados por Claude Code: 3,2 % con filtración contra 1,5 % de base. El blog no da n, ventana ni método para esa comparación, y aclara que no es una falla simple de la herramienta. Más del 64 % de credenciales válidas en 2022 seguían válidas en ene-2026.
- **Estado:** confirmado-primaria como cifra del vendor. **Fuente:** blog.gitguardian.com/the-state-of-secrets-sprawl-2026/. **Clase:** D. **Calidad:** RD, vendor de escaneo de secretos; el 3,2 % contra 1,5 % es débil. Compara repos públicos.
- **Implicancia:** el riesgo mayor no es solo que el agente escriba un secreto: los incidentes de Shai-Hulud 2 y LiteLLM robaron secretos de máquinas de desarrollo y de CI (GitGuardian: 59 % de las 6.943 máquinas comprometidas eran runners de CI).

**5. Controles y eficacia sobre código generado**

- **Afirmación:** SAST no basta. Con 1.080 muestras de GPT-4o validadas por humanos, solo 65 % de los reportes de Semgrep y 61 % de los de CodeQL coincidieron con el criterio humano; las herramientas discreparon muestra por muestra. Los autores concluyen que no deben ser el único evaluador.
- **Estado:** confirmado-primaria (abstract arXiv 2602.05868). **Clase:** E. **Calidad:** RD (preprint, un modelo).
- **Afirmación:** requisitos de seguridad gobernados entregados al agente por MCP (arXiv 2610.10659, un autor, un modelo, preprint): en BaxBench, soluciones correctas sin exploit exitoso de 65 % a 86 %; la métrica conjunta correcto y seguro no mejoró de forma significativa; algunas soluciones fallaron tests funcionales.
- **Estado:** confirmado-primaria (abstract). **Clase:** E. **Calidad:** RD.
- **Sin evidencia:** eficacia de DAST sobre apps generadas por IA: no hay estudio formal; solo auditorías de blogs y vendors de apps de Lovable con RLS de Supabase mal configurado (resumen de búsqueda). Eficacia de SBOM, escaneo de secretos con push protection y revisión de IaC como controles medidos sobre código de agentes: no encontré ni busqué en profundidad. El único dato sobre IaC es el preprint ya en el repo (3,2 a 3,9×, arXiv 2608.28021), no releído.

## Qué se le puede prometer al cliente
- Prometible: un conjunto fijo de controles ejecutados en cada entrega, con evidencia adjunta (informes, hashes, lockfile, alcance de credenciales), y reporte de hallazgos abiertos.
- No prometible: "código libre de vulnerabilidades", "inmune a inyección de prompts", "cobertura de SAST = seguridad". Ninguna fuente leída respalda eso: el mejor modelo de Veracode falla 27 % (oct-2026) y SAST coincide con humanos en alrededor de dos tercios.
- Sin cifra citable a clientes de ninguna fuente de este informe (todas son vendor, preprint, vieja o secundaria), salvo OWASP 2026 y los hechos de LiteLLM con atribución.

## Controles mínimos y su respaldo

| Control | Respaldo |
|---|---|
| Lockfile con hashes, digests de imagen, espejo con revisión | Prescripción de Microsoft y advisory de LiteLLM ante dos incidentes reales; sin tasa de eficacia |
| Período de espera de 1 a 7 días para versiones nuevas | Dos incidentes (Datadog, vendor); sin medición independiente |
| Verificar que cada dependencia exista y sea la esperada antes de instalarla | Riesgo medido en laboratorio (Spracklen); casos reales solo vistos en secundarias |
| Credenciales cortas, por tarea, fuera del modelo; egreso de red restringido en build | OWASP, Meta, Microsoft; incidentes de LiteLLM; sin medición de eficacia |
| Regla de Dos y permisos fuera del modelo en funciones con agente | Meta y OWASP (prescripción); respaldada indirectamente por Attacker Moves Second |
| Escaneo de secretos antes del commit y rotación | Prevalencia (GitGuardian, vendor); eficacia del escaneo no medida aquí |
| SAST más revisión humana de lo crítico | SAST solo coincide ~61 a 65 % con humanos (preprint); combinar es recomendación de los autores |
| Requisitos de seguridad explícitos en el prompt o contexto del agente | Un preprint de un autor; mejora parcial |
| Elegir modelo por desempeño medido de seguridad | Veracode (vendor): el piso de 44 a 50 % contra 73 % arriba |

Sin evidencia: DAST sobre código de agentes, SBOM como control, revisión de IaC (salvo el preprint previo), filtros o clasificadores de inyección de prompts (refutados por ataques adaptativos), cifra actual de slopsquatting.

## Lo que no se pudo verificar
- Informe completo de Veracode 2025 y 2026 (metodología, CWE, número de tareas).
- Georgia Tech Vibe Security Radar (403) y alerta de CISA sobre Shai-Hulud (solo resumen de búsqueda).
- Texto de cada ítem OWASP 2026 y su tratamiento de inyección indirecta.
- Ventana exacta de exposición de LiteLLM de marzo (advisory interno inconsistente).
- BaxBench, cifras de leaderboard.

## Hipótesis a probar
- Medir en las primeras entregas la tasa propia de hallazgos por control y modelo, porque no hay cifras independientes y vigentes.
- Probar el período de espera y el lockfile con hashes como controles obligatorios en el pipeline.

Registro sugerido: filas nuevas para Veracode oct-2026 (E, RD, con atribución como estudio de vendor), OWASP 2026 (S, citable) y LiteLLM (P, con atribución); CSET 2024 como V (no citar); GitGuardian 3,2 % vs 1,5 % como no citable.
