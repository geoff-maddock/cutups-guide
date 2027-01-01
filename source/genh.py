L=open('/tmp/v5/c.cpp').read().split('\n')
i=[k for k,l in enumerate(L) if 'want("hero")' in l][0]
head=L[i+0:i+7]; # camera .. render line
j=next(k for k in range(i,len(L)) if '// knight: cloak' in L[k]);e=next(k for k in range(j,len(L)) if 'F cr=robe(t-V(0,.58,.02)' in L[k])
r=next(k for k in range(i,len(L)) if 'render("hero"' in L[k]);z=next(k for k in range(e,len(L)) if 'return s;},K);}' in L[k])
setup='\n'.join(L[i:r]).replace('if(want("hero")){','')
knight='\n'.join(L[j:e+1]);assert knight.rstrip().endswith('}');knight=knight.rstrip()[:-1]
env='\n'.join(L[r:j])+'\n  }\n'+'\n'.join(L[e+1:z])+'\n   return s;},K);\n'
lant=next(l for l in L if l.startswith('static void lant('))
open('/tmp/v5/h.cpp','w').write('''// the hall without its DJ, and six DJs who take turns in it
#include "e.h"
#include "p.h"
'''+lant+'''
static F arm(V p,V a,V b,V c,F r0,F r1,F r2){return smin(cap(p,a,b,r0,r1),cap(p,b,c,r1,r2),.05);}
int main(int ac,char**av){auto want=[&](string n){if(ac<2)return true;for(int i=1;i<ac;i++)if(n==av[i])return true;return false;};
'''+setup+'''
 if(want("hero"))'''+env+'''
 if(want("h0"))render("h0",[=](V p){S s;V q=ax(p);
'''+knight+'''   return s;},K);
 // 1. the many-eyed thing: one great eye, a mouth full of teeth, stalks and tentacles
 if(want("h1")){vector<Cv>st,ar;vector<V>ep;for(int i=0;i<8;i++){F a=(i-3.5f)*.36f;V o(sinf(a)*.55f,.50f+cosf(a)*.38f,.15f),d(sinf(a),cosf(a),0);F l=.42f+.22f*h3(i,2,5);V e=o+d*l+V(.10f*(h3(i,7,1)-.5f),.08f*(i%2),.16f);st.push_back(Cv(o,o+d*(l*.4f)+V(.1f*(i%2?1:-1),0,0),e-d*.14f-V(.08f*(i%2?1:-1),0,0),e,.085,.045,8));ep.push_back(e);}
  ar.push_back(Cv(V(-.55,.25,.3),V(-1.25,.35,.5),V(-1.30,-.55,1.0),V(-.66,-.36,1.15),.17,.05,16));ar.push_back(Cv(V(.55,.20,.3),V(1.15,.20,.6),V(1.25,-.55,1.1),V(.62,-.36,1.15),.17,.05,16));ar.push_back(Cv(V(.55,.45,.1),V(1.35,.25,.2),V(1.45,.95,.4),V(1.10,1.28,.5),.15,.045,16));ar.push_back(Cv(V(-.5,.5,.0),V(-1.3,.6,.1),V(-1.0,1.3,.2),V(-1.42,1.22,.3),.13,.02,16));ar.push_back(Cv(V(-.2,-.2,.5),V(-.5,-.6,.9),V(-.1,-.55,1.5),V(-.32,-.34,1.6),.12,.03,12));
  render("h1",[=](V p){S s;V q=ax(p);V c=p-V(0,.34,.15);F b=ell(c,V(.74,.62,.52));b=smin(b,ell(p-V(0,-.35,.1),V(.52,.45,.42)),.2);F k=ns(p*7+V(3,1,2));b-=.05f*ss(.62,.86,k)+.03f*rdg(p*5);V ec=c-V(0,.14,.42);F br=min(tor(ec+V(.17,-.07,-.06),.175,.06),min(tor(ec-V(.17,.09,.04),.16,.06),tor(ec-V(0,-.20,.06),.13,.05)));b=smin(b,br,.05);F mo=ell(p-V(0,-.10,.60),V(.46,.15+.05f*cosf(p.x*5),.34));bool in=mo<.012f;b=smax(b,-mo,.03);s.u(b*.8f,in?4:1,in?.15f:1);
   V e3[3]={ec+V(.17,-.07,-.01),ec-V(.17,.09,-.01),ec-V(0,-.20,.02)};F r3[3]={.165,.150,.120};for(int i=0;i<3;i++)eye(s,e3[i],r3[i],V(.1f-.1f*i,-.12,1),i==1?.46f:.5f,i!=1);for(int i=-6;i<=6;i++){F x=i*.066f;F y=.15f*sqrtf(max(0.f,1-(x/.47f)*(x/.47f)));F zz=.15f+.50f*sqrtf(max(.1f,1-(x/.74f)*(x/.74f)));s.u(cap(p,V(x,-.09f+y,zz),V(x*.95f,-.13f+y-.09f-.07f*h3(i+9,1,1),zz+.05f),.028,.004),2);s.u(cap(p,V(x+.03f,-.11f-y,zz-.03f),V(x+.03f,-.08f-y+.07f+.07f*h3(i+9,3,1),zz+.03f),.028,.004),2);}
   for(size_t i=0;i<st.size();i++){F t=0;F d=st[i](p,&t);s.u(d-.010f*sinf(t*60),1);V e=p-ep[i];s.u(sph(e+V(0,0,.03),.105),1);eye(s,e-V(0,0,.03),.092,V((i-3.5f)*.14f,-.25,1),.44,i%3==0);}
   for(size_t i=0;i<ar.size();i++){F t=0;F d=ar[i](p,&t);s.u(d-.012f*fabsf(sinf(t*50)),1);}
   {V r=rx(p-V(1.10,1.36,.58),1.25f);disc(s,rz(r,.25),.36,6,5);}phones(s,p-V(0,.50,.10),.74,.24,5);return s;},K);}
 // 2. the plague crow: beaked mask, wide hat, feathers, lantern
 if(want("h2")){vector<Cv>fe;for(int r=0;r<3;r++)for(int i=0;i<15;i++){F a=-1.9f+i*.27f+(r%2)*.13f;V o(sinf(a)*(.50f+.10f*r),.62f-.20f*r,cosf(a)*(.30f+.06f*r)+.20f);V d=nrm(V(sinf(a)*.75f,-.75f,cosf(a)*.45f));fe.push_back(Cv(o,o+d*.14f+V(0,.03,0),o+d*.28f,o+d*(.38f+.12f*h3(i,r,4)),.07,.008,5));}
  Hand A(V(-.68,-.36,1.08),V(.2,-.25,1),V(0,1,0),.44,.6,.7,3,.8f),B(V(1.05,.78,.66),V(.05,1,.2),V(0,0,1),.36,.8,.5,3,.8f);Cv bk(V(0,.90,.45),V(0,.95,.75),V(0,.86,1.02),V(0,.56,1.20),.17,.012,14);
  render("h2",[=](V p){S s;V q=ax(p);V t=p-V(0,0,.1);F b=robe(t,-1.35,.66,1.0,.40,11,.13,.6,.8);b=smin(b,arm(p,V(-.45,.42,.25),V(-.98,-.10,.5),V(-.72,-.30,1.0),.2,.17,.15),.06);b=smin(b,arm(p,V(.45,.42,.25),V(1.16,.15,.45),V(1.06,.66,.62),.2,.16,.15),.06);b-=.03f*rdg(V(p.x*6,p.y*2,p.z*6));s.u(b*.85f,5,.75);for(auto&f:fe){F bd=len(p-f.c)-f.R;if(bd<.3f){F tt=0;F d=f(p,&tt);s.u(d,6,.35f+.5f*tt);}}
   s.u(A(p),2);s.u(B(p),2);V h=ry(p-V(0,0,.2),-.62f);V g=ax(h);F hd=ell(h-V(0,.92,.15),V(.30,.36,.33));F tt=0;F bd=bk(V(h.x,h.y,h.z),&tt);hd=smin(hd,bd,.09);hd+=.014f*(1-cl(fabsf(h.x)/.012f))*(h.z>.3f);F se=fmodf(h.y*14+40,1.f);if(fabsf(g.x-.14f)<.05f&&h.z>.3f&&se<.35f)hd-=.008f;s.u(hd*.9f-.008f*rdg(p*9),2,1);V ec=g-V(.175,.99,.40);s.u(tor(ec,.095,.032),6);eye(s,ec,.085,V(0,0,1),.15);for(int i=0;i<2;i++)s.u(ell(g-V(.05,.86f-.05f*i,.78f+.1f*i),V(.02,.014,.04)),4,0);
   V ht=rz(h-V(0,1.19,.10),.07f);F R=sqrtf(ht.x*ht.x+ht.z*ht.z);F brm=max(R-.62f,fabsf(ht.y-.10f*R*R+.03f*sinf(ht.x*6))-.025f);s.u(brm*.7f,6,.7);F cn=max(R-mix(.33f,.20f,cl(ht.y/.42f)),max(-ht.y,ht.y-.42f));s.u(cn*.8f-.015f*rdg(p*6),6,.6);s.u(max(fabsf(R-.325f)-.02f,fabsf(ht.y-.07f)-.05f)*.8f,5,1);s.u(box(ht-V(0,.07,.33),V(.06,.055,.02),.01),2);
   phones(s,h-V(0,.94,.12),.36,.17,5);V l=p-V(1.10,.60,.95);if(len(l)<1.f)lant(s,(p-V(1.10,1.34,.74))*(1/1.25f),1);return s;},K);}
 // 3. the lich: crown, bare ribs, a burning record
 if(want("h3")){Hand A(V(-.66,-.38,1.06),V(-.05,-.2,1),V(0,1,0),.46,.5,.6,4,.75f),B(V(1.00,.72,.66),V(.1,1,.15),V(0,0,-1),.42,.45,.7,4,.75f);vector<Cv>rb;for(int i=0;i<6;i++){F w=.34f-.012f*i*i*.6f+.03f*i*(i<3);F y=.42f-.115f*i;rb.push_back(Cv(V(.02,y+.05f,.02),V(w*1.25f,y+.06f,.02),V(w*1.15f,y-.05f,.42),V(.05,y-.07f,.42),.038,.026,9));}vector<Cv>fl;for(int i=0;i<11;i++){F a=i*.571f;V o(cosf(a)*.34f,sinf(a)*.34f,0);V d=nrm(o);fl.push_back(Cv(o,o+d*.08f+V(.05,.06,0),o+d*.12f+V(-.05,.14,0),o+d*.15f+V(.02f,.20f+.16f*h3(i,2,2),0),.07,.006,6));}
  render("h3",[=](V p){S s;V q=ax(p);V t=p-V(0,0,.05);F b=robe(t,-1.35,.62,1.05,.55,9,.13,.6,.8);b=max(b,-max(max(q.x-.34f-.05f*sinf(p.y*9),-t.z-.0f),-p.y-.75f));b-=.03f*rdg(V(p.x*5,p.y*2,p.z*5));s.u(b*.8f,5,.8);F fu=Cv(V(0,.60,-.1),V(.4,.66,.0),V(.62,.50,.2),V(.70,.30,.40),.2,.13,8)(q);V fp=p*V(13,5,13);s.u((fu-.07f*rdg(fp))*.7f,2,.55);
   for(auto&r:rb)s.u(r(q),2);s.u(cap(p,V(0,.50,-.02),V(0,-.7,-.05),.06,.06)-.02f*fabsf(sinf(p.y*26)),2,.8);s.u(cap(p,V(0,.46,.40),V(0,.02,.44),.045,.03),2);s.u(sph(p-V(0,.12,.18),.14)-.02f*rdg(p*8),3,.55f+.4f*ns(p*9));
   for(int k=0;k<2;k++){V a=k?V(.62,.42,.25):V(-.62,.42,.25),e=k?V(1.14,.08,.45):V(-.98,-.12,.55),w=k?V(1.00,.66,.64):V(-.68,-.36,1.0);s.u(cap(p,a,e,.062,.045),2);s.u(sph(p-e,.085),2);V sd(.03,0,.03);s.u(cap(p,e+sd,w+sd,.034,.034),2);s.u(cap(p,e-sd,w-sd,.034,.034),2);s.u(ell(p-a,V(.15,.13,.15)),6,.9);}
   s.u(A(p),2);s.u(B(p),2);V h=(p-V(0,.98,.20))*(1/.80f);S g=skull(h);s.u(g.d*.80f,g.m,g.a);for(int k=-1;k<=1;k+=2)s.u(sph(p-V(k*.124f,.976,.47),.050),3);
   V c=p-V(0,1.26,.16);V cs(c.x,c.y,c.z*.95f);F R=sqrtf(cs.x*cs.x+cs.z*cs.z);s.u(max(fabsf(R-.335f)-.025f,fabsf(c.y)-.07f)*.8f,6,1);F a=atan2f(cs.x,cs.z);F st=.5712f;F k=roundf(a/st);F bb=a-k*st;V l(bb*R,c.y,R-.335f);F hh=((int)fabsf(k)%2)?.24f:.42f;s.u(cap(l,V(0,.03,0),V(0,hh,.03),.065,.008)*.8f,6,1);s.u(sph(l-V(0,0,.03),.035),3);
   phones(s,p-V(0,.98,.14),.38,.17,5);V r=p-V(1.06,1.34,.72);{V d=rx(rz(r,.1),1.35f);disc(s,d,.34,6,3);for(auto&f:fl)s.u(f(r-V(0,0,-.05)),3,.5f+.5f*ns(p*8));}return s;},K);}
 // 4. the two-headed brute with a third arm
 if(want("h4")){Mon a;a.h=V(.42,.40,.40);a.mw=.28;a.mo=.13;a.my=-.18;a.jaw=.05;a.tl=.11;a.en=2;a.er=.085;a.hn=2;a.hl=.5;a.ear=1;a.spots=1;a.seed=3;a.bump=.035;Mon b=a;b.en=1;b.er=.16;b.hn=1;b.hl=.55;b.ear=3;b.seed=8;b.tongue=1;b.mw=.22;MonB MA(a),MB(b);Hand A(V(-.74,-.34,1.06),V(.05,-.2,1),V(0,1,0),.60,.5,.5,4,1.35f),B(V(.72,-.34,1.06),V(-.05,-.2,1),V(0,1,0),.60,.5,.5,4,1.35f);
  render("h4",[=](V p){S s;V q=ax(p);F b=ell(p-V(0,.12,.15),V(.78,.56,.46));b=smin(b,ell(p-V(0,-.45,.15),V(.72,.5,.48)),.18);b=smin(b,ell(q-V(.30,.26,.42),V(.28,.20,.16)),.08);b=smin(b,ell(q-V(.72,.42,.15),V(.30,.27,.28)),.1);b=smin(b,arm(p,V(-.80,.38,.2),V(-1.22,-.10,.5),V(-.84,-.34,1.0),.24,.20,.17),.09);b=smin(b,arm(p,V(.80,.38,.2),V(1.25,-.16,.55),V(.84,-.34,1.0),.24,.20,.17),.09);b=smin(b,arm(p,V(.62,.50,-.05),V(1.32,.62,.1),V(1.34,1.10,.50),.19,.15,.13),.09);b-=.035f*rdg(p*5)+.05f*ss(.66,.86,ns(p*7));F sc=fabsf(p.x+.35f*(p.y-.05f)+.03f*sinf(p.y*17));if(p.z>.3f&&p.y<.18f&&p.y>-.62f)b+=.03f*(1-cl(sc/.02f));s.u(b*.8f,1);
   if(p.z>.3f)for(int i=0;i<6;i++){F y=.12f-.12f*i,x=-.35f*(y-.05f);F zz=.15f+.47f*sqrtf(max(.1f,1-(y+.1f)*(y+.1f)*.9f));s.u(cap(p,V(x-.07f,y-.02f,zz),V(x+.07f,y+.02f,zz),.014,.014),4,.3);}
   s.u(A(p),1);s.u(B(p),1);F st=max(fabsf(box(V(p.x,p.y,0)-V(0,.1,0),V(.9,.9,9)))*0+fabsf(.72f*p.x-.69f*(p.y-.12f))-.07f,fabsf(ell(p-V(0,.12,.15),V(.82,.60,.50)))-.03f);s.u(st*.7f,5,.8);{V r=p-V(0,.12,.64);s.u(tor(r,.10,.03),6);}
   {V h=rz(p-V(-.40,.96,.28),-.20f)*(1/.74f);F bd=len(h)-1.3f;if(bd>.2f)s.u(bd*.74f,1);else{S g=MA(h);s.u(g.d*.74f,g.m,g.a);phones(s,h*.74f,.345,.15,5);}}
   {V h=rz(p-V(.42,.90,.34),.24f)*(1/.66f);F bd=len(h)-1.3f;if(bd>.2f)s.u(bd*.66f,1);else{S g=MB(h);s.u(g.d*.66f,g.m,g.a);phones(s,h*.66f,.31,.14,6);}}
   {V c=p-V(1.34,1.16,.60);F fi=ell(c-V(0,-.02,-.07),V(.15,.16,.10));for(int i=0;i<4;i++)fi=smin(fi,cap(c,V(-.11,.10f-.065f*i,.02),V(.11,.10f-.065f*i,.045),.042,.038),.012);s.u(fi-.01f*rdg(p*9),1);V h=rz(p-V(1.34,1.16,.60),.35f);s.u(cap(h,V(0,-.28,0),V(0,.25,0),.035,.035),2,.8);V bl=h-V(-.14,.48,0);F w=box(bl,V(.24,.24,.03),.01);w=max(w,-(len(V(bl.x-.12f,bl.y-.12f,0))-.045f));w+=.03f*ss(.10,.24,-bl.x)*1.f;s.u(w*.8f-.008f*rdg(p*8),6,1);}
   return s;},K);}
 // 5. the mantis oracle: compound eyes, scythe arms, torn wings
 if(want("h5")){vector<Cv>an;for(int k=-1;k<=1;k+=2)an.push_back(Cv(V(k*.10f,1.28,.35),V(k*.25f,1.75,.45),V(k*.55f,1.85,.4),V(k*.82f,1.58,.5),.035,.008,12));Hand A(V(-.66,-.36,1.08),V(.1,-.25,1),V(0,1,0),.40,.7,.7,2,.9f),B(V(.66,-.36,1.08),V(-.1,-.25,1),V(0,1,0),.40,.7,.7,2,.9f);
  render("h5",[=](V p){S s;V q=ax(p);F ab=ell(p-V(0,-.45,.0),V(.44,.7,.36));ab-=.04f*fabsf(sinf(p.y*13));s.u(ab*.8f,2,.85);F th=ell(p-V(0,.26,.10),V(.36,.44,.30));th=smin(th,cap(p,V(0,.5,.12),V(0,.84,.24),.15,.10),.1);th+=.025f*(1-cl(fabsf(p.x)/.02f));th-=.022f*rdg(p*6);s.u(th*.85f,1);for(int i=0;i<5;i++)s.u(cap(q,V(.24f+.02f*i,.52f-.13f*i,.20),V(.44f+.02f*i,.60f-.13f*i,.24),.04,.005),2);
   {V w=q-V(.95,.52,-.42);w=rz(w,-.62f);F d=max(ell(w,V(.34,1.05,.9)),fabsf(w.z)-.018f);F ve=fabsf(sinf(atan2f(w.x,w.y+1.1f)*26));d-=.02f*(1-cl(ve/.22f));d=max(d,-(len(V(w.x-.22f,w.y-.45f,0))-.11f));d=max(d,-(len(V(w.x+.20f,w.y+.05f,0))-.07f));s.u(d*.6f,6,.45f+.5f*(1-cl(ve/.25f)));}
   V h=p-V(0,1.02,.30);V u=ax(h);F hd=smin(ell(h-V(0,.06,0),V(.30,.22,.24)),cap(h,V(0,0,.05),V(0,-.30,.16),.17,.07),.08);s.u(hd-.014f*rdg(p*8),1);{V e=rz(u-V(.30,.13,.08),-.45f);F d=ell(e,V(.20,.27,.20));V n=nrm(V(e.x/.2f,e.y/.27f,e.z/.2f));F ce=sinf(atan2f(n.x,n.z)*22)*sinf(n.y*22);s.u(d-.012f*ce,5,.55f+.45f*(ce>0));s.u(sph(u-V(.33,.18,.27),.030),3);}for(int i=-1;i<=1;i++)s.u(sph(h-V(i*.07f,.19f+(i==0?.05f:0),.20),.030),3);
   s.u(Cv(V(.05,-.28,.20),V(.20,-.30,.30),V(.20,-.46,.34),V(.03,-.50,.36),.045,.008,8)(u),2);s.u(Cv(V(.03,-.22,.24),V(.10,-.24,.34),V(.10,-.34,.38),V(.02,-.36,.38),.03,.006,6)(u),2);for(auto&a:an){F t=0;F d=a(p,&t);s.u(d-.008f*fabsf(sinf(t*55)),1,.8);}
   // arms on the decks, and two raised scythes
   {F d=arm(q,V(.30,.14,.2),V(.92,-.18,.55),V(.68,-.34,1.05),.085,.07,.055);s.u(d,1);s.u(sph(q-V(.92,-.18,.55),.095),1);for(int i=0;i<4;i++){F t=i/4.f;V a=V(.30,.14,.2)+V(.62,-.32,.35)*t;s.u(cap(q,a,a+V(.03,.15,0),.03,.004),2);}}s.u(A(p),2);s.u(B(p),2);
   {V a(.30,.44,.15),b(1.02,.30,.40),c(1.22,1.06,.55);s.u(smin(cap(q,a,b,.10,.085),cap(q,b,c,.10,.075),.05),1);for(int i=0;i<6;i++){V m=b+(c-b)*(.12f+.14f*i);s.u(cap(q,m,m+V(-.15,.05,.02),.032,.004),2);}F t=0;Cv bl(c,c+V(-.05,.42,.05),c+V(-.42,.52,.1),c+V(-.72,.12,.15),.085,.006,12);F d=bl(q,&t);s.u(d,2);for(int i=3;i<10;i++){V m=bl.p[i];s.u(cap(q,m,m+V(-.01,-.13,.02),.024,.004),2);}}
   phones(s,h-V(0,.10,-.05),.40,.17,6);return s;},K);}
 puts("");}
''')
