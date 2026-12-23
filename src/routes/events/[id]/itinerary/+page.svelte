<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import EditItemDialog from "#lib/components/EditItemDialog.svelte";
	import { formatTime } from "#lib/dates.js";

	let { data, form } = $props();

	let itineraryFields = [
		{ label: "Item", name: "title", type: "text", optional: false },
		{ label: "Time", name: "time", type: "time", optional: false },
		{ label: "Description", name: "description", type: "textarea", optional: true }
	];
</script>

<div class="tool-page"  style="margin-top: 20px;">
	<ToolPageHeader title="Itinerary" eventName={data.eventName} />

	<AddItemDialog
		sectionTitle="Event Schedule"
		buttonLabel="+ Add"
		dialogTitle="Add Itinerary"
		fields={itineraryFields}
	/>

	{#if form}
		<p role="alert" style="color: var(--destructive); font-size: 14px; margin-bottom: 12px;">{form.message}</p>
	{/if}

	<ul class="item-list">
		{#each data.itinerary as activity (activity.id)}
			<li style="display: flex; align-items: flex-start; gap: 16px;">
				<span style="width: 80px; padding-top: 12px; font-weight: 700;">{formatTime(activity.time)}</span>
				<div class="item-row" style="flex-grow: 1;">
					<div style="flex-grow: 1;">
						<span class="item-title">{activity.title}</span>
						{#if activity.description}
							<span class="item-sub">{activity.description}</span>
						{/if}
					</div>
					<EditItemDialog dialogTitle="Edit Itinerary" fields={itineraryFields} item={activity} />
				</div>
			</li>
		{:else}
			<p class="item-sub">Nothing planned yet.</p>
		{/each}
	</ul>
</div>