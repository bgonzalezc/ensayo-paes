"use strict";

const TOPICS = [
  { key: "numeros", name: "Números", color: "#b83920", simQuota: 17 },
  { key: "algebra", name: "Álgebra y funciones", color: "#245a78", simQuota: 16 },
  { key: "geometria", name: "Geometría", color: "#4a5a18", simQuota: 16 },
  { key: "probabilidad", name: "Probabilidad y estadística", color: "#9e6212", simQuota: 16 }
];
const QUESTION_BANK = TOPICS.flatMap(topic => window.PAES_DATA[topic.key] || []);
const OPTION_LETTERS = "ABCD";
const BASE_SEED = 272211;
const STORAGE_KEY_V2 = "visaq-studios-m1-stats-v2";
const STORAGE_KEY_V1 = "visaq-studios-m1-stats-v1";
const MAX_HISTORY_PER_BUCKET = 50;
const SIMULATION_SECONDS = 140 * 60;
const PAES_M1_SCALE_60 = [
  100,174,210,242,271,297,321,343,364,383,
  401,418,434,449,463,477,490,502,514,526,
  537,548,559,569,580,590,600,610,620,630,
  640,650,660,670,680,691,702,713,724,736,
  748,760,773,786,800,814,829,844,860,876,
  893,910,928,946,964,980,990,995,998,1000,1000
];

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

function estimatePaesScore(score, total) {
  if (!total) return 100;
  const scaled60 = Math.max(0, Math.min(60, Math.round((score / total) * 60)));
  return PAES_M1_SCALE_60[scaled60];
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

/* ============================================================================
   5. PERSISTENCIA VERSIONADA, MIGRACIÓN Y ESTADO EN CURSO
   ============================================================================ */
let storageWarning = "";

function createEmptyStore() {
  return {
    version: 2,
    history: {
      numeros: [],
      algebra: [],
      geometria: [],
      probabilidad: [],
      simulation: []
    },
    questionStats: {}, // { [id]: { attempts, wrong, lastWrongAt, streak } }
    activeQuizzes: {}, // { [topicKey]: sessionObj }
    activeSimulation: null,
    preferences: {
      instantFeedback: false,
      singleViewSim: false,
      lightBackdrop: false
    }
  };
}

function loadStore() {
  const base = createEmptyStore();
  try {
    const rawV2 = window.localStorage.getItem(STORAGE_KEY_V2);
    if (rawV2) {
      const parsed = JSON.parse(rawV2);
      if (parsed && typeof parsed === "object") {
        TOPICS.forEach(t => {
          const legacyKey = t.key === "probabilidad" ? "estadistica" : t.key;
          const savedHistory = parsed.history?.[t.key] || parsed.history?.[legacyKey];
          base.history[t.key] = Array.isArray(savedHistory)
            ? savedHistory.slice(-MAX_HISTORY_PER_BUCKET)
            : [];
        });
        base.history.simulation = Array.isArray(parsed.history?.simulation)
          ? parsed.history.simulation.slice(-MAX_HISTORY_PER_BUCKET)
          : [];
        base.questionStats = parsed.questionStats && typeof parsed.questionStats === "object" ? parsed.questionStats : {};
        base.activeQuizzes = parsed.activeQuizzes && typeof parsed.activeQuizzes === "object" ? parsed.activeQuizzes : {};
        if (!base.activeQuizzes.probabilidad && base.activeQuizzes.estadistica) {
          base.activeQuizzes.probabilidad = base.activeQuizzes.estadistica;
        }
        delete base.activeQuizzes.estadistica;
        Object.keys(base.activeQuizzes).forEach(key => {
          const quiz = base.activeQuizzes[key];
          if (key === "probabilidad") quiz.topicKey = key;
          (quiz.items || []).forEach(item => {
            if (item.topic === "estadistica") item.topic = "probabilidad";
          });
        });
        base.activeSimulation = parsed.activeSimulation || null;
        if (base.activeSimulation && Array.isArray(base.activeSimulation.items)) {
          base.activeSimulation.items.forEach(item => {
            if (item.topic === "estadistica") item.topic = "probabilidad";
          });
        }
        base.preferences = Object.assign(base.preferences, parsed.preferences || {});
        return base;
      }
    }

    // Migración automática desde v1
    const rawV1 = window.localStorage.getItem(STORAGE_KEY_V1);
    if (rawV1) {
      const parsedV1 = JSON.parse(rawV1);
      if (parsedV1 && typeof parsedV1 === "object") {
        TOPICS.forEach(t => {
          const legacyKey = t.key === "probabilidad" ? "estadistica" : t.key;
          const savedHistory = parsedV1[t.key] || parsedV1[legacyKey];
          base.history[t.key] = Array.isArray(savedHistory)
            ? savedHistory.slice(-MAX_HISTORY_PER_BUCKET)
            : [];
        });
        base.history.simulation = Array.isArray(parsedV1.simulation)
          ? parsedV1.simulation.slice(-MAX_HISTORY_PER_BUCKET)
          : [];
        saveStore(base);
      }
    }
    return base;
  } catch (err) {
    storageWarning = "No se pudo leer el historial guardado; el progreso se mantendrá mientras esta pestaña permanezca abierta.";
    return base;
  }
}

function saveStore(targetStore = appStore) {
  try {
    TOPICS.forEach(t => {
      if (targetStore.history[t.key].length > MAX_HISTORY_PER_BUCKET) {
        targetStore.history[t.key] = targetStore.history[t.key].slice(-MAX_HISTORY_PER_BUCKET);
      }
    });
    if (targetStore.history.simulation.length > MAX_HISTORY_PER_BUCKET) {
      targetStore.history.simulation = targetStore.history.simulation.slice(-MAX_HISTORY_PER_BUCKET);
    }
    window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(targetStore));
    storageWarning = "";
  } catch (err) {
    storageWarning = "El navegador bloqueó el guardado local (modo privado o almacenamiento lleno).";
  }
}

const appStore = loadStore();

/* ============================================================================
   6. MOTOR DE SESIONES, MEZCLA DE OPCIONES Y REPETICIÓN ESPACIADA
   ============================================================================ */
function buildSessionItem(question, seed) {
  const rng = seededRandom(seed ^ hashString(question.id));
  const order = shuffled([0, 1, 2, 3], rng);
  return {
    id: question.id,
    topic: question.topic,
    optionOrder: order,
    correctShuffled: order.indexOf(question.correct)
  };
}

function createTopicSession(topicIndex, options = {}) {
  const topic = TOPICS[topicIndex];
  const attempt = appStore.history[topic.key].length + 1;
  const pool = QUESTIONS_BY_TOPIC[topic.key];
  const rng = seededRandom(BASE_SEED + (topicIndex + 1) * 1000003 + attempt * 104729);

  let selectedQuestions = [];
  let isErrorDrill = false;

  if (options.onlyErrors) {
    const failedPool = pool
      .filter(q => (appStore.questionStats[q.id]?.wrong || 0) > 0)
      .sort((a, b) => {
        const sa = appStore.questionStats[a.id];
        const sb = appStore.questionStats[b.id];
        const daysA = sa.lastWrongAt ? (Date.now() - sa.lastWrongAt) / 86400000 : 0;
        const daysB = sb.lastWrongAt ? (Date.now() - sb.lastWrongAt) / 86400000 : 0;
        const priorityA = sa.wrong * 3 + Math.min(daysA, 14) - (sa.streak || 0) * 2;
        const priorityB = sb.wrong * 3 + Math.min(daysB, 14) - (sb.streak || 0) * 2;
        return priorityB - priorityA;
      });
    if (failedPool.length > 0) {
      selectedQuestions = failedPool.slice(0, 20);
      isErrorDrill = true;
    }
  }

  if (!selectedQuestions.length) {
    // Priorizar levemente preguntas nunca vistas o falladas mediante orden ponderado + shuffle
    const weighted = shuffled(pool, rng).sort((a, b) => {
      const sa = appStore.questionStats[a.id];
      const sb = appStore.questionStats[b.id];
      const scoreA = !sa ? 2 : (sa.wrong > 0 && (sa.streak || 0) === 0 ? 3 : 0);
      const scoreB = !sb ? 2 : (sb.wrong > 0 && (sb.streak || 0) === 0 ? 3 : 0);
      return scoreB - scoreA;
    });
    selectedQuestions = shuffled(weighted.slice(0, Math.min(20, pool.length)), rng);
  }

  const sessionSeed = BASE_SEED + attempt * 9973 + (isErrorDrill ? 555 : 0);
  const items = selectedQuestions.map(q => buildSessionItem(q, sessionSeed));

  return {
    mode: "topic",
    topicKey: topic.key,
    attempt,
    isErrorDrill,
    items,
    responses: {},
    checked: {},
    flagged: {},
    timeSpent: {},
    drawings: {},
    completed: false,
    currentCursor: 0
  };
}

function createSimulationSession() {
  const attempt = appStore.history.simulation.length + 1;
  const rng = seededRandom(BASE_SEED + 7919 + attempt * 104729);
  let rawItems = [];

  TOPICS.forEach(topic => {
    const pool = QUESTIONS_BY_TOPIC[topic.key];
    const safeQuota = Math.min(topic.simQuota, pool.length);
    const chosen = shuffled(pool, rng).slice(0, safeQuota);
    rawItems = rawItems.concat(chosen);
  });

  rawItems = shuffled(rawItems, rng);
  const sessionSeed = BASE_SEED + attempt * 13337;
  const items = rawItems.map(q => buildSessionItem(q, sessionSeed));
  const now = Date.now();

  return {
    mode: "simulation",
    attempt,
    items,
    responses: {},
    checked: {},
    flagged: {},
    timeSpent: {},
    drawings: {},
    completed: false,
    expired: false,
    startedAt: now,
    deadline: now + SIMULATION_SECONDS * 1000,
    currentCursor: 0
  };
}

function getOrCreateTopicSession(topicIndex) {
  const key = TOPICS[topicIndex].key;
  const existing = appStore.activeQuizzes[key];
  if (existing && Array.isArray(existing.items) && existing.items.length > 0 && existing.items.every(it => QUESTION_BY_ID[it.id])) {
    return existing;
  }
  const created = createTopicSession(topicIndex);
  appStore.activeQuizzes[key] = created;
  saveStore();
  return created;
}

function getOrCreateSimulationSession() {
  const existing = appStore.activeSimulation;
  if (existing && Array.isArray(existing.items) && existing.items.length > 0 && existing.items.every(it => QUESTION_BY_ID[it.id])) {
    return existing;
  }
  const created = createSimulationSession();
  appStore.activeSimulation = created;
  saveStore();
  return created;
}

function countAnswered(session) {
  return session.items.filter(it => session.responses[it.id] !== undefined).length;
}

function recordQuestionOutcome(questionId, isCorrect) {
  const prev = appStore.questionStats[questionId] || { attempts: 0, wrong: 0, lastWrongAt: null, streak: 0 };
  prev.attempts += 1;
  if (isCorrect) {
    prev.streak = (prev.streak || 0) + 1;
  } else {
    prev.wrong += 1;
    prev.lastWrongAt = Date.now();
    prev.streak = 0;
  }
  appStore.questionStats[questionId] = prev;
}

/* ============================================================================
   7. CRONÓMETRO DE SIMULACIÓN Y CONTROL DE TIEMPO POR PREGUNTA
   ============================================================================ */
let currentMode = "topic";
let activeTopicIndex = 0;
let focusedQuestionId = null;
let mainTicker = null;

function getCurrentSession() {
  return currentMode === "simulation"
    ? getOrCreateSimulationSession()
    : getOrCreateTopicSession(activeTopicIndex);
}

function startTimers() {
  if (mainTicker) clearInterval(mainTicker);
  mainTicker = setInterval(() => {
    const session = getCurrentSession();
    if (!session || session.completed) return;

    // Registrar tiempo activo en la pregunta enfocada si la pestaña está visible
    if (!document.hidden && focusedQuestionId) {
      session.timeSpent[focusedQuestionId] = (session.timeSpent[focusedQuestionId] || 0) + 1;
    }

    if (currentMode === "simulation") {
      updateSimulationClockDisplay();
    }
  }, 1000);
}

function updateSimulationClockDisplay() {
  const sim = appStore.activeSimulation;
  if (!sim || sim.completed) return;
  const remaining = Math.max(0, Math.ceil((sim.deadline - Date.now()) / 1000));
  const clockEl = document.getElementById("simulation-clock");
  if (clockEl) {
    clockEl.textContent = formatTime(remaining);
    if (remaining <= 300) clockEl.style.background = "#9e1f17";
  }
  if (remaining === 0) {
    finalizeSimulation(true);
  }
}

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && currentMode === "simulation") {
    updateSimulationClockDisplay();
  }
});

/* ============================================================================
   8. LIENZO VECTORIAL PEREZOSO (<details> + LÁPIZ, REGLA, BORRADOR, DESHACER)
   ============================================================================ */
const scratchControllers = new Map();

function buildScratchpadHtml(questionId, session) {
  const strokes = session.drawings[questionId] || [];
  const hasInk = strokes.length > 0;
  return `
    <details class="scratch-details" data-scratch-id="${escapeHtml(questionId)}"${hasInk ? " open" : ""}>
      <summary>
        <span>Espacio para rayar ${hasInk ? `(${strokes.length} trazos)` : "(abrir hoja de cálculo)"}</span>
        <span aria-hidden="true">▾</span>
      </summary>
      <div class="scratch-inner">
        <div class="scratch-bar">
          <span class="scratch-tools" role="toolbar" aria-label="Herramientas de dibujo">
            <button type="button" class="scratch-btn is-on" data-tool="pen" aria-pressed="true">Lápiz</button>
            <button type="button" class="scratch-btn" data-tool="line" aria-pressed="false">Regla</button>
            <button type="button" class="scratch-btn" data-tool="eraser" aria-pressed="false">Borrador</button>
            <button type="button" class="scratch-btn" data-tool="undo">Deshacer</button>
            <button type="button" class="scratch-btn" data-tool="clear">Limpiar</button>
          </span>
        </div>
        <div class="scratch-paper">
          <canvas class="scratch-canvas" aria-hidden="true"></canvas>
        </div>
      </div>
    </details>`;
}

function initScratchpad(detailsEl, session) {
  const qId = detailsEl.getAttribute("data-scratch-id");
  if (scratchControllers.has(qId)) return;

  const canvas = detailsEl.querySelector(".scratch-canvas");
  const ctx = canvas.getContext("2d");
  let currentTool = "pen";
  let isDrawing = false;
  let activeStroke = null;

  function redrawAll() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const strokes = session.drawings[qId] || [];
    const renderList = activeStroke ? strokes.concat([activeStroke]) : strokes;

    renderList.forEach(stroke => {
      if (!stroke.points || stroke.points.length === 0) return;
      ctx.save();
      if (stroke.tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = "source-over";
        ctx.strokeStyle = stroke.tool === "line" ? "#245a78" : "#241b13";
        ctx.lineWidth = 2.2;
      }
      ctx.beginPath();
      const p0 = stroke.points[0];
      ctx.moveTo(p0.x * w, p0.y * h);
      if (stroke.points.length === 1) {
        ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x * w, stroke.points[i].y * h);
        }
      }
      ctx.stroke();
      ctx.restore();
    });

    const summarySpan = detailsEl.querySelector("summary span:first-child");
    if (summarySpan) {
      summarySpan.textContent = strokes.length
        ? `Espacio para rayar (${strokes.length} trazos)`
        : "Espacio para rayar (abrir hoja de cálculo)";
    }
  }

  function normPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Number(((e.clientX - rect.left) / Math.max(1, rect.width)).toFixed(4)),
      y: Number(((e.clientY - rect.top) / Math.max(1, rect.height)).toFixed(4))
    };
  }

  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDrawing = true;
    const pt = normPoint(e);
    activeStroke = { tool: currentTool, points: [pt] };
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    redrawAll();
    e.preventDefault();
  });

  canvas.addEventListener("pointermove", e => {
    if (!isDrawing || !activeStroke) return;
    const pt = normPoint(e);
    if (activeStroke.tool === "line") {
      activeStroke.points = [activeStroke.points[0], pt];
    } else {
      activeStroke.points.push(pt);
    }
    redrawAll();
    e.preventDefault();
  });

  function finishStroke() {
    if (!isDrawing || !activeStroke) return;
    isDrawing = false;
    if (!session.drawings[qId]) session.drawings[qId] = [];
    session.drawings[qId].push(activeStroke);
    activeStroke = null;
    redrawAll();
    saveStore();
  }

  canvas.addEventListener("pointerup", finishStroke);
  canvas.addEventListener("pointercancel", finishStroke);

  detailsEl.querySelector(".scratch-tools").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const tool = btn.getAttribute("data-tool");
    if (tool === "clear") {
      delete session.drawings[qId];
      activeStroke = null;
      redrawAll();
      saveStore();
      return;
    }
    if (tool === "undo") {
      if (session.drawings[qId] && session.drawings[qId].length) {
        session.drawings[qId].pop();
        if (!session.drawings[qId].length) delete session.drawings[qId];
        redrawAll();
        saveStore();
      }
      return;
    }
    currentTool = tool;
    detailsEl.querySelectorAll("[data-tool]").forEach(b => {
      const t = b.getAttribute("data-tool");
      if (t === "pen" || t === "line" || t === "eraser") {
        const active = t === currentTool;
        b.classList.toggle("is-on", active);
        b.setAttribute("aria-pressed", String(active));
      }
    });
  });

  scratchControllers.set(qId, redrawAll);
  redrawAll();
}

function bindLazyScratchpads(container, session) {
  scratchControllers.clear();
  container.querySelectorAll(".scratch-details").forEach(detailsEl => {
    if (detailsEl.open) {
      initScratchpad(detailsEl, session);
    }
    detailsEl.addEventListener("toggle", () => {
      if (detailsEl.open) initScratchpad(detailsEl, session);
    });
  });
}

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    scratchControllers.forEach(redraw => redraw());
  }, 160);
});

/* ============================================================================
   9. RENDERIZADO UNIFICADO DE TARJETAS, MAPA, ESTADÍSTICAS Y GRÁFICO SVG
   ============================================================================ */
const mainContainer = document.getElementById("main-container");
const topicTablist = document.getElementById("topic-tablist");

function buildTrendChartSvg(records) {
  if (!records || records.length < 2) return "";
  const recent = records.slice(-12);
  const w = 320;
  const h = 76;
  const padX = 14;
  const padY = 12;
  const pts = recent.map((rec, i) => {
    const pct = rec.total ? (rec.score / rec.total) : 0;
    const x = padX + (i / (recent.length - 1)) * (w - padX * 2);
    const y = h - padY - pct * (h - padY * 2);
    return { x: x.toFixed(1), y: y.toFixed(1), pct: Math.round(pct * 100) };
  });
  const polyline = pts.map(p => `${p.x},${p.y}`).join(" ");
  const dots = pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="#b83920"><title>${p.pct}%</title></circle>`).join("");

  return `
    <div class="trend-chart">
      <span class="trend-chart-title">Evolución de aciertos (últimos ${recent.length} intentos)</span>
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="76" role="img" aria-label="Gráfico de evolución de puntajes">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="#9e8c68" stroke-width="1"/>
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="#9e8c68" stroke-width="1" stroke-dasharray="3 3"/>
        <polyline fill="none" stroke="#245a78" stroke-width="2.4" points="${polyline}"/>
        ${dots}
      </svg>
    </div>`;
}

function buildQuestionNavigatorHtml(session) {
  const total = session.items.length;
  const flaggedCount = Object.keys(session.flagged).filter(k => session.flagged[k]).length;
  const cells = session.items.map((item, idx) => {
    const isAnswered = session.responses[item.id] !== undefined;
    const isFlagged = Boolean(session.flagged[item.id]);
    const isChecked = session.completed || Boolean(session.checked[item.id]);
    const isRight = session.responses[item.id] === item.correctShuffled;
    const isCurrent = appStore.preferences.singleViewSim && session.currentCursor === idx;

    let cls = "map-cell";
    if (isChecked && isAnswered) cls += isRight ? " is-correct" : " is-wrong";
    else if (isAnswered) cls += " is-answered";
    if (isFlagged) cls += " is-flagged";
    if (isCurrent) cls += " is-current";

    return `<button type="button" class="${cls}" data-nav-index="${idx}" title="Ir a pregunta ${idx + 1}${isFlagged ? " (marcada)" : ""}">${("0" + (idx + 1)).slice(-2)}</button>`;
  }).join("");

  return `
    <details class="question-map-box" open>
      <summary class="question-map-summary">
        <span>Mapa de preguntas (${countAnswered(session)}/${total} respondidas · ${flaggedCount} marcadas)</span>
        <span class="map-legend">
          <span><i class="legend-dot"></i>Pendiente</span>
          <span><i class="legend-dot is-done"></i>Respondida</span>
          <span><i class="legend-dot is-flag"></i>Duda</span>
        </span>
      </summary>
      <div class="question-map-grid" role="navigation" aria-label="Navegación rápida de preguntas">
        ${cells}
      </div>
    </details>`;
}

function buildQuestionCardHtml(item, displayIndex, session, allowInstantCheck) {
  const qData = QUESTION_BY_ID[item.id];
  const response = session.responses[item.id];
  const isReviewed = session.completed || Boolean(session.checked[item.id]);
  const isRight = response === item.correctShuffled;
  const isFlagged = Boolean(session.flagged[item.id]);

  const optionsHtml = item.optionOrder.map((origIdx, shownIdx) => {
    let optClass = "option";
    if (isReviewed && shownIdx === item.correctShuffled) optClass += " is-correct";
    if (isReviewed && response === shownIdx && !isRight) optClass += " is-wrong";
    return `
      <label class="${optClass}">
        <input type="radio" name="q-${escapeHtml(item.id)}" data-qid="${escapeHtml(item.id)}" value="${shownIdx}"${response === shownIdx ? " checked" : ""}${isReviewed ? " disabled" : ""}>
        <span><span class="option-letter">${OPTION_LETTERS[shownIdx]})</span>${escapeHtml(qData.opts[origIdx])}</span>
      </label>`;
  }).join("");

  let noteHtml = "";
  if (isReviewed) {
    const correctText = qData.opts[item.optionOrder[item.correctShuffled]];
    const prefix = isRight
      ? "¡Correcto! "
      : `Respuesta correcta: ${OPTION_LETTERS[item.correctShuffled]}) ${escapeHtml(correctText)}. `;
    noteHtml = `<p class="answer-note${isRight ? "" : " is-wrong"}">${prefix}${qData.why}</p>`;
  }

  const checkBtnHtml = allowInstantCheck && !isReviewed
    ? `<button type="button" class="check-btn" data-check-qid="${escapeHtml(item.id)}">Comprobar</button>`
    : "";

  const diagramHtml = qData.svg ? `<div class="question-diagram">${qData.svg}</div>` : "";

  return `
    <article class="question-card${isReviewed ? " is-reviewed" : ""}" id="card-${escapeHtml(item.id)}" data-qid="${escapeHtml(item.id)}" data-step="${displayIndex + 1}">
      <div class="question-top">
        <h3>
          <span class="question-number">${("0" + (displayIndex + 1)).slice(-2)}</span>
          <span>${qData.q}</span>
        </h3>
        <div class="card-actions">
          ${checkBtnHtml}
          <button type="button" class="flag-btn" data-flag-qid="${escapeHtml(item.id)}" aria-pressed="${isFlagged}">${isFlagged ? "⚑ Marcada" : "⚑ Marcar duda"}</button>
        </div>
      </div>
      <p class="question-meta">Habilidad: ${escapeHtml(qData.skill)} · Dificultad ${escapeHtml(qData.level)}</p>
      ${diagramHtml}
      ${optionsHtml}
      ${noteHtml}
      ${buildScratchpadHtml(item.id, session)}
    </article>`;
}

function renderTopicView(topicIndex) {
  const topic = TOPICS[topicIndex];
  const session = getOrCreateTopicSession(topicIndex);
  const attempts = appStore.history[topic.key];
  const pool = QUESTIONS_BY_TOPIC[topic.key];

  // Calcular habilidades débiles y errores históricos del eje
  const skillSummary = {};
  attempts.forEach(rec => {
    Object.keys(rec.skills || {}).forEach(sk => {
      const cur = skillSummary[sk] || (skillSummary[sk] = { seen: 0, wrong: 0 });
      cur.seen += rec.skills[sk].seen;
      cur.wrong += rec.skills[sk].wrong;
    });
  });
  const weakSkills = Object.keys(skillSummary)
    .filter(sk => skillSummary[sk].wrong > 0)
    .sort((a, b) => (skillSummary[b].wrong / skillSummary[b].seen) - (skillSummary[a].wrong / skillSummary[a].seen));

  const failedQuestionsCount = pool.filter(q => (appStore.questionStats[q.id]?.wrong || 0) > 0).length;

  let historyHtml = '<p class="empty-stat">Todavía no hay intentos guardados en este archivador.</p>';
  if (attempts.length) {
    historyHtml = '<ul class="attempt-list">' + attempts.slice(-4).reverse().map((rec, i) => {
      const num = attempts.length - i;
      const pct = Math.round((rec.score / rec.total) * 100);
      return `<li><span>Intento ${num} · ${new Date(rec.date).toLocaleDateString("es-CL")}</span><strong>${rec.score}/${rec.total} (${pct}%)</strong></li>`;
    }).join("") + "</ul>" + buildTrendChartSvg(attempts);
  }

  let reinforceHtml = '<p class="empty-stat">Completa un intento para detectar habilidades a reforzar.</p>';
  if (attempts.length && !weakSkills.length) {
    reinforceHtml = '<p class="empty-stat">¡Excelente! Sin habilidades con errores registrados.</p>';
  } else if (weakSkills.length) {
    reinforceHtml = '<ul class="reinforce-list">' + weakSkills.slice(0, 3).map(sk => {
      const it = skillSummary[sk];
      return `<li><strong>${escapeHtml(sk)}</strong> · ${it.wrong} de ${it.seen} por practicar</li>`;
    }).join("") + "</ul>";
  }

  // Agrupar las fichas de la sesión por habilidad
  const groups = [];
  const groupMap = Object.create(null);
  session.items.forEach((item, idx) => {
    const sk = QUESTION_BY_ID[item.id].skill;
    if (!groupMap[sk]) {
      groupMap[sk] = [];
      groups.push({ name: sk, entries: groupMap[sk] });
    }
    groupMap[sk].push({ item, idx });
  });

  const totalQ = session.items.length;
  const answered = countAnswered(session);
  const latestRecord = attempts[attempts.length - 1];

  let resultBanner = "";
  if (session.completed && latestRecord) {
    const avgSec = Math.round((latestRecord.elapsed || 0) / Math.max(1, totalQ));
    resultBanner = `
      <section class="result-card" role="status" aria-live="polite">
        <div>
          <h3>Revisión del intento ${session.attempt}${session.isErrorDrill ? " (Repaso de errores)" : ""}</h3>
          <p>Tiempo promedio por ficha: <strong>${avgSec} s</strong>. Revisa las explicaciones marcadas en rojo.</p>
        </div>
        <strong class="score-stamp">${latestRecord.score}/${totalQ}</strong>
        <button class="new-attempt" type="button" id="btn-new-attempt">Nuevo intento</button>
      </section>`;
  }

  let foldersHtml = "";
  groups.forEach((group, gIdx) => {
    const folderColor = TOPICS[(topicIndex + gIdx) % TOPICS.length].color;
    foldersHtml += `
      <section class="file-folder" id="folder-${topicIndex}-${gIdx}" style="--folder-color:${folderColor}">
        <h3 class="file-heading"><span>${escapeHtml(group.name)}</span><span>${group.entries.length} FICHAS</span></h3>
        ${group.entries.map(e => buildQuestionCardHtml(e.item, e.idx, session, true)).join("")}
      </section>`;
  });

  mainContainer.innerHTML = `
    <section class="archive-board" style="--folder-color:${topic.color}">
      <div class="archive-heading">
        <div>
          <h2>${escapeHtml(topic.name)}</h2>
          <p>${pool.length} fichas en banco · ${totalQ} preguntas en esta sesión${session.isErrorDrill ? " · Modo repaso espaciado" : ""}</p>
        </div>
        <span class="archive-stamp">Archivo 0${topicIndex + 1}</span>
      </div>

      <section class="stats-panel" aria-label="Estadísticas de ${escapeHtml(topic.name)}">
        <div>
          <h3>Historial de intentos</h3>
          ${historyHtml}
          <div class="stats-actions">
            <button type="button" class="action-btn" id="btn-export-json">Exportar JSON</button>
            <button type="button" class="action-btn" id="btn-import-json">Importar JSON</button>
            <input type="file" id="input-import-file" accept="application/json" class="sr-only">
          </div>
        </div>
        <div>
          <h3>Para reforzar</h3>
          ${reinforceHtml}
          <div class="stats-actions">
            <button type="button" class="action-btn is-accent" id="btn-practice-errors" ${failedQuestionsCount === 0 ? "disabled" : ""}>
              Practicar mis errores (${failedQuestionsCount})
            </button>
          </div>
        </div>
      </section>

      ${storageWarning ? `<p class="storage-warning" role="status">${escapeHtml(storageWarning)}</p>` : ""}

      <div class="session-toolbar">
        <div class="quiz-meta">
          <span>Intento ${session.attempt}</span>
          <span>Alternativas aleatorizadas</span>
        </div>
        <div class="session-controls">
          <button type="button" class="action-btn ${appStore.preferences.instantFeedback ? "is-active" : ""}" id="btn-toggle-instant" aria-pressed="${appStore.preferences.instantFeedback}">
            ${appStore.preferences.instantFeedback ? "✓ Corrección al elegir" : "Corrección al elegir: No"}
          </button>
        </div>
      </div>

      <div class="answer-progress">
        <div class="answer-progress-label">
          <span id="answer-count">${answered} de ${totalQ} respondidas</span>
          <span>Progreso del intento</span>
        </div>
        <div class="answer-track" role="progressbar" aria-label="Preguntas respondidas" aria-valuemin="0" aria-valuemax="${totalQ}" aria-valuenow="${answered}">
          <div class="answer-fill" id="answer-fill" style="width:${(answered / totalQ) * 100}%"></div>
        </div>
      </div>

      ${buildQuestionNavigatorHtml(session)}

      <nav class="folder-index" aria-label="Secciones de este archivador">
        ${groups.map((g, i) => `<a class="folder-link" href="#folder-${topicIndex}-${i}">${escapeHtml(g.name)}</a>`).join("")}
      </nav>

      <form id="quiz-form" novalidate>
        ${resultBanner}
        ${foldersHtml}
        ${!session.completed ? `
          <div class="submit-wrap">
            <button class="submit-button" type="submit">Revisar las ${totalQ} respuestas</button>
            <p class="form-message" id="form-message" role="status" aria-live="polite"></p>
          </div>` : ""}
      </form>
    </section>`;

  bindCommonInteractions(session, "topic");
  renderMath(mainContainer);
}

function renderSimulationView() {
  const sim = getOrCreateSimulationSession();
  const totalQ = sim.items.length;
  const answered = countAnswered(sim);
  const singleMode = appStore.preferences.singleViewSim && !sim.completed;

  let historyBlock = "";
  if (!sim.completed && appStore.history.simulation.length) {
    const prev = appStore.history.simulation.slice(-4).reverse();
    historyBlock = `
      <section class="stats-panel">
        <div>
          <h3>Historial de simulaciones</h3>
          <ul class="attempt-list">
            ${prev.map((rec, i) => {
              const idxNum = appStore.history.simulation.length - i;
              const paesEst = estimatePaesScore(rec.score, rec.total);
              const breakdown = TOPICS.map((t, k) => {
                const r = rec.byTopic?.[k];
                return `${t.name}: ${r ? `${r.score}/${r.total}` : "—"}`;
              }).join(" · ");
              return `<li><span>Intento ${idxNum} · ${new Date(rec.date).toLocaleDateString("es-CL")}</span><strong>${rec.score}/${rec.total} (~${paesEst} pts) · ${formatTime(rec.elapsed)}</strong><span class="attempt-breakdown">${breakdown}</span></li>`;
            }).join("")}
          </ul>
          ${buildTrendChartSvg(appStore.history.simulation)}
        </div>
        <div>
          <h3>Diagnóstico</h3>
          <p class="empty-stat">Al finalizar verás tu puntaje PAES estimado, aciertos por eje y tiempo promedio por pregunta.</p>
          <div class="stats-actions">
            <button type="button" class="action-btn" id="btn-export-json">Exportar JSON</button>
            <button type="button" class="action-btn" id="btn-import-json">Importar JSON</button>
            <input type="file" id="input-import-file" accept="application/json" class="sr-only">
          </div>
        </div>
      </section>`;
  }

  let resultBanner = "";
  if (sim.completed) {
    const lastRec = appStore.history.simulation[appStore.history.simulation.length - 1];
    const paesEst = estimatePaesScore(lastRec.score, lastRec.total);
    const avgSeconds = Math.round((lastRec.elapsed || 0) / Math.max(1, totalQ));
    const axisBreakdown = TOPICS.map((t, k) => {
      const errs = Object.keys(lastRec.skills[k] || {}).filter(sk => lastRec.skills[k][sk].wrong > 0);
      return `<div><strong>${escapeHtml(t.name)}: ${lastRec.byTopic[k].score}/${lastRec.byTopic[k].total}</strong><br>${errs.length ? "Reforzar: " + errs.map(sk => `${escapeHtml(sk)} (${lastRec.skills[k][sk].wrong}/${lastRec.skills[k][sk].seen})`).join(", ") : "Sin errores en este eje"}</div>`;
    }).join("");

    resultBanner = `
      <section class="result-card" role="status" aria-live="polite">
        <div>
          <h3>${sim.expired ? "Tiempo terminado" : "Revisión de la simulación"}</h3>
          <p>Cada ficha incluye su explicación paso a paso.</p>
          <div class="simulation-result">
            <div class="paes-badge">
              <strong>Puntaje estimado PAES M1: ~${paesEst} puntos</strong> (${lastRec.score}/${lastRec.total} correctas · ${avgSeconds} s/pregunta)
              <small>Estimación referencial en escala 100–1.000 proporcional a las 60 preguntas puntuables DEMRE.</small>
            </div>
            ${axisBreakdown}
          </div>
        </div>
        <button class="new-attempt" type="button" id="btn-new-simulation">Nueva simulación</button>
      </section>`;
  }

  // Renderizado de preguntas (vista paginada una a una o lista agrupada por eje)
  let bodyHtml = "";
  if (singleMode) {
    const cursor = Math.max(0, Math.min(totalQ - 1, sim.currentCursor || 0));
    sim.currentCursor = cursor;
    const item = sim.items[cursor];
    const topicObj = TOPICS.find(t => t.key === item.topic);
    bodyHtml = `
      <div class="pager-bar">
        <button type="button" class="action-btn" id="btn-prev-q" ${cursor === 0 ? "disabled" : ""}>← Anterior</button>
        <span class="pager-info">Ficha ${cursor + 1} de ${totalQ} · ${escapeHtml(topicObj.name)}</span>
        <button type="button" class="action-btn" id="btn-next-q" ${cursor === totalQ - 1 ? "disabled" : ""}>Siguiente →</button>
      </div>
      <section class="file-folder" style="--folder-color:${topicObj.color}">
        <h3 class="file-heading"><span>${escapeHtml(topicObj.name)}</span><span>FICHA ${cursor + 1}/${totalQ}</span></h3>
        ${buildQuestionCardHtml(item, cursor, sim, false)}
      </section>`;
  } else {
    TOPICS.forEach((topic, tIdx) => {
      const entries = [];
      sim.items.forEach((it, idx) => {
        if (it.topic === topic.key) entries.push({ item: it, idx });
      });
      if (!entries.length) return;
      bodyHtml += `
        <section class="file-folder" id="sim-folder-${tIdx}" style="--folder-color:${topic.color}">
          <h3 class="file-heading"><span>${escapeHtml(topic.name)}</span><span>${entries.length} PREGUNTAS</span></h3>
          ${entries.map(e => buildQuestionCardHtml(e.item, e.idx, sim, false)).join("")}
        </section>`;
    });
  }

  mainContainer.innerHTML = `
    <section class="archive-board" style="--folder-color:#544070">
      <div class="archive-heading">
        <div>
          <h2>Simulación PAES M1</h2>
          <p>${totalQ} preguntas · cuatro ejes · sesión autoguardada</p>
        </div>
        <span class="archive-stamp">Modo examen</span>
      </div>

      <div class="simulation-intro">
        <p><strong>Ensayo de práctica:</strong> ${totalQ} preguntas de selección única con 4 alternativas y 140 minutos. El puntaje estimado se presenta en una escala referencial.</p>
        <p><a href="https://demre.cl/publicaciones/pdf/2027-26-03-19-temario-paes-regular-m1.pdf" target="_blank" rel="noopener noreferrer">Consultar temario oficial DEMRE</a></p>
        ${!sim.completed ? `<span class="simulation-timer" id="simulation-clock" role="timer" aria-live="off">${formatTime(Math.max(0, Math.ceil((sim.deadline - Date.now()) / 1000)))}</span>` : ""}
      </div>

      ${storageWarning ? `<p class="storage-warning" role="status">${escapeHtml(storageWarning)}</p>` : ""}

      <div class="session-toolbar">
        <div class="quiz-meta">
          <span>Simulación ${sim.attempt}</span>
          <span>Cronómetro sincronizado</span>
        </div>
        ${!sim.completed ? `
          <div class="session-controls">
            <button type="button" class="action-btn ${singleMode ? "is-active" : ""}" id="btn-toggle-single">
              ${singleMode ? "Vista: Una a una" : "Vista: Lista completa"}
            </button>
          </div>` : ""}
      </div>

      <div class="answer-progress">
        <div class="answer-progress-label">
          <span id="answer-count">${answered} de ${totalQ} respondidas</span>
          <span>Progreso del ensayo</span>
        </div>
        <div class="answer-track" role="progressbar" aria-label="Preguntas respondidas" aria-valuemin="0" aria-valuemax="${totalQ}" aria-valuenow="${answered}">
          <div class="answer-fill" id="answer-fill" style="width:${(answered / totalQ) * 100}%"></div>
        </div>
      </div>

      ${buildQuestionNavigatorHtml(sim)}
      ${historyBlock}

      <form id="quiz-form" novalidate>
        ${resultBanner}
        ${bodyHtml}
        ${!sim.completed ? `
          <div class="submit-wrap">
            <button class="submit-button" type="submit">Finalizar simulación</button>
            <p class="form-message" id="form-message" role="status" aria-live="polite"></p>
          </div>` : ""}
      </form>
    </section>`;

  bindCommonInteractions(sim, "simulation");
  renderMath(mainContainer);
}

/* ============================================================================
   10. CORRECCIÓN SIN DESTRUIR EL DOM Y EVENTOS DE INTERACCIÓN
   ============================================================================ */
function gradeSingleCardInPlace(cardEl, item, session) {
  const qData = QUESTION_BY_ID[item.id];
  const response = session.responses[item.id];
  const isRight = response === item.correctShuffled;

  cardEl.classList.add("is-reviewed");
  const checkBtn = cardEl.querySelector(".check-btn");
  if (checkBtn) checkBtn.remove();

  cardEl.querySelectorAll("label.option").forEach((labelEl, idx) => {
    const input = labelEl.querySelector("input");
    if (input) input.disabled = true;
    if (idx === item.correctShuffled) labelEl.classList.add("is-correct");
    if (response === idx && !isRight) labelEl.classList.add("is-wrong");
  });

  if (!cardEl.querySelector(".answer-note")) {
    const correctText = qData.opts[item.optionOrder[item.correctShuffled]];
    const prefix = isRight
      ? "¡Correcto! "
      : `Respuesta correcta: ${OPTION_LETTERS[item.correctShuffled]}) ${escapeHtml(correctText)}. `;
    const note = document.createElement("p");
    note.className = "answer-note" + (isRight ? "" : " is-wrong");
    note.innerHTML = prefix + qData.why;
    const scratch = cardEl.querySelector(".scratch-details");
    cardEl.insertBefore(note, scratch);
    renderMath(note);
  }
}

function finalizeTopicSession(session) {
  let score = 0;
  let totalElapsed = 0;
  const skillResults = {};

  session.items.forEach(item => {
    const qData = QUESTION_BY_ID[item.id];
    const bucket = skillResults[qData.skill] || (skillResults[qData.skill] = { seen: 0, wrong: 0 });
    bucket.seen += 1;
    totalElapsed += session.timeSpent[item.id] || 0;

    const isRight = session.responses[item.id] === item.correctShuffled;
    recordQuestionOutcome(item.id, isRight);
    if (isRight) score += 1;
    else bucket.wrong += 1;
  });

  appStore.history[session.topicKey].push({
    date: new Date().toISOString(),
    score,
    total: session.items.length,
    elapsed: totalElapsed,
    skills: skillResults
  });

  session.completed = true;
  session.score = score;
  saveStore();
  renderTopicView(activeTopicIndex);
  const res = mainContainer.querySelector(".result-card");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "center" });
}

function finalizeSimulation(expired) {
  const sim = appStore.activeSimulation;
  if (!sim || sim.completed) return;

  const byTopic = {};
  const skills = {};
  let score = 0;
  const elapsed = Math.min(SIMULATION_SECONDS, Math.floor((Date.now() - sim.startedAt) / 1000));

  TOPICS.forEach((_, k) => {
    byTopic[k] = { score: 0, total: 0 };
    skills[k] = {};
  });

  sim.items.forEach(item => {
    const qData = QUESTION_BY_ID[item.id];
    const tIdx = TOPICS.findIndex(t => t.key === item.topic);
    byTopic[tIdx].total += 1;

    const bucket = skills[tIdx][qData.skill] || (skills[tIdx][qData.skill] = { seen: 0, wrong: 0 });
    bucket.seen += 1;

    const isRight = sim.responses[item.id] === item.correctShuffled;
    recordQuestionOutcome(item.id, isRight);
    if (isRight) {
      byTopic[tIdx].score += 1;
      score += 1;
    } else {
      bucket.wrong += 1;
    }
  });

  sim.completed = true;
  sim.expired = Boolean(expired);
  sim.score = score;
  sim.elapsed = elapsed;

  appStore.history.simulation.push({
    date: new Date().toISOString(),
    score,
    total: sim.items.length,
    elapsed,
    byTopic,
    skills
  });

  saveStore();
  renderSimulationView();
  window.scrollTo(0, 0);
}

function bindCommonInteractions(session, mode) {
  bindLazyScratchpads(mainContainer, session);
  const totalQ = session.items.length;

  function refreshProgressAndMap() {
    const answered = countAnswered(session);
    const countEl = document.getElementById("answer-count");
    const fillEl = document.getElementById("answer-fill");
    const trackEl = mainContainer.querySelector(".answer-track");
    if (countEl) countEl.textContent = `${answered} de ${totalQ} respondidas`;
    if (fillEl) fillEl.style.width = `${(answered / totalQ) * 100}%`;
    if (trackEl) trackEl.setAttribute("aria-valuenow", String(answered));

    const flaggedCount = Object.keys(session.flagged).filter(k => session.flagged[k]).length;
    const summarySpan = mainContainer.querySelector(".question-map-summary span:first-child");
    if (summarySpan) {
      summarySpan.textContent = `Mapa de preguntas (${answered}/${totalQ} respondidas · ${flaggedCount} marcadas)`;
    }

    mainContainer.querySelectorAll(".map-cell").forEach((cell, idx) => {
      const it = session.items[idx];
      const isAns = session.responses[it.id] !== undefined;
      const isFlg = Boolean(session.flagged[it.id]);
      const isChk = session.completed || Boolean(session.checked[it.id]);
      const isOk = session.responses[it.id] === it.correctShuffled;

      cell.classList.toggle("is-answered", isAns && !isChk);
      cell.classList.toggle("is-flagged", isFlg);
      cell.classList.toggle("is-correct", isChk && isAns && isOk);
      cell.classList.toggle("is-wrong", isChk && isAns && !isOk);
    });
  }

  // Cambio de respuesta
  const form = document.getElementById("quiz-form");
  if (form && !session.completed) {
    form.addEventListener("change", e => {
      const input = e.target;
      if (!input || !input.hasAttribute("data-qid")) return;
      const qId = input.getAttribute("data-qid");
      focusedQuestionId = qId;
      session.responses[qId] = Number(input.value);

      if (mode === "topic" && appStore.preferences.instantFeedback) {
        session.checked[qId] = true;
        const item = session.items.find(it => it.id === qId);
        const cardEl = document.getElementById("card-" + qId);
        if (item && cardEl) gradeSingleCardInPlace(cardEl, item, session);
      }

      const msgEl = document.getElementById("form-message");
      if (msgEl) msgEl.textContent = "";
      refreshProgressAndMap();
      saveStore();
    });

    // Botones de marcar duda y comprobar individualmente
    form.addEventListener("click", e => {
      const flagBtn = e.target.closest("[data-flag-qid]");
      if (flagBtn) {
        const qId = flagBtn.getAttribute("data-flag-qid");
        session.flagged[qId] = !session.flagged[qId];
        flagBtn.setAttribute("aria-pressed", String(Boolean(session.flagged[qId])));
        flagBtn.textContent = session.flagged[qId] ? "⚑ Marcada" : "⚑ Marcar duda";
        refreshProgressAndMap();
        saveStore();
        return;
      }

      const checkBtn = e.target.closest("[data-check-qid]");
      if (checkBtn && mode === "topic") {
        const qId = checkBtn.getAttribute("data-check-qid");
        if (session.responses[qId] === undefined) {
          const msgEl = document.getElementById("form-message");
          if (msgEl) msgEl.textContent = "Selecciona una alternativa antes de comprobar esa ficha.";
          return;
        }
        session.checked[qId] = true;
        const item = session.items.find(it => it.id === qId);
        const cardEl = document.getElementById("card-" + qId);
        if (item && cardEl) gradeSingleCardInPlace(cardEl, item, session);
        refreshProgressAndMap();
        saveStore();
      }
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (mode === "topic") {
        const firstMissing = session.items.find(it => session.responses[it.id] === undefined);
        if (firstMissing) {
          const missingCount = totalQ - countAnswered(session);
          const msgEl = document.getElementById("form-message");
          if (msgEl) msgEl.textContent = `Te faltan ${missingCount} respuestas. Completa todas las fichas antes de revisar.`;
          const card = document.getElementById("card-" + firstMissing.id);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            const radio = card.querySelector("input");
            if (radio) radio.focus();
          }
          return;
        }
        finalizeTopicSession(session);
      } else {
        const missingCount = totalQ - countAnswered(session);
        if (missingCount > 0 && !window.confirm(`Quedan ${missingCount} preguntas sin responder. ¿Quieres finalizar la simulación igualmente?`)) {
          return;
        }
        finalizeSimulation(false);
      }
    });
  }

  // Mapa de navegación de preguntas
  mainContainer.querySelectorAll("[data-nav-index]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-nav-index"));
      if (mode === "simulation" && appStore.preferences.singleViewSim && !session.completed) {
        session.currentCursor = idx;
        saveStore();
        renderSimulationView();
      } else {
        const targetItem = session.items[idx];
        const card = targetItem && document.getElementById("card-" + targetItem.id);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  // Paginador en modo examen una a una
  const prevBtn = document.getElementById("btn-prev-q");
  const nextBtn = document.getElementById("btn-next-q");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      session.currentCursor = Math.max(0, (session.currentCursor || 0) - 1);
      saveStore();
      renderSimulationView();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      session.currentCursor = Math.min(totalQ - 1, (session.currentCursor || 0) + 1);
      saveStore();
      renderSimulationView();
    });
  }

  // Toggles de preferencias
  const toggleInstant = document.getElementById("btn-toggle-instant");
  if (toggleInstant) {
    toggleInstant.addEventListener("click", () => {
      appStore.preferences.instantFeedback = !appStore.preferences.instantFeedback;
      saveStore();
      renderTopicView(activeTopicIndex);
    });
  }

  const toggleSingle = document.getElementById("btn-toggle-single");
  if (toggleSingle) {
    toggleSingle.addEventListener("click", () => {
      appStore.preferences.singleViewSim = !appStore.preferences.singleViewSim;
      saveStore();
      renderSimulationView();
    });
  }

  // Nuevos intentos y práctica de errores
  const newAttemptBtn = document.getElementById("btn-new-attempt");
  if (newAttemptBtn) {
    newAttemptBtn.addEventListener("click", () => {
      const key = TOPICS[activeTopicIndex].key;
      appStore.activeQuizzes[key] = createTopicSession(activeTopicIndex);
      saveStore();
      renderTopicView(activeTopicIndex);
      window.scrollTo(0, 0);
    });
  }

  const practiceErrorsBtn = document.getElementById("btn-practice-errors");
  if (practiceErrorsBtn) {
    practiceErrorsBtn.addEventListener("click", () => {
      const key = TOPICS[activeTopicIndex].key;
      appStore.activeQuizzes[key] = createTopicSession(activeTopicIndex, { onlyErrors: true });
      saveStore();
      renderTopicView(activeTopicIndex);
      window.scrollTo(0, 0);
    });
  }

  const newSimBtn = document.getElementById("btn-new-simulation");
  if (newSimBtn) {
    newSimBtn.addEventListener("click", () => {
      appStore.activeSimulation = createSimulationSession();
      saveStore();
      renderSimulationView();
      window.scrollTo(0, 0);
    });
  }

  // Exportar / Importar JSON
  const exportBtn = document.getElementById("btn-export-json");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appStore, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `archivo-m1-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const importBtn = document.getElementById("btn-import-json");
  const importInput = document.getElementById("input-import-file");
  if (importBtn && importInput) {
    importBtn.addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || typeof imported !== "object" || !imported.history) {
            throw new Error("Archivo JSON inválido");
          }
          TOPICS.forEach(t => {
            const legacyKey = t.key === "probabilidad" ? "estadistica" : t.key;
            const importedHistory = imported.history[t.key] || imported.history[legacyKey];
            if (Array.isArray(importedHistory)) {
              appStore.history[t.key] = importedHistory.slice(-MAX_HISTORY_PER_BUCKET);
            }
          });
          if (Array.isArray(imported.history.simulation)) {
            appStore.history.simulation = imported.history.simulation.slice(-MAX_HISTORY_PER_BUCKET);
          }
          if (imported.questionStats && typeof imported.questionStats === "object") {
            appStore.questionStats = imported.questionStats;
          }
          saveStore();
          if (mode === "simulation") renderSimulationView();
          else renderTopicView(activeTopicIndex);
        } catch (err) {
          window.alert("No se pudo importar el archivo: formato no compatible.");
        }
      };
      reader.readAsText(file);
    });
  }

  updateReadingProgress();
}

/* ============================================================================
   11. PESTAÑAS WAI-ARIA Y PROGRESO DE LECTURA
   ============================================================================ */
function updateReadingProgress() {
  const fill = document.getElementById("scroll-fill");
  const label = document.getElementById("scroll-label");
  const track = fill && fill.parentNode;
  if (!fill || !label) return;

  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100)) : 0;
  fill.style.width = percent + "%";
  if (track) track.setAttribute("aria-valuenow", String(Math.round(percent)));

  const cards = mainContainer.querySelectorAll(".question-card");
  let currentStep = 1;
  const marker = window.innerHeight * 0.42;

  for (let i = 0; i < cards.length; i++) {
    const rect = cards[i].getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) {
      currentStep = Number(cards[i].getAttribute("data-step"));
      focusedQuestionId = cards[i].getAttribute("data-qid");
      break;
    }
  }

  const session = getCurrentSession();
  const totalQ = session ? session.items.length : 20;
  const title = currentMode === "simulation" ? "Simulación" : TOPICS[activeTopicIndex].name;
  label.textContent = cards.length ? `Pregunta ${currentStep} de ${totalQ} · ${title}` : "Archivo · inicio";
}

function selectTab(mode, topicIdx = 0) {
  currentMode = mode;
  if (mode === "topic") activeTopicIndex = topicIdx;

  Array.from(topicTablist.children).forEach(tab => {
    const isMatch = tab.getAttribute("data-mode") === mode &&
      (mode === "simulation" || Number(tab.getAttribute("data-topic")) === topicIdx);
    tab.setAttribute("aria-selected", String(isMatch));
    tab.setAttribute("tabindex", isMatch ? "0" : "-1");
  });

  if (mode === "simulation") {
    renderSimulationView();
  } else {
    renderTopicView(topicIdx);
  }
  window.scrollTo(0, 0);
}

// Construir pestañas WAI-ARIA
TOPICS.forEach((topic, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "topic-tab";
  btn.setAttribute("role", "tab");
  btn.setAttribute("data-mode", "topic");
  btn.setAttribute("data-topic", String(idx));
  btn.setAttribute("aria-selected", "false");
  btn.setAttribute("tabindex", "-1");
  btn.textContent = topic.name;
  btn.addEventListener("click", () => selectTab("topic", idx));
  topicTablist.appendChild(btn);
});

const simTab = document.createElement("button");
simTab.type = "button";
simTab.className = "topic-tab";
simTab.setAttribute("role", "tab");
simTab.setAttribute("data-mode", "simulation");
simTab.setAttribute("aria-selected", "false");
simTab.setAttribute("tabindex", "-1");
simTab.textContent = "Simulación";
simTab.addEventListener("click", () => selectTab("simulation"));
topicTablist.appendChild(simTab);

// Navegación por flechas en pestañas
topicTablist.addEventListener("keydown", e => {
  const tabs = Array.from(topicTablist.querySelectorAll('[role="tab"]'));
  const idx = tabs.indexOf(document.activeElement);
  if (idx === -1) return;
  let nextIdx = idx;
  if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
  else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = tabs.length - 1;
  else return;

  e.preventDefault();
  tabs[nextIdx].focus();
  tabs[nextIdx].click();
});

// Toggle tema exterior (oscuro / papel claro)
const themeBtn = document.getElementById("theme-toggle");
function applyBackdropTheme(isLight) {
  document.body.classList.toggle("theme-light", isLight);
  themeBtn.setAttribute("aria-pressed", String(isLight));
  themeBtn.textContent = isLight ? "Fondo oscuro" : "Fondo claro";
  const meta = document.getElementById("theme-meta");
  if (meta) meta.setAttribute("content", isLight ? "#dfd2b5" : "#000000");
}
applyBackdropTheme(Boolean(appStore.preferences.lightBackdrop));
themeBtn.addEventListener("click", () => {
  appStore.preferences.lightBackdrop = !appStore.preferences.lightBackdrop;
  applyBackdropTheme(appStore.preferences.lightBackdrop);
  saveStore();
});

window.addEventListener("scroll", () => window.requestAnimationFrame(updateReadingProgress), { passive: true });
startTimers();
selectTab("topic", 0);
