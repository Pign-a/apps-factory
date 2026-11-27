---
id: F34
tipo: investigacion
tema: rol-de-fde
temas_secundarios: [competencia-y-ofertas, descubrimiento-de-casos-de-uso]
fecha: 2026-11-27
ronda: 8-proceso-completo
estado: sin-editar
---

# El FDE: perfil, costo en Argentina, herramientas y capacidad

> **Nota de método.** Leí las páginas citadas, salvo las marcadas "no leído". Fallaron: Gartner (press release y abstract, 403), OpenQube/Sysarmy (403 o página vacía), GoodFirms (403), Salesforce (la página no mostró el aviso), ServiceNow (404), Anthropic Greenhouse (devolvió el índice, no el aviso). Los PDF de Michael Page que abrí eran Argentina 2025 (tendencias, sin tablas) y Colombia 2025: no sirven. No encontré guías de Hays ni Randstad para Argentina. Los resúmenes del buscador tenían errores (ver H9). No cargué nada al registro; eso queda para quien integre el informe.

## Pregunta
Qué perfil tiene un FDE, cuánto cuesta tenerlo en Argentina, qué herramientas usa y cuántos clientes lleva, y qué críticas recibe el modelo.

## Hallazgos

**H1. Perfil: el piso es técnico y el cliente es mitad del trabajo.**
- **Afirmación:** Palantir pide diseño de soluciones de punta a punta, prototipado, integración de datos y código (Python, Java, C++, TypeScript); en el aviso leído, 4 a 5 días por semana en el sitio del cliente. First Round (con ex Palantir): los FDE pasaban "the same interview loops" que los ingenieros. Distyl AI Strategist (lidera el proyecto junto con un technical lead): USD 180 mil a 275 mil, viaje 50 %, "proven record in managing complex projects", Python o SQL.
- **Estado:** confirmado-primaria (Palantir, Distyl); confirmado-secundaria (First Round).
- **Fuentes:** jobs.lever.co/palantir/18a21bae-84ff-4f08-904b-10eb7511f65f; review.firstround.com/so-you-want-to-hire-a-forward-deployed-engineer/; jobs.khoslaventures.com/companies/distylai/jobs/39322520-ai-strategist-all-levels
- **Clase / calidad:** D, RS para el contenido de los avisos (prescripción de empleador, no medición); First Round es contenido de VC.
- **Implicancia:** el FDE de Forward Factory tiene que poder programar y escopear. El rol "estratega" existe como puesto aparte, emparejado con un ingeniero.

**H2. Tipos de FDE y reparto técnico/negocio: sin cifra independiente.**
- **Afirmación:** Kabir Sial (inversor, ex Palantir) separa "product builder" (mayormente técnico) de "platform operator" (mixto: configurar, cuentas, adopción, evals). Pragmatic Engineer: los FDE de OpenAI escriben código en la infraestructura del cliente, a diferencia de los Solutions Architects; Palantir espera ~25 % del tiempo en sitio; Commure hasta 50 %. Serval: ~20 % del tiempo con clientes. Databricks: ~40 % ingeniería, el resto producto y consultoría (panelista de un portfolio de Insight; el equipo había asumido 70 %). Salesforce, ServiceNow y Anthropic: no pude leer los avisos oficiales; por el buscador piden 4 años o más en rol técnico con clientes, y para Salesforce haber hecho al menos 1 implementación de Agentforce.
- **Estado:** confirmado-primaria (cada nota leída); avisos de Salesforce, ServiceNow y Anthropic no-verificable.
- **Fuentes:** cio.com/article/4206312/there-are-two-completely-different-roles-called-fde.html (2026-08-07); newsletter.pragmaticengineer.com/p/forward-deployed-engineers; insightpartners.com/ideas/scaling-fde-bench/
- **Clase / calidad:** D, RD. Autorreporte de firmas y comentario de inversores; sin muestra.
- **Implicancia:** no hay evidencia que compare FDE con consultor de procesos o analista de negocio con datos. Esa distinción hay que construirla con el equipo.

**H3. Demanda y paga de FDE en el exterior.**
- **Afirmación:** Lightcast: avisos "forward-deployed" +1.000 % de enero a agosto de 2026 frente a 2025; mediana publicada USD 188 mil frente a ~145 mil de un ingeniero de software. Pragmatic Engineer: pago "same or slightly lower" que un ingeniero (Levels.fyi, pocos datos). Gartner, vía CIO Dive: ~2.000 FDE activos y demanda "cuádruple" (cálculo implícito, no cifra publicada).
- **Estado:** confirmado-secundaria.
- **Fuentes:** fortune.com/2026/09/03/forward-deployed-engineers-fast-growing-six-figure-silicon-valley-job-integrate-ai-with-customers-tech-careers-palantir/; ciodive.com/news/can-forward-deployed-engineers-fdes-fix-ai-gartner/831833/
- **Clase / calidad:** D, RS como medición de avisos (salarios publicados, no pagados), USD, EE. UU.
- **Implicancia:** hay escasez global; competir por FDE de LatAm con empleadores en dólares es el riesgo de retención.

**H4. Remuneración en Argentina (fecha y moneda importan).**
- **Sysarmy 2026.1:** n=5.074 (4.939 analizadas), publicada 2026-03-06; voluntaria y autoseleccionada. Sus medianas no las leí en origen: salen de un hilo de M. Firtman que cita el análisis de OpenQube (secundaria). Mediana bruta mensual en ARS a enero de 2026: todos los puestos 3.254.000; programadores junior 1.539.000, semi senior 2.502.000, senior 3.500.000 (senior = 5 años o más). Contratación: 71 % planta permanente, 16 % contractor, 7 % tercerizado, 4 % freelance. 68 % cobra 100 % en pesos y 15 % 100 % en dólares. Semi senior dolarizado: 3.200.000 frente a 2.500.000 en pesos.
- **Develop Argentina** (act. 2026-06, sin muestra, compilación sin atribución por fila): senior ARS 3 M a 5,5 M; data/ML senior 4 M a 6 M; offshore senior USD 4.000 a 8.000 (proveedor que vende talento).
- **iProfesional (2025-06-23):** Cloud Engineer senior USD 4.400 a 6.600 (iTechCareer, 7 a 10 perfiles por banda); PM contratado desde el exterior USD 1.650 y analista de datos USD 3.052 (Deel, sin n). Bruto o neto sin aclarar.
- **Michael Page:** la Guía 2026 trae tablas de gerencias; las de tecnología no las leí. **Líder técnico, consultor de procesos, perfiles de IA: sin cifra leída.**
- **Estado:** parcial (Sysarmy confirmado-secundaria; el resto confirmado-primaria de nota que compila).
- **Fuentes:** sysarmy.com/blog/posts/resultados-de-la-encuesta-de-sueldos-2026-1/; x.com/maxifirtman/status/2029577326652977241; developargentina.com/estadisticas/salarios-it-argentina-2026; iprofesional.com/management/431199-cuanto-cobra-un-profesional-it-en-argentina-diferencia-de-sueldos-con-mexico-y-colombia
- **Clase / calidad:** D. Sysarmy RS (medición autorreportada); los otros RD. No convertí a USD: las medianas son de enero y hubo 26,3 % de inflación hasta octubre (ARG-009).
- **Implicancia:** la mediana de un desarrollador senior no es el costo de un FDE, que además de seniority técnica pide cliente y viaje. Es un piso.

**H5. Costo para el empleador y modalidad.**
- **Afirmación:** yo-facturo (act. 2026-11-16): contribución 18 % (pyme con certificado) o 20,4 %, más obra social 6 % y ART ~2 %: costo de ×1,26 a ×1,284 el bruto, sin aguinaldo ni vacaciones. Otra calculadora que los incluye da ×1,35 a ×1,55. Los cálculos propios sobre la mediana senior de Sysarmy (ARS 3,5 M): ARS 4,4 M a 5,4 M por mes (aritmética mía, no de la fuente). El régimen RIFL (5 % de contribución por 48 meses para altas entre 2026-05-01 y 2027-04-30) aparece en un checklist, pero el Boletín Oficial indica "régimen general con adecuaciones": sin resolver. Monotributo: Deel (vende EOR) advierte primacía de la realidad (art. 14 LCT); exclusividad, pago fijo mensual y horario son señales de relación encubierta, con reclamo retroactivo de aportes, aguinaldo, vacaciones e indemnización. Las fuentes discrepan sobre cuánto cambió la reforma de 2026. Exportación de servicios: factura E.
- **Estado:** parcial.
- **Fuentes:** yo-facturo.com/blog/cargas-sociales-en-argentina-2026/; deel.com/es/blog/monotributo-vs-dependencia-argentina/
- **Clase / calidad:** P, RD (blogs y vendors; no leí ARCA ni la Ley 27.802).
- **Implicancia:** un FDE dedicado y exclusivo a un solo cliente de Forward Factory como "contractor" se parece a relación de dependencia. Decisión para abogado laboral y contador.

**H6. Herramientas: sin evidencia independiente de utilidad.**
- **Afirmación:** Gartner reemplazó su Magic Quadrant de process mining por uno de Process Intelligence Platforms (2026-05-05; Celonis, SAP Signavio, Microsoft, UiPath y otros); lo conozco por comunicados de vendors y el abstract de Gartner no se leyó. Estudios académicos sobre process mining: 41 analistas, 23 desafíos (Software and Systems Modeling); modelo de madurez con 23 elementos (Business & Information Systems Engineering). Deloitte 2021: 84 % cree que aporta valor (encuesta de una consultora). Transcripción: hay estudios preliminares de LLM sobre transcripciones de entrevistas (entrevistas de estudiantes, CMU y WER 2025), no sobre herramientas comerciales. Las notas de comparación de Granola, Otter y Fireflies son blogs de vendors. Demanda en California contra Granola por consentimiento (2026-07-30), solo alegaciones.
- **Estado:** sin-evidencia (utilidad en medianas, tableros de línea base y captura de requisitos); parcial (el resto, solo resúmenes del buscador).
- **Clase / calidad:** P y E, RD.
- **Implicancia:** elegir herramientas por prueba propia con los primeros clientes. Grabar entrevistas en Argentina requiere consentimiento explícito; no encontré fuente sobre la Ley 25.326 aplicada a grabaciones (validar con abogado).

**H7. Capacidad: nadie publica una relación; todo es opinión.**
- **Afirmación:** Sial: 5 a 10 cuentas por FDE para el tipo "platform operator" en empresas en escala (observación propia, no dato). SaaStr (Lemkin, ~2025-08): "3-5 enterprise accounts", salario estimado USD 135 mil a 200 mil, y "the economics may not work for SMBs". Entrans (vende FDE): 1 a 3 compromisos concurrentes, sin fuente y marcado como "no reliable benchmark"; describe el mecanismo de sobrecarga (el contexto se pierde, el FDE pasa a soporte reactivo, utilización de más de 75 %) sin datos. Palantir, OpenAI, Ramp, Serval, Ironclad: ninguna da relación. Ironclad y Serval reservan FDE para clientes de mayor valor (1.000 o más empleados en Serval).
- **Estado:** sin-evidencia (relación publicada por las firmas); parcial (opiniones).
- **Fuentes:** cio.com/article/4206312/...; saastr.com/forward-deployed-engineer-what-it-takes-to-make-ai-work-in-b2b-but-do-they-work-for-smbs; entrans.ai/blog/forward-deployed-engineer-metrics
- **Clase / calidad:** D, RD, autorreporte y predicción.
- **Implicancia:** no hay dato sobre la calidad cuando se sobrecarga. Un FDE de Forward Factory con clientes medianos probablemente caiga en el rango de 1 a 5, pero es una hipótesis.

**H8. Formación, retención y persona clave.**
- **Afirmación:** no hay programa formal publicado. OpenAI: bootcamps trimestrales y un canal de notas de campo; Ramp: juniors en pods con seniors, espera que se queden 2 a 4 años (dato del propio Ramp); Insight Partners y CRV: rotar entre cliente y producto, porque "losing an FDE hits harder than losing a standard engineer" y el burnout es estructural. Sin tasas de rotación medidas en ninguna fuente. Persona clave: sin estudio.
- **Estado:** sin-evidencia (tasas); confirmado-secundaria (prácticas).
- **Fuentes:** newsletter.pragmaticengineer.com/p/forward-deployed-engineers; crv.com/content/forward-deployed-engineer (2026-05-18); insightpartners.com/ideas/scaling-fde-bench/
- **Clase / calidad:** S y D, RD, prescripciones de VC y firmas.
- **Implicancia:** tratar al FDE como persona clave de entrada: documentación de cada cliente y un segundo FDE con acceso desde el primer día.

**H9. Críticas: FDE-washing.**
- **Afirmación:** Gartner (Mukul Saha, vía CIO Dive 2026-10-01): "forward deployed" se usa como etiqueta de implementación, servicios profesionales o consultoría de IA; algunos cobran tarifas premium sin profundidad de entrega; los honorarios podrían superar USD 200 mil por trimestre por caso de uso; DXC tenía 86 FDE certificados en Claude al 2026-07-31 contra un plan de decenas de miles. Gartner (guía de marzo, vía The Register): el FDE típicamente tiene acceso completo al entorno del cliente y al código del proveedor; advierte dependencia del proveedor y equipos internos que operan una "caja negra". El término "FDE-washing" y la predicción de "70 % abandonará" y "menos de 20 % convertirá necesidades recurrentes en capacidades del producto" figuran en el buscador (press release del 2026-09-29 y abstract de julio), pero no los pude leer.
- **Estado:** confirmado-secundaria (lo de CIO Dive y The Register); no-verificable (70 %, 20 %, definición textual).
- **Fuentes:** ciodive.com/news/can-forward-deployed-engineers-fdes-fix-ai-gartner/831833/; theregister.com/a/5300360
- **Clase / calidad:** D, RD; predicciones de analista, no tasas observadas.
- **Implicancia:** la diferencia con una consultora que sostienen las fuentes es el ciclo de retorno al producto. Forward Factory hoy vende servicio más agentes: debe definir qué activo reutilizable vuelve de cada cliente, o cae en la crítica.

**Corrección de un resumen del buscador:** decía que CRV publicó "5-10 cuentas por FDE". La página de CRV no lo dice; la cifra es de Sial en CIO.com.

## Lo que no se pudo verificar
- Medianas de Sysarmy en origen y el desglose por modalidad y por rol (consultor, líder técnico, IA).
- Tablas de tecnología de Michael Page Argentina 2026, Hays y Randstad.
- Texto de Gartner (press release 2026-09-29, abstract de julio), avisos oficiales de Anthropic, Salesforce y ServiceNow.
- Alícuotas vigentes, RIFL, alcance de la reforma laboral sobre monotributo y mecánica de factura E, contra ARCA y el Boletín Oficial.
- Cualquier relación FDE por cliente publicada por una firma, y cualquier medición de calidad bajo sobrecarga.
- Utilidad medida de transcripción, mapeo de procesos, minería de procesos y tableros en medianas.

## Hipótesis a probar
- Un FDE de Forward Factory (senior técnico más cliente) cuesta más que la mediana senior de Sysarmy; probar con 5 ofertas reales de reclutadores.
- Un FDE sostiene 1 a 3 clientes medianos en descubrimiento y 3 a 5 en operación; medir horas por cliente en los primeros tres.
- Un segundo FDE por cliente reduce el riesgo de persona clave sin duplicar el costo si se usa en pods.

## Qué se puede afirmar y qué validar

**Se puede afirmar**
- El FDE es un rol técnico con tiempo importante en el cliente (25 a 50 % en sitio según firma) y paga cercana a la de un ingeniero senior, con escasez global (H1 a H3).
- En Argentina la mediana bruta senior de desarrollo era ARS 3,5 M en enero de 2026, con premio por cobrar en dólares (H4). El costo empleador va de ×1,26 a ×1,55 el bruto según qué cargas se incluyan (H5).
- Nadie publica cuántos clientes lleva un FDE ni cómo cae la calidad al sobrecargarlo (H7).

**No se puede afirmar**
- Costo de un FDE en Argentina, ni su relación con consultor de procesos o analista de negocio.
- Utilidad de las herramientas ni capacidad en pesos o clientes.
- Riesgo de persona clave más allá del razonamiento.

**Validar con reclutadores:** banda en dólares y en pesos de un senior full stack con perfil cliente, de un líder técnico y de un consultor de procesos; cuánto se paga por exclusividad y por inglés; modalidad que usan las consultoras del medio; rotación de perfiles similares.
**Validar con el equipo y contador/abogado:** tope de clientes por FDE en descubrimiento y en entrega; modalidad de contratación (dependencia, monotributo, contractor en dólares) y riesgo de recalificación; consentimiento para grabar entrevistas; qué activo vuelve al producto de cada cliente.
