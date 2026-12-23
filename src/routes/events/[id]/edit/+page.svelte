<script>
	import EventDetails from "#lib/components/create/EventDetails.svelte";

	let { data, form } = $props();
</script>

<svelte:head>
	<title>Edit {data.event.name} · Plan-it</title>
</svelte:head>

<div class="tool-page">
	<div style="display: flex; align-items: center; gap: 12px;">
		<a href="details" aria-label="Back" style="color: var(--foreground); font-size: 20px; text-decoration: none;">
			<i class="fa-solid fa-chevron-left"></i>
		</a>
		<h1 class="tool-title">Edit details</h1>
	</div>

	<form method="POST" action="?/save">
		<EventDetails name={data.event.name} description={data.event.description} date={data.event.date} time={data.event.time} location={data.event.location} />

		{#if form}
			<p role="alert" style="color: var(--destructive); font-size: 14px; margin-top: 12px;">{form.message}</p>
		{/if}

		<div class="edit-buttons">
			<a href="details" id="cancel-button" class="pill-button">Cancel</a>
			<button type="submit" id="save-button" class="pill-button">Save</button>
		</div>
	</form>
</div>

<style>
	.edit-buttons {
		display: grid;
		grid-template-columns: repeat(2, 1fr);
		gap: 12px;
		margin-top: 24px;
	}

	.pill-button {
		height: 48px;
		font-size: 16px;
		cursor: pointer;
	}

	#cancel-button {
		display: grid;
		place-items: center;
		text-decoration: none;
		background-color: var(--card);
		border-color: var(--foreground);
		color: var(--foreground);
	}

	#save-button {
		color: var(--background);
		background-color: var(--foreground);
		border-color: var(--foreground);
	}
</style>
