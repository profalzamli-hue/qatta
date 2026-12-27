/* الشبكة أولًا، والنسخة المحفوظة عند انقطاعها. بيانات الرحلة لا تمر من هنا: هي في الجهاز والرابط */
const C='qatta-22';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(['./','manifest.webmanifest','icon-192.png','brand/favicon.svg'])))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==C&&x.startsWith('qatta-')).map(x=>caches.delete(x)))).then(()=>clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!(u.origin===location.origin||/^fonts\.(googleapis|gstatic)\.com$/.test(u.host)))return;
 e.respondWith((r.mode==='navigate'?fetch(r.url,{cache:'no-cache'}):fetch(r)).then(x=>{if(x.ok){const y=x.clone();e.waitUntil(caches.open(C).then(c=>c.put(r.mode==='navigate'&&u.pathname.endsWith('/')?'./':r,y)))}return x}).catch(async()=>await caches.match(r,{ignoreSearch:r.mode==='navigate'})||(r.mode==='navigate'?await caches.match('./'):null)||Response.error()))});
/* تذكير يوم الراتب: الإشارة فارغة، والنص كتبه التطبيق في هذا الجوال */
self.addEventListener('push',e=>e.waitUntil((async()=>{let n={};try{const r=await(await caches.open('note-qatta')).match('./note');if(r)n=await r.json()}catch{}
 await self.registration.showNotification(n.t||'قَطّة: يوم الراتب',{body:n.b||'حان نصيب الرحلة من الراتب.',icon:'icon-192.png',lang:'ar',dir:'rtl',tag:'payday'})})()));
self.addEventListener('notificationclick',e=>{e.notification.close();e.waitUntil(clients.matchAll({type:'window'}).then(L=>L.length?L[0].focus():clients.openWindow('./')))});
