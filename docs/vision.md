# Visión

## Qué es

Forward Factory es una fábrica de apps para clientes de nuestra empresa. Los agentes de IA construyen y las personas responden: cada decisión, cada costo y cada cambio queda registrado y se puede auditar.

El nombre lo eligió el equipo entre varias opciones. Falta una búsqueda formal de marca.

## Para quién

- **Cliente:** empresas medianas, en LATAM y empezando por Argentina, que quieren incorporar IA o modernizar procesos y no saben por dónde empezar ni cuánto cuesta.
- **Administradores de la fábrica:** técnicos de infraestructura y de IA, no desarrolladores. Esto condiciona el lenguaje y las herramientas de la plataforma.
- **Lectores del documento:** la dirección de Datco y el equipo del proyecto.

## Cómo se vende

Las apps se venden a clientes por solicitud. Una persona de nuestro equipo con el rol de FDE (ingeniero que se despliega en el cliente) entiende el negocio, entra a los procesos con los referentes del cliente y define una solución que unifique, mejore o reemplace un proceso. Los FDE son de nuestra empresa, no del cliente ni externos.

La entrega es mixta. Algunas infraestructuras se hospedan en el tenant de Datco, con acceso del cliente al servicio final. Otras se despliegan en el tenant del cliente, y para eso el desarrollo incluye infraestructura como código. Qué modelo aplica a cada caso está por definir.

## Principios

1. **Trazabilidad total.** Se registra qué llamó cada agente, cuánto tardó, cuánto consumió, cuánto costó, por qué hizo algo y por qué no hizo otra cosa, incluidos los prompts de los usuarios.
2. **Las personas deciden en las puertas.** Los agentes trabajan dentro de límites duros. Quien construye no verifica ni aprueba.
3. **Multimodelo.** No depende de una sola familia de modelos. Todo pasa por una puerta única.
4. **Evidencia antes que opinión.** Cada decisión se contrasta con fuentes, y la evidencia sobre modelos caduca con cada generación. Ver [../investigacion/PROTOCOLO.md](../investigacion/PROTOCOLO.md).
5. **Promesas medidas.** No se promete una cifra global de retorno: se promete un caso medido con línea base acordada.

## Consulta de la auditoría

Dos formas de consultar la telemetría: un agente analista de solo lectura al que un administrador puede hablarle, y la conexión de Claude Code a la fuente de telemetría para hacerle preguntas y mejorar el proceso. Todo lo legal "corre acá": no hay requisitos legales propios en esta etapa, pero ver la investigación pendiente sobre contratos y propiedad intelectual.

## Qué no es

No es un proyecto de desarrollo todavía. Esta etapa define qué proceso se automatiza, cómo trabaja la IA, cómo se gestiona y qué se gestiona y qué no.
