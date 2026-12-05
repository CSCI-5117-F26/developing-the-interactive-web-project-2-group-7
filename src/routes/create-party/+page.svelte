<script lang="ts">
	import EventGrid from '#lib/components/create/EventGrid.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Create Event · Plan-it</title>
</svelte:head>

<EventGrid />