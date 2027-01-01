/* Transitions: long jumps are covered by jaws, a gate, a dying lantern, hands or a scissor cut. Short ones just scroll. With reduced motion, none of this runs. */
window.TZ=(()=>{
const still=matchMedia('(prefers-reduced-motion:reduce)').matches,$=i=>document.getElementById(i),$$=s=>[...document.querySelectorAll(s)];
const z=$('tz'),KIND={top:'jaws',bio:'jaws',nights:'gate',years:'iris',photos:'hand',lists:'snip',away:'iris',bill:'hand',log:'jaws'},IN=340,HOLD=110,OUT=420;
let goal=null,busy=0,t0=0;
const jump=()=>{const g=goal;goal=null;if(g)g()};
function cover(kind,go){goal=go;if(still){jump();return}if(busy===2){jump();return}if(busy)return;busy=1;clearTimeout(t0);z.className=kind+' in';
 t0=setTimeout(()=>{busy=2;z.classList.add('shut');jump();t0=setTimeout(()=>{z.className=kind+' out';busy=3;t0=setTimeout(()=>{z.className='';busy=0;if(goal)jump()},OUT)},HOLD)},IN)}
const kindOf=e=>KIND[(e.closest('section,header')||e).id]||'jaws';
/* returns true if it took the jump */
function to(e,o={}){const r=e.getBoundingClientRect(),d=o.block==='center'?r.top+r.height/2-innerHeight/2:r.top;if(still||Math.abs(d)<innerHeight*1.3)return false;cover(kindOf(e),()=>e.scrollIntoView({...o,behavior:'instant'}));return true}
document.addEventListener('click',ev=>{const a=ev.target.closest('a[href^="#"]');if(!a||ev.defaultPrevented||ev.button||ev.metaKey||ev.ctrlKey||ev.shiftKey)return;const e=document.querySelector(a.getAttribute('href'));if(!e||!to(e))return;ev.preventDefault();e.tabIndex=-1;e.style.outline='none';e.focus({preventScroll:true})});

/* the cut-up: the old picture or page is sliced into strips that slide away from the new one */
function slices(el,box,n=7){if(still||!el.offsetWidth||document.hidden||!el.animate)return;box.querySelectorAll('.cutv').forEach(x=>x.remove());
 const cut=[[0,0]];for(let i=1;i<n;i++){const y=(i+(Math.random()-.5)*.8)*100/n,s=(Math.random()-.5)*13;cut.push([y-s,y+s])}cut.push([100,100]);
 for(let i=0;i<n;i++){const c=el.cloneNode(true),a=cut[i],b=cut[i+1];c.removeAttribute('id');c.removeAttribute('tabindex');c.removeAttribute('aria-live');c.setAttribute('aria-hidden','true');c.inert=true;c.classList.remove('in');c.classList.add('cutv');c.style.clipPath=`polygon(0 ${a[0]}%,100% ${a[1]}%,100% ${b[1]+.3}%,0 ${b[0]+.3}%)`;box.append(c);c.scrollTop=el.scrollTop;
  const d=i%2?1:-1;c.animate([{transform:'none'},{transform:`translateX(${d*3}%) rotate(${d*.5}deg)`,offset:.3},{transform:`translateX(${d*106}%) rotate(${d*5}deg)`}],{duration:380+i*26,delay:i*18,easing:'steps(9)',fill:'both'}).onfinish=()=>c.remove()}}

/* battle wipe before a fight */
function wipe(go){if(still){go();return}cover('wipe',go)}

/* things arrive the first time they're scrolled to */
if(!still&&'IntersectionObserver'in window){const io=new IntersectionObserver(L=>{let k=0;for(const l of L)if(l.isIntersecting){l.target.style.setProperty('--i',Math.min(k++,14));l.target.classList.add('in');io.unobserve(l.target)}},{rootMargin:'0px 0px -7% 0px'});
 const R={tear:'.band',rise:'.nic canvas',draw:'.sword',light:'.rm',pop:'.mons li,.inv li,.slots button',peep:'.peek canvas',drop:'.map .ct',grow:'.hands',bite:'.jaw',dev:'.wall li',stamp:'.seal,.god h3,.plate'};
 for(const k in R)$$(R[k]).forEach(e=>{e.classList.add('rv','v-'+k);io.observe(e)})}
return{to,cover,slices,wipe}})();
