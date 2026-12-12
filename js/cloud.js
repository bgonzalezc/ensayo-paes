"use strict";

/* ============================================================================
   CUENTAS Y PROGRESO EN LA NUBE (Supabase)
   Se activa solo si js/config.js tiene supabaseUrl y supabaseAnonKey.
   Sin sesión, la app sigue guardando en el navegador como siempre.
   ============================================================================ */

// Une dos copias del progreso sin perder intentos de ninguna.
function mergeStores(local, remote) {
  if (!remote || typeof remote !== "object") return local;
  const merged = JSON.parse(JSON.stringify(local));
  const keyOf = rec => `${rec.date}|${rec.score}|${rec.total}`;

  Object.keys(Object.assign({}, local.history, remote.history)).forEach(bucket => {
    const seen = new Set();
    const all = [].concat(local.history?.[bucket] || [], remote.history?.[bucket] || [])
      .filter(rec => rec && rec.date && !seen.has(keyOf(rec)) && seen.add(keyOf(rec)))
      .sort((a, b) => String(a.date).localeCompare(String(b.date)));
    // Numeración: el mayor contador de los dos dispositivos, más los intentos que
    // solo estaban en el otro (por ejemplo, un ensayo hecho en el celular y otro en el computador).
    const lh = local.history?.[bucket] || [];
    const rh = remote.history?.[bucket] || [];
    const lc = Math.max((local.counters || {})[bucket] || 0, lh.length);
    const rc = Math.max((remote.counters || {})[bucket] || 0, rh.length);
    const extra = Math.max(0, all.length - Math.max(lh.length, rh.length));
    const total = Math.max(lc, rc) + extra;
    merged.counters = merged.counters || {};
    merged.counters[bucket] = total;
    const kept = all.slice(-MAX_HISTORY_PER_BUCKET).map(rec => Object.assign({}, rec));
    kept.forEach((rec, i) => { rec.n = total - (kept.length - 1 - i); });
    merged.history[bucket] = kept;
  });

  const stats = Object.assign({}, remote.questionStats || {});
  Object.entries(local.questionStats || {}).forEach(([id, st]) => {
    if (!stats[id] || (st.attempts || 0) >= (stats[id].attempts || 0)) stats[id] = st;
  });
  merged.questionStats = stats;

  // Las sesiones en curso del dispositivo actual tienen prioridad.
  merged.activeQuizzes = Object.assign({}, remote.activeQuizzes || {}, local.activeQuizzes || {});
  merged.activeSimulation = local.activeSimulation || remote.activeSimulation || null;
  merged.preferences = Object.assign({}, remote.preferences || {}, local.preferences || {});
  merged.bookRead = Object.assign({}, remote.bookRead || {}, local.bookRead || {});
  // Nivel por eje: gana la copia con más preguntas respondidas.
  const levels = Object.assign({}, remote.levels || {});
  Object.entries(local.levels || {}).forEach(([k, lv]) => {
    if (!levels[k] || (lv.n || 0) >= (levels[k].n || 0)) levels[k] = lv;
  });
  merged.levels = levels;
  // Plan de estudio: gana el más reciente; si es el mismo plan, se suman las tareas hechas.
  const lp = local.plan, rp = remote.plan;
  if (lp && rp && lp.createdAt === rp.createdAt && lp.updatedAt === rp.updatedAt) {
    const plan = JSON.parse(JSON.stringify(lp));
    Object.entries(rp.weeks || {}).forEach(([k, w]) => {
      if (!plan.weeks[k]) { plan.weeks[k] = w; return; }
      plan.weeks[k].tasks.forEach(t => {
        const other = (w.tasks || []).find(o => o.id === t.id);
        if (other && other.done && !t.done) { t.done = true; t.doneAt = other.doneAt; }
      });
    });
    merged.plan = plan;
  } else {
    merged.plan = (lp && rp) ? ((lp.updatedAt || 0) >= (rp.updatedAt || 0) ? lp : rp) : (lp || rp || null);
  }
  // Rachas: se juntan los días de ambas copias.
  const days = Object.assign({}, remote.activeDays || {});
  Object.entries(local.activeDays || {}).forEach(([d, n]) => { days[d] = Math.max(days[d] || 0, n); });
  merged.activeDays = days;
  merged.restDays = Object.assign({}, remote.restDays || {}, local.restDays || {});
  const checked = [local.streakCheckedTo, remote.streakCheckedTo].filter(Boolean).sort();
  if (checked.length) merged.streakCheckedTo = checked[checked.length - 1];
  merged.goal = local.goal || remote.goal || null;
  const ld = local.diagnostic, rd = remote.diagnostic;
  merged.diagnostic = (ld && rd) ? ((ld.startedAt || 0) >= (rd.startedAt || 0) ? ld : rd) : (ld || rd || null);
  return merged;
}

const JitakuCloud = (function () {
  const cfg = typeof JITAKU_CONFIG !== "undefined" ? JITAKU_CONFIG : {};
  const enabled = Boolean(cfg.supabaseUrl && cfg.supabaseAnonKey);
  const SUPABASE_CDN = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/+esm";
  let client = null;
  let user = null;
  let syncTimer = null;
  let syncing = false;
  let status = "";
  let ready = null; // promesa que se resuelve cuando la sesión ya se revisó
  let loginIntro = "";
  // Inicio de sesión con código de 6 dígitos enviado al correo
  let otpEmail = "";
  let otpSentAt = 0;
  const OTP_LENGTH = Number(cfg.otpLength) || 6; // largo del código (Supabase: Email OTP Length)
  const RESEND_SECONDS = 60;
  // Perfil (rol y curso) del usuario con sesión
  let profile = null;
  let course = null;
  let schools = []; // colegios de la cuenta: [{school_id, name, role}]
  let profileReady = null;
  let resolved = !enabled;   // ¿ya se sabe si hay sesión?
  let pendingJoin = "";
  const WANTS_TEACHER_KEY = "jitaku-quiero-profe";
  function wantsTeacher() {
    try { return window.localStorage.getItem(WANTS_TEACHER_KEY) === "1"; } catch (_) { return false; }
  }
  let leaveArmed = false;

  function setStatus(text) {
    status = text;
    const el = document.getElementById("account-status");
    if (el) el.textContent = text;
  }

  function renderAccountButton() {
    const btn = document.getElementById("account-btn");
    if (!btn) return;
    btn.textContent = user ? "Mi cuenta" : "Iniciar sesión";
    const footer = document.getElementById("site-footer");
    if (footer) {
      footer.textContent = user
        ? `Jitaku · Preparación PAES. Tu avance se guarda en tu cuenta (${user.email}).`
        : "Jitaku · Preparación PAES. Inicia sesión para guardar tu avance en la nube.";
    }
  }

  function closeModal() {
    const modal = document.getElementById("account-modal");
    if (modal) modal.remove();
  }

  function openModal(intro = "") {
    const wasOpen = Boolean(document.getElementById("account-modal"));
    closeModal();
    loginIntro = typeof intro === "string" ? intro : "";
    const modal = document.createElement("div");
    modal.id = "account-modal";
    // si la ventana ya estaba abierta (p. ej., del correo al código), no se vuelve a animar
    modal.className = "account-modal" + (wasOpen ? " is-instant" : "");
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "account-title");
    modal.innerHTML = user ? `
      <div class="account-card">
        <h2 id="account-title">Mi cuenta</h2>
        <p>Sesión iniciada como <strong>${escapeHtml(user.email || "")}</strong>.</p>
        ${planLineHtml()}
        <p class="account-status" id="account-status" role="status">${escapeHtml(status)}</p>
        ${courseSectionHtml()}
        <div class="account-actions">
          <button type="button" class="action-btn" id="btn-sync-now">Sincronizar ahora</button>
          <button type="button" class="action-btn" id="btn-logout">Cerrar sesión</button>
          <button type="button" class="action-btn is-accent" data-close>Listo</button>
        </div>
      </div>` : `
      <div class="account-card">
        <h2 id="account-title">Inicia sesión en Jitaku</h2>
        <div class="account-role" role="radiogroup" aria-label="¿Cómo usarás Jitaku?">
          <button type="button" role="radio" data-role="student" aria-checked="${wantsTeacher() ? "false" : "true"}">Soy estudiante</button>
          <button type="button" role="radio" data-role="teacher" aria-checked="${wantsTeacher() ? "true" : "false"}">Soy profesor</button>
        </div>
        <p data-role-text="student"${wantsTeacher() ? " hidden" : ""}>${escapeHtml(loginIntro || "Guarda tu avance en la nube y continúa desde cualquier dispositivo.")}</p>
        <p data-role-text="teacher"${wantsTeacher() ? "" : " hidden"}>Entra con tu correo y luego completa una solicitud corta. Revisamos cada cuenta de profesor antes de activarla, para cuidar los datos de los alumnos.</p>
        ${cfg.googleLogin ? '<button type="button" class="action-btn is-accent account-google" id="btn-google">Continuar con Google</button>' : ""}
        ${otpEmail ? `
        <form id="otp-form" class="account-form">
          <label for="otp-input">Escribe el código de ${OTP_LENGTH} dígitos que enviamos a <strong>${escapeHtml(otpEmail)}</strong></label>
          <input id="otp-input" class="otp-input" name="token" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="${OTP_LENGTH}" placeholder="${"0".repeat(OTP_LENGTH)}" required aria-describedby="account-status">
          <button type="submit" class="action-btn is-accent">Entrar</button>
        </form>
        <div class="otp-links">
          <button type="button" class="link-btn" id="btn-otp-resend">Reenviar código</button>
          <button type="button" class="link-btn" id="btn-otp-change">Usar otro correo</button>
        </div>` : `
        <form id="email-form" class="account-form">
          <label for="email-input">Tu correo</label>
          <input id="email-input" type="email" name="email" autocomplete="email" placeholder="tu@correo.cl" required>
          <button type="submit" class="action-btn is-accent">Enviarme un código</button>
        </form>`}
        <p class="account-status" id="account-status" role="status">${escapeHtml(status)}</p>
        <p class="account-note account-legal">Al continuar aceptas los <a href="#/terminos" data-route="" data-close>Términos y condiciones</a> y la <a href="#/privacidad" data-route="" data-close>Política de privacidad</a>.</p>
        <div class="account-actions">
          <button type="button" class="action-btn" data-close>Cerrar</button>
        </div>
      </div>`;

    modal.addEventListener("click", e => {
      if (e.target === modal || e.target.closest("[data-close]")) closeModal();
      const role = e.target.closest("[data-role]");
      if (role) {
        const teacher = role.getAttribute("data-role") === "teacher";
        try {
          if (teacher) window.localStorage.setItem(WANTS_TEACHER_KEY, "1");
          else window.localStorage.removeItem(WANTS_TEACHER_KEY);
        } catch (_) {}
        modal.querySelectorAll("[data-role]").forEach(b => b.setAttribute("aria-checked", String(b === role)));
        modal.querySelectorAll("[data-role-text]").forEach(p => { p.hidden = p.getAttribute("data-role-text") !== (teacher ? "teacher" : "student"); });
      }
    });
    modal.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    document.body.appendChild(modal);

    const redirectTo = window.location.origin + window.location.pathname;
    const google = modal.querySelector("#btn-google");
    if (google) google.addEventListener("click", async () => {
      setStatus("Abriendo Google…");
      const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo } });
      if (error) setStatus("No se pudo iniciar sesión con Google. Intenta con tu correo.");
    });
    const sendCode = async email => {
      setStatus("Enviando código…");
      const { error } = await client.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: redirectTo } });
      if (error) {
        const wait = /seconds|rate/i.test(error.message || "");
        setStatus(wait ? "Espera un momento antes de pedir otro código." : "No se pudo enviar el código. Revisa el correo e intenta de nuevo.");
        return false;
      }
      otpEmail = email;
      otpSentAt = Date.now();
      return true;
    };
    const emailForm = modal.querySelector("#email-form");
    if (emailForm) emailForm.addEventListener("submit", async e => {
      e.preventDefault();
      const email = emailForm.email.value.trim().toLowerCase();
      if (await sendCode(email)) {
        status = `Te enviamos un código a ${email}. Puede tardar un minuto; revisa también spam.`;
        openModal(loginIntro);
      }
    });
    const otpForm = modal.querySelector("#otp-form");
    if (otpForm) {
      const input = otpForm.token;
      let verifying = false;
      const verify = async () => {
        const token = input.value.replace(/\D/g, "");
        if (token.length !== OTP_LENGTH || verifying) return;
        verifying = true;
        setStatus("Verificando…");
        const { error } = await client.auth.verifyOtp({ email: otpEmail, token, type: "email" });
        verifying = false;
        if (error) {
          // Supabase usa el mismo error para código equivocado o vencido
          setStatus("Código incorrecto o vencido. Revísalo o toca «Reenviar código».");
          input.select();
          return;
        }
        otpEmail = "";
        status = "";
        closeModal();
      };
      // solo números; al completar los dígitos, entra solo
      input.addEventListener("input", () => {
        input.value = input.value.replace(/\D/g, "").slice(0, OTP_LENGTH);
        if (input.value.length === OTP_LENGTH) verify();
      });
      otpForm.addEventListener("submit", e => { e.preventDefault(); verify(); });
      const resend = modal.querySelector("#btn-otp-resend");
      const tick = () => {
        const left = Math.max(0, RESEND_SECONDS - Math.floor((Date.now() - otpSentAt) / 1000));
        resend.disabled = left > 0;
        resend.textContent = left > 0 ? `Reenviar código (${left} s)` : "Reenviar código";
        if (left > 0 && document.body.contains(resend)) setTimeout(tick, 1000);
      };
      tick();
      resend.addEventListener("click", async () => {
        if (await sendCode(otpEmail)) { setStatus(`Te enviamos un código nuevo a ${otpEmail}.`); tick(); }
      });
      modal.querySelector("#btn-otp-change").addEventListener("click", () => { otpEmail = ""; status = ""; openModal(loginIntro); });
    }
    const joinForm = modal.querySelector("#join-form");
    if (joinForm) joinForm.addEventListener("submit", async e => {
      e.preventDefault();
      const btn = joinForm.querySelector("button[type=submit]");
      btn.disabled = true;
      setStatus("Uniéndote al curso…");
      const { data, error } = await client.rpc("join_course", { p_code: joinForm.code.value, p_name: joinForm.name.value });
      btn.disabled = false;
      if (error) { setStatus(error.message || "No se pudo unir al curso."); return; }
      const row = Array.isArray(data) ? data[0] : data;
      pendingJoin = "";
      await loadProfile();
      status = `¡Listo! Te uniste a «${(row && row.label) || joinForm.code.value.toUpperCase()}»` +
        (row && row.discount_pct ? ` y tienes ${row.discount_pct} % de descuento en los pases.` : ".");
      openModal();
    });
    const leaveBtn = modal.querySelector("#btn-leave-course");
    if (leaveBtn) leaveBtn.addEventListener("click", async () => {
      if (!leaveArmed) {
        leaveArmed = true;
        leaveBtn.textContent = "¿Seguro? Toca de nuevo para salir del curso";
        leaveBtn.classList.add("is-danger");
        return;
      }
      leaveArmed = false;
      const { error } = await client.rpc("leave_course");
      if (error) { setStatus("No se pudo salir del curso. Inténtalo de nuevo."); return; }
      await loadProfile();
      status = "Saliste del curso. Tu profesor ya no ve tu progreso.";
      openModal();
    });
    const syncBtn = modal.querySelector("#btn-sync-now");
    if (syncBtn) syncBtn.addEventListener("click", () => pullAndMerge());
    const logout = modal.querySelector("#btn-logout");
    if (logout) logout.addEventListener("click", async () => {
      await pushNow();
      await client.auth.signOut();
      closeModal();
    });

    const first = modal.querySelector("#otp-input") || modal.querySelector("input, button");
    if (first) first.focus();
  }

  /* Ingreso desde la página #/ingresar (sin ventana). Devuelven {ok, message}. */
  const loginRedirect = () => window.location.origin + window.location.pathname;
  async function requestCode(email) {
    if (ready) await ready;
    if (!client) return { ok: false, message: "No se pudo conectar con Jitaku. Revisa tu internet e inténtalo de nuevo." };
    const { error } = await client.auth.signInWithOtp({ email, options: { shouldCreateUser: true, emailRedirectTo: loginRedirect() } });
    if (error) {
      const wait = /seconds|rate/i.test(error.message || "");
      return { ok: false, message: wait ? "Espera un momento antes de pedir otro código." : "No se pudo enviar el código. Revisa el correo e intenta de nuevo." };
    }
    return { ok: true };
  }
  async function confirmCode(email, token) {
    if (!client) return { ok: false, message: "No se pudo conectar con Jitaku." };
    const { error } = await client.auth.verifyOtp({ email, token, type: "email" });
    // Supabase usa el mismo error para código equivocado o vencido
    return error ? { ok: false, message: "Código incorrecto o vencido. Revísalo o toca «Reenviar código»." } : { ok: true };
  }
  async function googleLogin() {
    if (!client) return { ok: false, message: "No se pudo conectar con Jitaku." };
    const { error } = await client.auth.signInWithOAuth({ provider: "google", options: { redirectTo: loginRedirect() } });
    return error ? { ok: false, message: "No se pudo iniciar sesión con Google. Intenta con tu correo." } : { ok: true };
  }
  async function signOut() {
    if (!client) return;
    await pushNow();
    await client.auth.signOut();
  }

  // Plan de la cuenta (gratis o pase) dentro de «Mi cuenta».
  function planLineHtml() {
    if (typeof Access === "undefined") return "";
    const st = Access.status();
    if (st.kind === "pass" && st.plan === "school") return `<p class="account-plan is-pass">Acceso completo con la licencia de tu colegio, hasta el <strong>${escapeHtml(untilText(st.until))}</strong>.</p>`;
    if (st.kind === "pass") return `<p class="account-plan is-pass">Pase activo hasta el <strong>${escapeHtml(untilText(st.until))}</strong>.</p>`;
    if (st.kind !== "free") return "";
    return `<p class="account-plan">Plan gratis. <a href="#/planes" data-route="" data-close>Ver planes</a></p>`;
  }

  // Curso del estudiante (o acceso al panel, si es profesor) dentro de «Mi cuenta».
  function courseSectionHtml() {
    leaveArmed = false;
    if (profile && profile.role === "teacher") {
      return `
        <div class="account-course is-teacher">
          <p class="account-course-kicker">Cuenta de profesor</p>
          <p>Tus cursos, anuncios, material y notas están en tu aula. Con «Modo estudiante» (arriba) puedes practicar como alumno.</p>
          <a class="action-btn is-accent" href="#/profe" data-route="" data-close>Abrir mi aula</a>
          ${schools.filter(x => x.role === "admin").map(x => `<a class="action-btn account-course-open" href="#/colegio/${encodeURIComponent(x.school_id)}" data-route="" data-close>Administrar ${escapeHtml(x.name)}</a>`).join("")}
          ${adminLinkHtml()}
        </div>`;
    }
    if (course) {
      return `
        <div class="account-course">
          <p class="account-course-kicker">Tu curso</p>
          <p><strong>${escapeHtml(course.label || course.code)}</strong>${course.school_name ? ` · ${escapeHtml(course.school_name)}` : course.teacher_name ? ` · prof. ${escapeHtml(course.teacher_name)}` : ""}</p>
          <a class="action-btn is-accent account-course-open" href="#/curso" data-route="" data-close>Abrir mi curso</a>
          ${course.school_name ? `
          <p class="account-note">Tu colegio te agregó a este curso con tu correo. Tus profesores y la administración del colegio ven tu nombre, tu progreso en Jitaku y tus notas. Para cualquier cambio, habla con tu colegio.</p>` : `
          <p class="account-note">Tu profesor puede ver tu nombre, tu progreso en Jitaku y las notas que te pone, pero no tu correo.</p>
          <button type="button" class="link-btn" id="btn-leave-course">Salir del curso</button>`}
        </div>${adminLinkHtml()}`;
    }
    const name = profile && profile.display_name && profile.course_code ? profile.display_name : "";
    return `
      <form id="join-form" class="account-form account-course">
        <p class="account-course-kicker">Unirme a un curso</p>
        <label for="join-name">Tu nombre y apellido</label>
        <input id="join-name" name="name" autocomplete="name" maxlength="60" required placeholder="Ej: Camila Rojas" value="${escapeHtml(name)}">
        <label for="code-input">Código que te dio tu profesor</label>
        <input id="code-input" name="code" autocomplete="off" autocapitalize="characters" placeholder="Ej: JTK-7QK2MP" maxlength="32" required value="${escapeHtml(pendingJoin)}">
        <p class="account-note">Al unirte, tu profesor podrá ver tu nombre y tu progreso (no tu correo). Puedes salir cuando quieras. El curso también te da descuento en los pases. <a href="#/privacidad" data-route="" data-close>Más sobre tu privacidad</a>.</p>
        <button type="submit" class="action-btn">Unirme al curso</button>
      </form>
      <p class="account-note account-teacher-link">¿Haces clases? <a href="#/soy-profe" data-route="" data-close>Pide una cuenta de profesor</a>.</p>${adminLinkHtml()}`;
  }

  function adminLinkHtml() {
    return profile && profile.is_admin ? '<p class="account-note"><a href="#/admin" data-route="" data-close>Solicitudes de profesor (administración)</a></p>' : "";
  }

  async function loadProfile() {
    if (!client || !user) {
      profile = null; course = null; schools = [];
      if (client && typeof Access !== "undefined") Access.set({}); // sin sesión: plan gratis
      if (client && typeof saveMyAssignments === "function") saveMyAssignments(null, null);
      window.dispatchEvent(new CustomEvent("jitaku:profile"));
      return;
    }
    // Invitaciones de un colegio (por correo): vincula la cuenta antes de leer el perfil.
    try {
      const claim = await client.rpc("claim_school_invites");
      schools = claim && !claim.error && Array.isArray(claim.data) ? claim.data : [];
    } catch (_) { schools = []; }
    const { data } = await client.from("profiles").select("role,display_name,course_code,is_admin").eq("id", user.id).maybeSingle();
    profile = data || null;
    course = null;
    if (profile && profile.course_code && profile.role !== "teacher") {
      const res = await client.rpc("my_course");
      const row = res && Array.isArray(res.data) ? res.data[0] : null;
      course = row || { code: profile.course_code, label: "", teacher_name: "" };
    }
    // Tareas del profesor (si la función aún no existe en el servidor, no pasa nada).
    if (typeof saveMyAssignments === "function") {
      if (course) {
        const tasks = await client.rpc("my_assignments");
        if (tasks && !tasks.error && Array.isArray(tasks.data)) saveMyAssignments(user.id, tasks.data);
      } else {
        saveMyAssignments(user.id, null);
      }
    }
    if (typeof Access !== "undefined") {
      const pass = await client.rpc("my_pass");
      const p = pass && !pass.error && Array.isArray(pass.data) ? pass.data[0] : null;
      Access.set({
        userId: user.id,
        teacher: Boolean(profile && profile.role === "teacher"),
        passUntil: p ? p.ends_at : null,
        plan: p ? p.plan : null,
        discount: course && course.discount_pct ? course.discount_pct : 0
      });
    }
    window.dispatchEvent(new CustomEvent("jitaku:profile"));
  }

  // Ventana simple con un mensaje (misma apariencia que la de la cuenta).
  function notice(title, html, actions = "") {
    closeModal();
    const modal = document.createElement("div");
    modal.id = "account-modal";
    modal.className = "account-modal";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    modal.setAttribute("aria-labelledby", "account-title");
    modal.innerHTML = `
      <div class="account-card">
        <h2 id="account-title">${escapeHtml(title)}</h2>
        ${html}
        <div class="account-actions">${actions}<button type="button" class="action-btn is-accent" data-close>Entendido</button></div>
      </div>`;
    modal.addEventListener("click", e => {
      if (e.target === modal || e.target.closest("[data-close]")) closeModal();
      if (e.target.closest("[data-open-account]")) openModal();
    });
    modal.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });
    document.body.appendChild(modal);
    const btn = modal.querySelector("[data-close]");
    if (btn) btn.focus();
  }

  /* Descarga protegida: el archivo está en un espacio privado de Supabase
     (bucket «libros»). Solo quien tiene un pase vigente (o es profesor)
     obtiene un enlace temporal; las reglas de seguridad lo exigen en el
     servidor, no solo aquí. */
  async function downloadProtected(path, filename) {
    if (!enabled) {
      notice("Descarga no disponible", "<p>La descarga del libro necesita la conexión con las cuentas de Jitaku.</p>");
      return;
    }
    if (ready) await ready;
    if (!client) {
      notice("Sin conexión", "<p>No se pudo conectar con Jitaku. Revisa tu internet e inténtalo de nuevo.</p>");
      return;
    }
    if (!user) {
      openModal("Para descargar el libro, inicia sesión con la cuenta que tiene tu pase.");
      return;
    }
    const allowed = await client.rpc("can_download_books");
    if (allowed.error || allowed.data !== true) {
      notice("La descarga es parte del pase", `
        <p>El libro en PDF se descarga con un <strong>pase vigente</strong> de Jitaku (2 semanas, 1 mes o 6 meses). Mientras tanto, puedes leerlo completo aquí, en la app.</p>
        <p>Si eres estudiante de un curso con código, canjéalo en <strong>Mi cuenta</strong> para tener el descuento.</p>`,
        '<button type="button" class="action-btn" data-open-account>Mi cuenta</button>');
      return;
    }
    const { data, error } = await client.storage.from("libros").createSignedUrl(path, 120, { download: filename });
    if (error || !data || !data.signedUrl) {
      notice("No se pudo preparar la descarga", "<p>Inténtalo de nuevo en unos minutos. Si el problema sigue, avísale a tu profesor.</p>");
      return;
    }
    window.location.assign(data.signedUrl);
  }

  async function pushNow() {
    if (!client || !user || syncing) return;
    syncing = true;
    try {
      const { error } = await client.from("progress").upsert({
        user_id: user.id,
        exam_key: EXAM.key,
        data: appStore,
        updated_at: new Date().toISOString()
      });
      setStatus(error ? "No se pudo sincronizar; se reintentará." : `Sincronizado ${new Date().toLocaleTimeString("es-CL")}.`);
    } finally {
      syncing = false;
    }
  }

  async function pullAndMerge() {
    if (!client || !user) return;
    setStatus("Sincronizando…");
    const { data, error } = await client.from("progress")
      .select("data").eq("user_id", user.id).eq("exam_key", EXAM.key).maybeSingle();
    if (error) { setStatus("No se pudo leer tu progreso en la nube."); return; }
    // La racha junta los días de todas las pruebas de la cuenta.
    try {
      const all = await client.from("progress")
        .select("exam_key,days:data->activeDays,rest:data->restDays").eq("user_id", user.id);
      if (!all.error && Array.isArray(all.data)) {
        const cache = { days: {}, rest: {}, at: Date.now() };
        all.data.forEach(row => {
          Object.entries(row.days || {}).forEach(([d, n]) => { cache.days[d] = Math.max(cache.days[d] || 0, Number(n) || 1); });
          Object.keys(row.rest || {}).forEach(d => { cache.rest[d] = 1; });
        });
        window.localStorage.setItem("jitaku-racha-nube", JSON.stringify(cache));
      }
    } catch (_) {}
    if (data && data.data) {
      const merged = mergeStores(appStore, data.data);
      Object.keys(appStore).forEach(k => delete appStore[k]);
      Object.assign(appStore, merged);
      window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(appStore));
      if (currentMode !== "teacher" && currentMode !== "book") selectTab(currentMode, activeTopicIndex);
    }
    await pushNow();
  }

  function scheduleSync() {
    if (!user) return;
    clearTimeout(syncTimer);
    syncTimer = setTimeout(pushNow, 3000);
  }

  async function init() {
    if (!enabled) return;
    try {
      const params = new URLSearchParams(window.location.search);
      const join = params.get("unirse");
      if (join && /^[A-Za-z0-9-]{4,32}$/.test(join)) {
        pendingJoin = join.toUpperCase();
        params.delete("unirse");
        const qs = params.toString();
        history.replaceState(null, "", window.location.pathname + (qs ? "?" + qs : "") + window.location.hash);
      }
    } catch (_) {}
    let markReadyRaw;
    ready = new Promise(res => { markReadyRaw = res; });
    const markReady = () => { resolved = true; markReadyRaw(); window.dispatchEvent(new CustomEvent("jitaku:auth")); };
    const bar = document.querySelector(".scroll-progress");
    if (bar && !document.getElementById("account-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "account-btn";
      btn.className = "theme-toggle account-btn";
      btn.textContent = "Iniciar sesión";
      // Sin sesión lleva a la página de ingreso; con sesión abre el menú de la cuenta.
      btn.setAttribute("aria-haspopup", "menu");
      btn.addEventListener("click", () => {
        if (!user && typeof selectTab === "function" && typeof renderLoginView === "function") selectTab("login");
        else if (!(typeof accountMenuOpen === "function" && accountMenuOpen(btn))) openModal();
      });
      bar.appendChild(btn);
    }
    try {
      const { createClient } = await import(SUPABASE_CDN);
      client = createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
    } catch (err) {
      const btn = document.getElementById("account-btn");
      if (btn) btn.hidden = true;
      markReady();
      return;
    }
    client.auth.onAuthStateChange((event, session) => {
      const wasUser = user;
      user = session ? session.user : null;
      renderAccountButton();
      if (user && (!wasUser || wasUser.id !== user.id)) {
        pullAndMerge();
        profileReady = loadProfile().then(() => { if (pendingJoin) openModal(); });
      }
      if (!user && wasUser) { profile = null; course = null; window.dispatchEvent(new CustomEvent("jitaku:profile")); }
    });
    const { data } = await client.auth.getSession();
    user = data.session ? data.session.user : null;
    profileReady = loadProfile();
    markReady();
    renderAccountButton();
    if (user) pullAndMerge();
    // Enlace de invitación a un curso: ?unirse=CODIGO
    if (pendingJoin) {
      await profileReady;
      if (!user) openModal(`Inicia sesión para unirte al curso ${pendingJoin}. Te enviaremos un código a tu correo.`);
      else if (profile && profile.role !== "teacher") openModal();
    }
    window.addEventListener("pagehide", () => { if (user) pushNow(); });
  }

  // Acceso de solo lectura para el panel del profesor.
  async function whenProfile() {
    if (ready) await ready;
    if (profileReady) await profileReady;
  }
  return {
    enabled, init, scheduleSync, mergeStores, downloadProtected, openModal, whenProfile,
    db: () => client,
    // Para exigir cuenta: se sabe si hay sesión, y el servicio de cuentas cargó.
    authResolved: () => resolved,
    whenAuth: () => ready || Promise.resolve(),
    available: () => Boolean(client),
    getUser: () => user,
    getCourse: () => course,
    getName: () => (profile && profile.display_name) || "",
    requestCode, confirmCode, googleLogin, signOut,
    otpLength: OTP_LENGTH,
    googleEnabled: Boolean(cfg.googleLogin),
    getSchools: () => schools.slice(),
    reloadProfile: () => (profileReady = loadProfile()),
    isAdmin: () => Boolean(profile && profile.is_admin),
    isTeacher: () => Boolean(profile && profile.role === "teacher")
  };
})();

window.JitakuCloud = JitakuCloud;
JitakuCloud.init();
