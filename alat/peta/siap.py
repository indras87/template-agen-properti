import json,math,glob,os,urllib.request
import numpy as np
from PIL import Image
R='/tmp/ruas/raw/'; O=os.path.expanduser('~/ai_workspace/template_agen_properti/data/peta/'); os.makedirs(O,exist_ok=True)
L0,A0=107.565,-6.905; KX=111320*math.cos(math.radians(A0)); KY=110574
P=lambda la,lo:((lo-L0)*KX,(la-A0)*KY)
S={'dago':(-6.8850,107.6137),'braga':(-6.9175,107.6095),'setiabudi':(-6.8700,107.5945),'buahbatu':(-6.9480,107.6330),'parahyangan':(-6.8630,107.4800)}
# --- DEM
z=12;n=2**z
def t(la,lo): return (lo+180)/360*n,(1-math.asinh(math.tan(math.radians(la)))/math.pi)/2*n
B=(107.455,-6.985,107.685,-6.825)
xa,ya=map(int,t(B[3],B[0]));xb,yb=map(int,t(B[1],B[2]))
C={}
for x in range(xa,xb+1):
    for y in range(ya,yb+1):
        f=R+f'dem_{z}_{x}_{y}.png'
        if not os.path.exists(f):
            open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',headers={'User-Agent':'osm-map-template/1.0'}),timeout=60).read())
        a=np.asarray(Image.open(f).convert('RGB')).astype(float); C[x,y]=a[...,0]*256+a[...,1]+a[...,2]/256-32768
M=np.vstack([np.hstack([C[x,y] for x in range(xa,xb+1)]) for y in range(ya,yb+1)])
k=np.array([1,4,6,4,1.])/16
for _ in range(2):
    M=np.apply_along_axis(lambda v:np.convolve(np.pad(v,2,'edge'),k,'valid'),0,M); M=np.apply_along_axis(lambda v:np.convolve(np.pad(v,2,'edge'),k,'valid'),1,M)
def H(la,lo):
    x,y=t(la,lo); x=(x-xa)*256;y=(y-ya)*256; i,j=int(x),int(y); fx,fy=x-i,y-j; i=min(max(i,0),M.shape[1]-2); j=min(max(j,0),M.shape[0]-2)
    return (M[j,i]*(1-fx)+M[j,i+1]*fx)*(1-fy)+(M[j+1,i]*(1-fx)+M[j+1,i+1]*fx)*fy
W,HH=140,98
grid=[int(round(H(B[3]+(B[1]-B[3])*j/(HH-1),B[0]+(B[2]-B[0])*i/(W-1)))) for j in range(HH) for i in range(W)]
x0,y1=P(B[3],B[0]);x1,y0=P(B[1],B[2])
# --- simplify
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
geo=lambda e:[P(g['lat'],g['lon']) for g in e['geometry']]
def cut(p):
    out=[];c=[]
    for q in p:
        if x0<q[0]<x1 and y0<q[1]<y1: c.append(q)
        else:
            if len(c)>1: out.append(c)
            c=[]
    if len(c)>1: out.append(c)
    return out
D=json.load(open(R+'utama.json'))['elements']
WD={'motorway':0,'trunk':1,'primary':2,'secondary':3,'tertiary':4}
jl={i:[] for i in range(5)}; rel=[];sungai=[];air=[]
segs={}
def gabung(L):  # sambung way yang ujungnya bertemu
    L=[l[:] for l in L]; ends={}
    done=True
    while done:
        done=False; ends={}
        for i,l in enumerate(L):
            if l: ends.setdefault((round(l[0][0]),round(l[0][1])),[]).append(i)
        for i,l in enumerate(L):
            if not l: continue
            k=(round(l[-1][0]),round(l[-1][1])); c=[j for j in ends.get(k,[]) if j!=i and L[j]]
            if len(c)==1: L[i]=l+L[c[0]][1:]; L[c[0]]=None; done=True; ends[k]=[]
        L=[l for l in L if l]
    return L
for e in D:
    g=e['tags']; p=geo(e)
    if g.get('highway'): jl[WD[g['highway'].replace('_link','')]]+=cut(p)
    elif g.get('railway') and not g.get('service'): rel+=cut(p)
    elif g.get('waterway'): sungai+=cut(p)
    elif g.get('natural')=='water':
        if len(p)>3 and p[0]==p[-1]:
            a=abs(sum(p[i][0]*p[i+1][1]-p[i+1][0]*p[i][1] for i in range(len(p)-1))/2)
            if a>4000 and all(x0<q[0]<x1 and y0<q[1]<y1 for q in p): air.append(enc(dp(p[:-1],5)) if 1 else 0)
f=lambda L,e:[enc(dp(p,e)) for p in gabung(L) if math.dist(p[0],p[-1])>15 or len(p)>6]
simpang={}
U={'asal':[A0,L0],'k':[KX,KY],'dem':{'w':W,'h':HH,'x0':round(x0),'y0':round(y0),'x1':round(x1),'y1':round(y1),'z':grid},'jalan':[f(jl[i],4) for i in range(5)],'rel':f(rel,4),'sungai':f(sungai,6),'air':air,
 'titik':{k:[round(v) for v in P(*c)]+[round(H(*c))] for k,c in S.items()}}
json.dump(U,open(O+'utama.json','w'),separators=(',',':'))
print('utama',os.path.getsize(O+'utama.json'),[len(x) for x in U['jalan']],len(U['rel']),len(U['sungai']),len(air),U['titik'],min(grid),max(grid))
for k,c in S.items():
    cx,cy=P(*c); D=json.load(open(R+k+'.json'))['elements']; J=[];G=[];T=[];nm={}
    for e in D:
        g=e['tags'];p=geo(e)
        if g.get('building'):
            if p[0]!=p[-1] or len(p)<4: continue
            a=abs(sum(p[i][0]*p[i+1][1]-p[i+1][0]*p[i][1] for i in range(len(p)-1))/2); mx=sum(q[0] for q in p)/len(p);my=sum(q[1] for q in p)/len(p); d=math.hypot(mx-cx,my-cy)
            if a<45 or d>620: continue
            lv=g.get('building:levels','').split(';')[0]
            try: h=float(g.get('height','').replace('m','') or float(lv)*3.4)
            except: h=4+min(a,900)**.5*.18+((int(mx*7+my*3))%5)*.7
            q=dp(p[:-1]+[p[0]],1.2)[:-1]
            if len(q)>=3: G.append([round(min(h,90))]+enc(q))
        elif g.get('highway'):
            if g['highway']=='service' and len(p)<4: continue
            J.append(p)
            if g.get('name'): nm[g['name']]=nm.get(g['name'],0)+1
        else:
            if len(p)>3 and p[0]==p[-1]:
                q=dp(p,4)[:-1]
                if len(q)>=3: T.append(enc(q))
    json.dump({'jalan':[enc(dp(p,2.5)) for p in gabung(J)],'bangunan':G,'taman':T},open(O+k+'.json','w'),separators=(',',':'))
    print(k,os.path.getsize(O+k+'.json'),len(J),len(G),len(T),round(H(*c)), sorted(nm,key=nm.get)[-14:])
