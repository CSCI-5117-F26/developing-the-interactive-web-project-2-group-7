<script>
    import { enhance } from '$app/forms';
	// fields: [{ name, label, type? }] 
	let {buttonLabel, dialogTitle, fields } = $props();

	let dialog;
	let error = $state('');
	let saving = $state(false);

	function openDialog() {
		error = '';
		dialog.showModal();
	}

	function closeDialog() {
		dialog.close();
	}

	// Failure or Success -> show respective msgs
	/** @type {import('$app/forms').SubmitFunction} */
	const handleSubmit = () => {
		saving = true;
		error = '';
		return async ({ result, update }) => {
			saving = false;
			if (result.type === 'failure') {
				error = result.data?.message ?? 'Could not save. Please try again.';
				return;
			}
			if (result.type === 'error') {
				error = 'Something went wrong. Please try again.';
				return;
			}
			await update();
			closeDialog();
		};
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

	<form method="POST" action="?/edit" use:enhance={handleSubmit}>
        {#each fields as field}
            <label for={field.name} class="field-label">
                {field.label}
            </label>
            <input
				id={field.name}
				name={field.name}
				type={field.type ?? 'text'}
				class="field-box"
				required
			>
        {/each}
		{#if error}
			<p class="form-error" role="alert">{error}</p>
		{/if}
		<button type="submit" class="save-button" disabled={saving}>{saving ? 'Saving…' : 'Save'}</button>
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

	.form-error {
		margin: -4px 0 12px;
		color: var(--destructive, #c0392b);
		font-size: 14px;
	}

	.save-button:disabled {
		opacity: 0.6;
		cursor: wait;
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