/* مدار — انتقل البرنامج إلى https://almadar-app.github.io/alquds/ ؛ هذا العامل يزيل نفسه ويفتح العنوان الجديد */
self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  try { const ks = await caches.keys(); await Promise.all(ks.map(k => caches.delete(k))); } catch (x) {}
  await self.registration.unregister();
  const cs = await self.clients.matchAll({ type: 'window' });
  cs.forEach(c => { try { c.navigate('https://almadar-app.github.io/alquds/'); } catch (x) {} });
})()));
