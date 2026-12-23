import { getEventSummaries } from '#lib/events.server.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// Logged-out visitors get the splash page
	if (!locals.user) return { events: [] };

	return { events: await getEventSummaries(locals.user.id) };
};
