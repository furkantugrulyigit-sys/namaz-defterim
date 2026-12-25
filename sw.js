const C='namaz-v3',A=['./','index.html','ayet.js','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A.map(x=>new Request(x,{cache:'reload'})))))});
// Eski sürümden geçiliyorsa açık sayfayı bir kez yeniler ki yeni sürüm hemen görünsün.
self.addEventListener('activate',e=>e.waitUntil((async()=>{const old=(await caches.keys()).filter(x=>x.startsWith('namaz-')&&x!==C);await Promise.all(old.map(x=>caches.delete(x)));await self.clients.claim();
 if(old.length)for(const w of await self.clients.matchAll({type:'window'}))w.navigate(w.url).catch(()=>{})})()));
const put=(q,r)=>{if(r.ok||r.type==='opaque'){const k=r.clone();caches.open(C).then(c=>c.put(q,k)).catch(()=>{})}return r};
// Önce ağ (güncelleme gelsin), 3 saniyede yanıt yoksa kayıtlı kopya.
self.addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET')return;
 const font=/^fonts\.(googleapis|gstatic)\.com$/.test(u.host);if(!font&&u.origin!==location.origin)return;
 const hit=()=>caches.match(q,{ignoreSearch:!font}).then(r=>r||(q.mode==='navigate'?caches.match('./'):undefined));
 if(font){e.respondWith(hit().then(r=>r||fetch(q).then(x=>put(q,x))));return}
 const net=fetch(q.url,{cache:'no-cache'}).then(r=>put(q,r));net.catch(()=>{});
 e.respondWith(Promise.race([net,new Promise((_,no)=>setTimeout(no,3000))]).catch(()=>hit().then(r=>r||net)))});
