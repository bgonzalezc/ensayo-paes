"use strict";

/* ============================================================================
   REGISTRO DE PRUEBAS PAES
   Para sumar una prueba nueva:
     1. Crea sus bancos en data/<clave>/<eje>.js (formato: window.PAES_DATA.<eje> = [...]).
     2. Completa su entrada aquí y cambia ready a true.
   La app carga solo los datos de la prueba elegida.
   ============================================================================ */
const PAES_EXAMS = {
  m1: {
    key: "m1",
    name: "PAES M1",
    shortName: "M1 · Matemática 1",
    code: "M1",
    blurb: "Obligatoria. Números, álgebra, geometría y datos.",
    simTotal: 65, // preguntas del ensayo oficial; el validador lo comprueba
    fullName: "Competencia Matemática 1",
    ready: true,
    seconds: 140 * 60,
    // Puntaje DEMRE según correctas sobre 60 preguntas puntuables (índice = correctas).
    scale: [
      100,174,210,242,271,297,321,343,364,383,
      401,418,434,449,463,477,490,502,514,526,
      537,548,559,569,580,590,600,610,620,630,
      640,650,660,670,680,691,702,713,724,736,
      748,760,773,786,800,814,829,844,860,876,
      893,910,928,946,964,980,990,995,998,1000,1000
    ],
    temarioUrl: "https://demre.cl/publicaciones/pdf/2027-26-03-19-temario-paes-regular-m1.pdf",
    // Se conserva la clave original para no perder el historial ya guardado.
    storageKey: "visaq-studios-m1-stats-v2",
    extraFiles: ["data/libro/m1.js"],
    legacyStorageKey: "visaq-studios-m1-stats-v1",
    topics: [
      { key: "numeros", name: "Números", desc: "Enteros, fracciones, porcentajes, potencias y raíces.", color: "#b83920", simQuota: 17 },
      { key: "algebra", name: "Álgebra y funciones", desc: "Expresiones, ecuaciones, sistemas y funciones.", color: "#245a78", simQuota: 16 },
      { key: "geometria", name: "Geometría", desc: "Figuras, áreas, volúmenes, vectores y transformaciones.", color: "#4a5a18", simQuota: 16 },
      { key: "probabilidad", name: "Probabilidad y estadística", desc: "Tablas, gráficos, medidas y probabilidad.", color: "#9e6212", simQuota: 16 }
    ]
  },
  m2: {
    key: "m2",
    name: "PAES M2",
    shortName: "M2 · Matemática 2",
    code: "M2",
    blurb: "Electiva para carreras científicas: matemática más avanzada.",
    simTotal: 55,
    fullName: "Competencia Matemática 2",
    ready: true,
    seconds: 140 * 60,
    // Sin tabla oficial publicada: el puntaje se estima de forma lineal (100–1.000).
    temarioUrl: "https://portaldemre.demre.cl/publicaciones/pdf/2026-25-03-20-temario-paes-regular-m2.pdf",
    extraFiles: ["data/libro/m2.js"],
    topics: [
      { key: "numeros", name: "Números", desc: "Números reales, logaritmos y matemática financiera.", color: "#b83920", simQuota: 14 },
      { key: "algebra", name: "Álgebra y funciones", desc: "Sistemas, ecuación cuadrática y funciones exponencial, logarítmica y potencia.", color: "#245a78", simQuota: 14 },
      { key: "geometria", name: "Geometría", desc: "Razones trigonométricas y circunferencia.", color: "#4a5a18", simQuota: 13 },
      { key: "probabilidad", name: "Probabilidad y estadística", desc: "Combinatoria, probabilidad condicional y modelo binomial.", color: "#9e6212", simQuota: 14 }
    ]
  },
  lectora: {
    key: "lectora",
    name: "PAES Lectora",
    shortName: "Competencia Lectora",
    code: "CL",
    blurb: "Obligatoria. Comprender, interpretar y evaluar textos.",
    fullName: "Competencia Lectora",
    ready: true,
    seconds: 150 * 60,
    simTotal: 65, // como la prueba oficial: 65 preguntas en 2 h 30 min
    groupBy: "passage",
    extraFiles: ["data/lectora/textos.js"],
    topics: [
      { key: "localizar", name: "Localizar", desc: "Encontrar información explícita en el texto.", color: "#245a78", simQuota: 22 },
      { key: "interpretar", name: "Interpretar", desc: "Inferir ideas, sentidos y relaciones.", color: "#b83920", simQuota: 22 },
      { key: "evaluar", name: "Evaluar", desc: "Juzgar propósito, recursos y confiabilidad.", color: "#4a5a18", simQuota: 21 }
    ]
  },
  ciencias: {
    key: "ciencias",
    name: "PAES Ciencias",
    shortName: "Ciencias",
    code: "CS",
    blurb: "Electiva. Biología, química y física.",
    fullName: "Ciencias",
    ready: true,
    seconds: 160 * 60,
    simTotal: 80, // como la prueba oficial: 80 preguntas en 2 h 40 min
    topics: [
      { key: "biologia", name: "Biología", desc: "Célula, genética, fotosíntesis y sistemas del cuerpo.", color: "#4a5a18", simQuota: 27 },
      { key: "quimica", name: "Química", desc: "Materia, reacciones, disoluciones y química orgánica.", color: "#245a78", simQuota: 27 },
      { key: "fisica", name: "Física", desc: "Movimiento, fuerzas, energía, ondas, calor y electricidad.", color: "#b83920", simQuota: 26 }
    ]
  },
  historia: {
    key: "historia",
    name: "PAES Historia",
    shortName: "Historia y C. Sociales",
    code: "HC",
    blurb: "Electiva. Historia, ciudadanía y economía.",
    fullName: "Historia y Ciencias Sociales",
    ready: true,
    seconds: 120 * 60,
    simTotal: 65, // como la prueba oficial: 65 preguntas en 2 horas
    topics: [
      { key: "historia", name: "Historia", desc: "Procesos de Chile, América y el mundo.", color: "#9e6212", simQuota: 22 },
      { key: "ciudadania", name: "Formación ciudadana", desc: "Democracia, Estado y derechos.", color: "#245a78", simQuota: 22 },
      { key: "economia", name: "Sistema económico", desc: "Mercado, dinero y finanzas personales.", color: "#4a5a18", simQuota: 21 }
    ]
  }
};

const EXAM_PREF_KEY = "paes-active-exam";
// Súbelo junto con VERSION en sw.js e index.html (?v=) en cada cambio:
// así el teléfono nunca mezcla archivos nuevos con otros guardados de antes.
const APP_VERSION = "52";

function resolveActiveExam() {
  let requested = "";
  try { requested = new URLSearchParams(window.location.search).get("prueba") || ""; } catch (_) {}
  if (!requested) {
    try { requested = window.localStorage.getItem(EXAM_PREF_KEY) || ""; } catch (_) {}
  }
  const exam = PAES_EXAMS[requested];
  return exam && exam.ready ? exam : PAES_EXAMS.m1;
}

const ACTIVE_EXAM = resolveActiveExam();
try { window.localStorage.setItem(EXAM_PREF_KEY, ACTIVE_EXAM.key); } catch (_) {}

// Carga en orden los datos de la prueba activa y luego los módulos de la app.
// Se espera a DOMContentLoaded para que KaTeX (defer) ya esté disponible.
function loadExamScripts() {
  const files = (ACTIVE_EXAM.extraFiles || []).concat(
    ACTIVE_EXAM.topics.map(t => `data/${ACTIVE_EXAM.key}/${t.key}.js`)
  ).concat([
    "js/config.js",
    "js/core.js",
    "js/theme.js",
    "js/orb.js",
    "js/rail.js",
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
    "js/interactions.js",
    "js/main.js",
    "js/cloud.js"
  ]);
  files.forEach(src => {
    const el = document.createElement("script");
    el.src = `${src}?v=${APP_VERSION}`;
    el.async = false; // conserva el orden de ejecución
    document.head.appendChild(el);
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", loadExamScripts);
} else {
  loadExamScripts();
}
