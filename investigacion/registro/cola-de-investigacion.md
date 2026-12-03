# Cola de investigación

Lo que queda abierto y cómo se trata. **Nada se valida contra personas** (ver [../PROTOCOLO.md](../PROTOCOLO.md), sección 10): todo se resuelve leyendo la fuente primaria, midiendo en la propia fábrica o asumiendo el supuesto con su riesgo.

## A. Se resuelve leyendo fuentes primarias (ronda 12)

Ronda 12 hecha el 2026-12-03 (ver [rondas.md](rondas.md)). Quedan estos remanentes, todos leíbles:

- [x] Tributario de la nube y la IA: leídos IVA, RG 4240, RG 5617, BCRA y términos. **Queda:** texto vigente de la Ley de Ganancias (retención a beneficiarios del exterior), RG 739 vigente, art. 5 de la RG 549, Ingresos Brutos de Córdoba, Santa Fe y Neuquén (Res. API 30/2025, SIP 3/2026), listado de prestadores de ARBA, Ley 23.928 y vigencia del DNU 70/2023 (ARG-014 a ARG-017).
- [x] ARCA: manual v4.8 leído. **Queda:** fecha oficial de rechazo (solo prensa) y vigencia de los certificados de producción (se mide con un certificado emitido); Factura de Crédito Electrónica en dólares (INT-007, INT-009, ARG-016).
- [x] Laboral y contratación del FDE: Ley 27.802, RIFL, monotributo y Sysarmy leídos. **Queda:** tablas de Michael Page, Hays y Randstad, Decreto 1228/2026 en texto de norma, escala oficial del convenio, jurisprudencia de primacía de la realidad, alícuota de ART (FDE-008 a FDE-010).
- [x] Propiedad intelectual, contratos y datos: leídos. **Queda:** Product Terms de Microsoft, respuestas de la FAQ de HashiCorp, proyecto 1013-D-2024, Disposición 1/2024 y RG 1058/2025 (LEG-006 a LEG-011).
- [x] Programas de proveedores: guía FY26 leída. **Queda:** tabla FY27 de Frontier Accelerate para especializados, países elegibles de ECIF y Cloud Accelerate Factory, montos de AWS y Google, GA de Agent Framework en .NET (MSF-016 a MSF-018).
- [x] APIs de ERP: leídas. **Queda:** el PDF de TangoDeltaApi y los términos on-premise vigentes de SAP (INT-008).
- [x] Sectores regulados: leídos BCRA, CNV y salud. **Queda:** SSN (sin norma específica hallada) y CNV para ALyC (LEG-010).
- [x] Fuentes originales de MIT, Gartner, McKinsey, BID y PwC: MIT leído en reproducción; Gartner, McKinsey, BID y PwC Argentina siguen vía medio (ECO-030 a ECO-032).

## B. Se resuelve midiendo en la propia fábrica

Pruebas internas con el conjunto propio de evaluación y tareas que armamos nosotros:

- [ ] Costo por tarea y por entrega: tokens por tipo, intentos descartados, minutos de revisión, tasa de aceptación sin cambios, varianza entre corridas y costo por cambio aceptado de cada configuración (agente único, paralelo, grupo).
- [ ] Tasa de violación de cada regla crítica antes y después de compactar, con una regla señuelo, y si un recordatorio periódico o un revisor LLM mejoran algo sobre una regla programada.
- [ ] Reglas deterministas sobre acciones que cambian estado en tareas de código, y su costo de utilidad.
- [ ] Tamaño de sesión a partir del cual conviene reiniciar y recargar las reglas.
- [ ] Voseo, citas de normas y organismos, extracción de comprobantes con validadores deterministas, redacción con revisión ciega y latencia y cuota reales desde Buenos Aires.
- [ ] Qué diseño de pantalla de aprobación funciona, y si el analista de auditoría inventa cifras en preguntas simples.
- [ ] Si OpenTofu, Pulumi y CloudFormation rechazan un plan guardado obsoleto.
- [ ] Umbrales de adopción a 30, 60 y 90 días con proyectos internos instrumentados.
- [ ] Horas humanas por entrega, desvío entre cotizado y real, y horas de mantenimiento por app.

## C. Supuestos asumidos (sin evidencia posible antes de decidir)

Cada uno con su riesgo si es falso. Se registran en el registro de hallazgos con estado `supuesto-asumido`.

| Supuesto | Riesgo si es falso | Qué lo invalidaría |
|---|---|---|
| Una mediana argentina paga USD 5 mil a 10 mil por un sprint de descubrimiento | El precio de entrada no cierra y hay que bajarlo o regalar el sprint | No encontrar ofertas comparables publicadas ni precios de lista por debajo de ese rango |
| Un sprint de 1 a 2 semanas produce un prototipo útil | La oferta de entrada no se puede entregar | Que el conjunto de evaluación propio muestre que el prototipo no alcanza en ese plazo |
| La conversión de descubrimiento a proyecto es suficiente | La firma gasta horas no cobradas sin retorno | Dato publicado que muestre una conversión baja |
| Un FDE sostiene de 1 a 5 clientes | Sobrecarga y pérdida de calidad | Medición propia de horas por cliente |
| Los incentivos de Microsoft cubren parte del prototipo en Argentina | El costo recae entero en el precio | Documentación oficial que los excluya del país |
| Los canales de partners generan más clientes que la venta directa | Captación más lenta y cara | Ausencia de programas con puerta publicada |
| Cobrar con ajuste o en dólares es aceptable para el cliente | Pérdida de margen por inflación o de cierre de ventas | Normas que impidan o encarezcan el cobro en dólares |

## D. Documentación pendiente

- [ ] Actualizar el documento interactivo con las rondas 8 a 12 (el documento publicado llega hasta la ronda 7).
- [ ] Referencia de estilo de Microsoft: sin identificar.
