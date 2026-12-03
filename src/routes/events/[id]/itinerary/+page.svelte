<script>
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";

	let itineraryFields = [
		{ label: "Item", name: "item", type: "text", optional: false },
		{ label: "Time", name: "time", type: "time", optional: false },
		{ label: "Description", name: "description", type: "textarea", optional: true }
	];
</script>

<AddItemDialog
	sectionTitle="Event Schedule"
	buttonLabel="+ Add"
	dialogTitle="Add Itinerary"
	fields={itineraryFields}
/>