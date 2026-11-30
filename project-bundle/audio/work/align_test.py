import json,re,sys,math
take=sys.argv[1]; THR=float(sys.argv[2])
cues=json.load(open('subtitle_cues.json'))
syl=[len(c['text'].replace('\n',' ').split()) for c in cues]
t=open(f'audio/work/{take}.sil.txt').read()
ev=[(float(a)-float(b),float(a)) for a,b in re.findall(r'silence_end: ([\d.]+) \| silence_duration: ([\d.]+)',t)]
dur=float(re.search(r'Duration',t) and 0 or 0)
ev=[e for e in ev if e[1]-e[0]>=THR]
# speech segments = between silences
tot=float(sys.argv[3])
segs=[]; prev=0.0
for s,e in ev:
    if s>prev+0.05: segs.append((prev,s))
    prev=e
if prev<tot-0.05: segs.append((prev,tot))
# drop leading segment if it starts at 0 with silence (handled), keep all
N=len(segs); M=len(cues)
sd=[b-a for a,b in segs]
rate=sum(syl)/sum(sd)   # syllables per second (approx, assumes all cues spoken)
print(f'{take} thr {THR}: segments {N}, cues {M}, syl {sum(syl)}, speech {sum(sd):.1f}s, rate {rate:.2f} syl/s')
INF=1e18
K=3
pref=[0]
for d in sd: pref.append(pref[-1]+d)
# dp[i][j]: first j cues use first i segments
dp=[[INF]*(M+1) for _ in range(N+1)]; bp=[[0]*(M+1) for _ in range(N+1)]
dp[0][0]=0
for j in range(1,M+1):
    for i in range(1,N+1):
        for k in range(1,K+1):
            if i-k<0: break
            if dp[i-k][j-1]>=INF: continue
            g=pref[i]-pref[i-k]
            pred=syl[j-1]/rate
            c=(math.log(g/pred))**2 + 0.15*(k-1)
            v=dp[i-k][j-1]+c
            if v<dp[i][j]: dp[i][j]=v; bp[i][j]=k
if dp[N][M]>=INF: print('no alignment'); sys.exit()
# backtrack
i=N; j=M; groups=[]
while j>0:
    k=bp[i][j]; groups.append((i-k,i)); i-=k; j-=1
groups.reverse()
ratios=[]
for j,(a,b) in enumerate(groups):
    g=pref[b]-pref[a]; ratios.append(g/(syl[j]/rate))
bad=[(j,round(r,2)) for j,r in enumerate(ratios) if r<0.7 or r>1.35]
sdv=(sum((math.log(r))**2 for r in ratios)/len(ratios))**.5
print(f' cost {dp[N][M]:.2f}  rms log-ratio {sdv:.3f}  groups with >1 segment: {sum(1 for a,b in groups if b-a>1)}  poor fits (<0.7 or >1.35): {len(bad)}')
print(' poor:',bad[:25])
json.dump({'segs':segs,'groups':groups},open(f'audio/work/{take}_align_{THR}.json','w'))
