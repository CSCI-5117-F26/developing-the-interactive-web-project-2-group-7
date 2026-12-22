import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { CRON_SECRET } from '$app/env/private';
import { eventsCollection } from '#lib/events.server.js';
import { pushConfigured, sendToUser, type PushMessage } from '#lib/push.server.js';

// Runs once a day, need amelia to add it to env; Vercel sends "Authorization: Bearer <CRON_SECRET>".

// Dates are 'YYYY-MM-DD' in the users' time zone, not the server's (UTC) so we can check manually in Minnesota :(
const TIME_ZONE = 'America/Chicago';

function dayString(offsetDays: number): string {
	const d = new Date(Date.now() + offsetDays * 24 * 60 * 60 * 1000);
	return new Intl.DateTimeFormat('en-CA', { timeZone: TIME_ZONE }).format(d); // en-CA gives YYYY-MM-DD
}

export const GET: RequestHandler = async ({ request }) => {
	if (!CRON_SECRET || request.headers.get('authorization') !== `Bearer ${CRON_SECRET}`) {
		error(401, 'Unauthorized');
	}
	if (!pushConfigured) error(503, 'Notifications are not set up on the server');

	const today = dayString(0);
	const tomorrow = dayString(1);
	const nextWeek = dayString(7);

	const events = await eventsCollection
		.find(
			{ $or: [{ date: { $in: [today, tomorrow, nextWeek] } },{ todos: { $elemMatch: { due: today, done: false } } }] },
			{ projection: { name: 1, date: 1, userId: 1, collaborators: 1, todos: 1 } }
		)
		.toArray();

	// Build every notification and then send
	const outbox: { userId: string; message: PushMessage }[] = [];

	for (const event of events) {
		const people = [event.userId, ...(event.collaborators ?? [])];
		const url = `/events/${event._id.toHexString()}/details`;
		const messages: PushMessage[] = [];

		if (event.date === today) {
			messages.push({ title: `${event.name} is today!`, body: 'Have a great time 🎉', url });
		} else if (event.date === tomorrow) {
			messages.push({ title: `${event.name} is tomorrow!`, body: 'Check your to-do list before the big day.', url });
		} else if (event.date === nextWeek) {
			messages.push({ title: `${event.name} is in one week`, body: 'A good time to check on your plans.', url });
		}

		const dueToday = (event.todos ?? []).filter((t) => t.due === today && !t.done);
		if (dueToday.length > 0) {
			const first = dueToday[0].task;
			messages.push({
				title: `Due today for ${event.name}`,
				body: dueToday.length === 1 ? first : `${first} and ${dueToday.length - 1} more`,
				url: `/events/${event._id.toHexString()}/todo`
			});
		}

		for (const userId of people) {
			for (const message of messages) outbox.push({ userId, message });
		}
	}

	let sent = 0;
	for (const { userId, message } of outbox) sent += await sendToUser(userId, message);

	return json({ today, events: events.length, notifications: outbox.length, delivered: sent });
};
