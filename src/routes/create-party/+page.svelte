<script lang="ts">
	import EventGrid from '#lib/components/create/EventGrid.svelte';
	import { goto } from '$app/navigation';
	import { enhance } from '$app/forms';
	import { tick } from 'svelte';
	import EventCreated from '../../lib/components/create/EventCreated.svelte';
	import EventDetails from '../../lib/components/create/EventDetails.svelte';
	import ToolGrid from '../../lib/components/create/ToolGrid.svelte';

	let page = $state(1);

	// Form values
	let type = $state('');
	let name = $state('');
	let description = $state('');
	let date = $state('');
	let time = $state('');
	let location = $state('');
	let tools = $state<string[]>([]);

	let submitting = $state(false);
	let errorMessage = $state('');
	let createdId = $state('');
	let pageEls: HTMLElement[] = $state([]);

	async function showPage(n: number) {
		page = n;
		errorMessage = '';
		await tick();
		window.scrollTo({ top: 0 });
	}

	// Only goes to the next page if everything on this page is filled in correct
	function nextpage() {
		const fields = pageEls[page]?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>('input, textarea') ?? [];
		for (const field of fields) {
			if (!field.checkValidity()) {
				field.reportValidity(); 
				return;
			}
		}
		showPage(page + 1);
	}

	// back
	function prevpage() {
		showPage(page - 1);
	}

	function createAnother() {
		type = name = description = date = time = location = '';
		tools = [];
		createdId = '';
		showPage(1);
	}
</script>

<svelte:head>
	<title>Create Event · Plan-it</title>
</svelte:head>

<div class="create-page">
	<div class="back-button-container">
		<button class="event-back-button" type="button" aria-label="Back to Home" onclick={() => goto('/')}>
			<i class="fa-solid fa-chevron-left" aria-hidden="true"></i> Create Event
		</button>
	</div>

	{#if page == 4}
		<EventCreated eventId={createdId} onCreateAnother={createAnother} />
	{:else}
		<!-- each page is checked in nextpage -->
		<form
			method="POST"
			action="?/create"
			novalidate
			use:enhance={() => {
				submitting = true;
				return async ({ result, update }) => {
					submitting = false;
					if (result.type === 'success' && result.data?.id) {
						createdId = String(result.data.id);
						showPage(4);
					} else if (result.type === 'failure') {
						await showPage(Number(result.data?.step) || page);
						errorMessage = String(result.data?.message ?? 'Please check your event details.');
					} else if (result.type === 'error') {
						errorMessage = 'Something went wrong. Please try again.';
					} else {
						await update();
					}
				};
			}}
		>
			<!-- All pages stay in the form so everything is submitted -->
			<div hidden={page != 1} bind:this={pageEls[1]}>
				<EventGrid bind:type />
			</div>
			<div hidden={page != 2} bind:this={pageEls[2]}>
				<EventDetails bind:name bind:description bind:date bind:time bind:location />
			</div>
			<div hidden={page != 3} bind:this={pageEls[3]}>
				<ToolGrid bind:tools />
			</div>

			{#if errorMessage}
				<p class="create-error" role="alert">{errorMessage}</p>
			{/if}

			<div class="nav-buttons-container">
				{#if page > 1}
					<button id="back-button" class="pill-button" type="button" onclick={() => prevpage()}>Back</button>
				{/if}
				{#if page == 1 || (page == 2 && type == 'Custom')}
					<button id="next-button" class="pill-button" type="button" onclick={() => nextpage()}>Next</button>
				{/if}
				{#if page == 3 || (page == 2 && type != 'Custom')}
					<button id="create-button" class="pill-button" type="submit" disabled={submitting}>
						{submitting ? 'Creating…' : 'Create Event'}
					</button>
				{/if}
			</div>
		</form>
	{/if}
</div>

<style>
	/* matching home page width */
	.create-page {
		max-width: 900px;
		margin: 0 auto;
		padding: 24px 16px 32px;
		box-sizing: border-box;
	}

	.back-button-container {
		display: flex;
	}

	.event-back-button {
		display: flex;
		align-items: center;
		gap: 10px;
		min-height: 44px;
		padding: 0 8px 0 0;
		border: none;
		background: none;
		color: var(--foreground);
		font-size: 18px;
		font-weight: 600;
		cursor: pointer;
	}

	.nav-buttons-container {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
		margin-top: 24px;
	}

	#next-button,
	#create-button {
		grid-column: 2;
	}

	.pill-button {
		height: 48px;
		font-size: 16px;
		cursor: pointer;
	}

	#back-button {
		background-color: var(--card);
		border-color: var(--border);
		color: var(--foreground);
	}

	#next-button,
	#create-button {
		color: var(--primary-foreground);
		background-color: var(--primary);
		border-color: var(--primary);
	}

    #back-button:hover {
        background-color: var(--accent);
    }

    #next-button:hover {
	filter: brightness(1.08);
}

	#create-button:disabled {
		opacity: 0.6;
		cursor: wait;
	}

	.create-error {
		margin: 16px 0 0;
		padding: 10px 14px;
		border-radius: var(--radius);
		background-color: rgb(220 38 38 / 10%);
		color: var(--destructive);
		font-size: 14px;
	}

	@media (min-width: 768px) {
		.create-page {
			padding: 40px 48px;
		}
	}
</style>