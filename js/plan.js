"use strict";

/* ============================================================================
   DIAGNÓSTICO INICIAL Y PLAN DE ESTUDIO
   #/diagnostico  ~15 minutos, una pregunta a la vez. En M1, M2, Ciencias e
                  Historia se adapta: si aciertas, la siguiente del eje es más
                  difícil; si fallas, más fácil. En Lectora usa dos textos
                  completos. Ubica el nivel de cada eje (el mismo de los
                  escudos) y no gasta la práctica diaria del plan gratis.
   #/plan         Plan semanal según la fecha de la PAES, los días elegidos y
                  el nivel de cada eje: más práctica en los ejes bajos,
                  ensayos según la fase y repaso de errores.
   Todo se guarda por prueba en appStore.plan y appStore.diagnostic, y se
   sincroniza con la cuenta.
   ============================================================================ */

const DAY_MS = 864e5;
const WEEKDAYS = ["Lunes", "Martes", "Miércoles", "Jueves", "Viernes", "Sábado", "Domingo"];
const WEEKDAYS_SHORT = ["L", "M", "X", "J", "V", "S", "D"];
const DIAG_PER_TOPIC = 4;
const DIAG_PASSAGES = 2;
const LEVEL_ORDER = ["básica", "intermedia", "alta"];

// Fechas de referencia. El DEMRE publica el calendario oficial de cada año;
// mientras no lo haga, se usan fechas estimadas según el calendario anterior.
const PAES_TARGETS = [
  { key: "regular-2027", label: "PAES Regular 2027", date: "2027-11-29", estimated: true,
    note: "Fecha estimada: el DEMRE aún no publica el calendario de la Admisión 2028." },
  { key: "invierno-2027", label: "PAES de Invierno 2027", date: "2027-06-14", estimated: true,
    note: "Fecha estimada. Solo pueden rendirla personas que ya egresaron de enseñanza media." }
];

/* ------------------------------ Fechas ---------------------------------------- */
function isoDay(d) {
  const x = new Date(d);
  return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, "0")}-${String(x.getDate()).padStart(2, "0")}`;
}
function parseDay(iso) {
  const [y, m, d] = String(iso).split("-").map(Number);
  return new Date(y, (m || 1) - 1, d || 1);
}
function weekdayIdx(d) {
  return (new Date(d).getDay() + 6) % 7; // lunes = 0
}
function mondayOf(d) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  x.setDate(x.getDate() - weekdayIdx(x));
  return isoDay(x);
}
function addDays(iso, n) {
  const x = parseDay(iso);
  x.setDate(x.getDate() + n);
  return isoDay(x);
}
function longDate(iso) {
  return parseDay(iso).toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" });
}
function weekRange(monday) {
  const a = parseDay(monday), b = parseDay(addDays(monday, 6));
  const m = d => d.toLocaleDateString("es-CL", { month: "short" }).replace(".", "");
  return a.getMonth() === b.getMonth() ? `${a.getDate()}–${b.getDate()} ${m(b)}` : `${a.getDate()} ${m(a)} – ${b.getDate()} ${m(b)}`;
}
function fullDate(iso) {
  return parseDay(iso).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}

/* ------------------------------ Diagnóstico ----------------------------------- */
function diagnosticLength() {
  if (usesPassages()) {
    const keys = Object.keys(window.PAES_PASSAGES || {});
    const per = keys.length ? Math.round(QUESTION_BANK.length / keys.length) : 6;
    return DIAG_PASSAGES * per;
  }
  return TOPICS.length * DIAG_PER_TOPIC;
}

function diagnosticMinutes() {
  return usesPassages() ? 20 : Math.max(10, Math.round(diagnosticLength() * 1));
}

function newDiagnostic() {
  const seed = Date.now() % 2147483647;
  const diag = { startedAt: Date.now(), seed, items: [], answers: {}, step: 0, completed: false, state: {} };
  if (usesPassages()) {
    // Dos textos completos, de distinto tipo si se puede.
    const rng = seededRandom(seed);
    const keys = shuffled(Object.keys(window.PAES_PASSAGES || {}), rng);
    const chosen = [];
    const kinds = new Set();
    keys.forEach(k => {
      const kind = (window.PAES_PASSAGES[k] || {}).kind;
      if (chosen.length < DIAG_PASSAGES && !kinds.has(kind)) { chosen.push(k); kinds.add(kind); }
    });
    keys.forEach(k => { if (chosen.length < DIAG_PASSAGES && !chosen.includes(k)) chosen.push(k); });
    const qs = QUESTION_BANK.filter(q => chosen.includes(q.passage));
    diag.items = groupByPassage(qs).map(q => buildSessionItem(q, seed));
    diag.total = diag.items.length;
  } else {
    TOPICS.forEach(t => { diag.state[t.key] = { level: 1, asked: 0 }; });
    diag.total = diagnosticLength();
    diag.items.push(nextAdaptiveItem(diag));
  }
  return diag;
}

// Siguiente pregunta adaptativa: los ejes se turnan y la dificultad sube o baja.
function nextAdaptiveItem(diag) {
  const topic = TOPICS[diag.items.length % TOPICS.length];
  const st = diag.state[topic.key];
  const used = new Set(diag.items.map(it => it.id));
  const pool = (QUESTIONS_BY_TOPIC[topic.key] || []).filter(q => !used.has(q.id));
  const rng = seededRandom(diag.seed + diag.items.length * 7919);
  let pick = null;
  // Busca el nivel pedido; si no hay, el más cercano.
  const tries = [st.level, st.level - 1, st.level + 1, st.level - 2, st.level + 2].filter(l => l >= 0 && l <= 2);
  for (const l of tries) {
    const options = pool.filter(q => q.level === LEVEL_ORDER[l]);
    if (options.length) { pick = shuffled(options, rng)[0]; break; }
  }
  if (!pick) pick = shuffled(pool, rng)[0];
  return buildSessionItem(pick, diag.seed);
}

function answerDiagnostic(diag, choice) {
  const item = diag.items[diag.step];
  if (!item) return;
  const right = choice === item.correctShuffled;
  diag.answers[item.id] = choice; // -1 = «No sé»
  recordQuestionOutcome(item.id, right);
  if (typeof applyLevelOutcome === "function") applyLevelOutcome(item.topic, item.id, right);
  if (!usesPassages()) {
    const st = diag.state[item.topic];
    st.asked += 1;
    st.level = Math.max(0, Math.min(2, st.level + (right ? 1 : -1)));
  }
  diag.step += 1;
  if (diag.step >= diag.total) {
    diag.completed = true;
    diag.finishedAt = Date.now();
    diag.result = diagnosticResult(diag);
    if (typeof streakRecordActivity === "function") streakRecordActivity();
  } else if (!usesPassages()) {
    diag.items.push(nextAdaptiveItem(diag));
  }
  appStore.diagnostic = diag;
  saveStore();
}

function diagnosticResult(diag) {
  const byTopic = {};
  TOPICS.forEach(t => { byTopic[t.key] = { correct: 0, total: 0 }; });
  diag.items.forEach(it => {
    if (diag.answers[it.id] === undefined) return;
    const b = byTopic[it.topic];
    if (!b) return;
    b.total += 1;
    if (diag.answers[it.id] === it.correctShuffled) b.correct += 1;
  });
  const levels = {};
  TOPICS.forEach(t => { levels[t.key] = getLevel(t.key).r; });
  return { byTopic, levels, date: new Date().toISOString() };
}

function renderDiagnosticView() {
  focusedQuestionId = null;
  const diag = appStore.diagnostic;
  if (!diag || (diag.completed && !diag.result)) return renderDiagnosticIntro();
  if (diag.completed) return renderDiagnosticResult(diag);
  if (diag.step === 0 && !diag.started) return renderDiagnosticIntro(true);
  renderDiagnosticQuestion(diag);
}

function renderDiagnosticIntro(resume) {
  const prev = appStore.diagnostic && appStore.diagnostic.completed ? appStore.diagnostic : null;
  mainContainer.innerHTML = `
    <section class="view diag-view">
      ${viewHeadHtml({
        back: "#/prueba",
        backLabel: examTitle(EXAM),
        kicker: "Diagnóstico",
        title: "¿Dónde estás hoy?",
        lede: `${diagnosticLength()} preguntas · unos ${diagnosticMinutes()} minutos`
      })}
      <div class="diag-intro">
        <ol class="diag-steps">
          <li><strong>Respondes una pregunta a la vez.</strong> ${usesPassages()
            ? "Lees dos textos y respondes sus preguntas."
            : "Las preguntas se adaptan: si aciertas, la siguiente es más difícil; si fallas, más fácil."}</li>
          <li><strong>Sin presión.</strong> No hay cronómetro y puedes marcar «No sé». Al final verás las respuestas.</li>
          <li><strong>Te ubica en cada eje</strong> con tu nivel y arma tu plan de estudio semanal.</li>
        </ol>
        <p class="diag-note">No cuenta como práctica ni gasta tu práctica diaria del plan gratis.${prev ? ` Tu último diagnóstico fue el ${escapeHtml(fullDate(isoDay(prev.finishedAt || prev.startedAt)))}.` : ""}</p>
        <button type="button" class="submit-button diag-start" id="diag-start">${resume ? "Comenzar" : prev ? "Hacer el diagnóstico de nuevo" : "Comenzar el diagnóstico"}</button>
      </div>
    </section>`;
  document.getElementById("diag-start").addEventListener("click", () => {
    const fresh = !appStore.diagnostic || appStore.diagnostic.completed ? newDiagnostic() : appStore.diagnostic;
    fresh.started = true;
    appStore.diagnostic = fresh;
    saveStore();
    renderDiagnosticQuestion(fresh);
    window.scrollTo(0, 0);
  });
  updateReadingProgress();
}

function renderDiagnosticQuestion(diag) {
  const item = diag.items[diag.step];
  if (!item) { diag.completed = true; diag.result = diagnosticResult(diag); saveStore(); return renderDiagnosticResult(diag); }
  const q = QUESTION_BY_ID[item.id];
  const topicIdx = TOPICS.findIndex(t => t.key === item.topic);
  const topic = TOPICS[topicIdx];
  const pct = Math.round((diag.step / diag.total) * 100);
  const passage = usesPassages() && q.passage ? buildPassageHtml(q.passage) : "";
  const options = item.optionOrder.map((orig, shown) => `
    <label class="option">
      <input type="radio" name="diag-opt" value="${shown}">
      <span class="option-letter">${OPTION_LETTERS[shown]}</span><span class="option-text">${escapeHtml(q.opts[orig])}</span>
    </label>`).join("");

  mainContainer.innerHTML = `
    <section class="view diag-view">
      <div class="diag-top">
        <a class="back-link" href="#/prueba" data-route="">${backArrow()}Salir</a>
        <span class="diag-count">Pregunta ${diag.step + 1} de ${diag.total}</span>
      </div>
      <div class="diag-progress" role="progressbar" aria-valuemin="0" aria-valuemax="${diag.total}" aria-valuenow="${diag.step}" aria-label="Avance del diagnóstico"><span style="transform:scaleX(${(pct / 100).toFixed(3)})"></span></div>
      ${passage}
      <article class="question-card diag-card" style="--axis:${topic ? topic.color : "var(--ink)"}">
        <p class="diag-axis">${escapeHtml(topic ? topic.name : "")}</p>
        <h3><span>${q.q}</span></h3>
        ${q.svg ? `<div class="question-diagram">${q.svg}</div>` : ""}
        <form id="diag-form">
          ${options}
          <div class="diag-actions">
            <button type="button" class="action-btn" id="diag-skip">No sé</button>
            <button type="submit" class="submit-button" id="diag-next" disabled>${diag.step + 1 === diag.total ? "Terminar" : "Siguiente"}</button>
          </div>
        </form>
      </article>
      <p class="diag-note">Tu avance se guarda: si sales, sigues donde quedaste.</p>
    </section>`;
  renderMath(mainContainer);
  const form = document.getElementById("diag-form");
  const next = document.getElementById("diag-next");
  form.addEventListener("change", () => { next.disabled = !form.querySelector("input:checked"); });
  const advance = choice => {
    answerDiagnostic(diag, choice);
    if (diag.completed) {
      renderDiagnosticResult(diag);
    } else {
      renderDiagnosticQuestion(diag);
    }
    window.scrollTo(0, usesPassages() && diag.items[diag.step] && QUESTION_BY_ID[diag.items[diag.step].id].passage === q.passage
      ? Math.max(0, (document.querySelector(".diag-card") || {}).offsetTop - 80 || 0) : 0);
  };
  form.addEventListener("submit", e => {
    e.preventDefault();
    const checked = form.querySelector("input:checked");
    if (checked) advance(Number(checked.value));
  });
  document.getElementById("diag-skip").addEventListener("click", () => advance(-1));
  updateReadingProgress();
}

function renderDiagnosticResult(diag) {
  const res = diag.result || diagnosticResult(diag);
  const correct = Object.values(res.byTopic).reduce((s, b) => s + b.correct, 0);
  const total = Object.values(res.byTopic).reduce((s, b) => s + b.total, 0);
  const rows = TOPICS.map((t, i) => {
    const b = res.byTopic[t.key];
    const lv = getLevel(t.key);
    const rk = rankFor(lv.r);
    return `
      <li class="diag-row reveal" style="--i:${i + 1};--axis:${t.color}">
        ${rankSealHtml(lv.r)}
        <div>
          <strong>${escapeHtml(t.name)}</strong>
          <span>${b.total ? `${b.correct} de ${b.total} correctas` : "Sin preguntas en este diagnóstico"} · ${escapeHtml(rk.name)} ${lv.r}${lv.n < LEVEL_PROVISIONAL ? "?" : ""}</span>
        </div>
      </li>`;
  }).join("");
  const sorted = TOPICS.map(t => ({ t, r: getLevel(t.key).r, b: res.byTopic[t.key] })).filter(x => x.b.total);
  sorted.sort((a, b) => a.r - b.r);
  const weakest = sorted[0];
  const strongest = sorted[sorted.length - 1];

  const review = diag.items.filter(it => diag.answers[it.id] !== undefined).map((it, i) => {
    const q = QUESTION_BY_ID[it.id];
    const ans = diag.answers[it.id];
    const right = ans === it.correctShuffled;
    return `
      <li class="${right ? "is-right" : "is-wrong"}">
        <p class="diag-review-q"><span>${i + 1}.</span> ${q.q}</p>
        <p class="diag-review-a">${right ? "Correcta" : ans === -1 ? "Marcaste «No sé»" : `Marcaste: ${escapeHtml(q.opts[it.optionOrder[ans]])}`}${right ? "" : ` · Correcta: <strong>${escapeHtml(q.opts[it.optionOrder[it.correctShuffled]])}</strong>`}</p>
        ${right ? "" : `<p class="diag-review-why">${q.why}</p>`}
      </li>`;
  }).join("");

  const hasPlan = Boolean(appStore.plan);
  mainContainer.innerHTML = `
    <section class="view diag-view">
      ${viewHeadHtml({
        back: "#/prueba",
        backLabel: examTitle(EXAM),
        kicker: "Diagnóstico listo",
        title: `${correct} de ${total} correctas`,
        lede: weakest && strongest && weakest !== strongest
          ? `Tu punto fuerte es ${escapeHtml(strongest.t.name)}. Donde más puedes subir: ${escapeHtml(weakest.t.name)}.`
          : "Ya tienes un nivel en cada eje. Con más práctica se vuelve más preciso."
      })}
      ${typeof streakResultHtml === "function" ? streakResultHtml() : ""}
      <ul class="diag-results">${rows}</ul>
      <p class="diag-note">El nivel es provisional («?») hasta que respondas 15 preguntas en cada eje. Se ajusta solo cada vez que practicas.</p>
      ${hasPlan ? `
        <div class="stats-actions">
          <a class="submit-button" href="#/plan" data-route="">Ver mi plan actualizado</a>
        </div>` : planSetupHtml()}
      <details class="diag-review">
        <summary>Ver mis respuestas</summary>
        <ol>${review}</ol>
      </details>
    </section>`;
  renderMath(mainContainer);
  if (hasPlan) {
    // El plan de la semana se rehace con los niveles nuevos.
    const wk = appStore.plan.weeks && appStore.plan.weeks[mondayOf(Date.now())];
    if (wk) {
      appStore.plan.carryDone = wk.tasks.filter(t => t.done);
      delete appStore.plan.weeks[wk.monday];
    }
    saveStore();
  } else {
    bindPlanSetup();
  }
  updateReadingProgress();
}

/* ------------------------------ Plan: configuración --------------------------- */
function planSetupHtml(plan) {
  const p = plan || {};
  const targetKey = p.targetKey || PAES_TARGETS[0].key;
  const days = p.days || [0, 2, 4, 5];
  const goal = p.goal || "";
  return `
    <form class="plan-setup" id="plan-setup" novalidate>
      <h3>${plan ? "Ajustar mi plan" : "Arma tu plan de estudio"}</h3>
      <fieldset>
        <legend>¿Para qué PAES te preparas?</legend>
        <div class="plan-choices">
          ${PAES_TARGETS.map(t => `
            <label class="plan-choice">
              <input type="radio" name="target" value="${t.key}"${targetKey === t.key ? " checked" : ""}>
              <span><strong>${escapeHtml(t.label)}</strong><small>${escapeHtml(fullDate(t.date))}${t.estimated ? " (estimada)" : ""}</small></span>
            </label>`).join("")}
          <label class="plan-choice">
            <input type="radio" name="target" value="custom"${targetKey === "custom" ? " checked" : ""}>
            <span><strong>Otra fecha</strong><input type="date" name="customDate" value="${escapeHtml(p.customDate || "")}" min="${isoDay(Date.now() + 7 * DAY_MS)}" aria-label="Fecha de tu prueba"></span>
          </label>
        </div>
        <p class="plan-hint">${escapeHtml(PAES_TARGETS[0].note)}</p>
      </fieldset>
      <fieldset>
        <legend>¿Qué días puedes estudiar?</legend>
        <div class="plan-days">
          ${WEEKDAYS_SHORT.map((d, i) => `
            <label class="plan-day" title="${WEEKDAYS[i]}">
              <input type="checkbox" name="days" value="${i}"${days.includes(i) ? " checked" : ""}>
              <span>${d}</span>
            </label>`).join("")}
        </div>
        <p class="plan-hint">Recomendado: 4 o 5 días, unos 30 minutos cada uno. El día del ensayo necesitas más tiempo (${Math.round(SIMULATION_SECONDS / 60)} min).</p>
      </fieldset>
      <fieldset>
        <legend>Puntaje meta <span class="plan-optional">(opcional)</span></legend>
        <select name="goal">
          <option value="">Sin meta por ahora</option>
          ${[500, 550, 600, 650, 700, 750, 800, 850, 900].map(v => `<option value="${v}"${Number(goal) === v ? " selected" : ""}>${v} puntos</option>`).join("")}
        </select>
      </fieldset>
      <p class="form-message" id="plan-msg" role="status" aria-live="polite"></p>
      <button type="submit" class="submit-button">${plan ? "Guardar cambios" : "Crear mi plan"}</button>
    </form>`;
}

function bindPlanSetup() {
  const form = document.getElementById("plan-setup");
  if (!form) return;
  const custom = form.querySelector('input[name="customDate"]');
  if (custom) custom.addEventListener("focus", () => { form.querySelector('input[value="custom"]').checked = true; });
  form.addEventListener("submit", e => {
    e.preventDefault();
    const msg = document.getElementById("plan-msg");
    const targetKey = (form.querySelector('input[name="target"]:checked') || {}).value;
    const days = [...form.querySelectorAll('input[name="days"]:checked')].map(i => Number(i.value)).sort();
    let target = null;
    let label = "";
    if (targetKey === "custom") {
      if (!custom.value) { msg.textContent = "Elige la fecha de tu prueba."; custom.focus(); return; }
      target = custom.value;
      label = "tu prueba";
    } else {
      const t = PAES_TARGETS.find(x => x.key === targetKey);
      target = t.date;
      label = t.label;
    }
    if (parseDay(target) - Date.now() < 3 * DAY_MS) { msg.textContent = "La fecha tiene que ser al menos en 3 días más."; return; }
    if (days.length < 2) { msg.textContent = "Elige al menos 2 días por semana."; return; }
    const before = appStore.plan;
    appStore.plan = {
      targetKey, target, label, customDate: targetKey === "custom" ? target : "",
      days, goal: Number(form.goal.value) || null,
      createdAt: before ? before.createdAt : Date.now(),
      updatedAt: Date.now(),
      weeks: {}, extra: before ? before.extra || {} : {}
    };
    // Conserva lo ya hecho esta semana.
    if (before && before.weeks && before.weeks[mondayOf(Date.now())]) {
      const done = before.weeks[mondayOf(Date.now())].tasks.filter(t => t.done);
      appStore.plan.carryDone = done;
    }
    saveStore();
    selectTab("plan");
  });
}

/* ------------------------------ Plan: motor ----------------------------------- */
function weeksLeft(plan, fromIso) {
  return Math.ceil((parseDay(plan.target) - parseDay(fromIso)) / (7 * DAY_MS));
}

function planPhase(left) {
  if (left <= 0) return { key: "done", name: "Prueba rendida", text: "La fecha de tu prueba ya pasó. Puedes elegir una nueva fecha para seguir con un plan." };
  if (left <= 3) return { key: "final", name: "Recta final", text: "Más ensayos con cronómetro y repaso de errores. Nada de temas nuevos." };
  if (left <= 12) return { key: "consolidar", name: "Consolidación", text: "Un ensayo por semana y práctica en tus ejes más bajos." };
  return { key: "base", name: "Base", text: "Construyes la base: práctica frecuente, sobre todo en tus ejes más bajos, y un ensayo cada dos semanas." };
}

// Preguntas para repasar en los próximos 3 días (repaso espaciado, js/srs.js).
function pendingErrors(topicKey) {
  if (typeof srsDueCount === "function") return srsDueCount(topicKey, 3);
  return (QUESTIONS_BY_TOPIC[topicKey] || []).filter(q => {
    const st = appStore.questionStats[q.id];
    return st && st.wrong > 0 && (st.streak || 0) === 0;
  }).length;
}

// Peso de cada eje: más sesiones donde el nivel está más lejos de 1450 (Gran Sabio)
// y donde aún no hay nivel confiable.
function topicWeights() {
  return TOPICS.map((t, idx) => {
    const lv = getLevel(t.key);
    let w = Math.max(0.6, Math.min(6, (1450 - lv.r) / 100));
    if (lv.n < LEVEL_PROVISIONAL) w += 1;
    return { idx, key: t.key, w, r: lv.r, n: lv.n };
  });
}

function buildWeek(plan, monday) {
  const left = weeksLeft(plan, monday);
  const phase = planPhase(left);
  const days = plan.days.slice().sort((a, b) => a - b);
  const tasks = [];
  if (phase.key === "done" || !days.length) return { monday, phase: phase.key, tasks, notes: [] };
  const notes = [];

  // Ensayos de la semana según la fase.
  const weekNum = Math.floor((parseDay(monday) - parseDay(mondayOf(plan.createdAt || Date.now()))) / (7 * DAY_MS));
  let sims = phase.key === "final" ? (days.length >= 4 ? 2 : 1) : phase.key === "consolidar" ? 1 : (weekNum % 2 === 0 ? 1 : 0);
  if (left === 1) sims = 1; // última semana: un ensayo temprano y repaso suave
  if (typeof Access !== "undefined" && !Access.full()) {
    // Plan gratis: un ensayo al mes.
    const month = monday.slice(0, 7);
    const otherWeek = Object.values(plan.weeks || {}).some(w => w.monday !== monday && w.monday.slice(0, 7) === month && w.tasks.some(t => t.type === "sim"));
    if (Access.simsThisMonth() >= 1 || otherWeek) {
      if (sims) notes.push("Con el plan gratis tienes 1 ensayo al mes; esta semana lo reemplazamos por práctica. Con un pase, tu plan incluye los ensayos de cada semana.");
      sims = 0;
    } else {
      sims = Math.min(sims, 1);
    }
  }
  sims = Math.min(sims, Math.max(0, days.length - 1));

  // Día del ensayo: fin de semana si está entre los elegidos; en la última semana, el primer día.
  const simDays = [];
  if (sims) {
    const pref = left === 1 ? days.slice() : days.slice().sort((a, b) => (b >= 5) - (a >= 5) || b - a);
    pref.slice(0, sims).forEach(d => simDays.push(d));
  }
  const practiceDays = days.filter(d => !simDays.includes(d));

  // Repaso de errores: uno por semana si hay errores pendientes (dos en la recta final).
  const weights = topicWeights();
  const errorsBy = TOPICS.map(t => pendingErrors(t.key));
  let reviews = errorsBy.some(n => n >= 3) && practiceDays.length >= 2 ? (phase.key === "final" ? 2 : 1) : 0;
  reviews = Math.min(reviews, practiceDays.length - 1 < 0 ? 0 : practiceDays.length - 1);

  // Reparte las prácticas en proporción al peso, sin repetir eje en días seguidos si se puede.
  const slots = practiceDays.length - reviews;
  const count = weights.map(() => 0);
  for (let s = 0; s < slots; s++) {
    let best = 0;
    weights.forEach((w, i) => { if (w.w / (count[i] + 1) > weights[best].w / (count[best] + 1)) best = i; });
    count[best] += 1;
  }
  const seq = [];
  const remaining = count.slice();
  for (let s = 0; s < slots; s++) {
    const prev = seq[seq.length - 1];
    let pick = -1;
    remaining.forEach((c, i) => { if (c > 0 && i !== prev && (pick < 0 || c > remaining[pick])) pick = i; });
    if (pick < 0) pick = remaining.findIndex(c => c > 0);
    remaining[pick] -= 1;
    seq.push(pick);
  }
  const reviewTopics = errorsBy.map((n, i) => ({ n, i })).sort((a, b) => b.n - a.n).slice(0, reviews).map(x => x.i);

  // Asigna: las prácticas primero en la semana y los repasos antes del ensayo.
  const book = typeof getBook === "function" ? getBook() : null;
  const weakestIdx = weights.slice().sort((a, b) => a.r - b.r)[0].idx;
  practiceDays.forEach((d, k) => {
    if (k < seq.length) {
      const idx = seq[k];
      const task = { day: d, type: "practice", topicIdx: idx };
      if (book && phase.key === "base" && idx === weakestIdx && typeof bookChapterForTopic === "function") {
        const ch = bookChapterForTopic(TOPICS[idx].key);
        if (ch) task.read = ch.units[0].sections[0].id;
      }
      tasks.push(task);
    } else {
      tasks.push({ day: d, type: "review", topicIdx: reviewTopics[k - seq.length] });
    }
  });
  simDays.forEach(d => tasks.push({ day: d, type: "sim" }));
  tasks.sort((a, b) => a.day - b.day);
  tasks.forEach((t, i) => { t.id = `${monday}-${i}`; t.done = false; });

  // Lo ya hecho al rehacer el plan a mitad de semana se mantiene.
  (plan.carryDone || []).forEach(done => {
    const match = tasks.find(t => !t.done && t.type === done.type && (done.type === "sim" || t.topicIdx === done.topicIdx));
    if (match) { match.done = true; match.doneAt = done.doneAt; }
    else tasks.push(Object.assign({}, done, { id: `${monday}-${tasks.length}` })); // lo hecho no se pierde
  });
  tasks.sort((a, b) => a.day - b.day);
  return { monday, phase: phase.key, tasks, notes };
}

function currentWeek() {
  const plan = appStore.plan;
  if (!plan) return null;
  plan.weeks = plan.weeks || {};
  const monday = mondayOf(Date.now());
  if (!plan.weeks[monday]) {
    plan.weeks[monday] = buildWeek(plan, monday);
    delete plan.carryDone;
    // Solo se guardan las últimas 8 semanas.
    Object.keys(plan.weeks).sort().slice(0, -8).forEach(k => delete plan.weeks[k]);
    saveStore();
  }
  return plan.weeks[monday];
}

// Se llama al terminar una práctica o un ensayo: marca la tarea que corresponde.
function planRecordActivity(kind, topicKey) {
  const plan = appStore.plan;
  if (!plan) return;
  const week = currentWeek();
  if (!week) return;
  const topicIdx = TOPICS.findIndex(t => t.key === topicKey);
  const today = weekdayIdx(Date.now());
  const candidates = week.tasks.filter(t => !t.done && (kind === "sim"
    ? t.type === "sim"
    : t.type !== "sim" && t.topicIdx === topicIdx));
  // Prefiere la de hoy, luego las atrasadas y luego las de días siguientes.
  candidates.sort((a, b) => (a.day === today ? -1 : 0) - (b.day === today ? -1 : 0) || (a.day < today) - (b.day < today) || a.day - b.day);
  const task = candidates.find(t => t.day === today) || candidates.find(t => t.day < today) || candidates[0];
  if (task) {
    task.done = true;
    task.doneAt = Date.now();
  } else {
    plan.extra = plan.extra || {};
    plan.extra[week.monday] = (plan.extra[week.monday] || 0) + 1;
  }
}

/* ------------------------------ Plan: tareas ---------------------------------- */
function taskInfo(task) {
  if (task.type === "sim") {
    return { title: "Ensayo completo", meta: `${TOPICS.reduce((n, t) => n + (t.simQuota || 0), 0)} preguntas · ${Math.round(SIMULATION_SECONDS / 60)} min con cronómetro`, icon: "E" };
  }
  const t = TOPICS[task.topicIdx];
  if (!t) return { title: "Práctica", meta: "", icon: "P" };
  if (task.type === "review") {
    const n = pendingErrors(t.key);
    return { title: `Repaso: ${t.name}`, meta: n ? `${Math.min(n, 20)} ${n === 1 ? "pregunta que toca" : "preguntas que tocan"} repasar` : "Práctica de refuerzo", icon: "R" };
  }
  return { title: `Práctica de ${t.name}`, meta: "20 preguntas · unos 30 min", icon: String(task.topicIdx + 1) };
}

function startPlanTask(task) {
  if (task.type === "sim") { selectTab("simulation"); return; }
  const idx = task.topicIdx;
  const key = TOPICS[idx].key;
  const cur = appStore.activeQuizzes[key];
  const inProgress = cur && !cur.completed && Array.isArray(cur.items) && cur.items.length;
  if (!inProgress) {
    if (typeof Access !== "undefined" && !Access.canStartPractice(key)) { Access.openPaywall("practice", TOPICS[idx].name); return; }
    appStore.activeQuizzes[key] = createTopicSession(idx, task.type === "review" ? { onlyErrors: true } : {});
    saveStore();
  }
  selectTab("topic", idx);
}

function planCountdown(plan) {
  const days = Math.ceil((parseDay(plan.target) - parseDay(isoDay(Date.now()))) / DAY_MS);
  if (days <= 0) return "La fecha de tu prueba ya pasó";
  if (days === 1) return "Tu prueba es mañana";
  if (days < 21) return `Faltan ${days} días`;
  return `Faltan ${Math.round(days / 7)} semanas`;
}

/* ------------------------------ Tarjeta «Tu tarea de hoy» ---------------------- */
function todayCardHtml() {
  const plan = appStore.plan;
  if (!plan) {
    if (appStore.preferences.hidePlanPrompt) {
      return `<p class="today-mini"><a href="#/diagnostico" data-route="">Haz el diagnóstico y arma tu plan de estudio</a></p>`;
    }
    const diag = appStore.diagnostic;
    const resume = diag && !diag.completed && diag.started;
    return `
      <section class="today-card is-start reveal" style="--i:0">
        <span class="today-kicker">Empieza aquí</span>
        <h3>${resume ? "Sigue tu diagnóstico" : "Diagnóstico de " + diagnosticMinutes() + " minutos"}</h3>
        <p>${resume ? `Vas en la pregunta ${diag.step + 1} de ${diag.total}.` : "Te ubica en cada eje y arma tu plan de estudio semanal hasta el día de la PAES."}</p>
        <div class="today-actions">
          <a class="submit-button" href="#/diagnostico" data-route="">${resume ? "Continuar" : "Hacer el diagnóstico"}</a>
          ${resume ? "" : '<button type="button" class="link-btn" data-hide-plan-prompt>Ahora no</button>'}
        </div>
      </section>`;
  }
  const week = currentWeek();
  const phase = planPhase(weeksLeft(plan, isoDay(Date.now())));
  const today = weekdayIdx(Date.now());
  const head = `<span class="today-kicker">${escapeHtml(planCountdown(plan))} para ${escapeHtml(plan.label)}</span>`;
  if (phase.key === "done") {
    return `
      <section class="today-card reveal" style="--i:0">${head}
        <h3>¿Cuál es tu próxima meta?</h3>
        <p>${escapeHtml(phase.text)}</p>
        <div class="today-actions"><a class="submit-button" href="#/plan" data-route="">Elegir nueva fecha</a></div>
      </section>`;
  }
  const tasks = week.tasks;
  const done = tasks.filter(t => t.done).length;
  const dots = tasks.map(t => `<span class="today-dot${t.done ? " is-done" : ""}${t.day === today ? " is-today" : ""}" title="${WEEKDAYS[t.day]}: ${escapeHtml(taskInfo(t).title)}${t.done ? " (hecha)" : ""}"></span>`).join("");
  const todayTask = tasks.find(t => t.day === today && !t.done);
  const overdue = tasks.find(t => t.day < today && !t.done);
  const doneToday = tasks.some(t => t.day === today && t.done);
  const next = tasks.find(t => t.day > today && !t.done);
  let body;
  if (todayTask || overdue) {
    const task = todayTask || overdue;
    const info = taskInfo(task);
    body = `
      <h3>${todayTask ? "Tu tarea de hoy" : "Te quedó pendiente"}: ${escapeHtml(info.title)}</h3>
      <p>${escapeHtml(info.meta)}${task.read ? ` · <a href="#/libro/${task.read}" data-route="">antes, repasa la teoría</a>` : ""}</p>
      <div class="today-actions">
        <button type="button" class="submit-button" data-plan-task="${task.id}">Empezar</button>
        <a class="link-btn" href="#/plan" data-route="">Ver la semana</a>
      </div>`;
  } else if (doneToday || done === tasks.length) {
    body = `
      <h3>${done === tasks.length ? "¡Semana completa!" : "¡Listo por hoy!"}</h3>
      <p>${next ? `Próxima: ${escapeHtml(WEEKDAYS[next.day].toLowerCase())} · ${escapeHtml(taskInfo(next).title)}.` : "Descansa: la próxima semana se arma con tu nivel actualizado."}</p>
      <div class="today-actions"><a class="link-btn" href="#/plan" data-route="">Ver la semana</a></div>`;
  } else {
    body = `
      <h3>Hoy descansas</h3>
      <p>${next ? `Próxima sesión: ${escapeHtml(WEEKDAYS[next.day].toLowerCase())} · ${escapeHtml(taskInfo(next).title)}.` : "No tienes más sesiones esta semana."}</p>
      <div class="today-actions">
        ${next ? `<button type="button" class="action-btn" data-plan-task="${next.id}">Adelantarla hoy</button>` : ""}
        <a class="link-btn" href="#/plan" data-route="">Ver la semana</a>
      </div>`;
  }
  return `
    <section class="today-card reveal" style="--i:0">
      ${head}
      ${body}
      <div class="today-week" aria-label="${done} de ${tasks.length} sesiones de esta semana">${dots}<span>${done} de ${tasks.length} esta semana</span></div>
    </section>`;
}

// Clics de la tarjeta (se enlaza una vez para toda la app).
document.addEventListener("click", e => {
  const hide = e.target.closest("[data-hide-plan-prompt]");
  if (hide) {
    appStore.preferences.hidePlanPrompt = true;
    saveStore();
    const card = hide.closest(".today-card");
    if (card) card.outerHTML = todayCardHtml();
    return;
  }
  const btn = e.target.closest("[data-plan-task]");
  if (!btn || !appStore.plan) return;
  const week = currentWeek();
  const task = week && week.tasks.find(t => t.id === btn.getAttribute("data-plan-task"));
  if (task) startPlanTask(task);
});

/* ------------------------------ Página del plan -------------------------------- */
function renderPlanView() {
  focusedQuestionId = null;
  const plan = appStore.plan;
  if (!plan) {
    mainContainer.innerHTML = `
      <section class="view plan-view">
        ${viewHeadHtml({ back: "#/prueba", backLabel: examTitle(EXAM), kicker: "Tu plan", title: "Plan de estudio",
          lede: "Primero haz el diagnóstico: así el plan sabe dónde reforzar." })}
        <div class="stats-actions">
          <a class="submit-button" href="#/diagnostico" data-route="">Hacer el diagnóstico</a>
        </div>
        <details class="plan-skip">
          <summary>Prefiero armar el plan sin diagnóstico</summary>
          ${planSetupHtml()}
        </details>
      </section>`;
    bindPlanSetup();
    updateReadingProgress();
    return;
  }
  const week = currentWeek();
  const left = weeksLeft(plan, isoDay(Date.now()));
  const phase = planPhase(left);
  const today = weekdayIdx(Date.now());
  const monday = week.monday;

  const dayRows = WEEKDAYS.map((name, d) => {
    const tasks = week.tasks.filter(t => t.day === d);
    const date = parseDay(addDays(monday, d));
    const label = `${name} ${date.getDate()}`;
    if (!tasks.length) {
      return `<li class="plan-day-row is-rest${d === today ? " is-today" : ""}"><span class="plan-day-name">${label}</span><span class="plan-rest">Descanso</span></li>`;
    }
    return tasks.map(t => {
      const info = taskInfo(t);
      return `
        <li class="plan-day-row${t.done ? " is-done" : ""}${d === today ? " is-today" : ""}">
          <span class="plan-day-name">${label}</span>
          <span class="plan-task">
            <strong>${escapeHtml(info.title)}</strong>
            <small>${escapeHtml(info.meta)}${t.read ? ` · <a href="#/libro/${t.read}" data-route="">repasa la teoría</a>` : ""}</small>
          </span>
          ${t.done
            ? '<span class="plan-check" aria-label="Hecha">✓</span>'
            : `<button type="button" class="${d === today ? "submit-button" : "action-btn"} plan-go" data-plan-task="${t.id}">${d < today ? "Hacerla" : d === today ? "Empezar" : "Adelantar"}</button>`}
        </li>`;
    }).join("");
  }).join("");

  const weights = topicWeights().sort((a, b) => a.r - b.r);
  const why = weights.map(w => {
    const n = week.tasks.filter(t => t.type !== "sim" && t.topicIdx === w.idx).length;
    return `<li>${rankSealHtml(w.r, "is-small")}<span><strong>${escapeHtml(TOPICS[w.idx].name)}</strong> · ${escapeHtml(rankFor(w.r).name)} ${w.r}${w.n < LEVEL_PROVISIONAL ? "?" : ""}</span><em>${n} ${n === 1 ? "sesión" : "sesiones"}</em></li>`;
  }).join("");

  const lastSim = (appStore.history.simulation || []).filter(r => r && r.total).slice(-1)[0];
  const est = lastSim ? estimatePaesScore(lastSim.score, lastSim.total) : null;
  const extra = (plan.extra || {})[monday] || 0;

  mainContainer.innerHTML = `
    <section class="view plan-view">
      ${viewHeadHtml({
        back: "#/prueba",
        backLabel: examTitle(EXAM),
        kicker: "Tu plan",
        title: planCountdown(plan),
        lede: `para ${escapeHtml(plan.label)}, el ${escapeHtml(fullDate(plan.target))}${plan.targetKey !== "custom" ? " (fecha estimada)" : ""}.`
      })}
      <div class="plan-phase">
        <span class="today-kicker">Fase: ${escapeHtml(phase.name)}</span>
        <p>${escapeHtml(phase.text)}</p>
        ${plan.goal ? `<p class="plan-goal">Meta: <strong>${plan.goal} puntos</strong>${est !== null ? ` · tu último ensayo: ~${est}${est >= plan.goal ? " ✓" : ` (te faltan ~${plan.goal - est})`}` : " · rinde un ensayo para comparar"}</p>` : ""}
      </div>

      <section class="file-folder">
        <h3 class="file-heading"><span>Esta semana</span><span>${escapeHtml(weekRange(monday))}</span></h3>
        ${week.notes && week.notes.length ? week.notes.map(n => `<p class="plan-note">${escapeHtml(n)}${typeof Access !== "undefined" && !Access.full() ? ' <a href="#/planes" data-route="">Ver planes</a>' : ""}</p>`).join("") : ""}
        <ul class="plan-week">${dayRows}</ul>
        ${extra ? `<p class="plan-extra">Además hiciste ${extra} ${extra === 1 ? "sesión" : "sesiones"} extra esta semana. ¡Bien!</p>` : ""}
      </section>

      <section class="file-folder">
        <h3 class="file-heading"><span>Cómo se armó tu semana</span><span>Según tu nivel</span></h3>
        <p class="plan-hint">Más sesiones donde tu nivel está más bajo. Cada lunes la semana se rearma con tu nivel actualizado.</p>
        <ul class="plan-why">${why}</ul>
      </section>

      <details class="tools-drawer">
        <summary><span>Ajustar mi plan</span><span class="tools-drawer-hint">Fecha, días y meta</span></summary>
        <div class="tools-drawer-body">
          ${planSetupHtml(plan)}
          <div class="plan-danger">
            <a class="action-btn" href="#/diagnostico" data-route="" id="plan-rediag">Rehacer el diagnóstico</a>
            <button type="button" class="action-btn" id="plan-delete">Borrar el plan</button>
          </div>
        </div>
      </details>
    </section>`;

  bindPlanSetup();
  const rediag = document.getElementById("plan-rediag");
  if (rediag) rediag.addEventListener("click", () => {
    if (appStore.diagnostic && appStore.diagnostic.completed) { appStore.diagnostic = null; saveStore(); }
  });
  let armed = false;
  document.getElementById("plan-delete").addEventListener("click", e => {
    if (!armed) { armed = true; e.target.textContent = "Confirmar: borrar el plan"; e.target.classList.add("is-danger"); return; }
    appStore.plan = null;
    saveStore();
    selectTab("exam");
  });
  updateReadingProgress();
}
