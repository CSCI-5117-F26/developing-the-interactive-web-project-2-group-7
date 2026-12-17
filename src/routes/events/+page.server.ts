import { getEventSummaries } from '#lib/events.server.js';
import type { PageServerLoad } from './$types';

// hooks.server.ts already redirects logged-out users, so locals.user is set here
export const load: PageServerLoad = async ({ locals }) => {
	return { events: await getEventSummaries(locals.user!.id) };
};
