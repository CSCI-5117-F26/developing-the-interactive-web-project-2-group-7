import { redirect } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';
import type { RequestHandler } from './$types';

// note
// Log out with: <form method="POST" action="/logout"><button>Log out</button></form>
// POST only, so a link or prefetch can't accidentally log someone out.
export const POST: RequestHandler = async ({ request }) => {
	await auth.api.signOut({ headers: request.headers });
	redirect(303, '/');
};
