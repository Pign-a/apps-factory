# Protocolo de investigación

Reglas para cualquier agente o persona que agregue, actualice o use investigación en este repositorio. Léelo completo antes de buscar nada.

## 1. Para qué se investiga

Cada decisión de diseño de Forward Factory se contrasta con evidencia con fuentes. La evidencia puede confirmarla, matizarla o refutarla. No se investiga para confirmar lo que ya se decidió: si una fuente contradice una decisión, se dice.

## 2. Clases de hallazgo y cuándo caducan

| Clase | Código | Qué es | Cuándo se revalida |
|---|---|---|---|
| Estructural | S | Razonamiento o principio que no depende de la tecnología del momento (por ejemplo, quien construye no verifica). | Solo si aparece evidencia que lo contradiga. |
| Empírica sobre modelos | E | Medición del comportamiento de modelos o agentes (benchmarks, productividad, jueces, trampas en tests). | Con cada generación de modelos, o a los 6 meses, lo que ocurra antes. |
| De producto | P | Estado de un servicio, licencia, precio, región o programa. | Al momento de decidir o comprar. Es lo que más rápido envejece. |
| Dato de mercado | D | Cifra de una encuesta, estudio o informe, con fecha y muestra. | Cuando sale una nueva edición, o al citarla a un cliente. |

Cada hallazgo lleva una sola clase. Si una afirmación mezcla clases, se parte en dos.

## 3. Estado de verificación

Todo hallazgo del registro tiene uno de estos estados:

- `confirmado-primaria`: el agente abrió la fuente original y vio el dato.
- `confirmado-secundaria`: el dato se vio en un medio o resumen que cita la fuente, pero no en la fuente.
- `corregido`: la cifra o el encuadre original estaban mal. Se anota la versión correcta.
- `parcial`: se confirmó una parte.
- `no-verificable`: no se pudo abrir ni contrastar.
- `descartado`: no se encontró en ninguna fuente o es incorrecto. No se cita.
- `sin-evidencia`: se buscó y no hay nada. Es un resultado válido y se registra.
- `supuesto-asumido`: no hay evidencia ni se puede conseguir con nuestros medios, y se decide avanzar igual. Se registra el supuesto, el riesgo si es falso y qué lo invalidaría.

"Leído" significa que se abrió la página o el PDF. Un resumen de buscador no cuenta como leído. El resumen que devuelve la herramienta de lectura de páginas lo produce un modelo auxiliar: los fragmentos entre comillas hay que cotejarlos antes de ponerlos en un documento a un cliente.

## 4. Calidad de la fuente

Marcar siempre:

- **Fecha** del dato y fecha de publicación, si difieren (trabajo de campo contra publicación).
- **Muestra** (n), región y quién la financió.
- **Quién la produce**: vendor, consultora que vende el servicio, analista, academia, organismo público, prensa.
- **Calidad**: reciente-sólida (RS), reciente-débil (RD), vieja (V). Una fuente es vieja si precede a la generación de modelos vigente. En 2026 conviene preferir fuentes de 2026.
- **Tipo de dato**: medición, autorreporte, predicción o prescripción. Una predicción de analista no es una tasa observada.

No se cita como evidencia fuerte: cifras de vendors sobre su propio producto, estudios pagados por quien vende la solución, encuestas autoseleccionadas, y predicciones tratadas como mediciones.

## 5. Cómo investigar

1. Mirar primero `registro/hallazgos.md` y el README del tema. Si el dato ya está verificado y vigente, no se repite la búsqueda.
2. Escribir el brief con `plantillas/brief-agente.md`. Un brief sin contexto produce informes sin foco.
3. Buscar la fuente primaria. Si falla (403, 503, binario), probar el comunicado de prensa, el newsroom, el PDF directo, arxiv, NBER o SSRN, y medios que citen textual. Si un sitio rechaza la lectura, no insistir en ese sitio.
4. No inventar URLs, números de artículo ni fragmentos. Si no se leyó, decirlo.
5. Entregar con `plantillas/informe.md`.
6. Registrar el informe y actualizar el repositorio (sección 6).

Los informes que corren en paralelo no deben solaparse: dividir por tema o por conjunto de cifras.

## 6. Cómo se agrega y actualiza

El informe crudo no se edita nunca. Lo que cambia es el registro y el resumen del tema.

**Nueva investigación sobre un tema existente**
1. Guardar el informe en `temas/<tema>/fuentes/AAAA-MM-DD_<tipo>_<slug>.md` con el encabezado de metadatos de la plantilla.
2. Agregar o actualizar las filas de `registro/hallazgos.md`. Si reemplaza un hallazgo viejo, el viejo pasa a estado `reemplazado` y apunta al nuevo con `reemplazado-por`.
3. Actualizar `temas/<tema>/README.md`: conclusiones, preguntas abiertas, fecha de última revisión.
4. Agregar una línea a `registro/rondas.md`.
5. Si quedó algo sin cerrar, agregarlo a `registro/cola-de-investigacion.md` con su tratamiento (ver sección 10). Nada se deriva a una persona.

**Actualizar un tema ya investigado**: es una investigación nueva del mismo tema. No se reescribe el informe anterior. El README del tema indica qué fuentes siguen vigentes y cuáles quedaron superadas.

**Tema nuevo**: copiar `plantillas/tema.md` a `temas/<nombre-del-tema>/README.md`, crear la carpeta `fuentes/` y agregar el tema a la tabla de `README.md`. Los nombres de tema van en minúsculas, con guiones y sin tildes.

**Tipo de investigación nuevo**: se agrega a la tabla de tipos de la sección 7. No hace falta cambiar la estructura.

## 7. Tipos de informe

| Tipo | Para qué |
|---|---|
| `investigacion` | Primera exploración de una pregunta. |
| `validacion` | Contrasta una decisión de diseño ya tomada. |
| `revalidacion` | Repite una validación porque pasó tiempo o cambió la generación de modelos. |
| `verificacion` | Comprueba cifras ya citadas contra la fuente original. |

## 8. Cómo citar a un cliente

Solo se cita lo que en el registro figure como citable. Si dice "con atribución", se nombra la fuente y la fecha. Si dice "vía medio", se escribe "según X, citado por Y". Lo que figure como "no" no se usa. Ante la duda, consultar `registro/correcciones-de-cifras.md`.

## 9. Idioma y estilo

Los informes y registros se escriben en español rioplatense neutro, con cifras exactas y sin adjetivos de ánimo. Los nombres de modelos, productos y fuentes se dejan como los escribe la fuente. Las fechas se escriben AAAA-MM-DD.

## 10. Quién valida

**Nada se valida contra personas.** Toda la investigación la hacemos nosotros, con fuentes y con medición propia. Esto cambia cómo se cierra cada pendiente:

1. **Se resuelve leyendo la fuente primaria.** Normas, documentación oficial, términos completos, manuales y informes originales. Cuando el tema es legal, tributario o laboral, se lee el texto de la norma y se registra la lectura propia con el artículo citado y la salvedad de que es una lectura y no asesoramiento. No se escribe "consultar a un abogado", "validar con un contador" ni "confirmar con el representante".
2. **Se resuelve midiendo en la propia fábrica.** Lo que ninguna fuente publica (costo por entrega, tasa de violación de reglas, tiempo de revisión, varianza) se mide con pruebas internas que armamos nosotros, con el conjunto propio de evaluación.
3. **Se registra como supuesto asumido.** Si no hay fuente ni se puede medir antes de decidir (conversión de ventas, precio de mercado, capacidad por FDE), se marca `supuesto-asumido` con el riesgo y qué lo invalidaría, y se sigue.

La columna "Citable" del registro no depende de que alguien lo valide: depende de si la fuente primaria se leyó.
