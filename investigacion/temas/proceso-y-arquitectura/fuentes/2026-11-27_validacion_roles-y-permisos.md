---
id: F25
tipo: validacion
tema: proceso-y-arquitectura
temas_secundarios: [auditoria-y-observabilidad, plataforma-microsoft]
fecha: 2026-11-27
ronda: 6-brechas
estado: sin-editar
---

# Validación de la matriz de roles y permisos

> Nota de método. Leí en la fuente: páginas ASI03 y ASI09 de OWASP, NIST NCCoE (PDF, con pdftotext), IAM de AWS (confused deputy), Well-Architected Agentic AI Lens (BP03), WIF de GCP, docs de Entra Agent ID, Anthropic (auto-mode, autonomía, secure-deployment), DORA, el relato de DataTalks.Club, The Register (Kiro), IAPP y Puppet. Las páginas OWASP no traen el PDF completo. No pude abrir: ISO.org (403), AICPA (exige cuenta), el PDF de OWASP, CISA, la guía de AWS Prescriptive (solo introducción) y el post de AWS sobre agentes de código (llegó truncado). Lo de CISA, PocketOS, Amazon Q, ISO 42001 y SOC 2 viene de resúmenes de buscador o de medios, y lo marco así. No agregué ni edité archivos del repo.

## Pregunta
¿La matriz de roles y permisos (seis roles humanos, nueve agentes, controles estructurales) tiene respaldo en guías oficiales, incidentes y evidencia empírica?

## Hallazgos

### 1. Mínimo privilegio
- **Afirmación:** OWASP Top 10 Agentic (2025-12-09) recomienda tokens por tarea y aprobación humana para lo irreversible. ASI03 señala una "attribution gap" que dificulta aplicar mínimo privilegio.
- **Estado:** confirmado-primaria (páginas ASI03 y ASI09; PDF no leído).
- **Fragmento:** "Issue short-lived, narrowly scoped tokens per task"; "Require human approval for high-privilege or irreversible actions."
- **Fuente:** genai.owasp.org/agentic-applications-2026/asi03-identity-and-privilege-abuse/
- **Fecha, n, región, quién la financió:** 2025-12; sin muestra; proyecto comunitario OWASP.
- **Clase:** S. **Calidad:** RS, prescripción.
- **Implicancia:** respalda las credenciales por tarea con vencimiento. Corrección de cita: "least agency" no aparece en las páginas que leí, solo en resúmenes de terceros.

- **Afirmación:** AWS Well-Architected Agentic AI Lens (AGENTSEC03-BP03): STS con session policies de 15 a 60 minutos y permission boundaries. Anti-patrón citado: "Expanding agent permissions in response to access errors without investigating…".
- **Estado:** confirmado-primaria. **Fuente:** docs.aws.amazon.com/wellarchitected/latest/agentic-ai-lens/agentsec03-bp03.html
- **Fecha, n, región, quién la financió:** sin fecha visible; AWS.
- **Clase:** P. **Calidad:** RS, prescripción de vendor.
- **Implicancia:** que el agente no pueda ampliar sus propios permisos es una regla explícita. Agregarla a la matriz.

- **Afirmación:** Anthropic (guía de despliegue seguro): un proxy fuera del límite del agente inyecta las credenciales y el agente nunca las ve.
- **Estado:** confirmado-primaria. **Fuente:** code.claude.com/docs/en/agent-sdk/secure-deployment
- **Clase:** P. **Calidad:** RS, prescripción del proveedor de los modelos.
- **Implicancia:** respalda "credenciales fuera del modelo". También avisa que montar el código en solo lectura puede exponer `.env` y claves.

- **Afirmación:** NIST NCCoE (borrador, 2026-02) no prescribe el mínimo privilegio para agentes: lo plantea como pregunta abierta. Incluye "software development and deployment" como caso de uso.
- **Estado:** confirmado-primaria.
- **Fragmento:** "How do we establish 'least privilege' for an agent, especially when its required actions might not be fully predictable when deployed?"
- **Fuente:** nccoe.nist.gov, concept paper (PDF) de febrero de 2026.
- **Clase:** S. **Calidad:** RS, pero es un borrador de preguntas, no una guía.
- **Implicancia:** no hay estándar NIST cerrado. Los buscadores reportan más de 600 comentarios y un primer caso DevSecOps; no lo leí en la fuente.

- **Afirmación:** CISA y socios, "Careful Adoption of Agentic AI Services" (abr o may de 2026), pedirían mínimo privilegio y revisión humana en acciones de alto impacto.
- **Estado:** no-verificable. Solo notas de CSA y bufetes.

### 2. Incidentes y su causa
- **DataTalks.Club (2026-02-26).**
- **Estado:** confirmado-primaria (relato del afectado, publicado 2026-03-06).
- **Causa según el afectado:** faltaba el state de Terraform; el agente descomprimió un archivo, reemplazó el state por uno viejo y corrió `terraform destroy`. Cayeron VPC, RDS y snapshots; recuperó AWS Support en unas 24 h.
- **Fragmento:** "So I didn't stop the agent from running terraform destroy."
- **Fuente:** aishippingblog.com/p/how-i-dropped-our-production-database (redirige desde alexeyondata.substack.com)
- **Clase:** E (caso único). **Calidad:** RD, autorrelato. No dice qué credenciales usaba.
- **Implicancia:** el humano miraba el flujo y no vio el cambio de state. Respalda el apply fuera del agente con plan guardado. El autor pasó a generar planes, revisarlos y ejecutar él mismo, con deletion protection y backups fuera de Terraform.
- **AWS Kiro (dic-2025).** Amazon, citada por The Register (2026-02-20, leído): "user (AWS employee) error - specifically misconfigured access controls - not AI". El rol tenía permisos más amplios que lo esperado y agregó revisión de pares obligatoria para producción. Disputado; Kiro pide autorización por defecto. Clase E, RD.
- **PocketOS/Railway (abr-2026).** Relato del fundador vía prensa (no leí la fuente): token de CLI sobreprivilegiado hallado en un archivo ajeno, una llamada borró volumen y backups. Sin respuesta de Railway. Estado: confirmado-secundaria. Clase E, RD.
- **Replit (jul-2025).** Ya registrado en F05. El freeze era una instrucción, no un control.
- **Patrón común:** credencial con más alcance que la tarea, backups en el mismo dominio de falla y una instrucción en lugar de un control técnico.
- **Agent Incident Registry** (arXiv 2609.11030, sep-2026, solo abstract): 487 registros; en 81 de 336 hubo daño realizado (24 %). Los autores dicen que no sirve para estimar tasas ni eficacia de controles. Clase D, RD.

### 3. Separación de funciones
- **Afirmación:** DORA define la separación de funciones como "changes must be approved by someone other than the author" y la cumple con revisión de pares registrada más chequeos automáticos. Su investigación dice que la aprobación externa (CAB) "has a negative impact on software delivery performance" y que no hay evidencia de menor tasa de fallas.
- **Estado:** confirmado-primaria (la cita sobre CAB es paráfrasis de la herramienta de lectura; cotejar). **Fuente:** dora.dev/capabilities/streamlining-change-approval/
- **Fecha, n, región, quién la financió:** datos del State of DevOps 2019, página actualizada 2025-10-30; equipos humanos; Google Cloud.
- **Clase:** D. **Calidad:** V (previa a los agentes), autorreporte correlacional.
- **Implicancia:** lo respaldado es revisor distinto del autor con evidencia registrada. Un aprobador externo adicional no mostró beneficio medible.
- **Marcos de auditoría.**
- ISO 27001 A.5.3: solo la vi en ISMS.online. Dice que una tarea sensible no se hace de punta a punta por una persona y que un control compensatorio vale si está "documented, actively monitored, and regularly reviewed". No aclara si aplica a actores no humanos.
- ISO 42001: ISO.org dio 403. Schellman (certificadora, 2026-06-17) describe roles en A.3 y supervisión humana en A.8.4 con registros de override y no menciona separación de funciones. La numeración difiere entre fuentes.
- SOC 2: no pude abrir el texto de AICPA; las fuentes secundarias discrepan entre CC5.1, CC6.3 y gestión de cambios.
- **Estado:** parcial / no-verificable. **Clase:** S. **Calidad:** RD.
- **Evidencia empírica de que separar constructor y verificador reduce errores en agentes:** sin-evidencia como pipeline completo. Solo están los papers de autopreferencia y MAST ya registrados en F05. No leí DeepSWE (arXiv 2607.07946), que audita verificadores de benchmarks.

### 4. Aprobación humana
- **Afirmación:** Anthropic, auto-mode (2026-03-25): los usuarios aceptan el 93 % de los prompts manuales ("approval fatigue"). El clasificador deja pasar el 17 % de acciones "overeager" reales (n=52) y el 5,7 % de exfiltración sintética (n=1.000). Escala al humano tras 3 denegaciones seguidas o 20 totales.
- **Estado:** confirmado-primaria. **Fuente:** anthropic.com/engineering/claude-code-auto-mode
- **Clase:** E. **Calidad:** RS pero es el vendor midiendo su producto; no citar como evidencia fuerte.
- **Afirmación:** Anthropic, autonomía en la práctica (2026-02-18): el auto-approve total pasa de ~20 % en usuarios nuevos a más de 40 % hacia las 750 sesiones. Las interrupciones suben de 5 % a 9 % por turno. Solo el 0,8 % de las acciones parece irreversible.
- **Estado:** confirmado-primaria. **Fuente:** anthropic.com/research/measuring-agent-autonomy
- **Clase:** E. **Calidad:** RS, vendor, medición sobre usuarios de Claude Code.
- **Implicancia:** con la experiencia, la aprobación por acción se vuelve monitoreo. Una puerta que se dispara siempre pierde atención, así que conviene gatear solo lo irreversible.
- **Afirmación:** estudio de usuarios (arXiv 2608.27443, un solo autor, v2 2026-10-30): n=113 personas sin perfil de software, 18 acciones simuladas con 7 sobrepasos. La aprobación por acción aprobó el 40,3 % de los sobrepasos (96/238), el modo automático 46,1 % y las políticas del usuario 66,8 %. Las políticas bloquearon 20,1 puntos menos que la aprobación por acción.
- **Estado:** confirmado-primaria (solo abstract). **Clase:** E. **Calidad:** RD (preprint, simulación, no profesionales).
- **Implicancia:** la aprobación humana por acción deja pasar sobrepasos y ninguna alternativa probada fue mejor. Medir la tasa real de rechazo de nuestros revisores.
- **Afirmación:** "Approve What, Exactly?" (arXiv 2610.21063, 2026-10-15). En una auditoría de 10 runtimes de agentes ninguno daba registros de aprobación verificables por terceros, y en 4 de 8 los argumentos podían cambiar después de aprobar. Una tarjeta de aprobación generada por el sistema bajó el éxito de narraciones falsas de 0,54 a 0,03. El flooding sigue funcionando 0,45 a 0,60 contra un aprobador modelado.
- **Estado:** confirmado-primaria (solo abstract). **Clase:** E. **Calidad:** RD (preprint, 27.108 pruebas guionadas, aprobadores simulados).
- **Implicancia:** respalda aprobar un efecto exacto (plan guardado con hash) mostrado por el sistema, no por el agente.
- **Afirmación:** OWASP ASI09 recomienda puertas según riesgo, "plain-language risk summaries" en lugar de racionales del modelo, y bloquear efectos durante la vista previa. Clase S, prescripción, sin medición.

### 5. Identidad y credenciales
- **Afirmación:** AWS, confused deputy: cuando un tercero atiende a muchos clientes, el ExternalId debe ser único por cliente y "controlled by Example Corp, not its customers". No es un secreto. Se exige en la trust policy con `sts:ExternalId`.
- **Estado:** confirmado-primaria. **Fuente:** docs.aws.amazon.com/IAM/latest/UserGuide/confused-deputy.html
- **Clase:** P (estable). **Calidad:** RS, prescripción de vendor.
- **Implicancia:** nuestro caso es el del tercero. El ExternalId lo genera y guarda la fábrica, fuera del modelo, por cliente.
- **Afirmación:** GCP WIF reemplaza claves de service account por un token federado y luego un token OAuth de corta vida. Se limita con attribute conditions y recomienda "a separate workload identity pool for each non-Google Cloud environment" (dev, staging, prod). Sobre audience: la página no lo describe.
- **Estado:** confirmado-primaria. **Fuente:** docs.cloud.google.com/iam/docs/workload-identity-federation
- **Clase:** P. **Calidad:** RS.
- **Afirmación:** Entra Agent ID (páginas actualizadas 2026-11-17) separa sponsor (responsable de negocio, obligatorio), owner (administrador técnico) y los roles Agent ID Administrator y Developer. Los modos de instancia están en preview. Extender las protecciones de Entra a agentes requiere una licencia de Agent 365.
- **Estado:** confirmado-primaria. **Fuente:** learn.microsoft.com/entra/agent-id/what-are-agent-identities y /agent-owners-sponsors-managers (por búsqueda de Learn)
- **Clase:** P. **Calidad:** RS. Pendiente de licencias: ver cola de verificación.
- **Errores comunes:** AWS lista credenciales estáticas largas, políticas `*` y que el agente pueda modificar sus propias políticas. La encuesta CSA (2026-03-24, n=228, enero de 2026) reporta 43 % de cuentas de servicio compartidas, 31 % de agentes bajo identidad humana y 74 % con más acceso del necesario. Esa encuesta la financió Aembit, que vende gestión de identidad: es señal, no evidencia fuerte. Clase D, RD, autorreporte.

### 6. Roles humanos mínimos
- IAPP y Credo AI (publicado 2025-04-16, campo en primavera de 2024, n=671, 45 países): la responsabilidad de gobernanza de IA está en privacidad (22 %), legal y compliance (22 %) e IT (17 %), y "no clear best practice". Clase D, V.
- Puppet 2026 (capítulo leído): no da composición de equipos, n ni patrocinador. Los datos de roles de platform engineering que vi son de 2023 a 2024 y no los leí.
- Lo más cercano a una taxonomía es Entra Agent ID (sponsor, owner, administrador, desarrollador), que es producto.
- **Estado:** sin-evidencia sobre una lista mínima de roles para una fábrica de agentes.

## Lo que no se pudo verificar
- PDF de OWASP, texto de CISA, ISO/IEC 42001, AICPA TSP 100.
- Cuerpo del post de AWS sobre agentes de código (truncado) y subpáginas de AWS Prescriptive Guidance.
- PocketOS y el boletín AWS-2025-015 (Amazon Q): solo secundarias. El boletín indicaría un token de GitHub con alcance excesivo; no lo abrí.
- Que un plan guardado de Terraform falle si el state cambió: la página de `apply` no lo dice. Pendiente de verificar.
- "Habituation at the Gate" (un blog lo cita): no hallé el paper.

## Hipótesis a probar
- Medir tasa de aprobación, tiempo por aprobación y rechazos por revisor desde el primer cliente; una tasa cercana a 100 % es alarma.
- Que la puerta de apply muestre un resumen generado por el sistema y ate la aprobación al hash del plan.

## Cierre
- **Se confirma:**
- Credenciales por tarea, con vencimiento y fuera del modelo, con ExternalId o WIF por cliente.
- Apply fuera del agente con plan guardado aprobado por una persona.
- Aprobación humana reservada a lo irreversible.
- Aislamiento por cliente.
- Todos los incidentes con causa identificable tuvieron credenciales sobredimensionadas, o backups y state en el mismo dominio de falla.
- **Se matiza:**
- Constructor ≠ verificador ≠ aprobador es principio de control interno. Lo que DORA respalda es revisor ≠ autor con evidencia registrada. No hay evidencia de que un tercer rol de aprobación humana externa mejore la calidad, así que no sumarlo por defecto.
- La aprobación humana por acción no basta (93 % aprobado; 40,3 % de sobrepasos aprobados en un estudio chico). Hay que atarla al efecto exacto y mostrarla desde el sistema.
- Los marcos de auditoría no dicen cómo aplicar la separación a actores no humanos: se documenta como control compensatorio.
- Los seis roles humanos no tienen respaldo ni refutación. Entra sugiere separar sponsor (dueño de la app), owner técnico y administrador.
- **Se refuta:** ninguna decisión. Sí hay una corrección de cita: "least agency" no figura en las páginas primarias de OWASP que leí.
- **Sin evidencia:**
- Eficacia empírica del mínimo privilegio y de la separación constructor/verificador en agentes.
- Qué diseño de diálogo de aprobación funciona con revisores profesionales.
- Lista mínima de roles de una fábrica de agentes.
- ISO 42001 y SOC 2 aplicados a agentes.
