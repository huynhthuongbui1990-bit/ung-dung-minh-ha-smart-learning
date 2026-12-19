// Service worker: lưu toàn bộ ứng dụng để học ngoại tuyến. Đổi VERSION khi cập nhật nội dung.
const VERSION = 'mh-v1.4.0';
const FILES = ['./', './index.html', './manifest.webmanifest', './css/app.css',
  './data/config.js', './data/bank-toan.js', './data/bank-tieng-viet.js', './data/lessons-toan.js', './data/lessons-tieng-viet.js', './data/lessons-khac.js', './data/bank-khac.js', './data/lessons-ta.js', './data/bank-ta.js',
  './js/store.js', './js/xlsx.js', './js/ui.js', './js/questions.js', './js/app.js',
  './icons/icon-192.png', './icons/icon-512.png', './icons/icon-maskable-512.png', './icons/apple-touch-icon.png'];
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== VERSION).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(hit => hit || fetch(e.request).then(res => {
    const copy = res.clone(); if (res.ok) caches.open(VERSION).then(c => c.put(e.request, copy)); return res;
  }).catch(() => caches.match('./index.html'))));
});
