"use strict";

/* ============================================================================
   CARRUSEL DE TARJETAS (elegir prueba y elegir eje)
   Tarjetas de vidrio en fila, con imán al centro. La tarjeta del centro se ve
   plena y las de los lados un poco más chicas: así se nota cuál está al frente.
   Marcado:
     <section class="rail" aria-label="…">
       <div class="rail-track"> …tarjetas… </div>
     </section>
   rail.js agrega los botones ‹ › y los puntos. Con teclado se recorre con Tab
   (cada tarjeta es un enlace) y el carrusel se mueve solo hasta la enfocada.
   ============================================================================ */

const RAIL_REDUCED = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function railTopicGlyph(topic) {
  const map = {
    numeros: "%", algebra: "x<sup>2</sup>", geometria: "△", probabilidad: "σ",
    localizar: "Aa", interpretar: "“ ”", evaluar: "✓",
    biologia: "ADN", quimica: "H<sub>2</sub>O", fisica: "F=ma",
    historia: "1810", ciudadania: "§", economia: "$"
  };
  // Las entradas del mapa son texto fijo de la app (con <sup>/<sub>); lo demás se escapa.
  return map[topic.key] || escapeHtml((topic.name || "?").slice(0, 2));
}

// Un color propio por prueba, para que cada tarjeta se reconozca de lejos.
const RAIL_EXAM_HUES = { m1: "#7C95FF", m2: "#A68BFF", lectora: "#FF8E6B", ciencias: "#53D39A", historia: "#E9B64F" };
function railExamHue(exam) {
  return RAIL_EXAM_HUES[exam.key] || "#7C95FF";
}

function mountRail(rail) {
  if (!rail || rail.__rail) return;
  const track = rail.querySelector(".rail-track");
  if (!track) return;
  const cards = [...track.children];
  rail.__rail = true;
  if (cards.length < 2) { rail.classList.add("is-single"); return; }

  const label = rail.getAttribute("aria-label") || "tarjetas";
  const nav = document.createElement("div");
  nav.className = "rail-nav";
  nav.innerHTML = `
    <button type="button" class="rail-btn" data-dir="-1" aria-label="Anterior"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6"/></svg></button>
    <div class="rail-dots" aria-hidden="true">${cards.map(() => "<span></span>").join("")}</div>
    <button type="button" class="rail-btn" data-dir="1" aria-label="Siguiente"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6"/></svg></button>`;
  rail.appendChild(nav);
  nav.setAttribute("aria-label", `Mover ${label}`);
  const dots = [...nav.querySelectorAll(".rail-dots span")];
  const [prev, next] = nav.querySelectorAll(".rail-btn");
  const reduced = RAIL_REDUCED();

  let raf = 0;
  let current = -1;
  const update = () => {
    raf = 0;
    if (!rail.isConnected) { window.removeEventListener("resize", schedule); return; }
    const box = track.getBoundingClientRect();
    // En pantallas anchas manda la tarjeta de la izquierda; en el celular, la del centro.
    const wide = track.scrollWidth > 0 && window.innerWidth >= 900;
    const pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    let best = 0, bestD = Infinity;
    cards.forEach((c, i) => {
      const r = c.getBoundingClientRect();
      const d = wide
        ? (r.left - box.left - pad) / r.width
        : (r.left + r.width / 2 - (box.left + box.width / 2)) / r.width; // en anchos de tarjeta
      const ad = Math.abs(d);
      if (ad < bestD) { bestD = ad; best = i; }
      if (!reduced) c.style.setProperty("--k", Math.min(1, ad).toFixed(3));
    });
    if (best !== current) {
      current = best;
      cards.forEach((c, i) => c.classList.toggle("is-center", i === best));
      dots.forEach((d, i) => d.classList.toggle("is-on", i === best));
    }
    const max = track.scrollWidth - track.clientWidth - 2;
    prev.disabled = track.scrollLeft <= 2;
    next.disabled = track.scrollLeft >= max;
    rail.classList.toggle("at-start", track.scrollLeft <= 2);
    rail.classList.toggle("at-end", track.scrollLeft >= max);
  };
  const schedule = () => { if (!raf) raf = requestAnimationFrame(update); };

  const leftFor = i => {
    const c = cards[Math.max(0, Math.min(cards.length - 1, i))];
    return window.innerWidth >= 900 ? c.offsetLeft - (parseFloat(getComputedStyle(track).paddingLeft) || 0)
      : c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
  };
  const goTo = i => track.scrollTo({ left: leftFor(i), behavior: reduced ? "auto" : "smooth" });
  nav.addEventListener("click", e => {
    const b = e.target.closest(".rail-btn");
    if (b) goTo(current + Number(b.dataset.dir));
  });
  track.addEventListener("scroll", schedule, { passive: true });
  window.addEventListener("resize", schedule);
  track.addEventListener("focusin", e => {
    const i = cards.findIndex(c => c.contains(e.target));
    if (i >= 0 && i !== current) goTo(i);
  });
  // Empieza en la tarjeta marcada (la prueba activa) o en la primera.
  const start = cards.findIndex(c => c.classList.contains("is-active"));
  if (start > 0) track.scrollLeft = leftFor(start);
  update();
}

function mountRails(root = document) {
  root.querySelectorAll(".rail").forEach(mountRail);
}
