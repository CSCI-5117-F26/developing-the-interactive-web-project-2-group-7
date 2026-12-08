<script lang="ts">
	import { enhance } from '$app/forms';
	import './home.css';
	import ProgressBar from '#lib/components/ProgressBar.svelte';
	import ConfirmDialog from '#lib/components/ConfirmDialog.svelte';
	import {
		countdownLabel,
		daysUntil,
		formatLongDate,
		formatMonthDay,
		formatShortDate,
		formatTime
	} from '#lib/dates.js';
	import { eventIcon } from '#lib/event-icons.js';
	import type { EventSummary } from '#lib/types.js';

	let {
		user,
		events,
		dev = false
	}: { user: { name: string }; events: EventSummary[]; dev?: boolean } = $props();

	// "Upcoming" uses the user's local date.
	const upcoming = $derived(events.filter((e) => daysUntil(e.date) >= 0));
	const next = $derived(upcoming[0]);
	const later = $derived(upcoming.slice(1, 4));
	const firstName = $derived(user.name.split(' ')[0]);

	let seeding = $state(false);

	let logoutDialog;

	function askLogout() {
		logoutDialog.open();
	}
</script>

<div class="home-page">
	<header class="home-header">
		<div>
			<p class="home-brand"><i class="fa-solid fa-earth-americas"></i> Plan-it</p>
			<h1>Hi {firstName}!</h1>
			<p class="home-tagline">Plan, organize, and have a stress-free event</p>
		</div>
		<!-- Temoporary logout for testing-->
		<button class="home-logout" aria-label="Log out" title="Log out" onclick={askLogout}>
			<i class="fa-solid fa-arrow-right-from-bracket"></i>
		</button>
	</header>

	{#if next}
		<!-- Next up -->
		<section aria-labelledby="next-up-title">
			<a class="next-card" href="/events/{next.id}/details">
				<div class="next-top">
					<h2 id="next-up-title" class="next-label">Next up</h2>
					<span class="badge">{countdownLabel(next.date)}</span>
				</div>

				<p class="next-name">
					{next.name}
					<span class="next-arrow" aria-hidden="true"><i class="fa-solid fa-chevron-right"></i></span>
				</p>

				<p class="next-meta">
					<i class="fa-regular fa-calendar" aria-hidden="true"></i>
					{formatLongDate(next.date)}{#if next.time}&nbsp;&nbsp;{formatTime(next.time)}{/if}
				</p>

				{#if next.tasksTotal > 0}
					<div class="progress-row">
						<ProgressBar done={next.tasksDone} total={next.tasksTotal} label="Task progress" />
						<span class="progress-text">{next.tasksDone} of {next.tasksTotal} tasks</span>
					</div>
					{#if next.nextTask}
						<p class="next-task">
							<span>Next: {next.nextTask.task}</span>
							{#if next.nextTask.due}<span>Due: {formatMonthDay(next.nextTask.due)}</span>{/if}
						</p>
					{:else}
						<p class="next-task">All tasks done!</p>
					{/if}
				{:else}
					<p class="next-task">No tasks yet</p>
				{/if}
			</a>
		</section>

		<!-- Your upcoming events -->
		<section aria-labelledby="upcoming-title">
			<div class="section-head">
				<h2 id="upcoming-title">Your upcoming events</h2>
				<a href="/events">View all</a>
			</div>

			{#if later.length > 0}
				<ul class="event-list">
					{#each later as event (event.id)}
						<li>
							<a class="event-row" href="/events/{event.id}/details">
								<span class="event-thumb" aria-hidden="true">
									<i class="fa-solid {eventIcon(event.type)}"></i>
								</span>
								<span class="event-body">
									<span class="event-title-row">
										<span class="event-title">{event.name}</span>
										<span class="badge">{countdownLabel(event.date)}</span>
									</span>
									<span class="event-sub">
										{formatShortDate(event.date)}
										{#if event.tasksTotal > 0}
											&nbsp;{event.tasksDone} out of {event.tasksTotal} items done
										{/if}
									</span>
									{#if event.tasksTotal > 0}
										<ProgressBar
											done={event.tasksDone}
											total={event.tasksTotal}
											label="{event.name} task progress"
										/>
									{/if}
								</span>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="muted-card">No other upcoming events.</p>
			{/if}
		</section>

		<a class="create-button" href="/create-party">
			<i class="fa-solid fa-plus" aria-hidden="true"></i> Create New Event
		</a>
	{:else}
		<!-- Empty state -->
		<section class="empty-state">
			<i class="fa-regular fa-calendar-check empty-icon" aria-hidden="true"></i>
			<h2>No upcoming events</h2>
			<p>Create your first event to get started!</p>
			<a class="create-button" href="/create-party">
				<i class="fa-solid fa-plus" aria-hidden="true"></i> Create New Event
			</a>

			{#if dev}
				<form
					method="POST"
					action="?/addSampleEvents"
					use:enhance={() => {
						seeding = true;
						return async ({ update }) => {
							await update();
							seeding = false;
						};
					}}
				>
					<button class="dev-button" disabled={seeding}>
						{seeding ? 'Adding…' : 'Add sample events (dev only)'}
					</button>
				</form>
			{/if}
		</section>
	{/if}

	<ConfirmDialog
		bind:this={logoutDialog}
		message="Are you sure you want to log out?"
		confirmLabel="Log out"
		action="/logout"
	/>
</div>