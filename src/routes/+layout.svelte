<script lang="ts">
	import '../app.css';
	import '@fortawesome/fontawesome-free/css/all.min.css';

	// import DemoLinks from './demo/DemoLinks.svelte';
	// import favicon from '#lib/assets/favicon.svg';
	import favicon from '#lib/assets/image.png';
	import Nav from '#lib/components/nav/Nav.svelte';
	import type { LayoutProps } from './$types';

	let { data, children }: LayoutProps = $props();
</script>


<svelte:head>
	<!-- <link rel="icon" href={favicon} /> -->
	 <link rel="icon" type="image/png" href={favicon}>
</svelte:head>

<div class="app-layout">
	<!-- Logged-out visitors only see the splash/login/signup pages, so no nav for them -->
	{#if data.user}
		<Nav />
	{/if}
	<main class="page-content">
		{@render children()}
	</main>
</div>
<!-- <DemoLinks /> -->
