<script>
    import { enhance } from '$app/forms';
	let {buttonLabel, dialogTitle, fields } = $props();

	let dialog;

	function openDialog() {
		dialog.showModal();
	}

	function closeDialog() {
		dialog.close();
	}
</script>

<button type="button" class="profile-action-button" onclick={openDialog}>{buttonLabel}</button>

<dialog bind:this={dialog} style="margin: auto;">
	<div class="dialog-header">
		<h3>{dialogTitle}</h3>
		<button type="button" class="close-button" aria-label="Close" onclick={closeDialog}>
			<i class="fa-solid fa-xmark"></i>
		</button>
	</div>

	<form method="POST" action="?/edit" use:enhance={() => { closeDialog() }}>
        {#each fields as field}
            <label for={field.name} class="field-label">
                {field.label}
            </label>
            <input id={field.name} name={field.name} class="field-box" >
        {/each}
		<button type="submit" class="save-button">Save</button>
	</form>
</dialog>

<style>
	.profile-action-button {
        display:block;
        padding:20px;
        width: 100%;
        text-align: left;
        cursor:pointer;
    }

    .profile-action-button:hover {
        background-color:var(--accent);
    }

	h3 {
		margin: 0;
		font-size: 18px;
		font-weight: 700;
	}

	.dialog-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 16px;
	}

	.close-button {
		background-color: transparent;
		border: none;
		padding: 0;
		font-size: 18px;
		cursor: pointer;
	}

	.field-label {
		display: block;
		font-weight: bold;
		font-size: 14px;
		margin-bottom: 6px;
	}

	.field-box {
		width: 100%;
		padding: 12px;
		margin-bottom: 16px;
		border: 1px solid var(--input);
		border-radius: var(--radius);
		box-sizing: border-box;
		font-size: 16px;
	}

	.save-button {
		display: block;
		width: 70%;
		margin-top: 8px;
		margin-left: auto;
		margin-right: auto;
		background-color: var(--primary);
		color: var(--primary-foreground);
		border: none;
		border-radius: 999px;
		padding: 12px;
		font-size: 16px;
		font-weight: bold;
		cursor: pointer;
	}
</style>