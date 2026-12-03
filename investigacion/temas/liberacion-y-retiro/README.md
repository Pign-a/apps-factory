# Liberación, retroceso y retiro

Última revisión: 2026-11-27

## Alcance

Entrega progresiva, retroceso de código, infraestructura y datos, respaldos, retiro de una app y entrega al cliente.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- Liberar de a poco y con retroceso es lo que prescriben Microsoft y Google, pero no hay estudio que aísle el efecto sobre la tasa de fallos. Con pocos usuarios un canary por porcentaje no sirve: conviene liberar por anillos de personas (su equipo primero) y con un flag de apagado (LIB-001).
- **Un plan guardado de Terraform falla si el estado cambió**, pero esto está en el código fuente oficial y no en la documentación. Compara el estado de Terraform, no la realidad (LIB-002). Es la pendiente que quedó abierta en la contención de agentes.
- destroy y las protecciones tienen límites: la protección real está en candados de la nube y en permisos (LIB-003, LIB-004).
- Retroceder no siempre es seguro y los datos no vuelven: cambios de esquema aditivos, respaldo antes de migrar y retroceso ensayado (LIB-005, LIB-010).
- Los respaldos sin restauración probada y en el mismo dominio de falla causaron incidentes reales. Respaldo fuera del tenant que despliega, retención declarada y una restauración probada con fecha (LIB-006).
- **Retiro:** la Ley 25.326 (art. 25) obliga a destruir los datos al terminar la prestación, salvo autorización expresa para conservarlos hasta dos años. La conservación contable de diez años puede chocar: se resuelve leyendo el Código Civil y Comercial y la Ley 25.326 (LIB-007). En la nube, NIST dice que el borrado criptográfico puede ser la única forma viable (LIB-008).
- Entrega y rescate: IaC, documentación y cuentas en el tenant del cliente, plan de salida en los primeros tres meses y asistencia de terminación definida por contrato (LIB-009).

## Preguntas abiertas

- Qué promete el mercado al retirar una app y guías argentinas de baja (LIB-011).
- Si Deployment Stacks puede aplicar un what-if guardado.
- Cláusulas de salida para clientes financieros (BCRA).

## Qué caduca y cuándo

P: al decidir.

## Fuentes

- [2026-11-27 · validacion · liberacion-retroceso-y-retiro](fuentes/2026-11-27_validacion_liberacion-retroceso-y-retiro.md) (F35, ronda 8). Temas relacionados: `proceso-y-arquitectura`, `contencion-de-agentes`, `mantenimiento-y-soporte`, `plataforma-microsoft`, `legal-y-contractual`.
