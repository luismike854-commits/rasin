# Vectorise le logo RÈVORA (public/brand/revora-logo.png) en tracés SVG.
# Prérequis : pip install numpy pillow potracer
import numpy as np, potrace
from PIL import Image
A=np.array(Image.open("public/brand/revora-logo.png")).astype(int); im=A[...,:3]; op=A[...,3]>128
r,g,b=im[...,0],im[...,1],im[...,2]
navy=op&~((im[...,0]>110)&(im[...,0]-im[...,2]>40))
gold=op&(im[...,0]>110)&(im[...,0]-im[...,2]>40)
def trace(mask, y0, y1):
    m=np.zeros_like(mask); m[y0:y1]=mask[y0:y1]
    bm=potrace.Bitmap(~m)
    path=bm.trace(turdsize=20, alphamax=1.0, opticurve=True, opttolerance=0.2)
    d=[]
    for c in path:
        s=c.start_point; d.append(f"M{s.x:.1f} {s.y:.1f}")
        for seg in c:
            if seg.is_corner: d.append(f"L{seg.c.x:.1f} {seg.c.y:.1f}L{seg.end_point.x:.1f} {seg.end_point.y:.1f}")
            else: d.append(f"C{seg.c1.x:.1f} {seg.c1.y:.1f} {seg.c2.x:.1f} {seg.c2.y:.1f} {seg.end_point.x:.1f} {seg.end_point.y:.1f}")
        d.append("Z")
    return "".join(d)
EM=(320,700)
WM=(712,950)
import json
out={"wings":trace(navy,*EM),"gold":trace(gold,*EM),"word":trace(navy,*WM)}
ys,xs=np.where((navy|gold)[EM[0]:EM[1]]); print("emblem bbox",xs.min(),ys.min()+EM[0],xs.max(),ys.max()+EM[0])
ys,xs=np.where(navy[WM[0]:WM[1]]); print("word bbox",xs.min(),ys.min()+WM[0],xs.max(),ys.max()+WM[0])
json.dump(out,open('logo-paths.json','w'))
print({k:len(v) for k,v in out.items()})
