"use strict";

/* ============================================================================
   MENÚ DE LA CUENTA
   Al tocar el avatar (arriba en el computador, abajo en el celular) se abre
   un menú corto con lo que más se usa. «Mi cuenta» abre la ventana completa
   de siempre (curso, plan, datos). Se cierra con Esc, tocando afuera o al
   elegir algo. Con teclado: flechas para moverse, Inicio/Fin, Tab sale.
   ============================================================================ */

const AMENU_ICONS = {
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0",
  progress: "M4 19h16M6 16l4-5 3 3 5-7",
  plans: "M4 7h16v10H4zM4 11h16M8 15h3",
  course: "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19a5 5 0 0 1 10 0M15.5 11a2.5 2.5 0 1 0 0-5M17 14.5a4.5 4.5 0 0 1 3.5 4.5",
  class: "M4 6h16v10H4zM9 20h6M12 16v4M8 10h5",
  school: "M3 20h18M5 20V10l7-5 7 5v10M9.5 20v-5h5v5",
  moon: "M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z",
  sun: "M12 7.5a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9zM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  out: "M15 4h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-3M10 16l-4-4 4-4M6 12h10"
};

let amenuEl = null;
let amenuTrigger = null;

function amenuIcon(key) {
  return `<svg class="amenu-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${AMENU_ICONS[key]}"/></svg>`;
}

function amenuItemsHtml(cloud) {
  const course = cloud.getCourse ? cloud.getCourse() : null;
  const schools = cloud.getSchools ? cloud.getSchools().filter(s => s.role === "admin") : [];
  const teacher = cloud.isTeacher && cloud.isTeacher();
  const link = (href, icon, text) => `<a class="amenu-item" role="menuitem" href="${href}" data-route="">${amenuIcon(icon)}<span>${escapeHtml(text)}</span></a>`;
  return [
    `<button type="button" class="amenu-item" role="menuitem" data-menu-account>${amenuIcon("user")}<span>Mi cuenta</span><small>Curso, plan y datos</small></button>`,
    link("#/progreso", "progress", "Mi progreso"),
    course ? link("#/curso", "course", "Mi curso") : "",
    teacher ? link("#/profe", "class", "Mi aula") : "",
    schools.length ? link(`#/colegio/${encodeURIComponent(schools[0].school_id)}`, "school", schools[0].name || "Mi colegio") : "",
    link("#/planes", "plans", "Planes y pases"),
    `<hr class="amenu-sep">`,
    `<button type="button" class="amenu-item is-quiet" role="menuitem" data-menu-logout>${amenuIcon("out")}<span>Cerrar sesión</span></button>`
  ].join("");
}

// Apariencia: Automática (la del celular), Clara u Oscura.
function amenuThemeHtml() {
  const pref = typeof themePref === "function" ? themePref() : "auto";
  const opt = (v, text) => `<button type="button" role="radio" aria-checked="${pref === v}" data-theme-pref="${v}">${text}</button>`;
  return `
    <p class="amenu-theme-label" id="amenu-theme-label">Apariencia</p>
    <div class="amenu-theme" role="radiogroup" aria-labelledby="amenu-theme-label">
      ${opt("auto", "Automática")}${opt("light", "Clara")}${opt("dark", "Oscura")}
    </div>`;
}

function accountMenuClose(returnFocus = true) {
  if (!amenuEl) return;
  const el = amenuEl;
  amenuEl = null;
  el.classList.add("is-leaving");
  const done = () => el.remove();
  el.addEventListener("animationend", done, { once: true });
  setTimeout(done, 200);
  document.removeEventListener("pointerdown", amenuOutside, true);
  document.removeEventListener("keydown", amenuKeys, true);
  window.removeEventListener("hashchange", amenuOnRoute);
  if (amenuTrigger) {
    amenuTrigger.setAttribute("aria-expanded", "false");
    if (returnFocus) amenuTrigger.focus({ preventScroll: true });
  }
  amenuTrigger = null;
}

function amenuOutside(e) {
  if (amenuEl && !amenuEl.contains(e.target) && !(amenuTrigger && amenuTrigger.contains(e.target))) accountMenuClose(false);
}
function amenuOnRoute() { accountMenuClose(false); }

function amenuKeys(e) {
  if (!amenuEl) return;
  const items = [...amenuEl.querySelectorAll(".amenu-item, [data-theme-pref]")];
  const i = items.indexOf(document.activeElement);
  if (e.key === "Escape") { e.preventDefault(); accountMenuClose(); return; }
  if (e.key === "Tab") { accountMenuClose(false); return; }
  let next = -1;
  if (e.key === "ArrowDown") next = (i + 1) % items.length;
  else if (e.key === "ArrowUp") next = (i - 1 + items.length) % items.length;
  else if (e.key === "Home") next = 0;
  else if (e.key === "End") next = items.length - 1;
  if (next >= 0) { e.preventDefault(); items[next].focus(); }
}

function accountMenuOpen(trigger) {
  const cloud = window.JitakuCloud;
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  if (!user) return false;
  if (amenuEl) { accountMenuClose(); return true; }
  const name = (cloud.getName && cloud.getName()) || "";
  const initial = (Array.from((name || user.email || "?").trim())[0] || "?").toUpperCase();
  const up = Boolean(trigger.closest(".tabbar"));
  const el = document.createElement("div");
  el.className = `amenu glass${up ? " is-up" : ""}`;
  el.id = "account-menu";
  el.setAttribute("role", "menu");
  el.setAttribute("aria-label", "Cuenta");
  el.innerHTML = `
    <div class="amenu-head">
      <span class="amenu-avatar" aria-hidden="true">${escapeHtml(initial)}</span>
      <span class="amenu-who"><strong>${escapeHtml(name || "Tu cuenta")}</strong><small>${escapeHtml(user.email || "")}</small></span>
    </div>
    <div class="amenu-list">${amenuItemsHtml(cloud)}</div>
    ${amenuThemeHtml()}`;
  document.body.appendChild(el);

  // Se ancla al botón que lo abrió: abajo a la derecha del avatar de arriba,
  // o encima del avatar de la barra inferior.
  const r = trigger.getBoundingClientRect();
  const rail = up && window.innerWidth >= 761;
  if (rail) {
    // Columna de la izquierda: el menú sale a la derecha del avatar.
    el.classList.remove("is-up");
    el.classList.add("is-side");
    el.style.left = `${r.right + 8}px`;
    el.style.bottom = `${Math.max(10, window.innerHeight - r.bottom)}px`;
  } else {
    el.style.right = `${Math.max(10, window.innerWidth - r.right)}px`;
    if (up) el.style.bottom = `${window.innerHeight - r.top + 10}px`;
    else el.style.top = `${r.bottom + 10}px`;
  }

  amenuEl = el;
  amenuTrigger = trigger;
  trigger.setAttribute("aria-expanded", "true");
  trigger.setAttribute("aria-controls", "account-menu");

  el.addEventListener("click", async e => {
    if (e.target.closest("[data-menu-account]")) { accountMenuClose(false); cloud.openModal(); return; }
    const themeBtn = e.target.closest("[data-theme-pref]");
    if (themeBtn) {
      if (typeof setThemePref === "function") setThemePref(themeBtn.dataset.themePref);
      el.querySelectorAll("[data-theme-pref]").forEach(b => b.setAttribute("aria-checked", String(b === themeBtn)));
      return;
    }
    if (e.target.closest("[data-menu-logout]")) {
      accountMenuClose(false);
      if (cloud.signOut) await cloud.signOut();
      return;
    }
    if (e.target.closest("a.amenu-item")) accountMenuClose(false);
  });
  document.addEventListener("pointerdown", amenuOutside, true);
  document.addEventListener("keydown", amenuKeys, true);
  window.addEventListener("hashchange", amenuOnRoute);
  const first = el.querySelector(".amenu-item");
  if (first) first.focus({ preventScroll: true });
  return true;
}
