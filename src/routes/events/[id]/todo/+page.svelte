<script>
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";

	let taskFields = [
		{ label: "Task", name: "task", type: "text", optional: false },
		{ label: "Due date", name: "dueDate", type: "date", optional: true },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<AddItemDialog
	sectionTitle="Tasks"
	buttonLabel="+ Add task"
	dialogTitle="Add Task"
	fields={taskFields}
/>