<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import EditItemDialog from "#lib/components/EditItemDialog.svelte";

	let { data, form } = $props();

	let itemFields = [
		{ label: "Item", name: "item", type: "text", optional: false },
		{ label: "Quantity", name: "quantity", type: "number", optional: false },
		{ label: "Link", name: "link", type: "url", optional: true },
		{ label: "Price", name: "price", type: "number", step: "0.01", prefix: "$", optional: true }
	];
</script>

<div class="tool-page"  style="margin-top: 20px;">
	<ToolPageHeader title="Wishlist" eventName={data.eventName} />

	<AddItemDialog
		sectionTitle="Items to buy"
		buttonLabel="+ Add item"
		dialogTitle="Add Wishlist Item"
		fields={itemFields}
	/>

	{#if form}
		<p role="alert" style="color: var(--destructive); font-size: 14px; margin-bottom: 12px;">{form.message}</p>
	{/if}

	<ul class="item-list">
		{#each data.wishlist as item (item.id)}
			<li class="item-row">
				{#if item.bought}
					<form method="POST" action="?/markNotBought">
						<input type="hidden" name="id" value={item.id} />
						<input type="hidden" name="item" value={item.item} />
						<button class="icon-button" type="submit" aria-label="Mark not bought: {item.item}">
							<i class="fa-solid fa-square-check"></i>
						</button>
					</form>
				{:else}
					<form method="POST" action="?/markBought">
						<input type="hidden" name="id" value={item.id} />
						<input type="hidden" name="item" value={item.item} />
						<button class="icon-button" type="submit" aria-label="Mark bought: {item.item}">
							<i class="fa-regular fa-square"></i>
						</button>
					</form>
				{/if}
				<div style="flex-grow: 1;">
					<span class="item-title" class:done={item.bought}>{item.item}</span>
					<span class="item-sub">Qty: {item.quantity}</span>
				</div>
				{#if item.price}
					<span style="font-weight: 700;">{"$" + item.price.toFixed(2)}</span>
				{/if}
				<EditItemDialog dialogTitle="Edit Wishlist Item" fields={itemFields} item={item} />
			</li>
		{:else}
			<p class="item-sub">No items yet.</p>
		{/each}
	</ul>
</div>

<style>
	.done {
		color: var(--muted-foreground);
		text-decoration: line-through;
	}
</style>