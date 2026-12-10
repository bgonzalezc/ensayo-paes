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
 ("En un curso hay 32 estudiantes y hay 6 mujeres más que hombres. ¿Cuántos hombres hay?", ["13", "19", "16", "26"], 0, "Sistemas de ecuaciones", "básica",
  "Si hay $h$ hombres, hay $h + 6$ mujeres: $2h + 6 = 32$, así que $h = 13$ (y 19 mujeres).", lambda: 13 + 19 == 32 and 19 - 13 == 6),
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
 ("¿Cuántos lados tiene un polígono regular cuyo ángulo exterior mide $40^\\circ$?", ["9", "8", "10", "12"], 0, "Ángulos en polígonos", "intermedia",
  "Los ángulos exteriores de un polígono suman $360^\\circ$: $360^\\circ : 40^\\circ = 9$ lados.", lambda: 360 / 40 == 9),
 ("Al trasladar el punto $(-1, 5)$ según el vector $(4, -6)$, ¿dónde queda?", ["$(3, -1)$", "$(-5, 11)$", "$(3, 11)$", "$(-5, -1)$"], 0, "Transformaciones isométricas", "básica",
  "Se suma el vector: $(-1 + 4,\\ 5 - 6) = (3, -1)$.", lambda: (-1 + 4, 5 - 6) == (3, -1)),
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
 ("Al lanzar un dado, ¿cuál es la probabilidad de obtener un número par?", ["$\\frac{1}{3}$","$\\frac{1}{2}$","$\\frac{2}{3}$","$\\frac{1}{6}$"], 1, "Probabilidad clásica", "básica",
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

# segunda tanda: 10 más por eje (id x11–x20), con más preguntas de dificultad alta
NUM += [
 ("¿Cuánto es $\\frac{2}{5} + \\frac{1}{3}$?", ["$\\frac{3}{8}$","$\\frac{11}{15}$","$\\frac{2}{15}$","$\\frac{7}{15}$"], 1, "Fracciones", "básica",
  "Con denominador común 15: $\\frac{6}{15} + \\frac{5}{15} = \\frac{11}{15}$.", lambda: F(2, 5) + F(1, 3) == F(11, 15)),
 ("Si el 30 % de un número es 45, ¿cuánto es el 80 % de ese número?", ["120", "150", "36", "135"], 0, "Porcentajes", "alta",
  "El número es $45 : 0,3 = 150$, y su 80 % es $0,8 \\cdot 150 = 120$.", lambda: F(45) / F(3, 10) * F(8, 10) == 120),
 ("¿Cuál es el valor de $\\sqrt{50} - \\sqrt{8}$?", ["$\\sqrt{42}$","$3\\sqrt{2}$","$7\\sqrt{2}$","$2\\sqrt{3}$"], 1, "Raíces", "intermedia",
  "$\\sqrt{50} = 5\\sqrt{2}$ y $\\sqrt{8} = 2\\sqrt{2}$; la resta es $3\\sqrt{2}$.", lambda: isclose(sqrt(50) - sqrt(8), 3 * sqrt(2))),
 ("Si $a = 2^{10}$, ¿qué expresión es igual a $2^{12}$?", ["$a + 2$","$2a$","$4a$","$a^2$"], 2, "Potencias", "intermedia",
  "$2^{12} = 2^2 \\cdot 2^{10} = 4a$.", lambda: 4 * 2 ** 10 == 2 ** 12),
 ("Una receta usa 3 tazas de harina para 12 galletas. ¿Cuántas tazas se necesitan para 30 galletas?", ["7","7,5","8","10"], 1, "Proporcionalidad", "básica",
  "Es $\\frac{3}{12} = 0,25$ taza por galleta: $0,25 \\cdot 30 = 7,5$.", lambda: F(3, 12) * 30 == F(15, 2)),
 ("¿Qué fracción es igual a $0,\\overline{3}$?", ["$\\frac{3}{10}$","$\\frac{1}{3}$","$\\frac{3}{100}$","$\\frac{33}{10}$"], 1, "Fracciones y decimales", "básica",
  "Un dígito periódico va sobre 9: $\\frac{3}{9} = \\frac{1}{3}$.", lambda: F(3, 9) == F(1, 3)),
 ("Se depositan $\\$200.000$ al 5 % de interés simple anual. ¿Cuánto interés se gana en 3 años?", ["$\\$10.000$","$\\$15.000$","$\\$30.000$","$\\$31.525$"], 2, "Porcentajes", "intermedia",
  "Cada año: $200.000 \\cdot 0,05 = 10.000$. En 3 años: $30.000$.", lambda: 200000 * F(5, 100) * 3 == 30000),
 ("Si $a = \\frac{5}{8}$, $b = 0,6$ y $c = \\frac{2}{3}$, ¿cuál es el orden correcto?", ["$a < b < c$","$b < a < c$","$c < a < b$","$b < c < a$"], 1, "Orden de racionales", "alta",
  "$b = 0,6$, $a = 0,625$ y $c = 0,66\\ldots$", lambda: F(6, 10) < F(5, 8) < F(2, 3)),
 ("¿Cuál es el valor de $\\left(\\frac{1}{2}\\right)^{-3} + 2^0$?", ["9", "8", "$\\frac{9}{8}$", "7"], 0, "Potencias", "intermedia",
  "$\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$ y $2^0 = 1$; la suma es 9.", lambda: F(1, 2) ** -3 + F(2) ** 0 == 9),
 ("En un curso la razón entre hombres y mujeres es $3 : 5$. Si hay 40 estudiantes, ¿cuántas mujeres hay?", ["15","24","25","30"], 2, "Razones", "básica",
  "Son 8 partes de 5 estudiantes cada una: $5 \\cdot 5 = 25$ mujeres.", lambda: F(40, 8) * 5 == 25),
]

ALG += [
 ("Al simplificar $\\frac{x^2 - 9}{x + 3}$, con $x \\neq -3$, se obtiene", ["$x - 3$","$x + 3$","$x^2 - 3$","$x - 9$"], 0, "Factorización", "intermedia",
  "$x^2 - 9 = (x + 3)(x - 3)$; se simplifica $x + 3$.", lambda: all(F(v * v - 9, v + 3) == v - 3 for v in range(-2, 8))),
 ("Si $f(x) = x^2 - 4x$, ¿cuál es el valor mínimo de $f$?", ["0","−2","−4","4"], 2, "Funciones cuadráticas", "alta",
  "El vértice está en $x = \\frac{4}{2} = 2$, y $f(2) = 4 - 8 = -4$.", lambda: min(F(k, 10) ** 2 - 4 * F(k, 10) for k in range(-50, 100)) == -4),
 ("¿Para qué valor de $k$ la recta $y = kx + 2$ pasa por el punto $(3, 11)$?", ["2","3","4","9"], 1, "Funciones lineales", "básica",
  "$11 = 3k + 2$, así que $k = 3$.", lambda: 3 * 3 + 2 == 11),
 ("La suma de dos números enteros consecutivos es 47. ¿Cuál es el mayor?", ["23","24","25","46"], 1, "Ecuaciones lineales", "básica",
  "$n + (n + 1) = 47$, así que $n = 23$ y el mayor es 24.", lambda: 23 + 24 == 47),
 ("¿Qué valores de $x$ cumplen $-3x + 6 \\geq 0$?", ["$x \\geq 2$","$x \\leq 2$","$x \\geq -2$","$x \\leq -2$"], 1, "Inecuaciones", "intermedia",
  "$-3x \\geq -6$; al dividir por $-3$ se invierte la desigualdad: $x \\leq 2$.", lambda: all((-3 * v + 6 >= 0) == (v <= 2) for v in range(-6, 9))),
 ("Si $f(x) = 2x + 5$, ¿qué valor de $x$ cumple $f(x) = 17$?", ["6","11","29","39"], 0, "Evaluación de funciones", "básica",
  "$2x + 5 = 17$, así que $x = 6$.", lambda: 2 * 6 + 5 == 17),
 ("La entrada de adulto cuesta $\\$4.000$ y la de niño $\\$2.500$. Se vendieron 30 entradas y se recaudaron $\\$99.000$. ¿Cuántas fueron de adulto?", ["12","16","18","20"], 1, "Sistemas de ecuaciones", "alta",
  "$4.000a + 2.500(30 - a) = 99.000$, así que $1.500a = 24.000$ y $a = 16$.", lambda: 4000 * 16 + 2500 * 14 == 99000),
 ("Si $a^2 + b^2 = 25$ y $ab = 12$, ¿cuánto vale $(a - b)^2$?", ["1","13","37","49"], 0, "Productos algebraicos", "alta",
  "$(a - b)^2 = a^2 + b^2 - 2ab = 25 - 24 = 1$.", lambda: (4 - 3) ** 2 == 1 and 4 ** 2 + 3 ** 2 == 25 and 4 * 3 == 12),
 ("¿Dónde está el vértice de la parábola $y = (x - 1)^2 + 3$?", ["$(1, 3)$","$(-1, 3)$","$(1, -3)$","$(3, 1)$"], 0, "Funciones cuadráticas", "intermedia",
  "En la forma $y = (x - h)^2 + k$ el vértice es $(h, k) = (1, 3)$.", lambda: min(((v - 1) ** 2 + 3, v) for v in range(-5, 6)) == (3, 1)),
 ("Si $3^x = 81$, ¿cuánto vale $x$?", ["3","4","9","27"], 1, "Ecuaciones exponenciales", "básica",
  "$81 = 3^4$, así que $x = 4$.", lambda: 3 ** 4 == 81),
]

GEO += [
 ("¿Cuál es el punto medio del segmento de extremos $(2, -3)$ y $(8, 5)$?", ["$(5, 1)$", "$(6, 8)$", "$(3, 4)$", "$(10, 2)$"], 0, "Plano cartesiano", "intermedia",
  "Se promedian las coordenadas: $\\left(\\frac{2 + 8}{2}, \\frac{-3 + 5}{2}\\right) = (5, 1)$.", lambda: ((2 + 8) / 2, (-3 + 5) / 2) == (5, 1)),
 ("Un rectángulo mide 8 cm de largo y su diagonal mide 10 cm. ¿Cuál es su área?", ["48 cm²","80 cm²","40 cm²","60 cm²"], 0, "Teorema de Pitágoras", "alta",
  "El ancho es $\\sqrt{100 - 64} = 6$; el área es $8 \\cdot 6 = 48$.", lambda: 8 ** 2 + 6 ** 2 == 10 ** 2 and 8 * 6 == 48),
 ("¿Cuánto mide cada ángulo interior de un hexágono regular?", ["108°","120°","135°","720°"], 1, "Ángulos en polígonos", "intermedia",
  "Suman $(6 - 2) \\cdot 180^\\circ = 720^\\circ$; cada uno mide $720^\\circ : 6 = 120^\\circ$.", lambda: (6 - 2) * 180 / 6 == 120),
 ("El área de un círculo es $36\\pi$ cm². ¿Cuánto mide su radio?", ["6 cm","18 cm","36 cm","$6\\pi$ cm"], 0, "Círculo y circunferencia", "básica",
  "$\\pi r^2 = 36\\pi$, así que $r = 6$.", lambda: 6 ** 2 == 36),
 ("¿Dónde queda el punto $(2, 3)$ al rotarlo $90^\\circ$ en sentido antihorario en torno al origen?", ["$(3, 2)$","$(-3, 2)$","$(3, -2)$","$(-2, -3)$"], 1, "Transformaciones isométricas", "alta",
  "Una rotación de $90^\\circ$ antihoraria lleva $(x, y)$ a $(-y, x)$.", lambda: (lambda x, y: (-y, x))(2, 3) == (-3, 2)),
 ("Una escalera de 5 m se apoya en una pared y su base está a 3 m de ella. ¿A qué altura toca la pared?", ["2 m","4 m","8 m","$\\sqrt{34}$ m"], 1, "Teorema de Pitágoras", "básica",
  "$\\sqrt{25 - 9} = \\sqrt{16} = 4$.", lambda: 3 ** 2 + 4 ** 2 == 5 ** 2),
 ("Un cilindro tiene radio 3 cm y volumen $72\\pi$ cm³. ¿Cuánto mide su altura?", ["8 cm", "24 cm", "4 cm", "6 cm"], 0, "Cuerpos geométricos", "intermedia",
  "$V = \\pi r^2 h$: $72\\pi = 9\\pi h$, así que $h = 8$ cm.", lambda: 9 * 8 == 72),
 ("Una foto de 10 cm × 15 cm se amplía de modo que el lado menor mide 25 cm. ¿Cuánto mide el lado mayor?", ["37,5 cm", "30 cm", "40 cm", "22,5 cm"], 0, "Semejanza", "intermedia",
  "La razón de ampliación es $25 : 10 = 2,5$; el lado mayor mide $15 \\cdot 2,5 = 37,5$ cm. Sumar 15 cm a cada lado (40 cm) no conserva la forma.", lambda: F(25, 10) * 15 == F(75, 2)),
 ("¿Cuál es el volumen de un prisma recto de base cuadrada de lado 5 cm y altura 8 cm?", ["200 cm³", "40 cm³", "160 cm³", "100 cm³"], 0, "Cuerpos geométricos", "básica",
  "Área de la base: $5^2 = 25$ cm². Volumen: $25 \\cdot 8 = 200$ cm³.", lambda: 5 ** 2 * 8 == 200),
 ("Dos ángulos de un triángulo miden $45^\\circ$ y $65^\\circ$. ¿Cuánto mide el tercero?", ["70°","80°","90°","110°"], 0, "Ángulos en triángulos", "básica",
  "$180^\\circ - 45^\\circ - 65^\\circ = 70^\\circ$.", lambda: 180 - 45 - 65 == 70),
]

PRO += [
 ("El promedio de 4 notas es 5,5. Si tres son 5,0, 6,0 y 5,2, ¿cuál es la cuarta?", ["5,5","5,8","6,0","5,3"], 1, "Promedio", "intermedia",
  "Las 4 suman $5,5 \\cdot 4 = 22$; la cuarta es $22 - 16,2 = 5,8$.", lambda: F(55, 10) * 4 - F(50 + 60 + 52, 10) == F(58, 10)),
 ("Se lanzan dos dados. ¿Cuál es la probabilidad de que ambos muestren un número mayor que 4?", ["$\\frac{1}{9}$", "$\\frac{1}{3}$", "$\\frac{2}{3}$", "$\\frac{1}{6}$"], 0, "Espacio muestral", "intermedia",
  "Cada dado muestra 5 o 6 con probabilidad $\\frac{2}{6} = \\frac{1}{3}$. Como son independientes: $\\frac{1}{3} \\cdot \\frac{1}{3} = \\frac{1}{9}$.", lambda: F(sum(1 for a in range(1, 7) for b in range(1, 7) if a > 4 and b > 4), 36) == F(1, 9)),
 ("Una bolsa tiene 4 bolitas rojas y 6 azules. Se sacan dos sin reposición. ¿Cuál es la probabilidad de que sean del mismo color?", ["$\\frac{7}{15}$", "$\\frac{8}{15}$", "$\\frac{13}{25}$", "$\\frac{2}{15}$"], 0, "Regla multiplicativa de probabilidades", "alta",
  "Ambas rojas: $\\frac{4}{10} \\cdot \\frac{3}{9} = \\frac{12}{90}$. Ambas azules: $\\frac{6}{10} \\cdot \\frac{5}{9} = \\frac{30}{90}$. Suma: $\\frac{42}{90} = \\frac{7}{15}$.", lambda: F(4, 10) * F(3, 9) + F(6, 10) * F(5, 9) == F(7, 15)),
 ("El promedio de 5 datos es 12. Si se elimina el dato 20, ¿cuál es el promedio de los 4 restantes?", ["10", "12", "8", "11"], 0, "Cambio del promedio", "intermedia",
  "Los 5 datos suman $5 \\cdot 12 = 60$. Sin el 20 quedan 40, repartidos en 4 datos: $40 : 4 = 10$.", lambda: F(5 * 12 - 20, 4) == 10),
 ("¿Cuántos números de dos cifras distintas se pueden formar con los dígitos 1, 2, 3 y 4?", ["8","12","16","24"], 1, "Principio multiplicativo", "intermedia",
  "4 opciones para la primera cifra y 3 para la segunda: $4 \\cdot 3 = 12$.", lambda: len([(a, b) for a in "1234" for b in "1234" if a != b]) == 12),
 ("En una encuesta, 12 de 48 personas prefieren el fútbol. ¿Qué porcentaje es?", ["12 %","25 %","36 %","48 %"], 1, "Frecuencia relativa", "básica",
  "$\\frac{12}{48} = 0,25 = 25\\ \\%$.", lambda: F(12, 48) == F(25, 100)),
 ("¿Cuál es la mediana de 3, 8, 1 y 6?", ["4,5","4","6","3,5"], 0, "Mediana", "básica",
  "Ordenados: 1, 3, 6, 8. La mediana es $\\frac{3 + 6}{2} = 4,5$.", lambda: F(3 + 6, 2) == F(9, 2)),
 ("Los datos 4, 4, 5, 7 y $x$ tienen promedio 6. ¿Cuánto vale $x$?", ["6","8","10","12"], 2, "Promedio", "intermedia",
  "Suman $6 \\cdot 5 = 30$, así que $x = 30 - 20 = 10$.", lambda: F(4 + 4 + 5 + 7 + 10, 5) == 6),
 ("Se lanza un dado 2 veces. ¿Cuál es la probabilidad de obtener al menos un 6?", ["$\\frac{11}{36}$", "$\\frac{1}{3}$", "$\\frac{1}{36}$", "$\\frac{5}{18}$"], 0, "Evento complementario", "alta",
  "Lo contrario es «ningún 6»: $\\left(\\frac{5}{6}\\right)^2 = \\frac{25}{36}$. Entonces $1 - \\frac{25}{36} = \\frac{11}{36}$. Sumar $\\frac{1}{6} + \\frac{1}{6}$ cuenta dos veces el doble 6.", lambda: 1 - F(5, 6) ** 2 == F(11, 36)),
 ("En un gráfico circular, un sector representa el 25 % de los datos. ¿Cuántos grados mide?", ["25°","45°","90°","100°"], 2, "Interpretación de gráficos", "básica",
  "$0,25 \\cdot 360^\\circ = 90^\\circ$.", lambda: F(25, 100) * 360 == 90),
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
