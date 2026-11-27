# Proceso y roles

## Las diez etapas

Cada etapa tiene una puerta de salida. Los pasos son de tres tipos: **persona**, **agente** o **puerta** (punto de decisión con evidencia).

1. **Discovery.** El FDE trabaja con los referentes del cliente. Ver el método propuesto en [oferta-y-mercado.md](oferta-y-mercado.md).
2. **Especificación.**
3. **Pruebas.** Las escribe un agente independiente del que implementa.
4. **Plan y contexto.**
5. **Construcción.** Un solo agente escribe, aislado.
6. **Verificación.** Primero verificación determinista, con pruebas de mutación sobre el cambio. Un juez de otra familia de modelos va como complemento.
7. **Aceptación.** La da el referente del cliente.
8. **Liberación.** El plan se guarda y una persona aprueba antes de aplicarlo. El despliegue es gradual y con retroceso.
9. **Operación y medición.** Cinco métricas DORA y adopción a 30, 60 y 90 días.
10. **Promoción o retiro.**

## Personas

| Rol | De quién es | Qué hace |
|---|---|---|
| FDE | Nuestro equipo | Entiende el negocio del cliente y define qué construir. |
| Referente del cliente | Cliente (externo) | Participa del discovery y acepta la entrega. |
| Operador de infraestructura | Nuestro equipo | Opera la infraestructura de la fábrica y de los clientes. |
| Operador de IA | Nuestro equipo | Opera modelos, prompts y evaluaciones. |
| Administrador o auditor | Nuestro equipo | Revisa la trazabilidad. |
| Dueño de la app | Nuestro equipo | Responde por la app en producción. |

Cinco roles son de nuestro equipo y uno es del cliente.

## Agentes

Orquestador, especificación, pruebas, implementador, infraestructura como código, verificador, liberación, operación y analista de auditoría (solo lectura). Cada uno tiene límites duros.

La matriz de permisos por rol y por agente existe en el documento interactivo. La ronda 6 la validó parcialmente: los controles de credenciales y de apply se confirman, y los seis roles humanos no tienen respaldo ni refutación. Ver [decisiones.md](decisiones.md).

## Controles estructurales

- Un solo escritor por tarea.
- Quien construye, quien verifica y quien aprueba son distintos.
- Pruebas protegidas u ocultas para el implementador.
- El apply de infraestructura ocurre fuera del agente, con un plan guardado y aprobado por una persona.
- Credenciales por tarea y con vencimiento, atadas al cliente fuera del modelo.
- Aislamiento por cliente.
- Topes duros de costo, de rondas y de tiempo.
- Puerta única para modelos y herramientas, con salida a internet denegada.
- Registro inmutable de todo.
- OpenTelemetry GenAI detrás de una capa propia de atributos, porque todavía está en desarrollo.

Dónde se investigó cada uno: [decisiones.md](decisiones.md).
