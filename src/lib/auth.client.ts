import { createAuthClient } from 'better-auth/svelte';

// Browser-side auth client
// For client-only things like authClient.useSession(); sign-in/up/out go through form actions
export const authClient = createAuthClient();
