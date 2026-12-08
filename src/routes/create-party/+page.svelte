<script lang="ts">
	import EventGrid from '#lib/components/create/EventGrid.svelte';
	import { goto } from '$app/navigation';
	import EventCreated from '../../lib/components/create/EventCreated.svelte';
	import EventDetails from '../../lib/components/create/EventDetails.svelte';
	import ToolGrid from '../../lib/components/create/ToolGrid.svelte';
	import type { PageProps } from './$types';
	let { data }: PageProps = $props();
    let page = $state(1)

    function nextpage() {
        page += 1;

    }

    function prevpage() {
        page -=1;
    }
    // TODO: Make this form submit to backend
</script>

<svelte:head>
	<title>Create Event · Plan-it</title>
</svelte:head>

<div class = "back-button-container">
<button class="event-back-button" onclick={() => goto('/')}><span>&lt Create Event</span></button>
</div>

<form>

{#if page==1}
<EventGrid />
{/if}
{#if page==2}
<EventDetails />
{/if}
{#if page==3}
<ToolGrid/>
{/if}
{#if page==4}
<EventCreated/>
{/if}

<div class="nav-buttons-container">
    {#if page > 1 && page < 4}
    <button id="back-button" class="pill-button" onclick={()=>prevpage()}>Back</button>
    {/if}
    {#if page < 3}
    <button id="next-button" class="pill-button" onclick={()=>nextpage()}>Next</button>
    {/if}
    {#if page == 3}
    <button id="create-button" class="pill-button" type="submit" onclick={()=>nextpage()}>Create Event</button>
    {/if}
</div>
</form>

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
    #create-button {
        color:var(--background);
        background-color:var(--foreground);
    }

</style>