<script>
	let { title, eventName } = $props();
</script>

<div style="display: flex; align-items: center; gap: 12px;">
	<a href="details" aria-label="Back" style="color: var(--foreground); font-size: 20px; text-decoration: none;">
		<i class="fa-solid fa-chevron-left"></i>
	</a>
	<h1 class="tool-title">{title}</h1>
</div>

<h2 class="event-name">{eventName}</h2>
<p class="tools-label">Event Tools</p>