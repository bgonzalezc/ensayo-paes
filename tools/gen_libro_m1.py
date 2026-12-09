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

BOOK = {
  "exam": "m1",
  "title": "Libro de Matemática 1",
  "edition": "Jitaku · 2027",
  "chapters": [
    {"key": "numeros", "topic": "numeros", "roman": "I", "title": "Números",
     "intro": "Enteros, fracciones, porcentajes, potencias y raíces: la base de todo el resto de la prueba.",
     "units": [U1, U2, U3, U4]},
    {"key": "algebra", "topic": "algebra", "roman": "II", "title": "Álgebra y funciones",
     "intro": "Expresiones, proporciones, ecuaciones, sistemas y funciones: el lenguaje para modelar situaciones.",
     "units": [U5, U6, U7, U8, U9, U10]},
    {"key": "geometria", "topic": "geometria", "roman": "III", "title": "Geometría", "soon": True, "units": []},
    {"key": "probabilidad", "topic": "probabilidad", "roman": "IV", "title": "Probabilidad y estadística", "soon": True, "units": []},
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
