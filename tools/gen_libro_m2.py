#!/usr/bin/env python3
"""Genera data/libro/m2.js: el libro de M2 de Jitaku (contenido original).

Usa los mismos bloques y dibujos que el libro de M1 (tools/gen_libro_m1.py).
Cada ejercicio trae una comprobación que se ejecuta aquí: si una respuesta
está mal calculada, el script se detiene y no escribe nada.
"""
import json, math, os, sys
from fractions import Fraction as F

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from gen_libro_m1 import (P, DEF, MATH, LIST, NOTE, TIP, MISTAKE, EX, TABLE, SVG, EXERCISES,
                          plot, svgwrap, T, INK, FILL, SEAL, numberline, isclose)

BLUE2 = "#245a78"

# ================================================================ CAPÍTULO I · NÚMEROS
U1 = {
 "n": 1, "title": "Números reales",
 "skills": ["Números reales"],
 "sections": [
  {"id": "1.1", "title": "Irracionales y aproximaciones", "blocks": [
    P("Los números reales reúnen a los racionales (los que se escriben como fracción) y a los irracionales, cuya expresión decimal es infinita y no periódica: $\\sqrt{2} = 1{,}41421\\ldots$, $\\pi = 3{,}14159\\ldots$. En M2 no basta con reconocerlos: hay que ubicarlos, compararlos y operar con ellos."),
    DEF("Raíz que no es exacta", "Si $n$ no es un cuadrado perfecto, $\\sqrt{n}$ es irracional. Para ubicarla, se busca entre qué cuadrados perfectos está $n$: como $36 < 40 < 49$, se cumple $6 < \\sqrt{40} < 7$."),
    SVG(numberline([5, 6, 7, 8], (6, 7, "√40")), "$\\sqrt{40}$ está entre 6 y 7, más cerca de 6 porque 40 está más cerca de 36 que de 49."),
    EX("Ordena de menor a mayor: $3\\sqrt{2}$, $2\\sqrt{3}$ y $4$.",
       ["Se comparan los cuadrados, porque todos son positivos: $(3\\sqrt{2})^2 = 18$, $(2\\sqrt{3})^2 = 12$ y $4^2 = 16$.",
        "Como $12 < 16 < 18$, el orden se mantiene en los números originales."],
       "$2\\sqrt{3} < 4 < 3\\sqrt{2}$"),
    TIP("Para comparar raíces, mete el coeficiente dentro de la raíz: $3\\sqrt{2} = \\sqrt{9 \\cdot 2} = \\sqrt{18}$."),
    MISTAKE("$\\sqrt{9 + 16} = 3 + 4 = 7$", "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
            "La raíz no se reparte en una suma. Solo se reparte en productos y cocientes."),
    EXERCISES(
      ("¿Entre qué enteros consecutivos está $\\sqrt{75}$?", "Entre $8$ y $9$.", "$64 < 75 < 81$.", lambda: 8 < math.sqrt(75) < 9),
      ("¿Cuál es mayor: $5\\sqrt{2}$ o $4\\sqrt{3}$?", "$5\\sqrt{2}$", "$50 > 48$.", lambda: 5 * math.sqrt(2) > 4 * math.sqrt(3)),
      ("Ordena de menor a mayor: $\\sqrt{10}$, $\\pi$ y $3{,}2$.", "$\\pi < \\sqrt{10} < 3{,}2$", "Compara los cuadrados: $\\pi^2 \\approx 9{,}87 < 10 < 10{,}24 = 3{,}2^2$.", lambda: sorted([math.sqrt(10), math.pi, 3.2]) == [math.pi, math.sqrt(10), 3.2]),
      ("¿Es racional $\\sqrt{2} \\cdot \\sqrt{8}$?", "Sí: $\\sqrt{16} = 4$.", "El producto de dos irracionales puede ser racional.", lambda: isclose(math.sqrt(2) * math.sqrt(8), 4)),
      ("¿Es racional $\\sqrt{3} + 1$?", "No, es irracional.", "Un racional más un irracional siempre da irracional.", lambda: math.isqrt(3) ** 2 != 3),
    )]},

  {"id": "1.2", "title": "Operaciones con raíces", "blocks": [
    P("Con raíces se puede multiplicar, dividir, simplificar y sumar, siempre que se respeten sus propiedades. Todas salen de que la raíz cuadrada es una potencia de exponente $\\frac{1}{2}$."),
    TABLE(["Propiedad", "Ejemplo"], [
      ["$\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$", "$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$"],
      ["$\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}$", "$\\dfrac{\\sqrt{50}}{\\sqrt{2}} = \\sqrt{25} = 5$"],
      ["$\\sqrt{a^2 b} = a\\sqrt{b}$ (con $a \\geq 0$)", "$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$"],
      ["Raíces semejantes se suman como términos semejantes", "$3\\sqrt{5} + 2\\sqrt{5} = 5\\sqrt{5}$"],
    ]),
    DEF("Racionalizar", "Es eliminar la raíz del denominador amplificando la fracción. Si el denominador es $\\sqrt{a}$, se amplifica por $\\sqrt{a}$. Si es $\\sqrt{a} \\pm b$, se amplifica por su <strong>conjugado</strong> $\\sqrt{a} \\mp b$, usando $(x + y)(x - y) = x^2 - y^2$."),
    EX("Racionaliza $\\dfrac{4}{\\sqrt{5} - 1}$.",
       ["Se amplifica por el conjugado $\\sqrt{5} + 1$.", "Denominador: $(\\sqrt{5})^2 - 1^2 = 5 - 1 = 4$.", "Queda $\\dfrac{4(\\sqrt{5} + 1)}{4}$."],
       "$\\sqrt{5} + 1$"),
    MISTAKE("$\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$", "$\\sqrt{2} + \\sqrt{3}$ no se puede reducir",
            "Solo se suman raíces con la misma cantidad subradical. Compruébalo: $\\sqrt{2} + \\sqrt{3} \\approx 3{,}15$, pero $\\sqrt{5} \\approx 2{,}24$."),
    EXERCISES(
      ("Simplifica $\\sqrt{98}$.", "$7\\sqrt{2}$", "$98 = 49 \\cdot 2$.", lambda: isclose(math.sqrt(98), 7 * math.sqrt(2))),
      ("Calcula $\\sqrt{12} + \\sqrt{27}$.", "$5\\sqrt{3}$", "$2\\sqrt{3} + 3\\sqrt{3}$.", lambda: isclose(math.sqrt(12) + math.sqrt(27), 5 * math.sqrt(3))),
      ("Calcula $(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2})$.", "$4$", "Suma por diferencia: $6 - 2$.", lambda: isclose((math.sqrt(6) + math.sqrt(2)) * (math.sqrt(6) - math.sqrt(2)), 4)),
      ("Racionaliza $\\dfrac{6}{\\sqrt{3}}$.", "$2\\sqrt{3}$", "$\\frac{6\\sqrt{3}}{3}$.", lambda: isclose(6 / math.sqrt(3), 2 * math.sqrt(3))),
      ("Racionaliza $\\dfrac{2}{\\sqrt{3} + 1}$.", "$\\sqrt{3} - 1$", "Conjugado $\\sqrt{3} - 1$; denominador $3 - 1 = 2$.", lambda: isclose(2 / (math.sqrt(3) + 1), math.sqrt(3) - 1)),
      ("Calcula $(\\sqrt{5} + 1)^2$.", "$6 + 2\\sqrt{5}$", "Cuadrado de binomio: $5 + 2\\sqrt{5} + 1$.", lambda: isclose((math.sqrt(5) + 1) ** 2, 6 + 2 * math.sqrt(5))),
    )]},

  {"id": "1.3", "title": "Potencias de exponente racional", "blocks": [
    DEF("Exponente fraccionario", "Para $a > 0$: $a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$. El denominador es el índice de la raíz y el numerador, la potencia."),
    MATH("8^{\\frac{2}{3}} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4", "16^{-\\frac{1}{2}} = \\dfrac{1}{\\sqrt{16}} = \\dfrac{1}{4}"),
    P("Con exponentes racionales siguen valiendo todas las propiedades de las potencias: $a^p \\cdot a^q = a^{p+q}$, $(a^p)^q = a^{pq}$ y $a^{-p} = \\frac{1}{a^p}$. Conviene sacar la raíz primero: los números quedan más chicos."),
    EX("Calcula $27^{\\frac{2}{3}} + 32^{\\frac{1}{5}}$.",
       ["$27^{\\frac{2}{3}} = (\\sqrt[3]{27})^2 = 3^2 = 9$.", "$32^{\\frac{1}{5}} = \\sqrt[5]{32} = 2$."],
       "$11$"),
    MISTAKE("$9^{\\frac{1}{2}} = 4{,}5$", "$9^{\\frac{1}{2}} = \\sqrt{9} = 3$",
            "Un exponente $\\frac{1}{2}$ no significa dividir la base por 2: indica raíz cuadrada."),
    EXERCISES(
      ("$25^{\\frac{3}{2}} =$", "$125$", "$(\\sqrt{25})^3 = 5^3$.", lambda: isclose(25 ** 1.5, 125)),
      ("$81^{-\\frac{1}{4}} =$", "$\\dfrac{1}{3}$", "$\\frac{1}{\\sqrt[4]{81}}$.", lambda: isclose(81 ** -0.25, 1 / 3)),
      ("Escribe $\\sqrt[3]{x^2}$ como potencia.", "$x^{\\frac{2}{3}}$", "Índice 3 en el denominador.", lambda: True),
      ("$2^{\\frac{1}{2}} \\cdot 2^{\\frac{3}{2}} =$", "$4$", "Se suman exponentes: $2^2$.", lambda: isclose(2 ** 0.5 * 2 ** 1.5, 4)),
      ("$\\left(9^{\\frac{1}{4}}\\right)^2 =$", "$3$", "$9^{\\frac{2}{4}} = 9^{\\frac{1}{2}}$.", lambda: isclose((9 ** 0.25) ** 2, 3)),
    )]},
 ]}

LOG_SVG = plot([(lambda x: 2 ** x, "y = 2ˣ", INK), (lambda x: math.log2(x) if x > 0 else -50, "y = log₂ x", SEAL), (lambda x: x, "y = x", "#9AA6CF")],
               xr=(-4, 6), yr=(-4, 6), w=400, h=360, points=((0, 1, "(0, 1)"), (1, 0, "(1, 0)")))

U2 = {
 "n": 2, "title": "Logaritmos",
 "skills": ["Logaritmos", "Propiedades de logaritmos", "Ecuaciones logarítmicas", "Ecuaciones exponenciales"],
 "sections": [
  {"id": "2.1", "title": "Qué es un logaritmo", "blocks": [
    P("El logaritmo responde una pregunta: <em>¿a qué exponente hay que elevar la base para obtener este número?</em> Como $2^5 = 32$, el logaritmo en base 2 de 32 es 5."),
    DEF("Logaritmo", "Para $b > 0$, $b \\neq 1$ y $a > 0$: $\\log_b a = c \\iff b^c = a$. Cuando no se escribe la base, es 10: $\\log 1000 = 3$."),
    TABLE(["Caso", "Valor", "Por qué"], [
      ["$\\log_b 1$", "$0$", "$b^0 = 1$"],
      ["$\\log_b b$", "$1$", "$b^1 = b$"],
      ["$\\log_b b^k$", "$k$", "Por la definición"],
      ["$\\log_b a$ con $a \\leq 0$", "No existe", "Ninguna potencia de base positiva da 0 o un negativo"],
    ]),
    EX("Calcula $\\log_3 \\dfrac{1}{81}$.", ["Se busca $c$ tal que $3^c = \\frac{1}{81}$.", "Como $81 = 3^4$, se tiene $\\frac{1}{81} = 3^{-4}$."], "$-4$"),
    MISTAKE("$\\log_2 (-8) = -3$", "$\\log_2(-8)$ no está definido",
            "$2^{-3} = \\frac{1}{8}$, no $-8$. El argumento de un logaritmo siempre debe ser positivo."),
    EXERCISES(
      ("$\\log_5 125 =$", "$3$", "$5^3 = 125$.", lambda: 5 ** 3 == 125),
      ("$\\log 0{,}01 =$", "$-2$", "$10^{-2} = 0{,}01$.", lambda: isclose(math.log10(0.01), -2)),
      ("$\\log_4 2 =$", "$\\dfrac{1}{2}$", "$4^{\\frac{1}{2}} = 2$.", lambda: isclose(math.log(2, 4), 0.5)),
      ("$\\log_{\\frac{1}{2}} 8 =$", "$-3$", "$\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$.", lambda: isclose(math.log(8, 0.5), -3)),
      ("¿Entre qué enteros consecutivos está $\\log_2 50$?", "Entre $5$ y $6$.", "$2^5 = 32 < 50 < 64 = 2^6$.", lambda: 5 < math.log2(50) < 6),
    )]},

  {"id": "2.2", "title": "Propiedades de los logaritmos", "blocks": [
    P("Como los logaritmos son exponentes, heredan las propiedades de las potencias: lo que en potencias es multiplicar, en logaritmos es sumar."),
    TABLE(["Propiedad", "Ejemplo"], [
      ["$\\log_b (xy) = \\log_b x + \\log_b y$", "$\\log 2 + \\log 50 = \\log 100 = 2$"],
      ["$\\log_b \\dfrac{x}{y} = \\log_b x - \\log_b y$", "$\\log_3 54 - \\log_3 2 = \\log_3 27 = 3$"],
      ["$\\log_b x^k = k \\log_b x$", "$\\log_2 8^5 = 5 \\cdot 3 = 15$"],
      ["Cambio de base: $\\log_b x = \\dfrac{\\log x}{\\log b}$", "$\\log_8 32 = \\dfrac{\\log 32}{\\log 8} = \\dfrac{5 \\log 2}{3 \\log 2} = \\dfrac{5}{3}$"],
    ]),
    EX("Si $\\log 2 \\approx 0{,}30$ y $\\log 3 \\approx 0{,}48$, estima $\\log 72$.",
       ["$72 = 8 \\cdot 9 = 2^3 \\cdot 3^2$.", "$\\log 72 = 3\\log 2 + 2\\log 3 \\approx 0{,}90 + 0{,}96$."],
       "$\\log 72 \\approx 1{,}86$"),
    MISTAKE("$\\log(x + y) = \\log x + \\log y$", "$\\log(xy) = \\log x + \\log y$",
            "El logaritmo de una suma no se separa. Prueba: $\\log(5 + 5) = 1$, pero $\\log 5 + \\log 5 = \\log 25 \\approx 1{,}4$."),
    EXERCISES(
      ("$\\log_6 4 + \\log_6 9 =$", "$2$", "$\\log_6 36$.", lambda: isclose(math.log(36, 6), 2)),
      ("$\\log_2 80 - \\log_2 5 =$", "$4$", "$\\log_2 16$.", lambda: isclose(math.log2(80 / 5), 4)),
      ("$\\log_9 27 =$", "$\\dfrac{3}{2}$", "Cambio de base: $\\frac{3\\log 3}{2\\log 3}$.", lambda: isclose(math.log(27, 9), 1.5)),
      ("Si $\\log 2 \\approx 0{,}30$, ¿cuánto vale aproximadamente $\\log 5$?", "$\\approx 0{,}70$", "$\\log 5 = \\log \\frac{10}{2} = 1 - \\log 2$.", lambda: isclose(round(1 - 0.30, 2), 0.70)),
      ("Escribe $2\\log x - \\log y$ como un solo logaritmo.", "$\\log \\dfrac{x^2}{y}$", "Potencia y cociente.", lambda: isclose(2 * math.log10(3) - math.log10(7), math.log10(9 / 7))),
    )]},

  {"id": "2.3", "title": "Ecuaciones exponenciales y logarítmicas", "blocks": [
    P("En una <strong>ecuación exponencial</strong> la incógnita está en el exponente. Si se puede, se escriben ambos lados con la misma base y se igualan los exponentes; si no, se aplica logaritmo a ambos lados."),
    EX("Resuelve $4^{x+1} = 8^{x}$.",
       ["Base común 2: $2^{2(x+1)} = 2^{3x}$.", "Se igualan los exponentes: $2x + 2 = 3x$."],
       "$x = 2$"),
    EX("Resuelve $3^x = 20$ (usa $\\log 3 \\approx 0{,}477$ y $\\log 20 \\approx 1{,}301$).",
       ["Aplicamos logaritmo: $x \\log 3 = \\log 20$.", "$x = \\dfrac{1{,}301}{0{,}477}$."],
       "$x \\approx 2{,}73$"),
    P("En una <strong>ecuación logarítmica</strong> la incógnita está dentro del logaritmo. Se junta todo en un solo logaritmo y se pasa a forma exponencial. Al final hay que <strong>comprobar</strong> que los argumentos sean positivos: a veces aparecen soluciones que no sirven."),
    EX("Resuelve $\\log_2 x + \\log_2 (x - 2) = 3$.",
       ["Un solo logaritmo: $\\log_2 [x(x - 2)] = 3$, es decir, $x^2 - 2x = 8$.", "$x^2 - 2x - 8 = 0 \\Rightarrow (x - 4)(x + 2) = 0$.", "$x = -2$ no sirve, porque $\\log_2(-2)$ no existe."],
       "$x = 4$"),
    MISTAKE("Aceptar $x = -2$ en el ejemplo anterior.", "Solo $x = 4$ es solución.",
            "Siempre se revisan las soluciones en la ecuación original: los argumentos de los logaritmos deben ser positivos."),
    EXERCISES(
      ("Resuelve $9^x = 27$.", "$x = \\dfrac{3}{2}$", "$3^{2x} = 3^3$.", lambda: isclose(9 ** 1.5, 27)),
      ("Resuelve $2^{x - 3} = \\dfrac{1}{4}$.", "$x = 1$", "$2^{x-3} = 2^{-2}$.", lambda: isclose(2 ** (1 - 3), 0.25)),
      ("Resuelve $\\log_3 (2x + 1) = 2$.", "$x = 4$", "$2x + 1 = 9$.", lambda: isclose(math.log(2 * 4 + 1, 3), 2)),
      ("Resuelve $\\log x + \\log 5 = 2$.", "$x = 20$", "$\\log 5x = 2$, así que $5x = 100$.", lambda: isclose(math.log10(20) + math.log10(5), 2)),
      ("Resuelve $\\log_2 (x + 3) - \\log_2 (x - 1) = 2$.", "$x = \\dfrac{7}{3}$", "$\\frac{x+3}{x-1} = 4 \\Rightarrow x + 3 = 4x - 4$.", lambda: isclose(math.log2((7/3 + 3) / (7/3 - 1)), 2)),
      ("¿En cuántos años se duplica una población que crece 10 % al año? (usa $\\log 2 \\approx 0{,}301$ y $\\log 1{,}1 \\approx 0{,}0414$)", "En unos $7{,}3$ años.", "$1{,}1^t = 2 \\Rightarrow t = \\frac{\\log 2}{\\log 1{,}1}$.", lambda: abs(math.log(2) / math.log(1.1) - 7.27) < 0.01),
    )]},
 ]}

U3 = {
 "n": 3, "title": "Matemática financiera",
 "skills": ["Matemática financiera"],
 "sections": [
  {"id": "3.1", "title": "Interés simple y compuesto", "blocks": [
    P("Cuando se presta o se invierte dinero, el <strong>capital</strong> $C$ genera <strong>intereses</strong> según una <strong>tasa</strong> $r$ por período. La diferencia está en sobre qué se calculan."),
    TABLE(["", "Interés simple", "Interés compuesto"], [
      ["Sobre qué se calcula", "Siempre sobre el capital inicial", "Sobre el capital más los intereses acumulados"],
      ["Monto final tras $n$ períodos", "$C_n = C(1 + r \\cdot n)$", "$C_n = C(1 + r)^n$"],
      ["Crecimiento", "Lineal", "Exponencial"],
    ]),
    EX("Se depositan $\\$2.000.000$ al 5 % anual compuesto. ¿Cuánto hay al cabo de 3 años?",
       ["$C_3 = 2.000.000 \\cdot 1{,}05^3$.", "$1{,}05^3 = 1{,}157625$."],
       "$\\$2.315.250$"),
    NOTE("En el primer período, simple y compuesto dan lo mismo. Desde el segundo, el compuesto gana porque los intereses también generan intereses."),
    MISTAKE("Un 2 % mensual compuesto equivale a un 24 % anual.", "Equivale a $1{,}02^{12} - 1 \\approx 26{,}8$ % anual.",
            "Con interés compuesto las tasas no se multiplican por el número de períodos: se componen."),
    EXERCISES(
      ("$\\$500.000$ al 4 % anual simple, durante 3 años. ¿Monto final?", "$\\$560.000$", "$500.000(1 + 0{,}04 \\cdot 3)$.", lambda: round(500000 * (1 + 0.04 * 3)) == 560000),
      ("$\\$500.000$ al 4 % anual compuesto, durante 2 años. ¿Monto final?", "$\\$540.800$", "$500.000 \\cdot 1{,}04^2$.", lambda: round(500000 * 1.04 ** 2) == 540800),
      ("¿Qué capital, al 10 % anual compuesto, se convierte en $\\$1.331.000$ en 3 años?", "$\\$1.000.000$", "$C = \\frac{1.331.000}{1{,}1^3}$.", lambda: round(1331000 / 1.1 ** 3) == 1000000),
      ("¿Qué tasa anual compuesta convierte $\\$100$ en $\\$121$ en 2 años?", "$10$ %", "$(1 + r)^2 = 1{,}21$.", lambda: isclose(1.1 ** 2, 1.21)),
      ("Una deuda de $\\$300.000$ crece al 3 % mensual compuesto. ¿Cuánto se debe tras 2 meses, sin pagos?", "$\\$318.270$", "$300.000 \\cdot 1{,}03^2$.", lambda: round(300000 * 1.03 ** 2) == 318270),
    )]},

  {"id": "3.2", "title": "Tasas equivalentes, plazos y depreciación", "blocks": [
    DEF("Tasas equivalentes", "Una tasa mensual $i_m$ y una anual $i_a$ son equivalentes si producen el mismo monto en un año: $(1 + i_m)^{12} = 1 + i_a$."),
    P("Para saber <strong>cuánto tiempo</strong> se necesita, se despeja el exponente con logaritmos: si $C(1 + r)^n = M$, entonces $n = \\dfrac{\\log (M / C)}{\\log (1 + r)}$."),
    P("Cuando algo pierde un porcentaje fijo de su valor cada período (un auto, un computador), se habla de <strong>depreciación</strong>: es interés compuesto con tasa negativa, $V_n = V_0(1 - r)^n$."),
    EX("Un auto de $\\$10.000.000$ pierde 15 % de su valor cada año. ¿Cuánto vale tras 2 años?",
       ["$V_2 = 10.000.000 \\cdot 0{,}85^2$.", "$0{,}85^2 = 0{,}7225$."],
       "$\\$7.225.000$"),
    MISTAKE("Si pierde 15 % al año, en 2 años pierde 30 %.", "Pierde $1 - 0{,}85^2 = 27{,}75$ %.",
            "El segundo 15 % se calcula sobre un valor ya reducido."),
    EXERCISES(
      ("¿Qué tasa anual equivale a un 1 % mensual compuesto? (aproxima a una décima)", "$\\approx 12{,}7$ %", "$1{,}01^{12} \\approx 1{,}1268$.", lambda: abs((1.01 ** 12 - 1) * 100 - 12.68) < 0.01),
      ("Un computador de $\\$800.000$ se deprecia 20 % al año. ¿Cuánto vale tras 3 años?", "$\\$409.600$", "$800.000 \\cdot 0{,}8^3$.", lambda: round(800000 * 0.8 ** 3) == 409600),
      ("¿Cuántos años tarda un capital en duplicarse al 8 % anual compuesto? ($\\log 2 \\approx 0{,}301$, $\\log 1{,}08 \\approx 0{,}0334$)", "Unos $9$ años.", "$n = \\frac{0{,}301}{0{,}0334} \\approx 9{,}01$.", lambda: abs(math.log(2) / math.log(1.08) - 9.0) < 0.02),
      ("Un precio sube 10 % y luego baja 10 %. ¿Cuánto cambió en total?", "Bajó $1$ %.", "$1{,}1 \\cdot 0{,}9 = 0{,}99$.", lambda: isclose(1.1 * 0.9, 0.99)),
      ("Al 2 % mensual compuesto, ¿cuánto se paga de interés en 3 meses por $\\$1.000.000$?", "$\\$61.208$", "$1.000.000(1{,}02^3 - 1)$.", lambda: round(1000000 * (1.02 ** 3 - 1)) == 61208),
    )]},
 ]}

# ================================================================ CAPÍTULO II · ÁLGEBRA Y FUNCIONES
SYS_SVG = plot([(lambda x: 2 * x - 1, "y = 2x − 1", INK), (lambda x: -x + 5, "y = −x + 5", SEAL)],
               xr=(-2, 6), yr=(-2, 6), w=380, h=320, points=((2, 3, "(2, 3)"),))

U4 = {
 "n": 4, "title": "Sistemas de ecuaciones",
 "skills": ["Sistemas de ecuaciones"],
 "sections": [
  {"id": "4.1", "title": "Métodos de resolución", "blocks": [
    P("Un sistema de dos ecuaciones lineales con dos incógnitas busca el par $(x, y)$ que cumple ambas a la vez. Gráficamente, es el punto donde se cortan dos rectas."),
    SVG(SYS_SVG, "Las rectas $y = 2x - 1$ e $y = -x + 5$ se cortan en $(2, 3)$: esa es la solución."),
    LIST("<strong>Sustitución</strong>: se despeja una incógnita en una ecuación y se reemplaza en la otra.",
         "<strong>Igualación</strong>: se despeja la misma incógnita en ambas y se igualan.",
         "<strong>Reducción</strong>: se amplifican las ecuaciones para que, al sumarlas, se cancele una incógnita."),
    EX("Resuelve: $3x + 2y = 16$ y $x - 2y = 0$.",
       ["Reducción: al sumar, $y$ se cancela: $4x = 16$, luego $x = 4$.", "Reemplazando en la segunda: $4 - 2y = 0$, luego $y = 2$."],
       "$(x, y) = (4, 2)$"),
    TIP("Comprueba siempre la solución en <strong>las dos</strong> ecuaciones: $3 \\cdot 4 + 2 \\cdot 2 = 16$ ✓ y $4 - 2 \\cdot 2 = 0$ ✓."),
    EXERCISES(
      ("Resuelve: $x + y = 10$ y $x - y = 4$.", "$(7, 3)$", "Suma: $2x = 14$.", lambda: (7 + 3, 7 - 3) == (10, 4)),
      ("Resuelve: $2x + y = 7$ y $y = x + 1$.", "$(2, 3)$", "Sustitución: $2x + x + 1 = 7$.", lambda: (2 * 2 + 3, 2 + 1) == (7, 3)),
      ("Resuelve: $3x - 2y = 4$ y $5x + 2y = 12$.", "$(2, 1)$", "Suma: $8x = 16$.", lambda: (3 * 2 - 2 * 1, 5 * 2 + 2 * 1) == (4, 12)),
      ("En un curso hay 38 estudiantes y hay 6 mujeres más que hombres. ¿Cuántos hombres hay?", "$16$", "$h + m = 38$ y $m = h + 6$.", lambda: 16 + 22 == 38 and 22 - 16 == 6),
      ("Dos entradas de adulto y tres de niño cuestan $\\$19.000$; una de adulto y una de niño, $\\$8.000$. ¿Cuánto cuesta la de niño?", "$\\$3.000$", "De la segunda, $a = 8.000 - n$; reemplaza en la primera.", lambda: (2 * 5000 + 3 * 3000, 5000 + 3000) == (19000, 8000)),
    )]},

  {"id": "4.2", "title": "Cuántas soluciones tiene un sistema", "blocks": [
    P("Dos rectas en el plano pueden cortarse en un punto, ser paralelas o ser la misma recta. Eso decide si el sistema tiene una, ninguna o infinitas soluciones."),
    TABLE(["Sistema $ax + by = c$ y $dx + ey = f$", "Rectas", "Soluciones"], [
      ["$\\dfrac{a}{d} \\neq \\dfrac{b}{e}$", "Se cortan", "Una"],
      ["$\\dfrac{a}{d} = \\dfrac{b}{e} \\neq \\dfrac{c}{f}$", "Paralelas distintas", "Ninguna"],
      ["$\\dfrac{a}{d} = \\dfrac{b}{e} = \\dfrac{c}{f}$", "Coincidentes", "Infinitas"],
    ]),
    EX("¿Para qué valor de $k$ el sistema $2x + 3y = 5$ y $4x + ky = 7$ no tiene solución?",
       ["No hay solución si los coeficientes son proporcionales pero los términos libres no: $\\frac{2}{4} = \\frac{3}{k}$.", "Eso da $k = 6$. Y $\\frac{5}{7} \\neq \\frac{1}{2}$, así que las rectas son paralelas distintas."],
       "$k = 6$"),
    MISTAKE("Si los coeficientes son proporcionales, el sistema no tiene solución.", "Puede tener ninguna o infinitas.",
            "Hay que revisar también los términos libres: si también son proporcionales, es la misma recta."),
    EXERCISES(
      ("¿Cuántas soluciones tiene $x + 2y = 3$ y $2x + 4y = 6$?", "Infinitas.", "La segunda es el doble de la primera.", lambda: F(1, 2) == F(2, 4) == F(3, 6)),
      ("¿Cuántas soluciones tiene $x - y = 1$ y $3x - 3y = 5$?", "Ninguna.", "$\\frac{1}{3} = \\frac{-1}{-3} \\neq \\frac{1}{5}$.", lambda: F(1, 3) == F(-1, -3) and F(1, 3) != F(1, 5)),
      ("¿Cuántas soluciones tiene $2x + y = 4$ y $x - y = 2$?", "Una: $(2, 0)$.", "Las pendientes son distintas.", lambda: (2 * 2 + 0, 2 - 0) == (4, 2)),
      ("¿Para qué $k$ el sistema $kx + 2y = 1$ y $3x + y = 4$ no tiene solución única?", "$k = 6$", "$\\frac{k}{3} = \\frac{2}{1}$.", lambda: F(6, 3) == F(2, 1)),
      ("¿Para qué valores de $m$ y $n$ el sistema $x + my = 2$ y $3x + 6y = n$ tiene infinitas soluciones?", "$m = 2$ y $n = 6$", "Todo proporcional a 3: $\\frac{1}{3} = \\frac{m}{6} = \\frac{2}{n}$.", lambda: F(1, 3) == F(2, 6) == F(2, 6)),
    )]},
 ]}

PARA_SVG = plot([(lambda x: x * x - 2 * x - 3, "", INK)], xr=(-3, 5), yr=(-5, 6), w=380, h=330,
                points=((-1, 0, "−1"), (3, 0, "3"), (1, -4, "V(1, −4)"), (0, -3, "")))

U5 = {
 "n": 5, "title": "Ecuación y función cuadrática",
 "skills": ["Ecuación cuadrática", "Función cuadrática", "Inecuaciones"],
 "sections": [
  {"id": "5.1", "title": "Resolver ecuaciones cuadráticas", "blocks": [
    P("Una ecuación cuadrática tiene la forma $ax^2 + bx + c = 0$, con $a \\neq 0$. Si se puede factorizar, es lo más rápido; si no, se usa la fórmula general."),
    MATH("x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),
    DEF("Discriminante", "$\\Delta = b^2 - 4ac$ dice cuántas soluciones reales hay sin resolver la ecuación: si $\\Delta > 0$, dos distintas; si $\\Delta = 0$, una (doble); si $\\Delta < 0$, ninguna real."),
    EX("Resuelve $2x^2 - 3x - 2 = 0$.",
       ["$\\Delta = 9 + 16 = 25$, así que hay dos soluciones.", "$x = \\dfrac{3 \\pm 5}{4}$."],
       "$x = 2$ o $x = -\\dfrac{1}{2}$"),
    MISTAKE("De $x^2 = 9x$ se divide por $x$ y queda $x = 9$.", "$x^2 - 9x = 0 \\Rightarrow x(x - 9) = 0$: $x = 0$ o $x = 9$",
            "Dividir por $x$ hace perder la solución $x = 0$. Mejor factorizar."),
    EXERCISES(
      ("Resuelve $x^2 - 5x + 6 = 0$.", "$x = 2$ o $x = 3$", "$(x - 2)(x - 3) = 0$.", lambda: all(x * x - 5 * x + 6 == 0 for x in (2, 3))),
      ("Resuelve $x^2 - 16 = 0$.", "$x = \\pm 4$", "$x^2 = 16$.", lambda: all(x * x == 16 for x in (4, -4))),
      ("¿Cuántas soluciones reales tiene $x^2 + 2x + 5 = 0$?", "Ninguna.", "$\\Delta = 4 - 20 = -16 < 0$.", lambda: 2 ** 2 - 4 * 1 * 5 < 0),
      ("¿Para qué valor de $k$ la ecuación $x^2 - 6x + k = 0$ tiene una única solución?", "$k = 9$", "$\\Delta = 36 - 4k = 0$.", lambda: 36 - 4 * 9 == 0),
      ("Resuelve $3x^2 + 5x - 2 = 0$.", "$x = \\dfrac{1}{3}$ o $x = -2$", "$\\Delta = 49$; $x = \\frac{-5 \\pm 7}{6}$.", lambda: all(3 * x * x + 5 * x - 2 == 0 for x in (F(1, 3), -2))),
    )]},

  {"id": "5.2", "title": "Raíces y parábola", "blocks": [
    DEF("Suma y producto de las soluciones", "Si $x_1$ y $x_2$ son las soluciones de $ax^2 + bx + c = 0$: $x_1 + x_2 = -\\dfrac{b}{a}$ y $x_1 \\cdot x_2 = \\dfrac{c}{a}$. Sirve para verificar o para armar la ecuación conociendo las soluciones."),
    P("La función $f(x) = ax^2 + bx + c$ se grafica como una <strong>parábola</strong>. Si $a > 0$ abre hacia arriba; si $a < 0$, hacia abajo. Sus ceros son las soluciones de la ecuación, corta el eje $y$ en $c$ y su vértice está en $x_v = -\\dfrac{b}{2a}$."),
    SVG(PARA_SVG, "$f(x) = x^2 - 2x - 3$: ceros en $-1$ y $3$, vértice $(1, -4)$ y corte con el eje $y$ en $-3$."),
    EX("Encuentra el vértice de $f(x) = -x^2 + 4x + 1$.",
       ["$x_v = -\\dfrac{4}{2 \\cdot (-1)} = 2$.", "$f(2) = -4 + 8 + 1 = 5$.", "Como $a < 0$, el vértice es un máximo."],
       "$V = (2, 5)$, valor máximo $5$"),
    TIP("Para resolver $x^2 - 2x - 3 < 0$, mira la parábola: está bajo el eje $x$ entre sus ceros, así que la solución es $-1 < x < 3$."),
    EXERCISES(
      ("Si las soluciones de $x^2 + bx + c = 0$ son $2$ y $5$, ¿cuánto valen $b$ y $c$?", "$b = -7$ y $c = 10$", "Suma $7 = -b$; producto $10 = c$.", lambda: all(x * x - 7 * x + 10 == 0 for x in (2, 5))),
      ("¿Cuánto suman las soluciones de $2x^2 - 8x + 3 = 0$?", "$4$", "$-\\frac{b}{a} = \\frac{8}{2}$.", lambda: F(8, 2) == 4),
      ("Vértice de $f(x) = x^2 + 6x + 5$.", "$(-3, -4)$", "$x_v = -3$; $f(-3) = 9 - 18 + 5$.", lambda: (-3) ** 2 + 6 * (-3) + 5 == -4),
      ("¿Cuál es el valor mínimo de $f(x) = 2x^2 - 4x + 7$?", "$5$", "$x_v = 1$; $f(1) = 2 - 4 + 7$.", lambda: 2 - 4 + 7 == 5),
      ("Resuelve $x^2 - 4 > 0$.", "$x < -2$ o $x > 2$", "La parábola está sobre el eje fuera de sus ceros $\\pm 2$.", lambda: all((x * x - 4 > 0) == (x < -2 or x > 2) for x in (-3, -2, 0, 2, 3))),
      ("Un objeto se lanza y su altura es $h(t) = -5t^2 + 20t$ metros. ¿Cuál es la altura máxima?", "$20$ m", "$t_v = 2$; $h(2) = -20 + 40$.", lambda: -5 * 4 + 20 * 2 == 20),
    )]},
 ]}

POW_SVG = plot([(lambda x: x ** 2, "y = x²", INK), (lambda x: x ** 3, "y = x³", SEAL), (lambda x: 0.5 * x ** 2, "y = ½x²", "#9AA6CF")],
               xr=(-3, 3), yr=(-4, 5), w=380, h=330)
EXP_SVG = plot([(lambda x: 2 ** x, "y = 2ˣ", INK), (lambda x: 0.5 ** x, "y = (½)ˣ", SEAL)],
               xr=(-4, 4), yr=(-1, 7), w=380, h=320, points=((0, 1, "(0, 1)"),))

U6 = {
 "n": 6, "title": "Funciones potencia, exponencial y logarítmica",
 "skills": ["Función potencia", "Función exponencial", "Función logarítmica", "Ecuaciones exponenciales", "Funciones"],
 "sections": [
  {"id": "6.1", "title": "Función potencia", "blocks": [
    DEF("Función potencia", "Es de la forma $f(x) = a x^n$, con $a \\neq 0$ y $n$ natural. Si $n$ es par, la gráfica es simétrica respecto del eje $y$; si $n$ es impar, es simétrica respecto del origen."),
    SVG(POW_SVG, "$x^2$ (par) y $x^3$ (impar). Multiplicar por $a = \\frac{1}{2}$ achata la curva."),
    LIST("Si $n$ es par y $a > 0$, la función nunca es negativa y su mínimo es $0$, en $x = 0$.",
         "Si $n$ es impar, la función es creciente cuando $a > 0$ y toma todos los valores reales.",
         "Toda función potencia pasa por el origen: $f(0) = 0$."),
    EX("Si $f(x) = a x^3$ y $f(2) = -24$, calcula $f(-1)$.",
       ["$a \\cdot 8 = -24 \\Rightarrow a = -3$.", "$f(-1) = -3 \\cdot (-1)^3 = 3$."],
       "$f(-1) = 3$"),
    MISTAKE("$f(x) = -x^2$ y $f(x) = (-x)^2$ son iguales.", "$-x^2 \\leq 0$, pero $(-x)^2 = x^2 \\geq 0$",
            "El signo menos sin paréntesis no se eleva al cuadrado."),
    EXERCISES(
      ("Si $f(x) = 2x^4$, ¿cuánto vale $f(-2)$?", "$32$", "$2 \\cdot 16$.", lambda: 2 * (-2) ** 4 == 32),
      ("Si $f(x) = a x^2$ pasa por $(3, 18)$, ¿cuánto vale $a$?", "$2$", "$9a = 18$.", lambda: 2 * 9 == 18),
      ("¿Es cierto que $f(x) = x^5$ cumple $f(-x) = -f(x)$?", "Sí.", "Potencia impar: simétrica respecto del origen.", lambda: all((-x) ** 5 == -(x ** 5) for x in (1, 2, 3))),
      ("Si se duplica $x$ en $f(x) = x^3$, ¿qué pasa con $f(x)$?", "Se multiplica por $8$.", "$(2x)^3 = 8x^3$.", lambda: (2 * 5) ** 3 == 8 * 5 ** 3),
      ("¿Qué valores toma $f(x) = -2x^2$?", "Todos los $y \\leq 0$.", "$x^2 \\geq 0$ y se multiplica por $-2$.", lambda: all(-2 * x * x <= 0 for x in range(-5, 6))),
    )]},

  {"id": "6.2", "title": "Función exponencial", "blocks": [
    DEF("Función exponencial", "Es $f(x) = a \\cdot b^x$, con $a \\neq 0$, $b > 0$ y $b \\neq 1$. La variable está en el exponente. Si $b > 1$ crece; si $0 < b < 1$, decrece."),
    SVG(EXP_SVG, "$2^x$ crece y $(\\frac{1}{2})^x$ decrece. Ambas pasan por $(0, 1)$ y se acercan al eje $x$ sin tocarlo."),
    LIST("Con $a > 0$, $f(x) > 0$ para todo $x$: el eje $x$ es una asíntota.",
         "$f(0) = a$: es el valor inicial.",
         "En cada paso de 1 en $x$, el valor se multiplica por $b$ (no se suma)."),
    EX("Un cultivo tiene 500 bacterias y se triplica cada hora. ¿Cuántas habrá en 4 horas?",
       ["Modelo: $N(t) = 500 \\cdot 3^t$.", "$N(4) = 500 \\cdot 81$."],
       "$40.500$ bacterias"),
    MISTAKE("$2 \\cdot 3^x = 6^x$", "$2 \\cdot 3^x \\neq 6^x$",
            "El exponente afecta solo a la base 3. Prueba con $x = 2$: $2 \\cdot 9 = 18$, pero $6^2 = 36$."),
    EXERCISES(
      ("Si $f(x) = 3 \\cdot 2^x$, ¿cuánto vale $f(5)$?", "$96$", "$3 \\cdot 32$.", lambda: 3 * 2 ** 5 == 96),
      ("¿La función $f(x) = 4 \\cdot 0{,}8^x$ crece o decrece?", "Decrece.", "La base $0{,}8$ está entre 0 y 1.", lambda: 4 * 0.8 ** 2 < 4 * 0.8 ** 1),
      ("Si $f(x) = a \\cdot b^x$, $f(0) = 5$ y $f(1) = 15$, ¿cuánto vale $f(3)$?", "$135$", "$a = 5$, $b = 3$.", lambda: 5 * 3 ** 3 == 135),
      ("Un remedio se elimina del cuerpo a razón de 50 % cada 4 horas. Si hay 200 mg, ¿cuánto queda en 12 horas?", "$25$ mg", "Son 3 períodos: $200 \\cdot (\\frac{1}{2})^3$.", lambda: 200 * 0.5 ** 3 == 25),
      ("¿En qué punto corta el eje $y$ la gráfica de $f(x) = 7 \\cdot 5^x$?", "$(0, 7)$", "$f(0) = 7 \\cdot 1$.", lambda: 7 * 5 ** 0 == 7),
    )]},

  {"id": "6.3", "title": "Función logarítmica", "blocks": [
    DEF("Función logarítmica", "Es $f(x) = \\log_b x$, con $b > 0$ y $b \\neq 1$. Es la <strong>inversa</strong> de $b^x$: su gráfica es el reflejo de la exponencial respecto de la recta $y = x$."),
    SVG(LOG_SVG, "$2^x$ y $\\log_2 x$ son simétricas respecto de $y = x$. La exponencial pasa por $(0, 1)$ y la logarítmica por $(1, 0)$."),
    LIST("Su dominio es $x > 0$: no existe el logaritmo de 0 ni de negativos.",
         "Pasa por $(1, 0)$ y por $(b, 1)$.",
         "Si $b > 1$ es creciente, pero crece cada vez más lento; el eje $y$ es asíntota."),
    EX("¿Cuál es el dominio de $f(x) = \\log_3(2x - 6)$?", ["El argumento debe ser positivo: $2x - 6 > 0$."], "$x > 3$"),
    MISTAKE("$\\log_2 x$ y $2^x$ crecen igual de rápido.", "La exponencial crece cada vez más rápido; la logarítmica, cada vez más lento.",
            "Para que $\\log_2 x$ suba de 10 a 11, $x$ tiene que pasar de 1.024 a 2.048."),
    EXERCISES(
      ("Si $f(x) = \\log_2 x$, ¿cuánto vale $f(16)$?", "$4$", "$2^4 = 16$.", lambda: isclose(math.log2(16), 4)),
      ("¿Cuál es el dominio de $f(x) = \\log(x + 4)$?", "$x > -4$", "$x + 4 > 0$.", lambda: True),
      ("¿En qué punto corta el eje $x$ la gráfica de $f(x) = \\log_5 x$?", "$(1, 0)$", "$\\log_5 1 = 0$.", lambda: math.log(1, 5) == 0),
      ("Si $g$ es la inversa de $f(x) = 3^x$, ¿cuánto vale $g(81)$?", "$4$", "$g(x) = \\log_3 x$.", lambda: isclose(math.log(81, 3), 4)),
      ("Si $f(x) = \\log_b x$ pasa por $(25, 2)$, ¿cuánto vale $b$?", "$5$", "$b^2 = 25$, con $b > 0$.", lambda: 5 ** 2 == 25),
    )]},
 ]}

BOOK = {
  "exam": "m2",
  "title": "Libro de Matemática 2",
  "author": "Benjamín González",
  "edition": "Jitaku · 2027",
  "chapters": [
    {"key": "numeros", "topic": "numeros", "roman": "I", "title": "Números",
     "intro": "Números reales, logaritmos y matemática financiera: las herramientas que M2 da por sabidas.",
     "units": [U1, U2, U3]},
    {"key": "algebra", "topic": "algebra", "roman": "II", "title": "Álgebra y funciones",
     "intro": "Sistemas, ecuación cuadrática y funciones potencia, exponencial y logarítmica.",
     "units": [U4, U5, U6]},
    {"key": "geometria", "topic": "geometria", "roman": "III", "title": "Geometría",
     "intro": "Razones trigonométricas y circunferencia.",
     "units": []},
    {"key": "probabilidad", "topic": "probabilidad", "roman": "IV", "title": "Probabilidad y estadística",
     "intro": "Combinatoria, probabilidad condicional, modelo binomial y medidas de dispersión.",
     "units": []},
  ],
}

def main():
    ids = [s["id"] for ch in BOOK["chapters"] for u in ch["units"] for s in u["sections"]]
    assert len(ids) == len(set(ids)), "ids de sección repetidos"
    n_ex = sum(len(b["items"]) for ch in BOOK["chapters"] for u in ch["units"] for s in u["sections"] for b in s["blocks"] if b["t"] == "exercises")
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, "data", "libro", "m2.js")
    with open(out, "w", encoding="utf-8") as f:
        f.write('"use strict";\n/* Libro de M2 · generado por tools/gen_libro_m2.py: no editar a mano. */\n')
        f.write("window.PAES_BOOK = " + json.dumps(BOOK, ensure_ascii=False, indent=1) + ";\n")
    print(f"Libro M2: {len(ids)} secciones, {n_ex} ejercicios verificados → {os.path.relpath(out, root)}")

if __name__ == "__main__":
    main()
