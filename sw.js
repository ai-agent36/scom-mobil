const cache='scom27-v1';
self.oninstall=e=>e.waitUntil(caches.open(cache).then(c=>c.addAll(['./','./index.html','./icon.png','./app.webmanifest'])).then(()=>self.skipWaiting()));
self.onactivate=e=>e.waitUntil(self.clients.claim());
self.onfetch=e=>{if(new URL(e.request.url).pathname.startsWith('/scom-mobil/'))e.respondWith(caches.open(cache).then(c=>c.match(e.request,{ignoreSearch:true})).then(x=>x||fetch(e.request)))};
