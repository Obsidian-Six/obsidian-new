#!/usr/bin/env python3
"""
Draws the diagrams used inside blog posts.

Each diagram is described in a small JSON file in content/diagrams/ and is
written as an SVG to Frontend/public/blog-diagrams/<same name>.svg, so a post
can show it with:

    ![Alt text that describes the diagram](/blog-diagrams/<name>.svg)

Run:   python3 deploy/make-diagram.py content/diagrams/<name>.json [more.json ...]
       python3 deploy/make-diagram.py --all

Spec:  { "type": "bars" | "steps" | "pairs" | "cards",
         "title": "...", "subtitle": "...", "source": "optional footnote", ... }

  bars   "items": [{"label": "...", "value": 18000, "display": "₹18,000"}], optional "highlight": index
  steps  "items": [{"title": "...", "text": "..."}]            (a numbered flow, top to bottom)
  pairs  "left": "Before", "right": "After", "rows": [{"label": "optional", "left": "...", "right": "..."}]
  cards  "items": [{"title": "...", "tag": "optional", "points": ["...", "..."]}]   (2 to 4 columns)

Only standard Python is used. Keep text short: the picture must read at a glance.
"""
import json
import sys
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SPECS = ROOT / "content" / "diagrams"
OUT = ROOT / "Frontend" / "public" / "blog-diagrams"

W = 1200
PAD = 56
NAVY = "#052D69"
INK = "#0F172A"
MUTED = "#475569"
LINE = "#CBD5E1"
TINT = "#E6F0F9"
SOFT = "#F8FAFC"
ACCENT = "#1D6FD8"
FONT = "Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"


def wrap(text, size, width):
    """Breaks text into lines that fit `width` pixels at font `size` (rough average glyph width)."""
    limit = max(8, int(width / (size * 0.54)))
    lines, cur = [], ""
    for word in str(text).split():
        if cur and len(cur) + 1 + len(word) > limit:
            lines.append(cur)
            cur = word
        else:
            cur = f"{cur} {word}".strip()
    if cur:
        lines.append(cur)
    return lines or [""]


def text(x, y, lines, size, fill=INK, weight=400, anchor="start", gap=1.35):
    out = []
    for i, line in enumerate(lines):
        out.append(
            f'<text x="{x:.0f}" y="{y + i * size * gap:.0f}" font-size="{size}" font-weight="{weight}" '
            f'fill="{fill}" text-anchor="{anchor}">{escape(line)}</text>'
        )
    return "".join(out)


def block_height(lines, size, gap=1.35):
    return len(lines) * size * gap


def header(spec):
    parts, y = [], PAD + 34
    title = wrap(spec["title"], 38, W - 2 * PAD)
    parts.append(text(PAD, y, title, 38, NAVY, 800, gap=1.2))
    y += block_height(title, 38, 1.2)
    if spec.get("subtitle"):
        sub = wrap(spec["subtitle"], 22, W - 2 * PAD)
        parts.append(text(PAD, y + 4, sub, 22, MUTED))
        y += block_height(sub, 22) + 4
    return "".join(parts), y + 18


def bars(spec, y):
    items = spec["items"]
    top = max(float(i["value"]) for i in items) or 1
    label_w, value_w = 360, 190
    track = W - 2 * PAD - label_w - value_w
    parts = []
    for n, item in enumerate(items):
        label = wrap(item["label"], 22, label_w - 20)
        row_h = max(58, block_height(label, 22) + 22)
        strong = spec.get("highlight") == n
        parts.append(text(PAD, y + row_h / 2 - (len(label) - 1) * 15 + 8, label, 22, INK, 700 if strong else 500))
        width = max(6, track * float(item["value"]) / top)
        parts.append(f'<rect x="{PAD + label_w}" y="{y + row_h / 2 - 17:.0f}" width="{track}" height="34" rx="8" fill="{SOFT}"/>')
        parts.append(
            f'<rect x="{PAD + label_w}" y="{y + row_h / 2 - 17:.0f}" width="{width:.0f}" height="34" rx="8" '
            f'fill="{NAVY if strong else ACCENT}"/>'
        )
        shown = item.get("display", f'{item["value"]:,}')
        parts.append(text(W - PAD, y + row_h / 2 + 8, [shown], 24, NAVY, 800, "end"))
        y += row_h
    return "".join(parts), y


def steps(spec, y):
    parts = []
    items = spec["items"]
    box_w = W - 2 * PAD
    for n, item in enumerate(items):
        title = wrap(item["title"], 26, box_w - 130)
        body = wrap(item.get("text", ""), 21, box_w - 130) if item.get("text") else []
        h = 30 + block_height(title, 26, 1.25) + (block_height(body, 21) + 4 if body else 0) + 14
        parts.append(f'<rect x="{PAD}" y="{y:.0f}" width="{box_w}" height="{h:.0f}" rx="16" fill="{SOFT}" stroke="{LINE}"/>')
        parts.append(f'<circle cx="{PAD + 48}" cy="{y + h / 2:.0f}" r="26" fill="{NAVY}"/>')
        parts.append(text(PAD + 48, y + h / 2 + 9, [str(n + 1)], 26, "#FFFFFF", 800, "middle"))
        ty = y + 44
        parts.append(text(PAD + 100, ty, title, 26, INK, 700, gap=1.25))
        if body:
            parts.append(text(PAD + 100, ty + block_height(title, 26, 1.25) + 2, body, 21, MUTED))
        y += h
        if n < len(items) - 1:
            cx = PAD + 48
            parts.append(f'<path d="M{cx} {y + 4:.0f} V{y + 22:.0f} M{cx - 8} {y + 15:.0f} L{cx} {y + 24:.0f} L{cx + 8} {y + 15:.0f}" stroke="{NAVY}" stroke-width="3" fill="none" stroke-linecap="round" stroke-linejoin="round"/>')
            y += 30
    return "".join(parts), y


def pairs(spec, y):
    rows = spec["rows"]
    has_label = any(r.get("label") for r in rows)
    label_w = 230 if has_label else 0
    col_w = (W - 2 * PAD - label_w - 24) / 2
    lx, rx = PAD + label_w, PAD + label_w + col_w + 24
    parts = [
        f'<rect x="{lx:.0f}" y="{y:.0f}" width="{col_w:.0f}" height="50" rx="12" fill="{LINE}"/>',
        f'<rect x="{rx:.0f}" y="{y:.0f}" width="{col_w:.0f}" height="50" rx="12" fill="{NAVY}"/>',
        text(lx + 20, y + 33, [spec.get("left", "Before")], 22, INK, 800),
        text(rx + 20, y + 33, [spec.get("right", "After")], 22, "#FFFFFF", 800),
    ]
    y += 62
    for r in rows:
        left = wrap(r["left"], 21, col_w - 40)
        right = wrap(r["right"], 21, col_w - 40)
        label = wrap(r.get("label", ""), 20, label_w - 16) if r.get("label") else []
        h = max(block_height(left, 21), block_height(right, 21), block_height(label, 20)) + 30
        parts.append(f'<rect x="{lx:.0f}" y="{y:.0f}" width="{col_w:.0f}" height="{h:.0f}" rx="12" fill="{SOFT}" stroke="{LINE}"/>')
        parts.append(f'<rect x="{rx:.0f}" y="{y:.0f}" width="{col_w:.0f}" height="{h:.0f}" rx="12" fill="{TINT}" stroke="{LINE}"/>')
        if label:
            parts.append(text(PAD, y + 36, label, 20, NAVY, 700))
        parts.append(text(lx + 20, y + 36, left, 21, MUTED))
        parts.append(text(rx + 20, y + 36, right, 21, INK, 600))
        y += h + 10
    return "".join(parts), y


def cards(spec, y):
    items = spec["items"]
    n = len(items)
    gap = 20
    col_w = (W - 2 * PAD - gap * (n - 1)) / n
    laid, tallest = [], 0
    for item in items:
        title = wrap(item["title"], 26, col_w - 44)
        points = [wrap(p, 19, col_w - 66) for p in item.get("points", [])]
        h = 34 + (34 if item.get("tag") else 0) + block_height(title, 26, 1.25) + 12
        h += sum(block_height(p, 19) + 10 for p in points) + 16
        laid.append((item, title, points))
        tallest = max(tallest, h)
    parts = []
    for i, (item, title, points) in enumerate(laid):
        x = PAD + i * (col_w + gap)
        strong = spec.get("highlight") == i
        parts.append(f'<rect x="{x:.0f}" y="{y:.0f}" width="{col_w:.0f}" height="{tallest:.0f}" rx="18" fill="{TINT if strong else SOFT}" stroke="{NAVY if strong else LINE}" stroke-width="{2 if strong else 1}"/>')
        ty = y + 44
        if item.get("tag"):
            parts.append(text(x + 22, ty - 6, [item["tag"].upper()], 15, ACCENT, 800))
            ty += 30
        parts.append(text(x + 22, ty, title, 26, NAVY, 800, gap=1.25))
        ty += block_height(title, 26, 1.25) + 12
        for p in points:
            parts.append(f'<circle cx="{x + 30:.0f}" cy="{ty - 7:.0f}" r="4" fill="{ACCENT}"/>')
            parts.append(text(x + 44, ty, p, 19, INK))
            ty += block_height(p, 19) + 10
    return "".join(parts), y + tallest


DRAW = {"bars": bars, "steps": steps, "pairs": pairs, "cards": cards}


def render(spec):
    if spec.get("type") not in DRAW:
        raise ValueError(f'"type" must be one of {", ".join(DRAW)}')
    head, y = header(spec)
    body, y = DRAW[spec["type"]](spec, y)
    y += 26
    foot = ""
    if spec.get("source"):
        src = wrap(spec["source"], 17, W - 2 * PAD - 200)
        foot += text(PAD, y + 18, src, 17, MUTED)
        y_src = y + block_height(src, 17)
    else:
        y_src = y + 18
    foot += text(W - PAD, y + 18, ["obsidiansix.com"], 17, NAVY, 700, "end")
    height = int(y_src + PAD - 20)
    return (
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {height}" width="{W}" height="{height}" '
        f'role="img" font-family="{FONT}"><title>{escape(spec["title"])}</title>'
        f'<rect width="{W}" height="{height}" fill="#FFFFFF"/>'
        f'<rect x="0" y="0" width="{W}" height="10" fill="{NAVY}"/>{head}{body}{foot}</svg>\n'
    )


def main(argv):
    files = sorted(SPECS.glob("*.json")) if argv == ["--all"] else [Path(a) for a in argv]
    if not files:
        print(__doc__)
        return 1
    OUT.mkdir(parents=True, exist_ok=True)
    for f in files:
        spec = json.loads(f.read_text(encoding="utf-8"))
        target = OUT / (f.stem + ".svg")
        target.write_text(render(spec), encoding="utf-8")
        print(f"OK  {target.relative_to(ROOT)}")
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
