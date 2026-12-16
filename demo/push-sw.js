// Thông báo đẩy của Wisdom (service worker nạp thêm qua workbox.importScripts).
self.addEventListener('push', (event) => {
  let m = {}
  try {
    m = event.data ? event.data.json() : {}
  } catch {
    m = { body: event.data && event.data.text() }
  }
  event.waitUntil(
    self.registration.showNotification(m.title || 'Wisdom', {
      body: m.body || '',
      icon: '/icon-192.png',
      badge: '/icon-192.png',
      data: { url: m.url || '/' },
    }),
  )
})

self.addEventListener('notificationclick', (event) => {
  event.notification.close()
  const url = new URL((event.notification.data && event.notification.data.url) || '/', self.location.origin).href
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((list) => {
      const win = list.find((c) => c.url.startsWith(self.location.origin))
      if (win) return win.navigate(url).then((c) => (c || win).focus())
      return self.clients.openWindow(url)
    }),
  )
})
