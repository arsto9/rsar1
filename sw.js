const CACHE="sitscan-v18";
const FILES=["./","./index.html","./manifest.json","./icon-192.png","./icon-512.png"];
self.addEventListener("install",e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)));self.skipWaiting()});
self.addEventListener("activate",e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x!==CACHE).map(x=>caches.delete(x)))).then(()=>self.clients.claim()))});
// the page itself: network first (so an update on GitHub shows at once), cache when offline; other files: cache first
self.addEventListener("fetch",e=>{const r=e.request;if(r.method!=="GET")return;
 const isPage=r.mode==="navigate"||r.url.endsWith("/")||r.url.endsWith(".html");
 if(isPage){e.respondWith(fetch(r).then(res=>{const c=res.clone();caches.open(CACHE).then(ca=>ca.put(r,c));return res}).catch(()=>caches.match(r).then(x=>x||caches.match("./index.html"))));return}
 e.respondWith(caches.match(r).then(x=>x||fetch(r)))});
