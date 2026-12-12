"use strict";

/* ============================================================================
   INICIO Y PORTADA DE CADA PRUEBA
   Inicio: presentación breve y las pruebas como tarjetas.
   Prueba: sus ejes como tarjetas, más el ensayo completo y Mi progreso.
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

function renderHomeView() {
  focusedQuestionId = null;
  const summary = summarizeAllExams();

  const cards = summary.map((r, i) => {
    const exam = r.exam;
    const minutes = Math.round(exam.seconds / 60);
    let status = "Sin empezar";
    if (r.estimate !== null) status = `Último ensayo ~${r.estimate} pts`;
    else if (r.practices) status = `${r.practices} práctica${r.practices === 1 ? "" : "s"}`;
    if (r.rank) status = `${r.rank}${r.estimate !== null ? ` · ~${r.estimate} pts` : ""}`;
    const href = r.active ? "#/prueba" : `?prueba=${exam.key}#/prueba`;
    return `
      <a class="exam-card rail-card${r.active ? " is-active" : ""}" style="--hue:${railExamHue(exam)}" href="${href}" data-exam="${exam.key}"${r.active ? ' data-route=""' : ""}>
        <span class="rail-art" aria-hidden="true"><span class="exam-code rail-glyph">${escapeHtml(exam.code || exam.key.toUpperCase())}</span></span>
        <span class="exam-card-body">
          <strong>${escapeHtml(examTitle(exam))}</strong>
          <span class="exam-card-blurb">${escapeHtml(exam.blurb || "")}</span>
          <span class="exam-card-meta">${exam.topics.length} ejes, ensayo de ${minutes} min</span>
          <em class="exam-card-status">${escapeHtml(status)}</em>
        </span>
        ${r.active && (r.practices || r.sims) ? '<span class="exam-card-tag">Continuar</span>' : ""}
        <span class="rail-pill">${r.active && (r.practices || r.sims) ? "Seguir" : "Elegir"}${ARROW}</span>
      </a>`;
  }).join("");

  mainContainer.innerHTML = `
    <section class="view home-view" aria-labelledby="home-title">
      ${typeof streakBarHtml === "function" ? streakBarHtml() : ""}
      <section class="rail rail-exams" aria-labelledby="home-title">
        <h2 class="rail-title" id="home-title">Elige tu prueba</h2>
        <div class="rail-track exam-grid">${cards}</div>
      </section>
      <ol class="how-steps reveal" style="--i:6" aria-label="Cómo funciona">
        <li><span>01</span>Elige una prueba</li>
        <li><span>02</span>Practica eje por eje</li>
        <li><span>03</span>Rinde un ensayo y mira tu avance</li>
      </ol>
      ${typeof welcomeHtml === "function" ? welcomeHtml() : ""}
    </section>`;  if (typeof mountRails === "function") mountRails(mainContainer);
}

function renderExamView() {
  focusedQuestionId = null;
  const p = computeProgress();
  const minutes = Math.round(SIMULATION_SECONDS / 60);
  const simTotal = TOPICS.reduce((n, t) => n + (t.simQuota || 0), 0);

  const axisCards = TOPICS.map((topic, idx) => {
    const t = p.topics[idx];
    const accuracy = friendlyAccuracy(t.accuracy);
    const lv = typeof getLevel === "function" ? getLevel(topic.key) : null;
    const levelLine = lv && lv.n ? `<span class="axis-card-level">${rankSealHtml(lv.r, "is-small")}Nivel ${escapeHtml(rankFor(lv.r).name)}</span>` : "";
    return `
      <a class="axis-card rail-card" style="--axis:${topic.color};--hue:color-mix(in oklab, ${topic.color} 55%, #fff)" href="#/eje/${idx}" data-route="">
        <span class="rail-art" aria-hidden="true"><span class="rail-glyph">${railTopicGlyph(topic)}</span></span>
        <h3>${escapeHtml(topic.name)}</h3>
        <p>${escapeHtml(topic.desc || "")}</p>
        ${levelLine}
        ${typeof srsDueCount === "function" && srsDueCount(topic.key) ? `<span class="axis-card-due">${srsDueCount(topic.key)} para repasar hoy</span>` : ""}
        <span class="axis-card-foot">
          <span class="axis-card-stats"><strong>${escapeHtml(accuracy)}</strong><span>${escapeHtml(friendlySeen(t.seen, t.bankSize))}</span></span>
          ${ringSvg(t.coverage, friendlySeen(t.seen, t.bankSize), true)}
        </span>
        <span class="rail-pill">Practicar${ARROW}</span>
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

  mainContainer.innerHTML = `
    <section class="view exam-view">
      <header class="view-head reveal" style="--i:0">
        <a class="back-link" href="#/" data-route="">${backArrow()}Inicio</a>
        <p class="view-kicker">${escapeHtml(EXAM.code || "")} · ${TOPICS.length} ejes</p>
        <h2>${escapeHtml(examTitle(EXAM))}</h2>
        <p class="view-lede">Elige un eje para practicar, o rinde un ensayo completo con cronómetro.</p>
      </header>

      ${typeof streakBarHtml === "function" ? streakBarHtml() : ""}
      ${typeof assignmentsCardHtml === "function" ? assignmentsCardHtml() : ""}
      ${typeof todayCardHtml === "function" ? todayCardHtml() : ""}

      <section class="rail rail-axes" aria-labelledby="axes-title">
        <h2 class="rail-title" id="axes-title">Elige un eje</h2>
        <div class="rail-track axis-grid">${axisCards}</div>
      </section>

      ${typeof getBook === "function" && getBook() ? bookCardHtml(TOPICS.length + 1) : ""}

      <div class="mode-grid">
        <a class="mode-card is-primary reveal" style="--i:${TOPICS.length + 1}" href="#/ensayo" data-route="">
          <span class="mode-card-kicker">Modo examen</span>
          <strong>Ensayo completo</strong>
          <span>${escapeHtml(simNote)}</span>
          ${ARROW}
        </a>
        <a class="mode-card reveal" style="--i:${TOPICS.length + 2}" href="#/progreso" data-route="">
          <span class="mode-card-kicker">Resumen</span>
          <strong>Mi progreso</strong>
          <span>${escapeHtml(progressNote)}</span>
          ${ARROW}
        </a>
        ${typeof readyCardNote === "function" ? `
        <a class="mode-card reveal" style="--i:${TOPICS.length + 3}" href="#/listo" data-route="">
          <span class="mode-card-kicker">Tu meta</span>
          <strong>¿Estoy listo?</strong>
          <span>${escapeHtml(readyCardNote())}</span>
          ${ARROW}
        </a>` : ""}
        ${typeof teacherEntryCardHtml === "function" ? teacherEntryCardHtml(TOPICS.length + 4) : ""}
        ${typeof courseEntryCardHtml === "function" ? courseEntryCardHtml(TOPICS.length + 4) : ""}
      </div>
      ${typeof planStripHtml === "function" ? planStripHtml() : ""}
    </section>`;  if (typeof mountRails === "function") mountRails(mainContainer);
}

function bookCardHtml(i) {
  const all = bookSections();
  const done = all.filter(x => isRead(x.sec.id)).length;
  const book = getBook();
  const ready = book.chapters.filter(c => c.units.length).map(c => c.title).join(", ");
  return `
    <a class="book-card reveal" style="--i:${i}" href="#/libro" data-route="">
      <span class="book-card-spine" aria-hidden="true"></span>
      <span class="book-card-body">
        <span class="mode-card-kicker">Libro · teoría y ejercicios</span>
        <strong>${escapeHtml(book.title)}</strong>
        <span>${all.length} secciones${ready ? ` · ${escapeHtml(ready)}` : ""} · ${done} leídas</span>
      </span>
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
