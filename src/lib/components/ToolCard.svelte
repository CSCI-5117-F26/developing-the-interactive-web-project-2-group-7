<script>
	let { title, subtitle } = $props();
</script>

<div class="card">
	<div class="icon"></div>

	<div class="text">
		<h4>{title}</h4>
		<p>{subtitle}</p>
	</div>

	<span>&gt;</span>
</div>

<style>
	.card {
		display: flex;
		align-items: center;
		gap: 12px;
		border: 1px solid #ccc;
		border-radius: 5px;
		padding: 16px;
		background-color: white;
	}

	.icon {
		height: 32px;
		width: 32px;
		background-color: #bbb;
		flex-shrink: 0;
	}

	.text {
		flex-grow: 1;
	}

	h4, p {
		margin: 0;
	}
</style>