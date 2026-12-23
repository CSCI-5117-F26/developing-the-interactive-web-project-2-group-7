import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth, googleEnabled } from '#lib/auth.server.js';
import { emailEnabled } from '#lib/email.server.js';
import type { Actions, PageServerLoad } from './$types';

// Show "Continue with Google" / "Forgot password?" only when their keys are set
export const load: PageServerLoad = () => ({ googleEnabled, emailEnabled });

// Only allow same-site relative paths 
function safeRedirect(target: string | null): string {
	return target && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\') ? target : '/';
}

export const actions: Actions = {
	default: async ({ request, url }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!email || !password) {
			return fail(400, { email, message: 'Please enter your email and password.' });
		}

		try {
			// The sveltekitCookies plugin sets the session cookie on this response
			await auth.api.signInEmail({ body: { email, password }, headers: request.headers });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { email, message: 'Incorrect email or password.' });
			}
			console.error('Sign-in failed', error);
			return fail(500, { email, message: 'Something went wrong. Please try again.' });
		}

		redirect(303, safeRedirect(url.searchParams.get('redirectTo')));
	}
};
