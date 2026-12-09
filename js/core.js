"use strict";

/* Constantes derivadas de la prueba activa (ver js/exams.js) */
const EXAM = ACTIVE_EXAM;
const TOPICS = EXAM.topics;
const QUESTION_BANK = TOPICS.flatMap(topic => window.PAES_DATA?.[topic.key] || []);
const OPTION_LETTERS = "ABCD";
const BASE_SEED = 272211;
const STORAGE_KEY_V2 = EXAM.storageKey || `paes-${EXAM.key}-stats-v2`;
const STORAGE_KEY_V1 = EXAM.legacyStorageKey || null;
const MAX_HISTORY_PER_BUCKET = 50;
const SIMULATION_SECONDS = EXAM.seconds;
const SIMULATION_TOTAL = TOPICS.reduce((sum, t) => sum + t.simQuota, 0);

const QUESTION_BY_ID = Object.create(null);
const QUESTIONS_BY_TOPIC = Object.create(null);

/* ============================================================================
   3. VALIDACIÓN AUTOMÁTICA DEL BANCO DE PREGUNTAS
   ============================================================================ */
function validateQuestionBank() {
  const seenIds = new Set();
  const validLevels = new Set(["básica", "intermedia", "alta"]);
  const validTopics = new Set(TOPICS.map(t => t.key));

  TOPICS.forEach(t => { QUESTIONS_BY_TOPIC[t.key] = []; });

  QUESTION_BANK.forEach((item, idx) => {
    if (!item.id || seenIds.has(item.id)) {
      throw new Error(`ID duplicado o faltante en índice ${idx}: ${item.id}`);
    }
    seenIds.add(item.id);

    if (!validTopics.has(item.topic)) {
      throw new Error(`Tema inválido en ${item.id}: ${item.topic}`);
    }
    if (!item.q || typeof item.q !== "string") {
      throw new Error(`Enunciado inválido en ${item.id}`);
    }
    if (!Array.isArray(item.opts) || item.opts.length !== 4 || new Set(item.opts).size !== 4) {
      throw new Error(`Alternativas inválidas o repetidas en ${item.id}`);
    }
    if (!Number.isInteger(item.correct) || item.correct < 0 || item.correct > 3) {
      throw new Error(`Índice correcto inválido en ${item.id}`);
    }
    if (!item.skill || !validLevels.has(item.level) || !item.why) {
      throw new Error(`Metadatos pedagógicos incompletos en ${item.id}`);
    }

    if (item.passage && !(window.PAES_PASSAGES && window.PAES_PASSAGES[item.passage])) {
      throw new Error(`Texto inexistente en ${item.id}: ${item.passage}`);
    }

    QUESTION_BY_ID[item.id] = item;
    QUESTIONS_BY_TOPIC[item.topic].push(item);
  });
}
validateQuestionBank();

/* ============================================================================
   4. UTILIDADES SEGURAS Y GENERADOR PSEUDOALEATORIO
   ============================================================================ */
function escapeHtml(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function seededRandom(seed) {
  let state = seed >>> 0;
  return function () {
    state += 0x6D2B79F5;
    let value = state;
    value = Math.imul(value ^ (value >>> 15), value | 1);
    value ^= value + Math.imul(value ^ (value >>> 7), value | 61);
    return ((value ^ (value >>> 14)) >>> 0) / 4294967296;
  };
}

function shuffled(values, randomFn) {
  const result = values.slice();
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(randomFn() * (i + 1));
    const temp = result[i];
    result[i] = result[j];
    result[j] = temp;
  }
  return result;
}

function hashString(str) {
  let h = 2166136261 >>> 0;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function formatTime(seconds) {
  const safe = Math.max(0, Math.floor(seconds));
  const minutes = Math.floor(safe / 60);
  const remaining = safe % 60;
  return (minutes < 10 ? "0" : "") + minutes + ":" + (remaining < 10 ? "0" : "") + remaining;
}

function estimatePaesScore(score, total, exam = EXAM) {
  if (!total) return 100;
  const scale = exam.scale;
  if (!scale) {
    // Sin tabla oficial: aproximación lineal 100–1.000.
    return Math.round(100 + (score / total) * 900);
  }
  const scored = scale.length - 1; // preguntas puntuables (60 en M1)
  const scaled = Math.max(0, Math.min(scored, Math.round((score / total) * scored)));
  return scale[scaled];
}

function renderMath(container) {
  if (!container || typeof window.renderMathInElement !== "function") return;
  try {
    window.renderMathInElement(container, {
      delimiters: [
        { left: "$$", right: "$$", display: true },
        { left: "$", right: "$", display: false }
      ],
      throwOnError: false
    });
  } catch (_) {}
}
