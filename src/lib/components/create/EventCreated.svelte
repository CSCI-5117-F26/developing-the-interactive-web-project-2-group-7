<script lang="ts">
	// eventId: the new event
    // onCreateAnother: resets the form
	let { eventId, onCreateAnother }: { eventId: string; onCreateAnother: () => void } = $props();
</script>

<div class="created">
    <div class="created-icon" aria-hidden="true"><i class="fa-solid fa-check"></i></div>
    <h1>Event Created!</h1>
    <p>Your event has been set up successfully!</p>
    <a class="pill-button" id="view-button" href="/events/{eventId}/details">View Event</a>
    <button class="pill-button" type="button" onclick={onCreateAnother}>Create Another Event</button>
</div>

<style>
    .created {
        display: flex;
        flex-direction: column;
        align-items: center;
        margin-top: 40px;
        text-align: center;
    }
    .created-icon {
        display: grid;
        place-items: center;
        width: 96px;
        height: 96px;
        border-radius: 999px;
        border: 6px solid var(--foreground);
        color: var(--foreground);
        font-size: 44px;
        box-sizing: border-box;
    }
    h1 {
        margin: 20px 0 8px;
        font-size: 30px;
        font-weight: 700;
    }
    p {
        margin: 0 0 28px;
        color: var(--muted-foreground);
    }
    .pill-button {
        display: grid;
        place-items: center;
        width: 100%;
        max-width: 400px;
        height: 48px;
        margin-bottom: 12px;
        box-sizing: border-box;
        font-size: 16px;
        color: var(--foreground);
        border-color: var(--foreground);
        text-decoration: none;
        cursor: pointer;
    }
    #view-button {
        background-color: var(--foreground);
        color: var(--background);
    }
</style>
