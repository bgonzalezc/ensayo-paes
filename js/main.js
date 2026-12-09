/* ============================================================================
   11. PESTAÑAS WAI-ARIA Y PROGRESO DE LECTURA
   ============================================================================ */
function updateReadingProgress() {
  const fill = document.getElementById("scroll-fill");
  const label = document.getElementById("scroll-label");
  const track = fill && fill.parentNode;
  if (!fill || !label) return;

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
  const totalQ = session ? session.items.length : 20;
  const title = currentMode === "simulation" ? "Simulación" : TOPICS[activeTopicIndex].name;
  label.textContent = !cards.length ? "Jitaku · inicio"
    : currentStep ? `Pregunta ${currentStep} de ${totalQ} · ${title}`
    : `${title} · ${totalQ} preguntas`;
}

function selectTab(mode, topicIdx = 0) {
  currentMode = mode;
  if (mode === "topic") activeTopicIndex = topicIdx;

  Array.from(topicTablist.children).forEach(tab => {
    const isMatch = tab.getAttribute("data-mode") === mode &&
      (mode !== "topic" || Number(tab.getAttribute("data-topic")) === topicIdx);
    tab.setAttribute("aria-selected", String(isMatch));
    tab.setAttribute("tabindex", isMatch ? "0" : "-1");
    if (isMatch) {
      // en el celular, deja visible la pestaña elegida
      const left = tab.offsetLeft - (topicTablist.clientWidth - tab.offsetWidth) / 2;
      topicTablist.scrollTo({ left: Math.max(0, left), behavior: "smooth" });
    }
  });

  mainContainer.onclick = null;
  if (mode === "simulation") {
    renderSimulationView();
  } else if (mode === "progress") {
    renderProgressView();
  } else {
    renderTopicView(topicIdx);
  }
  window.scrollTo(0, 0);
  if (typeof playViewEntrance === "function") playViewEntrance();
}

// Construir pestañas WAI-ARIA
TOPICS.forEach((topic, idx) => {
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "topic-tab";
  btn.setAttribute("role", "tab");
  btn.setAttribute("data-mode", "topic");
  btn.setAttribute("data-topic", String(idx));
  btn.setAttribute("aria-selected", "false");
  btn.setAttribute("tabindex", "-1");
  btn.textContent = topic.name;
  btn.addEventListener("click", () => selectTab("topic", idx));
  topicTablist.appendChild(btn);
});

const simTab = document.createElement("button");
simTab.type = "button";
simTab.className = "topic-tab";
simTab.setAttribute("role", "tab");
simTab.setAttribute("data-mode", "simulation");
simTab.setAttribute("aria-selected", "false");
simTab.setAttribute("tabindex", "-1");
simTab.textContent = "Simulación";
simTab.addEventListener("click", () => selectTab("simulation"));
topicTablist.appendChild(simTab);

const progressTab = document.createElement("button");
progressTab.type = "button";
progressTab.className = "topic-tab";
progressTab.setAttribute("role", "tab");
progressTab.setAttribute("data-mode", "progress");
progressTab.setAttribute("aria-selected", "false");
progressTab.setAttribute("tabindex", "-1");
progressTab.textContent = "Mi progreso";
progressTab.addEventListener("click", () => selectTab("progress"));
topicTablist.appendChild(progressTab);

// Navegación por flechas en pestañas
topicTablist.addEventListener("keydown", e => {
  const tabs = Array.from(topicTablist.querySelectorAll('[role="tab"]'));
  const idx = tabs.indexOf(document.activeElement);
  if (idx === -1) return;
  let nextIdx = idx;
  if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
  else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
  else if (e.key === "Home") nextIdx = 0;
  else if (e.key === "End") nextIdx = tabs.length - 1;
  else return;

  e.preventDefault();
  tabs[nextIdx].focus();
  tabs[nextIdx].click();
});

// Entrada suave del contenido al cambiar de pestaña (solo opacidad y transform).
function playViewEntrance() {
  mainContainer.removeAttribute("data-enter");
  void mainContainer.offsetWidth; // reinicia la animación
  mainContainer.setAttribute("data-enter", "");
}

// Selector de prueba: cada prueba tiene su propio banco e historial.
(function setupExamPicker() {
  const titleEl = document.getElementById("exam-title");
  if (titleEl) titleEl.textContent = `Ensayo ${EXAM.name}`;
  document.title = `Jitaku · Ensayo ${EXAM.name}`;

  const select = document.getElementById("exam-select");
  if (!select) return;
  Object.values(PAES_EXAMS).forEach(exam => {
    const opt = document.createElement("option");
    opt.value = exam.key;
    opt.textContent = exam.ready ? `${exam.name} · ${exam.fullName}` : `${exam.name} (próximamente)`;
    opt.disabled = !exam.ready;
    opt.selected = exam.key === EXAM.key;
    select.appendChild(opt);
  });
  select.addEventListener("change", () => {
    const url = new URL(window.location.href);
    url.searchParams.set("prueba", select.value);
    window.location.href = url.toString();
  });
})();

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
selectTab("topic", 0);
