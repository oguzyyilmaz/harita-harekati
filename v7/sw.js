// Sayfa önce ağdan (hep güncel), dosyalar ve arazi karoları önbellekten.
const C='hh7-1';
self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hh7-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url);if(r.method!=='GET'||!/^https?:$/.test(u.protocol))return;
 const put=async s=>{if(s.ok||s.type==='opaque')(await caches.open(C)).put(r,s.clone());return s};
 if(r.mode==='navigate')return e.respondWith(fetch(r).then(put).catch(()=>caches.match(r,{ignoreSearch:true})));
 if(u.pathname.includes('elevation-tiles-prod')||u.hostname.endsWith('gstatic.com')||u.hostname.endsWith('googleapis.com')||(u.origin===location.origin&&u.search.startsWith('?v=')))return e.respondWith(caches.match(r).then(m=>m||fetch(r).then(put)));
 if(u.origin===location.origin)e.respondWith(fetch(r).then(put).catch(()=>caches.match(r)))});
