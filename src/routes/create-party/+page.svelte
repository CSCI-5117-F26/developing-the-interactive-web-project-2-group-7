<script lang="ts">
	import EventGrid from '#lib/components/create/EventGrid.svelte';
	import { goto } from '$app/navigation';
	import EventDetails from '../../lib/components/create/EventDetails.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Create Event · Plan-it</title>
</svelte:head>

<div class = "back-button-container">
<button class="event-back-button" onclick={() => goto('/')}><span>&lt Create Event</span></button>
</div>

<!-- <EventGrid /> -->
<EventDetails />

<style>
    .event-back-button {
        text-align: center;
        padding:5%;
    }
    .back-button-container {
        display: flex;
    }
</style>