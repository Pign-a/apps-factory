# Resumen de la ronda 10

Lo importante de la investigación sobre cómo sostener reglas, seguridad y objetivos en agentes de larga duración y en paralelo, y sobre la eficiencia de grupos de agentes frente a agentes en paralelo (27-nov-2026). Detalle y fuentes en [../investigacion/README.md](../investigacion/README.md). Casi todo viene de preprints de 2026: se cita como indicio, con atribución.

## Reglas, seguridad y objetivos

1. **Las reglas dichas en la conversación se pierden al compactar el contexto.** En un preprint los compactadores retienen en promedio 17 % de las reglas inyectadas, y en otro con siete modelos (Claude Sonnet 4.6 con 19 %) hay 30 % de violaciones tras compactar contra 0 % antes.
2. **Las reglas de proceso se pierden unas 6 veces más que las de especificación.**
3. **Lo que las preserva en las mediciones** es sacarlas del texto que se resume y reinyectarlas textual. Repetirlas una vez después de compactar ayuda pero no alcanza.
4. **La deriva de objetivo** depende del contenido previo del contexto y se hereda de la trayectoria de otros agentes. La jerarquía de instrucciones predice mal la resistencia.
5. **Las reglas como verificaciones automáticas fuera del modelo** bajan las violaciones más que pedirlas en el prompt, con costo de utilidad. Sin medición en agentes de código.
6. **Las instrucciones guían y la configuración gestionada obliga.** Los hooks fallan abiertos por defecto; los rulesets de GitHub tienen lista de bypass.
7. **Con agentes en paralelo** la interferencia real parece rara y un mensaje con el contexto compartido la mitiga. Diseño provisional por capas, con mejor respaldo en configuración gestionada y reglas deterministas para seguridad, y sin ninguna medición de eficacia para sostener objetivos.

## Grupos de agentes frente a agentes en paralelo

8. **No hay una comparación directa de agente único, paralelo y grupo en código con modelos de 2026,** con tasa de resolución, tiempo de reloj y dólares a la vez. Costo por cambio aceptado por configuración: sin evidencia.
9. **Sin tener en cuenta el costo:** el grupo coordinado supera a los agentes independientes sin comunicación en tareas descomponibles y pierde en las secuenciales. El paralelo con selector automático satura cerca de 20 agentes. La ganancia de subagentes en construcción de repositorios es de 1 a 5 puntos.
10. **Teniendo en cuenta el costo:** los grupos cuestan de 1,8 a 5,1 veces lo de un agente único, y a igual costo el único iguala o supera. El costo extra es sobre todo contexto repetido. La concurrencia en agentes comerciales hizo más lento el tiempo de reloj en 14 de 15 combinaciones.

**Corrección importante a lo dicho antes:** el +81 % de Google es de una sola tarea descomponible, la caída de 39 % a 70 % es solo de planificación secuencial, y los 17,2 y 4,4 veces de amplificación de errores son a nivel de traza (a nivel de tarea, de 1,1 a 1,3 veces) y no son significativos en la regresión del paper.

## Regla provisional (hipótesis)

Agente único por defecto. Paralelo independiente solo con un selector automático confiable y un tope inicial de 5 a 10 corridas. Grupo con orquestador solo si la tarea se descompone con interfaces definidas y se acepta pagar de 2 a 5 veces. Antes de escalar, probar una instrucción más al agente único o más esfuerzo de razonamiento.

## Qué debe medir la fábrica

La tasa de violación de cada regla crítica antes y después de compactar, con una regla señuelo; dólares y tokens por tarea y por configuración con la caché separada; tiempo hasta el merge; costo por cambio aceptado con las corridas abandonadas; conflictos de merge; tiempo del revisor; y repeticiones por tarea para estimar el ruido.

## Qué falta

[../investigacion/registro/cola-de-investigacion.md](../investigacion/registro/cola-de-investigacion.md).
