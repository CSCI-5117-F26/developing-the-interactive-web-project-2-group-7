<script lang="ts">
	import EventWidget from "./EventWidget.svelte";
    import { eventIcon } from "../../event-icons";
	import { goto } from "$app/navigation";
// TODO: Clicking on an icon "saves" the event type to use in future steps and moves on to next step

</script>

<div class = "back-button-container">
<button class="event-back-button" onclick={() => goto('/')}><span>&lt Create Event</span></button>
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
    .event-back-button {
        text-align: center;
        padding:5%;
    }
    .back-button-container {
        display: flex;
    }
</style>