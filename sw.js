/* Jitaku · Service worker
   Guarda la app en el teléfono para que abra rápido y funcione sin internet.
   Estrategia: responde desde la caché y, en paralelo, busca la versión nueva
   (stale-while-revalidate). Al cambiar VERSION se limpia la caché anterior. */
"use strict";

const VERSION = "jitaku-v54";
const CORE = [
  "./",
  "index.html",
  "styles.css",
  "manifest.webmanifest",
  "js/exams.js",
  "js/config.js",
  "js/theme.js",
  "js/orb.js",
  "js/core.js",
  "js/store.js",
  "js/access.js",
  "js/sessions.js",
  "js/friendly.js",
  "js/levels.js",
  "js/srs.js",
  "js/plan.js",
  "js/streak.js",
  "js/ready.js",
  "js/scratchpad.js",
  "js/views.js",
  "js/progress.js",
  "js/home.js",
  "js/book.js",
  "js/teacher.js",
  "js/assignments.js",
  "js/aula.js",
  "js/school.js",
  "js/landing.js",
  "js/nav.js",
  "js/account-menu.js",
  "js/legal.js",
  "js/welcome.js",
  "data/libro/m1.js",
  "data/libro/m2.js",
  "js/interactions.js",
  "js/main.js",
  "js/cloud.js",
  "data/m1/numeros.js",
  "data/m1/algebra.js",
  "data/m1/geometria.js",
  "data/m1/probabilidad.js",
  "data/m2/numeros.js",
  "data/m2/algebra.js",
  "data/m2/geometria.js",
  "data/m2/probabilidad.js",
  "data/lectora/textos.js",
  "data/lectora/localizar.js",
  "data/lectora/interpretar.js",
  "data/lectora/evaluar.js",
  "data/ciencias/biologia.js",
  "data/ciencias/quimica.js",
  "data/ciencias/fisica.js",
  "data/historia/historia.js",
  "data/historia/ciudadania.js",
  "data/historia/economia.js",
  "assets/emblema.svg",
  "assets/jitaku-marca.svg",
  "assets/jitaku-mono.svg",
  "assets/paisaje.svg",
  "assets/icons/icon-192.png",
  "assets/fonts/geist-sans-latin-400-normal.woff2",
  "assets/fonts/geist-sans-latin-500-normal.woff2",
  "assets/fonts/geist-sans-latin-600-normal.woff2",
  "assets/fonts/geist-sans-latin-700-normal.woff2"
];
// Recursos externos que también conviene guardar (fórmulas matemáticas).
const CDN_HOSTS = ["cdnjs.cloudflare.com"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION)
      // cache: "reload" evita copiar archivos viejos desde la caché del navegador
      .then(cache => cache.addAll(CORE.map(url => new Request(url, { cache: "reload" }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Archivos propios: primero la red (siempre la versión publicada) y, sin
// conexión, la copia guardada. Fórmulas de la CDN: primero la copia guardada.
self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  // Nunca guardar llamadas a la base de datos ni al inicio de sesión.
  if (!sameOrigin && !CDN_HOSTS.includes(url.hostname)) return;

  if (sameOrigin) {
    event.respondWith(
      caches.open(VERSION).then(cache =>
        fetch(req).then(res => {
          if (res && res.ok) cache.put(req, res.clone());
          return res;
        }).catch(() =>
          cache.match(req, { ignoreSearch: true })
            .then(hit => hit || (req.mode === "navigate" ? cache.match("index.html") : undefined))
        )
      )
    );
    return;
  }

  event.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(req).then(cached => cached || fetch(req).then(res => {
        if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
        return res;
      }))
    )
  );
});
