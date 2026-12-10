# Revisión del banco de preguntas (diciembre 2026)

Se revisaron una por una las 822 preguntas: M1 350, M2 160, Lectora 72, Ciencias 120 e Historia 120.

## Qué se revisó

- **Respuesta correcta:** cada pregunta se resolvió de nuevo. En Lectora, además, se comprobó que cada cita de las explicaciones aparezca en su texto.
- **Explicación:** debe ser correcta, clara y coherente con la respuesta marcada.
- **Datos vigentes:** las preguntas de Historia y Ciudadanía se contrastaron con la legislación actual.
- **Casi duplicadas:** preguntas con los mismos datos y la misma respuesta, aunque estén escritas con otras palabras.
- **Pista de «la más larga»:** si la correcta suele ser la alternativa más larga, se puede adivinar sin saber.

## Errores corregidos

- **prob-47:** a la explicación le faltaba el 3 en la unión de los conjuntos (listaba 7 elementos pero decía 8).
- **prob-56:** tenía caracteres dañados («exclusi?n») y repetía los datos de est-35. Se reemplazó por otra pregunta.
- **eco-37:** describía el sistema de AFP anterior a la reforma de pensiones de 2025 (Ley 21.735). Ahora explica el sistema mixto.
- **m2est-36:** tenía una alternativa sin sentido («4/10 solo si se elige A»).

## Casi duplicadas reemplazadas (51)

Las preguntas nuevas tienen la respuesta verificada por código en su generador.

| Banco | Preguntas reemplazadas |
|---|---|
| M1 | num-x12, num-x19, alg-x06, geo-x06, geo-x07, geo-x11, geo-x17, geo-x18, geo-x19, est-x12, est-x13, est-x14, est-x19, prob-56, prob-58, prob-63, prob-66 |
| M2 | m2num-27, m2num-33, m2num-35, m2alg-28, m2alg-34, m2alg-35, m2geo-27, m2geo-28, m2geo-38, m2geo-40, m2est-25, m2est-27, m2est-32, m2est-33, m2est-35, m2est-40 |
| Ciencias | bio-28, qui-21, qui-23, qui-25, qui-29, qui-31, fis-22, fis-28, fis-33, fis-36 |

También se unificaron los nombres de algunas habilidades, porque estaban partiendo las estadísticas en dos (por ejemplo, «Función cuadrática» y «Funciones cuadráticas»).

## Pista de «la más larga»

Porcentaje de preguntas con alternativas de texto en que la correcta era la más larga (lo esperable por azar es 25 %):

| Prueba | Antes | Después |
|---|---|---|
| Historia | 91 % | 46 % |
| Lectora | 81 % | 25 % |
| Ciencias | 67 % | 29 % |

Se reescribieron las alternativas de unas 140 preguntas. Los distractores absurdos (por ejemplo, «Depende del color del elemento») se cambiaron por errores típicos de estudiantes.

## Controles nuevos en `tools/validar-banco.js`

- Avisa cuando dos preguntas tienen los mismos datos y la misma respuesta, aunque estén escritas con otras palabras.
- Avisa cuando en más de la mitad de las preguntas de texto de una prueba la correcta es la alternativa más larga.

## Pendiente

- Hay pocas preguntas de dificultad alta en Historia (2 de 120), Ciencias (10) y Lectora/localizar (0). Más preguntas difíciles harían más preciso el nivel en los rangos altos.
- Los 300 ejercicios del libro de M1 no fueron parte de esta revisión.
