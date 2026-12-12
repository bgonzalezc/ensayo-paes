/* ============================================================================
   8. LIENZO VECTORIAL PEREZOSO (<details> + LÁPIZ, REGLA, BORRADOR, DESHACER)
   ============================================================================ */
const scratchControllers = new Map();

function buildScratchpadHtml(questionId, session) {
  const strokes = session.drawings[questionId] || [];
  const hasInk = strokes.length > 0;
  return `
    <details class="scratch-details" data-scratch-id="${escapeHtml(questionId)}"${hasInk ? " open" : ""}>
      <summary>
        <span>Hoja para calcular${hasInk ? ` · ${strokes.length} trazos` : ""}</span>
        <span aria-hidden="true">▾</span>
      </summary>
      <div class="scratch-inner">
        <div class="scratch-bar">
          <span class="scratch-tools" role="toolbar" aria-label="Herramientas de dibujo">
            <button type="button" class="scratch-btn is-on" data-tool="pen" aria-pressed="true">Lápiz</button>
            <button type="button" class="scratch-btn" data-tool="line" aria-pressed="false">Regla</button>
            <button type="button" class="scratch-btn" data-tool="eraser" aria-pressed="false">Borrador</button>
            <button type="button" class="scratch-btn" data-tool="undo">Deshacer</button>
            <button type="button" class="scratch-btn" data-tool="clear">Limpiar</button>
          </span>
        </div>
        <div class="scratch-paper">
          <canvas class="scratch-canvas" aria-hidden="true"></canvas>
        </div>
      </div>
    </details>`;
}

function initScratchpad(detailsEl, session) {
  const qId = detailsEl.getAttribute("data-scratch-id");
  if (scratchControllers.has(qId)) return;

  const canvas = detailsEl.querySelector(".scratch-canvas");
  const ctx = canvas.getContext("2d");
  let currentTool = "pen";
  let isDrawing = false;
  let activeStroke = null;

  function redrawAll() {
    const w = canvas.clientWidth;
    const h = canvas.clientHeight;
    if (!w || !h) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, w, h);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    const strokes = session.drawings[qId] || [];
    const renderList = activeStroke ? strokes.concat([activeStroke]) : strokes;

    renderList.forEach(stroke => {
      if (!stroke.points || stroke.points.length === 0) return;
      ctx.save();
      if (stroke.tool === "eraser") {
        ctx.globalCompositeOperation = "destination-out";
        ctx.lineWidth = 18;
      } else {
        ctx.globalCompositeOperation = "source-over";
        const css = getComputedStyle(document.documentElement);
        ctx.strokeStyle = (stroke.tool === "line" ? css.getPropertyValue("--accent") : css.getPropertyValue("--ink")).trim() || "#7C95FF";
        ctx.lineWidth = 2.2;
      }
      ctx.beginPath();
      const p0 = stroke.points[0];
      ctx.moveTo(p0.x * w, p0.y * h);
      if (stroke.points.length === 1) {
        ctx.lineTo(p0.x * w + 0.1, p0.y * h + 0.1);
      } else {
        for (let i = 1; i < stroke.points.length; i++) {
          ctx.lineTo(stroke.points[i].x * w, stroke.points[i].y * h);
        }
      }
      ctx.stroke();
      ctx.restore();
    });

    const summarySpan = detailsEl.querySelector("summary span:first-child");
    if (summarySpan) {
      summarySpan.textContent = strokes.length
        ? `Hoja para calcular · ${strokes.length} trazos`
        : "Hoja para calcular";
    }
  }

  function normPoint(e) {
    const rect = canvas.getBoundingClientRect();
    return {
      x: Number(((e.clientX - rect.left) / Math.max(1, rect.width)).toFixed(4)),
      y: Number(((e.clientY - rect.top) / Math.max(1, rect.height)).toFixed(4))
    };
  }

  canvas.addEventListener("pointerdown", e => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    isDrawing = true;
    const pt = normPoint(e);
    activeStroke = { tool: currentTool, points: [pt] };
    try { canvas.setPointerCapture(e.pointerId); } catch (_) {}
    redrawAll();
    e.preventDefault();
  });

  canvas.addEventListener("pointermove", e => {
    if (!isDrawing || !activeStroke) return;
    const pt = normPoint(e);
    if (activeStroke.tool === "line") {
      activeStroke.points = [activeStroke.points[0], pt];
    } else {
      activeStroke.points.push(pt);
    }
    redrawAll();
    e.preventDefault();
  });

  function finishStroke() {
    if (!isDrawing || !activeStroke) return;
    isDrawing = false;
    if (!session.drawings[qId]) session.drawings[qId] = [];
    session.drawings[qId].push(activeStroke);
    activeStroke = null;
    redrawAll();
    saveStore();
  }

  canvas.addEventListener("pointerup", finishStroke);
  canvas.addEventListener("pointercancel", finishStroke);

  detailsEl.querySelector(".scratch-tools").addEventListener("click", e => {
    const btn = e.target.closest("button");
    if (!btn) return;
    const tool = btn.getAttribute("data-tool");
    if (tool === "clear") {
      delete session.drawings[qId];
      activeStroke = null;
      redrawAll();
      saveStore();
      return;
    }
    if (tool === "undo") {
      if (session.drawings[qId] && session.drawings[qId].length) {
        session.drawings[qId].pop();
        if (!session.drawings[qId].length) delete session.drawings[qId];
        redrawAll();
        saveStore();
      }
      return;
    }
    currentTool = tool;
    detailsEl.querySelectorAll("[data-tool]").forEach(b => {
      const t = b.getAttribute("data-tool");
      if (t === "pen" || t === "line" || t === "eraser") {
        const active = t === currentTool;
        b.classList.toggle("is-on", active);
        b.setAttribute("aria-pressed", String(active));
      }
    });
  });

  scratchControllers.set(qId, redrawAll);
  redrawAll();
}

function bindLazyScratchpads(container, session) {
  scratchControllers.clear();
  container.querySelectorAll(".scratch-details").forEach(detailsEl => {
    if (detailsEl.open) {
      initScratchpad(detailsEl, session);
    }
    detailsEl.addEventListener("toggle", () => {
      if (detailsEl.open) initScratchpad(detailsEl, session);
    });
  });
}

let resizeTimer = null;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    scratchControllers.forEach(redraw => redraw());
  }, 160);
});
