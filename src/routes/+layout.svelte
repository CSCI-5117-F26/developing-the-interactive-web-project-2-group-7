<script lang="ts">
	import '../app.css';

	// import DemoLinks from './demo/DemoLinks.svelte';
	import favicon from '#lib/assets/favicon.svg';
	import Nav from '#lib/components/nav/Nav.svelte';
	import type { LayoutProps } from './$types';

	let { children }: LayoutProps = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="app-layout">
	<Nav />
	<main class="page-content">
		{@render children()}
	</main>
</div>
<!-- <DemoLinks /> -->
