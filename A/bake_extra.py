# Bake extra photos (same look as bake.py) from assets_sorted. Usage: python3 bake_extra.py
import numpy as np, shutil
from PIL import Image, ImageOps, ImageEnhance
W,H=2000,1160
yy,xx=np.mgrid[0:H,0:W]
r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H*0.45)/(H/2))**2)/1.35
t=np.clip((r-0.45)/0.55,0,1); vig=1-0.78*(t*t*(3-2*t))
# name: (source file, focus_x, focus_y, tint)
EXTRA={
 'army_poster':('../assets_sorted/05_noi_chien_can_thiep/17_poster_red_army_commanders_1918.jpg',0.5,0.15,0.5),
 'foreign_parade':('../assets_sorted/05_noi_chien_can_thiep/23_foreign_troops_parade_flags.jpg',0.5,0.5,0.5),
}
def bake(name,src,fx,fy,tint):
    im=Image.open(src).convert('RGB'); im.save(f'public/img/{name}.png')
    s=max(W/im.width,H/im.height); nw,nh=int(im.width*s+1),int(im.height*s+1)
    im=im.resize((nw,nh),Image.LANCZOS)
    x0=int((nw-W)*fx); y0=int((nh-H)*fy); im=im.crop((x0,y0,x0+W,y0+H))
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.25); g=ImageEnhance.Brightness(g).enhance(0.92)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)*vig[...,None]
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
for n,(s,fx,fy,t) in EXTRA.items(): bake(n,s,fx,fy,t); print('baked',n)
