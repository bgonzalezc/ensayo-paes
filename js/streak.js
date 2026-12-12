"use strict";

/* ============================================================================
   RACHAS
   Un día suma a la racha cuando terminas una práctica, un ensayo o el
   diagnóstico, en cualquiera de las pruebas. La racha es una sola para toda
   la app (se juntan los días de M1, M2, Lectora, Ciencias e Historia).

   - Protectores: cada 7 días seguidos ganas uno (máximo 2). Si un día no
     estudias, se usa uno solo y la racha sigue.
   - Días de descanso del plan: si tienes un plan de estudio, los días que no
     elegiste para estudiar no cortan la racha (tampoco suman).

   Se guarda en cada prueba (appStore.activeDays, restDays) y la racha se
   calcula juntando todas, así que se sincroniza con la cuenta sin perder días.
   ============================================================================ */

const STREAK_MAX_FREEZES = 2;
const STREAK_FREEZE_EVERY = 7;
const STREAK_MILESTONES = [3, 7, 14, 30, 50, 75, 100, 150, 200, 300, 365];
const STREAK_CLOUD_KEY = "jitaku-racha-nube";
let streakFlash = null; // aviso para el resumen que se muestra justo después de sumar el día

/* ------------------------------ Datos ------------------------------------------ */
function streakStoreKey(exam) {
  return exam.storageKey || `paes-${exam.key}-stats-v2`;
}

// Días con actividad a partir del historial (para quienes ya practicaban antes de las rachas).
function streakBackfill(store) {
  const days = {};
  const add = ts => {
    const t = typeof ts === "number" ? ts : Date.parse(ts || "");
    if (!t) return;
    const d = isoDay(t);
    days[d] = (days[d] || 0) + 1;
  };
  Object.values((store && store.history) || {}).forEach(list => {
    if (Array.isArray(list)) list.forEach(rec => rec && add(rec.date));
  });
  if (store && store.diagnostic && store.diagnostic.completed) add(store.diagnostic.finishedAt);
  return days;
}

function ensureStreakFields() {
  if (!appStore.activeDays || typeof appStore.activeDays !== "object") appStore.activeDays = streakBackfill(appStore);
  if (!appStore.restDays || typeof appStore.restDays !== "object") appStore.restDays = {};
}

// Lee los días de todas las pruebas de este navegador y los de la cuenta.
function streakSources() {
  ensureStreakFields();
  const days = {};
  const rest = {};
  const plans = [];
  const addDays = (src, dest) => Object.entries(src || {}).forEach(([d, n]) => { dest[d] = Math.max(dest[d] || 0, Number(n) || 1); });
  Object.values(PAES_EXAMS).filter(e => e.ready).forEach(exam => {
    let store = null;
    if (exam.key === EXAM.key) store = appStore;
    else {
      try {
        const raw = window.localStorage.getItem(streakStoreKey(exam));
        store = raw ? JSON.parse(raw) : null;
      } catch (_) {}
    }
    if (!store) return;
    addDays(store.activeDays && typeof store.activeDays === "object" ? store.activeDays : streakBackfill(store), days);
    addDays(store.restDays, rest);
    if (store.plan && Array.isArray(store.plan.days)) plans.push(store.plan);
  });
  try {
    const cloud = JSON.parse(window.localStorage.getItem(STREAK_CLOUD_KEY) || "null");
    if (cloud) { addDays(cloud.days, days); addDays(cloud.rest, rest); }
  } catch (_) {}
  return { days, rest, plans };
}

// ¿Ese día es de descanso según los planes vigentes? Solo si hay plan y ninguno lo pide.
function isPlanRestDay(iso, plans) {
  const active = plans.filter(p => p.target >= iso && isoDay(p.createdAt || 0) <= iso);
  if (!active.length) return false;
  const wd = weekdayIdx(parseDay(iso));
  return !active.some(p => p.days.includes(wd));
}

// Los días ya pasados se cierran una sola vez con el plan que había en ese momento,
// para que cambiar el plan después no corte una racha hacia atrás.
function settleRestDays(src) {
  ensureStreakFields();
  const today = isoDay(Date.now());
  const yesterday = addDays(today, -1);
  let from = appStore.streakCheckedTo ? addDays(appStore.streakCheckedTo, 1) : null;
  if (!from) {
    const firstPlan = src.plans.map(p => isoDay(p.createdAt || Date.now())).sort()[0];
    from = firstPlan || today;
  }
  const floor = addDays(today, -60);
  if (from < floor) from = floor;
  let changed = false;
  for (let d = from; d <= yesterday; d = addDays(d, 1)) {
    if (!src.days[d] && !src.rest[d] && isPlanRestDay(d, src.plans)) {
      appStore.restDays[d] = 1;
      src.rest[d] = 1;
      changed = true;
    }
  }
  // La fecha revisada se guarda junto con el próximo guardado normal: así mirar una
  // pantalla no escribe en el navegador si no hubo cambios reales.
  appStore.streakCheckedTo = yesterday;
  return changed;
}

/* ------------------------------ Cálculo ----------------------------------------- */
function computeStreak(opts = {}) {
  const src = opts.src || streakSources();
  if (!opts.readOnly && settleRestDays(src)) saveStore();
  const today = opts.today || isoDay(Date.now());
  const all = Object.keys(src.days).filter(d => d <= today).sort();
  const states = {};
  let current = 0;
  let best = 0;
  let freezes = 0;
  let total = 0;
  if (all.length) {
    for (let d = all[0]; d <= today; d = addDays(d, 1)) {
      if (src.days[d]) {
        current += 1;
        total += 1;
        best = Math.max(best, current);
        states[d] = "active";
        if (current % STREAK_FREEZE_EVERY === 0 && freezes < STREAK_MAX_FREEZES) {
          freezes += 1;
          states[d] = "earned";
        }
      } else if (d === today) {
        states[d] = "pending";
      } else if (src.rest[d]) {
        states[d] = current ? "rest" : "none";
      } else if (current && freezes) {
        freezes -= 1;
        states[d] = "freeze";
      } else {
        if (current) states[d] = "missed";
        current = 0;
      }
    }
  }
  const todayDone = Boolean(src.days[today]);
  const todayRest = !todayDone && isPlanRestDay(today, src.plans);
  const next = STREAK_MILESTONES.find(m => m > current) || null;
  return { current, best, freezes, total, states, todayDone, todayRest, atRisk: current > 0 && !todayDone && !todayRest, next, today };
}

// Se llama al terminar una práctica, un ensayo o el diagnóstico.
function streakRecordActivity() {
  ensureStreakFields();
  const before = computeStreak({ readOnly: true });
  const today = isoDay(Date.now());
  appStore.activeDays[today] = (appStore.activeDays[today] || 0) + 1;
  // Solo se guardan los últimos 400 días.
  const keys = Object.keys(appStore.activeDays).sort();
  keys.slice(0, Math.max(0, keys.length - 400)).forEach(k => delete appStore.activeDays[k]);
  if (!before.todayDone) {
    const after = computeStreak({ readOnly: true });
    streakFlash = {
      n: after.current,
      milestone: STREAK_MILESTONES.includes(after.current),
      earned: after.states[today] === "earned"
    };
  }
}

/* ------------------------------ Vista ------------------------------------------- */
function flameSvg(cls = "") {
  return `<svg class="flame ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path class="flame-outer" d="M12.6 2.2c.5 3-1.2 4.7-2.8 6.4C8.2 10.3 6.6 12 6.6 14.9c0 3.4 2.5 6.4 5.6 6.4s5.9-2.6 5.9-6.2c0-2.4-1.1-4.2-2.5-5.6-.2 1.4-.9 2.5-2 3 .5-3.7-.2-7.6-1-10.3z"/><path class="flame-inner" d="M12.3 12.4c-.9 1.1-2.3 2.1-2.3 3.9 0 1.6 1 2.9 2.2 2.9s2.3-1.1 2.3-2.7c0-1.3-.7-2.1-1.3-2.8-.1.6-.4 1-.8 1.2.2-1-.1-1.9-.1-2.5z"/></svg>`;
}

function shieldMiniSvg() {
  return `<svg class="freeze-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M12 2.8 4.5 5.6v5.6c0 4.6 3.1 8.6 7.5 10 4.4-1.4 7.5-5.4 7.5-10V5.6L12 2.8z"/></svg>`;
}

function streakDaysText(n) {
  return `${n} ${n === 1 ? "día" : "días"}`;
}

// Barra corta para la portada de cada prueba y la de inicio.
function streakBarHtml() {
  const s = computeStreak();
  let msg;
  if (!s.current && !s.total) msg = "Termina una práctica hoy y empieza tu racha.";
  else if (!s.current) msg = s.best > 1 ? `Tu mejor racha fue de ${streakDaysText(s.best)}. Hoy puedes empezar otra.` : "Termina una práctica hoy y empieza otra racha.";
  else if (s.todayDone) msg = s.next ? `¡Hoy ya sumaste! Próxima meta: ${streakDaysText(s.next)}.` : "¡Hoy ya sumaste!";
  else if (s.todayRest) msg = "Hoy es día de descanso en tu plan: tu racha está a salvo.";
  else msg = "Una práctica hoy mantiene tu racha.";
  const cls = s.todayDone ? "is-done" : s.current ? (s.todayRest ? "is-rest" : "is-risk") : "is-off";
  return `
    <a class="streak-bar ${cls} reveal" style="--i:0" href="#/progreso" data-route="" aria-label="Racha: ${streakDaysText(s.current)}. ${escapeHtml(msg)} Ver detalle en Mi progreso.">
      ${flameSvg()}
      <span class="streak-count"><strong>${s.current}</strong><span>${s.current === 1 ? "día" : "días"}</span></span>
      <span class="streak-msg">${escapeHtml(msg)}</span>
      ${s.freezes ? `<span class="streak-freezes" title="Comodines de racha">${shieldMiniSvg()}${s.freezes}</span>` : ""}
    </a>`;
}

// Panel con el calendario en Mi progreso.
function streakPanelHtml() {
  const s = computeStreak();
  const monday = mondayOf(Date.now());
  const start = addDays(monday, -28);
  const labels = {
    active: "Estudiaste",
    earned: "Estudiaste y ganaste un comodín",
    rest: "Descanso del plan",
    freeze: "Se usó un comodín",
    missed: "Día sin práctica",
    pending: "Hoy, todavía sin práctica",
    none: "Sin práctica"
  };
  const cells = [];
  for (let i = 0; i < 35; i++) {
    const d = addDays(start, i);
    const future = d > s.today;
    const st = future ? "future" : (s.states[d] || "none");
    const date = parseDay(d);
    const title = future ? "" : `${date.toLocaleDateString("es-CL", { weekday: "long", day: "numeric", month: "long" })}: ${labels[st] || ""}`;
    const mark = st === "active" || st === "earned" ? flameSvg("is-mini") : st === "freeze" ? shieldMiniSvg() : "";
    cells.push(`<span class="sc-day is-${st}${d === s.today ? " is-today" : ""}"${title ? ` title="${escapeHtml(title)}"` : ""}><em>${date.getDate()}</em>${mark}</span>`);
  }
  const head = WEEKDAYS_SHORT.map(d => `<span class="sc-head">${d}</span>`).join("");
  const monthName = (() => {
    const m = parseDay(s.today).toLocaleDateString("es-CL", { month: "long", year: "numeric" }).replace(" de ", " ");
    return m.charAt(0).toUpperCase() + m.slice(1);
  })();
  const kpi = (label, value, note) => `<div class="kpi"><span class="kpi-label">${label}</span><strong class="kpi-value">${value}</strong><span class="kpi-note">${note}</span></div>`;
  return `
    <section class="file-folder streak-panel" id="racha">
      <h3 class="file-heading"><span>Racha</span><span>Todas tus pruebas</span></h3>
      <div class="kpi-grid is-three">
        ${kpi("Racha actual", streakDaysText(s.current), s.todayDone ? "Hoy ya sumaste" : s.todayRest ? "Hoy descansas" : s.current ? "Practica hoy para mantenerla" : "Empieza hoy")}
        ${kpi("Mejor racha", streakDaysText(s.best), `${s.total} ${s.total === 1 ? "día" : "días"} con práctica`)}
        ${kpi("Comodines", `${s.freezes} de ${STREAK_MAX_FREEZES}`, "Cuidan tu racha si un día no puedes")}
      </div>
      <div class="streak-cal-box">
        <div class="streak-cal-top"><strong>${escapeHtml(monthName)}</strong><span>Últimas 5 semanas</span></div>
        <div class="streak-cal" role="img" aria-label="Calendario de las últimas 5 semanas: ${s.total} ${s.total === 1 ? "día" : "días"} con práctica">${head}${cells.join("")}</div>
        <ul class="streak-legend">
          <li>${flameSvg("is-mini")} Estudiaste</li>
          <li><span class="sc-dot is-rest"></span> Descanso del plan</li>
          <li>${shieldMiniSvg()} Comodín usado</li>
          <li><span class="sc-dot is-missed"></span> Día sin práctica</li>
        </ul>
      </div>
      <details class="streak-how">
        <summary>¿Cómo funciona la racha?</summary>
        <p>Un día suma cuando terminas una práctica, un ensayo o el diagnóstico, en cualquier prueba. Si un día no puedes, se usa un comodín y la racha sigue; ganas uno cada ${STREAK_FREEZE_EVERY} días seguidos (máximo ${STREAK_MAX_FREEZES}). Si tienes un plan de estudio, tus días de descanso no la cortan. Descansar también es parte de prepararse.</p>
      </details>
    </section>`;
}

// Línea que aparece en el resumen de la práctica o el ensayo cuando el día se acaba de sumar.
function streakResultHtml() {
  const f = streakFlash;
  streakFlash = null;
  if (!f || !f.n) return "";
  let text;
  if (f.n === 1) text = "¡Empezaste una racha! Vuelve mañana para el día 2.";
  else if (f.milestone) text = `¡${streakDaysText(f.n)} seguidos! Llegaste a una nueva meta.`;
  else text = `¡Racha de ${streakDaysText(f.n)}!`;
  if (f.earned) text += " Ganaste un protector de racha.";
  return `<p class="streak-flash${f.milestone ? " is-milestone" : ""}">${flameSvg()}<span>${escapeHtml(text)}</span></p>`;
}

// Para el panel del profesor: racha a partir de los días de todas las pruebas de un alumno.
function streakFromRows(rows) {
  const days = {};
  const rest = {};
  (rows || []).forEach(r => {
    Object.keys(r.days || {}).forEach(d => { days[d] = 1; });
    Object.keys(r.rest || {}).forEach(d => { rest[d] = 1; });
  });
  if (!Object.keys(days).length) return null;
  return computeStreak({ readOnly: true, src: { days, rest, plans: [] } });
}

ensureStreakFields();
