<script>
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";

	let expenseFields = [
		{ label: "Expense name", name: "name", type: "text", optional: false },
		{ label: "Amount ($)", name: "amount", type: "number", step: "0.01", optional: false },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<AddItemDialog
	sectionTitle="Expenses"
	buttonLabel="+ Add expense"
	dialogTitle="Add Expense"
	fields={expenseFields}
/>