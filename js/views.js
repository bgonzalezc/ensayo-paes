/* ============================================================================
   9. RENDERIZADO UNIFICADO DE TARJETAS, MAPA, ESTADÍSTICAS Y GRÁFICO SVG
   ============================================================================ */
const mainContainer = document.getElementById("main-container");
const topicTablist = document.getElementById("topic-tablist");

function buildTrendChartSvg(records) {
  if (!records || records.length < 2) return "";
  const recent = records.slice(-12);
  const w = 320;
  const h = 76;
  const padX = 14;
  const padY = 12;
  const pts = recent.map((rec, i) => {
    const pct = rec.total ? (rec.score / rec.total) : 0;
    const x = padX + (i / (recent.length - 1)) * (w - padX * 2);
    const y = h - padY - pct * (h - padY * 2);
    return { x: x.toFixed(1), y: y.toFixed(1), pct: Math.round(pct * 100) };
  });
  const polyline = pts.map(p => `${p.x},${p.y}`).join(" ");
  const dots = pts.map(p => `<circle cx="${p.x}" cy="${p.y}" r="3.2" fill="#1D3A9A"><title>${p.pct}%</title></circle>`).join("");

  return `
    <div class="trend-chart">
      <span class="trend-chart-title">Evolución de aciertos (últimos ${recent.length} intentos)</span>
      <svg viewBox="0 0 ${w} ${h}" width="100%" height="76" role="img" aria-label="Gráfico de evolución de puntajes">
        <line x1="${padX}" y1="${h - padY}" x2="${w - padX}" y2="${h - padY}" stroke="rgba(29,58,154,.3)" stroke-width="1"/>
        <line x1="${padX}" y1="${padY}" x2="${w - padX}" y2="${padY}" stroke="rgba(29,58,154,.3)" stroke-width="1" stroke-dasharray="3 3"/>
        <polyline fill="none" stroke="#1D3A9A" stroke-width="1.6" points="${polyline}"/>
        ${dots}
      </svg>
    </div>`;
}

function buildQuestionNavigatorHtml(session) {
  const total = session.items.length;
  const flaggedCount = Object.keys(session.flagged).filter(k => session.flagged[k]).length;
  const cells = session.items.map((item, idx) => {
    const isAnswered = session.responses[item.id] !== undefined;
    const isFlagged = Boolean(session.flagged[item.id]);
    const isChecked = session.completed || Boolean(session.checked[item.id]);
    const isRight = session.responses[item.id] === item.correctShuffled;
    const isCurrent = appStore.preferences.singleViewSim && session.currentCursor === idx;

    let cls = "map-cell";
    if (isChecked && isAnswered) cls += isRight ? " is-correct" : " is-wrong";
    else if (isAnswered) cls += " is-answered";
    if (isFlagged) cls += " is-flagged";
    if (isCurrent) cls += " is-current";

    return `<button type="button" class="${cls}" data-nav-index="${idx}" title="Ir a pregunta ${idx + 1}${isFlagged ? " (marcada)" : ""}">${("0" + (idx + 1)).slice(-2)}</button>`;
  }).join("");

  return `
    <details class="question-map-box" open>
      <summary class="question-map-summary">
        <span>Mapa de preguntas (${countAnswered(session)}/${total} respondidas · ${flaggedCount} marcadas)</span>
        <span class="map-legend">
          <span><i class="legend-dot"></i>Pendiente</span>
          <span><i class="legend-dot is-done"></i>Respondida</span>
          <span><i class="legend-dot is-flag"></i>Duda</span>
        </span>
      </summary>
      <div class="question-map-grid" role="navigation" aria-label="Navegación rápida de preguntas">
        ${cells}
      </div>
    </details>`;
}

/* Textos de lectura (Competencia Lectora) */
function usesPassages() {
  return EXAM.groupBy === "passage";
}

function groupSessionItems(items, keyFn) {
  const groups = [];
  const map = Object.create(null);
  items.forEach((item, idx) => {
    const key = keyFn(item);
    if (!map[key]) {
      const passage = usesPassages() ? (window.PAES_PASSAGES || {})[key] : null;
      map[key] = [];
      groups.push({ name: passage ? passage.title : key, passage: passage ? key : null, entries: map[key] });
    }
    map[key].push({ item, idx });
  });
  return groups;
}

function buildPassageHtml(passageId) {
  const p = (window.PAES_PASSAGES || {})[passageId];
  if (!p) return "";
  return `
    <details class="passage" open>
      <summary><span>${escapeHtml(p.kind)} · ${p.verse ? "estrofas numeradas" : "párrafos numerados"}</span><span aria-hidden="true">▾</span></summary>
      <article class="passage-body">
        <h4>${escapeHtml(p.title)}</h4>
        ${p.paragraphs.map((t, i) => `<p${p.verse ? ' class="verse"' : ""}><span class="par-num">${i + 1}</span>${p.verse ? escapeHtml(t).split(" / ").join("<br>") : escapeHtml(t)}</p>`).join("")}
        ${p.signature ? `<p class="passage-sign">${escapeHtml(p.signature)}</p>` : ""}
      </article>
    </details>`;
}

function buildQuestionCardHtml(item, displayIndex, session, allowInstantCheck) {
  const qData = QUESTION_BY_ID[item.id];
  const response = session.responses[item.id];
  const isReviewed = session.completed || Boolean(session.checked[item.id]);
  const isRight = response === item.correctShuffled;
  const isFlagged = Boolean(session.flagged[item.id]);

  const optionsHtml = item.optionOrder.map((origIdx, shownIdx) => {
    let optClass = "option";
    if (isReviewed && shownIdx === item.correctShuffled) optClass += " is-correct";
    if (isReviewed && response === shownIdx && !isRight) optClass += " is-wrong";
    return `
      <label class="${optClass}">
        <input type="radio" name="q-${escapeHtml(item.id)}" data-qid="${escapeHtml(item.id)}" value="${shownIdx}"${response === shownIdx ? " checked" : ""}${isReviewed ? " disabled" : ""}>
        <span class="option-letter">${OPTION_LETTERS[shownIdx]}</span><span class="option-text">${escapeHtml(qData.opts[origIdx])}</span>
      </label>`;
  }).join("");

  let noteHtml = "";
  if (isReviewed) {
    const correctText = qData.opts[item.optionOrder[item.correctShuffled]];
    const prefix = isRight
      ? "¡Correcto! "
      : `Respuesta correcta: ${OPTION_LETTERS[item.correctShuffled]}) ${escapeHtml(correctText)}. `;
    noteHtml = `<p class="answer-note${isRight ? "" : " is-wrong"}">${prefix}${qData.why}</p>`;
  }

  const checkBtnHtml = allowInstantCheck && !isReviewed
    ? `<button type="button" class="check-btn" data-check-qid="${escapeHtml(item.id)}">Comprobar</button>`
    : "";

  const diagramHtml = qData.svg ? `<div class="question-diagram">${qData.svg}</div>` : "";

  return `
    <article class="question-card${isReviewed ? " is-reviewed" : ""}" id="card-${escapeHtml(item.id)}" data-qid="${escapeHtml(item.id)}" data-step="${displayIndex + 1}">
      <div class="question-top">
        <h3>
          <span class="question-number">${("0" + (displayIndex + 1)).slice(-2)}</span>
          <span>${qData.q}</span>
        </h3>
        <div class="card-actions">
          ${checkBtnHtml}
          <button type="button" class="flag-btn" data-flag-qid="${escapeHtml(item.id)}" aria-pressed="${isFlagged}">${isFlagged ? "⚑ Marcada" : "⚑ Marcar duda"}</button>
        </div>
      </div>
      <p class="question-meta">Habilidad: ${escapeHtml(qData.skill)} · Dificultad ${escapeHtml(qData.level)}</p>
      ${diagramHtml}
      ${optionsHtml}
      ${noteHtml}
      ${buildScratchpadHtml(item.id, session)}
    </article>`;
}

function renderTopicView(topicIndex) {
  const topic = TOPICS[topicIndex];
  const session = getOrCreateTopicSession(topicIndex);
  const attempts = appStore.history[topic.key];
  const pool = QUESTIONS_BY_TOPIC[topic.key];

  // Calcular habilidades débiles y errores históricos del eje
  const skillSummary = {};
  attempts.forEach(rec => {
    Object.keys(rec.skills || {}).forEach(sk => {
      const cur = skillSummary[sk] || (skillSummary[sk] = { seen: 0, wrong: 0 });
      cur.seen += rec.skills[sk].seen;
      cur.wrong += rec.skills[sk].wrong;
    });
  });
  const weakSkills = Object.keys(skillSummary)
    .filter(sk => skillSummary[sk].wrong > 0)
    .sort((a, b) => (skillSummary[b].wrong / skillSummary[b].seen) - (skillSummary[a].wrong / skillSummary[a].seen));

  const failedQuestionsCount = pool.filter(q => (appStore.questionStats[q.id]?.wrong || 0) > 0).length;

  let historyHtml = '<p class="empty-stat">Todavía no hay intentos guardados en este archivador.</p>';
  if (attempts.length) {
    historyHtml = '<ul class="attempt-list">' + attempts.slice(-4).reverse().map((rec, i) => {
      const num = attempts.length - i;
      const pct = Math.round((rec.score / rec.total) * 100);
      return `<li><span>Intento ${num} · ${new Date(rec.date).toLocaleDateString("es-CL")}</span><strong>${rec.score}/${rec.total} (${pct}%)</strong></li>`;
    }).join("") + "</ul>" + buildTrendChartSvg(attempts);
  }

  let reinforceHtml = '<p class="empty-stat">Completa un intento para detectar habilidades a reforzar.</p>';
  if (attempts.length && !weakSkills.length) {
    reinforceHtml = '<p class="empty-stat">¡Excelente! Sin habilidades con errores registrados.</p>';
  } else if (weakSkills.length) {
    reinforceHtml = '<ul class="reinforce-list">' + weakSkills.slice(0, 3).map(sk => {
      const it = skillSummary[sk];
      return `<li><strong>${escapeHtml(sk)}</strong> · ${it.wrong} de ${it.seen} por practicar</li>`;
    }).join("") + "</ul>";
  }

  // Agrupar las fichas por habilidad (o por texto, en Lectora)
  const groups = groupSessionItems(session.items, item => {
    const q = QUESTION_BY_ID[item.id];
    return usesPassages() ? q.passage : q.skill;
  });

  const totalQ = session.items.length;
  const answered = countAnswered(session);
  const latestRecord = attempts[attempts.length - 1];

  let resultBanner = "";
  if (session.completed && latestRecord) {
    const avgSec = Math.round((latestRecord.elapsed || 0) / Math.max(1, totalQ));
    resultBanner = `
      <section class="result-card" role="status" aria-live="polite">
        <div>
          <h3>Revisión del intento ${session.attempt}${session.isErrorDrill ? " (Repaso de errores)" : ""}</h3>
          <p>Tiempo promedio por ficha: <strong>${avgSec} s</strong>. Revisa las explicaciones marcadas en rojo.</p>
        </div>
        <strong class="score-stamp">${latestRecord.score}/${totalQ}</strong>
        <button class="new-attempt" type="button" id="btn-new-attempt">Nuevo intento</button>
      </section>`;
  }

  let foldersHtml = "";
  groups.forEach((group, gIdx) => {
    const folderColor = TOPICS[(topicIndex + gIdx) % TOPICS.length].color;
    foldersHtml += `
      <section class="file-folder" id="folder-${topicIndex}-${gIdx}" style="--folder-color:${folderColor}">
        <h3 class="file-heading"><span>${escapeHtml(group.name)}</span><span>${group.entries.length} FICHAS</span></h3>
        ${group.passage ? buildPassageHtml(group.passage) : ""}
        ${group.entries.map(e => buildQuestionCardHtml(e.item, e.idx, session, true)).join("")}
      </section>`;
  });

  mainContainer.innerHTML = `
    <section class="archive-board" style="--folder-color:${topic.color}">
      <div class="archive-heading">
        <div>
          <h2>${escapeHtml(topic.name)}</h2>
          <p>${pool.length} fichas en banco · ${totalQ} preguntas en esta sesión${session.isErrorDrill ? " · Modo repaso espaciado" : ""}</p>
        </div>
        <span class="archive-stamp">0${topicIndex + 1} //</span>
      </div>

      <section class="stats-panel" aria-label="Estadísticas de ${escapeHtml(topic.name)}">
        <div>
          <h3>Historial de intentos</h3>
          ${historyHtml}
          <div class="stats-actions">
            <button type="button" class="action-btn" id="btn-export-json">Exportar JSON</button>
            <button type="button" class="action-btn" id="btn-import-json">Importar JSON</button>
            <input type="file" id="input-import-file" accept="application/json" class="sr-only" tabindex="-1" aria-label="Archivo de progreso en formato JSON">
          </div>
        </div>
        <div>
          <h3>Para reforzar</h3>
          ${reinforceHtml}
          <div class="stats-actions">
            <button type="button" class="action-btn is-accent" id="btn-practice-errors" ${failedQuestionsCount === 0 ? "disabled" : ""}>
              Practicar mis errores (${failedQuestionsCount})
            </button>
          </div>
        </div>
      </section>

      ${storageWarning ? `<p class="storage-warning" role="status">${escapeHtml(storageWarning)}</p>` : ""}

      <div class="session-toolbar">
        <div class="quiz-meta">
          <span>Intento ${session.attempt}</span>
          <span>Alternativas aleatorizadas</span>
        </div>
        <div class="session-controls">
          <button type="button" class="action-btn ${appStore.preferences.instantFeedback ? "is-active" : ""}" id="btn-toggle-instant" aria-pressed="${appStore.preferences.instantFeedback}">
            ${appStore.preferences.instantFeedback ? "✓ Corrección al elegir" : "Corrección al elegir: No"}
          </button>
        </div>
      </div>

      <div class="answer-progress">
        <div class="answer-progress-label">
          <span id="answer-count">${answered} de ${totalQ} respondidas</span>
          <span>Progreso del intento</span>
        </div>
        <div class="answer-track" role="progressbar" aria-label="Preguntas respondidas" aria-valuemin="0" aria-valuemax="${totalQ}" aria-valuenow="${answered}">
          <div class="answer-fill" id="answer-fill" style="width:${(answered / totalQ) * 100}%"></div>
        </div>
      </div>

      ${buildQuestionNavigatorHtml(session)}

      <nav class="folder-index" aria-label="Secciones de este archivador">
        ${groups.map((g, i) => `<a class="folder-link" href="#folder-${topicIndex}-${i}">${escapeHtml(g.name)}</a>`).join("")}
      </nav>

      <form id="quiz-form" novalidate>
        ${resultBanner}
        ${foldersHtml}
        ${!session.completed ? `
          <div class="submit-wrap">
            <button class="submit-button" type="submit">Revisar las ${totalQ} respuestas</button>
            <p class="form-message" id="form-message" role="status" aria-live="polite"></p>
          </div>` : ""}
      </form>
    </section>`;

  bindCommonInteractions(session, "topic");
  renderMath(mainContainer);
}

function renderSimulationView() {
  const sim = getOrCreateSimulationSession();
  const totalQ = sim.items.length;
  const answered = countAnswered(sim);
  const singleMode = appStore.preferences.singleViewSim && !sim.completed;

  let historyBlock = "";
  if (!sim.completed && appStore.history.simulation.length) {
    const prev = appStore.history.simulation.slice(-4).reverse();
    historyBlock = `
      <section class="stats-panel">
        <div>
          <h3>Historial de simulaciones</h3>
          <ul class="attempt-list">
            ${prev.map((rec, i) => {
              const idxNum = appStore.history.simulation.length - i;
              const paesEst = estimatePaesScore(rec.score, rec.total);
              const breakdown = TOPICS.map((t, k) => {
                const r = rec.byTopic?.[k];
                return `${t.name}: ${r ? `${r.score}/${r.total}` : "—"}`;
              }).join(" · ");
              return `<li><span>Intento ${idxNum} · ${new Date(rec.date).toLocaleDateString("es-CL")}</span><strong>${rec.score}/${rec.total} (~${paesEst} pts) · ${formatTime(rec.elapsed)}</strong><span class="attempt-breakdown">${breakdown}</span></li>`;
            }).join("")}
          </ul>
          ${buildTrendChartSvg(appStore.history.simulation)}
        </div>
        <div>
          <h3>Diagnóstico</h3>
          <p class="empty-stat">Al finalizar verás tu puntaje PAES estimado, aciertos por eje y tiempo promedio por pregunta.</p>
          <div class="stats-actions">
            <button type="button" class="action-btn" id="btn-export-json">Exportar JSON</button>
            <button type="button" class="action-btn" id="btn-import-json">Importar JSON</button>
            <input type="file" id="input-import-file" accept="application/json" class="sr-only" tabindex="-1" aria-label="Archivo de progreso en formato JSON">
          </div>
        </div>
      </section>`;
  }

  let resultBanner = "";
  if (sim.completed) {
    const lastRec = appStore.history.simulation[appStore.history.simulation.length - 1];
    const paesEst = estimatePaesScore(lastRec.score, lastRec.total);
    const avgSeconds = Math.round((lastRec.elapsed || 0) / Math.max(1, totalQ));
    const axisBreakdown = TOPICS.map((t, k) => {
      const errs = Object.keys(lastRec.skills[k] || {}).filter(sk => lastRec.skills[k][sk].wrong > 0);
      return `<div><strong>${escapeHtml(t.name)}: ${lastRec.byTopic[k].score}/${lastRec.byTopic[k].total}</strong><br>${errs.length ? "Reforzar: " + errs.map(sk => `${escapeHtml(sk)} (${lastRec.skills[k][sk].wrong}/${lastRec.skills[k][sk].seen})`).join(", ") : "Sin errores en este eje"}</div>`;
    }).join("");

    resultBanner = `
      <section class="result-card" role="status" aria-live="polite">
        <div>
          <h3>${sim.expired ? "Tiempo terminado" : "Revisión de la simulación"}</h3>
          <p>Cada ficha incluye su explicación paso a paso.</p>
          <div class="simulation-result">
            <div class="paes-badge">
              <strong>Puntaje estimado ${escapeHtml(EXAM.name)}: ~${paesEst} puntos</strong> (${lastRec.score}/${lastRec.total} correctas · ${avgSeconds} s/pregunta)
              <small>Estimación referencial en escala 100–1.000${EXAM.scale ? ` proporcional a las ${EXAM.scale.length - 1} preguntas puntuables DEMRE` : ""}.</small>
            </div>
            ${axisBreakdown}
          </div>
        </div>
        <button class="new-attempt" type="button" id="btn-new-simulation">Nueva simulación</button>
      </section>`;
  }

  // Renderizado de preguntas (vista paginada una a una o lista agrupada por eje)
  let bodyHtml = "";
  if (singleMode) {
    const cursor = Math.max(0, Math.min(totalQ - 1, sim.currentCursor || 0));
    sim.currentCursor = cursor;
    const item = sim.items[cursor];
    const topicObj = TOPICS.find(t => t.key === item.topic);
    bodyHtml = `
      <div class="pager-bar">
        <button type="button" class="action-btn" id="btn-prev-q" ${cursor === 0 ? "disabled" : ""}>← Anterior</button>
        <span class="pager-info">Ficha ${cursor + 1} de ${totalQ} · ${escapeHtml(topicObj.name)}</span>
        <button type="button" class="action-btn" id="btn-next-q" ${cursor === totalQ - 1 ? "disabled" : ""}>Siguiente →</button>
      </div>
      <section class="file-folder" style="--folder-color:${topicObj.color}">
        <h3 class="file-heading"><span>${escapeHtml(topicObj.name)}</span><span>FICHA ${cursor + 1}/${totalQ}</span></h3>
        ${usesPassages() ? buildPassageHtml(QUESTION_BY_ID[item.id].passage) : ""}
        ${buildQuestionCardHtml(item, cursor, sim, false)}
      </section>`;
  } else if (usesPassages()) {
    groupSessionItems(sim.items, it => QUESTION_BY_ID[it.id].passage).forEach((group, gIdx) => {
      bodyHtml += `
        <section class="file-folder" id="sim-folder-${gIdx}">
          <h3 class="file-heading"><span>${escapeHtml(group.name)}</span><span>${group.entries.length} PREGUNTAS</span></h3>
          ${buildPassageHtml(group.passage)}
          ${group.entries.map(e => buildQuestionCardHtml(e.item, e.idx, sim, false)).join("")}
        </section>`;
    });
  } else {
    TOPICS.forEach((topic, tIdx) => {
      const entries = [];
      sim.items.forEach((it, idx) => {
        if (it.topic === topic.key) entries.push({ item: it, idx });
      });
      if (!entries.length) return;
      bodyHtml += `
        <section class="file-folder" id="sim-folder-${tIdx}" style="--folder-color:${topic.color}">
          <h3 class="file-heading"><span>${escapeHtml(topic.name)}</span><span>${entries.length} PREGUNTAS</span></h3>
          ${entries.map(e => buildQuestionCardHtml(e.item, e.idx, sim, false)).join("")}
        </section>`;
    });
  }

  mainContainer.innerHTML = `
    <section class="archive-board" style="--folder-color:#544070">
      <div class="archive-heading">
        <div>
          <h2>Simulación ${escapeHtml(EXAM.name)}</h2>
          <p>${totalQ} preguntas · ${TOPICS.length} ejes · sesión autoguardada</p>
        </div>
        <span class="archive-stamp">Modo examen //</span>
      </div>

      <div class="simulation-intro">
        <p><strong>Ensayo de práctica:</strong> ${totalQ} preguntas de selección única con 4 alternativas y ${Math.round(SIMULATION_SECONDS / 60)} minutos. El puntaje estimado se presenta en una escala referencial.</p>
        ${EXAM.temarioUrl ? `<p><a href="${escapeHtml(EXAM.temarioUrl)}" target="_blank" rel="noopener noreferrer">Consultar temario oficial DEMRE</a></p>` : ""}
        ${!sim.completed ? `<span class="simulation-timer" id="simulation-clock" role="timer" aria-live="off">${formatTime(Math.max(0, Math.ceil((sim.deadline - Date.now()) / 1000)))}</span>` : ""}
      </div>

      ${storageWarning ? `<p class="storage-warning" role="status">${escapeHtml(storageWarning)}</p>` : ""}

      <div class="session-toolbar">
        <div class="quiz-meta">
          <span>Simulación ${sim.attempt}</span>
          <span>Cronómetro sincronizado</span>
        </div>
        ${!sim.completed ? `
          <div class="session-controls">
            <button type="button" class="action-btn ${singleMode ? "is-active" : ""}" id="btn-toggle-single">
              ${singleMode ? "Vista: Una a una" : "Vista: Lista completa"}
            </button>
          </div>` : ""}
      </div>

      <div class="answer-progress">
        <div class="answer-progress-label">
          <span id="answer-count">${answered} de ${totalQ} respondidas</span>
          <span>Progreso del ensayo</span>
        </div>
        <div class="answer-track" role="progressbar" aria-label="Preguntas respondidas" aria-valuemin="0" aria-valuemax="${totalQ}" aria-valuenow="${answered}">
          <div class="answer-fill" id="answer-fill" style="width:${(answered / totalQ) * 100}%"></div>
        </div>
      </div>

      ${buildQuestionNavigatorHtml(sim)}
      ${historyBlock}

      <form id="quiz-form" novalidate>
        ${resultBanner}
        ${bodyHtml}
        ${!sim.completed ? `
          <div class="submit-wrap">
            <button class="submit-button" type="submit">Finalizar simulación</button>
            <p class="form-message" id="form-message" role="status" aria-live="polite"></p>
          </div>` : ""}
      </form>
    </section>`;

  bindCommonInteractions(sim, "simulation");
  renderMath(mainContainer);
}
