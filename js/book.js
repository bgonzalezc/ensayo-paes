"use strict";

/* ============================================================================
   LIBRO: índice por capítulos y lectura sección por sección.
   Los datos vienen de data/libro/<prueba>.js (window.PAES_BOOK).
   Lo leído se guarda en appStore.bookRead = { [id de sección]: fecha }.
   ============================================================================ */

function getBook() {
  return window.PAES_BOOK && window.PAES_BOOK.exam === EXAM.key ? window.PAES_BOOK : null;
}

function bookSections(book = getBook()) {
  const list = [];
  if (!book) return list;
  book.chapters.forEach(ch => ch.units.forEach(u => u.sections.forEach(s => list.push({ ch, unit: u, sec: s }))));
  return list;
}

function findBookSection(id) {
  return bookSections().find(x => x.sec.id === id) || null;
}

function bookChapterForTopic(topicKey) {
  const book = getBook();
  return book ? book.chapters.find(ch => ch.topic === topicKey && ch.units.length) || null : null;
}

function isRead(id) {
  return Boolean(appStore.bookRead && appStore.bookRead[id]);
}

function markRead(id) {
  if (!appStore.bookRead) appStore.bookRead = {};
  if (appStore.bookRead[id]) return;
  appStore.bookRead[id] = Date.now();
  saveStore();
}

const CHECK_SVG = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg>';

/* ------------------------------------------------------------- Índice */
function renderBookView() {
  focusedQuestionId = null;
  const book = getBook();
  if (!book) { selectTab("exam"); return; }
  const all = bookSections(book);
  const done = all.filter(x => isRead(x.sec.id)).length;
  const next = all.find(x => !isRead(x.sec.id)) || all[0];
  let i = 0;

  const chapters = book.chapters.map(ch => {
    if (!ch.units.length) {
      return `
        <section class="book-chapter is-soon reveal" style="--i:${++i}">
          <header class="book-chapter-head">
            <span class="book-chapter-num">Capítulo ${ch.roman}</span>
            <h3>${escapeHtml(ch.title)}</h3>
            <span class="soon-tag">Próximamente</span>
          </header>
        </section>`;
    }
    const units = ch.units.map(u => `
      <div class="book-unit">
        <h4><span>${u.n}</span>${escapeHtml(u.title)}</h4>
        <ol class="book-toc">
          ${u.sections.map(s => `
            <li>
              <a href="#/libro/${s.id}" data-route="" class="${isRead(s.id) ? "is-read" : ""}">
                <span class="toc-id">${s.id}</span>
                <span class="toc-title">${escapeHtml(s.title)}</span>
                <span class="toc-state" aria-label="${isRead(s.id) ? "Leída" : "Sin leer"}">${isRead(s.id) ? CHECK_SVG : ""}</span>
              </a>
            </li>`).join("")}
        </ol>
      </div>`).join("");
    return `
      <section class="book-chapter reveal" style="--i:${++i}">
        <header class="book-chapter-head">
          <span class="book-chapter-num">Capítulo ${ch.roman}</span>
          <h3>${escapeHtml(ch.title)}</h3>
          <p>${escapeHtml(ch.intro || "")}</p>
        </header>
        <div class="book-units">${units}</div>
      </section>`;
  }).join("");

  const pct = all.length ? Math.round((done / all.length) * 100) : 0;
  mainContainer.innerHTML = `
    <section class="view book-view">
      ${viewHeadHtml({
        kicker: `Libro // ${escapeHtml(EXAM.code || "")}`,
        title: book.title,
        lede: "Teoría breve, ejemplos resueltos y ejercicios con su respuesta. Lee una sección y practícala en el banco."
      })}
      <div class="book-progress reveal" style="--i:1">
        <div>
          <strong>${done} de ${all.length}</strong>
          <span>secciones leídas</span>
        </div>
        <div class="meter" role="img" aria-label="${pct} por ciento del libro leído"><span style="width:${pct}%"></span></div>
        <a class="submit-button book-continue" href="#/libro/${next.sec.id}" data-route="">${done ? "Seguir leyendo" : "Empezar a leer"} · ${next.sec.id}</a>
      </div>
      ${chapters}
    </section>`;
}

/* ------------------------------------------------------------- Bloques */
function blockHtml(b, ctx) {
  switch (b.t) {
    case "p":
      return `<p class="bk-p">${b.text}</p>`;
    case "def":
      return `<div class="bk-def"><span class="bk-label">${escapeHtml(b.title)}</span><div>${b.text}</div></div>`;
    case "math":
      return `<div class="bk-math">${b.lines.map(l => `<div>$$${l}$$</div>`).join("")}</div>`;
    case "list":
      return `<ul class="bk-list">${b.items.map(t => `<li>${t}</li>`).join("")}</ul>`;
    case "note":
      return `<aside class="bk-note"><span class="bk-icon" aria-hidden="true">i</span><div><span class="bk-label">Observación</span><p>${b.text}</p></div></aside>`;
    case "tip":
      return `<aside class="bk-tip"><span class="bk-icon" aria-hidden="true">★</span><div><span class="bk-label">Truco</span><p>${b.text}</p></div></aside>`;
    case "mistake":
      return `
        <div class="bk-mistake">
          <span class="bk-label">Error común</span>
          <div class="bk-mistake-grid">
            <div class="is-wrong"><span class="bk-tag">✗ Así no</span><p>${b.wrong}</p></div>
            <div class="is-right"><span class="bk-tag">✓ Así sí</span><p>${b.right}</p></div>
          </div>
          <p class="bk-why">${b.why}</p>
        </div>`;
    case "example":
      ctx.example += 1;
      return `
        <div class="bk-example">
          <span class="bk-label">Ejemplo ${ctx.example}</span>
          <p class="bk-statement">${b.statement}</p>
          <ol class="bk-steps">${b.steps.map(s => `<li>${s}</li>`).join("")}</ol>
          <p class="bk-answer"><span class="bk-tag">Respuesta</span>${b.answer}</p>
        </div>`;
    case "table":
      return `
        <div class="bk-table-wrap"><table class="bk-table">
          <thead><tr>${b.head.map(h => `<th scope="col">${h}</th>`).join("")}</tr></thead>
          <tbody>${b.rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody>
        </table></div>`;
    case "svg":
      return `<figure class="bk-figure">${b.svg}${b.caption ? `<figcaption>${b.caption}</figcaption>` : ""}</figure>`;
    case "exercises":
      return `
        <section class="bk-exercises" aria-label="Ejercicios">
          <header><span class="bk-label">Ejercicios</span>
            <button type="button" class="link-btn" data-reveal-all>Ver todas las respuestas</button></header>
          <ol>
            ${b.items.map((it, k) => `
              <li class="bk-ex">
                <p class="bk-ex-q">${it.q}</p>
                <details class="bk-ex-a">
                  <summary>Ver respuesta</summary>
                  <p><strong>${it.a}</strong></p>
                  ${it.sol ? `<p class="bk-ex-sol">${it.sol}</p>` : ""}
                </details>
              </li>`).join("")}
          </ol>
        </section>`;
    default:
      return "";
  }
}

/* ------------------------------------------------------------- Sección */
function renderBookSection(id) {
  focusedQuestionId = null;
  const all = bookSections();
  const idx = all.findIndex(x => x.sec.id === id);
  if (idx < 0) { selectTab("book"); return; }
  const { ch, unit, sec } = all[idx];
  const prev = all[idx - 1];
  const next = all[idx + 1];
  const topicIdx = TOPICS.findIndex(t => t.key === ch.topic);
  const pool = (QUESTIONS_BY_TOPIC[ch.topic] || []).filter(q => unit.skills.includes(q.skill));
  const ctx = { example: 0 };
  const isLastOfUnit = !next || next.unit !== unit;

  const pager = (x, dir) => x ? `
    <a class="bk-pager-card is-${dir}" href="#/libro/${x.sec.id}" data-route="">
      <span class="bk-tag">${dir === "prev" ? "Anterior" : "Siguiente"}</span>
      <strong>${x.sec.id} · ${escapeHtml(x.sec.title)}</strong>
    </a>` : `<span class="bk-pager-card is-empty"></span>`;

  mainContainer.innerHTML = `
    <article class="view book-section">
      ${viewHeadHtml({
        back: "#/libro",
        backLabel: "Índice del libro",
        kicker: `Capítulo ${ch.roman} · ${escapeHtml(ch.title)} // Unidad ${unit.n}`,
        title: `${sec.id} ${sec.title}`
      })}
      <div class="bk-body">
        ${sec.blocks.map((b, k) => `<div class="bk-block reveal" style="--i:${Math.min(k + 1, 8)}">${blockHtml(b, ctx)}</div>`).join("")}
      </div>

      <section class="bk-practice${isLastOfUnit ? " is-strong" : ""}" id="bk-end">
        <div>
          <span class="bk-label">Ponlo en práctica</span>
          <p>${pool.length} preguntas tipo PAES de <strong>${escapeHtml(unit.title)}</strong> en el banco, con corrección y explicación.</p>
        </div>
        <button type="button" class="submit-button" id="btn-book-practice" ${pool.length && topicIdx >= 0 ? "" : "disabled"}>Practicar ${escapeHtml(unit.title.toLowerCase())}</button>
      </section>

      <nav class="bk-pager" aria-label="Secciones del libro">${pager(prev, "prev")}${pager(next, "next")}</nav>
    </article>`;

  // Respuestas: «ver todas» abre y cierra todas las del bloque
  mainContainer.onclick = e => {
    const all = e.target.closest("[data-reveal-all]");
    if (!all) return;
    const box = all.closest(".bk-exercises");
    const details = box.querySelectorAll("details");
    const open = !Array.from(details).every(d => d.open);
    details.forEach(d => { d.open = open; });
    all.textContent = open ? "Ocultar respuestas" : "Ver todas las respuestas";
  };

  const practiceBtn = document.getElementById("btn-book-practice");
  practiceBtn.addEventListener("click", () => {
    markRead(sec.id);
    appStore.activeQuizzes[ch.topic] = createTopicSession(topicIdx, { onlySkills: unit.skills, focusLabel: unit.title });
    saveStore();
    selectTab("topic", topicIdx);
  });

  // Se marca como leída al llegar al final.
  const end = document.getElementById("bk-end");
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(entries => {
      if (entries.some(en => en.isIntersecting)) { markRead(sec.id); io.disconnect(); }
    }, { threshold: 0.4 });
    io.observe(end);
  }
  renderMath(mainContainer);
}
