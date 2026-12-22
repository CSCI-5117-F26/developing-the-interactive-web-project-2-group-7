import type { Handle } from '@sveltejs/kit/hooks';
import { redirect } from '@sveltejs/kit';
import { building } from '$app/env';
import { svelteKitHandler } from 'better-auth/svelte-kit';
import { auth } from '#lib/auth.server.js';

// logged-out visitor can see only these pages
const PUBLIC_PATHS = ['/', '/login', '/signup', '/privacy', '/forgot-password', '/reset-password'];
// logged-in user go straight to the app
const AUTH_PAGES = ['/login', '/signup', '/forgot-password'];

// Runs on every request to the server
export const handle: Handle = async ({ event, resolve }) => {
	const session = await auth.api.getSession({ headers: event.request.headers });

	// Make session and user available to every load function / action
	if (session) {
		event.locals.session = session.session;
		event.locals.user = session.user;
	}

	const path = event.url.pathname;
	// /api/ routes check access (401 instead of a redirect)
	const isApi = path.startsWith('/api/');

	if (!building && !isApi) {
		if (!session && !PUBLIC_PATHS.includes(path)) {
			redirect(303, `/login?redirectTo=${encodeURIComponent(path + event.url.search)}`);
		}
		if (session && AUTH_PAGES.includes(path)) {
			redirect(303, '/');
		}
	}

	return svelteKitHandler({ event, resolve, auth, building });
};
