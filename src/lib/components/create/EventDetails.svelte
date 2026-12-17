<script lang="ts">
	import { todayString } from '#lib/dates.js';

	// details
	let {
		name = $bindable(),
		description = $bindable(),
		date = $bindable(),
		time = $bindable(),
		location = $bindable()
	}: { name: string; description: string; date: string; time: string; location: string } = $props();

    // new events cannot be in the past dates
	const today = todayString(); 
</script>

<div class="step-heading">
    <h1>What are the details of your event?</h1>
</div>

<div class ="detail-container">
    <div class="detail-input-container">
        <label for="event-name">Event name *</label>
        <input id="event-name" name="name" class="detail-input" type=text required maxlength="100" placeholder="Enter your event name..." bind:value={name}>
    </div>
    <div class="detail-input-container">
        <label for="event-description">Description</label>
        <textarea id="event-description" name="description" class="detail-input" maxlength="1000" rows="3" placeholder="Enter your event description..." bind:value={description}></textarea>
    </div>
    <div id="date-time-box">
        <div class="detail-input-container">
            <label for="event-date">Date *</label>
            <input id="event-date" name="date" class="detail-input" type="date" min={today} required bind:value={date}>
        </div>
        <div class="detail-input-container">
            <label for="event-time">Time *</label>
            <input id="event-time" name="time" class="detail-input" type="time" required bind:value={time}>
        </div>
    </div>
    <div class="detail-input-container">
        <label for="event-location">Location *</label>
        <input id="event-location" name="location" class="detail-input" type="text" required maxlength="200" placeholder="Enter your event location..." bind:value={location}>
    </div>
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
    .detail-container {
        display: flex;
        flex-direction: column;
        gap: 16px;
    }
    .detail-input-container {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-width: 0;
    }
    .detail-input-container label {
        font-size: 14px;
        font-weight: 600;
    }
    .detail-input {
        width: 100%;
        min-height: 48px;
        padding: 12px 14px;
        border: 1px solid var(--border);
        border-radius: var(--radius);
        background-color: var(--card);
        color: var(--foreground);
        font: inherit;
        font-size: 16px; 
        box-sizing: border-box;
    }
    .detail-input:focus {
        outline: none;
        border-color: var(--ring);
        box-shadow: 0 0 0 3px rgb(66 127 155 / 25%);
    }
    textarea.detail-input {
        resize: vertical;
    }

    #date-time-box {
        display: grid;
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 12px;
    }
</style>
