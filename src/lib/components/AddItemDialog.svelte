<script>
	let { sectionTitle, buttonLabel, dialogTitle, fields } = $props();

	let dialog;

	function openDialog() {
		dialog.showModal();
	}

	function closeDialog() {
		dialog.close();
	}
</script>

<div class="section-header">
	<h3>{sectionTitle}</h3>
	<button type="button" class="pill-button" style="padding: 4px 16px; font-size: 14px; cursor: pointer;" onclick={openDialog}>{buttonLabel}</button>
</div>

<dialog bind:this={dialog} style="margin: auto;">
	<div class="dialog-header">
		<h3>{dialogTitle}</h3>
		<button type="button" class="close-button" aria-label="Close" onclick={closeDialog}>
			<i class="fa-solid fa-xmark"></i>
		</button>
	</div>

	<form method="POST" action="?/add">
		{#each fields as field}
			<label for={field.name} class="field-label">
				{field.label}
				{#if field.optional}
					<span class="optional">(optional)</span>
				{/if}
			</label>

			{#if field.type === "textarea"}
				<textarea id={field.name} name={field.name} class="field-box" required={!field.optional}></textarea>
			{:else if field.type === "choice"}
				<div class="choice-group">
					{#each field.options as option}
						<input
							type="radio"
							id={field.name + "-" + option}
							name={field.name}
							value={option}
							checked={option === field.selected}
						/>
						<label for={field.name + "-" + option}>{option}</label>
					{/each}
				</div>
			{:else if field.prefix}
				<div class="prefix-row">
					<span style="font-weight: 700;">{field.prefix}</span>
					<input type={field.type} id={field.name} name={field.name} step={field.step} class="field-box" required={!field.optional} />
				</div>
			{:else}
				<input type={field.type} id={field.name} name={field.name} step={field.step} class="field-box" required={!field.optional} />
			{/if}
		{/each}

		<button type="submit" class="save-button">Save</button>
	</form>
</dialog>

<style>
	.section-header {
		display: flex;
		justify-content: space-between;
		align-items: center;
		margin-bottom: 12px;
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

	.optional {
		color: var(--muted-foreground);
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

	.prefix-row {
		display: flex;
		align-items: center;
		gap: 8px;
		margin-bottom: 16px;
	}

	.prefix-row .field-box {
		margin-bottom: 0;
	}

	textarea {
		height: 80px;
		resize: vertical;
	}

	.choice-group {
		display: flex;
		margin-bottom: 16px;
	}

	.choice-group input {
		position: absolute;
		opacity: 0;
		height: 0;
		width: 0;
	}

	.choice-group label {
		flex-grow: 1;
		text-align: center;
		padding: 12px;
		border: 1px solid var(--input);
		font-size: 14px;
		font-weight: bold;
		cursor: pointer;
	}

	.choice-group input:checked + label {
		background-color: var(--primary);
		color: var(--primary-foreground);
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