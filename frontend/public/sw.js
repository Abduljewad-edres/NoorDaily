const CACHE_NAME = 'noordaily-cache-v6';

// Essential initial assets to cache on install
const PRECACHE_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/favicon.ico',
  '/logo.png',
  '/logo-64.png',
  '/logo-128.png',
  '/logo-192.png',
  '/logo-256.png',
  '/logo-512.png',
  '/favicon.svg',
  '/icons.svg',
  '/books/cover-usool.svg',
  '/books/cover-nawawi.svg',
  '/books/cover-salah.svg',
  '/books/cover-qawaid.svg',
  '/books/cover-hisn.svg',
  '/books/cover-riyadh.svg',
  '/books/cover-prophets.svg'
];

// Install: Cache essential assets immediately
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Activate: Clean up older caches and claim clients immediately
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// Fetch: Cache-First for PWA app shell, assets & offline experience
self.addEventListener('fetch', (event) => {
  // Only intercept GET requests
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);

  // Do NOT cache backend API calls (/api/*)
  if (url.pathname.startsWith('/api/')) {
    return;
  }

  // Navigation requests (HTML pages): Serve cached index.html FIRST
  // This prevents Render's "Service Waking Up" page from intercepting the installed app!
  if (event.request.mode === 'navigate') {
    event.respondWith(
      caches.match('/index.html').then((cached) => {
        if (cached) {
          // Revalidate in background when online
          fetch(event.request).then((networkResponse) => {
            if (networkResponse && networkResponse.status === 200) {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put('/index.html', networkResponse.clone());
              });
            }
          }).catch(() => {/* Offline */});

          return cached;
        }

        // If not yet in cache, fetch from network
        return fetch(event.request).then((networkResponse) => {
          if (networkResponse && networkResponse.status === 200) {
            const copy = networkResponse.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put('/index.html', copy));
          }
          return networkResponse;
        });
      })
    );
    return;
  }

  // Static assets (JS, CSS, SVGs, Fonts, Images): Cache-First strategy
  event.respondWith(
    caches.match(event.request).then((cachedResponse) => {
      if (cachedResponse) {
        return cachedResponse;
      }

      // If not cached, fetch from network and cache for subsequent offline launches
      return fetch(event.request).then((networkResponse) => {
        if (!networkResponse || networkResponse.status !== 200) {
          return networkResponse;
        }

        const responseToCache = networkResponse.clone();
        caches.open(CACHE_NAME).then((cache) => {
          cache.put(event.request, responseToCache);
        });

        return networkResponse;
      });
    })
  );
});
