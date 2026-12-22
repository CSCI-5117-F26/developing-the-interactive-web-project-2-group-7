<script>
	let { dialogTitle, fields, item } = $props();
</script>

<button type="button" class="icon-button" aria-label="Edit" style="font-size: 16px;" command="show-modal" commandfor={"edit-" + item.id}>
	<i class="fa-solid fa-pen"></i>
</button>

<dialog id={"edit-" + item.id} style="margin: auto;">
	<div class="dialog-header">
		<h3>{dialogTitle}</h3>
		<button type="button" class="close-button" aria-label="Close" command="close" commandfor={"edit-" + item.id}>
			<i class="fa-solid fa-xmark"></i>
		</button>
	</div>

	<form method="POST" action="?/edit">
		<input type="hidden" name="id" value={item.id} />

		{#each fields as field}
			<label for={field.name + "-" + item.id} class="field-label">
				{field.label}
				{#if field.optional}
					<span class="optional">(optional)</span>
				{/if}
			</label>

			{#if field.type === "textarea"}
				<textarea id={field.name + "-" + item.id} name={field.name} class="field-box" value={item[field.name]} required={!field.optional}></textarea>
			{:else if field.type === "choice"}
				<div class="choice-group">
					{#each field.options as option}
						<input
							type="radio"
							id={field.name + "-" + option + "-" + item.id}
							name={field.name}
							value={option}
							checked={option === item[field.name]}
						/>
						<label for={field.name + "-" + option + "-" + item.id}>{option}</label>
					{/each}
				</div>
			{:else if field.prefix}
				<div class="prefix-row">
					<span style="font-weight: 700;">{field.prefix}</span>
					<input type={field.type} id={field.name + "-" + item.id} name={field.name} step={field.step} class="field-box" value={item[field.name]} required={!field.optional} />
				</div>
			{:else}
				<input type={field.type} id={field.name + "-" + item.id} name={field.name} step={field.step} class="field-box" value={item[field.name]} required={!field.optional} />
			{/if}
		{/each}

		<button type="submit" class="save-button">Save</button>
		<button type="submit" class="delete-button" formaction="?/delete" formnovalidate>Delete</button>
	</form>
</dialog>

<style>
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

	.delete-button {
		display: block;
		margin: 12px auto 0;
		background: none;
		border: none;
		color: var(--destructive);
		font-size: 14px;
		font-weight: bold;
		cursor: pointer;
	}
</style>
