<script lang="ts">
	import ToolWidget from "./ToolWidget.svelte";

	
</script>

<div style="margin:10%">
    <h1>Which tools do you wish to include?</h1>
</div>

<div class="tool-grid-div">
<ToolWidget label="To do list" icon="fa-star"/>
<ToolWidget label="Wishlist" icon="fa-star"/>
<ToolWidget label="Guest list" icon="fa-star"/>
<ToolWidget label="Itinerary" icon="fa-star"/>
<ToolWidget label="Inspo board" icon="fa-star"/>
<ToolWidget label="Budget tracker" icon="fa-star"/>
</div>


<style>
    .tool-grid-div {
        display:grid;
        grid-template-columns: repeat(2, 1fr);
        padding: 10%;
    }

</style>