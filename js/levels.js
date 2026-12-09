"use strict";

/* ============================================================================
   NIVELES (estilo Elo, como en el ajedrez)
   Cada eje tiene su propio nivel, que parte en 1000. Cada pregunta tiene una
   dificultad en la misma escala. Acertar una difícil sube mucho; fallar una
   fácil baja mucho; si está a tu nivel, el cambio es parejo. Las primeras
   preguntas mueven mucho el nivel (para ubicarte rápido) y luego se calma.
   ============================================================================ */

const LEVEL_START = 1000;
const LEVEL_PROVISIONAL = 15; // preguntas antes de que el nivel deje de ser provisional
const LEVEL_LOG_MAX = 80;

const RANKS = [
  { min: -Infinity, name: "Aprendiz",   mark: "I" },   // escudo con un brote
  { min: 900,       name: "Estudiante", mark: "II" },  // libro abierto
  { min: 1100,      name: "Avanzado",   mark: "III" }, // libro y estrella
  { min: 1300,      name: "Sabio",      mark: "IV" },  // búho
  { min: 1500,      name: "Gran Sabio", mark: "V" },   // búho y laureles
  { min: 1700,      name: "Maestro",    mark: "VI" }   // búho, laureles y corona
];

// Dificultad de cada pregunta según su nivel en el banco.
const ITEM_RATING = { "básica": 850, "intermedia": 1150, "alta": 1450, "avanzada": 1450 };

function rankFor(r) {
  let idx = 0;
  RANKS.forEach((rk, i) => { if (r >= rk.min) idx = i; });
  const rank = RANKS[idx];
  const next = RANKS[idx + 1] || null;
  const floor = idx === 0 ? 700 : rank.min;
  const progress = next ? Math.max(0, Math.min(1, (r - floor) / (next.min - floor))) : 1;
  return { idx, name: rank.name, mark: rank.mark, next, progress };
}

function getLevel(topicKey) {
  const all = appStore.levels || (appStore.levels = {});
  return all[topicKey] || { r: LEVEL_START, n: 0, peak: LEVEL_START, log: [] };
}

function itemRating(qid) {
  const q = QUESTION_BY_ID[qid];
  return ITEM_RATING[q && q.level] || 1150;
}

// Factor K: 64 al comienzo, ~33 tras 15 preguntas, ~16 a la larga.
function kFactor(n) {
  return 16 + 48 * Math.exp(-n / 15);
}

function applyLevelOutcome(topicKey, qid, isRight) {
  const lv = Object.assign({}, getLevel(topicKey));
  const expected = 1 / (1 + Math.pow(10, (itemRating(qid) - lv.r) / 400));
  let delta = Math.round(kFactor(lv.n) * ((isRight ? 1 : 0) - expected));
  if (isRight && delta < 1) delta = 1; // acertar siempre suma algo
  const before = lv.r;
  lv.r = Math.max(100, before + delta);
  lv.n += 1;
  lv.peak = Math.max(lv.peak || LEVEL_START, lv.r);
  lv.log = (lv.log || []).concat([[Date.now(), lv.r]]).slice(-LEVEL_LOG_MAX);
  appStore.levels[topicKey] = lv;
  const rb = rankFor(before).idx, ra = rankFor(lv.r).idx;
  return { delta: lv.r - before, before, after: lv.r, rankUp: ra > rb ? rankFor(lv.r) : null };
}

// Califica una pregunta una sola vez por sesión. Devuelve el cambio o null.
function rateSessionItem(session, item) {
  const response = session.responses[item.id];
  if (response === undefined) return null;
  session.rated = session.rated || {};
  if (session.rated[item.id] !== undefined) return null;
  session.levelStart = session.levelStart || {};
  if (session.levelStart[item.topic] === undefined) session.levelStart[item.topic] = getLevel(item.topic).r;
  const res = applyLevelOutcome(item.topic, item.id, response === item.correctShuffled);
  session.rated[item.id] = res.delta;
  return res;
}

function overallLevel(levels) {
  const src = levels || appStore.levels || {};
  const played = TOPICS.map(t => src[t.key]).filter(lv => lv && lv.n);
  if (!played.length) return null;
  const n = played.reduce((s, lv) => s + lv.n, 0);
  // Los ejes sin jugar cuentan con el nivel inicial: el nivel general exige practicar todos.
  const r = Math.round(TOPICS.reduce((s, t) => s + ((src[t.key] && src[t.key].n) ? src[t.key].r : LEVEL_START), 0) / TOPICS.length);
  return { r, n };
}

// Escudos de rango: todos del mismo color; cambia el emblema y su adorno.
const SHIELD_BODY = "M24 10 L37 15 V28 C37 37 31.5 44 24 48 C16.5 44 11 37 11 28 V15 Z";
const SHIELD_INNER = "M24 13 L34.5 17 V28 C34.5 35.5 30 41.5 24 45 C18 41.5 13.5 35.5 13.5 28 V17 Z";
const EMBLEM_SPROUT = '<path class="sh-line" d="M24 39 V29 M19 39 H29"/><path class="sh-line" d="M24 32 C20 32 18.5 29 18.5 26.5 C21.5 26.5 24 28.5 24 32 Z M24 30 C28 30 29.5 27 29.5 24.5 C26.5 24.5 24 26.5 24 30 Z"/>';
const EMBLEM_BOOK = '<path class="sh-line" d="M17 25 C19.8 24 22 24.5 24 26 C26 24.5 28.2 24 31 25 V36 C28.2 35 26 35.5 24 37 C22 35.5 19.8 35 17 36 Z M24 26 V37"/>';
const EMBLEM_STAR = '<path class="sh-fill" d="M24 17.2 L25 19.6 L27.5 19.7 L25.6 21.3 L26.2 23.7 L24 22.4 L21.8 23.7 L22.4 21.3 L20.5 19.7 L23 19.6 Z"/>';
const EMBLEM_OWL = '<path class="sh-line" d="M18.5 37 V27 L19.8 22.2 L22.3 24.6 H25.7 L28.2 22.2 L29.5 27 V37 Z M16.5 37.2 H31.5"/><circle class="sh-line" cx="21.7" cy="28.6" r="2.3"/><circle class="sh-line" cx="26.3" cy="28.6" r="2.3"/><circle class="sh-fill" cx="21.7" cy="28.6" r=".9"/><circle class="sh-fill" cx="26.3" cy="28.6" r=".9"/><path class="sh-fill" d="M24 30.6 L22.9 32.2 H25.1 Z"/>';
const LAUREL_SIDE = '<path class="sh-out" d="M12 50 C6 44 4.5 33 7.5 22"/><g class="sh-leaf"><ellipse cx="8.2" cy="45" rx="1.5" ry="3" transform="rotate(-50 8.2 45)"/><ellipse cx="5.8" cy="39" rx="1.5" ry="3" transform="rotate(-25 5.8 39)"/><ellipse cx="5" cy="32.5" rx="1.5" ry="3" transform="rotate(-5 5 32.5)"/><ellipse cx="5.6" cy="26" rx="1.5" ry="3" transform="rotate(15 5.6 26)"/></g>';
const LAURELS = LAUREL_SIDE + '<g transform="translate(48 0) scale(-1 1)">' + LAUREL_SIDE + "</g>";
const CROWN = '<path class="sh-crown" d="M17 9 L16.5 3 L20.5 6 L24 1.5 L27.5 6 L31.5 3 L31 9 Z"/>';
const RANK_SHIELDS = [
  { solid: false, inner: false, emblem: EMBLEM_SPROUT, extra: "" },
  { solid: false, inner: true,  emblem: EMBLEM_BOOK, extra: "" },
  { solid: false, inner: true,  emblem: EMBLEM_BOOK + EMBLEM_STAR, extra: "" },
  { solid: true,  inner: true,  emblem: EMBLEM_OWL, extra: "" },
  { solid: true,  inner: true,  emblem: EMBLEM_OWL, extra: LAURELS },
  { solid: true,  inner: true,  emblem: EMBLEM_OWL, extra: LAURELS + CROWN }
];

function rankSealHtml(r, extraClass = "") {
  const rk = rankFor(r);
  const sh = RANK_SHIELDS[rk.idx];
  return `<span class="rank-seal rank-${rk.idx}${sh.solid ? " is-solid" : ""}${extraClass ? " " + extraClass : ""}" aria-hidden="true">` +
    `<svg viewBox="0 0 48 52">${sh.extra}<path class="sh-body" d="${SHIELD_BODY}"/>` +
    `${sh.inner ? `<path class="sh-inner" d="${SHIELD_INNER}"/>` : ""}${sh.emblem}</svg></span>`;
}

function levelValueText(lv) {
  return `${lv.r}${lv.n < LEVEL_PROVISIONAL ? "?" : ""}`;
}

// Insignia de nivel de un eje (cabecera de la práctica).
function levelChipHtml(topicKey) {
  const lv = getLevel(topicKey);
  const rk = rankFor(lv.r);
  const provisional = lv.n < LEVEL_PROVISIONAL;
  const nextText = rk.next ? `${rk.next.min - lv.r} para ${rk.next.name}` : "Rango máximo";
  return `
    <div class="level-chip" id="level-chip" data-topic="${escapeHtml(topicKey)}">
      ${rankSealHtml(lv.r)}
      <div class="level-chip-body">
        <span class="level-chip-name">${escapeHtml(rk.name)} <strong>${levelValueText(lv)}</strong></span>
        <span class="level-bar" role="img" aria-label="Avance hacia el siguiente rango: ${Math.round(rk.progress * 100)} %"><span style="transform:scaleX(${rk.progress.toFixed(3)})"></span></span>
        <span class="level-chip-note">${provisional ? `Nivel provisional · ${LEVEL_PROVISIONAL - lv.n} preguntas para fijarlo` : escapeHtml(nextText)}</span>
      </div>
    </div>`;
}

function refreshLevelChip() {
  const chip = document.getElementById("level-chip");
  if (!chip) return;
  chip.outerHTML = levelChipHtml(chip.getAttribute("data-topic"));
}

function deltaText(d) {
  return d > 0 ? `+${d}` : d < 0 ? `−${Math.abs(d)}` : "±0";
}

function deltaBadgeHtml(d) {
  if (d === undefined || d === null) return "";
  return `<span class="elo-delta ${d > 0 ? "is-up" : d < 0 ? "is-down" : ""}" title="Cambio en tu nivel">${deltaText(d)}</span>`;
}

// Muestra el cambio junto a la pregunta, actualiza la insignia y avisa si subió de rango.
function announceLevelChange(cardEl, res) {
  if (!res) return;
  const actions = cardEl && cardEl.querySelector(".card-actions");
  if (actions && !actions.querySelector(".elo-delta")) {
    actions.insertAdjacentHTML("afterbegin", deltaBadgeHtml(res.delta));
  }
  refreshLevelChip();
  if (res.rankUp) showLevelToast(res.rankUp, res.after);
}

let levelToastTimer = null;
function showLevelToast(rank, r) {
  let el = document.getElementById("level-toast");
  if (el) el.remove();
  el = document.createElement("div");
  el.id = "level-toast";
  el.className = "level-toast";
  el.setAttribute("role", "status");
  el.innerHTML = `${rankSealHtml(r)}<div><span>¡Subiste de rango!</span><strong>${escapeHtml(rank.name)}</strong></div>`;
  document.body.appendChild(el);
  requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("is-shown")));
  clearTimeout(levelToastTimer);
  levelToastTimer = setTimeout(() => {
    el.classList.remove("is-shown");
    setTimeout(() => el.remove(), 400);
  }, 3200);
}

// Resumen de cambios de nivel por eje al cerrar una práctica o un ensayo.
function levelSummaryHtml(session) {
  const start = session.levelStart || {};
  const rows = TOPICS.filter(t => start[t.key] !== undefined).map(t => {
    const lv = getLevel(t.key);
    const d = lv.r - start[t.key];
    const before = rankFor(start[t.key]), after = rankFor(lv.r);
    const moved = after.idx !== before.idx ? ` · ${after.idx > before.idx ? "subiste a" : "bajaste a"} ${escapeHtml(after.name)}` : "";
    return `<li>${rankSealHtml(lv.r, "is-small")}<span>${escapeHtml(t.name)}</span><strong>${levelValueText(lv)}</strong>${deltaBadgeHtml(d)}<em>${escapeHtml(after.name)}${moved}</em></li>`;
  }).join("");
  return rows ? `<ul class="level-summary">${rows}</ul>` : "";
}

// Sección «Tu nivel» de Mi progreso.
function levelPanelHtml() {
  const ov = overallLevel();
  const cards = TOPICS.map((t, idx) => {
    const lv = getLevel(t.key);
    const rk = rankFor(lv.r);
    return `
      <button type="button" class="level-card" data-go-topic="${idx}" style="--axis:${t.color}">
        ${rankSealHtml(lv.r)}
        <span class="level-card-body">
          <span class="level-card-topic">${escapeHtml(t.name)}</span>
          <strong>${lv.n ? `${escapeHtml(rk.name)} · ${levelValueText(lv)}` : "Sin nivel aún"}</strong>
          <span class="level-bar"><span style="transform:scaleX(${(lv.n ? rk.progress : 0).toFixed(3)})"></span></span>
          <span class="level-card-note">${lv.n ? (rk.next ? `${rk.next.min - lv.r} para ${escapeHtml(rk.next.name)}` : "Rango máximo") : "Practica este eje para ubicarte"}</span>
        </span>
      </button>`;
  }).join("");
  const ladder = RANKS.map((rk, i) => {
    const current = ov && rankFor(ov.r).idx === i;
    return `<li class="${current ? "is-current" : ""}">${rankSealHtml(i === 0 ? 800 : rk.min, "is-small")}<span>${escapeHtml(rk.name)}<small>${i === 0 ? "menos de 900" : rk.min + (RANKS[i + 1] ? `–${RANKS[i + 1].min - 1}` : " o más")}</small></span></li>`;
  }).join("");
  const head = ov
    ? `<div class="level-overall">${rankSealHtml(ov.r, "is-big")}<div><span class="kpi-label">Nivel general</span><strong>${escapeHtml(rankFor(ov.r).name)} · ${ov.r}</strong><span class="kpi-note">Promedio de tus ${TOPICS.length} ejes · ${ov.n} preguntas con nivel</span></div></div>`
    : `<p class="empty-stat">Todos parten en ${LEVEL_START} (Estudiante). Responde preguntas en las prácticas o en un ensayo y tu nivel se ajusta solo: acertar una difícil sube mucho, fallar una fácil baja.</p>`;
  return `
    <section class="file-folder level-panel">
      <h3 class="file-heading"><span>Tu nivel</span><span>Como en el ajedrez</span></h3>
      ${head}
      <div class="level-grid">${cards}</div>
      <details class="level-ladder">
        <summary>Rangos y cómo funciona</summary>
        <ol>${ladder}</ol>
        <p>Cada pregunta tiene una dificultad: básica ${ITEM_RATING["básica"]}, intermedia ${ITEM_RATING["intermedia"]} y alta ${ITEM_RATING["alta"]}. Si aciertas una más difícil que tu nivel, sube harto; si fallas una más fácil, baja harto. Tus primeras ${LEVEL_PROVISIONAL} preguntas de cada eje mueven mucho el nivel (aparece con «?») para ubicarte rápido; después los cambios son de pocos puntos.</p>
      </details>
    </section>`;
}
