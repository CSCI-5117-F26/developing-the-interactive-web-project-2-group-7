<script lang="ts">
    import { getLocalTimeZone, today } from '@internationalized/date';
    import { Calendar } from '#lib/components/ui/calendar/index.js';
    let value = $state(today(getLocalTimeZone()));
</script>

<div class="calendar-info">
    <header>
        <p>Hi Harmless!</p>
        <h1>Calendar</h1>
        <p>See your upcoming celebrations and events</p>
    </header>
</div>

<div class="calendar">
    
    <section class="calendar-top">
        <h4>DECEMBER 2026</h4>
        
        <div class="calendar-card">
            <Calendar
                type="single"
                bind:value
                class="rounded-xl bg-card p-6 [--cell-size:5rem]"
            />
        </div>

    </section>

    <!-- TODO side display -->


</div>