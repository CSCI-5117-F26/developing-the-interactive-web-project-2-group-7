import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { subscriptionsCollection } from '#lib/push.server.js';

// Turn notifications on for this browser
export const POST: RequestHandler = async ({ request, locals }) => {
	if (!locals.user) error(401, 'Please log in');

	const sub = await request.json().catch(() => null);
	const endpoint = sub?.endpoint;
	const keys = sub?.keys;
	if (
		typeof endpoint !== 'string' ||
		!endpoint.startsWith('https://') ||
		typeof keys?.p256dh !== 'string' ||
		typeof keys?.auth !== 'string'
	) {
		error(400, 'Invalid subscription');
	}

	// One row per browser ; needs fixing (browser clear on logout?)
	await subscriptionsCollection.updateOne(
		{ endpoint },
		{
			$set: { userId: locals.user.id, keys: { p256dh: keys.p256dh, auth: keys.auth } },
			$setOnInsert: { createdAt: new Date() }
		},
		{ upsert: true }
	);
	return json({ ok: true });
};

// Turn notifications off for this browser
export const DELETE: RequestHandler = async ({ request, locals }) => {
	if (!locals.user) error(401, 'Please log in');

	const { endpoint } = await request.json().catch(() => ({}));
	if (typeof endpoint !== 'string') error(400, 'Missing endpoint');

	await subscriptionsCollection.deleteOne({ endpoint, userId: locals.user.id });
	return json({ ok: true });
};
