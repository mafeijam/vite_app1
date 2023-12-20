self.addEventListener('push', e => {
  let { title, body = 'na' } = e.data.json()
  console.log(title, body)

  e.waitUntil(self.registration.showNotification(title, { body }))
})

self.addEventListener('fetch', e => {
  if (e.request.url.includes('/webhook/') || e.request.url.includes('/api/')) {
    e.stopImmediatePropagation()
  }
})
