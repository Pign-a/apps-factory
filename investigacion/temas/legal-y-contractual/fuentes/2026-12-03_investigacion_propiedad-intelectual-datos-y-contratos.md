---
id: F53
tipo: investigacion
tema: legal-y-contractual
temas_secundarios: [seguridad-de-apps-entregadas, liberacion-y-retiro, auditoria-y-observabilidad]
fecha: 2026-12-03
ronda: 12-fuentes-primarias
estado: sin-editar
---

# Propiedad intelectual, datos personales y contratos: lectura de fuentes primarias

> **Lectura propia de las normas y términos, no asesoramiento legal.** Todo es clase P, calidad RS (texto oficial o contractual vigente), salvo donde diga "secundaria" (RD). Leídos con curl y pdftotext sobre el texto completo, no con resumen de modelo: Ley 11.723, 25.326, 25.506, 26.529, 27.553 (versión "actualización" de argentina.gob.ar), Decreto 165/94, 274/2025 y 98/2023, Disp. 60-E/2016, Res. AAIP 198/2023 con su Guía anexa, Guía AAIP de IA, páginas de la AAIP y la DNDA, CCyC (texto completo), BCRA t-rmgcti.pdf, RGAA de la SSN, CNV RG 704/2017, expediente 511/25 del Senado, términos de Anthropic, OpenAI y Google, los DPA de Anthropic y OpenAI, y la LICENSE de Terraform.
> **Trampa del repositorio:** la URL `/texto` de argentina.gob.ar devuelve el texto ORIGINAL (Ley 11.723 de 1933 dice "treinta años"). El texto vigente está en `/actualizacion`.
> **No se pudo leer:** Product Terms de Microsoft (403 y timeouts), FAQ de HashiCorp (429; solo títulos vía herramienta, sin respuestas), proyecto 1013-D-2024 (el host www4.hcdn.gob.ar no resuelve en esta sesión), Disp. 1/2024 y RG 1058/2025 (solo resumen de buscador).

## Tema 1. Propiedad intelectual del código generado

| Norma | Qué dice | Lectura propia | Certeza |
|---|---|---|---|
| Ley 11.723 art. 1 (texto Ley 25.036, 1998-11-11) | Obras comprenden "los programas de computación fuente y objeto"; protege la expresión, no las ideas ni los métodos. | El software es obra protegida. | Alta |
| Arts. 4 y 5; Decreto 165/94 art. 1 | Titulares: el autor (4.a) y el empleador de dependientes "contratados para elaborar un programa", "salvo estipulación en contrario" (4.d). Plazo: vida del autor más 70 años. El decreto cubre diseños, código fuente y objeto, y documentación técnica. | La ley no define "autor" y ata el plazo a su vida, lo que presupone persona humana. El 4.d cubre empleados humanos, no agentes ni contratistas sin relación laboral. | Media |
| Arts. 51 a 53, 55 bis | Cesión total o parcial, válida durante el término legal, con aprovechamiento económico sin alterar título, forma ni contenido. El autor conserva fidelidad y mención de nombre (art. 52). La cesión "debe inscribirse… sin cuyo requisito no tendrá validez" (art. 53). Las licencias son forma de explotación (55 bis). | Hace falta cesión escrita de contratistas hacia la firma y de la firma hacia el cliente, inscribible. El art. 53 literal condiciona la validez a la inscripción. | Media |
| Art. 57, arts. 59 y 63; páginas de la DNDA (sin fecha, leídas hoy) | Publicado: copia de la obra completa, $3.800 más tasa de 0,2% del costo del ejemplar. Inédito: sobre cerrado, custodia por 3 años renovable, $1.400. Contratos de software: $4.500 más 1% del monto (mínimo $4,11), por TAD. Art. 63: la falta de inscripción suspende el derecho del autor hasta que se efectúe. Art. 59: título definitivo tras un mes sin oposición. | Registrar es evidencia y trámite, no crea autoría. El art. 66 habla de obras "publicadas", pero la DNDA recibe contratos de software en general. | Alta en los textos; media en los efectos |
| Criterio de la DNDA sobre IA | No hallé norma ni criterio oficial. Solo doctrina secundaria (Torres Ponce; Vila Plana, 2026-10-11): no hay canal para obras íntegramente de IA. | Sin evidencia oficial. | Baja |
| Proyectos de IA | Expediente 511/25 S/PL (Senado, leído): ingresó 2025-04-14, giro 2025-04-24 a tres comisiones, dictamen "SIN FECHA". Régimen por riesgo, alcance a proveedores extranjeros cuyo sistema se use en el país (art. 2); no regula autoría de salidas. Ley Turing 1013-D-2024: no leída. | No hay ley general de IA sancionada. Verifiqué solo el 511/25 en fuente primaria. | Alta (511/25); sin lectura (Turing) |

**Lectura propia.** Un ingeniero que diseña, dirige, revisa y modifica el código es autor de esos aportes. Código emitido por el agente sin expresión humana identificable probablemente no tiene autor y por tanto no tiene protección autoral. Sobre ese código el cliente recibe, a lo sumo, "los derechos que existan" (así lo formulan Anthropic y OpenAI al ceder Outputs). Cesiones necesarias: (a) contratistas y FDE a la firma, por escrito y con consentimiento a modificaciones por el art. 52; (b) firma al cliente: cesión de lo a medida o licencia, preexistente retenido y licenciado, componentes de terceros y de código abierto excluidos, sin garantía de exclusividad. Conviene inscribir la cesión (art. 53) y conservar evidencia del aporte humano.

## Tema 2. Datos personales

| Norma | Qué dice | Lectura propia | Certeza |
|---|---|---|---|
| Ley 25.326 arts. 9, 10, 11 | Medidas técnicas y organizativas de seguridad; secreto profesional que subsiste. Cesión con consentimiento previo e informado, el cesionario queda sujeto a las mismas obligaciones y el cedente responde solidariamente. | Pasar datos a un modelo sin base es cesión con responsabilidad solidaria. | Alta |
| Art. 25 | El encargado usa los datos solo para el fin del contrato y no puede cederlos "ni aun para su conservación". Al terminar debe destruirlos, salvo autorización expresa de quien encarga para conservarlos hasta 2 años. | Somos encargados del cliente. El proveedor de modelos es subencargado y necesita autorización expresa del cliente. | Alta |
| Art. 12 | Prohibida la transferencia a países sin nivel adecuado. Excepciones: cooperación judicial, datos médicos si lo exige el tratamiento, transferencias bancarias o bursátiles "en lo relativo a las transacciones", tratados, inteligencia. | Las excepciones no cubren "usar un modelo". | Alta |
| Disp. 60-E/2016 (fechada 2016-11-16) | Aprueba cláusulas tipo de cesión (Anexo I) y de prestación de servicios (Anexo II). Contratos distintos deben aprobarse por la AAIP dentro de 30 días corridos de la firma (art. 2). El Anexo II exige conformidad previa expresa del exportador para subencargados y auditorías. | Es el modelo que encaja con encargado en el exterior. | Alta |
| Res. AAIP 198/2023 (B.O. 2023-10-18) | Aprueba las cláusulas RIPD, modelos responsable a responsable y responsable a encargado. No deroga expresamente la 60/2016. La Guía anexa dice que faltan modelos encargado a encargado. | Nuestra cadena (cliente, nosotros, modelo) no tiene modelo propio. | Alta |
| Página AAIP de transferencias | Adecuados: UE y EEE, Reino Unido, Suiza, Guernsey, Jersey, Isla de Man, Islas Feroe, Canadá (sector privado), Andorra, Nueva Zelanda, Uruguay, Israel (tratamiento automatizado). EE. UU. no figura. Su ejemplo: empresa argentina que contrata nube en EE. UU. "transfiere" datos al encargado. Alternativas: cláusulas modelo, normas corporativas vinculantes (Res. 159/2018), consentimiento expreso. | Es transferencia internacional. | Alta |
| DPA de Anthropic y OpenAI | Traen cláusulas tipo de la UE (Módulos 2 y 3) y adenda del Reino Unido. Una búsqueda de texto no halló "Argentina". | El mecanismo argentino hay que agregarlo. | Media (búsqueda de texto) |
| Inscripción de bases (arts. 3 y 21; AAIP) | Deben inscribirse las bases públicas y las privadas "destinadas a dar informes"; trámite gratuito, sin vencimiento. | Una app de gestión interna probablemente no cae ahí. Es obligación del cliente. | Media |
| Guía AAIP de IA | Versión preliminar fechada junio de 2024 (el registro dice septiembre: corregir). No obligatoria. Pide entender trazabilidad y auditoría del prestador, devolución o eliminación de datos, y delegado de protección de datos. | Sirve como criterio de diligencia. | Alta |

**Lectura propia.** Enviar datos personales de un cliente argentino a un modelo alojado en EE. UU. es transferencia internacional. Se habilita con cláusulas modelo (Anexo II de la 60/2016 o módulo responsable a encargado de la 198/2023), o con consentimiento expreso. Un contrato que se aparte de los modelos se comunica a la AAIP dentro de 30 días corridos. Si el modelo corre en una región de país adecuado (por ejemplo UE), no hace falta contrato, pero hay que fijar la región. Los DPA de los proveedores no resuelven esto por sí solos. Reforma de la Ley 25.326: sigue vigente; hay proyectos (1751-D-2026, 3397-D-2026), solo en fuente secundaria.

## Tema 3. Supresión y registro de auditoría

| Norma | Qué dice | Lectura propia | Certeza |
|---|---|---|---|
| Ley 25.326 art. 16 | Supresión "cuando corresponda"; plazo de 5 días hábiles; notificar al cesionario al 5.º día hábil. No procede si causa perjuicio a terceros o "existiera una obligación legal de conservar" (16.5). Los datos se conservan según los plazos de las disposiciones aplicables o contractuales (16.7). Art. 4.7: destruir cuando dejen de ser necesarios. | Si el log inmutable guarda datos personales, la supresión tendría que poder cumplirse en 5 días. Diseñar sin datos personales en el log. | Alta |
| CCyC art. 328 | Salvo leyes especiales con plazo mayor, conservar 10 años: libros desde el último asiento, otros registros desde la última anotación, instrumentos respaldatorios desde su fecha. | Obliga a quien lleva contabilidad, es decir al cliente. Si la app guarda contabilidad o respaldos, se entregan al cliente antes de destruir lo nuestro. | Alta |
| Ley 25.246 art. 21.n (Decreto 274/2025, B.O. 2025-04-16) | Sujetos obligados conservan registros de transacciones, legajos y debida diligencia, mínimo 10 años, físico o digital. | Aplica si el cliente es sujeto obligado. | Alta |
| Ley 26.529 art. 18 | Historia clínica: mínimo 10 años desde la última actuación, a cargo de establecimientos y profesionales. | Cliente de salud: su plazo. | Alta |
| BCRA 10.3.1 | El contrato fija mecanismos de eliminación de datos de la entidad una vez extinguida la relación. | Borrado contractual con evidencia. | Alta |
| Ley 25.506 art. 12 | La conservación legal se cumple con documentos digitales firmados digitalmente. | Archivo del cliente en formato firmado. | Alta |

**Lectura propia.** Al retirar la app: (1) los datos personales de terceros que tratamos por cuenta del cliente se devuelven y se destruyen (art. 25.2), salvo autorización expresa por escrito de hasta 2 años; (2) la documentación con plazo legal de conservación (contable, de debida diligencia, clínica) se exporta al cliente, que es quien conserva, y nosotros destruimos nuestras copias, porque conservarlas "ni aun para su conservación" nos está vedado; (3) en el registro de auditoría se puede conservar lo que no es dato personal: quién, qué, cuándo, hash, aprobaciones y pruebas. Los prompts con datos personales van fuera del registro, referenciados, o cifrados con clave por titular que se destruye al retirar la app. No hay norma leída que fije plazo para nuestros logs; el plazo es decisión de diseño y contrato.

## Tema 4. Términos de proveedores de modelos

| Proveedor (fecha) | Titularidad y entrenamiento | Indemnidad | Reventa y retención | Certeza |
|---|---|---|---|---|
| Anthropic Commercial Terms (efectivos 2025-06-17) | B: el cliente es titular de los Outputs y Anthropic cede su derecho "(if any)". Anthropic no entrena con Customer Content. | K.1 defiende por infracción de propiedad intelectual por uso pago u Outputs. K.3 excluye modificaciones, combinaciones, Inputs, uso con conocimiento, patentes y marcas. Tope de 12 meses; la indemnidad queda fuera del tope (L.3.b). | A.1 permite alimentar productos para los propios clientes y usuarios. D.4 prohíbe revender "the Services" o construir un competidor. Modelos "Covered": retención obligatoria de 30 días (página de retención leída hoy). Argentina figura como región soportada. | Alta |
| OpenAI Services Agreement (efectivo 2026-01-01) y Service Terms (2026-11-13) | 4.1: el cliente es titular del Output. 4.2: sin uso para mejorar sin acuerdo explícito. | 13.1 más Service Terms 1(a): cubre Output, con exclusiones por modificación, transformación, combinación, desactivar filtros o conocimiento. Tope de 12 meses; la indemnidad queda fuera. | 3.3.e: no usar Output para modelos competidores. 3.3.g: no transferir claves de API a terceros. 11.3: borrado en 30 días tras terminar. 5.4: sin datos de salud sin Healthcare Addendum. Código de Codex puede traer licencias de código abierto. | Alta |
| Microsoft (CCC en Product Terms, no leído; mitigaciones en Learn) | Prompts y salidas no se usan para entrenar sin permiso (Learn). Abuse monitoring modificado: no disponible para modelos publicados desde 2026-11-01, con 30 días de aviso. | Learn: la cobertura exige metaprompt, informe de pruebas conservado, filtro de material protegido en código (annotate o filter) y jailbreak en filter. El filtro asíncrono queda fuera salvo licencia. | Reventa: sin lectura. | Media (Learn sí; Product Terms no) |
| Google Service Specific Terms (modificados 2026-11-24) y lista de servicios (2026-07-20) | s.18: no entrena con Customer Data sin permiso. | s.17(i): Output no modificado de servicios de la lista con modelos de Google. Lista: Gemini for Google Cloud, API de Gemini Enterprise Agent Platform (antes Vertex) con Codey, Gemini, Imagen, PaLM y Veo GA, Agent Search y Conversation, Grounding, Gemini Enterprise, NotebookLM Enterprise, Workspace. Modelos de terceros no figuran. | s.17(b): no usar salidas para crear modelos similares. **s.17(e): prohíbe uso clínico de Generative AI Services.** | Alta |

**Lectura propia.** Los cuatro dan la titularidad al cliente de la cuenta y no entrenan. Ninguno de los términos leídos extiende la indemnidad a los clientes de nuestro cliente. Código modificado y combinado por agentes cae en las exclusiones. Hay que dar a cada cliente su propia cuenta y claves (OpenAI 3.3.g).

## Tema 5. BUSL de HashiCorp

| Fuente | Qué dice | Lectura propia | Certeza |
|---|---|---|---|
| LICENSE de Terraform en GitHub (licenciante IBM; obra: Terraform 1.6.0 o posterior) | Permite uso en producción salvo "offering the Licensed Work to third parties on a hosted or embedded basis" para competir con las versiones pagas. "Competitive offering" es un Product pago que "significantly overlaps". No se vuelve competitivo por nuevas versiones. El uso interno, incluidas afiliadas, no es competitivo. Cambio a MPL 2.0 a los 4 años. | Desplegar Terraform en el tenant del cliente para su propio uso no es ofrecerlo como servicio. | Alta |
| Blog de HashiCorp, Dadgar, 2023-08-21 (lectura con resumen) | Ayudar a un cliente con su propio uso en producción está permitido; lo prohibido es embeber u hospedar para varios clientes en oferta competitiva. | Coherente con la licencia. | Media |
| FAQ oficial, preguntas 27 y 28 | Solo se leyeron los títulos ("¿Puedo seguir prestando servicios profesionales…?"; "¿Me considera competidor un consultor…?"). Las respuestas no se pudieron obtener (429). | Sin lectura de la respuesta. | No verificable |

**Lectura propia.** Una firma que ejecuta Terraform en tenants de clientes, con instancias del cliente, queda del lado permitido. El riesgo está en que nuestra fábrica ofrezca como servicio pago multi-cliente una orquestación que reemplace a HCP Terraform o a Terraform Enterprise. Hoy no es nuestro diseño.

## Tema 6. Cliente regulado

| Sector | Norma y qué impone a un proveedor | Lectura propia | Certeza |
|---|---|---|---|
| BCRA | Texto ordenado de riesgos de tecnología, al 2026-02-13, sección 10 con vigencia 2026-02-06 (Com. A 8401). Aviso previo de 60 días corridos de servicios críticos, con ubicaciones, subcontratistas, plan de continuidad. La taxonomía incluye IaaS, PaaS, SaaS, "Desarrollo, soporte y mantenimiento" y control de acceso. Contrato mínimo (10.3.1): auditoría, acceso irrestricto de la SEFYC, ciberincidentes, confidencialidad, eliminación de datos, finalización. Subcontratistas asumen cumplimiento y auditoría (10.3.2). Planes de salida con "datos, programas fuentes y documentación" (10.2). Cambio de naturaleza, ubicación o subcontratista es una tercerización nueva (10.2). País del exterior sujeto a normas ALA/FT (10.6.2). | El proveedor de modelos es una n-ésima parte que debe identificarse. Cambiar de modelo o de región reabre los 60 días. | Alta |
| SSN | RGAA (T.O. Res. SSN 498/2024): una búsqueda de texto no halló capítulo de tercerización, nube ni seguridad informática de aseguradoras. Solo 25.3.3 y 25.3.4: inalterabilidad y seguridad de lo emitido por medios electrónicos y conservación de constancias de entrega. Las políticas de seguridad de la SSN (Res. 431/2024, 722/2025) son internas del organismo (secundaria). | Sin norma específica hallada; aplican Ley 25.326 y las constancias del 25.3.4. | Media |
| CNV | RG 704/2017, sección VII art. 20: alcanza a mercados, agentes de depósito colectivo, cámaras y agentes de custodia, registro y pago. Anexo, arts. 69 a 71: contratos de desarrollo tercerizado deben fijar propiedad intelectual, propiedad del código fuente, aceptación, auditoría y entrega de fuentes si se discontinúa. Art. 73: informe independiente ISAE o SOC tipo II. | Para ALyC no hallé norma de nube o tercerización (búsqueda no exhaustiva). | Alta (704); sin evidencia (ALyC) |
| Salud | Ley 26.529 arts. 13, 14 y 18: historia clínica informatizada con integridad e inalterabilidad; el paciente es titular; custodia de 10 años. Ley 27.553 y Decreto 98/2023 art. 4: las plataformas de recetas se constituyen como responsables del tratamiento en el territorio argentino; servidores en lugar seguro; copias de seguridad por el plazo legal; la IA solo como apoyo con supervisión profesional (4.k). | Un modelo en EE. UU. choca con 4.a y 4.c si hay recetas. Google 17(e) prohíbe uso clínico. | Alta |

## Tema 7. Firma digital

| Norma | Qué dice | Lectura propia | Certeza |
|---|---|---|---|
| Ley 25.506 arts. 2, 5, 7, 8, 9 | Digital: procedimiento matemático bajo control exclusivo del firmante, verificable por terceros, con certificado de certificador licenciado (art. 9). Presume autoría (7) e integridad (8). Electrónica: la que carece de algún requisito; "corresponde a quien la invoca acreditar su validez" (5). | La digital invierte la carga de la prueba. La electrónica no. | Alta |
| Art. 3; CCyC 286, 288 | La firma digital satisface la exigencia de firma manuscrita. La firma es nombre o signo; en instrumentos electrónicos se satisface con firma digital. Cualquier soporte vale (286). | Ninguna norma leída exige firma digital para un contrato entre empresas. | Alta |

**Lectura propia.** Para contrato marco y aceptaciones de entrega: firma digital con certificador licenciado cuando el monto o el regulador lo justifiquen. Si no, firma electrónica con evidencia (registro, hash, fecha), asumiendo la carga de probar su validez.

## Cierre

**Se puede afirmar al cotizar y contratar:**
- Software es obra (11.723 art. 1). Se cede por escrito e inscribible; no se promete exclusividad sobre código puramente generado.
- Datos de clientes a un modelo en EE. UU. son transferencia internacional sin adecuación: requiere cláusulas modelo o consentimiento, o una región adecuada.
- Al retirar la app se destruyen nuestras copias de datos personales (art. 25.2); lo que tiene plazo legal se exporta al cliente.
- Los términos de modelos dan titularidad al cliente y no entrenan. La indemnidad tiene exclusiones por modificación y combinación y no consta que pase al cliente.
- BCRA: aviso de 60 días y nueva notificación al cambiar de modelo, región o subcontratista.
- HashiCorp: desplegar Terraform en tenants del cliente es uso permitido.

**Supuestos asumidos** (todos con estado `supuesto-asumido`):

| Supuesto | Riesgo si es falso | Qué lo invalidaría |
|---|---|---|
| El código de agentes sin aporte humano no tiene autor, y el aporte humano documentado sí | Prometer o negar titularidad indebidamente | Criterio de la DNDA, sentencia o ley (511/25, Turing) que diga otra cosa |
| El art. 63 literal no suspende derechos por falta de inscripción | Pérdida de derechos hasta inscribir | Doctrina o práctica de la DNDA que lo aplique |
| Para la cadena cliente, nosotros y modelo, el cliente firma como exportador el módulo responsable a encargado con el proveedor, o se adapta el Anexo II | Transferencia sin garantía adecuada; sanción de la AAIP | Modelo oficial encargado a encargado, o negativa del proveedor a firmar |
| Destruir la clave por titular equivale a destruir el dato | Supresión incumplida | Criterio de la AAIP o de un tribunal; NIST 800-88 solo avala lo técnico |
| Una app interna del cliente no requiere inscripción de base | Base ilícita (art. 3) | Criterio de la AAIP que amplíe el alcance |
| Nuestra orquestación no es "competitive offering" | Pérdida de licencia de Terraform | Respuesta 27 o 28 de la FAQ, o criterio de IBM |
| La indemnidad de Microsoft sigue las condiciones de Learn | Sin cobertura | Product Terms (no leídos) con otras condiciones |

**Correcciones al registro:**
- LEG-001: el art. 5 es vida más 70 años (texto vigente leído).
- LEG-007: la Guía AAIP es de junio de 2024, no septiembre.
- LEG-005: Google renumeró (indemnidad s.17(i), entrenamiento s.18); la lista de servicios sí se leyó; las Service Terms de OpenAI cambiaron el 2026-11-13.
- LEG-004: confirmada; el texto ordenado es al 2026-02-13 con sección 10 en vigencia 2026-02-06.
- LIB-007 y AUD-011: art. 16.5 y 16.7 leídos, y se agregan Ley 25.246 art. 21.n y Ley 26.529 art. 18.

Archivos de trabajo (no entregables): /tmp/claude-0/-home-user-apps-factory/82b4bf6c-d554-5fae-abfd-19f9de8c3b3e/scratchpad/raw/
