<script lang="ts">
	import Splash from '#lib/components/Splash.svelte';
	import Home from '#lib/components/home/Home.svelte';
	import type { PageProps } from './$types';

	let { data }: PageProps = $props();
</script>

<svelte:head>
	<title>Plan-it</title>
</svelte:head>

<!-- logged-in users skip the splash and land straight on Home -->
{#if data.user}
	<Home user={data.user} events={data.events} dev={data.dev} />
{:else}
	<Splash />
{/if}
