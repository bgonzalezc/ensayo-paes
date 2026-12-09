"""Motor de grabado de Jitaku (v2).

Imita un grabado a buril: cada trazo es una forma rellena cuyo grosor sigue
el tono (luz desde arriba a la izquierda), con puntas afiladas, cortes en las
zonas iluminadas, sombreado cruzado en lo oscuro y un leve temblor de mano.
"""
import math, random

INK = "#1D3A9A"
PAPER = "#FBF6EA"

def fmt(v):
    return f"{v:.1f}".rstrip("0").rstrip(".") if abs(v - round(v)) > 0.05 else str(int(round(v)))

def smooth(t):
    t = max(0.0, min(1.0, t))
    return t * t * (3 - 2 * t)

class Plate:
    """Plancha de grabado: acumula trazos y recortes, y exporta SVG."""
    def __init__(self, w, h, seed=11):
        self.w, self.h = w, h
        self.defs, self.layers, self.n = [], [], 0
        self.rng = random.Random(seed)

    def uid(self):
        self.n += 1
        return f"k{self.n}"

    def clip(self, d):
        cid = self.uid()
        self.defs.append(f'<clipPath id="{cid}"><path d="{d}"/></clipPath>')
        return cid

    def group(self, content, clip=None):
        if not content:
            return
        attr = f' clip-path="url(#{clip})"' if clip else ""
        self.layers.append(f"<g{attr}>{content}</g>")

    def paper(self, d, clip=None):
        self.group(f'<path d="{d}" fill="{PAPER}"/>', clip)

    def svg(self):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {self.w} {self.h}">'
                f'<defs>{"".join(self.defs)}</defs>{"".join(self.layers)}</svg>')

    # -------------------------------------------------------------- trazo
    def wobble(self, amp=0.5):
        """Temblor de mano suave: suma de senos con fases al azar."""
        a1, a2 = self.rng.uniform(0, 6.28), self.rng.uniform(0, 6.28)
        f1, f2 = self.rng.uniform(0.018, 0.035), self.rng.uniform(0.06, 0.11)
        return lambda s: amp * (0.7 * math.sin(f1 * s + a1) + 0.3 * math.sin(f2 * s + a2))

    def ribbon(self, pts, widths, taper=0.12, wob=0.45, color=None):
        """Trazo relleno de grosor variable con puntas afiladas."""
        n = len(pts)
        if n < 2:
            return ""
        jitter = self.wobble(wob)
        L, R, s = [], [], 0.0
        for i, (x, y) in enumerate(pts):
            a = pts[max(0, i - 1)]; b = pts[min(n - 1, i + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            ln = math.hypot(dx, dy) or 1
            nx, ny = -dy / ln, dx / ln
            if i:
                s += math.hypot(x - pts[i - 1][0], y - pts[i - 1][1])
            u = i / (n - 1)
            tp = min(smooth(u / taper), smooth((1 - u) / taper)) if taper > 0 else 1
            w = max(0.0, widths[i]) * (0.15 + 0.85 * tp) / 2
            j = jitter(s)
            cx, cy = x + nx * j, y + ny * j
            L.append((cx + nx * w, cy + ny * w)); R.append((cx - nx * w, cy - ny * w))
        poly = L + R[::-1]
        d = "M" + "L".join(f"{fmt(px)},{fmt(py)}" for px, py in poly) + "Z"
        return f'<path d="{d}" fill="{color or INK}"/>'

    def stroke_runs(self, pts, tones, wmax, wmin=0.0, cut=0.16, gamma=1.15, **kw):
        """Divide una línea en tramos donde el tono supera el corte (luz = hueco)."""
        out, run, rw = [], [], []
        for p, t in zip(pts, tones):
            if t >= cut:
                run.append(p); rw.append(wmin + (wmax - wmin) * (max(t, 0) ** gamma))
            else:
                if len(run) > 2:
                    out.append(self.ribbon(run, rw, **kw))
                run, rw = [], []
        if len(run) > 2:
            out.append(self.ribbon(run, rw, **kw))
        return "".join(out)

    def line(self, a, b, w0, w1=None, taper=0.18, wob=0.3, steps=6):
        w1 = w0 if w1 is None else w1
        pts = [(a[0] + (b[0] - a[0]) * i / steps, a[1] + (b[1] - a[1]) * i / steps) for i in range(steps + 1)]
        ws = [w0 + (w1 - w0) * i / steps for i in range(steps + 1)]
        return self.ribbon(pts, ws, taper=taper, wob=wob)

# ---------------------------------------------------------------- elementos
def frame(p, inset=8, outer=4.2, inner=1.1, gap=9):
    w, h = p.w, p.h
    o = [
        f'<rect x="{inset}" y="{inset}" width="{w - 2 * inset}" height="{h - 2 * inset}" fill="{PAPER}" stroke="{INK}" stroke-width="{outer}"/>',
        f'<rect x="{inset + gap}" y="{inset + gap}" width="{w - 2 * (inset + gap)}" height="{h - 2 * (inset + gap)}" fill="none" stroke="{INK}" stroke-width="{inner}"/>',
    ]
    p.group("".join(o))
    a = inset + gap + 0.5
    return p.clip(f"M{a},{a}L{w - a},{a}L{w - a},{h - a}L{a},{h - a}Z")

def sky(p, clip, x0, x1, y0, y1, step=4.6, halo=None, wtop=0.95, wbot=0.25):
    """Cielo: líneas horizontales que engrosan arriba y se adelgazan hacia el halo."""
    out, y = [], y0 + 2
    while y < y1:
        t = (y - y0) / (y1 - y0)
        xs = [x0 + i * (x1 - x0) / 40 for i in range(41)]
        pts = [(x, y) for x in xs]
        tones = []
        for x in xs:
            tone = 1 - 0.75 * t
            if halo:
                cx, cy, R = halo
                d = math.hypot(x - cx, (y - cy) * 1.05) / R
                tone *= smooth((d - 0.95) / 0.9)
            tones.append(tone)
        out.append(p.stroke_runs(pts, tones, wtop * (1 - 0.6 * t) + wbot, cut=0.12, taper=0.08, wob=0.35))
        y += step * (0.9 + 0.7 * t)
    p.group("".join(out), clip)

def star(p, clip, cx, cy, r):
    o = []
    for i in range(24):
        a = i * math.pi / 12
        long = i % 2 == 0
        r0, r1 = r * 1.35, r * (3.4 if i % 6 == 0 else 2.6 if long else 1.9)
        o.append(p.line((cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                        (cx + r1 * math.cos(a), cy + r1 * math.sin(a)), 1.3 if long else 0.8, 0.05, taper=0.05, wob=0.1))
    pts = []
    for i in range(16):
        a = -math.pi / 2 + i * math.pi / 8
        rr = r if i % 4 == 0 else r * 0.62 if i % 4 == 2 else r * 0.3
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    o.append(f'<path d="M{"L".join(f"{fmt(x)},{fmt(y)}" for x, y in pts)}Z" fill="{INK}"/>')
    p.group("".join(o), clip)

def hill(p, clip, ridge, x0, x1, bottom, spacing=4.2, wmax=1.9, far=0.0, depth=None, cross=True, step=4.0, cross_step=3.1):
    """Colina con líneas de contorno moduladas por la luz."""
    xs = [x0 + i * step for i in range(int((x1 - x0) / step) + 1)]
    top = [(x, ridge(x)) for x in xs]
    d = "M" + "L".join(f"{fmt(x)},{fmt(y)}" for x, y in top) + f"L{x1},{bottom}L{x0},{bottom}Z"
    hid = p.clip(d)
    p.paper(d, clip)
    depth = depth or (bottom - min(y for _, y in top))
    def slope(x):
        return (ridge(x + 3) - ridge(x - 3)) / 6
    def tone(x, dd):
        face = max(-1, min(1, slope(x) * 2.2))          # + = mira a la derecha (sombra)
        t = 0.34 + 0.42 * face + 0.38 * smooth(dd / max(depth, 1)) - far
        t += 0.06 * math.sin(x / 23 + dd / 9)            # variación de la mano
        return max(0, min(1, t))
    o, off, k = [], 1.6, 0
    while off < depth + 30:
        jit = p.wobble(0.9)
        pts = [(x, ridge(x) + off + jit(x)) for x in xs]
        tones = [tone(x, off) for x in xs]
        o.append(p.stroke_runs(pts, tones, wmax * (1 - 0.35 * far), wmin=0.12, cut=0.2, taper=0.06, wob=0.25))
        off += spacing * (1 + 0.012 * off)
        k += 1
    if cross:  # sombreado cruzado en lo oscuro, casi perpendicular al contorno
        x = x0
        while x < x1:
            pts, tones = [], []
            for j in range(60):
                dd = 2 + j * 3
                xx = x - dd * 0.35
                pts.append((xx, ridge(max(x0, min(x1, xx))) + dd))
                tones.append(max(0, (tone(xx, dd) - 0.6) / 0.4))
            o.append(p.stroke_runs(pts, tones, 1.05 * (1 - far), cut=0.08, taper=0.25, wob=0.2))
            x += cross_step
    o.append(p.stroke_runs(top, [1] * len(top), 2.1 * (1 - 0.4 * far), cut=0, taper=0.02, wob=0.2))
    p.group(f'<g clip-path="url(#{hid})">{"".join(o[:-1])}</g>{o[-1]}', clip)

def cypress(p, clip, x, base, h, w):
    """Ciprés: trazos curvos en llama, lado derecho en sombra."""
    def edge(t, side):
        prof = math.sin(math.pi * min(1, t * 1.05)) ** 0.75 * (1 - 0.35 * t)
        return x + side * w * prof
    shape = [(edge(i / 24, -1), base - h * i / 24) for i in range(25)] + \
            [(edge(1 - i / 24, 1), base - h * (1 - i / 24)) for i in range(25)]
    d = "M" + "L".join(f"{fmt(a)},{fmt(b)}" for a, b in shape) + "Z"
    cid = p.clip(d)
    p.paper(d, clip)
    o = []
    for k in range(int(h / 2.2)):
        t = k / (h / 2.2)
        yb = base - h * t
        xl, xr = edge(t, -1), edge(t, 1)
        pts = [(xl + (xr - xl) * u, yb - 4.5 * math.sin(math.pi * u) - 2.5 * u) for u in [i / 10 for i in range(11)]]
        tones = [0.25 + 0.75 * u for u in [i / 10 for i in range(11)]]
        o.append(p.stroke_runs(pts, tones, 1.5, cut=0.3, taper=0.15, wob=0.2))
    right = [(edge(1 - i / 24, 1), base - h * (1 - i / 24)) for i in range(25)]
    left = [(edge(i / 24, -1), base - h * i / 24) for i in range(25)]
    out = p.ribbon(right, [1.7] * 25, taper=0.1, wob=0.15) + p.ribbon(left, [0.7] * 25, taper=0.1, wob=0.15)
    out += p.line((x, base), (x, base + 4), 1.6, 1.0)
    p.group(f'<g clip-path="url(#{cid})">{"".join(o)}</g>{out}', clip)

def catmull(pts, per=22):
    P = [pts[0]] + pts + [pts[-1]]
    out = []
    for i in range(1, len(P) - 2):
        p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
        for j in range(per):
            t = j / per; t2, t3 = t * t, t * t * t
            out.append(tuple(0.5 * (2 * p1[k] + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2
                                    + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3) for k in (0, 1)))
    out.append(pts[-1])
    return out

def road(p, clip, center, w0, w1):
    """Camino: banda continua que se angosta con la distancia.

    Se dibuja como una cadena de segmentos con puntas redondas: primero la
    tinta (un poco corrida hacia la derecha, el lado en sombra) y encima el
    papel. Así los bordes nunca se cruzan, ni en las curvas cerradas.
    """
    c = catmull(center, per=30)
    n = len(c)
    jit = p.wobble(0.5)
    acc, pts = 0.0, []
    for i, (x, y) in enumerate(c):
        if i:
            acc += math.hypot(x - c[i - 1][0], y - c[i - 1][1])
        pts.append((x + jit(acc) * 0.6, y))
    width = lambda i: w0 + (w1 - w0) * (i / (n - 1)) ** 0.85
    ink, paper, ruts = [], [], []
    for i in range(n - 1):
        (x1, y1), (x2, y2) = pts[i], pts[i + 1]
        w = width(i)
        edge = 1.2 + 1.6 * (1 - i / n)          # borde más marcado cerca
        ink.append(f'<line x1="{fmt(x1 + 0.9)}" y1="{fmt(y1)}" x2="{fmt(x2 + 0.9)}" y2="{fmt(y2)}" stroke-width="{fmt(w + edge)}"/>')
        ink.append(f'<line x1="{fmt(x1 - 0.3)}" y1="{fmt(y1)}" x2="{fmt(x2 - 0.3)}" y2="{fmt(y2)}" stroke-width="{fmt(w + 0.9)}"/>')
        paper.append(f'<line x1="{fmt(x1)}" y1="{fmt(y1)}" x2="{fmt(x2)}" y2="{fmt(y2)}" stroke-width="{fmt(w)}"/>')
    # huellas: dos trazos finos y discontinuos, solo en la parte cercana
    for side in (-1, 1):
        run, rw = [], []
        for i in range(int(n * 0.62)):
            (x, y) = pts[i]
            a, b = pts[max(0, i - 1)], pts[min(n - 1, i + 1)]
            dx, dy = b[0] - a[0], b[1] - a[1]
            ln = math.hypot(dx, dy) or 1
            off = side * width(i) * 0.2
            q = (x - dy / ln * off, y + dx / ln * off)
            if (i // 16) % 3 != 2:
                run.append(q); rw.append(0.9 * (1 - i / n))
            elif run:
                ruts.append(p.ribbon(run, rw, taper=0.3, wob=0.1)); run, rw = [], []
        if len(run) > 2:
            ruts.append(p.ribbon(run, rw, taper=0.3, wob=0.1))
    p.group(f'<g stroke="{INK}" stroke-linecap="round">{"".join(ink)}</g>'
            f'<g stroke="{PAPER}" stroke-linecap="round">{"".join(paper)}</g>{"".join(ruts)}', clip)

def temple(p, clip, cx, base, k=1.0, ground=None):
    """Pórtico clásico con volumen: luz desde la izquierda."""
    o = []
    W = lambda v: v * max(k, 0.45)
    def rect_fill(x, y, w, h):
        return f'<rect x="{fmt(x)}" y="{fmt(y)}" width="{fmt(w)}" height="{fmt(h)}" fill="{PAPER}"/>'
    def hlines(x, y, w, h, step, w0, w1=None, taper=0.1):
        r, yy = [], y + step / 2
        while yy < y + h:
            r.append(p.line((x, yy), (x + w, yy), W(w0), W(w1 if w1 is not None else w0), taper=taper, wob=0.15))
            yy += step
        return "".join(r)
    def vlines(x, y, w, h, step, wfun):
        r, xx = [], x + step / 2
        while xx < x + w:
            r.append(p.line((xx, y), (xx, y + h), W(wfun((xx - x) / w)), taper=0.08, wob=0.12))
            xx += step
        return "".join(r)
    # sombra proyectada sobre el suelo, hacia la derecha
    sh = []
    g = ground or (lambda x: base)
    for i in range(12):
        x_end = cx + (70 + 36 * (1 - i / 12)) * k
        xs = [cx + 18 * k + (x_end - cx - 18 * k) * j / 10 for j in range(11)]
        pts = [(x, max(g(x), base) + 0.5 + i * 2.1 * k) for x in xs]
        sh.append(p.ribbon(pts, [W(1.25 - i * 0.06) * (1 - j / 11) for j in range(11)], taper=0.15, wob=0.15))
    o.append("".join(sh))
    # escalinata
    for i, w in enumerate((128, 117, 106)):
        w *= k; h = 6.5 * k; y = base - (i + 1) * h; x = cx - w / 2
        o.append(rect_fill(x, y, w, h))
        o.append(p.line((x, y), (x + w, y), W(0.9)))                      # arista iluminada
        o.append(hlines(x, y + h * 0.35, w, h * 0.65, 1.7 * k, 0.35, 1.0))  # contrahuella en sombra
        o.append(p.line((x + w, y), (x + w, y + h), W(1.6), taper=0.05))
    top = base - 19.5 * k
    colH = 64 * k
    # interior (cella): oscuro, con trama cruzada
    cx0, cw = cx - 47 * k, 94 * k
    o.append(rect_fill(cx0, top - colH, cw, colH))
    o.append(hlines(cx0, top - colH, cw, colH, 1.6 * k, 1.0, 1.25, taper=0.02))
    o.append(vlines(cx0, top - colH, cw, colH, 2.4 * k, lambda u: 0.55))
    # puerta: luz cálida (más clara que el interior) con marco
    dw, dh = 20 * k, 36 * k
    o.append(rect_fill(cx - dw / 2, top - dh, dw, dh))
    o.append(hlines(cx - dw / 2, top - dh, dw, dh, 2.6 * k, 0.35, 0.6))
    o.append(p.line((cx - dw / 2, top - dh), (cx - dw / 2, top), W(1.4)) + p.line((cx + dw / 2, top - dh), (cx + dw / 2, top), W(1.8)))
    o.append(p.line((cx - dw / 2 - 2 * k, top - dh), (cx + dw / 2 + 2 * k, top - dh), W(1.8)))
    # columnas cilíndricas: estrías que engrosan hacia la derecha
    for xi in (-40, -16.5, 16.5, 40):
        x = cx + xi * k; cwid = 11 * k
        o.append(rect_fill(x - cwid / 2, top - colH, cwid, colH))
        o.append(vlines(x - cwid / 2, top - colH + 4 * k, cwid, colH - 7 * k, 1.55 * k,
                        lambda u: 0.15 + 1.25 * smooth((u - 0.25) / 0.75)))
        o.append(p.line((x - cwid / 2, top - colH), (x - cwid / 2, top), W(0.7), taper=0.04))
        o.append(p.line((x + cwid / 2, top - colH), (x + cwid / 2, top), W(1.8), taper=0.04))
        # capitel y basa
        for (yy, ww, hh) in ((top - colH - 4.5 * k, 16, 4.5), (top - 3.2 * k, 15, 3.2)):
            o.append(rect_fill(x - ww * k / 2, yy, ww * k, hh * k))
            o.append(p.line((x - ww * k / 2, yy), (x + ww * k / 2, yy), W(1.0)))
            o.append(p.line((x - ww * k / 2, yy + hh * k), (x + ww * k / 2, yy + hh * k), W(1.6)))
            o.append(hlines(x - ww * k / 2, yy + hh * k * 0.5, ww * k, hh * k * 0.5, 1.2 * k, 0.5))
    # entablamento con banda de sombra inferior
    ey = top - colH - 4.5 * k - 13 * k
    o.append(rect_fill(cx - 56 * k, ey, 112 * k, 13 * k))
    o.append(p.line((cx - 56 * k, ey), (cx + 56 * k, ey), W(1.2)))
    o.append(p.line((cx - 56 * k, ey + 5 * k), (cx + 56 * k, ey + 5 * k), W(0.7)))
    o.append(hlines(cx - 56 * k, ey + 7 * k, 112 * k, 6 * k, 1.25 * k, 0.75, 1.1))
    for j in range(-5, 6):  # triglifos
        xx = cx + j * 9.5 * k
        o.append(p.line((xx, ey + 0.8 * k), (xx, ey + 4.6 * k), W(1.1), taper=0.1))
    # frontón: cornisa con sombra y tímpano tramado
    ax, ay = cx, ey - 32 * k
    tri = [(cx - 62 * k, ey), (ax, ay), (cx + 62 * k, ey)]
    o.append(f'<path d="M{fmt(tri[0][0])},{fmt(tri[0][1])}L{fmt(ax)},{fmt(ay)}L{fmt(tri[2][0])},{fmt(tri[2][1])}Z" fill="{PAPER}"/>')
    inner = f"M{fmt(cx - 47 * k)},{fmt(ey - 4.5 * k)}L{fmt(ax)},{fmt(ay + 10 * k)}L{fmt(cx + 47 * k)},{fmt(ey - 4.5 * k)}Z"
    tid = p.clip(inner)
    tym = []
    yy = ay + 9 * k
    while yy < ey:
        tym.append(p.line((cx - 50 * k, yy), (cx + 50 * k, yy), W(0.55), W(1.0), taper=0.0, wob=0.1))
        yy += 1.7 * k
    o.append(f'<g clip-path="url(#{tid})">{"".join(tym)}</g>')
    o.append(p.line(tri[0], (ax, ay), W(1.2), W(1.0), taper=0.02) + p.line((ax, ay), tri[2], W(1.0), W(2.0), taper=0.02))
    o.append(p.line((cx - 47 * k, ey - 4.5 * k), (ax, ay + 10 * k), W(0.9), taper=0.02) +
             p.line((ax, ay + 10 * k), (cx + 47 * k, ey - 4.5 * k), W(1.3), taper=0.02))
    o.append(p.line((cx - 60 * k, ey - 0.5), (cx + 60 * k, ey - 0.5), W(1.8), taper=0.01))
    o.append(f'<circle cx="{fmt(cx)}" cy="{fmt(ey - 12 * k)}" r="{fmt(4.4 * k)}" fill="{PAPER}" stroke="{INK}" stroke-width="{fmt(W(1.1))}"/>')
    p.group("".join(o), clip)

def laurel(p, clip, p0, p1, p2, n=12, side=1, size=1.0):
    def Q(t):
        return ((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
                (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1])
    stem = [Q(i / 40) for i in range(41)]
    o = [p.ribbon(stem, [2.2 * size * (1 - 0.6 * i / 40) for i in range(41)], taper=0.05, wob=0.2)]
    for i in range(n):
        t = 0.08 + 0.86 * i / (n - 1)
        x, y = Q(t); x2, y2 = Q(min(1, t + 0.01))
        ang = math.atan2(y2 - y, x2 - x)
        for sgn in (-1, 1):
            a = ang + sgn * math.radians(40) * side
            L = (17 - 6 * t) * size; Wd = L * 0.36
            ex, ey = x + L * math.cos(a), y + L * math.sin(a)
            nx, ny = -math.sin(a) * Wd, math.cos(a) * Wd
            mx, my = x + L * 0.5 * math.cos(a), y + L * 0.5 * math.sin(a)
            dd = (f"M{fmt(x)},{fmt(y)}Q{fmt(mx + nx)},{fmt(my + ny)} {fmt(ex)},{fmt(ey)}"
                  f"Q{fmt(mx - nx)},{fmt(my - ny)} {fmt(x)},{fmt(y)}Z")
            o.append(f'<path d="{dd}" fill="{PAPER}" stroke="{INK}" stroke-width="{fmt(0.9 * size)}"/>')
            o.append(p.line((x, y), (ex, ey), 0.8 * size, 0.1, taper=0.1))
            for j in range(1, 5):  # sombra en la mitad inferior de la hoja
                u = j / 5.5
                bx, by = x + (ex - x) * u, y + (ey - y) * u
                f = 0.9 * math.sin(math.pi * u)
                o.append(p.line((bx, by), (bx - nx * f, by - ny * f), 0.8 * size, 0.2, taper=0.2))
    o.append(f'<circle cx="{fmt(p2[0])}" cy="{fmt(p2[1])}" r="{fmt(2.8 * size)}" fill="{INK}"/>')
    p.group("".join(o), clip)

def sunburst(p, clip, cx, cy, r0, r1, n=52):
    o = []
    for i in range(n):
        a = math.pi + i * math.pi / (n - 1)
        rr = r1 * (0.78 if i % 2 else 1.0)
        o.append(p.line((cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                        (cx + rr * math.cos(a), cy + rr * math.sin(a)), 1.1 if i % 2 == 0 else 0.7, 0.05, taper=0.05, wob=0.15))
    p.group("".join(o), clip)

# ---------------------------------------------------------------- composiciones
def casa_en_la_cima(size=400, mark=False):
    p = Plate(size, size, seed=21)
    c = frame(p, outer=10 if mark else 4.2, inner=0 if mark else 1.1, gap=0 if mark else 9)
    s = size / 400
    sky(p, c, 18, 382, 18, 175, step=9 if mark else 4.6, halo=(200, 62, 52), wtop=1.6 if mark else 0.95)
    star(p, c, 200, 62, 12)
    hill(p, c, lambda x: 160 + 120 * ((x - 200) / 182) ** 2 + 3 * math.sin(x / 17), 18, 382, 383,
         spacing=9 if mark else 5.0, wmax=2.6 if mark else 1.6, far=0.18)
    temple(p, c, 200, 164, k=0.92 if mark else 0.6, ground=lambda x: 160 + 120 * ((x - 200) / 182) ** 2)
    hill(p, c, lambda x: 226 + 0.0032 * (x - 90) ** 2 + 3 * math.sin(x / 13), 18, 382, 383,
         spacing=8 if mark else 4.3, wmax=2.8 if mark else 1.8, far=0.08)
    if not mark:
        for x, h, w in [(48, 40, 7), (64, 52, 8), (300, 46, 8), (318, 58, 9)]:
            r = (lambda x: 226 + 0.0032 * (x - 90) ** 2) if x < 200 else (lambda x: 248 + 0.0036 * (x - 322) ** 2)
            cypress(p, c, x, r(x) + 4, h, w)
    hill(p, c, lambda x: 248 + 0.0036 * (x - 322) ** 2 + 3 * math.sin(x / 11 + 1), 150, 382, 383,
         spacing=7.5 if mark else 4.0, wmax=3.0 if mark else 1.9, far=0.0)
    if not mark:
        cypress(p, c, 318, 248 + 0.0036 * (318 - 322) ** 2 + 4, 58, 9)
        cypress(p, c, 300, 248 + 0.0036 * (300 - 322) ** 2 + 4, 46, 8)
    hill(p, c, lambda x: 330 + 9 * math.sin(x / 37) + 0.0012 * (x - 200) ** 2, 18, 382, 383,
         spacing=7 if mark else 3.4, wmax=3.2 if mark else 2.1, far=-0.1)
    road(p, c, [(214, 396), (240, 354), (186, 310), (222, 264), (194, 222), (206, 190), (200, 167)], 34, 2.5)
    if not mark:
        cypress(p, c, 40, 388, 92, 13)
        cypress(p, c, 364, 388, 78, 12)
    return p.svg()

def camino_a_la_cima():
    p = Plate(400, 400, seed=5)
    c = frame(p)
    sky(p, c, 18, 382, 18, 175, halo=(200, 84, 60))
    star(p, c, 200, 84, 15)
    hill(p, c, lambda x: 152 + 118 * ((x - 200) / 182) ** 2 + 4 * math.sin(x / 17), 18, 382, 383, spacing=5.0, wmax=1.6, far=0.18)
    hill(p, c, lambda x: 214 + 0.0032 * (x - 95) ** 2 + 3 * math.sin(x / 13), 18, 382, 383, spacing=4.3, wmax=1.8, far=0.08)
    for x, h, w in [(50, 40, 7), (66, 52, 8), (82, 34, 6)]:
        cypress(p, c, x, 214 + 0.0032 * (x - 95) ** 2 + 4, h, w)
    hill(p, c, lambda x: 238 + 0.0036 * (x - 318) ** 2 + 3 * math.sin(x / 11 + 1), 150, 382, 383, spacing=4.0, wmax=1.9)
    for x, h, w in [(296, 44, 8), (312, 56, 9), (352, 38, 7)]:
        cypress(p, c, x, 238 + 0.0036 * (x - 318) ** 2 + 4, h, w)
    hill(p, c, lambda x: 326 + 9 * math.sin(x / 37) + 0.0012 * (x - 200) ** 2, 18, 382, 383, spacing=3.4, wmax=2.1, far=-0.1)
    road(p, c, [(214, 396), (238, 350), (184, 304), (222, 258), (192, 214), (208, 180), (200, 155)], 36, 2.5)
    cypress(p, c, 42, 388, 92, 13); cypress(p, c, 362, 388, 78, 12)
    return p.svg()

def portico():
    p = Plate(400, 400, seed=9)
    c = frame(p)
    sky(p, c, 18, 382, 18, 300, halo=(200, 150, 72))
    sunburst(p, c, 200, 150, 78, 170)
    hill(p, c, lambda x: 300 + 3 * math.sin(x / 23), 18, 382, 383, spacing=3.4, wmax=2.0, cross=False)
    temple(p, c, 200, 314, k=1.55, ground=lambda x: 300 + 3 * math.sin(x / 23))
    laurel(p, c, (62, 374), (20, 250), (94, 150), side=1, size=1.1)
    laurel(p, c, (338, 374), (380, 250), (306, 150), side=-1, size=1.1)
    return p.svg()

def paisaje():
    W, H = 1200, 330
    p = Plate(W, H, seed=33)
    c = p.clip(f"M0,0L{W},0L{W},{H}L0,{H}Z")
    star(p, c, 860, 44, 12)
    r1 = lambda x: 128 + 0.00042 * (x - 860) ** 2 + 6 * math.sin(x / 47)
    hill(p, c, r1, 0, W, H, spacing=5.6, wmax=1.7, far=0.08, step=12, cross=False)
    temple(p, c, 860, 132, k=0.62, ground=r1)
    r2 = lambda x: 196 + 0.00055 * (x - 300) ** 2 + 5 * math.sin(x / 29)
    hill(p, c, r2, 0, W, H, spacing=4.8, wmax=1.8, far=0.05, step=12, cross_step=4.6)
    for x, h, w in [(150, 46, 8), (172, 60, 9), (196, 40, 7), (420, 50, 8), (440, 38, 7)]:
        cypress(p, c, x, r2(x) + 4, h, w)
    r3 = lambda x: 238 + 0.0006 * (x - 1040) ** 2 + 4 * math.sin(x / 23 + 1)
    hill(p, c, r3, 520, W, H, spacing=4.4, wmax=1.9, step=12, cross_step=4.6)
    for x, h, w in [(960, 54, 9), (985, 68, 10), (1010, 46, 8), (1140, 56, 9)]:
        cypress(p, c, x, r3(x) + 4, h, w)
    r4 = lambda x: 284 + 10 * math.sin(x / 61) + 6 * math.sin(x / 17)
    hill(p, c, r4, 0, W, H, spacing=3.8, wmax=2.1, far=-0.08, step=12, cross_step=4.6)
    road(p, c, [(560, 344), (630, 306), (592, 268), (690, 238), (672, 206), (780, 172), (860, 136)], 34, 2.5)
    for x, h, w in [(60, 104, 14), (1170, 92, 13), (92, 76, 11)]:
        cypress(p, c, x, 336, h, w)
    return p.svg()

def marca_simple():
    """Ícono: crema sobre cobalto, sin tramado fino. Se lee a 30 px."""
    C, P = "#1D3A9A", "#FBF6EA"
    o = [f'<defs><clipPath id="r"><rect width="400" height="400" rx="88"/></clipPath></defs><g clip-path="url(#r)">',
         f'<rect width="400" height="400" fill="{C}"/>']
    # estrella
    pts = []
    for i in range(8):
        a = -math.pi / 2 + i * math.pi / 4
        r = 34 if i % 2 == 0 else 11
        pts.append((200 + r * math.cos(a), 74 + r * math.sin(a)))
    o.append(f'<path d="M{"L".join(f"{fmt(x)},{fmt(y)}" for x, y in pts)}Z" fill="{P}"/>')
    # colina principal
    o.append(f'<path d="M0,262 C70,250 120,196 200,190 C280,196 330,250 400,262 L400,400 L0,400Z" fill="{P}"/>')
    # contornos de la colina (dos líneas firmes)
    o.append(f'<path d="M0,318 C90,300 140,282 210,286 C290,292 340,318 400,322" fill="none" stroke="{C}" stroke-width="12" stroke-linecap="round"/>')
    o.append(f'<path d="M0,370 C110,352 190,346 260,352 C320,358 360,368 400,372" fill="none" stroke="{C}" stroke-width="12" stroke-linecap="round"/>')
    # camino
    o.append(f'<path d="M226,400 C250,360 170,346 196,302 C214,270 186,246 200,212" fill="none" stroke="{C}" stroke-width="24" stroke-linecap="round"/>')
    o.append(f'<path d="M226,400 C250,360 170,346 196,302 C214,270 186,246 200,212" fill="none" stroke="{P}" stroke-width="9" stroke-linecap="round"/>')
    # templo
    o.append(f'<path d="M134,140 L200,104 L266,140Z" fill="{P}"/>')
    o.append(f'<rect x="138" y="146" width="124" height="12" fill="{P}"/>')
    for x in (146, 174, 210, 238):
        o.append(f'<rect x="{x}" y="164" width="16" height="30" fill="{P}"/>')
    o.append(f'<rect x="130" y="194" width="140" height="10" fill="{P}"/>')
    o.append("</g>")
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 400">{"".join(o)}</svg>'

if __name__ == "__main__":
    import os, sys
    here = os.path.dirname(os.path.abspath(__file__))
    assets = os.path.join(here, "..", "..", "assets")
    out = os.path.join(here, "salida"); os.makedirs(out, exist_ok=True)
    files = {
        os.path.join(assets, "emblema.svg"): casa_en_la_cima(),
        os.path.join(assets, "paisaje.svg"): paisaje(),
        os.path.join(out, "casa-cima.svg"): casa_en_la_cima(),
        os.path.join(out, "cima.svg"): camino_a_la_cima(),
        os.path.join(out, "portico.svg"): portico(),
    }
    files[os.path.join(assets, "jitaku-marca.svg")] = marca_simple()
    for path, svg in files.items():
        open(path, "w").write(svg)
        print(os.path.relpath(path, here), len(svg) // 1024, "KB")
