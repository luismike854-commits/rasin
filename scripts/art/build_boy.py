"""Assemble le garçon peint de RÈVORA à partir de la bibliothèque « revora-garcon ».

Usage : python3 -I scripts/art/build_boy.py <dossier revora-garcon> <dossier de sortie> [--accessoires]

Principe (voir docs/ART.md) :
- chaque tenue (et la salopette dans les 6 carnations) est un personnage complet, dans
  deux poses : « debout » et « mouvement » ; le garçon garde ses propres boucles ;
- les tenues n'existent que dans une carnation : la peau y est recolorée vers chacune des
  6 carnations, d'après la teinte médiane des variantes de carnation de la même pose ;
- chaque figure est ramenée dans un cadre commun : même hauteur, pieds en bas,
  tête centrée, pour que l'application les pose toutes de la même façon.
"""
import json, os, sys
import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
SKINS = ["F1C9A5", "D9A27A", "B9794F", "8D5A3B", "6B4128", "4A2C1C"]
OUTFITS = {"karabela": "karabela", "tunic": "tunique", "explorer": "veste", "dress": "short-gilet", "shirt": "chemise"}
POSES = {"debout": "stand", "mouvement": "move"}
FRAME_W, FRAME_H, TOP = 600, 801, 60   # cadre de sortie ; figure de TOP à FRAME_H
HEAD_X = 300                             # abscisse du centre de la tête dans le cadre

def load(p): return Image.open(os.path.join(SRC, p)).convert("RGBA")
def lin(x): return np.power(np.clip(x, 0, 1), 2.2)
def unlin(x): return np.power(np.clip(x, 0, 1), 1 / 2.2)

def skin_mask(im):
    a = np.array(im).astype(float) / 255; rgb = a[:, :, :3]
    mx, mn = rgb.max(2), rgb.min(2); d = mx - mn + 1e-6
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]; sat = d / (mx + 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    m = (h >= 6) & (h <= 30) & (sat >= 0.35) & (a[:, :, 3] > 0.5) & ((r - g) > 0.15 * r + 0.02)
    ys = np.where(a[:, :, 3] > 0.5)[0]; top, bot = ys.min(), ys.max()
    hz = int(top + (bot - top) * 0.22)
    m[:hz] &= mx[:hz] >= 0.30               # exclut les boucles, sombres
    m[int(top + (bot - top) * 0.90):] = False  # exclut les chaussures
    return np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))) > 127

def median_skin(im, m):
    """Teinte médiane de la peau du visage (le haut de la figure), plus fiable que le corps entier."""
    al = np.array(im)[:, :, 3] > 128; ys = np.where(al)[0]; top, bot = ys.min(), ys.max()
    face = m.copy(); face[int(top + (bot - top) * 0.20):] = False
    return np.median(np.array(im.convert("RGB")).astype(float)[face] / 255, 0)

def recolor(im, m, src, tgt):
    a = np.array(im).astype(float) / 255; rgb = a[:, :, :3]
    new = unlin(lin(rgb) * (lin(tgt) / lin(src)))
    mm = np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))) / 255
    o = rgb * (1 - mm[:, :, None]) + new * mm[:, :, None]
    return Image.fromarray((np.dstack([o, a[:, :, 3]]) * 255).astype(np.uint8), "RGBA")

def normalize(im):
    """Figure à hauteur fixe, pieds en bas du cadre, centre de la tête en HEAD_X."""
    al = np.array(im)[:, :, 3] > 128
    ys, xs = np.where(al); top, bot = ys.min(), ys.max()
    head = al[top:top + int((bot - top) * 0.15)]
    hx = np.median(np.where(head)[1])
    k = (FRAME_H - TOP) / (bot - top + 1)
    sm = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    c = Image.new("RGBA", (FRAME_W, FRAME_H), (0, 0, 0, 0))
    c.alpha_composite(sm, (round(HEAD_X - hx * k), round(TOP - top * k)))
    return c

def save(c, path):
    os.makedirs(os.path.dirname(path), exist_ok=True)
    c.save(path, "WEBP", quality=82, method=6)

report = {}
ONLY_ACC = sys.argv[3:] == ["--accessoires"]  # ne refait que les accessoires et les décalages
for pose, pid in ([] if ONLY_ACC else POSES.items()):
    refs = {}
    for sk in SKINS:
        car = load(f"variantes/carnations/{pose}/{sk}.png")
        refs[sk] = median_skin(car, skin_mask(car))
        save(normalize(car), f"{OUT}/{pid}/overalls-{sk}.webp")
    for oid, f in OUTFITS.items():
        v = load(f"variantes/tenues/{pose}/{f}.png"); m = skin_mask(v); src = median_skin(v, m)
        report[f"{pid}/{oid}"] = {"skin_px": int(m.sum()), "source": [round(x * 255) for x in src]}
        for sk in SKINS:
            save(normalize(recolor(v, m, src, refs[sk])), f"{OUT}/{pid}/{oid}-{sk}.webp")
print(json.dumps(report, indent=1))

# ---------- Accessoires : lunettes et chapeau de paille ----------
# Posés une fois par pose sur la figure de référence (salopette, carnation 8D5A3B) ;
# pour les autres figures, un décalage est mesuré en repérant le visage (corrélation).
import cv2
ACC = {  # pose -> accessoire -> (fichier, centre x, centre y, largeur, rotation en degrés, écrasement horizontal)
    "stand": {"glasses": ("lunettes", 338, 141, 96, 12, 0.92), "strawhat": ("chapeau", 294, 44, 222, 8, 1.0)},
    "move": {"glasses": ("lunettes", 345, 149, 96, 14, 0.92), "strawhat": ("chapeau", 306, 52, 222, 10, 1.0)},
}
FACE_BOX = {"stand": (285, 105, 385, 175), "move": (295, 115, 395, 185)}

def accessory(f, cx, cy, w, rot, sx):
    im = load(f"accessoires/{f}.png"); im = im.crop(im.getbbox())
    im = im.resize((round(w * sx), round(im.height * w / im.width)), Image.LANCZOS)
    if rot: im = im.rotate(rot, expand=True, resample=Image.BICUBIC)
    c = Image.new("RGBA", (FRAME_W, FRAME_H), (0, 0, 0, 0))
    c.alpha_composite(im, (round(cx - im.width / 2), round(cy - im.height / 2)))
    return c

def gray(p): return cv2.cvtColor(np.array(Image.open(p).convert("RGB")), cv2.COLOR_RGB2GRAY)

offsets = {}
for pid in POSES.values():
    for aid, spec in ACC[pid].items():
        save(accessory(*spec), f"{OUT}/{pid}/{aid}.webp")
    x0, y0, x1, y1 = FACE_BOX[pid]
    tpl = gray(f"{OUT}/{pid}/overalls-8D5A3B.webp")[y0:y1, x0:x1]
    for oid in ["overalls", *OUTFITS]:
        for sk in SKINS:
            g = gray(f"{OUT}/{pid}/{oid}-{sk}.webp")[:320]
            r = cv2.matchTemplate(g, tpl, cv2.TM_CCOEFF_NORMED); _, mv, _, ml = cv2.minMaxLoc(r)
            offsets[f"{pid}/{oid}-{sk}"] = [int(ml[0] - x0), int(ml[1] - y0), round(float(mv), 2)]
with open(f"{OUT}/offsets.json", "w") as fh: json.dump(offsets, fh, indent=0, sort_keys=True)
print(f"{OUT}/offsets.json : à recopier dans src/lib/content/boy-offsets.ts, puis à supprimer.")
