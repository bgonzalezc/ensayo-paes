"use strict";

/* ============================================================================
   BIENVENIDA
   Sección «Qué es Jitaku» de la portada (#/): qué incluye, plan gratis y
   pase, profesores y preguntas frecuentes. Para quien llega por primera vez
   se muestra abierta; a quien ya practicó se le deja al final y recogida.
   El mismo contenido está en index.html, en texto plano, para buscadores y
   para quien abre la página sin JavaScript.
   ============================================================================ */

const WELCOME_FEATURES = [
  { icon: "M4 6h16M4 12h16M4 18h10", title: "Más de 1.100 preguntas originales",
    text: "M1, M2, Competencia Lectora, Ciencias e Historia, siguiendo el temario oficial. Cada una explica por qué la respuesta es correcta." },
  { icon: "M12 7v5l3 2M12 3a9 9 0 1 0 0 18a9 9 0 0 0 0-18", title: "Ensayos con cronómetro",
    text: "Ensayos completos, con el tiempo y la cantidad de preguntas de la prueba real, y un puntaje estimado al terminar." },
  { icon: "M4 18l5-6 4 3 7-9", title: "Práctica que se adapta a ti",
    text: "Preguntas a tu nivel en cada eje y repaso de las que fallaste justo antes de olvidarlas." },
  { icon: "M5 4h14v16H5zM9 8h6M9 12h6M9 16h3", title: "Plan de estudio",
    text: "Un diagnóstico inicial arma tu semana hasta el día de la PAES. Además: rachas, niveles y «¿Estoy listo?»." },
  { icon: "M4 5h7a3 3 0 0 1 3 3v12a2 2 0 0 0-2-2H4zM20 5h-7a3 3 0 0 0-3 3v12a2 2 0 0 1 2-2h8z", title: "Libros de M1 y M2",
    text: "Teoría breve, ejemplos resueltos y ejercicios con respuesta, enlazados con la práctica de cada tema." },
  { icon: "M16 11a4 4 0 1 0-8 0M3 20a9 6 0 0 1 18 0", title: "Para profesores",
    text: "Un panel con el avance de cada curso, los alumnos que necesitan apoyo y tareas con fecha límite." },
];

const WELCOME_FAQ = [
  ["¿Es gratis?", () => `Sí, hay un plan gratis sin límite de tiempo: ${FREE_LIMITS.practicesPerDay} práctica al día, ${FREE_LIMITS.simsPerMonth} ensayo al mes y los primeros ${FREE_LIMITS.bookChapters} capítulos de cada libro. Con un pase (desde ${typeof clp === "function" ? clp(PASS_PLANS[0].price) : "$3.990"}) se desbloquea todo.`],
  ["¿Las preguntas son del DEMRE?", () => "No. Son preguntas originales escritas para Jitaku siguiendo el temario oficial de cada prueba. El puntaje que se muestra es una estimación y no reemplaza al oficial."],
  ["¿Necesito una cuenta?", () => "No para empezar: tu avance se guarda en este dispositivo. Con una cuenta se sincroniza entre el celular y el computador, y puedes unirte al curso de tu profesor."],
  ["¿Funciona en el celular?", () => "Sí. Además se puede instalar como app desde el navegador y practicar sin conexión."],
];

function isFirstVisit() {
  try {
    if (Object.values(appStore.history || {}).some(list => Array.isArray(list) && list.length)) return false;
    if (appStore.plan || (appStore.diagnostic && appStore.diagnostic.started)) return false;
    const key = e => (typeof streakStoreKey === "function" ? streakStoreKey(e) : `paes-${e.key}-stats-v2`);
    return !Object.values(PAES_EXAMS).some(e => {
      if (!e.ready || e.key === EXAM.key) return false;
      try {
        const s = JSON.parse(window.localStorage.getItem(key(e)) || "null");
        return Boolean(s && Object.values(s.history || {}).some(l => Array.isArray(l) && l.length));
      } catch (_) { return false; }
    });
  } catch (_) {
    return true;
  }
}

function welcomeHtml() {
  const first = isFirstVisit();
  const features = WELCOME_FEATURES.map((f, i) => `
    <li class="wl-feature reveal" style="--i:${i + 1}">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="${f.icon}"/></svg>
      <div><strong>${escapeHtml(f.title)}</strong><p>${escapeHtml(f.text)}</p></div>
    </li>`).join("");
  const faq = WELCOME_FAQ.map(([q, a]) => `
    <details class="wl-faq"><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a())}</p></details>`).join("");
  const body = `
      <ul class="wl-features">${features}</ul>
      <div class="wl-cta">
        <a class="action-btn" href="#/planes" data-route="">Plan gratis y pases</a>
        <a class="link-btn" href="#/profe" data-route="">Soy profesor</a>
      </div>
      <h3 class="wl-faq-title">Preguntas frecuentes</h3>
      ${faq}`;
  return first ? `
    <section class="welcome" aria-labelledby="welcome-title">
      <div class="section-rule"><span>03 //</span><span id="welcome-title">Qué es Jitaku</span></div>
      <p class="wl-lede">Una forma ordenada de preparar la PAES: practicas lo que más te cuesta, rindes ensayos reales y ves cuánto te falta para tu meta.</p>
      ${body}
    </section>` : `
    <details class="welcome is-compact">
      <summary><span>Qué incluye Jitaku</span><span class="tools-drawer-hint">Planes, profesores y preguntas frecuentes</span></summary>
      ${body}
    </details>`;
}
