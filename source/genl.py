L=open('/tmp/v5/c.cpp').read().split('\n')
b='\n'.join(L[76:80]).replace('  Cv ',' static Cv ')
def body(i):
    s=L[82+i].strip();return s
P=[body(i) for i in range(6)]
for i in range(6):P[i]=P[i].replace(f'V q=p-V(X({i}),0,0);','V q=p;')
# small movements per letter, f is the phase
P[0]=P[0].replace('V q=p;','V q=p;q.x-=.05f*sinf(q.y*3.0f-f);q.y-=.025f*sinf(q.x*3+f);')
P[1]=P[1].replace('V q=p;','V q=p;q.x-=(.075f*sinf(f)*(q.x>0?1.f:-1.f)+.05f*cosf(f))*ss(-.1f,.9f,q.y);').replace('V(0,0,1),.4)','V(.55f*cosf(f),.35f*sinf(f),1),.4)')
P[2]=P[2].replace('V r=q-V(k*.34f,.50,0);','V r=rz(q-V(k*.1f,.36,0),-k*.20f*(.5f-.5f*cosf(f)))-V(k*.24f,.14,0);')
P[3]=P[3].replace('V q=p;','V q=p;{F c=.5f-.5f*cosf(f);q.x*=1+.20f*c*ss(-.5f,.7f,q.y);q.y+=.03f*c;}').replace('V(-k*.2f,-.2,1)','V(.35f*cosf(f),-.2f+.25f*sinf(f),1)')
P[4]=P[4].replace('1.5708f-.12f)','1.5708f-.12f+.16f*sinf(f));r=rz(V(r.x,r.y,r.z),.12f*cosf(f))').replace('?3:6,R<.03f?0:','?3:6,R<.03f?0:(R<.13f&&fabsf(r.x*sinf(f)-r.z*cosf(f))<.018f&&r.x*cosf(f)+r.z*sinf(f)>0)?.25f:')
P[5]=P[5].replace('V q=p;','V q=p;q.x-=.05f*sinf(q.y*3.2f+f);q.y-=.02f*sinf(q.x*3-f);').replace('V(.2,-.1,1)','V(.2f+.4f*cosf(f),-.1f+.3f*sinf(f),1)')
sw=''.join(f'  if(L=={i}){P[i]}\n' for i in range(6))
open('/tmp/v5/l.cpp','w').write('''// the logo as six creatures: eight frames of fidgeting each, and two worms that uncurl and crawl
#include "e.h"
#include "p.h"
'''+b+'''
static Cam cam(int W){Cam K;K.W=W;K.H=340;K.fov=.1f*340/330;K.o=V(0,0,10);K.t=V();K.sc=.5;return K;}
static S letter(int L,V p,F f){F X=-2.93f+1.165f*L;F sd=p.y-(.045f*(p.x+X)+.02f);V o=p;p.x+=sd>0?-.055f:.055f;S s;V gp0(p.x+X,p.y,p.z);F nz=.035f*(rdg(gp0*4.2f)-.45f)+.012f*(rdg(gp0*11)-.4f);
'''+sw+'''  F gp=.016f-fabsf(sd);if(gp>-.2f&&gp>s.d)s.d=gp;return s;}
/* k: 0 is C, 1 is S. m: 0 curled into the letter, 1 flat on the ground */
static void worm(const char*n,int k,F m,F f){const Cv&A=k?Ss:Cc;vector<V>q;F e=m*m*(3-2*m);for(int i=0;i<13;i++){V b(1.45f-.245f*i,-.60f+.24f*max(0.f,sinf(i*.95f+f))*(i>1?1.f:.45f)+(i==0?.16f:i==1?.07f:0),.0);V a=A.p[i];V c=a*(1-e)+b*e;c.z+=.35f*sinf(m*3.1416f)*(1-i/12.f);q.push_back(c);}
 Cv W(q,A.r);V h0=q[0];F an=.75f*(1-e);F cut=1-ss(0,.3f,m);F X=k?2.895f:-2.93f;
 render(n,[=](V p){F sd=p.y-(.045f*(p.x+X)+.02f);p.x+=(sd>0?-.055f:.055f)*cut;S s;F nz=.035f*(rdg((p-h0)*4.2f)-.45f)+.012f*(rdg((p-h0)*11)-.4f);F t=0;F d=W(p,&t);if(d>.35f){s.u(d*.8f,1);s.d=min(s.d,max(len(p-h0)-.5f,.05f));}
  else if(!k){s.u((d-.014f*fabsf(sinf(t*95))-nz*.5f)*.8f,1);}else s.u((d-.016f*fabsf(sinf(t*85))-nz*.5f)*.8f,1);
  if(!k){V h=p-h0-V(.02,-.04,.01);if(len(h)<.7f){V r=rz(h,an);F hd=ell(r-V(.04,0,0),V(.22,.165,.19));F mo=ell(r-V(.17,-.02,.02),V(.2,.05,.24));hd=smax(hd,-mo,.02);s.u(hd-nz*.4f,mo<.02f?4:1,mo<.02f?.2:1);for(int i=0;i<4;i++){s.u(cap(r,V(.08f+.045f*i,.045,.15),V(.085f+.045f*i,-.035,.16),.018,.003),2);s.u(cap(r,V(.10f+.045f*i,-.07,.14),V(.10f+.045f*i,-.005,.15),.016,.003),2);}eye(s,r-V(.02,.09,.15),.055,V(.3,0,1),.4,1);}}
  else{eye(s,p-h0-V(.02,.01,.07),.125,V(.5,-.1,1),.4,1);if(d<.5f)for(int j=2;j<12;j++){V b=nrm(cross(W.p[j+1>12?12:j+1]-W.p[j-1],V(0,0,1)));s.u(cap(p,W.p[j]+b*(W.r[j]*.8f),W.p[j]+b*(W.r[j]+.10f),.035,.004),5);}}
  if(cut>0){F gp=.016f*cut-fabsf(sd);if(gp>-.2f&&gp>s.d)s.d=gp;}return s;},cam(680));}
int main(){char n[32];for(int L=0;L<6;L++)for(int i=0;i<8;i++){sprintf(n,"l%d-%d",L,i);F f=i*.7854f;render(n,[=](V p){return letter(L,p,f);},cam(264));}
 for(int k=0;k<2;k++){for(int i=1;i<7;i++){sprintf(n,"w%d-u%d",k,i);worm(n,k,i/7.f,0);}for(int i=0;i<8;i++){sprintf(n,"w%d-c%d",k,i);worm(n,k,1,i*.7854f);}}puts("");}
''')
