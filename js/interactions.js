/* ============================================================================
   10. CORRECCIÓN SIN DESTRUIR EL DOM Y EVENTOS DE INTERACCIÓN
   ============================================================================ */
function gradeSingleCardInPlace(cardEl, item, session) {
  const qData = QUESTION_BY_ID[item.id];
  const response = session.responses[item.id];
  const isRight = response === item.correctShuffled;

  cardEl.classList.add("is-reviewed");
  const checkBtn = cardEl.querySelector(".check-btn");
  if (checkBtn) checkBtn.remove();

  cardEl.querySelectorAll("label.option").forEach((labelEl, idx) => {
    const input = labelEl.querySelector("input");
    if (input) input.disabled = true;
    if (idx === item.correctShuffled) labelEl.classList.add("is-correct");
    if (response === idx && !isRight) labelEl.classList.add("is-wrong");
  });

  if (!cardEl.querySelector(".answer-note")) {
    const correctText = qData.opts[item.optionOrder[item.correctShuffled]];
    const prefix = isRight
      ? "¡Correcto! "
      : `Respuesta correcta: ${OPTION_LETTERS[item.correctShuffled]}) ${escapeHtml(correctText)}. `;
    const note = document.createElement("p");
    note.className = "answer-note" + (isRight ? "" : " is-wrong");
    note.innerHTML = prefix + qData.why;
    const scratch = cardEl.querySelector(".scratch-details");
    cardEl.insertBefore(note, scratch);
    renderMath(note);
  }
  if (typeof rateSessionItem === "function") announceLevelChange(cardEl, rateSessionItem(session, item));
}

function finalizeTopicSession(session) {
  let score = 0;
  let totalElapsed = 0;
  const skillResults = {};

  session.items.forEach(item => {
    const qData = QUESTION_BY_ID[item.id];
    const bucket = skillResults[qData.skill] || (skillResults[qData.skill] = { seen: 0, wrong: 0 });
    bucket.seen += 1;
    totalElapsed += session.timeSpent[item.id] || 0;

    const isRight = session.responses[item.id] === item.correctShuffled;
    recordQuestionOutcome(item.id, isRight);
    if (isRight) score += 1;
    else bucket.wrong += 1;
  });

  if (typeof rateSessionItem === "function") session.items.forEach(item => rateSessionItem(session, item));
  if (typeof planRecordActivity === "function") planRecordActivity("practice", session.topicKey);
  if (typeof streakRecordActivity === "function") streakRecordActivity();

  appStore.history[session.topicKey].push({
    date: new Date().toISOString(),
    score,
    total: session.items.length,
    elapsed: totalElapsed,
    skills: skillResults
  });

  session.completed = true;
  session.score = score;
  saveStore();
  renderTopicView(activeTopicIndex);
  const res = mainContainer.querySelector(".result-card");
  if (res) res.scrollIntoView({ behavior: "smooth", block: "center" });
}

function finalizeSimulation(expired) {
  const sim = appStore.activeSimulation;
  if (!sim || sim.completed) return;

  const byTopic = {};
  const skills = {};
  let score = 0;
  const elapsed = Math.min(SIMULATION_SECONDS, Math.floor((Date.now() - sim.startedAt) / 1000));

  TOPICS.forEach((_, k) => {
    byTopic[k] = { score: 0, total: 0 };
    skills[k] = {};
  });

  sim.items.forEach(item => {
    const qData = QUESTION_BY_ID[item.id];
    const tIdx = TOPICS.findIndex(t => t.key === item.topic);
    byTopic[tIdx].total += 1;

    const bucket = skills[tIdx][qData.skill] || (skills[tIdx][qData.skill] = { seen: 0, wrong: 0 });
    bucket.seen += 1;

    const isRight = sim.responses[item.id] === item.correctShuffled;
    recordQuestionOutcome(item.id, isRight);
    if (isRight) {
      byTopic[tIdx].score += 1;
      score += 1;
    } else {
      bucket.wrong += 1;
    }
  });

  if (typeof rateSessionItem === "function") sim.items.forEach(item => rateSessionItem(sim, item));
  if (typeof planRecordActivity === "function") planRecordActivity("sim");
  if (typeof streakRecordActivity === "function") streakRecordActivity();

  sim.completed = true;
  sim.expired = Boolean(expired);
  sim.score = score;
  sim.elapsed = elapsed;

  appStore.history.simulation.push({
    date: new Date().toISOString(),
    score,
    total: sim.items.length,
    elapsed,
    expired: Boolean(sim.expired),
    byTopic,
    skills
  });

  saveStore();
  renderSimulationView();
  window.scrollTo(0, 0);
}

function bindCommonInteractions(session, mode) {
  bindLazyScratchpads(mainContainer, session);
  const totalQ = session.items.length;

  function refreshProgressAndMap() {
    const answered = countAnswered(session);
    const countEl = document.getElementById("answer-count");
    const fillEl = document.getElementById("answer-fill");
    const trackEl = mainContainer.querySelector(".answer-track");
    if (countEl) countEl.textContent = `${answered} de ${totalQ} respondidas`;
    if (fillEl) fillEl.style.width = `${(answered / totalQ) * 100}%`;
    if (trackEl) trackEl.setAttribute("aria-valuenow", String(answered));

    const flaggedCount = Object.keys(session.flagged).filter(k => session.flagged[k]).length;
    const summarySpan = mainContainer.querySelector(".question-map-summary span:first-child");
    if (summarySpan) {
      summarySpan.textContent = `Mapa de preguntas (${answered}/${totalQ} respondidas · ${flaggedCount} marcadas)`;
    }

    mainContainer.querySelectorAll(".map-cell").forEach((cell, idx) => {
      const it = session.items[idx];
      const isAns = session.responses[it.id] !== undefined;
      const isFlg = Boolean(session.flagged[it.id]);
      const isChk = session.completed || Boolean(session.checked[it.id]);
      const isOk = session.responses[it.id] === it.correctShuffled;

      cell.classList.toggle("is-answered", isAns && !isChk);
      cell.classList.toggle("is-flagged", isFlg);
      cell.classList.toggle("is-correct", isChk && isAns && isOk);
      cell.classList.toggle("is-wrong", isChk && isAns && !isOk);
    });
  }

  // Cambio de respuesta
  const form = document.getElementById("quiz-form");
  if (form && !session.completed) {
    form.addEventListener("change", e => {
      const input = e.target;
      if (!input || !input.hasAttribute("data-qid")) return;
      const qId = input.getAttribute("data-qid");
      focusedQuestionId = qId;
      session.responses[qId] = Number(input.value);

      if (mode === "topic" && appStore.preferences.instantFeedback) {
        session.checked[qId] = true;
        const item = session.items.find(it => it.id === qId);
        const cardEl = document.getElementById("card-" + qId);
        if (item && cardEl) gradeSingleCardInPlace(cardEl, item, session);
      }

      const msgEl = document.getElementById("form-message");
      if (msgEl) msgEl.textContent = "";
      refreshProgressAndMap();
      saveStore();
    });

    // Botones de marcar duda y comprobar individualmente
    form.addEventListener("click", e => {
      const flagBtn = e.target.closest("[data-flag-qid]");
      if (flagBtn) {
        const qId = flagBtn.getAttribute("data-flag-qid");
        session.flagged[qId] = !session.flagged[qId];
        flagBtn.setAttribute("aria-pressed", String(Boolean(session.flagged[qId])));
        flagBtn.textContent = session.flagged[qId] ? "⚑ Marcada" : "⚑ Marcar duda";
        refreshProgressAndMap();
        saveStore();
        return;
      }

      const checkBtn = e.target.closest("[data-check-qid]");
      if (checkBtn && mode === "topic") {
        const qId = checkBtn.getAttribute("data-check-qid");
        if (session.responses[qId] === undefined) {
          const msgEl = document.getElementById("form-message");
          if (msgEl) msgEl.textContent = "Selecciona una alternativa antes de comprobar esa ficha.";
          return;
        }
        session.checked[qId] = true;
        const item = session.items.find(it => it.id === qId);
        const cardEl = document.getElementById("card-" + qId);
        if (item && cardEl) gradeSingleCardInPlace(cardEl, item, session);
        refreshProgressAndMap();
        saveStore();
      }
    });

    form.addEventListener("submit", e => {
      e.preventDefault();
      if (mode === "topic") {
        const firstMissing = session.items.find(it => session.responses[it.id] === undefined);
        if (firstMissing) {
          const missingCount = totalQ - countAnswered(session);
          const msgEl = document.getElementById("form-message");
          if (msgEl) msgEl.textContent = `Te faltan ${missingCount} respuestas. Completa todas las fichas antes de revisar.`;
          const card = document.getElementById("card-" + firstMissing.id);
          if (card) {
            card.scrollIntoView({ behavior: "smooth", block: "center" });
            const radio = card.querySelector("input");
            if (radio) radio.focus();
          }
          return;
        }
        finalizeTopicSession(session);
      } else {
        const missingCount = totalQ - countAnswered(session);
        if (missingCount > 0 && !window.confirm(`Quedan ${missingCount} preguntas sin responder. ¿Quieres finalizar la simulación igualmente?`)) {
          return;
        }
        finalizeSimulation(false);
      }
    });
  }

  // Mapa de navegación de preguntas
  mainContainer.querySelectorAll("[data-nav-index]").forEach(btn => {
    btn.addEventListener("click", () => {
      const idx = Number(btn.getAttribute("data-nav-index"));
      if (mode === "simulation" && appStore.preferences.singleViewSim && !session.completed) {
        session.currentCursor = idx;
        saveStore();
        renderSimulationView();
      } else {
        const targetItem = session.items[idx];
        const card = targetItem && document.getElementById("card-" + targetItem.id);
        if (card) card.scrollIntoView({ behavior: "smooth", block: "center" });
      }
    });
  });

  // Paginador en modo examen una a una
  const prevBtn = document.getElementById("btn-prev-q");
  const nextBtn = document.getElementById("btn-next-q");
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      session.currentCursor = Math.max(0, (session.currentCursor || 0) - 1);
      saveStore();
      renderSimulationView();
    });
  }
  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      session.currentCursor = Math.min(totalQ - 1, (session.currentCursor || 0) + 1);
      saveStore();
      renderSimulationView();
    });
  }

  // Toggles de preferencias
  const toggleInstant = document.getElementById("btn-toggle-instant");
  if (toggleInstant) {
    toggleInstant.addEventListener("click", () => {
      appStore.preferences.instantFeedback = !appStore.preferences.instantFeedback;
      saveStore();
      renderTopicView(activeTopicIndex);
    });
  }

  const toggleSingle = document.getElementById("btn-toggle-single");
  if (toggleSingle) {
    toggleSingle.addEventListener("click", () => {
      appStore.preferences.singleViewSim = !appStore.preferences.singleViewSim;
      saveStore();
      renderSimulationView();
    });
  }

  // Nuevos intentos y práctica de errores
  const newAttemptBtn = document.getElementById("btn-new-attempt");
  if (newAttemptBtn) {
    newAttemptBtn.addEventListener("click", () => {
      const key = TOPICS[activeTopicIndex].key;
      if (typeof Access !== "undefined" && !Access.canStartPractice(key)) { Access.openPaywall("practice", TOPICS[activeTopicIndex].name); return; }
      appStore.activeQuizzes[key] = createTopicSession(activeTopicIndex);
      saveStore();
      renderTopicView(activeTopicIndex);
      window.scrollTo(0, 0);
    });
  }

  ["btn-practice-errors", "btn-practice-errors-2"].forEach(id => {
    const practiceErrorsBtn = document.getElementById(id);
    if (!practiceErrorsBtn) return;
    practiceErrorsBtn.addEventListener("click", () => {
      const key = TOPICS[activeTopicIndex].key;
      const cur = appStore.activeQuizzes[key];
      if (cur && cur.completed && typeof Access !== "undefined" && !Access.canStartPractice(key)) { Access.openPaywall("practice", TOPICS[activeTopicIndex].name); return; }
      appStore.activeQuizzes[key] = createTopicSession(activeTopicIndex, { onlyErrors: true });
      saveStore();
      renderTopicView(activeTopicIndex);
      window.scrollTo(0, 0);
    });
  });

  const newSimBtn = document.getElementById("btn-new-simulation");
  if (newSimBtn) {
    newSimBtn.addEventListener("click", () => {
      appStore.activeSimulation = null; // vuelve a la pantalla de inicio del ensayo
      saveStore();
      renderSimulationView();
      window.scrollTo(0, 0);
    });
  }

  // Exportar / Importar JSON
  const exportBtn = document.getElementById("btn-export-json");
  if (exportBtn) {
    exportBtn.addEventListener("click", () => {
      const blob = new Blob([JSON.stringify(appStore, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `archivo-${EXAM.key}-progreso-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(url);
    });
  }

  const importBtn = document.getElementById("btn-import-json");
  const importInput = document.getElementById("input-import-file");
  if (importBtn && importInput) {
    importBtn.addEventListener("click", () => importInput.click());
    importInput.addEventListener("change", () => {
      const file = importInput.files && importInput.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const imported = JSON.parse(String(reader.result));
          if (!imported || typeof imported !== "object" || !imported.history) {
            throw new Error("Archivo JSON inválido");
          }
          TOPICS.forEach(t => {
            const legacyKey = t.key === "probabilidad" ? "estadistica" : t.key;
            const importedHistory = imported.history[t.key] || imported.history[legacyKey];
            if (Array.isArray(importedHistory)) {
              appStore.history[t.key] = importedHistory.slice(-MAX_HISTORY_PER_BUCKET);
            }
          });
          if (Array.isArray(imported.history.simulation)) {
            appStore.history.simulation = imported.history.simulation.slice(-MAX_HISTORY_PER_BUCKET);
          }
          if (imported.questionStats && typeof imported.questionStats === "object") {
            appStore.questionStats = imported.questionStats;
          }
          if (imported.levels && typeof imported.levels === "object") {
            appStore.levels = imported.levels;
          }
          saveStore();
          if (mode === "simulation") renderSimulationView();
          else renderTopicView(activeTopicIndex);
        } catch (err) {
          window.alert("No se pudo importar el archivo: formato no compatible.");
        }
      };
      reader.readAsText(file);
    });
  }

  updateReadingProgress();
}
