# Generuje vlajka-karta.png (pozadie + žrď) a vlajka-vlny.png (8 snímok vlajúcej vlajky). Vstup: vlajka-karta.png (spodná časť s textom sa nemení).
from PIL import Image, ImageDraw
import math, random
src=Image.open('vlajka-karta.png').convert('RGB');W,H=src.size
C=4;top=214;x0,y0,x1,y1=12,12,W-12,top
gw,gh=(x1-x0)//C,(y1-y0)//C
fx,fy,fw,fh=38,3,40,26
def scene():
    R=random.Random(7);g=[[None]*gw for _ in range(gh)]
    def put(x,y,c):
        if 0<=x<gw and 0<=y<gh:g[y][x]=c
    for y in range(gh):
        t=y/gh
        for x in range(gw):put(x,y,(int(18+30*t),int(12+24*t),int(50+62*t),255))
    for _ in range(34):put(R.randrange(gw),R.randrange(int(gh*.6)),(255,244,214,255) if R.random()<.6 else (170,190,255,255))
    def ridge(peaks,col):
        for x in range(gw):
            h=0
            for px,ph,w in peaks:
                if abs(x-px)<w:h=max(h,ph-abs(x-px)*ph/w)
            for y in range(int(gh-h),gh):put(x,y,col)
    ridge([(10,18,16),(30,24,18),(60,16,14),(80,22,16)],(52,42,108,255))
    ridge([(18,12,14),(46,15,16),(70,12,12),(86,10,10)],(36,28,80,255))
    ridge([(8,8,10),(40,7,14),(66,9,12),(90,6,10)],(18,12,48,255))
    px=fx-1
    for y in range(fy-1,gh):put(px,y,(205,205,215,255));put(px+1,y,(255,255,255,255) if y==fy else (110,110,140,255))
    for dx in range(-1,3):
        for dy in (-3,-2):put(px+min(dx,1),fy+dy,(255,200,70,255))
    put(px,fy-4,(255,220,100,255));put(px+1,fy-4,(255,220,100,255))
    return g
def flag(t):
    out={}
    WH=(250,250,252);BL=(42,82,170);RD=(222,52,48)
    amp=lambda c:min(2.4,0.35+c*0.07)
    off=lambda c:round(math.sin(c*0.30-t)*amp(c))
    sh=lambda c:0.82+0.18*math.cos(c*0.30-t)
    def P(c,r,col):out[(c,r+off(c))]=tuple(int(v*sh(c)) for v in col)
    for c in range(fw):
        for r in range(fh):P(c,r,WH if r<fh/3 else (BL if r<2*fh/3 else RD))
        out[(c,-1+off(c))]=(20,14,40);out[(c,fh+off(c))]=(20,14,40)
    sw,sh_=12,15;cells={}
    for y in range(sh_):
        wid=sw if y<9 else max(2,sw-int((y-8)*1.6))
        for x in range((sw-wid)//2,(sw+wid)//2):cells[(x,y)]=1
    for (x,y) in list(cells):
        edge=(y==0 or (x-1,y) not in cells or (x+1,y) not in cells or (x,y+1) not in cells)
        cells[(x,y)]=(250,250,252) if edge else (214,40,48)
    for y in range(2,12):
        for x in (5,6):
            if (x,y) in cells:cells[(x,y)]=(250,250,252)
    for y in (4,6):
        for x in range(3,9):
            if (x,y) in cells:cells[(x,y)]=(250,250,252)
    for y in range(9,14):
        for x in range(2,10):
            if cells.get((x,y))==(214,40,48):cells[(x,y)]=(48,86,176)
    for (x,y),col in cells.items():P(6+x,5+y,col)
    return out
base=src.copy().convert('RGBA');d=ImageDraw.Draw(base)
for y,row in enumerate(scene()):
    for x,c in enumerate(row):
        if c:d.rectangle([x0+x*C,y0+y*C,x0+x*C+C-1,y0+y*C+C-1],fill=c)
base.convert('RGB').save('vlajka-karta.png')
FW,FH=fw*C,(fh+8)*C;N=8;sheet=Image.new('RGBA',(FW,FH*N),(0,0,0,0))
for k in range(N):
    fr=Image.new('RGBA',(FW,FH),(0,0,0,0));dd=ImageDraw.Draw(fr)
    for (c,r),col in flag(k*2*math.pi/N).items():
        dd.rectangle([c*C,(r+4)*C,c*C+C-1,(r+4)*C+C-1],fill=col+(255,))
    sheet.paste(fr,(0,k*FH))
sheet.save('vlajka-vlny.png')
print('frame',FW,FH,'left',x0+fx*C,'top',y0+(fy-4)*C,'card',W,H)
