"use strict";

/* ============================================================================
   COLEGIOS
   #/colegio/ID            Avance PAES del colegio: por curso, por eje y quién necesita apoyo
   #/colegio/ID/cursos     Cursos: crear, renombrar, asignar profesores
   #/colegio/ID/personas   Personas: cargar planilla, mover, quitar
   #/colegio/ID/licencia   Cupos y vigencia de la licencia
   En #/admin, el equipo de Jitaku crea colegios y ajusta su licencia.
   Las reglas están en la base de datos (sección 13 de supabase/schema.sql).
   ============================================================================ */

const SCHOOL_TABS = [["", "Avance"], ["cursos", "Cursos"], ["personas", "Personas"], ["licencia", "Licencia"]];
const SCHOOL_ROLE_NAMES = { admin: "Administración", teacher: "Profesor", student: "Alumno" };
const SCHOOL_PAGE = 100;
const SCHOOL_EMAIL_RE = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
const SCHOOL_ROLES = {
  student: ["alumno", "alumna", "estudiante", "student", ""],
  teacher: ["profesor", "profesora", "docente", "teacher"],
  admin: ["administración", "administracion", "administrador", "administradora", "admin", "utp", "dirección", "direccion"]
};
// Orden natural de cursos: «4° b» junto a «4°A», «10» después de «9».
function schoolSortCourses(list) {
  const k = c => String(c.label || "").replace(/\s+/g, "").toLowerCase();
  return list.slice().sort((a, b) => k(a).localeCompare(k(b), "es", { numeric: true }));
}

const schoolState = { role: "", course: "", q: "", shown: SCHOOL_PAGE, preview: null };
let schoolRenderToken = 0;

function schoolRoleKey(raw) {
  const r = String(raw || "").trim().toLowerCase();
  return Object.keys(SCHOOL_ROLES).find(k => SCHOOL_ROLES[k].includes(r)) || null;
}

function schoolDate(iso) {
  if (!iso) return "";
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  return new Date(y, m - 1, d).toLocaleDateString("es-CL", { day: "numeric", month: "long", year: "numeric" });
}

function schoolDaysLeft(iso) {
  if (!iso) return null;
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  const end = new Date(y, m - 1, d, 23, 59, 59);
  return Math.ceil((end - Date.now()) / 864e5);
}

// Cursos que la persona administra (para la tarjeta en «Mis cursos»).
function schoolAdminCardsHtml() {
  const cloud = window.JitakuCloud;
  const list = cloud && cloud.getSchools ? cloud.getSchools().filter(s => s.role === "admin") : [];
  return list.map(s => `
    <a class="tp-school-card" href="#/colegio/${encodeURIComponent(s.school_id)}" data-route="">
      <span class="kpi-label">Administración del colegio</span>
      <strong>${escapeHtml(s.name)}</strong>
      <span>Cursos, profesores, alumnos y licencia</span>
      ${ARROW}
    </a>`).join("");
}

/* ------------------------------ Planilla ---------------------------------- */
// Lee CSV (coma o punto y coma) o lo pegado desde Excel (tabulaciones).
function schoolParseTable(text) {
  text = String(text || "").replace(/^﻿/, "");
  const first = text.split(/\r?\n/).find(l => l.trim()) || "";
  const delim = first.includes("\t") ? "\t" : (first.split(";").length >= first.split(",").length ? ";" : ",");
  const rows = [];
  let row = [], field = "", quoted = false;
  for (let i = 0; i < text.length; i++) {
    const c = text[i];
    if (quoted) {
      if (c === '"' && text[i + 1] === '"') { field += '"'; i++; }
      else if (c === '"') quoted = false;
      else field += c;
    } else if (c === '"' && field === "") quoted = true;
    else if (c === delim) { row.push(field); field = ""; }
    else if (c === "\n" || c === "\r") {
      if (c === "\r" && text[i + 1] === "\n") i++;
      row.push(field); field = "";
      if (row.some(v => v.trim())) rows.push(row);
      row = [];
    } else field += c;
  }
  row.push(field);
  if (row.some(v => v.trim())) rows.push(row);
  return rows.map(r => r.map(v => v.trim()));
}

const SCHOOL_HEADERS = {
  name: ["nombre", "nombres", "nombre completo", "name", "alumno", "persona"],
  email: ["correo", "email", "e-mail", "mail", "correo electrónico", "correo electronico"],
  role: ["rol", "tipo", "perfil", "cargo", "role"],
  course: ["curso", "course", "nivel"],
  subject: ["asignatura", "ramo", "materia", "subject"]
};

function schoolRowsFromTable(table) {
  if (!table.length) return [];
  const head = table[0].map(h => h.toLowerCase());
  const map = {};
  Object.entries(SCHOOL_HEADERS).forEach(([key, names]) => {
    const i = head.findIndex(h => names.includes(h));
    if (i >= 0) map[key] = i;
  });
  const hasHeader = Object.keys(map).length >= 2;
  const cols = hasHeader ? map : { name: 0, email: 1, role: 2, course: 3, subject: 4 };
  return (hasHeader ? table.slice(1) : table).map(r => ({
    name: r[cols.name] || "",
    email: (r[cols.email] || "").toLowerCase(),
    role: cols.role === undefined ? "" : (r[cols.role] || ""),
    course: cols.course === undefined ? "" : (r[cols.course] || ""),
    subject: cols.subject === undefined ? "" : (r[cols.subject] || "")
  }));
}

function schoolCheckRow(r) {
  const role = schoolRoleKey(r.role);
  if (!role) return "Rol no reconocido (usa alumno, profesor o administración).";
  if (r.name.replace(/\s+/g, " ").trim().length < 2) return "Falta el nombre.";
  if (!SCHOOL_EMAIL_RE.test(r.email)) return "Correo no válido.";
  if (role === "student" && !r.course.trim()) return "Falta el curso del alumno.";
  return "";
}

function schoolTemplateCsv() {
  const lines = [
    "nombre;correo;rol;curso;asignatura",
    "Camila Rojas;camila.rojas@micolegio.cl;alumno;4°A;",
    "Tomás Fuentes;tomas.fuentes@micolegio.cl;alumno;4°B;",
    "Marta Soto;marta.soto@micolegio.cl;profesor;4°A;Matemática",
    "Marta Soto;marta.soto@micolegio.cl;profesor;4°B;Matemática",
    "Luis Vera;luis.vera@micolegio.cl;administración;;"
  ];
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob(["﻿" + lines.join("\r\n")], { type: "text/csv;charset=utf-8" }));
  a.download = "Plantilla-colegio-Jitaku.csv";
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

function schoolStudentInstructions() {
  const url = window.location.origin + window.location.pathname;
  return `Ya tienes acceso a Jitaku con el colegio.\n1. Entra a ${url}\n2. Toca «Iniciar sesión» y escribe el correo que el colegio tiene registrado.\n3. Te llegará un código de 6 dígitos (revisa también spam). Escríbelo y listo: quedarás en tu curso, con acceso completo.`;
}

/* ------------------------------- Vistas ----------------------------------- */
function schoolTabsHtml(id, active) {
  return `
    <nav class="aula-tabs" aria-label="Secciones del colegio">
      ${SCHOOL_TABS.map(([slug, label]) => {
        const href = `#/colegio/${encodeURIComponent(id)}${slug ? "/" + slug : ""}`;
        return `<a class="aula-tab${slug === active ? " is-current" : ""}"${slug === active ? ' aria-current="page"' : ""} href="${href}" data-route="">${label}</a>`;
      }).join("")}
    </nav>`;
}

function schoolHead(school, tab) {
  const left = schoolDaysLeft(school.license_until);
  const lic = !school.license_until ? "sin fecha de término"
    : left < 0 ? "licencia vencida" : `licencia hasta el ${schoolDate(school.license_until)}`;
  return viewHeadHtml({
    back: "#/profe", backLabel: "Mi aula", kicker: "Colegio", title: school.name,
    lede: `${school.students} de ${school.seats} cupos de alumnos · ${school.students_joined} ya entraron · ${escapeHtml(lic)}`,
    extra: schoolTabsHtml(school.id, tab)
  });
}

async function renderSchoolView(path) {
  const token = ++schoolRenderToken;
  const stale = () => token !== schoolRenderToken || currentMode !== "school";
  const parts = String(path || "").split("/").filter(Boolean);
  const id = decodeURIComponent(parts[0] || "");
  const tab = ["cursos", "personas", "licencia"].includes(parts[1]) ? parts[1] : "";
  const cloud = await aulaReady("Colegio", "Tu colegio", "Inicia sesión con la cuenta de administración del colegio.", stale);
  if (!cloud || stale()) return;
  let school;
  try { school = await aulaRpc("my_school", { p_school: id }); }
  catch (err) {
    if (stale()) return;
    mainContainer.innerHTML = aulaMessage("Colegio", "No puedes administrar este colegio",
      `<p>${escapeHtml(err.message)}</p>`, '<a class="action-btn" href="#/profe" data-route="">Volver a mi aula</a>');
    return;
  }
  if (stale()) return;
  try {
    if (tab === "personas") await schoolRenderPeople(school, stale);
    else if (tab === "licencia") schoolRenderLicense(school);
    else if (tab === "cursos") await schoolRenderCourses(school, stale);
    else await schoolRenderProgress(school, stale);
  } catch (err) {
    if (stale()) return;
    mainContainer.innerHTML = aulaMessage("Colegio", "No se pudieron cargar los datos", `<p>${escapeHtml(err.message)}</p>`,
      '<button type="button" class="action-btn is-accent" data-school-retry>Reintentar</button>');
    mainContainer.querySelector("[data-school-retry]").addEventListener("click", () => renderSchoolView(path));
  }
}

function schoolRerender(id, tab) { return renderSchoolView(`${encodeURIComponent(id)}${tab ? "/" + tab : ""}`); }

// ---- Avance ----------------------------------------------------------------------
// Lo que dirección y UTP necesitan saber de un vistazo: cuántos practican,
// cómo va cada curso y cada eje, y quién necesita apoyo. Usa los mismos
// cálculos que el panel del profesor (summarizeStudent y courseAggregate).
const SCHOOL_CHUNK = 150;

async function schoolLoadRows(students) {
  const progress = {};
  for (let i = 0; i < students.length; i += SCHOOL_CHUNK) {
    const part = await tpLoadProgress(students.slice(i, i + SCHOOL_CHUNK).map(s => s.student_id));
    Object.assign(progress, part);
  }
  return students.map(s => Object.assign(summarizeStudent(s, progress[s.student_id]), { courseLabel: s.course_label }));
}

function schoolExamSwitcher(id) {
  const exams = Object.values(PAES_EXAMS).filter(e => e.ready);
  if (exams.length < 2) return "";
  return `
    <nav class="tp-exams sv-exams" aria-label="Prueba que estás viendo">
      <span>Ver</span>
      ${exams.map(e => e.key === EXAM.key
        ? `<a class="tp-exam is-current" aria-current="page" href="#/colegio/${encodeURIComponent(id)}" data-route="">${escapeHtml(e.code || e.key.toUpperCase())}</a>`
        : `<a class="tp-exam" href="?prueba=${e.key}#/colegio/${encodeURIComponent(id)}">${escapeHtml(e.code || e.key.toUpperCase())}</a>`).join("")}
    </nav>`;
}

function schoolLevelText(r) {
  return r === null || r === undefined ? "—" : escapeHtml(rankFor(r).name);
}

async function schoolRenderProgress(school, stale) {
  mainContainer.innerHTML = aulaShell(schoolHead(school, ""), `
    <div class="tp-loading" role="status" aria-live="polite"><span></span><span></span><span></span><p>Juntando el avance de los alumnos…</p></div>`);
  const students = await aulaRpc("school_students", { p_school: school.id });
  if (stale()) return;
  if (!students.length) {
    mainContainer.innerHTML = aulaShell(schoolHead(school, ""), `
      <div class="tp-empty">
        <h3>Aún no hay alumnos con cuenta</h3>
        <p>${school.students ? `Cargaste ${school.students} alumno${school.students === 1 ? "" : "s"}, pero todavía ninguno entra a Jitaku. Envíales las instrucciones desde «Personas»: entran con el correo que cargaste.` : "Carga la planilla de alumnos en «Personas». Cuando entren a Jitaku, aquí verás su avance en la PAES."}</p>
        <div class="stats-actions"><a class="action-btn is-accent" href="#/colegio/${encodeURIComponent(school.id)}/personas" data-route="">Ir a Personas</a></div>
      </div>`);
    return;
  }
  const rows = await schoolLoadRows(students);
  if (stale()) return;
  const all = courseAggregate(rows);
  const byCourse = {};
  rows.forEach(r => { (byCourse[r.course] || (byCourse[r.course] = { code: r.course, label: r.courseLabel, rows: [] })).rows.push(r); });
  const courses = schoolSortCourses(Object.values(byCourse)).map(c => Object.assign(c, { agg: courseAggregate(c.rows) }));

  // Por eje: nivel promedio de quienes ya tienen nivel en ese eje.
  const axes = TOPICS.map((t, idx) => {
    const lv = rows.map(r => r.topics[idx].level).filter(Boolean);
    const avg = lv.length ? Math.round(lv.reduce((s, l) => s + l.r, 0) / lv.length) : null;
    const low = lv.filter(l => l.n >= LEVEL_PROVISIONAL && l.r < 900).length;
    return { idx, name: t.name, color: t.color, avg, n: lv.length, low };
  });
  const ranked = axes.filter(a => a.avg !== null).sort((a, b) => a.avg - b.avg);
  const weakest = ranked[0] || null;
  // Distribución por rango (nivel general).
  const dist = RANKS.map(() => 0);
  rows.forEach(r => { if (r.overall) dist[rankFor(r.overall.r).idx] += 1; });
  const leveled = dist.reduce((a, b) => a + b, 0);
  const maxDist = Math.max(1, ...dist);
  const scale = r => Math.max(0.04, Math.min(1, (r - 700) / 900));

  const courseCards = courses.map(c => {
    const a = c.agg;
    const pct = a.total ? Math.round(a.activeWeek / a.total * 100) : 0;
    return `
      <li class="sv-course">
        <div class="sv-course-head"><strong>${escapeHtml(c.label || c.code)}</strong><span>${a.total} alumno${a.total === 1 ? "" : "s"} con cuenta</span></div>
        <div class="meter" role="img" aria-label="${a.activeWeek} de ${a.total} practicaron esta semana"><span style="width:${pct}%"></span></div>
        <dl class="sv-stats">
          <div><dt>Esta semana</dt><dd>${a.activeWeek} de ${a.total}</dd></div>
          <div><dt>Nivel promedio</dt><dd>${schoolLevelText(a.avgLevel)}</dd></div>
          <div><dt>Ensayo promedio</dt><dd>${a.avgSim === null ? "—" : `~${a.avgSim}`}</dd></div>
          <div><dt>Necesitan apoyo</dt><dd class="${a.attention.length ? "is-warn" : ""}">${a.attention.length}</dd></div>
        </dl>
      </li>`;
  }).join("");

  const axisRows = axes.map(a => `
    <li class="${weakest && a.idx === weakest.idx ? "is-weakest" : ""}">
      <div class="sv-axis-head"><strong>${escapeHtml(a.name)}</strong><span>${a.avg === null ? "Sin datos aún" : `${weakest && a.idx === weakest.idx ? "El que más cuesta · " : ""}Nivel ${escapeHtml(rankFor(a.avg).name)} · ${a.avg}`}</span></div>
      <div class="sv-axis-bar" role="img" aria-label="${a.avg === null ? "Sin datos" : `Nivel promedio ${rankFor(a.avg).name}`}"><span style="transform:scaleX(${a.avg === null ? 0 : scale(a.avg).toFixed(3)})"></span></div>
      <p>${a.n} alumno${a.n === 1 ? "" : "s"} con nivel${a.low ? ` · <strong>${a.low} en nivel inicial</strong>` : ""}</p>
    </li>`).join("");

  const distRows = RANKS.map((rk, i) => `
    <li>
      <span class="sv-dist-name">${rankSealHtml(i === 0 ? 800 : rk.min, "is-small")}${escapeHtml(rk.name)}</span>
      <span class="sv-dist-bar" aria-hidden="true"><span style="transform:scaleX(${(dist[i] / maxDist).toFixed(3)})"></span></span>
      <span class="sv-dist-n">${dist[i]}</span>
    </li>`).join("");

  const common = all.common.slice(0, 6).map(s => {
    const pct = Math.round(s.rate * 100);
    return `
      <li>
        <div class="tp-common-head"><strong>${escapeHtml(s.skill)}</strong><span>${pct} % de error</span></div>
        <div class="meter" role="img" aria-label="${pct} por ciento de respuestas con error"><span style="width:${pct}%"></span></div>
        <div class="tp-common-foot"><span>${escapeHtml(TOPICS[s.topicIdx].name)} · ${s.students} alumno${s.students === 1 ? "" : "s"} con errores</span></div>
      </li>`;
  }).join("");

  const attention = all.attention.slice().sort((a, b) => b.alerts.length - a.alerts.length || a.name.localeCompare(b.name, "es"));
  const attentionHtml = attention.slice(0, 30).map(r => `
    <li><div><strong>${escapeHtml(r.name)}</strong><span>${escapeHtml(r.courseLabel || "")}</span></div><span class="tp-chips">${tpAlertChips(r.alerts)}</span></li>`).join("");

  const joinedPct = school.students ? Math.round(rows.length / school.students * 100) : 100;
  mainContainer.innerHTML = aulaShell(schoolHead(school, ""), `
    ${schoolExamSwitcher(school.id)}
    ${weakest ? `
    <section class="pg-next sv-summary" aria-label="Resumen">
      <span class="pg-next-kicker">En resumen · ${escapeHtml(EXAM.shortName || EXAM.name)}</span>
      <h3>${all.activeWeek} de ${rows.length} alumnos practicaron esta semana</h3>
      <p>El eje que más cuesta en el colegio es <strong>${escapeHtml(weakest.name)}</strong>${all.attention.length ? `, y ${all.attention.length} alumno${all.attention.length === 1 ? "" : "s"} necesita${all.attention.length === 1 ? "" : "n"} apoyo` : ""}.</p>
    </section>` : ""}
    <div class="kpi-grid">
      ${tpKpi("Alumnos con cuenta", `${rows.length}`, school.students ? `${joinedPct} % de los cargados` : "Ya entraron")}
      ${tpKpi("Activos esta semana", String(all.activeWeek), `de ${rows.length}`)}
      ${tpKpi("Nivel promedio", schoolLevelText(all.avgLevel), all.avgLevel === null ? "Aún sin práctica" : `${all.avgLevel} puntos de nivel`)}
      ${tpKpi("Ensayo promedio", all.avgSim === null ? "—" : `~${all.avgSim}`, all.avgSim === null ? "Nadie ha rendido un ensayo" : "Último ensayo de cada alumno")}
    </div>

    <section class="file-folder">
      <h3 class="file-heading"><span>Por curso</span><span>${courses.length}</span></h3>
      <ul class="sv-courses">${courseCards}</ul>
    </section>

    <section class="file-folder">
      <h3 class="file-heading"><span>Por eje</span><span>Todo el colegio</span></h3>
      <ul class="sv-axes">${axisRows}</ul>
    </section>

    <section class="file-folder">
      <h3 class="file-heading"><span>Niveles de los alumnos</span><span>${leveled} con nivel</span></h3>
      ${leveled ? `<ul class="sv-dist">${distRows}</ul>` : '<p class="empty-stat">Los niveles aparecen cuando los alumnos practican.</p>'}
    </section>

    <section class="file-folder">
      <h3 class="file-heading"><span>Errores comunes</span><span>Para repasar</span></h3>
      ${common ? `<ul class="tp-common">${common}</ul>` : '<p class="empty-stat">Aparecen cuando los alumnos practican más.</p>'}
    </section>

    <section class="file-folder">
      <h3 class="file-heading"><span>Necesitan apoyo</span><span>${attention.length}</span></h3>
      ${attention.length ? `<ul class="sv-attention">${attentionHtml}</ul>${attention.length > 30 ? `<p class="aula-hint">Se muestran 30 de ${attention.length}. La planilla los trae a todos.</p>` : ""}`
        : '<p class="empty-stat">Nadie necesita apoyo por ahora.</p>'}
      <p class="aula-hint">Estos datos los ven solo la administración del colegio y los profesores de cada curso. Los alumnos nunca ven a sus compañeros.</p>
    </section>

    <div class="stats-actions"><button type="button" class="action-btn" id="sv-csv">Descargar planilla del colegio</button></div>`);

  mainContainer.onclick = e => {
    if (e.target.closest("#sv-csv")) schoolProgressCsv(school, rows);
  };
}

function schoolProgressCsv(school, rows) {
  const cell = v => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ["Curso", "Alumno", "Nivel general", "Rango"].concat(TOPICS.map(t => `Nivel ${t.name}`))
    .concat(["Último ensayo (pts)", "Ensayos", "Aciertos (%)", "Última actividad", "Necesita apoyo"]);
  const sorted = rows.slice().sort((a, b) => String(a.courseLabel).localeCompare(String(b.courseLabel), "es", { numeric: true }) || a.name.localeCompare(b.name, "es"));
  const lines = [head].concat(sorted.map(r => [
    r.courseLabel || "", r.name,
    r.overall ? r.overall.r : "", r.overall ? rankFor(r.overall.r).name : "",
    ...r.topics.map(t => (t.level ? t.level.r : "")),
    r.estimate === null ? "" : r.estimate, r.sims.length, r.accuracy === null ? "" : r.accuracy,
    r.lastActive ? new Date(r.lastActive).toLocaleDateString("es-CL") : "Nunca",
    r.alerts.map(a => a.text).join(", ")
  ]));
  const csv = "\ufeff" + lines.map(l => l.map(cell).join(";")).join("\r\n");
  const safe = String(school.name).normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^A-Za-z0-9 _.-]+/g, "").trim().replace(/\s+/g, "-") || "colegio";
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `Avance-${safe}-${(EXAM.code || EXAM.key).toString().replace(/[^A-Za-z0-9]/g, "")}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

// ---- Cursos --------------------------------------------------------------------
async function schoolRenderCourses(school, stale) {
  const [courses, people] = await Promise.all([
    aulaRpc("school_courses", { p_school: school.id }),
    aulaRpc("school_people", { p_school: school.id })
  ]);
  if (stale()) return;
  courses.splice(0, courses.length, ...schoolSortCourses(courses));
  const teachers = people.filter(p => p.role === "teacher");
  const teacherOptions = teachers.map(t => `<option value="${escapeHtml(t.email)}">${escapeHtml(t.full_name)} (${escapeHtml(t.email)})</option>`).join("");

  const card = c => `
    <li class="sc-course">
      <div class="sc-course-head">
        <strong>${escapeHtml(c.label)}</strong>
        <span>${c.joined} de ${c.students} alumno${c.students === 1 ? "" : "s"} entraron</span>
      </div>
      <div class="sc-teachers">
        ${c.teachers.length ? c.teachers.map(t => `
          <span class="sc-chip${t.joined ? "" : " is-pending"}" title="${escapeHtml(t.email)}${t.joined ? "" : " · aún no entra"}">
            <span><strong>${escapeHtml(t.subject)}</strong> ${escapeHtml(t.name || t.email)}</span>
            <button type="button" aria-label="Quitar a ${escapeHtml(t.name || t.email)} de ${escapeHtml(c.label)}" data-unassign="${escapeHtml(c.code)}" data-email="${escapeHtml(t.email)}">×</button>
          </span>`).join("") : '<span class="tp-muted">Sin profesores asignados</span>'}
      </div>
      <details class="sc-more">
        <summary>Asignar profesor o editar</summary>
        ${teachers.length ? `
        <form class="sc-inline" data-assign="${escapeHtml(c.code)}" novalidate>
          <select name="email" aria-label="Profesor">${teacherOptions}</select>
          <input name="subject" maxlength="60" placeholder="Asignatura. Ej: Matemática" aria-label="Asignatura" required>
          <button type="submit" class="action-btn">Asignar</button>
        </form>` : '<p class="aula-hint">Primero carga a los profesores en «Personas».</p>'}
        <form class="sc-inline" data-rename="${escapeHtml(c.code)}" novalidate>
          <input name="label" maxlength="60" value="${escapeHtml(c.label)}" aria-label="Nombre del curso" required>
          <button type="submit" class="action-btn">Renombrar</button>
          ${c.students ? "" : `<button type="button" class="link-btn" data-del-course="${escapeHtml(c.code)}">Eliminar curso</button>`}
        </form>
      </details>
    </li>`;

  mainContainer.innerHTML = aulaShell(schoolHead(school, "cursos"), `
    <div class="kpi-grid">
      ${tpKpi("Cursos", String(school.courses), "Del colegio")}
      ${tpKpi("Profesores", String(school.teachers), "Cargados")}
      ${tpKpi("Alumnos", String(school.students), `${school.students_joined} ya entraron`)}
      ${tpKpi("Cupos libres", String(Math.max(0, school.seats - school.students)), `De ${school.seats}`)}
    </div>
    <form class="aula-form is-inline" id="sc-new-course" novalidate>
      <label for="sc-new-label">Nuevo curso</label>
      <div class="tp-create-row">
        <input id="sc-new-label" name="label" maxlength="60" placeholder="Ej: 4°A o 3° medio C" autocomplete="off" required>
        <button type="submit" class="action-btn is-accent">Crear curso</button>
      </div>
      <p class="form-message" id="sc-msg" role="status" aria-live="polite"></p>
    </form>
    <section class="file-folder">
      <h3 class="file-heading"><span>Cursos</span><span>${courses.length}</span></h3>
      ${courses.length ? `<ul class="sc-courses">${courses.map(card).join("")}</ul>` : `
        <div class="tp-empty">
          <h3>Empieza por las personas</h3>
          <p>Lo más rápido es cargar la planilla en «Personas»: los cursos se crean solos con el curso de cada alumno.</p>
        </div>`}
    </section>`);

  const msg = document.getElementById("sc-msg");
  const run = async (fn, args) => {
    try { await aulaRpc(fn, args); schoolRerender(school.id, "cursos"); }
    catch (err) { msg.textContent = err.message; }
  };
  document.getElementById("sc-new-course").addEventListener("submit", e => {
    e.preventDefault();
    const label = e.target.label.value.trim();
    if (!label) { msg.textContent = "Escribe el nombre del curso."; return; }
    run("school_create_course", { p_school: school.id, p_label: label });
  });
  mainContainer.querySelectorAll("[data-assign]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    if (!f.subject.value.trim()) { msg.textContent = "Escribe la asignatura."; f.subject.focus(); return; }
    run("school_set_teacher", { p_code: f.getAttribute("data-assign"), p_email: f.email.value, p_subject: f.subject.value, p_on: true });
  }));
  mainContainer.querySelectorAll("[data-rename]").forEach(f => f.addEventListener("submit", e => {
    e.preventDefault();
    run("school_rename_course", { p_code: f.getAttribute("data-rename"), p_label: f.label.value });
  }));
  mainContainer.onclick = e => {
    const un = e.target.closest("[data-unassign]");
    if (un) { run("school_set_teacher", { p_code: un.getAttribute("data-unassign"), p_email: un.getAttribute("data-email"), p_subject: null, p_on: false }); return; }
    const del = e.target.closest("[data-del-course]");
    if (del && aulaArm(del)) run("school_delete_course", { p_code: del.getAttribute("data-del-course") });
  };
}

// ---- Personas ------------------------------------------------------------------
async function schoolRenderPeople(school, stale) {
  const [people, courses] = await Promise.all([
    aulaRpc("school_people", { p_school: school.id }),
    aulaRpc("school_courses", { p_school: school.id })
  ]);
  if (stale()) return;
  courses.splice(0, courses.length, ...schoolSortCourses(courses));
  const courseOptions = sel => courses.map(c => `<option value="${escapeHtml(c.code)}"${c.code === sel ? " selected" : ""}>${escapeHtml(c.label)}</option>`).join("");
  const pending = people.filter(p => p.role === "student" && !p.joined).length;

  mainContainer.innerHTML = aulaShell(schoolHead(school, "personas"), `
    <section class="aula-form sc-import" aria-labelledby="sc-import-title">
      <label id="sc-import-title">Cargar personas</label>
      <p class="aula-hint">Una fila por persona: <strong>nombre, correo, rol</strong> (alumno, profesor o administración), <strong>curso</strong> y, para profesores, <strong>asignatura</strong>. Un profesor con varios cursos va en varias filas. Puedes copiar y pegar desde Excel o subir un archivo CSV. Si alguien ya estaba, se actualiza.</p>
      <div class="sc-import-row">
        <label class="action-btn sc-file-btn">Subir archivo CSV<input type="file" id="sc-file" accept=".csv,.txt,text/csv"></label>
        <button type="button" class="link-btn" id="sc-template">Descargar plantilla</button>
      </div>
      <textarea id="sc-paste" rows="5" placeholder="Pega aquí las filas copiadas desde Excel" aria-label="Filas de la planilla"></textarea>
      <div id="sc-preview"></div>
      <p class="form-message" id="sc-import-msg" role="status" aria-live="polite"></p>
    </section>
    <section class="file-folder">
      <h3 class="file-heading"><span>Personas</span><span>${people.length}${pending ? ` · ${pending} alumno${pending === 1 ? "" : "s"} sin entrar` : ""}</span></h3>
      ${people.some(p => p.role === "student") ? `
      <div class="sc-share">
        <p>Los alumnos entran con el correo que cargaste. Puedes enviarles estas instrucciones:</p>
        <button type="button" class="action-btn" id="sc-copy">Copiar instrucciones para alumnos</button>
      </div>` : ""}
      <div class="tp-table-tools">
        <label>Rol
          <select id="sc-f-role">
            <option value="">Todos</option>
            ${Object.entries(SCHOOL_ROLE_NAMES).map(([k, v]) => `<option value="${k}"${schoolState.role === k ? " selected" : ""}>${v}</option>`).join("")}
          </select>
        </label>
        <label>Curso
          <select id="sc-f-course"><option value="">Todos</option>${courseOptions(schoolState.course)}</select>
        </label>
        <input type="search" id="sc-f-q" class="sc-search" placeholder="Buscar nombre o correo" value="${escapeHtml(schoolState.q)}" aria-label="Buscar persona">
      </div>
      <div id="sc-people"></div>
    </section>`);

  const msg = document.getElementById("sc-import-msg");
  const renderList = () => {
    const q = schoolState.q.trim().toLowerCase();
    const list = people.filter(p => (!schoolState.role || p.role === schoolState.role)
      && (!schoolState.course || p.course_code === schoolState.course)
      && (!q || p.full_name.toLowerCase().includes(q) || p.email.includes(q)));
    const shown = list.slice(0, schoolState.shown);
    document.getElementById("sc-people").innerHTML = list.length ? `
      <ul class="sc-people">${shown.map(p => `
        <li class="sc-person">
          <div class="sc-person-main">
            <strong>${escapeHtml(p.full_name)}</strong>
            <small>${escapeHtml(p.email)}</small>
          </div>
          <span class="sc-role is-${p.role}">${SCHOOL_ROLE_NAMES[p.role]}</span>
          <span class="sc-person-course">${p.role === "student" ? escapeHtml(p.course_label || "Sin curso") : p.role === "teacher" ? escapeHtml(p.subjects || "Sin cursos asignados") : ""}</span>
          <span class="sc-status${p.joined ? " is-in" : ""}">${p.joined ? "Entró" : "Invitado"}</span>
          <details class="sc-more">
            <summary>Editar</summary>
            <form class="sc-inline" data-person="${escapeHtml(p.email)}" data-role="${p.role}" novalidate>
              <input name="name" maxlength="80" value="${escapeHtml(p.full_name)}" aria-label="Nombre completo" required>
              ${p.role === "student" ? `<select name="course" aria-label="Curso">${courseOptions(p.course_code)}</select>` : ""}
              <button type="submit" class="action-btn">Guardar</button>
              <button type="button" class="link-btn" data-remove="${escapeHtml(p.email)}" data-role="${p.role}">Quitar del colegio</button>
            </form>
          </details>
        </li>`).join("")}
      </ul>
      ${list.length > shown.length ? `<div class="stats-actions"><button type="button" class="action-btn" id="sc-more">Ver ${Math.min(SCHOOL_PAGE, list.length - shown.length)} más (de ${list.length})</button></div>` : ""}`
      : `<p class="empty-stat">${people.length ? "Nadie coincide con el filtro." : "Todavía no cargas personas."}</p>`;
    document.querySelectorAll("[data-person]").forEach(f => f.addEventListener("submit", async e => {
      e.preventDefault();
      try {
        await aulaRpc("school_update_person", { p_school: school.id, p_email: f.getAttribute("data-person"), p_role: f.getAttribute("data-role"), p_name: f.name.value, p_course: f.course ? f.course.value : null });
        schoolRerender(school.id, "personas");
      } catch (err) { msg.textContent = err.message; }
    }));
  };
  renderList();
  const resetAnd = fn => () => { fn(); schoolState.shown = SCHOOL_PAGE; renderList(); };
  document.getElementById("sc-f-role").addEventListener("change", resetAnd(() => { schoolState.role = document.getElementById("sc-f-role").value; }));
  document.getElementById("sc-f-course").addEventListener("change", resetAnd(() => { schoolState.course = document.getElementById("sc-f-course").value; }));
  document.getElementById("sc-f-q").addEventListener("input", resetAnd(() => { schoolState.q = document.getElementById("sc-f-q").value; }));

  // Vista previa de la planilla antes de cargarla
  const showPreview = text => {
    const rows = schoolRowsFromTable(schoolParseTable(text));
    const box = document.getElementById("sc-preview");
    msg.textContent = "";
    if (!rows.length) { schoolState.preview = null; box.innerHTML = ""; return; }
    const checked = rows.map(r => ({ r, err: schoolCheckRow(r) }));
    const ok = checked.filter(x => !x.err).length;
    schoolState.preview = rows;
    const roles = { student: 0, teacher: 0, admin: 0 };
    checked.forEach(x => { if (!x.err) roles[schoolRoleKey(x.r.role)]++; });
    box.innerHTML = `
      <p class="sc-preview-sum"><strong>${rows.length}</strong> fila${rows.length === 1 ? "" : "s"}: ${roles.student} alumno${roles.student === 1 ? "" : "s"}, ${roles.teacher} de profesores, ${roles.admin} de administración${ok < rows.length ? ` · <span class="sc-bad">${rows.length - ok} con problemas (no se cargan)</span>` : ""}</p>
      <div class="aula-grid-wrap sc-preview">
        <table class="tp-table">
          <thead><tr><th>#</th><th>Nombre</th><th>Correo</th><th>Rol</th><th>Curso</th><th>Asignatura</th><th>Estado</th></tr></thead>
          <tbody>${checked.slice(0, 200).map((x, i) => `
            <tr class="${x.err ? "is-bad" : ""}" data-row="${i + 1}">
              <td>${i + 1}</td><td>${escapeHtml(x.r.name)}</td><td>${escapeHtml(x.r.email)}</td>
              <td>${escapeHtml(x.r.role || "alumno")}</td><td>${escapeHtml(x.r.course)}</td><td>${escapeHtml(x.r.subject)}</td>
              <td>${x.err ? escapeHtml(x.err) : "Lista"}</td>
            </tr>`).join("")}
          </tbody>
        </table>
      </div>
      ${rows.length > 200 ? `<p class="aula-hint">Se muestran las primeras 200 filas; se cargan todas.</p>` : ""}
      <div class="stats-actions">
        <button type="button" class="action-btn is-accent" id="sc-load"${ok ? "" : " disabled"}>Cargar ${ok} persona${ok === 1 ? "" : "s"}</button>
        <button type="button" class="action-btn" id="sc-cancel">Cancelar</button>
      </div>`;
  };
  document.getElementById("sc-paste").addEventListener("input", e => showPreview(e.target.value));
  document.getElementById("sc-file").addEventListener("change", async e => {
    const f = e.target.files[0];
    if (!f) return;
    if (/\.xlsx?$/i.test(f.name)) { msg.textContent = "Guarda la planilla como CSV (en Excel: Archivo → Guardar como → CSV) o copia y pega las filas."; return; }
    const text = await f.text();
    document.getElementById("sc-paste").value = text;
    showPreview(text);
  });
  document.getElementById("sc-template").addEventListener("click", schoolTemplateCsv);

  mainContainer.onclick = async e => {
    if (e.target.closest("#sc-more")) { schoolState.shown += SCHOOL_PAGE; renderList(); return; }
    if (e.target.closest("#sc-copy")) { tpCopy(e.target.closest("#sc-copy"), schoolStudentInstructions()); return; }
    if (e.target.closest("#sc-cancel")) {
      schoolState.preview = null;
      document.getElementById("sc-preview").innerHTML = "";
      document.getElementById("sc-paste").value = "";
      document.getElementById("sc-file").value = "";
      return;
    }
    const load = e.target.closest("#sc-load");
    if (load && schoolState.preview) {
      load.disabled = true;
      msg.textContent = "Cargando…";
      try {
        const res = await aulaRpc("school_import", { p_school: school.id, p_rows: schoolState.preview });
        const errs = res.errors || [];
        schoolState.preview = null;
        const summary = `Listo: ${res.added} persona${res.added === 1 ? "" : "s"} nueva${res.added === 1 ? "" : "s"}, ${res.updated} actualizada${res.updated === 1 ? "" : "s"}` +
          (res.courses_created ? ` y ${res.courses_created} curso${res.courses_created === 1 ? "" : "s"} nuevo${res.courses_created === 1 ? "" : "s"}` : "") + "." +
          (errs.length ? ` ${errs.length} fila${errs.length === 1 ? "" : "s"} no se cargaron: ${errs.slice(0, 5).map(x => `fila ${x.row} (${x.message})`).join("; ")}${errs.length > 5 ? "…" : ""}` : "");
        await schoolRerender(school.id, "personas");
        const m = document.getElementById("sc-import-msg");
        if (m) { m.textContent = summary; m.classList.add("is-ok"); }
      } catch (err) { msg.textContent = err.message; load.disabled = false; }
      return;
    }
    const rm = e.target.closest("[data-remove]");
    if (rm && aulaArm(rm, "¿Quitar? Toca de nuevo")) {
      try {
        await aulaRpc("school_remove_person", { p_school: school.id, p_email: rm.getAttribute("data-remove"), p_role: rm.getAttribute("data-role") });
        schoolRerender(school.id, "personas");
      } catch (err) { msg.textContent = err.message; }
    }
  };
}

// ---- Licencia ------------------------------------------------------------------
function schoolRenderLicense(school) {
  const left = schoolDaysLeft(school.license_until);
  const used = school.seats ? Math.min(100, Math.round(school.students / school.seats * 100)) : 0;
  const status = !school.license_until ? ["is-pending", "Sin fecha de término definida"]
    : left < 0 ? ["is-rejected", `Venció el ${schoolDate(school.license_until)}. Los alumnos volvieron al plan gratis; su progreso sigue guardado.`]
    : left <= 30 ? ["is-pending", `Vence en ${left} día${left === 1 ? "" : "s"} (${schoolDate(school.license_until)}).`]
    : ["", `Vigente hasta el ${schoolDate(school.license_until)}.`];
  const contact = typeof LEGAL !== "undefined" && LEGAL.email ? `<a href="mailto:${escapeHtml(LEGAL.email)}">${escapeHtml(LEGAL.email)}</a>` : "el equipo de Jitaku";
  mainContainer.innerHTML = aulaShell(schoolHead(school, "licencia"), `
    <div class="aula-status ${status[0]}" role="status"><strong>Licencia</strong><p>${escapeHtml(status[1])}</p></div>
    <section class="file-folder">
      <h3 class="file-heading"><span>Cupos de alumnos</span><span>${school.students} de ${school.seats}</span></h3>
      <div class="meter sc-meter" role="img" aria-label="${used} por ciento de los cupos usados"><span style="width:${used}%"></span></div>
      <p class="aula-hint">Cuenta a cada alumno cargado, haya entrado o no. Profesores y administración no usan cupos.</p>
    </section>
    <section class="file-folder">
      <h3 class="file-heading"><span>Qué incluye</span><span>Para todo el colegio</span></h3>
      <ul class="aula-perks">
        <li>Acceso completo para cada alumno cargado: todas las pruebas, ensayos sin límite y el libro.</li>
        <li>Aula virtual para cada profesor: anuncios, material, tareas y notas.</li>
        <li>Seguimiento del avance PAES por curso y por alumno.</li>
      </ul>
      <p class="aula-hint">Para renovar o ampliar los cupos, escribe a ${contact}.</p>
    </section>`);
}

/* ----------------------- Equipo de Jitaku: colegios ------------------------ */
async function adminSchoolsSectionHtml() {
  let list = [];
  try { list = await aulaRpc("admin_schools"); } catch (err) { return `<p class="form-message">${escapeHtml(err.message)}</p>`; }
  const inYear = new Date(Date.now() + 365 * 864e5).toISOString().slice(0, 10);
  return `
    <section class="file-folder" id="admin-schools">
      <h3 class="file-heading"><span>Colegios</span><span>${list.length}</span></h3>
      <form class="aula-form" id="ad-school-form" novalidate>
        <label>Nuevo colegio</label>
        <input name="name" maxlength="120" placeholder="Nombre del colegio" aria-label="Nombre del colegio" required>
        <div class="sc-inline">
          <input name="admin" maxlength="80" placeholder="Quién lo administra (nombre)" aria-label="Nombre de la administración" required>
          <input name="email" type="email" maxlength="254" placeholder="Su correo" aria-label="Correo de la administración" required>
        </div>
        <div class="sc-inline">
          <label class="sc-field">Cupos <input name="seats" type="number" min="0" max="20000" value="100"></label>
          <label class="sc-field">Licencia hasta <input name="until" type="date" value="${inYear}"></label>
          <button type="submit" class="action-btn is-accent">Crear colegio</button>
        </div>
        <p class="form-message" id="ad-school-msg" role="status" aria-live="polite"></p>
      </form>
      ${list.length ? `<ul class="aula-reqs">${list.map(s => `
        <li class="aula-req${s.active ? "" : " is-rejected"}">
          <div class="aula-req-main">
            <strong>${escapeHtml(s.name)}</strong>
            <span>${s.students} alumnos de ${s.seats} cupos (${s.students_joined} entraron) · ${s.teachers} profesores · ${s.courses} cursos</span>
            <small>${escapeHtml(s.admins || "Sin administración")}</small>
          </div>
          <form class="sc-inline" data-school-edit="${s.id}" data-name="${escapeHtml(s.name)}" novalidate>
            <label class="sc-field">Cupos <input name="seats" type="number" min="0" max="20000" value="${s.seats}"></label>
            <label class="sc-field">Hasta <input name="until" type="date" value="${escapeHtml(s.license_until || "")}"></label>
            <label class="tp-check"><input type="checkbox" name="active"${s.active ? " checked" : ""}> Activo</label>
            <button type="submit" class="action-btn">Guardar</button>
          </form>
        </li>`).join("")}</ul>` : '<p class="empty-stat">Aún no hay colegios.</p>'}
    </section>`;
}

function adminSchoolsBind(rerender) {
  const form = document.getElementById("ad-school-form");
  if (!form) return;
  const msg = document.getElementById("ad-school-msg");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    if (!form.name.value.trim()) { msg.textContent = "Escribe el nombre del colegio."; return; }
    if (!SCHOOL_EMAIL_RE.test(form.email.value.trim())) { msg.textContent = "Revisa el correo de la administración."; return; }
    try {
      await aulaRpc("admin_create_school", { p_name: form.name.value, p_admin_name: form.admin.value, p_admin_email: form.email.value,
        p_seats: Number(form.seats.value), p_until: form.until.value || null });
      rerender();
    } catch (err) { msg.textContent = err.message; }
  });
  document.querySelectorAll("[data-school-edit]").forEach(f => f.addEventListener("submit", async e => {
    e.preventDefault();
    try {
      await aulaRpc("admin_update_school", { p_id: f.getAttribute("data-school-edit"), p_name: f.getAttribute("data-name"),
        p_seats: Number(f.seats.value), p_until: f.until.value || null, p_active: f.active.checked });
      rerender();
    } catch (err) { msg.textContent = err.message; }
  }));
}

window.addEventListener("jitaku:profile", () => {
  if (typeof currentMode !== "undefined" && currentMode === "school") {
    const r = parseRoute(window.location.hash);
    if (r && r.mode === "school") renderSchoolView(r.idx);
  }
});
