/* Application installable : garde une copie des pages pour marcher sans connexion. Aucune réponse n'est conservée.
   En ligne, la dernière version est toujours demandée d'abord. */
const CACHE = "itilib-c10e247c0f", PAGES = ["./","index.html","intimite-vie-affective/","intimite-vie-affective/index.html","reperage-tsa/","reperage-tsa/index.html","manifest.webmanifest","icones/icone-192.png"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(PAGES.map((u) => new Request(u, { cache: "reload" })))).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((l) => Promise.all(l.filter((k) => k.startsWith("itilib-") && k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url); if (e.request.method !== "GET" || u.origin !== location.origin || !u.href.startsWith(self.registration.scope)) return;
  e.respondWith(fetch(e.request).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || (e.request.mode === "navigate" ? caches.match("./") : Response.error())));
});
