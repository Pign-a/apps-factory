# Proceso y arquitectura

Última revisión: 2026-11-27

## Alcance

Cómo se organiza el trabajo de la fábrica: etapas, qué hace una persona y qué un agente, cuántos agentes, quién construye y quién verifica.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- El proceso es un flujo determinista con puertas, y la autonomía del agente vive dentro de cada paso (confirmado con matiz). Clase S.
- Un solo agente escribe por tarea, y quien construye no verifica ni aprueba. Clase S.
- No usar multiagente por defecto. La revalidación 2026 lo mantiene para escritura en paralelo y lo flexibiliza para roles de lectura y revisión. Clase E.
- El cuello de botella pasa de escribir código a validar y revisar. Clase E.
- La revalidación de 2026 no invirtió ninguna de las cinco conclusiones evaluadas: cuatro se matizaron y una cambió de forma (ver el informe).

## Preguntas abiertas

- Roles y matriz de permisos de los agentes: sin ronda de validación con fuentes.

## Qué caduca y cuándo

E: con cada generación de modelos.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-26 · revalidacion · productividad-y-multiagente](fuentes/2026-11-26_revalidacion_productividad-y-multiagente.md) (F10, ronda 3-revalidacion-2026). Temas relacionados: `pruebas-y-verificacion`.
- [2026-11 · investigacion · sdlc-con-ia](fuentes/2026-11_investigacion_sdlc-con-ia.md) (F01, ronda 1-base).
- [2026-11 · validacion · columna-determinista-y-roles](fuentes/2026-11_validacion_columna-determinista-y-roles.md) (F05, ronda 2-validacion). Temas relacionados: `pruebas-y-verificacion`.

## Ronda 6: roles y permisos

- [2026-11-27 · validacion · roles-y-permisos](fuentes/2026-11-27_validacion_roles-y-permisos.md) (F25).
- **Se confirma:** credenciales por tarea y con vencimiento, fuera del modelo; apply de infraestructura fuera del agente con plan guardado; aprobación humana reservada a lo irreversible; aislamiento por cliente.
- **Se matiza:** quien construye, verifica y aprueba son distintos es un principio de control interno; lo que respalda DORA es un revisor distinto del autor con evidencia registrada, y no hay evidencia de que un aprobador externo adicional mejore la calidad. La aprobación humana por acción sola no basta: conviene atarla al efecto exacto (plan guardado con hash) mostrado por el sistema.
- **Sin evidencia:** la lista mínima de roles humanos de una fábrica de agentes (los seis roles no tienen respaldo ni refutación) y la eficacia empírica del mínimo privilegio y de la separación entre constructor y verificador en agentes.

## Ronda 7: especificación y aceptación

- [2026-11-27 · validacion · especificacion-y-aceptacion](fuentes/2026-11-27_validacion_especificacion-y-aceptacion.md) (F28).
- **Se confirma:** los agentes explotan las pruebas visibles (ESP-003), lo que respalda ocultar parte de las pruebas y que el constructor no pueda editarlas.
- **Se matiza:** especificar mejor no tiene medición independiente que respalde menos defectos (ESP-001). Los practicantes reportan agentes más fiables a costa de más planificación y revisión, y las especificaciones se desactualizan.
- **Sin evidencia:** BDD, Gherkin, pruebas de aceptación de usuario o demos incrementales para reducir el rechazo en la entrega; disputas de aceptación con agentes; causas de rechazo de apps a medida en medianas (ESP-004).
- Contención de agentes: ver [contencion-de-agentes](../contencion-de-agentes/README.md).

## Ronda 10: grupos de agentes frente a paralelo

- [2026-11-27 · verificacion · grupos-de-agentes-vs-paralelo](fuentes/2026-11-27_verificacion_grupos-de-agentes-vs-paralelo.md) (F43). Temas relacionados: `economia-de-proyectos-ia`, `contencion-de-agentes`.
- **No hay una comparación directa de agente único, paralelo independiente y grupo en código, con modelos de 2026 y con tasa de resolución, tiempo de reloj y dólares a la vez.** Costo por cambio aceptado por configuración: sin evidencia (PAR-008).
- **Sin tener en cuenta el costo:** un grupo coordinado supera a los agentes independientes sin comunicación en tareas descomponibles, pero pierde en las secuenciales. El paralelo con selector automático satura cerca de 20 agentes. La ganancia de los subagentes en construcción de repositorios es de 1 a 5 puntos y baja con las generaciones nuevas (PAR-001, PAR-002, PAR-005).
- **Teniendo en cuenta el costo:** los grupos cuestan de 1,8 a 5,1 veces lo de un agente único, y a igual costo el único iguala o supera. El costo extra es sobre todo contexto repetido (PAR-002, PAR-003, PAR-004).
- **Regla provisional del informe (hipótesis):** agente único por defecto; paralelo independiente solo con un selector automático confiable, con un tope inicial de 5 a 10 corridas; grupo con orquestador solo si la tarea se descompone con interfaces definidas y se acepta pagar de 2 a 5 veces. Antes de escalar, probar una instrucción más al agente único o más esfuerzo de razonamiento.
