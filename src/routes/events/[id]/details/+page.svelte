<script>
	import ToolCard from "#lib/components/ToolCard.svelte";
	import ProgressCard from "#lib/components/ProgressCard.svelte";
	import ConfirmDialog from "#lib/components/ConfirmDialog.svelte";
	import CollapsibleCard from "#lib/components/CollapsibleCard.svelte";
	import { formatLongDate, formatMonthDay, formatTime } from "#lib/dates.js";
	import { eventIcon } from "#lib/event-icons.js";

	let { data, form } = $props();

	let tools = $derived([
		{ title: "To-do List", subtitle: data.event.tasksDone + " / " + data.event.tasksTotal + " tasks", href: "todo", icon: "fa-list-check" },
		{ title: "Wishlist", subtitle: data.wishlistCount + " items", href: "wishlist", icon: "fa-gift" },
		{ title: "Guest List", subtitle: data.guestCount + " guests", href: "guests", icon: "fa-user-group" },
		{ title: "Itinerary", subtitle: data.itineraryCount + " activities", href: "itinerary", icon: "fa-clock" },
		{ title: "Budget Tracker", subtitle: "$" + data.budgetTotal + " budget", href: "budget", icon: "fa-wallet" }
	]);

	let deleteDialog;

	function askDelete() {
		deleteDialog.open();
	}

	let shareMessage = $state("");

	async function shareInvite() {
		const shareData = {
			title: data.event.name,
			text: "You're invited to " + data.event.name + " on " + formatLongDate(data.event.date) + " at " + formatTime(data.event.time) + ", " + data.event.location + "!",
		};

		try {
			if (navigator.share === undefined) {
				await navigator.clipboard.writeText(shareData.text);
				shareMessage = "Invite copied! Paste it anywhere to share it.";
			} else {
				await navigator.share(shareData);
				shareMessage = "Invite shared!";
			}
		} catch (err) {
			if (String(err).includes("AbortError")) {
				shareMessage = "";
			} else {
				shareMessage = "Error: " + err;
			}
		}
	}

	async function shareLink() {
		if (form === null) {
			return;
		}

		const shareData = {
			title: "Hi! Help me plan " + data.event.name,
			text: "Join me in planning " + data.event.name + " on Plan-it:",
			url: form.inviteLink,
		};

		try {
			if (navigator.share === undefined) {
				await navigator.clipboard.writeText(form.inviteLink);
				shareMessage = "Link copied! Paste it anywhere to share it.";
			} else {
				await navigator.share(shareData);
				shareMessage = "Link shared!";
			}
		} catch (err) {
			if (String(err).includes("AbortError")) {
				shareMessage = "";
			} else {
				shareMessage = "Error: " + err;
			}
		}
	}
</script>

<svelte:head>
	<title>{data.event.name} · Plan-it</title>
</svelte:head>

<div class="content">
	<div class="top-bar">
		<a href="/" aria-label="Back" style="color: var(--foreground); font-size: 20px; text-decoration: none;">
			<i class="fa-solid fa-chevron-left"></i>
		</a>
		{#if data.isOwner}
			<button type="button" class="menu-button" aria-label="Delete event" onclick={askDelete}>
				<i class="fa-solid fa-trash-can"></i>
			</button>
		{/if}
	</div>

	<div class="event-info">
		<div class="event-icon"><i class="fa-solid {eventIcon(data.event.type)}"></i></div>
		<div>
			<h1 class="event-title">{data.event.name}</h1>
			<p class="event-detail">
				<i class="fa-regular fa-calendar"></i>
				{formatLongDate(data.event.date)}
				{#if data.event.time}
					| {formatTime(data.event.time)}
				{/if}
			</p>
			{#if data.event.location}
				<p class="event-detail"><i class="fa-solid fa-location-dot"></i> {data.event.location}</p>
			{/if}
		</div>
	</div>

	<div style="display: flex; gap: 12px; margin-bottom: 24px;">
		<a href="edit" class="edit-details-button">
			<i class="fa-solid fa-pen"></i> Edit details
		</a>
		<button type="button" class="share-button" onclick={shareInvite}>
			<i class="fa-solid fa-share-nodes"></i> Share Event
		</button>
	</div>

	{#if shareMessage}
		<p style="color: var(--muted-foreground); font-size: 14px; margin-bottom: 24px;">{shareMessage}</p>
	{/if}

	<CollapsibleCard title="Organizers" icon="fa-users-gear">
		<div style="display: flex; align-items: center; gap: 8px; min-height: 36px;">
			<i class="fa-solid fa-crown" style="color: var(--primary);"></i>
			<span style="flex-grow: 1;">{data.ownerName} (owner)</span>
		</div>
		{#each data.collaborators as person}
			<div style="display: flex; align-items: center; gap: 8px; min-height: 36px;">
				<i class="fa-solid fa-user" style="color: var(--muted-foreground);"></i>
				<span style="flex-grow: 1;">{person.name} (collaborator)</span>
				{#if data.isOwner}
					<button type="button" class="icon-button" aria-label={"Remove " + person.name} style="font-size: 16px;" command="show-modal" commandfor={"remove-person-" + person.id}>
						<i class="fa-regular fa-trash-can"></i>
					</button>

					<dialog id={"remove-person-" + person.id} style="margin: auto;">
						<h4>Remove {person.name}?</h4>
						<p style="color: var(--muted-foreground);">They won't see this event anymore. Their changes stay.</p>

						<form method="POST" action="?/removeCollaborator" class="dialog-buttons">
							<input type="hidden" name="person" value={person.id} />
							<button type="button" class="pure-button button-cancel" command="close" commandfor={"remove-person-" + person.id}>Cancel</button>
							<button type="submit" class="pure-button button-confirm">Remove</button>
						</form>
					</dialog>
				{/if}
			</div>
		{:else}
			<p style="color: var(--muted-foreground); font-size: 14px; min-height: 36px;">No collaborators yet.</p>
		{/each}

		<div style="margin-top: 12px;">
			{#if data.isOwner}
				<form method="POST" action="?/createInvite">
					<button type="submit" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;">
						<i class="fa-solid fa-user-plus"></i> Add collaborator
					</button>
				</form>
			{:else}
				<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;" command="show-modal" commandfor="leave-dialog">
					<i class="fa-solid fa-right-from-bracket"></i> Leave event
				</button>
			{/if}
		</div>
	</CollapsibleCard>

	{#if form}
		<p style="color: var(--muted-foreground); font-size: 14px; margin-bottom: 8px;">{form.message}</p>
		{#if form.inviteLink}
			<div style="display: flex; gap: 8px; margin-bottom: 24px;">
				<input type="text" readonly value={form.inviteLink} aria-label="Invite link" style="flex-grow: 1; padding: 8px 12px; border-radius: var(--radius);" />
				<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;" onclick={shareLink}>
					<i class="fa-solid fa-share-nodes"></i> Share link
				</button>
			</div>
		{/if}
	{/if}

	{#if data.tools.includes("todo")}
		<ProgressCard done={data.event.tasksDone} total={data.event.tasksTotal} />
	{/if}

	<div class="section-header">
		<h3>Event Tools</h3>
		<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;" command="show-modal" commandfor="tools-dialog">Edit tools</button>
	</div>

	<div class="tools-grid">
		{#each tools as tool}
			{#if data.tools.includes(tool.href)}
				<ToolCard title={tool.title} subtitle={tool.subtitle} href={tool.href} icon={tool.icon} />
			{/if}
		{/each}
	</div>

	{#if data.tools.includes("todo")}
		<div class="next-up">
			<h3>Next Up</h3>

			{#if data.event.nextTask}
				<div class="task">
					<form method="POST" action="?/markDone">
						<input type="hidden" name="id" value={data.event.nextTask.id} />
						<input type="hidden" name="task" value={data.event.nextTask.task} />
						<button type="submit" id="next-task" class="icon-button task-checkbox" style="font-size: 28px;" aria-label="Mark done: {data.event.nextTask.task}">
							<i class="fa-regular fa-square"></i>
						</button>
					</form>
					<div>
						<label for="next-task" class="task-name">{data.event.nextTask.task}</label>
						{#if data.event.nextTask.due}
							<p class="task-due">Due: {formatMonthDay(data.event.nextTask.due)}</p>
						{/if}
					</div>
				</div>
			{:else if data.event.tasksTotal > 0}
				<p style="margin-top: 12px; color: var(--muted-foreground);">All tasks done!</p>
			{:else}
				<p style="margin-top: 12px; color: var(--muted-foreground);">No tasks yet</p>
			{/if}
		</div>
	{/if}

	<div style="margin-top: 24px;">
		<CollapsibleCard title="History" icon="fa-clock-rotate-left">
			{#each data.history as line}
				<p style="font-size: 14px; margin-bottom: 8px;">
					<b>{line.who}</b> {line.text} <span style="color: var(--muted-foreground);">· {line.at.toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit", timeZone: "America/Chicago" })}</span>
				</p>
			{:else}
				<p style="color: var(--muted-foreground); font-size: 14px;">Nothing yet.</p>
			{/each}
		</CollapsibleCard>
	</div>

	<ConfirmDialog
		bind:this={deleteDialog}
		message="Are you sure you want to delete this event?"
		confirmLabel="Delete"
		action="?/delete"
	/>
</div>

<dialog id="leave-dialog" style="margin: auto;">
	<h4>Leave this event?</h4>
	<p style="color: var(--muted-foreground);">You'll need a new invite link to come back.</p>

	<form method="POST" action="?/leave" class="dialog-buttons">
		<button type="button" class="pure-button button-cancel" command="close" commandfor="leave-dialog">Cancel</button>
		<button type="submit" class="pure-button button-confirm">Leave</button>
	</form>
</dialog>

<dialog id="tools-dialog" style="margin: auto; width: 360px;">
	<h4>Edit tools</h4>

	{#each tools as tool}
		{#if data.tools.includes(tool.href)}
			<div style="display: flex; justify-content: space-between; align-items: center;">
				<span>{tool.title}</span>
				<button type="button" class="icon-button" aria-label={"Remove " + tool.title} style="font-size: 16px;" command="show-modal" commandfor={"remove-" + tool.href}>
					<i class="fa-regular fa-trash-can"></i>
				</button>
			</div>

			<dialog id={"remove-" + tool.href} style="margin: auto;">
				<h4>Are you sure you want to remove {tool.title}?</h4>

				<form method="POST" action="?/removeTool" class="dialog-buttons">
					<input type="hidden" name="tool" value={tool.href} />
					<button type="button" class="pure-button button-cancel" command="close" commandfor={"remove-" + tool.href}>Cancel</button>
					<button type="submit" class="pure-button button-confirm">Remove</button>
				</form>
			</dialog>
		{/if}
	{/each}

	{#if data.tools.length < 5}
		<form method="POST" action="?/addTool" style="display: flex; gap: 8px; margin-top: 16px;">
			<select name="tool" style="flex-grow: 1;">
				{#each tools as tool}
					{#if data.tools.includes(tool.href) === false}
						<option value={tool.href}>{tool.title}</option>
					{/if}
				{/each}
			</select>
			<button type="submit" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;">Add tool</button>
		</form>
	{:else}
		<p style="margin-top: 16px; color: var(--muted-foreground);">All tools added.</p>
	{/if}

	<div class="dialog-buttons">
		<button type="button" class="pure-button button-cancel" command="close" commandfor="tools-dialog">Done</button>
	</div>
</dialog>

<style>
	.content {
		max-width: 960px;
		margin: auto;
		padding: 16px;
	}

	.top-bar {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 16px;
	}

	.menu-button {
		width: 32px;
		height: 32px;
		border: 2px solid var(--foreground);
		border-radius: 50%;
		background-color: transparent;
		color: var(--foreground);
		padding: 0;
		font-size: 14px;
		cursor: pointer;
	}

	.event-info {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-bottom: 16px;
	}

	.event-icon {
		width: 80px;
		height: 80px;
		background-color: var(--card);
		color: var(--primary);
		border-radius: var(--radius);
		display: flex;
		justify-content: center;
		align-items: center;
		font-size: 36px;
		flex-shrink: 0;
	}

	.event-title {
		margin-top: 0;
		margin-bottom: 8px;
		font-size: 22px;
		font-weight: 600;
        overflow-wrap: anywhere;
	}

	.event-detail {
		margin-top: 4px;
		margin-bottom: 0;
		font-size: 14px;
		color: var(--muted-foreground);
	}

	.edit-details-button {
		flex-grow: 1;
		background-color: var(--card);
		color: var(--primary);
		border: 1px solid var(--primary);
		border-radius: 999px;
		padding: 10px;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
		text-align: center;
		text-decoration: none;
	}

	.share-button {
		flex-grow: 1;
		background-color: var(--primary);
		color: var(--primary-foreground);
		border: 1px solid var(--primary);
		border-radius: 999px;
		padding: 10px;
		font-size: 15px;
		font-weight: 600;
		cursor: pointer;
	}

	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
	}

	h3 {
		margin: 0;
		font-size: 18px;
		font-weight: 700;
	}

	.tools-grid {
		display: grid;
		grid-template-columns: 1fr 1fr;
		gap: 12px;
	}

	/* mobile first, 768px */
	@media (min-width: 768px) {
		.tools-grid {
			grid-template-columns: 1fr 1fr 1fr;
		}
	}

	.next-up {
		background-color: var(--secondary);
		border-radius: var(--radius);
		padding: 20px;
		margin-top: 24px;
	}

	.task {
		display: flex;
		align-items: center;
		gap: 16px;
		margin-top: 12px;
	}

	.task-checkbox {
		width: 32px;
		height: 32px;
		flex-shrink: 0;
		color: var(--primary);
	}

	.task-name {
		font-size: 18px;
	}

	.task-due {
		margin-top: 4px;
		margin-bottom: 0;
		font-size: 13px;
		color: var(--muted-foreground);
	}
</style>