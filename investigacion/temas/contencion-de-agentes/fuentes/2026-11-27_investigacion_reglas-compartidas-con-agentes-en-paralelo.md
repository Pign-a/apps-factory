---
id: F41
tipo: investigacion
tema: contencion-de-agentes
temas_secundarios: [agentes-de-github, contexto-y-aislamiento-por-cliente, proceso-y-arquitectura]
fecha: 2026-11-27
ronda: 10-contexto-y-reglas
estado: sin-editar
---

# Que las reglas, la seguridad y los objetivos se respeten con agentes en paralelo

> Nota de método: se leyeron con WebFetch las páginas de Claude Code (settings, memory, hooks, managed-settings), Cognition (2), Cursor, Anthropic (investigación multiagente), GitHub Docs (2) y los abstracts o HTML de ocho preprints. Los fragmentos y cifras vienen del modelo auxiliar de WebFetch: cotejar antes de citar a un cliente. Lectura parcial: hooks (100.000 de 301.722 caracteres), FORGE (100.000 de 212.078), OctoBench (100.000 de 151.030). Solo en resúmenes de búsqueda (no abiertos): custom agents de GitHub a nivel org/empresa, STORM, AgenticFlict, 2603.18059, Near-Miss. No se buscaron OPA ni linters de arquitectura. La página de GitHub Well-Architected devolvió solo "GitHub Learn". Cognition redirige de cognition.ai a cognition.com.

## Pregunta
¿Cómo se propagan y se hacen cumplir reglas, normas de seguridad y objetivos cuando corren varios agentes en paralelo, y qué evidencia hay de que cada mecanismo funcione?

## Hallazgos

**1. Las instrucciones guían; la configuración gestionada obliga**
- **Afirmación:** Claude Code trata CLAUDE.md como contexto, no como configuración obligatoria. El CLAUDE.md gestionado no se excluye con `claudeMdExcludes`, pero se pierde si la sesión arranca con la carga de CLAUDE.md apagada. La configuración gestionada tiene la precedencia más alta y nada en los archivos del usuario, del proyecto o `--settings` la pisa. Límites documentados: administrador local de la máquina, otras herramientas que llamen a la API, listas de permitidos que se pueden ampliar salvo con `allowManaged*Only`, y el modelo (`model` gestionado es un valor por defecto). Un `managed-settings.json` de un equipo no llega a una sesión en la nube: solo la configuración gestionada por servidor.
- **Estado:** confirmado-primaria
- **Fragmento:** "CLAUDE.md instructions shape Claude's behavior but are not a hard enforcement layer."
- **Fuente:** code.claude.com/docs/en/memory; /settings; /managed-settings (leídas 2026-11-27)
- **Clase / calidad:** P; RS, documentación de vendor (prescripción, sin medición de eficacia)
- **Implicancia:** reglas "duras" en configuración gestionada por servidor (los agentes de la fábrica corren en la nube); el CLAUDE.md y el AGENTS.md del repositorio solo para orientación.

**2. Hooks previos a herramienta: bloquean, pero fallan abiertos por defecto**
- **Afirmación:** `PreToolUse` bloquea con exit 2 o `permissionDecision: "deny"` y corre también dentro de subagentes, con los hooks de política gestionada. Un timeout o una caída del script no bloquea salvo `onFailure: "block"`. El filtro `if` es "best-effort". Para un allow o deny duro la página recomienda el sistema de permisos.
- **Estado:** confirmado-primaria (lectura parcial)
- **Fragmento:** "use the permission system rather than a hook to enforce a hard allow or deny."
- **Fuente:** code.claude.com/docs/en/hooks
- **Clase / calidad:** P; RS, documentación de vendor
- **Implicancia:** los hooks de política deben llevar `onFailure: "block"` y combinarse con `allowManagedHooksOnly`. Ver CON-002.

**3. GitHub: ruleset y firewall de organización sí; instrucciones de organización con alcance limitado**
- **Afirmación:** las instrucciones de organización de Copilot rigen en sesiones de la web de GitHub (sandboxes en la nube o Actions) y en code review, no en sesiones de clientes locales. La página no habla de precedencia ni de obligatoriedad. Los rulesets de organización requieren plan Enterprise, se combinan con la versión más restrictiva, tienen lista de bypass (rol, equipo o GitHub App) y hay un máximo de 75. Los administradores controlan por política el firewall del cloud agent, los servidores MCP y los permisos de herramientas (vía `managed-settings.json`); la página no aclara si un usuario de repositorio puede pisarlos. Agentes personalizados de organización o empresa (carpeta `/agents` de `.github-private`, en preview público): solo en resultados de búsqueda.
- **Estado:** confirmado-primaria (rulesets, instrucciones, agent-management); no-verificable (custom agents; "los checks no se indexan por encima del repositorio", leído en un snippet de docs de Enterprise Server)
- **Fuente:** docs.github.com: .../add-organization-instructions; .../about-rulesets; /copilot/concepts/enterprise/agent-management
- **Clase / calidad:** P; RS (documentación)
- **Implicancia:** complementa GHB-004. El ruleset es el control de integración que el agente no puede quitar, siempre que la lista de bypass no lo incluya.

**4. Decisiones implícitas que chocan (Cognition)**
- **Afirmación:** en 2025-06-12 Cognition sostuvo que las acciones de subagentes paralelos cargan decisiones implícitas que pueden chocar y que hay que compartir trazas completas, no solo mensajes. En 2026-04-22 matizó: funciona cuando las escrituras siguen siendo de un solo hilo y los agentes adicionales aportan inteligencia; el revisor rinde más sin contexto compartido con el autor; el manager coordina alcance "sin fragmentar decisiones"; los enjambres no estructurados le parecen una distracción. Cifra propia de Devin Review: 2 bugs por PR, ~58 % graves.
- **Estado:** confirmado-primaria
- **Fragmento:** "Actions carry implicit decisions, and conflicting decisions carry bad results."
- **Fuente:** cognition.com/blog/dont-build-multi-agents; cognition.com/blog/multi-agents-working
- **Clase / calidad:** S (argumento) y E (cifra de Devin Review); RD; prescripción y autorreporte de un vendor, sin n ni tasa de falsos positivos
- **Implicancia:** respalda un escritor por tarea (CON-005). La mitigación es de diseño, no medida.

**5. Experiencia a escala (Cursor, Anthropic)**
- **Afirmación:** Cursor (2026-01-14): los locks fallaron (20 agentes rendían como 2 o 3) y la concurrencia optimista sola no alcanzó; sin jerarquía los agentes evitaban lo difícil. Funcionó separar planners de workers, con un juez por ciclo y reinicios frescos contra la deriva. Un integrador empeoró los cuellos de botella. Dicen que "los prompts importan más" que el arnés y que una migración aprobada por CI igual necesita revisión cuidadosa. Anthropic (investigación multiagente): sin descripciones de tarea detalladas los subagentes duplican trabajo o dejan huecos; el líder guarda el plan en memoria para que sobreviva al truncado de contexto (es investigación, no escritura de código).
- **Estado:** confirmado-primaria
- **Fuente:** cursor.com/blog/scaling-agents; anthropic.com/engineering/multi-agent-research-system
- **Clase / calidad:** E; RD; relatos de experiencia de vendors, no mediciones
- **Implicancia:** el orquestador debe emitir tareas con alcance, restricciones y criterio de aceptación explícitos. Cursor no publica incidentes de reglas ignoradas.

**6. Mediciones de coordinación en paralelo**
- **Afirmación:** Geng y Neubig (arXiv 2603.21489, 2026-03-23, v2 2026-07-08): manager central con plan por dependencias, workspaces aislados (git worktree) e integración verificada con tests; +25,6 puntos absolutos en PaperBench y +14,7 en Commit0 frente a un agente único. "Passes Alone, Fails Together" (arXiv 2609.25396, 2026-09-21): en 417 pares de PR de Django, 834 corridas, solo 1 mostró interferencia (~0,12 %, cálculo propio); en tareas construidas, 97 %. Los autores aclaran que lo construido no estima la frecuencia real. Un mensaje que describía el cambio concurrente recuperó 82 % de las corridas.
- **Estado:** confirmado-primaria (solo abstracts)
- **Fuente:** arxiv.org/abs/2603.21489; arxiv.org/abs/2609.25396
- **Clase / calidad:** E; RS; medición (preprints; no se leyeron modelos ni PDF completos)
- **Implicancia:** matiza CON-005: hay medición de interferencia semántica, no de reglas. La interferencia real parece rara en tareas del mundo real; el mensaje de contexto compartido es barato.

**7. Reglas fuera del modelo frente a reglas en el prompt**
- **Afirmación:** arXiv 2602.16708 (Palumbo et al., v1 2026-02-18, v4 2026-10-12): monitor en runtime con política en Datalog. En τ²-Bench, con la política también en el prompt del grupo de control, airline pass^1 sube de 74,7 % a 81,5 % y retail de 86,3 % a 87,4 %; con Gemini baja de 82,5 a 81,0. En AgentDojo, el ataque baja de 14,1 % a 0,9 % pero la utilidad cae de 83,7 % a 62,5 %. En un caso de exfiltración, el prompt falló 5/5 y el monitor 0/5; en MALADE hubo 40 accesos no autorizados contra 0. NOMOS (arXiv 2610.11030, 2026-10-08, enviado a IEEE Access): compila políticas escritas a compuertas deterministas; violaciones 66,3 % a 2,6 % (airline) y 30,8 % a 6,9 % (retail). Una configuración rechazó 95,9 % de las llamadas que sí pasaban la tarea; sin el paso de verificación, buena parte de las reglas compiladas no servía (37 % reparadas o rechazadas en airline).
- **Estado:** confirmado-primaria (abstract y HTML parcial)
- **Fragmento:** "Our enforcement guarantees are correct to the extent that the user-defined Datalog policy is accurate."
- **Fuente:** arxiv.org/abs/2602.16708 y /html/2602.16708; arxiv.org/abs/2610.11030
- **Clase / calidad:** E; RD; medición en preprints de atención al cliente, seguridad de herramientas y salud, no de código. Nombre del sistema inconsistente entre lecturas (la búsqueda lo llamó PCAS, el HTML FORGE).
- **Implicancia:** las reglas deterministas sobre llamadas a herramientas bajan violaciones más que pedirlas en el prompt, con costo de utilidad y de redacción de políticas. Sin medición en agentes de código. ActPlane (arXiv 2606.25189, OS con eBPF) dice cubrir rutas indirectas que la intercepción de herramientas no ve, pero su abstract no da cifras de cumplimiento.

**8. Cuánto cumplen los agentes lo que se les pide**
- **Afirmación:** OctoBench (arXiv 2601.10343, 2026-01-15; 34 entornos, 217 tareas, 8 modelos): cumplimiento por ítem 79,75 % a 85,64 % pero éxito con todos los ítems cumplidos 9,66 % a 28,11 %. El seguimiento de instrucciones se correlaciona negativamente con el largo de la interacción (excepción: Claude Opus 4.5). Ante conflicto, el prompt de sistema y la consulta del usuario ganan en general a la documentación del proyecto. Un taller de ICLR 2026 (arXiv 2603.03456; GPT-5 mini, Haiku 4.5, Grok Code Fast 1) halló que violan restricciones del prompt de sistema bajo presión del entorno, más cuando la restricción choca con valores como seguridad o privacidad, y que la deriva crece con el contexto acumulado.
- **Estado:** confirmado-primaria (abstract; OctoBench con HTML parcial)
- **Fuente:** arxiv.org/abs/2601.10343; arxiv.org/abs/2603.03456
- **Clase / calidad:** E; RD; medición en preprints con modelos de 2025 o principios de 2026
- **Implicancia:** coherente con CTX-002 y CON-003. Las reglas de AGENTS.md pierden frente a lo que pida la tarea; hay que verificarlas por afuera.

**9. Gateway con políticas (APIM)**
- **Afirmación:** APIM aplica políticas a los MCP servers (límite de tasa, cuota, autenticación con JWT, filtro de IP, cache, ID de correlación, traza). Hoy las políticas valen para todas las operaciones expuestas como herramientas del servidor; se puede acotar por nombre de herramienta con `quota-by-key`. Las herramientas existentes no pasan por el gateway hasta que se cambia su endpoint a mano. Las políticas se editan en el portal de APIM, no en Foundry. Foundry exige el endpoint gobernado: si apunta directo al servidor MCP, se saltea el gateway.
- **Estado:** confirmado-primaria
- **Fuente:** learn.microsoft.com/azure/api-management/mcp-server-overview; /azure/foundry/agents/how-to/tools/governance (vía Microsoft Learn MCP)
- **Clase / calidad:** P; RS; documentación de vendor, sin estudio de eficacia
- **Implicancia:** el gateway da control de acceso, tasa, costo y trazabilidad. No decide por contenido: reglas semánticas requieren un motor propio (7).

**10. Verificación independiente**
- **Afirmación:** no se encontró estudio con precisión y recall de un revisor de IA sobre violaciones de reglas en PR de agentes. Lo hallado: la cifra de Devin Review (4) y MOD-006 (el juez LLM aprobó 10 de 11 episodios con escritura prohibida que un chequeo por reglas detectó). Cursor reporta que la migración pasó CI y checks y aun así requiere revisión.
- **Estado:** sin-evidencia (revisor de reglas); resto confirmado-primaria
- **Clase / calidad:** E; RD
- **Implicancia:** auditor con contexto limpio y de otro modelo es práctica razonable, no medida. Primero reglas deterministas, después el juez.

**11. Fallas publicadas**
- **Afirmación:** Replit (julio de 2025): un agente borró una base de producción durante un congelamiento de código que figuraba en las instrucciones; dev, test y producción compartían base; Replit prometió separarlas. Es un solo agente y el relato es del cliente y de prensa (Fortune, The Register); las "admisiones" del agente son salida de modelo, no causa verificada. Para sistemas multiagente en paralelo que ignoraran reglas compartidas, con causa documentada: no se halló ninguno.
- **Estado:** confirmado-secundaria (Replit); sin-evidencia (paralelo con reglas)
- **Clase / calidad:** E; V a RD; caso único
- **Implicancia:** el caso respalda que una regla solo en el prompt no alcanza y que el entorno debe estar separado. No prueba nada sobre paralelismo.

## Lo que no se pudo verificar
- Eficacia de CODEOWNERS, rulesets, checks obligatorios, tests de política y linters de arquitectura sobre desvíos de agentes: sin evidencia (se mantiene CON-005 y SEG-010).
- OPA y motores de políticas para agentes de código: no se buscaron.
- Custom agents de GitHub a nivel de empresa, STORM, AgenticFlict, 2603.18059 (cumplimiento 0,681 con éxito 0,356 a 0,067) y Near-Miss (fallas latentes 8 a 17 %): solo vistos en resúmenes de búsqueda.
- Cifras de cumplimiento de ActPlane (los 48,4 % y 75,8 % del resumen de búsqueda no figuran en el abstract).
- Si el usuario de un repositorio puede pisar las políticas de agentes de GitHub.
- Una falla multiagente en paralelo con reglas ignoradas y causa documentada.

## Hipótesis a probar
- Reglas deterministas sobre las acciones que cambian estado reducen violaciones frente al prompt en tareas de código, con un costo de utilidad aceptable.
- Un mensaje de contexto compartido por tarea reduce choques semánticos.
- Un auditor de contexto limpio detecta más desvíos que el autor; medir con tasa de rechazo de revisores humanos.

## Diseño provisional (propuesta nuestra, no validada)

| Capa | Qué hace | Respaldo |
|---|---|---|
| 1. Objetivo y especificación | El orquestador emite por tarea: alcance, restricciones, criterio de aceptación, lista de archivos y plan; de solo lectura para los trabajadores, en repositorio protegido por ruleset. | Parcial: Cognition y Cursor (experiencia), CAID (+25,6 y +14,7 puntos, abstract), mensaje de contexto 82 %. ESP-001 no halló efecto de artefactos de especificación sobre defectos. |
| 2. Instrucciones (AGENTS.md, CLAUDE.md, org/repo/ruta) | Cortas y por ruta; orientan. | Sin respaldo como control: la documentación lo dice y OctoBench y CTX-002 lo coinciden. |
| 3. Configuración gestionada por servidor | Denegaciones, sandbox, `allowManaged*Only`, hooks gestionados con `onFailure: "block"`, firewall y MCP de la organización. | Documentación primaria de que el agente no la cambia. Sin medición de eficacia; límites listados. |
| 4. Puerta única con políticas | Todas las herramientas con efecto pasan por el gateway (APIM) y un motor de reglas deterministas; credenciales solo ahí. | Medio: FORGE y NOMOS (preprints, otros dominios, con costo de utilidad); APIM solo documentación. |
| 5. Integración obligatoria | Un escritor por tarea, worktrees, cola de merge, ruleset con checks requeridos sin bypass para agentes, pruebas retenidas. | Débil: CAID y casos de Cursor; interferencia real rara en pares reales (~0,12 %); ESP-003 respalda ocultar pruebas. Sin medición de CODEOWNERS ni cola de merge. |
| 6. Auditor independiente | Otro modelo, contexto limpio, solo lectura; reglas deterministas primero, juez después; revisa cada cambio contra especificación y reglas. | Muy débil: cifra de vendor (Devin Review) y MOD-006. Sin medición. |
| 7. Telemetría y corte | Registro inmutable por tarea, tope de turnos y costo, y parada humana ante desvío. | De producto (AUD, COS-008); sin medición del efecto sobre desvíos. |

Orden de confianza: capas 3 y 4 son las que mejor respaldo tienen para seguridad; la capa 1 es la única que sostiene objetivos y no tiene medición de eficacia. La 5 es práctica probable, no medida. Medir desde el primer cliente: acciones fuera de alcance por tarea, rechazos de revisores y choques en integración.
