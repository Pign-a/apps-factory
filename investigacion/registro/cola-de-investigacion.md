# Cola de investigación

Lo que queda abierto y cómo se trata. **Nada se valida contra personas** (ver [../PROTOCOLO.md](../PROTOCOLO.md), sección 10): todo se resuelve leyendo la fuente primaria, midiendo en la propia fábrica o asumiendo el supuesto con su riesgo.

## A. Se resuelve leyendo fuentes primarias (ronda 12)

- [ ] **Tributario de la nube y la IA contratadas desde el exterior** por un responsable inscripto: IVA (Ley de IVA y RG 4240), percepción de la RG 5617, Ganancias, retenciones a beneficiarios del exterior, Ingresos Brutos por jurisdicción, y qué entidad factura cada proveedor (documentación de facturación de AWS, Google, Microsoft, OpenAI y Anthropic para Argentina).
- [ ] **ARCA:** fecha oficial de rechazo de comprobantes sin la condición de IVA del receptor y la norma que la dispone, vigencia de los certificados de producción, y Factura de Crédito Electrónica MiPyME.
- [ ] **Laboral y contratación de un FDE:** Ley de Contrato de Trabajo (arts. 14, 23 y 27), reforma laboral de 2026, monotributo, régimen de incentivo a nuevas relaciones laborales, exportación de servicios y costo empleador, con los textos y los índices oficiales; bandas salariales en los informes originales de Sysarmy, Michael Page, Hays y Randstad.
- [ ] **Propiedad intelectual, contratos y datos:** Ley 11.723 y reglas de registro de software de la DNDA, Disposición 60/2016 y Resolución 198/2023 de la AAIP, Ley 25.326 (supresión y destrucción), Código Civil y Comercial art. 328 frente a la destrucción de datos al retirar una app, Ley 25.506 de firma digital, términos completos de los proveedores de modelos (Product Terms de Microsoft, Service Terms de OpenAI, lista de servicios indemnizados de Google) y la FAQ completa de BUSL de HashiCorp.
- [ ] **Programas de proveedores:** Guía de Incentivos FY27 y documentación de Partner Center y de Microsoft Learn sobre Frontier Accelerate, ECIF y Cloud Accelerate Factory; programas de AWS y Google; asientos de colaboradores externos y de cuentas técnicas en GitHub; estado GA del Toolbox de Foundry, del Agent Framework y de Entra Agent ID.
- [ ] **APIs de ERP:** documentación pública de Tango Gestión, SAP Business One (licencias del Service Layer), Softland y Bejerman.
- [ ] **Sectores regulados:** normas de la SSN, la CNV y el BCRA aplicables a un cliente de seguros, mercado de capitales o financiero, y a un cliente de salud.
- [ ] **Fuentes que no se pudieron abrir** (informes originales de MIT, Gartner, McKinsey y BID, PwC de Argentina, Humlum y Vestergaard, Gartner TIME): buscar espejos, versiones en repositorios abiertos y medios que citen textual; lo que no se logre queda "vía medio".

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

- [ ] Actualizar el documento interactivo con las rondas 8 a 12.
- [ ] Referencia de estilo de Microsoft: sin identificar.
