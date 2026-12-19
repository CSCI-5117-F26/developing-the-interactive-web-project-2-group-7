<script>
	let { data, form } = $props();
</script>

<svelte:head>
	<title>Join event · Plan-it</title>
</svelte:head>

<div class="join">
	<div class="join-icon" aria-hidden="true"><i class="fa-solid fa-user-plus"></i></div>

	{#if data.problem}
		<h1 class="join-title">{data.problem}</h1>
		{#if data.eventId}
			<a class="pill-button" id="join-button" href={"/events/" + data.eventId + "/details"}>Open event</a>
		{/if}
		<a class="pill-button" href="/">Go home</a>
	{:else}
		<h1 class="join-title">Help plan {data.eventName}?</h1>
		<p class="join-text">You've been invited as a collaborator. You can edit everything, but only the owner can delete the event.</p>
		<form method="POST" action="?/join" style="width: 100%; max-width: 400px;">
			<button type="submit" class="pill-button" id="join-button">Join event</button>
		</form>
		<a class="pill-button" href="/">Not now</a>
		{#if form}
			<p role="alert" style="color: var(--destructive);">{form.message}</p>
		{/if}
	{/if}
</div>

<style>
	.join {
		display: flex;
		flex-direction: column;
		align-items: center;
		margin-top: 40px;
		text-align: center;
	}
	.join-icon {
		display: grid;
		place-items: center;
		width: 96px;
		height: 96px;
		border-radius: 999px;
		border: 6px solid var(--foreground);
		color: var(--foreground);
		font-size: 44px;
		box-sizing: border-box;
	}
	.join-title {
		margin: 20px 0 8px;
		font-size: 30px;
		font-weight: 700;
	}
	.join-text {
		margin: 0 0 28px;
		color: var(--muted-foreground);
	}
	.pill-button {
		display: grid;
		place-items: center;
		width: 100%;
		max-width: 400px;
		height: 48px;
		margin-bottom: 12px;
		box-sizing: border-box;
		font-size: 16px;
		color: var(--foreground);
		border-color: var(--foreground);
		text-decoration: none;
		cursor: pointer;
	}
	#join-button {
		background-color: var(--foreground);
		color: var(--background);
	}
</style>
