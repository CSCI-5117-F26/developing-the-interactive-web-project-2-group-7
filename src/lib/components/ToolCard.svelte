<script>
	let { title, subtitle, href, icon } = $props();
</script>

<a class="card" href={href}>
	<div class="icon"><i class="fa-solid {icon}"></i></div>

	<div class="text">
		<h4>{title}</h4>
		<p>{subtitle}</p>
	</div>

	<i class="fa-solid fa-chevron-right" style="color: var(--muted-foreground);"></i>
</a>

<style>
	.card {
		display: flex;
		align-items: center;
		gap: 12px;
		border-radius: var(--radius);
		padding: 16px 12px;
		background-color: var(--card);
		box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
		color: var(--foreground);
		text-decoration: none;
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

	.text {
		flex-grow: 1;
	}

	h4 {
		margin: 0;
		font-size: 15px;
		font-weight: 700;
	}

	p {
		margin-top: 4px;
		margin-bottom: 0;
		font-size: 13px;
		color: var(--muted-foreground);
	}
</style>