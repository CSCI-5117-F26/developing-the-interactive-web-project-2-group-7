<script lang="ts">
	let {
		autocomplete,
		invalid = false
	}: { autocomplete: 'current-password' | 'new-password'; invalid?: boolean } = $props();

	let visible = $state(false);
</script>

<div class="auth-field">
	<label for="password" class="sr-only">Password</label>
	<i class="field-icon fa-solid fa-lock" aria-hidden="true"></i>
	<input
		id="password"
		name="password"
		type={visible ? 'text' : 'password'}
		placeholder="Password"
		{autocomplete}
		minlength="8"
		maxlength="128"
		required
		aria-invalid={invalid}
	/>
	<button
		type="button"
		class="password-toggle"
		aria-label={visible ? 'Hide password' : 'Show password'}
		aria-pressed={visible}
		onclick={() => (visible = !visible)}
	>
		<i class="fa-regular {visible ? 'fa-eye-slash' : 'fa-eye'}" aria-hidden="true"></i>
	</button>
</div>
