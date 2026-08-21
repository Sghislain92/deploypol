// ============================================================
// RépartiPol - Service Worker (PWA)
// Version: v1.1.0
// ============================================================

const CACHE_VERSION = 'v2';
const CACHE_NAME = `repartipol-${CACHE_VERSION}`;

const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',
  '/images/logo-repartipol.png',
  '/images/banniere.png',
  '/images/screenshot.jpg',
  '/images/screenshot2.jpg',
  '/images/screenshot3.jpg',
  '/images/screenshot4.jpg',
  '/images/screenshot5.jpg',
  '/images/screenshot6.jpg',
  '/images/screenshot7.jpg',
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap',
  'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js',
  'https://cdn.jsdelivr.net/npm/sweetalert2@11',
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'
];

// ==================== INSTALLATION ====================
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Promise.allSettled : un échec isolé ne bloque plus tout le cache
      const results = await Promise.allSettled(
        STATIC_ASSETS.map((url) => cache.add(url))
      );
      results.forEach((result, i) => {
        if (result.status === 'rejected') {
          console.warn('[SW] Échec de mise en cache :', STATIC_ASSETS[i], result.reason);
        }
      });
      return self.skipWaiting();
    })
  );
});

// ==================== ACTIVATION ====================
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((cacheNames) =>
        Promise.all(
          cacheNames
            .filter((name) => name !== CACHE_NAME)
            .map((name) => caches.delete(name))
        )
      )
      .then(() => self.clients.claim())
  );
});

// ==================== INTERCEPTION DES REQUÊTES ====================
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Le Cache API ne supporte que GET
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (!url.protocol.startsWith('http')) return;

  event.respondWith(staleWhileRevalidate(request));
});

async function staleWhileRevalidate(request) {
  const cache = await caches.open(CACHE_NAME);
  const cachedResponse = await cache.match(request);

  const networkFetch = fetch(request)
    .then((networkResponse) => {
      if (networkResponse && (networkResponse.ok || networkResponse.type === 'opaque')) {
        cache.put(request, networkResponse.clone());
      }
      return networkResponse;
    })
    .catch(() => null);

  if (cachedResponse) {
    // Revalidation silencieuse en arrière-plan
    networkFetch;
    return cachedResponse;
  }

  const networkResponse = await networkFetch;
  if (networkResponse) return networkResponse;

  // Rien en cache, rien au réseau : on tente de servir l'app plutôt qu'une erreur brute
  if (request.mode === 'navigate') {
    const fallback = await cache.match('/index.html');
    if (fallback) return fallback;
  }

  return new Response('Ressource non disponible hors ligne', {
    status: 503,
    statusText: 'Service Unavailable'
  });
}

// ==================== MESSAGES ====================
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});