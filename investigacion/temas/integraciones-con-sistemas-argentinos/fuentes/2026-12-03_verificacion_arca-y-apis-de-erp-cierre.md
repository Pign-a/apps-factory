---
id: F49
tipo: verificacion
tema: integraciones-con-sistemas-argentinos
temas_secundarios: [mercado-argentina, captacion-y-go-to-market]
fecha: 2026-12-03
ronda: 12-fuentes-primarias
estado: sin-editar
---

INFORME DE INVESTIGACION (tipo: investigacion/verificacion; tema: integraciones-con-sistemas-argentinos; fecha 2026-12-03; ronda 12)

Nota de método. Leí con pdftotext, en local, estos documentos: manual WSFEv1 v4.8, especificación del WSAA, guía de certificados de producción de ARCA, manual del Service Layer 10.0 (v1.29, 2026-07-27), SAP Business One Cloud Supplement v7 2022, License Guide 9.3 (2019), Dynamics 365 Licensing Guide junio 2025, el PDF de planes de Bejerman ERP y el PDF de Softland API. Las páginas web y los README de GitHub los leí con WebFetch, que usa un modelo auxiliar: los fragmentos entre comillas hay que cotejarlos antes de ponerlos en un documento a un cliente. Lo que digo "por resumen de buscador" no cuenta como leído. Falló de nuevo ayudas.axoft.com (HTTP 525, 2026-12-03). Las páginas de help.sap.com, de SAP for Me y de ARCA (novedades) no devolvieron texto útil. No encontré ningún comunicado oficial de ARCA con la fecha de rechazo. Todas las filas son clase P. Salvo indicación, la calidad es RS (2026, documentación del fabricante) y el tipo de dato es prescripción técnica del propio proveedor.

## 1. ARCA

| Hallazgo | Estado | Fuente | Calidad |
|---|---|---|---|
| Hay manual WSFEv1 **v4.8**, "Revisión correspondiente al 01 de Diciembre de 2026" (supera a la v4.7 de INT-001). La v4.8 ajusta los códigos de CAE 10177, 10060, 10245, 10246 y de CAEA 825, 826. Son siete revisiones en 2026 (4.2 a 4.8), no seis. | confirmado-primaria | arca.gob.ar/ws/documentacion/manuales/manual-desarrollador-ARCA-COMPG.pdf (203 págs.) | RS |
| El historial de la v4.0 (2025-03-17) dice: "A partir del 6 de abril de 2025 podrá enviarse de forma opcional el campo Condición Frente al IVA del receptor, hasta tanto entre en vigencia su obligatoriedad reglamentada por la Resolución General N°5616, en cuyo momento pasará a rechazar la emisión de comprobantes sin este dato." | confirmado-primaria | mismo manual | RS |
| La tabla de campos de la v4.8 sigue marcando CondicionIVAReceptorId como no obligatorio (columna "N"). Dice: "resultará obligatorio conforme lo reglamentado por la Resolución General N° 5616. Si el valor informado no es valido, para CAE rechazará y en CAEA observará." **El manual no fija fecha de rechazo.** | confirmado-primaria | mismo manual | RS |
| Códigos 10245 y 10246: "El campo Condición Frente al IVA del receptor es obligatorio según la Resolución General N° 5616. Para evitar el rechazo del comprobante, infórmelo...". El 10242 es valor no permitido y el 10243 es valor no válido para la clase de comprobante. El método FEParamGetCondicionIvaReceptor lista los valores válidos. | confirmado-primaria | mismo manual | RS |
| **Norma:** RG 5616/2024 (sanción 2024-12-17, BO 2024-12-18, nº 35570). Art. 2, 2º párrafo: en los comprobantes electrónicos de la RG 4291 "se deberá identificar la condición ante el impuesto al valor agregado del cliente". Art. 5, inc. a: el web service "será de uso obligatorio a partir del 15 de abril de 2025". Entró en vigencia el 2024-12-18. | confirmado-primaria (texto leído en argentina.gob.ar/normativa/nacional/norma-407369/texto) | argentina.gob.ar | RS |
| La fecha **2026-12-01** para rechazar no figura en la RG ni en el manual. Aparece en prensa y colegios profesionales (iProfesional; CPCE CABA, que cita un recordatorio de ARCA; Blog del Contador, 2026-09-08 y 2026-11-26). El texto dice que hasta 2026-11-30 rige el "plazo final de adecuación técnica". Ninguna nota enlaza una página oficial de ARCA. | confirmado-secundaria | notas citadas | RD |
| La "prórroga al 2027-01-01" que apareció en un buscador es de Ingresos Brutos CABA (AGIP). No hallé prórroga de ARCA. | confirmado-secundaria | siap.blogdelcontador.com.ar, novedades | RD |

**¿Está vigente el rechazo a 2026-12-03?** La obligación normativa sí (RG 5616, vigente desde 2024-12-18, web service obligatorio desde 2025-04-15 según el art. 5). El rechazo automático desde 2026-12-01 es lo que dicen fuentes secundarias, y el manual v4.8, fechado 2026-12-01, es compatible con eso. No lo pude comprobar contra el servicio, porque no hay comunicado primario y no puedo emitir en producción. Estado: **parcial**.

**Certificados de producción**
- La vigencia "se establece al momento de la emisión" y no se publica un plazo en años. Tras el vencimiento "ya no podrá operar más con ese certificado". Fuente: guía "Generación de Certificados para Producción" 1.0, afip.gob.ar/ws/wsaa/wsaa.obtenercertificado.pdf.
- Renovación: botón "Agregar Certificado" en el Computador Fiscal, con el mismo alias y un CSR nuevo. Esto responde a INT-006 en parte.
- La cadena de certificación de producción vale 2024-2035 (afip.gob.ar/ws/documentacion/certificados.asp, por resumen de WebFetch). Es la cadena de la autoridad, no la del cliente.

**Límites y canales**
- Ticket de acceso (TA) de 12 horas. No se debe pedir uno nuevo mientras haya uno válido (error coe.alreadyAuthenticated). Tras otros errores, no reintentar antes de 60 segundos. Fuente: Especificación Técnica WSAA 1.2.2.
- No hay límite de tasa publicado para wsfev1. Sí hay un tope de registros por request, consultable con FECompTotXRequest (RegXReq). El valor no es fijo en el manual.
- El manual v4.8 publica canales (corrige "sin canal técnico" de INT-001): wsfev1@arca.gov.ar (homologación), sri@arca.gov.ar (producción) y facturaelectronica@arca.gov.ar (normativa). No hay SLA ni aviso de cambios.

## 2. Tango (Axoft)

Hay API oficial: el repo github.com/TangoSoftware (dominio axoft.com verificado según la página). Esto corrige a un blog de integrador (Duotach), que dice que Tango no tiene API REST documentada. Es de 2026 y contradice al repo oficial.

| API | Qué es y requisitos (README leído) | Estado |
|---|---|---|
| **ApiTiendas** (actualizado 2026-11-29) | REST que envía pedidos a Tango Gestión o Punto de Venta y consulta datos. Exige "la licencia Tango Tiendas Full activada" y, para recibir pedidos, tesorería. Header `accesstoken`, que se obtiene en Tango Tiendas/API. Lote máximo 25 órdenes y página máxima 5000. Versión vigente o la inmediata anterior de Tango. TLS 1.2 mínimo. Host tiendas.axoft.com/api/Aperture/... No documenta límite de tasa. | confirmado-primaria |
| **APIeCommerce** (2026-11-17) | Desde **Delta 6**. Headers `ApiAuthorization` (token de desarrollador) y `Company`. Requiere "El producto eCommerce activo en Tango Billing" y la empresa vinculada a Tango Connect y eCommerce. Se accede "a través de Tango Connect". Lote máximo 25 órdenes y página máxima 5000. Solo moneda local y pedidos de hasta 30 días atrás. La concurrencia es compartida por toda la instalación y devuelve 429, sin cifra ni Retry-After. | confirmado-primaria |
| **TangoDeltaApi** (2026-10-30) | Clientes (CRUD), Pedidos (Get, GetByFilter, Post, Close, Cancel) y facturación de ventas "próximamente". PUT y DELETE de pedidos "no funcionan por el momento". Autenticación, licencia y versión mínima: **no leí el PDF enlazado** y el README no los dice. | parcial |
| **ApiClientes** (2022-12-07, vieja) | JSON de comprobantes con CAE. Tango Gestión 18.01.000 o superior. Headers Token y From. | confirmado-primaria, calidad V |

- **Tango Connect:** en la App Store es una app de acceso remoto. En los README es además la puerta de acceso a la API.
- Un blog personal (julio 2026, Liliana Goldweic) muestra una URL connect.axoft.com con `Api/FacturadorVenta/registrar`. No es oficial y no dice qué es la "llave".
- La home de axoft.com no menciona API, Tango Connect ni desarrolladores.
- **Costo:** no publicado. Delta 6 incluye Cobros Integrados (Mercado Pago, Clover, Payway, Nave, GetNet), eCommerce y Tango BI, sin precios.
- **Licencias:** hay dos condiciones explícitas, Tango Tiendas Full y eCommerce en Tango Billing. No hay precio ni una licencia general de API.

## 3. SAP Business One

| Hallazgo | Estado | Fuente | Calidad |
|---|---|---|---|
| El manual del Service Layer 10.0 (v1.29, 2026-07-27) **no contiene condiciones de licencia**. Sí fija: página por defecto de 20 (cabecera `Prefer: odata.maxpagesize=N`; con 0 se apaga la paginación), `SessionTimeout: 30` en el ejemplo de login, transacciones de **no más de 10 operaciones**, `$batch` disponible, v2 = OData v4. Corre en SUSE Linux y Windows (desde 10.0 PL01). | confirmado-primaria | help.sap.com/doc/fc2f5477516c404c8bf9ad1315a17238/10.0/en-US/Working_with_SAP_Business_One_Service_Layer.pdf | RS |
| Versiones según el historial del manual: soporte para 9.3 HANA (1.9, 2017-08-14), 10.0 HANA (1.15, 2019-10-20) y 10.0 PL01 sobre SQL Server (1.17, 2020-01-02). | confirmado-primaria | mismo manual | RS |
| **Licencias (cloud):** el Indirect Access User, que accede "via its application programming interfaces only", está incluido en Professional, Limited y Starter. La instancia "Indirect Access by non-employees" cubre aplicaciones de terceros usadas por no empleados. Se mide en "instances", que son "unique connections to a single specified application or technology type". | confirmado-primaria | Cloud Supplement v7 (2022), assets.cdn.sap.com | V; solo vale para la nube |
| **Licencias (on-premise):** "Indirect Access authorizations must be ordered in your contract", ya sea sueltas o dentro de Professional, Limited o CRM. | confirmado-primaria | License Guide 9.3 (2019-09-23) | V; es de 2019 y de la 9.3 |
| El KBA 3329924 ("SDK License mechanism") tiene la palabra clave "Service Layer", pero solo vi la vista previa. | no-verificable | userapps.support.sap.com | - |
| Un partner (Sana Commerce) aplica "Indirect Access Instance" a la conexión por Service Layer. | confirmado-secundaria | help.sana-commerce.com | RD |

**Límite oficial de tasa:** no se publica. Hay límite de tamaño de transacción (10 operaciones).

## 4. Softland y Bejerman

| Sistema | Hallazgo | Estado |
|---|---|---|
| Softland | Módulo "Softland API", leído en la página y en el PDF oficial (softland.com/ar, PDF de 2026-10). Autenticación con "API Key única, asociada a un usuario exclusivo", revocable. Permisos para decidir qué objetos se exponen. Opera por el "objeto de registración", "sin efectuar inserciones directas en la base de datos". Cubre ABM, maestros, registraciones (links) y consultas dinámicas por procedimientos almacenados. | confirmado-primaria |
| Softland | **No publica**: especificación, versión mínima, límites ni costo. Solo ofrece un formulario de contacto. La "documentación" y el JSON por módulo aparecen en la página de Panamá, no en la de Argentina. | sin-evidencia |
| Bejerman | El PDF oficial de planes de Thomson Reuters lista "APIs para Desarrolladores: Adicional" en los tres planes. No hay documentación, versión, límites ni precio. bejerman.com redirige a thomsonreuters.com.ar, que no menciona API. | confirmado-primaria (sobre "Adicional"); el resto, sin-evidencia |

## 5. Otros

| Sistema | Hallazgo | Estado y calidad |
|---|---|---|
| Business Central | Límites en Microsoft Learn (`updated_at` 2025-12-29): 6.000 solicitudes OData cada 5 minutos por usuario, 5 concurrentes, página máxima de 20.000, lote de 100 operaciones y timeout de 8 minutos. Los límites rigen igual para los usuarios de aplicación (service principals). La autenticación S2S está disponible desde la 18.3 online. | confirmado-primaria, RS |
| Business Central | Licencias: la licencia de Microsoft 365 **no** da acceso a las APIs (tabla "Business Central APIs: No", 2026-11-09). La guía de licenciamiento de D365 (junio 2025, pp. 46-47) dice que los usuarios que acceden "via an API to a separate service" deben tener licencia aunque se conecten por un pool o por application access. | confirmado-primaria, RD (la guía tiene 18 meses; una edición de 2026-11 existe solo en un espejo de terceros, que no leí) |
| NetSuite | Gobernanza de concurrencia (Oracle Help): base de 5 en Standard y 15 en Premium, más 10 por cada licencia SuiteCloud Plus (por resumen de WebFetch; la página no tiene fecha). Las cuentas de desarrollo tienen base 5 fija. No encontré una norma que exija licencia solo para usar REST. | parcial, RD |
| Mercado Pago | El changelog y las novedades de developers de Argentina llegan hasta 2026-10-23. El 2026-10-22 se publicó "reportes configurables", con generación programada por API y CSV o XLSX. No hay entradas de diciembre de 2026. | sin-evidencia de cambios, RS |
| Transferencias 3.0 | No hallé comunicación del BCRA de diciembre de 2026. La página del BCRA parece una captura de 2025. INT-004 sigue vigente. | sin-evidencia de cambios |

## Qué se puede asumir al diseñar

1. **ARCA:** el campo CondicionIVAReceptorId es obligatorio por la RG 5616 y el rechazo desde 2026-12-01 es lo más probable. Siempre hay que enviarlo con los valores de FEParamGetCondicionIvaReceptor, y tratar 10242, 10243, 10245 y 10246 como errores de negocio. Hay que leer el manual vigente con cada release (v4.8 = 2026-12-01). El TA se cachea 12 horas. El código tiene que alertar el vencimiento del certificado, porque el plazo se define al emitirlo.
2. **Tango:** existe API REST oficial, pero está ligada a la licencia (Tiendas Full, o eCommerce en Tango Billing y Tango Connect) y a la versión (Delta 6 para eCommerce). Se diseña sobre lotes de 25 órdenes, páginas de hasta 5000 y manejo de 429.
3. **SAP B1:** el Service Layer está documentado, sin tasa oficial publicada y con tope de 10 operaciones por transacción. Se asume que el uso por API exige Indirect Access.
4. **Business Central:** se diseña con usuarios de aplicación repartidos para no superar 6.000 solicitudes cada 5 minutos por usuario.
5. **Softland y Bejerman:** son módulos pagos adicionales, sin precio ni especificación públicos.

## Supuestos asumidos

| Supuesto | Riesgo si es falso | Qué lo invalidaría |
|---|---|---|
| ARCA rechaza hoy en producción los comprobantes sin CondicionIVAReceptorId. | Emisiones rechazadas, o un campo enviado de más sin consecuencia. | Una prueba propia en homologación y producción que acepte comprobantes sin el campo. |
| El certificado de producción vence en un plazo fijo no publicado. | Corte de emisión por vencimiento sin aviso. | Leer la fecha de vigencia en un certificado emitido (se mide en la fábrica). |
| TangoDeltaApi exige Delta 6, Tango Connect y alguna licencia. | Una integración inviable en clientes con Tango viejo. | El PDF enlazado del repo, que no leí. |
| SAP Business One on-premise exige Indirect Access por la API. | Costo extra de licencias para el cliente. | Términos on-premise vigentes de SAP (no leí ninguno posterior a 2019). |
| Softland API y Bejerman API tienen costo, versión mínima y límites que no se pueden conocer sin contratarlos. | Sorpresas de costo o alcance. | Publicación de especificación o precio. |
| Un usuario de aplicación en Business Central requiere licencias para los usuarios finales que acceden indirectamente. | Subcostear la licencia del cliente. | Guía de licenciamiento vigente (edición de 2026-11 no leída del sitio oficial). |

## Para actualizar el registro
- INT-001: manual v4.8 (2026-12-01), siete revisiones y canales de atención. La fecha de rechazo pasa a "norma RG 5616; fecha 2026-12-01 solo vía medio".
- INT-003: Tango tiene REST oficial (repos de TangoSoftware). Bejerman: "APIs para Desarrolladores: Adicional" confirmado en el PDF de Thomson Reuters.
- INT-006: queda parcialmente cerrado en cuanto a la renovación y la vigencia de los certificados.
- Cola de investigación: leer el PDF del TangoDeltaApi y los términos on-premise vigentes de SAP.

Archivos locales usados (en el scratchpad de la sesión): manual WSFEv1 v4.8 en `/tmp/claude-0/-home-user-apps-factory/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/pdf1/m.txt`; manual del Service Layer en `.../scratchpad/sap/sl.txt`; PDF de Bejerman en `.../scratchpad/bej/p.txt`. No modifiqué archivos del repositorio.
