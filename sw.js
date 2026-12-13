const BUILD="6.2.67",CACHE="endulus-"+BUILD;
const root=new URL(self.registration.scope);
const absolute=path=>new URL(path,root).href;
const CORE=["./","./index.html","./manifest.webmanifest","./icon.svg","./app-v6.js?v="+BUILD,"./roadbook.css?v="+BUILD,"./october/","./october/index.html","./october/guide.html","./refresh.html"];
self.addEventListener("install",event=>event.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(p=>new Request(absolute(p),{cache:"reload"})))).then(()=>self.skipWaiting())));
self.addEventListener("activate",event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith("endulus-")&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
const shellPaths=new Set(CORE.map(p=>new URL(p,root).pathname));
self.addEventListener("fetch",event=>{
 const req=event.request,url=new URL(req.url);
 if(req.method!=="GET"||url.origin!==root.origin||!url.pathname.startsWith(root.pathname))return;
 event.respondWith((async()=>{
  const cache=await caches.open(CACHE);
  // One cache per release: serve matching HTML, JS and CSS together.
  if(req.mode==="navigate"&&shellPaths.has(url.pathname)){
   let path=url.pathname;
   if(path===root.pathname+"index.html")path=root.pathname;
   const cached=await cache.match(new URL(path,root.origin).href);
   if(cached)return cached;
  }
  const exact=await cache.match(req);
  if(exact)return exact;
  // Unknown versions must use network rather than a mismatched old script.
  try{return await fetch(req)}catch(error){
   if(req.mode==="navigate")return new Response("Çevrimdışı: bu sayfa önceden indirilmedi.",{status:503,headers:{"Content-Type":"text/plain;charset=utf-8"}});
   return new Response("",{status:503});
  }
 })());
});
