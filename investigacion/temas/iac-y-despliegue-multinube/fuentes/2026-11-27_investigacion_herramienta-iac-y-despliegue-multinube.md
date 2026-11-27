---
id: F40
tipo: investigacion
tema: iac-y-despliegue-multinube
temas_secundarios: [plataforma-microsoft, liberacion-y-retiro, contencion-de-agentes]
fecha: 2026-11-27
ronda: 9-proceso-completo
estado: sin-editar
---

# Herramienta de IaC y modelo de despliegue multinube para infraestructura escrita por agentes

> Nota de método: leí PROTOCOLO, plantilla, registro (173 filas) y los tres README. No repito lo ya registrado (Lighthouse, Managed Applications, WIF, ExternalId base, LIB-002, DataTalks.Club, preprints 3,2 a 3,9×). Leí páginas completas de Microsoft Learn, docs de AWS y GCP, repos de GitHub, el PDF del ESEM 2026 y los abstracts de arXiv. Las citas salen solo de textos que leí en bruto (Learn, AWS, PDF ESEM); lo que pasó por el resumidor de WebFetch o por un resumen de buscador va marcado como secundaria. Ningún sitio dio 403. No hay medición independiente que compare herramientas de IaC con agentes.

## Pregunta
Qué herramienta de IaC y qué modelo de despliegue (por nube) conviene para IaC escrita por agentes, con plan guardado y aprobación humana, vendida a medianas de Argentina/LatAm.

## Hallazgos

**H1. Licencias y gobierno (Terraform, OpenTofu).**
- **Afirmación:** IBM cerró la compra de HashiCorp el 2025-02-27 (USD 35 por acción, valor empresa USD 6,4 mil millones). Terraform pasó de MPL a BUSL en 2023-08. OpenTofu está bajo "stewardship" de la Linux Foundation, usa MPL-2.0, y a nov-2026 va por 1.13.x. Ingresó a CNCF como sandbox en 2025-04.
- **Estado:** IBM y Linux Foundation: confirmado-primaria. BUSL 2023, MPL-2.0, CNCF y versión exacta (1.13.10, 2026-11-23): confirmado-secundaria (Wikipedia; búsqueda con The New Stack y heise sin abrir).
- **Fuente:** newsroom.ibm.com/2025-02-27-ibm-completes-acquisition-of-hashicorp,-creates-comprehensive,-end-to-end-hybrid-cloud-platform; opentofu.org; en.wikipedia.org/wiki/OpenTofu.
- **Clase/calidad:** P, RS (primarias) y RD (Wikipedia).
- **Implicancia:** no hay cambio de licencia de Terraform en 2026. La FAQ de BUSL, según resumen de búsqueda (respuestas no leídas), permite producción salvo ofertas competitivas que alojen o incrusten el producto a terceros. Vender apps no parece competir con HCP Terraform, pero las preguntas 27 y 28 de la FAQ (consultoras) no se leyeron: validar con abogado.

**H2. Licencias de las demás herramientas.**
- **Afirmación:** Bicep es MIT y se declara "a declarative language for describing and deploying Azure resources" (sin proveedor de primera clase para otras nubes). AWS CDK es Apache-2.0 y provisiona vía CloudFormation. Pulumi es Apache-2.0 con siete lenguajes. Terraform MCP server es MPL-2.0. tflint es MPL-2.0 con archivos BUSL 1.1. Checkov es Apache-2.0 (Prisma Cloud).
- **Estado:** confirmado-primaria (READMEs).
- **Fuente:** github.com/Azure/bicep, aws/aws-cdk, pulumi/pulumi, terraform-linters/tflint, bridgecrewio/checkov, hashicorp/terraform-mcp-server.
- **Clase/calidad:** P, RS.
- **Implicancia:** Bicep es solo Azure y CDK solo AWS: no cubren el multinube con un lenguaje. Pulumi y CDK ejecutan código general al planificar (inferencia mía, clase S: mayor superficie para un agente que HCL declarativo).

**H3. Plan guardado con control de obsolescencia, por herramienta.**
- **Terraform/OpenTofu:** el tutorial oficial documenta `plan -out` y apply del archivo; el archivo "contains a full copy of the configuration, the state" (proteger); no se aplica un plan guardado en ejecuciones remotas de HCP Terraform. Que OpenTofu falla igual con "Saved plan is stale" sale de guías de terceros: confirmado-secundaria.
- **Bicep y Deployment Stacks (responde la pregunta abierta):** el what-if de un stack crea un recurso `Microsoft.Resources/deploymentStacksWhatIfResults`, retenido entre `PT1H` y `PT3H`. La sección "Confirm before applying" indica "run the stack create command to apply" y, en automatización, "gate the apply step on review or approval". No documenta aplicar el resultado guardado ni validar que el estado no cambió. Estado: confirmado-primaria de lo que dice; la ausencia es lectura de una página, no prueba. Limitaciones documentadas: recursos no soportados, cambios que el what-if omite, ruido hasta que el stack se actualice desde 2026-08-13. `ProviderNoRbac` permite correr what-if con un Reader.
- **CDK/CloudFormation:** `cdk deploy --method=prepare-change-set` crea el change set sin ejecutar ("useful ... if you have an approval process for change sets"); luego `execute-change-set`. Al ejecutar uno, CloudFormation borra los demás del stack "because they're no longer valid". Que un change set viejo falle si el stack cambió por otra vía: no leído.
- **Pulumi:** `pulumi preview --save-plan` está marcado "[PREVIEW]"; con `--show-secrets` los secretos quedan en el archivo. Control de obsolescencia al aplicar: no verificado.
- **Fuente:** developer.hashicorp.com/terraform/tutorials/automation/automate-terraform; learn.microsoft.com/azure/azure-resource-manager/bicep/deployment-stacks-what-if; docs.aws.amazon.com (change sets; cdk deploy); pulumi.com docs.
- **Clase/calidad:** P, RS.
- **Implicancia:** Terraform/OpenTofu y CloudFormation tienen plan guardado; Azure con Bicep no tiene equivalente documentado (el what-if guardado vence en 1 a 3 horas y solo informa). Esto inclina la herramienta de Azure hacia Terraform/OpenTofu.

**H4. Calidad y seguridad del IaC de agentes, mediciones 2026.**
- **GenIaC-SecBench (arXiv 2608.28021, un autor, v2):** 1.196 artefactos de LLM contra 634 plantillas humanas, 100 escenarios, 12 configuraciones de 6 vendors, escáneres Checkov, Trivy y KICS. Corrección de cifra: 3,21× a 3,87× con tamaño comparable; "extended thinking" −12,0 %; chain-of-thought por prompt sin efecto medible. La página no nombra nube ni modelos. Estado: confirmado-primaria (abstract). Clase E, RD (preprint).
- **ESEM 2026, Agyekum y Santos (PDF leído):** 5.968 líneas de tiempo de IaC-Eval, 15 configuraciones, hasta 5 iteraciones de reparación con Checkov y `terraform validate`. Fragmento: "13.8% of scenarios ... exhibit at least one regression"; con detección estricta 3,3 %; la iteración 3 es el punto óptimo. Los modelos no figuran en lo leído. Clase E, RS metodológica (revisado por pares), modelos desconocidos.
- **SWE-InfraBench (2606.05249):** ediciones sobre repos CDK; mejor modelo 34 % (Sonnet 3.7). **Multi-IaC-Eval (2509.05303):** más de 95 % de validez sintáctica en CloudFormation, Terraform y CDK, con fallas semánticas. Ambos con modelos viejos: V.
- **Bicep, Pulumi, OpenTofu:** sin evidencia en una búsqueda adicional. Ninguna medición leída usa los modelos de noviembre de 2026.
- **Implicancia:** validez sintáctica no implica seguridad; un lazo de reparación puede regresar controles. Hay que correr los escáneres sobre el plan final, no solo sobre cada iteración.

**H5. Herramientas de validación y su riesgo de cadena de suministro.**
- **Afirmación:** Checkov: más de 1.000 políticas, escanea Terraform, plan de Terraform, CloudFormation y Bicep. tflint trae rulesets AWS, Azure y GCP. Aqua adquirió tfsec en 2021 y dirige su esfuerzo a Trivy (`trivy config`). tfpolicy (HCL) pasó a GA el 2026-10-26 (blog de HashiCorp, vendor).
- **Incidente:** GHSA-69fq-xp46-6x23 (CVE-2026-33634, crítico): el 2026-03-19 se publicó Trivy v0.69.4 malicioso y se reemplazaron 76 de 77 tags de trivy-action y los 7 de setup-trivy. El payload volcaba memoria del runner y buscaba credenciales de AWS, GCP y Azure. Mitigación del aviso: tratar los secretos como expuestos, fijar acciones por SHA completo.
- **Estado:** confirmado-primaria (aviso, README). tflint y Checkov: fecha de última versión no figura.
- **Clase/calidad:** P, RS.
- **Implicancia:** el escáner es código de terceros dentro del pipeline. Correrlo en un paso sin credenciales de nube, sobre el JSON del plan, y con versiones fijadas por SHA o digest. Coincide con SEG-004.

**H6. Servidores MCP.**
- **Terraform (oficial, MPL-2.0):** registro público, espacios de trabajo de HCP Terraform y herramientas de importación de solo lectura; `ENABLE_TF_OPERATIONS` por defecto en `false`. Advertencias del README: la aprobación del agente "not a server-enforced approval parameter" y no usarlo con clientes o LLM no confiables. Versión remota en preview (blog 2026-10-26).
- **Azure:** el servidor MCP de Bicep (Microsoft Learn) tiene diez herramientas (esquemas, diagnósticos, snapshot, módulos AVM) y aclara que "aren't designed to deploy directly to Azure" ni garantiza que el agente las use. Azure MCP Server 1.0 GA: secundaria.
- **AWS:** `awslabs.aws-iac-mcp-server` (CloudFormation y CDK: documentación, validación, diagnóstico); la cobertura de Terraform es contradictoria entre fuentes. Secundaria (PyPI y blog sin leer). **GCP y Pulumi:** no encontré servidor oficial.
- **Clase/calidad:** P, RS (Terraform, Bicep), RD (AWS).
- **Implicancia:** usarlos para documentación y validación, no para aplicar. Que el apply quede fuera del agente sigue siendo decisión de arquitectura, no de herramienta.

**H7. AWS: acceso de un tercero.**
- **Afirmación:** `ExternalId` generado por el tercero, único por cliente y no secreto; si el rol se puede asumir sin él, "don't store the customer's role ARN". Para revocar: la política `AWSRevokeOlderSessions` niega las sesiones emitidas antes de un instante (~30 s de margen) y no aplica a roles vinculados a servicios. StackSets: permisos autogestionados o gestionados por el servicio (Organizations con acceso de confianza; CloudFormation crea los roles).
- **Estado:** confirmado-primaria (leídas completas las páginas de confused deputy y de terceros); StackSets parcial.
- **Clase/calidad:** P, RS.
- **Implicancia:** ExternalId evita el confused deputy entre clientes nuestros, pero no protege si se compromete nuestra cuenta. No encontré un equivalente nativo de Lighthouse en AWS: es rol entre cuentas más plantilla de CloudFormation que el cliente ejecuta.

**H8. GCP: acceso de un tercero.**
- **Afirmación:** WIF acepta AWS, Azure, Entra y cualquier OIDC o SAML. Para emisores compartidos "it's insufficient to let Workload Identity Federation check a token's issuer URL": se exige condición de atributo (menciona GitHub y Terraform Cloud). Un proveedor por pool; exigir el audience; activar Data Access logs de STS e IAM "to record all impersonation events". Acceso directo a recursos recomendado sobre suplantación de service account. Deshabilitar o borrar un pool o proveedor corta el acceso; borrado recuperable por 30 días; el tiempo de propagación no figura. La restricción de dominios de la organización impide otorgar roles a identidades externas salvo excepción del cliente.
- **Estado:** confirmado-primaria (resúmenes de WebFetch sobre docs de Google; citas no cotejadas en bruto). Cómo se revoca una suplantación: la página no lo cubre; quitar el binding de IAM es mi inferencia.
- **Clase/calidad:** P, RS.
- **Implicancia:** un pool y proveedor por cliente, condición sobre cliente y entorno, y logs en el proyecto del cliente.

**H9. Dónde corre el pipeline.**
- **Afirmación:** no hay fuente que compare IaC aplicado por el proveedor contra aplicado por el cliente. El NCSC (blog 2023, modificado 2026-06) pide tratar al MSP como proveedor de nube, evitar un administrador global permanente, atar acciones a cuentas nominales y exigir aviso de brechas. GitHub OIDC permite condicionar la confianza al repositorio y al environment en el claim `sub`; los repos creados desde 2026-07-15 usan un formato inmutable.
- **Estado:** NCSC y GitHub: confirmado-secundaria (resumen). La comparación: sin-evidencia.
- **Clase/calidad:** S/P, RS pero genérico. AA22-131A (2022) es V y no cubre nube.
- **Implicancia:** la decisión es de juicio: nuestro tenant da velocidad y nos concentra el riesgo; el del cliente reduce privilegio ajeno y suma fricción.

**H10. Costos.**
- **HCP Terraform:** plan gratuito de 500 recursos y usuarios ilimitados (el viejo terminó el 2026-03-31); Essentials USD 0,10, Standard 0,47, Premium 0,99 por recurso por mes. Confirmado-primaria. Concurrencia (1 en Free, 3 en Standard) y agentes sin cargo: secundaria.
- **Spacelift:** Free USD 0 (2 usuarios); Starter desde USD 399 por mes (10 usuarios, 2 workers públicos); el resto a cotizar. Confirmado-primaria; terceros reportan cambios de precio en octubre.
- **Pulumi:** Free USD 0 (1 usuario); Essentials USD 40 por mes hasta 500 recursos; autoalojado solo en Enterprise. Confirmado-primaria.
- **GitHub Actions:** Linux 2 núcleos USD 0,006 por minuto; el cargo de USD 0,002 por minuto a runners propios está postergado sin nueva fecha. Confirmado-primaria.
- **Atlantis:** CNCF sandbox, v0.47.1 según resumen de búsqueda; drift en alfa. Secundaria.
- **Clase/calidad:** P, RS. Precios de lista en USD, sin impuestos; Argentina sin evidencia (ARG-008).
- **Implicancia:** GitHub Actions con OIDC y environments cuesta casi cero para una firma chica; HCP, Spacelift y Pulumi Cloud suman gobierno a un costo mensual. Que HCP remoto no aplique planes guardados choca con el diseño.

## Lo que no se pudo verificar
- Respuestas de la FAQ de BUSL sobre consultoras; fecha de ingreso a CNCF en fuente primaria.
- Si Pulumi o CloudFormation rechazan planes obsoletos; si OpenTofu rechaza uno obsoleto en la práctica (solo guías de terceros).
- Mediciones con modelos 2026 y con Bicep, Pulumi u OpenTofu.
- Revocación y propagación en GCP; equivalente de Lighthouse en AWS y GCP.
- Planes de GitHub que admiten revisores obligatorios en environments privados.

## Hipótesis a probar
- OpenTofu se comporta igual que Terraform con el plan guardado de una versión a otra y entre clientes.
- Escanear solo el plan final basta o hace falta escanear cada iteración.
- Un runner por cliente aislado limita el daño de un compromiso de acción o escáner.

## Recomendación provisional (no es decisión; revalidar al decidir)
**Herramienta:** OpenTofu como motor por defecto en las tres nubes, con plan guardado, escaneo (Checkov, tflint) sin credenciales y apply por una persona fuera del agente; Terraform solo si un cliente lo exige. Razones: HCL declarativo, mismo flujo de plan guardado, MPL-2.0 bajo Linux Foundation y cifrado de estado. Costo: ecosistema de herramientas pensado para Terraform. Bicep solo si el cliente exige Managed Application o ARM nativo (sin plan guardado equivalente). CDK y Pulumi no por defecto.

**Despliegue por nube (pipeline en nuestro tenant, un runner y credenciales por cliente, aislado):**
- **Azure:** app multi-tenant con credencial federada o Lighthouse, apply con identidad de privilegio mínimo; los role assignments los crea el cliente.
- **AWS:** rol entre cuentas creado por el cliente con nuestra plantilla, `ExternalId` único, sesiones cortas y política de sesión; StackSets solo si el cliente tiene Organizations.
- **GCP:** pool y proveedor WIF por cliente con condición de atributo, acceso directo o una service account por cliente, Data Access logs activados.
- **Clientes regulados o de baja confianza:** el cliente ejecuta el pipeline con nuestro plan firmado (ver LEG-004 por BCRA).
