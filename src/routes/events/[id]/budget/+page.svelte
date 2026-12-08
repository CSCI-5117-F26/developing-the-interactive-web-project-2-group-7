<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import ProgressBar from "#lib/components/ProgressBar.svelte";
	import { sampleEvent } from "#lib/template-data.js";

	let expenseFields = [
		{ label: "Expense name", name: "name", type: "text", optional: false },
		{ label: "Amount ($)", name: "amount", type: "number", step: "0.01", optional: false },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<div class="tool-page">
	<ToolPageHeader title="Budget Tracker" eventName={sampleEvent.name} />

	<div class="budget-card">
		<div style="display: flex; justify-content: space-between; align-items: center;">
			<span style="color: var(--muted-foreground); font-weight: 700;">Total Budget</span>
			<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;">
				<i class="fa-solid fa-pen"></i> Edit
			</button>
		</div>

		<p style="margin: 8px 0; font-size: 24px;">{"$" + sampleEvent.budget.total}</p>

		<div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
			<span class="item-sub">Spent: 0</span>
			<span class="item-sub">Remaining: 0</span>
		</div>

		<ProgressBar done={100} total={sampleEvent.budget.total} label="Budget spent" />
	</div>

	<AddItemDialog
		sectionTitle="Expenses"
		buttonLabel="+ Add expense"
		dialogTitle="Add Expense"
		fields={expenseFields}
	/>

	<ul class="item-list">
		{#each sampleEvent.budget.expenses as expense (expense.id)}
			<li class="item-row">
				<span class="item-title" style="flex-grow: 1;">{expense.name}</span>
				<span>{"$" + expense.amount}</span>
				<button type="button" class="icon-button" aria-label="Delete expense" style="font-size: 16px;">
					<i class="fa-regular fa-trash-can"></i>
				</button>
			</li>
		{/each}
	</ul>
</div>

<style>
	.budget-card {
		background-color: var(--card);
		border-radius: var(--radius);
		box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
		padding: 16px;
		margin-bottom: 24px;
	}
</style>