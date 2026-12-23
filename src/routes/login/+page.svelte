<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import '#lib/components/auth/auth.css';
	import PasswordField from '#lib/components/auth/PasswordField.svelte';
	import GoogleButton from '#lib/components/auth/GoogleButton.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);

	// Keep ?redirectTo= ,users land where they were headed after logging in
	const signupHref = $derived(`/signup${page.url.search}`);

	// only same-site paths
	const redirectTo = $derived.by(() => {
		const target = page.url.searchParams.get('redirectTo');
		return target && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\') ? target : '/';
	});

	// better-auth sends users back here with ?error=... if Google sign-in failed
	const googleError = $derived.by(() => {
		const code = page.url.searchParams.get('error');
		if (!code) return '';
		if (code === 'account_not_linked') {
			return 'This email already has a Plan-it account. Sign in with your password instead.';
		}
		if (code === 'access_denied') return 'Google sign-in was cancelled.';
		return "Google sign-in didn't work. Please try again.";
	});

	// After "Forgot password" -> new password saved
	const passwordReset = $derived(page.url.searchParams.has('reset'));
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
			{:else if googleError}
				<p class="auth-error" role="alert">{googleError}</p>
			{:else if passwordReset}
				<p class="auth-success" role="status">Password updated! Sign in with your new password.</p>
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

			{#if data.emailEnabled}
				<a class="auth-forgot" href="/forgot-password">Forgot password?</a>
			{/if}

			<button class="auth-button" disabled={submitting}>
				{submitting ? 'Signing in…' : 'Sign In'}
			</button>
		</form>

		{#if data.googleEnabled}
			<GoogleButton callbackURL={redirectTo} />
		{/if}

		<p class="auth-switch">
			Don't have an account yet?
			<a href={signupHref}>Sign up now!</a>
		</p>
	</div>
</div>
