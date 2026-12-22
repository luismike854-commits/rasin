"""Coiffures du garçon peint, à partir des huit portraits « REVORA_Coiffures_Garcon ».

Usage : python3 -I scripts/art/build_boy_hair.py <dossier portraits> public/art/heroes

Les portraits sont des têtes détourées du même garçon, dans la même pose (512 × 640). Pour chaque
pose et chaque carnation, on produit une tête complète (visage et coiffure) :
1. Calage : similitude calculée sur les deux yeux (blanc de l'œil repéré automatiquement), du
   portrait vers la figure de référence (salopette, 8D5A3B) ; coupe en fondu sous le menton.
2. Carnation : transfert de couleur en Lab (moyenne et écart-type) mesuré sur les joues de la
   figure de la carnation ; cheveux, blanc des yeux et iris ne sont pas modifiés.
Puis chaque figure reçoit une version « -bald » : ses boucles d'origine sont effacées, la tête
posée par-dessus les remplace. L'application décale la tête comme les accessoires
(BOY_ACCESSORY_OFFSETS). La coiffure « coils » reste celle d'origine.
Sortie : boy/{stand|move}/head-{coiffure}-{carnation}.webp et boy/{stand|move}/*-bald.webp
"""
import glob, math, os, re, sys
import numpy as np
import cv2
from PIL import Image

SRC, ROOT = sys.argv[1], sys.argv[2]
STYLES = {"01-coupe-courte": "crop", "02-afro-court": "afroShort", "03-degrade-taper": "taper",
          "04-tresses-collees": "cornrows", "05-locks-courtes": "locsShort", "06-vanilles": "twists",
          "07-sponge-twists": "sponge", "08-afro-volume": "afroBig"}
SKINS = ["F1C9A5", "D9A27A", "B9794F", "8D5A3B", "6B4128", "4A2C1C"]
CHIN = {"stand": 198, "move": 206}
EYE_BOX = {"stand": (280, 110, 400, 160), "move": (290, 120, 410, 170)}
FACE_BOX = {"stand": (300, 150, 375, 190), "move": (305, 158, 382, 198)}  # joues et nez
W, H = 600, 801
off_src = open(os.path.join(os.path.dirname(__file__), "../../src/lib/content/boy-offsets.ts")).read()
OFFSETS = {k: (int(x), int(y)) for k, x, y in re.findall(r'"([^"]+)": \[(-?\d+), (-?\d+)\]', off_src)}


def lab_of(a): return cv2.cvtColor(np.ascontiguousarray(a[:, :, :3]), cv2.COLOR_RGB2LAB).astype(float)
def chroma(lab): return np.hypot(lab[:, :, 1] - 128, lab[:, :, 2] - 128)


def eyes(a, box):
    lab = lab_of(a); x0, y0, x1, y1 = box
    w = (lab[:, :, 0] > 175) & (chroma(lab) < 14) & (a[:, :, 3] > 200)
    m = np.zeros_like(w); m[y0:y1, x0:x1] = w[y0:y1, x0:x1]
    n, _, st, cen = cv2.connectedComponentsWithStats(m.astype(np.uint8))
    comps = sorted([(st[i, 4], cen[i]) for i in range(1, n) if st[i, 4] >= 4], key=lambda t: -t[0])[:2]
    assert len(comps) == 2, "yeux introuvables"
    return sorted([np.array(c) for _, c in comps], key=lambda c: c[0])


def similarity(src, dst):
    va, vb = src[1] - src[0], dst[1] - dst[0]
    s = np.linalg.norm(vb) / np.linalg.norm(va); ang = math.atan2(vb[1], vb[0]) - math.atan2(va[1], va[0])
    R = s * np.array([[math.cos(ang), -math.sin(ang)], [math.sin(ang), math.cos(ang)]])
    return np.hstack([R, (dst[0] - R @ src[0])[:, None]])


def warp(a, M):
    a = a.astype(np.float32); a[:, :, :3] *= a[:, :, 3:] / 255
    o = cv2.warpAffine(a, M, (W, H), flags=cv2.INTER_LANCZOS4, borderValue=0)
    al = np.clip(o[:, :, 3:], 0, 255); rgb = np.where(al > 0, o[:, :, :3] * 255 / np.maximum(al, 1e-3), 0)
    return np.dstack([np.clip(rgb, 0, 255), al]).astype(np.uint8)


def face_stats(a, pose, dx=0, dy=0):
    x0, y0, x1, y1 = FACE_BOX[pose]; sub = np.ascontiguousarray(a[y0 + dy:y1 + dy, x0 + dx:x1 + dx]); lab = lab_of(sub)
    m = (chroma(lab) >= 22) & (lab[:, :, 0] >= 55) & (sub[:, :, 3] > 128)
    return lab[m].mean(0), lab[m].std(0) + 1e-3


def head(portrait, pose, ref_eyes, target):
    a = np.array(Image.open(portrait).convert("RGBA"))
    h = warp(a, similarity(eyes(a, (200, 150, 470, 330)), ref_eyes))
    lab = lab_of(h); ch = chroma(lab)
    hairy = (lab[:, :, 0] < 62) | ((ch < 16) & (lab[:, :, 0] < 120)); white = (lab[:, :, 0] > 190) & (ch < 14)
    m = cv2.morphologyEx(((h[:, :, 3] > 0) & ~hairy & ~white).astype(np.uint8), cv2.MORPH_CLOSE, np.ones((5, 5))).astype(bool) & ~white
    eye = np.zeros(m.shape, np.uint8)
    for x, y in ref_eyes: cv2.ellipse(eye, (int(x), int(y)), (13, 9), 0, 0, 360, 1, -1)
    (mu_s, sd_s), (mu_t, sd_t) = face_stats(h, pose), target
    new = (lab - mu_s) * (sd_t / sd_s) + mu_t
    w = (cv2.GaussianBlur((m & (eye == 0)).astype(np.float32), (5, 5), 0) * np.clip((lab[:, :, 0] - 55) / 45, 0, 1))[:, :, None]
    rgb = cv2.cvtColor(np.clip(lab * (1 - w) + new * w, 0, 255).astype(np.uint8), cv2.COLOR_LAB2RGB)
    fade = np.clip((CHIN[pose] + 6 - np.arange(H)[:, None]) / 8, 0, 1)  # coupe en fondu sous le menton
    return Image.fromarray(np.dstack([rgb, (h[:, :, 3] * fade).astype(np.uint8)]), "RGBA")


def bald(path, pose, ref_eyes, dx, dy):
    a = np.array(Image.open(path).convert("RGBA")); lab = lab_of(a)
    hair = ((chroma(lab) < 22) | (lab[:, :, 0] < 70)) & (a[:, :, 3] > 0)
    hair[CHIN[pose] + 8 + dy:] = False
    hair[CHIN[pose] - 30 + dy:, int(ref_eyes[0][0]) - 25 + dx:] = False  # nuque : derrière l'oreille seulement
    hair = cv2.dilate(hair.astype(np.uint8), np.ones((3, 3)))
    a[:, :, 3] = (a[:, :, 3] * (1 - cv2.GaussianBlur(hair.astype(np.float32), (5, 5), 0))).astype(np.uint8)
    return Image.fromarray(a, "RGBA")


def save(im, path): im.save(path, "WEBP", quality=82, method=4)


for pose in ["stand", "move"]:
    folder = os.path.join(ROOT, "boy", pose)
    ref = np.array(Image.open(os.path.join(folder, "overalls-8D5A3B.webp")).convert("RGBA"))
    ref_eyes = eyes(ref, EYE_BOX[pose])
    for sk in SKINS:
        dx, dy = OFFSETS.get(f"{pose}/overalls-{sk}", (0, 0))
        fig = np.array(Image.open(os.path.join(folder, f"overalls-{sk}.webp")).convert("RGBA"))
        target = face_stats(fig, pose, dx, dy)
        for src, sid in STYLES.items():
            save(head(os.path.join(SRC, f"{src}.png"), pose, ref_eyes, target), os.path.join(folder, f"head-{sid}-{sk}.webp"))
    for path in sorted(glob.glob(os.path.join(folder, "*.webp"))):
        m = re.fullmatch(r"([a-z]+-[0-9A-F]{6})(-slim|-round)?", os.path.basename(path)[:-5])
        if not m: continue
        dx, dy = OFFSETS.get(f"{pose}/{m.group(1)}", (0, 0))
        save(bald(path, pose, ref_eyes, dx, dy), path[:-5] + "-bald.webp")
    print(pose, "ok")
