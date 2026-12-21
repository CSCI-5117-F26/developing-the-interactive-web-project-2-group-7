<script lang="ts">
    import './nav.css';
    import { page } from '$app/state';
    import '@fortawesome/fontawesome-free/css/all.min.css';
    import { onMount } from 'svelte';

    let darkMode = $state(false);

    onMount(() => {
        darkMode = localStorage.getItem('theme') === 'dark';
        document.documentElement.classList.toggle('dark', darkMode);
    });

    function toggleTheme() {
        darkMode = !darkMode;
        document.documentElement.classList.toggle('dark', darkMode);
        localStorage.setItem('theme', darkMode ? 'dark' : 'light');
    }
</script>

<nav class="navigation">
    <h2 class="app-name"><i class="fa-solid fa-earth-americas"></i> Plan-it</h2>

    <div class="nav-links">
        <a href="/" class="nav-link"
            class:active={page.url.pathname === '/'}>
            <i class="fa-regular fa-house"></i>
            Home
        </a>

        <a href="/events" class="nav-link"
            class:active={page.url.pathname === '/events'}>
            <i class="fa-regular fa-calendar-check"></i>
            My Events
        </a>

        <a href="/calendar" class="nav-link"
            class:active={page.url.pathname === '/calendar'}>
            <i class="fa-regular fa-calendar"></i>
            Calendar
        </a>

        <a href="/create-party" class="nav-link"
            class:active={page.url.pathname === '/create-party'}>
            <i class="fa-regular fa-square-plus"></i>
            Create Party
        </a>

        <a href="/profile" class="nav-link"
            class:active={page.url.pathname === '/profile'}>
            <i class="fa-regular fa-user"></i>
            Profile
        </a>

        <button class="nav-link theme-button" onclick={toggleTheme}>
            {#if darkMode}
                <i class="fa-solid fa-sun" aria-hidden="true"></i>
                Light Mode
            {:else}
                <i class="fa-solid fa-moon" aria-hidden="true"></i>
                Dark Mode
            {/if}
        </button>
    </div>
</nav>