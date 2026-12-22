import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth, googleEnabled } from '#lib/auth.server.js';
import type { Actions, PageServerLoad } from './$types';

// Show "Continue with Google" only when the Google keys are set
export const load: PageServerLoad = () => ({ googleEnabled });

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const name = String(form.get('name') ?? '').trim();
		const email = String(form.get('email') ?? '').trim();
		const password = String(form.get('password') ?? '');

		if (!name || !email || !password) {
			return fail(400, { name, email, message: 'Please fill in every field.' });
		}
		if (password.length < 8) {
			return fail(400, { name, email, message: 'Password must be at least 8 characters.' });
		}

		try {
			// Creates the user and signs them in (better-auth autoSignIn defaults to true)
			await auth.api.signUpEmail({ body: { name, email, password }, headers: request.headers });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { name, email, message: error.message || 'Could not create account.' });
			}
			console.error('Sign-up failed', error);
			return fail(500, { name, email, message: 'Something went wrong. Please try again.' });
		}

		redirect(303, '/');
	}
};
