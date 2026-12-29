const C='time-v3';
const F=['./','index.html','manifest.json','icon2-192.png','icon2-512.png'];
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('time-')&&n!==C).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
// Abre al instante desde el teléfono y, si hay internet, actualiza para la próxima vez
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;
  e.respondWith(caches.open(C).then(async c=>{
    const old=await c.match(e.request,{ignoreSearch:true});
    const net=fetch(e.request).then(r=>{if(r.ok)c.put(e.request,r.clone());return r}).catch(()=>old);
    if(old){e.waitUntil(net);return old}
    return net;
  }));
});
