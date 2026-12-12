"use strict";

/* ============================================================================
   TEMA OSCURO / CLARO
   Oscuro por defecto. El botón (luna / sol) de la barra superior cambia el
   tema y lo recuerda en este dispositivo. index.html aplica el tema guardado
   antes de pintar, para que no parpadee.
   ============================================================================ */
const THEME_KEY = "jitaku-tema";
const THEME_COLORS = { dark: "#000000", light: "#F2F2F4" };
const THEME_ICONS = {
  // en oscuro se ofrece el sol (pasar a claro); en claro, la luna
  dark: '<path d="M12 4V2.5M12 21.5V20M4 12H2.5M21.5 12H20M6.3 6.3 5.2 5.2M18.8 18.8l-1.1-1.1M6.3 17.7l-1.1 1.1M18.8 5.2l-1.1 1.1"/><circle cx="12" cy="12" r="4"/>',
  light: '<path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z"/>'
};

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "light" ? "light" : "dark";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const meta = document.getElementById("theme-meta");
  if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
  const btn = document.getElementById("theme-btn");
  if (btn) {
    btn.innerHTML = `<svg viewBox="0 0 24 24" aria-hidden="true">${THEME_ICONS[theme]}</svg>`;
    btn.setAttribute("aria-label", theme === "dark" ? "Cambiar a modo claro" : "Cambiar a modo oscuro");
    btn.setAttribute("title", theme === "dark" ? "Modo claro" : "Modo oscuro");
  }
  window.dispatchEvent(new CustomEvent("jitaku:theme", { detail: theme }));
}

function toggleTheme() {
  const next = currentTheme() === "dark" ? "light" : "dark";
  try { window.localStorage.setItem(THEME_KEY, next); } catch (_) {}
  applyTheme(next);
}

(function initThemeButton() {
  const bar = document.querySelector(".scroll-progress");
  if (!bar || document.getElementById("theme-btn")) return;
  const btn = document.createElement("button");
  btn.type = "button";
  btn.id = "theme-btn";
  btn.className = "theme-btn";
  btn.addEventListener("click", toggleTheme);
  bar.appendChild(btn);
  applyTheme(currentTheme());
})();
