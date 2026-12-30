"""Draw the same monochrome publication figures in PDF and standalone SVG."""

from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Polygon, Rect, String
from reportlab.lib import colors

WIDTH = 470
HEIGHT = 172
BLACK, WHITE = colors.black, colors.white


def label(drawing, x, y, text, size=10, bold=False, align="middle"):
    drawing.add(String(x, y, text, textAnchor=align, fillColor=BLACK,
                       fontName="Helvetica-Bold" if bold else "Helvetica", fontSize=size))


def rule(drawing, left, right, y, dashed=False):
    drawing.add(Line(left, y, right, y, strokeColor=BLACK, strokeWidth=0.8,
                     strokeDashArray=[3, 3] if dashed else None))


def frame(title, note):
    drawing = Drawing(WIDTH, HEIGHT)
    drawing.add(Rect(0, 0, WIDTH, HEIGHT, fillColor=WHITE, strokeColor=None))
    label(drawing, 8, 155, title, 10, bold=True, align="start")
    label(drawing, WIDTH - 8, 155, note, 9.5, align="end")
    rule(drawing, 8, WIDTH - 8, 144)
    return drawing


def timeline(drawing, points, gap=None):
    y = 104
    if gap:
        left, right = gap
        rule(drawing, 9, left, y)
        rule(drawing, left, right, y, dashed=True)
        rule(drawing, right, 457, y)
    else:
        rule(drawing, 9, 457, y)
    drawing.add(Polygon([455, y - 3, 462, y, 455, y + 3],
                        fillColor=BLACK, strokeColor=None))
    for x, value in points:
        drawing.add(Circle(x, y, 3, strokeColor=BLACK, fillColor=BLACK))
        label(drawing, x, 119, value, 11, bold=True)


def slot_schedule():
    drawing = frame("GLOBAL SLOT SCHEDULE", "t0 = issuance start")
    points = [(55, "t0 + 0 s"), (151, "t0 + 1 s"),
              (319, "t0 + 4,095 s"), (415, "t0 + 4,096 s")]
    timeline(drawing, points, gap=(177, 293))
    label(drawing, 235, 112, "4,093 slots omitted", 9)
    for (x, _), root, slot in zip(points, ("0", "1", "4,095", "0"), (0, 0, 0, 1)):
        label(drawing, x, 82, f"Root {root}", bold=True)
        label(drawing, x, 67, f"Slot {slot}")
    rule(drawing, 8, WIDTH - 8, 52)
    label(drawing, WIDTH / 2, 31, "One slot opens each second across all roots.", 10, bold=True)
    label(drawing, WIDTH / 2, 15, "An open slot holds no balance. A certified Mint consumes it once and issues 1 RLD.")
    return drawing


def committee_handoff():
    drawing = frame("FIRST COMMITTEE HANDOFF", "Example at the last available signing position")
    points = [(76, "Height 65,535"), (235, "Height 65,536"), (394, "Height 65,537")]
    timeline(drawing, points)
    steps = [
        ("Ordinary batch", "Outgoing committee signs"),
        ("Handoff batch", "Both quorums approve"),
        ("Next ordinary batch", "Incoming committee signs"),
    ]
    for (x, _), (title, detail) in zip(points, steps):
        label(drawing, x, 82, title, bold=True)
        label(drawing, x, 67, detail, 9.5)
    label(drawing, 235, 54, "Outgoing committee commits", 9.5)
    rule(drawing, 8, WIDTH - 8, 42)
    label(drawing, WIDTH / 2, 19, "Ledger height continues. The incoming committee starts at signing position 0.")
    return drawing


FIGURES = {
    "slot-schedule": (
        slot_schedule,
        "Global slot schedule",
        "Root 0 opens slot 0 at the start and slot 1 after 4,096 seconds. "
        "A certified Mint consumes an open slot and issues 1 RLD.",
    ),
    "committee-handoff": (
        committee_handoff,
        "First committee handoff",
        "In this example both quorums approve the handoff at height 65,536. "
        "The outgoing committee commits it. The incoming committee signs at height 65,537.",
    ),
}


def diagram_for(name: str) -> Drawing:
    return FIGURES[name][0]()


def export_svgs(root: Path):
    directory = root / "public" / "diagrams"
    directory.mkdir(parents=True, exist_ok=True)
    for name, (_, title, description) in FIGURES.items():
        svg = renderSVG.drawToString(diagram_for(name))
        svg = svg.replace("<title>...</title>", f"<title>{title}</title>")
        svg = svg.replace("<desc>...</desc>", f"<desc>{description}</desc>")
        # Standalone SVG viewers may have only a system sans-serif font.
        svg = svg.replace("font-family: Helvetica-Bold;", "font-family: Helvetica; font-weight: bold;")
        svg = svg.replace("font-family: Helvetica;", "font-family: Helvetica, Arial, sans-serif;")
        (directory / f"{name}.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    export_svgs(Path(__file__).resolve().parents[1])
