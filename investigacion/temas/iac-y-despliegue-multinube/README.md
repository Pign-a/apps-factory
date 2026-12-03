# IaC y despliegue multinube

Última revisión: 2026-11-27

## Alcance

Qué herramienta de infraestructura como código y qué modelo de despliegue convienen para infraestructura escrita por agentes, en nuestro tenant o en el del cliente.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- Terraform y OpenTofu y CloudFormation tienen plan guardado con aprobación. En Azure con Bicep no hay equivalente documentado: el what-if de un Deployment Stack vence en 1 a 3 horas y solo informa (IAC-002). Esto inclina la herramienta de Azure hacia Terraform u OpenTofu.
- No hubo cambio de licencia de Terraform en 2026. IBM compró HashiCorp (2025-02-27) y OpenTofu (MPL-2.0, Linux Foundation) es la alternativa abierta. Bicep es solo Azure y CDK solo AWS (IAC-001).
- La IaC de modelos tiene 3,2 a 3,9 veces más vulnerabilidades en un preprint, y un lazo de reparación puede introducir regresiones: hay que escanear el plan final, no solo cada iteración (IAC-003).
- Los escáneres son código de terceros dentro del pipeline (Trivy se comprometió en marzo de 2026): correrlos sin credenciales de nube y con versiones fijadas por SHA (IAC-004). Los servidores MCP de IaC sirven para documentación y validación, no para aplicar (IAC-005).
- Acceso de un tercero: AWS con ExternalId único por cliente y AWSRevokeOlderSessions; GCP con un pool y proveedor de WIF por cliente. No hay equivalente nativo de Lighthouse en AWS ni GCP (IAC-006).
- Recomendación provisional del informe, sujeta a revalidación: OpenTofu por defecto en las tres nubes con plan guardado, escaneo sin credenciales y apply por una persona fuera del agente; Terraform solo si el cliente lo exige; Bicep solo si exige Managed Application. Pipeline en nuestro tenant con un runner y credenciales por cliente, aislado; para clientes regulados o de baja confianza, que el cliente ejecute el pipeline con nuestro plan firmado.

## Preguntas abiertas

- Respuestas de la FAQ de BUSL sobre consultoras: leer la FAQ completa (ronda 12).
- Si OpenTofu rechaza en la práctica un plan obsoleto, y si Pulumi y CloudFormation lo hacen.
- Comparación de aplicar desde nuestro tenant frente al del cliente (IAC-008).

## Qué caduca y cuándo

P: al decidir.

## Fuentes

- [2026-11-27 · investigacion · herramienta-iac-y-despliegue-multinube](fuentes/2026-11-27_investigacion_herramienta-iac-y-despliegue-multinube.md) (F40, ronda 9). Temas relacionados: `plataforma-microsoft`, `liberacion-y-retiro`, `contencion-de-agentes`.
