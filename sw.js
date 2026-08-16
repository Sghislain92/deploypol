// ============================================================
// RépartiPol - Service Worker (PWA)
// Version: v1.0.0
// ============================================================

const CACHE_NAME = 'repartipol-v1';
const BASE_URL = self.location.origin;

// Liste des ressources à mettre en cache (shell)
const STATIC_ASSETS = [
  '/',
  '/index.html',
  '/manifest.json',

  // Images
  '/images/logo-repartipol.png',
  '/images/banniere.png',
  '/images/screenshot.jpg',
  '/images/screenshot2.jpg',
  '/images/screenshot3.jpg',
  '/images/screenshot4.jpg',
  '/images/screenshot5.jpg',
  '/images/screenshot6.jpg',
  '/images/screenshot7.jpg',

  // CDN (bibliothèques externes)
  'https://cdn.tailwindcss.com',
  'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&family=Manrope:wght@600;700;800&display=swap',
  'https://unpkg.com/lucide@0.468.0/dist/umd/lucide.js',
  'https://cdn.jsdelivr.net/npm/sweetalert2@11',
  'https://cdnjs.cloudflare.com/ajax/libs/html2pdf.js/0.10.1/html2pdf.bundle.min.js'
];

// ==================== INSTALLATION ====================
self.addEventListener('install', (event) => {
  console.log('[SW] Installation en cours...');
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => {
        console.log('[SW] Mise en cache des ressources');
        return cache.addAll(STATIC_ASSETS);
      })
      .then(() => {
        console.log('[SW] Installation terminée');
        return self.skipWaiting();
      })
      .catch((error) => {
        console.error('[SW] Erreur lors du cache :', error);
      })
  );
});

// ==================== ACTIVATION ====================
self.addEventListener('activate', (event) => {
  console.log('[SW] Activation en cours...');
  event.waitUntil(
    caches.keys().then((cacheNames) => {
      return Promise.all(
        cacheNames
          .filter((name) => name !== CACHE_NAME)
          .map((name) => {
            console.log('[SW] Suppression de l\'ancien cache :', name);
            return caches.delete(name);
          })
      );
    })
    .then(() => {
      console.log('[SW] Prêt à contrôler les clients');
      return self.clients.claim();
    })
  );
});

// ==================== INTERCEPTION DES REQUÊTES ====================
self.addEventListener('fetch', (event) => {
  const request = event.request;

  // Stratégie : Cache d'abord (Cache-First) pour les ressources statiques
  // mais en mode "stale-while-revalidate" pour les CDN (on sert le cache puis on met à jour)
  const url = new URL(request.url);

  // Pour les requêtes vers les CDN, on utilise une stratégie mixte
  if (url.origin !== self.location.origin) {
    event.respondWith(
      caches.match(request)
        .then((cachedResponse) => {
          // Retourner la réponse en cache si elle existe
          if (cachedResponse) {
            // Mise à jour en arrière-plan (stale-while-revalidate)
            fetch(request)
              .then((networkResponse) => {
                caches.open(CACHE_NAME).then((cache) => {
                  cache.put(request, networkResponse.clone());
                });
              })
              .catch(() => {});
            return cachedResponse;
          }
          // Sinon, aller sur le réseau
          return fetch(request);
        })
        .catch(() => {
          // Fallback : si tout échoue, on renvoie une réponse d'erreur
          return new Response('Ressource non disponible hors ligne', {
            status: 404,
            statusText: 'Not Found'
          });
        })
    );
    return;
  }

  // Pour les ressources locales, on utilise une stratégie Cache-First
  event.respondWith(
    caches.match(request)
      .then((cachedResponse) => {
        if (cachedResponse) {
          // Mise à jour en arrière-plan
          fetch(request)
            .then((networkResponse) => {
              caches.open(CACHE_NAME).then((cache) => {
                cache.put(request, networkResponse.clone());
              });
            })
            .catch(() => {});
          return cachedResponse;
        }
        return fetch(request)
          .then((response) => {
            // Mettre en cache la réponse pour la prochaine fois
            const responseClone = response.clone();
            caches.open(CACHE_NAME).then((cache) => {
              cache.put(request, responseClone);
            });
            return response;
          })
          .catch(() => {
            return new Response('Page non disponible hors ligne', {
              status: 404,
              statusText: 'Not Found'
            });
          });
      })
  );
});

// ==================== MESSAGES ====================
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});

console.log('[SW] Service Worker chargé');
