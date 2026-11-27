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
| Matriz de roles y permisos | S | **parcialmente validada**: los seis roles humanos no tienen respaldo ni refutación | [proceso y arquitectura](../investigacion/temas/proceso-y-arquitectura/README.md) (ronda 6) |
| Respaldo de telemetría | P | **recomendación provisional**: Langfuse autoalojado más almacenamiento inmutable | [auditoría y observabilidad](../investigacion/temas/auditoria-y-observabilidad/README.md) (ronda 6) |
| Propiedad intelectual, contratos y datos personales | P | **abierto**: lista de preguntas para un abogado | [legal y contractual](../investigacion/temas/legal-y-contractual/README.md) |
| Modelo de entrega: tenant propio o del cliente | - | **sin decidir** | [pendientes](pendientes.md) |

## Decisiones del equipo (no dependen de evidencia)

- El producto se llama Forward Factory.
- Los FDE son de nuestra empresa.
- El documento tiene dos vistas, de negocio y técnica, con un contexto compartido.
- No se desarrolla nada en esta etapa.
