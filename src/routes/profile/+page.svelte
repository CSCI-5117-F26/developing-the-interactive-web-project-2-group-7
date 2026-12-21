<script lang="ts">
    import type { PageProps } from './$types';
    import ConfirmDialog from "#lib/components/ConfirmDialog.svelte";
	import { daysUntil } from '#lib/dates.ts';
	import EditProfilePopup from '#lib/components/EditProfilePopup.svelte';
    import NotificationSettings from "#lib/components/NotificationSettings.svelte";
    let { data }: PageProps = $props();
    const upcoming = $derived(data.events.filter((e) => daysUntil(e.date) >= 0).length);
    const past = $derived(data.events.filter((e) => daysUntil(e.date) < 0).length);

    let logoutDialog;

    function askLogout() {
        logoutDialog.open();
    }
</script>

<svelte:head>
	<title>Profile · Plan-it</title>
</svelte:head>

<!-- display user's name and email -->
<div class="profile-container">
<h1>{data.user.name}</h1>
<h1>{data.user.email}</h1>
</div>

<div class="event-count-div">
<div class="event-count-container"><h1>{upcoming}</h1>Upcoming Events</div>
<div class="event-count-container"><h1>{past}</h1>Past Events</div>
</div>

<div style="margin:5%;"><h1>Edit profile</h1></div>
<div class="profile-action-container">
<EditProfilePopup buttonLabel="Edit username" dialogTitle="Edit username" fields={[{name: "username", label: "Username"}]}/>
<EditProfilePopup buttonLabel="Edit email" dialogTitle="Edit email" fields={[{name: "email", label: "Email"}]}/>
<EditProfilePopup buttonLabel="Edit password" dialogTitle="Edit password" fields={[{name: "currentPassword", label: "Current Password"}, {name: "password", label: "New Password"}]}/>
</div>

<!-- Should I change it to nav?? -->
<NotificationSettings />

<!-- log out button -->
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
        padding-top:5%;
        border-radius: var(--radius);
    }

    .event-count-div {
        margin: 5%;
        display: flex;
        gap: 10%;
        justify-content: center;
    }

    .event-count-container {
        background-color: var(--background);
        flex: 1;
        padding:5%;
        border-radius: var(--radius);
        text-align: center;
        max-width: 30%;
    }

    .profile-action-container {
        background-color: var(--background);
        margin:5%;
        display: block;
    }

    .logout-container {
        justify-content: center;
        margin-bottom: 5%;
    }

    .pill-button {
        padding:min(10%, 10px);
        margin:auto;
        display: flex;
    }
</style>