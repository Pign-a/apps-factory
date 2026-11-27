# Contexto y aislamiento por cliente

Última revisión: 2026-11-27

## Alcance

Plan antes de construir, qué contexto darle a los agentes y cómo aislar a los clientes en una fábrica compartida.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- **Aislamiento por cliente con control fuera del modelo: se confirma.** Hay fugas reales entre clientes en Asana, Dify y Writer en 2025 y 2026, y la capa de observabilidad también es un vector (CTX-005). Hace falta una organización, workspace o clave por cliente, porque la caché de prompts se aísla por organización o workspace (CTX-006), e índices vectoriales separados o filtro por propietario fuera del modelo (CTX-007).
- **Contexto corto: se matiza.** Los archivos de contexto del repositorio no mejoran el éxito en general y suben el costo más de 20 % (CTX-002). El principio de contexto enfocado vale, pero el umbral de degradación no está medido para modelos de 2026 (CTX-003). Lo importante se impone con permisos y hooks, no con instrucciones.
- **Plan antes de construir: se matiza.** Hay un estudio causal con plan externo, pero no hay medición del modo plan ni del largo óptimo de tarea (CTX-001, CTX-004).
- Documentos del cliente como no confiables y sin privilegios; los filtros no alcanzan (CTX-008, SEG-006).

## Preguntas abiertas

- Largo óptimo de tarea para una fábrica de apps.
- Qué se pierde al compactar el contexto y si la memoria entre sesiones ayuda.
- Qué registrar para poder reconstruir el contexto de una decisión (propuesta nuestra: hash y versión de cada pieza de contexto, lista de fuentes por cliente y marca de contenido no confiable; el conteo de fuentes de más de un cliente por llamada debe ser siempre cero).

## Qué caduca y cuándo

E: con cada generación de modelos. P: al decidir.

## Fuentes

- [2026-11-27 · validacion · plan-contexto-y-aislamiento](fuentes/2026-11-27_validacion_plan-contexto-y-aislamiento.md) (F33, ronda 8). Temas relacionados: `proceso-y-arquitectura`, `contencion-de-agentes`, `auditoria-y-observabilidad`, `seguridad-de-apps-entregadas`.

## Ronda 10: memoria de reglas en sesiones largas

- [2026-11-27 · investigacion · memoria-de-reglas-en-sesiones-largas](fuentes/2026-11-27_investigacion_memoria-de-reglas-en-sesiones-largas.md) (F42).
- **Las reglas dichas en la conversación se pierden al compactar** el contexto (CTX-010, CTX-011), y las de proceso se pierden más que las de especificación (CTX-012). Lo que las preserva en las mediciones es sacarlas del texto que se resume y reinyectarlas textual; repetirlas una vez tras compactar ayuda pero no alcanza.
- **La deriva de objetivo** depende del contenido previo del contexto y se hereda de otros agentes (CTX-014). Muchas reglas juntas se cumplen de a pedazos (CTX-013).
- **Las reglas deterministas fuera del modelo** bajan las violaciones más que pedirlas en el prompt, con costo de utilidad y sin medición en agentes de código (CTX-017).
- Hipótesis: cada reanudación o compactación es un punto de riesgo; tareas más cortas con sesión nueva y reglas recargadas de disco superan a una sesión larga con compactaciones. Sin medición de recordatorios periódicos, listas de verificación ni revisores de adherencia (CTX-015).
