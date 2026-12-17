const C='bc1',SF='https://cdn.jsdelivr.net/npm/stockfish@16.0.0/src/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);let req=e.request,key=u.href,own=u.origin===location.origin;
  if(own&&u.pathname.includes('/sf/')){key=SF+u.pathname.split('/sf/')[1];req=new Request(key);own=false}
  else if(!own&&u.hostname!=='cdn.jsdelivr.net')return;
  e.respondWith(caches.open(C).then(async c=>{
    if(own){try{const r=await fetch(req);if(r.ok)c.put(key,r.clone());return r}catch(_){return(await c.match(key))||Response.error()}}
    const h=await c.match(key);if(h)return h;
    const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(key,r.clone());return r}));
});
