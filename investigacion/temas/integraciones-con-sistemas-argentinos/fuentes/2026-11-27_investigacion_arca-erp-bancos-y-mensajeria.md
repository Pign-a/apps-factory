---
id: F48
tipo: investigacion
tema: integraciones-con-sistemas-argentinos
temas_secundarios: [mercado-argentina, captacion-y-go-to-market, legal-y-contractual]
fecha: 2026-11-27
ronda: 11-cierre
estado: sin-editar
---

# Cómo se integra una app a medida con ARCA, ERP, bancos y mensajería en Argentina

> **Nota de método.** No escribí archivos en el repo; el registro y el README del tema los actualiza quien reciba esto. Leí completos, descargando el PDF y pasándolo a texto: manual WSFEv1 v4.7 (revisión 2026-09-01), especificación WSAA 1.2.2, manual WSFEX v3.1.1, Com. "A" 8406 del BCRA, ficha Softland API y folleto de planes de Bejerman. Leí también páginas de ARCA, argentina.gob.ar, BCRA, Meta, Microsoft Learn, Oracle, Mercado Pago, GitHub de Axoft y Afip SDK. Las páginas pasaron por un modelo auxiliar: las cifras de la tabla de precios de Afip SDK y de YoFacturo hay que cotejarlas antes de citarlas. **Fallaron:** ayudas.axoft.com (525, dos intentos), vatupdate.com (403), un PDF de ARCA que no pude pasar a texto. **Solo resumen de buscador, no leído:** documentación de Tango Delta ("token de desarrollador", API por proceso), SAP (licencias, tiempo de sesión de terceros), firma digital, y las tarifas de WhatsApp de terceros. Registrado en ARG-001 a ARG-013, GTM-001 y GTM-002: Tango, Softland y Seidor como canal. Esto no lo repito.

## Pregunta
Qué APIs y mecanismos existen para conectar apps a medida con ARCA, ERP, bancos, pagos y mensajería, a qué costo, y qué riesgos asume quien construye la integración.

## Hallazgos

### 1. ARCA: facturación y padrones (clase P, calidad RS, fuente primaria)

- **Servicios.** wsfev1 (RG 4291): tipos A, B, C y M, CAE y CAEA, manual v4.7. wsmtxca (con ítems) v0.25.8. wsfexv1 (exportación, tipo E) v3.1.1. wsbfev1 (bienes de capital) v3.0. wsct (turismo) v1.6.4. Fuente: arca.gob.ar/ws/documentacion/ws-factura-electronica.asp. **confirmado-primaria**.
- **Protocolo.** SOAP sobre HTTPS, sin VPN. WSAA entrega un Ticket de Acceso por servicio, válido 12 horas, con certificado X.509 que ARCA emite sin costo. Fuente: arquitectura-general.asp. Si ya hay un TA válido, WSAA rechaza uno nuevo (`coe.alreadyAuthenticated`, especificación 1.2.2): el TA hay que cachearlo. La página no publica límites de requests. **confirmado-primaria**.
- **Homologación.** Se saca el certificado en WSASS y la producción se arma con el Administrador de Certificados Digitales, más asociar el certificado al servicio y delegar el WSN, todo con clave fiscal. URL de wsfev1: `wswhomo.afip.gov.ar` contra `servicios1.afip.gov.ar`. **Vigencia del certificado de producción: sin-evidencia** en ARCA.
- **Cambios.** El manual v4.0 es de 2025-03-17; después vienen 4.1 (2025-12-01), 4.2 (2026-02-01), 4.3 (2026-06-01), 4.4 (2026-07-01), 4.5 (2026-07-02), 4.6 (2026-08-01) y 4.7 (2026-09-01). Son seis revisiones en 2026 hasta septiembre. Entre ellas: RG 5866 (entidades financieras y seguros), RG 5782 (CAEA pasa a contingencia y exige `CbteFchHsGen`) y códigos de validación nuevos. Un medio habla de una v4.8 que no figura en ARCA. **El Boletín y ARCA no avisan por canal técnico que yo haya visto**: hay que vigilar el manual.
- **Condición de IVA del receptor.** El manual dice que `CondicionIVAReceptorId` es opcional "hasta tanto entre en vigencia su obligatoriedad" y que después rechazará. iProfesional (2026-09-09) fija el rechazo automático el **2026-12-01**; no encontré comunicación de ARCA con esa fecha. **confirmado-secundaria**, validar en ARCA esta semana si alguna app emite facturas.
- **Factura de Crédito Electrónica MiPyME.** Obligatoria desde $5.549.862 (desde 2026-04-14, argentina.gob.ar), con CBU registrado. En wsfev1 son los tipos 201 a 203 (A), 206 a 208 (B) y 211 a 213 (C), con un comprobante por request y opcionales para CBU y ADC o SCA.
- **Padrón.** `ws_sr_constancia_inscripcion` reemplaza al Alcance 5 (deprecado); el A4 y el A10 siguen. El catálogo también lista Constatación de Comprobantes (WSCDCV1), Carta de Porte y servicios de aduana, la mayoría solo para agentes específicos (depositarios, operadores) y algunos "requieren acuerdos especiales". **Clase P.**
- **Intermediarios.**

| Opción | Qué ofrece | Costo | Riesgo |
|---|---|---|---|
| Directo (WSAA + wsfev1) | Control total | Gratis; costo es ingeniería y mantenimiento | Seis revisiones del manual en 2026; TA, certificados y homologación a cargo de la firma |
| Afip SDK (afipsdk.com/pricing) | WS, automatizaciones, Factura SDK | Gratis (1 CUIT, 10 comprobantes); Pro USD 25/mes; Growth USD 80/mes; Startup USD 250/mes | T&C: custodia certificados, claves privadas y **claves fiscales cifradas que el servicio puede descifrar**; sin SLA ni responsabilidad por cambios de ARCA |
| YoFacturo (vendor) | API REST A, B, C, E | ARS 20.000 a 150.000/mes; sandbox y webhooks figuran como "roadmap" | Cómo trata certificados: no publicado |
| Invopop | A, B, C, E | No publicado | Cómo trata certificados: no publicado |

**Implicancia.** Para una firma que construye a medida, ARCA directo es viable y barato, pero cada cliente es una CUIT con su certificado y delegación, y el mantenimiento es continuo. Un SDK de terceros ahorra semanas, pero traslada custodia de credenciales fiscales del cliente. Evitar guardar claves fiscales; usar certificado y delegación. Hipótesis a probar con contador: si la delegación del WSN alcanza para facturar en nombre de un cliente sin su clave.

### 2. ERP y software de gestión (clase P)

| Sistema | Qué ofrece | Cómo se integra | Costo | Riesgo / calidad |
|---|---|---|---|---|
| **Tango** (Axoft) | Tango Tiendas y eCommerce: REST para pedidos y consulta de maestros, webhooks. Clientes: JSON de comprobantes | Token generado en Tango; Tiendas: `tiendas.axoft.com/api/Aperture`, lotes de 25 pedidos, páginas hasta 5.000, solo ARS, TLS 1.2. eCommerce: Delta 6 o posterior, cuenta de integración y Tango Connect | Exige licencia "Tango Tiendas Full" y Tesorería; **costo no publicado** | Repos de GitHub de Axoft, ficha fechada 2026 sin versión, sin licencia ni límites de tasa declarados. API genérica de Tango Gestión: **solo resumen de buscador, no leída**; validar con Axoft o partner. Tras la compra por Vela LatAm, reglas de canal sin confirmar |
| **Softland** | Módulo "Softland API" | API Key por usuario exclusivo, permisos por objeto, alta de maestros y registraciones por el objeto de registro (sin insertar en la base), consultas por procedimientos almacenados | **No publicado**; hay formulario de contacto | Ficha de 2026-10 sin límites, versión mínima ni Swagger. Es módulo aparte. Primaria, RS |
| **Bejerman** (Thomson Reuters) | Folleto de planes: "APIs para Desarrolladores" **Adicional** en los tres planes | Sin documentación pública hallada | Cuota no publicada | Fuente secundaria (blog de un consultor) habla de acceso de solo lectura a la base on-premise. Evidencia pobre |
| **SAP Business One** | Service Layer REST | `POST /b1s/v1/Login`, cookie `B1SESSION`; `/b1s/v1` es OData v3 y `/b1s/v2` v4; sesión de 30 min en el ejemplo del manual; batch; sin transacciones entre requests ni RecordSet directo | Licencias: **sin-evidencia** | Manual oficial 10.0 leído. Se aloja con el cliente |
| **Dynamics 365 Business Central** | API REST v2.0, OData, SOAP (descontinuándose) | OAuth 2.0 con Entra; Basic Auth no soportada online desde 2022-10; el servicio a servicio no requiere licencia | Sin costo adicional de API publicado | Límites por usuario: 6.000 requests en 5 minutos, 5 concurrentes, 429 y 503 (Learn). Consulta: Learn, RS |
| **NetSuite** | SuiteTalk REST y SOAP | Token o OAuth 2.0; el límite de concurrencia es de la cuenta | Base 5 (Standard) a 20 (Enterprise), +10 por licencia SuiteCloud Plus; en cuentas de desarrollo el tope es 5 | Oracle, página leída. Precio de la licencia: no publicado |

**Hallazgo.** Nadie publica un precio de API. Para Bejerman y Softland es un módulo adicional; Tango exige licencias de producto específicas. En la práctica, medianas con Tango y Bejerman on-premise terminan con vistas de solo lectura sobre la base o exportaciones. Riesgo de base directa: depende del esquema interno, puede violar condiciones de licencia y no ejecuta las reglas de negocio del ERP (**el modo de Softland está diseñado justo para evitarlo**). RPA es último recurso y frágil (Duotach, consultora que vende integración, fuente RD).

### 3. Bancos y pagos (clase P)

- **Transferencias 3.0 / QR.** Push, pull, pagos con QR; banco o billetera, CBU y CVU. El comercio paga unos 6 a 8 por mil más IVA. La página del BCRA **no menciona APIs para empresas**. Acceder a pull exige ser participante o aceptador. Fuente: bcra.gob.ar/transferencias-3-0 (página con copyright 2025).
- **DEBIN y cobros recurrentes.** La Com. A 8406 (2026-03-02) aprueba el **cobro con transferencia** como única modalidad inmediata para cobros recurrentes, obligatorio desde **2026-08-31 solo para conceptos de préstamos**; otros cobros recurrentes, con fecha por comunicar. El cliente ordenante es una persona jurídica **que no puede actuar por cuenta de terceros**. **confirmado-primaria.** Implicancia: una app no puede cobrar recurrentemente en nombre de un cliente como intermediario; requiere entidad o aceptador.
- **Open Finance.** El Decreto 353/2025 (2025-05-23) crea el sistema; el BCRA dice que en 2026 formará grupos técnicos. Fiskil (vendor) dice que no hay estándares ni cronograma; CiberLATAM (2026-10-10, resumen periodístico) habla de pruebas con ARCA y escala posible en 2027. **No hay API de Open Banking utilizable a nov-2026.** confirmado-secundaria.
- **Mercado Pago.** Reportes de conciliación por API: `POST /v1/account/settlement_report`, configuración y programación diaria, semanal o mensual, entrega por SFTP, token Bearer; asíncrono, sin límites publicados. Sirve para conciliar cobros de MP, no cuentas bancarias.
- **Conciliación bancaria.** Sin API pública de extractos para empresas medianas hallada: **sin-evidencia**. Hoy se hace con archivos del banco.

### 4. Otros puntos de integración

- **WhatsApp Business (Meta).** Cobro por mensaje desde 2025-07-01. Categorías: marketing, utilidad, autenticación y servicio. Desde **2026-10-01** vuelven a cobrarse los mensajes de servicio, con 1.000 gratis por mes por número; la moneda ARS está disponible. Argentina tiene tarifa propia. Las tarifas en dólares: la página no las lista y los terceros divergen (marketing de 0,0618 a 0,0711 USD): **no-verificable**. Fuente: developers.facebook.com/docs/whatsapp/pricing. Clase P, RS.
- **Microsoft 365.** Microsoft Graph limita con HTTP 429 y `Retry-After`; recomienda notificaciones en vez de sondeo. Excel y Google Workspace: no investigados a fondo.
- **Firma digital.** La Ley 25.506 distingue firma electrónica (quien la invoca prueba su validez) de firma digital con certificador licenciado (quien la niega prueba la falsedad). Fuente: argentina.gob.ar, resumen de buscador, no leído el texto de la ley.
- **Aduana y Mi Argentina.** Hay servicios en el catálogo de ARCA, pero casi todos para agentes específicos: sin documentación suficiente para una oferta general.

### 5. Riesgos y obligaciones de quien integra

- **Cambios sin aviso.** Seis revisiones del manual de wsfev1 en 2026; ARCA rechaza lo que no cumple. No hay SLA en ninguna fuente de ARCA ni canal de aviso hallado. Afip SDK declara en sus términos que no garantiza disponibilidad y no asigna a nadie la responsabilidad por cambios de interfaz.
- **Certificados.** Un TA dura 12 horas; el certificado de producción se vence y no pude confirmar cuándo. Alertas de vencimiento por contrato, no por suerte.
- **Datos fiscales.** Afip SDK dice que enviar un comprobante "autoriza su presentación ante ARCA, pero no acredita su aprobación" y niega responsabilidad contable, impositiva o legal. **Sin evidencia de una norma que fije obligaciones específicas a un integrador.** Rige la Ley 25.326 (AUD-007). Obligaciones y responsabilidad: validar con abogado y contador.
- **Clave fiscal.** "Uso, resguardo y protección" es responsabilidad del usuario (RG 2239, antigua, resumen de buscador). No pedirla ni guardarla.

## Cierre

**Viables a bajo costo (documentación pública y sin pago por API):** ARCA wsfev1, WSAA y padrón directos o con SDK en fase piloto; Business Central; SAP B1 Service Layer si el cliente aloja el servidor; reportes de Mercado Pago; Microsoft Graph; WhatsApp con tarifa por mensaje, sin cotizar aún.

**Validar primero:** Softland API (costo y versión); Tango (qué API aplica según versión y licencia, y el programa de partners tras la compra); NetSuite (licencias); el traspaso de la delegación de ARCA al integrador; el 2026-12-01 de `CondicionIVAReceptorId`.

**Evitar o postergar:** Bejerman (API adicional sin documentación pública), base de datos directa y RPA como diseño base, DEBIN y cobro con transferencia (regulado, sin intermediario), Open Banking (no existe), guardar claves fiscales de clientes.

## Lo que no se pudo verificar
Documentación oficial de la API de Tango Gestión; costo de cualquier API de ERP argentino; licencias de SAP B1 para Service Layer; vigencia de certificados de producción de ARCA; fecha oficial de ARCA para `CondicionIVAReceptorId`; tarifas de WhatsApp para Argentina; límites de Google Workspace; costo y duración de un proyecto de integración (sin-evidencia en cualquier fuente).

## Hipótesis a probar
1. Una integración con ARCA directo se mantiene con un costo mensual bajo si se vigila el manual. 2. Las medianas con Tango y Bejerman on-premise son más caras de integrar que las de Business Central o SAP B1. 3. Consultar a 5 partners de ERP qué API venden y a qué precio (ya en cola de verificación).
