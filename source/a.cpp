#include "e.h"
#include "p.h"
int main(int c,char**v){auto want=[&](string n){if(c<2)return true;for(int i=1;i<c;i++)if(n.rfind(v[i],0)==0)return true;return false;};
 {Mon M[16];
 M[0].en=2;M[0].hn=2;M[0].tl=.12;M[0].mo=.13;
 M[1].en=1;M[1].er=.2;M[1].hn=0;M[1].hair=9;M[1].mw=.2;M[1].mo=.05;M[1].br=.03;M[1].spots=1;
 M[2].en=2;M[2].sn=.35;M[2].hn=2;M[2].hl=.6;M[2].hc=1;M[2].ear=1;M[2].mw=.2;M[2].mo=.05;M[2].tn=5;
 M[3].en=7;M[3].er=.075;M[3].hn=0;M[3].mw=.33;M[3].mo=.13;M[3].tn=11;M[3].h=V(.48,.38,.4);M[3].bump=.035;
 M[4].en=2;M[4].ear=3;M[4].hn=0;M[4].slit=1;M[4].er=.12;M[4].mw=.24;M[4].mo=.05;M[4].tn=9;M[4].tl=.06;M[4].h=V(.42,.36,.38);
 M[5].en=3;M[5].hn=4;M[5].hl=.35;M[5].hc=-.2;M[5].mo=.16;M[5].tl=.16;M[5].tn=6;M[5].spots=1;
 M[6].en=2;M[6].h=V(.32,.55,.36);M[6].hn=0;M[6].mo=.2;M[6].mw=.13;M[6].my=-.3;M[6].tn=4;M[6].tl=.05;M[6].er=.1;M[6].es=.14;M[6].ey=.12;M[6].bump=.03;M[6].bf=11;
 M[7].en=2;M[7].ear=2;M[7].hn=1;M[7].hl=.5;M[7].hc=0;M[7].tongue=1;M[7].mo=.1;M[7].mw=.24;M[7].bt=0;
 M[8].en=2;M[8].hn=6;M[8].hl=.3;M[8].hc=0;M[8].hr=.045;M[8].hx=.36;M[8].slit=1;M[8].mw=.3;M[8].mo=.08;M[8].tn=13;M[8].tl=.08;M[8].jaw=.12;
 M[9].en=0;M[9].hn=0;M[9].mw=.31;M[9].mo=.26;M[9].my=.02;M[9].tn=12;M[9].tl=.17;M[9].br=0;M[9].bump=.04;M[9].neck=.34;
 M[10].en=2;M[10].sn=.18;M[10].snw=.2;M[10].hn=2;M[10].hl=.25;M[10].ear=1;M[10].tn=2;M[10].mw=.22;M[10].mo=.04;M[10].tl=-.2;M[10].hc=.8;M[10].bt=0;M[10].er=.06;
 M[11].en=2;M[11].hair=15;M[11].hn=0;M[11].er=.13;M[11].es=.2;M[11].mw=.3;M[11].mo=.12;M[11].tn=8;M[11].tongue=1;
 M[12].en=1;M[12].er=.16;M[12].hn=2;M[12].hl=.7;M[12].hc=-.5;M[12].ear=0;M[12].mw=.26;M[12].mo=.09;M[12].spots=1;
 M[13].en=12;M[13].er=.05;M[13].hn=2;M[13].hl=.3;M[13].mw=.14;M[13].mo=.03;M[13].tn=3;M[13].h=V(.36,.5,.38);
 M[14].en=2;M[14].h=V(.55,.32,.4);M[14].hn=0;M[14].ear=1;M[14].mw=.42;M[14].mo=.09;M[14].tn=15;M[14].tl=.07;M[14].er=.1;M[14].es=.26;M[14].ey=.13;M[14].my=-.1;
 M[15].en=2;M[15].hn=3;M[15].hl=.55;M[15].hc=.1;M[15].hx=.3;M[15].jaw=.2;M[15].mo=.18;M[15].mw=.2;M[15].slit=1;M[15].tn=6;M[15].tl=.1;
 for(int i=0;i<16;i++){M[i].seed=i+1;string n="mon"+to_string(i);if(!want(n))continue;MonB b(M[i]);Cam k;k.W=k.H=176;k.fov=.135;F yw=(i%2?.28f:-.28f)*(i%3?1:.6f);render(n.c_str(),[&,yw](V p){return b(rx(ry(p-V(0,-.05,0),yw),.05));},k);}}
 puts("");}
