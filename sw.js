/** Siempre la última versión y, sin conexión, la última que se vio. */
const CAJA = 'galan-o-calavera'

self.addEventListener('install', (evento) => {
  self.skipWaiting()
  evento.waitUntil(caches.open(CAJA).then((caja) => caja.addAll(['./', 'icono-192.png'])))
})
self.addEventListener('activate', (evento) => evento.waitUntil(self.clients.claim()))
self.addEventListener('fetch', (evento) => {
  const { request } = evento
  if (request.method !== 'GET') return
  const pedir = async () => {
    try {
      const respuesta = await fetch(request)
      const caja = await caches.open(CAJA)
      await caja.put(request, respuesta.clone())
      return respuesta
    } catch {
      return (await caches.match(request, { ignoreSearch: true })) ?? Response.error()
    }
  }
  evento.respondWith(pedir())
})
