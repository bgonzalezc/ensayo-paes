# Ensayo PAES M1

Aplicación estática, sin frameworks ni dependencias externas. Abre `index.html` directamente en el navegador o publícala en GitHub Pages.

Sitio publicado: https://bgonzalezc.github.io/ensayo-paes

## Contenido

- 210 preguntas: 45 de Números, 45 de Álgebra y funciones, 45 de Geometría y 75 de Probabilidad y estadística. Las primeras 180 corresponden al banco original; se agregan 30 preguntas originales de probabilidad.
- Práctica por eje, corrección opcional mientras respondes, repaso de errores y explicaciones al finalizar.
- Ensayo aleatorio de 65 preguntas (17 de Números y 16 por cada eje restante), con temporizador de 140 minutos, cuadrícula de navegación y desglose de resultados por eje.
- Historial, respuestas en curso y preferencias guardados en `localStorage`, incluido el traslado automático del historial anterior de Estadística a Probabilidad y estadística.

## Estructura

- `index.html`: punto de entrada y carga ordenada de scripts.
- `styles.css`: estilos y diseño adaptable.
- `app.js`: práctica, ensayo, temporizador, persistencia y corrección.
- `data/numeros.js`, `data/algebra.js`, `data/geometria.js`, `data/probabilidad.js`: bancos independientes de preguntas.

No se requiere instalación, servidor local, compilación ni conexión a internet para usar la aplicación.
