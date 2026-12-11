"use strict";

/* ============================================================================
   PRÁCTICA INTELIGENTE
   1. Repaso espaciado: una pregunta fallada vuelve al día siguiente; si la
      aciertas, vuelve en 3 días, luego en 7, 16 y 35. Al acertarla esa última
      vez queda dominada y sale del repaso. Si la fallas, empieza de nuevo.
   2. Preguntas a tu nivel: el resto de la práctica se elige con más peso en
      las preguntas que aciertas cerca de 7 de cada 10 veces (según tu nivel
      Elo del eje), con algunas más fáciles y más difíciles para variar.
   El estado vive en appStore.questionStats[id]: box (0–5) y due (AAAA-MM-DD).
   ============================================================================ */

const SRS_NEXT_GAP = { 1: 3, 2: 7, 3: 16, 4: 35 }; // días hasta el próximo repaso al llegar a cada caja
const SRS_MASTERED = 5;
const SRS_REVIEW_SHARE = 0.3; // hasta 30 % de la práctica es repaso
const SRS_TARGET_P = 0.65; // probabilidad de acierto buscada (≈ 2 de cada 3)

function srsDay(ts) {
  const d = new Date(ts);
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
}
function srsToday() {
  return srsDay(Date.now());
}
function srsAddDays(iso, n) {
  const [y, m, d] = iso.split("-").map(Number);
  return srsDay(new Date(y, m - 1, d + n).getTime());
}

// Estado de repaso de una pregunta. Para el historial anterior a esta función
// se deduce (sin escribir) a partir de errores y aciertos seguidos.
function srsState(qid) {
  const st = appStore.questionStats[qid];
  if (!st || !st.attempts) return { status: "new" };
  if (typeof st.box === "number") {
    if (st.box >= SRS_MASTERED) return { status: "mastered", box: st.box };
    if (!st.due) return { status: st.box === 0 && !st.wrong ? "known" : "mastered", box: st.box };
    return { status: "review", box: st.box, due: st.due };
  }
  if (!st.wrong) return { status: "known" }; // acertada sin fallar nunca
  const streak = st.streak || 0;
  if (streak === 0) return { status: "review", box: 0, due: srsToday() };
  const box = Math.min(streak, 4);
  const base = st.lastWrongAt ? srsDay(st.lastWrongAt) : srsToday();
  return { status: "review", box, due: srsAddDays(base, SRS_NEXT_GAP[box] || 3) };
}

// Se llama desde recordQuestionOutcome con la estadística ya actualizada.
function srsApplyOutcome(stat, qid, isCorrect, before) {
  const today = srsToday();
  if (!isCorrect) {
    stat.box = 0;
    stat.due = srsAddDays(today, 1);
  } else if (before.status === "review") {
    const box = (before.box || 0) + 1;
    stat.box = box;
    stat.due = box >= SRS_MASTERED ? null : srsAddDays(today, SRS_NEXT_GAP[box]);
  } else if (before.status === "new") {
    stat.box = 0; // acertada a la primera: conocida, fuera del repaso
    stat.due = null;
  }
  stat.seenAt = Date.now();
}

function srsIsDue(state, today = srsToday()) {
  return state.status === "review" && state.due <= today;
}

function srsDueList(topicKey) {
  const today = srsToday();
  return (QUESTIONS_BY_TOPIC[topicKey] || [])
    .map(q => ({ q, s: srsState(q.id) }))
    .filter(x => srsIsDue(x.s, today))
    .sort((a, b) => a.s.due.localeCompare(b.s.due) || a.s.box - b.s.box);
}

function srsDueCount(topicKey, withinDays = 0) {
  const limit = srsAddDays(srsToday(), withinDays);
  return (QUESTIONS_BY_TOPIC[topicKey] || []).filter(q => {
    const s = srsState(q.id);
    return s.status === "review" && s.due <= limit;
  }).length;
}

function srsTopicSummary(topicKey) {
  const out = { mastered: 0, review: 0, due: 0, seen: 0 };
  const today = srsToday();
  (QUESTIONS_BY_TOPIC[topicKey] || []).forEach(q => {
    const s = srsState(q.id);
    if (s.status === "new") return;
    out.seen += 1;
    if (s.status === "review") {
      out.review += 1;
      if (s.due <= today) out.due += 1;
    } else out.mastered += 1;
  });
  return out;
}

function srsExpected(qid, r) {
  const ri = typeof itemRating === "function" ? itemRating(qid) : 1150;
  return 1 / (1 + Math.pow(10, (ri - r) / 400));
}

// Muestreo ponderado sin reemplazo (orden reproducible con rng).
function weightedPick(list, weightOf, k, rng) {
  const pool = list.map(x => ({ x, w: Math.max(1e-6, weightOf(x)) }));
  const out = [];
  while (out.length < k && pool.length) {
    const total = pool.reduce((s, e) => s + e.w, 0);
    let t = rng() * total;
    let i = 0;
    while (i < pool.length - 1 && (t -= pool[i].w) > 0) i += 1;
    out.push(pool[i].x);
    pool.splice(i, 1);
  }
  return out;
}

// Cuotas por dificultad según el peso de cada nivel; lo que un nivel no alcanza a
// cubrir pasa a los demás.
function pickByLevel(list, fit, k, rng) {
  const groups = {};
  list.forEach(q => { (groups[q.level] || (groups[q.level] = [])).push(q); });
  const levels = Object.keys(groups);
  if (!levels.length || k <= 0) return [];
  const quota = {};
  levels.forEach(l => { quota[l] = 0; });
  let left = Math.min(k, list.length);
  while (left > 0) {
    const open = levels.filter(l => quota[l] < groups[l].length);
    if (!open.length) break;
    const w = open.map(l => fit(groups[l][0]));
    const total = w.reduce((a, b) => a + b, 0);
    // Reparto proporcional con restos mayores, respetando lo disponible.
    const raw = open.map((l, i) => (left * w[i]) / total);
    const give = raw.map(Math.floor);
    let rest = left - give.reduce((a, b) => a + b, 0);
    raw.map((x, i) => [x - give[i], i]).sort((a, b) => b[0] - a[0]).forEach(([, i]) => { if (rest > 0) { give[i] += 1; rest -= 1; } });
    let used = 0;
    open.forEach((l, i) => {
      const add = Math.min(give[i], groups[l].length - quota[l]);
      quota[l] += add;
      used += add;
    });
    left -= used;
    if (!used) break;
  }
  return levels.flatMap(l => shuffled(groups[l], rng).slice(0, quota[l]));
}

// Arma una práctica: repasos que tocan hoy + preguntas nuevas a tu nivel.
function smartSelect(topicKey, size, rng, opts = {}) {
  const pool = QUESTIONS_BY_TOPIC[topicKey] || [];
  const n = Math.min(size, pool.length);
  const lv = typeof getLevel === "function" ? getLevel(topicKey) : { r: 1000, n: 0 };
  const provisional = lv.n < (typeof LEVEL_PROVISIONAL === "number" ? LEVEL_PROVISIONAL : 15);
  const today = srsToday();
  const states = new Map(pool.map(q => [q.id, srsState(q.id)]));

  const dueAll = pool.filter(q => srsIsDue(states.get(q.id), today))
    .sort((a, b) => states.get(a.id).due.localeCompare(states.get(b.id).due) || states.get(a.id).box - states.get(b.id).box);
  const maxReview = opts.reviewFirst ? n : Math.ceil(n * SRS_REVIEW_SHARE);
  const review = dueAll.slice(0, maxReview);
  const chosen = new Set(review.map(q => q.id));

  // Lo que falta: primero preguntas nunca vistas, a tu nivel. Se reparte por
  // dificultad (no por pregunta) para que pese igual aunque haya pocas difíciles.
  const floor = provisional ? 0.35 : 0.08;
  const fit = q => {
    const p = srsExpected(q.id, lv.r);
    return Math.max(Math.exp(-Math.pow(p - SRS_TARGET_P, 2) / (2 * 0.15 * 0.15)), floor);
  };
  const fresh = pool.filter(q => !chosen.has(q.id) && states.get(q.id).status === "new");
  const freshPick = pickByLevel(fresh, fit, n - review.length, rng);
  freshPick.forEach(q => chosen.add(q.id));

  // Si ya viste todo: repasos que aún no tocan (los más próximos) y luego las conocidas, también a tu nivel.
  let extra = [];
  if (chosen.size < n) {
    const pending = pool.filter(q => !chosen.has(q.id) && states.get(q.id).status === "review")
      .sort((a, b) => states.get(a.id).due.localeCompare(states.get(b.id).due));
    extra = pending.slice(0, n - chosen.size);
    extra.forEach(q => chosen.add(q.id));
  }
  let known = [];
  if (chosen.size < n) {
    const rest = pool.filter(q => !chosen.has(q.id));
    // Las vistas hace más tiempo primero, ponderadas por nivel.
    const age = q => {
      const st = appStore.questionStats[q.id];
      const days = st && st.seenAt ? (Date.now() - st.seenAt) / 864e5 : 60;
      return fit(q) * (1 + Math.min(days, 60) / 10);
    };
    known = weightedPick(rest, age, n - chosen.size, rng);
  }

  const kindOf = {};
  review.forEach(q => { kindOf[q.id] = "review"; });
  freshPick.forEach(q => { kindOf[q.id] = "new"; });
  extra.forEach(q => { kindOf[q.id] = "review"; });
  known.forEach(q => { kindOf[q.id] = "seen"; });
  const questions = shuffled([...review, ...freshPick, ...extra, ...known], rng);
  const mix = { review: review.length + extra.length, fresh: freshPick.length, seen: known.length, r: lv.r, provisional };
  return { questions, kindOf, mix };
}

/* ------------------------------ Vista ------------------------------------------- */
function sessionMixText(session) {
  const m = session && session.mix;
  if (!m) return "";
  const bits = [];
  if (m.review) bits.push(`${m.review} de repaso`);
  if (m.fresh) bits.push(`${m.fresh} ${m.fresh === 1 ? "nueva" : "nuevas"} a tu nivel`);
  if (m.seen) bits.push(`${m.seen} ya ${m.seen === 1 ? "vista" : "vistas"}`);
  return bits.join(", ");
}

function sessionMixHtml(session) {
  const text = sessionMixText(session);
  if (!text) return "";
  const s = srsTopicSummary(session.topicKey);
  const tomorrow = srsDueCount(session.topicKey, 1) - srsDueCount(session.topicKey, 0);
  return `
    <div class="mix-summary">
      <p><strong>Esta práctica:</strong> ${escapeHtml(text)}.</p>
      <p>En este eje ya respondiste bien ${s.mastered} de ${(QUESTIONS_BY_TOPIC[session.topicKey] || []).length} preguntas y tienes ${s.review} en repaso${tomorrow > 0 ? ` (${tomorrow} vuelve${tomorrow === 1 ? "" : "n"} mañana)` : ""}.</p>
    </div>`;
}

function srsHowHtml() {
  return `
    <details class="srs-how">
      <summary>¿Cómo elige las preguntas?</summary>
      <p>Cada práctica mezcla hasta un 30 % de preguntas para repasar con preguntas nuevas a tu nivel: la mayoría son de las que aciertas alrededor de 2 de cada 3 veces, con algunas más fáciles y más difíciles. Cuando fallas una, vuelve al día siguiente; si la aciertas, vuelve en 3 días, después en 7, 16 y 35. Al acertarla esa última vez queda dominada. Repasar justo antes de olvidar es la forma más eficiente de recordar a largo plazo.</p>
    </details>`;
}
