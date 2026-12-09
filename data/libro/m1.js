"use strict";
/* Libro de M1 · generado por tools/gen_libro_m1.py: no editar a mano. */
window.PAES_BOOK = {
 "exam": "m1",
 "title": "Libro de Matemática 1",
 "edition": "Jitaku · 2027",
 "chapters": [
  {
   "key": "numeros",
   "topic": "numeros",
   "roman": "I",
   "title": "Números",
   "intro": "Enteros, fracciones, porcentajes, potencias y raíces: la base de todo el resto de la prueba.",
   "units": [
    {
     "n": 1,
     "title": "Números enteros",
     "skills": [
      "Enteros",
      "Operaciones y enteros",
      "Jerarquía de operaciones",
      "Múltiplos y divisores",
      "Enteros y raíces"
     ],
     "sections": [
      {
       "id": "1.1",
       "title": "Los conjuntos numéricos",
       "blocks": [
        {
         "t": "p",
         "text": "Antes de operar conviene saber con qué números estamos trabajando. Cada conjunto agranda al anterior para poder resolver algo que antes era imposible: restar más de lo que hay, repartir en partes, o medir la diagonal de un cuadrado."
        },
        {
         "t": "table",
         "head": [
          "Conjunto",
          "Qué contiene",
          "Ejemplos"
         ],
         "rows": [
          [
           "$\\mathbb{N}$ naturales",
           "Los que sirven para contar",
           "$1$, $2$, $3$, $40$"
          ],
          [
           "$\\mathbb{N}_0$ cardinales",
           "Los naturales y el cero",
           "$0$, $1$, $2$"
          ],
          [
           "$\\mathbb{Z}$ enteros",
           "Naturales, cero y negativos",
           "$-8$, $0$, $15$"
          ],
          [
           "$\\mathbb{Q}$ racionales",
           "Todo lo que se escribe como $\\frac{a}{b}$, con $a, b$ enteros y $b \\neq 0$",
           "$\\frac{3}{4}$, $-2$, $0{,}25$, $0{,}\\overline{3}$"
          ],
          [
           "$\\mathbb{Q}^*$ irracionales",
           "Decimales infinitos que no se repiten",
           "$\\sqrt{2}$, $\\pi$, $\\sqrt{7}$"
          ],
          [
           "$\\mathbb{R}$ reales",
           "Racionales e irracionales juntos",
           "Todos los anteriores"
          ]
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 440 250\" role=\"img\" aria-label=\"Los conjuntos numéricos: naturales dentro de enteros, dentro de racionales, dentro de reales; los irracionales aparte dentro de los reales\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><rect x=\"4\" y=\"4\" width=\"432\" height=\"242\" rx=\"18\" fill=\"#FFFDF7\" stroke=\"#1D3A9A\" stroke-width=\"1.5\"/><text x=\"20\" y=\"30\" font-size=\"17\" fill=\"#1D3A9A\" font-weight=\"bold\">ℝ reales</text><rect x=\"18\" y=\"42\" width=\"276\" height=\"190\" rx=\"14\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"32\" y=\"64\" font-size=\"15\" fill=\"#1D3A9A\" font-weight=\"bold\">ℚ racionales</text><text x=\"280\" y=\"64\" font-size=\"13\" fill=\"#46558F\" text-anchor=\"end\">½ · 0,3 · −2,5</text><rect x=\"32\" y=\"76\" width=\"248\" height=\"142\" rx=\"12\" fill=\"#FBF6EA\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"46\" y=\"98\" font-size=\"15\" fill=\"#1D3A9A\" font-weight=\"bold\">ℤ enteros</text><text x=\"266\" y=\"98\" font-size=\"13\" fill=\"#46558F\" text-anchor=\"end\">0 · −1 · −5</text><rect x=\"46\" y=\"110\" width=\"220\" height=\"94\" rx=\"10\" fill=\"#FFFDF7\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"60\" y=\"134\" font-size=\"15\" fill=\"#1D3A9A\" font-weight=\"bold\">ℕ naturales</text><text x=\"60\" y=\"168\" font-size=\"14\" fill=\"#46558F\">1 · 2 · 3 · 4 · …</text><line x1=\"300\" y1=\"42\" x2=\"300\" y2=\"232\" stroke=\"#1D3A9A\" stroke-width=\"1\" stroke-dasharray=\"4 4\"/><text x=\"368\" y=\"110\" font-size=\"15\" fill=\"#1D3A9A\" font-weight=\"bold\" text-anchor=\"middle\">irracionales</text><text x=\"368\" y=\"140\" font-size=\"14\" fill=\"#46558F\" text-anchor=\"middle\">√2 · π · √5</text></svg>",
         "caption": "Cada conjunto queda dentro del siguiente: $\\mathbb{N} \\subset \\mathbb{Z} \\subset \\mathbb{Q} \\subset \\mathbb{R}$."
        },
        {
         "t": "note",
         "text": "El cero es entero, pero no es positivo ni negativo. Y todo entero es racional: $-6 = \\frac{-6}{1}$."
        },
        {
         "t": "example",
         "statement": "¿En qué conjunto más pequeño está $\\dfrac{-18}{6}$?",
         "steps": [
          "Primero simplificamos: $\\dfrac{-18}{6} = -3$.",
          "$-3$ no es natural (es negativo), pero sí es entero."
         ],
         "answer": "$\\mathbb{Z}$, los enteros"
        },
        {
         "t": "mistake",
         "wrong": "$\\sqrt{16}$ es irracional porque tiene raíz.",
         "right": "$\\sqrt{16} = 4$, que es natural.",
         "why": "Una raíz es irracional solo si no da un resultado exacto: $\\sqrt{16}$ es natural, pero $\\sqrt{15}$ es irracional."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿$-9$ es un número natural?",
           "a": "No. Es entero negativo.",
           "sol": "Los naturales empiezan en 1."
          },
          {
           "q": "¿$0{,}75$ es racional?",
           "a": "Sí: $0{,}75 = \\frac{3}{4}$.",
           "sol": "Todo decimal finito se escribe como fracción."
          },
          {
           "q": "¿$\\sqrt{49}$ es irracional?",
           "a": "No: $\\sqrt{49} = 7$.",
           "sol": "La raíz es exacta."
          },
          {
           "q": "¿$\\sqrt{10}$ es racional?",
           "a": "No, es irracional.",
           "sol": "10 no es un cuadrado perfecto: $3^2 = 9$ y $4^2 = 16$."
          },
          {
           "q": "¿En qué conjunto más pequeño está $\\dfrac{20}{5}$?",
           "a": "$\\mathbb{N}$, porque $\\frac{20}{5} = 4$.",
           "sol": "Simplifica antes de clasificar."
          }
         ]
        }
       ]
      },
      {
       "id": "1.2",
       "title": "Valor absoluto y orden",
       "blocks": [
        {
         "t": "def",
         "title": "Valor absoluto",
         "text": "El valor absoluto de un número es su <strong>distancia al cero</strong> en la recta numérica. Por eso nunca es negativo. Se escribe entre barras: $|-5| = 5$ y $|5| = 5$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 520 86\" role=\"img\" aria-label=\"Recta numérica\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"8\" y1=\"46\" x2=\"512\" y2=\"46\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><path d=\"M14 41 8 46 14 51M506 41 512 46 506 51\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><line x1=\"30.0\" y1=\"40\" x2=\"30.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"30.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">-5</text><line x1=\"76.0\" y1=\"40\" x2=\"76.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"76.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">-4</text><line x1=\"122.0\" y1=\"40\" x2=\"122.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"122.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">-3</text><line x1=\"168.0\" y1=\"40\" x2=\"168.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"168.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">-2</text><line x1=\"214.0\" y1=\"40\" x2=\"214.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"214.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">-1</text><line x1=\"260.0\" y1=\"40\" x2=\"260.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"260.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">0</text><line x1=\"306.0\" y1=\"40\" x2=\"306.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"306.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">1</text><line x1=\"352.0\" y1=\"40\" x2=\"352.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"352.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">2</text><line x1=\"398.0\" y1=\"40\" x2=\"398.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"398.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">3</text><line x1=\"444.0\" y1=\"40\" x2=\"444.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"444.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">4</text><line x1=\"490.0\" y1=\"40\" x2=\"490.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"490.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">5</text><path d=\"M30.0 34 Q145.0 4 260.0 34\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"145.0\" y=\"16\" text-anchor=\"middle\" font-size=\"14\" fill=\"#A8322A\" font-family=\"serif\">|−5| = 5</text></svg>",
         "caption": "$-5$ está a 5 pasos del cero."
        },
        {
         "t": "p",
         "text": "En la recta, un número es <strong>mayor</strong> mientras más a la derecha esté. Con los negativos esto se siente al revés: $-2$ es mayor que $-9$, porque está más cerca del cero (deber 2 es mejor que deber 9)."
        },
        {
         "t": "list",
         "items": [
          "Entre dos negativos, es mayor el que tiene <strong>menor</strong> valor absoluto: $-3 > -7$.",
          "Cualquier positivo es mayor que cualquier negativo.",
          "$|a - b|$ es la distancia entre $a$ y $b$: $|2 - (-4)| = 6$."
         ]
        },
        {
         "t": "example",
         "statement": "Ordena de menor a mayor: $-6,\\ 2,\\ -|{-3}|,\\ 0,\\ |{-4}|$.",
         "steps": [
          "Calculamos los valores absolutos: $-|{-3}| = -3$ y $|{-4}| = 4$.",
          "Quedan $-6,\\ 2,\\ -3,\\ 0,\\ 4$.",
          "Los ordenamos de izquierda a derecha en la recta."
         ],
         "answer": "$-6 < -3 < 0 < 2 < 4$"
        },
        {
         "t": "mistake",
         "wrong": "$-|{-8}| = 8$",
         "right": "$-|{-8}| = -8$",
         "why": "Primero se resuelve lo que está dentro de las barras ($|{-8}| = 8$) y después se aplica el signo de afuera."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$|{-23}| =$",
           "a": "$23$",
           "sol": "Distancia de $-23$ al cero."
          },
          {
           "q": "$-|{-11}| =$",
           "a": "$-11$",
           "sol": "$|{-11}| = 11$; luego el signo menos de afuera."
          },
          {
           "q": "$|4 - 13| =$",
           "a": "$9$",
           "sol": "$4 - 13 = -9$ y $|{-9}| = 9$."
          },
          {
           "q": "¿Cuál es mayor: $-15$ o $-8$?",
           "a": "$-8$",
           "sol": "Está más cerca del cero."
          },
          {
           "q": "Ordena de menor a mayor: $-1,\\ -|{-7}|,\\ |{-2}|,\\ -4$.",
           "a": "$-7 < -4 < -1 < 2$",
           "sol": "$-|{-7}| = -7$ y $|{-2}| = 2$."
          },
          {
           "q": "¿Qué distancia hay entre $-6$ y $9$?",
           "a": "$15$",
           "sol": "$|9 - (-6)| = |15| = 15$."
          }
         ]
        }
       ]
      },
      {
       "id": "1.3",
       "title": "Operaciones y jerarquía",
       "blocks": [
        {
         "t": "p",
         "text": "Sumar y restar enteros es moverse por la recta: sumar un positivo es avanzar a la derecha, sumar un negativo es retroceder. Restar es sumar el opuesto: $7 - (-3) = 7 + 3$."
        },
        {
         "t": "table",
         "head": [
          "Multiplicar o dividir",
          "Resultado"
         ],
         "rows": [
          [
           "Signos iguales: $(+)(+)$ o $(-)(-)$",
           "Positivo: $(-4)(-5) = 20$"
          ],
          [
           "Signos distintos: $(+)(-)$ o $(-)(+)$",
           "Negativo: $24 : (-6) = -4$"
          ]
         ]
        },
        {
         "t": "def",
         "title": "Orden de las operaciones",
         "text": "Cuando hay varias operaciones, se resuelven en este orden:<ol><li>Paréntesis, de adentro hacia afuera.</li><li>Potencias y raíces.</li><li>Multiplicaciones y divisiones, de izquierda a derecha.</li><li>Sumas y restas, de izquierda a derecha.</li></ol>"
        },
        {
         "t": "example",
         "statement": "Calcula $-3 + 4 \\cdot (-2)^2 - 10 : (-5)$.",
         "steps": [
          "Potencia: $(-2)^2 = 4$.",
          "Multiplicación y división: $4 \\cdot 4 = 16$ y $10 : (-5) = -2$.",
          "Queda $-3 + 16 - (-2) = -3 + 16 + 2$."
         ],
         "answer": "$15$"
        },
        {
         "t": "mistake",
         "wrong": "$-3^2 = 9$",
         "right": "$-3^2 = -9$, pero $(-3)^2 = 9$",
         "why": "Sin paréntesis, el exponente afecta solo al 3; el signo menos se aplica después."
        },
        {
         "t": "tip",
         "text": "Un número par de factores negativos da un producto positivo; uno impar, negativo. Así puedes saber el signo antes de calcular."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$-7 + 12 - (-5) =$",
           "a": "$10$",
           "sol": "$-7 + 12 + 5 = 10$."
          },
          {
           "q": "$(-4) \\cdot 3 \\cdot (-2) =$",
           "a": "$24$",
           "sol": "Dos factores negativos: el producto es positivo."
          },
          {
           "q": "$18 : (-3) + 2 \\cdot (-5) =$",
           "a": "$-16$",
           "sol": "$-6 + (-10) = -16$."
          },
          {
           "q": "$-2^4 + (-2)^3 =$",
           "a": "$-24$",
           "sol": "$-16 + (-8) = -24$."
          },
          {
           "q": "$5 - 3 \\cdot [4 - (6 - 9)] =$",
           "a": "$-16$",
           "sol": "$6 - 9 = -3$; $4 - (-3) = 7$; $5 - 21 = -16$."
          },
          {
           "q": "En la mañana hacía $-6^\\circ\\text{C}$; subió $11$ grados y en la noche bajó $8$. ¿Qué temperatura hizo en la noche?",
           "a": "$-3^\\circ\\text{C}$",
           "sol": "$-6 + 11 - 8 = -3$."
          }
         ]
        }
       ]
      },
      {
       "id": "1.4",
       "title": "Múltiplos, divisores, MCM y MCD",
       "blocks": [
        {
         "t": "p",
         "text": "Un número es <strong>múltiplo</strong> de otro si lo contiene una cantidad exacta de veces: 36 es múltiplo de 9. Dicho al revés, 9 es <strong>divisor</strong> de 36. Un número <strong>primo</strong> tiene exactamente dos divisores, el 1 y él mismo: $2, 3, 5, 7, 11, 13, \\dots$"
        },
        {
         "t": "table",
         "head": [
          "Divisible por",
          "Se reconoce si…",
          "Ejemplo"
         ],
         "rows": [
          [
           "2",
           "termina en cifra par",
           "$348$"
          ],
          [
           "3",
           "la suma de sus cifras es múltiplo de 3",
           "$411$: $4+1+1 = 6$"
          ],
          [
           "5",
           "termina en 0 o 5",
           "$1.235$"
          ],
          [
           "9",
           "la suma de sus cifras es múltiplo de 9",
           "$576$: $5+7+6 = 18$"
          ]
         ]
        },
        {
         "t": "def",
         "title": "MCM y MCD",
         "text": "<strong>Mínimo común múltiplo (MCM):</strong> el menor número que es múltiplo de todos. <strong>Máximo común divisor (MCD):</strong> el mayor número que divide a todos. Con la descomposición en primos: el MCM usa todos los factores con su mayor exponente; el MCD, solo los comunes con su menor exponente."
        },
        {
         "t": "example",
         "statement": "Calcula el MCM y el MCD de 24 y 90.",
         "steps": [
          "Descomponemos: $24 = 2^3 \\cdot 3$ y $90 = 2 \\cdot 3^2 \\cdot 5$.",
          "MCM: todos los factores, con el mayor exponente: $2^3 \\cdot 3^2 \\cdot 5 = 360$.",
          "MCD: solo los comunes, con el menor exponente: $2 \\cdot 3 = 6$."
         ],
         "answer": "MCM $= 360$ y MCD $= 6$"
        },
        {
         "t": "tip",
         "text": "¿Cuál uso? Si algo <strong>vuelve a coincidir</strong> (buses, alarmas, turnos), es MCM. Si hay que <strong>repartir o cortar en partes iguales lo más grandes posible</strong>, es MCD."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "MCM de 12 y 18",
           "a": "$36$",
           "sol": "$12 = 2^2 \\cdot 3$, $18 = 2 \\cdot 3^2$; MCM $= 2^2 \\cdot 3^2$."
          },
          {
           "q": "MCD de 48 y 60",
           "a": "$12$",
           "sol": "$48 = 2^4 \\cdot 3$, $60 = 2^2 \\cdot 3 \\cdot 5$; MCD $= 2^2 \\cdot 3$."
          },
          {
           "q": "Descompón 360 en factores primos.",
           "a": "$2^3 \\cdot 3^2 \\cdot 5$",
           "sol": "$360 = 8 \\cdot 45 = 2^3 \\cdot 3^2 \\cdot 5$."
          },
          {
           "q": "Un bus pasa cada 15 minutos y otro cada 20. Si salen juntos a las 8:00, ¿a qué hora vuelven a coincidir?",
           "a": "A las 9:00",
           "sol": "MCM$(15, 20) = 60$ minutos."
          },
          {
           "q": "Se cortan dos cintas de 84 cm y 126 cm en trozos iguales, lo más largos posible y sin que sobre. ¿Cuánto mide cada trozo y cuántos salen?",
           "a": "42 cm; salen 5 trozos",
           "sol": "MCD$(84, 126) = 42$; $84 : 42 + 126 : 42 = 2 + 3$."
          },
          {
           "q": "¿2.457 es divisible por 9?",
           "a": "Sí",
           "sol": "$2 + 4 + 5 + 7 = 18$, que es múltiplo de 9."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "Números racionales",
     "skills": [
      "Fracciones",
      "Fracciones y decimales",
      "Operaciones con fracciones",
      "Orden de racionales",
      "Fracciones en contexto"
     ],
     "sections": [
      {
       "id": "2.1",
       "title": "Fracciones equivalentes",
       "blocks": [
        {
         "t": "def",
         "title": "Número racional",
         "text": "Es todo número que se puede escribir como $\\dfrac{a}{b}$, con $a$ y $b$ enteros y $b \\neq 0$. El de arriba es el <strong>numerador</strong> y el de abajo, el <strong>denominador</strong>."
        },
        {
         "t": "p",
         "text": "Dos fracciones son <strong>equivalentes</strong> si representan la misma cantidad. Se obtienen multiplicando (amplificar) o dividiendo (simplificar) numerador y denominador por el mismo número."
        },
        {
         "t": "math",
         "lines": [
          "\\frac{2}{3} = \\frac{2 \\cdot 4}{3 \\cdot 4} = \\frac{8}{12} \\qquad \\frac{30}{45} = \\frac{30 : 15}{45 : 15} = \\frac{2}{3}"
         ]
        },
        {
         "t": "p",
         "text": "Una fracción mayor que 1 se puede escribir como <strong>número mixto</strong>: $\\frac{11}{4} = 2\\frac{3}{4}$, porque 11 dividido en 4 da 2 y sobran 3."
        },
        {
         "t": "example",
         "statement": "Escribe $3\\frac{2}{5}$ como fracción.",
         "steps": [
          "Multiplicamos el entero por el denominador: $3 \\cdot 5 = 15$.",
          "Sumamos el numerador: $15 + 2 = 17$.",
          "Mantenemos el denominador."
         ],
         "answer": "$\\dfrac{17}{5}$"
        },
        {
         "t": "tip",
         "text": "Para simplificar de una vez, divide numerador y denominador por su MCD."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Simplifica $\\dfrac{42}{56}$.",
           "a": "$\\dfrac{3}{4}$",
           "sol": "MCD$(42, 56) = 14$."
          },
          {
           "q": "Escribe $2\\frac{3}{5}$ como fracción.",
           "a": "$\\dfrac{13}{5}$",
           "sol": "$2 \\cdot 5 + 3 = 13$."
          },
          {
           "q": "Escribe $\\dfrac{23}{6}$ como número mixto.",
           "a": "$3\\frac{5}{6}$",
           "sol": "$23 = 3 \\cdot 6 + 5$."
          },
          {
           "q": "Si $\\dfrac{3}{5} = \\dfrac{x}{35}$, ¿cuánto vale $x$?",
           "a": "$x = 21$",
           "sol": "De 5 a 35 se multiplica por 7: $3 \\cdot 7 = 21$."
          },
          {
           "q": "¿Son equivalentes $\\dfrac{9}{12}$ y $\\dfrac{15}{20}$?",
           "a": "Sí, ambas son $\\dfrac{3}{4}$.",
           "sol": "Productos cruzados: $9 \\cdot 20 = 180 = 12 \\cdot 15$."
          }
         ]
        }
       ]
      },
      {
       "id": "2.2",
       "title": "Comparar y ordenar racionales",
       "blocks": [
        {
         "t": "p",
         "text": "Para saber cuál de dos fracciones es mayor tienes tres caminos. Elige el que te dé menos trabajo:"
        },
        {
         "t": "list",
         "items": [
          "<strong>Igual denominador:</strong> es mayor la de mayor numerador.",
          "<strong>Productos cruzados:</strong> $\\frac{a}{b} > \\frac{c}{d}$ si $a \\cdot d > b \\cdot c$ (con denominadores positivos).",
          "<strong>Pasar a decimal:</strong> útil cuando hay que ordenar varias o mezclar fracciones con decimales."
         ]
        },
        {
         "t": "example",
         "statement": "¿Cuál es mayor: $\\dfrac{5}{8}$ o $\\dfrac{3}{5}$?",
         "steps": [
          "Productos cruzados: $5 \\cdot 5 = 25$ y $8 \\cdot 3 = 24$.",
          "Como $25 > 24$, la primera es mayor."
         ],
         "answer": "$\\dfrac{5}{8} > \\dfrac{3}{5}$"
        },
        {
         "t": "note",
         "text": "Entre dos racionales distintos siempre hay otro. Una forma rápida de encontrarlo es su promedio: entre $\\frac{1}{3}$ y $\\frac{1}{2}$ está $\\frac{1}{2}\\left(\\frac{1}{3} + \\frac{1}{2}\\right) = \\frac{5}{12}$."
        },
        {
         "t": "mistake",
         "wrong": "$-\\frac{3}{4} > -\\frac{2}{3}$ porque $\\frac{3}{4} > \\frac{2}{3}$",
         "right": "$-\\frac{3}{4} < -\\frac{2}{3}$",
         "why": "Con negativos el orden se invierte: el de mayor valor absoluto queda más a la izquierda."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es mayor: $\\dfrac{7}{9}$ o $\\dfrac{4}{5}$?",
           "a": "$\\dfrac{4}{5}$",
           "sol": "$7 \\cdot 5 = 35 < 9 \\cdot 4 = 36$."
          },
          {
           "q": "Ordena de menor a mayor: $\\dfrac{2}{3},\\ 0{,}6,\\ \\dfrac{5}{7}$.",
           "a": "$0{,}6 < \\dfrac{2}{3} < \\dfrac{5}{7}$",
           "sol": "En decimal: $0{,}6$; $0{,}66\\ldots$; $0{,}71\\ldots$"
          },
          {
           "q": "Escribe un número entre $\\dfrac{1}{4}$ y $\\dfrac{1}{3}$.",
           "a": "Por ejemplo, $\\dfrac{7}{24}$",
           "sol": "Promedio: $\\frac{1}{2}\\left(\\frac{6}{24} + \\frac{8}{24}\\right) = \\frac{7}{24}$."
          },
          {
           "q": "¿Cuál es menor: $-\\dfrac{5}{6}$ o $-\\dfrac{4}{5}$?",
           "a": "$-\\dfrac{5}{6}$",
           "sol": "$\\frac{5}{6} > \\frac{4}{5}$, así que su opuesto es menor."
          },
          {
           "q": "Ordena de mayor a menor: $\\dfrac{3}{8},\\ \\dfrac{1}{2},\\ \\dfrac{5}{16}$.",
           "a": "$\\dfrac{1}{2} > \\dfrac{3}{8} > \\dfrac{5}{16}$",
           "sol": "Con denominador 16: $8,\\ 6,\\ 5$."
          }
         ]
        }
       ]
      },
      {
       "id": "2.3",
       "title": "Operaciones con fracciones",
       "blocks": [
        {
         "t": "math",
         "lines": [
          "\\frac{a}{b} \\pm \\frac{c}{d} = \\frac{a \\cdot d \\pm b \\cdot c}{b \\cdot d}",
          "\\frac{a}{b} \\cdot \\frac{c}{d} = \\frac{a \\cdot c}{b \\cdot d} \\qquad \\frac{a}{b} : \\frac{c}{d} = \\frac{a}{b} \\cdot \\frac{d}{c}"
         ]
        },
        {
         "t": "p",
         "text": "Para sumar o restar, lo más cómodo es usar como denominador el <strong>MCM</strong> de los denominadores. Para multiplicar, conviene simplificar en cruz <em>antes</em> de multiplicar: los números quedan más chicos."
        },
        {
         "t": "example",
         "statement": "Calcula $\\dfrac{3}{4} + \\dfrac{5}{6}$.",
         "steps": [
          "MCM$(4, 6) = 12$.",
          "Amplificamos: $\\frac{3}{4} = \\frac{9}{12}$ y $\\frac{5}{6} = \\frac{10}{12}$.",
          "Sumamos los numeradores: $9 + 10 = 19$."
         ],
         "answer": "$\\dfrac{19}{12}$"
        },
        {
         "t": "example",
         "statement": "Calcula $\\dfrac{9}{10} : \\dfrac{3}{5}$.",
         "steps": [
          "Dividir es multiplicar por el inverso: $\\frac{9}{10} \\cdot \\frac{5}{3}$.",
          "Simplificamos en cruz: 9 con 3 (queda 3 y 1) y 5 con 10 (queda 1 y 2).",
          "$\\frac{3}{2} \\cdot \\frac{1}{1}$."
         ],
         "answer": "$\\dfrac{3}{2}$"
        },
        {
         "t": "mistake",
         "wrong": "$\\frac{1}{2} + \\frac{1}{3} = \\frac{2}{5}$",
         "right": "$\\frac{1}{2} + \\frac{1}{3} = \\frac{3}{6} + \\frac{2}{6} = \\frac{5}{6}$",
         "why": "Los denominadores no se suman: primero hay que igualarlos."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\dfrac{2}{3} - \\dfrac{7}{9} =$",
           "a": "$-\\dfrac{1}{9}$",
           "sol": "$\\frac{6}{9} - \\frac{7}{9}$."
          },
          {
           "q": "$\\dfrac{4}{5} \\cdot \\dfrac{15}{8} =$",
           "a": "$\\dfrac{3}{2}$",
           "sol": "Simplifica 4 con 8 y 15 con 5."
          },
          {
           "q": "$\\dfrac{7}{12} + \\dfrac{5}{8} =$",
           "a": "$\\dfrac{29}{24}$",
           "sol": "MCM$(12, 8) = 24$: $\\frac{14}{24} + \\frac{15}{24}$."
          },
          {
           "q": "$1 - \\dfrac{2}{3} \\cdot \\left(\\dfrac{3}{4} + \\dfrac{1}{2}\\right) =$",
           "a": "$\\dfrac{1}{6}$",
           "sol": "Paréntesis: $\\frac{5}{4}$; luego $\\frac{2}{3} \\cdot \\frac{5}{4} = \\frac{5}{6}$; $1 - \\frac{5}{6}$."
          },
          {
           "q": "$\\left(-\\dfrac{3}{4}\\right) : \\dfrac{9}{8} =$",
           "a": "$-\\dfrac{2}{3}$",
           "sol": "$-\\frac{3}{4} \\cdot \\frac{8}{9}$."
          },
          {
           "q": "$2\\frac{1}{2} - 1\\frac{2}{3} =$",
           "a": "$\\dfrac{5}{6}$",
           "sol": "$\\frac{5}{2} - \\frac{5}{3} = \\frac{15}{6} - \\frac{10}{6}$."
          }
         ]
        }
       ]
      },
      {
       "id": "2.4",
       "title": "Decimales y fracciones",
       "blocks": [
        {
         "t": "p",
         "text": "Todo racional tiene una escritura decimal que es <strong>finita</strong> ($0{,}375$) o <strong>periódica</strong> ($0{,}\\overline{36}$, donde el 36 se repite para siempre). Para volver a fracción hay tres casos:"
        },
        {
         "t": "table",
         "head": [
          "Tipo",
          "Regla",
          "Ejemplo"
         ],
         "rows": [
          [
           "Finito",
           "Sin coma, sobre 1 seguido de tantos ceros como decimales",
           "$0{,}35 = \\frac{35}{100} = \\frac{7}{20}$"
          ],
          [
           "Periódico puro",
           "El periodo, sobre tantos 9 como cifras tenga",
           "$0{,}\\overline{18} = \\frac{18}{99} = \\frac{2}{11}$"
          ],
          [
           "Semiperiódico",
           "Todo sin coma menos la parte que no se repite, sobre tantos 9 como cifras del periodo y tantos 0 como cifras del anteperiodo",
           "$0{,}1\\overline{6} = \\frac{16 - 1}{90} = \\frac{1}{6}$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Escribe $1{,}2\\overline{3}$ como fracción.",
         "steps": [
          "Sin coma es 123 y la parte que no se repite es 12.",
          "Periodo de 1 cifra (un 9) y anteperiodo de 1 cifra (un 0): denominador 90.",
          "$\\frac{123 - 12}{90} = \\frac{111}{90}$, que se simplifica por 3."
         ],
         "answer": "$\\dfrac{37}{30}$"
        },
        {
         "t": "note",
         "text": "$0{,}\\overline{9} = 1$. No es un truco: $\\frac{9}{9} = 1$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Escribe $0{,}45$ como fracción irreducible.",
           "a": "$\\dfrac{9}{20}$",
           "sol": "$\\frac{45}{100}$ simplificado por 5."
          },
          {
           "q": "Escribe $0{,}\\overline{6}$ como fracción.",
           "a": "$\\dfrac{2}{3}$",
           "sol": "$\\frac{6}{9} = \\frac{2}{3}$."
          },
          {
           "q": "Escribe $0{,}\\overline{27}$ como fracción.",
           "a": "$\\dfrac{3}{11}$",
           "sol": "$\\frac{27}{99}$ simplificado por 9."
          },
          {
           "q": "Escribe $0{,}8\\overline{3}$ como fracción.",
           "a": "$\\dfrac{5}{6}$",
           "sol": "$\\frac{83 - 8}{90} = \\frac{75}{90}$."
          },
          {
           "q": "Calcula $0{,}\\overline{3} + 0{,}5$.",
           "a": "$\\dfrac{5}{6}$",
           "sol": "$\\frac{1}{3} + \\frac{1}{2}$."
          }
         ]
        }
       ]
      },
      {
       "id": "2.5",
       "title": "Problemas con fracciones",
       "blocks": [
        {
         "t": "p",
         "text": "En los problemas, una fracción casi siempre actúa sobre una cantidad. La palabra <strong>«de»</strong> se traduce como multiplicar: $\\frac{2}{5}$ de 45 es $\\frac{2}{5} \\cdot 45 = 18$."
        },
        {
         "t": "list",
         "items": [
          "<strong>Parte de un total:</strong> multiplica la fracción por el total.",
          "<strong>Total a partir de una parte:</strong> divide la parte por la fracción. Si $\\frac{3}{8}$ del total son 24, el total es $24 : \\frac{3}{8} = 64$.",
          "<strong>«Del resto» o «de lo que queda»:</strong> la segunda fracción se aplica a lo que sobró, no al total."
         ]
        },
        {
         "t": "example",
         "statement": "Pedro lee $\\frac{1}{4}$ de un libro el lunes y $\\frac{2}{3}$ de lo que le quedaba el martes. Si aún le faltan 50 páginas, ¿cuántas tiene el libro?",
         "steps": [
          "Después del lunes queda $\\frac{3}{4}$ del libro.",
          "El martes lee $\\frac{2}{3} \\cdot \\frac{3}{4} = \\frac{1}{2}$ del libro.",
          "Falta $1 - \\frac{1}{4} - \\frac{1}{2} = \\frac{1}{4}$ del libro, que son 50 páginas.",
          "Total: $50 : \\frac{1}{4} = 200$."
         ],
         "answer": "200 páginas"
        },
        {
         "t": "tip",
         "text": "Si te pierdes, dibuja una barra y divídela en partes iguales. Las fracciones «del resto» se ven solas."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuánto es $\\dfrac{3}{7}$ de 98?",
           "a": "$42$",
           "sol": "$98 : 7 \\cdot 3$."
          },
          {
           "q": "Los $\\dfrac{5}{6}$ de un número son 40. ¿Cuál es el número?",
           "a": "$48$",
           "sol": "$40 : \\frac{5}{6} = 40 \\cdot \\frac{6}{5}$."
          },
          {
           "q": "Una botella tiene $\\dfrac{3}{4}$ de litro. ¿Cuántos vasos de $\\dfrac{1}{8}$ de litro se llenan?",
           "a": "6 vasos",
           "sol": "$\\frac{3}{4} : \\frac{1}{8} = 6$."
          },
          {
           "q": "En un curso, $\\dfrac{3}{5}$ son mujeres y $\\dfrac{1}{3}$ de ellas usa lentes. ¿Qué fracción del curso son mujeres con lentes?",
           "a": "$\\dfrac{1}{5}$",
           "sol": "$\\frac{1}{3} \\cdot \\frac{3}{5}$."
          },
          {
           "q": "Sofía gasta $\\dfrac{2}{5}$ de su mesada en transporte y $\\dfrac{1}{2}$ del resto en comida. Le quedan $\\$9.000$. ¿Cuánto es su mesada?",
           "a": "$\\$30.000$",
           "sol": "Queda $\\frac{1}{2} \\cdot \\frac{3}{5} = \\frac{3}{10}$ de la mesada."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "Porcentaje",
     "skills": [
      "Porcentajes",
      "Variaciones porcentuales",
      "Interés compuesto"
     ],
     "sections": [
      {
       "id": "3.1",
       "title": "Concepto y cálculo",
       "blocks": [
        {
         "t": "def",
         "title": "Porcentaje",
         "text": "El $p\\,\\%$ de una cantidad es la parte que le corresponde si la cantidad se divide en 100 partes iguales y se toman $p$. Es decir, $p\\,\\% = \\dfrac{p}{100}$."
        },
        {
         "t": "math",
         "lines": [
          "p\\,\\%\\ \\text{de}\\ N = \\frac{p}{100} \\cdot N",
          "A\\ \\text{es el}\\ \\left(\\frac{A}{B} \\cdot 100\\right)\\%\\ \\text{de}\\ B"
         ]
        },
        {
         "t": "table",
         "head": [
          "Porcentaje",
          "Fracción",
          "Atajo"
         ],
         "rows": [
          [
           "$50\\,\\%$",
           "$\\frac{1}{2}$",
           "la mitad"
          ],
          [
           "$25\\,\\%$",
           "$\\frac{1}{4}$",
           "la mitad de la mitad"
          ],
          [
           "$20\\,\\%$",
           "$\\frac{1}{5}$",
           "dividir por 5"
          ],
          [
           "$10\\,\\%$",
           "$\\frac{1}{10}$",
           "correr la coma un lugar"
          ],
          [
           "$12{,}5\\,\\%$",
           "$\\frac{1}{8}$",
           "dividir por 8"
          ],
          [
           "$75\\,\\%$",
           "$\\frac{3}{4}$",
           "el total menos un cuarto"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "El $30\\,\\%$ de un número es 54. ¿Cuál es el número?",
         "steps": [
          "Planteamos $\\frac{30}{100} \\cdot x = 54$.",
          "Despejamos: $x = 54 \\cdot \\frac{100}{30}$."
         ],
         "answer": "$180$"
        },
        {
         "t": "tip",
         "text": "Para el 15 %, calcula el 10 % y súmale la mitad de eso: el 15 % de 240 es $24 + 12 = 36$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuánto es el $15\\,\\%$ de 240?",
           "a": "$36$",
           "sol": "$0{,}15 \\cdot 240$."
          },
          {
           "q": "¿Qué porcentaje es 18 de 72?",
           "a": "$25\\,\\%$",
           "sol": "$\\frac{18}{72} = \\frac{1}{4}$."
          },
          {
           "q": "¿Cuánto es el $0{,}4\\,\\%$ de 2.500?",
           "a": "$10$",
           "sol": "$\\frac{0{,}4}{100} \\cdot 2.500$."
          },
          {
           "q": "¿Cuánto es el $120\\,\\%$ de 85?",
           "a": "$102$",
           "sol": "$1{,}2 \\cdot 85$."
          },
          {
           "q": "En un curso de 40 estudiantes, 14 llegaron en bus. ¿Qué porcentaje es?",
           "a": "$35\\,\\%$",
           "sol": "$\\frac{14}{40} \\cdot 100$."
          },
          {
           "q": "El $8\\,\\%$ de un número es 6. ¿Cuál es el número?",
           "a": "$75$",
           "sol": "$6 \\cdot \\frac{100}{8}$."
          }
         ]
        }
       ]
      },
      {
       "id": "3.2",
       "title": "Aumentos y descuentos",
       "blocks": [
        {
         "t": "p",
         "text": "En vez de calcular el porcentaje y después sumarlo o restarlo, multiplica directamente por un <strong>factor</strong>:"
        },
        {
         "t": "math",
         "lines": [
          "\\text{Aumentar un}\\ p\\,\\%: \\quad N \\cdot \\left(1 + \\frac{p}{100}\\right)",
          "\\text{Descontar un}\\ p\\,\\%: \\quad N \\cdot \\left(1 - \\frac{p}{100}\\right)"
         ]
        },
        {
         "t": "example",
         "statement": "Una zapatilla cuesta $\\$24.000$ y tiene un $15\\,\\%$ de descuento. ¿Cuánto se paga?",
         "steps": [
          "Si se descuenta el 15 %, se paga el 85 %: el factor es $0{,}85$.",
          "$24.000 \\cdot 0{,}85$."
         ],
         "answer": "$\\$20.400$"
        },
        {
         "t": "example",
         "statement": "Después de un aumento del $20\\,\\%$, un producto cuesta $\\$18.000$. ¿Cuánto costaba antes?",
         "steps": [
          "Precio antiguo por $1{,}2$ da el precio nuevo: $x \\cdot 1{,}2 = 18.000$.",
          "$x = 18.000 : 1{,}2$."
         ],
         "answer": "$\\$15.000$"
        },
        {
         "t": "mistake",
         "wrong": "Si subió 20 %, para volver al precio original hay que bajarlo 20 %.",
         "right": "Hay que bajarlo cerca de un $16{,}7\\,\\%$.",
         "why": "El descuento se aplica sobre un precio mayor: $1{,}2 \\cdot 0{,}8 = 0{,}96$, no 1."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un arriendo de $\\$350.000$ sube un $6\\,\\%$. ¿Cuál es el nuevo valor?",
           "a": "$\\$371.000$",
           "sol": "$350.000 \\cdot 1{,}06$."
          },
          {
           "q": "Un televisor de $\\$260.000$ tiene un $35\\,\\%$ de descuento. ¿Cuánto se paga?",
           "a": "$\\$169.000$",
           "sol": "$260.000 \\cdot 0{,}65$."
          },
          {
           "q": "Con IVA ($19\\,\\%$ incluido) un producto cuesta $\\$47.600$. ¿Cuál es su precio sin IVA?",
           "a": "$\\$40.000$",
           "sol": "$47.600 : 1{,}19$."
          },
          {
           "q": "Con un $25\\,\\%$ de descuento se pagaron $\\$27.000$. ¿Cuál era el precio original?",
           "a": "$\\$36.000$",
           "sol": "$27.000 : 0{,}75$."
          },
          {
           "q": "Un sueldo pasa de $\\$500.000$ a $\\$540.000$. ¿En qué porcentaje aumentó?",
           "a": "$8\\,\\%$",
           "sol": "Aumento $= 40.000$; $\\frac{40.000}{500.000} \\cdot 100$."
          }
         ]
        }
       ]
      },
      {
       "id": "3.3",
       "title": "Variaciones sucesivas",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando hay varios aumentos o descuentos seguidos, cada uno se aplica sobre el resultado del anterior. Por eso <strong>los factores se multiplican</strong>, no se suman los porcentajes."
        },
        {
         "t": "math",
         "lines": [
          "\\text{Variación porcentual} = \\frac{\\text{final} - \\text{inicial}}{\\text{inicial}} \\cdot 100"
         ]
        },
        {
         "t": "example",
         "statement": "Un precio sube un $10\\,\\%$ y al mes siguiente baja un $10\\,\\%$. ¿Cuál es la variación total?",
         "steps": [
          "Factores: $1{,}1$ y $0{,}9$.",
          "$1{,}1 \\cdot 0{,}9 = 0{,}99$: queda el 99 % del precio inicial."
         ],
         "answer": "Baja un $1\\,\\%$"
        },
        {
         "t": "mistake",
         "wrong": "Un descuento de 30 % y otro de 10 % equivalen a un 40 %.",
         "right": "Equivalen a un $37\\,\\%$.",
         "why": "$0{,}7 \\cdot 0{,}9 = 0{,}63$: se paga el 63 %, o sea, se descuenta el 37 %."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un precio sube un $20\\,\\%$ y luego otro $20\\,\\%$. ¿Cuánto subió en total?",
           "a": "$44\\,\\%$",
           "sol": "$1{,}2 \\cdot 1{,}2 = 1{,}44$."
          },
          {
           "q": "Un producto sube un $25\\,\\%$ y luego baja un $20\\,\\%$. ¿Cuál es la variación total?",
           "a": "$0\\,\\%$: vuelve al precio inicial",
           "sol": "$1{,}25 \\cdot 0{,}8 = 1$."
          },
          {
           "q": "Una ciudad pasó de 8.000 a 6.800 habitantes. ¿Qué variación porcentual tuvo?",
           "a": "Disminuyó un $15\\,\\%$",
           "sol": "$\\frac{6.800 - 8.000}{8.000} \\cdot 100 = -15$."
          },
          {
           "q": "Tras subir un $10\\,\\%$ y bajar un $10\\,\\%$, un artículo cuesta $\\$49.500$. ¿Cuánto costaba al inicio?",
           "a": "$\\$50.000$",
           "sol": "$49.500 : 0{,}99$."
          },
          {
           "q": "Una tienda hace un $40\\,\\%$ de descuento y en caja otro $10\\,\\%$ adicional. ¿Qué descuento total recibe el cliente?",
           "a": "$46\\,\\%$",
           "sol": "$0{,}6 \\cdot 0{,}9 = 0{,}54$."
          }
         ]
        }
       ]
      },
      {
       "id": "3.4",
       "title": "Interés simple y compuesto",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando se presta o se ahorra dinero, el <strong>interés</strong> es lo que se gana (o se paga) por el tiempo. La diferencia entre los dos tipos es sobre qué se calcula cada periodo."
        },
        {
         "t": "table",
         "head": [
          "",
          "Interés simple",
          "Interés compuesto"
         ],
         "rows": [
          [
           "Se calcula sobre",
           "Siempre el capital inicial",
           "El capital más los intereses ya ganados"
          ],
          [
           "Capital final",
           "$C \\cdot (1 + r \\cdot n)$",
           "$C \\cdot (1 + r)^n$"
          ]
         ]
        },
        {
         "t": "p",
         "text": "Aquí $C$ es el capital inicial, $r$ la tasa por periodo escrita como decimal ($3\\,\\% = 0{,}03$) y $n$ el número de periodos. La tasa y los periodos deben estar en la misma unidad: si la tasa es mensual, $n$ va en meses."
        },
        {
         "t": "example",
         "statement": "Se depositan $\\$100.000$ al $10\\,\\%$ anual compuesto. ¿Cuánto hay al cabo de 2 años?",
         "steps": [
          "$C = 100.000$, $r = 0{,}1$, $n = 2$.",
          "$100.000 \\cdot 1{,}1^2 = 100.000 \\cdot 1{,}21$."
         ],
         "answer": "$\\$121.000$"
        },
        {
         "t": "note",
         "text": "Con interés compuesto, el compuesto siempre supera al simple a partir del segundo periodo: los intereses también generan intereses."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuánto interés simple generan $\\$200.000$ al $3\\,\\%$ mensual durante 5 meses?",
           "a": "$\\$30.000$",
           "sol": "$200.000 \\cdot 0{,}03 \\cdot 5$."
          },
          {
           "q": "¿Cuánto hay al final si se invierten $\\$400.000$ al $2\\,\\%$ mensual simple durante 6 meses?",
           "a": "$\\$448.000$",
           "sol": "$400.000 \\cdot (1 + 0{,}02 \\cdot 6)$."
          },
          {
           "q": "$\\$50.000$ al $20\\,\\%$ anual compuesto durante 2 años, ¿en cuánto se convierten?",
           "a": "$\\$72.000$",
           "sol": "$50.000 \\cdot 1{,}2^2 = 50.000 \\cdot 1{,}44$."
          },
          {
           "q": "Con interés compuesto, ¿qué expresión da el capital final de $\\$300.000$ al $5\\,\\%$ anual en 4 años?",
           "a": "$300.000 \\cdot 1{,}05^4$",
           "sol": "$C(1 + r)^n$ con $r = 0{,}05$ y $n = 4$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 4,
     "title": "Potencias y raíces",
     "skills": [
      "Potencias",
      "Potencias y notación científica",
      "Potencias y raíces",
      "Raíces",
      "Simplificación de raíces"
     ],
     "sections": [
      {
       "id": "4.1",
       "title": "Potencias y sus propiedades",
       "blocks": [
        {
         "t": "def",
         "title": "Potencia",
         "text": "$a^n$ es multiplicar la <strong>base</strong> $a$ por sí misma $n$ veces, donde $n$ es el <strong>exponente</strong>: $2^5 = 2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 32$."
        },
        {
         "t": "table",
         "head": [
          "Propiedad",
          "Regla",
          "Ejemplo"
         ],
         "rows": [
          [
           "Exponente cero",
           "$a^0 = 1$ (con $a \\neq 0$)",
           "$7^0 = 1$"
          ],
          [
           "Exponente negativo",
           "$a^{-n} = \\dfrac{1}{a^n}$",
           "$5^{-2} = \\frac{1}{25}$"
          ],
          [
           "Fracción con exponente negativo",
           "$\\left(\\dfrac{a}{b}\\right)^{-n} = \\left(\\dfrac{b}{a}\\right)^n$",
           "$\\left(\\frac{2}{3}\\right)^{-2} = \\frac{9}{4}$"
          ],
          [
           "Multiplicar, igual base",
           "$a^m \\cdot a^n = a^{m+n}$",
           "$2^3 \\cdot 2^4 = 2^7$"
          ],
          [
           "Dividir, igual base",
           "$a^m : a^n = a^{m-n}$",
           "$3^8 : 3^5 = 3^3$"
          ],
          [
           "Potencia de potencia",
           "$(a^m)^n = a^{m \\cdot n}$",
           "$(x^2)^3 = x^6$"
          ],
          [
           "Igual exponente",
           "$a^n \\cdot b^n = (a \\cdot b)^n$",
           "$4^3 \\cdot 25^3 = 100^3$"
          ]
         ]
        },
        {
         "t": "note",
         "text": "Base negativa: con exponente par el resultado es positivo, $(-2)^4 = 16$; con exponente impar es negativo, $(-2)^3 = -8$."
        },
        {
         "t": "example",
         "statement": "Simplifica $\\dfrac{(3^2)^3 \\cdot 3^{-1}}{3^4}$.",
         "steps": [
          "Potencia de potencia: $(3^2)^3 = 3^6$.",
          "Numerador: $3^6 \\cdot 3^{-1} = 3^5$.",
          "División: $3^5 : 3^4 = 3^1$."
         ],
         "answer": "$3$"
        },
        {
         "t": "mistake",
         "wrong": "$2^3 \\cdot 2^4 = 4^7$",
         "right": "$2^3 \\cdot 2^4 = 2^7$",
         "why": "Al multiplicar potencias de igual base, la base se mantiene y los exponentes se suman."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$2^3 \\cdot 2^4 =$",
           "a": "$2^7 = 128$",
           "sol": "Se suman los exponentes."
          },
          {
           "q": "$\\dfrac{(5^2)^3}{5^4} =$",
           "a": "$25$",
           "sol": "$5^6 : 5^4 = 5^2$."
          },
          {
           "q": "$4^{-2} =$",
           "a": "$\\dfrac{1}{16}$",
           "sol": "$\\frac{1}{4^2}$."
          },
          {
           "q": "$\\left(\\dfrac{3}{5}\\right)^{-2} =$",
           "a": "$\\dfrac{25}{9}$",
           "sol": "Se invierte la fracción: $\\left(\\frac{5}{3}\\right)^2$."
          },
          {
           "q": "$(-1)^{2025} + (-1)^{2026} =$",
           "a": "$0$",
           "sol": "Impar da $-1$; par da $1$."
          },
          {
           "q": "$2^{-1} + 2^{-2} + 2^0 =$",
           "a": "$\\dfrac{7}{4}$",
           "sol": "$\\frac{1}{2} + \\frac{1}{4} + 1$."
          }
         ]
        }
       ]
      },
      {
       "id": "4.2",
       "title": "Notación científica",
       "blocks": [
        {
         "t": "p",
         "text": "Sirve para escribir números muy grandes o muy chicos sin llenar la hoja de ceros. Un número está en notación científica si se escribe como"
        },
        {
         "t": "math",
         "lines": [
          "a \\cdot 10^n, \\qquad \\text{con}\\ 1 \\le a < 10\\ \\text{y}\\ n\\ \\text{entero}."
         ]
        },
        {
         "t": "list",
         "items": [
          "Número grande: la coma se corre a la izquierda y el exponente es positivo: $375.000.000 = 3{,}75 \\cdot 10^8$.",
          "Número pequeño: la coma se corre a la derecha y el exponente es negativo: $0{,}00042 = 4{,}2 \\cdot 10^{-4}$."
         ]
        },
        {
         "t": "example",
         "statement": "Calcula $(3 \\cdot 10^5) \\cdot (4 \\cdot 10^{-2})$ en notación científica.",
         "steps": [
          "Multiplicamos los números: $3 \\cdot 4 = 12$.",
          "Multiplicamos las potencias: $10^5 \\cdot 10^{-2} = 10^3$.",
          "$12 \\cdot 10^3$ no cumple $1 \\le a < 10$: $12 = 1{,}2 \\cdot 10$."
         ],
         "answer": "$1{,}2 \\cdot 10^4$"
        },
        {
         "t": "tip",
         "text": "Cuenta cuántos lugares mueves la coma: ese es el exponente. Si el número era grande, positivo; si era chico, negativo."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Escribe $0{,}00042$ en notación científica.",
           "a": "$4{,}2 \\cdot 10^{-4}$",
           "sol": "La coma se corre 4 lugares a la derecha."
          },
          {
           "q": "Escribe $56.000.000$ en notación científica.",
           "a": "$5{,}6 \\cdot 10^{7}$",
           "sol": "La coma se corre 7 lugares a la izquierda."
          },
          {
           "q": "$(8 \\cdot 10^6) : (2 \\cdot 10^{-3}) =$",
           "a": "$4 \\cdot 10^9$",
           "sol": "$8 : 2 = 4$ y $10^{6 - (-3)} = 10^9$."
          },
          {
           "q": "$(2{,}5 \\cdot 10^{3}) \\cdot (6 \\cdot 10^{4}) =$",
           "a": "$1{,}5 \\cdot 10^8$",
           "sol": "$15 \\cdot 10^7 = 1{,}5 \\cdot 10^8$."
          },
          {
           "q": "Un virus mide $0{,}0000002$ m. ¿Cómo se escribe en notación científica?",
           "a": "$2 \\cdot 10^{-7}$ m",
           "sol": "La coma se corre 7 lugares."
          }
         ]
        }
       ]
      },
      {
       "id": "4.3",
       "title": "Raíces enésimas",
       "blocks": [
        {
         "t": "def",
         "title": "Raíz enésima",
         "text": "$\\sqrt[n]{a} = b$ significa que $b^n = a$. El número $n$ es el <strong>índice</strong> y $a$ la <strong>cantidad subradical</strong>. Por ejemplo, $\\sqrt[3]{-125} = -5$ porque $(-5)^3 = -125$."
        },
        {
         "t": "list",
         "items": [
          "Índice <strong>par</strong>: la cantidad subradical no puede ser negativa en los reales. $\\sqrt{-9}$ no es un número real.",
          "Índice <strong>impar</strong>: se permiten negativos y el resultado conserva el signo."
         ]
        },
        {
         "t": "p",
         "text": "Las raíces también se escriben como potencias de exponente fraccionario. Así se les pueden aplicar todas las propiedades de las potencias:"
        },
        {
         "t": "math",
         "lines": [
          "\\sqrt[n]{a^m} = a^{\\frac{m}{n}} \\qquad 8^{\\frac{2}{3}} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4"
         ]
        },
        {
         "t": "example",
         "statement": "Calcula $27^{-\\frac{2}{3}}$.",
         "steps": [
          "Exponente negativo: $27^{-\\frac{2}{3}} = \\dfrac{1}{27^{\\frac{2}{3}}}$.",
          "$27^{\\frac{2}{3}} = \\left(\\sqrt[3]{27}\\right)^2 = 3^2 = 9$."
         ],
         "answer": "$\\dfrac{1}{9}$"
        },
        {
         "t": "tip",
         "text": "Con exponente fraccionario, saca primero la raíz (el denominador) y después eleva (el numerador): los números quedan más chicos."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\sqrt[3]{-64} =$",
           "a": "$-4$",
           "sol": "$(-4)^3 = -64$."
          },
          {
           "q": "$16^{\\frac{3}{4}} =$",
           "a": "$8$",
           "sol": "$\\sqrt[4]{16} = 2$ y $2^3 = 8$."
          },
          {
           "q": "$\\sqrt[4]{81} + \\sqrt[5]{32} =$",
           "a": "$5$",
           "sol": "$3 + 2$."
          },
          {
           "q": "$25^{-\\frac{1}{2}} =$",
           "a": "$\\dfrac{1}{5}$",
           "sol": "$\\frac{1}{\\sqrt{25}}$."
          },
          {
           "q": "Escribe $\\sqrt[5]{x^3}$ como potencia.",
           "a": "$x^{\\frac{3}{5}}$",
           "sol": "$\\sqrt[n]{a^m} = a^{\\frac{m}{n}}$."
          },
          {
           "q": "¿$\\sqrt[4]{-16}$ es un número real?",
           "a": "No",
           "sol": "Índice par con cantidad subradical negativa."
          }
         ]
        }
       ]
      },
      {
       "id": "4.4",
       "title": "Propiedades y simplificación de raíces",
       "blocks": [
        {
         "t": "math",
         "lines": [
          "\\sqrt[n]{a \\cdot b} = \\sqrt[n]{a} \\cdot \\sqrt[n]{b} \\qquad \\sqrt[n]{\\frac{a}{b}} = \\frac{\\sqrt[n]{a}}{\\sqrt[n]{b}} \\qquad \\sqrt[m]{\\sqrt[n]{a}} = \\sqrt[m \\cdot n]{a}"
         ]
        },
        {
         "t": "p",
         "text": "<strong>Simplificar</strong> una raíz es sacar fuera lo que tenga raíz exacta. Busca en la cantidad subradical el mayor factor que sea cuadrado perfecto (o cubo, si el índice es 3):"
        },
        {
         "t": "math",
         "lines": [
          "\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2} \\qquad \\sqrt[3]{54} = \\sqrt[3]{27 \\cdot 2} = 3\\sqrt[3]{2}"
         ]
        },
        {
         "t": "p",
         "text": "Solo se pueden sumar raíces <strong>semejantes</strong> (mismo índice y misma cantidad subradical), igual que se suman términos semejantes en álgebra: $2\\sqrt{3} + 5\\sqrt{3} = 7\\sqrt{3}$."
        },
        {
         "t": "example",
         "statement": "Calcula $\\sqrt{12} + \\sqrt{27}$.",
         "steps": [
          "Simplificamos: $\\sqrt{12} = 2\\sqrt{3}$ y $\\sqrt{27} = 3\\sqrt{3}$.",
          "Ahora son semejantes: $2\\sqrt{3} + 3\\sqrt{3}$."
         ],
         "answer": "$5\\sqrt{3}$"
        },
        {
         "t": "def",
         "title": "Racionalizar",
         "text": "Es quitar la raíz del denominador. Si es $\\sqrt{a}$, se amplifica la fracción por $\\sqrt{a}$: $\\dfrac{6}{\\sqrt{3}} = \\dfrac{6\\sqrt{3}}{3} = 2\\sqrt{3}$."
        },
        {
         "t": "mistake",
         "wrong": "$\\sqrt{9 + 16} = \\sqrt{9} + \\sqrt{16} = 7$",
         "right": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
         "why": "La raíz se reparte en multiplicaciones y divisiones, pero nunca en sumas ni restas."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Simplifica $\\sqrt{50}$.",
           "a": "$5\\sqrt{2}$",
           "sol": "$50 = 25 \\cdot 2$."
          },
          {
           "q": "$\\sqrt{18} + \\sqrt{8} =$",
           "a": "$5\\sqrt{2}$",
           "sol": "$3\\sqrt{2} + 2\\sqrt{2}$."
          },
          {
           "q": "$\\sqrt{3} \\cdot \\sqrt{12} =$",
           "a": "$6$",
           "sol": "$\\sqrt{36}$."
          },
          {
           "q": "Racionaliza $\\dfrac{10}{\\sqrt{5}}$.",
           "a": "$2\\sqrt{5}$",
           "sol": "$\\frac{10\\sqrt{5}}{5}$."
          },
          {
           "q": "Simplifica $\\sqrt[3]{40}$.",
           "a": "$2\\sqrt[3]{5}$",
           "sol": "$40 = 8 \\cdot 5$."
          },
          {
           "q": "$\\sqrt{\\sqrt{256}} =$",
           "a": "$4$",
           "sol": "$\\sqrt[4]{256} = 4$."
          }
         ]
        }
       ]
      },
      {
       "id": "4.5",
       "title": "Problemas con potencias y raíces",
       "blocks": [
        {
         "t": "p",
         "text": "Las potencias aparecen cuando algo <strong>se multiplica una y otra vez</strong>: poblaciones que se duplican, archivos que se copian, áreas y volúmenes. Las raíces, cuando hay que <strong>deshacer</strong> esa multiplicación: si conoces el área de un cuadrado, su lado es la raíz cuadrada."
        },
        {
         "t": "example",
         "statement": "Una colonia de 500 bacterias se duplica cada hora. ¿Cuántas hay después de 6 horas?",
         "steps": [
          "Cada hora se multiplica por 2: después de $n$ horas hay $500 \\cdot 2^n$.",
          "$500 \\cdot 2^6 = 500 \\cdot 64$."
         ],
         "answer": "32.000 bacterias"
        },
        {
         "t": "example",
         "statement": "Un cuadrado tiene un área de $98\\ \\text{cm}^2$. ¿Cuánto mide su lado?",
         "steps": [
          "Lado $= \\sqrt{98}$.",
          "$98 = 49 \\cdot 2$, así que $\\sqrt{98} = 7\\sqrt{2}$."
         ],
         "answer": "$7\\sqrt{2}\\ \\text{cm}$"
        },
        {
         "t": "tip",
         "text": "Si una cantidad se triplica, se multiplica por 3; si se reduce a la mitad, por $\\frac{1}{2}$. Después de $n$ veces: por $3^n$ o por $\\left(\\frac{1}{2}\\right)^n$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un cubo tiene un volumen de $64\\ \\text{cm}^3$. ¿Cuánto mide su arista?",
           "a": "$4\\ \\text{cm}$",
           "sol": "$\\sqrt[3]{64}$."
          },
          {
           "q": "Un mensaje lo reenvían 3 personas, y cada una a otras 3, y así sucesivamente. En la quinta ronda, ¿cuántas personas lo reciben?",
           "a": "$3^5 = 243$",
           "sol": "Cada ronda multiplica por 3."
          },
          {
           "q": "Un medicamento pierde la mitad de su concentración cada 4 horas. Si hay 80 mg, ¿cuánto queda a las 12 horas?",
           "a": "$10$ mg",
           "sol": "Son 3 periodos: $80 \\cdot \\left(\\frac{1}{2}\\right)^3$."
          },
          {
           "q": "Un terreno cuadrado tiene $3.600\\ \\text{m}^2$. ¿Cuántos metros de reja se necesitan para cercarlo?",
           "a": "$240$ m",
           "sol": "Lado $= \\sqrt{3.600} = 60$; perímetro $= 4 \\cdot 60$."
          },
          {
           "q": "¿Cuántas veces cabe $10^{-3}$ en $10^{2}$?",
           "a": "$10^5 = 100.000$ veces",
           "sol": "$10^2 : 10^{-3} = 10^5$."
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  },
  {
   "key": "algebra",
   "topic": "algebra",
   "roman": "II",
   "title": "Álgebra y funciones",
   "soon": true,
   "units": []
  },
  {
   "key": "geometria",
   "topic": "geometria",
   "roman": "III",
   "title": "Geometría",
   "soon": true,
   "units": []
  },
  {
   "key": "probabilidad",
   "topic": "probabilidad",
   "roman": "IV",
   "title": "Probabilidad y estadística",
   "soon": true,
   "units": []
  }
 ]
};
