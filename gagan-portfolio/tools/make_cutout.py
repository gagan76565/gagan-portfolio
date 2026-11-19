#!/usr/bin/env python3
"""
Turn ONE photo of you into the three assets the hero's 3D layered portrait uses.

    python3 tools/make_cutout.py path/to/your-photo.jpg

Writes (into public/images/):
    gagan-cutout.webp   transparent cut-out of you           (foreground layer, rim-lit + parallax)
    gagan-plate.jpg     soft, darkened background plate      (depth layer behind you, optional)
    gagan.jpg           optimised copy of the original       (fallback if no cut-out is found)

How the cut-out is made (best available method wins):
    1. --mask FILE      you already have a mask / transparent PNG (e.g. from remove.bg, Photoroom,
                        Apple "Lift subject", Canva) → used directly. Highest quality.
    2. rembg            if `pip install rembg` is available it is used automatically (AI matting).
    3. OpenCV GrabCut   built-in fallback. Works best on a plain/low-clutter background with you
                        roughly centred. Use --rect x,y,w,h to tell it where you are if it guesses wrong.

Your photo never leaves your machine. This script makes no network calls.
Preserving your real appearance: no retouching, generation or face editing is done — only masking,
cropping, resizing and a blur on the *background* plate.
"""
import argparse
import sys
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter, ImageOps

OUT = Path(__file__).resolve().parent.parent / "public" / "images"
MAX_SIDE = 1500  # px, longest side of the cut-out


def load(path: Path) -> Image.Image:
    img = Image.open(path)
    img = ImageOps.exif_transpose(img)  # respect phone orientation
    return img.convert("RGB")


def smoothstep(x, a, b):
    t = np.clip((x - a) / (b - a), 0, 1)
    return t * t * (3 - 2 * t)


def mask_from_file(img: Image.Image, mask_path: Path) -> np.ndarray:
    m = Image.open(mask_path)
    if m.mode in ("RGBA", "LA"):
        a = np.array(m.getchannel("A").resize(img.size, Image.LANCZOS))
    else:
        a = np.array(m.convert("L").resize(img.size, Image.LANCZOS))
    return a.astype(np.float32) / 255.0


def mask_rembg(img: Image.Image):
    try:
        from rembg import remove  # type: ignore
    except Exception:
        return None
    out = remove(img)
    return np.array(out.getchannel("A")).astype(np.float32) / 255.0


def mask_grabcut(img: Image.Image, rect=None) -> np.ndarray:
    import cv2

    W, H = img.size
    scale = min(1.0, 900 / max(W, H))
    small = img.resize((max(1, int(W * scale)), max(1, int(H * scale))), Image.LANCZOS)
    arr = cv2.cvtColor(np.array(small), cv2.COLOR_RGB2BGR)
    h, w = arr.shape[:2]

    mask = np.full((h, w), cv2.GC_PR_BGD, np.uint8)
    if rect:
        x, y, rw, rh = [int(v * scale) for v in rect]
        mask[y : y + rh, x : x + rw] = cv2.GC_PR_FGD
        cx, cy = x + rw // 2, y + rh // 2
        cv2.ellipse(mask, (cx, cy), (max(2, rw // 5), max(2, rh // 4)), 0, 0, 360, cv2.GC_FGD, -1)
    else:
        # typical portrait: person centred, shoulders reach the bottom edge
        cv2.ellipse(mask, (w // 2, int(h * 0.62)), (int(w * 0.36), int(h * 0.46)), 0, 0, 360, cv2.GC_PR_FGD, -1)
        cv2.ellipse(mask, (w // 2, int(h * 0.60)), (int(w * 0.17), int(h * 0.30)), 0, 0, 360, cv2.GC_FGD, -1)
    b = max(2, int(min(w, h) * 0.03))  # outer frame is certainly background (except the bottom edge)
    mask[:b, :] = cv2.GC_BGD
    mask[:, :b] = cv2.GC_BGD
    mask[:, -b:] = cv2.GC_BGD

    # Learn what "background" looks like from the photo's border band (wall, sky, room…), then mark
    # every pixel of a similar colour — outside the central core — as definitely background.
    lab = cv2.cvtColor(arr, cv2.COLOR_BGR2LAB).astype(np.float32)
    band = max(b + 2, int(min(w, h) * 0.07))
    border = np.concatenate([lab[:band].reshape(-1, 3), lab[:, :band].reshape(-1, 3), lab[:, -band:].reshape(-1, 3)])
    k = 6
    _, _, centers = cv2.kmeans(border, k, None, (cv2.TERM_CRITERIA_EPS + cv2.TERM_CRITERIA_MAX_ITER, 20, 1.0), 3, cv2.KMEANS_PP_CENTERS)
    dist = np.min(np.linalg.norm(lab[:, :, None, :] - centers[None, None, :, :], axis=3), axis=2)
    core = np.zeros((h, w), np.uint8)
    cv2.ellipse(core, (w // 2, int(h * 0.62)), (int(w * 0.20), int(h * 0.38)), 0, 0, 360, 1, -1)
    mask[(dist < 16) & (core == 0)] = cv2.GC_BGD

    bgd, fgd = np.zeros((1, 65), np.float64), np.zeros((1, 65), np.float64)
    cv2.grabCut(arr, mask, None, bgd, fgd, 6, cv2.GC_INIT_WITH_MASK)
    fg = np.where((mask == cv2.GC_FGD) | (mask == cv2.GC_PR_FGD), 255, 0).astype(np.uint8)

    # keep the largest blob (you), fill holes, tidy edges
    n, lab, stats, _ = cv2.connectedComponentsWithStats(fg, 8)
    if n > 1:
        biggest = 1 + int(np.argmax(stats[1:, cv2.CC_STAT_AREA]))
        fg = np.where(lab == biggest, 255, 0).astype(np.uint8)
    ker = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (max(3, w // 120) | 1,) * 2)
    fg = cv2.morphologyEx(fg, cv2.MORPH_CLOSE, ker, iterations=2)
    fg = cv2.morphologyEx(fg, cv2.MORPH_OPEN, ker, iterations=1)
    cnts, _ = cv2.findContours(fg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    filled = np.zeros_like(fg)
    cv2.drawContours(filled, cnts, -1, 255, -1)

    soft = cv2.GaussianBlur(filled.astype(np.float32) / 255.0, (0, 0), max(1.0, w / 450))
    soft = smoothstep(soft, 0.35, 0.65)  # soft but crisp edge
    return np.array(Image.fromarray((soft * 255).astype(np.uint8)).resize((W, H), Image.LANCZOS)).astype(np.float32) / 255.0


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("photo", type=Path)
    ap.add_argument("--mask", type=Path, help="existing mask or transparent PNG of you")
    ap.add_argument("--rect", help="x,y,w,h box around you (pixels in the original) to help GrabCut")
    ap.add_argument("--out", type=Path, default=OUT)
    a = ap.parse_args()

    if not a.photo.exists():
        sys.exit(f"Photo not found: {a.photo}")
    img = load(a.photo)
    W, H = img.size
    print(f"Photo: {a.photo.name}  {W}x{H}")

    method = "mask file"
    if a.mask:
        alpha = mask_from_file(img, a.mask)
    else:
        alpha = mask_rembg(img)
        method = "rembg (AI matting)"
        if alpha is None:
            rect = tuple(int(v) for v in a.rect.split(",")) if a.rect else None
            alpha = mask_grabcut(img, rect)
            method = "OpenCV GrabCut"
    cover = float((alpha > 0.5).mean())
    print(f"Method: {method}  | subject covers {cover:.0%} of the frame")
    if cover < 0.08 or cover > 0.92:
        print("  ! The subject area looks off. Try --rect x,y,w,h, or supply --mask from remove.bg / Photoroom.")

    a.out.mkdir(parents=True, exist_ok=True)

    # 1) cut-out: crop to the subject (bottom-aligned), resize, save with alpha
    rgba = img.copy()
    rgba.putalpha(Image.fromarray((alpha * 255).astype(np.uint8)))
    ys, xs = np.where(alpha > 0.04)
    pad = int(0.03 * max(W, H))
    box = (max(0, xs.min() - pad), max(0, ys.min() - pad), min(W, xs.max() + pad), H)  # keep the bottom edge
    cut = rgba.crop(box)
    cut.thumbnail((MAX_SIDE, MAX_SIDE), Image.LANCZOS)
    cut.save(a.out / "gagan-cutout.webp", "WEBP", quality=88, method=6)
    print(f"  wrote {a.out/'gagan-cutout.webp'}  {cut.size[0]}x{cut.size[1]}  ({(a.out/'gagan-cutout.webp').stat().st_size//1024} KB)")

    # 2) background plate: blurred, darkened, small
    plate = img.copy()
    plate.thumbnail((1000, 1000), Image.LANCZOS)
    plate = plate.filter(ImageFilter.GaussianBlur(22))
    plate = Image.eval(plate, lambda v: int(v * 0.7))
    plate.save(a.out / "gagan-plate.jpg", "JPEG", quality=70, optimize=True, progressive=True)
    print(f"  wrote {a.out/'gagan-plate.jpg'}  ({(a.out/'gagan-plate.jpg').stat().st_size//1024} KB)")

    # 3) optimised original (fallback)
    orig = img.copy()
    orig.thumbnail((1400, 1400), Image.LANCZOS)
    orig.save(a.out / "gagan.jpg", "JPEG", quality=82, optimize=True, progressive=True)
    print(f"  wrote {a.out/'gagan.jpg'}  ({(a.out/'gagan.jpg').stat().st_size//1024} KB)")

    print("\nDone. Restart `npm run dev` (or rebuild) — the hero switches to your photo automatically.")


if __name__ == "__main__":
    main()
