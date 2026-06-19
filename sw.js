const CACHE_NAME = 'ai-chat-v1';
const ASSETS = [
  './',
  './index.html',
  'https://cdn.tailwindcss.com' // CDNのURLを完全な形で追加
];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('fetch', e => {
// HTMLファイルは常にネットワークから取得（常に最新のJSを読み込ませる）
  if (e.request.destination === 'document') {
    e.respondWith(fetch(e.request).catch(() => caches.match(e.request)));
    return;
  }
  // それ以外（画像やCDN）はキャッシュ優先
  e.respondWith(caches.match(e.request).then(res => res || fetch(e.request)));
});