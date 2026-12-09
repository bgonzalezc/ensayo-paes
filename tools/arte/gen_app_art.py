"""Ilustraciones para la app: logo simplificado y paisaje del encabezado."""
import math, importlib.util, os
HERE = os.path.dirname(os.path.abspath(__file__))
spec = importlib.util.spec_from_file_location("g", os.path.join(HERE, "gen_emblems.py"))
g = importlib.util.module_from_spec(spec); spec.loader.exec_module(g)

OUT = os.path.join(HERE, "..", "..", "assets")

def sky_wide(s, clip_id, x0, x1, y0, y1, step, halo=None, w0=0.5):
    out = []
    y = y0 + 1.5
    while y < y1:
        t = (y - y0) / (y1 - y0)
        segs = [(x0, x1)]
        if halo:
            cx, cy, R = halo
            dy = abs(y - cy)
            if dy < R:
                dx = math.sqrt(R * R - dy * dy)
                segs = [(x0, cx - dx), (cx + dx, x1)]
        for a, b in segs:
            if b - a > 1:
                out.append(g.polyline([(a, y), (b, y)], w0 - 0.22 * t))
        y += step * (0.85 + 0.9 * t)
    s.add(f'<g clip-path="url(#{clip_id})">{"".join(out)}</g>')

def mark():
    """Logo pequeño invertido (crema sobre cobalto), legible a 32-48 px."""
    ink, paper = g.INK, g.PAPER
    g.INK, g.PAPER = "#FBF6EA", "#1D3A9A"
    s = g.Svg()
    s.add(f'<rect x="8" y="8" width="384" height="384" fill="{g.PAPER}" stroke="{g.INK}" stroke-width="12"/>')
    c = s.clip(g.INNER)
    sky_wide(s, c, 18, 382, 18, 170, 11, halo=(200, 70, 56), w0=1.4)
    g.star(s, 200, 70, 22)
    g.hill(s, c, lambda x: 170 + 120 * ((x - 200) / 182) ** 2, 13, 1.6, shade=False)
    g.temple(s, c, 200, 174, k=0.95, door=True)
    g.hill(s, c, lambda x: 262 + 0.003 * (x - 80) ** 2, 12, 1.7, shade=False)
    g.hill(s, c, lambda x: 296 + 0.0035 * (x - 330) ** 2, 11, 1.8, shade=False)
    g.road(s, c, [(205, 386), (250, 340), (170, 290), (215, 230), (200, 176)], 44, 6)
    out = s.out()
    g.INK, g.PAPER = ink, paper
    return out

def landscape():
    """Paisaje ancho para el encabezado: colinas, cipreses y la casa en la cima."""
    W, H = 1200, 330
    s = g.Svg()
    full = s.clip(f"M0,0 L{W},0 L{W},{H} L0,{H} Z")
    def hill(r, sp, w, shade=True):
        g.hill(s, full, r, sp, w, x0=0, x1=W, bottom=H, shade=shade, step=10, depth=H - 110)
    # halo de la estrella sobre la cima
    g.star(s, 860, 46, 13)
    hill(lambda x: 128 + 0.00042 * (x - 860) ** 2 + 6 * math.sin(x / 47), 5.4, 0.55)
    g.temple(s, full, 860, 132, k=0.62)
    hill(lambda x: 196 + 0.00055 * (x - 300) ** 2 + 5 * math.sin(x / 29), 4.6, 0.6)
    for x, h, w in [(150, 40, 7), (172, 52, 8), (196, 36, 6), (420, 44, 7), (440, 34, 6)]:
        cy = 196 + 0.00055 * (x - 300) ** 2 + 5 * math.sin(x / 29)
        g.cypress(s, full, x, cy + 4, h, w)
    hill(lambda x: 238 + 0.0006 * (x - 1040) ** 2 + 4 * math.sin(x / 23 + 1), 4.0, 0.62)
    for x, h, w in [(960, 48, 8), (985, 60, 9), (1010, 42, 7), (1140, 50, 8)]:
        cy = 238 + 0.0006 * (x - 1040) ** 2 + 4 * math.sin(x / 23 + 1)
        g.cypress(s, full, x, cy + 4, h, w)
    hill(lambda x: 284 + 10 * math.sin(x / 61) + 6 * math.sin(x / 17), 3.2, 0.75)
    g.road(s, full, [(560, 336), (640, 300), (560, 262), (700, 228), (640, 196), (790, 168), (860, 134)], 40, 3)
    for x, h, w in [(60, 96, 13), (1170, 84, 12), (90, 70, 10)]:
        g.cypress(s, full, x, 334, h, w)
    return s.out(f"0 0 {W} {H}")

if __name__ == "__main__":
    open(f"{OUT}/jitaku-marca.svg", "w").write(mark())
    open(f"{OUT}/paisaje.svg", "w").write(landscape())
    for n in ("jitaku-marca.svg", "paisaje.svg"):
        print(n, os.path.getsize(f"{OUT}/{n}") // 1024, "KB")
