"use strict";

/* ============================================================================
   NAVEGACIÓN PRINCIPAL
   Como YouTube o Instagram: en el celular, una barra abajo con íconos y
   nombre; en pantallas anchas, una columna a la izquierda con lo mismo.
   La pestaña activa lleva el ícono marcado y una pastilla suave detrás.
     · estudiante o visitante: Inicio · Ensayo · Progreso · Libro/Mi curso · Tú
     · profesor (modo aula):   Aula · Colegio · Libro · Admin · Tú
   Se esconde mientras corre un ensayo con cronómetro y dentro del lector.
   ============================================================================ */

const NAV_ICONS = {
  home: "M4 11.5 12 5l8 6.5V19a1 1 0 0 1-1 1h-4.5v-5.5h-5V20H5a1 1 0 0 1-1-1z",
  test: "M7 4h10a1 1 0 0 1 1 1v15l-3-2-3 2-3-2-3 2V5a1 1 0 0 1 1-1zM9 9h6M9 13h4",
  progress: "M4 19h16M6 16l4-5 3 3 5-7",
  book: "M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5A1.5 1.5 0 0 0 4 20.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5.7 1.5 1.5z",
  course: "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19a5 5 0 0 1 10 0M15.5 11a2.5 2.5 0 1 0 0-5M17 14.5a4.5 4.5 0 0 1 3.5 4.5",
  class: "M4 6h16v10H4zM9 20h6M12 16v4M8 10h5",
  school: "M3 20h18M5 20V10l7-5 7 5v10M9.5 20v-5h5v5",
  admin: "M12 3l7 3v5c0 4.5-3 8-7 10-4-2-7-5.5-7-10V6zM9 12l2 2 4-4",
  timer: "M12 21a8 8 0 1 0 0-16 8 8 0 0 0 0 16zM12 9v4l2.5 2.5M9.5 2.5h5M19 6l1.5-1.5"
};

function navItems() {
  const cloud = window.JitakuCloud;
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  const teacherMode = typeof aulaTeacherMode === "function" && aulaTeacherMode();
  const hasBook = typeof getBook === "function" && Boolean(getBook());
  if (teacherMode) {
    const schools = cloud && cloud.getSchools ? cloud.getSchools().filter(s => s.role === "admin") : [];
    const items = [{ key: "aula", label: "Mi aula", icon: "class", href: "#/profe" }];
    if (schools.length) items.push({ key: "colegio", label: "Colegio", icon: "school", href: `#/colegio/${encodeURIComponent(schools[0].school_id)}` });
    if (hasBook) items.push({ key: "libro", label: "Libro", icon: "book", href: "#/libro" });
    if (cloud && cloud.isAdmin && cloud.isAdmin()) items.push({ key: "admin", label: "Administración", icon: "admin", href: "#/admin" });
    return items;
  }
  const course = user && cloud.getCourse ? cloud.getCourse() : null;
  const items = [
    { key: "inicio", label: "Inicio", icon: "home", href: "#/prueba" },
    { key: "ensayo", label: "Ensayo", icon: "timer", href: "#/ensayo" },
    { key: "progreso", label: "Progreso", icon: "progress", href: "#/progreso" }
  ];
  if (course) items.push({ key: "curso", label: "Mi curso", icon: "course", href: "#/curso" });
  else if (hasBook) items.push({ key: "libro", label: "Libro", icon: "book", href: "#/libro" });
  return items;
}

// Pestaña activa según la pantalla.
function navActiveKey(mode, idx) {
  return {
    home: "inicio", landing: "inicio",
    exam: "inicio", topic: "inicio", plan: "inicio", plans: "inicio", diagnostic: "inicio", ready: "inicio",
    simulation: "ensayo",
    progress: "progreso", book: "libro", course: "curso",
    teacher: "aula", school: "colegio", admin: "admin",
    login: "cuenta", teacherRequest: "cuenta"
  }[mode] || "";
}

function navHidden(mode, idx) {
  if (typeof accountRequired === "function" && accountRequired()) return true; // sin cuenta no hay app que navegar
  if (mode === "simulation") {                          // solo mientras corre el cronómetro
    const sim = typeof peekSimulationSession === "function" ? peekSimulationSession() : null;
    return Boolean(sim && !sim.completed);
  }
  if (mode === "book" && idx) return true;                // dentro del lector
  if (mode === "diagnostic" && typeof appStore !== "undefined" && appStore.diagnostic && appStore.diagnostic.started && !appStore.diagnostic.done) return true;
  return false;
}

function navAvatarHtml() {
  const cloud = window.JitakuCloud;
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  if (!user) {
    return `<svg class="tabbar-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4.5 20a7.5 7.5 0 0 1 15 0"/></svg>`;
  }
  const name = (cloud.getName && cloud.getName()) || user.email || "?";
  const initial = (Array.from(name.trim())[0] || "?").toUpperCase();
  return `<span class="tabbar-avatar" aria-hidden="true">${escapeHtml(initial)}</span>`;
}

let navState = { mode: "", idx: "" };

function navRender() {
  let bar = document.getElementById("tabbar");
  if (!bar) {
    bar = document.createElement("nav");
    bar.id = "tabbar";
    bar.className = "tabbar";
    bar.setAttribute("aria-label", "Navegación principal");
    document.body.appendChild(bar);
    bar.addEventListener("click", e => {
      const acc = e.target.closest("[data-tab-account]");
      if (!acc) return;
      e.preventDefault();
      const cloud = window.JitakuCloud;
      if (cloud && cloud.getUser && cloud.getUser()) {
        if (!(typeof accountMenuOpen === "function" && accountMenuOpen(acc))) cloud.openModal();
      }
      else if (typeof selectTab === "function") selectTab("login");
    });
  }
  const items = navItems();
  const active = navActiveKey(navState.mode, navState.idx);
  const cloud = window.JitakuCloud;
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  const all = items.concat([{ key: "cuenta", label: user ? "Tú" : "Ingresar", account: true }]);
  bar.style.setProperty("--tabs", all.length);
  bar.dataset.keys = all.map(i => i.key).join(",");
  bar.innerHTML = all.map(i => {
    const on = i.key === active;
    const cur = on ? ' aria-current="page"' : "";
    if (i.account) {
      return `
      <a class="tabbar-item${on ? " is-active" : ""}" href="${user ? "#" : "#/ingresar"}" data-tab-account aria-label="${user ? "Tú, mi cuenta" : "Ingresar"}"${user ? ' aria-haspopup="menu" aria-expanded="false"' : ""}${cur}>
        <span class="tabbar-pill">${navAvatarHtml()}</span><span class="tabbar-label">${escapeHtml(i.label)}</span>
      </a>`;
    }
    return `
      <a class="tabbar-item${on ? " is-active" : ""}" href="${i.href}" data-route="" aria-label="${escapeHtml(i.label)}"${cur}>
        <span class="tabbar-pill"><svg class="tabbar-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${NAV_ICONS[i.icon]}"/></svg></span><span class="tabbar-label">${escapeHtml(i.label)}</span>
      </a>`;
  }).join("");
  const hidden = navHidden(navState.mode, navState.idx);
  bar.hidden = false;
  bar.classList.toggle("is-hidden", hidden);
  bar.setAttribute("aria-hidden", hidden ? "true" : "false");
  bar.inert = hidden;
  document.body.toggleAttribute("data-tabbar", !hidden);
}

// main.js avisa cada cambio de pantalla. Si la lista de pestañas no cambió,
// solo se marca la activa (sin volver a dibujar la barra).
function navUpdate(mode, idx) {
  const prev = navState;
  navState = { mode, idx: idx || "" };
  const bar = document.getElementById("tabbar");
  if (!bar) { navRender(); return; }
  const keys = navItems().map(i => i.key).concat(["cuenta"]);
  if (keys.join(",") !== bar.dataset.keys || prev.mode === "") { navRender(); return; }
  const active = navActiveKey(mode, idx);
  const links = [...bar.querySelectorAll(".tabbar-item")];
  const pos = keys.indexOf(active);
  links.forEach((a, i) => {
    a.classList.toggle("is-active", i === pos);
    if (i === pos) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
  });
  const hidden = navHidden(mode, idx);
  bar.classList.toggle("is-hidden", hidden);
  bar.setAttribute("aria-hidden", hidden ? "true" : "false");
  bar.inert = hidden;
  document.body.toggleAttribute("data-tabbar", !hidden);
}

window.addEventListener("jitaku:profile", navRender);
window.addEventListener("jitaku:auth", () => { if (document.getElementById("tabbar")) navRender(); });
window.addEventListener("jitaku:assignments", navRender);
