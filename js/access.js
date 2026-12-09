"use strict";

/* ============================================================================
   PLAN GRATIS Y PASE
   Gratis: 1 práctica al día por eje, 1 ensayo completo al mes y los dos
   primeros capítulos del libro. Con pase (o cuenta de profesor): todo.
   Si las cuentas no están activadas (config.js vacío o paywall:false), no hay
   límites. Los límites se cuentan con el historial, que se sincroniza con la
   cuenta, así que valen en todos los dispositivos.
   ============================================================================ */

const FREE_LIMITS = { practicesPerDay: 1, simsPerMonth: 1, bookChapters: 2 };

// Precios de referencia; los oficiales están en la tabla public.plans.
const PASS_PLANS = [
  { code: "2w", name: "2 semanas", days: 14, price: 3990 },
  { code: "1m", name: "1 mes", days: 30, price: 6990, featured: true },
  { code: "6m", name: "6 meses", days: 180, price: 29990 }
];

const clp = n => "$" + Math.round(n).toLocaleString("es-CL");

const Access = (function () {
  const KEY = "jitaku-access";
  let state = {};
  try { state = JSON.parse(window.localStorage.getItem(KEY) || "{}") || {}; } catch (_) { state = {}; }

  function paywallOn() {
    const cfg = typeof JITAKU_CONFIG !== "undefined" ? JITAKU_CONFIG : {};
    return Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey) && cfg.paywall !== false;
  }
  function passActive() {
    return Boolean(state.passUntil && Date.parse(state.passUntil) > Date.now());
  }
  function full() {
    return !paywallOn() || Boolean(state.teacher) || passActive();
  }
  // Lo llama cloud.js al leer el perfil y el pase de la cuenta.
  function set(next) {
    const before = full();
    state = next || {};
    try { window.localStorage.setItem(KEY, JSON.stringify(state)); } catch (_) {}
    if (before !== full()) window.dispatchEvent(new CustomEvent("jitaku:access"));
  }

  const sameDay = (a, b) => a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  function practicesToday(topicKey) {
    const now = new Date();
    return (appStore.history[topicKey] || []).filter(r => r && r.date && sameDay(new Date(r.date), now)).length;
  }
  function simsThisMonth() {
    const now = new Date();
    return (appStore.history.simulation || []).filter(r => {
      const d = r && r.date ? new Date(r.date) : null;
      return d && d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth();
    }).length;
  }
  const canStartPractice = topicKey => full() || practicesToday(topicKey) < FREE_LIMITS.practicesPerDay;
  const canStartSim = () => full() || simsThisMonth() < FREE_LIMITS.simsPerMonth;
  const bookChapterOpen = idx => full() || idx < FREE_LIMITS.bookChapters;

  function loggedIn() {
    return Boolean(window.JitakuCloud && window.JitakuCloud.getUser && window.JitakuCloud.getUser());
  }

  const COPY = {
    practice: topicName => ({
      title: `Ya hiciste tu práctica de hoy en ${topicName}`,
      text: `El plan gratis incluye ${FREE_LIMITS.practicesPerDay} práctica al día por eje. Mañana tienes otra, o puedes practicar sin límite con un pase.`
    }),
    sim: () => ({
      title: "Ya rendiste tu ensayo gratis de este mes",
      text: "El plan gratis incluye 1 ensayo completo al mes. Con un pase puedes rendir todos los que quieras, que es la mejor forma de llegar preparado."
    }),
    book: () => ({
      title: "Este capítulo es parte del pase",
      text: `Con el plan gratis puedes leer los capítulos I y II completos. Con un pase lees el libro entero y lo descargas en PDF.`
    })
  };

  // Tarjeta que reemplaza al botón bloqueado (práctica, ensayo o capítulo).
  function paywallHtml(kind, arg) {
    const c = COPY[kind](arg);
    return `
      <section class="paywall" role="note">
        <span class="paywall-kicker">Plan gratis</span>
        <h3>${escapeHtml(c.title)}</h3>
        <p>${escapeHtml(c.text)}</p>
        <ul class="paywall-perks">
          <li>Prácticas ilimitadas en todos los ejes</li>
          <li>Ensayos completos con cronómetro, sin límite</li>
          <li>Libro completo y descarga en PDF</li>
        </ul>
        <div class="paywall-actions">
          <a class="submit-button" href="#/planes" data-route="">Ver planes desde ${clp(PASS_PLANS[0].price)}</a>
          ${!loggedIn() && paywallOn() ? '<button type="button" class="action-btn" data-paywall-login>Ya tengo un pase</button>' : ""}
        </div>
      </section>`;
  }

  // Misma tarjeta, en una ventana (para botones que no cambian de pantalla).
  function openPaywall(kind, arg) {
    const old = document.getElementById("paywall-modal");
    if (old) old.remove();
    const modal = document.createElement("div");
    modal.id = "paywall-modal";
    modal.className = "account-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-label", "Plan gratis");
    modal.innerHTML = `<div class="account-card paywall-card">${paywallHtml(kind, arg)}
      <div class="account-actions"><button type="button" class="action-btn" data-close>Ahora no</button></div></div>`;
    const close = () => modal.remove();
    modal.addEventListener("click", e => {
      if (e.target === modal || e.target.closest("[data-close]") || e.target.closest("a[data-route]")) close();
    });
    modal.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
    document.body.appendChild(modal);
    const first = modal.querySelector("a, button");
    if (first) first.focus();
  }

  // «Ya tengo un pase» abre el inicio de sesión desde cualquier tarjeta.
  document.addEventListener("click", e => {
    if (!e.target.closest("[data-paywall-login]")) return;
    const pm = document.getElementById("paywall-modal");
    if (pm) pm.remove();
    if (window.JitakuCloud) window.JitakuCloud.openModal("Inicia sesión con la cuenta que tiene tu pase.");
  });

  function status() {
    if (!paywallOn()) return { kind: "open" };
    if (state.teacher) return { kind: "teacher" };
    if (passActive()) return { kind: "pass", until: state.passUntil, plan: state.plan };
    return { kind: "free" };
  }

  return {
    full, set, status, paywallOn, practicesToday, simsThisMonth,
    canStartPractice, canStartSim, bookChapterOpen, paywallHtml, openPaywall,
    discount: () => (state.discount && !full() ? state.discount : 0)
  };
})();

function untilText(iso) {
  return new Date(iso).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}

/* ----------------------------- Página de planes ---------------------------- */
function renderPlansView() {
  focusedQuestionId = null;
  const st = Access.status();
  const discount = Access.discount();
  const featuredMonthly = PASS_PLANS.find(p => p.code === "1m").price;

  let banner = "";
  if (st.kind === "pass") banner = `<p class="plans-banner is-ok">Tu pase está activo hasta el <strong>${escapeHtml(untilText(st.until))}</strong>. Tienes acceso completo a todas las pruebas.</p>`;
  else if (st.kind === "teacher") banner = '<p class="plans-banner is-ok">Como profesor tienes acceso completo a Jitaku.</p>';
  else if (discount) banner = `<p class="plans-banner">Tu curso te da <strong>${discount} % de descuento</strong>. Ya está aplicado en los precios.</p>`;

  const cards = PASS_PLANS.map((p, i) => {
    const final = Math.round(p.price * (1 - discount / 100));
    const perMonth = p.days >= 60 ? Math.round(final / (p.days / 30)) : null;
    const save = p.days >= 60 ? Math.round(100 - (p.price / ((p.days / 30) * featuredMonthly)) * 100) : 0;
    return `
      <article class="plan-card reveal${p.featured ? " is-featured" : ""}" style="--i:${i + 1}">
        ${p.featured ? '<span class="plan-tag">El más elegido</span>' : save > 0 ? `<span class="plan-tag is-soft">Ahorras ${save} %</span>` : ""}
        <h3>${escapeHtml(p.name)}</h3>
        <p class="plan-price">${discount ? `<s>${clp(p.price)}</s> ` : ""}<strong>${clp(final)}</strong></p>
        <p class="plan-note">${perMonth ? `Equivale a ${clp(perMonth)} al mes` : `${clp(final / p.days)} al día`} · pago único</p>
        <button type="button" class="${p.featured ? "submit-button" : "action-btn"} plan-btn" data-plan="${p.code}"${st.kind === "pass" || st.kind === "teacher" ? " disabled" : ""}>Elegir ${escapeHtml(p.name)}</button>
      </article>`;
  }).join("");

  const row = (label, free, pass) => `<tr><th scope="row">${label}</th><td>${free}</td><td>${pass}</td></tr>`;
  const yes = '<span class="plans-yes" aria-label="Sí">✓</span>';
  const no = '<span class="plans-no" aria-label="No">—</span>';

  mainContainer.innerHTML = `
    <section class="view plans-view">
      ${viewHeadHtml({
        back: "#/prueba",
        kicker: "Planes",
        title: "Prepárate sin límites",
        lede: "Un solo pase sirve para todas las pruebas: M1, M2, Lectora, Ciencias e Historia. Pago único, sin renovación automática."
      })}
      ${banner}
      <div class="plan-grid">${cards}</div>
      <p class="plans-legal">Precios finales en pesos chilenos. Puedes arrepentirte dentro de 10 días y te devolvemos el dinero. Al comprar aceptas los <a href="#/terminos" data-route="">Términos y condiciones</a>.</p>

      <section class="file-folder">
        <h3 class="file-heading"><span>Gratis o con pase</span><span>Qué incluye</span></h3>
        <table class="plans-table">
          <thead><tr><th scope="col"><span class="sr-only">Función</span></th><th scope="col">Gratis</th><th scope="col">Con pase</th></tr></thead>
          <tbody>
            ${row("Prácticas por eje, con corrección y explicación", `${FREE_LIMITS.practicesPerDay} al día`, "Ilimitadas")}
            ${row("Ensayos completos con cronómetro", `${FREE_LIMITS.simsPerMonth} al mes`, "Ilimitados")}
            ${row("Libro de teoría y ejercicios", "Capítulos I y II", "Completo")}
            ${row("Libro en PDF para descargar", no, yes)}
            ${row("Nivel por eje y rangos", yes, yes)}
            ${row("Mi progreso y errores para repasar", yes, yes)}
            ${row("Progreso guardado en tu cuenta", yes, yes)}
          </tbody>
        </table>
      </section>

      <section class="file-folder plans-faq">
        <h3 class="file-heading"><span>Preguntas frecuentes</span><span></span></h3>
        <details><summary>¿Se renueva solo?</summary><p>No. Pagas una vez y el pase dura el tiempo que elegiste. Cuando vence, vuelves al plan gratis y tu progreso queda guardado.</p></details>
        <details><summary>¿Sirve para todas las pruebas?</summary><p>Sí. El pase abre M1, M2, Competencia Lectora, Ciencias e Historia, en todos tus dispositivos.</p></details>
        <details><summary>Mi profesor me dio un código. ¿Cómo uso el descuento?</summary><p>Inicia sesión, entra a «Mi cuenta» y únete a tu curso con el código. El descuento aparece solo en esta página.</p></details>
        <details><summary>¿Necesito una cuenta?</summary><p>Sí, el pase queda asociado a tu cuenta para que lo uses en el celular y en el computador.</p></details>
      </section>
    </section>`;

  mainContainer.onclick = e => {
    const btn = e.target.closest("[data-plan]");
    if (!btn) return;
    const plan = PASS_PLANS.find(p => p.code === btn.getAttribute("data-plan"));
    startCheckout(plan);
  };
}

// Pago: se conecta con Mercado Pago o Flow cuando exista la cuenta de comercio.
function startCheckout(plan) {
  const cloud = window.JitakuCloud;
  if (cloud && cloud.enabled && !(cloud.getUser && cloud.getUser())) {
    cloud.openModal(`Inicia sesión para comprar el pase de ${plan.name}. Así queda guardado en tu cuenta.`);
    return;
  }
  const modal = document.createElement("div");
  modal.id = "paywall-modal";
  modal.className = "account-modal";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "checkout-title");
  modal.innerHTML = `
    <div class="account-card">
      <h2 id="checkout-title">Pase de ${escapeHtml(plan.name)}</h2>
      <p>Estamos activando el pago en línea. Muy pronto podrás comprar tu pase aquí mismo, en un par de pasos.</p>
      <p>Si tu colegio o preuniversitario usa Jitaku, pregúntale a tu profesor: puede tener un código con descuento.</p>
      <div class="account-actions"><button type="button" class="action-btn is-accent" data-close>Entendido</button></div>
    </div>`;
  const close = () => modal.remove();
  modal.addEventListener("click", e => { if (e.target === modal || e.target.closest("[data-close]")) close(); });
  modal.addEventListener("keydown", e => { if (e.key === "Escape") close(); });
  const old = document.getElementById("paywall-modal");
  if (old) old.remove();
  document.body.appendChild(modal);
  modal.querySelector("[data-close]").focus();
}

// Franja en la portada de la prueba: cómo va el plan gratis hoy.
function planStripHtml() {
  const st = Access.status();
  if (st.kind === "open" || st.kind === "teacher") return "";
  if (st.kind === "pass") {
    return `<p class="plan-strip is-pass"><span>Pase activo hasta el ${escapeHtml(untilText(st.until))}</span></p>`;
  }
  const left = TOPICS.filter(t => Access.canStartPractice(t.key)).length;
  const sim = Access.canStartSim();
  return `
    <a class="plan-strip" href="#/planes" data-route="">
      <span><strong>Plan gratis</strong> · hoy te quedan ${left} de ${TOPICS.length} prácticas · ${sim ? "1 ensayo disponible este mes" : "ensayo del mes usado"}</span>
      <span class="plan-strip-cta">Ver planes</span>
    </a>`;
}

// Al cambiar el acceso (se cargó el pase o se cerró la sesión), se vuelve a dibujar.
window.addEventListener("jitaku:access", () => {
  if (typeof currentMode === "undefined") return;
  const paywallShown = Boolean(mainContainer.querySelector(".paywall"));
  if (["exam", "plans", "book"].includes(currentMode) || paywallShown) {
    const r = parseRoute(window.location.hash);
    if (r) renderRoute(r.mode, r.idx);
  }
});
