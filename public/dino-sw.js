const cacheName = "portfolio-dino-v1";
const game = "/dino.html";

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.add(game)));
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (
    request.mode !== "navigate" ||
    request.method !== "GET" ||
    url.origin !== self.location.origin ||
    !["/", "/about", game].includes(url.pathname)
  )
    return;

  event.respondWith(
    (async () => {
      let response;
      try {
        response = await fetch(request);
      } catch (error) {
        const saved = await caches.match(game, { cacheName });
        if (saved) return saved;
        throw error;
      }
      if (url.pathname === game && response.ok) {
        const copy = response.clone();
        event.waitUntil(
          caches.open(cacheName).then((cache) => cache.put(game, copy)),
        );
      }
      return response;
    })(),
  );
});
