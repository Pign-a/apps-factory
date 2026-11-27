# Agentes de GitHub frente a Foundry

Última revisión: 2026-11-27

## Alcance

Si conviene usar los agentes de GitHub Enterprise (cloud agent, Agent HQ) frente a agentes hospedados de Foundry o un SDK propio, como piezas de la fábrica.

## Qué sabemos hoy

Las cifras están en [../../registro/hallazgos.md](../../registro/hallazgos.md). Si algo de acá contradice el registro, vale el registro.

- GitHub cloud agent cubre bien un rol: implementador de issue a PR, con sandbox, una rama por tarea, sin push directo y con workflows que esperan revisión humana. Disponible (GA) en planes pagos desde 2026-10-28 (GHB-001, GHB-004).
- Los agentes hospedados de Foundry son un runtime, no un agente de código: no traen repositorio, ramas ni PR. Aportan VM aislada por sesión, identidad Entra y salida por la VNet del cliente, con regiones como Brazil South (GHB-005).
- La API de tareas de GitHub (preview) no acepta tokens de GitHub App: una orquestación desatendida necesitaría una cuenta técnica (GHB-001).
- El streaming de sesiones de GitHub no documenta tokens ni costo, así que no alcanza solo para la auditoría por llamada que pedimos (GHB-002).
- El firewall del cloud agent es parcial y no reemplaza la puerta única de la fábrica (GHB-004).
- Recomendación provisional del informe, sujeta a revalidación: implementador sobre repositorios en GitHub con el cloud agent o con Claude o Codex vía Agent HQ; verificador distinto y de solo lectura en Foundry o SDK propio con otro modelo; pruebas por CI determinista; credenciales de nube solo en Foundry o SDK, nunca en GitHub; y un orquestador propio con un adaptador por motor que alimente un mismo registro de auditoría. Cambiaría si la API de tareas acepta tokens de aplicación, si el streaming incluye tokens y costo, o si Microsoft publica la tarifa de los agentes hospedados.

## Preguntas abiertas

- Asiento de colaboradores externos y de una cuenta técnica; retención de logs y prompts; límites de concurrencia; facturación en pesos e impuestos (ver la cola de verificación).
- Tarifa de cómputo de los agentes hospedados de Foundry.

## Qué caduca y cuándo

P: al decidir. GitHub y Microsoft cambiaron funciones y precios varias veces en 2026.

## Fuentes

- [2026-11-27 · investigacion · agentes-de-github-vs-foundry](fuentes/2026-11-27_investigacion_agentes-de-github-vs-foundry.md) (F31, ronda 7). Temas relacionados: `plataforma-microsoft`, `auditoria-y-observabilidad`, `proceso-y-arquitectura`.
