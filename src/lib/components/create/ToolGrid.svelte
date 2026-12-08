<script lang="ts">
	import ToolWidget from "./ToolWidget.svelte";

	// Tools
	let { tools = $bindable() }: { tools: string[] } = $props();
</script>

<div class="step-heading">
    <h1>Which tools do you wish to include?</h1>
</div>

<!-- Note: values must match TOOLS in src/lib/event-options.ts -->
<div class="tool-grid-div" role="group" aria-label="Tools">
<ToolWidget label="To do list" value="todo" icon="fa-list-check" bind:group={tools}/>
<ToolWidget label="Wishlist" value="wishlist" icon="fa-gift" bind:group={tools}/>
<ToolWidget label="Guest list" value="guests" icon="fa-user-group" bind:group={tools}/>
<ToolWidget label="Itinerary" value="itinerary" icon="fa-clock" bind:group={tools}/>
<!-- Note: Inspo board commented for now -->
<!-- <ToolWidget label="Inspo board" value="inspo" icon="fa-lightbulb" bind:group={tools}/> -->
<ToolWidget label="Budget tracker" value="budget" icon="fa-wallet" bind:group={tools}/>
</div>


<style>
    .step-heading {
        margin: 12px 0 20px;
    }
    .step-heading h1 {
        margin: 0;
        font-size: 26px;
        font-weight: 700;
        line-height: 1.2;
    }
    .tool-grid-div {
        display:grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }
    @media (min-width: 640px) {
        .tool-grid-div {
            grid-template-columns: repeat(3, 1fr);
        }
    }

</style>
