<script lang="ts">
	import { enhance } from '$app/forms';
	import { page } from '$app/state';
	import '#lib/components/auth/auth.css';
	import PasswordField from '#lib/components/auth/PasswordField.svelte';
	import GoogleButton from '#lib/components/auth/GoogleButton.svelte';
	import type { PageProps } from './$types';

	let { data, form }: PageProps = $props();
	let submitting = $state(false);

	// Keep ?redirectTo=  when switching to login or using Google
	const loginHref = $derived(`/login${page.url.search}`);
	const redirectTo = $derived.by(() => {
		const target = page.url.searchParams.get('redirectTo');
		return target && target.startsWith('/') && !target.startsWith('//') && !target.startsWith('/\\') ? target : '/';
	});
</script>

<svelte:head>
	<title>Sign up · Plan-it</title>
</svelte:head>

<div class="auth-page">
	<div class="auth-card">
		<div class="auth-logo" aria-hidden="true"><i class="fa-solid fa-earth-americas"></i></div>
		<h1 class="auth-title">Welcome to Plan-it!</h1>
		<p class="auth-subtitle">Create an account to start planning.</p>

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
				<label for="name" class="sr-only">Name</label>
				<i class="field-icon fa-regular fa-user" aria-hidden="true"></i>
				<input
					id="name"
					name="name"
					type="text"
					placeholder="Name"
					autocomplete="name"
					maxlength="60"
					required
					value={form?.name ?? ''}
				/>
			</div>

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

			<PasswordField autocomplete="new-password" />
			<p class="auth-hint">At least 8 characters</p>

			<button class="auth-button" disabled={submitting}>
				{submitting ? 'Creating account…' : 'Sign Up'}
			</button>
		</form>

		{#if data.googleEnabled}
			<GoogleButton callbackURL={redirectTo} />
		{/if}

		<p class="auth-switch">
			Already have an account?
			<a href={loginHref}>Sign in now!</a>
		</p>
	</div>
</div>
