# Resumen de la ronda 8

Lo importante de la investigación sobre plan, contexto y aislamiento por cliente, el rol de FDE, y liberación, retroceso y retiro (27-nov-2026). Detalle y fuentes en [../investigacion/README.md](../investigacion/README.md) y cifras en [../investigacion/registro/hallazgos.md](../investigacion/registro/hallazgos.md).

## En diez puntos

1. **Aislamiento por cliente: se confirma.** Hubo fugas reales entre clientes en plataformas de agentes (Asana, Dify y Writer, 2025 y 2026), y la capa de observabilidad también fue un vector. Hace falta una organización, workspace o clave por cliente, índices vectoriales separados o un filtro por propietario fuera del modelo.
2. **La caché de prompts** se aísla por organización o workspace según Anthropic, OpenAI y Azure. Una sola credencial para todos los clientes los mete en la misma organización.
3. **Contexto corto: se matiza.** Los archivos de contexto del repositorio no mejoran el éxito en general y suben el costo más de 20 %. Lo importante se impone con permisos y hooks, no con instrucciones.
4. **Plan antes de construir:** hay un estudio con plan externo que mejora la resolución, pero no hay medición del modo plan ni del largo óptimo de tarea. Es una práctica razonable, no probada para esta fábrica.
5. **El FDE es un rol técnico con mucho tiempo en el cliente** (25 % a 50 % en sitio según la firma), con paga cercana a la de un ingeniero senior y escasez global. Tiene que poder programar y escopear.
6. **Costo en Argentina:** la mediana bruta de un programador senior era ARS 3.500.000 por mes en enero de 2026 (Sysarmy, autoseleccionada). Un FDE cuesta más: es un piso. El costo empleador va de ×1,26 a ×1,55 el bruto. Un FDE exclusivo como monotributista se parece a una relación de dependencia: se resuelve leyendo la Ley de Contrato de Trabajo y las normas vigentes (ronda 12).
7. **Capacidad por FDE: nadie publica una relación.** Las opiniones van de 3 a 5 cuentas enterprise a 5 a 10 para un operador de plataforma. Para medianas probablemente sea de 1 a 5: hipótesis. Hay que tratarlo como persona clave y definir qué activo reutilizable vuelve de cada cliente, para no caer en la crítica del "FDE-washing".
8. **Liberación:** no hay estudio que aísle el efecto de canary o flags. Con pocos usuarios un canary por porcentaje no sirve: conviene liberar por anillos de personas, con un flag de apagado y vuelta a la versión anterior.
9. **Retroceso:** **un plan guardado de Terraform sí falla si el estado cambió** (según el código fuente oficial, no la documentación), pero compara el estado de Terraform y no la realidad. Retroceder no siempre es seguro y los datos no vuelven: esquema aditivo, respaldo antes de migrar y retroceso ensayado.
10. **Respaldo y retiro:** los respaldos sin restauración probada y en el mismo dominio de falla causaron incidentes reales. La Ley 25.326 (art. 25) obliga a destruir los datos al terminar la prestación, salvo autorización expresa para conservarlos hasta dos años. La conservación contable de diez años puede chocar: se resuelve leyendo el Código Civil y Comercial y la Ley 25.326 (ronda 12).

## Qué se puede afirmar a un cliente

- Cada cliente está aislado: credenciales, índices, registros y caché separados.
- Se libera por anillos, con apagado y vuelta atrás ensayada. No se promete revertir datos ni efectos externos.
- Hay un respaldo fuera del tenant que despliega, con una restauración probada con fecha.
- Al retirar la app se exportan los datos y se destruyen con certificado dentro del plazo pactado.
- Se entrega la infraestructura como código, la documentación y las cuentas en el tenant del cliente, con un plan de salida.

## Qué no se puede afirmar

- Una reducción de fallos con cifra por liberar de forma progresiva.
- Un costo de FDE ni una capacidad de clientes por FDE.
- Que el modo plan o los archivos de contexto mejoren el resultado con una cifra.
- Lo que promete el mercado al retirar una app: no hay evidencia.

## Qué falta

- Banda salarial en los informes originales de salarios; modalidad de contratación leyendo las normas (ronda 12).
- Conservación contable frente a destrucción de datos, leyendo las normas (ronda 12).
- Si Azure tiene un equivalente al plan guardado con control de obsolescencia.
- Todo lo de [../investigacion/registro/cola-de-investigacion.md](../investigacion/registro/cola-de-investigacion.md).
