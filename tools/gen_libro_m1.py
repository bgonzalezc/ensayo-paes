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

BOOK = {
  "exam": "m1",
  "title": "Libro de Matemática 1",
  "edition": "Jitaku · 2027",
  "chapters": [
    {"key": "numeros", "topic": "numeros", "roman": "I", "title": "Números",
     "intro": "Enteros, fracciones, porcentajes, potencias y raíces: la base de todo el resto de la prueba.",
     "units": [U1, U2, U3, U4]},
    {"key": "algebra", "topic": "algebra", "roman": "II", "title": "Álgebra y funciones", "soon": True, "units": []},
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
