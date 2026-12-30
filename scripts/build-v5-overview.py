"""Render the one-page V5 overview from its public Markdown source.

Run after npm ci with Python 3.12, reportlab==4.4.10, fonttools==4.61.1
and brotli==1.2.1. The website's own font files supply all typefaces.
"""

import argparse
from html import escape
from io import BytesIO
from pathlib import Path
import re

from fontTools.ttLib import TTFont as WebFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.lib.colors import HexColor
from reportlab.lib.pagesizes import A4
from reportlab.lib.styles import ParagraphStyle
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas
from reportlab.platypus import Paragraph


ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "public/documents"
INK, GOLD, TEXT = "#102d3b", "#99642f", "#314b59"
WIDTH, HEIGHT = A4
LEFT, RIGHT = 46, WIDTH - 46
LINK = re.compile(r"\[([^\]]+)\]\((https://[^)]+)\)")


def register_font(name, family, weight):
    files = ROOT / "node_modules/@fontsource-variable" / family / "files"
    font = WebFont(files / f"{family}-latin-wght-normal.woff2", recalcTimestamp=False)
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    font.flavor = None
    buffer = BytesIO()
    font.save(buffer)
    buffer.seek(0)
    pdfmetrics.registerFont(TTFont(name, buffer))


def paragraph(pdf, value, x, y, size, leading, color, font="Body"):
    markup = LINK.sub(r'<link href="\2" color="#175b77"><u>\1</u></link>', escape(value))
    style = ParagraphStyle(
        "text", fontName=font, fontSize=size, leading=leading, textColor=HexColor(color)
    )
    item = Paragraph(markup, style)
    _, height = item.wrap(RIGHT - x, y)
    item.drawOn(pdf, x, y - height)
    return y - height


def render(source, output):
    register_font("Display", "manrope", 730)
    register_font("Body", "dm-sans", 425)
    title, edition, lead, *sections = re.split(r"\n\s*\n", source.strip())
    if not title.startswith("# ") or len(sections) % 2:
        raise ValueError("Expected a title, date, summary and pairs of headings and paragraphs")
    title = title[2:]
    pdf = Canvas(str(output), pagesize=A4, invariant=True, lang="en")
    pdf.setAuthor("Rldcoin")
    pdf.setTitle(title)
    pdf.setFillColor(HexColor(INK))
    pdf.rect(LEFT, HEIGHT - 39, RIGHT - LEFT, 2, fill=1, stroke=0)
    pdf.setFillColor(HexColor(GOLD))
    pdf.rect(LEFT, HEIGHT - 39, 74, 2, fill=1, stroke=0)
    y = paragraph(pdf, title, LEFT, HEIGHT - 55, 30, 39, INK, "Display")
    y = paragraph(pdf, edition, LEFT, y - 5, 10, 14, GOLD)
    y = paragraph(pdf, lead, LEFT, y - 17, 13, 18, INK)

    for i, (heading, text) in enumerate(zip(sections[::2], sections[1::2]), start=1):
        if not heading.startswith("## "):
            raise ValueError(f"Expected a section heading at section {i}")
        y -= 21
        pdf.bookmarkHorizontalAbsolute(f"section{i}", y)
        pdf.addOutlineEntry(heading[3:], f"section{i}")
        paragraph(pdf, f"{i:02}", LEFT, y - 4, 10, 13, GOLD, "Display")
        y = paragraph(pdf, heading[3:], LEFT + 31, y, 15, 20, INK, "Display")
        y = paragraph(pdf, text, LEFT + 31, y - 5, 11.1, 15.5, TEXT)
    if y < 70:
        raise ValueError(f"Overview would exceed one page by {70 - y:.1f} points")

    pdf.setStrokeColor(HexColor("#c5d1d4"))
    pdf.line(LEFT, 53, RIGHT, 53)
    pdf.setFont("Display", 9)
    pdf.setFillColor(HexColor(INK))
    pdf.drawString(LEFT, 33, "rldcoin.com")
    pdf.linkURL("https://rldcoin.com/", (LEFT, 30, LEFT + 54, 44))
    pdf.drawRightString(RIGHT, 33, "V5   /   RESEARCH BUILD")
    pdf.save()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--output", type=Path, default=DOCS / "rldcoin-v5-overview.pdf")
    arguments = parser.parse_args()
    render((DOCS / "rldcoin-overview.md").read_text(encoding="utf-8"), arguments.output)
