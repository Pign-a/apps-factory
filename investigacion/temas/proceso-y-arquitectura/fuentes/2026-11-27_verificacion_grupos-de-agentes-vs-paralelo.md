---
id: F43
tipo: verificacion
tema: proceso-y-arquitectura
temas_secundarios: [economia-de-proyectos-ia, contencion-de-agentes]
fecha: 2026-11-27
ronda: 10-contexto-y-reglas
estado: sin-editar
---

# Grupos de agentes frente a agentes en paralelo: eficiencia sin y con costo

> **Nota de método.** Todo se leyó con WebFetch, que devuelve un resumen de un modelo auxiliar. Los fragmentos entre comillas hay que cotejarlos antes de llevarlos a un cliente. De arXiv se leyeron abstracts y, para 2512.08296, 2611.33893, 2611.09798 y 2610.10263, las primeras ~100.000 caracteres del HTML. El PDF de 2512.08296 no se pudo leer (binario). No se leyó el original de Anthropic ni el de Cognition. Ningún sitio dio 403 o 503. Se descartaron sin citar los datos de blogs que no se pudieron rastrear (27,67 % de conflictos de merge, "4 a 220 veces" más tokens de un resumen de vendor) y un preprint de Amdahl generalizado de TechRxiv que solo se vio en el resultado del buscador, sin leerlo.

## Pregunta
¿Cuánta eficiencia hay entre grupos coordinados (orquestador y roles) y agentes en paralelo, sin costo (A) y con costo (B)?

## Respuesta corta
No existe una comparación directa de las tres configuraciones (único, paralelo independiente, grupo) en código, con modelos de 2026, que reporte a la vez tasa de resolución, tiempo de reloj y dólares. Lo más cercano son tres estudios parciales (Google, Vals, 2611.09798). Costo por cambio aceptado (merge) por configuración: sin evidencia.

## Cotejo de las cifras de segunda mano

**1. Google, Towards a Science of Scaling Agent Systems (arXiv 2512.08296). Estado: corregido.**
- La cifra +81 % existe, pero es una sola tarea. Es +80,8 % (la v1 decía 80,9 %) con arquitectura centralizada en Finance-Agent, que es la tarea descomponible. No es un promedio de "tareas paralelizables".
- La caída de −39 % a −70 % es solo PlanCraft (planificación secuencial). El abstract v3 da el extremo como "−70,0 %".
- Las 180 configuraciones corresponden a la v1 (4 benchmarks). La v3 (2026-04-08) dice 260 configuraciones y 6 benchmarks.
- Los 17,2 y 4,4 veces existen, pero son amplificación a nivel de traza. A nivel de tarea el factor es ~1,1 a 1,3. Además, el efecto de la amplificación no es significativo en la regresión del propio paper (p = 0,658). Los autores atribuyen las diferencias sobre todo a eficiencia y sobrecarga.
- "Independiente" es un ensamble sin comunicación entre agentes. El agregador concatena salidas "sin validación cruzada ni voto mayoritario". No es best-of-n con selector.
- Fragmento: "Independent systems amplify trace-level errors 17.2× through unchecked error propagation".
- Datos útiles que no estaban en la cita. Sobrecarga en turnos sobre agente único: independiente 58 %, centralizado 285 %, híbrido 515 %. Éxitos por mil tokens: único 67,7, independiente 42,4, centralizado 21,5. Con agente único sobre ~45 % de acierto, agregar agentes da retornos negativos. No se midió tiempo de reloj. En SWE-bench Verified (20 instancias, IC anchos): claude-sonnet-4-5, único 75 %, centralizado 70 %, independiente 55 %.
- Fuente: https://arxiv.org/abs/2512.08296 (y /html/2512.08296v3). v1 2025-12-09, v3 2026-04-08. Autores de Google. Modelos de 2025 (GPT, Gemini, Claude).
- Clase E. Calidad RS en diseño, modelos de la generación previa. Medición, con una regresión predictiva que es modelo y no medición directa.
- Implicancia: citar "−39 % a −70 %" solo para planificación secuencial, y no como regla general.

**2. arXiv 2611.33893 (Lyu, Yin, Zhang; 2026-11-25). Estado: confirmado-primaria, con precisiones.**
- Título: When Are Parallel Subagents Effective for Coding?. Tarea: construcción de repositorios (NL2Repo, ProgramBench), GPT-5.6, 6 y 6.1 Sol, con réplica en Claude Code con Opus 5.5.
- Gana "solo 1 a 5 puntos" de pruebas ocultas. El costo es 2,6 a 3,2 veces en ProgramBench y 3,8 veces en NL2Repo. A costo igual, el agente único iguala o supera al multi.
- Tiempo de reloj mixto: NL2Repo 19,3 contra 26,6 min a favor del multi. ProgramBench 40,2 contra 39,3 min, empate. Con GPT-6 Sol el multi tardó más (24,0 contra 18,0).
- Una frase de prompt al agente único ("probar el ejecutable de referencia") recuperó 6,7 de los 8,8 puntos con ~50 % más de costo (el multi, +275 %). Con GPT-6 y 6.1 casi no cambió. Esto corrige "recupera casi todo": vale para un modelo.
- Dos corridas iguales difieren ~7 puntos, más que la brecha media único–multi. La ventaja en tareas difíciles baja con la generación: 8,8, 6,0 y 2,8 puntos.
- Solo corridas multiagente terminaron con un programa que no compila (2 de 30 extendidas). Las verificaciones del propio agente no detectaron 14 de 15 roturas.
- Clase E. Calidad RD (preprint, un día de antigüedad). Medición.
- Fuente: https://arxiv.org/abs/2611.33893.

**3. Geng y Neubig, arXiv 2603.21489. Estado: parcial.**
- Título real: Effective Strategies for Asynchronous Software Engineering Agents. Método CAID: manager central con plan por dependencias, ejecución concurrente y workspaces aislados (git worktree, commit, merge). v1 2026-03-23, v2 2026-07-08.
- Las cifras +25,6 y +14,7 coinciden, y el abstract las da como absolutas ("25.6% absolute", PaperBench; "14.7%", Commit0). Se confirma solo el abstract. No se leyó el cuerpo, así que se desconocen el costo, el tiempo, el modelo y el rango de variación.
- Clase E. Calidad RD. Medición de un método propuesto por los autores, sin evaluador independiente. PaperBench es reproducción de papers y Commit0 es desarrollo de bibliotecas Python, no tareas de cambio en producto.
- Fuente: https://arxiv.org/abs/2603.21489.

**4. Vals AI (2026-10-09). Estado: confirmado-primaria.**
- Post "Do Agent Teams Pay Off? A Case Study on Vibe Code Bench". Son 50 apps y 8 configuraciones, **una corrida cada una**. El equipo tiene un líder con hasta 5 subagentes, y la instrucción de delegar solo se les dio a los equipos.
- Costo por app (único contra equipo): Sol medio 1,22 contra 3,07 USD (2,5×). Sol máximo 4,82 contra 8,54 (1,8×). Opus medio 4,08 contra 9,10 (2,2×). Opus máximo 23,77 contra 122 (5,1×).
- Puntaje: solo Sol medio mejora de forma significativa (77,6 a 84,9, p = 0,005). Opus medio da 91,5 contra 91,2. Opus máximo da 89,8 contra 93,2, no significativo.
- Tiempo de reloj mediano: Sol máximo 27,6 contra 38,4 min a favor del equipo. Opus máximo 174,1 contra 74,7 min, el equipo es 2,3 veces más lento.
- El costo extra es sobre todo contexto en caché: cada subagente relee la especificación. Opus máximo: los subagentes leen una mediana de 224 millones de tokens en caché por app, contra 55 millones del agente único.
- Fragmento: "a team can boost performance, but higher reasoning effort is an alternative worth weighing".
- Clase E. Calidad RD. Medición de una empresa que vende evaluaciones. No vende ninguna de las configuraciones comparadas. Puntaje es tasa de pruebas de UI pasadas, no mantenibilidad ni seguridad.
- Fuente: https://www.vals.ai/blogs/multi-agent-vibe-code-bench.

**5. Cursor, 20 agentes rendían como 2 o 3. Estado: confirmado-primaria, es una observación.**
- Fragmento: "Twenty agents would slow down to the effective throughput of two or three, with most time spent waiting." (2026-01-14). Un post posterior dice "1-3" (visto solo en el resumen del buscador).
- Es lo que ocurrió con agentes pares coordinados por un archivo compartido con locks, antes del rediseño. Luego pasó a concurrencia optimista y a planificadores y trabajadores, y dice que quitar el rol integrador mejoró resultados. No hay n ni dato de calidad.
- Cursor, 2026-07-20 (vendor, una sola tarea): reconstruir SQLite costó de 1.339 a 10.565 USD según la mezcla de modelos con calidad "similar". El enjambre viejo acumuló más de 70.000 conflictos de merge, contra menos de 1.000 del nuevo.
- Clase E. Calidad RD, dato de vendor sobre su propio producto. Indicio de mecanismo, no tasa.
- Fuentes: https://cursor.com/blog/scaling-agents y https://cursor.com/en-US/blog/agent-swarm-model-economics.

## Hallazgos nuevos (no estaban en el registro)

- **Independientes con selección, el mejor soporte de "paralelo" (arXiv 2611.09798, 2026-11-06).** Doce tareas largas de optimización (kernels de GPU, pruebas en Lean, heurísticas en C++) con Qwen3.8-27B y presupuesto de 100 agentes de 12 horas. El selector es el mejor puntaje verificado automáticamente.
- Best-of-N "satura rápido": a 20 agentes ya se alcanza entre 60 % y 94 % de la ganancia de 100.
- Equipos de 10 en paralelo superan a independientes en 10 de 12 tareas (+10 % con 10 agentes, +27 % con 100).
- El equipo orquestado quedó **por debajo** del equipo plano y de los independientes en las 3 tareas donde se probó: "el orquestador es un cuello de botella".
- Límites: preprint, un modelo chico como principal, el presupuesto está en agentes y horas y casi no hay dólares, y no son tareas de resolución de issues. Requiere un puntaje automático para elegir. Clase E, RD.
- Fuente: https://arxiv.org/abs/2611.09798.
- **Concurrencia dinámica en agentes comerciales (arXiv 2610.10263, 2026-10-07).** 354 tareas y 2.124 ejecuciones con Codex, Claude Code y Kimi Code, activando o no la concurrencia.
- La tasa de éxito no mejora de forma consistente: Codex no significativo, Claude Code y Kimi Code bajan de forma significativa.
- El tiempo de reloj promedio sube en 14 de 15 combinaciones. Entre 366 tareas resueltas en ambos modos, la concurrencia fue más rápida en 102 (27,9 %).
- Tokens de 1,41 a 3,31 veces. Codex usó ~24,1 millones de tokens por tarea resuelta, contra ~7,7 millones en secuencial.
- En SWE-bench Verified no hay ganancia (Claude Code 83 % a 59 %). En tareas largas hay mejoras (NL2Repo: Codex 34,6 % a 57,7 %).
- Fallas: 33,2 % de las instancias de patrones son estado compartido y merge. Otros patrones: gobernanza de ejecución 29,0 %, orquestación 28,5 %, contexto global 9,3 %.
- Clase E. Calidad RD (preprint). Este es el único estudio con costo por tarea resuelta, en tokens.
- Fuente: https://arxiv.org/abs/2610.10263.
- **Qué limita el aceleramiento.** Co-Coder (arXiv 2606.00953, 2026-05-31) modela el trabajo como un grafo con camino crítico y costo de transferencia de contexto. Reporta hasta 2,10× de reloj, hasta −35 % de costo y hasta +14,0 % de acierto, en 28 tareas contra ejecución secuencial y Claude Code con Agent Teams. Solo abstract, método propio. Es un ejemplo de que un partidor que respeta dependencias supera a un grupo genérico.
- CodeCRDT (arXiv 2510.18893, 2025-10): de +21,1 % de velocidad a −39,4 %, según la tarea (600 corridas, solo abstract, modelos sin nombrar, calidad V).
- icat-agent (arXiv 2606.25514, 2026-06): +3,6 a +8,4 % en SWE-bench Verified, a costo similar o menor que Claude Code multiagente. Método propio.
- **Punto de saturación en tiempo de reloj: sin medición de agentes de código.** Lo medido indica que el tope lo ponen dependencias, integración y conflictos, no el número de agentes. Cursor, 2610.10263 y 2611.33893 coinciden, pero ninguno barre N en una tarea de producto con tiempo y dólares.
- **Carga de revisión humana por configuración: sin evidencia.** No hay estudio que relacione cantidad de agentes con horas del revisor. Lo indirecto está en F10 (Harvard/Jellyfish: +35 % de comentarios por PR, tiempo PR-a-merge +49 %).

## Tabla comparativa (resumen de evidencia, E, mayormente RD)

| | Agente único | Paralelo independiente (misma tarea o tareas distintas) | Grupo con orquestador y roles |
|---|---|---|---|
| **A: calidad** | Línea base. Gana o empata en tareas secuenciales y acotadas (SWE-bench: 75 % contra 55 % independiente, Google; 83 % contra 59 % con concurrencia, 2610.10263). | Misma tarea con selector automático: sube, pero satura cerca de 20 agentes (2611.09798). Sin selector, empeora (Google). Tareas distintas: sin medición limpia. | +80,8 % en una tarea descomponible, −39 % a −70 % en la secuencial (Google). Vals: +7,3 en 1 de 4 comparaciones. 2611.33893: +1 a +5. CAID: +25,6 y +14,7 en dos benchmarks. |
| **A: velocidad** | Referencia. Opus máximo, 74,7 min (Vals). | Cursor: 20 agentes con locks rinden como 2 o 3. Sin dato propio con tareas independientes. | Mixto o más lento: 14 de 15 combinaciones más lento en 2610.10263. Vals: Sol más rápido, Opus 2,3× más lento. Co-Coder hasta 2,10× con partición por dependencias. |
| **B: costo** | Mejor éxito por token: 67,7 por mil tokens (Google). Opus medio: 91,5 % a 4,08 USD frente a 93,2 % a 122 USD de un equipo (Vals). | Costo crece con el número de agentes (por construcción). Sobrecarga en turnos +58 % y 42,4 éxitos por mil tokens (Google). Rendimiento marginal decreciente (2611.09798). | 1,8 a 5,1× (Vals), 2,6 a 3,8× (2611.33893), 1,41 a 3,31× tokens y ~3,1× tokens por tarea resuelta (2610.10263). Éxitos por mil tokens: 21,5 (Google). A igual costo el único empata o supera (2611.33893). |
| **B: por cambio aceptado** | Sin evidencia. | Sin evidencia. | Sin evidencia. |

Fuente de cada celda: los cinco estudios anteriores. La tabla resume, no promedia. Los estudios usan tareas, modelos y definiciones de "grupo" distintas.

## Costo de coordinación frente a trabajo útil
- Vals: la mayor parte del costo extra es releer contexto en caché por cada subagente, es decir repetición, no mensajes.
- Google: sobrecarga en turnos de 58 % (independiente) a 285 % (centralizado). Ningún estudio separa mensajes, contexto repetido y trabajo útil en dólares. Estado: parcial.

## Lo que no se pudo verificar
- Cuerpo de Geng y Neubig (costo, modelo, variación).
- Costo, tiempo de reloj y tasa de resolución de las tres configuraciones en un mismo estudio de código con modelos 2026.
- Costo por merge o por cambio aceptado, por configuración.
- Horas de revisión humana según número de agentes.
- Segunda mitad del HTML de Google, 2611.33893, 2611.09798 y 2610.10263 (no leída).
- El post de Anthropic del compilador y el de Cognition no se releyeron. Siguen como los dejó F10.

## Regla provisional (hipótesis a probar, no es conclusión)
1. **Agente único por defecto.** Es la opción con mejor calidad por dólar en lo medido, y gana en tareas secuenciales.
2. **Paralelo independiente (mismo trabajo, varias corridas)** solo si hay un selector automático confiable (pruebas, puntaje) y la tarea es difícil o de exploración. Tope inicial de 5 a 10 corridas por la saturación.
3. **Grupo con orquestador** solo si la tarea se descompone en partes con interfaces definidas (contrato escrito) y se acepta pagar de 2 a 5 veces. Un solo escritor por archivo y un revisor con contexto limpio, como ya indica la regla de F10.
4. Antes de escalar: probar una instrucción más al agente único (por ejemplo, verificar contra una referencia) o más esfuerzo de razonamiento. Vals y 2611.33893 muestran que a veces rinde igual por mucho menos.

**Qué debe medir la fábrica** (por tarea y por configuración): dólares y tokens totales con el contexto en caché separado, tiempo de reloj hasta el merge, tasa de resolución con pruebas ocultas, cambios aceptados sobre intentados, costo por cambio aceptado incluyendo corridas abandonadas, conflictos de merge y roturas de build, tiempo del revisor y cambios solicitados por PR, y repeticiones por tarea para estimar el ruido (~7 puntos).

## Cambios sugeridos al registro (los hace quien registra)
- COS-004: se confirma 1,8 a 5,1× (Vals, 2026-10-09, una corrida por configuración, solo Sol medio significativo). Agregar el dato de tiempo de reloj y el de repetición de contexto.
- Dos filas nuevas E: 2611.33893 (con la precisión de 2,6 a 3,8× y "a costo igual, el único iguala") y 2610.10263. Corregir la cita de Google (260 configuraciones en la v3, +80,8 % en una sola tarea, 17,2× y 4,4× a nivel de traza). Marcar "Citable" solo con atribución. Sin cifra citable a clientes de Cursor ni de Geng y Neubig hasta leer el cuerpo.
- Pendiente de la cola de verificación: leer el cuerpo de 2603.21489 y buscar un estudio con único, paralelo con selección y grupo en un mismo benchmark con dólares y reloj.
