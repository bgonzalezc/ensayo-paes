"use strict";

/* ============================================================================
   ¿ESTOY LISTO?   #/listo
   Junta lo que ya sabe la app para responder si el estudiante está listo
   para su meta de puntaje en esta prueba:
   - Puntaje estimado: promedio de los últimos ensayos (hasta 3) combinado con
     lo que predicen los niveles de cada eje. Siempre como rango.
   - Cinco señales: suficientes ensayos, puntaje estable sobre la meta,
     termina a tiempo, ningún eje bajo «Avanzado», repasos al día.
   - Qué eje le quita más puntos y el ritmo de mejora de sus ensayos.
   ============================================================================ */

const READY_MIN_SIMS = 3;
const READY_LEVEL_OK = 1100; // rango «Avanzado»
const READY_MAX_DUE = 5;
const READY_WINDOW_DAYS = 60;

function readyGoal() {
  if (appStore.plan && appStore.plan.goal) return appStore.plan.goal;
  return appStore.goal || null;
}

function setReadyGoal(v) {
  const goal = Number(v) || null;
  if (appStore.plan) { appStore.plan.goal = goal; appStore.plan.updatedAt = Date.now(); }
  appStore.goal = goal;
  saveStore();
}

function simTotalQuestions() {
  return TOPICS.reduce((n, t) => n + Math.min(t.simQuota || 0, (QUESTIONS_BY_TOPIC[t.key] || []).length), 0);
}

// Lo que predicen los niveles: aciertos esperados en un ensayo, eje por eje.
function levelForecast() {
  const total = simTotalQuestions();
  let expected = 0;
  let provisional = 0;
  let known = 0;
  const axes = TOPICS.map((t, idx) => {
    const lv = getLevel(t.key);
    const pool = QUESTIONS_BY_TOPIC[t.key] || [];
    const quota = Math.min(t.simQuota || 0, pool.length);
    const p = pool.length ? pool.reduce((s, q) => s + srsExpected(q.id, lv.r), 0) / pool.length : 0;
    expected += quota * p;
    if (lv.n) known += 1;
    if (lv.n < LEVEL_PROVISIONAL) provisional += 1;
    return { idx, key: t.key, name: t.name, r: lv.r, n: lv.n, quota, p, missed: quota * (1 - p) };
  });
  return { total, expected, score: estimatePaesScore(expected, total), axes, provisional, known };
}

function recentSims() {
  const since = Date.now() - READY_WINDOW_DAYS * 864e5;
  return (appStore.history.simulation || []).filter(r => r && r.total && Date.parse(r.date) >= since);
}

function readiness() {
  const goal = readyGoal();
  const fc = levelForecast();
  const sims = recentSims();
  const last3 = sims.slice(-3).map(r => estimatePaesScore(r.score, r.total));
  const simAvg = last3.length ? last3.reduce((a, b) => a + b, 0) / last3.length : null;

  // Estimación combinada y rango.
  let estimate = null;
  let spread = 0;
  let basis = "";
  if (simAvg !== null && fc.known) {
    const wSim = last3.length >= 3 ? 0.7 : last3.length === 2 ? 0.6 : 0.5;
    estimate = wSim * simAvg + (1 - wSim) * fc.score;
    basis = `tus últimos ${last3.length === 1 ? "ensayo" : last3.length + " ensayos"} y tu nivel en cada eje`;
  } else if (simAvg !== null) {
    estimate = simAvg;
    basis = last3.length === 1 ? "tu último ensayo" : `tus últimos ${last3.length} ensayos`;
  } else if (fc.known) {
    estimate = fc.score;
    basis = "tu nivel en cada eje (aún sin ensayos)";
  }
  if (estimate !== null) {
    const sd = last3.length >= 2 ? Math.sqrt(last3.reduce((s, x) => s + (x - simAvg) ** 2, 0) / (last3.length - 1)) : 0;
    spread = Math.round(Math.max(sd, last3.length >= 3 ? 25 : last3.length ? 40 : fc.provisional ? 90 : 60));
    estimate = Math.round(estimate);
  }

  // Señales.
  const last = sims[sims.length - 1];
  const lastOnTime = last ? !(last.expired || (last.elapsed || 0) >= SIMULATION_SECONDS * 0.98) : null;
  const weakAxes = fc.axes.filter(a => a.r < READY_LEVEL_OK || a.n < LEVEL_PROVISIONAL);
  const due = TOPICS.reduce((n, t) => n + srsDueCount(t.key), 0);
  const stable = goal && last3.length >= 3 ? (simAvg >= goal && Math.min(...last3) >= goal - 30) : false;
  const checks = [
    {
      key: "sims", ok: sims.length >= READY_MIN_SIMS,
      title: "Rendiste al menos 3 ensayos completos",
      detail: sims.length >= READY_MIN_SIMS ? `${sims.length} en los últimos 2 meses.` : `Llevas ${sims.length} de ${READY_MIN_SIMS} en los últimos 2 meses.`,
      action: sims.length >= READY_MIN_SIMS ? null : { href: "#/ensayo", label: "Rendir un ensayo" }
    },
    {
      key: "stable", ok: stable,
      title: goal ? `Tus últimos 3 ensayos están sobre ${goal}` : "Tus ensayos están sobre tu meta",
      detail: !goal ? "Elige tu meta para revisar esto." : last3.length < 3 ? "Necesitas 3 ensayos para ver si tu puntaje es estable." : `Promedio ${Math.round(simAvg)}; el más bajo, ${Math.min(...last3)}.`,
      action: null
    },
    {
      key: "time", ok: lastOnTime === true,
      title: "Terminas el ensayo a tiempo",
      detail: lastOnTime === null ? "Aún no rindes un ensayo." : lastOnTime ? `Tu último ensayo: ${formatTime(last.elapsed || 0)} de ${formatTime(SIMULATION_SECONDS)}.` : "En tu último ensayo se acabó el tiempo. Practica saltarte las que te traban y volver al final.",
      action: null
    },
    {
      key: "axes", ok: !weakAxes.length,
      title: "Todos tus ejes en «Avanzado» o más",
      detail: !weakAxes.length ? "Ningún eje te frena." : weakAxes.map(a => `${a.name}: ${a.n < LEVEL_PROVISIONAL ? "nivel por confirmar" : `nivel ${rankFor(a.r).name}`}`).join(" · "),
      action: weakAxes.length ? { href: `#/eje/${weakAxes.slice().sort((a, b) => a.r - b.r)[0].idx}`, label: `Practicar ${weakAxes.slice().sort((a, b) => a.r - b.r)[0].name}` } : null
    },
    {
      key: "due", ok: due <= READY_MAX_DUE,
      title: "Tus repasos están al día",
      detail: due <= READY_MAX_DUE ? (due ? `Solo ${due} para hoy.` : "No tienes repasos pendientes.") : `Tienes ${due} preguntas para repasar hoy.`,
      action: due > READY_MAX_DUE ? { href: `#/eje/${TOPICS.map((t, i) => [srsDueCount(t.key), i]).sort((a, b) => b[0] - a[0])[0][1]}`, label: "Repasar" } : null
    }
  ];
  const met = checks.filter(c => c.ok).length;

  // Ritmo: tendencia de los ensayos (al menos 3 y 14 días entre el primero y el último).
  let trend = null;
  const all = (appStore.history.simulation || []).filter(r => r && r.total).slice(-6);
  if (all.length >= 3) {
    const xs = all.map(r => Date.parse(r.date) / 864e5);
    const ys = all.map(r => estimatePaesScore(r.score, r.total));
    if (xs[xs.length - 1] - xs[0] >= 14) {
      const mx = xs.reduce((a, b) => a + b, 0) / xs.length;
      const my = ys.reduce((a, b) => a + b, 0) / ys.length;
      const num = xs.reduce((s, x, i) => s + (x - mx) * (ys[i] - my), 0);
      const den = xs.reduce((s, x) => s + (x - mx) ** 2, 0);
      const perDay = den ? num / den : 0;
      trend = { perMonth: Math.round(perDay * 30) };
      // La proyección solo con un ritmo creíble (los saltos grandes suelen ser ruido).
      if (appStore.plan && appStore.plan.target && estimate !== null && perDay > 0 && perDay * 30 <= 60) {
        const days = (Date.parse(appStore.plan.target) - Date.now()) / 864e5;
        if (days > 0) trend.projected = Math.min(1000, Math.round(estimate + perDay * Math.min(days, 180)));
      }
    }
  }

  let verdict;
  if (estimate === null) verdict = { key: "none", title: "Todavía no hay datos", text: "Haz el diagnóstico o rinde un ensayo y aquí verás qué tan cerca estás." };
  else if (!goal) verdict = { key: "nogoal", title: `Hoy estás en ~${estimate}`, text: "Elige tu meta de puntaje para ver qué te falta." };
  else if (met === checks.length) verdict = { key: "ready", title: "¡Estás listo!", text: `Tus resultados muestran que puedes llegar a ${goal}. Mantén el ritmo y descansa bien antes de la prueba.` };
  else if (met >= 3 && estimate >= goal - 30) verdict = { key: "close", title: "Casi listo", text: `${estimate >= goal ? `Tu estimación ya llega a ${goal}` : `Estás cerca de ${goal}`}. Te ${checks.length - met === 1 ? "falta una cosa" : `faltan ${checks.length - met} cosas`}.` };
  else if (estimate >= goal) verdict = { key: "track", title: "Vas bien", text: `Tu estimación ya llega a ${goal}, pero aún falta confirmarlo.` };
  else verdict = { key: "way", title: "En camino", text: `Te faltan unos ${goal - estimate} puntos para ${goal}.` };

  return { goal, estimate, spread, basis, checks, met, fc, trend, verdict, sims };
}

/* ------------------------------ Vista ------------------------------------------- */
function readyGaugeHtml(r) {
  const pos = v => `${Math.max(0, Math.min(100, ((v - 100) / 900) * 100)).toFixed(1)}%`;
  const lo = Math.max(100, r.estimate - r.spread);
  const hi = Math.min(1000, r.estimate + r.spread);
  return `
    <div class="ready-gauge" role="img" aria-label="Puntaje estimado entre ${lo} y ${hi}${r.goal ? `; meta ${r.goal}` : ""}">
      <div class="rg-track">
        <span class="rg-band" style="left:${pos(lo)};width:calc(${pos(hi)} - ${pos(lo)})"></span>
        <span class="rg-mark" style="left:${pos(r.estimate)}"></span>
        ${r.goal ? `<span class="rg-goal" style="left:${pos(r.goal)}"><em>Meta ${r.goal}</em></span>` : ""}
      </div>
      <div class="rg-scale"><span>100</span><span>550</span><span>1.000</span></div>
    </div>`;
}

function readyGoalFormHtml(goal) {
  return `
    <form class="ready-goal" id="ready-goal">
      <label for="ready-goal-sel">${goal ? "Tu meta" : "¿Qué puntaje quieres sacar?"}</label>
      <select id="ready-goal-sel">
        ${goal ? "" : '<option value="">Elige tu meta</option>'}
        ${[450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 950, 1000].map(v => `<option value="${v}"${goal === v ? " selected" : ""}>${v} puntos</option>`).join("")}
      </select>
    </form>`;
}

function renderReadyView() {
  focusedQuestionId = null;
  const r = readiness();
  const checks = r.checks.map(c => `
    <li class="ready-check${c.ok ? " is-ok" : ""}">
      <span class="rc-icon" aria-hidden="true">${c.ok ? "✓" : ""}</span>
      <div>
        <strong>${escapeHtml(c.title)}</strong>
        <span>${escapeHtml(c.detail)}</span>
        ${c.action ? `<a class="chip-link" href="${c.action.href}" data-route="">${escapeHtml(c.action.label)}</a>` : ""}
      </div>
      <span class="sr-only">${c.ok ? "Cumplido" : "Pendiente"}</span>
    </li>`).join("");

  const brakes = r.fc.axes.slice().sort((a, b) => b.missed - a.missed).map(a => `
    <li style="--axis:${TOPICS[a.idx].color}">
      <span class="rb-name">${escapeHtml(a.name)}</span>
      <span class="rb-meter" aria-hidden="true"><span style="width:${Math.round(a.p * 100)}%"></span></span>
      <span class="rb-note">${a.n ? `Hoy aciertas ~${Math.max(0, a.quota - Math.round(a.missed))} de ${a.quota}` : "Sin nivel aún"}</span>
      <a class="chip-link" href="#/eje/${a.idx}" data-route="">Practicar</a>
    </li>`).join("");

  let trendHtml = "";
  if (r.trend) {
    const pm = r.trend.perMonth;
    trendHtml = `<p class="ready-trend">${pm > 3 ? `Tus ensayos suben unos <strong>${pm} puntos al mes</strong>.` : pm < -3 ? `Tus ensayos bajaron unos ${-pm} puntos al mes. Revisa tus errores y descansa bien.` : "Tus ensayos se mantienen parejos en el último tiempo."}${r.trend.projected ? ` A este ritmo llegarías a ~<strong>${r.trend.projected}</strong> el día de tu prueba (proyección aproximada).` : ""}</p>`;
  }

  mainContainer.innerHTML = `
    <section class="view ready-view">
      ${viewHeadHtml({
        back: "#/prueba",
        backLabel: examTitle(EXAM),
        kicker: "¿Estoy listo?",
        title: r.verdict.title,
        lede: escapeHtml(r.verdict.text)
      })}
      <div class="ready-hero is-${r.verdict.key}">
        ${r.estimate !== null ? `
          <p class="ready-score"><span>Puntaje estimado</span><strong>~${r.estimate}</strong><em>entre ${Math.max(100, r.estimate - r.spread)} y ${Math.min(1000, r.estimate + r.spread)}</em></p>
          ${readyGaugeHtml(r)}
          <p class="ready-basis">Sale de ${escapeHtml(r.basis)}. Es una estimación: el puntaje oficial depende de la tabla del DEMRE de cada año.</p>` : `
          <div class="stats-actions">
            <a class="submit-button" href="#/diagnostico" data-route="">Hacer el diagnóstico</a>
            <a class="action-btn" href="#/ensayo" data-route="">Rendir un ensayo</a>
          </div>`}
        ${readyGoalFormHtml(r.goal)}
      </div>

      ${r.goal && r.estimate !== null ? `
      <section class="file-folder">
        <h3 class="file-heading"><span>Las 5 señales</span><span>${r.met} de ${r.checks.length}</span></h3>
        <ul class="ready-checks">${checks}</ul>
      </section>` : ""}

      ${r.fc.known ? `
      <section class="file-folder">
        <h3 class="file-heading"><span>Dónde pierdes puntos</span><span>Ensayo de ${r.fc.total}</span></h3>
        <ul class="ready-brakes">${brakes}</ul>
        ${trendHtml}
      </section>` : trendHtml}
    </section>`;
  const sel = document.getElementById("ready-goal-sel");
  if (sel) sel.addEventListener("change", () => { setReadyGoal(sel.value); renderReadyView(); });
  updateReadingProgress();
}

// Nota corta para la tarjeta de la portada de la prueba.
function readyCardNote() {
  try {
    const r = readiness();
    if (r.estimate === null) return "Mira qué te falta para tu meta";
    if (!r.goal) return `~${r.estimate} pts · elige tu meta`;
    return `${r.verdict.title} · ~${r.estimate} (meta ${r.goal})`;
  } catch (_) {
    return "Mira qué te falta para tu meta";
  }
}
