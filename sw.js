/* الشبكة أولًا، والنسخة المحفوظة عند انقطاعها. بيانات الرحلة لا تمر من هنا: هي في الجهاز والرابط */
const C='qatta-10';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','brand/favicon.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('qatta-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 e.respondWith((r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'&&u.pathname.endsWith('/')?'./':r,y)))}return x}).catch(async()=>await caches.match(r.mode==='navigate'?'./':r)||Response.error()))});
