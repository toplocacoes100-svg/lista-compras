const C='lista-v2';
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','index.html','manifest.webmanifest','icon-192.png'])));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x))))));self.clients.claim()});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const own=new URL(e.request.url).origin===location.origin;
  const put=r=>{if(r&&(r.ok||r.type==='opaque')){const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp))}return r};
  // arquivos do app: internet primeiro (pega atualizações), cache se estiver offline
  if(own){e.respondWith(fetch(e.request).then(put).catch(()=>caches.match(e.request)));return}
  // bibliotecas externas: cache primeiro
  e.respondWith(caches.match(e.request).then(hit=>hit||fetch(e.request).then(put)));
});
