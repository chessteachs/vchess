const C='bc2';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  const cacheable=u.origin===location.origin||u.hostname==='cdn.jsdelivr.net';
  if(!cacheable)return;
  e.respondWith(caches.open(C).then(async c=>{
    if(u.origin===location.origin){
      try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
      catch(_){return(await c.match(e.request))||Response.error()}
    }
    const h=await c.match(e.request);if(h)return h;
    const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r;
  }));
});
