/* Every figure on this page is a small relief map (surface direction, depth, ink). This lights it live and prints it with a 4x4 dither, a few times a second, like bad ink that won't sit still. */
window.FX=(()=>{
const M={{META}};
const N={1:['#0a0d0b','#123a2a','#2c855a','#b5dd78'],2:['#0c0c0a','#63441c','#c39540','#f3e8bf'],3:['#1a0c08','#b3301c','#ff7a2e','#ffe27a'],4:['#080a09','#200d0b','#54180f','#7a2419'],5:['#0d0a09','#5d1a14','#b5392a','#f0a070'],6:['#0a0d0f','#20434f','#569c98','#d8efe0']};
const P=(d,l)=>[d,d,l,l],ink='#16140f',bn='#d0c8ac';
const T={night:N,
 lime:{...N,1:['#0a0d0b','#3c4a12','#8da32c','#e6ee8e'],6:['#0b0c0a','#3a3a2c','#8b8a6c','#e8e4cf']},
 teal:{...N,1:['#0a0d0f','#143f46','#3f9a94','#c9f0dc'],5:['#0d0a10','#46204e','#92488f','#eaa6cf']},
 rust:{...N,1:['#0d0a09','#5d1a14','#b5392a','#f0a070'],5:['#0a0d0b','#123a2a','#2c855a','#b5dd78']},
 bone:{...N,1:['#0c0c0a','#54503f','#a09a80','#eee8d0'],6:['#0c0c0a','#3d3a2f','#86806a','#d8d2ba']},
 amber:{...N,1:['#0c0a07','#5c3a10','#c17d22','#ffd982'],5:['#0a0d0b','#123a2a','#2c855a','#b5dd78']},
 plum:{...N,1:['#0c0910','#3d2150','#8a4fa0','#e2b4e6'],5:['#0a0d0f','#143f46','#3f9a94','#c9f0dc']},
 paper:{1:P(ink,bn),2:P(ink,'#e8e2ca'),3:[ink,'#a8392a','#c8452f','#e8e2ca'],4:[ink,ink,ink,ink],5:P(ink,bn),6:P(ink,bn)}};
const VS='attribute vec2 a;varying vec2 v;void main(){v=vec2(a.x,-a.y)*.5+.5;gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 v;uniform sampler2D t;uniform vec2 R;uniform vec2 Z;uniform vec3 L;uniform float A,K,Q,S,G,B,W,F;uniform vec3 C[28];uniform vec4 X;uniform vec2 O;uniform sampler2D t2;uniform vec3 Y;uniform float D;
float h(vec2 p){return fract(sin(dot(p,vec2(12.98,78.23)))*43758.5);}
float n2(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float by(vec2 p){p=mod(floor(p),4.);vec2 a=mod(p,2.),b=floor(p/2.);float x=mod(a.x+a.y,2.)*2.+a.y,y=mod(b.x+b.y,2.)*2.+b.y;return (x*4.+y+.5)/16.;}
vec3 ch(int i){vec3 c=C[0];for(int k=0;k<28;k++)if(k==i)c=C[k];return c;}
float dp(vec2 u){return exp(texture2D(t,vec2(.5+u.x*.5,u.y)).r*log(1.+Z.y-Z.x))-1.;}
float gl=0.;
/* the DJ on the altar is a second relief map. D melts it: every column sags at its own pace, then drips run down the decks */
vec2 mw(vec2 u){if(D<=0.)return u;float c=.6*n2(vec2(u.x*26.,1.))+.4*n2(vec2(u.x*74.,5.)),s=clamp(D*1.75-.75*c,0.,1.);s=s*s*(3.-2.*s);float y=.575;u.x+=.010*sin(u.y*46.+Q*3.)*min(1.,D*4.)+(u.x-.5)*-.16*s*smoothstep(.2,.57,u.y);if(u.y<y)u.y=y-(y-u.y)/max(.02,1.-s*.98);else u.y=y+(u.y-y)/max(.02,1.-s*.98);return u;}
float fd(vec2 u){vec4 e=texture2D(t2,vec2(.5+u.x*.5,u.y));return e.b<.06||u.y<0.?99.:exp(e.r*log(1.+Y.y-Y.x))-1.+Y.z;}
float da(vec2 u){float d=dp(u);return G>1.?min(d,fd(mw(u))):d;}
void main(){vec2 px=floor(v*O),u=(px+.5)/O*X.zw+X.xy;vec4 g=texture2D(t,vec2(u.x*.5,u.y)),e=texture2D(t,vec2(.5+u.x*.5,u.y));float m=floor(e.b*255./32.+.5);float d0=m<.5?99.:dp(u);
 if(G>1.){vec2 w=mw(u);float k=fd(w);bool on=k<d0;if(!on&&D>0.&&u.y>.56){float c=n2(vec2(u.x*58.,9.)),l=.26*sin(3.1416*min(1.,D*1.08))*smoothstep(.42,.95,c)*(.7+.5*n2(vec2(u.x*9.,Q*.4)));if(u.y<.56+l){vec2 b=vec2(u.x,.545);b=mw(b);float kk=fd(b);if(kk<90.){w=b;on=true;k=min(kk,d0-.02);gl=.25;}}}
  if(on){g=texture2D(t2,vec2(w.x*.5,w.y));e=texture2D(t2,vec2(.5+w.x*.5,w.y));m=floor(e.b*255./32.+.5);d0=k;gl+=.22*min(1.,D*3.)*step(.72,n2(vec2(u.x*60.,u.y*22.-Q*1.5)));}}
 float th=by(px)*.86+.14*h(px+S);vec2 q=(u-.5)*vec2(R.x/R.y,1.)*2.;q.y=-q.y;
 if(F>0.){vec2 f=(q-vec2(.062,-.56))/vec2(.27,.66);float y=f.y;if(y>0.&&y<1.3&&m!=6.&&m!=5.){float w=(1.-y*.85)*smoothstep(-.12,.16,y)*(.75+.5*n2(vec2(y*3.-Q*2.6,Q*.7)));float x=abs(f.x+.35*y*(n2(vec2(y*2.6-Q*3.,3.))-.5));float i=(w-x)*1.6+.35*(n2(vec2(f.x*5.,y*4.-Q*4.))-.5)-y*.35;if(i>.02){float k=clamp(i*2.6,0.,.999)*3.;int j=int(clamp(floor(k+th),0.,3.));if(j>0){gl_FragColor=vec4(ch(12+j),1.);return;}}}}
 if(m<.5){gl_FragColor=vec4(0.);return;}
 vec3 n=g.rgb*2.-1.;n/=max(.2,length(n));float d=d0,a=e.g;vec3 p=vec3(q*(1.+W*d),-d);vec3 l=L-p;float D=length(l);l/=D;float f=max(0.,dot(n,l));
 if(f>.02&&A>.05){vec2 s=(L.xy-q);float sl=length(s);s*=min(1.,.5/max(sl,.01));float o=0.;for(int i=1;i<11;i++){float k=float(i)/10.;vec2 w=q+s*k;vec2 uu=vec2(w.x*R.y/R.x,-w.y)*.5+.5;float zz=-da(uu),ry=p.z+(L.z-p.z)*k*min(1.,.5/max(sl,.01));if(zz>ry+.05&&zz<ry+.9)o+=.22;}f*=1.-min(o,.85);}
 float kd=max(0.,dot(n,normalize(vec3(-.45,.7,.55))));float lum=a*(.04+K*kd*exp(-W*d*.9)+A*f/(1.+.55*D*D))+pow(1.-clamp(n.z,0.,1.),3.)*.22*a*step(0.,n.x);
 if(F>0.&&m>.5&&m<1.5)lum*=.62;if(F>0.&&m>1.5)lum*=1.1;lum+=gl*a;int r=int(m);if(r==3){lum=a*1.06;if(B>.5&&W<=0.)lum=.12;}else if(r==4)lum*=.5;
 if(G>0.){float w=clamp((d-6.)/12.,0.,1.);if(r==1&&th<w*.9){r=3;lum=lum*.7+w*.42;}if(d>19.){r=3;lum=.62+.3*(1.-length(q-vec2(0.,.35)))+.1*sin(Q*3.);}}
 float j=floor(clamp(pow(max(lum,0.),.88),0.,.999)*3.+th);gl_FragColor=vec4(ch(r*4+int(clamp(j,0.,3.))),1.);}`;
const hx=c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)/255);
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const V=document.createElement('canvas'),g=V.getContext('webgl',{alpha:true,premultipliedAlpha:false,preserveDrawingBuffer:true,antialias:false});
const all=[],tick=[];let tc={},U={},ok=false,mx=-1e4,my=-1e4,mt=0,mode=1;
function boot(){const sh=(t,s)=>{const o=g.createShader(t);g.shaderSource(o,s);g.compileShader(o);if(!g.getShaderParameter(o,g.COMPILE_STATUS))console.error(g.getShaderInfoLog(o));return o},p=g.createProgram();g.attachShader(p,sh(g.VERTEX_SHADER,VS));g.attachShader(p,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(p);ok=g.getProgramParameter(p,g.LINK_STATUS);if(ok){g.useProgram(p);g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const a=g.getAttribLocation(p,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);for(const k of['R','Z','L','A','K','Q','S','G','B','W','F','C','X','O','t2','Y','D'])U[k]=g.getUniformLocation(p,k);g.uniform1i(U.t2,1)}}
if(g){boot();V.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});V.addEventListener('webglcontextrestored',()=>{tc={};boot();for(const o of all){o.t=null;o.b=0;o.h=null;if(o.v)tex(o)}})}
const pal={};for(const k in T){const a=new Float32Array(84);for(let m=0;m<7;m++)for(let i=0;i<4;i++)a.set(hx((T[k][m]||T[k][1])[i]),(m*4+i)*3);pal[k]=a}
const BU=n=>'g/'+(n==='hero'?'hall':n)+'.webp';
/* one texture per relief map, shared by every canvas that shows it */
function load(n){return tc[n]||(tc[n]=(async()=>{const me=tc;const r=await fetch(BU(n));if(!r.ok)throw 0;const b=await createImageBitmap(await r.blob(),{premultiplyAlpha:'none',colorSpaceConversion:'none'});if(me!==tc||!ok)throw 0;const t=g.createTexture();g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,t);g.pixelStorei(g.UNPACK_COLORSPACE_CONVERSION_WEBGL,g.NONE);g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,b);b.close&&b.close();for(const k of[g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,k,g.NEAREST);for(const k of[g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,k,g.CLAMP_TO_EDGE);return tc[n].t=t})().catch(e=>{delete tc[n];throw e}))}
function drop(L){for(const n of L){const p=tc[n];if(p&&p.t){g.deleteTexture(p.t);delete tc[n]}}}
async function tex(o){if(o.t||o.b)return;o.b=1;const n=o.n;try{const t=await load(n);if(o.n!==n)return;o.t=t;draw(o,performance.now()/1000)}catch(e){o.b=0}}
/* show another relief map in the same canvas, once it is ready */
function frame(c,n){const o=c.__fx,p=tc[n];if(!p||!p.t)return false;if(o.n!==n||!o.t){o.n=n;o.t=p.t}return true}
function size(o){o.d=0;const c=o.c,W=c.clientWidth,H=c.clientHeight,[tw,th]=M[o.n];if(!W||!H)return;const w=Math.max(8,Math.round(W/o.px)),h=Math.max(8,Math.round(H/o.px));if(c.width!==w||c.height!==h){c.width=w;c.height=h}const k=Math.max(w/tw,h/th),zx=w/(tw*k),zy=h/(th*k);o.X=[(1-zx)*o.fx,(1-zy)*o.fy,zx,zy]}
const ro=new ResizeObserver(L=>{for(const l of L)l.target.__fx.d=1});
function draw(o,s){const [tw,th,z0,z1]=M[o.n],c=o.c;if(o.d)size(o);const w=c.width,h=c.height,X=o.X;if(V.width<w||V.height<h){V.width=Math.max(w,V.width);V.height=Math.max(h,V.height)}
 const r=c.getBoundingClientRect(),a=tw/th,cx=(((mx-r.left)/r.width*X[2]+X[0])*2-1)*a,cy=1-((my-r.top)/r.height*X[3]+X[1])*2,near=mode&&s-mt<9&&Math.abs(cx)<a+1.6&&Math.abs(cy)<2.4;
 const cl=o.lim?Math.max(-o.lim,Math.min(o.lim,cx)):cx,tx=near?cl:o.lx+Math.sin(s*.5+o.f)*.5*a,ty=near?cy:o.ly+Math.sin(s*.37+o.f*2)*.25,k=near?.55:.12;o.x+=(tx-o.x)*k;o.y+=(ty-o.y)*k;
 const fl=.86+.14*Math.sin(s*9+o.f)*Math.sin(s*5.3+o.f*3)+(document.body.classList.contains('on')?.16*Math.max(0,Math.sin(s*8.4))**6:0);
 const pk=s-o.pk,hot=pk<.7?1+1.3*(1-pk/.7):1,bl=pk<.5?(pk*12&1):((s+o.f*3)%(3.6+o.f%2.4))<.16?1:0;
 g.viewport(0,V.height-h,w,h);g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,o.t);if(o.h){const m=M[o.h.n];g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,o.h.t);g.uniform3f(U.Y,m[2],m[3],m[2]-z0);g.uniform1f(U.D,o.h.d)}g.uniform2f(U.R,tw,th);g.uniform2f(U.O,w,h);g.uniform4fv(U.X,X);g.uniform2f(U.Z,z0,z1);g.uniform3f(U.L,o.x,o.y,o.z);g.uniform1f(U.A,o.a*fl*hot*(near?1.12:1));g.uniform1f(U.K,o.k);g.uniform1f(U.Q,still?1:s);g.uniform1f(U.S,still?0:Math.floor(s*5));g.uniform1f(U.G,o.n==='hero'?(o.h?2:1):0);g.uniform1f(U.W,o.n==='hero'?.143:o.n==='fire'?.05:0);g.uniform1f(U.F,o.n==='fire'?1:0);g.uniform1f(U.B,still||o.nb?0:bl);g.uniform3fv(U.C,pal[o.p]);g.drawArrays(g.TRIANGLES,0,3);
 o.g.clearRect(0,0,w,h);o.g.drawImage(V,0,0,w,h,0,0,w,h);if(!o.on){o.on=1;c.classList.add('lit')}}
/* no WebGL: show the same figures as still pictures */
function flat(o){if(g||o.on)return;o.on=1;const i=new Image();i.onload=()=>{size(o);const c=o.c,X=o.X,w=i.naturalWidth,h=i.naturalHeight;o.g.imageSmoothingEnabled=false;o.g.drawImage(i,X[0]*w,X[1]*h,X[2]*w,X[3]*h,0,0,c.width,c.height)};i.src='s/'+o.n+'-'+o.p+'.webp'}
const io=new IntersectionObserver(L=>{for(const l of L){const o=l.target.__fx;o.v=l.isIntersecting;if(o.v)ok?tex(o):flat(o)}},{rootMargin:'250px'});
function add(c){if(c.__fx)return;const d=c.dataset,n=d.fx,m=M[n],o={c,n,p:d.ink||'night',f:Math.random()*6,x:-.5,y:.6,lx:+(d.lx??-.35),ly:+(d.ly??.55),z:+(d.z??1.1),lim:+(d.lim||0),pk:-9,a:+(d.a??1.55),k:+(d.k??.32),nb:d.nb!==undefined,px:+(d.px||1),fx:+(d.cx??.5),fy:+(d.cy??.5),d:1,X:[0,0,1,1]};ro.observe(c);o.g=c.getContext('2d');c.__fx=o;all.push(o);io.observe(c)}
document.querySelectorAll('canvas[data-fx]').forEach(add);
const mv=e=>{mx=e.clientX;my=e.clientY;mt=performance.now()/1000;mode=1};addEventListener('pointermove',mv,{passive:true});addEventListener('pointerdown',mv,{passive:true});
let last=0,i=0;function loop(t){requestAnimationFrame(loop);if(!ok||document.hidden||t-last<(still?400:62))return;last=t;const s=t/1000;for(const f of tick)f(s);for(const o of all)if(o.v&&o.t)draw(o,s)}
requestAnimationFrame(loop);
return{all,tick,load,drop,frame,add,draw,gl:g,M,get ok(){return ok},poke(c){const o=c.__fx;if(o)o.pk=performance.now()/1000},set(c,n,p){const o=c.__fx;o.n=n;if(p)o.p=p;o.t=null;o.b=0;o.d=1;o.on=0;ok?tex(o):flat(o)}}})();
