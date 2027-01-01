// 電波のない所でも遊べるように、最後に開いた版を手元に置く。
// つながる時は必ず新しい版を取りに行くので、古い版が残り続けることはない。
const BOX='zankou-1',FILES=['./','manifest.webmanifest','icon-180.png','icon-192.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(BOX).then(c=>c.addAll(FILES)).catch(()=>{}));self.skipWaiting()});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('zankou-')&&n!==BOX).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin)return;
 const here=new URL('./',self.registration.scope).pathname;if(!u.pathname.startsWith(here)||u.pathname.startsWith(here+'versions/'))return;
 const key=u.pathname===here||u.pathname===here+'index.html'?'./':e.request;
 const mine=()=>caches.match(key,{cacheName:BOX});
 const net=fetch(e.request,{cache:'no-cache'}).then(async r=>{const h={status:r.status,statusText:r.statusText,headers:r.headers};if(r.type!=='basic')return r;const b=await r.blob();if(r.ok&&!u.search){const c=await caches.open(BOX);e.waitUntil(c.put(key,new Response(b,h)))}return new Response(b,h)});
 const slow=new Promise(ok=>setTimeout(ok,4000)).then(mine).then(r=>r||net);
 e.respondWith(Promise.race([net.then(r=>r.ok?r:mine().then(c=>c||r),()=>mine().then(c=>c||Response.error())),slow]).catch(()=>Response.error()));
 e.waitUntil(net.catch(()=>{}))});
