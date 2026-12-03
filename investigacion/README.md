# Investigación

Base de conocimiento de Forward Factory: informes de agentes con fuentes, registro de hallazgos verificados y cola de lo pendiente. Está pensada para que un agente nuevo entienda el estado del conocimiento sin leer todo.

## Si sos un agente, empezá acá

1. Leé [PROTOCOLO.md](PROTOCOLO.md): clases de hallazgo, estados de verificación, calidad de fuentes y cómo agregar o actualizar.
2. Mirá el tema que te toca en la tabla de abajo. Cada tema tiene un README con lo que sabemos, lo que falta y qué caduca.
3. Antes de buscar un dato, buscalo en [registro/hallazgos.md](registro/hallazgos.md). Si está verificado y vigente, no lo repitas.
4. Antes de citar una cifra a un cliente, mirá la columna "Citable" y [registro/correcciones-de-cifras.md](registro/correcciones-de-cifras.md).
5. Para lanzar una investigación nueva, usá [plantillas/brief-agente.md](plantillas/brief-agente.md) y entregá con [plantillas/informe.md](plantillas/informe.md).

## Temas

| Tema | Qué responde | Informes |
|---|---|---|
| [Auditoría y observabilidad](temas/auditoria-y-observabilidad/README.md) | Qué se registra de cada llamada, cómo se guarda y cómo se consulta: puerta única, registro inmutable, OpenTelemetry, costo por llamada y por app. | 1 |
| [Captación y go-to-market](temas/captacion-y-go-to-market/README.md) | Cómo se consiguen clientes, qué oferta de entrada funciona y cómo usar el canal y los programas de proveedores. | 1 |
| [Competencia y ofertas](temas/competencia-y-ofertas/README.md) | Qué venden otros actores de IA y modernización de procesos, cómo cobran, qué financian los proveedores de nube y dónde hay un hueco. | 3 |
| [Descubrimiento de casos de uso](temas/descubrimiento-de-casos-de-uso/README.md) | Cómo se encuentran, miden y priorizan los casos de uso de IA en una empresa cliente. | 1 |
| [Economía de proyectos de IA](temas/economia-de-proyectos-ia/README.md) | Cuánto cuestan los proyectos de IA, cuándo se recuperan, cuántos fracasan y cómo cotizar sin prometer de más. | 3 |
| [Seguridad de las apps entregadas](temas/seguridad-de-apps-entregadas/README.md) | Vulnerabilidades del código generado, cadena de suministro, funciones con IA y secretos en lo que se entrega al cliente. | 1 |
| [Contención de agentes](temas/contencion-de-agentes/README.md) | Cómo evitar que un agente se desvíe, ejecute comandos destructivos, agregue features no pedidos o pise a otros. | 1 |
| [Agentes de GitHub frente a Foundry](temas/agentes-de-github/README.md) | Qué roles de la fábrica cubrir con agentes de GitHub y cuáles con Foundry o SDK propio. | 1 |
| [Mantenimiento y soporte](temas/mantenimiento-y-soporte/README.md) | Qué pasa después de entregar: mantenibilidad, soporte, SLA, retiro de modelos y costo recurrente de la IA. | 1 |
| [Contexto y aislamiento por cliente](temas/contexto-y-aislamiento-por-cliente/README.md) | Plan, contexto para agentes y separación entre clientes de una fábrica compartida. | 1 |
| [Rol de FDE](temas/rol-de-fde/README.md) | Perfil, costo en Argentina, herramientas y capacidad del FDE. | 1 |
| [Liberación, retroceso y retiro](temas/liberacion-y-retiro/README.md) | Entrega progresiva, retroceso, respaldos, retiro de apps y entrega al cliente. | 1 |
| [Consola de operación](temas/consola-de-operacion/README.md) | Protocolos de interfaz, pantallas de aprobación y analista de auditoría para operadores no desarrolladores. | 1 |
| [IaC y despliegue multinube](temas/iac-y-despliegue-multinube/README.md) | Herramienta de infraestructura como código y modelo de despliegue en AWS, Azure y GCP. | 1 |
| [Adopción y gestión del cambio](temas/adopcion-y-gestion-del-cambio/README.md) | Por qué se adopta o abandona una app interna, qué medir y cuándo retirarla. | 1 |
| [Economía de la firma](temas/economia-de-la-firma/README.md) | Margen, utilización y riesgos económicos de una firma de servicios con agentes en Argentina. | 1 |
| [Integraciones con sistemas argentinos](temas/integraciones-con-sistemas-argentinos/README.md) | ARCA, ERP, bancos, pagos y mensajería: cómo integrarse, a qué costo y con qué riesgos. | 1 |
| [Legal y contractual](temas/legal-y-contractual/README.md) | Propiedad intelectual del código generado por IA, términos de los proveedores de modelos, garantías, datos personales y clientes regulados. No es asesoramiento legal. | 1 |
| [Mercado Argentina](temas/mercado-argentina/README.md) | Contexto de adopción de IA, programas públicos, regulación, impuestos y macroeconomía para vender a medianas empresas argentinas. | 2 |
| [Método de producto](temas/metodo-de-producto/README.md) | Cómo se decide qué construir: MVP, IUP, MMP, MDP, MVLP, MVE, MVB y el cuello de botella de validación. | 1 |
| [Modelos](temas/modelos/README.md) | Qué modelos y familias conviene usar, cuotas, regiones, ciclo de vida de los modelos y cómo probarlos. | 1 |
| [Plataforma Microsoft](temas/plataforma-microsoft/README.md) | Qué ofrece hoy el stack Microsoft (Agent 365, Entra Agent ID, Foundry, APIM, Purview, Work IQ) y cómo se despliega en el tenant del cliente. | 2 |
| [Proceso y arquitectura](temas/proceso-y-arquitectura/README.md) | Cómo se organiza el trabajo de la fábrica: etapas, qué hace una persona y qué un agente, cuántos agentes, quién construye y quién verifica. | 4 |
| [Pruebas y verificación](temas/pruebas-y-verificacion/README.md) | Cómo se prueba el código que escriben los agentes: tests que sirvan, benchmarks creíbles, verificación determinista y jueces. | 3 |

## Registros

- [registro/hallazgos.md](registro/hallazgos.md): una fila por hallazgo, con clase, estado, si se puede citar y cuándo revalidarlo.
- [registro/correcciones-de-cifras.md](registro/correcciones-de-cifras.md): qué cifras de los informes originales estaban mal y cuál es la versión correcta.
- [registro/rondas.md](registro/rondas.md): bitácora de rondas de investigación.
- [registro/cola-de-investigacion.md](registro/cola-de-investigacion.md): lo que queda abierto y cómo se trata: fuente primaria, medición propia o supuesto asumido.

## Estructura

```
investigacion/
  README.md                 este índice
  PROTOCOLO.md              reglas
  plantillas/               informe, tema, brief de agente
  registro/                 hallazgos, correcciones, rondas, cola
  temas/<tema>/README.md    estado del conocimiento del tema
  temas/<tema>/fuentes/     informes crudos, sin editar, con metadatos
```

Los informes crudos se nombran `AAAA-MM-DD_tipo_slug.md` y llevan un encabezado con `id`, `tipo`, `tema`, `temas_secundarios`, `fecha`, `ronda` y `estado`. Un informe pertenece a un solo tema; los demás lo enlazan.
