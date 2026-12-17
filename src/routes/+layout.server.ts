import type { LayoutServerLoad } from './$types';

// Exposing the logged-in user (or null) to every page as data.user
export const load: LayoutServerLoad = ({ locals }) => {
	return {
		user: locals.user ? { id: locals.user.id, name: locals.user.name, email: locals.user.email } : null
	};
};
