#!/usr/bin/env bash
# Rebuilds every mockup: HTML → JPG (2x) in ../mockups and one combined PDF.
# Needs: node + playwright (chromium), python3 with Pillow and pypdf.
set -euo pipefail
cd "$(dirname "$0")"
TMP="$(mktemp -d)"
node build.js
OUT_DIR="$TMP/png" PDF_DIR="$TMP/pdf" node render.js --pdf --scale=2
python3 - "$TMP" <<'PY'
import glob, os, sys
from PIL import Image
from pypdf import PdfReader, PdfWriter
Image.MAX_IMAGE_PIXELS = None
tmp = sys.argv[1]
os.makedirs('../mockups', exist_ok=True)
for f in sorted(glob.glob(tmp + '/png/*.png')):
    out = '../mockups/' + os.path.basename(f)[:-4] + '.jpg'
    Image.open(f).convert('RGB').save(out, quality=88, optimize=True, progressive=True, subsampling=0)
w = PdfWriter()
for f in sorted(glob.glob(tmp + '/pdf/*.pdf')):
    w.add_page(PdfReader(f).pages[0])
w.add_metadata({'/Title': 'Pastel Ceramica – Propunere de design (V1)'})
w.write('../Pastel-Ceramica-Design-Mockups.pdf')
PY
rm -rf "$TMP"
echo "done → ../mockups, ../Pastel-Ceramica-Design-Mockups.pdf"
