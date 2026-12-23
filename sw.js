// Rechecks every file with the server, so updates show at once.
// Opens Folio without a connection. Always prefers the newest version when online.
const C='folio-6',FILES=['./','manifest.webmanifest','icons/icon-192.png','icons/icon-512.png','fa/css/fontawesome.min.css','fa/css/brands.min.css','fa/webfonts/fa-brands-400.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||new URL(r.url).origin!==location.origin)return;
  e.respondWith(fetch(r.url,{cache:'no-cache'}).then(x=>{if(x.ok){const y=x.clone();caches.open(C).then(c=>c.put(r,y))}return x}).catch(()=>caches.match(r).then(m=>m||caches.match('./'))))});
