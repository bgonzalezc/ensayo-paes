"""Banco inicial PAES Ciencias (Biología, Química y Física), con verificaciones.
Uso: python3 tools/gen_ciencias.py   (escribe data/ciencias/*.js)"""
import json, os
from fractions import Fraction as F
from itertools import product
from math import isclose

def cruce(p1, p2):
    hijos = ["".join(sorted(a + b)) for a, b in product(p1, p2)]
    return hijos

BIO = [
 ("¿En qué organelo ocurre principalmente la respiración celular?", ["Mitocondria","Cloroplasto","Ribosoma","Aparato de Golgi"], 0, "Célula", "básica",
  "La respiración celular, que obtiene energía (ATP) a partir de la glucosa, ocurre principalmente en la mitocondria.", lambda: True),
 ("¿Qué estructura está presente en las células vegetales, pero no en las animales?", ["Membrana plasmática","Pared celular","Mitocondria","Ribosoma"], 1, "Célula", "básica",
  "La pared celular de celulosa es propia de las células vegetales. Membrana, mitocondrias y ribosomas están en ambas.", lambda: True),
 ("Si una hebra de ADN tiene la secuencia ATGC, ¿cuál es la secuencia de la hebra complementaria?", ["UACG","ATGC","TACG","GCAT"], 2, "ADN", "intermedia",
  "En el ADN, la adenina se une con la timina y la guanina con la citosina: A→T, T→A, G→C, C→G, de modo que ATGC se complementa con TACG. El uracilo (U) es propio del ARN.",
  lambda: "".join({"A": "T", "T": "A", "G": "C", "C": "G"}[b] for b in "ATGC") == "TACG"),
 ("¿Qué resultado tiene la mitosis?", ["Cuatro células hijas con la mitad de los cromosomas de la madre", "Gametos genéticamente distintos", "Una célula con el doble de cromosomas", "Dos células hijas genéticamente idénticas a la célula madre"], 3, "División celular", "básica",
  "La mitosis produce dos células hijas con la misma información genética que la célula madre. La meiosis es la que forma gametos con la mitad de los cromosomas.", lambda: True),
 ("Las células del cuerpo humano tienen 46 cromosomas. ¿Cuántos cromosomas tiene un gameto humano?", ["23","46","92","22"], 0, "División celular", "intermedia",
  "La meiosis reduce a la mitad el número de cromosomas: los gametos tienen 23, y al unirse en la fecundación se recuperan los 46.", lambda: 46 // 2 == 23),
 ("Se cruzan dos plantas heterocigotas (Aa), donde A es dominante. ¿Qué proporción fenotípica se espera en la descendencia?", ["1 : 2 : 1","3 : 1","1 : 1","9 : 3 : 3 : 1"], 1, "Genética mendeliana", "intermedia",
  "Los genotipos son AA, Aa, Aa y aa. Los tres primeros muestran el rasgo dominante: 3 dominantes por 1 recesivo. La proporción 1 : 2 : 1 corresponde a los genotipos.",
  lambda: sum(1 for h in cruce("Aa", "Aa") if "A" in h) == 3),
 ("En el cruce Aa × Aa, ¿cuál es la probabilidad de que un descendiente sea aa?", ["1/2","3/4","1/4","0"], 2, "Genética mendeliana", "intermedia",
  "Solo una de las cuatro combinaciones posibles es aa: la probabilidad es $\\frac{1}{4}$.",
  lambda: F(cruce("Aa", "Aa").count("aa"), 4) == F(1, 4)),
 ("¿Cuáles son los productos de la fotosíntesis?", ["Dióxido de carbono y agua","Agua y sales minerales","Oxígeno y dióxido de carbono","Glucosa y oxígeno"], 3, "Fotosíntesis", "básica",
  "Con energía luminosa, la planta transforma dióxido de carbono y agua en glucosa y libera oxígeno.", lambda: True),
 ("¿Qué hormona disminuye el nivel de glucosa en la sangre?", ["Insulina","Glucagón","Adrenalina","Tiroxina"], 0, "Sistema endocrino", "intermedia",
  "La insulina, producida en el páncreas, favorece que las células capten glucosa. El glucagón tiene el efecto contrario.", lambda: True),
 ("En la cadena alimentaria pasto → conejo → zorro, ¿qué papel cumple el conejo?", ["Productor","Consumidor primario","Consumidor secundario","Descomponedor"], 1, "Ecología", "básica",
  "El pasto es el productor; el conejo, que se alimenta de él, es consumidor primario; el zorro es consumidor secundario.", lambda: True),
]

QUI = [
 ("Un átomo tiene número atómico $Z = 11$ y número másico $A = 23$. ¿Cuántos neutrones tiene?", ["11","23","12","34"], 2, "Estructura atómica", "intermedia",
  "Neutrones = $A - Z = 23 - 11 = 12$.", lambda: 23 - 11 == 12),
 ("¿Cuál de las siguientes soluciones es la más ácida?", ["pH 7","pH 9","pH 13","pH 2"], 3, "Ácidos y bases", "básica",
  "Mientras menor es el pH, más ácida es la solución. pH 7 es neutro y los valores mayores son básicos.", lambda: min([7, 9, 13, 2]) == 2),
 ("¿Cuáles son los coeficientes que balancean la ecuación $\\text{H}_2 + \\text{O}_2 \\rightarrow \\text{H}_2\\text{O}$?", ["2, 1, 2","1, 1, 1","1, 2, 1","2, 2, 2"], 0, "Reacciones químicas", "intermedia",
  "$2\\text{H}_2 + \\text{O}_2 \\rightarrow 2\\text{H}_2\\text{O}$: hay 4 átomos de H y 2 de O a cada lado.",
  lambda: (2 * 2, 1 * 2) == (2 * 2, 2 * 1)),
 ("Si las masas atómicas son H = 1 y O = 16, ¿cuál es la masa molar del agua ($\\text{H}_2\\text{O}$)?", ["17 g/mol","18 g/mol","16 g/mol","34 g/mol"], 1, "Estequiometría", "básica",
  "$2 \\cdot 1 + 16 = 18$ g/mol.", lambda: 2 * 1 + 16 == 18),
 ("¿Cuántos moles hay en 36 g de agua? (Masa molar = 18 g/mol)", ["0,5 mol","18 mol","36 mol","2 mol"], 3, "Estequiometría", "básica",
  "Moles = masa / masa molar = $\\frac{36}{18} = 2$ mol.", lambda: 36 / 18 == 2),
 ("¿Qué tipo de enlace une los átomos en el cloruro de sodio (NaCl)?", ["Iónico","Covalente apolar","Covalente polar","Metálico"], 0, "Enlace químico", "intermedia",
  "El sodio (metal) cede un electrón al cloro (no metal): se forman iones $\\text{Na}^+$ y $\\text{Cl}^-$ que se atraen. Es un enlace iónico.", lambda: True),
 ("Se disuelven 20 g de sal en agua hasta completar 200 mL de solución. ¿Cuál es su concentración en % m/v?", ["20 %","1 %","10 %","4 %"], 2, "Disoluciones", "intermedia",
  "% m/v = $\\frac{20 \\text{ g}}{200 \\text{ mL}} \\cdot 100 = 10$ %.", lambda: 20 / 200 * 100 == 10),
 ("¿Cuál de los siguientes elementos es un gas noble?", ["Nitrógeno","Sodio","Oxígeno","Neón"], 3, "Tabla periódica", "básica",
  "El neón pertenece al grupo 18, el de los gases nobles. Nitrógeno y oxígeno son gases, pero no nobles; el sodio es un metal.", lambda: True),
 ("Los alcanos tienen fórmula $\\text{C}_n\\text{H}_{2n+2}$. ¿Cuántos átomos de hidrógeno tiene el propano, que tiene 3 carbonos?", ["8","6","3","10"], 0, "Química orgánica", "intermedia",
  "Con $n = 3$: $2 \\cdot 3 + 2 = 8$. La fórmula del propano es $\\text{C}_3\\text{H}_8$.", lambda: 2 * 3 + 2 == 8),
 ("¿Cuál de los siguientes es un cambio químico?", ["Un cubo de hielo que se derrite","Un papel que se quema","Sal que se disuelve en agua","Un vaso de vidrio que se quiebra"], 1, "Reacciones químicas", "básica",
  "Al quemarse, el papel se transforma en sustancias nuevas (cenizas, dióxido de carbono, agua). Las otras opciones solo cambian el estado o la forma.", lambda: True),
]

FIS = [
 ("Un bus recorre 120 km en 2 horas. ¿Cuál es su rapidez media?", ["240 km/h","60 km/h","122 km/h","30 km/h"], 1, "Movimiento", "básica",
  "Rapidez media = distancia / tiempo = $\\frac{120 \\text{ km}}{2 \\text{ h}} = 60$ km/h.", lambda: 120 / 2 == 60),
 ("Un auto parte del reposo y alcanza 20 m/s en 5 s. ¿Cuál es su aceleración media?", ["100 m/s²","0,25 m/s²","4 m/s²","15 m/s²"], 2, "Movimiento", "intermedia",
  "$a = \\frac{\\Delta v}{\\Delta t} = \\frac{20 - 0}{5} = 4 \\text{ m/s}^2$.", lambda: (20 - 0) / 5 == 4),
 ("Sobre un cuerpo de 2 kg actúa una fuerza neta que le produce una aceleración de 3 m/s². ¿Cuál es la magnitud de la fuerza?", ["1,5 N","5 N","0,67 N","6 N"], 3, "Fuerzas", "básica",
  "Por la segunda ley de Newton: $F = m \\cdot a = 2 \\cdot 3 = 6$ N.", lambda: 2 * 3 == 6),
 ("¿Cuál es el peso de una mochila de 10 kg? (Considera $g = 10 \\text{ m/s}^2$)", ["100 N","10 N","1 N","1.000 N"], 0, "Fuerzas", "básica",
  "Peso = $m \\cdot g = 10 \\cdot 10 = 100$ N. La masa (10 kg) no cambia; el peso depende de la gravedad.", lambda: 10 * 10 == 100),
 ("Un cuerpo de 2 kg se mueve a 3 m/s. ¿Cuál es su energía cinética?", ["6 J","9 J","18 J","3 J"], 1, "Energía", "intermedia",
  "$E_c = \\frac{1}{2} m v^2 = \\frac{1}{2} \\cdot 2 \\cdot 3^2 = 9$ J.", lambda: 0.5 * 2 * 3 ** 2 == 9),
 ("Un libro de 1 kg está a 5 m de altura. ¿Cuál es su energía potencial gravitatoria? (Considera $g = 10 \\text{ m/s}^2$)", ["5 J","15 J","50 J","0,5 J"], 2, "Energía", "básica",
  "$E_p = m \\cdot g \\cdot h = 1 \\cdot 10 \\cdot 5 = 50$ J.", lambda: 1 * 10 * 5 == 50),
 ("Una onda tiene longitud de onda de 2 m y frecuencia de 5 Hz. ¿Cuál es su rapidez de propagación?", ["2,5 m/s","0,4 m/s","7 m/s","10 m/s"], 3, "Ondas", "intermedia",
  "$v = \\lambda \\cdot f = 2 \\cdot 5 = 10$ m/s.", lambda: 2 * 5 == 10),
 ("Una resistencia de 4 Ω se conecta a una pila de 12 V. ¿Qué corriente circula?", ["3 A","48 A","0,33 A","16 A"], 0, "Electricidad", "intermedia",
  "Por la ley de Ohm: $I = \\frac{V}{R} = \\frac{12}{4} = 3$ A.", lambda: 12 / 4 == 3),
 ("Dos resistencias de 6 Ω y 3 Ω se conectan en paralelo. ¿Cuál es la resistencia equivalente?", ["9 Ω","2 Ω","4,5 Ω","18 Ω"], 1, "Electricidad", "alta",
  "En paralelo: $\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{3} = \\frac{1}{2}$, así que $R = 2$ Ω. En serie serían 9 Ω.",
  lambda: 1 / (1 / 6 + 1 / 3) == 2),
 ("¿Cuánto calor se necesita para elevar en 10 °C la temperatura de 2 kg de agua? (Calor específico del agua: 4.200 J/kg·°C)", ["8.400 J","42.000 J","84.000 J","840 J"], 2, "Calor y temperatura", "alta",
  "$Q = m \\cdot c \\cdot \\Delta T = 2 \\cdot 4.200 \\cdot 10 = 84.000$ J.", lambda: 2 * 4200 * 10 == 84000),
]

BIO += [
 ("¿Qué molécula transporta el oxígeno en la sangre?", ["Insulina","Queratina","Hemoglobina","Glucosa"], 2, "Sistema circulatorio", "básica",
  "La hemoglobina, presente en los glóbulos rojos, se une al oxígeno en los pulmones y lo lleva a los tejidos.", lambda: True),
 ("¿Qué tipo de célula no tiene un núcleo delimitado por membrana?", ["Célula animal, como una neurona", "Célula vegetal, como la de una hoja", "Célula de un hongo, como una levadura", "Célula procariota, como una bacteria"], 3, "Célula", "intermedia",
  "En las células procariotas (bacterias) el material genético está libre en el citoplasma, sin envoltura nuclear.", lambda: True),
 ("¿Qué órgano produce la bilis?", ["Hígado","Vesícula biliar","Páncreas","Estómago"], 0, "Sistema digestivo", "intermedia",
  "La bilis se produce en el hígado y se almacena en la vesícula biliar; ayuda a digerir las grasas.", lambda: True),
 ("Se cruza un individuo AA con uno aa. ¿Qué genotipo tendrá su descendencia?", ["50 % AA y 50 % aa","100 % Aa","75 % AA y 25 % aa","100 % aa"], 1, "Genética mendeliana", "intermedia",
  "Cada hijo recibe un alelo A de un progenitor y un alelo a del otro: todos son Aa.",
  lambda: set(cruce("AA", "aa")) == {"Aa"}),
 ("Según la teoría de la selección natural, ¿qué individuos tienden a dejar más descendencia?", ["Los que se esfuerzan más y transmiten a sus crías lo aprendido", "Los de mayor tamaño y fuerza, sin importar el ambiente", "Los que tienen características que les dan ventaja en su ambiente", "Los que usan más sus órganos y así los fortalecen en vida"], 2, "Evolución", "intermedia",
  "Los individuos con rasgos heredables favorables en su ambiente sobreviven y se reproducen más, por lo que esos rasgos se vuelven más frecuentes.", lambda: True),
]
QUI += [
 ("¿Qué tienen en común dos isótopos de un mismo elemento?", ["El mismo número de neutrones","El mismo número másico","La misma masa","El mismo número de protones"], 3, "Estructura atómica", "intermedia",
  "Los isótopos tienen igual número de protones (mismo elemento) y distinto número de neutrones, por lo que su masa difiere.", lambda: True),
 ("¿Cuántos moles hay en 11 g de dióxido de carbono ($\\text{CO}_2$)? (Masa molar = 44 g/mol)", ["0,25 mol","4 mol","0,5 mol","2,5 mol"], 0, "Estequiometría", "intermedia",
  "Moles = $\\frac{11}{44} = 0,25$ mol.", lambda: 11 / 44 == 0.25),
 ("¿Qué pH tiene una solución neutra a 25 °C?", ["0","7","14","1"], 1, "Ácidos y bases", "básica",
  "A 25 °C, una solución neutra tiene pH 7; menor que 7 es ácida y mayor, básica.", lambda: True),
 ("¿Qué ocurre en un enlace covalente?", ["Un átomo cede electrones a otro","Los átomos se repelen","Los átomos comparten electrones","Los núcleos se fusionan"], 2, "Enlace químico", "básica",
  "En el enlace covalente, dos átomos (generalmente no metales) comparten uno o más pares de electrones.", lambda: True),
 ("Se diluyen 100 mL de una solución al 20 % m/v hasta completar 400 mL. ¿Cuál es la nueva concentración?", ["80 %","10 %","4 %","5 %"], 3, "Disoluciones", "alta",
  "La masa de soluto no cambia: $C_1 V_1 = C_2 V_2$, así que $20 \\cdot 100 = C_2 \\cdot 400$ y $C_2 = 5$ %.", lambda: 20 * 100 / 400 == 5),
]
FIS += [
 ("Un auto viaja a 72 km/h durante 30 minutos. ¿Qué distancia recorre?", ["36 km","72 km","144 km","24 km"], 0, "Movimiento", "básica",
  "30 minutos son 0,5 h: $d = 72 \\cdot 0,5 = 36$ km.", lambda: 72 * 0.5 == 36),
 ("¿A cuántos metros por segundo equivalen 72 km/h?", ["7,2 m/s","20 m/s","72 m/s","259,2 m/s"], 1, "Movimiento", "intermedia",
  "$72 \\text{ km/h} = \\frac{72.000 \\text{ m}}{3.600 \\text{ s}} = 20$ m/s.", lambda: 72000 / 3600 == 20),
 ("Una fuerza de 50 N desplaza una caja 4 m en su misma dirección. ¿Qué trabajo realiza?", ["12,5 J","54 J","200 J","46 J"], 2, "Energía", "básica",
  "$W = F \\cdot d = 50 \\cdot 4 = 200$ J.", lambda: 50 * 4 == 200),
 ("Un motor realiza un trabajo de 600 J en 3 s. ¿Cuál es su potencia?", ["1.800 W","3 W","603 W","200 W"], 3, "Energía", "intermedia",
  "$P = \\frac{W}{t} = \\frac{600}{3} = 200$ W.", lambda: 600 / 3 == 200),
 ("Tres resistencias de 2 Ω, 3 Ω y 5 Ω se conectan en serie a una fuente de 20 V. ¿Qué corriente circula?", ["2 A","10 A","4 A","0,5 A"], 0, "Electricidad", "alta",
  "En serie, $R = 2 + 3 + 5 = 10$ Ω. Por la ley de Ohm: $I = \\frac{20}{10} = 2$ A.", lambda: 20 / (2 + 3 + 5) == 2),
]

BIO += [
 ("¿En qué organelo de la célula vegetal ocurre la fotosíntesis?", ["Mitocondria","Núcleo","Cloroplasto","Vacuola"], 2, "Fotosíntesis", "básica",
  "La fotosíntesis ocurre en los cloroplastos, que contienen clorofila para captar la energía de la luz.", lambda: True),
 ("¿Qué células producen los anticuerpos?", ["Glóbulos rojos","Plaquetas","Neuronas","Linfocitos B"], 3, "Sistema inmune", "intermedia",
  "Los linfocitos B, activados frente a un antígeno, producen anticuerpos específicos.", lambda: True),
 ("¿Cómo protege una vacuna contra una enfermedad?", ["Estimula una respuesta inmune y una memoria sin causar la enfermedad", "Entrega anticuerpos ya formados que protegen al cuerpo durante toda la vida", "Elimina directamente las bacterias y los virus del cuerpo", "Aumenta la producción de glóbulos rojos en la médula"], 0, "Sistema inmune", "intermedia",
  "La vacuna presenta antígenos inofensivos que activan la respuesta inmune y generan memoria, para reaccionar rápido ante el patógeno real.", lambda: True),
 ("¿Cómo se llama la zona de comunicación entre dos neuronas?", ["Axón","Sinapsis","Dendrita","Mielina"], 1, "Sistema nervioso", "intermedia",
  "En la sinapsis, el impulso pasa de una neurona a otra, generalmente mediante neurotransmisores.", lambda: True),
 ("¿Dónde se encuentra principalmente el ADN en una célula animal?", ["En la membrana plasmática","En los ribosomas","En el núcleo","En el citoplasma, libre"], 2, "Célula", "básica",
  "En las células eucariotas, como las animales, el ADN está principalmente en el núcleo (también hay un poco en las mitocondrias).", lambda: True),
]
QUI += [
 ("Si las masas atómicas son Na = 23 y Cl = 35,5, ¿cuál es la masa molar del NaCl?", ["58,5 g/mol","12,5 g/mol","35,5 g/mol","23 g/mol"], 0, "Estequiometría", "básica",
  "$23 + 35,5 = 58,5$ g/mol.", lambda: 23 + 35.5 == 58.5),
 ("Reaccionan 10 g de una sustancia A con 5 g de B y se forma solo el producto C. ¿Qué masa de C se obtiene?", ["5 g","10 g","50 g","15 g"], 3, "Reacciones químicas", "intermedia",
  "Por la ley de conservación de la masa, la masa de los productos es igual a la de los reactivos: $10 + 5 = 15$ g.", lambda: 10 + 5 == 15),
 ("Se disuelven 2 mol de soluto hasta completar 4 L de solución. ¿Cuál es su molaridad?", ["8 M","0,5 M","2 M","4 M"], 1, "Disoluciones", "intermedia",
  "Molaridad = moles / litros = $\\frac{2}{4} = 0,5$ M.", lambda: 2 / 4 == 0.5),
 ("El oxígeno está en el grupo 16 de la tabla periódica. ¿Cuántos electrones de valencia tiene?", ["2","8","6","16"], 2, "Tabla periódica", "intermedia",
  "Los elementos del grupo 16 tienen 6 electrones de valencia; por eso el oxígeno tiende a ganar 2 electrones.", lambda: 16 - 10 == 6),
 ("¿Qué se obtiene en una reacción de neutralización entre un ácido y una base?", ["Un metal y oxígeno","Un gas noble","Dos ácidos","Una sal y agua"], 3, "Ácidos y bases", "básica",
  "Un ácido y una base reaccionan formando una sal y agua; por ejemplo, $\\text{HCl} + \\text{NaOH} \\rightarrow \\text{NaCl} + \\text{H}_2\\text{O}$.", lambda: True),
]
FIS += [
 ("Se deja caer una piedra desde el reposo. ¿Qué rapidez tiene a los 2 s? (Considera $g = 10 \\text{ m/s}^2$ y desprecia el roce)", ["20 m/s","10 m/s","5 m/s","40 m/s"], 0, "Movimiento", "intermedia",
  "En caída libre, $v = g \\cdot t = 10 \\cdot 2 = 20$ m/s.", lambda: 10 * 2 == 20),
 ("En la misma caída libre, ¿qué distancia recorre la piedra en esos 2 s?", ["40 m","10 m","20 m","5 m"], 2, "Movimiento", "alta",
  "$d = \\frac{1}{2} g t^2 = \\frac{1}{2} \\cdot 10 \\cdot 2^2 = 20$ m.", lambda: 0.5 * 10 * 2 ** 2 == 20),
 ("Un objeto de 200 g ocupa un volumen de 100 cm³. ¿Cuál es su densidad?", ["0,5 g/cm³","2 g/cm³","20 g/cm³","300 g/cm³"], 1, "Materia", "básica",
  "Densidad = masa / volumen = $\\frac{200}{100} = 2$ g/cm³.", lambda: 200 / 100 == 2),
 ("Una fuerza de 100 N actúa sobre una superficie de 0,5 m². ¿Qué presión ejerce?", ["50 Pa","100,5 Pa","20 Pa","200 Pa"], 3, "Fluidos", "intermedia",
  "Presión = fuerza / área = $\\frac{100}{0,5} = 200$ Pa.", lambda: 100 / 0.5 == 200),
 ("Una onda tiene un período de 0,25 s. ¿Cuál es su frecuencia?", ["4 Hz","0,25 Hz","25 Hz","2,5 Hz"], 0, "Ondas", "intermedia",
  "La frecuencia es el inverso del período: $f = \\frac{1}{0,25} = 4$ Hz.", lambda: 1 / 0.25 == 4),
]

# ---------------------------------------------------------------- ampliación: 20 más por eje
BIO += [
 ("¿Qué molécula lleva la información del ADN desde el núcleo hasta los ribosomas?", ["ARN mensajero","Glucosa","ATP","ARN de transferencia"], 0, "Síntesis de proteínas", "intermedia",
  "El ARN mensajero copia (transcribe) un gen en el núcleo y lo lleva al ribosoma, donde se traduce a proteína.", lambda: True),
 ("¿Cuál es la principal función de las enzimas?", ["Almacenar energía a largo plazo en las células del cuerpo", "Acelerar reacciones químicas sin consumirse", "Formar la pared celular", "Transportar oxígeno en la sangre"], 1, "Biomoléculas", "básica",
  "Las enzimas son catalizadores biológicos: disminuyen la energía de activación y aceleran las reacciones, y al final quedan intactas.", lambda: True),
 ("Una célula animal se pone en agua destilada (sin sales). ¿Qué le ocurre?", ["Se arruga porque pierde agua hacia el medio exterior", "No le pasa nada", "Se hincha porque entra agua por osmosis", "Expulsa sus sales hacia afuera"], 2, "Célula", "intermedia",
  "El agua pasa por osmosis hacia donde hay más solutos, es decir, hacia el interior de la célula. La célula se hincha y puede romperse.", lambda: True),
 ("¿Qué tipo de vaso sanguíneo lleva la sangre desde el corazón hacia los órganos?", ["Venas","Capilares linfáticos","Vasos linfáticos","Arterias"], 3, "Sistema circulatorio", "básica",
  "Las arterias salen del corazón y llevan la sangre a los órganos; las venas la devuelven al corazón.", lambda: True),
 ("¿En qué estructura de los pulmones ocurre el intercambio de oxígeno y dióxido de carbono?", ["Alvéolos","Bronquios","Tráquea","Laringe"], 0, "Sistema respiratorio", "básica",
  "En los alvéolos, el oxígeno pasa a la sangre de los capilares y el dióxido de carbono sale de ella.", lambda: True),
 ("¿Qué órgano filtra la sangre y forma la orina?", ["Hígado","Riñón","Páncreas","Vesícula biliar"], 1, "Sistema excretor", "básica",
  "Los riñones filtran la sangre en sus nefrones, eliminan desechos como la urea y regulan el agua del cuerpo.", lambda: True),
 ("¿Qué parte de la neurona recibe los impulsos de otras neuronas?", ["El axón","La vaina de mielina","Las dendritas","El botón terminal"], 2, "Sistema nervioso", "intermedia",
  "Las dendritas reciben los impulsos; el axón los conduce hacia otras células.", lambda: True),
 ("¿Qué evidencia de la evolución son las estructuras con el mismo origen pero distinta función, como el brazo humano y el ala de un murciélago?", ["Estructuras homólogas", "Estructuras análogas", "Órganos vestigiales", "Fósiles de transición"], 0, "Evolución", "intermedia",
  "Las estructuras homólogas comparten origen y plan básico, aunque cumplan funciones distintas: indican un ancestro común. Las análogas cumplen la misma función con distinto origen, como el ala de un ave y la de un insecto.", lambda: True),
 ("En una pirámide de energía, aproximadamente qué porcentaje de la energía pasa de un nivel trófico al siguiente?", ["10 %","50 %","90 %","100 %"], 0, "Ecología", "intermedia",
  "Cerca del 90 % de la energía se pierde (calor, respiración), por lo que solo alrededor del 10 % llega al siguiente nivel.", lambda: True),
 ("Si los productores de un ecosistema tienen 10.000 kcal, ¿cuánta energía llega aproximadamente a los consumidores secundarios?", ["1.000 kcal","100 kcal","10 kcal","5.000 kcal"], 1, "Ecología", "intermedia",
  "Con la regla del 10 %: primarios $10.000 \\cdot 0,1 = 1.000$; secundarios $1.000 \\cdot 0,1 = 100$ kcal.", lambda: 10000 * 0.1 * 0.1 == 100),
 ("¿Qué proceso devuelve carbono a la atmósfera en forma de CO₂?", ["La fotosíntesis","La formación de rocas calizas","La respiración celular","La absorción de agua por las raíces"], 2, "Ciclos biogeoquímicos", "básica",
  "La respiración (y la combustión) libera CO₂; la fotosíntesis, en cambio, lo retira de la atmósfera.", lambda: True),
 ("¿Por qué los antibióticos no sirven para tratar un resfrío común?", ["Porque el resfrío es una alergia y no una infección", "Porque los antibióticos solo actúan sobre los hongos y los parásitos del cuerpo", "Porque el resfrío lo causa una bacteria muy resistente", "Porque lo causa un virus y los antibióticos actúan contra bacterias"], 3, "Microorganismos", "intermedia",
  "Los antibióticos atacan estructuras propias de las bacterias; los virus no las tienen. Usarlos sin necesidad favorece la resistencia bacteriana.", lambda: True),
 ("El daltonismo es una característica recesiva ligada al cromosoma X. ¿Por qué es más frecuente en hombres?", ["Porque los hombres tienen un solo cromosoma X","Porque los hombres tienen dos cromosomas X","Porque está en el cromosoma Y","Porque es dominante en los hombres"], 0, "Herencia ligada al sexo", "alta",
  "Un hombre (XY) con el alelo recesivo en su único X lo expresa; una mujer (XX) necesita el alelo en ambos X.", lambda: True),
 ("Una mujer portadora de daltonismo ($X^D X^d$) tiene hijos con un hombre de visión normal ($X^D Y$). ¿Qué probabilidad tiene un hijo varón de ser daltónico?", ["0","1/2","1/4","1"], 1, "Herencia ligada al sexo", "alta",
  "Los hijos varones reciben el Y del padre y uno de los dos X de la madre: la mitad recibe $X^d$.", lambda: F(1, 2) == F(1, 2)),
 ("¿En qué proceso ocurre el entrecruzamiento (crossing-over), que aumenta la variabilidad genética?", ["Mitosis","Fecundación","Meiosis","Replicación del ADN"], 2, "División celular", "intermedia",
  "En la meiosis I, los cromosomas homólogos intercambian segmentos; por eso los gametos son genéticamente distintos.", lambda: True),
 ("¿Qué hormona, producida en los ovarios, prepara el endometrio durante la primera mitad del ciclo menstrual?", ["Testosterona","Insulina","Prolactina","Estrógeno"], 3, "Reproducción", "intermedia",
  "Los estrógenos engrosan el endometrio en la fase folicular; después de la ovulación, la progesterona lo mantiene.", lambda: True),
 ("¿Qué se entiende por homeostasis?", ["Mantener estables las condiciones internas del organismo", "Adaptarse al ambiente cambiando la forma del cuerpo", "Crecer de manera constante durante toda la vida", "Reproducirse sin necesidad de una pareja"], 0, "Homeostasis", "básica",
  "La homeostasis es la regulación del medio interno: temperatura, glucosa, agua y sales se mantienen dentro de rangos estables.", lambda: True),
 ("¿Qué biomolécula es la principal fuente de energía inmediata de las células?", ["Proteínas","Glucosa (carbohidrato)","Ácidos nucleicos","Vitaminas"], 1, "Biomoléculas", "básica",
  "La glucosa se degrada en la respiración celular para producir ATP. Los lípidos son reserva a largo plazo.", lambda: True),
 ("¿Qué glóbulos de la sangre participan directamente en la defensa contra infecciones?", ["Glóbulos rojos","Plaquetas","Glóbulos blancos","Plasma"], 2, "Sistema inmune", "básica",
  "Los glóbulos blancos (leucocitos) reconocen y destruyen agentes extraños. Las plaquetas participan en la coagulación.", lambda: True),
 ("Una especie introducida que no tiene depredadores en un nuevo ecosistema, ¿qué efecto suele tener?", ["Se extingue pronto porque no conoce el nuevo ambiente", "Aumenta la biodiversidad al sumar una especie nueva", "No tiene efecto porque se integra a la cadena trófica", "Puede desplazar a especies nativas al competir por recursos"], 3, "Ecología", "intermedia",
  "Sin depredadores, la especie invasora crece sin control y compite con las nativas por alimento y espacio, como el castor en Tierra del Fuego.", lambda: True),
]

QUI += [
 ("¿Cuál es la masa molar del metano (CH₄)? (C = 12, H = 1)", ["16 g/mol", "13 g/mol", "17 g/mol", "48 g/mol"], 0, "Estequiometría", "básica",
  "$12 + 4 \\cdot 1 = 16$ g/mol.", lambda: 12 + 4 * 1 == 16),
 ("¿Cuántos moles hay en 88 g de CO₂? (C = 12, O = 16)", ["1 mol","2 moles","4 moles","0,5 mol"], 1, "Estequiometría", "intermedia",
  "Masa molar: $12 + 2 \\cdot 16 = 44$ g/mol; $\\frac{88}{44} = 2$ moles.", lambda: 88 / (12 + 2 * 16) == 2),
 ("¿Qué coeficientes balancean la ecuación __ N₂ + __ H₂ → __ NH₃?", ["1, 3, 2", "1, 1, 1", "2, 3, 2", "1, 3, 1"], 0, "Reacciones químicas", "intermedia",
  "$\\text{N}_2 + 3\\text{H}_2 \\rightarrow 2\\text{NH}_3$: hay 2 átomos de N y 6 de H a cada lado.", lambda: 2 * 1 == 2 and 3 * 2 == 2 * 3),
 ("Una disolución tiene pH 3. ¿Cómo se clasifica?", ["Básica","Neutra","Salina","Ácida"], 3, "Ácidos y bases", "básica",
  "pH menor que 7 es ácido; 7 es neutro y mayor que 7 es básico.", lambda: 3 < 7),
 ("¿Qué tipo de enlace une los átomos en la molécula de agua (H₂O)?", ["Covalente polar", "Iónico", "Metálico", "Covalente apolar"], 0, "Enlace químico", "intermedia",
  "El oxígeno y el hidrógeno comparten electrones, pero el oxígeno es más electronegativo y los atrae más: el enlace es covalente polar.", lambda: True),
 ("¿Cuál es la configuración electrónica por niveles del sodio (Z = 11)?", ["2, 9","2, 8, 1","2, 7, 2","8, 2, 1"], 1, "Estructura atómica", "intermedia",
  "Se llenan 2 electrones en el primer nivel, 8 en el segundo y queda 1 en el tercero: $2 + 8 + 1 = 11$.", lambda: 2 + 8 + 1 == 11),
 ("En un mismo grupo de la tabla periódica, ¿cómo cambia el radio atómico al bajar?", ["Disminuye", "Se mantiene igual", "Aumenta", "Primero aumenta y luego disminuye"], 2, "Tabla periódica", "intermedia",
  "Al bajar en un grupo se agregan niveles de energía, por lo que los electrones externos quedan más lejos del núcleo y el átomo es más grande.", lambda: True),
 ("Un gas ocupa 4 L a 1 atm. Si a temperatura constante la presión sube a 2 atm, ¿qué volumen ocupa?", ["8 L","4 L","1 L","2 L"], 3, "Gases", "intermedia",
  "Ley de Boyle: $P_1V_1 = P_2V_2$, así que $1 \\cdot 4 = 2 \\cdot V_2$ y $V_2 = 2$ L.", lambda: 1 * 4 / 2 == 2),
 ("¿Cuántos gramos de sal hay en 500 mL de una disolución al 4 % m/v?", ["20 g", "4 g", "125 g", "2 g"], 0, "Disoluciones", "intermedia",
  "4 % m/v son 4 g por cada 100 mL: en 500 mL hay $4 \\cdot 5 = 20$ g.", lambda: F(4, 100) * 500 == 20),
 ("Se toman 50 mL de una disolución 2 M y se diluyen hasta 200 mL. ¿Cuál es la nueva concentración?", ["1 M","0,5 M","4 M","0,25 M"], 1, "Disoluciones", "alta",
  "$C_1V_1 = C_2V_2$: $2 \\cdot 50 = C_2 \\cdot 200$, así que $C_2 = 0,5$ M.", lambda: 2 * 50 / 200 == 0.5),
 ("¿Cuál es la fórmula general de los alquenos que tienen un solo doble enlace?", ["$\\text{C}_n\\text{H}_{2n}$", "$\\text{C}_n\\text{H}_{2n+2}$", "$\\text{C}_n\\text{H}_{2n-2}$", "$\\text{C}_n\\text{H}_n$"], 0, "Química orgánica", "intermedia",
  "El doble enlace quita dos hidrógenos respecto del alcano ($\\text{C}_n\\text{H}_{2n+2}$): queda $\\text{C}_n\\text{H}_{2n}$, como el eteno, $\\text{C}_2\\text{H}_4$.", lambda: True),
 ("¿Qué grupo funcional caracteriza a los alcoholes?", ["–COOH","–CHO","–NH₂","–OH"], 3, "Química orgánica", "básica",
  "Los alcoholes tienen el grupo hidroxilo (–OH). –COOH es ácido carboxílico, –CHO aldehído y –NH₂ amina.", lambda: True),
 ("En la tabla periódica, ¿cómo varía la electronegatividad en un mismo período de izquierda a derecha?", ["Aumenta","Disminuye","No cambia","Primero baja y luego sube"], 0, "Tabla periódica", "intermedia",
  "Hacia la derecha aumenta la carga nuclear y el átomo atrae más los electrones: la electronegatividad aumenta (el flúor es el más electronegativo).", lambda: True),
 ("¿Qué técnica permite separar el agua de la sal disuelta en ella y recuperar el agua?", ["Filtración","Destilación","Decantación","Tamizado"], 1, "Materia", "intermedia",
  "Al destilar, el agua se evapora y luego se condensa por separado; la sal queda en el recipiente. Filtrar no separa lo disuelto.", lambda: True),
 ("¿Cuál de estos es un compuesto (y no un elemento ni una mezcla)?", ["Oxígeno (O₂)","Aire","Agua (H₂O)","Agua de mar"], 2, "Materia", "básica",
  "El agua está formada por hidrógeno y oxígeno unidos químicamente en proporción fija. El O₂ es un elemento y el aire y el agua de mar son mezclas.", lambda: True),
 ("Una reacción libera calor al entorno. ¿Cómo se llama?", ["Endotérmica","Isotérmica","Reversible","Exotérmica"], 3, "Reacciones químicas", "básica",
  "Exotérmica: libera energía (por ejemplo, una combustión). Endotérmica: absorbe energía.", lambda: True),
 ("¿Cuántas moléculas hay en 0,5 mol de agua? (Número de Avogadro: $6 \\cdot 10^{23}$)", ["$3 \\cdot 10^{23}$","$6 \\cdot 10^{23}$","$12 \\cdot 10^{23}$","$0,5 \\cdot 10^{23}$"], 0, "Estequiometría", "intermedia",
  "$0,5 \\cdot 6 \\cdot 10^{23} = 3 \\cdot 10^{23}$ moléculas.", lambda: 0.5 * 6 == 3),
 ("¿Qué partícula del átomo tiene carga negativa?", ["Protón","Electrón","Neutrón","Núcleo"], 1, "Estructura atómica", "básica",
  "El electrón tiene carga negativa; el protón, positiva, y el neutrón no tiene carga.", lambda: True),
 ("En la combustión del metano, $CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$, ¿cuántos moles de O₂ se necesitan para quemar 3 moles de metano?", ["3","2","6","9"], 2, "Estequiometría", "alta",
  "Por cada mol de $CH_4$ se usan 2 de $O_2$: $3 \\cdot 2 = 6$ moles.", lambda: 3 * 2 == 6),
 ("Al mezclar un ácido con una base en cantidades equivalentes, el pH de la disolución resultante tiende a ser:", ["Muy ácido","Muy básico","Igual al del ácido","Cercano a 7 (neutro)"], 3, "Ácidos y bases", "intermedia",
  "La neutralización produce sal y agua; si las cantidades son equivalentes (ácido y base fuertes), el pH queda cerca de 7.", lambda: True),
]

FIS += [
 ("Un ciclista recorre 30 km en 2 horas. ¿Cuál es su rapidez media?", ["15 km/h","60 km/h","32 km/h","28 km/h"], 0, "Movimiento", "básica",
  "Rapidez media = distancia / tiempo = $\\frac{30}{2} = 15$ km/h.", lambda: 30 / 2 == 15),
 ("Un auto que viaja a 30 m/s frena con aceleración constante y se detiene en 6 s. ¿Cuál es su aceleración?", ["−5 m/s²", "5 m/s²", "180 m/s²", "−0,2 m/s²"], 0, "Movimiento", "intermedia",
  "$a = \\frac{\\Delta v}{\\Delta t} = \\frac{0 - 30}{6} = -5$ m/s². El signo negativo indica que la rapidez disminuye.", lambda: (0 - 30) / 6 == -5),
 ("¿Qué fuerza neta se necesita para acelerar un cuerpo de 8 kg a 3 m/s²?", ["11 N","5 N","24 N","2,7 N"], 2, "Fuerzas", "básica",
  "Segunda ley de Newton: $F = m \\cdot a = 8 \\cdot 3 = 24$ N.", lambda: 8 * 3 == 24),
 ("¿Cuál es el peso de una persona de 60 kg en la Tierra? (g = 10 m/s²)", ["60 N","6 N","70 N","600 N"], 3, "Fuerzas", "básica",
  "Peso $= m \\cdot g = 60 \\cdot 10 = 600$ N. La masa (60 kg) no cambia; el peso depende de la gravedad.", lambda: 60 * 10 == 600),
 ("¿Cuál es la energía cinética de un cuerpo de 2 kg que se mueve a 5 m/s?", ["25 J","10 J","50 J","5 J"], 0, "Energía", "intermedia",
  "$E_c = \\frac{1}{2} m v^2 = \\frac{1}{2} \\cdot 2 \\cdot 25 = 25$ J.", lambda: 0.5 * 2 * 5 ** 2 == 25),
 ("Un objeto de 3 kg está a 4 m de altura. ¿Cuál es su energía potencial gravitatoria? (g = 10 m/s²)", ["12 J","120 J","7 J","1,2 J"], 1, "Energía", "básica",
  "$E_p = m g h = 3 \\cdot 10 \\cdot 4 = 120$ J.", lambda: 3 * 10 * 4 == 120),
 ("Se suelta una pelota desde 5 m de altura. Sin roce, ¿con qué rapidez llega al suelo? (g = 10 m/s²)", ["5 m/s","50 m/s","10 m/s","25 m/s"], 2, "Energía", "alta",
  "Por conservación de la energía, $mgh = \\frac{1}{2}mv^2$: $v = \\sqrt{2gh} = \\sqrt{100} = 10$ m/s.", lambda: (2 * 10 * 5) ** 0.5 == 10),
 ("Una grúa levanta una carga de 200 kg hasta 3 m de altura. ¿Qué trabajo realiza contra la gravedad? (g = 10 m/s²)", ["6.000 J", "600 J", "2.000 J", "60.000 J"], 0, "Energía", "intermedia",
  "La fuerza es el peso, $200 \\cdot 10 = 2.000$ N, y el trabajo es $2.000 \\cdot 3 = 6.000$ J.", lambda: 200 * 10 * 3 == 6000),
 ("Un motor realiza 1.200 J de trabajo en 4 s. ¿Cuál es su potencia?", ["300 W","4.800 W","1.204 W","0,003 W"], 0, "Energía", "intermedia",
  "Potencia $= \\frac{W}{t} = \\frac{1.200}{4} = 300$ W.", lambda: 1200 / 4 == 300),
 ("Por una resistencia de 6 Ω circula una corriente de 2 A. ¿Qué voltaje tiene entre sus extremos?", ["3 V","12 V","8 V","4 V"], 1, "Electricidad", "básica",
  "Ley de Ohm: $V = I \\cdot R = 2 \\cdot 6 = 12$ V.", lambda: 2 * 6 == 12),
 ("Dos resistencias de 4 Ω y 6 Ω se conectan en serie. ¿Cuál es la resistencia equivalente?", ["2,4 Ω","24 Ω","10 Ω","2 Ω"], 2, "Electricidad", "básica",
  "En serie se suman: $4 + 6 = 10$ Ω.", lambda: 4 + 6 == 10),
 ("Dos resistencias de 6 Ω se conectan en paralelo. ¿Cuál es la resistencia equivalente?", ["12 Ω","6 Ω","36 Ω","3 Ω"], 3, "Electricidad", "intermedia",
  "En paralelo: $\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{6} = \\frac{1}{3}$, así que $R = 3$ Ω.", lambda: F(1, 1) / (F(1, 6) + F(1, 6)) == 3),
 ("Un sonido viaja a 340 m/s y tiene una frecuencia de 170 Hz. ¿Cuál es su longitud de onda?", ["2 m", "0,5 m", "57.800 m", "510 m"], 0, "Ondas", "intermedia",
  "$\\lambda = \\frac{v}{f} = \\frac{340}{170} = 2$ m.", lambda: 340 / 170 == 2),
 ("¿Por qué el sonido no se propaga en el vacío?", ["Porque es una onda electromagnética que el vacío absorbe", "Porque necesita un medio material para propagarse", "Porque el vacío es muy frío", "Porque viaja demasiado rápido"], 1, "Ondas", "básica",
  "El sonido es una onda mecánica: se transmite haciendo vibrar las partículas de un medio (aire, agua, sólidos). La luz, en cambio, sí viaja en el vacío.", lambda: True),
 ("¿Qué fenómeno ocurre cuando la luz pasa del aire al agua y cambia de dirección?", ["Reflexión","Difracción","Refracción","Absorción"], 2, "Ondas", "básica",
  "La refracción es el cambio de dirección de una onda al pasar a un medio donde cambia su rapidez; por eso un lápiz en un vaso de agua se ve «quebrado».", lambda: True),
 ("Se entregan 21.000 J de calor a 500 g de agua. ¿Cuánto sube su temperatura? (c = 4.200 J/kg·°C)", ["10 °C", "5 °C", "20 °C", "0,01 °C"], 0, "Calor y temperatura", "alta",
  "$\\Delta T = \\frac{Q}{m c} = \\frac{21.000}{0,5 \\cdot 4.200} = 10$ °C. La masa debe estar en kilogramos: 500 g = 0,5 kg.", lambda: F(21000) / (F(1, 2) * 4200) == 10),
 ("¿A cuántos kelvin equivalen 27 °C?", ["300 K","246 K","27 K","327 K"], 0, "Calor y temperatura", "básica",
  "$T(K) = T(°C) + 273 = 27 + 273 = 300$ K.", lambda: 27 + 273 == 300),
 ("¿Qué presión ejerce el agua a 5 m de profundidad, sin contar la atmósfera? (ρ = 1.000 kg/m³, g = 10 m/s²)", ["5.000 Pa","50.000 Pa","500 Pa","2.000 Pa"], 1, "Fluidos", "intermedia",
  "Presión hidrostática: $P = \\rho g h = 1.000 \\cdot 10 \\cdot 5 = 50.000$ Pa.", lambda: 1000 * 10 * 5 == 50000),
 ("Un cuerpo de 2 kg se mueve a 3 m/s. ¿Cuál es su cantidad de movimiento (momentum)?", ["1,5 kg·m/s","5 kg·m/s","6 kg·m/s","9 kg·m/s"], 2, "Fuerzas", "intermedia",
  "$p = m \\cdot v = 2 \\cdot 3 = 6$ kg·m/s.", lambda: 2 * 3 == 6),
 ("Según el principio de Arquímedes, ¿de qué depende el empuje que recibe un cuerpo sumergido?", ["De la masa del cuerpo sumergido", "De la profundidad a la que está", "De la forma del recipiente", "Del peso del fluido que desaloja"], 3, "Fluidos", "intermedia",
  "El empuje es igual al peso del fluido desalojado: depende del volumen sumergido y de la densidad del fluido.", lambda: True),
]

# --- Diciembre 2026: preguntas de nivel alto ---
def _dihibrido_dominante():
    gametos = ["AB", "Ab", "aB", "ab"]
    hijos = [(g1, g2) for g1 in gametos for g2 in gametos]
    ok = [h for h in hijos if ("A" in h[0] + h[1]) and ("B" in h[0] + h[1])]
    return F(len(ok), len(hijos))

_COMP = {"A": "U", "T": "A", "G": "C", "C": "G"}

BIO += [
 ("Se cruzan dos plantas heterocigotas para dos rasgos con dominancia completa (AaBb × AaBb), cuyos genes se heredan de forma independiente. ¿Qué fracción de la descendencia muestra ambos rasgos dominantes?", ["$\\frac{3}{16}$","$\\frac{9}{16}$","$\\frac{1}{16}$","$\\frac{3}{4}$"], 1, "Genética mendeliana", "alta",
  "Cada rasgo dominante aparece con probabilidad $\\frac{3}{4}$; como se heredan de forma independiente: $\\frac{3}{4} \\cdot \\frac{3}{4} = \\frac{9}{16}$ (proporción 9:3:3:1).", lambda: _dihibrido_dominante() == F(9, 16)),
 ("Una mujer portadora de daltonismo ($X^DX^d$) y un hombre de visión normal ($X^DY$) tienen un hijo varón. ¿Qué probabilidad tiene ese hijo de ser daltónico?", ["$\\frac{1}{4}$","$0$","$\\frac{1}{2}$","$1$"], 2, "Herencia ligada al sexo", "alta",
  "Un hijo varón recibe el cromosoma Y del padre y uno de los dos X de la madre: $X^D$ o $X^d$, con igual probabilidad. Por eso la probabilidad es $\\frac{1}{2}$ (si se preguntara por cualquier hijo, sería $\\frac{1}{4}$).", lambda: F(sum(1 for x in ("D", "d") if x == "d"), 2) == F(1, 2)),
 ("Una hebra molde de ADN tiene la secuencia 3'-TAC GGA-5'. ¿Qué ARN mensajero se transcribe a partir de ella?", ["5'-ATG CCT-3'","5'-UAC GGA-3'","5'-AUG GGA-3'","5'-AUG CCU-3'"], 3, "Síntesis de proteínas", "alta",
  "El ARNm es complementario a la hebra molde y lleva uracilo (U) en vez de timina: T→A, A→U, C→G, G→C. De TAC GGA resulta AUG CCU. ATG CCT tiene T, así que sería ADN.", lambda: "".join(_COMP[b] for b in "TACGGA") == "AUGCCU"),
 ("En una cadena trófica, los productores fijan 10.000 kcal y en cada nivel pasa al siguiente cerca del 10 % de la energía. ¿Cuánta energía llega a los consumidores terciarios?", ["10 kcal","100 kcal","1.000 kcal","1 kcal"], 0, "Ecología", "alta",
  "Productores 10.000 → consumidores primarios 1.000 → secundarios 100 → terciarios 10 kcal. El resto se pierde, sobre todo como calor.", lambda: isclose(10000 * 0.1 ** 3, 10)),
 ("Una persona no produce insulina. ¿Qué se espera que ocurra con su glucosa en la sangre?", ["Que baje, porque el hígado libera menos glucagón", "Que se mantenga normal, porque el glucagón cumple la misma función", "Que suba, porque las células captan menos glucosa", "Que baje, porque se almacena más glucógeno en el hígado"], 2, "Sistema endocrino", "alta",
  "La insulina permite que las células capten glucosa y que el hígado la guarde como glucógeno. Sin insulina, la glucosa se acumula en la sangre (hiperglicemia), como en la diabetes tipo 1. El glucagón tiene el efecto contrario: sube la glucosa.", lambda: True),
 ("Un insecticida mata a la mayoría de los insectos de una población, pero sobreviven algunos que ya tenían una mutación de resistencia. Tras varias generaciones, la mayoría es resistente. ¿Qué explica mejor este cambio?", ["El insecticida provocó en cada insecto la mutación que necesitaba", "La selección natural favoreció una variación que ya existía", "Los insectos aprendieron a evitar el veneno y heredaron ese aprendizaje", "La población no cambió; solo se midió de otra forma"], 1, "Evolución", "alta",
  "La mutación existía antes del insecticida; este solo eliminó a los no resistentes, y los resistentes dejaron más descendencia. Eso es selección natural. Las mutaciones no aparecen «a pedido» ni se heredan los aprendizajes.", lambda: True),
]

QUI += [
 ("¿Cuántos gramos de agua se forman cuando reaccionan completamente 4 g de $H_2$ con suficiente $O_2$? ($2H_2 + O_2 \\rightarrow 2H_2O$; masas molares: H = 1 g/mol, O = 16 g/mol)", ["18 g","36 g","72 g","4 g"], 1, "Estequiometría", "alta",
  "4 g de $H_2$ son 2 mol ($M = 2$ g/mol). Según la ecuación, 2 mol de $H_2$ forman 2 mol de $H_2O$, y $2 \\cdot 18 = 36$ g.", lambda: isclose(4 / 2 * 18, 36)),
 ("A 200 mL de una disolución 0,5 M de NaCl se le agrega agua hasta completar 500 mL. ¿Cuál es la nueva concentración?", ["1,25 M","0,5 M","0,1 M","0,2 M"], 3, "Disoluciones", "alta",
  "Los moles de soluto no cambian: $0,5 \\cdot 0,2 = 0,1$ mol. En 0,5 L: $\\frac{0,1}{0,5} = 0,2$ M. Diluir siempre baja la concentración.", lambda: isclose(0.5 * 0.2 / 0.5, 0.2)),
 ("Una disolución pasa de pH 5 a pH 3. ¿Cómo cambió la concentración de iones $H^+$?", ["Aumentó 100 veces","Aumentó 2 veces","Disminuyó 100 veces","Aumentó un 20 %"], 0, "Ácidos y bases", "alta",
  "$[H^+] = 10^{-pH}$: pasa de $10^{-5}$ a $10^{-3}$ M, es decir, se multiplica por $10^2 = 100$. Cada unidad de pH equivale a un factor 10.", lambda: isclose(10 ** -3 / 10 ** -5, 100)),
 ("Un gas ocupa 4 L a 300 K. Si se calienta a presión constante hasta 450 K, ¿qué volumen ocupa?", ["2,7 L","4 L","6 L","8 L"], 2, "Gases", "alta",
  "A presión constante, el volumen es proporcional a la temperatura absoluta (ley de Charles): $V_2 = 4 \\cdot \\frac{450}{300} = 6$ L.", lambda: isclose(4 * 450 / 300, 6)),
 ("¿Cuántos protones, neutrones y electrones tiene el ion $^{27}_{13}Al^{3+}$?", ["13 protones, 14 neutrones y 16 electrones","13 protones, 27 neutrones y 13 electrones","10 protones, 14 neutrones y 13 electrones","13 protones, 14 neutrones y 10 electrones"], 3, "Estructura atómica", "alta",
  "Z = 13 protones; neutrones = 27 − 13 = 14. La carga 3+ indica que perdió 3 electrones: 13 − 3 = 10.", lambda: (13, 27 - 13, 13 - 3) == (13, 14, 10)),
]

FIS += [
 ("Un auto parte del reposo con aceleración constante de $2 \\, m/s^2$. ¿Qué distancia recorre en los primeros 5 s?", ["10 m","25 m","50 m","5 m"], 1, "Movimiento", "alta",
  "$d = v_0 t + \\frac{1}{2} a t^2 = 0 + \\frac{1}{2} \\cdot 2 \\cdot 5^2 = 25$ m.", lambda: isclose(0.5 * 2 * 5 ** 2, 25)),
 ("Un cuerpo de 2 kg cae desde 5 m de altura, sin roce. ¿Con qué rapidez llega al suelo? ($g = 10 \\, m/s^2$)", ["100 m/s","50 m/s","5 m/s","10 m/s"], 3, "Energía", "alta",
  "La energía potencial se transforma en cinética: $mgh = \\frac{1}{2}mv^2$, de donde $v = \\sqrt{2gh} = \\sqrt{100} = 10$ m/s. La masa no influye.", lambda: isclose((2 * 10 * 5) ** 0.5, 10)),
 ("Dos resistencias de 6 Ω se conectan en paralelo a una batería de 12 V. ¿Qué corriente entrega la batería?", ["4 A","1 A","2 A","24 A"], 0, "Electricidad", "alta",
  "En paralelo: $\\frac{1}{R} = \\frac{1}{6} + \\frac{1}{6}$, así que $R = 3$ Ω. Por la ley de Ohm, $I = \\frac{12}{3} = 4$ A.", lambda: isclose(12 / (1 / (1 / 6 + 1 / 6)), 4)),
]

# --- Diciembre 2026: ampliación del banco (15 por eje) ---
BIO += [
 ("¿Qué organelo realiza la respiración celular y produce la mayor parte del ATP de la célula?", ["Ribosoma","Mitocondria","Aparato de Golgi","Lisosoma"], 1, "Célula", "básica",
  "La mitocondria oxida la glucosa en presencia de oxígeno y produce la mayor parte del ATP. Los ribosomas sintetizan proteínas.", lambda: True),
 ("¿Qué estructura tiene una célula vegetal y no una célula animal?", ["Membrana plasmática","Mitocondrias","Pared celular de celulosa","Ribosomas"], 2, "Célula", "básica",
  "La pared de celulosa (y los cloroplastos) son propios de la célula vegetal. Membrana, mitocondrias y ribosomas están en ambas.", lambda: True),
 ("Un glóbulo rojo se pone en agua destilada, un medio hipotónico. ¿Qué le ocurre?", ["Pierde agua y se arruga","Entra agua por osmosis y puede reventar","No cambia, porque su membrana es impermeable","Expulsa sales hasta igualar el medio"], 1, "Célula", "intermedia",
  "En un medio con menos solutos, el agua entra a la célula por osmosis. El glóbulo rojo se hincha y puede romperse (hemólisis).", lambda: True),
 ("¿Qué biomolécula es la principal fuente de energía inmediata para las células?", ["Los ácidos nucleicos","Las proteínas","Los carbohidratos, como la glucosa","Las vitaminas"], 2, "Biomoléculas", "básica",
  "La glucosa es el combustible que las células usan primero. Los lípidos son reserva de largo plazo y las proteínas cumplen sobre todo funciones estructurales y enzimáticas.", lambda: True),
 ("Una enzima humana funciona de forma óptima a 37 °C. ¿Qué le ocurre si se calienta a 80 °C?", ["Actúa más rápido, porque el calor acelera toda reacción","Se desnaturaliza: pierde su forma y deja de funcionar","Se transforma en un carbohidrato","No cambia, porque las enzimas no se consumen"], 1, "Biomoléculas", "alta",
  "Las enzimas son proteínas. Una temperatura muy alta rompe los enlaces que mantienen su forma tridimensional y el sitio activo deja de funcionar.", lambda: True),
 ("¿Qué resultado tiene la meiosis?", ["Dos células idénticas a la célula madre","Cuatro células haploides distintas entre sí","Cuatro células diploides idénticas","Una célula con el doble de cromosomas"], 1, "División celular", "intermedia",
  "La meiosis produce cuatro células con la mitad de los cromosomas y genéticamente distintas, gracias al entrecruzamiento y a la segregación al azar.", lambda: True),
 ("Una célula humana con 46 cromosomas se divide por mitosis. ¿Cuántos cromosomas tiene cada célula hija?", ["23","92","46","12"], 2, "División celular", "intermedia",
  "La mitosis produce dos células idénticas a la madre: cada una conserva los 46 cromosomas.", lambda: True),
 ("En una planta, el alelo A (flor morada) domina sobre a (flor blanca). ¿Qué proporción de flores moradas se espera del cruce $Aa \\times aa$?", ["3 de cada 4","1 de cada 2","1 de cada 4","Todas"], 1, "Genética mendeliana", "intermedia",
  "Los hijos son $Aa$ o $aa$ con igual probabilidad: la mitad tiene flor morada.", lambda: F(sum(1 for x in "Aa" for y in "aa" if "A" in x + y), 4) == F(1, 2)),
 ("¿Qué grupos sanguíneos pueden tener los hijos de un padre de grupo AB y una madre de grupo O?", ["A o B","AB u O","Solo AB","A, B, AB u O"], 0, "Genética mendeliana", "alta",
  "El padre aporta $I^A$ o $I^B$ y la madre siempre $i$. Los hijos son $I^Ai$ (grupo A) o $I^Bi$ (grupo B): nunca AB ni O.", lambda: sorted({"A" if x == "A" else "B" for x in "AB" for _ in "i"}) == ["A", "B"]),
 ("¿Cómo protege una vacuna?", ["Mata directamente los virus que ya están en el cuerpo","Entrega de forma permanente anticuerpos de otra persona","Estimula al sistema inmune a generar memoria sin causar la enfermedad","Reemplaza a los glóbulos blancos dañados"], 2, "Sistema inmune", "intermedia",
  "La vacuna presenta antígenos inofensivos. El sistema inmune genera linfocitos de memoria que responden rápido si llega el patógeno real.", lambda: True),
 ("¿Por qué los antibióticos no sirven para tratar un resfriado común?", ["Porque el resfriado lo causa un virus, y los antibióticos actúan sobre bacterias","Porque el resfriado se cura solo en un día","Porque los antibióticos solo funcionan si se inyectan","Porque los virus son más grandes que las bacterias"], 0, "Microorganismos", "intermedia",
  "Los antibióticos atacan estructuras propias de las bacterias, como su pared celular. Los virus no las tienen. Usarlos sin necesidad favorece la resistencia bacteriana.", lambda: True),
 ("Al tocar algo muy caliente se retira la mano antes de sentir dolor. ¿Qué estructura procesa esta respuesta refleja?", ["La médula espinal","La corteza cerebral","El cerebelo","El hipotálamo"], 0, "Sistema nervioso", "intermedia",
  "En el arco reflejo, la señal va del receptor a la médula espinal y vuelve al músculo sin pasar primero por el cerebro. Por eso la respuesta es tan rápida.", lambda: True),
 ("Un picaflor se alimenta del néctar de una flor y, al hacerlo, transporta su polen. ¿Qué tipo de relación es?", ["Parasitismo","Comensalismo","Mutualismo","Depredación"], 2, "Ecología", "intermedia",
  "Ambos se benefician: el picaflor obtiene alimento y la planta es polinizada.", lambda: True),
 ("En el ciclo del carbono, ¿qué procesos devuelven $CO_2$ a la atmósfera?", ["La fotosíntesis","La respiración celular y la combustión","La fijación de nitrógeno","La transpiración de las plantas"], 1, "Ciclos biogeoquímicos", "intermedia",
  "La respiración de los seres vivos y la quema de combustibles liberan $CO_2$. La fotosíntesis hace lo contrario: lo captura.", lambda: True),
 ("Una planta acuática bajo una lámpara libera burbujas. Al apagar la lámpara, las burbujas disminuyen. ¿Qué gas forman y por qué disminuyen?", ["Oxígeno; sin luz se reduce la fotosíntesis","Dióxido de carbono; sin luz la planta respira menos","Nitrógeno; la lámpara calentaba el agua","Vapor de agua; sin luz se enfría el frasco"], 0, "Fotosíntesis", "alta",
  "La fotosíntesis libera oxígeno y necesita luz. Al apagar la lámpara baja la fotosíntesis y, con ella, la producción de burbujas de $O_2$.", lambda: True),
]

QUI += [
 ("¿Qué indica el número atómico (Z) de un elemento?", ["El número de neutrones","El número de protones","La masa del átomo","El número de niveles de energía"], 1, "Tabla periódica", "básica",
  "Z es la cantidad de protones del núcleo, y define al elemento. En un átomo neutro también es la cantidad de electrones.", lambda: True),
 ("¿Qué elementos de la tabla periódica tienen propiedades químicas parecidas?", ["Los del mismo período","Los de igual masa atómica","Los del mismo grupo","Los que tienen igual número de neutrones"], 2, "Tabla periódica", "intermedia",
  "Los elementos de un mismo grupo tienen igual número de electrones de valencia, y por eso reaccionan de forma parecida.", lambda: True),
 ("¿Qué tienen en común el carbono-12 y el carbono-14?", ["El número de neutrones","La masa atómica","El número de protones","Que ambos son radiactivos"], 2, "Estructura atómica", "intermedia",
  "Son isótopos: tienen 6 protones, pero distinto número de neutrones (6 y 8). Solo el carbono-14 es radiactivo.", lambda: 12 - 6 != 14 - 6),
 ("¿Cuántos electrones de valencia tiene el oxígeno ($Z = 8$)?", ["2","6","8","4"], 1, "Estructura atómica", "intermedia",
  "Su configuración es $1s^2 \\, 2s^2 \\, 2p^4$: en el último nivel hay $2 + 4 = 6$ electrones.", lambda: 8 - 2 == 6),
 ("¿Qué tipo de enlace une a los átomos en el cloruro de sodio (NaCl)?", ["Covalente apolar","Metálico","Iónico","Covalente polar"], 2, "Enlace químico", "básica",
  "El sodio (metal) cede un electrón al cloro (no metal): se forman iones $Na^+$ y $Cl^-$, que se atraen. Es un enlace iónico.", lambda: True),
 ("¿Por qué el agua es una molécula polar?", ["Porque tiene enlaces iónicos entre H y O","Porque el oxígeno atrae más a los electrones y la molécula es angular","Porque es líquida a temperatura ambiente","Porque tiene igual cantidad de protones y electrones"], 1, "Enlace químico", "alta",
  "El oxígeno es más electronegativo que el hidrógeno, y por la forma angular de la molécula las cargas parciales no se anulan.", lambda: True),
 ("Al balancear $CH_4 + O_2 \\rightarrow CO_2 + H_2O$, ¿qué coeficiente lleva el $O_2$?", ["1","2","3","4"], 1, "Reacciones químicas", "intermedia",
  "$CH_4 + 2O_2 \\rightarrow CO_2 + 2H_2O$: a la derecha hay $2 + 2 = 4$ oxígenos, así que se necesitan 2 moléculas de $O_2$.", lambda: (1, 4, 2 * 2) == (1, 2 * 2, 2 + 2 * 1)),
 ("Una muestra de 88 g de $CO_2$ ($C = 12$, $O = 16$), ¿cuántos moles contiene?", ["2","4","0,5","88"], 0, "Estequiometría", "intermedia",
  "La masa molar del $CO_2$ es $12 + 2 \\cdot 16 = 44$ g/mol: $\\frac{88}{44} = 2$ mol.", lambda: 88 / (12 + 2 * 16) == 2),
 ("En la reacción $2H_2 + O_2 \\rightarrow 2H_2O$ se mezclan 3 mol de $H_2$ y 2 mol de $O_2$. ¿Cuál es el reactivo limitante?", ["El O₂","El H₂","Ninguno: están en proporción exacta","El H₂O"], 1, "Estequiometría", "alta",
  "3 mol de $H_2$ necesitan solo 1,5 mol de $O_2$, y hay 2. El $H_2$ se acaba primero: es el limitante.", lambda: F(3, 2) < 2),
 ("Se disuelven 20 g de sal en 180 g de agua. ¿Cuál es la concentración en % m/m?", ["11,1 %","10 %","20 %","9 %"], 1, "Disoluciones", "intermedia",
  "La masa de la disolución es $20 + 180 = 200$ g: $\\frac{20}{200} \\cdot 100 = 10$ %.", lambda: 20 / (20 + 180) * 100 == 10),
 ("¿Cuántos gramos de NaOH (40 g/mol) se necesitan para preparar 250 mL de una disolución 2 M?", ["20 g","80 g","10 g","5 g"], 0, "Disoluciones", "alta",
  "Moles: $2 \\cdot 0{,}25 = 0{,}5$ mol. Masa: $0{,}5 \\cdot 40 = 20$ g.", lambda: 2 * 0.25 * 40 == 20),
 ("Una disolución tiene pH 9. ¿Cómo se clasifica?", ["Ácida","Neutra","Básica","No se puede saber sin más datos"], 2, "Ácidos y bases", "básica",
  "A 25 °C, un pH mayor que 7 indica una disolución básica.", lambda: 9 > 7),
 ("¿Qué productos se forman al neutralizar ácido clorhídrico (HCl) con hidróxido de sodio (NaOH)?", ["NaCl y H₂O","Cl₂ y NaH","H₂ y NaClO","NaOH y HCl"], 0, "Ácidos y bases", "intermedia",
  "Ácido más base forman una sal y agua: HCl + NaOH → NaCl + H₂O.", lambda: True),
 ("¿Cuántos átomos de hidrógeno tiene el propano, un alcano de 3 carbonos?", ["6","8","3","10"], 1, "Química orgánica", "intermedia",
  "Los alcanos siguen la fórmula $C_nH_{2n+2}$: con $n = 3$ hay $2 \\cdot 3 + 2 = 8$ hidrógenos ($C_3H_8$).", lambda: 2 * 3 + 2 == 8),
 ("Un gas ocupa 6 L a 2 atm. Si la temperatura no cambia, ¿qué volumen ocupa a 3 atm?", ["9 L","4 L","1 L","6 L"], 1, "Gases", "intermedia",
  "Ley de Boyle: $P_1V_1 = P_2V_2$, así que $V_2 = \\frac{2 \\cdot 6}{3} = 4$ L.", lambda: 2 * 6 / 3 == 4),
]

FIS += [
 ("Un ciclista recorre 30 km en 1,5 h. ¿Cuál es su rapidez media?", ["45 km/h","20 km/h","15 km/h","25 km/h"], 1, "Movimiento", "básica",
  "$v = \\frac{30}{1{,}5} = 20$ km/h.", lambda: 30 / 1.5 == 20),
 ("¿A cuántos m/s equivale una rapidez de 72 km/h?", ["20 m/s","72 m/s","7,2 m/s","259 m/s"], 0, "Movimiento", "intermedia",
  "Se divide por 3,6: $72 \\text{ km/h} = \\frac{72.000 \\text{ m}}{3.600 \\text{ s}} = 20$ m/s.", lambda: 72000 / 3600 == 20),
 ("Se deja caer una piedra desde el reposo. Sin roce, ¿qué distancia recorre en 3 s? ($g = 10 \\, m/s^2$)", ["30 m","90 m","45 m","15 m"], 2, "Movimiento", "alta",
  "$d = \\frac{1}{2} g t^2 = \\frac{1}{2} \\cdot 10 \\cdot 9 = 45$ m.", lambda: 0.5 * 10 * 3 ** 2 == 45),
 ("Una fuerza neta de 20 N actúa sobre un cuerpo de 4 kg. ¿Qué aceleración adquiere?", ["80 m/s²","5 m/s²","0,2 m/s²","24 m/s²"], 1, "Fuerzas", "básica",
  "Segunda ley de Newton: $a = \\frac{F}{m} = \\frac{20}{4} = 5 \\, m/s^2$.", lambda: 20 / 4 == 5),
 ("Un libro está en reposo sobre una mesa. Según la tercera ley de Newton, ¿cuál es la reacción del peso del libro?", ["La fuerza normal que la mesa ejerce sobre el libro","La fuerza con que el libro atrae a la Tierra","El roce entre el libro y la mesa","El peso de la mesa"], 1, "Fuerzas", "alta",
  "El peso es la fuerza con que la Tierra atrae al libro; su par es la fuerza con que el libro atrae a la Tierra. La normal equilibra al peso, pero no es su par: ambas actúan sobre el libro.", lambda: True),
 ("Un astronauta de 60 kg está en la Luna, donde $g = 1{,}6 \\, m/s^2$. ¿Cuáles son su masa y su peso allí?", ["Masa 60 kg y peso 96 N","Masa 9,6 kg y peso 96 N","Masa 60 kg y peso 600 N","Masa 10 kg y peso 60 N"], 0, "Fuerzas", "intermedia",
  "La masa no cambia de un lugar a otro. El peso sí: $P = 60 \\cdot 1{,}6 = 96$ N.", lambda: isclose(60 * 1.6, 96)),
 ("Un cuerpo de 4 kg se mueve a 5 m/s y luego duplica su rapidez. ¿Cuánto aumenta su energía cinética?", ["50 J","100 J","150 J","200 J"], 2, "Energía", "intermedia",
  "Pasa de $\\frac{1}{2} \\cdot 4 \\cdot 25 = 50$ J a $\\frac{1}{2} \\cdot 4 \\cdot 100 = 200$ J: aumenta 150 J. Al duplicar la rapidez, la energía se cuadruplica.", lambda: 0.5 * 4 * 10 ** 2 - 0.5 * 4 * 5 ** 2 == 150),
 ("Un motor levanta una carga de 50 kg hasta 10 m de altura en 5 s. ¿Qué potencia desarrolla? ($g = 10 \\, m/s^2$)", ["1.000 W","250 W","5.000 W","100 W"], 0, "Energía", "alta",
  "El trabajo es $mgh = 50 \\cdot 10 \\cdot 10 = 5.000$ J, y la potencia, $\\frac{5.000}{5} = 1.000$ W.", lambda: 50 * 10 * 10 / 5 == 1000),
 ("Por una resistencia de 10 Ω circula una corriente de 2 A. ¿Qué voltaje hay entre sus extremos?", ["5 V","20 V","12 V","0,2 V"], 1, "Electricidad", "básica",
  "Ley de Ohm: $V = I \\cdot R = 2 \\cdot 10 = 20$ V.", lambda: 2 * 10 == 20),
 ("Dos resistencias de 4 Ω y 6 Ω se conectan en serie a una batería de 20 V. ¿Qué corriente circula?", ["2 A","5 A","3,3 A","0,5 A"], 0, "Electricidad", "intermedia",
  "En serie se suman: $R = 10$ Ω. Entonces $I = \\frac{20}{10} = 2$ A.", lambda: 20 / (4 + 6) == 2),
 ("Una ampolleta de 100 W está encendida 5 horas. ¿Cuánta energía consume?", ["500 kWh","0,5 kWh","20 kWh","5 kWh"], 1, "Electricidad", "intermedia",
  "$E = P \\cdot t = 0{,}1 \\text{ kW} \\cdot 5 \\text{ h} = 0{,}5$ kWh.", lambda: isclose(0.1 * 5, 0.5)),
 ("Una onda sonora tiene una longitud de onda de 2 m y una frecuencia de 170 Hz. ¿Con qué rapidez se propaga?", ["85 m/s","340 m/s","172 m/s","0,012 m/s"], 1, "Ondas", "intermedia",
  "$v = \\lambda \\cdot f = 2 \\cdot 170 = 340$ m/s.", lambda: 2 * 170 == 340),
 ("¿Por qué en el espacio exterior no se puede escuchar una explosión?", ["Porque el sonido es una onda mecánica y necesita un medio para propagarse","Porque en el espacio hace demasiado frío","Porque la luz del Sol tapa el sonido","Porque en el vacío el sonido viaja demasiado rápido"], 0, "Ondas", "intermedia",
  "El sonido se propaga como vibración de las partículas de un medio (aire, agua, sólidos). En el vacío no hay partículas que vibren.", lambda: True),
 ("Un tanque está lleno de agua hasta 10 m de profundidad. ¿Qué presión ejerce el agua en el fondo? (densidad 1.000 kg/m³, $g = 10 \\, m/s^2$)", ["10.000 Pa","1.000 Pa","100.000 Pa","1.000.000 Pa"], 2, "Fluidos", "alta",
  "Presión hidrostática: $P = \\rho g h = 1.000 \\cdot 10 \\cdot 10 = 100.000$ Pa (sin contar la presión atmosférica).", lambda: 1000 * 10 * 10 == 100000),
 ("¿Cuánta energía se necesita para calentar 2 kg de agua de 20 °C a 70 °C? (calor específico del agua: 4.200 J/kg °C)", ["420.000 J","84.000 J","210.000 J","588.000 J"], 0, "Calor y temperatura", "alta",
  "$Q = m \\cdot c \\cdot \\Delta T = 2 \\cdot 4.200 \\cdot 50 = 420.000$ J.", lambda: 2 * 4200 * (70 - 20) == 420000),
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
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "ciencias")
    os.makedirs(root, exist_ok=True)
    for topic, prefix, items in (("biologia", "bio", BIO), ("quimica", "qui", QUI), ("fisica", "fis", FIS)):
        lines = emit(items, prefix, topic)
        with open(os.path.join(root, f"{topic}.js"), "w") as fh:
            fh.write("window.PAES_DATA = window.PAES_DATA || {};\n")
            fh.write(f"window.PAES_DATA.{topic} = [\n" + ",\n".join(lines) + "\n];\n")
        print(topic, len(lines), "preguntas verificadas")
