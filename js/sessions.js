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

// En pruebas con textos (Lectora), las preguntas de un mismo texto van seguidas.
function groupByPassage(questions) {
  if (EXAM.groupBy !== "passage") return questions;
  const order = Object.keys(window.PAES_PASSAGES || {});
  return questions.slice().sort((a, b) => order.indexOf(a.passage) - order.indexOf(b.passage));
}

function createTopicSession(topicIndex, options = {}) {
  const topic = TOPICS[topicIndex];
  const attempt = nextAttemptNumber(topic.key);
  const pool = QUESTIONS_BY_TOPIC[topic.key];
  const rng = seededRandom(BASE_SEED + (topicIndex + 1) * 1000003 + attempt * 104729);

  let selectedQuestions = [];
  let isErrorDrill = false;

  let mix = null;
  let kinds = null;

  if (options.onlyErrors && typeof srsState === "function") {
    // Repaso: primero las que tocan hoy, luego las que vienen pronto.
    const today = srsToday();
    const inReview = pool.map(q => ({ q, s: srsState(q.id) })).filter(x => x.s.status === "review")
      .sort((a, b) => (a.s.due <= today ? 0 : 1) - (b.s.due <= today ? 0 : 1) || a.s.due.localeCompare(b.s.due) || a.s.box - b.s.box);
    if (inReview.length) {
      selectedQuestions = inReview.slice(0, 20).map(x => x.q);
      isErrorDrill = true;
      mix = { review: selectedQuestions.length, fresh: 0, seen: 0 };
      kinds = Object.fromEntries(selectedQuestions.map(q => [q.id, "review"]));
    }
  }

  if (options.onlyErrors && !selectedQuestions.length) {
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

  // Práctica de un tema del libro: solo las habilidades de esa unidad.
  let focusLabel = "";
  if (!selectedQuestions.length && Array.isArray(options.onlySkills)) {
    const focused = pool.filter(q => options.onlySkills.includes(q.skill));
    if (focused.length) {
      selectedQuestions = shuffled(focused, rng).slice(0, 10);
      focusLabel = options.focusLabel || "";
    }
  }

  if (!selectedQuestions.length && typeof smartSelect === "function") {
    // Práctica inteligente: repasos que tocan hoy + preguntas nuevas a tu nivel (js/srs.js).
    const picked = smartSelect(topic.key, 20, rng);
    selectedQuestions = picked.questions;
    mix = picked.mix;
    kinds = picked.kindOf;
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
  const items = groupByPassage(selectedQuestions).map(q => buildSessionItem(q, sessionSeed));

  return {
    mode: "topic",
    topicKey: topic.key,
    attempt,
    isErrorDrill,
    focusLabel,
    mix,
    kinds,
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
  const attempt = nextAttemptNumber("simulation");
  // La semilla mezcla el número con la fecha: dos ensayos nunca salen idénticos.
  const rng = seededRandom(BASE_SEED + 7919 + attempt * 104729 + (Math.floor(Date.now() / 1000) % 1000003));
  let rawItems = [];
  const recent = Date.now() - 14 * 864e5;

  TOPICS.forEach(topic => {
    const pool = QUESTIONS_BY_TOPIC[topic.key];
    const safeQuota = Math.min(topic.simQuota, pool.length);
    // Primero las preguntas que no viste en las últimas 2 semanas, para no repetir de un ensayo al siguiente.
    const fresh = q => {
      const st = appStore.questionStats[q.id];
      return st && st.seenAt && st.seenAt > recent ? 1 : 0;
    };
    const chosen = shuffled(pool, rng).sort((a, b) => fresh(a) - fresh(b)).slice(0, safeQuota);
    rawItems = rawItems.concat(chosen);
  });

  rawItems = shuffled(rawItems, rng);
  const sessionSeed = BASE_SEED + attempt * 13337;
  const items = groupByPassage(rawItems).map(q => buildSessionItem(q, sessionSeed));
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

// La práctica guardada de un eje (en curso o terminada), sin crear una nueva.
function peekTopicSession(topicIndex) {
  const existing = appStore.activeQuizzes[TOPICS[topicIndex].key];
  return existing && Array.isArray(existing.items) && existing.items.length > 0 && existing.items.every(it => QUESTION_BY_ID[it.id]) ? existing : null;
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

// El ensayo en curso (o el último terminado), sin crear uno nuevo.
function peekSimulationSession() {
  const existing = appStore.activeSimulation;
  if (existing && Array.isArray(existing.items) && existing.items.length > 0 && existing.items.every(it => QUESTION_BY_ID[it.id])) {
    return existing;
  }
  return null;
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
  const before = typeof srsState === "function" ? srsState(questionId) : null;
  const prev = appStore.questionStats[questionId] || { attempts: 0, wrong: 0, lastWrongAt: null, streak: 0 };
  prev.attempts += 1;
  if (isCorrect) {
    prev.streak = (prev.streak || 0) + 1;
  } else {
    prev.wrong += 1;
    prev.lastWrongAt = Date.now();
    prev.streak = 0;
  }
  if (before) srsApplyOutcome(prev, questionId, isCorrect, before);
  appStore.questionStats[questionId] = prev;
}

/* ============================================================================
   7. CRONÓMETRO DE SIMULACIÓN Y CONTROL DE TIEMPO POR PREGUNTA
   ============================================================================ */
let currentMode = "home";
let activeTopicIndex = 0;
let focusedQuestionId = null;
let mainTicker = null;

function getCurrentSession() {
  // El ensayo no se crea solo: empieza cuando el estudiante toca «Comenzar».
  if (currentMode === "simulation") return peekSimulationSession();
  if (currentMode === "topic") return getOrCreateTopicSession(activeTopicIndex);
  return null;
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
    clockEl.classList.toggle("is-low", remaining <= 300);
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
