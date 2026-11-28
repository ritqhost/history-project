# Bake the "old red photo" look + vignette into JPGs so Chrome does not need filters/blend modes.
import numpy as np, sys
from PIL import Image, ImageOps, ImageEnhance
W,H=2000,1160
# name: (focus_x, focus_y, tint)
CFG={
 'nicholas':(0.5,0.18,0.5),'bloody_sunday':(0.5,0.5,0.5),'women_1917':(0.5,0.45,0.5),
 'palace_storm':(0.5,0.62,0.5),'guards':(0.5,0.6,0.5),'hall':(0.5,0.5,0.5),'crowd':(0.5,0.4,0.5),
 'lenin_portrait':(0.5,0.2,0.5),'lenin_speech':(0.5,0.3,0.5),'brodsky':(0.5,0.5,0.5),'palace_painting':(0.5,0.5,0.5),
}
yy,xx=np.mgrid[0:H,0:W]
r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H*0.45)/(H/2))**2)/1.35
t=np.clip((r-0.45)/0.55,0,1); vig=1-0.78*(t*t*(3-2*t))
def bake(name,fx,fy,tint,vign=True):
    im=Image.open(f'public/img/{name}.png').convert('RGB')
    s=max(W/im.width,H/im.height); nw,nh=int(im.width*s+1),int(im.height*s+1)
    im=im.resize((nw,nh),Image.LANCZOS)
    x0=int((nw-W)*fx); y0=int((nh-H)*fy); im=im.crop((x0,y0,x0+W,y0+H))
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.25); g=ImageEnhance.Brightness(g).enhance(0.92)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)
    if vign: out=out*vig[...,None]
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
for n,(fx,fy,t) in CFG.items(): bake(n,fx,fy,t)
# title background glow + vignette
bg=np.zeros((1080,1920,3),np.float32)
y2,x2=np.mgrid[0:1080,0:1920]
d=np.sqrt(((x2-960)/960)**2+((y2-454)/540)**2)
k=np.clip(1-d/0.9,0,1)**1.6
bg[...,0]=0.23*k+0.01; bg[...,1]=0.03*k; bg[...,2]=0.04*k
Image.fromarray((bg*255).astype('uint8')).save('public/bg_title.jpg',quality=95)
# grain: normal-blend RGBA speckle (cheap), bigger than frame for random offsets
rng=np.random.default_rng(11)
n=rng.normal(0,1,(1180,2020)); col=np.where(n>0,255,0).astype('uint8')
al=(np.clip(np.abs(n)*22,0,60)).astype('uint8')
Image.fromarray(np.dstack([col,col,col,al]),'RGBA').save('public/grain.png')
print('baked')
