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
    case "exercises-head":
      return `<div class="bk-ex-head"><span class="bk-label">Ejercicios</span><span>${BOOK_PRINT ? "Respuestas en el solucionario, al final del libro" : "Toca «Ver respuesta» para revisar"}</span></div>`;
    case "exercise":
      return `
        <div class="bk-ex bk-ex-card">
          <span class="bk-ex-num">${b.n}.</span>
          <div>
            <p class="bk-ex-q">${b.item.q}</p>
            <details class="bk-ex-a">
              <summary>Ver respuesta</summary>
              <p><strong>${b.item.a}</strong></p>
              ${b.item.sol ? `<p class="bk-ex-sol">${b.item.sol}</p>` : ""}
            </details>
          </div>
        </div>`;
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


/* ============================================================================
   LECTOR POR PÁGINAS
   El contenido se arma como una lista de piezas (portada, índice, títulos,
   bloques, ejercicios). Se miden en una página invisible del mismo tamaño y
   se reparten en páginas. Luego se pasa de página deslizando, con flechas o
   con el teclado. En pantallas anchas se ven dos páginas, como un libro.
   ============================================================================ */
// Modo impresión (?imprimir=1): páginas A4 apiladas, con marca de agua y solucionario.
// Lo usa tools/build_libro_pdf.py para generar el PDF descargable.
const BOOK_PRINT = (() => { try { return new URLSearchParams(window.location.search).has("imprimir"); } catch (_) { return false; } })();
// El PDF vive en el espacio privado «libros» de Supabase: solo se descarga con pase.
// Un libro sin PDF subido no muestra el botón de descarga.
const BOOK_PDFS = {
  m1: { path: "Libro-M1-Benjamin-Gonzalez.pdf", name: "Libro M1 - Benjamin Gonzalez.pdf" } // en la raíz del espacio «libros»
};

function bookPdf() {
  return BOOK_PDFS[EXAM.key] || null;
}

function downloadBookPdf() {
  const pdf = bookPdf();
  if (pdf && window.JitakuCloud && typeof window.JitakuCloud.downloadProtected === "function") {
    window.JitakuCloud.downloadProtected(pdf.path, pdf.name);
  }
}

const reader = { pages: [], view: 0, perView: 1, pageW: 0, gap: 0, atomPage: {}, sectionLastAtom: {}, lockedSection: {}, cleanup: null };

// Página de una sección; si su capítulo está bloqueado (plan gratis), la página del aviso.
function sectionPage(secId) {
  const own = reader.atomPage[`s-${secId}`];
  if (own !== undefined) return own;
  const lock = reader.lockedSection[secId];
  return lock ? reader.atomPage[lock] : undefined;
}

function buildBookAtoms(book, narrow = false, print = false) {
  const atoms = [];
  const add = (key, html, opt = {}) => atoms.push(Object.assign({ key, html }, opt));
  const all = bookSections(book);

  add("cover", `
    <div class="pg-cover">
      <span class="pg-cover-kicker">${escapeHtml(EXAM.shortName || EXAM.name)}</span>
      <img class="pg-cover-emblem" src="assets/emblema.svg" alt="" width="150" height="150">
      <h2>${escapeHtml(book.title)}</h2>
      <p>Teoría breve, ejemplos resueltos y ejercicios con su respuesta.</p>
      ${book.author ? `<p class="pg-cover-author">Por ${escapeHtml(book.author)}</p>` : ""}
      <span class="pg-cover-foot">${escapeHtml(book.edition || "Jitaku")}</span>
      ${print ? "" : `${bookPdf() ? '<button type="button" class="pg-download" data-book-download>Descargar en PDF (con pase)</button>' : ""}
      <span class="pg-hint" aria-hidden="true">Desliza para pasar la página →</span>`}
    </div>`, { full: true, chapter: "" });

  // Índice: una pieza por capítulo; los números de página se completan al final.
  add("toc-title", `<h2 class="pg-h2">Índice</h2>`, { chapter: "", keep: true });
  book.chapters.forEach(ch => {
    add(`toc-${ch.key}`, `
      <p class="toc-ch${ch.units.length ? "" : " is-soon"}">Capítulo ${ch.roman} · ${escapeHtml(ch.title)}${ch.units.length ? "" : ' <span class="soon-tag">Próximamente</span>'}</p>`,
      { chapter: "", keep: ch.units.length > 0 });
    ch.units.forEach(u => add(`toc-${ch.key}-${u.n}`, `
      <ol class="toc-list">
        <li class="toc-unit">${u.n}. ${escapeHtml(u.title)}</li>
        ${u.sections.map(s => `
          <li><${print ? `a href="#sec-${s.id}"` : "button type=\"button\""} class="toc-row" data-go-section="${s.id}">
            <span class="toc-id">${s.id}</span><span class="toc-title">${escapeHtml(s.title)}</span>
            <span class="toc-dots" aria-hidden="true"></span>
            <span class="toc-page" data-toc-page="${s.id}"></span>
          </${print ? "a" : "button"}></li>`).join("")}
      </ol>`, { chapter: "" }));
  });

  reader.lockedSection = {};
  book.chapters.filter(ch => ch.units.length).forEach((ch, chIdx) => {
    const chLabel = `Capítulo ${ch.roman} · ${ch.title}`;
    const locked = !print && typeof Access !== "undefined" && !Access.bookChapterOpen(chIdx);
    add(`ch-${ch.key}`, `
      <div class="pg-chapter">
        <span class="pg-chapter-num">Capítulo ${ch.roman}</span>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.intro || "")}</p>
        <ol class="pg-chapter-units">${ch.units.map(u => `<li><span>${u.n}</span>${escapeHtml(u.title)}</li>`).join("")}</ol>
        <img class="pg-chapter-art" src="assets/paisaje.svg" alt="" width="1200" height="330">
      </div>`, { full: true, chapter: chLabel });

    if (locked) {
      // Plan gratis: el capítulo muestra su portada y un aviso en vez del contenido.
      add(`lock-${ch.key}`, `<div class="pg-lock">${Access.paywallHtml("book")}</div>`, { full: true, chapter: chLabel });
      ch.units.forEach(u => u.sections.forEach(sec => { reader.lockedSection[sec.id] = `lock-${ch.key}`; }));
      return;
    }

    ch.units.forEach(u => {
      add(`u-${ch.key}-${u.n}`, `<div class="pg-unit"><span>Unidad ${u.n}</span><h3>${escapeHtml(u.title)}</h3></div>`, { chapter: chLabel, keep: true, breakBefore: true });
      u.sections.forEach(sec => {
        const ctx = { example: 0 };
        add(`s-${sec.id}`, `<h3 class="pg-sec" id="sec-${sec.id}"><span>${sec.id}</span>${escapeHtml(sec.title)}</h3>`, { chapter: chLabel, section: sec.id, keep: true });
        sec.blocks.forEach((b, k) => {
          if (b.t === "table" && narrow) {
            // En pantallas angostas, cada fila de la tabla es una ficha que puede pasar a la página siguiente.
            b.rows.forEach((row, r) => add(`s-${sec.id}-b${k}-r${r}`, `
              <div class="bk-rowcard">
                <p class="bk-rowcard-title">${row[0]}</p>
                ${row.slice(1).map((c, j) => `<p><span class="bk-rowcard-k">${b.head[j + 1] || ""}</span>${c}</p>`).join("")}
              </div>`, { chapter: chLabel, section: sec.id }));
          } else if (b.t === "exercises") {
            add(`s-${sec.id}-exh`, blockHtml({ t: "exercises-head" }, ctx), { chapter: chLabel, section: sec.id, keep: true });
            b.items.forEach((item, n) => add(`s-${sec.id}-ex${n}`, blockHtml({ t: "exercise", item, n: n + 1 }, ctx), { chapter: chLabel, section: sec.id }));
          } else {
            add(`s-${sec.id}-b${k}`, blockHtml(b, ctx), { chapter: chLabel, section: sec.id, keep: b.t === "p" && /:\s*$/.test(b.text) });
          }
        });
        reader.sectionLastAtom[sec.id] = atoms[atoms.length - 1].key;
      });
      // una unidad puede practicarse en otro eje del banco (p. ej., proporcionalidad está en Números)
      const unitTopic = u.topic || ch.topic;
      const topicIdx = TOPICS.findIndex(t => t.key === unitTopic);
      const pool = (QUESTIONS_BY_TOPIC[unitTopic] || []).filter(q => u.skills.includes(q.skill));
      if (print) {
        add(`u-${ch.key}-${u.n}-practice`, `
          <div class="bk-practice">
            <div><span class="bk-label">Fin de la unidad ${u.n}</span>
            <p>Practica <strong>${escapeHtml(u.title)}</strong> con ${pool.length} preguntas tipo PAES, corrección y explicación en Jitaku.</p></div>
          </div>`, { chapter: chLabel });
        return;
      }
      add(`u-${ch.key}-${u.n}-practice`, `
        <div class="bk-practice is-strong">
          <div><span class="bk-label">Fin de la unidad ${u.n}</span>
          <p>${pool.length} preguntas tipo PAES de <strong>${escapeHtml(u.title)}</strong>, con corrección y explicación.</p></div>
          <button type="button" class="submit-button" data-practice-topic="${topicIdx}" data-practice-unit="${ch.key}:${u.n}" ${pool.length ? "" : "disabled"}>Practicar ${escapeHtml(u.title.toLowerCase())}</button>
        </div>`, { chapter: chLabel });
    });
  });

  if (print) {
    // Solucionario: todas las respuestas al final, ordenadas por sección.
    add("sol-title", `<div class="pg-unit"><span>Anexo</span><h3>Solucionario</h3></div>`, { chapter: "Solucionario", keep: true, breakBefore: true });
    all.forEach(({ sec }) => {
      const ex = sec.blocks.find(b => b.t === "exercises");
      if (!ex) return;
      add(`sol-${sec.id}`, `
        <div class="sol-sec"><p class="sol-h"><span>${sec.id}</span>${escapeHtml(sec.title)}</p>
          <ol class="sol-list">${ex.items.map((it, n) => `<li><b>${n + 1}.</b> ${it.a.replace(/\\dfrac/g, "\\frac")}</li>`).join("")}</ol></div>`, { chapter: "Solucionario" });
    });
    add("credits", `
      <div class="pg-end">
        <img src="assets/jitaku-marca.svg" alt="" width="64" height="64">
        <h2>${escapeHtml(book.title)}</h2>
        <p>© ${new Date().getFullYear()} ${escapeHtml(book.author || "Jitaku")}. Todos los derechos reservados.</p>
        <p class="pg-legal">Material de uso personal. Se prohíbe su reproducción, distribución o venta, total o parcial, sin autorización escrita del autor.</p>
      </div>`, { full: true, chapter: "" });
    return atoms;
  }

  add("end", `
    <div class="pg-end">
      <img src="assets/jitaku-marca.svg" alt="" width="64" height="64">
      <h2>Fin del libro</h2>
      <p>Leíste ${all.filter(x => isRead(x.sec.id)).length} de ${all.length} secciones.${book.author ? ` Un libro de ${escapeHtml(book.author)}.` : ""}</p>
      <a class="submit-button" href="#/prueba" data-route="">Volver a ${escapeHtml(EXAM.shortName || EXAM.name)}</a>
      ${bookPdf() ? '<button type="button" class="pg-download" data-book-download>Descargar en PDF (con pase)</button>' : ""}
    </div>`, { full: true, chapter: "" });
  return atoms;
}

function pageHtml(chapter, num, total) {
  const book = getBook();
  const mark = BOOK_PRINT && book.author ? `
      <span class="pg-watermark" aria-hidden="true">${escapeHtml(book.author)}</span>
      <footer class="pg-foot"><span>© ${escapeHtml(book.author)} · ${escapeHtml(book.title)}</span><span>Jitaku</span></footer>` : "";
  return `
    <article class="book-page" aria-roledescription="página" aria-label="Página ${num} de ${total}">
      <header class="pg-head"><span>${escapeHtml(chapter || book.title)}</span><span class="pg-num">${num}</span></header>
      <div class="pg-body"></div>${mark}
      <span class="pg-more" aria-hidden="true">Sigue abajo ↓</span>
    </article>`;
}

function renderBookView(target) {
  focusedQuestionId = null;
  const book = getBook();
  if (!book) { setTimeout(() => selectTab("exam"), 0); return; }
  if (reader.cleanup) reader.cleanup();

  mainContainer.innerHTML = `
    <section class="reader" aria-label="${escapeHtml(book.title)}">
      <div class="reader-stage"><div class="reader-track"></div></div>
      <div class="reader-bar glass">
        <a class="reader-btn" href="#/prueba" data-route="" aria-label="Cerrar el libro">${backArrow()}</a>
        <button type="button" class="reader-btn" id="rd-toc" aria-label="Ir al índice">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 7h14M5 12h14M5 17h9"/></svg></button>
        <button type="button" class="reader-btn" id="rd-prev" aria-label="Página anterior">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></button>
        <label class="reader-scrub">
          <span class="sr-only">Ir a la página</span>
          <input type="range" id="rd-range" min="1" max="1" value="1">
          <span class="reader-count" id="rd-count" aria-live="polite">1 / 1</span>
        </label>
        ${bookPdf() ? `<button type="button" class="reader-btn" data-book-download aria-label="Descargar el libro en PDF (con pase)">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4v11M7 10l5 5 5-5M5 19h14"/></svg></button>` : ""}
        <button type="button" class="reader-btn" id="rd-next" aria-label="Página siguiente">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg></button>
      </div>
      <div class="reader-measure" aria-hidden="true"></div>
    </section>`;

  const stage = mainContainer.querySelector(".reader-stage");
  const track = mainContainer.querySelector(".reader-track");
  const measure = mainContainer.querySelector(".reader-measure");

  const readerEl = mainContainer.querySelector(".reader");
  if (BOOK_PRINT) {
    document.body.classList.add("is-printing");
    readerEl.classList.add("is-print");
  }
  // Tamaño de página según la pantalla (en impresión, A4)
  const W = BOOK_PRINT ? 794 : stage.clientWidth;
  const H = BOOK_PRINT ? 1122 : Math.min(stage.clientHeight - 76, 980); // 76 px reservados para la barra
  reader.gap = 28;
  reader.perView = !BOOK_PRINT && W >= 980 ? 2 : 1;
  reader.pageW = BOOK_PRINT ? 794 : reader.perView === 2 ? Math.min(560, Math.floor((W - reader.gap) / 2)) : Math.min(W, 640);
  const pageH = H;
  const viewW = reader.perView * reader.pageW + (reader.perView - 1) * reader.gap;
  readerEl.style.setProperty("--page-w", reader.pageW + "px");
  readerEl.style.setProperty("--page-h", pageH + "px");
  readerEl.style.setProperty("--view-w", viewW + "px");
  readerEl.style.setProperty("--gap", reader.gap + "px");
  readerEl.classList.toggle("is-spread", reader.perView === 2);

  // 1) medir cada pieza dentro de una página invisible del mismo tamaño
  const atoms = buildBookAtoms(book, reader.pageW < 520, BOOK_PRINT);
  measure.innerHTML = pageHtml("", 0, 0);
  const mBody = measure.querySelector(".pg-body");
  mBody.innerHTML = atoms.map(a => `<div class="pg-atom${a.full ? " is-full" : ""}" data-atom="${a.key}">${a.html}</div>`).join("");
  renderMath(mBody);
  void mBody.offsetHeight; // fuerza a cargar las fuentes de las fórmulas antes de medir
  const fontsReady = document.fonts && document.fonts.ready ? document.fonts.ready : Promise.resolve();
  const token = (reader.token = (reader.token || 0) + 1);
  fontsReady.then(() => { if (token === reader.token && currentMode === "book") layoutBook(); });

  function layoutBook() {
  const bodyH = mBody.clientHeight - 10; // margen de seguridad
  const els = Array.from(mBody.children);
  const GAP = 16;

  // 2) repartir en páginas (sin dejar títulos sueltos al final de una página)
  const pages = [];
  let cur = null;
  const newPage = chapter => { cur = { chapter, atoms: [], used: 0 }; pages.push(cur); };
  atoms.forEach((a, i) => {
    const h = els[i].getBoundingClientRect().height;
    if (a.full) { newPage(a.chapter); cur.atoms.push(i); cur.full = true; cur = null; return; }
    let need = h + (cur && cur.atoms.length ? GAP : 0);
    if (a.keep && atoms[i + 1] && !atoms[i + 1].full) need += GAP + Math.min(els[i + 1].getBoundingClientRect().height, bodyH * 0.35);
    if (!cur || (a.breakBefore && cur.atoms.length) || (cur.used + need > bodyH && cur.atoms.length)) newPage(a.chapter);
    cur.used += h + (cur.atoms.length ? GAP : 0);
    cur.atoms.push(i);
    if (a.chapter && !cur.chapter) cur.chapter = a.chapter;
  });
  // en doble página, el capítulo empieza a la derecha… o simplemente se cuadra el total
  if (reader.perView === 2 && pages.length % 2) pages.push({ chapter: "", atoms: [], blank: true });

  // 3) construir las páginas moviendo las piezas ya medidas (KaTeX ya renderizado)
  const total = pages.length;
  track.innerHTML = pages.map((pg, n) => pageHtml(pg.chapter, n + 1, total)).join("");
  const pageEls = Array.from(track.children);
  reader.atomPage = {};
  pages.forEach((pg, n) => {
    const body = pageEls[n].querySelector(".pg-body");
    if (pg.full) pageEls[n].classList.add("is-full");
    if (pg.blank) pageEls[n].classList.add("is-blank");
    pg.atoms.forEach(i => { body.appendChild(els[i]); reader.atomPage[atoms[i].key] = n; });
  });
  measure.remove();
  reader.pages = pageEls;
  pageEls.forEach(el => {
    const body = el.querySelector(".pg-body");
    if (body.scrollHeight > body.clientHeight + 4) {
      el.classList.add("has-more");
      body.addEventListener("scroll", () => {
        el.classList.toggle("is-scrolled-end", body.scrollTop + body.clientHeight >= body.scrollHeight - 6);
      }, { passive: true });
    }
  });

  // números de página del índice
  track.querySelectorAll("[data-toc-page]").forEach(el => {
    const id = el.getAttribute("data-toc-page");
    const n = sectionPage(id);
    el.textContent = n === undefined ? "" : String(n + 1);
    if (reader.lockedSection[id]) el.closest(".toc-row").classList.add("is-locked");
  });
  track.querySelectorAll("[data-go-section]").forEach(btn => {
    if (isRead(btn.getAttribute("data-go-section"))) btn.classList.add("is-read");
  });

  if (BOOK_PRINT) {
    // listo para imprimir: el generador de PDF espera esta marca
    document.body.setAttribute("data-print-ready", String(total));
    return;
  }

  // 4) navegación
  const range = document.getElementById("rd-range");
  const count = document.getElementById("rd-count");
  const prevBtn = document.getElementById("rd-prev");
  const nextBtn = document.getElementById("rd-next");
  const step = reader.perView;
  const maxView = Math.max(0, total - step);
  range.max = String(Math.ceil(total / step));
  const offset = v => v * (reader.pageW + reader.gap);
  const animate = !reduceMotion.matches;

  function setTransform(px, withAnim) {
    track.style.transition = withAnim && animate ? "transform 460ms cubic-bezier(.32,.72,0,1)" : "none";
    track.style.transform = `translate3d(${-px}px,0,0)`;
  }

  function show(v, withAnim = true) {
    v = Math.max(0, Math.min(maxView, v - (v % step)));
    reader.view = v;
    setTransform(offset(v), withAnim);
    pageEls.forEach((el, n) => {
      const visible = n >= v && n < v + step;
      el.toggleAttribute("inert", !visible);
      el.setAttribute("aria-hidden", visible ? "false" : "true");
      el.classList.toggle("is-current", visible);
    });
    const first = v + 1, last = Math.min(total, v + step);
    count.textContent = step === 2 && last > first ? `${first}–${last} / ${total}` : `${first} / ${total}`;
    range.value = String(Math.floor(v / step) + 1);
    prevBtn.disabled = v === 0;
    nextBtn.disabled = v >= maxView;
    // recordar dónde quedó y marcar como leídas las secciones terminadas a la vista
    const visibleAtoms = pages.slice(v, v + step).flatMap(pg => pg.atoms.map(i => atoms[i]));
    if (visibleAtoms[0]) { appStore.bookPos = visibleAtoms[0].key; saveStore(); }
    visibleAtoms.forEach(a => {
      if (a.section && reader.sectionLastAtom[a.section] === a.key) markRead(a.section);
    });
    const sec = visibleAtoms.find(a => a.section);
    const label = document.getElementById("scroll-label");
    if (label) label.textContent = sec ? `Libro · ${sec.section}` : "Libro";
  }
  reader.show = show;

  /* ---------- Hoja que se dobla al pasar página ----------
     Se arma una escena encima: debajo, las páginas de destino; arriba, la
     hoja que gira sobre el lomo (cara delantera y trasera). Solo se animan
     transform y opacity. Con movimiento reducido, el cambio es inmediato. */
  let flip = null;
  const DUR = 640;
  const EASE = "cubic-bezier(.3,.72,.16,1)";

  function cloneOf(n) {
    const src = pageEls[n];
    const el = src ? src.cloneNode(true) : document.createElement("article");
    if (!src) el.className = "book-page is-blank";
    el.removeAttribute("inert");
    el.classList.add("is-current");
    el.querySelectorAll("[id]").forEach(x => x.removeAttribute("id"));
    return el;
  }

  function makeFlip(dir) {
    const target = reader.view + dir * step;
    if (target < 0 || target > maxView) return null;
    const scene = document.createElement("div");
    scene.className = "flip-scene";
    scene.setAttribute("aria-hidden", "true");
    const slot = (el, k) => { el.classList.add("flip-under"); el.style.left = `${k * (reader.pageW + reader.gap)}px`; scene.appendChild(el); };
    let front, back, at;
    if (step === 1) {
      slot(cloneOf(dir > 0 ? target : reader.view), 0);
      front = cloneOf(dir > 0 ? reader.view : target);
      back = document.createElement("article"); back.className = "book-page is-back";
      at = 0;
    } else if (dir > 0) {
      slot(cloneOf(reader.view), 0); slot(cloneOf(target + 1), 1);
      front = cloneOf(reader.view + 1); back = cloneOf(target); at = 1;
    } else {
      slot(cloneOf(target), 0); slot(cloneOf(reader.view + 1), 1);
      front = cloneOf(reader.view); back = cloneOf(target + 1); at = 0;
    }
    const leaf = document.createElement("div");
    // hoja derecha (o única) gira sobre su borde izquierdo; hoja izquierda, sobre el derecho
    const hingeLeft = step === 1 || dir > 0;
    leaf.className = "flip-leaf" + (hingeLeft ? " hinge-left" : " hinge-right");
    leaf.style.left = `${at * (reader.pageW + reader.gap)}px`;
    front.classList.add("flip-front"); back.classList.add("flip-back");
    const shade = document.createElement("span"); shade.className = "flip-shade";
    const shadeBack = document.createElement("span"); shadeBack.className = "flip-shade";
    front.appendChild(shade); back.appendChild(shadeBack);
    leaf.append(front, back);
    const cast = document.createElement("span"); cast.className = "flip-cast";
    scene.append(cast, leaf);
    stage.appendChild(scene);
    track.style.visibility = "hidden";
    // en página única, al volver atrás la hoja entra desde «doblada»
    const sign = hingeLeft ? -1 : 1;
    const startA = step === 1 && dir < 0 ? 180 : 0;
    const endA = step === 1 && dir < 0 ? 0 : 180;
    const angleAt = p => sign * (startA + (endA - startA) * p);
    const apply = p => {
      const a = angleAt(p);
      leaf.style.transform = `rotateY(${a}deg)`;
      const fold = Math.sin(Math.abs(a) * Math.PI / 180); // 0 plano, 1 de canto
      shade.style.opacity = String(0.42 * Math.min(1, Math.abs(a) / 90));
      shadeBack.style.opacity = String(0.42 * Math.max(0, (180 - Math.abs(a)) / 90 - 0));
      cast.style.opacity = String(0.55 * fold);
    };
    apply(0);
    return { target, apply, scene, progress: 0, startView: reader.view };
  }

  function finishFlip(f, commit, fromP) {
    const to = commit ? 1 : 0;
    const t0 = performance.now();
    const dur = DUR * Math.max(0.35, Math.abs(to - fromP));
    const ease = p => 1 - Math.pow(1 - p, 3.2); // salida rápida y suave al final
    return new Promise(resolve => {
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur);
        f.apply(fromP + (to - fromP) * ease(k));
        if (k < 1) requestAnimationFrame(tick);
        else {
          // si mientras tanto se saltó a otra página (índice, barra), esa gana
          if (commit && reader.view === f.startView) show(f.target, false);
          f.scene.remove();
          track.style.visibility = "";
          resolve();
        }
      };
      requestAnimationFrame(tick);
    });
  }

  function turn(dir) {
    if (flip) return;
    const target = reader.view + dir * step;
    if (target < 0 || target > maxView) { show(reader.view); return; }
    if (reduceMotion.matches) { show(target, false); return; }
    flip = makeFlip(dir);
    if (!flip) return;
    finishFlip(flip, true, 0).then(() => { flip = null; });
  }

  prevBtn.addEventListener("click", () => turn(-1));
  nextBtn.addEventListener("click", () => turn(1));
  range.addEventListener("input", () => show((Number(range.value) - 1) * step, false));
  document.getElementById("rd-toc").addEventListener("click", () => show(reader.atomPage["toc-title"] || 0));

  // índice y práctica dentro de las páginas
  mainContainer.querySelector(".reader").addEventListener("click", e => {
    if (e.target.closest("[data-book-download]")) downloadBookPdf();
  });

  track.addEventListener("click", e => {
    const go = e.target.closest("[data-go-section]");
    if (go) { show(sectionPage(go.getAttribute("data-go-section"))); return; }
    const pr = e.target.closest("[data-practice-topic]");
    if (pr) {
      const [chKey, uN] = pr.getAttribute("data-practice-unit").split(":");
      const ch = book.chapters.find(c => c.key === chKey);
      const unit = ch.units.find(u => String(u.n) === uN);
      const topicIdx = Number(pr.getAttribute("data-practice-topic"));
      if (typeof Access !== "undefined" && !Access.canStartPractice(TOPICS[topicIdx].key)) { Access.openPaywall("practice", TOPICS[topicIdx].name); return; }
      appStore.activeQuizzes[TOPICS[topicIdx].key] = createTopicSession(topicIdx, { onlySkills: unit.skills, focusLabel: unit.title });
      saveStore();
      selectTab("topic", topicIdx);
    }
  });

  // arrastrar: la hoja sigue al dedo y, al soltar, termina de pasar o vuelve
  let drag = null;
  let suppressClick = false;
  stage.addEventListener("click", e => {
    if (suppressClick) { e.preventDefault(); e.stopPropagation(); suppressClick = false; }
  }, true);
  stage.addEventListener("pointerdown", e => {
    suppressClick = false;
    if (drag || flip || e.button > 0) return;
    // se puede empezar a arrastrar sobre un botón; si el gesto es horizontal, el toque no cuenta
    if (e.target.closest("input, .bk-table-wrap, .bk-math")) return;
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, t: performance.now(), dx: 0, locked: null, f: null, p: 0 };
  });
  stage.addEventListener("pointermove", e => {
    if (!drag || e.pointerId !== drag.id) return;
    const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
    if (drag.locked === null && (Math.abs(dx) > 8 || Math.abs(dy) > 8)) {
      drag.locked = Math.abs(dx) > Math.abs(dy) ? "x" : "y";
      if (drag.locked === "x") {
        stage.setPointerCapture(e.pointerId);
        stage.classList.add("is-dragging");
        suppressClick = true;
        if (!reduceMotion.matches) drag.f = makeFlip(dx < 0 ? 1 : -1);
        drag.dir = dx < 0 ? 1 : -1;
      }
    }
    if (drag.locked !== "x") return;
    drag.dx = dx;
    if (drag.f) {
      // avance de 0 a 1 según cuánto se arrastró, en la dirección inicial
      const span = reader.pageW * (step === 2 ? 1.1 : 0.9);
      drag.p = Math.max(0, Math.min(1, (-drag.dir * dx) / span));
      drag.f.apply(drag.p);
    } else {
      // sin página siguiente (o sin animaciones): resistencia en el borde
      setTransform(offset(reader.view) - dx * 0.3, false);
    }
  });
  const endDrag = e => {
    if (!drag || e.pointerId !== drag.id) return;
    const d = drag; drag = null;
    stage.classList.remove("is-dragging");
    if (d.locked !== "x") return;
    const v = Math.abs(d.dx) / Math.max(1, performance.now() - d.t);
    const commit = d.p > 0.35 || (v > 0.11 && Math.sign(-d.dx) === d.dir);
    if (d.f) {
      flip = d.f;
      finishFlip(d.f, commit, d.p).then(() => { flip = null; });
    } else if (commit && reduceMotion.matches) {
      show(reader.view + d.dir * step, false);
    } else {
      show(reader.view);
    }
  };
  stage.addEventListener("pointerup", endDrag);
  stage.addEventListener("pointercancel", endDrag);

  const onKey = e => {
    if (currentMode !== "book" || e.target.closest("input, textarea")) return;
    if (e.key === "ArrowRight" || e.key === "PageDown") { e.preventDefault(); turn(1); }
    else if (e.key === "ArrowLeft" || e.key === "PageUp") { e.preventDefault(); turn(-1); }
    else if (e.key === "Home") show(0);
    else if (e.key === "End") show(maxView);
  };
  document.addEventListener("keydown", onKey);

  // al cambiar el tamaño, se vuelve a paginar sin perder la página
  let resizeTimer = null;
  let lastW = window.innerWidth, lastH = window.innerHeight;
  const onResize = () => {
    if (Math.abs(window.innerWidth - lastW) < 2 && Math.abs(window.innerHeight - lastH) < 120) return;
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { if (currentMode === "book") renderBookView(); }, 220);
  };
  window.addEventListener("resize", onResize);
  reader.cleanup = () => {
    document.removeEventListener("keydown", onKey);
    window.removeEventListener("resize", onResize);
    reader.cleanup = null;
  };

  // página inicial: la sección pedida, o donde quedó, o la portada
  let startAtom = target ? `s-${target}` : appStore.bookPos;
  let start = startAtom && reader.atomPage[startAtom] !== undefined ? reader.atomPage[startAtom] : 0;
  if (target && reader.atomPage[startAtom] === undefined && sectionPage(target) !== undefined) start = sectionPage(target);
  show(start, false);
  }
}
