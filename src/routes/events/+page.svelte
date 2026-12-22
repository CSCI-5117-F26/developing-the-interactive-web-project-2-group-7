<script lang="ts">
	import './my-events.css';
	import { daysUntil, formatLongDate } from '#lib/dates.js';
	import { eventIcon } from '#lib/event-icons.js';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();

	type Tab = 'all' | 'upcoming' | 'past';
	let tab = $state<Tab>('all');

	// Split using the user's local date, Upcoming: soonest first, Past: most recent first
	const upcoming = $derived(data.events.filter((e) => daysUntil(e.date) >= 0));
	const past = $derived(data.events.filter((e) => daysUntil(e.date) < 0).reverse());
	const all = $derived([...upcoming, ...past]);

	const tabs = $derived([
		{ key: 'all' as const, label: 'All', list: all },
		{ key: 'upcoming' as const, label: 'Upcoming', list: upcoming },
		{ key: 'past' as const, label: 'Past', list: past }
	]);
	const shown = $derived(tabs.find((t) => t.key === tab)!.list);
</script>

<svelte:head>
	<title>My Events · Plan-it</title>
</svelte:head>

<div class="my-events-page page-container">
	<header class="page-header">
		<a class="back-button" href="/" aria-label="Back to Home">
			<i class="fa-solid fa-chevron-left" aria-hidden="true"></i>
		</a>
		<h1 class="page-title">My Events</h1>
	</header>

	{#if data.events.length === 0}
		<!-- No events -->
		<section class="no-events">
			<i class="fa-regular fa-calendar-check no-events-icon" aria-hidden="true"></i>
			<h2>No events yet</h2>
			<p>Create your first event to get started!</p>
			<a class="create-button" href="/create-party">Create New Event</a>
		</section>
	{:else}
		<div class="tabs" role="tablist" aria-label="Filter events">
			{#each tabs as t (t.key)}
				<button
					role="tab"
					class="tab"
					class:active={tab === t.key}
					aria-selected={tab === t.key}
					aria-controls="event-list"
					onclick={() => (tab = t.key)}
				>
					{t.label} ({t.list.length})
				</button>
			{/each}
		</div>

		<div id="event-list" role="tabpanel">
			{#if shown.length > 0}
				<ul class="event-cards">
					{#each shown as event (event.id)}
						{@const isPast = daysUntil(event.date) < 0}
						<li>
							<a class="event-card" class:past={isPast} href="/events/{event.id}/details">
								<span class="card-thumb" aria-hidden="true">
									<i class="fa-solid {eventIcon(event.type)}"></i>
								</span>

								<span class="card-body">
									<span class="card-title">{event.name}</span>
									<span class="card-date">{formatLongDate(event.date)}</span>
									{#if event.location}
										<span class="card-location">
											<i class="fa-solid fa-location-dot" aria-hidden="true"></i>
											{event.location}
										</span>
									{/if}
								</span>

								<span class="status" class:status-past={isPast}>
									{isPast ? 'Past' : 'Upcoming'}
								</span>
								<i class="fa-solid fa-chevron-right card-chevron" aria-hidden="true"></i>
							</a>
						</li>
					{/each}
				</ul>
			{:else}
				<p class="tab-empty">
					{tab === 'past' ? 'No past events yet.' : 'No upcoming events.'}
				</p>
			{/if}
		</div>
	{/if}
</div>
