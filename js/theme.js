"use strict";

/* ============================================================================
   APARIENCIA: AUTOMÁTICA, CLARA U OSCURA
   Por defecto sigue al celular (como YouTube o Instagram). En el menú de la
   cuenta se puede fijar «Claro» u «Oscuro»; se recuerda en este dispositivo.
   index.html aplica el tema antes de pintar, para que no parpadee.
   ============================================================================ */
const THEME_KEY = "jitaku-tema";           // "light" | "dark" | (vacío = automático)
const THEME_COLORS = { dark: "#000000", light: "#FFFFFF" };
const THEME_MQ = window.matchMedia ? window.matchMedia("(prefers-color-scheme: dark)") : null;

function themePref() {
  try {
    const v = window.localStorage.getItem(THEME_KEY);
    return v === "light" || v === "dark" ? v : "auto";
  } catch (_) {
    return "auto";
  }
}

function resolvedTheme(pref = themePref()) {
  if (pref === "light" || pref === "dark") return pref;
  return THEME_MQ && THEME_MQ.matches ? "dark" : "light";
}

function currentTheme() {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  const root = document.documentElement;
  const changed = root.getAttribute("data-theme") !== theme;
  // Al cambiar a mano, el paso entre claro y oscuro se suaviza (sin saltos de brillo).
  if (changed && document.body && !(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches)) {
    root.classList.add("is-theming");
    setTimeout(() => root.classList.remove("is-theming"), 260);
  }
  root.setAttribute("data-theme", theme);
  const meta = document.getElementById("theme-meta");
  if (meta) meta.setAttribute("content", THEME_COLORS[theme]);
  if (changed) window.dispatchEvent(new CustomEvent("jitaku:theme", { detail: theme }));
}

function setThemePref(pref) {
  try {
    if (pref === "light" || pref === "dark") window.localStorage.setItem(THEME_KEY, pref);
    else window.localStorage.removeItem(THEME_KEY);
  } catch (_) {}
  applyTheme(resolvedTheme(pref));
}

// Compatibilidad: alterna entre claro y oscuro fijos.
function toggleTheme() {
  setThemePref(currentTheme() === "dark" ? "light" : "dark");
}

(function initTheme() {
  applyTheme(resolvedTheme());
  if (THEME_MQ) {
    const follow = () => { if (themePref() === "auto") applyTheme(resolvedTheme("auto")); };
    if (THEME_MQ.addEventListener) THEME_MQ.addEventListener("change", follow);
    else if (THEME_MQ.addListener) THEME_MQ.addListener(follow);
  }
})();
