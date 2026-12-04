<script>
	import ProgressBar from "#lib/components/ProgressBar.svelte";

	let { done, total } = $props();

	let percent = $derived(Math.round((done / total) * 100));
</script>

<div class="card">
	<h3>Preparation Progress</h3>

	<div class="row">
		<p>{done} of {total} tasks done</p>
		{#if total > 0}
			<p>{percent}%</p>
		{/if}
	</div>

	<ProgressBar done={done} total={total} label="Preparation progress" />
</div>

<style>
	.card {
		border-radius: var(--radius);
		padding: 16px;
		background-color: var(--card);
		box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
		margin-bottom: 24px;
	}

	h3 {
		margin-top: 0;
		margin-bottom: 8px;
		font-size: 18px;
		font-weight: 600;
	}

	p {
		margin: 0;
		font-size: 13px;
		color: var(--muted-foreground);
	}

	.row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 8px;
	}
</style>