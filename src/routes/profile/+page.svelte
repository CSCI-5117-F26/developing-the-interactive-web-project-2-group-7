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
<div class="profile-page page-container">
<h1 class="page-title">Profile</h1>
<div class="profile-container">
<h2>{data.user.name}</h2>
<p>{data.user.email}</p>
</div>

<div class="event-count-div">
<div class="event-count-container"><h1>{upcoming}</h1>Upcoming Events</div>
<div class="event-count-container"><h1>{past}</h1>Past Events</div>
</div>

<div><h1 class="profile-section-title">Edit profile</h1></div>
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
</div>

<style>
    .profile-page {
        display: flex;
        flex-direction: column;
        gap: var(--page-gap);
    }

    .profile-section-title {
        font-size: var(--section-title-size);
        font-weight: 700;
    }
    
    .profile-container {
        /* background-color: var(--background); */
        /* margin:5%;
        padding-top:5%; */
        background-color: var(--card);
        padding:20px;
        border-radius: var(--radius);
    }

    .profile-container h2 {
        font-size:22px;
        font-weight:600;
    }

    .profile-container p {
        font-size:14px;
        color:var(--muted-foreground);
        overflow-wrap:anywhere;
    }

    .event-count-div {
        /* margin: 5%; */
        display: flex;
        gap: 10px;
        justify-content: center;
    }

    .event-count-container {
        background-color: var(--card);
        flex: 1;
        padding:20px;
        border-radius: var(--radius);
        text-align: center;
        min-width: 0;
    }

    .event-count-container h1 {
        margin:0 0 4px;
        font-size:32px;
        font-weight:700;
        color:var(--primary);
    }

    .profile-action-container {
        background-color: var(--card);
        /* margin:5%;*/
        display: block;
        border-radius:var(--radius);
        overflow:hidden;
    }

    .logout-container {
        justify-content: center;
        /* margin-bottom: 5%;*/
        display:flex;
    }

    .pill-button {
        padding:10px;
        margin:auto;
        display: flex;
        justify-content:center;
        width:100%;
        max-width:400px;
        height:48px;
        align-items:center;
        border:none;
    }

    .pill-button:hover {
        background-color:var(--accent);
    }
</style>