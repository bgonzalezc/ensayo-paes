"""Banco inicial PAES Historia y Ciencias Sociales.
Solo hechos establecidos y conceptos estables; los cálculos se verifican.
Uso: python3 tools/gen_historia.py   (escribe data/historia/*.js)"""
import json, os
from math import isclose

HIS = [
 ("¿En qué año se proclamó la Independencia de Chile?", ["1810","1818","1823","1891"], 1, "Independencia de Chile", "básica",
  "La Independencia se proclamó en 1818. En 1810 se formó la Primera Junta Nacional de Gobierno, el inicio del proceso.", lambda: True),
 ("¿Qué ocurrió en Chile el 18 de septiembre de 1810?", ["Se firmó el Acta de Independencia de Chile", "Se dictó el primer Reglamento Constitucional", "Se formó la Primera Junta Nacional de Gobierno", "Se libró la batalla de Rancagua contra los realistas"], 2, "Independencia de Chile", "básica",
  "Ese día se formó la Primera Junta Nacional de Gobierno, que dio inicio al proceso de independencia.", lambda: True),
 ("¿Qué principios difundió la Revolución Francesa?", ["Orden, disciplina y obediencia","Fe, rey y patria","Propiedad, herencia y nobleza","Libertad, igualdad y fraternidad"], 3, "Revoluciones", "básica",
  "El lema de la Revolución Francesa (1789) fue «libertad, igualdad, fraternidad», ideas que influyeron en las independencias americanas.", lambda: True),
 ("¿En qué país se inició la Revolución Industrial, en el siglo XVIII?", ["Gran Bretaña","Francia","Estados Unidos","Alemania"], 0, "Revolución Industrial", "básica",
  "La Revolución Industrial comenzó en Gran Bretaña, con la máquina a vapor y la mecanización de la industria textil.", lambda: True),
 ("¿Qué pensador de la Ilustración planteó la separación de los poderes del Estado?", ["Rousseau","Montesquieu","Voltaire","Adam Smith"], 1, "Ilustración", "intermedia",
  "Montesquieu, en «El espíritu de las leyes», propuso separar los poderes ejecutivo, legislativo y judicial para evitar abusos.", lambda: True),
 ("¿Qué territorios incorporó Chile tras la Guerra del Pacífico (1879–1884)?", ["Magallanes y Aysén","Arica y Valdivia","Tarapacá y Antofagasta","Atacama y Coquimbo"], 2, "Chile en el siglo XIX", "intermedia",
  "Tras la guerra contra Perú y Bolivia, Chile incorporó Tarapacá (cedida por Perú) y la región de Antofagasta (antes boliviana), ricas en salitre.", lambda: True),
 ("¿Qué caracterizó a la Guerra Fría?", ["Una guerra abierta entre EE. UU. y la URSS en territorio europeo", "La alianza de EE. UU. y la URSS para derrotar a la Alemania nazi", "La disputa de las potencias europeas por sus colonias en África y Asia", "La rivalidad entre EE. UU. y la URSS, sin guerra directa entre ambos"], 3, "Siglo XX", "intermedia",
  "Fue un conflicto entre dos bloques liderados por Estados Unidos y la URSS, con competencia ideológica, armamentista y guerras indirectas, pero sin choque militar directo entre ambos.", lambda: True),
 ("¿En qué año cayó el Muro de Berlín?", ["1989","1945","1961","1991"], 0, "Siglo XX", "básica",
  "El Muro cayó en 1989. Se había construido en 1961, y la Unión Soviética se disolvió en 1991.", lambda: True),
 ("¿Cuál fue el resultado del plebiscito de 1988 en Chile?", ["Ganó la opción «Sí» y el régimen militar siguió hasta 1997", "Ganó la opción «No», lo que llevó a elecciones presidenciales en 1989", "Se aprobó una nueva Constitución que reemplazó a la de 1980", "Ganó la opción «No» y el gobierno militar terminó esa misma noche"], 1, "Chile reciente", "intermedia",
  "Triunfó el «No», que puso fin a la extensión del régimen militar y abrió paso a elecciones presidenciales y parlamentarias en 1989.", lambda: True),
 ("¿Qué hecho desencadenó la Primera Guerra Mundial en 1914?", ["La invasión alemana de Polonia y la respuesta de Francia e Inglaterra", "El hundimiento del transatlántico Lusitania por Alemania", "El asesinato del archiduque Francisco Fernando en Sarajevo", "La Revolución rusa y la salida de Rusia de la guerra"], 2, "Siglo XX", "intermedia",
  "El asesinato del heredero austrohúngaro en Sarajevo activó las alianzas entre potencias. La invasión de Polonia (1939) inició la Segunda Guerra Mundial.", lambda: True),
]

CIU = [
 ("¿Cuáles son los tres poderes del Estado en Chile?", ["Ejecutivo, Legislativo y Judicial","Ejecutivo, Militar y Judicial","Legislativo, Electoral y Municipal","Judicial, Policial y Ejecutivo"], 0, "Organización del Estado", "básica",
  "Siguiendo la separación de poderes, el Estado se organiza en Poder Ejecutivo, Poder Legislativo (Congreso) y Poder Judicial.", lambda: True),
 ("¿Cuántas cámaras forman el Congreso Nacional de Chile?", ["Una","Dos","Tres","Cuatro"], 1, "Organización del Estado", "básica",
  "El Congreso es bicameral: lo forman el Senado y la Cámara de Diputadas y Diputados (tradicionalmente llamada Cámara de Diputados).", lambda: True),
 ("¿Desde qué edad se puede votar en Chile?", ["16 años","21 años","18 años","25 años"], 2, "Ciudadanía", "básica",
  "Son ciudadanos y pueden votar los chilenos que han cumplido 18 años y no han sido condenados a pena aflictiva.", lambda: True),
 ("¿Qué derecho protege el recurso de amparo (hábeas corpus)?", ["El derecho de propiedad sobre los bienes", "La libertad de enseñanza y de expresión", "El derecho a la protección de la salud", "La libertad personal y la seguridad individual"], 3, "Derechos y garantías", "intermedia",
  "El recurso de amparo protege a quien es detenido o amenazado en su libertad de forma ilegal o arbitraria.", lambda: True),
 ("¿Cuál es la función principal del Poder Judicial?", ["Resolver conflictos aplicando la ley", "Dictar y modificar las leyes del país", "Administrar el Estado y sus servicios", "Fiscalizar los actos del Gobierno"], 0, "Organización del Estado", "básica",
  "Los tribunales conocen y resuelven conflictos aplicando las leyes. Dictar leyes corresponde al Congreso, con participación del Presidente.", lambda: True),
 ("¿Qué significa que los derechos humanos sean universales?", ["Que solo rigen en los países que los firmaron", "Que pertenecen a todas las personas, sin distinción", "Que cada gobierno decide a quién se los otorga", "Que solo los adultos pueden ejercerlos plenamente"], 1, "Derechos humanos", "básica",
  "Los derechos humanos corresponden a todas las personas por el solo hecho de serlo, sin distinción de origen, sexo, religión u otra condición.", lambda: True),
 ("¿Qué caracteriza a una democracia representativa?", ["Los ciudadanos votan directamente cada ley en asambleas", "Un líder elegido gobierna sin control de otros poderes", "La ciudadanía elige a representantes que deciden en su nombre", "Las autoridades se eligen entre los miembros de una familia"], 2, "Democracia", "básica",
  "En una democracia representativa, los ciudadanos eligen mediante votaciones periódicas a autoridades que gobiernan y legislan en su nombre.", lambda: True),
 ("¿Cuál es una función de la Contraloría General de la República?", ["Juzgar a los funcionarios acusados de cometer delitos", "Revisar que las leyes se ajusten a la Constitución", "Organizar las elecciones y el padrón electoral", "Controlar la legalidad de los actos de la administración"], 3, "Organización del Estado", "intermedia",
  "La Contraloría controla que los actos de la administración se ajusten a la ley y fiscaliza el uso de los recursos públicos.", lambda: True),
 ("Una vez aprobado un proyecto de ley por el Congreso, ¿quién lo promulga?", ["El Presidente de la República", "La Cámara de Diputados", "El presidente del Senado", "El Tribunal Constitucional"], 0, "Formación de la ley", "intermedia",
  "El Presidente de la República promulga la ley mediante un decreto, y luego se publica en el Diario Oficial.", lambda: True),
 ("¿Qué significa que exista un Estado de derecho?", ["Que las autoridades pueden dictar leyes sin pasar por el Congreso", "Que todas las personas, incluidas las autoridades, están sometidas a la ley", "Que solo los ciudadanos con derecho a voto están obligados a cumplir la ley", "Que cada gobierno puede suspender las leyes cuando lo estime"], 1, "Democracia", "intermedia",
  "En un Estado de derecho, el poder se ejerce dentro de la ley, y gobernantes y gobernados deben respetarla por igual.", lambda: True),
]

ECO = [
 ("Si el precio de un bien aumenta y todo lo demás se mantiene, ¿qué ocurre con la cantidad demandada?", ["Aumenta","No cambia","Disminuye","Se duplica"], 2, "Oferta y demanda", "básica",
  "Según la ley de la demanda, a mayor precio, menor cantidad demandada, si los demás factores no cambian.", lambda: True),
 ("¿Qué es la inflación?", ["Una baja sostenida y generalizada de los precios de la economía", "El aumento del desempleo", "El crecimiento de la producción", "Un aumento sostenido y generalizado de los precios"], 3, "Macroeconomía", "básica",
  "La inflación es el alza sostenida y generalizada del nivel de precios, que reduce el poder de compra del dinero.", lambda: True),
 ("Si el índice de precios al consumidor (IPC) sube de 100 a 104 en un año, ¿cuál fue la inflación de ese año?", ["4 %","104 %","0,4 %","40 %"], 0, "Macroeconomía", "intermedia",
  "Inflación = $\\frac{104 - 100}{100} \\cdot 100 = 4$ %.", lambda: isclose((104 - 100) / 100 * 100, 4)),
 ("¿Qué es el costo de oportunidad?", ["El precio más bajo al que se puede comprar un bien", "El valor de la mejor alternativa a la que se renuncia al elegir", "El costo adicional de producir una unidad más", "La ganancia adicional que se obtiene al comprar un producto en oferta"], 1, "Conceptos económicos", "intermedia",
  "Toda elección implica renunciar a algo: el costo de oportunidad es el valor de la mejor alternativa no elegida.", lambda: True),
 ("Si sube el precio del té, ¿qué se espera que ocurra con la demanda de café, considerando que son bienes sustitutos?", ["Disminuya","No cambie","Aumente","Desaparezca"], 2, "Oferta y demanda", "intermedia",
  "Los bienes sustitutos satisfacen la misma necesidad: si el té se encarece, parte de los consumidores se cambia al café y su demanda aumenta.", lambda: True),
 ("En una comuna, la fuerza de trabajo es de 200 personas y 16 están desocupadas. ¿Cuál es la tasa de desempleo?", ["16 %","4 %","12,5 %","8 %"], 3, "Mercado laboral", "intermedia",
  "Tasa de desempleo = $\\frac{16}{200} \\cdot 100 = 8$ %.", lambda: isclose(16 / 200 * 100, 8)),
 ("¿Qué mide el producto interno bruto (PIB)?", ["El valor de los bienes y servicios finales producidos en un país en un período", "El valor total de las exportaciones e importaciones de un país durante un año completo", "El dinero que el Banco Central mantiene en reservas internacionales", "La suma de los ingresos y gastos del gobierno durante un año"], 0, "Macroeconomía", "intermedia",
  "El PIB es el valor de mercado de todos los bienes y servicios finales producidos dentro de un país durante un período.", lambda: True),
 ("¿Cuál es el problema económico fundamental?", ["La inflación: el alza permanente de los precios", "La escasez: necesidades ilimitadas frente a recursos limitados", "El desempleo: personas que buscan trabajo sin encontrarlo", "La desigualdad: diferencias de ingreso entre las personas"], 1, "Conceptos económicos", "básica",
  "La economía estudia cómo asignar recursos escasos para satisfacer necesidades que son múltiples e ilimitadas.", lambda: True),
 ("¿Cuál es uno de los objetivos principales del Banco Central de Chile?", ["Recaudar los impuestos y fiscalizar a las empresas y los contribuyentes", "Fijar el sueldo mínimo y negociar con los sindicatos", "Velar por la estabilidad de la moneda, controlando la inflación", "Financiar el gasto del gobierno emitiendo dinero"], 2, "Instituciones económicas", "intermedia",
  "El Banco Central, organismo autónomo, debe velar por la estabilidad de la moneda; para ello usa herramientas como la tasa de política monetaria.", lambda: True),
 ("Si el precio de un bien está por debajo del precio de equilibrio, ¿qué ocurre en el mercado?", ["Hay exceso de oferta","El mercado está en equilibrio","Los productores aumentan su producción sin límite","Hay exceso de demanda (escasez)"], 3, "Oferta y demanda", "alta",
  "A un precio bajo, los consumidores quieren comprar más de lo que los productores ofrecen: falta producto y hay exceso de demanda.", lambda: True),
]

HIS += [
 ("¿En qué año llegó Cristóbal Colón a América?", ["1810","1541","1492","1789"], 2, "Descubrimiento y conquista", "básica",
  "Colón llegó a América en 1492. En 1541 Pedro de Valdivia fundó Santiago.", lambda: True),
 ("¿Quién fundó la ciudad de Santiago en 1541?", ["Diego de Almagro","Bernardo O'Higgins","José de San Martín","Pedro de Valdivia"], 3, "Descubrimiento y conquista", "básica",
  "Pedro de Valdivia fundó Santiago del Nuevo Extremo el 12 de febrero de 1541.", lambda: True),
 ("¿En qué año terminó la Segunda Guerra Mundial?", ["1945","1918","1939","1950"], 0, "Siglo XX", "básica",
  "La Segunda Guerra Mundial se extendió de 1939 a 1945. 1918 marca el fin de la Primera.", lambda: True),
 ("¿Quién inició la Reforma protestante en 1517?", ["Juan Calvino","Martín Lutero","Enrique VIII","Erasmo de Róterdam"], 1, "Edad Moderna", "intermedia",
  "Martín Lutero publicó sus 95 tesis en 1517, lo que inició la Reforma protestante.", lambda: True),
 ("¿Qué organización internacional se creó en 1945 para mantener la paz y la seguridad entre los países?", ["La Organización de las Naciones Unidas (ONU)", "La Organización del Tratado del Atlántico Norte", "La Sociedad de las Naciones, con sede en Ginebra", "La Organización de Estados Americanos (OEA)"], 0, "Siglo XX", "intermedia",
  "La ONU se fundó en 1945, tras la Segunda Guerra Mundial. La Sociedad de las Naciones fue su antecesora, creada después de la Primera.", lambda: True),
]
CIU += [
 ("¿Qué es un plebiscito?", ["Una elección para escoger a los integrantes del Congreso", "Una votación en que la ciudadanía aprueba o rechaza una propuesta", "Un juicio político del Senado contra una autoridad", "Una consulta del Presidente a sus ministros antes de decidir"], 1, "Participación ciudadana", "básica",
  "En un plebiscito, los ciudadanos votan para aprobar o rechazar una decisión o propuesta concreta.", lambda: True),
 ("¿Cuál es una función de los partidos políticos en democracia?", ["Fiscalizar el uso de los recursos públicos del Estado", "Organizar las elecciones y contar los votos", "Agrupar a personas con ideas comunes para participar en política", "Defender ante los tribunales a las personas acusadas de cometer delitos"], 2, "Participación ciudadana", "básica",
  "Los partidos reúnen a ciudadanos con ideas afines, proponen programas y presentan candidatos a las elecciones.", lambda: True),
 ("¿Qué es la Convención sobre los Derechos del Niño?", ["Una ley chilena que regula la educación escolar", "Un reglamento de la UNESCO para los colegios", "Una declaración de buenas intenciones, sin valor legal, sobre la infancia", "Un tratado de la ONU que reconoce derechos a niños y adolescentes"], 3, "Derechos humanos", "intermedia",
  "Es un tratado internacional adoptado por la ONU en 1989, que reconoce a niños, niñas y adolescentes como sujetos de derechos.", lambda: True),
 ("¿Cuál es la función principal del Poder Legislativo?", ["Elaborar y aprobar las leyes","Juzgar delitos","Dirigir las Fuerzas Armadas","Recaudar impuestos"], 0, "Organización del Estado", "básica",
  "El Congreso Nacional discute, elabora y aprueba las leyes, y fiscaliza ciertos actos del Gobierno.", lambda: True),
 ("¿Cuál de las siguientes opciones es un deber ciudadano?", ["Expresar libremente las opiniones","Respetar la ley","Asociarse sin permiso previo","Elegir la religión que se desee"], 1, "Ciudadanía", "básica",
  "Respetar la ley es un deber. Expresarse, asociarse y elegir religión son derechos.", lambda: True),
]
ECO += [
 ("Si aumenta el precio de un bien y lo demás se mantiene, ¿qué ocurre con la cantidad ofrecida?", ["Disminuye","No cambia","Aumenta","Se vuelve cero"], 2, "Oferta y demanda", "básica",
  "Según la ley de la oferta, a mayor precio los productores están dispuestos a ofrecer más.", lambda: True),
 ("Una familia gana $\\$900.000$ al mes y gasta $\\$720.000$. ¿Qué porcentaje de sus ingresos ahorra?", ["18 %","25 %","80 %","20 %"], 3, "Presupuesto", "intermedia",
  "Ahorro: $900.000 - 720.000 = 180.000$, que es $\\frac{180.000}{900.000} = 20$ % de los ingresos.", lambda: isclose((900000 - 720000) / 900000 * 100, 20)),
 ("Si se depositan $\\$500.000$ a un interés simple del 4 % anual, ¿cuánto interés se gana en un año?", ["$20.000","$4.000","$200.000","$40.000"], 0, "Finanzas personales", "básica",
  "Interés = $500.000 \\cdot 0,04 = 20.000$.", lambda: isclose(500000 * 0.04, 20000)),
 ("Las impresoras y la tinta son bienes complementarios. Si sube mucho el precio de las impresoras, ¿qué se espera que pase con la demanda de tinta?", ["Aumente","Disminuya","No cambie","Se duplique"], 1, "Oferta y demanda", "intermedia",
  "Los bienes complementarios se usan juntos: si se venden menos impresoras, también se demanda menos tinta.", lambda: True),
 ("¿Cuándo un país tiene superávit en su balanza comercial?", ["Cuando sus importaciones superan a sus exportaciones", "Cuando el gobierno recauda más de lo que gasta", "Cuando sus exportaciones superan a sus importaciones", "Cuando la inversión extranjera supera a la nacional"], 2, "Comercio internacional", "intermedia",
  "Hay superávit comercial cuando el valor de lo que el país vende al exterior es mayor que el de lo que compra.", lambda: True),
]

HIS += [
 ("¿Quién ejerció como Director Supremo de Chile entre 1817 y 1823?", ["Bernardo O'Higgins","José Miguel Carrera","Diego Portales","Manuel Rodríguez"], 0, "Independencia de Chile", "básica",
  "Bernardo O'Higgins fue Director Supremo desde 1817 hasta su abdicación en 1823.", lambda: True),
 ("¿En qué año ocurrió la Revolución Rusa?", ["1789","1848","1945","1917"], 3, "Siglo XX", "básica",
  "La Revolución Rusa ocurrió en 1917 y llevó a la formación de la Unión Soviética.", lambda: True),
 ("¿Cuál era la capital del Imperio inca?", ["Lima","Quito","Cusco","Tenochtitlan"], 2, "Pueblos originarios de América", "básica",
  "Cusco fue la capital del Tawantinsuyu. Tenochtitlan fue la capital mexica.", lambda: True),
 ("¿Qué caracterizó al feudalismo en la Europa medieval?", ["El comercio a larga distancia y el crecimiento de las ciudades", "Las relaciones entre señores y vasallos basadas en la tierra", "Un poder real absoluto apoyado en un ejército permanente", "La participación de los campesinos en asambleas de gobierno"], 1, "Edad Media", "intermedia",
  "El feudalismo se basó en vínculos de fidelidad: el señor entregaba tierras y protección, y el vasallo le debía servicios.", lambda: True),
 ("¿En qué año se abolió completamente la esclavitud en Chile?", ["1810","1823","1891","1925"], 1, "Chile en el siglo XIX", "intermedia",
  "Chile abolió la esclavitud en 1823. En 1811 ya se había dictado la «libertad de vientres».", lambda: True),
]
CIU += [
 ("¿Qué es la Constitución Política de un país?", ["El conjunto de leyes que dicta cada gobierno", "La ley fundamental que organiza el Estado y reconoce derechos", "El programa de gobierno que presenta el Presidente al asumir su cargo", "El reglamento que ordena el trabajo del Congreso"], 1, "Organización del Estado", "básica",
  "La Constitución es la norma suprema: organiza los poderes del Estado y establece los derechos y deberes de las personas.", lambda: True),
 ("¿Quiénes dirigen una municipalidad en Chile?", ["El Presidente y los ministros","El Senado","El alcalde y el concejo municipal","La Corte Suprema"], 2, "Gobierno local", "básica",
  "La municipalidad administra la comuna y está constituida por el alcalde y el concejo municipal.", lambda: True),
 ("¿Cuál es el principal propósito de la separación de los poderes del Estado?", ["Aumentar el número de autoridades","Que un solo poder tome todas las decisiones","Reducir los impuestos","Evitar la concentración del poder y sus abusos"], 3, "Democracia", "intermedia",
  "Al distribuir funciones entre poderes que se controlan mutuamente, se evita que una sola autoridad concentre el poder.", lambda: True),
 ("¿Qué tipo de derecho es el derecho a votar?", ["Un derecho político","Un derecho económico","Un derecho de propiedad","Un deber exclusivo de las autoridades"], 0, "Ciudadanía", "intermedia",
  "El sufragio es un derecho político: permite participar en la elección de autoridades y en las decisiones colectivas.", lambda: True),
 ("¿Cuál de las siguientes acciones es un ejemplo de participación ciudadana local?", ["Ver noticias en televisión","Comprar en el comercio del barrio","Participar en la junta de vecinos","Viajar de vacaciones"], 2, "Participación ciudadana", "básica",
  "La junta de vecinos es una organización comunitaria donde los vecinos se organizan y participan en asuntos de su barrio.", lambda: True),
]
ECO += [
 ("¿Cuál es una de las funciones del dinero?", ["Producir bienes","Servir como medio de cambio","Reemplazar al trabajo","Eliminar la escasez"], 1, "Conceptos económicos", "básica",
  "El dinero sirve como medio de cambio, unidad de cuenta y reserva de valor.", lambda: True),
 ("Un producto cuesta $\\$10.000$ sin impuestos. Si se le aplica un IVA del 19 %, ¿cuál es su precio final?", ["$10.190","$1.900","$12.900","$11.900"], 3, "Impuestos", "intermedia",
  "IVA: $10.000 \\cdot 0,19 = 1.900$. Precio final: $10.000 + 1.900 = 11.900$.", lambda: isclose(10000 * 1.19, 11900)),
 ("¿Qué representa la tasa de interés en un crédito?", ["El costo de pedir dinero prestado", "El monto total de la cuota mensual", "El impuesto que cobra el Estado a los bancos", "La comisión por abrir una cuenta"], 0, "Finanzas personales", "intermedia",
  "La tasa de interés es el precio del dinero: lo que se paga, en porcentaje, por usar dinero ajeno durante un tiempo.", lambda: True),
 ("¿Qué es un monopolio?", ["Un mercado con muchas empresas que venden lo mismo", "Un acuerdo entre países para eliminar aranceles", "Un mercado donde una sola empresa ofrece un bien sin sustitutos", "Un mercado donde un solo comprador adquiere toda la producción"], 2, "Mercados", "intermedia",
  "En un monopolio hay un único oferente, lo que le da poder para influir en el precio.", lambda: True),
 ("¿Cuáles son los factores productivos clásicos?", ["Dinero, bancos y bolsa","Tierra, trabajo y capital","Exportaciones e importaciones","Precios, salarios e impuestos"], 1, "Conceptos económicos", "básica",
  "Para producir bienes y servicios se combinan recursos naturales (tierra), trabajo humano y capital (herramientas, maquinaria).", lambda: True),
]

# ---------------------------------------------------------------- ampliación: 20 más por eje
HIS += [
 ("¿En qué ciudad de la antigua Grecia surgió la democracia, en el siglo V a. C.?", ["Atenas","Esparta","Roma","Troya"], 0, "Antigüedad", "básica",
  "En Atenas, los ciudadanos varones participaban directamente en la asamblea. Mujeres, esclavos y extranjeros estaban excluidos.", lambda: True),
 ("En la República romana, ¿quiénes ejercían el poder ejecutivo?", ["Un emperador elegido de por vida", "Dos cónsules elegidos por un año", "Un dictador nombrado por diez años", "Un rey elegido por el Senado"], 1, "Antigüedad", "intermedia",
  "Dos cónsules, elegidos por un año, gobernaban junto al Senado. Así se evitaba que una sola persona concentrara el poder.", lambda: True),
 ("¿Qué año se usa tradicionalmente para marcar la caída del Imperio romano de Occidente?", ["1492","1453","476","800"], 2, "Antigüedad", "intermedia",
  "En 476 d. C. fue depuesto el último emperador de Occidente; ese hito suele marcar el inicio de la Edad Media. 1453 es la caída de Constantinopla.", lambda: True),
 ("¿Qué idea caracteriza al humanismo renacentista?", ["La fe como única fuente válida de todo conocimiento", "El rechazo de la cultura griega y romana por pagana", "La obediencia a la autoridad de la Iglesia en el arte y la ciencia", "El ser humano como centro del conocimiento y la reflexión"], 3, "Renacimiento", "intermedia",
  "El humanismo revalorizó la cultura grecolatina y puso al ser humano y sus capacidades en el centro, frente a la visión centrada en Dios de la Edad Media.", lambda: True),
 ("¿Qué consecuencia tuvo la imprenta de tipos móviles de Gutenberg, a mediados del siglo XV?", ["Facilitó la difusión de libros e ideas", "Encareció los libros y redujo su circulación", "Hizo desaparecer de inmediato los manuscritos", "Limitó la lectura a los monasterios"], 0, "Renacimiento", "básica",
  "Abarató y aceleró la producción de libros, lo que ayudó a difundir el humanismo, la Reforma y el conocimiento científico.", lambda: True),
 ("¿En qué año declararon su independencia las trece colonias que formaron Estados Unidos?", ["1810","1776","1789","1823"], 1, "Revoluciones", "básica",
  "La Declaración de Independencia es de 1776. Inspiró a otros procesos, como los de Hispanoamérica.", lambda: True),
 ("¿Qué hecho ocurrido en España en 1808 impulsó la formación de juntas de gobierno en América?", ["El descubrimiento de oro en América", "La muerte de Cristóbal Colón", "La captura del rey Fernando VII por Napoleón", "La firma de un tratado de comercio entre España e Inglaterra"], 2, "Independencia de Chile", "intermedia",
  "Sin rey legítimo, en España y América se formaron juntas que gobernaban en su nombre; en Chile, la Primera Junta de 1810.", lambda: True),
 ("¿Qué batalla de 1818 consolidó la independencia de Chile?", ["Batalla de Rancagua","Batalla de Chacabuco","Combate naval de Iquique","Batalla de Maipú"], 3, "Independencia de Chile", "intermedia",
  "En Maipú (5 de abril de 1818) el ejército patriota derrotó a las fuerzas realistas en Chile central. Chacabuco (1817) había iniciado la Patria Nueva.", lambda: True),
 ("¿Qué caracterizó a la Constitución chilena de 1833?", ["Un poder presidencial fuerte y un Estado centralizado", "Un sistema federal con provincias autónomas y asambleas propias", "La elección de senadores por sorteo", "La separación de la Iglesia y el Estado"], 0, "Chile en el siglo XIX", "intermedia",
  "Estableció un régimen presidencial fuerte, centralista y con la religión católica como oficial; rigió casi un siglo.", lambda: True),
 ("¿Qué enfrentó la guerra civil chilena de 1891?", ["A conservadores y liberales por la cuestión religiosa", "Al presidente Balmaceda contra el Congreso", "A Chile contra Perú y Bolivia por el salitre", "Al ejército contra los obreros del salitre"], 1, "Chile en el siglo XIX", "intermedia",
  "El conflicto entre el presidente José Manuel Balmaceda y el Congreso terminó con el triunfo de este último y dio paso al período parlamentario.", lambda: True),
 ("¿A qué se llamó «cuestión social» en Chile a fines del siglo XIX y comienzos del XX?", ["A la disputa entre la Iglesia y el Estado por la educación", "A la llegada masiva de colonos e inmigrantes alemanes al sur de Chile", "A las malas condiciones de vida y trabajo de los sectores populares", "A los conflictos limítrofes con Argentina en la Patagonia"], 2, "Chile en el siglo XX", "intermedia",
  "Conventillos insalubres, jornadas extensas, bajos salarios y epidemias afectaban a obreros y sectores populares, y originaron movimientos sociales y leyes laborales.", lambda: True),
 ("¿Cuál fue la principal riqueza de exportación de Chile entre fines del siglo XIX y la década de 1920?", ["El trigo","El cobre","La plata","El salitre"], 3, "Chile en el siglo XIX", "básica",
  "El salitre de Tarapacá y Antofagasta financió gran parte del Estado. Su caída llegó con el salitre sintético y la crisis de 1929.", lambda: True),
 ("¿Qué efecto tuvo en Chile la crisis económica mundial de 1929?", ["Una fuerte caída de las exportaciones y un aumento del desempleo", "Un auge del salitre gracias a la demanda de Estados Unidos", "La nacionalización inmediata de la gran minería del cobre", "Un rápido crecimiento industrial financiado con créditos externos"], 0, "Chile en el siglo XX", "intermedia",
  "Al caer la demanda mundial de salitre y cobre, Chile fue uno de los países más golpeados: bajaron las exportaciones y aumentó la cesantía.", lambda: True),
 ("¿Qué buscaba el modelo de industrialización por sustitución de importaciones (ISI), aplicado en Chile desde fines de los años 30?", ["Abrir el país a las importaciones eliminando todos los aranceles", "Producir en el país, con apoyo del Estado, bienes que antes se importaban", "Exportar solo materias primas y comprar afuera los bienes industriales", "Traspasar las industrias estatales a empresas extranjeras"], 1, "Chile en el siglo XX", "intermedia",
  "El Estado, a través de la CORFO (1939), impulsó industrias nacionales para depender menos de las importaciones.", lambda: True),
 ("¿Cuál fue el objetivo principal de la reforma agraria en Chile (décadas de 1960 y 1970)?", ["Construir ciudades en el campo","Aumentar el tamaño de los latifundios","Redistribuir la propiedad de la tierra","Prohibir la agricultura"], 2, "Chile en el siglo XX", "intermedia",
  "Buscó expropiar latifundios mal explotados y entregar la tierra a campesinos, para mejorar su situación y la producción.", lambda: True),
 ("¿Qué ocurrió con la gran minería del cobre en Chile en 1971?", ["Se privatizó y pasó a manos de empresas estadounidenses", "Se crearon empresas mixtas con capitales extranjeros", "Se cerraron las minas por la caída del precio del cobre", "Se nacionalizó, con aprobación unánime del Congreso"], 3, "Chile en el siglo XX", "intermedia",
  "La nacionalización del cobre traspasó al Estado la gran minería en manos de empresas extranjeras; fue aprobada por unanimidad en el Congreso.", lambda: True),
 ("¿Qué ocurrió en Chile el 11 de septiembre de 1973?", ["Un golpe de Estado derrocó al presidente Salvador Allende", "El Congreso eligió a Salvador Allende como presidente", "Un plebiscito aprobó la extensión del régimen militar", "Se firmó la Constitución de 1925 tras una crisis política"], 0, "Chile en el siglo XX", "básica",
  "Las Fuerzas Armadas derrocaron al presidente Allende; se instauró una dictadura encabezada por Augusto Pinochet, que se extendió hasta 1990.", lambda: True),
 ("¿Quién asumió como presidente de Chile en 1990, con el retorno a la democracia?", ["Ricardo Lagos","Patricio Aylwin","Eduardo Frei Ruiz-Tagle","Michelle Bachelet"], 1, "Chile en el siglo XX", "básica",
  "Patricio Aylwin, elegido en 1989, asumió el 11 de marzo de 1990 y encabezó el primer gobierno de la transición.", lambda: True),
 ("¿Qué fueron los parlamentos hispano-mapuches, como el de Quilín (1641)?", ["Batallas en que los mapuches derrotaron a los españoles", "Asambleas coloniales para elegir al gobernador de Chile", "Encuentros diplomáticos para acordar la paz, el comercio y la frontera", "Juicios de la Iglesia contra los abusos cometidos por los encomenderos del sur"], 2, "Pueblos originarios de América", "intermedia",
  "En los parlamentos, autoridades españolas y mapuches negociaban acuerdos; reconocieron de hecho la frontera del río Biobío.", lambda: True),
 ("¿Qué navegante encontró en 1520 el paso entre el océano Atlántico y el Pacífico en el sur de América?", ["Cristóbal Colón","Pedro de Valdivia","Diego de Almagro","Hernando de Magallanes"], 3, "Descubrimiento y conquista", "básica",
  "La expedición de Magallanes cruzó el estrecho que lleva su nombre en 1520, durante el primer viaje que dio la vuelta al mundo.", lambda: True),
]

CIU += [
 ("¿Cuánto dura el período presidencial en Chile?", ["4 años, sin reelección inmediata","6 años, con reelección","8 años","5 años, con reelección inmediata"], 0, "Organización del Estado", "básica",
  "El Presidente dura cuatro años y no puede ser reelegido para el período siguiente.", lambda: True),
 ("¿Cuántos años dura en su cargo un senador en Chile?", ["4 años","8 años","6 años","10 años"], 1, "Organización del Estado", "intermedia",
  "Los senadores duran ocho años; los diputados, cuatro.", lambda: True),
 ("¿Qué requisitos establece la Constitución para ser ciudadano en Chile?", ["Ser chileno, tener 21 años y saber leer y escribir", "Tener 18 años y residir en Chile al menos cinco años", "Ser chileno, tener 18 años y no haber sido condenado a pena aflictiva", "Ser chileno, tener 18 años cumplidos y estar inscrito en un partido político"], 2, "Ciudadanía", "intermedia",
  "Son ciudadanos los chilenos que hayan cumplido 18 años y no hayan sido condenados a pena aflictiva. La ciudadanía da, entre otros, el derecho a sufragio.", lambda: True),
 ("¿Cuál es la diferencia entre nacionalidad y ciudadanía?", ["Son lo mismo: ambas se obtienen al nacer en Chile", "La ciudadanía se obtiene al nacer y la nacionalidad, al cumplir los 18 años de edad", "La nacionalidad solo la tienen quienes pueden votar", "La nacionalidad es el vínculo con el Estado; la ciudadanía da derechos políticos"], 3, "Ciudadanía", "intermedia",
  "Un niño chileno tiene nacionalidad chilena, pero aún no es ciudadano: no puede votar hasta cumplir 18 años.", lambda: True),
 ("¿En cuántas regiones se divide administrativamente Chile?", ["16","13","15","12"], 0, "Organización del Estado", "básica",
  "Con la creación de la Región de Ñuble (2018), Chile tiene 16 regiones.", lambda: True),
 ("¿Cómo se elige al gobernador regional?", ["Lo designa el Presidente de la República", "Por votación popular de los habitantes de la región", "Lo eligen los alcaldes de la región entre ellos", "Lo elige el consejo regional por mayoría"], 1, "Gobierno regional", "intermedia",
  "Desde 2021 los gobernadores regionales se eligen por votación popular. El delegado presidencial regional, en cambio, lo designa el Presidente.", lambda: True),
 ("¿Qué organismo administra y supervisa las elecciones en Chile?", ["El Tribunal Constitucional","La Contraloría","El Servicio Electoral (Servel)","El Banco Central"], 2, "Democracia", "básica",
  "El Servel mantiene el padrón electoral, organiza los procesos y fiscaliza el gasto electoral.", lambda: True),
 ("¿Cuál es una función del Tribunal Constitucional?", ["Juzgar a los parlamentarios acusados de delitos", "Elegir a los ministros de la Corte Suprema", "Fiscalizar el gasto de los servicios públicos", "Controlar que las leyes se ajusten a la Constitución"], 3, "Organización del Estado", "intermedia",
  "El Tribunal Constitucional revisa la constitucionalidad de leyes y otras normas.", lambda: True),
 ("¿Qué organización proclamó la Declaración Universal de los Derechos Humanos en 1948?", ["La Organización de las Naciones Unidas (ONU)","La Unión Europea","La OTAN","La Organización de Estados Americanos (OEA)"], 0, "Derechos humanos", "básica",
  "La Asamblea General de la ONU la aprobó el 10 de diciembre de 1948, después de la Segunda Guerra Mundial.", lambda: True),
 ("¿Para qué sirve el recurso de protección?", ["Para solicitar al Congreso que modifique o derogue una ley vigente que lo perjudica", "Para resguardar derechos constitucionales ante actos ilegales o arbitrarios", "Para impugnar ante el Servel el resultado de una elección popular", "Para exigir el pago de una deuda o el cumplimiento de un contrato"], 1, "Derechos humanos", "intermedia",
  "Cualquier persona puede presentarlo ante una Corte de Apelaciones cuando un acto u omisión ilegal o arbitrario afecta sus derechos constitucionales.", lambda: True),
 ("¿Qué significa que Chile sea un Estado unitario?", ["Que existe un solo partido político con representación", "Que el país no se divide en regiones ni comunas", "Que hay un solo centro de poder político para todo el territorio", "Que cada región dicta sus propias leyes y elige su propio Congreso regional"], 2, "Organización del Estado", "intermedia",
  "En un Estado unitario hay un solo Congreso y una sola Constitución, aunque la administración se descentralice en regiones y comunas. En uno federal, cada estado tiene leyes propias.", lambda: True),
 ("¿Qué institución dirige la investigación de los delitos y ejerce la acción penal?", ["La Defensoría Penal Pública","El Congreso","La Contraloría","El Ministerio Público (Fiscalía)"], 3, "Organización del Estado", "intermedia",
  "Los fiscales del Ministerio Público investigan y acusan; los tribunales juzgan, y la Defensoría Penal defiende a los imputados que no tienen abogado.", lambda: True),
 ("¿Cómo se llama un proyecto de ley presentado por el Presidente de la República?", ["Mensaje","Moción","Decreto","Plebiscito"], 0, "Organización del Estado", "alta",
  "Si lo presenta el Presidente es un mensaje; si lo presentan parlamentarios, una moción.", lambda: True),
 ("¿Cada cuántos años se eligen los alcaldes en Chile?", ["Cada 2 años","Cada 4 años","Cada 6 años","Cada 8 años"], 1, "Gobierno local", "básica",
  "Alcaldes y concejales se eligen por votación popular cada cuatro años.", lambda: True),
 ("¿Cuál de los siguientes es un derecho social?", ["La libertad de expresión","El derecho a voto","El derecho a la educación","La libertad de culto"], 2, "Derechos humanos", "intermedia",
  "Los derechos sociales (educación, salud, seguridad social) requieren prestaciones del Estado; expresión y culto son derechos civiles, y el voto es un derecho político.", lambda: True),
 ("¿Qué derecho reconoce a los pueblos indígenas el Convenio 169 de la OIT, ratificado por Chile?", ["Elegir a sus propias autoridades nacionales", "Quedar exentos del pago de todos los impuestos", "Tener tribunales propios para juzgar todos los delitos en sus territorios", "Ser consultados sobre medidas que los afecten directamente"], 3, "Diversidad cultural", "intermedia",
  "El Convenio 169 establece la consulta previa a los pueblos indígenas sobre medidas legislativas o administrativas susceptibles de afectarlos.", lambda: True),
 ("En una acusación constitucional, ¿quién presenta la acusación y quién la resuelve?", ["La presenta la Cámara de Diputados y la resuelve el Senado","La presenta el Senado y la resuelve el Presidente","La presenta la Corte Suprema y la resuelve el Congreso","La presenta la Contraloría y la resuelve el Servel"], 0, "Organización del Estado", "alta",
  "La Cámara de Diputados declara si ha lugar la acusación contra ciertas autoridades, y el Senado actúa como jurado.", lambda: True),
 ("¿Cuál de estas es una organización de la sociedad civil?", ["Un ministerio encargado del desarrollo social", "Una fundación sin fines de lucro que apoya a adultos mayores", "Una municipalidad que organiza ferias y actividades para los vecinos", "Una empresa privada que vende seguros de salud"], 1, "Participación ciudadana", "básica",
  "La sociedad civil la forman organizaciones que no son parte del Estado ni empresas con fines de lucro: fundaciones, ONG, juntas de vecinos, clubes.", lambda: True),
 ("¿Cuál es la función principal del Poder Ejecutivo?", ["Dictar sentencias","Hacer las leyes","Gobernar y administrar el Estado","Fiscalizar a los jueces"], 2, "Organización del Estado", "básica",
  "El Presidente, con sus ministros, gobierna y administra el país; también participa en la formación de las leyes y las promulga.", lambda: True),
 ("¿Qué institución ofrece defensa gratuita a las personas imputadas por un delito que no tienen abogado?", ["El Ministerio Público","Carabineros","La Contraloría","La Defensoría Penal Pública"], 3, "Organización del Estado", "intermedia",
  "La Defensoría Penal Pública garantiza el derecho a defensa; es parte del debido proceso.", lambda: True),
]

ECO += [
 ("En un mercado, la demanda es $Q_d = 100 - 2P$ y la oferta es $Q_o = 20 + 2P$. ¿Cuál es el precio de equilibrio?", ["20","40","60","10"], 0, "Mercados", "alta",
  "En equilibrio $Q_d = Q_o$: $100 - 2P = 20 + 2P$, así que $4P = 80$ y $P = 20$ (con $Q = 60$).", lambda: 100 - 2 * 20 == 20 + 2 * 20 == 60),
 ("Si aumenta el ingreso de las personas, ¿qué ocurre con la demanda de un bien normal?", ["Disminuye","Aumenta","No cambia","Se vuelve cero"], 1, "Mercados", "intermedia",
  "Un bien normal es el que se demanda más cuando el ingreso sube (por ejemplo, ropa o viajes).", lambda: True),
 ("¿Cuál de estos es un ejemplo de bien público?", ["Un auto particular","Un celular","El alumbrado de las calles","Una entrada al cine"], 2, "Conceptos económicos", "intermedia",
  "Un bien público no excluye a nadie de su uso y su consumo no se agota por otros: el alumbrado sirve a todos los que pasan por la calle.", lambda: True),
 ("¿A qué sector económico pertenece la minería?", ["Terciario","Secundario","Cuaternario","Primario"], 3, "Conceptos económicos", "básica",
  "El sector primario extrae recursos naturales (minería, agricultura, pesca); el secundario los transforma y el terciario presta servicios.", lambda: True),
 ("¿Cuál es el principal producto de exportación de Chile?", ["El cobre","El trigo","El petróleo","Los automóviles"], 0, "Economía chilena", "básica",
  "El cobre es, por lejos, el principal producto exportado por Chile, que es el mayor productor mundial.", lambda: True),
 ("Si el precio del dólar sube frente al peso chileno, ¿qué se espera que ocurra?", ["Los productos importados se abaratan","Los productos importados se encarecen","Las exportaciones pierden valor en pesos","No cambia nada"], 1, "Economía chilena", "intermedia",
  "Con un dólar más caro se necesitan más pesos para pagar lo importado; en cambio, los exportadores reciben más pesos por cada dólar.", lambda: True),
 ("Un sueldo sube 3 % en un año, pero la inflación de ese año fue de 5 %. ¿Qué ocurrió con el poder adquisitivo del sueldo?", ["Aumentó","Se mantuvo igual","Disminuyó","Se duplicó"], 2, "Inflación", "intermedia",
  "Los precios subieron más que el sueldo: con ese sueldo se puede comprar menos que antes (cerca de un 2 % menos).", lambda: 1.03 / 1.05 < 1),
 ("¿Qué es un impuesto progresivo?", ["Uno que cobra lo mismo a todos", "Uno que solo pagan las empresas", "Uno cuya tasa disminuye a medida que aumenta el ingreso", "Uno cuya tasa aumenta a medida que aumenta el ingreso"], 3, "Impuestos", "intermedia",
  "En un impuesto progresivo, quienes ganan más pagan un porcentaje mayor, como el impuesto a la renta por tramos.", lambda: True),
 ("¿Para qué sirve la Carga Anual Equivalente (CAE) de un crédito?", ["Para comparar el costo total de distintos créditos", "Para saber cuántas cuotas quedan por pagar", "Para conocer la tasa de inflación del año", "Para calcular el monto máximo que presta el banco"], 0, "Finanzas personales", "intermedia",
  "La CAE expresa en un porcentaje anual el costo total del crédito (intereses, comisiones y seguros): el crédito con menor CAE es el más barato.", lambda: True),
 ("Se depositan $\\$100.000$ a un interés compuesto del 10 % anual. ¿Cuánto hay al cabo de 2 años?", ["$\\$120.000$","$\\$121.000$","$\\$110.000$","$\\$200.000$"], 1, "Finanzas personales", "intermedia",
  "Año 1: $110.000$; año 2: $110.000 \\cdot 1,1 = 121.000$. Con interés compuesto, los intereses también generan intereses.", lambda: isclose(100000 * 1.1 ** 2, 121000)),
 ("¿Qué ocurre si en una tarjeta de crédito se paga solo el monto mínimo cada mes?", ["La deuda se congela y deja de generar intereses", "El banco perdona el saldo al final del año", "La deuda restante sigue generando intereses y tarda en pagarse", "La cuota mínima cubre todos los intereses y además el capital adeudado"], 2, "Finanzas personales", "intermedia",
  "El saldo no pagado acumula intereses, por lo que la deuda crece o baja muy lento.", lambda: True),
 ("Una persona gana $\\$600.000$ y sus gastos fijos son $\\$450.000$. ¿Qué porcentaje de su ingreso le queda disponible?", ["75 %","15 %","45 %","25 %"], 3, "Finanzas personales", "básica",
  "Le quedan $150.000$, que es $\\frac{150.000}{600.000} = 25$ %.", lambda: isclose((600000 - 450000) / 600000 * 100, 25)),
 ("¿Quiénes forman la fuerza de trabajo de un país?", ["Las personas ocupadas y las desocupadas que buscan trabajo", "Solo las personas que tienen un contrato de trabajo", "Todas las personas mayores de 15 años del país", "Las personas ocupadas y las que estudian o están jubiladas"], 0, "Empleo", "intermedia",
  "La fuerza de trabajo incluye a quienes trabajan y a quienes buscan trabajo activamente. Estudiantes que no buscan empleo, por ejemplo, no forman parte de ella.", lambda: True),
 ("¿Qué es un arancel?", ["Un subsidio que el Estado entrega a los exportadores", "Un impuesto que se cobra a los productos importados", "Un límite a la cantidad de productos que se exportan", "Un préstamo entre países para financiar el comercio"], 1, "Comercio internacional", "básica",
  "Los aranceles encarecen lo importado. Los tratados de libre comercio suelen rebajarlos o eliminarlos.", lambda: True),
 ("¿Qué buscan los tratados de libre comercio que ha firmado Chile?", ["Fijar un precio común para las materias primas", "Prohibir importar productos que también se fabrican en Chile", "Reducir o eliminar barreras al comercio entre los firmantes", "Crear una moneda común entre los países firmantes"], 2, "Comercio internacional", "intermedia",
  "Los TLC rebajan aranceles y otras barreras, lo que facilita exportar e importar entre los países que los firman.", lambda: True),
 ("¿Qué describe mejor la globalización económica?", ["El cierre de las economías para proteger la industria", "El predominio de una sola potencia en el comercio", "La desaparición de las monedas nacionales", "La creciente interdependencia de las economías del mundo"], 3, "Comercio internacional", "básica",
  "Comercio, inversiones, tecnología e información circulan cada vez más entre países, que se vuelven más interdependientes.", lambda: True),
 ("Desde la reforma de pensiones de 2025 (Ley 21.735), ¿cómo se describe mejor el sistema de pensiones contributivo de Chile?", ["Mixto: cuentas individuales en las AFP más un seguro social pagado por el empleador", "Solo cuentas individuales en las AFP, financiadas únicamente por el trabajador", "De reparto: el Estado paga a todos la misma pensión con los impuestos", "Voluntario: cada trabajador decide si cotiza o no para su pensión"], 0, "Finanzas personales", "intermedia",
  "La Ley 21.735 creó un sistema mixto: se mantienen las cuentas de capitalización individual en las AFP y se agrega una cotización de cargo del empleador, que en parte va a la cuenta del trabajador y en parte a un Seguro Social.", lambda: True),
 ("¿Qué significa diversificar una inversión?", ["Invertir todo el dinero en la acción que más subió durante el último año", "Repartir el dinero en distintos instrumentos para reducir el riesgo", "Cambiar de inversión cada mes para ganar más", "Pedir un crédito para aumentar el monto invertido"], 1, "Finanzas personales", "intermedia",
  "Si una inversión va mal, las otras pueden compensarla: «no poner todos los huevos en la misma canasta».", lambda: True),
 ("Una nueva tecnología baja los costos de producir pan. ¿Qué se espera que ocurra con la oferta de pan?", ["Disminuye","No cambia","Aumenta","Desaparece"], 2, "Mercados", "intermedia",
  "Con menores costos, los productores ofrecen más a cada precio: la curva de oferta se desplaza a la derecha y el precio tiende a bajar.", lambda: True),
 ("Si el sueldo nominal sube 10 % y los precios también suben 10 %, ¿qué pasa con el sueldo real?", ["Sube 10 %","Sube 20 %","Baja 10 %","Se mantiene"], 3, "Inflación", "intermedia",
  "El sueldo real mide lo que se puede comprar: si sueldo y precios suben lo mismo, el poder de compra no cambia.", lambda: isclose(1.1 / 1.1, 1)),
]

# --- Diciembre 2026: preguntas de nivel alto (análisis, causas y comparación) ---
HIS += [
 ("Tras la Guerra del Pacífico, el salitre permitió al Estado chileno aumentar fuertemente su gasto en obras públicas y educación. ¿Cuál fue la principal vía por la que el salitre financió al Estado?", ["La nacionalización de las oficinas salitreras que eran de capitales británicos", "Un impuesto a la renta de las personas, creado para financiar esas obras", "Los derechos o impuestos que pagaba el salitre al exportarse", "Los aranceles cobrados a los alimentos que se importaban desde Perú"], 2, "Chile en el siglo XIX", "alta",
  "El Estado cobraba derechos de exportación por el salitre, que llegaron a ser su principal ingreso. Las oficinas siguieron mayoritariamente en manos privadas, y el impuesto a la renta se creó recién en 1924.", lambda: True),
 ("¿Qué relación hay entre la Gran Depresión de 1929 y el modelo de industrialización por sustitución de importaciones que Chile adoptó desde fines de los años treinta?", ["La crisis obligó a privatizar las empresas estatales y a abrir la economía al comercio", "La caída del comercio mundial llevó a producir en Chile lo que antes se importaba", "La crisis subió el precio del salitre y esas ganancias se invirtieron en nuevas industrias", "Estados Unidos exigió ese modelo a Chile como condición para entregarle préstamos"], 1, "Siglo XX", "alta",
  "Con el derrumbe de las exportaciones y del crédito externo, Chile buscó producir internamente bienes industriales. El Estado tuvo un papel central, por ejemplo con la creación de la CORFO en 1939.", lambda: True),
 ("Un dirigente campesino de 1967 resumió su demanda en la consigna «La tierra para el que la trabaja». ¿Con qué proceso de la historia de Chile se relaciona?", ["La creación de la CORFO para impulsar la industria", "La chilenización del cobre durante el gobierno de Frei Montalva", "La Ley de Instrucción Primaria Obligatoria de 1920", "La reforma agraria, que expropió y redistribuyó latifundios"], 3, "Chile en el siglo XX", "alta",
  "La consigna resume el objetivo de la reforma agraria (1962–1973): entregar la tierra a quienes la trabajaban, expropiando grandes propiedades.", lambda: True),
 ("Un documento de 1776 afirma que todos los hombres nacen iguales, que los gobiernos obtienen su poder del consentimiento de los gobernados y que el pueblo puede cambiar un gobierno que viola sus derechos. ¿Qué documento es y en qué corriente de ideas se inspira?", ["La Declaración de Independencia de Estados Unidos, inspirada en la Ilustración", "La Declaración de los Derechos del Hombre, inspirada en el absolutismo", "La Carta Magna de Inglaterra, inspirada en el orden feudal", "El Manifiesto comunista, inspirado en el socialismo científico"], 0, "Revoluciones", "alta",
  "Es la Declaración de Independencia de Estados Unidos (1776). La igualdad natural, el consentimiento de los gobernados y el derecho a cambiar un mal gobierno son ideas ilustradas, como las de Locke.", lambda: True),
 ("¿Cuál de estos hechos muestra que la Guerra Fría se libró de forma indirecta entre las superpotencias?", ["El desembarco aliado en Normandía contra la Alemania nazi en 1944", "Vietnam: EE. UU. apoyó al Sur, y la URSS y China, al Norte", "La guerra de las Malvinas entre Argentina y el Reino Unido en 1982", "La Guerra del Pacífico entre Chile, Perú y Bolivia en el siglo XIX"], 1, "Siglo XX", "alta",
  "En Vietnam, Estados Unidos combatió para sostener al Sur, mientras la URSS y China apoyaban al Norte: un conflicto en un tercer país sin choque directo entre las dos superpotencias.", lambda: True),
 ("¿Qué hecho ocurrido en Europa en 1808 fue un antecedente directo de la formación de juntas de gobierno en América, como la de Chile en 1810?", ["La derrota definitiva de Napoleón ante una coalición europea en Waterloo", "El inicio de la Revolución Industrial en Gran Bretaña", "La invasión napoleónica de España y la captura del rey Fernando VII", "La independencia de Haití, primera república negra de América"], 2, "Independencia de Chile", "alta",
  "Sin rey legítimo en España, en América se discutió quién debía gobernar. Las juntas se formaron para gobernar en nombre de Fernando VII cautivo, y el proceso terminó en la independencia. Waterloo fue en 1815 y Haití no está en Europa.", lambda: True),
 ("¿Qué tienen en común la Reforma protestante del siglo XVI y la Ilustración del siglo XVIII?", ["Ambas surgieron en Francia durante el siglo XVIII", "Ambas defendieron el poder absoluto de los reyes", "Ambas nacieron como respuesta a la Revolución Industrial", "Ambas cuestionaron autoridades establecidas de su tiempo"], 3, "Edad Moderna", "alta",
  "La Reforma cuestionó la autoridad del Papa y de la Iglesia; la Ilustración criticó la monarquía absoluta y defendió la razón. La Reforma fue en el siglo XVI y en territorio alemán.", lambda: True),
 ("Según la mayoría de los historiadores, ¿cuál fue la causa principal de la gran caída de la población indígena de América en el siglo XVI?", ["Las epidemias traídas desde Europa, como la viruela, frente a las que no tenían defensas", "Las sequías y terremotos que afectaron al continente durante ese siglo", "La emigración masiva de indígenas hacia Europa en los barcos españoles", "Las guerras entre pueblos indígenas, que se multiplicaron sin ninguna intervención europea"], 0, "Descubrimiento y conquista", "alta",
  "Las enfermedades europeas causaron la mayor parte de las muertes, a lo que se sumaron la guerra de conquista, el trabajo forzado y la desarticulación de las sociedades indígenas.", lambda: True),
]

CIU += [
 ("Un proyecto de ley se presenta en el Senado. ¿Qué rol cumple cada cámara en su tramitación?", ["La Cámara de Diputadas y Diputados es la de origen y el Senado la revisora", "El Senado es la cámara de origen y la Cámara de Diputadas y Diputados es la revisora", "Ambas cámaras lo votan al mismo tiempo, reunidas en una sesión conjunta del Congreso", "Solo lo vota el Senado, porque es la cámara donde se presentó el proyecto de ley original"], 1, "Formación de la ley", "alta",
  "La cámara donde se presenta el proyecto es la cámara de origen; la otra lo revisa. Si se presenta en el Senado, la Cámara de Diputadas y Diputados actúa como revisora.", lambda: True),
 ("¿Qué órgano puede declarar inconstitucional un precepto legal, de modo que deje de aplicarse?", ["La Contraloría General de la República", "La Corte Suprema", "El Tribunal Constitucional", "El Senado"], 2, "Organización del Estado", "alta",
  "Desde la reforma constitucional de 2005, el Tribunal Constitucional resuelve la inaplicabilidad y la inconstitucionalidad de los preceptos legales. La Contraloría revisa los actos de la administración, no las leyes.", lambda: True),
 ("Un acto ilegal o arbitrario de una autoridad amenaza la libertad de expresión de una persona. ¿Qué acción judicial corresponde presentar?", ["El recurso de amparo", "La acusación constitucional", "El plebiscito comunal", "El recurso de protección"], 3, "Derechos y garantías", "alta",
  "El recurso (acción) de protección resguarda varios derechos constitucionales, como la libertad de expresión o la igualdad ante la ley. El amparo protege específicamente la libertad personal.", lambda: True),
 ("En un país, el Presidente cierra el Congreso y gobierna por decreto, aunque mantiene las elecciones municipales. ¿Qué principio democrático se vulnera principalmente?", ["La separación y el control mutuo de los poderes del Estado", "La libertad de culto y de conciencia de todas las personas", "La autonomía de los municipios para administrar sus comunas", "El derecho de todas las personas a recibir educación"], 0, "Democracia", "alta",
  "Sin Congreso, el Ejecutivo concentra la función de hacer las leyes y nadie controla sus actos. Las elecciones municipales no compensan esa concentración del poder.", lambda: True),
 ("¿En cuál de estas situaciones la ciudadanía ejerce democracia directa?", ["Los ciudadanos eligen a los concejales que los representarán en la comuna", "Los vecinos votan en un plebiscito comunal si se construye un parque", "El Congreso aprueba la ley de presupuestos", "El alcalde nombra a un nuevo director de obras"], 1, "Participación ciudadana", "alta",
  "En el plebiscito los propios ciudadanos deciden sobre la materia. Elegir concejales es democracia representativa, y las otras opciones son decisiones de autoridades.", lambda: True),
 ("La Declaración Universal de los Derechos Humanos fue adoptada por la ONU en 1948. ¿Qué contexto explica principalmente su creación?", ["El fin de la Guerra Fría y la disolución de la Unión Soviética en 1991", "La independencia de las colonias americanas frente a España y Portugal", "Las atrocidades de la Segunda Guerra Mundial, incluido el Holocausto", "La Revolución rusa de 1917"], 2, "Derechos humanos", "alta",
  "Tras los crímenes de la Segunda Guerra Mundial, la comunidad internacional buscó fijar derechos comunes a todas las personas. La Guerra Fría terminó en 1991.", lambda: True),
]

ECO += [
 ("El Estado fija un precio máximo para los arriendos por debajo del precio de equilibrio. ¿Qué se espera que ocurra en ese mercado?", ["Un exceso de oferta de viviendas que nadie quiere arrendar", "El mercado queda en equilibrio justo en ese nuevo precio", "Los arriendos bajan y aumenta la cantidad de viviendas ofrecidas", "Escasez: hay más interesados que viviendas en arriendo"], 3, "Oferta y demanda", "alta",
  "A un precio bajo el de equilibrio, la cantidad demandada aumenta y la ofrecida disminuye: se produce escasez (exceso de demanda).", lambda: True),
 ("En un mercado, la demanda es $Q_d = 120 - 3P$ y la oferta es $Q_o = 4P - 20$. ¿Cuál es la cantidad transada en el equilibrio?", ["60","20","100","40"], 0, "Mercados", "alta",
  "En equilibrio $120 - 3P = 4P - 20$, de donde $P = 20$ y $Q = 120 - 3 \\cdot 20 = 60$.", lambda: (120 - 3 * 20) == (4 * 20 - 20) == 60),
 ("Si el Banco Central de Chile sube la tasa de política monetaria, ¿qué efecto busca principalmente?", ["Aumentar el gasto para bajar el desempleo de inmediato", "Encarecer el crédito para moderar el gasto y bajar la inflación", "Subir el precio internacional del cobre para aumentar las exportaciones", "Financiar el déficit fiscal del Gobierno con la emisión de dinero"], 1, "Macroeconomía", "alta",
  "Una tasa más alta encarece los créditos, lo que modera el consumo y la inversión y reduce la presión sobre los precios. El Banco Central no puede financiar al Gobierno.", lambda: True),
 ("Un sueldo pasa de $\\$500.000$ a $\\$540.000$ en un año, y la inflación de ese año fue de 5 %. ¿Aproximadamente cuánto aumentó el sueldo real?", ["Cerca de 13 %", "Cerca de 8 %", "Cerca de 2,9 %", "Bajó cerca de 2,9 %"], 2, "Inflación", "alta",
  "El sueldo nominal subió 8 % ($540.000 / 500.000 = 1,08$). En términos reales: $1,08 / 1,05 \\approx 1,029$, es decir, cerca de 2,9 %.", lambda: isclose(540000 / 500000 / 1.05, 1.0286, abs_tol=1e-3)),
 ("Se invierten $\\$1.000.000$ durante 3 años al 6 % anual. ¿Cuánto más se gana con interés compuesto que con interés simple?", ["$\\$18.000$", "$\\$191.016$", "$\\$0$", "$\\$11.016$"], 3, "Finanzas personales", "alta",
  "Compuesto: $1.000.000 \\cdot 1,06^3 = 1.191.016$. Simple: $1.000.000 + 3 \\cdot 60.000 = 1.180.000$. Diferencia: $11.016$.", lambda: round(1000000 * 1.06 ** 3) - (1000000 + 3 * 60000) == 11016),
 ("Con el mismo trabajo, el país A produce 10 toneladas de trigo o 5 autos, y el país B produce 6 toneladas de trigo o 6 autos. Según la ventaja comparativa, ¿qué conviene?", ["Que A se especialice en trigo y B en autos", "Que A se especialice en autos y B en trigo", "Que A produzca ambos bienes, porque produce más trigo", "Que no comercien, porque ninguno tiene ventaja"], 0, "Comercio internacional", "alta",
  "En A, un auto cuesta 2 toneladas de trigo; en B, solo 1. B produce autos a menor costo de oportunidad y A produce trigo a menor costo (0,5 autos por tonelada frente a 1 en B).", lambda: (10 / 5) > (6 / 6) and (5 / 10) < (6 / 6)),
]

def emit(items, prefix, topic):
    out = []
    qs = [it[0] for it in items]
    assert len(qs) == len(set(qs)), f"{prefix}: preguntas repetidas"
    for i, (q, opts, c, skill, level, why, check) in enumerate(items, 1):
        qid = f"{prefix}-{i:02d}"
        assert check(), f"{qid}: la verificación falló"
        assert len(opts) == 4 and len(set(opts)) == 4 and 0 <= c <= 3, qid
        d = lambda v: json.dumps(v, ensure_ascii=False)
        out.append(f'  {{ id:{d(qid)}, topic:{d(topic)}, q:{d(q)}, opts:[{",".join(d(o) for o in opts)}], '
                   f'correct:{c}, skill:{d(skill)}, level:{d(level)}, why:{d(why)} }}')
    return out

if __name__ == "__main__":
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "historia")
    os.makedirs(root, exist_ok=True)
    for topic, prefix, items in (("historia", "his", HIS), ("ciudadania", "ciu", CIU), ("economia", "eco", ECO)):
        lines = emit(items, prefix, topic)
        with open(os.path.join(root, f"{topic}.js"), "w") as fh:
            fh.write("window.PAES_DATA = window.PAES_DATA || {};\n")
            fh.write(f"window.PAES_DATA.{topic} = [\n" + ",\n".join(lines) + "\n];\n")
        print(topic, len(lines), "preguntas")
