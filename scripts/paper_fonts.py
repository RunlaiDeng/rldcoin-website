"""Embed the same local fonts in both public documents."""
from io import BytesIO
from pathlib import Path

from fontTools.ttLib import TTFont as WebFont
from fontTools.varLib.instancer import instantiateVariableFont
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

ROOT = Path(__file__).resolve().parents[1]


def register_font(name, family, weight):
    files = ROOT / "node_modules/@fontsource-variable" / family / "files"
    font = WebFont(files / f"{family}-latin-wght-normal.woff2", recalcTimestamp=False)
    instantiateVariableFont(font, {"wght": weight}, inplace=True)
    # Distinguish instances of the same variable family in the PDF font cache.
    for record in font["name"].names:
        if record.nameID == 6:
            record.string = f"{family}-{weight}".encode(record.getEncoding())
    font.flavor = None
    buffer = BytesIO()
    font.save(buffer)
    buffer.seek(0)
    pdfmetrics.registerFont(TTFont(name, buffer))
