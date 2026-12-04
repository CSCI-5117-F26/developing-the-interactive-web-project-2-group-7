import { error } from '@sveltejs/kit';
import { dev } from '$app/env';
import { eventsCollection, getEventSummaries } from '#lib/events.server.js';
import { todayString } from '#lib/dates.js';
import type { Actions, PageServerLoad } from './$types';

export const load: PageServerLoad = async ({ locals }) => {
	// Logged-out visitors get the splash page
	if (!locals.user) return { events: [], dev };

	return { events: await getEventSummaries(locals.user.id), dev };
};

// DEV ONLY: Home with sample data until Create Event is done
function inDays(n: number): string {
	const d = new Date();
	d.setDate(d.getDate() + n);
	return todayString(d);
}

export const actions: Actions = {
	addSampleEvents: async ({ locals }) => {
		if (!dev) error(404);
		if (!locals.user) error(401);

		const base = {
			userId: locals.user.id,
			description: '',
			tools: ['todo', 'wishlist', 'guests', 'itinerary', 'budget'] as const,
			wishlist: [],
			guests: [],
			itinerary: [],
			budget: { total: 0, expenses: [] },
			createdAt: new Date()
		};
		const todo = (id: number, task: string, due: string, done: boolean) => ({
			id,
			task,
			due,
			notes: '',
			done
		});

		await eventsCollection.insertMany([
			{
				...base,
				tools: [...base.tools],
				name: "Alex's birthday party",
				type: 'Birthday',
				date: inDays(9),
				time: '21:00',
				location: 'Coffman Memorial Union',
				todos: [
					todo(1, 'Order birthday cake', inDays(-1), false),
					todo(2, 'Decorate living room', inDays(5), false),
					todo(3, 'Send invitations', inDays(-3), true),
					todo(4, 'Order balloons', inDays(0), false),
					todo(5, 'Buy a gift', inDays(-2), true),
					todo(6, 'Make a playlist', inDays(8), false)
				]
			},
			{
				...base,
				tools: [...base.tools],
				name: 'Bowling Night',
				type: 'Custom',
				date: inDays(21),
				time: '19:00',
				location: 'Bryant Lake Bowl',
				todos: [
					todo(1, 'Book a lane', inDays(2), true),
					todo(2, 'Invite friends', inDays(4), false),
					todo(3, 'Get snacks', inDays(20), false)
				]
			},
			{
				...base,
				tools: [...base.tools],
				name: "Sam's graduation",
				type: 'Graduation',
				date: inDays(40),
				time: '14:00',
				location: 'Northrop Auditorium',
				todos: []
			},
			{
				...base,
				tools: [...base.tools],
				name: 'Jordan & Priya wedding',
				type: 'Wedding',
				date: inDays(75),
				time: '16:30',
				location: 'Como Park Conservatory',
				todos: [
					todo(1, 'Book a photographer', inDays(12), false),
					todo(2, 'Taste the cake', inDays(30), false),
					todo(3, 'Pick a venue', inDays(-10), true)
				]
			},
			{
				...base,
				tools: [...base.tools],
				name: 'Friendsgiving',
				type: 'Thanksgiving',
				date: inDays(-6),
				time: '18:00',
				location: "Jane's apartment",
				todos: [todo(1, 'Roast the turkey', inDays(-6), true)]
			}
		]);
	}
};
