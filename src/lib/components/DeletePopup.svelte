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
	<h3>Are you sure you want to log out?</h3>
</div>

<dialog bind:this={dialog}>
	<div class="dialog-header">
		<h3>{dialogTitle}</h3>
	</div>
    
    <div>
        <button>Cancel</button>
        <button>Delete</button>
    </div>
</dialog>

<style>
</style>