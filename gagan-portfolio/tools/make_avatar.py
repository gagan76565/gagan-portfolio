#!/usr/bin/env python3
"""Turn the transparent cut-out into a stylised, vibrant "pop-art" avatar (not a realistic photo).

    python3 tools/make_avatar.py [public/images/gagan-cutout.webp]  ->  public/images/gagan-avatar.webp

Pipeline (all local, no network): upscale -> flatten colours (mean-shift) -> posterise luminance into bands ->
gradient-map each band to a vivid palette (warm ramp for skin, cool ramp for clothes/hair) -> ink outlines.
Uses only the pixels of your own photo; no generative model is involved.
"""
import sys, pathlib
import numpy as np, cv2
from PIL import Image

ROOT = pathlib.Path(__file__).resolve().parents[1]
src = pathlib.Path(sys.argv[1]) if len(sys.argv) > 1 else ROOT / 'public/images/gagan-cutout.webp'
out = ROOT / 'public/images/gagan-avatar.webp'

im = np.asarray(Image.open(src).convert('RGBA'))
h, w = im.shape[:2]
S = 2
rgb = cv2.resize(im[..., :3], (w * S, h * S), interpolation=cv2.INTER_CUBIC)
a = cv2.resize(im[..., 3], (w * S, h * S), interpolation=cv2.INTER_CUBIC)
H, W = a.shape
inside = a > 127

bgr = cv2.cvtColor(rgb, cv2.COLOR_RGB2BGR)
flat = cv2.pyrMeanShiftFiltering(bgr, 9, 26)
flat = cv2.bilateralFilter(flat, 9, 40, 9)
lab = cv2.cvtColor(flat, cv2.COLOR_BGR2LAB)
Lraw = lab[..., 0].astype(np.float32)
r = flat[..., 2].astype(np.float32); bch = flat[..., 0].astype(np.float32)
warm_hard = ((r - bch) > 14)
warm = cv2.GaussianBlur(warm_hard.astype(np.float32), (0, 0), 3.0)

def hexrgb(s): s = s.lstrip('#'); return np.array([int(s[i:i+2], 16) for i in (0, 2, 4)], np.float32)
WARM = [hexrgb(c) for c in ['#4a3433', '#7d5a50', '#a97b69', '#cf9f86', '#e8c3a8']]   # skin (soft, natural)
COOL = [hexrgb(c) for c in ['#14171f', '#252c3b', '#3a4559', '#56637a', '#7b8aa3']]   # clothes / hair (slate)

def posterise(L, region, ramp):
    qs = np.percentile(L[region], np.linspace(0, 100, len(ramp) + 1)[1:-1])
    band = np.zeros(L.shape, np.int32)
    for q in qs: band += (L > q)
    out = np.zeros(L.shape + (3,), np.float32)
    for i, c in enumerate(ramp): out += (band == i)[..., None] * c
    return out, band

Lw = cv2.GaussianBlur(Lraw, (0, 0), 1.8)   # skin keeps facial planes
Lc = cv2.GaussianBlur(Lraw, (0, 0), 4.5)   # clothes: calmer shapes
skin_col, band_w = posterise(Lw, inside & warm_hard, WARM)
cloth_col, band = posterise(Lc, inside & ~warm_hard, COOL)
col = skin_col * warm[..., None] + cloth_col * (1 - warm[..., None])

# ink: edges of the flattened image + a bold silhouette outline
g = cv2.cvtColor(flat, cv2.COLOR_BGR2GRAY)
g = cv2.GaussianBlur(g, (0, 0), 1.6)
edges = cv2.Canny(g, 38, 96)
edges = cv2.dilate(edges, np.ones((3, 3), np.uint8))
sil = cv2.dilate((inside * 255).astype(np.uint8), np.ones((9, 9), np.uint8)) - cv2.erode((inside * 255).astype(np.uint8), np.ones((7, 7), np.uint8))
ink = np.clip((edges.astype(np.float32) / 255) * 0.55 + (sil.astype(np.float32) / 255) * 0.9, 0, 1)
ink = cv2.GaussianBlur(ink, (0, 0), 0.8)[..., None]
INK = hexrgb('#171a22')
col = col * (1 - ink) + INK * ink

# soft pop-art highlight dots on the lightest band (halftone)
yy, xx = np.mgrid[0:H, 0:W]
dots = (((xx % 14) - 7) ** 2 + ((yy % 14) - 7) ** 2) < 7.5
shade = (band == 1) & inside & ~warm_hard
col[shade & dots] = col[shade & dots] * 0.92

alpha = cv2.GaussianBlur(a.astype(np.float32), (0, 0), 0.9)
# the silhouette outline extends past the original alpha -> grow alpha by the ink ring
ring = cv2.dilate((inside * 255).astype(np.uint8), np.ones((9, 9), np.uint8)).astype(np.float32)
alpha = np.maximum(alpha, cv2.GaussianBlur(ring, (0, 0), 0.9))
rgba = np.dstack([np.clip(col, 0, 255).astype(np.uint8), np.clip(alpha, 0, 255).astype(np.uint8)])
Image.fromarray(rgba, 'RGBA').save(out, 'WEBP', quality=90, method=6)
print(f'wrote {out}  {W}x{H}  ({out.stat().st_size // 1024} KB)')
