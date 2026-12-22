<script lang="ts">
	import { enhance } from '$app/forms';
	import '#lib/components/auth/auth.css';
	import PasswordField from '#lib/components/auth/PasswordField.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Reset password · Plan-it</title>
</svelte:head>

<div class="auth-page">
	<div class="auth-card">
		<div class="auth-logo" aria-hidden="true"><i class="fa-solid fa-key"></i></div>
		<h1 class="auth-title">Choose a new password</h1>

		{#if data.linkInvalid}
			<p class="auth-error" role="alert">
				This reset link has expired or was already used. Please request a new one.
			</p>
			<a class="auth-button" href="/forgot-password">Get a new link</a>
		{:else}
			<p class="auth-subtitle">You'll use it to sign in from now on.</p>

			<form
				method="POST"
				class="auth-form"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						await update();
						submitting = false;
					};
				}}
			>
				{#if form?.message}
					<p class="auth-error" role="alert">{form.message}</p>
				{/if}

				<input type="hidden" name="token" value={data.token} />
				<PasswordField autocomplete="new-password" invalid={!!form?.message} />
				<p class="auth-hint">At least 8 characters</p>

				<button class="auth-button" disabled={submitting}>
					{submitting ? 'Saving…' : 'Save new password'}
				</button>
			</form>
		{/if}

		<p class="auth-switch">
			<a href="/login">Back to sign in</a>
		</p>
	</div>
</div>
