
import numpy as np,sys,re
from PIL import Image
from bake import load,hx,B
src=open('fx.src.js').read()
pal={}
for n,body in re.findall(r"(\w+):\{\.\.\.N,(.*?)\}[,}]",src):pal[n]={int(a):re.findall(r"#\w+",b) for a,b in re.findall(r"(\d):\[(.*?)\]",body)}
N={int(a):re.findall(r"#\w+",b) for a,b in re.findall(r"(\d):\[(.*?)\]",re.search(r"const N=\{(.*?)\};",src)[1])}
I='#16140f';L='#d9d2b8';PA={1:[I,I,L,L],2:[I,I,L,'#eee8d2'],3:[I,'#a8392a','#c8452f','#eee8d2'],4:[I,I,I,I],5:[I,'#7d2a1e','#a8392a','#d9785c'],6:[I,I,L,L]}
YE={k:['#0d0e0b','#0d0e0b','#e2be2c','#f6e48c'] for k in range(1,8)};YE[4]=['#0d0e0b']*4
def st(n,out,P,key=1.05,amb=.10,dim=1):
    a=load(n);H,W=a.shape[:2];m=a[...,5].astype(int);k=np.array([-.45,.72,.55]);k/=np.linalg.norm(k);nn=a[...,:3]
    l=a[...,4]*a[...,6]*(amb+key*np.clip((nn*k).sum(-1),0,1)+.22*np.clip(nn[...,2],0,1))+np.clip(1-nn[...,2],0,1)**3*.18*(nn[...,0]>0)*a[...,6];l=np.where(m==3,a[...,4]*1.05,l)*dim;l=np.where(m==4,l*.5,l)
    o=np.zeros((H,W,4),np.uint8);t=np.tile(B,(H//4+1,W//4+1))[:H,:W]
    for q in np.unique(m):
        if q==0:continue
        R=np.array([hx(c) for c in P.get(int(q),P[1])]);i=np.clip(np.floor(np.clip(l**.88,0,.999)*(len(R)-1)+t),0,len(R)-1).astype(int);s=m==q;o[s,:3]=R[i][s];o[s,3]=255
    Image.fromarray(o).save('site/i/'+out+('' if '.' in out else '.webp'),**({} if out.endswith('png') else dict(lossless=True,method=6)))
def T(n):
    d=dict(N);d.update(pal.get(n,{}));return d
if __name__=='__main__':
    st('frbone','b-bone',T('night'));st('frbone','b-bonep',PA);st('frbone','b-boney',YE)
    st('frthorn','b-thorn',T('night'));st('frthorn','b-thornp',PA)
    st('frchain','b-chain',T('bone'));st('frchain','b-chainn',T('night'));st('frstone','b-stone',T('bone'));st('frworm','b-worm',T('night'));st('frworm','b-wormp',PA)
    st('jaw','jaw',T('night'));st('ossuary','ossuary',T('bone'),dim=.52);st('hands','hands',T('night'),dim=.9);st('spine','spine',T('night'));st('sword','sword',PA);st('sword','swordn',T('night'))
    st('cursnip','cursnip.png',T('night'));st('curhand','curhand.png',T('night'),key=1.5)
    for i in 'eye crate mic scroll lantern phones record skull tape potion scissors deck'.split():st('ic-'+i,'ic-'+i,T('night'),key=1.5,amb=.2)
    for i in 'eye crate mic scroll lantern phones record skull tape potion scissors deck'.split():pass
    # games: dice, candles, one record per residency
    st('die','die',T('night'),key=1.25,amb=.2);st('candle','candle',T('night'),key=1.3,amb=.2)
    for k,n in dict(LAZER='rust',FUZZ='lime',SHAME='bone',ILL='plum',BXC='teal',WRECK='amber',OWN='rust',RADIO='amber',GUEST='night').items():st('it-record','r-'+k,T(n),key=1.5,amb=.22)
    st('it-scissors','snip',T('night'),key=1.5,amb=.2);st('it-lantern','lan',T('night'),key=1.4,amb=.2)
