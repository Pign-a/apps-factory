# Registro de decisiones

Cada decisión de diseño con su clase de evidencia (S estructural, E empírica sobre modelos, P de producto) y dónde se investigó. El veredicto es el del informe indicado: **confirma**, **matiza** (la dirección sigue, cambia algo) o **refuta**.

Si una decisión depende de evidencia E o P, caduca. Ver [../investigacion/PROTOCOLO.md](../investigacion/PROTOCOLO.md).

| Decisión | Clase | Veredicto | Dónde se investigó |
|---|---|---|---|
| Columna vertebral determinista con autonomía dentro de cada paso | S | confirma, con matiz | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) |
| Quien construye no verifica ni aprueba | S | confirma, con matiz | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) |
| Un solo escritor por tarea; no usar multiagente por defecto | E | matiza en la revalidación 2026 (cambia para roles de lectura y revisión) | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) |
| Verificación determinista primero; jueces de otra familia como complemento | E | matiza | [pruebas y verificación](../investigacion/temas/pruebas-y-verificacion/README.md) |
| El razonamiento del modelo no es la fuente de auditoría; lo es el registro de acciones | E | confirma la premisa, matiza la solución | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) |
| Puerta única para modelos y herramientas | S | matiza | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) |
| Registro append-only | S | matiza | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) |
| OpenTelemetry GenAI detrás de una capa propia | P | matiza: no es estable | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) |
| Costo por llamada, por corrida y por app, con topes | S | confirma, con evidencia débil en casos | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) |
| Construir el dominio propio e integrar la telemetría | P | matiza | [plataforma Microsoft](../investigacion/temas/plataforma-microsoft/README.md) |
| Despliegue al tenant del cliente por infraestructura como código | P | matiza: la identidad y el despliegue se abstraen por nube | [plataforma Microsoft](../investigacion/temas/plataforma-microsoft/README.md) |
| Multimodelo, sin depender de una familia | E y P | investigado | [modelos](../investigacion/temas/modelos/README.md) |
| El cuello de botella pasa a validar | S y E | confirma, con evidencia indirecta | [método de producto](../investigacion/temas/metodo-de-producto/README.md) |
| Credenciales por tarea y con vencimiento, apply fuera del agente con plan guardado, aislamiento por cliente | S y P | confirma | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 6) |
| Constructor, verificador y aprobador distintos | S | matiza: lo respaldado es revisor distinto del autor con evidencia registrada; no sumar un aprobador externo por defecto | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 6) |
| Contención de agentes: defensa en capas (aislamiento externo que falla cerrado, credenciales con vencimiento, apply por una persona sobre un plan guardado, alcance declarado) | S y E | matiza: casi todo es recomendación de vendors y lo medido es poco; sin evidencia de eficacia para features no pedidos ni colisiones | [contención de agentes](../investigacion/temas/contencion-de-agentes/README.md) (ronda 7) |
| Pruebas ocultas o protegidas para el implementador | E | confirma: los agentes explotan las pruebas visibles; ocultarlas casi anula la trampa en un estudio | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 7) |
| Especificación estructurada antes de construir | S | **sin medición independiente** de que reduzca defectos; se mantiene como práctica de claridad | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 7) |
| Piezas de la fábrica: agentes de GitHub y de Foundry | P | **recomendación provisional**: implementador con GitHub; verificador distinto en Foundry o SDK propio; orquestador propio con un adaptador por motor | [agentes de GitHub](../investigacion/temas/agentes-de-github/README.md) (ronda 7) |
| Controles mínimos de seguridad en cada entrega (lockfile con hash, período de espera, escaneo de secretos, análisis estático más revisión humana) | P y S | respaldo de incidentes y recomendaciones, sin tasas de eficacia | [seguridad de las apps entregadas](../investigacion/temas/seguridad-de-apps-entregadas/README.md) (ronda 7) |
| Mantenimiento recurrente con migración anual de modelo y la inferencia como línea aparte | P | **hipótesis** con respaldo en las fechas de retiro de modelos | [mantenimiento y soporte](../investigacion/temas/mantenimiento-y-soporte/README.md) (ronda 7) |
| Aislamiento por cliente: una organización, workspace o clave por cliente; índices separados; filtro fuera del modelo | S y P | confirma: hay fugas reales entre clientes en plataformas de agentes en 2025 y 2026 | [contexto y aislamiento por cliente](../investigacion/temas/contexto-y-aislamiento-por-cliente/README.md) (ronda 8) |
| Plan antes de construir y contexto mínimo para los agentes | E | matiza: sin medición del modo plan; los archivos de contexto no mejoran el éxito en general y suben el costo | [contexto y aislamiento por cliente](../investigacion/temas/contexto-y-aislamiento-por-cliente/README.md) (ronda 8) |
| Liberación por anillos, retroceso ensayado, respaldo fuera del tenant y retiro con destrucción documentada | S y P | confirma como práctica; sin estudio del efecto de la entrega progresiva | [liberación y retiro](../investigacion/temas/liberacion-y-retiro/README.md) (ronda 8) |
| Plan guardado de infraestructura aprobado por una persona | P | confirma: un plan de Terraform guardado falla si el estado cambió (según el código fuente). Falta confirmar el equivalente en Azure | [liberación y retiro](../investigacion/temas/liberacion-y-retiro/README.md) (ronda 8) |
| FDE de nuestro equipo con perfil técnico y de negocio | S | **hipótesis**: sin cifra de costo en Argentina ni de capacidad por FDE; tratarlo como persona clave | [rol de FDE](../investigacion/temas/rol-de-fde/README.md) (ronda 8) |
| Reglas críticas fuera del texto que se resume: registro de reglas fijado, releído de disco tras cada compactación o reanudación | E | **hipótesis con respaldo de preprints**: las reglas dichas en la conversación se pierden al compactar | [contexto y aislamiento por cliente](../investigacion/temas/contexto-y-aislamiento-por-cliente/README.md) (ronda 10) |
| Reglas y seguridad con agentes en paralelo: diseño por capas (especificación por tarea, configuración gestionada, puerta única con reglas deterministas, integración obligatoria, auditor independiente) | S y E | **diseño provisional**: mejor respaldo en las capas de configuración gestionada y de reglas deterministas para seguridad; sin medición de eficacia para sostener objetivos | [contención de agentes](../investigacion/temas/contencion-de-agentes/README.md) (ronda 10) |
| Agente único por defecto; paralelo independiente solo con selector automático; grupo con orquestador solo para tareas descomponibles | E | **regla provisional**: sin comparación directa con costo por cambio aceptado; los grupos cuestan de 1,8 a 5,1 veces y a igual costo el agente único iguala o supera | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 10) |
| MCP como interfaz de herramientas detrás de la puerta única; A2A no por ahora | P | **decisión provisional**: A2A en v1.0 pero Foundry lo soporta solo con texto y sin streaming, y nuestros agentes se coordinan por una columna determinista | [plataforma Microsoft](../investigacion/temas/plataforma-microsoft/README.md) (ronda 11) |
| Matriz de roles y permisos | S | **parcialmente validada**: los seis roles humanos no tienen respaldo ni refutación | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 6) |
| Respaldo de telemetría | P | **recomendación provisional**: Langfuse autoalojado, con Opik como reemplazo si cambia la licencia | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) (rondas 6 y 9) |
| Registro de auditoría inmutable | P y S | **recomendación provisional**: cuenta separada, retención bloqueada, digest firmado por hora y sello de tiempo, con copia a un tercero; supresión con clave por titular sin validar en Argentina | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) (ronda 9) |
| Herramienta de infraestructura como código | P | **recomendación provisional**: OpenTofu por defecto, con plan guardado, escaneo sin credenciales y apply por una persona | [IaC y despliegue multinube](../investigacion/temas/iac-y-despliegue-multinube/README.md) (ronda 9) |
| Consola de operación: pantalla de aprobación propia renderizada desde el plan guardado | S y P | **recomendación provisional**: construirla; sin evidencia de qué diseño funciona | [consola de operación](../investigacion/temas/consola-de-operacion/README.md) (ronda 9) |
| Conjunto propio de evaluación y rotación de modelos | S y E | **diseño mínimo provisional**: 20 a 50 tareas reales, varias corridas por tarea y jueces solo para lo blando | [modelos](../investigacion/temas/modelos/README.md) (ronda 9) |
| Costo por entrega | E | **sin evidencia** de un rango del costo total; solo costo de generación | [economía de proyectos de IA](../investigacion/temas/economia-de-proyectos-ia/README.md) (ronda 9) |
| Propiedad intelectual, contratos y datos personales | P | **abierto**: lista de preguntas para un abogado | [legal y contractual](../investigacion/temas/legal-y-contractual/README.md) |
| Modelo de entrega: tenant propio o del cliente | - | **sin decidir** | [pendientes](pendientes.md) |

## Decisiones del equipo (no dependen de evidencia)

- El producto se llama Forward Factory.
- Los FDE son de nuestra empresa.
- El documento tiene dos vistas, de negocio y técnica, con un contexto compartido.
- No se desarrolla nada en esta etapa.
