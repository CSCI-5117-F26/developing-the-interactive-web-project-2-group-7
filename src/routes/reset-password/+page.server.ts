import { fail, redirect } from '@sveltejs/kit';
import { APIError } from 'better-auth/api';
import { auth } from '#lib/auth.server.js';
import type { Actions, PageServerLoad } from './$types';

// link goes through better-auth first, m checks the token and sends the browser to /reset-password?token=... 
export const load: PageServerLoad = ({ url }) => {
	const token = url.searchParams.get('token') ?? '';
	return { token, linkInvalid: !token || url.searchParams.has('error') };
};

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const token = String(form.get('token') ?? '');
		const newPassword = String(form.get('password') ?? '');

		if (newPassword.length < 8) {
			return fail(400, { message: 'Password must be at least 8 characters.' });
		}

		try {
			await auth.api.resetPassword({ body: { newPassword, token } });
		} catch (error) {
			if (error instanceof APIError) {
				return fail(400, { message: 'This reset link has expired or was already used. Please request a new one.' });
			}
			console.error('Password reset failed', error);
			return fail(500, { message: 'Something went wrong. Please try again.' });
		}

		redirect(303, '/login?reset=1');
	}
};
