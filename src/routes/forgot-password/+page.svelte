<script lang="ts">
	import { enhance } from '$app/forms';
	import '#lib/components/auth/auth.css';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);
</script>

<svelte:head>
	<title>Forgot password · Plan-it</title>
</svelte:head>

<div class="auth-page">
	<div class="auth-card">
		<div class="auth-logo" aria-hidden="true"><i class="fa-solid fa-key"></i></div>
		<h1 class="auth-title">Forgot password?</h1>

		{#if form?.sent}
			<p class="auth-subtitle" role="status">
				If <strong>{form.email}</strong> has a Plan-it account, we sent a link to reset your password.
				Check your inbox (and spam folder). The link expires in 1 hour.
			</p>
			<a class="auth-button" href="/login">Back to sign in</a>
		{:else}
			<p class="auth-subtitle">Enter your email and we'll send you a link to choose a new password.</p>

			<form
				method="POST"
				class="auth-form"
				use:enhance={() => {
					submitting = true;
					return async ({ update }) => {
						await update({ reset: false });
						submitting = false;
					};
				}}
			>
				{#if form?.message}
					<p class="auth-error" role="alert">{form.message}</p>
				{/if}

				<div class="auth-field">
					<label for="email" class="sr-only">Email</label>
					<i class="field-icon fa-regular fa-envelope" aria-hidden="true"></i>
					<input
						id="email"
						name="email"
						type="email"
						placeholder="Email"
						autocomplete="email"
						inputmode="email"
						required
						value={form?.email ?? ''}
					/>
				</div>

				<button class="auth-button" disabled={submitting}>
					{submitting ? 'Sending…' : 'Send reset link'}
				</button>
			</form>

			<p class="auth-switch">
				Remember it?
				<a href="/login">Back to sign in</a>
			</p>
		{/if}
	</div>
</div>
