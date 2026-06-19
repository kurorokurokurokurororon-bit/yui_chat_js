const CACHE_NAME = 'ai-chat-v1';
const ASSETS = [
  './',
  './index.html'
  // 必要に応じて追加（css, jsファイルなど）
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});