const CACHE="nomad-shell-v5";
const SHELL=["/offline.html","/styles.css","/app.mjs","/account.mjs","/account-data.mjs","/vendor/supabase.js","/catalog.mjs","/provinces.mjs","/i18n.mjs","/map-outline.mjs","/assets/steppe.webp","/manifest.webmanifest","/icons/icon-192.png","/icons/icon-512.png","/icons/maskable-512.png","/icons/apple-touch-icon.png"];
self.addEventListener("install",event=>{
  event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(SHELL.map(url=>new Request(url,{cache:"reload"})));await self.skipWaiting();})());
});
self.addEventListener("activate",event=>{
  event.waitUntil((async()=>{const keys=await caches.keys();await Promise.all(keys.filter(k=>k.startsWith("nomad-shell-")&&k!==CACHE).map(k=>caches.delete(k)));await self.clients.claim();})());
});
self.addEventListener("fetch",event=>{
  const req=event.request,url=new URL(req.url);
  if(req.method!=="GET"||url.origin!==self.location.origin||url.pathname.startsWith("/api/")||req.headers.has("authorization")||url.pathname==="/sw.js")return;
  if(req.mode==="navigate"){
    if(url.pathname!=="/" && url.pathname!=="/offline.html")return;
    event.respondWith(fetch(req).catch(async()=>await caches.match("/offline.html",{cacheName:CACHE})||new Response("Офлайн мэдээлэл байхгүй.",{status:503,headers:{"Content-Type":"text/plain; charset=utf-8"}})));return;
  }
  if(SHELL.includes(url.pathname)){
    event.respondWith((async()=>await caches.match(url.pathname,{cacheName:CACHE})||fetch(req))());
  }
});

