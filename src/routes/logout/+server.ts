import { redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';
import { PUSH_COOKIE, subscriptionsCollection } from '#lib/push.server.js';
import type { RequestHandler } from './$types';

// note
// Log out with: <form method="POST" action="/logout"><button>Log out</button></form>
// POST only, so a link or prefetch can't accidentally log someone out.
export const POST: RequestHandler = async ({ request, cookies, locals }) => {
	// Stopping notifications on this browser for the account that is logging out
	const endpoint = cookies.get(PUSH_COOKIE);
	if (endpoint && locals.user) {
		await subscriptionsCollection.deleteOne({ endpoint, userId: locals.user.id });
	}
	cookies.delete(PUSH_COOKIE, { path: '/' });

	await auth.api.signOut({ headers: request.headers });
	redirect(303, '/');
};
