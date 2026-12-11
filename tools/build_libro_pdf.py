#!/usr/bin/env python3
"""Genera el PDF descargable de un libro (M1 o M2) con marca de agua del autor.

Uso:  python3 tools/build_libro_pdf.py [m1|m2]   (por defecto, m1)
Después, súbelo en Supabase → Storage → libros, en la raíz y con el mismo nombre (reemplazando el anterior).
El archivo no se publica en el sitio: solo se descarga con un pase vigente.
Necesita Playwright y Google Chrome. Sirve la app localmente, abre el libro en
modo impresión (?imprimir=1), espera a que se paginen las hojas A4 y lo
imprime a PDF. Luego agrega los metadatos de autor con pypdf.
"""
import os, subprocess, sys, time
from playwright.sync_api import sync_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
# No va al sitio público: se sube a Supabase → Storage → libros (raíz)
EXAM = (sys.argv[1] if len(sys.argv) > 1 else "m1").lower()
assert EXAM in ("m1", "m2"), "Usa m1 o m2"
NUM = EXAM[1]
OUT = os.path.join(ROOT, "tools", "salida", f"Libro-M{NUM}-Benjamin-Gonzalez.pdf")
AUTHOR = "Benjamín González"
PORT = 8799
KATEX = os.environ.get("KATEX_DIST", "")  # carpeta local de KaTeX, si no hay internet

def route(r):
    u = r.request.url
    if KATEX:
        if "katex.min.js" in u: return r.fulfill(path=KATEX + "/katex.min.js", content_type="application/javascript")
        if "auto-render" in u: return r.fulfill(path=KATEX + "/contrib/auto-render.min.js", content_type="application/javascript")
        if "katex.min.css" in u: return r.fulfill(path=KATEX + "/katex.min.css", content_type="text/css")
        if "cdnjs" in u and u.endswith((".woff2", ".woff", ".ttf")): return r.fulfill(path=KATEX + "/fonts/" + u.split("/")[-1])
    if "supabase" in u or "jsdelivr" in u or "google" in u: return r.abort()
    return r.continue_()

def main():
    srv = subprocess.Popen([sys.executable, "-m", "http.server", str(PORT)], cwd=ROOT,
                           stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)
    os.makedirs(os.path.dirname(OUT), exist_ok=True)
    tmp = OUT + ".tmp"
    try:
        with sync_playwright() as p:
            b = p.chromium.launch(executable_path=os.environ.get("CHROME", "/usr/bin/google-chrome"))
            ctx = b.new_context(viewport={"width": 794, "height": 1122}, service_workers="block")
            pg = ctx.new_page()
            pg.route("**/*", route)
            pg.goto(f"http://localhost:{PORT}/?prueba={EXAM}&imprimir=1#/libro")
            pg.wait_for_selector("body[data-print-ready]", timeout=120000)
            pg.evaluate("document.fonts.ready")
            pg.wait_for_timeout(800)
            total = pg.get_attribute("body", "data-print-ready")
            over = pg.evaluate("Array.from(document.querySelectorAll('.book-page .pg-body')).filter(b=>b.scrollHeight>b.clientHeight+4).length")
            pg.emulate_media(media="print")
            pg.pdf(path=tmp, format="A4", print_background=True, prefer_css_page_size=True,
                   margin={"top": "0", "right": "0", "bottom": "0", "left": "0"})
            b.close()
    finally:
        srv.terminate()

    from pypdf import PdfReader, PdfWriter
    r = PdfReader(tmp)
    w = PdfWriter(clone_from=r)
    w.add_metadata({"/Title": f"Libro de Matemática {NUM} · PAES M{NUM}", "/Author": AUTHOR,
                    "/Subject": f"Preparación PAES M{NUM} · Jitaku", "/Creator": "Jitaku",
                    "/Keywords": f"PAES, M{NUM}, matemática, Jitaku"})
    with open(OUT, "wb") as f:
        w.write(f)
    os.remove(tmp)
    print(f"PDF: {len(r.pages)} páginas A4 (libro: {total}), {over} con desborde → {os.path.relpath(OUT, ROOT)} ({os.path.getsize(OUT)//1024} KB)")

if __name__ == "__main__":
    main()
