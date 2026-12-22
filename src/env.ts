import {defineEnvVars } from '@sveltejs/kit/env';

// Push notification keys are optional, you have to turn it on in profile page
const optional = (value: string | undefined) => value ?? '';

export const variables = defineEnvVars( {
    MONGO_MONGODB_URI: {},
    BETTER_AUTH_URL: {public:true},
    BETTER_AUTH_SECRET: {},
    PUBLIC_VAPID_KEY: { public: true, schema: optional, description: 'Web push public key' },
    VAPID_PRIVATE_KEY: { schema: optional, description: 'Web push private key' },
    VAPID_SUBJECT: { schema: optional, description: 'Contact URL or mailto: sent to push services' },
    CRON_SECRET: { schema: optional, description: 'Vercel sends this as a Bearer token to cron routes' },
    GOOGLE_CLIENT_ID: { schema: optional, description: 'Google OAuth client ID' },
    GOOGLE_CLIENT_SECRET: { schema: optional, description: 'Google OAuth client secret' },
    GMAIL_USER: { schema: optional, description: 'Gmail address that sends Plan-it emails' },
    GMAIL_APP_PASSWORD: { schema: optional, description: '16-character Gmail App password' }
})