"use strict";
/* Libro de M2 · generado por tools/gen_libro_m2.py: no editar a mano. */
window.PAES_BOOK = {
 "exam": "m2",
 "title": "Libro de Matemática 2",
 "author": "Benjamín González",
 "edition": "Jitaku · 2027",
 "chapters": [
  {
   "key": "numeros",
   "topic": "numeros",
   "roman": "I",
   "title": "Números",
   "intro": "Números reales, logaritmos y matemática financiera: las herramientas que M2 da por sabidas.",
   "units": [
    {
     "n": 1,
     "title": "Números reales",
     "skills": [
      "Números reales"
     ],
     "sections": [
      {
       "id": "1.1",
       "title": "Irracionales y aproximaciones",
       "blocks": [
        {
         "t": "p",
         "text": "Los números reales reúnen a los racionales (los que se escriben como fracción) y a los irracionales, cuya expresión decimal es infinita y no periódica: $\\sqrt{2} = 1{,}41421\\ldots$, $\\pi = 3{,}14159\\ldots$. En M2 no basta con reconocerlos: hay que ubicarlos, compararlos y operar con ellos."
        },
        {
         "t": "def",
         "title": "Raíz que no es exacta",
         "text": "Si $n$ no es un cuadrado perfecto, $\\sqrt{n}$ es irracional. Para ubicarla, se busca entre qué cuadrados perfectos está $n$: como $36 < 40 < 49$, se cumple $6 < \\sqrt{40} < 7$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 520 86\" role=\"img\" aria-label=\"Recta numérica\" xmlns=\"http://www.w3.org/2000/svg\"><line x1=\"8\" y1=\"46\" x2=\"512\" y2=\"46\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><path d=\"M14 41 8 46 14 51M506 41 512 46 506 51\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><line x1=\"30.0\" y1=\"40\" x2=\"30.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"30.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">5</text><line x1=\"183.3\" y1=\"40\" x2=\"183.3\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"183.3\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">6</text><line x1=\"336.7\" y1=\"40\" x2=\"336.7\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"336.7\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">7</text><line x1=\"490.0\" y1=\"40\" x2=\"490.0\" y2=\"52\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"490.0\" y=\"70\" text-anchor=\"middle\" font-size=\"15\" fill=\"#1D3A9A\" font-family=\"serif\">8</text><path d=\"M183.3 34 Q260.0 4 336.7 34\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"1.6\" stroke-dasharray=\"4 3\"/><text x=\"260.0\" y=\"16\" text-anchor=\"middle\" font-size=\"14\" fill=\"#A8322A\" font-family=\"serif\">√40</text></svg>",
         "caption": "$\\sqrt{40}$ está entre 6 y 7, más cerca de 6 porque 40 está más cerca de 36 que de 49."
        },
        {
         "t": "example",
         "statement": "Ordena de menor a mayor: $3\\sqrt{2}$, $2\\sqrt{3}$ y $4$.",
         "steps": [
          "Se comparan los cuadrados, porque todos son positivos: $(3\\sqrt{2})^2 = 18$, $(2\\sqrt{3})^2 = 12$ y $4^2 = 16$.",
          "Como $12 < 16 < 18$, el orden se mantiene en los números originales."
         ],
         "answer": "$2\\sqrt{3} < 4 < 3\\sqrt{2}$"
        },
        {
         "t": "tip",
         "text": "Para comparar raíces, mete el coeficiente dentro de la raíz: $3\\sqrt{2} = \\sqrt{9 \\cdot 2} = \\sqrt{18}$."
        },
        {
         "t": "mistake",
         "wrong": "$\\sqrt{9 + 16} = 3 + 4 = 7$",
         "right": "$\\sqrt{9 + 16} = \\sqrt{25} = 5$",
         "why": "La raíz no se reparte en una suma. Solo se reparte en productos y cocientes."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Entre qué enteros consecutivos está $\\sqrt{75}$?",
           "a": "Entre $8$ y $9$.",
           "sol": "$64 < 75 < 81$."
          },
          {
           "q": "¿Cuál es mayor: $5\\sqrt{2}$ o $4\\sqrt{3}$?",
           "a": "$5\\sqrt{2}$",
           "sol": "$50 > 48$."
          },
          {
           "q": "Ordena de menor a mayor: $\\sqrt{10}$, $\\pi$ y $3{,}2$.",
           "a": "$\\pi < \\sqrt{10} < 3{,}2$",
           "sol": "Compara los cuadrados: $\\pi^2 \\approx 9{,}87 < 10 < 10{,}24 = 3{,}2^2$."
          },
          {
           "q": "¿Es racional $\\sqrt{2} \\cdot \\sqrt{8}$?",
           "a": "Sí: $\\sqrt{16} = 4$.",
           "sol": "El producto de dos irracionales puede ser racional."
          },
          {
           "q": "¿Es racional $\\sqrt{3} + 1$?",
           "a": "No, es irracional.",
           "sol": "Un racional más un irracional siempre da irracional."
          }
         ]
        }
       ]
      },
      {
       "id": "1.2",
       "title": "Operaciones con raíces",
       "blocks": [
        {
         "t": "p",
         "text": "Con raíces se puede multiplicar, dividir, simplificar y sumar, siempre que se respeten sus propiedades. Todas salen de que la raíz cuadrada es una potencia de exponente $\\frac{1}{2}$."
        },
        {
         "t": "table",
         "head": [
          "Propiedad",
          "Ejemplo"
         ],
         "rows": [
          [
           "$\\sqrt{a} \\cdot \\sqrt{b} = \\sqrt{ab}$",
           "$\\sqrt{3} \\cdot \\sqrt{12} = \\sqrt{36} = 6$"
          ],
          [
           "$\\dfrac{\\sqrt{a}}{\\sqrt{b}} = \\sqrt{\\dfrac{a}{b}}$",
           "$\\dfrac{\\sqrt{50}}{\\sqrt{2}} = \\sqrt{25} = 5$"
          ],
          [
           "$\\sqrt{a^2 b} = a\\sqrt{b}$ (con $a \\geq 0$)",
           "$\\sqrt{72} = \\sqrt{36 \\cdot 2} = 6\\sqrt{2}$"
          ],
          [
           "Raíces semejantes se suman como términos semejantes",
           "$3\\sqrt{5} + 2\\sqrt{5} = 5\\sqrt{5}$"
          ]
         ]
        },
        {
         "t": "def",
         "title": "Racionalizar",
         "text": "Es eliminar la raíz del denominador amplificando la fracción. Si el denominador es $\\sqrt{a}$, se amplifica por $\\sqrt{a}$. Si es $\\sqrt{a} \\pm b$, se amplifica por su <strong>conjugado</strong> $\\sqrt{a} \\mp b$, usando $(x + y)(x - y) = x^2 - y^2$."
        },
        {
         "t": "example",
         "statement": "Racionaliza $\\dfrac{4}{\\sqrt{5} - 1}$.",
         "steps": [
          "Se amplifica por el conjugado $\\sqrt{5} + 1$.",
          "Denominador: $(\\sqrt{5})^2 - 1^2 = 5 - 1 = 4$.",
          "Queda $\\dfrac{4(\\sqrt{5} + 1)}{4}$."
         ],
         "answer": "$\\sqrt{5} + 1$"
        },
        {
         "t": "mistake",
         "wrong": "$\\sqrt{2} + \\sqrt{3} = \\sqrt{5}$",
         "right": "$\\sqrt{2} + \\sqrt{3}$ no se puede reducir",
         "why": "Solo se suman raíces con la misma cantidad subradical. Compruébalo: $\\sqrt{2} + \\sqrt{3} \\approx 3{,}15$, pero $\\sqrt{5} \\approx 2{,}24$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Simplifica $\\sqrt{98}$.",
           "a": "$7\\sqrt{2}$",
           "sol": "$98 = 49 \\cdot 2$."
          },
          {
           "q": "Calcula $\\sqrt{12} + \\sqrt{27}$.",
           "a": "$5\\sqrt{3}$",
           "sol": "$2\\sqrt{3} + 3\\sqrt{3}$."
          },
          {
           "q": "Calcula $(\\sqrt{6} + \\sqrt{2})(\\sqrt{6} - \\sqrt{2})$.",
           "a": "$4$",
           "sol": "Suma por diferencia: $6 - 2$."
          },
          {
           "q": "Racionaliza $\\dfrac{6}{\\sqrt{3}}$.",
           "a": "$2\\sqrt{3}$",
           "sol": "$\\frac{6\\sqrt{3}}{3}$."
          },
          {
           "q": "Racionaliza $\\dfrac{2}{\\sqrt{3} + 1}$.",
           "a": "$\\sqrt{3} - 1$",
           "sol": "Conjugado $\\sqrt{3} - 1$; denominador $3 - 1 = 2$."
          },
          {
           "q": "Calcula $(\\sqrt{5} + 1)^2$.",
           "a": "$6 + 2\\sqrt{5}$",
           "sol": "Cuadrado de binomio: $5 + 2\\sqrt{5} + 1$."
          }
         ]
        }
       ]
      },
      {
       "id": "1.3",
       "title": "Potencias de exponente racional",
       "blocks": [
        {
         "t": "def",
         "title": "Exponente fraccionario",
         "text": "Para $a > 0$: $a^{\\frac{m}{n}} = \\sqrt[n]{a^m} = \\left(\\sqrt[n]{a}\\right)^m$. El denominador es el índice de la raíz y el numerador, la potencia."
        },
        {
         "t": "math",
         "lines": [
          "8^{\\frac{2}{3}} = \\left(\\sqrt[3]{8}\\right)^2 = 2^2 = 4",
          "16^{-\\frac{1}{2}} = \\dfrac{1}{\\sqrt{16}} = \\dfrac{1}{4}"
         ]
        },
        {
         "t": "p",
         "text": "Con exponentes racionales siguen valiendo todas las propiedades de las potencias: $a^p \\cdot a^q = a^{p+q}$, $(a^p)^q = a^{pq}$ y $a^{-p} = \\frac{1}{a^p}$. Conviene sacar la raíz primero: los números quedan más chicos."
        },
        {
         "t": "example",
         "statement": "Calcula $27^{\\frac{2}{3}} + 32^{\\frac{1}{5}}$.",
         "steps": [
          "$27^{\\frac{2}{3}} = (\\sqrt[3]{27})^2 = 3^2 = 9$.",
          "$32^{\\frac{1}{5}} = \\sqrt[5]{32} = 2$."
         ],
         "answer": "$11$"
        },
        {
         "t": "mistake",
         "wrong": "$9^{\\frac{1}{2}} = 4{,}5$",
         "right": "$9^{\\frac{1}{2}} = \\sqrt{9} = 3$",
         "why": "Un exponente $\\frac{1}{2}$ no significa dividir la base por 2: indica raíz cuadrada."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$25^{\\frac{3}{2}} =$",
           "a": "$125$",
           "sol": "$(\\sqrt{25})^3 = 5^3$."
          },
          {
           "q": "$81^{-\\frac{1}{4}} =$",
           "a": "$\\dfrac{1}{3}$",
           "sol": "$\\frac{1}{\\sqrt[4]{81}}$."
          },
          {
           "q": "Escribe $\\sqrt[3]{x^2}$ como potencia.",
           "a": "$x^{\\frac{2}{3}}$",
           "sol": "Índice 3 en el denominador."
          },
          {
           "q": "$2^{\\frac{1}{2}} \\cdot 2^{\\frac{3}{2}} =$",
           "a": "$4$",
           "sol": "Se suman exponentes: $2^2$."
          },
          {
           "q": "$\\left(9^{\\frac{1}{4}}\\right)^2 =$",
           "a": "$3$",
           "sol": "$9^{\\frac{2}{4}} = 9^{\\frac{1}{2}}$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 2,
     "title": "Logaritmos",
     "skills": [
      "Logaritmos",
      "Propiedades de logaritmos",
      "Ecuaciones logarítmicas",
      "Ecuaciones exponenciales"
     ],
     "sections": [
      {
       "id": "2.1",
       "title": "Qué es un logaritmo",
       "blocks": [
        {
         "t": "p",
         "text": "El logaritmo responde una pregunta: <em>¿a qué exponente hay que elevar la base para obtener este número?</em> Como $2^5 = 32$, el logaritmo en base 2 de 32 es 5."
        },
        {
         "t": "def",
         "title": "Logaritmo",
         "text": "Para $b > 0$, $b \\neq 1$ y $a > 0$: $\\log_b a = c \\iff b^c = a$. Cuando no se escribe la base, es 10: $\\log 1000 = 3$."
        },
        {
         "t": "table",
         "head": [
          "Caso",
          "Valor",
          "Por qué"
         ],
         "rows": [
          [
           "$\\log_b 1$",
           "$0$",
           "$b^0 = 1$"
          ],
          [
           "$\\log_b b$",
           "$1$",
           "$b^1 = b$"
          ],
          [
           "$\\log_b b^k$",
           "$k$",
           "Por la definición"
          ],
          [
           "$\\log_b a$ con $a \\leq 0$",
           "No existe",
           "Ninguna potencia de base positiva da 0 o un negativo"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Calcula $\\log_3 \\dfrac{1}{81}$.",
         "steps": [
          "Se busca $c$ tal que $3^c = \\frac{1}{81}$.",
          "Como $81 = 3^4$, se tiene $\\frac{1}{81} = 3^{-4}$."
         ],
         "answer": "$-4$"
        },
        {
         "t": "mistake",
         "wrong": "$\\log_2 (-8) = -3$",
         "right": "$\\log_2(-8)$ no está definido",
         "why": "$2^{-3} = \\frac{1}{8}$, no $-8$. El argumento de un logaritmo siempre debe ser positivo."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\log_5 125 =$",
           "a": "$3$",
           "sol": "$5^3 = 125$."
          },
          {
           "q": "$\\log 0{,}01 =$",
           "a": "$-2$",
           "sol": "$10^{-2} = 0{,}01$."
          },
          {
           "q": "$\\log_4 2 =$",
           "a": "$\\dfrac{1}{2}$",
           "sol": "$4^{\\frac{1}{2}} = 2$."
          },
          {
           "q": "$\\log_{\\frac{1}{2}} 8 =$",
           "a": "$-3$",
           "sol": "$\\left(\\frac{1}{2}\\right)^{-3} = 2^3 = 8$."
          },
          {
           "q": "¿Entre qué enteros consecutivos está $\\log_2 50$?",
           "a": "Entre $5$ y $6$.",
           "sol": "$2^5 = 32 < 50 < 64 = 2^6$."
          }
         ]
        }
       ]
      },
      {
       "id": "2.2",
       "title": "Propiedades de los logaritmos",
       "blocks": [
        {
         "t": "p",
         "text": "Como los logaritmos son exponentes, heredan las propiedades de las potencias: lo que en potencias es multiplicar, en logaritmos es sumar."
        },
        {
         "t": "table",
         "head": [
          "Propiedad",
          "Ejemplo"
         ],
         "rows": [
          [
           "$\\log_b (xy) = \\log_b x + \\log_b y$",
           "$\\log 2 + \\log 50 = \\log 100 = 2$"
          ],
          [
           "$\\log_b \\dfrac{x}{y} = \\log_b x - \\log_b y$",
           "$\\log_3 54 - \\log_3 2 = \\log_3 27 = 3$"
          ],
          [
           "$\\log_b x^k = k \\log_b x$",
           "$\\log_2 8^5 = 5 \\cdot 3 = 15$"
          ],
          [
           "Cambio de base: $\\log_b x = \\dfrac{\\log x}{\\log b}$",
           "$\\log_8 32 = \\dfrac{\\log 32}{\\log 8} = \\dfrac{5 \\log 2}{3 \\log 2} = \\dfrac{5}{3}$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Si $\\log 2 \\approx 0{,}30$ y $\\log 3 \\approx 0{,}48$, estima $\\log 72$.",
         "steps": [
          "$72 = 8 \\cdot 9 = 2^3 \\cdot 3^2$.",
          "$\\log 72 = 3\\log 2 + 2\\log 3 \\approx 0{,}90 + 0{,}96$."
         ],
         "answer": "$\\log 72 \\approx 1{,}86$"
        },
        {
         "t": "mistake",
         "wrong": "$\\log(x + y) = \\log x + \\log y$",
         "right": "$\\log(xy) = \\log x + \\log y$",
         "why": "El logaritmo de una suma no se separa. Prueba: $\\log(5 + 5) = 1$, pero $\\log 5 + \\log 5 = \\log 25 \\approx 1{,}4$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\log_6 4 + \\log_6 9 =$",
           "a": "$2$",
           "sol": "$\\log_6 36$."
          },
          {
           "q": "$\\log_2 80 - \\log_2 5 =$",
           "a": "$4$",
           "sol": "$\\log_2 16$."
          },
          {
           "q": "$\\log_9 27 =$",
           "a": "$\\dfrac{3}{2}$",
           "sol": "Cambio de base: $\\frac{3\\log 3}{2\\log 3}$."
          },
          {
           "q": "Si $\\log 2 \\approx 0{,}30$, ¿cuánto vale aproximadamente $\\log 5$?",
           "a": "$\\approx 0{,}70$",
           "sol": "$\\log 5 = \\log \\frac{10}{2} = 1 - \\log 2$."
          },
          {
           "q": "Escribe $2\\log x - \\log y$ como un solo logaritmo.",
           "a": "$\\log \\dfrac{x^2}{y}$",
           "sol": "Potencia y cociente."
          }
         ]
        }
       ]
      },
      {
       "id": "2.3",
       "title": "Ecuaciones exponenciales y logarítmicas",
       "blocks": [
        {
         "t": "p",
         "text": "En una <strong>ecuación exponencial</strong> la incógnita está en el exponente. Si se puede, se escriben ambos lados con la misma base y se igualan los exponentes; si no, se aplica logaritmo a ambos lados."
        },
        {
         "t": "example",
         "statement": "Resuelve $4^{x+1} = 8^{x}$.",
         "steps": [
          "Base común 2: $2^{2(x+1)} = 2^{3x}$.",
          "Se igualan los exponentes: $2x + 2 = 3x$."
         ],
         "answer": "$x = 2$"
        },
        {
         "t": "example",
         "statement": "Resuelve $3^x = 20$ (usa $\\log 3 \\approx 0{,}477$ y $\\log 20 \\approx 1{,}301$).",
         "steps": [
          "Aplicamos logaritmo: $x \\log 3 = \\log 20$.",
          "$x = \\dfrac{1{,}301}{0{,}477}$."
         ],
         "answer": "$x \\approx 2{,}73$"
        },
        {
         "t": "p",
         "text": "En una <strong>ecuación logarítmica</strong> la incógnita está dentro del logaritmo. Se junta todo en un solo logaritmo y se pasa a forma exponencial. Al final hay que <strong>comprobar</strong> que los argumentos sean positivos: a veces aparecen soluciones que no sirven."
        },
        {
         "t": "example",
         "statement": "Resuelve $\\log_2 x + \\log_2 (x - 2) = 3$.",
         "steps": [
          "Un solo logaritmo: $\\log_2 [x(x - 2)] = 3$, es decir, $x^2 - 2x = 8$.",
          "$x^2 - 2x - 8 = 0 \\Rightarrow (x - 4)(x + 2) = 0$.",
          "$x = -2$ no sirve, porque $\\log_2(-2)$ no existe."
         ],
         "answer": "$x = 4$"
        },
        {
         "t": "mistake",
         "wrong": "Aceptar $x = -2$ en el ejemplo anterior.",
         "right": "Solo $x = 4$ es solución.",
         "why": "Siempre se revisan las soluciones en la ecuación original: los argumentos de los logaritmos deben ser positivos."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve $9^x = 27$.",
           "a": "$x = \\dfrac{3}{2}$",
           "sol": "$3^{2x} = 3^3$."
          },
          {
           "q": "Resuelve $2^{x - 3} = \\dfrac{1}{4}$.",
           "a": "$x = 1$",
           "sol": "$2^{x-3} = 2^{-2}$."
          },
          {
           "q": "Resuelve $\\log_3 (2x + 1) = 2$.",
           "a": "$x = 4$",
           "sol": "$2x + 1 = 9$."
          },
          {
           "q": "Resuelve $\\log x + \\log 5 = 2$.",
           "a": "$x = 20$",
           "sol": "$\\log 5x = 2$, así que $5x = 100$."
          },
          {
           "q": "Resuelve $\\log_2 (x + 3) - \\log_2 (x - 1) = 2$.",
           "a": "$x = \\dfrac{7}{3}$",
           "sol": "$\\frac{x+3}{x-1} = 4 \\Rightarrow x + 3 = 4x - 4$."
          },
          {
           "q": "¿En cuántos años se duplica una población que crece 10 % al año? (usa $\\log 2 \\approx 0{,}301$ y $\\log 1{,}1 \\approx 0{,}0414$)",
           "a": "En unos $7{,}3$ años.",
           "sol": "$1{,}1^t = 2 \\Rightarrow t = \\frac{\\log 2}{\\log 1{,}1}$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 3,
     "title": "Matemática financiera",
     "skills": [
      "Matemática financiera"
     ],
     "sections": [
      {
       "id": "3.1",
       "title": "Interés simple y compuesto",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando se presta o se invierte dinero, el <strong>capital</strong> $C$ genera <strong>intereses</strong> según una <strong>tasa</strong> $r$ por período. La diferencia está en sobre qué se calculan."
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
           "Sobre qué se calcula",
           "Siempre sobre el capital inicial",
           "Sobre el capital más los intereses acumulados"
          ],
          [
           "Monto final tras $n$ períodos",
           "$C_n = C(1 + r \\cdot n)$",
           "$C_n = C(1 + r)^n$"
          ],
          [
           "Crecimiento",
           "Lineal",
           "Exponencial"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Se depositan $\\$2.000.000$ al 5 % anual compuesto. ¿Cuánto hay al cabo de 3 años?",
         "steps": [
          "$C_3 = 2.000.000 \\cdot 1{,}05^3$.",
          "$1{,}05^3 = 1{,}157625$."
         ],
         "answer": "$\\$2.315.250$"
        },
        {
         "t": "note",
         "text": "En el primer período, simple y compuesto dan lo mismo. Desde el segundo, el compuesto gana porque los intereses también generan intereses."
        },
        {
         "t": "mistake",
         "wrong": "Un 2 % mensual compuesto equivale a un 24 % anual.",
         "right": "Equivale a $1{,}02^{12} - 1 \\approx 26{,}8$ % anual.",
         "why": "Con interés compuesto las tasas no se multiplican por el número de períodos: se componen."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\$500.000$ al 4 % anual simple, durante 3 años. ¿Monto final?",
           "a": "$\\$560.000$",
           "sol": "$500.000(1 + 0{,}04 \\cdot 3)$."
          },
          {
           "q": "$\\$500.000$ al 4 % anual compuesto, durante 2 años. ¿Monto final?",
           "a": "$\\$540.800$",
           "sol": "$500.000 \\cdot 1{,}04^2$."
          },
          {
           "q": "¿Qué capital, al 10 % anual compuesto, se convierte en $\\$1.331.000$ en 3 años?",
           "a": "$\\$1.000.000$",
           "sol": "$C = \\frac{1.331.000}{1{,}1^3}$."
          },
          {
           "q": "¿Qué tasa anual compuesta convierte $\\$100$ en $\\$121$ en 2 años?",
           "a": "$10$ %",
           "sol": "$(1 + r)^2 = 1{,}21$."
          },
          {
           "q": "Una deuda de $\\$300.000$ crece al 3 % mensual compuesto. ¿Cuánto se debe tras 2 meses, sin pagos?",
           "a": "$\\$318.270$",
           "sol": "$300.000 \\cdot 1{,}03^2$."
          }
         ]
        }
       ]
      },
      {
       "id": "3.2",
       "title": "Tasas equivalentes, plazos y depreciación",
       "blocks": [
        {
         "t": "def",
         "title": "Tasas equivalentes",
         "text": "Una tasa mensual $i_m$ y una anual $i_a$ son equivalentes si producen el mismo monto en un año: $(1 + i_m)^{12} = 1 + i_a$."
        },
        {
         "t": "p",
         "text": "Para saber <strong>cuánto tiempo</strong> se necesita, se despeja el exponente con logaritmos: si $C(1 + r)^n = M$, entonces $n = \\dfrac{\\log (M / C)}{\\log (1 + r)}$."
        },
        {
         "t": "p",
         "text": "Cuando algo pierde un porcentaje fijo de su valor cada período (un auto, un computador), se habla de <strong>depreciación</strong>: es interés compuesto con tasa negativa, $V_n = V_0(1 - r)^n$."
        },
        {
         "t": "example",
         "statement": "Un auto de $\\$10.000.000$ pierde 15 % de su valor cada año. ¿Cuánto vale tras 2 años?",
         "steps": [
          "$V_2 = 10.000.000 \\cdot 0{,}85^2$.",
          "$0{,}85^2 = 0{,}7225$."
         ],
         "answer": "$\\$7.225.000$"
        },
        {
         "t": "mistake",
         "wrong": "Si pierde 15 % al año, en 2 años pierde 30 %.",
         "right": "Pierde $1 - 0{,}85^2 = 27{,}75$ %.",
         "why": "El segundo 15 % se calcula sobre un valor ya reducido."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Qué tasa anual equivale a un 1 % mensual compuesto? (aproxima a una décima)",
           "a": "$\\approx 12{,}7$ %",
           "sol": "$1{,}01^{12} \\approx 1{,}1268$."
          },
          {
           "q": "Un computador de $\\$800.000$ se deprecia 20 % al año. ¿Cuánto vale tras 3 años?",
           "a": "$\\$409.600$",
           "sol": "$800.000 \\cdot 0{,}8^3$."
          },
          {
           "q": "¿Cuántos años tarda un capital en duplicarse al 8 % anual compuesto? ($\\log 2 \\approx 0{,}301$, $\\log 1{,}08 \\approx 0{,}0334$)",
           "a": "Unos $9$ años.",
           "sol": "$n = \\frac{0{,}301}{0{,}0334} \\approx 9{,}01$."
          },
          {
           "q": "Un precio sube 10 % y luego baja 10 %. ¿Cuánto cambió en total?",
           "a": "Bajó $1$ %.",
           "sol": "$1{,}1 \\cdot 0{,}9 = 0{,}99$."
          },
          {
           "q": "Al 2 % mensual compuesto, ¿cuánto se paga de interés en 3 meses por $\\$1.000.000$?",
           "a": "$\\$61.208$",
           "sol": "$1.000.000(1{,}02^3 - 1)$."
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
   "intro": "Sistemas, ecuación cuadrática y funciones potencia, exponencial y logarítmica.",
   "units": [
    {
     "n": 4,
     "title": "Sistemas de ecuaciones",
     "skills": [
      "Sistemas de ecuaciones"
     ],
     "sections": [
      {
       "id": "4.1",
       "title": "Métodos de resolución",
       "blocks": [
        {
         "t": "p",
         "text": "Un sistema de dos ecuaciones lineales con dos incógnitas busca el par $(x, y)$ que cumple ambas a la vez. Gráficamente, es el punto donde se cortan dos rectas."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 320\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"67.0\" y1=\"26\" x2=\"67.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"108.0\" y1=\"26\" x2=\"108.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"149.0\" y1=\"26\" x2=\"149.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.0\" y1=\"26\" x2=\"231.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"272.0\" y1=\"26\" x2=\"272.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"313.0\" y1=\"26\" x2=\"313.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"294.0\" x2=\"354\" y2=\"294.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"260.5\" x2=\"354\" y2=\"260.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"227.0\" x2=\"354\" y2=\"227.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"193.5\" x2=\"354\" y2=\"193.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"160.0\" x2=\"354\" y2=\"160.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"126.5\" x2=\"354\" y2=\"126.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"93.0\" x2=\"354\" y2=\"93.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"59.5\" x2=\"354\" y2=\"59.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"227.0\" x2=\"362\" y2=\"227.0\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"108.0\" y1=\"302\" x2=\"108.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"221.0\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"114.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"67.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"149.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"190.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"231.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"272.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"313.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"354.0\" y=\"242.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">6</text><text x=\"102.0\" y=\"298.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"102.0\" y=\"264.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"102.0\" y=\"197.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"102.0\" y=\"164.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"102.0\" y=\"130.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"102.0\" y=\"97.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"102.0\" y=\"63.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"102.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><clipPath id=\"clip2380320-26\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"268\"/></clipPath><polyline clip-path=\"url(#clip2380320-26)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,394.5 28.1,391.1 30.1,387.8 32.1,384.4 34.2,381.1 36.2,377.8 38.3,374.4 40.4,371.1 42.4,367.7 44.5,364.4 46.5,361.0 48.5,357.6 50.6,354.3 52.6,350.9 54.7,347.6 56.8,344.2 58.8,340.9 60.9,337.6 62.9,334.2 64.9,330.9 67.0,327.5 69.1,324.1 71.1,320.8 73.2,317.4 75.2,314.1 77.2,310.8 79.3,307.4 81.3,304.1 83.4,300.7 85.4,297.4 87.5,294.0 89.6,290.6 91.6,287.3 93.6,283.9 95.7,280.6 97.8,277.2 99.8,273.9 101.9,270.6 103.9,267.2 106.0,263.9 108.0,260.5 110.0,257.2 112.1,253.8 114.1,250.4 116.2,247.1 118.2,243.8 120.3,240.4 122.4,237.1 124.4,233.7 126.5,230.3 128.5,227.0 130.6,223.7 132.6,220.3 134.6,216.9 136.7,213.6 138.8,210.2 140.8,206.9 142.9,203.6 144.9,200.2 146.9,196.8 149.0,193.5 151.1,190.2 153.1,186.8 155.2,183.4 157.2,180.1 159.2,176.8 161.3,173.4 163.3,170.1 165.4,166.7 167.5,163.3 169.5,160.0 171.5,156.7 173.6,153.3 175.7,150.0 177.7,146.6 179.8,143.2 181.8,139.9 183.8,136.5 185.9,133.2 188.0,129.8 190.0,126.5 192.0,123.2 194.1,119.8 196.2,116.4 198.2,113.1 200.2,109.8 202.3,106.4 204.3,103.1 206.4,99.7 208.5,96.3 210.5,93.0 212.5,89.7 214.6,86.3 216.7,82.9 218.7,79.6 220.8,76.2 222.8,72.9 224.8,69.6 226.9,66.2 229.0,62.8 231.0,59.5 233.0,56.2 235.1,52.8 237.2,49.4 239.2,46.1 241.2,42.8 243.3,39.4 245.3,36.1 247.4,32.7 249.5,29.3 251.5,26.0 253.5,22.7 255.6,19.3 257.6,15.9 259.7,12.6 261.8,9.2 263.8,5.9 265.9,2.6 267.9,-0.8 270.0,-4.2 272.0,-7.5 274.0,-10.8 276.1,-14.2 278.1,-17.6 280.2,-20.9 282.2,-24.2 284.3,-27.6 286.3,-30.9 288.4,-34.3 290.4,-37.7 292.5,-41.0 294.6,-44.3 296.6,-47.7 298.7,-51.1 300.7,-54.4 302.8,-57.8 304.8,-61.1 306.8,-64.4 308.9,-67.8 310.9,-71.2 313.0,-74.5 315.1,-77.8 317.1,-81.2 319.2,-84.6 321.2,-87.9 323.2,-91.2 325.3,-94.6 327.3,-97.9 329.4,-101.3 331.4,-104.7 333.5,-108.0 335.6,-111.3 337.6,-114.7 339.7,-118.1 341.7,-121.4 343.8,-124.8 345.8,-128.1 347.8,-131.4 349.9,-134.8 351.9,-138.2 354.0,-141.5\"/><text x=\"340.9\" y=\"38.1\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">y = 2x − 1</text><polyline clip-path=\"url(#clip2380320-26)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,-7.5 28.1,-5.8 30.1,-4.2 32.1,-2.5 34.2,-0.8 36.2,0.9 38.3,2.6 40.4,4.2 42.4,5.9 44.5,7.6 46.5,9.2 48.5,10.9 50.6,12.6 52.6,14.3 54.7,15.9 56.8,17.6 58.8,19.3 60.9,21.0 62.9,22.7 64.9,24.3 67.0,26.0 69.1,27.7 71.1,29.3 73.2,31.0 75.2,32.7 77.2,34.4 79.3,36.1 81.3,37.7 83.4,39.4 85.4,41.1 87.5,42.8 89.6,44.4 91.6,46.1 93.6,47.8 95.7,49.5 97.8,51.1 99.8,52.8 101.9,54.5 103.9,56.2 106.0,57.8 108.0,59.5 110.0,61.2 112.1,62.8 114.1,64.5 116.2,66.2 118.2,67.9 120.3,69.5 122.4,71.2 124.4,72.9 126.5,74.6 128.5,76.2 130.6,77.9 132.6,79.6 134.6,81.3 136.7,83.0 138.8,84.6 140.8,86.3 142.9,88.0 144.9,89.7 146.9,91.3 149.0,93.0 151.1,94.7 153.1,96.3 155.2,98.0 157.2,99.7 159.2,101.4 161.3,103.0 163.3,104.7 165.4,106.4 167.5,108.1 169.5,109.8 171.5,111.4 173.6,113.1 175.7,114.8 177.7,116.5 179.8,118.1 181.8,119.8 183.8,121.5 185.9,123.2 188.0,124.8 190.0,126.5 192.0,128.2 194.1,129.8 196.2,131.5 198.2,133.2 200.2,134.9 202.3,136.5 204.3,138.2 206.4,139.9 208.5,141.6 210.5,143.2 212.5,144.9 214.6,146.6 216.7,148.3 218.7,150.0 220.8,151.6 222.8,153.3 224.8,155.0 226.9,156.7 229.0,158.3 231.0,160.0 233.0,161.7 235.1,163.3 237.2,165.0 239.2,166.7 241.2,168.4 243.3,170.1 245.3,171.7 247.4,173.4 249.5,175.1 251.5,176.8 253.5,178.4 255.6,180.1 257.6,181.8 259.7,183.4 261.8,185.1 263.8,186.8 265.9,188.5 267.9,190.2 270.0,191.8 272.0,193.5 274.0,195.2 276.1,196.8 278.1,198.5 280.2,200.2 282.2,201.9 284.3,203.6 286.3,205.2 288.4,206.9 290.4,208.6 292.5,210.2 294.6,211.9 296.6,213.6 298.7,215.3 300.7,216.9 302.8,218.6 304.8,220.3 306.8,222.0 308.9,223.7 310.9,225.3 313.0,227.0 315.1,228.7 317.1,230.3 319.2,232.0 321.2,233.7 323.2,235.4 325.3,237.1 327.3,238.7 329.4,240.4 331.4,242.1 333.5,243.8 335.6,245.4 337.6,247.1 339.7,248.8 341.7,250.4 343.8,252.1 345.8,253.8 347.8,255.5 349.9,257.2 351.9,258.8 354.0,260.5\"/><text x=\"340.9\" y=\"241.8\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\" text-anchor=\"end\">y = −x + 5</text><circle cx=\"190.0\" cy=\"126.5\" r=\"4\" fill=\"#A8322A\"/><text x=\"197.0\" y=\"119.5\" font-size=\"12\" fill=\"#A8322A\">(2, 3)</text></svg>",
         "caption": "Las rectas $y = 2x - 1$ e $y = -x + 5$ se cortan en $(2, 3)$: esa es la solución."
        },
        {
         "t": "list",
         "items": [
          "<strong>Sustitución</strong>: se despeja una incógnita en una ecuación y se reemplaza en la otra.",
          "<strong>Igualación</strong>: se despeja la misma incógnita en ambas y se igualan.",
          "<strong>Reducción</strong>: se amplifican las ecuaciones para que, al sumarlas, se cancele una incógnita."
         ]
        },
        {
         "t": "example",
         "statement": "Resuelve: $3x + 2y = 16$ y $x - 2y = 0$.",
         "steps": [
          "Reducción: al sumar, $y$ se cancela: $4x = 16$, luego $x = 4$.",
          "Reemplazando en la segunda: $4 - 2y = 0$, luego $y = 2$."
         ],
         "answer": "$(x, y) = (4, 2)$"
        },
        {
         "t": "tip",
         "text": "Comprueba siempre la solución en <strong>las dos</strong> ecuaciones: $3 \\cdot 4 + 2 \\cdot 2 = 16$ ✓ y $4 - 2 \\cdot 2 = 0$ ✓."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve: $x + y = 10$ y $x - y = 4$.",
           "a": "$(7, 3)$",
           "sol": "Suma: $2x = 14$."
          },
          {
           "q": "Resuelve: $2x + y = 7$ y $y = x + 1$.",
           "a": "$(2, 3)$",
           "sol": "Sustitución: $2x + x + 1 = 7$."
          },
          {
           "q": "Resuelve: $3x - 2y = 4$ y $5x + 2y = 12$.",
           "a": "$(2, 1)$",
           "sol": "Suma: $8x = 16$."
          },
          {
           "q": "En un curso hay 38 estudiantes y hay 6 mujeres más que hombres. ¿Cuántos hombres hay?",
           "a": "$16$",
           "sol": "$h + m = 38$ y $m = h + 6$."
          },
          {
           "q": "Dos entradas de adulto y tres de niño cuestan $\\$19.000$; una de adulto y una de niño, $\\$8.000$. ¿Cuánto cuesta la de niño?",
           "a": "$\\$3.000$",
           "sol": "De la segunda, $a = 8.000 - n$; reemplaza en la primera."
          }
         ]
        }
       ]
      },
      {
       "id": "4.2",
       "title": "Cuántas soluciones tiene un sistema",
       "blocks": [
        {
         "t": "p",
         "text": "Dos rectas en el plano pueden cortarse en un punto, ser paralelas o ser la misma recta. Eso decide si el sistema tiene una, ninguna o infinitas soluciones."
        },
        {
         "t": "table",
         "head": [
          "Sistema $ax + by = c$ y $dx + ey = f$",
          "Rectas",
          "Soluciones"
         ],
         "rows": [
          [
           "$\\dfrac{a}{d} \\neq \\dfrac{b}{e}$",
           "Se cortan",
           "Una"
          ],
          [
           "$\\dfrac{a}{d} = \\dfrac{b}{e} \\neq \\dfrac{c}{f}$",
           "Paralelas distintas",
           "Ninguna"
          ],
          [
           "$\\dfrac{a}{d} = \\dfrac{b}{e} = \\dfrac{c}{f}$",
           "Coincidentes",
           "Infinitas"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "¿Para qué valor de $k$ el sistema $2x + 3y = 5$ y $4x + ky = 7$ no tiene solución?",
         "steps": [
          "No hay solución si los coeficientes son proporcionales pero los términos libres no: $\\frac{2}{4} = \\frac{3}{k}$.",
          "Eso da $k = 6$. Y $\\frac{5}{7} \\neq \\frac{1}{2}$, así que las rectas son paralelas distintas."
         ],
         "answer": "$k = 6$"
        },
        {
         "t": "mistake",
         "wrong": "Si los coeficientes son proporcionales, el sistema no tiene solución.",
         "right": "Puede tener ninguna o infinitas.",
         "why": "Hay que revisar también los términos libres: si también son proporcionales, es la misma recta."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuántas soluciones tiene $x + 2y = 3$ y $2x + 4y = 6$?",
           "a": "Infinitas.",
           "sol": "La segunda es el doble de la primera."
          },
          {
           "q": "¿Cuántas soluciones tiene $x - y = 1$ y $3x - 3y = 5$?",
           "a": "Ninguna.",
           "sol": "$\\frac{1}{3} = \\frac{-1}{-3} \\neq \\frac{1}{5}$."
          },
          {
           "q": "¿Cuántas soluciones tiene $2x + y = 4$ y $x - y = 2$?",
           "a": "Una: $(2, 0)$.",
           "sol": "Las pendientes son distintas."
          },
          {
           "q": "¿Para qué $k$ el sistema $kx + 2y = 1$ y $3x + y = 4$ no tiene solución única?",
           "a": "$k = 6$",
           "sol": "$\\frac{k}{3} = \\frac{2}{1}$."
          },
          {
           "q": "¿Para qué valores de $m$ y $n$ el sistema $x + my = 2$ y $3x + 6y = n$ tiene infinitas soluciones?",
           "a": "$m = 2$ y $n = 6$",
           "sol": "Todo proporcional a 3: $\\frac{1}{3} = \\frac{m}{6} = \\frac{2}{n}$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 5,
     "title": "Ecuación y función cuadrática",
     "skills": [
      "Ecuación cuadrática",
      "Función cuadrática",
      "Inecuaciones"
     ],
     "sections": [
      {
       "id": "5.1",
       "title": "Resolver ecuaciones cuadráticas",
       "blocks": [
        {
         "t": "p",
         "text": "Una ecuación cuadrática tiene la forma $ax^2 + bx + c = 0$, con $a \\neq 0$. Si se puede factorizar, es lo más rápido; si no, se usa la fórmula general."
        },
        {
         "t": "math",
         "lines": [
          "x = \\dfrac{-b \\pm \\sqrt{b^2 - 4ac}}{2a}"
         ]
        },
        {
         "t": "def",
         "title": "Discriminante",
         "text": "$\\Delta = b^2 - 4ac$ dice cuántas soluciones reales hay sin resolver la ecuación: si $\\Delta > 0$, dos distintas; si $\\Delta = 0$, una (doble); si $\\Delta < 0$, ninguna real."
        },
        {
         "t": "example",
         "statement": "Resuelve $2x^2 - 3x - 2 = 0$.",
         "steps": [
          "$\\Delta = 9 + 16 = 25$, así que hay dos soluciones.",
          "$x = \\dfrac{3 \\pm 5}{4}$."
         ],
         "answer": "$x = 2$ o $x = -\\dfrac{1}{2}$"
        },
        {
         "t": "mistake",
         "wrong": "De $x^2 = 9x$ se divide por $x$ y queda $x = 9$.",
         "right": "$x^2 - 9x = 0 \\Rightarrow x(x - 9) = 0$: $x = 0$ o $x = 9$",
         "why": "Dividir por $x$ hace perder la solución $x = 0$. Mejor factorizar."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Resuelve $x^2 - 5x + 6 = 0$.",
           "a": "$x = 2$ o $x = 3$",
           "sol": "$(x - 2)(x - 3) = 0$."
          },
          {
           "q": "Resuelve $x^2 - 16 = 0$.",
           "a": "$x = \\pm 4$",
           "sol": "$x^2 = 16$."
          },
          {
           "q": "¿Cuántas soluciones reales tiene $x^2 + 2x + 5 = 0$?",
           "a": "Ninguna.",
           "sol": "$\\Delta = 4 - 20 = -16 < 0$."
          },
          {
           "q": "¿Para qué valor de $k$ la ecuación $x^2 - 6x + k = 0$ tiene una única solución?",
           "a": "$k = 9$",
           "sol": "$\\Delta = 36 - 4k = 0$."
          },
          {
           "q": "Resuelve $3x^2 + 5x - 2 = 0$.",
           "a": "$x = \\dfrac{1}{3}$ o $x = -2$",
           "sol": "$\\Delta = 49$; $x = \\frac{-5 \\pm 7}{6}$."
          }
         ]
        }
       ]
      },
      {
       "id": "5.2",
       "title": "Raíces y parábola",
       "blocks": [
        {
         "t": "def",
         "title": "Suma y producto de las soluciones",
         "text": "Si $x_1$ y $x_2$ son las soluciones de $ax^2 + bx + c = 0$: $x_1 + x_2 = -\\dfrac{b}{a}$ y $x_1 \\cdot x_2 = \\dfrac{c}{a}$. Sirve para verificar o para armar la ecuación conociendo las soluciones."
        },
        {
         "t": "p",
         "text": "La función $f(x) = ax^2 + bx + c$ se grafica como una <strong>parábola</strong>. Si $a > 0$ abre hacia arriba; si $a < 0$, hacia abajo. Sus ceros son las soluciones de la ecuación, corta el eje $y$ en $c$ y su vértice está en $x_v = -\\dfrac{b}{2a}$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 330\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"67.0\" y1=\"26\" x2=\"67.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"108.0\" y1=\"26\" x2=\"108.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"149.0\" y1=\"26\" x2=\"149.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.0\" y1=\"26\" x2=\"231.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"272.0\" y1=\"26\" x2=\"272.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"313.0\" y1=\"26\" x2=\"313.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"304.0\" x2=\"354\" y2=\"304.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"278.7\" x2=\"354\" y2=\"278.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"253.5\" x2=\"354\" y2=\"253.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"228.2\" x2=\"354\" y2=\"228.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"202.9\" x2=\"354\" y2=\"202.9\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"177.6\" x2=\"354\" y2=\"177.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"152.4\" x2=\"354\" y2=\"152.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"127.1\" x2=\"354\" y2=\"127.1\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"101.8\" x2=\"354\" y2=\"101.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"76.5\" x2=\"354\" y2=\"76.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"51.3\" x2=\"354\" y2=\"51.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"177.6\" x2=\"362\" y2=\"177.6\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"149.0\" y1=\"312\" x2=\"149.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"171.6\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"155.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"67.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"108.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"190.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"231.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"272.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"313.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"354.0\" y=\"192.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"143.0\" y=\"308.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-5</text><text x=\"143.0\" y=\"282.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"143.0\" y=\"257.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"143.0\" y=\"232.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"143.0\" y=\"206.9\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"143.0\" y=\"156.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"143.0\" y=\"131.1\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"143.0\" y=\"105.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"143.0\" y=\"80.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"143.0\" y=\"55.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"143.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><clipPath id=\"clip1380330-36\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"278\"/></clipPath><polyline clip-path=\"url(#clip1380330-36)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,-125.6 28.0,-115.6 30.1,-105.7 32.1,-95.9 34.2,-86.2 36.2,-76.7 38.3,-67.3 40.4,-58.0 42.4,-48.8 44.5,-39.8 46.5,-30.9 48.5,-22.1 50.6,-13.4 52.6,-4.9 54.7,3.5 56.8,11.8 58.8,19.9 60.9,28.0 62.9,35.9 65.0,43.6 67.0,51.3 69.1,58.8 71.1,66.2 73.2,73.4 75.2,80.6 77.2,87.6 79.3,94.5 81.3,101.2 83.4,107.9 85.4,114.4 87.5,120.8 89.6,127.0 91.6,133.2 93.6,139.2 95.7,145.0 97.8,150.8 99.8,156.4 101.9,161.9 103.9,167.3 106.0,172.5 108.0,177.6 110.0,182.6 112.1,187.5 114.1,192.2 116.2,196.8 118.2,201.3 120.3,205.7 122.4,209.9 124.4,214.0 126.5,218.0 128.5,221.9 130.6,225.6 132.6,229.2 134.6,232.7 136.7,236.0 138.8,239.2 140.8,242.3 142.9,245.3 144.9,248.1 146.9,250.9 149.0,253.5 151.1,255.9 153.1,258.3 155.2,260.5 157.2,262.6 159.2,264.5 161.3,266.3 163.3,268.0 165.4,269.6 167.5,271.1 169.5,272.4 171.5,273.6 173.6,274.7 175.7,275.6 177.7,276.5 179.8,277.1 181.8,277.7 183.8,278.2 185.9,278.5 188.0,278.7 190.0,278.7 192.0,278.7 194.1,278.5 196.2,278.2 198.2,277.7 200.2,277.1 202.3,276.5 204.3,275.6 206.4,274.7 208.5,273.6 210.5,272.4 212.5,271.1 214.6,269.6 216.7,268.0 218.7,266.3 220.8,264.5 222.8,262.6 224.8,260.5 226.9,258.3 229.0,255.9 231.0,253.5 233.0,250.9 235.1,248.1 237.2,245.3 239.2,242.3 241.2,239.2 243.3,236.0 245.3,232.7 247.4,229.2 249.5,225.6 251.5,221.9 253.5,218.0 255.6,214.0 257.6,209.9 259.7,205.7 261.8,201.3 263.8,196.8 265.9,192.2 267.9,187.5 270.0,182.6 272.0,177.6 274.0,172.5 276.1,167.3 278.1,161.9 280.2,156.4 282.2,150.8 284.3,145.0 286.3,139.2 288.4,133.2 290.4,127.0 292.5,120.8 294.6,114.4 296.6,107.9 298.7,101.2 300.7,94.5 302.8,87.6 304.8,80.6 306.8,73.4 308.9,66.2 310.9,58.8 313.0,51.3 315.1,43.6 317.1,35.9 319.2,28.0 321.2,19.9 323.2,11.8 325.3,3.5 327.3,-4.9 329.4,-13.4 331.4,-22.1 333.5,-30.9 335.6,-39.8 337.6,-48.8 339.7,-58.0 341.7,-67.3 343.8,-76.7 345.8,-86.2 347.8,-95.9 349.9,-105.7 351.9,-115.6 354.0,-125.6\"/><circle cx=\"108.0\" cy=\"177.6\" r=\"4\" fill=\"#A8322A\"/><text x=\"115.0\" y=\"170.6\" font-size=\"12\" fill=\"#A8322A\">−1</text><circle cx=\"272.0\" cy=\"177.6\" r=\"4\" fill=\"#A8322A\"/><text x=\"279.0\" y=\"170.6\" font-size=\"12\" fill=\"#A8322A\">3</text><circle cx=\"190.0\" cy=\"278.7\" r=\"4\" fill=\"#A8322A\"/><text x=\"197.0\" y=\"271.7\" font-size=\"12\" fill=\"#A8322A\">V(1, −4)</text><circle cx=\"149.0\" cy=\"253.5\" r=\"4\" fill=\"#A8322A\"/></svg>",
         "caption": "$f(x) = x^2 - 2x - 3$: ceros en $-1$ y $3$, vértice $(1, -4)$ y corte con el eje $y$ en $-3$."
        },
        {
         "t": "example",
         "statement": "Encuentra el vértice de $f(x) = -x^2 + 4x + 1$.",
         "steps": [
          "$x_v = -\\dfrac{4}{2 \\cdot (-1)} = 2$.",
          "$f(2) = -4 + 8 + 1 = 5$.",
          "Como $a < 0$, el vértice es un máximo."
         ],
         "answer": "$V = (2, 5)$, valor máximo $5$"
        },
        {
         "t": "tip",
         "text": "Para resolver $x^2 - 2x - 3 < 0$, mira la parábola: está bajo el eje $x$ entre sus ceros, así que la solución es $-1 < x < 3$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si las soluciones de $x^2 + bx + c = 0$ son $2$ y $5$, ¿cuánto valen $b$ y $c$?",
           "a": "$b = -7$ y $c = 10$",
           "sol": "Suma $7 = -b$; producto $10 = c$."
          },
          {
           "q": "¿Cuánto suman las soluciones de $2x^2 - 8x + 3 = 0$?",
           "a": "$4$",
           "sol": "$-\\frac{b}{a} = \\frac{8}{2}$."
          },
          {
           "q": "Vértice de $f(x) = x^2 + 6x + 5$.",
           "a": "$(-3, -4)$",
           "sol": "$x_v = -3$; $f(-3) = 9 - 18 + 5$."
          },
          {
           "q": "¿Cuál es el valor mínimo de $f(x) = 2x^2 - 4x + 7$?",
           "a": "$5$",
           "sol": "$x_v = 1$; $f(1) = 2 - 4 + 7$."
          },
          {
           "q": "Resuelve $x^2 - 4 > 0$.",
           "a": "$x < -2$ o $x > 2$",
           "sol": "La parábola está sobre el eje fuera de sus ceros $\\pm 2$."
          },
          {
           "q": "Un objeto se lanza y su altura es $h(t) = -5t^2 + 20t$ metros. ¿Cuál es la altura máxima?",
           "a": "$20$ m",
           "sol": "$t_v = 2$; $h(2) = -20 + 40$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 6,
     "title": "Funciones potencia, exponencial y logarítmica",
     "skills": [
      "Función potencia",
      "Función exponencial",
      "Función logarítmica",
      "Ecuaciones exponenciales",
      "Funciones"
     ],
     "sections": [
      {
       "id": "6.1",
       "title": "Función potencia",
       "blocks": [
        {
         "t": "def",
         "title": "Función potencia",
         "text": "Es de la forma $f(x) = a x^n$, con $a \\neq 0$ y $n$ natural. Si $n$ es par, la gráfica es simétrica respecto del eje $y$; si $n$ es impar, es simétrica respecto del origen."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 330\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"80.7\" y1=\"26\" x2=\"80.7\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"135.3\" y1=\"26\" x2=\"135.3\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"244.7\" y1=\"26\" x2=\"244.7\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"299.3\" y1=\"26\" x2=\"299.3\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"304\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"304.0\" x2=\"354\" y2=\"304.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"273.1\" x2=\"354\" y2=\"273.1\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"242.2\" x2=\"354\" y2=\"242.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"211.3\" x2=\"354\" y2=\"211.3\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"180.4\" x2=\"354\" y2=\"180.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"149.6\" x2=\"354\" y2=\"149.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"118.7\" x2=\"354\" y2=\"118.7\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"87.8\" x2=\"354\" y2=\"87.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"56.9\" x2=\"354\" y2=\"56.9\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"180.4\" x2=\"362\" y2=\"180.4\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"190.0\" y1=\"312\" x2=\"190.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"174.4\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"196.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"80.7\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"135.3\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"244.7\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"299.3\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"354.0\" y=\"195.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"184.0\" y=\"308.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"184.0\" y=\"277.1\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"184.0\" y=\"246.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"184.0\" y=\"215.3\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"184.0\" y=\"153.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"184.0\" y=\"122.7\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"184.0\" y=\"91.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"184.0\" y=\"60.9\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"184.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><clipPath id=\"clip3380330-35\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"278\"/></clipPath><polyline clip-path=\"url(#clip3380330-35)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,-97.6 28.1,-90.6 30.1,-83.8 32.1,-77.1 34.2,-70.5 36.2,-63.9 38.3,-57.4 40.4,-51.0 42.4,-44.7 44.4,-38.5 46.5,-32.4 48.6,-26.4 50.6,-20.4 52.6,-14.5 54.7,-8.8 56.8,-3.1 58.8,2.5 60.9,8.0 62.9,13.5 64.9,18.8 67.0,24.1 69.1,29.2 71.1,34.3 73.1,39.3 75.2,44.2 77.2,49.0 79.3,53.8 81.3,58.4 83.4,63.0 85.4,67.5 87.5,71.9 89.6,76.2 91.6,80.4 93.7,84.5 95.7,88.5 97.8,92.5 99.8,96.3 101.8,100.1 103.9,103.8 106.0,107.4 108.0,110.9 110.1,114.4 112.1,117.7 114.1,121.0 116.2,124.1 118.2,127.2 120.3,130.2 122.4,133.1 124.4,136.0 126.4,138.7 128.5,141.4 130.6,143.9 132.6,146.4 134.6,148.8 136.7,151.1 138.8,153.3 140.8,155.4 142.9,157.5 144.9,159.4 146.9,161.3 149.0,163.1 151.1,164.8 153.1,166.4 155.2,167.9 157.2,169.3 159.2,170.7 161.3,171.9 163.3,173.1 165.4,174.2 167.4,175.2 169.5,176.1 171.6,176.9 173.6,177.7 175.7,178.3 177.7,178.9 179.8,179.4 181.8,179.7 183.8,180.1 185.9,180.3 187.9,180.4 190.0,180.4 192.0,180.4 194.1,180.3 196.1,180.1 198.2,179.7 200.2,179.4 202.3,178.9 204.4,178.3 206.4,177.7 208.5,176.9 210.5,176.1 212.5,175.2 214.6,174.2 216.6,173.1 218.7,171.9 220.8,170.7 222.8,169.3 224.9,167.9 226.9,166.4 229.0,164.8 231.0,163.1 233.0,161.3 235.1,159.4 237.1,157.5 239.2,155.4 241.2,153.3 243.3,151.1 245.4,148.8 247.4,146.4 249.5,143.9 251.5,141.4 253.5,138.7 255.6,136.0 257.6,133.1 259.7,130.2 261.8,127.2 263.8,124.1 265.9,121.0 267.9,117.7 270.0,114.4 272.0,110.9 274.0,107.4 276.1,103.8 278.1,100.1 280.2,96.3 282.2,92.5 284.3,88.5 286.4,84.5 288.4,80.4 290.4,76.2 292.5,71.9 294.6,67.5 296.6,63.0 298.6,58.4 300.7,53.8 302.8,49.0 304.8,44.2 306.9,39.3 308.9,34.3 310.9,29.2 313.0,24.1 315.1,18.8 317.1,13.5 319.1,8.0 321.2,2.5 323.2,-3.1 325.3,-8.8 327.4,-14.5 329.4,-20.4 331.4,-26.4 333.5,-32.4 335.6,-38.5 337.6,-44.7 339.6,-51.0 341.7,-57.4 343.8,-63.9 345.8,-70.5 347.9,-77.1 349.9,-83.8 351.9,-90.6 354.0,-97.6\"/><polyline clip-path=\"url(#clip3380330-35)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,1014.4 28.1,983.6 30.1,953.4 32.1,924.1 34.2,895.5 36.2,867.6 38.3,840.5 40.4,814.1 42.4,788.4 44.4,763.4 46.5,739.2 48.6,715.6 50.6,692.6 52.6,670.4 54.7,648.7 56.8,627.8 58.8,607.5 60.9,587.7 62.9,568.7 64.9,550.2 67.0,532.3 69.1,515.0 71.1,498.3 73.1,482.1 75.2,466.5 77.2,451.5 79.3,436.9 81.3,423.0 83.4,409.5 85.4,396.5 87.5,384.1 89.6,372.1 91.6,360.6 93.7,349.6 95.7,339.0 97.8,328.9 99.8,319.2 101.8,310.0 103.9,301.1 106.0,292.7 108.0,284.7 110.1,277.1 112.1,269.8 114.1,263.0 116.2,256.4 118.2,250.3 120.3,244.5 122.4,239.0 124.4,233.8 126.4,229.0 128.5,224.4 130.6,220.2 132.6,216.2 134.6,212.5 136.7,209.1 138.8,205.9 140.8,203.0 142.9,200.3 144.9,197.8 146.9,195.5 149.0,193.5 151.1,191.6 153.1,189.9 155.2,188.4 157.2,187.1 159.2,185.9 161.3,184.9 163.3,184.0 165.4,183.3 167.4,182.6 169.5,182.1 171.6,181.6 173.6,181.3 175.7,181.0 177.7,180.8 179.8,180.6 181.8,180.5 183.8,180.5 185.9,180.5 187.9,180.4 190.0,180.4 192.0,180.4 194.1,180.4 196.1,180.4 198.2,180.3 200.2,180.2 202.3,180.1 204.4,179.9 206.4,179.6 208.5,179.3 210.5,178.8 212.5,178.3 214.6,177.6 216.6,176.9 218.7,176.0 220.8,174.9 222.8,173.8 224.9,172.4 226.9,170.9 229.0,169.3 231.0,167.4 233.0,165.4 235.1,163.1 237.1,160.6 239.2,157.9 241.2,155.0 243.3,151.8 245.4,148.4 247.4,144.7 249.5,140.7 251.5,136.5 253.5,131.9 255.6,127.1 257.6,121.9 259.7,116.4 261.8,110.6 263.8,104.4 265.9,97.9 267.9,91.1 270.0,83.8 272.0,76.2 274.0,68.2 276.1,59.8 278.1,50.9 280.2,41.7 282.2,32.0 284.3,21.9 286.4,11.3 288.4,0.3 290.4,-11.2 292.5,-23.2 294.6,-35.6 296.6,-48.6 298.6,-62.1 300.7,-76.0 302.8,-90.6 304.8,-105.6 306.9,-121.2 308.9,-137.4 310.9,-154.1 313.0,-171.4 315.1,-189.3 317.1,-207.8 319.1,-226.9 321.2,-246.6 323.2,-266.9 325.3,-287.9 327.4,-309.5 329.4,-331.7 331.4,-354.7 333.5,-378.3 335.6,-402.6 337.6,-427.5 339.6,-453.2 341.7,-479.6 343.8,-506.8 345.8,-534.6 347.9,-563.2 349.9,-592.6 351.9,-622.7 354.0,-653.6\"/><polyline clip-path=\"url(#clip3380330-35)\" fill=\"none\" stroke=\"#9AA6CF\" stroke-width=\"2\" points=\"26.0,41.4 28.1,44.9 30.1,48.3 32.1,51.7 34.2,55.0 36.2,58.3 38.3,61.5 40.4,64.7 42.4,67.9 44.4,71.0 46.5,74.0 48.6,77.0 50.6,80.0 52.6,82.9 54.7,85.8 56.8,88.7 58.8,91.5 60.9,94.2 62.9,97.0 64.9,99.6 67.0,102.3 69.1,104.8 71.1,107.4 73.1,109.9 75.2,112.3 77.2,114.7 79.3,117.1 81.3,119.4 83.4,121.7 85.4,124.0 87.5,126.1 89.6,128.3 91.6,130.4 93.7,132.5 95.7,134.5 97.8,136.5 99.8,138.4 101.8,140.3 103.9,142.1 106.0,143.9 108.0,145.7 110.1,147.4 112.1,149.1 114.1,150.7 116.2,152.3 118.2,153.8 120.3,155.3 122.4,156.8 124.4,158.2 126.4,159.6 128.5,160.9 130.6,162.2 132.6,163.4 134.6,164.6 136.7,165.8 138.8,166.9 140.8,167.9 142.9,169.0 144.9,169.9 146.9,170.9 149.0,171.8 151.1,172.6 153.1,173.4 155.2,174.2 157.2,174.9 159.2,175.6 161.3,176.2 163.3,176.8 165.4,177.3 167.4,177.8 169.5,178.3 171.6,178.7 173.6,179.1 175.7,179.4 177.7,179.7 179.8,179.9 181.8,180.1 183.8,180.2 185.9,180.4 187.9,180.4 190.0,180.4 192.0,180.4 194.1,180.4 196.1,180.2 198.2,180.1 200.2,179.9 202.3,179.7 204.4,179.4 206.4,179.1 208.5,178.7 210.5,178.3 212.5,177.8 214.6,177.3 216.6,176.8 218.7,176.2 220.8,175.6 222.8,174.9 224.9,174.2 226.9,173.4 229.0,172.6 231.0,171.8 233.0,170.9 235.1,169.9 237.1,169.0 239.2,167.9 241.2,166.9 243.3,165.8 245.4,164.6 247.4,163.4 249.5,162.2 251.5,160.9 253.5,159.6 255.6,158.2 257.6,156.8 259.7,155.3 261.8,153.8 263.8,152.3 265.9,150.7 267.9,149.1 270.0,147.4 272.0,145.7 274.0,143.9 276.1,142.1 278.1,140.3 280.2,138.4 282.2,136.5 284.3,134.5 286.4,132.5 288.4,130.4 290.4,128.3 292.5,126.1 294.6,124.0 296.6,121.7 298.6,119.4 300.7,117.1 302.8,114.7 304.8,112.3 306.9,109.9 308.9,107.4 310.9,104.8 313.0,102.3 315.1,99.6 317.1,97.0 319.1,94.2 321.2,91.5 323.2,88.7 325.3,85.8 327.4,82.9 329.4,80.0 331.4,77.0 333.5,74.0 335.6,71.0 337.6,67.9 339.6,64.7 341.7,61.5 343.8,58.3 345.8,55.0 347.9,51.7 349.9,48.3 351.9,44.9 354.0,41.4\"/><rect x=\"32\" y=\"30\" width=\"104\" height=\"70\" rx=\"8\" fill=\"#FFFDF7\" stroke=\"#1D3A9A\" stroke-opacity=\".35\"/><line x1=\"42\" y1=\"44\" x2=\"62\" y2=\"44\" stroke=\"#1D3A9A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"48\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y = x²</text><line x1=\"42\" y1=\"64\" x2=\"62\" y2=\"64\" stroke=\"#A8322A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"68\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\">y = x³</text><line x1=\"42\" y1=\"84\" x2=\"62\" y2=\"84\" stroke=\"#9AA6CF\" stroke-width=\"2.4\"/><text x=\"68\" y=\"88\" font-size=\"13\" fill=\"#9AA6CF\" font-style=\"italic\">y = ½x²</text></svg>",
         "caption": "$x^2$ (par) y $x^3$ (impar). Multiplicar por $a = \\frac{1}{2}$ achata la curva."
        },
        {
         "t": "list",
         "items": [
          "Si $n$ es par y $a > 0$, la función nunca es negativa y su mínimo es $0$, en $x = 0$.",
          "Si $n$ es impar, la función es creciente cuando $a > 0$ y toma todos los valores reales.",
          "Toda función potencia pasa por el origen: $f(0) = 0$."
         ]
        },
        {
         "t": "example",
         "statement": "Si $f(x) = a x^3$ y $f(2) = -24$, calcula $f(-1)$.",
         "steps": [
          "$a \\cdot 8 = -24 \\Rightarrow a = -3$.",
          "$f(-1) = -3 \\cdot (-1)^3 = 3$."
         ],
         "answer": "$f(-1) = 3$"
        },
        {
         "t": "mistake",
         "wrong": "$f(x) = -x^2$ y $f(x) = (-x)^2$ son iguales.",
         "right": "$-x^2 \\leq 0$, pero $(-x)^2 = x^2 \\geq 0$",
         "why": "El signo menos sin paréntesis no se eleva al cuadrado."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si $f(x) = 2x^4$, ¿cuánto vale $f(-2)$?",
           "a": "$32$",
           "sol": "$2 \\cdot 16$."
          },
          {
           "q": "Si $f(x) = a x^2$ pasa por $(3, 18)$, ¿cuánto vale $a$?",
           "a": "$2$",
           "sol": "$9a = 18$."
          },
          {
           "q": "¿Es cierto que $f(x) = x^5$ cumple $f(-x) = -f(x)$?",
           "a": "Sí.",
           "sol": "Potencia impar: simétrica respecto del origen."
          },
          {
           "q": "Si se duplica $x$ en $f(x) = x^3$, ¿qué pasa con $f(x)$?",
           "a": "Se multiplica por $8$.",
           "sol": "$(2x)^3 = 8x^3$."
          },
          {
           "q": "¿Qué valores toma $f(x) = -2x^2$?",
           "a": "Todos los $y \\leq 0$.",
           "sol": "$x^2 \\geq 0$ y se multiplica por $-2$."
          }
         ]
        }
       ]
      },
      {
       "id": "6.2",
       "title": "Función exponencial",
       "blocks": [
        {
         "t": "def",
         "title": "Función exponencial",
         "text": "Es $f(x) = a \\cdot b^x$, con $a \\neq 0$, $b > 0$ y $b \\neq 1$. La variable está en el exponente. Si $b > 1$ crece; si $0 < b < 1$, decrece."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 380 320\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"67.0\" y1=\"26\" x2=\"67.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"108.0\" y1=\"26\" x2=\"108.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"149.0\" y1=\"26\" x2=\"149.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"190.0\" y1=\"26\" x2=\"190.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"231.0\" y1=\"26\" x2=\"231.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"272.0\" y1=\"26\" x2=\"272.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"313.0\" y1=\"26\" x2=\"313.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"354.0\" y1=\"26\" x2=\"354.0\" y2=\"294\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"294.0\" x2=\"354\" y2=\"294.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"260.5\" x2=\"354\" y2=\"260.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"227.0\" x2=\"354\" y2=\"227.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"193.5\" x2=\"354\" y2=\"193.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"160.0\" x2=\"354\" y2=\"160.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"126.5\" x2=\"354\" y2=\"126.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"93.0\" x2=\"354\" y2=\"93.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"59.5\" x2=\"354\" y2=\"59.5\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"354\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"260.5\" x2=\"362\" y2=\"260.5\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"190.0\" y1=\"302\" x2=\"190.0\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"358\" y=\"254.5\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"196.0\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><text x=\"67.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"108.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"149.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"231.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"272.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"313.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"354.0\" y=\"275.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"184.0\" y=\"298.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"184.0\" y=\"231.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"184.0\" y=\"197.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"184.0\" y=\"164.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"184.0\" y=\"130.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"184.0\" y=\"97.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"184.0\" y=\"63.5\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><text x=\"184.0\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">7</text><clipPath id=\"clip2380320-47\"><rect x=\"26\" y=\"26\" width=\"328\" height=\"268\"/></clipPath><polyline clip-path=\"url(#clip2380320-47)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,258.4 28.0,258.3 30.1,258.3 32.1,258.2 34.2,258.1 36.2,258.0 38.3,257.9 40.4,257.8 42.4,257.7 44.5,257.6 46.5,257.5 48.5,257.4 50.6,257.3 52.6,257.2 54.7,257.1 56.8,257.0 58.8,256.9 60.9,256.7 62.9,256.6 65.0,256.5 67.0,256.3 69.0,256.2 71.1,256.0 73.2,255.9 75.2,255.7 77.2,255.5 79.3,255.3 81.3,255.2 83.4,255.0 85.5,254.8 87.5,254.6 89.5,254.4 91.6,254.2 93.6,253.9 95.7,253.7 97.8,253.5 99.8,253.2 101.9,253.0 103.9,252.7 106.0,252.4 108.0,252.1 110.0,251.8 112.1,251.5 114.1,251.2 116.2,250.9 118.2,250.5 120.3,250.2 122.4,249.8 124.4,249.4 126.5,249.1 128.5,248.7 130.6,248.2 132.6,247.8 134.6,247.4 136.7,246.9 138.8,246.4 140.8,245.9 142.9,245.4 144.9,244.9 146.9,244.3 149.0,243.8 151.1,243.2 153.1,242.5 155.2,241.9 157.2,241.3 159.2,240.6 161.3,239.9 163.3,239.2 165.4,238.4 167.5,237.6 169.5,236.8 171.5,236.0 173.6,235.1 175.7,234.2 177.7,233.3 179.8,232.3 181.8,231.3 183.8,230.3 185.9,229.2 188.0,228.1 190.0,227.0 192.0,225.8 194.1,224.6 196.2,223.3 198.2,222.0 200.2,220.7 202.3,219.3 204.3,217.8 206.4,216.3 208.5,214.7 210.5,213.1 212.5,211.5 214.6,209.7 216.7,207.9 218.7,206.1 220.8,204.2 222.8,202.2 224.8,200.1 226.9,198.0 229.0,195.8 231.0,193.5 233.0,191.1 235.1,188.7 237.2,186.2 239.2,183.5 241.2,180.8 243.3,178.0 245.3,175.1 247.4,172.1 249.5,169.0 251.5,165.7 253.5,162.4 255.6,158.9 257.6,155.4 259.7,151.7 261.8,147.8 263.8,143.8 265.9,139.7 267.9,135.5 270.0,131.1 272.0,126.5 274.0,121.8 276.1,116.9 278.1,111.8 280.2,106.6 282.2,101.1 284.3,95.5 286.3,89.7 288.4,83.7 290.4,77.5 292.5,71.0 294.6,64.3 296.6,57.4 298.7,50.2 300.7,42.8 302.8,35.1 304.8,27.2 306.8,19.0 308.9,10.4 310.9,1.6 313.0,-7.5 315.1,-17.0 317.1,-26.7 319.2,-36.9 321.2,-47.4 323.2,-58.2 325.3,-69.4 327.3,-81.1 329.4,-93.1 331.4,-105.6 333.5,-118.5 335.6,-131.9 337.6,-145.7 339.7,-160.0 341.7,-174.9 343.8,-190.2 345.8,-206.1 347.8,-222.6 349.9,-239.6 351.9,-257.2 354.0,-275.5\"/><text x=\"340.9\" y=\"38.1\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\" text-anchor=\"end\">y = 2ˣ</text><polyline clip-path=\"url(#clip2380320-47)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,-275.5 28.0,-257.2 30.1,-239.6 32.1,-222.6 34.2,-206.1 36.2,-190.2 38.3,-174.9 40.4,-160.0 42.4,-145.7 44.5,-131.9 46.5,-118.5 48.5,-105.6 50.6,-93.1 52.6,-81.1 54.7,-69.4 56.8,-58.2 58.8,-47.4 60.9,-36.9 62.9,-26.7 65.0,-17.0 67.0,-7.5 69.0,1.6 71.1,10.4 73.2,19.0 75.2,27.2 77.2,35.1 79.3,42.8 81.3,50.2 83.4,57.4 85.5,64.3 87.5,71.0 89.5,77.5 91.6,83.7 93.6,89.7 95.7,95.5 97.8,101.1 99.8,106.6 101.9,111.8 103.9,116.9 106.0,121.8 108.0,126.5 110.0,131.1 112.1,135.5 114.1,139.7 116.2,143.8 118.2,147.8 120.3,151.7 122.4,155.4 124.4,158.9 126.5,162.4 128.5,165.7 130.6,169.0 132.6,172.1 134.6,175.1 136.7,178.0 138.8,180.8 140.8,183.5 142.9,186.2 144.9,188.7 146.9,191.1 149.0,193.5 151.1,195.8 153.1,198.0 155.2,200.1 157.2,202.2 159.2,204.2 161.3,206.1 163.3,207.9 165.4,209.7 167.5,211.5 169.5,213.1 171.5,214.7 173.6,216.3 175.7,217.8 177.7,219.3 179.8,220.7 181.8,222.0 183.8,223.3 185.9,224.6 188.0,225.8 190.0,227.0 192.0,228.1 194.1,229.2 196.2,230.3 198.2,231.3 200.2,232.3 202.3,233.3 204.3,234.2 206.4,235.1 208.5,236.0 210.5,236.8 212.5,237.6 214.6,238.4 216.7,239.2 218.7,239.9 220.8,240.6 222.8,241.3 224.8,241.9 226.9,242.5 229.0,243.2 231.0,243.8 233.0,244.3 235.1,244.9 237.2,245.4 239.2,245.9 241.2,246.4 243.3,246.9 245.3,247.4 247.4,247.8 249.5,248.2 251.5,248.7 253.5,249.1 255.6,249.4 257.6,249.8 259.7,250.2 261.8,250.5 263.8,250.9 265.9,251.2 267.9,251.5 270.0,251.8 272.0,252.1 274.0,252.4 276.1,252.7 278.1,253.0 280.2,253.2 282.2,253.5 284.3,253.7 286.3,253.9 288.4,254.2 290.4,254.4 292.5,254.6 294.6,254.8 296.6,255.0 298.7,255.2 300.7,255.3 302.8,255.5 304.8,255.7 306.8,255.9 308.9,256.0 310.9,256.2 313.0,256.3 315.1,256.5 317.1,256.6 319.2,256.7 321.2,256.9 323.2,257.0 325.3,257.1 327.3,257.2 329.4,257.3 331.4,257.4 333.5,257.5 335.6,257.6 337.6,257.7 339.7,257.8 341.7,257.9 343.8,258.0 345.8,258.1 347.8,258.2 349.9,258.3 351.9,258.3 354.0,258.4\"/><text x=\"340.9\" y=\"249.9\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\" text-anchor=\"end\">y = (½)ˣ</text><circle cx=\"190.0\" cy=\"227.0\" r=\"4\" fill=\"#A8322A\"/><text x=\"197.0\" y=\"220.0\" font-size=\"12\" fill=\"#A8322A\">(0, 1)</text></svg>",
         "caption": "$2^x$ crece y $(\\frac{1}{2})^x$ decrece. Ambas pasan por $(0, 1)$ y se acercan al eje $x$ sin tocarlo."
        },
        {
         "t": "list",
         "items": [
          "Con $a > 0$, $f(x) > 0$ para todo $x$: el eje $x$ es una asíntota.",
          "$f(0) = a$: es el valor inicial.",
          "En cada paso de 1 en $x$, el valor se multiplica por $b$ (no se suma)."
         ]
        },
        {
         "t": "example",
         "statement": "Un cultivo tiene 500 bacterias y se triplica cada hora. ¿Cuántas habrá en 4 horas?",
         "steps": [
          "Modelo: $N(t) = 500 \\cdot 3^t$.",
          "$N(4) = 500 \\cdot 81$."
         ],
         "answer": "$40.500$ bacterias"
        },
        {
         "t": "mistake",
         "wrong": "$2 \\cdot 3^x = 6^x$",
         "right": "$2 \\cdot 3^x \\neq 6^x$",
         "why": "El exponente afecta solo a la base 3. Prueba con $x = 2$: $2 \\cdot 9 = 18$, pero $6^2 = 36$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si $f(x) = 3 \\cdot 2^x$, ¿cuánto vale $f(5)$?",
           "a": "$96$",
           "sol": "$3 \\cdot 32$."
          },
          {
           "q": "¿La función $f(x) = 4 \\cdot 0{,}8^x$ crece o decrece?",
           "a": "Decrece.",
           "sol": "La base $0{,}8$ está entre 0 y 1."
          },
          {
           "q": "Si $f(x) = a \\cdot b^x$, $f(0) = 5$ y $f(1) = 15$, ¿cuánto vale $f(3)$?",
           "a": "$135$",
           "sol": "$a = 5$, $b = 3$."
          },
          {
           "q": "Un remedio se elimina del cuerpo a razón de 50 % cada 4 horas. Si hay 200 mg, ¿cuánto queda en 12 horas?",
           "a": "$25$ mg",
           "sol": "Son 3 períodos: $200 \\cdot (\\frac{1}{2})^3$."
          },
          {
           "q": "¿En qué punto corta el eje $y$ la gráfica de $f(x) = 7 \\cdot 5^x$?",
           "a": "$(0, 7)$",
           "sol": "$f(0) = 7 \\cdot 1$."
          }
         ]
        }
       ]
      },
      {
       "id": "6.3",
       "title": "Función logarítmica",
       "blocks": [
        {
         "t": "def",
         "title": "Función logarítmica",
         "text": "Es $f(x) = \\log_b x$, con $b > 0$ y $b \\neq 1$. Es la <strong>inversa</strong> de $b^x$: su gráfica es el reflejo de la exponencial respecto de la recta $y = x$."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 400 360\" role=\"img\" aria-label=\"Gráfico en el plano cartesiano\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><line x1=\"26.0\" y1=\"26\" x2=\"26.0\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"60.8\" y1=\"26\" x2=\"60.8\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"95.6\" y1=\"26\" x2=\"95.6\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"130.4\" y1=\"26\" x2=\"130.4\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"165.2\" y1=\"26\" x2=\"165.2\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"200.0\" y1=\"26\" x2=\"200.0\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"234.8\" y1=\"26\" x2=\"234.8\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"269.6\" y1=\"26\" x2=\"269.6\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"304.4\" y1=\"26\" x2=\"304.4\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"339.2\" y1=\"26\" x2=\"339.2\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"374.0\" y1=\"26\" x2=\"374.0\" y2=\"334\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"334.0\" x2=\"374\" y2=\"334.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"303.2\" x2=\"374\" y2=\"303.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"272.4\" x2=\"374\" y2=\"272.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"241.6\" x2=\"374\" y2=\"241.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"210.8\" x2=\"374\" y2=\"210.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"180.0\" x2=\"374\" y2=\"180.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"149.2\" x2=\"374\" y2=\"149.2\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"118.4\" x2=\"374\" y2=\"118.4\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"87.6\" x2=\"374\" y2=\"87.6\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"56.8\" x2=\"374\" y2=\"56.8\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"26\" y1=\"26.0\" x2=\"374\" y2=\"26.0\" stroke=\"#1D3A9A\" stroke-opacity=\".08\"/><line x1=\"18\" y1=\"210.8\" x2=\"382\" y2=\"210.8\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><line x1=\"165.2\" y1=\"342\" x2=\"165.2\" y2=\"18\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><text x=\"378\" y=\"204.8\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">x</text><text x=\"171.2\" y=\"22\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y</text><text x=\"26.0\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-4</text><text x=\"60.8\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-3</text><text x=\"95.6\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-2</text><text x=\"130.4\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">-1</text><text x=\"200.0\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">1</text><text x=\"234.8\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">2</text><text x=\"269.6\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">3</text><text x=\"304.4\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">4</text><text x=\"339.2\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">5</text><text x=\"374.0\" y=\"225.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"middle\">6</text><text x=\"159.2\" y=\"338.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-4</text><text x=\"159.2\" y=\"307.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-3</text><text x=\"159.2\" y=\"276.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-2</text><text x=\"159.2\" y=\"245.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">-1</text><text x=\"159.2\" y=\"184.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">1</text><text x=\"159.2\" y=\"153.2\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">2</text><text x=\"159.2\" y=\"122.4\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">3</text><text x=\"159.2\" y=\"91.6\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">4</text><text x=\"159.2\" y=\"60.8\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">5</text><text x=\"159.2\" y=\"30.0\" font-size=\"10\" fill=\"#46558F\" text-anchor=\"end\">6</text><clipPath id=\"clip3400360-46\"><rect x=\"26\" y=\"26\" width=\"348\" height=\"308\"/></clipPath><polyline clip-path=\"url(#clip3400360-46)\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"2\" points=\"26.0,208.9 28.2,208.8 30.4,208.7 32.5,208.6 34.7,208.5 36.9,208.4 39.0,208.3 41.2,208.2 43.4,208.1 45.6,208.0 47.8,207.8 49.9,207.7 52.1,207.6 54.3,207.4 56.5,207.3 58.6,207.1 60.8,206.9 63.0,206.8 65.2,206.6 67.3,206.4 69.5,206.2 71.7,206.0 73.8,205.8 76.0,205.6 78.2,205.4 80.4,205.1 82.6,204.9 84.7,204.6 86.9,204.3 89.1,204.0 91.2,203.7 93.4,203.4 95.6,203.1 97.8,202.8 100.0,202.4 102.1,202.0 104.3,201.6 106.5,201.2 108.6,200.8 110.8,200.4 113.0,199.9 115.2,199.4 117.4,198.9 119.5,198.4 121.7,197.9 123.9,197.3 126.0,196.7 128.2,196.1 130.4,195.4 132.6,194.7 134.8,194.0 136.9,193.3 139.1,192.5 141.3,191.7 143.4,190.8 145.6,189.9 147.8,189.0 150.0,188.1 152.1,187.0 154.3,186.0 156.5,184.9 158.7,183.8 160.8,182.6 163.0,181.3 165.2,180.0 167.4,178.6 169.5,177.2 171.7,175.7 173.9,174.2 176.1,172.6 178.2,170.9 180.4,169.1 182.6,167.2 184.8,165.3 187.0,163.3 189.1,161.2 191.3,159.0 193.5,156.7 195.7,154.3 197.8,151.8 200.0,149.2 202.2,146.5 204.3,143.6 206.5,140.7 208.7,137.5 210.9,134.3 213.0,130.9 215.2,127.4 217.4,123.7 219.6,119.8 221.8,115.8 223.9,111.6 226.1,107.2 228.3,102.6 230.5,97.8 232.6,92.8 234.8,87.6 237.0,82.1 239.2,76.4 241.3,70.5 243.5,64.3 245.7,57.8 247.8,51.0 250.0,44.0 252.2,36.6 254.4,28.9 256.5,20.8 258.7,12.4 260.9,3.6 263.1,-5.6 265.2,-15.1 267.4,-25.2 269.6,-35.6 271.8,-46.5 274.0,-57.9 276.1,-69.8 278.3,-82.2 280.5,-95.2 282.7,-108.7 284.8,-122.9 287.0,-137.7 289.2,-153.1 291.3,-169.2 293.5,-186.0 295.7,-203.6 297.9,-221.9 300.1,-241.1 302.2,-261.1 304.4,-282.0 306.6,-303.8 308.8,-326.6 310.9,-350.4 313.1,-375.2 315.3,-401.2 317.4,-428.3 319.6,-456.6 321.8,-486.1 324.0,-517.0 326.2,-549.2 328.3,-582.8 330.5,-618.0 332.7,-654.7 334.8,-693.0 337.0,-733.0 339.2,-774.8 341.4,-818.4 343.6,-864.0 345.7,-911.6 347.9,-961.3 350.1,-1013.2 352.2,-1067.4 354.4,-1124.0 356.6,-1183.0 358.8,-1244.8 360.9,-1309.2 363.1,-1376.5 365.3,-1446.8 367.5,-1520.2 369.7,-1596.8 371.8,-1676.8 374.0,-1760.4\"/><polyline clip-path=\"url(#clip3400360-46)\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"2\" points=\"26.0,1750.8 28.2,1750.8 30.4,1750.8 32.5,1750.8 34.7,1750.8 36.9,1750.8 39.0,1750.8 41.2,1750.8 43.4,1750.8 45.6,1750.8 47.8,1750.8 49.9,1750.8 52.1,1750.8 54.3,1750.8 56.5,1750.8 58.6,1750.8 60.8,1750.8 63.0,1750.8 65.2,1750.8 67.3,1750.8 69.5,1750.8 71.7,1750.8 73.8,1750.8 76.0,1750.8 78.2,1750.8 80.4,1750.8 82.6,1750.8 84.7,1750.8 86.9,1750.8 89.1,1750.8 91.2,1750.8 93.4,1750.8 95.6,1750.8 97.8,1750.8 100.0,1750.8 102.1,1750.8 104.3,1750.8 106.5,1750.8 108.6,1750.8 110.8,1750.8 113.0,1750.8 115.2,1750.8 117.4,1750.8 119.5,1750.8 121.7,1750.8 123.9,1750.8 126.0,1750.8 128.2,1750.8 130.4,1750.8 132.6,1750.8 134.8,1750.8 136.9,1750.8 139.1,1750.8 141.3,1750.8 143.4,1750.8 145.6,1750.8 147.8,1750.8 150.0,1750.8 152.1,1750.8 154.3,1750.8 156.5,1750.8 158.7,1750.8 160.8,1750.8 163.0,1750.8 165.2,1750.8 167.4,334.0 169.5,303.2 171.7,285.2 173.9,272.4 176.1,262.5 178.2,254.4 180.4,247.5 182.6,241.6 184.8,236.4 187.0,231.7 189.1,227.4 191.3,223.6 193.5,220.0 195.7,216.7 197.8,213.7 200.0,210.8 202.2,208.1 204.3,205.6 206.5,203.2 208.7,200.9 210.9,198.7 213.0,196.6 215.2,194.7 217.4,192.8 219.6,191.0 221.8,189.2 223.9,187.5 226.1,185.9 228.3,184.4 230.5,182.9 232.6,181.4 234.8,180.0 237.0,178.6 239.2,177.3 241.3,176.0 243.5,174.8 245.7,173.5 247.8,172.4 250.0,171.2 252.2,170.1 254.4,169.0 256.5,167.9 258.7,166.9 260.9,165.8 263.1,164.9 265.2,163.9 267.4,162.9 269.6,162.0 271.8,161.1 274.0,160.2 276.1,159.3 278.3,158.4 280.5,157.6 282.7,156.7 284.8,155.9 287.0,155.1 289.2,154.3 291.3,153.6 293.5,152.8 295.7,152.1 297.9,151.3 300.1,150.6 302.2,149.9 304.4,149.2 306.6,148.5 308.8,147.8 310.9,147.2 313.1,146.5 315.3,145.9 317.4,145.2 319.6,144.6 321.8,144.0 324.0,143.4 326.2,142.7 328.3,142.2 330.5,141.6 332.7,141.0 334.8,140.4 337.0,139.8 339.2,139.3 341.4,138.7 343.6,138.2 345.7,137.6 347.9,137.1 350.1,136.6 352.2,136.1 354.4,135.6 356.6,135.0 358.8,134.5 360.9,134.1 363.1,133.6 365.3,133.1 367.5,132.6 369.7,132.1 371.8,131.6 374.0,131.2\"/><polyline clip-path=\"url(#clip3400360-46)\" fill=\"none\" stroke=\"#9AA6CF\" stroke-width=\"2\" points=\"26.0,334.0 28.2,332.1 30.4,330.1 32.5,328.2 34.7,326.3 36.9,324.4 39.0,322.4 41.2,320.5 43.4,318.6 45.6,316.7 47.8,314.8 49.9,312.8 52.1,310.9 54.3,309.0 56.5,307.1 58.6,305.1 60.8,303.2 63.0,301.3 65.2,299.4 67.3,297.4 69.5,295.5 71.7,293.6 73.8,291.6 76.0,289.7 78.2,287.8 80.4,285.9 82.6,283.9 84.7,282.0 86.9,280.1 89.1,278.2 91.2,276.2 93.4,274.3 95.6,272.4 97.8,270.5 100.0,268.6 102.1,266.6 104.3,264.7 106.5,262.8 108.6,260.9 110.8,258.9 113.0,257.0 115.2,255.1 117.4,253.1 119.5,251.2 121.7,249.3 123.9,247.4 126.0,245.4 128.2,243.5 130.4,241.6 132.6,239.7 134.8,237.8 136.9,235.8 139.1,233.9 141.3,232.0 143.4,230.1 145.6,228.1 147.8,226.2 150.0,224.3 152.1,222.4 154.3,220.4 156.5,218.5 158.7,216.6 160.8,214.6 163.0,212.7 165.2,210.8 167.4,208.9 169.5,206.9 171.7,205.0 173.9,203.1 176.1,201.2 178.2,199.2 180.4,197.3 182.6,195.4 184.8,193.5 187.0,191.5 189.1,189.6 191.3,187.7 193.5,185.8 195.7,183.8 197.8,181.9 200.0,180.0 202.2,178.1 204.3,176.2 206.5,174.2 208.7,172.3 210.9,170.4 213.0,168.5 215.2,166.5 217.4,164.6 219.6,162.7 221.8,160.8 223.9,158.8 226.1,156.9 228.3,155.0 230.5,153.0 232.6,151.1 234.8,149.2 237.0,147.3 239.2,145.3 241.3,143.4 243.5,141.5 245.7,139.6 247.8,137.7 250.0,135.7 252.2,133.8 254.4,131.9 256.5,130.0 258.7,128.0 260.9,126.1 263.1,124.2 265.2,122.2 267.4,120.3 269.6,118.4 271.8,116.5 274.0,114.5 276.1,112.6 278.3,110.7 280.5,108.8 282.7,106.8 284.8,104.9 287.0,103.0 289.2,101.1 291.3,99.2 293.5,97.2 295.7,95.3 297.9,93.4 300.1,91.5 302.2,89.5 304.4,87.6 306.6,85.7 308.8,83.8 310.9,81.8 313.1,79.9 315.3,78.0 317.4,76.1 319.6,74.1 321.8,72.2 324.0,70.3 326.2,68.3 328.3,66.4 330.5,64.5 332.7,62.6 334.8,60.7 337.0,58.7 339.2,56.8 341.4,54.9 343.6,52.9 345.7,51.0 347.9,49.1 350.1,47.2 352.2,45.2 354.4,43.3 356.6,41.4 358.8,39.5 360.9,37.6 363.1,35.6 365.3,33.7 367.5,31.8 369.7,29.8 371.8,27.9 374.0,26.0\"/><rect x=\"32\" y=\"30\" width=\"104\" height=\"70\" rx=\"8\" fill=\"#FFFDF7\" stroke=\"#1D3A9A\" stroke-opacity=\".35\"/><line x1=\"42\" y1=\"44\" x2=\"62\" y2=\"44\" stroke=\"#1D3A9A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"48\" font-size=\"13\" fill=\"#1D3A9A\" font-style=\"italic\">y = 2ˣ</text><line x1=\"42\" y1=\"64\" x2=\"62\" y2=\"64\" stroke=\"#A8322A\" stroke-width=\"2.4\"/><text x=\"68\" y=\"68\" font-size=\"13\" fill=\"#A8322A\" font-style=\"italic\">y = log₂ x</text><line x1=\"42\" y1=\"84\" x2=\"62\" y2=\"84\" stroke=\"#9AA6CF\" stroke-width=\"2.4\"/><text x=\"68\" y=\"88\" font-size=\"13\" fill=\"#9AA6CF\" font-style=\"italic\">y = x</text><circle cx=\"165.2\" cy=\"180.0\" r=\"4\" fill=\"#A8322A\"/><text x=\"172.2\" y=\"173.0\" font-size=\"12\" fill=\"#A8322A\">(0, 1)</text><circle cx=\"200.0\" cy=\"210.8\" r=\"4\" fill=\"#A8322A\"/><text x=\"207.0\" y=\"203.8\" font-size=\"12\" fill=\"#A8322A\">(1, 0)</text></svg>",
         "caption": "$2^x$ y $\\log_2 x$ son simétricas respecto de $y = x$. La exponencial pasa por $(0, 1)$ y la logarítmica por $(1, 0)$."
        },
        {
         "t": "list",
         "items": [
          "Su dominio es $x > 0$: no existe el logaritmo de 0 ni de negativos.",
          "Pasa por $(1, 0)$ y por $(b, 1)$.",
          "Si $b > 1$ es creciente, pero crece cada vez más lento; el eje $y$ es asíntota."
         ]
        },
        {
         "t": "example",
         "statement": "¿Cuál es el dominio de $f(x) = \\log_3(2x - 6)$?",
         "steps": [
          "El argumento debe ser positivo: $2x - 6 > 0$."
         ],
         "answer": "$x > 3$"
        },
        {
         "t": "mistake",
         "wrong": "$\\log_2 x$ y $2^x$ crecen igual de rápido.",
         "right": "La exponencial crece cada vez más rápido; la logarítmica, cada vez más lento.",
         "why": "Para que $\\log_2 x$ suba de 10 a 11, $x$ tiene que pasar de 1.024 a 2.048."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Si $f(x) = \\log_2 x$, ¿cuánto vale $f(16)$?",
           "a": "$4$",
           "sol": "$2^4 = 16$."
          },
          {
           "q": "¿Cuál es el dominio de $f(x) = \\log(x + 4)$?",
           "a": "$x > -4$",
           "sol": "$x + 4 > 0$."
          },
          {
           "q": "¿En qué punto corta el eje $x$ la gráfica de $f(x) = \\log_5 x$?",
           "a": "$(1, 0)$",
           "sol": "$\\log_5 1 = 0$."
          },
          {
           "q": "Si $g$ es la inversa de $f(x) = 3^x$, ¿cuánto vale $g(81)$?",
           "a": "$4$",
           "sol": "$g(x) = \\log_3 x$."
          },
          {
           "q": "Si $f(x) = \\log_b x$ pasa por $(25, 2)$, ¿cuánto vale $b$?",
           "a": "$5$",
           "sol": "$b^2 = 25$, con $b > 0$."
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
   "intro": "Razones trigonométricas, circunferencia y homotecia: medir lo que no se puede medir directamente.",
   "units": [
    {
     "n": 7,
     "title": "Razones trigonométricas",
     "skills": [
      "Razones trigonométricas"
     ],
     "sections": [
      {
       "id": "7.1",
       "title": "Seno, coseno y tangente",
       "blocks": [
        {
         "t": "p",
         "text": "En un triángulo rectángulo, los cocientes entre sus lados dependen solo de sus ángulos, no de su tamaño. Esos cocientes son las razones trigonométricas, y permiten calcular distancias que no se pueden medir directamente."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 340 210\" role=\"img\" aria-label=\"Triángulo rectángulo: hipotenusa, cateto opuesto y cateto adyacente al ángulo alfa\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><polygon points=\"40,175 290,175 290,35\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><polyline points=\"272,175 272,157 290,157\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.3\"/><path d=\"M82 175 A42 42 0 0 0 76.6 154.6\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"1.6\"/><text x=\"92\" y=\"166\" font-size=\"16\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">α</text><text x=\"165\" y=\"198\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">cateto adyacente a α</text><text x=\"300\" y=\"110\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\" font-style=\"italic\">cateto opuesto</text><text x=\"150\" y=\"92\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">hipotenusa</text></svg>",
         "caption": "Los nombres de los catetos dependen del ángulo que se mire."
        },
        {
         "t": "table",
         "head": [
          "Razón",
          "Definición"
         ],
         "rows": [
          [
           "$\\sin \\alpha$",
           "$\\dfrac{\\text{cateto opuesto}}{\\text{hipotenusa}}$"
          ],
          [
           "$\\cos \\alpha$",
           "$\\dfrac{\\text{cateto adyacente}}{\\text{hipotenusa}}$"
          ],
          [
           "$\\tan \\alpha$",
           "$\\dfrac{\\text{cateto opuesto}}{\\text{cateto adyacente}}$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "En un triángulo rectángulo, los catetos miden 6 y 8. Si $\\alpha$ es el ángulo opuesto al cateto de 6, calcula $\\sin \\alpha$, $\\cos \\alpha$ y $\\tan \\alpha$.",
         "steps": [
          "Hipotenusa: $\\sqrt{36 + 64} = 10$.",
          "$\\sin \\alpha = \\frac{6}{10}$, $\\cos \\alpha = \\frac{8}{10}$ y $\\tan \\alpha = \\frac{6}{8}$."
         ],
         "answer": "$\\sin \\alpha = \\dfrac{3}{5}$, $\\cos \\alpha = \\dfrac{4}{5}$, $\\tan \\alpha = \\dfrac{3}{4}$"
        },
        {
         "t": "note",
         "text": "En un triángulo rectángulo, seno y coseno siempre están entre 0 y 1, porque la hipotenusa es el lado más largo. La tangente puede ser mayor que 1."
        },
        {
         "t": "mistake",
         "wrong": "$\\sin \\alpha = \\dfrac{\\text{hipotenusa}}{\\text{cateto opuesto}}$",
         "right": "$\\sin \\alpha = \\dfrac{\\text{cateto opuesto}}{\\text{hipotenusa}}$",
         "why": "Si al calcular un seno te da más de 1, invertiste la fracción."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Los catetos de un triángulo rectángulo miden 5 y 12. Si $\\alpha$ es opuesto al de 5, ¿cuánto vale $\\sin \\alpha$?",
           "a": "$\\dfrac{5}{13}$",
           "sol": "Hipotenusa: $\\sqrt{25 + 144} = 13$."
          },
          {
           "q": "Con el mismo triángulo, ¿cuánto vale $\\tan \\alpha$?",
           "a": "$\\dfrac{5}{12}$",
           "sol": "Opuesto sobre adyacente."
          },
          {
           "q": "Si $\\sin \\alpha = \\dfrac{3}{5}$ y $\\alpha$ es agudo, ¿cuánto vale $\\cos \\alpha$?",
           "a": "$\\dfrac{4}{5}$",
           "sol": "Lados 3, 4 y 5: el adyacente mide 4."
          },
          {
           "q": "En un triángulo rectángulo, la hipotenusa mide 20 y $\\cos \\alpha = 0{,}6$. ¿Cuánto mide el cateto adyacente a $\\alpha$?",
           "a": "$12$",
           "sol": "$20 \\cdot 0{,}6$."
          },
          {
           "q": "Si $\\tan \\alpha = 1$ en un triángulo rectángulo, ¿cuánto mide $\\alpha$?",
           "a": "$45°$",
           "sol": "Los catetos son iguales: el triángulo es isósceles."
          }
         ]
        }
       ]
      },
      {
       "id": "7.2",
       "title": "Ángulos notables y problemas",
       "blocks": [
        {
         "t": "table",
         "head": [
          "",
          "$30°$",
          "$45°$",
          "$60°$"
         ],
         "rows": [
          [
           "$\\sin$",
           "$\\dfrac{1}{2}$",
           "$\\dfrac{\\sqrt{2}}{2}$",
           "$\\dfrac{\\sqrt{3}}{2}$"
          ],
          [
           "$\\cos$",
           "$\\dfrac{\\sqrt{3}}{2}$",
           "$\\dfrac{\\sqrt{2}}{2}$",
           "$\\dfrac{1}{2}$"
          ],
          [
           "$\\tan$",
           "$\\dfrac{\\sqrt{3}}{3}$",
           "$1$",
           "$\\sqrt{3}$"
          ]
         ]
        },
        {
         "t": "def",
         "title": "Dos identidades clave",
         "text": "Para cualquier ángulo: $\\sin^2 \\alpha + \\cos^2 \\alpha = 1$ y $\\tan \\alpha = \\dfrac{\\sin \\alpha}{\\cos \\alpha}$. Además, si $\\alpha + \\beta = 90°$, entonces $\\sin \\alpha = \\cos \\beta$."
        },
        {
         "t": "p",
         "text": "En los problemas de <strong>ángulo de elevación</strong> (mirar hacia arriba) o de <strong>depresión</strong> (mirar hacia abajo), se dibuja el triángulo rectángulo, se marca el ángulo y se elige la razón que relaciona el dato con la incógnita."
        },
        {
         "t": "example",
         "statement": "Desde 30 m de la base de un edificio, se ve su punto más alto con un ángulo de elevación de $60°$. ¿Cuánto mide el edificio?",
         "steps": [
          "La altura es el cateto opuesto y la distancia, el adyacente: $\\tan 60° = \\frac{h}{30}$.",
          "$h = 30\\sqrt{3}$."
         ],
         "answer": "$h = 30\\sqrt{3} \\approx 52$ m"
        },
        {
         "t": "mistake",
         "wrong": "$\\sin 60° = 2 \\sin 30°$",
         "right": "$\\sin 60° = \\dfrac{\\sqrt{3}}{2} \\neq 1 = 2\\sin 30°$",
         "why": "Las razones trigonométricas no son proporcionales al ángulo."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\sin 30° + \\cos 60° =$",
           "a": "$1$",
           "sol": "$\\frac{1}{2} + \\frac{1}{2}$."
          },
          {
           "q": "$\\cos^2 30° =$",
           "a": "$\\dfrac{3}{4}$",
           "sol": "$\\left(\\frac{\\sqrt{3}}{2}\\right)^2$."
          },
          {
           "q": "Una escalera de 6 m forma un ángulo de $60°$ con el suelo. ¿A qué altura toca la pared?",
           "a": "$3\\sqrt{3} \\approx 5{,}2$ m",
           "sol": "$6 \\sin 60°$."
          },
          {
           "q": "Un poste proyecta una sombra de 8 m cuando el sol tiene una elevación de $45°$. ¿Cuánto mide el poste?",
           "a": "$8$ m",
           "sol": "$\\tan 45° = 1$."
          },
          {
           "q": "El cateto adyacente a un ángulo de $60°$ mide 7. ¿Cuánto mide la hipotenusa?",
           "a": "$14$",
           "sol": "$\\cos 60° = \\frac{7}{h} = \\frac{1}{2}$."
          },
          {
           "q": "Si $\\cos \\alpha = \\dfrac{5}{13}$ y $\\alpha$ es agudo, ¿cuánto vale $\\tan \\alpha$?",
           "a": "$\\dfrac{12}{5}$",
           "sol": "$\\sin \\alpha = \\frac{12}{13}$; divide."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 8,
     "title": "Circunferencia",
     "skills": [
      "Circunferencia",
      "Homotecia"
     ],
     "sections": [
      {
       "id": "8.1",
       "title": "Ángulos en la circunferencia",
       "blocks": [
        {
         "t": "def",
         "title": "Ángulo central e inscrito",
         "text": "El <strong>ángulo central</strong> tiene su vértice en el centro y mide lo mismo que el arco que abarca. El <strong>ángulo inscrito</strong> tiene su vértice en la circunferencia y mide <strong>la mitad</strong> del central que abarca el mismo arco."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 320 220\" role=\"img\" aria-label=\"Ángulo central AOB de medida 2 alfa y ángulo inscrito APB de medida alfa sobre el mismo arco\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><circle cx=\"160\" cy=\"110\" r=\"85\" fill=\"#E6ECFA\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><polyline points=\"86.4,152.5 160,110 233.6,152.5\" fill=\"none\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><polyline points=\"86.4,152.5 160,25 233.6,152.5\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.8\"/><circle cx=\"160\" cy=\"110\" r=\"3.5\" fill=\"#A8322A\"/><circle cx=\"160\" cy=\"25\" r=\"3.5\" fill=\"#1D3A9A\"/><circle cx=\"86.4\" cy=\"152.5\" r=\"3.5\" fill=\"#1D3A9A\"/><circle cx=\"233.6\" cy=\"152.5\" r=\"3.5\" fill=\"#1D3A9A\"/><text x=\"160\" y=\"132\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">O</text><text x=\"160\" y=\"16\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">P</text><text x=\"74\" y=\"166\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">A</text><text x=\"246\" y=\"166\" font-size=\"14\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">B</text><text x=\"160\" y=\"98\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">2α</text><text x=\"160\" y=\"52\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">α</text></svg>",
         "caption": "Sobre el arco $AB$: el central mide $2\\alpha$ y el inscrito, $\\alpha$."
        },
        {
         "t": "list",
         "items": [
          "Todos los ángulos inscritos que abarcan el mismo arco miden lo mismo.",
          "Un ángulo inscrito en una semicircunferencia mide $90°$ (el central es $180°$).",
          "En un cuadrilátero inscrito, los ángulos opuestos suman $180°$."
         ]
        },
        {
         "t": "example",
         "statement": "Un ángulo central mide $140°$. ¿Cuánto mide un ángulo inscrito que abarca el mismo arco?",
         "steps": [
          "Es la mitad: $\\frac{140°}{2}$."
         ],
         "answer": "$70°$"
        },
        {
         "t": "mistake",
         "wrong": "El ángulo inscrito mide el doble del central.",
         "right": "El inscrito mide la mitad del central.",
         "why": "El vértice más lejos del arco (en la circunferencia) ve el arco con un ángulo más chico."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un ángulo inscrito mide $35°$. ¿Cuánto mide el central sobre el mismo arco?",
           "a": "$70°$",
           "sol": "El doble."
          },
          {
           "q": "En un triángulo inscrito en una semicircunferencia, un ángulo agudo mide $28°$. ¿Cuánto mide el otro?",
           "a": "$62°$",
           "sol": "El ángulo opuesto al diámetro mide $90°$."
          },
          {
           "q": "En un cuadrilátero inscrito, un ángulo mide $105°$. ¿Cuánto mide su opuesto?",
           "a": "$75°$",
           "sol": "Suman $180°$."
          },
          {
           "q": "Un arco mide $100°$. ¿Cuánto mide un ángulo inscrito que lo abarca?",
           "a": "$50°$",
           "sol": "La mitad del arco."
          },
          {
           "q": "Dos ángulos inscritos abarcan el mismo arco; uno mide $3x + 10$ y el otro $5x - 20$. ¿Cuánto vale $x$?",
           "a": "$15$",
           "sol": "Son iguales: $3x + 10 = 5x - 20$."
          }
         ]
        }
       ]
      },
      {
       "id": "8.2",
       "title": "Cuerdas, tangentes y secantes",
       "blocks": [
        {
         "t": "list",
         "items": [
          "La <strong>tangente</strong> toca la circunferencia en un solo punto y es perpendicular al radio en ese punto.",
          "Desde un punto exterior se trazan dos tangentes de <strong>igual longitud</strong>.",
          "Si dos cuerdas se cortan en un punto $P$: $AP \\cdot PB = CP \\cdot PD$.",
          "Desde un punto exterior $P$, con una tangente $PT$ y una secante que corta en $A$ y $B$: $PT^2 = PA \\cdot PB$."
         ]
        },
        {
         "t": "example",
         "statement": "Dos cuerdas se cortan en $P$. En una, $AP = 4$ y $PB = 6$; en la otra, $CP = 3$. ¿Cuánto mide $PD$?",
         "steps": [
          "$4 \\cdot 6 = 3 \\cdot PD$.",
          "$PD = \\frac{24}{3}$."
         ],
         "answer": "$PD = 8$"
        },
        {
         "t": "example",
         "statement": "Desde $P$, una tangente mide $PT = 6$ y una secante corta a la circunferencia en $A$ y $B$, con $PA = 4$. ¿Cuánto mide $PB$?",
         "steps": [
          "$PT^2 = PA \\cdot PB$: $36 = 4 \\cdot PB$."
         ],
         "answer": "$PB = 9$"
        },
        {
         "t": "mistake",
         "wrong": "En la secante se usa $PA \\cdot AB$.",
         "right": "Se usa $PA \\cdot PB$, ambos medidos desde $P$.",
         "why": "Los dos segmentos parten del punto exterior: el corto hasta el primer corte y el largo hasta el segundo."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Dos cuerdas se cortan: $AP = 5$, $PB = 8$ y $CP = 10$. ¿Cuánto mide $PD$?",
           "a": "$4$",
           "sol": "$40 = 10 \\cdot PD$."
          },
          {
           "q": "Una tangente desde $P$ mide 8 y la secante tiene $PA = 4$. ¿Cuánto mide $PB$?",
           "a": "$16$",
           "sol": "$64 = 4 \\cdot PB$."
          },
          {
           "q": "El radio mide 5 y un punto $P$ está a 13 del centro. ¿Cuánto mide la tangente desde $P$?",
           "a": "$12$",
           "sol": "Radio y tangente forman ángulo recto: $\\sqrt{169 - 25}$."
          },
          {
           "q": "Desde un punto exterior se trazan dos tangentes; una mide $2x + 1$ y la otra $x + 6$. ¿Cuánto mide cada una?",
           "a": "$11$",
           "sol": "Son iguales: $x = 5$."
          },
          {
           "q": "Una secante desde $P$ corta en $A$ y $B$ con $PA = 3$ y $AB = 9$. ¿Cuánto mide la tangente desde $P$?",
           "a": "$6$",
           "sol": "$PB = 12$; $PT^2 = 3 \\cdot 12 = 36$."
          }
         ]
        }
       ]
      },
      {
       "id": "8.3",
       "title": "Longitud de arco y área de sector",
       "blocks": [
        {
         "t": "p",
         "text": "Un arco es una parte de la circunferencia, y un sector es la parte del círculo encerrada por dos radios y un arco. Ambos son una fracción $\\frac{\\theta}{360°}$ del total."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 300 200\" role=\"img\" aria-label=\"Sector circular de radio r y ángulo theta\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><circle cx=\"150\" cy=\"110\" r=\"80\" fill=\"none\" stroke=\"#1D3A9A\" stroke-width=\"1.6\"/><path d=\"M150 110 L230 110 A80 80 0 0 0 190 40.7 Z\" fill=\"#E6ECFA\" stroke=\"#A8322A\" stroke-width=\"1.8\"/><text x=\"205\" y=\"128\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">r</text><text x=\"178\" y=\"98\" font-size=\"14\" fill=\"#A8322A\" text-anchor=\"middle\" font-style=\"italic\">θ</text><text x=\"232\" y=\"66\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"start\" font-style=\"italic\">arco</text></svg>",
         "caption": "Sector de ángulo $\\theta$ y radio $r$."
        },
        {
         "t": "math",
         "lines": [
          "L = 2\\pi r \\cdot \\dfrac{\\theta}{360°}",
          "A = \\pi r^2 \\cdot \\dfrac{\\theta}{360°}"
         ]
        },
        {
         "t": "example",
         "statement": "En un círculo de radio 6, ¿cuánto miden el arco y el área de un sector de $120°$?",
         "steps": [
          "$\\frac{120}{360} = \\frac{1}{3}$ del total.",
          "Arco: $\\frac{1}{3} \\cdot 12\\pi = 4\\pi$. Área: $\\frac{1}{3} \\cdot 36\\pi = 12\\pi$."
         ],
         "answer": "Arco $4\\pi$ y área $12\\pi$"
        },
        {
         "t": "mistake",
         "wrong": "Para el área se usa $2\\pi r$.",
         "right": "El área usa $\\pi r^2$; el perímetro, $2\\pi r$.",
         "why": "Revisa las unidades: un área se mide en unidades cuadradas."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Arco de $90°$ en un círculo de radio 8.",
           "a": "$4\\pi$",
           "sol": "$\\frac{1}{4} \\cdot 16\\pi$."
          },
          {
           "q": "Área de un sector de $60°$ con radio 6.",
           "a": "$6\\pi$",
           "sol": "$\\frac{1}{6} \\cdot 36\\pi$."
          },
          {
           "q": "Un sector de radio 10 tiene área $25\\pi$. ¿Cuánto mide su ángulo?",
           "a": "$90°$",
           "sol": "$\\frac{\\theta}{360} \\cdot 100\\pi = 25\\pi$."
          },
          {
           "q": "Un arco mide $3\\pi$ en un círculo de radio 9. ¿Cuánto mide su ángulo central?",
           "a": "$60°$",
           "sol": "$\\frac{\\theta}{360} \\cdot 18\\pi = 3\\pi$."
          },
          {
           "q": "¿Cuál es el perímetro de un sector de $180°$ y radio 4?",
           "a": "$4\\pi + 8$",
           "sol": "Arco $4\\pi$ más dos radios."
          }
         ]
        }
       ]
      },
      {
       "id": "8.4",
       "title": "Homotecia",
       "blocks": [
        {
         "t": "def",
         "title": "Homotecia",
         "text": "Es una transformación con un <strong>centro</strong> $O$ y una <strong>razón</strong> $k$: cada punto $P$ se lleva a $P'$ sobre la recta $OP$, con $OP' = |k| \\cdot OP$. Si $k > 0$, $P'$ queda del mismo lado de $O$; si $k < 0$, del lado opuesto."
        },
        {
         "t": "list",
         "items": [
          "La figura resultante es semejante a la original: conserva los ángulos.",
          "Las longitudes se multiplican por $|k|$ y las áreas, por $k^2$.",
          "Con centro en el origen, el punto $(x, y)$ va a $(kx, ky)$."
         ]
        },
        {
         "t": "example",
         "statement": "Un triángulo de área 12 se transforma con una homotecia de razón $k = -3$. ¿Cuál es el área de la imagen?",
         "steps": [
          "Las áreas se multiplican por $k^2 = 9$; el signo solo invierte la figura."
         ],
         "answer": "$108$"
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con centro en el origen y razón 2, ¿a qué punto va $(3, -1)$?",
           "a": "$(6, -2)$",
           "sol": "Se multiplica cada coordenada por 2."
          },
          {
           "q": "Con centro en el origen y razón $-\\frac{1}{2}$, ¿a qué punto va $(4, 6)$?",
           "a": "$(-2, -3)$",
           "sol": "Multiplica por $-\\frac{1}{2}$."
          },
          {
           "q": "Un segmento de 5 cm se transforma con razón 3. ¿Cuánto mide la imagen?",
           "a": "$15$ cm",
           "sol": "$|k| \\cdot 5$."
          },
          {
           "q": "Un cuadrado de área 50 se transforma con razón $\\frac{1}{5}$. ¿Cuál es el área de la imagen?",
           "a": "$2$",
           "sol": "$50 \\cdot \\frac{1}{25}$."
          },
          {
           "q": "Una figura de área 8 se transforma y su imagen tiene área 72. ¿Qué valores puede tener $k$?",
           "a": "$k = 3$ o $k = -3$",
           "sol": "$k^2 = 9$."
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
   "intro": "Combinatoria, probabilidad condicional, modelo binomial y medidas de dispersión.",
   "units": [
    {
     "n": 9,
     "title": "Combinatoria",
     "skills": [
      "Principio multiplicativo",
      "Permutaciones",
      "Variaciones",
      "Combinaciones"
     ],
     "sections": [
      {
       "id": "9.1",
       "title": "Principio multiplicativo y permutaciones",
       "blocks": [
        {
         "t": "def",
         "title": "Principio multiplicativo",
         "text": "Si una decisión tiene $m$ opciones y otra, independiente, tiene $n$, juntas tienen $m \\cdot n$ opciones. Se extiende a cualquier número de etapas."
        },
        {
         "t": "def",
         "title": "Permutaciones",
         "text": "Las formas de ordenar $n$ elementos distintos son $n! = n \\cdot (n - 1) \\cdots 2 \\cdot 1$. Si hay elementos repetidos ($a$ iguales de un tipo, $b$ de otro…), se divide por $a! \\cdot b! \\cdots$"
        },
        {
         "t": "example",
         "statement": "¿De cuántas formas se pueden ordenar las letras de la palabra CASA?",
         "steps": [
          "Son 4 letras con la A repetida 2 veces.",
          "$\\frac{4!}{2!} = \\frac{24}{2}$."
         ],
         "answer": "$12$"
        },
        {
         "t": "tip",
         "text": "Antes de calcular, pregúntate: ¿importa el orden?, ¿se usan todos los elementos?, ¿hay repetidos?"
        },
        {
         "t": "mistake",
         "wrong": "Ordenar CASA da $4! = 24$ formas.",
         "right": "Son $\\frac{4!}{2!} = 12$.",
         "why": "Intercambiar las dos A no produce una palabra distinta, así que cada orden se contaría dos veces."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Una pizzería ofrece 3 masas, 5 ingredientes principales y 2 tamaños. ¿Cuántas pizzas distintas se pueden pedir eligiendo uno de cada uno?",
           "a": "$30$",
           "sol": "$3 \\cdot 5 \\cdot 2$."
          },
          {
           "q": "¿De cuántas formas se pueden sentar 5 personas en una fila de 5 sillas?",
           "a": "$120$",
           "sol": "$5!$."
          },
          {
           "q": "¿Cuántos códigos de 2 letras (de 26) seguidas de 3 dígitos se pueden formar?",
           "a": "$676.000$",
           "sol": "$26^2 \\cdot 10^3$."
          },
          {
           "q": "¿De cuántas formas se ordenan las letras de PAPAYA?",
           "a": "$60$",
           "sol": "$\\frac{6!}{3! \\cdot 2!}$ (tres A y dos P)."
          },
          {
           "q": "¿Cuántos números de 3 cifras distintas se forman con los dígitos 1, 2, 3, 4 y 5?",
           "a": "$60$",
           "sol": "$5 \\cdot 4 \\cdot 3$."
          }
         ]
        }
       ]
      },
      {
       "id": "9.2",
       "title": "Variaciones y combinaciones",
       "blocks": [
        {
         "t": "table",
         "head": [
          "",
          "¿Importa el orden?",
          "Fórmula"
         ],
         "rows": [
          [
           "Variación: elegir $k$ de $n$ <strong>en orden</strong>",
           "Sí (presidente y tesorero no es lo mismo)",
           "$V_k^n = \\dfrac{n!}{(n - k)!}$"
          ],
          [
           "Combinación: elegir $k$ de $n$ <strong>sin orden</strong>",
           "No (un grupo es el mismo grupo)",
           "$C_k^n = \\dbinom{n}{k} = \\dfrac{n!}{k!\\,(n - k)!}$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "En un curso de 10 personas, ¿de cuántas formas se elige una comisión de 3? ¿Y un presidente, un secretario y un tesorero?",
         "steps": [
          "Comisión: no importa el orden, $\\binom{10}{3} = \\frac{10 \\cdot 9 \\cdot 8}{3 \\cdot 2 \\cdot 1} = 120$.",
          "Cargos: sí importa, $V_3^{10} = 10 \\cdot 9 \\cdot 8 = 720$."
         ],
         "answer": "$120$ comisiones y $720$ directivas"
        },
        {
         "t": "note",
         "text": "Cada combinación de 3 personas se puede ordenar de $3! = 6$ formas: por eso $720 = 120 \\cdot 6$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "$\\dbinom{6}{2} =$",
           "a": "$15$",
           "sol": "$\\frac{6 \\cdot 5}{2}$."
          },
          {
           "q": "¿De cuántas formas se eligen 2 delegados de un curso de 30?",
           "a": "$435$",
           "sol": "$\\binom{30}{2}$."
          },
          {
           "q": "En una carrera de 8 atletas, ¿de cuántas formas se reparten oro, plata y bronce?",
           "a": "$336$",
           "sol": "$8 \\cdot 7 \\cdot 6$."
          },
          {
           "q": "Una prueba tiene 7 preguntas y hay que responder 5. ¿De cuántas formas se eligen?",
           "a": "$21$",
           "sol": "$\\binom{7}{5} = \\binom{7}{2}$."
          },
          {
           "q": "De 5 mujeres y 4 hombres se forma un comité de 2 mujeres y 2 hombres. ¿De cuántas formas?",
           "a": "$60$",
           "sol": "$\\binom{5}{2} \\cdot \\binom{4}{2} = 10 \\cdot 6$."
          },
          {
           "q": "¿Cuántos apretones de mano hay si 12 personas se saludan todas entre sí una vez?",
           "a": "$66$",
           "sol": "Cada saludo es un par: $\\binom{12}{2}$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 10,
     "title": "Probabilidad condicional",
     "skills": [
      "Probabilidad condicional",
      "Probabilidad total",
      "Probabilidad"
     ],
     "sections": [
      {
       "id": "10.1",
       "title": "Probabilidad condicional",
       "blocks": [
        {
         "t": "def",
         "title": "Probabilidad condicional",
         "text": "La probabilidad de $A$ sabiendo que ocurrió $B$ es $P(A \\mid B) = \\dfrac{P(A \\cap B)}{P(B)}$. Saber que ocurrió $B$ reduce el espacio muestral a los casos de $B$."
        },
        {
         "t": "table",
         "head": [
          "",
          "Practica deporte",
          "No practica",
          "Total"
         ],
         "rows": [
          [
           "Tercero medio",
           "30",
           "20",
           "50"
          ],
          [
           "Cuarto medio",
           "15",
           "35",
           "50"
          ],
          [
           "Total",
           "45",
           "55",
           "100"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Con la tabla, se elige al azar a un estudiante que practica deporte. ¿Cuál es la probabilidad de que sea de tercero medio?",
         "steps": [
          "El espacio se reduce a los 45 que practican deporte.",
          "De ellos, 30 son de tercero: $\\frac{30}{45}$."
         ],
         "answer": "$\\dfrac{2}{3}$"
        },
        {
         "t": "def",
         "title": "Independencia",
         "text": "$A$ y $B$ son independientes si saber uno no cambia la probabilidad del otro: $P(A \\mid B) = P(A)$, o lo que es lo mismo, $P(A \\cap B) = P(A) \\cdot P(B)$."
        },
        {
         "t": "mistake",
         "wrong": "$P(\\text{tercero} \\mid \\text{deporte}) = P(\\text{deporte} \\mid \\text{tercero})$",
         "right": "$\\frac{30}{45} \\neq \\frac{30}{50}$",
         "why": "El orden importa: la condición define sobre qué total se divide."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con la tabla, ¿cuál es la probabilidad de practicar deporte sabiendo que el estudiante es de cuarto medio?",
           "a": "$\\dfrac{3}{10}$",
           "sol": "$\\frac{15}{50}$."
          },
          {
           "q": "Con la tabla, ¿son independientes «ser de tercero» y «practicar deporte»?",
           "a": "No.",
           "sol": "$P(\\text{deporte}) = 0{,}45$, pero $P(\\text{deporte} \\mid \\text{tercero}) = 0{,}6$."
          },
          {
           "q": "Se lanza un dado. ¿Cuál es la probabilidad de obtener 6 sabiendo que salió un número par?",
           "a": "$\\dfrac{1}{3}$",
           "sol": "Los pares son 2, 4 y 6."
          },
          {
           "q": "Si $P(A \\cap B) = 0{,}12$ y $P(B) = 0{,}4$, ¿cuánto vale $P(A \\mid B)$?",
           "a": "$0{,}3$",
           "sol": "$\\frac{0{,}12}{0{,}4}$."
          },
          {
           "q": "Se sacan dos cartas sin reponer de 5 rojas y 3 negras. ¿Cuál es la probabilidad de que la segunda sea roja si la primera fue roja?",
           "a": "$\\dfrac{4}{7}$",
           "sol": "Quedan 4 rojas de 7 cartas."
          }
         ]
        }
       ]
      },
      {
       "id": "10.2",
       "title": "Probabilidad total",
       "blocks": [
        {
         "t": "p",
         "text": "Cuando un resultado puede ocurrir por varios caminos, su probabilidad es la suma de las probabilidades de cada camino. Un diagrama de árbol ordena el cálculo: se multiplica a lo largo de cada rama y se suman las ramas que llevan al resultado."
        },
        {
         "t": "svg",
         "svg": "<svg viewBox=\"0 0 440 220\" role=\"img\" aria-label=\"Árbol: la máquina A hace 60 % de las piezas con 5 % de fallas y la B hace 40 % con 10 % de fallas\" xmlns=\"http://www.w3.org/2000/svg\" font-family=\"Georgia, serif\"><circle cx=\"30\" cy=\"110\" r=\"5\" fill=\"#1D3A9A\"/><line x1=\"30\" y1=\"110\" x2=\"170\" y2=\"55\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><line x1=\"30\" y1=\"110\" x2=\"170\" y2=\"165\" stroke=\"#1D3A9A\" stroke-width=\"1.4\"/><text x=\"95\" y=\"70\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,6</text><text x=\"95\" y=\"158\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,4</text><text x=\"184\" y=\"60\" font-size=\"15\" fill=\"#1D3A9A\" text-anchor=\"start\">A</text><text x=\"184\" y=\"170\" font-size=\"15\" fill=\"#1D3A9A\" text-anchor=\"start\">B</text><line x1=\"200\" y1=\"55\" x2=\"330\" y2=\"25\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"55\" x2=\"330\" y2=\"85\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"165\" x2=\"330\" y2=\"135\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><line x1=\"200\" y1=\"165\" x2=\"330\" y2=\"195\" stroke=\"#1D3A9A\" stroke-width=\"1.2\"/><text x=\"262\" y=\"30\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,05</text><text x=\"262\" y=\"84\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,95</text><text x=\"262\" y=\"140\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,10</text><text x=\"262\" y=\"196\" font-size=\"12\" fill=\"#1D3A9A\" text-anchor=\"middle\" font-style=\"italic\">0,90</text><text x=\"340\" y=\"30\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"start\">falla</text><text x=\"340\" y=\"90\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">buena</text><text x=\"340\" y=\"140\" font-size=\"13\" fill=\"#A8322A\" text-anchor=\"start\">falla</text><text x=\"340\" y=\"200\" font-size=\"13\" fill=\"#1D3A9A\" text-anchor=\"start\">buena</text></svg>",
         "caption": "Máquina A: 60 % de las piezas, 5 % fallan. Máquina B: 40 %, 10 % fallan."
        },
        {
         "t": "math",
         "lines": [
          "P(\\text{falla}) = 0{,}6 \\cdot 0{,}05 + 0{,}4 \\cdot 0{,}10 = 0{,}03 + 0{,}04 = 0{,}07"
         ]
        },
        {
         "t": "example",
         "statement": "Con el árbol, se elige una pieza y falla. ¿Cuál es la probabilidad de que venga de la máquina B?",
         "steps": [
          "Es una probabilidad condicional: $P(B \\mid \\text{falla}) = \\frac{P(B \\cap \\text{falla})}{P(\\text{falla})}$.",
          "$= \\frac{0{,}04}{0{,}07}$."
         ],
         "answer": "$\\dfrac{4}{7} \\approx 0{,}57$"
        },
        {
         "t": "note",
         "text": "Aunque B hace menos piezas, produce más de la mitad de las fallas, porque falla el doble."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Con el árbol, ¿cuál es la probabilidad de que una pieza sea buena?",
           "a": "$0{,}93$",
           "sol": "$1 - 0{,}07$, o $0{,}6 \\cdot 0{,}95 + 0{,}4 \\cdot 0{,}9$."
          },
          {
           "q": "Una urna se elige al azar: la 1 tiene 2 blancas y 3 negras; la 2, 4 blancas y 1 negra. ¿Cuál es la probabilidad de sacar blanca?",
           "a": "$\\dfrac{3}{5}$",
           "sol": "$\\frac{1}{2} \\cdot \\frac{2}{5} + \\frac{1}{2} \\cdot \\frac{4}{5}$."
          },
          {
           "q": "En el caso anterior, salió blanca. ¿Cuál es la probabilidad de que sea de la urna 2?",
           "a": "$\\dfrac{2}{3}$",
           "sol": "$\\frac{0{,}4}{0{,}6}$."
          },
          {
           "q": "El 30 % de un curso usa bus; de ellos, 20 % llega tarde. Del resto, 5 % llega tarde. ¿Qué porcentaje del curso llega tarde?",
           "a": "$9{,}5$ %",
           "sol": "$0{,}3 \\cdot 0{,}2 + 0{,}7 \\cdot 0{,}05$."
          },
          {
           "q": "Un test detecta una enfermedad en el 90 % de los enfermos y da falso positivo en el 10 % de los sanos. Si el 1 % de la población está enferma, ¿qué fracción de los positivos está realmente enferma?",
           "a": "$\\dfrac{1}{12} \\approx 8$ %",
           "sol": "$\\frac{0{,}01 \\cdot 0{,}9}{0{,}01 \\cdot 0{,}9 + 0{,}99 \\cdot 0{,}1} = \\frac{0{,}009}{0{,}108}$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 11,
     "title": "Modelo binomial",
     "skills": [
      "Modelo binomial"
     ],
     "sections": [
      {
       "id": "11.1",
       "title": "Experimentos repetidos",
       "blocks": [
        {
         "t": "p",
         "text": "Muchos experimentos se repiten varias veces en las mismas condiciones, con solo dos resultados posibles: éxito o fracaso (acertar o no, defectuoso o no). Si los intentos son independientes y la probabilidad de éxito $p$ no cambia, el número de éxitos sigue un <strong>modelo binomial</strong>."
        },
        {
         "t": "math",
         "lines": [
          "P(X = k) = \\dbinom{n}{k} \\, p^k \\, (1 - p)^{n - k}"
         ]
        },
        {
         "t": "list",
         "items": [
          "$n$: número de intentos; $k$: número de éxitos buscado.",
          "$\\binom{n}{k}$ cuenta en qué intentos pueden caer los éxitos.",
          "El valor esperado es $E(X) = n \\cdot p$."
         ]
        },
        {
         "t": "example",
         "statement": "Se lanza una moneda 4 veces. ¿Cuál es la probabilidad de obtener exactamente 3 caras?",
         "steps": [
          "$n = 4$, $k = 3$, $p = \\frac{1}{2}$.",
          "$\\binom{4}{3} \\left(\\frac{1}{2}\\right)^3 \\left(\\frac{1}{2}\\right)^1 = 4 \\cdot \\frac{1}{16}$."
         ],
         "answer": "$\\dfrac{1}{4}$"
        },
        {
         "t": "mistake",
         "wrong": "$P(X = 3) = \\left(\\frac{1}{2}\\right)^3$",
         "right": "Falta el factor $\\binom{4}{3}$ y el fracaso $\\left(\\frac{1}{2}\\right)^1$.",
         "why": "$\\left(\\frac{1}{2}\\right)^3$ sería la probabilidad de una secuencia específica de 3 lanzamientos."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Se lanza un dado 3 veces. ¿Cuál es la probabilidad de obtener exactamente un 6?",
           "a": "$\\dfrac{25}{72}$",
           "sol": "$3 \\cdot \\frac{1}{6} \\cdot \\left(\\frac{5}{6}\\right)^2$."
          },
          {
           "q": "Un jugador encesta el 70 % de sus tiros. En 2 tiros, ¿cuál es la probabilidad de encestar ambos?",
           "a": "$0{,}49$",
           "sol": "$0{,}7^2$."
          },
          {
           "q": "Se responden al azar 5 preguntas de 4 alternativas. ¿Cuántas se espera acertar?",
           "a": "$1{,}25$",
           "sol": "$E = 5 \\cdot \\frac{1}{4}$."
          },
          {
           "q": "Se lanza una moneda 5 veces. ¿Cuál es la probabilidad de no obtener ninguna cara?",
           "a": "$\\dfrac{1}{32}$",
           "sol": "$\\left(\\frac{1}{2}\\right)^5$."
          },
          {
           "q": "El 10 % de las ampolletas de una caja falla. Si se prueban 3, ¿cuál es la probabilidad de que falle al menos una?",
           "a": "$0{,}271$",
           "sol": "$1 - 0{,}9^3$."
          },
          {
           "q": "Se lanza una moneda 6 veces. ¿Cuál es la probabilidad de obtener exactamente 2 caras?",
           "a": "$\\dfrac{15}{64}$",
           "sol": "$\\binom{6}{2} \\left(\\frac{1}{2}\\right)^6$."
          }
         ]
        }
       ]
      }
     ]
    },
    {
     "n": 12,
     "title": "Medidas de dispersión",
     "skills": [
      "Medidas de dispersión"
     ],
     "sections": [
      {
       "id": "12.1",
       "title": "Rango, varianza y desviación estándar",
       "blocks": [
        {
         "t": "p",
         "text": "Dos cursos pueden tener el mismo promedio y comportarse muy distinto: en uno todos tienen notas parecidas y en el otro hay notas muy altas y muy bajas. Las medidas de dispersión miden qué tan separados están los datos."
        },
        {
         "t": "table",
         "head": [
          "Medida",
          "Cálculo"
         ],
         "rows": [
          [
           "Rango",
           "Dato mayor − dato menor"
          ],
          [
           "Varianza",
           "$\\sigma^2 = \\dfrac{\\sum (x_i - \\bar{x})^2}{n}$: promedio de los cuadrados de las distancias a la media"
          ],
          [
           "Desviación estándar",
           "$\\sigma = \\sqrt{\\sigma^2}$, en las mismas unidades que los datos"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Calcula la desviación estándar de 2, 4, 4, 4, 5, 5, 7 y 9.",
         "steps": [
          "Media: $\\frac{40}{8} = 5$.",
          "Distancias al cuadrado: $9, 1, 1, 1, 0, 0, 4, 16$, que suman 32.",
          "Varianza: $\\frac{32}{8} = 4$."
         ],
         "answer": "$\\sigma = 2$"
        },
        {
         "t": "mistake",
         "wrong": "La desviación estándar es el promedio de las distancias a la media.",
         "right": "Es la raíz del promedio de los <strong>cuadrados</strong> de esas distancias.",
         "why": "Si se promedian las distancias con signo, siempre da 0."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "¿Cuál es el rango de 12, 7, 19, 3 y 10?",
           "a": "$16$",
           "sol": "$19 - 3$."
          },
          {
           "q": "Calcula la varianza de 1, 3 y 5.",
           "a": "$\\dfrac{8}{3}$",
           "sol": "Media 3; $\\frac{4 + 0 + 4}{3}$."
          },
          {
           "q": "¿Cuál es la desviación estándar de 6, 6, 6 y 6?",
           "a": "$0$",
           "sol": "No hay dispersión."
          },
          {
           "q": "Calcula la desviación estándar de 2, 4, 6 y 8.",
           "a": "$\\sqrt{5}$",
           "sol": "Media 5; $\\frac{9 + 1 + 1 + 9}{4} = 5$."
          },
          {
           "q": "Dos cursos tienen promedio 5,5. El curso A tiene $\\sigma = 0{,}4$ y el B, $\\sigma = 1{,}2$. ¿Cuál es más homogéneo?",
           "a": "El A.",
           "sol": "Menor desviación: notas más cercanas al promedio."
          }
         ]
        }
       ]
      },
      {
       "id": "12.2",
       "title": "Transformar y comparar datos",
       "blocks": [
        {
         "t": "p",
         "text": "Si todos los datos cambian de la misma forma, la dispersión cambia de manera predecible."
        },
        {
         "t": "table",
         "head": [
          "Cambio en cada dato",
          "Media",
          "Desviación estándar",
          "Varianza"
         ],
         "rows": [
          [
           "Sumar una constante $c$",
           "Aumenta en $c$",
           "No cambia",
           "No cambia"
          ],
          [
           "Multiplicar por $k$",
           "Se multiplica por $k$",
           "Se multiplica por $|k|$",
           "Se multiplica por $k^2$"
          ]
         ]
        },
        {
         "t": "example",
         "statement": "Las notas de un curso tienen media 4,8 y $\\sigma = 0{,}9$. El profesor sube 0,5 a todos. ¿Qué pasa con la media y la desviación?",
         "steps": [
          "Sumar una constante desplaza todos los datos igual: la distancia entre ellos no cambia."
         ],
         "answer": "Media $5{,}3$ y $\\sigma = 0{,}9$"
        },
        {
         "t": "mistake",
         "wrong": "Si se duplican los datos, la varianza se duplica.",
         "right": "La varianza se multiplica por 4.",
         "why": "La varianza usa distancias al cuadrado: $(2d)^2 = 4d^2$."
        },
        {
         "t": "exercises",
         "items": [
          {
           "q": "Un conjunto tiene $\\sigma = 3$. Si a cada dato se le suma 10, ¿cuál es la nueva desviación?",
           "a": "$3$",
           "sol": "Sumar no cambia la dispersión."
          },
          {
           "q": "Un conjunto tiene varianza 4. Si cada dato se multiplica por 3, ¿cuál es la nueva varianza?",
           "a": "$36$",
           "sol": "$4 \\cdot 3^2$."
          },
          {
           "q": "Un conjunto tiene $\\sigma = 2$. Si cada dato se multiplica por $-5$, ¿cuál es la nueva desviación?",
           "a": "$10$",
           "sol": "$|-5| \\cdot 2$."
          },
          {
           "q": "Sueldos con media $\\$800.000$ y $\\sigma = \\$100.000$ suben 10 %. ¿Nueva media y desviación?",
           "a": "$\\$880.000$ y $\\$110.000$",
           "sol": "Multiplicar por $1{,}1$."
          },
          {
           "q": "¿Qué conjunto tiene mayor desviación: A = {4, 5, 6} o B = {1, 5, 9}?",
           "a": "B",
           "sol": "Misma media, pero B está más disperso."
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
