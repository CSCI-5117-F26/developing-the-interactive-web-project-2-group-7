<script>
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";

	let guestFields = [
		{ label: "Name", name: "name", type: "text", optional: false },
		{ label: "Phone", name: "phone", type: "tel", optional: true },
		{ label: "Email", name: "email", type: "email", optional: true },
		{ label: "RSVP", name: "rsvp", type: "choice", optional: false, options: ["Yes", "No", "Waiting"], selected: "Waiting" }
	];
</script>

<AddItemDialog
	sectionTitle="Guests"
	buttonLabel="+ Add Guest"
	dialogTitle="Add Guest"
	fields={guestFields}
/>