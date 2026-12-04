// Letrero de mudanza: reemplaza el service worker antiguo, borra cachés y lleva al nuevo dominio.
self.addEventListener("install",function(){self.skipWaiting()});
self.addEventListener("activate",function(e){
  e.waitUntil((async function(){
    try{var k=await caches.keys();await Promise.all(k.map(function(n){return caches.delete(n)}))}catch(_){}
    try{await self.registration.unregister()}catch(_){}
    try{var c=await self.clients.matchAll({type:"window"});c.forEach(function(w){try{w.navigate("https://dreamsaverapp.com/")}catch(_){}})}catch(_){}
  })());
});
self.addEventListener("fetch",function(e){e.respondWith(fetch(e.request).catch(function(){return Response.redirect("https://dreamsaverapp.com/",302)}))});
