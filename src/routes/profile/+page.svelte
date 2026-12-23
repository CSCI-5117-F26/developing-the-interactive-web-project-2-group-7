<script lang="ts">
    import type { PageProps } from './$types';
    import ConfirmDialog from "#lib/components/ConfirmDialog.svelte";
	import { daysUntil } from '#lib/dates.ts';
	import EditProfilePopup from '#lib/components/EditProfilePopup.svelte';
    import NotificationSettings from "#lib/components/NotificationSettings.svelte";
    let { data, form }: PageProps = $props();
    const upcoming = $derived(data.events.filter((e) => daysUntil(e.date) >= 0).length);
    const past = $derived(data.events.filter((e) => daysUntil(e.date) < 0).length);

    let logoutDialog;

    function askLogout() {
        logoutDialog.open();
    }

    let deleteDialog: { open: () => void };

    function askDelete() {
        deleteDialog.open();
    }
</script>

<svelte:head>
	<title>Profile · Plan-it</title>
</svelte:head>

<!-- display user's name and email -->
<div class="profile-page page-container">
<h1 class="page-title">Profile</h1>
<div class="profile-container">
<!-- adding avatar -->
<div class="profile-avatar" aria-hidden="true">{(data.user?.name ?? '').trim().charAt(0).toUpperCase() || '?'}</div>
<div class="profile-details">
<h2>{data.user.name}</h2>
<p><i class="fa-regular fa-envelope" aria-hidden="true"></i> {data.user.email}</p>
</div>
</div>

<div class="event-count-div">
<div class="event-count-container"><h1>{upcoming}</h1>Upcoming Events</div>
<div class="event-count-container"><h1>{past}</h1>Past Events</div>
</div>

<div><h1 class="profile-section-title">Edit profile</h1></div>
<div class="profile-action-container">
<!-- result of the last edit, shown at the top of the card -->
{#if form?.message}
<p class="profile-saved" role="status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> {form.message}</p>
{/if}
<EditProfilePopup buttonLabel="Edit username" dialogTitle="Edit username" fields={[{name: "username", label: "Username"}]}/>
<EditProfilePopup buttonLabel="Edit password" dialogTitle="Edit password" fields={[{name: "currentPassword", label: "Current Password", type: "password"}, {name: "password", label: "New Password", type: "password"}]}/>
</div>

<!-- In profile -->
<NotificationSettings />

<!-- log out button -->
<div class="logout-container">
<button class="pill-button" onclick={askLogout}>Log out</button>
</div>

<!-- delete account -->
<div class="delete-account-container">
<button type="button" class="delete-account-button" onclick={askDelete}>Delete account</button>
</div>

<!-- logout confirmation dialog -->
<ConfirmDialog
    bind:this={logoutDialog}
    message="Are you sure you want to log out?"
    confirmLabel="Log out"
    action="/logout"
/>

<!-- delete account confirmation dialog -->
<ConfirmDialog
    bind:this={deleteDialog}
    message="Delete your account? This permanently deletes your account and the events you created. This can't be undone."
    confirmLabel="Delete account"
    action="?/deleteAccount"
/>
</div>

<style>
    .profile-page {
        display: flex;
        flex-direction: column;
        gap: var(--page-gap);
    }

    .profile-section-title {
        margin: 0;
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
        display: flex;
        align-items: center;
        gap: 16px;
    }

    .profile-avatar {
        flex: 0 0 auto;
        width: 56px;
        height: 56px;
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        background-color: var(--primary);
        color: var(--primary-foreground);
        font-size: 24px;
        font-weight: 700;
    }

    .profile-details {
        min-width: 0;
    }

    .profile-container h2 {
        margin: 0;
        font-size:22px;
        font-weight:600;
        overflow-wrap:anywhere;
    }

    .profile-container p {
        margin: 4px 0 0;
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

    .profile-saved {
        margin: 0;
        padding: 12px 20px;
        background-color: color-mix(in srgb, var(--primary) 10%, var(--card));
        color: var(--foreground);
        font-size: 14px;
    }

    .profile-action-container :global(.profile-action-button:not(:first-child)) {
        border-top: 1px solid var(--border);
    }

    .profile-saved i {
        color: var(--primary);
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

    .delete-account-container {
        display: flex;
        justify-content: center;
    }

    .delete-account-button {
        min-height: 44px;
        padding: 0 12px;
        border: none;
        background: none;
        color: var(--destructive);
        font-size: 14px;
        font-weight: 600;
        cursor: pointer;
    }

    .delete-account-button:hover {
        text-decoration: underline;
    }

    .pill-button:hover {
        background-color:var(--accent);
    }
</style>