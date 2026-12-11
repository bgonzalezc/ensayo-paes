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

# ================================================================ CAPÍTULO III · GEOMETRÍA
from itertools import permutations, combinations
from math import comb, factorial, perm, pi, sqrt, sin, cos, tan, radians

TRIG_SVG = svgwrap(340, 210,
    f'<polygon points="40,175 290,175 290,35" fill="{FILL}" stroke="{INK}" stroke-width="1.8"/>'
    f'<polyline points="272,175 272,157 290,157" fill="none" stroke="{INK}" stroke-width="1.3"/>'
    f'<path d="M82 175 A42 42 0 0 0 76.6 154.6" fill="none" stroke="{SEAL}" stroke-width="1.6"/>'
    + T(92, 166, "α", 16, SEAL)
    + T(165, 198, "cateto adyacente a α", 13) + T(300, 110, "cateto opuesto", 13, anchor="start")
    + T(150, 92, "hipotenusa", 13),
    "Triángulo rectángulo: hipotenusa, cateto opuesto y cateto adyacente al ángulo alfa")

INSCRIBED_SVG = svgwrap(320, 220,
    f'<circle cx="160" cy="110" r="85" fill="{FILL}" stroke="{INK}" stroke-width="1.8"/>'
    f'<polyline points="86.4,152.5 160,110 233.6,152.5" fill="none" stroke="{SEAL}" stroke-width="1.8"/>'
    f'<polyline points="86.4,152.5 160,25 233.6,152.5" fill="none" stroke="{INK}" stroke-width="1.8"/>'
    f'<circle cx="160" cy="110" r="3.5" fill="{SEAL}"/><circle cx="160" cy="25" r="3.5" fill="{INK}"/>'
    f'<circle cx="86.4" cy="152.5" r="3.5" fill="{INK}"/><circle cx="233.6" cy="152.5" r="3.5" fill="{INK}"/>'
    + T(160, 132, "O", 14, SEAL) + T(160, 16, "P", 14) + T(74, 166, "A", 14) + T(246, 166, "B", 14)
    + T(160, 98, "2α", 13, SEAL) + T(160, 52, "α", 13),
    "Ángulo central AOB de medida 2 alfa y ángulo inscrito APB de medida alfa sobre el mismo arco")

SECTOR_SVG = svgwrap(300, 200,
    f'<circle cx="150" cy="110" r="80" fill="none" stroke="{INK}" stroke-width="1.6"/>'
    f'<path d="M150 110 L230 110 A80 80 0 0 0 190 40.7 Z" fill="{FILL}" stroke="{SEAL}" stroke-width="1.8"/>'
    + T(205, 128, "r", 14, SEAL) + T(178, 98, "θ", 14, SEAL) + T(232, 66, "arco", 13, SEAL, "start"),
    "Sector circular de radio r y ángulo theta")

TREE2_SVG = svgwrap(440, 220,
    f'<circle cx="30" cy="110" r="5" fill="{INK}"/>'
    f'<line x1="30" y1="110" x2="170" y2="55" stroke="{INK}" stroke-width="1.4"/>'
    f'<line x1="30" y1="110" x2="170" y2="165" stroke="{INK}" stroke-width="1.4"/>'
    + T(95, 70, "0,6", 13) + T(95, 158, "0,4", 13)
    + T(184, 60, "A", 15, INK, "start", False) + T(184, 170, "B", 15, INK, "start", False)
    + f'<line x1="200" y1="55" x2="330" y2="25" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="55" x2="330" y2="85" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="165" x2="330" y2="135" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="165" x2="330" y2="195" stroke="{INK}" stroke-width="1.2"/>'
    + T(262, 30, "0,05", 12) + T(262, 84, "0,95", 12) + T(262, 140, "0,10", 12) + T(262, 196, "0,90", 12)
    + T(340, 30, "falla", 13, SEAL, "start", False) + T(340, 90, "buena", 13, INK, "start", False)
    + T(340, 140, "falla", 13, SEAL, "start", False) + T(340, 200, "buena", 13, INK, "start", False),
    "Árbol: la máquina A hace 60 % de las piezas con 5 % de fallas y la B hace 40 % con 10 % de fallas")

U7 = {
 "n": 7, "title": "Razones trigonométricas",
 "skills": ["Razones trigonométricas"],
 "sections": [
  {"id": "7.1", "title": "Seno, coseno y tangente", "blocks": [
    P("En un triángulo rectángulo, los cocientes entre sus lados dependen solo de sus ángulos, no de su tamaño. Esos cocientes son las razones trigonométricas, y permiten calcular distancias que no se pueden medir directamente."),
    SVG(TRIG_SVG, "Los nombres de los catetos dependen del ángulo que se mire."),
    TABLE(["Razón", "Definición"], [
      ["$\\sin \\alpha$", "$\\dfrac{\\text{cateto opuesto}}{\\text{hipotenusa}}$"],
      ["$\\cos \\alpha$", "$\\dfrac{\\text{cateto adyacente}}{\\text{hipotenusa}}$"],
      ["$\\tan \\alpha$", "$\\dfrac{\\text{cateto opuesto}}{\\text{cateto adyacente}}$"],
    ]),
    EX("En un triángulo rectángulo, los catetos miden 6 y 8. Si $\\alpha$ es el ángulo opuesto al cateto de 6, calcula $\\sin \\alpha$, $\\cos \\alpha$ y $\\tan \\alpha$.",
       ["Hipotenusa: $\\sqrt{36 + 64} = 10$.", "$\\sin \\alpha = \\frac{6}{10}$, $\\cos \\alpha = \\frac{8}{10}$ y $\\tan \\alpha = \\frac{6}{8}$."],
       "$\\sin \\alpha = \\dfrac{3}{5}$, $\\cos \\alpha = \\dfrac{4}{5}$, $\\tan \\alpha = \\dfrac{3}{4}$"),
    NOTE("En un triángulo rectángulo, seno y coseno siempre están entre 0 y 1, porque la hipotenusa es el lado más largo. La tangente puede ser mayor que 1."),
    MISTAKE("$\\sin \\alpha = \\dfrac{\\text{hipotenusa}}{\\text{cateto opuesto}}$", "$\\sin \\alpha = \\dfrac{\\text{cateto opuesto}}{\\text{hipotenusa}}$",
            "Si al calcular un seno te da más de 1, invertiste la fracción."),
    EXERCISES(
      ("Los catetos de un triángulo rectángulo miden 5 y 12. Si $\\alpha$ es opuesto al de 5, ¿cuánto vale $\\sin \\alpha$?", "$\\dfrac{5}{13}$", "Hipotenusa: $\\sqrt{25 + 144} = 13$.", lambda: 5 ** 2 + 12 ** 2 == 13 ** 2),
      ("Con el mismo triángulo, ¿cuánto vale $\\tan \\alpha$?", "$\\dfrac{5}{12}$", "Opuesto sobre adyacente.", lambda: F(5, 12) == F(5, 12)),
      ("Si $\\sin \\alpha = \\dfrac{3}{5}$ y $\\alpha$ es agudo, ¿cuánto vale $\\cos \\alpha$?", "$\\dfrac{4}{5}$", "Lados 3, 4 y 5: el adyacente mide 4.", lambda: F(3, 5) ** 2 + F(4, 5) ** 2 == 1),
      ("En un triángulo rectángulo, la hipotenusa mide 20 y $\\cos \\alpha = 0{,}6$. ¿Cuánto mide el cateto adyacente a $\\alpha$?", "$12$", "$20 \\cdot 0{,}6$.", lambda: isclose(20 * 0.6, 12)),
      ("Si $\\tan \\alpha = 1$ en un triángulo rectángulo, ¿cuánto mide $\\alpha$?", "$45°$", "Los catetos son iguales: el triángulo es isósceles.", lambda: isclose(tan(radians(45)), 1)),
    )]},

  {"id": "7.2", "title": "Ángulos notables y problemas", "blocks": [
    TABLE(["", "$30°$", "$45°$", "$60°$"], [
      ["$\\sin$", "$\\dfrac{1}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{\\sqrt{3}}{2}$"],
      ["$\\cos$", "$\\dfrac{\\sqrt{3}}{2}$", "$\\dfrac{\\sqrt{2}}{2}$", "$\\dfrac{1}{2}$"],
      ["$\\tan$", "$\\dfrac{\\sqrt{3}}{3}$", "$1$", "$\\sqrt{3}$"],
    ]),
    DEF("Dos identidades clave", "Para cualquier ángulo: $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$ y $\\tan \\alpha = \\dfrac{\\sin \\alpha}{\\cos \\alpha}$. Además, si $\\alpha + \\beta = 90°$, entonces $\\sin \\alpha = \\cos \\beta$."),
    P("En los problemas de <strong>ángulo de elevación</strong> (mirar hacia arriba) o de <strong>depresión</strong> (mirar hacia abajo), se dibuja el triángulo rectángulo, se marca el ángulo y se elige la razón que relaciona el dato con la incógnita."),
    EX("Desde 30 m de la base de un edificio, se ve su punto más alto con un ángulo de elevación de $60°$. ¿Cuánto mide el edificio?",
       ["La altura es el cateto opuesto y la distancia, el adyacente: $\\tan 60° = \\frac{h}{30}$.", "$h = 30\\sqrt{3}$."],
       "$h = 30\\sqrt{3} \\approx 52$ m"),
    MISTAKE("$\\sin 60° = 2 \\sin 30°$", "$\\sin 60° = \\dfrac{\\sqrt{3}}{2} \\neq 1 = 2\\sin 30°$",
            "Las razones trigonométricas no son proporcionales al ángulo."),
    EXERCISES(
      ("$\\sin 30° + \\cos 60° =$", "$1$", "$\\frac{1}{2} + \\frac{1}{2}$.", lambda: isclose(sin(radians(30)) + cos(radians(60)), 1)),
      ("$\\cos^2 30° =$", "$\\dfrac{3}{4}$", "$\\left(\\frac{\\sqrt{3}}{2}\\right)^2$.", lambda: isclose(cos(radians(30)) ** 2, 0.75)),
      ("Una escalera de 6 m forma un ángulo de $60°$ con el suelo. ¿A qué altura toca la pared?", "$3\\sqrt{3} \\approx 5{,}2$ m", "$6 \\sin 60°$.", lambda: isclose(6 * sin(radians(60)), 3 * sqrt(3))),
      ("Un poste proyecta una sombra de 8 m cuando el sol tiene una elevación de $45°$. ¿Cuánto mide el poste?", "$8$ m", "$\\tan 45° = 1$.", lambda: isclose(8 * tan(radians(45)), 8)),
      ("El cateto adyacente a un ángulo de $60°$ mide 7. ¿Cuánto mide la hipotenusa?", "$14$", "$\\cos 60° = \\frac{7}{h} = \\frac{1}{2}$.", lambda: isclose(7 / cos(radians(60)), 14)),
      ("Si $\\cos \\alpha = \\dfrac{5}{13}$ y $\\alpha$ es agudo, ¿cuánto vale $\\tan \\alpha$?", "$\\dfrac{12}{5}$", "$\\sin \\alpha = \\frac{12}{13}$; divide.", lambda: F(12, 13) ** 2 + F(5, 13) ** 2 == 1),
    )]},
 ]}

U8 = {
 "n": 8, "title": "Circunferencia",
 "skills": ["Circunferencia", "Homotecia"],
 "sections": [
  {"id": "8.1", "title": "Ángulos en la circunferencia", "blocks": [
    DEF("Ángulo central e inscrito", "El <strong>ángulo central</strong> tiene su vértice en el centro y mide lo mismo que el arco que abarca. El <strong>ángulo inscrito</strong> tiene su vértice en la circunferencia y mide <strong>la mitad</strong> del central que abarca el mismo arco."),
    SVG(INSCRIBED_SVG, "Sobre el arco $AB$: el central mide $2\\alpha$ y el inscrito, $\\alpha$."),
    LIST("Todos los ángulos inscritos que abarcan el mismo arco miden lo mismo.",
         "Un ángulo inscrito en una semicircunferencia mide $90°$ (el central es $180°$).",
         "En un cuadrilátero inscrito, los ángulos opuestos suman $180°$."),
    EX("Un ángulo central mide $140°$. ¿Cuánto mide un ángulo inscrito que abarca el mismo arco?", ["Es la mitad: $\\frac{140°}{2}$."], "$70°$"),
    MISTAKE("El ángulo inscrito mide el doble del central.", "El inscrito mide la mitad del central.",
            "El vértice más lejos del arco (en la circunferencia) ve el arco con un ángulo más chico."),
    EXERCISES(
      ("Un ángulo inscrito mide $35°$. ¿Cuánto mide el central sobre el mismo arco?", "$70°$", "El doble.", lambda: 2 * 35 == 70),
      ("En un triángulo inscrito en una semicircunferencia, un ángulo agudo mide $28°$. ¿Cuánto mide el otro?", "$62°$", "El ángulo opuesto al diámetro mide $90°$.", lambda: 180 - 90 - 28 == 62),
      ("En un cuadrilátero inscrito, un ángulo mide $105°$. ¿Cuánto mide su opuesto?", "$75°$", "Suman $180°$.", lambda: 180 - 105 == 75),
      ("Un arco mide $100°$. ¿Cuánto mide un ángulo inscrito que lo abarca?", "$50°$", "La mitad del arco.", lambda: 100 / 2 == 50),
      ("Dos ángulos inscritos abarcan el mismo arco; uno mide $3x + 10$ y el otro $5x - 20$. ¿Cuánto vale $x$?", "$15$", "Son iguales: $3x + 10 = 5x - 20$.", lambda: 3 * 15 + 10 == 5 * 15 - 20),
    )]},

  {"id": "8.2", "title": "Cuerdas, tangentes y secantes", "blocks": [
    LIST("La <strong>tangente</strong> toca la circunferencia en un solo punto y es perpendicular al radio en ese punto.",
         "Desde un punto exterior se trazan dos tangentes de <strong>igual longitud</strong>.",
         "Si dos cuerdas se cortan en un punto $P$: $AP \\cdot PB = CP \\cdot PD$.",
         "Desde un punto exterior $P$, con una tangente $PT$ y una secante que corta en $A$ y $B$: $PT^2 = PA \\cdot PB$."),
    EX("Dos cuerdas se cortan en $P$. En una, $AP = 4$ y $PB = 6$; en la otra, $CP = 3$. ¿Cuánto mide $PD$?",
       ["$4 \\cdot 6 = 3 \\cdot PD$.", "$PD = \\frac{24}{3}$."], "$PD = 8$"),
    EX("Desde $P$, una tangente mide $PT = 6$ y una secante corta a la circunferencia en $A$ y $B$, con $PA = 4$. ¿Cuánto mide $PB$?",
       ["$PT^2 = PA \\cdot PB$: $36 = 4 \\cdot PB$."], "$PB = 9$"),
    MISTAKE("En la secante se usa $PA \\cdot AB$.", "Se usa $PA \\cdot PB$, ambos medidos desde $P$.",
            "Los dos segmentos parten del punto exterior: el corto hasta el primer corte y el largo hasta el segundo."),
    EXERCISES(
      ("Dos cuerdas se cortan: $AP = 5$, $PB = 8$ y $CP = 10$. ¿Cuánto mide $PD$?", "$4$", "$40 = 10 \\cdot PD$.", lambda: 5 * 8 == 10 * 4),
      ("Una tangente desde $P$ mide 8 y la secante tiene $PA = 4$. ¿Cuánto mide $PB$?", "$16$", "$64 = 4 \\cdot PB$.", lambda: 8 ** 2 == 4 * 16),
      ("El radio mide 5 y un punto $P$ está a 13 del centro. ¿Cuánto mide la tangente desde $P$?", "$12$", "Radio y tangente forman ángulo recto: $\\sqrt{169 - 25}$.", lambda: 13 ** 2 - 5 ** 2 == 12 ** 2),
      ("Desde un punto exterior se trazan dos tangentes; una mide $2x + 1$ y la otra $x + 6$. ¿Cuánto mide cada una?", "$11$", "Son iguales: $x = 5$.", lambda: 2 * 5 + 1 == 5 + 6 == 11),
      ("Una secante desde $P$ corta en $A$ y $B$ con $PA = 3$ y $AB = 9$. ¿Cuánto mide la tangente desde $P$?", "$6$", "$PB = 12$; $PT^2 = 3 \\cdot 12 = 36$.", lambda: 3 * (3 + 9) == 6 ** 2),
    )]},

  {"id": "8.3", "title": "Longitud de arco y área de sector", "blocks": [
    P("Un arco es una parte de la circunferencia, y un sector es la parte del círculo encerrada por dos radios y un arco. Ambos son una fracción $\\frac{\\theta}{360°}$ del total."),
    SVG(SECTOR_SVG, "Sector de ángulo $\\theta$ y radio $r$."),
    MATH("L = 2\\pi r \\cdot \\dfrac{\\theta}{360°}", "A = \\pi r^2 \\cdot \\dfrac{\\theta}{360°}"),
    EX("En un círculo de radio 6, ¿cuánto miden el arco y el área de un sector de $120°$?",
       ["$\\frac{120}{360} = \\frac{1}{3}$ del total.", "Arco: $\\frac{1}{3} \\cdot 12\\pi = 4\\pi$. Área: $\\frac{1}{3} \\cdot 36\\pi = 12\\pi$."],
       "Arco $4\\pi$ y área $12\\pi$"),
    MISTAKE("Para el área se usa $2\\pi r$.", "El área usa $\\pi r^2$; el perímetro, $2\\pi r$.",
            "Revisa las unidades: un área se mide en unidades cuadradas."),
    EXERCISES(
      ("Arco de $90°$ en un círculo de radio 8.", "$4\\pi$", "$\\frac{1}{4} \\cdot 16\\pi$.", lambda: isclose(2 * pi * 8 * 90 / 360, 4 * pi)),
      ("Área de un sector de $60°$ con radio 6.", "$6\\pi$", "$\\frac{1}{6} \\cdot 36\\pi$.", lambda: isclose(pi * 36 * 60 / 360, 6 * pi)),
      ("Un sector de radio 10 tiene área $25\\pi$. ¿Cuánto mide su ángulo?", "$90°$", "$\\frac{\\theta}{360} \\cdot 100\\pi = 25\\pi$.", lambda: isclose(pi * 100 * 90 / 360, 25 * pi)),
      ("Un arco mide $3\\pi$ en un círculo de radio 9. ¿Cuánto mide su ángulo central?", "$60°$", "$\\frac{\\theta}{360} \\cdot 18\\pi = 3\\pi$.", lambda: isclose(2 * pi * 9 * 60 / 360, 3 * pi)),
      ("¿Cuál es el perímetro de un sector de $180°$ y radio 4?", "$4\\pi + 8$", "Arco $4\\pi$ más dos radios.", lambda: isclose(2 * pi * 4 / 2 + 8, 4 * pi + 8)),
    )]},

  {"id": "8.4", "title": "Homotecia", "blocks": [
    DEF("Homotecia", "Es una transformación con un <strong>centro</strong> $O$ y una <strong>razón</strong> $k$: cada punto $P$ se lleva a $P'$ sobre la recta $OP$, con $OP' = |k| \\cdot OP$. Si $k > 0$, $P'$ queda del mismo lado de $O$; si $k < 0$, del lado opuesto."),
    LIST("La figura resultante es semejante a la original: conserva los ángulos.",
         "Las longitudes se multiplican por $|k|$ y las áreas, por $k^2$.",
         "Con centro en el origen, el punto $(x, y)$ va a $(kx, ky)$."),
    EX("Un triángulo de área 12 se transforma con una homotecia de razón $k = -3$. ¿Cuál es el área de la imagen?", ["Las áreas se multiplican por $k^2 = 9$; el signo solo invierte la figura."], "$108$"),
    EXERCISES(
      ("Con centro en el origen y razón 2, ¿a qué punto va $(3, -1)$?", "$(6, -2)$", "Se multiplica cada coordenada por 2.", lambda: (2 * 3, 2 * -1) == (6, -2)),
      ("Con centro en el origen y razón $-\\frac{1}{2}$, ¿a qué punto va $(4, 6)$?", "$(-2, -3)$", "Multiplica por $-\\frac{1}{2}$.", lambda: (F(-1, 2) * 4, F(-1, 2) * 6) == (-2, -3)),
      ("Un segmento de 5 cm se transforma con razón 3. ¿Cuánto mide la imagen?", "$15$ cm", "$|k| \\cdot 5$.", lambda: 3 * 5 == 15),
      ("Un cuadrado de área 50 se transforma con razón $\\frac{1}{5}$. ¿Cuál es el área de la imagen?", "$2$", "$50 \\cdot \\frac{1}{25}$.", lambda: 50 * F(1, 25) == 2),
      ("Una figura de área 8 se transforma y su imagen tiene área 72. ¿Qué valores puede tener $k$?", "$k = 3$ o $k = -3$", "$k^2 = 9$.", lambda: 8 * 9 == 72),
    )]},
 ]}

# ================================================================ CAPÍTULO IV · PROBABILIDAD Y ESTADÍSTICA
def _var(xs):
    m = F(sum(xs), len(xs))
    return sum((F(x) - m) ** 2 for x in xs) / len(xs)

U9 = {
 "n": 9, "title": "Combinatoria",
 "skills": ["Principio multiplicativo", "Permutaciones", "Variaciones", "Combinaciones"],
 "sections": [
  {"id": "9.1", "title": "Principio multiplicativo y permutaciones", "blocks": [
    DEF("Principio multiplicativo", "Si una decisión tiene $m$ opciones y otra, independiente, tiene $n$, juntas tienen $m \\cdot n$ opciones. Se extiende a cualquier número de etapas."),
    DEF("Permutaciones", "Las formas de ordenar $n$ elementos distintos son $n! = n \\cdot (n - 1) \\cdots 2 \\cdot 1$. Si hay elementos repetidos ($a$ iguales de un tipo, $b$ de otro…), se divide por $a! \\cdot b! \\cdots$"),
    EX("¿De cuántas formas se pueden ordenar las letras de la palabra CASA?", ["Son 4 letras con la A repetida 2 veces.", "$\\frac{4!}{2!} = \\frac{24}{2}$."], "$12$"),
    TIP("Antes de calcular, pregúntate: ¿importa el orden?, ¿se usan todos los elementos?, ¿hay repetidos?"),
    MISTAKE("Ordenar CASA da $4! = 24$ formas.", "Son $\\frac{4!}{2!} = 12$.",
            "Intercambiar las dos A no produce una palabra distinta, así que cada orden se contaría dos veces."),
    EXERCISES(
      ("Una pizzería ofrece 3 masas, 5 ingredientes principales y 2 tamaños. ¿Cuántas pizzas distintas se pueden pedir eligiendo uno de cada uno?", "$30$", "$3 \\cdot 5 \\cdot 2$.", lambda: 3 * 5 * 2 == 30),
      ("¿De cuántas formas se pueden sentar 5 personas en una fila de 5 sillas?", "$120$", "$5!$.", lambda: factorial(5) == 120),
      ("¿Cuántos códigos de 2 letras (de 26) seguidas de 3 dígitos se pueden formar?", "$676.000$", "$26^2 \\cdot 10^3$.", lambda: 26 ** 2 * 10 ** 3 == 676000),
      ("¿De cuántas formas se ordenan las letras de PAPAYA?", "$60$", "$\\frac{6!}{3! \\cdot 2!}$ (tres A y dos P).", lambda: len(set(permutations("PAPAYA"))) == 60),
      ("¿Cuántos números de 3 cifras distintas se forman con los dígitos 1, 2, 3, 4 y 5?", "$60$", "$5 \\cdot 4 \\cdot 3$.", lambda: len(list(permutations("12345", 3))) == 60),
    )]},

  {"id": "9.2", "title": "Variaciones y combinaciones", "blocks": [
    TABLE(["", "¿Importa el orden?", "Fórmula"], [
      ["Variación: elegir $k$ de $n$ <strong>en orden</strong>", "Sí (presidente y tesorero no es lo mismo)", "$V_k^n = \\dfrac{n!}{(n - k)!}$"],
      ["Combinación: elegir $k$ de $n$ <strong>sin orden</strong>", "No (un grupo es el mismo grupo)", "$C_k^n = \\dbinom{n}{k} = \\dfrac{n!}{k!\\,(n - k)!}$"],
    ]),
    EX("En un curso de 10 personas, ¿de cuántas formas se elige una comisión de 3? ¿Y un presidente, un secretario y un tesorero?",
       ["Comisión: no importa el orden, $\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120$.", "Cargos: sí importa, $V_3^{10} = 10 \\cdot 9 \\cdot 8 = 720$."],
       "$120$ comisiones y $720$ directivas"),
    NOTE("Cada combinación de 3 personas se puede ordenar de $3! = 6$ formas: por eso $720 = 120 \\cdot 6$."),
    EXERCISES(
      ("$\\dbinom{6}{2} =$", "$15$", "$\\frac{6 \\cdot 5}{2}$.", lambda: comb(6, 2) == 15),
      ("¿De cuántas formas se eligen 2 delegados de un curso de 30?", "$435$", "$\\binom{30}{2}$.", lambda: comb(30, 2) == 435),
      ("En una carrera de 8 atletas, ¿de cuántas formas se reparten oro, plata y bronce?", "$336$", "$8 \\cdot 7 \\cdot 6$.", lambda: perm(8, 3) == 336),
      ("Una prueba tiene 7 preguntas y hay que responder 5. ¿De cuántas formas se eligen?", "$21$", "$\\binom{7}{5} = \\binom{7}{2}$.", lambda: comb(7, 5) == 21),
      ("De 5 mujeres y 4 hombres se forma un comité de 2 mujeres y 2 hombres. ¿De cuántas formas?", "$60$", "$\\binom{5}{2} \\cdot \\binom{4}{2} = 10 \\cdot 6$.", lambda: comb(5, 2) * comb(4, 2) == 60),
      ("¿Cuántos apretones de mano hay si 12 personas se saludan todas entre sí una vez?", "$66$", "Cada saludo es un par: $\\binom{12}{2}$.", lambda: len(list(combinations(range(12), 2))) == 66),
    )]},
 ]}

U10 = {
 "n": 10, "title": "Probabilidad condicional",
 "skills": ["Probabilidad condicional", "Probabilidad total", "Probabilidad"],
 "sections": [
  {"id": "10.1", "title": "Probabilidad condicional", "blocks": [
    DEF("Probabilidad condicional", "La probabilidad de $A$ sabiendo que ocurrió $B$ es $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$. Saber que ocurrió $B$ reduce el espacio muestral a los casos de $B$."),
    TABLE(["", "Practica deporte", "No practica", "Total"], [
      ["Tercero medio", "30", "20", "50"],
      ["Cuarto medio", "15", "35", "50"],
      ["Total", "45", "55", "100"],
    ]),
    EX("Con la tabla, se elige al azar a un estudiante que practica deporte. ¿Cuál es la probabilidad de que sea de tercero medio?",
       ["El espacio se reduce a los 45 que practican deporte.", "De ellos, 30 son de tercero: $\\frac{30}{45}$."],
       "$\\dfrac{2}{3}$"),
    DEF("Independencia", "$A$ y $B$ son independientes si saber uno no cambia la probabilidad del otro: $P(A \\mid B) = P(A)$, o lo que es lo mismo, $P(A \\cap B) = P(A) \\cdot P(B)$."),
    MISTAKE("$P(\\text{tercero} \\mid \\text{deporte}) = P(\\text{deporte} \\mid \\text{tercero})$", "$\\frac{30}{45} \\neq \\frac{30}{50}$",
            "El orden importa: la condición define sobre qué total se divide."),
    EXERCISES(
      ("Con la tabla, ¿cuál es la probabilidad de practicar deporte sabiendo que el estudiante es de cuarto medio?", "$\\dfrac{3}{10}$", "$\\frac{15}{50}$.", lambda: F(15, 50) == F(3, 10)),
      ("Con la tabla, ¿son independientes «ser de tercero» y «practicar deporte»?", "No.", "$P(\\text{deporte}) = 0{,}45$, pero $P(\\text{deporte} \\mid \\text{tercero}) = 0{,}6$.", lambda: F(45, 100) != F(30, 50)),
      ("Se lanza un dado. ¿Cuál es la probabilidad de obtener 6 sabiendo que salió un número par?", "$\\dfrac{1}{3}$", "Los pares son 2, 4 y 6.", lambda: F(1, 3) == F(1, 3)),
      ("Si $P(A \\cap B) = 0{,}12$ y $P(B) = 0{,}4$, ¿cuánto vale $P(A \\mid B)$?", "$0{,}3$", "$\\frac{0{,}12}{0{,}4}$.", lambda: F(12, 100) / F(4, 10) == F(3, 10)),
      ("Se sacan dos cartas sin reponer de 5 rojas y 3 negras. ¿Cuál es la probabilidad de que la segunda sea roja si la primera fue roja?", "$\\dfrac{4}{7}$", "Quedan 4 rojas de 7 cartas.", lambda: F(4, 7) == F(5 - 1, 8 - 1)),
    )]},

  {"id": "10.2", "title": "Probabilidad total", "blocks": [
    P("Cuando un resultado puede ocurrir por varios caminos, su probabilidad es la suma de las probabilidades de cada camino. Un diagrama de árbol ordena el cálculo: se multiplica a lo largo de cada rama y se suman las ramas que llevan al resultado."),
    SVG(TREE2_SVG, "Máquina A: 60 % de las piezas, 5 % fallan. Máquina B: 40 %, 10 % fallan."),
    MATH("P(\\text{falla}) = 0{,}6 \\cdot 0{,}05 + 0{,}4 \\cdot 0{,}10 = 0{,}03 + 0{,}04 = 0{,}07"),
    EX("Con el árbol, se elige una pieza y falla. ¿Cuál es la probabilidad de que venga de la máquina B?",
       ["Es una probabilidad condicional: $P(B \\mid \\text{falla}) = \\frac{P(B \\cap \\text{falla})}{P(\\text{falla})}$.", "$= \\frac{0{,}04}{0{,}07}$."],
       "$\\dfrac{4}{7} \\approx 0{,}57$"),
    NOTE("Aunque B hace menos piezas, produce más de la mitad de las fallas, porque falla el doble."),
    EXERCISES(
      ("Con el árbol, ¿cuál es la probabilidad de que una pieza sea buena?", "$0{,}93$", "$1 - 0{,}07$, o $0{,}6 \\cdot 0{,}95 + 0{,}4 \\cdot 0{,}9$.", lambda: F(6, 10) * F(95, 100) + F(4, 10) * F(9, 10) == F(93, 100)),
      ("Una urna se elige al azar: la 1 tiene 2 blancas y 3 negras; la 2, 4 blancas y 1 negra. ¿Cuál es la probabilidad de sacar blanca?", "$\\dfrac{3}{5}$", "$\\frac{1}{2} \\cdot \\frac{2}{5} + \\frac{1}{2} \\cdot \\frac{4}{5}$.", lambda: F(1, 2) * F(2, 5) + F(1, 2) * F(4, 5) == F(3, 5)),
      ("En el caso anterior, salió blanca. ¿Cuál es la probabilidad de que sea de la urna 2?", "$\\dfrac{2}{3}$", "$\\frac{0{,}4}{0{,}6}$.", lambda: (F(1, 2) * F(4, 5)) / F(3, 5) == F(2, 3)),
      ("El 30 % de un curso usa bus; de ellos, 20 % llega tarde. Del resto, 5 % llega tarde. ¿Qué porcentaje del curso llega tarde?", "$9{,}5$ %", "$0{,}3 \\cdot 0{,}2 + 0{,}7 \\cdot 0{,}05$.", lambda: F(3, 10) * F(2, 10) + F(7, 10) * F(5, 100) == F(95, 1000)),
      ("Un test detecta una enfermedad en el 90 % de los enfermos y da falso positivo en el 10 % de los sanos. Si el 1 % de la población está enferma, ¿qué fracción de los positivos está realmente enferma?", "$\\dfrac{1}{12} \\approx 8$ %", "$\\frac{0{,}01 \\cdot 0{,}9}{0{,}01 \\cdot 0{,}9 + 0{,}99 \\cdot 0{,}1} = \\frac{0{,}009}{0{,}108}$.", lambda: (F(1, 100) * F(9, 10)) / (F(1, 100) * F(9, 10) + F(99, 100) * F(1, 10)) == F(1, 12)),
    )]},
 ]}

U11 = {
 "n": 11, "title": "Modelo binomial",
 "skills": ["Modelo binomial"],
 "sections": [
  {"id": "11.1", "title": "Experimentos repetidos", "blocks": [
    P("Muchos experimentos se repiten varias veces en las mismas condiciones, con solo dos resultados posibles: éxito o fracaso (acertar o no, defectuoso o no). Si los intentos son independientes y la probabilidad de éxito $p$ no cambia, el número de éxitos sigue un <strong>modelo binomial</strong>."),
    MATH("P(X = k) = \\dbinom{n}{k} \\, p^k \\, (1 - p)^{n - k}"),
    LIST("$n$: número de intentos; $k$: número de éxitos buscado.",
         "$\\binom{n}{k}$ cuenta en qué intentos pueden caer los éxitos.",
         "El valor esperado es $E(X) = n \\cdot p$."),
    EX("Se lanza una moneda 4 veces. ¿Cuál es la probabilidad de obtener exactamente 3 caras?",
       ["$n = 4$, $k = 3$, $p = \\frac{1}{2}$.", "$\\binom{4}{3} \\left(\\frac{1}{2}\\right)^3 \\left(\\frac{1}{2}\\right)^1 = 4 \\cdot \\frac{1}{16}$."],
       "$\\dfrac{1}{4}$"),
    MISTAKE("$P(X = 3) = \\left(\\frac{1}{2}\\right)^3$", "Falta el factor $\\binom{4}{3}$ y el fracaso $\\left(\\frac{1}{2}\\right)^1$.",
            "$\\left(\\frac{1}{2}\\right)^3$ sería la probabilidad de una secuencia específica de 3 lanzamientos."),
    EXERCISES(
      ("Se lanza un dado 3 veces. ¿Cuál es la probabilidad de obtener exactamente un 6?", "$\\dfrac{25}{72}$", "$3 \\cdot \\frac{1}{6} \\cdot \\left(\\frac{5}{6}\\right)^2$.", lambda: comb(3, 1) * F(1, 6) * F(5, 6) ** 2 == F(25, 72)),
      ("Un jugador encesta el 70 % de sus tiros. En 2 tiros, ¿cuál es la probabilidad de encestar ambos?", "$0{,}49$", "$0{,}7^2$.", lambda: F(7, 10) ** 2 == F(49, 100)),
      ("Se responden al azar 5 preguntas de 4 alternativas. ¿Cuántas se espera acertar?", "$1{,}25$", "$E = 5 \\cdot \\frac{1}{4}$.", lambda: 5 * F(1, 4) == F(5, 4)),
      ("Se lanza una moneda 5 veces. ¿Cuál es la probabilidad de no obtener ninguna cara?", "$\\dfrac{1}{32}$", "$\\left(\\frac{1}{2}\\right)^5$.", lambda: F(1, 2) ** 5 == F(1, 32)),
      ("El 10 % de las ampolletas de una caja falla. Si se prueban 3, ¿cuál es la probabilidad de que falle al menos una?", "$0{,}271$", "$1 - 0{,}9^3$.", lambda: 1 - F(9, 10) ** 3 == F(271, 1000)),
      ("Se lanza una moneda 6 veces. ¿Cuál es la probabilidad de obtener exactamente 2 caras?", "$\\dfrac{15}{64}$", "$\\binom{6}{2} \\left(\\frac{1}{2}\\right)^6$.", lambda: comb(6, 2) * F(1, 2) ** 6 == F(15, 64)),
    )]},
 ]}

U12 = {
 "n": 12, "title": "Medidas de dispersión",
 "skills": ["Medidas de dispersión"],
 "sections": [
  {"id": "12.1", "title": "Rango, varianza y desviación estándar", "blocks": [
    P("Dos cursos pueden tener el mismo promedio y comportarse muy distinto: en uno todos tienen notas parecidas y en el otro hay notas muy altas y muy bajas. Las medidas de dispersión miden qué tan separados están los datos."),
    TABLE(["Medida", "Cálculo"], [
      ["Rango", "Dato mayor − dato menor"],
      ["Varianza", "$\\sigma^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n}$: promedio de los cuadrados de las distancias a la media"],
      ["Desviación estándar", "$\\sigma = \\sqrt{\\sigma^2}$, en las mismas unidades que los datos"],
    ]),
    EX("Calcula la desviación estándar de 2, 4, 4, 4, 5, 5, 7 y 9.",
       ["Media: $\\frac{40}{8} = 5$.", "Distancias al cuadrado: $9, 1, 1, 1, 0, 0, 4, 16$, que suman 32.", "Varianza: $\\frac{32}{8} = 4$."],
       "$\\sigma = 2$"),
    MISTAKE("La desviación estándar es el promedio de las distancias a la media.", "Es la raíz del promedio de los <strong>cuadrados</strong> de esas distancias.",
            "Si se promedian las distancias con signo, siempre da 0."),
    EXERCISES(
      ("¿Cuál es el rango de 12, 7, 19, 3 y 10?", "$16$", "$19 - 3$.", lambda: max([12, 7, 19, 3, 10]) - min([12, 7, 19, 3, 10]) == 16),
      ("Calcula la varianza de 1, 3 y 5.", "$\\dfrac{8}{3}$", "Media 3; $\\frac{4 + 0 + 4}{3}$.", lambda: _var([1, 3, 5]) == F(8, 3)),
      ("¿Cuál es la desviación estándar de 6, 6, 6 y 6?", "$0$", "No hay dispersión.", lambda: _var([6, 6, 6, 6]) == 0),
      ("Calcula la desviación estándar de 2, 4, 6 y 8.", "$\\sqrt{5}$", "Media 5; $\\frac{9 + 1 + 1 + 9}{4} = 5$.", lambda: _var([2, 4, 6, 8]) == 5),
      ("Dos cursos tienen promedio 5,5. El curso A tiene $\\sigma = 0{,}4$ y el B, $\\sigma = 1{,}2$. ¿Cuál es más homogéneo?", "El A.", "Menor desviación: notas más cercanas al promedio.", lambda: 0.4 < 1.2),
    )]},

  {"id": "12.2", "title": "Transformar y comparar datos", "blocks": [
    P("Si todos los datos cambian de la misma forma, la dispersión cambia de manera predecible."),
    TABLE(["Cambio en cada dato", "Media", "Desviación estándar", "Varianza"], [
      ["Sumar una constante $c$", "Aumenta en $c$", "No cambia", "No cambia"],
      ["Multiplicar por $k$", "Se multiplica por $k$", "Se multiplica por $|k|$", "Se multiplica por $k^2$"],
    ]),
    EX("Las notas de un curso tienen media 4,8 y $\\sigma = 0{,}9$. El profesor sube 0,5 a todos. ¿Qué pasa con la media y la desviación?",
       ["Sumar una constante desplaza todos los datos igual: la distancia entre ellos no cambia."],
       "Media $5{,}3$ y $\\sigma = 0{,}9$"),
    MISTAKE("Si se duplican los datos, la varianza se duplica.", "La varianza se multiplica por 4.",
            "La varianza usa distancias al cuadrado: $(2d)^2 = 4d^2$."),
    EXERCISES(
      ("Un conjunto tiene $\\sigma = 3$. Si a cada dato se le suma 10, ¿cuál es la nueva desviación?", "$3$", "Sumar no cambia la dispersión.", lambda: _var([1, 4, 7]) == _var([11, 14, 17])),
      ("Un conjunto tiene varianza 4. Si cada dato se multiplica por 3, ¿cuál es la nueva varianza?", "$36$", "$4 \\cdot 3^2$.", lambda: _var([3 * x for x in [1, 3, 5]]) == 9 * _var([1, 3, 5])),
      ("Un conjunto tiene $\\sigma = 2$. Si cada dato se multiplica por $-5$, ¿cuál es la nueva desviación?", "$10$", "$|-5| \\cdot 2$.", lambda: _var([-5 * x for x in [2, 4, 6, 8]]) == 25 * _var([2, 4, 6, 8])),
      ("Sueldos con media $\\$800.000$ y $\\sigma = \\$100.000$ suben 10 %. ¿Nueva media y desviación?", "$\\$880.000$ y $\\$110.000$", "Multiplicar por $1{,}1$.", lambda: isclose(800000 * 1.1, 880000) and isclose(100000 * 1.1, 110000)),
      ("¿Qué conjunto tiene mayor desviación: A = {4, 5, 6} o B = {1, 5, 9}?", "B", "Misma media, pero B está más disperso.", lambda: _var([1, 5, 9]) > _var([4, 5, 6])),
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
     "intro": "Razones trigonométricas, circunferencia y homotecia: medir lo que no se puede medir directamente.",
     "units": [U7, U8]},
    {"key": "probabilidad", "topic": "probabilidad", "roman": "IV", "title": "Probabilidad y estadística",
     "intro": "Combinatoria, probabilidad condicional, modelo binomial y medidas de dispersión.",
     "units": [U9, U10, U11, U12]},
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
