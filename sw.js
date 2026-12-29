/* Spieleabend ohne Internet: Die Seite kommt immer zuerst frisch aus dem Netz.
   Nur wenn das nicht klappt oder zu lange dauert, kommt die gespeicherte Fassung. */
const LAGER = 'spieleabend-1';
const DATEIEN = ['./', 'manifest.webmanifest', 'symbol-180.png', 'symbol-192.png', 'symbol-512.png'];
const GEDULD = 4000;               // Millisekunden, bis bei schlechtem Netz die gespeicherte Fassung kommt

self.addEventListener('install', e => {
  e.waitUntil(caches.open(LAGER).then(lager => lager.addAll(DATEIEN)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(namen => Promise.all(namen.filter(n => n.startsWith('spieleabend-') && n !== LAGER).map(n => caches.delete(n))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const wurzel = new URL('./', self.location).pathname;
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  const pfad = url.pathname.replace(/index\.html$/, '');
  const schluessel = pfad === wurzel ? './' : DATEIEN.find(d => pfad === wurzel + d);
  if (!schluessel) return;         // alles andere geht den normalen Weg

  e.respondWith((async () => {
    const lager = await caches.open(LAGER);
    const netz = fetch(e.request).then(antwort => {
      if (antwort.ok) lager.put(schluessel, antwort.clone());
      return antwort;
    });
    netz.catch(() => {});
    const gespeichert = await lager.match(schluessel);
    if (!gespeichert) return netz;
    const spaet = new Promise(ok => setTimeout(() => ok(gespeichert), GEDULD));
    return Promise.race([netz.catch(() => gespeichert), spaet]);
  })());
});
