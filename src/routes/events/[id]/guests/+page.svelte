<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import EditItemDialog from "#lib/components/EditItemDialog.svelte";

	let { data, form } = $props();

	let guestFields = [
		{ label: "Name", name: "name", type: "text", optional: false },
		{ label: "Phone", name: "phone", type: "tel", optional: true },
		{ label: "Email", name: "email", type: "email", optional: true },
		{ label: "RSVP", name: "rsvp", type: "choice", optional: false, options: ["Yes", "No", "Waiting"], selected: "Waiting" }
	];
</script>

<div class="tool-page"  style="margin-top: 20px;">
	<ToolPageHeader title="Guest List" eventName={data.eventName} />

	<AddItemDialog
		sectionTitle={"Guests (" + data.guests.length + ")"}
		buttonLabel="+ Add Guest"
		dialogTitle="Add Guest"
		fields={guestFields}
	/>

	{#if form}
		<p role="alert" style="color: var(--destructive); font-size: 14px; margin-bottom: 12px;">{form.message}</p>
	{/if}

	<ul class="item-list">
		{#each data.guests as guest (guest.id)}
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
				<EditItemDialog dialogTitle="Edit Guest" fields={guestFields} item={guest} />
			</li>
		{:else}
			<p class="item-sub">No guests yet.</p>
		{/each}
	</ul>
</div>