"""Emblemas grabados de Jitaku (SVG). Tinta cobalto sobre crema.
Técnica: tramado de líneas que siguen el contorno (como un grabado en cobre)."""
import math, random

INK = "#1D3A9A"
PAPER = "#FBF6EA"
random.seed(7)

def f(v): return f"{v:.1f}"

def polyline(pts, w=0.7, extra=""):
    d = "M" + " L".join(f"{f(x)},{f(y)}" for x, y in pts)
    return f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="{w}" stroke-linecap="round" {extra}/>'

class Svg:
    def __init__(self):
        self.defs, self.body, self.n = [], [], 0
    def uid(self, p):
        self.n += 1
        return f"{p}{self.n}"
    def clip(self, d):
        cid = self.uid("c")
        self.defs.append(f'<clipPath id="{cid}"><path d="{d}"/></clipPath>')
        return cid
    def add(self, s): self.body.append(s)
    def out(self, vb="0 0 400 400"):
        return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb}">'
                f'<defs>{"".join(self.defs)}</defs>{"".join(self.body)}</svg>')

# ---------------------------------------------------------------- piezas
def frame(s, double=True):
    s.add(f'<rect x="8" y="8" width="384" height="384" fill="{PAPER}" stroke="{INK}" stroke-width="3.6"/>')
    if double:
        s.add(f'<rect x="17" y="17" width="366" height="366" fill="none" stroke="{INK}" stroke-width="1"/>')

def sky(s, clip_id, y0=18, y1=260, step=4.2, halo=None):
    """Cielo: líneas horizontales finas, más juntas arriba; halo=(cx,cy,R) = brillo."""
    out = []
    y = y0 + 1.5
    while y < y1:
        t = (y - y0) / (y1 - y0)
        w = 0.55 - 0.25 * t
        segs = [(18, 382)]
        if halo:
            cx, cy, R = halo
            dy = abs(y - cy)
            if dy < R:
                dx = math.sqrt(R * R - dy * dy)
                segs = [(18, cx - dx), (cx + dx, 382)]
        for a, b in segs:
            if b - a > 1:
                out.append(polyline([(a, y), (b, y)], w))
        y += step * (0.85 + 0.9 * t)
    s.add(f'<g clip-path="url(#{clip_id})">{"".join(out)}</g>')

def hill(s, clip_id, ridge, spacing, w, x0=18, x1=382, bottom=383, shade=True, step=4, depth=260):
    """Colina: relleno de papel, líneas paralelas a la cresta y sombra a la derecha."""
    xs = [x0 + i * step for i in range(int((x1 - x0) / step) + 1)]
    top = [(x, ridge(x)) for x in xs]
    d = "M" + " L".join(f"{f(x)},{f(y)}" for x, y in top) + f" L{x1},{bottom} L{x0},{bottom} Z"
    hid = s.clip(d)
    lines = []
    k, off = 0, 1.4
    while off < depth:
        pts = [(x, ridge(x) + off + 1.4 * math.sin(x / 31 + k)) for x in xs]
        lines.append(polyline(pts, w * (1 + min(off, 80) / 110)))
        off += spacing
        k += 1
    if shade:
        peak = min(xs, key=ridge)
        sh = []
        xx = peak + 6
        while xx < x1 + 120:
            if xx > peak + 6 + 260: break
            gap = 3.0 * (1 + ((xx - peak) / 70) ** 2)
            sh.append(polyline([(xx, ridge(min(max(xx, x0), x1)) - 2), (xx - 60, bottom + 20)], 0.42))
            xx += gap
        sid = s.clip(f"M{peak + 4},0 L{x1 + 200},0 L{x1 + 200},{bottom + 200} L{peak + 4},{bottom + 200} Z")
        lines.append(f'<g clip-path="url(#{sid})">{"".join(sh)}</g>')
    s.add(f'<g clip-path="url(#{clip_id})"><path d="{d}" fill="{PAPER}"/>'
          f'<g clip-path="url(#{hid})">{"".join(lines)}</g>'
          + polyline(top, 1.3) + "</g>")

def cypress(s, clip_id, x, base, h, w):
    d = (f"M{f(x)},{f(base)} C{f(x-w)},{f(base-h*.32)} {f(x-w*.55)},{f(base-h*.82)} {f(x)},{f(base-h)} "
         f"C{f(x+w*.55)},{f(base-h*.82)} {f(x+w)},{f(base-h*.32)} {f(x)},{f(base)} Z")
    cid = s.clip(d)
    hatch = []
    xx = x - w
    while xx < x + w:
        hatch.append(polyline([(xx, base - h), (xx + 0.8, base)], 0.7))
        xx += 1.05 if xx > x - w * 0.25 else 1.7   # más denso a la sombra (derecha)
    s.add(f'<g clip-path="url(#{clip_id})"><path d="{d}" fill="{PAPER}"/>'
          f'<g clip-path="url(#{cid})">{"".join(hatch)}</g>'
          f'<path d="{d}" fill="none" stroke="{INK}" stroke-width="0.9"/>'
          + polyline([(x, base), (x, base + 3)], 1.2) + "</g>")

def road(s, clip_id, center, w0, w1):
    """Camino serpenteante que se angosta con la distancia."""
    # interpola la línea central con Catmull-Rom
    pts = []
    P = [center[0]] + center + [center[-1]]
    for i in range(1, len(P) - 2):
        for t in [j / 12 for j in range(12)]:
            p0, p1, p2, p3 = P[i - 1], P[i], P[i + 1], P[i + 2]
            t2, t3 = t * t, t * t * t
            pts.append(tuple(0.5 * ((2 * p1[k]) + (-p0[k] + p2[k]) * t + (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * t2
                                    + (-p0[k] + 3 * p1[k] - 3 * p2[k] + p3[k]) * t3) for k in (0, 1)))
    pts.append(center[-1])
    L, R = [], []
    n = len(pts)
    for i, (x, y) in enumerate(pts):
        a = pts[max(0, i - 1)]; b = pts[min(n - 1, i + 1)]
        dx, dy = b[0] - a[0], b[1] - a[1]
        ln = math.hypot(dx, dy) or 1
        nx, ny = -dy / ln, dx / ln
        hw = (w0 + (w1 - w0) * i / (n - 1)) / 2
        L.append((x + nx * hw, y + ny * hw)); R.append((x - nx * hw, y - ny * hw))
    poly = L + R[::-1]
    d = "M" + " L".join(f"{f(x)},{f(y)}" for x, y in poly) + " Z"
    s.add(f'<g clip-path="url(#{clip_id})"><path d="{d}" fill="{PAPER}"/>'
          + polyline(L, 1.0) + polyline(R, 1.0) + "</g>")

def star(s, cx, cy, r):
    out = []
    for i in range(16):  # rayos finos alrededor
        a = i * math.pi / 8
        r0 = r * 1.25
        r1 = r * (3.1 if i % 2 == 0 else 2.2)
        out.append(polyline([(cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                             (cx + r1 * math.cos(a), cy + r1 * math.sin(a))], 0.6))
    pts = []
    for i in range(16):
        a = -math.pi / 2 + i * math.pi / 8
        rr = r if i % 2 == 0 else r * 0.36
        if i % 4 == 2: rr = r * 0.62
        pts.append((cx + rr * math.cos(a), cy + rr * math.sin(a)))
    d = "M" + " L".join(f"{f(x)},{f(y)}" for x, y in pts) + " Z"
    out.append(f'<path d="{d}" fill="{INK}"/>')
    s.add("".join(out))

def hatch_rect(x, y, w, h, step, vertical=False, sw=0.6):
    out = []
    if vertical:
        xx = x + step / 2
        while xx < x + w: out.append(polyline([(xx, y), (xx, y + h)], sw)); xx += step
    else:
        yy = y + step / 2
        while yy < y + h: out.append(polyline([(x, yy), (x + w, yy)], sw)); yy += step
    return "".join(out)

def temple(s, clip_id, cx, base, k=1.0, door=True):
    """Pórtico clásico: escalinata, 4 columnas, entablamento y frontón."""
    o = []
    R = lambda x, y, w, h, sw=1.0: f'<rect x="{f(x)}" y="{f(y)}" width="{f(w)}" height="{f(h)}" fill="{PAPER}" stroke="{INK}" stroke-width="{sw}"/>'
    # escalinata
    for i, (w, h) in enumerate([(124, 6), (114, 6), (104, 6)]):
        w, h = w * k, h * k
        y = base - (i + 1) * h
        o.append(R(cx - w / 2, y, w, h, 0.9 * max(k, .6)))
        o.append(hatch_rect(cx - w / 2, y + h * 0.45, w, h * 0.55, 1.6 * k, sw=0.45 * max(k, .7)))
    top = base - 18 * k
    colH = 62 * k
    # muro del fondo (cella) en sombra
    o.append(R(cx - 44 * k, top - colH, 88 * k, colH, 0.6))
    o.append(hatch_rect(cx - 44 * k, top - colH, 88 * k, colH, 2.2 * k, vertical=True, sw=0.5 * max(k, .7)))
    if door:
        o.append(R(cx - 11 * k, top - 34 * k, 22 * k, 34 * k, 0.9))
        o.append(hatch_rect(cx - 11 * k, top - 34 * k, 22 * k, 34 * k, 1.15 * k, sw=0.6 * max(k, .7)))
    # columnas
    for xi in (-39, -16, 16, 39):
        x = cx + xi * k
        cw = 10 * k
        o.append(R(x - cw / 2, top - colH, cw, colH, 0.9 * max(k, .6)))
        for fl in (-2.6, 0, 2.6):  # estrías
            o.append(polyline([(x + fl * k, top - colH + 3 * k), (x + fl * k, top - 2 * k)], 0.5 * max(k, .7)))
        o.append(polyline([(x + 3.6 * k, top - colH), (x + 3.6 * k, top)], 1.3 * max(k, .6)))  # sombra lateral
        o.append(R(x - 7.5 * k, top - colH - 4 * k, 15 * k, 4 * k, 0.9 * max(k, .6)))  # capitel
        o.append(R(x - 7 * k, top - 3 * k, 14 * k, 3 * k, 0.8 * max(k, .6)))           # basa
    # entablamento
    ey = top - colH - 4 * k - 11 * k
    o.append(R(cx - 54 * k, ey, 108 * k, 11 * k, 1.0 * max(k, .6)))
    o.append(polyline([(cx - 54 * k, ey + 4 * k), (cx + 54 * k, ey + 4 * k)], 0.6 * max(k, .7)))
    o.append(hatch_rect(cx - 54 * k, ey + 6.5 * k, 108 * k, 4.5 * k, 1.4 * k, sw=0.45 * max(k, .7)))
    # frontón
    ax, ay = cx, ey - 30 * k
    tri = f"M{f(cx - 60 * k)},{f(ey)} L{f(ax)},{f(ay)} L{f(cx + 60 * k)},{f(ey)} Z"
    inner = f"M{f(cx - 47 * k)},{f(ey - 4 * k)} L{f(ax)},{f(ay + 9 * k)} L{f(cx + 47 * k)},{f(ey - 4 * k)} Z"
    o.append(f'<path d="{tri}" fill="{PAPER}" stroke="{INK}" stroke-width="{1.1 * max(k, .6):.2f}" stroke-linejoin="round"/>')
    o.append(f'<path d="{inner}" fill="none" stroke="{INK}" stroke-width="{0.7 * max(k, .6):.2f}"/>')
    tid = s.clip(inner)
    th = []
    xx = cx - 50 * k
    while xx < cx + 50 * k:
        th.append(polyline([(xx, ey), (xx + 18 * k, ay)], 0.45 * max(k, .7))); xx += 2.0 * k
    o.append(f'<g clip-path="url(#{tid})">{"".join(th)}</g>')
    # óculo en el tímpano
    o.append(f'<circle cx="{f(cx)}" cy="{f(ey - 11 * k)}" r="{f(4.2 * k)}" fill="{PAPER}" stroke="{INK}" stroke-width="{0.8 * max(k, .6):.2f}"/>')
    s.add(f'<g clip-path="url(#{clip_id})">{"".join(o)}</g>')
    return ay

def laurel(s, clip_id, p0, p1, p2, n=11, side=1, size=1.0):
    """Rama de laurel sobre una curva cuadrática."""
    o = []
    def Q(t):
        return ((1 - t) ** 2 * p0[0] + 2 * (1 - t) * t * p1[0] + t * t * p2[0],
                (1 - t) ** 2 * p0[1] + 2 * (1 - t) * t * p1[1] + t * t * p2[1])
    stem = [Q(i / 40) for i in range(41)]
    o.append(polyline(stem, 1.3 * size))
    for i in range(n):
        t = 0.08 + 0.86 * i / (n - 1)
        x, y = Q(t)
        x2, y2 = Q(min(1, t + 0.01))
        ang = math.degrees(math.atan2(y2 - y, x2 - x))
        for sgn in (-1, 1):
            a = ang + sgn * 38 * side
            L = (15 - 5 * t) * size
            W = L * 0.34
            rad = math.radians(a)
            ex, ey = x + L * math.cos(rad), y + L * math.sin(rad)
            nx, ny = -math.sin(rad) * W, math.cos(rad) * W
            mx, my = x + L * 0.5 * math.cos(rad), y + L * 0.5 * math.sin(rad)
            d = (f"M{f(x)},{f(y)} Q{f(mx + nx)},{f(my + ny)} {f(ex)},{f(ey)} "
                 f"Q{f(mx - nx)},{f(my - ny)} {f(x)},{f(y)} Z")
            o.append(f'<path d="{d}" fill="{PAPER}" stroke="{INK}" stroke-width="{0.8 * size:.2f}"/>')
            o.append(polyline([(x, y), (ex, ey)], 0.5 * size))
            for j in range(1, 4):  # sombra en media hoja
                u = j / 4.2
                bx, by = x + (ex - x) * u, y + (ey - y) * u
                o.append(polyline([(bx, by), (bx + nx * 0.8 * (1 - abs(u - .5)), by + ny * 0.8 * (1 - abs(u - .5)))], 0.45 * size))
        if i == n - 1:
            o.append(f'<circle cx="{f(p2[0])}" cy="{f(p2[1])}" r="{2.4 * size:.1f}" fill="{INK}"/>')
    s.add(f'<g clip-path="url(#{clip_id})">{"".join(o)}</g>')

def sunburst(s, clip_id, cx, cy, r0, r1, n=46):
    o = []
    for i in range(n):
        a = math.pi + i * math.pi / (n - 1)
        rr = r1 * (0.82 if i % 2 else 1.0)
        o.append(polyline([(cx + r0 * math.cos(a), cy + r0 * math.sin(a)),
                           (cx + rr * math.cos(a), cy + rr * math.sin(a))], 0.55))
    s.add(f'<g clip-path="url(#{clip_id})">{"".join(o)}</g>')

INNER = "M18,18 L382,18 L382,382 L18,382 Z"

# ---------------------------------------------------------------- emblemas
def emblem_cima():
    s = Svg(); frame(s); c = s.clip(INNER)
    sky(s, c, halo=(200, 84, 58))
    star(s, 200, 84, 15)
    hill(s, c, lambda x: 150 + 118 * ((x - 200) / 182) ** 2 + 4 * math.sin(x / 17), 5.2, 0.55)
    hill(s, c, lambda x: 212 + 0.0032 * (x - 95) ** 2 + 3 * math.sin(x / 13), 4.2, 0.6)
    hill(s, c, lambda x: 236 + 0.0036 * (x - 318) ** 2 + 3 * math.sin(x / 11 + 1), 3.8, 0.62)
    for x, h, w in [(50, 36, 6), (65, 46, 7), (80, 32, 6), (296, 40, 7), (312, 50, 8), (352, 34, 6)]:
        r = (lambda x: 212 + 0.0032 * (x - 95) ** 2) if x < 200 else (lambda x: 236 + 0.0036 * (x - 318) ** 2)
        cypress(s, c, x, r(x) + 3, h, w)
    hill(s, c, lambda x: 322 + 9 * math.sin(x / 37) + 0.0012 * (x - 200) ** 2, 3.0, 0.75)
    road(s, c, [(205, 386), (245, 345), (168, 300), (228, 255), (186, 212), (210, 178), (200, 152)], 34, 2)
    for x, h, w in [(44, 84, 11), (362, 70, 10)]:
        cypress(s, c, x, 386, h, w)
    return s.out()

def emblem_portico():
    s = Svg(); frame(s); c = s.clip(INNER)
    sky(s, c, y1=300, halo=(200, 150, 70))
    sunburst(s, c, 200, 150, 74, 165)
    hill(s, c, lambda x: 300 + 3 * math.sin(x / 23), 3.0, 0.7)
    temple(s, c, 200, 312, k=1.55)
    laurel(s, c, (60, 372), (20, 250), (92, 150), n=12, side=1, size=1.1)
    laurel(s, c, (340, 372), (380, 250), (308, 150), n=12, side=-1, size=1.1)
    return s.out()

def emblem_casa_cima():
    s = Svg(); frame(s); c = s.clip(INNER)
    sky(s, c, halo=(200, 62, 46))
    star(s, 200, 62, 12)
    hill(s, c, lambda x: 158 + 120 * ((x - 200) / 182) ** 2 + 3 * math.sin(x / 17), 5.0, 0.55)
    temple(s, c, 200, 162, k=0.55)
    hill(s, c, lambda x: 222 + 0.0032 * (x - 90) ** 2 + 3 * math.sin(x / 13), 4.2, 0.6)
    hill(s, c, lambda x: 244 + 0.0036 * (x - 320) ** 2 + 3 * math.sin(x / 11 + 1), 3.8, 0.62)
    for x, h, w in [(48, 36, 6), (63, 46, 7), (300, 42, 7), (317, 52, 8)]:
        r = (lambda x: 222 + 0.0032 * (x - 90) ** 2) if x < 200 else (lambda x: 244 + 0.0036 * (x - 320) ** 2)
        cypress(s, c, x, r(x) + 3, h, w)
    hill(s, c, lambda x: 326 + 9 * math.sin(x / 37) + 0.0012 * (x - 200) ** 2, 3.0, 0.75)
    road(s, c, [(205, 386), (248, 346), (166, 302), (230, 258), (184, 214), (206, 185), (200, 164)], 34, 2)
    for x, h, w in [(42, 84, 11), (364, 72, 10)]:
        cypress(s, c, x, 386, h, w)
    return s.out()

if __name__ == "__main__":
    import os
    out = os.path.join(os.path.dirname(os.path.abspath(__file__)), "salida")
    os.makedirs(out, exist_ok=True)
    for name, fn in [("cima", emblem_cima), ("portico", emblem_portico), ("casa-cima", emblem_casa_cima)]:
        svg = fn()
        open(os.path.join(out, f"{name}.svg"), "w").write(svg)
        print(name, len(svg) // 1024, "KB")
