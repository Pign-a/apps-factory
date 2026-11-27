---
id: F22
tipo: investigacion
tema: auditoria-y-observabilidad
temas_secundarios: [plataforma-microsoft, mercado-argentina]
fecha: 2026-11-27
ronda: 6-brechas
estado: sin-editar
---

# Respaldo de telemetría, licencias de Agent 365 y Work IQ, y privacidad de prompts auditados

> **Nota de método.** "Leído" = la página se abrió con Learn MCP, WebFetch o `pdftotext`. WebFetch devuelve un resumen de un modelo auxiliar, así que las comillas hay que cotejarlas antes de ponerlas ante un cliente. "Búsqueda" = solo resumen de buscador, sin abrir. Fallaron: opentelemetry.io (solo aviso "Moved"), langfuse.com/docs/.../opentelemetry (404), helicone.ai/blog (404), microsoft.com/es-ar/.../copilot-studio (503). El PDF de la AEPD y el de la AAIP se leyeron con `pdftotext`. No se leyó: precio de Application Insights, el LICENSE de LangSmith, el listado AAIP de países adecuados, ni las Estándares RIPD completas.

## Pregunta
(1) Qué backend de telemetría sirve para auditar cada llamada de agentes. (2) Qué cuestan y requieren Agent 365 y Work IQ, y qué pasa en Argentina. (3) Qué exige la normativa argentina al guardar prompts, y qué prácticas se recomiendan.

## Hallazgos

### 1. Telemetría

**H1. OpenTelemetry GenAI sigue en Development.**
- **Estado:** confirmado-primaria (estado y mudanza); fecha de la mudanza confirmado-secundaria.
- **Fragmento:** README gen-ai: "Status: Development". Learn: "The OpenTelemetry GenAI semantic conventions have Development status and might change in future releases."
- **Dato adicional:** las convenciones se mudaron al repo `open-telemetry/semantic-conventions-genai`. Ese repo no tiene releases listados y su "Schema URL" dice "TODO" (WebFetch). La fecha "v1.42.0, 2026-06-12" sale solo de resúmenes de búsqueda.
- **Fuente:** raw.githubusercontent.com/open-telemetry/semantic-conventions-genai/main/docs/gen-ai/README.md; learn.microsoft.com/en-us/azure/foundry/observability/concepts/trace-agent-concept.
- **Clase:** P. **Calidad:** RS, descripción de estado.
- **Implicancia:** mantener la capa propia de atributos. Microsoft, con Cisco Outshift, agrega convenciones multiagente (`invoke_agent`, `plan`, `execute_tool`, memoria), así que Foundry ya depende de ellas.

**H2. Microsoft Foundry.**
- **Estado:** confirmado-primaria. **Clase:** P. **Calidad:** RS, vendor sobre su producto.
- Tracing GA para agentes prompt, hosted y externos; los workflows están en preview.
- Captura entradas, salidas, herramientas, tokens y latencia. Las trazas se guardan en Application Insights. Hay evaluación basada en trazas (spans `invoke_agent`) y evaluación continua.
- Aceptan agentes externos por OTel (`gen_ai.agent.id`), así que no obliga a usar modelos de Azure.
- Trazas del servidor: "out-of-the-box traces for the past 90 days". La retención posterior sigue la configuración de Application Insights.
- Residencia: la define el recurso conectado. No verifiqué regiones cercanas a Argentina.
- Contenido sensible (`gen_ai.input.messages`, `output.messages`, etc.): tabla `AppGenAIContent` con deny-by-default y rol Privileged Monitoring Data Reader. Es preview. Desde 2026-09-30 los valores dejan de ir a las tablas viejas; el opt-out termina el 2027-09-30.
- Inmutabilidad: "Azure Monitor is an append-only data platform, but it includes provisions to delete data". El lock "can be removed". Para algo a prueba de manipulación, Microsoft recomienda exportar a almacenamiento inmutable.
- Costo: se paga Application Insights por volumen. El precio no se leyó.
- **Implicancia:** sirve para clientes Azure. El registro inmutable hay que armarlo aparte.

**H3. Langfuse.**
- **Estado:** confirmado-primaria (licencia, precios, adquisición, borrado); seguridad confirmado-primaria como autodeclaración del vendor. **Clase:** P. **Calidad:** RS.
- **Adquisición:** ClickHouse, anunciada 2026-01-16. Fragmento: "There are no planned changes to licensing." y "Self-hosting is a first-class path."
- **Licencia:** MIT, salvo los directorios `ee/` (LICENSE de GitHub). Funciones EE con clave: Organization Creators, Instance Management API, UI Customization.
- **Autoalojamiento:** Web, Worker, PostgreSQL, ClickHouse, Redis/Valkey, S3/Blob. Despliega en Kubernetes (Helm), AWS, Azure o GCP, y puede correr air-gapped.
- **Cloud (lista):**

| Plan | USD/mes | Acceso a datos |
|---|---|---|
| Hobby | 0 | 30 días |
| Core | 29 | 90 días |
| Pro | 199 | 3 años, con gestión de retención |
| Enterprise | 2.499 | 3 años |

Unidades adicionales: USD 8 por 100 mil. Regiones: EE.UU., UE o Japón; la región HIPAA de EE.UU. es solo Enterprise.
- **Seguridad:** SOC2 Type 2, ISO27001, GDPR con DPA (autodeclarado).
- **Inmutabilidad: no tiene.** Existe `DELETE /api/public/traces` y retención automática por días. El borrado no alcanza datos copiados a datasets.
- **Masking:** del lado del cliente, o en un OTel Collector. Este último queda dentro del límite de confianza.
- **Implicancia:** buen núcleo autoalojable. La inmutabilidad se resuelve afuera.

**H4. Arize Phoenix y AX.**
- **Estado:** confirmado-primaria para licencia y precios; no se leyó el LICENSE de GitHub. **Clase:** P. **Calidad:** RS.
- Phoenix: Elastic License 2.0. Fragmento: self-hosting gratis y sin funciones bloqueadas.
- ELv2 no es una licencia aprobada por OSI. Eso lo tomé de una comparación de Langfuse (competidor); el dato es de dominio común, pero no lo leí en una fuente neutral.
- AX Free: 15 días. AX Pro: USD 50/mes, 30 días. Enterprise: autoalojado, custom. Regiones: EE.UU., UE o Canadá.
- No fue adquirida (HackerNoon, confirmado-secundaria).

**H5. LangSmith.**
- **Estado:** confirmado-primaria (precios y retención). Licencia del código no verificada. **Clase:** P. **Calidad:** RS.
- Developer: USD 0. Plus: USD 39 por asiento. Enterprise: custom y única vía autoalojada.
- Retención base: 14 días. Extendida: 180 días en cloud; 400 días en BYOC o autoalojado. Regiones: EE.UU. o UE.
- Aparece una baja de 400 a 180 días desde 2026-09-14. Solo la vi en un resumen de búsqueda. La página leída dice que las trazas previas "keep the retention they had when ingested".
- **Implicancia:** atado al ecosistema LangChain y con autoalojamiento solo por contrato.

**H6. Helicone: descartar.**
- **Estado:** confirmado-primaria. Fue adquirida por Mintlify el 2026-03-03. Fragmento: "Helicone will continue operating in maintenance mode."
- No hay compromiso de código abierto ni de autoalojamiento.
- **Clase:** P.

**Otros (sin-evidencia hoy).** No investigué Braintrust, Datadog LLM Observability, W&B Weave, Opik (HackerNoon dice solo que Comet no fue adquirida), OpenLIT ni Traceloop.

**Tabla comparativa**

| | Foundry + App Insights | Langfuse autoalojado | Langfuse Cloud | Phoenix / AX | LangSmith | Helicone |
|---|---|---|---|---|---|---|
| Licencia | Servicio propietario | MIT (excepto `ee/`) | Servicio sobre MIT | Phoenix ELv2; AX propietario | Propietario | Sin dato |
| Autoalojable | No | Sí | No | Phoenix sí; AX solo Enterprise | Solo Enterprise | Sin dato |
| Retención | La del recurso (90 días en portal) | La que se configure | 30 días a 3 años según plan | AX 15-30 días | 14 o 180 días | n/a |
| Inmutabilidad | Append-only con purge; exportar a blob inmutable | No nativa | No nativa | No evidencia | No evidencia | n/a |
| Multimodelo | Sí, vía OTel | Sí (la página de masking menciona OTLP) | Idem | Sí (sin leer) | Sí (sin leer) | n/a |
| Residencia | Región del recurso | Libre | EE.UU., UE, Japón | EE.UU., UE, CA (AX) | EE.UU., UE | n/a |
| Costo lista | App Insights por volumen | Infra propia | Desde USD 29/mes | Phoenix USD 0; AX Pro USD 50 | Plus USD 39/asiento | n/a |
| Riesgo corporativo | Preview en partes | ClickHouse (MIT, sin cambios planeados) | Idem | Phoenix independiente; cambio de licencia no hallado | Sin dato | Mantenimiento |

### 2. Licencias

**H7. Agent 365.**
- **Estado:** confirmado-primaria. **Clase:** P. **Calidad:** RS, vendor.
- GA 2026-05-01, "for the Commercial segment on a per user basis".
- Lista: USD 15 por usuario/mes (suelto), USD 99 (E7, que lo incluye) y USD 90,45 (E7 sin Teams). Pago anual y compromiso anual.
- Los agentes no se licencian: "Agents do not require their own licenses." Sí necesitan licencia los usuarios que delegan su acceso a agentes (OBO) y "the owner, sponsor or the manager of agents with own access".
- Requisitos: E5; o E3 más Defender Suite y Purview Suite; o Business Premium más suites para SMB. "You can only license Agent 365 for users who meet the required prerequisites." Learn agrega que al menos un usuario con licencia habilita el servicio.
- Hay capacidades "core" sin licencia (registro de agentes, Entra Agent ID, auditoría Purview, costos de agentes de Microsoft) y "premium" con licencia (visibilidad de agentes de terceros, DLP, Conditional Access para agentes, etc.). Entra Agent ID está disponible para todos los clientes Entra.
- **Implicancia:** presupuestar una licencia por cada responsable o patrocinador de agente, y que el cliente ya tenga E5 o E3 más suites. Para un cliente mediano, el prerequisito pesa más que los USD 15.

**H8. Argentina y moneda para Agent 365.**
- **Estado:** parcial.
- La página es-ar (leída) muestra solo USD 15, 99 y 90,45, y dice "El precio no incluye impuestos." No muestra pesos.
- Esa página indica que, "para evitar que se te cobre el nuevo impuesto sobre transacciones con tarjeta de crédito", se puede "comprar a través de uno de nuestros asociados locales".
- Esto conecta con ARG-006. No hay lista de países ni de CSP argentinos con Agent 365 habilitado.
- No se verificó qué entidad factura ni en qué moneda.
- Los términos de licencia lo muestran en CSP, EA/EAS y MCA (búsqueda).

**H9. Work IQ.**
- **Estado:** confirmado-primaria. **Clase:** P. **Calidad:** RS.
- La API tuvo GA el 2026-06-16 (página fechada 2026-06-02). "There is no separate Work IQ API subscription, SKU, or per-user license."
- Se cobra por consumo en Copilot Credits: 0,1 crédito por llamada de herramienta, y variable para Chat y Context. Esta página no da el precio por crédito.
- Para usuarios con Copilot (Premium), Work IQ viene en las experiencias de Microsoft. Los agentes propios o de terceros pagan consumo. Sin licencia Copilot, se paga por uso.
- Autenticación solo delegada: "Application-only authentication isn't supported." Cada llamada corre como un usuario del tenant.
- Los créditos son un pool compartido con Cowork y Copilot Studio. Las políticas limitan, no reservan.
- La facturación se conecta a una suscripción Azure.
- No hay mención de regiones. Moneda y disponibilidad en Argentina: sin evidencia.
- **Implicancia:** un agente sobre Work IQ necesita un usuario real del tenant. Los topes de gasto no garantizan cupo.

### 3. Privacidad

**H10. Ley 25.326, artículos leídos.**
- **Estado:** confirmado-primaria (WebFetch sobre argentina.gob.ar/normativa). **Clase:** P. **Calidad:** RS, norma vigente. La reforma podría cambiarla.
- Art. 4.1: datos "ciertos, adecuados, pertinentes y no excesivos". Art. 4.7: destrucción "cuando hayan dejado de ser necesarios o pertinentes".
- Art. 5.1: consentimiento "libre, expreso e informado". Art. 9.1: seguridad y confidencialidad. Art. 10.1: secreto, incluso tras terminar la relación.
- Art. 12.1: prohibida la transferencia a países sin protección adecuada. Art. 14 y 16: acceso, rectificación y supresión (cinco días hábiles, art. 16.2).
- **Implicancia:** no hay plazo numérico de retención. Se fija por finalidad y se documenta. La nube fuera de Argentina es transferencia internacional.

**H11. Guía AAIP para IA responsable.**
- **Estado:** confirmado-primaria. Dice "Versión preliminar"; el PDF tiene metadatos de 2024-09. No confirmé si hay versión final. Tampoco es vinculante (Diario Judicial, búsqueda: "no contempla sanciones directas").
- **Clase:** P. **Calidad:** RS, prescripción.
- Recomienda minimización, cifrado, control de acceso, anonimización y seudonimización, monitoreo y auditoría, y protocolo de conservación y destrucción.
- Fragmentos: "debe poder establecerse el plazo de conservación de los datos que se van a recolectar". Y: "es importante establecer la exclusión total de datos sensibles innecesarios."
- Pide evaluación de impacto desde el diseño y "trazabilidad y auditabilidad". Con terceros, entender su trazabilidad antes de contratar; el prestador devuelve o elimina los datos al terminar.
- Advierte riesgo de reidentificación de datos "anónimos". Remite a la Res. AAIP 47/2018 de medidas de seguridad (no leída).
- **Implicancia:** auditabilidad y minimización son pedidos a la vez, y hay que diseñarlos juntos.

**H12. AEPD, IA agéntica (V1.2, febrero 2026).**
- **Estado:** confirmado-primaria. Es un organismo español reconocido, no norma argentina. **Clase:** P. **Calidad:** RS, prescripción.
- Los logs son a la vez medida de protección (auditabilidad, trazabilidad) y riesgo (hipervigilancia, brechas, uso para otras finalidades).
- Los prompts de personas físicas "podrían ser objeto de una petición de derecho de acceso". Un LLM como servicio externo aumenta el riesgo de perfilado y de brechas.
- Los logs deben permitir ejercer derechos desde el diseño. Debe evitarse la "memoria por defecto" de datos innecesarios.
- **Implicancia:** el registro de auditoría es base de datos personales y debe poder atenderse un pedido de acceso o supresión.

**H13. Reforma y estándares iberoamericanos.**
- **Estado:** parcial. **Clase:** P. **Calidad:** RD.
- La reforma, expediente 3397-D-2026 (presentado 2026-07-16), no es ley (Allende, confirmado-secundaria). No dice nada de IA en el texto leído.
- La RIPD aprobó el 2026-11-12 los "Estándares iberoamericanos sobre el uso de datos personales en sistemas de IA" (nota de la AEPD). Cubre IA generativa y agéntica. No leí el documento ni verifiqué si la AAIP participa.

**H14. Prácticas de enmascarado y acceso en los productos.**
- **Estado:** confirmado-primaria. **Clase:** P. **Calidad:** RS.
- Foundry: "Redact sensitive content" antes de la telemetría, tabla protegida con RBAC y PIM para acceso temporal.
- Langfuse: función `mask` en el SDK o masking central en un Collector.
- No encontré fuente argentina que regule el enmascarado de prompts.

## Lo que no se pudo verificar
- Precio por Copilot Credit; precio de Application Insights.
- Disponibilidad de Agent 365 y Work IQ en Argentina y entidad que factura.
- Licencia del código de LangSmith; estado de licencia y adquisición de Braintrust, Datadog, Weave, Opik, OpenLIT y Traceloop.
- Lista AAIP de países adecuados; si EE.UU. es "adecuado" (La Gaceta, búsqueda: requeriría ley); registro de la base ante la AAIP (art. 21).
- Si el cambio de retención de LangSmith (400 a 180 días) aplica a todos los planes.
- Si Langfuse acepta OTLP completo: la página de OTel dio 404.

## Hipótesis a probar
- **Recomendación provisional (sujeta a cambio).** Emitir OTel GenAI detrás de la capa propia de atributos hacia un OTel Collector. En el Collector: enmascarar PII y tokenizar identificadores. Dos destinos:
1. Análisis y costos en Langfuse autoalojado (MIT, en el tenant del cliente). Para clientes Azure, Foundry con Application Insights como alternativa o adaptador.
2. Registro inmutable fuera del backend, en almacenamiento WORM (blob con política de inmutabilidad o equivalente), porque ni Langfuse ni Foundry lo dan solos.
- Guardar el prompt crudo cifrado con clave por cliente o por titular, para cumplir supresión borrando la clave (crypto-shredding). Es inferencia propia, no una práctica leída en fuentes. Sería a probar con un contador y un abogado.
- Qué cambiaría la recomendación: un cambio de licencia en Langfuse tras la adquisición, que Foundry salga de preview en contenido sensible, o que la AAIP publique una guía final con retención numérica.
- Presupuestar licencias de Agent 365 solo cuando el cliente ya tenga E5 o E3 más suites. Confirmar moneda y facturación con un CSP local y con un contador.
