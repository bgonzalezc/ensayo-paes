"use strict";

/* ============================================================================
   MI PROGRESO: resumen de la prueba activa a partir del historial guardado
   ============================================================================ */
function computeProgress() {
  const topics = TOPICS.map((topic, idx) => {
    const bank = QUESTIONS_BY_TOPIC[topic.key] || [];
    let seen = 0, attempts = 0, wrong = 0;
    bank.forEach(q => {
      const st = appStore.questionStats[q.id];
      if (!st || !st.attempts) return;
      seen += 1;
      attempts += st.attempts;
      wrong += st.wrong || 0;
    });
    return {
      idx, name: topic.name, bankSize: bank.length, seen, attempts, wrong,
      accuracy: attempts ? Math.round(((attempts - wrong) / attempts) * 100) : null,
      coverage: bank.length ? Math.round((seen / bank.length) * 100) : 0
    };
  });

  const skills = Object.create(null);
  Object.values(QUESTION_BY_ID).forEach(q => {
    const st = appStore.questionStats[q.id];
    if (!st || !st.attempts) return;
    const key = q.topic + "|" + q.skill;
    const b = skills[key] || (skills[key] = { skill: q.skill, topicIdx: TOPICS.findIndex(t => t.key === q.topic), attempts: 0, wrong: 0 });
    b.attempts += st.attempts;
    b.wrong += st.wrong || 0;
  });
  const weak = Object.values(skills)
    .filter(s => s.wrong > 0 && s.attempts >= 2)
    .map(s => Object.assign(s, { rate: s.wrong / s.attempts }))
    .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong)
    .slice(0, 5);

  const sims = appStore.history.simulation || [];
  const estimates = sims.map(r => estimatePaesScore(r.score, r.total));
  const attempts = topics.reduce((n, t) => n + t.attempts, 0);
  const wrong = topics.reduce((n, t) => n + t.wrong, 0);
  const practiceSessions = TOPICS.reduce((n, t) => n + (appStore.history[t.key] || []).length, 0);

  return {
    topics, weak, sims, estimates, attempts,
    accuracy: attempts ? Math.round(((attempts - wrong) / attempts) * 100) : null,
    lastEstimate: estimates.length ? estimates[estimates.length - 1] : null,
    bestEstimate: estimates.length ? Math.max.apply(null, estimates) : null,
    practiceSessions
  };
}

// Lee el historial guardado de cada prueba (cada una tiene su propia clave).
function summarizeAllExams() {
  return Object.values(PAES_EXAMS).filter(e => e.ready).map(exam => {
    let store = null;
    try {
      const raw = window.localStorage.getItem(exam.storageKey || `paes-${exam.key}-stats-v2`);
      store = raw ? JSON.parse(raw) : null;
    } catch (_) {}
    const hist = (store && store.history) || {};
    const sims = Array.isArray(hist.simulation) ? hist.simulation : [];
    const practices = exam.topics.reduce((n, t) => n + (Array.isArray(hist[t.key]) ? hist[t.key].length : 0), 0);
    const last = sims[sims.length - 1];
    return {
      exam, practices, sims: sims.length,
      estimate: last ? estimatePaesScore(last.score, last.total, exam) : null,
      active: exam.key === EXAM.key,
      rank: (() => {
        const lv = (store && store.levels) || {};
        if (typeof rankFor !== "function" || !exam.topics.some(t => lv[t.key] && lv[t.key].n)) return "";
        const avg = exam.topics.reduce((s, t) => s + (lv[t.key] && lv[t.key].n ? lv[t.key].r : LEVEL_START), 0) / exam.topics.length;
        return `Nivel ${rankFor(avg).name}`;
      })()
    };
  });
}

function renderProgressView() {
  focusedQuestionId = null;
  const p = computeProgress();
  const pad = n => ("0" + n).slice(-2);
  const kpi = (label, value, note) => `
    <div class="kpi">
      <span class="kpi-label">${label}</span>
      <strong class="kpi-value">${value}</strong>
      <span class="kpi-note">${note}</span>
    </div>`;

  const axisRows = p.topics.map(t => `
    <div class="axis-row">
      <div class="axis-name"><span class="axis-num">${pad(t.idx + 1)} //</span><span>${escapeHtml(t.name)}</span></div>
      <div class="axis-meters">
        <div class="meter-line">
          <span>${t.accuracy === null ? "Sin respuestas aún" : `${t.accuracy} % de aciertos`}</span>
        </div>
        <div class="meter" role="img" aria-label="${t.accuracy === null ? "Sin datos de aciertos" : `${t.accuracy} por ciento de aciertos`}">
          <span style="width:${t.accuracy || 0}%"></span>
        </div>
        <div class="meter-line meter-line-sub">
          <span>${t.seen} de ${t.bankSize} fichas vistas</span><span>${t.coverage} %</span>
        </div>
        <div class="meter is-thin" role="img" aria-label="${t.coverage} por ciento del banco visto">
          <span style="width:${t.coverage}%"></span>
        </div>
        ${typeof srsTopicSummary === "function" ? (() => {
          const m = srsTopicSummary(TOPICS[t.idx].key);
          return m.seen ? `<p class="srs-line">${m.mastered} ${m.mastered === 1 ? "aprendida" : "aprendidas"} · ${m.review} en repaso${m.due ? ` · <strong>${m.due} para hoy</strong>` : ""}</p>` : "";
        })() : ""}
      </div>
      <button type="button" class="action-btn" data-go-topic="${t.idx}">Practicar</button>
    </div>`).join("");

  let simsHtml = `
    <p class="empty-stat">Todavía no rindes un ensayo completo. Es la mejor forma de estimar tu puntaje.</p>
    <div class="stats-actions"><button type="button" class="action-btn is-accent" data-go-sim>Rendir un ensayo</button></div>`;
  if (p.sims.length) {
    const rows = p.sims.slice(-5).reverse().map((rec, i) => {
      const n = p.sims.length - i;
      return `<li><span>Ensayo ${n} · ${new Date(rec.date).toLocaleDateString("es-CL")}</span><strong>~${p.estimates[n - 1]} pts · ${rec.score}/${rec.total}</strong></li>`;
    }).join("");
    simsHtml = `<ul class="attempt-list">${rows}</ul>${buildTrendChartSvg(p.sims)}`;
  }

  let weakHtml = '<p class="empty-stat">Responde algunas preguntas y aquí verás las habilidades que más te cuestan.</p>';
  if (p.attempts && !p.weak.length) {
    weakHtml = '<p class="empty-stat">¡Muy bien! No hay habilidades con errores repetidos por ahora.</p>';
  } else if (p.weak.length) {
    weakHtml = '<ul class="weak-list">' + p.weak.map(s => `
      <li>
        <div><strong>${escapeHtml(s.skill)}</strong><span>${escapeHtml(TOPICS[s.topicIdx].name)} · ${s.wrong} de ${s.attempts} con error</span></div>
        <button type="button" class="action-btn" data-go-topic="${s.topicIdx}" data-drill="1">Repasar</button>
      </li>`).join("") + "</ul>";
  }

  mainContainer.innerHTML = `
    <section class="archive-board view progress-board">
      ${viewHeadHtml({
        kicker: "Resumen",
        title: "Mi progreso",
        lede: `${escapeHtml(EXAM.shortName || EXAM.name)} · lo que has practicado${window.JitakuCloud && window.JitakuCloud.enabled ? "" : " en este dispositivo"}`
      })}

      <div class="kpi-grid">
        ${kpi("Puntaje estimado", p.lastEstimate === null ? "—" : `~${p.lastEstimate}`, p.bestEstimate === null ? "Rinde un ensayo para calcularlo" : `Último ensayo · mejor ~${p.bestEstimate}`)}
        ${kpi("Aciertos", p.accuracy === null ? "—" : `${p.accuracy} %`, `${p.attempts} respuestas en total`)}
        ${kpi("Prácticas", String(p.practiceSessions), "Sesiones por eje terminadas")}
        ${kpi("Ensayos", String(p.sims.length), "Simulaciones completas")}
      </div>

      ${typeof streakPanelHtml === "function" ? streakPanelHtml() : ""}

      ${typeof levelPanelHtml === "function" ? levelPanelHtml() : ""}

      <section class="file-folder">
        <h3 class="file-heading"><span>Avance por eje</span><span>Aciertos · banco visto</span></h3>
        ${axisRows}
      </section>

      <section class="file-folder">
        <h3 class="file-heading"><span>Todas tus pruebas</span><span>Último ensayo</span></h3>
        <ul class="exam-summary">
          ${summarizeAllExams().map(r => `
            <li${r.active ? ' class="is-active"' : ""}>
              <div><strong>${escapeHtml(r.exam.shortName || r.exam.name)}</strong>
                <span>${r.practices} práctica${r.practices === 1 ? "" : "s"} · ${r.sims} ensayo${r.sims === 1 ? "" : "s"}</span></div>
              <span class="exam-summary-score">${r.estimate === null ? "—" : `~${r.estimate}`}</span>
              ${r.active ? '<span class="exam-summary-tag">Viendo ahora</span>' : `<a class="action-btn" href="?prueba=${r.exam.key}#/progreso">Abrir</a>`}
            </li>`).join("")}
        </ul>
      </section>

      <section class="stats-panel progress-panel">
        <div>
          <h3>Ensayos</h3>
          ${simsHtml}
        </div>
        <div>
          <h3>Para reforzar</h3>
          ${weakHtml}
        </div>
      </section>
    </section>`;

  mainContainer.onclick = e => {
    const go = e.target.closest("[data-go-topic]");
    if (go) {
      const idx = Number(go.getAttribute("data-go-topic"));
      if (go.hasAttribute("data-drill") && typeof Access !== "undefined" && !Access.canStartPractice(TOPICS[idx].key)) {
        Access.openPaywall("practice", TOPICS[idx].name);
        return;
      }
      if (go.hasAttribute("data-drill")) {
        appStore.activeQuizzes[TOPICS[idx].key] = createTopicSession(idx, { onlyErrors: true });
        saveStore();
      }
      selectTab("topic", idx);
      return;
    }
    if (e.target.closest("[data-go-sim]")) selectTab("simulation");
  };
  updateReadingProgress();
}
