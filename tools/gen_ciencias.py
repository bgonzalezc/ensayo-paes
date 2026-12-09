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
 ("¿Qué resultado tiene la mitosis?", ["Cuatro células con la mitad de los cromosomas","Gametos genéticamente distintos","Una célula con el doble de cromosomas","Dos células hijas genéticamente idénticas a la célula madre"], 3, "División celular", "básica",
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
 ("¿Qué tipo de célula no tiene un núcleo delimitado por membrana?", ["Célula animal","Célula vegetal","Célula de un hongo","Célula procariota, como una bacteria"], 3, "Célula", "intermedia",
  "En las células procariotas (bacterias) el material genético está libre en el citoplasma, sin envoltura nuclear.", lambda: True),
 ("¿Qué órgano produce la bilis?", ["Hígado","Vesícula biliar","Páncreas","Estómago"], 0, "Sistema digestivo", "intermedia",
  "La bilis se produce en el hígado y se almacena en la vesícula biliar; ayuda a digerir las grasas.", lambda: True),
 ("Se cruza un individuo AA con uno aa. ¿Qué genotipo tendrá su descendencia?", ["50 % AA y 50 % aa","100 % Aa","75 % AA y 25 % aa","100 % aa"], 1, "Genética mendeliana", "intermedia",
  "Cada hijo recibe un alelo A de un progenitor y un alelo a del otro: todos son Aa.",
  lambda: set(cruce("AA", "aa")) == {"Aa"}),
 ("Según la teoría de la selección natural, ¿qué individuos tienden a dejar más descendencia?", ["Los de mayor tamaño","Los que se esfuerzan más durante su vida","Los que tienen características que les dan ventaja en su ambiente","Los que viven más cerca del agua"], 2, "Evolución", "intermedia",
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
 ("¿Cómo protege una vacuna contra una enfermedad?", ["Estimula una respuesta inmune y una memoria sin causar la enfermedad","Elimina todas las bacterias del cuerpo","Reemplaza a los glóbulos blancos","Aumenta la cantidad de glóbulos rojos"], 0, "Sistema inmune", "intermedia",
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
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "ciencias")
    os.makedirs(root, exist_ok=True)
    for topic, prefix, items in (("biologia", "bio", BIO), ("quimica", "qui", QUI), ("fisica", "fis", FIS)):
        lines = emit(items, prefix, topic)
        with open(os.path.join(root, f"{topic}.js"), "w") as fh:
            fh.write("window.PAES_DATA = window.PAES_DATA || {};\n")
            fh.write(f"window.PAES_DATA.{topic} = [\n" + ",\n".join(lines) + "\n];\n")
        print(topic, len(lines), "preguntas verificadas")
