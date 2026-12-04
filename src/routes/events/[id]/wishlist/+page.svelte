<script>
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";

	let itemFields = [
		{ label: "Item", name: "item", type: "text", optional: false },
		{ label: "Quantity", name: "quantity", type: "number", optional: false },
		{ label: "Link", name: "link", type: "url", optional: true },
		{ label: "Price", name: "price", type: "number", step: "0.01", optional: true }
	];
</script>

<AddItemDialog
	sectionTitle="Items to buy"
	buttonLabel="+ Add item"
	dialogTitle="Add Wishlist Item"
	fields={itemFields}
/>