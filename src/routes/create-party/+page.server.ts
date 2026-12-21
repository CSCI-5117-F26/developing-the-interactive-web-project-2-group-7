import { error, fail } from '@sveltejs/kit';
import { eventsCollection } from '#lib/events.server.js';
import { EVENT_TYPES, TOOLS } from '#lib/event-options.js';
import { starterTodos, starterTools } from '#lib/template-data.js';
import type { EventType, ToolKey } from '#lib/types.js';
import type { Actions } from './$types';

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const TIME_RE = /^\d{2}:\d{2}$/;

export const actions: Actions = {
	create: async ({ request, locals }) => {
		if (!locals.user) error(401);

		const form = await request.formData();
		const text = (key: string) => String(form.get(key) ?? '').trim();

		const type = text('type') as EventType;
		const name = text('name');
		const description = text('description');
		const date = text('date');
		const time = text('time');
		const location = text('location');
		let tools = form
			.getAll('tools')
			.map(String)
			.filter((t): t is ToolKey => TOOLS.some((tool) => tool.value === t));

		// Re-checking everything on the server for missing values
		if (!EVENT_TYPES.some((t) => t.value === type)) {
			return fail(400, { step: 1, message: 'Please choose a type of event.' });
		}
		if (!name || name.length > 100) {
			return fail(400, { step: 2, message: 'Please enter an event name (up to 100 characters).' });
		}
		if (!DATE_RE.test(date) || !TIME_RE.test(time)) {
			return fail(400, { step: 2, message: 'Please enter a valid date and time.' });
		}
		if (!location || location.length > 200) {
			return fail(400, { step: 2, message: 'Please enter a location (up to 200 characters).' });
		}
		if (description.length > 1000) {
			return fail(400, { step: 2, message: 'Description is too long (up to 1000 characters).' });
		}

		if (type !== 'Custom') {
			tools = starterTools(type);
		}

		const result = await eventsCollection.insertOne({
			userId: locals.user.id,
			collaborators: [],
			name,
			type,
			date,
			time,
			location,
			description,
			tools,
			todos: starterTodos(type, tools),
			wishlist: [],
			guests: [],
			itinerary: [],
			budget: { total: 0, expenses: [] },
			createdAt: new Date()
		});

		return { id: result.insertedId.toHexString() };
	}
};