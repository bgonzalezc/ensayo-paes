"use strict";

/* ============================================================================
   TAREAS DEL PROFESOR
   El profesor asigna al curso una práctica de un eje, un repaso de errores o
   un ensayo completo con fecha límite (supabase/schema.sql, sección 11).
   La tarea cuenta como hecha cuando hay una práctica de ese eje (o un ensayo)
   terminada después de que se asignó; si fue después de la fecha límite,
   queda «atrasada». No se guarda nada aparte: se lee del historial.
   ============================================================================ */

const ASSIGN_CACHE_KEY = "jitaku-tareas";

function assignExam(key) {
  return (typeof PAES_EXAMS !== "undefined" && PAES_EXAMS[key]) || null;
}

function assignTopicName(a) {
  const exam = assignExam(a.exam_key);
  const t = exam && (exam.topics || []).find(x => x.key === a.topic_key);
  return t ? t.name : a.topic_key || "";
}

function assignTitle(a) {
  if (a.kind === "sim") return "Ensayo completo";
  if (a.kind === "review") return `Repaso de errores: ${assignTopicName(a)}`;
  return `Práctica de ${assignTopicName(a)}`;
}

function assignExamName(a) {
  const exam = assignExam(a.exam_key);
  return exam ? String(exam.shortName || exam.name).split(" · ")[0] : a.exam_key.toUpperCase();
}

// ¿La hizo? history es el objeto history de esa prueba (de appStore o del progreso en la nube).
function assignmentStatus(a, history) {
  const since = Date.parse(a.created_at);
  const due = Date.parse(a.due_at);
  const bucket = a.kind === "sim" ? "simulation" : a.topic_key;
  const recs = ((history && history[bucket]) || []).filter(r => r && Date.parse(r.date) >= since - 60000);
  if (!recs.length) return { done: false, late: Date.now() > due };
  const first = recs.map(r => Date.parse(r.date)).sort((x, y) => x - y)[0];
  return { done: true, late: first > due, at: first };
}

function assignDueText(iso) {
  const due = new Date(iso);
  const day = d => { const x = new Date(d); x.setHours(0, 0, 0, 0); return x.getTime(); };
  const diff = Math.round((day(due) - day(Date.now())) / 864e5);
  const time = due.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
  if (diff === 0) return due < Date.now() ? `venció hoy a las ${time}` : `vence hoy a las ${time}`;
  if (diff === 1) return "vence mañana";
  if (diff === -1) return "venció ayer";
  if (diff < 0) return `venció hace ${-diff} días`;
  if (diff < 7) return `vence el ${due.toLocaleDateString("es-CL", { weekday: "long" })}`;
  return `vence el ${due.toLocaleDateString("es-CL", { weekday: "short", day: "numeric", month: "short" }).replace(".", "")}`;
}

/* ------------------------------ Estudiante -------------------------------------- */
function myAssignments() {
  try {
    const raw = JSON.parse(window.localStorage.getItem(ASSIGN_CACHE_KEY) || "null");
    const cloud = window.JitakuCloud;
    const user = cloud && typeof cloud.getUser === "function" ? cloud.getUser() : null;
    // Solo con sesión iniciada y de la misma cuenta que las descargó.
    if (!raw || !Array.isArray(raw.list) || !user || raw.userId !== user.id) return [];
    return raw.list;
  } catch (_) {
    return [];
  }
}

function saveMyAssignments(userId, list) {
  try {
    if (!list) window.localStorage.removeItem(ASSIGN_CACHE_KEY);
    else window.localStorage.setItem(ASSIGN_CACHE_KEY, JSON.stringify({ userId, list, at: Date.now() }));
  } catch (_) {}
  window.dispatchEvent(new CustomEvent("jitaku:assignments"));
}

function historyForExam(key) {
  if (key === EXAM.key) return appStore.history;
  const exam = assignExam(key);
  if (!exam) return {};
  try {
    const raw = JSON.parse(window.localStorage.getItem(typeof streakStoreKey === "function" ? streakStoreKey(exam) : `paes-${key}-stats-v2`) || "null");
    return (raw && raw.history) || {};
  } catch (_) {
    return {};
  }
}

function assignmentsCardHtml() {
  const list = myAssignments();
  if (!list.length) return "";
  const withStatus = list.map(a => Object.assign({}, a, { st: assignmentStatus(a, historyForExam(a.exam_key)) }));
  const here = withStatus.filter(a => a.exam_key === EXAM.key);
  // Las vencidas hace más de 14 días ya no se muestran.
  const pending = here.filter(a => !a.st.done && Date.parse(a.due_at) > Date.now() - 14 * 864e5).sort((a, b) => a.due_at.localeCompare(b.due_at));
  const doneRecent = here.filter(a => a.st.done && Date.now() - a.st.at < 7 * 864e5);
  const others = {};
  withStatus.filter(a => a.exam_key !== EXAM.key && !a.st.done && Date.parse(a.due_at) > Date.now() - 864e5)
    .forEach(a => { others[a.exam_key] = (others[a.exam_key] || 0) + 1; });
  if (!pending.length && !doneRecent.length && !Object.keys(others).length) return "";
  const rows = pending.map(a => `
    <li class="as-row${a.st.late ? " is-late" : ""}">
      <div>
        <strong>${escapeHtml(assignTitle(a))}</strong>
        <span>${escapeHtml(assignDueText(a.due_at))}${a.note ? ` · ${escapeHtml(a.note)}` : ""}</span>
      </div>
      <button type="button" class="${a.st.late ? "action-btn" : "submit-button"} as-go" data-assignment="${escapeHtml(a.id)}">${a.st.late ? "Hacerla igual" : "Empezar"}</button>
    </li>`).join("");
  const done = doneRecent.map(a => `<li class="as-row is-done"><div><strong>${escapeHtml(assignTitle(a))}</strong><span>${a.st.late ? "Entregada atrasada" : "Hecha"} · ${escapeHtml(new Date(a.st.at).toLocaleDateString("es-CL", { weekday: "short", day: "numeric", month: "short" }))}</span></div><span class="plan-check" aria-label="Hecha">✓</span></li>`).join("");
  const otherLinks = Object.entries(others).map(([k, n]) => `<a class="chip-link" href="?prueba=${encodeURIComponent(k)}#/prueba">${n} en ${escapeHtml(assignExamName({ exam_key: k }))}</a>`).join("");
  return `
    <section class="as-card reveal" style="--i:0" aria-labelledby="as-title">
      <span class="today-kicker" id="as-title">Tareas de tu profesor</span>
      ${pending.length ? `<ul class="as-list">${rows}</ul>` : '<p class="as-empty">No tienes tareas pendientes en esta prueba.</p>'}
      ${done ? `<ul class="as-list is-done">${done}</ul>` : ""}
      ${otherLinks ? `<p class="as-others">También tienes tareas: ${otherLinks}</p>` : ""}
    </section>`;
}

function startAssignment(id) {
  const a = myAssignments().find(x => x.id === id);
  if (!a) return;
  if (a.exam_key !== EXAM.key) { window.location.href = `?prueba=${encodeURIComponent(a.exam_key)}#/prueba`; return; }
  const topicIdx = TOPICS.findIndex(t => t.key === a.topic_key);
  if (a.kind !== "sim" && topicIdx < 0) return;
  if (typeof startPlanTask === "function") startPlanTask({ type: a.kind, topicIdx });
}

document.addEventListener("click", e => {
  const btn = e.target.closest("[data-assignment]");
  if (btn) startAssignment(btn.getAttribute("data-assignment"));
});

window.addEventListener("jitaku:assignments", () => {
  if (typeof currentMode !== "undefined" && currentMode === "exam") renderExamView();
});

/* ------------------------------ Profesor ---------------------------------------- */
function tpAssignFormHtml() {
  const exams = Object.values(PAES_EXAMS).filter(e => e.ready);
  const due = new Date(Date.now() + 7 * 864e5);
  const dueIso = `${due.getFullYear()}-${String(due.getMonth() + 1).padStart(2, "0")}-${String(due.getDate()).padStart(2, "0")}`;
  const today = new Date();
  const minIso = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, "0")}-${String(today.getDate()).padStart(2, "0")}`;
  return `
    <details class="tools-drawer tp-task-new">
      <summary><span>Nueva tarea</span><span class="tools-drawer-hint">Práctica, repaso o ensayo</span></summary>
      <form class="tools-drawer-body tp-task-form" id="tp-task-form" novalidate>
        <fieldset>
          <legend>¿Qué tienen que hacer?</legend>
          <label class="tp-check"><input type="radio" name="kind" value="practice" checked> Práctica de un eje (20 preguntas)</label>
          <label class="tp-check"><input type="radio" name="kind" value="review"> Repaso de sus errores en un eje</label>
          <label class="tp-check"><input type="radio" name="kind" value="sim"> Ensayo completo con cronómetro</label>
        </fieldset>
        <div class="tp-task-grid">
          <label>Prueba
            <select name="exam">${exams.map(e => `<option value="${e.key}"${e.key === EXAM.key ? " selected" : ""}>${escapeHtml(e.shortName || e.name)}</option>`).join("")}</select>
          </label>
          <label class="tp-task-topic">Eje
            <select name="topic"></select>
          </label>
          <label>Fecha límite
            <input type="date" name="due" value="${dueIso}" min="${minIso}" required>
          </label>
        </div>
        <label>Indicación para el curso <span class="plan-optional">(opcional)</span>
          <input name="note" maxlength="200" placeholder="Ej.: para preparar la prueba del viernes">
        </label>
        <p class="plan-hint">La tarea vence a las 23:59 de ese día. Cuenta como hecha cuando el alumno termina esa práctica o ese ensayo después de que la asignaste.</p>
        <p class="form-message" id="tp-task-msg" role="status" aria-live="polite"></p>
        <div class="stats-actions"><button type="submit" class="action-btn is-accent">Asignar al curso</button></div>
      </form>
    </details>`;
}

// rows: alumnos del curso (summarizeStudent); histories: { [uid]: { [exam]: history } }
function tpAssignmentsHtml(list, rows, histories) {
  if (!list) return "";
  // Primero las vigentes (la más próxima arriba), después las vencidas (la más reciente arriba).
  const now = Date.now();
  const sorted = list.slice().sort((a, b) => {
    const pa = Date.parse(a.due_at) < now, pb = Date.parse(b.due_at) < now;
    if (pa !== pb) return pa ? 1 : -1;
    return pa ? b.due_at.localeCompare(a.due_at) : a.due_at.localeCompare(b.due_at);
  });
  const items = sorted.map(a => {
    const st = rows.map(r => ({ r, s: assignmentStatus(a, (histories[r.id] || {})[a.exam_key]) }));
    const done = st.filter(x => x.s.done);
    const lateDone = done.filter(x => x.s.late).length;
    const pendingNames = st.filter(x => !x.s.done).map(x => x.r.name);
    const pct = rows.length ? Math.round((done.length / rows.length) * 100) : 0;
    const overdue = Date.parse(a.due_at) < Date.now();
    return `
      <li class="tp-task${overdue ? " is-past" : ""}">
        <div class="tp-task-head">
          <div>
            <span class="tp-task-title"><strong>${escapeHtml(assignTitle(a))}</strong><span class="tp-task-exam">${escapeHtml(assignExamName(a))}</span></span>
            <span class="tp-task-meta">${escapeHtml(assignDueText(a.due_at))}${a.note ? ` · ${escapeHtml(a.note)}` : ""}</span>
          </div>
          <button type="button" class="link-btn tp-task-del" data-del-task="${escapeHtml(a.id)}">Borrar</button>
        </div>
        <div class="meter" role="img" aria-label="${done.length} de ${rows.length} alumnos la hicieron"><span style="width:${pct}%"></span></div>
        <p class="tp-task-count"><strong>${done.length} de ${rows.length}</strong> la hicieron${lateDone ? ` (${lateDone} atrasad${lateDone === 1 ? "o" : "os"})` : ""}</p>
        ${pendingNames.length && rows.length ? `<details class="tp-task-missing"><summary>${overdue ? "No la hicieron" : "Les falta"} (${pendingNames.length})</summary><p>${pendingNames.map(escapeHtml).join(", ")}</p></details>` : ""}
      </li>`;
  }).join("");
  const pending = list.filter(a => Date.parse(a.due_at) >= Date.now()).length;
  return `
    <section class="file-folder tp-tasks">
      <h3 class="file-heading"><span>Tareas</span><span>${pending} vigente${pending === 1 ? "" : "s"}</span></h3>
      ${items ? `<ul class="tp-task-list">${items}</ul>` : '<p class="empty-stat">Todavía no asignas tareas. Tus alumnos las ven en la portada de la prueba, con un botón para empezar.</p>'}
      ${tpAssignFormHtml()}
    </section>`;
}

function tpBindAssignments(code, rerender) {
  const form = document.getElementById("tp-task-form");
  if (!form) return;
  const topicSel = form.topic;
  const fillTopics = () => {
    const exam = assignExam(form.exam.value);
    topicSel.innerHTML = ((exam && exam.topics) || []).map(t => `<option value="${t.key}">${escapeHtml(t.name)}</option>`).join("");
  };
  const syncKind = () => {
    const sim = form.querySelector('input[name="kind"]:checked').value === "sim";
    form.querySelector(".tp-task-topic").hidden = sim;
  };
  fillTopics();
  syncKind();
  form.exam.addEventListener("change", fillTopics);
  form.addEventListener("change", e => { if (e.target.name === "kind") syncKind(); });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("tp-task-msg");
    const kind = form.querySelector('input[name="kind"]:checked').value;
    if (!form.due.value) { msg.textContent = "Elige la fecha límite."; return; }
    const [y, m, d] = form.due.value.split("-").map(Number);
    const due = new Date(y, m - 1, d, 23, 59, 0);
    if (due < Date.now()) { msg.textContent = "La fecha límite ya pasó."; return; }
    msg.textContent = "Asignando…";
    try {
      await tpRpc("teacher_create_assignment", {
        p_code: code, p_exam: form.exam.value, p_kind: kind,
        p_topic: kind === "sim" ? null : topicSel.value,
        p_note: form.note.value, p_due: due.toISOString()
      });
      rerender();
    } catch (err) {
      msg.textContent = err.message;
    }
  });
  document.querySelectorAll("[data-del-task]").forEach(btn => {
    let armed = false;
    btn.addEventListener("click", async () => {
      if (!armed) { armed = true; btn.textContent = "¿Borrar? Toca de nuevo"; btn.classList.add("is-danger"); return; }
      btn.disabled = true;
      try {
        await tpRpc("teacher_delete_assignment", { p_id: btn.getAttribute("data-del-task") });
        rerender();
      } catch (err) {
        btn.textContent = err.message;
      }
    });
  });
}

// Historial de cada alumno en las pruebas que usan las tareas.
async function tpLoadAssignmentHistories(ids, list, progress) {
  const out = {};
  ids.forEach(id => { out[id] = {}; if (progress[id] && progress[id].history) out[id][EXAM.key] = progress[id].history; });
  const exams = [...new Set((list || []).map(a => a.exam_key))].filter(k => k !== EXAM.key);
  if (!ids.length || !exams.length) return out;
  try {
    const res = await tpDb().from("progress").select("user_id,exam_key,history:data->history").in("user_id", ids).in("exam_key", exams);
    (res.data || []).forEach(row => { if (out[row.user_id]) out[row.user_id][row.exam_key] = row.history || {}; });
  } catch (_) {}
  return out;
}
