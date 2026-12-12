"use strict";

/* ============================================================================
   AULA VIRTUAL
   Profesor:  #/profe/CODIGO/anuncios · /material · /notas  (pestañas del curso)
   Alumno:    #/curso         anuncios, material y sus notas
   Solicitud: #/soy-profe     pedir una cuenta de profesor
   Admin:     #/admin         aprobar o rechazar solicitudes
   Modo del profesor: por defecto solo ve su espacio (#/profe). Con el botón
   «Modo estudiante» de la barra superior puede practicar como alumno.
   Todas las reglas (quién ve y edita qué) están en la base de datos.
   ============================================================================ */

const AULA_SECTIONS = ["anuncios", "material", "notas"];
const AULA_TABS = [["", "Resumen"], ["anuncios", "Anuncios"], ["material", "Material"], ["notas", "Notas"]];
const AULA_MAX_BYTES = 10 * 1024 * 1024;
const AULA_STUDENT_MODE_KEY = "jitaku-modo-estudiante";
const AULA_ROLE_KEY = "jitaku-rol";
const AULA_WANTS_TEACHER_KEY = "jitaku-quiero-profe";
const AULA_TEACHER_ROUTES = ["teacher", "admin", "legal", "book", "school", "login"];
const AULA_MIME = {
  pdf: "application/pdf", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", webp: "image/webp", gif: "image/gif",
  ppt: "application/vnd.ms-powerpoint", pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
  doc: "application/msword", docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel", xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  txt: "text/plain"
};
const AULA_ACCEPT = Object.keys(AULA_MIME).map(e => "." + e).join(",");
let aulaRenderToken = 0;

/* ------------------------------ Utilidades -------------------------------- */
function aulaCloud() { return window.JitakuCloud || null; }
function aulaDb() { const c = aulaCloud(); return c && c.db ? c.db() : null; }

async function aulaRpc(name, args) {
  const { data, error } = await aulaDb().rpc(name, args || {});
  if (error) throw new Error(error.message || "No se pudo completar la acción.");
  return data;
}

function aulaStore(key, value) {
  try {
    if (value === undefined) return window.localStorage.getItem(key);
    if (value === null) window.localStorage.removeItem(key);
    else window.localStorage.setItem(key, value);
  } catch (_) {}
  return null;
}

// Notas chilenas: «5,5». Acepta 5,5 · 5.5 · 55 (sin coma) · 7.
function parseGrade(raw) {
  const s = String(raw || "").trim().replace(",", ".");
  if (!s) return null;
  if (!/^\d{1,2}(\.\d)?$/.test(s)) return NaN;
  let v = Number(s);
  if (/^\d{2}$/.test(s)) v = v / 10;
  return v >= 1 && v <= 7 ? Math.round(v * 10) / 10 : NaN;
}

function fmtGrade(v) {
  return v === null || v === undefined || Number.isNaN(Number(v)) ? "" : Number(v).toFixed(1).replace(".", ",");
}

// Promedio con aproximación a la décima (la de los colegios: 0,05 sube).
function gradeAverage(values) {
  const list = values.filter(v => typeof v === "number" && !Number.isNaN(v));
  if (!list.length) return null;
  const avg = list.reduce((a, b) => a + b, 0) / list.length;
  return Math.round(avg * 10 + 1e-9) / 10;
}

function gradeClass(v) {
  return v === null || v === undefined ? "" : v < 4 ? " is-low" : "";
}

function aulaWhen(iso) {
  const t = Date.parse(iso || "");
  if (!t) return "";
  const d = new Date(t);
  const days = Math.floor((Date.now() - t) / 864e5);
  if (days <= 0) return "Hoy, " + d.toLocaleTimeString("es-CL", { hour: "2-digit", minute: "2-digit" });
  if (days === 1) return "Ayer";
  return d.toLocaleDateString("es-CL", { day: "numeric", month: "short", year: d.getFullYear() === new Date().getFullYear() ? undefined : "numeric" });
}

function aulaDay(iso) {
  if (!iso) return "";
  const [y, m, d] = String(iso).slice(0, 10).split("-").map(Number);
  if (!y) return "";
  return new Date(y, m - 1, d).toLocaleDateString("es-CL", { day: "numeric", month: "short" });
}

// Texto de un anuncio: escapado, con saltos de línea y enlaces https.
function aulaRichText(text) {
  return escapeHtml(text || "")
    .replace(/(https:\/\/[^\s<]+[^\s<.,;:!?)»”])/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
    .replace(/\n/g, "<br>");
}

function aulaSize(bytes) {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / 1024 / 1024).toFixed(1).replace(".", ",")} MB`;
}

function aulaKind(m) {
  if (m.kind === "link") {
    if (/youtu\.?be/i.test(m.url || "")) return ["video", "Video"];
    if (/drive\.google|docs\.google/i.test(m.url || "")) return ["drive", "Drive"];
    return ["link", "Enlace"];
  }
  const ext = (String(m.storage_path || "").split(".").pop() || "").toLowerCase();
  if (ext === "pdf") return ["pdf", "PDF"];
  if (["png", "jpg", "jpeg", "webp", "gif"].includes(ext)) return ["img", "Imagen"];
  if (["ppt", "pptx"].includes(ext)) return ["ppt", "Presentación"];
  if (["doc", "docx"].includes(ext)) return ["doc", "Documento"];
  if (["xls", "xlsx"].includes(ext)) return ["xls", "Planilla"];
  return ["file", "Archivo"];
}

function aulaSafeName(name) {
  const parts = String(name || "archivo").normalize("NFD").replace(/[̀-ͯ]/g, "").split(".");
  const ext = parts.length > 1 ? parts.pop().toLowerCase().replace(/[^a-z0-9]/g, "") : "";
  const base = parts.join(".").replace(/[^A-Za-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 60) || "archivo";
  return ext ? `${base}.${ext}` : base;
}

function aulaGroupByUnit(list) {
  const groups = [];
  const byUnit = {};
  list.forEach(m => {
    const key = m.unit || "";
    if (!byUnit[key]) { byUnit[key] = { unit: key, items: [] }; groups.push(byUnit[key]); }
    byUnit[key].items.push(m);
  });
  return groups;
}

// Botón que pide un segundo toque para confirmar (sin ventanas del navegador).
function aulaArm(btn, text) {
  if (btn.getAttribute("data-armed") === "1") return true;
  btn.setAttribute("data-armed", "1");
  btn.setAttribute("data-label", btn.textContent);
  btn.textContent = text || "¿Seguro? Toca de nuevo";
  btn.classList.add("is-danger");
  setTimeout(() => {
    if (!document.body.contains(btn)) return;
    btn.removeAttribute("data-armed");
    btn.textContent = btn.getAttribute("data-label");
    btn.classList.remove("is-danger");
  }, 4000);
  return false;
}

async function aulaOpenFile(path, filename) {
  const { data, error } = await aulaDb().storage.from("material").createSignedUrl(path, 300, { download: filename || true });
  if (error || !data || !data.signedUrl) throw new Error("No se pudo abrir el archivo. Inténtalo de nuevo.");
  window.location.assign(data.signedUrl);
}

function aulaMaterialItemHtml(m, teacher) {
  const [kind, label] = aulaKind(m);
  const meta = [label, m.kind === "file" ? aulaSize(m.size_bytes) : (m.url || "").replace(/^https:\/\/(www\.)?/, "").split("/")[0], aulaWhen(m.created_at)].filter(Boolean).join(" · ");
  const open = m.kind === "link"
    ? `<a class="action-btn" href="${escapeHtml(m.url)}" target="_blank" rel="noopener noreferrer">Abrir</a>`
    : `<button type="button" class="action-btn" data-aula-file="${escapeHtml(m.storage_path)}" data-name="${escapeHtml(m.title)}">Descargar</button>`;
  return `
    <li class="aula-mat">
      <span class="aula-mat-icon is-${kind}" aria-hidden="true">${escapeHtml(label.slice(0, 3).toUpperCase())}</span>
      <span class="aula-mat-body"><strong>${escapeHtml(m.title)}</strong><small>${escapeHtml(meta)}</small></span>
      <span class="aula-mat-actions">${open}${teacher ? `<button type="button" class="link-btn" data-aula-del-mat="${escapeHtml(m.id)}">Eliminar</button>` : ""}</span>
    </li>`;
}

function aulaMaterialsHtml(list, teacher) {
  if (!list.length) return `<p class="empty-stat">${teacher ? "Aún no subes material. Agrega guías, presentaciones o enlaces a videos." : "Tu profesor aún no sube material."}</p>`;
  return aulaGroupByUnit(list).map(g => `
    <div class="aula-unit">
      <h4>${escapeHtml(g.unit || "General")}</h4>
      <ul class="aula-mat-list">${g.items.map(m => aulaMaterialItemHtml(m, teacher)).join("")}</ul>
    </div>`).join("");
}

function aulaPostHtml(p, teacher) {
  return `
    <article class="aula-post${p.pinned ? " is-pinned" : ""}">
      <header>
        <h4>${escapeHtml(p.title)}</h4>
        <span>${p.pinned ? '<span class="tp-badge">Fijado</span> ' : ""}${p.author && !teacher ? `${escapeHtml(p.author)} · ` : ""}${escapeHtml(aulaWhen(p.created_at))}</span>
      </header>
      <p>${aulaRichText(p.body)}</p>
      ${teacher ? `<button type="button" class="link-btn" data-aula-del-post="${escapeHtml(p.id)}">Eliminar</button>` : ""}
    </article>`;
}

/* --------------------------- Modo del profesor ---------------------------- */
function aulaIsTeacher() { return aulaStore(AULA_ROLE_KEY) === "teacher"; }
function aulaStudentMode() { return aulaStore(AULA_STUDENT_MODE_KEY) === "1"; }
function aulaTeacherMode() { return aulaIsTeacher() && !aulaStudentMode(); }

// Lo usa main.js antes de mostrar cada pantalla.
function aulaRedirect(mode) {
  if (mode === "wait") return "";   // todavía se revisa la sesión
  // Volver al aula desde «Modo estudiante» (p. ej., con la tarjeta «Mi aula»).
  if (mode === "teacher" && aulaIsTeacher() && aulaStudentMode()) {
    aulaStore(AULA_STUDENT_MODE_KEY, null);
    aulaRenderModeButton();
  }
  if (aulaTeacherMode() && !AULA_TEACHER_ROUTES.includes(mode)) return "#/profe";
  return "";
}

function aulaRenderModeButton() {
  const bar = document.querySelector(".scroll-progress");
  const account = document.getElementById("account-btn");
  let btn = document.getElementById("mode-btn");
  if (!aulaIsTeacher()) { if (btn) btn.remove(); document.body.removeAttribute("data-teacher-mode"); return; }
  if (!btn && bar) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "mode-btn";
    btn.className = "theme-toggle account-btn mode-btn";
    btn.addEventListener("click", () => {
      const toStudent = !aulaStudentMode();
      aulaStore(AULA_STUDENT_MODE_KEY, toStudent ? "1" : null);
      aulaRenderModeButton();
      selectTab(toStudent ? "exam" : "teacher");
    });
    if (account) bar.insertBefore(btn, account); else bar.appendChild(btn);
  }
  if (!btn) return;
  const student = aulaStudentMode();
  btn.textContent = student ? "Volver al aula" : "Modo estudiante";
  btn.setAttribute("aria-label", student ? "Volver a tu espacio de profesor" : "Usar Jitaku como estudiante");
  if (student) document.body.removeAttribute("data-teacher-mode");
  else document.body.setAttribute("data-teacher-mode", "");
}

window.addEventListener("jitaku:profile", () => {
  const cloud = aulaCloud();
  const user = cloud && cloud.getUser ? cloud.getUser() : null;
  if (!user) { aulaStore(AULA_ROLE_KEY, null); aulaStore(AULA_STUDENT_MODE_KEY, null); }
  else aulaStore(AULA_ROLE_KEY, cloud.isTeacher() ? "teacher" : "student");
  aulaRenderModeButton();
  if (typeof currentMode === "undefined") return;
  // Quien eligió «Soy profesor» al entrar sigue con su solicitud.
  if (user && aulaStore(AULA_WANTS_TEACHER_KEY)) {
    aulaStore(AULA_WANTS_TEACHER_KEY, null);
    if (!cloud.isTeacher()) { selectTab("teacherRequest"); return; }
  }
  if (aulaRedirect(currentMode)) { selectTab("teacher"); return; }
  if (currentMode === "course") renderCourseSpaceView();
  else if (currentMode === "admin") renderAdminView();
  else if (currentMode === "teacherRequest") renderTeacherRequestView();
});
aulaRenderModeButton();

/* ----------------------- Pantallas: piezas comunes ------------------------ */
function aulaShell(head, body) {
  return `<section class="archive-board view teacher-view aula-view">${head}${body}</section>`;
}

function aulaMessage(kicker, title, html, actions = "") {
  return aulaShell(viewHeadHtml({ back: "#/", backLabel: "Inicio", kicker, title }), `
    <div class="tp-message">${html}${actions ? `<div class="stats-actions">${actions}</div>` : ""}</div>`);
}

function aulaLoading(kicker, title) {
  return aulaShell(viewHeadHtml({ back: "#/", backLabel: "Inicio", kicker, title }), `
    <div class="tp-loading" role="status" aria-live="polite"><span></span><span></span><span></span><p>Cargando…</p></div>`);
}

// Espera la sesión. Devuelve la nube lista o null (y deja un mensaje).
async function aulaReady(kicker, title, loginText, stale, beforeLogin) {
  mainContainer.innerHTML = aulaLoading(kicker, title);
  for (let i = 0; i < 100 && !window.JitakuCloud; i++) await new Promise(res => setTimeout(res, 20));
  if (stale()) return null;
  const cloud = aulaCloud();
  if (!cloud || !cloud.enabled) {
    mainContainer.innerHTML = aulaMessage(kicker, title, "<p>Esta sección necesita las cuentas de Jitaku, que no están activadas en esta página.</p>");
    return null;
  }
  await cloud.whenProfile();
  if (stale()) return null;
  if (!aulaDb()) {
    mainContainer.innerHTML = aulaMessage(kicker, "Sin conexión", "<p>No se pudo conectar con Jitaku. Revisa tu internet e inténtalo de nuevo.</p>");
    return null;
  }
  if (!cloud.getUser()) {
    mainContainer.innerHTML = aulaMessage(kicker, title, `<p>${escapeHtml(loginText)}</p>`,
      '<button type="button" class="action-btn is-accent" data-aula-login>Iniciar sesión</button>');
    mainContainer.querySelector("[data-aula-login]").addEventListener("click", () => {
      if (beforeLogin) beforeLogin();
      cloud.openModal(loginText);
    });
    return null;
  }
  return cloud;
}

/* ------------------------ Profesor: pestañas del curso --------------------- */
function aulaTabsHtml(code, active) {
  return `
    <nav class="aula-tabs" aria-label="Secciones del curso">
      ${AULA_TABS.map(([slug, label]) => {
        const href = `#/profe/${encodeURIComponent(code)}${slug ? "/" + slug : ""}`;
        return `<a class="aula-tab${slug === active ? " is-current" : ""}"${slug === active ? ' aria-current="page"' : ""} href="${href}" data-route="">${label}</a>`;
      }).join("")}
    </nav>`;
}

async function aulaRenderTeacherSection(code, section, stale) {
  const courses = await tpRpc("teacher_courses");
  if (stale()) return;
  const course = courses.find(c => c.code === code);
  if (!course) {
    mainContainer.innerHTML = tpMessage("Curso no encontrado", "<p>Este curso no existe o no es tuyo.</p>",
      '<a class="action-btn" href="#/profe" data-route="">Ver mis cursos</a>');
    return;
  }
  const head = sub => viewHeadHtml({
    back: "#/profe", backLabel: "Mis cursos",
    kicker: escapeHtml(course.label || "Curso sin nombre"), title: sub,
    extra: aulaTabsHtml(code, section)
  });
  if (section === "anuncios") return aulaRenderPosts(code, head("Anuncios"), stale);
  if (section === "material") return aulaRenderMaterials(code, head("Material"), stale);
  return aulaRenderGrades(course, head("Notas"), stale);
}

function aulaRerender(code, section) {
  if (typeof renderTeacherView === "function") renderTeacherView(`${encodeURIComponent(code)}/${section}`);
}

// ---- Anuncios ------------------------------------------------------------------
async function aulaRenderPosts(code, head, stale) {
  const posts = await aulaRpc("teacher_posts", { p_code: code });
  if (stale()) return;
  mainContainer.innerHTML = aulaShell(head, `
    <form class="aula-form" id="aula-post-form" novalidate>
      <label for="aula-post-title">Nuevo anuncio</label>
      <input id="aula-post-title" name="title" maxlength="120" placeholder="Título. Ej: Ensayo el jueves" autocomplete="off" required>
      <textarea id="aula-post-body" name="body" rows="4" maxlength="4000" placeholder="Escribe el mensaje para tu curso. Los enlaces https se pueden abrir." required></textarea>
      <div class="aula-form-row">
        <label class="tp-check"><input type="checkbox" name="pinned"> Fijar arriba</label>
        <button type="submit" class="action-btn is-accent">Publicar</button>
      </div>
      <p class="form-message" id="aula-post-msg" role="status" aria-live="polite"></p>
    </form>
    <section class="file-folder">
      <h3 class="file-heading"><span>Publicados</span><span>${posts.length}</span></h3>
      ${posts.length ? `<div class="aula-posts">${posts.map(p => aulaPostHtml(p, true)).join("")}</div>`
        : '<p class="empty-stat">Todavía no publicas anuncios. Tus alumnos los ven en «Mi curso».</p>'}
    </section>`);

  const form = document.getElementById("aula-post-form");
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("aula-post-msg");
    if (!form.title.value.trim()) { msg.textContent = "Escribe un título."; form.title.focus(); return; }
    if (!form.body.value.trim()) { msg.textContent = "Escribe el mensaje."; form.body.focus(); return; }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    msg.textContent = "Publicando…";
    try {
      await aulaRpc("teacher_create_post", { p_code: code, p_title: form.title.value, p_body: form.body.value, p_pinned: form.pinned.checked });
      aulaRerender(code, "anuncios");
    } catch (err) { msg.textContent = err.message; btn.disabled = false; }
  });
  mainContainer.onclick = async e => {
    const del = e.target.closest("[data-aula-del-post]");
    if (!del || !aulaArm(del)) return;
    del.disabled = true;
    try { await aulaRpc("teacher_delete_post", { p_id: del.getAttribute("data-aula-del-post") }); aulaRerender(code, "anuncios"); }
    catch (err) { del.disabled = false; document.getElementById("aula-post-msg").textContent = err.message; }
  };
}

// ---- Material ------------------------------------------------------------------
async function aulaRenderMaterials(code, head, stale) {
  const list = await aulaRpc("teacher_materials", { p_code: code });
  if (stale()) return;
  const units = [...new Set(list.map(m => m.unit).filter(Boolean))];
  mainContainer.innerHTML = aulaShell(head, `
    <form class="aula-form" id="aula-mat-form" novalidate>
      <label>Agregar material</label>
      <div class="aula-seg" role="radiogroup" aria-label="Tipo de material">
        <label><input type="radio" name="kind" value="file" checked> Archivo</label>
        <label><input type="radio" name="kind" value="link"> Enlace</label>
      </div>
      <input name="title" maxlength="120" placeholder="Nombre. Ej: Guía de funciones" autocomplete="off" aria-label="Nombre del material" required>
      <input name="unit" maxlength="80" list="aula-units" placeholder="Unidad (opcional). Ej: Unidad 2: Álgebra" autocomplete="off" aria-label="Unidad">
      <datalist id="aula-units">${units.map(u => `<option value="${escapeHtml(u)}">`).join("")}</datalist>
      <div class="aula-file" data-kind="file">
        <input type="file" name="file" accept="${AULA_ACCEPT}" aria-label="Archivo">
        <small>PDF, imágenes, PowerPoint, Word, Excel o texto. Hasta 10 MB.</small>
      </div>
      <input class="aula-url" data-kind="link" name="url" type="url" inputmode="url" maxlength="500" placeholder="https://… (YouTube, Drive u otra página)" aria-label="Enlace" hidden>
      <div class="aula-form-row"><span></span><button type="submit" class="action-btn is-accent">Agregar</button></div>
      <p class="form-message" id="aula-mat-msg" role="status" aria-live="polite"></p>
    </form>
    <section class="file-folder">
      <h3 class="file-heading"><span>Material del curso</span><span>${list.length}</span></h3>
      ${aulaMaterialsHtml(list, true)}
    </section>`);

  const form = document.getElementById("aula-mat-form");
  const msg = document.getElementById("aula-mat-msg");
  const syncKind = () => {
    const kind = form.kind.value;
    form.querySelectorAll("[data-kind]").forEach(el => { el.hidden = el.getAttribute("data-kind") !== kind; });
  };
  form.querySelectorAll("input[name=kind]").forEach(r => r.addEventListener("change", syncKind));
  form.file.addEventListener("change", () => {
    const f = form.file.files[0];
    if (f && !form.title.value.trim()) form.title.value = f.name.replace(/\.[^.]+$/, "").slice(0, 120);
  });
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const kind = form.kind.value;
    const title = form.title.value.trim();
    const btn = form.querySelector("button[type=submit]");
    if (kind === "link") {
      const url = form.url.value.trim();
      if (!/^https:\/\/\S+$/.test(url)) { msg.textContent = "Pega un enlace que empiece con https://"; form.url.focus(); return; }
      if (!title) { msg.textContent = "Escribe un nombre para el enlace."; form.title.focus(); return; }
      btn.disabled = true;
      msg.textContent = "Guardando…";
      try {
        await aulaRpc("teacher_add_material", { p_code: code, p_unit: form.unit.value, p_title: title, p_kind: "link", p_url: url, p_path: null, p_mime: null, p_size: null });
        aulaRerender(code, "material");
      } catch (err) { msg.textContent = err.message; btn.disabled = false; }
      return;
    }
    const file = form.file.files[0];
    if (!file) { msg.textContent = "Elige un archivo."; form.file.focus(); return; }
    const ext = (file.name.split(".").pop() || "").toLowerCase();
    const mime = AULA_MIME[ext];
    if (!mime) { msg.textContent = "Ese tipo de archivo no se puede subir. Usa PDF, imágenes, PowerPoint, Word, Excel o texto."; return; }
    if (file.size > AULA_MAX_BYTES) { msg.textContent = `El archivo pesa ${aulaSize(file.size)}; el máximo es 10 MB.`; return; }
    const name = title || file.name.replace(/\.[^.]+$/, "");
    const path = `${code}/${Date.now().toString(36)}-${aulaSafeName(file.name)}`;
    btn.disabled = true;
    msg.textContent = `Subiendo ${file.name}…`;
    const up = await aulaDb().storage.from("material").upload(path, file, { contentType: mime, upsert: false });
    if (up.error) { msg.textContent = "No se pudo subir el archivo. Revisa tu conexión e inténtalo de nuevo."; btn.disabled = false; return; }
    try {
      await aulaRpc("teacher_add_material", { p_code: code, p_unit: form.unit.value, p_title: name, p_kind: "file", p_url: null, p_path: path, p_mime: mime, p_size: file.size });
      aulaRerender(code, "material");
    } catch (err) {
      await aulaDb().storage.from("material").remove([path]);
      msg.textContent = err.message;
      btn.disabled = false;
    }
  });
  mainContainer.onclick = async e => {
    const fileBtn = e.target.closest("[data-aula-file]");
    if (fileBtn) {
      try { await aulaOpenFile(fileBtn.getAttribute("data-aula-file")); } catch (err) { msg.textContent = err.message; }
      return;
    }
    const del = e.target.closest("[data-aula-del-mat]");
    if (!del || !aulaArm(del)) return;
    del.disabled = true;
    try {
      const path = await aulaRpc("teacher_delete_material", { p_id: del.getAttribute("data-aula-del-mat") });
      if (path) await aulaDb().storage.from("material").remove([path]);
      aulaRerender(code, "material");
    } catch (err) { del.disabled = false; msg.textContent = err.message; }
  };
}

// ---- Notas ---------------------------------------------------------------------
async function aulaRenderGrades(course, head, stale) {
  const code = course.code;
  const [students, book] = await Promise.all([
    tpRpc("teacher_students", { p_code: code }),
    aulaRpc("teacher_gradebook", { p_code: code })
  ]);
  if (stale()) return;
  const items = book.items || [];
  const grades = {};
  (book.grades || []).forEach(g => { grades[g.item + "|" + g.student] = Number(g.value); });
  const people = students.slice().sort((a, b) => String(a.display_name || "").localeCompare(String(b.display_name || ""), "es"));
  const studentAvg = id => gradeAverage(items.map(i => grades[i.id + "|" + id]));
  const itemAvg = id => gradeAverage(people.map(s => grades[id + "|" + s.student_id]));
  const avgCell = v => v === null ? '<span class="tp-muted">—</span>' : `<span class="aula-grade${gradeClass(v)}">${fmtGrade(v)}</span>`;

  let grid;
  if (!people.length) {
    grid = '<p class="empty-stat">Todavía no hay alumnos en este curso. Cuando se unan con el código, aparecen aquí.</p>';
  } else if (!items.length) {
    grid = '<p class="empty-stat">Crea la primera evaluación para empezar a poner notas.</p>';
  } else {
    grid = `
      <div class="aula-grid-wrap">
        <table class="aula-grid">
          <thead><tr>
            <th scope="col">Alumno</th>
            ${items.map(i => `<th scope="col"><span>${escapeHtml(i.title)}</span>${i.taken_on ? `<small>${escapeHtml(aulaDay(i.taken_on))}</small>` : ""}</th>`).join("")}
            <th scope="col" class="aula-avg">Promedio</th>
          </tr></thead>
          <tbody>${people.map((s, r) => `
            <tr>
              <th scope="row">${escapeHtml(s.display_name || "Sin nombre")}</th>
              ${items.map((i, c) => {
                const v = grades[i.id + "|" + s.student_id];
                return `<td><input class="aula-cell${gradeClass(v)}" inputmode="decimal" maxlength="3" autocomplete="off"
                  value="${fmtGrade(v)}" data-item="${i.id}" data-student="${s.student_id}" data-r="${r}" data-c="${c}"
                  aria-label="Nota de ${escapeHtml(s.display_name || "alumno")} en ${escapeHtml(i.title)}"></td>`;
              }).join("")}
              <td class="aula-avg" data-avg-student="${s.student_id}">${avgCell(studentAvg(s.student_id))}</td>
            </tr>`).join("")}
          </tbody>
          <tfoot><tr>
            <th scope="row">Promedio del curso</th>
            ${items.map(i => `<td data-avg-item="${i.id}">${avgCell(itemAvg(i.id))}</td>`).join("")}
            <td></td>
          </tr></tfoot>
        </table>
      </div>
      <p class="aula-hint">Escribe la nota (de 1,0 a 7,0) y se guarda sola. También puedes escribir 55 para 5,5. Enter baja al siguiente alumno. Borra la nota para dejarla vacía.</p>`;
  }

  mainContainer.innerHTML = aulaShell(head, `
    <form class="aula-form is-inline" id="aula-item-form" novalidate>
      <label for="aula-item-title">Nueva evaluación</label>
      <div class="tp-create-row">
        <input id="aula-item-title" name="title" maxlength="60" placeholder="Ej: Prueba 1 o Ensayo de abril" autocomplete="off" required>
        <input name="date" type="date" aria-label="Fecha (opcional)">
        <button type="submit" class="action-btn is-accent">Crear</button>
      </div>
      <p class="form-message" id="aula-grade-msg" role="status" aria-live="polite"></p>
    </form>
    <section class="file-folder">
      <h3 class="file-heading"><span>Libro de notas</span><span>${people.length} alumno${people.length === 1 ? "" : "s"} · ${items.length} evaluaci${items.length === 1 ? "ón" : "ones"}</span></h3>
      ${grid}
      ${items.length && people.length ? '<div class="stats-actions"><button type="button" class="action-btn" id="aula-grades-csv">Descargar notas</button></div>' : ""}
    </section>
    ${items.length ? `
    <details class="tools-drawer">
      <summary><span>Editar evaluaciones</span><span class="tools-drawer-hint">Nombre, fecha o eliminar</span></summary>
      <div class="tools-drawer-body">
        ${items.map(i => `
          <form class="aula-item-edit" data-item-edit="${i.id}" novalidate>
            <input name="title" maxlength="60" value="${escapeHtml(i.title)}" aria-label="Nombre de la evaluación" required>
            <input name="date" type="date" value="${escapeHtml(i.taken_on || "")}" aria-label="Fecha">
            <button type="submit" class="action-btn">Guardar</button>
            <button type="button" class="link-btn" data-item-del="${i.id}">Eliminar</button>
          </form>`).join("")}
      </div>
    </details>` : ""}`);

  const msg = document.getElementById("aula-grade-msg");
  const itemForm = document.getElementById("aula-item-form");
  itemForm.addEventListener("submit", async e => {
    e.preventDefault();
    if (!itemForm.title.value.trim()) { msg.textContent = "Escribe el nombre de la evaluación."; itemForm.title.focus(); return; }
    const btn = itemForm.querySelector("button");
    btn.disabled = true;
    try {
      await aulaRpc("teacher_add_grade_item", { p_code: code, p_title: itemForm.title.value, p_date: itemForm.date.value || null });
      aulaRerender(code, "notas");
    } catch (err) { msg.textContent = err.message; btn.disabled = false; }
  });

  const refreshAverages = (itemId, studentId) => {
    const s = mainContainer.querySelector(`[data-avg-student="${studentId}"]`);
    if (s) s.innerHTML = avgCell(studentAvg(studentId));
    const i = mainContainer.querySelector(`[data-avg-item="${itemId}"]`);
    if (i) i.innerHTML = avgCell(itemAvg(itemId));
  };
  const save = async input => {
    const itemId = input.getAttribute("data-item");
    const studentId = input.getAttribute("data-student");
    const key = itemId + "|" + studentId;
    const value = parseGrade(input.value);
    const prev = grades[key];
    if (Number.isNaN(value)) {
      input.classList.add("is-error");
      input.setAttribute("aria-invalid", "true");
      msg.textContent = `«${input.value}» no es una nota válida. Usa un número de 1,0 a 7,0.`;
      return;
    }
    input.classList.remove("is-error");
    input.removeAttribute("aria-invalid");
    input.value = fmtGrade(value);
    if ((value === null && prev === undefined) || value === prev) return;
    input.classList.add("is-saving");
    try {
      await aulaRpc("teacher_set_grade", { p_item: itemId, p_student: studentId, p_value: value });
      if (value === null) delete grades[key]; else grades[key] = value;
      input.classList.remove("is-saving", "is-low");
      if (value !== null && value < 4) input.classList.add("is-low");
      input.classList.add("is-saved");
      setTimeout(() => input.classList.remove("is-saved"), 900);
      msg.textContent = "";
      refreshAverages(itemId, studentId);
    } catch (err) {
      input.classList.remove("is-saving");
      input.classList.add("is-error");
      msg.textContent = err.message;
    }
  };
  mainContainer.querySelectorAll(".aula-cell").forEach(input => {
    input.addEventListener("change", () => save(input));
    input.addEventListener("focus", () => input.select());
    input.addEventListener("keydown", e => {
      const r = Number(input.getAttribute("data-r"));
      const c = Number(input.getAttribute("data-c"));
      let next = null;
      if (e.key === "Enter" || e.key === "ArrowDown") next = [r + (e.shiftKey && e.key === "Enter" ? -1 : 1), c];
      else if (e.key === "ArrowUp") next = [r - 1, c];
      if (!next) return;
      e.preventDefault();
      const el = mainContainer.querySelector(`.aula-cell[data-r="${next[0]}"][data-c="${next[1]}"]`);
      if (el) el.focus(); else input.blur();
    });
  });

  mainContainer.querySelectorAll("[data-item-edit]").forEach(form => form.addEventListener("submit", async e => {
    e.preventDefault();
    try {
      await aulaRpc("teacher_update_grade_item", { p_id: form.getAttribute("data-item-edit"), p_title: form.title.value, p_date: form.date.value || null });
      aulaRerender(code, "notas");
    } catch (err) { msg.textContent = err.message; }
  }));

  mainContainer.onclick = async e => {
    if (e.target.closest("#aula-grades-csv")) { aulaGradesCsv(course, people, items, grades); return; }
    const del = e.target.closest("[data-item-del]");
    if (!del || !aulaArm(del, "Se borran sus notas. ¿Seguro?")) return;
    del.disabled = true;
    try { await aulaRpc("teacher_delete_grade_item", { p_id: del.getAttribute("data-item-del") }); aulaRerender(code, "notas"); }
    catch (err) { del.disabled = false; msg.textContent = err.message; }
  };
}

function aulaGradesCsv(course, people, items, grades) {
  const cell = v => {
    const s = v === null || v === undefined ? "" : String(v);
    return /[;"\n]/.test(s) ? `"${s.replace(/"/g, '""')}"` : s;
  };
  const head = ["Alumno"].concat(items.map(i => i.title + (i.taken_on ? ` (${aulaDay(i.taken_on)})` : ""))).concat(["Promedio"]);
  const lines = [head].concat(people.map(s => {
    const vals = items.map(i => grades[i.id + "|" + s.student_id]);
    return [s.display_name || ""].concat(vals.map(fmtGrade)).concat([fmtGrade(gradeAverage(vals))]);
  }));
  // Punto y coma y BOM: así Excel en español lo abre bien, con tildes y comas.
  const csv = "﻿" + lines.map(l => l.map(cell).join(";")).join("\r\n");
  const safe = String(course.label || course.code).normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/[^A-Za-z0-9 _.-]+/g, "").trim().replace(/\s+/g, "-") || course.code;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
  a.download = `Notas-${safe}.csv`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 0);
}

/* ----------------------------- Alumno: Mi curso ---------------------------- */
async function renderCourseSpaceView() {
  const token = ++aulaRenderToken;
  const stale = () => token !== aulaRenderToken || currentMode !== "course";
  const cloud = await aulaReady("Mi curso", "Mi curso", "Inicia sesión para ver tu curso.", stale);
  if (!cloud || stale()) return;
  let space;
  try { space = await aulaRpc("my_course_space"); }
  catch (err) {
    if (stale()) return;
    mainContainer.innerHTML = aulaMessage("Mi curso", "No se pudo cargar tu curso", `<p>${escapeHtml(err.message)}</p>`,
      '<button type="button" class="action-btn is-accent" data-aula-retry>Reintentar</button>');
    mainContainer.querySelector("[data-aula-retry]").addEventListener("click", renderCourseSpaceView);
    return;
  }
  if (stale()) return;
  const course = cloud.getCourse ? cloud.getCourse() : null;
  if (!space || !course) {
    mainContainer.innerHTML = aulaMessage("Mi curso", "Aún no estás en un curso",
      "<p>Pídele el código a tu profesor y únete desde «Mi cuenta». Ahí verás sus anuncios, el material y tus notas.</p>",
      '<button type="button" class="action-btn is-accent" data-aula-account>Unirme a un curso</button>');
    mainContainer.querySelector("[data-aula-account]").addEventListener("click", () => cloud.openModal());
    return;
  }
  const posts = space.posts || [];
  const materials = space.materials || [];
  const myGrades = space.grades || [];
  const avg = gradeAverage(myGrades.map(g => (g.value === null ? null : Number(g.value))));
  const tasks = typeof assignmentsCardHtml === "function" ? assignmentsCardHtml() : "";

  mainContainer.innerHTML = aulaShell(
    viewHeadHtml({
      back: "#/prueba",
      kicker: "Mi curso",
      title: course.label || course.code,
      lede: course.school_name ? escapeHtml(course.school_name) : course.teacher_name ? `Prof. ${escapeHtml(course.teacher_name)}` : ""
    }), `
    <nav class="aula-tabs" aria-label="Secciones">
      <a class="aula-tab" href="#aula-anuncios">Anuncios</a>
      <a class="aula-tab" href="#aula-material">Material</a>
      <a class="aula-tab" href="#aula-notas">Mis notas</a>
    </nav>
    ${tasks}
    <section class="file-folder" id="aula-anuncios">
      <h3 class="file-heading"><span>Anuncios</span><span>${posts.length}</span></h3>
      ${posts.length ? `<div class="aula-posts">${posts.map(p => aulaPostHtml(p, false)).join("")}</div>` : '<p class="empty-stat">Tu profesor aún no publica anuncios.</p>'}
    </section>
    <section class="file-folder" id="aula-material">
      <h3 class="file-heading"><span>Material</span><span>${materials.length}</span></h3>
      ${aulaMaterialsHtml(materials, false)}
    </section>
    <section class="file-folder" id="aula-notas">
      <h3 class="file-heading"><span>Mis notas</span><span>${avg === null ? "Sin notas aún" : `Promedio ${fmtGrade(avg)}`}</span></h3>
      ${myGrades.length ? `
        <ul class="aula-mygrades">
          ${myGrades.map(g => {
            const v = g.value === null ? null : Number(g.value);
            const meta = [g.subject, g.taken_on ? aulaDay(g.taken_on) : ""].filter(Boolean).join(" · ");
            return `<li><span><strong>${escapeHtml(g.title)}</strong>${meta ? `<small>${escapeHtml(meta)}</small>` : ""}</span>${v === null ? '<span class="tp-muted">Pendiente</span>' : `<span class="aula-grade is-big${gradeClass(v)}">${fmtGrade(v)}</span>`}</li>`;
          }).join("")}
        </ul>` : '<p class="empty-stat">Aún no hay evaluaciones con nota.</p>'}
    </section>`);

  mainContainer.onclick = async e => {
    const tab = e.target.closest('a.aula-tab[href^="#aula-"]');
    if (tab) {
      e.preventDefault();
      const el = document.getElementById(tab.getAttribute("href").slice(1));
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    const fileBtn = e.target.closest("[data-aula-file]");
    if (fileBtn) {
      fileBtn.disabled = true;
      try { await aulaOpenFile(fileBtn.getAttribute("data-aula-file")); }
      catch (err) { fileBtn.textContent = "No se pudo abrir"; }
      fileBtn.disabled = false;
    }
  };
}

// Tarjeta «Mi curso» en la portada de la prueba (alumnos con curso).
function courseEntryCardHtml(i) {
  const cloud = aulaCloud();
  const course = cloud && cloud.getCourse ? cloud.getCourse() : null;
  if (!course || (cloud.isTeacher && cloud.isTeacher())) return "";
  return rowLinkHtml("#/curso", "M8.5 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM3.5 19a5 5 0 0 1 10 0M15.5 11a2.5 2.5 0 1 0 0-5M17 14.5a4.5 4.5 0 0 1 3.5 4.5",
    "Mi curso", `Anuncios, material y notas${course.label ? ` de ${course.label}` : ""}`);
}

/* ------------------------- Solicitud de profesor --------------------------- */
async function renderTeacherRequestView() {
  const token = ++aulaRenderToken;
  const stale = () => token !== aulaRenderToken || currentMode !== "teacherRequest";
  const kicker = "Profesores";
  const title = "Cuenta de profesor";
  const cloud = await aulaReady(kicker, title, "Inicia sesión con tu correo y luego completas la solicitud de profesor.", stale,
    () => aulaStore(AULA_WANTS_TEACHER_KEY, "1"));
  if (!cloud || stale()) return;
  if (cloud.isTeacher()) {
    mainContainer.innerHTML = aulaMessage(kicker, "Ya eres profesor", "<p>Tu cuenta de profesor está activa.</p>",
      '<a class="action-btn is-accent" href="#/profe" data-route="">Ir a mis cursos</a>');
    return;
  }
  let req = null;
  try { const rows = await aulaRpc("my_teacher_request"); req = Array.isArray(rows) ? rows[0] || null : rows; } catch (_) {}
  if (stale()) return;

  const intro = `
    <ul class="aula-perks">
      <li>Crea cursos y comparte un código con tus alumnos.</li>
      <li>Publica anuncios y sube guías, presentaciones o enlaces.</li>
      <li>Pon notas de 1,0 a 7,0 y sigue el avance de cada alumno en la PAES.</li>
    </ul>`;
  const status = req && req.status === "pending" ? `
    <div class="aula-status is-pending" role="status">
      <strong>Solicitud en revisión</strong>
      <p>La enviaste ${escapeHtml(aulaWhen(req.created_at)).toLowerCase()} como ${escapeHtml(req.full_name)} (${escapeHtml(req.school)}). Te avisaremos por correo cuando la revisemos; normalmente toma uno o dos días hábiles.</p>
    </div>` : req && req.status === "rejected" ? `
    <div class="aula-status is-rejected" role="status">
      <strong>No pudimos aprobar tu solicitud</strong>
      <p>Revisa que los datos de tu colegio sean correctos y vuelve a enviarla, o escríbenos.</p>
    </div>` : "";
  const showForm = !req || req.status !== "pending";
  mainContainer.innerHTML = aulaShell(viewHeadHtml({ back: "#/", backLabel: "Inicio", kicker, title,
    lede: "Para que los datos de tus alumnos estén seguros, revisamos cada cuenta de profesor antes de activarla." }), `
    ${status}
    ${intro}
    ${showForm ? `
    <form class="aula-form" id="aula-req-form" novalidate>
      <label for="aula-req-name">Tu nombre completo</label>
      <input id="aula-req-name" name="name" maxlength="80" autocomplete="name" required value="${escapeHtml(req ? req.full_name : "")}" placeholder="Ej: María José Pérez">
      <label for="aula-req-school">Colegio, liceo o preuniversitario</label>
      <input id="aula-req-school" name="school" maxlength="120" required value="${escapeHtml(req ? req.school : "")}" placeholder="Ej: Liceo Bicentenario de Colina">
      <label for="aula-req-subject">Asignatura (opcional)</label>
      <input id="aula-req-subject" name="subject" maxlength="80" placeholder="Ej: Matemática">
      <label for="aula-req-note">Algo más que debamos saber (opcional)</label>
      <textarea id="aula-req-note" name="note" rows="3" maxlength="300" placeholder="Ej: hago clases en 3° y 4° medio"></textarea>
      <div class="aula-form-row"><span class="aula-hint">Lo revisa una persona del equipo de Jitaku.</span><button type="submit" class="action-btn is-accent">Enviar solicitud</button></div>
      <p class="form-message" id="aula-req-msg" role="status" aria-live="polite"></p>
    </form>` : `<div class="stats-actions"><a class="action-btn" href="#/prueba" data-route="">Mientras tanto, practicar</a></div>`}`);

  const form = document.getElementById("aula-req-form");
  if (form) form.addEventListener("submit", async e => {
    e.preventDefault();
    const msg = document.getElementById("aula-req-msg");
    if (form.name.value.trim().length < 3) { msg.textContent = "Escribe tu nombre completo."; form.name.focus(); return; }
    if (form.school.value.trim().length < 3) { msg.textContent = "Escribe dónde haces clases."; form.school.focus(); return; }
    const btn = form.querySelector("button[type=submit]");
    btn.disabled = true;
    msg.textContent = "Enviando…";
    try {
      const res = await aulaRpc("request_teacher", { p_name: form.name.value, p_school: form.school.value, p_subject: form.subject.value, p_note: form.note.value });
      if (res === "approved" && cloud.reloadProfile) await cloud.reloadProfile();
      renderTeacherRequestView();
    } catch (err) { msg.textContent = err.message; btn.disabled = false; }
  });
}

/* ------------------------------- Administración ---------------------------- */
async function renderAdminView() {
  const token = ++aulaRenderToken;
  const stale = () => token !== aulaRenderToken || currentMode !== "admin";
  const kicker = "Administración";
  const title = "Solicitudes de profesor";
  const cloud = await aulaReady(kicker, title, "Inicia sesión con tu cuenta de administrador.", stale);
  if (!cloud || stale()) return;
  if (!cloud.isAdmin || !cloud.isAdmin()) {
    mainContainer.innerHTML = aulaMessage(kicker, title, "<p>Esta sección es solo para el equipo de Jitaku.</p>");
    return;
  }
  let rows;
  try { rows = await aulaRpc("admin_teacher_requests"); }
  catch (err) {
    if (stale()) return;
    mainContainer.innerHTML = aulaMessage(kicker, title, `<p>${escapeHtml(err.message)}</p>`);
    return;
  }
  if (stale()) return;
  const pending = rows.filter(r => r.status === "pending");
  const label = { pending: "Pendiente", approved: "Aprobada", rejected: "Rechazada" };
  const card = r => `
    <li class="aula-req is-${r.status}">
      <div class="aula-req-main">
        <strong>${escapeHtml(r.full_name)}</strong>
        <span>${escapeHtml(r.school)}${r.subject ? ` · ${escapeHtml(r.subject)}` : ""}</span>
        <small>${escapeHtml(r.email || "")} · ${escapeHtml(aulaWhen(r.created_at))}</small>
        ${r.note ? `<p>${escapeHtml(r.note)}</p>` : ""}
      </div>
      <div class="aula-req-actions">
        <span class="aula-req-status">${label[r.status] || r.status}</span>
        ${r.status !== "approved" ? `<button type="button" class="action-btn is-accent" data-decide="${r.user_id}" data-approve="1">Aprobar</button>` : ""}
        ${r.status === "pending" ? `<button type="button" class="action-btn" data-decide="${r.user_id}" data-approve="0">Rechazar</button>` : ""}
      </div>
    </li>`;
  const schoolsHtml = typeof adminSchoolsSectionHtml === "function" ? await adminSchoolsSectionHtml() : "";
  if (stale()) return;
  mainContainer.innerHTML = aulaShell(viewHeadHtml({ back: "#/", backLabel: "Inicio", kicker, title: "Administración de Jitaku",
    lede: `${pending.length} solicitud${pending.length === 1 ? "" : "es"} de profesor pendiente${pending.length === 1 ? "" : "s"}` }), `
    ${schoolsHtml}
    <section class="file-folder">
      <h3 class="file-heading"><span>Solicitudes de profesor</span><span>${rows.length}</span></h3>
      <p class="form-message" id="aula-admin-msg" role="status" aria-live="polite"></p>
      ${rows.length ? `<ul class="aula-reqs">${rows.map(card).join("")}</ul>` : '<p class="empty-stat">No hay solicitudes todavía.</p>'}
    </section>`);
  if (typeof adminSchoolsBind === "function") adminSchoolsBind(renderAdminView);
  mainContainer.onclick = async e => {
    const btn = e.target.closest("[data-decide]");
    if (!btn) return;
    btn.disabled = true;
    try {
      await aulaRpc("admin_decide_teacher", { p_user: btn.getAttribute("data-decide"), p_approve: btn.getAttribute("data-approve") === "1" });
      renderAdminView();
    } catch (err) {
      btn.disabled = false;
      document.getElementById("aula-admin-msg").textContent = err.message;
    }
  };
}
