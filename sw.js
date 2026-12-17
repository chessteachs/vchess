const C='bc5',SF='https://unpkg.com/stockfish@19.0.1/bin/';
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(clients.claim()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url),own=u.origin===location.origin;
  if(own&&u.pathname.includes('/sf/')){
    const key=SF+u.pathname.split('/sf/')[1];
    e.respondWith(caches.open(C).then(async c=>{
      let r=await c.match(key);
      if(!r){r=await fetch(key);if(!r.ok)return r;c.put(key,r.clone())}
      return new Response(r.body,{headers:{'Content-Type':key.endsWith('.wasm')?'application/wasm':'text/javascript'}});
    }));
    return;
  }
  if(!own&&u.hostname!=='cdn.jsdelivr.net'&&u.hostname!=='unpkg.com')return;
  e.respondWith(caches.open(C).then(async c=>{
    if(own){
      try{const r=await fetch(e.request);if(r.ok)c.put(e.request,r.clone());return r}
      catch(_){return(await c.match(e.request))||Response.error()}
    }
    const h=await c.match(e.request);if(h)return h;
    const r=await fetch(e.request);if(r.ok||r.type==='opaque')c.put(e.request,r.clone());return r;
  }));
});
