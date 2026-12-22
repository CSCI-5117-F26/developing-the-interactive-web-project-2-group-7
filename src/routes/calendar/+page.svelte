<script lang="ts">
    import './calendar.css';
    import { getLocalTimeZone, today } from '@internationalized/date';
    import { Calendar } from '#lib/components/ui/calendar/index.js';
    import { formatTime, formatShortDate, todayString } from '#lib/dates.js';
    import type { PageProps } from './$types';
    import CalendarDay from '#lib/components/ui/calendar/calendar-day.svelte';

    let { data }: PageProps = $props();
    
    let value = $state(today(getLocalTimeZone()));
    
    let placeholder = $state(today(getLocalTimeZone()));
    
    let month = $derived(
        placeholder.toDate(getLocalTimeZone()).toLocaleDateString('en-US', {
            month: 'long',
            year: 'numeric'
        }).toUpperCase()
    );
    
    let selectedEvents = $derived(
        data.events.filter(event => event.date === value?.toString())
    );
    
    let upcomingEvents = $derived(
        data.events.filter(event => event.date >= todayString())
    );

    let showAllUpcoming = $state(false);

    function eventsOnDate(date: string) {
        return data.events.filter(event => event.date === date);
    }

    function eventColor(type: string) {
        switch (type.toLowerCase()) {
            case 'birthday':
                return '#fcde35';
            case 'wedding':
                return '#e7a0b8';
            case 'graduation':
                return '#faaa41';
            case 'baby shower':
                return '#5fe4ed';
            case 'thanksgiving':
                return '#ff9721';
            case 'workshop':
                return '#aaed95';
            default:
                return '#917ee0';
        }
    }
</script>

<div class="calendar-page page-container">

     <!-- Info display -->
    <div class="calendar-info">
        <header>
            <!-- <p>Hi {data.user?.name ?? 'Guest'}!</p> -->
            <h1 class="page-title">Calendar</h1>
            <p class="page-subtitle">See your upcoming celebrations and events</p>
        </header>
    </div>

    <!-- Calendar display -->
    <div class="calendar-layout">
        
        <section class="calendar-top">
            <h4 class="section-title">{month}</h4>
            
            <div class="calendar-card">
                {#snippet customDay({ day, outsideMonth })}
                    <CalendarDay>
                        {day.day}
                        <span class="event-dots">
                            {#if !outsideMonth}
                                {#each eventsOnDate(day.toString()).slice(0, 3) as event}
                                    <span class="event-dot" style:background-color={eventColor(event.type)}></span>
                                {/each}
                            {/if}
                        </span>
                    </CalendarDay>
                {/snippet}
                <Calendar
                    type="single"
                    bind:value
                    bind:placeholder
                    day={customDay}
                    class="rounded-xl bg-card w-full p-3 calendar-widget"
                />
            </div>

        </section>

        <!-- Events display -->
        <section class="events">
            
            <h4 class="section-title">EVENTS TODAY</h4>
            {#each selectedEvents as event}
                <a class="event-card" href="/events/{event.id}/details">
                    <div class="event-info">
                        <h3>{event.name}</h3>
                        <p>{formatTime(event.time)}</p>
                        <p>{event.location}</p>
                    </div>
                    <i class="fa-solid fa-chevron-right card-chevron" aria-hidden="true"></i>
                </a>
            {:else}
                <div class="event-card">
                    <p> No events scheduled. </p>
                </div>
            {/each}

            <div class="upcoming">
                <h4 class="section-title">UPCOMING DATES</h4>
                {#each upcomingEvents.slice(0, 5) as event}
                    <a class="event-card" href="/events/{event.id}/details">
                        <div class="event-info">
                            <h3>{event.name}</h3>
                            <p>{formatShortDate(event.date)}</p>
                        </div>
                        <i class="fa-solid fa-chevron-right card-chevron" aria-hidden="true"></i>
                    </a>
                {:else}
                    <div class="event-card">
                        <p> No upcoming events. </p>
                    </div>
                {/each}

                {#if upcomingEvents.length > 5}
                    <a class="view-more-button" href="/events">
                        View more
                    </a>
                {/if}
            </div>

        </section>


    </div>

</div>