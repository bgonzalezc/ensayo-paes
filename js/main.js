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
  fill.style.width = percent + "%";
  if (track) track.setAttribute("aria-valuenow", String(Math.round(percent)));

  const cards = mainContainer.querySelectorAll(".question-card");
  let currentStep = 1;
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
  label.textContent = cards.length ? `Pregunta ${currentStep} de ${totalQ} · ${title}` : "Archivo · inicio";
}

function selectTab(mode, topicIdx = 0) {
  currentMode = mode;
  if (mode === "topic") activeTopicIndex = topicIdx;

  Array.from(topicTablist.children).forEach(tab => {
    const isMatch = tab.getAttribute("data-mode") === mode &&
      (mode === "simulation" || Number(tab.getAttribute("data-topic")) === topicIdx);
    tab.setAttribute("aria-selected", String(isMatch));
    tab.setAttribute("tabindex", isMatch ? "0" : "-1");
  });

  if (mode === "simulation") {
    renderSimulationView();
  } else {
    renderTopicView(topicIdx);
  }
  window.scrollTo(0, 0);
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

// Toggle tema exterior (oscuro / papel claro)
const themeBtn = document.getElementById("theme-toggle");
function applyBackdropTheme(isLight) {
  document.body.classList.toggle("theme-light", isLight);
  themeBtn.setAttribute("aria-pressed", String(isLight));
  themeBtn.textContent = isLight ? "Fondo oscuro" : "Fondo claro";
  const meta = document.getElementById("theme-meta");
  if (meta) meta.setAttribute("content", isLight ? "#dfd2b5" : "#000000");
}
applyBackdropTheme(Boolean(appStore.preferences.lightBackdrop));
themeBtn.addEventListener("click", () => {
  appStore.preferences.lightBackdrop = !appStore.preferences.lightBackdrop;
  applyBackdropTheme(appStore.preferences.lightBackdrop);
  saveStore();
});

// Selector de prueba: cada prueba tiene su propio banco e historial.
(function setupExamPicker() {
  const titleEl = document.getElementById("exam-title");
  if (titleEl) titleEl.textContent = `Ensayo ${EXAM.name}`;
  document.title = `Ensayo ${EXAM.name} · Práctica y simulación`;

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

window.addEventListener("scroll", () => window.requestAnimationFrame(updateReadingProgress), { passive: true });
startTimers();
selectTab("topic", 0);
