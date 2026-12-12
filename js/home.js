"use strict";

/* ============================================================================
   ELEGIR PRUEBA E INICIO DE LA PRUEBA
   Elegir prueba (#/): tarjetas grandes, una por prueba.
   Inicio de la prueba (#/prueba): chips para cambiar de prueba, lo que toca
   hoy, los ejes como tarjetas con su avance, y una lista corta con el resto.
   ============================================================================ */

const pad2 = n => ("0" + n).slice(-2);

function examTitle(exam) {
  return String(exam.fullName || exam.name).replace(/\s*\(versión inicial\)\s*$/, "");
}

// Anillo de avance (0–100). Se dibuja con pathLength=100 para animarlo con CSS.
// bare: solo el dibujo (sin número), cuando el texto al lado ya lo dice.
function ringSvg(pct, label, bare = false) {
  const value = Math.max(0, Math.min(100, Math.round(pct || 0)));
  return `
    <span class="ring" role="img" aria-label="${escapeHtml(label)}: ${value} %">
      <svg viewBox="0 0 44 44" aria-hidden="true">
        <circle class="ring-track" cx="22" cy="22" r="18" pathLength="100"/>
        <circle class="ring-fill" cx="22" cy="22" r="18" pathLength="100" style="--p:${value}"/>
      </svg>
      ${bare ? "" : `<span class="ring-value">${value}<small>%</small></span>`}
    </span>`;
}

const ARROW = '<svg class="card-arrow" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13M13 6l6 6-6 6"/></svg>';

// Símbolo de cada eje o prueba en su tarjeta (texto fijo de la app; lo demás se escapa).
const TOPIC_GLYPHS = {
  numeros: "%", algebra: "x<sup>2</sup>", geometria: "△", probabilidad: "σ",
  localizar: "Aa", interpretar: "“ ”", evaluar: "✓",
  biologia: "ADN", quimica: "H<sub>2</sub>O", fisica: "F=ma",
  historia: "1810", ciudadania: "§", economia: "$"
};
function topicGlyph(topic) {
  return TOPIC_GLYPHS[topic.key] || escapeHtml((topic.name || "?").slice(0, 2));
}
const EXAM_CHIP = { m1: "M1", m2: "M2", lectora: "Lectora", ciencias: "Ciencias", historia: "Historia" };
// Símbolo grande de cada prueba en «Elegir prueba» (texto fijo de la app).
const EXAM_GLYPH = { m1: "M1", m2: "M2", lectora: "Aa", ciencias: "H<sub>2</sub>O", historia: "1810" };
const EXAM_HUE = { m1: "#2B54D9", m2: "#6A4BD6", lectora: "#D4572E", ciencias: "#1F8F5A", historia: "#B7791F" };
function examHue(exam) { return EXAM_HUE[exam.key] || "#2B54D9"; }
function examHref(r) { return r.active ? "#/prueba" : `?prueba=${r.exam.key}#/prueba`; }

// Fila de chips para cambiar de prueba, como las categorías de YouTube.
function examChipsHtml() {
  const list = summarizeAllExams();
  if (list.length < 2) return "";
  return `
    <nav class="chips" aria-label="Cambiar de prueba">
      ${list.map(r => `<a class="chip${r.active ? " is-on" : ""}" href="${examHref(r)}"${r.active ? ' aria-current="page" data-route=""' : ""} data-exam="${r.exam.key}">${escapeHtml(EXAM_CHIP[r.exam.key] || r.exam.code || r.exam.key)}</a>`).join("")}
      <a class="chip is-ghost" href="#/" data-route="">Todas</a>
    </nav>`;
}

/* ---------------------------------------------------------------- Elegir prueba (#/) */
function renderHomeView() {
  focusedQuestionId = null;
  const summary = summarizeAllExams();
  const cards = summary.map(r => {
    const exam = r.exam;
    const minutes = Math.round(exam.seconds / 60);
    let status = "";
    if (r.estimate !== null) status = `Último ensayo ~${r.estimate} pts`;
    else if (r.practices) status = `${r.practices} práctica${r.practices === 1 ? "" : "s"}`;
    if (r.rank) status = r.rank;
    return `
      <a class="exam-card pin${r.active ? " is-active" : ""}" style="--axis:${examHue(exam)}" href="${examHref(r)}" data-exam="${exam.key}"${r.active ? ' data-route=""' : ""}>
        <span class="pin-art" aria-hidden="true"><span class="pin-glyph exam-code">${EXAM_GLYPH[exam.key] || escapeHtml(exam.code || exam.key.toUpperCase())}</span>${r.active && (r.practices || r.sims) ? '<span class="pin-badge exam-card-tag">Continuar</span>' : ""}</span>
        <span class="pin-body exam-card-body">
          <strong class="pin-title">${escapeHtml(EXAM_CHIP[exam.key] === exam.code ? examTitle(exam) : exam.shortName || examTitle(exam))}</strong>
          <span class="pin-meta exam-card-meta">${escapeHtml(status || `${exam.topics.length} ejes · ensayo de ${minutes} min`)}</span>
        </span>
      </a>`;
  }).join("");

  mainContainer.innerHTML = `
    <section class="view home-view" aria-labelledby="home-title">
      <header class="page-head">
        <h2 id="home-title">¿Qué vas a preparar?</h2>
        <p>Elige una prueba. Puedes cambiarla cuando quieras.</p>
      </header>
      <div class="pin-grid exam-grid">${cards}</div>
      ${typeof welcomeHtml === "function" ? welcomeHtml() : ""}
    </section>`;
}

/* ---------------------------------------------------------------- Inicio de la prueba (#/prueba) */
function renderExamView() {
  focusedQuestionId = null;
  const p = computeProgress();
  const minutes = Math.round(SIMULATION_SECONDS / 60);
  const simTotal = TOPICS.reduce((n, t) => n + (t.simQuota || 0), 0);

  const axisCards = TOPICS.map((topic, idx) => {
    const t = p.topics[idx];
    const lv = typeof getLevel === "function" ? getLevel(topic.key) : null;
    const due = typeof srsDueCount === "function" ? srsDueCount(topic.key) : 0;
    const seen = friendlySeen(t.seen, t.bankSize);
    const pct = Math.max(0, Math.min(100, Math.round(t.coverage || 0)));
    return `
      <a class="axis-card pin" style="--axis:${topic.color}" href="#/eje/${idx}" data-route="">
        <span class="pin-art" aria-hidden="true">
          <span class="pin-glyph">${topicGlyph(topic)}</span>
          ${due ? `<span class="pin-badge axis-card-due">${due} para repasar hoy</span>` : ""}
        </span>
        <span class="pin-body">
          <h3 class="pin-title">${escapeHtml(topic.name)}</h3>
          ${lv && lv.n ? `<span class="pin-meta axis-card-level">${rankSealHtml(lv.r, "is-small")}${escapeHtml(rankFor(lv.r).name)}</span>` : `<span class="pin-meta">${escapeHtml(t.seen ? seen : "Sin empezar")}</span>`}
          <span class="pin-bar" role="img" aria-label="${escapeHtml(seen)}"><i style="--p:${pct}"></i></span>
        </span>
      </a>`;
  }).join("");

  const sim = peekSimulationSession();
  let simNote = `${simTotal} preguntas · ${minutes} min`;
  if (sim && !sim.completed) {
    const left = Math.max(0, Math.ceil((sim.deadline - Date.now()) / 1000));
    simNote = `En curso · quedan ${formatTime(left)}`;
  }
  const progressNote = p.lastEstimate !== null ? `Último ensayo ~${p.lastEstimate} pts`
    : p.accuracy !== null ? friendlyAccuracy(p.accuracy)
    : "Tu avance por eje";
  const row = rowLinkHtml;
  const ico = d => d;

  mainContainer.innerHTML = `
    <section class="view exam-view feed">
      ${examChipsHtml()}
      <header class="page-head">
        <h2>${escapeHtml(examTitle(EXAM))}</h2>
      </header>

      ${typeof streakBarHtml === "function" ? streakBarHtml() : ""}
      ${typeof assignmentsCardHtml === "function" ? assignmentsCardHtml() : ""}
      ${typeof todayCardHtml === "function" ? todayCardHtml() : ""}

      <section class="feed-sec" aria-labelledby="axes-title">
        <h3 class="sec-title" id="axes-title">Practica por eje</h3>
        <div class="pin-grid axis-grid">${axisCards}</div>
      </section>

      <section class="feed-sec" aria-labelledby="more-title">
        <h3 class="sec-title" id="more-title">Más</h3>
        <div class="row-list mode-grid">
          ${row("#/ensayo", ico("M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 2.5M9.5 2.5h5"), "Ensayo completo", simNote, " is-primary")}
          ${row("#/progreso", ico("M4 19h16M6 16l4-5 3 3 5-7"), "Mi progreso", progressNote)}
          ${typeof readyCardNote === "function" ? row("#/listo", ico("M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z"), "¿Estoy listo?", readyCardNote()) : ""}
          ${typeof getBook === "function" && getBook() ? bookCardHtml() : ""}
          ${typeof teacherEntryCardHtml === "function" ? teacherEntryCardHtml(0) : ""}
          ${typeof courseEntryCardHtml === "function" ? courseEntryCardHtml(0) : ""}
        </div>
      </section>
      ${typeof planStripHtml === "function" ? planStripHtml() : ""}
    </section>`;
}

// Fila de la lista «Más»: ícono, nombre, una línea de detalle y flecha.
function rowLinkHtml(href, iconPath, title, note, cls = "") {
  return `
    <a class="mode-card row-link${cls}" href="${href}" data-route="">
      <span class="row-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="${iconPath}"/></svg></span>
      <span class="row-text"><strong>${escapeHtml(title)}</strong><span>${escapeHtml(note)}</span></span>
      ${ARROW}
    </a>`;
}

function bookCardHtml() {
  const all = bookSections();
  const done = all.filter(x => isRead(x.sec.id)).length;
  const book = getBook();
  return `
    <a class="book-card row-link" href="#/libro" data-route="">
      <span class="row-icon" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5z"/></svg></span>
      <span class="row-text"><strong>${escapeHtml(book.title)}</strong><span>Teoría y ejercicios · ${done} de ${all.length} leídas</span></span>
      ${ARROW}
    </a>`;
}

function backArrow() {
  return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H6M11 6l-6 6 6 6"/></svg>';
}

// Encabezado común de las vistas internas (eje, ensayo, progreso).
function viewHeadHtml({ back = "#/prueba", backLabel, kicker, title, lede = "", extra = "" }) {
  return `
    <header class="view-head is-compact">
      <a class="back-link" href="${back}" data-route="">${backArrow()}${escapeHtml(backLabel || EXAM.shortName || EXAM.name)}</a>
      ${kicker ? `<p class="view-kicker">${kicker}</p>` : ""}
      <h2>${escapeHtml(title)}</h2>
      ${lede ? `<p class="view-lede">${lede}</p>` : ""}
      ${extra}
    </header>`;
}
