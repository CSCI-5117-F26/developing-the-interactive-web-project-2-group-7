import { self } from '$app/service-worker';

// SvelteKit registers this file automatically. It only handles push notifications

self.addEventListener('install', () => {
	self.skipWaiting();
});

self.addEventListener('activate', (event) => {
	event.waitUntil(self.clients.claim());
});

// A push arrived from our server-> show it
self.addEventListener('push', (event) => {
	let data: { title?: string; body?: string; url?: string } = {};
	try {
		data = event.data?.json() ?? {};
	} catch {
		data = { body: event.data?.text() };
	}

	event.waitUntil(
		self.registration.showNotification(data.title ?? 'Plan-it', {
			body: data.body ?? '',
			icon: '/icons/icon-192.png',
			// it was not looking good in android mobile, should check in iphone
			badge: '/icons/badge.png',
			data: { url: data.url ?? '/' }
		})
	);
});

// Notification clicked-> focus an open Plan-it tab on the right page
self.addEventListener('notificationclick', (event) => {
	event.notification.close();
	const url = new URL(event.notification.data?.url ?? '/', self.location.origin).href;

	event.waitUntil(
		(async () => {
			const tabs = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
			const tab = tabs.find((t) => new URL(t.url).origin === self.location.origin);
			if (tab) {
				await tab.focus();
				await tab.navigate(url);
			} else {
				await self.clients.openWindow(url);
			}
		})()
	);
});
