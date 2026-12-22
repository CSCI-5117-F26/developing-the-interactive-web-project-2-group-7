<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import EditItemDialog from "#lib/components/EditItemDialog.svelte";
	import ProgressBar from "#lib/components/ProgressBar.svelte";

	let { data, form } = $props();

	let expenseFields = [
		{ label: "Expense name", name: "name", type: "text", optional: false },
		{ label: "Amount", name: "amount", type: "number", step: "0.01", prefix: "$", optional: false },
		{ label: "Notes", name: "notes", type: "textarea", optional: true }
	];
</script>

<div class="tool-page"  style="margin-top: 20px;">
	<ToolPageHeader title="Budget Tracker" eventName={data.eventName} />

	<div class="budget-card">
		<div style="display: flex; justify-content: space-between; align-items: center;">
			<span style="color: var(--muted-foreground); font-weight: 700;">Total Budget</span>
			<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;" command="show-modal" commandfor="total-dialog">
				<i class="fa-solid fa-pen"></i> Edit
			</button>
		</div>

		<p style="margin: 8px 0; font-size: 24px;">{"$" + data.total.toFixed(2)}</p>

		<div style="display: flex; justify-content: space-between; margin-bottom: 8px;">
			<span class="item-sub">Spent: {"$" + data.spent.toFixed(2)}</span>
			{#if data.spent > data.total}
				<span class="item-sub" style="color: var(--destructive);">Over budget: {"$" + (data.spent - data.total).toFixed(2)}</span>
			{:else}
				<span class="item-sub">Remaining: {"$" + (data.total - data.spent).toFixed(2)}</span>
			{/if}
		</div>

		{#if data.spent > data.total}
			<ProgressBar done={data.spent} total={data.total} label="Budget spent" --progress-fill="var(--destructive)" />
		{:else}
			<ProgressBar done={data.spent} total={data.total} label="Budget spent" />
		{/if}
	</div>

	<AddItemDialog
		sectionTitle="Expenses"
		buttonLabel="+ Add expense"
		dialogTitle="Add Expense"
		fields={expenseFields}
	/>

	{#if form}
		<p role="alert" style="color: var(--destructive); font-size: 14px; margin-bottom: 12px;">{form.message}</p>
	{/if}

	<ul class="item-list">
		{#each data.expenses as expense (expense.id)}
			<li class="item-row">
				<span class="item-title" style="flex-grow: 1;">{expense.name}</span>
				<span>{"$" + expense.amount.toFixed(2)}</span>
				<EditItemDialog dialogTitle="Edit Expense" fields={expenseFields} item={expense} />
			</li>
		{:else}
			<p class="item-sub">No expenses yet.</p>
		{/each}
	</ul>
</div>

<dialog id="total-dialog" style="margin: auto;">
	<h4>Total Budget</h4>

	<form method="POST" action="?/setTotal">
		<div style="display: flex; align-items: center; gap: 8px;">
			<span style="font-weight: 700;">$</span>
			<input type="number" name="total" step="0.01" min="0" value={data.total} required style="width: 100%; padding: 12px; box-sizing: border-box;" />
		</div>

		<div class="dialog-buttons">
			<button type="button" class="pure-button button-cancel" command="close" commandfor="total-dialog">Cancel</button>
			<button type="submit" class="pure-button button-confirm-dark">Save</button>
		</div>
	</form>
</dialog>

<style>
	.budget-card {
		background-color: var(--card);
		border-radius: var(--radius);
		box-shadow: 0 3px 12px rgb(35 77 81 / 8%);
		padding: 16px;
		margin-bottom: 24px;
	}
</style>