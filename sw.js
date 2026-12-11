// Offline-Speicher für „Nächster Track“: App läuft nach dem ersten Öffnen auch ohne Internet.
const CACHE='nt-v2';
const FILES=['./','index.html','manifest.webmanifest','icon-64.png','icon-180.png','icon-192.png','icon-512.png','icon-maskable.png','archivo.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  // Netz zuerst (immer die neueste Version), bei fehlendem Internet aus dem Speicher
  e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open(CACHE).then(k=>k.put(r,c))}return res}).catch(()=>caches.match(r).then(m=>m||caches.match('index.html'))))});
