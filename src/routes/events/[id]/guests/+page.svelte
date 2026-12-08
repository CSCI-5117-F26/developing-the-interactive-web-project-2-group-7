<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import { sampleEvent } from "#lib/template-data.js";

	let guestFields = [
		{ label: "Name", name: "name", type: "text", optional: false },
		{ label: "Phone", name: "phone", type: "tel", optional: true },
		{ label: "Email", name: "email", type: "email", optional: true },
		{ label: "RSVP", name: "rsvp", type: "choice", optional: false, options: ["Yes", "No", "Waiting"], selected: "Waiting" }
	];
</script>

<div class="tool-page">
	<ToolPageHeader title="Guest List" eventName={sampleEvent.name} />

	<AddItemDialog
		sectionTitle={"Guests (" + sampleEvent.guests.length + ")"}
		buttonLabel="+ Add Guest"
		dialogTitle="Add Guest"
		fields={guestFields}
	/>

	<ul class="item-list">
		{#each sampleEvent.guests as guest (guest.id)}
			<li class="item-row">
				<div style="flex-grow: 1;">
					<span class="item-title">{guest.name}</span>
					{#if guest.email}
						<span class="item-sub">{guest.email}</span>
					{/if}
					{#if guest.phone}
						<span class="item-sub">{guest.phone}</span>
					{/if}
				</div>
				<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;">
					{guest.rsvp}
				</button>
			</li>
		{/each}
	</ul>
</div>