'use strict';
const shell='math20-shell-1',base=new URL('./',self.location.href).href;
self.addEventListener('install',ev=>ev.waitUntil((async()=>{
 const cache=await caches.open(shell);
 const r=await fetch(base,{cache:'reload',credentials:'omit'});
 if(!r.ok||!(await r.clone().text()).includes('id="gate"'))throw Error('unavailable');
 await cache.put(base,r);
 await self.skipWaiting();
})()));
self.addEventListener('activate',ev=>ev.waitUntil(self.clients.claim()));
self.addEventListener('fetch',ev=>{
 const u=new URL(ev.request.url);u.hash='';u.search='';
 if(ev.request.mode!=='navigate'||(u.href!==base&&u.href!==base+'index.html'))return;
 ev.respondWith((async()=>{
 const stored=await (await caches.open(shell)).match(base);
 return stored||fetch(ev.request)
 })())
});
