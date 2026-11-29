"""Lining digits for the share cards (V07.1).

The display face (Cormorant Garamond, SIL OFL 1.1, no reserved font name) draws old-style figures
by default. On screen the app switches to its lining figures with `font-variant-numeric`, but a
canvas cannot: share cards showed "Reisetag ı". This script derives a tiny font that holds only the
ten digits, mapped to the face's own lining glyphs (OpenType feature `lnum`), with the weight axis
kept. The card fonts list it first with `unicode-range` 0-9, so digits come from it and every
other character from Cormorant Garamond.

Build tool only (not part of the app or of `npm run check`). Run with fontTools 4.55 and brotli:
    python scripts/lining-digits.py \
      node_modules/@fontsource-variable/cormorant-garamond/files/cormorant-garamond-latin-wght-normal.woff2 \
      src/share/arcana-lining-digits.woff2
"""
import sys

from fontTools import subset
from fontTools.ttLib import TTFont

src, out = sys.argv[1], sys.argv[2]
font = TTFont(src)
cmap = font.getBestCmap()
digits = {ord(str(d)): cmap[ord(str(d))] for d in range(10)}

# Single substitutions of the feature 'lnum': old-style glyph -> lining glyph.
gsub = font['GSUB'].table
lnum = {}
for rec in gsub.FeatureList.FeatureRecord:
    if rec.FeatureTag != 'lnum':
        continue
    for index in rec.Feature.LookupListIndex:
        lookup = gsub.LookupList.Lookup[index]
        for sub in lookup.SubTable:
            sub = getattr(sub, 'ExtSubTable', sub)
            lnum.update(getattr(sub, 'mapping', {}))
missing = [chr(c) for c, g in digits.items() if g not in lnum]
if missing:
    raise SystemExit(f'no lining glyph for {missing}')

# Point the digits at their lining glyphs, then keep only those glyphs.
for table in font['cmap'].tables:
    if table.isUnicode():
        for code, glyph in digits.items():
            table.cmap[code] = lnum[glyph]
options = subset.Options()
options.flavor = 'woff2'
options.layout_features = []
options.name_IDs = []
options.notdef_outline = True
subsetter = subset.Subsetter(options)
subsetter.populate(unicodes=list(digits))
subsetter.subset(font)

# Own family name (OFL 1.1: a modified version is distributed under a name of its own).
name = font['name']
for rec in list(name.names):
    if rec.nameID in (1, 3, 4, 6, 16, 17):
        name.removeNames(nameID=rec.nameID)
for nid, value in ((1, 'Arcana Lining Digits'), (2, 'Regular'), (3, 'Arcana Lining Digits; derived from Cormorant Garamond'), (4, 'Arcana Lining Digits'), (6, 'ArcanaLiningDigits')):
    name.setName(value, nid, 3, 1, 0x409)
name.setName('Derived from Cormorant Garamond, Copyright 2015 The Cormorant Project Authors (github.com/CatharsisFonts/Cormorant). Digits only, lining figures as default.', 0, 3, 1, 0x409)
font.flavor = 'woff2'
font.save(out)
print(out, 'axes:', [a.axisTag for a in font['fvar'].axes] if 'fvar' in font else None, 'glyphs:', len(font.getGlyphOrder()))
