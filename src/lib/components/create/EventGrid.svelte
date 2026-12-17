<script lang="ts">
	import EventWidget from "./EventWidget.svelte";
    import { eventIcon } from "../../event-icons";

    // Chosen template
    let { type = $bindable() }: { type: string } = $props();
</script>



<div class="step-heading">
    <h1>What kind of event do you want to plan?</h1>
    <p>Choose a template to get started.</p>
</div>

<!-- Note: labels must match EVENT_TYPES in lib/event-options.ts -->
<div class="event-grid-div" role="radiogroup" aria-label="Event type">
    <EventWidget name="type" bind:group={type} label="Birthday" icon={eventIcon("Birthday")} />
    <EventWidget name="type" bind:group={type} label="Wedding" icon={eventIcon("Wedding")} />
    <EventWidget name="type" bind:group={type} label="Graduation" icon={eventIcon("Graduation")} />
    <EventWidget name="type" bind:group={type} label="Baby shower" icon={eventIcon("Baby shower")} />
    <EventWidget name="type" bind:group={type} label="Thanksgiving" icon={eventIcon("Thanksgiving")} />
    <EventWidget name="type" bind:group={type} label="Workshop" icon={eventIcon("Workshop")} />
    <EventWidget name="type" bind:group={type} label="Custom" icon={eventIcon("Custom")} />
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
    .step-heading p {
        margin: 6px 0 0;
        color: var(--muted-foreground);
    }
    .event-grid-div {
        display:grid;
        grid-template-columns: repeat(2, 1fr);
        gap: 12px;
    }
    @media (min-width: 640px) {
        .event-grid-div {
            grid-template-columns: repeat(3, 1fr);
        }
    }

</style>
