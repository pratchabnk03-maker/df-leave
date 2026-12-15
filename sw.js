// เก็บเฉพาะหน้าจอแอป ไม่เก็บข้อมูลการลาหรือคำตอบจากเซิร์ฟเวอร์
const C = 'df-leave-dfb457f8d2', FILES = ['./', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(C).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith('df-leave-') && x !== C).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).catch(() => caches.open(C).then(c => c.match(e.request.mode === 'navigate' ? './' : e.request)).then(r => r || Response.error())));
});
