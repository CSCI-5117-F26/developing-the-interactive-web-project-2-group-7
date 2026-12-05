<script lang="ts">
	// TODO: Make this form submit to backend
</script>

<div style="margin:10%">
    <h1>What are the details of your event?</h1>
</div>

<div class ="detail-container">
<form>
    <div class="detail-input-container">
        <div>Event name *</div>
        <input class="detail-input" type=text required placeholder="Enter your event name...">
    </div>
    <div class="detail-input-container">
        <div>Description</div>
        <textarea class="detail-input" placeholder="Enter your event description..."></textarea>
    </div>
    <div id="date-time-box">
        <div class="detail-input-container">
            <div>Date *</div>
            <input class="detail-input" type="date" required>
        </div>
        <div class="detail-input-container">
            <div>Time *</div>
            <input class="detail-input" type="time" required>
        </div>
    </div>
    <div class="detail-input-container">
        <div>Location *</div>
        <input class="detail-input" type="text" required placeholder="Enter your event location...">
    </div>
    <div class="nav-buttons-container">
        <button id="back-button" class="pill-button">Back</button>
        <button id="next-button" class="pill-button" type=submit>Next</button>
    </div>
</form>
</div>

<style>
    .detail-input {
        border-radius: var(--radius);
    }
    .detail-input-container {
        margin:5%;
        
    }
    .pill-button {
        padding:5px;
        margin:5%;
        
    }
    .nav-buttons-container {
        display: grid;
        grid-template-columns: repeat(2, 1fr);
        
    }
    #date-time-box {
        display: flex;
    }
    #next-button {
        color:var(--background);
        background-color:var(--foreground);
    }
</style>
