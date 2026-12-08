<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import { formatMonthDay } from "#lib/dates.js";

	let { data } = $props();

	let taskFields = [
		{ label: "Task", name: "task", type: "text", optional: false },
		{ label: "Due date", name: "due", type: "date", optional: true },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<div class="tool-page">
	<ToolPageHeader title="To-do List" eventName={data.eventName} />

	<AddItemDialog
		sectionTitle="Tasks"
		buttonLabel="+ Add task"
		dialogTitle="Add Task"
		fields={taskFields}
	/>

	<ul class="item-list">
		{#each data.todos as todo (todo.id)}
			<li class="item-row">
				<input type="checkbox" checked={todo.done} aria-label="Done" />
				<div style="flex-grow: 1;">
					<span class="item-title">{todo.task}</span>
					{#if todo.done}
						<span class="item-sub">Done</span>
					{:else if todo.due}
						<span class="item-sub">Due: {formatMonthDay(todo.due)}</span>
					{/if}
				</div>
				<button type="button" class="icon-button" aria-label="Edit task" style="font-size: 16px;">
					<i class="fa-solid fa-pen"></i>
				</button>
			</li>
		{:else}
			<p class="item-sub">No tasks yet.</p>
		{/each}
	</ul>
</div>