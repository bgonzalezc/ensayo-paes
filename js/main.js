/* ============================================================================
   11. PESTAÑAS WAI-ARIA Y PROGRESO DE LECTURA
   ============================================================================ */
function updateReadingProgress() {
  const fill = document.getElementById("scroll-fill");
  const label = document.getElementById("scroll-label");
  const track = fill && fill.parentNode;
  if (!fill || !label) return;

  document.body.classList.toggle("is-scrolled", window.scrollY > 4);
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  const percent = maxScroll > 0 ? Math.max(0, Math.min(100, (window.scrollY / maxScroll) * 100)) : 0;
  fill.style.transform = `scaleX(${percent / 100})`;
  if (track) track.setAttribute("aria-valuenow", String(Math.round(percent)));

  const cards = mainContainer.querySelectorAll(".question-card");
  let currentStep = 0;
  const marker = window.innerHeight * 0.42;

  for (let i = 0; i < cards.length; i++) {
    const rect = cards[i].getBoundingClientRect();
    if (rect.top <= marker && rect.bottom > marker) {
      currentStep = Number(cards[i].getAttribute("data-step"));
      focusedQuestionId = cards[i].getAttribute("data-qid");
      break;
    }
  }

  const session = getCurrentSession();
  const totalQ = session ? session.items.length : 0;
  let title = "";
  if (currentMode === "simulation") title = "Ensayo";
  else if (currentMode === "topic") title = TOPICS[activeTopicIndex].name;
  if (currentMode === "home") label.textContent = "Preparación PAES";
  else if (currentMode === "exam") label.textContent = EXAM.shortName || EXAM.name;
  else if (currentMode === "progress") label.textContent = "Mi progreso";
  else if (currentMode === "teacher") label.textContent = "Panel del profesor";
  else if (currentMode === "plans") label.textContent = "Planes";
  else if (currentMode === "plan") label.textContent = "Mi plan";
  else if (currentMode === "diagnostic") label.textContent = "Diagnóstico";
  else if (currentMode === "ready") label.textContent = "¿Estoy listo?";
  else if (currentMode === "legal") label.textContent = "Legal";
  else if (currentMode === "book") return; // el lector actualiza su propia etiqueta
  else if (!cards.length) label.textContent = title;
  else label.textContent = currentStep ? `${title} · ${currentStep} de ${totalQ}` : `${title} · ${totalQ} preguntas`;
}

/* ============================================================================
   NAVEGACIÓN: inicio → prueba → eje / ensayo / progreso
   Cada pantalla tiene su dirección (#/prueba, #/eje/2, …), así que el botón
   «atrás» del teléfono y del navegador funciona como se espera.
   ============================================================================ */
function routeHash(mode, idx) {
  if (mode === "exam") return "#/prueba";
  if (mode === "topic") return `#/eje/${idx}`;
  if (mode === "simulation") return "#/ensayo";
  if (mode === "progress") return "#/progreso";
  if (mode === "book") return idx ? `#/libro/${idx}` : "#/libro";
  if (mode === "teacher") return idx ? `#/profe/${idx}` : "#/profe";
  if (mode === "plans") return "#/planes";
  if (mode === "plan") return "#/plan";
  if (mode === "diagnostic") return "#/diagnostico";
  if (mode === "ready") return "#/listo";
  if (mode === "legal") return `#/${idx || "privacidad"}`;
  if (mode === "course") return "#/curso";
  if (mode === "admin") return "#/admin";
  if (mode === "teacherRequest") return "#/soy-profe";
  if (mode === "school") return `#/colegio/${idx}`;
  if (mode === "landing") return "#/inicio";
  if (mode === "login") return idx ? `#/ingresar/${idx}` : "#/ingresar";
  return "#/";
}

function parseRoute(hash) {
  const hasLanding = typeof renderLandingView === "function";
  if (!hash || hash === "#" || hash === "#/") {
    return { mode: hasLanding && landingShouldShow() ? "landing" : "home", idx: 0 };
  }
  if (!hash.startsWith("#/")) return null; // anclas normales (p. ej., «Saltar al contenido»)
  const parts = hash.slice(2).split("/");
  if (parts[0] === "inicio" && hasLanding) return { mode: "landing", idx: 0 };
  if (parts[0] === "pruebas") return { mode: "home", idx: 0 };
  if (parts[0] === "ingresar" && typeof renderLoginView === "function") return { mode: "login", idx: parts[1] || "" };
  if (parts[0] === "prueba") return { mode: "exam", idx: 0 };
  if (parts[0] === "ensayo") return { mode: "simulation", idx: 0 };
  if (parts[0] === "progreso") return { mode: "progress", idx: 0 };
  if (parts[0] === "planes" && typeof renderPlansView === "function") return { mode: "plans", idx: 0 };
  if (parts[0] === "plan" && typeof renderPlanView === "function") return { mode: "plan", idx: 0 };
  if (parts[0] === "diagnostico" && typeof renderDiagnosticView === "function") return { mode: "diagnostic", idx: 0 };
  if (parts[0] === "listo" && typeof renderReadyView === "function") return { mode: "ready", idx: 0 };
  if (["privacidad", "terminos", "cookies"].includes(parts[0]) && typeof renderLegalView === "function") return { mode: "legal", idx: parts[0] };
  if (parts[0] === "curso" && typeof renderCourseSpaceView === "function") return { mode: "course", idx: 0 };
  if (parts[0] === "admin" && typeof renderAdminView === "function") return { mode: "admin", idx: 0 };
  if (parts[0] === "soy-profe" && typeof renderTeacherRequestView === "function") return { mode: "teacherRequest", idx: 0 };
  if (parts[0] === "colegio" && parts[1] && typeof renderSchoolView === "function") return { mode: "school", idx: parts.slice(1).filter(Boolean).join("/") };
  if (parts[0] === "profe" && typeof renderTeacherView === "function") {
    return { mode: "teacher", idx: parts.slice(1).filter(Boolean).join("/") };
  }
  if (parts[0] === "libro") {
    if (typeof getBook !== "function" || !getBook()) return { mode: "exam", idx: 0 };
    return { mode: "book", idx: parts[1] ? decodeURIComponent(parts[1]) : "" };
  }
  if (parts[0] === "eje") {
    const idx = Number(parts[1]);
    if (Number.isInteger(idx) && idx >= 0 && idx < TOPICS.length) return { mode: "topic", idx };
  }
  return { mode: "home", idx: 0 };
}

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let hasRendered = false;
let inTransition = false;

/* ----------------------------------------------------------------------------
   CUENTA OBLIGATORIA
   Para usar Jitaku hay que tener cuenta. Sin sesión solo se ven la portada,
   el ingreso, los planes y las páginas legales; cualquier otra pantalla lleva
   a «Ingresar» y, al entrar, vuelve a la pantalla que se quería abrir.
   Mientras se revisa si hay sesión, se muestra una espera breve. Si el
   servicio de cuentas no carga (sin conexión), no se bloquea: el avance
   guardado en el celular sigue disponible.
   -------------------------------------------------------------------------- */
const PUBLIC_MODES = ["landing", "login", "legal", "plans"];
const AFTER_LOGIN_KEY = "jitaku-despues";

function authGate(mode) {
  if (PUBLIC_MODES.includes(mode)) return "";
  const cloud = window.JitakuCloud;
  if (!cloud) {
    // cloud.js aún no carga: si hay cuentas configuradas, se espera.
    const cfg = typeof JITAKU_CONFIG !== "undefined" ? JITAKU_CONFIG : null;
    return cfg && cfg.supabaseUrl && cfg.supabaseAnonKey ? "wait" : "";
  }
  if (!cloud.enabled) return "";
  if (!cloud.authResolved()) return "wait";
  if (!cloud.available()) return "";
  return cloud.getUser() ? "" : "login";
}

function accountRequired() {
  const cloud = window.JitakuCloud;
  return Boolean(cloud && cloud.enabled && cloud.authResolved() && cloud.available() && !cloud.getUser());
}

function rememberAfterLogin(hash) {
  try {
    if (hash && hash !== "#/" && hash !== "#") window.sessionStorage.setItem(AFTER_LOGIN_KEY, hash);
  } catch (_) {}
}

// La pantalla que se quería abrir antes de ingresar (se usa una sola vez).
function takeAfterLogin() {
  try {
    const h = window.sessionStorage.getItem(AFTER_LOGIN_KEY);
    window.sessionStorage.removeItem(AFTER_LOGIN_KEY);
    return h || "";
  } catch (_) {
    return "";
  }
}

function renderAuthWait() {
  currentMode = "wait";   // así ningún módulo redibuja otra pantalla mientras tanto
  document.body.setAttribute("data-route", "wait");
  mainContainer.innerHTML = `<section class="view gate-wait" aria-busy="true" aria-live="polite"><span class="gate-spinner" aria-hidden="true"></span><span class="sr-only">Revisando tu sesión…</span></section>`;
}

function renderRoute(mode, idx = 0) {
  const gate = authGate(mode);
  if (gate === "wait") {
    const hash = window.location.hash;
    renderAuthWait();
    const again = () => { if (window.location.hash === hash) renderRoute(mode, idx); };
    if (window.JitakuCloud) window.JitakuCloud.whenAuth().then(again);
    else setTimeout(again, 60);
    return;
  }
  if (gate === "login") {
    // La raíz lleva a la portada; lo demás, a ingresar (y luego de vuelta).
    const root = mode === "home" && (!window.location.hash || window.location.hash === "#/");
    if (!root) rememberAfterLogin(window.location.hash);
    const to = root ? "#/inicio" : "#/ingresar";
    history.replaceState(null, "", to);
    const r = parseRoute(to);
    mode = r.mode;
    idx = r.idx;
  }
  const run = () => {
    // El profesor ve solo su aula, salvo que active «Modo estudiante».
    // Se revisa al dibujar (no antes) por si el perfil llegó mientras tanto.
    const to = typeof aulaRedirect === "function" ? aulaRedirect(mode) : "";
    const r = to ? parseRoute(to) : null;
    if (r && r.mode !== mode) {
      history.replaceState(null, "", to);
      mode = r.mode;
      idx = r.idx;
    }
    currentMode = mode;
    if (typeof landingNoteRoute === "function") landingNoteRoute(mode);
    if (mode === "topic") activeTopicIndex = idx;
    document.body.setAttribute("data-route", mode);
    mainContainer.onclick = null;
    if (mode !== "book" && typeof reader !== "undefined" && reader.cleanup) reader.cleanup();
    if (mode === "home") renderHomeView();
    else if (mode === "exam") renderExamView();
    else if (mode === "simulation") renderSimulationView();
    else if (mode === "progress") renderProgressView();
    else if (mode === "book") renderBookView(idx);
    else if (mode === "teacher") renderTeacherView(idx);
    else if (mode === "plans") renderPlansView();
    else if (mode === "plan") renderPlanView();
    else if (mode === "diagnostic") renderDiagnosticView();
    else if (mode === "ready") renderReadyView();
    else if (mode === "legal") renderLegalView(idx);
    else if (mode === "course") renderCourseSpaceView();
    else if (mode === "admin") renderAdminView();
    else if (mode === "teacherRequest") renderTeacherRequestView();
    else if (mode === "school") renderSchoolView(idx);
    else if (mode === "landing") renderLandingView();
    else if (mode === "login") renderLoginView(idx);
    else renderTopicView(idx);
    window.scrollTo(0, 0);
    updateReadingProgress();
    if (typeof navUpdate === "function") navUpdate(mode, idx);
  };
  // Transición entre pantallas con la View Transitions API, si existe.
  if (hasRendered && document.startViewTransition && !reduceMotion.matches && !inTransition) {
    inTransition = true;
    const vt = document.startViewTransition(() => {
      try { run(); } finally { inTransition = false; }
    });
    // Si otra pantalla interrumpe la transición, no es un error.
    [vt.ready, vt.finished, vt.updateCallbackDone].forEach(pr => pr && pr.catch(() => {}));
  } else {
    run();
  }
  playViewEntrance();
  hasRendered = true;
}

// Mantiene el nombre usado por el resto de los módulos.
function selectTab(mode, topicIdx = 0) {
  const hash = routeHash(mode, topicIdx);
  if (window.location.hash !== hash) {
    history.pushState(null, "", hash);
  }
  renderRoute(mode, topicIdx);
}

// Al cerrar sesión dentro de la app, vuelve a la portada.
window.addEventListener("jitaku:profile", () => {
  if (typeof currentMode === "undefined" || PUBLIC_MODES.includes(currentMode)) return;
  if (accountRequired()) selectTab("landing");
});

window.addEventListener("popstate", () => {
  const r = parseRoute(window.location.hash);
  if (r) renderRoute(r.mode, r.idx);
});

// Los enlaces internos (data-route) navegan sin recargar la página.
document.addEventListener("click", e => {
  const link = e.target.closest("a[data-route]");
  if (!link || e.metaKey || e.ctrlKey || e.shiftKey || e.button > 0) return;
  const r = parseRoute(link.getAttribute("href"));
  if (!r) return;
  e.preventDefault();
  selectTab(r.mode, r.idx);
});

// Entrada suave del contenido al cambiar de pantalla (solo opacidad y transform).
function playViewEntrance() {
  mainContainer.removeAttribute("data-enter");
  void mainContainer.offsetWidth; // reinicia la animación
  mainContainer.setAttribute("data-enter", "");
}

document.title = `Jitaku · ${EXAM.shortName || EXAM.name}`;

// App instalable: caché sin conexión y botón «Instalar».
(function setupInstallableApp() {
  if ("serviceWorker" in navigator && /^https?:$/.test(window.location.protocol)) {
    navigator.serviceWorker.register("sw.js").catch(() => {});
  }
  const standalone = window.matchMedia("(display-mode: standalone)").matches || window.navigator.standalone === true;
  if (standalone) return;

  const bar = document.querySelector(".scroll-progress");
  let deferred = null;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "install-btn";
  btn.textContent = "Instalar";
  btn.hidden = true;
  if (bar) bar.appendChild(btn);

  window.addEventListener("beforeinstallprompt", e => {
    e.preventDefault();
    deferred = e;
    btn.hidden = false;
  });
  btn.addEventListener("click", async () => {
    if (!deferred) return;
    deferred.prompt();
    try { await deferred.userChoice; } catch (_) {}
    deferred = null;
    btn.hidden = true;
  });
  window.addEventListener("appinstalled", () => { btn.hidden = true; });

  // iPhone y iPad no muestran el aviso de instalación: se explica cómo hacerlo.
  const isIOS = /iPhone|iPad|iPod/.test(window.navigator.userAgent);
  const footer = document.getElementById("site-footer");
  if (isIOS && footer && !document.getElementById("ios-install-tip")) {
    const tip = document.createElement("p");
    tip.id = "ios-install-tip";
    tip.className = "install-tip";
    tip.textContent = "Para instalar Jitaku en tu iPhone: toca Compartir y luego «Agregar a inicio».";
    footer.after(tip);
  }
})();

window.addEventListener("scroll", () => window.requestAnimationFrame(updateReadingProgress), { passive: true });
startTimers();
{
  const first = parseRoute(window.location.hash) || { mode: "home", idx: 0 };
  renderRoute(first.mode, first.idx);
}
