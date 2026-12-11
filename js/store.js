/* ============================================================================
   5. PERSISTENCIA VERSIONADA, MIGRACIÓN Y ESTADO EN CURSO
   ============================================================================ */
let storageWarning = "";

function createEmptyStore() {
  return {
    version: 2,
    history: Object.assign(
      Object.fromEntries(TOPICS.map(t => [t.key, []])),
      { simulation: [] }
    ),
    questionStats: {}, // { [id]: { attempts, wrong, lastWrongAt, streak, box, due, seenAt } } (box y due: repaso espaciado, js/srs.js)
    activeQuizzes: {}, // { [topicKey]: sessionObj }
    activeSimulation: null,
    bookRead: {}, // { [id de sección del libro]: fecha en que se leyó }
    levels: {}, // { [eje]: { r: nivel, n: preguntas, peak, log: [[fecha, nivel]] } }
    plan: null, // plan de estudio: fecha meta, días, semanas con tareas
    diagnostic: null, // diagnóstico inicial (en curso o terminado)
    counters: {}, // { [eje o "simulation"]: intentos terminados desde siempre } (el historial guarda solo los últimos 50)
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
        base.bookRead = parsed.bookRead && typeof parsed.bookRead === "object" ? parsed.bookRead : {};
        base.levels = parsed.levels && typeof parsed.levels === "object" ? parsed.levels : {};
        base.goal = Number(parsed.goal) || null;
        base.counters = parsed.counters && typeof parsed.counters === "object" ? parsed.counters : {};
        base.plan = parsed.plan && typeof parsed.plan === "object" ? parsed.plan : null;
        base.diagnostic = parsed.diagnostic && typeof parsed.diagnostic === "object" ? parsed.diagnostic : null;
        base.bookPos = typeof parsed.bookPos === "string" ? parsed.bookPos : "";
        // Rachas: si faltan, js/streak.js las reconstruye desde el historial.
        if (parsed.activeDays && typeof parsed.activeDays === "object") base.activeDays = parsed.activeDays;
        if (parsed.restDays && typeof parsed.restDays === "object") base.restDays = parsed.restDays;
        if (typeof parsed.streakCheckedTo === "string") base.streakCheckedTo = parsed.streakCheckedTo;
        return base;
      }
    }

    // Migración automática desde v1
    const rawV1 = STORAGE_KEY_V1 ? window.localStorage.getItem(STORAGE_KEY_V1) : null;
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

/* Numeración de intentos y ensayos. El historial guarda los últimos 50, así que
   el número no puede salir de su largo: se lleva un contador aparte. */
function bucketCount(bucket, store = appStore) {
  const hist = (store.history && store.history[bucket]) || [];
  const last = hist[hist.length - 1];
  return Math.max((store.counters && store.counters[bucket]) || 0, hist.length, (last && last.n) || 0);
}

function nextAttemptNumber(bucket) {
  return bucketCount(bucket) + 1;
}

// Número del registro i del historial (los antiguos no traen n: se deducen desde el final).
function recordNumber(bucket, i, store = appStore) {
  const hist = store.history[bucket] || [];
  const rec = hist[i];
  if (rec && rec.n) return rec.n;
  return bucketCount(bucket, store) - (hist.length - 1 - i);
}

// Se llama al guardar un intento terminado: lo numera y sube el contador.
function pushHistoryRecord(bucket, rec) {
  const n = nextAttemptNumber(bucket);
  appStore.counters = appStore.counters || {};
  appStore.counters[bucket] = n;
  appStore.history[bucket].push(Object.assign({ n }, rec));
  return n;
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
    if (targetStore === appStore && window.JitakuCloud) window.JitakuCloud.scheduleSync();
  } catch (err) {
    storageWarning = "El navegador bloqueó el guardado local (modo privado o almacenamiento lleno).";
  }
}

const appStore = loadStore();
