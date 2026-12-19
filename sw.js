const CACHE='jana-v15';
const FILES=['./','./index.html','./logo.webp','./legal.html','./ai.html','./manifest.json','./assets/icon-192.png','./assets/icon-512.png','./assets/jana-knitting.jpg','./assets/jana-sewing.jpg','./assets/jana-swan-lily-cat.jpg','./assets/jana-pixel-strawberry-cat.jpg','./assets/jana-pixel-sword-hearts.jpg','./assets/jana-pixel-flowers.jpg','./assets/jana-anime-girls.jpg','./assets/jana-sketches-cake-kitty.jpg','./assets/jana-knitting-closeup.jpg','./assets/jana-sewn-shirt-26.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request)))});
