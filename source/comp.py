import sys,numpy as np
from PIL import Image
from bake import load,shade,G
h=load('hero');I=[]
for n in sys.argv[2:]:
    f=load(n);print(n,h.shape,f.shape,(f[...,5]>0).mean());m=(f[...,5]>0)&((h[...,5]==0)|(f[...,3]<h[...,3]));a=np.where(m[...,None],f,h)
    a=a[:330,190:610];i=shade(a,G,lp=(0,.6,1.4),key=.8);b=Image.new('RGB',i.size,'#0b0f0c');b.paste(i,(0,0),i);I.append(b.resize((630,495),0))
S=Image.new('RGB',(1260,495*((len(I)+1)//2)))
for k,i in enumerate(I):S.paste(i,(k%2*630,k//2*495))
S.save(sys.argv[1])
