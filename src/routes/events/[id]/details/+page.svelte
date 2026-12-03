<script>
	import ToolCard from "#lib/components/ToolCard.svelte";
	import ProgressCard from "#lib/components/ProgressCard.svelte";

	let tools = [
		{ title: "To-do List", subtitle: "4 / 12 tasks", href: "todo" },
		{ title: "Wishlist", subtitle: "2 items", href: "wishlist" },
		{ title: "Guest List", subtitle: "8 guests", href: "guests" },
		{ title: "Itinerary", subtitle: "4 activities", href: "itinerary" },
		{ title: "Budget Tracker", subtitle: "$200 / $500", href: "budget" },
		{ title: "Inspo Board", subtitle: "6 ideas", href: "inspo" }
	];
</script>

<div class="content">
	<div class="top-bar">
		<a href="/" class="back-link" aria-label="Back"><i class="fa-solid fa-chevron-left"></i></a>
		<button type="button" class="menu-button" aria-label="More options"><i class="fa-solid fa-ellipsis"></i></button>
	</div>

	<div class="event-info">
		<div class="event-icon"><i class="fa-solid fa-gift"></i></div>
		<div>
			<h1 class="event-title">Alex's birthday party</h1>
			<p class="event-detail"><i class="fa-solid fa-calendar"></i> Sun, Nov 29, 2026 | 9:00 pm</p>
			<p class="event-detail"><i class="fa-solid fa-location-dot"></i> Coffman Memorial Union</p>
		</div>
	</div>
    	<div class="event-actions">
		<button type="button" class="edit-details-button">
			<i class="fa-solid fa-pen"></i> Edit details
		</button>
		<button type="button" class="share-button">
			<i class="fa-solid fa-share-nodes"></i> Share Invite
		</button>
	</div>
	<ProgressCard done={4} total={12} />

	<div class="section-header">
		<h3>Event Tools</h3>
		<button type="button" class="edit-tools-button">Edit tools</button>
	</div>

	<div class="tools-grid">
		{#each tools as tool}
			<ToolCard title={tool.title} subtitle={tool.subtitle} href={tool.href} />
		{/each}
	</div>

	<div class="next-up">
		<h3>Next Up</h3>

		<div class="task">
			<input type="checkbox" id="next-task" class="task-checkbox" />
			<div>
				<label for="next-task" class="task-name">Decorate living room</label>
				<p class="task-due">Due: Nov 19</p>
			</div>
		</div>
	</div>
</div>

<style>
	.content {
		max-width: 960px;
		margin: auto;
		padding: 16px;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}

	h3 {
		margin: 0;
	}

	.edit-tools-button {
		background-color: white;
		color: black;
		border: 1px solid #ccc;
		border-radius: 12px;
		padding: 6px 16px;
		font-size: 14px;
	}

	.tools-grid {
		display: grid;
		grid-template-columns: 150px 150px;
		gap: 12px;
		justify-content: center;
	}

	/* mobile first, 768px */
	@media (min-width: 768px) {
		.tools-grid {
			grid-template-columns: 220px 220px 220px;
		}
	}

	.next-up {
		background-color: #ddd;
		border-radius: 12px;
		padding: 16px;
		margin-top: 16px;
	}

	.task {
		display: flex;
		align-items: center;
		gap: 12px;
		margin-top: 12px;
	}

	.task-checkbox {
		width: 30px;
		height: 30px;
		flex-shrink: 0;
	}

	.task-name {
		font-size: 18px;
	}

	.task-due {
		margin: 0;
		font-size: 14px;
	}
</style>