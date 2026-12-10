"""Banco inicial de Competencia Lectora: textos originales escritos para Jitaku.
Uso: python3 tools/gen_lectora.py   (escribe data/lectora/*.js)"""
import json, os

TEXTOS = {
  "dormir": {
    "titulo": "Dormir para aprender",
    "tipo": "Texto expositivo",
    "parrafos": [
      "Durante años se pensó que el sueño era tiempo perdido: horas en que el cuerpo descansa y la mente se apaga. Hoy la investigación sobre la memoria muestra lo contrario. Mientras dormimos, el cerebro ordena y fortalece lo que aprendimos durante el día.",
      "El proceso se conoce como consolidación de la memoria. Durante el sueño profundo, el hipocampo, una estructura clave para formar recuerdos nuevos, vuelve a activar la información del día y la transfiere a la corteza cerebral, donde queda guardada de forma más estable. Por eso, estudiar y luego dormir bien suele dar mejores resultados que estudiar toda la noche.",
      "Los adolescentes necesitan, en promedio, entre ocho y diez horas de sueño. Sin embargo, muchos duermen bastante menos, en parte porque su reloj biológico se retrasa durante esta etapa: tienden a sentir sueño más tarde y, en consecuencia, a despertar más tarde de lo que exigen los horarios escolares.",
      "Las pantallas agravan el problema. La luz que emiten puede retrasar la liberación de melatonina, la hormona que prepara al cuerpo para dormir, de modo que quien revisa el celular en la cama suele demorar más en conciliar el sueño.",
      "Los especialistas recomiendan mantener horarios regulares, dejar las pantallas una hora antes de acostarse y no sacrificar el descanso la noche previa a una prueba. Dormir, en definitiva, también es estudiar."
    ]
  },
  "celulares": {
    "titulo": "Celulares en la sala: ¿prohibir o enseñar?",
    "tipo": "Columna de opinión",
    "parrafos": [
      "Cada marzo vuelve el mismo debate: ¿deben los colegios prohibir los celulares? Quienes defienden la prohibición tienen buenas razones. Las notificaciones interrumpen la concentración, y retomar una tarea después de una interrupción toma tiempo. Además, el teléfono puede convertirse en un canal de acoso entre compañeros.",
      "Sin embargo, una prohibición total trata el problema como si el aparato fuera solo una amenaza. El mismo teléfono que distrae permite buscar información, grabar un experimento o practicar un idioma. Expulsarlo de la sala no enseña a usarlo; solo posterga ese aprendizaje hasta un momento en que no habrá un profesor cerca.",
      "Propongo un camino intermedio: los celulares deben permanecer guardados durante la clase, salvo cuando el docente decida usarlos con un fin pedagógico. Esta regla protege la concentración sin renunciar a las oportunidades del aparato. Pero debe ir acompañada de algo más difícil: enseñar a administrar la atención, a reconocer cuándo una aplicación está diseñada para no dejarnos ir y a decidir cuándo desconectarse.",
      "Prohibir es sencillo; educar, no. Pero la escuela no existe para lo sencillo, sino para preparar a los estudiantes para el mundo en que vivirán. Y ese mundo, nos guste o no, cabe en una pantalla."
    ]
  },
  "micro": {
    "titulo": "La última micro",
    "tipo": "Texto narrativo",
    "parrafos": [
      "Antonia llegó al paradero cuando el reloj de la farmacia marcaba las once y diez. Había estudiado en la biblioteca hasta que el guardia apagó las luces, y ahora solo le quedaba esperar la última micro con el cuaderno apretado contra el pecho, como si los logaritmos pudieran escaparse.",
      "En la banca había un hombre mayor con un termo. Le ofreció un vaso de té sin decir palabra, y ella, que nunca aceptaba nada de desconocidos, aceptó. «Mi nieta también da la prueba este año», dijo él al fin. «Dice que las matemáticas no son lo suyo». Antonia sonrió: ella había dicho exactamente lo mismo en marzo.",
      "Hablaron del frío, de la micro que no llegaba y de que nadie nace sabiendo. Cuando los focos aparecieron al fondo de la avenida, el hombre se puso de pie con esfuerzo. «No era mi micro», explicó. «Yo vivo aquí al lado. Solo bajo a esperar con quien esté esperando».",
      "Antonia subió y se sentó junto a la ventana. Lo vio quedarse en la banca, desenroscando otra vez el termo para alguien que acababa de llegar. Abrió el cuaderno. Por primera vez en semanas, los ejercicios le parecieron menos una muralla que un camino."
    ]
  },
  "techos": {
    "titulo": "Techos que enfrían la ciudad",
    "tipo": "Texto informativo",
    "parrafos": [
      "En muchas ciudades, el calor del verano se acumula sobre el asfalto y el cemento, que absorben la radiación del sol durante el día y la liberan de noche. El resultado se conoce como isla de calor urbana: las zonas más construidas pueden ser varios grados más cálidas que los campos que las rodean.",
      "Una de las respuestas que han probado distintas ciudades del mundo son los techos verdes: cubiertas con una capa de tierra liviana y plantas resistentes, instaladas sobre una membrana impermeable. Las plantas dan sombra y, al evaporar agua, enfrían el aire que las rodea.",
      "Los beneficios no terminan ahí. Un techo verde retiene parte del agua de lluvia, lo que alivia el alcantarillado durante las tormentas, y además aísla el edificio, de modo que se necesita menos energía para calefaccionarlo en invierno y para enfriarlo en verano.",
      "Sin embargo, no cualquier techo sirve. La estructura debe soportar el peso de la tierra empapada, y las especies deben elegirse según el clima: en zonas secas conviene usar plantas suculentas o nativas que requieran poco riego. Por eso, los especialistas insisten en evaluar cada edificio antes de instalar uno.",
      "Los techos verdes no resolverán por sí solos el calentamiento de las ciudades, pero muestran que la arquitectura puede trabajar a favor del clima y no en su contra."
    ]
  },
  "biblioteca": {
    "titulo": "La biblioteca no está vacía",
    "tipo": "Carta al director",
    "parrafos": [
      "Señor Director: leí con preocupación que algunas bibliotecas municipales estarían evaluando reducir sus horarios por la baja cantidad de préstamos de libros. Entiendo la lógica de los números, pero creo que se está midiendo lo que no corresponde.",
      "Una biblioteca no es solo un depósito de libros. Es uno de los pocos lugares públicos y gratuitos donde un estudiante puede quedarse varias horas sin pagar, con calefacción, internet y silencio. En mi barrio, las mesas se llenan cada tarde de jóvenes que preparan la PAES, aunque muchos nunca se lleven un libro a la casa.",
      "Si el préstamo de libros es el único indicador, la biblioteca parecerá vacía aunque esté repleta. Propongo que también se cuenten las visitas, las horas de uso de las salas y la participación en talleres. Solo así sabremos cuánto vale realmente este espacio.",
      "Cerrar antes una biblioteca es apagar la luz de muchas casas que no tienen dónde estudiar."
    ],
    "firma": "Una vecina y usuaria de la biblioteca de su barrio"
  },
  "oficio": {
    "titulo": "Oficio de la mañana",
    "tipo": "Poema",
    "parrafos": [
      "Antes que el sol, mi madre enciende / la cocina como quien abre un libro: / primero el agua, después el pan, / y al final, sin apuro, la radio.",
      "Yo la miraba desde el umbral del sueño / sin entender todavía que el amor / tiene a veces la forma de una tetera / y el ruido pequeño de una cuchara.",
      "Ahora que me levanto antes que todos / para estudiar lo que ella no pudo, / enciendo la cocina, pongo el agua, / y la casa entera vuelve a ser su voz."
    ]
  },
  "mochila": {
    "titulo": "Tu mochila de emergencia",
    "tipo": "Texto instructivo",
    "parrafos": [
      "Chile es un país expuesto a sismos, incendios e inundaciones. Tener una mochila de emergencia lista permite reaccionar rápido si hay que salir de la casa.",
      "Qué incluir: agua embotellada, alimentos que no necesiten refrigeración, una linterna con pilas de repuesto, una radio a pilas, un botiquín básico, copias de documentos importantes, un cargador portátil y ropa de abrigo.",
      "Cómo mantenerla: revísala cada seis meses. Cambia el agua y los alimentos antes de que venzan y comprueba que las pilas funcionen.",
      "Dónde guardarla: en un lugar fácil de alcanzar, cerca de la salida, que todos en la familia conozcan.",
      "Recuerda: la mochila no reemplaza un plan familiar. Acuerden un punto de encuentro y una persona de contacto que viva en otra ciudad."
    ]
  },
  "entrevista": {
    "titulo": "«Leer es aprender a mirar»",
    "tipo": "Entrevista",
    "parrafos": [
      "Desde hace quince años, Marta atiende la biblioteca de un liceo. Conversamos con ella sobre lo que leen, y lo que no leen, los adolescentes.",
      "—¿Es cierto que los jóvenes ya no leen? —Leen muchísimo, pero no siempre libros: mensajes, foros, subtítulos. El desafío es que esa lectura rápida no reemplaza la lectura lenta, la que exige detenerse en un párrafo difícil.",
      "—¿Qué libros piden más? —Los que recomiendan sus compañeros. Una recomendación entre pares vale más que diez listas oficiales. Por eso tenemos un mural donde los estudiantes dejan reseñas breves de lo que han leído.",
      "—¿Qué consejo le daría a alguien que prepara la PAES de Lectora? —Que lea de todo un poco y que, al terminar cada texto, se pregunte para qué fue escrito. Quien entiende el propósito de un texto ya hizo la mitad del trabajo."
    ]
  },
  "examen": {
    "titulo": "Mejor de lo que creía",
    "tipo": "Microcuento",
    "parrafos": [
      "El día de la prueba, Tomás llegó con tres lápices, una goma nueva y la certeza de que lo había olvidado todo.",
      "Leyó la primera pregunta y no entendió nada. Leyó la segunda y entendió algo. En la tercera, sin saber cómo, la mano empezó a escribir sola, como si hubiera estado estudiando por su cuenta durante todos esos meses.",
      "Al salir, su hermana le preguntó cómo le había ido. Tomás miró sus dedos manchados de grafito y respondió: «Mejor de lo que creía mi cabeza»."
    ]
  },
  "noticia": {
    "titulo": "Liceo de Coquimbo instala su propia estación meteorológica",
    "tipo": "Noticia",
    "parrafos": [
      "Un grupo de estudiantes de tercero medio de un liceo de Coquimbo instaló en el techo de su establecimiento una estación meteorológica construida por ellos mismos. El equipo mide temperatura, humedad, presión y velocidad del viento cada diez minutos.",
      "La iniciativa nació en la clase de Física, cuando el curso quiso comprobar si las nieblas matinales eran más frecuentes que hace diez años. «No encontramos datos de nuestro barrio, así que decidimos producirlos», explicó Josefa, una de las estudiantes.",
      "Para financiar los sensores, el curso organizó una feria de ciencias y recibió el apoyo de una universidad de la región, que además revisó la calibración de los instrumentos.",
      "Los datos se publican en una página web abierta y ya los consultan agricultores del sector. El próximo desafío, según el profesor a cargo, es comparar sus mediciones con las de la estación oficial más cercana para evaluar su precisión."
    ]
  },
  "resena": {
    "titulo": "Una novela que se lee de un tirón, aunque tropieza al final",
    "tipo": "Reseña crítica",
    "firma": "Por Camila Ortúzar, crítica literaria",
    "parrafos": [
      "«El faro de los nombres» cuenta la historia de Inés, una adolescente que pasa un verano en una caleta del sur con su abuelo, el último guardián de un faro que está por cerrarse. Lo que empieza como un castigo se convierte en una investigación sobre los nombres que alguien grabó, año tras año, en la escalera de la torre.",
      "El gran acierto de la autora es la voz de Inés: irónica, insegura y muy creíble. Los diálogos con el abuelo, llenos de silencios, dicen más sobre la familia que cualquier explicación. Además, la descripción del mar y del viento logra que el paisaje sea un personaje más.",
      "Sin embargo, el desenlace resulta apresurado. Después de doscientas páginas construyendo el misterio con paciencia, todo se resuelve en un capítulo, con una carta que lo explica todo. El lector merecía descubrir más por sí mismo.",
      "Con todo, es una novela que se lee de un tirón y que recomiendo, sobre todo a lectores jóvenes que buscan historias sobre la memoria y los vínculos familiares."
    ]
  },
  "obra": {
    "titulo": "La mudanza",
    "tipo": "Fragmento dramático",
    "parrafos": [
      "(Living casi vacío. Cajas apiladas. MARTA, de dieciséis años, está sentada sobre una caja con los audífonos puestos. Entra su padre, RAÚL, con una lámpara antigua en las manos.)",
      "RAÚL: ¿Y esta lámpara? ¿La llevamos o la dejamos?",
      "MARTA: (Sin sacarse los audífonos.) Haz lo que quieras. Igual nadie me preguntó si quería irme.",
      "RAÚL: (Deja la lámpara en el suelo, con cuidado.) Era de tu abuela. Leía con ella todas las noches… Pensé que quizás tú la querrías para tu pieza nueva.",
      "MARTA: (Se saca un audífono. Mira la lámpara un largo rato.) … ¿La de la pantalla con pájaros?",
      "RAÚL: La misma. (Pausa.) Yo tampoco quería irme, ¿sabes? Pero el trabajo está allá.",
      "MARTA: (Se levanta, toma la lámpara y la abraza.) Esta va conmigo. En mi caja."
    ]
  }
}

# (eje, texto, enunciado, alternativas, correcta, habilidad, nivel, explicación)
PREGUNTAS = [
  ("localizar", "dormir", "Según el texto, ¿qué ocurre en el cerebro durante el sueño profundo?",
   ["La corteza borra los recuerdos que no se usaron durante el día y guarda el resto.", "El hipocampo reactiva la información del día y la transfiere a la corteza.", "Se libera melatonina para fijar los recuerdos nuevos.", "El reloj biológico se adelanta para despertar más temprano."], 1,
   "Localizar información explícita", "básica",
   "El párrafo 2 lo dice explícitamente: el hipocampo «vuelve a activar la información del día y la transfiere a la corteza cerebral»."),
  ("localizar", "dormir", "De acuerdo con el texto, ¿cuántas horas de sueño necesitan en promedio los adolescentes?",
   ["Entre seis y ocho horas.", "Al menos diez horas.", "Entre ocho y diez horas.", "Entre siete y nueve horas."], 2,
   "Localizar información explícita", "básica",
   "El párrafo 3 indica que los adolescentes necesitan «entre ocho y diez horas de sueño»."),
  ("interpretar", "dormir", "¿Cuál es la idea principal del texto?",
   ["Los adolescentes duermen poco solo porque usan pantallas.", "El hipocampo es la estructura más importante del cerebro.", "Estudiar de noche, sin dormir, es la mejor forma de preparar una prueba importante.", "El sueño cumple un papel activo en el aprendizaje, por lo que conviene cuidarlo."], 3,
   "Sintetizar la idea principal", "intermedia",
   "Todo el texto desarrolla que dormir fortalece lo aprendido y termina con recomendaciones para dormir bien. Las otras opciones son detalles parciales o contradicen el texto."),
  ("interpretar", "dormir", "En el contexto del párrafo 2, la palabra «consolidación» puede reemplazarse, sin cambiar el sentido, por",
   ["afianzamiento.", "reunión.", "disminución.", "aparición."], 0,
   "Vocabulario en contexto", "intermedia",
   "El párrafo explica que la información queda «guardada de forma más estable»: consolidar es afianzar, fortalecer."),
  ("evaluar", "dormir", "¿Cuál es el propósito principal del texto?",
   ["Narrar la experiencia de un estudiante que no podía dormir la noche antes de una prueba.", "Informar sobre la relación entre el sueño y el aprendizaje, y entregar recomendaciones.", "Criticar a los colegios por sus horarios de entrada demasiado tempranos.", "Convencer a los padres de prohibir los celulares en la casa por la noche."], 1,
   "Evaluar el propósito", "intermedia",
   "Es un texto expositivo: explica cómo el sueño influye en la memoria y cierra con recomendaciones. No narra, ni critica a los colegios, ni pide prohibir celulares."),
  ("evaluar", "dormir", "¿Qué relación hay entre los párrafos 3 y 4?",
   ["El párrafo 4 contradice lo afirmado en el párrafo 3 con nuevos datos.", "El párrafo 3 da un ejemplo concreto de lo que define el párrafo 4.", "El párrafo 3 presenta un problema y el párrafo 4 agrega un factor que lo empeora.", "El párrafo 4 resume las ideas del párrafo 3 y propone una solución para los colegios."], 2,
   "Relacionar partes del texto", "alta",
   "El párrafo 3 plantea que los adolescentes duermen poco; el 4 comienza con «Las pantallas agravan el problema», es decir, suma una causa que lo empeora."),

  ("localizar", "celulares", "Según el autor, ¿qué razón dan quienes defienden prohibir los celulares?",
   ["Las notificaciones interrumpen la concentración.", "Los teléfonos son demasiado caros para algunos estudiantes.", "Los profesores no saben usar la tecnología.", "Los celulares impiden grabar experimentos."], 0,
   "Localizar información explícita", "básica",
   "En el párrafo 1 se lee: «Las notificaciones interrumpen la concentración». También se menciona el acoso, pero no las otras razones."),
  ("localizar", "celulares", "¿Qué propone el autor?",
   ["Prohibirlos en todo el colegio, incluidos los recreos y el almuerzo.", "Permitir su uso libre en clases para que los estudiantes investiguen.", "Dejarlos en una caja a la entrada del colegio hasta la salida.", "Mantenerlos guardados en clases, salvo cuando el docente los use con un fin pedagógico."], 3,
   "Localizar información explícita", "básica",
   "El párrafo 3 lo plantea como «un camino intermedio»: guardados durante la clase, salvo uso pedagógico decidido por el docente."),
  ("interpretar", "celulares", "¿Qué quiere decir el autor con la frase «ese mundo, nos guste o no, cabe en una pantalla»?",
   ["Que las pantallas de los celulares son cada vez más grandes.", "Que gran parte de la vida actual transcurre a través de dispositivos digitales.", "Que el mundo se ha vuelto más pequeño gracias a los viajes.", "Que los estudiantes de hoy prefieren leer en pantallas antes que en libros impresos."], 1,
   "Interpretar lenguaje figurado", "intermedia",
   "Es una expresión figurada: la vida para la que la escuela prepara pasa en buena parte por lo digital. No habla literalmente del tamaño de las pantallas."),
  ("interpretar", "celulares", "En el párrafo 2, la palabra «posterga» significa",
   ["impide.", "acelera.", "aplaza.", "garantiza."], 2,
   "Vocabulario en contexto", "básica",
   "Postergar es dejar algo para más tarde: el aprendizaje ocurrirá después, sin un profesor cerca."),
  ("evaluar", "celulares", "¿Qué tipo de texto es y cuál es su propósito?",
   ["Una noticia que informa sobre una nueva ley escolar que prohíbe los celulares.", "Un texto instructivo para configurar el celular.", "Una reseña que evalúa una aplicación educativa.", "Una columna de opinión que busca convencer de una postura intermedia."], 3,
   "Evaluar el propósito", "intermedia",
   "El autor escribe en primera persona («Propongo»), presenta argumentos y defiende una postura: es una columna de opinión con intención persuasiva."),
  ("evaluar", "celulares", "¿Qué estrategia usa el autor en el párrafo 1, antes de exponer su postura?",
   ["Reconoce los argumentos de quienes piensan distinto.", "Cita estadísticas oficiales del Ministerio de Educación.", "Cuenta una anécdota personal de su época escolar.", "Ridiculiza a quienes defienden la prohibición."], 0,
   "Evaluar la argumentación", "alta",
   "Dice que quienes defienden la prohibición «tienen buenas razones» y las expone. Reconocer la postura contraria hace más creíble el argumento propio."),

  ("localizar", "micro", "¿Por qué Antonia estaba en el paradero a esa hora?",
   ["Venía de trabajar en la farmacia.", "Había estudiado en la biblioteca hasta que cerró.", "Había ido a visitar a su abuelo.", "Había perdido la micro anterior por quedarse conversando."], 1,
   "Localizar información explícita", "básica",
   "El párrafo 1 dice que «había estudiado en la biblioteca hasta que el guardia apagó las luces»."),
  ("localizar", "micro", "¿Qué revela el hombre cuando llega la micro?",
   ["Que era el abuelo de Antonia y había venido a buscarla al paradero.", "Que trabajaba como conductor y esperaba el cambio de turno.", "Que no esperaba esa micro: baja a acompañar a quien esté esperando.", "Que había perdido su micro y prefería esperar la siguiente."], 2,
   "Localizar información explícita", "intermedia",
   "En el párrafo 3 explica: «No era mi micro (...) Solo bajo a esperar con quien esté esperando»."),
  ("interpretar", "micro", "¿Qué sugiere la frase «como si los logaritmos pudieran escaparse»?",
   ["Que el cuaderno de Antonia estaba roto.", "Que hacía mucho viento en el paradero.", "Que a Antonia no le interesaban las matemáticas y quería olvidarlas pronto.", "El temor de Antonia a olvidar lo que acababa de estudiar."], 3,
   "Interpretar lenguaje figurado", "intermedia",
   "Apretar el cuaderno «como si» los contenidos pudieran huir es una comparación que muestra su ansiedad por retener lo estudiado."),
  ("interpretar", "micro", "¿Qué cambio experimenta Antonia al final del relato?",
   ["Ve los ejercicios con más esperanza, como un desafío posible.", "Decide dejar de estudiar matemáticas.", "Se molesta con el hombre por haberla distraído de su estudio en el paradero.", "Descubre que tomó la micro equivocada."], 0,
   "Inferir cambios en los personajes", "intermedia",
   "Los ejercicios le parecen «menos una muralla que un camino»: pasan de ser un obstáculo a algo que se puede recorrer."),
  ("evaluar", "micro", "¿Qué función cumple en el relato el comentario sobre la nieta del hombre?",
   ["Explica a los lectores cómo funciona la PAES y cómo se prepara.", "Crea un vínculo entre los personajes al mostrar una experiencia compartida.", "Introduce un conflicto entre Antonia y el hombre que luego se resuelve.", "Revela que el hombre es el narrador y el abuelo de la protagonista."], 1,
   "Evaluar recursos narrativos", "alta",
   "Antonia se reconoce en la nieta («ella había dicho exactamente lo mismo»): ese detalle acerca a dos desconocidos."),
  ("evaluar", "micro", "¿Qué recurso usa el último párrafo para expresar el cambio de Antonia?",
   ["Una enumeración de las fórmulas que Antonia estudió.", "Una pregunta retórica dirigida directamente al lector.", "Una comparación: los ejercicios pasan de muralla a camino.", "Un diálogo final entre Antonia y el conductor de la micro."], 2,
   "Evaluar recursos narrativos", "alta",
   "«Menos una muralla que un camino» compara los ejercicios con dos imágenes opuestas: un obstáculo y una vía para avanzar."),
  ("localizar", "techos", "Según el texto, ¿qué es la isla de calor urbana?",
   ["Un tipo de techo cubierto de plantas que refresca los edificios.", "El fenómeno por el que las zonas construidas son más cálidas que su entorno rural.", "La zona de la ciudad donde se concentran las olas de calor del verano.", "El aumento de la temperatura del mar cerca de las ciudades costeras durante el verano."], 1,
   "Localizar información explícita", "básica",
   "El párrafo 1 la define: «las zonas más construidas pueden ser varios grados más cálidas que los campos que las rodean»."),
  ("localizar", "techos", "¿Cuál de los siguientes beneficios de los techos verdes menciona el texto?",
   ["Eliminan el ruido de la ciudad.", "Producen alimentos para todo el edificio.", "Retienen parte del agua de lluvia.", "Abaratan la construcción de edificios nuevos."], 2,
   "Localizar información explícita", "básica",
   "El párrafo 3 dice que un techo verde «retiene parte del agua de lluvia». Las otras opciones no aparecen en el texto."),
  ("interpretar", "techos", "¿Qué se puede inferir del párrafo 4?",
   ["Los techos verdes solo funcionan en climas lluviosos.", "Cualquier planta sirve si se riega lo suficiente.", "Los especialistas se oponen a instalar techos verdes en edificios antiguos de la ciudad.", "Un techo verde mal planificado podría dañar la estructura o fracasar."], 3,
   "Inferir información implícita", "intermedia",
   "Si la estructura debe soportar el peso y las plantas deben elegirse según el clima, se infiere que sin esa evaluación el techo podría causar daños o no funcionar."),
  ("interpretar", "techos", "En el párrafo 3, la palabra «alivia» puede reemplazarse, sin cambiar el sentido, por",
   ["descongestiona.", "inunda.", "reemplaza.", "ilumina."], 0,
   "Vocabulario en contexto", "básica",
   "Al retener agua, el techo reduce la carga del alcantarillado durante las tormentas: lo descongestiona."),
  ("evaluar", "techos", "¿Qué función cumple el párrafo 4 dentro del texto?",
   ["Presenta limitaciones y condiciones para instalar techos verdes.", "Refuta la idea de que los techos verdes enfrían el aire.", "Narra la historia de un edificio que instaló un techo verde con buenos resultados.", "Resume los beneficios mencionados antes."], 0,
   "Relacionar partes del texto", "intermedia",
   "Comienza con «Sin embargo, no cualquier techo sirve» y explica condiciones (peso, especies, evaluación): matiza lo dicho antes sin negarlo."),
  ("evaluar", "techos", "¿Qué postura expresa el párrafo final?",
   ["Los techos verdes son inútiles frente al calentamiento.", "Los techos verdes son una ayuda valiosa, aunque no una solución completa.", "Los techos verdes resolverán por sí solos el problema del calor.", "Los techos verdes deberían ser obligatorios en todos los edificios."], 1,
   "Evaluar la postura del texto", "intermedia",
   "Dice que «no resolverán por sí solos» el problema, «pero muestran» que la arquitectura puede ayudar: valora la medida sin exagerarla."),

  ("localizar", "biblioteca", "Según la carta, ¿por qué algunas bibliotecas evalúan reducir sus horarios?",
   ["Por la baja cantidad de préstamos de libros.", "Por falta de presupuesto para la calefacción.", "Por problemas con la conexión a internet.", "Por reclamos de los vecinos por el ruido."], 0,
   "Localizar información explícita", "básica",
   "El párrafo 1 indica que se evalúa reducir horarios «por la baja cantidad de préstamos de libros»."),
  ("localizar", "biblioteca", "¿Qué propone la autora de la carta?",
   ["Cobrar multas por atraso para que más vecinos devuelvan y pidan libros.", "Cerrar los fines de semana y abrir más horas durante los días hábiles.", "Prestar computadores y tablets en vez de libros para atraer a más jóvenes del barrio.", "Contar también las visitas, el uso de las salas y la participación en talleres."], 3,
   "Localizar información explícita", "básica",
   "El párrafo 3 lo plantea: «Propongo que también se cuenten las visitas, las horas de uso de las salas y la participación en talleres»."),
  ("interpretar", "biblioteca", "¿Qué quiere decir la autora con «se está midiendo lo que no corresponde»?",
   ["Que hay errores de cálculo en las estadísticas que publica la municipalidad.", "Que el indicador usado no refleja el uso real de la biblioteca.", "Que los servicios públicos no deberían medirse.", "Que los libros prestados se contaron mal."], 1,
   "Interpretar la tesis", "intermedia",
   "La carta explica que muchos usan la biblioteca sin pedir libros: contar solo préstamos no muestra cuánto se usa el espacio."),
  ("interpretar", "biblioteca", "¿Qué sentido tiene la frase «es apagar la luz de muchas casas que no tienen dónde estudiar»?",
   ["Que el cierre provocará cortes de electricidad en las casas del barrio.", "Que las familias deberán pagar más por la luz para estudiar en casa.", "Que se quitará a muchas familias un lugar para estudiar que no tienen en casa.", "Que muchas casas del barrio quedarán vacías y a oscuras por las noches."], 2,
   "Interpretar lenguaje figurado", "intermedia",
   "Es una metáfora: la biblioteca funciona como la «luz» de estudio de quienes no tienen ese espacio en su casa."),
  ("evaluar", "biblioteca", "¿Qué función cumple la observación sobre el barrio de la autora (párrafo 2)?",
   ["Contradice la tesis de la carta con un caso que la debilita.", "Introduce un tema nuevo que no se relaciona con la propuesta de contar las visitas.", "Muestra que los jóvenes del barrio ya no leen libros en papel.", "Respalda con un ejemplo que la biblioteca se usa aunque no se presten libros."], 3,
   "Evaluar la argumentación", "intermedia",
   "Las mesas llenas de estudiantes que no se llevan libros son evidencia de su argumento: el uso real supera a los préstamos."),
  ("evaluar", "biblioteca", "¿A qué género pertenece el texto y cuál es su intención?",
   ["Carta al director que busca convencer de una postura.", "Noticia que informa el cierre de una biblioteca.", "Cuento sobre una estudiante que prepara la PAES.", "Instructivo para usar los servicios de la biblioteca."], 0,
   "Evaluar el propósito", "básica",
   "Comienza con «Señor Director», defiende una postura con argumentos y una propuesta, y termina con la firma de la autora."),
  ("localizar", "oficio", "Según la primera estrofa, ¿qué hace la madre antes del amanecer?",
   ["Lee un libro en la cocina.", "Enciende la cocina y prepara el desayuno.", "Despierta a sus hijos para ir al colegio.", "Escucha la radio en su pieza."], 1,
   "Localizar información explícita", "básica",
   "La estrofa 1 dice que «antes que el sol» la madre «enciende la cocina»: agua, pan y, al final, la radio."),
  ("localizar", "oficio", "En la tercera estrofa, ¿para qué se levanta temprano el hablante?",
   ["Para despertar a su madre.", "Para escuchar la radio.", "Para estudiar lo que su madre no pudo estudiar.", "Para preparar el desayuno de toda la familia antes de que despierten."], 2,
   "Localizar información explícita", "básica",
   "El verso lo dice: «me levanto antes que todos / para estudiar lo que ella no pudo»."),
  ("interpretar", "oficio", "¿Qué expresan los versos «el amor / tiene a veces la forma de una tetera»?",
   ["Que la madre colecciona teteras antiguas en la cocina.", "Que el amor es frágil y puede quebrarse como la loza.", "Que en la casa faltan cosas y la madre lo disimula.", "Que el cariño se muestra en gestos cotidianos de cuidado."], 3,
   "Interpretar lenguaje figurado", "intermedia",
   "Preparar el desayuno cada mañana es una forma silenciosa de querer: el amor toma la forma de objetos y gestos de todos los días."),
  ("interpretar", "oficio", "¿Qué sentimiento predomina en el poema?",
   ["Gratitud y ternura hacia la madre.", "Enojo por tener que madrugar.", "Miedo ante la prueba que viene.", "Indiferencia frente a la rutina familiar."], 0,
   "Interpretar el sentido global", "intermedia",
   "El hablante recuerda con cariño los gestos de su madre y, al repetirlos, la hace presente: predominan la gratitud y la ternura."),
  ("evaluar", "oficio", "¿Qué recurso aparece en «enciende / la cocina como quien abre un libro»?",
   ["Una enumeración.", "Una pregunta retórica.", "Una comparación.", "Una exageración."], 2,
   "Evaluar recursos literarios", "intermedia",
   "«Como quien abre un libro» compara dos acciones mediante el nexo «como»: es una comparación o símil."),
  ("evaluar", "oficio", "¿Qué relación hay entre la primera y la tercera estrofa?",
   ["La tercera contradice lo dicho en la primera estrofa.", "En la tercera, el hablante repite los gestos de su madre.", "La primera describe el futuro y la tercera, el pasado.", "Ambas describen a la madre estudiando de madrugada."], 1,
   "Relacionar partes del texto", "alta",
   "La madre encendía la cocina y ponía el agua; ahora el hablante hace lo mismo para estudiar. La repetición da al poema una estructura circular."),

  ("localizar", "mochila", "¿Cada cuánto tiempo se recomienda revisar la mochila de emergencia?",
   ["Cada seis meses.", "Cada semana.", "Una vez al año.", "Solo después de un sismo."], 0,
   "Localizar información explícita", "básica",
   "El párrafo 3 indica: «revísala cada seis meses»."),
  ("localizar", "mochila", "Según el texto, ¿dónde conviene guardar la mochila?",
   ["En el auto, por si hay que evacuar en él.", "En la casa de un vecino de confianza.", "En el lugar más alto y protegido de la casa.", "En un lugar fácil de alcanzar, cerca de la salida."], 3,
   "Localizar información explícita", "básica",
   "El párrafo 4 recomienda guardarla «en un lugar fácil de alcanzar, cerca de la salida»."),
  ("interpretar", "mochila", "¿Por qué el texto recomienda cambiar el agua y los alimentos?",
   ["Porque ocupan mucho espacio.", "Porque pueden vencer y dejar de servir.", "Porque pesan demasiado.", "Porque atraen insectos y pueden ensuciar el resto de la mochila."], 1,
   "Inferir información implícita", "básica",
   "Pide cambiarlos «antes de que venzan»: un alimento vencido no serviría en una emergencia."),
  ("interpretar", "mochila", "¿Qué se puede inferir del primer párrafo?",
   ["Que en Chile las emergencias son poco frecuentes y fáciles de prever.", "Que la mochila sirve sobre todo para enfrentar incendios forestales.", "Que estar preparado ayuda a actuar rápido ante distintos tipos de emergencia.", "Que la mayoría de las familias chilenas ya tiene una mochila de emergencia lista."], 2,
   "Inferir información implícita", "intermedia",
   "Al mencionar sismos, incendios e inundaciones y decir que la mochila permite «reaccionar rápido», se infiere que prepararse ayuda frente a diversas emergencias."),
  ("evaluar", "mochila", "¿Qué función cumplen las expresiones «Qué incluir», «Cómo mantenerla» y «Dónde guardarla»?",
   ["Organizan la información en partes, como subtítulos.", "Plantean preguntas que el texto no responde.", "Introducen la opinión personal del autor sobre cada uno de los objetos.", "Narran los hechos en orden cronológico."], 0,
   "Evaluar la estructura del texto", "intermedia",
   "Cada expresión anuncia el tema de su párrafo y ordena las instrucciones, como lo harían subtítulos."),
  ("evaluar", "mochila", "¿Qué aporta el último párrafo al texto?",
   ["Contradice las recomendaciones de los párrafos anteriores sobre la mochila.", "Repite la lista de objetos para que el lector la memorice mejor.", "Cuenta una experiencia personal del autor durante un terremoto.", "Agrega que, además de la mochila, se necesita un plan familiar."], 3,
   "Evaluar el propósito", "intermedia",
   "Con «la mochila no reemplaza un plan familiar», amplía el consejo: además hay que acordar un punto de encuentro y un contacto."),
  ("localizar", "entrevista", "¿Qué hace la biblioteca para fomentar la lectura entre estudiantes?",
   ["Entrega premios a quienes leen más.", "Tiene un mural donde los estudiantes dejan reseñas breves.", "Obliga a leer una lista oficial de libros.", "Organiza concursos de lectura rápida con premios para los ganadores."], 1,
   "Localizar información explícita", "básica",
   "En el párrafo 3, Marta cuenta que tienen «un mural donde los estudiantes dejan reseñas breves»."),
  ("localizar", "entrevista", "Según Marta, ¿qué libros piden más los estudiantes?",
   ["Los de la lista oficial del colegio.", "Los más cortos.", "Los que recomiendan sus compañeros.", "Los que tienen versión en película."], 2,
   "Localizar información explícita", "básica",
   "Responde: «Los que recomiendan sus compañeros»."),
  ("interpretar", "entrevista", "¿Qué diferencia establece Marta entre la lectura rápida y la lectura lenta?",
   ["La lectura rápida es mejor porque permite leer más textos al día.", "Ambas son equivalentes si quien lee presta atención a lo que lee.", "La lectura lenta solo es necesaria para los libros antiguos o los clásicos escolares.", "Leer mensajes y subtítulos no reemplaza la lectura detenida de textos difíciles."], 3,
   "Interpretar ideas", "intermedia",
   "Marta reconoce que los jóvenes leen mucho, pero advierte que esa lectura rápida «no reemplaza la lectura lenta, la que exige detenerse en un párrafo difícil»."),
  ("interpretar", "entrevista", "¿Qué quiere decir Marta con «ya hizo la mitad del trabajo»?",
   ["Que comprender el propósito de un texto facilita mucho comprenderlo.", "Que basta con leer la mitad de cada texto para responder bien.", "Que la PAES se divide en dos partes y la primera es la más difícil.", "Que leer un texto difícil cansa tanto como hacer un trabajo físico."], 0,
   "Interpretar lenguaje figurado", "intermedia",
   "Es una forma de decir que identificar para qué se escribió un texto adelanta gran parte de su comprensión."),
  ("evaluar", "entrevista", "¿Qué tipo de texto es?",
   ["Un cuento: narra la historia de una bibliotecaria y de sus lectores más jóvenes.", "Una entrevista: alterna preguntas y respuestas de la persona entrevistada.", "Una carta al director: defiende una postura sobre la lectura.", "Un texto instructivo: explica cómo fomentar la lectura en la casa."], 1,
   "Evaluar el tipo de texto", "básica",
   "El párrafo 1 presenta a la entrevistada y luego se alternan preguntas (marcadas con raya) y sus respuestas."),
  ("evaluar", "entrevista", "¿Qué función cumple el párrafo 1?",
   ["Resume las respuestas de la entrevistada.", "Expone la opinión del periodista sobre la lectura de los adolescentes.", "Presenta a la entrevistada y el tema de la conversación.", "Cuenta la historia de la biblioteca."], 2,
   "Relacionar partes del texto", "intermedia",
   "Introduce quién es Marta y anuncia el tema: lo que leen y no leen los adolescentes."),

  ("localizar", "examen", "¿Qué llevó Tomás el día de la prueba?",
   ["Un cuaderno de apuntes y una calculadora.", "Solo un lápiz prestado.", "Un libro y una goma.", "Tres lápices y una goma nueva."], 3,
   "Localizar información explícita", "básica",
   "El párrafo 1 dice que llegó «con tres lápices, una goma nueva»."),
  ("localizar", "examen", "¿Qué le ocurrió a Tomás con la primera pregunta?",
   ["No la entendió.", "La respondió de inmediato.", "La dejó para el final.", "Le pidió ayuda a su hermana."], 0,
   "Localizar información explícita", "básica",
   "«Leyó la primera pregunta y no entendió nada»."),
  ("interpretar", "examen", "¿Qué sugiere la frase «la mano empezó a escribir sola»?",
   ["Que Tomás copió las respuestas de un compañero.", "Que Tomás recordó lo estudiado casi sin darse cuenta.", "Que Tomás escribió cualquier cosa para no dejarla en blanco.", "Que el profesor le dictó la respuesta en voz baja."], 1,
   "Interpretar lenguaje figurado", "intermedia",
   "La imagen muestra que lo aprendido estaba ahí aunque él creyera haberlo olvidado: la respuesta surge casi sola."),
  ("interpretar", "examen", "¿Qué expresa Tomás con «Mejor de lo que creía mi cabeza»?",
   ["Que la prueba fue tan fácil que no necesitó estudiar.", "Que su hermana lo ayudó a recordar las respuestas.", "Que le fue mejor de lo que temía: no lo había olvidado todo.", "Que no recuerda bien cómo le fue y prefiere no pensar en ello."], 2,
   "Inferir el sentido", "intermedia",
   "Contrasta su certeza inicial de haberlo olvidado todo con el resultado: su cabeza dudaba más de lo necesario."),
  ("evaluar", "examen", "¿Qué recurso usa el párrafo 2 para mostrar el cambio de Tomás durante la prueba?",
   ["Un diálogo entre Tomás y el profesor que cuida la sala durante la prueba.", "Una descripción detallada de la sala y de los compañeros que rinden la prueba.", "Un salto al futuro que muestra a Tomás recibiendo el resultado de la prueba.", "Una gradación: no entiende nada, entiende algo y luego escribe con fluidez."], 3,
   "Evaluar recursos narrativos", "alta",
   "Las tres preguntas muestran un avance progresivo, de la confusión total a la escritura fluida: es una gradación."),
  ("evaluar", "examen", "¿Qué función cumple la respuesta final de Tomás?",
   ["Cierra el relato con una frase que resume la experiencia del personaje.", "Introduce un nuevo conflicto que queda abierto para que el lector lo resuelva.", "Explica las reglas de la prueba que Tomás acaba de rendir.", "Presenta a un personaje nuevo que cambia el final de la historia."], 0,
   "Evaluar recursos narrativos", "intermedia",
   "La frase final condensa el contraste del cuento, entre lo que temía y lo que pudo hacer, y le da cierre."),
("localizar", "noticia", "¿Qué mide la estación meteorológica de los estudiantes?",
   ["La temperatura, la lluvia, la radiación y la dirección del viento.", "La calidad del aire, el ruido, el polvo y la radiación solar.", "La temperatura, la humedad, la presión y la velocidad del viento.", "La humedad, la niebla, la lluvia y la altura de las nubes."], 2,
   "Localizar información explícita", "básica",
   "El párrafo 1 dice que el equipo mide «temperatura, humedad, presión y velocidad del viento cada diez minutos»."),
  ("localizar", "noticia", "¿Cómo financió el curso los sensores?",
   ["Con una feria de ciencias y el apoyo de una universidad.", "Con un fondo del municipio para proyectos escolares.", "Con una rifa organizada por el centro de apoderados.", "Con el premio de un concurso nacional de ciencias."], 0,
   "Localizar información explícita", "básica",
   "El párrafo 3 menciona la feria de ciencias y el apoyo de una universidad de la región."),
  ("interpretar", "noticia", "¿Qué se infiere de la frase de Josefa «No encontramos datos de nuestro barrio, así que decidimos producirlos»?",
   ["Que los estudiantes no sabían buscar información en las fuentes oficiales.", "Que la falta de información local motivó el proyecto.", "Que las estaciones oficiales están cerradas.", "Que el barrio no tiene nieblas."], 1,
   "Inferir información", "intermedia",
   "La estación surge porque no existían datos de su barrio para responder su pregunta sobre las nieblas."),
  ("interpretar", "noticia", "¿Por qué el profesor quiere comparar sus mediciones con las de la estación oficial?",
   ["Para reemplazar la estación oficial, que no mide las nieblas del barrio.", "Para vender sus datos.", "Para ganar un concurso.", "Para saber qué tan precisos son sus instrumentos."], 3,
   "Interpretar ideas", "intermedia",
   "El párrafo 4 dice que la comparación servirá «para evaluar su precisión»."),
  ("evaluar", "noticia", "¿Cuál es el propósito principal de este texto?",
   ["Convencer al lector de estudiar meteorología.", "Informar sobre un proyecto escolar y sus resultados.", "Explicar cómo se construye una estación meteorológica paso a paso.", "Criticar la falta de estaciones oficiales."], 1,
   "Evaluar el propósito del texto", "intermedia",
   "Es una noticia: relata un hecho de interés (qué hicieron, cómo, quiénes y qué viene) sin buscar convencer."),
  ("evaluar", "noticia", "¿Qué función cumple la cita de Josefa en el párrafo 2?",
   ["Aporta el testimonio directo de una protagonista del hecho.", "Presenta la opinión del periodista.", "Contradice la información del primer párrafo sobre lo que mide la estación.", "Explica el funcionamiento de los sensores."], 0,
   "Evaluar recursos del texto", "intermedia",
   "Las citas entre comillas dan voz a los protagonistas y aportan credibilidad a la noticia."),

  ("localizar", "resena", "Según la reseña, ¿qué investiga Inés durante el verano?",
   ["La desaparición de su abuelo durante un temporal.", "Los nombres grabados en la escalera del faro.", "El cierre de la caleta donde vivía su familia.", "Un naufragio antiguo frente a la costa del pueblo."], 1,
   "Localizar información explícita", "básica",
   "El párrafo 1 dice que investiga «los nombres que alguien grabó, año tras año, en la escalera de la torre»."),
  ("localizar", "resena", "¿Qué aspecto de la novela critica la autora de la reseña?",
   ["La voz de la protagonista.", "Las descripciones del paisaje.", "Los diálogos entre Inés y su abuelo, que parecen forzados.", "El desenlace, que resulta apresurado."], 3,
   "Localizar información explícita", "básica",
   "El párrafo 3 comienza con «Sin embargo, el desenlace resulta apresurado»."),
  ("interpretar", "resena", "¿Qué quiere decir la autora con que el paisaje es «un personaje más»?",
   ["Que en la novela el mar habla y conversa con Inés.", "Que el paisaje tiene tanta presencia e importancia como los personajes.", "Que la novela no tiene personajes humanos, solo naturaleza.", "Que el faro representa al abuelo, que es quien narra la historia."], 1,
   "Interpretar lenguaje figurado", "intermedia",
   "Es una forma figurada de destacar lo vívida e importante que es la descripción del mar y del viento."),
  ("interpretar", "resena", "¿Cuál es la valoración global de la reseña sobre la novela?",
   ["Positiva, aunque con un reparo.", "Totalmente negativa.", "Neutral: no da opinión.", "Positiva solo para lectores adultos."], 0,
   "Inferir la postura del autor", "intermedia",
   "Destaca aciertos (la voz, los diálogos, el paisaje), critica el final y aun así la recomienda."),
  ("evaluar", "resena", "¿Qué función cumple el conector «Sin embargo» al inicio del párrafo 3?",
   ["Agrega un ejemplo más de los aciertos de la novela.", "Resume la trama completa de la novela antes de evaluar su desenlace.", "Introduce una idea que contrasta con los elogios anteriores.", "Concluye la reseña con una recomendación final."], 2,
   "Evaluar recursos del texto", "intermedia",
   "Es un conector adversativo: marca el paso de los aciertos (párrafo 2) a la debilidad del desenlace."),
  ("evaluar", "resena", "¿Por qué el texto es una reseña crítica y no un resumen?",
   ["Porque es breve y resume solo lo más importante.", "Porque está firmado por una persona experta en literatura.", "Porque cuenta el final de la novela sin omitir detalles.", "Porque además de presentar la obra, la evalúa con argumentos."], 3,
   "Evaluar el tipo de texto", "intermedia",
   "Una reseña crítica presenta la obra y entrega un juicio fundamentado sobre sus fortalezas y debilidades."),

  ("localizar", "obra", "¿Qué objeto trae Raúl al comienzo de la escena?",
   ["Una caja de libros.", "Una lámpara antigua.", "Unos audífonos.", "Una foto de la abuela."], 1,
   "Localizar información explícita", "básica",
   "La acotación inicial dice que entra Raúl «con una lámpara antigua en las manos»."),
  ("localizar", "obra", "¿Por qué la familia se muda, según Raúl?",
   ["Porque el trabajo de Raúl está en otro lugar.", "Porque Marta quería cambiarse a un colegio más grande.", "Porque la casa se vendió.", "Porque la abuela se lo pidió."], 0,
   "Localizar información explícita", "básica",
   "Raúl dice: «Yo tampoco quería irme, ¿sabes? Pero el trabajo está allá»."),
  ("interpretar", "obra", "¿Qué revela la frase de Marta «Igual nadie me preguntó si quería irme»?",
   ["Que está feliz con la mudanza aunque no lo demuestre.", "Que no sabe adónde se mudan y quiere averiguarlo.", "Que está molesta porque no la consideraron en la decisión.", "Que prefiere quedarse a vivir con su abuela."], 2,
   "Inferir emociones de los personajes", "intermedia",
   "La frase y la actitud de no sacarse los audífonos muestran enojo por no haber participado en la decisión."),
  ("interpretar", "obra", "¿Qué cambio muestra Marta al final de la escena?",
   ["Se enoja aún más con su padre y sale de la pieza sin hablarle.", "Decide quedarse a vivir en la casa aunque su familia se mude.", "Olvida su enojo y se pone los audífonos para escuchar música.", "Se conecta emocionalmente con su padre y con el recuerdo de su abuela."], 3,
   "Interpretar el sentido", "intermedia",
   "Se saca los audífonos, recuerda la lámpara y la abraza: pasa de la indiferencia a un gesto afectivo."),
  ("evaluar", "obra", "¿Qué función cumplen los textos entre paréntesis, como «(Deja la lámpara en el suelo, con cuidado.)»?",
   ["Indican acciones, gestos y el espacio de la escena.", "Son pensamientos del narrador.", "Son diálogos de otros personajes.", "Explican el significado de las palabras difíciles del diálogo."], 0,
   "Evaluar recursos del género dramático", "intermedia",
   "Son acotaciones: indican cómo actúan los personajes y cómo es el espacio. En el texto dramático no hay narrador."),
  ("evaluar", "obra", "¿Qué papel cumple la lámpara en la escena?",
   ["Es solo un objeto de decoración que ambienta la escena.", "Es un símbolo del vínculo familiar que permite acercar a padre e hija.", "Es el motivo por el que la familia decide mudarse de casa.", "Representa el trabajo del padre y el tiempo que pasa lejos de su familia."], 1,
   "Evaluar el sentido de un elemento", "alta",
   "La lámpara de la abuela carga un recuerdo familiar y es lo que permite que Marta y Raúl se reconcilien."),
]

if __name__ == "__main__":
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "lectora")
    os.makedirs(root, exist_ok=True)
    d = lambda v: json.dumps(v, ensure_ascii=False)
    with open(os.path.join(root, "textos.js"), "w") as fh:
        fh.write("window.PAES_PASSAGES = window.PAES_PASSAGES || {};\n")
        for key, t in TEXTOS.items():
            entry = {'title': t['titulo'], 'kind': t['tipo'], 'paragraphs': t['parrafos']}
            if t['tipo'].startswith('Poema'):
                entry['verse'] = True
            if t.get('firma'):
                entry['signature'] = t['firma']
            fh.write(f"window.PAES_PASSAGES[{d(key)}] = {d(entry)};\n")
    counters = {}
    for eje in ("localizar", "interpretar", "evaluar"):
        items = [q for q in PREGUNTAS if q[0] == eje]
        lines = []
        for (e, texto, q, opts, c, skill, level, why) in items:
            assert texto in TEXTOS and len(opts) == 4 and len(set(opts)) == 4 and 0 <= c <= 3
            counters[eje] = counters.get(eje, 0) + 1
            qid = f"lec-{eje[:3]}-{counters[eje]:02d}"
            lines.append(f"  {{ id:{d(qid)}, topic:{d(eje)}, passage:{d(texto)}, q:{d(q)}, opts:[{','.join(d(o) for o in opts)}], "
                         f"correct:{c}, skill:{d(skill)}, level:{d(level)}, why:{d(why)} }}")
        with open(os.path.join(root, f"{eje}.js"), "w") as fh:
            fh.write("window.PAES_DATA = window.PAES_DATA || {};\n")
            fh.write(f"window.PAES_DATA.{eje} = [\n" + ",\n".join(lines) + "\n];\n")
        print(eje, len(lines), "preguntas")
