# Integraciones con sistemas argentinos

Última revisión: 2026-11-27

## Alcance

Cómo se conecta una app a medida con ARCA, ERP, bancos, pagos y mensajería en Argentina, a qué costo y con qué riesgos.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- **Facturación electrónica de ARCA:** viable a bajo costo con los web services directos (certificado gratis, ticket de 12 horas), pero con mantenimiento continuo: seis revisiones del manual en 2026, sin SLA ni canal técnico de aviso. Según prensa, el rechazo de comprobantes sin la condición de IVA del receptor empezaría el 2026-12-01: validar en ARCA (INT-001).
- Los intermediarios ahorran semanas pero custodian credenciales fiscales del cliente; conviene certificado y delegación y no guardar claves fiscales (INT-002).
- **ERP:** nadie publica precio de API. Softland API es un módulo adicional, Tango exige licencias específicas, Bejerman tiene una API adicional sin documentación pública. Business Central y SAP Business One tienen API documentada (INT-003). Base de datos directa y RPA como diseño base son riesgosos.
- **Bancos y pagos:** Open Finance no tiene API utilizable, no hay API pública de extractos para medianas, el cobro con transferencia está regulado y una persona jurídica no puede actuar por cuenta de terceros; Mercado Pago ofrece reportes de conciliación por API (INT-004).
- **WhatsApp Business:** cobro por mensaje; los mensajes de servicio vuelven a cobrarse desde 2026-10-01 con 1.000 gratis por mes (INT-005).
- Viables a bajo costo: ARCA directo, Business Central, SAP Business One si el cliente aloja el servidor, reportes de Mercado Pago, Microsoft Graph. A validar primero: Softland API, Tango (según versión y licencia, y el programa de partners tras la compra), NetSuite y el traspaso de la delegación de ARCA. A evitar o postergar: Bejerman, base directa y RPA como base, DEBIN y cobro recurrente por terceros, Open Banking, y guardar claves fiscales.

## Preguntas abiertas

- Costo y duración de un proyecto de integración, obligaciones de un integrador frente a datos fiscales y vigencia de los certificados de producción de ARCA (INT-006).
- Documentación oficial de la API de Tango Gestión y costo de las APIs de ERP: leer la documentación pública (ronda 12).

## Qué caduca y cuándo

P: al decidir. ARCA cambió su manual seis veces en 2026.

## Fuentes

- [2026-11-27 · investigacion · arca-erp-bancos-y-mensajeria](fuentes/2026-11-27_investigacion_arca-erp-bancos-y-mensajeria.md) (F48, ronda 11). Temas relacionados: `mercado-argentina`, `captacion-y-go-to-market`, `legal-y-contractual`.

## Ronda 12: ARCA y APIs de ERP, leídas

- [2026-12-03 · verificacion · arca-y-apis-de-erp-cierre](fuentes/2026-12-03_verificacion_arca-y-apis-de-erp-cierre.md) (F49).
- Manual WSFEv1 v4.8 del 2026-12-01 (siete revisiones en 2026). CondicionIVAReceptorId es obligatorio por la RG 5616; la fecha de rechazo del 2026-12-01 solo está en prensa (INT-007).
- Tango tiene API REST oficial, ligada a licencia y versión; Bejerman la ofrece como adicional; SAP Service Layer sin tasa publicada y con Indirect Access asumido (INT-008).
- Certificados de producción: el plazo se define al emitirlos; el código debe alertar el vencimiento. Se mide con un certificado emitido (INT-009).
