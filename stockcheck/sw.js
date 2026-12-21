// 앱 껍데기용 (설치 조건). 껍데기 파일만 저장해 두고, 앱 화면은 항상 인터넷에서 새로 불러옴
var CACHE = 'poomgo-stockcheck-v1221';
var FILES = ['./', 'index.html', 'manifest.json', 'icon-192.png', 'icon-512.png', 'icon-180.png'];
self.addEventListener('install', function (e) { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(FILES); })); });
self.addEventListener('activate', function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); })); }));
  self.clients.claim();
});
self.addEventListener('fetch', function (e) {
  var u = new URL(e.request.url);
  if (u.origin !== location.origin) return;            // 구글(앱 화면)은 건드리지 않음
  e.respondWith(fetch(e.request).catch(function () { return caches.match(e.request); }));
});
