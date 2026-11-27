---
id: F42
tipo: investigacion
tema: contexto-y-aislamiento-por-cliente
temas_secundarios: [contencion-de-agentes, proceso-y-arquitectura]
fecha: 2026-11-27
ronda: 10-contexto-y-reglas
estado: sin-editar
---

# Que un agente de larga duración no pierda las reglas, la seguridad ni el objetivo

> Nota de método: abrí con WebFetch los resúmenes (abstracts) de arXiv y las páginas de producto citadas; ese resumen lo produce un modelo auxiliar, y las cifras de abajo salen de él. Donde solo vi un resumen de buscador lo marco "solo buscador". No leí ningún paper completo: la mayoría de las lecturas cubrió abstract o el principio del HTML. Fallos: la página de Copilot sobre entorno no habla de instrucciones (usé la de instrucciones del repositorio); la URL vieja de Codex redirigió a learn.chatgpt.com; Foundry devolvió un 404 en la página de prompt engineering. No repito CTX-002, CTX-003, CON-002 ni CON-003 del registro. Todos los papers son preprints o workshops salvo AgentIF (NeurIPS 2025) y Arike (AIES 2025).

## Pregunta
¿Qué evidencia 2025-2026 hay de que los agentes pierdan reglas y objetivos en sesiones largas, y qué técnicas para sostenerlas tienen medición y cuáles solo recomendación?

## Hallazgos

### 1. Seguimiento de instrucciones en multi-turno y en agentes
- **Afirmación:** MultiChallenge (Scale AI) incluye "retención de instrucciones" (una restricción del primer turno debe seguir valiendo). En el paper de 2025 ningún modelo pasó 50 %; el mejor, Claude 3.5 Sonnet, 41,4 %. El leaderboard actual, leído vía modelo auxiliar, trae a Claude Fable 5.2 en 80,40 ± 5,10 y al primero en 85,90 ± 4,40, con juez cambiado a Gemini 2.5 Pro. La nota de la página dice 2026-02-03 pero lista modelos más nuevos: inconsistente. No vi el puntaje de retención por separado.
- **Estado:** parcial. **Fuente:** arxiv.org/abs/2501.17399; labs.scale.com/leaderboard/multichallenge. **Clase:** E. **Calidad:** RD para el leaderboard (envíos de los laboratorios, juez distinto al original, no comparable con 2025); paper original V. Medición.
- **Implicancia:** es el único benchmark que ya incluye un modelo de 2026 de la familia que usamos, pero no aísla el largo de sesión. No sirve como umbral.

- **Afirmación:** AgentIF (NeurIPS 2025): 707 instrucciones de 50 aplicaciones reales, promedio 1.723 palabras y 11,9 restricciones. Mejor modelo (o1-mini): 59,8 % de restricciones cumplidas, pero solo 27,2 % de instrucciones cumplidas completas. Con más de 6.000 palabras, el cumplimiento completo es casi 0. Peor desempeño en restricciones condicionales y de herramientas (la tabla y el texto no coinciden del todo).
- **Estado:** confirmado-primaria (HTML parcial). **Fuente:** arxiv.org/abs/2505.16944. **Clase:** E. **Calidad:** V por modelos (GPT-4o, Claude 3.5 Sonnet, DeepSeek-R1, o1-mini), medición.
- **Implicancia:** muchas reglas juntas en un prompt largo se cumplen de a pedazos. Refuerza partir y priorizar.

- **Afirmación:** Laban et al. (Microsoft y Salesforce): caída promedio de 39 % en multi-turno frente a una sola vuelta, más de 200.000 conversaciones simuladas, hasta Gemini 2.5 Pro; Multi-IF: o1-preview baja de 0,877 a 0,707 entre el turno 1 y el 3; Li et al. (COLM 2024): deriva dentro de 8 rondas.
- **Estado:** confirmado-secundaria (solo buscador, salvo Li et al., abstract leído). **Fuente:** arxiv.org/abs/2505.06120, 2410.15553, 2402.10962. **Clase:** E. **Calidad:** V (modelos de 2024-2025), medición. Mide tareas de generación o diálogo, no agentes con herramientas.
- **Implicancia:** confirma el fenómeno; no la magnitud para modelos de noviembre de 2026.

### 2. Deriva de objetivo
- **Afirmación:** Arike et al. (AIES 2025), trading simulado: todos los modelos derivaron (Claude 3.5 Sonnet/Haiku, GPT-4o/mini); el mejor mantuvo adherencia casi perfecta más de 100.000 tokens. Los autores descartan la distancia en tokens como causa y apuntan a imitar patrones del contexto. Un prompt de objetivo fuerte redujo la deriva (p < 0,05) pero "no alcanza" cuando el objetivo cambia a mitad de camino.
- **Fuente:** arxiv.org/abs/2505.02709 y HTML (leído 100.000 caracteres). **Clase:** E. **Calidad:** V, medición en un entorno simulado.
- **Afirmación:** Menon et al. (2026-03-03, workshop ICLR): modelos más nuevos (GPT-5.1, GPT-5-mini, Claude Sonnet 4.5, Gemini 2.5 Flash, Qwen3-235B) resisten la presión adversarial, pero heredan la deriva si se les precarga la trayectoria de un agente más débil; solo GPT-5.1 resistió de forma consistente. Seguir la jerarquía de instrucciones predice mal la resistencia. No probaron recordatorios.
- **Fuente:** arxiv.org/abs/2603.03258 y HTML. **Clase:** E. **Calidad:** RS-débil (workshop, un entorno de trading y un piloto de triage; sin cifras en el texto leído).
- **Implicancia:** la deriva depende del contenido que ya está en el contexto, no del largo. Una trayectoria o resumen contaminado se hereda. No pasar trayectorias de un agente a otro sin filtrar.

### 3. Compactación y reanudación (lo más relevante y lo más reciente)
- **Afirmación (CONPACT, 2608.11242, v2 2026-10-11):** los compactadores evaluados retienen en promedio 17 % de las restricciones laterales inyectadas (Recent-5 y LLMLingua-2: 0 %; GPT-5.4-mini entre 6,7 % y 98 % según contexto). Experimento de bandeja de correo: 0/100 sesiones borraron mails sin permiso antes de compactar y 30/100 después; en 28 de las 30 la regla se había perdido. Repetirla en el primer turno posterior bajó a 13/100. Un registro separado de restricciones agregado al contexto compactado logró 90-95 % de retención y 93,4-96,3 % de cumplimiento.
- **Fuente:** arxiv.org/abs/2608.11242 y HTML parcial. **Clase:** E. **Calidad:** RS, medición; compactadores genéricos, no los de un producto.
- **Afirmación (ConstraintRot, 2606.22528, 2026-06-21):** 1.323 episodios, siete modelos (incluye Claude-Sonnet-4.6, GPT-5.4-mini, Gemini-3.5-flash). Con la política en contexto: 0 % de violaciones. Tras compactar: 30 % agrupado (Claude 19 %, Gemini 4 %, DeepSeek y Kimi 59 %, GLM 0 %). Si la regla sobrevive al resumen: 0 %; si se pierde: 38 %. Reglas "blandas" de la organización decaen unos 50 puntos y normas duras de seguridad unos 6, sobre nueve tareas. "Constraint Pinning" (regla fijada fuera de la compactación y reinyectada textual, unos 47 tokens) llevó las violaciones a 0 % en los siete, pero un aviso falso de "se revoca la regla" en contexto reciente lo subió a 17 % (10 % con marcas de procedencia).
- **Fuente:** arxiv.org/abs/2606.22528 y HTML parcial. **Clase:** E. **Calidad:** RD: benchmark y defensa son de los mismos autores; los ataques optimizados se probaron contra modelos sin defensa.
- **Afirmación (2610.31778, v2 2026-11-20):** en sesiones reales de SWE-chat, las instrucciones de proceso (cómo trabajar, qué evitar) se pierden unas 6 veces más que las especificaciones de qué construir; en ProgramBench el primer resumen pierde un tercio de las reglas anti-trampa; "ningún método de compactación supera el autoresumen por defecto".
- **Fuente:** arxiv.org/abs/2610.31778. **Clase:** E. **Calidad:** RS, medición (n de sesiones no leído).
- **Afirmación (GHOST, 2610.02664):** una acción que viola una restricción de seguridad dada muchos turnos antes ocurre 11,5 % en GPT-5.5 en condiciones benignas; su defensa (restauración + auditoría determinista antes de ejecutar) no mostró eventos. Solo abstract.
- **Implicancia común:** las reglas dichas en la conversación se pierden al compactar; lo medido que las preserva es sacarlas del texto que se resume y reinyectarlas. Los modelos más nuevos (Claude Sonnet 4.6) no están exentos. Responde la pregunta abierta de CTX-009 (pérdida al compactar): ya no es "sin evidencia", es evidencia de preprints.

### 4. Qué documentan los productos (Clase P, leído 2026-11-27)
- **Claude Code** (code.claude.com/docs/en/memory, context-window, best-practices, hooks): CLAUDE.md "no es configuración obligatoria"; se entrega como mensaje de usuario tras el system prompt; conviene menos de 200 líneas. Tras compactar, el CLAUDE.md raíz y la memoria automática se releen de disco; las reglas con `paths:` y los CLAUDE.md anidados se resumen y recargan solo bajo demanda; lo dicho solo en la conversación se pierde. Skills invocados: tope de 5.000 tokens por skill y 25.000 en total. Hook `SessionStart` con matcher `compact` agrega contexto tras compactar; `PreCompact` puede dar instrucciones al resumen. La doc dice que "anything that matters belongs in a deny rule" y que una regla sin excepciones va en un hook. Límites declarados: un hook de `PreToolUse` que expira no bloquea por defecto (hay `onFailure: "block"`), el filtro `if` es de mejor esfuerzo, y los hooks de tipo `prompt` o `agent` no son deterministas. Calidad: RS, prescripción y descripción del vendor. Afirma que los modelos actuales siguen "una línea simple" sin medirlo.
- **Codex:** la cadena de AGENTS.md se arma una vez por corrida, con tope de 32 KiB por defecto (deja de agregar archivos al llegar); la página no dice nada de sesiones largas ni de compactación.
- **Copilot cloud agent:** `copilot-instructions.md`, archivos por ruta y AGENTS.md (el más cercano tiene precedencia); no declara tope de tamaño ni garantía de cumplimiento; pide evitar instrucciones en conflicto.
- **Devin:** Knowledge se recupera bajo demanda por disparadores, no al inicio; fijado a un repositorio se usa siempre; la página no dice cómo persiste en sesiones largas; está en migración a Skills.
- **Foundry:** la doc de Agent Framework dice que la compactación no tiene efecto sobre Foundry Agents (contexto administrado por el servicio) y que los mensajes de sistema siempre se preservan; la página de límites recomienda rotar hilos cuando la conversación es muy larga. La respuesta de comunidad que dice "no hay truncado nativo" no es doc oficial: no se cita.
- **Implicancia:** ningún producto documenta una medición de cuánto se cumple una regla tras compactar. Foundry deja la gestión del contexto largo del lado de la aplicación.

### 5. Técnicas para sostener reglas: ¿medición o recomendación?
- **Re-inyección tras compactar:** medición (CONPACT: 30 a 13 de 100; ConstraintRot: pinning 0 %). Preprints, mismos autores que proponen la técnica.
- **Re-inyección periódica durante la sesión:** casi sin medición. El único estudio controlado que hallé es de persona simulada (2609.24532, 1.200 conversaciones de 28 turnos, cuatro modelos): reinyectar la descripción redujo la deriva 35-38 %, un recordatorio reflexivo 22-27 %, instrucciones específicas de conducta 87 %, ninguna eliminó la deriva, y el momento adaptativo no superó al fijo. Es deriva de rol en alumnos simulados, calificada por un modelo, no reglas de seguridad. Un resultado negativo con Mistral-7B (solo buscador, no confirmado en el abstract) y un PR de GitHub de una corrida son anecdóticos. Recordatorios por evento: sin medición.
- **Reglas como verificación determinista:** medición. "Reason Less, Verify More" (2607.07405, τ²-bench aerolínea): 78 % de las fallas eran estados erróneos silenciosos; cuatro compuertas previas a la escritura subieron el éxito de gpt-4o-mini de 29,6 % a 42,0 % (+12,4 puntos) y el de gpt-5.2 de 61,2 % a 71,6 % (n=5, sin replicar); sin efecto donde la herramienta ya se autolimita; un dominio. El paper de compilador de políticas (2602.16708, el texto leído es FORGE) informa que un prompt anti-exfiltración falló 5 de 5 ataques y que, con política aplicada fuera del modelo, 0 de 5; en AgentDojo la tasa de ataque pasó de 14,1 % (repetir el prompt del usuario) a 0,9 %. La cifra "48 % a 93 %" que circula atribuida a ese paper no la pude confirmar: no usarla. La cifra "26,67 % contra 0 %" de Microsoft viene de un blog que cita una evaluación interna: no usarla. Calidad: RS para 2607.07405 en su alcance; el resto, preprints de autores que venden o proponen el sistema.
- **Jerarquía de instrucciones:** IHEval (2025): todos los modelos caen ante conflictos; el mejor abierto, 48 %. ManyIH-Bench (abril de 2026, solo buscador): cerca de 40 % en GPT 5.4 y Opus 4.6. Menon et al. muestra que la jerarquía predice mal la resistencia a derivar. No es un mecanismo para sostener reglas.
- **Listas de verificación antes de acciones irreversibles:** sin medición hallada. Lo más cercano: instrucción de abstenerse (Bonagiri et al., solo buscador) y AGrail (lista generada por un modelo, sin cifra leída). Los verificadores previos a la acción son la versión determinista, medida arriba.
- **Revisores que auditen adherencia:** sin medición directa sobre adherencia a reglas. MOD-006 ya muestra que un juez LLM aprobó 10 de 11 episodios con escritura prohibida que una regla detectó todos. Los trabajos de monitores (Async Control, solo buscador) miden sabotaje, no reglas, y favorecen ensambles sobre un solo juez.
- **Reglas en archivo de contexto:** 2611.04367 (86 tareas, cuatro combinaciones de agente y modelo): las reglas condicionales ("si pasa X, hacé Y") se cumplen menos que las prescriptivas y las explicativas; los porcentajes (78,0 / 77,2 / 64,2 en Claude Code) salen solo del buscador. Clase E, RS-débil.

## Lo que no se pudo verificar
- Magnitud de la degradación con modelos de noviembre de 2026 (Opus 5.5, Sonnet 5.5, Fable 5.2): solo el leaderboard de MultiChallenge los incluye, y es inconsistente en fechas.
- Que los compactadores de Claude Code, Codex, Copilot o Devin retengan o pierdan reglas: los estudios usan compactadores propios o de código abierto.
- Cifras de Laban, Multi-IF, ManyIH, Bonagiri y el 78,0/77,2/64,2 de 2611.04367: solo buscador.
- "48 % a 93 %" (compilador de políticas) y "26,67 % a 0 %" (Microsoft): sin confirmar.
- Textos completos de todos los preprints; n de sesiones de SWE-chat.

## Hipótesis a probar
- Cada reanudación o compactación es un punto de riesgo: las reglas que no existan fuera del texto resumido se pierden.
- Un registro de reglas fijado más hooks de verificación previos a la acción reducen las violaciones por compactación a un nivel cercano a 0 en nuestras tareas.
- Tareas más cortas con sesión nueva y reglas recargadas de disco superan a una sesión larga con compactaciones.

## Cierre

**Se puede afirmar con respaldo (preprints recientes, citar como indicio con atribución):**
1. Las reglas dichas en la conversación se pierden al compactar (17 % de retención; 0 a 30 de 100 violaciones; 0 % a 30 % de violaciones en siete modelos, Claude Sonnet 4.6 con 19 %).
2. Las reglas de proceso se pierden más que las de especificación (6 veces).
3. Lo que las preserva en las mediciones es sacarlas del texto que se resume y reinyectarlas textual; repetirlas una vez tras compactar ayuda pero no alcanza (13/100).
4. Los agentes heredan la deriva del contexto que reciben, y la jerarquía de instrucciones no la previene.
5. Una compuerta determinista previa a la escritura mejora el cumplimiento donde la herramienta deja pasar cualquier llamada (+12 puntos, un dominio, modelos de 2026 en un caso).
6. La doc de Claude Code y la de Foundry confirman el diseño: el contexto de proyecto se relee de disco; lo conversacional no persiste.

**Es práctica recomendada, sin medición:** recordatorios periódicos o por evento; listas de verificación antes de acciones irreversibles; revisores LLM de adherencia; el tope de 200 líneas de CLAUDE.md; "reglas cortas y concretas"; escribir en tono prescriptivo (hay un indicio, no una cifra confirmada); sesiones cortas con `/clear`.

**Debe medir la fábrica por su cuenta:**
- Tasa de violación de cada regla crítica antes y después de compactar, con los modelos y el arnés que use (el único dato de Claude actual es 19 % en Sonnet 4.6, de un benchmark ajeno).
- Retención de reglas por tipo (proceso, seguridad, alcance) y por largo de sesión, con una regla señuelo conocida.
- Qué reglas se hacen cumplir con hook o permiso y cuáles quedan en texto; cuántas salvaguardas dependen de un solo mecanismo. Las listas de permisos no son frontera de seguridad (CON-002).
- Si un recordatorio periódico mejora algo sobre la reinyección tras compactar.
- Si un revisor LLM detecta violaciones de reglas, frente a una regla programada (MOD-006 sugiere que no).
- Tamaño de sesión a partir del cual conviene reiniciar y recargar de disco.

Registros relacionados: CTX-002, CTX-003, CTX-009, CON-002, CON-003, MOD-006, SEG-006. Sugerencia: CTX-009 deja de ser "sin evidencia" en el punto de pérdida al compactar; el informe crudo no se guardó en el repositorio.
