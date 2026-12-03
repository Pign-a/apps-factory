# Legal y contractual

Última revisión: 2026-11-27

**Lectura propia de las fuentes, no asesoramiento legal.** Este tema junta lo que dicen las fuentes; las preguntas abiertas se resuelven leyendo las normas y los términos completos (ronda 12).

## Alcance

Qué hay que resolver antes de vender software escrito principalmente por agentes de IA, con infraestructura repartida entre nuestro tenant y el del cliente: propiedad intelectual, términos de los proveedores de modelos, garantías, datos personales, clientes regulados, acceso delegado a la infraestructura del cliente y regulación internacional.

## Qué sabemos hoy

- La Ley 11.723 protege los programas de computación, pero **no dice nada sobre obras generadas por IA**. No hay fuente oficial sobre cómo se trata el código que genera un agente. Clase P.
- En EE. UU., la Oficina de Derechos de Autor concluye que los prompts solos no bastan para ser autor del resultado. Sí se protege lo que un humano determina o modifica. La Corte Suprema rechazó revisar Thaler v. Perlmutter el 2026-03-02. No vincula a Argentina. Clase P.
- Los contratos con clientes suelen ceder los entregables a medida, retener el código preexistente y licenciarlo, y excluir los componentes de terceros. No hay que prometer exclusividad sobre código puramente generado. Fuente: blogs y plantillas de estudios.
- Los proveedores de modelos (Anthropic, OpenAI, Microsoft, Google) dan titularidad de las salidas al cliente, no entrenan con sus datos sin permiso e indemnizan por infracción de propiedad intelectual, **con exclusiones por modificación y combinación**, que son justo lo que hacen los agentes de código. La indemnidad protege al titular de la cuenta, y no hay evidencia de que pase al cliente final. Clase P.
- El flujo cliente, nuestro tenant y modelo en el exterior puede ser una transferencia internacional de datos con varios eslabones (Ley 25.326). Hay que definir si somos responsables o encargados. Clase P.
- Para entidades financieras, el BCRA exige notificar con 60 días de antelación los servicios críticos tercerizados, y cambiar de subproveedor o de ubicación cuenta como una tercerización nueva. **Cambiar de modelo en un cliente bancario puede disparar una nueva notificación**: es un requisito de diseño. Clase P.
- El patrón de acceso delegado más concreto es GDAP de Microsoft: el cliente otorga acceso de menor privilegio y acotado en el tiempo. No se leyó un equivalente para AWS ni Google.
- El AI Act de la UE puede alcanzar a una app que embeba IA y cuyo resultado se use en la UE. Clase P.

## Preguntas abiertas

La lista de 14 preguntas abiertas está al final del informe y se resuelve leyendo las normas. Las principales: autoría y cesión del código generado, titularidad de la cuenta del modelo, traslado de las indemnidades al cliente, roles frente a la Ley 25.326, transferencia internacional, requisitos de un cliente bancario o de salud, y estructura del acceso delegado y del rescate (step-in).

## Qué caduca y cuándo

P: al decidir. Los términos de los proveedores cambian y las normas argentinas (Ley 25.326, proyecto de IA) pueden cambiar.

## Fuentes

- [2026-11-27 · investigacion · propiedad-intelectual-y-contratos](fuentes/2026-11-27_investigacion_propiedad-intelectual-y-contratos.md) (F24, ronda 6-brechas). Temas relacionados: `mercado-argentina`, `plataforma-microsoft`.

## Ronda 12: lectura de normas y términos

- [2026-12-03 · investigacion · propiedad-intelectual-datos-y-contratos](fuentes/2026-12-03_investigacion_propiedad-intelectual-datos-y-contratos.md) (F53).
- Código generado: sin autor si no hay aporte humano; cesiones escritas e inscribibles; no prometer exclusividad (LEG-006).
- Datos a un modelo en EE. UU. = transferencia internacional; hacen falta cláusulas modelo, consentimiento o región adecuada (LEG-007).
- Términos de modelos, supresión y retiro, clientes regulados, firma digital y BUSL (LEG-008 a LEG-010). Siete supuestos asumidos (LEG-011).
