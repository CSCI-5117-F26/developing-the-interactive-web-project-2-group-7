<script lang="ts">
    import './calendar.css';
    import { getLocalTimeZone, today } from '@internationalized/date';
    import { Calendar } from '#lib/components/ui/calendar/index.js';
    let value = $state(today(getLocalTimeZone()));
</script>

<div class="calendar-page">

     <!-- Info display -->
    <div class="calendar-info">
        <header>
            <p>Hi Harmless!</p>
            <h1>Calendar</h1>
            <p>See your upcoming celebrations and events</p>
        </header>
    </div>

    <!-- Calendar display -->
    <div class="calendar-layout">
        
        <section class="calendar-top">
            <h4 class="section-title">DECEMBER 2026</h4>
            
            <div class="calendar-card">
                <Calendar
                    type="single"
                    bind:value
                    class="rounded-xl bg-card p-6 [--cell-size:5rem]"
                />
            </div>

        </section>

        <!-- Events display -->
        <section class="events">
            
            <h4 class="section-title">YOUR EVENTS</h4>
            <div class="event-card">
                <p> No events scheduled. </p>
            </div>

            <div class="upcoming">
                <h4 class="section-title">UPCOMING DATES</h4>
                <div class="event-card">
                    <p> No upcoming events. </p>
                </div>
            </div>

        </section>


    </div>

</div>