#include <cmath>
#include <cstdio>
#include <vector>
#include <thread>
#include <functional>
#include <algorithm>
#include <string>
#include <cstring>
#include <map>
#include <atomic>
using namespace std;typedef float F;
struct V{F x,y,z;V(F a=0,F b=0,F c=0):x(a),y(b),z(c){}};
inline V operator+(V a,V b){return{a.x+b.x,a.y+b.y,a.z+b.z};}inline V operator-(V a,V b){return{a.x-b.x,a.y-b.y,a.z-b.z};}inline V operator*(V a,F s){return{a.x*s,a.y*s,a.z*s};}inline V operator*(V a,V b){return{a.x*b.x,a.y*b.y,a.z*b.z};}
inline F dot(V a,V b){return a.x*b.x+a.y*b.y+a.z*b.z;}inline F len(V a){return sqrtf(dot(a,a));}inline V nrm(V a){return a*(1/max(1e-9f,len(a)));}inline V cross(V a,V b){return{a.y*b.z-a.z*b.y,a.z*b.x-a.x*b.z,a.x*b.y-a.y*b.x};}
inline F cl(F x,F a=0,F b=1){return x<a?a:x>b?b:x;}inline F mix(F a,F b,F t){return a+(b-a)*t;}inline F ss(F a,F b,F x){x=cl((x-a)/(b-a));return x*x*(3-2*x);}
inline F smin(F a,F b,F k){F h=cl(.5f+.5f*(b-a)/k);return mix(b,a,h)-k*h*(1-h);}inline F smax(F a,F b,F k){return -smin(-a,-b,k);}
inline V rx(V p,F a){F c=cosf(a),s=sinf(a);return{p.x,c*p.y-s*p.z,s*p.y+c*p.z};}inline V ry(V p,F a){F c=cosf(a),s=sinf(a);return{c*p.x+s*p.z,p.y,-s*p.x+c*p.z};}inline V rz(V p,F a){F c=cosf(a),s=sinf(a);return{c*p.x-s*p.y,s*p.x+c*p.y,p.z};}
inline V ax(V p){return{fabsf(p.x),p.y,p.z};}
inline F h3(int x,int y,int z){unsigned n=x*374761393u+y*668265263u+z*2147483647u*3u+z*1274126177u;n=(n^(n>>13))*1274126177u;n^=n>>16;return (n&0xffffff)/16777215.f;}
inline F ns(V p){int X=floorf(p.x),Y=floorf(p.y),Z=floorf(p.z);F x=p.x-X,y=p.y-Y,z=p.z-Z;x=x*x*(3-2*x);y=y*y*(3-2*y);z=z*z*(3-2*z);
 auto g=[&](int a,int b,int c){return h3(X+a,Y+b,Z+c);};return mix(mix(mix(g(0,0,0),g(1,0,0),x),mix(g(0,1,0),g(1,1,0),x),y),mix(mix(g(0,0,1),g(1,0,1),x),mix(g(0,1,1),g(1,1,1),x),y),z);}
inline F fbm(V p,int o=4){F a=.5,s=0;while(o--){s+=a*ns(p);p=p*2.03f+V(1.7,9.2,3.1);a*=.5;}return s;}
inline F rdg(V p,int o=3){F a=.5,s=0;while(o--){s+=a*(1-fabsf(2*ns(p)-1));p=p*2.1f+V(3.7,1.2,5.1);a*=.5;}return s;}
inline F sph(V p,F r){return len(p)-r;}inline F ell(V p,V r){F k0=len({p.x/r.x,p.y/r.y,p.z/r.z}),k1=len({p.x/(r.x*r.x),p.y/(r.y*r.y),p.z/(r.z*r.z)});return k1<1e-6?-min(r.x,min(r.y,r.z)):k0*(k0-1)/k1;}
inline F box(V p,V b,F r=0){V q={fabsf(p.x)-b.x+r,fabsf(p.y)-b.y+r,fabsf(p.z)-b.z+r};return len({max(q.x,0.f),max(q.y,0.f),max(q.z,0.f)})+min(max(q.x,max(q.y,q.z)),0.f)-r;}
inline F cap(V p,V a,V b,F r,F s){V pa=p-a,ba=b-a;F t=cl(dot(pa,ba)/dot(ba,ba));return len(pa-ba*t)-mix(r,s,t);}
inline F tor(V p,F R,F r){F q=sqrtf(p.x*p.x+p.y*p.y)-R;return sqrtf(q*q+p.z*p.z)-r;} // in xy plane
inline F cyl(V p,F r,F h,F o=0){F a=sqrtf(p.x*p.x+p.z*p.z)-r+o,b=fabsf(p.y)-h+o;return min(max(a,b),0.f)+sqrtf(max(a,0.f)*max(a,0.f)+max(b,0.f)*max(b,0.f))-o;} // y axis
struct Cv{vector<V>p;vector<F>r;V c;F R;Cv(V a,V b,V c_,V d,F r0,F r1,int n=9,F pw=1){for(int i=0;i<=n;i++){F t=i/(F)n,u=1-t;p.push_back(a*(u*u*u)+b*(3*u*u*t)+c_*(3*u*t*t)+d*(t*t*t));r.push_back(mix(r0,r1,powf(t,pw)));}bd();}
 Cv(vector<V>q,vector<F>s):p(q),r(s){bd();}void bd(){c=V();for(V v:p)c=c+v;c=c*(1.f/p.size());R=0;for(size_t i=0;i<p.size();i++)R=max(R,len(p[i]-c)+r[i]);}
 F operator()(V q,F*tt=0)const{F b=len(q-c)-R;if(b>.35f)return b;F d=1e9;for(size_t i=0;i+1<p.size();i++){V pa=q-p[i],ba=p[i+1]-p[i];F t=cl(dot(pa,ba)/dot(ba,ba));F e=len(pa-ba*t)-mix(r[i],r[i+1],t);if(e<d){d=e;if(tt)*tt=(i+t)/(p.size()-1);}}return d;}};
struct S{F d=1e9;int m=0;F a=1;void u(F x,int k,F al=1){if(x<d){d=x;m=k;a=al;}}};
typedef function<S(V)> Sc;
struct Cam{V o=V(0,0,7);V t=V();F fov=.30;int W=300,H=380;F far_=14;F sc=.7;F gr=1,gs=1,per=0;};
inline void render(const char*name,Sc f,Cam c){V w=nrm(c.t-c.o),u=nrm(cross(w,V(0,1,0))),v=cross(u,w);vector<F>o(c.W*c.H*7);F D=len(c.t-c.o);
 auto row=[&](int y){for(int x=0;x<c.W;x++){F X=(x+.5f-c.W/2.f)/(c.H/2.f),Y=-(y+.5f-c.H/2.f)/(c.H/2.f);V d=nrm(w+u*(X*c.fov)+v*(Y*c.fov));F t=0;S s;bool hit=0;for(int i=0;i<220&&t<c.far_;i++){s=f(c.o+d*t);if(s.d<.0012f){hit=1;break;}t+=max(s.d*c.sc,.0008f);}
  F*q=&o[(y*c.W+x)*7];if(!hit){q[3]=c.far_;continue;}V p=c.o+d*t;F e=.0025f;V n=nrm({f(p+V(e,0,0)).d-f(p-V(e,0,0)).d,f(p+V(0,e,0)).d-f(p-V(0,e,0)).d,f(p+V(0,0,e)).d-f(p-V(0,0,e)).d});F wear=1;if(c.gr>0&&s.m!=3&&s.m!=4){F f=(s.m==2?8.f:s.m==6?6.5f:s.m==5?8.f:6.f)*c.gs,am=(s.m==2?.030f:s.m==6?.034f:.026f)*c.gr;auto tx=[&](V q){if(c.per>0){q.x-=c.per*floorf(q.x/c.per);if(c.per<0)q.y=0;}F a=ns(q*f*3.1f)*.5f+ns(q*f*7.3f)*.25f;F ck=fabsf(ns(q*f*.9f+V(5,2,8))-.5f);return a+(s.m==2||s.m==6?-.9f*(1-cl(ck/.022f))*ss(.50f,.62f,ns(q*f*.45f+V(2,8,1))):0.f);};F h=.006f;F t0=tx(p);V gd={(tx(p+V(h,0,0))-t0)/h,(tx(p+V(0,h,0))-t0)/h,(tx(p+V(0,0,h))-t0)/h};gd=gd-n*dot(gd,n);n=nrm(n-gd*am);wear=mix(.70f,1.f,ss(.30f,.62f,fbm(p*f*.55f+V(3,7,1),3)));wear*=1-.55f*(s.m==2||s.m==6?1-cl(fabsf(ns(p*f*.9f+V(5,2,8))-.5f)/.016f)*ss(.50f,.62f,ns(p*f*.45f+V(2,8,1))):0.f);wear=mix(1.f,wear,min(1.f,c.gr));}
  F ao=0,k=1;for(int i=1;i<=5;i++){F h=.012f+.045f*i;ao+=(h-f(p+n*h).d)*k;k*=.72f;}ao=cl(1-2.6f*ao);
  q[0]=dot(n,u);q[1]=dot(n,v);q[2]=-dot(n,w);q[3]=dot(p-c.t,w);q[4]=s.a*wear;q[5]=s.m;q[6]=ao;}};
 vector<thread>T;atomic<int>*z=new atomic<int>(0);for(int i=0;i<4;i++)T.emplace_back([&]{int y;while((y=(*z)++)<c.H)row(y);});for(auto&t:T)t.join();
 string n=string("g/")+name+".bin";FILE*h=fopen(n.c_str(),"wb");int hd[2]={c.W,c.H};fwrite(hd,4,2,h);fwrite(o.data(),4,o.size(),h);fclose(h);printf("%s ",name);fflush(stdout);}
