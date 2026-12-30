"""Draw the same monochrome publication figures in PDF and standalone SVG."""

from pathlib import Path

from reportlab.graphics import renderSVG
from reportlab.graphics.shapes import Circle, Drawing, Line, Rect, String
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


def slot_schedule():
    drawing = frame("OPEN SLOTS AND ISSUANCE", "Example with three accepted blocks")
    label(drawing, 12, 119, "Block time", bold=True, align="start")
    label(drawing, 12, 90, "Slots open", align="start")
    label(drawing, 12, 66, "RLD issued", align="start")
    label(drawing, 12, 42, "Unused slots", align="start")
    rule(drawing, 8, WIDTH - 8, 109)
    for x, time, slots, issued in [(160, "Start", 1, 1), (282, "+ 10 s", 11, 2),
                                    (404, "+ 20 s", 21, 3)]:
        label(drawing, x, 119, time, bold=True)
        for y, value in ((90, slots), (66, issued), (42, slots - issued)):
            label(drawing, x, y, str(value), bold=(y == 66))
    rule(drawing, 8, WIDTH - 8, 31)
    label(drawing, WIDTH / 2, 12, "One slot opens per second. A block consumes at most one slot.", bold=True)
    return drawing


def branch_selection():
    drawing = frame("COMPETING HISTORIES", "Equal difficulty of 4 per block")
    for y, height in [(107, 2), (54, 3)]:
        drawing.add(Line(82, 80, 130, y, strokeColor=BLACK, strokeWidth=1,
                         strokeDashArray=[3, 3] if height == 2 else None))
        rule(drawing, 130, 130 + 83 * (height - 1), y, dashed=(height == 2))
        for n in range(height):
            x = 130 + 83 * n
            drawing.add(Circle(x, y, 13, fillColor=WHITE, strokeColor=BLACK))
            label(drawing, x, y - 3.5, ("A" if height == 2 else "B") + str(n + 1), bold=True)
    drawing.add(Rect(10, 66, 72, 28, strokeColor=BLACK, fillColor=WHITE))
    label(drawing, 46, 77, "Parent", bold=True)
    label(drawing, 350, 104, "+ 8 work", align="start")
    label(drawing, 350, 51, "+ 12 work", bold=True, align="start")
    rule(drawing, 8, WIDTH - 8, 30)
    label(drawing, WIDTH / 2, 11, "The node selects B3. A payment found only in A2 loses confirmation.", bold=True)
    return drawing


FIGURES = {
    "slot-schedule": (
        slot_schedule,
        "Open slots and actual issuance",
        "Three accepted blocks at ten-second intervals consume three of the "
        "twenty-one slots available by the last block.",
    ),
    "branch-selection": (
        branch_selection,
        "Choosing a branch by cumulative work",
        "Two branches share one parent. Branch A adds eight units of work. "
        "Branch B adds twelve, so the node selects B3.",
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
