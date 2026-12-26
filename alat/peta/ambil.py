import urllib.request,urllib.parse,json,time,sys
UA={'User-Agent':'osm-map-template/1.0'}
R='/tmp/ruas/raw/'
def q(s,n):
    for h in ['https://overpass-api.de/api/interpreter','https://overpass.kumi.systems/api/interpreter']*2:
        try:
            d=urllib.request.urlopen(urllib.request.Request(h,data=urllib.parse.urlencode({'data':s}).encode(),headers=UA),timeout=180).read()
            json.loads(d); open(R+n,'wb').write(d); print(n,len(d)); return
        except Exception as e: print(n,h,e); time.sleep(8)
B='-6.985,107.455,-6.825,107.685'
q(f'[out:json][timeout:150];(way["highway"~"^(motorway|trunk|primary|secondary|tertiary)(_link)?$"]({B});way["railway"="rail"]({B});way["waterway"="river"]({B});way["natural"="water"]({B}););out geom;','utama.json')
S={'dago':(-6.8850,107.6137),'braga':(-6.9175,107.6095),'setiabudi':(-6.8700,107.5945),'buahbatu':(-6.9480,107.6330),'parahyangan':(-6.8630,107.4800)}
for n,(a,o) in S.items():
    time.sleep(4)
    q(f'[out:json][timeout:150];(way["building"](around:800,{a},{o});way["highway"~"^(residential|living_street|unclassified|service|pedestrian)$"](around:1500,{a},{o});way["leisure"~"park|golf_course|pitch"](around:1500,{a},{o});way["landuse"~"grass|forest|cemetery"](around:1500,{a},{o}););out geom;',n+'.json')
import math
def t(lat,lon,z):
    n=2**z; return (lon+180)/360*n,(1-math.asinh(math.tan(math.radians(lat)))/math.pi)/2*n
z=12
x0,y0=t(-6.80,107.43,z);x1,y1=t(-7.01,107.71,z)
for x in range(int(x0),int(x1)+1):
    for y in range(int(y0),int(y1)+1):
        d=urllib.request.urlopen(urllib.request.Request(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{z}/{x}/{y}.png',headers=UA),timeout=60).read()
        open(R+f'dem_{z}_{x}_{y}.png','wb').write(d); print(x,y,len(d))
