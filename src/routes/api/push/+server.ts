import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { PUSH_COOKIE, SITE, subscriptionsCollection } from '#lib/push.server.js';

const COOKIE_OPTIONS = { path: '/', httpOnly: true, sameSite: 'lax', maxAge: 60 * 60 * 24 * 365 } as const;

// Profile checks if this browser's subscription turned on for the logged-in user
export const GET: RequestHandler = async ({ url, locals, cookies }) => {
	if (!locals.user) error(401, 'Please log in');

	const endpoint = url.searchParams.get('endpoint') ?? '';
	// Tags older subscriptions with this site
	const found = await subscriptionsCollection.updateOne(
		{ endpoint, userId: locals.user.id },
		{ $set: { site: SITE } }
	);
	const on = found.matchedCount > 0;
	if (on) cookies.set(PUSH_COOKIE, endpoint, COOKIE_OPTIONS);
	return json({ on });
};

// Turn notifications on for this browser
export const POST: RequestHandler = async ({ request, locals, cookies }) => {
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

	// One row per browser
	await subscriptionsCollection.updateOne(
		{ endpoint },
		{
			$set: { userId: locals.user.id, keys: { p256dh: keys.p256dh, auth: keys.auth }, site: SITE },
			$setOnInsert: { createdAt: new Date() }
		},
		{ upsert: true }
	);
	// Remember it for logout 
	cookies.set(PUSH_COOKIE, endpoint, COOKIE_OPTIONS);
	return json({ ok: true });
};

// Turn notifications off for this browser
export const DELETE: RequestHandler = async ({ request, locals, cookies }) => {
	if (!locals.user) error(401, 'Please log in');

	const { endpoint } = await request.json().catch(() => ({}));
	if (typeof endpoint !== 'string') error(400, 'Missing endpoint');

	await subscriptionsCollection.deleteOne({ endpoint, userId: locals.user.id });
	cookies.delete(PUSH_COOKIE, { path: '/' });
	return json({ ok: true });
};
