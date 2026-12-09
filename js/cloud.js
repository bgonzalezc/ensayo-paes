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
    merged.history[bucket] = all.slice(-MAX_HISTORY_PER_BUCKET);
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
        <p class="account-status" id="account-status" role="status">${escapeHtml(status)}</p>
        <form id="code-form" class="account-form">
          <label for="code-input">Código de curso (descuento para estudiantes)</label>
          <input id="code-input" name="code" autocomplete="off" placeholder="EJ: PROFE-2027" maxlength="32" required>
          <button type="submit" class="action-btn">Canjear código</button>
        </form>
        <div class="account-actions">
          <button type="button" class="action-btn" id="btn-sync-now">Sincronizar ahora</button>
          <button type="button" class="action-btn" id="btn-logout">Cerrar sesión</button>
          <button type="button" class="action-btn is-accent" data-close>Listo</button>
        </div>
      </div>` : `
      <div class="account-card">
        <h2 id="account-title">Inicia sesión en Jitaku</h2>
        <p>${escapeHtml(loginIntro || "Guarda tu avance en la nube y continúa desde cualquier dispositivo.")}</p>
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
        <div class="account-actions">
          <button type="button" class="action-btn" data-close>Cerrar</button>
        </div>
      </div>`;

    modal.addEventListener("click", e => {
      if (e.target === modal || e.target.closest("[data-close]")) closeModal();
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
    const codeForm = modal.querySelector("#code-form");
    if (codeForm) codeForm.addEventListener("submit", async e => {
      e.preventDefault();
      const { data, error } = await client.rpc("redeem_course_code", { p_code: codeForm.code.value });
      setStatus(error ? (error.message || "No se pudo canjear el código.") : `Código aplicado: tienes ${data} % de descuento en los pases.`);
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
    if (data && data.data) {
      const merged = mergeStores(appStore, data.data);
      Object.keys(appStore).forEach(k => delete appStore[k]);
      Object.assign(appStore, merged);
      window.localStorage.setItem(STORAGE_KEY_V2, JSON.stringify(appStore));
      selectTab(currentMode, activeTopicIndex);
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
    let markReady;
    ready = new Promise(res => { markReady = res; });
    const bar = document.querySelector(".scroll-progress");
    if (bar && !document.getElementById("account-btn")) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.id = "account-btn";
      btn.className = "theme-toggle account-btn";
      btn.textContent = "Iniciar sesión";
      btn.addEventListener("click", openModal);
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
      if (user && (!wasUser || wasUser.id !== user.id)) pullAndMerge();
    });
    const { data } = await client.auth.getSession();
    user = data.session ? data.session.user : null;
    markReady();
    renderAccountButton();
    if (user) pullAndMerge();
    window.addEventListener("pagehide", () => { if (user) pushNow(); });
  }

  return { enabled, init, scheduleSync, mergeStores, downloadProtected, openModal };
})();

window.JitakuCloud = JitakuCloud;
JitakuCloud.init();
