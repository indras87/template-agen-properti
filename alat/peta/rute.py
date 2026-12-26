import json,math,heapq,os
exec(open('/tmp/ruas/kerja/siap.py').read().split('# --- DEM')[0].replace('import numpy as np','').replace('from PIL import Image',''))
def dp(p,e):
    if len(p)<3: return p
    a,b=p[0],p[-1]; dx,dy=b[0]-a[0],b[1]-a[1]; L=math.hypot(dx,dy); m=0;ix=0
    for i in range(1,len(p)-1):
        d=abs(dx*(p[i][1]-a[1])-dy*(p[i][0]-a[0]))/L if L else math.hypot(p[i][0]-a[0],p[i][1]-a[1])
        if d>m:m,ix=d,i
    return dp(p[:ix+1],e)[:-1]+dp(p[ix:],e) if m>e else [a,b]
def enc(p):
    o=[];q=(0,0)
    for x,y in p:
        x,y=round(x),round(y)
        if o and (x,y)==q: continue
        o+=[x-q[0],y-q[1]];q=(x,y)
    return o
V={'motorway':75,'trunk':45,'primary':32,'secondary':28,'tertiary':22}
G={};names={}
for f in ['utama']+list(S):
    for e in json.load(open(R+f+'.json'))['elements']:
        t=e['tags'];h=t.get('highway')
        if not h or h in('pedestrian',) or (f!='utama' and h=='service'): continue
        v=V.get(h.replace('_link',''),13); g=[(q['lat'],q['lon']) for q in e['geometry']]
        ow=t.get('oneway')=='yes' or h.startswith('motorway') and t.get('oneway')!='no' or t.get('junction')=='roundabout'
        if t.get('oneway')=='-1': g=g[::-1];ow=True
        if t.get('name') and f!='utama' or t.get('name'): names.setdefault(t['name'],set()).update(g)
        for a,b in zip(g,g[1:]):
            d=math.dist(P(*a),P(*b)); G.setdefault(a,[]).append((b,d,d/v)); G.setdefault(b,[])
            if not ow: G[b].append((a,d,d/v))
def dekat(c,min_deg=1):
    return min((n for n in G if len(G[n])>=min_deg),key=lambda n:math.dist(P(*n),P(*c)))
def rute(a,b):
    D={a:0};pr={};Q=[(0,a)]
    while Q:
        c,u=heapq.heappop(Q)
        if u==b: break
        if c>D[u]: continue
        for w,d,t in G[u]:
            if c+t<D.get(w,1e18): D[w]=c+t;pr[w]=(u,d);heapq.heappush(Q,(c+t,w))
    p=[b];L=0
    while p[-1]!=a: u,d=pr[p[-1]];p.append(u);L+=d
    return p[::-1],L
urut=['braga','buahbatu','dago','setiabudi','parahyangan']
# titik henti = simpul jalan utama terdekat
main=set()
for e in json.load(open(R+'utama.json'))['elements']:
    h=e['tags'].get('highway','')
    if h and 'motorway' not in h and 'link' not in h: main.update((q['lat'],q['lon']) for q in e['geometry'])
T={k:min((n for n in main if n in G and len(G[n])>1),key=lambda n:math.dist(P(*n),P(*S[k]))) for k in urut}
out=[]
for a,b in zip(urut,urut[1:]):
    p,L=rute(T[a],T[b]); q=dp([P(*x) for x in p],3); out.append({'dari':a,'ke':b,'km':round(L/1000,1),'p':enc(q)}); print(a,b,round(L/1000,1),len(q))
for k in urut[1:]+[]:
    p,L=rute(T['braga'],T[k]); print('dari braga',k,round(L/1000,1), 'lurus',round(math.dist(P(*S['braga']),P(*S[k]))/1000,1))
U=json.load(open(O+'utama.json')); U['rute']=out; json.dump(U,open(O+'utama.json','w'),separators=(',',':'))
# lokasi listing: simpang bernama
for k,c in S.items():
    r=[]
    for n,pts in names.items():
        best=min(pts,key=lambda q:math.dist(P(*q),P(*c))); d=math.dist(P(*best),P(*c))
        if d<900 and n.startswith('Jalan') or (k=='parahyangan' and d<900):
            sm=[q for q in pts if len(G.get(q,[]))>=3 and math.dist(P(*q),P(*c))<480]
            if sm: q=sm[0]; r.append((n,[round(v) for v in P(*q)]))
    print(k,r[:60])
