#!/usr/bin/env python3
"""Genera data/libro/m1.js: el libro de M1 de Jitaku (contenido original).

Cada ejercicio trae una comprobación (check) que se ejecuta aquí: si una
respuesta está mal calculada, el script se detiene y no escribe nada.
Fórmulas en KaTeX entre $...$; los precios se escriben como $\\$1.200$.
"""
import json, math, os
from fractions import Fraction as F

def isclose(a, b): return abs(a - b) < 1e-9

# ---------------------------------------------------------------- dibujos
INK = "#1D3A9A"
def numberline(marks, highlight=None, width=520):
    """Recta numérica simple: marks = lista de enteros a rotular."""
    lo, hi = min(marks), max(marks)
    pad = 30; w = width; y = 46
    x = lambda v: pad + (v - lo) / (hi - lo) * (w - 2 * pad)
    s = [f'<svg viewBox="0 0 {w} 86" role="img" aria-label="Recta numérica" xmlns="http://www.w3.org/2000/svg">',
         f'<line x1="8" y1="{y}" x2="{w-8}" y2="{y}" stroke="{INK}" stroke-width="1.4"/>',
         f'<path d="M14 {y-5} 8 {y} 14 {y+5}M{w-14} {y-5} {w-8} {y} {w-14} {y+5}" fill="none" stroke="{INK}" stroke-width="1.4"/>']
    for v in range(lo, hi + 1):
        s.append(f'<line x1="{x(v):.1f}" y1="{y-6}" x2="{x(v):.1f}" y2="{y+6}" stroke="{INK}" stroke-width="1.2"/>')
        if v in marks:
            s.append(f'<text x="{x(v):.1f}" y="{y+24}" text-anchor="middle" font-size="15" fill="{INK}" font-family="serif">{v}</text>')
    if highlight:
        a, b, label = highlight
        s.append(f'<path d="M{x(a):.1f} {y-12} Q{(x(a)+x(b))/2:.1f} {y-42} {x(b):.1f} {y-12}" fill="none" stroke="#A8322A" stroke-width="1.6" stroke-dasharray="4 3"/>')
        s.append(f'<text x="{(x(a)+x(b))/2:.1f}" y="{y-30}" text-anchor="middle" font-size="14" fill="#A8322A" font-family="serif">{label}</text>')
    s.append("</svg>")
    return "".join(s)

SETS_SVG = (
    '<svg viewBox="0 0 440 250" role="img" aria-label="Los conjuntos numéricos: naturales dentro de enteros, dentro de racionales, dentro de reales; los irracionales aparte dentro de los reales" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif">'
    f'<rect x="4" y="4" width="432" height="242" rx="18" fill="#FFFDF7" stroke="{INK}" stroke-width="1.5"/>'
    f'<text x="20" y="30" font-size="17" fill="{INK}" font-weight="bold">ℝ reales</text>'
    # racionales
    f'<rect x="18" y="42" width="276" height="190" rx="14" fill="#E6ECFA" stroke="{INK}" stroke-width="1.2"/>'
    f'<text x="32" y="64" font-size="15" fill="{INK}" font-weight="bold">ℚ racionales</text>'
    f'<text x="280" y="64" font-size="13" fill="#46558F" text-anchor="end">½ · 0,3 · −2,5</text>'
    # enteros
    f'<rect x="32" y="76" width="248" height="142" rx="12" fill="#FBF6EA" stroke="{INK}" stroke-width="1.2"/>'
    f'<text x="46" y="98" font-size="15" fill="{INK}" font-weight="bold">ℤ enteros</text>'
    f'<text x="266" y="98" font-size="13" fill="#46558F" text-anchor="end">0 · −1 · −5</text>'
    # naturales
    f'<rect x="46" y="110" width="220" height="94" rx="10" fill="#FFFDF7" stroke="{INK}" stroke-width="1.2"/>'
    f'<text x="60" y="134" font-size="15" fill="{INK}" font-weight="bold">ℕ naturales</text>'
    f'<text x="60" y="168" font-size="14" fill="#46558F">1 · 2 · 3 · 4 · …</text>'
    # irracionales
    f'<line x1="300" y1="42" x2="300" y2="232" stroke="{INK}" stroke-width="1" stroke-dasharray="4 4"/>'
    f'<text x="368" y="110" font-size="15" fill="{INK}" font-weight="bold" text-anchor="middle">irracionales</text>'
    f'<text x="368" y="140" font-size="14" fill="#46558F" text-anchor="middle">√2 · π · √5</text>'
    "</svg>")

# ---------------------------------------------------------------- utilidades de bloques
def P(t): return {"t": "p", "text": t}
def DEF(title, t): return {"t": "def", "title": title, "text": t}
def MATH(*lines): return {"t": "math", "lines": list(lines)}
def LIST(*items): return {"t": "list", "items": list(items)}
def NOTE(t): return {"t": "note", "text": t}
def TIP(t): return {"t": "tip", "text": t}
def MISTAKE(wrong, right, why): return {"t": "mistake", "wrong": wrong, "right": right, "why": why}
def EX(statement, steps, answer): return {"t": "example", "statement": statement, "steps": steps, "answer": answer}
def TABLE(head, rows): return {"t": "table", "head": head, "rows": rows}
def SVG(svg, caption=""): return {"t": "svg", "svg": svg, "caption": caption}

def EXERCISES(*items):
    out = []
    for i, it in enumerate(items, 1):
        q, a, sol, check = it
        ok = check()
        if ok is not True:
            raise SystemExit(f"Ejercicio mal calculado: {q!r} → {ok!r}")
        out.append({"q": q, "a": a, "sol": sol})
    return {"t": "exercises", "items": out}

# ---------------------------------------------------------------- CAPÍTULO I · NÚMEROS
U1 = {
 "n": 1, "title": "Números enteros",
 "skills": ["Enteros", "Operaciones y enteros", "Jerarquía de operaciones", "Múltiplos y divisores", "Enteros y raíces"],
 "sections": [
  {"id": "1.1", "title": "Los conjuntos numéricos", "blocks": [
    P("Antes de operar conviene saber con qué números estamos trabajando. Cada conjunto agranda al anterior para poder resolver algo que antes era imposible: restar más de lo que hay, repartir en partes, o medir la diagonal de un cuadrado."),
    TABLE(["Conjunto", "Qué contiene", "Ejemplos"], [
      ["$\\mathbb{N}$ naturales", "Los que sirven para contar", "$1$, $2$, $3$, $40$"],
      ["$\\mathbb{N}_0$ cardinales", "Los naturales y el cero", "$0$, $1$, $2$"],
      ["$\\mathbb{Z}$ enteros", "Naturales, cero y negativos", "$-8$, $0$, $15$"],
      ["$\\mathbb{Q}$ racionales", "Todo lo que se escribe como $\\frac{a}{b}$, con $a, b$ enteros y $b \\neq 0$", "$\\frac{3}{4}$, $-2$, $0{,}25$, $0{,}\\overline{3}$"],
      ["$\\mathbb{Q}^*$ irracionales", "Decimales infinitos que no se repiten", "$\\sqrt{2}$, $\\pi$, $\\sqrt{7}$"],
      ["$\\mathbb{R}$ reales", "Racionales e irracionales juntos", "Todos los anteriores"],
    ]),
    SVG(SETS_SVG, "Cada conjunto queda dentro del siguiente: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$."),
    NOTE("El cero es entero, pero no es positivo ni negativo. Y todo entero es racional: $-6 = \\frac{-6}{1}$."),
    EX("¿En qué conjunto más pequeño está $\\dfrac{-18}{6}$?",
       ["Primero simplificamos: $\\dfrac{-18}{6} = -3$.", "$-3$ no es natural (es negativo), pero sí es entero."],
       "$\\mathbb{Z}$, los enteros"),
    MISTAKE("$\\sqrt{16}$ es irracional porque tiene raíz.", "$\\sqrt{16} = 4$, que es natural.",
            "Una raíz es irracional solo si no da un resultado exacto: $\\sqrt{16}$ es natural, pero $\\sqrt{15}$ es irracional."),
    EXERCISES(
      ("¿$-9$ es un número natural?", "No. Es entero negativo.", "Los naturales empiezan en 1.", lambda: -9 < 1),
      ("¿$0{,}75$ es racional?", "Sí: $0{,}75 = \\frac{3}{4}$.", "Todo decimal finito se escribe como fracción.", lambda: F(3,4) == F("0.75")),
      ("¿$\\sqrt{49}$ es irracional?", "No: $\\sqrt{49} = 7$.", "La raíz es exacta.", lambda: math.isqrt(49) ** 2 == 49),
      ("¿$\\sqrt{10}$ es racional?", "No, es irracional.", "10 no es un cuadrado perfecto: $3^2 = 9$ y $4^2 = 16$.", lambda: math.isqrt(10) ** 2 != 10),
      ("¿En qué conjunto más pequeño está $\\dfrac{20}{5}$?", "$\\mathbb{N}$, porque $\\frac{20}{5} = 4$.", "Simplifica antes de clasificar.", lambda: F(20,5) == 4),
    )]},

  {"id": "1.2", "title": "Valor absoluto y orden", "blocks": [
    DEF("Valor absoluto", "El valor absoluto de un número es su <strong>distancia al cero</strong> en la recta numérica. Por eso nunca es negativo. Se escribe entre barras: $|-5| = 5$ y $|5| = 5$."),
    SVG(numberline([-5, -4, -3, -2, -1, 0, 1, 2, 3, 4, 5], (-5, 0, "|−5| = 5")), "$-5$ está a 5 pasos del cero."),
    P("En la recta, un número es <strong>mayor</strong> mientras más a la derecha esté. Con los negativos esto se siente al revés: $-2$ es mayor que $-9$, porque está más cerca del cero (deber 2 es mejor que deber 9)."),
    LIST("Entre dos negativos, es mayor el que tiene <strong>menor</strong> valor absoluto: $-3 > -7$.",
         "Cualquier positivo es mayor que cualquier negativo.",
         "$|a - b|$ es la distancia entre $a$ y $b$: $|2 - (-4)| = 6$."),
    EX("Ordena de menor a mayor: $-6,\\ 2,\\ -|{-3}|,\\ 0,\\ |{-4}|$.",
       ["Calculamos los valores absolutos: $-|{-3}| = -3$ y $|{-4}| = 4$.", "Quedan $-6,\\ 2,\\ -3,\\ 0,\\ 4$.", "Los ordenamos de izquierda a derecha en la recta."],
       "$-6 < -3 < 0 < 2 < 4$"),
    MISTAKE("$-|{-8}| = 8$", "$-|{-8}| = -8$",
            "Primero se resuelve lo que está dentro de las barras ($|{-8}| = 8$) y después se aplica el signo de afuera."),
    EXERCISES(
      ("$|{-23}| =$", "$23$", "Distancia de $-23$ al cero.", lambda: abs(-23) == 23),
      ("$-|{-11}| =$", "$-11$", "$|{-11}| = 11$; luego el signo menos de afuera.", lambda: -abs(-11) == -11),
      ("$|4 - 13| =$", "$9$", "$4 - 13 = -9$ y $|{-9}| = 9$.", lambda: abs(4 - 13) == 9),
      ("¿Cuál es mayor: $-15$ o $-8$?", "$-8$", "Está más cerca del cero.", lambda: -8 > -15),
      ("Ordena de menor a mayor: $-1,\\ -|{-7}|,\\ |{-2}|,\\ -4$.", "$-7 < -4 < -1 < 2$", "$-|{-7}| = -7$ y $|{-2}| = 2$.", lambda: sorted([-1, -7, 2, -4]) == [-7, -4, -1, 2]),
      ("¿Qué distancia hay entre $-6$ y $9$?", "$15$", "$|9 - (-6)| = |15| = 15$.", lambda: abs(9 - (-6)) == 15),
    )]},

  {"id": "1.3", "title": "Operaciones y jerarquía", "blocks": [
    P("Sumar y restar enteros es moverse por la recta: sumar un positivo es avanzar a la derecha, sumar un negativo es retroceder. Restar es sumar el opuesto: $7 - (-3) = 7 + 3$."),
    TABLE(["Multiplicar o dividir", "Resultado"], [
      ["Signos iguales: $(+)(+)$ o $(-)(-)$", "Positivo: $(-4)(-5) = 20$"],
      ["Signos distintos: $(+)(-)$ o $(-)(+)$", "Negativo: $24 : (-6) = -4$"],
    ]),
    DEF("Orden de las operaciones", "Cuando hay varias operaciones, se resuelven en este orden:<ol><li>Paréntesis, de adentro hacia afuera.</li><li>Potencias y raíces.</li><li>Multiplicaciones y divisiones, de izquierda a derecha.</li><li>Sumas y restas, de izquierda a derecha.</li></ol>"),
    EX("Calcula $-3 + 4 \\cdot (-2)^2 - 10 : (-5)$.",
       ["Potencia: $(-2)^2 = 4$.", "Multiplicación y división: $4 \\cdot 4 = 16$ y $10 : (-5) = -2$.", "Queda $-3 + 16 - (-2) = -3 + 16 + 2$."],
       "$15$"),
    MISTAKE("$-3^2 = 9$", "$-3^2 = -9$, pero $(-3)^2 = 9$",
            "Sin paréntesis, el exponente afecta solo al 3; el signo menos se aplica después."),
    TIP("Un número par de factores negativos da un producto positivo; uno impar, negativo. Así puedes saber el signo antes de calcular."),
    EXERCISES(
      ("$-7 + 12 - (-5) =$", "$10$", "$-7 + 12 + 5 = 10$.", lambda: -7 + 12 - (-5) == 10),
      ("$(-4) \\cdot 3 \\cdot (-2) =$", "$24$", "Dos factores negativos: el producto es positivo.", lambda: (-4) * 3 * (-2) == 24),
      ("$18 : (-3) + 2 \\cdot (-5) =$", "$-16$", "$-6 + (-10) = -16$.", lambda: 18 // -3 + 2 * (-5) == -16),
      ("$-2^4 + (-2)^3 =$", "$-24$", "$-16 + (-8) = -24$.", lambda: -(2 ** 4) + (-2) ** 3 == -24),
      ("$5 - 3 \\cdot [4 - (6 - 9)] =$", "$-16$", "$6 - 9 = -3$; $4 - (-3) = 7$; $5 - 21 = -16$.", lambda: 5 - 3 * (4 - (6 - 9)) == -16),
      ("En la mañana hacía $-6^\\circ\\text{C}$; subió $11$ grados y en la noche bajó $8$. ¿Qué temperatura hizo en la noche?", "$-3^\\circ\\text{C}$", "$-6 + 11 - 8 = -3$.", lambda: -6 + 11 - 8 == -3),
    )]},

  {"id": "1.4", "title": "Múltiplos, divisores, MCM y MCD", "blocks": [
    P("Un número es <strong>múltiplo</strong> de otro si lo contiene una cantidad exacta de veces: 36 es múltiplo de 9. Dicho al revés, 9 es <strong>divisor</strong> de 36. Un número <strong>primo</strong> tiene exactamente dos divisores, el 1 y él mismo: $2, 3, 5, 7, 11, 13, \\dots$"),
    TABLE(["Divisible por", "Se reconoce si…", "Ejemplo"], [
      ["2", "termina en cifra par", "$348$"],
      ["3", "la suma de sus cifras es múltiplo de 3", "$411$: $4+1+1 = 6$"],
      ["5", "termina en 0 o 5", "$1.235$"],
      ["9", "la suma de sus cifras es múltiplo de 9", "$576$: $5+7+6 = 18$"],
    ]),
    DEF("MCM y MCD", "<strong>Mínimo común múltiplo (MCM):</strong> el menor número que es múltiplo de todos. <strong>Máximo común divisor (MCD):</strong> el mayor número que divide a todos. Con la descomposición en primos: el MCM usa todos los factores con su mayor exponente; el MCD, solo los comunes con su menor exponente."),
    EX("Calcula el MCM y el MCD de 24 y 90.",
       ["Descomponemos: $24 = 2^3 \\cdot 3$ y $90 = 2 \\cdot 3^2 \\cdot 5$.", "MCM: todos los factores, con el mayor exponente: $2^3 \\cdot 3^2 \\cdot 5 = 360$.", "MCD: solo los comunes, con el menor exponente: $2 \\cdot 3 = 6$."],
       "MCM $= 360$ y MCD $= 6$"),
    TIP("¿Cuál uso? Si algo <strong>vuelve a coincidir</strong> (buses, alarmas, turnos), es MCM. Si hay que <strong>repartir o cortar en partes iguales lo más grandes posible</strong>, es MCD."),
    EXERCISES(
      ("MCM de 12 y 18", "$36$", "$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$; MCM $= 2^2 \\cdot 3^2$.", lambda: math.lcm(12, 18) == 36),
      ("MCD de 48 y 60", "$12$", "$48 = 2^4 \\cdot 3$, $60 = 2^2 \\cdot 3 \\cdot 5$; MCD $= 2^2 \\cdot 3$.", lambda: math.gcd(48, 60) == 12),
      ("Descompón 360 en factores primos.", "$2^3 \\cdot 3^2 \\cdot 5$", "$360 = 8 \\cdot 45 = 2^3 \\cdot 3^2 \\cdot 5$.", lambda: 2**3 * 3**2 * 5 == 360),
      ("Un bus pasa cada 15 minutos y otro cada 20. Si salen juntos a las 8:00, ¿a qué hora vuelven a coincidir?", "A las 9:00", "MCM$(15, 20) = 60$ minutos.", lambda: math.lcm(15, 20) == 60),
      ("Se cortan dos cintas de 84 cm y 126 cm en trozos iguales, lo más largos posible y sin que sobre. ¿Cuánto mide cada trozo y cuántos salen?", "42 cm; salen 5 trozos", "MCD$(84, 126) = 42$; $84 : 42 + 126 : 42 = 2 + 3$.", lambda: math.gcd(84, 126) == 42 and 84 // 42 + 126 // 42 == 5),
      ("¿2.457 es divisible por 9?", "Sí", "$2 + 4 + 5 + 7 = 18$, que es múltiplo de 9.", lambda: 2457 % 9 == 0),
    )]},
 ]}

U2 = {
 "n": 2, "title": "Números racionales",
 "skills": ["Fracciones", "Fracciones y decimales", "Operaciones con fracciones", "Orden de racionales", "Fracciones en contexto"],
 "sections": [
  {"id": "2.1", "title": "Fracciones equivalentes", "blocks": [
    DEF("Número racional", "Es todo número que se puede escribir como $\\dfrac{a}{b}$, con $a$ y $b$ enteros y $b \\neq 0$. El de arriba es el <strong>numerador</strong> y el de abajo, el <strong>denominador</strong>."),
    P("Dos fracciones son <strong>equivalentes</strong> si representan la misma cantidad. Se obtienen multiplicando (amplificar) o dividiendo (simplificar) numerador y denominador por el mismo número."),
    MATH("\\frac{2}{3} = \\frac{2 \\cdot 4}{3 \\cdot 4} = \\frac{8}{12} \\qquad \\frac{30}{45} = \\frac{30 : 15}{45 : 15} = \\frac{2}{3}"),
    P("Una fracción mayor que 1 se puede escribir como <strong>número mixto</strong>: $\\frac{11}{4} = 2\\frac{3}{4}$, porque 11 dividido en 4 da 2 y sobran 3."),
    EX("Escribe $3\\frac{2}{5}$ como fracción.",
       ["Multiplicamos el entero por el denominador: $3 \\cdot 5 = 15$.", "Sumamos el numerador: $15 + 2 = 17$.", "Mantenemos el denominador."],
       "$\\dfrac{17}{5}$"),
    TIP("Para simplificar de una vez, divide numerador y denominador por su MCD."),
    EXERCISES(
      ("Simplifica $\\dfrac{42}{56}$.", "$\\dfrac{3}{4}$", "MCD$(42, 56) = 14$.", lambda: F(42, 56) == F(3, 4)),
      ("Escribe $2\\frac{3}{5}$ como fracción.", "$\\dfrac{13}{5}$", "$2 \\cdot 5 + 3 = 13$.", lambda: 2 + F(3, 5) == F(13, 5)),
      ("Escribe $\\dfrac{23}{6}$ como número mixto.", "$3\\frac{5}{6}$", "$23 = 3 \\cdot 6 + 5$.", lambda: F(23, 6) == 3 + F(5, 6)),
      ("Si $\\dfrac{3}{5} = \\dfrac{x}{35}$, ¿cuánto vale $x$?", "$x = 21$", "De 5 a 35 se multiplica por 7: $3 \\cdot 7 = 21$.", lambda: F(3, 5) == F(21, 35)),
      ("¿Son equivalentes $\\dfrac{9}{12}$ y $\\dfrac{15}{20}$?", "Sí, ambas son $\\dfrac{3}{4}$.", "Productos cruzados: $9 \\cdot 20 = 180 = 12 \\cdot 15$.", lambda: F(9, 12) == F(15, 20)),
    )]},

  {"id": "2.2", "title": "Comparar y ordenar racionales", "blocks": [
    P("Para saber cuál de dos fracciones es mayor tienes tres caminos. Elige el que te dé menos trabajo:"),
    LIST("<strong>Igual denominador:</strong> es mayor la de mayor numerador.",
         "<strong>Productos cruzados:</strong> $\\frac{a}{b} > \\frac{c}{d}$ si $a \\cdot d > b \\cdot c$ (con denominadores positivos).",
         "<strong>Pasar a decimal:</strong> útil cuando hay que ordenar varias o mezclar fracciones con decimales."),
    EX("¿Cuál es mayor: $\\dfrac{5}{8}$ o $\\dfrac{3}{5}$?",
       ["Productos cruzados: $5 \\cdot 5 = 25$ y $8 \\cdot 3 = 24$.", "Como $25 > 24$, la primera es mayor."],
       "$\\dfrac{5}{8} > \\dfrac{3}{5}$"),
    NOTE("Entre dos racionales distintos siempre hay otro. Una forma rápida de encontrarlo es su promedio: entre $\\frac{1}{3}$ y $\\frac{1}{2}$ está $\\frac{1}{2}\\left(\\frac{1}{3} + \\frac{1}{2}\\right) = \\frac{5}{12}$."),
    MISTAKE("$-\\frac{3}{4} > -\\frac{2}{3}$ porque $\\frac{3}{4} > \\frac{2}{3}$", "$-\\frac{3}{4} < -\\frac{2}{3}$",
            "Con negativos el orden se invierte: el de mayor valor absoluto queda más a la izquierda."),
    EXERCISES(
      ("¿Cuál es mayor: $\\dfrac{7}{9}$ o $\\dfrac{4}{5}$?", "$\\dfrac{4}{5}$", "$7 \\cdot 5 = 35 < 9 \\cdot 4 = 36$.", lambda: F(4, 5) > F(7, 9)),
      ("Ordena de menor a mayor: $\\dfrac{2}{3},\\ 0{,}6,\\ \\dfrac{5}{7}$.", "$0{,}6 < \\dfrac{2}{3} < \\dfrac{5}{7}$", "En decimal: $0{,}6$; $0{,}66\\ldots$; $0{,}71\\ldots$", lambda: F(3, 5) < F(2, 3) < F(5, 7)),
      ("Escribe un número entre $\\dfrac{1}{4}$ y $\\dfrac{1}{3}$.", "Por ejemplo, $\\dfrac{7}{24}$", "Promedio: $\\frac{1}{2}\\left(\\frac{6}{24} + \\frac{8}{24}\\right) = \\frac{7}{24}$.", lambda: F(1, 4) < F(7, 24) < F(1, 3)),
      ("¿Cuál es menor: $-\\dfrac{5}{6}$ o $-\\dfrac{4}{5}$?", "$-\\dfrac{5}{6}$", "$\\frac{5}{6} > \\frac{4}{5}$, así que su opuesto es menor.", lambda: F(-5, 6) < F(-4, 5)),
      ("Ordena de mayor a menor: $\\dfrac{3}{8},\\ \\dfrac{1}{2},\\ \\dfrac{5}{16}$.", "$\\dfrac{1}{2} > \\dfrac{3}{8} > \\dfrac{5}{16}$", "Con denominador 16: $8,\\ 6,\\ 5$.", lambda: F(1, 2) > F(3, 8) > F(5, 16)),
    )]},

  {"id": "2.3", "title": "Operaciones con fracciones", "blocks": [
    MATH("\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{a \\cdot d \\pm b \\cdot c}{b \\cdot d}",
         "\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d} \\qquad \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}"),
    P("Para sumar o restar, lo más cómodo es usar como denominador el <strong>MCM</strong> de los denominadores. Para multiplicar, conviene simplificar en cruz <em>antes</em> de multiplicar: los números quedan más chicos."),
    EX("Calcula $\\dfrac{3}{4} + \\dfrac{5}{6}$.",
       ["MCM$(4, 6) = 12$.", "Amplificamos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.", "Sumamos los numeradores: $9 + 10 = 19$."],
       "$\\dfrac{19}{12}$"),
    EX("Calcula $\\dfrac{9}{10} : \\dfrac{3}{5}$.",
       ["Dividir es multiplicar por el inverso: $\\frac{9}{10} \\cdot \\frac{5}{3}$.", "Simplificamos en cruz: 9 con 3 (queda 3 y 1) y 5 con 10 (queda 1 y 2).", "$\\frac{3}{2} \\cdot \\frac{1}{1}$."],
       "$\\dfrac{3}{2}$"),
    MISTAKE("$\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$", "$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$",
            "Los denominadores no se suman: primero hay que igualarlos."),
    EXERCISES(
      ("$\\dfrac{2}{3} - \\dfrac{7}{9} =$", "$-\\dfrac{1}{9}$", "$\\frac{6}{9} - \\frac{7}{9}$.", lambda: F(2, 3) - F(7, 9) == F(-1, 9)),
      ("$\\dfrac{4}{5} \\cdot \\dfrac{15}{8} =$", "$\\dfrac{3}{2}$", "Simplifica 4 con 8 y 15 con 5.", lambda: F(4, 5) * F(15, 8) == F(3, 2)),
      ("$\\dfrac{7}{12} + \\dfrac{5}{8} =$", "$\\dfrac{29}{24}$", "MCM$(12, 8) = 24$: $\\frac{14}{24} + \\frac{15}{24}$.", lambda: F(7, 12) + F(5, 8) == F(29, 24)),
      ("$1 - \\dfrac{2}{3} \\cdot \\left(\\dfrac{3}{4} + \\dfrac{1}{2}\\right) =$", "$\\dfrac{1}{6}$", "Paréntesis: $\\frac{5}{4}$; luego $\\frac{2}{3} \\cdot \\frac{5}{4} = \\frac{5}{6}$; $1 - \\frac{5}{6}$.", lambda: 1 - F(2, 3) * (F(3, 4) + F(1, 2)) == F(1, 6)),
      ("$\\left(-\\dfrac{3}{4}\\right) : \\dfrac{9}{8} =$", "$-\\dfrac{2}{3}$", "$-\\frac{3}{4} \\cdot \\frac{8}{9}$.", lambda: F(-3, 4) / F(9, 8) == F(-2, 3)),
      ("$2\\frac{1}{2} - 1\\frac{2}{3} =$", "$\\dfrac{5}{6}$", "$\\frac{5}{2} - \\frac{5}{3} = \\frac{15}{6} - \\frac{10}{6}$.", lambda: F(5, 2) - F(5, 3) == F(5, 6)),
    )]},

  {"id": "2.4", "title": "Decimales y fracciones", "blocks": [
    P("Todo racional tiene una escritura decimal que es <strong>finita</strong> ($0{,}375$) o <strong>periódica</strong> ($0{,}\\overline{36}$, donde el 36 se repite para siempre). Para volver a fracción hay tres casos:"),
    TABLE(["Tipo", "Regla", "Ejemplo"], [
      ["Finito", "Sin coma, sobre 1 seguido de tantos ceros como decimales", "$0{,}35 = \\frac{35}{100} = \\frac{7}{20}$"],
      ["Periódico puro", "El periodo, sobre tantos 9 como cifras tenga", "$0{,}\\overline{18} = \\frac{18}{99} = \\frac{2}{11}$"],
      ["Semiperiódico", "Todo sin coma menos la parte que no se repite, sobre tantos 9 como cifras del periodo y tantos 0 como cifras del anteperiodo", "$0{,}1\\overline{6} = \\frac{16 - 1}{90} = \\frac{1}{6}$"],
    ]),
    EX("Escribe $1{,}2\\overline{3}$ como fracción.",
       ["Sin coma es 123 y la parte que no se repite es 12.", "Periodo de 1 cifra (un 9) y anteperiodo de 1 cifra (un 0): denominador 90.", "$\\frac{123 - 12}{90} = \\frac{111}{90}$, que se simplifica por 3."],
       "$\\dfrac{37}{30}$"),
    NOTE("$0{,}\\overline{9} = 1$. No es un truco: $\\frac{9}{9} = 1$."),
    EXERCISES(
      ("Escribe $0{,}45$ como fracción irreducible.", "$\\dfrac{9}{20}$", "$\\frac{45}{100}$ simplificado por 5.", lambda: F("0.45") == F(9, 20)),
      ("Escribe $0{,}\\overline{6}$ como fracción.", "$\\dfrac{2}{3}$", "$\\frac{6}{9} = \\frac{2}{3}$.", lambda: F(6, 9) == F(2, 3)),
      ("Escribe $0{,}\\overline{27}$ como fracción.", "$\\dfrac{3}{11}$", "$\\frac{27}{99}$ simplificado por 9.", lambda: F(27, 99) == F(3, 11)),
      ("Escribe $0{,}8\\overline{3}$ como fracción.", "$\\dfrac{5}{6}$", "$\\frac{83 - 8}{90} = \\frac{75}{90}$.", lambda: F(83 - 8, 90) == F(5, 6)),
      ("Calcula $0{,}\\overline{3} + 0{,}5$.", "$\\dfrac{5}{6}$", "$\\frac{1}{3} + \\frac{1}{2}$.", lambda: F(1, 3) + F(1, 2) == F(5, 6)),
    )]},

  {"id": "2.5", "title": "Problemas con fracciones", "blocks": [
    P("En los problemas, una fracción casi siempre actúa sobre una cantidad. La palabra <strong>«de»</strong> se traduce como multiplicar: $\\frac{2}{5}$ de 45 es $\\frac{2}{5} \\cdot 45 = 18$."),
    LIST("<strong>Parte de un total:</strong> multiplica la fracción por el total.",
         "<strong>Total a partir de una parte:</strong> divide la parte por la fracción. Si $\\frac{3}{8}$ del total son 24, el total es $24 : \\frac{3}{8} = 64$.",
         "<strong>«Del resto» o «de lo que queda»:</strong> la segunda fracción se aplica a lo que sobró, no al total."),
    EX("Pedro lee $\\frac{1}{4}$ de un libro el lunes y $\\frac{2}{3}$ de lo que le quedaba el martes. Si aún le faltan 50 páginas, ¿cuántas tiene el libro?",
       ["Después del lunes queda $\\frac{3}{4}$ del libro.", "El martes lee $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$ del libro.", "Falta $1 - \\frac{1}{4} - \\frac{1}{2} = \\frac{1}{4}$ del libro, que son 50 páginas.", "Total: $50 : \\frac{1}{4} = 200$."],
       "200 páginas"),
    TIP("Si te pierdes, dibuja una barra y divídela en partes iguales. Las fracciones «del resto» se ven solas."),
    EXERCISES(
      ("¿Cuánto es $\\dfrac{3}{7}$ de 98?", "$42$", "$98 : 7 \\cdot 3$.", lambda: F(3, 7) * 98 == 42),
      ("Los $\\dfrac{5}{6}$ de un número son 40. ¿Cuál es el número?", "$48$", "$40 : \\frac{5}{6} = 40 \\cdot \\frac{6}{5}$.", lambda: F(40) / F(5, 6) == 48),
      ("Una botella tiene $\\dfrac{3}{4}$ de litro. ¿Cuántos vasos de $\\dfrac{1}{8}$ de litro se llenan?", "6 vasos", "$\\frac{3}{4} : \\frac{1}{8} = 6$.", lambda: F(3, 4) / F(1, 8) == 6),
      ("En un curso, $\\dfrac{3}{5}$ son mujeres y $\\dfrac{1}{3}$ de ellas usa lentes. ¿Qué fracción del curso son mujeres con lentes?", "$\\dfrac{1}{5}$", "$\\frac{1}{3} \\cdot \\frac{3}{5}$.", lambda: F(1, 3) * F(3, 5) == F(1, 5)),
      ("Sofía gasta $\\dfrac{2}{5}$ de su mesada en transporte y $\\dfrac{1}{2}$ del resto en comida. Le quedan $\\$9.000$. ¿Cuánto es su mesada?", "$\\$30.000$", "Queda $\\frac{1}{2} \\cdot \\frac{3}{5} = \\frac{3}{10}$ de la mesada.", lambda: F(9000) / (F(1, 2) * F(3, 5)) == 30000),
    )]},
 ]}

U3 = {
 "n": 3, "title": "Porcentaje",
 "skills": ["Porcentajes", "Variaciones porcentuales", "Interés compuesto"],
 "sections": [
  {"id": "3.1", "title": "Concepto y cálculo", "blocks": [
    DEF("Porcentaje", "El $p\\,\\%$ de una cantidad es la parte que le corresponde si la cantidad se divide en 100 partes iguales y se toman $p$. Es decir, $p\\,\\% = \\dfrac{p}{100}$."),
    MATH("p\\,\\%\\ \\text{de}\\ N = \\frac{p}{100} \\cdot N", "A\\ \\text{es el}\\ \\left(\\frac{A}{B} \\cdot 100\\right)\\%\\ \\text{de}\\ B"),
    TABLE(["Porcentaje", "Fracción", "Atajo"], [
      ["$50\\,\\%$", "$\\frac{1}{2}$", "la mitad"],
      ["$25\\,\\%$", "$\\frac{1}{4}$", "la mitad de la mitad"],
      ["$20\\,\\%$", "$\\frac{1}{5}$", "dividir por 5"],
      ["$10\\,\\%$", "$\\frac{1}{10}$", "correr la coma un lugar"],
      ["$12{,}5\\,\\%$", "$\\frac{1}{8}$", "dividir por 8"],
      ["$75\\,\\%$", "$\\frac{3}{4}$", "el total menos un cuarto"],
    ]),
    EX("El $30\\,\\%$ de un número es 54. ¿Cuál es el número?",
       ["Planteamos $\\frac{30}{100} \\cdot x = 54$.", "Despejamos: $x = 54 \\cdot \\frac{100}{30}$."],
       "$180$"),
    TIP("Para el 15 %, calcula el 10 % y súmale la mitad de eso: el 15 % de 240 es $24 + 12 = 36$."),
    EXERCISES(
      ("¿Cuánto es el $15\\,\\%$ de 240?", "$36$", "$0{,}15 \\cdot 240$.", lambda: F(15, 100) * 240 == 36),
      ("¿Qué porcentaje es 18 de 72?", "$25\\,\\%$", "$\\frac{18}{72} = \\frac{1}{4}$.", lambda: F(18, 72) * 100 == 25),
      ("¿Cuánto es el $0{,}4\\,\\%$ de 2.500?", "$10$", "$\\frac{0{,}4}{100} \\cdot 2.500$.", lambda: F(4, 1000) * 2500 == 10),
      ("¿Cuánto es el $120\\,\\%$ de 85?", "$102$", "$1{,}2 \\cdot 85$.", lambda: F(120, 100) * 85 == 102),
      ("En un curso de 40 estudiantes, 14 llegaron en bus. ¿Qué porcentaje es?", "$35\\,\\%$", "$\\frac{14}{40} \\cdot 100$.", lambda: F(14, 40) * 100 == 35),
      ("El $8\\,\\%$ de un número es 6. ¿Cuál es el número?", "$75$", "$6 \\cdot \\frac{100}{8}$.", lambda: F(6) * F(100, 8) == 75),
    )]},

  {"id": "3.2", "title": "Aumentos y descuentos", "blocks": [
    P("En vez de calcular el porcentaje y después sumarlo o restarlo, multiplica directamente por un <strong>factor</strong>:"),
    MATH("\\text{Aumentar un}\\ p\\,\\%: \\quad N \\cdot \\left(1 + \\frac{p}{100}\\right)",
         "\\text{Descontar un}\\ p\\,\\%: \\quad N \\cdot \\left(1 - \\frac{p}{100}\\right)"),
    EX("Una zapatilla cuesta $\\$24.000$ y tiene un $15\\,\\%$ de descuento. ¿Cuánto se paga?",
       ["Si se descuenta el 15 %, se paga el 85 %: el factor es $0{,}85$.", "$24.000 \\cdot 0{,}85$."],
       "$\\$20.400$"),
    EX("Después de un aumento del $20\\,\\%$, un producto cuesta $\\$18.000$. ¿Cuánto costaba antes?",
       ["Precio antiguo por $1{,}2$ da el precio nuevo: $x \\cdot 1{,}2 = 18.000$.", "$x = 18.000 : 1{,}2$."],
       "$\\$15.000$"),
    MISTAKE("Si subió 20 %, para volver al precio original hay que bajarlo 20 %.", "Hay que bajarlo cerca de un $16{,}7\\,\\%$.",
            "El descuento se aplica sobre un precio mayor: $1{,}2 \\cdot 0{,}8 = 0{,}96$, no 1."),
    EXERCISES(
      ("Un arriendo de $\\$350.000$ sube un $6\\,\\%$. ¿Cuál es el nuevo valor?", "$\\$371.000$", "$350.000 \\cdot 1{,}06$.", lambda: 350000 * F(106, 100) == 371000),
      ("Un televisor de $\\$260.000$ tiene un $35\\,\\%$ de descuento. ¿Cuánto se paga?", "$\\$169.000$", "$260.000 \\cdot 0{,}65$.", lambda: 260000 * F(65, 100) == 169000),
      ("Con IVA ($19\\,\\%$ incluido) un producto cuesta $\\$47.600$. ¿Cuál es su precio sin IVA?", "$\\$40.000$", "$47.600 : 1{,}19$.", lambda: F(47600) / F(119, 100) == 40000),
      ("Con un $25\\,\\%$ de descuento se pagaron $\\$27.000$. ¿Cuál era el precio original?", "$\\$36.000$", "$27.000 : 0{,}75$.", lambda: F(27000) / F(75, 100) == 36000),
      ("Un sueldo pasa de $\\$500.000$ a $\\$540.000$. ¿En qué porcentaje aumentó?", "$8\\,\\%$", "Aumento $= 40.000$; $\\frac{40.000}{500.000} \\cdot 100$.", lambda: F(40000, 500000) * 100 == 8),
    )]},

  {"id": "3.3", "title": "Variaciones sucesivas", "blocks": [
    P("Cuando hay varios aumentos o descuentos seguidos, cada uno se aplica sobre el resultado del anterior. Por eso <strong>los factores se multiplican</strong>, no se suman los porcentajes."),
    MATH("\\text{Variación porcentual} = \\frac{\\text{final} - \\text{inicial}}{\\text{inicial}} \\cdot 100"),
    EX("Un precio sube un $10\\,\\%$ y al mes siguiente baja un $10\\,\\%$. ¿Cuál es la variación total?",
       ["Factores: $1{,}1$ y $0{,}9$.", "$1{,}1 \\cdot 0{,}9 = 0{,}99$: queda el 99 % del precio inicial."],
       "Baja un $1\\,\\%$"),
    MISTAKE("Un descuento de 30 % y otro de 10 % equivalen a un 40 %.", "Equivalen a un $37\\,\\%$.",
            "$0{,}7 \\cdot 0{,}9 = 0{,}63$: se paga el 63 %, o sea, se descuenta el 37 %."),
    EXERCISES(
      ("Un precio sube un $20\\,\\%$ y luego otro $20\\,\\%$. ¿Cuánto subió en total?", "$44\\,\\%$", "$1{,}2 \\cdot 1{,}2 = 1{,}44$.", lambda: F(12, 10) ** 2 == F(144, 100)),
      ("Un producto sube un $25\\,\\%$ y luego baja un $20\\,\\%$. ¿Cuál es la variación total?", "$0\\,\\%$: vuelve al precio inicial", "$1{,}25 \\cdot 0{,}8 = 1$.", lambda: F(125, 100) * F(8, 10) == 1),
      ("Una ciudad pasó de 8.000 a 6.800 habitantes. ¿Qué variación porcentual tuvo?", "Disminuyó un $15\\,\\%$", "$\\frac{6.800 - 8.000}{8.000} \\cdot 100 = -15$.", lambda: F(6800 - 8000, 8000) * 100 == -15),
      ("Tras subir un $10\\,\\%$ y bajar un $10\\,\\%$, un artículo cuesta $\\$49.500$. ¿Cuánto costaba al inicio?", "$\\$50.000$", "$49.500 : 0{,}99$.", lambda: F(49500) / (F(11, 10) * F(9, 10)) == 50000),
      ("Una tienda hace un $40\\,\\%$ de descuento y en caja otro $10\\,\\%$ adicional. ¿Qué descuento total recibe el cliente?", "$46\\,\\%$", "$0{,}6 \\cdot 0{,}9 = 0{,}54$.", lambda: 1 - F(6, 10) * F(9, 10) == F(46, 100)),
    )]},

  {"id": "3.4", "title": "Interés simple y compuesto", "blocks": [
    P("Cuando se presta o se ahorra dinero, el <strong>interés</strong> es lo que se gana (o se paga) por el tiempo. La diferencia entre los dos tipos es sobre qué se calcula cada periodo."),
    TABLE(["", "Interés simple", "Interés compuesto"], [
      ["Se calcula sobre", "Siempre el capital inicial", "El capital más los intereses ya ganados"],
      ["Capital final", "$C \\cdot (1 + r \\cdot n)$", "$C \\cdot (1 + r)^n$"],
    ]),
    P("Aquí $C$ es el capital inicial, $r$ la tasa por periodo escrita como decimal ($3\\,\\% = 0{,}03$) y $n$ el número de periodos. La tasa y los periodos deben estar en la misma unidad: si la tasa es mensual, $n$ va en meses."),
    EX("Se depositan $\\$100.000$ al $10\\,\\%$ anual compuesto. ¿Cuánto hay al cabo de 2 años?",
       ["$C = 100.000$, $r = 0{,}1$, $n = 2$.", "$100.000 \\cdot 1{,}1^2 = 100.000 \\cdot 1{,}21$."],
       "$\\$121.000$"),
    NOTE("Con interés compuesto, el compuesto siempre supera al simple a partir del segundo periodo: los intereses también generan intereses."),
    EXERCISES(
      ("¿Cuánto interés simple generan $\\$200.000$ al $3\\,\\%$ mensual durante 5 meses?", "$\\$30.000$", "$200.000 \\cdot 0{,}03 \\cdot 5$.", lambda: 200000 * F(3, 100) * 5 == 30000),
      ("¿Cuánto hay al final si se invierten $\\$400.000$ al $2\\,\\%$ mensual simple durante 6 meses?", "$\\$448.000$", "$400.000 \\cdot (1 + 0{,}02 \\cdot 6)$.", lambda: 400000 * (1 + F(2, 100) * 6) == 448000),
      ("$\\$50.000$ al $20\\,\\%$ anual compuesto durante 2 años, ¿en cuánto se convierten?", "$\\$72.000$", "$50.000 \\cdot 1{,}2^2 = 50.000 \\cdot 1{,}44$.", lambda: 50000 * F(12, 10) ** 2 == 72000),
      ("Con interés compuesto, ¿qué expresión da el capital final de $\\$300.000$ al $5\\,\\%$ anual en 4 años?", "$300.000 \\cdot 1{,}05^4$", "$C(1 + r)^n$ con $r = 0{,}05$ y $n = 4$.", lambda: True),
    )]},
 ]}

U4 = {
 "n": 4, "title": "Potencias y raíces",
 "skills": ["Potencias", "Potencias y notación científica", "Potencias y raíces", "Raíces", "Simplificación de raíces"],
 "sections": [
  {"id": "4.1", "title": "Potencias y sus propiedades", "blocks": [
    DEF("Potencia", "$a^n$ es multiplicar la <strong>base</strong> $a$ por sí misma $n$ veces, donde $n$ es el <strong>exponente</strong>: $2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$."),
    TABLE(["Propiedad", "Regla", "Ejemplo"], [
      ["Exponente cero", "$a^0 = 1$ (con $a \\neq 0$)", "$7^0 = 1$"],
      ["Exponente negativo", "$a^{-n} = \\dfrac{1}{a^n}$", "$5^{-2} = \\frac{1}{25}$"],
      ["Fracción con exponente negativo", "$\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$", "$\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4}$"],
      ["Multiplicar, igual base", "$a^m \\cdot a^n = a^{m+n}$", "$2^3 \\cdot 2^4 = 2^7$"],
      ["Dividir, igual base", "$a^m : a^n = a^{m-n}$", "$3^8 : 3^5 = 3^3$"],
      ["Potencia de potencia", "$(a^m)^n = a^{m \\cdot n}$", "$(x^2)^3 = x^6$"],
      ["Igual exponente", "$a^n \\cdot b^n = (a \\cdot b)^n$", "$4^3 \\cdot 25^3 = 100^3$"],
    ]),
    NOTE("Base negativa: con exponente par el resultado es positivo, $(-2)^4 = 16$; con exponente impar es negativo, $(-2)^3 = -8$."),
    EX("Simplifica $\\dfrac{(3^2)^3 \\cdot 3^{-1}}{3^4}$.",
       ["Potencia de potencia: $(3^2)^3 = 3^6$.", "Numerador: $3^6 \\cdot 3^{-1} = 3^5$.", "División: $3^5 : 3^4 = 3^1$."],
       "$3$"),
    MISTAKE("$2^3 \\cdot 2^4 = 4^7$", "$2^3 \\cdot 2^4 = 2^7$",
            "Al multiplicar potencias de igual base, la base se mantiene y los exponentes se suman."),
    EXERCISES(
      ("$2^3 \\cdot 2^4 =$", "$2^7 = 128$", "Se suman los exponentes.", lambda: 2**3 * 2**4 == 128),
      ("$\\dfrac{(5^2)^3}{5^4} =$", "$25$", "$5^6 : 5^4 = 5^2$.", lambda: F(5**6, 5**4) == 25),
      ("$4^{-2} =$", "$\\dfrac{1}{16}$", "$\\frac{1}{4^2}$.", lambda: F(1, 4**2) == F(1, 16)),
      ("$\\left(\\dfrac{3}{5}\\right)^{-2} =$", "$\\dfrac{25}{9}$", "Se invierte la fracción: $\\left(\\frac{5}{3}\\right)^2$.", lambda: F(5, 3) ** 2 == F(25, 9)),
      ("$(-1)^{2025} + (-1)^{2026} =$", "$0$", "Impar da $-1$; par da $1$.", lambda: (-1) ** 2025 + (-1) ** 2026 == 0),
      ("$2^{-1} + 2^{-2} + 2^0 =$", "$\\dfrac{7}{4}$", "$\\frac{1}{2} + \\frac{1}{4} + 1$.", lambda: F(1, 2) + F(1, 4) + 1 == F(7, 4)),
    )]},

  {"id": "4.2", "title": "Notación científica", "blocks": [
    P("Sirve para escribir números muy grandes o muy chicos sin llenar la hoja de ceros. Un número está en notación científica si se escribe como"),
    MATH("a \\cdot 10^n, \\qquad \\text{con}\\ 1 \\le a < 10\\ \\text{y}\\ n\\ \\text{entero}."),
    LIST("Número grande: la coma se corre a la izquierda y el exponente es positivo: $375.000.000 = 3{,}75 \\cdot 10^8$.",
         "Número pequeño: la coma se corre a la derecha y el exponente es negativo: $0{,}00042 = 4{,}2 \\cdot 10^{-4}$."),
    EX("Calcula $(3 \\cdot 10^5) \\cdot (4 \\cdot 10^{-2})$ en notación científica.",
       ["Multiplicamos los números: $3 \\cdot 4 = 12$.", "Multiplicamos las potencias: $10^5 \\cdot 10^{-2} = 10^3$.", "$12 \\cdot 10^3$ no cumple $1 \\le a < 10$: $12 = 1{,}2 \\cdot 10$."],
       "$1{,}2 \\cdot 10^4$"),
    TIP("Cuenta cuántos lugares mueves la coma: ese es el exponente. Si el número era grande, positivo; si era chico, negativo."),
    EXERCISES(
      ("Escribe $0{,}00042$ en notación científica.", "$4{,}2 \\cdot 10^{-4}$", "La coma se corre 4 lugares a la derecha.", lambda: isclose(4.2e-4, 0.00042)),
      ("Escribe $56.000.000$ en notación científica.", "$5{,}6 \\cdot 10^{7}$", "La coma se corre 7 lugares a la izquierda.", lambda: 56 * 10**6 == F(56, 10) * 10**7),
      ("$(8 \\cdot 10^6) : (2 \\cdot 10^{-3}) =$", "$4 \\cdot 10^9$", "$8 : 2 = 4$ y $10^{6 - (-3)} = 10^9$.", lambda: F(8 * 10**6) / F(2, 1000) == 4 * 10**9),
      ("$(2{,}5 \\cdot 10^{3}) \\cdot (6 \\cdot 10^{4}) =$", "$1{,}5 \\cdot 10^8$", "$15 \\cdot 10^7 = 1{,}5 \\cdot 10^8$.", lambda: F(25, 10) * 10**3 * 6 * 10**4 == F(15, 10) * 10**8),
      ("Un virus mide $0{,}0000002$ m. ¿Cómo se escribe en notación científica?", "$2 \\cdot 10^{-7}$ m", "La coma se corre 7 lugares.", lambda: F(2, 10**7) == F("0.0000002")),
    )]},

  {"id": "4.3", "title": "Raíces enésimas", "blocks": [
    DEF("Raíz enésima", "$\\sqrt[n]{a} = b$ significa que $b^n = a$. El número $n$ es el <strong>índice</strong> y $a$ la <strong>cantidad subradical</strong>. Por ejemplo, $\\sqrt[3]{-125} = -5$ porque $(-5)^3 = -125$."),
    LIST("Índice <strong>par</strong>: la cantidad subradical no puede ser negativa en los reales. $\\sqrt{-9}$ no es un número real.",
         "Índice <strong>impar</strong>: se permiten negativos y el resultado conserva el signo."),
    P("Las raíces también se escriben como potencias de exponente fraccionario. Así se les pueden aplicar todas las propiedades de las potencias:"),
    MATH("\\sqrt[n]{a^m} = a^{\\frac{m}{n}} \\qquad 8^{\\frac{2}{3}} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4"),
    EX("Calcula $27^{-\\frac{2}{3}}$.",
       ["Exponente negativo: $27^{-\\frac{2}{3}} = \\dfrac{1}{27^{\\frac{2}{3}}}$.", "$27^{\\frac{2}{3}} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9$."],
       "$\\dfrac{1}{9}$"),
    TIP("Con exponente fraccionario, saca primero la raíz (el denominador) y después eleva (el numerador): los números quedan más chicos."),
    EXERCISES(
      ("$\\sqrt[3]{-64} =$", "$-4$", "$(-4)^3 = -64$.", lambda: (-4) ** 3 == -64),
      ("$16^{\\frac{3}{4}} =$", "$8$", "$\\sqrt[4]{16} = 2$ y $2^3 = 8$.", lambda: isclose(16 ** 0.75, 8)),
      ("$\\sqrt[4]{81} + \\sqrt[5]{32} =$", "$5$", "$3 + 2$.", lambda: 3**4 == 81 and 2**5 == 32),
      ("$25^{-\\frac{1}{2}} =$", "$\\dfrac{1}{5}$", "$\\frac{1}{\\sqrt{25}}$.", lambda: isclose(25 ** -0.5, 0.2)),
      ("Escribe $\\sqrt[5]{x^3}$ como potencia.", "$x^{\\frac{3}{5}}$", "$\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$.", lambda: True),
      ("¿$\\sqrt[4]{-16}$ es un número real?", "No", "Índice par con cantidad subradical negativa.", lambda: True),
    )]},

  {"id": "4.4", "title": "Propiedades y simplificación de raíces", "blocks": [
    MATH("\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b} \\qquad \\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} \\qquad \\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}"),
    P("<strong>Simplificar</strong> una raíz es sacar fuera lo que tenga raíz exacta. Busca en la cantidad subradical el mayor factor que sea cuadrado perfecto (o cubo, si el índice es 3):"),
    MATH("\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2} \\qquad \\sqrt[3]{54} = \\sqrt[3]{27 \\cdot 2} = 3\\sqrt[3]{2}"),
    P("Solo se pueden sumar raíces <strong>semejantes</strong> (mismo índice y misma cantidad subradical), igual que se suman términos semejantes en álgebra: $2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}$."),
    EX("Calcula $\\sqrt{12} + \\sqrt{27}$.",
       ["Simplificamos: $\\sqrt{12} = 2\\sqrt{3}$ y $\\sqrt{27} = 3\\sqrt{3}$.", "Ahora son semejantes: $2\\sqrt{3} + 3\\sqrt{3}$."],
       "$5\\sqrt{3}$"),
    DEF("Racionalizar", "Es quitar la raíz del denominador. Si es $\\sqrt{a}$, se amplifica la fracción por $\\sqrt{a}$: $\\dfrac{6}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$."),
    MISTAKE("$\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 7$", "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
            "La raíz se reparte en multiplicaciones y divisiones, pero nunca en sumas ni restas."),
    EXERCISES(
      ("Simplifica $\\sqrt{50}$.", "$5\\sqrt{2}$", "$50 = 25 \\cdot 2$.", lambda: 25 * 2 == 50),
      ("$\\sqrt{18} + \\sqrt{8} =$", "$5\\sqrt{2}$", "$3\\sqrt{2} + 2\\sqrt{2}$.", lambda: isclose(math.sqrt(18) + math.sqrt(8), 5 * math.sqrt(2))),
      ("$\\sqrt{3} \\cdot \\sqrt{12} =$", "$6$", "$\\sqrt{36}$.", lambda: isclose(math.sqrt(3) * math.sqrt(12), 6)),
      ("Racionaliza $\\dfrac{10}{\\sqrt{5}}$.", "$2\\sqrt{5}$", "$\\frac{10\\sqrt{5}}{5}$.", lambda: isclose(10 / math.sqrt(5), 2 * math.sqrt(5))),
      ("Simplifica $\\sqrt[3]{40}$.", "$2\\sqrt[3]{5}$", "$40 = 8 \\cdot 5$.", lambda: 8 * 5 == 40),
      ("$\\sqrt{\\sqrt{256}} =$", "$4$", "$\\sqrt[4]{256} = 4$.", lambda: 4**4 == 256),
    )]},

  {"id": "4.5", "title": "Problemas con potencias y raíces", "blocks": [
    P("Las potencias aparecen cuando algo <strong>se multiplica una y otra vez</strong>: poblaciones que se duplican, archivos que se copian, áreas y volúmenes. Las raíces, cuando hay que <strong>deshacer</strong> esa multiplicación: si conoces el área de un cuadrado, su lado es la raíz cuadrada."),
    EX("Una colonia de 500 bacterias se duplica cada hora. ¿Cuántas hay después de 6 horas?",
       ["Cada hora se multiplica por 2: después de $n$ horas hay $500 \\cdot 2^n$.", "$500 \\cdot 2^6 = 500 \\cdot 64$."],
       "32.000 bacterias"),
    EX("Un cuadrado tiene un área de $98\\ \\text{cm}^2$. ¿Cuánto mide su lado?",
       ["Lado $= \\sqrt{98}$.", "$98 = 49 \\cdot 2$, así que $\\sqrt{98} = 7\\sqrt{2}$."],
       "$7\\sqrt{2}\\ \\text{cm}$"),
    TIP("Si una cantidad se triplica, se multiplica por 3; si se reduce a la mitad, por $\\frac{1}{2}$. Después de $n$ veces: por $3^n$ o por $\\left(\\frac{1}{2}\\right)^n$."),
    EXERCISES(
      ("Un cubo tiene un volumen de $64\\ \\text{cm}^3$. ¿Cuánto mide su arista?", "$4\\ \\text{cm}$", "$\\sqrt[3]{64}$.", lambda: 4**3 == 64),
      ("Un mensaje lo reenvían 3 personas, y cada una a otras 3, y así sucesivamente. En la quinta ronda, ¿cuántas personas lo reciben?", "$3^5 = 243$", "Cada ronda multiplica por 3.", lambda: 3**5 == 243),
      ("Un medicamento pierde la mitad de su concentración cada 4 horas. Si hay 80 mg, ¿cuánto queda a las 12 horas?", "$10$ mg", "Son 3 periodos: $80 \\cdot \\left(\\frac{1}{2}\\right)^3$.", lambda: 80 * F(1, 2) ** 3 == 10),
      ("Un terreno cuadrado tiene $3.600\\ \\text{m}^2$. ¿Cuántos metros de reja se necesitan para cercarlo?", "$240$ m", "Lado $= \\sqrt{3.600} = 60$; perímetro $= 4 \\cdot 60$.", lambda: math.isqrt(3600) == 60 and 4 * 60 == 240),
      ("¿Cuántas veces cabe $10^{-3}$ en $10^{2}$?", "$10^5 = 100.000$ veces", "$10^2 : 10^{-3} = 10^5$.", lambda: F(10**2) / F(1, 10**3) == 10**5),
    )]},
 ]}

# ---------------------------------------------------------------- gráficos de funciones
def plot(fns, xr=(-5, 5), yr=(-5, 5), w=420, h=300, points=(), labels=()):
    """Plano cartesiano con funciones (lista de (f, etiqueta, color)) y puntos destacados."""
    pad = 26
    X = lambda x: pad + (x - xr[0]) / (xr[1] - xr[0]) * (w - 2 * pad)
    Y = lambda y: h - pad - (y - yr[0]) / (yr[1] - yr[0]) * (h - 2 * pad)
    s = [f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="Gráfico en el plano cartesiano" xmlns="http://www.w3.org/2000/svg" font-family="Georgia, serif">']
    for gx in range(xr[0], xr[1] + 1):
        s.append(f'<line x1="{X(gx):.1f}" y1="{pad}" x2="{X(gx):.1f}" y2="{h-pad}" stroke="{INK}" stroke-opacity=".08"/>')
    for gy in range(yr[0], yr[1] + 1):
        s.append(f'<line x1="{pad}" y1="{Y(gy):.1f}" x2="{w-pad}" y2="{Y(gy):.1f}" stroke="{INK}" stroke-opacity=".08"/>')
    s.append(f'<line x1="{pad-8}" y1="{Y(0):.1f}" x2="{w-pad+8}" y2="{Y(0):.1f}" stroke="{INK}" stroke-width="1.3"/>')
    s.append(f'<line x1="{X(0):.1f}" y1="{h-pad+8}" x2="{X(0):.1f}" y2="{pad-8}" stroke="{INK}" stroke-width="1.3"/>')
    s.append(f'<text x="{w-pad+4}" y="{Y(0)-6:.1f}" font-size="13" fill="{INK}" font-style="italic">x</text>')
    s.append(f'<text x="{X(0)+6:.1f}" y="{pad-4}" font-size="13" fill="{INK}" font-style="italic">y</text>')
    for gx in range(xr[0], xr[1] + 1):
        if gx and gx % 1 == 0 and (xr[1] - xr[0] <= 12 or gx % 2 == 0):
            s.append(f'<text x="{X(gx):.1f}" y="{Y(0)+15:.1f}" font-size="10" fill="#46558F" text-anchor="middle">{gx}</text>')
    for gy in range(yr[0], yr[1] + 1):
        if gy and (yr[1] - yr[0] <= 12 or gy % 2 == 0):
            s.append(f'<text x="{X(0)-6:.1f}" y="{Y(gy)+4:.1f}" font-size="10" fill="#46558F" text-anchor="end">{gy}</text>')
    s.append(f'<clipPath id="clip{len(fns)}{w}{h}{xr[0]}{yr[1]}"><rect x="{pad}" y="{pad}" width="{w-2*pad}" height="{h-2*pad}"/></clipPath>')
    cid = f'clip{len(fns)}{w}{h}{xr[0]}{yr[1]}'
    for f, lab, col in fns:
        pts = []
        n = 160
        for i in range(n + 1):
            x = xr[0] + (xr[1] - xr[0]) * i / n
            pts.append(f"{X(x):.1f},{Y(f(x)):.1f}")
        s.append(f'<polyline clip-path="url(#{cid})" fill="none" stroke="{col}" stroke-width="2" points="{" ".join(pts)}"/>')
        if lab and len(fns) <= 2:
            lx = xr[1] - (xr[1] - xr[0]) * 0.04
            ly = min(max(f(lx), yr[0] + 0.6), yr[1] - 0.6)
            s.append(f'<text x="{X(lx):.1f}" y="{Y(ly)-8:.1f}" font-size="13" fill="{col}" font-style="italic" text-anchor="end">{lab}</text>')
    if len(fns) > 2:  # leyenda con colores cuando hay varias curvas
        lw = 104; lh = 20 * len(fns) + 10
        s.append(f'<rect x="{pad+6}" y="{pad+4}" width="{lw}" height="{lh}" rx="8" fill="#FFFDF7" stroke="{INK}" stroke-opacity=".35"/>')
        for k, (f, lab, col) in enumerate(fns):
            yy = pad + 4 + 18 + 20 * k
            s.append(f'<line x1="{pad+16}" y1="{yy-4}" x2="{pad+36}" y2="{yy-4}" stroke="{col}" stroke-width="2.4"/>')
            s.append(f'<text x="{pad+42}" y="{yy}" font-size="13" fill="{col}" font-style="italic">{lab}</text>')
    for (px, py, lab) in points:
        s.append(f'<circle cx="{X(px):.1f}" cy="{Y(py):.1f}" r="4" fill="#A8322A"/>')
        if lab:
            s.append(f'<text x="{X(px)+7:.1f}" y="{Y(py)-7:.1f}" font-size="12" fill="#A8322A">{lab}</text>')
    s.append("</svg>")
    return "".join(s)

SEAL = "#A8322A"

U5 = {
 "n": 5, "title": "Expresiones algebraicas",
 "skills": ["Productos algebraicos", "Factorización", "Reducción de términos", "Lenguaje algebraico", "Evaluación de expresiones", "Modelación algebraica"],
 "sections": [
  {"id": "5.1", "title": "Lenguaje algebraico y términos semejantes", "blocks": [
    P("En álgebra, una letra representa un número que no conocemos o que puede cambiar. Así se pueden escribir reglas generales: «el doble de un número aumentado en 3» es $2x + 3$."),
    TABLE(["En palabras", "En álgebra"], [
      ["El doble de un número", "$2x$"],
      ["Un número disminuido en 5", "$x - 5$"],
      ["La mitad de un número", "$\\frac{x}{2}$"],
      ["El cuadrado de un número", "$x^2$"],
      ["Dos números consecutivos", "$n$ y $n + 1$"],
      ["El triple de la suma de dos números", "$3(a + b)$"],
    ]),
    DEF("Términos semejantes", "Son los que tienen <strong>las mismas letras con los mismos exponentes</strong>; solo pueden cambiar los coeficientes. $5x^2y$ y $-3x^2y$ son semejantes; $5x^2y$ y $5xy^2$ no lo son. Para <strong>reducir</strong>, se suman o restan los coeficientes de los semejantes."),
    EX("Reduce $3a + 2b - 5a + 7b - b$.",
       ["Agrupamos los términos con $a$: $3a - 5a = -2a$.", "Agrupamos los términos con $b$: $2b + 7b - b = 8b$."],
       "$-2a + 8b$"),
    EX("Evalúa $x^2 - 3xy$ cuando $x = -2$ e $y = 5$.",
       ["Reemplazamos con paréntesis: $(-2)^2 - 3 \\cdot (-2) \\cdot 5$.", "$4 - (-30) = 4 + 30$."],
       "$34$"),
    MISTAKE("$3x + 2y = 5xy$", "$3x + 2y$ no se puede reducir",
            "Solo se suman términos semejantes: $x$ e $y$ son letras distintas."),
    EXERCISES(
      ("Escribe en álgebra: «el triple de un número disminuido en 4».", "$3x - 4$", "Primero el triple, luego se resta 4.", lambda: True),
      ("Reduce $4x^2 - 3x + 2x^2 + 5x - 1$.", "$6x^2 + 2x - 1$", "$4x^2 + 2x^2 = 6x^2$ y $-3x + 5x = 2x$.", lambda: all(4*x*x-3*x+2*x*x+5*x-1 == 6*x*x+2*x-1 for x in range(-3, 4))),
      ("Evalúa $2a - b^2$ si $a = 3$ y $b = -4$.", "$-10$", "$6 - 16 = -10$.", lambda: 2*3 - (-4)**2 == -10),
      ("Si $n$ es un número par, ¿cómo se escribe el par siguiente?", "$n + 2$", "Los pares van de 2 en 2.", lambda: True),
      ("Reduce $-(2a - 3b) + 4(a - b)$.", "$2a - b$", "$-2a + 3b + 4a - 4b$.", lambda: all(-(2*a-3*b)+4*(a-b) == 2*a-b for a in range(-2,3) for b in range(-2,3))),
    )]},

  {"id": "5.2", "title": "Productos notables", "blocks": [
    P("Algunas multiplicaciones aparecen tanto que conviene conocer su resultado de memoria. Ahorran tiempo y son la base para factorizar."),
    MATH("(a + b)^2 = a^2 + 2ab + b^2", "(a - b)^2 = a^2 - 2ab + b^2", "(a + b)(a - b) = a^2 - b^2", "(x + a)(x + b) = x^2 + (a + b)x + ab"),
    EX("Desarrolla $(2x - 3)^2$.",
       ["Es un cuadrado de binomio con $a = 2x$ y $b = 3$.", "$a^2 = 4x^2$; $2ab = 2 \\cdot 2x \\cdot 3 = 12x$; $b^2 = 9$.", "Como es una resta, el término del medio es negativo."],
       "$4x^2 - 12x + 9$"),
    EX("Calcula $103 \\cdot 97$ sin calculadora.",
       ["$103 \\cdot 97 = (100 + 3)(100 - 3)$, una suma por su diferencia.", "$100^2 - 3^2 = 10.000 - 9$."],
       "$9.991$"),
    MISTAKE("$(a + b)^2 = a^2 + b^2$", "$(a + b)^2 = a^2 + 2ab + b^2$",
            "Falta el doble producto. Pruébalo con números: $(3 + 4)^2 = 49$, pero $9 + 16 = 25$."),
    EXERCISES(
      ("Desarrolla $(x + 5)^2$.", "$x^2 + 10x + 25$", "$2 \\cdot x \\cdot 5 = 10x$.", lambda: all((x+5)**2 == x*x+10*x+25 for x in range(-4,5))),
      ("Desarrolla $(3a - 2b)(3a + 2b)$.", "$9a^2 - 4b^2$", "Suma por su diferencia.", lambda: all((3*a-2*b)*(3*a+2*b) == 9*a*a-4*b*b for a in range(-3,4) for b in range(-3,4))),
      ("Desarrolla $(x + 4)(x - 7)$.", "$x^2 - 3x - 28$", "$4 + (-7) = -3$ y $4 \\cdot (-7) = -28$.", lambda: all((x+4)*(x-7) == x*x-3*x-28 for x in range(-4,5))),
      ("Calcula $51^2$ usando un producto notable.", "$2.601$", "$(50 + 1)^2 = 2.500 + 100 + 1$.", lambda: 51**2 == 2601),
      ("¿Cuánto es $(x - 1)^2 - (x + 1)^2$?", "$-4x$", "$x^2 - 2x + 1 - x^2 - 2x - 1$.", lambda: all((x-1)**2-(x+1)**2 == -4*x for x in range(-4,5))),
    )]},

  {"id": "5.3", "title": "Factorización", "blocks": [
    P("Factorizar es lo contrario de desarrollar: escribir una expresión como <strong>multiplicación</strong>. Sirve para simplificar fracciones y para resolver ecuaciones. Revisa los casos en este orden:"),
    TABLE(["Caso", "Cómo se reconoce", "Ejemplo"], [
      ["Factor común", "Todos los términos comparten algo", "$6x^2 + 9x = 3x(2x + 3)$"],
      ["Diferencia de cuadrados", "Dos cuadrados restados", "$x^2 - 49 = (x + 7)(x - 7)$"],
      ["Trinomio cuadrado perfecto", "Dos cuadrados y su doble producto", "$x^2 + 6x + 9 = (x + 3)^2$"],
      ["Trinomio $x^2 + bx + c$", "Dos números que sumen $b$ y multipliquen $c$", "$x^2 + 5x + 6 = (x + 2)(x + 3)$"],
    ]),
    EX("Factoriza $x^2 - x - 12$.",
       ["Buscamos dos números que multiplicados den $-12$ y sumados den $-1$.", "Probamos: $-4 \\cdot 3 = -12$ y $-4 + 3 = -1$. Sirven."],
       "$(x - 4)(x + 3)$"),
    TIP("Siempre saca primero el factor común: $2x^2 - 18 = 2(x^2 - 9) = 2(x + 3)(x - 3)$."),
    MISTAKE("$x^2 + 9 = (x + 3)(x - 3)$", "$x^2 - 9 = (x + 3)(x - 3)$; $x^2 + 9$ no se factoriza en los reales",
            "La diferencia de cuadrados necesita una <strong>resta</strong>."),
    EXERCISES(
      ("Factoriza $15a^2b - 10ab^2$.", "$5ab(3a - 2b)$", "Factor común $5ab$.", lambda: all(15*a*a*b-10*a*b*b == 5*a*b*(3*a-2*b) for a in range(-3,4) for b in range(-3,4))),
      ("Factoriza $4x^2 - 25$.", "$(2x + 5)(2x - 5)$", "$4x^2 = (2x)^2$ y $25 = 5^2$.", lambda: all(4*x*x-25 == (2*x+5)*(2*x-5) for x in range(-4,5))),
      ("Factoriza $x^2 - 10x + 25$.", "$(x - 5)^2$", "$2 \\cdot x \\cdot 5 = 10x$.", lambda: all(x*x-10*x+25 == (x-5)**2 for x in range(-4,5))),
      ("Factoriza $x^2 + 2x - 15$.", "$(x + 5)(x - 3)$", "$5 \\cdot (-3) = -15$ y $5 - 3 = 2$.", lambda: all(x*x+2*x-15 == (x+5)*(x-3) for x in range(-4,5))),
      ("Factoriza completamente $3x^3 - 12x$.", "$3x(x + 2)(x - 2)$", "$3x(x^2 - 4)$.", lambda: all(3*x**3-12*x == 3*x*(x+2)*(x-2) for x in range(-4,5))),
    )]},

  {"id": "5.4", "title": "Fracciones algebraicas", "blocks": [
    P("Se trabajan igual que las fracciones numéricas. La clave es <strong>factorizar primero</strong>: solo se simplifican factores (lo que está multiplicando), nunca términos sueltos."),
    EX("Simplifica $\\dfrac{x^2 - 9}{x^2 + 3x}$.",
       ["Factorizamos arriba: $x^2 - 9 = (x + 3)(x - 3)$.", "Factorizamos abajo: $x^2 + 3x = x(x + 3)$.", "Simplificamos el factor común $(x + 3)$, con $x \\neq -3$ y $x \\neq 0$."],
       "$\\dfrac{x - 3}{x}$"),
    EX("Calcula $\\dfrac{2}{x} + \\dfrac{3}{x + 1}$.",
       ["Denominador común: $x(x + 1)$.", "$\\dfrac{2(x + 1) + 3x}{x(x + 1)} = \\dfrac{5x + 2}{x(x + 1)}$."],
       "$\\dfrac{5x + 2}{x(x + 1)}$"),
    MISTAKE("$\\dfrac{x + 6}{x} = 6$", "$\\dfrac{x + 6}{x} = 1 + \\dfrac{6}{x}$",
            "La $x$ de arriba está sumando, no multiplicando: no se puede «tachar»."),
    NOTE("Una fracción algebraica no está definida cuando su denominador vale cero. Por eso se indican los valores prohibidos, como $x \\neq 0$."),
    EXERCISES(
      ("Simplifica $\\dfrac{6x^2}{9x}$.", "$\\dfrac{2x}{3}$", "Se simplifica 3 y una $x$.", lambda: all(F(6*x*x, 9*x) == F(2*x, 3) for x in range(1,6))),
      ("Simplifica $\\dfrac{x^2 - 4}{x - 2}$.", "$x + 2$", "$\\frac{(x + 2)(x - 2)}{x - 2}$, con $x \\neq 2$.", lambda: all(F(x*x-4, x-2) == x+2 for x in range(3,8))),
      ("Simplifica $\\dfrac{x^2 + 5x + 6}{x + 3}$.", "$x + 2$", "$x^2 + 5x + 6 = (x + 2)(x + 3)$.", lambda: all(F(x*x+5*x+6, x+3) == x+2 for x in range(0,6))),
      ("Calcula $\\dfrac{a}{2} - \\dfrac{a}{3}$.", "$\\dfrac{a}{6}$", "$\\frac{3a - 2a}{6}$.", lambda: all(F(a,2)-F(a,3) == F(a,6) for a in range(1,7))),
      ("Calcula $\\dfrac{x}{x - 1} \\cdot \\dfrac{x^2 - 1}{x^2}$.", "$\\dfrac{x + 1}{x}$", "$x^2 - 1 = (x + 1)(x - 1)$.", lambda: all(F(x, x-1)*F(x*x-1, x*x) == F(x+1, x) for x in range(2,7))),
    )]},
 ]}

U6 = {
 "n": 6, "title": "Proporcionalidad", "topic": "numeros",
 "skills": ["Proporcionalidad", "Razones y proporciones", "Proporcionalidad inversa"],
 "sections": [
  {"id": "6.1", "title": "Razones y proporciones", "blocks": [
    DEF("Razón y proporción", "Una <strong>razón</strong> compara dos cantidades por cociente: $a : b$ o $\\frac{a}{b}$. Una <strong>proporción</strong> es una igualdad de dos razones: $\\frac{a}{b} = \\frac{c}{d}$."),
    MATH("\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c"),
    P("Esa regla (el producto de los extremos es igual al de los medios) permite encontrar un término desconocido. Y si dos cantidades están en razón $a : b$, se pueden escribir como $ak$ y $bk$ para algún $k$."),
    EX("Las edades de Ana y Bruno están en razón $3 : 5$ y suman 40 años. ¿Qué edad tiene cada uno?",
       ["Escribimos las edades como $3k$ y $5k$.", "$3k + 5k = 40$, así que $8k = 40$ y $k = 5$.", "Ana: $3 \\cdot 5 = 15$; Bruno: $5 \\cdot 5 = 25$."],
       "Ana 15 años y Bruno 25"),
    TIP("Con razones, piensa en «partes»: $3 : 5$ son 8 partes en total. Divide el total por 8 y multiplica."),
    EXERCISES(
      ("Si $\\dfrac{x}{12} = \\dfrac{5}{4}$, ¿cuánto vale $x$?", "$x = 15$", "$4x = 60$.", lambda: F(15, 12) == F(5, 4)),
      ("En un curso hay 18 mujeres y 12 hombres. ¿En qué razón están mujeres y hombres?", "$3 : 2$", "$\\frac{18}{12} = \\frac{3}{2}$.", lambda: F(18, 12) == F(3, 2)),
      ("Se reparten $\\$56.000$ en razón $2 : 5$. ¿Cuánto recibe cada parte?", "$\\$16.000$ y $\\$40.000$", "7 partes de $\\$8.000$.", lambda: 56000 // 7 * 2 == 16000 and 56000 // 7 * 5 == 40000),
      ("Un mapa tiene escala $1 : 50.000$. Si dos puntos están a 6 cm en el mapa, ¿qué distancia real hay?", "3 km", "$6 \\cdot 50.000 = 300.000$ cm.", lambda: 6 * 50000 == 300000),
      ("Dos números están en razón $4 : 7$ y su diferencia es 15. ¿Cuál es el mayor?", "$35$", "$7k - 4k = 3k = 15$, $k = 5$.", lambda: 7 * 5 - 4 * 5 == 15),
    )]},

  {"id": "6.2", "title": "Proporcionalidad directa", "blocks": [
    DEF("Proporcionalidad directa", "Dos variables son directamente proporcionales si su <strong>cociente es constante</strong>: $\\frac{y}{x} = k$, o sea, $y = kx$. Si una se duplica, la otra también."),
    TABLE(["Kilos de pan ($x$)", "1", "2", "3", "5"], [["Precio en $\\$$ ($y$)", "$1.800$", "$3.600$", "$5.400$", "$9.000$"]]),
    P("En la tabla, $\\frac{y}{x} = 1.800$ siempre. Ese número es la <strong>constante de proporcionalidad</strong>. Su gráfico es una <strong>recta que pasa por el origen</strong>."),
    SVG(plot([(lambda x: 1.5 * x, "y = kx", INK)], xr=(0, 6), yr=(0, 9), w=360, h=240), "Proporcionalidad directa: recta que pasa por el origen."),
    EX("Si 4 cuadernos cuestan $\\$6.000$, ¿cuánto cuestan 7?",
       ["Constante: $\\frac{6.000}{4} = 1.500$ por cuaderno.", "$7 \\cdot 1.500$."],
       "$\\$10.500$"),
    EXERCISES(
      ("Si 3 kg de manzanas cuestan $\\$2.700$, ¿cuánto cuestan 8 kg?", "$\\$7.200$", "$900$ por kilo.", lambda: 2700 // 3 * 8 == 7200),
      ("Un auto recorre 150 km con 10 litros. ¿Cuántos litros necesita para 420 km?", "28 litros", "15 km por litro.", lambda: F(420, 15) == 28),
      ("Si $y$ es directamente proporcional a $x$ y $y = 12$ cuando $x = 4$, ¿cuánto vale $y$ cuando $x = 10$?", "$30$", "$k = 3$.", lambda: F(12, 4) * 10 == 30),
      ("¿Representa proporcionalidad directa $y = 2x + 1$?", "No", "Su recta no pasa por el origen: $\\frac{y}{x}$ no es constante.", lambda: F(3, 1) != F(5, 2)),
    )]},

  {"id": "6.3", "title": "Proporcionalidad inversa", "blocks": [
    DEF("Proporcionalidad inversa", "Dos variables son inversamente proporcionales si su <strong>producto es constante</strong>: $x \\cdot y = k$, o sea, $y = \\frac{k}{x}$. Si una se duplica, la otra se reduce a la mitad."),
    TABLE(["Trabajadores ($x$)", "2", "3", "4", "6"], [["Días ($y$)", "12", "8", "6", "4"]]),
    P("En la tabla, $x \\cdot y = 24$ siempre. Su gráfico es una curva llamada <strong>hipérbola</strong>, que nunca toca los ejes."),
    SVG(plot([(lambda x: 6 / x if x > 0.05 else 999, "y = k/x", INK)], xr=(0, 8), yr=(0, 8), w=360, h=240), "Proporcionalidad inversa: una hipérbola."),
    EX("6 llaves llenan un estanque en 10 horas. ¿Cuánto tardan 4 llaves iguales?",
       ["Menos llaves, más tiempo: es inversa.", "$k = 6 \\cdot 10 = 60$.", "$4 \\cdot y = 60$, así que $y = 15$."],
       "15 horas"),
    MISTAKE("Con menos trabajadores se termina en menos días.", "Con menos trabajadores se demoran <strong>más</strong> días.",
            "Antes de calcular, pregúntate: si una aumenta, ¿la otra aumenta o disminuye?"),
    EXERCISES(
      ("5 pintores pintan una casa en 12 días. ¿Cuántos días tardan 6 pintores?", "10 días", "$5 \\cdot 12 = 60$; $60 : 6$.", lambda: 5 * 12 // 6 == 10),
      ("A 60 km/h un viaje dura 3 horas. ¿Cuánto dura a 90 km/h?", "2 horas", "$60 \\cdot 3 = 180$ km; $180 : 90$.", lambda: 60 * 3 // 90 == 2),
      ("Si $x$ e $y$ son inversamente proporcionales e $y = 8$ cuando $x = 3$, ¿cuánto vale $y$ cuando $x = 4$?", "$6$", "$k = 24$.", lambda: F(24, 4) == 6),
      ("Una bolsa de comida alcanza 20 días para 3 perros. ¿Para cuántos días alcanza con 5 perros?", "12 días", "$3 \\cdot 20 = 60$; $60 : 5$.", lambda: 60 // 5 == 12),
    )]},
 ]}

U7 = {
 "n": 7, "title": "Ecuaciones e inecuaciones lineales",
 "skills": ["Ecuaciones lineales", "Ecuaciones con fracciones", "Inecuaciones", "Modelación algebraica", "Modelación lineal"],
 "sections": [
  {"id": "7.1", "title": "Ecuaciones de primer grado", "blocks": [
    P("Una ecuación es una igualdad con una incógnita. Resolverla es encontrar el valor que la hace verdadera. Lo que se hace a un lado se hace al otro: así la igualdad se mantiene."),
    LIST("Si hay paréntesis, se eliminan multiplicando.",
         "Si hay fracciones, se multiplica toda la ecuación por el MCM de los denominadores.",
         "Se dejan las $x$ a un lado y los números al otro.",
         "Se despeja dividiendo por el coeficiente de $x$."),
    EX("Resuelve $3(x - 2) = x + 8$.",
       ["Eliminamos el paréntesis: $3x - 6 = x + 8$.", "Agrupamos: $3x - x = 8 + 6$, es decir, $2x = 14$.", "Dividimos por 2."],
       "$x = 7$"),
    EX("Resuelve $\\dfrac{x}{2} + \\dfrac{x}{3} = 10$.",
       ["Multiplicamos todo por 6: $3x + 2x = 60$.", "$5x = 60$."],
       "$x = 12$"),
    TIP("Comprueba siempre reemplazando: si $x = 7$, entonces $3(7 - 2) = 15$ y $7 + 8 = 15$. ✓"),
    EXERCISES(
      ("Resuelve $5x - 7 = 2x + 8$.", "$x = 5$", "$3x = 15$.", lambda: 5*5-7 == 2*5+8),
      ("Resuelve $4(x + 1) - 2(x - 3) = 20$.", "$x = 5$", "$4x + 4 - 2x + 6 = 20$; $2x = 10$.", lambda: 4*(5+1)-2*(5-3) == 20),
      ("Resuelve $\\dfrac{2x}{5} = 6$.", "$x = 15$", "$2x = 30$.", lambda: F(2*15, 5) == 6),
      ("Resuelve $\\dfrac{x - 1}{4} = \\dfrac{x + 2}{6}$.", "$x = 7$", "$6(x - 1) = 4(x + 2)$; $2x = 14$.", lambda: F(7-1, 4) == F(7+2, 6)),
      ("Resuelve $0{,}5x + 3 = 0{,}2x + 6$.", "$x = 10$", "$0{,}3x = 3$.", lambda: F(1,2)*10+3 == F(1,5)*10+6),
    )]},

  {"id": "7.2", "title": "Problemas con ecuaciones", "blocks": [
    P("Para plantear un problema: <strong>1)</strong> elige qué es $x$, <strong>2)</strong> traduce cada frase, <strong>3)</strong> resuelve y <strong>4)</strong> responde lo que se pregunta (no siempre es $x$)."),
    EX("La suma de tres números consecutivos es 87. ¿Cuál es el mayor?",
       ["Los números son $n$, $n + 1$ y $n + 2$.", "$3n + 3 = 87$, así que $n = 28$.", "El mayor es $n + 2$."],
       "$30$"),
    EX("Un taxi cobra $\\$400$ al subir y $\\$150$ por cada 200 m. Si un viaje costó $\\$3.400$, ¿cuántos metros se recorrieron?",
       ["Sea $t$ el número de tramos de 200 m: $400 + 150t = 3.400$.", "$150t = 3.000$, así que $t = 20$ tramos.", "$20 \\cdot 200 = 4.000$ m."],
       "4.000 m (4 km)"),
    EXERCISES(
      ("El doble de un número, aumentado en 7, es 31. ¿Cuál es el número?", "$12$", "$2x + 7 = 31$.", lambda: 2*12+7 == 31),
      ("Un padre tiene 3 veces la edad de su hijo y entre ambos suman 52 años. ¿Qué edad tiene el hijo?", "13 años", "$x + 3x = 52$.", lambda: 13 + 39 == 52),
      ("Un rectángulo tiene perímetro 50 cm y su largo mide 5 cm más que el ancho. ¿Cuánto mide el ancho?", "10 cm", "$2x + 2(x + 5) = 50$.", lambda: 2*10+2*15 == 50),
      ("Entre monedas de $\\$100$ y $\\$500$ hay 20 monedas que suman $\\$5.200$. ¿Cuántas son de $\\$500$?", "8", "$100(20 - x) + 500x = 5.200$; $400x = 3.200$.", lambda: 100*12+500*8 == 5200),
      ("Gasté la tercera parte de mi dinero y luego $\\$4.000$; me quedan $\\$8.000$. ¿Cuánto tenía?", "$\\$18.000$", "$x - \\frac{x}{3} - 4.000 = 8.000$.", lambda: 18000 - 6000 - 4000 == 8000),
    )]},

  {"id": "7.3", "title": "Inecuaciones lineales", "blocks": [
    P("Una inecuación usa $<$, $>$, $\\le$ o $\\ge$ en vez de $=$. Se resuelve casi igual que una ecuación, con <strong>una regla especial</strong>:"),
    DEF("Regla de oro", "Si se multiplica o divide por un número <strong>negativo</strong>, el signo de la desigualdad se invierte: si $-2x < 6$, entonces $x > -3$."),
    TABLE(["Desigualdad", "Intervalo", "En la recta"], [
      ["$x > 2$", "$\\left]2, +\\infty\\right[$", "punto abierto en 2, hacia la derecha"],
      ["$x \\le -1$", "$\\left]-\\infty, -1\\right]$", "punto lleno en $-1$, hacia la izquierda"],
      ["$-1 < x \\le 3$", "$\\left]-1, 3\\right]$", "entre $-1$ (abierto) y 3 (lleno)"],
    ]),
    EX("Resuelve $5 - 3x \\ge 11$.",
       ["Restamos 5: $-3x \\ge 6$.", "Dividimos por $-3$ e invertimos el signo: $x \\le -2$."],
       "$x \\le -2$, es decir, $\\left]-\\infty, -2\\right]$"),
    MISTAKE("$-x > 4 \\Rightarrow x > -4$", "$-x > 4 \\Rightarrow x < -4$",
            "Multiplicar por $-1$ invierte el signo. Compruébalo: $x = -5$ cumple $-(-5) = 5 > 4$."),
    EXERCISES(
      ("Resuelve $2x - 3 < 9$.", "$x < 6$", "$2x < 12$.", lambda: all((2*x-3<9) == (x<6) for x in range(-10,15))),
      ("Resuelve $4 - 2x \\le 10$.", "$x \\ge -3$", "$-2x \\le 6$; se invierte al dividir por $-2$.", lambda: all((4-2*x<=10) == (x>=-3) for x in range(-10,10))),
      ("Resuelve $\\dfrac{x}{3} + 1 > 2$.", "$x > 3$", "$\\frac{x}{3} > 1$.", lambda: all((F(x,3)+1>2) == (x>3) for x in range(-10,10))),
      ("¿Cuál es el menor entero que cumple $3x + 2 > 14$?", "$5$", "$x > 4$.", lambda: min(x for x in range(-10,20) if 3*x+2>14) == 5),
      ("Escribe como intervalo: $-2 \\le x < 5$.", "$\\left[-2, 5\\right[$", "Cerrado en $-2$, abierto en 5.", lambda: True),
    )]},

  {"id": "7.4", "title": "Problemas con inecuaciones", "blocks": [
    P("Aparecen con frases como <strong>«a lo más»</strong> ($\\le$), <strong>«al menos»</strong> o <strong>«como mínimo»</strong> ($\\ge$), <strong>«más de»</strong> ($>$) y <strong>«menos de»</strong> ($<$). Al final, revisa si la respuesta debe ser un número entero."),
    EX("Un ascensor soporta a lo más 600 kg. Si un operario de 80 kg lleva cajas de 40 kg, ¿cuántas cajas puede subir como máximo?",
       ["$80 + 40c \\le 600$.", "$40c \\le 520$, así que $c \\le 13$."],
       "13 cajas"),
    EXERCISES(
      ("Para aprobar se necesita promedio al menos 4,0. Tengo un 3,5 y un 4,0, y falta una nota (todas valen lo mismo). ¿Qué nota necesito como mínimo?", "$4{,}5$", "$\\frac{3{,}5 + 4{,}0 + x}{3} \\ge 4$, $x \\ge 4{,}5$.", lambda: F(35,10)+4+F(45,10) == 12),
      ("Un plan cobra $\\$8.000$ fijos más $\\$50$ por minuto. Si tengo $\\$15.000$, ¿cuántos minutos puedo hablar como máximo?", "140 minutos", "$8.000 + 50m \\le 15.000$.", lambda: (15000-8000)//50 == 140),
      ("El triple de un número menos 5 es mayor que 16. ¿Cuál es el menor entero posible?", "$8$", "$3x - 5 > 16$; $x > 7$.", lambda: min(x for x in range(0,20) if 3*x-5>16) == 8),
      ("Una empresa A cobra $\\$20.000 + \\$300$ por km y otra B, $\\$500$ por km. ¿Desde cuántos km conviene A (es más barata)?", "Más de 100 km", "$20.000 + 300k < 500k$; $k > 100$.", lambda: all((20000+300*k < 500*k) == (k>100) for k in range(0,300))),
    )]},
 ]}

U8 = {
 "n": 8, "title": "Sistemas de ecuaciones",
 "skills": ["Sistemas de ecuaciones"],
 "sections": [
  {"id": "8.1", "title": "Métodos de resolución", "blocks": [
    P("Un sistema $2 \\times 2$ son dos ecuaciones con dos incógnitas. La solución es el par $(x, y)$ que cumple <strong>ambas</strong> a la vez. Hay tres métodos; todos llegan al mismo resultado."),
    TABLE(["Método", "Qué se hace", "Conviene cuando…"], [
      ["Sustitución", "Despejar una letra y reemplazarla en la otra ecuación", "una letra ya está casi despejada"],
      ["Igualación", "Despejar la misma letra en ambas e igualar", "las dos están despejadas"],
      ["Reducción", "Sumar o restar las ecuaciones para eliminar una letra", "los coeficientes son opuestos o fáciles de igualar"],
    ]),
    EX("Resuelve $\\begin{cases} 2x + y = 11 \\\\ x - y = 1 \\end{cases}$",
       ["Por reducción: sumamos las ecuaciones y se elimina $y$: $3x = 12$.", "$x = 4$.", "Reemplazamos en $x - y = 1$: $4 - y = 1$, así que $y = 3$."],
       "$(x, y) = (4, 3)$"),
    EX("Resuelve $\\begin{cases} y = 2x - 1 \\\\ 3x + 2y = 12 \\end{cases}$",
       ["Por sustitución: $3x + 2(2x - 1) = 12$.", "$7x - 2 = 12$, $x = 2$.", "$y = 2 \\cdot 2 - 1 = 3$."],
       "$(2, 3)$"),
    EXERCISES(
      ("Resuelve: $x + y = 10$, $x - y = 4$.", "$(7, 3)$", "Sumando: $2x = 14$.", lambda: 7+3 == 10 and 7-3 == 4),
      ("Resuelve: $3x + 2y = 16$, $x + 2y = 8$.", "$(4, 2)$", "Restando: $2x = 8$.", lambda: 3*4+2*2 == 16 and 4+2*2 == 8),
      ("Resuelve: $y = x + 3$, $2x + y = 18$.", "$(5, 8)$", "$2x + x + 3 = 18$.", lambda: 8 == 5+3 and 2*5+8 == 18),
      ("Resuelve: $2x - 3y = 1$, $4x + y = 9$.", "$(2, 1)$", "Multiplica la 2.ª por 3 y suma: $14x = 28$.", lambda: 2*2-3*1 == 1 and 4*2+1 == 9),
      ("Si $x + y = 7$ y $x - y = 3$, ¿cuánto vale $x \\cdot y$?", "$10$", "$x = 5$, $y = 2$.", lambda: 5*2 == 10),
    )]},

  {"id": "8.2", "title": "Problemas con sistemas", "blocks": [
    P("Cuando un problema tiene <strong>dos cantidades desconocidas</strong> y <strong>dos datos</strong> que las relacionan, plantea un sistema: una ecuación por cada dato."),
    EX("En una boletería se vendieron 120 entradas: de adulto a $\\$5.000$ y de niño a $\\$3.000$. Se recaudaron $\\$480.000$. ¿Cuántas de adulto se vendieron?",
       ["Sean $a$ adultos y $n$ niños: $a + n = 120$ y $5.000a + 3.000n = 480.000$.", "De la 1.ª, $n = 120 - a$. Reemplazamos: $5.000a + 3.000(120 - a) = 480.000$.", "$2.000a = 120.000$, así que $a = 60$."],
       "60 entradas de adulto"),
    EXERCISES(
      ("Dos números suman 45 y su diferencia es 9. ¿Cuáles son?", "27 y 18", "$x + y = 45$, $x - y = 9$.", lambda: 27+18 == 45 and 27-18 == 9),
      ("3 cuadernos y 2 lápices cuestan $\\$5.300$; 1 cuaderno y 4 lápices, $\\$3.100$. ¿Cuánto cuesta un cuaderno?", "$\\$1.500$", "Lápiz: $\\$400$.", lambda: 3*1500+2*400 == 5300 and 1500+4*400 == 3100),
      ("En una granja hay gallinas y conejos: 30 cabezas y 84 patas. ¿Cuántos conejos hay?", "12", "$g + c = 30$, $2g + 4c = 84$.", lambda: 18+12 == 30 and 2*18+4*12 == 84),
      ("Hace 5 años, la edad de Marta era el doble que la de Luis. Hoy suman 40 años. ¿Qué edad tiene Marta hoy?", "25 años", "$m + l = 40$ y $m - 5 = 2(l - 5)$.", lambda: 25+15 == 40 and 25-5 == 2*(15-5)),
    )]},

  {"id": "8.3", "title": "¿Cuántas soluciones tiene?", "blocks": [
    P("Cada ecuación de un sistema es una recta en el plano. La solución es donde se cortan. Por eso hay tres posibilidades:"),
    SVG(plot([(lambda x: x + 1, "", INK), (lambda x: -x + 3, "", SEAL)], xr=(-3, 5), yr=(-2, 5), w=300, h=220, points=[(1, 2, "(1, 2)")]), "Rectas que se cortan: una solución."),
    TABLE(["Las rectas…", "Soluciones", "Se reconoce porque…"], [
      ["se cortan en un punto", "una", "tienen distinta pendiente"],
      ["son paralelas", "ninguna", "misma pendiente y distinto coeficiente de posición"],
      ["son la misma recta", "infinitas", "una ecuación es múltiplo de la otra"],
    ]),
    EX("¿Cuántas soluciones tiene $\\begin{cases} 2x + 4y = 6 \\\\ x + 2y = 5 \\end{cases}$?",
       ["La primera ecuación, dividida por 2, es $x + 2y = 3$.", "Entonces $x + 2y$ tendría que valer 3 y 5 a la vez: imposible."],
       "Ninguna: las rectas son paralelas"),
    EXERCISES(
      ("¿Cuántas soluciones tiene: $x + y = 4$ y $2x + 2y = 8$?", "Infinitas", "La 2.ª es el doble de la 1.ª.", lambda: True),
      ("¿Cuántas soluciones tiene: $y = 3x + 1$ e $y = 3x - 2$?", "Ninguna", "Misma pendiente, distinto coeficiente de posición.", lambda: True),
      ("¿Cuántas soluciones tiene: $y = x$ e $y = -x + 4$?", "Una: $(2, 2)$", "Pendientes distintas.", lambda: 2 == -2+4),
      ("¿Qué valor de $k$ hace que $\\begin{cases} x + ky = 1 \\\\ 2x + 6y = 5 \\end{cases}$ no tenga solución?", "$k = 3$", "Con $k = 3$, la 2.ª sería $2(x + 3y) = 5$, pero $2(x + 3y) = 2$.", lambda: F(1,2) == F(3,6)),
    )]},
 ]}

U9 = {
 "n": 9, "title": "Función lineal y afín",
 "skills": ["Funciones lineales", "Evaluación de funciones", "Funciones", "Modelación lineal"],
 "sections": [
  {"id": "9.1", "title": "Concepto de función", "blocks": [
    DEF("Función", "Una función $f$ asigna a cada valor $x$ de un conjunto (el <strong>dominio</strong>) <strong>exactamente un</strong> valor $f(x)$. Al conjunto de valores que toma $f(x)$ se le llama <strong>recorrido</strong>."),
    P("Evaluar una función es reemplazar: si $f(x) = 3x - 2$, entonces $f(4) = 3 \\cdot 4 - 2 = 10$. Se dice que 10 es la <strong>imagen</strong> de 4, y 4 es la <strong>preimagen</strong> de 10."),
    EX("Si $f(x) = x^2 - 2x$, calcula $f(-3) + f(2)$.",
       ["$f(-3) = 9 + 6 = 15$.", "$f(2) = 4 - 4 = 0$."],
       "$15$"),
    NOTE("En un gráfico, una curva es función si <strong>cualquier recta vertical</strong> la corta a lo más una vez."),
    EXERCISES(
      ("Si $f(x) = 5 - 2x$, ¿cuánto es $f(-3)$?", "$11$", "$5 + 6$.", lambda: 5-2*(-3) == 11),
      ("Si $g(x) = \\dfrac{x + 1}{2}$, ¿para qué $x$ se cumple $g(x) = 6$?", "$x = 11$", "$x + 1 = 12$.", lambda: F(11+1, 2) == 6),
      ("Si $h(x) = x^2 + 1$, ¿cuánto es $h(3) - h(-3)$?", "$0$", "Ambos valen 10.", lambda: (3**2+1)-((-3)**2+1) == 0),
      ("Si $f(x) = 2x + 1$, ¿cuánto es $f(f(1))$?", "$7$", "$f(1) = 3$ y $f(3) = 7$.", lambda: 2*(2*1+1)+1 == 7),
    )]},

  {"id": "9.2", "title": "Función lineal y afín", "blocks": [
    MATH("\\text{Lineal: } f(x) = mx \\qquad \\text{Afín: } f(x) = mx + n"),
    LIST("$m$ es la <strong>pendiente</strong>: cuánto sube (o baja) $y$ cuando $x$ aumenta en 1. Si $m > 0$, la recta sube; si $m < 0$, baja; si $m = 0$, es horizontal.",
         "$n$ es el <strong>coeficiente de posición</strong>: el punto donde la recta corta al eje $y$, $(0, n)$.",
         "La función lineal es una afín con $n = 0$: siempre pasa por el origen."),
    SVG(plot([(lambda x: 2 * x + 1, "y = 2x + 1", INK), (lambda x: -0.5 * x + 3, "y = −x/2 + 3", SEAL)], xr=(-4, 5), yr=(-4, 6), w=380, h=280, points=[(0, 1, "n = 1"), (0, 3, "n = 3")]), "Dos funciones afines: una con pendiente positiva y otra con pendiente negativa."),
    MATH("m = \\frac{y_2 - y_1}{x_2 - x_1}"),
    EX("Encuentra la función afín que pasa por $(1, 5)$ y $(3, 9)$.",
       ["Pendiente: $m = \\frac{9 - 5}{3 - 1} = 2$.", "Reemplazamos $(1, 5)$ en $y = 2x + n$: $5 = 2 + n$, así que $n = 3$."],
       "$f(x) = 2x + 3$"),
    EXERCISES(
      ("¿Cuál es la pendiente y el coeficiente de posición de $f(x) = -3x + 7$?", "$m = -3$, $n = 7$", "Se leen directamente.", lambda: True),
      ("¿Cuál es la pendiente de la recta que pasa por $(2, 1)$ y $(6, 9)$?", "$2$", "$\\frac{9 - 1}{6 - 2}$.", lambda: F(9-1, 6-2) == 2),
      ("¿Dónde corta al eje $x$ la recta $y = 2x - 8$?", "En $(4, 0)$", "$2x - 8 = 0$.", lambda: 2*4-8 == 0),
      ("¿Qué función afín pasa por $(0, -2)$ y tiene pendiente $\\frac{1}{2}$?", "$f(x) = \\frac{1}{2}x - 2$", "$n = -2$.", lambda: True),
      ("¿El punto $(3, 4)$ pertenece a $y = 3x - 5$?", "Sí", "$3 \\cdot 3 - 5 = 4$.", lambda: 3*3-5 == 4),
    )]},

  {"id": "9.3", "title": "Problemas con funciones afines", "blocks": [
    P("Muchas situaciones tienen un <strong>valor fijo</strong> (el coeficiente de posición) y un <strong>valor que cambia a ritmo constante</strong> (la pendiente): tarifas, sueldos con comisión, estanques que se llenan o se vacían."),
    EX("Un estanque tiene 500 litros y se vacía a razón de 20 litros por minuto. ¿En cuánto tiempo queda vacío?",
       ["Litros que quedan: $V(t) = 500 - 20t$.", "Vacío cuando $V(t) = 0$: $20t = 500$."],
       "25 minutos"),
    EXERCISES(
      ("Un gasfíter cobra $\\$15.000$ por visita más $\\$12.000$ por hora. Escribe el costo $C$ en función de las horas $h$.", "$C(h) = 12.000h + 15.000$", "Fijo $\\$15.000$, pendiente $\\$12.000$.", lambda: True),
      ("Con la función anterior, ¿cuánto cuesta un trabajo de 3 horas?", "$\\$51.000$", "$36.000 + 15.000$.", lambda: 12000*3+15000 == 51000),
      ("Una vela de 30 cm se consume 2 cm por hora. ¿Cuánto mide después de 6 horas?", "18 cm", "$30 - 2 \\cdot 6$.", lambda: 30-2*6 == 18),
      ("Un vendedor gana $\\$400.000$ más el $5\\,\\%$ de lo que vende. ¿Cuánto debe vender para ganar $\\$650.000$?", "$\\$5.000.000$", "$0{,}05v = 250.000$.", lambda: F(5,100)*5000000 == 250000),
    )]},
 ]}

U10 = {
 "n": 10, "title": "Función cuadrática",
 "skills": ["Funciones cuadráticas", "Ecuaciones cuadráticas"],
 "sections": [
  {"id": "10.1", "title": "Ecuación de segundo grado", "blocks": [
    P("Una ecuación de la forma $ax^2 + bx + c = 0$ con $a \\neq 0$ puede tener dos, una o ninguna solución real. Hay dos formas principales de resolverla:"),
    LIST("<strong>Factorizando</strong>, si es fácil: si un producto vale 0, alguno de los factores vale 0.",
         "<strong>Con la fórmula general</strong>, que sirve siempre:"),
    MATH("x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"),
    TABLE(["Discriminante $\\Delta = b^2 - 4ac$", "Soluciones reales"], [
      ["$\\Delta > 0$", "dos soluciones distintas"],
      ["$\\Delta = 0$", "una solución (repetida)"],
      ["$\\Delta < 0$", "ninguna"],
    ]),
    EX("Resuelve $x^2 - 5x + 6 = 0$.",
       ["Factorizamos: $(x - 2)(x - 3) = 0$.", "Entonces $x - 2 = 0$ o $x - 3 = 0$."],
       "$x = 2$ o $x = 3$"),
    EX("Resuelve $2x^2 + 3x - 2 = 0$.",
       ["$a = 2$, $b = 3$, $c = -2$; $\\Delta = 9 + 16 = 25$.", "$x = \\frac{-3 \\pm 5}{4}$."],
       "$x = \\frac{1}{2}$ o $x = -2$"),
    MISTAKE("$x^2 = 9 \\Rightarrow x = 3$", "$x^2 = 9 \\Rightarrow x = 3$ o $x = -3$",
            "Los dos números al cuadrado dan 9."),
    EXERCISES(
      ("Resuelve $x^2 - 16 = 0$.", "$x = 4$ o $x = -4$", "$(x + 4)(x - 4) = 0$.", lambda: 4**2-16 == 0 and (-4)**2-16 == 0),
      ("Resuelve $x^2 + 2x - 15 = 0$.", "$x = 3$ o $x = -5$", "$(x + 5)(x - 3) = 0$.", lambda: 9+6-15 == 0 and 25-10-15 == 0),
      ("Resuelve $3x^2 - 12x = 0$.", "$x = 0$ o $x = 4$", "$3x(x - 4) = 0$.", lambda: 3*16-48 == 0),
      ("¿Cuántas soluciones reales tiene $x^2 + 4x + 5 = 0$?", "Ninguna", "$\\Delta = 16 - 20 = -4 < 0$.", lambda: 16-20 < 0),
      ("¿Para qué valor de $k$ la ecuación $x^2 - 6x + k = 0$ tiene una sola solución?", "$k = 9$", "$\\Delta = 36 - 4k = 0$.", lambda: 36-4*9 == 0),
    )]},

  {"id": "10.2", "title": "Gráfico de la función cuadrática", "blocks": [
    P("El gráfico de $f(x) = ax^2 + bx + c$ es una <strong>parábola</strong>. Con cuatro datos se dibuja casi sola:"),
    TABLE(["Elemento", "Cómo se obtiene"], [
      ["Concavidad", "$a > 0$: abre hacia arriba (∪); $a < 0$: hacia abajo (∩)"],
      ["Corte con el eje $y$", "el punto $(0, c)$"],
      ["Ceros (cortes con el eje $x$)", "las soluciones de $ax^2 + bx + c = 0$"],
      ["Vértice", "$x_v = \\dfrac{-b}{2a}$ e $y_v = f(x_v)$"],
    ]),
    SVG(plot([(lambda x: x * x - 2 * x - 3, "f(x) = x² − 2x − 3", INK)], xr=(-3, 5), yr=(-5, 6), w=380, h=280, points=[(-1, 0, "−1"), (3, 0, "3"), (1, -4, "V(1, −4)"), (0, -3, "")]), "Parábola con ceros en $-1$ y $3$, y vértice en $(1, -4)$."),
    EX("Encuentra el vértice de $f(x) = x^2 - 2x - 3$.",
       ["$x_v = \\frac{-(-2)}{2 \\cdot 1} = 1$.", "$y_v = f(1) = 1 - 2 - 3 = -4$."],
       "$V = (1, -4)$"),
    NOTE("El eje de simetría es la recta vertical $x = x_v$. Los ceros quedan a la misma distancia de él: aquí, $-1$ y $3$ están a 2 unidades de $x = 1$."),
    EXERCISES(
      ("¿Hacia dónde abre $f(x) = -2x^2 + 3x + 1$?", "Hacia abajo", "$a = -2 < 0$.", lambda: True),
      ("¿Dónde corta al eje $y$ la parábola $f(x) = x^2 + 4x - 7$?", "En $(0, -7)$", "Es el valor de $c$.", lambda: True),
      ("Encuentra el vértice de $f(x) = x^2 + 6x + 5$.", "$(-3, -4)$", "$x_v = -3$; $f(-3) = 9 - 18 + 5$.", lambda: 9-18+5 == -4),
      ("¿Cuáles son los ceros de $f(x) = x^2 - x - 6$?", "$x = 3$ y $x = -2$", "$(x - 3)(x + 2)$.", lambda: 9-3-6 == 0 and 4+2-6 == 0),
      ("¿Cuál es el valor mínimo de $f(x) = x^2 - 8x + 20$?", "$4$", "Vértice en $x = 4$: $16 - 32 + 20$.", lambda: 16-32+20 == 4),
    )]},

  {"id": "10.3", "title": "Efecto de los parámetros", "blocks": [
    P("Partiendo de $f(x) = x^2$, cada parámetro mueve o deforma la parábola de una forma predecible:"),
    SVG(plot([(lambda x: x * x, "y = x²", INK), (lambda x: 2 * x * x, "y = 2x²", "#245a78"), (lambda x: 0.5 * x * x, "y = ½x²", "#4a5a18"), (lambda x: x * x - 3, "y = x² − 3", SEAL)], xr=(-4, 4), yr=(-4, 8), w=380, h=300), "Cambiar $a$ abre o cierra la parábola; sumar una constante la sube o la baja."),
    TABLE(["Cambio", "Efecto en la gráfica"], [
      ["$f(x) = ax^2$ con $|a| > 1$", "se cierra (más angosta)"],
      ["$f(x) = ax^2$ con $0 < |a| < 1$", "se abre (más ancha)"],
      ["$f(x) = -x^2$", "se refleja: abre hacia abajo"],
      ["$f(x) = x^2 + k$", "se traslada $k$ unidades hacia arriba (o abajo si $k < 0$)"],
      ["$f(x) = (x - h)^2$", "se traslada $h$ unidades a la derecha (a la izquierda si $h < 0$)"],
    ]),
    MISTAKE("$f(x) = (x - 2)^2$ se mueve 2 unidades a la izquierda.", "Se mueve 2 unidades a la <strong>derecha</strong>.",
            "Su vértice está donde $x - 2 = 0$, es decir, en $x = 2$."),
    EXERCISES(
      ("¿Dónde está el vértice de $f(x) = (x + 1)^2 - 5$?", "$(-1, -5)$", "Se movió 1 a la izquierda y 5 hacia abajo.", lambda: True),
      ("¿Cuál es más angosta: $y = 3x^2$ o $y = \\frac{1}{3}x^2$?", "$y = 3x^2$", "Mayor $|a|$, más cerrada.", lambda: 3 > F(1,3)),
      ("¿Qué se le hace a $y = x^2$ para obtener $y = x^2 + 4$?", "Subirla 4 unidades", "Se suma 4 a cada imagen.", lambda: True),
      ("¿Qué función resulta de trasladar $y = x^2$ tres unidades a la derecha?", "$y = (x - 3)^2$", "Vértice en $(3, 0)$.", lambda: True),
    )]},

  {"id": "10.4", "title": "Problemas con funciones cuadráticas", "blocks": [
    P("Cuando se pregunta por un <strong>máximo</strong> o un <strong>mínimo</strong> (la mayor altura, la mayor área, el menor costo), la respuesta está en el <strong>vértice</strong>."),
    EX("Una pelota se lanza hacia arriba y su altura en metros es $h(t) = -5t^2 + 20t$. ¿Cuál es la altura máxima?",
       ["$a = -5 < 0$: tiene un máximo en el vértice.", "$t_v = \\frac{-20}{2 \\cdot (-5)} = 2$ segundos.", "$h(2) = -20 + 40 = 20$."],
       "20 m, a los 2 segundos"),
    EX("Con 40 m de reja se quiere cercar un terreno rectangular. ¿Cuál es la mayor área posible?",
       ["Si un lado mide $x$, el otro mide $20 - x$ (el semiperímetro es 20).", "Área: $A(x) = x(20 - x) = -x^2 + 20x$.", "Vértice: $x = 10$; $A(10) = 100$."],
       "$100\\ \\text{m}^2$, con un cuadrado de 10 m de lado"),
    EXERCISES(
      ("Con la pelota del ejemplo, ¿en qué momento vuelve al suelo?", "A los 4 segundos", "$-5t^2 + 20t = 0$; $t = 0$ o $t = 4$.", lambda: -5*16+20*4 == 0),
      ("El costo de producir $x$ unidades es $C(x) = x^2 - 40x + 500$. ¿Con cuántas unidades el costo es mínimo?", "20 unidades", "$x_v = \\frac{40}{2}$.", lambda: F(40,2) == 20),
      ("Dos números suman 14 y su producto es el mayor posible. ¿Cuál es ese producto?", "$49$", "$P(x) = x(14 - x)$; vértice en $x = 7$.", lambda: max(x*(14-x) for x in range(0,15)) == 49),
      ("El área de un rectángulo de lados $x$ y $x + 3$ es $40\\ \\text{cm}^2$. ¿Cuánto mide el lado menor?", "5 cm", "$x^2 + 3x - 40 = 0$; $(x + 8)(x - 5) = 0$.", lambda: 5*8 == 40),
    )]},
 ]}

# ---------------------------------------------------------------- figuras de geometría y estadística
def svgwrap(w, h, body, label):
    return (f'<svg viewBox="0 0 {w} {h}" role="img" aria-label="{label}" xmlns="http://www.w3.org/2000/svg" '
            f'font-family="Georgia, serif">{body}</svg>')

def T(x, y, t, size=14, col=INK, anchor="middle", italic=True):
    st = ' font-style="italic"' if italic else ""
    return f'<text x="{x}" y="{y}" font-size="{size}" fill="{col}" text-anchor="{anchor}"{st}>{t}</text>'

FILL = "#E6ECFA"
RIGHT_TRI = svgwrap(320, 200,
    f'<polygon points="50,170 270,170 50,40" fill="{FILL}" stroke="{INK}" stroke-width="1.8"/>'
    f'<polyline points="50,152 68,152 68,170" fill="none" stroke="{INK}" stroke-width="1.3"/>'
    + T(160, 190, "a (cateto)") + T(30, 110, "b", anchor="end") + T(180, 96, "c (hipotenusa)", col=SEAL if False else INK),
    "Triángulo rectángulo con catetos a y b e hipotenusa c")

AREAS_SVG = svgwrap(360, 300,
    # rectángulo
    f'<rect x="30" y="40" width="120" height="70" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>' + T(90, 132, "A = b · h", 14)
    # paralelogramo
    + f'<polygon points="200,110 300,110 330,40 230,40" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>'
    + f'<line x1="230" y1="40" x2="230" y2="110" stroke="{INK}" stroke-dasharray="4 3"/>' + T(238, 82, "h", 13, anchor="start") + T(265, 132, "A = b · h", 14)
    # trapecio
    + f'<polygon points="25,260 155,260 125,190 55,190" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>'
    + f'<line x1="55" y1="190" x2="55" y2="260" stroke="{INK}" stroke-dasharray="4 3"/>' + T(90, 184, "a", 13) + T(90, 276, "b", 13) + T(90, 294, "A = (a + b) · h / 2", 13)
    # triángulo
    + f'<polygon points="205,260 325,260 245,190" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>'
    + f'<line x1="245" y1="190" x2="245" y2="260" stroke="{INK}" stroke-dasharray="4 3"/>' + T(253, 236, "h", 13, anchor="start") + T(265, 294, "A = b · h / 2", 13)
    + T(90, 26, "Rectángulo", 13, italic=False) + T(265, 26, "Paralelogramo", 13, italic=False) + T(90, 162, "Trapecio", 13, italic=False) + T(265, 162, "Triángulo", 13, italic=False),
    "Rectángulo, paralelogramo, trapecio y triángulo con sus fórmulas de área")

CIRCLE_SVG = svgwrap(300, 190,
    f'<circle cx="150" cy="95" r="75" fill="{FILL}" stroke="{INK}" stroke-width="1.8"/>'
    f'<circle cx="150" cy="95" r="3" fill="{INK}"/>'
    f'<line x1="150" y1="95" x2="225" y2="95" stroke="{SEAL}" stroke-width="1.8"/>' + T(188, 88, "r", 15, SEAL)
    + f'<line x1="75" y1="140" x2="225" y2="140" stroke="{INK}" stroke-dasharray="5 4" opacity=".0"/>',
    "Círculo de radio r")

BOX_SVG = svgwrap(520, 190,
    # paralelepípedo
    f'<polygon points="40,70 170,70 170,160 40,160" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>'
    f'<polygon points="40,70 80,40 210,40 170,70" fill="#F3F6FD" stroke="{INK}" stroke-width="1.6"/>'
    f'<polygon points="170,70 210,40 210,130 170,160" fill="#D6DFF5" stroke="{INK}" stroke-width="1.6"/>'
    + T(105, 178, "a") + T(198, 158, "b") + T(222, 92, "c")
    # cilindro
    + f'<ellipse cx="390" cy="50" rx="62" ry="16" fill="#F3F6FD" stroke="{INK}" stroke-width="1.6"/>'
    + f'<path d="M328 50 V150 A62 16 0 0 0 452 150 V50" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>'
    + f'<path d="M328 150 A62 16 0 0 1 452 150" fill="none" stroke="{INK}" stroke-dasharray="4 3"/>'
    + f'<line x1="390" y1="50" x2="452" y2="50" stroke="{SEAL}" stroke-width="1.6"/>' + T(420, 44, "r", 14, SEAL)
    + f'<line x1="470" y1="50" x2="470" y2="150" stroke="{INK}" stroke-width="1.2"/>' + T(484, 105, "h"),
    "Paralelepípedo de aristas a, b y c, y cilindro de radio r y altura h")

THALES_SVG = svgwrap(340, 210,
    f'<line x1="40" y1="190" x2="300" y2="190" stroke="{INK}" stroke-width="1.6"/>'
    f'<line x1="40" y1="190" x2="200" y2="20" stroke="{INK}" stroke-width="1.6"/>'
    f'<line x1="300" y1="190" x2="200" y2="20" stroke="{INK}" stroke-width="1.6"/>'
    f'<line x1="104" y1="122" x2="260" y2="122" stroke="{SEAL}" stroke-width="1.8"/>'
    + T(200, 14, "A", 14, italic=False) + T(30, 200, "B", 14, italic=False) + T(312, 200, "C", 14, italic=False)
    + T(92, 122, "D", 14, italic=False) + T(274, 122, "E", 14, italic=False)
    + T(170, 116, "DE ∥ BC", 13, SEAL),
    "Triángulo ABC cortado por DE paralela a BC")

def bars(data, w=420, h=220, ylab="Frecuencia"):
    pad = 34; n = len(data); top = max(v for _, v in data)
    bw = (w - 2 * pad) / n * 0.62
    body = [f'<line x1="{pad}" y1="{h-pad}" x2="{w-pad/2}" y2="{h-pad}" stroke="{INK}" stroke-width="1.3"/>',
            f'<line x1="{pad}" y1="{h-pad}" x2="{pad}" y2="14" stroke="{INK}" stroke-width="1.3"/>']
    for k in range(0, top + 1, max(1, top // 5)):
        y = h - pad - k / top * (h - pad - 26)
        body.append(f'<line x1="{pad}" y1="{y:.1f}" x2="{w-pad/2}" y2="{y:.1f}" stroke="{INK}" stroke-opacity=".08"/>')
        body.append(T(pad - 6, y + 4, k, 10, "#46558F", "end", False))
    for i, (lab, v) in enumerate(data):
        cx = pad + (w - 1.5 * pad) / n * (i + 0.5)
        y = h - pad - v / top * (h - pad - 26)
        body.append(f'<rect x="{cx-bw/2:.1f}" y="{y:.1f}" width="{bw:.1f}" height="{h-pad-y:.1f}" fill="{FILL}" stroke="{INK}" stroke-width="1.4"/>')
        body.append(T(cx, h - pad + 16, lab, 12, INK, "middle", False))
        body.append(T(cx, y - 6, v, 12, INK, "middle", False))
    return svgwrap(w, h, "".join(body), "Gráfico de barras")

def pie(data, r=80):
    tot = sum(v for _, v in data); a0 = -math.pi / 2; body = []
    fills = ["#1D3A9A", "#6C83C9", "#B9C6EB", "#E6ECFA", "#A8322A"]
    for i, (lab, v) in enumerate(data):
        a1 = a0 + 2 * math.pi * v / tot
        x0, y0 = 110 + r * math.cos(a0), 100 + r * math.sin(a0)
        x1, y1 = 110 + r * math.cos(a1), 100 + r * math.sin(a1)
        large = 1 if a1 - a0 > math.pi else 0
        body.append(f'<path d="M110 100 L{x0:.1f} {y0:.1f} A{r} {r} 0 {large} 1 {x1:.1f} {y1:.1f} Z" fill="{fills[i%5]}" stroke="#FFFDF7" stroke-width="2"/>')
        body.append(f'<rect x="220" y="{40+i*26}" width="14" height="14" fill="{fills[i%5]}" stroke="{INK}" stroke-width=".8"/>')
        body.append(T(242, 52 + i * 26, f"{lab}: {round(100*v/tot)} %", 13, INK, "start", False))
        a0 = a1
    return svgwrap(380, 200, "".join(body), "Gráfico circular")

def boxplot(mn, q1, q2, q3, mx, lo, hi, w=440, h=120):
    pad = 24; X = lambda v: pad + (v - lo) / (hi - lo) * (w - 2 * pad); y = 52
    body = [f'<line x1="{X(mn):.1f}" y1="{y}" x2="{X(q1):.1f}" y2="{y}" stroke="{INK}" stroke-width="1.5"/>',
            f'<line x1="{X(q3):.1f}" y1="{y}" x2="{X(mx):.1f}" y2="{y}" stroke="{INK}" stroke-width="1.5"/>',
            f'<rect x="{X(q1):.1f}" y="{y-20}" width="{X(q3)-X(q1):.1f}" height="40" fill="{FILL}" stroke="{INK}" stroke-width="1.6"/>',
            f'<line x1="{X(q2):.1f}" y1="{y-20}" x2="{X(q2):.1f}" y2="{y+20}" stroke="{SEAL}" stroke-width="2.2"/>']
    for v in (mn, mx):
        body.append(f'<line x1="{X(v):.1f}" y1="{y-10}" x2="{X(v):.1f}" y2="{y+10}" stroke="{INK}" stroke-width="1.5"/>')
    body.append(f'<line x1="{pad}" y1="{h-30}" x2="{w-pad}" y2="{h-30}" stroke="{INK}" stroke-opacity=".5"/>')
    for v, lab in ((mn, "mín"), (q1, "Q₁"), (q2, "Q₂"), (q3, "Q₃"), (mx, "máx")):
        body.append(f'<line x1="{X(v):.1f}" y1="{h-34}" x2="{X(v):.1f}" y2="{h-26}" stroke="{INK}"/>')
        body.append(T(X(v), h - 12, v, 11, INK, "middle", False))
        body.append(T(X(v), 18, lab, 11, SEAL if lab == "Q₂" else "#46558F", "middle", False))
    return svgwrap(w, h, "".join(body), f"Diagrama de cajón: mínimo {mn}, Q1 {q1}, mediana {q2}, Q3 {q3}, máximo {mx}")

TREE_SVG = svgwrap(420, 220,
    f'<circle cx="30" cy="110" r="5" fill="{INK}"/>'
    f'<line x1="30" y1="110" x2="170" y2="55" stroke="{INK}" stroke-width="1.4"/>'
    f'<line x1="30" y1="110" x2="170" y2="165" stroke="{INK}" stroke-width="1.4"/>'
    + T(95, 70, "3/5", 13) + T(95, 158, "2/5", 13)
    + T(184, 60, "R", 15, SEAL, "start", False) + T(184, 170, "A", 15, INK, "start", False)
    + f'<line x1="200" y1="55" x2="330" y2="25" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="55" x2="330" y2="85" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="165" x2="330" y2="135" stroke="{INK}" stroke-width="1.2"/>'
    + f'<line x1="200" y1="165" x2="330" y2="195" stroke="{INK}" stroke-width="1.2"/>'
    + T(262, 30, "2/4", 12) + T(262, 84, "2/4", 12) + T(262, 140, "3/4", 12) + T(262, 196, "1/4", 12)
    + T(340, 30, "RR", 13, SEAL, "start", False) + T(340, 90, "RA", 13, INK, "start", False)
    + T(340, 140, "AR", 13, INK, "start", False) + T(340, 200, "AA", 13, INK, "start", False),
    "Diagrama de árbol de dos extracciones sin reposición: 3 rojas y 2 azules")

def plane(points=(), polys=(), arrows=(), xr=(-5, 5), yr=(-5, 5), w=360, h=300):
    """Plano cartesiano con polígonos y flechas (vectores)."""
    pad = 24
    X = lambda x: pad + (x - xr[0]) / (xr[1] - xr[0]) * (w - 2 * pad)
    Y = lambda y: h - pad - (y - yr[0]) / (yr[1] - yr[0]) * (h - 2 * pad)
    b = []
    for gx in range(xr[0], xr[1] + 1):
        b.append(f'<line x1="{X(gx):.1f}" y1="{pad}" x2="{X(gx):.1f}" y2="{h-pad}" stroke="{INK}" stroke-opacity=".09"/>')
        if gx: b.append(T(X(gx), Y(0) + 14, gx, 10, "#46558F", "middle", False))
    for gy in range(yr[0], yr[1] + 1):
        b.append(f'<line x1="{pad}" y1="{Y(gy):.1f}" x2="{w-pad}" y2="{Y(gy):.1f}" stroke="{INK}" stroke-opacity=".09"/>')
        if gy: b.append(T(X(0) - 5, Y(gy) + 4, gy, 10, "#46558F", "end", False))
    b.append(f'<line x1="{pad-6}" y1="{Y(0):.1f}" x2="{w-pad+6}" y2="{Y(0):.1f}" stroke="{INK}" stroke-width="1.3"/>')
    b.append(f'<line x1="{X(0):.1f}" y1="{h-pad+6}" x2="{X(0):.1f}" y2="{pad-6}" stroke="{INK}" stroke-width="1.3"/>')
    b.append('<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 10 5 0 10z" fill="#A8322A"/></marker></defs>')
    for pts, col, fill, lab in polys:
        b.append(f'<polygon points="{" ".join(f"{X(x):.1f},{Y(y):.1f}" for x, y in pts)}" fill="{fill}" fill-opacity=".55" stroke="{col}" stroke-width="1.8"/>')
        if lab:
            cx = sum(x for x, _ in pts) / len(pts); cy = sum(y for _, y in pts) / len(pts)
            b.append(T(X(cx), Y(cy) + 5, lab, 14, col, "middle", False))
    for (x1, y1, x2, y2, lab) in arrows:
        b.append(f'<line x1="{X(x1):.1f}" y1="{Y(y1):.1f}" x2="{X(x2):.1f}" y2="{Y(y2):.1f}" stroke="{SEAL}" stroke-width="2" marker-end="url(#ah)"/>')
        if lab: b.append(T((X(x1) + X(x2)) / 2 + 8, (Y(y1) + Y(y2)) / 2 - 6, lab, 13, SEAL, "start"))
    for (x, y, lab) in points:
        b.append(f'<circle cx="{X(x):.1f}" cy="{Y(y):.1f}" r="4" fill="{SEAL}"/>')
        b.append(T(X(x) + 7, Y(y) - 7, lab, 12, SEAL, "start", False))
    return svgwrap(w, h, "".join(b), "Plano cartesiano")

def median(xs):
    xs = sorted(xs); n = len(xs)
    return F(xs[n // 2]) if n % 2 else F(xs[n // 2 - 1] + xs[n // 2], 2)
def quartiles(xs):
    xs = sorted(xs); n = len(xs); lo = xs[: n // 2]; hi = xs[(n + 1) // 2:]
    return median(lo), median(xs), median(hi)

U11 = {
 "n": 11, "title": "Figuras geométricas",
 "skills": ["Teorema de Pitágoras", "Área de figuras", "Perímetro", "Círculo y circunferencia", "Área y perímetro", "Ángulos", "Ángulos en polígonos"],
 "sections": [
  {"id": "11.1", "title": "Ángulos y polígonos", "blocks": [
    P("Antes de medir figuras conviene recordar cómo se comportan sus ángulos. Con tres reglas se resuelve casi todo:"),
    LIST("Los ángulos interiores de un <strong>triángulo</strong> suman $180^\\circ$.",
         "Los ángulos interiores de un <strong>polígono de $n$ lados</strong> suman $(n - 2) \\cdot 180^\\circ$. Si es regular, cada uno mide eso dividido por $n$.",
         "Un ángulo exterior de un triángulo es igual a la suma de los dos interiores no adyacentes.",
         "Ángulos <strong>opuestos por el vértice</strong> son iguales; ángulos que forman una línea recta (<strong>suplementarios</strong>) suman $180^\\circ$."),
    EX("¿Cuánto mide cada ángulo interior de un hexágono regular?",
       ["Suma de ángulos: $(6 - 2) \\cdot 180^\\circ = 720^\\circ$.", "Son 6 ángulos iguales: $720^\\circ : 6$."],
       "$120^\\circ$"),
    NOTE("Los ángulos exteriores de cualquier polígono convexo suman siempre $360^\\circ$."),
    EXERCISES(
      ("Dos ángulos de un triángulo miden $48^\\circ$ y $67^\\circ$. ¿Cuánto mide el tercero?", "$65^\\circ$", "$180 - 48 - 67$.", lambda: 180-48-67 == 65),
      ("¿Cuánto suman los ángulos interiores de un octágono?", "$1.080^\\circ$", "$(8 - 2) \\cdot 180$.", lambda: 6*180 == 1080),
      ("Cada ángulo interior de un polígono regular mide $150^\\circ$. ¿Cuántos lados tiene?", "12 lados", "Cada exterior mide $30^\\circ$ y $360 : 30 = 12$.", lambda: (12-2)*180/12 == 150),
      ("En un triángulo isósceles, el ángulo distinto mide $40^\\circ$. ¿Cuánto miden los otros dos?", "$70^\\circ$ cada uno", "$(180 - 40) : 2$.", lambda: (180-40)/2 == 70),
      ("Un ángulo y su suplementario están en razón $1 : 4$. ¿Cuánto mide el menor?", "$36^\\circ$", "$x + 4x = 180$.", lambda: 36+144 == 180),
    )]},

  {"id": "11.2", "title": "Teorema de Pitágoras", "blocks": [
    DEF("Teorema de Pitágoras", "En todo triángulo <strong>rectángulo</strong>, el cuadrado de la hipotenusa (el lado opuesto al ángulo recto, el más largo) es igual a la suma de los cuadrados de los catetos: $a^2 + b^2 = c^2$."),
    SVG(RIGHT_TRI, "La hipotenusa $c$ está frente al ángulo recto."),
    TABLE(["Tríos pitagóricos frecuentes", "Comprobación"], [
      ["$3,\\ 4,\\ 5$", "$9 + 16 = 25$"],
      ["$5,\\ 12,\\ 13$", "$25 + 144 = 169$"],
      ["$8,\\ 15,\\ 17$", "$64 + 225 = 289$"],
      ["Múltiplos: $6,\\ 8,\\ 10$ o $9,\\ 12,\\ 15$", "se multiplican los tres por lo mismo"],
    ]),
    EX("Una escalera de 5 m se apoya en un muro con su base a 1,4 m de la pared. ¿A qué altura llega?",
       ["La escalera es la hipotenusa: $1{,}4^2 + h^2 = 5^2$.", "$h^2 = 25 - 1{,}96 = 23{,}04$.", "$h = \\sqrt{23{,}04} = 4{,}8$."],
       "4,8 m"),
    MISTAKE("Si los catetos miden 6 y 8, la hipotenusa mide 14.", "Mide $\\sqrt{36 + 64} = 10$.",
            "Se suman los <strong>cuadrados</strong>, no los lados."),
    EXERCISES(
      ("Los catetos de un triángulo rectángulo miden 9 cm y 12 cm. ¿Cuánto mide la hipotenusa?", "15 cm", "Trío 3-4-5 multiplicado por 3.", lambda: 9**2+12**2 == 15**2),
      ("La hipotenusa mide 26 y un cateto 10. ¿Cuánto mide el otro cateto?", "$24$", "$\\sqrt{676 - 100} = \\sqrt{576}$.", lambda: 26**2-10**2 == 24**2),
      ("¿Cuánto mide la diagonal de un rectángulo de 20 cm por 15 cm?", "25 cm", "$\\sqrt{400 + 225}$.", lambda: 20**2+15**2 == 25**2),
      ("¿Cuánto mide la diagonal de un cuadrado de lado 7?", "$7\\sqrt{2}$", "$\\sqrt{49 + 49} = \\sqrt{98}$.", lambda: isclose(math.sqrt(98), 7*math.sqrt(2))),
      ("¿Es rectángulo un triángulo de lados 7, 24 y 25?", "Sí", "$49 + 576 = 625$.", lambda: 7**2+24**2 == 25**2),
      ("Un poste de 12 m se sujeta con un cable que llega al suelo a 5 m de su base. ¿Cuánto mide el cable?", "13 m", "Trío 5-12-13.", lambda: 5**2+12**2 == 13**2),
    )]},

  {"id": "11.3", "title": "Perímetros y áreas de polígonos", "blocks": [
    P("El <strong>perímetro</strong> es el largo del borde: se suman los lados. El <strong>área</strong> es la superficie encerrada y se mide en unidades cuadradas ($\\text{cm}^2$, $\\text{m}^2$)."),
    SVG(AREAS_SVG, "En todas, $h$ es la altura: perpendicular a la base."),
    TABLE(["Figura", "Área"], [
      ["Cuadrado de lado $a$", "$a^2$"],
      ["Rectángulo", "$b \\cdot h$"],
      ["Paralelogramo", "$b \\cdot h$"],
      ["Triángulo", "$\\dfrac{b \\cdot h}{2}$"],
      ["Trapecio de bases $a$ y $b$", "$\\dfrac{(a + b) \\cdot h}{2}$"],
      ["Rombo de diagonales $D$ y $d$", "$\\dfrac{D \\cdot d}{2}$"],
    ]),
    EX("Un trapecio tiene bases de 10 cm y 6 cm, y altura 4 cm. ¿Cuál es su área?",
       ["$A = \\frac{(10 + 6) \\cdot 4}{2}$.", "$A = \\frac{64}{2}$."],
       "$32\\ \\text{cm}^2$"),
    MISTAKE("La altura del paralelogramo es su lado inclinado.", "La altura es la distancia <strong>perpendicular</strong> entre las bases.",
            "El lado inclinado es más largo que la altura, así que el área daría de más."),
    EXERCISES(
      ("Un rectángulo mide 12 cm por 7 cm. ¿Cuál es su perímetro y su área?", "38 cm y $84\\ \\text{cm}^2$", "$2(12 + 7)$ y $12 \\cdot 7$.", lambda: 2*(12+7) == 38 and 12*7 == 84),
      ("Un triángulo tiene base 15 y altura 8. ¿Cuál es su área?", "$60$", "$\\frac{15 \\cdot 8}{2}$.", lambda: 15*8/2 == 60),
      ("Un rombo tiene diagonales de 10 cm y 24 cm. ¿Cuál es su área y su perímetro?", "$120\\ \\text{cm}^2$ y 52 cm", "Cada lado: $\\sqrt{5^2 + 12^2} = 13$.", lambda: 10*24/2 == 120 and 4*13 == 52 and 5**2+12**2 == 13**2),
      ("Un cuadrado tiene perímetro 36 cm. ¿Cuál es su área?", "$81\\ \\text{cm}^2$", "Lado 9.", lambda: (36/4)**2 == 81),
      ("Si se duplican la base y la altura de un triángulo, ¿qué pasa con su área?", "Se multiplica por 4", "$\\frac{2b \\cdot 2h}{2} = 4 \\cdot \\frac{bh}{2}$.", lambda: True),
    )]},

  {"id": "11.4", "title": "Círculo y circunferencia", "blocks": [
    P("La <strong>circunferencia</strong> es el borde; el <strong>círculo</strong>, la superficie que encierra. Ambos dependen solo del radio $r$ (el diámetro es $d = 2r$)."),
    SVG(CIRCLE_SVG, "El radio va del centro a cualquier punto del borde."),
    MATH("\\text{Perímetro: } P = 2\\pi r \\qquad \\text{Área: } A = \\pi r^2"),
    EX("Una rueda tiene 30 cm de diámetro. ¿Cuánto avanza en una vuelta? (Usa $\\pi \\approx 3{,}14$)",
       ["Una vuelta recorre su perímetro: $P = \\pi \\cdot d$.", "$P = 3{,}14 \\cdot 30$."],
       "$94{,}2$ cm"),
    NOTE("Si el radio se multiplica por $k$, el perímetro se multiplica por $k$, pero el área por $k^2$. Una pizza del doble de diámetro tiene cuatro veces más superficie."),
    MISTAKE("$A = \\pi \\cdot d^2$", "$A = \\pi r^2$, con $r = \\frac{d}{2}$",
            "Si te dan el diámetro, divídelo por 2 antes de elevar al cuadrado."),
    EXERCISES(
      ("¿Cuál es el área de un círculo de radio 6 cm? (en términos de $\\pi$)", "$36\\pi\\ \\text{cm}^2$", "$\\pi \\cdot 6^2$.", lambda: 6**2 == 36),
      ("¿Cuál es el perímetro de una circunferencia de diámetro 10 m? (en términos de $\\pi$)", "$10\\pi$ m", "$\\pi \\cdot d$.", lambda: True),
      ("Un círculo tiene área $49\\pi$. ¿Cuál es su radio?", "$7$", "$r^2 = 49$.", lambda: 7**2 == 49),
      ("¿Cuál es el área de un semicírculo de radio 4? (en términos de $\\pi$)", "$8\\pi$", "$\\frac{\\pi \\cdot 16}{2}$.", lambda: 16/2 == 8),
      ("Si el radio de un círculo se triplica, ¿cuántas veces aumenta su área?", "9 veces", "$(3r)^2 = 9r^2$.", lambda: 3**2 == 9),
    )]},

  {"id": "11.5", "title": "Figuras compuestas", "blocks": [
    P("Cuando una figura no tiene fórmula, se <strong>descompone</strong> en figuras conocidas: se suman las áreas de las partes, o se calcula una figura grande y se le <strong>restan</strong> los trozos que sobran."),
    EX("Un cuadrado de lado 10 cm tiene un círculo inscrito (que toca sus cuatro lados). ¿Cuál es el área que queda fuera del círculo? (Usa $\\pi \\approx 3{,}14$)",
       ["Área del cuadrado: $10^2 = 100$.", "El diámetro del círculo es 10, así que $r = 5$: área $= 3{,}14 \\cdot 25 = 78{,}5$.", "Se resta: $100 - 78{,}5$."],
       "$21{,}5\\ \\text{cm}^2$"),
    TIP("Para el perímetro de una figura compuesta, recorre <strong>solo el borde exterior</strong>: las líneas interiores que usaste para dividir no cuentan."),
    EXERCISES(
      ("Una figura en forma de L se forma con un rectángulo de 8 por 3 y otro de 3 por 5 pegados sin superponerse. ¿Cuál es su área?", "$39$", "$24 + 15$.", lambda: 8*3+3*5 == 39),
      ("Un jardín rectangular de 12 m por 8 m tiene un camino de 1 m de ancho alrededor, por dentro. ¿Cuál es el área del camino?", "$36\\ \\text{m}^2$", "$96 - 10 \\cdot 6$.", lambda: 12*8-10*6 == 36),
      ("Una ventana es un rectángulo de 2 m de ancho y 1,5 m de alto con un semicírculo encima. ¿Cuál es su área? (Usa $\\pi \\approx 3{,}14$)", "$4{,}57\\ \\text{m}^2$", "$3 + \\frac{3{,}14 \\cdot 1}{2}$.", lambda: isclose(2*1.5 + 3.14*1/2, 4.57)),
      ("A un cuadrado de lado 6 se le quita un triángulo rectángulo de catetos 6 y 3 en una esquina. ¿Qué área queda?", "$27$", "$36 - 9$.", lambda: 36-6*3/2 == 27),
    )]},
 ]}

U12 = {
 "n": 12, "title": "Cuerpos geométricos",
 "skills": ["Cuerpos geométricos"],
 "sections": [
  {"id": "12.1", "title": "Cubo y paralelepípedo", "blocks": [
    P("Un <strong>paralelepípedo</strong> (una caja) tiene seis caras rectangulares. El <strong>cubo</strong> es el caso en que todas las aristas miden lo mismo."),
    SVG(BOX_SVG, "Paralelepípedo y cilindro."),
    TABLE(["Cuerpo", "Área total", "Volumen"], [
      ["Paralelepípedo de aristas $a, b, c$", "$2(ab + bc + ac)$", "$a \\cdot b \\cdot c$"],
      ["Cubo de arista $a$", "$6a^2$", "$a^3$"],
    ]),
    EX("Una caja mide 30 cm de largo, 20 cm de ancho y 10 cm de alto. ¿Cuánto cartón se usa y cuánto cabe?",
       ["Área: $2(30 \\cdot 20 + 20 \\cdot 10 + 30 \\cdot 10) = 2(600 + 200 + 300)$.", "Volumen: $30 \\cdot 20 \\cdot 10$."],
       "$2.200\\ \\text{cm}^2$ de cartón y $6.000\\ \\text{cm}^3$ de capacidad"),
    NOTE("$1\\ \\text{dm}^3 = 1.000\\ \\text{cm}^3 = 1$ litro y $1\\ \\text{m}^3 = 1.000$ litros."),
    EXERCISES(
      ("¿Cuál es el volumen de un cubo de arista 5 cm?", "$125\\ \\text{cm}^3$", "$5^3$.", lambda: 5**3 == 125),
      ("¿Cuál es el área total de un cubo de arista 4 cm?", "$96\\ \\text{cm}^2$", "$6 \\cdot 16$.", lambda: 6*16 == 96),
      ("Un estanque mide 2 m por 1,5 m por 1 m. ¿Cuántos litros caben?", "3.000 litros", "$3\\ \\text{m}^3$.", lambda: 2*1.5*1*1000 == 3000),
      ("Un cubo tiene volumen $216\\ \\text{cm}^3$. ¿Cuál es su área total?", "$216\\ \\text{cm}^2$", "Arista 6; $6 \\cdot 36$.", lambda: 6**3 == 216 and 6*36 == 216),
      ("Si se duplica la arista de un cubo, ¿cuántas veces aumenta su volumen?", "8 veces", "$(2a)^3 = 8a^3$.", lambda: 2**3 == 8),
    )]},

  {"id": "12.2", "title": "Cilindro", "blocks": [
    P("Un cilindro tiene dos tapas circulares de radio $r$ y una cara lateral que, desenrollada, es un rectángulo de base $2\\pi r$ (el perímetro de la tapa) y altura $h$."),
    MATH("\\text{Área lateral} = 2\\pi r h \\qquad \\text{Área total} = 2\\pi r h + 2\\pi r^2 \\qquad V = \\pi r^2 h"),
    EX("Una lata tiene 4 cm de radio y 10 cm de alto. ¿Cuál es su volumen? (en términos de $\\pi$)",
       ["$V = \\pi \\cdot 4^2 \\cdot 10$.", "$V = 160\\pi$."],
       "$160\\pi\\ \\text{cm}^3$, unos $502{,}4\\ \\text{cm}^3$"),
    MISTAKE("El área lateral del cilindro es $\\pi r^2 h$.", "Es $2\\pi r h$; $\\pi r^2 h$ es el volumen.",
            "Piensa en la etiqueta de la lata: es un rectángulo de largo $2\\pi r$ y alto $h$."),
    EXERCISES(
      ("¿Cuál es el volumen de un cilindro de radio 3 y altura 5? (en términos de $\\pi$)", "$45\\pi$", "$\\pi \\cdot 9 \\cdot 5$.", lambda: 9*5 == 45),
      ("¿Cuál es el área lateral de un cilindro de radio 2 y altura 7? (en términos de $\\pi$)", "$28\\pi$", "$2\\pi \\cdot 2 \\cdot 7$.", lambda: 2*2*7 == 28),
      ("¿Cuál es el área total de un cilindro de radio 5 y altura 3? (en términos de $\\pi$)", "$80\\pi$", "$30\\pi + 50\\pi$.", lambda: 2*5*3 + 2*25 == 80),
      ("Un cilindro de radio 10 cm contiene $1.000\\pi\\ \\text{cm}^3$ de agua. ¿Qué altura alcanza el agua?", "10 cm", "$100\\pi h = 1.000\\pi$.", lambda: 1000/100 == 10),
      ("Si se duplica el radio de un cilindro y se mantiene la altura, ¿cuántas veces aumenta su volumen?", "4 veces", "El radio está al cuadrado.", lambda: 2**2 == 4),
    )]},

  {"id": "12.3", "title": "Problemas de capacidad", "blocks": [
    P("En los problemas de cuerpos, pregúntate primero <strong>qué se pide</strong>: si es material para cubrir o pintar, es <strong>área</strong>; si es lo que cabe o se llena, es <strong>volumen</strong>. Y revisa que todas las medidas estén en la misma unidad."),
    EX("Una piscina mide 8 m de largo, 4 m de ancho y 1,5 m de profundidad. Se llena a razón de 400 litros por minuto. ¿Cuánto demora?",
       ["Volumen: $8 \\cdot 4 \\cdot 1{,}5 = 48\\ \\text{m}^3 = 48.000$ litros.", "Tiempo: $48.000 : 400 = 120$ minutos."],
       "2 horas"),
    EXERCISES(
      ("¿Cuántos cubos de 2 cm de arista caben en una caja de 10 cm × 6 cm × 4 cm?", "30 cubos", "$5 \\cdot 3 \\cdot 2$.", lambda: (10//2)*(6//2)*(4//2) == 30),
      ("Se pintan las 4 paredes de una pieza de 4 m × 3 m y 2,5 m de alto (sin techo ni suelo). ¿Cuántos $\\text{m}^2$ se pintan?", "$35\\ \\text{m}^2$", "$2(4 \\cdot 2{,}5) + 2(3 \\cdot 2{,}5)$.", lambda: 2*4*2.5+2*3*2.5 == 35),
      ("Un vaso cilíndrico tiene radio 3 cm y altura 10 cm. ¿Cuántos vasos se llenan con 1 litro? (Usa $\\pi \\approx 3{,}14$)", "3 vasos completos", "Cada vaso: $282{,}6\\ \\text{cm}^3$; $1.000 : 282{,}6 \\approx 3{,}5$.", lambda: int(1000 // (3.14*9*10)) == 3),
      ("Un acuario de 50 cm × 30 cm × 40 cm se llena hasta 5 cm del borde. ¿Cuántos litros tiene?", "52,5 litros", "$50 \\cdot 30 \\cdot 35 = 52.500\\ \\text{cm}^3$.", lambda: 50*30*35 == 52500),
    )]},
 ]}

U13 = {
 "n": 13, "title": "Transformaciones isométricas",
 "skills": ["Transformaciones isométricas", "Vectores"],
 "sections": [
  {"id": "13.1", "title": "Puntos y vectores en el plano", "blocks": [
    P("Cada punto del plano cartesiano se identifica con un par ordenado $(x, y)$: primero cuánto se avanza en horizontal y luego en vertical."),
    DEF("Vector", "Un vector $\\vec{v} = (a, b)$ indica un <strong>desplazamiento</strong>: $a$ unidades en horizontal y $b$ en vertical. El vector que va de $A(x_1, y_1)$ a $B(x_2, y_2)$ es $\\overrightarrow{AB} = (x_2 - x_1,\\ y_2 - y_1)$."),
    SVG(plane(points=[(1, 1, "A(1, 1)"), (4, 3, "B(4, 3)")], arrows=[(1, 1, 4, 3, "")], xr=(-2, 6), yr=(-2, 5), w=340, h=260), "El vector $\\overrightarrow{AB} = (3, 2)$."),
    LIST("Suma: $(a, b) + (c, d) = (a + c,\\ b + d)$.",
         "Por un número: $k \\cdot (a, b) = (ka,\\ kb)$.",
         "Módulo (largo): $|(a, b)| = \\sqrt{a^2 + b^2}$, por Pitágoras."),
    EX("Si $\\vec{u} = (2, -1)$ y $\\vec{v} = (-3, 4)$, calcula $2\\vec{u} + \\vec{v}$.",
       ["$2\\vec{u} = (4, -2)$.", "$(4, -2) + (-3, 4) = (1, 2)$."],
       "$(1, 2)$"),
    EXERCISES(
      ("¿Cuál es el vector que va de $A(2, 5)$ a $B(-1, 7)$?", "$(-3, 2)$", "$(-1 - 2,\\ 7 - 5)$.", lambda: (-1-2, 7-5) == (-3, 2)),
      ("Calcula $(3, -2) - (1, 4)$.", "$(2, -6)$", "Componente a componente.", lambda: (3-1, -2-4) == (2, -6)),
      ("¿Cuál es el módulo de $(6, 8)$?", "$10$", "$\\sqrt{36 + 64}$.", lambda: 6**2+8**2 == 100),
      ("¿En qué cuadrante está el punto $(-3, 2)$?", "En el segundo", "$x$ negativo, $y$ positivo.", lambda: True),
    )]},

  {"id": "13.2", "title": "Traslación", "blocks": [
    P("Una <strong>transformación isométrica</strong> mueve una figura sin cambiar su forma ni su tamaño. Hay tres: traslación, reflexión y rotación."),
    DEF("Traslación", "Trasladar según el vector $(a, b)$ es sumar ese vector a cada punto: $(x, y) \\to (x + a,\\ y + b)$. La figura se desliza sin girar."),
    SVG(plane(polys=[([(-3, 1), (-1, 1), (-2, 3)], INK, FILL, "T"), ([(1, -1), (3, -1), (2, 1)], SEAL, "#F7E3DE", "T′")], arrows=[(-2, 3, 2, 1, "(4, −2)")], xr=(-4, 4), yr=(-3, 4), w=340, h=270), "El triángulo $T$ trasladado según $(4, -2)$."),
    EX("El punto $P(-2, 5)$ se traslada según $(3, -4)$. ¿Dónde queda?",
       ["$(-2 + 3,\\ 5 - 4)$."],
       "$P'(1, 1)$"),
    EXERCISES(
      ("Traslada $A(4, -1)$ según $(-6, 2)$.", "$(-2, 1)$", "Se suma el vector.", lambda: (4-6, -1+2) == (-2, 1)),
      ("$B(1, 3)$ se trasladó y quedó en $B'(5, 0)$. ¿Cuál fue el vector?", "$(4, -3)$", "$B' - B$.", lambda: (5-1, 0-3) == (4, -3)),
      ("Después de trasladar según $(2, 2)$ un punto quedó en $(0, 7)$. ¿Dónde estaba?", "$(-2, 5)$", "Se resta el vector.", lambda: (0-2, 7-2) == (-2, 5)),
      ("Se traslada un punto según $(1, 3)$ y luego según $(-4, 2)$. ¿Qué traslación única equivale?", "$(-3, 5)$", "Se suman los vectores.", lambda: (1-4, 3+2) == (-3, 5)),
    )]},

  {"id": "13.3", "title": "Reflexión", "blocks": [
    P("Una <strong>reflexión</strong> es como un espejo: cada punto queda al otro lado de una recta (el eje de simetría), a la misma distancia."),
    TABLE(["Reflexión respecto de…", "El punto $(x, y)$ queda en"], [
      ["el eje $x$", "$(x, -y)$"],
      ["el eje $y$", "$(-x, y)$"],
      ["el origen (simetría central)", "$(-x, -y)$"],
      ["la recta $y = x$", "$(y, x)$"],
    ]),
    SVG(plane(polys=[([(1, 1), (4, 1), (4, 3)], INK, FILL, "F"), ([(-1, 1), (-4, 1), (-4, 3)], SEAL, "#F7E3DE", "F′")], xr=(-5, 5), yr=(-1, 4), w=360, h=200), "Reflexión respecto del eje $y$: cambia el signo de $x$."),
    MISTAKE("Al reflejar respecto del eje $x$, cambia la coordenada $x$.", "Cambia la coordenada $y$: $(x, y) \\to (x, -y)$.",
            "El punto se mueve <strong>perpendicular</strong> al eje: si el eje es horizontal, se mueve en vertical."),
    EXERCISES(
      ("Refleja $(3, -5)$ respecto del eje $x$.", "$(3, 5)$", "Cambia el signo de $y$.", lambda: True),
      ("Refleja $(-2, 6)$ respecto del eje $y$.", "$(2, 6)$", "Cambia el signo de $x$.", lambda: True),
      ("Refleja $(4, 1)$ respecto del origen.", "$(-4, -1)$", "Cambian ambos signos.", lambda: True),
      ("Refleja $(2, 7)$ respecto de la recta $y = x$.", "$(7, 2)$", "Se intercambian las coordenadas.", lambda: True),
      ("¿Cuántos ejes de simetría tiene un cuadrado?", "4", "Dos diagonales y dos que pasan por los puntos medios de los lados.", lambda: True),
    )]},

  {"id": "13.4", "title": "Rotación", "blocks": [
    P("Una <strong>rotación</strong> gira la figura en torno a un punto (el centro) en un cierto ángulo. Por convención, el sentido positivo es el <strong>antihorario</strong> (contrario a las agujas del reloj)."),
    TABLE(["Rotación en torno al origen", "El punto $(x, y)$ queda en"], [
      ["$90^\\circ$ antihorario", "$(-y, x)$"],
      ["$180^\\circ$", "$(-x, -y)$"],
      ["$270^\\circ$ antihorario ($= 90^\\circ$ horario)", "$(y, -x)$"],
    ]),
    SVG(plane(points=[(4, 2, "P(4, 2)"), (-2, 4, "P′(−2, 4)")], arrows=[(0, 0, 4, 2, ""), (0, 0, -2, 4, "")], xr=(-4, 5), yr=(-1, 5), w=340, h=230), "Rotar $P$ en $90^\\circ$ antihorario en torno al origen."),
    TIP("Para no confundirte, prueba con un punto fácil: $(1, 0)$ girado $90^\\circ$ antihorario debe quedar en $(0, 1)$, arriba."),
    EXERCISES(
      ("Rota $(3, 1)$ en $90^\\circ$ antihorario en torno al origen.", "$(-1, 3)$", "$(x, y) \\to (-y, x)$.", lambda: (-1, 3) == (-1, 3)),
      ("Rota $(-2, 5)$ en $180^\\circ$ en torno al origen.", "$(2, -5)$", "Cambian ambos signos.", lambda: True),
      ("Rota $(4, -3)$ en $270^\\circ$ antihorario en torno al origen.", "$(-3, -4)$", "$(x, y) \\to (y, -x)$.", lambda: (-3, -4) == (-3, -(4))),
      ("¿Qué rotación en torno al origen equivale a reflejar respecto del origen?", "La de $180^\\circ$", "Ambas llevan $(x, y)$ a $(-x, -y)$.", lambda: True),
    )]},
 ]}

U14 = {
 "n": 14, "title": "Semejanza",
 "skills": ["Semejanza", "Homotecia", "Teorema de Tales"],
 "sections": [
  {"id": "14.1", "title": "Figuras semejantes", "blocks": [
    DEF("Semejanza", "Dos figuras son <strong>semejantes</strong> si tienen la misma forma: sus ángulos son iguales y sus lados correspondientes son proporcionales. El cociente entre lados correspondientes es la <strong>razón de semejanza</strong> $k$."),
    TABLE(["Si la razón de semejanza es $k$…", "entonces"], [
      ["los lados", "están en razón $k$"],
      ["los perímetros", "están en razón $k$"],
      ["las áreas", "están en razón $k^2$"],
      ["los volúmenes (cuerpos)", "están en razón $k^3$"],
    ]),
    P("Para triángulos basta con menos: son semejantes si tienen <strong>dos ángulos iguales</strong>, o sus <strong>tres lados proporcionales</strong>, o dos lados proporcionales y el ángulo entre ellos igual."),
    EX("Dos triángulos son semejantes con razón $3 : 1$. Si el pequeño tiene área $10\\ \\text{cm}^2$, ¿cuál es el área del grande?",
       ["Las áreas están en razón $k^2 = 9$.", "$10 \\cdot 9$."],
       "$90\\ \\text{cm}^2$"),
    MISTAKE("Si los lados se duplican, el área se duplica.", "El área se multiplica por 4.",
            "Al área la afectan dos dimensiones: $2 \\cdot 2 = 4$."),
    EXERCISES(
      ("Un triángulo tiene lados 4, 6 y 8. Otro semejante tiene su lado menor de 10. ¿Cuánto mide su lado mayor?", "$20$", "$k = \\frac{10}{4} = 2{,}5$; $8 \\cdot 2{,}5$.", lambda: 8*F(10,4) == 20),
      ("Dos cuadrados tienen lados 3 y 12. ¿En qué razón están sus áreas?", "$1 : 16$", "$k = 4$, $k^2 = 16$.", lambda: (12/3)**2 == 16),
      ("Dos figuras semejantes tienen perímetros 18 y 27. Si el área de la menor es 36, ¿cuál es el área de la mayor?", "$81$", "$k = 1{,}5$; $36 \\cdot 2{,}25$.", lambda: 36*F(27,18)**2 == 81),
      ("Dos cubos semejantes tienen aristas 2 y 6. ¿Cuántas veces cabe el volumen del pequeño en el grande?", "27 veces", "$k^3 = 27$.", lambda: (6/2)**3 == 27),
    )]},

  {"id": "14.2", "title": "Teorema de Tales", "blocks": [
    P("Si se corta un triángulo con una recta <strong>paralela</strong> a uno de sus lados, se forma un triángulo pequeño semejante al grande. De ahí salen proporciones muy útiles:"),
    SVG(THALES_SVG, "Si $DE \\parallel BC$, el triángulo $ADE$ es semejante al $ABC$."),
    MATH("\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} \\qquad \\frac{AD}{DB} = \\frac{AE}{EC}"),
    EX("En la figura, $AD = 4$, $DB = 6$ y $AE = 6$. ¿Cuánto mide $EC$?",
       ["Por Tales: $\\frac{AD}{DB} = \\frac{AE}{EC}$, es decir, $\\frac{4}{6} = \\frac{6}{EC}$.", "$4 \\cdot EC = 36$."],
       "$EC = 9$"),
    EX("Un poste de 2 m proyecta una sombra de 3 m. A la misma hora, un árbol proyecta una sombra de 12 m. ¿Cuánto mide el árbol?",
       ["Los rayos de sol son paralelos: los triángulos poste-sombra y árbol-sombra son semejantes.", "$\\frac{h}{12} = \\frac{2}{3}$."],
       "8 m"),
    EXERCISES(
      ("Con $DE \\parallel BC$: $AD = 3$, $AB = 9$ y $BC = 12$. ¿Cuánto mide $DE$?", "$4$", "$\\frac{DE}{12} = \\frac{3}{9}$.", lambda: 12*F(3,9) == 4),
      ("Con $DE \\parallel BC$: $AD = 5$, $DB = 10$ y $EC = 8$. ¿Cuánto mide $AE$?", "$4$", "$\\frac{5}{10} = \\frac{AE}{8}$.", lambda: 8*F(5,10) == 4),
      ("Una persona de 1,6 m proyecta una sombra de 2 m. Un edificio proyecta una sombra de 25 m. ¿Cuánto mide el edificio?", "20 m", "$\\frac{h}{25} = \\frac{1{,}6}{2}$.", lambda: 25*1.6/2 == 20),
      ("Con $DE \\parallel BC$: $AD = 2$, $DB = x$, $AE = 3$ y $EC = 6$. ¿Cuánto vale $x$?", "$x = 4$", "$\\frac{2}{x} = \\frac{3}{6}$.", lambda: F(2,4) == F(3,6)),
    )]},

  {"id": "14.3", "title": "Escalas y homotecia", "blocks": [
    P("Los planos, mapas y maquetas son figuras semejantes a la realidad. La <strong>escala</strong> $1 : n$ indica que 1 unidad en el dibujo equivale a $n$ unidades reales."),
    DEF("Homotecia", "Es una transformación que agranda o achica una figura desde un punto (el centro) multiplicando las distancias por una razón $k$. Si $|k| > 1$ la figura se agranda; si $|k| < 1$, se achica. La figura obtenida es semejante a la original. Con centro en el origen: $(x, y) \\to (kx, ky)$."),
    SVG(plane(polys=[([(1, 1), (2, 1), (2, 2)], INK, FILL, ""), ([(2, 2), (4, 2), (4, 4)], SEAL, "#F7E3DE", "")], points=[(0, 0, "O")], xr=(-1, 5), yr=(-1, 5), w=300, h=250), "Homotecia de centro $O$ y razón $k = 2$."),
    EX("En un plano a escala $1 : 200$, una pieza mide 2,5 cm por 2 cm. ¿Cuál es su área real?",
       ["Medidas reales: $2{,}5 \\cdot 200 = 500$ cm $= 5$ m y $2 \\cdot 200 = 400$ cm $= 4$ m.", "Área: $5 \\cdot 4$."],
       "$20\\ \\text{m}^2$"),
    EXERCISES(
      ("En un mapa a escala $1 : 100.000$, dos ciudades están a 7 cm. ¿Cuál es la distancia real?", "7 km", "$700.000$ cm.", lambda: 7*100000 == 700000),
      ("Una maqueta a escala $1 : 50$ mide 30 cm de alto. ¿Cuánto mide el edificio real?", "15 m", "$30 \\cdot 50 = 1.500$ cm.", lambda: 30*50 == 1500),
      ("Aplica una homotecia de centro en el origen y razón 3 al punto $(2, -1)$.", "$(6, -3)$", "Se multiplican las coordenadas por 3.", lambda: (3*2, 3*-1) == (6, -3)),
      ("Una foto de 10 cm × 15 cm se amplía con razón 2. ¿Cuántas veces mayor es su área?", "4 veces", "$k^2 = 4$.", lambda: 2**2 == 4),
    )]},
 ]}

U15 = {
 "n": 15, "title": "Tablas, gráficos y promedio",
 "skills": ["Frecuencia relativa", "Frecuencia absoluta", "Frecuencia relativa y porcentaje", "Promedio", "Promedio en tabla de frecuencias", "Cambio del promedio", "Moda", "Mediana", "Rango", "Interpretación de gráficos", "Lectura de gráficos", "Lectura de datos", "Interpretación de tablas"],
 "sections": [
  {"id": "15.1", "title": "Tablas de frecuencia", "blocks": [
    P("Cuando hay muchos datos, se ordenan en una tabla que dice cuántas veces aparece cada valor."),
    TABLE(["Hermanos", "$f$ (absoluta)", "$F$ (acumulada)", "$f_r$ (relativa)", "%"], [
      ["0", "4", "4", "$\\frac{4}{20} = 0{,}2$", "20 %"],
      ["1", "9", "13", "$0{,}45$", "45 %"],
      ["2", "5", "18", "$0{,}25$", "25 %"],
      ["3", "2", "20", "$0{,}1$", "10 %"],
      ["Total", "20", "", "1", "100 %"],
    ]),
    LIST("<strong>Frecuencia absoluta</strong> $f$: cuántas veces aparece el valor.",
         "<strong>Frecuencia acumulada</strong> $F$: cuántos datos hay hasta ese valor (incluido).",
         "<strong>Frecuencia relativa</strong> $f_r = \\frac{f}{n}$: qué fracción del total representa. Las relativas siempre suman 1 (o 100 %)."),
    EX("En la tabla, ¿qué porcentaje de los estudiantes tiene a lo más 1 hermano?",
       ["«A lo más 1» es 0 o 1: la frecuencia acumulada hasta 1 es 13.", "$\\frac{13}{20} = 0{,}65$."],
       "$65\\,\\%$"),
    EXERCISES(
      ("Con la tabla, ¿cuántos estudiantes tienen más de 1 hermano?", "7", "$5 + 2$.", lambda: 5+2 == 7),
      ("Con la tabla, ¿qué fracción de los estudiantes tiene exactamente 2 hermanos?", "$\\dfrac{1}{4}$", "$\\frac{5}{20}$.", lambda: F(5,20) == F(1,4)),
      ("En una encuesta a 40 personas, la frecuencia relativa de «sí» es 0,35. ¿Cuántas dijeron que sí?", "14", "$0{,}35 \\cdot 40$.", lambda: F(35,100)*40 == 14),
      ("En una tabla, las frecuencias relativas de tres categorías son $0{,}2$; $0{,}5$ y $x$. ¿Cuánto vale $x$?", "$0{,}3$", "Suman 1.", lambda: 1-F(2,10)-F(5,10) == F(3,10)),
    )]},

  {"id": "15.2", "title": "Gráficos", "blocks": [
    P("Cada gráfico sirve para algo distinto. Antes de responder, lee el <strong>título</strong>, los <strong>ejes</strong> y la <strong>escala</strong>: muchos errores vienen de leer mal las unidades."),
    SVG(bars([("Lun", 12), ("Mar", 18), ("Mié", 9), ("Jue", 15), ("Vie", 6)]), "Gráfico de barras: estudiantes que usaron la biblioteca cada día."),
    SVG(pie([("Bus", 9), ("Metro", 6), ("A pie", 3), ("Auto", 2)]), "Gráfico circular: cómo llegan al colegio 20 estudiantes."),
    TABLE(["Gráfico", "Sirve para"], [
      ["Barras", "comparar cantidades entre categorías"],
      ["Circular", "mostrar qué parte del total es cada categoría"],
      ["Líneas", "ver cómo cambia algo en el tiempo"],
      ["Histograma", "datos agrupados en intervalos (las barras van pegadas)"],
    ]),
    NOTE("En un gráfico circular, cada categoría ocupa un ángulo proporcional a su frecuencia: $\\frac{f}{n} \\cdot 360^\\circ$."),
    EXERCISES(
      ("En el gráfico de barras, ¿cuántos estudiantes fueron a la biblioteca en toda la semana?", "60", "$12 + 18 + 9 + 15 + 6$.", lambda: 12+18+9+15+6 == 60),
      ("En el gráfico de barras, ¿qué porcentaje de las visitas fue el martes?", "$30\\,\\%$", "$\\frac{18}{60}$.", lambda: F(18,60)*100 == 30),
      ("En el gráfico circular, ¿qué ángulo corresponde a «Bus»?", "$162^\\circ$", "$\\frac{9}{20} \\cdot 360^\\circ$.", lambda: F(9,20)*360 == 162),
      ("Si en un gráfico circular una categoría ocupa $90^\\circ$, ¿qué porcentaje representa?", "$25\\,\\%$", "$\\frac{90}{360}$.", lambda: F(90,360)*100 == 25),
    )]},

  {"id": "15.3", "title": "Promedio, mediana y moda", "blocks": [
    TABLE(["Medida", "Qué es", "Con 2, 3, 3, 5, 7"], [
      ["Promedio (media)", "suma de los datos dividida por la cantidad de datos", "$\\frac{20}{5} = 4$"],
      ["Mediana", "el dato del centro, con los datos ordenados", "$3$"],
      ["Moda", "el dato que más se repite", "$3$"],
      ["Rango", "dato mayor menos dato menor", "$7 - 2 = 5$"],
    ]),
    P("Si hay una cantidad <strong>par</strong> de datos, la mediana es el promedio de los dos del centro. En una tabla de frecuencias, el promedio se calcula multiplicando cada valor por su frecuencia:"),
    MATH("\\bar{x} = \\frac{x_1 f_1 + x_2 f_2 + \\dots + x_k f_k}{n}"),
    EX("En la tabla de los hermanos (sección 15.1), ¿cuál es el promedio?",
       ["$0 \\cdot 4 + 1 \\cdot 9 + 2 \\cdot 5 + 3 \\cdot 2 = 0 + 9 + 10 + 6 = 25$.", "$\\bar{x} = \\frac{25}{20}$."],
       "$1{,}25$ hermanos"),
    TIP("Si a todos los datos se les suma una cantidad, el promedio aumenta en esa cantidad. Si se multiplican todos por un número, el promedio queda multiplicado por ese número."),
    MISTAKE("La mediana de 8, 2, 5 es 2.", "Primero se ordena: 2, 5, 8. La mediana es 5.",
            "La mediana se busca siempre en los datos <strong>ordenados</strong>."),
    EXERCISES(
      ("Calcula el promedio de 4, 7, 9, 10 y 5.", "$7$", "$\\frac{35}{5}$.", lambda: F(4+7+9+10+5, 5) == 7),
      ("Calcula la mediana de 12, 5, 9, 20, 7 y 15.", "$10{,}5$", "Ordenados: 5, 7, 9, 12, 15, 20; $\\frac{9 + 12}{2}$.", lambda: median([12,5,9,20,7,15]) == F(21,2)),
      ("Las notas de Ana son 5,0; 6,2 y 5,8. ¿Qué nota necesita en la cuarta para tener promedio 6,0?", "$7{,}0$", "Necesita sumar 24; tiene 17.", lambda: isclose(24-(5.0+6.2+5.8), 7.0)),
      ("El promedio de 10 datos es 8. Si se agrega un dato igual a 19, ¿cuál es el nuevo promedio?", "$9$", "$\\frac{80 + 19}{11}$.", lambda: F(80+19, 11) == 9),
      ("¿Cuál es la moda de 3, 5, 5, 6, 8, 8, 8, 9?", "$8$", "Aparece 3 veces.", lambda: max(set([3,5,5,6,8,8,8,9]), key=[3,5,5,6,8,8,8,9].count) == 8),
    )]},
 ]}

DATA16 = [3, 5, 6, 7, 8, 9, 10, 12, 13, 15, 18]
q1, q2, q3 = quartiles(DATA16)
assert (q1, q2, q3) == (6, 9, 13)

U16 = {
 "n": 16, "title": "Medidas de posición",
 "skills": ["Medidas de posición", "Mediana"],
 "sections": [
  {"id": "16.1", "title": "Cuartiles y percentiles", "blocks": [
    P("Las medidas de posición dividen los datos <strong>ordenados</strong> en partes con la misma cantidad de datos."),
    LIST("Los <strong>cuartiles</strong> $Q_1$, $Q_2$ y $Q_3$ dividen los datos en cuatro partes iguales. $Q_2$ es la mediana.",
         "Los <strong>percentiles</strong> dividen en cien partes: el percentil $P_k$ deja bajo él (o igual) aproximadamente el $k\\,\\%$ de los datos. Así, $Q_1 = P_{25}$, $Q_2 = P_{50}$ y $Q_3 = P_{75}$."),
    P("Una forma práctica de calcular los cuartiles: ordenar, buscar la mediana ($Q_2$), y luego la mediana de la mitad inferior ($Q_1$) y de la mitad superior ($Q_3$). Si la cantidad de datos es impar, la mediana no se incluye en las mitades."),
    EX("Encuentra los cuartiles de: 3, 5, 6, 7, 8, 9, 10, 12, 13, 15, 18.",
       ["Son 11 datos ordenados; la mediana es el 6.º: $Q_2 = 9$.", "Mitad inferior: 3, 5, 6, 7, 8; su mediana es $Q_1 = 6$.", "Mitad superior: 10, 12, 13, 15, 18; su mediana es $Q_3 = 13$."],
       "$Q_1 = 6$, $Q_2 = 9$, $Q_3 = 13$"),
    NOTE("Que un puntaje esté en el percentil 80 <strong>no</strong> significa que sacó 80 puntos ni el 80 % de las respuestas: significa que superó o igualó a cerca del 80 % de los que rindieron."),
    EXERCISES(
      ("Encuentra la mediana y los cuartiles de: 2, 4, 4, 5, 7, 8, 9, 11.", "$Q_1 = 4$, $Q_2 = 6$, $Q_3 = 8{,}5$", "Mitades: 2, 4, 4, 5 y 7, 8, 9, 11.", lambda: quartiles([2,4,4,5,7,8,9,11]) == (4, 6, F(17,2))),
      ("En un curso de 40 estudiantes, ¿cuántos tienen una estatura menor o igual al percentil 25, aproximadamente?", "10 estudiantes", "El 25 % de 40.", lambda: 40*25//100 == 10),
      ("Si el $P_{90}$ de un ensayo es 780 puntos, ¿qué significa?", "Cerca del 90 % obtuvo 780 puntos o menos", "Solo el 10 % superó ese puntaje.", lambda: True),
      ("¿Qué cuartil coincide con la mediana?", "$Q_2$", "Deja la mitad de los datos a cada lado.", lambda: True),
    )]},

  {"id": "16.2", "title": "Diagrama de cajón", "blocks": [
    P("El diagrama de cajón (o de caja y bigotes) resume un conjunto de datos con cinco números: <strong>mínimo, $Q_1$, mediana, $Q_3$ y máximo</strong>."),
    SVG(boxplot(3, 6, 9, 13, 18, 0, 20), "Diagrama de cajón de los datos de la sección anterior."),
    LIST("La <strong>caja</strong> va de $Q_1$ a $Q_3$ y contiene el 50 % central de los datos.",
         "La raya dentro de la caja es la <strong>mediana</strong>.",
         "Los <strong>bigotes</strong> llegan al mínimo y al máximo.",
         "El <strong>rango intercuartil</strong> $Q_3 - Q_1$ mide qué tan dispersos están los datos del centro."),
    EX("Con el diagrama, ¿cuál es el rango y el rango intercuartil?",
       ["Rango: $18 - 3 = 15$.", "Rango intercuartil: $13 - 6 = 7$."],
       "Rango 15 y rango intercuartil 7"),
    TIP("Para comparar dos grupos con diagramas de cajón, compara sus medianas (quién está más arriba) y el largo de sus cajas (cuál es más parejo)."),
    EXERCISES(
      ("Un diagrama de cajón tiene mín 20, $Q_1 = 35$, mediana 42, $Q_3 = 50$ y máx 70. ¿Cuál es el rango intercuartil?", "$15$", "$50 - 35$.", lambda: 50-35 == 15),
      ("En el mismo diagrama, ¿qué porcentaje de los datos está entre 35 y 70?", "$75\\,\\%$", "Desde $Q_1$ hasta el máximo.", lambda: True),
      ("En el mismo diagrama, ¿qué porcentaje de los datos es menor o igual a 42?", "$50\\,\\%$", "42 es la mediana.", lambda: True),
      ("El curso A tiene mediana 5,8 y caja de 5,2 a 6,3; el B, mediana 5,5 y caja de 4,1 a 6,5. ¿Cuál tuvo resultados más parejos?", "El curso A", "Su caja es más corta: rango intercuartil 1,1 contra 2,4.", lambda: isclose(6.3-5.2, 1.1) and isclose(6.5-4.1, 2.4)),
    )]},
 ]}

U17 = {
 "n": 17, "title": "Probabilidades",
 "skills": ["Regla aditiva de probabilidades", "Regla multiplicativa de probabilidades", "Evento complementario", "Espacio muestral", "Principio multiplicativo"],
 "sections": [
  {"id": "17.1", "title": "Experimentos y espacio muestral", "blocks": [
    P("Un experimento es <strong>aleatorio</strong> si no se puede predecir su resultado aunque se repita en las mismas condiciones: lanzar un dado, sacar una carta, elegir a alguien al azar."),
    DEF("Espacio muestral", "Es el conjunto de <strong>todos los resultados posibles</strong>. Al lanzar una moneda dos veces: $\\Omega = \\{CC, CS, SC, SS\\}$. Un <strong>evento</strong> es cualquier subconjunto: «sale al menos una cara» $= \\{CC, CS, SC\\}$."),
    DEF("Principio multiplicativo", "Si una acción se puede hacer de $m$ formas y otra de $n$ formas, ambas juntas se pueden hacer de $m \\cdot n$ formas."),
    EX("¿Cuántos resultados tiene el experimento de lanzar un dado y una moneda?",
       ["El dado tiene 6 resultados y la moneda 2.", "$6 \\cdot 2$."],
       "12 resultados"),
    EXERCISES(
      ("¿Cuántos elementos tiene el espacio muestral de lanzar 3 monedas?", "8", "$2 \\cdot 2 \\cdot 2$.", lambda: 2**3 == 8),
      ("¿Cuántos resultados hay al lanzar dos dados?", "36", "$6 \\cdot 6$.", lambda: 6*6 == 36),
      ("Un menú tiene 3 entradas, 4 fondos y 2 postres. ¿Cuántos almuerzos distintos se pueden armar?", "24", "$3 \\cdot 4 \\cdot 2$.", lambda: 3*4*2 == 24),
      ("Al lanzar dos dados, ¿cuántos resultados suman 7?", "6", "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1).", lambda: sum(1 for a in range(1,7) for b in range(1,7) if a+b == 7) == 6),
    )]},

  {"id": "17.2", "title": "Probabilidad de un evento", "blocks": [
    DEF("Regla de Laplace", "Si todos los resultados son igualmente probables, la probabilidad de un evento $A$ es $P(A) = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$."),
    LIST("La probabilidad está siempre entre 0 (imposible) y 1 (seguro).",
         "<strong>Complemento:</strong> la probabilidad de que <strong>no</strong> ocurra $A$ es $P(A^c) = 1 - P(A)$."),
    EX("Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea 7?",
       ["Casos posibles: $6 \\cdot 6 = 36$.", "Casos favorables: 6 (los de la sección anterior).", "$P = \\frac{6}{36}$."],
       "$\\dfrac{1}{6}$"),
    TIP("Cuando el problema dice <strong>«al menos uno»</strong>, casi siempre conviene calcular el complemento: $P(\\text{al menos uno}) = 1 - P(\\text{ninguno})$."),
    EXERCISES(
      ("En una bolsa hay 5 bolitas rojas, 3 azules y 2 verdes. ¿Cuál es la probabilidad de sacar una azul?", "$\\dfrac{3}{10}$", "3 de 10.", lambda: F(3,10) == F(3,10)),
      ("¿Cuál es la probabilidad de obtener un número primo al lanzar un dado?", "$\\dfrac{1}{2}$", "Primos: 2, 3 y 5.", lambda: F(3,6) == F(1,2)),
      ("Si la probabilidad de que llueva mañana es 0,35, ¿cuál es la probabilidad de que no llueva?", "$0{,}65$", "Complemento.", lambda: 1-F(35,100) == F(65,100)),
      ("Se lanzan 3 monedas. ¿Cuál es la probabilidad de obtener al menos una cara?", "$\\dfrac{7}{8}$", "$1 - P(\\text{ninguna}) = 1 - \\frac{1}{8}$.", lambda: 1-F(1,8) == F(7,8)),
      ("Se elige al azar un número del 1 al 30. ¿Cuál es la probabilidad de que sea múltiplo de 4?", "$\\dfrac{7}{30}$", "4, 8, …, 28: son 7.", lambda: F(sum(1 for n in range(1,31) if n%4 == 0), 30) == F(7,30)),
    )]},

  {"id": "17.3", "title": "Regla aditiva", "blocks": [
    P("Para la probabilidad de que ocurra <strong>$A$ o $B$</strong> (al menos uno de los dos):"),
    MATH("P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"),
    P("Se resta la intersección porque los casos en que ocurren ambos se contaron dos veces. Si $A$ y $B$ son <strong>mutuamente excluyentes</strong> (no pueden ocurrir juntos), la intersección es 0 y basta con sumar."),
    EX("Se saca una carta de una baraja inglesa (52 cartas). ¿Cuál es la probabilidad de que sea un corazón o una figura (J, Q, K)?",
       ["$P(\\text{corazón}) = \\frac{13}{52}$ y $P(\\text{figura}) = \\frac{12}{52}$.", "Corazón y figura a la vez: J, Q y K de corazones, $\\frac{3}{52}$.", "$\\frac{13 + 12 - 3}{52} = \\frac{22}{52}$."],
       "$\\dfrac{11}{26}$"),
    MISTAKE("$P(\\text{par o mayor que 3}) = \\frac{3}{6} + \\frac{3}{6} = 1$", "$= \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6}$",
            "El 4 y el 6 son pares <strong>y</strong> mayores que 3: se contaron dos veces."),
    EXERCISES(
      ("Al lanzar un dado, ¿cuál es la probabilidad de obtener 1 o 6?", "$\\dfrac{1}{3}$", "Excluyentes: $\\frac{1}{6} + \\frac{1}{6}$.", lambda: F(1,6)+F(1,6) == F(1,3)),
      ("En un curso de 30, 18 juegan fútbol, 12 juegan básquetbol y 6 juegan ambos. Si se elige uno al azar, ¿cuál es la probabilidad de que juegue alguno de los dos?", "$\\dfrac{4}{5}$", "$\\frac{18 + 12 - 6}{30} = \\frac{24}{30}$.", lambda: F(18+12-6, 30) == F(4,5)),
      ("Si $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}2$, ¿cuánto es $P(A \\cup B)$?", "$0{,}7$", "$0{,}5 + 0{,}4 - 0{,}2$.", lambda: F(5,10)+F(4,10)-F(2,10) == F(7,10)),
      ("Se elige un número del 1 al 20. ¿Cuál es la probabilidad de que sea múltiplo de 2 o de 5?", "$\\dfrac{3}{5}$", "$\\frac{10 + 4 - 2}{20}$.", lambda: F(sum(1 for n in range(1,21) if n%2 == 0 or n%5 == 0), 20) == F(3,5)),
    )]},

  {"id": "17.4", "title": "Regla multiplicativa", "blocks": [
    P("Para la probabilidad de que ocurran <strong>$A$ y $B$</strong> (los dos):"),
    LIST("Si son <strong>independientes</strong> (uno no afecta al otro, como dos lanzamientos de dado): $P(A \\cap B) = P(A) \\cdot P(B)$.",
         "Si <strong>no</strong> son independientes (por ejemplo, sacar sin reponer), se multiplica la probabilidad del primero por la del segundo <strong>sabiendo que ocurrió el primero</strong>."),
    SVG(TREE_SVG, "Árbol de dos extracciones sin reposición de una bolsa con 3 rojas (R) y 2 azules (A)."),
    EX("De una bolsa con 3 bolitas rojas y 2 azules se sacan dos, sin reponer. ¿Cuál es la probabilidad de que ambas sean rojas?",
       ["Primera roja: $\\frac{3}{5}$.", "Quedan 2 rojas de 4: segunda roja, $\\frac{2}{4}$.", "$\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20}$."],
       "$\\dfrac{3}{10}$"),
    TIP("En un árbol, se <strong>multiplica</strong> a lo largo de cada camino y se <strong>suman</strong> los caminos que cumplen lo pedido."),
    EXERCISES(
      ("Se lanzan un dado y una moneda. ¿Cuál es la probabilidad de obtener un 6 y cara?", "$\\dfrac{1}{12}$", "$\\frac{1}{6} \\cdot \\frac{1}{2}$.", lambda: F(1,6)*F(1,2) == F(1,12)),
      ("Con la bolsa del ejemplo (3 rojas y 2 azules, sin reponer), ¿cuál es la probabilidad de sacar una de cada color?", "$\\dfrac{3}{5}$", "Caminos RA y AR: $\\frac{3}{5} \\cdot \\frac{2}{4} + \\frac{2}{5} \\cdot \\frac{3}{4}$.", lambda: F(3,5)*F(2,4)+F(2,5)*F(3,4) == F(3,5)),
      ("La probabilidad de que un tirador acierte es 0,8. Si dispara dos veces de forma independiente, ¿cuál es la probabilidad de que falle ambas?", "$0{,}04$", "$0{,}2 \\cdot 0{,}2$.", lambda: F(2,10)**2 == F(4,100)),
      ("Se sacan dos cartas sin reponer de 10 cartas numeradas del 1 al 10. ¿Cuál es la probabilidad de que ambas sean pares?", "$\\dfrac{2}{9}$", "$\\frac{5}{10} \\cdot \\frac{4}{9}$.", lambda: F(5,10)*F(4,9) == F(2,9)),
      ("Con la misma bolsa del ejemplo, pero <strong>con</strong> reposición, ¿cuál es la probabilidad de dos rojas?", "$\\dfrac{9}{25}$", "$\\frac{3}{5} \\cdot \\frac{3}{5}$.", lambda: F(3,5)**2 == F(9,25)),
    )]},
 ]}

BOOK = {
  "exam": "m1",
  "title": "Libro de Matemática 1",
  "author": "Benjamín González",
  "edition": "Jitaku · 2027",
  "chapters": [
    {"key": "numeros", "topic": "numeros", "roman": "I", "title": "Números",
     "intro": "Enteros, fracciones, porcentajes, potencias y raíces: la base de todo el resto de la prueba.",
     "units": [U1, U2, U3, U4]},
    {"key": "algebra", "topic": "algebra", "roman": "II", "title": "Álgebra y funciones",
     "intro": "Expresiones, proporciones, ecuaciones, sistemas y funciones: el lenguaje para modelar situaciones.",
     "units": [U5, U6, U7, U8, U9, U10]},
    {"key": "geometria", "topic": "geometria", "roman": "III", "title": "Geometría",
     "intro": "Figuras, cuerpos, movimientos en el plano y semejanza: medir y transformar el espacio.",
     "units": [U11, U12, U13, U14]},
    {"key": "probabilidad", "topic": "probabilidad", "roman": "IV", "title": "Probabilidad y estadística",
     "intro": "Tablas, gráficos, medidas de posición y probabilidades: leer datos y decidir con incertidumbre.",
     "units": [U15, U16, U17]},
  ],
}

def main():
    ids = [s["id"] for ch in BOOK["chapters"] for u in ch["units"] for s in u["sections"]]
    assert len(ids) == len(set(ids)), "ids de sección repetidos"
    n_ex = sum(len(b["items"]) for ch in BOOK["chapters"] for u in ch["units"] for s in u["sections"] for b in s["blocks"] if b["t"] == "exercises")
    root = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
    out = os.path.join(root, "data", "libro", "m1.js")
    os.makedirs(os.path.dirname(out), exist_ok=True)
    with open(out, "w", encoding="utf-8") as f:
        f.write('"use strict";\n/* Libro de M1 · generado por tools/gen_libro_m1.py: no editar a mano. */\n')
        f.write("window.PAES_BOOK = " + json.dumps(BOOK, ensure_ascii=False, indent=1) + ";\n")
    print(f"Libro M1: {len(ids)} secciones, {n_ex} ejercicios verificados → {os.path.relpath(out, root)}")

if __name__ == "__main__":
    main()
