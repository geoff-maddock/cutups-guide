import numpy as np,sys,glob,os
from PIL import Image
B=np.array([[0,8,2,10],[12,4,14,6],[3,11,1,9],[15,7,13,5]])/16+1/32
def load(n):
    r=open(f'g/{n}.bin','rb').read();W,H=np.frombuffer(r[:8],np.int32);return np.frombuffer(r[8:],np.float32).reshape(H,W,7)
hx=lambda c:np.array([int(c[i:i+2],16) for i in(1,3,5)],float)
def shade(a,ink,lp=(-.6,.7,1.6),amb=.05,key=.55,bg=None):
    H,W=a.shape[:2];y,x=np.mgrid[:H,:W];X=(x-W/2)/(H/2);Y=-(y-H/2)/(H/2);n=a[...,:3];z=-a[...,3]*1.0;m=a[...,5].astype(int)
    L=np.stack([lp[0]-X,lp[1]-Y,lp[2]-z*.5],-1);d=np.linalg.norm(L,axis=-1,keepdims=True);L/=d;df=np.clip((n*L).sum(-1),0,1)
    k=np.array([-.45,.7,.55]);k/=np.linalg.norm(k);kd=np.clip((n*k).sum(-1),0,1);rim=np.clip(1-n[...,2],0,1)**3*.25*(n[...,0]>0)
    l=a[...,4]*a[...,6]*(amb+key*kd+1.5*df/(1+.55*d[...,0]**2))+rim*a[...,6];l=np.where(m==3,a[...,4]*1.05,l);l=np.where(m==4,l*.5,l)
    out=np.zeros((H,W,4));t=np.tile(B,(H//4+1,W//4+1))[:H,:W]
    for k in np.unique(m):
        if k==0:continue
        R=[hx(c) for c in ink.get(int(k),ink[1])];q=np.clip(l**.85,0,.999)*(len(R)-1);i=np.clip(np.floor(q+t),0,len(R)-1).astype(int);o=np.array(R)[i];s=m==k;out[s,:3]=o[s];out[s,3]=255
    return Image.fromarray(out.astype(np.uint8))
G={1:['#0b0f0c','#14412f','#2f8a5c','#b9e07a'],2:['#0b0f0c','#6a4a20','#c79a45','#f2e6b8'],3:['#0b0f0c','#b3301c','#ff7a2e','#ffe27a'],4:['#0b0f0c','#301410','#7a2419'],5:['#0b0f0c','#6b1f18','#b93d2a','#f0a070'],6:['#0b0f0c','#254a55','#5aa39c','#d8efe0']}
if __name__=='__main__':
    ns=sys.argv[2:];ims=[]
    for n in ns:
        a=load(n);i=shade(a,G);b=Image.new('RGB',i.size,'#0b0f0c');b.paste(i,(0,0),i);ims.append(b)
    s=2;w=max(i.width for i in ims);h=max(i.height for i in ims);c=int(sys.argv[1]);S=Image.new('RGB',(w*c,h*((len(ims)+c-1)//c)),'#0b0f0c')
    for k,i in enumerate(ims):S.paste(i,(k%c*w,k//c*h))
    if S.width<900:S=S.resize((S.width*s,S.height*s),0)
    S.save('sheet.png')
