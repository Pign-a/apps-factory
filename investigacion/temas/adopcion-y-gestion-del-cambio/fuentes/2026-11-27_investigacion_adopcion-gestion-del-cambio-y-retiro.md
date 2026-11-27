---
id: F44
tipo: investigacion
tema: adopcion-y-gestion-del-cambio
temas_secundarios: [proceso-y-arquitectura, mantenimiento-y-soporte, liberacion-y-retiro]
fecha: 2026-11-27
ronda: 11-cierre
estado: sin-editar
---

# Adopción, gestión del cambio y criterios de promoción o retiro de una app interna

> Nota de método. Leídas (página abierta, resumen del lector auxiliar, hay que cotejar antes de citar a un cliente): Gallup (2026-02), Prosci (blog 2026-09), Microsoft Work Trend Index 2026, BCG 2025 y 2026 (comunicados), Fortune sobre WalkMe, The Register sobre Gallup, Semafor, ActivTrak, Infobae, Ambito, iProUP, Forbes Argentina, Gallup 2026-09, Cochrane CD000125, Microsoft Learn (AI adoption score), Zylo (comunicado), Pendo, AWS Prescriptive Guidance. Solo en resúmenes de buscador (no leídas): Humlum y Vestergaard, Brown et al. 2002, revisiones de ERP, Gartner TIME (vía LeanIX y Xebia), KPMG/Melbourne, Ipsos/Groundwork, Slingshot, Visier, La Nación Data. Fallaron con 403: CEPR/VoxEU y PwC global. La URL de AWS "overview" dio 404; se leyó la página "best-practices". No se buscaron McKinsey ni Gartner sobre adopción.

## Pregunta
Por qué los usuarios no adoptan o abandonan software interno y herramientas de IA, qué prácticas de cambio tienen evidencia, qué y cuándo medir, cuándo promover o retirar, y qué efecto tiene el miedo al reemplazo. Contexto: empresas medianas de Argentina y LatAm.

## Hallazgos

### 1. Causas de no adopción

**H1. Gallup, trabajadores de EE. UU. (2026-02-04 al 19).**
- **Muestra:** n=23.717 adultos empleados, Gallup Panel, margen ±0,9 puntos. Financiación no declarada. Solo EE. UU.
- **Dato:** donde la empresa ofrece IA, 46 % de los que no la usan prefiere seguir como trabaja, 43 % cita privacidad o seguridad, 43 % objeción ética y 39 % no cree que sirva para su trabajo. Entre empleados que dicen que su jefe apoya activamente el uso de IA, 78 % es usuario frecuente contra 44 % de los demás.
- **Estado:** confirmado-primaria. **Clase:** D. **Calidad:** RS; autorreporte. La asociación con el apoyo del jefe no prueba causa.
- **Implicancia:** la causa más repetida es "no veo para qué", no la falta de habilidad.

**H2. Gallup, trimestre 4 de 2025 (vía The Register, 2026-01-26).**
- 46 % usa IA, 26 % la usa seguido y 12 % a diario. Gallup señala la falta de utilidad percibida como la barrera más común, un problema de caso de uso.
- **Estado:** confirmado-secundaria. **Clase:** D. **Calidad:** RS; autorreporte. No se vio la fuente de Gallup.

**H3. Prosci 2026 State of AI Adoption (blog de 2026-09).**
- **Muestra:** más de 1.500 trabajadores. La página no dice región ni fechas.
- **Dato:** la motivación es casi igual en organizaciones que prosperan y que se estancan. Lo que más se asocia con la adopción de un equipo es cuánto encaja la herramienta en su flujo real. Los líderes se puntúan 3,55 sobre 5 en conversaciones individuales sobre IA con el equipo y los empleados los puntúan 2,38. La falta de habilidad de usuario pasó de ser la barrera principal en 2024 a bajar a la mitad, y los problemas de integración organizacional se más que duplicaron.
- **Estado:** confirmado-primaria. **Clase:** D. **Calidad:** RD. Prosci vende consultoría de cambio; correlacional, autorreporte.
- **Nota:** el "38 % por falta de proficiencia" que mostró el buscador no está en la página leída. No usarlo.

**H4. Microsoft Work Trend Index 2026 (2026-05-05).**
- **Muestra:** n=20.000 trabajadores del conocimiento que ya usan IA, 10 países, trabajo de campo de Edelman (2026-02-18 al 04-07). Brasil es el único país de LatAm; Argentina no está.
- **Dato:** 65 % teme quedarse atrás si no usa IA; 45 % se siente más seguro con los objetivos actuales que rediseñando su trabajo; 13 % cobra incentivos por reinventar su trabajo; 26 % ve a su liderazgo alineado. No da cifra de miedo al desempleo.
- **Estado:** confirmado-primaria. **Clase:** D. **Calidad:** RD. Es vendor y la muestra es solo de usuarios.

**H5. WalkMe, State of Digital Adoption 2026 (vía Fortune, 2026-04-09).**
- **Muestra:** n=3.750, 14 países, vendor de software de adopción digital (de SAP).
- **Dato:** 54 % evitó la herramienta de IA de su empresa en los últimos 30 días y trabajó a mano; 33 % no usó IA; 88 % de los ejecutivos dice que hay herramientas adecuadas contra 21 % de los trabajadores. El titular "80 % rechaza los mandatos" no lo sostiene el cuerpo de la nota.
- **Estado:** confirmado-secundaria. **Clase:** D. **Calidad:** RD; autorreporte de vendor. No citable.

**H6. Uso medido, no declarado: ActivTrak 2026.**
- **Muestra:** 163.638 empleados, 1.111 empresas (finanzas, salud, seguros, tecnología), telemetría de más de 443 millones de horas.
- **Dato:** 80 % de los empleados usa alguna herramienta de IA en 2025 contra 52 % en 2023; 57 % de los usuarios dedica menos de 1 % de su jornada a esas herramientas; solo 3 % está en el rango de 7 a 10 %.
- **Estado:** confirmado-primaria (blog del propio vendor). **Clase:** D. **Calidad:** RD. Mide presencia, no valor ni resultado; la muestra son clientes de una herramienta de monitoreo.
- **Implicancia:** "usa" y "usa de verdad" difieren mucho. No hay estudio que compare en las mismas personas encuesta y registros para apps internas: sin evidencia directa.

**H7. BCG AI at Work 2025 y 2026 (comunicados).**
- 2025: n>10.600, 11 países; 51 % de uso regular en primera línea; con liderazgo fuerte la actitud positiva sube de 15 % a 55 %; un tercio dice estar bien capacitado; el uso es "sensiblemente mayor" con 5 horas o más de capacitación. La cifra 79 % contra 67 % que mostró el buscador no figura en la página leída.
- 2026: n=11.749, 14 mercados; 74 % de uso regular en primera línea; 66 % no recibe pautas sobre qué hacer con el tiempo ahorrado. De LatAm solo se nombra Brasil.
- **Estado:** confirmado-primaria. **Clase:** D. **Calidad:** RD; BCG vende consultoría; autorreporte.

### 2. Gestión del cambio y capacitación

**H8. Líderes de opinión locales (Cochrane CD000125, Flodgren 2019).**
- 24 estudios de salud; mejora absoluta de 10,8 % en cumplimiento de prácticas (rango intercuartil 3,5 a 14,6), certeza moderada. Todos en países de ingresos altos, 20 de 24 en Norteamérica. No mide software ni empresas. Costos: no reportados. La variación es grande y hay posible efecto negativo pequeño.
- **Estado:** confirmado-primaria. **Clase:** S. **Calidad:** RS, pero en otro dominio. Es el único respaldo con diseño comparativo para "campeones", y un "campeón" de empresa no es lo mismo que un líder de opinión identificado por sociometría.

**H9. Efecto del respaldo de gerentes y capacitación: solo asociaciones.**
- Gallup (H1) y BCG (H7) asocian apoyo del jefe, tiempo de experimentación y capacitación con más uso. Son encuestas transversales. Humlum y Vestergaard (Dinamarca, 25.000 trabajadores y 7.000 lugares de trabajo, 2023-24, abstract visto en el buscador) afirman que la capacitación y el estímulo del empleador elevan la adopción con variación cuasi-experimental. **No se abrió el paper.**
- **Estado:** parcial. **Clase:** D. **Calidad:** RS en diseño, no verificada en detalle.

**H10. Uso obligatorio.**
- Brown et al. (2002, banca): bajo mandato las relaciones de los modelos de aceptación cambian. Solo abstract. Sin estudio leído que mida el efecto de mandatos de IA sobre uso real. Ipsos/Groundwork (n=1.533 en EE. UU., patrocinada por una organización de incidencia): 48 % de los usuarios regulares dice usar IA en parte porque se lo exigen. No leída.
- **Estado:** no-verificable (en detalle). **Clase:** S.

**H11. Sin evidencia encontrada** (estado: sin-evidencia) sobre: capacitación por rol frente a general, acompañamiento en las primeras semanas, comunicación del dueño del proceso (Prosci y BCG solo muestran la brecha de percepción líder-empleado), retirar el proceso viejo como palanca de adopción, y casos de medianas o de LatAm con antes y después medido. Revisiones de factores críticos de éxito de ERP en pymes (Finney y Corbett, 45 artículos; Leyh, 185; Doom, pymes belgas) citan apoyo directivo y capacitación, pero son listas compiladas de casos y encuestas y la propia Finney marca la gestión del cambio como poco investigada. No leídas.

### 3. Métricas y umbrales

**H12. Microsoft AI adoption score (Learn, actualizada 2026-10-30).** Puntaje 100 = cada usuario con licencia usa Copilot en promedio 3 días por semana (12 de los últimos 28). Solo cuentan acciones intencionales. Ventanas de 28, 30, 90 y 180 días. Microsoft afirma que quien llega a tres días "probablemente" se vuelve usuario de largo plazo, sin publicar el dato. Define además usuario activo como al menos una acción en 28 días (de un resumen de buscador). **Estado:** confirmado-primaria. **Clase:** P. **Calidad:** prescripción de vendor, la definición operacional pública más concreta.

**H13. Pendo (6.800 apps, 2.500 clientes).** Mejor del rango: pegajosidad de 38 % y retención a 3 meses de 57 %. La página leída no segmenta por empresa ni dice si es DAU/MAU o WAU/MAU. Productos de software en general, no apps internas. Una guía de Gainsight (solo buscador) dice que el DAU/MAU debe ajustarse a la frecuencia esperada de uso. **Clase:** D. **Calidad:** RD; vendor.

**H14. Zylo 2026 (40 millones de licencias, USD 75.000 M).** 36 % de las licencias sin usar, medido contra niveles "recomendados" que no se definen. Otras páginas de Zylo dan 46 % y 54 %. **Clase:** D. **Calidad:** RD; vendor; mide licencias asignadas, no uso con resultado.

**H15. Sin evidencia:** umbrales publicados para 30, 60 y 90 días en apps internas a medida, un método publicado para separar uso real de uso forzado y qué línea base mínima exigir. El único precedente de manipulación de la métrica es un caso de prensa (empleados de Amazon usando una herramienta interna en tareas triviales para subir en un ranking), visto en resumen de buscador. **Clase:** S.

### 4. Promoción y retiro

**H16. Gartner TIME.** No se abrió Gartner. Según LeanIX (vendor) y Xebia, el modelo (descrito en 2009) clasifica por valor de negocio y ajuste técnico en Tolerar, Invertir, Migrar y Eliminar. No trae umbral de uso ni de adopción. **Estado:** confirmado-secundaria. **Clase:** S.

**H17. AWS Prescriptive Guidance, retiro de aplicaciones (leída).** Pasos: decidir con datos de dependencias, capturar un mes de tráfico, "parada controlada" que simula el retiro (la duración depende del ciclo, y un lote mensual necesita más de una semana), reevaluar y recién retirar, verificando antes si los datos hay que conservarlos por cumplimiento. Es para infraestructura, no mide uso por personas. **Clase:** S. **Calidad:** prescripción de vendor.

**H18. Sin evidencia:** umbral de baja de uso que justifique retirar una app interna, y qué porcentaje de usuarios activos define un "éxito" que lo promueva.

### 5. Miedo al reemplazo

**H19. Argentina, solo prensa y autorreporte.**
- Bumeran, estudio anual (Infobae, 2026-04-18; n y fechas no declarados, usuarios de un portal de empleo): 57 % usa IA para trabajar; 41 % cree que reemplazará trabajo humano pronto (36 % el año anterior); 16 % de las organizaciones dice haber reemplazado roles.
- PwC Hopes & Fears 2025 (vía Ambito 2025-11-17 e iProUP 2025-12-01; n de Argentina no declarado, global de casi 50.000 en 48 países): 62 % teme perder su empleo a corto plazo; 47 % de los que usan IA teme que se automaticen sus tareas; 15 % usa IA con frecuencia; 58 % dice que su empresa no lo prepara; entre usuarios diarios, 71 % dice ser más productivo y 54 % más seguro.
- Forbes Argentina (2026-09-29), atribuyendo a la edición 2026: 61 % usó IA en 12 meses, 27 % a diario. No coincide con la edición 2025 y no se reconcilió.
- No se leyó PwC (403). La cifra 25,2 % de La Nación Data, vista en un blog, no se abrió. El rango va de 25 % a 62 % según cómo se pregunte.
- **Estado:** confirmado-secundaria. **Clase:** D. **Calidad:** RD; encuestas no probabilísticas o de n no declarado.

**H20. Efecto sobre la adopción: no establecido.**
- Gallup (vía Semafor, sin cifras) lista el miedo a ser reemplazado entre las razones de los que no usan IA. WalkMe (vendor) dice que los que no usan tienen más ansiedad.
- Gallup 2026-09-09 (~30.000 observaciones, 4 oleadas, EE. UU.): 19 % cree "algo o muy probable" que su puesto desaparezca en cinco años; ese temor se asocia, en la misma persona, con 0,20 desvíos menos de compromiso y 4,1 puntos más de búsqueda de empleo; los usuarios frecuentes declaran más temor que los poco frecuentes; el respeto y el cuidado del empleador reducen la asociación solo en usuarios frecuentes. El artículo no mide efecto sobre el uso.
- La literatura académica hallada (estudios longitudinales de Corea y China) mide depresión e innovación, no adopción.
- **Estado:** sin-evidencia para Argentina y LatAm. **Clase:** D.

## Lo que no se pudo verificar
- Fuentes primarias de Humlum y Vestergaard, Brown et al., las revisiones de ERP, Gartner TIME, KPMG/Melbourne (n=48.340, 47 países; sin cifras de Argentina), Ipsos/Groundwork y PwC global.
- McKinsey y Gartner sobre adopción: no se buscaron. BID (fAIr Tech Radar): no se abrió.
- Todo lo de Prosci y BCG sobre medianas: ninguno desglosa por tamaño de empresa.
- Ningún estudio sobre apps a medida ni sobre pymes de LatAm.

## Hipótesis a probar
1. Una app interna se adopta si reemplaza un paso concreto del trabajo de quien la usa (encaje con el flujo), no por capacitación general ni por mandato.
2. El indicador principal es usuarios con tarea completada por semana frente a la población objetivo, no inicios de sesión.
3. Medir, en el piloto, una línea base de tiempo de ciclo, volumen y errores del proceso original antes de la puesta en marcha.
4. Un tramo de "parada controlada" del proceso viejo, con fecha anunciada por el dueño del proceso, revela uso real frente a uso en paralelo.

## Qué se puede afirmar a un cliente y qué debe medir la fábrica

**Se puede afirmar (con atribución y fecha):**
- En encuestas recientes, la razón principal de no usar IA es no ver utilidad o preferir el método actual, no la falta de habilidad (Gallup, EE. UU., 2026-02, n=23.717; Prosci, 2026, vendor).
- El respaldo visible del jefe se asocia con más uso (Gallup: 78 % contra 44 %), pero es una asociación, no un efecto probado.
- Hay brecha entre lo que dicen los líderes y lo que perciben los empleados (Prosci y Microsoft, ambos vendors).
- "Usa IA" no es "la usa para su trabajo": en telemetría de ActivTrak, 57 % de los usuarios dedica menos de 1 % de la jornada, y Zylo informa 36 % de licencias sin usar (ambos vendors).
- En Argentina hay temor declarado al reemplazo (62 % según PwC vía prensa; 41 % según Bumeran), pero no hay medición de su efecto sobre la adopción.

**No se puede afirmar:** que la capacitación, los campeones, el acompañamiento o retirar el proceso viejo mejoren la adopción en una mediana argentina; umbrales de adopción a 30, 60 y 90 días; que el miedo al reemplazo frene la adopción de apps internas; criterios cuantitativos de retiro.

**Qué debe medir la fábrica desde el primer cliente (todo es diseño propio, no evidencia):**
- **Antes de construir (línea base):** tiempo de ciclo, volumen, tasa de error y retrabajo del proceso original, y quién lo hace, con fecha. Sin esto no hay "antes y después" (ver DSC-002).
- **Usuarios activos:** definir por acción intencional que cierra una tarea (por ejemplo, 12 de 28 días como umbral de referencia de Microsoft, ajustado a la frecuencia real del proceso), sobre la población objetivo, no sobre los que tienen cuenta.
- **Resultado:** tareas completadas por la app contra las del canal viejo, tiempo de ciclo y errores, siempre contra la línea base.
- **Uso forzado:** separar los pasos obligatorios de los opcionales y registrar el trabajo hecho por fuera de la app (planillas, mensajes), con una encuesta corta de utilidad percibida como complemento y no como reemplazo.
- **30, 60 y 90 días:** a 30 días, activación y tareas completadas; a 60, retención y comparación contra la línea base; a 90, decisión de promover, ajustar o retirar. Los puntos de corte los fija el equipo con el dueño del proceso, porque no existe umbral publicado.
- **Retiro:** parada controlada del proceso viejo y de la app, con ciclo completo del proceso, y revisión previa de datos a conservar (Ley 25.326 y LIB-007).

**Para el registro (propuesta de filas, sin crear aún):** ADO-001 Gallup 2026-02 (D, confirmado-primaria); ADO-002 Microsoft WTI 2026 sin Argentina (D, vendor); ADO-003 ActivTrak telemetría (D, vendor); ADO-004 Cochrane opinion leaders (S, otro dominio); ADO-005 a ADO-007 sin evidencia: palancas de cambio en medianas, umbrales de 30/60/90, criterio de retiro por uso; ADO-008 miedo al reemplazo en Argentina (D, autorreporte, efecto sin evidencia). Pendiente para persona: abrir el informe de PwC Argentina y los papers de Humlum/Vestergaard y de Gartner TIME.
