---
id: F47
tipo: investigacion
tema: modelos
temas_secundarios: [mercado-argentina, plataforma-microsoft, legal-y-contractual]
fecha: 2026-11-27
ronda: 11-cierre
estado: sin-editar
---

# Español rioplatense y regiones sudamericanas para modelos (2026)

> Nota de método. Leí hoy: docs de Anthropic (multilingual, data residency, Foundry, Bedrock, Google), Microsoft Learn (Claude en Foundry, cuotas, regiones, latencia), docs de AWS y de Google Cloud, y OpenAI data residency. Las tablas de AWS y Google son HTML con íconos de tilde. Las bajé con curl y las leí con un script, porque el resumidor de WebFetch las truncaba. Dos PDF (Mayor-Rocher et al. y ESPANLI) los leí con pdftotext. Fallaron con 503: la revista Matraga (UERJ) y un PDF de JAIIO (404). Lo que viene de resúmenes de búsqueda lo marco "no leído". La tabla de AWS no muestra fecha. La de Google dice "Last updated 2026-11-24".

## Pregunta
¿Cómo rinden los modelos actuales en español rioplatense y en tareas argentinas? ¿Qué regiones, cuotas y residencia ofrecen Azure, Bedrock y Vertex para Claude, GPT, Gemini y modelos abiertos?

## Hallazgos: Parte 1, español

**1. Brecha inglés-español en benchmark traducido: casi nula.**
- Afirmación: Global-MMLU, Spanish como % del inglés del mismo modelo: Fable 5.2 99,8; Opus 5.5 99,3; Sonnet 5.5 99,0; Haiku 5.5 98,1. Pensamiento adaptativo en `max`; se excluye hasta 1,7 % de las preguntas.
- Fragmento: "Differences of less than about 1 percentage point are within measurement noise."
- Estado: confirmado-primaria. Fuente: platform.claude.com/docs/en/build-with-claude/multilingual-support (leída 2026-11-27).
- Clase E. Calidad RS, autorreporte de vendor. Es opción múltiple sobre MMLU traducido: no mide español de Argentina.
- Secundaria (capitalandcompute.net 2026-10-06, resumen leído): Opus 4.6 saca 94,0 en español contra 95,2 en inglés (Artificial Analysis); GPT-5.2 Thinking 0,913 en español (system card de OpenAI, escala distinta).
- Artificial Analysis, Multilingual Index Spanish (Global-MMLU-Lite, página sin fecha): cinco modelos empatados en 94. Son Gemini 3.1 Pro Preview, Gemini 3 Pro, Gemini 3 Flash, Opus 4.6 y Opus 4.5. No vi Claude 5.x ni GPT-6 en esa página. Calidad RD.
- Implicancia: la brecha en tareas genéricas es de 0 a 2 puntos y está saturada. No sirve para elegir modelo.

**2. Lo local pesa más que el idioma.**
- Afirmación: MultiLoKo (Meta, arXiv 2504.10356 v2, 2025-04-15; 31 idiomas, 11 modelos). Preguntas de origen local contra preguntas traducidas del inglés cambian el puntaje "más de 20 puntos" para los mejores modelos.
- Estado: confirmado-primaria (solo abstract). No confirmé que incluya español. Clase E. Calidad V, modelos de 2025. Es medición.
- Implicancia: un 99 % en MMLU traducido no predice conocimiento argentino.

**3. Variedades del español (único dato rioplatense medido).**
- Afirmación: Mayor-Rocher et al. (arXiv 2504.20049, 2025-04-08, SEPLN). Nueve modelos, 30 preguntas de opción múltiple, siete variedades.
- En rioplatense GPT-4o saca 27,1/30 (28 aciertos; errores: 10 % morfosintaxis, 0 % léxico en la tabla 9). Mistral-7b saca 2,5/30 y Occiglot también anda mal, con 80 a 90 % de error léxico.
- Fragmento: "Aunque fueron capaces de identificar el característico voseo en el español rioplatense, no reconocieron el léxico característico".
- Ese texto contradice la tabla 9 (0 % de error léxico de GPT-4o en rioplatense). Los autores admiten que 30 preguntas es poco. El puntaje correlaciona 0,94 con el volumen de cada variedad en el corpus CEREAL.
- Estado: confirmado-primaria (PDF leído). Clase E. Calidad V: modelos de 2024, sin Claude ni Gemini, medición con log-prob.
- Implicancia: el voseo se reconoce. El léxico y la cobertura local dependen del volumen de datos. No hay dato de los modelos 2026.

**4. Otros trabajos rioplatenses.**
- ESPANLI (JAIIO 2026; UBA, UTN, CONICET): NLI adversarial rioplatense. Es un diseño con "contribuciones previstas" y no publica resultados.
- Salerno y Vilar (Matraga 65, 2025): ChatGPT y Gemini muestran acomodación léxica y formal ante el rioplatense. Solo vi el resumen de una búsqueda; no leído (503). Modelos de 2024.
- Estado: parcial y no-verificable. Clase E. Calidad RD.

**5. Derecho, impuestos y comprobantes argentinos: sin evidencia propia.**
- "Mind the Gap" (ICML 2026, AI for Law workshop; listado leído): 458 preguntas de Bolivia, Colombia y Puerto Rico. Mejor modelo 79,7 %. Fragmento: "there are no dedicated legal QA benchmarks for Spanish-speaking jurisdictions". Argentina no figura.
- Colombia (arXiv 2610.03639, abstract leído): 1.042 ítems, 15 modelos. Opción múltiple entre 0,905 (Gemini 3.1 Pro) y 0,577. En respuesta libre, la corrección factual nunca supera 0,45. Solo la mitad de las normas citadas es correcta (el resto es incorrecta o inexistente). Clase E, RS, medición.
- Facturas: no hay medición en comprobantes argentinos (CAE, CUIT, QR). Lo más cercano es arXiv 2604.25927 (2026-04-01, abstract): facturas eléctricas de España, Gemini 1.5 Pro 97,61 F1 y Mistral-small 96,11. El diseño del prompt mueve más de 19 puntos. Modelos viejos: calidad V.
- Impuestos: solo columnas de opinión (Cronista), no leídas. Se menciona un error con el acrecentamiento de IVA en servicios importados, sin modelo identificado. Es opinión, no medición.
- Voseo en atención al cliente: sin-evidencia de medición.
- Implicancia: en jurisdicciones vecinas la cita de normas falla cerca de la mitad de las veces. Hay que suponer lo mismo hasta medirlo en Argentina.

## Hallazgos: Parte 2, regiones, cuotas y residencia (clase P, leído hoy)

**6. Claude no está en Brasil ni en Sudamérica, salvo vía global en Bedrock.**
- Azure Foundry (Microsoft Learn, models-from-partners, actualizada 2026-11-24): Global Standard solo en Estados Unidos (central, este, este 2, centro-norte y centro-sur, oeste) y Sweden Central. Fable solo en East US 2 y Sweden Central. brazilsouth aparece con "-" para todos los Claude. Data Zone: solo Estados Unidos; Europa y APAC "Not available".
- Bedrock (AWS, models-region-compatibility, tablas parseadas): sa-east-1 tiene Fable 5.2, Mythos 5.2, Haiku 5.5, Sonnet 5.5, Opus 5.5, Opus 5, Sonnet 5 y Fable 5/5.1 solo con perfil Global (sin in-region ni geo). Los perfiles geo son US, EU, JP y AU. AWS: Global enruta a "any supported AWS commercial Region worldwide".
- Vertex/Agent Platform (Google, locations): los Claude 5.x están en global y multi-región us/eu. Sonnet 4.6 y Haiku 4.5 también en us-east5, europe-west1 y asia-southeast1. São Paulo no tiene ninguna casilla marcada para Claude.
- Estado: confirmado-primaria. Calidad RS.
- Implicancia: en Azure (donde ya hay una decisión de diseño) Claude solo corre en Estados Unidos o Suecia. Brazil South de GHB-005 (agentes hospedados) y de los GPT no implica Claude. Con "Global" de Bedrock en sa-east-1 no hay ni cercanía ni residencia: el procesamiento puede ocurrir en cualquier región. Cruzar con LEG-004: BCRA trata un cambio de ubicación como tercerización nueva.

**7. Residencia de datos: en ningún proveedor hay opción latinoamericana.**
- Anthropic API: `inference_geo` solo "global" o "us" (1,1×); workspace geo solo "us".
- Azure: Data Zone solo US, con 1,1× en Claude.
- Bedrock: geo US, EU, JP y AU, con 10 % de recargo sobre el global.
- Vertex: multi-región us o eu, con 10 % de recargo. Fragmento: "doesn't support data residency requirements" (el endpoint global).
- OpenAI (directo): US, EU, AU, CA, JP, IN, SG, KR, GB y AE; sin América Latina; +10 % desde 2026-03-05; requiere contactar a ventas.
- Clase P. Calidad RS. Implicancia: si un cliente exige datos en Argentina o Latam, ningún modelo frontier lo cumple. La opción más cercana es un modelo abierto en sa-east-1 (punto siguiente).

**8. GPT, abiertos y Gemini en la región.**
- Azure Brazil South (Learn, actualizada 2026-10-19): Global Standard incluye GPT-5 a gpt-6.2 (hasta 2026-11-17), model-router, DeepSeek V4, Kimi K2.x, Grok, Llama 4 Maverick y Mistral. Regional Standard: solo text-embedding-ada-002. Global procesa en cualquier región (ya en MOD).
- Bedrock sa-east-1: GPT-5.6, 6 y 6.1 por perfil Global. En-región (sin salir de São Paulo): gpt-oss-120b y 20b, DeepSeek V3.2, Qwen3, Mistral Large 3, Kimi K2.5, GLM 4.7 y 5.
- Vertex São Paulo: de Gemini solo 2.5 Flash y embeddings; Gemini 3.5 Flash está en global, us/eu, Montréal, Londres, Frankfurt y APAC. Google: "Endpoints don't guarantee data residency or in-region ML processing".
- Implicancia: el único camino demostrable de procesamiento fuera de Estados Unidos y en Sudamérica es un modelo abierto en Bedrock sa-east-1.

**9. Cuotas y restricciones.**
- Foundry-Claude (Learn, actualizada 2026-11-24): cuota por suscripción. Pago por uso: Opus 5.5, Sonnet 5.5 y Haiku 5.5 con 40 RPM, 40.000 ITPM y 8.000 OTPM; Fable 5.x con 0. Enterprise y MCA-E: 10.000 RPM, 10 M ITPM y 2 M OTPM (Fable 4.000 RPM). Prueba gratis: 0. Aumentos por formulario, "aren't guaranteed".
- Sin soporte: suscripciones CSP, sin pago por uso activo (estudiante, prueba, créditos de startup) y las patrocinadas solo con créditos. Si usamos créditos de partner, no sirve.
- Argentina: Marketplace cobra en USD (Learn, leída). Anthropic lista a Argentina como país soportado (página con vigencia 2026-11-12, resumen de WebFetch).
- Bedrock (Anthropic, mantle): cuota por defecto 2 M de entrada por minuto, hasta 5 M de entrada y 500.000 de salida sin aprobación de Anthropic. AWS avisa que las cuotas dependen de antigüedad e historial de la cuenta.
- Vertex: Opus 4.8 con 1.000 QPM y 10 M ITPM en multi-región US, el doble en global; Google dice que "access might be restricted".
- Implicancia: una suscripción de pago por uso con 40 RPM no sostiene una fábrica. Hay que pedir aumento desde el principio o usar un acuerdo Enterprise o MCA-E.

**10. Latencia: sin medición desde Argentina.**
- Publicado: Microsoft (P50 de ida y vuelta entre regiones, mensual, página actualizada 2026-08-20) desde Brazil South: East US 118 ms, East US 2 117, South Central US 139, Central US 149, West US 169, Sweden Central 201.
- Terceros: AWS sa-east-1 a us-east-1 de unos 115 ms (economize.cloud; no aclara si es ida y vuelta; calidad RD).
- Sin evidencia: tiempo al primer token ni de red desde Buenos Aires hacia ninguna región, ni TTFT por región para Claude, GPT o Gemini. Un rastreador citado por un blog (llmlatency.dev) no pude abrirlo.
- Existe una AWS Local Zone en Buenos Aires desde 2022 (solo EC2); no aloja modelos.
- Implicancia: la red suma de 100 a 200 ms a una respuesta que tarda segundos. Importa poco en tareas largas y algo en atención interactiva.

## Lo que no se pudo verificar
- Cualquier medición con Claude 5.x, GPT-6.x o Gemini 3.x sobre español argentino, voseo, léxico, normas o facturas.
- Matraga (503), JAIIO sobre facturas (404), cuotas de Gemini, tiempos de aprobación de aumentos, latencia desde Buenos Aires y TTFT por región.
- Si "Argentina soportada" de Anthropic cubre cada nube (la página de Anthropic solo la lista como país).

## Qué se puede afirmar
- **Español argentino:** la brecha inglés-español en benchmark traducido es de 0 a 2 puntos (vendor, E, RS). Voseo: los modelos de 2024 lo reconocían; con los actuales no hay dato. Léxico y normas locales son la debilidad documentada en variedades vecinas; en Argentina no se midió.
- **Regiones:** Claude no corre en Brasil ni en Sudamérica en ninguna de las tres nubes (Bedrock lo expone en sa-east-1 solo vía perfil Global). Residencia mínima: Estados Unidos (más la UE en Bedrock y Vertex). Brazil South sirve para GPT y abiertos en Azure, pero también con procesamiento global.

## Qué debe medir la fábrica con tareas argentinas propias
1. Voseo: consistencia en 50 a 100 respuestas de atención (regex de formas verbales; tasa de mezcla tú/vos por respuesta y por turno).
2. Normas y organismos: preguntas con ARCA, resoluciones generales, Ley 25.326, Ley 27.506 y comunicaciones del BCRA. Medir existencia y exactitud de las citas contra una lista, y tasa de "no sé".
3. Comprobantes: extracción por campo con validadores deterministas (dígito verificador del CUIT, formato del CAE, QR contra impreso, suma de IVA), con tipos A, B, C y E, notas de crédito, remitos y fotos de mala calidad.
4. Redacción: revisión ciega por abogado o contador sobre contratos y notas.
5. Latencia y cuota: TTFT y tiempo total desde Buenos Aires a cada par proveedor, región y perfil (24 h o más, varios días), tasa de 429 con la cuota real de la suscripción.
Marco: MOD-001 (20 a 50 tareas de fallas reales) y MOD-005 (varias corridas por variabilidad).

## Hipótesis a probar
- El léxico y las normas argentinas fallan más que el voseo.
- Los modelos abiertos en sa-east-1 rinden menos en español local, y se compensa con RAG sobre normativa.
- Para tareas interactivas, la ubicación de Claude (Estados Unidos) agrega menos de 200 ms y no condiciona la experiencia.
