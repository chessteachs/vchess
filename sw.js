const C='bc4',SF='https://unpkg.com/stockfish@19.0.1/bin/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  let req=e.request,own=u.origin===location.origin;
  if(own&&u.pathname.includes('/sf/')){req=new Request(SF+u.pathname.split('/sf/')[1]);own=false}
  else if(!own&&u.hostname!=='cdn.jsdelivr.net'&&u.hostname!=='unpkg.com')return;
  e.respondWith(caches.open(C).then(async c=>{
    if(own){
      try{const r=await fetch(req);if(r.ok)c.put(req,r.clone());return r}
      catch(_){return(await c.match(req))||Response.error()}
    }
    const h=await c.match(req);if(h)return h;
    const r=await fetch(req);if(r.ok||r.type==='opaque')c.put(req,r.clone());return r;
  }));
});
