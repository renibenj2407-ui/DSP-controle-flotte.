/* DSP Control Flotte — service worker minimal et sans cache.
   Aucun stockage local, IndexedDB, cache applicatif ou appel Supabase n'est modifié.
   Le fetch listener reste volontairement passif : toutes les requêtes suivent le réseau normal. */
self.addEventListener('install', function(event) {
  self.skipWaiting();
});
self.addEventListener('activate', function(event) {
  event.waitUntil(self.clients.claim());
});
self.addEventListener('fetch', function(event) {
  // Ne pas intercepter les requêtes : aucun cache ni réponse de substitution.
});
