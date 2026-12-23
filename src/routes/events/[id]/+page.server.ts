import { redirect } from '@sveltejs/kit';
import type { PageServerLoad } from './$types';

// /events/<id> has no page of its own -> send it to the event's details page
// details checks the id and who can see the event
export const load: PageServerLoad = ({ params }) => {
	redirect(307, `/events/${encodeURIComponent(params.id)}/details`);
};
