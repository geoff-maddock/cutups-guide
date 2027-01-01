// bone dice (six tumbling frames) and candles for the games
#include "e.h"
#include "p.h"
static Cam flat(int W,int H){Cam K;K.W=W;K.H=H;K.o=V(0,0,40);K.t=V();K.fov=H/200.f/40.f;K.far_=60;K.sc=.6;K.gs=2;K.gr=.7;return K;}
static F die(V p,F k,int&m){p=p*(1/k);F d=box(p,V(.5,.5,.5),.13);d=max(d,len(p)-.76f);m=2;
 auto pip=[&](F u,F v,F w,F r){F q=sqrtf(u*u+v*v+(w-.56f)*(w-.56f))-r;if(-q>d-.0f){d=max(d,-q);if(q<.02f)m=4;}};
 V q=p;auto face=[&](F a,F b,F c,int n){if(c<.2f)return;F o=.235f;if(n==1){pip(a,b,c,.19);return;}if(n&1)pip(a,b,c,.115);if(n>=2){pip(a-o,b-o,c,.115);pip(a+o,b+o,c,.115);}if(n>=4){pip(a+o,b-o,c,.115);pip(a-o,b+o,c,.115);}if(n==6){pip(a-o,b,c,.115);pip(a+o,b,c,.115);}};
 face(q.x,q.y,q.z,1);face(q.x,q.y,-q.z,6);face(q.y,q.z,q.x,2);face(q.y,q.z,-q.x,5);face(q.x,q.z,q.y,3);face(q.x,q.z,-q.y,4);return d*k;}
int main(){F R[6][3]={{.42,.5,0},{1.2,.9,.5},{2.3,.4,1.0},{3.5,1.5,.3},{4.4,2.4,.9},{5.6,-.5,.45}};
 Cam K=flat(576,96);render("die",[=](V p){S s;int i=(int)cl(floorf((p.x+2.88f)/.96f),0,5);V q=p-V(-2.4f+i*.96f,0,0);q=rz(ry(rx(q,R[i][0]),R[i][1]),R[i][2]);int m;F d=die(q,.60,m);s.u(d*.8f,m);if(m==2&&i==0){}return s;},K);
 Cam C=flat(80,64);render("candle",[=](V p){S s;for(int k=0;k<2;k++){V q=p-V(k?.20f:-.20f,-.10f,0);F h=.16f;s.u(smin(cyl(q,.075f,h,.02f),cap(q,V(.05,h,.03),V(.065,-.02,.04),.03,.022),.03),2);s.u(cyl(q-V(0,-h-.01f,0),.13,.022,.01),6);s.u(cap(q,V(0,h,0),V(.01,h+.05f,0),.01,.01),4);if(!k){F t=cl((q.y-h-.04f)/.17f);s.u(len(V(q.x-.012f*sinf(t*6),(q.y-h-.10f)*.5f,q.z))-.045f*(1-t*.7f),3);}}return s;},C);
 puts("");}
