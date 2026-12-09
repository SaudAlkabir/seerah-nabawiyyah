const V='seerah-v10';
const SHELL=['./','index.html','app.css?v=7','app.js?v=10','map.js?v=2','data.js?v=2','icon.svg','manifest.webmanifest','og-image.jpg','journey-landscape.svg'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(V).then(c=>c.addAll(SHELL)).catch(()=>{}))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>/^seerah-v\d+$/.test(k)&&k!==V).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;
 e.respondWith((r.mode==='navigate'?fetch(r,{cache:'no-cache'}):fetch(r)).then(res=>{if(res.ok&&(r.url.startsWith(self.location.origin)||r.url.includes('fonts.g'))){const cp=res.clone();caches.open(V).then(c=>c.put(r,cp))}return res}).catch(()=>caches.match(r,{ignoreSearch:false}).then(m=>m||caches.match('index.html'))))});
