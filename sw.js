const C='workers-v13';
const FILES=['./','index.html','manifest.json','icon-192.png','logo.png','fonts/fonts.css','fonts/Tajawal-400-arabic.woff2','fonts/Tajawal-400-latin.woff2','fonts/Tajawal-500-arabic.woff2','fonts/Tajawal-500-latin.woff2','fonts/Tajawal-700-arabic.woff2','fonts/Tajawal-700-latin.woff2','fonts/Amiri-700-arabic.woff2','fonts/Amiri-700-latin.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C).map(x=>caches.delete(x)))));self.clients.claim()});
self.addEventListener('fetch',e=>{if(e.request.method!=='GET')return;e.respondWith(fetch(e.request).then(r=>{const c=r.clone();caches.open(C).then(x=>x.put(e.request,c));return r}).catch(()=>caches.match(e.request).then(r=>r||caches.match('index.html'))))});
