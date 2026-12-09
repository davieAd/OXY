/* OXY service worker: offline shell. VERSION is stamped on each build. */
const VERSION='oxy-v30',SHELL=['./','index.html','admin.html','manifest.webmanifest','icon.svg','icon-180.png','icon-192.png','icon-512.png','icon-maskable-512.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>Promise.all(SHELL.map(x=>c.add(x).catch(()=>{})))).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==VERSION).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
const timeout=(p,ms)=>Promise.race([p,new Promise((_,j)=>setTimeout(j,ms))]);
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET')return;const u=new URL(r.url);
 const html=r.mode==='navigate'||/\.(html)$/.test(u.pathname)||u.pathname.endsWith('/');
 if(u.origin===location.origin&&html){
  e.respondWith(timeout(fetch(new Request(r,{cache:'no-store'})),5000).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r.mode==='navigate'?'index.html':r,cp)).catch(()=>{})}return res}).catch(()=>caches.match(r.mode==='navigate'?'index.html':r).then(h=>h||caches.match('index.html'))));return}
 if(u.origin===location.origin||/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.match(r).then(h=>{const n=fetch(r).then(res=>{if(res&&res.ok){const cp=res.clone();caches.open(VERSION).then(c=>c.put(r,cp)).catch(()=>{})}return res}).catch(()=>h);return h||n}))}});

self.addEventListener('push',e=>{let d={};try{d=e.data?e.data.json():{}}catch(x){d={body:e.data&&e.data.text()}}
 e.waitUntil((async()=>{const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});
  await self.registration.showNotification(d.title||'Oxygen Worship',{body:d.body||'',icon:'icon-192.png',badge:'icon-192.png',tag:d.tag||'oxy-chat',renotify:true,data:{url:d.url||'./#chat'}})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const u=(e.notification.data&&e.notification.data.url)||'./#chat';
 e.waitUntil((async()=>{const cl=await self.clients.matchAll({type:'window',includeUncontrolled:true});for(const c of cl){if('focus' in c){try{await c.focus();if('navigate' in c)await c.navigate(u)}catch(x){}return}}return self.clients.openWindow(u)})())});
