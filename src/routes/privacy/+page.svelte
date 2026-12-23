<svelte:head>
	<title>Privacy Policy · Plan-it</title>
</svelte:head>

<!-- Public page ( linked from Google sign-in) -->
<article class="privacy-page">
	<h1>Privacy Policy</h1>
	<p class="updated">Last updated: December 22, 2026</p>

	<p>
		Plan-it is a student project for CSCI 5117 at the University of Minnesota. This page explains
		what we store and why.
	</p>

	<h2>What we store</h2>
	<ul>
		<li><strong>Account:</strong> your name and email. Passwords are stored encrypted (hashed).</li>
		<li>
			<strong>Google sign-in:</strong> if you use "Continue with Google", we receive your name, email
			and profile picture from Google. We never see your Google password.
		</li>
		<li>
			<strong>Your events:</strong> the events, to-dos, wishlists, guest lists, itineraries and budgets
			you create.
		</li>
		<li>
			<strong>Notifications:</strong> if you turn them on, we store a browser address used to send
			you reminders.
		</li>
		<li><strong>Cookies:</strong> only to keep you logged in.</li>
	</ul>

	<h2>How we use it</h2>
	<p>
		Only to run Plan-it: to log you in, show your events, share events with collaborators you invite,
		and send the reminders you asked for. We don't sell your data, show ads, or share it with anyone
		else.
	</p>

	<h2>Deleting your data</h2>
	<p>
		You can delete your events in the app at any time. To delete your account, go to Profile and then Delete account. This permanently deletes your account, the events you created, your invite links
		and notification settings, and removes you from events you were invited to.
	</p>

	<a class="back-link" href="/"><i class="fa-solid fa-chevron-left" aria-hidden="true"></i> Back to Plan-it</a>
</article>

<style>
	.privacy-page {
		max-width: 720px;
		margin: 16px auto 32px;
		padding: 32px 20px;
		box-sizing: border-box;
		border-radius: 24px;
		background-color: color-mix(in srgb, var(--card) 88%, transparent);
		box-shadow: 0 10px 40px rgb(35 77 81 / 12%);
		line-height: 1.6;
		color: var(--foreground);
	}
	h1 {
		margin: 0;
		font-size: 30px;
		font-weight: 700;
	}
	.updated {
		margin: 4px 0 20px;
		color: var(--muted-foreground);
		font-size: 14px;
	}
	h2 {
		margin: 28px 0 8px;
		font-size: 20px;
		font-weight: 700;
	}
	ul {
		padding-left: 20px;
	}
	li {
		margin-bottom: 6px;
	}
	.back-link {
		display: inline-flex;
		align-items: center;
		gap: 8px;
		min-height: 44px;
		margin-top: 24px;
		color: var(--primary);
		font-weight: 600;
		text-decoration: none;
	}
	@media (min-width: 768px) {
		.privacy-page {
			margin-top: 40px;
			padding: 40px 48px;
		}
	}
</style>
