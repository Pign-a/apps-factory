---
id: F24
tipo: investigacion
tema: legal-y-contractual
temas_secundarios: [mercado-argentina, plataforma-microsoft]
fecha: 2026-11-27
ronda: 6-brechas
estado: sin-editar
---

# Cuestiones legales y contractuales de vender software escrito por agentes de IA

> **No es asesoramiento legal. Cada punto marca "Abogado:" con lo que debe confirmar un abogado argentino.**
> Nota de método: LEÍDO hoy (se abrió la página o el PDF): Copyright Office Parte 2 (PDF), docket SCOTUS 25-449, Ley 11.723 (copia de WIPO Lex), Ley 25.326 (argentina.gob.ar), página AAIP de transferencias, guía AAIP de IA (PDF), BCRA texto ordenado de tecnología (PDF), Anthropic Commercial Terms, página de retención de Anthropic, Servicios Agreement de OpenAI, Google Cloud Service Specific Terms (solo los primeros 100.000 de 144.058 caracteres), Microsoft Learn (CCC, privacidad de datos, GDAP), Morgan Lewis, Clifford Chance, artículos 2, 4 y 50 del AI Act (artificialintelligenceact.eu), Orrick, Gibson Dunn. Los fragmentos y resúmenes de la herramienta de lectura los produce un modelo auxiliar: cotejar antes de citar a un cliente. FALLARON: Disposición 60-E/2016 (500 y 503), Proyecto 1013-D-2024 (403), HSF sobre Reino Unido (403), NCSC (PDF ilegible, solo metadatos), lista de servicios indemnizados de Google (contenido truncado). Todo lo marcado "snippet" salió de resúmenes de buscador y NO cuenta como leído.

## Pregunta
Qué hay que preguntarle a un abogado antes de vender software construido principalmente por agentes de IA, con infraestructura repartida entre nuestro tenant y el del cliente.

## Hallazgos

**LEG-01. Ley argentina: la ley no habla de IA.**
- Afirmación: la Ley 11.723 protege "los programas de computación fuente y objeto" (art. 1). El art. 4(d) atribuye al empleador los programas hechos por dependientes contratados para eso, "salvo estipulación en contrario". Plazo: vida del autor más 70 años (art. 5). Cesión total o parcial (art. 51); el texto leído dice que la cesión debe inscribirse en el Registro Nacional de Propiedad Intelectual para tener validez (art. 53).
- Sin evidencia oficial sobre autoría de obras generadas por IA ni sobre criterio de la DNDA para registrarlas. Una columna de opinión dice que la ley no la menciona (snippet). El proyecto "Ley Turing" (1013-D-2024) excluiría de propiedad intelectual lo producido por IA: no se pudo leer (403) y no consta que sea ley.
- Estado: parcial. Fuente: wipo.int/wipolex/edocs/lexdocs/laws/en/ar/ar012en.pdf. Clase P. Calidad RS (norma, consolidada hasta 2020 según snippet).
- Implicancia: el art. 4(d) regula empleados humanos; no cubre a un agente. Habrá que asegurar por contrato los derechos sobre lo que humanos aportan y cederlos al cliente por escrito.
- Abogado: ¿hay autor y obra cuando el código lo genera un agente y lo dirige/revisa un ingeniero? ¿Qué cesión escrita e inscripción hacen falta frente al cliente? ¿El empleado-supervisor de agentes entra en el art. 4(d)? ¿Cómo está hoy el proyecto 1013-D-2024?

**LEG-02. EE. UU.: prompts solos no alcanzan.**
- Copyright Office, Parte 2 (2025-01-29): "prompts alone do not provide sufficient human control to make users of an AI system the authors of the output". Sí protege lo que un humano determina (obra humana perceptible, arreglo o modificación creativa). La Oficina concluye que los outputs pueden protegerse "in whole or in part" cuando la IA es una herramienta. Corte Suprema denegó certiorari en Thaler v. Perlmutter el 2026-03-02 (docket leído); queda firme el requisito de autoría humana.
- Estado: confirmado-primaria. Fuente: copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf; supremecourt.gov/docket/docketfiles/html/public/25-449.html. Clase P. RS, prescripción del organismo (no vinculante para Argentina).
- Implicancia: no prometer al cliente titularidad exclusiva sobre código puramente generado; el aporte humano documentado (diseño, revisión, modificación) pesa.
- Abogado: ¿cuánto peso tiene doctrina de EE. UU. en Argentina? ¿Qué registro del aporte humano conviene llevar?

**LEG-03. UE y Reino Unido (solo snippets, no leídos).**
- Estudio del Parlamento Europeo de 2025-07-09: los outputs totalmente generados por IA no alcanzan por defecto la "creación intelectual propia"; resolución del Parlamento del 2026-03-10 (460 a favor). Reino Unido: informe del 2026-03-18 propone derogar la protección de obras generadas por computadora (CDPA s.9(3)); decisión final pendiente a julio de 2026.
- Estado: confirmado-secundaria. Clase P. RD. Sin cobertura de China, Japón ni Brasil.

**LEG-04. Prácticas contractuales de cesión (blogs y plantillas, snippets).**
- Se reitera: ceder los entregables a medida, retener el código preexistente y licenciar lo retenido, excluir componentes de terceros y open source, fijar cuándo opera la cesión (creación, pago o aceptación), inventario de open source. Saul Ewing advierte que no se puede asumir exclusividad sobre outputs puramente de IA.
- Estado: confirmado-secundaria. Clase S/P. RD (blogs de estudios y plantillas).
- Abogado: redacción de cesión, licencia de preexistentes, política de open source y copyleft en código generado.

**LEG-05. Términos de los proveedores de modelos (leídos 2026-11-27).**
- Anthropic, Commercial Terms (vigente 2025-06-17; el snippet advierte que hay versiones mezcladas en caché): el cliente es titular de los Outputs y Anthropic le cede sus derechos "if any"; no entrena con Customer Content. Indemnidad (K.1): defiende por reclamos de que el uso pago o los Outputs violan propiedad intelectual de terceros. Excluye modificaciones a Outputs, combinaciones, Inputs del cliente, uso que sabía o debía saber infractor (K.3). No se puede construir un producto competidor ni revender sin aprobación (D.4); los Outputs deben verificarse (D.3). Retención (página de datos): el contenido de conversaciones no se retiene por defecto, salvo los "Covered Models", con 30 días obligatorios; contenido marcado hasta 2 años; ZDR a pedido. Fuentes: anthropic.com/legal/commercial-terms; platform.claude.com/docs/en/build-with-claude/api-and-data-retention.
- OpenAI, Services Agreement (vigente 2026-01-01): el cliente es titular del Output; sin entrenamiento sin acuerdo explícito; borrado en 30 días tras terminar; indemnidad por infracción del servicio (s.13) con exclusiones (combinación, modificaciones, Customer Content, aplicaciones del cliente); la indemnidad de los Service-Specific Terms no está sujeta al tope; tope general de 12 meses de pagos. Los Service Terms de Output no se leyeron (snippet: actualizados 2026-06-12 y 2026-10-16). Fuente: openai.com/policies/services-agreement/.
- Microsoft: el Customer Copyright Commitment está en los Product Terms (no leídos); la página de Learn (actualizada 2026-07-13) condiciona la cobertura a mitigaciones: metaprompt, informe de pruebas conservado, filtros de material protegido en modo filter y de jailbreak, con exclusión del filtro asíncrono y de modelos externos en Copilot Studio. Datos: prompts y completions no se usan para entrenar sin permiso; revisión humana solo de contenido marcado (privacidad, actualizada 2026-06-05; changelog 2026-11-17). Fuentes: learn.microsoft.com/en-us/azure/foundry/responsible-ai/openai/customer-copyright-commitment y .../data-privacy.
- Google: Service Specific Terms s.20(i): indemniza outputs no modificados de servicios listados con modelos de Google, y el uso de datos de entrenamiento; exclusiones (uso conocido infractor, filtros desactivados, aviso del titular, marcas, datos del cliente sin derechos). s.18: no entrena con Customer Data sin permiso. La lista vigente de servicios indemnizados NO se pudo leer. Fuente: cloud.google.com/terms/service-terms.
- Estado: confirmado-primaria (salvo lo indicado). Clase P. RS (texto contractual de cada proveedor, vigente a hoy).
- Implicancia: las exclusiones por "modificación" y "combinación" coinciden con lo que hacen los agentes de código, así que la cobertura sería parcial. La indemnidad protege al titular de la cuenta; no hay evidencia de que pase al cliente final.
- Abogado: ¿quién debe ser titular de la cuenta del modelo, nosotros o el cliente? ¿Podemos entregar Outputs sin violar la cláusula de reventa/competidor? ¿Cómo trasladamos la indemnidad al cliente (back-to-back)? ¿Aceptan los topes de cada proveedor?

**LEG-06. Garantías, límites de responsabilidad y aceptación.**
- Morgan Lewis (2026-09-21): atar la garantía a especificaciones, criterios de aceptación, herramientas y modelos aprobados, pruebas y supervisión humana; corrección o reejecución como primer remedio; topes generales con topes separados o superiores para categorías de riesgo; exclusiones por inputs, modificaciones y uso fuera de alcance del cliente. Clifford Chance (2026-02-10): topes más altos, cubrir pérdida de datos y multas, salir del "as is", derechos de log y auditoría, suspender o anular al agente en tiempo real. No dan texto de cláusulas. ABA, Baker y Ward and Smith: solo snippets.
- Estado: confirmado-primaria (los dos primeros). Clase S. RD (prescripción de estudios; Clifford Chance describe una tendencia, no una medición).
- Implicancia: el tope de OpenAI es 12 meses de pagos: nuestro tope hacia el cliente puede quedar desalineado con lo que recuperamos aguas arriba.
- Abogado: garantía de conformidad con especificación, aceptación por pruebas, tope y exclusiones, seguro de responsabilidad civil profesional, ley y jurisdicción.

**LEG-07. Datos personales: Ley 25.326 y AAIP.**
- Art. 9 (seguridad) y 10 (confidencialidad). Art. 11: cesión con consentimiento y el cedente "responderá solidaria y conjuntamente". Art. 12: prohibida la transferencia a países sin nivel adecuado (excepciones). Art. 25: el que trata por cuenta de terceros no puede usar los datos para otro fin ni cederlos "ni aun para su conservación"; al terminar debe destruirlos (puede conservar hasta 2 años con seguridad si hay nuevos encargos previsibles). Datos de salud: sensibles (art. 2, 7); art. 8 habilita a establecimientos y profesionales de salud, con secreto profesional. Fuente: argentina.gob.ar/normativa/nacional/ley-25326-64790/texto. Clase P. RS.
- AAIP (página leída): lista de países adecuados incluye UE/EEE, Reino Unido, Suiza, Uruguay, Nueva Zelanda y otros; EE. UU. no figura en la página. Cláusulas modelo de la Disp. 60/2016 y de la Res. 198/2023 (RIPD); contratos distintos del modelo se comunican a la AAIP en 30 días corridos. La Disp. 60/2016 no se pudo leer.
- Guía AAIP de IA (versión preliminar, septiembre de 2024): antes de contratar un prestador, entender trazabilidad, seguridad y facilidades de auditoría; el prestador debe comprometerse a devolver o borrar los datos; recomienda delegado de protección de datos. No es obligatoria.
- Reforma de la Ley 25.326: estado no verificado (nota de Diario Judicial leída es de 2022). Fechas de ratificación del Convenio 108+ contradictorias en snippets.
- Implicancia: el flujo cliente → nuestro tenant → proveedor de modelo en el exterior puede ser transferencia internacional con varios eslabones. Hay que decidir si somos responsable, encargado o ambos, y mapear subencargados.
- Abogado: roles (responsable/encargado/subencargado), qué modelo de cláusulas usar (60/2016 o 198/2023), si la región del modelo (por ejemplo "inference_geo" de Anthropic o geografía de Azure) evita la transferencia, inscripción de bases, y cómo anonimizar antes de enviar al modelo.

**LEG-08. Entidades financieras (BCRA).**
- Texto ordenado "Requisitos mínimos para la gestión y control de los riesgos de tecnología y seguridad de la información", Sección 10 (versión 2a, Com. A 8401, vigencia 2026-02-06 según el PDF): notificar a la SEFYC los servicios críticos con al menos 60 días corridos; la taxonomía incluye IaaS, PaaS, SaaS, "Desarrollo, soporte y mantenimiento" y "Control de acceso a la infraestructura". La notificación incluye ubicaciones, subcontratistas, instrumentos, plan de continuidad. Cambios de naturaleza, ubicación o subcontratación cuentan como nueva tercerización (10.2). El contrato debe fijar como mínimo (10.3.1): derecho de auditoría de la entidad, acceso irrestricto de la SEFYC, confidencialidad, continuidad, borrado de datos al terminar y procedimientos de finalización. Los planes de salida deben considerar "los datos, los programas fuentes y la documentación". La entidad no se libera de responsabilidad (10.3.1). Fuente: bcra.gob.ar/archivos/Pdfs/Texord/t-rmgcti.pdf.
- Estado: confirmado-primaria. Clase P. RS. Discrepancia: el registro (ARG-011) fecha la A 8401 el 2026-02-13; el PDF indica vigencia 2026-02-06, versión 2a, y un snippet menciona la A 8398 y una versión 3a. Corregir en el registro tras verificar.
- Implicancia: cambiar de modelo o de subproveedor puede disparar una nueva notificación de 60 días. Esto es un requisito de diseño, no solo legal.
- Abogado: qué otras normas del BCRA, de la CNV o de seguros aplican; cómo entra un proveedor de IA en "servicios críticos".

**LEG-09. Salud.** Solo se confirmó la Ley 25.326 (LEG-07). Ley 26.529 (historia clínica, titular el paciente), su reforma Ley 26.742 y Decreto 1089/2012 aparecen en snippets; no se leyeron. Ley 27.553 y nube en salud: sin evidencia. Clase P. Abogado: marco aplicable a nube e IA con historias clínicas, y si hace falta consentimiento del paciente.

**LEG-10. Acceso delegado y rescate (step-in).**
- Microsoft GDAP (Learn, ms.date 2026-04-28): el cliente "must explicitly grant" acceso de menor privilegio y acotado en tiempo; el partner ya no recibe Global Admin por defecto. Fuente: learn.microsoft.com/partner-center/customers/gdap-introduction. Es el patrón concreto de acceso delegado de Microsoft; no hay equivalente leído para AWS ni Google.
- Step-in: el Model Services Contract del Reino Unido tiene cláusula 28 y Order Schedule 26; el banco de cláusulas de Australia dice que permite al cliente tomar el control del servicio. Solo snippets; texto de la cláusula no leído. NCSC "Using MSPs to administer your cloud services" (2026-06): no verificable (PDF ilegible). Un snippet dice que los proveedores de nube suelen rechazar auditorías propias del cliente.
- Estado: parcial. Clase S/P. RD (salvo GDAP y BCRA, ver LEG-08, que sí dan un modelo exigible a bancos).
- Abogado: alcance y vigencia del acceso delegado, quién responde por cambios de IaC aplicados por agentes, tope por daño al tenant del cliente, entrega de código fuente/IaC y documentación si dejamos de prestar el servicio (escrow o licencia de rescate), derecho de suspender o revertir cambios del agente.

**LEG-11. Regulación internacional: AI Act.**
- Art. 2(1): alcanza a proveedores que colocan sistemas en la UE "irrespective of" su ubicación y a proveedores y usuarios de terceros países "where the output ... is used in the Union". Omnibus (Reglamento UE 2026/1744 según Orrick, 2026-07-29, que lo da por publicado y en vigor; número no cotejado en EUR-Lex): alto riesgo Anexo III desde 2027-12-02, Anexo I desde 2028-08-02. Art. 50 (transparencia): desde 2026-08-02; marcado del 50(2) con gracia hasta 2026-12-02 para sistemas previos. El art. 4 (alfabetización en IA) aparece "amended" en la página y su texto actual no quedó claro. Fuentes: artificialintelligenceact.eu/article/2, /50, /4; orrick.com (2026-07-29); gibsondunn.com (2026-05-27).
- Estado: confirmado-secundaria en fechas; confirmado-primaria en artículos 2 y 50 (sitio no oficial). Clase P. RS.
- Implicancia: una app que embeba IA y cuyo output se use en la UE puede caer en el alcance. Código ordinario escrito por agentes no sería "sistema de IA" por sí mismo (hipótesis mía, sin fuente). GDPR, Brasil, EE. UU. estatal y otros: no investigados.
- Abogado: ¿somos proveedor, deployer o ninguno? ¿Qué cláusula de exclusión geográfica o de cumplimiento trasladamos al cliente?

## Lo que no se pudo verificar
- Disposición 60-E/2016, proyecto 1013-D-2024 y nota de HSF (errores 500/503/403).
- Lista vigente de servicios indemnizados de Google; Product Terms de Microsoft; Service Terms de OpenAI.
- Informe y fechas del Reino Unido y estudio de la UE: solo snippets. NCSC: ilegible.
- Texto de cláusulas de step-in y de acceso delegado en contratos MSP o de nube; sin plantilla primaria leída.
- Ley 26.529, Decreto 1089/2012, Ley 27.553; criterio de la DNDA sobre IA; estado de la reforma de la Ley 25.326.

## Hipótesis a probar
- Las indemnidades de modelos rinden poco para código modificado y combinado por agentes.
- La cesión al cliente debería prometer "los derechos que existan" y no exclusividad.
- Cambiar de proveedor de modelo en un cliente bancario exige nueva notificación al BCRA.

## Preguntas concretas para un abogado argentino
1. ¿Hay autor y obra en código generado por agentes bajo la Ley 11.723? ¿Qué aporte humano conviene documentar?
2. ¿Qué cesión escrita (y registro) necesita el cliente para tener titularidad oponible? ¿Se puede ceder sin garantizar exclusividad?
3. ¿Cómo redactar la licencia de nuestro código preexistente y de componentes open source o copyleft?
4. ¿Quién debe abrir la cuenta del proveedor de modelos, nosotros o el cliente? ¿Las cláusulas de reventa y de competidor de Anthropic u OpenAI nos limitan?
5. ¿Cómo trasladar al cliente las indemnidades de los proveedores, con sus exclusiones por modificación y combinación?
6. ¿Qué garantía, criterio de aceptación, tope y exclusiones usar para entregables de IA? ¿Alcanza el tope de los proveedores aguas arriba?
7. ¿Somos responsables, encargados o ambos frente a la Ley 25.326? ¿Cómo tratamos al proveedor de modelos como subencargado?
8. ¿Enviar datos del cliente a un modelo en EE. UU. es transferencia internacional? ¿Cláusulas de la Disp. 60/2016 o de la Res. 198/2023, y hay que comunicar a la AAIP?
9. ¿Qué datos pueden pasar por el modelo y cuáles hay que anonimizar o excluir (datos sensibles, de salud)?
10. Si el cliente es banco o fintech: ¿qué notificación de 60 días, qué cláusulas mínimas (auditoría, acceso de la SEFYC, plan de salida con código fuente) y qué pasa al cambiar de modelo?
11. Si el cliente es de salud: ¿qué normas (Ley 26.529, 27.553, jurisdicción local) alcanzan a la nube y la IA?
12. ¿Cómo estructurar el acceso delegado al tenant del cliente, la responsabilidad por cambios hechos por agentes y el derecho de reversión?
13. ¿Qué cláusula de rescate (entrega de código fuente, IaC, documentación, continuidad) conviene si dejamos de prestar el servicio?
14. Si un cliente opera en la UE: ¿nos alcanza el AI Act como proveedor o deployer, y cómo lo limitamos por contrato?

Registro: proponer filas LEG-01 a LEG-11 en registro/hallazgos.md; corregir la fecha de la Com. A 8401 (ARG-011); cola de verificación: Disp. 60/2016, Product Terms de Microsoft, lista de Google, Ley 26.529.
