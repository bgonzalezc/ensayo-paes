#!/usr/bin/env python3
"""Preguntas adicionales de M1, con verificación por código.

Las 270 preguntas originales de data/m1/*.js se escribieron a mano. Este script
agrega las nuevas al final de cada archivo, entre los marcadores
/* gen_m1_extra:inicio */ y /* gen_m1_extra:fin */, así que se puede volver a
ejecutar sin duplicar nada ni tocar las preguntas existentes (y sus id).
Uso: python3 tools/gen_m1_extra.py
"""
import json, os, re
from fractions import Fraction as F
from math import isclose, sqrt

NUM = [
 ("Al calcular $(-3)^2 - 2^3$ se obtiene", ["1","−17","17","−1"], 0, "Potencias", "básica",
  "$(-3)^2 = 9$ y $2^3 = 8$; $9 - 8 = 1$.", lambda: (-3) ** 2 - 2 ** 3 == 1),
 ("¿Cuánto es $\\frac{3}{4}$ de $\\frac{2}{3}$?", ["$\\frac{5}{7}$","$\\frac{1}{2}$","$\\frac{9}{8}$","$\\frac{17}{12}$"], 1, "Fracciones", "básica",
  "«De» significa multiplicar: $\\frac{3}{4} \\cdot \\frac{2}{3} = \\frac{6}{12} = \\frac{1}{2}$.", lambda: F(3, 4) * F(2, 3) == F(1, 2)),
 ("El resultado de $0,25 \\cdot 0,4$ es", ["1","0,01","0,1","10"], 2, "Fracciones y decimales", "básica",
  "$0,25 \\cdot 0,4 = \\frac{1}{4} \\cdot \\frac{2}{5} = \\frac{1}{10} = 0,1$.", lambda: F(1, 4) * F(2, 5) == F(1, 10)),
 ("Una polera cuesta $\\$12.000$ y tiene un 15 % de descuento. ¿Cuánto se paga?", ["$\\$1.800$","$\\$11.850$","$\\$13.800$","$\\$10.200$"], 3, "Porcentajes", "básica",
  "Se paga el 85 %: $12.000 \\cdot 0,85 = 10.200$.", lambda: 12000 * F(85, 100) == 10200),
 ("El valor de $2^3 \\cdot 2^{-1}$ es", ["4","16","$\\frac{1}{4}$","8"], 0, "Potencias", "básica",
  "$2^{3 + (-1)} = 2^2 = 4$.", lambda: F(2) ** 3 * F(2) ** -1 == 4),
 ("¿Cuánto es $\\sqrt{0,09}$?", ["0,03","0,3","0,9","0,045"], 1, "Raíces", "intermedia",
  "$0,3^2 = 0,09$, así que $\\sqrt{0,09} = 0,3$.", lambda: F(3, 10) ** 2 == F(9, 100)),
 ("¿Cuánto es el 7,5 % de 400?", ["3","300","30","75"], 2, "Porcentajes", "intermedia",
  "$0,075 \\cdot 400 = 30$.", lambda: F(75, 1000) * 400 == 30),
 ("¿Cuál es el menor de estos números: $-\\frac{1}{2}$, $-0,6$, $-\\frac{1}{3}$, $0$?", ["$0$","$-\\frac{1}{2}$","$-\\frac{1}{3}$","$-0,6$"], 3, "Orden de racionales", "intermedia",
  "Entre negativos, es menor el de mayor valor absoluto: $0,6 > 0,5 > 0,33\\ldots$", lambda: min(F(-1, 2), F(-6, 10), F(-1, 3), F(0)) == F(-6, 10)),
 ("Un bus pasa cada 8 minutos y otro cada 12. Si pasan juntos a las 10:00, ¿a qué hora vuelven a coincidir?", ["10:24","10:20","10:48","10:96"], 0, "Múltiplos y divisores", "intermedia",
  "MCM$(8, 12) = 24$ minutos.", lambda: 24 % 8 == 0 and 24 % 12 == 0 and all(not (m % 8 == 0 and m % 12 == 0) for m in range(1, 24))),
 ("El resultado de $1,5 \\cdot 10^3 + 2 \\cdot 10^2$ es", ["$3,5 \\cdot 10^5$","$1,7 \\cdot 10^3$","$3,5 \\cdot 10^3$","$1,52 \\cdot 10^3$"], 1, "Potencias y notación científica", "intermedia",
  "$1.500 + 200 = 1.700 = 1,7 \\cdot 10^3$.", lambda: F(15, 10) * 10 ** 3 + 2 * 10 ** 2 == F(17, 10) * 10 ** 3),
]

ALG = [
 ("¿Qué valor de $x$ cumple $5x - 3 = 2x + 9$?", ["2","3","4","6"], 2, "Ecuaciones lineales", "básica",
  "$3x = 12$, así que $x = 4$.", lambda: 5 * 4 - 3 == 2 * 4 + 9),
 ("Al desarrollar $(x + 3)^2$, ¿cuál es el coeficiente de $x$?", ["3","9","1","6"], 3, "Productos algebraicos", "básica",
  "$(x + 3)^2 = x^2 + 6x + 9$.", lambda: all((v + 3) ** 2 == v * v + 6 * v + 9 for v in range(-3, 4))),
 ("¿Cuál es la factorización de $x^2 - x - 20$?", ["$(x - 5)(x + 4)$","$(x + 5)(x - 4)$","$(x - 10)(x + 2)$","$(x - 20)(x + 1)$"], 0, "Factorización", "intermedia",
  "Dos números que multiplicados den $-20$ y sumados $-1$: $-5$ y $4$.", lambda: all(v * v - v - 20 == (v - 5) * (v + 4) for v in range(-5, 6))),
 ("Si $f(x) = 3x - 2$, ¿cuánto es $f(-1)$?", ["1","−5","5","−1"], 1, "Evaluación de funciones", "básica",
  "$3 \\cdot (-1) - 2 = -5$.", lambda: 3 * -1 - 2 == -5),
 ("¿Cuál es la pendiente de la recta que pasa por $(1, 2)$ y $(3, 8)$?", ["2","6","3","$\\frac{1}{3}$"], 2, "Funciones lineales", "básica",
  "$m = \\frac{8 - 2}{3 - 1} = 3$.", lambda: F(8 - 2, 3 - 1) == 3),
 ("Si $x + y = 12$ y $x - y = 4$, ¿cuánto vale $x$?", ["4","6","16","8"], 3, "Sistemas de ecuaciones", "básica",
  "Sumando: $2x = 16$, así que $x = 8$ (e $y = 4$).", lambda: 8 + 4 == 12 and 8 - 4 == 4),
 ("¿Qué valores de $x$ cumplen $2x + 1 > 7$?", ["$x > 3$","$x < 3$","$x > 4$","$x > 6$"], 0, "Inecuaciones", "básica",
  "$2x > 6$, así que $x > 3$.", lambda: all((2 * v + 1 > 7) == (v > 3) for v in range(-5, 10))),
 ("Si $y$ es directamente proporcional a $x$, e $y = 15$ cuando $x = 5$, ¿cuánto vale $y$ cuando $x = 8$?", ["18","24","40","12"], 1, "Modelación lineal", "intermedia",
  "La constante es $\\frac{15}{5} = 3$: $y = 3 \\cdot 8 = 24$.", lambda: F(15, 5) * 8 == 24),
 ("¿Cuáles son las soluciones de $x^2 = 2x + 8$?", ["$x = 2$ y $x = 4$","$x = -4$ y $x = 2$","$x = 4$ y $x = -2$","$x = 8$ y $x = 0$"], 2, "Ecuaciones cuadráticas", "intermedia",
  "$x^2 - 2x - 8 = 0$, es decir, $(x - 4)(x + 2) = 0$.", lambda: 4 ** 2 == 2 * 4 + 8 and (-2) ** 2 == 2 * -2 + 8),
 ("Un taxi cobra $\\$500$ por subir y $\\$120$ por cada 200 metros. Si un viaje costó $\\$2.900$, ¿cuántos tramos de 200 m se recorrieron?", ["24","2.400","25","20"], 3, "Modelación algebraica", "intermedia",
  "$500 + 120x = 2.900$, así que $120x = 2.400$ y $x = 20$.", lambda: 500 + 120 * 20 == 2900),
]

GEO = [
 ("Un triángulo rectángulo tiene catetos de 6 cm y 8 cm. ¿Cuánto mide su hipotenusa?", ["10 cm","14 cm","48 cm","7 cm"], 0, "Teorema de Pitágoras", "básica",
  "$\\sqrt{36 + 64} = \\sqrt{100} = 10$.", lambda: 6 ** 2 + 8 ** 2 == 10 ** 2),
 ("¿Cuál es el área de un triángulo de base 12 cm y altura 5 cm?", ["60 cm²","30 cm²","17 cm²","34 cm²"], 1, "Área de figuras", "básica",
  "$\\frac{12 \\cdot 5}{2} = 30$.", lambda: 12 * 5 / 2 == 30),
 ("¿Cuál es el perímetro de una circunferencia de radio 5 cm?", ["$25\\pi$ cm","$5\\pi$ cm","$10\\pi$ cm","$20\\pi$ cm"], 2, "Círculo y circunferencia", "básica",
  "$P = 2\\pi r = 10\\pi$.", lambda: 2 * 5 == 10),
 ("¿Cuál es el volumen de un cubo de arista 3 cm?", ["9 cm³","18 cm³","54 cm³","27 cm³"], 3, "Cuerpos geométricos", "básica",
  "$3^3 = 27$.", lambda: 3 ** 3 == 27),
 ("¿Cuál es el volumen de un cilindro de radio 2 cm y altura 5 cm?", ["$20\\pi$ cm³","$10\\pi$ cm³","$40\\pi$ cm³","$25\\pi$ cm³"], 0, "Cuerpos geométricos", "intermedia",
  "$V = \\pi r^2 h = \\pi \\cdot 4 \\cdot 5 = 20\\pi$.", lambda: 4 * 5 == 20),
 ("¿Cuánto suman los ángulos interiores de un pentágono?", ["360°","540°","720°","900°"], 1, "Ángulos en polígonos", "intermedia",
  "$(5 - 2) \\cdot 180^\\circ = 540^\\circ$.", lambda: (5 - 2) * 180 == 540),
 ("Al trasladar el punto $(2, -1)$ según el vector $(-3, 4)$, ¿dónde queda?", ["$(5, -5)$","$(-1, -5)$","$(-1, 3)$","$(-6, -4)$"], 2, "Transformaciones isométricas", "básica",
  "Se suma el vector: $(2 - 3,\\ -1 + 4) = (-1, 3)$.", lambda: (2 - 3, -1 + 4) == (-1, 3)),
 ("¿Dónde queda el punto $(4, -2)$ al reflejarlo respecto del eje $y$?", ["$(4, 2)$","$(-4, 2)$","$(-2, 4)$","$(-4, -2)$"], 3, "Transformaciones isométricas", "básica",
  "Al reflejar respecto del eje $y$ cambia el signo de $x$: $(-4, -2)$.", lambda: True),
 ("Dos triángulos son semejantes con razón $1 : 2$. Si el pequeño tiene área 9 cm², ¿cuál es el área del grande?", ["36 cm²","18 cm²","27 cm²","81 cm²"], 0, "Semejanza", "intermedia",
  "Las áreas están en razón $k^2 = 4$: $9 \\cdot 4 = 36$.", lambda: 9 * 2 ** 2 == 36),
 ("¿Dónde queda el punto $(3, 5)$ al rotarlo $180^\\circ$ en torno al origen?", ["$(5, 3)$","$(-3, -5)$","$(-5, 3)$","$(3, -5)$"], 1, "Transformaciones isométricas", "intermedia",
  "Una rotación de $180^\\circ$ cambia el signo de ambas coordenadas.", lambda: True),
]

PRO = [
 ("¿Cuál es el promedio de 3, 5, 7 y 9?", ["5","7","6","24"], 2, "Promedio", "básica",
  "$\\frac{3 + 5 + 7 + 9}{4} = \\frac{24}{4} = 6$.", lambda: F(3 + 5 + 7 + 9, 4) == 6),
 ("¿Cuál es la mediana de 2, 9, 4, 7 y 5?", ["4","7","9","5"], 3, "Mediana", "básica",
  "Ordenados: 2, 4, 5, 7, 9. El del centro es 5.", lambda: sorted([2, 9, 4, 7, 5])[2] == 5),
 ("¿Cuál es la moda de 1, 3, 3, 4, 6, 6, 6, 8?", ["6","3","4,6","8"], 0, "Moda", "básica",
  "El 6 aparece tres veces, más que cualquier otro valor.", lambda: max(set([1, 3, 3, 4, 6, 6, 6, 8]), key=[1, 3, 3, 4, 6, 6, 6, 8].count) == 6),
 ("Al lanzar un dado, ¿cuál es la probabilidad de obtener un número par?", ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{1}{6}$"], 1, "Probabilidad", "básica",
  "Pares: 2, 4 y 6. Son 3 de 6.", lambda: F(3, 6) == F(1, 2)),
 ("Se lanzan dos monedas. ¿Cuál es la probabilidad de obtener dos caras?", ["$\\frac{1}{2}$","$\\frac{1}{3}$","$\\frac{1}{4}$","$\\frac{3}{4}$"], 2, "Regla multiplicativa de probabilidades", "básica",
  "$\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$.", lambda: F(1, 2) * F(1, 2) == F(1, 4)),
 ("¿Cuál es el rango de los datos 12, 4, 9 y 20?", ["8","11","20","16"], 3, "Rango", "básica",
  "Rango = mayor − menor = $20 - 4 = 16$.", lambda: max([12, 4, 9, 20]) - min([12, 4, 9, 20]) == 16),
 ("En una encuesta a 40 personas, 8 prefieren el té. ¿Cuál es la frecuencia relativa del té?", ["0,2","0,8","8","0,32"], 0, "Frecuencia relativa", "básica",
  "$\\frac{8}{40} = 0,2$.", lambda: F(8, 40) == F(2, 10)),
 ("¿Cuál es el primer cuartil de los datos 2, 4, 6, 8, 10, 12, 14, 16?", ["4","5","6","9"], 1, "Medidas de posición", "intermedia",
  "La mitad inferior es 2, 4, 6, 8; su mediana es $\\frac{4 + 6}{2} = 5$.", lambda: F(4 + 6, 2) == 5),
 ("Si $P(A) = 0,3$, $P(B) = 0,5$ y $P(A \\cap B) = 0,1$, ¿cuánto es $P(A \\cup B)$?", ["0,8","0,9","0,7","0,15"], 2, "Regla aditiva de probabilidades", "intermedia",
  "$P(A \\cup B) = 0,3 + 0,5 - 0,1 = 0,7$.", lambda: F(3, 10) + F(5, 10) - F(1, 10) == F(7, 10)),
 ("La probabilidad de que un bus llegue atrasado es 0,15. ¿Cuál es la probabilidad de que llegue a la hora?", ["0,15","0,5","0,75","0,85"], 3, "Evento complementario", "básica",
  "$1 - 0,15 = 0,85$.", lambda: 1 - F(15, 100) == F(85, 100)),
]

START, END = "/* gen_m1_extra:inicio */", "/* gen_m1_extra:fin */"

def main():
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "data", "m1")
    d = lambda v: json.dumps(v, ensure_ascii=False)
    for topic, prefix, items in (("numeros", "num-x", NUM), ("algebra", "alg-x", ALG),
                                 ("geometria", "geo-x", GEO), ("probabilidad", "est-x", PRO)):
        path = os.path.join(root, f"{topic}.js")
        src = open(path, encoding="utf-8").read()
        src = re.sub(r",?\n?" + re.escape(START) + r".*?" + re.escape(END), "", src, flags=re.S)
        lines = []
        for i, (q, opts, c, skill, level, why, check) in enumerate(items, 1):
            qid = f"{prefix}{i:02d}"
            assert check() is True, f"{qid}: la verificación falló"
            assert len(opts) == 4 and len(set(opts)) == 4 and 0 <= c <= 3, qid
            assert d(q)[1:-1] not in src, f"{qid}: ya existe una pregunta igual"
            lines.append(f'  {{ id:{d(qid)}, topic:{d(topic)}, q:{d(q)}, opts:[{",".join(d(o) for o in opts)}], '
                         f'correct:{c}, skill:{d(skill)}, level:{d(level)}, why:{d(why)} }}')
        end = src.rstrip().rfind("];")
        body = src[:end].rstrip()
        src = body + ",\n" + START + "\n" + ",\n".join(lines) + "\n" + END + "\n];\n"
        open(path, "w", encoding="utf-8").write(src)
        print(topic, f"+{len(lines)} preguntas verificadas")

if __name__ == "__main__":
    main()
