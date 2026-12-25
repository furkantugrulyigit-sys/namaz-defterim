const C='namaz-v2',A=['./','index.html','ayet.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('namaz-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
const put=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return r};
// Önce ağ (güncelleme gelsin), 3 saniyede yanıt yoksa kayıtlı kopya.
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(!font&&u.origin!==location.origin)return;
 const hit=()=>caches.match(q,{ignoreSearch:!font}).then(r=>r||(q.mode==='navigate'?caches.match('./'):undefined));
 if(font){e.respondWith(hit().then(r=>r||fetch(q).then(x=>put(q,x))));return}
 const net=fetch(q).then(r=>put(q,r));net.catch(()=>{});
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>hit().then(r=>r||net)))});
