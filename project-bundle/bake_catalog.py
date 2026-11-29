# Bake catalog images (project-bundle/catalog) into public/photo/<name>.jpg: 2000x1160, same red grade + vignette as bake.py.
# Usage: python3 bake_catalog.py   (edit CFG to add images). Source files are never changed.
import numpy as np, os, re, unicodedata
from PIL import Image, ImageOps, ImageEnhance
W,H=2000,1160
norm=lambda s: re.sub(r'[\W_]+','',unicodedata.normalize('NFC',s)).lower()
CAT='catalog'
FILES={norm(os.path.splitext(f)[0]):f for f in os.listdir(CAT) if f.lower().endswith(('.jpg','.jpeg','.png','.webp'))}
# out name: (catalog file stem, focus_x, focus_y, tint)   (catalog number in comment)
CFG={
 'smolny':        ('Front_view_of_Smolny,_decorated_for_the_IInd_Congress_of_the_IIIrd_International,_Petrograd_(July_1920)_(14334093671)',0.5,0.45,0.5), # #44
 'winter_group':  ('Dzerzhinsky_-366',0.5,0.5,0.5), # #41
 'army_parade':   ('Kalinin_Trotsky_Polish–Soviet_War',0.5,0.55,0.5), # #54
 'army_poster18': ('1918._Только_командиры_из_среды_рабочих_и_крестьян_поведут_Красную_Армию_к_окончательной_победе',0.5,0.40,0.5), # #17
 'poster_labour': ('b558VQtGf3KMiiujkBHgEqxgpDBR8tCIgSKvORMnSWtduLoM3E-2yDuQXqTknv25--MX1cH_CebRojUKIbcdQ1HcaNTWiHqkIwpF6nsku2q0-EmKso-IAZir0CvwN8seUhfWgX78R5EDA1-IFeze7M3rYF7xy1oAi67STRDKzxOx1no2WRk_LqLVXGhWYi9D',0.5,0.3,0.5), # #70
 'poster_labour_c': ('b558VQtGf3KMiiujkBHgEqxgpDBR8tCIgSKvORMnSWtduLoM3E-2yDuQXqTknv25--MX1cH_CebRojUKIbcdQ1HcaNTWiHqkIwpF6nsku2q0-EmKso-IAZir0CvwN8seUhfWgX78R5EDA1-IFeze7M3rYF7xy1oAi67STRDKzxOx1no2WRk_LqLVXGhWYi9D',0.5,0.85,0.5), # #70, new crop (scene C background)
 'poster_seven':  ('Poster-1920',0.5,0.5,0.5), # #61 poster 1920: one plows, seven eat (S04)
 'kremlin':       ('MwuHEss5ZEQjcBIw5n9xW9a4okWX1ZS3V_jxCQAPLwYJsLHmKBzpcOgOTH0jz0quBVa3PcXnB0U5vEVy5RMi3xJPSS9FbRWOALgl77_iIVptDxnHTbKk5WLssl5RdzDvOji1WM_W-EutEeFXj2V3xfCtkiadkWutHj0lY5nVi8dF7FF4ITBy8IJvderuw638',0.5,0.5,0.5), # #57
 'village':       ('uF1cgGqt5huIo1p3ZYolu94_z9xlxg5BE8cJSc5bWdFsQaqO2kwMqANhNCDA6P25r8TcVr-71HrFQxMErL2_UkU2mpP1RQs78JWEHnN8nHryt00fU4fKDaJWBPyAAbbCtH7cPN5ZTd1M8lkNzUqBSbjQD25-k38j91SkcuVRd56FqQ5KJn2f8zr4a7qkbH0w',0.5,0.55,0.5), # #77 scene D S16 background (mood only)
 'bolshoi':       ('sPv1uiMWkD1Phx6crFeNZBfn1Y62_nHmRS3UT8LxVbwKbwaiOFlp-oamoBMQZKC9whac87UZJPEQDuYdptuYw6-rk3YvAKUHdZPC-pSzPxFZFsuK431WDlCz7DK8jV7tP4f6AdpmlDPD1q3btD8ttuJ3JeV6Cc7HcQkLKN_8K_mNIM_9CgTLHJHTlWM2XXrZ',0.5,0.45,0.5), # #76 scene D S17 background (mood only, no caption names it)
 'kremlin_d':     ('MwuHEss5ZEQjcBIw5n9xW9a4okWX1ZS3V_jxCQAPLwYJsLHmKBzpcOgOTH0jz0quBVa3PcXnB0U5vEVy5RMi3xJPSS9FbRWOALgl77_iIVptDxnHTbKk5WLssl5RdzDvOji1WM_W-EutEeFXj2V3xfCtkiadkWutHj0lY5nVi8dF7FF4ITBy8IJvderuw638',0.5,0.05,0.5), # #57 new crop (top, skyline) scene D S18 background
 'treaty':        ('Sovyet_Sosyalist_Cumhuriyetler_Birliği_Kuruluş_Bildirgesi_ve_Antlaşması_djvu',0.5,0.10,0.5), # #66 treaty page 1, scene D S19 background (dim 0.7, no claim)
}
# flat poster cut-outs (scene C, S15): out name: (catalog file stem)
POSTERS={
 'post63': 'QhQzn2gZQQBl-IWoBE6sPBJX1pXE65Eo_xdoaNHzcXITDKwkBUyg-o9q1DgijfHj-Eo7pvvhHhsBJD5WTxre6ZbuaIH2lRF3a5_gaDENHxKiDVYrjc_mLIJ3-tanP-hnT-jGh9HIgxUfsFmToy1gWRtb3Oz-xr6fqme9ifeXGsomwLDNhTSOkrzEHHD97YXF', # #63 879x1219
 'post75': 'qlxKssbZhUUmqnUgFYzaQlOdVhY2VlhD2Oh8cP2w9jnuG6yZrb1GfZshANeoz27uPww9s-BVip_gkNf9fmhhkg-FQdkFNjwEfH1ctwFbYf2GUXfZBo8Nv1arf5Ikvf7zKkPRjWB9zpMitXeQWfvU1fQgbUmn26ZYw5nPfguhe80nyuuGjhDomz7UI_k8frVX', # #75 860x1003
 'post55': 'Long_live_the_labor_Red_Army_1920', # #55 529x696 (small: upscaled at most 1.2x when shown)
}
IMG_FLAT={'lenin_1920':'public/img/lenin_portrait.png'} # #06 Lenin 1920 (Commons, public domain), scene D S19 flat cut-out
CROPS={'kremlin_d':(0.35,0.12,1.0,0.70)} # #57: right part (bell tower, cathedrals), scene D S18
yy,xx=np.mgrid[0:H,0:W]
r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H*0.45)/(H/2))**2)/1.35
t=np.clip((r-0.45)/0.55,0,1); vig=1-0.78*(t*t*(3-2*t))
def bake(name,stem,fx,fy,tint):
    f=FILES[norm(stem)]
    im=Image.open(os.path.join(CAT,f)).convert('RGB')
    if name in CROPS:
        b=CROPS[name]; im=im.crop((int(b[0]*im.width),int(b[1]*im.height),int(b[2]*im.width),int(b[3]*im.height)))
    s=max(W/im.width,H/im.height); nw,nh=int(im.width*s+1),int(im.height*s+1)
    im=im.resize((nw,nh),Image.LANCZOS)
    x0=int((nw-W)*fx); y0=int((nh-H)*fy); im=im.crop((x0,y0,x0+W,y0+H))
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.25); g=ImageEnhance.Brightness(g).enhance(0.92)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)*vig[...,None]
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
    print('baked',name,'<-',f[:50],f'({Image.open(os.path.join(CAT,f)).size[0]}px wide)')
def bake_free(name,stem,H2=1000,tint=0.5):
    if stem.startswith('public/'):
        f=stem; im=Image.open(stem).convert('RGB')
    else:
        f=FILES[norm(stem)]; im=Image.open(os.path.join(CAT,f)).convert('RGB')
    osz=im.size; w2=int(round(im.width*H2/im.height)); im=im.resize((w2,H2),Image.LANCZOS)
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.15); g=ImageEnhance.Brightness(g).enhance(0.95)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
    print('baked flat',name,'<-',f[:40],f'({osz}) -> {w2}x{H2}')
if __name__=='__main__':
    import sys
    only=sys.argv[1:]
    for n,(stem,fx,fy,tint) in CFG.items():
        if not only or n in only: bake(n,stem,fx,fy,tint)
    for n,stem in {**POSTERS,**IMG_FLAT}.items():
        if not only or n in only: bake_free(n,stem)
