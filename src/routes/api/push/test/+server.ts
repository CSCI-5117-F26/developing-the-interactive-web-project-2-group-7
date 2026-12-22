import { error, json } from '@sveltejs/kit';
import type { RequestHandler } from './$types';
import { pushConfigured, sendToUser } from '#lib/push.server.js';

// Send test notification
export const POST: RequestHandler = async ({ locals }) => {
	if (!locals.user) error(401, 'Please log in');
	if (!pushConfigured) error(503, 'Notifications are not set up on the server');

	const sent = await sendToUser(
		locals.user.id,
		{
			title: 'Plan-it',
			body: `Notifications are working, ${locals.user.name.split(' ')[0]}!`,
			url: '/'
		},
		10 * 60 
	);
	return json({ sent });
};
