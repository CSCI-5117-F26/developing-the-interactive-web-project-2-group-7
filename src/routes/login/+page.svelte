<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import '#lib/components/auth/auth.css';
	import PasswordField from '#lib/components/auth/PasswordField.svelte';
	import type { PageProps } from './$types';

	let { form }: PageProps = $props();
	let submitting = $state(false);

	// Keep ?redirectTo= ,users land where they were headed after logging in
	const signupHref = $derived(`/signup${page.url.search}`);
</script>

<svelte:head>
	<title>Sign in · Plan-it</title>
</svelte:head>

<div class="auth-page">
	<div class="auth-card">
		<div class="auth-logo" aria-hidden="true"><i class="fa-solid fa-earth-americas"></i></div>
		<h1 class="auth-title">Welcome back!</h1>
		<p class="auth-subtitle">Sign in to keep planning your events.</p>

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
					aria-invalid={!!form?.message}
				/>
			</div>

			<PasswordField autocomplete="current-password" invalid={!!form?.message} />

			<button class="auth-button" disabled={submitting}>
				{submitting ? 'Signing in…' : 'Sign In'}
			</button>
		</form>

		<p class="auth-switch">
			Don't have an account yet?
			<a href={signupHref}>Sign up now!</a>
		</p>
	</div>
</div>
