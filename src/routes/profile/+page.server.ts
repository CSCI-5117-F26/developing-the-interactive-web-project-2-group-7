import { getEventSummaries } from '#lib/events.server.js';
import type { PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
    return { events: await getEventSummaries(locals.user.id) };
};
