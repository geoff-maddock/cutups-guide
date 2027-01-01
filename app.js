{
const $=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)],esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const KN={LAZER:'Lazercrunk',FUZZ:'FUZE / FUZZ',SHAME:'Shame On',ILL:'ILLUSIONS',BXC:'BxC',WRECK:'PBS / Wrecked',OWN:'Own night',RADIO:'Radio',GUEST:'Guest set'};
const MO='Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' '),WD='Sun Mon Tue Wed Thu Fri Sat'.split(' ');
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;
const day=i=>{const [y,m,d]=i.slice(0,10).split('-').map(Number);return MO[m-1]+' '+d+', '+y};
const mm=s=>{s=Math.max(0,Math.floor(s||0));const h=s/3600|0,m=(s/60|0)%60,p=x=>String(x).padStart(2,'0');return(h?h+':'+p(m):m)+':'+p(s%60)};
const now=new Date(),ymd=[now.getFullYear(),String(now.getMonth()+1).padStart(2,'0'),String(now.getDate()).padStart(2,'0')].join('-');
if(ymd>'2027-01-09')$('next').hidden=true;
const io=new IntersectionObserver(L=>{for(const l of L)l.target.classList.toggle('off',!l.isIntersecting)},{rootMargin:'120px'});
$$('header,section,footer').forEach(s=>io.observe(s));
const see=(e,o={})=>TZ.to(e,o)||e.scrollIntoView({behavior:still?'auto':'smooth',...o});

/* data */
const load=u=>fetch(u).then(r=>{if(!r.ok)throw 0;return r.json()});
let G=[],GM=new Map(),SETS=[],SM=new Map(),MIX=[],MM=new Map();

/* mix player: one fixed bar over the whole page, open until it's closed */
const A=new Audio();A.preload='metadata';let at=null,want=false,bad=0,drag=false;
const list=()=>MIX.filter(m=>m.p),off=m=>'https://geoffreymaddock.com/audio/mix/'+encodeURIComponent(m.id)+'/';
const thumb=m=>`background-image:url(i/mixes.webp);background-position:${-(m.h%10)*64}px ${-Math.floor(m.h/10)*64}px`;
const size=()=>document.documentElement.style.setProperty('--pb',$('pl').hidden?'0px':document.querySelector('.bar').offsetHeight+'px');
new ResizeObserver(size).observe(document.querySelector('.bar'));
/* the panel over the bar shows all mixes, or one mix's tracklist */
let pv='';function shelf(s,id){const v=!s?'':id?'t':'m';pv=v;$('ps').hidden=!v;$('pq').setAttribute('aria-expanded',v==='m');$('pl2').setAttribute('aria-expanded',v==='t');if(!v)return;
 if(v==='m'){shelfHTML();ui();$('ps').querySelector('.cur')?.scrollIntoView({block:'nearest'});return}
 const m=MM.get(id);if(!m)return;$('ps').dataset.t=id;$('ps').innerHTML=`<div class="pth"><h3>${esc(m.t)}</h3><p>${day(m.d)}, ${mm(m.l)}, ${m.r.length} tracks</p><div class="lk">${m.p?`<button class="btn" data-play="${esc(id)}" data-l="Play this mix">Play this mix</button>`:`<a href="${off(m)}">Listen on Off-Grid</a>`}<button data-sheet="m:${esc(id)}">Open in Tracklists</button></div></div>${trs(m)}`;$('ps').scrollTop=0;mark();ui();follow()}
const follow=()=>{const n=$('ps').querySelector('.now'),b=$('ps');if(n&&pv==='t'&&!b.matches(':hover'))b.scrollTop=n.offsetTop-b.clientHeight/2+n.offsetHeight/2};
const trs=(m,hit=()=>'',line=lnk)=>`<ol class="tr tm" data-m="${esc(m.id)}">${m.r.map((r,i)=>`<li${hit(i)}>${m.p?`<button class="tk" data-at="${r[0]}" data-mix="${esc(m.id)}" aria-label="Play from ${mm(r[0])}">${mm(r[0])}</button>`:`<span class="tk">${mm(r[0])}</span>`}<span>${line(r[1])}</span>${r[2]?`<a href="${esc(r[2])}">Find it</a>`:''}</li>`).join('')}</ol>`;
function lnk(l){const [a,b]=art(l);return a?`<button class="ar1" data-a="${esc(a)}" title="Find every play of ${esc(a)}">${esc(a)}</button>${esc(b)}`:esc(l)}
function open_(){$('pl').hidden=false;$('po').hidden=true;if(!at&&list().length)cue(list()[0]);size()}
const len=()=>isFinite(A.duration)&&A.duration?A.duration:at?.l||1;
const track=t=>{let k=-1;at?.r.forEach((r,i)=>{if(r[0]<=t+.3)k=i});return k};
let last=-2;
function ui(){
 $('pp').textContent=want?'❚❚':'▶\uFE0E';$('pp').setAttribute('aria-label',want?'Pause':'Play');document.body.classList.toggle('on',want&&!A.paused);
 $$('[data-play]').forEach(b=>{if(b.dataset.l!==undefined)b.textContent=at&&want&&b.dataset.play===at.id?'Pause':b.dataset.l});
 $$('#ps li').forEach(l=>l.classList.toggle('cur',l.dataset.m===at?.id));if('mediaSession'in navigator)navigator.mediaSession.playbackState=want?'playing':'paused'}
function tick(f){if(!at)return;const t=A.currentTime||0,L=len();if(!drag){$('pr').value=Math.round(t/L*1000);$('pm').textContent=mm(t)+' / '+mm(L)}
 const n=Math.floor(t/L*160);if(f||n!==tick.n){tick.n=n;[...$('pw').children].forEach((e,i)=>e.className=i<=n&&t>0?'d':'')}
 $('pr').setAttribute('aria-valuetext',mm(t)+' of '+mm(L));
 const k=track(t);if(f||k!==last){last=k;if(!bad)$('pn').textContent=k>=0?at.r[k][1]:'';mark();follow()}}
function mark(){$$('.tr[data-m]').forEach(o=>[...o.children].forEach((l,i)=>l.classList.toggle('now',!!at&&o.dataset.m===at.id&&i===last&&(want||A.currentTime>0))))}
function cue(m){at=m;bad=0;last=-2;A.src='m/'+m.id+'.webm';$('pi').src='i/m-'+m.id+'.webp';$('pt').textContent=m.t;$('pw').innerHTML=[...(m.w||'')].map(v=>`<i style="height:${8+v*10}%"></i>`).join('');
 if('mediaSession'in navigator){const s=navigator.mediaSession;s.metadata=new MediaMetadata({title:m.t,artist:'Cutups',artwork:[{src:new URL('i/m-'+m.id+'.webp',location).href,sizes:'480x480'}]})}
 tick(1);ui();if(pv==='t')shelf(true,m.id)}
function play(m,t){open_();if(m&&m!==at)cue(m);want=true;bad=0;if(t!=null){const go=()=>{A.currentTime=t;tick(1)};A.readyState?go():A.addEventListener('loadedmetadata',go,{once:true})}
 const w=at;A.play().catch(e=>{if(w!==at||e.name==='AbortError')return;want=false;if(e.name!=='NotAllowedError')fail();ui()});ui()}
function fail(){bad=1;want=false;$('pn').textContent='This mix didn’t load. Press play to try again.';ui()}
function pause(){want=false;A.pause();ui()}
function step(d){if(!at)return;const t=A.currentTime,k=track(t);if(d<0){play(null,at.r[t-(at.r[k]?.[0]||0)>4?k:Math.max(0,k-1)]?.[0]||0)}else if(k+1<at.r.length)play(null,at.r[k+1][0]);else next()}
function next(){const l=list();play(l[(l.indexOf(at)+1)%l.length],0)}
A.ontimeupdate=()=>tick();A.onplaying=()=>{bad=0;tick(1);ui()};A.onpause=()=>{if(!A.ended&&want&&!A.seeking){want=false}ui()};A.onended=next;A.onerror=()=>{if(at)fail()};A.onloadedmetadata=()=>tick(1);
A.volume=.9;$('vo').oninput=e=>A.volume=e.target.value/100;
$('pp').onclick=()=>{if(want)return pause();if(bad){const t=A.currentTime;A.load();play(null,t||null)}else play()};
$('pv').onclick=()=>step(-1);$('px').onclick=()=>step(1);
$('pr').oninput=e=>{drag=true;$('pm').textContent=mm(e.target.value/1000*len())+' / '+mm(len())};$('pr').onchange=e=>{drag=false;const t=e.target.value/1000*len();if(A.readyState){A.currentTime=t;tick(1)}else play(null,t)};
$('skb').onpointermove=e=>{if(!at||e.pointerType==='touch')return;const r=$('pr').getBoundingClientRect(),f=Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)),t=f*len(),k=track(t);$('ph').hidden=false;$('ph').textContent=mm(t)+(k>=0?' '+at.r[k][1]:'');const w=$('ph').offsetWidth;$('ph').style.left=Math.min(Math.max(0,f*r.width-w/2),r.width-w)+'px'};$('skb').onpointerleave=()=>$('ph').hidden=true;
$('pq').onclick=()=>shelf(pv!=='m');$('pl2').onclick=$('pn').onclick=()=>{if(at)shelf(pv!=='t'||$('ps').dataset.t!==at.id,at.id)};$('pk').onclick=()=>{pause();shelf(false);$('pl').hidden=true;$('po').hidden=false;size();$('po').focus()};
$('po').onclick=()=>{open_();shelf(true);$('pp').focus()};
if('mediaSession'in navigator){const s=navigator.mediaSession;for(const [k,f] of[['play',()=>play()],['pause',pause],['nexttrack',()=>step(1)],['previoustrack',()=>step(-1)],['seekto',d=>play(null,d.seekTime)]])try{s.setActionHandler(k,f)}catch(e){}}
function shelfHTML(){const it=m=>`<li data-m="${esc(m.id)}">${m.p?`<button class="th" data-play="${esc(m.id)}" aria-label="Play ${esc(m.t)}" style="${thumb(m)}"></button>`:`<span class="th" style="${thumb(m)}"></span>`}<div><b>${esc(m.t)}</b><small>${m.d.slice(0,4)}, ${Math.round(m.l/60)} minutes</small><button class="x2" data-tr="${esc(m.id)}">Tracklist</button>${m.p?'':`<a class="x2" href="${off(m)}">Listen on Off-Grid</a>`}</div></li>`;
 const p=list(),q=MIX.filter(m=>!m.p);$('ps').innerHTML=`<h3>Plays right here</h3><ul class="pg">${p.map(it).join('')}</ul><h3>${q.length} more on Off-Grid</h3><ul class="pg">${q.map(it).join('')}</ul>`}

/* tracklists */
let SHOWN='',tab='all',cur=null,TK=0;const norm=s=>s.toLowerCase();
function find(){const q=norm($('tq').value.trim()),w=q.split(/\s+/).filter(Boolean),o=[];let hits=0;
 for(const e of SETS){if(tab!=='all'&&tab!==e.k)continue;const h=w.length?e.l.filter((l,i)=>w.every(x=>e.n[i].includes(x))):[];if(!w.length||h.length||w.every(x=>e.h.includes(x)))o.push([e,h]);hits+=h.length}
 $('tc').textContent=w.length?(o.length?`${o.length} tracklist${o.length===1?'':'s'}${hits?`, ${hits} matching track${hits===1?'':'s'}`:''}`:'Nothing matches. Try another spelling.'):`${o.length} tracklists, newest first`;
 $('tl').innerHTML=o.map(([e,h])=>`<li><button data-sheet="${esc(e.id)}"${cur===e.id?' aria-current="true"':''}><b>${esc(e.t)}</b><small>${day(e.d)}, ${e.k==='mix'?'mix':esc(e.v||'gig')}, ${e.l.length} tracks</small>${h.slice(0,3).map(l=>`<mark>${esc(l)}</mark>`).join('')}${h.length>3?`<mark>and ${h.length-3} more</mark>`:''}</button></li>`).join('');return o}
const art=l=>{const i=l.indexOf(' - ');return i>1?[l.slice(0,i),l.slice(i)]:[null,l]};
function sheet(id,go){const e=SM.get(id);if(!e)return;cur=id;$$('#tl button').forEach(b=>b.dataset.sheet===id?b.setAttribute('aria-current','true'):b.removeAttribute('aria-current'));
 const w=norm($('tq').value.trim()).split(/\s+/).filter(Boolean),hit=i=>w.length&&w.every(x=>e.n[i].includes(x))?' class="hit"':'',line=lnk;
 let h;if(e.k==='mix'){const m=e.m;h=`${m.p?`<img class="cov" src="i/m-${esc(m.id)}.webp" alt="Cover of ${esc(m.t)}">`:''}<h3>${esc(m.t)}</h3><p class="mt">Mix, ${day(m.d)}, ${mm(m.l)}</p><div class="lk">${m.p?`<button class="btn" data-play="${esc(m.id)}" data-l="Play this mix">Play this mix</button>`:''}<a href="${off(m)}">${m.p?'Mix page':'Listen'} on Off-Grid</a></div>${trs(m,hit)}`}
 else{const g=GM.get(e.g);h=`<h3>${esc(e.t)}</h3><p class="mt">${esc(g?.w||day(e.d))}${e.v?', '+esc(e.v):''}</p>${g?.g?.length?`<p>With ${esc(g.g.join(', '))}</p>`:''}<div class="lk">${g?.u?`<a href="https://arcane.city/events/${esc(g.u)}">Event on Arcane City</a>`:''}<button data-id="${esc(e.g)}">Open this gig</button></div><ol class="tr">${e.l.map((l,i)=>`<li${hit(i)}><span>${line(l)}</span></li>`).join('')}</ol>`}
 if(SHOWN&&innerWidth>1000&&SHOWN!==id)TZ.slices($('sheet'),$('sheet').parentNode,8);SHOWN=id;$('sheet').innerHTML=h;$('sheet').scrollTop=0;mark();ui();const f=$('sheet').querySelector('.hit');if(f&&innerWidth>1000)$('sheet').scrollTop=Math.max(0,f.offsetTop-160);if(go)see($(innerWidth>1000&&go!=='s'?'lists':'sheet'))}
$('tq').oninput=()=>{clearTimeout(TK);TK=setTimeout(find,120)};
$$('[data-tab]').forEach(b=>b.onclick=()=>{tab=b.dataset.tab;$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x===b));find()});

/* photos */
const PH=window.D.PH;let pi=0,tm;const cap=p=>{const g=GM.get(p.d);return[p.e,day(p.d)+(g?.v?', '+g.v:'')]};
const reel=PH.map((p,i)=>i).filter(i=>PH[i].w>=950&&PH[i].w>PH[i].h);let ri=Math.max(0,reel.findIndex(i=>PH[i].c));
function hole(){const p=PH[reel[ri]],m=$('fsi');if(m.naturalWidth)TZ.slices(m,$('fs0'));m.src='i/p'+p.n+'.webp';m.classList.remove('in');void m.offsetWidth;m.classList.add('in');const c=cap(p);$('fsc').textContent=c[0]+', '+p.d.slice(0,4);$('fs0').dataset.p=reel[ri]}
$('fp').onclick=()=>{ri=(ri+reel.length-1)%reel.length;hole()};$('fn').onclick=()=>{ri=(ri+1)%reel.length;hole()};
hole();if(!still)setInterval(()=>{if(!document.hidden&&!$('photos').classList.contains('off')&&!$('fs0').closest('.mach').matches(':hover,:focus-within')){ri=(ri+1)%reel.length;hole()}},4600);
function photo(i){pi=(i+PH.length)%PH.length;const p=PH[pi],g=GM.get(p.d),c=cap(p);if($('lb').open)TZ.slices($('li'),$('li').parentNode);$('li').src='i/p'+p.n+'.webp';$('li').width=p.w;$('li').height=p.h;$('li').alt=(p.c?'Cutups at the decks, ':'')+c.join(', ');
 $('lc').innerHTML=`<b>${esc(c[0])}</b>${esc(c[1])}<div>${`<button class="btn" data-id="${esc(p.d)}">Open this gig</button>`}${SM.has('g:'+p.d)?`<button class="btn alt" data-sheet="g:${esc(p.d)}">Tracklist</button>`:''}${g?.u?`<a href="https://arcane.city/events/${esc(g.u)}">Event on Arcane City</a>`:''}</div>`;if(!$('lb').open)$('lb').showModal()}
$('lx').onclick=()=>$('lb').close();$('lp').onclick=()=>photo(pi-1);$('ln').onclick=()=>photo(pi+1);$('lb').onclick=e=>{if(e.target===$('lb'))$('lb').close()};
$('lb').onkeydown=e=>{if(e.key==='ArrowLeft')photo(pi-1);if(e.key==='ArrowRight')photo(pi+1)};

/* year floor, posters, towns */
/* the descent: pick a crew to light only its rooms; a hovered room names itself */
{let hl='';const D=$('desc'),tip=$('tip');$$('[data-hl]').forEach(b=>b.onclick=()=>{hl=hl===b.dataset.hl?'':b.dataset.hl;D.dataset.on=hl;$$('[data-hl]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.hl===hl))});
D.addEventListener('pointerover',e=>{const t=e.target.closest('i[data-id]');if(!t){tip.hidden=true;return}const g=GM.get(t.dataset.id);if(!g)return;tip.innerHTML='<b>'+esc(g.t)+'</b>'+day(g.i)+(g.v?', '+esc(g.v):'');tip.hidden=false;const r=t.getBoundingClientRect(),q=D.getBoundingClientRect(),x=Math.min(Math.max(r.left-q.left,110),q.width-130);tip.style.left=x+'px';tip.style.top=(r.top-q.top)+'px'});D.addEventListener('pointerleave',()=>tip.hidden=true)}
function city(i){const [c,L]=window.D.CT[i];$$('[data-c]').forEach((b,k)=>b.setAttribute('aria-pressed',k===i));$('cp').innerHTML=`<h3>${esc(c)}</h3><ul>${L.map(([d,t])=>`<li><button data-id="${esc(d)}">${esc(t)}<small>${day(d)}</small></button></li>`).join('')}</ul>`}
city(0);{const m=document.querySelector('.mapw');m.scrollLeft=(m.scrollWidth-m.clientWidth)*.5}
/* the tab for the section you're in */
{const A_=$$('nav a').map(a=>[a,document.querySelector(a.hash)]),F_=document.querySelector('footer');let q=0,was=-1;const mark_=()=>{q=0;const h=innerHeight*.45;let k=-1;if(F_.getBoundingClientRect().top>h)A_.forEach(([,t],i)=>{if(t.getBoundingClientRect().top<=h)k=i});if(k===was)return;was=k;A_.forEach(([a],i)=>{if(i===k){a.setAttribute('aria-current','true');const n=a.parentNode;if(n.scrollWidth>n.clientWidth)n.scrollLeft=a.offsetLeft-n.clientWidth/2+a.offsetWidth/2}else a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{if(!q)q=requestAnimationFrame(mark_)},{passive:true});mark_()}

/* gig log */
let res=[],shown=0;const F={v:''},PAGE=40;
const place=e=>[e.v,e.c&&e.c!==e.v?e.c:''].filter(Boolean).join(', ')||'Pittsburgh';
function date(i){const [y,m,d]=i.slice(0,10).split('-').map(Number);return WD[new Date(y,m-1,d).getDay()]+', '+MO[m-1]+' '+d}
const row=e=>`<details id="g-${esc(e.i)}" data-i="${esc(e.i)}"><summary><span>${esc(e.w||date(e.i))}</span><b>${esc(e.t)}</b><span class="vn">${esc(place(e))}</span><span class="tag ${esc(e.k)}">${KN[e.k]||''}</span></summary></details>`;
function filt(){const w=norm($('q').value).split(/\s+/).filter(Boolean),k=$('fk').value,y=$('fy').value,s=$('fs').checked;
 res=G.filter(e=>(!k||e.k===k)&&(!y||e.i.startsWith(y))&&(!s||e.s)&&w.every(x=>e.h.includes(x)));shown=0;$('rows').textContent='';$('cnt').textContent=(res.length===1?'1 gig':res.length+' gigs')+(res.length&&res[0].i>ymd?', counting the one coming up':'');add()}
function add(n=PAGE){let h='',y=shown?res[shown-1].i.slice(0,4):'';for(const e of res.slice(shown,shown+n)){const q=e.i.slice(0,4);if(q!==y){h+=`<h3>${q}</h3>`;y=q}h+=row(e)}$('rows').insertAdjacentHTML('beforeend',h||(shown?'':'<p>No gigs match. Try fewer words or clear the filters.</p>'));shown=Math.min(res.length,shown+n);$('more').hidden=shown>=res.length}
function fill(d){if(d.dataset.f)return;d.dataset.f=1;const e=GM.get(d.dataset.i),th=e.th,ph=PH.map((p,i)=>[p,i]).filter(x=>x[0].d===e.i);
 d.insertAdjacentHTML('beforeend',`<div class="body">${th?`<div class="fly" role="img" aria-label="Part of the flyer" style="background-image:url(i/t${+th[0]}s.webp);background-position:${-th[1]*150}px ${-th[2]*200}px"></div>`:''}<div>${e.g?.length?`<p><b>With</b> ${esc(e.g.join(', '))}</p>`:''}${e.n?`<p>${esc(e.n)}</p>`:''}${e.b?'<p>Also helped put this one on.</p>':''}${!e.g?.length&&!e.n&&!th&&!e.s?'<p>Nothing else survives from this one.</p>':''}${e.u?`<p><a href="https://arcane.city/events/${esc(e.u)}">Event on Arcane City</a></p>`:''}${ph.length?`<div class="mini">${ph.map(([p,i])=>`<button data-p="${i}" aria-label="Open photo"><img src="i/q${p.n}.webp" alt="" loading="lazy"></button>`).join('')}</div>`:''}${e.s?`<button class="btn" data-sheet="g:${esc(e.i)}">See the ${e.s} tracks played</button>`:''}</div></div>`)}
$('rows').addEventListener('toggle',e=>{if(e.target.open)fill(e.target)},true);
function reset(){$('q').value='';$('fk').value='';$('fy').value='';$('fs').checked=false}
const go=()=>{filt();see($('log'))};
for(const i of['q','fk','fy','fs'])$(i).addEventListener('input',filt);$('f').onsubmit=e=>e.preventDefault();$('clr').onclick=()=>{reset();filt()};$('more').onclick=()=>add();

/* poke an idol or a monster */
$$('.peek canvas,.scene canvas,.logo,.fig canvas').forEach(b=>b.addEventListener('click',()=>{const c=b.matches('canvas')?b:b.querySelector('canvas');FX.poke(c);if(!still)c.animate([{transform:'none'},{transform:'translateY(-7px) rotate(-3deg) scale(1.04)'},{transform:'translateY(2px) rotate(3deg)'},{transform:'rotate(-2deg)'},{transform:'none'}],{duration:420,easing:'steps(6)'})}));
/* things in the dark that watch the pointer */
{const L=$$('.lurk');for(const l of L)for(let i=0;i<7;i++){const e=document.createElement('i'),s=.7+Math.random()*.8;e.style.cssText=`top:${6+i*13+Math.random()*5}%;${i%2?'right':'left'}:${.6+Math.random()*5}%;--s:${s.toFixed(2)};--d:${(-Math.random()*9).toFixed(1)}s`;e.innerHTML='<b></b><b></b>';l.append(e)}
let q=0;addEventListener('pointermove',e=>{if(q)return;q=requestAnimationFrame(()=>{q=0;for(const l of L){if(l.parentNode.classList.contains('off')||!l.offsetWidth)continue;for(const i of l.children){const r=i.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2,d=Math.hypot(x,y)||1;i.style.setProperty('--x',(x/d*3).toFixed(1)+'px');i.style.setProperty('--y',(y/d*3).toFixed(1)+'px')}}})},{passive:true})}

window.CV={esc,day,gig:i=>GM.get(i),sets:()=>SETS,playing:()=>want,pause,play:()=>play()};
/* one click handler for every cross link */
document.addEventListener('click',ev=>{const b=ev.target.closest('button,[data-id]');if(!b)return;const s=b.dataset;
 if(s.c!==undefined){city(+s.c);return}
 if(s.p!==undefined)return photo(+s.p);
 if(s.open){open_();shelf(true);return}
 if(s.tr)return shelf(true,s.tr);
 if(s.play){const m=MM.get(s.play);if(m)at===m&&want?pause():play(m);return}
 if(s.mix)return play(MM.get(s.mix),+s.at);
 if(s.a!==undefined){const pz=b.closest('#ps');if(pz)shelf(false);$('tq').value=s.a;tab='all';$$('[data-tab]').forEach(x=>x.setAttribute('aria-pressed',x.dataset.tab==='all'));const o=find();if(o.length&&!o.some(x=>x[0].id===cur))sheet((o.find(x=>x[1].length)||o[0])[0].id);else if(cur)sheet(cur);$('tl').scrollTop=0;if(b.closest('.sheet')||pz)see(document.querySelector('.brow'));return}
 if(s.sheet){if($('lb').open)$('lb').close();const inl=b.closest('#tl');if(b.closest('#ps'))shelf(false);if(!inl){$('tq').value='';find()}sheet(s.sheet,inl?(innerWidth>1000?0:1):'s');return}
 if(!G.length)return;
 if(s.y){reset();$('fy').value=s.y;go()}else if(s.k){reset();$('fk').value=s.k;go()}
 else if(s.id){if($('lb').open)$('lb').close();reset();$('fy').value=s.id.slice(0,4);filt();while(!$('g-'+s.id)&&shown<res.length)add();const d=$('g-'+s.id);if(d){d.open=true;see(d,{block:'center'})}}});
load('gigs.json').then(j=>{G=j.reverse();for(const e of G){GM.set(e.i,e);e.h=norm([e.t,e.v,e.c,e.n,(e.g||[]).join(' '),KN[e.k],e.i].join(' '))}filt()}).catch(()=>{$('cnt').textContent='The gig log didn’t load. Refresh the page to try again.'})
.then(()=>Promise.all([load('sets.json'),load('mixes.json')])).then(([s,m])=>{MIX=m;for(const x of m)MM.set(x.id,x);
 SETS=[...s.map(([i,l])=>{const g=GM.get(i)||{};return{id:'g:'+i,k:'gig',g:i,t:g.t||'Gig',v:g.v,d:i,l,h:norm([g.t,g.v,(g.g||[]).join(' '),i].join(' '))}}),...m.map(x=>({id:'m:'+x.id,k:'mix',m:x,t:x.t,d:x.d,l:x.r.map(r=>r[1]),h:norm(x.t+' mix '+x.g.join(' ')+' '+x.d)}))].sort((a,b)=>a.d<b.d?1:-1);
 for(const e of SETS){e.n=e.l.map(norm);SM.set(e.id,e)}shelfHTML();if($('pl').hidden===false&&!at)cue(list()[0]);find();sheet('m:phantasmagorie-illusions-xxiv')}).catch(()=>{$('tc').textContent='The tracklists didn’t load. Refresh the page to try again.'});
}

/* genre sign, "X to Y": one side changes at a time, for one to three turns, then the other side takes over. A click changes it at once */
{const g=document.getElementById('gen'),still=matchMedia('(prefers-reduced-motion:reduce)').matches,W=[...g.querySelectorAll('span')],L='Jungle|Darkwave|Drum & bass|Breakcore|Footwork|Techno|Goth|Dubstep|Witch house|Crunk|Industrial|Electro|Juke|Synthwave|Hardcore|EBM|Rave|Grime|Post-punk|Acid|Trap|Italo disco|Shoegaze|UK garage|Minimal wave|Ragga|IDM|Bashment|Hyperpop|Deathrock'.split('|');
let on=[0,1],bag=[],side=0,run=2,t,busy,c=0;
const fit=w=>{w.style.fontSize='';const m=g.clientWidth*(innerWidth<700?.94:.42);if(w.offsetWidth>m)w.style.fontSize=Math.floor(parseFloat(getComputedStyle(w).fontSize)*m/w.offsetWidth*10)/10+'px'};
const put=k=>{const w=W[k];w.innerHTML=[...L[on[k]]].map((x,i)=>'<u style="--i:'+i+'">'+(x==='&'?'&amp;':x===' '?'&nbsp;':x)+'</u>').join('');fit(w)};
const draw=()=>{if(!bag.length)bag=L.map((_,i)=>i).sort(()=>Math.random()-.5);const i=bag.findIndex(x=>!on.includes(x));return i<0?(bag=[],draw()):bag.splice(i,1)[0]};
const next=()=>{if(busy)return;if(!run){side=1-side;run=1+Math.floor(Math.random()*3)}run--;const k=side,w=W[k];on[k]=draw();const show=()=>{put(k)};
 if(still)return show();busy=1;w.classList.add('out');setTimeout(()=>{show();w.classList.remove('out','in');void w.offsetWidth;w.classList.add('in');busy=0},260)};
const arm=()=>{clearInterval(t);if(!still)t=setInterval(()=>{if(!document.hidden&&!g.matches(':hover,:focus-visible'))next()},2200)};
g.onclick=()=>{next();arm()};const all=()=>{put(0);put(1)};all();document.fonts?.ready.then(()=>W.forEach(fit));addEventListener('resize',()=>W.forEach(fit));arm()}
