import { sendNotification, setVapidDetails } from 'web-push';
import { PUBLIC_VAPID_KEY } from '$app/env/public';
import { VAPID_PRIVATE_KEY, VAPID_SUBJECT } from '$app/env/private';
import { dev } from '$app/env';
import { db } from './mongo.server';

// One document per browser or device that turned notifications on
export interface PushSubscriptionDoc {
	userId: string;
	endpoint: string;
	keys: { p256dh: string; auth: string };
	//localhost and Vercel share the database-> each should only send to same
	site?: Site;
	createdAt: Date;
}

export type Site = 'local' | 'live';
export const SITE: Site = dev ? 'local' : 'live';

export interface PushMessage {
	title: string;
	body: string;
	// page to open when the notification is clicked
	url?: string; 
}

export const subscriptionsCollection = db.collection<PushSubscriptionDoc>('pushSubscriptions');

// Cookie that remembers which subscription belongs to this browser -> logout removes it
export const PUSH_COOKIE = 'push_endpoint';

// If a device is offline-> push service keeps the message this time only
const ONE_DAY = 60 * 60 * 24;

export const pushConfigured = Boolean(PUBLIC_VAPID_KEY && VAPID_PRIVATE_KEY && VAPID_SUBJECT);

if (pushConfigured) {
	setVapidDetails(VAPID_SUBJECT, PUBLIC_VAPID_KEY, VAPID_PRIVATE_KEY);
}

// Sends to every device the user turned notifications on 
export async function sendToUser(
	userId: string,
	message: PushMessage,
	expiresInSeconds = ONE_DAY
): Promise<number> {
	if (!pushConfigured) return 0;

	// Live also sends to older subscriptions saved before we tagged them 
	const siteFilter = SITE === 'live' ? { site: { $ne: 'local' as const } } : { site: SITE };
	const subs = await subscriptionsCollection.find({ userId, ...siteFilter }).toArray();
	let sent = 0;

	await Promise.all(
		subs.map(async (sub) => {
			try {
				await sendNotification(
					{ endpoint: sub.endpoint, keys: sub.keys },
					JSON.stringify(message),
					{ TTL: expiresInSeconds }
				);
				sent++;
			} catch (err) {
				// 404/410: the browser unsubscribed or the subscription expired so needs to forget it
				const status = (err as { statusCode?: number }).statusCode;
				if (status === 404 || status === 410) {
					await subscriptionsCollection.deleteOne({ endpoint: sub.endpoint });
				} else {
					console.error('Push failed', status, err);
				}
			}
		})
	);

	return sent;
}
