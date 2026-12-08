<script>
	import ToolPageHeader from "#lib/components/ToolPageHeader.svelte";
	import AddItemDialog from "#lib/components/AddItemDialog.svelte";
	import { sampleEvent } from "#lib/template-data.js";
	import { formatTime } from "#lib/dates.js";

	let itineraryFields = [
		{ label: "Item", name: "title", type: "text", optional: false },
		{ label: "Time", name: "time", type: "time", optional: false },
		{ label: "Description", name: "description", type: "textarea", optional: true }
	];
</script>

<div class="tool-page">
	<ToolPageHeader title="Itinerary" eventName={sampleEvent.name} />

	<AddItemDialog
		sectionTitle="Event Schedule"
		buttonLabel="+ Add"
		dialogTitle="Add Itinerary"
		fields={itineraryFields}
	/>

	<ul class="item-list">
		{#each sampleEvent.itinerary as activity (activity.id)}
			<li style="display: flex; align-items: flex-start; gap: 16px;">
				<span style="width: 80px; padding-top: 12px; font-weight: 700;">{formatTime(activity.time)}</span>
				<div class="item-row" style="flex-grow: 1;">
					<div>
						<span class="item-title">{activity.title}</span>
						{#if activity.description}
							<span class="item-sub">{activity.description}</span>
						{/if}
					</div>
				</div>
			</li>
		{/each}
	</ul>
</div>