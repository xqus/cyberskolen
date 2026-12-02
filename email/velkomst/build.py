#!/usr/bin/env python3
"""Compose the welcome-email illustrations from the illustration kit.

    python3 build.py <illustration-kit-dir> <repo-root>

Writes SVG sources to ./svg/. Run `node render.mjs` afterwards to export PNGs
(email clients don't show SVG).
"""
import re, sys, pathlib

KIT = pathlib.Path(sys.argv[1])
REPO = pathlib.Path(sys.argv[2])
OUT = pathlib.Path(__file__).parent / "svg"
OUT.mkdir(exist_ok=True)


def part(path, x, y, w, h=None):
    """Inline a kit SVG as a nested <svg> placed at x,y with width w."""
    src = pathlib.Path(path).read_text()
    src = re.sub(r"<metadata>.*?</metadata>", "", src, flags=re.S)
    m = re.search(r"<svg([^>]*)>(.*)</svg>", src, flags=re.S)
    attrs, body = m.group(1), m.group(2)
    vb = re.search(r'viewBox="([^"]+)"', attrs).group(1)
    vx, vy, vw, vh = map(float, vb.split())
    if h is None:
        h = w * vh / vw
    return (f'<svg x="{x}" y="{y}" width="{w}" height="{h:.1f}" viewBox="{vb}" '
            f'overflow="visible">{body}</svg>')


def ground(uid, w, h, glow, cx=0.5, cy=0.55, r=22):
    return f'''<defs>
<pattern id="{uid}-dots" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.5" fill="#262B35"/></pattern>
<radialGradient id="{uid}-glow" cx="50%" cy="50%" r="50%"><stop offset="0" stop-color="{glow}" stop-opacity=".38"/><stop offset=".55" stop-color="{glow}" stop-opacity=".14"/><stop offset="1" stop-color="{glow}" stop-opacity="0"/></radialGradient>
<clipPath id="{uid}-clip"><rect width="{w}" height="{h}" rx="{r}"/></clipPath>
</defs>
<g clip-path="url(#{uid}-clip)">
<rect width="{w}" height="{h}" fill="#0E1014"/>
<rect width="{w}" height="{h}" fill="url(#{uid}-dots)"/>
<ellipse cx="{w*cx}" cy="{h*cy}" rx="{w*0.42}" ry="{h*0.5}" fill="url(#{uid}-glow)"/>'''


def wrap(w, h, label, inner):
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {w} {h}" width="{w}" height="{h}" '
            f'role="img" aria-label="{label}">\n{inner}\n</svg>\n')


P = KIT / "piggen"
E = KIT / "elements"
S = E / "callouts"

# 1. Hero: Piggen waves, a welcome letter beside him.
w, h = 800, 400
inner = ground("hero", w, h, "#3DDC97", cx=0.5, cy=0.6)
inner += part(E / "messages/envelope-open.svg", 490, 150, 190)
inner += part(P / "piggen-hello.svg", 170, 70, 300)
inner += part(S / "sparkle-mint.svg", 640, 70, 44)
inner += part(S / "sparkle-violet.svg", 110, 90, 34)
inner += part(S / "sparkle-mint.svg", 690, 300, 26)
inner += "</g>"
(OUT / "velkommen.svg").write_text(wrap(w, h, "Piggen vinker ved siden av et åpent brev: velkommen til Cyberskolen", inner))

# 2. First lesson: the cover from lesson 1, with rounded corners.
w, h = 800, 450
inner = ground("l1", w, h, "#3DDC97")
inner += part(REPO / "theme/assets/img/lessons/grunnleggende/01-garn-ikke-stang.svg", 0, 0, 800, 450)
inner += "</g>"
(OUT / "forste-leksjon.svg").write_text(wrap(w, h, "En robot sender samme svindelmelding til tusenvis av mennesker. Én av dem er deg.", inner))

# 3. What you learn: four tiles (passwords, two-step, scam mail, updates).
w, h = 800, 220
inner = ground("learn", w, h, "#A894FF", cy=0.5)
tiles = [("security/key.svg", 160), ("security/code-6.svg", 170), ("messages/envelope-hook.svg", 160), ("files-and-system/refresh.svg", 160)]
tw, gap = 170, 23
x0 = (w - (4 * tw + 3 * gap)) / 2
for i, (f, s) in enumerate(tiles):
    x = x0 + i * (tw + gap)
    inner += f'<rect x="{x}" y="25" width="{tw}" height="170" rx="16" fill="#151820" stroke="#2A2F3A" stroke-width="1.5"/>'
    vb = re.search(r'viewBox="([^"]+)"', (E / f).read_text()).group(1).split()
    size = 130 if vb[2] == vb[3] else 150
    ph = size * float(vb[3]) / float(vb[2])
    inner += part(E / f, x + (tw - size) / 2, 25 + (170 - ph) / 2, size)
inner += "</g>"
(OUT / "dette-laerer-du.svg").write_text(wrap(w, h, "Fire ting du lærer: passord, totrinnsbekreftelse, svindel-e-post og oppdateringer", inner))

# 4. Sign-off: Piggen cheers, transparent background.
(OUT / "piggen-hilsen.svg").write_text(wrap(204, 204, "Piggen jubler", part(P / "piggen-cheer.svg", 0, 0, 204)))
print("wrote", *sorted(p.name for p in OUT.glob("*.svg")))
