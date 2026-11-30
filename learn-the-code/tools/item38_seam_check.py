# item 38 check, step 2: print the frame-to-frame step at each cut and the normal step (they must be about equal). Needs /tmp/seam/progress.txt from step 1.
import numpy as np, os
from PIL import Image
def im(i,n):
    for name in (f'element-{n:04d}.png',f'element-{n}.png'):
        p=f'/tmp/seam/n{i}/{name}'
        if os.path.exists(p): return np.asarray(Image.open(p).convert('RGB'),dtype=np.int16)
rows=[l.split() for l in open('/tmp/seam/progress.txt') if l[0].isdigit()]
for r in rows:
    i,na,nb,b,c,l,C=map(int,r)
    steps=[(n,float(np.abs(im(i,n+1)-im(i,n)).mean())) for n in range(na,nb)]
    bgcut=b-C; ccut=c-C   # new frame numbers where the jump happens (step bgcut-1 -> bgcut, ccut-1 -> ccut)
    vals=[v for n,v in steps]
    base=np.median(vals)
    jb=dict(steps).get(bgcut-1); jc=dict(steps).get(ccut-1)
    print(f'cut {i}: baseline step {base:.2f} | step at bg cut {jb:.2f} | step at content cut {jc:.2f} | max step in range {max(vals):.2f}')
