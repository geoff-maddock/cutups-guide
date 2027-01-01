 if(want("hero")){Cam K;K.W=800;K.H=500;K.fov=.36;K.o=V(0,.25,7);K.t=V(0,.02,0);K.far_=30;K.sc=.7;K.gs=.8f;
  Hand R(V(-.62,-.40,1.12),V(-.1,-.2,1),V(0,1,0),.46,.45,.5);
  vector<Cv>hc;vector<V>hd;F xs[9]={-2.35,-1.75,-1.15,-.52,.12,.72,1.3,1.9,2.45};vector<Hand>ch;for(int i=0;i<9;i++)hd.push_back(V(xs[i],-1.27f+.14f*h3(i,4,4),2.7f+.3f*(i%2)));
  for(int i=0;i<9;i+=1)if(i!=4){F sg=i%2?1:-1;V a=hd[i]+V(sg*.26f,-.4,.0),b=hd[i]+V(sg*(.34f+.1f*h3(i,1,1)),.24f+.2f*h3(i,2,7),-.15);hc.push_back(Cv(a,a+V(sg*.1f,.2,0),b-V(-sg*.03f,.2,0),b,.075,.05,6));ch.push_back(Hand(b,V(sg*.1f,1,-.1),V(0,0,-1),.30,.15,.6,4,.9));}
  vector<Cv>hn;for(int k=-1;k<=1;k+=2){hn.push_back(Cv(V(k*.23f,1.0,.25),V(k*.66f,1.0,.25),V(k*.86f,1.28,.3),V(k*.58f,1.70,.42),.115,.01,12));}
  vector<Cv>tt;for(int i=0;i<9;i++){F a=(i-4)*.30f;V o(sinf(a)*.44f,-.02f,cosf(a)*.34f+.25f);tt.push_back(Cv(o,o+V(0,-.15,.03),o+V(.02,-.3,.03),o+V(.05f*(h3(i,2,2)-.5f),-.44f-.1f*h3(i,1,1),.02),.07,.03,4));}
  render("hero",[=](V p){S s;V q=ax(p);
   F W=2.75f;F cz=floorf((p.z+20)/1.25f),lz=p.z+20-(cz+.5f)*1.25f;F cy=floorf((p.y+1.35f)/1.3f),ly=p.y+1.35f-(cy+.5f)*1.3f;F off=.16f*(h3((int)cz,(int)cy,p.x>0)-.5f);V w(q.x-W-.6f+off,ly,lz);F b=box(w,V(.6,.62,.59),.04);F r1=sqrtf((ly+.16f)*(ly+.16f)+lz*lz),r2=sqrtf((ly-.38f)*(ly-.38f)+lz*lz);F al=.62f;
   if(w.x<-.2f&&b<.4f){F cn=.17f*(1-ss(.10,.36,r1));F dc=.11f*sqrtf(max(0.f,1-(r1/.13f)*(r1/.13f)));b+=cn-dc;b-=.03f*(1-cl(fabsf(r1-.41f)/.035f));b+=.07f*(1-ss(.10,.15,r2));b-=.02f*(1-cl(fabsf(r2-.17f)/.02f));for(int i=0;i<4;i++){F by=(i&1?.55f:-.55f),bz=(i&2?.52f:-.52f);F rr=sqrtf((ly-by)*(ly-by)+(lz-bz)*(lz-bz));b-=.025f*(1-cl(rr/.05f));}
    al=r1<.13f?1.f:r1<.37f?.34f+.10f*sinf(r1*70):r1<.45f?1.f:r2<.14f?.2f:r2<.2f?.95f:.62f;}
   s.u((b-.010f*rdg(p*4))*.75f,1,al);F row=floorf((p.z+20)/.55f);F tx=fmodf(p.x+20+(fmodf(row,2)<1?.35f:0),.7f),tz=fmodf(p.z+20,.55f);F gr=min(min(tx,.7f-tx),min(tz,.55f-tz));s.u((p.y+1.35f+.04f*(1-cl(gr/.035f))-.07f*fbm(p*2.2f))*.8f,1,.5f+.3f*h3((int)floorf((p.x+20+(fmodf(row,2)<1?.35f:0))/.7f),(int)row,3));
   F z=p.z+13;F ar=max(fabsf(z)-.3f,-(min(max(fabsf(p.x)-1.75f,p.y-2.6f),sqrtf(p.x*p.x+(p.y-2.6f)*(p.y-2.6f))-1.75f)));s.u(ar,1,.8);s.u(p.z+16,3,.8);
   // hanging lanterns and chains
   for(int k=0;k<2;k++){F zz=k?-4.2f:-.7f,yy=k?1.75f:1.62f,xx=k?1.55f:1.95f;V l=V(q.x,p.y,p.z)-V(xx,yy,zz);F bd=len(V(l.x,0,l.z))-.3f;if(bd>.4f)s.u(bd,6);else{s.u(cyl(l-V(0,-.19,0),.13,.03,.01),6);s.u(cyl(l-V(0,.16,0),.12,.025,.01),6);s.u(cap(l,V(0,.17,0),V(0,.30,0),.09,.02),6);for(int i=0;i<4;i++){F a=i*1.571f+.5f;s.u(cap(l,V(.11f*cosf(a),-.18,.11f*sinf(a)),V(.11f*cosf(a),.15,.11f*sinf(a)),.013,.013),6);}s.u(ell(l-V(0,-.04,0),V(.07,.13,.07)),3);
     if(l.y>.25f){F cy2=l.y/.17f;int ci=(int)floorf(cy2);V c(l.x,(cy2-ci-.5f)*.17f,l.z);if(ci&1)c=V(c.z,c.y,c.x);V e(c.x*1.5f,c.y*.62f,c.z);s.u((tor(e,.055,.016))*.6f,6,.9);}}}
   if(p.z>-2.5f){
   V a=p-V(0,-1.0,1.15);F br=box(a,V(1.28,.40,.46),.03);F rw=floorf((p.y+4)/.2f);F mx=min(fabsf(fmodf(p.y+4,.2f)),fabsf(fmodf(p.x+8+(fmodf(rw,2)<1?.2f:0),.4f)));s.u(br+.022f*(1-cl(mx/.025f))-.03f*rdg(p*5),6,.62);s.u(box(p-V(0,-.62,1.15),V(1.36,.045,.52),.02)-.012f*rdg(p*6),6,.9);
   // skull set in the altar, bones and skulls around it
   for(int k=0;k<5;k++){V c[5]={V(0,-1.0,1.66),V(-1.52,-1.17,1.45),V(-1.86,-1.19,1.15),V(1.56,-1.17,1.40),V(1.68,-.88,1.22)};F sc[5]={.42,.36,.33,.38,.33},yw[5]={0,.5,-.3,-.6,.2};V h=ry(p-c[k],yw[k]);F bd=len(h)-sc[k]*.75f;if(bd>.25f)s.u(bd,2);else{S g=skull(h*(1/sc[k]));s.u(g.d*sc[k],g.m,g.a);}}
   s.u(cap(p,V(-1.35,-1.30,1.75),V(-1.85,-1.28,1.95),.045,.05),2);s.u(cap(p,V(1.3,-1.30,1.8),V(1.95,-1.29,1.75),.045,.05),2);
   // candles
   for(int i=0;i<4;i++){V c[4]={V(-1.24,-.58,1.35),V(-1.18,-.58,1.0),V(1.22,-.58,1.38),V(1.27,-.58,1.02)};F h=(i==0?.24f:i==1?.15f:i==2?.19f:.28f);V l=p-c[i];F d=cyl(l-V(0,h/2,0),.055,h/2,.02);d=smin(d,cap(l,V(.05,h*.6f,.02),V(.055,h*.15f,.03),.018,.026),.03);s.u(d,2,1);s.u(ell(l-V(0,h+.085f,0),V(.032,.085,.032)),3);}
   deck(s,rx(p-V(-.66,-.50,1.15),.10),.38,6);deck(s,rx(p-V(.66,-.50,1.15),.10),.38,6);V m=rx(p-V(0,-.50,1.15),.10);s.u(box(m,V(.22,.09,.31),.02),5,.8);for(int i=0;i<6;i++)s.u(cyl(m-V(-.13f+.13f*(i%3),.11,-.2f+.14f*(i/3)),.026,.03,.01),2);s.u(box(m-V(.05,.11,.2),V(.03,.03,.045),.01),3);
   // knight: cloak, mail, cuirass
   V t(p.x,p.y,p.z-.25f);F ck=robe(t-V(0,0,-.25),-1.35,.58,1.15,.52,9,.13,.55,.8);s.u(ck-.02f*rdg(V(p.x*5,p.y*2,p.z*5)),5,.7);
   F wa=ell(t-V(0,-.10,0),V(.37,.42,.28));F ml=.016f*sinf(p.x*46+((int)floorf((p.y+5)*20)&1)*1.57f)*sinf(p.y*62.8f);s.u(wa-ml,6,.55);
   F ch=ell(t-V(0,.30,.02),V(.50,.34,.34));ch=smin(ch,ell(V(q.x,p.y,t.z)-V(.22,.34,.14),V(.25,.22,.22)),.06);ch=smax(ch,-(t.y+.02f+.16f*q.x),.03);F rim=fabsf(t.y+.01f+.16f*q.x);ch-=.022f*(1-cl(rim/.04f));ch-=.018f*(1-cl(fabsf(q.x)/.022f));s.u(ch,6,1);
   for(int i=0;i<4;i++)s.u(sph(V(q.x,p.y,t.z)-V(.12f+.09f*i,.03f-.016f*i,.335f-.030f*i*i*.6f),.018),2);
   {V h=(t-V(0,.30,.36))*(1/.20f);S g=skull(h);s.u(g.d*.20f,g.m,g.a);}
   F bt=max(fabsf(len(V(p.x,0,t.z*1.3f))-.37f)-.03f,fabsf(t.y+.14f)-.05f);s.u(bt*.7f,2,.6);for(auto&k:tt)s.u(k(p),5,.6);
   // pauldrons with rims, rivets and spikes
   V sh=V(q.x,p.y,p.z)-V(.66,.52,.25);for(int i=0;i<3;i++){V o=sh-V(.04f*i,-.115f*i,0);F d=ell(o,V(.31f-.02f*i,.20,.32f-.02f*i));d=max(d,-(o.y+.05f));d=max(d,-ell(o-V(0,-.02,0),V(.29f-.02f*i,.18,.30f-.02f*i)));d-=.016f*(1-cl(fabsf(o.y+.04f)/.022f));s.u(d*.85f,6,1.f-.10f*i);}
   for(int i=0;i<3;i++)s.u(Cv(V(.56f+.14f*i,.66f-.03f*i,.25),V(.60f+.18f*i,.76f-.03f*i,.25),V(.66f+.24f*i,.86f-.05f*i,.24),V(.64f+.30f*i,1.02f-.08f*i,.22),.055,.005,5)(V(q.x,p.y,p.z)),2);
   F ma=.010f*sinf(p.y*58)*sinf(p.x*58);F ua=min(cap(p,V(-.76,.36,.30),V(-.96,-.12,.58),.14,.11),cap(p,V(.76,.36,.30),V(1.22,.10,.45),.14,.11));s.u(ua-ma,6,.55);
   for(int k=0;k<2;k++){V e=k?V(1.24,.09,.46):V(-.97,-.14,.60),h=k?V(1.12,.50,.62):V(-.66,-.38,1.05);F tt2;V pa=p-e,ba=h-e;tt2=cl(dot(pa,ba)/dot(ba,ba));F d=len(pa-ba*tt2)-mix(.13f,.088f,tt2);d-=.022f*ss(.82,1.0,tt2);d-=.012f*(1-cl(fabsf(fmodf(tt2*3,1.f)-.5f)/.10f));s.u(d,6,1);s.u(sph(p-e,.145)-.01f*sinf(p.y*60),6,.85);V dd=nrm(e-h);s.u(cap(p,e+dd*.1f,e+dd*.30f,.06,.005),2);}
   s.u(R(p),2);
   // fist closed round the scissors
   V c=p-V(1.085,.70,.71);F fi=ell(c-V(0,-.02,-.07),V(.12,.14,.08));for(int i=0;i<4;i++)fi=smin(fi,cap(c,V(-.095,.085f-.058f*i,.02),V(.095,.085f-.058f*i,.045),.034,.031),.012);fi=smin(fi,cap(c,V(-.10,.05,.03),V(-.01,.12,.075),.036,.028),.01);s.u(fi,2);sciss(s,rz(p-V(1.06,1.00,.68),.06),.98,.085,2,5);
   // helm
   V h=t-V(0,.94,.05);V u=ax(h);F he=ell(h,V(.30,.40,.33));he=smin(he,ell(h-V(0,-.14,.07),V(.27,.27,.30)),.06);he=smin(he,cap(h,V(0,-.33,.16),V(0,-.20,.36),.10,.03),.08);he=min(he,cap(h,V(0,.40,-.08),V(0,-.05,.355),.034,.03));F bn=fabsf(h.y-.10f-.10f*u.x);he-=.020f*(1-cl(bn/.030f))*(h.z>0);F sl=box(rz(u-V(.13,.02,.3),.18f),V(.10,.030,.2),.01);he=max(he,-sl);F vt=fmodf(u.x+.005f,.052f)-.026f;if(h.y<-.09f&&h.y>-.28f&&h.z>0&&u.x<.19f)he+=.035f*(1-cl(fabsf(vt)/.012f));he+=.010f*(1-cl(fabsf(h.y+.06f)/.008f))*(h.z>0);s.u(he*.9f,6,1);
   for(int i=0;i<4;i++)s.u(sph(u-V(.06f+.065f*i,.135f+.008f*i,.335f-.022f*i*(i+1)*.5f),.016),2);s.u(ell(h,V(.24,.3,.25)),3,h.y>-.05f&&h.y<.09f?1:0);phones(s,h-V(0,.06,0),.37,.18,5);for(auto&k:hn){F tt3=0;F d=k(p,&tt3);s.u(d+.014f*sinf(tt3*75),2);}
   F cr=robe(t-V(0,.58,.02),-.08,.13,.36,.30,11,.10,.9,1);s.u(cr,5,.85);}
   if(p.y<.2f&&p.z>1.8f){for(int i=0;i<9;i++){V h=p-hd[i];F bd=len(h-V(0,-.1,0))-.62f;if(bd>.3f){s.u(bd,1,.45);continue;}F d=ell(h,V(.21,.25,.22));V k=ax(h);if(i%3==0)d=smin(d,cap(k,V(.16,.05,0),V(.42,.22,.0),.07,.01),.04);if(i%3==1)d=min(d,cap(k,V(.10,.18,0),V(.20,.44,.02),.045,.006));if(i%3==2)for(int j=0;j<5;j++)d=min(d,cap(h,V((j-2)*.07f,.2,0),V((j-2)*.13f,.40f-.02f*abs(j-2),0),.03,.005));d=smin(d,cap(h,V(0,-.2,0),V(0,-.6,0),.18,.36),.1);s.u(d-.03f*rdg(p*7),1,.45);}for(size_t i=0;i<hc.size();i++){s.u(hc[i](p),1,.5);s.u(ch[i](p),1,.5);}}
   return s;},K);}
