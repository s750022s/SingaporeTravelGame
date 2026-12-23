// 先用手機裡存的版本開啟；有網路時在背景更新，下次開啟生效。紀錄不存在這裡，更新不會動到進度。
const C='sg-hex-map',F=['./','manifest.webmanifest','icon-192.png','icon-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F)).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
 const q=e.request;if(q.method!=='GET'||!q.url.startsWith(self.registration.scope))return;
 const key=q.mode==='navigate'?'./':q;
 const net=caches.open(C).then(c=>fetch(key,{cache:'no-cache'}).then(r=>r.ok?c.put(key,r.clone()).then(()=>r):r));
 e.waitUntil(net.catch(()=>{}));
 e.respondWith(caches.open(C).then(c=>c.match(key)).then(r=>r||net));
});
