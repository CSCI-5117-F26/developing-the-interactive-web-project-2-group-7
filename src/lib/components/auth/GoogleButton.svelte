<script lang="ts">
	import { authClient } from '#lib/auth.client.js';

	// callbackURL
	let { callbackURL = '/' }: { callbackURL?: string } = $props();

	let busy = $state(false);
	let failed = $state(false);

	// better-auth sends the browser to Google
	// Google sends it back to /api/auth/callback/google,
	async function continueWithGoogle() {
		busy = true;
		failed = false;
		const { error } = await authClient.signIn.social({
			provider: 'google',
			callbackURL,
			// better-auth adds ?error=... on failure
			errorCallbackURL: '/login' 
		});
		if (error) {
			failed = true;
			busy = false;
		}
	}
</script>

<div class="auth-divider" aria-hidden="true"><span>or</span></div>

<button class="google-button" type="button" onclick={continueWithGoogle} disabled={busy}>
	<i class="fa-brands fa-google" aria-hidden="true"></i>
	{busy ? 'Opening Google…' : 'Continue with Google'}
</button>

{#if failed}
	<p class="auth-error" role="alert">Couldn't reach Google. Please try again.</p>
{/if}
