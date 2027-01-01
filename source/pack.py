import sys,glob,os,json,numpy as np
from PIL import Image
sys.argv=sys.argv;from bake import load
os.makedirs('site/g',exist_ok=True);M=json.load(open('meta.json')) if os.path.exists('meta.json') else {}
for f in (sys.argv[1:] or [os.path.basename(x)[:-4] for x in glob.glob('g/*.bin')]):
    a=load(f);h=a[...,5]>0;z=a[...,3];z0,z1=float(z[h].min()),float(z[h].max());H,W=h.shape
    lz=np.log1p(np.clip(z-z0,0,None));e=np.where(h,lz/np.log1p(z1-z0),1);o=np.zeros((H,2*W,3),np.uint8)
    n=np.where(h[...,None],a[...,:3],0);o[:,:W]=np.clip(n*127.5+127.5,0,255)
    o[:,W:,0]=np.clip(e*255,0,255);o[:,W:,1]=np.clip(a[...,4]*a[...,6]*255,0,255)*h;o[:,W:,2]=a[...,5]*32
    Image.fromarray(o).save(f'site/g/{f}.webp',lossless=True,method=5);M[f]=[W,H,round(z0,2),round(z1,2)]
json.dump(M,open('meta.json','w'));print(sum(os.path.getsize(x) for x in glob.glob('site/g/*'))/1e6,len(M))
