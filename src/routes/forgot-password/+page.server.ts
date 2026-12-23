import { fail } from '@sveltejs/kit';
import { auth } from '#lib/auth.server.js';
import { emailEnabled } from '#lib/email.server.js';
import type { Actions } from './$types';

export const actions: Actions = {
	default: async ({ request }) => {
		const form = await request.formData();
		const email = String(form.get('email') ?? '').trim();

		if (!email) return fail(400, { email, message: 'Please enter your email.' });
		if (!emailEnabled) {
			return fail(503, { email, message: "Password reset isn't available right now." });
		}

		try {
			// Emails a link that opens /reset-password?token=... 
			// imp-->only if the account exists
			await auth.api.requestPasswordReset({
				body: { email, redirectTo: '/reset-password' },
				headers: request.headers
			});
		} catch (error) {
			// not a valid email address
			console.error('Password reset request failed', error);
			return fail(400, { email, message: 'Please enter a valid email address.' });
		}

		// Same answer whether or not the account exists - privacy point!
		return { sent: true, email };
	}
};
