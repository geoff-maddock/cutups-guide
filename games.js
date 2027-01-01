/* The games: fight a residency, roll the bone dice, feed the fire, throw a rave. Every name and track comes from the real set lists. */
{
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],P=window.CV,esc=P.esc;
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,rnd=a=>a[Math.random()*a.length|0];
/* bpm, notes in two bars, kick, snare, bass notes, how the drums go */
const B={
 LAZER:{t:140,n:[0,2,3,4,6,7],k:[0,3.5,4,6.5],s:[2,6],b:[41,41,44,39],w:1},
 FUZZ:{t:172,n:[0,2,4,5,6],k:[0,2.5,4,6.5],s:[1,3,5,7],b:[43,43,46,41]},
 SHAME:{t:124,n:[0,1,2,4,5,6,7],k:[0,1,2,3,4,5,6,7],s:[1,3,5,7],b:[45,45,48,52]},
 ILL:{t:112,n:[0,1,2,3,4,5,6,6.5],k:[0,1,2,3,4,5,6,7],s:[1,3,5,7],b:[40,40,43,47]},
 BXC:{t:190,n:[0,2,4,6,7],k:[0,.5,2.5,4,5.5,6.5],s:[1,1.5,3,5,7,7.5],b:[38,38,45,37]},
 WRECK:{t:160,n:[0,2,3,4,6],k:[0,1.5,2.5,4,6.5],s:[1,3,5,7],b:[36,43,36,42]},
 OWN:{t:118,n:[0,1,2,3.5,4,5,6],k:[0,1,2,3,4,5,6,7],s:[2,6],b:[41,40,41,48]},
 RADIO:{t:96,n:[0,1,1.5,3,4,5,5.5,7],k:[0,1.5,4,5.5],s:[2,6],b:[43,46,48,43]},
 GUEST:{t:130,n:[0,1,2,3,4,6,7],k:[0,1,2,3,4,5,6,7],s:[1,3,5,7],b:[45,40,43,47]}};
const KEY='cutups-guide-crate';let crate;try{crate=new Set(JSON.parse(localStorage.getItem(KEY)||'[]').filter(k=>B[k]))}catch(e){crate=new Set()}
const save=()=>{try{localStorage.setItem(KEY,JSON.stringify([...crate]))}catch(e){}};
const NM=Object.fromEntries($$('.god').map(g=>[g.dataset.g,g.querySelector('h3').textContent])),INK=Object.fromEntries($$('.god').map(g=>[g.dataset.g,g.querySelector('.nic canvas').dataset.ink]));
const HX=Object.fromEntries($$('.god').map(g=>[g.dataset.g,+g.dataset.n]));
function shelf(){$$('#crate [data-fight]').forEach(b=>b.classList.toggle('got',crate.has(b.dataset.fight)));const n=crate.size;
 $('crn').textContent=n>=9?'The crate is full. All nine residencies cut.':n?`${n} of 9 records in the crate.`:'Nine residencies, nine records. Cut one in half to take its record.';$('rave').hidden=n<9}

/* sound: a small drum machine, silent until a fight starts */
let X=null,out,nz,mute=false;
function audio(){if(!X){const C=window.AudioContext||window.webkitAudioContext;if(!C)return;try{X=new C()}catch(e){return}out=X.createGain();out.connect(X.destination);nz=X.createBuffer(1,X.sampleRate*.5,X.sampleRate);const d=nz.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1}out.gain.value=mute?0:.42;X.resume?.()}
function env(g,t,v,d){g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.001,t+d)}
function osc(type,f,t,v,d,f2){const o=X.createOscillator(),g=X.createGain();o.type=type;o.frequency.setValueAtTime(f,t);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+d*.7);env(g,t,v,d);o.connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function noise(t,v,d,f,q,type='bandpass'){const s=X.createBufferSource(),b=X.createBiquadFilter(),g=X.createGain();s.buffer=nz;b.type=type;b.frequency.value=f;b.Q.value=q;env(g,t,v,d);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*.2);s.stop(t+d+.02)}
function bass(m,t,d,w){const o=X.createOscillator(),f=X.createBiquadFilter(),g=X.createGain();o.type='sawtooth';o.frequency.value=440*2**((m-69)/12);f.type='lowpass';f.Q.value=9;f.frequency.setValueAtTime(700,t);if(w)for(let i=0;i<4;i++){f.frequency.linearRampToValueAtTime(140,t+d*(i+.5)/4);f.frequency.linearRampToValueAtTime(800,t+d*(i+1)/4)}else f.frequency.exponentialRampToValueAtTime(160,t+d);env(g,t,.28,d);o.connect(f).connect(g).connect(out);o.start(t);o.stop(t+d+.02)}
function halfbeat(b,i,t){if(!X)return;const h=(i%16)/2,q=60/b.t,has=(a,x)=>a.some(v=>Math.abs(v-x)<.01);
 if(has(b.k,h))osc('sine',150,t,.95,.24,42);if(has(b.s,h)){noise(t,.55,.17,1900,.7);osc('triangle',210,t,.3,.09,120)}noise(t,i%2?.1:.2,.045,8200,.8,'highpass');if(i%4===0)bass(b.b[(i%16)/4],t,q*1.8,b.w)}

/* the fight: records roll down the belt, cut them as they reach the scissors */
const D=$('fi'),L=$('lane'),lc=L.getContext('2d'),RI=new Image(),SI=new Image();SI.src='i/ic-scissors.webp';
let S=null,raf=0,was=false;
const clock=()=>S&&S.ax?X.currentTime:performance.now()/1000;
function open(k){if(D.open)show(k);else TZ.wipe(()=>show(k))}
function show(k){const g=$$('.god').find(x=>x.dataset.g===k);if(!g)return;if(P.playing()){was=true;P.pause()}stop();S=null;
 D.dataset.k=k;D.className='fi '+k;$('fnm').textContent=NM[k];$('fv').textContent='Level '+HX[k]+', one for every set played there';$('fw').hidden=true;$('fc').hidden=false;$('fl').hidden=false;$('fl').textContent='Records roll toward the scissors. Press space, or Cut, as each one reaches them.';
 RI.src='i/r-'+k+'.webp';$('fm').className='';bars(24,5);if(!D.open)D.showModal();FX.set($('fm'),'id'+k,INK[k]);$('fgo').hidden=false;$('fcut').hidden=true;size();paint(0);$('fgo').focus()}
function bars(h,l){$('fh').style.setProperty('--h',h/24);$('fh').setAttribute('aria-valuenow',h);$$('#fcd i').forEach((c,i)=>c.classList.toggle('out',i>=l));$('fcd').setAttribute('aria-label',l+' candles left')}
function size(){const w=Math.max(200,Math.round(L.clientWidth/2));if(L.width!==w)L.width=w;L.height=46}
function start(){const k=D.dataset.k,b=B[k];audio();const ls=P.sets().filter(e=>e.k==='gig'&&P.gig(e.g)?.k===k);const trk=ls.flatMap(e=>e.l);
 S={k,b,q:60/b.t,hp:24,life:5,ax:!!(X&&X.state==='running'),ls,trk,N:[],bar:0,hb:0,run:1,combo:0,best:0};const t=clock()+.25;S.t0=t+4*S.q;S.cnt=t;S.nb=0;
 bars(24,5);$('fgo').hidden=true;$('fw').hidden=true;$('fc').hidden=false;$('fcut').hidden=false;$('fcut').focus();$('fl').hidden=false;$('fl').textContent='Get ready.';cancelAnimationFrame(raf);raf=requestAnimationFrame(tick);}
function stop(){cancelAnimationFrame(raf);if(S)S.run=0}
function tick(){if(!S||!S.run)return;const t=clock(),q=S.q;
 /* count in, then drums a little ahead of the clock */
 while(S.nb<4&&S.cnt+S.nb*q<t+.12){if(X)noise(Math.max(X.currentTime,S.ax?S.cnt+S.nb*q:0),.3,.06,3000,3);S.nb++}
 while(S.t0+S.hb*q/2<t+.14){if(S.ax)halfbeat(S.b,S.hb,Math.max(X.currentTime,S.t0+S.hb*q/2));else if(X&&X.state==='running')halfbeat(S.b,S.hb,X.currentTime);S.hb++}
 while(S.t0+S.bar*8*q<t+3){for(const n of S.b.n)S.N.push({t:S.t0+(S.bar*8+n+4)*q,s:0});S.bar++}
 for(const n of S.N)if(!n.s&&t-n.t>.16){n.s=2;hurt('The beat got past. ')}
 S.N=S.N.filter(n=>t-n.t<.7);if(!S.run)return;paint(t);raf=requestAnimationFrame(tick)}
const SP=150; /* belt pixels per second */
function paint(t){const w=L.width,x0=46;lc.imageSmoothingEnabled=false;lc.clearRect(0,0,w,46);lc.fillStyle='#1b1d17';lc.fillRect(0,34,w,8);lc.fillStyle='#3b3d33';for(let x=-((t*SP|0)%14);x<w;x+=14)lc.fillRect(x,35,11,6);
 lc.strokeStyle=S&&S.fl&&t-S.fl<.12?'#ffe27a':'#a8392a';lc.lineWidth=2;lc.strokeRect(x0-18,1,36,35);
 if(S)for(const n of S.N){const x=Math.round(x0+(n.t-t)*SP);if(x>w+20||x<-30)continue;if(n.s===1){const d=(t-n.h)*60;lc.drawImage(RI,0,0,128,64,x0-17,2-d*.6,34,17);lc.drawImage(RI,0,64,128,64,x0-17+d,19+d*.5,34,17)}else{lc.globalAlpha=n.s===2?.35:1;lc.drawImage(RI,x-17,2,34,34);lc.globalAlpha=1}}
 if(SI.complete)lc.drawImage(SI,S&&S.fl&&t-S.fl<.09?x0-14:x0-17,S&&S.fl&&t-S.fl<.09?6:2,34,34)}
function say(s){$('fl').innerHTML=s}
function cut(){if(!S||!S.run)return;const t=clock();S.fl=t;let m=null;for(const n of S.N)if(!n.s&&Math.abs(n.t-t)<.17&&(!m||Math.abs(n.t-t)<Math.abs(m.t-t)))m=n;
 if(X)noise(X.currentTime,.25,.05,5200,4);if(!m){if(S.N.length&&t>S.N[0].t-.6)hurt('Cut too early. ',1);return}
 m.s=1;m.h=t;const p=Math.abs(m.t-t)<.065;S.hp=Math.max(0,S.hp-(p?2:1));S.combo++;S.best=Math.max(S.best,S.combo);if(X)osc('square',p?1320:880,X.currentTime,.08,.09,p?2200:990);
 FX.poke($('fm'));if(!still)$('fm').animate([{transform:'translate(0,0)'},{transform:`translate(${p?10:6}px,-5px) rotate(3deg)`},{transform:'translate(-5px,2px) rotate(-2deg)'},{transform:'none'}],{duration:190,easing:'steps(4)'});
 bars(S.hp,S.life);if(S.trk.length)say((p?'Clean cut: ':'Cut: ')+'<b>'+esc(rnd(S.trk))+'</b>');if(S.hp<=0)win()}
function hurt(s,soft){S.combo=0;if(soft){say(s);return}S.life--;bars(S.hp,S.life);if(X)osc('sawtooth',120,X.currentTime,.2,.2,50);say(s+(S.life>0?S.life+(S.life===1?' candle':' candles')+' left.':''));if(S.life<=0)lose()}
function end(h){S.run=0;cancelAnimationFrame(raf);$('fc').hidden=$('fcut').hidden=true;$('fw').hidden=false;$('fw').innerHTML=h;$('fl').hidden=true;$('fw').querySelector('button')?.focus()}
function win(){const k=S.k,c=$('fm');crate.add(k);save();shelf();if(X){[0,3,7,12].forEach((n,i)=>osc('square',330*2**(n/12),X.currentTime+i*.09,.1,.3))}
 /* slice the idol in two */
 const A=c.parentNode;A.querySelectorAll('.hf').forEach(x=>x.remove());for(let i=0;i<2;i++){const h=document.createElement('canvas');h.width=c.width;h.height=c.height;h.getContext('2d').drawImage(c,0,0);h.className='hf h'+i;A.append(h)}c.className='gone';
 const g=rnd(S.ls);end(`<img src="i/r-${k}.webp" width="128" height="128" alt=""><div><h3>${esc(NM[k])}, cut in half</h3><p>Its record goes in the crate. ${crate.size} of 9. Best run: ${S.best} cuts in a row.</p><p class="lk">${g?`<button class="btn" data-sheet="${esc(g.id)}">See a real set list from ${esc(P.day(g.d))}</button>`:''}<button class="btn" data-k="${k}">All ${HX[k]} sets</button>${crate.size>=9?'<button class="btn" data-rave>Throw the rave</button>':next(k)}</p></div>`)}
function next(k){const o=Object.keys(NM),i=o.indexOf(k);for(let j=1;j<9;j++){const n=o[(i+j)%9];if(!crate.has(n))return `<button class="btn" data-fight="${n}">Next: ${esc(NM[n])}</button>`}return''}
function lose(){end(`<div><h3>Lights out</h3><p>All five candles are gone, and ${esc(NM[S.k])} plays on. ${24-S.hp} of 24 damage done.</p><p class="lk"><button class="btn" id="fre">Try again</button></p></div>`);$('fre').onclick=()=>{$('fw').hidden=true;start()}}
function shut(){stop();S=null;if(D.open)D.close()}
D.addEventListener('close',()=>{stop();S=null;D.querySelectorAll('.hf').forEach(x=>x.remove());$('fm').className='';X?.suspend?.();if(was){was=false;P.play()}});
$('fx').onclick=shut;$('fgo').onclick=start;$('fmu').onclick=()=>{mute=!mute;$('fmu').textContent=mute?'Sound off':'Sound on';$('fmu').setAttribute('aria-pressed',mute);if(out)out.gain.value=mute?0:.42};
$('fcut').onpointerdown=e=>{e.preventDefault();cut()};$('fst').onpointerdown=()=>cut();
D.addEventListener('keydown',e=>{if(!S||!S.run)return;if((e.code==='Space'||e.key==='Enter')&&!e.target.closest('#fx,#fmu')){e.preventDefault();if(!e.repeat)cut()}});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&S&&S.run){stop();$('fl').textContent='Paused. Start again when you’re ready.';$('fgo').hidden=false;$('fcut').hidden=true}});
new ResizeObserver(()=>{if(D.open){size();if(!S||!S.run)paint(0)}}).observe(L);
document.addEventListener('click',e=>{const b=e.target.closest('[data-fight],[data-rave],#rave');if(!b){if(D.open&&e.target.closest('#fw [data-sheet],#fw [data-k]')){was=false;shut()}return}if(b.dataset.fight){D.querySelectorAll('.hf').forEach(x=>x.remove());open(b.dataset.fight)}else{shut();rave(!raving)}},true);

/* the dice: light runs through the rooms and stops on a real gig */
{const R=$$('.rm i'),b=$('dice'),r=$('dr');let busy=0;b.onclick=()=>{if(busy)return;busy=1;$$('.pick').forEach(x=>x.classList.remove('pick'));$('desc').dataset.on='';$$('[data-hl]').forEach(x=>x.setAttribute('aria-pressed',false));b.classList.add('roll');r.textContent='Rolling…';
 const to=rnd(R);let n=still?1:15,d=45;const hop=()=>{$$('.hop').forEach(x=>x.classList.remove('hop'));if(--n>0){rnd(R).classList.add('hop');d*=1.14;setTimeout(hop,d);return}
  busy=0;b.classList.remove('roll');b.style.setProperty('--a',-(Math.random()*6|0));b.style.setProperty('--b',-(Math.random()*6|0));to.classList.add('pick');const g=P.gig(to.dataset.id);r.innerHTML=g?`<button data-id="${esc(g.i)}"><b>${esc(g.t)}</b> ${esc(P.day(g.i))}${g.v?', '+esc(g.v):''}</button>`:'The dice fell off the table. Roll again.'};hop()}}

/* feed the fire */
{let n=0;$('feed').onclick=()=>{const f=document.querySelector('.fire'),q=f.getBoundingClientRect(),i=new Image();i.src='i/r-'+rnd(Object.keys(B))+'.webp';i.className='fling';i.alt='';f.parentNode.append(i);const x=q.width*.5-64,y=q.height*.66;n++;
 $('fed').textContent=n===1?'One record on the fire.':n+' records on the fire.';const done=()=>{i.remove();FX.poke(f)};if(still||!i.animate){done();return}
 i.animate([{transform:`translate(${x+q.width*.3}px,${y+150}px) scale(1) rotate(0)`},{transform:`translate(${x+q.width*.12}px,${y-170}px) scale(.8) rotate(240deg)`,offset:.55},{transform:`translate(${x}px,${y}px) scale(.3) rotate(500deg)`}],{duration:760,easing:'cubic-bezier(.3,.3,.6,1)'}).onfinish=done}}

/* the rave: everything dances and changes ink, slowly enough to be safe on the eyes */
let raving=false,ri=0;function rave(on){raving=on;document.body.classList.toggle('rave',on);$('rave').textContent=on?'Stop the rave':'Throw the rave';clearInterval(ri);const C=FX.all.filter(o=>/^(id|mon|l\d-|w\d-|arch)/.test(o.n)&&o.c!==$('fm'));
 if(on){for(const o of C)o.p0=o.p0||o.p;if(!P.playing())P.play();const I=['lime','teal','rust','amber','plum','night'];const go=()=>{for(const o of C)if(o.v)o.p=rnd(I)};go();ri=setInterval(go,still?6000:960)}else for(const o of C)if(o.p0)o.p=o.p0}
shelf();P.fight=()=>S&&{...S,now:clock()};

/* lurkers can be poked: they shut and turn up somewhere else */
$$('.lurk i').forEach(e=>e.addEventListener('click',()=>{e.classList.add('shut');setTimeout(()=>{e.style.top=8+Math.random()*84+'%';e.classList.remove('shut')},900+Math.random()*900)}));
}
