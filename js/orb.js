"use strict";

/* ============================================================================
   ESFERA DE PARTÍCULAS (portada e ingreso)
   Un globo de puntos que gira despacio. Se dibuja en <canvas data-orb>.
   - Con «reducir movimiento» queda quieta (un solo cuadro).
   - Se detiene sola cuando sale de la pantalla, cuando la pestaña no se ve o
     cuando la vista cambia (el canvas deja de estar en el documento).
   - El puntero la inclina un poco, con inercia, solo con mouse.
   ============================================================================ */

const ORB_REDUCED = () => window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function orbPoints(n) {
  // Esfera de Fibonacci con un leve desorden: se ve orgánica, no de catálogo.
  const pts = [];
  const golden = Math.PI * (3 - Math.sqrt(5));
  let seed = 7;
  const rand = () => { seed = (seed * 16807) % 2147483647; return seed / 2147483647; };
  for (let i = 0; i < n; i++) {
    const y = 1 - (i / (n - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const th = golden * i;
    const k = 1 + (rand() - 0.5) * 0.05;
    pts.push({ x: Math.cos(th) * r * k, y: y * k, z: Math.sin(th) * r * k, s: 0.6 + rand() * 0.9, hot: rand() < 0.06 });
  }
  // Polvo alrededor: unos pocos puntos más afuera, como en una nebulosa.
  for (let i = 0; i < Math.round(n * 0.08); i++) {
    const u = rand() * 2 - 1, t = rand() * Math.PI * 2, rr = 1.12 + rand() * 0.35;
    const q = Math.sqrt(1 - u * u);
    pts.push({ x: Math.cos(t) * q * rr, y: u * rr, z: Math.sin(t) * q * rr, s: 0.4 + rand() * 0.5, hot: false, dust: true });
  }
  return pts;
}

function orbColors(canvas) {
  // data-orb="on-dark": la esfera vive sobre negro aunque la app esté en claro.
  const light = document.documentElement.getAttribute("data-theme") === "light" && canvas.dataset.orb !== "on-dark";
  return {
    ink: light ? "0,0,0" : "245,245,247",
    accent: light ? "29,58,154" : "124,149,255"
  };
}

function mountOrb(canvas) {
  if (!canvas || canvas.__orb) return;
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const small = window.innerWidth < 700;
  const pts = orbPoints(small ? 1100 : 1700);
  const state = { rotY: 0.6, tiltX: -0.28, tx: 0, ty: 0, px: 0, py: 0, visible: true, raf: 0, w: 0, h: 0, dpr: 1, colors: orbColors(canvas) };
  canvas.__orb = state;

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    state.dpr = Math.min(window.devicePixelRatio || 1, 2);
    state.w = Math.max(1, rect.width);
    state.h = Math.max(1, rect.height);
    canvas.width = Math.round(state.w * state.dpr);
    canvas.height = Math.round(state.h * state.dpr);
  };

  const draw = () => {
    const { w, h, dpr, colors } = state;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    const R = Math.min(w, h) * 0.37;
    const cx = w / 2, cy = h / 2;
    const unit = Math.max(1, R / 120);
    // Halo tenue detrás del globo.
    const g = ctx.createRadialGradient(cx - R * 0.25, cy - R * 0.25, R * 0.1, cx, cy, R * 1.35);
    g.addColorStop(0, `rgba(${colors.accent},0.10)`);
    g.addColorStop(1, `rgba(${colors.accent},0)`);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    const ry = state.rotY + state.px * 0.35, rx = state.tiltX + state.py * 0.25;
    const cyR = Math.cos(ry), syR = Math.sin(ry), cxR = Math.cos(rx), sxR = Math.sin(rx);
    for (const p of pts) {
      // Giro en Y, luego inclinación en X.
      const x1 = p.x * cyR - p.z * syR;
      const z1 = p.x * syR + p.z * cyR;
      const y2 = p.y * cxR - z1 * sxR;
      const z2 = p.y * sxR + z1 * cxR;
      const persp = 2.6 / (2.6 - z2);
      const sx = cx + x1 * R * persp;
      const sy = cy + y2 * R * persp;
      const depth = (z2 + 1.4) / 2.8; // 0 atrás · 1 adelante
      // Luz que llega desde arriba a la izquierda: un lado más encendido.
      const lit = Math.max(0, (-x1 * 0.55 - y2 * 0.45 + z2 * 0.7)) * 0.75 + 0.25;
      const a = (p.dust ? 0.3 : 0.16 + depth * 0.84) * lit;
      const size = p.s * (0.6 + depth * 1.1) * unit * (p.dust ? 0.7 : 1);
      ctx.fillStyle = `rgba(${p.hot && depth > 0.45 ? colors.accent : colors.ink},${Math.min(1, a + (p.hot ? 0.25 : 0)).toFixed(3)})`;
      ctx.fillRect(sx - size / 2, sy - size / 2, size, size);
    }
  };

  const reduced = ORB_REDUCED();
  let last = 0;
  const loop = t => {
    state.raf = 0;
    if (!canvas.isConnected) { cleanup(); return; }
    const dt = last ? Math.min(64, t - last) : 16;
    last = t;
    state.rotY += dt * 0.00011;
    // Inercia hacia la posición del puntero (como un resorte suave).
    state.px += (state.tx - state.px) * 0.06;
    state.py += (state.ty - state.py) * 0.06;
    draw();
    if (state.visible && !document.hidden) state.raf = requestAnimationFrame(loop);
  };
  const start = () => { if (!reduced && !state.raf && state.visible && !document.hidden && canvas.isConnected) { last = 0; state.raf = requestAnimationFrame(loop); } };

  const onMove = e => {
    if (e.pointerType !== "mouse") return;
    state.tx = (e.clientX / window.innerWidth - 0.5) * 2;
    state.ty = (e.clientY / window.innerHeight - 0.5) * 2;
  };
  const onVis = () => start();
  const onTheme = () => { state.colors = orbColors(canvas); if (reduced || !state.raf) draw(); };
  const onResize = () => { resize(); draw(); };
  const io = "IntersectionObserver" in window ? new IntersectionObserver(es => {
    state.visible = es.some(e => e.isIntersecting);
    start();
  }) : null;

  function cleanup() {
    cancelAnimationFrame(state.raf);
    window.removeEventListener("pointermove", onMove);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("jitaku:theme", onTheme);
    document.removeEventListener("visibilitychange", onVis);
    if (io) io.disconnect();
    canvas.__orb = null;
  }

  resize();
  draw();
  if (io) io.observe(canvas);
  window.addEventListener("resize", onResize);
  window.addEventListener("jitaku:theme", onTheme);
  if (!reduced) {
    window.addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("visibilitychange", onVis);
    start();
  }
}

function mountOrbs(root = document) {
  root.querySelectorAll("canvas[data-orb]").forEach(mountOrb);
}
