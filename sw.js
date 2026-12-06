// 離線快取：每次都先向網站確認最新版（不吃瀏覽器的舊快取），沒網路時才用快取
const C='eng-review-v11';
const FILES=['./','./index.html','./lessons.js','./manifest.json','./icon-180.png','./icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(FILES)));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==C).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const same = new URL(e.request.url).origin===location.origin;
  const req = same ? fetch(e.request.url,{cache:'no-cache',credentials:'same-origin'}) : fetch(e.request);
  e.respondWith(req.then(r=>{const cp=r.clone();caches.open(C).then(c=>c.put(e.request,cp));return r;}).catch(()=>caches.match(e.request)));
});
