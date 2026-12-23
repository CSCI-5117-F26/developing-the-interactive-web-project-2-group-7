<script lang="ts">
	import { onMount } from 'svelte';
	import { PUBLIC_VAPID_KEY } from '$app/env/public';

	// checking: still finding out
	// unsupported: browser can't do push
	// ios-install: iPhone needs Home Screen first - not implemented yet(optional)
	// denied: user blocked notifications 
	// off or on: states 
	// unavailable: server has no keys
	type Status = 'checking' | 'unsupported' | 'ios-install' | 'denied' | 'unavailable' | 'off' | 'on';

	let status = $state<Status>('checking');
	let busy = $state(false);
	let message = $state('');
	// true after a test notification was sent
	let testSent = $state(false);

	// The public key is base64url text
	function keyBytes(base64url: string): Uint8Array<ArrayBuffer> {
		const base64 = (base64url + '='.repeat((4 - (base64url.length % 4)) % 4))
			.replace(/-/g, '+')
			.replace(/_/g, '/');
		const raw = atob(base64);
		const bytes = new Uint8Array(new ArrayBuffer(raw.length));
		for (let i = 0; i < raw.length; i++) bytes[i] = raw.charCodeAt(i);
		return bytes;
	}

	async function saveOnServer(sub: PushSubscription) {
		const res = await fetch('/api/push', {
			method: 'POST',
			headers: { 'content-type': 'application/json' },
			body: JSON.stringify(sub.toJSON())
		});
		if (!res.ok) throw new Error('Could not save');
	}

	onMount(async () => {
		if (!PUBLIC_VAPID_KEY) return (status = 'unavailable');

		const supported = 'serviceWorker' in navigator && 'PushManager' in window && 'Notification' in window;
		const isIos = /iPad|iPhone|iPod/.test(navigator.userAgent);
		const installed = matchMedia('(display-mode: standalone)').matches;

		if (!supported) return (status = isIos && !installed ? 'ios-install' : 'unsupported');
		if (Notification.permission === 'denied') return (status = 'denied');

		try {
			const reg = await registration();
			const sub = await reg.pushManager.getSubscription();
			// "On" only if the server has this browser saved for THIS account
			const res = sub ? await fetch(`/api/push?endpoint=${encodeURIComponent(sub.endpoint)}`) : null;
			const { on } = res?.ok ? await res.json() : { on: false };
			status = on ? 'on' : 'off';
		} catch {
			// no push service available 
			status = 'unsupported';
		}
	});

	// The service worker SvelteKit registered-> gives up after 10s 
	function registration(): Promise<ServiceWorkerRegistration> {
		return Promise.race([
			navigator.serviceWorker.ready,
			new Promise<never>((_, reject) => setTimeout(() => reject(new Error('timeout')), 10000))
		]);
	}

	async function turnOn() {
		busy = true;
		message = '';
		try {
			// allow/block popup
			const permission = await Notification.requestPermission();
			if (permission !== 'granted') {
				status = permission === 'denied' ? 'denied' : 'off';
				return;
			}
			const reg = await registration();
			const sub = await reg.pushManager.subscribe({
				// every push shows a notification
				userVisibleOnly: true,
				applicationServerKey: keyBytes(PUBLIC_VAPID_KEY)
			});
			// POST it to /api/push
			await saveOnServer(sub);
			status = 'on';
			message = "You're all set! We'll remind you about upcoming events and tasks.";
		} catch {
			message = 'Something went wrong. Please try again.';
		} finally {
			busy = false;
		}
	}

	async function turnOff() {
		busy = true;
		message = '';
		try {
			const reg = await registration();
			const sub = await reg.pushManager.getSubscription();
			if (sub) {
				await fetch('/api/push', {
					method: 'DELETE',
					headers: { 'content-type': 'application/json' },
					body: JSON.stringify({ endpoint: sub.endpoint })
				});
				await sub.unsubscribe();
			}
			status = 'off';
		} catch {
			message = 'Something went wrong. Please try again.';
		} finally {
			busy = false;
		}
	}

	async function sendTest() {
		busy = true;
		message = '';
		testSent = false;
		try {
			const res = await fetch('/api/push/test', { method: 'POST' });
			const { sent } = res.ok ? await res.json() : { sent: 0 };
			if (sent > 0) testSent = true;
			else message = 'Could not send. Try turning notifications off and on.';
		} catch {
			message = 'Could not send. Please try again.';
		} finally {
			busy = false;
		}
	}
</script>

<section class="notifications" aria-labelledby="notifications-title">
	<h2 id="notifications-title" class="section-title">Notifications</h2>

	<div class="notifications-card">
		<div class="notifications-row">
			<h3><i class="fa-solid fa-bell" aria-hidden="true"></i> Reminders</h3>

			{#if status === 'off'}
				<button class="pill-button on" type="button" onclick={turnOn} disabled={busy}>Turn on</button>
			{:else if status === 'on'}
				<button class="pill-button off" type="button" onclick={turnOff} disabled={busy}>Turn off</button>
			{/if}
		</div>

		<p class="hint">
			{#if status === 'checking'}
				Checking…
			{:else if status === 'on'}
				On for this device. You'll get reminders a week before, the day before, and on the day of your events, plus to-dos due that day.
			{:else if status === 'off'}
				Get reminders before your events and when to-dos are due.
			{:else if status === 'denied'}
				Notifications are blocked. Allow them for this site in your browser settings.
			{:else if status === 'ios-install'}
				On iPhone, tap Share, then "Add to Home Screen", and open Plan-it from there.
			{:else if status === 'unsupported'}
				This browser doesn't support notifications.
			{:else}
				Notifications aren't available right now.
			{/if}
		</p>

		<!-- testing -->
		{#if status === 'on'}
			<div class="test-section">
				<button class="test-button" type="button" onclick={sendTest} disabled={busy}>
					Send test notification
				</button>
				{#if testSent}
					<p class="sent" role="status">
						<i class="fa-solid fa-circle-check" aria-hidden="true"></i>
						Test notification sent.
					</p>
					<p class="test-hint">Not showing up? Allow notifications for this site and turn off Do not disturb.</p>
				{/if}
			</div>
		{/if}

		{#if message}
			<p class="message" role="status">{message}</p>
		{/if}
	</div>
</section>

<style>
	.notifications {
		display: flex;
		flex-direction: column;
		gap: var(--page-gap);
	}
	.section-title {
		margin: 0;
		font-size: var(--section-title-size);
		font-weight: 700;
	}
	.notifications-card {
		padding: 20px;
		border-radius: var(--radius);
		background-color: var(--card);
	}
	.notifications-row {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 16px;
	}
	h3 {
		margin: 0;
		font-size: 18px;
		font-weight: 600;
	}
	h3 i {
		color: var(--primary);
	}
	.hint {
		margin: 8px 0 0;
		color: var(--muted-foreground);
		font-size: 14px;
	}
	.pill-button {
		flex: 0 0 auto;
		min-height: 44px;
		padding: 0 20px;
		cursor: pointer;
	}
	.on {
		background-color: var(--primary);
		border-color: var(--primary);
		color: var(--primary-foreground);
	}
	.off {
		background-color: var(--card);
		border-color: var(--foreground);
		color: var(--foreground);
	}
	.test-button {
		margin-top: 12px;
		min-height: 44px;
		padding: 0;
		border: none;
		background: none;
		color: var(--primary);
		font-weight: 600;
		text-decoration: underline;
		cursor: pointer;
	}
	.test-section {
		margin-top: 16px;
		padding-top: 4px;
		border-top: 1px solid var(--border);
	}
	.sent {
		margin: 0;
		font-size: 14px;
	}
	.sent i {
		color: var(--primary);
	}
	.test-hint {
		margin: 4px 0 0;
		color: var(--muted-foreground);
		font-size: 13px;
	}
	button:disabled {
		opacity: 0.6;
		cursor: wait;
	}
	.message {
		margin: 8px 0 0;
		font-size: 14px;
	}
</style>
