<script lang="ts">
	import EventWidget from "./EventWidget.svelte";
    import { eventIcon } from "../../event-icons";
// TODO: Clicking on an icon "saves" the event type to use in future steps and moves on to next step

</script>



<div style="margin:10%">
    <h1>What kind of event do you want to plan?</h1>
    <p>Choose a template to get started.</p>
</div>

<div class="event-grid-div">
    <EventWidget label="Birthday" icon={eventIcon("Birthday")} />
    <EventWidget label="Wedding" icon={eventIcon("Wedding")} />
    <EventWidget label="Graduation" icon={eventIcon("Graduation")} />
    <EventWidget label="Baby shower" icon={eventIcon("Baby shower")} />
    <EventWidget label="Thanksgiving" icon={eventIcon("Thanksgiving")} />
    <EventWidget label="Workshop" icon={eventIcon("Workshop")} />
    <EventWidget label="Custom" icon={eventIcon("Custom")} />
</div>

<style>
    .event-grid-div {
        display:grid;
        grid-template-columns: repeat(2, 1fr);
        padding: 10%;
    }

</style>