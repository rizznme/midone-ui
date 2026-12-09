"""Builds the Midone UI logo files in this folder from their geometry.

  python3 brand/build.py   (needs fontTools for the wordmark: pip install fonttools)

The symbol, Slit: two squares of side 104, the second moved 88 along and 16 across; where
they overlap (16 x 88, on the centre) is cut out, and the whole turned 45 degrees. The
wordmark is Geist SemiBold (SIL Open Font License), turned into outlines.
"""
import math, sys
from pathlib import Path

HERE = Path(__file__).parent
NAVY, WHITE, BLACK = "#1e3a8a", "#ffffff", "#000000"


def turn(x, y, scale):
    a = math.radians(-45)
    return (round(128 + scale * (x * math.cos(a) - y * math.sin(a)), 2), round(128 + scale * (x * math.sin(a) + y * math.cos(a)), 2))


def square(x0, y0, x1, y1, scale):
    pts = [turn(x, y, scale) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
    return "M" + "L".join(f"{x} {y}" for x, y in pts) + "Z"


def symbol_path(slit=16, scale=0.92):
    # Moved (104 - slit) along and 16 across, so the overlap is `slit` wide and 88 long.
    half = (104 + (104 - slit)) / 2
    a = square(-half, -60, -half + 104, 44, scale)
    b = square(half - 104, -44, half, 60, scale)
    return f"{a} {b}"


def svg(body, view="0 0 256 256", title="Midone UI"):
    return f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{view}">\n  <title>{title}</title>\n{body}\n</svg>\n'


def wordmark(text, height_px, x, baseline, tracking=-0.01):
    from fontTools.ttLib import TTFont
    from fontTools.pens.svgPathPen import SVGPathPen
    from fontTools.pens.transformPen import TransformPen
    font = TTFont(sys.argv[1] if len(sys.argv) > 1 else HERE / "Geist-SemiBold.ttf")
    glyphs, cmap = font.getGlyphSet(), font.getBestCmap()
    upm = font["head"].unitsPerEm
    cap = font["OS/2"].sCapHeight
    s = height_px / cap  # the capitals are height_px tall
    paths, cursor = [], x
    for ch in text:
        name = cmap[ord(ch)]
        pen = SVGPathPen(glyphs)
        glyphs[name].draw(TransformPen(pen, (s, 0, 0, -s, cursor, baseline)))
        d = pen.getCommands()
        if d:
            paths.append(d)
        cursor += glyphs[name].width * s + tracking * upm * s
    return " ".join(paths), cursor


full = symbol_path()
small = symbol_path(slit=26, scale=1.0)  # 16-32 px: a wider slit, filling more of the square
(HERE / "midone-ui-symbol.svg").write_text(svg(f'  <path fill="{NAVY}" fill-rule="evenodd" d="{full}"/>'))
(HERE / "midone-ui-symbol-black.svg").write_text(svg(f'  <path fill="{BLACK}" fill-rule="evenodd" d="{full}"/>'))
(HERE / "midone-ui-symbol-white.svg").write_text(svg(f'  <path fill="{WHITE}" fill-rule="evenodd" d="{full}"/>'))
(HERE / "midone-ui-symbol-small.svg").write_text(svg(f'  <path fill="{NAVY}" fill-rule="evenodd" d="{small}"/>'))
# The favicon follows the browser: navy on light, Midone's dark-mode blue on dark.
(HERE / "favicon.svg").write_text(svg(f'  <style>path{{fill:{NAVY}}}@media (prefers-color-scheme:dark){{path{{fill:#4874f6}}}}</style>\n  <path fill-rule="evenodd" d="{small}"/>'))

# Lockup: the symbol, then the name; its capitals 40% of the symbol's height, centred on it.
words, end = wordmark("Midone UI", 92, 268, 174)
width = math.ceil(end + 8)
for name, mark, ink in (("midone-ui-logo.svg", NAVY, "#0f172a"), ("midone-ui-logo-white.svg", WHITE, WHITE), ("midone-ui-logo-black.svg", BLACK, BLACK)):
    (HERE / name).write_text(svg(f'  <path fill="{mark}" fill-rule="evenodd" d="{full}"/>\n  <path fill="{ink}" d="{words}"/>', f"0 0 {width} 256"))
print("written:", ", ".join(sorted(p.name for p in HERE.glob("*.svg"))))
