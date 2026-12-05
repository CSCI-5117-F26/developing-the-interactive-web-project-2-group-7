<script lang="ts">
	import EventGrid from '#lib/components/create/EventGrid.svelte';
	import { goto } from '$app/navigation';
	import EventDetails from '../../lib/components/create/EventDetails.svelte';
	import ToolGrid from '../../lib/components/create/ToolGrid.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Create Event · Plan-it</title>
</svelte:head>

<div class = "back-button-container">
<button class="event-back-button" onclick={() => goto('/')}><span>&lt Create Event</span></button>
</div>

<EventGrid />
<!-- <EventDetails /> -->
<!-- <ToolGrid/> -->

<div class="nav-buttons-container">
    <button id="back-button" class="pill-button">Back</button>
    <button id="next-button" class="pill-button">Next</button>
</div>

<style>
    .event-back-button {
        text-align: center;
        padding:5%;
    }
    .back-button-container {
        display: flex;
    }
    .pill-button {
        padding:5px;
        margin:5%;
        
    }
    .nav-buttons-container {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        
    }
    #next-button {
        color:var(--background);
        background-color:var(--foreground);
    }

</style>