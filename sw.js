self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){ e.waitUntil(self.clients.claim()); });
self.addEventListener('fetch', function(e){
  // Firebase / API কল কখনো ক্যাশ করবে না, শুধু পেজ/আইকন ক্যাশ করবে
  var url = e.request.url || '';
  if(url.indexOf('firestore.googleapis.com')>=0 || url.indexOf('googleapis.com')>=0){ return; }
  e.respondWith(
    caches.open('ideal-v1').then(function(cache){
      return fetch(e.request).then(function(res){
        if(e.request.method==='GET' && res && res.status===200){ cache.put(e.request, res.clone()); }
        return res;
      }).catch(function(){ return cache.match(e.request); });
    })
  );
});
