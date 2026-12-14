const CACHE = 'parlez-v41-stories';
const ASSETS = [
  './story-reader.css?v=41', './story-reader.js?v=41', './assets/stories/cat.webp', './assets/stories/bag.webp', './assets/stories/island.webp',
  './seances-9-10.js?v=41', './assets/photos/airport.webp', './assets/photos/trip.webp', './assets/photos/city.webp',
  './daily-review.css?v=41', './daily-review.js?v=41',
  './assets/photos/alternate.webp',
  './assets/photos/clothes.webp',
  './assets/photos/everyday.webp',
  './assets/photos/health.webp',
  './assets/photos/hobbies.webp',
  './assets/photos/home.webp',
  './assets/photos/places.webp',
  './assets/photos/routine.webp',
  './assets/photos/travel.webp',
  './assets/photos/weather.webp',
  './', './index.html', './styles.css?v=41', './app.js?v=41', './grammar-tables.js?v=41', './sentence-challenge.js?v=41', './noun-gender.js?v=41', './pronunciation-trainer.js?v=41', './phonetics-dict.js?v=41', './cards-curriculum.js?v=41', './grammar-game.js?v=41', './verb-conjugations.js?v=41', './illustrations.js?v=41', './manifest.webmanifest', './assets/icon.svg', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-apple.png', './assets/scenes/blush-face.webp', './assets/scenes/chat-friends.webp', './assets/scenes/chore-cooking.webp', './assets/scenes/chore-groceries.webp', './assets/scenes/chore-vacuum.webp', './assets/scenes/feel-tired.webp', './assets/scenes/market-all.webp', './assets/scenes/market-scale.webp', './assets/scenes/polite.webp', './assets/scenes/reflect-think.webp', './assets/scenes/thanks.webp', './assets/scenes/wake.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith('parlez-v') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  event.respondWith(fetch(event.request, { cache: 'no-cache' }).then(response => {
    if(response.ok && ['document','script','style','image'].includes(event.request.destination)){
      const clone=response.clone(); caches.open(CACHE).then(cache => cache.put(event.request,clone));
    }
    return response;
  }).catch(() => caches.match(event.request, { ignoreSearch: true }).then(r => r || (event.request.mode==='navigate'?caches.match('./index.html', { ignoreSearch: true }):Response.error()))));
});
