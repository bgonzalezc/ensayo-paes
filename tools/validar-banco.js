#!/usr/bin/env node
/* Valida los bancos de preguntas de todas las pruebas con datos.
   Uso: node tools/validar-banco.js          (todas las pruebas listas)
        node tools/validar-banco.js m1       (una prueba)            */
"use strict";
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const root = path.join(__dirname, "..");

// KaTeX es opcional: si está instalado (npm install --no-save katex@0.16.9),
// se revisa que cada fórmula se pueda dibujar.
let katex = null;
try { katex = require("katex"); } catch (_) {}

function formulaErrors(text) {
  if (!katex || typeof text !== "string") return [];
  const found = [];
  const parts = text.replace(/\\\$/g, "\u0000").split("$");
  for (let k = 1; k < parts.length - 1; k += 2) {
    const tex = parts[k].replace(/\u0000/g, "\\$");
    try {
      katex.renderToString(tex, { throwOnError: true, strict: "ignore" });
    } catch (err) {
      found.push(`$${tex}$ → ${String(err.message).replace(/^KaTeX parse error: /, "").slice(0, 80)}`);
    }
  }
  return found;
}

// Firma de una pregunta para detectar casi duplicados: los números del enunciado
// (al menos dos, sin repetir y ordenados) más el texto de la respuesta correcta.
function nearDuplicateKey(it) {
  if (!Array.isArray(it.opts) || !Number.isInteger(it.correct)) return null;
  const nums = (it.q.replace(/\\[a-zA-Z]+/g, " ").match(/\d+(?:[.,]\d+)*/g) || [])
    .map(n => n.replace(/\./g, "").replace(",", "."));
  const unique = [...new Set(nums)].sort();
  if (unique.length < 2) return null;
  const answer = String(it.opts[it.correct])
    .replace(/\\d?frac\{([^}]*)\}\{([^}]*)\}/g, "$1/$2")
    .replace(/[−–]/g, "-")
    .replace(/\s|\$|\\[a-z]+|[{}]/gi, "")
    .toLowerCase();
  return unique.join("|") + "=>" + answer;
}

function loadExams() {
  const ctx = {
    window: { location: { search: "" }, localStorage: { getItem: () => null, setItem() {} } },
    document: { readyState: "complete", createElement: () => ({}), head: { appendChild() {} } },
    URLSearchParams
  };
  vm.createContext(ctx);
  const code = fs.readFileSync(path.join(root, "js/exams.js"), "utf8") + "\nthis.__EXAMS = PAES_EXAMS;";
  vm.runInContext(code, ctx);
  return ctx.__EXAMS;
}

function validateExam(exam) {
  const errors = [];
  const warnings = [];
  const seenIds = new Set();
  const seenStems = new Map();
  const seenNear = new Map();
  const longCue = { total: 0, longest: 0 };
  const levels = new Set(["básica", "intermedia", "alta"]);
  const counts = {};

  // Un contexto por prueba: primero los archivos extra (p. ej., textos de Lectora).
  const ctx = { window: {} };
  vm.createContext(ctx);
  (exam.extraFiles || []).forEach(rel => {
    const extra = path.join(root, rel);
    if (!fs.existsSync(extra)) errors.push(`Falta el archivo ${rel}`);
    else vm.runInContext(fs.readFileSync(extra, "utf8"), ctx);
  });
  const passages = ctx.window.PAES_PASSAGES || {};

  exam.topics.forEach(topic => {
    const file = path.join(root, "data", exam.key, `${topic.key}.js`);
    if (!fs.existsSync(file)) {
      errors.push(`Falta el archivo ${path.relative(root, file)}`);
      return;
    }
    vm.runInContext(fs.readFileSync(file, "utf8"), ctx);
    const items = (ctx.window.PAES_DATA || {})[topic.key];
    if (!Array.isArray(items)) {
      errors.push(`${topic.key}: el archivo no define window.PAES_DATA.${topic.key}`);
      return;
    }
    counts[topic.key] = items.length;

    items.forEach((it, i) => {
      const where = `${topic.key}[${i}] ${it.id || "(sin id)"}`;
      if (!it.id) errors.push(`${where}: falta id`);
      else if (seenIds.has(it.id)) errors.push(`${where}: id duplicado`);
      seenIds.add(it.id);
      if (it.topic !== topic.key) errors.push(`${where}: topic "${it.topic}" debería ser "${topic.key}"`);
      if (!it.q || typeof it.q !== "string") errors.push(`${where}: enunciado vacío`);
      if (!Array.isArray(it.opts) || it.opts.length !== 4) errors.push(`${where}: debe tener 4 alternativas`);
      else if (new Set(it.opts).size !== 4) errors.push(`${where}: alternativas repetidas`);
      if (!Number.isInteger(it.correct) || it.correct < 0 || it.correct > 3) errors.push(`${where}: correct inválido`);
      if (!it.skill) errors.push(`${where}: falta skill`);
      if (!levels.has(it.level)) errors.push(`${where}: level inválido "${it.level}"`);
      if (!it.why) errors.push(`${where}: falta explicación (why)`);
      if (it.passage !== undefined && !passages[it.passage]) errors.push(`${where}: el texto "${it.passage}" no existe`);
      if (exam.groupBy === "passage" && !it.passage) errors.push(`${where}: falta el texto (passage)`);
      // Detecta texto normal atrapado entre dos $ (p. ej., dos precios "$1.200 ... $2.900"),
      // que KaTeX mostraría como fórmula. Escribe los precios así: $\\$1.200$.
      ["q", "why"].forEach(field => {
        if (typeof it[field] !== "string") return;
        const parts = it[field].replace(/\\\$/g, "").split("$");
        for (let k = 1; k < parts.length - 1; k += 2) { // solo pares cerrados
          const plain = parts[k].replace(/\\text\{[^}]*\}/g, "").replace(/\\[a-zA-Z]+/g, "");
          if (/[a-záéíóúñ]{3,}\s+[a-záéíóúñ]{3,}/i.test(plain)) {
            errors.push(`${where}: en "${field}" hay texto dentro de una fórmula ("$${parts[k].slice(0, 40)}…$"); revisa los precios con $`);
            break;
          }
        }
      });
      ["q", "why"].forEach(field => {
        formulaErrors(it[field]).forEach(msg => errors.push(`${where}: fórmula inválida en "${field}": ${msg}`));
      });
      if (typeof it.q === "string") {
        const stem = it.q.trim().toLowerCase();
        if (seenStems.has(stem)) warnings.push(`${where}: mismo enunciado que ${seenStems.get(stem)}`);
        else seenStems.set(stem, it.id);
        // Casi duplicadas: mismos números en el enunciado y misma respuesta correcta
        // (p. ej., la misma pregunta escrita con otras palabras).
        const key = nearDuplicateKey(it);
        if (key) {
          if (seenNear.has(key)) warnings.push(`${where}: parece casi igual a ${seenNear.get(key)} (mismos datos y misma respuesta)`);
          else seenNear.set(key, it.id);
        }
      }
    });

    // Pista de «la más larga»: si la correcta suele ser la alternativa más larga,
    // se puede adivinar sin saber. Se revisa en preguntas con alternativas de texto.
    items.forEach(it => {
      if (!Array.isArray(it.opts) || it.opts.length !== 4) return;
      const lens = it.opts.map(o => String(o).length);
      if (Math.max(...lens) < 25) return;
      longCue.total += 1;
      if (lens[it.correct] === Math.max(...lens)) longCue.longest += 1;
    });

    if (items.length < topic.simQuota) {
      warnings.push(`${topic.key}: ${items.length} preguntas, menos que las ${topic.simQuota} del ensayo`);
    }
  });

  if (longCue.total >= 10 && longCue.longest / longCue.total > 0.5) {
    warnings.push(`en ${longCue.longest} de ${longCue.total} preguntas de texto la correcta es la alternativa más larga (${Math.round(100 * longCue.longest / longCue.total)} %); conviene alargar distractores`);
  }

  if (exam.simTotal) {
    const sum = exam.topics.reduce((n, t) => n + t.simQuota, 0);
    if (sum !== exam.simTotal) errors.push(`las cuotas del ensayo suman ${sum}, pero deben sumar ${exam.simTotal}`);
  }

  return { errors, warnings, counts };
}

const exams = loadExams();
if (!katex) console.log("(KaTeX no instalado: se omite la revisión de fórmulas)");
const only = process.argv[2];
const targets = Object.values(exams).filter(e => (only ? e.key === only : e.ready));
if (!targets.length) {
  console.error(only ? `No existe la prueba "${only}".` : "No hay pruebas listas.");
  process.exit(1);
}

let failed = false;
targets.forEach(exam => {
  const { errors, warnings, counts } = validateExam(exam);
  const total = Object.values(counts).reduce((a, b) => a + b, 0);
  console.log(`\n${exam.name}: ${total} preguntas (${Object.entries(counts).map(([k, v]) => `${k} ${v}`).join(", ")})`);
  warnings.forEach(w => console.log(`  aviso: ${w}`));
  errors.forEach(e => console.log(`  ERROR: ${e}`));
  if (errors.length) failed = true;
  else console.log("  OK");
});
process.exit(failed ? 1 : 0);
