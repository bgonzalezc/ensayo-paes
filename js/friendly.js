"use strict";

/* ============================================================================
   LENGUAJE CLARO (para estudiantes, NNA)
   Cómo se muestran los datos al estudiante:
   · Frecuencias en vez de porcentajes: «aciertas 2 de cada 3» se entiende
     mejor que «66 %».
   · El nivel se muestra con su nombre y una barra, sin el número interno.
   · Cada pantalla dice qué hacer ahora, sin comparar con otros ni presionar.
   El panel del profesor sigue usando los números exactos.
   ============================================================================ */

// Fracciones fáciles de leer, de menor a mayor.
const FRIENDLY_FRACTIONS = [
  [1, 10], [1, 5], [1, 4], [1, 3], [2, 5], [1, 2], [3, 5], [2, 3], [3, 4], [4, 5], [9, 10]
];

// 66 → «2 de cada 3». null si no hay datos.
function friendlyRate(pct) {
  if (pct === null || pct === undefined || Number.isNaN(Number(pct))) return null;
  const p = Number(pct);
  if (p >= 97) return "casi todas";
  if (p < 5) return "casi ninguna";
  let best = FRIENDLY_FRACTIONS[0];
  FRIENDLY_FRACTIONS.forEach(f => {
    if (Math.abs(f[0] / f[1] * 100 - p) < Math.abs(best[0] / best[1] * 100 - p)) best = f;
  });
  return `${best[0]} de cada ${best[1]}`;
}

// Frase completa: «Aciertas 2 de cada 3».
function friendlyAccuracy(pct, empty = "Aún sin responder") {
  const r = friendlyRate(pct);
  if (!r) return empty;
  if (r === "casi todas") return "Aciertas casi todas";
  if (r === "casi ninguna") return "Todavía cuesta: sigue practicando";
  return `Aciertas ${r}`;
}

// Cuánto falta para el siguiente rango, en palabras.
function rankStepText(lv) {
  if (!lv || !lv.n) return "Practica este eje para ubicarte";
  if (typeof LEVEL_PROVISIONAL !== "undefined" && lv.n < LEVEL_PROVISIONAL) {
    const left = LEVEL_PROVISIONAL - lv.n;
    return `Te estamos ubicando: responde ${left} pregunta${left === 1 ? "" : "s"} más`;
  }
  const rk = rankFor(lv.r);
  if (!rk.next) return "¡Llegaste al rango más alto!";
  const p = rk.progress;
  if (p >= 0.8) return `Muy cerca de ${rk.next.name}`;
  if (p >= 0.45) return `A mitad de camino a ${rk.next.name}`;
  return `Rumbo a ${rk.next.name}`;
}

// «Has visto 36 de 85 preguntas».
function friendlySeen(seen, total) {
  if (!seen) return `${total} preguntas para practicar`;
  if (seen >= total) return `Ya viste las ${total} preguntas`;
  return `Has visto ${seen} de ${total} preguntas`;
}
