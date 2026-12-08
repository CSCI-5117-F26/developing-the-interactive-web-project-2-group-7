<script lang="ts">
	import EventWidget from "./EventWidget.svelte";
    import { eventIcon } from "../../event-icons";
    let selected=$state(null);

</script>



<div style="margin:10%">
    <h1>What kind of event do you want to plan?</h1>
    <p>Choose a template to get started.</p>
</div>

<div class="event-grid-div">
    <EventWidget name="event" bind:group={selected} label="Birthday" icon={eventIcon("Birthday")} />
    <EventWidget name="event" bind:group={selected} label="Wedding" icon={eventIcon("Wedding")} />
    <EventWidget name="event" bind:group={selected} label="Graduation" icon={eventIcon("Graduation")} />
    <EventWidget name="event" bind:group={selected} label="Baby shower" icon={eventIcon("Baby shower")} />
    <EventWidget name="event" bind:group={selected} label="Thanksgiving" icon={eventIcon("Thanksgiving")} />
    <EventWidget name="event" bind:group={selected} label="Workshop" icon={eventIcon("Workshop")} />
    <EventWidget name="event" bind:group={selected} label="Custom" icon={eventIcon("Custom")} />
</div>

<style>
    .event-grid-div {
        display:grid;
        grid-template-columns: repeat(2, 1fr);
        padding: 10%;
    }

</style>