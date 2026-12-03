# Plataforma Microsoft

Última revisión: 2026-11-27

## Alcance

Qué ofrece hoy el stack Microsoft (Agent 365, Entra Agent ID, Foundry, APIM, Purview, Work IQ) y cómo se despliega en el tenant del cliente.

## Qué sabemos hoy

Resumen de las conclusiones vigentes. Los hallazgos con cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md) y las correcciones en [../../registro/correcciones-de-cifras.md](../../registro/correcciones-de-cifras.md). Si algo de acá contradice esos registros, valen los registros.

- Ningún servicio de Microsoft modela solicitud, especificación, puerta de calidad ni decisión: el dominio es propio. Clase P.
- La telemetría no hay que construirla desde cero: se integra con opciones abiertas o de Microsoft. Clase P.
- Para entregar al tenant del cliente hay varias formas (Lighthouse, Managed Applications, app multi-tenant con federación de identidad, el cliente ejecuta el pipeline). La capa de identidad y despliegue debe abstraerse por nube. Clase P.
- Lo que está en preview se trata como volátil. Hay que presupuestar licencias.
- El equipo indica incentivos de Microsoft por apps sobre Foundry y despliegues de IA de ~USD 2.000 a 25.000. **Confirmado en parte** (MSF-008 a MSF-011): existe un programa partner-nominado de Azure con montos desde USD 2.000 según un partner; el tope de USD 25.000 no apareció; Microsoft no publica los montos; el fondo depende del consumo incremental del cliente en Azure; para ISV hay montos mayores pero solo para software publicado en Marketplace. Argentina: sin evidencia. Clase P.

## Preguntas abiertas

- Respaldo de telemetría: Foundry o Langfuse.
- Licencias de Agent 365 y Work IQ.
- Disponibilidad en Argentina de los programas de financiamiento: ver `mercado-argentina` y `competencia-y-ofertas`.

## Qué caduca y cuándo

P: al decidir o comprar.

## Fuentes

Del más reciente al más antiguo. Los informes no se editan.

- [2026-11-26 · validacion · despliegue-al-tenant-del-cliente](fuentes/2026-11-26_validacion_despliegue-al-tenant-del-cliente.md) (F08, ronda 2-validacion).
- [2026-11 · validacion · stack-microsoft-y-construir-vs-integrar](fuentes/2026-11_validacion_stack-microsoft-y-construir-vs-integrar.md) (F04, ronda 2-validacion). Temas relacionados: `auditoria-y-observabilidad`.

Informes de otros temas que también tocan este:

- [2026-11-27 · verificacion · financiamiento-y-canal](../competencia-y-ofertas/fuentes/2026-11-27_verificacion_financiamiento-y-canal.md) (tema `competencia-y-ofertas`)

## Ronda 6: incentivos para Foundry y despliegues de IA

- [2026-11-27 · investigacion · incentivos-foundry-y-despliegues-de-ia](fuentes/2026-11-27_investigacion_incentivos-foundry-y-despliegues-de-ia.md) (F26). Incluye la tabla de programas candidatos y seis preguntas abiertas que se resuelven en la documentación oficial.

## Ronda 11: la serie Agent Factory y el repositorio de Mozilla

- [2026-11-27 · validacion · serie-agent-factory-y-mozilla-ai](fuentes/2026-11-27_validacion_serie-agent-factory-y-mozilla-ai.md) (F46).
- Las referencias son de 2025 y tratan de construir agentes, no de una fábrica de apps con gobierno humano, auditoría inmutable y despliegue por IaC. Sus prácticas son prescripciones de vendor sin medición de eficacia (MSF-012).
- Varias cosas cambiaron: Foundry se llama Microsoft Foundry, los agentes classic se retiran el 2027-03-31, y Agent Framework reemplaza a Semantic Kernel y AutoGen (MSF-013).
- **Decisión provisional:** MCP como interfaz de herramientas detrás de la puerta única; A2A no se adopta hoy (nuestros agentes se coordinan por una columna determinista) y se reabre si un cliente lo pide. Evaluar el Toolbox de Foundry para el adaptador (MSF-015).
- El repositorio de Mozilla se descarta como componente (MSF-014).
- Nombre: "Agent Factory" es el nombre de la serie de Microsoft y del repo de Mozilla. No hay conflicto directo con Forward Factory, pero conviene no usar "agent factory" ni "fábrica de agentes" como descriptor: usar "fábrica de apps".

## Ronda 12: programas de proveedores y estado de productos

- [2026-12-03 · verificacion · programas-de-proveedores-y-estado-de-productos](fuentes/2026-12-03_verificacion_programas-de-proveedores-y-estado-de-productos.md) (F51).
- Guía oficial FY26: de USD 2.000 (postventa XXS) a USD 25.000 (preventa grande, Mercado A). Argentina probablemente en Mercado B a 80 % (supuesto). Ruta pyme FY27: hasta USD 12.000 (apps de IA) y USD 21.000 (plataforma agéntica), vía briefing de Crayon (MSF-016).
- Requiere designación o especialización, proyectos nuevos y sin subcontratación; no se combina con ECIF.
- Toolbox GA, Agent Framework Python 1.0, Entra Agent ID GA, Bicep sin plan guardado; membresía gratuita y primer paquete de USD 350 (MSF-017). AWS y Google sin montos (MSF-018).
