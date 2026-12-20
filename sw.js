// Simpan "kulit" app dalam telefon + terima notifikasi Firebase walaupun app ditutup
importScripts('config.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js', 'https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');
const CACHE = 'dkp-staf-shell-v4';
const FILES = ['./', 'index.html', 'config.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Fail sendiri: guna internet dahulu (supaya kemas kini cepat), simpanan jika tiada internet
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; })
    .catch(() => caches.match(e.request)));
});

// ---------- Notifikasi (Firebase Cloud Messaging) ----------
try {
  if (self.FIREBASE_CONFIG && !/TAMPAL/.test(self.FIREBASE_CONFIG.apiKey)) {
    firebase.initializeApp(self.FIREBASE_CONFIG);
    const messaging = firebase.messaging();
    // mesej tanpa "notification" (data sahaja): papar sendiri
    messaging.onBackgroundMessage(m => {
      if (m.notification) return;      // Firebase papar sendiri
      const d = m.data || {};
      self.registration.showNotification(d.title || 'Mee Ngar KPI', { body: d.body || '', icon: 'icon-192.png', badge: 'icon-192.png', tag: 'tugas-petang', requireInteraction: true });
    });
  }
} catch (e) {}
// tekan notifikasi: buka app
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(L => {
    const c = L.find(x => x.url.startsWith(self.registration.scope));
    return c ? c.focus() : self.clients.openWindow('./');
  }));
});
