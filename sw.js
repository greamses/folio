// Folio no longer keeps an offline copy. This clears any copy an older version saved, then reloads open tabs.
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const k of await caches.keys())await caches.delete(k);
  await self.clients.claim();
  const tabs=await self.clients.matchAll({type:'window'});
  await self.registration.unregister();
  for(const t of tabs)t.navigate(t.url).catch(()=>{});
})()));
