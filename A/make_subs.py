import json, textwrap, sys, os
CUES=json.load(open('cues.json',encoding='utf-8')) if os.path.exists('cues.json') else {}
STOPW={'của','và','là','các','những','một','trong','với','để','chưa','đã','được','có','về','cho','tại','bị','sự','việc','như','thuộc','khi','nhưng','mà','nội','thắng','đặc','tình','nước','tiếp','thế'}
def wrap2(c,maxw=42):
    if len(c)<=maxw: return c
    w=c.split(' '); best=None
    for i in range(2,len(w)-1):
        a=' '.join(w[:i]); b=' '.join(w[i:])
        if w[i-1].lower().strip(',.') in STOPW: continue
        sc=abs(len(a)-len(b))
        if best is None or sc<best[0]: best=(sc,a,b)
    if best is None: return '\\N'.join(textwrap.wrap(c,width=maxw))
    return best[1]+'\\N'+best[2]
scenes=json.load(open('scenes.json',encoding='utf-8'))
def ts(t):
    h=int(t//3600); m=int((t%3600)//60); s=t%60
    return f"{h}:{m:02d}:{s:05.2f}"
def tsrt(t):
    h=int(t//3600); m=int((t%3600)//60); sec=t%60
    return f"{h:02d}:{m:02d}:{int(sec):02d},{int(round((sec-int(sec))*1000)):03d}"
def build(upto_id, out_ass, offset0=8.0, out_srt=None):
    ev=[]; t0=offset0; report=[]
    for s in scenes:
        txt=s['text']; dur=s['dur']
        # split into cues of <=80 chars at a comma/space near the middle
        cues=CUES.get(s['id']) or [txt]
        if not CUES.get(s['id']) and len(txt)>80:
            mid=len(txt)//2; best=None
            for i,ch in enumerate(txt):
                if ch==',' and abs(i-mid)<len(txt)*0.25: 
                    if best is None or abs(i-mid)<abs(best-mid): best=i
            if best is None:
                best=txt.rfind(' ',0,mid)
                STOP={'của','và','là','các','những','một','trong','với','để','chưa','đã','được','có','về','cho','tại','bị','sự','việc','như','thuộc','đầu','khi','nhưng','mà'}
                while best>10 and txt[:best].split(' ')[-1].lower().strip(',.') in STOP:
                    best=txt.rfind(' ',0,best)
            cues=[txt[:best+1].strip(), txt[best+1:].strip()]
        a=t0+0.35; b=t0+dur-0.25; total=sum(len(c.replace(' / ',' ')) for c in cues); cur=a
        for c in cues:
            cc=c.replace(' / ',' ')
            d=(b-a)*len(cc)/total
            ev.append((cur,cur+d,c.replace(' / ','\\N') if ' / ' in c else wrap2(c)))
            report.append((s['id'],round(len(cc)/d,1),round(d,1)))
            cur+=d
        t0+=dur
        if s['id']==upto_id: break
    hdr=("[Script Info]\nScriptType: v4.00+\nPlayResX: 1920\nPlayResY: 1080\nWrapStyle: 2\n\n"
     "[V4+ Styles]\nFormat: Name,Fontname,Fontsize,PrimaryColour,SecondaryColour,OutlineColour,BackColour,Bold,Italic,Underline,StrikeOut,ScaleX,ScaleY,Spacing,Angle,BorderStyle,Outline,Shadow,Alignment,MarginL,MarginR,MarginV,Encoding\n"
     "Style: Default,Be Vietnam Pro,58,&H00FFFFFF,&H000000FF,&H00000000,&H80000000,-1,0,0,0,100,100,0,0,1,4,1,2,120,120,64,1\n\n"
     "[Events]\nFormat: Layer,Start,End,Style,Name,MarginL,MarginR,MarginV,Effect,Text\n")
    with open(out_ass,'w',encoding='utf-8') as f:
        f.write(hdr)
        for a,b,t in ev: f.write(f"Dialogue: 0,{ts(a)},{ts(b)},Default,,0,0,0,,{t}\n")
    if out_srt:
        with open(out_srt,'w',encoding='utf-8') as f:
            for n,(a,b,t) in enumerate(ev,1): f.write(f"{n}\n{tsrt(a)} --> {tsrt(b)}\n{t.replace(chr(92)+'N',chr(10))}\n\n")
    return report
rep=build('S11','part1.ass')
bad=[r for r in rep if r[1]>17]
print('cues',len(rep),'| max CPS',max(r[1] for r in rep),'| cues >17 CPS:',bad)
for r in rep: print(r)
