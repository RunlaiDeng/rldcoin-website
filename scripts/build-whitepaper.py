"""Build the public white paper and both diagrams from the website sources.

After npm ci, install reportlab==4.4.10, fonttools==4.61.1 and brotli==1.2.1.
DejaVu Sans (fonts-dejavu-core) provides the Unicode exponent digits.
Every section occupies one page. A layout overflow stops publication.
"""

import argparse
from datetime import datetime
from html import escape
from pathlib import Path
import re

from reportlab.lib.colors import HexColor
from reportlab.lib.enums import TA_LEFT, TA_RIGHT
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfgen.canvas import Canvas
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.platypus import Paragraph, Table, TableStyle

from paper_fonts import register_font
from whitepaper_diagrams import diagram_for, export_svgs

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "public/documents"
W, H = A4
WIDTH = 470
X, R = (W - WIDTH) / 2, (W + WIDTH) / 2
INK, TEXT, BRONZE, MUTED = "#102d3b", "#243d48", "#925d24", "#46636e"
LINE = HexColor("#becfd3")
COLUMNS = {
    "Design goal": (.31, .69),
    "Payment mode": (.30, .70),
    "Proposed technology": (.30, .70),
    "Participant": (.255, .745),
    "Check": (.24, .76),
    "Address": (.18, .41, .41),
    "Condition": (.34, .66),
    "Trial": (.28, .72),
    "Artifact": (.28, .72),
    "Question": (.35, .65),
    "Focus": (.21, .335, .455),
}


def paragraph(text, size, leading, color=TEXT, font="Body", align=TA_LEFT):
    value = re.sub(r"\*\*(.+?)\*\*", r"<b>\1</b>", escape(text))
    value = re.sub(r"\[([^\]]+)\]\((https://[^)]+)\)",
                   r'<link href="\2" color="#125d76"><u>\1</u></link>', value)
    # The bundled Latin font only provides some superscript digits.
    value = value.replace("²⁴", '<font name="Exponents">²⁴</font>')
    style = ParagraphStyle("paper", fontName=font, fontSize=size, leading=leading,
                           textColor=HexColor(color), alignment=align, splitLongWords=0)
    return Paragraph(value, style)


def table(block, size):
    lines = [[s.strip() for s in line.strip("|").split("|")] for line in block.splitlines()]
    align = lines.pop(1)
    fractions = COLUMNS[lines[0][0]]
    if any(len(row) != len(fractions) for row in [align, *lines]):
        raise ValueError("Table shape mismatch")
    rows = []
    for i, row in enumerate(lines):
        cells = []
        for j, cell in enumerate(row):
            numeric = align[j].endswith(":")
            font = "Bold" if i == 0 else ("Courier" if numeric else "Body")
            if numeric and pdfmetrics.stringWidth(cell, font, size) > WIDTH * fractions[j] - 12:
                raise ValueError("Numeric table cell exceeds the column width")
            cells.append(paragraph(cell, size, size * 1.28, INK if i == 0 else TEXT,
                                   font, TA_RIGHT if numeric else TA_LEFT))
        rows.append(cells)
    return Table(rows, colWidths=[WIDTH * f for f in fractions], style=TableStyle([
        ("BACKGROUND", (0, 0), (-1, 0), HexColor("#e5eff0")),
        ("ROWBACKGROUNDS", (0, 1), (-1, -1), [HexColor("#ffffff"), HexColor("#f5f8f8")]),
        ("LINEBELOW", (0, -1), (-1, -1), .55, LINE),
        ("VALIGN", (0, 0), (-1, -1), "MIDDLE"),
        ("TOPPADDING", (0, 0), (-1, -1), 5),
        ("BOTTOMPADDING", (0, 0), (-1, -1), 5),
    ]))


def flow(blocks, size):
    for block in blocks:
        if block.startswith("### "):
            yield 7, paragraph(block[4:], size + 1.7, size * 1.55, INK, "Display"), 5
        elif block.startswith("|"):
            yield 2, table(block, min(10.45, size - .65)), 12
        elif block.startswith("!["):
            caption, name = re.fullmatch(
                r"!\[(.+)\]\(https://rldcoin.com/diagrams/([\w-]+)\.svg\)", block
            ).groups()
            yield 1, diagram_for(name), 4
            yield 0, paragraph(caption, 9.6, 12.8, MUTED), 11
        elif block.startswith("```"):
            code = re.fullmatch(r"```text\n([^\n]+)\n```", block).group(1)
            mono = 10.3 if len(code) > 58 else 11.1
            if pdfmetrics.stringWidth(code, "Courier", mono) > WIDTH - 26:
                raise ValueError("Code line exceeds the page width")
            yield 1, Table([[code]], colWidths=[WIDTH], rowHeights=[31], style=TableStyle([
                ("FONT", (0, 0), (0, 0), "Courier", mono),
                ("TEXTCOLOR", (0, 0), (0, 0), HexColor(INK)),
                ("BACKGROUND", (0, 0), (0, 0), HexColor("#eff4f4")),
                ("LINEBEFORE", (0, 0), (0, 0), 1.7, HexColor(BRONZE)),
                ("VALIGN", (0, 0), (0, 0), "MIDDLE"),
                ("LEFTPADDING", (0, 0), (0, 0), 12),
            ])), 12
        else:
            yield 0, paragraph(block, size, size * 1.405), 9.5


def label(pdf, x, y, text, size, color, right=False, font="Bold"):
    pdf.setFont(font, size)
    pdf.setFillColor(HexColor(color))
    (pdf.drawRightString if right else pdf.drawString)(x, y, text)


def place(pdf, item, y):
    width, height = item.wrap(WIDTH, H)
    if width > WIDTH + .01 or y - height < 60:
        raise ValueError("Page overflow")
    item.drawOn(pdf, X, y - height)
    return y - height


def frame(pdf, date, page, last):
    label(pdf, X, H - 44, "R L D C O I N     /     W H I T E   P A P E R", 8.3, INK)
    label(pdf, R, H - 44, date, 9.3, MUTED, True)
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(.55)
    pdf.line(X, H - 54, R, H - 54)
    pdf.line(X, 48, R, 48)
    pdf.setStrokeColor(HexColor(BRONZE))
    pdf.setLineWidth(1.6)
    pdf.line(X, H - 54, X + 49, H - 54)
    label(pdf, X, 29, "rldcoin.com/whitepaper", 9, MUTED)
    pdf.linkURL("https://rldcoin.com/whitepaper", (X, 24, X + 106, 41))
    if page > 1:
        label(pdf, W / 2 - 19, 29, "Contents", 9, MUTED)
        pdf.linkRect("", "contents", (W / 2 - 22, 24, W / 2 + 22, 41))
    label(pdf, R, 29, f"{page:02}   /   {last:02}", 9, INK, True)


def render(source, output):
    register_font("Body", "dm-sans", 425)
    register_font("Bold", "dm-sans", 695)
    register_font("Display", "manrope", 730)
    pdfmetrics.registerFontFamily("Body", normal="Body", bold="Bold")
    pdfmetrics.registerFont(TTFont("Exponents", "DejaVuSans.ttf"))
    title, author, contact, date, *blocks = re.split(r"\n\s*\n", source.strip())
    title = title.removeprefix("# ")
    intro, sections = [], []
    current = intro
    for block in blocks:
        if block.startswith("## "):
            name = block[3:]
            if not sections:
                if name != "Eight design goals":
                    raise ValueError("Expected the design goals before section 1")
            else:
                number, name = name.split(". ", 1)
                if int(number) != len(sections):
                    raise ValueError("Section out of order")
            current = []
            sections.append((name, current))
        else:
            current.append(block)
    if len(sections) != 15:
        raise ValueError("Expected the goals and fourteen numbered sections")

    pdf = Canvas(str(output), pagesize=A4, invariant=True, lang="en")
    published = datetime.strptime(date, "%d %B %Y").strftime("D:%Y%m%d000000Z")
    pdf.setDateFormatter(lambda *_: published)
    pdf.setCreator("Rldcoin")
    pdf.setTitle(title)
    pdf.setAuthor(author)
    pdf.setSubject(f"Research white paper, {date}")
    pdf.bookmarkPage("contents")
    pdf.addOutlineEntry("Abstract and contents", "contents")
    frame(pdf, date, 1, len(sections) + 1)
    topic, purpose = title.split(" for ", 1)
    lines = (topic, "for " + purpose)
    title_size = min(28, WIDTH / max(pdfmetrics.stringWidth(s, "Display", 1) for s in lines))
    for i, line in enumerate(lines):
        label(pdf, X, H - 104 - i * 35, line, title_size, INK, font="Display")
    label(pdf, X, H - 174, author, 12, BRONZE)
    label(pdf, X + 90, H - 174, contact, 10.6, MUTED, font="Body")
    pdf.linkURL("mailto:" + contact.split()[0], (X + 90, H - 180, X + 213, H - 161))
    y = H - 199
    for block in intro:
        y = place(pdf, paragraph(block, 11.55, 16.35), y) - 10
    if y < 265:
        raise ValueError("Abstract intersects the contents")
    label(pdf, X, 239, "Contents", 13, INK, font="Display")
    label(pdf, R, 239, sections[0][0], 11, BRONZE, True)
    pdf.linkRect("", "s0", (R - 112, 233, R, 255))
    pdf.setStrokeColor(LINE)
    pdf.setLineWidth(.6)
    pdf.line(X, 228, R, 228)
    per_column = len(sections) // 2
    for n, (name, _) in enumerate(sections[1:], 1):
        x = X + ((n - 1) // per_column) * 245
        y = 205 - ((n - 1) % per_column) * 21
        label(pdf, x, y, f"{n:02}", 9, BRONZE)
        if pdfmetrics.stringWidth(name, "Body", 10) > 206:
            raise ValueError("Contents line too long")
        label(pdf, x + 19, y, name, 10, INK, font="Body")
        pdf.linkRect("", f"s{n}", (x, y - 5, x + 225, y + 14))
    pdf.showPage()

    for n, (name, blocks) in enumerate(sections):
        pdf.bookmarkPage(f"s{n}")
        pdf.addOutlineEntry(f"{n}. {name}" if n else name, f"s{n}")
        frame(pdf, date, n + 2, len(sections) + 1)
        if n:
            label(pdf, X, H - 102, f"{n:02}", 16, BRONZE, font="Display")
        title_size = min(21.8, (WIDTH - 36) / pdfmetrics.stringWidth(name, "Display", 1))
        label(pdf, X + (35 if n else 0), H - 102, name, title_size, INK, font="Display")
        top = H - 125
        for step in range(23):
            size = 12.1 - step * .1
            items = list(flow(blocks, size))
            used = sum(a + item.wrap(WIDTH, H)[1] + b for a, item, b in items) - items[-1][2]
            if top - used >= 67:
                break
        else:
            raise ValueError(f"Section {n} exceeds one page")
        y = top
        for before, item, after in items:
            y = place(pdf, item, y - before) - after
        print(f"Section {n:02}   body {size:.1f} pt   lower margin {top - used:.1f} pt")
        pdf.showPage()
    pdf.save()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--source", type=Path, default=DOCS / "rldcoin-whitepaper.md")
    parser.add_argument("--output", type=Path, default=DOCS / "rldcoin-whitepaper.pdf")
    parser.add_argument("--skip-svg-export", action="store_true")
    args = parser.parse_args()
    render(args.source.read_text(encoding="utf-8"), args.output)
    if not args.skip_svg_export:
        export_svgs(ROOT)
