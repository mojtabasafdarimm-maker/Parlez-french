const CACHE = 'parlez-v42-narration';
const ASSETS = [
  './assets/stories/cat0.mp3',
  './assets/stories/cat1.mp3',
  './assets/stories/cat2.mp3',
  './assets/stories/cat3.mp3',
  './assets/stories/bag0.mp3',
  './assets/stories/bag1.mp3',
  './assets/stories/bag2.mp3',
  './assets/stories/bag3.mp3',
  './assets/stories/island0.mp3',
  './assets/stories/island1.mp3',
  './assets/stories/island2.mp3',
  './assets/stories/island3.mp3',
  './story-reader.css?v=42', './story-reader.js?v=42', './assets/stories/cat.webp', './assets/stories/bag.webp', './assets/stories/island.webp',
  './seances-9-10.js?v=42', './assets/photos/airport.webp', './assets/photos/trip.webp', './assets/photos/city.webp',
  './daily-review.css?v=42', './daily-review.js?v=42',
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
  './', './index.html', './styles.css?v=42', './app.js?v=42', './grammar-tables.js?v=42', './sentence-challenge.js?v=42', './noun-gender.js?v=42', './pronunciation-trainer.js?v=42', './phonetics-dict.js?v=42', './cards-curriculum.js?v=42', './grammar-game.js?v=42', './verb-conjugations.js?v=42', './illustrations.js?v=42', './manifest.webmanifest', './assets/icon.svg', './assets/icon-192.png', './assets/icon-512.png', './assets/icon-apple.png', './assets/scenes/blush-face.webp', './assets/scenes/chat-friends.webp', './assets/scenes/chore-cooking.webp', './assets/scenes/chore-groceries.webp', './assets/scenes/chore-vacuum.webp', './assets/scenes/feel-tired.webp', './assets/scenes/market-all.webp', './assets/scenes/market-scale.webp', './assets/scenes/polite.webp', './assets/scenes/reflect-think.webp', './assets/scenes/thanks.webp', './assets/scenes/wake.webp'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names.filter(n => n.startsWith('parlez-v') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});
// Serve byte ranges from the complete offline tracks for mobile audio players.
async function storyAudio(request) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(request.url);
  if (!cached) return fetch(request);
  const range = /^bytes=(\d+)-(\d*)$/.exec(request.headers.get('Range') || '');
  if (!range) return cached;
  const data = await cached.blob();
  const start = Number(range[1]);
  const end = Math.min(range[2] ? Number(range[2]) : data.size-1, data.size-1);
  if (start > end) return new Response(null, { status:416, headers:{ 'Content-Range':'bytes */'+data.size } });
  return new Response(data.slice(start,end+1), {
    status:206,
    headers:{
      'Content-Type':'audio/mpeg', 'Accept-Ranges':'bytes',
      'Content-Length':String(end-start+1),
      'Content-Range':`bytes ${start}-${end}/${data.size}`
    }
  });
}
self.addEventListener('fetch', event => {
  if(event.request.method !== 'GET' || new URL(event.request.url).origin !== location.origin) return;
  if (event.request.url.endsWith('.mp3')) return event.respondWith(storyAudio(event.request));
  event.respondWith(fetch(event.request, { cache: 'no-cache' }).then(response => {
    if(response.ok && ['document','script','style','image'].includes(event.request.destination)){
      const clone=response.clone(); caches.open(CACHE).then(cache => cache.put(event.request,clone));
    }
    return response;
  }).catch(() => caches.match(event.request, { ignoreSearch: true }).then(r => r || (event.request.mode==='navigate'?caches.match('./index.html', { ignoreSearch: true }):Response.error()))));
});
