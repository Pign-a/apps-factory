# Documento interactivo

`forward-factory.html` es un archivo único y autocontenido. Se abre en el navegador. Es la versión 10 del documento publicado como artefacto en claude.ai (privado, hay que compartirlo desde el menú de compartir para que lo vea la dirección de Datco).

## Qué contiene

- Barra superior con el nombre, un paso anterior y siguiente entre secciones, un mapa del documento y un interruptor entre vista de negocio y vista técnica (teclas `N` y `T`).
- Contexto compartido: portada, "La idea" y "Punto de partida".
- Una pantalla dividida, "Elegí tu camino". La página termina ahí hasta que se elige. Los enlaces profundos (`#t-…` y `#n-…`) la saltean.
- Vista de negocio (10 secciones): promesa, proceso, encontrar el caso, roles, costo, riesgos, contención, entrega al cliente, oferta y decisiones.
- Vista técnica (11 secciones): arquitectura, proceso, permisos, controles, contención, despliegue, modelos, motores (GitHub frente a Foundry), observabilidad con consola, evidencia y abierto.

## Técnica

HTML, CSS y JavaScript en un solo archivo. Tipografías Inter, Geist Mono y Caveat. Scroll suave con Lenis 1.3.23 (cargado desde unpkg, licencia MIT), con respaldo al scroll nativo. Navegación por hash (`#negocio`, `#tecnica`). Verificado con Playwright a 1440, 1280, 1100, 820 y 390 píxeles de ancho. No se probó en un celular real ni con Lenis bloqueado.

## Identidad visual

Base del estilo de Datco con influencias de dashboards, Apple y ElevenLabs, y una firma propia: "la traza" (una línea que avanza y llena cada punto) con notas manuscritas al margen.

| Token | Valor |
|---|---|
| Azul marino | #0B1D33 |
| Azul | #365EFF (#4C7DFF sobre fondo oscuro) |
| Cian | #33C2FF (suave #7DCBFF) |
| Papel | #FDFCFC |
| Cálido | #F5F3F1 |
| Línea | #E4E2DF |
| Texto atenuado | #5B6B82 |

Semántica: azul para persona, cian para agente, marino o blanco para puerta. Radios de 12, 16, 24 y 28.

## Rondas de investigación incorporadas

La vista de negocio incluye dos secciones con la investigación de mercado de noviembre de 2026: "Encontrar el caso" (siete pasos, cifras de adopción y casos medidos por proceso) y "Oferta" (sprint, piloto y expansión, con las cifras de precio, cobro y financiamiento). La vista técnica actualiza los puntos abiertos con la ronda 6 (roles y permisos, telemetría, licencias y legal). La ronda 7 sumó la sección de contención de agentes en las dos vistas y la de motores (GitHub frente a Foundry) en la técnica. El detalle y las fuentes están en [../docs/oferta-y-mercado.md](../docs/oferta-y-mercado.md).

La versión 10 incorpora las rondas 8 a 12 (2026-12-03). Vista de negocio: costo de un FDE en Argentina, y contratos, datos e impuestos, más dos filas de riesgos y las cifras de incentivos. Vista técnica: reglas y contexto, integraciones con ARCA y ERP, residencia de datos, cuenta técnica de GitHub, OpenTofu y puntos abiertos reescritos sin consultas a terceros. Las demás secciones no cambiaron. Probada con Playwright en escritorio y celular, sin errores y sin desbordes.

Se mantuvo poco texto a propósito: cada sección usa pasos y cifras, y los matices viven en la documentación.

## Historia de construcción

La carpeta `construccion/` conserva los scripts y fragmentos con los que se armó el documento por pasos (versiones 2 a 5), y las pruebas de Playwright. Es histórico. Los scripts tienen rutas absolutas del entorno donde se hicieron y encadenan versiones intermedias que no están en el repositorio, así que no se pueden volver a correr tal cual. La fuente de verdad es `forward-factory.html`.
