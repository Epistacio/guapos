// Guarda o app no aparelho para abrir sem internet. A lista de arquivos é preenchida no build.
const VERSION = 'guapos-v2-3'
// a versão antiga (Old) mora em ./old/ e tem o próprio service worker: não mexer nela
const OLD = new URL('./old/', self.registration.scope).href
const ARQUIVOS = ["./assets/index-B-RRFglA.js","./assets/index.esm-CnqfNSL8.js","./assets/index.esm-HepDqgZl.js","./assets/index.esm-imShkIkx.js","./assets/index.esm-rgndYosk.js","./assets/index-DelgQeot.css"]
self.addEventListener('install', (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(['./', './index.html', './manifest.webmanifest', './icone.svg', './icone-192.png', './icone-512.png', './apple-touch-icon.png', ...ARQUIVOS]).then(() => c.add('./firebase-config.js').catch(() => {}))).then(() => self.skipWaiting())) })
self.addEventListener('activate', (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.startsWith('guapos-v2-') && k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim())) })
self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin || e.request.url.startsWith(OLD)) return
  e.respondWith(fetch(e.request).then((r) => {
    if (r.ok) { const copia = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copia)) }
    return r
  }).catch(() => caches.match(e.request).then((r) => r || (e.request.mode === 'navigate' ? caches.match('./index.html') : Response.error()))))
})
