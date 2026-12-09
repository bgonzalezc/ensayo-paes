"use strict";
/* Libro de M1 · generado por tools/gen_libro_m1.py: no editar a mano. */
window.PAES_BOOK = {
 "exam": "m1",
 "title": "Libro de Matemática 1",
 "author": "Benjamín González",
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
   "intro": "Expresiones, proporciones, ecuaciones, sistemas y funciones: el lenguaje para modelar situaciones.",
   "units": [
    {
     "n": 5,
     "title": "Expresiones algebraicas",
     "skills": [
      "Productos algebraicos",
      "Factorización",
      "Reducción de términos",
      "Lenguaje algebraico",
      "Evaluación de expresiones",
      "Modelación algebraica"
     ],
     "sections": [
      {
       "id": "5.1",
       "title": "Lenguaje algebraico y términos semejantes",
       "blocks": [
        {
         "t": "p",
         "text": "En álgebra, una letra representa un número que no conocemos o que puede cambiar. Así se pueden escribir reglas generales: «el doble de un número aumentado en 3» es $2x + 3$."
        },
        {
         "t": "table",
         "head": [
          "En palabras",
          "En álgebra"
         ],
         "rows": [
          [
           "El doble de un número",
           "$2x$"
          ],
          [
           "Un número disminuido en 5",
           "$x - 5$"
          ],
          [
           "La mitad de un número",
           "$\\frac{x}{2}$"
          ],
          [
           "El cuadrado de un número",
           "$x^2$"
          ],
          [
           "Dos números consecutivos",
           "$n$ y $n + 1$"
          ],
          [
           "El triple de la suma de dos números",
           "$3(a + b)$"
          ]
         ]
        },
        {
         "t": "def",
         "title": "Términos semejantes",
         "text": "Son los que tienen <strong>las mismas letras con los mismos exponentes</strong>; solo pueden cambiar los coeficientes. $5x^2y$ y $-3x^2y$ son semejantes; $5x^2y$ y $5xy^2$ no lo son. Para <strong>reducir</strong>, se suman o restan los coeficientes de los semejantes."
        },
        {
         "t": "example",
         "statement": "Reduce $3a + 2b - 5a + 7b - b$.",
         "steps": [
          "Agrupamos los términos con $a$: $3a - 5a = -2a$.",
          "Agrupamos los términos con $b$: $2b + 7b - b = 8b$."
         ],
         "answer": "$-2a + 8b$"
        },
        {
         "t": "example",
         "statement": "Evalúa $x^2 - 3xy$ cuando $x = -2$ e $y = 5$.",
         "steps": [
          "Reemplazamos con paréntesis: $(-2)^2 - 3 \\cdot (-2) \\cdot 5$.",
          "$4 - (-30) = 4 + 30$."
         ],
         "answer": "$34$"
        },
        {
         "t": "mistake",
         "wrong": "$3x + 2y = 5xy$",
         "right": "$3x + 2y$ no se puede reducir",
         "why": "Solo se suman términos semejantes: $x$ e $y$ son letras distintas."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Escribe en álgebra: «el triple de un número disminuido en 4».",
           "a": "$3x - 4$",
           "sol": "Primero el triple, luego se resta 4."
          },
          {
           "q": "Reduce $4x^2 - 3x + 2x^2 + 5x - 1$.",
           "a": "$6x^2 + 2x - 1$",
           "sol": "$4x^2 + 2x^2 = 6x^2$ y $-3x + 5x = 2x$."
          },
          {
           "q": "Evalúa $2a - b^2$ si $a = 3$ y $b = -4$.",
           "a": "$-10$",
           "sol": "$6 - 16 = -10$."
          },
          {
           "q": "Si $n$ es un número par, ¿cómo se escribe el par siguiente?",
           "a": "$n + 2$",
           "sol": "Los pares van de 2 en 2."
          },
          {
           "q": "Reduce $-(2a - 3b) + 4(a - b)$.",
           "a": "$2a - b$",
           "sol": "$-2a + 3b + 4a - 4b$."
          }
         ]
        }
       ]
      },
      {
       "id": "5.2",
       "title": "Productos notables",
       "blocks": [
        {
         "t": "p",
         "text": "Algunas multiplicaciones aparecen tanto que conviene conocer su resultado de memoria. Ahorran tiempo y son la base para factorizar."
        },
        {
         "t": "math",
         "lines": [
          "(a + b)^2 = a^2 + 2ab + b^2",
          "(a - b)^2 = a^2 - 2ab + b^2",
          "(a + b)(a - b) = a^2 - b^2",
          "(x + a)(x + b) = x^2 + (a + b)x + ab"
         ]
        },
        {
         "t": "example",
         "statement": "Desarrolla $(2x - 3)^2$.",
         "steps": [
          "Es un cuadrado de binomio con $a = 2x$ y $b = 3$.",
          "$a^2 = 4x^2$; $2ab = 2 \\cdot 2x \\cdot 3 = 12x$; $b^2 = 9$.",
          "Como es una resta, el término del medio es negativo."
         ],
         "answer": "$4x^2 - 12x + 9$"
        },
        {
         "t": "example",
         "statement": "Calcula $103 \\cdot 97$ sin calculadora.",
         "steps": [
          "$103 \\cdot 97 = (100 + 3)(100 - 3)$, una suma por su diferencia.",
          "$100^2 - 3^2 = 10.000 - 9$."
         ],
         "answer": "$9.991$"
        },
        {
         "t": "mistake",
         "wrong": "$(a + b)^2 = a^2 + b^2$",
         "right": "$(a + b)^2 = a^2 + 2ab + b^2$",
         "why": "Falta el doble producto. Pruébalo con números: $(3 + 4)^2 = 49$, pero $9 + 16 = 25$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Desarrolla $(x + 5)^2$.",
           "a": "$x^2 + 10x + 25$",
           "sol": "$2 \\cdot x \\cdot 5 = 10x$."
          },
          {
           "q": "Desarrolla $(3a - 2b)(3a + 2b)$.",
           "a": "$9a^2 - 4b^2$",
           "sol": "Suma por su diferencia."
          },
          {
           "q": "Desarrolla $(x + 4)(x - 7)$.",
           "a": "$x^2 - 3x - 28$",
           "sol": "$4 + (-7) = -3$ y $4 \\cdot (-7) = -28$."
          },
          {
           "q": "Calcula $51^2$ usando un producto notable.",
           "a": "$2.601$",
           "sol": "$(50 + 1)^2 = 2.500 + 100 + 1$."
          },
          {
           "q": "¿Cuánto es $(x - 1)^2 - (x + 1)^2$?",
           "a": "$-4x$",
           "sol": "$x^2 - 2x + 1 - x^2 - 2x - 1$."
          }
         ]
        }
       ]
      },
      {
       "id": "5.3",
       "title": "Factorización",
       "blocks": [
        {
         "t": "p",
         "text": "Factorizar es lo contrario de desarrollar: escribir una expresión como <strong>multiplicación</strong>. Sirve para simplificar fracciones y para resolver ecuaciones. Revisa los casos en este orden:"
        },
        {
         "t": "table",
         "head": [
          "Caso",
          "Cómo se reconoce",
          "Ejemplo"
         ],
         "rows": [
          [
           "Factor común",
           "Todos los términos comparten algo",
           "$6x^2 + 9x = 3x(2x + 3)$"
          ],
          [
           "Diferencia de cuadrados",
           "Dos cuadrados restados",
           "$x^2 - 49 = (x + 7)(x - 7)$"
          ],
          [
           "Trinomio cuadrado perfecto",
           "Dos cuadrados y su doble producto",
           "$x^2 + 6x + 9 = (x + 3)^2$"
          ],
          [
           "Trinomio $x^2 + bx + c$",
           "Dos números que sumen $b$ y multipliquen $c$",
           "$x^2 + 5x + 6 = (x + 2)(x + 3)$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Factoriza $x^2 - x - 12$.",
         "steps": [
          "Buscamos dos números que multiplicados den $-12$ y sumados den $-1$.",
          "Probamos: $-4 \\cdot 3 = -12$ y $-4 + 3 = -1$. Sirven."
         ],
         "answer": "$(x - 4)(x + 3)$"
        },
        {
         "t": "tip",
         "text": "Siempre saca primero el factor común: $2x^2 - 18 = 2(x^2 - 9) = 2(x + 3)(x - 3)$."
        },
        {
         "t": "mistake",
         "wrong": "$x^2 + 9 = (x + 3)(x - 3)$",
         "right": "$x^2 - 9 = (x + 3)(x - 3)$; $x^2 + 9$ no se factoriza en los reales",
         "why": "La diferencia de cuadrados necesita una <strong>resta</strong>."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Factoriza $15a^2b - 10ab^2$.",
           "a": "$5ab(3a - 2b)$",
           "sol": "Factor común $5ab$."
          },
          {
           "q": "Factoriza $4x^2 - 25$.",
           "a": "$(2x + 5)(2x - 5)$",
           "sol": "$4x^2 = (2x)^2$ y $25 = 5^2$."
          },
          {
           "q": "Factoriza $x^2 - 10x + 25$.",
           "a": "$(x - 5)^2$",
           "sol": "$2 \\cdot x \\cdot 5 = 10x$."
          },
          {
           "q": "Factoriza $x^2 + 2x - 15$.",
           "a": "$(x + 5)(x - 3)$",
           "sol": "$5 \\cdot (-3) = -15$ y $5 - 3 = 2$."
          },
          {
           "q": "Factoriza completamente $3x^3 - 12x$.",
           "a": "$3x(x + 2)(x - 2)$",
           "sol": "$3x(x^2 - 4)$."
          }
         ]
        }
       ]
      },
      {
       "id": "5.4",
       "title": "Fracciones algebraicas",
       "blocks": [
        {
         "t": "p",
         "text": "Se trabajan igual que las fracciones numéricas. La clave es <strong>factorizar primero</strong>: solo se simplifican factores (lo que está multiplicando), nunca términos sueltos."
        },
        {
         "t": "example",
         "statement": "Simplifica $\\dfrac{x^2 - 9}{x^2 + 3x}$.",
         "steps": [
          "Factorizamos arriba: $x^2 - 9 = (x + 3)(x - 3)$.",
          "Factorizamos abajo: $x^2 + 3x = x(x + 3)$.",
          "Simplificamos el factor común $(x + 3)$, con $x \\neq -3$ y $x \\neq 0$."
         ],
         "answer": "$\\dfrac{x - 3}{x}$"
        },
        {
         "t": "example",
         "statement": "Calcula $\\dfrac{2}{x} + \\dfrac{3}{x + 1}$.",
         "steps": [
          "Denominador común: $x(x + 1)$.",
          "$\\dfrac{2(x + 1) + 3x}{x(x + 1)} = \\dfrac{5x + 2}{x(x + 1)}$."
         ],
         "answer": "$\\dfrac{5x + 2}{x(x + 1)}$"
        },
        {
         "t": "mistake",
         "wrong": "$\\dfrac{x + 6}{x} = 6$",
         "right": "$\\dfrac{x + 6}{x} = 1 + \\dfrac{6}{x}$",
         "why": "La $x$ de arriba está sumando, no multiplicando: no se puede «tachar»."
        },
        {
         "t": "note",
         "text": "Una fracción algebraica no está definida cuando su denominador vale cero. Por eso se indican los valores prohibidos, como $x \\neq 0$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Simplifica $\\dfrac{6x^2}{9x}$.",
           "a": "$\\dfrac{2x}{3}$",
           "sol": "Se simplifica 3 y una $x$."
          },
          {
           "q": "Simplifica $\\dfrac{x^2 - 4}{x - 2}$.",
           "a": "$x + 2$",
           "sol": "$\\frac{(x + 2)(x - 2)}{x - 2}$, con $x \\neq 2$."
          },
          {
           "q": "Simplifica $\\dfrac{x^2 + 5x + 6}{x + 3}$.",
           "a": "$x + 2$",
           "sol": "$x^2 + 5x + 6 = (x + 2)(x + 3)$."
          },
          {
           "q": "Calcula $\\dfrac{a}{2} - \\dfrac{a}{3}$.",
           "a": "$\\dfrac{a}{6}$",
           "sol": "$\\frac{3a - 2a}{6}$."
          },
          {
           "q": "Calcula $\\dfrac{x}{x - 1} \\cdot \\dfrac{x^2 - 1}{x^2}$.",
           "a": "$\\dfrac{x + 1}{x}$",
           "sol": "$x^2 - 1 = (x + 1)(x - 1)$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "Proporcionalidad",
     "topic": "numeros",
     "skills": [
      "Proporcionalidad",
      "Razones y proporciones",
      "Proporcionalidad inversa"
     ],
     "sections": [
      {
       "id": "6.1",
       "title": "Razones y proporciones",
       "blocks": [
        {
         "t": "def",
         "title": "Razón y proporción",
         "text": "Una <strong>razón</strong> compara dos cantidades por cociente: $a : b$ o $\\frac{a}{b}$. Una <strong>proporción</strong> es una igualdad de dos razones: $\\frac{a}{b} = \\frac{c}{d}$."
        },
        {
         "t": "math",
         "lines": [
          "\\frac{a}{b} = \\frac{c}{d} \\iff a \\cdot d = b \\cdot c"
         ]
        },
        {
         "t": "p",
         "text": "Esa regla (el producto de los extremos es igual al de los medios) permite encontrar un término desconocido. Y si dos cantidades están en razón $a : b$, se pueden escribir como $ak$ y $bk$ para algún $k$."
        },
        {
         "t": "example",
         "statement": "Las edades de Ana y Bruno están en razón $3 : 5$ y suman 40 años. ¿Qué edad tiene cada uno?",
         "steps": [
          "Escribimos las edades como $3k$ y $5k$.",
          "$3k + 5k = 40$, así que $8k = 40$ y $k = 5$.",
          "Ana: $3 \\cdot 5 = 15$; Bruno: $5 \\cdot 5 = 25$."
         ],
         "answer": "Ana 15 años y Bruno 25"
        },
        {
         "t": "tip",
         "text": "Con razones, piensa en «partes»: $3 : 5$ son 8 partes en total. Divide el total por 8 y multiplica."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si $\\dfrac{x}{12} = \\dfrac{5}{4}$, ¿cuánto vale $x$?",
           "a": "$x = 15$",
           "sol": "$4x = 60$."
          },
          {
           "q": "En un curso hay 18 mujeres y 12 hombres. ¿En qué razón están mujeres y hombres?",
           "a": "$3 : 2$",
           "sol": "$\\frac{18}{12} = \\frac{3}{2}$."
          },
          {
           "q": "Se reparten $\\$56.000$ en razón $2 : 5$. ¿Cuánto recibe cada parte?",
           "a": "$\\$16.000$ y $\\$40.000$",
           "sol": "7 partes de $\\$8.000$."
          },
          {
           "q": "Un mapa tiene escala $1 : 50.000$. Si dos puntos están a 6 cm en el mapa, ¿qué distancia real hay?",
           "a": "3 km",
           "sol": "$6 \\cdot 50.000 = 300.000$ cm."
          },
          {
           "q": "Dos números están en razón $4 : 7$ y su diferencia es 15. ¿Cuál es el mayor?",
           "a": "$35$",
           "sol": "$7k - 4k = 3k = 15$, $k = 5$."
          }
         ]
        }
       ]
      },
      {
       "id": "6.2",
       "title": "Proporcionalidad directa",
       "blocks": [
        {
         "t": "def",
         "title": "Proporcionalidad directa",
         "text": "Dos variables son directamente proporcionales si su <strong>cociente es constante</strong>: $\\frac{y}{x} = k$, o sea, $y = kx$. Si una se duplica, la otra también."
        },
        {
         "t": "table",
         "head": [
          "Kilos de pan ($x$)",
          "1",
          "2",
          "3",
          "5"
         ],
         "rows": [
          [
           "Precio en $\\$$ ($y$)",
           "$1.800$",
           "$3.600$",
           "$5.400$",
           "$9.000$"
          ]
         ]
        },
        {
         "t": "p",
         "text": "En la tabla, $\\frac{y}{x} = 1.800$ siempre. Ese número es la <strong>constante de proporcionalidad</strong>. Su gráfico es una <strong>recta que pasa por el origen</strong>."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 360 240\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"77.3\" y1=\"26\" x2=\"77.3\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"128.7\" y1=\"26\" x2=\"128.7\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"180.0\" y1=\"26\" x2=\"180.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.3\" y1=\"26\" x2=\"231.3\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"282.7\" y1=\"26\" x2=\"282.7\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"334.0\" y1=\"26\" x2=\"334.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"214.0\" x2=\"334\" y2=\"214.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"193.1\" x2=\"334\" y2=\"193.1\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"172.2\" x2=\"334\" y2=\"172.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"151.3\" x2=\"334\" y2=\"151.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"130.4\" x2=\"334\" y2=\"130.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"109.6\" x2=\"334\" y2=\"109.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"88.7\" x2=\"334\" y2=\"88.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"67.8\" x2=\"334\" y2=\"67.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"46.9\" x2=\"334\" y2=\"46.9\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"334\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"214.0\" x2=\"342\" y2=\"214.0\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"26.0\" y1=\"222\" x2=\"26.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"338\" y=\"208.0\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"32.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"77.3\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"128.7\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"180.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"231.3\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"282.7\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"334.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">6</text><text x=\"20.0\" y=\"197.1\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"20.0\" y=\"176.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"20.0\" y=\"155.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"20.0\" y=\"134.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"20.0\" y=\"113.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"20.0\" y=\"92.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><text x=\"20.0\" y=\"71.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">7</text><text x=\"20.0\" y=\"50.9\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">8</text><text x=\"20.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">9</text><clipPath id=\"clip136024009\"><rect x=\"26\" y=\"26\" width=\"308\" height=\"188\"/></clipPath><polyline clip-path=\"url(#clip136024009)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,214.0 27.9,212.8 29.9,211.7 31.8,210.5 33.7,209.3 35.6,208.1 37.5,206.9 39.5,205.8 41.4,204.6 43.3,203.4 45.2,202.2 47.2,201.1 49.1,199.9 51.0,198.7 53.0,197.6 54.9,196.4 56.8,195.2 58.7,194.0 60.6,192.8 62.6,191.7 64.5,190.5 66.4,189.3 68.3,188.2 70.3,187.0 72.2,185.8 74.1,184.6 76.1,183.4 78.0,182.3 79.9,181.1 81.8,179.9 83.8,178.8 85.7,177.6 87.6,176.4 89.5,175.2 91.5,174.1 93.4,172.9 95.3,171.7 97.2,170.5 99.2,169.3 101.1,168.2 103.0,167.0 104.9,165.8 106.9,164.7 108.8,163.5 110.7,162.3 112.6,161.1 114.6,159.9 116.5,158.8 118.4,157.6 120.3,156.4 122.2,155.2 124.2,154.1 126.1,152.9 128.0,151.7 129.9,150.6 131.9,149.4 133.8,148.2 135.7,147.0 137.6,145.9 139.6,144.7 141.5,143.5 143.4,142.3 145.4,141.1 147.3,140.0 149.2,138.8 151.1,137.6 153.1,136.4 155.0,135.3 156.9,134.1 158.8,132.9 160.8,131.8 162.7,130.6 164.6,129.4 166.5,128.2 168.4,127.1 170.4,125.9 172.3,124.7 174.2,123.5 176.2,122.4 178.1,121.2 180.0,120.0 181.9,118.8 183.9,117.6 185.8,116.5 187.7,115.3 189.6,114.1 191.5,112.9 193.5,111.8 195.4,110.6 197.3,109.4 199.2,108.2 201.2,107.1 203.1,105.9 205.0,104.7 207.0,103.6 208.9,102.4 210.8,101.2 212.7,100.0 214.6,98.9 216.6,97.7 218.5,96.5 220.4,95.3 222.4,94.1 224.3,93.0 226.2,91.8 228.1,90.6 230.0,89.4 232.0,88.3 233.9,87.1 235.8,85.9 237.8,84.8 239.7,83.6 241.6,82.4 243.5,81.2 245.5,80.0 247.4,78.9 249.3,77.7 251.2,76.5 253.1,75.4 255.1,74.2 257.0,73.0 258.9,71.8 260.9,70.6 262.8,69.5 264.7,68.3 266.6,67.1 268.5,66.0 270.5,64.8 272.4,63.6 274.3,62.4 276.2,61.2 278.2,60.1 280.1,58.9 282.0,57.7 283.9,56.5 285.9,55.4 287.8,54.2 289.7,53.0 291.6,51.9 293.6,50.7 295.5,49.5 297.4,48.3 299.4,47.1 301.3,46.0 303.2,44.8 305.1,43.6 307.1,42.5 309.0,41.3 310.9,40.1 312.8,38.9 314.8,37.8 316.7,36.6 318.6,35.4 320.5,34.2 322.4,33.0 324.4,31.9 326.3,30.7 328.2,29.5 330.1,28.4 332.1,27.2 334.0,26.0\"/><text x=\"321.7\" y=\"30.5\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">y = kx</text></svg>",
         "caption": "Proporcionalidad directa: recta que pasa por el origen."
        },
        {
         "t": "example",
         "statement": "Si 4 cuadernos cuestan $\\$6.000$, ¿cuánto cuestan 7?",
         "steps": [
          "Constante: $\\frac{6.000}{4} = 1.500$ por cuaderno.",
          "$7 \\cdot 1.500$."
         ],
         "answer": "$\\$10.500$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si 3 kg de manzanas cuestan $\\$2.700$, ¿cuánto cuestan 8 kg?",
           "a": "$\\$7.200$",
           "sol": "$900$ por kilo."
          },
          {
           "q": "Un auto recorre 150 km con 10 litros. ¿Cuántos litros necesita para 420 km?",
           "a": "28 litros",
           "sol": "15 km por litro."
          },
          {
           "q": "Si $y$ es directamente proporcional a $x$ y $y = 12$ cuando $x = 4$, ¿cuánto vale $y$ cuando $x = 10$?",
           "a": "$30$",
           "sol": "$k = 3$."
          },
          {
           "q": "¿Representa proporcionalidad directa $y = 2x + 1$?",
           "a": "No",
           "sol": "Su recta no pasa por el origen: $\\frac{y}{x}$ no es constante."
          }
         ]
        }
       ]
      },
      {
       "id": "6.3",
       "title": "Proporcionalidad inversa",
       "blocks": [
        {
         "t": "def",
         "title": "Proporcionalidad inversa",
         "text": "Dos variables son inversamente proporcionales si su <strong>producto es constante</strong>: $x \\cdot y = k$, o sea, $y = \\frac{k}{x}$. Si una se duplica, la otra se reduce a la mitad."
        },
        {
         "t": "table",
         "head": [
          "Trabajadores ($x$)",
          "2",
          "3",
          "4",
          "6"
         ],
         "rows": [
          [
           "Días ($y$)",
           "12",
           "8",
           "6",
           "4"
          ]
         ]
        },
        {
         "t": "p",
         "text": "En la tabla, $x \\cdot y = 24$ siempre. Su gráfico es una curva llamada <strong>hipérbola</strong>, que nunca toca los ejes."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 360 240\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"64.5\" y1=\"26\" x2=\"64.5\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"103.0\" y1=\"26\" x2=\"103.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"141.5\" y1=\"26\" x2=\"141.5\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"180.0\" y1=\"26\" x2=\"180.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"218.5\" y1=\"26\" x2=\"218.5\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"257.0\" y1=\"26\" x2=\"257.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"295.5\" y1=\"26\" x2=\"295.5\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"334.0\" y1=\"26\" x2=\"334.0\" y2=\"214\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"214.0\" x2=\"334\" y2=\"214.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"190.5\" x2=\"334\" y2=\"190.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"167.0\" x2=\"334\" y2=\"167.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"143.5\" x2=\"334\" y2=\"143.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"120.0\" x2=\"334\" y2=\"120.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"96.5\" x2=\"334\" y2=\"96.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"73.0\" x2=\"334\" y2=\"73.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"49.5\" x2=\"334\" y2=\"49.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"334\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"214.0\" x2=\"342\" y2=\"214.0\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"26.0\" y1=\"222\" x2=\"26.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"338\" y=\"208.0\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"32.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"64.5\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"103.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"141.5\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"180.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"218.5\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"257.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">6</text><text x=\"295.5\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">7</text><text x=\"334.0\" y=\"229.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">8</text><text x=\"20.0\" y=\"194.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"20.0\" y=\"171.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"20.0\" y=\"147.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"20.0\" y=\"124.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"20.0\" y=\"100.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"20.0\" y=\"77.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><text x=\"20.0\" y=\"53.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">7</text><text x=\"20.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">8</text><clipPath id=\"clip136024008\"><rect x=\"26\" y=\"26\" width=\"308\" height=\"188\"/></clipPath><polyline clip-path=\"url(#clip136024008)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,-23262.5 27.9,-23262.5 29.9,-1196.0 31.8,-726.0 33.7,-491.0 35.6,-350.0 37.5,-256.0 39.5,-188.9 41.4,-138.5 43.3,-99.3 45.2,-68.0 47.2,-42.4 49.1,-21.0 51.0,-2.9 53.0,12.6 54.9,26.0 56.8,37.8 58.7,48.1 60.6,57.3 62.6,65.6 64.5,73.0 66.4,79.7 68.3,85.8 70.3,91.4 72.2,96.5 74.1,101.2 76.1,105.5 78.0,109.6 79.9,113.3 81.8,116.8 83.8,120.0 85.7,123.0 87.6,125.9 89.5,128.5 91.5,131.1 93.4,133.4 95.3,135.7 97.2,137.8 99.1,139.8 101.1,141.7 103.0,143.5 104.9,145.2 106.9,146.9 108.8,148.4 110.7,149.9 112.6,151.3 114.5,152.7 116.5,154.0 118.4,155.2 120.3,156.4 122.2,157.6 124.2,158.7 126.1,159.8 128.0,160.8 129.9,161.8 131.9,162.7 133.8,163.6 135.7,164.5 137.6,165.4 139.6,166.2 141.5,167.0 143.4,167.8 145.4,168.5 147.3,169.2 149.2,169.9 151.1,170.6 153.1,171.3 155.0,171.9 156.9,172.5 158.8,173.1 160.8,173.7 162.7,174.3 164.6,174.8 166.5,175.4 168.5,175.9 170.4,176.4 172.3,176.9 174.2,177.4 176.2,177.8 178.1,178.3 180.0,178.8 181.9,179.2 183.8,179.6 185.8,180.0 187.7,180.4 189.6,180.8 191.5,181.2 193.5,181.6 195.4,182.0 197.3,182.3 199.2,182.7 201.2,183.0 203.1,183.3 205.0,183.7 207.0,184.0 208.9,184.3 210.8,184.6 212.7,184.9 214.7,185.2 216.6,185.5 218.5,185.8 220.4,186.1 222.3,186.4 224.3,186.6 226.2,186.9 228.1,187.1 230.0,187.4 232.0,187.6 233.9,187.9 235.8,188.1 237.8,188.4 239.7,188.6 241.6,188.8 243.5,189.0 245.5,189.3 247.4,189.5 249.3,189.7 251.2,189.9 253.2,190.1 255.1,190.3 257.0,190.5 258.9,190.7 260.9,190.9 262.8,191.1 264.7,191.3 266.6,191.4 268.5,191.6 270.5,191.8 272.4,192.0 274.3,192.1 276.2,192.3 278.2,192.5 280.1,192.6 282.0,192.8 283.9,193.0 285.9,193.1 287.8,193.3 289.7,193.4 291.7,193.6 293.6,193.7 295.5,193.9 297.4,194.0 299.3,194.1 301.3,194.3 303.2,194.4 305.1,194.6 307.1,194.7 309.0,194.8 310.9,194.9 312.8,195.1 314.8,195.2 316.7,195.3 318.6,195.4 320.5,195.6 322.4,195.7 324.4,195.8 326.3,195.9 328.2,196.0 330.2,196.2 332.1,196.3 334.0,196.4\"/><text x=\"321.7\" y=\"187.6\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">y = k/x</text></svg>",
         "caption": "Proporcionalidad inversa: una hipérbola."
        },
        {
         "t": "example",
         "statement": "6 llaves llenan un estanque en 10 horas. ¿Cuánto tardan 4 llaves iguales?",
         "steps": [
          "Menos llaves, más tiempo: es inversa.",
          "$k = 6 \\cdot 10 = 60$.",
          "$4 \\cdot y = 60$, así que $y = 15$."
         ],
         "answer": "15 horas"
        },
        {
         "t": "mistake",
         "wrong": "Con menos trabajadores se termina en menos días.",
         "right": "Con menos trabajadores se demoran <strong>más</strong> días.",
         "why": "Antes de calcular, pregúntate: si una aumenta, ¿la otra aumenta o disminuye?"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "5 pintores pintan una casa en 12 días. ¿Cuántos días tardan 6 pintores?",
           "a": "10 días",
           "sol": "$5 \\cdot 12 = 60$; $60 : 6$."
          },
          {
           "q": "A 60 km/h un viaje dura 3 horas. ¿Cuánto dura a 90 km/h?",
           "a": "2 horas",
           "sol": "$60 \\cdot 3 = 180$ km; $180 : 90$."
          },
          {
           "q": "Si $x$ e $y$ son inversamente proporcionales e $y = 8$ cuando $x = 3$, ¿cuánto vale $y$ cuando $x = 4$?",
           "a": "$6$",
           "sol": "$k = 24$."
          },
          {
           "q": "Una bolsa de comida alcanza 20 días para 3 perros. ¿Para cuántos días alcanza con 5 perros?",
           "a": "12 días",
           "sol": "$3 \\cdot 20 = 60$; $60 : 5$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 7,
     "title": "Ecuaciones e inecuaciones lineales",
     "skills": [
      "Ecuaciones lineales",
      "Ecuaciones con fracciones",
      "Inecuaciones",
      "Modelación algebraica",
      "Modelación lineal"
     ],
     "sections": [
      {
       "id": "7.1",
       "title": "Ecuaciones de primer grado",
       "blocks": [
        {
         "t": "p",
         "text": "Una ecuación es una igualdad con una incógnita. Resolverla es encontrar el valor que la hace verdadera. Lo que se hace a un lado se hace al otro: así la igualdad se mantiene."
        },
        {
         "t": "list",
         "items": [
          "Si hay paréntesis, se eliminan multiplicando.",
          "Si hay fracciones, se multiplica toda la ecuación por el MCM de los denominadores.",
          "Se dejan las $x$ a un lado y los números al otro.",
          "Se despeja dividiendo por el coeficiente de $x$."
         ]
        },
        {
         "t": "example",
         "statement": "Resuelve $3(x - 2) = x + 8$.",
         "steps": [
          "Eliminamos el paréntesis: $3x - 6 = x + 8$.",
          "Agrupamos: $3x - x = 8 + 6$, es decir, $2x = 14$.",
          "Dividimos por 2."
         ],
         "answer": "$x = 7$"
        },
        {
         "t": "example",
         "statement": "Resuelve $\\dfrac{x}{2} + \\dfrac{x}{3} = 10$.",
         "steps": [
          "Multiplicamos todo por 6: $3x + 2x = 60$.",
          "$5x = 60$."
         ],
         "answer": "$x = 12$"
        },
        {
         "t": "tip",
         "text": "Comprueba siempre reemplazando: si $x = 7$, entonces $3(7 - 2) = 15$ y $7 + 8 = 15$. ✓"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve $5x - 7 = 2x + 8$.",
           "a": "$x = 5$",
           "sol": "$3x = 15$."
          },
          {
           "q": "Resuelve $4(x + 1) - 2(x - 3) = 20$.",
           "a": "$x = 5$",
           "sol": "$4x + 4 - 2x + 6 = 20$; $2x = 10$."
          },
          {
           "q": "Resuelve $\\dfrac{2x}{5} = 6$.",
           "a": "$x = 15$",
           "sol": "$2x = 30$."
          },
          {
           "q": "Resuelve $\\dfrac{x - 1}{4} = \\dfrac{x + 2}{6}$.",
           "a": "$x = 7$",
           "sol": "$6(x - 1) = 4(x + 2)$; $2x = 14$."
          },
          {
           "q": "Resuelve $0{,}5x + 3 = 0{,}2x + 6$.",
           "a": "$x = 10$",
           "sol": "$0{,}3x = 3$."
          }
         ]
        }
       ]
      },
      {
       "id": "7.2",
       "title": "Problemas con ecuaciones",
       "blocks": [
        {
         "t": "p",
         "text": "Para plantear un problema: <strong>1)</strong> elige qué es $x$, <strong>2)</strong> traduce cada frase, <strong>3)</strong> resuelve y <strong>4)</strong> responde lo que se pregunta (no siempre es $x$)."
        },
        {
         "t": "example",
         "statement": "La suma de tres números consecutivos es 87. ¿Cuál es el mayor?",
         "steps": [
          "Los números son $n$, $n + 1$ y $n + 2$.",
          "$3n + 3 = 87$, así que $n = 28$.",
          "El mayor es $n + 2$."
         ],
         "answer": "$30$"
        },
        {
         "t": "example",
         "statement": "Un taxi cobra $\\$400$ al subir y $\\$150$ por cada 200 m. Si un viaje costó $\\$3.400$, ¿cuántos metros se recorrieron?",
         "steps": [
          "Sea $t$ el número de tramos de 200 m: $400 + 150t = 3.400$.",
          "$150t = 3.000$, así que $t = 20$ tramos.",
          "$20 \\cdot 200 = 4.000$ m."
         ],
         "answer": "4.000 m (4 km)"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "El doble de un número, aumentado en 7, es 31. ¿Cuál es el número?",
           "a": "$12$",
           "sol": "$2x + 7 = 31$."
          },
          {
           "q": "Un padre tiene 3 veces la edad de su hijo y entre ambos suman 52 años. ¿Qué edad tiene el hijo?",
           "a": "13 años",
           "sol": "$x + 3x = 52$."
          },
          {
           "q": "Un rectángulo tiene perímetro 50 cm y su largo mide 5 cm más que el ancho. ¿Cuánto mide el ancho?",
           "a": "10 cm",
           "sol": "$2x + 2(x + 5) = 50$."
          },
          {
           "q": "Entre monedas de $\\$100$ y $\\$500$ hay 20 monedas que suman $\\$5.200$. ¿Cuántas son de $\\$500$?",
           "a": "8",
           "sol": "$100(20 - x) + 500x = 5.200$; $400x = 3.200$."
          },
          {
           "q": "Gasté la tercera parte de mi dinero y luego $\\$4.000$; me quedan $\\$8.000$. ¿Cuánto tenía?",
           "a": "$\\$18.000$",
           "sol": "$x - \\frac{x}{3} - 4.000 = 8.000$."
          }
         ]
        }
       ]
      },
      {
       "id": "7.3",
       "title": "Inecuaciones lineales",
       "blocks": [
        {
         "t": "p",
         "text": "Una inecuación usa $<$, $>$, $\\le$ o $\\ge$ en vez de $=$. Se resuelve casi igual que una ecuación, con <strong>una regla especial</strong>:"
        },
        {
         "t": "def",
         "title": "Regla de oro",
         "text": "Si se multiplica o divide por un número <strong>negativo</strong>, el signo de la desigualdad se invierte: si $-2x < 6$, entonces $x > -3$."
        },
        {
         "t": "table",
         "head": [
          "Desigualdad",
          "Intervalo",
          "En la recta"
         ],
         "rows": [
          [
           "$x > 2$",
           "$\\left]2, +\\infty\\right[$",
           "punto abierto en 2, hacia la derecha"
          ],
          [
           "$x \\le -1$",
           "$\\left]-\\infty, -1\\right]$",
           "punto lleno en $-1$, hacia la izquierda"
          ],
          [
           "$-1 < x \\le 3$",
           "$\\left]-1, 3\\right]$",
           "entre $-1$ (abierto) y 3 (lleno)"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Resuelve $5 - 3x \\ge 11$.",
         "steps": [
          "Restamos 5: $-3x \\ge 6$.",
          "Dividimos por $-3$ e invertimos el signo: $x \\le -2$."
         ],
         "answer": "$x \\le -2$, es decir, $\\left]-\\infty, -2\\right]$"
        },
        {
         "t": "mistake",
         "wrong": "$-x > 4 \\Rightarrow x > -4$",
         "right": "$-x > 4 \\Rightarrow x < -4$",
         "why": "Multiplicar por $-1$ invierte el signo. Compruébalo: $x = -5$ cumple $-(-5) = 5 > 4$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve $2x - 3 < 9$.",
           "a": "$x < 6$",
           "sol": "$2x < 12$."
          },
          {
           "q": "Resuelve $4 - 2x \\le 10$.",
           "a": "$x \\ge -3$",
           "sol": "$-2x \\le 6$; se invierte al dividir por $-2$."
          },
          {
           "q": "Resuelve $\\dfrac{x}{3} + 1 > 2$.",
           "a": "$x > 3$",
           "sol": "$\\frac{x}{3} > 1$."
          },
          {
           "q": "¿Cuál es el menor entero que cumple $3x + 2 > 14$?",
           "a": "$5$",
           "sol": "$x > 4$."
          },
          {
           "q": "Escribe como intervalo: $-2 \\le x < 5$.",
           "a": "$\\left[-2, 5\\right[$",
           "sol": "Cerrado en $-2$, abierto en 5."
          }
         ]
        }
       ]
      },
      {
       "id": "7.4",
       "title": "Problemas con inecuaciones",
       "blocks": [
        {
         "t": "p",
         "text": "Aparecen con frases como <strong>«a lo más»</strong> ($\\le$), <strong>«al menos»</strong> o <strong>«como mínimo»</strong> ($\\ge$), <strong>«más de»</strong> ($>$) y <strong>«menos de»</strong> ($<$). Al final, revisa si la respuesta debe ser un número entero."
        },
        {
         "t": "example",
         "statement": "Un ascensor soporta a lo más 600 kg. Si un operario de 80 kg lleva cajas de 40 kg, ¿cuántas cajas puede subir como máximo?",
         "steps": [
          "$80 + 40c \\le 600$.",
          "$40c \\le 520$, así que $c \\le 13$."
         ],
         "answer": "13 cajas"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Para aprobar se necesita promedio al menos 4,0. Tengo un 3,5 y un 4,0, y falta una nota (todas valen lo mismo). ¿Qué nota necesito como mínimo?",
           "a": "$4{,}5$",
           "sol": "$\\frac{3{,}5 + 4{,}0 + x}{3} \\ge 4$, $x \\ge 4{,}5$."
          },
          {
           "q": "Un plan cobra $\\$8.000$ fijos más $\\$50$ por minuto. Si tengo $\\$15.000$, ¿cuántos minutos puedo hablar como máximo?",
           "a": "140 minutos",
           "sol": "$8.000 + 50m \\le 15.000$."
          },
          {
           "q": "El triple de un número menos 5 es mayor que 16. ¿Cuál es el menor entero posible?",
           "a": "$8$",
           "sol": "$3x - 5 > 16$; $x > 7$."
          },
          {
           "q": "Una empresa A cobra $\\$20.000 + \\$300$ por km y otra B, $\\$500$ por km. ¿Desde cuántos km conviene A (es más barata)?",
           "a": "Más de 100 km",
           "sol": "$20.000 + 300k < 500k$; $k > 100$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "Sistemas de ecuaciones",
     "skills": [
      "Sistemas de ecuaciones"
     ],
     "sections": [
      {
       "id": "8.1",
       "title": "Métodos de resolución",
       "blocks": [
        {
         "t": "p",
         "text": "Un sistema $2 \\times 2$ son dos ecuaciones con dos incógnitas. La solución es el par $(x, y)$ que cumple <strong>ambas</strong> a la vez. Hay tres métodos; todos llegan al mismo resultado."
        },
        {
         "t": "table",
         "head": [
          "Método",
          "Qué se hace",
          "Conviene cuando…"
         ],
         "rows": [
          [
           "Sustitución",
           "Despejar una letra y reemplazarla en la otra ecuación",
           "una letra ya está casi despejada"
          ],
          [
           "Igualación",
           "Despejar la misma letra en ambas e igualar",
           "las dos están despejadas"
          ],
          [
           "Reducción",
           "Sumar o restar las ecuaciones para eliminar una letra",
           "los coeficientes son opuestos o fáciles de igualar"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Resuelve $\\begin{cases} 2x + y = 11 \\\\ x - y = 1 \\end{cases}$",
         "steps": [
          "Por reducción: sumamos las ecuaciones y se elimina $y$: $3x = 12$.",
          "$x = 4$.",
          "Reemplazamos en $x - y = 1$: $4 - y = 1$, así que $y = 3$."
         ],
         "answer": "$(x, y) = (4, 3)$"
        },
        {
         "t": "example",
         "statement": "Resuelve $\\begin{cases} y = 2x - 1 \\\\ 3x + 2y = 12 \\end{cases}$",
         "steps": [
          "Por sustitución: $3x + 2(2x - 1) = 12$.",
          "$7x - 2 = 12$, $x = 2$.",
          "$y = 2 \\cdot 2 - 1 = 3$."
         ],
         "answer": "$(2, 3)$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve: $x + y = 10$, $x - y = 4$.",
           "a": "$(7, 3)$",
           "sol": "Sumando: $2x = 14$."
          },
          {
           "q": "Resuelve: $3x + 2y = 16$, $x + 2y = 8$.",
           "a": "$(4, 2)$",
           "sol": "Restando: $2x = 8$."
          },
          {
           "q": "Resuelve: $y = x + 3$, $2x + y = 18$.",
           "a": "$(5, 8)$",
           "sol": "$2x + x + 3 = 18$."
          },
          {
           "q": "Resuelve: $2x - 3y = 1$, $4x + y = 9$.",
           "a": "$(2, 1)$",
           "sol": "Multiplica la 2.ª por 3 y suma: $14x = 28$."
          },
          {
           "q": "Si $x + y = 7$ y $x - y = 3$, ¿cuánto vale $x \\cdot y$?",
           "a": "$10$",
           "sol": "$x = 5$, $y = 2$."
          }
         ]
        }
       ]
      },
      {
       "id": "8.2",
       "title": "Problemas con sistemas",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando un problema tiene <strong>dos cantidades desconocidas</strong> y <strong>dos datos</strong> que las relacionan, plantea un sistema: una ecuación por cada dato."
        },
        {
         "t": "example",
         "statement": "En una boletería se vendieron 120 entradas: de adulto a $\\$5.000$ y de niño a $\\$3.000$. Se recaudaron $\\$480.000$. ¿Cuántas de adulto se vendieron?",
         "steps": [
          "Sean $a$ adultos y $n$ niños: $a + n = 120$ y $5.000a + 3.000n = 480.000$.",
          "De la 1.ª, $n = 120 - a$. Reemplazamos: $5.000a + 3.000(120 - a) = 480.000$.",
          "$2.000a = 120.000$, así que $a = 60$."
         ],
         "answer": "60 entradas de adulto"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Dos números suman 45 y su diferencia es 9. ¿Cuáles son?",
           "a": "27 y 18",
           "sol": "$x + y = 45$, $x - y = 9$."
          },
          {
           "q": "3 cuadernos y 2 lápices cuestan $\\$5.300$; 1 cuaderno y 4 lápices, $\\$3.100$. ¿Cuánto cuesta un cuaderno?",
           "a": "$\\$1.500$",
           "sol": "Lápiz: $\\$400$."
          },
          {
           "q": "En una granja hay gallinas y conejos: 30 cabezas y 84 patas. ¿Cuántos conejos hay?",
           "a": "12",
           "sol": "$g + c = 30$, $2g + 4c = 84$."
          },
          {
           "q": "Hace 5 años, la edad de Marta era el doble que la de Luis. Hoy suman 40 años. ¿Qué edad tiene Marta hoy?",
           "a": "25 años",
           "sol": "$m + l = 40$ y $m - 5 = 2(l - 5)$."
          }
         ]
        }
       ]
      },
      {
       "id": "8.3",
       "title": "¿Cuántas soluciones tiene?",
       "blocks": [
        {
         "t": "p",
         "text": "Cada ecuación de un sistema es una recta en el plano. La solución es donde se cortan. Por eso hay tres posibilidades:"
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 300 220\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"57.0\" y1=\"26\" x2=\"57.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"88.0\" y1=\"26\" x2=\"88.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"119.0\" y1=\"26\" x2=\"119.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"150.0\" y1=\"26\" x2=\"150.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"181.0\" y1=\"26\" x2=\"181.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"212.0\" y1=\"26\" x2=\"212.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"243.0\" y1=\"26\" x2=\"243.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"274.0\" y1=\"26\" x2=\"274.0\" y2=\"194\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"194.0\" x2=\"274\" y2=\"194.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"170.0\" x2=\"274\" y2=\"170.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"146.0\" x2=\"274\" y2=\"146.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"122.0\" x2=\"274\" y2=\"122.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"98.0\" x2=\"274\" y2=\"98.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"74.0\" x2=\"274\" y2=\"74.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"50.0\" x2=\"274\" y2=\"50.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"274\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"146.0\" x2=\"282\" y2=\"146.0\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"119.0\" y1=\"202\" x2=\"119.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"278\" y=\"140.0\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"125.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"57.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"88.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"150.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"181.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"212.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"243.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"274.0\" y=\"161.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"113.0\" y=\"198.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"113.0\" y=\"174.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"113.0\" y=\"126.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"113.0\" y=\"102.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"113.0\" y=\"78.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"113.0\" y=\"54.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"113.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><clipPath id=\"clip2300220-35\"><rect x=\"26\" y=\"26\" width=\"248\" height=\"168\"/></clipPath><polyline clip-path=\"url(#clip2300220-35)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,194.0 27.5,192.8 29.1,191.6 30.6,190.4 32.2,189.2 33.8,188.0 35.3,186.8 36.9,185.6 38.4,184.4 40.0,183.2 41.5,182.0 43.0,180.8 44.6,179.6 46.1,178.4 47.7,177.2 49.2,176.0 50.8,174.8 52.4,173.6 53.9,172.4 55.5,171.2 57.0,170.0 58.6,168.8 60.1,167.6 61.6,166.4 63.2,165.2 64.8,164.0 66.3,162.8 67.8,161.6 69.4,160.4 70.9,159.2 72.5,158.0 74.1,156.8 75.6,155.6 77.2,154.4 78.7,153.2 80.2,152.0 81.8,150.8 83.3,149.6 84.9,148.4 86.4,147.2 88.0,146.0 89.5,144.8 91.1,143.6 92.6,142.4 94.2,141.2 95.8,140.0 97.3,138.8 98.9,137.6 100.4,136.4 102.0,135.2 103.5,134.0 105.0,132.8 106.6,131.6 108.1,130.4 109.7,129.2 111.2,128.0 112.8,126.8 114.4,125.6 115.9,124.4 117.5,123.2 119.0,122.0 120.5,120.8 122.1,119.6 123.6,118.4 125.2,117.2 126.8,116.0 128.3,114.8 129.9,113.6 131.4,112.4 132.9,111.2 134.5,110.0 136.1,108.8 137.6,107.6 139.1,106.4 140.7,105.2 142.2,104.0 143.8,102.8 145.4,101.6 146.9,100.4 148.4,99.2 150.0,98.0 151.6,96.8 153.1,95.6 154.7,94.4 156.2,93.2 157.8,92.0 159.3,90.8 160.8,89.6 162.4,88.4 164.0,87.2 165.5,86.0 167.0,84.8 168.6,83.6 170.2,82.4 171.7,81.2 173.2,80.0 174.8,78.8 176.3,77.6 177.9,76.4 179.5,75.2 181.0,74.0 182.5,72.8 184.1,71.6 185.7,70.4 187.2,69.2 188.8,68.0 190.3,66.8 191.8,65.6 193.4,64.4 195.0,63.2 196.5,62.0 198.0,60.8 199.6,59.6 201.2,58.4 202.7,57.2 204.2,56.0 205.8,54.8 207.3,53.6 208.9,52.4 210.5,51.2 212.0,50.0 213.5,48.8 215.1,47.6 216.7,46.4 218.2,45.2 219.8,44.0 221.3,42.8 222.8,41.6 224.4,40.4 226.0,39.2 227.5,38.0 229.0,36.8 230.6,35.6 232.2,34.4 233.7,33.2 235.2,32.0 236.8,30.8 238.3,29.6 239.9,28.4 241.5,27.2 243.0,26.0 244.5,24.8 246.1,23.6 247.7,22.4 249.2,21.2 250.8,20.0 252.3,18.8 253.8,17.6 255.4,16.4 257.0,15.2 258.5,14.0 260.0,12.8 261.6,11.6 263.1,10.4 264.7,9.2 266.2,8.0 267.8,6.8 269.4,5.6 270.9,4.4 272.5,3.2 274.0,2.0\"/><polyline clip-path=\"url(#clip2300220-35)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,2.0 27.5,3.2 29.1,4.4 30.6,5.6 32.2,6.8 33.8,8.0 35.3,9.2 36.9,10.4 38.4,11.6 40.0,12.8 41.5,14.0 43.0,15.2 44.6,16.4 46.1,17.6 47.7,18.8 49.2,20.0 50.8,21.2 52.4,22.4 53.9,23.6 55.5,24.8 57.0,26.0 58.6,27.2 60.1,28.4 61.6,29.6 63.2,30.8 64.8,32.0 66.3,33.2 67.8,34.4 69.4,35.6 70.9,36.8 72.5,38.0 74.1,39.2 75.6,40.4 77.2,41.6 78.7,42.8 80.2,44.0 81.8,45.2 83.3,46.4 84.9,47.6 86.4,48.8 88.0,50.0 89.5,51.2 91.1,52.4 92.6,53.6 94.2,54.8 95.8,56.0 97.3,57.2 98.9,58.4 100.4,59.6 102.0,60.8 103.5,62.0 105.0,63.2 106.6,64.4 108.1,65.6 109.7,66.8 111.2,68.0 112.8,69.2 114.4,70.4 115.9,71.6 117.5,72.8 119.0,74.0 120.5,75.2 122.1,76.4 123.6,77.6 125.2,78.8 126.8,80.0 128.3,81.2 129.9,82.4 131.4,83.6 132.9,84.8 134.5,86.0 136.1,87.2 137.6,88.4 139.1,89.6 140.7,90.8 142.2,92.0 143.8,93.2 145.4,94.4 146.9,95.6 148.4,96.8 150.0,98.0 151.6,99.2 153.1,100.4 154.7,101.6 156.2,102.8 157.8,104.0 159.3,105.2 160.8,106.4 162.4,107.6 164.0,108.8 165.5,110.0 167.0,111.2 168.6,112.4 170.2,113.6 171.7,114.8 173.2,116.0 174.8,117.2 176.3,118.4 177.9,119.6 179.5,120.8 181.0,122.0 182.5,123.2 184.1,124.4 185.7,125.6 187.2,126.8 188.8,128.0 190.3,129.2 191.8,130.4 193.4,131.6 195.0,132.8 196.5,134.0 198.0,135.2 199.6,136.4 201.2,137.6 202.7,138.8 204.2,140.0 205.8,141.2 207.3,142.4 208.9,143.6 210.5,144.8 212.0,146.0 213.5,147.2 215.1,148.4 216.7,149.6 218.2,150.8 219.8,152.0 221.3,153.2 222.8,154.4 224.4,155.6 226.0,156.8 227.5,158.0 229.0,159.2 230.6,160.4 232.2,161.6 233.7,162.8 235.2,164.0 236.8,165.2 238.3,166.4 239.9,167.6 241.5,168.8 243.0,170.0 244.5,171.2 246.1,172.4 247.7,173.6 249.2,174.8 250.8,176.0 252.3,177.2 253.8,178.4 255.4,179.6 257.0,180.8 258.5,182.0 260.0,183.2 261.6,184.4 263.1,185.6 264.7,186.8 266.2,188.0 267.8,189.2 269.4,190.4 270.9,191.6 272.5,192.8 274.0,194.0\"/><circle cx=\"150.0\" cy=\"98.0\" r=\"4\" fill=\"#A8322A\"/><text x=\"157.0\" y=\"91.0\" font-size=\"12\" fill=\"#A8322A\">(1, 2)</text></svg>",
         "caption": "Rectas que se cortan: una solución."
        },
        {
         "t": "table",
         "head": [
          "Las rectas…",
          "Soluciones",
          "Se reconoce porque…"
         ],
         "rows": [
          [
           "se cortan en un punto",
           "una",
           "tienen distinta pendiente"
          ],
          [
           "son paralelas",
           "ninguna",
           "misma pendiente y distinto coeficiente de posición"
          ],
          [
           "son la misma recta",
           "infinitas",
           "una ecuación es múltiplo de la otra"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "¿Cuántas soluciones tiene $\\begin{cases} 2x + 4y = 6 \\\\ x + 2y = 5 \\end{cases}$?",
         "steps": [
          "La primera ecuación, dividida por 2, es $x + 2y = 3$.",
          "Entonces $x + 2y$ tendría que valer 3 y 5 a la vez: imposible."
         ],
         "answer": "Ninguna: las rectas son paralelas"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuántas soluciones tiene: $x + y = 4$ y $2x + 2y = 8$?",
           "a": "Infinitas",
           "sol": "La 2.ª es el doble de la 1.ª."
          },
          {
           "q": "¿Cuántas soluciones tiene: $y = 3x + 1$ e $y = 3x - 2$?",
           "a": "Ninguna",
           "sol": "Misma pendiente, distinto coeficiente de posición."
          },
          {
           "q": "¿Cuántas soluciones tiene: $y = x$ e $y = -x + 4$?",
           "a": "Una: $(2, 2)$",
           "sol": "Pendientes distintas."
          },
          {
           "q": "¿Qué valor de $k$ hace que $\\begin{cases} x + ky = 1 \\\\ 2x + 6y = 5 \\end{cases}$ no tenga solución?",
           "a": "$k = 3$",
           "sol": "Con $k = 3$, la 2.ª sería $2(x + 3y) = 5$, pero $2(x + 3y) = 2$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 9,
     "title": "Función lineal y afín",
     "skills": [
      "Funciones lineales",
      "Evaluación de funciones",
      "Funciones",
      "Modelación lineal"
     ],
     "sections": [
      {
       "id": "9.1",
       "title": "Concepto de función",
       "blocks": [
        {
         "t": "def",
         "title": "Función",
         "text": "Una función $f$ asigna a cada valor $x$ de un conjunto (el <strong>dominio</strong>) <strong>exactamente un</strong> valor $f(x)$. Al conjunto de valores que toma $f(x)$ se le llama <strong>recorrido</strong>."
        },
        {
         "t": "p",
         "text": "Evaluar una función es reemplazar: si $f(x) = 3x - 2$, entonces $f(4) = 3 \\cdot 4 - 2 = 10$. Se dice que 10 es la <strong>imagen</strong> de 4, y 4 es la <strong>preimagen</strong> de 10."
        },
        {
         "t": "example",
         "statement": "Si $f(x) = x^2 - 2x$, calcula $f(-3) + f(2)$.",
         "steps": [
          "$f(-3) = 9 + 6 = 15$.",
          "$f(2) = 4 - 4 = 0$."
         ],
         "answer": "$15$"
        },
        {
         "t": "note",
         "text": "En un gráfico, una curva es función si <strong>cualquier recta vertical</strong> la corta a lo más una vez."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si $f(x) = 5 - 2x$, ¿cuánto es $f(-3)$?",
           "a": "$11$",
           "sol": "$5 + 6$."
          },
          {
           "q": "Si $g(x) = \\dfrac{x + 1}{2}$, ¿para qué $x$ se cumple $g(x) = 6$?",
           "a": "$x = 11$",
           "sol": "$x + 1 = 12$."
          },
          {
           "q": "Si $h(x) = x^2 + 1$, ¿cuánto es $h(3) - h(-3)$?",
           "a": "$0$",
           "sol": "Ambos valen 10."
          },
          {
           "q": "Si $f(x) = 2x + 1$, ¿cuánto es $f(f(1))$?",
           "a": "$7$",
           "sol": "$f(1) = 3$ y $f(3) = 7$."
          }
         ]
        }
       ]
      },
      {
       "id": "9.2",
       "title": "Función lineal y afín",
       "blocks": [
        {
         "t": "math",
         "lines": [
          "\\text{Lineal: } f(x) = mx \\qquad \\text{Afín: } f(x) = mx + n"
         ]
        },
        {
         "t": "list",
         "items": [
          "$m$ es la <strong>pendiente</strong>: cuánto sube (o baja) $y$ cuando $x$ aumenta en 1. Si $m > 0$, la recta sube; si $m < 0$, baja; si $m = 0$, es horizontal.",
          "$n$ es el <strong>coeficiente de posición</strong>: el punto donde la recta corta al eje $y$, $(0, n)$.",
          "La función lineal es una afín con $n = 0$: siempre pasa por el origen."
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 280\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"62.4\" y1=\"26\" x2=\"62.4\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"98.9\" y1=\"26\" x2=\"98.9\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"135.3\" y1=\"26\" x2=\"135.3\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"171.8\" y1=\"26\" x2=\"171.8\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"208.2\" y1=\"26\" x2=\"208.2\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"244.7\" y1=\"26\" x2=\"244.7\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"281.1\" y1=\"26\" x2=\"281.1\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"317.6\" y1=\"26\" x2=\"317.6\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"254.0\" x2=\"354\" y2=\"254.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"231.2\" x2=\"354\" y2=\"231.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"208.4\" x2=\"354\" y2=\"208.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"185.6\" x2=\"354\" y2=\"185.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"162.8\" x2=\"354\" y2=\"162.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"140.0\" x2=\"354\" y2=\"140.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"117.2\" x2=\"354\" y2=\"117.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"94.4\" x2=\"354\" y2=\"94.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"71.6\" x2=\"354\" y2=\"71.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"48.8\" x2=\"354\" y2=\"48.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"162.8\" x2=\"362\" y2=\"162.8\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"171.8\" y1=\"262\" x2=\"171.8\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"156.8\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"177.8\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><text x=\"62.4\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"98.9\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"135.3\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"208.2\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"244.7\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"281.1\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"317.6\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"354.0\" y=\"177.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"165.8\" y=\"258.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"165.8\" y=\"235.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"165.8\" y=\"212.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"165.8\" y=\"189.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"165.8\" y=\"144.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"165.8\" y=\"121.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"165.8\" y=\"98.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"165.8\" y=\"75.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"165.8\" y=\"52.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"165.8\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><clipPath id=\"clip2380280-46\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"228\"/></clipPath><polyline clip-path=\"url(#clip2380280-46)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,322.4 28.0,319.8 30.1,317.3 32.2,314.7 34.2,312.1 36.2,309.6 38.3,307.0 40.3,304.4 42.4,301.9 44.5,299.3 46.5,296.8 48.5,294.2 50.6,291.6 52.7,289.1 54.7,286.5 56.8,283.9 58.8,281.4 60.8,278.8 62.9,276.2 65.0,273.7 67.0,271.1 69.0,268.5 71.1,266.0 73.2,263.4 75.2,260.8 77.2,258.3 79.3,255.7 81.3,253.1 83.4,250.6 85.5,248.0 87.5,245.4 89.5,242.9 91.6,240.3 93.7,237.8 95.7,235.2 97.8,232.6 99.8,230.1 101.8,227.5 103.9,224.9 106.0,222.4 108.0,219.8 110.0,217.2 112.1,214.7 114.2,212.1 116.2,209.5 118.2,207.0 120.3,204.4 122.3,201.8 124.4,199.3 126.5,196.7 128.5,194.2 130.6,191.6 132.6,189.0 134.7,186.5 136.7,183.9 138.8,181.3 140.8,178.8 142.8,176.2 144.9,173.6 146.9,171.1 149.0,168.5 151.1,165.9 153.1,163.4 155.2,160.8 157.2,158.2 159.2,155.7 161.3,153.1 163.3,150.5 165.4,148.0 167.5,145.4 169.5,142.9 171.5,140.3 173.6,137.7 175.7,135.2 177.7,132.6 179.8,130.0 181.8,127.5 183.8,124.9 185.9,122.3 187.9,119.8 190.0,117.2 192.1,114.6 194.1,112.1 196.2,109.5 198.2,106.9 200.2,104.4 202.3,101.8 204.3,99.2 206.4,96.7 208.4,94.1 210.5,91.5 212.6,89.0 214.6,86.4 216.7,83.9 218.7,81.3 220.8,78.7 222.8,76.2 224.8,73.6 226.9,71.0 228.9,68.5 231.0,65.9 233.1,63.3 235.1,60.8 237.2,58.2 239.2,55.6 241.2,53.1 243.3,50.5 245.3,47.9 247.4,45.4 249.4,42.8 251.5,40.2 253.6,37.7 255.6,35.1 257.6,32.6 259.7,30.0 261.8,27.4 263.8,24.9 265.9,22.3 267.9,19.7 269.9,17.2 272.0,14.6 274.1,12.0 276.1,9.5 278.1,6.9 280.2,4.3 282.2,1.8 284.3,-0.8 286.3,-3.4 288.4,-5.9 290.4,-8.5 292.5,-11.1 294.6,-13.6 296.6,-16.2 298.7,-18.7 300.7,-21.3 302.8,-23.9 304.8,-26.4 306.8,-29.0 308.9,-31.6 310.9,-34.1 313.0,-36.7 315.1,-39.3 317.1,-41.8 319.1,-44.4 321.2,-47.0 323.2,-49.5 325.3,-52.1 327.4,-54.7 329.4,-57.2 331.4,-59.8 333.5,-62.3 335.6,-64.9 337.6,-67.5 339.6,-70.0 341.7,-72.6 343.8,-75.2 345.8,-77.7 347.9,-80.3 349.9,-82.9 351.9,-85.4 354.0,-88.0\"/><text x=\"340.9\" y=\"31.7\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">y = 2x + 1</text><polyline clip-path=\"url(#clip2380280-46)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,48.8 28.0,49.4 30.1,50.1 32.2,50.7 34.2,51.4 36.2,52.0 38.3,52.6 40.3,53.3 42.4,53.9 44.5,54.6 46.5,55.2 48.5,55.9 50.6,56.5 52.7,57.1 54.7,57.8 56.8,58.4 58.8,59.1 60.8,59.7 62.9,60.3 65.0,61.0 67.0,61.6 69.0,62.3 71.1,62.9 73.2,63.5 75.2,64.2 77.2,64.8 79.3,65.5 81.3,66.1 83.4,66.8 85.5,67.4 87.5,68.0 89.5,68.7 91.6,69.3 93.7,70.0 95.7,70.6 97.8,71.2 99.8,71.9 101.8,72.5 103.9,73.2 106.0,73.8 108.0,74.5 110.0,75.1 112.1,75.7 114.2,76.4 116.2,77.0 118.2,77.7 120.3,78.3 122.3,78.9 124.4,79.6 126.5,80.2 128.5,80.9 130.6,81.5 132.6,82.1 134.7,82.8 136.7,83.4 138.8,84.1 140.8,84.7 142.8,85.4 144.9,86.0 146.9,86.6 149.0,87.3 151.1,87.9 153.1,88.6 155.2,89.2 157.2,89.8 159.2,90.5 161.3,91.1 163.3,91.8 165.4,92.4 167.5,93.0 169.5,93.7 171.5,94.3 173.6,95.0 175.7,95.6 177.7,96.3 179.8,96.9 181.8,97.5 183.8,98.2 185.9,98.8 187.9,99.5 190.0,100.1 192.1,100.7 194.1,101.4 196.2,102.0 198.2,102.7 200.2,103.3 202.3,103.9 204.3,104.6 206.4,105.2 208.4,105.9 210.5,106.5 212.6,107.2 214.6,107.8 216.7,108.4 218.7,109.1 220.8,109.7 222.8,110.4 224.8,111.0 226.9,111.6 228.9,112.3 231.0,112.9 233.1,113.6 235.1,114.2 237.2,114.8 239.2,115.5 241.2,116.1 243.3,116.8 245.3,117.4 247.4,118.1 249.4,118.7 251.5,119.3 253.6,120.0 255.6,120.6 257.6,121.3 259.7,121.9 261.8,122.5 263.8,123.2 265.9,123.8 267.9,124.5 269.9,125.1 272.0,125.8 274.1,126.4 276.1,127.0 278.1,127.7 280.2,128.3 282.2,129.0 284.3,129.6 286.3,130.2 288.4,130.9 290.4,131.5 292.5,132.2 294.6,132.8 296.6,133.4 298.7,134.1 300.7,134.7 302.8,135.4 304.8,136.0 306.8,136.7 308.9,137.3 310.9,137.9 313.0,138.6 315.1,139.2 317.1,139.9 319.1,140.5 321.2,141.1 323.2,141.8 325.3,142.4 327.4,143.1 329.4,143.7 331.4,144.3 333.5,145.0 335.6,145.6 337.6,146.3 339.6,146.9 341.7,147.6 343.8,148.2 345.8,148.8 347.9,149.5 349.9,150.1 351.9,150.8 354.0,151.4\"/><text x=\"340.9\" y=\"139.3\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\" text-anchor=\"end\">y = −x/2 + 3</text><circle cx=\"171.8\" cy=\"140.0\" r=\"4\" fill=\"#A8322A\"/><text x=\"178.8\" y=\"133.0\" font-size=\"12\" fill=\"#A8322A\">n = 1</text><circle cx=\"171.8\" cy=\"94.4\" r=\"4\" fill=\"#A8322A\"/><text x=\"178.8\" y=\"87.4\" font-size=\"12\" fill=\"#A8322A\">n = 3</text></svg>",
         "caption": "Dos funciones afines: una con pendiente positiva y otra con pendiente negativa."
        },
        {
         "t": "math",
         "lines": [
          "m = \\frac{y_2 - y_1}{x_2 - x_1}"
         ]
        },
        {
         "t": "example",
         "statement": "Encuentra la función afín que pasa por $(1, 5)$ y $(3, 9)$.",
         "steps": [
          "Pendiente: $m = \\frac{9 - 5}{3 - 1} = 2$.",
          "Reemplazamos $(1, 5)$ en $y = 2x + n$: $5 = 2 + n$, así que $n = 3$."
         ],
         "answer": "$f(x) = 2x + 3$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es la pendiente y el coeficiente de posición de $f(x) = -3x + 7$?",
           "a": "$m = -3$, $n = 7$",
           "sol": "Se leen directamente."
          },
          {
           "q": "¿Cuál es la pendiente de la recta que pasa por $(2, 1)$ y $(6, 9)$?",
           "a": "$2$",
           "sol": "$\\frac{9 - 1}{6 - 2}$."
          },
          {
           "q": "¿Dónde corta al eje $x$ la recta $y = 2x - 8$?",
           "a": "En $(4, 0)$",
           "sol": "$2x - 8 = 0$."
          },
          {
           "q": "¿Qué función afín pasa por $(0, -2)$ y tiene pendiente $\\frac{1}{2}$?",
           "a": "$f(x) = \\frac{1}{2}x - 2$",
           "sol": "$n = -2$."
          },
          {
           "q": "¿El punto $(3, 4)$ pertenece a $y = 3x - 5$?",
           "a": "Sí",
           "sol": "$3 \\cdot 3 - 5 = 4$."
          }
         ]
        }
       ]
      },
      {
       "id": "9.3",
       "title": "Problemas con funciones afines",
       "blocks": [
        {
         "t": "p",
         "text": "Muchas situaciones tienen un <strong>valor fijo</strong> (el coeficiente de posición) y un <strong>valor que cambia a ritmo constante</strong> (la pendiente): tarifas, sueldos con comisión, estanques que se llenan o se vacían."
        },
        {
         "t": "example",
         "statement": "Un estanque tiene 500 litros y se vacía a razón de 20 litros por minuto. ¿En cuánto tiempo queda vacío?",
         "steps": [
          "Litros que quedan: $V(t) = 500 - 20t$.",
          "Vacío cuando $V(t) = 0$: $20t = 500$."
         ],
         "answer": "25 minutos"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un gasfíter cobra $\\$15.000$ por visita más $\\$12.000$ por hora. Escribe el costo $C$ en función de las horas $h$.",
           "a": "$C(h) = 12.000h + 15.000$",
           "sol": "Fijo $\\$15.000$, pendiente $\\$12.000$."
          },
          {
           "q": "Con la función anterior, ¿cuánto cuesta un trabajo de 3 horas?",
           "a": "$\\$51.000$",
           "sol": "$36.000 + 15.000$."
          },
          {
           "q": "Una vela de 30 cm se consume 2 cm por hora. ¿Cuánto mide después de 6 horas?",
           "a": "18 cm",
           "sol": "$30 - 2 \\cdot 6$."
          },
          {
           "q": "Un vendedor gana $\\$400.000$ más el $5\\,\\%$ de lo que vende. ¿Cuánto debe vender para ganar $\\$650.000$?",
           "a": "$\\$5.000.000$",
           "sol": "$0{,}05v = 250.000$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "Función cuadrática",
     "skills": [
      "Funciones cuadráticas",
      "Ecuaciones cuadráticas"
     ],
     "sections": [
      {
       "id": "10.1",
       "title": "Ecuación de segundo grado",
       "blocks": [
        {
         "t": "p",
         "text": "Una ecuación de la forma $ax^2 + bx + c = 0$ con $a \\neq 0$ puede tener dos, una o ninguna solución real. Hay dos formas principales de resolverla:"
        },
        {
         "t": "list",
         "items": [
          "<strong>Factorizando</strong>, si es fácil: si un producto vale 0, alguno de los factores vale 0.",
          "<strong>Con la fórmula general</strong>, que sirve siempre:"
         ]
        },
        {
         "t": "math",
         "lines": [
          "x = \\frac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
         ]
        },
        {
         "t": "table",
         "head": [
          "Discriminante $\\Delta = b^2 - 4ac$",
          "Soluciones reales"
         ],
         "rows": [
          [
           "$\\Delta > 0$",
           "dos soluciones distintas"
          ],
          [
           "$\\Delta = 0$",
           "una solución (repetida)"
          ],
          [
           "$\\Delta < 0$",
           "ninguna"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Resuelve $x^2 - 5x + 6 = 0$.",
         "steps": [
          "Factorizamos: $(x - 2)(x - 3) = 0$.",
          "Entonces $x - 2 = 0$ o $x - 3 = 0$."
         ],
         "answer": "$x = 2$ o $x = 3$"
        },
        {
         "t": "example",
         "statement": "Resuelve $2x^2 + 3x - 2 = 0$.",
         "steps": [
          "$a = 2$, $b = 3$, $c = -2$; $\\Delta = 9 + 16 = 25$.",
          "$x = \\frac{-3 \\pm 5}{4}$."
         ],
         "answer": "$x = \\frac{1}{2}$ o $x = -2$"
        },
        {
         "t": "mistake",
         "wrong": "$x^2 = 9 \\Rightarrow x = 3$",
         "right": "$x^2 = 9 \\Rightarrow x = 3$ o $x = -3$",
         "why": "Los dos números al cuadrado dan 9."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve $x^2 - 16 = 0$.",
           "a": "$x = 4$ o $x = -4$",
           "sol": "$(x + 4)(x - 4) = 0$."
          },
          {
           "q": "Resuelve $x^2 + 2x - 15 = 0$.",
           "a": "$x = 3$ o $x = -5$",
           "sol": "$(x + 5)(x - 3) = 0$."
          },
          {
           "q": "Resuelve $3x^2 - 12x = 0$.",
           "a": "$x = 0$ o $x = 4$",
           "sol": "$3x(x - 4) = 0$."
          },
          {
           "q": "¿Cuántas soluciones reales tiene $x^2 + 4x + 5 = 0$?",
           "a": "Ninguna",
           "sol": "$\\Delta = 16 - 20 = -4 < 0$."
          },
          {
           "q": "¿Para qué valor de $k$ la ecuación $x^2 - 6x + k = 0$ tiene una sola solución?",
           "a": "$k = 9$",
           "sol": "$\\Delta = 36 - 4k = 0$."
          }
         ]
        }
       ]
      },
      {
       "id": "10.2",
       "title": "Gráfico de la función cuadrática",
       "blocks": [
        {
         "t": "p",
         "text": "El gráfico de $f(x) = ax^2 + bx + c$ es una <strong>parábola</strong>. Con cuatro datos se dibuja casi sola:"
        },
        {
         "t": "table",
         "head": [
          "Elemento",
          "Cómo se obtiene"
         ],
         "rows": [
          [
           "Concavidad",
           "$a > 0$: abre hacia arriba (∪); $a < 0$: hacia abajo (∩)"
          ],
          [
           "Corte con el eje $y$",
           "el punto $(0, c)$"
          ],
          [
           "Ceros (cortes con el eje $x$)",
           "las soluciones de $ax^2 + bx + c = 0$"
          ],
          [
           "Vértice",
           "$x_v = \\dfrac{-b}{2a}$ e $y_v = f(x_v)$"
          ]
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 280\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"67.0\" y1=\"26\" x2=\"67.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"108.0\" y1=\"26\" x2=\"108.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"149.0\" y1=\"26\" x2=\"149.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.0\" y1=\"26\" x2=\"231.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"272.0\" y1=\"26\" x2=\"272.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"313.0\" y1=\"26\" x2=\"313.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"254\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"254.0\" x2=\"354\" y2=\"254.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"233.3\" x2=\"354\" y2=\"233.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"212.5\" x2=\"354\" y2=\"212.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"191.8\" x2=\"354\" y2=\"191.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"171.1\" x2=\"354\" y2=\"171.1\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"150.4\" x2=\"354\" y2=\"150.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"129.6\" x2=\"354\" y2=\"129.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"108.9\" x2=\"354\" y2=\"108.9\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"88.2\" x2=\"354\" y2=\"88.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"67.5\" x2=\"354\" y2=\"67.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"46.7\" x2=\"354\" y2=\"46.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"150.4\" x2=\"362\" y2=\"150.4\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"149.0\" y1=\"262\" x2=\"149.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"144.4\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"155.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"67.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"108.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"190.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"231.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"272.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"313.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"354.0\" y=\"165.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"143.0\" y=\"258.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-5</text><text x=\"143.0\" y=\"237.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"143.0\" y=\"216.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"143.0\" y=\"195.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"143.0\" y=\"175.1\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"143.0\" y=\"133.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"143.0\" y=\"112.9\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"143.0\" y=\"92.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"143.0\" y=\"71.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"143.0\" y=\"50.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"143.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><clipPath id=\"clip1380280-36\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"228\"/></clipPath><polyline clip-path=\"url(#clip1380280-36)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,-98.4 28.0,-90.1 30.1,-82.0 32.1,-74.0 34.2,-66.0 36.2,-58.2 38.3,-50.5 40.4,-42.9 42.4,-35.4 44.5,-27.9 46.5,-20.6 48.5,-13.4 50.6,-6.3 52.6,0.7 54.7,7.6 56.8,14.3 58.8,21.0 60.9,27.6 62.9,34.1 65.0,40.5 67.0,46.7 69.1,52.9 71.1,59.0 73.2,64.9 75.2,70.8 77.2,76.5 79.3,82.2 81.3,87.7 83.4,93.2 85.4,98.5 87.5,103.7 89.6,108.9 91.6,113.9 93.6,118.8 95.7,123.6 97.8,128.3 99.8,133.0 101.9,137.5 103.9,141.9 106.0,146.2 108.0,150.4 110.0,154.5 112.1,158.4 114.1,162.3 116.2,166.1 118.2,169.8 120.3,173.4 122.4,176.8 124.4,180.2 126.5,183.5 128.5,186.6 130.6,189.7 132.6,192.6 134.6,195.5 136.7,198.2 138.8,200.9 140.8,203.4 142.9,205.9 144.9,208.2 146.9,210.4 149.0,212.5 151.1,214.6 153.1,216.5 155.2,218.3 157.2,220.0 159.2,221.6 161.3,223.1 163.3,224.5 165.4,225.8 167.5,227.0 169.5,228.1 171.5,229.1 173.6,230.0 175.7,230.7 177.7,231.4 179.8,232.0 181.8,232.4 183.8,232.8 185.9,233.1 188.0,233.2 190.0,233.3 192.0,233.2 194.1,233.1 196.2,232.8 198.2,232.4 200.2,232.0 202.3,231.4 204.3,230.7 206.4,230.0 208.5,229.1 210.5,228.1 212.5,227.0 214.6,225.8 216.7,224.5 218.7,223.1 220.8,221.6 222.8,220.0 224.8,218.3 226.9,216.5 229.0,214.6 231.0,212.5 233.0,210.4 235.1,208.2 237.2,205.9 239.2,203.4 241.2,200.9 243.3,198.2 245.3,195.5 247.4,192.6 249.5,189.7 251.5,186.6 253.5,183.5 255.6,180.2 257.6,176.8 259.7,173.4 261.8,169.8 263.8,166.1 265.9,162.3 267.9,158.4 270.0,154.5 272.0,150.4 274.0,146.2 276.1,141.9 278.1,137.5 280.2,133.0 282.2,128.3 284.3,123.6 286.3,118.8 288.4,113.9 290.4,108.9 292.5,103.7 294.6,98.5 296.6,93.2 298.7,87.7 300.7,82.2 302.8,76.5 304.8,70.8 306.8,64.9 308.9,59.0 310.9,52.9 313.0,46.7 315.1,40.5 317.1,34.1 319.2,27.6 321.2,21.0 323.2,14.3 325.3,7.6 327.3,0.7 329.4,-6.3 331.4,-13.4 333.5,-20.6 335.6,-27.9 337.6,-35.4 339.7,-42.9 341.7,-50.5 343.8,-58.2 345.8,-66.0 347.8,-74.0 349.9,-82.0 351.9,-90.1 354.0,-98.4\"/><text x=\"340.9\" y=\"30.4\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">f(x) = x² − 2x − 3</text><circle cx=\"108.0\" cy=\"150.4\" r=\"4\" fill=\"#A8322A\"/><text x=\"115.0\" y=\"143.4\" font-size=\"12\" fill=\"#A8322A\">−1</text><circle cx=\"272.0\" cy=\"150.4\" r=\"4\" fill=\"#A8322A\"/><text x=\"279.0\" y=\"143.4\" font-size=\"12\" fill=\"#A8322A\">3</text><circle cx=\"190.0\" cy=\"233.3\" r=\"4\" fill=\"#A8322A\"/><text x=\"197.0\" y=\"226.3\" font-size=\"12\" fill=\"#A8322A\">V(1, −4)</text><circle cx=\"149.0\" cy=\"212.5\" r=\"4\" fill=\"#A8322A\"/></svg>",
         "caption": "Parábola con ceros en $-1$ y $3$, y vértice en $(1, -4)$."
        },
        {
         "t": "example",
         "statement": "Encuentra el vértice de $f(x) = x^2 - 2x - 3$.",
         "steps": [
          "$x_v = \\frac{-(-2)}{2 \\cdot 1} = 1$.",
          "$y_v = f(1) = 1 - 2 - 3 = -4$."
         ],
         "answer": "$V = (1, -4)$"
        },
        {
         "t": "note",
         "text": "El eje de simetría es la recta vertical $x = x_v$. Los ceros quedan a la misma distancia de él: aquí, $-1$ y $3$ están a 2 unidades de $x = 1$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Hacia dónde abre $f(x) = -2x^2 + 3x + 1$?",
           "a": "Hacia abajo",
           "sol": "$a = -2 < 0$."
          },
          {
           "q": "¿Dónde corta al eje $y$ la parábola $f(x) = x^2 + 4x - 7$?",
           "a": "En $(0, -7)$",
           "sol": "Es el valor de $c$."
          },
          {
           "q": "Encuentra el vértice de $f(x) = x^2 + 6x + 5$.",
           "a": "$(-3, -4)$",
           "sol": "$x_v = -3$; $f(-3) = 9 - 18 + 5$."
          },
          {
           "q": "¿Cuáles son los ceros de $f(x) = x^2 - x - 6$?",
           "a": "$x = 3$ y $x = -2$",
           "sol": "$(x - 3)(x + 2)$."
          },
          {
           "q": "¿Cuál es el valor mínimo de $f(x) = x^2 - 8x + 20$?",
           "a": "$4$",
           "sol": "Vértice en $x = 4$: $16 - 32 + 20$."
          }
         ]
        }
       ]
      },
      {
       "id": "10.3",
       "title": "Efecto de los parámetros",
       "blocks": [
        {
         "t": "p",
         "text": "Partiendo de $f(x) = x^2$, cada parámetro mueve o deforma la parábola de una forma predecible:"
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 300\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"67.0\" y1=\"26\" x2=\"67.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"108.0\" y1=\"26\" x2=\"108.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"149.0\" y1=\"26\" x2=\"149.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.0\" y1=\"26\" x2=\"231.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"272.0\" y1=\"26\" x2=\"272.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"313.0\" y1=\"26\" x2=\"313.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"274\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"274.0\" x2=\"354\" y2=\"274.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"253.3\" x2=\"354\" y2=\"253.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"232.7\" x2=\"354\" y2=\"232.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"212.0\" x2=\"354\" y2=\"212.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"191.3\" x2=\"354\" y2=\"191.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"170.7\" x2=\"354\" y2=\"170.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"150.0\" x2=\"354\" y2=\"150.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"129.3\" x2=\"354\" y2=\"129.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"108.7\" x2=\"354\" y2=\"108.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"88.0\" x2=\"354\" y2=\"88.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"67.3\" x2=\"354\" y2=\"67.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"46.7\" x2=\"354\" y2=\"46.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"191.3\" x2=\"362\" y2=\"191.3\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"190.0\" y1=\"282\" x2=\"190.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"185.3\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"196.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><text x=\"67.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"108.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"149.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"231.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"272.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"313.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"354.0\" y=\"206.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"184.0\" y=\"278.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"184.0\" y=\"257.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"184.0\" y=\"236.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"184.0\" y=\"216.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"184.0\" y=\"174.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"184.0\" y=\"154.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"184.0\" y=\"133.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"184.0\" y=\"112.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"184.0\" y=\"92.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"184.0\" y=\"71.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><text x=\"184.0\" y=\"50.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">7</text><text x=\"184.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">8</text><clipPath id=\"clip4380300-48\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"248\"/></clipPath><polyline clip-path=\"url(#clip4380300-48)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,-139.3 28.0,-131.1 30.1,-123.0 32.1,-115.0 34.2,-107.1 36.2,-99.3 38.3,-91.6 40.4,-84.0 42.4,-76.5 44.5,-69.1 46.5,-61.8 48.5,-54.7 50.6,-47.6 52.6,-40.6 54.7,-33.7 56.8,-27.0 58.8,-20.3 60.9,-13.7 62.9,-7.3 65.0,-0.9 67.0,5.3 69.0,11.5 71.1,17.5 73.2,23.5 75.2,29.3 77.2,35.0 79.3,40.7 81.3,46.2 83.4,51.6 85.5,56.9 87.5,62.2 89.5,67.3 91.6,72.3 93.6,77.2 95.7,82.0 97.8,86.7 99.8,91.3 101.9,95.8 103.9,100.2 106.0,104.5 108.0,108.7 110.0,112.7 112.1,116.7 114.1,120.6 116.2,124.4 118.2,128.0 120.3,131.6 122.4,135.1 124.4,138.4 126.5,141.7 128.5,144.8 130.6,147.9 132.6,150.8 134.6,153.7 136.7,156.4 138.8,159.0 140.8,161.6 142.9,164.0 144.9,166.3 146.9,168.5 149.0,170.7 151.1,172.7 153.1,174.6 155.2,176.4 157.2,178.1 159.2,179.7 161.3,181.2 163.3,182.6 165.4,183.9 167.5,185.1 169.5,186.2 171.5,187.1 173.6,188.0 175.7,188.8 177.7,189.5 179.8,190.0 181.8,190.5 183.8,190.9 185.9,191.1 188.0,191.3 190.0,191.3 192.0,191.3 194.1,191.1 196.2,190.9 198.2,190.5 200.2,190.0 202.3,189.5 204.3,188.8 206.4,188.0 208.5,187.1 210.5,186.2 212.5,185.1 214.6,183.9 216.7,182.6 218.7,181.2 220.8,179.7 222.8,178.1 224.8,176.4 226.9,174.6 229.0,172.7 231.0,170.7 233.0,168.5 235.1,166.3 237.2,164.0 239.2,161.6 241.2,159.0 243.3,156.4 245.3,153.7 247.4,150.8 249.5,147.9 251.5,144.8 253.5,141.7 255.6,138.4 257.6,135.1 259.7,131.6 261.8,128.0 263.8,124.4 265.9,120.6 267.9,116.7 270.0,112.7 272.0,108.7 274.0,104.5 276.1,100.2 278.1,95.8 280.2,91.3 282.2,86.7 284.3,82.0 286.3,77.2 288.4,72.3 290.4,67.3 292.5,62.2 294.6,56.9 296.6,51.6 298.7,46.2 300.7,40.7 302.8,35.0 304.8,29.3 306.8,23.5 308.9,17.5 310.9,11.5 313.0,5.3 315.1,-0.9 317.1,-7.3 319.2,-13.7 321.2,-20.3 323.2,-27.0 325.3,-33.7 327.3,-40.6 329.4,-47.6 331.4,-54.7 333.5,-61.8 335.6,-69.1 337.6,-76.5 339.7,-84.0 341.7,-91.6 343.8,-99.3 345.8,-107.1 347.8,-115.0 349.9,-123.0 351.9,-131.1 354.0,-139.3\"/><polyline clip-path=\"url(#clip4380300-48)\" fill=\"none\" stroke=\"#245a78\" stroke-width=\"2\" points=\"26.0,-470.0 28.0,-453.6 30.1,-437.3 32.1,-421.3 34.2,-405.5 36.2,-389.9 38.3,-374.5 40.4,-359.3 42.4,-344.3 44.5,-329.6 46.5,-315.0 48.5,-300.6 50.6,-286.5 52.6,-272.5 54.7,-258.8 56.8,-245.2 58.8,-231.9 60.9,-218.8 62.9,-205.9 65.0,-193.2 67.0,-180.7 69.0,-168.4 71.1,-156.3 73.2,-144.4 75.2,-132.7 77.2,-121.2 79.3,-110.0 81.3,-98.9 83.4,-88.1 85.5,-77.4 87.5,-67.0 89.5,-56.8 91.6,-46.7 93.6,-36.9 95.7,-27.3 97.8,-17.9 99.8,-8.7 101.9,0.3 103.9,9.1 106.0,17.6 108.0,26.0 110.0,34.2 112.1,42.1 114.1,49.9 116.2,57.4 118.2,64.8 120.3,71.9 122.4,78.8 124.4,85.5 126.5,92.0 128.5,98.3 130.6,104.4 132.6,110.3 134.6,116.0 136.7,121.5 138.8,126.8 140.8,131.8 142.9,136.7 144.9,141.3 146.9,145.8 149.0,150.0 151.1,154.0 153.1,157.9 155.2,161.5 157.2,164.9 159.2,168.1 161.3,171.1 163.3,173.9 165.4,176.5 167.5,178.8 169.5,181.0 171.5,183.0 173.6,184.7 175.7,186.3 177.7,187.6 179.8,188.8 181.8,189.7 183.8,190.4 185.9,190.9 188.0,191.2 190.0,191.3 192.0,191.2 194.1,190.9 196.2,190.4 198.2,189.7 200.2,188.8 202.3,187.6 204.3,186.3 206.4,184.7 208.5,183.0 210.5,181.0 212.5,178.8 214.6,176.5 216.7,173.9 218.7,171.1 220.8,168.1 222.8,164.9 224.8,161.5 226.9,157.9 229.0,154.0 231.0,150.0 233.0,145.8 235.1,141.3 237.2,136.7 239.2,131.8 241.2,126.8 243.3,121.5 245.3,116.0 247.4,110.3 249.5,104.4 251.5,98.3 253.5,92.0 255.6,85.5 257.6,78.8 259.7,71.9 261.8,64.8 263.8,57.4 265.9,49.9 267.9,42.1 270.0,34.2 272.0,26.0 274.0,17.6 276.1,9.1 278.1,0.3 280.2,-8.7 282.2,-17.9 284.3,-27.3 286.3,-36.9 288.4,-46.7 290.4,-56.8 292.5,-67.0 294.6,-77.4 296.6,-88.1 298.7,-98.9 300.7,-110.0 302.8,-121.2 304.8,-132.7 306.8,-144.4 308.9,-156.3 310.9,-168.4 313.0,-180.7 315.1,-193.2 317.1,-205.9 319.2,-218.8 321.2,-231.9 323.2,-245.2 325.3,-258.8 327.3,-272.5 329.4,-286.5 331.4,-300.6 333.5,-315.0 335.6,-329.6 337.6,-344.3 339.7,-359.3 341.7,-374.5 343.8,-389.9 345.8,-405.5 347.8,-421.3 349.9,-437.3 351.9,-453.6 354.0,-470.0\"/><polyline clip-path=\"url(#clip4380300-48)\" fill=\"none\" stroke=\"#4a5a18\" stroke-width=\"2\" points=\"26.0,26.0 28.0,30.1 30.1,34.2 32.1,38.2 34.2,42.1 36.2,46.0 38.3,49.9 40.4,53.7 42.4,57.4 44.5,61.1 46.5,64.8 48.5,68.3 50.6,71.9 52.6,75.4 54.7,78.8 56.8,82.2 58.8,85.5 60.9,88.8 62.9,92.0 65.0,95.2 67.0,98.3 69.0,101.4 71.1,104.4 73.2,107.4 75.2,110.3 77.2,113.2 79.3,116.0 81.3,118.8 83.4,121.5 85.5,124.1 87.5,126.8 89.5,129.3 91.6,131.8 93.6,134.3 95.7,136.7 97.8,139.0 99.8,141.3 101.9,143.6 103.9,145.8 106.0,147.9 108.0,150.0 110.0,152.0 112.1,154.0 114.1,156.0 116.2,157.9 118.2,159.7 120.3,161.5 122.4,163.2 124.4,164.9 126.5,166.5 128.5,168.1 130.6,169.6 132.6,171.1 134.6,172.5 136.7,173.9 138.8,175.2 140.8,176.5 142.9,177.7 144.9,178.8 146.9,179.9 149.0,181.0 151.1,182.0 153.1,183.0 155.2,183.9 157.2,184.7 159.2,185.5 161.3,186.3 163.3,187.0 165.4,187.6 167.5,188.2 169.5,188.8 171.5,189.2 173.6,189.7 175.7,190.1 177.7,190.4 179.8,190.7 181.8,190.9 183.8,191.1 185.9,191.2 188.0,191.3 190.0,191.3 192.0,191.3 194.1,191.2 196.2,191.1 198.2,190.9 200.2,190.7 202.3,190.4 204.3,190.1 206.4,189.7 208.5,189.2 210.5,188.8 212.5,188.2 214.6,187.6 216.7,187.0 218.7,186.3 220.8,185.5 222.8,184.7 224.8,183.9 226.9,183.0 229.0,182.0 231.0,181.0 233.0,179.9 235.1,178.8 237.2,177.7 239.2,176.5 241.2,175.2 243.3,173.9 245.3,172.5 247.4,171.1 249.5,169.6 251.5,168.1 253.5,166.5 255.6,164.9 257.6,163.2 259.7,161.5 261.8,159.7 263.8,157.9 265.9,156.0 267.9,154.0 270.0,152.0 272.0,150.0 274.0,147.9 276.1,145.8 278.1,143.6 280.2,141.3 282.2,139.0 284.3,136.7 286.3,134.3 288.4,131.8 290.4,129.3 292.5,126.8 294.6,124.1 296.6,121.5 298.7,118.8 300.7,116.0 302.8,113.2 304.8,110.3 306.8,107.4 308.9,104.4 310.9,101.4 313.0,98.3 315.1,95.2 317.1,92.0 319.2,88.8 321.2,85.5 323.2,82.2 325.3,78.8 327.3,75.4 329.4,71.9 331.4,68.3 333.5,64.8 335.6,61.1 337.6,57.4 339.7,53.7 341.7,49.9 343.8,46.0 345.8,42.1 347.8,38.2 349.9,34.2 351.9,30.1 354.0,26.0\"/><polyline clip-path=\"url(#clip4380300-48)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,-77.3 28.0,-69.1 30.1,-61.0 32.1,-53.0 34.2,-45.1 36.2,-37.3 38.3,-29.6 40.4,-22.0 42.4,-14.5 44.5,-7.1 46.5,0.2 48.5,7.3 50.6,14.4 52.6,21.4 54.7,28.3 56.8,35.0 58.8,41.7 60.9,48.3 62.9,54.7 65.0,61.1 67.0,67.3 69.0,73.5 71.1,79.5 73.2,85.5 75.2,91.3 77.2,97.0 79.3,102.7 81.3,108.2 83.4,113.6 85.5,118.9 87.5,124.2 89.5,129.3 91.6,134.3 93.6,139.2 95.7,144.0 97.8,148.7 99.8,153.3 101.9,157.8 103.9,162.2 106.0,166.5 108.0,170.7 110.0,174.7 112.1,178.7 114.1,182.6 116.2,186.4 118.2,190.0 120.3,193.6 122.4,197.1 124.4,200.4 126.5,203.7 128.5,206.8 130.6,209.9 132.6,212.8 134.6,215.7 136.7,218.4 138.8,221.0 140.8,223.6 142.9,226.0 144.9,228.3 146.9,230.5 149.0,232.7 151.1,234.7 153.1,236.6 155.2,238.4 157.2,240.1 159.2,241.7 161.3,243.2 163.3,244.6 165.4,245.9 167.5,247.1 169.5,248.2 171.5,249.1 173.6,250.0 175.7,250.8 177.7,251.5 179.8,252.0 181.8,252.5 183.8,252.9 185.9,253.1 188.0,253.3 190.0,253.3 192.0,253.3 194.1,253.1 196.2,252.9 198.2,252.5 200.2,252.0 202.3,251.5 204.3,250.8 206.4,250.0 208.5,249.1 210.5,248.2 212.5,247.1 214.6,245.9 216.7,244.6 218.7,243.2 220.8,241.7 222.8,240.1 224.8,238.4 226.9,236.6 229.0,234.7 231.0,232.7 233.0,230.5 235.1,228.3 237.2,226.0 239.2,223.6 241.2,221.0 243.3,218.4 245.3,215.7 247.4,212.8 249.5,209.9 251.5,206.8 253.5,203.7 255.6,200.4 257.6,197.1 259.7,193.6 261.8,190.0 263.8,186.4 265.9,182.6 267.9,178.7 270.0,174.7 272.0,170.7 274.0,166.5 276.1,162.2 278.1,157.8 280.2,153.3 282.2,148.7 284.3,144.0 286.3,139.2 288.4,134.3 290.4,129.3 292.5,124.2 294.6,118.9 296.6,113.6 298.7,108.2 300.7,102.7 302.8,97.0 304.8,91.3 306.8,85.5 308.9,79.5 310.9,73.5 313.0,67.3 315.1,61.1 317.1,54.7 319.2,48.3 321.2,41.7 323.2,35.0 325.3,28.3 327.3,21.4 329.4,14.4 331.4,7.3 333.5,0.2 335.6,-7.1 337.6,-14.5 339.7,-22.0 341.7,-29.6 343.8,-37.3 345.8,-45.1 347.8,-53.0 349.9,-61.0 351.9,-69.1 354.0,-77.3\"/><rect x=\"32\" y=\"30\" width=\"104\" height=\"90\" rx=\"8\" fill=\"#FFFDF7\" stroke=\"#1D3A9A\" stroke-opacity=\".35\"/><line x1=\"42\" y1=\"44\" x2=\"62\" y2=\"44\" stroke=\"#1D3A9A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"48\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y = x²</text><line x1=\"42\" y1=\"64\" x2=\"62\" y2=\"64\" stroke=\"#245a78\" stroke-width=\"2.4\"/><text x=\"68\" y=\"68\" font-size=\"13\" fill=\"#245a78\" font-style=\"italic\">y = 2x²</text><line x1=\"42\" y1=\"84\" x2=\"62\" y2=\"84\" stroke=\"#4a5a18\" stroke-width=\"2.4\"/><text x=\"68\" y=\"88\" font-size=\"13\" fill=\"#4a5a18\" font-style=\"italic\">y = ½x²</text><line x1=\"42\" y1=\"104\" x2=\"62\" y2=\"104\" stroke=\"#A8322A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"108\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\">y = x² − 3</text></svg>",
         "caption": "Cambiar $a$ abre o cierra la parábola; sumar una constante la sube o la baja."
        },
        {
         "t": "table",
         "head": [
          "Cambio",
          "Efecto en la gráfica"
         ],
         "rows": [
          [
           "$f(x) = ax^2$ con $|a| > 1$",
           "se cierra (más angosta)"
          ],
          [
           "$f(x) = ax^2$ con $0 < |a| < 1$",
           "se abre (más ancha)"
          ],
          [
           "$f(x) = -x^2$",
           "se refleja: abre hacia abajo"
          ],
          [
           "$f(x) = x^2 + k$",
           "se traslada $k$ unidades hacia arriba (o abajo si $k < 0$)"
          ],
          [
           "$f(x) = (x - h)^2$",
           "se traslada $h$ unidades a la derecha (a la izquierda si $h < 0$)"
          ]
         ]
        },
        {
         "t": "mistake",
         "wrong": "$f(x) = (x - 2)^2$ se mueve 2 unidades a la izquierda.",
         "right": "Se mueve 2 unidades a la <strong>derecha</strong>.",
         "why": "Su vértice está donde $x - 2 = 0$, es decir, en $x = 2$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Dónde está el vértice de $f(x) = (x + 1)^2 - 5$?",
           "a": "$(-1, -5)$",
           "sol": "Se movió 1 a la izquierda y 5 hacia abajo."
          },
          {
           "q": "¿Cuál es más angosta: $y = 3x^2$ o $y = \\frac{1}{3}x^2$?",
           "a": "$y = 3x^2$",
           "sol": "Mayor $|a|$, más cerrada."
          },
          {
           "q": "¿Qué se le hace a $y = x^2$ para obtener $y = x^2 + 4$?",
           "a": "Subirla 4 unidades",
           "sol": "Se suma 4 a cada imagen."
          },
          {
           "q": "¿Qué función resulta de trasladar $y = x^2$ tres unidades a la derecha?",
           "a": "$y = (x - 3)^2$",
           "sol": "Vértice en $(3, 0)$."
          }
         ]
        }
       ]
      },
      {
       "id": "10.4",
       "title": "Problemas con funciones cuadráticas",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando se pregunta por un <strong>máximo</strong> o un <strong>mínimo</strong> (la mayor altura, la mayor área, el menor costo), la respuesta está en el <strong>vértice</strong>."
        },
        {
         "t": "example",
         "statement": "Una pelota se lanza hacia arriba y su altura en metros es $h(t) = -5t^2 + 20t$. ¿Cuál es la altura máxima?",
         "steps": [
          "$a = -5 < 0$: tiene un máximo en el vértice.",
          "$t_v = \\frac{-20}{2 \\cdot (-5)} = 2$ segundos.",
          "$h(2) = -20 + 40 = 20$."
         ],
         "answer": "20 m, a los 2 segundos"
        },
        {
         "t": "example",
         "statement": "Con 40 m de reja se quiere cercar un terreno rectangular. ¿Cuál es la mayor área posible?",
         "steps": [
          "Si un lado mide $x$, el otro mide $20 - x$ (el semiperímetro es 20).",
          "Área: $A(x) = x(20 - x) = -x^2 + 20x$.",
          "Vértice: $x = 10$; $A(10) = 100$."
         ],
         "answer": "$100\\ \\text{m}^2$, con un cuadrado de 10 m de lado"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con la pelota del ejemplo, ¿en qué momento vuelve al suelo?",
           "a": "A los 4 segundos",
           "sol": "$-5t^2 + 20t = 0$; $t = 0$ o $t = 4$."
          },
          {
           "q": "El costo de producir $x$ unidades es $C(x) = x^2 - 40x + 500$. ¿Con cuántas unidades el costo es mínimo?",
           "a": "20 unidades",
           "sol": "$x_v = \\frac{40}{2}$."
          },
          {
           "q": "Dos números suman 14 y su producto es el mayor posible. ¿Cuál es ese producto?",
           "a": "$49$",
           "sol": "$P(x) = x(14 - x)$; vértice en $x = 7$."
          },
          {
           "q": "El área de un rectángulo de lados $x$ y $x + 3$ es $40\\ \\text{cm}^2$. ¿Cuánto mide el lado menor?",
           "a": "5 cm",
           "sol": "$x^2 + 3x - 40 = 0$; $(x + 8)(x - 5) = 0$."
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
   "key": "geometria",
   "topic": "geometria",
   "roman": "III",
   "title": "Geometría",
   "intro": "Figuras, cuerpos, movimientos en el plano y semejanza: medir y transformar el espacio.",
   "units": [
    {
     "n": 11,
     "title": "Figuras geométricas",
     "skills": [
      "Teorema de Pitágoras",
      "Área de figuras",
      "Perímetro",
      "Círculo y circunferencia",
      "Área y perímetro",
      "Ángulos",
      "Ángulos en polígonos"
     ],
     "sections": [
      {
       "id": "11.1",
       "title": "Ángulos y polígonos",
       "blocks": [
        {
         "t": "p",
         "text": "Antes de medir figuras conviene recordar cómo se comportan sus ángulos. Con tres reglas se resuelve casi todo:"
        },
        {
         "t": "list",
         "items": [
          "Los ángulos interiores de un <strong>triángulo</strong> suman $180^\\circ$.",
          "Los ángulos interiores de un <strong>polígono de $n$ lados</strong> suman $(n - 2) \\cdot 180^\\circ$. Si es regular, cada uno mide eso dividido por $n$.",
          "Un ángulo exterior de un triángulo es igual a la suma de los dos interiores no adyacentes.",
          "Ángulos <strong>opuestos por el vértice</strong> son iguales; ángulos que forman una línea recta (<strong>suplementarios</strong>) suman $180^\\circ$."
         ]
        },
        {
         "t": "example",
         "statement": "¿Cuánto mide cada ángulo interior de un hexágono regular?",
         "steps": [
          "Suma de ángulos: $(6 - 2) \\cdot 180^\\circ = 720^\\circ$.",
          "Son 6 ángulos iguales: $720^\\circ : 6$."
         ],
         "answer": "$120^\\circ$"
        },
        {
         "t": "note",
         "text": "Los ángulos exteriores de cualquier polígono convexo suman siempre $360^\\circ$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Dos ángulos de un triángulo miden $48^\\circ$ y $67^\\circ$. ¿Cuánto mide el tercero?",
           "a": "$65^\\circ$",
           "sol": "$180 - 48 - 67$."
          },
          {
           "q": "¿Cuánto suman los ángulos interiores de un octágono?",
           "a": "$1.080^\\circ$",
           "sol": "$(8 - 2) \\cdot 180$."
          },
          {
           "q": "Cada ángulo interior de un polígono regular mide $150^\\circ$. ¿Cuántos lados tiene?",
           "a": "12 lados",
           "sol": "Cada exterior mide $30^\\circ$ y $360 : 30 = 12$."
          },
          {
           "q": "En un triángulo isósceles, el ángulo distinto mide $40^\\circ$. ¿Cuánto miden los otros dos?",
           "a": "$70^\\circ$ cada uno",
           "sol": "$(180 - 40) : 2$."
          },
          {
           "q": "Un ángulo y su suplementario están en razón $1 : 4$. ¿Cuánto mide el menor?",
           "a": "$36^\\circ$",
           "sol": "$x + 4x = 180$."
          }
         ]
        }
       ]
      },
      {
       "id": "11.2",
       "title": "Teorema de Pitágoras",
       "blocks": [
        {
         "t": "def",
         "title": "Teorema de Pitágoras",
         "text": "En todo triángulo <strong>rectángulo</strong>, el cuadrado de la hipotenusa (el lado opuesto al ángulo recto, el más largo) es igual a la suma de los cuadrados de los catetos: $a^2 + b^2 = c^2$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 320 200\" role=\"img\" aria-label=\"Triángulo rectángulo con catetos a y b e hipotenusa c\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><polygon points=\"50,170 270,170 50,40\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><polyline points=\"50,152 68,152 68,170\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"160\" y=\"190\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">a (cateto)</text><text x=\"30\" y=\"110\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"end\" font-style=\"italic\">b</text><text x=\"180\" y=\"96\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">c (hipotenusa)</text></svg>",
         "caption": "La hipotenusa $c$ está frente al ángulo recto."
        },
        {
         "t": "table",
         "head": [
          "Tríos pitagóricos frecuentes",
          "Comprobación"
         ],
         "rows": [
          [
           "$3,\\ 4,\\ 5$",
           "$9 + 16 = 25$"
          ],
          [
           "$5,\\ 12,\\ 13$",
           "$25 + 144 = 169$"
          ],
          [
           "$8,\\ 15,\\ 17$",
           "$64 + 225 = 289$"
          ],
          [
           "Múltiplos: $6,\\ 8,\\ 10$ o $9,\\ 12,\\ 15$",
           "se multiplican los tres por lo mismo"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Una escalera de 5 m se apoya en un muro con su base a 1,4 m de la pared. ¿A qué altura llega?",
         "steps": [
          "La escalera es la hipotenusa: $1{,}4^2 + h^2 = 5^2$.",
          "$h^2 = 25 - 1{,}96 = 23{,}04$.",
          "$h = \\sqrt{23{,}04} = 4{,}8$."
         ],
         "answer": "4,8 m"
        },
        {
         "t": "mistake",
         "wrong": "Si los catetos miden 6 y 8, la hipotenusa mide 14.",
         "right": "Mide $\\sqrt{36 + 64} = 10$.",
         "why": "Se suman los <strong>cuadrados</strong>, no los lados."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Los catetos de un triángulo rectángulo miden 9 cm y 12 cm. ¿Cuánto mide la hipotenusa?",
           "a": "15 cm",
           "sol": "Trío 3-4-5 multiplicado por 3."
          },
          {
           "q": "La hipotenusa mide 26 y un cateto 10. ¿Cuánto mide el otro cateto?",
           "a": "$24$",
           "sol": "$\\sqrt{676 - 100} = \\sqrt{576}$."
          },
          {
           "q": "¿Cuánto mide la diagonal de un rectángulo de 20 cm por 15 cm?",
           "a": "25 cm",
           "sol": "$\\sqrt{400 + 225}$."
          },
          {
           "q": "¿Cuánto mide la diagonal de un cuadrado de lado 7?",
           "a": "$7\\sqrt{2}$",
           "sol": "$\\sqrt{49 + 49} = \\sqrt{98}$."
          },
          {
           "q": "¿Es rectángulo un triángulo de lados 7, 24 y 25?",
           "a": "Sí",
           "sol": "$49 + 576 = 625$."
          },
          {
           "q": "Un poste de 12 m se sujeta con un cable que llega al suelo a 5 m de su base. ¿Cuánto mide el cable?",
           "a": "13 m",
           "sol": "Trío 5-12-13."
          }
         ]
        }
       ]
      },
      {
       "id": "11.3",
       "title": "Perímetros y áreas de polígonos",
       "blocks": [
        {
         "t": "p",
         "text": "El <strong>perímetro</strong> es el largo del borde: se suman los lados. El <strong>área</strong> es la superficie encerrada y se mide en unidades cuadradas ($\\text{cm}^2$, $\\text{m}^2$)."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 360 300\" role=\"img\" aria-label=\"Rectángulo, paralelogramo, trapecio y triángulo con sus fórmulas de área\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><rect x=\"30\" y=\"40\" width=\"120\" height=\"70\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><text x=\"90\" y=\"132\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">A = b · h</text><polygon points=\"200,110 300,110 330,40 230,40\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"230\" y1=\"40\" x2=\"230\" y2=\"110\" stroke=\"#1D3A9A\" stroke-dasharray=\"4 3\"/><text x=\"238\" y=\"82\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\" font-style=\"italic\">h</text><text x=\"265\" y=\"132\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">A = b · h</text><polygon points=\"25,260 155,260 125,190 55,190\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"55\" y1=\"190\" x2=\"55\" y2=\"260\" stroke=\"#1D3A9A\" stroke-dasharray=\"4 3\"/><text x=\"90\" y=\"184\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">a</text><text x=\"90\" y=\"276\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">b</text><text x=\"90\" y=\"294\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">A = (a + b) · h / 2</text><polygon points=\"205,260 325,260 245,190\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"245\" y1=\"190\" x2=\"245\" y2=\"260\" stroke=\"#1D3A9A\" stroke-dasharray=\"4 3\"/><text x=\"253\" y=\"236\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\" font-style=\"italic\">h</text><text x=\"265\" y=\"294\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">A = b · h / 2</text><text x=\"90\" y=\"26\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\">Rectángulo</text><text x=\"265\" y=\"26\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\">Paralelogramo</text><text x=\"90\" y=\"162\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\">Trapecio</text><text x=\"265\" y=\"162\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\">Triángulo</text></svg>",
         "caption": "En todas, $h$ es la altura: perpendicular a la base."
        },
        {
         "t": "table",
         "head": [
          "Figura",
          "Área"
         ],
         "rows": [
          [
           "Cuadrado de lado $a$",
           "$a^2$"
          ],
          [
           "Rectángulo",
           "$b \\cdot h$"
          ],
          [
           "Paralelogramo",
           "$b \\cdot h$"
          ],
          [
           "Triángulo",
           "$\\dfrac{b \\cdot h}{2}$"
          ],
          [
           "Trapecio de bases $a$ y $b$",
           "$\\dfrac{(a + b) \\cdot h}{2}$"
          ],
          [
           "Rombo de diagonales $D$ y $d$",
           "$\\dfrac{D \\cdot d}{2}$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Un trapecio tiene bases de 10 cm y 6 cm, y altura 4 cm. ¿Cuál es su área?",
         "steps": [
          "$A = \\frac{(10 + 6) \\cdot 4}{2}$.",
          "$A = \\frac{64}{2}$."
         ],
         "answer": "$32\\ \\text{cm}^2$"
        },
        {
         "t": "mistake",
         "wrong": "La altura del paralelogramo es su lado inclinado.",
         "right": "La altura es la distancia <strong>perpendicular</strong> entre las bases.",
         "why": "El lado inclinado es más largo que la altura, así que el área daría de más."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un rectángulo mide 12 cm por 7 cm. ¿Cuál es su perímetro y su área?",
           "a": "38 cm y $84\\ \\text{cm}^2$",
           "sol": "$2(12 + 7)$ y $12 \\cdot 7$."
          },
          {
           "q": "Un triángulo tiene base 15 y altura 8. ¿Cuál es su área?",
           "a": "$60$",
           "sol": "$\\frac{15 \\cdot 8}{2}$."
          },
          {
           "q": "Un rombo tiene diagonales de 10 cm y 24 cm. ¿Cuál es su área y su perímetro?",
           "a": "$120\\ \\text{cm}^2$ y 52 cm",
           "sol": "Cada lado: $\\sqrt{5^2 + 12^2} = 13$."
          },
          {
           "q": "Un cuadrado tiene perímetro 36 cm. ¿Cuál es su área?",
           "a": "$81\\ \\text{cm}^2$",
           "sol": "Lado 9."
          },
          {
           "q": "Si se duplican la base y la altura de un triángulo, ¿qué pasa con su área?",
           "a": "Se multiplica por 4",
           "sol": "$\\frac{2b \\cdot 2h}{2} = 4 \\cdot \\frac{bh}{2}$."
          }
         ]
        }
       ]
      },
      {
       "id": "11.4",
       "title": "Círculo y circunferencia",
       "blocks": [
        {
         "t": "p",
         "text": "La <strong>circunferencia</strong> es el borde; el <strong>círculo</strong>, la superficie que encierra. Ambos dependen solo del radio $r$ (el diámetro es $d = 2r$)."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 300 190\" role=\"img\" aria-label=\"Círculo de radio r\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><circle cx=\"150\" cy=\"95\" r=\"75\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><circle cx=\"150\" cy=\"95\" r=\"3\" fill=\"#1D3A9A\"/><line x1=\"150\" y1=\"95\" x2=\"225\" y2=\"95\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><text x=\"188\" y=\"88\" font-size=\"15\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">r</text><line x1=\"75\" y1=\"140\" x2=\"225\" y2=\"140\" stroke=\"#1D3A9A\" stroke-dasharray=\"5 4\" opacity=\".0\"/></svg>",
         "caption": "El radio va del centro a cualquier punto del borde."
        },
        {
         "t": "math",
         "lines": [
          "\\text{Perímetro: } P = 2\\pi r \\qquad \\text{Área: } A = \\pi r^2"
         ]
        },
        {
         "t": "example",
         "statement": "Una rueda tiene 30 cm de diámetro. ¿Cuánto avanza en una vuelta? (Usa $\\pi \\approx 3{,}14$)",
         "steps": [
          "Una vuelta recorre su perímetro: $P = \\pi \\cdot d$.",
          "$P = 3{,}14 \\cdot 30$."
         ],
         "answer": "$94{,}2$ cm"
        },
        {
         "t": "note",
         "text": "Si el radio se multiplica por $k$, el perímetro se multiplica por $k$, pero el área por $k^2$. Una pizza del doble de diámetro tiene cuatro veces más superficie."
        },
        {
         "t": "mistake",
         "wrong": "$A = \\pi \\cdot d^2$",
         "right": "$A = \\pi r^2$, con $r = \\frac{d}{2}$",
         "why": "Si te dan el diámetro, divídelo por 2 antes de elevar al cuadrado."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es el área de un círculo de radio 6 cm? (en términos de $\\pi$)",
           "a": "$36\\pi\\ \\text{cm}^2$",
           "sol": "$\\pi \\cdot 6^2$."
          },
          {
           "q": "¿Cuál es el perímetro de una circunferencia de diámetro 10 m? (en términos de $\\pi$)",
           "a": "$10\\pi$ m",
           "sol": "$\\pi \\cdot d$."
          },
          {
           "q": "Un círculo tiene área $49\\pi$. ¿Cuál es su radio?",
           "a": "$7$",
           "sol": "$r^2 = 49$."
          },
          {
           "q": "¿Cuál es el área de un semicírculo de radio 4? (en términos de $\\pi$)",
           "a": "$8\\pi$",
           "sol": "$\\frac{\\pi \\cdot 16}{2}$."
          },
          {
           "q": "Si el radio de un círculo se triplica, ¿cuántas veces aumenta su área?",
           "a": "9 veces",
           "sol": "$(3r)^2 = 9r^2$."
          }
         ]
        }
       ]
      },
      {
       "id": "11.5",
       "title": "Figuras compuestas",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando una figura no tiene fórmula, se <strong>descompone</strong> en figuras conocidas: se suman las áreas de las partes, o se calcula una figura grande y se le <strong>restan</strong> los trozos que sobran."
        },
        {
         "t": "example",
         "statement": "Un cuadrado de lado 10 cm tiene un círculo inscrito (que toca sus cuatro lados). ¿Cuál es el área que queda fuera del círculo? (Usa $\\pi \\approx 3{,}14$)",
         "steps": [
          "Área del cuadrado: $10^2 = 100$.",
          "El diámetro del círculo es 10, así que $r = 5$: área $= 3{,}14 \\cdot 25 = 78{,}5$.",
          "Se resta: $100 - 78{,}5$."
         ],
         "answer": "$21{,}5\\ \\text{cm}^2$"
        },
        {
         "t": "tip",
         "text": "Para el perímetro de una figura compuesta, recorre <strong>solo el borde exterior</strong>: las líneas interiores que usaste para dividir no cuentan."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Una figura en forma de L se forma con un rectángulo de 8 por 3 y otro de 3 por 5 pegados sin superponerse. ¿Cuál es su área?",
           "a": "$39$",
           "sol": "$24 + 15$."
          },
          {
           "q": "Un jardín rectangular de 12 m por 8 m tiene un camino de 1 m de ancho alrededor, por dentro. ¿Cuál es el área del camino?",
           "a": "$36\\ \\text{m}^2$",
           "sol": "$96 - 10 \\cdot 6$."
          },
          {
           "q": "Una ventana es un rectángulo de 2 m de ancho y 1,5 m de alto con un semicírculo encima. ¿Cuál es su área? (Usa $\\pi \\approx 3{,}14$)",
           "a": "$4{,}57\\ \\text{m}^2$",
           "sol": "$3 + \\frac{3{,}14 \\cdot 1}{2}$."
          },
          {
           "q": "A un cuadrado de lado 6 se le quita un triángulo rectángulo de catetos 6 y 3 en una esquina. ¿Qué área queda?",
           "a": "$27$",
           "sol": "$36 - 9$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 12,
     "title": "Cuerpos geométricos",
     "skills": [
      "Cuerpos geométricos"
     ],
     "sections": [
      {
       "id": "12.1",
       "title": "Cubo y paralelepípedo",
       "blocks": [
        {
         "t": "p",
         "text": "Un <strong>paralelepípedo</strong> (una caja) tiene seis caras rectangulares. El <strong>cubo</strong> es el caso en que todas las aristas miden lo mismo."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 520 190\" role=\"img\" aria-label=\"Paralelepípedo de aristas a, b y c, y cilindro de radio r y altura h\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><polygon points=\"40,70 170,70 170,160 40,160\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><polygon points=\"40,70 80,40 210,40 170,70\" fill=\"#F3F6FD\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><polygon points=\"170,70 210,40 210,130 170,160\" fill=\"#D6DFF5\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><text x=\"105\" y=\"178\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">a</text><text x=\"198\" y=\"158\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">b</text><text x=\"222\" y=\"92\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">c</text><ellipse cx=\"390\" cy=\"50\" rx=\"62\" ry=\"16\" fill=\"#F3F6FD\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><path d=\"M328 50 V150 A62 16 0 0 0 452 150 V50\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><path d=\"M328 150 A62 16 0 0 1 452 150\" fill=\"none\" stroke=\"#1D3A9A\" stroke-dasharray=\"4 3\"/><line x1=\"390\" y1=\"50\" x2=\"452\" y2=\"50\" stroke=\"#A8322A\" stroke-width=\"1.6\"/><text x=\"420\" y=\"44\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">r</text><line x1=\"470\" y1=\"50\" x2=\"470\" y2=\"150\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"484\" y=\"105\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">h</text></svg>",
         "caption": "Paralelepípedo y cilindro."
        },
        {
         "t": "table",
         "head": [
          "Cuerpo",
          "Área total",
          "Volumen"
         ],
         "rows": [
          [
           "Paralelepípedo de aristas $a, b, c$",
           "$2(ab + bc + ac)$",
           "$a \\cdot b \\cdot c$"
          ],
          [
           "Cubo de arista $a$",
           "$6a^2$",
           "$a^3$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Una caja mide 30 cm de largo, 20 cm de ancho y 10 cm de alto. ¿Cuánto cartón se usa y cuánto cabe?",
         "steps": [
          "Área: $2(30 \\cdot 20 + 20 \\cdot 10 + 30 \\cdot 10) = 2(600 + 200 + 300)$.",
          "Volumen: $30 \\cdot 20 \\cdot 10$."
         ],
         "answer": "$2.200\\ \\text{cm}^2$ de cartón y $6.000\\ \\text{cm}^3$ de capacidad"
        },
        {
         "t": "note",
         "text": "$1\\ \\text{dm}^3 = 1.000\\ \\text{cm}^3 = 1$ litro y $1\\ \\text{m}^3 = 1.000$ litros."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es el volumen de un cubo de arista 5 cm?",
           "a": "$125\\ \\text{cm}^3$",
           "sol": "$5^3$."
          },
          {
           "q": "¿Cuál es el área total de un cubo de arista 4 cm?",
           "a": "$96\\ \\text{cm}^2$",
           "sol": "$6 \\cdot 16$."
          },
          {
           "q": "Un estanque mide 2 m por 1,5 m por 1 m. ¿Cuántos litros caben?",
           "a": "3.000 litros",
           "sol": "$3\\ \\text{m}^3$."
          },
          {
           "q": "Un cubo tiene volumen $216\\ \\text{cm}^3$. ¿Cuál es su área total?",
           "a": "$216\\ \\text{cm}^2$",
           "sol": "Arista 6; $6 \\cdot 36$."
          },
          {
           "q": "Si se duplica la arista de un cubo, ¿cuántas veces aumenta su volumen?",
           "a": "8 veces",
           "sol": "$(2a)^3 = 8a^3$."
          }
         ]
        }
       ]
      },
      {
       "id": "12.2",
       "title": "Cilindro",
       "blocks": [
        {
         "t": "p",
         "text": "Un cilindro tiene dos tapas circulares de radio $r$ y una cara lateral que, desenrollada, es un rectángulo de base $2\\pi r$ (el perímetro de la tapa) y altura $h$."
        },
        {
         "t": "math",
         "lines": [
          "\\text{Área lateral} = 2\\pi r h \\qquad \\text{Área total} = 2\\pi r h + 2\\pi r^2 \\qquad V = \\pi r^2 h"
         ]
        },
        {
         "t": "example",
         "statement": "Una lata tiene 4 cm de radio y 10 cm de alto. ¿Cuál es su volumen? (en términos de $\\pi$)",
         "steps": [
          "$V = \\pi \\cdot 4^2 \\cdot 10$.",
          "$V = 160\\pi$."
         ],
         "answer": "$160\\pi\\ \\text{cm}^3$, unos $502{,}4\\ \\text{cm}^3$"
        },
        {
         "t": "mistake",
         "wrong": "El área lateral del cilindro es $\\pi r^2 h$.",
         "right": "Es $2\\pi r h$; $\\pi r^2 h$ es el volumen.",
         "why": "Piensa en la etiqueta de la lata: es un rectángulo de largo $2\\pi r$ y alto $h$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es el volumen de un cilindro de radio 3 y altura 5? (en términos de $\\pi$)",
           "a": "$45\\pi$",
           "sol": "$\\pi \\cdot 9 \\cdot 5$."
          },
          {
           "q": "¿Cuál es el área lateral de un cilindro de radio 2 y altura 7? (en términos de $\\pi$)",
           "a": "$28\\pi$",
           "sol": "$2\\pi \\cdot 2 \\cdot 7$."
          },
          {
           "q": "¿Cuál es el área total de un cilindro de radio 5 y altura 3? (en términos de $\\pi$)",
           "a": "$80\\pi$",
           "sol": "$30\\pi + 50\\pi$."
          },
          {
           "q": "Un cilindro de radio 10 cm contiene $1.000\\pi\\ \\text{cm}^3$ de agua. ¿Qué altura alcanza el agua?",
           "a": "10 cm",
           "sol": "$100\\pi h = 1.000\\pi$."
          },
          {
           "q": "Si se duplica el radio de un cilindro y se mantiene la altura, ¿cuántas veces aumenta su volumen?",
           "a": "4 veces",
           "sol": "El radio está al cuadrado."
          }
         ]
        }
       ]
      },
      {
       "id": "12.3",
       "title": "Problemas de capacidad",
       "blocks": [
        {
         "t": "p",
         "text": "En los problemas de cuerpos, pregúntate primero <strong>qué se pide</strong>: si es material para cubrir o pintar, es <strong>área</strong>; si es lo que cabe o se llena, es <strong>volumen</strong>. Y revisa que todas las medidas estén en la misma unidad."
        },
        {
         "t": "example",
         "statement": "Una piscina mide 8 m de largo, 4 m de ancho y 1,5 m de profundidad. Se llena a razón de 400 litros por minuto. ¿Cuánto demora?",
         "steps": [
          "Volumen: $8 \\cdot 4 \\cdot 1{,}5 = 48\\ \\text{m}^3 = 48.000$ litros.",
          "Tiempo: $48.000 : 400 = 120$ minutos."
         ],
         "answer": "2 horas"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuántos cubos de 2 cm de arista caben en una caja de 10 cm × 6 cm × 4 cm?",
           "a": "30 cubos",
           "sol": "$5 \\cdot 3 \\cdot 2$."
          },
          {
           "q": "Se pintan las 4 paredes de una pieza de 4 m × 3 m y 2,5 m de alto (sin techo ni suelo). ¿Cuántos $\\text{m}^2$ se pintan?",
           "a": "$35\\ \\text{m}^2$",
           "sol": "$2(4 \\cdot 2{,}5) + 2(3 \\cdot 2{,}5)$."
          },
          {
           "q": "Un vaso cilíndrico tiene radio 3 cm y altura 10 cm. ¿Cuántos vasos se llenan con 1 litro? (Usa $\\pi \\approx 3{,}14$)",
           "a": "3 vasos completos",
           "sol": "Cada vaso: $282{,}6\\ \\text{cm}^3$; $1.000 : 282{,}6 \\approx 3{,}5$."
          },
          {
           "q": "Un acuario de 50 cm × 30 cm × 40 cm se llena hasta 5 cm del borde. ¿Cuántos litros tiene?",
           "a": "52,5 litros",
           "sol": "$50 \\cdot 30 \\cdot 35 = 52.500\\ \\text{cm}^3$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 13,
     "title": "Transformaciones isométricas",
     "skills": [
      "Transformaciones isométricas",
      "Vectores"
     ],
     "sections": [
      {
       "id": "13.1",
       "title": "Puntos y vectores en el plano",
       "blocks": [
        {
         "t": "p",
         "text": "Cada punto del plano cartesiano se identifica con un par ordenado $(x, y)$: primero cuánto se avanza en horizontal y luego en vertical."
        },
        {
         "t": "def",
         "title": "Vector",
         "text": "Un vector $\\vec{v} = (a, b)$ indica un <strong>desplazamiento</strong>: $a$ unidades en horizontal y $b$ en vertical. El vector que va de $A(x_1, y_1)$ a $B(x_2, y_2)$ es $\\overrightarrow{AB} = (x_2 - x_1,\\ y_2 - y_1)$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 340 260\" role=\"img\" aria-label=\"Plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"24.0\" y1=\"24\" x2=\"24.0\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"24.0\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><line x1=\"60.5\" y1=\"24\" x2=\"60.5\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"60.5\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><line x1=\"97.0\" y1=\"24\" x2=\"97.0\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"133.5\" y1=\"24\" x2=\"133.5\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"133.5\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><line x1=\"170.0\" y1=\"24\" x2=\"170.0\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"170.0\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><line x1=\"206.5\" y1=\"24\" x2=\"206.5\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"206.5\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><line x1=\"243.0\" y1=\"24\" x2=\"243.0\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"243.0\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><line x1=\"279.5\" y1=\"24\" x2=\"279.5\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"279.5\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><line x1=\"316.0\" y1=\"24\" x2=\"316.0\" y2=\"236\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"316.0\" y=\"189.42857142857144\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">6</text><line x1=\"24\" y1=\"236.0\" x2=\"316\" y2=\"236.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"240.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><line x1=\"24\" y1=\"205.7\" x2=\"316\" y2=\"205.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"209.71428571428572\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><line x1=\"24\" y1=\"175.4\" x2=\"316\" y2=\"175.4\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"24\" y1=\"145.1\" x2=\"316\" y2=\"145.1\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"149.14285714285717\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><line x1=\"24\" y1=\"114.9\" x2=\"316\" y2=\"114.9\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"118.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><line x1=\"24\" y1=\"84.6\" x2=\"316\" y2=\"84.6\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"88.57142857142856\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"24\" y1=\"54.3\" x2=\"316\" y2=\"54.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"58.285714285714306\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><line x1=\"24\" y1=\"24.0\" x2=\"316\" y2=\"24.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"92.0\" y=\"28.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><line x1=\"18\" y1=\"175.4\" x2=\"322\" y2=\"175.4\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"97.0\" y1=\"242\" x2=\"97.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 10 5 0 10z\" fill=\"#A8322A\"/></marker></defs><line x1=\"133.5\" y1=\"145.1\" x2=\"243.0\" y2=\"84.6\" stroke=\"#A8322A\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><circle cx=\"133.5\" cy=\"145.1\" r=\"4\" fill=\"#A8322A\"/><text x=\"140.5\" y=\"138.14285714285717\" font-size=\"12\" fill=\"#A8322A\" text-anchor=\"start\">A(1, 1)</text><circle cx=\"243.0\" cy=\"84.6\" r=\"4\" fill=\"#A8322A\"/><text x=\"250.0\" y=\"77.57142857142856\" font-size=\"12\" fill=\"#A8322A\" text-anchor=\"start\">B(4, 3)</text></svg>",
         "caption": "El vector $\\overrightarrow{AB} = (3, 2)$."
        },
        {
         "t": "list",
         "items": [
          "Suma: $(a, b) + (c, d) = (a + c,\\ b + d)$.",
          "Por un número: $k \\cdot (a, b) = (ka,\\ kb)$.",
          "Módulo (largo): $|(a, b)| = \\sqrt{a^2 + b^2}$, por Pitágoras."
         ]
        },
        {
         "t": "example",
         "statement": "Si $\\vec{u} = (2, -1)$ y $\\vec{v} = (-3, 4)$, calcula $2\\vec{u} + \\vec{v}$.",
         "steps": [
          "$2\\vec{u} = (4, -2)$.",
          "$(4, -2) + (-3, 4) = (1, 2)$."
         ],
         "answer": "$(1, 2)$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es el vector que va de $A(2, 5)$ a $B(-1, 7)$?",
           "a": "$(-3, 2)$",
           "sol": "$(-1 - 2,\\ 7 - 5)$."
          },
          {
           "q": "Calcula $(3, -2) - (1, 4)$.",
           "a": "$(2, -6)$",
           "sol": "Componente a componente."
          },
          {
           "q": "¿Cuál es el módulo de $(6, 8)$?",
           "a": "$10$",
           "sol": "$\\sqrt{36 + 64}$."
          },
          {
           "q": "¿En qué cuadrante está el punto $(-3, 2)$?",
           "a": "En el segundo",
           "sol": "$x$ negativo, $y$ positivo."
          }
         ]
        }
       ]
      },
      {
       "id": "13.2",
       "title": "Traslación",
       "blocks": [
        {
         "t": "p",
         "text": "Una <strong>transformación isométrica</strong> mueve una figura sin cambiar su forma ni su tamaño. Hay tres: traslación, reflexión y rotación."
        },
        {
         "t": "def",
         "title": "Traslación",
         "text": "Trasladar según el vector $(a, b)$ es sumar ese vector a cada punto: $(x, y) \\to (x + a,\\ y + b)$. La figura se desliza sin girar."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 340 270\" role=\"img\" aria-label=\"Plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"24.0\" y1=\"24\" x2=\"24.0\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"24.0\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><line x1=\"60.5\" y1=\"24\" x2=\"60.5\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"60.5\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><line x1=\"97.0\" y1=\"24\" x2=\"97.0\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"97.0\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><line x1=\"133.5\" y1=\"24\" x2=\"133.5\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"133.5\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><line x1=\"170.0\" y1=\"24\" x2=\"170.0\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"206.5\" y1=\"24\" x2=\"206.5\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"206.5\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><line x1=\"243.0\" y1=\"24\" x2=\"243.0\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"243.0\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><line x1=\"279.5\" y1=\"24\" x2=\"279.5\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"279.5\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><line x1=\"316.0\" y1=\"24\" x2=\"316.0\" y2=\"246\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"316.0\" y=\"164.85714285714286\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><line x1=\"24\" y1=\"246.0\" x2=\"316\" y2=\"246.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"250.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><line x1=\"24\" y1=\"214.3\" x2=\"316\" y2=\"214.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"218.28571428571428\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><line x1=\"24\" y1=\"182.6\" x2=\"316\" y2=\"182.6\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"186.57142857142858\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><line x1=\"24\" y1=\"150.9\" x2=\"316\" y2=\"150.9\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"24\" y1=\"119.1\" x2=\"316\" y2=\"119.1\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"123.14285714285715\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><line x1=\"24\" y1=\"87.4\" x2=\"316\" y2=\"87.4\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"91.42857142857142\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><line x1=\"24\" y1=\"55.7\" x2=\"316\" y2=\"55.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"59.71428571428572\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"24\" y1=\"24.0\" x2=\"316\" y2=\"24.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"165.0\" y=\"28.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><line x1=\"18\" y1=\"150.9\" x2=\"322\" y2=\"150.9\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"170.0\" y1=\"252\" x2=\"170.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 10 5 0 10z\" fill=\"#A8322A\"/></marker></defs><polygon points=\"60.5,119.1 133.5,119.1 97.0,55.7\" fill=\"#E6ECFA\" fill-opacity=\".55\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><text x=\"97.0\" y=\"102.99999999999997\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">T</text><polygon points=\"206.5,182.6 279.5,182.6 243.0,119.1\" fill=\"#F7E3DE\" fill-opacity=\".55\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><text x=\"243.0\" y=\"166.42857142857144\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\">T′</text><line x1=\"97.0\" y1=\"55.7\" x2=\"243.0\" y2=\"119.1\" stroke=\"#A8322A\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><text x=\"178.0\" y=\"81.42857142857144\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"start\" font-style=\"italic\">(4, −2)</text></svg>",
         "caption": "El triángulo $T$ trasladado según $(4, -2)$."
        },
        {
         "t": "example",
         "statement": "El punto $P(-2, 5)$ se traslada según $(3, -4)$. ¿Dónde queda?",
         "steps": [
          "$(-2 + 3,\\ 5 - 4)$."
         ],
         "answer": "$P'(1, 1)$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Traslada $A(4, -1)$ según $(-6, 2)$.",
           "a": "$(-2, 1)$",
           "sol": "Se suma el vector."
          },
          {
           "q": "$B(1, 3)$ se trasladó y quedó en $B'(5, 0)$. ¿Cuál fue el vector?",
           "a": "$(4, -3)$",
           "sol": "$B' - B$."
          },
          {
           "q": "Después de trasladar según $(2, 2)$ un punto quedó en $(0, 7)$. ¿Dónde estaba?",
           "a": "$(-2, 5)$",
           "sol": "Se resta el vector."
          },
          {
           "q": "Se traslada un punto según $(1, 3)$ y luego según $(-4, 2)$. ¿Qué traslación única equivale?",
           "a": "$(-3, 5)$",
           "sol": "Se suman los vectores."
          }
         ]
        }
       ]
      },
      {
       "id": "13.3",
       "title": "Reflexión",
       "blocks": [
        {
         "t": "p",
         "text": "Una <strong>reflexión</strong> es como un espejo: cada punto queda al otro lado de una recta (el eje de simetría), a la misma distancia."
        },
        {
         "t": "table",
         "head": [
          "Reflexión respecto de…",
          "El punto $(x, y)$ queda en"
         ],
         "rows": [
          [
           "el eje $x$",
           "$(x, -y)$"
          ],
          [
           "el eje $y$",
           "$(-x, y)$"
          ],
          [
           "el origen (simetría central)",
           "$(-x, -y)$"
          ],
          [
           "la recta $y = x$",
           "$(y, x)$"
          ]
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 360 200\" role=\"img\" aria-label=\"Plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"24.0\" y1=\"24\" x2=\"24.0\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"24.0\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-5</text><line x1=\"55.2\" y1=\"24\" x2=\"55.2\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"55.2\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><line x1=\"86.4\" y1=\"24\" x2=\"86.4\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"86.4\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><line x1=\"117.6\" y1=\"24\" x2=\"117.6\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"117.6\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><line x1=\"148.8\" y1=\"24\" x2=\"148.8\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.8\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><line x1=\"180.0\" y1=\"24\" x2=\"180.0\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"211.2\" y1=\"24\" x2=\"211.2\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"211.2\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><line x1=\"242.4\" y1=\"24\" x2=\"242.4\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"242.39999999999998\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><line x1=\"273.6\" y1=\"24\" x2=\"273.6\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"273.6\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><line x1=\"304.8\" y1=\"24\" x2=\"304.8\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"304.8\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><line x1=\"336.0\" y1=\"24\" x2=\"336.0\" y2=\"176\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"336.0\" y=\"159.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><line x1=\"24\" y1=\"176.0\" x2=\"336\" y2=\"176.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"175.0\" y=\"180.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><line x1=\"24\" y1=\"145.6\" x2=\"336\" y2=\"145.6\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"24\" y1=\"115.2\" x2=\"336\" y2=\"115.2\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"175.0\" y=\"119.19999999999999\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><line x1=\"24\" y1=\"84.8\" x2=\"336\" y2=\"84.8\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"175.0\" y=\"88.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><line x1=\"24\" y1=\"54.4\" x2=\"336\" y2=\"54.4\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"175.0\" y=\"58.39999999999999\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"24\" y1=\"24.0\" x2=\"336\" y2=\"24.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"175.0\" y=\"28.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><line x1=\"18\" y1=\"145.6\" x2=\"342\" y2=\"145.6\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"180.0\" y1=\"182\" x2=\"180.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 10 5 0 10z\" fill=\"#A8322A\"/></marker></defs><polygon points=\"211.2,115.2 304.8,115.2 304.8,54.4\" fill=\"#E6ECFA\" fill-opacity=\".55\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><text x=\"273.6\" y=\"99.93333333333332\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">F</text><polygon points=\"148.8,115.2 55.2,115.2 55.2,54.4\" fill=\"#F7E3DE\" fill-opacity=\".55\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><text x=\"86.4\" y=\"99.93333333333332\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\">F′</text></svg>",
         "caption": "Reflexión respecto del eje $y$: cambia el signo de $x$."
        },
        {
         "t": "mistake",
         "wrong": "Al reflejar respecto del eje $x$, cambia la coordenada $x$.",
         "right": "Cambia la coordenada $y$: $(x, y) \\to (x, -y)$.",
         "why": "El punto se mueve <strong>perpendicular</strong> al eje: si el eje es horizontal, se mueve en vertical."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Refleja $(3, -5)$ respecto del eje $x$.",
           "a": "$(3, 5)$",
           "sol": "Cambia el signo de $y$."
          },
          {
           "q": "Refleja $(-2, 6)$ respecto del eje $y$.",
           "a": "$(2, 6)$",
           "sol": "Cambia el signo de $x$."
          },
          {
           "q": "Refleja $(4, 1)$ respecto del origen.",
           "a": "$(-4, -1)$",
           "sol": "Cambian ambos signos."
          },
          {
           "q": "Refleja $(2, 7)$ respecto de la recta $y = x$.",
           "a": "$(7, 2)$",
           "sol": "Se intercambian las coordenadas."
          },
          {
           "q": "¿Cuántos ejes de simetría tiene un cuadrado?",
           "a": "4",
           "sol": "Dos diagonales y dos que pasan por los puntos medios de los lados."
          }
         ]
        }
       ]
      },
      {
       "id": "13.4",
       "title": "Rotación",
       "blocks": [
        {
         "t": "p",
         "text": "Una <strong>rotación</strong> gira la figura en torno a un punto (el centro) en un cierto ángulo. Por convención, el sentido positivo es el <strong>antihorario</strong> (contrario a las agujas del reloj)."
        },
        {
         "t": "table",
         "head": [
          "Rotación en torno al origen",
          "El punto $(x, y)$ queda en"
         ],
         "rows": [
          [
           "$90^\\circ$ antihorario",
           "$(-y, x)$"
          ],
          [
           "$180^\\circ$",
           "$(-x, -y)$"
          ],
          [
           "$270^\\circ$ antihorario ($= 90^\\circ$ horario)",
           "$(y, -x)$"
          ]
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 340 230\" role=\"img\" aria-label=\"Plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"24.0\" y1=\"24\" x2=\"24.0\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"24.0\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><line x1=\"56.4\" y1=\"24\" x2=\"56.4\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"56.44444444444444\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><line x1=\"88.9\" y1=\"24\" x2=\"88.9\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"88.88888888888889\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><line x1=\"121.3\" y1=\"24\" x2=\"121.3\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"121.33333333333333\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><line x1=\"153.8\" y1=\"24\" x2=\"153.8\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"186.2\" y1=\"24\" x2=\"186.2\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"186.22222222222223\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><line x1=\"218.7\" y1=\"24\" x2=\"218.7\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"218.66666666666666\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><line x1=\"251.1\" y1=\"24\" x2=\"251.1\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"251.11111111111111\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><line x1=\"283.6\" y1=\"24\" x2=\"283.6\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"283.55555555555554\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><line x1=\"316.0\" y1=\"24\" x2=\"316.0\" y2=\"206\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"316.0\" y=\"189.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><line x1=\"24\" y1=\"206.0\" x2=\"316\" y2=\"206.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"210.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><line x1=\"24\" y1=\"175.7\" x2=\"316\" y2=\"175.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"24\" y1=\"145.3\" x2=\"316\" y2=\"145.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"149.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><line x1=\"24\" y1=\"115.0\" x2=\"316\" y2=\"115.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"119.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><line x1=\"24\" y1=\"84.7\" x2=\"316\" y2=\"84.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"88.66666666666667\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"24\" y1=\"54.3\" x2=\"316\" y2=\"54.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"58.333333333333314\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><line x1=\"24\" y1=\"24.0\" x2=\"316\" y2=\"24.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"148.77777777777777\" y=\"28.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><line x1=\"18\" y1=\"175.7\" x2=\"322\" y2=\"175.7\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"153.8\" y1=\"212\" x2=\"153.8\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 10 5 0 10z\" fill=\"#A8322A\"/></marker></defs><line x1=\"153.8\" y1=\"175.7\" x2=\"283.6\" y2=\"115.0\" stroke=\"#A8322A\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><line x1=\"153.8\" y1=\"175.7\" x2=\"88.9\" y2=\"54.3\" stroke=\"#A8322A\" stroke-width=\"2\" marker-end=\"url(#ah)\"/><circle cx=\"283.6\" cy=\"115.0\" r=\"4\" fill=\"#A8322A\"/><text x=\"290.55555555555554\" y=\"108.0\" font-size=\"12\" fill=\"#A8322A\" text-anchor=\"start\">P(4, 2)</text><circle cx=\"88.9\" cy=\"54.3\" r=\"4\" fill=\"#A8322A\"/><text x=\"95.88888888888889\" y=\"47.333333333333314\" font-size=\"12\" fill=\"#A8322A\" text-anchor=\"start\">P′(−2, 4)</text></svg>",
         "caption": "Rotar $P$ en $90^\\circ$ antihorario en torno al origen."
        },
        {
         "t": "tip",
         "text": "Para no confundirte, prueba con un punto fácil: $(1, 0)$ girado $90^\\circ$ antihorario debe quedar en $(0, 1)$, arriba."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Rota $(3, 1)$ en $90^\\circ$ antihorario en torno al origen.",
           "a": "$(-1, 3)$",
           "sol": "$(x, y) \\to (-y, x)$."
          },
          {
           "q": "Rota $(-2, 5)$ en $180^\\circ$ en torno al origen.",
           "a": "$(2, -5)$",
           "sol": "Cambian ambos signos."
          },
          {
           "q": "Rota $(4, -3)$ en $270^\\circ$ antihorario en torno al origen.",
           "a": "$(-3, -4)$",
           "sol": "$(x, y) \\to (y, -x)$."
          },
          {
           "q": "¿Qué rotación en torno al origen equivale a reflejar respecto del origen?",
           "a": "La de $180^\\circ$",
           "sol": "Ambas llevan $(x, y)$ a $(-x, -y)$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 14,
     "title": "Semejanza",
     "skills": [
      "Semejanza",
      "Homotecia",
      "Teorema de Tales"
     ],
     "sections": [
      {
       "id": "14.1",
       "title": "Figuras semejantes",
       "blocks": [
        {
         "t": "def",
         "title": "Semejanza",
         "text": "Dos figuras son <strong>semejantes</strong> si tienen la misma forma: sus ángulos son iguales y sus lados correspondientes son proporcionales. El cociente entre lados correspondientes es la <strong>razón de semejanza</strong> $k$."
        },
        {
         "t": "table",
         "head": [
          "Si la razón de semejanza es $k$…",
          "entonces"
         ],
         "rows": [
          [
           "los lados",
           "están en razón $k$"
          ],
          [
           "los perímetros",
           "están en razón $k$"
          ],
          [
           "las áreas",
           "están en razón $k^2$"
          ],
          [
           "los volúmenes (cuerpos)",
           "están en razón $k^3$"
          ]
         ]
        },
        {
         "t": "p",
         "text": "Para triángulos basta con menos: son semejantes si tienen <strong>dos ángulos iguales</strong>, o sus <strong>tres lados proporcionales</strong>, o dos lados proporcionales y el ángulo entre ellos igual."
        },
        {
         "t": "example",
         "statement": "Dos triángulos son semejantes con razón $3 : 1$. Si el pequeño tiene área $10\\ \\text{cm}^2$, ¿cuál es el área del grande?",
         "steps": [
          "Las áreas están en razón $k^2 = 9$.",
          "$10 \\cdot 9$."
         ],
         "answer": "$90\\ \\text{cm}^2$"
        },
        {
         "t": "mistake",
         "wrong": "Si los lados se duplican, el área se duplica.",
         "right": "El área se multiplica por 4.",
         "why": "Al área la afectan dos dimensiones: $2 \\cdot 2 = 4$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un triángulo tiene lados 4, 6 y 8. Otro semejante tiene su lado menor de 10. ¿Cuánto mide su lado mayor?",
           "a": "$20$",
           "sol": "$k = \\frac{10}{4} = 2{,}5$; $8 \\cdot 2{,}5$."
          },
          {
           "q": "Dos cuadrados tienen lados 3 y 12. ¿En qué razón están sus áreas?",
           "a": "$1 : 16$",
           "sol": "$k = 4$, $k^2 = 16$."
          },
          {
           "q": "Dos figuras semejantes tienen perímetros 18 y 27. Si el área de la menor es 36, ¿cuál es el área de la mayor?",
           "a": "$81$",
           "sol": "$k = 1{,}5$; $36 \\cdot 2{,}25$."
          },
          {
           "q": "Dos cubos semejantes tienen aristas 2 y 6. ¿Cuántas veces cabe el volumen del pequeño en el grande?",
           "a": "27 veces",
           "sol": "$k^3 = 27$."
          }
         ]
        }
       ]
      },
      {
       "id": "14.2",
       "title": "Teorema de Tales",
       "blocks": [
        {
         "t": "p",
         "text": "Si se corta un triángulo con una recta <strong>paralela</strong> a uno de sus lados, se forma un triángulo pequeño semejante al grande. De ahí salen proporciones muy útiles:"
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 340 210\" role=\"img\" aria-label=\"Triángulo ABC cortado por DE paralela a BC\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"40\" y1=\"190\" x2=\"300\" y2=\"190\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"40\" y1=\"190\" x2=\"200\" y2=\"20\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"300\" y1=\"190\" x2=\"200\" y2=\"20\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"104\" y1=\"122\" x2=\"260\" y2=\"122\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><text x=\"200\" y=\"14\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">A</text><text x=\"30\" y=\"200\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">B</text><text x=\"312\" y=\"200\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">C</text><text x=\"92\" y=\"122\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">D</text><text x=\"274\" y=\"122\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\">E</text><text x=\"170\" y=\"116\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">DE ∥ BC</text></svg>",
         "caption": "Si $DE \\parallel BC$, el triángulo $ADE$ es semejante al $ABC$."
        },
        {
         "t": "math",
         "lines": [
          "\\frac{AD}{AB} = \\frac{AE}{AC} = \\frac{DE}{BC} \\qquad \\frac{AD}{DB} = \\frac{AE}{EC}"
         ]
        },
        {
         "t": "example",
         "statement": "En la figura, $AD = 4$, $DB = 6$ y $AE = 6$. ¿Cuánto mide $EC$?",
         "steps": [
          "Por Tales: $\\frac{AD}{DB} = \\frac{AE}{EC}$, es decir, $\\frac{4}{6} = \\frac{6}{EC}$.",
          "$4 \\cdot EC = 36$."
         ],
         "answer": "$EC = 9$"
        },
        {
         "t": "example",
         "statement": "Un poste de 2 m proyecta una sombra de 3 m. A la misma hora, un árbol proyecta una sombra de 12 m. ¿Cuánto mide el árbol?",
         "steps": [
          "Los rayos de sol son paralelos: los triángulos poste-sombra y árbol-sombra son semejantes.",
          "$\\frac{h}{12} = \\frac{2}{3}$."
         ],
         "answer": "8 m"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con $DE \\parallel BC$: $AD = 3$, $AB = 9$ y $BC = 12$. ¿Cuánto mide $DE$?",
           "a": "$4$",
           "sol": "$\\frac{DE}{12} = \\frac{3}{9}$."
          },
          {
           "q": "Con $DE \\parallel BC$: $AD = 5$, $DB = 10$ y $EC = 8$. ¿Cuánto mide $AE$?",
           "a": "$4$",
           "sol": "$\\frac{5}{10} = \\frac{AE}{8}$."
          },
          {
           "q": "Una persona de 1,6 m proyecta una sombra de 2 m. Un edificio proyecta una sombra de 25 m. ¿Cuánto mide el edificio?",
           "a": "20 m",
           "sol": "$\\frac{h}{25} = \\frac{1{,}6}{2}$."
          },
          {
           "q": "Con $DE \\parallel BC$: $AD = 2$, $DB = x$, $AE = 3$ y $EC = 6$. ¿Cuánto vale $x$?",
           "a": "$x = 4$",
           "sol": "$\\frac{2}{x} = \\frac{3}{6}$."
          }
         ]
        }
       ]
      },
      {
       "id": "14.3",
       "title": "Escalas y homotecia",
       "blocks": [
        {
         "t": "p",
         "text": "Los planos, mapas y maquetas son figuras semejantes a la realidad. La <strong>escala</strong> $1 : n$ indica que 1 unidad en el dibujo equivale a $n$ unidades reales."
        },
        {
         "t": "def",
         "title": "Homotecia",
         "text": "Es una transformación que agranda o achica una figura desde un punto (el centro) multiplicando las distancias por una razón $k$. Si $|k| > 1$ la figura se agranda; si $|k| < 1$, se achica. La figura obtenida es semejante a la original. Con centro en el origen: $(x, y) \\to (kx, ky)$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 300 250\" role=\"img\" aria-label=\"Plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"24.0\" y1=\"24\" x2=\"24.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"24.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><line x1=\"66.0\" y1=\"24\" x2=\"66.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"108.0\" y1=\"24\" x2=\"108.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"108.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><line x1=\"150.0\" y1=\"24\" x2=\"150.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"150.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><line x1=\"192.0\" y1=\"24\" x2=\"192.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"192.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><line x1=\"234.0\" y1=\"24\" x2=\"234.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"234.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><line x1=\"276.0\" y1=\"24\" x2=\"276.0\" y2=\"226\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"276.0\" y=\"206.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><line x1=\"24\" y1=\"226.0\" x2=\"276\" y2=\"226.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"230.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><line x1=\"24\" y1=\"192.3\" x2=\"276\" y2=\"192.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><line x1=\"24\" y1=\"158.7\" x2=\"276\" y2=\"158.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"162.66666666666669\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><line x1=\"24\" y1=\"125.0\" x2=\"276\" y2=\"125.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"129.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><line x1=\"24\" y1=\"91.3\" x2=\"276\" y2=\"91.3\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"95.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"24\" y1=\"57.7\" x2=\"276\" y2=\"57.7\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"61.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><line x1=\"24\" y1=\"24.0\" x2=\"276\" y2=\"24.0\" stroke=\"#1D3A9A\" stroke-opacity=\".09\"/><text x=\"61.0\" y=\"28.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><line x1=\"18\" y1=\"192.3\" x2=\"282\" y2=\"192.3\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"66.0\" y1=\"232\" x2=\"66.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><defs><marker id=\"ah\" viewBox=\"0 0 10 10\" refX=\"9\" refY=\"5\" markerWidth=\"7\" markerHeight=\"7\" orient=\"auto-start-reverse\"><path d=\"M0 0 10 5 0 10z\" fill=\"#A8322A\"/></marker></defs><polygon points=\"108.0,158.7 150.0,158.7 150.0,125.0\" fill=\"#E6ECFA\" fill-opacity=\".55\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><polygon points=\"150.0,125.0 234.0,125.0 234.0,57.7\" fill=\"#F7E3DE\" fill-opacity=\".55\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><circle cx=\"66.0\" cy=\"192.3\" r=\"4\" fill=\"#A8322A\"/><text x=\"73.0\" y=\"185.33333333333334\" font-size=\"12\" fill=\"#A8322A\" text-anchor=\"start\">O</text></svg>",
         "caption": "Homotecia de centro $O$ y razón $k = 2$."
        },
        {
         "t": "example",
         "statement": "En un plano a escala $1 : 200$, una pieza mide 2,5 cm por 2 cm. ¿Cuál es su área real?",
         "steps": [
          "Medidas reales: $2{,}5 \\cdot 200 = 500$ cm $= 5$ m y $2 \\cdot 200 = 400$ cm $= 4$ m.",
          "Área: $5 \\cdot 4$."
         ],
         "answer": "$20\\ \\text{m}^2$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "En un mapa a escala $1 : 100.000$, dos ciudades están a 7 cm. ¿Cuál es la distancia real?",
           "a": "7 km",
           "sol": "$700.000$ cm."
          },
          {
           "q": "Una maqueta a escala $1 : 50$ mide 30 cm de alto. ¿Cuánto mide el edificio real?",
           "a": "15 m",
           "sol": "$30 \\cdot 50 = 1.500$ cm."
          },
          {
           "q": "Aplica una homotecia de centro en el origen y razón 3 al punto $(2, -1)$.",
           "a": "$(6, -3)$",
           "sol": "Se multiplican las coordenadas por 3."
          },
          {
           "q": "Una foto de 10 cm × 15 cm se amplía con razón 2. ¿Cuántas veces mayor es su área?",
           "a": "4 veces",
           "sol": "$k^2 = 4$."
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
   "key": "probabilidad",
   "topic": "probabilidad",
   "roman": "IV",
   "title": "Probabilidad y estadística",
   "intro": "Tablas, gráficos, medidas de posición y probabilidades: leer datos y decidir con incertidumbre.",
   "units": [
    {
     "n": 15,
     "title": "Tablas, gráficos y promedio",
     "skills": [
      "Frecuencia relativa",
      "Frecuencia absoluta",
      "Frecuencia relativa y porcentaje",
      "Promedio",
      "Promedio en tabla de frecuencias",
      "Cambio del promedio",
      "Moda",
      "Mediana",
      "Rango",
      "Interpretación de gráficos",
      "Lectura de gráficos",
      "Lectura de datos",
      "Interpretación de tablas"
     ],
     "sections": [
      {
       "id": "15.1",
       "title": "Tablas de frecuencia",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando hay muchos datos, se ordenan en una tabla que dice cuántas veces aparece cada valor."
        },
        {
         "t": "table",
         "head": [
          "Hermanos",
          "$f$ (absoluta)",
          "$F$ (acumulada)",
          "$f_r$ (relativa)",
          "%"
         ],
         "rows": [
          [
           "0",
           "4",
           "4",
           "$\\frac{4}{20} = 0{,}2$",
           "20 %"
          ],
          [
           "1",
           "9",
           "13",
           "$0{,}45$",
           "45 %"
          ],
          [
           "2",
           "5",
           "18",
           "$0{,}25$",
           "25 %"
          ],
          [
           "3",
           "2",
           "20",
           "$0{,}1$",
           "10 %"
          ],
          [
           "Total",
           "20",
           "",
           "1",
           "100 %"
          ]
         ]
        },
        {
         "t": "list",
         "items": [
          "<strong>Frecuencia absoluta</strong> $f$: cuántas veces aparece el valor.",
          "<strong>Frecuencia acumulada</strong> $F$: cuántos datos hay hasta ese valor (incluido).",
          "<strong>Frecuencia relativa</strong> $f_r = \\frac{f}{n}$: qué fracción del total representa. Las relativas siempre suman 1 (o 100 %)."
         ]
        },
        {
         "t": "example",
         "statement": "En la tabla, ¿qué porcentaje de los estudiantes tiene a lo más 1 hermano?",
         "steps": [
          "«A lo más 1» es 0 o 1: la frecuencia acumulada hasta 1 es 13.",
          "$\\frac{13}{20} = 0{,}65$."
         ],
         "answer": "$65\\,\\%$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con la tabla, ¿cuántos estudiantes tienen más de 1 hermano?",
           "a": "7",
           "sol": "$5 + 2$."
          },
          {
           "q": "Con la tabla, ¿qué fracción de los estudiantes tiene exactamente 2 hermanos?",
           "a": "$\\dfrac{1}{4}$",
           "sol": "$\\frac{5}{20}$."
          },
          {
           "q": "En una encuesta a 40 personas, la frecuencia relativa de «sí» es 0,35. ¿Cuántas dijeron que sí?",
           "a": "14",
           "sol": "$0{,}35 \\cdot 40$."
          },
          {
           "q": "En una tabla, las frecuencias relativas de tres categorías son $0{,}2$; $0{,}5$ y $x$. ¿Cuánto vale $x$?",
           "a": "$0{,}3$",
           "sol": "Suman 1."
          }
         ]
        }
       ]
      },
      {
       "id": "15.2",
       "title": "Gráficos",
       "blocks": [
        {
         "t": "p",
         "text": "Cada gráfico sirve para algo distinto. Antes de responder, lee el <strong>título</strong>, los <strong>ejes</strong> y la <strong>escala</strong>: muchos errores vienen de leer mal las unidades."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 420 220\" role=\"img\" aria-label=\"Gráfico de barras\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"34\" y1=\"186\" x2=\"403.0\" y2=\"186\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"34\" y1=\"186\" x2=\"34\" y2=\"14\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"34\" y1=\"186.0\" x2=\"403.0\" y2=\"186.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"190.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">0</text><line x1=\"34\" y1=\"159.3\" x2=\"403.0\" y2=\"159.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"163.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><line x1=\"34\" y1=\"132.7\" x2=\"403.0\" y2=\"132.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"136.66666666666669\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><line x1=\"34\" y1=\"106.0\" x2=\"403.0\" y2=\"106.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"110.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">9</text><line x1=\"34\" y1=\"79.3\" x2=\"403.0\" y2=\"79.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"83.33333333333334\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">12</text><line x1=\"34\" y1=\"52.7\" x2=\"403.0\" y2=\"52.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"56.66666666666666\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">15</text><line x1=\"34\" y1=\"26.0\" x2=\"403.0\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><text x=\"28\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">18</text><rect x=\"49.1\" y=\"79.3\" width=\"43.6\" height=\"106.7\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"70.9\" y=\"202\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">Lun</text><text x=\"70.9\" y=\"73.33333333333334\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">12</text><rect x=\"122.9\" y=\"26.0\" width=\"43.6\" height=\"160.0\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"144.7\" y=\"202\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">Mar</text><text x=\"144.7\" y=\"20.0\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">18</text><rect x=\"196.7\" y=\"106.0\" width=\"43.6\" height=\"80.0\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"218.5\" y=\"202\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">Mié</text><text x=\"218.5\" y=\"100.0\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">9</text><rect x=\"270.5\" y=\"52.7\" width=\"43.6\" height=\"133.3\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"292.3\" y=\"202\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">Jue</text><text x=\"292.3\" y=\"46.66666666666666\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">15</text><rect x=\"344.3\" y=\"132.7\" width=\"43.6\" height=\"53.3\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"366.09999999999997\" y=\"202\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">Vie</text><text x=\"366.09999999999997\" y=\"126.66666666666669\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\">6</text></svg>",
         "caption": "Gráfico de barras: estudiantes que usaron la biblioteca cada día."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 200\" role=\"img\" aria-label=\"Gráfico circular\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><path d=\"M110 100 L110.0 20.0 A80 80 0 0 1 134.7 176.1 Z\" fill=\"#1D3A9A\" stroke=\"#FFFDF7\" stroke-width=\"2\"/><rect x=\"220\" y=\"40\" width=\"14\" height=\"14\" fill=\"#1D3A9A\" stroke=\"#1D3A9A\" stroke-width=\".8\"/><text x=\"242\" y=\"52\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">Bus: 45 %</text><path d=\"M110 100 L134.7 176.1 A80 80 0 0 1 30.0 100.0 Z\" fill=\"#6C83C9\" stroke=\"#FFFDF7\" stroke-width=\"2\"/><rect x=\"220\" y=\"66\" width=\"14\" height=\"14\" fill=\"#6C83C9\" stroke=\"#1D3A9A\" stroke-width=\".8\"/><text x=\"242\" y=\"78\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">Metro: 30 %</text><path d=\"M110 100 L30.0 100.0 A80 80 0 0 1 63.0 35.3 Z\" fill=\"#B9C6EB\" stroke=\"#FFFDF7\" stroke-width=\"2\"/><rect x=\"220\" y=\"92\" width=\"14\" height=\"14\" fill=\"#B9C6EB\" stroke=\"#1D3A9A\" stroke-width=\".8\"/><text x=\"242\" y=\"104\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">A pie: 15 %</text><path d=\"M110 100 L63.0 35.3 A80 80 0 0 1 110.0 20.0 Z\" fill=\"#E6ECFA\" stroke=\"#FFFDF7\" stroke-width=\"2\"/><rect x=\"220\" y=\"118\" width=\"14\" height=\"14\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\".8\"/><text x=\"242\" y=\"130\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">Auto: 10 %</text></svg>",
         "caption": "Gráfico circular: cómo llegan al colegio 20 estudiantes."
        },
        {
         "t": "table",
         "head": [
          "Gráfico",
          "Sirve para"
         ],
         "rows": [
          [
           "Barras",
           "comparar cantidades entre categorías"
          ],
          [
           "Circular",
           "mostrar qué parte del total es cada categoría"
          ],
          [
           "Líneas",
           "ver cómo cambia algo en el tiempo"
          ],
          [
           "Histograma",
           "datos agrupados en intervalos (las barras van pegadas)"
          ]
         ]
        },
        {
         "t": "note",
         "text": "En un gráfico circular, cada categoría ocupa un ángulo proporcional a su frecuencia: $\\frac{f}{n} \\cdot 360^\\circ$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "En el gráfico de barras, ¿cuántos estudiantes fueron a la biblioteca en toda la semana?",
           "a": "60",
           "sol": "$12 + 18 + 9 + 15 + 6$."
          },
          {
           "q": "En el gráfico de barras, ¿qué porcentaje de las visitas fue el martes?",
           "a": "$30\\,\\%$",
           "sol": "$\\frac{18}{60}$."
          },
          {
           "q": "En el gráfico circular, ¿qué ángulo corresponde a «Bus»?",
           "a": "$162^\\circ$",
           "sol": "$\\frac{9}{20} \\cdot 360^\\circ$."
          },
          {
           "q": "Si en un gráfico circular una categoría ocupa $90^\\circ$, ¿qué porcentaje representa?",
           "a": "$25\\,\\%$",
           "sol": "$\\frac{90}{360}$."
          }
         ]
        }
       ]
      },
      {
       "id": "15.3",
       "title": "Promedio, mediana y moda",
       "blocks": [
        {
         "t": "table",
         "head": [
          "Medida",
          "Qué es",
          "Con 2, 3, 3, 5, 7"
         ],
         "rows": [
          [
           "Promedio (media)",
           "suma de los datos dividida por la cantidad de datos",
           "$\\frac{20}{5} = 4$"
          ],
          [
           "Mediana",
           "el dato del centro, con los datos ordenados",
           "$3$"
          ],
          [
           "Moda",
           "el dato que más se repite",
           "$3$"
          ],
          [
           "Rango",
           "dato mayor menos dato menor",
           "$7 - 2 = 5$"
          ]
         ]
        },
        {
         "t": "p",
         "text": "Si hay una cantidad <strong>par</strong> de datos, la mediana es el promedio de los dos del centro. En una tabla de frecuencias, el promedio se calcula multiplicando cada valor por su frecuencia:"
        },
        {
         "t": "math",
         "lines": [
          "\\bar{x} = \\frac{x_1 f_1 + x_2 f_2 + \\dots + x_k f_k}{n}"
         ]
        },
        {
         "t": "example",
         "statement": "En la tabla de los hermanos (sección 15.1), ¿cuál es el promedio?",
         "steps": [
          "$0 \\cdot 4 + 1 \\cdot 9 + 2 \\cdot 5 + 3 \\cdot 2 = 0 + 9 + 10 + 6 = 25$.",
          "$\\bar{x} = \\frac{25}{20}$."
         ],
         "answer": "$1{,}25$ hermanos"
        },
        {
         "t": "tip",
         "text": "Si a todos los datos se les suma una cantidad, el promedio aumenta en esa cantidad. Si se multiplican todos por un número, el promedio queda multiplicado por ese número."
        },
        {
         "t": "mistake",
         "wrong": "La mediana de 8, 2, 5 es 2.",
         "right": "Primero se ordena: 2, 5, 8. La mediana es 5.",
         "why": "La mediana se busca siempre en los datos <strong>ordenados</strong>."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Calcula el promedio de 4, 7, 9, 10 y 5.",
           "a": "$7$",
           "sol": "$\\frac{35}{5}$."
          },
          {
           "q": "Calcula la mediana de 12, 5, 9, 20, 7 y 15.",
           "a": "$10{,}5$",
           "sol": "Ordenados: 5, 7, 9, 12, 15, 20; $\\frac{9 + 12}{2}$."
          },
          {
           "q": "Las notas de Ana son 5,0; 6,2 y 5,8. ¿Qué nota necesita en la cuarta para tener promedio 6,0?",
           "a": "$7{,}0$",
           "sol": "Necesita sumar 24; tiene 17."
          },
          {
           "q": "El promedio de 10 datos es 8. Si se agrega un dato igual a 19, ¿cuál es el nuevo promedio?",
           "a": "$9$",
           "sol": "$\\frac{80 + 19}{11}$."
          },
          {
           "q": "¿Cuál es la moda de 3, 5, 5, 6, 8, 8, 8, 9?",
           "a": "$8$",
           "sol": "Aparece 3 veces."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 16,
     "title": "Medidas de posición",
     "skills": [
      "Medidas de posición",
      "Mediana"
     ],
     "sections": [
      {
       "id": "16.1",
       "title": "Cuartiles y percentiles",
       "blocks": [
        {
         "t": "p",
         "text": "Las medidas de posición dividen los datos <strong>ordenados</strong> en partes con la misma cantidad de datos."
        },
        {
         "t": "list",
         "items": [
          "Los <strong>cuartiles</strong> $Q_1$, $Q_2$ y $Q_3$ dividen los datos en cuatro partes iguales. $Q_2$ es la mediana.",
          "Los <strong>percentiles</strong> dividen en cien partes: el percentil $P_k$ deja bajo él (o igual) aproximadamente el $k\\,\\%$ de los datos. Así, $Q_1 = P_{25}$, $Q_2 = P_{50}$ y $Q_3 = P_{75}$."
         ]
        },
        {
         "t": "p",
         "text": "Una forma práctica de calcular los cuartiles: ordenar, buscar la mediana ($Q_2$), y luego la mediana de la mitad inferior ($Q_1$) y de la mitad superior ($Q_3$). Si la cantidad de datos es impar, la mediana no se incluye en las mitades."
        },
        {
         "t": "example",
         "statement": "Encuentra los cuartiles de: 3, 5, 6, 7, 8, 9, 10, 12, 13, 15, 18.",
         "steps": [
          "Son 11 datos ordenados; la mediana es el 6.º: $Q_2 = 9$.",
          "Mitad inferior: 3, 5, 6, 7, 8; su mediana es $Q_1 = 6$.",
          "Mitad superior: 10, 12, 13, 15, 18; su mediana es $Q_3 = 13$."
         ],
         "answer": "$Q_1 = 6$, $Q_2 = 9$, $Q_3 = 13$"
        },
        {
         "t": "note",
         "text": "Que un puntaje esté en el percentil 80 <strong>no</strong> significa que sacó 80 puntos ni el 80 % de las respuestas: significa que superó o igualó a cerca del 80 % de los que rindieron."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Encuentra la mediana y los cuartiles de: 2, 4, 4, 5, 7, 8, 9, 11.",
           "a": "$Q_1 = 4$, $Q_2 = 6$, $Q_3 = 8{,}5$",
           "sol": "Mitades: 2, 4, 4, 5 y 7, 8, 9, 11."
          },
          {
           "q": "En un curso de 40 estudiantes, ¿cuántos tienen una estatura menor o igual al percentil 25, aproximadamente?",
           "a": "10 estudiantes",
           "sol": "El 25 % de 40."
          },
          {
           "q": "Si el $P_{90}$ de un ensayo es 780 puntos, ¿qué significa?",
           "a": "Cerca del 90 % obtuvo 780 puntos o menos",
           "sol": "Solo el 10 % superó ese puntaje."
          },
          {
           "q": "¿Qué cuartil coincide con la mediana?",
           "a": "$Q_2$",
           "sol": "Deja la mitad de los datos a cada lado."
          }
         ]
        }
       ]
      },
      {
       "id": "16.2",
       "title": "Diagrama de cajón",
       "blocks": [
        {
         "t": "p",
         "text": "El diagrama de cajón (o de caja y bigotes) resume un conjunto de datos con cinco números: <strong>mínimo, $Q_1$, mediana, $Q_3$ y máximo</strong>."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 440 120\" role=\"img\" aria-label=\"Diagrama de cajón: mínimo 3, Q1 6, mediana 9, Q3 13, máximo 18\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"82.8\" y1=\"52\" x2=\"141.6\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.5\"/><line x1=\"278.8\" y1=\"52\" x2=\"376.8\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.5\"/><rect x=\"141.6\" y=\"32\" width=\"137.2\" height=\"40\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><line x1=\"200.4\" y1=\"32\" x2=\"200.4\" y2=\"72\" stroke=\"#A8322A\" stroke-width=\"2.2\"/><line x1=\"82.8\" y1=\"42\" x2=\"82.8\" y2=\"62\" stroke=\"#1D3A9A\" stroke-width=\"1.5\"/><line x1=\"376.8\" y1=\"42\" x2=\"376.8\" y2=\"62\" stroke=\"#1D3A9A\" stroke-width=\"1.5\"/><line x1=\"24\" y1=\"90\" x2=\"416\" y2=\"90\" stroke=\"#1D3A9A\" stroke-opacity=\".5\"/><line x1=\"82.8\" y1=\"86\" x2=\"82.8\" y2=\"94\" stroke=\"#1D3A9A\"/><text x=\"82.8\" y=\"108\" font-size=\"11\" fill=\"#1D3A9A\" text-anchor=\"middle\">3</text><text x=\"82.8\" y=\"18\" font-size=\"11\" fill=\"#46558F\" text-anchor=\"middle\">mín</text><line x1=\"141.6\" y1=\"86\" x2=\"141.6\" y2=\"94\" stroke=\"#1D3A9A\"/><text x=\"141.6\" y=\"108\" font-size=\"11\" fill=\"#1D3A9A\" text-anchor=\"middle\">6</text><text x=\"141.6\" y=\"18\" font-size=\"11\" fill=\"#46558F\" text-anchor=\"middle\">Q₁</text><line x1=\"200.4\" y1=\"86\" x2=\"200.4\" y2=\"94\" stroke=\"#1D3A9A\"/><text x=\"200.4\" y=\"108\" font-size=\"11\" fill=\"#1D3A9A\" text-anchor=\"middle\">9</text><text x=\"200.4\" y=\"18\" font-size=\"11\" fill=\"#A8322A\" text-anchor=\"middle\">Q₂</text><line x1=\"278.8\" y1=\"86\" x2=\"278.8\" y2=\"94\" stroke=\"#1D3A9A\"/><text x=\"278.8\" y=\"108\" font-size=\"11\" fill=\"#1D3A9A\" text-anchor=\"middle\">13</text><text x=\"278.8\" y=\"18\" font-size=\"11\" fill=\"#46558F\" text-anchor=\"middle\">Q₃</text><line x1=\"376.8\" y1=\"86\" x2=\"376.8\" y2=\"94\" stroke=\"#1D3A9A\"/><text x=\"376.8\" y=\"108\" font-size=\"11\" fill=\"#1D3A9A\" text-anchor=\"middle\">18</text><text x=\"376.8\" y=\"18\" font-size=\"11\" fill=\"#46558F\" text-anchor=\"middle\">máx</text></svg>",
         "caption": "Diagrama de cajón de los datos de la sección anterior."
        },
        {
         "t": "list",
         "items": [
          "La <strong>caja</strong> va de $Q_1$ a $Q_3$ y contiene el 50 % central de los datos.",
          "La raya dentro de la caja es la <strong>mediana</strong>.",
          "Los <strong>bigotes</strong> llegan al mínimo y al máximo.",
          "El <strong>rango intercuartil</strong> $Q_3 - Q_1$ mide qué tan dispersos están los datos del centro."
         ]
        },
        {
         "t": "example",
         "statement": "Con el diagrama, ¿cuál es el rango y el rango intercuartil?",
         "steps": [
          "Rango: $18 - 3 = 15$.",
          "Rango intercuartil: $13 - 6 = 7$."
         ],
         "answer": "Rango 15 y rango intercuartil 7"
        },
        {
         "t": "tip",
         "text": "Para comparar dos grupos con diagramas de cajón, compara sus medianas (quién está más arriba) y el largo de sus cajas (cuál es más parejo)."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un diagrama de cajón tiene mín 20, $Q_1 = 35$, mediana 42, $Q_3 = 50$ y máx 70. ¿Cuál es el rango intercuartil?",
           "a": "$15$",
           "sol": "$50 - 35$."
          },
          {
           "q": "En el mismo diagrama, ¿qué porcentaje de los datos está entre 35 y 70?",
           "a": "$75\\,\\%$",
           "sol": "Desde $Q_1$ hasta el máximo."
          },
          {
           "q": "En el mismo diagrama, ¿qué porcentaje de los datos es menor o igual a 42?",
           "a": "$50\\,\\%$",
           "sol": "42 es la mediana."
          },
          {
           "q": "El curso A tiene mediana 5,8 y caja de 5,2 a 6,3; el B, mediana 5,5 y caja de 4,1 a 6,5. ¿Cuál tuvo resultados más parejos?",
           "a": "El curso A",
           "sol": "Su caja es más corta: rango intercuartil 1,1 contra 2,4."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 17,
     "title": "Probabilidades",
     "skills": [
      "Regla aditiva de probabilidades",
      "Regla multiplicativa de probabilidades",
      "Evento complementario",
      "Espacio muestral",
      "Principio multiplicativo"
     ],
     "sections": [
      {
       "id": "17.1",
       "title": "Experimentos y espacio muestral",
       "blocks": [
        {
         "t": "p",
         "text": "Un experimento es <strong>aleatorio</strong> si no se puede predecir su resultado aunque se repita en las mismas condiciones: lanzar un dado, sacar una carta, elegir a alguien al azar."
        },
        {
         "t": "def",
         "title": "Espacio muestral",
         "text": "Es el conjunto de <strong>todos los resultados posibles</strong>. Al lanzar una moneda dos veces: $\\Omega = \\{CC, CS, SC, SS\\}$. Un <strong>evento</strong> es cualquier subconjunto: «sale al menos una cara» $= \\{CC, CS, SC\\}$."
        },
        {
         "t": "def",
         "title": "Principio multiplicativo",
         "text": "Si una acción se puede hacer de $m$ formas y otra de $n$ formas, ambas juntas se pueden hacer de $m \\cdot n$ formas."
        },
        {
         "t": "example",
         "statement": "¿Cuántos resultados tiene el experimento de lanzar un dado y una moneda?",
         "steps": [
          "El dado tiene 6 resultados y la moneda 2.",
          "$6 \\cdot 2$."
         ],
         "answer": "12 resultados"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuántos elementos tiene el espacio muestral de lanzar 3 monedas?",
           "a": "8",
           "sol": "$2 \\cdot 2 \\cdot 2$."
          },
          {
           "q": "¿Cuántos resultados hay al lanzar dos dados?",
           "a": "36",
           "sol": "$6 \\cdot 6$."
          },
          {
           "q": "Un menú tiene 3 entradas, 4 fondos y 2 postres. ¿Cuántos almuerzos distintos se pueden armar?",
           "a": "24",
           "sol": "$3 \\cdot 4 \\cdot 2$."
          },
          {
           "q": "Al lanzar dos dados, ¿cuántos resultados suman 7?",
           "a": "6",
           "sol": "(1,6), (2,5), (3,4), (4,3), (5,2), (6,1)."
          }
         ]
        }
       ]
      },
      {
       "id": "17.2",
       "title": "Probabilidad de un evento",
       "blocks": [
        {
         "t": "def",
         "title": "Regla de Laplace",
         "text": "Si todos los resultados son igualmente probables, la probabilidad de un evento $A$ es $P(A) = \\dfrac{\\text{casos favorables}}{\\text{casos posibles}}$."
        },
        {
         "t": "list",
         "items": [
          "La probabilidad está siempre entre 0 (imposible) y 1 (seguro).",
          "<strong>Complemento:</strong> la probabilidad de que <strong>no</strong> ocurra $A$ es $P(A^c) = 1 - P(A)$."
         ]
        },
        {
         "t": "example",
         "statement": "Se lanzan dos dados. ¿Cuál es la probabilidad de que la suma sea 7?",
         "steps": [
          "Casos posibles: $6 \\cdot 6 = 36$.",
          "Casos favorables: 6 (los de la sección anterior).",
          "$P = \\frac{6}{36}$."
         ],
         "answer": "$\\dfrac{1}{6}$"
        },
        {
         "t": "tip",
         "text": "Cuando el problema dice <strong>«al menos uno»</strong>, casi siempre conviene calcular el complemento: $P(\\text{al menos uno}) = 1 - P(\\text{ninguno})$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "En una bolsa hay 5 bolitas rojas, 3 azules y 2 verdes. ¿Cuál es la probabilidad de sacar una azul?",
           "a": "$\\dfrac{3}{10}$",
           "sol": "3 de 10."
          },
          {
           "q": "¿Cuál es la probabilidad de obtener un número primo al lanzar un dado?",
           "a": "$\\dfrac{1}{2}$",
           "sol": "Primos: 2, 3 y 5."
          },
          {
           "q": "Si la probabilidad de que llueva mañana es 0,35, ¿cuál es la probabilidad de que no llueva?",
           "a": "$0{,}65$",
           "sol": "Complemento."
          },
          {
           "q": "Se lanzan 3 monedas. ¿Cuál es la probabilidad de obtener al menos una cara?",
           "a": "$\\dfrac{7}{8}$",
           "sol": "$1 - P(\\text{ninguna}) = 1 - \\frac{1}{8}$."
          },
          {
           "q": "Se elige al azar un número del 1 al 30. ¿Cuál es la probabilidad de que sea múltiplo de 4?",
           "a": "$\\dfrac{7}{30}$",
           "sol": "4, 8, …, 28: son 7."
          }
         ]
        }
       ]
      },
      {
       "id": "17.3",
       "title": "Regla aditiva",
       "blocks": [
        {
         "t": "p",
         "text": "Para la probabilidad de que ocurra <strong>$A$ o $B$</strong> (al menos uno de los dos):"
        },
        {
         "t": "math",
         "lines": [
          "P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"
         ]
        },
        {
         "t": "p",
         "text": "Se resta la intersección porque los casos en que ocurren ambos se contaron dos veces. Si $A$ y $B$ son <strong>mutuamente excluyentes</strong> (no pueden ocurrir juntos), la intersección es 0 y basta con sumar."
        },
        {
         "t": "example",
         "statement": "Se saca una carta de una baraja inglesa (52 cartas). ¿Cuál es la probabilidad de que sea un corazón o una figura (J, Q, K)?",
         "steps": [
          "$P(\\text{corazón}) = \\frac{13}{52}$ y $P(\\text{figura}) = \\frac{12}{52}$.",
          "Corazón y figura a la vez: J, Q y K de corazones, $\\frac{3}{52}$.",
          "$\\frac{13 + 12 - 3}{52} = \\frac{22}{52}$."
         ],
         "answer": "$\\dfrac{11}{26}$"
        },
        {
         "t": "mistake",
         "wrong": "$P(\\text{par o mayor que 3}) = \\frac{3}{6} + \\frac{3}{6} = 1$",
         "right": "$= \\frac{3}{6} + \\frac{3}{6} - \\frac{2}{6} = \\frac{4}{6}$",
         "why": "El 4 y el 6 son pares <strong>y</strong> mayores que 3: se contaron dos veces."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Al lanzar un dado, ¿cuál es la probabilidad de obtener 1 o 6?",
           "a": "$\\dfrac{1}{3}$",
           "sol": "Excluyentes: $\\frac{1}{6} + \\frac{1}{6}$."
          },
          {
           "q": "En un curso de 30, 18 juegan fútbol, 12 juegan básquetbol y 6 juegan ambos. Si se elige uno al azar, ¿cuál es la probabilidad de que juegue alguno de los dos?",
           "a": "$\\dfrac{4}{5}$",
           "sol": "$\\frac{18 + 12 - 6}{30} = \\frac{24}{30}$."
          },
          {
           "q": "Si $P(A) = 0{,}5$, $P(B) = 0{,}4$ y $P(A \\cap B) = 0{,}2$, ¿cuánto es $P(A \\cup B)$?",
           "a": "$0{,}7$",
           "sol": "$0{,}5 + 0{,}4 - 0{,}2$."
          },
          {
           "q": "Se elige un número del 1 al 20. ¿Cuál es la probabilidad de que sea múltiplo de 2 o de 5?",
           "a": "$\\dfrac{3}{5}$",
           "sol": "$\\frac{10 + 4 - 2}{20}$."
          }
         ]
        }
       ]
      },
      {
       "id": "17.4",
       "title": "Regla multiplicativa",
       "blocks": [
        {
         "t": "p",
         "text": "Para la probabilidad de que ocurran <strong>$A$ y $B$</strong> (los dos):"
        },
        {
         "t": "list",
         "items": [
          "Si son <strong>independientes</strong> (uno no afecta al otro, como dos lanzamientos de dado): $P(A \\cap B) = P(A) \\cdot P(B)$.",
          "Si <strong>no</strong> son independientes (por ejemplo, sacar sin reponer), se multiplica la probabilidad del primero por la del segundo <strong>sabiendo que ocurrió el primero</strong>."
         ]
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 420 220\" role=\"img\" aria-label=\"Diagrama de árbol de dos extracciones sin reposición: 3 rojas y 2 azules\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><circle cx=\"30\" cy=\"110\" r=\"5\" fill=\"#1D3A9A\"/><line x1=\"30\" y1=\"110\" x2=\"170\" y2=\"55\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><line x1=\"30\" y1=\"110\" x2=\"170\" y2=\"165\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"95\" y=\"70\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">3/5</text><text x=\"95\" y=\"158\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">2/5</text><text x=\"184\" y=\"60\" font-size=\"15\" fill=\"#A8322A\" text-anchor=\"start\">R</text><text x=\"184\" y=\"170\" font-size=\"15\" fill=\"#1D3A9A\" text-anchor=\"start\">A</text><line x1=\"200\" y1=\"55\" x2=\"330\" y2=\"25\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"55\" x2=\"330\" y2=\"85\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"165\" x2=\"330\" y2=\"135\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"165\" x2=\"330\" y2=\"195\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"262\" y=\"30\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">2/4</text><text x=\"262\" y=\"84\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">2/4</text><text x=\"262\" y=\"140\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">3/4</text><text x=\"262\" y=\"196\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">1/4</text><text x=\"340\" y=\"30\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"start\">RR</text><text x=\"340\" y=\"90\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">RA</text><text x=\"340\" y=\"140\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">AR</text><text x=\"340\" y=\"200\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">AA</text></svg>",
         "caption": "Árbol de dos extracciones sin reposición de una bolsa con 3 rojas (R) y 2 azules (A)."
        },
        {
         "t": "example",
         "statement": "De una bolsa con 3 bolitas rojas y 2 azules se sacan dos, sin reponer. ¿Cuál es la probabilidad de que ambas sean rojas?",
         "steps": [
          "Primera roja: $\\frac{3}{5}$.",
          "Quedan 2 rojas de 4: segunda roja, $\\frac{2}{4}$.",
          "$\\frac{3}{5} \\cdot \\frac{2}{4} = \\frac{6}{20}$."
         ],
         "answer": "$\\dfrac{3}{10}$"
        },
        {
         "t": "tip",
         "text": "En un árbol, se <strong>multiplica</strong> a lo largo de cada camino y se <strong>suman</strong> los caminos que cumplen lo pedido."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Se lanzan un dado y una moneda. ¿Cuál es la probabilidad de obtener un 6 y cara?",
           "a": "$\\dfrac{1}{12}$",
           "sol": "$\\frac{1}{6} \\cdot \\frac{1}{2}$."
          },
          {
           "q": "Con la bolsa del ejemplo (3 rojas y 2 azules, sin reponer), ¿cuál es la probabilidad de sacar una de cada color?",
           "a": "$\\dfrac{3}{5}$",
           "sol": "Caminos RA y AR: $\\frac{3}{5} \\cdot \\frac{2}{4} + \\frac{2}{5} \\cdot \\frac{3}{4}$."
          },
          {
           "q": "La probabilidad de que un tirador acierte es 0,8. Si dispara dos veces de forma independiente, ¿cuál es la probabilidad de que falle ambas?",
           "a": "$0{,}04$",
           "sol": "$0{,}2 \\cdot 0{,}2$."
          },
          {
           "q": "Se sacan dos cartas sin reponer de 10 cartas numeradas del 1 al 10. ¿Cuál es la probabilidad de que ambas sean pares?",
           "a": "$\\dfrac{2}{9}$",
           "sol": "$\\frac{5}{10} \\cdot \\frac{4}{9}$."
          },
          {
           "q": "Con la misma bolsa del ejemplo, pero <strong>con</strong> reposición, ¿cuál es la probabilidad de dos rojas?",
           "a": "$\\dfrac{9}{25}$",
           "sol": "$\\frac{3}{5} \\cdot \\frac{3}{5}$."
          }
         ]
        }
       ]
      }
     ]
    }
   ]
  }
 ]
};
