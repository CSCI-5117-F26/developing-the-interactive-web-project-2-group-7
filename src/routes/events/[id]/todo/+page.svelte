<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import EditItemDialog from "#lib/components/EditItemDialog.svelte";
	import { formatMonthDay } from "#lib/dates.js";

	let { data, form } = $props();

	let taskFields = [
		{ label: "Task", name: "task", type: "text", optional: false },
		{ label: "Due date", name: "due", type: "date", optional: true },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<div class="tool-page"  style="margin-top: 20px;">
	<ToolPageHeader title="To-do List" eventName={data.eventName} />

	<AddItemDialog
		sectionTitle="Tasks"
		buttonLabel="+ Add task"
		dialogTitle="Add Task"
		fields={taskFields}
	/>

	{#if form}
		<p role="alert" style="color: var(--destructive); font-size: 14px; margin-bottom: 12px;">{form.message}</p>
	{/if}

	<ul class="item-list">
		{#each data.todos as todo (todo.id)}
			<li class="item-row">
				{#if todo.done}
					<form method="POST" action="?/markNotDone">
						<input type="hidden" name="id" value={todo.id} />
						<input type="hidden" name="task" value={todo.task} />
						<button class="icon-button" type="submit" aria-label="Mark not done: {todo.task}">
							<i class="fa-solid fa-square-check"></i>
						</button>
					</form>
				{:else}
					<form method="POST" action="?/markDone">
						<input type="hidden" name="id" value={todo.id} />
						<input type="hidden" name="task" value={todo.task} />
						<button class="icon-button" type="submit" aria-label="Mark done: {todo.task}">
							<i class="fa-regular fa-square"></i>
						</button>
					</form>
				{/if}
				<div style="flex-grow: 1;">
					<span class="item-title" class:done={todo.done}>{todo.task}</span>
					{#if todo.due}
						<span class="item-sub">Due: {formatMonthDay(todo.due)}</span>
					{/if}
				</div>
				<EditItemDialog dialogTitle="Edit Task" fields={taskFields} item={todo} />
			</li>
		{:else}
			<p class="item-sub">No tasks yet.</p>
		{/each}
	</ul>
</div>

<style>
	.done {
		color: var(--muted-foreground);
		text-decoration: line-through;
	}
</style>