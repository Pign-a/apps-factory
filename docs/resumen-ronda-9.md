# Resumen de la ronda 9

Lo importante de la investigación sobre costo real de construir con agentes, consola de operación, evaluación propia y rotación de modelos, infraestructura como código multinube y registro inmutable (27-nov-2026). Detalle y fuentes en [../investigacion/README.md](../investigacion/README.md); cifras en [../investigacion/registro/hallazgos.md](../investigacion/registro/hallazgos.md).

## En diez puntos

1. **No hay un rango defendible del costo total por entrega.** Lo publicado mide solo generación: de unos pocos dólares a unas decenas por tarea o app MVP, y hasta USD 122 con equipos de agentes. Los casos largos con arnés cuestan USD 100 a 200 por una app demo, y casi USD 20.000 un compilador. Ninguno incluye revisión, corrección ni despliegue. El USD 412 del documento está en ese orden de magnitud, pero nada lo valida.
2. **El costo lo impulsan los tokens de entrada, no los de salida,** y una lectura de caché cuesta de 10 a 20 veces menos. Equipos de agentes cuestan de 1,8 a 5,1 veces lo de un agente único. Una misma tarea puede variar hasta 30 veces entre corridas, aunque lo típico es unas 2 veces.
3. **La fábrica debe medir por su cuenta:** tokens por tipo, intentos descartados, minutos de revisión, tasa de aceptación sin cambios y varianza entre corridas, para fijar topes de turnos y de dólares.
4. **Conjunto propio de evaluación:** empezar con 20 a 50 tareas de fallas reales y verificación determinista primero. No hay medición de que los benchmarks públicos predigan el desempeño propio. Una sola corrida no alcanza: el resultado varía de 2 a 6 puntos entre corridas.
5. **Rotación de modelos:** seis fases con línea base, shadow, salida escalonada y retroceso de unos 30 días, con el ID del modelo fijado. Los routers automáticos no tienen cifras de ahorro respaldadas: provisional, una tabla estática de tarea a modelo.
6. **Los jueces LLM pueden ser consistentes pero no válidos:** los límites de acción se verifican con reglas, no con un juez.
7. **Consola de operación:** los protocolos A2UI, AG-UI y MCP Apps son maduros, pero ninguno ata la aprobación a un hash del efecto. Ninguna consola existente muestra costo por entrega ni cola de aprobación con hash: hay que construirlas. Las explicaciones del agente suben la aprobación sin subir la corrección: mostrar hechos calculados por el sistema.
8. **Analista de auditoría:** los "solo lectura" casi nunca lo son (consultas libres, credenciales con escritura). Necesita herramientas de consulta fijas y una credencial realmente de solo lectura. Los agentes aciertan poco en diagnóstico de causa raíz.
9. **Infraestructura como código:** OpenTofu por defecto (provisional). Terraform, OpenTofu y CloudFormation tienen plan guardado; **Azure con Bicep no tiene equivalente documentado.** La IaC de modelos tiene de 3,2 a 3,9 veces más vulnerabilidades en un preprint, y los escáneres también son código de terceros: Trivy se comprometió en marzo de 2026.
10. **Registro inmutable:** cuenta separada, retención bloqueada, un digest firmado por hora y un sello de tiempo, con copia a un tercero. El punto débil es la cuenta que aloja el registro. Borrar la clave de cifrado por titular para cumplir la supresión no tiene respaldo legal en Argentina.

## Qué se puede afirmar a un cliente

- Se mide el costo de cada entrega, con topes de turnos y de dólares. No se promete un costo fijo por entrega.
- Cada decisión humana queda atada al efecto exacto que se aprobó.
- El registro de auditoría es a prueba de manipulación dentro del plazo de retención.

## Qué no se puede afirmar

- Un costo total por entrega con respaldo, ni que el modelo más barato rinda igual.
- Que un enrutador automático ahorre una cifra determinada.
- Que el borrado de datos personales sea compatible con un registro inmutable sin una validación legal.

## Qué falta

- Medir en la propia fábrica el costo total y el tiempo de revisión.
- Resolver leyendo las normas y la FAQ de BUSL la supresión con registro inmutable y la licencia de Terraform (ronda 12).
- Probar con los primeros operadores las pantallas de aprobación.
- Todo lo de [../investigacion/registro/cola-de-investigacion.md](../investigacion/registro/cola-de-investigacion.md).
