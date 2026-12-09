/* Jitaku · Service worker
   Guarda la app en el teléfono para que abra rápido y funcione sin internet.
   Estrategia: responde desde la caché y, en paralelo, busca la versión nueva
   (stale-while-revalidate). Al cambiar VERSION se limpia la caché anterior. */
"use strict";

const VERSION = "jitaku-v13";
const CORE = [
  "./",
  "index.html",
  "styles.css",
  "manifest.webmanifest",
  "js/exams.js",
  "js/config.js",
  "js/core.js",
  "js/store.js",
  "js/sessions.js",
  "js/scratchpad.js",
  "js/views.js",
  "js/progress.js",
  "js/home.js",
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
  "assets/paisaje.svg",
  "assets/icons/icon-192.png",
  "assets/fonts/eb-garamond-latin-500-normal.woff2",
  "assets/fonts/eb-garamond-latin-600-normal.woff2",
  "assets/fonts/source-serif-4-latin-400-normal.woff2",
  "assets/fonts/source-serif-4-latin-400-italic.woff2",
  "assets/fonts/source-serif-4-latin-600-normal.woff2"
];
// Recursos externos que también conviene guardar (fórmulas matemáticas).
const CDN_HOSTS = ["cdnjs.cloudflare.com"];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(VERSION)
      .then(cache => cache.addAll(CORE))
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

self.addEventListener("fetch", event => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  // Nunca guardar llamadas a la base de datos ni al inicio de sesión.
  if (!sameOrigin && !CDN_HOSTS.includes(url.hostname)) return;

  event.respondWith(
    caches.open(VERSION).then(cache =>
      cache.match(req, { ignoreSearch: sameOrigin && req.mode === "navigate" }).then(cached => {
        const network = fetch(req).then(res => {
          if (res && (res.ok || res.type === "opaque")) cache.put(req, res.clone());
          return res;
        }).catch(() => cached || (req.mode === "navigate" ? cache.match("index.html") : undefined));
        return cached || network;
      })
    )
  );
});
