// Busca na rede primeiro e usa o cache se estiver sem internet
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  e.respondWith(fetch(e.request).then(r=>{const copia=r.clone();caches.open('arena').then(c=>c.put(e.request,copia));return r}).catch(()=>caches.match(e.request)));
});
