---
id: F06
tipo: validacion
tema: metodo-de-producto
temas_secundarios: []
fecha: 2026-11
ronda: 2-validacion
estado: sin-editar
---

# Validación, ronda 1 (c)

> Informe de un agente de investigación (noviembre 2026). Sin editar. Las fuentes marcadas como secundarias o vendor no son evidencia fuerte.

**Nota de método.** Leí las páginas originales con WebFetch y WebSearch. El resumen de la página que devuelve WebFetch es de un modelo auxiliar y no es la página literal. No pude leer el texto completo del artículo de CACM (403). Tampoco encontré el post de LinkedIn de Ricardo Alfaro (SIN EVIDENCIA, no verificado).

## P1. Qué dice cada fuente
**Blank, steveblank.com, 25-sep-2026 (parte 2 de 4, reposteo de Poets&Quants; opinión informada).**
- El término correcto es "Initial **Untested** Product" (no "Unproven"). La traducción "Producto Inicial No Probado" es fiel. Mi búsqueda no halló "Unproven" en ninguna fuente.
- IUP es el producto que la IA genera el día uno, sin contacto con clientes. Blank dice que el MVP "ya no es evidencia confiable de customer discovery" ni prueba de competencia técnica.
- Los datos que aporta son descriptivos: Lean LaunchPad desde 2011 e I-Corps en más de 100 universidades. No aporta mediciones del efecto de la IA.
- La parte 1 (P&Q, 21-sep-2026) cuenta el caso. En primavera 2026 los primeros ocho equipos mostraron productos completos el día uno. Blank habla de "evidence theater" y "learning debt". Dice que antes se entrevistaba a 10-15 personas por semana y que los equipos de la era IA pivotaban tarde.
- La glosa del curso, según una búsqueda web que no abrí, define IUP, "IUP snippets" y compuertas go/no-go.
- Gothelf (11-may-2026, opinión) atribuye a Blank el cuello de botella en el "juicio" y la frase "denial of service". No pude confirmar esa frase en el texto de Blank. Gothelf también menciona un "Minimum Productive Outcome", que tampoco confirmé.

**Araujo, 19-oct-2026.** Es un resumen divulgativo de Blank. No aporta datos propios. Lo suyo es el encuadre "la IA acelera productos, no negocios".

**CACM, M. Speicher, oct-2026 (DOI 10.1145/3803868; opinión).** No pude leerlo completo; me baso en el abstract y en resúmenes de terceros.
- **No coincide con lo que se le atribuye.** El artículo no propone MMP/MDP/MVLP/MVE. Los critica como reemplazos y defiende "recuperar" el MVP.
- Su diagnóstico: los equipos no acuerdan qué es "mínimo" y "suficientemente bueno".
- Implicancia para el diseño: usar esos acrónimos como definiciones de "terminado", pero no citar a CACM como respaldo.

**Dualboot, Ben Gilman (sin fecha; marketing de consultora).**
- MVB es la combinación mínima de producto, precio, operaciones y go-to-market para demostrar que el negocio funciona.
- Es la fase siguiente al MVP, no una alternativa.
- No cita evidencia externa. Sus plazos (8-12 semanas) no tienen fuente. La página cierra promocionando servicios.

## P2. ¿El cuello de botella pasa a validar? **CONFIRMA (matiz: la evidencia es indirecta)**
- Kohavi (Bing/Microsoft, 2013 y 2020, primario): menos de un tercio de las ideas mejora la métrica objetivo. Las presentaciones de 2012 hablan de 60-90% según el dominio. Se sostiene en grandes plataformas, pero no es una cifra universal. https://blogs.bing.com/search-quality-insights/2013/08/08/large-scale-experimentation-at-bing
- Pendo 2019 (vendor, 615 suscripciones): 80% de las funciones se usa poco o nada. Cuenta solo lo que Pendo etiqueta. https://www.pendo.io/resources/the-2019-feature-adoption-report/
- Standish 45%+19%: solo la hallé en un blog secundario. No verificado.
- CB Insights: 42% de los post-mortem cita "sin necesidad de mercado". Son autorreportes de 101 a 242 fundadores. Lo leí en cobertura secundaria. https://www.inc.com/erik-sherman/42-percent-of-startups-that-fail-trip-over-this-one-critical-avoidable-point.html
- DORA 2025: la IA amplifica; sube el throughput pero también la inestabilidad de entrega. Lo leí en resúmenes secundarios, no en el informe. https://dora.dev/dora-report-2025/
- Cagan: los equipos "de features" se juzgan por output y los empoderados reciben problemas, no soluciones (fuente: svpg.com/product-vs-feature-teams). Los casos de Cutler y Perri no los pude confirmar: SIN EVIDENCIA. Hay un contrapunto en Lenny's Newsletter: las feature teams no son siempre erróneas.
- Torres: tests de supuestos baratos. La IA sirve para prototipar solo después de identificar la oportunidad (producttalk.org).
- **Contraevidencia.** Construir rápido para aprender sigue siendo válido si el artefacto es desechable y se lee como hipótesis. Kohavi y Torres lo respaldan. Blank y Gothelf atacan el producto tratado como evidencia, no el prototipo barato.
- Ninguna fuente que hallé mide una reducción causal del costo de construir. Todo es opinión de expertos más datos pre-IA.

## P3. Fábrica interna: **MATIZA**
- Hay menos riesgo de mercado y de monetización, así que el MVB no aplica. El riesgo de adopción y de valor sí aplica.
- Microsoft Learn (platform engineering, "product mindset") y Forrester respaldan tratar la plataforma como producto con usuarios internos como clientes. https://learn.microsoft.com/platform-engineering/about/product-mindset
- Adopción: Backstage ("10% de adopción" frente a "99% en Spotify") proviene de blogs sin fuente primaria. SIN EVIDENCIA fiable de cifras.
- Un riesgo adicional para fábricas internas: al ser "gratis", el solicitante no paga costo de oportunidad y puede pedir sin pensar.
- Retiro de herramientas internas y build-vs-buy: SIN EVIDENCIA hallada.

## P4. Prácticas con respaldo
| Práctica | Fuente |
|---|---|
| Hipótesis y resultado antes de construir | Gothelf (outcomes primero); Amazon PR/FAQ, aboutamazon.com |
| Presupuesto de tiempo y circuit breaker | Shape Up, basecamp.com/shapeup (appetite; cancela si no termina en el ciclo) |
| Discovery continuo y árbol de oportunidades | Torres, producttalk.org |
| Medir adopción (WAU/MAU, drop-off) | Pendo y Kyndryl sobre producto interno (blog, opinión) |
| Inventario, owner y retiro por inactividad | Microsoft Power Platform CoE |

## P5. Sprawl y slop: **CONFIRMA**
- Red Access, mayo-2026 (vendor con producto, metodología no explicada): más de 380.000 activos en plataformas de vibe-coding, unos 5.000 corporativos y más de 2.000 con datos sensibles. Muchos tenían acceso admin por defecto. https://thehackernews.com/2026/05/what-2000-exposed-vibe-coded-apps.html
- Retool 2026 (vendor, cifras vía Zeltser): 60% construyó software fuera de IT; solo 8% califica su gobernanza como fuerte. https://retool.com/blog/ai-governance-report-2026
- CSA (jun-2026, research note): detalla brechas de gobernanza en vibe-coding. No verifiqué sus cifras primarias.
- Microsoft Learn (actualizado 2026): el CoE Starter Kit "ya no se mantiene" y sus capacidades pasaron al admin center. Recomienda inventario, detectar apps huérfanas (apps sin dueño siguen funcionando, flujos huérfanos se detienen), notificación de inactividad y managed environments. https://learn.microsoft.com/en-us/power-platform/guidance/coe/overview
- Agent 365 / Entra Agent ID: registro de agentes con propietarios, revisiones de acceso y ciclo de vida. Aplica a los agentes mismos. Hay que registrarlos explícitamente y requiere licencia. https://learn.microsoft.com/en-us/entra/agent-id/agent-registry-convergence

## Etapas o puertas que deberíamos agregar
1. **Compuerta de intake:** hipótesis, métrica de éxito, dueño con nombre, fecha de caducidad y presupuesto (Amazon PR/FAQ, Gothelf, Shape Up).
2. **Clasificación por tipo:** prototipo desechable (etiquetado como "IUP", con vencimiento automático) frente a producto sostenido (con dueño, seguridad y operación).
3. **Compuerta de promoción** de prototipo a producto: solo con evidencia conductual de uso, no con una demo (Blank).
4. **Medición post-liberación** a 30/60/90 días (adopción, retención) contra la métrica declarada.
5. **Retiro por inactividad** con notificación al dueño y reasignación o borrado (CoE).
6. **Inventario y registro** de apps y agentes con dueño y revisión periódica (CoE, Agent 365).

## Prácticas que no teníamos en cuenta
1. Circuit breaker de Shape Up: cancelar por defecto lo que excede el presupuesto de tiempo. https://basecamp.com/shapeup/4.5-appendix-06
2. "Learning debt" (Blank): acumular productos sin evidencia es una deuda aparte del costo técnico. Es un concepto de opinión, sin medición.
3. Recompensar el detenerse y re-acotar (Gothelf, 2026), porque la velocidad supera la validación.
4. Rendición de cuentas por dueño de apps huérfanas y notificación de inactividad (Microsoft CoE).
5. Los "IUP snippets" de Blank: probar una sola hipótesis de valor sin mostrar el producto completo. Procede de la glosa del curso, citada vía búsqueda web y no verificada en la fuente.
