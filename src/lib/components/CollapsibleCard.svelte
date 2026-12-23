<script>
	let { title, icon, children } = $props();

	let open = $state(false);

	function toggle() {
		if (open) {
			open = false;
		} else {
			open = true;
		}
	}
</script>

<div class="card">
	<button type="button" class="toggle" onclick={toggle} aria-expanded={open}>
		<div class="icon"><i class="fa-solid {icon}"></i></div>
		<h3>{title}</h3>
		{#if open}
			<i class="fa-solid fa-chevron-up" style="color: var(--muted-foreground);"></i>
		{:else}
			<i class="fa-solid fa-chevron-down" style="color: var(--muted-foreground);"></i>
		{/if}
	</button>

	{#if open}
		<div style="margin-top: 16px;">
			{@render children()}
		</div>
	{/if}
</div>

<style>
	.card {
		border-radius: var(--radius);
		padding: 16px 12px;
		background-color: var(--card);
		box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
		margin-bottom: 24px;
	}

	.toggle {
		display: flex;
		align-items: center;
		gap: 12px;
		width: 100%;
		background: none;
		border: none;
		padding: 0;
		color: inherit;
		text-align: left;
		cursor: pointer;
	}

	.icon {
		height: 36px;
		width: 36px;
		background-color: var(--secondary);
		color: var(--primary);
		border-radius: 8px;
		display: flex;
		justify-content: center;
		align-items: center;
		flex-shrink: 0;
	}

	h3 {
		flex-grow: 1;
		margin: 0;
		font-size: 18px;
		font-weight: 700;
	}
</style>
