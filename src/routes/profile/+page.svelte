<script lang="ts">
    import type { PageProps } from './$types';
    import ConfirmDialog from "#lib/components/ConfirmDialog.svelte";
    import NotificationSettings from "#lib/components/NotificationSettings.svelte";
    let { data }: PageProps = $props();
    let upcoming = $state(0)
    let past = $state(0)

    let logoutDialog;

    function askLogout() {
        logoutDialog.open();
    }
</script>

<svelte:head>
	<title>Profile · Plan-it</title>
</svelte:head>

<!-- TODO display user's name and email -->
<div class="profile-container">
<p>Username</p>
<p>Email</p>
<!-- <p>{data.user}</p> -->
</div>

<!-- TODO add functionality to event buttons -->
<div class="event-count-container"><h1>{upcoming}</h1>Upcoming Events</div>
<div class="event-count-container"><h1>{past}</h1>Past Events</div>

<!-- TODO add functionality to profile buttons -->
<div style="margin:5%;">Edit profile</div>
<div class="profile-action-container">
<button class="profile-action-button">Edit username</button>
<button class="profile-action-button">Edit email</button>
<button class="profile-action-button">Edit password</button>
</div>

<!-- Should I change it to nav?? -->
<NotificationSettings />

<!-- TODO add functionality to log out button -->
<div class="logout-container">
<button class="pill-button" onclick={askLogout}>Log out</button>
</div>

<!-- logout confirmation dialog -->
<ConfirmDialog
    bind:this={logoutDialog}
    message="Are you sure you want to log out?"
    confirmLabel="Log out"
    action="/logout"
/>

<style>
    .profile-container {
        /* background-color: var(--background); */
        margin:5%;
        padding:10%;
        border-radius: var(--radius);
    }

    .event-count-container {
        background-color: var(--background);
        margin:5%;
        padding:10%;
        border-radius: var(--radius);
    }

    .profile-action-container {
        background-color: var(--background);
        margin:5%;
        display: block;
    }

    .profile-action-button {
        display:block;
        padding:min(10%, 10px);
        border-color: var(--border);
        border-width: 1px;
        width: 100%;
        text-align: left;
    }
    .logout-container {
        justify-content: center;
    }

    .pill-button {
        padding:min(10%, 10px);
        margin:auto;
        display: flex;
    }
</style>