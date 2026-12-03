<script>
	let { done, total } = $props();

	let percent = $derived(Math.round((done / total) * 100));
</script>

<div class="card">
	<h3>Preparation Progress</h3>

	<div class="row">
		<p>{done} of {total} tasks done</p>
		<p>{percent}%</p>
	</div>

	<div class="bar">
		<div class="bar-fill" style="width: {percent}%"></div>
	</div>
</div>

<style>
	.card {
		border: 1px solid #ccc;
		border-radius: 5px;
		padding: 16px;
		background-color: white;
		margin-bottom: 16px;
	}

	h3 {
		margin-top: 0;
		margin-bottom: 12px;
	}

	p {
		margin: 0;
	}

	.row {
		display: flex;
		justify-content: space-between;
		margin-bottom: 8px;
	}

	.bar {
		background-color: #ddd;
		border-radius: 5px;
	}

	.bar-fill {
		height: 10px;
		background-color: #888;
		border-radius: 5px;
	}
</style>