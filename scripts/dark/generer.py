#!/usr/bin/env python3
"""Mørk tilstand (Marco 2026-12-09): finder de faste farveklasser i platformens komponenter og skriver
src/styles/dark.css, som oversætter dem til den mørke palet, når <html data-theme="dark">.
Kør igen, når der er kommet nye farver i komponenterne:  python3 scripts/dark/generer.py"""
import re, pathlib, colorsys

ROOT = pathlib.Path(__file__).resolve().parents[2]
DIRS = ["src/components/platform", "src/components/shell", "src/components/ui", "src/components/courses", "src/app/(learner)"]
S = 'html[data-theme="dark"] .app'

# Paletten (platformens egne farver)
BG, SURF, RAISED, LINE = "#17100e", "#211714", "#2a1e1a", "rgb(255 255 255 / 0.09)"
TXT = (243, 236, 233)  # #f3ece9

def rgb(h):
    h = h.lstrip("#")
    if len(h) == 3: h = "".join(c * 2 for c in h)
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))

def lum(h):
    r, g, b = (c / 255 for c in rgb(h)); return 0.2126 * r + 0.7152 * g + 0.0722 * b

def sat(h):
    r, g, b = (c / 255 for c in rgb(h)); return colorsys.rgb_to_hls(r, g, b)[2]

def esc(cls):
    return re.sub(r'([\[\]#/.():,%!=])', r'\\\1', cls)

def alpha(a):
    if a is None: return None
    a = a.strip("[]"); v = float(a)
    return v / 100 if v > 1 else v

cls_re = re.compile(r'(?<![\w-])((?:hover:|focus:|group-hover:)?)(bg|text|border|ring|divide|from|via|to)-\[(#[0-9a-fA-F]{3,8})\](?:/(\[?[0-9.]+\]?))?')
found = set()
for d in DIRS:
    for f in (ROOT / d).rglob("*.tsx"):
        for m in cls_re.finditer(f.read_text()):
            found.add(m.groups())

rules = []
for pre, kind, hexc, a in sorted(found, key=lambda t: tuple(x or "" for x in t)):
    if len(hexc) not in (4, 7): continue
    A = alpha(a)
    L, s = lum(hexc), sat(hexc)
    cls = f"{pre}{kind}-[{hexc}]" + (f"/{a}" if a else "")
    sel = f"{S} .{esc(cls)}" + (":hover" if pre == "hover:" else "")
    prop = {"bg": "background-color", "text": "color", "border": "border-color", "ring": "--tw-ring-color", "divide": "border-color", "from": "--tw-gradient-from", "via": "--tw-gradient-via", "to": "--tw-gradient-to"}[kind]
    if kind == "divide": sel = f"{sel} > :not(:last-child)"
    val = None
    orange = s > 0.35 and rgb(hexc)[0] > rgb(hexc)[2] + 40
    green = s > 0.25 and rgb(hexc)[1] > rgb(hexc)[0] + 15
    if L < 0.2 and s < 0.35:                       # mørk neutral (#141416, #201613 …) → lys med samme styrke
        if kind == "text": val = f"rgb({TXT[0]} {TXT[1]} {TXT[2]} / {A if A is not None else 1})"
        elif kind == "bg" and A is not None: val = f"rgb(255 255 255 / {A})"
        elif kind in ("border", "ring", "divide"): val = f"rgb(255 255 255 / {min(0.35, (A if A is not None else 0.2) * 0.8)})"
    elif L > 0.82 and not orange and not green:    # lys neutral (#fff, #f7f7f8, #ececef …) → mørke flader og kanter
        if kind == "bg": val = SURF if L > 0.95 else RAISED
        elif kind in ("border", "ring", "divide"): val = LINE
        elif kind == "text": val = None             # hvid tekst står på farvede flader; den bliver hvid
    elif L > 0.82 and orange:                      # lys orange tone → orange skær
        if kind == "bg": val = "rgb(255 122 47 / 0.14)"
        elif kind in ("border", "ring"): val = "rgb(255 122 47 / 0.35)"
    elif L > 0.8 and green:
        if kind == "bg": val = "rgb(47 155 103 / 0.16)"
        elif kind in ("border", "ring"): val = "rgb(47 155 103 / 0.4)"
    elif kind == "text" and orange and L < 0.45:   # mørk orange tekst (læsbar på lyst) → lysere orange på mørkt
        val = "#ff9a5c"
    elif kind == "text" and green and L < 0.45:
        val = "#5cbf8f"
    elif kind == "text" and L < 0.45 and s < 0.35:  # mørk varm grå tekst
        val = f"rgb({TXT[0]} {TXT[1]} {TXT[2]} / 0.7)"
    if val:
        rules.append(f"{sel} {{ {prop}: {val}; }}")

# platformens rå farver (var(--pf-xxxxxx)): lyse bliver mørke flader, mørke bliver ved
pf = re.findall(r'^\s*(--pf-([0-9a-f]{3,6})):\s*#([0-9a-f]{3,6});', (ROOT / "src/styles/tokens.css").read_text(), re.M)
vars_ = []
for name, _, h in pf:
    h = "#" + h
    if lum(h) > 0.82:
        o = s = sat(h); orange = s > 0.3 and rgb(h)[0] > rgb(h)[2] + 30; green = s > 0.25 and rgb(h)[1] > rgb(h)[0] + 15
        vars_.append(f"  {name}: {'rgb(255 122 47 / 0.14)' if orange else 'rgb(47 155 103 / 0.16)' if green else (SURF if lum(h) > 0.95 else RAISED)};")
    elif lum(h) < 0.25 and sat(h) < 0.4:
        pass

out = f"""/* GENERERET af scripts/dark/generer.py (mørk tilstand, Marco 2026-12-09). Ret ikke i hånden: ret paletten i scriptet. */
html[data-theme="dark"] {{ color-scheme: dark; }}
html[data-theme="dark"] body {{ background: {BG}; }}
{S} {{
  --bg: {BG};
  --text: rgb({TXT[0]} {TXT[1]} {TXT[2]} / 0.86);
  --text-muted: rgb({TXT[0]} {TXT[1]} {TXT[2]} / 0.6);
  --heading: rgb({TXT[0]} {TXT[1]} {TXT[2]});
  --border: {LINE};
  --border-strong: rgb(255 255 255 / 0.16);
  --hover-fill: rgb(255 255 255 / 0.06);
  --pf-cream: {SURF};
{chr(10).join(vars_)}
  background: {BG};
}}
{S}, {S}:has([data-pf-cream][data-pf-dash]), {S}:has([data-pf-cream]) {{ background: {BG}; }}
{S} .app-top, {S} header.app-top {{ background: transparent; }}
{S} .bg-pf-white, {S} .bg-white {{ background-color: {SURF}; }}
{S} .app-card {{ background: {SURF}; border-color: {LINE}; }}
{S} .text-heading {{ color: var(--heading); }}
{S} input, {S} textarea, {S} select {{ color: var(--heading); }}
{S} ::placeholder {{ color: rgb({TXT[0]} {TXT[1]} {TXT[2]} / 0.4); }}
/* Sofia er filmet på hvid baggrund (mix-blend-multiply blander hvidt ind i siden). På mørk baggrund vises hun uden
   blanding, på et lyst kort med runde hjørner, så hun står tydeligt. */
{S} .mix-blend-multiply {{ mix-blend-mode: normal; background: #fff; border-radius: 18px; overflow: hidden; }}
/* Læringstid: de grå søjler bliver mørke. */
{S} {{ --lt-bar: rgb(255 255 255 / 0.12); }}
/* Knapper, der skal blive hvide på farvede flader (niveaukortet). */
{S} [data-keep-light] {{ background-color: #fff !important; }}
/* Blæk-knapper og -streger (data-ink, bg var(--pf-201613)) bliver lyse med mørk tekst, så de kan ses. */
{S} [data-ink] {{ background-color: rgb({TXT[0]} {TXT[1]} {TXT[2]}) !important; color: {BG} !important; }}
/* Badges: de låste ikke-optjente hexagoner er lyse; dæmp dem på mørk baggrund. */
{S} [data-badge-locked] {{ opacity: 0.45; }}
""" + "\n".join(rules) + "\n"
(ROOT / "src/styles/dark.css").write_text(out)
print(f"{len(rules)} farveklasser og {len(vars_)} variabler oversat → src/styles/dark.css")
