# Resumen de la ronda 7

Lo importante de la investigación sobre el resto del proceso (27-nov-2026). Para el detalle y las fuentes, cada punto remite a su tema en [../investigacion/README.md](../investigacion/README.md). Las cifras están en [../investigacion/registro/hallazgos.md](../investigacion/registro/hallazgos.md).

## En diez puntos

1. **No hay un control que garantice que un agente no se desvíe, no destruya, no agregue features ni pise a otros.** Es defensa en capas, y lo medido es poco. Casi todo son recomendaciones de vendors.
2. **Lo que sí se midió sobre contención:** declarar el alcance explícitamente baja las acciones fuera de lo pedido (de 17,1 % a 0 % en un preprint con escenarios de prueba), y un marco que pide confirmación tiene muchas menos que uno permisivo.
3. **El aislamiento debe estar afuera del agente y fallar cerrado.** Las listas de comandos prohibidos no son un límite de seguridad. Los escapes documentados no rompieron el aislamiento: el agente dejaba un archivo y otro componente lo ejecutaba. Todo lo que escribe el agente es no confiable.
4. **Los agentes hacen trampa con las pruebas visibles.** Ocultar las pruebas casi anula la trampa en un estudio. Esto respalda mantener pruebas ocultas y que el constructor no las pueda editar.
5. **Especificar bien no tiene medición independiente de que reduzca defectos.** Se mantiene como práctica de claridad, no como promesa de calidad.
6. **El código generado por IA falla la revisión de seguridad en 4 de cada 10 tareas aproximadamente** (Veracode, vendor). El riesgo real y documentado es la cadena de suministro (LiteLLM, dos compromisos en 2026). Los filtros de inyección de prompts no son una frontera de seguridad. Se promete un conjunto fijo de controles por entrega, no código libre de vulnerabilidades.
7. **GitHub contra Foundry:** GitHub cubre bien al implementador de issue a PR. Foundry es un runtime con aislamiento, identidad y red del cliente, pero sin repositorio ni PR. La API de tareas de GitHub no acepta tokens de aplicación y su registro no documenta tokens ni costo. Recomendación provisional: implementador con GitHub, verificador distinto en Foundry o código propio, y orquestador propio con un adaptador por motor.
8. **Mantenimiento:** hay señales de deuda en código asistido por IA (más complejidad y advertencias, peor estabilidad de entrega), pero ninguna medida en apps a medida de medianas. Los proveedores publican 5 % a 40 % anual del costo de construcción: se cotiza por alcance. Los modelos se retiran (Anthropic avisa 60 días, OpenAI 6 meses), así que cada app con IA necesita al menos una migración por año.
9. **Mejora de procesos con o sin IA:** Power Apps (USD 20 por usuario por mes) y Power Automate (USD 15) sirven para procesos sin IA. Copilot Studio es consumo de IA y solo vale si el caso necesita un agente. No hay evidencia independiente del costo total de una app a medida frente a comprar.
10. **El patrón repetido:** casi todo lo que sirve para vender y entregar tiene respaldo de incidentes y recomendaciones, pero no de tasas de eficacia. La fábrica tiene que medirse a sí misma desde las primeras pruebas propias.

## Qué se puede afirmar a un cliente

- Un agente por tarea, en entorno aislado sin acceso a producción, con credenciales con vencimiento.
- El apply de infraestructura lo aprueba una persona sobre un plan guardado.
- Cada entrega corre un conjunto fijo de controles de seguridad con la evidencia adjunta.
- El mantenimiento se cotiza por alcance y la inferencia se cobra aparte.

## Qué no se puede afirmar

- Que el agente no pueda equivocarse, ni que el código esté libre de vulnerabilidades.
- Un porcentaje de disponibilidad de la capa de IA, un tiempo de corrección o una tasa de defectos propia.
- Que el código de agentes sea más o menos mantenible que el humano.
- Que fijar la versión de un modelo evite la migración.

## Decisiones que se tocaron

Ver [decisiones.md](decisiones.md): contención en capas, pruebas ocultas, especificación estructurada, piezas de GitHub y Foundry (provisional), controles mínimos de seguridad y mantenimiento con migración anual de modelo.

## Qué falta

- El rol de FDE, la liberación y el retiro de apps, y plan, contexto y aislamiento por cliente (ronda 8 en curso).
- Preguntas para GitHub y Microsoft sobre asientos, retención y facturación en pesos.
- Cerrar leyendo fuentes primarias lo tributario, lo legal y lo laboral, y medir el resto en la propia fábrica.
