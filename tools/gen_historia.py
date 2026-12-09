"""Banco inicial PAES Historia y Ciencias Sociales.
Solo hechos establecidos y conceptos estables; los cálculos se verifican.
Uso: python3 tools/gen_historia.py   (escribe data/historia/*.js)"""
import json, os
from math import isclose

HIS = [
 ("¿En qué año se proclamó la Independencia de Chile?", ["1810","1818","1823","1891"], 1, "Independencia de Chile", "básica",
  "La Independencia se proclamó en 1818. En 1810 se formó la Primera Junta Nacional de Gobierno, el inicio del proceso.", lambda: True),
 ("¿Qué ocurrió en Chile el 18 de septiembre de 1810?", ["Se proclamó la Independencia","Se dictó la primera Constitución","Se formó la Primera Junta Nacional de Gobierno","Terminó la Guerra del Pacífico"], 2, "Independencia de Chile", "básica",
  "Ese día se formó la Primera Junta Nacional de Gobierno, que dio inicio al proceso de independencia.", lambda: True),
 ("¿Qué principios difundió la Revolución Francesa?", ["Orden, disciplina y obediencia","Fe, rey y patria","Propiedad, herencia y nobleza","Libertad, igualdad y fraternidad"], 3, "Revoluciones", "básica",
  "El lema de la Revolución Francesa (1789) fue «libertad, igualdad, fraternidad», ideas que influyeron en las independencias americanas.", lambda: True),
 ("¿En qué país se inició la Revolución Industrial, en el siglo XVIII?", ["Gran Bretaña","Francia","Estados Unidos","Alemania"], 0, "Revolución Industrial", "básica",
  "La Revolución Industrial comenzó en Gran Bretaña, con la máquina a vapor y la mecanización de la industria textil.", lambda: True),
 ("¿Qué pensador de la Ilustración planteó la separación de los poderes del Estado?", ["Rousseau","Montesquieu","Voltaire","Adam Smith"], 1, "Ilustración", "intermedia",
  "Montesquieu, en «El espíritu de las leyes», propuso separar los poderes ejecutivo, legislativo y judicial para evitar abusos.", lambda: True),
 ("¿Qué territorios incorporó Chile tras la Guerra del Pacífico (1879–1884)?", ["Magallanes y Aysén","Arica y Valdivia","Tarapacá y Antofagasta","Atacama y Coquimbo"], 2, "Chile en el siglo XIX", "intermedia",
  "Tras la guerra contra Perú y Bolivia, Chile incorporó Tarapacá (cedida por Perú) y la región de Antofagasta (antes boliviana), ricas en salitre.", lambda: True),
 ("¿Qué caracterizó a la Guerra Fría?", ["Una guerra directa entre Francia y Alemania","La unión de todos los países en un solo bloque","El fin de los conflictos internacionales","La rivalidad entre Estados Unidos y la Unión Soviética, sin enfrentarse directamente"], 3, "Siglo XX", "intermedia",
  "Fue un conflicto entre dos bloques liderados por Estados Unidos y la URSS, con competencia ideológica, armamentista y guerras indirectas, pero sin choque militar directo entre ambos.", lambda: True),
 ("¿En qué año cayó el Muro de Berlín?", ["1989","1945","1961","1991"], 0, "Siglo XX", "básica",
  "El Muro cayó en 1989. Se había construido en 1961, y la Unión Soviética se disolvió en 1991.", lambda: True),
 ("¿Cuál fue el resultado del plebiscito de 1988 en Chile?", ["Ganó la opción «Sí» y se extendió el régimen","Ganó la opción «No», lo que llevó a elecciones presidenciales en 1989","Se aprobó una nueva Constitución","Se suspendieron las elecciones"], 1, "Chile reciente", "intermedia",
  "Triunfó el «No», que puso fin a la extensión del régimen militar y abrió paso a elecciones presidenciales y parlamentarias en 1989.", lambda: True),
 ("¿Qué hecho desencadenó la Primera Guerra Mundial en 1914?", ["La caída del Muro de Berlín","La invasión de Polonia","El asesinato del archiduque Francisco Fernando en Sarajevo","La Revolución Francesa"], 2, "Siglo XX", "intermedia",
  "El asesinato del heredero austrohúngaro en Sarajevo activó las alianzas entre potencias. La invasión de Polonia (1939) inició la Segunda Guerra Mundial.", lambda: True),
]

CIU = [
 ("¿Cuáles son los tres poderes del Estado en Chile?", ["Ejecutivo, Legislativo y Judicial","Ejecutivo, Militar y Judicial","Legislativo, Electoral y Municipal","Judicial, Policial y Ejecutivo"], 0, "Organización del Estado", "básica",
  "Siguiendo la separación de poderes, el Estado se organiza en Poder Ejecutivo, Poder Legislativo (Congreso) y Poder Judicial.", lambda: True),
 ("¿Cuántas cámaras forman el Congreso Nacional de Chile?", ["Una","Dos","Tres","Cuatro"], 1, "Organización del Estado", "básica",
  "El Congreso es bicameral: lo forman el Senado y la Cámara de Diputadas y Diputados (tradicionalmente llamada Cámara de Diputados).", lambda: True),
 ("¿Desde qué edad se puede votar en Chile?", ["16 años","21 años","18 años","25 años"], 2, "Ciudadanía", "básica",
  "Son ciudadanos y pueden votar los chilenos que han cumplido 18 años y no han sido condenados a pena aflictiva.", lambda: True),
 ("¿Qué derecho protege el recurso de amparo (hábeas corpus)?", ["El derecho de propiedad","La libertad de enseñanza","El derecho a la salud","La libertad personal y la seguridad individual"], 3, "Derechos y garantías", "intermedia",
  "El recurso de amparo protege a quien es detenido o amenazado en su libertad de forma ilegal o arbitraria.", lambda: True),
 ("¿Cuál es la función principal del Poder Judicial?", ["Resolver conflictos aplicando la ley","Dictar las leyes","Administrar el Estado","Fiscalizar al Gobierno"], 0, "Organización del Estado", "básica",
  "Los tribunales conocen y resuelven conflictos aplicando las leyes. Dictar leyes corresponde al Congreso, con participación del Presidente.", lambda: True),
 ("¿Qué significa que los derechos humanos sean universales?", ["Que solo rigen en algunos países","Que pertenecen a todas las personas, sin distinción","Que pueden venderse o cederse","Que los otorga cada gobierno"], 1, "Derechos humanos", "básica",
  "Los derechos humanos corresponden a todas las personas por el solo hecho de serlo, sin distinción de origen, sexo, religión u otra condición.", lambda: True),
 ("¿Qué caracteriza a una democracia representativa?", ["Las decisiones las toma un solo líder","El poder se hereda en una familia","La ciudadanía elige a representantes que toman decisiones en su nombre","No existen elecciones periódicas"], 2, "Democracia", "básica",
  "En una democracia representativa, los ciudadanos eligen mediante votaciones periódicas a autoridades que gobiernan y legislan en su nombre.", lambda: True),
 ("¿Cuál es una función de la Contraloría General de la República?", ["Dictar sentencias penales","Elegir al Presidente","Redactar las leyes","Controlar la legalidad de los actos de la administración del Estado"], 3, "Organización del Estado", "intermedia",
  "La Contraloría controla que los actos de la administración se ajusten a la ley y fiscaliza el uso de los recursos públicos.", lambda: True),
 ("Una vez aprobado un proyecto de ley por el Congreso, ¿quién lo promulga?", ["El Presidente de la República","El Senado","La Corte Suprema","La Contraloría"], 0, "Formación de la ley", "intermedia",
  "El Presidente de la República promulga la ley mediante un decreto, y luego se publica en el Diario Oficial.", lambda: True),
 ("¿Qué significa que exista un Estado de derecho?", ["Que el Gobierno puede actuar sin límites","Que todas las personas, incluidas las autoridades, están sometidas a la ley","Que solo los ciudadanos deben respetar la ley","Que las leyes cambian según cada gobierno"], 1, "Democracia", "intermedia",
  "En un Estado de derecho, el poder se ejerce dentro de la ley, y gobernantes y gobernados deben respetarla por igual.", lambda: True),
]

ECO = [
 ("Si el precio de un bien aumenta y todo lo demás se mantiene, ¿qué ocurre con la cantidad demandada?", ["Aumenta","No cambia","Disminuye","Se duplica"], 2, "Oferta y demanda", "básica",
  "Según la ley de la demanda, a mayor precio, menor cantidad demandada, si los demás factores no cambian.", lambda: True),
 ("¿Qué es la inflación?", ["Una baja generalizada de los precios","El aumento del desempleo","El crecimiento de la producción","Un aumento sostenido y generalizado de los precios"], 3, "Macroeconomía", "básica",
  "La inflación es el alza sostenida y generalizada del nivel de precios, que reduce el poder de compra del dinero.", lambda: True),
 ("Si el índice de precios al consumidor (IPC) sube de 100 a 104 en un año, ¿cuál fue la inflación de ese año?", ["4 %","104 %","0,4 %","40 %"], 0, "Macroeconomía", "intermedia",
  "Inflación = $\\frac{104 - 100}{100} \\cdot 100 = 4$ %.", lambda: isclose((104 - 100) / 100 * 100, 4)),
 ("¿Qué es el costo de oportunidad?", ["El precio más bajo de un producto","El valor de la mejor alternativa a la que se renuncia al elegir","El costo de producir una unidad adicional","El dinero ahorrado en un año"], 1, "Conceptos económicos", "intermedia",
  "Toda elección implica renunciar a algo: el costo de oportunidad es el valor de la mejor alternativa no elegida.", lambda: True),
 ("Si sube el precio del té, ¿qué se espera que ocurra con la demanda de café, considerando que son bienes sustitutos?", ["Disminuya","No cambie","Aumente","Desaparezca"], 2, "Oferta y demanda", "intermedia",
  "Los bienes sustitutos satisfacen la misma necesidad: si el té se encarece, parte de los consumidores se cambia al café y su demanda aumenta.", lambda: True),
 ("En una comuna, la fuerza de trabajo es de 200 personas y 16 están desocupadas. ¿Cuál es la tasa de desempleo?", ["16 %","4 %","12,5 %","8 %"], 3, "Mercado laboral", "intermedia",
  "Tasa de desempleo = $\\frac{16}{200} \\cdot 100 = 8$ %.", lambda: isclose(16 / 200 * 100, 8)),
 ("¿Qué mide el producto interno bruto (PIB)?", ["El valor de los bienes y servicios finales producidos en un país en un período","El dinero que tiene el Banco Central","La cantidad de exportaciones de un país","El total de impuestos recaudados"], 0, "Macroeconomía", "intermedia",
  "El PIB es el valor de mercado de todos los bienes y servicios finales producidos dentro de un país durante un período.", lambda: True),
 ("¿Cuál es el problema económico fundamental?", ["Que existe demasiado dinero","La escasez: necesidades ilimitadas frente a recursos limitados","Que los precios siempre bajan","Que no existen empresas"], 1, "Conceptos económicos", "básica",
  "La economía estudia cómo asignar recursos escasos para satisfacer necesidades que son múltiples e ilimitadas.", lambda: True),
 ("¿Cuál es uno de los objetivos principales del Banco Central de Chile?", ["Cobrar los impuestos","Fijar los sueldos de los trabajadores","Velar por la estabilidad de la moneda, controlando la inflación","Administrar las empresas del Estado"], 2, "Instituciones económicas", "intermedia",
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
 ("¿Qué organización internacional se creó en 1945 para mantener la paz y la seguridad entre los países?", ["La Organización de las Naciones Unidas (ONU)","La Unión Europea","La OTAN","La Sociedad de las Naciones"], 0, "Siglo XX", "intermedia",
  "La ONU se fundó en 1945, tras la Segunda Guerra Mundial. La Sociedad de las Naciones fue su antecesora, creada después de la Primera.", lambda: True),
]
CIU += [
 ("¿Qué es un plebiscito?", ["Una reunión del gabinete","Una votación en que la ciudadanía aprueba o rechaza una propuesta","Un juicio político","Un tipo de impuesto"], 1, "Participación ciudadana", "básica",
  "En un plebiscito, los ciudadanos votan para aprobar o rechazar una decisión o propuesta concreta.", lambda: True),
 ("¿Cuál es una función de los partidos políticos en democracia?", ["Dictar sentencias judiciales","Administrar el Banco Central","Agrupar a personas con ideas comunes para participar en la vida política","Reemplazar a las elecciones"], 2, "Participación ciudadana", "básica",
  "Los partidos reúnen a ciudadanos con ideas afines, proponen programas y presentan candidatos a las elecciones.", lambda: True),
 ("¿Qué es la Convención sobre los Derechos del Niño?", ["Una ley chilena sobre educación","Un reglamento escolar","Un acuerdo entre colegios","Un tratado internacional de la ONU que reconoce derechos a niños, niñas y adolescentes"], 3, "Derechos humanos", "intermedia",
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
 ("¿Cuándo un país tiene superávit en su balanza comercial?", ["Cuando importa más de lo que exporta","Cuando no tiene comercio exterior","Cuando sus exportaciones superan a sus importaciones","Cuando sube la inflación"], 2, "Comercio internacional", "intermedia",
  "Hay superávit comercial cuando el valor de lo que el país vende al exterior es mayor que el de lo que compra.", lambda: True),
]

HIS += [
 ("¿Quién ejerció como Director Supremo de Chile entre 1817 y 1823?", ["Bernardo O'Higgins","José Miguel Carrera","Diego Portales","Manuel Rodríguez"], 0, "Independencia de Chile", "básica",
  "Bernardo O'Higgins fue Director Supremo desde 1817 hasta su abdicación en 1823.", lambda: True),
 ("¿En qué año ocurrió la Revolución Rusa?", ["1789","1848","1945","1917"], 3, "Siglo XX", "básica",
  "La Revolución Rusa ocurrió en 1917 y llevó a la formación de la Unión Soviética.", lambda: True),
 ("¿Cuál era la capital del Imperio inca?", ["Lima","Quito","Cusco","Tenochtitlan"], 2, "Pueblos originarios de América", "básica",
  "Cusco fue la capital del Tawantinsuyu. Tenochtitlan fue la capital mexica.", lambda: True),
 ("¿Qué caracterizó al feudalismo en la Europa medieval?", ["El comercio global y la industria","Las relaciones entre señores y vasallos basadas en la tierra","El voto universal","La separación de poderes"], 1, "Edad Media", "intermedia",
  "El feudalismo se basó en vínculos de fidelidad: el señor entregaba tierras y protección, y el vasallo le debía servicios.", lambda: True),
 ("¿En qué año se abolió completamente la esclavitud en Chile?", ["1810","1823","1891","1925"], 1, "Chile en el siglo XIX", "intermedia",
  "Chile abolió la esclavitud en 1823. En 1811 ya se había dictado la «libertad de vientres».", lambda: True),
]
CIU += [
 ("¿Qué es la Constitución Política de un país?", ["Un reglamento municipal","La ley fundamental que organiza el Estado y reconoce derechos","Un tratado entre empresas","Un programa de gobierno"], 1, "Organización del Estado", "básica",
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
 ("¿Qué representa la tasa de interés en un crédito?", ["El costo de pedir dinero prestado","El precio de un bien","El sueldo mínimo","El valor del dólar"], 0, "Finanzas personales", "intermedia",
  "La tasa de interés es el precio del dinero: lo que se paga, en porcentaje, por usar dinero ajeno durante un tiempo.", lambda: True),
 ("¿Qué es un monopolio?", ["Un mercado con muchas empresas pequeñas","Un acuerdo entre países","Un mercado donde una sola empresa ofrece un bien sin sustitutos cercanos","Un tipo de impuesto"], 2, "Mercados", "intermedia",
  "En un monopolio hay un único oferente, lo que le da poder para influir en el precio.", lambda: True),
 ("¿Cuáles son los factores productivos clásicos?", ["Dinero, bancos y bolsa","Tierra, trabajo y capital","Exportaciones e importaciones","Precios, salarios e impuestos"], 1, "Conceptos económicos", "básica",
  "Para producir bienes y servicios se combinan recursos naturales (tierra), trabajo humano y capital (herramientas, maquinaria).", lambda: True),
]

def emit(items, prefix, topic):
    out = []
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
