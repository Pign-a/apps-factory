---
id: F54
tipo: investigacion
tema: mercado-argentina
temas_secundarios: [economia-de-la-firma]
fecha: 2026-12-03
ronda: 12-fuentes-primarias
estado: sin-editar
---

# Tratamiento tributario y cambiario de nube e IA del exterior (responsable inscripto en IVA) y cobro a clientes

> **Nota de método.** Leído (texto completo o por partes): Ley de IVA actualizada en argentina.gob.ar (primeros 100.000 de 198.359 caracteres), RG 549/1999 (texto original), RG 4240 (consolidada en la biblioteca de ARCA, sin anexos), RG 5617 (argentina.gob.ar y consolidada de ARCA), RG 5855/2026, Resolución Normativa ARBA 38/2019 (PDF completo), texto ordenado "Exterior y Cambios" del BCRA al 2026-11-26 (PDF completo, última comunicación A 8512), DNU 70/2023 arts. 250 y 251, términos de OpenAI y Anthropic, listado de convenios de argentina.gob.ar. **Aviso:** el resumen de WebFetch lo produce un modelo auxiliar; las citas hay que cotejarlas antes de ponerlas ante un cliente. Fallaron: Boletín Oficial (403), página de AWS Tax Help para Argentina (devuelve solo el índice), Ley de Ganancias t.o. 2019 (no se logró abrir el anexo), Santa Fe API (PDF equivocado). Las fechas que muestran los buscadores como "2026" suelen ser de indexación, no de publicación.

## Pregunta
Cómo tributa y cómo se paga nube e IA del exterior para una empresa argentina responsable inscripta, y qué marco rige el cobro en dólares a clientes.

## 1. IVA (clase P, calidad RS en norma; RD en comentarios)

| Norma | Qué dice | Aplicación a nube e IA | Certeza |
|---|---|---|---|
| Ley de IVA, art. 1 inc. d) y art. 4 inc. g) | Grava las prestaciones del art. 3 inc. e) realizadas en el exterior con utilización efectiva en el país, cuando el prestatario es responsable inscripto. El prestatario es el sujeto del impuesto. | Alcanza a nube e IA contratadas por un responsable inscripto. | Alta (texto leído) |
| Art. 3 inc. e) ap. 21 c) y m) | "Los servicios de computación incluido el software" y "servicios digitales": alojamiento web, productos digitalizados incluidos programas, "almacenamiento de datos con acceso de forma remota", servicios de software, "servicios generado[s] automáticamente desde un ordenador". | Nube y SaaS están nombrados. Las APIs de modelos de IA entran por el numeral de servicios generados automáticamente (lectura propia). | Alta nube; media IA |
| Art. 1 inc. e) y RG 4240, art. 2 | La percepción por servicios digitales aplica "en tanto los prestatarios no revistan la calidad de responsable inscripto". | **No alcanza a un responsable inscripto.** | Alta |
| Art. 5 inc. h), art. 28, artículo sin número tras el art. 26 | Hecho imponible: fin de la prestación o pago, lo primero. Alícuota 21 %. Base: precio neto de la factura del prestador del exterior. | IVA de 21 % sobre el neto facturado. | Alta |
| RG 549/1999, arts. 1, 2, 7 | Autoliquidación: el prestatario calcula e ingresa dentro de 10 días hábiles administrativos del hecho imponible. Se computa como crédito fiscal en el período siguiente. | No hay factura con IVA del proveedor. | Alta en texto; vigencia: texto original sin notas, y no se halló derogación (iProfesional, 2022-09-20, la da por vigente) |
| Ley de IVA, art. 12 (último párrafo del inc. b) y art. 13 | Crédito diferido al período siguiente; se prorratea si hay operaciones exentas o no gravadas. | Neutro si el cliente factura con IVA, con un mes de desfase financiero. | Alta |

**Lectura propia (no es asesoramiento):** el mecanismo equivale a una inversión del sujeto pasivo hecha por autoliquidación. Sin operaciones gravadas, el IVA es costo. No pude leer el art. 5 de la RG 549, que según el resumen faculta a entidades financieras a cobrar el IVA al pagar servicios al exterior (código 250); no confirmé que se use hoy.

## 2. Percepciones y Ganancias (clase P)

| Norma | Qué dice | Aplicación a nube e IA | Certeza |
|---|---|---|---|
| RG 5617/2024 (BO 2024-12-19), arts. 1, 3, 6, 7 | Percepción de 30 % sobre pagos en pesos de cambio de divisas para pagar con tarjeta, o medios equivalentes, bienes y servicios del exterior y servicios de prestadores no residentes. Sujetos: personas humanas y jurídicas residentes. A cuenta de Ganancias; el saldo se aplica a otras obligaciones (RG 1658). Excluye libros, salud y plataformas o software educativos. | Una empresa que paga AWS, OpenAI o Anthropic con tarjeta sufre 30 % de anticipo, recuperable contra Ganancias. Es costo financiero, no definitivo. | Alta para tarjeta |
| Ídem, transferencias | Ni el texto leído ni el comunicado de ARCA (novedad 4469) mencionan transferencias bancarias. ARCA habla de "otros medios de pago equivalentes", incluidos portales. | **No confirmado.** | Baja |
| Ley de Ganancias (t.o. 1997, arts. 91 a 93, leídos; la numeración de 2019 no se verificó) | 33 % en ese texto, con retención de pago único y definitivo sobre ganancia neta presumida: 60 % asistencia técnica, 80 % patentes, 35 % derechos de autor, 90 % residual. Las fuentes secundarias de 2018 y 2021 hablan de 35 % sobre 90 %, o sea 31,5 % efectivo. La RG 5855/2026 cita el "Art. 102" para beneficiarios del exterior. | Si un pago por nube o IA se califica como licencia o ganancia de fuente argentina, la retención puede ser 31,5 %. Garrigues (2021) lo plantea para SaaS; Peralta y Rajmilovich (2018) dicen que, sin establecimiento permanente, los servicios digitales no generarían renta argentina (texto truncado). | Baja: no hay fuente primaria vigente ni texto sobre nube e IA |
| RG 739/1999 y RG 5855/2026 (desde 2026-06-18) | RG 739: retención con carácter definitivo (texto pago no leído). RG 5855: para aplicar un convenio hace falta certificado de residencia fiscal y declaración jurada; sin certificado se aplica la regla general. | Rige solo si hay convenio. | Alta (RG 5855) |
| Convenios (argentina.gob.ar, 36 instrumentos, 23 países) | **No hay convenio con Estados Unidos ni con Irlanda.** Hay con Países Bajos, Reino Unido, Alemania, Suiza, entre otros. ARCA marca a Luxemburgo como "No vigente". | Sin alivio para proveedores de EE. UU. e Irlanda. | Alta |

**Cláusulas de los proveedores:** OpenAI (Services Agreement, 6.3, vigente desde 2026-01-01) y Anthropic (Commercial Terms H.2, 2025-06-17) obligan al cliente a pagar sin retención y a "gross-up" si la ley exige retener. Por eso una retención argentina la absorbe quien contrata.

## 3. Ingresos Brutos (clase P)

| Norma | Qué dice | Aplicación a nube e IA | Certeza |
|---|---|---|---|
| CABA: Res. AGIP 312/2019 y RG Conjunta 4649/2019 | Los agentes cobran si el prestatario está domiciliado en CABA y alcanzado por la RG 4240. La base excluye el IVA de la RG 4240. El texto no menciona a los responsables inscriptos. Alícuota: la de la Ley Tarifaria (2 % según Gritti, 2023, y una síntesis de 2026, ambas secundarias). | Un responsable inscripto queda fuera del canal de agentes. | Media |
| Provincia de Buenos Aires: RN ARBA 38/2019 (leída completa) | Art. 2 inc. 3: el agente cobra solo si el usuario está alcanzado por la RG 4240. **Arts. 15 y 17:** sin agente, el usuario es responsable sustituto e ingresa de forma directa, sobre la factura del prestador. No excluye expresamente a los responsables inscriptos. Alícuota 2 % (secundaria). Solo prestadores del "Listado de Prestadores". | Riesgo de deber directo; no encontré el listado. | Media |
| Córdoba, Santa Fe, Neuquén | Córdoba 3 % (Gritti, 2023); Res. SIP 3/2026 vía KPMG, no leída. Santa Fe: RG API 30/2025, 3 % audiovisual y 4,5 % resto, desde 2025-07-01 (prensa). Neuquén 4 % (Gritti, 2023). | Si alcanzan a empresas: no determinado. | Baja |

Hay cuestionamientos por falta de nexo territorial (Gritti, 2023; iProfesional). No encontré fuente sobre las demás jurisdicciones.

## 4. Cambios (BCRA, texto ordenado al 2026-11-26, leído; clase P)

| Norma | Qué dice | Aplicación | Certeza |
|---|---|---|---|
| Punto 3.2 y Sección 13 | 13.1: documentación que avale el servicio, deuda comercial pagable desde el vencimiento, "Relevamiento de activos y pasivos externos" si corresponde, y validación en el sistema online del BCRA. 13.2.5: contraparte no vinculada, pago desde la prestación o devengamiento. 13.2.6: contraparte vinculada, 90 días corridos. | AWS, Microsoft, Google, OpenAI, Anthropic y GitHub, como proveedores no vinculados, se pagan sin conformidad previa. | Alta |
| Punto 3.16 | Persona jurídica: conformidad previa si figura en la base de facturas apócrifas de ARCA; declaración jurada de activos externos líquidos hasta USD 100.000; compromiso de 90 días de no operar títulos con liquidación en dólares; declaración sobre el grupo económico. 3.16.3.5 ii) exceptúa los consumos con tarjeta de crédito. | Las empresas pueden acceder al mercado de cambios si cumplen las declaraciones. Pagar con tarjeta evita esas declaraciones (lectura propia). | Alta |

## 5. Quién factura (clase P)

| Proveedor | Entidad | Fuente | Certeza |
|---|---|---|---|
| AWS | Argentina no figura en la tabla de "seller of record": "For all other countries" corresponde a Amazon Web Services, Inc. (EE. UU.). Amazon Web Service Argentina S.R.L. figura en la lista de entidades de marketing. | docs.aws.amazon.com (leído) | Alta |
| OpenAI | OpenAI OpCo, LLC para clientes fuera del EEE y Suiza | Services Agreement (leído) | Alta |
| Anthropic | Anthropic, PBC fuera del EEE, Suiza y Reino Unido | Commercial Terms (leído) | Alta |
| Microsoft | Para las Américas, Microsoft Corporation (resumen de buscador de la documentación de facturas del Microsoft Customer Agreement) | No leído | Media |
| Google Cloud | La página de IVA no trae Argentina | Leído | Sin evidencia |
| GitHub | No identificada; los términos generales permiten retener con recibo oficial | Resumen de buscador | Baja |

Ninguno factura IVA argentino: el IVA es autoliquidado (punto 1).

## 6. Cobro en dólares y Factura de Crédito Electrónica (clase P)

- **DNU 70/2023, arts. 250 y 251 (texto original, leído).** CCyC art. 765: "El deudor solo se libera si entrega las cantidades comprometidas en la moneda pactada" y "Los jueces no pueden modificar la forma de pago o la moneda pactada". Art. 766: debe entregar "la cantidad correspondiente de la especie designada". Marval (2024-01-18) lee que rige para contratos desde 2023-12-29 y que los anteriores conservan la facultad de pagar en pesos salvo pacto expreso. **Vigencia a 2026-12:** fuentes secundarias dicen que el Senado lo rechazó y que Diputados no lo trató; no lo verifiqué. **Jurisprudencia:** no hallé sentencia posterior al DNU con carátula verificada; las de la Cámara Comercial que aparecen son anteriores y divergen.
- **Cláusulas de ajuste:** no se leyó la Ley 23.928. Queda como supuesto.
- **FCE MiPyME (argentina.gob.ar, resumen leído):** obligatoria si el emisor es MiPyME y el receptor es empresa grande, con ambos domicilios en el país y CBU registrado; entre MiPyMEs es optativa salvo adhesión. Monto mínimo $5.549.862 desde 2026-04-14. Plazo de respuesta: 21 días corridos hasta 2027-10-31 (Res. 424/2026). Sin respuesta, queda aceptada y es título ejecutivo. No verifiqué si se emite en dólares.

## Qué se puede afirmar al cotizar
1. AWS, OpenAI y Anthropic contratan con entidades de EE. UU.; no habrá factura argentina con IVA.
2. El IVA de 21 % se autoliquida, se ingresa en 10 días hábiles y se computa al mes siguiente: neutro con ventas gravadas.
3. La RG 4240 no alcanza a un responsable inscripto. La percepción de 30 % de la RG 5617 sobre pagos con tarjeta es anticipo de Ganancias, no costo definitivo.
4. Los pagos a estos proveedores no necesitan conformidad previa del BCRA si se cumplen las declaraciones (punto 4).
5. No hay convenio con EE. UU. ni con Irlanda.
6. Se puede pactar en dólares (art. 765, texto del DNU).

## Supuestos asumidos

| Supuesto | Riesgo si es falso | Qué lo invalidaría |
|---|---|---|
| Nube e IA no están sujetas a retención de Ganancias | 31,5 % de costo, con gross-up de OpenAI y Anthropic | Texto vigente de Ganancias, de su reglamentación o de la RG 739 que las califique como licencia |
| Ingresos Brutos: $0 para un responsable inscripto por el canal de agentes; reservar hasta 4,5 % del gasto externo por deber directo | Costo no recuperable | Lectura de Res. API 30/2025, SIP 3/2026 y el listado de prestadores |
| La percepción de 30 % no aplica a transferencias | Anticipo de caja | Texto de la RG 5617 con "medios equivalentes" |
| Microsoft, Google y GitHub contratan con entidades de EE. UU. | Cambia el tratamiento fiscal | Primera factura o consola de facturación |
| El art. 250 del DNU 70/2023 sigue vigente | Se reabre la pesificación | Rechazo de ambas cámaras |

**Lectura propia, no asesoramiento.**

## Lo que no se pudo verificar
Texto de la Ley de Ganancias t.o. 2019, RG 739 vigente, artículo 5 de la RG 549, páginas de impuestos de Google y GitHub, Res. API 30/2025, Res. SIP 3/2026, alícuotas 2026 de CABA y Buenos Aires, Ley 23.928.
