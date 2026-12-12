"use strict";

/* ============================================================================
   PÁGINA PRINCIPAL E INGRESO
   #/             Qué es Jitaku (para quien llega por primera vez y sin cuenta;
                  a quien ya usa la app lo lleva directo a elegir prueba)
   #/inicio       Qué es Jitaku, siempre
   #/pruebas      Elegir prueba (antes era #/)
   #/ingresar     ¿Cómo usarás Jitaku? Colegio, profesor o estudiante
   #/ingresar/colegio | profesor | estudiante   Ingreso con correo y código
   Después de entrar, cada camino lleva a su lugar: el panel del colegio, el
   aula del profesor (o la solicitud de profesor) o la práctica del alumno.
   ============================================================================ */

const LOGIN_INTENT_KEY = "jitaku-ingreso";
const LOGIN_EXPLORING_KEY = "jitaku-explorando";

const LOGIN_ROLES = {
  colegio: {
    title: "Soy colegio",
    short: "Colegio",
    note: "Dirección, UTP o coordinación",
    icon: "M3 21h18M5 21V10l7-5 7 5v11M9 21v-6h6v6M10 11h4",
    heading: "Ingreso del colegio",
    help: "Entra con el correo de la persona que administra el colegio en Jitaku. Desde ahí cargas cursos, profesores y alumnos, y ves la licencia."
  },
  profesor: {
    title: "Soy profesor",
    short: "Profesor",
    note: "De un colegio, un preu o particular",
    icon: "M4 19V6a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v9H8M4 19a2 2 0 0 0 2 2h14M8 8h8M8 12h5",
    heading: "Ingreso de profesores",
    help: "Si tu colegio usa Jitaku, entra con el correo que tiene el colegio y verás tus cursos. Si haces clases por tu cuenta, al entrar completas una solicitud corta."
  },
  estudiante: {
    title: "Soy estudiante",
    short: "Estudiante",
    note: "Preparo la PAES",
    icon: "M12 4l9 4-9 4-9-4 9-4zM7 10.5V15c0 1.5 2.2 3 5 3s5-1.5 5-3v-4.5",
    heading: "Ingreso de estudiantes",
    help: "Tu avance se guarda en tu cuenta y lo ves en el celular y en el computador. Si tu colegio te inscribió, usa el correo que entregaste al colegio y quedarás en tu curso."
  }
};
const LOGIN_ORDER = ["colegio", "profesor", "estudiante"];

const LANDING_AUDIENCES = [
  { role: "estudiante", kicker: "Estudiantes", title: "Practica lo que más te cuesta",
    items: ["Un diagnóstico de 16 minutos arma tu plan semanal hasta la PAES.",
            "Preguntas a tu nivel en cada eje y repaso de las que fallaste.",
            "Ensayos con el tiempo real y un puntaje estimado.",
            "Rachas, niveles y «¿Estoy listo?» para saber cuánto te falta."] },
  { role: "profesor", kicker: "Profesores", title: "Sigue a tu curso sin corregir a mano",
    items: ["El nivel de cada alumno por eje y quién necesita apoyo.",
            "Tareas con fecha límite: práctica, repaso o ensayo.",
            "Aula virtual: anuncios, material y notas de 1,0 a 7,0.",
            "Los errores más comunes del curso, para repasarlos en clase."] },
  { role: "colegio", kicker: "Colegios", title: "Una licencia para todo el colegio",
    items: ["Cargas alumnos y profesores con una planilla de Excel.",
            "Cada curso con sus profesores, uno por asignatura.",
            "Acceso completo para cada alumno mientras dure la licencia.",
            "Cada persona entra con su correo. No pedimos el RUT."] }
];

const LANDING_STEPS = [
  ["Ingresa con tu correo", "Sin contraseñas: te llega un código de 6 dígitos y listo."],
  ["Haz el diagnóstico", "En 16 minutos sabemos en qué eje estás fuerte y en cuál no."],
  ["Practica y mide", "Tu plan te dice qué hacer cada día, y los ensayos muestran cuánto avanzas."]
];

const LANDING_SCHOOL_FAQ = ["¿Cómo funciona para un colegio?", () =>
  "El colegio paga una licencia anual por cupos de alumnos. La administración carga una planilla con nombre, correo y curso de cada persona; cada una entra con su correo y queda en su curso. Para una demostración o una cotización, escríbenos."];

function landingSvg(path, cls = "") {
  return `<svg class="${cls}" viewBox="0 0 24 24" aria-hidden="true"><path d="${path}"/></svg>`;
}

function landingContactHref(subject) {
  const mail = typeof LEGAL !== "undefined" && LEGAL.email ? LEGAL.email : "";
  return mail ? `mailto:${mail}?subject=${encodeURIComponent(subject)}` : "#/inicio";
}

function landingStore(key, value) {
  try {
    const st = key === LOGIN_EXPLORING_KEY ? window.sessionStorage : window.localStorage;
    if (value === undefined) return st.getItem(key);
    if (value === null) st.removeItem(key); else st.setItem(key, value);
  } catch (_) {}
  return null;
}

// ¿Se muestra «Qué es Jitaku» en #/? Solo a quien llega por primera vez, sin
// cuenta, y todavía no entró a practicar en esta visita.
function landingShouldShow() {
  if (landingStore("jitaku-rol")) return false;
  if (landingStore(LOGIN_EXPLORING_KEY)) return false;
  return typeof isFirstVisit === "function" ? isFirstVisit() : true;
}

// main.js avisa cada pantalla: si ya entró a la app, #/ lo lleva a las pruebas.
function landingNoteRoute(mode) {
  if (!["landing", "login", "legal"].includes(mode)) landingStore(LOGIN_EXPLORING_KEY, "1");
}

/* ------------------------------ Página principal ------------------------- */
function renderLandingView() {
  const audiences = LANDING_AUDIENCES.map((a, i) => `
    <article class="ld-aud reveal" style="--i:${i + 3}">
      <span class="ld-aud-icon">${landingSvg(LOGIN_ROLES[a.role].icon)}</span>
      <p class="ld-kicker">${a.kicker}</p>
      <h3>${escapeHtml(a.title)}</h3>
      <ul>${a.items.map(t => `<li>${escapeHtml(t)}</li>`).join("")}</ul>
      <a class="action-btn${a.role === "estudiante" ? " is-accent" : ""}" href="#/ingresar/${a.role}" data-route="">${escapeHtml(LOGIN_ROLES[a.role].title)}</a>
    </article>`).join("");
  const steps = LANDING_STEPS.map(([t, d], i) => `
    <li class="ld-step"><span class="ld-step-n">0${i + 1}</span><strong>${escapeHtml(t)}</strong><p>${escapeHtml(d)}</p></li>`).join("");
  const features = typeof WELCOME_FEATURES !== "undefined" ? WELCOME_FEATURES.map(f => `
    <li class="wl-feature">
      ${landingSvg(f.icon)}
      <div><strong>${escapeHtml(f.title)}</strong><p>${escapeHtml(f.text)}</p></div>
    </li>`).join("") : "";
  const faqs = (typeof WELCOME_FAQ !== "undefined" ? WELCOME_FAQ : []).concat([LANDING_SCHOOL_FAQ]).map(([q, a]) => `
    <details class="wl-faq"><summary>${escapeHtml(q)}</summary><p>${escapeHtml(a())}</p></details>`).join("");
  const exams = Object.values(PAES_EXAMS).filter(e => e.ready).length;

  mainContainer.innerHTML = `
    <section class="view landing-view" aria-labelledby="ld-title">
      <header class="ld-hero">
        <div class="ld-hero-copy">
          <p class="ld-eyebrow reveal" style="--i:0">Preparación PAES, hecha en Chile</p>
          <h1 id="ld-title" class="reveal" style="--i:1">Prepara la PAES con un plan, no a ciegas.</h1>
          <p class="ld-lede reveal" style="--i:2">Jitaku reúne práctica por eje, ensayos con cronómetro y un plan de estudio que se adapta a ti. Para estudiantes, profesores y colegios.</p>
          <div class="ld-ctas reveal" style="--i:3">
            <a class="ld-btn is-primary" href="#/ingresar" data-route="">Crear cuenta gratis</a>
            <a class="ld-btn" href="#/ingresar" data-route="">Ya tengo cuenta</a>
          </div>
        </div>
        <div class="ld-orb" aria-hidden="true"><canvas data-orb></canvas></div>
      </header>

      <ul class="ld-proof" aria-label="Jitaku en números">
        <li><strong>1.100+</strong><span>preguntas originales con explicación</span></li>
        <li><strong>${exams}</strong><span>pruebas PAES: M1, M2, Lectora, Ciencias e Historia</span></li>
        <li><strong>Gratis</strong><span>para empezar, sin tarjeta</span></li>
        <li><strong>Celular</strong><span>se instala como app y funciona sin conexión</span></li>
      </ul>

      <section class="ld-section" aria-labelledby="ld-aud-title">
        <div class="section-rule"><span>01 //</span><span id="ld-aud-title">Para quién es</span></div>
        <div class="ld-auds">${audiences}</div>
      </section>

      <section class="ld-section" aria-labelledby="ld-how-title">
        <div class="section-rule"><span>02 //</span><span id="ld-how-title">Cómo funciona</span></div>
        <ol class="ld-steps">${steps}</ol>
      </section>

      <section class="ld-section" aria-labelledby="ld-feat-title">
        <div class="section-rule"><span>03 //</span><span id="ld-feat-title">Qué incluye</span></div>
        <ul class="wl-features">${features}</ul>
        <div class="wl-cta">
          <a class="action-btn" href="#/planes" data-route="">Plan gratis y pases</a>
          <a class="link-btn" href="${landingContactHref("Jitaku para mi colegio")}">Cotizar para un colegio</a>
        </div>
      </section>

      <section class="ld-section" aria-labelledby="ld-faq-title">
        <div class="section-rule"><span>04 //</span><span id="ld-faq-title">Preguntas frecuentes</span></div>
        <div class="ld-faqs">${faqs}</div>
      </section>

      <section class="ld-final">
        <h2>Empieza hoy. El primer ensayo es gratis.</h2>
        <div class="ld-ctas">
          <a class="ld-btn is-primary is-light" href="#/ingresar" data-route="">Crear cuenta gratis</a>
          <a class="ld-btn is-ghost" href="#/ingresar" data-route="">Ya tengo cuenta</a>
        </div>
      </section>
    </section>`;
  if (typeof mountOrbs === "function") mountOrbs(mainContainer);
}

/* ---------------------------------- Ingreso -------------------------------- */
const loginState = { role: "", step: "email", email: "", sentAt: 0, busy: false, msg: "", msgOk: false };
let loginTick = null;

function loginCloud() { return window.JitakuCloud || null; }

function loginRoleCardsHtml(active) {
  return `
    <nav class="ld-roles${active ? " is-compact" : ""}" aria-label="¿Cómo usarás Jitaku?">
      ${LOGIN_ORDER.map((key, i) => {
        const r = LOGIN_ROLES[key];
        const cur = key === active;
        return `
        <a class="ld-role${active ? "" : " reveal"}${cur ? " is-current" : ""}"${active ? "" : ` style="--i:${i + 1}"`} href="#/ingresar/${key}" data-route=""${cur ? ' aria-current="page"' : ""}>
          <span class="ld-role-icon">${landingSvg(r.icon)}</span>
          <span class="ld-role-text"><strong><span class="ld-full">${r.title}</span><span class="ld-short">${r.short}</span></strong><small>${r.note}</small></span>
          ${active ? "" : ARROW}
        </a>`;
      }).join("")}
    </nav>`;
}

function loginPanelBodyHtml() {
  const r = LOGIN_ROLES[loginState.role];
  const cloud = loginCloud();
  const len = cloud && cloud.otpLength ? cloud.otpLength : 6;
  const status = `<p class="ld-status${loginState.msgOk ? " is-ok" : ""}" id="ld-status" role="status" aria-live="polite">${escapeHtml(loginState.msg)}</p>`;
  if (loginState.step === "code") {
    return `
      <form class="account-form ld-form" id="ld-code-form" novalidate>
        <label for="ld-code">Escribe el código de ${len} dígitos que enviamos a <strong>${escapeHtml(loginState.email)}</strong></label>
        <input id="ld-code" class="otp-input" name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="${len}" placeholder="${"0".repeat(len)}" aria-describedby="ld-status">
        <button type="submit" class="ld-btn is-primary is-block lg-go"><span>Entrar</span><span class="lg-go-dot" aria-hidden="true">${ARROW}</span></button>
      </form>
      ${status}
      <div class="otp-links">
        <button type="button" class="link-btn" id="ld-resend">Reenviar código</button>
        <button type="button" class="link-btn" id="ld-change">Usar otro correo</button>
      </div>
      <p class="ld-hint">Puede tardar un minuto en llegar. Revisa también la carpeta de spam.</p>`;
  }
  return `
    <form class="account-form ld-form" id="ld-email-form" novalidate>
      <label for="ld-email">${loginState.role === "colegio" ? "Correo de la administración" : "Tu correo"}</label>
      <input id="ld-email" type="email" name="email" autocomplete="email" inputmode="email" placeholder="${loginState.role === "estudiante" ? "tu@correo.cl" : "nombre@colegio.cl"}" value="${escapeHtml(loginState.email)}" aria-describedby="ld-status">
      <button type="submit" class="ld-btn is-primary is-block lg-go"><span>Enviarme un código</span><span class="lg-go-dot" aria-hidden="true">${ARROW}</span></button>
    </form>
    ${status}
    ${cloud && cloud.googleEnabled ? `<div class="ld-or"><span>o</span></div><button type="button" class="ld-btn is-block" id="ld-google">Continuar con Google</button>` : ""}
    ${loginState.role === "colegio" ? `<p class="ld-hint">¿Tu colegio aún no usa Jitaku? <a href="${landingContactHref("Jitaku para mi colegio")}">Escríbenos</a> y te mostramos cómo funciona.</p>` : ""}

    <p class="ld-legal">Al continuar aceptas los <a href="#/terminos" data-route="">Términos y condiciones</a> y la <a href="#/privacidad" data-route="">Política de privacidad</a>.</p>`;
}

function renderLoginView(role) {
  clearTimeout(loginTick);
  const key = LOGIN_ROLES[role] ? role : "";
  if (key !== loginState.role) Object.assign(loginState, { role: key, step: "email", msg: "", msgOk: false });
  const cloud = loginCloud();
  const user = cloud && cloud.getUser ? cloud.getUser() : null;

  let panel = "";
  if (user) {
    const r = LOGIN_ROLES[key];
    panel = `
      <section class="ld-panel">
        ${loginAfterHtml(cloud, user)}
      </section>`;
  } else if (key) {
    const r = LOGIN_ROLES[key];
    panel = `
      <section class="ld-panel" aria-labelledby="ld-panel-title">
        <h3 id="ld-panel-title">${r.heading}</h3>
        <p class="ld-panel-help">${escapeHtml(r.help)}</p>
        <div id="ld-panel-body">${cloud && cloud.enabled === false ? '<p class="ld-status">Las cuentas no están activadas en esta página.</p>' : loginPanelBodyHtml()}</div>
      </section>`;
  }

  const lede = user ? "" : key
    ? "Te enviamos un código a tu correo, sin contraseñas. Si es tu primera vez, tu cuenta se crea al entrar."
    : "Para usar Jitaku necesitas una cuenta. Elige tu camino: entras con tu correo y, si es tu primera vez, la cuenta se crea sola.";
  mainContainer.innerHTML = `
    <section class="view login-view" aria-labelledby="ld-login-title">
      <div class="lg-shell">
        <div class="lg-card">
          <span class="lg-mark" aria-hidden="true">${document.querySelector(".brand-mark") ? document.querySelector(".brand-mark").outerHTML : ""}</span>
          <a class="back-link" href="${key && !user ? "#/ingresar" : "#/"}" data-route="">${backArrow()}${key && !user ? "Cambiar" : "Inicio"}</a>
          <h2 id="ld-login-title" class="lg-title">${user ? "Ya entraste" : "Ingresa o crea tu cuenta"}</h2>
          ${lede ? `<p class="lg-lede">${lede}</p>` : ""}
          ${user ? "" : loginRoleCardsHtml(key)}
          ${panel}
        </div>
      </div>
    </section>`;
  if (!user && key) loginBind();
}

// Qué ve quien ya inició sesión en #/ingresar.
function loginAfterHtml(cloud, user) {
  const schools = cloud.getSchools ? cloud.getSchools().filter(s => s.role === "admin") : [];
  const wantsSchool = loginState.role === "colegio";
  if (wantsSchool && !schools.length) {
    return `
      <h3>Esta cuenta no administra un colegio</h3>
      <p class="ld-panel-help">Entraste como <strong>${escapeHtml(user.email || "")}</strong>, pero ese correo no está registrado como administración de un colegio en Jitaku.</p>
      <ul class="ld-list">
        <li>Si tu colegio ya usa Jitaku, entra con el correo que registró la dirección.</li>
        <li>Si quieres usar Jitaku en tu colegio, <a href="${landingContactHref("Jitaku para mi colegio")}">escríbenos</a> y lo dejamos listo.</li>
      </ul>
      <div class="ld-ctas"><button type="button" class="ld-btn" id="ld-logout">Entrar con otro correo</button><a class="ld-btn" href="#/" data-route="">Ir al inicio</a></div>`;
  }
  const dest = schools.length ? [`#/colegio/${encodeURIComponent(schools[0].school_id)}`, `Ir a ${schools[0].name}`]
    : cloud.isTeacher && cloud.isTeacher() ? ["#/profe", "Ir a mi aula"]
    : ["#/pruebas", "Ir a practicar"];
  return `
    <h3>Sesión iniciada</h3>
    <p class="ld-panel-help">Entraste como <strong>${escapeHtml(user.email || "")}</strong>.</p>
    <div class="ld-ctas"><a class="ld-btn is-primary" href="${dest[0]}" data-route="">${escapeHtml(dest[1])}</a><button type="button" class="ld-btn" id="ld-logout">Cerrar sesión</button></div>`;
}

function loginSetMsg(text, ok = false) {
  loginState.msg = text;
  loginState.msgOk = ok;
  const el = document.getElementById("ld-status");
  if (el) { el.textContent = text; el.classList.toggle("is-ok", ok); }
}

function loginRerenderBody(focusSel) {
  const body = document.getElementById("ld-panel-body");
  if (!body) return;
  body.innerHTML = loginPanelBodyHtml();
  body.setAttribute("data-swap", "");
  loginBind();
  const el = focusSel && body.querySelector(focusSel);
  if (el) el.focus();
}

function loginBind() {
  const cloud = loginCloud();
  if (!cloud) return;
  const emailForm = document.getElementById("ld-email-form");
  if (emailForm) {
    emailForm.addEventListener("submit", async e => {
      e.preventDefault();
      const email = emailForm.email.value.trim().toLowerCase();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { loginSetMsg("Revisa tu correo: parece que le falta algo."); emailForm.email.focus(); return; }
      if (loginState.busy) return;
      loginState.busy = true;
      const btn = emailForm.querySelector("button");
      btn.disabled = true;
      loginSetMsg("Enviando código…");
      landingStore(LOGIN_INTENT_KEY, loginState.role);
      const res = await cloud.requestCode(email);
      loginState.busy = false;
      btn.disabled = false;
      if (!res.ok) { loginSetMsg(res.message); return; }
      Object.assign(loginState, { step: "code", email, sentAt: Date.now() });
      loginSetMsg(`Te enviamos un código a ${email}.`, true);
      loginRerenderBody("#ld-code");
    });
  }
  const google = document.getElementById("ld-google");
  if (google) google.addEventListener("click", async () => {
    landingStore(LOGIN_INTENT_KEY, loginState.role);
    loginSetMsg("Abriendo Google…");
    const res = await cloud.googleLogin();
    if (!res.ok) loginSetMsg(res.message);
  });
  const codeForm = document.getElementById("ld-code-form");
  if (codeForm) {
    const input = codeForm.code;
    const len = cloud.otpLength || 6;
    const verify = async () => {
      const token = input.value.replace(/\D/g, "");
      if (token.length !== len || loginState.busy) return;
      loginState.busy = true;
      loginSetMsg("Verificando…");
      const res = await cloud.confirmCode(loginState.email, token);
      loginState.busy = false;
      if (!res.ok) { loginSetMsg(res.message); input.select(); return; }
      loginSetMsg("¡Listo! Entrando…", true);
      Object.assign(loginState, { step: "email", email: "" });
    };
    input.addEventListener("input", () => {
      input.value = input.value.replace(/\D/g, "").slice(0, len);
      if (input.value.length === len) verify();
    });
    codeForm.addEventListener("submit", e => { e.preventDefault(); verify(); });
    const resend = document.getElementById("ld-resend");
    const tick = () => {
      if (!document.body.contains(resend)) return;
      const left = Math.max(0, 60 - Math.floor((Date.now() - loginState.sentAt) / 1000));
      resend.disabled = left > 0;
      resend.textContent = left > 0 ? `Reenviar código (${left} s)` : "Reenviar código";
      if (left > 0) loginTick = setTimeout(tick, 1000);
    };
    tick();
    resend.addEventListener("click", async () => {
      const res = await cloud.requestCode(loginState.email);
      if (!res.ok) { loginSetMsg(res.message); return; }
      loginState.sentAt = Date.now();
      loginSetMsg(`Te enviamos un código nuevo a ${loginState.email}.`, true);
      tick();
    });
    document.getElementById("ld-change").addEventListener("click", () => {
      Object.assign(loginState, { step: "email", msg: "", msgOk: false });
      loginRerenderBody("#ld-email");
    });
  }
}

// Cerrar sesión desde #/ingresar (para entrar con otro correo).
document.addEventListener("click", async e => {
  if (!e.target.closest("#ld-logout")) return;
  const cloud = loginCloud();
  if (cloud && cloud.signOut) await cloud.signOut();
  Object.assign(loginState, { step: "email", email: "", msg: "", msgOk: false });
  if (typeof currentMode !== "undefined" && currentMode === "login") renderLoginView(loginState.role);
});

// Al terminar de entrar, cada camino va a su lugar.
window.addEventListener("jitaku:profile", () => {
  const cloud = loginCloud();
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  if (typeof currentMode === "undefined") return;
  const intent = landingStore(LOGIN_INTENT_KEY);
  if (user && intent) {
    landingStore(LOGIN_INTENT_KEY, null);
    const schools = cloud.getSchools ? cloud.getSchools().filter(s => s.role === "admin") : [];
    if (intent === "colegio") {
      if (schools.length) { selectTab("school", encodeURIComponent(schools[0].school_id)); return; }
      loginState.role = "colegio";
      selectTab("login", "colegio");
      return;
    }
    if (intent === "profesor") { selectTab(cloud.isTeacher() ? "teacher" : "teacherRequest"); return; }
    if (cloud.isTeacher()) { selectTab("teacher"); return; }
    const after = typeof takeAfterLogin === "function" ? takeAfterLogin() : "";
    const r = after ? parseRoute(after) : null;
    if (r && !["landing", "login"].includes(r.mode)) { history.pushState(null, "", after); renderRoute(r.mode, r.idx); return; }
    selectTab("home");
    return;
  }
  // Entró sin haber elegido camino (sesión que ya existía): vuelve a donde iba.
  if (user && currentMode === "login") {
    const after = typeof takeAfterLogin === "function" ? takeAfterLogin() : "";
    const r = after ? parseRoute(after) : null;
    if (r && !["landing", "login"].includes(r.mode)) { history.replaceState(null, "", after); renderRoute(r.mode, r.idx); return; }
  }
  if (currentMode === "login") renderLoginView(loginState.role);
  else if (user && currentMode === "landing" && (window.location.hash === "" || window.location.hash === "#/")) renderRoute("home");
});
