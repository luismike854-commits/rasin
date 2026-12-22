"""Corpulences des héros peints : versions « fine » et « ronde » de chaque figure.

Usage : python3 -I scripts/art/build_builds.py public/art/heroes

Les bibliothèques ne fournissent qu'une silhouette. Ce script élargit ou affine le corps
sous le cou, sans toucher à la tête : coiffures, oreilles, accessoires et maquillage
restent donc alignés. Le facteur suit un profil vertical : il monte sur les épaules, reste
plein sur le torse, puis diminue vers les pieds, pour que les chaussures gardent leur taille.
Sur chaque ligne, il est limité pour que la figure reste dans son cadre.
"""
import glob, os, sys
import numpy as np
import cv2
from PIL import Image

ROOT = sys.argv[1]
BUILDS = {"slim": 0.86, "round": 1.22}
# Ligne du cou dans chaque cadre (y en pixels), mesurée sur les figures.
SETS = [("body", 244), ("boy/stand", 208), ("boy/move", 215)]
PROFILE_T = [-1, 0, 0.12, 0.45, 0.75, 0.92, 1.01]
PROFILE_W = [0, 0, 1, 1, 0.65, 0.4, 0.25]


def warp(im, neck, factor):
    a = np.array(im.convert("RGBA")).astype(np.float32); H, W = a.shape[:2]
    al = a[:, :, 3] > 8; ys = np.where(al.any(1))[0]; bot = ys.max(); span = bot - neck
    y = np.arange(H, dtype=np.float32)
    s = 1 + (factor - 1) * np.interp((y - neck) / span, PROFILE_T, PROFILE_W)
    rows = al[int(neck + span * .1):int(neck + span * .35)]
    cx = float(np.median(np.where(rows)[1]))
    if factor > 1:  # reste dans le cadre : facteur limité ligne par ligne, puis lissé
        has = al.any(1); idx = np.arange(W)
        right = np.where(has, np.where(al, idx, -1).max(1), cx); left = np.where(has, np.where(al, idx, W).min(1), cx)
        room = np.minimum((W - 2 - cx) / np.maximum(right - cx, 1), (cx - 1) / np.maximum(cx - left, 1))
        lim = np.where(has, np.maximum(1.0, room), factor).astype(np.float32)
        lim = cv2.erode(lim.reshape(-1, 1), np.ones((41, 1))).ravel()
        lim = cv2.GaussianBlur(lim.reshape(-1, 1), (1, 61), 0).ravel()
        s = np.minimum(s, lim)
    mapx = (cx + (np.arange(W, dtype=np.float32)[None, :] - cx) / s[:, None]).astype(np.float32)
    mapy = np.repeat(y[:, None], W, 1)
    pm = a.copy(); pm[:, :, :3] *= pm[:, :, 3:] / 255  # alpha prémultiplié : pas de franges
    out = np.clip(cv2.remap(pm, mapx, mapy, cv2.INTER_LANCZOS4, borderMode=cv2.BORDER_CONSTANT, borderValue=0), 0, 255)
    al2 = out[:, :, 3:]; rgb = np.where(al2 > 0, out[:, :, :3] * 255 / np.maximum(al2, 1e-3), 0)
    return Image.fromarray(np.dstack([np.clip(rgb, 0, 255), al2]).astype(np.uint8), "RGBA")


for folder, neck in SETS:
    for path in sorted(glob.glob(os.path.join(ROOT, folder, "*.webp"))):
        name = os.path.basename(path)[:-5]
        if name.count("-") != 1 or name.startswith(("glasses", "strawhat")):
            continue  # seulement les corps « tenue-carnation »
        src = Image.open(path)
        for build, f in BUILDS.items():
            warp(src, neck, f).save(os.path.join(ROOT, folder, f"{name}-{build}.webp"), "WEBP", quality=82, method=4)
    print(folder, "ok")
