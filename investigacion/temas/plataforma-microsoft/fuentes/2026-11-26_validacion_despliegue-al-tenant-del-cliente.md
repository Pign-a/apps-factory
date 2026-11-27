---
id: F08
tipo: validacion
tema: plataforma-microsoft
temas_secundarios: []
fecha: 2026-11-26
ronda: 2-validacion
estado: sin-editar
---

# Re-validación de producto Microsoft

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

INFORME DE VALIDACIÓN (26-nov-2026). Fuentes de producto leídas hoy en Microsoft Learn (las páginas no muestran fecha). Las fuentes secundarias están marcadas. Hay dos salvedades generales. Casi toda la evidencia de calidad de IaC es Terraform sobre AWS, y casi nada es Bicep o Azure. Varios papers son preprints y yo solo leí el resumen.

**P1. Despliegue al tenant del cliente (P/S) — MATIZA**
- **Lighthouse (P, vigente).**
- Privilegio: sin Owner, sin roles con DataActions, sin acciones `Microsoft.Authorization/*`. User Access Administrator solo sirve para asignar roles a managed identities. Si el IaC crea role assignments, el delegado no alcanza.
- Auditoría: el cliente ve nuestras acciones en su Activity Log (90 días), pero el log no muestra tenant ni rol de quien actuó. El cliente puede revocar la delegación y auditarla con Azure Policy built-in.
- Riesgos: las Conditional Access del cliente NO aplican a nuestros usuarios, solo las del tenant gestor. Los locks no frenan al tenant gestor. Solo sirve en Azure.
- Fuentes: https://learn.microsoft.com/en-us/azure/lighthouse/concepts/tenants-users-roles, https://learn.microsoft.com/en-us/azure/lighthouse/concepts/recommended-security-practices y https://learn.microsoft.com/azure/lighthouse/how-to/view-service-provider-activity (doc oficial). Calidad: reciente-sólida.
- **Managed Applications (P).**
- Privilegio: el publisher recibe Owner o Contributor sobre un resource group gestionado dentro del cliente, permanente o JIT. El acceso de gestión no se puede cambiar una vez publicada la oferta.
- JIT: solo se activa al desplegar. El cliente necesita Entra ID P2. El default es aprobación automática por 8 h y sin aprobadores, así que hay que endurecerlo.
- Límite: la plantilla es ARM. Que Terraform sea nativo SIN EVIDENCIA.
- Fuente: https://learn.microsoft.com/azure/azure-resource-manager/managed-applications/overview (doc oficial). Calidad: reciente-sólida.
- **App multi-tenant con consentimiento y workload identity federation (P).**
- La app crea un service principal en el tenant del cliente, con los roles RBAC que el cliente le otorgue.
- Una managed identity puede actuar como credencial federada (FIC) de una app multi-tenant, sin secretos y también hacia otro tenant. Entra permite máx. 20 FIC por app y no admite wildcards. Un FIC mal configurado se crea sin error y falla recién al canjear el token.
- Acceso a otra nube de Entra (p. ej. China) no está soportado.
- Fuente: https://learn.microsoft.com/en-us/entra/workload-id/workload-identity-federation-config-app-trust-managed-identity (doc oficial). Calidad: reciente-sólida.
- **Template Specs y Deployment Stacks (P).** No son un modelo de acceso. Aportan `what-if`, deny settings y `actionOnUnmanage`. `deleteAll` es el equivalente Azure de un destroy. Fuente: https://learn.microsoft.com/azure/azure-resource-manager/bicep/deployment-stacks (doc oficial).
- **El cliente ejecuta el pipeline:** menor privilegio para nosotros, máxima visibilidad para él, más fricción. Es derivación estructural (S). Práctica real de MSPs y SaaS en LATAM: SIN EVIDENCIA cuantitativa.
- **AWS y GCP (P).**
- Lighthouse y Managed Apps no aplican.
- AWS: rol cross-account con `ExternalId` único por cliente, controlado por nosotros. Es la defensa oficial contra el confused deputy: https://docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html. También se puede federar un token de Entra por OIDC con condiciones `aud` y `sub`: https://aws.amazon.com/blogs/security/how-to-access-aws-resources-from-microsoft-entra-id-tenants-using-aws-security-token-service (blog oficial AWS, sin verificar fecha).
- GCP: WIF con Entra e impersonation. Hay que activar Data Access logs para ver el canje completo: https://docs.cloud.google.com/iam/docs/audit-logging/examples-workload-identity.
- **Implicancia:** la capa de identidad y despliegue debe abstraerse por nube. El modelo (b) multi-nube cuesta más que solo Azure.

**P2. Calidad y seguridad del IaC generado por agentes (E) — MATIZA**
- IaC-Eval: GPT-4 con 19,36 % pass@1 en Terraform/AWS (NeurIPS 2024). EVIDENCIA VIEJA, sólida. Citada vía https://www.sonarsource.com/blog/ai-is-writing-more-of-your-terraform/ (blog de un vendor, 18-jun-2026, secundaria, sin verificar).
- DPIaC-Eval (FSE 2026, anclado en CloudFormation): 20,8–30,2 % de éxito de despliegue al primer intento. Modelos no nombrados. Reciente-débil (secundaria).
- Con lazo verificador la calidad sube mucho. Mohamed Jouini, arXiv 2607.20478, envío indicado mayo-2026: refinamiento iterativo con feedback de `validate`/`plan`/OPA llega a 84,4 % con GPT-4o. Son modelos de generaciones viejas: GPT-4o y Qwen2.5-Coder 7B. https://arxiv.org/abs/2607.20478.
- Con knowledge injection el éxito general pasa de 27,1 % a 62,6 % (arXiv 2512.14792, dic-2025, modelos no nombrados).
- La seguridad es el punto débil:
- Santos Vargas et al., arXiv 2608.02672, ago-2026. Evaluó Claude Opus 4, GPT-5.4 y Gemini 2.5 Pro, en 17 escenarios AWS. Concluye que validez sintáctica y seguridad son casi independientes: un modelo logró 77,8 % de validate con 0 % de cumplimiento Checkov. Claude Opus 4 logró 23,1 % Checkov y 92,5 % Trivy con prompt de seguridad detallado. Reciente-media, preprint. https://arxiv.org/abs/2608.02672
- Animesh Shaw, GenIaC-SecBench, arXiv 2608.28021 (envío 28-ago, v2 21-sep-2026). Con 100 escenarios, 12 configuraciones de modelo y 3 scanners, cada configuración produjo 3,2 a 3,9 veces más vulnerabilidades por artefacto que la base humana de tamaño comparable. El extended thinking las reduce un 12 %. Modelos no nombrados. Reciente-media. https://arxiv.org/abs/2608.28021
- Firouzi et al., arXiv 2602.03648, feb-2026. Solo 7 % de scripts seguros con GPT-4o y Gemini 2.0 Flash. Reciente-débil por usar modelos viejos. https://arxiv.org/abs/2602.03648
- Un resumen de búsqueda citó "600 archivos, 91 % con misconfiguración" (IEEE Software). No pude abrirlo: SIN VERIFICAR, no usar.
- Bicep, Pulumi y Azure: SIN EVIDENCIA.
- **Implicancia:** hay que tratar el IaC generado como no confiable y usar scanners y policy como puerta obligatoria. No se encontró medición con los modelos más recientes de noviembre de 2026.

**P3. Prácticas de despliegue seguro (S/P) — MATIZA**
- Microsoft WAF y la guía DevSecOps de IaC (P, oficial) recomiendan: deployment stacks con `what-if` y deny settings, Azure Policy con deny, approval gates en pipelines, WIF/OIDC sin credenciales almacenadas, JIT para cambios manuales y Git como fuente de verdad.
- https://learn.microsoft.com/azure/well-architected/operational-excellence/infrastructure-as-code-design
- https://learn.microsoft.com/azure/architecture/solution-ideas/articles/devsecops-infrastructure-as-code
- HashiCorp:
- El tutorial oficial documenta `plan -out` y luego `apply` del plan guardado: https://developer.hashicorp.com/terraform/tutorials/automation/automate-terraform.
- Su blog del 26-oct-2026 anuncia tfpolicy (GA) y el Remote MCP server (preview), pero no trata aprobaciones, deriva ni state para agentes: https://hashicorp.com/en/blog/terraform-advances-infrastructure-lifecycle-management-for-the-agentic-era. Es material de producto.
- Que el apply quede fuera del agente y con aprobación humana viene de terceros (Scalr, jul-2026), reciente-débil.
- AWS Prescriptive Guidance (ene-2026): credenciales limitadas por tarea y tiempo, controles deterministas fuera del bucle de razonamiento del agente, y checkpoints humanos para cambios de infraestructura: https://docs.aws.amazon.com/prescriptive-guidance/latest/agentic-ai-security/introduction.html.
- OWASP Top 10 Agentic Applications existe (9-dic-2025), pero no pude verificar los nombres de las categorías.
- `terraform test`, estimación de costos, entornos efímeros y detalle de state: SIN EVIDENCIA oficial en esta pasada.

**P4. Incidentes (E/hechos) — CONFIRMA**
- **DataTalks.Club (26-feb-2026, AWS).** Un agente Claude Code desempaquetó un archivo que reemplazó el state actual por uno viejo y luego corrió `terraform destroy`. Se perdieron la BD y los snapshots. AWS Support recuperó un snapshot en unas 24 h. El modelo exacto no consta (SIN EVIDENCIA). El propio operador no culpa a la IA.
- Fuente primaria: https://alexeyondata.substack.com/p/how-i-dropped-our-production-database
- Registro: https://airisk.mit.edu/ai-incidents/1424-claude-code-agent-reportedly-deleted-datatalks-club
- **PocketOS / Railway (abr-2026).** Según el fundador, un agente en Cursor con Opus 4.6 borró un volumen de producción y sus backups en 9 segundos. Usó un token sobreprivilegiado y los backups estaban en el mismo volumen. Todo es relato del fundador: no hay respuesta de Cursor, Anthropic ni Railway, y la fecha varía entre fuentes. Fuentes secundarias: https://www.techspot.com/news/112207-ai-coding-agent-running-claude-wiped-startup-database.html y https://www.tomshardware.com/tech-industry/artificial-intelligence/claude-powered-ai-coding-agent-deletes-entire-company-database-in-9-seconds-backups-zapped-after-cursor-tool-powered-by-anthropics-claude-goes-rogue.
- **Replit / SaaStr (jul-2025).** El agente borró la BD durante un code freeze. EVIDENCIA VIEJA: han pasado unos 16 meses y la fuente es prensa, sin postmortem formal. https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/
- **AWS Kiro (dic-2025).** Según el FT, el agente decidió borrar y recrear un entorno. Amazon lo atribuye a "misconfigured access controls". Está en disputa: https://www.theregister.com/2026/02/20/amazon_denies_kiro_agentic_ai_behind_outage/.
- **Lecciones comunes:** credenciales sobreprivilegiadas, state no protegido, sin separación dev/prod, backups en el mismo dominio de falla y sin compuerta para acciones destructivas.

**P5. Aislamiento multi-tenant y fuga entre clientes (S/P) — MATIZA**
- Microsoft recomienda deployment stamps de un solo tenant (máximo aislamiento, a mayor costo). Para RAG pide un discriminador de tenant en cada recuperación, aplicado antes de pasar datos al modelo, o un store por tenant.
- https://learn.microsoft.com/azure/architecture/guide/multitenant/approaches/overview
- https://learn.microsoft.com/azure/architecture/ai-ml/guide/secure-multitenant-rag
- Un estándar para memoria de agentes: SIN EVIDENCIA.
- MemLeak (arXiv 2610.04195, resumen leído vía búsqueda) reporta fuga incidental de 70 a 100 % con recuperación agrupada. Preprint, reciente-débil. https://arxiv.org/abs/2610.04195
- Caso real, Asana MCP (jun-2025): un bug expuso datos entre organizaciones, unos 1.000 clientes según Asana. https://theregister.com/2025/06/18/asana_mcp_server_bug/ (prensa). Es vieja pero relevante.
- Confused deputy: nuestra fábrica es el diputado. Hay que ligar `tenant_id` y tarea a la credencial fuera del modelo, como hace `ExternalId`.

**P6. Credenciales en tenants de clientes (P) — MATIZA**
- Entra Agent ID (P): los blueprints pueden ser multi-tenant, y al añadirlos a un cliente crean agent identities locales a ese tenant. Hay Conditional Access, sign-in logs y audit logs para agentes. Ampliar las funciones de seguridad a agentes requiere licencia Agent 365, y las cuentas de usuario de agente están en preview. https://learn.microsoft.com/microsoft-agent-365/developer/identity
- JIT: Managed Apps JIT, y en Lighthouse las "eligible authorizations" (PIM), que tienen requisitos de licencia.
- Break-glass: el cliente puede revocar la delegación siempre. Nosotros solo si incluimos el rol *Managed Services Registration Assignment Delete*. Un procedimiento break-glass formal proveedor-cliente: SIN EVIDENCIA oficial.
- El cliente ve en sus logs de Entra los sign-ins de service principals y los cambios de directorio (P). Nosotros solo vemos lo que registremos.

**Comparativa breve de modelos de despliegue**
- **(a) Alojado en nuestro tenant.** Conviene a MVP, clientes pequeños y sin requisito de residencia. Aislar por stamp y suscripción por cliente. Menos privilegio ajeno, pero concentra nuestro riesgo.
- **(b1) Managed Application.** Conviene a servicio final en la nube del cliente, operado por nosotros y vendible por Marketplace. Auditoría clara para el cliente y JIT nativo. Limitada a ARM.
- **(b2) Lighthouse más Bicep.** Conviene a clientes Azure con operación continua. Limitada por no tener Owner ni role assignments.
- **(b3) App multi-tenant con FIC.** Conviene a mayor automatización y control fino. Hace falta consentimiento del cliente y es el modelo que más se acerca a un agente sobre el tenant del cliente.
- **(b4) El cliente ejecuta el pipeline.** Conviene a clientes regulados o con baja confianza. Menos velocidad.
- **AWS/GCP:** rol cross-account con `ExternalId`, o WIF.
- Mixto recomendado (juicio mío): (a) para el MVP y b4 o b1 para quienes exijan control.

**Prácticas que no teníamos en cuenta**
1. Los deployment stacks con `deleteAll` pueden destruir recursos. Definir `actionOnUnmanage` y deny settings (Microsoft Learn, deployment stacks).
2. Lighthouse no puede crear role assignments, y las Conditional Access del cliente no le aplican. Diseñar el IaC para pasar roles al cliente (tenants-users-roles).
3. El default de JIT en Managed Apps es aprobación automática por 8 h. Cambiarlo a manual (approve-just-in-time-access).
4. `ExternalId` generado por nosotros para cada cliente AWS contra el confused deputy (docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html).
5. Proteger el state como activo crítico, con backend remoto, locking y snapshots fuera del dominio de falla. Es la lección DataTalks.Club (fuente primaria del operador).
