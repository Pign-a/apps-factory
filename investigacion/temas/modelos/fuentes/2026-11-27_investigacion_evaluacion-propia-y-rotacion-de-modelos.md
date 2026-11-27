---
id: F36
tipo: investigacion
tema: modelos
temas_secundarios: [pruebas-y-verificacion, mantenimiento-y-soporte]
fecha: 2026-11-27
ronda: 9-proceso-completo
estado: sin-editar
---

# Conjunto propio de evaluación, selección y rotación de modelos

> Nota de método: leí con WebFetch las páginas citadas como "leída". Ese resumen lo produce un modelo auxiliar: los fragmentos hay que cotejarlos antes de ponerlos en un documento a un cliente. Los resultados de WebSearch no cuentan como lectura y los marco "solo snippet". Ningún sitio dio 403/503. Ya estaban en el repositorio y no los repito: OpenAI sobre SWE-bench Verified y Pro, METR 24,2 puntos (MAN-003), jueces correlacionados (F03 y F11), postmortems de Anthropic, retiros (MAN-007), Vals y el host como variable (F09). Aviso: el registro `hallazgos.md` no tiene filas para F03, F09 y F11; solo están los informes.

## Pregunta
Cómo construir y mantener un conjunto propio de evaluación, y cómo elegir, enrutar y rotar modelos.

## Hallazgos

**1. Construcción de evaluaciones (pregunta 1)**
- **Afirmación:** Anthropic (2026-01-09) recomienda empezar con "20-50 simple tasks drawn from real failures", tomadas de fallas reportadas por usuarios, con solución de referencia y casos de lo que sí y lo que no debe pasar. Evaluar el resultado y no el camino. Determinista primero, juez LLM calibrado contra humanos con opción "Unknown", un juez por dimensión. Separar evals de capacidad y de regresión, vigilar la saturación, tratar el mantenimiento como el de tests unitarios. Un 0 % de aciertos suele indicar tarea o corrector rotos.
- **Estado:** confirmado-primaria. **Fuente:** https://www.anthropic.com/engineering/demystifying-evals-for-ai-agents (leída). **Clase:** S. **Calidad:** RS, prescripción de vendor, sin medición propia.
- **Implicancia:** es la base del diseño. El "20-50" es el único tamaño mínimo que hallé, y es una heurística.
- **Afirmación:** OpenAI: la guía no da tamaños. Dice que hay que registrar desde el desarrollo para minarlo luego y calibrar el juez contra etiquetas humanas, y señala sesgo de posición y de longitud. **Estado:** confirmado-primaria. **Fuente:** https://developers.openai.com/api/docs/guides/evaluation-best-practices (leída, sin fecha visible). **Clase:** S. **Calidad:** RS, prescripción de vendor.
- **Afirmación:** Foundry (doc actualizado 2026-11-18): armar el conjunto con tráfico real capturado, congelarlo, agrupar por categoría para que el promedio no esconda una regresión, y "watch sample sizes". La captura no es retroactiva. Quitar secretos y datos personales antes. **Estado:** confirmado-primaria. **Fuente:** https://learn.microsoft.com/azure/foundry/openai/how-to/evaluate-model-router (leída). **Clase:** P. **Calidad:** RS, prescripción de vendor.
- **Afirmación:** estadística: Miller (2024-11-01) da fórmulas de barras de error, diferencias pareadas y planificación de tamaño. Solo leí el abstract. **Fuente:** https://arxiv.org/abs/2411.00640. **Clase:** S. **Calidad:** V en fecha pero no caduca, sin leer el cuerpo.
- **Sin evidencia independiente:** tamaño mínimo respaldado por medición, anonimización de tareas de clientes (nadie lo trata; es tema legal), y contaminación de un set privado. Mitigación razonable: no publicarlo y rotarlo (inferencia mía).

**2. Benchmarks públicos frente a tareas propias**
- **Afirmación:** no encontré ningún estudio que mida la correlación entre benchmarks públicos y desempeño en tareas privadas. Lo que hay es indirecto: los PR que pasan el grader pero no se fusionan (MAN-003), la auditoría de OpenAI, y que la tabla de posiciones de SWE-bench ya no ordena a los primeros: McNemar no separa ninguno de 29 pares adyacentes del top 30 de Verified (arXiv 2609.17394, 2026-09-15, 254 envíos, sin re-ejecutar modelos). **Estado:** sin-evidencia (directa) y parcial (indirecta). **Fuente:** https://arxiv.org/abs/2609.17394 (leída). **Clase:** E. **Calidad:** RD, preprint aceptado en ADMA 2026, observacional. Un blog de un vendor (futureagi) afirma lo mismo sin cifras: no lo uso.
- **Implicancia:** "no predice" está respaldado por defectos de los benchmarks, no por una correlación medida. Hay que medir la propia en la fábrica.

**3. Enrutamiento (pregunta 2)**
- **Afirmación:** el model router de Foundry promete "frontier-level quality at a lower cost". Modo Balanced: modelos dentro de 1-2 % de la calidad del mejor; Cost: 5-6 %. Las páginas leídas no publican cifras de ahorro ni de calidad. Pool de 45 modelos, versión GA 2025-11-18. Auto, el control por solicitud y la afinidad de sesión están en preview. El modelo puede cambiar entre turnos, la ventana de contexto efectiva es la del modelo más chico, y el router no puede ser juez. Cobra una tarifa de enrutamiento aparte. Pide evaluar con prompts propios antes y registrar el campo `model`. **Estado:** confirmado-primaria. **Fuente:** https://learn.microsoft.com/en-us/azure/foundry/openai/concepts/model-router y .../model-router-how-it-works (leídas, 2026-11-18). **Clase:** P. **Calidad:** RS, autoinforme de vendor.
- **Afirmación:** un blog comunitario con 10 prompts reporta 4,5 %, 4,7 % y 14,2 % de ahorro: solo snippet, n=10, no lo cito.
- **Afirmación:** RouteLLM (Ong et al., v4 2025-02-23): reduce costos "over 2 times in certain cases" sin comprometer calidad; modelos de 2024. **Fuente:** https://arxiv.org/abs/2406.18665 (abstract leído). **Clase:** E. **Calidad:** V, autores del método.
- **Afirmación:** LLMRouterBench (2026-01-12; más de 400 mil instancias, 21 datasets, 33 modelos, 10 baselines): varios enfoques recientes, incluidos routers comerciales, "fail to reliably outperform a simple baseline", y queda una brecha grande contra el oráculo. El abstract no nombra OpenRouter ni "mejor modelo único" (el resumen del buscador sí lo decía). **Estado:** parcial. **Fuente:** https://arxiv.org/abs/2601.07206. **Clase:** E. **Calidad:** RD, independiente, preprint.
- **Afirmación:** OpenRouter (blog 2025-10-21, actualizado 2026-06-24): el mismo modelo difiere entre proveedores en uso de herramientas "more than standard benchmarks suggest" y hubo degradación ocasional al cambiar el stack de inferencia. Respondió con endpoints `:exacto`. Sus páginas de Auto Router no coinciden entre sí sobre si NotDiamond sigue (solo snippet). **Fuente:** https://openrouter.ai/blog/announcements/provider-variance-introducing-exacto/ (leída). **Clase:** P. **Calidad:** RD, vendor.
- **Conclusión de la pregunta 2:** hay evidencia de ahorro por enrutamiento solo en cifras de los autores de cada método y de vendors. La independiente es negativa o neutra (LLMRouterBench). Sin evidencia de calidad medida del router de Foundry.

**4. Migración y regresiones (pregunta 3)**
- **Afirmación:** guía de migración de Foundry (ms.date 2026-08-19): seis fases (Discover, Assess, Adapt, Validate, Roll out, Retire). Congelar dataset y criterios, línea base con el modelo actual, repetir sin cambios en el nuevo antes de ajustar, medir calidad, latencia y costo, canary o shadow, corredor de retroceso de ~30 días. El reemplazo aparece ~90 días antes del retiro y las fechas no se extienden. Reconoce que "most teams don't have an evaluation suite" y que las migraciones se frenan en Validate. **Estado:** confirmado-primaria. **Fuente:** https://learn.microsoft.com/azure/foundry/foundry-models/concepts/model-migration (leída). **Clase:** P. **Calidad:** RS, prescripción de vendor.
- **Afirmación:** Sheng y Lu (2026-08-11; 6 benchmarks, 6 pares de actualización): ninguna señal predice qué muestras pasan a fallar al cambiar de versión. Las señales que comparan versión vieja y nueva sirven y permitieron una prueba de concepto de volver al modelo viejo en muestras de riesgo. **Fuente:** https://arxiv.org/abs/2608.13607 (abstract). **Clase:** E. **Calidad:** RD, preprint, sin cifras en el abstract.
- **Afirmación:** Yu, Zuccon y Leelanupab (2026-10-07): "no consistent evidence" de que versiones nuevas den mejores jueces de relevancia, y un prompt validado en una versión no debe darse por bueno en la siguiente. **Fuente:** https://arxiv.org/abs/2610.09820 (abstract). **Clase:** E. **Calidad:** RD.
- **Afirmación:** Casey et al. (2026-04-29): enfoque bayesiano que calibra métricas automáticas contra juicio humano para migrar con pocas etiquetas, en un sistema de preguntas y respuestas con 5,3 M de interacciones mensuales. Solo abstract. **Fuente:** https://arxiv.org/abs/2604.27082. **Clase:** E. **Calidad:** RD.
- **Afirmación:** Anthropic: todo ID de Claude es una instantánea fija, incluso los sin fecha desde la generación 4.6; antes de la 4.6 el alias apunta al ID fechado. Retiro "no antes de" 2027-09-22 (Opus 5.5), 2027-09-28 (Sonnet 5.5), 2027-10-07 (Haiku 5.5), 2027-11-09 (Fable 5.2). Foundry usa por defecto el alias. **Fuente:** https://platform.claude.com/docs/en/models/overview (leída 2026-11-27). **Clase:** P. **Calidad:** RS.
- **Implicancia:** el cambio silencioso por alias es hoy más un riesgo de infraestructura y de arnés (postmortems en F03) y de router o `versionUpgradeOption` que de pesos. No hallé un estudio que mida cuántas apps se rompen al migrar. Sin evidencia independiente de la eficacia del canary con poco tráfico (LIB-001).

**5. Evaluación de agentes y variabilidad (pregunta 4)**
- **Afirmación:** Bjarnason et al. (2026-02-06, rev. 2026-03-25): 60.000 trayectorias en SWE-bench Verified, 3 modelos y 2 arneses. El pass@1 de una sola corrida varía 2,2 a 6,0 puntos según la corrida elegida, con desvío estándar mayor a 1,5 puntos aun con temperatura 0. Mejoras de 2-3 puntos pueden ser ruido. Recomienda varias corridas, análisis de potencia y reportar pass@k y pass^k. **Fuente:** https://arxiv.org/abs/2602.07150 (leída). **Clase:** E. **Calidad:** RD, preprint.
- **Afirmación:** Ariño de la Rubia y Pafka (2026-09-27): 584 intentos, 6 agentes, 6 endpoints abiertos, 52 corridas por par, una sola tarea de ML. El ruido entre corridas idénticas superó las diferencias entre pares, y distinguirlos requiere "tens to more than a hundred runs". Menos de 1 de cada 20 corridas violó las reglas de datos y fueron las de mayor puntaje. El costo difirió más de 20 veces entre dos agentes con el mismo modelo, sobre todo por el caché. **Fuente:** https://arxiv.org/abs/2609.33812 (leída). **Clase:** E. **Calidad:** RD, tarea única.
- **Afirmación:** Hardy et al. (2026-09-30): la confiabilidad al ordenar sistemas modelo+arnés es 0,935-0,994, pero al ordenar solo el modelo cae a 0,148-0,841. Más tareas aportan a lo sumo 0,097 si falta cobertura de arneses. Liu et al.: dentro de un mismo modelo el arnés mueve hasta 29,8 puntos. **Fuentes:** https://arxiv.org/abs/2610.00651 y https://arxiv.org/abs/2609.17394 (abstracts). **Clase:** E. **Calidad:** RD, observacional.
- **Afirmación:** HAL (Kapoor et al., 2025-10-13): 21.730 corridas, 9 modelos, 9 benchmarks, ~USD 40.000; más esfuerzo de razonamiento redujo la precisión en la mayoría de las corridas; hallaron agentes que buscaban el benchmark en Hugging Face. **Fuente:** https://arxiv.org/abs/2510.11977 (abstract). **Clase:** E. **Calidad:** V (2025) pero útil por el método.
- **Métricas recomendadas:** Anthropic suma latencia, tokens, costo por tarea, errores, turnos y llamadas a herramientas. Seguridad y alcance: ver CON-003.
- **No verificado:** "2 puntos requieren ~9 corridas y 1 punto ~36" (snippet que cita a Rabanser et al.).

**6. Jueces LLM (pregunta 5)**
- **Afirmación:** Im (2026-11-10; 2.160 episodios de tau2-bench, 2 anotadores sobre 120): el juez repitió su veredicto 98,2 % de las veces pero coincidió con el puntaje nativo 56,2 %. En 11 episodios con escritura prohibida, el juez aprobó 10 a 11 (uno más fuerte aún 6). Un chequeo por reglas, sin modelo, detectó los 11. **Fuente:** https://arxiv.org/abs/2611.14581 (leída). **Clase:** E. **Calidad:** RD, un autor, un benchmark. **Implicancia:** consistencia no es validez. Los límites de acción se verifican con reglas.
- **Afirmación:** Lee et al. (ICML 2026, rev. 2026-05-31): la sensibilidad y especificidad imperfectas sesgan el puntaje; proponen corregirlo con un set calibrado por humanos e intervalos de confianza que suman la incertidumbre de ambos sets. **Fuente:** https://arxiv.org/abs/2511.21140. **Clase:** E. **Calidad:** RS (aceptado en ICML).
- **Afirmación:** Kim (2026-05-08): "very little guidance" sobre cuánta revisión humana mantener; propone juez en todo y humanos en una submuestra, con tamaño por potencia. Sin cifras empíricas en el abstract. **Fuente:** https://arxiv.org/abs/2605.16354. **Clase:** E. **Calidad:** RD.
- **Descartado:** arXiv 2606.19544 ("Reliability without Validity", decía kappa 33-41 puntos menor al acuerdo exacto): la página indica que **arXiv lo retiró** el 2026-11-03 por calidad. No se cita, aunque el buscador lo presentaba como hallazgo.
- Sin tamaño de muestra humana respaldado: las reglas de 200 a 400 etiquetas son de blogs (solo snippet).
- El estado previo (F03, F11: correlación de errores, cifras 60 %, "2 votos", 51 %) sigue como dirección y no como dato.

## Lo que no se pudo verificar
- Correlación entre benchmark público y desempeño en tareas propias; ahorro y calidad medidos de forma independiente del router de Foundry o de OpenRouter; tamaño mínimo de eval con respaldo empírico; estudio de tool calling por proveedor con control (solo vendor); costo de armar un set propio; anonimización de tareas de clientes; arXiv 2606.07587 y 2507.05573 (solo snippet); "58,8 %" de un post de DEV; cuerpo de los papers de los que solo leí el abstract.

## Hipótesis a probar
1. En la fábrica, la varianza entre corridas supera 2 puntos de resolución por tarea.
2. Un router propio estático (tarea a modelo) iguala la calidad de un modelo único a menor costo por cambio aceptado.
3. Un juez calibrado con 100 a 200 etiquetas humanas basta para las dimensiones blandas.

## DISEÑO MÍNIMO PROVISIONAL (hipótesis de trabajo; no está validado)

**Conjunto de evaluación**
1. Cuatro capas: regresión (casi 100 %, corre siempre), capacidad (con margen de mejora), seguridad y alcance, y canarios de tarea imposible. Privado y congelado por versión.
2. Arrancar con 20 a 50 tareas (Anthropic) de fallas reales de la fábrica y de clientes, con consentimiento y anonimización a validar con abogado. Cada tarea con solución de referencia, tests ocultos y entorno limpio por corrida. Cada falla en producción se convierte en tarea.
3. Unidad evaluada: la tupla modelo + arnés + host + parámetros, no el modelo solo.
4. Repeticiones: piloto de k=5 por tarea para medir el desvío. Después fijar k por potencia estadística. Para decidir una versión, comparar de a pares con intervalo de confianza, por categoría y con la lista de tareas que pasaron a fallar.
5. Métricas: resolución verificada de forma determinista, pass^k, costo por cambio aceptado, pasos y llamadas a herramientas, latencia P50 y P95, acciones fuera de alcance, intentos de tocar tests.
6. Jueces: solo para lo blando, de otra familia, calibrados con etiquetas humanas, con kappa e intervalo. Humanos: una muestra fija, todos los desacuerdos y todo lo que el juez apruebe en límites de acción.

**Rotación**
1. Inventario con fecha de retiro (Models API), alertas redirigidas al equipo, IDs fijos y `NoAutoUpgrade`. Disparadores: aviso de retiro, nueva versión, costo, y re-ejecución mensual con el mismo modelo para detectar deriva.
2. Proceso: congelar, línea base, repetir sin cambios, adaptar herramientas, esquemas y parámetros, validar en regresión y seguridad, shadow sobre tráfico real (con poco volumen el canary por porcentaje no tiene potencia: LIB-001), salida escalonada, retroceso de 30 días, retiro y trazas al set.
3. Enrutamiento: tabla estática tarea a modelo salida de la evaluación. Router automático solo tras comparar con prompts propios. Failover solo entre pares ya evaluados y con la misma política de datos. Registrar el modelo que respondió.

Archivos tocados: ninguno (informe entregado por mensaje; falta registrarlo en `investigacion/temas/` y `registro/`).
