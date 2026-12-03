# Resumen de la ronda 11

Lo importante de la última ronda: adopción y gestión del cambio, economía de la firma, la serie "Agent Factory" de Microsoft y el repositorio de Mozilla, español rioplatense con regiones, e integraciones con sistemas argentinos (27-nov-2026). Detalle y fuentes en [../investigacion/README.md](../investigacion/README.md).

## En diez puntos

1. **Integraciones:** la facturación electrónica de ARCA es viable a bajo costo con los web services directos (certificado gratis), pero con mantenimiento continuo: seis revisiones del manual en 2026 y sin canal técnico de aviso. Según prensa, ARCA rechazaría desde el 2026-12-01 los comprobantes sin la condición de IVA del receptor: validarlo ya.
2. **ERP:** nadie publica un precio de API. Softland es un módulo adicional, Tango exige licencias específicas y Bejerman no tiene documentación pública. Business Central y SAP Business One tienen API documentada. Base directa y RPA son riesgosos.
3. **Bancos y pagos:** Open Finance no tiene API utilizable, no hay API pública de extractos para medianas, y una persona jurídica no puede cobrar recurrentemente por cuenta de terceros. Mercado Pago ofrece reportes de conciliación por API.
4. **Regiones:** **Claude no corre en Brasil ni en Sudamérica,** y ningún proveedor frontier ofrece residencia de datos en Latinoamérica. En Azure solo corre en Estados Unidos y Suecia. Un cliente que exija datos en Argentina no se puede cumplir con modelos frontier: la alternativa es un modelo abierto en Bedrock sa-east-1.
5. **Español:** la brecha inglés-español en un benchmark traducido es de 0 a 2 puntos, pero lo local pesa más que el idioma. En español argentino no hay medición con modelos de 2026. En Colombia la mitad de las normas citadas por los modelos es incorrecta o inexistente: medirlo en Argentina antes de confiar.
6. **Cuota:** una suscripción de pago por uso de Claude en Foundry tiene 40 solicitudes por minuto. Hay que pedir aumento desde el principio o usar un acuerdo Enterprise.
7. **Adopción:** la causa más repetida de no usar IA es no ver para qué sirve, no la falta de habilidad. Lo que más se asocia con la adopción es el encaje en el flujo real. Sin evidencia de umbrales a 30, 60 y 90 días ni de qué palancas de cambio funcionan en medianas.
8. **Economía de la firma:** las cotizadas sostienen 14 % a 17 % de margen operativo y las expuestas a tiempo y materiales se desploman. Con IA el cliente se queda con parte de la productividad. En 12 meses una nómina en pesos costó cerca de 21 % más en dólares y un honorario en pesos sin ajuste perdió cerca de 25 % de poder de compra.
9. **Referencias de Agent Factory:** son de 2025, tratan de construir agentes y sus prácticas no tienen medición de eficacia. Decisión provisional: MCP detrás de la puerta única, A2A no por ahora, y descartar el repositorio de Mozilla. Evitar "agent factory" como descriptor del producto.
10. **Lo que no se resuelve con fuentes:** el costo y la duración de una integración y los umbrales de adopción se miden en la propia fábrica, y las obligaciones del integrador frente a datos fiscales se resuelven leyendo la norma (ronda 12).

## Qué se puede afirmar a un cliente

- La facturación electrónica se integra con ARCA con certificado y delegación, sin guardar claves fiscales.
- La integración con el ERP depende de la versión y de la licencia de API del cliente, y se confirma en el diagnóstico.
- La adopción se mide con línea base y tareas completadas, no con inicios de sesión.

## Qué no se puede afirmar

- Que los datos queden en Argentina o Latinoamérica con modelos frontier.
- Que los modelos manejen bien normas, impuestos y comprobantes argentinos: no está medido.
- Un costo o una duración de integración, ni un umbral de adopción.

## Qué falta

[../investigacion/registro/cola-de-investigacion.md](../investigacion/registro/cola-de-investigacion.md).
