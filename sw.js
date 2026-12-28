const CORE=["./","index.html","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css","https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js","https://cdn.jsdelivr.net/npm/leaflet-rotate@0.2.8/dist/leaflet-rotate-src.js"];
self.addEventListener("install",e=>{self.skipWaiting();e.waitUntil(caches.open("sg").then(c=>c.addAll(CORE)))});
self.addEventListener("activate",e=>e.waitUntil(clients.claim()));
self.addEventListener("fetch",e=>{const q=e.request;if(q.method!="GET"||q.url.includes("open-meteo"))return;
 const page=q.mode=="navigate";
 e.respondWith(caches.open("sg").then(async c=>{
  const hit=await c.match(q);if(hit&&!page)return hit;
  try{const res=await fetch(q);if(res.ok)c.put(q,res.clone());return res}
  catch(err){return hit||(page&&await c.match("index.html"))||Response.error()}}))});
