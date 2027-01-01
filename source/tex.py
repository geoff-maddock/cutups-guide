import numpy as np
from PIL import Image
from scipy import ndimage as nd
from scipy.spatial import cKDTree
from bake import load,shade,B
R=np.random.default_rng(5)
def noise(h,w,s,wrap=True):
    n=nd.gaussian_filter(R.standard_normal((h,w)),s,mode='wrap');return (n-n.mean())/n.std()
def cracks(n,k):
    p=R.random((k,2))*n;P=np.concatenate([p+[a*n,b*n] for a in(-1,0,1) for b in(-1,0,1)]);y,x=np.mgrid[:n,:n];q=np.stack([y+7*noise(n,n,5),x+7*noise(n,n,5)],-1).reshape(-1,2);d=cKDTree(P).query(q,k=2)[0];e=(d[:,1]-d[:,0]).reshape(n,n);return (e<1.3)&(noise(n,n,22)>.35)&(R.random((n,n))>.25)
def tile(fn,base,grain,ck,cc,sp,n=512):
    a=np.ones((n,n,3))*base;a+=(noise(n,n,40)*grain*1.3+noise(n,n,1)*grain*.5)[...,None];a[cracks(n,60)]=np.array(base)*(1-ck)+np.array(cc)*ck;a[noise(n,n,1.1)>3.1]=sp;Image.fromarray(np.clip(a,0,255).astype(np.uint8)).save(fn,quality=62,method=6)
tile('site/i/bone.webp',(208,200,172),3.2,.32,(120,108,84),(110,100,80));tile('site/i/dark.webp',(15,17,15),1.3,.20,(150,150,130),(60,62,54))
# worn strip mask, repeats sideways
def strip(fn,w,h,e):
    y=np.arange(h)[:,None];a=np.minimum(y,h-1-y)+0*np.zeros((1,w));m=a>e+e*.7*noise(h,w,4)*.6;m&=~((noise(h,w,2.2)>2.1));o=np.zeros((h,w,4),np.uint8);o[...,3]=m*255;Image.fromarray(o).save(fn,lossless=True)
strip('site/i/worn.webp',900,84,3)
# map
W,H=1400,880
C=[('Oakland',7,27,30,'mon4'),('Los Angeles',9,60,34,'mon10'),('Fargo',25,17,34,'mon6'),('Urbana',27,57,36,'it-tape'),('Detroit',42,29,86,'it-deck'),('Toronto',62,14,40,'mon2'),('Cleveland',54,40,58,'mon3'),('Kent',46,54,26,'it-potion'),('Akron',38,60,28,'it-skull'),('Columbus',44,79,34,'mon14'),('Around Pittsburgh',62,63,92,'idFUZZ'),('Philadelphia',80,80,74,'mon0'),('Rutgers',87,58,30,'it-scroll'),('New York',80,40,62,'idLAZER'),('Brussels',94,15,38,'mon9')]
y,x=np.mgrid[:H,:W].astype(float);f=np.full((H,W),-9.);wob=noise(H,W,26)*.30+noise(H,W,9)*.16+noise(H,W,3)*.05
for n,cx,cy,r,_ in C:
    a=np.hypot((x-cx/100*W)/1.25,y-cy/100*H-r*.25)/(r*1.45);f=np.maximum(f,1-a+wob)
extra=[(R.random()*W,R.random()*H,8+R.random()*16) for _ in range(46)]
for cx,cy,r in extra:f=np.maximum(f,1-np.hypot((x-cx)/1.3,y-cy)/r+wob*.8)
land=f>0;Y=np.array([226,190,44]);K=np.array([13,14,11]);D4=np.tile(B,(H//4+1,W//4+1))[:H,:W];img=np.ones((H,W,3))*K
rr=R.random((H,W));img[(~land)&(noise(H,W,30)*.5+.2>rr*9)]=Y*.75
sh=np.clip(f*2.4,0,1);img[land&(sh+.05>rr*.9)]=Y;ed=land^nd.binary_erosion(land,iterations=2);img[ed]=K;ring=nd.binary_dilation(land,iterations=7)^nd.binary_dilation(land,iterations=6);img[ring&(noise(H,W,6)>-.3)]=[214,206,178]
def tree(px,py,c,s):
    def br(x0,y0,a,l,w):
        for t in np.linspace(0,1,int(l*2)):
            X=int(x0+np.cos(a)*l*t);Y_=int(y0-np.sin(a)*l*t);
            if 0<=X<W-3 and 0<=Y_<H-3:img[Y_:Y_+w,X:X+w]=c
        if l>4:
            for q in(-.55,.5):br(x0+np.cos(a)*l,y0-np.sin(a)*l,a+q+R.normal()*.2,l*.62,1)
    br(px,py,np.pi/2+R.normal()*.12,s,2)
spots=[(c[1]/100*W,c[2]/100*H) for c in C]
for _ in range(900):
    px,py=R.random()*W,R.random()*H;i=land[int(py),int(px)]
    if min(np.hypot((px-a)/1.3,py-b) for a,b in spots)<62:continue
    if i or R.random()<.35:tree(px,py,K if i else Y*.8,6+R.random()*8)
def road(P):
    P=np.array(P,float)*[W/100,H/100];t=np.linspace(0,1,1500);k=np.linspace(0,1,len(P));X=np.interp(t,k,P[:,0]);Y_=np.interp(t,k,P[:,1]);X=nd.gaussian_filter1d(X,70,mode='nearest')+6*np.sin(t*40);Y_=nd.gaussian_filter1d(Y_,70,mode='nearest')+5*np.cos(t*37)
    s=np.cumsum(np.hypot(np.diff(X,prepend=X[0]),np.diff(Y_,prepend=Y_[0])))
    for a,b,q in zip(X,Y_,s):
        if q%17<10:img[int(b)-2:int(b)+2,int(a)-2:int(a)+2]=[240,234,214]
road([(0,45),(9,48),(27,68),(38,70),(50,66),(62,74),(72,72),(80,90),(100,96)]);road([(62,74),(60,55),(56,50),(46,42),(42,40),(30,30),(25,28),(12,40),(0,45)]);road([(62,74),(74,58),(80,52),(90,34),(100,24)])
ink={k:['#0d0e0b','#0d0e0b','#e9e2c8','#fbf7e8'] for k in range(1,8)};ink[4]=['#0d0e0b','#0d0e0b']
for n,cx,cy,r,a in C:
    i=shade(load(a),ink,key=.75);i=i.crop(i.getbbox());s=(78+r*.62)/i.height;i=i.resize((int(i.width*s),int(i.height*s)),0);al=np.array(i.split()[3])>0;al=np.pad(al,4);o=nd.binary_dilation(al,iterations=3);px=int(cx/100*W-al.shape[1]/2);py=int(cy/100*H-al.shape[0]*.62);ar=np.pad(np.array(i),((4,4),(4,4),(0,0)))
    for m,c in((o,None),(al,1)):
        yy,xx=np.nonzero(m);ok=(yy+py>=0)&(yy+py<H)&(xx+px>=0)&(xx+px<W);yy,xx=yy[ok],xx[ok];img[yy+py,xx+px]=K if c is None else ar[yy,xx,:3]
Image.fromarray(img.astype(np.uint8)).quantize(24).convert('RGB').save('site/i/map.webp',quality=72,method=6)
import json;json.dump([c[:4] for c in C],open('map.json','w'))
