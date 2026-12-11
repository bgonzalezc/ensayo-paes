# Jitaku · Preparación PAES

Aplicación estática, sin frameworks ni dependencias externas. Abre `index.html` directamente en el navegador o publícala en GitHub Pages.

Sitio publicado: https://bgonzalezc.github.io/ensayo-paes

## Contenido

- PAES M1: 350 preguntas (85 de Números, 85 de Álgebra y funciones, 85 de Geometría y 95 de Probabilidad y estadística). Las 80 más nuevas se agregan con `python3 tools/gen_m1_extra.py`, que verifica cada respuesta.
- PAES M2: 260 preguntas (65 por eje): logaritmos, matemática financiera, números reales, sistemas, funciones potencia, exponencial y logarítmica, trigonometría, circunferencia, dispersión, combinatoria, probabilidad condicional y modelo binomial. Se generan con `python3 tools/gen_m2.py`, que verifica cada respuesta.
- Competencia Lectora: 18 textos originales (expositivo, informativo, noticia, instructivo, normativo, columna de opinión, ensayo breve, carta al director, reseña crítica, entrevista, crónica, discurso, narrativo, microcuento, poema y fragmento dramático) con 126 preguntas (43 de Localizar, 44 de Interpretar y 39 de Evaluar). Ensayo oficial: 65 preguntas en 2 h 30 min. Se generan con `python3 tools/gen_lectora.py`.
- Ciencias: 179 preguntas (61 de Biología, 60 de Química y 58 de Física), con cálculos verificados. Ensayo oficial: 80 preguntas en 2 h 40 min. Se generan con `python3 tools/gen_ciencias.py`.
- Historia y Ciencias Sociales: 185 preguntas (63 de Historia, 61 de Formación ciudadana y 61 de Sistema económico). Ensayo oficial: 65 preguntas en 2 horas. Se generan con `python3 tools/gen_historia.py`.
- Navegación por pantallas: inicio con las pruebas, portada de cada prueba con sus ejes, práctica por eje y ensayo con pantalla previa (el cronómetro parte al tocar «Comenzar»). Cada pantalla tiene su dirección (`#/prueba`, `#/eje/0`, `#/ensayo`, `#/progreso`), así que el botón atrás funciona.
- Libro de M1 (`#/libro`), en formato de páginas: se pasa de página deslizando, con flechas o con el teclado; en pantallas anchas se ven dos páginas. Trae portada, índice con número de página y portada de capítulo, y recuerda dónde quedó el estudiante. Libro completo, de Benjamín González: 4 capítulos (Números, Álgebra y funciones, Geometría, Probabilidad y estadística), 17 unidades y 63 secciones de contenido original, con teoría breve, figuras y gráficos, ejemplos resueltos, errores comunes, trucos y 300 ejercicios con respuesta. Al pasar página, la hoja se dobla en 3D. Cada unidad enlaza a una práctica de sus habilidades en el banco. Se genera con `python3 tools/gen_libro_m1.py`, que comprueba cada respuesta. Se descarga en PDF (A4, con solucionario y marca de agua del autor en cada página) **solo con un pase vigente o cuenta de profesor**: el archivo está en el espacio privado `libros` de Supabase Storage y la app pide un enlace temporal. Después de cambiar el contenido, se regenera con `python3 tools/build_libro_pdf.py` y se sube a Storage → libros → `Libro-M1-Benjamin-Gonzalez.pdf` (en la raíz).
- Libro de M2 (`#/libro` en M2), con el mismo lector: 4 capítulos (Números: reales, logaritmos y matemática financiera; Álgebra y funciones: sistemas, cuadrática y funciones potencia, exponencial y logarítmica; Geometría: razones trigonométricas, circunferencia y homotecia; Probabilidad y estadística: combinatoria, probabilidad condicional y total, modelo binomial y medidas de dispersión), 12 unidades, 28 secciones y 146 ejercicios verificados. Se genera con `python3 tools/gen_libro_m2.py`, que reutiliza los bloques y gráficos del generador de M1. Su PDF se genera con `python3 tools/build_libro_pdf.py m2` y se sube a Storage → libros → `Libro-M2-Benjamin-Gonzalez.pdf` (en la raíz). El botón de descarga aparece solo para los libros que figuran en `BOOK_PDFS`, en `js/book.js`.
- «Mi progreso»: puntaje estimado, aciertos, avance del banco por eje, evolución de los ensayos y habilidades para reforzar con acceso directo al repaso.
- App instalable en el celular y funcionamiento sin conexión (`manifest.webmanifest`, `sw.js`).
- Práctica por eje, corrección opcional mientras respondes, repaso de errores y explicaciones al finalizar.
- Ensayo aleatorio de 65 preguntas (17 de Números y 16 por cada eje restante), con temporizador de 140 minutos, cuadrícula de navegación y desglose de resultados por eje.
- Historial, respuestas en curso y preferencias guardados en `localStorage`, incluido el traslado automático del historial anterior de Estadística a Probabilidad y estadística.

## Estructura

- `index.html`: punto de entrada; carga `js/exams.js`.
- `js/exams.js`: registro de las cinco pruebas PAES (M1, M2, Lectora, Ciencias e Historia). Elige la prueba activa (`?prueba=m1` o la última usada) y carga sus datos y los módulos.
- `js/core.js`: constantes de la prueba activa, validación del banco y utilidades.
- `js/store.js`: historial y preferencias en `localStorage`, separados por prueba.
- `js/sessions.js`: práctica, ensayo, repaso de errores y cronómetro.
- `js/scratchpad.js`: hoja para rayar.
- `js/views.js`: dibujo de las vistas de práctica y simulación.
- `js/progress.js`: «Mi progreso».
- `js/home.js`: inicio y portada de cada prueba.
- `js/book.js`: índice y lectura del libro.
- `js/interactions.js`: corrección y eventos.
- `js/main.js`: navegación entre pantallas, transiciones y app instalable.
- `data/<prueba>/<eje>.js`: bancos de preguntas, un archivo por eje.
- `styles.css`: estilos y diseño adaptable.

## Agregar preguntas o pruebas

1. Agrega preguntas en `data/<prueba>/<eje>.js` con el mismo formato (`id`, `topic`, `q`, `opts` con 4 alternativas, `correct`, `skill`, `level`, `why`).
2. Para una prueba nueva, crea sus archivos de datos y cambia `ready: true` en `js/exams.js`.
3. Valida antes de publicar:

```
node tools/validar-banco.js        # todas las pruebas listas
node tools/validar-banco.js m1     # una prueba
```

El validador revisa IDs duplicados, alternativas, metadatos, texto atrapado dentro de fórmulas y, si KaTeX está instalado (`npm install --no-save katex@0.16.9`), que cada fórmula se pueda dibujar. La GitHub Action lo ejecuta en cada cambio. Escribe los precios dentro de la fórmula, por ejemplo `$\\$1.200$`, cuando el enunciado también usa `$` para matemática.

No se requiere instalación, servidor local, compilación ni conexión a internet para usar la aplicación (KaTeX se carga desde CDN).

## Cuentas y progreso en la nube (Supabase)

La app funciona sin cuentas mientras `js/config.js` esté vacío. Para activarlas:

1. Crea un proyecto en supabase.com.
2. En SQL Editor, ejecuta `supabase/schema.sql` completo.
3. Copia la Project URL y la anon key (Project Settings → API) en `js/config.js`. Nunca uses la service_role key en la app.
4. En Authentication → URL Configuration, agrega la dirección del sitio como Site URL y Redirect URL.
5. Inicio de sesión con código de 6 dígitos: en Authentication → Emails, la plantilla «Magic Link» debe incluir `{{ .Token }}` (el código). El largo del código está en Authentication → Providers → Email → Email OTP Length (6). Si se cambia, ajusta `otpLength` en `js/config.js`.
6. Google es opcional: para mostrar el botón, configura el proveedor en Supabase y agrega `googleLogin: true` en `js/config.js`.

Tablas: `profiles`, `course_codes` (códigos de profesor con descuento), `passes` (pases pagados; solo los crea el servidor de pagos) y `progress` (historial por prueba). Todas con Row Level Security; las pruebas de seguridad están en `supabase/tests/`.

## Diseño

Estilo de grabado en tinta cobalto (#1D3A9A) sobre papel crema (#FBF6EA), con EB Garamond para títulos y Source Serif 4 para el texto (fuentes en `assets/fonts/`, licencia OFL). El efecto Liquid Glass se usa solo en lo que flota: barra superior, cronómetro y ventanas.

Las ilustraciones (`assets/emblema.svg`, `assets/jitaku-marca.svg`, `assets/paisaje.svg`) se generan con código, imitando un grabado a buril (líneas que engrosan en la sombra, cortes de luz, sombreado cruzado): `python3 tools/arte/grabado.py`.

## Niveles (estilo Elo)

Cada eje tiene un nivel que parte en 1000 (`js/levels.js`). Cada pregunta tiene una dificultad según su campo `level`: básica 850, intermedia 1150 y alta 1450. Al comprobar una pregunta, o al terminar una práctica o un ensayo, el nivel cambia según la fórmula Elo: acertar una pregunta más difícil que tu nivel sube mucho, y fallar una más fácil baja mucho. El factor K parte en 64 y baja hasta 16, así que las primeras 15 preguntas de cada eje ubican rápido al estudiante (el nivel se muestra con «?») y después los cambios son pequeños. Cada pregunta se califica una sola vez por sesión.

Rangos: Aprendiz (menos de 900), Estudiante (900), Avanzado (1100), Sabio (1300), Gran Sabio (1500) y Maestro (1700). Cada rango tiene un escudo del mismo color con un emblema distinto: brote, libro, libro con estrella, búho, búho con laureles y búho con laureles y corona. El nivel se guarda en `levels` del progreso y se sincroniza con la cuenta (gana la copia con más preguntas).

## Panel del profesor

Las cuentas de profesor (`profiles.role = 'teacher'`, aprobadas como se explica en «Aula virtual») entran directo a su aula. Está en `js/teacher.js` y usa las direcciones `#/profe`, `#/profe/CODIGO` y `#/profe/CODIGO/ALUMNO`.

- **Mis cursos:** cada código es un curso con nombre. El profesor crea cursos (`teacher_create_course`, códigos `JTK-XXXXXX`), y para cada uno ve sus alumnos, cuántos practicaron esta semana, el nivel promedio y cuántos necesitan atención.
- **Curso:** indicadores, código y enlace de invitación (`?unirse=CODIGO`), alumnos que necesitan atención (7 días sin practicar, sin práctica, un eje bajo o una caída de 80 puntos o más en el último ensayo), una tabla que se puede ordenar y filtrar, los errores comunes del curso con un enlace a la teoría del libro, una planilla CSV para Excel, y opciones para renombrar o cerrar el curso.
- **Ficha del alumno:** nivel por eje, ensayos, habilidades para reforzar y actividad reciente. Desde aquí se puede quitar al alumno del curso.
- Los datos son de la prueba elegida (M1, M2, Lectora, etc.).

Privacidad: el estudiante se une con su nombre (`join_course`) desde «Mi cuenta», ve un aviso de que su profesor verá su progreso, y puede salir cuando quiera (`leave_course`). El profesor nunca ve el correo. Todas las funciones revisan quién llama (`private.require_teacher`, `private.is_teacher_of`). Las pruebas están en `supabase/tests/03_profesor_test.sql`.

## Tareas del profesor

`js/assignments.js` y la sección 11 de `supabase/schema.sql`.

- **Qué se asigna**: el profesor asigna a un curso una práctica de un eje, un repaso de errores o un ensayo completo, con fecha límite (23:59 de ese día) y una indicación opcional.
- **Funciones**: `teacher_assignments`, `teacher_create_assignment` y `teacher_delete_assignment` para el profesor; `my_assignments` para el alumno. La tabla `assignments` no se lee directo.
- **Cuándo cuenta como hecha**: si hay una práctica de ese eje (o un ensayo) terminada después de asignarla. Si fue después de la fecha límite, queda «atrasada». Se calcula con el historial, sin guardar nada aparte.
- **Alumno**: tarjeta «Tareas de tu profesor» en la portada de la prueba, con botón para empezar y aviso de las tareas de otras pruebas.
- **Profesor**: sección «Tareas» del curso, con cuántos la hicieron, quién falta y un formulario para crear tareas.
- Si el servidor todavía no tiene la sección 11, la función simplemente no aparece.

## Aula virtual

Un espacio tipo aula virtual para cada curso (`js/aula.js`, sección 12 de `supabase/schema.sql`).

- **Cuenta de profesor con aprobación**:
  - Al iniciar sesión se elige «Soy estudiante» o «Soy profesor».
  - Quien elige profesor llena una solicitud en `#/soy-profe` (nombre, colegio, asignatura), con `request_teacher`. También puede pedirla desde «Mi cuenta».
  - El administrador (`profiles.is_admin`) aprueba o rechaza en `#/admin` (`admin_teacher_requests`, `admin_decide_teacher`). Nadie puede darse el rol a sí mismo.
- **Espacio del profesor**:
  - Por defecto el profesor solo ve su aula (`#/profe`): cualquier otra dirección lo devuelve ahí.
  - El botón «Modo estudiante» de la barra superior le permite practicar como alumno (se recuerda en el navegador), y «Volver al aula» lo regresa.
- **Pestañas de cada curso**:
  - **Resumen**: alumnos, alertas, tareas y errores comunes.
  - **Anuncios** (`#/profe/CODIGO/anuncios`): con título, texto, enlaces y opción de fijarlos arriba.
  - **Material** (`/material`):
    - Archivos de hasta 10 MB (PDF, imágenes, PowerPoint, Word, Excel o texto) en el espacio privado `material` de Storage, en la carpeta del curso.
    - Enlaces `https://` (YouTube, Drive u otros).
    - Todo se ordena por unidad.
  - **Notas** (`/notas`):
    - Libro de notas de 1,0 a 7,0 que el profesor escribe a mano. Se guarda solo; «55» cuenta como 5,5, y Enter baja al siguiente alumno.
    - Muestra el promedio por alumno y por evaluación; las notas bajo 4,0 aparecen en rojo.
    - Se pueden renombrar o eliminar evaluaciones y descargar la planilla en CSV.
- **Alumno**:
  - «Mi curso» (`#/curso`, tarjeta en la portada y botón en «Mi cuenta») muestra las tareas, los anuncios, el material (descarga con enlace temporal) y **solo sus propias notas**, con su promedio.
  - Todo viene de `my_course_space`.
- **Seguridad**:
  - Las tablas (`teacher_requests`, `course_posts`, `course_materials`, `grade_items`, `grades`) no se leen directo; todo pasa por funciones que revisan quién llama.
  - En Storage, solo el profesor dueño sube o borra archivos de su curso, y solo él y sus alumnos los descargan.
  - Las pruebas están en `supabase/tests/06_aula_test.sql`.

## Lenguaje claro para estudiantes (NNA)

`js/friendly.js`. Lo que ve el estudiante usa palabras y frecuencias simples. El panel del profesor mantiene los números exactos.

- **Aciertos**: se muestran como frecuencia. Por ejemplo, «Aciertas 2 de cada 3» en vez de «66 %». Lo visto se muestra como «Has visto 36 de 85 preguntas».
- **Niveles**:
  - Se muestran con su nombre y una barra, sin el número interno: «A mitad de camino a Sabio», «Muy cerca de…», «Te estamos ubicando…».
  - Al responder solo se avisa cuando el nivel sube («↑ Sube tu nivel»). Al fallar no aparece un número negativo.
  - En el resumen de la sesión: «Vas subiendo», «Bajó un poco», «Se mantiene».
- **Mi progreso**:
  - Empieza por «Lo que te conviene ahora»: una sola sugerencia con su botón, sin comparar con nadie.
  - Siguen las cifras con nombres claros («Último ensayo», «Respuestas correctas»), el avance por eje, lo que conviene reforzar y los ensayos. Después vienen nivel, racha y las otras pruebas.
- **Palabras**: «comodines» en vez de «protectores», «día sin práctica» en vez de «se cortó» y «ya las dominas / por repasar» en vez de «aprendidas / en repaso». El calendario de la racha queda recogido.
- **Anillo de las tarjetas de eje**: es solo un dibujo de cuánto se ha visto, sin número, para que no compita con el de aciertos.

## Barra de navegación inferior

`js/nav.js`. En el celular (hasta 760 px de ancho) hay una cápsula de vidrio flotante abajo, con íconos y la cuenta a la derecha.

- **Estudiante o visitante**: Inicio · Prueba · Mi progreso · Libro (o Mi curso, si está en uno) · cuenta.
- **Profesor en su aula**: Mi aula · Colegio (si lo administra) · Libro · Administración (si es del equipo) · cuenta.
- **Cuenta**: muestra la inicial del nombre. Con sesión abre «Mi cuenta»; sin sesión lleva a `#/ingresar`. En el celular reemplaza al botón de cuenta de la barra de arriba.
- **Pestaña activa**: lleva detrás una pastilla clara que se desliza entre pestañas (solo transform, ease-in-out, 240 ms). Los íconos se achican al tocarlos.
- **Cuándo se esconde**: en el ensayo con cronómetro, en el diagnóstico en curso y dentro del lector del libro. Ahí el contenido recupera el espacio de abajo.
- En el computador se mantiene la barra de arriba.

## Página principal e ingreso

`js/landing.js`.

- **Página principal**:
  - `#/` la muestra a quien llega por primera vez, sin cuenta y sin práctica guardada. A los demás los lleva directo a elegir prueba. `#/inicio` la muestra siempre.
  - Contenido:
    - Qué es Jitaku, con botones «Ingresar» y «Probar sin cuenta».
    - Cifras.
    - «Para quién es», con estudiantes, profesores y colegios, y el botón de ingreso de cada uno.
    - «Cómo funciona» y «Qué incluye».
    - Preguntas frecuentes (incluida la de colegios).
    - Una franja final para empezar.
  - Elegir prueba queda en `#/pruebas`.
- **Ingreso** (`#/ingresar`, también desde «Iniciar sesión» en la barra):
  - Tres caminos: «Soy colegio», «Soy profesor» y «Soy estudiante». Cada uno tiene su dirección (`#/ingresar/colegio`, `/profesor`, `/estudiante`), su explicación y su formulario de correo y código, en la misma página.
  - Al elegir un camino, las tarjetas pasan a ser un selector compacto.
  - Al entrar, cada camino va a su lugar:
    - El colegio va a su panel. Si el correo no administra un colegio, la página lo explica y ofrece entrar con otro correo.
    - El profesor de un colegio va a su aula, y el particular va a la solicitud de profesor.
    - El estudiante va a elegir prueba.
  - La ventana «Mi cuenta» se sigue usando cuando ya hay sesión y en los avisos que piden iniciar sesión (unirse a un curso, descargar el libro).
- **Movimiento**:
  - Solo se animan opacidad y transform, con ease-out, entre 160 y 300 ms.
  - La entrada de la portada se escalona una sola vez.
  - Botones y tarjetas se achican un poco al presionarlos.
  - El hover solo aplica con mouse.
  - Con «reducir movimiento» del sistema, todo se reduce a fundidos.

## Colegios

Plan para vender Jitaku a colegios (`js/school.js` y secciones 2b y 13 de `supabase/schema.sql`). Convive con los profesores independientes.

- **Alta**: el equipo de Jitaku crea el colegio en `#/admin` con su licencia (cupos de alumnos y fecha de término) y el correo de su primera persona de administración (dirección o UTP).
- **Ingreso por correo, sin RUT**:
  - Cada persona entra con el correo que cargó el colegio y el código de 6 dígitos que le llega.
  - Al iniciar sesión, `claim_school_invites` vincula la cuenta: el alumno queda en su curso con acceso completo y el profesor o la administración reciben cuenta de profesor.
- **Administración del colegio** (`#/colegio/ID`):
  - **Cursos** (`/cursos`): crear, renombrar, borrar si están vacíos y asignar profesores con su asignatura (un curso puede tener varios).
  - **Personas**:
    - Cargar una planilla pegada desde Excel o en CSV (columnas: nombre, correo, rol, curso, asignatura).
    - Antes de cargar se ve una vista previa con las filas que tienen problemas. Los cursos que faltan se crean solos.
    - También se puede buscar, filtrar, mover de curso o quitar a una persona, y copiar instrucciones para los alumnos.
  - **Licencia**: cupos usados y vigencia.
- **Avance** (`#/colegio/ID`, la primera pestaña del colegio):
  - Para dirección y UTP. Empieza con un resumen en una frase: cuántos practicaron esta semana, el eje que más cuesta y cuántos necesitan apoyo.
  - Indicadores: alumnos con cuenta, activos, nivel promedio y ensayo promedio.
  - Una tarjeta por curso, el nivel promedio por eje (el más bajo marcado), cuántos alumnos hay en cada rango y los errores más comunes.
  - La lista de quién necesita apoyo y una planilla con una fila por alumno.
  - Se cambia de prueba con `?prueba=`. Usa los mismos cálculos que el panel del profesor y lee el progreso que la base de datos deja ver a la administración (`school_students` y `private.can_see_course`). Los alumnos nunca ven a sus compañeros.
- **Profesores del colegio**:
  - Ven sus cursos con el colegio y la asignatura.
  - Cada uno lleva sus propias notas y borra solo lo suyo.
  - No pueden sacar alumnos ni cambiar el curso: eso lo hace el colegio.
- **Alumnos**:
  - La licencia vigente cuenta como pase (`my_pass` devuelve el plan `school`).
  - No pueden salir del curso ni unirse a otro con un código.
  - En «Mi curso» ven cada nota con su asignatura.
- **Seguridad**:
  - `private.teaches` y `private.can_see_course` deciden quién hace clases en un curso y quién ve su avance (sus profesores y la administración de su colegio).
  - Si un colegio se suspende o su licencia vence, su gente pierde el acceso. Las pruebas están en `supabase/tests/07_colegios_test.sql`.

## ¿Estoy listo?

`js/ready.js`, ruta `#/listo`. Responde si el estudiante está listo para su meta de puntaje en la prueba.

- **Meta**: la del plan, o `appStore.goal` si no hay plan.
- **Puntaje estimado**: combina el promedio de los últimos ensayos (hasta 3, dentro de 60 días) con lo que predicen los niveles Elo de cada eje (aciertos esperados en un ensayo completo). Se muestra siempre como rango.
- **Las 5 señales**:
  1. al menos 3 ensayos;
  2. los últimos 3 sobre la meta y estables;
  3. el último terminado a tiempo;
  4. todos los ejes en «Avanzado» o más;
  5. no más de 5 repasos pendientes para hoy.
- **Veredicto**: «¡Estás listo!», «Casi listo», «Vas bien» o «En camino».
- **Además**: los ejes donde pierde más puntos y el ritmo de sus ensayos. Si hay plan y el ritmo es creíble, una proyección al día de la prueba.

## Práctica inteligente

`js/srs.js`. Cada práctica de 20 preguntas se arma así:

- **Repaso espaciado**: hasta un 30 % son preguntas que toca repasar hoy.
  - Una pregunta fallada vuelve al día siguiente.
  - Si se acierta, vuelve en 3, 7, 16 y 35 días. Al acertarla esa última vez queda aprendida.
  - Fallarla de nuevo la reinicia.
  - El estado se guarda en `questionStats[id].box/due`. Para el historial anterior se deduce de los errores y los aciertos seguidos.
- **A tu nivel**: el resto son preguntas nunca vistas, con cuotas por dificultad según la probabilidad de acierto con el nivel Elo del eje (objetivo ≈ 2 de cada 3). Cuando el nivel es provisional se reparte más parejo.
- **Banco agotado**: si el estudiante ya vio todo, se completa con repasos próximos y luego con las preguntas vistas hace más tiempo.
- **Dónde se ve**:
  - «N para repasar hoy» en la tarjeta del eje;
  - el botón «Repasar hoy»;
  - la etiqueta «Repaso» en la ficha;
  - la composición en el resumen;
  - «aprendidas / en repaso / para hoy» en Mi progreso.
- El repaso del plan usa estas mismas preguntas.

## Diagnóstico y plan de estudio

`js/plan.js`. Las dos rutas son por prueba, y su estado se guarda en `appStore.diagnostic` y `appStore.plan`. Ambos se sincronizan con la cuenta.

- **`#/diagnostico`**: muestra una pregunta a la vez y no da feedback hasta el final. Se puede marcar «No sé».
  - M1, M2, Ciencias e Historia: 4 preguntas por eje, con los ejes intercalados y dificultad adaptativa. Parte en intermedia; si acierta sube un nivel y si falla baja uno.
  - Lectora: dos textos completos.
  - Cada respuesta actualiza el nivel Elo del eje. No cuenta como práctica ni gasta el límite del plan gratis, y si se sale a mitad se puede retomar.
- **`#/plan`**: el estudiante elige la fecha (PAES Regular o de Invierno, que son fechas **estimadas** hasta que el DEMRE publique el calendario, u otra fecha), los días de estudio y una meta opcional.
  - La semana se arma cada lunes:
    - más prácticas en los ejes con nivel más bajo;
    - ensayos según la fase: Base cada 2 semanas, Consolidación (≤ 12 semanas) 1 por semana, Recta final (≤ 3 semanas) 2 por semana;
    - repaso de errores si hay errores pendientes.
  - El plan gratis tiene 1 ensayo al mes.
  - Al terminar una práctica o un ensayo, la tarea de la semana se marca sola.
- **Portada de la prueba**: muestra «Tu tarea de hoy» con un solo botón, o la invitación al diagnóstico si todavía no hay plan.

## Bienvenida y buscadores

- **Portada (`#/`)**: incluye «Qué es Jitaku» (`js/welcome.js`), con lo que trae la app, el enlace a planes, el acceso para profesores y preguntas frecuentes. Las respuestas usan los límites reales del plan gratis y el precio del pase. Se muestra abierta en la primera visita y recogida para quien ya practicó.
- **`index.html`**: trae el mismo resumen en texto plano dentro de `<main>`, para buscadores y para quien abre la página sin JavaScript (la app lo reemplaza al cargar). También trae datos estructurados (`WebApplication` y `FAQPage`).
- **`robots.txt` y `sitemap.xml`**: están en la raíz del sitio. Mientras el sitio esté en `github.io/ensayo-paes`, Google no lee ese `robots.txt`; el sitemap se puede enviar en Search Console. Con un dominio propio, ambos funcionan solos.

## Rachas

`js/streak.js`. Hay una sola racha para toda la app: un día suma cuando el estudiante termina una práctica, un ensayo o el diagnóstico en cualquier prueba.

- **Protectores**: gana uno cada 7 días seguidos, con un máximo de 2. Si un día no estudia, se usa uno y la racha sigue.
- **Días de descanso del plan**: no cortan la racha ni suman. Cada día pasado se cierra una sola vez con el plan vigente, así que cambiar el plan no corta una racha hacia atrás.
- **Datos**: cada prueba guarda `activeDays` y `restDays`. La racha se calcula juntando todas las pruebas del navegador y, con cuenta, también las de la nube. Para quienes ya practicaban, se reconstruye desde el historial.
- **Dónde se ve**: barra en el inicio y en cada prueba, aviso en el resumen al sumar el día, panel con calendario en Mi progreso, y columna en el panel del profesor (también en el CSV).

## Planes y plan gratis

`js/access.js` y la página `#/planes`.

| | Gratis | Con pase |
|---|---|---|
| Prácticas por eje | 1 al día | Ilimitadas |
| Ensayos completos | 1 al mes | Ilimitados |
| Libro | Capítulos I y II | Completo, y el PDF |

- Pases: 2 semanas $3.990, 1 mes $6.990 y 6 meses $29.990. Son un pago único y sirven para todas las pruebas. Los precios oficiales están en `public.plans`, y la página usa los mismos como referencia.
- El código de curso da 20 % de descuento (`course_codes.discount_pct`), y la página de planes ya lo aplica.
- `my_pass()` devuelve el pase vigente. Los profesores y quienes tienen un pase vigente tienen acceso completo.
- Los límites se cuentan con el historial, que se sincroniza con la cuenta. Sin cuentas activadas (`config.js` vacío o `paywall: false`), no hay límites.
- El pago todavía no está conectado: «Elegir» explica que el pago en línea llega pronto. Al crear la cuenta de comercio (Mercado Pago o Flow) se conecta `startCheckout()` con un servidor que crea el pase en `public.passes` después del pago.
- Las preguntas y el libro son archivos públicos del sitio, así que los límites ordenan el uso pero no esconden el contenido.

## Páginas legales

`js/legal.js`, en `#/terminos`, `#/privacidad` y `#/cookies`, con enlaces al pie de todas las páginas, en el inicio de sesión, en «Unirme a un curso» y en Planes.

- El responsable, el correo de contacto y la fecha de actualización están en la constante `LEGAL`. Antes de vender hay que completar `rut` y `address`, porque la ley exige identificar al vendedor.
- La privacidad se basa en la Ley 19.628, vigente hasta el 15 de octubre de 2027. Desde ese día rige la Ley 21.719, aplazada por la Ley 21.855.
- Retracto de 10 días corridos (Ley 19.496), sin renovación automática y sin relación con el DEMRE.
- Sin cookies de publicidad ni de analítica: solo almacenamiento local necesario, así que no hay aviso de cookies.
- Es un borrador: conviene que lo revise un abogado.

## Calidad del banco

`tools/validar-banco.js` también avisa si dos preguntas tienen los mismos datos y la misma respuesta, y si en una prueba la correcta suele ser la alternativa más larga. La revisión completa de diciembre de 2026 está en `docs/revision-banco-2026-12.md`.
