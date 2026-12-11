"use strict";

/* ============================================================================
   PANEL DEL PROFESOR
   #/profe                 Mis cursos (crear, ver resumen de cada uno)
   #/profe/CODIGO          Un curso: alumnos, alertas y errores comunes
   #/profe/CODIGO/ALUMNO   Ficha de un alumno (solo lectura)
   Los datos vienen de Supabase. Las reglas de la base de datos deciden qué
   puede ver cada profesor (solo los alumnos que usaron su código, sin correo).
   Los resúmenes usan la prueba activa (M1, M2, …); se cambia con ?prueba=.
   ============================================================================ */

const TP_DAY = 864e5;
let teacherRenderToken = 0;

function tpDb() {
  return window.JitakuCloud && window.JitakuCloud.db ? window.JitakuCloud.db() : null;
}

async function tpRpc(name, args) {
  const { data, error } = await tpDb().rpc(name, args || {});
  if (error) throw new Error(error.message || "No se pudo completar la acción.");
  return data;
}

async function tpLoadProgress(ids) {
  if (!ids.length) return {};
  const { data, error } = await tpDb().from("progress")
    .select("user_id,updated_at,history:data->history,levels:data->levels,stats:data->questionStats")
    .eq("exam_key", EXAM.key)
    .in("user_id", ids);
  if (error) throw new Error("No se pudo leer el progreso de los alumnos.");
  const byId = {};
  (data || []).forEach(row => { byId[row.user_id] = row; });
  // Racha: junta los días de todas las pruebas del alumno (si falla, se omite).
  try {
    const all = await tpDb().from("progress")
      .select("user_id,days:data->activeDays,rest:data->restDays")
      .in("user_id", ids);
    (all.data || []).forEach(row => {
      const p = byId[row.user_id] || (byId[row.user_id] = {});
      (p.streakRows || (p.streakRows = [])).push(row);
    });
  } catch (_) {}
  return byId;
}

/* ----------------------------- Resúmenes ---------------------------------- */
function tpRelative(ts) {
  if (!ts) return "Nunca";
  const days = Math.floor((Date.now() - ts) / TP_DAY);
  if (days <= 0) return "Hoy";
  if (days === 1) return "Ayer";
  if (days < 14) return `Hace ${days} días`;
  if (days < 60) return `Hace ${Math.floor(days / 7)} semanas`;
  return new Date(ts).toLocaleDateString("es-CL");
}

function tpDate(iso) {
  const t = Date.parse(iso || "");
  return t ? new Date(t).toLocaleDateString("es-CL", { day: "numeric", month: "short", year: "numeric" }) : "—";
}

function summarizeStudent(stu, prog) {
  const hist = (prog && prog.history) || {};
  const levels = (prog && prog.levels) || {};
  const stats = (prog && prog.stats) || {};
  const now = Date.now();
  let lastActive = 0;
  let weekQuestions = 0;
  const skills = {};
  const sessions = [];
  const addSkills = (tIdx, obj) => Object.entries(obj || {}).forEach(([sk, v]) => {
    const key = tIdx + "|" + sk;
    const b = skills[key] || (skills[key] = { topicIdx: tIdx, skill: sk, seen: 0, wrong: 0 });
    b.seen += v.seen || 0;
    b.wrong += v.wrong || 0;
  });
  const touch = (rec, label) => {
    const d = Date.parse(rec.date) || 0;
    lastActive = Math.max(lastActive, d);
    if (now - d < 7 * TP_DAY) weekQuestions += rec.total || 0;
    sessions.push({ date: d, label, score: rec.score, total: rec.total });
  };
  TOPICS.forEach((t, tIdx) => (Array.isArray(hist[t.key]) ? hist[t.key] : []).forEach(rec => {
    touch(rec, t.name);
    addSkills(tIdx, rec.skills);
  }));
  const sims = (Array.isArray(hist.simulation) ? hist.simulation : []).filter(r => r && r.total);
  sims.forEach(rec => {
    touch(rec, "Ensayo completo");
    TOPICS.forEach((_, k) => addSkills(k, (rec.skills || {})[k]));
  });
  TOPICS.forEach(t => ((levels[t.key] && levels[t.key].log) || []).forEach(entry => {
    if (Array.isArray(entry)) lastActive = Math.max(lastActive, Number(entry[0]) || 0);
  }));

  let attempts = 0;
  let wrong = 0;
  const topics = TOPICS.map((t, idx) => {
    let a = 0;
    let w = 0;
    (QUESTIONS_BY_TOPIC[t.key] || []).forEach(q => {
      const st = stats[q.id];
      if (st) { a += st.attempts || 0; w += st.wrong || 0; }
    });
    attempts += a;
    wrong += w;
    const lv = levels[t.key] && levels[t.key].n ? levels[t.key] : null;
    return { idx, key: t.key, name: t.name, color: t.color, level: lv, attempts: a, accuracy: a ? Math.round((100 * (a - w)) / a) : null };
  });

  const lastSim = sims[sims.length - 1] || null;
  const estimates = sims.map(r => estimatePaesScore(r.score, r.total));
  const alerts = [];
  if (!lastActive) alerts.push({ kind: "never", text: "Aún no practica" });
  else if (now - lastActive > 7 * TP_DAY) alerts.push({ kind: "inactive", text: `${Math.floor((now - lastActive) / TP_DAY)} días sin practicar` });
  topics.forEach(t => {
    const lowLevel = t.level && t.level.n >= LEVEL_PROVISIONAL && t.level.r < 900;
    const lowAcc = t.accuracy !== null && t.attempts >= 10 && t.accuracy < 50;
    if (lowLevel || lowAcc) alerts.push({ kind: "weak", text: `Bajo en ${t.name}` });
  });
  if (estimates.length >= 2 && estimates[estimates.length - 1] - estimates[estimates.length - 2] <= -80) {
    alerts.push({ kind: "drop", text: "Bajó en su último ensayo" });
  }

  return {
    id: stu.student_id,
    name: stu.display_name || "Sin nombre",
    course: stu.course_code,
    joinedAt: stu.joined_at,
    lastActive,
    weekQuestions,
    topics,
    overall: overallLevel(levels),
    attempts,
    accuracy: attempts ? Math.round((100 * (attempts - wrong)) / attempts) : null,
    sims,
    estimate: lastSim ? estimatePaesScore(lastSim.score, lastSim.total) : null,
    best: estimates.length ? Math.max(...estimates) : null,
    skills: Object.values(skills),
    sessions: sessions.sort((a, b) => b.date - a.date),
    streak: typeof streakFromRows === "function" ? streakFromRows(prog && prog.streakRows) : null,
    alerts
  };
}

function courseAggregate(rows) {
  const now = Date.now();
  const leveled = rows.filter(r => r.overall);
  const withSim = rows.filter(r => r.estimate !== null);
  const skills = {};
  rows.forEach(r => r.skills.forEach(s => {
    const key = s.topicIdx + "|" + s.skill;
    const b = skills[key] || (skills[key] = { topicIdx: s.topicIdx, skill: s.skill, seen: 0, wrong: 0, students: 0 });
    b.seen += s.seen;
    b.wrong += s.wrong;
    if (s.wrong > 0) b.students += 1;
  }));
  const common = Object.values(skills)
    .filter(s => s.seen >= 6 && s.wrong > 0)
    .map(s => Object.assign(s, { rate: s.wrong / s.seen }))
    .sort((a, b) => b.rate - a.rate || b.wrong - a.wrong)
    .slice(0, 8);
  return {
    total: rows.length,
    activeWeek: rows.filter(r => r.lastActive && now - r.lastActive < 7 * TP_DAY).length,
    avgLevel: leveled.length ? Math.round(leveled.reduce((s, r) => s + r.overall.r, 0) / leveled.length) : null,
    avgSim: withSim.length ? Math.round(withSim.reduce((s, r) => s + r.estimate, 0) / withSim.length) : null,
    attention: rows.filter(r => r.alerts.length),
    common
  };
}

/* ------------------------------ Piezas ------------------------------------ */
function tpShell(head, body) {
  return `<section class="archive-board view teacher-view">${head}${body}</section>`;
}

function tpExamSwitcher(path) {
  const exams = Object.values(PAES_EXAMS).filter(e => e.ready);
  if (exams.length < 2) return "";
  return `
    <nav class="tp-exams" aria-label="Prueba que estás viendo">
      <span>Ver datos de</span>
      ${exams.map(e => e.key === EXAM.key
        ? `<a class="tp-exam is-current" aria-current="page" href="#/profe${path}" data-route="">${escapeHtml(e.code || e.key.toUpperCase())}</a>`
        : `<a class="tp-exam" href="?prueba=${e.key}#/profe${path}">${escapeHtml(e.code || e.key.toUpperCase())}</a>`).join("")}
    </nav>`;
}

function tpKpi(label, value, note) {
  return `<div class="kpi"><span class="kpi-label">${label}</span><strong class="kpi-value">${value}</strong><span class="kpi-note">${note}</span></div>`;
}

function tpLevelCell(lv) {
  if (!lv) return '<span class="tp-muted">Sin nivel</span>';
  const rk = rankFor(lv.r);
  return `<span class="tp-level">${rankSealHtml(lv.r, "is-small")}<span><strong>${lv.r}</strong><small>${escapeHtml(rk.name)}</small></span></span>`;
}

function tpStreakCell(s) {
  if (!s || !s.current) return '<span class="tp-muted">—</span>';
  return `<span class="tp-streak${s.todayDone ? " is-done" : ""}" title="Mejor racha: ${s.best} días">${flameSvg("is-mini")}<span class="tp-num">${s.current}</span></span>`;
}

function tpAlertChips(alerts) {
  return alerts.map(a => `<span class="tp-alert is-${a.kind}">${escapeHtml(a.text)}</span>`).join("");
}

function tpMessage(title, html, actions = "") {
  return tpShell(viewHeadHtml({ kicker: "Profesor", title }), `
    <div class="tp-message">${html}${actions ? `<div class="stats-actions">${actions}</div>` : ""}</div>`);
}

function tpLoading(title) {
  return tpShell(viewHeadHtml({ kicker: "Profesor", title }), `
    <div class="tp-loading" role="status" aria-live="polite"><span></span><span></span><span></span><p>Cargando datos del curso…</p></div>`);
}

async function tpCopy(btn, text) {
  let ok = false;
  try { await navigator.clipboard.writeText(text); ok = true; } catch (_) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    try { ok = document.execCommand("copy"); } catch (_) {}
    ta.remove();
  }
  const prev = btn.getAttribute("data-label") || btn.textContent;
  btn.setAttribute("data-label", prev);
  btn.textContent = ok ? "¡Copiado!" : "No se pudo copiar";
  btn.classList.toggle("is-done", ok);
  setTimeout(() => { btn.textContent = prev; btn.classList.remove("is-done"); }, 1800);
}

function tpInviteLink(code) {
  return `${window.location.origin}${window.location.pathname}?unirse=${encodeURIComponent(code)}`;
}

/* ------------------------------ Vistas ------------------------------------ */
async function renderTeacherView(path) {
  const token = ++teacherRenderToken;
  const parts = String(path || "").split("/").filter(Boolean);
  const code = parts[0] ? decodeURIComponent(parts[0]).toUpperCase() : "";
  const studentId = parts[1] ? decodeURIComponent(parts[1]) : "";
  const stale = () => token !== teacherRenderToken || currentMode !== "teacher";

  mainContainer.innerHTML = tpLoading(code ? "Tu curso" : "Mis cursos");
  // cloud.js se carga justo después de main.js: se espera a que exista.
  for (let i = 0; i < 100 && !window.JitakuCloud; i++) await new Promise(res => setTimeout(res, 20));
  if (stale()) return;
  const cloud = window.JitakuCloud;
  if (!cloud || !cloud.enabled) {
    mainContainer.innerHTML = tpMessage("Panel del profesor", "<p>El panel necesita las cuentas de Jitaku, que no están activadas en esta página.</p>");
    return;
  }
  await cloud.whenProfile();
  if (stale()) return;
  if (!tpDb()) {
    mainContainer.innerHTML = tpMessage("Sin conexión", "<p>No se pudo conectar con Jitaku. Revisa tu internet e inténtalo de nuevo.</p>",
      '<button type="button" class="action-btn is-accent" data-tp-retry>Reintentar</button>');
    tpBindRetry(path);
    return;
  }
  if (!cloud.getUser()) {
    mainContainer.innerHTML = tpMessage("Panel del profesor", "<p>Inicia sesión con tu cuenta de profesor para ver tus cursos.</p>",
      '<button type="button" class="action-btn is-accent" data-tp-login>Iniciar sesión</button>');
    mainContainer.querySelector("[data-tp-login]").addEventListener("click", () => cloud.openModal("Inicia sesión con tu cuenta de profesor."));
    return;
  }
  if (!cloud.isTeacher()) {
    mainContainer.innerHTML = tpMessage("Panel del profesor", `
      <p>Esta sección es para profesores. Tu cuenta es de estudiante.</p>
      <p>Si haces clases y quieres seguir a tu curso en Jitaku, pide una cuenta de profesor: la revisamos y te avisamos.</p>`,
      '<a class="action-btn is-accent" href="#/soy-profe" data-route="">Pedir cuenta de profesor</a><a class="action-btn" href="#/prueba" data-route="">Volver a practicar</a>');
    return;
  }

  try {
    if (!code) await tpRenderCourses(stale);
    else if (!studentId) await tpRenderCourse(code, stale);
    else if (typeof AULA_SECTIONS !== "undefined" && AULA_SECTIONS.includes(parts[1])) await aulaRenderTeacherSection(code, parts[1], stale);
    else await tpRenderStudent(code, studentId, stale);
  } catch (err) {
    if (stale()) return;
    mainContainer.innerHTML = tpMessage("No se pudieron cargar los datos", `<p>${escapeHtml(err.message || "Inténtalo de nuevo.")}</p>`,
      '<button type="button" class="action-btn is-accent" data-tp-retry>Reintentar</button>');
    tpBindRetry(path);
  }
  updateReadingProgress();
}

function tpBindRetry(path) {
  const btn = mainContainer.querySelector("[data-tp-retry]");
  if (btn) btn.addEventListener("click", () => renderTeacherView(path));
}

// ---- Mis cursos -------------------------------------------------------------
async function tpRenderCourses(stale) {
  const [courses, students] = await Promise.all([tpRpc("teacher_courses"), tpRpc("teacher_students", { p_code: null })]);
  if (stale()) return;
  const progress = await tpLoadProgress(students.map(s => s.student_id));
  if (stale()) return;
  const rows = students.map(s => summarizeStudent(s, progress[s.student_id]));

  const cards = courses.map((c, i) => {
    const agg = courseAggregate(rows.filter(r => r.course === c.code));
    return `
      <a class="tp-course-card reveal${c.active ? "" : " is-off"}" style="--i:${i + 1}" href="#/profe/${encodeURIComponent(c.code)}" data-route="">
        <span class="tp-course-top">
          <strong>${escapeHtml(c.label || "Curso sin nombre")}</strong>
          ${c.active ? "" : '<span class="tp-badge">Cerrado</span>'}
        </span>
        ${c.school_id
          ? `<span class="tp-code is-school">${escapeHtml(c.school_name || "Colegio")}${c.subject ? ` · ${escapeHtml(c.subject)}` : ""}</span>`
          : `<span class="tp-code">${escapeHtml(c.code)}</span>`}
        <span class="tp-course-stats">
          <span><strong>${agg.total}</strong> alumno${agg.total === 1 ? "" : "s"}</span>
          <span><strong>${agg.activeWeek}</strong> activos esta semana</span>
          <span>${agg.avgLevel === null ? "Sin nivel aún" : `${rankSealHtml(agg.avgLevel, "is-small")} ${escapeHtml(rankFor(agg.avgLevel).name)} · ${agg.avgLevel}`}</span>
        </span>
        ${agg.attention.length ? `<span class="tp-course-alert">${agg.attention.length} necesita${agg.attention.length === 1 ? "" : "n"} atención</span>` : ""}
        ${ARROW}
      </a>`;
  }).join("");

  const totalStudents = students.length;
  mainContainer.innerHTML = tpShell(
    viewHeadHtml({
      kicker: "Profesor",
      title: "Mis cursos",
      lede: `${courses.length} curso${courses.length === 1 ? "" : "s"} · ${totalStudents} alumno${totalStudents === 1 ? "" : "s"} · datos de ${escapeHtml(EXAM.shortName || EXAM.name)}`,
      extra: tpExamSwitcher("")
    }),
    `
    ${typeof schoolAdminCardsHtml === "function" ? schoolAdminCardsHtml() : ""}
    ${courses.length ? `<div class="tp-course-grid">${cards}</div>` : `
      <div class="tp-empty">
        <h3>Crea tu primer curso</h3>
        <p>Cada curso tiene un código. Tus alumnos lo ingresan en «Mi cuenta» y aparecen aquí con su nivel, sus ensayos y sus errores.</p>
      </div>`}
    <form class="tp-create" id="tp-create" novalidate>
      <label for="tp-create-name">Nuevo curso</label>
      <div class="tp-create-row">
        <input id="tp-create-name" name="label" maxlength="60" placeholder="Ej: 4°A 2027 o Preu sábados" autocomplete="off" required>
        <button type="submit" class="action-btn is-accent">Crear curso</button>
      </div>
      <p class="form-message" id="tp-create-msg" role="status" aria-live="polite"></p>
    </form>`);

  const form = document.getElementById("tp-create");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("tp-create-msg");
    const label = form.label.value.trim();
    if (!label) { msg.textContent = "Escribe un nombre para el curso."; form.label.focus(); return; }
    const btn = form.querySelector("button");
    btn.disabled = true;
    msg.textContent = "Creando curso…";
    try {
      const newCode = await tpRpc("teacher_create_course", { p_label: label });
      selectTab("teacher", encodeURIComponent(newCode));
    } catch (err) {
      msg.textContent = err.message;
      btn.disabled = false;
    }
  });
}

// ---- Un curso -----------------------------------------------------------------
const tpCourseState = { sort: "name", onlyAttention: false };

async function tpRenderCourse(code, stale) {
  const [courses, students] = await Promise.all([tpRpc("teacher_courses"), tpRpc("teacher_students", { p_code: code })]);
  if (stale()) return;
  const course = courses.find(c => c.code === code);
  if (!course) {
    mainContainer.innerHTML = tpMessage("Curso no encontrado", "<p>Este curso no existe o no es tuyo.</p>",
      '<a class="action-btn" href="#/profe" data-route="">Ver mis cursos</a>');
    return;
  }
  const progress = await tpLoadProgress(students.map(s => s.student_id));
  if (stale()) return;
  const rows = students.map(s => summarizeStudent(s, progress[s.student_id]));
  const agg = courseAggregate(rows);
  // Tareas del curso (si el servidor aún no tiene la función, la sección no aparece).
  let tasks = null;
  let taskHist = {};
  if (typeof tpAssignmentsHtml === "function") {
    try {
      tasks = await tpRpc("teacher_assignments", { p_code: code });
      taskHist = await tpLoadAssignmentHistories(students.map(s => s.student_id), tasks, progress);
    } catch (_) { tasks = null; }
    if (stale()) return;
  }
  const label = course.label || "Curso sin nombre";

  const invite = course.school_id ? `
    <div class="tp-invite is-school">
      <div>
        <span class="kpi-label">Curso de ${escapeHtml(course.school_name || "tu colegio")}</span>
        <strong class="tp-invite-code">${escapeHtml(course.subject || "Profesor del curso")}</strong>
        <span class="kpi-note">Los alumnos los agrega el colegio con su correo. Si falta alguien, avísale a la administración.</span>
      </div>
      <div class="tp-invite-actions">
        ${rows.length ? '<button type="button" class="action-btn" id="tp-csv">Descargar planilla</button>' : ""}
      </div>
    </div>` : `
    <div class="tp-invite">
      <div>
        <span class="kpi-label">Código del curso</span>
        <strong class="tp-invite-code">${escapeHtml(course.code)}</strong>
        <span class="kpi-note">${course.active ? "Tus alumnos lo ingresan en «Mi cuenta» → «Unirme a un curso», o abren el enlace de invitación." : "Curso cerrado: nadie nuevo puede unirse. Puedes reabrirlo en «Opciones del curso»."}</span>
      </div>
      <div class="tp-invite-actions">
        <button type="button" class="action-btn" data-copy="${escapeHtml(course.code)}">Copiar código</button>
        <button type="button" class="action-btn" data-copy="${escapeHtml(tpInviteLink(course.code))}">Copiar enlace de invitación</button>
        ${rows.length ? '<button type="button" class="action-btn" id="tp-csv">Descargar planilla</button>' : ""}
      </div>
    </div>`;

  let body = "";
  if (!rows.length) {
    body = `
      <div class="tp-empty">
        <h3>Todavía no hay alumnos</h3>
        ${course.school_id ? `<p>Los alumnos aparecen aquí cuando entran a Jitaku con el correo que cargó el colegio.</p>` : `<ol class="tp-steps">
          <li>Comparte el código <strong>${escapeHtml(course.code)}</strong> o el enlace de invitación con tu curso.</li>
          <li>Cada alumno inicia sesión en Jitaku y se une con su nombre.</li>
          <li>Aquí verás su nivel, sus ensayos y los errores más comunes del curso.</li>
        </ol>`}
      </div>`;
  } else {
    const attention = agg.attention.slice(0, 8).map(r => `
      <li><a href="#/profe/${encodeURIComponent(code)}/${encodeURIComponent(r.id)}" data-route=""><strong>${escapeHtml(r.name)}</strong><span class="tp-chips">${tpAlertChips(r.alerts)}</span></a></li>`).join("");
    const common = agg.common.map(s => {
      const topic = TOPICS[s.topicIdx];
      const chapter = typeof bookChapterForTopic === "function" ? bookChapterForTopic(topic.key) : null;
      const pct = Math.round(s.rate * 100);
      return `
        <li>
          <div class="tp-common-head">
            <strong>${escapeHtml(s.skill)}</strong>
            <span>${pct} % de error</span>
          </div>
          <div class="meter" role="img" aria-label="${pct} por ciento de respuestas con error"><span style="width:${pct}%"></span></div>
          <div class="tp-common-foot">
            <span>${escapeHtml(topic.name)} · ${s.wrong} de ${s.seen} respuestas con error · ${s.students} alumno${s.students === 1 ? "" : "s"}</span>
            ${chapter ? `<a href="#/libro/${chapter.units[0].sections[0].id}" data-route="">Ver teoría</a>` : ""}
          </div>
        </li>`;
    }).join("");
    body = `
      ${agg.attention.length ? `
      <section class="file-folder tp-attention">
        <h3 class="file-heading"><span>Necesitan atención</span><span>${agg.attention.length} alumno${agg.attention.length === 1 ? "" : "s"}</span></h3>
        <ul class="tp-attention-list">${attention}</ul>
      </section>` : ""}

      <section class="file-folder">
        <h3 class="file-heading"><span>Alumnos</span><span>${rows.length}</span></h3>
        <div class="tp-table-tools">
          <label>Ordenar por
            <select id="tp-sort">
              ${[["name", "Nombre"], ["level", "Nivel"], ["sim", "Último ensayo"], ["accuracy", "Aciertos"], ["active", "Última actividad"], ["streak", "Racha"]]
                .map(([v, t]) => `<option value="${v}"${tpCourseState.sort === v ? " selected" : ""}>${t}</option>`).join("")}
            </select>
          </label>
          <label class="tp-check"><input type="checkbox" id="tp-only-attention"${tpCourseState.onlyAttention ? " checked" : ""}> Solo los que necesitan atención</label>
        </div>
        <div id="tp-table-wrap"></div>
      </section>

      <section class="file-folder">
        <h3 class="file-heading"><span>Errores comunes del curso</span><span>Para repasar</span></h3>
        ${common ? `<ul class="tp-common">${common}</ul>` : '<p class="empty-stat">Aún no hay suficientes respuestas para detectar errores comunes. Aparecen cuando el curso practica más.</p>'}
      </section>`;
  }

  mainContainer.innerHTML = tpShell(
    viewHeadHtml({
      back: "#/profe",
      backLabel: "Mis cursos",
      kicker: course.school_id ? escapeHtml(`${course.school_name || "Colegio"}${course.subject ? " · " + course.subject : ""}`) : `Curso${course.active ? "" : " cerrado"}`,
      title: label,
      lede: `${rows.length} alumno${rows.length === 1 ? "" : "s"} · datos de ${escapeHtml(EXAM.shortName || EXAM.name)}`,
      extra: (typeof aulaTabsHtml === "function" ? aulaTabsHtml(code, "") : "") + tpExamSwitcher("/" + encodeURIComponent(code))
    }),
    `
    ${rows.length ? `<div class="kpi-grid">
      ${tpKpi("Alumnos", String(agg.total), `${agg.activeWeek} activo${agg.activeWeek === 1 ? "" : "s"} esta semana`)}
      ${tpKpi("Nivel promedio", agg.avgLevel === null ? "—" : String(agg.avgLevel), agg.avgLevel === null ? "Aún sin práctica" : escapeHtml(rankFor(agg.avgLevel).name))}
      ${tpKpi("Ensayo promedio", agg.avgSim === null ? "—" : `~${agg.avgSim}`, "Último ensayo de cada alumno")}
      ${tpKpi("Necesitan atención", String(agg.attention.length), "Inactivos o con un eje bajo")}
    </div>` : ""}
    ${invite}
    ${typeof tpAssignmentsHtml === "function" ? tpAssignmentsHtml(tasks, rows, taskHist) : ""}
    ${body}
    ${course.school_id ? "" : `<details class="tools-drawer tp-options">
      <summary><span>Opciones del curso</span><span class="tools-drawer-hint">Nombre y acceso</span></summary>
      <form class="tools-drawer-body tp-options-form" id="tp-options" novalidate>
        <label for="tp-label">Nombre del curso</label>
        <input id="tp-label" name="label" maxlength="60" value="${escapeHtml(course.label || "")}" required>
        <label class="tp-check"><input type="checkbox" name="active"${course.active ? " checked" : ""}> Curso abierto (permite que se unan alumnos nuevos)</label>
        <div class="stats-actions"><button type="submit" class="action-btn is-accent">Guardar cambios</button></div>
        <p class="form-message" id="tp-options-msg" role="status" aria-live="polite"></p>
      </form>
    </details>`}`);

  const renderTable = () => {
    const wrap = document.getElementById("tp-table-wrap");
    if (!wrap) return;
    const list = rows.filter(r => !tpCourseState.onlyAttention || r.alerts.length).slice();
    const by = {
      name: (a, b) => a.name.localeCompare(b.name, "es"),
      level: (a, b) => (b.overall ? b.overall.r : -1) - (a.overall ? a.overall.r : -1),
      sim: (a, b) => (b.estimate === null ? -1 : b.estimate) - (a.estimate === null ? -1 : a.estimate),
      accuracy: (a, b) => (b.accuracy === null ? -1 : b.accuracy) - (a.accuracy === null ? -1 : a.accuracy),
      active: (a, b) => b.lastActive - a.lastActive,
      streak: (a, b) => (b.streak ? b.streak.current : -1) - (a.streak ? a.streak.current : -1)
    }[tpCourseState.sort];
    list.sort(by);
    wrap.innerHTML = list.length ? `
      <table class="tp-table">
        <thead><tr>
          <th scope="col">Alumno</th><th scope="col">Nivel general</th>
          ${TOPICS.map(t => `<th scope="col" class="tp-col-topic" title="${escapeHtml(t.name)}">${escapeHtml(t.name.split(/\s+/)[0])}</th>`).join("")}
          <th scope="col">Último ensayo</th><th scope="col">Aciertos</th><th scope="col">Última actividad</th><th scope="col">Racha</th>
        </tr></thead>
        <tbody>${list.map(r => `
          <tr data-href="#/profe/${encodeURIComponent(code)}/${encodeURIComponent(r.id)}">
            <th scope="row" data-label="Alumno"><a href="#/profe/${encodeURIComponent(code)}/${encodeURIComponent(r.id)}" data-route="">${escapeHtml(r.name)}</a>${r.alerts.length ? `<span class="tp-chips">${tpAlertChips(r.alerts)}</span>` : ""}</th>
            <td data-label="Nivel general">${tpLevelCell(r.overall)}</td>
            ${r.topics.map(t => `<td class="tp-col-topic" data-label="${escapeHtml(t.name.split(/\s+/)[0])}" title="${escapeHtml(t.name)}">${t.level ? `<span class="tp-num">${t.level.r}${t.level.n < LEVEL_PROVISIONAL ? "?" : ""}</span>` : '<span class="tp-muted">—</span>'}</td>`).join("")}
            <td data-label="Último ensayo">${r.estimate === null ? '<span class="tp-muted">Sin ensayos</span>' : `<span class="tp-num">~${r.estimate}</span>`}</td>
            <td data-label="Aciertos">${r.accuracy === null ? '<span class="tp-muted">—</span>' : `<span class="tp-num">${r.accuracy} %</span>`}</td>
            <td data-label="Última actividad">${escapeHtml(tpRelative(r.lastActive))}</td>
            <td data-label="Racha">${tpStreakCell(r.streak)}</td>
          </tr>`).join("")}
        </tbody>
      </table>` : '<p class="empty-stat">Nadie necesita atención por ahora. ¡Buen trabajo!</p>';
  };
  renderTable();

  const sortSel = document.getElementById("tp-sort");
  if (sortSel) sortSel.addEventListener("change", () => { tpCourseState.sort = sortSel.value; renderTable(); });
  const onlyAtt = document.getElementById("tp-only-attention");
  if (onlyAtt) onlyAtt.addEventListener("change", () => { tpCourseState.onlyAttention = onlyAtt.checked; renderTable(); });

  mainContainer.onclick = e => {
    const copy = e.target.closest("[data-copy]");
    if (copy) { tpCopy(copy, copy.getAttribute("data-copy")); return; }
    if (e.target.closest("#tp-csv")) { tpDownloadCsv(course, rows); return; }
    const row = e.target.closest("tr[data-href]");
    if (row && !e.target.closest("a")) {
      const r = parseRoute(row.getAttribute("data-href"));
      if (r) selectTab(r.mode, r.idx);
    }
  };

  if (typeof tpBindAssignments === "function") tpBindAssignments(code, () => renderTeacherView(encodeURIComponent(code)));

  const opts = document.getElementById("tp-options");
  if (opts) opts.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("tp-options-msg");
    msg.textContent = "Guardando…";
    try {
      await tpRpc("teacher_update_course", { p_code: code, p_label: opts.label.value, p_active: opts.active.checked });
      renderTeacherView(encodeURIComponent(code));
    } catch (err) {
      msg.textContent = err.message;
    }
  });
}

function tpDownloadCsv(course, rows) {
  const cell = v => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ["Alumno", "Nivel general", "Rango"]
    .concat(TOPICS.map(t => `Nivel ${t.name}`))
    .concat(["Último ensayo (pts)", "Mejor ensayo (pts)", "Ensayos", "Aciertos (%)", "Preguntas esta semana", "Última actividad", "Racha (días)", "Mejor racha (días)", "En el curso desde", "Alertas"]);
  const lines = [head].concat(rows.map(r => [
    r.name,
    r.overall ? r.overall.r : "",
    r.overall ? rankFor(r.overall.r).name : "",
    ...r.topics.map(t => (t.level ? t.level.r : "")),
    r.estimate === null ? "" : r.estimate,
    r.best === null ? "" : r.best,
    r.sims.length,
    r.accuracy === null ? "" : r.accuracy,
    r.weekQuestions,
    r.lastActive ? new Date(r.lastActive).toLocaleDateString("es-CL") : "Nunca",
    r.streak ? r.streak.current : 0,
    r.streak ? r.streak.best : 0,
    r.joinedAt ? new Date(r.joinedAt).toLocaleDateString("es-CL") : "",
    r.alerts.map(a => a.text).join(", ")
  ]));
  // Punto y coma y BOM: así Excel en español lo abre bien, con tildes.
  const csv = "﻿" + lines.map(l => l.map(cell).join(";")).join("\r\n");
  const safe = String(course.label || course.code).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 _.-]+/g, "").trim().replace(/\s+/g, "-") || course.code;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `Jitaku-${safe}-${(EXAM.code || EXAM.key).toString().replace(/[^A-Za-z0-9]/g, "")}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

// ---- Ficha del alumno ----------------------------------------------------------
async function tpRenderStudent(code, studentId, stale) {
  const [courses, students] = await Promise.all([tpRpc("teacher_courses"), tpRpc("teacher_students", { p_code: code })]);
  if (stale()) return;
  const course = courses.find(c => c.code === code);
  const stu = students.find(s => s.student_id === studentId);
  const backPath = `#/profe/${encodeURIComponent(code)}`;
  if (!course || !stu) {
    mainContainer.innerHTML = tpMessage("Alumno no encontrado", "<p>Este alumno ya no está en el curso.</p>",
      `<a class="action-btn" href="${backPath}" data-route="">Volver al curso</a>`);
    return;
  }
  const progress = await tpLoadProgress([studentId]);
  if (stale()) return;
  const r = summarizeStudent(stu, progress[studentId]);

  const levelCards = r.topics.map(t => {
    const rk = t.level ? rankFor(t.level.r) : null;
    return `
      <div class="level-card is-static" style="--axis:${t.color}">
        ${rankSealHtml(t.level ? t.level.r : LEVEL_START)}
        <span class="level-card-body">
          <span class="level-card-topic">${escapeHtml(t.name)}</span>
          <strong>${t.level ? `${escapeHtml(rk.name)} · ${t.level.r}${t.level.n < LEVEL_PROVISIONAL ? "?" : ""}` : "Sin nivel aún"}</strong>
          <span class="level-bar"><span style="transform:scaleX(${(t.level ? rk.progress : 0).toFixed(3)})"></span></span>
          <span class="level-card-note">${t.accuracy === null ? "Sin respuestas" : `${t.accuracy} % de aciertos · ${t.attempts} respuestas`}</span>
        </span>
      </div>`;
  }).join("");

  const sims = r.sims.slice(-5).reverse().map((rec, i) => {
    const n = r.sims.length - i;
    return `<li><span>Ensayo ${n} · ${tpDate(rec.date)}</span><strong>~${estimatePaesScore(rec.score, rec.total)} pts · ${rec.score}/${rec.total}</strong></li>`;
  }).join("");

  const weak = r.skills.filter(s => s.seen >= 3 && s.wrong > 0)
    .sort((a, b) => b.wrong / b.seen - a.wrong / a.seen || b.wrong - a.wrong).slice(0, 6)
    .map(s => `<li><div><strong>${escapeHtml(s.skill)}</strong><span>${escapeHtml(TOPICS[s.topicIdx].name)} · ${s.wrong} de ${s.seen} con error</span></div></li>`).join("");

  const recent = r.sessions.slice(0, 8).map(s =>
    `<li><span>${escapeHtml(s.label)} · ${s.date ? new Date(s.date).toLocaleDateString("es-CL") : "—"}</span><strong>${s.score}/${s.total}</strong></li>`).join("");

  mainContainer.innerHTML = tpShell(
    viewHeadHtml({
      back: backPath,
      backLabel: course.label || course.code,
      kicker: "Alumno",
      title: r.name,
      lede: `En el curso desde ${tpDate(r.joinedAt)} · última actividad: ${escapeHtml(tpRelative(r.lastActive).toLowerCase())}${r.streak && r.streak.current ? ` · racha de ${r.streak.current} ${r.streak.current === 1 ? "día" : "días"}` : ""}`,
      extra: `${r.alerts.length ? `<div class="tp-chips is-head">${tpAlertChips(r.alerts)}</div>` : ""}${tpExamSwitcher(`/${encodeURIComponent(code)}/${encodeURIComponent(studentId)}`)}`
    }),
    `
    <div class="kpi-grid">
      ${tpKpi("Nivel general", r.overall ? String(r.overall.r) : "—", r.overall ? escapeHtml(rankFor(r.overall.r).name) : "Aún sin práctica")}
      ${tpKpi("Último ensayo", r.estimate === null ? "—" : `~${r.estimate}`, r.best === null ? "Sin ensayos" : `Mejor ~${r.best} · ${r.sims.length} ensayo${r.sims.length === 1 ? "" : "s"}`)}
      ${tpKpi("Aciertos", r.accuracy === null ? "—" : `${r.accuracy} %`, `${r.attempts} respuestas en total`)}
      ${tpKpi("Esta semana", String(r.weekQuestions), "Preguntas respondidas")}
    </div>

    <section class="file-folder">
      <h3 class="file-heading"><span>Nivel por eje</span><span>${escapeHtml(EXAM.shortName || EXAM.name)}</span></h3>
      <div class="level-grid">${levelCards}</div>
    </section>

    <section class="stats-panel progress-panel">
      <div>
        <h3>Ensayos</h3>
        ${sims ? `<ul class="attempt-list">${sims}</ul>${buildTrendChartSvg(r.sims)}` : '<p class="empty-stat">Todavía no rinde un ensayo completo.</p>'}
      </div>
      <div>
        <h3>Para reforzar</h3>
        ${weak ? `<ul class="weak-list">${weak}</ul>` : '<p class="empty-stat">Sin habilidades con errores repetidos por ahora.</p>'}
      </div>
    </section>

    <section class="file-folder">
      <h3 class="file-heading"><span>Actividad reciente</span><span>Prácticas y ensayos</span></h3>
      ${recent ? `<ul class="attempt-list">${recent}</ul>` : '<p class="empty-stat">Sin actividad registrada en esta prueba.</p>'}
    </section>

    ${course.school_id ? "" : `
    <div class="tp-danger">
      <p>Si quitas a ${escapeHtml(r.name)} del curso, dejarás de ver su progreso. Su cuenta y su avance no se borran.</p>
      <button type="button" class="action-btn" id="tp-remove">Quitar del curso</button>
      <p class="form-message" id="tp-remove-msg" role="status" aria-live="polite"></p>
    </div>`}`);

  let armed = false;
  const removeBtn = document.getElementById("tp-remove");
  if (removeBtn) removeBtn.addEventListener("click", async () => {
    if (!armed) {
      armed = true;
      removeBtn.textContent = "Confirmar: quitar del curso";
      removeBtn.classList.add("is-danger");
      return;
    }
    removeBtn.disabled = true;
    try {
      await tpRpc("teacher_remove_student", { p_student: studentId });
      selectTab("teacher", encodeURIComponent(code));
    } catch (err) {
      document.getElementById("tp-remove-msg").textContent = err.message;
      removeBtn.disabled = false;
    }
  });
}

// Tarjeta de acceso al panel en la portada de la prueba (solo profesores).
function teacherEntryCardHtml(i) {
  if (!window.JitakuCloud || !window.JitakuCloud.isTeacher || !window.JitakuCloud.isTeacher()) return "";
  return `
    <a class="mode-card is-teacher reveal" style="--i:${i}" href="#/profe" data-route="">
      <span class="mode-card-kicker">Profesor</span>
      <strong>Mi aula</strong>
      <span>Volver a tus cursos, notas y material</span>
      ${ARROW}
    </a>`;
}

window.addEventListener("jitaku:profile", () => {
  if (typeof currentMode === "undefined") return;
  if (currentMode === "exam") renderExamView();
  else if (currentMode === "teacher") {
    const r = parseRoute(window.location.hash);
    if (r && r.mode === "teacher") renderTeacherView(r.idx);
  }
});
