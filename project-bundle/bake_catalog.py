# Bake catalog images (project-bundle/catalog) into public/photo/<name>.jpg: 2000x1160, same red grade + vignette as bake.py.
# Usage: python3 bake_catalog.py   (edit CFG to add images). Source files are never changed.
import numpy as np, os, re, unicodedata
from PIL import Image, ImageOps, ImageEnhance
W,H=2000,1160
norm=lambda s: re.sub(r'[\W_]+','',unicodedata.normalize('NFC',s)).lower()
CAT='catalog'
FILES={norm(os.path.splitext(f)[0]):f for f in os.listdir(CAT) if f.lower().endswith(('.jpg','.jpeg','.png','.webp'))}
def find(stem):
    k=norm(stem)
    if k in FILES: return FILES[k]
    c=[v for kk,v in FILES.items() if kk.startswith(k)]
    assert len(c)==1,(stem,len(c))
    return c[0]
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
 'brodsky_e':     ('public/img/brodsky.png',0.5,0.30,0.5), # #05 painting (Brodsky), scene E S20 full-screen background (new crop; it is a painting, no caption calls it a photo)
 'poster_may':    ('1-е_мая_(плакат,_1921)',0.5,0.10,0.5), # #03 poster 1 May 1921, scene E S21 background (top part: flag and marchers)
 'prok_girls':    ('75r_zYiTbC_3AgaNVPGbSf5c',0.5,0.60,0.5), # #27 Prokudin-Gorsky 1909-1915, scene E S22 background (mood only, no claim)
 'smolny_gate':   ('Front_door_of_Smolny_Institute',0.5,0.50,0.5), # #43 July 1920, scene E S23 background (mood only, no claim)
 'moscow_card':   ('Moscow_Kremlin_in_1920s',0.5,0.50,0.5), # #56 postcard 1136x816 (upscaled 1.76x, dimmed), scene E S24 background (mood only)
 # --- scene F (S25-S28), all mood only ---
 'peasant_f':     ('dVQhIHdA5Ury22If5z4asIEPiks6kAkg2KEoz5ugMPPq2eCqb19RaRTWpHDm6eLMojbgLk',0.5,0.5,0.5), # #72 Prokudin-Gorsky 1909-1915 (1080x786), scene F S25 background (mood only, new bake)
 'tsar_f':        ('public/img/nicholas.png',0.5,0.06,0.5), # #13 portrait 772x862, source NOT verified: scene F S26 left half, mood only, NO name on screen, dimmed hard
 'poster_may_low':('1-е_мая_(плакат,_1921)',0.5,0.62,0.5), # #03 poster 1921, LOWER crop (marchers; scene E used the top), scene F S27 background
 'treaty_f':      ('Декларация_и_договор_об_образовании_СССР_pdf',0.5,0.35,0.5), # #36 treaty articles page (Russian text), scene F S28 background, dim 0.75
 # --- scene G (S29-S32) ---
 'village_g':     ('uF1cgGqt5huIo1p3ZYolu94_z9xlxg5BE8cJSc5bWdFsQaqO2kwMqANhNCDA6P25r8TcVr-71HrFQxMErL2_UkU2mpP1RQs78JWEHnN8nHryt00fU4fKDaJWBPyAAbbCtH7cPN5ZTd1M8lkNzUqBSbjQD25-k38j91SkcuVRd56FqQ5KJn2f8zr4a7qkbH0w',0.5,0.5,0.5), # #77 church and village, NEW crop (left part), scene G S29 background (mood only)
 'kremlin_g':     ('MwuHEss5ZEQjcBIw5n9xW9a4okWX1ZS3V_jxCQAPLwYJsLHmKBzpcOgOTH0jz0quBVa3PcXnB0U5vEVy5RMi3xJPSS9FbRWOALgl77_iIVptDxnHTbKk5WLssl5RdzDvOji1WM_W-EutEeFXj2V3xfCtkiadkWutHj0lY5nVi8dF7FF4ITBy8IJvderuw638',0.5,0.5,0.5), # #57 left crop (river and left towers), scene G S30 background
 'women_g':       ('public/img/women_1917.png',0.5,0.0,0.5), # #08 women march, Petrograd 1917 (Commons), NEW crop (top part), scene G S31 background; no caption names what it shows
 # --- scene H (S33-S37) ---
 'drill_h':       ('Kalinin_Trotsky_Polish–Soviet_War',0.5,0.5,0.5), # #54 troop review 1920 (1280x1052), NEW crop (left part), scene H S33 background (mood only, no names)
 'haystacks_h':   ('vVHV8VcwpLzp3foMT-WuCTJDRlPxVbBa',0.5,0.5,0.5), # #78 Prokudin-Gorsky (800x685, upscaled 2.5x, dim 0.65), scene H S34 background (mood only)
 'moscow_h':      ('Moscow_Kremlin_in_1920s',0.5,0.5,0.5), # #56 postcard, NEW crop (towers and cathedrals), scene H S35 background (mood only)
 'bolshoi_h':     ('sPv1uiMWkD1Phx6crFeNZBfn1Y62_nHmRS3UT8LxVbwKbwaiOFlp-oamoBMQZKC9whac87UZJPEQDuYdptuYw6-rk3YvAKUHdZPC-pSzPxFZFsuK431WDlCz7DK8jV7tP4f6AdpmlDPD1q3btD8ttuJ3JeV6Cc7HcQkLKN_8K_mNIM_9CgTLHJHTlWM2XXrZ',0.5,0.5,0.5), # #76 Bolshoi, NEW crop (left part, quadriga), scene H S36 background; date and licence NOT verified, no claim that it was taken that day
 'bolshoi_h2':    ('sPv1uiMWkD1Phx6crFeNZBfn1Y62_nHmRS3UT8LxVbwKbwaiOFlp-oamoBMQZKC9whac87UZJPEQDuYdptuYw6-rk3YvAKUHdZPC-pSzPxFZFsuK431WDlCz7DK8jV7tP4f6AdpmlDPD1q3btD8ttuJ3JeV6Cc7HcQkLKN_8K_mNIM_9CgTLHJHTlWM2XXrZ',0.5,0.5,0.5), # #76 Bolshoi, second NEW crop (right part, street), scene H S37 background (mood only)
 # --- scene I (S38-S41) ---
 'moscow_i':      ('Moscow_Kremlin_in_1920s',0.5,0.5,0.5), # #56 postcard, NEW crop (left part, tower and tram), scene I S38-S40 background (mood only, dim 0.62)
 'kremlin_i':     ('MwuHEss5ZEQjcBIw5n9xW9a4okWX1ZS3V_jxCQAPLwYJsLHmKBzpcOgOTH0jz0quBVa3PcXnB0U5vEVy5RMi3xJPSS9FbRWOALgl77_iIVptDxnHTbKk5WLssl5RdzDvOji1WM_W-EutEeFXj2V3xfCtkiadkWutHj0lY5nVi8dF7FF4ITBy8IJvderuw638',0.5,0.5,0.5), # #57 NEW crop (lower middle: palace front and wall), scene I S41 background (mood only)
 # --- scene J (S42-S45) ---
 'vogeler_j':     ('Heinrich_Vogeler_Kulturarbeit_der_Studenten_unter_Bauern',0.5,0.5,0.5), # #50 drawing 1924 (1280x943), border and caption line cropped away, scene J S42 background (mood only, no claim)
 'vogeler49_j':   ('Heinrich_Vogeler_Karelia_and_Murmansk_(1926)_detail',0.5,0.5,0.5), # #49 painting 1926 (1280x1707), lower part (crowd, red flags), scene J S43 background (mood only)
 'map27_j':       ('1926censusmapping',0.5,0.35,0.5), # #20 book page 1927 (1280x994), map and list of regions (Russian text, mood only), scene J S45 background, dim 0.7
 # --- scene K (S46-S48) and scene L (S49-S52) ---
 'village_k':     ('uF1cgGqt5huIo1p3ZYolu94_z9xlxg5BE8cJSc5bWdFsQaqO2kwMqANhNCDA6P25r8TcVr-71HrFQxMErL2_UkU2mpP1RQs78JWEHnN8nHryt00fU4fKDaJWBPyAAbbCtH7cPN5ZTd1M8lkNzUqBSbjQD25-k38j91SkcuVRd56FqQ5KJn2f8zr4a7qkbH0w',0.5,0.5,0.5), # #77 church and village, NEW crop (right part: church and sky), scene K S48 background (mood only, no claim)
 'field_l':       ('vyhkV1dr4A4C0ndbB9Ie5CjzfT',0.5,0.5,0.5), # #79 Prokudin-Gorsky 1909-1915 (1280x1120, upscaled 1.6x, dim 0.6), scene L S49 background (mood only, first use in the video)
 'kremlin_l':     ('MwuHEss5ZEQjcBIw5n9xW9a4okWX1ZS3V_jxCQAPLwYJsLHmKBzpcOgOTH0jz0quBVa3PcXnB0U5vEVy5RMi3xJPSS9FbRWOALgl77_iIVptDxnHTbKk5WLssl5RdzDvOji1WM_W-EutEeFXj2V3xfCtkiadkWutHj0lY5nVi8dF7FF4ITBy8IJvderuw638',0.5,0.2,0.5), # #57 WIDE crop (full width, upper part: sky and skyline), scene L S50-S52 background (S51 and S52 use a darker dim)
}
# flat poster cut-outs (scene C, S15): out name: (catalog file stem)
POSTERS={
 'post63': 'QhQzn2gZQQBl-IWoBE6sPBJX1pXE65Eo_xdoaNHzcXITDKwkBUyg-o9q1DgijfHj-Eo7pvvhHhsBJD5WTxre6ZbuaIH2lRF3a5_gaDENHxKiDVYrjc_mLIJ3-tanP-hnT-jGh9HIgxUfsFmToy1gWRtb3Oz-xr6fqme9ifeXGsomwLDNhTSOkrzEHHD97YXF', # #63 879x1219
 'post75': 'qlxKssbZhUUmqnUgFYzaQlOdVhY2VlhD2Oh8cP2w9jnuG6yZrb1GfZshANeoz27uPww9s-BVip_gkNf9fmhhkg-FQdkFNjwEfH1ctwFbYf2GUXfZBo8Nv1arf5Ikvf7zKkPRjWB9zpMitXeQWfvU1fQgbUmn26ZYw5nPfguhe80nyuuGjhDomz7UI_k8frVX', # #75 860x1003
 'post55': 'Long_live_the_labor_Red_Army_1920', # #55 529x696 (small: upscaled at most 1.2x when shown)
}
POSTERS['doc_cover_h']='Cover_of_the_1922_Declaration_and_Treaty_on_the_Formation_of_the_USSR' # #34 leather cover, scene H S37 flat cut-out
POSTERS['doc_page_h']='Sovyet_Sosyalist_Cumhuriyetler_Birliği_Kuruluş_Bildirgesi_ve_Antlaşması_djvu' # #66 page 1, scene H S37 flat cut-out
POSTERS['post65']='Soviet_Poster_1' # #65 960x1417 Arabic-script poster, scene E S23 flat cut-out
IMG_FLAT={'lenin_1920':'public/img/lenin_portrait.png'} # #06 Lenin 1920 (Commons, public domain), scene D S19 flat cut-out
CROPS={'kremlin_d':(0.35,0.12,1.0,0.70),'kremlin_g':(0.0,0.10,0.62,0.78),'village_g':(0.0,0.40,0.62,0.80),'drill_h':(0.0,0.10,0.75,1.0),'moscow_h':(0.38,0.04,0.98,0.80),'bolshoi_h':(0.04,0.18,0.76,0.80),'bolshoi_h2':(0.50,0.10,1.0,0.72),'moscow_i':(0.0,0.12,0.62,0.95),'kremlin_i':(0.18,0.30,0.82,0.92),'vogeler_j':(0.03,0.04,0.97,0.86),'vogeler49_j':(0.0,0.50,1.0,0.945),'village_k':(0.35,0.21,1.0,0.59),'kremlin_l':(0.0,0.0,1.0,0.92)} # #57: right part (bell tower, cathedrals), scene D S18
# flat crop of a document (scene E, S24): out name: (catalog stem, (x0,y0,x1,y1) in source pixels, output width)
DOC_CROPS={'sig_page_i':('Declaration_and_Treaty_on_the_Creation_of_the_USSR-1922-page3',(30,300,765,1100),980),'cover_emblem_i':('Cover_of_the_1922_Declaration_and_Treaty_on_the_Formation_of_the_USSR',(225,150,595,405),900),'cover_title_i':('Cover_of_the_1922_Declaration_and_Treaty_on_the_Formation_of_the_USSR',(195,625,640,830),1100),'treaty_top':('Declaration_and_Treaty_on_the_Creation_of_the_USSR-1922-page3',(70,95,700,180),1400),'post65_k':('Soviet_Poster_1',(16,14,946,876),900),'vogeler49_k':('Heinrich_Vogeler_Karelia_and_Murmansk_(1926)_detail',(0,40,1280,1240),1000)} # #37 top block: articles 22-26 (26 = free exit from the Union); scene I: sig_page_i = #37 signature block (4 columns), cover_emblem_i and cover_title_i = #34 cover crops
yy,xx=np.mgrid[0:H,0:W]
r=np.sqrt(((xx-W/2)/(W/2))**2+((yy-H*0.45)/(H/2))**2)/1.35
t=np.clip((r-0.45)/0.55,0,1); vig=1-0.78*(t*t*(3-2*t))
def bake(name,stem,fx,fy,tint):
    f=stem if stem.startswith('public/') else find(stem)
    src=f if stem.startswith('public/') else os.path.join(CAT,f)
    im=Image.open(src).convert('RGB')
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
    print('baked',name,'<-',f[:50],f'({Image.open(src).size[0]}px wide)')
def bake_free(name,stem,H2=1000,tint=0.5):
    if stem.startswith('public/'):
        f=stem; im=Image.open(stem).convert('RGB')
    else:
        f=find(stem); im=Image.open(os.path.join(CAT,f)).convert('RGB')
    osz=im.size; w2=int(round(im.width*H2/im.height)); im=im.resize((w2,H2),Image.LANCZOS)
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1)
    g=ImageEnhance.Contrast(g).enhance(1.15); g=ImageEnhance.Brightness(g).enhance(0.95)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
    print('baked flat',name,'<-',f[:40],f'({osz}) -> {w2}x{H2}')
def bake_doc(name,stem,box,W2,tint=0.5):
    f=find(stem); im=Image.open(os.path.join(CAT,f)).convert('RGB').crop(box)
    h2=int(round(im.height*W2/im.width)); im=im.resize((W2,h2),Image.LANCZOS)
    g=ImageOps.autocontrast(im.convert('L'),cutoff=1); g=ImageEnhance.Contrast(g).enhance(1.1)
    a=np.asarray(g).astype(np.float32)/255
    red=np.array([212,21,29],np.float32)/255
    out=np.stack([a*(1-tint+tint*red[i]) for i in range(3)],-1)
    Image.fromarray((out*255).clip(0,255).astype('uint8')).save(f'public/photo/{name}.jpg',quality=93)
    print('baked doc',name,'<-',f[:40],box,f'-> {W2}x{h2}')
if __name__=='__main__':
    import sys
    only=sys.argv[1:]
    for n,(stem,fx,fy,tint) in CFG.items():
        if not only or n in only: bake(n,stem,fx,fy,tint)
    for n,stem in {**POSTERS,**IMG_FLAT}.items():
        if not only or n in only: bake_free(n,stem)
    for n,(stem,box,W2) in DOC_CROPS.items():
        if not only or n in only: bake_doc(n,stem,box,W2)
