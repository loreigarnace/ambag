// Offline copy of Ambag. Only Ambag's own files are kept here, never anyone's records.
const APP='ambag-app-17a49f8943',MEDIA='ambag-media-44a12cfe44',FONT='ambag-font-1';
const CORE=["", "rates.json", "manifest.webmanifest"],PICS=["img/bir.png", "img/coin-light.webp", "img/coin.webp", "img/gsis.png", "img/i/baby.webp", "img/i/bed.webp", "img/i/calendar.webp", "img/i/call.webp", "img/i/candle.webp", "img/i/card.webp", "img/i/check.webp", "img/i/clock.webp", "img/i/coin.webp", "img/i/doctor.webp", "img/i/form.webp", "img/i/grow.webp", "img/i/health.webp", "img/i/house.webp", "img/i/id.webp", "img/i/jar.webp", "img/i/laptop.webp", "img/i/lock.webp", "img/i/mail.webp", "img/i/number.webp", "img/i/office.webp", "img/i/pay.webp", "img/i/people.webp", "img/i/person.webp", "img/i/phone.webp", "img/i/receipt.webp", "img/i/rest.webp", "img/i/search.webp", "img/i/selfie.webp", "img/i/storm.webp", "img/i/tool.webp", "img/i/upload.webp", "img/i/warn.webp", "img/i/wheel.webp", "img/i/work.webp", "img/intro.webp", "img/l/baby.webp", "img/l/bed.webp", "img/l/calendar.webp", "img/l/call.webp", "img/l/candle.webp", "img/l/card.webp", "img/l/check.webp", "img/l/clock.webp", "img/l/coin.webp", "img/l/doctor.webp", "img/l/form.webp", "img/l/grow.webp", "img/l/health.webp", "img/l/house.webp", "img/l/id.webp", "img/l/jar.webp", "img/l/laptop.webp", "img/l/lock.webp", "img/l/mail.webp", "img/l/number.webp", "img/l/office.webp", "img/l/pay.webp", "img/l/people.webp", "img/l/person.webp", "img/l/phone.webp", "img/l/receipt.webp", "img/l/rest.webp", "img/l/search.webp", "img/l/selfie.webp", "img/l/storm.webp", "img/l/tool.webp", "img/l/upload.webp", "img/l/warn.webp", "img/l/wheel.webp", "img/l/work.webp", "img/pagibig.png", "img/philhealth.png", "img/sss.png", "three.module.min.js", "icon-180.png", "icon-192.png", "icon-512.png", "icon-mask.png"];
let slow=0;
const base=new URL('./',self.location).href,fill=async(name,files,how)=>{const c=await caches.open(name),have=new Set((await c.keys()).map(r=>r.url)),need=files.filter(f=>!have.has(base+f));await Promise.all(need.map(async f=>{const r=await fetch(new Request(base+f,{cache:how}));if(!r.ok)throw new Error(f);await c.put(base+f,r)}))};
self.addEventListener('install',e=>e.waitUntil(fill(APP,CORE,'reload').then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('ambag-')&&![APP,MEDIA,FONT].includes(x)).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(e,name,key,r)=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(name).then(x=>x.put(key,c)).catch(()=>{}))}return r};
const kept=async(name,key)=>(await caches.open(name)).match(key);
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
if(u.host==='fonts.googleapis.com'||u.host==='fonts.gstatic.com'){e.respondWith(kept(FONT,q.url).then(h=>h||fetch(q).then(r=>put(e,FONT,q.url,r))));return}
if(!q.url.startsWith(base))return;
let f=u.pathname.slice(new URL(base).pathname.length);if(q.mode==='navigate'&&(f===''||f==='index.html'))f='';
const key=base+f;
// page and rates: newest first, the kept copy when offline or slow (one wait, not one per file)
if(CORE.includes(f)){const done={};e.waitUntil(new Promise(z=>done.z=z));e.respondWith((async()=>{const net=fetch(key,{cache:'no-cache'}).then(r=>put(e,APP,key,r)).finally(()=>done.z()),hit=await kept(APP,key);if(!hit)return net;
let got=false;const ok=net.then(r=>{got=true;slow=0;return r.ok?r:hit},()=>{got=true;return hit});return Promise.race([ok,new Promise(z=>setTimeout(()=>{if(!got)slow=Date.now();z(hit)},Date.now()-slow<2e4?0:2500))])})());
return}
if(PICS.includes(f))e.respondWith(kept(MEDIA,key).then(h=>h||fetch(q).then(r=>put(e,MEDIA,key,r))))});
// the page asks for this a moment after it opens: stores the pictures once, and refills anything that was cleared
self.addEventListener('message',e=>{if(e.data==='fill')e.waitUntil(Promise.all([fill(APP,CORE,'no-cache'),fill(MEDIA,PICS,'no-cache')]).catch(()=>{}))});
