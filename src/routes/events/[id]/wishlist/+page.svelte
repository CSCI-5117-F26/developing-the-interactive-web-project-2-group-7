<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import { sampleEvent } from "#lib/template-data.js";

	let itemFields = [
		{ label: "Item", name: "item", type: "text", optional: false },
		{ label: "Quantity", name: "quantity", type: "number", optional: false },
		{ label: "Link", name: "link", type: "url", optional: true },
		{ label: "Price", name: "price", type: "number", step: "0.01", optional: true }
	];
</script>

<div class="tool-page">
	<ToolPageHeader title="Wishlist" eventName={sampleEvent.name} />

	<AddItemDialog
		sectionTitle="Items to buy"
		buttonLabel="+ Add item"
		dialogTitle="Add Wishlist Item"
		fields={itemFields}
	/>

	<ul class="item-list">
		{#each sampleEvent.wishlist as item (item.id)}
			<li class="item-row">
				<input type="checkbox" checked={item.bought} aria-label="Bought" />
				<div style="flex-grow: 1;">
					<span class="item-title">{item.item}</span>
					<span class="item-sub">Qty: {item.quantity}</span>
				</div>
				{#if item.price}
					<span style="font-weight: 700;">{"$" + item.price}</span>
				{/if}
				<button type="button" class="icon-button" aria-label="Edit item" style="font-size: 16px;">
					<i class="fa-solid fa-pen"></i>
				</button>
			</li>
		{/each}
	</ul>
</div>