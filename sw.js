const CACHE = 'balloon-pop-v4';
const SHELL = [
  './',
  './index.html',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png',
  './apple-touch-icon.png',
  './sounds/calls/bird.mp3',
  './sounds/calls/cat.mp3',
  './sounds/calls/cow.mp3',
  './sounds/calls/dog.mp3',
  './sounds/calls/duck.mp3',
  './sounds/calls/elephant.mp3',
  './sounds/calls/frog.mp3',
  './sounds/calls/goat.mp3',
  './sounds/calls/hen.mp3',
  './sounds/calls/horse.mp3',
  './sounds/calls/lion.mp3',
  './sounds/calls/owl.mp3',
  './sounds/calls/pig.mp3',
  './sounds/calls/rooster.mp3',
  './sounds/calls/sheep.mp3',
  './sounds/names/bird-en.mp3',
  './sounds/names/bird-ru.mp3',
  './sounds/names/cat-en.mp3',
  './sounds/names/cat-ru.mp3',
  './sounds/names/cow-en.mp3',
  './sounds/names/cow-ru.mp3',
  './sounds/names/dog-en.mp3',
  './sounds/names/dog-ru.mp3',
  './sounds/names/duck-en.mp3',
  './sounds/names/duck-ru.mp3',
  './sounds/names/elephant-en.mp3',
  './sounds/names/elephant-ru.mp3',
  './sounds/names/frog-en.mp3',
  './sounds/names/frog-ru.mp3',
  './sounds/names/goat-en.mp3',
  './sounds/names/goat-ru.mp3',
  './sounds/names/hen-en.mp3',
  './sounds/names/hen-ru.mp3',
  './sounds/names/horse-en.mp3',
  './sounds/names/horse-ru.mp3',
  './sounds/names/lion-en.mp3',
  './sounds/names/lion-ru.mp3',
  './sounds/names/owl-en.mp3',
  './sounds/names/owl-ru.mp3',
  './sounds/names/pig-en.mp3',
  './sounds/names/pig-ru.mp3',
  './sounds/names/rooster-en.mp3',
  './sounds/names/rooster-ru.mp3',
  './sounds/names/sheep-en.mp3',
  './sounds/names/sheep-ru.mp3'
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network-first for the page itself so a new deploy shows up on the next load; cache-first for the rest.
self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;

  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put('./index.html', copy));
          return res;
        })
        .catch(() => caches.match('./index.html'))
    );
    return;
  }

  e.respondWith(
    caches.match(req).then((hit) => {
      if (hit) return hit;
      return fetch(req).then((res) => {
        if (res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
        }
        return res;
      });
    })
  );
});
