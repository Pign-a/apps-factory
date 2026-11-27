---
id: F37
tipo: investigacion
tema: auditoria-y-observabilidad
temas_secundarios: [legal-y-contractual, mercado-argentina]
fecha: 2026-11-27
ronda: 9-proceso-completo
estado: sin-editar
---

# Alternativas de telemetría y registro de auditoría inmutable

> **Nota de método.** Todo se leyó hoy con WebFetch (resumen de un modelo auxiliar: cotejar las comillas antes de citarlas a un cliente). Las páginas de Microsoft Learn, AWS, Google Cloud, NIST (PDF con `pdftotext`) y las de producto de cada vendor se abrieron. "Búsqueda" = solo resumen de buscador. Fallaron o no sirvieron: docs.aws.amazon.com (URL de QLDB, 404), pricing de Azure Confidential Ledger (sin cifras: "$-/hour"), azure.microsoft.com ACL en otra URL (404), github.com/Azure/azure-docs (404), docs.openlit.io (404). La página de precios de Datadog se leyó por tramos. No se leyó la política de residencia de Datadog, Braintrust ni Weave.

## Pregunta
(1) Qué alternativas de telemetría de LLM hay además de Langfuse, Foundry, Phoenix y LangSmith. (2) Cómo armar un registro de auditoría a prueba de manipulación, barato y compatible con la Ley 25.326.

## Hallazgos

### Frente 1: telemetría (clase P, calidad RS salvo lo marcado)
Estado general: confirmado-primaria (página oficial del vendor, que describe su propio producto). Precios de lista en USD, sin impuestos.

| | Licencia / autoalojable | Retención | OTel GenAI | Precio de lista | Riesgo 2026 | Residencia |
|---|---|---|---|---|---|---|
| **Braintrust** | Sin licencia de código en lo leído. Data plane en la nube del cliente (Terraform AWS, GCP, Azure); control plane en Braintrust. La página de precios lo ata a Enterprise | Starter 14 d; Pro 30 d (+USD 0,50/GB/mes); Enterprise a medida | Acepta OTLP/HTTP y lo convierte a spans LLM; no nombra `gen_ai.*` | Pro USD 249/mes (100 créditos, 5 GB) | Sin adquisición hallada; Serie B de USD 80 M en feb-2026 (búsqueda, RD) | Endpoint UE (`api-eu`); BYOC en tu nube |
| **Datadog LLM Obs.** | Propietario, SaaS, no autoalojable | 15 d por defecto; 30/60/90 d por USD 6,50/8/9 cada 10 mil spans | Sí, convenciones GenAI 1.37+ sin SDK; no corre en sitios ddog-gov | Free 40 mil spans; Pro desde USD 160/mes (anual) con 100 mil, +USD 3,50 cada 10 mil | Cambió de precio por request a precio por span en 2026 (fecha: búsqueda, 2026-05-01 según un tracker) | Sin evidencia (la página dice "varía por región") |
| **W&B Weave** (CoreWeave) | SDK Apache-2.0. Servidor de trazas en `wandb/core`: no dice si se autoaloja. Enterprise: despliegue dedicado, bucket propio | Personalizable solo en Enterprise | Sí, endpoint OTLP sin SDK | Free; Pro desde USD 60/mes; +USD 0,10/MB sobre 1,5 GB | Los dominios de W&B ya redirigen a coreweave.com (observado). CoreWeave dueño desde 2025-05 (búsqueda) | No listadas |
| **Comet Opik** | Apache-2.0, autoalojable (Docker Compose, Helm), mismo código que la nube | Cloud 60 d; 400 d por USD 29/100 mil spans; OSS ilimitada (la tuya) | Sí, OTLP/HTTP (no gRPC), mapea GenAI | OSS USD 0; Pro USD 19/mes (100 mil spans, +USD 5/100 mil) | Sin adquisición hallada (búsqueda) | Cloud solo EE.UU. |
| **OpenLIT** | Apache-2.0, autoalojable gratis. Roles, audit logs y alertas son Enterprise | La del almacenamiento propio; no documentada en lo leído | Nativo `gen_ai.*`; OTLP 4317/4318 | Gratis autoalojado | Sin noticias; proyecto chico (3,1 mil estrellas) | Tu infra |
| **Traceloop / OpenLLMetry** | Apache-2.0. Es instrumentación, no backend. Plataforma Traceloop: comercial | n/a | Sus convenciones pasaron a OpenTelemetry | Sin precio leído | **ServiceNow la compró (anuncio de marzo-2026, blog de Traceloop).** "OpenLLMetry will remain open-source"; la tecnología va a AI Control Tower | n/a |
| **SigNoz** | Licencia no nombrada en la página leída (hay carpeta `ee`). Community autoalojable | Sin dato | OTel-nativo; sección de LLM; no usa "GenAI" | Sin precio leído | Sin dato | Tu infra |

- **Fragmento (Traceloop):** "OpenLLMetry will remain open-source". Fuente: traceloop.com/blog/traceloop-is-joining-servicenow. Precio de la compra (USD 60 a 80 M, Calcalist): búsqueda, sin confirmación oficial; ServiceNow no se pudo leer.
- **Ninguna de las leídas ofrece registro inmutable.** Todas permiten borrar o vencer por retención. Es ausencia en las páginas leídas, no una prueba de que no exista.
- **Evidencia independiente:** ninguna. Todo es documentación y precios de cada vendor, más blogs comparativos de terceros que venden o comparan. No se citan como fuerte.
- **Implicancia:** de las nuevas, solo Opik y OpenLIT (Apache-2.0, autoalojables, OTLP) compiten con Langfuse en el criterio "autoalojable, sin riesgo de licencia". Datadog es caro por span y sin autoalojamiento. Braintrust y Weave dejan datos sensibles bajo contrato Enterprise.

### Frente 2: registro inmutable

| Opción | Qué garantiza | Quién puede saltearlo | Costo | Verificación | Límite |
|---|---|---|---|---|---|
| **Azure Blob, retención con lock** | Ni modificar ni borrar durante el intervalo, "not even by users with account administrative privileges". Cohasset: SEC 17a-4(f), FINRA 4511, CFTC 1.31 | Nadie, con política bloqueada; sin lock, el admin la borra. Contenedor solo se borra vacío | Sin cargo extra de capacidad; cobra transacciones | Ninguna criptográfica; solo log de auditoría de la política (hasta 7 comandos) | Retención bloqueada no se acorta; máx. 5 extensiones por contenedor. Incompatible con restauración a un punto en el tiempo |
| **S3 Object Lock, modo compliance** | Ni el usuario root borra ni acorta. Cohasset (SEC 17a-4, CFTC, FINRA) | "The only way ... is to delete the associated AWS account". En modo governance, quien tenga `BypassGovernanceRetention` | Precio no leído | Ninguna criptográfica | Exige versionado; un DELETE simple agrega marca de borrado |
| **GCS retention lock** | Irreversible; bucket borrable solo si todo cumplió la retención; máx. 100 años | El lock agrega un lien al proyecto que bloquea `projects.delete`; lo quita un owner o admin de la organización | Precio no leído | Ninguna criptográfica | La página no menciona Cohasset |
| **Cadena de hash + firma + digests** (modelo CloudTrail) | SHA-256 por archivo, digest horario firmado con RSA que incluye la firma del anterior: detecta modificación, borrado y huecos | Detecta, no impide. Si se pisa también la clave o el digest, no hay prueba | Casi nulo | Con la clave pública, validación por CLI o propia | Hay que anclar la cabeza de la cadena afuera |
| **Log de transparencia (Tessera)** | Árbol de Merkle con checkpoints firmados y cofirmas de testigos. Apache-2.0, GA, backends GCP, AWS o disco | Los testigos externos limitan la reescritura | Infra propia | Pruebas de inclusión y consistencia (estándar de transparency logs; no leído en esa página) | Los testigos hay que montarlos |
| **Azure Confidential Ledger** | Append-only en TEE (3 o más nodos), recibo con árbol de Merkle por transacción | Es "customer-managed": el borrado del recurso es "hard delete" | ~USD 3 por día por instancia desde 2025-03-01 (Tech Community; la página de precios no muestra cifra) | Verificación de recibos | 8 KiB por entrada, 2 ledgers por suscripción, cientos de escrituras por segundo |
| **Amazon QLDB** | Descontinuado | n/a | n/a | n/a | Soporte terminó 2025-07-31 (InfoQ, secundaria); AWS recomienda Aurora PostgreSQL. Descartar |
| **immudb** | Merkle con verificación en el cliente | n/a | Infra propia | `VerifiableGet`, `immudb_verify_tx` | Licencia BSL 1.1: no es código abierto OSI |
| **Sello de tiempo RFC 3161** | Una TSA firma un hash y prueba que existía "at or before" esa hora | Solo si falla la TSA | Sin precio leído | Firma y nonce del token | Sirve para anclar la cabeza de la cadena |

- Clases: S para la cadena de hash y los sellos (razonamiento criptográfico); P para cada servicio (límites, precios, aviso de baja). Calidad: RS, documentación del vendor sobre su producto. No hay medición independiente de que ninguno resista a un administrador malicioso: **sin evidencia independiente**.
- **El dueño de la cuenta:** en Azure con lock y en GCS no puede borrar los datos, pero la cuenta o el proyecto es el punto débil (S3: borrar la cuenta; GCS: el lien lo quita un owner). Por eso conviene una cuenta separada con otros administradores y copiar los digests a un tercero.
- **NIST SP 800-92:** la Rev. 1 sigue en borrador (IPD 2023-10-11; la página de NIST, actualizada 2025-11-20, dice que se están atendiendo comentarios). Leído en el PDF del borrador: hay que "determinar cómo debe o debería protegerse la confidencialidad, integridad y disponibilidad" de cada evento (TS-3.5), monitorear y validar esa protección (TS-3.10) y decidir cuándo pasar a almacenamiento frío por retención (TS-3.8). **No fija un plazo de retención:** lo traen las políticas y las leyes (ejemplo TS-1.4: una ley nueva que exige más retención). Clase S/P, RS, prescripción. La versión 2006 no se leyó.
- **Ley 25.326** (Infoleg, resumen del modelo auxiliar, cotejar): art. 16, supresión en cinco días hábiles; "no procede" si perjudica derechos de terceros o hay "obligación legal de conservar los datos". Art. 4.7: destruir cuando dejan de ser necesarios. Clase P, RS.
- **Supresión con registro inmutable:** Microsoft Learn (event sourcing, 2026-03-27) describe dos patrones: datos personales fuera del log con referencia por identificador, o cifrado con clave por titular y borrar la clave ("crypto-shredding"), con costo de cifrado en cada lectura y gestión de claves. Clase S, RS. NIST SP 800-88 Rev. 2 (LIB-008): no confiar en el borrado criptográfico si hay copias o claves respaldadas.
- **Sin evidencia:** que la AAIP o un tribunal argentino acepten borrar la clave como cumplimiento de la supresión; casos de una auditoría con prompts cifrados por titular. Hay que validarlo con un abogado.

## Lo que no se pudo verificar
- Licencia de código de Braintrust y SigNoz; retención de OpenLIT y SigNoz; precio de SigNoz y Traceloop.
- Residencia de datos de Datadog, Braintrust y Weave; fecha exacta del cambio de precio de Datadog.
- Compra de Traceloop por fuente oficial de ServiceNow; fecha de CoreWeave sobre Weave.
- Precio de S3 Object Lock, GCS y de Azure Confidential Ledger en tabla oficial.
- Fecha de baja efectiva de QLDB en página de AWS.
- No se investigaron otras plataformas relevantes (Grafana, Dash0, Pydantic Logfire, Portkey, HoneyHive, Lunary).

## Hipótesis a probar (recomendación provisional, sujeta a cambio)
1. **Telemetría:** mantener Langfuse autoalojado (MIT, ver AUD-002). Dejar Opik (Apache-2.0, independiente, OTLP/HTTP) como reemplazo si Langfuse cambia de licencia, y OpenLIT para casos livianos. Descartar Datadog (sin autoalojar, caro por span). Braintrust y Weave solo bajo Enterprise con data plane propio.
2. **Registro de auditoría** (inferencia propia, no leída como práctica en una fuente):
 - Cuenta o suscripción separada, con otros administradores y doble control.
 - Azure Blob con política bloqueada, o S3 Object Lock en modo compliance.
 - Un digest firmado por hora con la clave en KMS o Key Vault, que incluya el hash del digest anterior, más un sello RFC 3161 cada día.
 - Azure Confidential Ledger solo para los digests: caben en 8 KiB y el costo estimado ronda USD 90 por mes (3 por día por 30, cálculo propio).
 - Copiar cabeza y sellos a un tercero, porque el lock no cubre el borrado de la cuenta.
3. **Supresión:**
 - El prompt va cifrado con una clave de datos por titular y una clave maestra en KMS. El evento guarda el texto cifrado, la referencia y las métricas (tokens, costo, tiempos, modelo), que no son datos personales.
 - Hay que hashear el texto cifrado, o usar HMAC si se hashea el claro. Así borrar la clave no rompe la cadena.
 - Aplicar solo si no hay obligación legal de conservar (art. 16.5), con la excepción de que el Código Civil exige diez años para contabilidad (LIB-007).
 - Empezar con retención WORM corta y extenderla, porque una política bloqueada no se acorta.
4. **Qué cambiaría la recomendación:** un cambio de licencia en Langfuse; que NIST publique la Rev. 1 con requisitos de retención; que un abogado rechace el crypto-shredding como supresión.

**Para el registro (AUD-008 a AUD-014 sugeridos):** una fila P por cada servicio de la tabla del frente 2, una P para Traceloop/ServiceNow y otra para Datadog (precio por span); una S para el patrón de crypto-shredding; una `sin-evidencia` para la aceptación legal en Argentina y para la resistencia a administradores maliciosos. Pendiente para la cola de verificación: precios de S3 y GCS, residencia de Datadog y Braintrust, y consulta a un abogado.
