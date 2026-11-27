---
id: F39
tipo: investigacion
tema: economia-de-proyectos-ia
temas_secundarios: [proceso-y-arquitectura, mantenimiento-y-soporte]
fecha: 2026-11-27
ronda: 9-proceso-completo
estado: sin-editar
---

# Costo real de construir software con agentes de IA (tokens, dólares, tiempo humano)

> Nota de método. Leí en la fuente: Anthropic (post del compilador C, post de harness, precios API, costos de Claude Code, costos de Code Review), arXiv 2604.22750 (HTML v3), abstracts de arXiv 2509.14745, 2510.16786, 2509.09853, 2601.00753, 2603.04601, Vals AI (leaderboard y post multiagente), Cursor (2 posts, precios), OpenAI (precios de Codex), GitHub Docs (facturación), Cognition (revisión 2025), Sonar, Unblocked, Faros. Solo vi resúmenes de buscador de: precio por ACU de Devin de terceros, estimaciones de Perplexity sobre Cursor y cifras de Replit/Bolt/Lovable. Fallos: devin.ai/pricing no menciona ACU, docs.devin.ai/billing dio 404, la página de configuración de SWE-agent no trae topes, y el contenido de los dos arXiv de revisión (2602.19441, 2602.02345) no trae números. Los fragmentos vienen de un modelo auxiliar de lectura: cotejarlos antes de ponerlos en un documento a un cliente.

## Pregunta
Qué se publicó sobre el costo medido de construir software con agentes (por tarea, PR, app), su distribución, el tiempo humano de revisión, la varianza y los topes, para respaldar el "costo por entrega" (hoy solo un ejemplo ilustrativo de USD 412).

## 1. Precios de lista y costos por tarea (P, y E cuando hay medición)

**1.1 Claude Code: costo por desarrollador, no por tarea.**
- **Afirmación:** promedio de unos USD 13 por desarrollador por día activo y USD 150 a 250 por mes; menos de USD 30 por día para el 90 % de los usuarios. Agent teams usan "approximately 7x more tokens" que una sesión estándar en modo plan.
- **Estado:** confirmado-primaria. **Fuente:** https://code.claude.com/docs/en/costs
- **Clase/calidad:** P y E. Autorreporte de vendor sobre su propio producto, sin n ni método. RS.
- **Implicancia:** sirve de piso de costo de uso asistido, no de costo por entrega. No es apto para cotizar.

**1.2 Precios por token de Anthropic y efecto de la caché.**
- **Afirmación:** Sonnet 5.5 USD 2 de entrada, 10 de salida y 0,10 de lectura de caché por millón (lectura = 0,05× la entrada; escritura de 5 minutos = 1,25×). Opus 5.5: 4 / 20 / 0,20. Opus 4.6: 5 / 25 / 0,50 (lectura = 0,1×). Los modelos 4.7 y posteriores usan un tokenizador que produce "approximately 30%" más tokens para el mismo texto.
- **Estado:** confirmado-primaria. **Fuente:** https://platform.claude.com/docs/en/about-claude/pricing
- **Clase/calidad:** P, precio de lista, RS. Caduca al decidir.
- **Implicancia:** una lectura de caché cuesta 10× a 20× menos que una entrada sin caché. Sin caché, el costo por entrega sería varias veces el de lista efectivo. Comparar costos entre generaciones exige normalizar por tokenizador.

**1.3 Devin (ACU).**
- **Afirmación:** no hay precio oficial por ACU leído. La página oficial leída (devin.ai/pricing) lista Free USD 0, Pro 20, Max 200, Teams 80, con uso extra "at API pricing" y sin mencionar ACU. La documentación dice que Enterprise se factura en ACU "según contrato", derivadas de tokens en agentes locales y de "tokens, compute, VMs" en agentes en la nube; el self-serve pasó a uso por consumo en marzo de 2026. Los USD 2,25 y 2,00 por ACU y "1 ACU ≈ 15 minutos" vienen solo de blogs de terceros que se contradicen.
- **Estado:** parcial. **Fuentes:** https://devin.ai/pricing ; https://docs.devin.ai/windsurf/plugins/accounts/usage
- **Clase/calidad:** P, RS para lo oficial, RD para lo de terceros.
- **Implicancia:** no usar USD 2/ACU. Pedir tarifa por contrato si se elige Devin.

**1.4 Copilot cloud agent.**
- **Afirmación:** 1 AI Credit = USD 0,01. Business incluye 1.900 y Enterprise 3.900 créditos por usuario por mes, en pool. Los presupuestos de usuario son tope duro ("Stop usage when budget limit is reached"). Cuesta más una sesión larga de modelo frontier sobre varios archivos. Sin tarifa por tarea.
- **Estado:** confirmado-primaria. **Fuente:** https://docs.github.com/en/copilot/concepts/billing/usage-based-billing-for-organizations-and-enterprises
- **Clase/calidad:** P, RS. Confirma GHB-003.

**1.5 Codex y Cursor.**
- **Afirmación Codex:** créditos por millón de tokens (entrada, entrada en caché, salida); planes Plus USD 20, Pro desde 100, Business 25 por usuario mensual. La página dice "A typical GPT-5.6 Sol task may use 2-15 credits", pero no fija el valor en USD del crédito. Si la tabla de GPT-6.2 Sol (50 créditos contra USD 2 por millón de entrada) es representativa, un crédito rondaría USD 0,04: es inferencia mía, sin verificar.
- **Afirmación Cursor:** Premium USD 30, Super 100, Ultra 200, expresados como múltiplos de Plus (4×, 15×, 50×), sin dólares incluidos; agentes en la nube desde Premium, sin tarifa por corrida.
- **Estado:** confirmado-primaria (ambas páginas). **Fuentes:** https://learn.chatgpt.com/docs/pricing ; https://cursor.com/pricing
- **Clase/calidad:** P, RS. Ninguno publica costo por PR.

## 2. Distribución del costo, caché, subagentes (E)

**2.1 Lectura de contexto domina; razonamiento y salida pesan menos.**
- **Afirmación:** en 8 LLM sobre SWE-bench Verified (500 problemas, 4 corridas por modelo, OpenHands), "los tokens de entrada, no los de salida, impulsan el costo" incluso con caché; las lecturas de caché son la mayor categoría de tokens y de costo en todas las fases (Sección 5.2). La salida cuesta unas 80× una lectura de caché (GPT-5: USD 10 contra 0,125 por millón) y aun así pierde por volumen. Las tareas agénticas usan ~1.000× los tokens de un chat de código (la Sección 3 dice 3.500×: incoherencia interna del paper). Cerca de 50 % de las acciones sobre archivos son repeticiones en tres modelos. Los modelos predicen mal su propio gasto (correlación hasta 0,39) y lo subestiman.
- **Estado:** confirmado-primaria (HTML v3). **No hay porcentaje exacto** de entrada contra salida en el texto. Tampoco figuran dólares por modelo, así que la mediana de USD 3,26 por tarea del informe F10 no la pude confirmar.
- **Fuente:** https://arxiv.org/abs/2604.22750 (Bai, Huang, Wang, Pei y otros; v3 2026-10-02). Modelos de 2025 (Sonnet 3.7 a 4.5, GPT-5 y 5.2, Gemini 3 Pro, Qwen3-Coder, Kimi-K2).
- **Clase/calidad:** E, medición independiente de vendors, RS pero con modelos de una generación anterior.
- **Implicancia:** el costo se gestiona con el tamaño y la reutilización del contexto y con la tasa de aciertos de caché, no con el precio de salida. La fábrica debe registrar tokens por tipo (entrada nueva, escritura de caché, lectura, salida) por tarea.

**2.2 Fallos caros y bola de nieve.**
- **Afirmación:** SWE-Effi describe un efecto "token snowball" (el uso crece durante la corrida) y "expensive failures" (tareas irresolubles que consumen mucho). El abstract no da cifras. Un resumen de buscador menciona más de 4× para un sistema, sin verificar.
- **Estado:** parcial (abstract). **Fuente:** https://arxiv.org/abs/2509.09853 . **Clase/calidad:** E, preprint, RD.
- **Implicancia:** el costo por entrega debe incluir intentos descartados, no solo los aceptados.

**2.3 Multiagente.**
- **Afirmación:** Anthropic: agentes ~4× los tokens de un chat y multiagente ~15×; en su evaluación de investigación, el uso de tokens explicó 80 % de la varianza. Vals AI (50 apps, cada configuración corrida una vez): los equipos de agentes costaron entre 1,8× y 5,1× los de un agente único (USD 4,08 a 9,10 con Opus 5.5 en esfuerzo medio; USD 23,77 a 122 en esfuerzo máximo), y solo 1 de 4 diferencias de puntaje fue significativa (GPT 6 Sol, esfuerzo medio, +7,3 puntos, p = 0,005).
- **Estado:** confirmado-primaria. **Fuentes:** https://www.anthropic.com/engineering/multi-agent-research-system ; https://www.vals.ai/blogs/multi-agent-vibe-code-bench (2026-10-09)
- **Clase/calidad:** E. Anthropic es vendor y mide un sistema de investigación, no de código. Vals es un tercero evaluador, sin financiamiento declarado. RS.
- **Implicancia:** apoya "un solo escritor por tarea" por costo; coincide con el informe F10.

## 3. Costo del tiempo humano (E/D)

**3.1 La revisión pesa más que los tokens, pero la cifra es ilustrativa.**
- **Afirmación:** el ejemplo de Sonar supone USD 4 por intento, USD 100 por hora cargada y 30 min de revisión: los tokens quedan en 6,8 % a 8,4 % del costo total por cambio aceptado (USD 106,20 y 56,01). Sonar aclara que es un ejemplo con supuestos propios, no datos de clientes.
- **Estado:** confirmado-primaria, como prescripción. **Fuente:** https://www.sonarsource.com/resources/library/economics-of-agentic-development/
- **Clase/calidad:** D, vendor, prescripción. RD. No citar como medición.

**3.2 Aceptación y retrabajo.**
- **Afirmación:** en 567 PR hechos con Claude Code en 157 proyectos de código abierto, 83,8 % se aceptaron y 54,9 % de los aceptados entraron sin cambios (≈ 46 % del total sin cambios; 45,1 % de los aceptados necesitó modificaciones). Cognition: 67 % de merge de PR de Devin frente a 34 % del año anterior, y admite "Human review is still necessary". En el prior del registro, METR (MAN-003) halló 24,2 puntos menos de merge que el grader.
- **Estado:** confirmado-primaria (abstract; blog de Cognition). **Fuentes:** https://arxiv.org/abs/2509.14745 ; https://cognition.com/blog/devin-annual-performance-review-2025
- **Clase/calidad:** E. El primero es independiente pero de código abierto y sin controlar; el segundo es vendor. RS.
- **Implicancia:** presupuestar al menos un ciclo de corrección en cerca de la mitad de los PR.

**3.3 Carga de revisión.**
- **Afirmación:** Faros (telemetría de ~22.000 desarrolladores en ~4.000 equipos, 2 años; alta contra baja adopción): mediana de tiempo en revisión 5×, incidentes por PR 3×, tamaño de PR +51 %. Faros no define "alta adopción" ni publica el método completo, y un resumen de buscador dice que en un dato posterior los incidentes por PR suben solo 14,5 %. Prior F10: carga de revisión por revisor duplicada y PR a merge +49 % (Harvard/Jellyfish, no re-leído).
- **Estado:** confirmado-primaria (página de Faros); método no verificable. **Fuente:** https://faros.ai/research/ai-acceleration-whiplash
- **Clase/calidad:** E/D, vendor, correlacional. RD.
- **Sin evidencia:** ningún estudio leído reporta minutos de revisión de un PR de agente frente a uno humano. Hay proxies (volumen de comentarios, tiempo hasta merge) con definiciones distintas. Claude Code Review no tiene precio fijo; "USD 15 a 25 por PR" es lo que TechRadar atribuye a Anthropic (secundaria, tomada de un resumen de buscador).

## 4. Variabilidad y topes (E/P)

- **Afirmación:** una misma tarea puede diferir hasta 30× en tokens entre corridas (abstract), pero la corrida más cara es ~2× la más barata en promedio por modelo y problema (Figura 2b): el 30× es el máximo, no lo típico. La precisión sube con el costo y luego se aplana o cae.
- **Afirmación topes:** un límite fijo de turnos en el percentil 75 de la línea base bajó el costo 24 % a 68 % con pérdida mínima de resolución; la extensión dinámica ahorró 12 % a 24 % más (abstract, tres modelos sin nombrar, SWE-bench). Claude Code ofrece `--max-budget-usd` y `--max-turns` (modo print), pero el gasto "can pass the cap". Copilot ofrece presupuestos de tope duro. Stripe usa tope de 2 rondas de CI (F10). Anthropic escala el esfuerzo por complejidad en su sistema multiagente.
- **Estado:** confirmado-primaria (abstracts y docs). **Fuentes:** https://arxiv.org/abs/2510.16786 ; https://code.claude.com/docs/en/cli-reference
- **Clase/calidad:** E y P, RS. Sin evidencia sobre topes en tareas de construcción de apps completas.
- **Implicancia:** fijar tope de turnos en torno al P75 de las propias corridas y un tope de dólares por tarea y por entrega, con margen por sobrepaso.

## 5. Apps completas y experimentos largos

| Caso | Costo | Calidad declarada | Quién lo cuenta |
|---|---|---|---|
| Compilador C (Opus 4.6, 16 agentes, ~2.000 sesiones, 2 semanas) | "just under $20,000"; 2.000 M tokens de entrada, 140 M de salida; caché no informada | ~99 % de pruebas; sin ensamblador ni linker propios; código menos eficiente que GCC sin optimizar; humano diseñó arnés y pruebas | Anthropic (vendor). https://www.anthropic.com/engineering/building-c-compiler |
| Retro game maker (Opus 4.5) | USD 9 en 20 min (solo) contra USD 200 en 6 h (arnés completo, "over 20x") | Solo: entidades que no respondían. Arnés: con fallos de física y de nivel | Anthropic. https://www.anthropic.com/engineering/harness-design-long-running-apps |
| Estación de audio (DAW) | USD 124,70 en 3 h 50 min (3 rondas de construcción y QA) | "far from a professional music production program"; el QA aprobaba trabajo con fallas | Anthropic, mismo post |
| Navegador de Cursor (cientos de agentes, ~1 semana) | Sin cifra ("trillions of tokens") | CI fallando al anunciarlo; Willison: "very impressive" con fallos visuales | Cursor; Willison independiente. https://cursor.com/blog/scaling-agents ; https://simonwillison.net/2026/Jan/19/scaling-long-running-autonomous-coding/ |
| Vibe Code Bench (100 especificaciones de menos de una página; 16 modelos; hasta 5 h o 1.000 turnos por app) | Multiagente: USD 1,22 a 122 por app según modelo, esfuerzo y equipo; leaderboard v1.1.1 (2026-11-21) "Cost/Test" USD 3,23 a 38,51 para los 10 primeros (no queda claro si "test" es app) | 76 % a 84 % de pruebas de UI aprobadas (v1.1.1); el paper original da 61,8 % como máximo; el evaluador cambia el resultado (acuerdo entre 31,8 % y 93,6 %) | Vals AI, tercero evaluador. https://arxiv.org/abs/2603.04601 ; https://www.vals.ai/benchmarks/vibe-code-v1-1-1 |

- **Estado:** confirmado-primaria en cada fila. **Clase/calidad:** E, RS. Anthropic y Cursor miden su propio producto: no son evidencia fuerte según el PROTOCOLO. Vals es lo más cercano a independiente.
- **Casos de apps de clientes con costo total y calidad contados por un tercero: sin evidencia.** Solo hallé blogs sobre Bolt, Replit y Lovable (por ejemplo USD 18,25 y 31,23 por una app chica, tomados de un resumen sin original) que no verifiqué.
- **Implicancia:** USD 412 cae dentro del orden de magnitud de las corridas largas con arnés (USD 100 a 200), pero ninguna fuente lo valida como "costo por entrega": todas miden solo generación y excluyen revisión, correcciones, integración y despliegue.

## Lo que no se pudo verificar
- Precio oficial por ACU de Devin y consumo típico por tarea.
- Costo por tarea de Copilot cloud agent, Codex y Cursor.
- Porcentaje exacto de entrada, salida y caché por fase; medición real de la tasa de aciertos de caché en agentes de código.
- Mediana de USD 3,26 por tarea (F10): no figura en el texto del paper.
- "More than 4×" de SWE-Effi, USD 15 a 25 de Code Review como precio oficial, y los 10 a 20 billones de tokens del navegador de Cursor (Perplexity vía The Register, no leído).
- Minutos de revisión humana por PR de agente; costo de escribir a mano la misma tarea.
- Método de Faros y si "Cost/Test" de Vals es por app.

## Hipótesis a probar
1. El costo de tokens por entrega es una fracción menor del costo total frente a revisión y corrección humanas (hoy solo un ejemplo ilustrativo de Sonar).
2. Un tope de turnos en el P75 propio recorta el costo sin bajar la tasa de aceptación en tareas de construcción.
3. La relación entre costo de la corrida más cara y la más barata de una misma tarea en la fábrica será de ~2× típico, con cola de hasta decenas de veces.

## Cierre: qué se puede afirmar y qué debe medir la fábrica
**Con respaldo (solo costo de generación, orden de magnitud):**
- Tarea o PR acotado: de unos pocos dólares a unas decenas de dólares en tokens (Vibe Code Bench: USD 1,22 a 38,51 por app MVP en benchmark; Claude Code: USD 13 por desarrollador por día activo en promedio).
- App MVP de especificación corta en benchmark: USD 1 a 40 típico, hasta USD 122 con equipos de agentes y esfuerzo máximo, con 76 % a 84 % de pruebas de UI aprobadas.
- Corridas largas con arnés de autoría de un vendor: USD 100 a 200 por app demo con defectos conocidos; USD 20.000 por un compilador de 100.000 líneas con arnés y pruebas diseñados por humanos.
- Varianza: hasta 30× en tokens entre corridas de la misma tarea; ~2× típico. Aceptación de PR: 54,9 % de los aceptados sin cambios (Claude Code, código abierto) y 67 % de merge (Cognition, vendor).

**Sin respaldo independiente:** costo total por entrega con revisión, retrabajo, integración y despliegue; ningún caso de cliente con costo y calidad auditados. No hay rango defendible para el costo por entrega, solo para la generación.

**Qué debe medir la fábrica por su cuenta:**
- Tokens y dólares por tarea, separados en entrada nueva, escritura y lectura de caché, y salida; por modelo y por rol.
- Costo de intentos descartados y abandonados, incluidos en el costo del PR aceptado.
- Costo por PR mergeado y por entrega, con tasa de aciertos de caché.
- Minutos humanos de revisión y de corrección, rondas de cambios solicitados, tasa de aceptación sin cambios y rechazos por revisor.
- Varianza entre corridas (P50, P75, P95) para fijar topes de turnos y de dólares.
- Tiempo desde PR a merge e incidentes posteriores a la entrega.
