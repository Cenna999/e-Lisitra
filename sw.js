const V='elisitra-v5',F=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(F.map(u=>new Request(u,{cache:'reload'})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('elisitra-')&&x!=V).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const q=e.request;if(q.method!='GET'||new URL(q.url).origin!=location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(q).then(r=>r||fetch(q).then(n=>{if(n.ok)c.put(q,n.clone());return n}).catch(async()=>(q.mode=='navigate'&&await c.match('index.html'))||Response.error()))))});
