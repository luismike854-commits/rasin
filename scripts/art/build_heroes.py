"""Assemble les héros peints de RÈVORA à partir de la bibliothèque « revora-heros ».

Usage : python3 -I scripts/art/build_heroes.py <dossier revora-heros> <dossier de sortie> [--coiffures]

Principe (voir docs/ART.md) :
- chaque tenue (et la salopette dans les 6 carnations) est un personnage complet ;
  on repère son visage par corrélation avec la base neutre (tête rasée) ;
- on efface tout ce qui dépasse le cou, on y greffe la tête rasée de la base,
  recolorée dans la carnation voulue, puis on ramène le tout dans le repère de la base ;
- coiffures et accessoires sont posés dans ce même repère : un seul réglage par pièce
  vaut pour toutes les tenues. L'application superpose : corps + coiffure + accessoire.
"""
import json, os, sys
import numpy as np
import cv2
from PIL import Image, ImageDraw, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
ONLY_HAIR = sys.argv[3:] == ["--coiffures"]  # ne refait que les coiffures
SKINS = ["F1C9A5", "D9A27A", "B9794F", "8D5A3B", "6B4128", "4A2C1C"]
OUTFITS = {  # id de l'application -> fichier de tenue (salopette : variantes de carnation)
    "karabela": "karabela", "tunic": "tunique", "explorer": "veste", "dress": "robe", "shirt": "chemise",
}
HAIRS = {"afro": "afro", "puffs": "pompons", "braids": "tresses", "coils": "boucles",
         "locs": "locks", "bantu": "bantous", "headwrap": "mouchwa"}
# Placement dans le repère de la base neutre debout (x, y, largeur, rotation°) ; réglé à l'œil.
# Les pièces sont dessinées pour une tête de face : la rotation (14 à 16°) les incline
# comme la tête de la base, levée et de trois quarts.
HAIR_POS = {"afro": (405, 272, 335, 14), "pompons": (440, 310, 300, 14), "tresses": (432, 312, 295, 16),
            "locks": (422, 286, 300, 16), "bantous": (428, 304, 295, 16), "mouchwa": (440, 312, 300, 14),
            "boucles": (435, 312, 290, 14)}
ACC_POS = {"glasses": ("lunettes", (563, 348, 208, 21)),
           "strawhat": ("chapeau", (438, 210, 310, 8)),
           "strawhat-high": ("chapeau", (428, 180, 330, 10))}
NECK, BAND = 612, 30          # ligne de raccord du cou dans la base
FACE = (540, 440, 720, 590)   # zone du visage servant au repérage
# Visage de la base (tête de trois quarts, levée) : les coiffures, dessinées pour une tête de face,
# sont effacées sous cette ligne pour ne jamais couvrir le front, les sourcils ni les yeux.
FACE_ZONE = [(560, 455), (572, 428), (594, 410), (626, 400), (662, 398), (694, 406), (714, 428),
             (730, 470), (730, 640), (560, 640)]
CROP = (250, 205, 950, 1540)  # cadre commun final, dans le repère de la base
SCALE = 0.6                   # 700 x 1335 -> 420 x 801

def load(p): return Image.open(os.path.join(SRC, p)).convert("RGBA")

def lin(x): return np.power(np.clip(x, 0, 1), 2.2)
def unlin(x): return np.power(np.clip(x, 0, 1), 1 / 2.2)

def skin_mask(im):
    a = np.array(im).astype(float) / 255; rgb = a[:, :, :3]
    mx, mn = rgb.max(2), rgb.min(2); d = mx - mn + 1e-6
    r, g, b = rgb[:, :, 0], rgb[:, :, 1], rgb[:, :, 2]; sat = d / (mx + 1e-6)
    h = np.where(mx == r, ((g - b) / d) % 6, np.where(mx == g, (b - r) / d + 2, (r - g) / d + 4)) * 60
    m = (h >= 6) & (h <= 27) & (sat >= 0.5) & (a[:, :, 3] > 0.5) & ((r - g) > 0.18 * r + 0.02)
    ys = np.where(a[:, :, 3] > 0.5)[0]; top, bot = ys.min(), ys.max()
    hz = int(top + (bot - top) * 0.30)
    m[:hz] &= mx[:hz] >= 0.42           # exclut les cheveux, sombres
    m[int(top + (bot - top) * 0.93):] = False  # exclut les chaussures
    return np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5))) > 127

def median_skin(im, m): return np.median(np.array(im.convert("RGB")).astype(float)[m] / 255, 0)

def recolor(im, m, src, tgt):
    a = np.array(im).astype(float) / 255; rgb = a[:, :, :3]
    new = unlin(lin(rgb) * (lin(tgt) / lin(src)))
    mm = np.array(Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))) / 255
    o = rgb * (1 - mm[:, :, None]) + new * mm[:, :, None]
    return Image.fromarray((np.dstack([o, a[:, :, 3]]) * 255).astype(np.uint8), "RGBA")

def match(base, v):
    tpl = cv2.cvtColor(np.array(base.convert("RGB"))[FACE[1]:FACE[3], FACE[0]:FACE[2]], cv2.COLOR_RGB2GRAY)
    g = cv2.cvtColor(np.array(v.convert("RGB")), cv2.COLOR_RGB2GRAY)[:900]
    best = None
    for s in np.arange(0.6, 1.6, 0.01):
        tp = cv2.resize(tpl, None, fx=s, fy=s)
        r = cv2.matchTemplate(g, tp, cv2.TM_CCOEFF_NORMED); _, mv, _, ml = cv2.minMaxLoc(r)
        if best is None or mv > best[0]: best = (mv, float(s), ml)
    return best

def to_base_frame(v, s, ml):
    """Ramène l'image v dans le repère de la base : facteur 1/s, visage aligné."""
    inv = 1 / s
    w, h = v.size
    vs = v.resize((round(w * inv), round(h * inv)), Image.LANCZOS)
    canvas = Image.new("RGBA", (1200, 1800), (0, 0, 0, 0))
    canvas.alpha_composite(vs, (round(FACE[0] - ml[0] * inv), round(FACE[1] - ml[1] * inv)))
    return canvas

def place(img, pos):
    x, y, w, rot = pos
    im = img.crop(img.getbbox())
    if rot: im = im.rotate(rot, expand=True, resample=Image.BICUBIC)
    im = im.resize((round(w), round(im.height * w / im.width)), Image.LANCZOS)
    c = Image.new("RGBA", (1200, 1800), (0, 0, 0, 0)); c.alpha_composite(im, (round(x), round(y)))
    return c

def finish(c, path):
    c = c.crop(CROP); c = c.resize((round(c.width * SCALE), round(c.height * SCALE)), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    c.save(path, "WEBP", quality=82, method=6)

base = load("sprites/debout/base-neutre.png")
base_m = skin_mask(base); base_src = median_skin(base, base_m)
# Tête rasée : au-dessus du cou, colonnes de la tête seulement, fondu sur BAND pixels.
ha = np.array(base).astype(float)
ha[:, :, 3] *= np.clip((NECK + BAND - np.arange(1800)[:, None]) / BAND, 0, 1)
ha[:, :470, 3] = 0; ha[:, 760:, 3] = 0
# Sous le menton, seule la peau du cou est gardée (pas le col du t-shirt de la base).
neck_skin = np.array(Image.fromarray((base_m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2))) / 255
ha[590:, :, 3] *= neck_skin[590:]
head = Image.fromarray(ha.astype(np.uint8), "RGBA")

refs, report = {}, {"bodies": {}}
for sk in SKINS:
    car = load(f"variantes/carnations/debout/{sk}.png")
    refs[sk] = median_skin(car, skin_mask(car))

def body(v, sk, own_skin):
    mv, s, ml = match(base, v)
    if own_skin != sk:
        m = skin_mask(v); v = recolor(v, m, median_skin(v, m), refs[sk])
    a = np.array(v); a[: int(ml[1] + (NECK - FACE[1]) * s), :, 3] = 0  # efface tout au-dessus du cou
    c = to_base_frame(Image.fromarray(a, "RGBA"), s, ml)
    c.alpha_composite(recolor(head, base_m, base_src, refs[sk]))
    return c, round(mv, 3), round(s, 3)

for sk in ([] if ONLY_HAIR else SKINS):
    c, mv, s = body(load(f"variantes/carnations/debout/{sk}.png"), sk, sk)
    finish(c, f"{OUT}/body/overalls-{sk}.webp"); report["bodies"][f"overalls-{sk}"] = [mv, s]
    for oid, f in OUTFITS.items():
        c, mv, s = body(load(f"variantes/tenues/debout/{f}.png"), sk, None)
        finish(c, f"{OUT}/body/{oid}-{sk}.webp"); report["bodies"][f"{oid}-{sk}"] = [mv, s]
def face_cut(img):
    """Efface la coiffure sur le visage seulement (zone FACE_ZONE ∩ tête de la base)."""
    m = Image.new("L", (1200, 1800), 0); ImageDraw.Draw(m).polygon(FACE_ZONE, fill=255)
    skull = Image.fromarray(((np.array(base)[:, :, 3] > 128) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(15))
    m = Image.fromarray(np.minimum(np.array(m), np.array(skull)))
    m = np.array(m.filter(ImageFilter.GaussianBlur(5))).astype(float) / 255
    a = np.array(img); a[:, :, 3] = (a[:, :, 3] * (1 - m)).astype(np.uint8)
    return Image.fromarray(a, "RGBA")

for hid, f in HAIRS.items():
    finish(face_cut(place(load(f"coiffures/{f}.png"), HAIR_POS[f])), f"{OUT}/hair/{hid}.webp")
# Oreille de la base, posée au-dessus des coiffures qui la recouvraient mal (voir EAR_OVER_HAIR
# dans src/lib/content/art.ts) : même recoloration que la tête greffée, bord avant fondu dans la joue.
EAR = [(527, 511), (541, 510), (554, 515), (561, 525), (563, 540), (566, 556), (560, 566),
       (545, 569), (529, 564), (515, 551), (509, 536), (513, 521)]
ear_m = Image.new("L", (1200, 1800), 0); ImageDraw.Draw(ear_m).polygon(EAR, fill=255)
ear_m = np.array(ear_m.filter(ImageFilter.GaussianBlur(1.5))).astype(float) / 255
for sk in SKINS:
    e = np.array(recolor(head, base_m, base_src, refs[sk])); e[:, :, 3] = (e[:, :, 3] * ear_m).astype(np.uint8)
    finish(Image.fromarray(e, "RGBA"), f"{OUT}/ear/{sk}.webp")
for aid, (f, pos) in ACC_POS.items():
    finish(place(load(f"accessoires/{f}.png"), pos), f"{OUT}/accessory/{aid}.webp")
print(json.dumps(report, indent=1))
