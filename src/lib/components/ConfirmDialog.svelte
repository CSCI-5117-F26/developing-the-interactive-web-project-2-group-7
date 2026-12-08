<script>
	let { message, confirmLabel, action } = $props();

	let dialog;

	export function open() {
		dialog.showModal();
	}

	function close() {
		dialog.close();
	}
</script>

<dialog bind:this={dialog} style="margin: auto;">
	<h4>{message}</h4>

	<form method="POST" action={action} class="dialog-buttons">
		<button type="button" class="pure-button button-cancel" onclick={close}>Cancel</button>
		<button type="submit" class="pure-button button-confirm">{confirmLabel}</button>
	</form>
</dialog>