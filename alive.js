/* The logo lives: every letter fidgets, and now and then C or S uncurls into a worm, crawls off the page and comes back round.
   The DJ on the altar melts and another one rises out of the puddle. */
(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,logo=document.getElementById('logo'),L=[...logo.querySelectorAll('canvas')],hc=document.getElementById('hero'),rnd=(a,b)=>a+Math.random()*(b-a);
let cur=0,mt=null;
const X=i=>590+165*(-2.93+1.165*i),seq=(p,n,s=0)=>Array.from({length:n},(_,i)=>p+(i+s));
const ready=async l=>{await Promise.all(l.map(n=>FX.load(n)))};

/* ---- letters ---- */
const step=[175,150,190,140,150,165],ph=L.map(()=>Math.random()*8);let asked=0,wantF=()=>{if(asked||!FX.ok)return;asked=1;L.reduce((p,_,i)=>p.then(()=>ready(seq(`l${i}-`,8))),Promise.resolve()).catch(()=>{asked=0})};
const hop=(i,h=.42)=>{if(still||!L[i].animate)return;L[i].animate([{transform:'none'},{transform:'translateY(5%) scale(1.07,.9)',offset:.14},{transform:`translateY(${-h*100}%) rotate(${i%2?6:-6}deg) scale(.96,1.05)`,offset:.5},{transform:'translateY(4%) scale(1.08,.9)',offset:.86},{transform:'none'}],{duration:620,easing:'steps(9)'})};

/* ---- the worm ---- */
let w=null,who=Math.random()<.5?0:1,nextAt=0,S=null;
const names=k=>[...seq(`w${k}-u`,6,1),...seq(`w${k}-c`,8)];
function worm(){if(w)return w;w=document.createElement('canvas');w.className='worm';w.dataset.fx='w0-c0';w.dataset.a='1.9';w.dataset.k='.42';w.dataset.z='1.3';w.hidden=true;w.setAttribute('aria-hidden','true');logo.append(w);FX.add(w);w.addEventListener('click',()=>{if(S)S.run=performance.now()/1000+1.6;FX.poke(w)});return w}
async function crawl(k){if(S||still||!FX.ok)return;S={st:'load'};const c=worm(),i=k?5:0;try{await ready(names(k))}catch(e){S=null;return}
 if(!FX.ok){S=null;return}
 c.style.left=(X(i)-340)/11.8+'%';c.style.transform='none';c.__fx.p=L[i].__fx.p;FX.frame(c,`w${k}-u1`);c.__fx.d=1;c.hidden=false;S={st:'un',k,i,t0:performance.now()/1000,x:0,n:0,hop:{},run:0,show:1}}
function home(){if(!S||S.st==='load')return;L[S.i].classList.remove('gone');w.hidden=true;w.__fx.t=null;FX.drop(names(S.k));S=null;who^=1;nextAt=performance.now()/1000+rnd(24,40)}
function go(s){const c=w,k=S.k,i=S.i,el=s-S.t0;
 if(S.show&&c.__fx.v){S.show=0;L[i].classList.add('gone')}
 if(S.st==='un'){const n=Math.floor(el/.11);if(n>5){S.st='out';S.t0=s;S.p=s}else FX.frame(c,`w${k}-u${n+1}`);return}
 if(S.st==='curl'){const n=Math.floor(el/.11);if(n>5){home();hop(i,.18)}else FX.frame(c,`w${k}-u${6-n}`);return}
 const r=logo.getBoundingClientRect(),q=r.width/1180,W=document.documentElement.clientWidth,hw=340*q,cx=r.left+X(i)*q;
 if(S.st==='away'){if(el>S.wait){S.st='back';S.p=s;S.x=-cx-hw;S.hop={}}return}
 const dt=Math.min(.2,s-S.p);S.p=s;S.n+=dt*(s<S.run?2:1);const f=Math.floor(S.n/.085)%8;FX.frame(c,`w${k}-c${f}`);
 S.x+=dt*(s<S.run?2:1)*Math.max(230*q,95);
 for(let j=0;j<6;j++)if(j!==i&&!S.hop[j]){const dx=(X(j)-X(i))*q-S.x;if(dx>-60*q&&dx<235*q){S.hop[j]=1;hop(j)}}
 if(S.st==='out'&&S.x+cx>W+hw){S.st='away';S.t0=s;S.wait=rnd(2.5,5)}
 else if(S.st==='back'&&S.x>=0){S.x=0;S.st='curl';S.t0=s}
 c.style.transform=`translate3d(${Math.round(S.x)}px,0,0)`}
L.forEach((c,i)=>c.addEventListener('click',()=>{FX.poke(c);(i===0||i===5)&&!S&&FX.ok&&!still?crawl(i?1:0):hop(i,.3)}));
/* the page may lose its graphics memory: put the letter back and start over */
const V=FX.gl&&FX.gl.canvas;if(V)V.addEventListener('webglcontextlost',()=>{asked=0;mt=null;if(S){if(S.i!==undefined)L[S.i].classList.remove('gone');if(w)w.hidden=true;S=null}nextAt=performance.now()/1000+15});

/* ---- the DJs ---- */
const N=6;let T=0;
function dj(s){const o=hc.__fx;if(!o||!o.t||!o.v)return;
 if(!o.h){if(!mt){mt='wait';FX.load('h'+cur).then(t=>{o.h={n:'h'+cur,t,d:0};mt=null;T=s+12;hc.dataset.dj=cur},()=>{setTimeout(()=>mt=null,2000)})}return}
 if(mt==='wait')return;
 if(!mt){if(s>=T){const n=(cur+1)%N;mt='wait';FX.load('h'+n).then(t=>{mt={a:performance.now()/1000,n,t}},()=>{mt=null;T=s+10})}return}
 const e=s-mt.a,A=2.9,B=.35,C=2.3;
 if(still){swap(o);o.h.d=0;end(s);return}
 if(e<A)o.h.d=Math.max(.001,(e/A)**1.25);else if(e<A+B)o.h.d=1;else{if(!mt.sw){swap(o);mt.sw=1}const q=Math.min(1,(e-A-B)/C);o.h.d=(1-q)**1.4;if(q>=1){o.h.d=0;end(s)}}}
function swap(o){const old=o.h.n;cur=mt.n;o.h={n:'h'+cur,t:mt.t,d:1};hc.dataset.dj=cur;if(old!=='h'+cur)FX.drop([old])}
function end(s){mt=null;T=s+rnd(10,13);FX.load('h'+(cur+1)%N).catch(()=>{});FX.poke(hc)}
hc.addEventListener('click',()=>{FX.poke(hc);if(!mt)T=0});

FX.tick.push(s=>{dj(s);const on=L.some(c=>c.__fx.v);if(!on)return;
 if(still)return;wantF();if(!nextAt)nextAt=s+8;
 for(let i=0;i<6;i++)if(!L[i].classList.contains('gone'))FX.frame(L[i],`l${i}-${Math.floor(s*1000/step[i]+ph[i])%8}`);
 const r=logo.getBoundingClientRect(),seen=r.bottom>0&&r.top<innerHeight;
 if(S){if(S.st!=='load')seen?go(s):(S.p=s)}else if(s>nextAt&&seen){nextAt=s+30;crawl(who)}});
window.ALIVE={crawl,next(){if(!mt)T=0},get worm(){return S&&S.st},get dj(){return cur},get melting(){return !!mt}};
})();
