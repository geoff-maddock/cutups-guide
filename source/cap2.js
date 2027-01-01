const fs=require('fs'),{chromium}=require('/opt/node22/lib/node_modules/playwright');(async()=>{const b=await chromium.launch({args:['--use-angle=swiftshader','--enable-unsafe-swiftshader']});
const p=await b.newPage({viewport:{width:1440,height:820},reducedMotion:'reduce'});await p.goto('http://127.0.0.1:8127/');await p.waitForFunction(()=>[...document.querySelectorAll('#logo canvas')].every(c=>c.__fx&&c.__fx.on));
const r=await p.evaluate(()=>[...document.querySelectorAll('#logo canvas')].map(c=>{c.style.width='264px';c.style.height='340px';c.__fx.nb=1;c.__fx.d=1;c.__fx.n=c.dataset.fx;FX.draw(c.__fx,1);return c.toDataURL()}));
r.forEach((u,i)=>fs.writeFileSync(`cap/l${i}-0-night.png`,Buffer.from(u.split(',')[1],'base64')));await b.close()})()
