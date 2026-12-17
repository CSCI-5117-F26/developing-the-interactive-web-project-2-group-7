<script lang="ts">
	let { done, total, label }: { done: number; total: number; label: string } = $props();
	const percent = $derived(total > 0 ? Math.round((done / total) * 100) : 0);
</script>

<div
	class="progress"
	role="progressbar"
	aria-label={label}
	aria-valuemin="0"
	aria-valuemax={total}
	aria-valuenow={done}
>
	<div class="progress-fill" style:width="{percent}%"></div>
</div>

<style>
	.progress {
		flex: 1 1 auto;
		height: 8px;
		border-radius: 999px;
		background-color: var(--progress-track, var(--muted));
		overflow: hidden;
	}

	.progress-fill {
		height: 100%;
		border-radius: inherit;
		background-color: var(--progress-fill, var(--primary));
		transition: width 0.3s ease;
	}
</style>
