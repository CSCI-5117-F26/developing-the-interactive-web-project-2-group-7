<script>
	let { title, subtitle, href } = $props();
</script>

<a class="card" href={href}>
	<div class="icon"></div>

	<div class="text">
		<h4>{title}</h4>
		<p>{subtitle}</p>
	</div>

	<span>&gt;</span>
</a>

<style>
	.card {
		display: flex;
		align-items: center;
		gap: 12px;
		border: 1px solid #ccc;
		border-radius: 8px;
		padding: 16px 12px;
		background-color: white;
		color: black;
		text-decoration: none;
	}

	.icon {
		height: 28px;
		width: 28px;
		background-color: #bbb;
		border-radius: 4px;
		flex-shrink: 0;
	}

	.text {
		flex-grow: 1;
	}

	h4 {
		margin: 0;
		font-size: 15px;
	}

	p {
		margin-top: 4px;
		margin-bottom: 0;
		font-size: 13px;
	}

	span {
		font-size: 18px;
	}
</style>